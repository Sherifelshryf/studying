/* Web & Network Programming (CSC3101) · Midterm Review · Weeks 1-5
   Source: "Revision/CSC3101_Final_Revision_Weeks1-5.pdf" (22 pages: weekly summaries, 61-question MCQ bank,
   essay model answers, coding tasks, traps cheat sheet). */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;
const C=s=>`<code>${escH(s)}</code>`;
/* VIEW: renders HTML/CSS as-is (no scripts). RUN: also runs JS; console.log prints under the demo. */
const VIEW=(html,h,label)=>`<figure class="fig"><iframe title="${label}" sandbox="" loading="lazy" srcdoc="${escH(`<body style="font:15px system-ui;margin:10px;color:#111;background:#fff">${html}</body>`).replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;
const RUN_HEAD=`<body style="font:14px/1.5 system-ui;margin:10px;color:#111;background:#fff">`+
 `<script>(function(){function add(t,c){var l=document.getElementById("log");if(!l){l=document.createElement("div");l.id="log";l.style.fontFamily="ui-monospace,monospace";document.body.appendChild(l)}`+
 `var d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;l.appendChild(d)}`+
 `console.log=function(){add([].map.call(arguments,function(v){return typeof v==="string"?v:String(v)}).join(" "))};`+
 `window.onerror=function(m){add(String(m),"#c00000");return true}})()<\/script>`;
const RUN=(code,h,label,html="")=>`<figure class="fig"><iframe title="${label}" sandbox="allow-scripts" loading="lazy" srcdoc="${escH(RUN_HEAD+html+"<div id=\"log\"></div><script>"+code+"<\/script></body>").replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;
const AUTO=t=>t.replace(/<td>/g,'<td dir="auto">');   /* English cells read left to right on the Arabic page */

/* ---------- shared review tables (English, as in the PDF) ---------- */
const T_LAYERS=AUTO(`<table><tr><th>Layer</th><th>Examples</th><th>Job</th></tr>
<tr><td>Application</td><td>HTTP, SMTP, FTP, DNS</td><td>The services you use</td></tr>
<tr><td>Transport</td><td>TCP, UDP</td><td>Reliable delivery and ordering</td></tr>
<tr><td>Internet</td><td>IP</td><td>Addressing and routing between networks</td></tr>
<tr><td>Network Access</td><td>Ethernet, Wi-Fi</td><td>The physical / link hardware</td></tr></table>`);
const T_PROTO=AUTO(`<table><tr><th>Protocol</th><th>Full name</th><th>What it is for</th></tr>
<tr><td>HTTP / HTTPS</td><td>HyperText Transfer Protocol (Secure)</td><td>Fetching and sending web pages / data</td></tr>
<tr><td>DNS</td><td>Domain Name System</td><td>Translating names like example.com into IP addresses</td></tr>
<tr><td>SMTP</td><td>Simple Mail Transfer Protocol</td><td>Sending email</td></tr>
<tr><td>FTP</td><td>File Transfer Protocol</td><td>Transferring files between computers</td></tr>
<tr><td>TCP</td><td>Transmission Control Protocol</td><td>Reliable, ordered delivery of data</td></tr>
<tr><td>IP</td><td>Internet Protocol</td><td>Addressing and routing packets</td></tr></table>`);
const T_URI=AUTO(`<table><tr><th>Term</th><th>Meaning</th><th>Example</th></tr>
<tr><td>URI</td><td>Umbrella term: any string identifying a resource (by location, name, or both)</td><td>(both below are URIs)</td></tr>
<tr><td>URL</td><td>A URI that also says how to fetch the resource</td><td>https://example.com/page.html</td></tr>
<tr><td>URN</td><td>Identifies a resource by name only; no location</td><td>urn:isbn:0451450523</td></tr></table>`);
const URL_ANAT=PRE(`https://www.example.com:443/courses/lab1.html?week=1#notes
\\_____/ \\_____________/ \\_/ \\______________/ \\______/ \\____/
 scheme        host       port      path          query   fragment`);
const T_STEPS=AUTO(`<table><tr><th>#</th><th>Step</th></tr>
<tr><td>1</td><td>You type a URL or click a link in the browser</td></tr>
<tr><td>2</td><td>The browser asks DNS to translate the domain name (example.com) into an IP address</td></tr>
<tr><td>3</td><td>The browser opens a connection to that IP and sends an HTTP request (e.g. GET /index.html)</td></tr>
<tr><td>4</td><td>The server processes it (reads a file, queries a database, runs code) and sends back an HTTP response (200 OK + HTML)</td></tr>
<tr><td>5</td><td>The browser receives the response and renders the page</td></tr></table>`);
const T_SITE=AUTO(`<table><tr><th>Website</th><th>Web application</th></tr>
<tr><td>Primarily static / lightly dynamic content</td><td>Interactive, dynamic, data-driven</td></tr>
<tr><td>Minimal interaction beyond reading and navigating</td><td>Authentication, storage, real-time updates</td></tr>
<tr><td>Examples: blogs, news portals, company pages</td><td>Examples: Gmail, online banking, e-commerce</td></tr>
<tr><td>Mostly front-end technologies</td><td>Needs front-end + back-end + database</td></tr></table>`);
const T_W2=AUTO(`<table><tr><th>Topic</th><th>Remember</th></tr>
<tr><td>HTML</td><td>Describes structure and meaning, not appearance. Markup, not a programming language (no variables, loops or logic).</td></tr>
<tr><td>Rendering pipeline</td><td>Parse HTML top to bottom → build the DOM → combine DOM + CSS for layout → paint pixels.</td></tr>
<tr><td>Void elements</td><td>&lt;br&gt; &lt;hr&gt; &lt;img&gt; (src and alt required) &lt;meta&gt; (charset, description, viewport) &lt;input&gt;: no closing tag.</td></tr>
<tr><td>Semantic HTML5</td><td>&lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;article&gt; &lt;footer&gt;: accessibility, SEO, readability. &lt;div&gt; only when nothing fits.</td></tr>
<tr><td>Headings</td><td>Exactly one &lt;h1&gt; per page. Pick the level by the outline, never by size; don't skip levels.</td></tr>
<tr><td>Inline semantics</td><td>&lt;strong&gt; importance (bold), &lt;em&gt; stress (italic), &lt;mark&gt; highlight, &lt;small&gt; &lt;sub&gt; &lt;sup&gt;.</td></tr>
<tr><td>Block vs inline</td><td>Block: new line, full width (&lt;p&gt; &lt;h1&gt; &lt;div&gt; &lt;ul&gt; &lt;section&gt;). Inline: flows in text (&lt;strong&gt; &lt;em&gt; &lt;a&gt; &lt;span&gt; &lt;img&gt;).</td></tr>
<tr><td>Entities</td><td>&amp;lt; &lt; · &amp;gt; &gt; · &amp;amp; &amp; · &amp;nbsp; non-breaking space · &amp;copy; ©</td></tr>
<tr><td>Lists</td><td>&lt;ul&gt; order-free, &lt;ol&gt; sequence matters, items always &lt;li&gt;. &lt;ol start="3" type="A"&gt; starts at C. A nested list goes inside an &lt;li&gt;.</td></tr>
<tr><td>Links</td><td>Absolute (full address, breaks if the domain changes) vs relative (about.html, ../images/logo.png). target="_blank" + rel="noopener noreferrer". mailto: is not relative.</td></tr>
<tr><td>Images</td><td>alt describes content and purpose (≤ ~125 chars); decorative → alt="". width/height reserve space. JPEG photos, PNG transparency, SVG logos, WebP modern.</td></tr>
<tr><td>Limits of HTML</td><td>Unstyled (→ CSS) and static (→ JavaScript). By design: HTML = meaning and structure.</td></tr></table>`);
const T_TABLETAGS=AUTO(`<table><tr><th>Tag</th><th>Role</th></tr>
<tr><td>&lt;table&gt; / &lt;tr&gt;</td><td>Whole table / a row</td></tr>
<tr><td>&lt;th&gt;</td><td>Header cell (bold + centred by default); add scope="col" / scope="row"</td></tr>
<tr><td>&lt;td&gt;</td><td>Standard data cell</td></tr>
<tr><td>&lt;caption&gt;</td><td>Title for the whole table; announced first by screen readers</td></tr>
<tr><td>&lt;thead&gt; &lt;tbody&gt; &lt;tfoot&gt;</td><td>Header / main / summary rows (semantic clarity, easier styling)</td></tr>
<tr><td>colspan="n" / rowspan="n"</td><td>Cell spans n columns / n rows</td></tr></table>`);
const H_SCHED=`<table border="1" style="border-collapse:collapse">
  <tr> <th>Day</th> <th>Time</th> <th>Subject</th> </tr>
  <tr>
    <td rowspan="2">Monday</td>
    <td>9:00 AM</td> <td>HTML</td>
  </tr>
  <tr>
    <td>10:00 AM</td> <td>CSS</td>
  </tr>
  <tr> <td>Wednesday</td> <td>11:00 AM</td> <td>JavaScript</td> </tr>
  <tr>
    <td>Thursday</td>
    <td colspan="2">Web Design Workshop</td>
  </tr>
</table>`;
const T_FORMS=AUTO(`<table><tr><th>Point</th><th>Remember</th></tr>
<tr><td>&lt;form action method&gt;</td><td>action = where data is sent, method = GET or POST. Flow: fill (client) → submit (HTTP request) → server processes.</td></tr>
<tr><td>Input types</td><td>text, email (checks @), password (masked), number (spinner, min/max), checkbox (many), radio (one per shared name), date, file (needs enctype="multipart/form-data").</td></tr>
<tr><td>name vs id</td><td>name = the key the value is sent under (no name → not sent). id = connects the input to its &lt;label for&gt;.</td></tr>
<tr><td>placeholder</td><td>Grey hint text, not a label (disappears when typing; many assistive tools ignore it).</td></tr>
<tr><td>Validation attributes</td><td>required, pattern="[0-9]{10}" + title="Enter 10 digits", minlength / maxlength, min / max.</td></tr>
<tr><td>&lt;fieldset&gt; + &lt;legend&gt;</td><td>Group related controls with one shared caption, announced before the group.</td></tr>
<tr><td>&lt;textarea&gt; / &lt;select&gt;</td><td>rows/cols only suggest size; every &lt;option&gt; lives inside &lt;select&gt;.</td></tr>
<tr><td>GET vs POST</td><td>GET: query string, visible in URL and history, for read-only (search). POST: request body, for sensitive or data-changing (login, contact).</td></tr></table>`);
const T_SPEC=AUTO(`<table><tr><th>Selector</th><th>Score</th><th>Notes</th></tr>
<tr><td>p</td><td>0-0-1</td><td>element</td></tr>
<tr><td>.intro</td><td>0-1-0</td><td>class beats element</td></tr>
<tr><td>#main</td><td>1-0-0</td><td>ID beats class</td></tr>
<tr><td>#main .intro</td><td>1-1-0</td><td>ID + class</td></tr>
<tr><td>p#main.intro (lecture example)</td><td>1-1-1</td><td>crimson wins over navy and black</td></tr>
<tr><td>nav a</td><td>0-0-2</td><td>two elements; still loses to a single .link (0-1-0)</td></tr></table>`);
const T_FLEX=AUTO(`<table><tr><th>Property</th><th>What it does</th></tr>
<tr><td>justify-content</td><td>Aligns items along the MAIN axis (center, space-between, ...)</td></tr>
<tr><td>align-items</td><td>Aligns items along the CROSS axis (needs a container height to show)</td></tr>
<tr><td>flex-wrap: wrap</td><td>Lets items flow onto multiple lines when out of space</td></tr>
<tr><td>flex-direction</td><td>row (default) or column (column swaps the axes)</td></tr>
<tr><td>gap</td><td>Consistent spacing between items without margins</td></tr></table>`);
const T_DOM=AUTO(`<table><tr><th>Task</th><th>Code</th><th>Notes</th></tr>
<tr><td>Change text</td><td>el.textContent = "Saved!"</td><td>Safe default: plain text, never parsed as HTML</td></tr>
<tr><td>Change HTML</td><td>el.innerHTML = "&lt;b&gt;Hi&lt;/b&gt;"</td><td>Parses markup; dangerous with user input (script injection); only for trusted markup</td></tr>
<tr><td>Inline style</td><td>el.style.display = "block"</td><td>Quick one-off change</td></tr>
<tr><td>Classes</td><td>el.classList.add("error") / .remove() / .toggle()</td><td>Preferred: styling stays in CSS, behaviour in JS</td></tr>
<tr><td>Toggle with condition</td><td>el.classList.toggle("invalid", false)</td><td>2nd argument false → removes (or leaves off); true → adds</td></tr></table>`);
const T_TRAPS=AUTO(`<table><tr><th>Topic</th><th>Trap</th><th>Correct</th></tr>
<tr><td>Internet vs Web</td><td>"They are the same thing"</td><td>Internet = network (TCP/IP). Web = a service (HTTP) on top. Late 1960s vs 1989–1991</td></tr>
<tr><td>URL vs URN</td><td>Treating every identifier as a URL</td><td>URL says how/where to fetch; urn:isbn:... is a URN (name only)</td></tr>
<tr><td>HTTP 200</td><td>"Page not found"</td><td>200 = OK, content returned</td></tr>
<tr><td>HTML</td><td>Calling it a programming language</td><td>Markup: structure and meaning, no logic</td></tr>
<tr><td>Headings</td><td>Using &lt;h4&gt; for smaller text</td><td>One &lt;h1&gt;; levels follow the outline, not the size</td></tr>
<tr><td>alt text</td><td>alt="image" / filename / missing</td><td>Describe content; decorative = alt=""</td></tr>
<tr><td>Entities</td><td>Typing &lt; in text</td><td>&amp;lt; &amp;gt; &amp;amp; &amp;nbsp; &amp;copy;</td></tr>
<tr><td>Nesting</td><td>&lt;span&gt; containing &lt;p&gt; / &lt;div&gt;; crossed tags</td><td>Close in reverse order; block never inside inline</td></tr>
<tr><td>Tables</td><td>Using them for layout; no &lt;th&gt; / &lt;caption&gt;</td><td>Only tabular data; add scope, caption, thead/tbody</td></tr>
<tr><td>rowspan / colspan</td><td>Mixing them up; wrong cell count</td><td>rowspan = rows, colspan = columns; rows must add up</td></tr>
<tr><td>Forms</td><td>No name; placeholder as label; for ≠ id</td><td>name = key sent; &lt;label for&gt; = input id; radios share a name</td></tr>
<tr><td>GET vs POST</td><td>Sending a password with GET</td><td>POST for sensitive/data-changing; GET visible in URL</td></tr>
<tr><td>Specificity</td><td>Thinking the later rule always wins; 10 classes beat an ID</td><td>ID &gt; class &gt; element; tie → later rule wins</td></tr>
<tr><td>opacity</td><td>Using it to fade a background only</td><td>rgba() on background-color</td></tr>
<tr><td>box-sizing</td><td>Forgetting padding adds to width</td><td>border-box includes padding + border</td></tr>
<tr><td>Flex axes</td><td>Mixing justify-content / align-items</td><td>justify = main axis, align = cross axis; column swaps them</td></tr>
<tr><td>Grid</td><td>Using Grid for a single row</td><td>Flex = 1D; Grid = 2D; fr = share of free space</td></tr>
<tr><td>Responsive</td><td>No viewport tag; max-width in mobile-first</td><td>Viewport meta in every &lt;head&gt;; mobile-first uses min-width</td></tr>
<tr><td>JS equality</td><td>==</td><td>Always === / !==</td></tr>
<tr><td>return</td><td>console.log instead of return</td><td>Without return → undefined</td></tr>
<tr><td>switch</td><td>Missing break</td><td>Falls through to the next case</td></tr>
<tr><td>while</td><td>Forgetting the update</td><td>Infinite loop</td></tr>
<tr><td>Template literal</td><td>Using "quotes" with \${}</td><td>Needs backticks</td></tr>
<tr><td>DOM</td><td>innerHTML with user input</td><td>textContent by default; classList over inline style</td></tr>
<tr><td>Selectors</td><td>querySelector when you need all</td><td>querySelectorAll returns all matches</td></tr>
<tr><td>Forms + JS</td><td>Forgetting preventDefault(); only validating on input</td><td>Call it in submit; re-validate at submit</td></tr></table>`);

