// Minimal secure CMS backend for the Web Design Learning Space. Node 18+; no third-party packages.
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ROOT = __dirname, DB = path.join(ROOT, 'cms-data.json');
const PORT = Number(process.env.PORT || 3000), HOST = process.env.HOST || '127.0.0.1';
const sessions = new Map();
const defaults = {admin:null, content:{initialized:false,modules:[],sessions:[],tasks:[],examples:[],resources:[],upcoming:[]}};
function readDB(){try{return {...defaults,...JSON.parse(fs.readFileSync(DB,'utf8'))}}catch{return structuredClone(defaults)}}
function writeDB(db){fs.writeFileSync(DB,JSON.stringify(db,null,2),'utf8')}
function send(res,status,data,headers={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers});res.end(JSON.stringify(data))}
function body(req){return new Promise((resolve,reject)=>{let b='';req.on('data',c=>{b+=c;if(b.length>2e6){reject(Error('Body too large'));req.destroy()}});req.on('end',()=>{try{resolve(b?JSON.parse(b):{})}catch{reject(Error('Invalid JSON'))}});req.on('error',reject)})}
function token(req){return (req.headers.authorization||'').replace(/^Bearer\s+/i,'')}
function isAdmin(req){const t=token(req),s=sessions.get(t);return !!s&& s.expires>Date.now()}
function hashPassword(p,salt=crypto.randomBytes(16).toString('hex')){return {salt,hash:crypto.scryptSync(p,salt,64).toString('hex')}}
function safeContent(c){const allowed=['modules','sessions','tasks','examples','resources','upcoming'];const out={initialized:true};for(const k of allowed)out[k]=Array.isArray(c[k])?c[k]:[];return out}
function contentForStudents(c){const out={initialized:!!c.initialized};for(const k of ['modules','sessions','tasks','examples','resources','upcoming'])out[k]=(c[k]||[]).filter(x=>k==='upcoming'?(x.visibility||'published')!=='draft'&&(x.visibility||'published')!=='archived':x.status==='published'||(!x.status&&['modules','sessions','tasks','resources'].includes(k))).map(x=>({...x}));return out}
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json'};
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(req.method==='GET'&&url.pathname==='/api/setup-status'){const db=readDB();return send(res,200,{configured:!!db.admin})}
 if(req.method==='POST'&&url.pathname==='/api/setup-admin'){try{const db=readDB();if(db.admin)return send(res,409,{error:'Admin is already configured.'});const b=await body(req);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email||'')||typeof b.password!=='string'||b.password.length<12)return send(res,400,{error:'Use a valid email and a password of at least 12 characters.'});db.admin={email:b.email.toLowerCase(),...hashPassword(b.password)};writeDB(db);return send(res,201,{ok:true})}catch(e){return send(res,400,{error:e.message})}}
 if(req.method==='POST'&&url.pathname==='/api/login'){try{const b=await body(req),db=readDB();if(!db.admin||String(b.email||'').toLowerCase()!==db.admin.email)return send(res,401,{error:'Invalid email or password.'});const p=hashPassword(b.password||'',db.admin.salt);if(p.hash!==db.admin.hash)return send(res,401,{error:'Invalid email or password.'});const t=crypto.randomBytes(32).toString('hex');sessions.set(t,{email:db.admin.email,expires:Date.now()+12*60*60*1000});return send(res,200,{token:t,email:db.admin.email})}catch(e){return send(res,400,{error:e.message})}}
 if(req.method==='POST'&&url.pathname==='/api/logout'){sessions.delete(token(req));return send(res,200,{ok:true})}
 if(req.method==='GET'&&url.pathname==='/api/content'){const db=readDB();return send(res,200,isAdmin(req)?db.content:contentForStudents(db.content))}
 if(req.method==='PUT'&&url.pathname==='/api/content'){if(!isAdmin(req))return send(res,401,{error:'Admin authentication required.'});try{const b=await body(req),db=readDB();for(const resource of (b.resources||[])){if(resource.url){const u=new URL(resource.url);if(!['http:','https:'].includes(u.protocol))throw Error('Resource URLs must use http or https.')}}db.content=safeContent(b);writeDB(db);return send(res,200,{ok:true})}catch(e){return send(res,400,{error:e.message})}}
 if(req.method==='GET'&&url.pathname==='/api/me'){if(!isAdmin(req))return send(res,401,{error:'Unauthorized'});return send(res,200,{email:sessions.get(token(req)).email,role:'admin'})}
 const file=path.resolve(ROOT,'.'+decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname));if(!file.startsWith(ROOT+path.sep)&&file!==ROOT)return send(res,403,{error:'Forbidden'});try{const data=fs.readFileSync(file);res.writeHead(200,{'Content-Type':MIME[path.extname(file)]||'application/octet-stream'});res.end(data)}catch{send(res,404,{error:'Not found'})}
}).listen(PORT,HOST,()=>console.log(`Rokaya Learning Platform: http://${HOST}:${PORT}`));
