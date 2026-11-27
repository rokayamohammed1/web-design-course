window.COURSE = {
  "modules": [
    {
      "id": "html",
      "name": "HTML",
      "description": "Learn the structure of web pages and use HTML tags to organize content."
    },
    {
      "id": "css",
      "name": "CSS",
      "description": "Style your pages, control spacing, backgrounds, text, and layouts."
    },
    {
      "id": "js",
      "name": "JavaScript",
      "description": "Make your website interactive.",
      "comingSoon": true
    }
  ],
  "sessions": [
    {
      "id": "h1",
      "module": "html",
      "title": "HTML Basics & Page Structure",
      "duration": 35,
      "objectives": [
        "Understand what HTML is and how it structures a web page",
        "Recognize tags and write a basic HTML page",
        "Use headings, paragraphs and links",
        "Save and format code in VS Code"
      ],
      "topics": [
        {
          "title": "What is HTML?",
          "text": "HTML (HyperText Markup Language) is used to build and organize the content of a web page. Tags tell the browser what each piece of content is.",
          "code": "<html>\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  Page content goes here\n</body>\n</html>",
          "language": "html"
        },
        {
          "title": "Basic document tags",
          "text": "The html tag wraps the page. head holds page information such as title. body contains the visible content. The title appears on the browser tab.",
          "code": "<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <h1>Hello!</h1>\n</body>\n</html>",
          "language": "html"
        },
        {
          "title": "Headings and paragraphs",
          "text": "Headings range from h1 to h6. Paragraphs use p. Use headings to organize the page and paragraphs for normal text.",
          "code": "<h1>Main Heading</h1>\n<h2>Subheading</h2>\n<p>This is a paragraph.</p>",
          "language": "html"
        },
        {
          "title": "Links and target",
          "text": "The a tag creates a link. href defines its destination. target=\"_blank\" opens it in a new tab; target=\"_self\" opens it in the same tab.",
          "code": "<a href=\"https://example.com\" target=\"_blank\">Visit Website</a>",
          "language": "html"
        },
        {
          "title": "VS Code shortcuts",
          "text": "Save your file with Ctrl + S. Format your code with Shift + Alt + F. Save your work regularly.",
          "code": "Ctrl + S  — Save\nShift + Alt + F — Format Document",
          "language": "text"
        }
      ],
      "practice": "Create a simple page with a title, an h1, an h2, a paragraph and a link. Save it and format the code."
    },
    {
      "id": "h2",
      "module": "html",
      "title": "Images, Tables & Page Elements",
      "duration": 40,
      "objectives": [
        "Display images using img and src",
        "Make an image clickable by wrapping it in a link",
        "Create simple tables",
        "Use hr and br"
      ],
      "topics": [
        {
          "title": "Images: img and src",
          "text": "The img tag displays an image. The src attribute points to the image file. You can set its width. Use the correct relative path to your image.",
          "code": "<img src=\"images/photo.jpg\" width=\"300\">",
          "language": "html"
        },
        {
          "title": "Clickable images",
          "text": "An image can act as a link when you place img inside an a tag.",
          "code": "<a href=\"https://example.com\">\n  <img src=\"images/photo.jpg\" width=\"200\">\n</a>",
          "language": "html"
        },
        {
          "title": "Tables: table, tr and td",
          "text": "A table is made of rows (tr) and cells (td). The border attribute can be used in the simple examples from this session.",
          "code": "<table border=\"1\">\n  <tr>\n    <td>Name</td>\n    <td>Age</td>\n  </tr>\n  <tr>\n    <td>Rana</td>\n    <td>20</td>\n  </tr>\n</table>",
          "language": "html"
        },
        {
          "title": "hr and br",
          "text": "hr draws a horizontal line to separate content. br moves text to a new line.",
          "code": "First line<br>Second line\n<hr>\nSeparated section",
          "language": "html"
        }
      ],
      "practice": "Build a small webpage that includes an image, a clickable image, a simple table, a horizontal line and a line break."
    },
    {
      "id": "h3",
      "module": "html",
      "title": "Lists, Div, Class & Block/Inline",
      "duration": 40,
      "objectives": [
        "Create ordered and unordered lists",
        "Use div and class to group content",
        "Recognize button and span",
        "Understand block and inline elements"
      ],
      "topics": [
        {
          "title": "Unordered and ordered lists",
          "text": "Use ul for a list without a required order and ol for a numbered or ordered list. Each list item is written inside li. The type attribute can change the marker style in our examples.",
          "code": "<ul type=\"square\">\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<ol type=\"1\">\n  <li>Plan</li>\n  <li>Build</li>\n</ol>",
          "language": "html"
        },
        {
          "title": "Div and class",
          "text": "div groups elements together. A class name lets you identify that group later when styling it with CSS.",
          "code": "<div class=\"card\">\n  <h2>Card Title</h2>\n  <p>Card content</p>\n</div>",
          "language": "html"
        },
        {
          "title": "Button and span",
          "text": "button represents a clickable button. span groups a small piece of text inline without creating a new block.",
          "code": "<button>Click Me</button>\n<p>Hello <span>there!</span></p>",
          "language": "html"
        },
        {
          "title": "Block vs Inline",
          "text": "Block elements usually start on a new line and take available width. Inline elements stay within the text flow and take the space they need.",
          "code": "Block: div, p, h1\nInline: span, a",
          "language": "html"
        }
      ],
      "practice": "Create a page about your favorite activities. Include an ordered or unordered list, group content inside div elements with classes, use a span to highlight part of a sentence, and add a button."
    },
    {
      "id": "h4",
      "module": "html",
      "title": "Forms & HTML Revision",
      "duration": 45,
      "objectives": [
        "Review HTML topics from Sessions 1–3",
        "Create a simple form",
        "Connect label to input using id and for",
        "Understand the name attribute"
      ],
      "topics": [
        {
          "title": "Quick revision",
          "text": "Review page structure, headings, paragraphs, links, images, tables, lists, div, class, buttons and Block/Inline before starting forms."
        },
        {
          "title": "Form and input",
          "text": "form groups form controls. input lets the user enter information. The type attribute chooses the kind of input.",
          "code": "<form>\n  <input type=\"text\">\n  <input type=\"email\">\n  <input type=\"password\">\n</form>",
          "language": "html"
        },
        {
          "title": "Label, id, for and name",
          "text": "A label describes an input. Match label for with input id so clicking the label focuses the input. name identifies the submitted field.",
          "code": "<form>\n  <label for=\"username\">Name</label>\n  <input id=\"username\" name=\"username\" type=\"text\">\n</form>",
          "language": "html"
        },
        {
          "title": "Simple form example",
          "text": "Build a basic form with labels and common inputs.",
          "code": "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" name=\"email\" type=\"email\">\n  <br>\n  <label for=\"password\">Password</label>\n  <input id=\"password\" name=\"password\" type=\"password\">\n  <br>\n  <button>Submit</button>\n</form>",
          "language": "html"
        }
      ],
      "practice": "Create a simple registration form with name and email inputs, labels connected through id and for, name attributes, and a submit button. Review the earlier HTML tags in the same page."
    },
    {
      "id": "c1",
      "module": "css",
      "title": "CSS Basics, Selectors & Styling",
      "duration": 45,
      "objectives": [
        "Understand what CSS does and how it differs from HTML",
        "Write CSS declarations using the correct syntax",
        "Use element, class and ID selectors",
        "Apply color, background, border, padding and margin",
        "Connect an external CSS file"
      ],
      "topics": [
        {
          "title": "What is CSS?",
          "text": "CSS stands for Cascading Style Sheets. HTML builds and organizes the content; CSS controls how that content looks, including colors, spacing and layout.",
          "code": "selector {\n  property: value;\n}",
          "language": "html"
        },
        {
          "title": "CSS syntax",
          "text": "A selector chooses which HTML element to style. Inside braces, each property is followed by a value and semicolon.",
          "code": "p {\n  color: blue;\n  font-size: 20px;\n}",
          "language": "html"
        },
        {
          "title": "Element, Class and ID selectors",
          "text": "An element selector styles tags directly. A class selector begins with a dot and can be reused. An ID selector begins with # and targets a specific id.",
          "code": "p { color: black; }\n.card { background-color: lightgray; }\n#title { color: blue; }",
          "language": "css"
        },
        {
          "title": "Color, background-color and border",
          "text": "color changes text color. background-color fills the background. border adds an edge; its values include width, style and color. Border styles include solid, dashed, dotted and double.",
          "code": ".box {\n  color: navy;\n  background-color: lightblue;\n  border: 2px solid navy;\n}",
          "language": "html"
        },
        {
          "title": "Padding and Margin",
          "text": "Padding is the space inside the border, between content and border. Margin is the space outside the border, separating the element from others. Values can be applied to all sides or individual sides.",
          "code": "padding: 20px;\npadding-top: 10px;\nmargin: 20px;\nmargin-left: 15px;",
          "language": "html"
        },
        {
          "title": "External CSS file",
          "text": "Create a CSS file such as style.css and connect it inside the head using link. Keep the HTML and CSS files in the appropriate project folders.",
          "code": "<head>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>",
          "language": "html"
        }
      ],
      "practice": "Style a simple HTML page using element, class and ID selectors. Apply colors, background-color, border, padding and margin. Connect an external stylesheet."
    },
    {
      "id": "c2",
      "module": "css",
      "title": "Text, Backgrounds & Hover",
      "duration": 45,
      "objectives": [
        "Align text and control element width",
        "Style text decoration and list markers",
        "Use rounded corners",
        "Add background images and control their display",
        "Create hover effects"
      ],
      "topics": [
        {
          "title": "Text alignment and width",
          "text": "text-align controls horizontal text alignment. width sets the width of an element and can be written in pixels or percentages.",
          "code": "text-align: center;\nwidth: 300px;\nwidth: 80%;",
          "language": "html"
        },
        {
          "title": "Text decoration",
          "text": "text-decoration can underline text, add a line over it or through it, or remove the decoration.",
          "code": "text-decoration: underline;\ntext-decoration: overline;\ntext-decoration: line-through;\ntext-decoration: none;",
          "language": "html"
        },
        {
          "title": "List style",
          "text": "list-style changes the marker style for lists, such as disc, circle, square or none.",
          "code": "list-style: disc;\nlist-style: circle;\nlist-style: square;\nlist-style: none;",
          "language": "html"
        },
        {
          "title": "Border radius",
          "text": "border-radius rounds the corners. A value of 50% can make a square image or element appear circular when its dimensions allow.",
          "code": "border-radius: 15px;\nborder-radius: 50%;",
          "language": "html"
        },
        {
          "title": "Background image",
          "text": "background-image uses url() to load an image. Use the correct image path, such as a file inside an images folder.",
          "code": "background-image: url(\"images/bg.jpg\");\nbackground-size: cover;\nbackground-repeat: no-repeat;",
          "language": "css"
        },
        {
          "title": "Background size and repeat",
          "text": "cover fills the area, possibly cropping; contain keeps the whole image visible; auto uses its natural sizing behavior. Repeat controls whether the image tiles.",
          "code": "background-size: cover;\nbackground-size: contain;\nbackground-size: auto;\nbackground-repeat: no-repeat;\nbackground-repeat: repeat-x;\nbackground-repeat: repeat-y;",
          "language": "html"
        },
        {
          "title": "Hover",
          "text": "The :hover selector applies styles while the pointer is over an element. It can change text color, background or a card appearance.",
          "code": "a:hover {\n  color: blue;\n}\n.card:hover {\n  background-color: lightblue;\n}",
          "language": "html"
        }
      ],
      "practice": "Create a styled card. Use text-align, width, text-decoration, list-style, border-radius, a background image with size/repeat settings, and a hover effect."
    },
    {
      "id": "c3",
      "module": "css",
      "title": "Flexbox Basics",
      "duration": 50,
      "objectives": [
        "Understand Flexbox container and items",
        "Arrange items using display:flex",
        "Use justify-content to distribute items along the main axis",
        "Use align-items to align items on the cross axis",
        "Use gap to create spacing",
        "Recognize main and cross axes"
      ],
      "topics": [
        {
          "title": "Parent (Container) and Children (Items)",
          "text": "Flexbox is applied to the parent/container. Its direct children become flex items and can be arranged as a flexible group.",
          "code": ".container {\n  display: flex;\n}",
          "language": "html"
        },
        {
          "title": "display: flex",
          "text": "Adding display:flex to the parent places its direct children in a flex layout. The default direction is row.",
          "code": "<div class=\"container\">\n  <div>One</div>\n  <div>Two</div>\n  <div>Three</div>\n</div>\n\n.container { display: flex; }",
          "language": "html"
        },
        {
          "title": "justify-content",
          "text": "justify-content distributes flex items along the main axis. Common values: flex-start, flex-end, center, space-between, space-around and space-evenly.",
          "code": "justify-content: flex-start;\njustify-content: flex-end;\njustify-content: center;\njustify-content: space-between;\njustify-content: space-around;\njustify-content: space-evenly;",
          "language": "css"
        },
        {
          "title": "align-items",
          "text": "align-items positions items along the cross axis. Values include flex-start, flex-end, center and stretch. The main and cross axes depend on flex-direction.",
          "code": "align-items: flex-start;\nalign-items: flex-end;\nalign-items: center;\nalign-items: stretch;",
          "language": "css"
        },
        {
          "title": "Main Axis and Cross Axis",
          "text": "With the default flex-direction: row, the main axis is horizontal and the cross axis is vertical. If direction changes, the axes change too.",
          "code": "Default row:\nMain Axis → horizontal\nCross Axis ↓ vertical",
          "language": "text"
        },
        {
          "title": "gap",
          "text": "gap adds space between flex items without adding margin to each item.",
          "code": ".container {\n  display: flex;\n  gap: 20px;\n}",
          "language": "html"
        }
      ],
      "practice": "Recreate the Portfolio Hero Section reference: navbar, intro text, highlighted name, contact button and profile image. Use display:flex, justify-content, align-items and gap to arrange elements; apply the studied colors, width, margin, padding and border-radius."
    },
    {
      "id": "c4",
      "module": "css",
      "title": "CSS Revision & Final Practice",
      "duration": 55,
      "objectives": [
        "Review CSS Sessions 1–3",
        "Combine text styling, box model, backgrounds and hover",
        "Apply Flexbox properties in a complete design",
        "Build a profile card using the studied properties"
      ],
      "topics": [
        {
          "title": "Session 1 revision",
          "text": "Review CSS syntax, element/class/ID selectors, color, background-color, border, padding, margin, and linking an external stylesheet.",
          "code": "selector {\n  property: value;\n}",
          "language": "html"
        },
        {
          "title": "Session 2 revision",
          "text": "Review text-align, width, text-decoration, list-style, border-radius, background-image, background-size, background-repeat and hover."
        },
        {
          "title": "Session 3 revision",
          "text": "Review display:flex, justify-content, align-items, gap, parent/container and children/items, main axis and cross axis. Remember axes depend on flex-direction."
        },
        {
          "title": "Final practice: Profile Card",
          "text": "Create a profile card and combine the CSS properties from the sessions. Focus on spacing, alignment, readable text and a consistent design.",
          "code": "/* Practice checklist */\ncolor\nbackground-color\nborder\npadding / margin\ntext-align / width\ntext-decoration / list-style\nborder-radius\nbackground-image / background-size / background-repeat\n:hover\ndisplay: flex\njustify-content / align-items / gap",
          "language": "text"
        }
      ],
      "practice": "Build a complete Profile Card. Use the CSS properties studied in Sessions 1–3: selectors, colors, border, margin, padding, text alignment, width, text-decoration, list-style, border-radius, backgrounds, hover and Flexbox properties."
    }
  ],
  "tasks": [
    {
      "id": "t1",
      "session": "h1",
      "title": "My First HTML Page",
      "difficulty": "Beginner",
      "description": "Create a simple personal introduction webpage using the tags from Session 1.",
      "requirements": [
        "Set the page title",
        "Add h1 and h2 headings",
        "Write a paragraph",
        "Add a link using href",
        "Choose whether the link opens in the same tab or a new tab"
      ],
      "bonus": "Add a second paragraph describing a favorite hobby.",
      "image": "assets/tasks/html-hobby.png"
    },
    {
      "id": "t2",
      "session": "h2",
      "title": "Images & Table",
      "difficulty": "Beginner",
      "description": "Create a webpage that includes images and a small table.",
      "requirements": [
        "Add an image using src",
        "Set the image width",
        "Make an image clickable by wrapping it in a link",
        "Create a table with rows and cells",
        "Use hr and br at least once"
      ],
      "bonus": "Add another row to your table.",
      "image": "assets/tasks/html-books.png"
    },
    {
      "id": "t3",
      "session": "h3",
      "title": "My Favorite Activities",
      "difficulty": "Beginner",
      "description": "Build a page about your favorite activities using lists and grouped elements.",
      "requirements": [
        "Use ul or ol and li",
        "Group related content using div",
        "Use class on at least one div",
        "Include a button",
        "Use span inside a sentence"
      ],
      "bonus": "Create two content groups with different class names.",
      "image": "assets/tasks/html-game-world.png"
    },
    {
      "id": "t4",
      "session": "h4",
      "title": "Simple Registration Form",
      "difficulty": "Beginner",
      "description": "Build a simple registration form and review the HTML tags covered in Sessions 1–3.",
      "requirements": [
        "Create a form",
        "Add name and email inputs",
        "Connect each label with id and for",
        "Include name attributes",
        "Add a submit button"
      ],
      "bonus": "Add a password input.",
      "image": "assets/tasks/login-form-only.png"
    },
    {
      "id": "t5",
      "session": "c1",
      "title": "Style Your Page",
      "difficulty": "Beginner",
      "description": "Connect an external CSS file and style a simple HTML page.",
      "requirements": [
        "Use element, class and ID selectors",
        "Apply color and background-color",
        "Add border",
        "Use padding and margin",
        "Link the external stylesheet"
      ],
      "bonus": "Use more than one class selector.",
      "image": "assets/tasks/css-profile-card.png"
    },
    {
      "id": "t6",
      "session": "c2",
      "title": "Bakery Landing Page",
      "difficulty": "Beginner",
      "description": "Recreate the bakery hero section shown in the Design Reference using the CSS properties covered in Session 2.",
      "requirements": [
        "Use the provided bakery image as the section background",
        "Add a centered welcome text and main heading (Family Bakery)",
        "Add a short description under the heading",
        "Create two buttons: Learn More and Contact Us",
        "Style text and buttons using color, padding, border, and border-radius",
        "Add a hover effect to both buttons",
        "Keep all content centered and readable over the background"
      ],
      "bonus": "Use a subtle dark overlay to improve text readability.",
      "image": "assets/tasks/bakery-only.png"
    },
    {
      "id": "t7",
      "session": "c3",
      "title": "Portfolio Hero Section",
      "difficulty": "Beginner",
      "description": "Recreate the portfolio hero section shown in the reference. Arrange the navigation and hero content using Flexbox.",
      "requirements": [
        "Create a navigation bar with a name and links",
        "Build a hero section with text on one side and a profile image on the other",
        "Highlight the name using a different color",
        "Add a Contact button",
        "Use display: flex, justify-content, align-items, and gap to arrange the layout",
        "Use margin, padding, width, background-color, color, and border-radius where needed"
      ],
      "bonus": "Make the layout look balanced and adjust it for smaller screens.",
      "image": "assets/tasks/css-session-3-portfolio-hero.png"
    },
    {
      "id": "t8",
      "session": "c4",
      "title": "Final CSS Profile Card",
      "difficulty": "Intermediate",
      "description": "Build a complete profile card using the CSS properties studied in Sessions 1–3.",
      "requirements": [
        "Use selectors to style card content",
        "Apply text and background colors",
        "Use border, padding and margin",
        "Style text alignment and width",
        "Use border-radius and a background image if suitable",
        "Add a hover effect",
        "Use Flexbox properties to align card content"
      ],
      "bonus": "Create a second card with a different visual style.",
      "image": "assets/tasks/css-final-profile-card.png"
    }
  ],
  "resources": [
    {
      "name": "W3Schools",
      "category": "Documentation",
      "description": "Interactive documentation and examples for HTML, CSS, JavaScript and more.",
      "url": "https://www.w3schools.com/"
    },
    {
      "name": "HTML Tutorials – Elzero Web School",
      "category": "Video Course",
      "description": "YouTube playlist for learning HTML step by step.",
      "url": "https://www.youtube.com/playlist?list=PLDoPjvoNmBAw_t_XWUFbBX-c9MafPk9ji"
    },
    {
      "name": "CSS Tutorials – Elzero Web School",
      "category": "Video Course",
      "description": "YouTube playlist for learning CSS and styling websites.",
      "url": "https://www.youtube.com/playlist?list=PLDoPjvoNmBAzjsz06gkzlSrlev53MGIKe"
    },
    {
      "name": "Acode – Code Editor for Android",
      "category": "Mobile App",
      "description": "A mobile code editor for writing HTML, CSS and JavaScript, with project files and live preview. Recommended for students coding from their phones.",
      "url": "https://play.google.com/store/apps/details?id=com.foxdebug.acode"
    },
    {
      "name": "Visual Studio Code",
      "category": "Code Editor",
      "description": "A professional code editor for Windows, macOS and Linux. Recommended for working on HTML and CSS projects on a laptop or computer.",
      "url": "https://code.visualstudio.com/download"
    },
    {
      "name": "CodePen",
      "category": "Tools",
      "description": "Experiment with HTML and CSS in your browser.",
      "url": "https://codepen.io/"
    }
  ],
  "upcoming": []
};