/* ---------- code from the review ---------- */
const C_LIVEFORM=`const form = document.querySelector("#contactForm");
const email = document.querySelector("#email");
const error = document.querySelector("#emailError");

function validateEmail() {
  const ok = email.value.includes("@");
  error.classList.toggle("invalid", !ok);       // show/hide the error via a CSS class
  error.textContent = ok ? "" : "Enter a valid email";   // textContent: safe
  return ok;
}

email.addEventListener("input", validateEmail);           // live check on every keystroke

form.addEventListener("submit", function (event) {
  event.preventDefault();                        // stop the page reload
  if (!validateEmail()) { return; }              // RE-validate at submit time
  console.log("Submitted by:", event.target);
});`;
const H_LIVEFORM=`<style>.invalid{color:#b00000}</style><form id="contactForm"><label for="email">Email</label> <input id="email" name="email"> <button>Send</button> <span id="emailError"></span></form>`;
const C_LIVEFORM_RUN=C_LIVEFORM.replace('console.log("Submitted by:", event.target);','console.log("Submitted by: <form id=\\"" + event.target.id + "\\">");');
const C_E19=`function add(a, b) { console.log(a + b); }
let result = add(3, 4);
console.log("result is", result);`;
const C_E13=`let day = "Mon";
switch (day) {
  case "Mon": console.log("Lecture day");
  case "Wed": console.log("Lab day"); break;
  default:     console.log("No class");
}`;
const H_E2=`<ol start="3" type="A">
  <li>Step three</li>
  <li>Step four</li>
</ol>`;
const C_E9=`p            { color: black;   }
.intro       { color: navy;    }
#main .intro { color: crimson; }

<p id="main" class="intro">Text</p>`;
const H_E12=`<style>.card{width:300px;padding:20px;border:5px solid #333;margin:4px 0;background:#eef;font:13px system-ui}.bb{box-sizing:border-box}</style>
<div class="card">content-box: 300 + 2×20 + 2×5 = 350px wide</div>
<div class="card bb">border-box: exactly 300px wide</div>`;
const H_TASK1=`<table>
  <caption>Weekly Plan</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Subject</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Monday</th><td>HTML</td></tr>
    <tr><th scope="row">Tuesday</th><td>CSS</td></tr>
    <tr><th scope="row">Wednesday</th><td>JavaScript</td></tr>
    <tr><td colspan="2">Thursday (workshop)</td></tr>
  </tbody>
</table>`;
const C_TASK2=`*, *::before, *::after { box-sizing: border-box; }
img { max-width: 100%; height: auto; }

.navbar { display: flex; justify-content: space-between; align-items: center; padding: 16px; }
.navbar a { text-decoration: none; color: white; }
.navbar a:hover { color: crimson; }

.hero { display: flex; justify-content: center; align-items: center; height: 200px; }

.cards { display: grid; grid-template-columns: 1fr; gap: 16px; }      /* mobile first: 1 column */
@media (min-width: 900px) {
  .cards { grid-template-columns: repeat(3, 1fr); }                    /* wide screens: 3 columns */
}
.overlay { background-color: rgba(19, 35, 59, 0.5); color: white; }    /* text stays opaque */`;
const H_TASK2=`<style>${C_TASK2.replace(/min-width: 900px/,"min-width: 500px")}
body{margin:0}.navbar{background:#13233b}.hero{height:90px;background:#eef}.cards{padding:12px}.cards div{background:#ddd;padding:12px;border-radius:6px}.overlay{padding:8px}</style>
<nav class="navbar"><strong style="color:white">Logo</strong><span><a href="#">Home</a> · <a href="#">About</a></span></nav>
<div class="hero">centred both ways</div>
<div class="cards"><div>Card 1</div><div>Card 2</div><div>Card 3</div></div>
<div style="background:linear-gradient(90deg,#e33,#39f)"><div class="overlay">rgba overlay: text stays opaque</div></div>`;
const C_TASK3=`// HTML: <input id="score" type="number"> <button id="go">Grade</button> <p id="out"></p>
function letter(score) {
  if (score >= 90) { return "A"; }
  else if (score >= 80) { return "B"; }
  else if (score >= 70) { return "C"; }
  return "F";
}

const input = document.querySelector("#score");
const out   = document.querySelector("#out");

document.querySelector("#go").addEventListener("click", function () {
  const score = Number(input.value);
  out.textContent = \`Grade: \${letter(score)}\`;     // textContent: safe
});

// list all .card elements
const cards = document.querySelectorAll(".card");
for (const card of cards) { card.classList.add("featured"); }`;
const H_TASK3=`<style>.featured{background:#ffe9a8}.card{display:inline-block;border:1px solid #bbb;padding:2px 8px;margin:2px;border-radius:6px}</style>
<input id="score" type="number" value="90"> <button id="go">Grade</button> <p id="out"></p>
<span class="card">card</span><span class="card">card</span>`;

