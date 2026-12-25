/* Web & Network Programming (CSC3101) · Revision Sheet Weeks 1-9, solved. Source: CSC3101_Revision_Sheet_Weeks1-9 (1).pdf. The sheet has no answer key: answers are ours. */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const IG=(s,c)=>FG(`<img ${s} alt="${c.replace(/<[^>]+>|\[\[|\]\]|"/g,"")}">`,c);
const TB=(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const CRS={ar:"Web & Network Programming",en:"Web & Network Programming"};
const META=(n,topic,src,x="")=>({
 ar:{title:"مذاكرة Web Programming · "+n,sub:topic+" · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من [['+src+']] (ECU)، والإضافات مكتوب جنبها إنها إضافية.'},
 en:{title:"Web Programming · "+n,sub:topic+" · CSC3101 · study guide",foot:"Content comes from "+src+" (ECU); anything extra is marked."}});
const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PC=s=>`<pre dir="ltr"><code>${escH(s)}</code></pre>`;
const IC=s=>`<code dir="ltr">${escH(s)}</code>`;
const AR=[],EN=[];
/* one part: [title, idea, body, example, mistake, linkback, question, options, why] in Arabic then English, then the index of the right option */
const PT=(ar,en,correct)=>{const id="p"+(AR.length+1),f=a=>({id,title:a[0],idea:a[1],body:a[2],example:a[3],mistake:a[4],linkback:a[5],q:{text:a[6],opts:a[7],correct,why:a[8]}});AR.push(f(ar));EN.push(f(en));};
const REV=[
 {
  "MC": [
   {
    "q": "Which statement about HTTP, TCP/IP and the Web is correct?",
    "c": "",
    "o": [
     "TCP/IP is a service that runs on top of the Web",
     "HTTP and TCP/IP are two names for one protocol",
     "HTTP replaced TCP/IP in 1991",
     "HTTP is the Web's protocol; its messages travel across the Internet over TCP/IP"
    ],
    "a": "D",
    "en": "HTTP is the Web's protocol, carried by TCP/IP.",
    "ar": "\u005b[HTTP]] فوق \u005b[TCP/IP]]، مش بديل ليه."
   },
   {
    "q": "A user types www.ecu.edu.eg and presses Enter. Which step happens FIRST, before any HTTP request reaches the server?",
    "c": "",
    "o": [
     "DNS translates the domain name into an IP address",
     "The server queries its database",
     "The browser builds the DOM",
     "The server sends back the HTML"
    ],
    "a": "A",
    "en": "The browser needs an IP address before it can contact the server.",
    "ar": "لازم العنوان الأول."
   },
   {
    "q": "Which pair is matched correctly?",
    "c": "",
    "o": [
     "SMTP → sending email; FTP → transferring files",
     "HTTP → sending email; DNS → transferring files",
     "TCP → naming websites; IP → sending email",
     "FTP → web pages; SMTP → addressing packets"
    ],
    "a": "A",
    "en": "SMTP sends mail, FTP moves files.",
    "ar": "\u005b[SMTP]] إيميل، و \u005b[FTP]] ملفات."
   },
   {
    "q": "Which protocol provides reliable, ordered delivery of data?",
    "c": "",
    "o": [
     "DNS",
     "SMTP",
     "TCP",
     "IP"
    ],
    "a": "C",
    "en": "IP only addresses and routes; TCP guarantees delivery and order.",
    "ar": "\u005b[IP]] بيعنون بس، و \u005b[TCP]] بيضمن الوصول والترتيب."
   },
   {
    "q": "In the client–server model, which statement is correct?",
    "c": "",
    "o": [
     "The browser is the server",
     "The client and server must be on the same computer",
     "The server requests information; the client serves it",
     "The client requests information; the server serves it"
    ],
    "a": "D",
    "en": "Client asks, server answers.",
    "ar": "العميل يطلب والسيرفر يخدم."
   },
   {
    "q": "Which of these is a web APPLICATION rather than a simple website?",
    "c": "",
    "o": [
     "A news blog that visitors only read",
     "A company's \"About us\" page",
     "An online banking site where users log in and transfer money",
     "A static personal portfolio"
    ],
    "a": "C",
    "en": "Log-in and transactions make it an application.",
    "ar": "فيه تسجيل دخول وعمليات."
   },
   {
    "q": "The identifier urn:isbn:0451450523 is an example of:",
    "c": "",
    "o": [
     "An IP address",
     "A URL, because it can be downloaded",
     "A URN: it names the resource but gives no location",
     "A domain name"
    ],
    "a": "C",
    "en": "urn: names a thing without saying where it is.",
    "ar": "اسم من غير مكان."
   },
   {
    "q": "A server replies with the lines below. What does the Content-Type header tell the browser?",
    "c": "HTTP/1.1 200 OK\nContent-Type: text/html\nContent-Length: 1256",
    "o": [
     "The body is an HTML page, so the browser should render it as HTML",
     "The browser must send the request again",
     "The request failed",
     "The page is 1256 lines long"
    ],
    "a": "A",
    "en": "Content-Type names the kind of body. 1256 is bytes, not lines.",
    "ar": "نوع المحتوى. و 1256 \u005b[bytes]] مش سطور."
   }
  ],
  "WR": [
   {
    "q": "Put the steps of loading a web page in the correct order.",
    "c": "A. The browser renders the page on the screen\nB. DNS translates the domain name into an IP address\nC. The server sends back an HTTP response\nD. The user types the URL and presses Enter\nE. The browser sends an HTTP request to the server",
    "a": "a) Write the letters in the correct order. (1)",
    "b": "b) Which protocol is responsible for: (i) reliable, ordered delivery, (ii) addressing and routing packets, (iii) transferring files? (1)",
    "A": "D, B, E, C, A",
    "B": "(i) TCP. (ii) IP. (iii) FTP.",
    "n": "العنوان، ثم \u005b[DNS]]، ثم \u005b[request]]، ثم \u005b[response]]، ثم العرض."
   },
   {
    "q": "A browser sends this request:",
    "c": "GET /courses/web.html HTTP/1.1\nHost: www.ecu.edu.eg\nUser-Agent: Mozilla/5.0\nAccept: text/html",
    "a": "a) What are the method, the path and the host? (1)",
    "b": "b) What does the Accept header mean? Which status code means \"success\"? (1)",
    "A": "Method: GET. Path: /courses/web.html. Host: www.ecu.edu.eg.",
    "B": "The browser wants an HTML page back. Success is 200 (OK).",
    "n": "\u005b[Accept]] اللي العميل عايزه، و \u005b[Content-Type]] نوع اللي مبعوت فعلاً."
   },
   {
    "q": "Front end and back end.",
    "c": "",
    "a": "a) Is each task front end or back end? (i) show a drop-down menu (ii) check a password (iii) calculate an order total (iv) change a button's color on hover. (1)",
    "b": "b) Give TWO differences between a website and a web application. (1)",
    "A": "(i) front end. (ii) back end. (iii) back end. (iv) front end.",
    "B": "1) A website is mainly read; an application is used interactively. 2) An application usually has log-in, data and server logic; a simple website may be static files.",
    "n": "أي حساب فلوس أو باسورد مكانه السيرفر."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "A page uses <h1>Shop</h1> followed directly by <h4>Offers</h4> to make \"Offers\" look smaller. What is the problem?",
    "c": "",
    "o": [
     "There is no problem",
     "Skipping heading levels breaks the outline (accessibility, SEO); use <h2> and set the size in CSS",
     "<h4> is only allowed inside <footer>",
     "A page needs at least two <h1> elements"
    ],
    "a": "B",
    "en": "Headings are for structure; size belongs to CSS.",
    "ar": "العنوان للترتيب، والحجم شغل \u005b[CSS]]."
   },
   {
    "q": "Which statement about VOID elements is correct?",
    "c": "",
    "o": [
     "They can only appear inside <head>",
     "They must always be closed, e.g. <br></br>",
     "They have no content and no closing tag, e.g. <br> and <img>",
     "<p> and <li> are void elements"
    ],
    "a": "C",
    "en": "Void elements have no content, so nothing to close.",
    "ar": "مفيش محتوى يتقفل."
   },
   {
    "q": "Which code opens contact.html in a NEW tab and is valid HTML?",
    "c": "",
    "o": [
     "<link href=\"contact.html\" target=\"_blank\">",
     "<a href=\"contact.html\" target=\"_blank\">",
     "<a src=\"contact.html\" target=\"_blank\">",
     "<a href=\"contact.html\" target=\"new tab\">"
    ],
    "a": "B",
    "en": "<a> with href, and target=\"_blank\". A <link> is not clickable.",
    "ar": "\u005b[<a>]] مع \u005b[href]]. و \u005b[<link>]] مابيتضغطش."
   },
   {
    "q": "Which of the following is a RELATIVE URL?",
    "c": "",
    "o": [
     "https://www.google.com/search",
     "https://www.ecu.edu.eg/about.html",
     "images/logo.png",
     "http://example.com"
    ],
    "a": "C",
    "en": "No scheme or domain: it starts from the current page.",
    "ar": "مفيهوش دومين."
   },
   {
    "q": "You want the browser to DISPLAY the text <p> on the page. What should you write?",
    "c": "",
    "o": [
     "&lt;p&gt;",
     "&nbsp;p&nbsp;",
     "<p>",
     "&amp;p&amp;"
    ],
    "a": "A",
    "en": "&lt; and &gt; are the entities for < and >.",
    "ar": "\u005b[&lt; / &gt;]] للأقواس."
   },
   {
    "q": "Which image format is best for a logo that must scale to ANY size without losing quality?",
    "c": "",
    "o": [
     "WebP",
     "PNG",
     "JPEG",
     "SVG"
    ],
    "a": "D",
    "en": "SVG is vector; the others are pixels.",
    "ar": "\u005b[SVG]] رسم متجهات، والباقي \u005b[pixels]]."
   },
   {
    "q": "Which image tag is correct AND accessible?",
    "c": "",
    "o": [
     "<img src=\"cat.jpg\" title=\"cat\">",
     "<image src=\"cat.jpg\">",
     "<img href=\"cat.jpg\">",
     "<img src=\"cat.jpg\" alt=\"A sleeping cat\">"
    ],
    "a": "D",
    "en": "Accessible means a meaningful alt. title is not a replacement.",
    "ar": "لازم \u005b[alt]] له معنى، و \u005b[title]] مش بديل."
   },
   {
    "q": "Which list contains ONLY inline elements?",
    "c": "",
    "o": [
     "<a>, <span>, <strong>",
     "<p>, <div>, <h1>",
     "<a>, <p>, <span>",
     "<ul>, <li>, <strong>"
    ],
    "a": "A",
    "en": "p, div, h1, ul and li are block-level.",
    "ar": "الباقي \u005b[block]]."
   }
  ],
  "WR": [
   {
    "q": "Find the TWO mistakes in this HTML. For each one, write the line number and the corrected line.",
    "c": "1  <h1>Welcome</h1>\n2  <img src=\"team.jpg\">\n3  <p>Contact us <a href=\"contact.html\">here</p>",
    "a": "a) First mistake (line and correction). (1)",
    "b": "b) Second mistake (line and correction). (1)",
    "A": "Line 2: no alt text.\u0001<img src=\"team.jpg\" alt=\"Our team\">\u0002",
    "B": "Line 3: the <a> is never closed.\u0001<p>Contact us <a href=\"contact.html\">here</a></p>\u0002",
    "n": "ابدأ بـ \u005b[alt]] والوسوم المقفولة."
   },
   {
    "q": "Write the HTML.",
    "c": "",
    "a": "a) An UNORDERED list with the items HTML and CSS, where CSS contains a nested ORDERED list: Flexbox, Grid. (1)",
    "b": "b) The image logo.png (with suitable alt text) that is also a link to index.html. (1)",
    "A": "\u0001<ul>\n  <li>HTML</li>\n  <li>CSS\n    <ol>\n      <li>Flexbox</li>\n      <li>Grid</li>\n    </ol>\n  </li>\n</ul>\u0002",
    "B": "\u0001<a href=\"index.html\"><img src=\"logo.png\" alt=\"ECU logo\"></a>\u0002",
    "n": "القايمة الداخلية جوه الـ \u005b[<li>]] مش بعده."
   },
   {
    "q": "This page uses <div> everywhere. Write the semantic HTML5 element for each <div> marked (1) to (4).",
    "c": "<div class=\"top\">  <!-- (1) -->\n  <h1>ECU News</h1>\n</div>\n<div class=\"menu\">  <!-- (2) -->\n  <a href=\"/\">Home</a>\n</div>\n<div class=\"content\">  <!-- (3) -->\n  <p>Exam week!</p>\n</div>\n<div class=\"bottom\">  <!-- (4) -->\n  <p>&copy; 2026 ECU</p>\n</div>",
    "a": "a) Elements for (1) and (2). (1)",
    "b": "b) Elements for (3) and (4). (1)",
    "A": "(1) <header>. (2) <nav>.",
    "B": "(3) <main>. (4) <footer>.",
    "n": "فوق، قايمة، محتوى، تحت."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "Clicking the label below does NOT move the cursor into the input. Why?",
    "c": "<label for=\"mail\">Email</label>\n<input type=\"email\" id=\"email\" name=\"email\">",
    "o": [
     "for=\"mail\" does not match id=\"email\"",
     "The input needs a value attribute",
     "Labels never focus inputs",
     "type=\"email\" cannot have a label"
    ],
    "a": "A",
    "en": "for must equal the input's id, not its name.",
    "ar": "\u005b[for]] بتطابق \u005b[id]] مش \u005b[name]]."
   },
   {
    "q": "A question says \"Choose ONE payment method\" (Cash, Card, Wallet). Which markup is correct?",
    "c": "",
    "o": [
     "Three type=\"checkbox\" inputs",
     "Three type=\"text\" inputs",
     "Three type=\"radio\" inputs with DIFFERENT names",
     "Three type=\"radio\" inputs with the SAME name"
    ],
    "a": "D",
    "en": "One name makes one group, so only one can be chosen.",
    "ar": "نفس الـ \u005b[name]] = جروب واحد."
   },
   {
    "q": "Which attribute tells screen readers whether a <th> is a header for a column or for a row?",
    "c": "",
    "o": [
     "for",
     "rowspan",
     "scope",
     "colspan"
    ],
    "a": "C",
    "en": "scope=\"col\" or scope=\"row\".",
    "ar": "\u005b[scope]] بـ \u005b[col]] أو \u005b[row]]."
   },
   {
    "q": "What does <td rowspan=\"2\">Sunday</td> do?",
    "c": "",
    "o": [
     "It adds two empty rows",
     "The cell covers two ROWS",
     "The cell covers two COLUMNS",
     "It repeats \"Sunday\" twice"
    ],
    "a": "B",
    "en": "row span = covers rows.",
    "ar": "بياخد صفين."
   },
   {
    "q": "A table has 4 columns. A row contains <td colspan=\"2\">Lab</td><td>Room 3</td>. What is true?",
    "c": "",
    "o": [
     "The row is complete",
     "colspan is only allowed on <th>",
     "It covers only 3 of 4 columns; one more cell is needed",
     "The row overflows into a 5th column"
    ],
    "a": "C",
    "en": "2 + 1 = 3 columns; the fourth is missing.",
    "ar": "2 + 1 = 3 والمطلوب 4."
   },
   {
    "q": "A form has two radio buttons, but the user can select BOTH. What is the most likely reason?",
    "c": "",
    "o": [
     "They have different name attributes",
     "They have no value attribute",
     "They are not inside a <fieldset>",
     "They are missing the required attribute"
    ],
    "a": "A",
    "en": "Different names = different groups.",
    "ar": "كل واحد جروب لوحده."
   },
   {
    "q": "A form contains <input type=\"file\" name=\"cv\">. Which opening <form> tag is needed to send the file?",
    "c": "",
    "o": [
     "<form method=\"post\" enctype=\"multipart/form-data\">",
     "<form method=\"get\">",
     "<form method=\"get\" enctype=\"multipart/form-data\">",
     "<form method=\"post\">"
    ],
    "a": "A",
    "en": "A file needs POST and multipart/form-data together.",
    "ar": "الملف محتاج الاتنين مع بعض."
   },
   {
    "q": "The user types \"Cairo\" in the first field and \"20\" in the second, then submits. Which address does the browser go to?",
    "c": "<form action=\"/register\" method=\"get\">\n  <input type=\"text\" id=\"city\">\n  <input type=\"text\" name=\"age\">\n  <button type=\"submit\">Send</button>\n</form>",
    "o": [
     "/register?age=20",
     "/register?city=Cairo&age=20",
     "/register with no data",
     "/register, with the data hidden in the body"
    ],
    "a": "A",
    "en": "The first field has no name, so it is not sent.",
    "ar": "اللي من غير \u005b[name]] مابيتبعتش."
   }
  ],
  "WR": [
   {
    "q": "The table should have a header row, and \"Sunday\" should cover two rows. Look at the code:",
    "c": "1  <table>\n2    <tr><td>Day</td><td>Course</td></tr>\n3    <tr><td rowspan=\"2\">Sunday</td><td>Web</td></tr>\n4    <tr><td>Sunday</td><td>Networks</td></tr>\n5  </table>",
    "a": "a) What is wrong with line 4? Write the corrected line. (1)",
    "b": "b) What is wrong with line 2? Which element gives the table a title? (1)",
    "A": "\"Sunday\" already covers this row, so writing it again adds an extra cell.\u0001<tr><td>Networks</td></tr>\u0002",
    "B": "Its cells should be header cells: use <th> instead of <td>. The table's title is <caption>.\u0001<tr><th>Day</th><th>Course</th></tr>\u0002",
    "n": "الصف اللي تحت \u005b[rowspan]] بيقل خلية."
   },
   {
    "q": "This login form must hide the password while typing and must NOT show the data in the URL. Find the TWO mistakes.",
    "c": "1  <form action=\"/login\" method=\"get\">\n2    <input type=\"text\" name=\"user\">\n3    <input type=\"text\" name=\"pass\">\n4    <button type=\"submit\">Login</button>\n5  </form>",
    "a": "a) First mistake (line and correction). (1)",
    "b": "b) Second mistake (line and correction). (1)",
    "A": "Line 1: GET puts the data in the URL.\u0001<form action=\"/login\" method=\"post\">\u0002",
    "B": "Line 3: the password is visible while typing.\u0001<input type=\"password\" name=\"pass\">\u0002",
    "n": ""
   },
   {
    "q": "Forms.",
    "c": "",
    "a": "a) A search form uses GET, while a login form uses POST. Explain why each choice is correct. (1)",
    "b": "b) Write an email input that cannot be left empty, with a label linked to it. (1)",
    "A": "Search only reads and its URL can be shared or bookmarked, so GET fits. A login sends a password, which must not appear in the URL, so POST fits.",
    "B": "\u0001<label for=\"email\">Email</label>\n<input type=\"email\" id=\"email\" name=\"email\" required>\u0002",
    "n": "\u005b[for = id]]، و \u005b[required]]، و \u005b[name]] عشان يتبعت."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "What color is the paragraph?",
    "c": "<p id=\"x\" style=\"color: green;\">Hi</p>\n#x { color: blue; }",
    "o": [
     "black (the default)",
     "green",
     "blue",
     "blue-green"
    ],
    "a": "B",
    "en": "Inline style beats an id selector.",
    "ar": "الـ \u005b[inline]] أقوى من الـ \u005b[id]]."
   },
   {
    "q": "Which selector styles links only while the mouse is over them?",
    "c": "",
    "o": [
     "a hover",
     "a:hover",
     "a.hover",
     "a#hover"
    ],
    "a": "B",
    "en": "A pseudo-class follows a single colon.",
    "ar": "\u005b[pseudo-class]] بنقطتين."
   },
   {
    "q": "Which property adds space OUTSIDE the border, between two boxes?",
    "c": "",
    "o": [
     "border-spacing",
     "padding",
     "gap",
     "margin"
    ],
    "a": "D",
    "en": "margin is outside the border, padding inside.",
    "ar": "\u005b[margin]] بره، و \u005b[padding]] جوه."
   },
   {
    "q": "A site has correct media queries, but on a real phone it looks like a tiny, zoomed-out desktop page. What is missing?",
    "c": "",
    "o": [
     "A min-width on the body",
     "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
     "display: flex;",
     "<meta charset=\"UTF-8\">"
    ],
    "a": "B",
    "en": "Without the viewport tag the phone draws a desktop-wide page and shrinks it.",
    "ar": "من غيرها الموبايل بيصغر صفحة ديسكتوب."
   },
   {
    "q": "Given <p id=\"msg\" class=\"note\">Hi</p>, which color is the paragraph?",
    "c": ".note { color: red; }\n#msg { color: blue; }",
    "o": [
     "blue",
     "red",
     "black (the default)",
     "purple (the colors mix)"
    ],
    "a": "A",
    "en": "id (1,0,0) beats class (0,1,0).",
    "ar": "الـ \u005b[id]] أقوى."
   },
   {
    "q": "What is the total width of this box (content + padding + border)?",
    "c": ".box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 10px;\n  border: 5px solid black;\n}",
    "o": [
     "230px",
     "200px",
     "215px",
     "220px"
    ],
    "a": "A",
    "en": "200 + 2×10 + 2×5 = 230.",
    "ar": "200 + 20 + 10 = 230."
   },
   {
    "q": "With box-sizing: border-box, how wide is this box on the page?",
    "c": ".card {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n}",
    "o": [
     "260px",
     "300px",
     "320px",
     "340px"
    ],
    "a": "B",
    "en": "border-box: the width already includes the padding.",
    "ar": "الـ \u005b[padding]] جوه العرض."
   },
   {
    "q": "What does grid-template-columns: repeat(3, 1fr); create?",
    "c": "",
    "o": [
     "Three equal-width columns",
     "Three columns of 1px each",
     "Three rows",
     "One column 3 times wider"
    ],
    "a": "A",
    "en": "fr = a fraction of the free space, not px.",
    "ar": "3 أعمدة متساوية."
   },
   {
    "q": "In a flex container (flex-direction: row), which property aligns items along the MAIN axis?",
    "c": "",
    "o": [
     "display",
     "flex-wrap",
     "align-items",
     "justify-content"
    ],
    "a": "D",
    "en": "justify = main axis, align = cross axis.",
    "ar": "\u005b[justify]] للأساسي، و \u005b[align]] للعكسي."
   },
   {
    "q": "Given <p id=\"note\" class=\"info big\">Hi</p>, which color is the paragraph?",
    "c": ".info.big { color: red;  }\np.info  { color: green; }\n#note  { color: blue; }",
    "o": [
     "green",
     "red",
     "blue",
     "black"
    ],
    "a": "C",
    "en": "One id beats any number of classes.",
    "ar": "\u005b[id]] واحد أقوى من أي عدد \u005b[classes]]."
   }
  ],
  "WR": [
   {
    "q": "The developer wants ONE column on phones and THREE columns on screens 768px and wider, but wrote:",
    "c": ".gallery {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .gallery { grid-template-columns: repeat(3, 1fr); }\n}",
    "a": "a) How many columns appear on a 500px phone and on a 1000px laptop? Why? (1)",
    "b": "b) Rewrite the @media line so it works as intended. (1)",
    "A": "500px phone: 3 columns. 1000px laptop: 1 column. max-width: 768px applies to screens up to 768px, so the logic is reversed.",
    "B": "\u0001@media (min-width: 768px) {\u0002",
    "n": "\u005b[min-width]] = من كده وطالع."
   },
   {
    "q": "A navigation bar contains a logo and a list of links:",
    "c": ".nav {\n  display: flex;\n}",
    "a": "a) Write the TWO declarations that put the logo on the far left, the links on the far right, and center both vertically. (1)",
    "b": "b) Mobile-first: write the CSS that stacks the items vertically on phones and puts them in one row from 600px up. (1)",
    "A": "\u0001justify-content: space-between;\nalign-items: center;\u0002",
    "B": "\u0001.nav {\n  display: flex;\n  flex-direction: column;\n}\n@media (min-width: 600px) {\n  .nav { flex-direction: row; }\n}\u0002",
    "n": "\u005b[Mobile-first]]: الموبايل الأول من غير \u005b[media query]]."
   },
   {
    "q": "Look at this CSS:",
    "c": ".card {\n  width: 250px;\n  padding: 15px;\n  border: 5px solid gray;\n  margin: 10px;\n}",
    "a": "a) With the default box-sizing (content-box), what is the total width (content + padding + border)? (1)",
    "b": "b) If we add box-sizing: border-box, what is the total width, and how wide is the content? (1)",
    "A": "250 + 2×15 + 2×5 = 290px. (margin is not part of it.)",
    "B": "Total 250px. Content = 250 − 30 − 10 = 210px.",
    "n": "السؤال عن \u005b[content + padding + border]] بس."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "What happens when this code runs?",
    "c": "const pi = 3.14;\npi = 3;\nconsole.log(pi);",
    "o": [
     "It prints 3.14",
     "It prints 3",
     "TypeError: Assignment to constant variable",
     "It prints undefined"
    ],
    "a": "C",
    "en": "const cannot be reassigned; the program stops there.",
    "ar": "\u005b[const]] مابتتغيرش والبرنامج بيقف."
   },
   {
    "q": "What does this code print?",
    "c": "let a = \"10\";\nlet b = 5;\nconsole.log(a + b, a * b);",
    "o": [
     "105 105",
     "105 50",
     "15 50",
     "15 15"
    ],
    "a": "B",
    "en": "+ joins with a string, * converts to numbers: 105 50.",
    "ar": "\u005b[+]] بيلزق و \u005b[*]] بيحسب."
   },
   {
    "q": "What does this code print?",
    "c": "function double(n) {\n  console.log(n * 2);\n}\nconst r = double(3);\nconsole.log(r);",
    "o": [
     "6 then undefined",
     "An error",
     "undefined then 6",
     "6 then 6"
    ],
    "a": "A",
    "en": "No return, so r is undefined.",
    "ar": "مفيش \u005b[return]]."
   },
   {
    "q": "How many times does this loop print \"Hi\"?",
    "c": "for (let i = 0; i <= 5; i++) {\n  console.log(\"Hi\");\n}",
    "o": [
     "4 times",
     "6 times",
     "It never stops",
     "5 times"
    ],
    "a": "B",
    "en": "0, 1, 2, 3, 4, 5 = 6 times, because of <=.",
    "ar": "من 0 لـ 5 = 6 مرات."
   },
   {
    "q": "What does this code print?",
    "c": "console.log(\"5\" === 5);\nconsole.log(\"5\" == 5);",
    "o": [
     "true then false",
     "true then true",
     "false then false",
     "false then true"
    ],
    "a": "D",
    "en": "=== also compares types; == converts first.",
    "ar": "\u005b[===]] بتقارن النوع كمان."
   },
   {
    "q": "Which method returns the FIRST element that matches a CSS selector?",
    "c": "",
    "o": [
     "document.querySelectorAll()",
     "document.getElementsByTagName()",
     "document.createElement()",
     "document.querySelector()"
    ],
    "a": "D",
    "en": "querySelectorAll returns all of them.",
    "ar": "والـ \u005b[All]] بترجع الكل."
   },
   {
    "q": "Why is textContent a safer default than innerHTML for text typed by a user?",
    "c": "",
    "o": [
     "innerHTML does not exist",
     "It makes the text bold",
     "It shows the value as plain text, so no HTML or script is injected",
     "It is faster to type"
    ],
    "a": "C",
    "en": "The text is never parsed as HTML.",
    "ar": "النص مابيتقراش كـ \u005b[HTML]]."
   },
   {
    "q": "In a form's \"submit\" listener, what does event.preventDefault() do?",
    "c": "",
    "o": [
     "Stops the page from reloading so your code can handle the form",
     "Deletes the form",
     "Clears all the inputs",
     "Sends the form twice"
    ],
    "a": "A",
    "en": "It cancels the browser's own submit and reload.",
    "ar": "بتوقف الـ \u005b[reload]]."
   },
   {
    "q": "The page has three buttons with class \"btn\". What happens?",
    "c": "const btn = document.querySelectorAll(\".btn\");\nbtn.addEventListener(\"click\", () => {\n  console.log(\"clicked\");\n});",
    "o": [
     "Only the first button gets a listener",
     "Nothing happens and no error",
     "TypeError: btn.addEventListener is not a function",
     "All three buttons get a listener"
    ],
    "a": "C",
    "en": "A NodeList has no addEventListener; loop with forEach.",
    "ar": "\u005b[NodeList]] محتاجة \u005b[forEach]]."
   },
   {
    "q": "What happens when this code runs?",
    "c": "if (true) {\n  let msg = \"Hi\";\n}\nconsole.log(msg);",
    "o": [
     "It prints Hi",
     "ReferenceError: msg is not defined",
     "It prints undefined",
     "It prints null"
    ],
    "a": "B",
    "en": "let lives only inside its block.",
    "ar": "\u005b[let]] جوه الـ \u005b[block]] بس."
   }
  ],
  "WR": [
   {
    "q": "Trace the following code.",
    "c": "let result = \"\";\nfor (let i = 1; i <= 4; i++) {\n  if (i === 2) {\n    result += \"x\";\n  } else {\n    result += i;\n  }\n}\nconsole.log(result);\nconsole.log(typeof result);",
    "a": "a) What does the first console.log print? (1)",
    "b": "b) What does the second console.log print? (1)",
    "A": "1x34",
    "B": "string",
    "n": "\u005b[\"\" + 1]] بيبقى نص، والباقي بيتلزق."
   },
   {
    "q": "Trace the following code.",
    "c": "let count = 0;\nconst items = [\"pen\", \"book\", \"pen\"];\nfor (const item of items) {\n  switch (item) {\n    case \"pen\":\n      count += 1;\n    case \"book\":\n      count += 10;\n      break;\n    default:\n      count += 100;\n  }\n}\nconsole.log(count);",
    "a": "a) What does console.log(count) print? Show count after each item. (1)",
    "b": "b) Why does \"pen\" add 11 and not 1? How do you fix it? (1)",
    "A": "32. After \"pen\": 11. After \"book\": 21. After \"pen\": 32.",
    "B": "case \"pen\" has no break, so it falls through into case \"book\": 1 + 10. Fix: add break; after count += 1; (then the total is 12).",
    "n": "من غير \u005b[break]] بيكمل في اللي بعده."
   },
   {
    "q": "When the form #signup is submitted, this code should stop the page from reloading and show \"Thank you!\" as plain text in #msg.",
    "c": "const form = document.____(1)____(\"#signup\");\nconst msg = document.querySelector(\"#msg\");\nform.addEventListener(\"____(2)____\", function (event) {\n  event.____(3)____();\n  msg.____(4)____ = \"Thank you!\";\n});",
    "a": "a) Fill in blanks (1) and (2). (1)",
    "b": "b) Fill in blanks (3) and (4). (1)",
    "A": "(1) querySelector. (2) submit.",
    "B": "(3) preventDefault. (4) textContent.",
    "n": ""
   },
   {
    "q": "Trace the following code.",
    "c": "let total = 10;\nfunction addTax(price) {\n  const tax = price * 0.1;\n  total = price + tax;\n}\nconst r = addTax(50);\nconsole.log(r, total);\nconsole.log(tax);",
    "a": "a) What does console.log(r, total) print? Why is r that value? (1)",
    "b": "b) What happens on the last line, and why? (1)",
    "A": "undefined 55. The function has no return, so r is undefined; total was changed to 50 + 5.",
    "B": "ReferenceError: tax is not defined. tax was declared inside the function and exists only there.",
    "n": "\u005b[total]] اتغيرت لأنها بره، و \u005b[tax]] محلية."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "What does this code print?",
    "c": "const obj = JSON.parse('{\"name\": \"Ada\", \"age\": 28}');\nconsole.log(typeof obj, obj.age + 2);",
    "o": [
     "object 282",
     "object 30",
     "string 30",
     "string 282"
    ],
    "a": "B",
    "en": "parse gives an object and age is a number: 28 + 2.",
    "ar": "\u005b[object]]، والسن رقم."
   },
   {
    "q": "Which status-code family means the CLIENT made a mistake in the request?",
    "c": "",
    "o": [
     "5xx",
     "2xx",
     "4xx",
     "3xx"
    ],
    "a": "C",
    "en": "4xx = client, 5xx = server.",
    "ar": "\u005b[4xx]] العميل، و \u005b[5xx]] السيرفر."
   },
   {
    "q": "Why is fetch() called \"asynchronous\"?",
    "c": "",
    "o": [
     "It reloads the page when the data arrives",
     "It can only download JSON",
     "The request runs in the background and the page keeps working while it waits",
     "It always uses POST"
    ],
    "a": "C",
    "en": "The page keeps working while it waits.",
    "ar": "الصفحة شغالة وهي بتستنى."
   },
   {
    "q": "What does this print?",
    "c": "console.log(typeof JSON.stringify({ a: 1 }));",
    "o": [
     "\"json\"",
     "\"string\"",
     "\"object\"",
     "\"undefined\""
    ],
    "a": "B",
    "en": "stringify returns text.",
    "ar": "بترجع نص."
   },
   {
    "q": "Which of these is VALID JSON?",
    "c": "",
    "o": [
     "{name: \"Ada\", age: 28}",
     "{\"name\": \"Ada\", \"age\": 28}",
     "{\"name\": \"Ada\", \"age\": 28,}",
     "{'name': 'Ada', 'age': 28}"
    ],
    "a": "B",
    "en": "Double quotes everywhere and no trailing comma.",
    "ar": "علامات تنصيص مزدوجة ومن غير فاصلة في الآخر."
   },
   {
    "q": "A POST request successfully created a new user. Which status code fits best?",
    "c": "",
    "o": [
     "204 No Content",
     "301 Moved",
     "200 OK",
     "201 Created"
    ],
    "a": "D",
    "en": "201 = a resource was created.",
    "ar": "\u005b[201]] = اتعمل."
   },
   {
    "q": "fetch(\"/api/users\") gets a 404 response. What happens?",
    "c": "",
    "o": [
     "JavaScript stops with a syntax error",
     "The page reloads",
     "The Promise rejects and catch runs",
     "The Promise still resolves; you must check response.ok"
    ],
    "a": "D",
    "en": "fetch rejects only on a network failure.",
    "ar": "\u005b[reject]] في مشكلة شبكة بس."
   },
   {
    "q": "Which function runs code REPEATEDLY every N milliseconds until stopped?",
    "c": "",
    "o": [
     "clearInterval",
     "setTimeout",
     "preventDefault",
     "setInterval"
    ],
    "a": "D",
    "en": "setTimeout runs once.",
    "ar": "\u005b[setTimeout]] مرة واحدة."
   },
   {
    "q": "/api/user returns {\"name\":\"Ada\"}. What is logged?",
    "c": "async function show() {\n  const res = await fetch(\"/api/user\");\n  const data = res.json();\n  console.log(data.name);\n}",
    "o": [
     "undefined",
     "Ada",
     "200",
     "An error: await is not allowed"
    ],
    "a": "A",
    "en": "res.json() is a Promise; without await, .name is undefined.",
    "ar": "ناقص \u005b[await]] قبل \u005b[res.json()]]."
   },
   {
    "q": "A user is logged in but tries to open the admin page, which they are not allowed to see. Which status code fits?",
    "c": "",
    "o": [
     "404 Not Found",
     "403 Forbidden",
     "401 Unauthorized",
     "400 Bad Request"
    ],
    "a": "B",
    "en": "Known user, no permission = 403. 401 = not logged in.",
    "ar": "معروف بس ممنوع = \u005b[403]]."
   }
  ],
  "WR": [
   {
    "q": "Read this HTTP request:",
    "c": "POST /api/messages HTTP/1.1\nHost: api.example.com\nContent-Type: application/json\n{\"name\": \"Ada\", \"message\": \"Hello!\"}",
    "a": "a) What are the method and the path? What does Content-Type tell the server? (1)",
    "b": "b) Which status code fits: (i) message saved, (ii) the body is invalid, (iii) the server crashed? (1)",
    "A": "Method POST, path /api/messages. Content-Type tells the server that the body is JSON.",
    "B": "(i) 201. (ii) 400. (iii) 500.",
    "n": ""
   },
   {
    "q": "Complete this safe fetch function.",
    "c": "____(1)____ function getUsers() {\n  try {\n    const response = ____(2)____ fetch(\"/api/users\");\n    if (!response.____(3)____) {\n      throw new Error(response.status);\n    }\n    const data = await response.____(4)____();\n    console.log(data);\n  } catch (error) {\n    console.error(error.message);\n  }\n}",
    "a": "a) Fill in blanks (1) and (2). (1)",
    "b": "b) Fill in blanks (3) and (4). (1)",
    "A": "(1) async. (2) await.",
    "B": "(3) ok. (4) json.",
    "n": "\u005b[await]] مرتين: للرد وللـ \u005b[body]]."
   },
   {
    "q": "This function should SEND name and message to /api/messages as JSON. Find TWO problems.",
    "c": "1  async function send(name, message) {\n2    const response = await fetch(\"/api/messages\", {\n3      method: \"GET\",\n4      headers: { \"Content-Type\": \"application/json\" },\n5      body: { name, message }\n6    });\n7    return response.json();\n8  }",
    "a": "a) First problem (line and correction). (1)",
    "b": "b) Second problem (line and correction). (1)",
    "A": "Line 3: sending data needs POST; a GET cannot carry a body.\u0001method: \"POST\",\u0002",
    "B": "Line 5: the body must be text, not an object.\u0001body: JSON.stringify({ name, message })\u0002",
    "n": ""
   },
   {
    "q": "Timers.",
    "c": "setTimeout(() => {\n  console.log(\"A\");\n}, 2000);\nconsole.log(\"B\");",
    "a": "a) In which order are A and B printed? Why? (1)",
    "b": "b) Which function stops a running setInterval, and what does it need? (1)",
    "A": "B then A. setTimeout only schedules its function; the code continues, so B prints at once and A after 2 seconds.",
    "B": "clearInterval(id). It needs the id that setInterval returned.",
    "n": "احفظ الـ \u005b[id]] في متغير."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "Node.js uses the V8 engine. What does Node give JavaScript that browsers deliberately restrict?",
    "c": "",
    "o": [
     "A new syntax for variables",
     "Access to the file system, networking and OS processes",
     "Access to the DOM",
     "Automatic HTML rendering"
    ],
    "a": "B",
    "en": "The browser sandbox blocks files and processes.",
    "ar": "المتصفح بيمنع الملفات."
   },
   {
    "q": "In path.join(__dirname, \"data\", \"notes.txt\"), what is __dirname?",
    "c": "",
    "o": [
     "The node_modules folder",
     "The folder of the current file",
     "The user's home folder",
     "The folder you ran node from"
    ],
    "a": "B",
    "en": "The file's own folder, wherever you ran node from.",
    "ar": "فولدر الملف نفسه."
   },
   {
    "q": "What is the difference between npm install express and npm install -g nodemon?",
    "c": "",
    "o": [
     "The first installs locally into this project; -g installs globally for every project",
     "There is no difference",
     "The first installs globally; -g installs locally",
     "-g installs it as a devDependency"
    ],
    "a": "A",
    "en": "-g = global.",
    "ar": "\u005b[-g]] للجهاز كله."
   },
   {
    "q": "You run a browser script with Node. Which line fails?",
    "c": "",
    "o": [
     "console.log(\"Ready\")",
     "document.querySelector(\"#title\")",
     "const fs = require(\"fs\")",
     "let total = 5 + 10"
    ],
    "a": "B",
    "en": "There is no document in Node.",
    "ar": "مفيش \u005b[DOM]] في \u005b[Node]]."
   },
   {
    "q": "What does the ./ mean in require(\"./math\")?",
    "c": "",
    "o": [
     "Load math from the global folder",
     "Load a built-in module",
     "Download math from npm",
     "Load the local file math.js"
    ],
    "a": "D",
    "en": "./ means the same folder.",
    "ar": "نفس الفولدر."
   },
   {
    "q": "What must math.js contain so another file can use add() after require(\"./math\")?",
    "c": "",
    "o": [
     "export add;",
     "return { add };",
     "window.add = add;",
     "module.exports = { add };"
    ],
    "a": "D",
    "en": "Node's CommonJS exports with module.exports.",
    "ar": "\u005b[module.exports]]."
   },
   {
    "q": "Why is nodemon installed with --save-dev?",
    "c": "",
    "o": [
     "The production server needs it",
     "--save-dev installs it globally",
     "It replaces Express",
     "It is needed only while developing (devDependencies)"
    ],
    "a": "D",
    "en": "It restarts the server while you code; production does not need it.",
    "ar": "للتطوير بس."
   },
   {
    "q": "Route: app.get(\"/products/:id\", ...) Request: GET /products/42?sort=price. What are req.params.id and req.query.sort?",
    "c": "",
    "o": [
     "42 and undefined",
     "\"42\" and \"price\"",
     "\"price\" and \"42\"",
     "undefined and \"price\""
    ],
    "a": "B",
    "en": "Params and query values are strings.",
    "ar": "الاتنين نصوص."
   },
   {
    "q": "A POST /todos route reads req.body.title, but req.body is undefined. What is missing?",
    "c": "",
    "o": [
     "app.listen(3000);",
     "app.use(express.json());",
     "res.json(...)",
     "app.use(express.static(\"public\"));"
    ],
    "a": "B",
    "en": "Without it Express never reads the JSON body.",
    "ar": "هي اللي بتقرا الـ \u005b[body]]."
   },
   {
    "q": "app.use(express.static(\"public\")); and public/styles.css exist, but no route for it. What happens on GET /styles.css?",
    "c": "",
    "o": [
     "It sends the file as JSON",
     "The server sends public/styles.css",
     "It sends index.html",
     "404, because there is no route"
    ],
    "a": "B",
    "en": "static serves any file inside public.",
    "ar": "\u005b[static]] بتبعت أي ملف جوه \u005b[public]]."
   }
  ],
  "WR": [
   {
    "q": "Complete this Express server.",
    "c": "const express = require(\"express\");\nconst app = express();\napp.use(express.____(1)____());\napp.use(express.____(2)____(\"public\"));\napp.____(3)____(\"/api/products/:id\", (req, res) => {\n  res.json({ id: req.____(4)____.id });\n});\napp.listen(3000);",
    "a": "a) Fill in blanks (1) and (2). (1)",
    "b": "b) Fill in blanks (3) and (4). (1)",
    "A": "(1) json. (2) static.",
    "B": "(3) get. (4) params.",
    "n": "الأقواس موجودة بعد الفراغ في (1) و (2)."
   },
   {
    "q": "Browser JavaScript vs. Node.js.",
    "c": "",
    "a": "a) Give TWO differences between JavaScript in the browser and in Node.js. (1)",
    "b": "b) The front end already checks the price. Why must the back end check it again? (1)",
    "A": "Browser: has the DOM (document, window) and no file access. Node: has files, network and processes through modules such as fs, and no DOM.",
    "B": "The user can edit or skip front-end code and send any price straight to the API. Only the server's check can be trusted.",
    "n": ""
   },
   {
    "q": "Read this route and request:",
    "c": "app.get(\"/products/:id\", (req, res) => {\n  if (req.params.id !== \"42\") {\n    return res.status(404).json({ error: \"Not found\" });\n  }\n  res.json({ id: req.params.id, sort: req.query.sort });\n});\n// Request: GET /products/42?sort=price",
    "a": "a) What JSON does the server send back for this request? (1)",
    "b": "b) What does res.status(404).json({ error: \"Not found\" }) do? (1)",
    "A": "\u0001{ \"id\": \"42\", \"sort\": \"price\" }\u0002",
    "B": "It sets the status code to 404 and sends that object as JSON, which ends the request.",
    "n": "\u005b[\"42\"]] نص، عشان جاي من الـ \u005b[URL]]."
   },
   {
    "q": "package.json and npm.",
    "c": "{\n  \"scripts\": {\n    \"start\": \"node server.js\",\n    \"dev\": \"nodemon server.js\"\n  },\n  \"dependencies\": { \"express\": \"^4.19.2\" }\n}",
    "a": "a) What does npm run dev do? (1)",
    "b": "b) Why can you safely delete node_modules? (1)",
    "A": "It runs the \"dev\" script: nodemon server.js, which restarts the server when a file changes.",
    "B": "npm install builds it again from package.json (and package-lock.json).",
    "n": ""
   }
  ]
 },
 {
  "MC": [
   {
    "q": "Which request is the RESTful way to delete the todo with id 7?",
    "c": "",
    "o": [
     "DELETE /deleteTodo/7",
     "POST /todos/delete/7",
     "DELETE /todos/7",
     "GET /deleteTodo?id=7"
    ],
    "a": "C",
    "en": "The verb is the method; the URL is a noun.",
    "ar": "الفعل في الـ \u005b[method]] والاسم في الـ \u005b[URL]]."
   },
   {
    "q": "PATCH /todos/99 is sent, but there is no todo with id 99. Which status code?",
    "c": "",
    "o": [
     "404 Not Found",
     "201 Created",
     "400 Bad Request",
     "500 Internal Server Error"
    ],
    "a": "A",
    "en": "The resource does not exist.",
    "ar": "مش موجود."
   },
   {
    "q": "POST /todos is sent with the body { \"title\": \"\" }. Which status code?",
    "c": "",
    "o": [
     "404 Not Found",
     "201 Created",
     "400 Bad Request",
     "200 OK"
    ],
    "a": "C",
    "en": "The body is invalid.",
    "ar": "الـ \u005b[body]] غلط."
   },
   {
    "q": "What is the difference between PUT and PATCH?",
    "c": "",
    "o": [
     "There is no difference",
     "PATCH replaces; PUT updates part",
     "PUT replaces the whole resource; PATCH updates only some fields",
     "PUT deletes; PATCH creates"
    ],
    "a": "C",
    "en": "PUT whole, PATCH part.",
    "ar": "\u005b[PUT]] كله، و \u005b[PATCH]] جزء."
   },
   {
    "q": "Why does the route use Number(req.params.id)?",
    "c": "const id = Number(req.params.id);\nconst todo = todos.find(t => t.id === id);",
    "o": [
     "req.params values are strings, and === would fail against a number id",
     "Because find() only works with numbers",
     "To send the id to the client",
     "To make the id bigger"
    ],
    "a": "A",
    "en": "\"7\" === 7 is false.",
    "ar": "\u005b[\"7\" === 7]] غلط."
   },
   {
    "q": "todos.findIndex(...) returns -1. What should the DELETE route send?",
    "c": "",
    "o": [
     "404 Not Found",
     "201 Created",
     "200 OK",
     "500 Server Error"
    ],
    "a": "A",
    "en": "-1 means not found.",
    "ar": "\u005b[-1]] = مش موجود."
   },
   {
    "q": "A middleware function forgets to call next(). What happens?",
    "c": "",
    "o": [
     "The server crashes",
     "Express calls next() automatically",
     "The request hangs with no response",
     "The route runs twice"
    ],
    "a": "C",
    "en": "No response and no next(), so the client waits.",
    "ar": "لا رد ولا \u005b[next()]]."
   },
   {
    "q": "How does Express recognize an error-handling middleware?",
    "c": "",
    "o": [
     "It uses app.error()",
     "It has four parameters: (err, req, res, next)",
     "Its name starts with \"error\"",
     "It returns false"
    ],
    "a": "B",
    "en": "The four parameters are the sign.",
    "ar": "الأربع \u005b[parameters]]."
   },
   {
    "q": "Where must the centralized error handler be registered?",
    "c": "",
    "o": [
     "Before express.json()",
     "Inside each route",
     "After every other route (last)",
     "Before all routes"
    ],
    "a": "C",
    "en": "It catches errors from everything before it.",
    "ar": "بيمسك اللي قبله."
   },
   {
    "q": "The client sends DELETE /todos/7 twice. What happens?",
    "c": "",
    "o": [
     "The server crashes the second time",
     "First 404, second 200",
     "First 200 (or 204), second 404",
     "Both 200"
    ],
    "a": "C",
    "en": "The first deletes it; the second finds nothing.",
    "ar": "التانية مالقتوش."
   }
  ],
  "WR": [
   {
    "q": "For each route, write the status code on SUCCESS and the most common ERROR status code.",
    "c": "",
    "a": "a) (i) POST /todos (ii) GET /todos/:id (1)",
    "b": "b) (i) DELETE /todos/:id (ii) PATCH /todos/:id (1)",
    "A": "(i) 201 / 400. (ii) 200 / 404.",
    "B": "(i) 204 (or 200) / 404. (ii) 200 / 404 (400 if the new data is invalid).",
    "n": "أي حاجة فيها \u005b[id]] غلطتها الشائعة \u005b[404]]."
   },
   {
    "q": "Complete this POST route.",
    "c": "app.post(\"/todos\", (req, res) => {\n  const title = req.body.title?.trim();\n  if (!title) {\n    return res.status(____(1)____)\n    .json({ error: \"title is required\" });\n  }\n  const todo = { id: nextId++, title, completed: false };\n  todos.____(2)____(todo);\n  res.status(____(3)____).json(todo);\n});",
    "a": "a) Fill in blanks (1) and (2). (1)",
    "b": "b) Fill in blank (3). Why does the server create the id, not req.body? (1)",
    "A": "(1) 400. (2) push.",
    "B": "(3) 201. The server makes the id so it is always unique; a client could send one that is already used.",
    "n": ""
   },
   {
    "q": "Look at this middleware:",
    "c": "function logger(req, res, next) {\n  console.log(`${req.method} ${req.url}`);\n}\napp.use(logger);\napp.get(\"/todos\", (req, res) => res.json(todos));",
    "a": "a) A client sends GET /todos. What is printed, and what does the client receive? (1)",
    "b": "b) What line is missing, and where? (1)",
    "A": "Printed: GET /todos. The client receives nothing: the request hangs.",
    "B": "next(); as the last line inside logger, after console.log.",
    "n": "طبع وماعداش."
   },
   {
    "q": "A client sends this request:",
    "c": "PATCH /todos/7?notify=true\nContent-Type: application/json\n{ \"title\": \"Read chapter 4\" }",
    "a": "a) What are req.params.id and req.query.notify (with their types)? (1)",
    "b": "b) What is req.body.title? Which middleware is needed to read it? (1)",
    "A": "\"7\" and \"true\", both strings.",
    "B": "\"Read chapter 4\". express.json() is needed.",
    "n": "أي حاجة من الـ \u005b[URL]] نص، حتى \u005b[true]]."
   }
  ]
 },
 {
  "MC": [
   {
    "q": "Why does this course use MongoDB?",
    "c": "",
    "o": [
     "Its documents map naturally onto the JSON the front end already uses",
     "It is the only database that works with Node",
     "It stores data in strict tables",
     "It does not need a schema in Mongoose"
    ],
    "a": "A",
    "en": "JSON-like documents fit JSON front ends.",
    "ar": "مستندات شبه \u005b[JSON]]."
   },
   {
    "q": "Todo.find({ completed: true }) matches no documents. What does it return?",
    "c": "",
    "o": [
     "null",
     "An empty array []",
     "undefined",
     "It throws a 404 error"
    ],
    "a": "B",
    "en": "find always returns an array.",
    "ar": "\u005b[find]] دايماً \u005b[array]]."
   },
   {
    "q": "What is the correct order when the server starts?",
    "c": "",
    "o": [
     "Connect → load .env → app.listen()",
     "app.listen() → load .env → connect",
     "app.listen() → connect → load .env",
     "Load .env (dotenv) → connect to MongoDB → app.listen()"
    ],
    "a": "D",
    "en": "dotenv, connect, listen.",
    "ar": "\u005b[dotenv, connect, listen]]."
   },
   {
    "q": "What is the difference between a Mongoose schema and a model?",
    "c": "",
    "o": [
     "They are the same",
     "The schema describes fields and types; the model gives find, create, update, delete",
     "The schema connects to the database",
     "The model describes fields; the schema saves data"
    ],
    "a": "B",
    "en": "Schema describes, model works.",
    "ar": "الـ \u005b[schema]] بتوصف، والـ \u005b[model]] بيشتغل."
   },
   {
    "q": "What does Todo.findById(id) return when no document has that id?",
    "c": "",
    "o": [
     "It throws a 404",
     "An empty array",
     "undefined",
     "null"
    ],
    "a": "D",
    "en": "findById returns one document or null.",
    "ar": "واحد أو \u005b[null]]."
   },
   {
    "q": "What does { new: true } do in Todo.findByIdAndUpdate(id, data, { new: true })?",
    "c": "",
    "o": [
     "Returns the UPDATED document instead of the old one",
     "Adds a new field",
     "Deletes the old document",
     "Creates a new document"
    ],
    "a": "A",
    "en": "The default returns the old version.",
    "ar": "العادي بيرجع القديم."
   },
   {
    "q": "What does { timestamps: true } add to the schema?",
    "c": "",
    "o": [
     "A unique _id",
     "createdAt and updatedAt",
     "An expiry date",
     "A required title"
    ],
    "a": "B",
    "en": "Two dates, kept automatically.",
    "ar": "تاريخين أوتوماتيك."
   },
   {
    "q": "What does this query find?",
    "c": "await Todo.find({ priority: { $in: [\"high\", \"medium\"] } });",
    "o": [
     "Todos that are not high or medium",
     "Only the first matching todo",
     "Todos with both priorities",
     "Todos whose priority is high OR medium"
    ],
    "a": "D",
    "en": "$in = any of the list.",
    "ar": "أي واحدة من القايمة."
   },
   {
    "q": "A user signs up with an email that already exists (the field is unique). Which error and status code?",
    "c": "",
    "o": [
     "ValidationError → 400",
     "CastError → 400",
     "Error code 11000 → 409 Conflict",
     "404 Not Found"
    ],
    "a": "C",
    "en": "Duplicate key 11000 = 409.",
    "ar": "\u005b[11000 → 409]]."
   },
   {
    "q": "A post can receive thousands of comments over time. Should comments be embedded or referenced?",
    "c": "",
    "o": [
     "Embedded, because populate() cannot be used",
     "Stored in .env",
     "Embedded: always keep everything together",
     "Referenced: large, growing lists live in their own collection"
    ],
    "a": "D",
    "en": "A list that grows without limit is referenced.",
    "ar": "بتكبر من غير حد."
   }
  ],
  "WR": [
   {
    "q": "Complete this Mongoose code.",
    "c": "const todoSchema = new mongoose.____(1)____({\n  title: { type: String, ____(2)____: true, trim: true },\n  priority: {\n    type: String,\n    ____(3)____: [\"low\", \"medium\", \"high\"]\n  }\n}, { timestamps: true });\nconst Todo = mongoose.____(4)____(\"Todo\", todoSchema);",
    "a": "a) Fill in blanks (1) and (2). (1)",
    "b": "b) Fill in blanks (3) and (4). (1)",
    "A": "(1) Schema. (2) required.",
    "B": "(3) enum. (4) model.",
    "n": ""
   },
   {
    "q": "Write ONE line of Mongoose code (inside an async route) for each task.",
    "c": "",
    "a": "a) Get all completed todos, newest first. (1)",
    "b": "b) Create a todo with the title \"Study\". (1)",
    "A": "\u0001const todos = await Todo.find({ completed: true }).sort({ createdAt: -1 });\u0002",
    "B": "\u0001const todo = await Todo.create({ title: \"Study\" });\u0002",
    "n": "ماتنساش \u005b[await]]. والترتيب محتاج \u005b[timestamps]]."
   },
   {
    "q": "Find the TWO mistakes in this startup code.",
    "c": "1  require(\"dotenv\").config();\n2  const mongoose = require(\"mongoose\");\n3  const app = require(\"express\")();\n4  app.listen(3000);\n5  mongoose.connect(\"mongodb+srv://ada:pass123@cluster0.mongodb.net/csc3101\");",
    "a": "a) First mistake (line and correction). (1)",
    "b": "b) Second mistake (line and correction). (1)",
    "A": "Line 4: it listens before the database is ready. Move it after the connection:\u0001await mongoose.connect(process.env.MONGO_URI);\napp.listen(3000);\u0002(The await must be inside an async function.)",
    "B": "Line 5: the password is written in the code. Keep it in .env:\u0001mongoose.connect(process.env.MONGO_URI)\u0002",
    "n": ""
   },
   {
    "q": "Handling database errors.",
    "c": "",
    "a": "a) Which error (and status code) happens when (i) a required field is missing, (ii) the request is /todos/abc? (1)",
    "b": "b) Give ONE difference between SQL and NoSQL databases. (1)",
    "A": "(i) ValidationError, 400. (ii) CastError, 400.",
    "B": "SQL: tables with a strict, predefined schema. NoSQL: flexible JSON-like documents.",
    "n": "الاتنين \u005b[400]] عشان الطلب نفسه غلط."
   }
  ]
 }
];
const CB=s=>`<code dir="ltr" style="display:block;white-space:pre-wrap;text-align:left;margin:6px 0;line-height:1.55">${escH(s)}</code>`;
const EL=s=>`<span dir="ltr" style="display:block;text-align:left">${s}</span>`;
const MQ=(m,i)=>EL(`<strong>${i+1}. ${escH(m.q)}</strong>`+(m.c?CB(m.c):"")+m.o.map((x,k)=>"<br>"+"ABCD"[k]+". "+escH(x)).join("").replace(/^<br>/,m.c?"":"<br>"));
const AN=s=>s.split(/\u0001|\u0002/).map((x,i)=>i%2?CB(x):escH(x)).join("");
const NT=s=>s.replace(/</g,"&lt;").replace(/>/g,"&gt;");
const WQ=(q,i,ar)=>`<div style="border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin:12px 0">`+EL(`<strong>Question ${i+1}.</strong> ${escH(q.q)}`+(q.c?CB(q.c):""))+[["a","A"],["b","B"]].map(([k,K])=>`<div style="margin:8px 0">${EL(escH(q[k]))}<details dir="ltr" style="text-align:left;margin:4px 0"><summary style="cursor:pointer;color:var(--accent)">Answer</summary>${AN(q[K])}${ar&&q.n&&k==="b"?`<div dir="rtl" style="text-align:right">${NT(q.n)}</div>`:""}</details></div>`).join("")+`</div>`;
const WK=(w,ar)=>`<h3>${ar?"اختياري: اختار وشوف السبب":"Multiple choice: pick, then read why"}</h3><div class="drill" data-drill="w${w}"></div><h3>${ar?"مقالي: اكتب إجابتك الأول، وبعدين افتح Answer":"Written: write your answer first, then open Answer"}</h3>`+REV[w-1].WR.map((q,i)=>WQ(q,i,ar)).join("");
const PW=(w,ar,en,c)=>PT([ar[0],ar[1],WK(w,1),...ar.slice(2)],[en[0],en[1],WK(w,0),...en.slice(2)],c);

PW(1,["أسبوع 1: أساسيات الويب","تلات أسئلة بتتكرر: مين بيعمل إيه من البروتوكولات، ترتيب تحميل الصفحة، والفرق بين موقع وتطبيق.",
"[[DNS]] دليل التليفونات، [[IP]] العنوان على الظرف، [[TCP]] البريد المسجل، [[HTTP]] اللغة المكتوبة جوه الجواب.",
"تخلط بين [[Accept]] و [[Content-Type]]: الأولى طلب، والتانية وصف للي مبعوت.","ارجع لصفحة [[Week 1]] لو أي بروتوكول مش واضح.",
"أنهي header بيبعته المتصفح عشان يقول عايز إيه؟",["Content-Type","Accept","Content-Length","Host"],"[[Host]] بيقول مين السيرفر."],
["Week 1: foundations of the Web","Three things repeat: which protocol does what, the order of loading a page, and website vs application.",
"DNS is the phone book, IP the address on the envelope, TCP registered post, HTTP the language inside the letter.",
"Mixing up Accept and Content-Type: the first is a wish, the second describes what was sent.","Return to the Week 1 page if any protocol is unclear.",
"Which header does the browser send to say what it wants back?",["Content-Type","Accept","Content-Length","Host"],"Host says which server."],1);

PW(2,["أسبوع 2، الـ HTML الجزء الأول","أسئلة \"طلع الغلطتين\": دور على [[alt]] ناقص، وسم مش مقفول، و [[src]] مكان [[href]].",
"زي مراجعة ورقة إملاء: امشي سطر سطر، وعند كل وسم اسأل: اتقفل؟ والخصائص صح؟",
"تقول الغلطة من غير ما تكتب رقم السطر والتصحيح. نص الدرجة بتروح.","نفس شكل سؤال [[Midterm]] الأول.",
"أنهي وسم مش محتاج يتقفل؟",["a","li","p","img"],"[[void element]]."],
["Week 2: HTML part 1","\"Find the two mistakes\": look for a missing alt, an unclosed tag, and src used for href.",
"Like proofreading: go line by line and at each tag ask: is it closed? Are its attributes right?",
"Naming the mistake without the line number and correction. That loses half the mark.","The same shape as the midterm's first written question.",
"Which tag needs no closing tag?",["a","li","p","img"],"A void element."],3);

PW(3,["أسبوع 3، الـ Tables و Forms","الـ [[name]] بيقرر يتبعت إيه، والـ [[id]] بيربط الـ [[label]]، والـ [[method]] بيقرر تتشاف في الـ [[URL]] ولا لأ.",
"[[id]] = رقم البطاقة جوه الصفحة. [[name]] = الاسم اللي بيتكتب على الطرد وهو رايح السيرفر.",
"في سؤال [[rowspan]] تعد خلايا كل صف لوحده. الخلية اللي نازلة من فوق محسوبة.","سؤال 6 في [[Midterm]] نفس الفكرة.",
"جدول 3 أعمدة، وفوق فيه خلية rowspan=\"2\". الصف اللي بعده محتاج كام td؟",["3","4","2","1"],"واحدة نازلة من فوق."],
["Week 3: tables and forms","name decides what is sent, id links the label, method decides whether it shows in the URL.",
"id is the ID card inside the page. name is what is written on the parcel going to the server.",
"In rowspan questions, counting each row alone. The cell hanging from above counts too.","Midterm question 6 is the same idea.",
"A 3-column table has a rowspan=\"2\" cell in the row above. How many td does the next row need?",["3","4","2","1"],"One cell hangs down from above."],2);

PW(4,["أسبوع 4، الـ CSS","احسب العرض، رتب القوة، واقرا [[min / max]] صح. التلاتة دول معظم الأسئلة.",
"[[border-box]]: كرتونة مقاسها ثابت والحشو بياكل من جوه. [[content-box]]: الحشو بيكبر الكرتونة.",
"تضيف [[margin]] للعرض. السؤال قال [[content + padding + border]].","نفس أسئلة 7 و 8 في [[Midterm]] بأرقام تانية.",
"width: 100px و padding: 10px و border: 2px و content-box. الإجمالي:",["124px","112px","100px","122px"],"100 + 20 + 4."],
["Week 4: CSS","Compute the width, rank the strength, and read min / max correctly. These are most of the questions.",
"border-box: a carton of fixed size, the padding eats from inside. content-box: the padding makes the carton bigger.",
"Adding margin to the width. The question says content + padding + border.","The same as midterm questions 7 and 8 with other numbers.",
"width: 100px, padding: 10px, border: 2px, content-box. Total:",["124px","112px","100px","122px"],"100 + 20 + 4."],0);

PW(5,["أسبوع 5، الـ JavaScript والـ DOM","ارسم جدول لكل متغير وامشي سطر سطر. وراقب تلاتة: [[+]] مع نص، [[break]] ناقص، و [[return]] ناقص.",
"زي كشف حساب: كل حركة سطر، والرصيد بعدها.",
"تقفز للناتج من غير خطوات. السؤال طلب [[count]] بعد كل عنصر.","جربنا كل كود هنا على [[Node]] والنواتج مطابقة.",
"let s = \"\"; for (let i = 1; i < 4; i++) s += i; قيمة s:",["6","\"1234\"","\"123\"","10"],"نص فاضي + أرقام = لزق، ووقف قبل 4."],
["Week 5: JavaScript and the DOM","Draw a column per variable and go line by line. Watch three things: + with a string, a missing break, a missing return.",
"Like a bank statement: each movement on a line, with the balance after it.",
"Jumping to the result without steps. The question asks for count after each item.","We ran every snippet here on Node and the outputs match.",
"let s = \"\"; for (let i = 1; i < 4; i++) s += i; What is s?",["6","\"1234\"","\"123\"","10"],"An empty string plus numbers concatenates, and it stops before 4."],2);

PW(6,["أسبوع 6، الـ HTTP و fetch و JSON","فيه [[await]] مرتين، و [[response.ok]] بإيدك، و [[JSON.stringify]] وانت باعت.",
"[[fetch]] زي طلب دليفري: الباب خبط ([[response]])، بس لسه لازم تفتح الكيس ([[response.json()]]).",
"تفتكر [[catch]] هيمسك [[404]]. [[fetch]] بتنجح طالما السيرفر رد.","نفس الكود هتكتبه في الـ [[models]].",
"مش عامل login وطلبت صفحة خاصة:",["403","404","500","401"],"[[403]] لما تكون معروف بس ممنوع."],
["Week 6: HTTP, fetch and JSON","Two awaits, check response.ok yourself, and JSON.stringify when sending.",
"fetch is like a delivery: the door bell rang (response), but you still have to open the bag (response.json()).",
"Thinking catch will catch a 404. fetch succeeds as long as the server answered.","You will write the same code in the coding models.",
"Not logged in, asking for a private page:",["403","404","500","401"],"403 is when you are known but not allowed."],3);

PW(7,["أسبوع 7، الـ Node و Express","فراغات السيرفر بتتكرر: [[json]] و [[static]] و [[get]] و [[params]] و [[listen]].",
"سيرفر [[Express]] زي وصفة ثابتة: [[require]]، [[app]]، [[use]]، [[routes]]، [[listen]].",
"تكتب [[42]] رقم في سؤال الـ [[JSON]]. القيمة جاية من الـ [[URL]] يبقى \"42\" بتنصيص.","الشرح كامل في [[Week 7]] و [[Lab 6]].",
"GET /items/9?big=1. قيمة req.query.big:",["1 (number)","\"1\"","true","\"9\""],"أي حاجة من الـ [[URL]] نص."],
["Week 7: Node and Express","The server blanks repeat: json, static, get, params, listen.",
"An Express server is a fixed recipe: require, app, use, routes, listen.",
"Writing 42 as a number in the JSON question. It comes from the URL, so it is \"42\" with quotes.","The full explanation is in Week 7 and Lab 6.",
"GET /items/9?big=1. req.query.big is:",["1 (number)","\"1\"","true","\"9\""],"Everything from the URL is a string."],1);

PW(8,["أسبوع 8، الـ REST و Middleware","لكل [[route]] احفظ كود النجاح وكود الغلط. ولكل [[middleware]] اسأل: رد؟ ولا [[next()]]؟",
TB(["[[Route]]","نجاح","غلطة شائعة"],[["[[GET list]]","[[200]]","–"],["[[GET one]]","[[200]]","[[404]]"],["[[POST]]","[[201]]","[[400]]"],["[[PATCH]]","[[200]]","[[404]]"],["[[DELETE]]","[[204]]","[[404]]"]]),
"[[400]] و [[404]]: لو البيانات غلط [[400]]، لو الحاجة مش موجودة [[404]].","جرب الطلبات بنفسك في أمثلة [[Week 8]] التفاعلية.",
"PATCH /todos/3 و 3 موجودة بس title فاضي:",["400","404","201","204"],"البيانات هي الغلط."],
["Week 8: REST and middleware","For each route memorize the success code and the error code. For each middleware ask: does it respond, or call next()?",
TB(["Route","Success","Common error"],[["GET list","200","–"],["GET one","200","404"],["POST","201","400"],["PATCH","200","404"],["DELETE","204","404"]]),
"400 vs 404: wrong data is 400, a missing thing is 404.","Try the requests yourself in Week 8's interactive examples.",
"PATCH /todos/3, and 3 exists, but title is empty:",["400","404","201","204"],"The data is what is wrong."],0);

PW(9,["أسبوع 9، الـ MongoDB و Mongoose","سطرين لازم تكتبهم من غير تفكير: [[find + sort]] و [[create]]، والاتنين قبلهم [[await]].",
"سطر [[Mongoose]] زي جملة: \"استنى، من الـ [[Todo]]، هات اللي خلصان، ورتبه\".",
"تكتب [[sort]] من غير "+IC("-1")+". دي الأقدم الأول.","الأخطاء التلاتة في آخر جزء من [[Week 9]].",
"أنهي واحدة ترجع null لو مفيش؟",["find","findOne","countDocuments","create"],"[[find]] ترجع [[array]]."],
["Week 9: MongoDB and Mongoose","Two lines to write without thinking: find + sort, and create, both after await.",
"A Mongoose line reads like a sentence: \"wait, from Todo, find the completed ones, and sort them\".",
"Writing sort without -1. That is oldest first.","The three errors are in the last part of Week 9.",
"Which returns null when nothing matches?",["find","findOne","countDocuments","create"],"find returns an array."],1);

const DR={};REV.forEach((w,i)=>{const c=["A","B","C","D"].map(v=>({v,label:v}));DR["w"+(i+1)]={choices:c,ar:w.MC.map((m,j)=>({t:MQ(m,j),a:m.a,why:NT(m.ar)})),en:w.MC.map((m,j)=>({t:MQ(m,j),a:m.a,why:escH(m.en)}))};});
const FN=[["p1","أول خطوة بعد كتابة عنوان معروف لأول مرة:","First step after typing a new address:",["HTTP request","DNS lookup","DOM","TCP close"],1,"محتاج [[IP]].","It needs an IP."],
["p2","رابط لصفحة في نفس الموقع. الأنسب:","A link to a page of the same site. Best:",["relative URL","absolute URL","URN","mailto"],0,"بيفضل شغال لو الدومين اتغير.","It keeps working if the domain changes."],
["p2","لوجو هيتعرض على لوحة إعلانات كبيرة:","A logo to be shown on a huge billboard:",["JPEG","PNG","SVG","WebP"],2,"[[vector]].","Vector."],
["p3","حقل له id=\"city\" ومفيش name. في السيرفر:","A field has id=\"city\" but no name. On the server:",["city = \"\"","city = null","error","it is not there"],3,"مابيتبعتش.","It is not sent."],
["p4","ثلاث classes ضد id واحد. مين يكسب؟","Three classes against one id. Which wins?",["the classes","the last one","the id","inline"],2,"[[(1,0,0)]].","(1,0,0)."],
["p4","border-box و width: 200px و padding: 20px و border: 5px. عرض المحتوى:","border-box, width: 200px, padding: 20px, border: 5px. Content width:",["150px","200px","160px","250px"],0,IC("200 - 40 - 10"),"200 − 40 − 10."],
["p5","\"7\" * \"2\" + \"1\" =","\"7\" * \"2\" + \"1\" =",["15","\"141\"","\"721\"","NaN"],1,"14 وبعدين لزق.","14, then concatenation."],
["p6","السيرفر واقع تماماً. fetch:","The server is completely down. fetch:",["resolves, ok false","returns 500","returns null","rejects, catch runs"],3,"مفيش رد أصلاً.","There is no response at all."],
["p7","req.body قيمتها undefined في POST. السطر الناقص:","req.body is undefined in a POST. Missing line:",["app.use(express.json())","app.listen(3000)","module.exports","npm init"],0,"قبل الـ [[routes]].","Before the routes."],
["p8","error handler فيه 3 parameters. Express هيعامله:","An error handler with 3 parameters. Express treats it as:",["an error handler","a route","a normal middleware","an error"],2,"لازم 4.","It needs 4."],
["p9","POST ناقص title و title عليه required:","POST without title, and title is required:",["CastError 400","ValidationError 400","11000 409","null 404"],1,"قاعدة [[schema]].","A schema rule."],
["p9","أحدث 5 بس:","Only the newest 5:",["find().limit(5)","find().sort({ createdAt: 1 }).limit(5)","find().skip(5)","find().sort({ createdAt: -1 }).limit(5)"],3,"رتب ثم خد.","Sort, then take."]];
const LECTURE=EX({key:"web-programming/r04",title:"Web Programming - Revision Sheet Weeks 1-9",course:CRS,number:4,kind:"review",
meta:META("Revision Sheet، Weeks 1–9 محلولة","84 MCQ + 33 written questions","CSC3101 Revision Sheet, Weeks 1–9","x"),parts:{ar:AR,en:EN},drills:DR,
final:{ar:FN.map(([p,a,,o,c,w])=>({text:a,opts:o,correct:c,part:p,why:w})),en:FN.map(([p,,e,o,c,,w])=>({text:e,opts:o,correct:c,part:p,why:w}))},
keyPoints:{ar:["الشيت من غير إجابات رسمية، والحل هنا بتاعنا. كل كود بيطبع حاجة شغلناه.","\"طلع الغلطة\": رقم السطر + التصحيح.","\"تتبع الكود\": جدول بقيمة المتغير بعد كل خطوة.","\"املا الفراغ\": شوف الأقواس بعد الفراغ، موجودة ولا لأ.","\"كود الحالة\": البيانات غلط [[400]]، مش موجود [[404]]، اتعمل [[201]].","\"اشرح ليه\": سبب واحد واضح أحسن من تلاتة عامين."],
en:["The sheet has no official answers; these are ours. We ran every snippet that prints something.","\"Find the mistake\": line number + correction.","\"Trace the code\": a table with the value after each step.","\"Fill the blank\": see whether brackets already follow the blank.","\"Status code\": wrong data 400, missing 404, created 201.","\"Explain why\": one clear reason beats three vague ones."]},
glossary:[["Trace","تمشي مع الكود سطر سطر","To follow code line by line"],["Specificity","قوة الـ selector","The strength of a selector"],["Fall-through","تكملة case من غير break","Continuing into the next case without break"],["Resolve / reject","نجاح / فشل الـ Promise","A Promise succeeding / failing"]]
});
LECTURE.meta.en.title="Web Programming · Revision Sheet, Weeks 1–9, solved";