/* ---------- the MCQ bank (questions kept in English, as in the exam) ---------- */
/* [week, question, [A,B,C,D], answer letter, part id, why (en), why (ar)] */
const BANK=[
[1,"Which best defines the Internet?",["A single website that connects computers","A global network of networks using the TCP/IP protocol suite","Another name for the World Wide Web","A type of web browser"],"B","p1","The Internet is the infrastructure (network of networks on TCP/IP). A website is one thing hosted on it; the Web and browsers are services/software on top.","الـ Internet هو البنية التحتية (network of networks على TCP/IP). الـ website حاجة متخزنة عليه، والـ Web والـ browsers خدمات وبرامج فوقه."],
[1,"Which of the following is a service that runs ON TOP OF the Internet, rather than being the Internet itself?",["TCP/IP","Ethernet cabling","The World Wide Web","IP addressing"],"C","p1","TCP/IP, Ethernet and IP addressing are all part of the network infrastructure. The Web (HTTP) is a service riding on it, like email.","TCP/IP و Ethernet و IP addressing كلهم جزء من الـ infrastructure. الـ Web (HTTP) خدمة ماشية فوقه زي الإيميل."],
[1,"In the client-server model, what role does a web browser normally play?",["Server","Client","Router","Protocol"],"B","p1","The browser requests resources; the server listens and responds.","الـ browser بيطلب الـ resources، والسيرفر بيسمع ويرد."],
[1,"Which HTML element contains the metadata of a page (title, character encoding) rather than visible content?",["<body>","<html>","<head>","<meta-data>"],"C","p1","<head> holds <title>, <meta charset> etc. and is never rendered directly; <body> holds visible content; <meta-data> does not exist.","الـ <head> فيه <title> و <meta charset> ومش بيتعرض؛ الـ <body> للمحتوى الظاهر؛ و <meta-data> مش موجود أصلاً."],
[1,"An HTTP response with status code 200 means:",["The page was not found","The server encountered an internal error","The request succeeded and the content is being returned","The client is not authorized"],"C","p1","200 = \"OK, here is your content\". Not found is 404, server error is 500, unauthorised is 401/403.","200 = \"OK، ده المحتوى\". الـ 404 not found، و 500 server error، و 401/403 مش مسموح."],
[1,"Which of the following is a URL, i.e. an identifier that also tells the browser how to fetch the resource?",["urn:isbn:0451450523","https://example.com/page.html","example","HTTP"],"B","p1","A URL includes the scheme (how) and location. urn:isbn... is a URN (name only); example and HTTP are just words.","الـ URL فيه الـ scheme (إزاي) والمكان. urn:isbn... ده URN (اسم بس)؛ والباقي مجرد كلام."],
[1,"Which statement best distinguishes the Internet from the World Wide Web?",["The Internet is the network infrastructure; the Web is one HTTP-based service that runs on top of it","They are two names for exactly the same thing","The Web existed before the Internet did","The Internet can only carry email traffic"],"A","p1","Internet: late 1960s, TCP/IP. Web: 1989–1991, HTTP. The Internet carries email, FTP, streaming and more.","الـ Internet من أواخر الستينات على TCP/IP؛ الـ Web من 1989–1991 على HTTP. والـ Internet بيشيل إيميل و FTP و streaming وغيرهم."],
[1,"In the request/response cycle covered in lecture, what is DNS responsible for?",["Encrypting the HTTP request","Translating a domain name like example.com into an IP address","Compressing the response body","Storing browser cookies"],"B","p1","DNS is the \"phone book\": step 2 of the cycle turns the domain into the IP address the browser connects to.","الـ DNS هو \"دليل التليفونات\": الخطوة 2 بتحوّل الـ domain لـ IP address."],
[2,"Which statement about HTML is correct?",["HTML is a programming language with variables and loops","HTML describes structure and meaning, not visual appearance","HTML and CSS are the same technology","HTML can only be edited using a web browser"],"B","p2","HTML is markup (no logic). CSS handles appearance. HTML is plain text editable in any editor (VS Code).","HTML markup من غير logic. الشكل شغل CSS. وملف HTML نص عادي يتعدّل في أي editor."],
[2,"Which element should be used exactly once per page to represent its main topic?",["<h6>","<title>","<h1>","<header>"],"C","p2","One <h1> per page, like a document title. <title> is the browser-tab title in <head>, not the page heading.","<h1> واحد في الصفحة زي عنوان المستند. الـ <title> عنوان التاب جوه الـ <head>، مش عنوان الصفحة."],
[2,"Which list type is correct for installation steps that must be followed in order?",["<ul>","<ol>","<dl>","<nav>"],"B","p2","Sequence matters → ordered list <ol>. <ul> is for order-free items.","الترتيب مهم ← <ol>. و <ul> للحاجات اللي ترتيبها مش فارق."],
[2,"Which attribute of <img> is essential for accessibility?",["src","alt","width","loading"],"B","p2","alt is read by screen readers and shown if the image fails. src is needed for the image to load, but it is not the accessibility attribute.","الـ alt بيقراه الـ screen reader وبيظهر لو الصورة ما اتحملتش. الـ src لازم للتحميل بس مش هو attribute الـ accessibility."],
[2,"Which is a RELATIVE URL?",["https://example.com/about.html","about.html","mailto:me@example.com","ftp://files.example.com"],"B","p2","A relative URL is a path from the current file. The others include a scheme (https, mailto, ftp).","الـ relative URL مسار من الملف الحالي. الباقي فيه scheme (https و mailto و ftp)."],
[2,"Which HTML version introduced native semantic elements like <header>, <nav>, and <article>?",["HTML 2.0","HTML 4.01","XHTML","HTML5"],"D","p2","Semantic structural elements arrived with HTML5 (the <!DOCTYPE html> we use).","الـ semantic elements جت مع HTML5 (الـ <!DOCTYPE html> اللي بنستخدمه)."],
[2,"Which element is designed to wrap a page's primary group of navigation links?",["<menu>","<nav>","<links>","<aside>"],"B","p2","<nav> lets screen-reader users jump straight to navigation. <links> does not exist; <aside> is side content.","<nav> بيخلي مستخدم الـ screen reader ينط للـ navigation على طول. <links> مش موجود، و <aside> للمحتوى الجانبي."],
[2,"Which element correctly holds one item inside an <ol> or <ul> list?",["<li>","<item>","<point>","<dt>"],"A","p2","<li> = list item. <dt> is a term inside a description list <dl>.","<li> = list item. و <dt> ده term جوه <dl>."],
[2,"Which HTML entity correctly displays a literal < character?",["&lt;","&amp;","&gt;","&copy;"],"A","p2","&lt; = less-than. &gt; is >, &amp; is &, &copy; is the copyright sign.","&lt; = أصغر من. و &gt; هو >، و &amp; هو &، و &copy; علامة الحقوق."],
[2,"Which best describes the order of the browser's rendering pipeline?",["CSS is applied before the DOM is even built","The DOM is parsed from HTML first, then CSS is applied, then the page is painted","Painting happens before parsing","JavaScript always runs before any HTML is parsed"],"B","p2","Parse HTML → build DOM → combine with CSS for layout → paint pixels.","Parse HTML ← build DOM ← CSS للـ layout ← paint."],
[3,"Which element is the correct generic container for a small piece of inline text you want to style or script individually?",["<div>","<span>","<section>","<td>"],"B","p3","<span> = generic inline. <div> is generic block; <section> is semantic; <td> is a table cell.","<span> = generic inline. و <div> generic block، و <section> semantic، و <td> خانة جدول."],
[3,"Tables should primarily be used for:",["Positioning a sidebar next to page content","Genuinely tabular data (rows/columns of related values)","Creating navigation menus","Wrapping the entire page"],"B","p3","Tables present real tabular data. A, C and D are the old layout misuse; use Flexbox/Grid.","الجداول للداتا الجدولية بس. التلات التانيين استخدام قديم غلط للـ layout؛ استخدم Flexbox/Grid."],
[3,"Which attribute correctly associates a <label> with its <input>?",["label matches input's class","label's for matches input's id","label's name matches input's name","No association is needed if they are next to each other"],"B","p3","<label for=\"email\"> + <input id=\"email\">. Class and name are unrelated; position alone does not create the link.","<label for=\"email\"> مع <input id=\"email\">. الـ class والـ name ملهمش دعوة، والمكان لوحده مش بيربط."],
[3,"Which HTML attribute prevents a form from being submitted while a field is empty, without any JavaScript?",["placeholder","required","value","name"],"B","p3","required blocks submission until filled. placeholder is only a hint.","required بيمنع الـ submit لحد ما الخانة تتملي. الـ placeholder مجرد تلميح."],
[3,"Which HTTP method keeps submitted data out of the URL and browser history?",["GET","POST","LINK","HEAD"],"B","p3","POST sends data in the request body. GET appends a visible query string.","POST بيبعت الداتا في الـ body. و GET بيلزقها في الـ URL كـ query string ظاهر."],
[3,"Which element should wrap the header row(s) of a data table?",["<tbody>","<thead>","<tfoot>","<caption>"],"B","p3","<thead> header rows, <tbody> main rows, <tfoot> summary rows, <caption> the title.","<thead> للصفوف العنوان، و <tbody> الأساسية، و <tfoot> الملخص، و <caption> العنوان."],
[3,"What does the colspan attribute on a <td> or <th> do?",["Spans the cell across multiple rows","Spans the cell across multiple columns","Changes the cell's background color","Sorts the column alphabetically"],"B","p3","colspan = columns. Option A describes rowspan.","colspan = أعمدة. الاختيار الأول ده rowspan."],
[3,"Which element gives a table a visible title that screen readers announce before the table content?",["<thead>","<caption>","<th>","<legend>"],"B","p3","<caption> titles the table. <legend> titles a <fieldset>, not a table.","<caption> عنوان الجدول. و <legend> عنوان الـ <fieldset> مش الجدول."],
[3,"Which <input> type gives a built-in numeric spinner and basic validation in modern browsers?",["type=\"text\"","type=\"number\"","type=\"email\"","type=\"search\""],"B","p3","number gives the spinner and numeric validation (often with min/max). email validates the @ format only.","number بيدّي spinner و validation للأرقام (غالباً مع min/max). و email بيشيك على الـ @ بس."],
[3,"Based on the 'Rules of Nesting', which of the following is invalid HTML?",["<p><span>text</span></p>","<span><p>text</p></span>","<div><p>text</p></div>","<ul><li>text</li></ul>"],"B","p3","A block element (<p>) cannot go inside an inline element (<span>). The others are valid: inline in block, block in block, li in ul.","block (<p>) مينفعش جوه inline (<span>). الباقي صح: inline جوه block، و block جوه block، و li جوه ul."],
[4,"Which method of adding CSS is recommended for a real, multi-page site?",["Inline style attributes on every element","An internal <style> block copy-pasted on every page","One external stylesheet linked from every page","Writing styles directly into the browser console"],"C","p4","One external .css file is maintainable, reusable and cacheable. Inline/internal copies must be edited everywhere.","ملف .css خارجي واحد سهل الصيانة وبيتعمله cache. النسخ الـ inline والـ internal لازم تتعدل في كل مكان."],
[4,"Which selector should you generally prefer for reusable styling patterns?",["ID selector (#name)","Class selector (.name)","Universal selector (*)","Attribute selector only"],"B","p4","Classes are reusable and have moderate specificity. IDs must be unique and are hard to override.","الـ class بيتعاد استخدامه و specificity بتاعته معقولة. الـ ID لازم يكون فريد وصعب تعمله override."],
[4,"What does box-sizing: border-box change?",["It removes all borders","width/height now include padding and border","It disables margins","It makes elements transparent"],"B","p4","Width/height include padding + border, so the element is exactly the size you set.","الـ width/height بقوا شاملين الـ padding والـ border، فالعنصر بالمقاس اللي كتبته بالظبط."],
[4,"Which property fades only an element's background, leaving its text fully readable?",["opacity","background-color with rgba()","visibility","filter: blur()"],"B","p4","rgba() alpha affects only the background colour. opacity fades the whole element, text included.","الـ alpha في rgba() بيأثر على لون الخلفية بس. و opacity بيبهّت العنصر كله بالنص."],
[4,"Which of these selectors has the highest specificity?",["p",".intro","#main","*"],"C","p4","ID 1-0-0 > class 0-1-0 > element 0-0-1 > universal 0-0-0.","ID 1-0-0 > class 0-1-0 > element 0-0-1 > universal 0-0-0."],
[4,"What is the correct order of the CSS box model's layers, from innermost to outermost?",["Border, Padding, Content, Margin","Content, Padding, Border, Margin","Margin, Border, Padding, Content","Content, Border, Padding, Margin"],"B","p4","Content → Padding (inside the border) → Border → Margin (outside). Option C is the reverse.","Content ← Padding (جوه الـ border) ← Border ← Margin (برّه). الاختيار التالت هو العكس."],
[4,"Which pseudo-class applies a style only while the mouse pointer is over an element?",[":focus",":active",":hover",":visited"],"C","p4",":hover = pointer over. :focus = keyboard/selected, :active = while being pressed, :visited = visited links.",":hover = الماوس فوقه. :focus = متحدد بالكيبورد، :active = وهو بيتداس، :visited = لينكات اتزارت."],
[4,"Flexbox is best described as a tool for:",["Two-dimensional layout (rows and columns together)","One-dimensional layout (a single row or column)","Adding animations","Validating forms"],"B","p4","Flexbox = 1D. Grid is the 2D tool.","Flexbox = بُعد واحد. و Grid للبعدين."],
[4,"Which property aligns flex items along the MAIN axis?",["align-items","justify-content","flex-wrap","grid-template-columns"],"B","p4","justify-content = main axis; align-items = cross axis.","justify-content = الـ main axis؛ و align-items = الـ cross axis."],
[4,"Which meta tag is required for responsive design to work correctly on real mobile devices?",["<meta charset=\"UTF-8\">","<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">","<meta name=\"description\" content=\"...\">","<meta name=\"robots\" content=\"index\">"],"B","p4","The viewport tag makes phones use their real width; without it pages render at a fake desktop width and zoom out.","الـ viewport tag بيخلي الموبايل يستخدم عرضه الحقيقي؛ من غيره الصفحة بتترسم بعرض desktop وهمي وتصغر."],
[4,"In mobile-first design, media queries most commonly use:",["max-width, starting from desktop styles","min-width, starting from mobile base styles","orientation only","No media queries at all"],"B","p4","Base styles target phones; min-width queries add layout for larger screens.","الـ base styles للموبايل، و min-width بتضيف layout للشاشات الأكبر."],
[4,"Which CSS Grid unit divides remaining space proportionally between columns?",["px","%","fr","em"],"C","p4","fr = fraction of the free space; 1fr 2fr gives a 1:2 split.","fr = جزء من المساحة الفاضية؛ 1fr 2fr = نسبة 1:2."],
[4,"Which declaration set centers an item both horizontally and vertically inside a flex container?",["text-align: center","display: flex; justify-content: center; align-items: center","float: center","margin: center"],"B","p4","Flex + centre on both axes. float: center and margin: center are not valid values; text-align only centres text horizontally.","flex + center على المحورين. float: center و margin: center قيم مش موجودة، و text-align بيوسّط النص أفقياً بس."],
[4,"Which media query applies its rules only when the viewport is at least 900px wide?",["@media (max-width: 900px)","@media (min-width: 900px)","@media (width: 900)","@media (orientation: 900px)"],"B","p4","\"At least\" = min-width. max-width: 900px is \"at most\"; the others are invalid or exact-match.","\"على الأقل\" = min-width. و max-width: 900px يعني \"على الأكتر\"؛ والباقي غلط أو مطابقة بالظبط."],
[5,"Which keyword should you use by default when declaring a variable that will not be reassigned?",["var","let","const","static"],"C","p5","const by default; switch to let only when reassignment is needed. var is avoided; static is not a JS variable keyword.","const افتراضياً، و let بس لو هتعيد التعيين. var نبعد عنه، و static مش keyword للمتغيرات في JS."],
[5,"What does console.log(\"5\" === 5) print?",["true","false","\"5\"","undefined"],"B","p5","=== compares type too: string vs number → false. (== would give true.)","=== بيقارن النوع: string مقابل number ← false. (== كانت هتدّي true.)"],
[5,"Which statement about function return values is correct?",["console.log() inside a function sends a value back to the caller","return sends a value back to the caller; console.log() only displays it","A function without return automatically returns 0","Arrow functions cannot use return"],"B","p5","Without return a function gives back undefined, not 0. Arrow functions can use return (or an implicit return).","من غير return الـ function بترجّع undefined مش 0. والـ arrow functions تقدر تستخدم return (أو implicit return)."],
[5,"What happens if a switch case is missing its break statement?",["A syntax error occurs","Execution 'falls through' into the next case","The switch is skipped entirely","Only the default case runs"],"B","p5","Without break, the code continues running the following case(s).","من غير break الكود بيكمّل في الـ cases اللي بعده."],
[5,"Which is the most likely cause of an infinite while loop?",["Using === instead of ==","The loop's condition variable is never updated toward becoming false","Using a template literal inside the loop","Declaring the loop variable with const"],"B","p5","If nothing changes the condition (e.g. missing count++) it stays true forever. (A const counter would throw an error, not loop.)","لو مفيش حاجة بتغيّر الشرط (زي نسيان count++) يفضل true للأبد. (const كان هيعمل error مش loop.)"],
[5,"Which line correctly builds the text Hi Ada using a template literal, given const name = \"Ada\"?",["\"Hi ${name}\"","`Hi ${name}`","'Hi ${name}'","Hi {name}"],"B","p5","Template literals need backticks; double/single quotes print ${name} literally.","الـ template literal محتاج backticks؛ الـ quotes العادية بتطبع ${name} حرفياً."],
[5,"What does a function return if it has no explicit return statement?",["null","0","undefined","It throws an error"],"C","p5","No return → undefined.","من غير return ← undefined."],
[5,"Which method returns ALL elements matching a CSS selector, as a list you can loop over?",["document.getElementById","document.querySelector","document.querySelectorAll","document.createElement"],"C","p5","querySelectorAll = all matches. querySelector = first only; getElementById = one; createElement creates a new element.","querySelectorAll = كل اللي بيطابق. querySelector = أول واحد، و getElementById = واحد، و createElement بيعمل element جديد."],
[5,"Which property is the safer default for displaying text that may include user input?",["innerHTML","textContent","outerHTML","style"],"B","p5","textContent treats input as plain text. innerHTML / outerHTML parse HTML and can enable script injection.","textContent بيعامل الـ input كنص عادي. و innerHTML / outerHTML بيعملوا parse للـ HTML وممكن يسمحوا بـ script injection."],
[5,"What must be called inside a form's submit handler to stop the page from reloading?",["event.stopPropagation()","event.preventDefault()","form.reset()","console.log()"],"B","p5","preventDefault() cancels the default submit/reload. stopPropagation() only stops the event bubbling.","preventDefault() بيلغي الـ reload. و stopPropagation() بيوقف الـ bubbling بس."],
[5,"Which event fires on every keystroke inside a text field?",["change","click","input","submit"],"C","p5","input fires on every change of the value; change fires when the field loses focus after a change.","input بيشتغل مع كل تغيير في القيمة؛ و change لما الخانة تفقد الـ focus بعد التغيير."],
[5,"Why should you re-validate all fields inside the submit handler, even if you already validate on input?",["Submit-time validation is optional if input validation exists","A user can submit without ever triggering the input event (e.g. pasting then submitting instantly)","textContent requires it","Because addEventListener only works once"],"B","p5","Input validation can be bypassed; submit-time validation is the final gate. The other options are false.","الـ input validation ممكن يتعدّى؛ الـ submit هو آخر بوابة. والباقي غلط."],
[5,"What does element.classList.toggle(\"invalid\", false) do?",["Adds the class invalid","Removes the class invalid (or leaves it off)","Flips the class regardless of the second argument","Throws an error"],"B","p5","With a second argument, toggle forces the state: true = add, false = remove.","مع argument تاني، الـ toggle بيفرض الحالة: true يضيف، false يشيل."],
[0,"E2. What is the first marker displayed by: <ol start=\"3\" type=\"A\"><li>Step three</li><li>Step four</li></ol>",["1.","3.","C.","c."],"C","p6","start=\"3\" begins at the 3rd item and type=\"A\" uses letters, so 3 → C.","start=\"3\" يبدأ من التالت، و type=\"A\" حروف كبيرة، فـ 3 ← C."],
[0,"E5. In https://www.example.com:443/courses/lab1.html?week=1#notes, what is week=1?",["fragment","path","query","port"],"C","p6","? starts the query (extra parameters). #notes is the fragment, /courses/lab1.html the path, 443 the port.","الـ ? بيبدأ الـ query. و #notes الـ fragment، و /courses/lab1.html الـ path، و 443 الـ port."],
[0,"E12. What is the problem with .card { width: 300px; padding: 20px; border: 5px solid; } WITHOUT border-box?",["Nothing, width is exactly 300px","The rendered box is 350px wide (300 + 2×20 + 2×5)","The padding is ignored","The border disappears"],"B","p6","Default content-box adds padding and border on top of the width: 300 + 40 + 10 = 350px. With border-box it stays 300px.","الـ content-box الافتراضي بيزوّد الـ padding والـ border فوق الـ width: 300 + 40 + 10 = 350px. مع border-box يفضل 300px."],
[0,"E13. let day = \"Mon\"; switch (day) { case \"Mon\": console.log(\"Lecture day\"); case \"Wed\": console.log(\"Lab day\"); break; default: console.log(\"No class\"); } What does it print?",["Lecture day","Lecture day, then Lab day","Lab day","Lecture day, Lab day, No class"],"B","p6","No break after \"Mon\": execution falls through into the next case and prints \"Lab day\" too; that case has a break, so default does not run.","مفيش break بعد \"Mon\" فبيكمّل ويطبع \"Lab day\"؛ والـ case ده فيه break فالـ default مش بيشتغل."],
[0,"E19. function add(a, b) { console.log(a + b); } let result = add(3, 4); What does result hold?",["7","undefined","\"3 + 4\"","an error"],"B","p6","The function only logs; it has no return, so the call evaluates to undefined. The classic Week 5 mistake.","الـ function بتطبع بس ومفيهاش return، فالنداء قيمته undefined. الغلطة الكلاسيكية بتاعة Week 5."]
];
const LETTERS="ABCD";
const finalOf=lang=>BANK.map(([w,t,o,a,p,en,ar])=>({text:(w?`<strong>W${w}</strong> · `:"")+escH(t),opts:o.map(escH),correct:LETTERS.indexOf(a),part:p,why:escH(lang==="ar"?ar:en)}));

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Week 1: أساسيات الويب",
 idea:"الـ browser بيبعت request والسيرفر بيرجّع response، وكل حاجة مبنية على اللفة دي. الـ Internet هو الشبكة (TCP/IP، أواخر الستينات)، والـ Web خدمة فوقه (HTTP، 1989–1991). والـ URL عنوان الـ resource وبيقول إزاي توصله.",
 body:`<table><tr><th>Big idea</th><th>Key vocabulary</th><th>Watch out</th></tr>
 <tr><td dir="auto">A browser sends a request; a server sends back a response. Everything else builds on this loop.</td><td dir="auto">Internet = the network. Web = a service on top of it. URL = the address of a resource.</td><td dir="auto">"Internet" is not "Web", and HTML is not "executed" like a programming language.</td></tr></table>
 <h3>الـ Internet والـ four-layer model</h3>
 <p>الـ Internet شبكة شبكات على backbone عام بتتكلم TCP/IP. هو infrastructure مش خدمة: بينقل داتا بس. محدش يملكه، والشبكات المستقلة متفقة على نفس الـ protocols، والـ Web خدمة واحدة من كتير فوقه (إيميل، ملفات، streaming).</p>
 ${T_LAYERS}
 <p><strong>Exam tip</strong>: من فوق لتحت Application → Transport → Internet → Network Access. الـ DNS في الـ Application، والـ IP routing في الـ Internet، والـ TCP في الـ Transport، و Ethernet / Wi-Fi في الـ Network Access.</p>
 <h3>Protocols و packets</h3>
 <p>الـ protocol مجموعة قواعد لتبادل الداتا (شكل الرسالة وترتيب الحقول وإزاي نبلّغ عن الأخطاء). الداتا بتتقسم packets، كل واحدة ممكن تاخد طريق مختلف عبر الـ routers، و TCP بيرتبهم تاني في الآخر.</p>
 ${T_PROTO}
 <h3>الـ Web</h3>
 <p>الـ Web طريقة للوصول للمعلومات عبر الـ Internet: خدمة مش الشبكة. Rule of thumb: الـ Internet شبكة الطرق، والـ Web نوع واحد من العربيات اللي ماشية عليها. والمصطلحات: web client، و web browser (Chrome، Firefox)، و web server (Apache، Nginx، Node.js)، و web page، و hyperlink.</p>
 ${T_URI}
 ${URL_ANAT}
 <p>scheme = الـ protocol · host = أنهي سيرفر · port = رقم الباب · path = أنهي resource · query = parameters زيادة · fragment = مكان جوه الصفحة.</p>
 <h3>Client-server: لما تكتب URL</h3>
 ${T_STEPS}
 <h3>Website مقابل Web application</h3>
 ${T_SITE}
 <p><strong>Course stack</strong>: Front-end (HTML و CSS و JS) ← Back-end (Node.js + Express) ← Database (MongoDB). (ملاحظة: سطر الـ roadmap في المراجعة مكتوب فيه ترقيم أسابيع مختلف عن ملفات المحاضرات اللي بعتها؛ مثلاً HTTP/AJAX/JSON كانت Week 6 في الملفات.)</p>
 <h3>أنهي layer؟</h3>
 <div class="drill" data-drill="layer"></div>`,
 example:"الـ Internet زي شبكة الطرق في مصر، والـ Web زي خط الميكروباص: خدمة واحدة ماشية على الطرق، وجنبه التاكسي (الإيميل) وعربيات النقل (FTP).",
 mistake:"\"الـ Internet والـ Web نفس الحاجة\". الـ Internet الشبكة (TCP/IP)، والـ Web خدمة فوقها (HTTP). وكمان urn:isbn:... مش URL لأنه مش بيقول إزاي توصله.",
 linkback:'تفاصيل الأسبوع كامل في صفحة <a href="01-web-foundations.html">Week 1: Web Foundations</a>.',
 q:{text:"الـ DNS والـ HTTP في أنهي layer؟",opts:["Transport","Application","Internet","Network Access"],correct:1,why:"Application: HTTP, SMTP, FTP, DNS. الـ TCP في الـ Transport والـ IP في الـ Internet."}},

{id:"p2",title:"Week 2: HTML Fundamentals I",
 idea:"اختار الـ tag حسب المعنى الأول (heading و section و article و nav و footer)، و div بس لما مفيش حاجة مناسبة. الـ screen readers بتعتمد على الـ structure والـ labels. وخلي بالك: مستوى الـ heading حسب الترتيب مش الحجم، ومتسيبش alt فاضي أو عام.",
 body:`<table><tr><th>Engineering principle</th><th>Accessibility link</th><th>Watch out</th></tr>
 <tr><td dir="auto">Choose tags by meaning first: heading, section, article, nav, footer. Use div only when nothing fits.</td><td dir="auto">Screen readers rely on structure and labels. Good headings give a navigable outline.</td><td dir="auto">Heading levels chosen for size instead of hierarchy; missing or generic alt text.</td></tr></table>
 ${T_W2}
 <h3>Anatomy of an element</h3>
 ${PRE(`<a href="about.html" target="_blank">About us</a>
 |   |                |             |      |
 |   attribute name   | attribute   content closing tag
 opening tag          value`)}
 <p>الـ attributes أزواج name="value" جوه الـ opening tag. أسماء الـ tags مش case-sensitive بس اكتبها lowercase.</p>
 <h3>الـ ol بـ start و type (بيترسم فعلاً)</h3>
 ${PRE(H_E2)}
 ${VIEW(H_E2,90,"ol start and type render")}<figcaption>start="3" مع type="A" بيبدأ من C.</figcaption></figure>
 <h3>Nested list</h3>
 ${PRE(`<ul>
  <li>Front-end
     <ul>                 <!-- the nested list sits INSIDE the <li> -->
       <li>HTML</li>
       <li>CSS</li>
     </ul>
  </li>
  <li>Back-end</li>
</ul>`)}`,
 example:"الـ headings زي فهرس كتاب: الباب (h1)، الفصل (h2)، الجزء (h3). مش بتختار h4 عشان \"الخط أصغر\"؛ الحجم ده شغل CSS.",
 mistake:"alt=\"image\" أو اسم الملف. الصح وصف المحتوى والغرض، و alt=\"\" (فاضي بس موجود) للصور الزخرفية. وكمان mailto: مش relative URL.",
 linkback:'التفاصيل في <a href="02-html-fundamentals-1.html">Week 2</a> و <a href="lab01-html-basics.html">Lab 1</a>.',
 q:{text:"صورة زخرفية بحتة (خط ديكور). الـ alt الصح:",opts:["alt=\"image\"","alt=\"\" (فاضي بس موجود)","مفيش alt خالص","alt=\"decoration.png\""],correct:1,why:"purely decorative image → alt=\"\" (empty but present)."}},

{id:"p3",title:"Week 3: Nesting و Tables و Forms",
 idea:"الـ tags بتتقفل بعكس ترتيب فتحها، والـ block مينفعش جوه inline. الجداول للداتا الجدولية بس، مع caption و th و thead و tbody و scope، وكل صف لازم يكمّل عدد الأعمدة. وكل input محتاج label، والـ name هو الـ key اللي بيتبعت للسيرفر.",
 body:`<table><tr><th>Tables</th><th>Forms</th><th>Watch out</th></tr>
 <tr><td dir="auto">Use tables only for real row/column data. Use caption, th, thead and tbody for clarity.</td><td dir="auto">Every input needs a label. The name attribute is the key sent to the server.</td><td dir="auto">Tables for layout, placeholder instead of label, forgotten name attributes.</td></tr></table>
 <h3>Nesting و div / span</h3>
 ${PRE(`<!-- Valid -->                       <!-- Invalid: tags cross -->
<p><strong>Important</strong> text</p>   <p><strong>Important</p></strong>`)}
 <p>الـ browsers بتصلّح الـ nesting الغلط في السكوت، وده بيخبّي الـ bugs. و <code>&lt;span&gt;&lt;p&gt;...&lt;/p&gt;&lt;/span&gt;</code> غلط (block جوه inline). لتجميع heading + paragraph: <code>&lt;div&gt;</code> أو <code>&lt;section&gt;</code> / <code>&lt;article&gt;</code>، عمرك ما تستخدم <code>&lt;span&gt;</code>.</p>
 <h3>Tables</h3>
 ${T_TABLETAGS}
 <p>اختبار الـ screen reader: الداتا لسه مفهومة لو اتقرت صف صف؟ يبقى جدول مناسب. وبدون scope الـ screen reader بيقول القيم من غير سياق.</p>
 ${PRE(H_SCHED)}
 ${VIEW(H_SCHED,170,"rowspan colspan schedule")}<figcaption>جدول المحاضرة بيترسم: Monday واخدة صفين، و Web Design Workshop واخدة عمودين.</figcaption></figure>
 <p><strong>Counting rule</strong>: كل صف لازم يكمّل 3 أعمدة. الصف اللي بعد rowspan="2" فيه خانة أقل، والخانة بـ colspan="2" بتتحسب عمودين.</p>
 <h3>Forms</h3>
 ${T_FORMS}
 ${PRE(`<form action="#" method="POST">
  <label for="fullname">Full name</label>
  <input type="text" id="fullname" name="fullname" required>

  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>

  <label for="topic">Topic</label>
  <select id="topic" name="topic">
    <option value="support">Support</option>
    <option value="sales">Sales</option>
  </select>

  <label for="msg">Message</label>
  <textarea id="msg" name="msg" rows="4" required></textarea>

  <button type="submit">Send</button>
</form>`)}
 <p>ده "Complete contact form (typical exam question)". وقت الـ submit الـ browser بيلم قيمة كل خانة ليها name ويبعتها للـ action بالـ method؛ الخانة من غير name مش بتتبعت.</p>
 <h3>name ولا id ولا for؟</h3>
 <div class="drill" data-drill="nif"></div>`,
 example:"الـ name زي اسم الخانة في استمارة الحكومة اللي الموظف بيدوّر عليه (\"الرقم القومي: ...\")، والـ id زي رقم الكرسي اللي الـ label بيشاور عليه. من غير name الموظف مش هيلاقي الخانة أصلاً.",
 mistake:"placeholder مكان label، أو for مش مطابق للـ id، أو نسيان name. وفي الجداول: rowspan للصفوف و colspan للأعمدة، ومتنساش إن الصف اللي بعد rowspan فيه خانة أقل.",
 linkback:'التفاصيل في <a href="03-html-fundamentals-2.html">Week 3</a> و <a href="lab02-forms-css-basics.html">Lab 2</a>.',
 q:{text:"جدول 3 أعمدة. صف فيه خانة بـ <code>colspan=\"2\"</code>. محتاج كام <code>&lt;td&gt;</code> كمان في نفس الصف؟",opts:["0","1","2","3"],correct:1,why:"كل صف لازم يكمّل 3، والخانة بـ colspan=\"2\" بتتحسب عمودين، فناقص واحدة."}},

{id:"p4",title:"Week 4: CSS والـ Layout",
 idea:"HTML بيدّي الـ structure و CSS بيختار الشكل، وكل element هو box، و Flexbox و Grid بيرتبوا الـ boxes. الـ specificity: ID > class > element، ولو اتعادلوا الأحدث يكسب. box-sizing: border-box يخلي المقاس مضبوط. و mobile-first بـ min-width، والـ viewport tag لازم.",
 body:`<table><tr><th>Core mental model</th><th>Debugging focus</th><th>Watch out</th></tr>
 <tr><td dir="auto">HTML gives structure; CSS chooses presentation. Every element is a box; Flexbox and Grid arrange the boxes.</td><td dir="auto">Inspect computed styles in DevTools; check cascade and box sizing before guessing.</td><td dir="auto">Overusing IDs, mixing padding and margin, fixed pixel widths, testing one screen only.</td></tr></table>
 <h3>CSS basics و selectors</h3>
 <p>CSS declarative (بتوصف الشكل مش الخطوات)، ومش programming ولا markup language. "Cascading" = القواعد اللي بتحدد مين يكسب. الطرق: inline (ابعد عنه)، internal (لصفحة واحدة)، external بـ <code>&lt;link rel="stylesheet"&gt;</code> (المُفضّل). والـ selectors: element و .class (الأكتر استخداماً) و #id (فريد) و descendant (<code>nav a</code>) و grouping و pseudo-class (<code>a:hover</code>).</p>
 <h3>Specificity</h3>
 <p>Score = (ID, class/attribute/pseudo-class, element) وبتتقارن من الشمال لليمين. الـ inline بيكسب الكل. لو تعادل، القاعدة الأحدث في الـ stylesheet تكسب. ID واحد أقوى من أي عدد classes.</p>
 ${T_SPEC}
 <h3>Box model و ألوان</h3>
 <p>من جوه لبرّه: Content ← Padding ← Border ← Margin. الـ content-box الافتراضي بيزوّد الـ padding والـ border فوق الـ width؛ و border-box بيخليهم جوه، وبيتحط global في أول الـ stylesheet: <code>*, *::before, *::after { box-sizing: border-box; }</code>. والـ margins بين blocks ممكن تـ collapse. و display: block / inline (بيتجاهل width/height) / inline-block.</p>
 ${VIEW(H_E12,145,"content-box vs border-box")}<figcaption>نفس الـ CSS: الأول 350px والتاني 300px بالظبط.</figcaption></figure>
 <p><code>opacity: 0.5</code> بيبهّت العنصر كله بالنص؛ <code>background-color: rgba(19, 35, 59, 0.5)</code> بيبهّت الخلفية بس. الألوان: named و hex (#C00000) و rgb() و rgba() (alpha من 0 لـ 1).</p>
 <h3>Flexbox (1-D) و Grid (2-D)</h3>
 ${T_FLEX}
 ${PRE(`/* 1. Navbar: logo left, links right */
.navbar { display: flex; justify-content: space-between; }

/* 2. Card grid that reflows as the window resizes */
.card-grid { display: flex; flex-wrap: wrap; gap: 16px; }

/* 3. Centre anything, both horizontally and vertically */
.center { display: flex; justify-content: center; align-items: center; }

.page-layout { display: grid; grid-template-columns: 200px 1fr; gap: 20px; }
.card-grid   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }`)}
 <p>fr = جزء من المساحة الفاضية (<code>repeat(3, 1fr)</code> = 3 أعمدة متساوية). Flexbox لصف أو عمود (nav bars، button groups)، و Grid للصفوف والأعمدة مع بعض (layouts، dashboards). مش منافسين؛ الاتنين بيتستخدموا.</p>
 <h3>Responsive</h3>
 ${PRE(`<meta name="viewport" content="width=device-width, initial-scale=1.0">

/* base: mobile */
.card-grid { display: flex; flex-direction: column; }

/* tablets and up: rules apply only when viewport >= 600px */
@media (min-width: 600px) {
  .card-grid { flex-direction: row; flex-wrap: wrap; }
}

/* responsive images (global rule) */
img { max-width: 100%; height: auto; }`)}
 <h3>مين يكسب؟</h3>
 <div class="drill" data-drill="spec"></div>`,
 example:"الـ specificity زي الرتب في الجيش: لواء واحد (ID) أعلى من أي عدد عقداء (classes)، وعقيد أعلى من أي عدد عساكر (elements). ولو رتبتين زي بعض، آخر أمر اتقال هو اللي يمشي.",
 mistake:"\"القاعدة الأخيرة دايماً بتكسب\" أو \"10 classes تكسب ID\". الأحدث بيكسب بس عند التعادل. وكمان في mobile-first بنستخدم min-width مش max-width.",
 linkback:'التفاصيل في <a href="04-css-layout.html">Week 4</a> و <a href="lab03-css-practice.html">Lab 3</a>.',
 q:{text:"<code>.card { width: 200px; padding: 10px; border: 2px solid; }</code> من غير border-box. العرض الحقيقي:",opts:["200px","224px","212px","220px"],correct:1,why:"content-box: 200 + 2×10 + 2×2 = 224px."}},

{id:"p5",title:"Week 5: JavaScript والـ DOM",
 idea:"Variables بتخزن، و operators بتحوّل، و conditions بتقرر، و loops بتكرر، و functions بتلم الـ logic. اطبع بـ console.log وشيك النوع والقيمة. وخلي بالك من 3 غلطات: console.log بدل return، و == بدل ===، ونسيان preventDefault().",
 body:`<table><tr><th>Core concepts</th><th>Debugging habit</th><th>Watch out</th></tr>
 <tr><td dir="auto">Variables store values; operators transform them; conditions decide, loops repeat, functions package logic.</td><td dir="auto">Use console.log deliberately; check type and value when output is unexpected.</td><td dir="auto">console.log instead of return, == instead of ===, forgetting preventDefault().</td></tr></table>
 <h3>الأساسيات في سطور</h3>
 <ul><li>JavaScript: الركن التالت، interpreted، ملهاش علاقة بـ Java. External <code>&lt;script src&gt;</code> قبل <code>&lt;/body&gt;</code> أو بـ defer.</li>
 <li><code>const</code> افتراضياً، <code>let</code> لو هيتعاد تعيينه، <code>var</code> لأ. الأنواع: String و Number و Boolean و undefined و null. والـ template literal بـ backticks.</li>
 <li><code>===</code> دايماً. <code>&amp;&amp;</code> الاتنين، <code>||</code> واحد، <code>!</code> يقلب. switch من غير break = fall through. اختبر الحد: 90 و 89.</li>
 <li>for: init مرة، والشرط قبل كل لفة، والـ update بعدها. while من غير update = infinite loop.</li>
 <li>Declaration hoisted، و expression لأ، و arrow بـ implicit return. return بيرجّع، و console.log بيعرض بس. let جوه function مش ظاهر برّه.</li></ul>
 <h3>الـ DOM</h3>
 <p>getElementById (واحد) و querySelector (أول واحد) و querySelectorAll (كلهم كـ list).</p>
 ${T_DOM}
 <p>Events: click و submit و input (مع كل حرف) و change و keydown و mouseover، بـ <code>addEventListener</code> بدل onclick. الـ handler بياخد event: <code>event.target</code> و <code>event.preventDefault()</code>.</p>
 <h3>Live-validated form (the lab pattern) شغال</h3>
 ${PRE(C_LIVEFORM)}
 ${RUN(C_LIVEFORM_RUN,100,"live validated form",H_LIVEFORM)}<figcaption>اكتب في الخانة وشوف الرسالة بتظهر وتختفي مع كل حرف، ودوس Send.</figcaption></figure>
 <p><strong>Key idea</strong>: ليه نعيد الـ validation في الـ submit؟ المستخدم ممكن يعمل submit من غير ما الـ input event يشتغل خالص (يلزق ويبعت على طول)، فالـ submit-time validation مش اختياري.</p>`,
 example:"الـ validation على الـ input زي المدرس اللي بيعدّي بين الصفوف وبينبّهك وانت بتحل؛ و الـ validation على الـ submit زي المراقب اللي بيراجع الورقة وانت بتسلّمها. الاتنين لازم، لأن ممكن حد يسلّم من غير ما المدرس يعدّي عليه.",
 mistake:"function بتعمل console.log بس وتستنى منها قيمة: قيمتها undefined. و \"Hi ${name}\" بـ quotes بيطبع ${name} حرفياً؛ لازم backticks.",
 linkback:'التفاصيل في <a href="05-js-dom.html">Week 5</a> و <a href="lab04-javascript-basics.html">Lab 4</a>.',
 q:{text:"في الكود اللي فوق، ليه <code>error.textContent</code> مش <code>error.innerHTML</code>؟",opts:["أسرع","لأن الرسالة نص عادي و textContent هو الـ default الآمن","innerHTML مش شغال على span","عشان الـ classList"],correct:1,why:"textContent: safe default، plain text never parsed as HTML."}},

{id:"p6",title:"طريقة حل الـ MCQ وأسئلة قراية الكود",
 idea:"طريقة المراجعة للـ MCQ: (1) غطّي الاختيارات وتوقع الإجابة، (2) استبعد الاختيارات اللي فيها always / only / never أو tags مخترعة، (3) في أسئلة الكود اقرا سطر سطر. وبنك الأسئلة (55 من الـ worksheets + 5 code-reading) في الامتحان الشامل آخر الصفحة، و E9 مشروح هنا.",
 body:`<p><strong>Exam tip</strong> من المراجعة: Method for MCQs: (1) cover the options and predict the answer, (2) eliminate the options that contain "always / only / never" claims or invented tags, (3) for code questions, trace the code line by line.</p>
 <p>الأسئلة في الامتحان الشامل تحت مكتوبة بالإنجليزي زي ما هتيجي في الامتحان، والشرح بالعامية. والـ 6 أسئلة الإضافية بتاعة قراية الكود هنا شغالة فعلاً:</p>
 <h3>E2: أول marker في الـ ol</h3>
 ${VIEW(H_E2,90,"E2 render")}<figcaption>C. Step three.</figcaption></figure>
 <h3>E5: أجزاء الـ URL</h3>
 ${URL_ANAT}
 <p>الـ <code>?</code> بيبدأ الـ query، فـ <code>week=1</code> query؛ و <code>#notes</code> fragment؛ و <code>443</code> port.</p>
 <h3>E9: لون الفقرة</h3>
 ${PRE(C_E9)}
 ${VIEW(`<style>p{color:black}.intro{color:navy}#main .intro{color:crimson}</style><p id="main" class="intro">Text</p>`,60,"E9 render")}<figcaption>الـ browser بيلوّنها navy.</figcaption></figure>
 <p><strong>تنبيه: إجابة المراجعة هنا (crimson) غلط.</strong> المراجعة حسبت <code>#main .intro</code> = 1-1-0 فقالت يكسب. بس <code>#main .intro</code> فيه مسافة، يعني descendant selector: <code>.intro</code> <em>جوه</em> عنصر <code>#main</code>. الفقرة نفسها هي <code>#main</code> وهي <code>.intro</code>، ومفيش <code>.intro</code> جواها، فالقاعدة دي مش بتطابق أصلاً. يبقى المنافسة بين <code>p</code> (0-0-1) و <code>.intro</code> (0-1-0)، و navy تكسب. لو القاعدة كانت <code>#main.intro</code> (من غير مسافة) أو <code>p#main.intro</code> زي مثال المحاضرة، كانت crimson. لو جالك السؤال ده في الامتحان، بص كويس على المسافة.</p>
 <h3>E12: content-box</h3>
 ${VIEW(H_E12,145,"E12 render")}<figcaption>300 + 2×20 + 2×5 = 350px من غير border-box.</figcaption></figure>
 <h3>E13: switch من غير break</h3>
 ${PRE(C_E13)}
 ${RUN(C_E13,60,"E13 output")}<figcaption>Lecture day، وبعدين Lab day (fall through)، والـ default مش بيشتغل.</figcaption></figure>
 <h3>E19: console.log بدل return</h3>
 ${PRE(C_E19)}
 ${RUN(C_E19,60,"E19 output")}<figcaption>7 اتطبعت جوه، بس result قيمته undefined.</figcaption></figure>`,
 example:"زي امتحان الاختيار من متعدد في الثانوية: لو اختيار بيقول \"دايماً\" أو \"أبداً\" غالباً فخ. واختيار فيه tag زي &lt;links&gt; أو &lt;meta-data&gt; مخترع، شيله على طول.",
 mistake:"إنك تحل سؤال الكود من الذاكرة بدل ما تمشي عليه سطر سطر. في E13 الناس بتختار \"Lecture day\" بس لأنهم مش واخدين بالهم من الـ break الناقصة.",
 linkback:"الأسئلة دي بتجمع Week 2 (ol)، و Week 1 (URL)، و Week 4 (specificity و box model)، و Week 5 (switch و return).",
 q:{text:"اختيار في سؤال HTML بيقول <code>&lt;meta-data&gt;</code>. حسب طريقة المراجعة:",opts:["غالباً الإجابة الصح","استبعده: tag مخترع","اختاره لو مش متأكد","مش فارق"],correct:1,why:"eliminate the options that contain invented tags: &lt;meta-data&gt; مش موجود."}},

{id:"p7",title:"Essay answers: Week 1 و Week 2",
 idea:"معادلة الإجابة القصيرة: سطر تعريف + سطر ليه مهم + مثال واحد، وبمصطلحات المحاضرة بالظبط (request/response، DNS، semantic، specificity، border-box). وده الـ model answers لأسئلة Week 1 و 2.",
 body:`<p><strong>Exam tip</strong>: Short-answer formula: 1 line definition + 1 line why it matters + 1 concrete example. Use the lecture's exact vocabulary.</p>
 <h3>Week 1</h3>
 <p><strong>1. Website مقابل web application، بمثال لكل واحد.</strong> الـ website محتواه static أو dynamic بسيط وتفاعله قراية وتنقل، ومعمول غالباً بـ front-end. الـ web application تفاعلي ومعتمد على داتا (authentication، storage، real-time updates) ومحتاج front-end + back-end + database. مثال website: صفحة معلومات قسم في الجامعة أو blog شخصي. مثال web app: نظام طلب أكل أونلاين أو Google Docs.</p>
 <p><strong>2. من كتابة الـ URL لحد ما الصفحة تظهر.</strong> (1) المستخدم بيكتب الـ URL. (2) الـ browser بيسأل DNS عن الـ IP. (3) بيفتح connection ويبعت HTTP request (GET /index.html). (4) السيرفر بيعالج ويرجّع HTTP response زي 200 OK مع HTML. (5) الـ browser بيعمل parse ويبني الـ DOM ويطبّق CSS ويرسم.</p>
 <p><strong>3. ليه protocols مشتركة؟</strong> الـ protocol قواعد لشكل الرسالة وترتيب الحقول والأخطاء. لو كل شركة استخدمت format بتاعها الأجهزة مش هتفهم بعض. الـ protocols المشتركة بتدّي interoperability: موبايل ولابتوب وسيرفر من شركات مختلفة يتكلموا. مثال: كل browser وكل web server بيتكلموا HTTP فوق TCP/IP.</p>
 <p><strong>4. file:// مقابل Live Server (http://).</strong> مع file:// الـ browser بيقرا ملف من الهارد: مفيش سيرفر ولا HTTP request/response. مع Live Server الصفحة بتيجي عبر http:// من سيرفر محلي فالـ client-server cycle بيحصل فعلاً (وبتعمل reload لوحدها لما تحفظ). في Lab 1: الـ Network tab بيوري HTTP request بـ status 200 و response headers، والـ file:// مفيهوش. وشريط العنوان بيوري http:// مقابل file://.</p>
 <p><strong>5. ليه الـ layers بتخلي browser من شركة يكلّم سيرفر من شركة تانية؟</strong> الشبكة متقسمة Application (HTTP، DNS) و Transport (TCP) و Internet (IP) و Network Access (Ethernet، Wi-Fi). كل layer ليها interface و protocol standard ومعتمدة على اللي تحتها بس. فالـ browser محتاج يتكلم HTTP بس، و TCP/IP بيتكفّل بالتوصيل، والـ hardware بالربط الفعلي. طالما الطرفين ماشيين على نفس الـ protocols في كل layer، بيشتغلوا مع بعض، وأي layer تتغير من غير ما تبوّظ التانية.</p>
 <h3>Week 2</h3>
 <p><strong>1. ليه &lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;footer&gt; أحسن من div؟</strong> بيوصفوا دور كل جزء، والـ div مش بيقول أي حاجة ("div soup"). الفايدة: accessibility (الـ screen reader ينط لـ &lt;nav&gt; أو &lt;main&gt;)، و SEO (المحتوى في &lt;main&gt; و &lt;article&gt; بياخد وزن أكتر)، و readability للمطورين.</p>
 <p><strong>2. alt لصورة لابتوب عليه code editor فيه bug باللون الأحمر.</strong></p>
 ${PRE(`<img src="bug.jpg" alt="Laptop screen showing a code editor with a bug highlighted in red">`)}
 <p>بيوصف المحتوى والغرض، أقل من ~125 حرف، ومن غير "image of..." ولا keyword stuffing.</p>
 <p><strong>3. ليه relative URL جوه موقعك؟</strong> (about.html، ../images/logo.png) بيفضل شغال لو نقلت الموقع أو غيرت الـ domain (من localhost للـ domain الحقيقي)، لأن المسار من الملف الحالي. الـ absolute فيه الـ domain كامل وبيبوظ لو اتغير. الـ absolute للمواقع الخارجية.</p>
 <p><strong>4. مشكلة لو كل الصور alt="image".</strong> الـ screen reader هيقول "image, image, image"، والمستخدم الكفيف مش هيفرّق بين صورة الفريق والـ chart وصورة المنتج: المعلومة ضاعت. ولو الصورة ما اتحملتش اللي بيشوف هيلاقي كلمة "image" بس. الـ alt الكويس بيوصف، والزخرفية alt="".</p>
 <p><strong>5. حد من حدود HTML اتحل بـ CSS و JavaScript.</strong> HTML لوحده صفحات من غير ستايل (ألوان، خطوط، مسافات، responsive) ← CSS. و static: مش بيرد على clicks ولا يعمل validation ولا يحدّث من غير reload ← JavaScript. وده مقصود: HTML للمعنى والـ structure.</p>`,
 example:"زي إجابة سؤال \"عرّف\" في امتحان البيولوجي: التعريف، وأهميته، ومثال. لو كتبت التعريف بس هتاخد نص الدرجة.",
 mistake:"في سؤال الـ URL، إنك تنسى خطوة DNS وتقول الـ browser بيبعت للسيرفر على طول. الـ browser محتاج الـ IP الأول.",
 linkback:'الأسئلة دي من Week 1 و Week 2 worksheets، ومشروحة في <a href="01-web-foundations.html">Week 1</a> و <a href="02-html-fundamentals-1.html">Week 2</a>.',
 q:{text:"أنهي واحدة \"ملاحظة في Lab 1\" صح للفرق بين file:// و Live Server؟",opts:["file:// أسرع","الـ Network tab بيوري HTTP request بـ status 200 مع Live Server، ومفيش ده مع file://","file:// مش بيعرض الصور","Live Server بيمنع JavaScript"],correct:1,why:"in DevTools → Network tab the Live Server page shows an HTTP request with a status code 200 and response headers."}},

{id:"p8",title:"Essay answers: Week 3 و Week 4",
 idea:"Model answers لأسئلة Week 3 (جدول مناسب ومش مناسب، pattern + title، fieldset/legend، POST مقابل GET، div جوه span) و Week 4 (box model، border-box، specificity، المحاور في Flexbox، mobile-first، viewport).",
 body:`<h3>Week 3</h3>
 <p><strong>1. جدول مناسب وجدول مش مناسب.</strong> مناسب: جدول امتحانات (صفوف = أيام، أعمدة = وقت ومادة وقاعة): داتا جدولية مفهومة صف صف. مش مناسب: جدول عشان تحط sidebar جنب المحتوى أو تعمل navigation menu: ده layout وده شغل Flexbox/Grid.</p>
 <p><strong>2. pattern="[0-9]{10}" وليه محتاجين title؟</strong> الـ pattern بيدّي validation مجاني من غير JavaScript: 10 أرقام بالظبط. بس رسالة الـ browser الافتراضية مبهمة، فـ <code>title="Enter 10 digits"</code> بيشرح الـ format المطلوب ويظهر (ويتقري) لما الـ validation يفشل.</p>
 <p><strong>3. fieldset/legend للـ radio buttons.</strong> بيجمعهم بصرياً ودلالياً ويدّيهم عنوان واحد (الـ legend، زي "Contact Method"). الـ screen reader بيقول الـ legend قبل المجموعة، فالمستخدم يفهم كل اختيار بيجاوب على إيه بدل ما يسمع "Email" و "Phone" من غير سياق.</p>
 <p><strong>4. ليه contact form بـ POST؟</strong> GET بيحط الداتا في الـ URL كـ query string، ظاهرة في شريط العنوان والـ history، ومناسب للقراية زي البحث. الـ contact form فيه بيانات شخصية، فـ POST بيحطها في الـ request body بعيد عن الـ URL والـ history.</p>
 <p><strong>5. div جوه span ليه غلط؟</strong> الـ span inline لكلمات قليلة؛ الـ div والـ headings والـ paragraphs block، والـ block مينفعش جوه inline (rules of nesting). يستخدموا div، أو أحسن section / article لو مناسب.</p>
 <h3>Week 4</h3>
 <p><strong>1. الـ box model من جوه لبرّه.</strong> كل element مستطيل: (1) Content، (2) Padding (مسافة جوه الـ border)، (3) Border (حافة الـ box)، (4) Margin (مسافة برّه بتفصله عن جيرانه). معظم أسئلة "الفراغ ده جه منين؟" بترجع لواحدة من دول.</p>
 <p><strong>2. مشكلة border-box بتحلها، وليه global؟</strong> افتراضياً الـ width/height للـ content بس، فالـ padding والـ border بيتزودوا فوقهم والعنصر يطلع أكبر (300px + padding + border &gt; 300px). border-box بيخليهم جوه فالمقاس متوقع. وبيتحط global كأول قاعدة (<code>*, *::before, *::after { box-sizing: border-box; }</code>) عشان كل العناصر تتصرف نفس التصرف.</p>
 <p><strong>3. p { color: black; } و .intro { color: navy; } على &lt;p class="intro"&gt;.</strong> Navy. الـ specificity (ID، class، element) بتتقارن من الشمال: p = 0-0-1، و .intro = 0-1-0. الـ class بيكسب الـ element مهما كان الترتيب في الـ stylesheet.</p>
 <p><strong>4. Main axis و cross axis.</strong> الـ main axis اتجاه ترتيب العناصر، والـ cross عمودي عليه. مع <code>flex-direction: row</code> (الافتراضي) الـ main أفقي. justify-content على الـ main، و align-items على الـ cross. <code>flex-direction: column</code> بيبدّلهم، بس نفس الـ properties لسه ماشية مع محورها.</p>
 <p><strong>5. ليه mobile-first؟</strong> الـ base styles للشاشات الصغيرة وبتتحسن بـ min-width، فالموبايل بيحمّل styles بسيطة من غير ما يلغي قواعد desktop معقدة. بيطابق الواقع (الموبايل أغلب الزيارات)، وبيجبرك ترتب أولويات المحتوى، و CSS أنضف وأقصر من max-width overrides.</p>
 <p><strong>6. لو الـ viewport meta مش موجود؟</strong> الموبايل هيرسم الصفحة بعرض desktop وهمي (~980px) ويصغّرها: موقع desktop صغير، الخط مش مقروء، والـ media queries مش هتشتغل صح لأن الـ browser بيبلّغ بالعرض الوهمي الكبير. الحل: <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>.</p>`,
 example:"الـ mobile-first زي ما تبني بيت دور واحد متين وبعدين تزود أدوار لما يبقى معاك فلوس (شاشة أكبر)، بدل ما تبني برج وتهدّ منه عشان يناسب الأرض الصغيرة.",
 mistake:"في سؤال specificity، إنك تقول navy كسبت \"عشان جت بعد\". الترتيب مالوش دعوة هنا؛ الـ class أعلى من الـ element. الترتيب بيفرق بس عند التعادل.",
 linkback:'من Week 3 و Week 4 worksheets: <a href="03-html-fundamentals-2.html">Week 3</a> و <a href="04-css-layout.html">Week 4</a>.',
 q:{text:"صفحة responsive فيها media queries كويسة بس من غير viewport meta. على الموبايل:",opts:["هتشتغل عادي","هتترسم بعرض desktop وهمي وتصغر، والـ media queries مش هتشتغل صح","الصور بس اللي هتبوظ","الـ JavaScript هيقف"],correct:1,why:"Mobile browsers would render the page at a fake desktop width (around 980px) and then zoom out."}},

{id:"p9",title:"Essay answers: Week 5",
 idea:"الـ worksheet مكتوب عليه 6 أسئلة والمطبوع 4، والمراجعة ضافت سؤالين زيادة: == مقابل ===، الـ scope لـ let جوه function، اختبار الحد 90/89، textContent مقابل innerHTML، ليه console.log \"بيضيّع\" النتيجة، و preventDefault.",
 body:`<p><strong>1. == مقابل ===.</strong> <code>==</code> (loose) بيحوّل الأنواع: <code>"5" == 5</code> true. <code>===</code> (strict) بيقارن القيمة والنوع: <code>"5" === 5</code> false. استخدم <code>===</code> و <code>!==</code> افتراضياً.</p>
 <p><strong>2. الـ scope لـ let جوه function.</strong> الـ scope هو فين المتغير ظاهر. let جوه function موجود جوه الـ function (أو الـ { }) بس، وبرّه = ReferenceError. كل نداء ليه متغيراته، فأجزاء الكود مش بتبوّظ بعض. اللي برّه أي function global.</p>
 <p><strong>3. اختبار الحد 90/89.</strong></p>
 ${PRE(`function letter(score) {
  if (score >= 90) { return "A"; }      // boundary: must be >= not >
  else if (score >= 80) { return "B"; }
  return "C or below";
}
console.log(letter(90)); // expect "A"    (tests the >= boundary)
console.log(letter(89)); // expect "B"    (just below the boundary)`)}
 ${RUN(`function letter(score) {
  if (score >= 90) { return "A"; }
  else if (score >= 80) { return "B"; }
  return "C or below";
}
console.log(letter(90));
console.log(letter(89));`,60,"boundary output")}</figure>
 <p><strong>4. textContent مقابل innerHTML.</strong> textContent نص عادي، الـ markup بيظهر حروف ومش بيتعمله parse، فآمن مع input المستخدم والـ default (زي رسايل الـ validation). innerHTML بيقرا ويكتب HTML: قوي لـ markup حقيقي، بس مع input مش موثوق بيسمح بـ script injection (XSS). innerHTML بس لـ markup انت متحكم فيه.</p>
 <p><strong>5 (extra). ليه function بـ console.log بس "بتضيّع" النتيجة؟</strong> console.log بيعرض بس، والـ function بترجّع undefined. الحل return: <code>function add(a,b){ return a + b; }</code> وبعدين <code>let r = add(3,4); // 7</code>.</p>
 <p><strong>6 (extra). event.preventDefault() في submit handler.</strong> السلوك الافتراضي للـ submit إن الصفحة تعمل navigate أو reload على طول. preventDefault بيلغيه عشان الـ JavaScript بتاعنا يعمل validation الأول ويقرر. بيتنده في كل form submission من Week 5، ونسيانه bug شائع.</p>`,
 example:"اختبار الحد زي ما تجرّب باب الأسانسير على آخر سنتيمتر: لو قفل صح على الحافة بالظبط، يبقى المنتصف أكيد سليم.",
 mistake:"تكتب score &gt; 90 بدل &gt;= 90: الـ 90 تاخد B. وتختبر بـ 95 و 85 بس فمتكتشفش الغلطة.",
 linkback:'نفس أسئلة جزء 18 في صفحة <a href="05-js-dom.html">Week 5</a>، هنا مع السؤالين الزيادة.',
 q:{text:"<code>function f(){ console.log(5); } let x = f() * 2;</code> قيمة x:",opts:["10","NaN","5","undefined"],correct:1,why:"f() بترجّع undefined (مفيش return)، و undefined * 2 = NaN. (شرح إضافي)"}},

{id:"p10",title:"Exam-style coding tasks",
 idea:"3 أسئلة \"اكتب الكود\" بحلول نموذجية: جدول بـ caption و thead و tbody و scope و colspan؛ CSS لـ navbar بـ flex، و box متوسّط، و grid 3 أعمدة بيبقى عمود واحد على الموبايل؛ و JavaScript لـ grade function مع DOM و classList.",
 body:`<h3>Task 1: جدول (caption و thead و tbody و scope و colspan)</h3>
 ${PRE(H_TASK1)}
 ${VIEW(`<style>table{border-collapse:collapse}th,td{border:1px solid #888;padding:4px 10px;text-align:left}</style>`+H_TASK1,200,"Task 1 render")}<figcaption>الناتج المطلوب: Weekly Plan، و Thursday (workshop) واخدة العمودين.</figcaption></figure>
 <h3>Task 2: CSS (navbar flex، box متوسّط، grid بيتحول لعمود واحد)</h3>
 ${PRE(C_TASK2)}
 ${VIEW(H_TASK2,380,"Task 2 render")}<figcaption>نفس الكود شغال (الـ breakpoint في الـ demo 500px بدل 900px عشان يبان جوه الإطار): على الموبايل الكروت عمود واحد، وعلى الشاشة العريضة 3.</figcaption></figure>
 <h3>Task 3: JavaScript (grade function + DOM)</h3>
 ${PRE(C_TASK3)}
 ${RUN(C_TASK3,120,"Task 3 demo",H_TASK3)}<figcaption>غيّر الرقم ودوس Grade. والكروت أخدت class featured من الـ loop.</figcaption></figure>
 <p>لاحظ: <code>Number(input.value)</code> لأن الـ value دايماً string، و <code>textContent</code> للأمان، و <code>querySelectorAll</code> + <code>for...of</code> عشان كل الكروت.</p>`,
 example:"زي أسئلة الرسم في امتحان الهندسة: في رسمة مطلوبة (Required output) وانت بتكتب الخطوات اللي توصلها. ابدأ من الهيكل (table/caption/thead) وبعدين التفاصيل (scope و colspan).",
 mistake:"في Task 3 نسيان Number(): الـ input.value string، فـ \"90\" &gt;= 90 بيتحوّل ضمنياً ويشتغل هنا، بس لو عملت جمع \"90\" + 5 = \"905\". وفي Task 2 استخدام max-width بدل min-width في mobile-first.",
 linkback:"Task 1 من Week 3 (الجداول)، و Task 2 من Week 4 (Flexbox و Grid و media queries و rgba)، و Task 3 من Week 5 (functions و DOM).",
 q:{text:"في Task 2، ليه <code>grid-template-columns: 1fr</code> برّه الـ media query و <code>repeat(3, 1fr)</code> جوه <code>min-width: 900px</code>؟",opts:["desktop-first","mobile-first: الـ base للموبايل، والـ min-width بيضيف للشاشات الأكبر","مالهاش علاقة","عشان Grid مش بيشتغل على الموبايل"],correct:1,why:"Mobile-first: base styles for small screens, min-width queries add layout for larger ones."}},

{id:"p11",title:"Cheat sheet: الفخاخ المتكررة",
 idea:"الإجابات الغلط اللي الـ worksheets والمحاضرات بتختبرها كل مرة، مع الصح. والـ checklist لآخر ليلة: HTML (semantic و alt و nesting و الجداول والـ lists و label/for/id/name)، و CSS (أرقام specificity و ترتيب الـ box model و border-box و محاور flex و fr و min-width و viewport)، و JS (=== و return مقابل log و switch/break و scope و textContent مقابل innerHTML و preventDefault و addEventListener).",
 body:`${T_TRAPS}
 <p><strong>Key idea · Last-minute checklist</strong>: HTML semantic tags, alt, nesting, table + list syntax, label/for/id/name · CSS specificity numbers, box model order, border-box, flex axes, fr, min-width, viewport · JS ===, return vs log, switch/break, scope, textContent vs innerHTML, preventDefault, addEventListener.</p>
 <h3>فخ ولا صح؟</h3>
 <div class="drill" data-drill="trap"></div>`,
 example:"الـ cheat sheet زي ورقة \"الحاجات اللي بنغلط فيها\" اللي المدرس بيكتبها على السبورة قبل الامتحان: مش هتعلمك جديد، بس هتمنعك تقع في نفس الحفرة.",
 mistake:"إنك تذاكر الـ cheat sheet بس من غير ما تفهم السبب. الفخ بيتغير شكله في الامتحان؛ اللي بيحميك إنك عارف ليه الصح صح.",
 linkback:"كل صف هنا راجع لأسبوع: Internet/URL من Week 1، و HTML من Week 2-3، و CSS من Week 4، و JS من Week 5.",
 q:{text:"زميلك قال \"لو عندي 10 classes في selector هيكسب ID واحد\". ده:",opts:["صح","فخ: ID واحد أقوى من أي عدد classes","صح بس في Flexbox","صح لو القاعدة جت بعد"],correct:1,why:"An ID outweighs any number of classes."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Week 1: foundations of the Web",
 idea:"A browser sends a request; a server sends back a response, and everything builds on this loop. The Internet is the network (TCP/IP, late 1960s); the Web is a service on top of it (HTTP, 1989–1991). A URL is a resource's address and says how to fetch it.",
 body:`<table><tr><th>Big idea</th><th>Key vocabulary</th><th>Watch out</th></tr>
 <tr><td>A browser sends a request; a server sends back a response. Everything else builds on this loop.</td><td>Internet = the network. Web = a service on top of it. URL = the address of a resource.</td><td>"Internet" is not "Web", and HTML is not "executed" like a programming language.</td></tr></table>
 <h3>The Internet and the four-layer model</h3>
 <p>The Internet is a massive network of networks on a shared public backbone, speaking the TCP/IP suite. It is infrastructure, not a service: it only moves data. No one owns it; independent networks agree on the same protocols, and the Web is only one of many services on top (email, file transfer, streaming).</p>
 ${T_LAYERS}
 <p><strong>Exam tip</strong>: top to bottom, Application → Transport → Internet → Network Access. DNS is in Application, IP routing in Internet, TCP in Transport, Ethernet / Wi-Fi in Network Access.</p>
 <h3>Protocols and packets</h3>
 <p>A protocol is a set of rules for exchanging data (message format, field order, how errors are signalled). Data is split into packets, each may take a different path through routers, and TCP reassembles them in order at the destination.</p>
 ${T_PROTO}
 <h3>The Web</h3>
 <p>The Web is a way of accessing information over the Internet: a service, not the network. Rule of thumb: the Internet is the road network; the Web is one kind of traffic on it. Terms: web client, web browser (Chrome, Firefox), web server (Apache, Nginx, Node.js), web page, hyperlink.</p>
 ${T_URI}
 ${URL_ANAT}
 <p>scheme = protocol · host = which server · port = door number · path = which resource · query = extra parameters · fragment = spot inside the page.</p>
 <h3>Client-server: typing a URL</h3>
 ${T_STEPS}
 <h3>Website vs web application</h3>
 ${T_SITE}
 <p><strong>Course stack</strong>: front-end (HTML, CSS, JS) → back-end (Node.js + Express) → database (MongoDB). (Note: the review's roadmap line uses a different week numbering from the lecture files you sent; for example, HTTP/AJAX/JSON was Week 6 in the files.)</p>
 <h3>Which layer?</h3>
 <div class="drill" data-drill="layer"></div>`,
 example:"The Internet is like Egypt's road network, and the Web is like a microbus line: one service running on the roads, alongside taxis (email) and lorries (FTP).",
 mistake:"\"The Internet and the Web are the same.\" The Internet is the network (TCP/IP); the Web is a service on it (HTTP). Also, urn:isbn:... isn't a URL because it doesn't say how to fetch it.",
 linkback:'The full week is on the <a href="01-web-foundations.html">Week 1: Web Foundations</a> page.',
 q:{text:"Which layer are DNS and HTTP in?",opts:["Transport","Application","Internet","Network Access"],correct:1,why:"Application: HTTP, SMTP, FTP, DNS. TCP is Transport and IP is Internet."}},

{id:"p2",title:"Week 2: HTML Fundamentals I",
 idea:"Choose tags by meaning first (heading, section, article, nav, footer); use div only when nothing fits. Screen readers rely on structure and labels. Watch out: heading levels by hierarchy, not size, and never a missing or generic alt.",
 body:`<table><tr><th>Engineering principle</th><th>Accessibility link</th><th>Watch out</th></tr>
 <tr><td>Choose tags by meaning first: heading, section, article, nav, footer. Use div only when nothing fits.</td><td>Screen readers rely on structure and labels. Good headings give a navigable outline.</td><td>Heading levels chosen for size instead of hierarchy; missing or generic alt text.</td></tr></table>
 ${T_W2}
 <h3>Anatomy of an element</h3>
 ${PRE(`<a href="about.html" target="_blank">About us</a>
 |   |                |             |      |
 |   attribute name   | attribute   content closing tag
 opening tag          value`)}
 <p>Attributes are name="value" pairs inside the opening tag. Tag names aren't case-sensitive, but write them in lowercase.</p>
 <h3>ol with start and type (really rendered)</h3>
 ${PRE(H_E2)}
 ${VIEW(H_E2,90,"ol start and type render")}<figcaption>start="3" with type="A" starts at C.</figcaption></figure>
 <h3>Nested list</h3>
 ${PRE(`<ul>
  <li>Front-end
     <ul>                 <!-- the nested list sits INSIDE the <li> -->
       <li>HTML</li>
       <li>CSS</li>
     </ul>
  </li>
  <li>Back-end</li>
</ul>`)}`,
 example:"Headings are like a book's contents: part (h1), chapter (h2), section (h3). You don't pick h4 because \"the font is smaller\"; size is CSS's job.",
 mistake:"alt=\"image\" or a filename. Correct: describe content and purpose; alt=\"\" (empty but present) for decorative images. Also, mailto: isn't a relative URL.",
 linkback:'Details on <a href="02-html-fundamentals-1.html">Week 2</a> and <a href="lab01-html-basics.html">Lab 1</a>.',
 q:{text:"A purely decorative image (an ornamental line). The right alt:",opts:["alt=\"image\"","alt=\"\" (empty but present)","No alt at all","alt=\"decoration.png\""],correct:1,why:"Purely decorative image → alt=\"\" (empty but present)."}},

{id:"p3",title:"Week 3: nesting, tables and forms",
 idea:"Tags close in reverse order of opening, and a block never goes inside an inline element. Tables are for tabular data only, with caption, th, thead, tbody and scope, and every row must add up to the column count. Every input needs a label; name is the key sent to the server.",
 body:`<table><tr><th>Tables</th><th>Forms</th><th>Watch out</th></tr>
 <tr><td>Use tables only for real row/column data. Use caption, th, thead and tbody for clarity.</td><td>Every input needs a label. The name attribute is the key sent to the server.</td><td>Tables for layout, placeholder instead of label, forgotten name attributes.</td></tr></table>
 <h3>Nesting and div / span</h3>
 ${PRE(`<!-- Valid -->                       <!-- Invalid: tags cross -->
<p><strong>Important</strong> text</p>   <p><strong>Important</p></strong>`)}
 <p>Browsers silently "fix" bad nesting, which hides bugs. <code>&lt;span&gt;&lt;p&gt;...&lt;/p&gt;&lt;/span&gt;</code> is invalid (block inside inline). To group a heading + paragraph use <code>&lt;div&gt;</code> or <code>&lt;section&gt;</code> / <code>&lt;article&gt;</code>, never <code>&lt;span&gt;</code>.</p>
 <h3>Tables</h3>
 ${T_TABLETAGS}
 <p>Screen-reader test: does the data still make sense read row by row? Then a table fits. Without scope, a screen reader announces values with no context.</p>
 ${PRE(H_SCHED)}
 ${VIEW(H_SCHED,170,"rowspan colspan schedule")}<figcaption>The lecture's table, rendered: Monday spans two rows, Web Design Workshop spans two columns.</figcaption></figure>
 <p><strong>Counting rule</strong>: every row must add up to 3 columns. The row after a rowspan="2" has one fewer cell, and a colspan="2" cell counts as two.</p>
 <h3>Forms</h3>
 ${T_FORMS}
 ${PRE(`<form action="#" method="POST">
  <label for="fullname">Full name</label>
  <input type="text" id="fullname" name="fullname" required>

  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>

  <label for="topic">Topic</label>
  <select id="topic" name="topic">
    <option value="support">Support</option>
    <option value="sales">Sales</option>
  </select>

  <label for="msg">Message</label>
  <textarea id="msg" name="msg" rows="4" required></textarea>

  <button type="submit">Send</button>
</form>`)}
 <p>This is the "complete contact form (typical exam question)". On submit the browser gathers every named field's value and sends it to the action with the method; fields without a name are not sent.</p>
 <h3>name, id or for?</h3>
 <div class="drill" data-drill="nif"></div>`,
 example:"name is like the field label on a government form that the clerk looks for (\"National ID: ...\"); id is like the seat number a label points to. Without a name, the clerk can't find the field at all.",
 mistake:"placeholder instead of a label, for not matching the id, or a forgotten name. In tables: rowspan for rows, colspan for columns, and the row after a rowspan has one fewer cell.",
 linkback:'Details on <a href="03-html-fundamentals-2.html">Week 3</a> and <a href="lab02-forms-css-basics.html">Lab 2</a>.',
 q:{text:"A 3-column table. A row has one cell with <code>colspan=\"2\"</code>. How many more <code>&lt;td&gt;</code> does that row need?",opts:["0","1","2","3"],correct:1,why:"Every row must add up to 3, and a colspan=\"2\" cell counts as two, so one more."}},

{id:"p4",title:"Week 4: CSS and layout",
 idea:"HTML gives structure, CSS chooses presentation, every element is a box, and Flexbox and Grid arrange the boxes. Specificity: ID > class > element; on a tie the later rule wins. box-sizing: border-box makes sizes exact. Mobile-first uses min-width, and the viewport tag is required.",
 body:`<table><tr><th>Core mental model</th><th>Debugging focus</th><th>Watch out</th></tr>
 <tr><td>HTML gives structure; CSS chooses presentation. Every element is a box; Flexbox and Grid arrange the boxes.</td><td>Inspect computed styles in DevTools; check cascade and box sizing before guessing.</td><td>Overusing IDs, mixing padding and margin, fixed pixel widths, testing one screen only.</td></tr></table>
 <h3>CSS basics and selectors</h3>
 <p>CSS is declarative (you describe the look, not the steps), and neither a programming nor a markup language. "Cascading" = the rules deciding which style wins. Methods: inline (avoid), internal (one page), external via <code>&lt;link rel="stylesheet"&gt;</code> (recommended). Selectors: element, .class (most used), #id (unique), descendant (<code>nav a</code>), grouping, pseudo-class (<code>a:hover</code>).</p>
 <h3>Specificity</h3>
 <p>Score = (ID, class/attribute/pseudo-class, element), compared left to right. Inline styles beat all. On a tie, the later rule in the stylesheet wins. One ID outweighs any number of classes.</p>
 ${T_SPEC}
 <h3>Box model and colour</h3>
 <p>Inside out: Content → Padding → Border → Margin. The default content-box adds padding and border on top of the width; border-box includes them, and is set globally as the first rule: <code>*, *::before, *::after { box-sizing: border-box; }</code>. Vertical margins between blocks can collapse. display: block / inline (ignores width/height) / inline-block.</p>
 ${VIEW(H_E12,145,"content-box vs border-box")}<figcaption>Same CSS: the first box is 350px, the second exactly 300px.</figcaption></figure>
 <p><code>opacity: 0.5</code> fades the whole element including text; <code>background-color: rgba(19, 35, 59, 0.5)</code> fades only the background. Colours: named, hex (#C00000), rgb(), rgba() (alpha 0–1).</p>
 <h3>Flexbox (1-D) and Grid (2-D)</h3>
 ${T_FLEX}
 ${PRE(`/* 1. Navbar: logo left, links right */
.navbar { display: flex; justify-content: space-between; }

/* 2. Card grid that reflows as the window resizes */
.card-grid { display: flex; flex-wrap: wrap; gap: 16px; }

/* 3. Centre anything, both horizontally and vertically */
.center { display: flex; justify-content: center; align-items: center; }

.page-layout { display: grid; grid-template-columns: 200px 1fr; gap: 20px; }
.card-grid   { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }`)}
 <p>fr = a fraction of the free space (<code>repeat(3, 1fr)</code> = three equal columns). Flexbox for one row or column (nav bars, button groups); Grid for rows and columns together (page layouts, dashboards). Not competitors: use both.</p>
 <h3>Responsive</h3>
 ${PRE(`<meta name="viewport" content="width=device-width, initial-scale=1.0">

/* base: mobile */
.card-grid { display: flex; flex-direction: column; }

/* tablets and up: rules apply only when viewport >= 600px */
@media (min-width: 600px) {
  .card-grid { flex-direction: row; flex-wrap: wrap; }
}

/* responsive images (global rule) */
img { max-width: 100%; height: auto; }`)}
 <h3>Which wins?</h3>
 <div class="drill" data-drill="spec"></div>`,
 example:"Specificity is like army ranks: one general (ID) outranks any number of colonels (classes), and a colonel outranks any number of privates (elements). Between equal ranks, the last order given stands.",
 mistake:"\"The last rule always wins\" or \"10 classes beat an ID\". The later rule wins only on a tie. And mobile-first uses min-width, not max-width.",
 linkback:'Details on <a href="04-css-layout.html">Week 4</a> and <a href="lab03-css-practice.html">Lab 3</a>.',
 q:{text:"<code>.card { width: 200px; padding: 10px; border: 2px solid; }</code> without border-box. The real width:",opts:["200px","224px","212px","220px"],correct:1,why:"content-box: 200 + 2×10 + 2×2 = 224px."}},

{id:"p5",title:"Week 5: JavaScript and the DOM",
 idea:"Variables store, operators transform, conditions decide, loops repeat, functions package logic. Print with console.log and check type and value. Watch for three mistakes: console.log instead of return, == instead of ===, forgetting preventDefault().",
 body:`<table><tr><th>Core concepts</th><th>Debugging habit</th><th>Watch out</th></tr>
 <tr><td>Variables store values; operators transform them; conditions decide, loops repeat, functions package logic.</td><td>Use console.log deliberately; check type and value when output is unexpected.</td><td>console.log instead of return, == instead of ===, forgetting preventDefault().</td></tr></table>
 <h3>The basics in a few lines</h3>
 <ul><li>JavaScript: the third pillar, interpreted, unrelated to Java. External <code>&lt;script src&gt;</code> before <code>&lt;/body&gt;</code> or with defer.</li>
 <li><code>const</code> by default, <code>let</code> if it will be reassigned, never <code>var</code>. Types: String, Number, Boolean, undefined, null. Template literals use backticks.</li>
 <li>Always <code>===</code>. <code>&amp;&amp;</code> both, <code>||</code> one, <code>!</code> flips. A switch without break falls through. Test the boundary: 90 and 89.</li>
 <li>for: init once, condition before each pass, update after. while without an update = infinite loop.</li>
 <li>Declarations are hoisted, expressions aren't, arrows have implicit return. return hands back, console.log only displays. let inside a function isn't visible outside.</li></ul>
 <h3>The DOM</h3>
 <p>getElementById (one), querySelector (first match), querySelectorAll (all, as a list).</p>
 ${T_DOM}
 <p>Events: click, submit, input (every keystroke), change, keydown, mouseover, via <code>addEventListener</code> instead of onclick. The handler receives an event: <code>event.target</code> and <code>event.preventDefault()</code>.</p>
 <h3>Live-validated form (the lab pattern), running</h3>
 ${PRE(C_LIVEFORM)}
 ${RUN(C_LIVEFORM_RUN,100,"live validated form",H_LIVEFORM)}<figcaption>Type in the box and watch the message appear and disappear with each key, then press Send.</figcaption></figure>
 <p><strong>Key idea</strong>: why re-validate on submit? A user can submit without ever triggering the input event (pasting and submitting instantly), so submit-time validation is never optional.</p>`,
 example:"Validation on input is like a teacher walking the rows and warning you as you work; validation on submit is the invigilator checking your paper as you hand it in. Both are needed, because someone can hand in without the teacher ever passing their desk.",
 mistake:"A function that only console.logs, expected to give a value: its value is undefined. And \"Hi ${name}\" in quotes prints ${name} literally; you need backticks.",
 linkback:'Details on <a href="05-js-dom.html">Week 5</a> and <a href="lab04-javascript-basics.html">Lab 4</a>.',
 q:{text:"In the code above, why <code>error.textContent</code> and not <code>error.innerHTML</code>?",opts:["It's faster","Because the message is plain text and textContent is the safe default","innerHTML doesn't work on a span","Because of classList"],correct:1,why:"textContent: the safe default, plain text never parsed as HTML."}},

{id:"p6",title:"How to answer MCQs, and code-reading questions",
 idea:"The review's MCQ method: (1) cover the options and predict the answer, (2) eliminate options with always / only / never claims or invented tags, (3) for code questions, trace line by line. The bank (55 worksheet questions + 5 code-reading) is in the final quiz at the bottom; E9 is explained here.",
 body:`<p><strong>Exam tip</strong> from the review: Method for MCQs: (1) cover the options and predict the answer, (2) eliminate the options that contain "always / only / never" claims or invented tags, (3) for code questions, trace the code line by line.</p>
 <p>The questions in the final quiz below are in English, as they will be in the exam. The six extra code-reading questions run here for real:</p>
 <h3>E2: first marker of the ol</h3>
 ${VIEW(H_E2,90,"E2 render")}<figcaption>C. Step three.</figcaption></figure>
 <h3>E5: parts of the URL</h3>
 ${URL_ANAT}
 <p><code>?</code> starts the query, so <code>week=1</code> is the query; <code>#notes</code> is the fragment; <code>443</code> the port.</p>
 <h3>E9: the paragraph's colour</h3>
 ${PRE(C_E9)}
 ${VIEW(`<style>p{color:black}.intro{color:navy}#main .intro{color:crimson}</style><p id="main" class="intro">Text</p>`,60,"E9 render")}<figcaption>The browser colours it navy.</figcaption></figure>
 <p><strong>Warning: the review's answer here (crimson) is wrong.</strong> The review scored <code>#main .intro</code> as 1-1-0 and said it wins. But <code>#main .intro</code> has a space, so it is a descendant selector: an .intro <em>inside</em> an #main element. The paragraph itself is both #main and .intro, with no .intro inside it, so that rule doesn't match at all. The contest is then p (0-0-1) vs .intro (0-1-0), and navy wins. Had the rule been <code>#main.intro</code> (no space) or <code>p#main.intro</code> as in the lecture example, it would be crimson. If this question comes up in the exam, look carefully at the space.</p>
 <h3>E12: content-box</h3>
 ${VIEW(H_E12,145,"E12 render")}<figcaption>300 + 2×20 + 2×5 = 350px without border-box.</figcaption></figure>
 <h3>E13: switch without break</h3>
 ${PRE(C_E13)}
 ${RUN(C_E13,60,"E13 output")}<figcaption>Lecture day, then Lab day (fall-through); default doesn't run.</figcaption></figure>
 <h3>E19: console.log instead of return</h3>
 ${PRE(C_E19)}
 ${RUN(C_E19,60,"E19 output")}<figcaption>7 printed inside, but result is undefined.</figcaption></figure>`,
 example:"Like multiple choice at secondary school: an option saying \"always\" or \"never\" is often a trap, and an option with an invented tag like &lt;links&gt; or &lt;meta-data&gt; can be crossed out at once.",
 mistake:"Answering a code question from memory instead of tracing it. In E13 people pick only \"Lecture day\" because they miss the missing break.",
 linkback:"These combine Week 2 (ol), Week 1 (URL), Week 4 (specificity and box model) and Week 5 (switch and return).",
 q:{text:"An option in an HTML question says <code>&lt;meta-data&gt;</code>. By the review's method:",opts:["Probably the right answer","Eliminate it: an invented tag","Pick it if unsure","It doesn't matter"],correct:1,why:"Eliminate the options that contain invented tags: &lt;meta-data&gt; doesn't exist."}},

{id:"p7",title:"Essay answers: Weeks 1 and 2",
 idea:"The short-answer formula: one line of definition + one line on why it matters + one concrete example, in the lecture's exact vocabulary (request/response, DNS, semantic, specificity, border-box). These are the model answers for Weeks 1 and 2.",
 body:`<p><strong>Exam tip</strong>: Short-answer formula: 1 line definition + 1 line why it matters + 1 concrete example. Use the lecture's exact vocabulary.</p>
 <h3>Week 1</h3>
 <p><strong>1. Website vs web application, with an example of each.</strong> A website mostly presents static or lightly dynamic content with little interaction beyond reading and navigating, built mainly with front-end technologies. A web application is interactive and data-driven (authentication, storage, real-time updates) and needs front-end + back-end + database. Website: a university department information page or a personal blog. Web app: an online food-ordering system or Google Docs.</p>
 <p><strong>2. From typing a URL to seeing the page.</strong> (1) The user types the URL. (2) The browser asks DNS for the IP address. (3) It opens a connection and sends an HTTP request (GET /index.html). (4) The server processes it and sends back an HTTP response such as 200 OK with the HTML. (5) The browser parses the HTML, builds the DOM, applies CSS and renders.</p>
 <p><strong>3. Why shared protocols?</strong> A protocol is a set of rules for message format, field order and error handling. If every vendor used its own format, devices couldn't understand each other. Shared protocols give interoperability: a phone, a laptop and a server from different companies can communicate. Example: every browser and web server speaks HTTP over TCP/IP.</p>
 <p><strong>4. file:// vs Live Server (http://).</strong> With file:// the browser reads a file from disk: no server, no HTTP request/response. Through Live Server the page is served over http:// by a local web server, so the real client-server cycle happens (and it auto-reloads on save). In Lab 1: the Network tab shows an HTTP request with status 200 and response headers; file:// shows none. The address bar also shows http:// vs file://.</p>
 <p><strong>5. Why layers let a browser from one company talk to a server from another.</strong> Networking is split into Application (HTTP, DNS), Transport (TCP), Internet (IP) and Network Access (Ethernet, Wi-Fi). Each layer has a standard interface and protocol and relies only on the layer below. So a browser just speaks HTTP; TCP/IP handles delivery and routing, and the hardware the physical link. As long as both follow the same protocols at each layer, they interoperate, and each layer can change without breaking the others.</p>
 <h3>Week 2</h3>
 <p><strong>1. Why &lt;header&gt; &lt;nav&gt; &lt;main&gt; &lt;footer&gt; beat divs.</strong> They describe each section's role; a div tells browsers and screen readers nothing ("div soup"). Benefits: accessibility (jump straight to &lt;nav&gt; or &lt;main&gt;), SEO (content in &lt;main&gt; / &lt;article&gt; weighs more), readability for developers.</p>
 <p><strong>2. Alt text for a laptop photo showing a code editor with a bug highlighted in red.</strong></p>
 ${PRE(`<img src="bug.jpg" alt="Laptop screen showing a code editor with a bug highlighted in red">`)}
 <p>It describes content and purpose, is under ~125 characters, and avoids "image of..." or keyword stuffing.</p>
 <p><strong>3. Why a relative URL inside your own site?</strong> A relative URL (about.html, ../images/logo.png) keeps working if you move the site or change the domain (localhost → live), because the path is relative to the current file. An absolute URL embeds the domain and breaks if it changes. Use absolute URLs for external sites.</p>
 <p><strong>4. A problem if every image had alt="image".</strong> A screen reader would announce "image, image, image", so a blind user can't tell the team photo from a chart or a product picture: the information is lost. If an image fails to load, sighted users also see just "image". Good alt describes content and purpose; decorative images use alt="".</p>
 <p><strong>5. One limit of plain HTML that CSS and JavaScript solve.</strong> HTML alone gives unstyled pages (no colours, fonts, spacing or responsive layout) → CSS. It's also static: it can't react to clicks, validate input or update without a reload → JavaScript. By design: HTML handles meaning and structure.</p>`,
 example:"Like a \"define\" question in a biology exam: the definition, why it matters, and an example. Write only the definition and you get half marks.",
 mistake:"In the URL question, skipping the DNS step and saying the browser sends straight to the server. The browser needs the IP first.",
 linkback:'From the Week 1 and Week 2 worksheets, explained on <a href="01-web-foundations.html">Week 1</a> and <a href="02-html-fundamentals-1.html">Week 2</a>.',
 q:{text:"Which is a correct \"observation in Lab 1\" for file:// vs Live Server?",opts:["file:// is faster","The Network tab shows an HTTP request with status 200 under Live Server, and none under file://","file:// doesn't show images","Live Server blocks JavaScript"],correct:1,why:"In DevTools → Network tab the Live Server page shows an HTTP request with a status code 200 and response headers."}},

{id:"p8",title:"Essay answers: Weeks 3 and 4",
 idea:"Model answers for Week 3 (when a table fits or doesn't, pattern + title, fieldset/legend, POST vs GET, a div inside a span) and Week 4 (box model, border-box, specificity, flex axes, mobile-first, the viewport tag).",
 body:`<h3>Week 3</h3>
 <p><strong>1. A table that fits and one that doesn't.</strong> Fits: an exam timetable (rows = days, columns = time, course, room): tabular data that makes sense read row by row. Doesn't: a table to put a sidebar beside the content or to build a navigation menu: that's layout, the job of Flexbox/Grid.</p>
 <p><strong>2. pattern="[0-9]{10}" and why we still need title.</strong> pattern gives free client-side validation with no JavaScript: exactly 10 digits. But the browser's default message is vague, so <code>title="Enter 10 digits"</code> explains the required format and is shown (and read by assistive technology) when validation fails.</p>
 <p><strong>3. fieldset/legend for radio buttons.</strong> It groups them visually and semantically with one shared caption (the legend, e.g. "Contact Method"). Screen readers announce the legend before the group, so users know what each option answers, instead of hearing "Email" and "Phone" out of context.</p>
 <p><strong>4. Why a contact form uses POST.</strong> GET appends data to the URL as a query string, visible in the address bar and history, suited to read-only requests like search. A contact form sends personal / data-changing information, so POST puts it in the request body, out of the URL and history.</p>
 <p><strong>5. Why a div inside a span is invalid.</strong> span is inline, for small pieces of text; div, headings and paragraphs are block elements, and block content can't nest inside inline (rules of nesting). Use a div, or better a semantic section / article if one fits.</p>
 <h3>Week 4</h3>
 <p><strong>1. The box model, inside out.</strong> Every element is a rectangular box: (1) Content, (2) Padding (inside the border), (3) Border (the edge), (4) Margin (outside, separating it from neighbours). Most "where did this gap come from?" questions trace back to one of these.</p>
 <p><strong>2. What border-box solves, and why globally.</strong> By default width/height apply to the content only, so padding and border are added on top and the element ends up bigger (300px + padding + border &gt; 300px). border-box includes them, so sizing is predictable. It's applied globally as the first rule (<code>*, *::before, *::after { box-sizing: border-box; }</code>) so every element behaves the same.</p>
 <p><strong>3. p { color: black; } and .intro { color: navy; } on &lt;p class="intro"&gt;.</strong> Navy. Specificity (ID, class, element) is compared left to right: p = 0-0-1, .intro = 0-1-0. The class beats the element regardless of order in the stylesheet.</p>
 <p><strong>4. Main axis and cross axis.</strong> The main axis is the direction items are laid out; the cross axis is perpendicular. With the default <code>flex-direction: row</code> the main axis is horizontal. justify-content works along the main axis, align-items along the cross axis. <code>flex-direction: column</code> swaps them, but the same properties still follow their axis.</p>
 <p><strong>5. Why mobile-first.</strong> Base styles target small screens and are enhanced with min-width queries, so phones load simple styles without undoing complex desktop rules. It matches real traffic (mobile is the majority for many sites), forces content prioritisation, and gives cleaner, shorter CSS than desktop-first max-width overrides.</p>
 <p><strong>6. Without the viewport meta tag?</strong> Mobile browsers render the page at a fake desktop width (~980px) and zoom out: a tiny desktop site, unreadable text, and media queries not triggering as intended because the browser reports the large fake width. The fix: <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>.</p>`,
 example:"Mobile-first is like building a solid one-storey house and adding floors when you have the money (a bigger screen), rather than building a tower and demolishing parts to fit a small plot.",
 mistake:"In the specificity question, saying navy wins \"because it came later\". Order is irrelevant here; the class outranks the element. Order matters only on a tie.",
 linkback:'From the Week 3 and Week 4 worksheets: <a href="03-html-fundamentals-2.html">Week 3</a> and <a href="04-css-layout.html">Week 4</a>.',
 q:{text:"A responsive page with good media queries but no viewport meta. On a phone:",opts:["It works normally","It renders at a fake desktop width and zooms out, and the media queries don't work as intended","Only the images break","JavaScript stops"],correct:1,why:"Mobile browsers would render the page at a fake desktop width (around 980px) and then zoom out."}},

{id:"p9",title:"Essay answers: Week 5",
 idea:"The worksheet says 6 questions but prints 4, and the review adds two extra: == vs ===, scope for let inside a function, the 90/89 boundary test, textContent vs innerHTML, why console.log \"loses\" the result, and preventDefault.",
 body:`<p><strong>1. == vs ===.</strong> <code>==</code> (loose) converts types: <code>"5" == 5</code> is true. <code>===</code> (strict) compares value and type: <code>"5" === 5</code> is false. Use <code>===</code> and <code>!==</code> by default.</p>
 <p><strong>2. Scope for let inside a function.</strong> Scope is where a variable is visible. A let inside a function exists only in that function (or { } block); outside it's a ReferenceError. Each call gets its own variables, so parts of the code can't interfere. Variables outside every function are global.</p>
 <p><strong>3. The 90/89 boundary test.</strong></p>
 ${PRE(`function letter(score) {
  if (score >= 90) { return "A"; }      // boundary: must be >= not >
  else if (score >= 80) { return "B"; }
  return "C or below";
}
console.log(letter(90)); // expect "A"    (tests the >= boundary)
console.log(letter(89)); // expect "B"    (just below the boundary)`)}
 ${RUN(`function letter(score) {
  if (score >= 90) { return "A"; }
  else if (score >= 80) { return "B"; }
  return "C or below";
}
console.log(letter(90));
console.log(letter(89));`,60,"boundary output")}</figure>
 <p><strong>4. textContent vs innerHTML.</strong> textContent is plain text: markup shows literally and is never parsed, so it's safe for user input and the default (e.g. validation messages). innerHTML reads/sets HTML: powerful for real markup, but with untrusted input it enables script injection (XSS). Use innerHTML only for markup you fully control.</p>
 <p><strong>5 (extra). Why a console.log-only function "loses" its result.</strong> console.log only displays; the function still returns undefined. Fix it with return: <code>function add(a,b){ return a + b; }</code>, then <code>let r = add(3,4); // 7</code>.</p>
 <p><strong>6 (extra). event.preventDefault() in a submit handler.</strong> A form's default on submit is to navigate / reload immediately. preventDefault cancels it so our JavaScript can validate first and decide. It's called on every form submission from Week 5 on; forgetting it is a common bug.</p>`,
 example:"A boundary test is like testing a lift door on the last centimetre: if it closes correctly right at the edge, the middle is certainly fine.",
 mistake:"Writing score &gt; 90 instead of &gt;= 90: a 90 gets B. And testing only 95 and 85, which never reveals the mistake.",
 linkback:'The same questions as part 18 on the <a href="05-js-dom.html">Week 5</a> page, here with the two extras.',
 q:{text:"<code>function f(){ console.log(5); } let x = f() * 2;</code> The value of x:",opts:["10","NaN","5","undefined"],correct:1,why:"f() returns undefined (no return), and undefined * 2 = NaN. (Extra)"}},

{id:"p10",title:"Exam-style coding tasks",
 idea:"Three \"write the code\" questions with model solutions: a table with caption, thead, tbody, scope and colspan; CSS for a flex navbar, a centred box and a 3-column grid that becomes 1 column on phones; and JavaScript for a grade function with the DOM and classList.",
 body:`<h3>Task 1: table (caption, thead, tbody, scope, colspan)</h3>
 ${PRE(H_TASK1)}
 ${VIEW(`<style>table{border-collapse:collapse}th,td{border:1px solid #888;padding:4px 10px;text-align:left}</style>`+H_TASK1,200,"Task 1 render")}<figcaption>The required output: Weekly Plan, with Thursday (workshop) spanning both columns.</figcaption></figure>
 <h3>Task 2: CSS (flex navbar, centred box, grid that becomes one column)</h3>
 ${PRE(C_TASK2)}
 ${VIEW(H_TASK2,380,"Task 2 render")}<figcaption>The same code, running (the demo's breakpoint is 500px instead of 900px so it shows inside the frame): one column of cards on a phone, three on a wide screen.</figcaption></figure>
 <h3>Task 3: JavaScript (grade function + DOM)</h3>
 ${PRE(C_TASK3)}
 ${RUN(C_TASK3,120,"Task 3 demo",H_TASK3)}<figcaption>Change the number and press Grade. The cards got the featured class from the loop.</figcaption></figure>
 <p>Note: <code>Number(input.value)</code> because value is always a string, <code>textContent</code> for safety, and <code>querySelectorAll</code> + <code>for...of</code> for every card.</p>`,
 example:"Like drawing questions in an engineering exam: there's a required output and you write the steps that produce it. Start with the skeleton (table/caption/thead), then the details (scope and colspan).",
 mistake:"In Task 3, forgetting Number(): input.value is a string, so \"90\" &gt;= 90 still works through implicit conversion, but \"90\" + 5 gives \"905\". In Task 2, using max-width instead of min-width in mobile-first.",
 linkback:"Task 1 is from Week 3 (tables), Task 2 from Week 4 (Flexbox, Grid, media queries, rgba), Task 3 from Week 5 (functions and the DOM).",
 q:{text:"In Task 2, why is <code>grid-template-columns: 1fr</code> outside the media query and <code>repeat(3, 1fr)</code> inside <code>min-width: 900px</code>?",opts:["Desktop-first","Mobile-first: the base targets phones, and min-width adds layout for larger screens","No reason","Grid doesn't work on phones"],correct:1,why:"Mobile-first: base styles for small screens, min-width queries add layout for larger ones."}},

{id:"p11",title:"Cheat sheet: the recurring traps",
 idea:"The wrong answers the worksheets and lectures keep testing, with the correct versions. And the last-night checklist: HTML (semantic, alt, nesting, tables and lists, label/for/id/name), CSS (specificity numbers, box model order, border-box, flex axes, fr, min-width, viewport), JS (===, return vs log, switch/break, scope, textContent vs innerHTML, preventDefault, addEventListener).",
 body:`${T_TRAPS}
 <p><strong>Key idea · Last-minute checklist</strong>: HTML semantic tags, alt, nesting, table + list syntax, label/for/id/name · CSS specificity numbers, box model order, border-box, flex axes, fr, min-width, viewport · JS ===, return vs log, switch/break, scope, textContent vs innerHTML, preventDefault, addEventListener.</p>
 <h3>Trap or true?</h3>
 <div class="drill" data-drill="trap"></div>`,
 example:"The cheat sheet is like the \"mistakes we keep making\" list a teacher writes on the board before the exam: it won't teach you anything new, but it stops you falling into the same hole.",
 mistake:"Memorising the cheat sheet without understanding why. Traps change shape in the exam; what protects you is knowing why the correct answer is correct.",
 linkback:"Every row maps to a week: Internet/URL from Week 1, HTML from Weeks 2-3, CSS from Week 4, JS from Week 5.",
 q:{text:"A classmate says \"10 classes in a selector will beat one ID\". That is:",opts:["True","A trap: one ID outweighs any number of classes","True only in Flexbox","True if the rule comes later"],correct:1,why:"An ID outweighs any number of classes."}}
];

const LECTURE={
key:"web-programming/r01",
kind:"review",
title:"Web Programming - Midterm Review",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:1,
meta:{
 ar:{title:"مراجعة الـ Midterm · Web Programming",
     sub:"Weeks 1–5 · CSC3101 · ملخص كل أسبوع، بنك الـ MCQ، إجابات مقالي، أسئلة كود، وفخاخ",
     intro:'<p>الصفحة دي مبنية على ملف المراجعة: ملخص سريع لكل أسبوع، وبعدين إجابات المقالي، وأسئلة الكود، والفخاخ. <strong>الامتحان الشامل آخر الصفحة فيه بنك الأسئلة (60 سؤال)</strong> بالإنجليزي زي الامتحان والشرح بالعامية. السؤال E9 مشروح في جزء 6 بدل ما يكون في الامتحان، لأن إجابته في ملف المراجعة غلط.</p>',
     foot:'المحتوى مأخوذ من ملف <span class="en">CSC3101 Midterm Review · Weeks 1–5</span> (ECU). الأمثلة اللي جوه الإطارات بتترسم وبتشتغل فعلاً.'},
 en:{title:"Midterm Review · Web Programming",
     sub:"Weeks 1–5 · CSC3101 · weekly summaries, the MCQ bank, essay answers, coding tasks, traps",
     intro:'<p>This page is built from the review document: a quick summary of each week, then essay answers, coding tasks and traps. <strong>The final quiz at the bottom holds the question bank (60 questions)</strong>, in English as in the exam. Question E9 is explained in part 6 instead of quizzed, because the review document gives the wrong answer for it.</p>',
     foot:'Content from the <span class="en">CSC3101 Midterm Review · Weeks 1–5</span> document (ECU). The examples inside frames really render and run.'}
},
parts:{ar:AR,en:EN},

drills:{
 layer:{choices:[{v:"app",label:"Application"},{v:"tr",label:"Transport"},{v:"in",label:"Internet"},{v:"na",label:"Network Access"}],
  ar:[{t:"HTTP",a:"app",why:"Application."},{t:"DNS",a:"app",why:"DNS lives in the Application layer."},{t:"TCP",a:"tr",why:"Reliable delivery and ordering."},{t:"UDP",a:"tr",why:"Transport."},{t:"IP",a:"in",why:"Addressing and routing."},{t:"Wi-Fi",a:"na",why:"Physical / link hardware."},{t:"SMTP",a:"app",why:"Sending email."}],
  en:[{t:"HTTP",a:"app",why:"Application."},{t:"DNS",a:"app",why:"DNS lives in the Application layer."},{t:"TCP",a:"tr",why:"Reliable delivery and ordering."},{t:"UDP",a:"tr",why:"Transport."},{t:"IP",a:"in",why:"Addressing and routing."},{t:"Wi-Fi",a:"na",why:"Physical / link hardware."},{t:"SMTP",a:"app",why:"Sending email."}]},
 nif:{choices:[{v:"name",label:"name"},{v:"id",label:"id"},{v:"for",label:"for"}],
  ar:[{t:"الـ key اللي القيمة بتتبعت بيه للسيرفر",a:"name",why:"name = key sent."},{t:"على الـ &lt;label&gt; عشان يشاور على الخانة",a:"for",why:"&lt;label for&gt; = input id."},{t:"على الـ &lt;input&gt; عشان الـ label يلاقيه",a:"id",why:"id connects the input to its label."},{t:"لازم يكون واحد في كل radio buttons المجموعة",a:"name",why:"same name = pick one."},{t:"لو مش موجود الخانة مش بتتبعت",a:"name",why:"fields without name are not sent."}],
  en:[{t:"The key the value is sent under",a:"name",why:"name = key sent."},{t:"On the &lt;label&gt;, pointing to the field",a:"for",why:"&lt;label for&gt; = input id."},{t:"On the &lt;input&gt;, so the label can find it",a:"id",why:"id connects the input to its label."},{t:"Must be the same on every radio in a group",a:"name",why:"Same name = pick one."},{t:"Without it, the field isn't sent",a:"name",why:"Fields without name are not sent."}]},
 spec:{choices:[{v:"a",label:{ar:"الأول",en:"First"}},{v:"b",label:{ar:"التاني",en:"Second"}}],
  ar:[{t:"p { } مقابل .intro { }",a:"b",why:"0-0-1 مقابل 0-1-0."},{t:"#main { } مقابل .a.b.c.d { }",a:"a",why:"ID أقوى من أي عدد classes."},{t:"nav a { } مقابل .link { }",a:"b",why:"0-0-2 مقابل 0-1-0."},{t:".x { color: red } وبعده .x { color: blue }",a:"b",why:"تعادل، فالأحدث يكسب."},{t:"#main .intro { } مقابل .intro { }",a:"a",why:"1-1-0 مقابل 0-1-0."}],
  en:[{t:"p { } vs .intro { }",a:"b",why:"0-0-1 vs 0-1-0."},{t:"#main { } vs .a.b.c.d { }",a:"a",why:"An ID beats any number of classes."},{t:"nav a { } vs .link { }",a:"b",why:"0-0-2 vs 0-1-0."},{t:".x { color: red } then .x { color: blue }",a:"b",why:"A tie, so the later rule wins."},{t:"#main .intro { } vs .intro { }",a:"a",why:"1-1-0 vs 0-1-0."}]},
 trap:{choices:[{v:"T",label:{ar:"صح",en:"True"}},{v:"F",label:{ar:"فخ",en:"Trap"}}],
  ar:[{t:"الـ Internet والـ Web نفس الحاجة",a:"F",why:"شبكة مقابل خدمة."},{t:"rowspan للصفوف و colspan للأعمدة",a:"T",why:"صح."},{t:"opacity عشان تبهّت الخلفية بس",a:"F",why:"rgba() على background-color."},{t:"mobile-first بيستخدم min-width",a:"T",why:"صح."},{t:"function من غير return بترجّع 0",a:"F",why:"undefined."},{t:"\"Hi ${name}\" بـ double quotes بيشتغل",a:"F",why:"محتاج backticks."},{t:"justify-content على الـ main axis",a:"T",why:"صح."},{t:"placeholder ينفع بدل label",a:"F",why:"لأ."},{t:"querySelector بيرجّع كل العناصر",a:"F",why:"أول واحد بس."}],
  en:[{t:"The Internet and the Web are the same thing",a:"F",why:"Network vs service."},{t:"rowspan is for rows, colspan for columns",a:"T",why:"Correct."},{t:"opacity fades only the background",a:"F",why:"Use rgba() on background-color."},{t:"Mobile-first uses min-width",a:"T",why:"Correct."},{t:"A function without return returns 0",a:"F",why:"undefined."},{t:"\"Hi ${name}\" in double quotes works",a:"F",why:"Needs backticks."},{t:"justify-content works on the main axis",a:"T",why:"Correct."},{t:"A placeholder can replace a label",a:"F",why:"No."},{t:"querySelector returns all matches",a:"F",why:"Only the first."}]}
},

final:{ar:finalOf("ar"),en:finalOf("en")},

keyPoints:{
ar:[
 "Week 1: Internet = شبكة (TCP/IP)، Web = خدمة (HTTP). Application (HTTP و DNS) / Transport (TCP) / Internet (IP) / Network Access. URL: scheme host port path ?query #fragment. 5 خطوات: URL ← DNS ← request ← response ← render.",
 "Week 2: HTML markup مش لغة برمجة. h1 واحد، الـ headings حسب الترتيب. semantic HTML5. block مقابل inline. &amp;lt; للـ &lt;. ol لو الترتيب مهم. alt بيوصف، والزخرفي alt=\"\".",
 "Week 3: اقفل بالعكس، و block مش جوه inline. جداول للداتا بس مع caption و th و scope و thead و tbody؛ الصفوف لازم تكمّل العدد. name = key، و label for = input id، و POST للحساس.",
 "Week 4: specificity (ID, class, element) والأحدث عند التعادل. Content ← Padding ← Border ← Margin، و border-box. rgba مش opacity. justify = main، و align = cross. fr. mobile-first بـ min-width + viewport meta.",
 "Week 5: const افتراضياً، و ===، و return مش console.log، و break في switch، و update في while، و backticks. querySelectorAll للكل، و textContent افتراضياً، و classList، و addEventListener، و preventDefault، وأعد الـ validation في الـ submit.",
 "الـ MCQ: توقّع قبل ما تبص، استبعد always/only/never والـ tags المخترعة، وامشي على الكود سطر سطر.",
 "المقالي: تعريف + ليه مهم + مثال، بمصطلحات المحاضرة."],
en:[
 "Week 1: Internet = network (TCP/IP), Web = service (HTTP). Application (HTTP, DNS) / Transport (TCP) / Internet (IP) / Network Access. URL: scheme host port path ?query #fragment. 5 steps: URL → DNS → request → response → render.",
 "Week 2: HTML is markup, not a programming language. One h1; headings by outline. Semantic HTML5. Block vs inline. &amp;lt; for &lt;. ol when order matters. alt describes; decorative alt=\"\".",
 "Week 3: close in reverse, no block inside inline. Tables for data only, with caption, th, scope, thead, tbody; rows must add up. name = key, label for = input id, POST for sensitive data.",
 "Week 4: specificity (ID, class, element), later rule on a tie. Content → Padding → Border → Margin, border-box. rgba not opacity. justify = main, align = cross. fr. Mobile-first with min-width + viewport meta.",
 "Week 5: const by default, ===, return not console.log, break in switch, update in while, backticks. querySelectorAll for all, textContent by default, classList, addEventListener, preventDefault, re-validate on submit.",
 "MCQs: predict before looking, eliminate always/only/never and invented tags, trace code line by line.",
 "Essays: definition + why it matters + an example, in the lecture's vocabulary."]
},

glossary:[
 ["TCP/IP","الـ protocols اللي الـ Internet بيتكلمها","The protocol suite the Internet speaks"],
 ["DNS","بيحوّل الـ domain لـ IP address","Turns a domain into an IP address"],
 ["URI / URL / URN","معرّف عام / بيقول إزاي توصل / اسم بس","Umbrella identifier / says how to fetch / name only"],
 ["Semantic HTML","tags بتوصف دور الجزء (nav و main)","Tags describing a section's role (nav, main)"],
 ["Void element","من غير closing tag (br و img و input)","No closing tag (br, img, input)"],
 ["Entity","&amp;lt; &amp;gt; &amp;amp; &amp;nbsp; &amp;copy;","&amp;lt; &amp;gt; &amp;amp; &amp;nbsp; &amp;copy;"],
 ["scope (tables)","col أو row: الـ th بيوصف أنهي خانات","col or row: which cells a th labels"],
 ["rowspan / colspan","خانة على كذا صف / كذا عمود","A cell spanning rows / columns"],
 ["name / id / for","الـ key المبعوت / ربط بالـ label / على الـ label","Key sent / link for the label / on the label"],
 ["Specificity","(ID, class, element) بتحدد مين يكسب","(ID, class, element) decides which rule wins"],
 ["border-box","الـ width شامل الـ padding والـ border","Width includes padding and border"],
 ["Main / cross axis","اتجاه الـ flex / العمودي عليه","The flex direction / perpendicular to it"],
 ["fr","جزء من المساحة الفاضية في Grid","A share of the free space in Grid"],
 ["Mobile-first","base للموبايل + min-width","Phone base + min-width queries"],
 ["Viewport meta","بيخلي الموبايل يستخدم عرضه الحقيقي","Makes phones use their real width"],
 ["Fall through","switch من غير break بيكمّل","A switch without break carries on"],
 ["Boundary test","اختبار القيمة على الحد واللي قبلها (90 و 89)","Testing the edge value and just below (90, 89)"],
 ["Script injection (XSS)","كود خبيث داخل عن طريق innerHTML","Malicious code entering via innerHTML"]
],

tables:[
 {title:{ar:"أرقام لازم تحفظها",en:"Numbers to remember"},head:{ar:["الحاجة","الرقم"],en:["Item","Value"]},en:[0],
  rows:[["Internet",{ar:"أواخر الستينات، TCP/IP",en:"Late 1960s, TCP/IP"}],["Web",{ar:"1989–1991، HTTP",en:"1989–1991, HTTP"}],["HTTPS port","443"],["alt text",{ar:"حوالي 125 حرف أو أقل",en:"About 125 characters or fewer"}],["Fake mobile width",{ar:"حوالي 980px من غير viewport",en:"About 980px without viewport"}],["p / .intro / #main","0-0-1 / 0-1-0 / 1-0-0"],["300 + 2×20 + 2×5","350px (content-box)"]]},
 {title:{ar:"عدد الأسئلة في البنك",en:"Questions in the bank"},head:{ar:["الجزء","العدد"],en:["Section","Count"]},en:[0],
  rows:[["Week 1","8"],["Week 2","10"],["Week 3","10"],["Week 4","14"],["Week 5","13"],[{ar:"Extra code reading (E9 في جزء 6)",en:"Extra code reading (E9 in part 6)"},"5"]]}
]
};
