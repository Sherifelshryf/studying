/* Web & Network Programming (CSC3101) · Week 6 · HTTP, AJAX & JSON
   Source: "Lecture 6/CSC3101_Week06_Lecture.pdf" (26 slides; slides 2-6 are form validation & timers) + "CSC3101_Week06_Worksheet.pdf". */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;
/* RUN: the code really runs in a sandboxed frame. console.log / console.error and errors print inside it.
   fetch() is replaced by a small fake server (no network needed), so every demo gives the same answer:
   .../users → 200 list, /api/empty → 200 [], /api/messages (POST) → 201, /api/broken → 500,
   any URL containing "offline" → network failure, anything else → 404. */
const FAKE=`(function(){var DB={users:[{id:1,name:"Ada"},{id:2,name:"Sam"}]};
function route(m,u,o){if(/offline/.test(u))return null;if(/broken/.test(u))return [500,"Internal Server Error",{error:"boom"}];
if(/empty/.test(u))return [200,"OK",[]];if(/users\\/?$/.test(u)&&m==="GET")return [200,"OK",DB.users];
if(/\\/api\\/messages$/.test(u)&&m==="POST"){var b={};try{b=JSON.parse(o.body)}catch(e){}return [201,"Created",{id:42,status:"received",echo:b}]}
return [404,"Not Found",{error:"Not Found"}]}
window.fetch=function(u,o){o=o||{};var m=(o.method||"GET").toUpperCase();u=String(u);
return new Promise(function(res,rej){setTimeout(function(){var r=route(m,u,o);
if(!r){window.__srv(m+" "+u+" → no connection");return rej(new TypeError("Failed to fetch"))}
window.__srv(m+" "+u+" → "+r[0]+" "+r[1]);
res(new Response(JSON.stringify(r[2]),{status:r[0],statusText:r[1],headers:{"Content-Type":"application/json"}}))},500)})}})();`;
const RUN_HEAD=`<body style="font:14px/1.5 ui-monospace,Consolas,monospace;margin:8px;color:#111;background:#fff">`+
 `<style>#log div{white-space:pre-wrap}button,input{font:14px system-ui;margin:2px}label{font-family:system-ui}`+
 `.error{color:#b00000;font:13px system-ui}input.invalid{border:2px solid #d33}#sent{color:#0a7a3a;font-family:system-ui;font-weight:700}#status{font-family:system-ui}</style>`+
 `<script>(function(){function f(v){if(v&&v.nodeType===1)return "<"+v.tagName.toLowerCase()+(v.id?' id="'+v.id+'"':"")+">";`+
 `if(v instanceof Error)return v.name+": "+v.message;if(typeof Promise!=="undefined"&&v instanceof Promise)return "Promise {<pending>}";`+
 `return typeof v==="string"?v:(v&&typeof v==="object")?JSON.stringify(v):String(v)}`+
 `function add(t,c){var l=document.getElementById("log");if(!l){l=document.createElement("div");l.id="log";document.body.appendChild(l)}`+
 `var d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;l.appendChild(d)}`+
 `window.__srv=function(t){add("[server] "+t,"#777")};`+
 `console.log=function(){add([].map.call(arguments,f).join(" "))};console.error=function(){add([].map.call(arguments,f).join(" "),"#c00000")};`+
 `window.onerror=function(m){add(String(m),"#c00000");return true};window.onunhandledrejection=function(e){add("Uncaught (in promise) "+f(e.reason),"#c00000")}})();`+FAKE+`<\/script>`;
const RUN=(code,h,label,html="",forms=false)=>`<figure class="fig"><iframe title="${label}" sandbox="allow-scripts${forms?" allow-forms":""}" loading="lazy" srcdoc="${escH(RUN_HEAD+html+"<div id=\"log\"></div><script>"+code+"<\/script></body>").replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;

/* ---------- code from the slides ---------- */
const C_INTERCEPT=`const form =
document.querySelector("#contactForm");
form.noValidate = true;

form.addEventListener("submit",
  function (event) {
    event.preventDefault();
    const name =
document.querySelector("#name").value;
    console.log("Name entered:", name);
  });`;
const H_INTERCEPT=`<form id="contactForm"><label>Name <input id="name" required placeholder="required"></label> <button>Send</button></form>`;
const C_VALID=`function isValidName(value) {
  return value.trim().length >= 2;
}

function isValidEmail(value) {
  return value.includes("@") &&
value.length > 5;
}`;
const C_VALID_RUN=C_VALID+`

console.log(isValidName("  A "), isValidName("Ada"));
console.log(isValidEmail("a@b"), isValidEmail("ada@ecu.edu"));`;
const C_SHOWERR=`const emailError =
document.querySelector("#emailError");

if (!isValidEmail(emailInput.value)) {
  emailError.textContent =
    "Please enter a valid email.";
} else {
  emailError.textContent = "";
}`;
const H_FORM=`<form id="contactForm">
<label>Name <input id="name"></label> <span class="error" id="nameError"></span><br>
<label>Email <input id="email" type="email" required></label> <span class="error" id="emailError"></span><br>
<button>Send</button> <span id="sent"></span></form>`;
const C_FORM=`function isValidName(value) { return value.trim().length >= 2; }
function isValidEmail(value) { return value.includes("@") && value.length > 5; }

const form = document.querySelector("#contactForm");
form.noValidate = true;                       // our messages, not the browser's
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");

function validate() {
  const problems = [];                        // collect every problem, don't stop at the first
  if (!isValidName(nameInput.value)) {
    nameError.textContent = "Name needs at least 2 letters.";
    problems.push("name");
  } else {
    nameError.textContent = "";
  }
  if (!isValidEmail(emailInput.value)) {
    emailError.textContent = "Please enter a valid email.";
    problems.push("email");
  } else {
    emailError.textContent = "";
  }
  nameInput.classList.toggle("invalid", problems.includes("name"));
  emailInput.classList.toggle("invalid", problems.includes("email"));
  return problems;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const problems = validate();
  if (problems.length === 0) {                // success only if every check passed
    document.querySelector("#sent").textContent = "Message sent!";
    setTimeout(() => {
      document.querySelector("#sent").textContent = "";
    }, 2000);
    console.log("All checks passed");
  } else {
    console.log("Problems:", problems.join(", "));
  }
});`;
const C_TIMERS=`setTimeout(() => {
  console.log("3 seconds have passed");
}, 3000);

const id = setInterval(
  () => console.log("tick"),
1000);
// later: clearInterval(id);`;
const H_TIMERS=`<button id="stop">clearInterval(id)</button>`;
const C_TIMERS_RUN=C_TIMERS+`

document.querySelector("#stop").addEventListener("click", () => {
  clearInterval(id);
  console.log("stopped");
});
setTimeout(() => clearInterval(id), 6500);   // stop by itself after a few ticks`;
const C_REQ=`POST /api/messages HTTP/1.1
Host: api.example.com
Content-Type: application/json
Accept: application/json

{"name": "Ada", "message":
"Hello!"}`;
const C_RES=`HTTP/1.1 200 OK
Content-Type: application/json

{"id": 42, "status": "received"}`;
const C_JSON=`{
  "name": "Ada Lovelace",
  "age": 28,
  "isStudent": true,
  "skills": ["HTML", "CSS",
"JavaScript"],
  "address": { "city": "Cairo" }
}`;
const C_PARSE=`const jsonText =
  '{"name": "Ada", "age": 28}';
const obj = JSON.parse(jsonText);
console.log(obj.name);
// "Ada" - now a real object

const backToText =
JSON.stringify(obj);
console.log(backToText);
// '{"name":"Ada","age":28}'`;
const C_PARSE_RUN=C_PARSE+`

console.log(typeof jsonText, typeof obj, typeof backToText);
console.log(jsonText.name);   // a string has no .name`;
const C_XML=`<user>
  <name>Ada</name>
  <age>28</age>
  <isStudent>true</isStudent>
</user>`;
const C_XMLJSON=`{
  "name": "Ada",
  "age": 28,
  "isStudent": true
}`;
const C_ORDER=`console.log("1. before fetch");
const p = fetch("https://api.example.com/users");
console.log("2. fetch returned:", p);
p.then(response => console.log("4. response arrived, status", response.status));
console.log("3. the page keeps going");`;
const C_THEN=`fetch("https://api.example.com/users")
  .then(response => response.json())
  .then(data => console.log(data));`;
const C_THEN2=`fetch("https://api.example.com/users")
  .then(response => console.log(response.status, response.ok, typeof response.json));`;
const C_AWAIT=`async function getUsers() {
  const response = await fetch(URL);
  const data = await response.json();
  console.log(data);
}

getUsers();`;
const C_AWAIT_RUN=`const URL = "https://api.example.com/users";
`+C_AWAIT;
const C_ALL=`async function oneByOne() {
  const t = Date.now();
  const users = await (await fetch("/api/users")).json();
  const posts = await fetch("/api/posts");          // waits for users first
  console.log("one by one:", Math.round((Date.now() - t) / 100) * 100, "ms");
}

async function together() {
  const t = Date.now();
  const [users, posts] = await Promise.all([
    fetch("/api/users"),
    fetch("/api/posts")
  ]);                                              // both start at once
  console.log("Promise.all:", Math.round((Date.now() - t) / 100) * 100, "ms");
}

oneByOne().then(together);`;
const C_ERR=`async function getUsers() {
  try {
    const response = await fetch(URL);
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Failed:",
error.message);
  }
}`;
const H_ERR=`<button id="b1">200 (users)</button><button id="b2">404 (wrong path)</button><button id="b3">network down</button>`;
const C_ERR_RUN=`let URL;
`+C_ERR+`

document.querySelector("#b1").onclick = () => { URL = "https://api.example.com/users"; getUsers(); };
document.querySelector("#b2").onclick = () => { URL = "https://api.example.com/userz"; getUsers(); };
document.querySelector("#b3").onclick = () => { URL = "https://offline.example.com/users"; getUsers(); };`;
const C_NAIVE=`async function naive() {
  const response = await fetch("https://api.example.com/userz");  // a 404
  console.log("no error thrown! ok =", response.ok, "status =", response.status);
  const data = await response.json();
  console.log("data:", data);
}
naive();`;
const C_SAFE=`async function loadUsers() {
  showLoading(true);
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
    }
    const users = await response.json();
    renderUsers(users);
  } catch (error) {
    showError("Could not load users.");
  } finally {
    showLoading(false);
  }
}`;
const H_SAFE=`<button id="u">users</button><button id="e">empty</button><button id="x">server error</button><div id="status">Press a button.</div><ul id="list" style="font-family:system-ui;margin:4px 0"></ul>`;
const C_SAFE_RUN=`let API_URL;
const statusEl = document.querySelector("#status");
const list = document.querySelector("#list");
function showLoading(on) { if (on) { statusEl.textContent = "Loading users..."; list.textContent = ""; } }
function showError(msg) { statusEl.textContent = "Error: " + msg; }
function renderUsers(users) {
  if (users.length === 0) { statusEl.textContent = "No users yet."; return; }   // empty state
  statusEl.textContent = "Loaded " + users.length + " users.";
  for (const u of users) {
    const li = document.createElement("li");
    li.textContent = u.name;
    list.appendChild(li);
  }
}
`+C_SAFE.replace('showError("Could not load users.");','console.error("technical:", error.message);   // for developers\n    showError("Could not load users.");             // for users')+`

document.querySelector("#u").onclick = () => { API_URL = "https://api.example.com/users"; loadUsers(); };
document.querySelector("#e").onclick = () => { API_URL = "https://api.example.com/api/empty"; loadUsers(); };
document.querySelector("#x").onclick = () => { API_URL = "https://api.example.com/api/broken"; loadUsers(); };`;
const C_POST=`async function sendMessage(name, message) {
  const response = await fetch("/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, message })
  });
  if (!response.ok) {
    throw new Error(\`HTTP \${response.status}\`);
  }
  return response.json();
  // e.g. { id: 42, status: "received" }
}`;
const C_POST_RUN=C_POST+`

sendMessage("Ada", "Hello!").then(result => console.log(result));`;

/* ---------- figures ---------- */
const SVG_CYCLE=`<svg viewBox="0 0 520 170" width="100%" role="img" aria-label="Browser and server exchanging request and response">
<g font-family="system-ui" font-size="13">
<rect x="6" y="10" width="110" height="110" rx="10" fill="#2a7a78"/><text x="61" y="70" fill="#fff" text-anchor="middle" font-weight="700" font-size="15">Browser</text>
<rect x="404" y="10" width="110" height="110" rx="10" fill="#222"/><text x="459" y="70" fill="#fff" text-anchor="middle" font-weight="700" font-size="15">Server</text>
<text x="260" y="26" text-anchor="middle" fill="#2a7a78" font-weight="700">REQUEST</text>
<text x="260" y="44" text-anchor="middle" fill="currentColor">method + path + headers + body</text>
<path d="M126 56 H 394" stroke="#2a7a78" stroke-width="3" marker-end="url(#a6g)"/>
<path d="M394 86 H 126" stroke="#c00000" stroke-width="3" marker-end="url(#a6r)"/>
<text x="260" y="106" text-anchor="middle" fill="#c00000" font-weight="700">RESPONSE</text>
<text x="260" y="124" text-anchor="middle" fill="currentColor">status + headers + body</text>
<rect x="6" y="136" width="508" height="28" rx="6" fill="var(--accent-soft)" stroke="currentColor"/>
<text x="260" y="155" text-anchor="middle" fill="currentColor">Fetch, Express and DevTools all speak this same protocol.</text>
</g>
<defs><marker id="a6g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#2a7a78"/></marker>
<marker id="a6r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#c00000"/></marker></defs>
</svg>`;
const SVG_PROMISE=`<svg viewBox="0 0 420 190" width="100%" style="max-width:460px" role="img" aria-label="Promise states">
<g font-family="system-ui" font-size="13">
<rect x="10" y="6" width="400" height="44" rx="8" fill="#5b6770"/><text x="210" y="26" fill="#fff" text-anchor="middle" font-weight="700">pending</text><text x="210" y="42" fill="#fff" text-anchor="middle" font-size="11">still waiting</text>
<path d="M110 52 v22" stroke="currentColor" stroke-width="2" marker-end="url(#a6p)"/><path d="M310 52 v22" stroke="currentColor" stroke-width="2" marker-end="url(#a6p)"/>
<text x="124" y="68" fill="currentColor" font-size="11">success</text><text x="324" y="68" fill="currentColor" font-size="11">failure</text>
<rect x="10" y="78" width="195" height="44" rx="8" fill="#2a7a78"/><text x="107" y="98" fill="#fff" text-anchor="middle" font-weight="700">fulfilled</text><text x="107" y="114" fill="#fff" text-anchor="middle" font-size="11">has a value</text>
<rect x="215" y="78" width="195" height="44" rx="8" fill="#c00000"/><text x="312" y="98" fill="#fff" text-anchor="middle" font-weight="700">rejected</text><text x="312" y="114" fill="#fff" text-anchor="middle" font-size="11">has an error</text>
<text x="107" y="140" fill="currentColor" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12">.then() / await</text>
<text x="312" y="140" fill="currentColor" text-anchor="middle" font-family="ui-monospace,monospace" font-size="12">.catch() / catch</text>
<rect x="10" y="150" width="400" height="34" rx="6" fill="var(--accent-soft)" stroke="currentColor"/>
<text x="210" y="172" fill="currentColor" text-anchor="middle"><tspan font-weight="700">Like a food-court buzzer:</tspan> you get the buzzer now, the food later.</text>
</g>
<defs><marker id="a6p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="currentColor"/></marker></defs>
</svg>`;
const T_FAMILIES=`<table><tr><th>Family</th><th>Slide's bar</th><th>Meaning</th></tr>
<tr><td dir="auto"><strong>1xx</strong> Informational</td><td dir="auto">got it, still working</td><td dir="auto">rarely seen directly in application code: the request was received, processing continues</td></tr>
<tr><td dir="auto"><strong>2xx</strong> Success</td><td dir="auto">request accepted (200 OK)</td><td dir="auto">the request was received, understood, and accepted: 200 OK is the most common</td></tr>
<tr><td dir="auto"><strong>3xx</strong> Redirection</td><td dir="auto">look somewhere else</td><td dir="auto">further action is needed to complete the request, e.g. the resource moved</td></tr>
<tr><td dir="auto"><strong>4xx</strong> Client Error</td><td dir="auto"><strong>your</strong> request is wrong</td><td dir="auto">something is wrong with the request itself: you, the client, made a mistake</td></tr>
<tr><td dir="auto"><strong>5xx</strong> Server Error</td><td dir="auto"><strong>their</strong> side broke</td><td dir="auto">the server failed to fulfill a valid request: something broke on their end</td></tr></table>`;
const T_CODES=`<table><tr><th>Code</th><th>Meaning</th></tr>
<tr><td dir="auto">200 OK</td><td dir="auto">Request succeeded</td></tr>
<tr><td dir="auto">201 Created</td><td dir="auto">A new resource was successfully created</td></tr>
<tr><td dir="auto">301 / 302</td><td dir="auto">Permanent / temporary redirect</td></tr>
<tr><td dir="auto">400 Bad Request</td><td dir="auto">The request was malformed or invalid</td></tr>
<tr><td dir="auto">401 Unauthorized</td><td dir="auto">Authentication is required or has failed</td></tr>
<tr><td dir="auto">403 Forbidden</td><td dir="auto">Authenticated, but not allowed to access this</td></tr>
<tr><td dir="auto">404 Not Found</td><td dir="auto">The requested resource doesn't exist</td></tr>
<tr><td dir="auto">500 Internal Server Error</td><td dir="auto">The server encountered an unexpected error</td></tr></table>`;
const T_METHODS=`<table><tr><th>Method</th><th>Typical Use</th></tr>
<tr><td dir="auto">GET</td><td dir="auto">Retrieve data, no side effects</td></tr>
<tr><td dir="auto">POST</td><td dir="auto">Create a new resource / submit data</td></tr>
<tr><td dir="auto">PUT</td><td dir="auto">Replace an existing resource entirely</td></tr>
<tr><td dir="auto">PATCH</td><td dir="auto">Partially update an existing resource</td></tr>
<tr><td dir="auto">DELETE</td><td dir="auto">Remove a resource</td></tr></table>`;
const T_AJAX=`<table><tr><th>Classic page load</th><th>AJAX</th></tr>
<tr><td dir="auto">Click a link</td><td dir="auto">Event fires</td></tr>
<tr><td dir="auto"><strong>Whole page</strong> reloads</td><td dir="auto">fetch() runs in the <strong>background</strong></td></tr>
<tr><td dir="auto">Scroll position lost</td><td dir="auto">Only one part updates</td></tr>
<tr><td dir="auto">User waits</td><td dir="auto">Page stays usable</td></tr></table>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"اعتراض الـ Submit: preventDefault و noValidate",
 idea:"اربط submit listener على الـ &lt;form&gt; واندَه <code>event.preventDefault()</code> في أول سطر، فالصفحة متعملش reload وتقدر تشيك الخانات بنفسك. اقرا القيم بـ <code>element.value</code>. وفحوصات الـ HTML5 (required و pattern) بتشتغل الأول وممكن توقف الحدث، فحط <code>form.noValidate = true</code> عشان رسايلك انت هي اللي تظهر.",
 body:`<p>أول جزء في المحاضرة (Form Validation &amp; Timers) هو "Going beyond HTML5's built-in checks": بدل ما نعتمد على required بتاع الـ browser، نكتب الـ validation بنفسنا.</p>
 <ul><li>اربط listener على الـ <code>"submit"</code> بتاع الـ <code>&lt;form&gt;</code> واندَه <code>event.preventDefault()</code> <strong>كأول سطر</strong>.</li>
 <li>ده بيوقّف الـ reload، فتقدر تشيك الخانات بنفسك قبل ما تقرر تبعت "بجد" ولا لأ.</li>
 <li>اقرا قيم الخانات بـ <code>element.value</code> (inputs و textareas و selects).</li>
 <li>الفحوصات الأصلية (<code>required</code> و <code>pattern</code>) بتشتغل الأول وممكن تمنع الحدث نفسه: حط <code>form.noValidate = true</code> عشان الكود بتاعك هو اللي يعرض رسايله.</li></ul>
 ${PRE(C_INTERCEPT)}
 ${RUN(C_INTERCEPT,110,"intercept submit demo",H_INTERCEPT,true)}<figcaption>الخانة عليها required، بس بسبب noValidate الـ submit بيوصل للكود حتى لو فاضية. اكتب اسم ودوس Send.</figcaption></figure>
 <p><strong>ليه noValidate؟</strong> من غيرها، لو الخانة required وفاضية، الـ browser بيطلّع الـ bubble بتاعته ومش بيبعت submit event خالص، فالكود بتاعك عمره ما يشتغل.</p>`,
 example:"زي موظف الاستقبال في السفارة: بيمسك الملف (preventDefault) قبل ما يدخل جوه، يراجع كل ورقة، ولو ناقص حاجة يقولك بالظبط إيه. noValidate يعني \"أنا اللي هراجع، مش الماكينة اللي على الباب\".",
 mistake:"إنك تحط preventDefault في آخر الـ handler. لو أي سطر قبله عمل error، الـ handler بيقف والفورم بيتبعت والصفحة بتعمل reload. السلايد بيقول: as the first line.",
 linkback:"Week 5 (جزء 17): preventDefault و event.target. هنا بنكمّل: value و noValidate.",
 q:{text:"خانة عليها <code>required</code> وفاضية، والـ form من غير noValidate. المستخدم داس Send. هيحصل إيه؟",opts:["الـ submit handler بتاعك هيشتغل ويعرض رسالتك","الـ browser هيمنع الـ submit بالـ check بتاعه، والـ handler مش هيشتغل","الصفحة هتعمل reload","error في الـ console"],correct:1,why:"Native required/pattern checks run first and can block the event. noValidate = true بيخلي الكود بتاعك يتحكم."}},

{id:"p2",title:"كتابة Validation Logic بنفسك",
 idea:"نفس مهارات Week 5: if/else، و string methods زي <code>.length</code> و <code>.includes()</code>، و functions بترجّع true أو false. شيك كل خانة واجمع قايمة بكل المشاكل بدل ما تقف عند أول واحدة، وما تكمّلش لسلوك الـ success إلا لو كل الفحوصات عدّت.",
 body:`<ul><li>استخدم نفس مهارات النص الأول بالظبط: <strong>if/else conditions</strong>، و string methods زي <code>.length</code> و <code>.includes()</code>، و functions بترجّع <strong>true/false</strong>.</li>
 <li>شيك كل خانة، و<strong>اجمع قايمة بالمشاكل</strong> بدل ما تقف عند أول واحدة: أريح للمستخدم لأنه بيشوف كل حاجة مرة واحدة.</li>
 <li>كمّل لسلوك الـ <strong>'success'</strong> بس لو كل الفحوصات عدّت.</li>
 <li>هنبني الـ validation function دي خطوة خطوة في الـ lab، خانة خانة.</li></ul>
 ${PRE(C_VALID)}
 ${RUN(C_VALID_RUN,50,"validation functions output")}<figcaption>(سطرين الاختبار مننا.) "  A " بعد trim حرف واحد بس فـ false؛ و "a@b" فيها @ بس طولها 3 فـ false.</figcaption></figure>
 <table><tr><th>الجزء</th><th>بيعمل إيه</th></tr>
 <tr><td><code>value.trim()</code></td><td>بيشيل المسافات من الأول والآخر، فاسم كله مسافات ميعدّيش</td></tr>
 <tr><td><code>.length &gt;= 2</code></td><td>حرفين على الأقل</td></tr>
 <tr><td><code>.includes("@")</code></td><td>true لو النص فيه @</td></tr>
 <tr><td><code>&amp;&amp; value.length &gt; 5</code></td><td>والطول أكتر من 5 كمان</td></tr></table>
 <p>لاحظ إن الـ functions بترجّع القيمة (return) ومش بتطبعها: ده بالظبط درس Week 5 (جزء 11).</p>`,
 example:"زي المصحح اللي بيرجّعلك الورقة بكل الأخطاء متعلّم عليها مرة واحدة، مش كل مرة غلطة واحدة وتروح تيجي. المستخدم بيصلّح كله في لفة واحدة.",
 mistake:"إنك تعمل return أول ما تلاقي أول خانة غلط. المستخدم يصلّح الاسم، يدوس Send، يلاقي الإيميل غلط، يصلّح، يلاقي رسالة تالتة. السلايد بيقول اجمع قايمة بالمشاكل.",
 linkback:"Week 5: if/else (جزء 8) و return (جزء 11) و &amp;&amp; (جزء 7). نفس الأدوات بالظبط.",
 q:{text:"<code>isValidName(\"   \")</code> بترجّع إيه؟",opts:["true، لأن الطول 3","false، لأن trim بيشيل المسافات فالطول 0","error","undefined"],correct:1,why:"value.trim() بيشيل المسافات، فالطول 0 وده أقل من 2."}},

{id:"p3",title:"عرض الـ Errors بشكل ديناميكي",
 idea:"لكل خانة element صغير جاهز في الـ HTML (زي &lt;span class=\"error\"&gt;) يشيل رسالتها. حط فيه textContent برسالة محددة ومفيدة لما الـ validation يفشل، وفضّيه (\"\") لما الخانة تبقى صح. واستخدم <code>classList.add</code>/remove عشان تظهر وتخفي والشكل يفضل في CSS. النمط ده (HTML placeholder، JS يملاه، CSS يستايله) بيتكرر في كل شغل الـ front-end.",
 body:`<ul><li>لكل خانة element صغير مخصوص (e.g., a <code>&lt;span class="error"&gt;</code>) جاهز في الـ HTML يشيل رسالة الخطأ بتاعتها.</li>
 <li>حط فيه <code>textContent</code> برسالة محددة ومفيدة لما الـ validation يفشل، وامسحها (empty string) لما الخانة تبقى valid.</li>
 <li>استخدم <code>classList.add/remove("visible")</code> (أو حاجة شبهها) عشان تظهر وتخفي الرسالة، والـ visual styling يفضل في CSS.</li>
 <li>النمط ده بالظبط (HTML placeholder، و JS بيملاه، و CSS بيستايله) بيتكرر في كل الـ front-end development الحقيقي.</li></ul>
 ${PRE(C_SHOWERR)}
 <h3>الفورم كامل شغال (demo مننا من كود السلايدات)</h3>
 <p>جرّب: دوس Send وهي فاضية، وبعدين اكتب اسم وإيميل صح.</p>
 ${RUN(C_FORM,200,"live validation demo",H_FORM,true)}<figcaption>كل المشاكل بتظهر مرة واحدة، والرسالة بتختفي لما الخانة تتصلّح، و "Message sent!" بتختفي بعد ثانيتين (setTimeout، الجزء الجاي).</figcaption></figure>
 ${PRE(C_FORM)}`,
 example:"زي لوحة الأعطال في العربية: كل لمبة مكانها محجوز (placeholder)، بتنوّر لما فيه مشكلة محددة (زيت، بنزين)، وبتطفي لما تتصلّح. مش رسالة عامة \"فيه حاجة غلط\".",
 mistake:"إنك تنسى تمسح الرسالة لما الخانة تتصلّح، فتفضل \"Please enter a valid email.\" ظاهرة جنب إيميل صح. لازم الفرع else يحط textContent = \"\".",
 linkback:"textContent (Week 5 جزء 14) عشان الرسالة نص آمن، و classList (جزء 15) للإظهار والإخفاء.",
 q:{text:"المستخدم صلّح الإيميل وبقى صح. الكود المفروض يعمل إيه في <code>emailError</code>؟",opts:["يسيبه زي ما هو","emailError.textContent = \"\"","emailError.innerHTML = \"OK\"","يمسح الـ span من الصفحة"],correct:1,why:"clear it (set to an empty string) when the field becomes valid."}},

{id:"p4",title:"الـ Timers: setTimeout و setInterval",
 idea:"<code>setTimeout(function, ms)</code> بيشغّل function مرة واحدة بعد تأخير بالـ milliseconds. <code>setInterval(function, ms)</code> بيشغّلها كل ms لحد ما توقفها. <code>clearInterval(intervalId)</code> بيوقف الـ interval، فاحتفظ دايماً بالـ ID اللي بيرجّعه.",
 body:`<ul><li><code>setTimeout(function, ms)</code> بيشغّل function <strong>مرة واحدة</strong> بعد delay بالـ milliseconds.</li>
 <li><code>setInterval(function, ms)</code> بيشغّل function <strong>بشكل متكرر</strong> كل ms، لحد ما يتوقف.</li>
 <li><code>clearInterval(intervalId)</code> بيوقف interval شغال: احتفظ دايماً بـ reference للـ ID اللي بيرجّعه عشان تقدر تلغيه بعدين.</li>
 <li>هنستخدم setTimeout النهارده عشان نعرض تأكيد 'Message sent!' شوية وبعدين يختفي.</li></ul>
 ${PRE(C_TIMERS)}
 ${RUN(C_TIMERS_RUN,235,"timers demo",H_TIMERS)}<figcaption>tick كل ثانية، وبعد 3 ثواني رسالة الـ setTimeout مرة واحدة. دوس الزرار عشان clearInterval. (الإيقاف التلقائي بعد شوية مضاف مننا.)</figcaption></figure>
 <table><tr><th></th><th>setTimeout</th><th>setInterval</th></tr>
 <tr><td>كام مرة</td><td>مرة واحدة</td><td>كل ms لحد ما توقفه</td></tr>
 <tr><td>الوحدة</td><td>milliseconds (3000 = 3 ثواني)</td><td>milliseconds</td></tr>
 <tr><td>الإيقاف</td><td>clearTimeout(id) (شرح إضافي)</td><td>clearInterval(id)</td></tr></table>`,
 example:"setTimeout زي المنبّه: يرن مرة الساعة 7 وخلاص. setInterval زي تكييف الأوضة بيشتغل كل شوية لحد ما تطفيه بالريموت. والـ ID هو الريموت: لو رميته مش هتعرف تطفيه.",
 mistake:"افتكار إن 3000 يعني 3000 ثانية. الوحدة milliseconds، فـ 3000 = 3 ثواني. وكمان setInterval من غير ما تحفظ الـ ID مينفعش توقفه.",
 linkback:"الـ arrow functions (Week 5 جزء 10) هي اللي بتتباصى لـ setTimeout هنا: () =&gt; { ... }.",
 q:{text:"عايز تحدّث ساعة على الصفحة كل ثانية وتوقفها لما المستخدم يدوس Stop. تستخدم:",opts:["setTimeout(update, 1)","setInterval(update, 1000) وتحفظ الـ ID عشان clearInterval","setInterval(update, 1) من غير ID","setTimeout(update, 1000) بس"],correct:1,why:"setInterval بيكرر كل 1000 ms، و clearInterval(id) محتاج الـ ID اللي رجع."}},

{id:"p5",title:"دورة الـ Request/Response تاني",
 idea:"من Week 1: الـ browser بيبعت HTTP request والسيرفر بيرجّع HTTP response. النهارده بنفتح كل واحد ونشوف جواه إيه. وده أساس الـ \"network programming\" في اسم المادة: كل fetch وكل Express route بعد كده بيتكلموا نفس الـ protocol.",
 body:`<ul><li>من Week 1: الـ browser بيبعت HTTP request، والسيرفر بيرجّع HTTP response. النهارده أخيراً بنفتح كل واحد ونشوف جواه إيه بالظبط.</li>
 <li>ده كمان أساس <strong>'network programming'</strong> في اسم المادة: كل حاجة من هنا لحد Week 11 مبنية عليه مباشرة.</li>
 <li>كل Fetch call هتكتبها النهارده، وكل Express route هتكتبها في Weeks 7-8، بيتكلموا نفس الـ protocol ده بالظبط.</li>
 <li>افتح الـ <strong>Network tab</strong> في DevTools ودوّر على request واحد.</li></ul>
 <figure class="fig">${SVG_CYCLE}<figcaption>رسمة السلايد: الـ request فيه method و path و headers و body، والـ response فيه status و headers و body.</figcaption></figure>`,
 example:"زي الطلب في مطعم: الأوردر (request) فيه إيه عايز (method و path) وملاحظات (headers) وتفاصيل (body). والرد (response) فيه \"تمام جاي\" أو \"خلص\" (status) وإيه اللي جالك (body).",
 mistake:"افتكار إن HTTP حاجة بتاعة الـ browser بس. السلايد بيقول Fetch و Express و DevTools كلهم بيتكلموا نفس الـ protocol: الـ frontend والـ backend على نفس اللغة.",
 linkback:"Week 1 (الـ request/response و 200 OK)، و Lab 4 (جزء 13) لما XMLHttpRequest كان بيبعت request ويستنى status 200.",
 q:{text:"في الرسمة، الـ response بيتكون من:",opts:["method + path + headers + body","status + headers + body","HTML بس","URL + cookies"],correct:1,why:"RESPONSE: status + headers + body. الـ method و path في الـ request."}},

{id:"p6",title:"تشريح الـ Request والـ Response",
 idea:"الـ request: request line (method و path و protocol version)، و headers (Host و User-Agent و Accept و Content-Type لـ POST/PUT)، و body اختياري (موجود في POST/PUT/PATCH، وغالباً مش موجود في GET). الـ response: status line (version و status code و reason phrase)، و headers (زي Content-Type)، و body (HTML أو JSON أو صورة أو مفيش).",
 body:`<h3>Anatomy of an HTTP Request</h3>
 <table><tr><th>الجزء</th><th>فيه إيه</th></tr>
 <tr><td><strong>A request line</strong></td><td>الـ HTTP method، والـ path المطلوب، والـ protocol version</td></tr>
 <tr><td><strong>Headers</strong></td><td>metadata زي Host و User-Agent و Accept، و (لـ POST/PUT) <code>Content-Type</code> اللي بيوصف شكل الـ body</td></tr>
 <tr><td><strong>An optional body</strong></td><td>داتا رايحة للسيرفر: موجود في POST/PUT/PATCH، وغالباً مش موجود في GET</td></tr></table>
 ${PRE(C_REQ)}
 <p>السطر الأول: method = <code>POST</code>، path = <code>/api/messages</code>، version = <code>HTTP/1.1</code>. بعده headers، وبعد سطر فاضي الـ body بالـ JSON.</p>
 <h3>Anatomy of an HTTP Response</h3>
 <table><tr><th>الجزء</th><th>فيه إيه</th></tr>
 <tr><td><strong>A status line</strong></td><td>الـ protocol version، و status code رقم، و reason phrase قصيرة يقراها الإنسان</td></tr>
 <tr><td><strong>Headers</strong></td><td>metadata عن الـ response، زي <code>Content-Type</code> اللي بيقول للـ client يفهم الـ body إزاي</td></tr>
 <tr><td><strong>A body</strong></td><td>المحتوى نفسه: HTML أو JSON أو صورة، أو مفيش خالص في بعض الـ responses</td></tr></table>
 ${PRE(C_RES)}
 <p>الـ structure ده هيظهر بالظبط في الـ Network tab لما نعمل fetch calls.</p>
 <h3>أنهي جزء؟</h3>
 <div class="drill" data-drill="anat"></div>`,
 example:"الـ request زي ظرف جواب: على الظرف من برّه العنوان ونوع الخدمة (request line و headers زي Host)، وجوه الظرف الجواب نفسه (body). وجواب الاستعلام (GET) غالباً ظرف فاضي من جوه.",
 mistake:"افتكار إن كل request ليه body. الـ GET غالباً من غير body؛ البيانات بتبقى في الـ path. والـ body بيكون في POST/PUT/PATCH. وكمان Content-Type مش زينة: بيقول للطرف التاني يقرا الـ body إزاي.",
 linkback:"Week 1 قدّمت الفكرة نظرياً (\"we already saw this structure conceptually in Week 1\")؛ النهارده بنقرا كل جزء.",
 q:{text:"في <code>HTTP/1.1 404 Not Found</code>، \"Not Found\" اسمها:",opts:["status code","reason phrase","header","body"],correct:1,why:"status line = protocol version + numeric status code (404) + short human-readable reason phrase."}},

{id:"p7",title:"الـ HTTP Methods",
 idea:"GET يجيب داتا من غير side effects، POST ينشئ resource جديد أو يبعت داتا، PUT يستبدل resource موجود بالكامل، PATCH يعدّل جزء من resource، DELETE يمسح resource.",
 body:`${T_METHODS}
 <p>الفرق المهم في الامتحان: <strong>PUT</strong> بيبدّل الـ resource كله (replace entirely)، و <strong>PATCH</strong> بيعدّل جزء منه بس (partially update). و GET "no side effects": مش المفروض يغيّر حاجة على السيرفر.</p>
 <h3>أنهي method؟</h3>
 <div class="drill" data-drill="meth"></div>`,
 example:"ملفك في شؤون الطلبة: GET = تطلب كشف درجاتك تبص عليه. POST = تقدّم طلب التحاق جديد. PUT = تسلّم استمارة بيانات جديدة كاملة مكان القديمة. PATCH = تغيّر رقم موبايلك بس. DELETE = تسحب ملفك.",
 mistake:"الخلط بين PUT و PATCH. لو عايز تغيّر الإيميل بس، PATCH. PUT معناه إنك بتبعت الـ resource كله من جديد ويحل محل القديم.",
 linkback:"الـ request line في الجزء اللي فات بيبدأ بالـ method ده (POST /api/messages).",
 q:{text:"عايز تجيب قايمة المنتجات تعرضها من غير ما تغيّر حاجة. الـ method:",opts:["POST","GET","PUT","PATCH"],correct:1,why:"GET: Retrieve data, no side effects."}},

{id:"p8",title:"الـ Status Codes: العائلات والأكواد المشهورة",
 idea:"اقرا أول رقم الأول: 1xx معلومة (لسه شغال)، 2xx نجاح (200 OK)، 3xx redirect (دوّر في حتة تانية)، 4xx غلط من الـ client (طلبك انت غلط)، 5xx غلط من السيرفر (عندهم حاجة باظت). وأشهر الأكواد: 200 و 201 و 301/302 و 400 و 401 و 403 و 404 و 500.",
 body:`<h3>HTTP Status Code Families</h3>
 ${T_FAMILIES}
 <p>السلايد بيختم: <strong>Read the first digit first.</strong></p>
 <h3>Status Codes You'll See Constantly</h3>
 ${T_CODES}
 <p><strong>401 مقابل 403</strong>: 401 = محتاج تسجّل دخول أو الدخول فشل (مين انت؟). 403 = عارفين انت مين (authenticated) بس مش مسموحلك (ممنوع).</p>
 <h3>أنهي code؟</h3>
 <div class="drill" data-drill="codes"></div>`,
 example:"باب شركة: 401 = الأمن بيقولك \"وريني الكارنيه\" (مش معروف انت مين). 403 = وريته الكارنيه، بس قالك \"الدور ده للمديرين بس\". 404 = المكتب اللي بتسأل عليه مش موجود أصلاً. 500 = الأسانسير باظ عندهم.",
 mistake:"افتكار إن 401 و 403 نفس الحاجة. 401 مشكلة authentication (مين انت؟)، و 403 authenticated بس مش مسموح. وكمان 4xx غلطتك انت (الـ client) و 5xx غلطة السيرفر.",
 linkback:"Lab 4 (جزء 13) ذكر 200 و 403 و 404 مع XMLHttpRequest. هنا الصورة كاملة بالعائلات.",
 q:{text:"API رجّعت 503. من غير ما تحفظ الكود، تعرف إيه؟",opts:["طلبك انت فيه غلط","المشكلة من ناحية السيرفر","نجح","redirect"],correct:1,why:"اقرا أول رقم: 5xx = Server Error، something broke on their end."}},

{id:"p9",title:"إيه هو الـ JSON؟",
 idea:"JSON (JavaScript Object Notation) format نصي خفيف لتمثيل داتا متركّبة. رغم الاسم، مستقل عن اللغة: تقريباً كل لغة بتقراه وتكتبه. الـ JSON الصح بيستخدم double quotes لكل الـ keys والـ string values، وبيدعم numbers و booleans و null و arrays و nested objects. وبقى الـ format المسيطر في الـ APIs.",
 body:`<ul><li>JSON (<strong>JavaScript Object Notation</strong>) is a <strong>lightweight, text-based format</strong> for representing structured data.</li>
 <li>رغم الاسم، JSON <strong>language-independent</strong>: تقريباً كل لغة برمجة بتقراه وتكتبه، مش JavaScript بس.</li>
 <li>الـ JSON الصح بيستخدم <strong>double quotes</strong> لكل الـ keys والـ string values، وبيدعم numbers و booleans و null و arrays و nested objects.</li>
 <li>JSON بقى الـ data format المسيطر للـ APIs في الصناعة كلها: هتستخدمه طول باقي الكورس.</li></ul>
 ${PRE(C_JSON)}
 <p>لاحظ في المثال: string (<code>"Ada Lovelace"</code>)، number (<code>28</code>)، boolean (<code>true</code>)، array (<code>skills</code>)، و nested object (<code>address</code>).</p>
 <h3>JSON صح ولا لأ؟</h3>
 <div class="drill" data-drill="json"></div>`,
 example:"JSON زي استمارة رسمية بقواعد صارمة: كل خانة اسمها بين علامتين \" \" لازم، ومفيش اختصارات. عشان كده أي برنامج في أي لغة يقدر يقراها من غير ما يتلخبط.",
 mistake:"كتابة JSON زي الـ JS object: {name: \"Ali\"} أو {'name': 'Ali'}. في JSON الـ key لازم بين double quotes: {\"name\": \"Ali\"}. والـ single quotes ممنوعة.",
 linkback:"Week 5 (جزء 6): \"JSON is text; a JavaScript object is a live value\". هنا بنشوف الـ text ده شكله إيه بالظبط.",
 q:{text:"أنهي واحد JSON صحيح؟",opts:["{ name: \"Ali\" }","{ \"name\": \"Ali\" }","{ 'name': 'Ali' }","( \"name\": \"Ali\" )"],correct:1,why:"Valid JSON uses double quotes for all keys and string values."}},

{id:"p10",title:"JSON مقابل JavaScript Objects: parse و stringify",
 idea:"JSON شكله زي الـ object literal تقريباً، بس هو text (string) مش قيمة حية. <code>JSON.parse(jsonString)</code> بيحوّل الـ string لـ object حقيقي تستخدمه، و <code>JSON.stringify(jsObject)</code> بيحوّل الـ object لـ JSON string جاهز يتبعت على الشبكة. كل fetch response وكل request body هيعدّوا على واحدة منهم.",
 body:`<ul><li>JSON شكله تقريباً زي الـ JavaScript object literal، بس هو <strong>text format (a string)</strong>، مش live JavaScript value.</li>
 <li><code>JSON.parse(jsonString)</code> بيحوّل string بصيغة JSON لـ JavaScript object حقيقي تقدر تستخدمه.</li>
 <li><code>JSON.stringify(jsObject)</code> بيحوّل JavaScript object لـ JSON string، جاهز يتبعت على الشبكة.</li>
 <li>كل Fetch response وكل request body هتبعته من هنا ورايح هيعدّي على واحدة من الاتنين دول.</li></ul>
 ${PRE(C_PARSE)}
 ${RUN(C_PARSE_RUN,120,"parse and stringify output")}<figcaption>(آخر سطرين مننا.) jsonText نوعه string فـ jsonText.name مش موجودة؛ بعد parse بقى object.</figcaption></figure>
 <table><tr><th></th><th><code>JSON.parse</code></th><th><code>JSON.stringify</code></th></tr>
 <tr><td>من</td><td>string</td><td>object</td></tr>
 <tr><td>لـ</td><td>object</td><td>string</td></tr>
 <tr><td>امتى</td><td>لما داتا توصل من السيرفر</td><td>قبل ما تبعت داتا للسيرفر</td></tr></table>
 <h3>parse ولا stringify؟</h3>
 <div class="drill" data-drill="ps"></div>`,
 example:"stringify زي إنك تفك الدولاب وتحطه في كرتونة عشان يتشحن (نص يتبعت). parse زي إنك تفتح الكرتونة وتركّبه تاني عشان تستخدمه (object حي).",
 mistake:"إنك تحاول تقرا jsonText.name على طول. jsonText مجرد string؛ لازم JSON.parse الأول. والعكس: تبعت object في الـ body من غير stringify.",
 linkback:"الـ request body في جزء 6 ({\"name\": \"Ada\", ...}) هو ناتج JSON.stringify.",
 q:{text:"وصلك من السيرفر النص <code>'{\"score\": 90}'</code> وعايز تقرا score كرقم. تعمل إيه؟",opts:["JSON.stringify(text).score","JSON.parse(text).score","text.score","text[\"score\"]"],correct:1,why:"JSON.parse converts a JSON-formatted string into a real, usable JavaScript object."}},

{id:"p11",title:"ليه JSON كسب ضد XML",
 idea:"XML كان المسيطر قبل JSON: طويل، مبني على tags، وهو الـ X في اسم AJAX. JSON أصغر بكتير (punctuation أقل ومفيش closing tags وأسهل في القراية)، وبيتحوّل مباشرة لـ objects و arrays في JavaScript من غير library، وتقريباً كل API حديثة بترجّع JSON.",
 body:`<ul><li>XML كان الـ API data format المسيطر قبل JSON: <strong>verbose</strong>، <strong>tag-based</strong>، وأصلاً هو الـ <strong>'X'</strong> في اسم AJAX.</li>
 <li>JSON أصغر بكتير: punctuation أقل، ومفيش closing tags، وأسهل على البني آدم يقراه بنظرة.</li>
 <li>JSON بيتحوّل مباشرة لـ data structures بتاعة JavaScript (objects و arrays)، ومش محتاج parsing library خاصة في الـ browser.</li>
 <li>تقريباً كل public API حديثة هتقابلها (ومنها اللي في الـ lab) بترجّع JSON افتراضياً.</li></ul>
 <p>السلايد بيحط نفس الداتا بالشكلين:</p>
 <table><tr><th>XML: closing tags everywhere</th><th>JSON: shorter, maps to JS objects</th></tr>
 <tr><td>${PRE(C_XML)}</td><td>${PRE(C_XMLJSON)}</td></tr></table>`,
 example:"XML زي جواب رسمي \"السيد الفاضل... الاسم: ... نهاية الاسم\" وكل خانة ليها بداية ونهاية. JSON زي رسالة واتساب منظمة: نفس المعلومة بنص الطول.",
 mistake:"افتكار إن XML مش بيقدر يمثّل arrays أو إن الـ browsers مش بتقرا XML. السبب الحقيقي حسب السلايد: JSON أخف وبيتحوّل مباشرة لـ objects و arrays في JavaScript.",
 linkback:"Lab 4 (جزء 13): AJAX = Asynchronous JavaScript And XML، ومع ذلك المثال هناك رجّع JSON. ده الكلام ده بالظبط.",
 q:{text:"حسب السلايد، ميزة JSON الأساسية لـ JavaScript:",opts:["معتمد من W3C و XML لأ","بيتحوّل مباشرة لـ objects و arrays من غير parsing library خاصة","XML مش بيدعم الأرقام","بيتعمله encryption"],correct:1,why:"JSON maps directly onto native JavaScript data structures (objects and arrays)."}},

{id:"p12",title:"إيه هو الـ AJAX؟",
 idea:"AJAX (Asynchronous JavaScript And XML) هو أسلوب إنك تبعت وتستقبل داتا من سيرفر من غير ما الصفحة كلها تعمل reload. الـ X بقى JSON في الواقع بس الاسم فضل. Asynchronous يعني الطلب في الخلفية والصفحة شغالة وهي مستنية. و Fetch API هي الأداة الحديثة المدمجة لده.",
 body:`<ul><li>AJAX (Asynchronous JavaScript And XML) is the technique of sending/receiving data from a server <strong>without reloading the whole page</strong>: الـ 'X' بقى JSON تقريباً دايماً في الواقع، بس الاسم فضل.</li>
 <li>هو اللي ورا features زي <strong>live search suggestions</strong> و <strong>infinite-scrolling feeds</strong> و <strong>dynamic content updates</strong>.</li>
 <li><strong>Asynchronous</strong> يعني الطلب بيحصل في الخلفية: الصفحة بتفضل شغالة وهي مستنية الرد، بدل ما تتجمد.</li>
 <li>الـ Fetch API النهارده هي الأداة الحديثة المدمجة لعمل الطلبات دي: no external library required.</li></ul>
 ${T_AJAX}
 <p>السلايد بيختم: <strong>Live search, feeds and dashboards use this.</strong></p>`,
 example:"لما تكتب في search بتاع جوجل والاقتراحات تظهر وانت بتكتب: ده AJAX. الصفحة مش بتعمل reload مع كل حرف؛ الاقتراحات بس اللي بتتحدّث، وانت لسه بتكتب عادي.",
 mistake:"افتكار إن AJAX لغة أو library لازم تتنزّل، أو إنه لازم XML. هو technique، والـ X عملياً JSON، والـ Fetch API مدمجة في الـ browser.",
 linkback:"Lab 4 (جزء 13) عمل AJAX بـ XMLHttpRequest (الطريقة القديمة). النهارده fetch بيعمل نفس الحاجة بكود أنضف.",
 q:{text:"فيسبوك بيحمّل بوستات جديدة لما تنزل لتحت من غير ما الصفحة تعمل reload. ده:",opts:["Classic page load","AJAX (infinite-scrolling feed)","Redirect 301","Form submit"],correct:1,why:"AJAX powers features like infinite-scrolling feeds: only one part updates."}},

{id:"p13",title:"كلمة عن الـ Promises",
 idea:"العمليات الـ asynchronous بتتمثل بـ Promise: object بيمثّل قيمة لسه مش جاهزة بس هتجهز. ليه 3 حالات: pending (لسه شغال)، fulfilled (نجح ومعاه نتيجة)، rejected (فشل ومعاه error). و <code>fetch()</code> بيرجّع Promise على طول قبل ما الطلب يخلص، وبنتعامل مع النتيجة بـ <code>.then()</code> أو async/await.",
 body:`<ul><li>العمليات الـ asynchronous في JavaScript بتتمثل بـ <strong>Promise</strong>: an object representing a value that isn't ready yet, but will be.</li>
 <li>الـ Promise يا إما <strong>pending</strong> (لسه شغال)، يا <strong>fulfilled</strong> (نجح، ومعاه result)، يا <strong>rejected</strong> (فشل، ومعاه error).</li>
 <li><code>fetch()</code> بيرجّع Promise <strong>فوراً</strong>، قبل ما الـ network request يخلص فعلاً.</li>
 <li>بنتعامل مع النتيجة النهائية بـ <code>.then()</code>، أو بالـ async/await الأنضف.</li></ul>
 <figure class="fig">${SVG_PROMISE}<figcaption>رسمة السلايد: pending بيروح لـ fulfilled (نتعامل معاه بـ <code>.then()</code> أو <code>await</code>) أو لـ rejected (نتعامل معاه بـ <code>.catch()</code> أو <code>catch</code>).</figcaption></figure>
 <h3>شوف الترتيب بعينك (demo مننا)</h3>
 ${PRE(C_ORDER)}
 ${RUN(C_ORDER,185,"promise order output")}<figcaption>لاحظ إن 3 اتطبعت قبل 4: fetch رجّع Promise لسه pending، والكود كمّل، والرد وصل بعدين.</figcaption></figure>
 <h3>أنهي حالة؟</h3>
 <div class="drill" data-drill="prom"></div>`,
 example:"زي جهاز الـ buzzer في الـ food court (مثال السلايد): بتاخد الجهاز دلوقتي (Promise pending) وتقعد. لما يرن، يا إما الأكل جاهز (fulfilled) يا إما يقولولك الطبق خلص (rejected). وانت مستني بتعمل حاجات تانية.",
 mistake:"افتكار إن fetch() بيرجّع الداتا على طول. بيرجّع Promise فوراً، والداتا لسه في الطريق. لو عملت const data = fetch(url) وطبعت data، هتلاقي Promise مش الداتا.",
 linkback:"Week 5 كان كل الكود synchronous (من فوق لتحت). الـ events (Week 5 جزء 16) كانت أول مرة الكود يستنى؛ الـ Promise نفس الفكرة للشبكة.",
 q:{text:"<code>const x = fetch(url); console.log(x);</code> هيطبع:",opts:["الداتا JSON","Promise (لسه pending)","undefined","الـ status code"],correct:1,why:"fetch() returns a Promise immediately, before the network request has actually finished."}},

{id:"p14",title:"الـ Fetch API: طلب GET بسيط",
 idea:"<code>fetch(url)</code> بيبدأ HTTP GET ويرجّع Promise. الـ Promise ده بيـ resolve بـ Response object، مش الداتا نفسها: metadata زي الـ status code بس. لازم تنده <code>.json()</code> على الـ response (وهي كمان بترجّع Promise) عشان تطلّع الـ body كداتا. الفك على خطوتين ده أكتر حاجة بتلخبط المبتدئين.",
 body:`<ul><li><code>fetch(url)</code> بيبدأ HTTP GET request على الـ URL ده ويرجّع Promise.</li>
 <li>الـ Promise ده بيـ resolve بـ <strong>Response object</strong>: بس المهم إنه <strong>NOT the actual data yet</strong>، مجرد metadata زي الـ status code.</li>
 <li>لازم تنده <code>.json()</code> على الـ response (وهي نفسها بترجّع Promise تاني) عشان تطلّع الـ JSON body كداتا JavaScript تستخدمها.</li>
 <li>الـ 'unwrapping' على خطوتين ده (الـ response، وبعدين الـ response body) هو أشهر نقطة لخبطة للمبتدئين؛ هنتمرن عليه كتير.</li></ul>
 ${PRE(C_THEN)}
 ${RUN(C_THEN,115,"fetch then output")}<figcaption>السطر الرمادي من الـ fake server بتاع الصفحة (عشان الـ demo يشتغل من غير نت)، وبعده الداتا.</figcaption></figure>
 <p>الخطوة الأولى لوحدها بتديك إيه؟ (تجربة مننا)</p>
 ${PRE(C_THEN2)}
 ${RUN(C_THEN2,95,"response object output")}<figcaption>200، true، و json نوعها function: الـ body لسه مقريش.</figcaption></figure>`,
 example:"زي شحنة أمازون: أول ما المندوب يوصل بتاخد الكرتونة (Response) وعليها بيانات الشحنة (status). بس عشان توصل للمنتج لازم تفتح الكرتونة (.json())، وده خطوة تانية بتاخد وقتها هي كمان.",
 mistake:"إنك تعمل .then(response =&gt; console.log(response.name)) مستني الداتا. الـ response مش الداتا؛ لازم response.json() الأول. والـ .json() نفسها Promise، فمحتاجة .then() أو await تانية.",
 linkback:"الـ arrow functions (Week 5 جزء 10) هي اللي جوه .then(). والـ Promise من الجزء اللي فات.",
 q:{text:"<code>response.json()</code> بترجّع إيه؟",opts:["الداتا كـ object على طول","Promise هيـ resolve بالداتا","JSON string","status code"],correct:1,why:"You must call .json() on the response (which itself returns another Promise)."}},

{id:"p15",title:"async/await: كتابة أنضف",
 idea:"async/await قاعد فوق الـ Promises بس بيتقري من فوق لتحت زي الكود العادي. علّم الـ function بـ async، و await على Promise عشان تستنى لحد ما يـ resolve من غير ما تجمّد الصفحة. القاعدة: await بيشتغل جوه async function بس، وده الـ default لباقي الكورس.",
 body:`${PRE(C_AWAIT)}
 ${RUN(C_AWAIT_RUN,115,"async await output")}<figcaption>(سطر const URL مضاف مننا عشان الكود يشتغل.)</figcaption></figure>
 <table><tr><th>المربع في السلايد</th><th>الكلام</th></tr>
 <tr><td>Same Promises, easier to read</td><td>async/await sits on top of Promises but reads top to bottom, like ordinary code.</td></tr>
 <tr><td>How it works</td><td>Mark a function async, then await a Promise to pause until it resolves, without blocking the page.</td></tr>
 <tr><td>Rule</td><td>await only works inside an async function. It is the default for the rest of the course.</td></tr></table>
 <p>قارن بالجزء اللي فات: نفس الخطوتين (fetch وبعدين .json())، بس بدل سلسلة .then() بقوا سطرين await.</p>
 <h3>طلبين مش معتمدين على بعض: Promise.all (من الـ worksheet)</h3>
 <p>(شرح إضافي) لو محتاج <code>/api/users</code> و <code>/api/posts</code> ومحدش فيهم معتمد على التاني، متستناش الأول يخلص عشان تبدأ التاني. ابدأ الاتنين مع بعض بـ <code>Promise.all()</code> واعمل await على النتيجة.</p>
 ${PRE(C_ALL)}
 ${RUN(C_ALL,185,"Promise.all timing output")}<figcaption>كل طلب في الـ demo بياخد حوالي 500ms: واحد ورا التاني حوالي 1000ms، ومع بعض حوالي 500ms.</figcaption></figure>`,
 example:"await زي إنك تقف في طابور الفول: مستني دورك، بس المحل (الصفحة) شغال عادي مع باقي الزباين. و Promise.all زي إنك تبعت أخوك يجيب العيش وانت واقف في طابور الفول: الحاجتين بيحصلوا في نفس الوقت.",
 mistake:"استخدام await في function عادية من غير async: SyntaxError. وكمان افتكار إن await بيجمّد الصفحة؛ هو بيوقّف الـ function دي بس (without blocking the page).",
 linkback:"نفس الـ Promise (جزء 13) ونفس fetch و .json() (جزء 14)، بكتابة أوضح.",
 q:{text:"<code>function load() { const r = await fetch(url); }</code> فيه مشكلة إيه؟",opts:["مفيش","await جوه function مش async","fetch محتاج .then","لازم var"],correct:1,why:"Rule: await only works inside an async function."}},

{id:"p16",title:"التعامل مع الـ Errors في Fetch",
 idea:"الفخ: <code>fetch()</code> بيـ reject بس لو الشبكة وقعت. الـ 404 أو الـ 500 بيتحسبوا fetch ناجح. الحل: شيك <code>response.ok</code> (true بس لـ 2xx) واعمل throw لـ error بنفسك. و try/catch بيغطي الاتنين (الشبكة والـ status الوحش). والنمط الكامل: <code>response.ok</code> و try/catch و finally للتنضيف، و 4 حالات للـ UI، ورسالة تقنية للمطور ورسالة نضيفة للمستخدم.",
 body:`<h3>A 404 is not a rejection</h3>
 ${PRE(C_ERR)}
 <table><tr><th>المربع</th><th>الكلام</th></tr>
 <tr><td>The trap</td><td>fetch() rejects only on network failure. A 404 or 500 still counts as a successful fetch.</td></tr>
 <tr><td>The fix</td><td>Check response.ok (true only for 2xx) and throw your own error.</td></tr>
 <tr><td>The safety net</td><td>try/catch covers both network failures and bad statuses. Never assume success.</td></tr></table>
 <p>جرّب التلات حالات:</p>
 ${RUN(C_ERR_RUN,330,"fetch error handling demo",H_ERR)}<figcaption>الـ 404 وصل كـ response عادي، والـ if (!response.ok) هو اللي حوّله error؛ الشبكة الواقعة وصلت catch لوحدها.</figcaption></figure>
 <p>ومن غير check الـ ok (تجربة مننا): ولا error، والكود كمّل كأن كله تمام:</p>
 ${RUN(C_NAIVE,135,"naive fetch output")}</figure>
 <h3>Production-Safe Fetch (the full pattern)</h3>
 ${PRE(C_SAFE)}
 <table><tr><th>المربع</th><th>الكلام</th></tr>
 <tr><td>Never skip</td><td>response.ok check, try/catch for network and parsing errors, finally for cleanup.</td></tr>
 <tr><td>Four UI states</td><td>Loading, success, empty (no data) and error. Never leave a blank page.</td></tr>
 <tr><td>Two audiences</td><td>Log the technical error for developers; show a clean message to users.</td></tr></table>
 <p>جرّب الحالات الأربعة (loading بيظهر نص ثانية قبل كل رد):</p>
 ${RUN(C_SAFE_RUN,270,"production-safe fetch demo",H_SAFE)}<figcaption>users = success، empty = "No users yet."، server error = رسالة نضيفة للمستخدم وسطر أحمر تقني للمطور.</figcaption></figure>`,
 example:"fetch زي ساعي البريد: بيعتبر مهمته نجحت لو وصّلك أي جواب، حتى لو الجواب نفسه \"طلبك مرفوض\" (404). هو بيفشل بس لو الطريق مقطوع (network failure). عشان كده انت اللي لازم تفتح الجواب وتقرا (response.ok).",
 mistake:"افتكار إن try/catch لوحده كفاية عشان يمسك الـ 404. fetch مش بيـ reject مع 404، فمفيش حاجة توصل الـ catch إلا لو انت عملت throw بعد ما تشيك response.ok.",
 linkback:"العائلات من جزء 8: response.ok = true للـ 2xx بس. والـ throw/catch بيكمّل على الـ Promise rejected من جزء 13.",
 q:{text:"API رجّعت 500 والكود فيه try/catch بس من غير check لـ response.ok. هيحصل إيه؟",opts:["الـ catch هيشتغل لوحده","مفيش error، والكود هيكمّل كأن الطلب نجح","الـ browser هيعيد الطلب","الـ Promise هيفضل pending"],correct:1,why:"A 404 or 500 still counts as a successful fetch. لازم if (!response.ok) throw."}},

{id:"p17",title:"إرسال داتا: POST بـ fetch()",
 idea:"الـ argument التاني لـ fetch هو options object: فيه method و headers و body، و GET هو الـ default بس. الـ body لازم يكون نص، فبنستخدم JSON.stringify، و Content-Type: application/json بيقول للسيرفر إنه JSON. ونفس فحوصات <code>response.ok</code> و try/catch بتنطبق على POST زي GET بالظبط.",
 body:`${PRE(C_POST)}
 ${RUN(C_POST_RUN,115,"POST output")}<figcaption>الـ fake server رجّع 201 Created، و (زيادة مننا) echo بالداتا اللي استلمها.</figcaption></figure>
 <table><tr><th>المربع</th><th>الكلام</th></tr>
 <tr><td>Options object</td><td>The second argument sets method, headers and body. GET is only the default.</td></tr>
 <tr><td>JSON.stringify</td><td>The body must be text. Content-Type tells the server it is JSON.</td></tr>
 <tr><td>Same checks</td><td>response.ok and try/catch apply to POST exactly as they do to GET.</td></tr></table>
 <p>ملاحظة: <code>{ name, message }</code> اختصار لـ <code>{ name: name, message: message }</code> (شرح إضافي). والطلب ده هو نفسه الـ request اللي شفناه في جزء 6: <code>POST /api/messages</code> و <code>Content-Type: application/json</code> و body بالـ JSON.</p>`,
 example:"POST زي إنك تبعت طرد: لازم تحدد نوع الخدمة (method: \"POST\")، وتكتب على الطرد \"قابل للكسر\" (headers: Content-Type)، وتغلّف الحاجة في كرتونة (JSON.stringify) لأن البوسطة مش بتشيل حاجة مش متغلفة.",
 mistake:"إنك تبعت body: { name, message } من غير JSON.stringify. الـ body لازم يكون text. وكمان نسيان method: \"POST\" بيخلي الطلب GET لأنه الـ default.",
 linkback:"الـ request اللي في جزء 6 بالظبط، و JSON.stringify من جزء 10، و response.ok من جزء 16.",
 q:{text:"لو نسيت <code>method: \"POST\"</code> في الـ options، الطلب هيبقى:",opts:["POST برضه","GET، لأنه الـ default","PUT","error"],correct:1,why:"GET is only the default: من غير method الطلب GET."}},

{id:"p18",title:"أسئلة الـ Worksheet: Short Answers",
 idea:"إجابات نموذجية للأسئلة المقالية في Week 6 worksheet: إيه اللي بيحصل في await fetch و await <code>response.json</code>، ليه نشيك <code>response.ok</code> مع try/catch، ميزة JSON على XML، وليه الـ asynchronous مهم.",
 body:`<p>الـ worksheet مكتوب عليه "5 questions" والمطبوع 4. إجابات نموذجية من السلايدات:</p>
 <h3>1. خطوة بخطوة: <code>const response = await fetch(url); const data = await response.json();</code></h3>
 <ol><li><code>fetch(url)</code> بيبدأ HTTP GET request ويرجّع Promise فوراً (pending).</li>
 <li><code>await</code> بيوقّف الـ async function دي بس (مش الصفحة) لحد ما الـ Promise يـ resolve.</li>
 <li>الـ Promise بيـ resolve بـ Response object فيه الـ status والـ headers، لسه من غير الـ body. لو الشبكة وقعت بيـ reject.</li>
 <li><code>response.json()</code> بيقرا الـ body ويعمله parse كـ JSON، وبيرجّع Promise تاني.</li>
 <li><code>await</code> التانية بتستنى، و <code>data</code> بقى object/array JavaScript عادي تستخدمه.</li></ol>
 <h3>2. ليه لازم نشيك response.ok حتى مع try/catch؟</h3>
 <p>لأن <code>fetch()</code> بيـ reject بس لما الشبكة نفسها تفشل. 404 أو 500 بيتحسبوا fetch ناجح، فمفيش حاجة توصل للـ catch. لازم <code>if (!response.ok) throw new Error(...)</code> عشان الـ status الوحش يتحوّل error يمسكه الـ catch.</p>
 <h3>3. ميزة لـ JSON على XML</h3>
 <p>JSON أخف وأصغر (مفيش closing tags)، وبيتحوّل مباشرة لـ objects و arrays في JavaScript من غير parsing library خاصة.</p>
 <h3>4. ليه الـ asynchronous مهم في network request؟</h3>
 <p>الشبكة بطيئة ومش مضمونة. لو الطلب synchronous الصفحة هتتجمد لحد ما الرد يوصل. مع asynchronous الطلب بيحصل في الخلفية والصفحة تفضل شغالة (scroll و click و typing)، ولما الرد يوصل نحدّث الجزء المطلوب بس.</p>`,
 example:"زي إجابة مقالي متظبطة: كل سؤال بيرجع لجزء معين في المحاضرة، والإجابة فيها المصطلح بالإنجليزي + الشرح + السبب.",
 mistake:"في سؤال 1، إنك تقول إن fetch بيرجّع الداتا على طول. الصح: Promise، وبعدين Response، وبعدين .json() Promise تاني، وبعدين الداتا.",
 linkback:"سؤال 1: جزء 13 و 14 و 15. سؤال 2: جزء 16. سؤال 3: جزء 11. سؤال 4: جزء 12.",
 q:{text:"في <code>await response.json()</code>، ليه محتاجين await تانية؟",opts:["مش محتاجين","لأن .json() نفسها بترجّع Promise","عشان نعيد الطلب","عشان response.ok"],correct:1,why:"You must call .json() on the response (which itself returns another Promise)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Intercepting submission: preventDefault and noValidate",
 idea:"Attach a submit listener to the &lt;form&gt; and call event.preventDefault() as the first line, so the page doesn't reload and you can check the fields yourself. Read values with element.value. HTML5's built-in checks (required, pattern) run first and can block the event, so set form.noValidate = true to show your own messages.",
 body:`<p>The lecture's first section (Form Validation &amp; Timers) is "Going beyond HTML5's built-in checks": instead of relying on the browser's required, we write the validation ourselves.</p>
 <ul><li>Attach a <code>"submit"</code> listener to the <code>&lt;form&gt;</code> and call <code>event.preventDefault()</code> <strong>as the first line</strong>.</li>
 <li>This stops the page reload, so you can check the fields yourself before deciding whether to 'really' submit.</li>
 <li>Read field values with <code>element.value</code> (inputs, textareas and selects).</li>
 <li>Native <code>required</code>/<code>pattern</code> checks run first and can block the event: set <code>form.noValidate = true</code> so your code shows its own messages.</li></ul>
 ${PRE(C_INTERCEPT)}
 ${RUN(C_INTERCEPT,110,"intercept submit demo",H_INTERCEPT,true)}<figcaption>The field has required, but because of noValidate the submit reaches the code even when it's empty. Type a name and press Send.</figcaption></figure>
 <p><strong>Why noValidate?</strong> Without it, if a required field is empty, the browser shows its own bubble and never fires the submit event, so your code never runs.</p>`,
 example:"Like the reception clerk at an embassy: they hold the file (preventDefault) before it goes in, check every sheet, and if something's missing they tell you exactly what. noValidate means \"I'll do the checking, not the machine at the door\".",
 mistake:"Putting preventDefault at the end of the handler. If any earlier line throws, the handler stops, the form submits and the page reloads. The slide says: as the first line.",
 linkback:"Week 5 (part 17): preventDefault and event.target. Here we add value and noValidate.",
 q:{text:"A field has <code>required</code> and is empty, and the form has no noValidate. The user presses Send. What happens?",opts:["Your submit handler runs and shows your message","The browser blocks the submit with its own check, and your handler doesn't run","The page reloads","An error in the console"],correct:1,why:"Native required/pattern checks run first and can block the event. noValidate = true lets your code take control."}},

{id:"p2",title:"Writing custom validation logic",
 idea:"The same skills as Week 5: if/else, string methods like .length and .includes(), and functions that return true or false. Check every field and collect a list of all problems instead of stopping at the first, and only proceed to the success behaviour if every check passed.",
 body:`<ul><li>Reuse exactly the skills from the first half: <strong>if/else conditions</strong>, string methods like <code>.length</code> and <code>.includes()</code>, and functions that return <strong>true/false</strong>.</li>
 <li>Check each field, <strong>collecting a list of problems</strong> rather than stopping at the very first one: friendlier for the user, who sees everything at once.</li>
 <li>Only proceed with <strong>'success'</strong> behavior if every check passed.</li>
 <li>We will build this validation function step by step in the lab, field by field.</li></ul>
 ${PRE(C_VALID)}
 ${RUN(C_VALID_RUN,50,"validation functions output")}<figcaption>(The two test lines are ours.) "  A " is one character after trim, so false; "a@b" has an @ but is only 3 long, so false.</figcaption></figure>
 <table><tr><th>Piece</th><th>Does</th></tr>
 <tr><td><code>value.trim()</code></td><td>Removes spaces at both ends, so a name of only spaces fails</td></tr>
 <tr><td><code>.length &gt;= 2</code></td><td>At least two characters</td></tr>
 <tr><td><code>.includes("@")</code></td><td>true if the text contains @</td></tr>
 <tr><td><code>&amp;&amp; value.length &gt; 5</code></td><td>And longer than 5 as well</td></tr></table>
 <p>Note the functions return the value rather than printing it: exactly Week 5's lesson (part 11).</p>`,
 example:"Like a marker who hands back your paper with every mistake marked at once, not one mistake per round trip. The user fixes everything in one go.",
 mistake:"Returning as soon as the first bad field is found. The user fixes the name, presses Send, finds the email wrong, fixes it, finds a third message. The slide says collect a list of problems.",
 linkback:"Week 5: if/else (part 8), return (part 11) and &amp;&amp; (part 7). Exactly the same tools.",
 q:{text:"What does <code>isValidName(\"   \")</code> return?",opts:["true, because the length is 3","false, because trim removes the spaces so the length is 0","An error","undefined"],correct:1,why:"value.trim() removes the spaces, so the length is 0, which is less than 2."}},

{id:"p3",title:"Displaying errors dynamically",
 idea:"Give each field a small element ready in the HTML (like &lt;span class=\"error\"&gt;) to hold its message. Set its textContent to a specific, helpful message when validation fails, and clear it (\"\") when the field becomes valid. Use classList.add/remove to show and hide it, keeping the look in CSS. This pattern (HTML placeholder, JS fills it, CSS styles it) recurs throughout front-end work.",
 body:`<ul><li>For each field, have a dedicated small element (e.g., a <code>&lt;span class="error"&gt;</code>) ready in your HTML to hold that field's error message.</li>
 <li>Set its <code>textContent</code> to a specific, helpful message when validation fails, and clear it (set to an empty string) when the field becomes valid.</li>
 <li>Use <code>classList.add/remove("visible")</code> (or similar) to show/hide the message, keeping the visual styling in CSS.</li>
 <li>This exact pattern (HTML placeholder, JS fills it in, CSS styles it) recurs throughout real front-end development.</li></ul>
 ${PRE(C_SHOWERR)}
 <h3>The whole form, working (our demo, built from the slides' code)</h3>
 <p>Try it: press Send while empty, then type a valid name and email.</p>
 ${RUN(C_FORM,200,"live validation demo",H_FORM,true)}<figcaption>Every problem shows at once, each message disappears when its field is fixed, and "Message sent!" fades after two seconds (setTimeout, next part).</figcaption></figure>
 ${PRE(C_FORM)}`,
 example:"Like a car's warning panel: each light has its reserved place (placeholder), lights up for a specific problem (oil, fuel), and goes off when fixed. Not a vague \"something's wrong\".",
 mistake:"Forgetting to clear the message when the field is fixed, so \"Please enter a valid email.\" stays next to a valid email. The else branch must set textContent = \"\".",
 linkback:"textContent (Week 5 part 14) because the message is safe plain text, and classList (part 15) to show and hide.",
 q:{text:"The user fixed the email and it's now valid. What should the code do with <code>emailError</code>?",opts:["Leave it as it is","emailError.textContent = \"\"","emailError.innerHTML = \"OK\"","Remove the span from the page"],correct:1,why:"Clear it (set to an empty string) when the field becomes valid."}},

{id:"p4",title:"Timers: setTimeout and setInterval",
 idea:"setTimeout(function, ms) runs a function once after a delay in milliseconds. setInterval(function, ms) runs it every ms until stopped. clearInterval(intervalId) stops an interval, so always keep the ID it returns.",
 body:`<ul><li><code>setTimeout(function, ms)</code> runs a function <strong>once</strong>, after a delay measured in milliseconds.</li>
 <li><code>setInterval(function, ms)</code> runs a function <strong>repeatedly</strong>, every ms milliseconds, until stopped.</li>
 <li><code>clearInterval(intervalId)</code> stops a running interval: always keep a reference to the ID it returns so you can cancel it later.</li>
 <li>We'll use setTimeout to briefly show a 'Message sent!' confirmation before it fades away.</li></ul>
 ${PRE(C_TIMERS)}
 ${RUN(C_TIMERS_RUN,235,"timers demo",H_TIMERS)}<figcaption>tick every second, and after 3 seconds the setTimeout message, once. Press the button to clearInterval. (The automatic stop after a while is ours.)</figcaption></figure>
 <table><tr><th></th><th>setTimeout</th><th>setInterval</th></tr>
 <tr><td>How often</td><td>Once</td><td>Every ms until stopped</td></tr>
 <tr><td>Unit</td><td>milliseconds (3000 = 3 seconds)</td><td>milliseconds</td></tr>
 <tr><td>Stopping</td><td>clearTimeout(id) (extra)</td><td>clearInterval(id)</td></tr></table>`,
 example:"setTimeout is an alarm clock: it rings once at 7 and that's it. setInterval is the room's air conditioner cycling on every so often until you switch it off with the remote. The ID is the remote: throw it away and you can't switch it off.",
 mistake:"Thinking 3000 means 3000 seconds. The unit is milliseconds, so 3000 = 3 seconds. And without keeping setInterval's ID you can't stop it.",
 linkback:"Arrow functions (Week 5 part 10) are what we pass to setTimeout here: () =&gt; { ... }.",
 q:{text:"You want to update a clock on the page every second and stop it when the user presses Stop. Use:",opts:["setTimeout(update, 1)","setInterval(update, 1000), keeping the ID for clearInterval","setInterval(update, 1) without the ID","Only setTimeout(update, 1000)"],correct:1,why:"setInterval repeats every 1000 ms, and clearInterval(id) needs the returned ID."}},

{id:"p5",title:"Back to the request/response cycle",
 idea:"From Week 1: the browser sends an HTTP request and the server sends back an HTTP response. Today we open each one up. This is the basis of the \"network programming\" in the course title: every fetch and every Express route from now on speaks this same protocol.",
 body:`<ul><li>Recall Week 1: the browser sends an HTTP request; the server sends back an HTTP response. Today we finally unpack exactly what's inside each one.</li>
 <li>This is also the foundation of <strong>'network programming'</strong> in this course's title: everything from here through Week 11 builds directly on it.</li>
 <li>Every Fetch call you write today, and every Express route you write in Weeks 7-8, speaks this exact same protocol.</li>
 <li>Open DevTools' <strong>Network tab</strong> now and find one request.</li></ul>
 <figure class="fig">${SVG_CYCLE}<figcaption>The slide's figure: the request carries method, path, headers and body; the response carries status, headers and body.</figcaption></figure>`,
 example:"Like ordering in a restaurant: the order (request) says what you want (method and path), any notes (headers) and the details (body). The reply (response) says \"coming up\" or \"sold out\" (status) and what you got (body).",
 mistake:"Thinking HTTP belongs only to the browser. The slide says Fetch, Express and DevTools all speak the same protocol: front end and back end share one language.",
 linkback:"Week 1 (request/response and 200 OK), and Lab 4 (part 13) where XMLHttpRequest sent a request and waited for status 200.",
 q:{text:"In the figure, a response is made of:",opts:["method + path + headers + body","status + headers + body","HTML only","URL + cookies"],correct:1,why:"RESPONSE: status + headers + body. Method and path belong to the request."}},

{id:"p6",title:"Anatomy of a request and a response",
 idea:"Request: a request line (method, path, protocol version), headers (Host, User-Agent, Accept, and Content-Type for POST/PUT), and an optional body (present on POST/PUT/PATCH, usually absent on GET). Response: a status line (version, status code, reason phrase), headers (like Content-Type), and a body (HTML, JSON, an image, or nothing).",
 body:`<h3>Anatomy of an HTTP Request</h3>
 <table><tr><th>Part</th><th>Contains</th></tr>
 <tr><td><strong>A request line</strong></td><td>The HTTP method, the path being requested, and the protocol version</td></tr>
 <tr><td><strong>Headers</strong></td><td>Metadata like Host, User-Agent, Accept, and (for POST/PUT) <code>Content-Type</code> describing the body's format</td></tr>
 <tr><td><strong>An optional body</strong></td><td>Data sent to the server: present on POST/PUT/PATCH requests, typically absent on GET</td></tr></table>
 ${PRE(C_REQ)}
 <p>The first line: method = <code>POST</code>, path = <code>/api/messages</code>, version = <code>HTTP/1.1</code>. Then headers, and after a blank line the JSON body.</p>
 <h3>Anatomy of an HTTP Response</h3>
 <table><tr><th>Part</th><th>Contains</th></tr>
 <tr><td><strong>A status line</strong></td><td>The protocol version, a numeric status code, and a short human-readable reason phrase</td></tr>
 <tr><td><strong>Headers</strong></td><td>Metadata about the response, such as <code>Content-Type</code> telling the client how to interpret the body</td></tr>
 <tr><td><strong>A body</strong></td><td>The actual content: HTML, JSON, an image, or nothing at all for some responses</td></tr></table>
 ${PRE(C_RES)}
 <p>This exact structure appears in the Network tab for our own fetch calls.</p>
 <h3>Which part?</h3>
 <div class="drill" data-drill="anat"></div>`,
 example:"A request is like an envelope: outside it carries the address and the service type (request line and headers like Host), inside it holds the letter (body). An enquiry (GET) is usually an envelope with nothing inside.",
 mistake:"Thinking every request has a body. GET usually has none; its data goes in the path. Bodies come with POST/PUT/PATCH. And Content-Type isn't decoration: it tells the other side how to read the body.",
 linkback:"Week 1 introduced this conceptually (\"we already saw this structure conceptually in Week 1\"); today we read every part.",
 q:{text:"In <code>HTTP/1.1 404 Not Found</code>, \"Not Found\" is called the:",opts:["Status code","Reason phrase","Header","Body"],correct:1,why:"Status line = protocol version + numeric status code (404) + short human-readable reason phrase."}},

{id:"p7",title:"HTTP methods",
 idea:"GET retrieves data with no side effects, POST creates a new resource or submits data, PUT replaces an existing resource entirely, PATCH partially updates one, DELETE removes one.",
 body:`${T_METHODS}
 <p>The exam-relevant difference: <strong>PUT</strong> replaces the whole resource (replace entirely), <strong>PATCH</strong> changes only part of it (partially update). And GET has "no side effects": it shouldn't change anything on the server.</p>
 <h3>Which method?</h3>
 <div class="drill" data-drill="meth"></div>`,
 example:"Your file at Student Affairs: GET = asking to see your transcript. POST = submitting a new application. PUT = handing in a complete new data form to replace the old one. PATCH = changing just your phone number. DELETE = withdrawing your file.",
 mistake:"Confusing PUT and PATCH. To change only the email, use PATCH. PUT means you send the whole resource again to replace the old one.",
 linkback:"The request line in the previous part starts with this method (POST /api/messages).",
 q:{text:"You want to fetch a product list to display, changing nothing. The method:",opts:["POST","GET","PUT","PATCH"],correct:1,why:"GET: retrieve data, no side effects."}},

{id:"p8",title:"Status codes: families and the common ones",
 idea:"Read the first digit first: 1xx informational (still working), 2xx success (200 OK), 3xx redirection (look elsewhere), 4xx client error (your request is wrong), 5xx server error (their side broke). The usual ones: 200, 201, 301/302, 400, 401, 403, 404, 500.",
 body:`<h3>HTTP Status Code Families</h3>
 ${T_FAMILIES}
 <p>The slide's closing line: <strong>Read the first digit first.</strong></p>
 <h3>Status Codes You'll See Constantly</h3>
 ${T_CODES}
 <p><strong>401 vs 403</strong>: 401 = you need to log in or login failed (who are you?). 403 = they know who you are (authenticated) but you're not allowed.</p>
 <h3>Which code?</h3>
 <div class="drill" data-drill="codes"></div>`,
 example:"An office building: 401 = security says \"show me your badge\" (they don't know who you are). 403 = you showed it, but \"this floor is managers only\". 404 = the office you asked for doesn't exist. 500 = their lift broke down.",
 mistake:"Thinking 401 and 403 are the same. 401 is an authentication problem (who are you?), 403 is authenticated but not allowed. And 4xx is your (the client's) fault, 5xx the server's.",
 linkback:"Lab 4 (part 13) mentioned 200, 403 and 404 with XMLHttpRequest. Here is the full picture by family.",
 q:{text:"An API returned 503. Without memorising that code, what do you know?",opts:["Your request is wrong","The problem is on the server's side","It succeeded","A redirect"],correct:1,why:"Read the first digit: 5xx = server error, something broke on their end."}},

{id:"p9",title:"What is JSON?",
 idea:"JSON (JavaScript Object Notation) is a lightweight, text-based format for structured data. Despite the name it's language-independent: nearly every language reads and writes it. Valid JSON uses double quotes for all keys and string values and supports numbers, booleans, null, arrays and nested objects. It's become the dominant API format.",
 body:`<ul><li>JSON (<strong>JavaScript Object Notation</strong>) is a <strong>lightweight, text-based format</strong> for representing structured data.</li>
 <li>Despite the name, JSON is <strong>language-independent</strong>: nearly every programming language can read and write it, not just JavaScript.</li>
 <li>Valid JSON uses <strong>double quotes</strong> for all keys and string values, and supports numbers, booleans, null, arrays, and nested objects.</li>
 <li>JSON has become the dominant data format for APIs across the entire industry: you will use it constantly for the rest of this course.</li></ul>
 ${PRE(C_JSON)}
 <p>In the example: a string (<code>"Ada Lovelace"</code>), a number (<code>28</code>), a boolean (<code>true</code>), an array (<code>skills</code>), and a nested object (<code>address</code>).</p>
 <h3>Valid JSON or not?</h3>
 <div class="drill" data-drill="json"></div>`,
 example:"JSON is like an official form with strict rules: every field name in \" \" quotes, no shortcuts. That's why any program in any language can read it without confusion.",
 mistake:"Writing JSON like a JS object: {name: \"Ali\"} or {'name': 'Ali'}. In JSON the key must be in double quotes: {\"name\": \"Ali\"}. Single quotes aren't allowed.",
 linkback:"Week 5 (part 6): \"JSON is text; a JavaScript object is a live value\". Here we see exactly what that text looks like.",
 q:{text:"Which one is valid JSON?",opts:["{ name: \"Ali\" }","{ \"name\": \"Ali\" }","{ 'name': 'Ali' }","( \"name\": \"Ali\" )"],correct:1,why:"Valid JSON uses double quotes for all keys and string values."}},

{id:"p10",title:"JSON vs JavaScript objects: parse and stringify",
 idea:"JSON looks almost like an object literal, but it's text (a string), not a live value. JSON.parse(jsonString) turns the string into a real object you can use, and JSON.stringify(jsObject) turns an object into a JSON string ready to send over the network. Every fetch response and request body passes through one of them.",
 body:`<ul><li>JSON looks almost identical to a JavaScript object literal, but it is a <strong>text format (a string)</strong>, not a live JavaScript value.</li>
 <li><code>JSON.parse(jsonString)</code> converts a JSON-formatted string into a real, usable JavaScript object.</li>
 <li><code>JSON.stringify(jsObject)</code> converts a JavaScript object into a JSON-formatted string, ready to send over the network.</li>
 <li>Every Fetch response and every request body you send from now on will pass through one of these two functions.</li></ul>
 ${PRE(C_PARSE)}
 ${RUN(C_PARSE_RUN,120,"parse and stringify output")}<figcaption>(The last two lines are ours.) jsonText is a string, so jsonText.name doesn't exist; after parse it's an object.</figcaption></figure>
 <table><tr><th></th><th><code>JSON.parse</code></th><th><code>JSON.stringify</code></th></tr>
 <tr><td>From</td><td>string</td><td>object</td></tr>
 <tr><td>To</td><td>object</td><td>string</td></tr>
 <tr><td>When</td><td>Data arrives from the server</td><td>Before sending data to the server</td></tr></table>
 <h3>parse or stringify?</h3>
 <div class="drill" data-drill="ps"></div>`,
 example:"stringify is like taking a wardrobe apart and boxing it for shipping (text to send). parse is like unboxing it and assembling it again so you can use it (a live object).",
 mistake:"Trying to read jsonText.name directly. jsonText is just a string; you must JSON.parse it first. And the reverse: sending an object as the body without stringify.",
 linkback:"The request body in part 6 ({\"name\": \"Ada\", ...}) is JSON.stringify's output.",
 q:{text:"The server sent the text <code>'{\"score\": 90}'</code> and you want score as a number. You do:",opts:["JSON.stringify(text).score","JSON.parse(text).score","text.score","text[\"score\"]"],correct:1,why:"JSON.parse converts a JSON-formatted string into a real, usable JavaScript object."}},

{id:"p11",title:"Why JSON won (vs XML)",
 idea:"XML dominated before JSON: verbose, tag-based, and the X in AJAX's name. JSON is far more compact (less punctuation, no closing tags, easier to read), maps directly onto JavaScript objects and arrays with no library, and nearly every modern API returns it.",
 body:`<ul><li>XML was the dominant API data format before JSON: <strong>verbose</strong>, <strong>tag-based</strong>, and originally the <strong>'X'</strong> in AJAX's name.</li>
 <li>JSON is far more compact: less punctuation, no closing tags, easier for humans to read at a glance.</li>
 <li>JSON maps directly onto native JavaScript data structures (objects and arrays), needing no special parsing library in the browser.</li>
 <li>Nearly every modern public API you'll encounter (including the one in the lab) returns JSON by default.</li></ul>
 <p>The slide shows the same data both ways:</p>
 <table><tr><th>XML: closing tags everywhere</th><th>JSON: shorter, maps to JS objects</th></tr>
 <tr><td>${PRE(C_XML)}</td><td>${PRE(C_XMLJSON)}</td></tr></table>`,
 example:"XML is like a formal letter: \"Dear Sir... Name: ... End of name\", every field with a start and an end. JSON is like a tidy WhatsApp message: the same information at half the length.",
 mistake:"Thinking XML can't represent arrays or that browsers can't read XML. The real reason, per the slide: JSON is lighter and maps directly onto JavaScript objects and arrays.",
 linkback:"Lab 4 (part 13): AJAX = Asynchronous JavaScript And XML, yet the example there returned JSON. This is exactly why.",
 q:{text:"According to the slide, JSON's key advantage for JavaScript:",opts:["W3C-approved while XML isn't","Maps directly onto objects and arrays, with no special parsing library","XML can't hold numbers","It's encrypted"],correct:1,why:"JSON maps directly onto native JavaScript data structures (objects and arrays)."}},

{id:"p12",title:"What is AJAX?",
 idea:"AJAX (Asynchronous JavaScript And XML) is the technique of sending and receiving data from a server without reloading the whole page. The X is JSON in practice, but the name stuck. Asynchronous means the request runs in the background while the page stays usable. The Fetch API is the modern built-in tool for it.",
 body:`<ul><li>AJAX (Asynchronous JavaScript And XML) is the technique of sending/receiving data from a server <strong>without reloading the whole page</strong>: the 'X' is now almost always JSON in practice, but the name stuck.</li>
 <li>This is what powers features like <strong>live search suggestions</strong>, <strong>infinite-scrolling feeds</strong>, and <strong>dynamic content updates</strong>.</li>
 <li><strong>Asynchronous</strong> means the request happens in the background: your page keeps working while it waits for a response, rather than freezing.</li>
 <li>Today's Fetch API is the modern, built-in tool for making these asynchronous requests: no external library required.</li></ul>
 ${T_AJAX}
 <p>The slide's closing line: <strong>Live search, feeds and dashboards use this.</strong></p>`,
 example:"When you type in Google's search box and suggestions appear as you type: that's AJAX. The page doesn't reload on every letter; only the suggestions update while you keep typing.",
 mistake:"Thinking AJAX is a language or a library to install, or that it requires XML. It's a technique, the X is JSON in practice, and the Fetch API is built into the browser.",
 linkback:"Lab 4 (part 13) did AJAX with XMLHttpRequest (the old way). Today fetch does the same with cleaner code.",
 q:{text:"Facebook loads new posts as you scroll down without reloading the page. That's:",opts:["A classic page load","AJAX (an infinite-scrolling feed)","A 301 redirect","A form submit"],correct:1,why:"AJAX powers features like infinite-scrolling feeds: only one part updates."}},

{id:"p13",title:"A word on Promises",
 idea:"Asynchronous operations are represented by a Promise: an object standing for a value that isn't ready yet but will be. It has three states: pending (still working), fulfilled (succeeded, with a result), rejected (failed, with an error). fetch() returns a Promise immediately, before the request finishes, and we handle the result with .then() or async/await.",
 body:`<ul><li>Asynchronous operations in JavaScript are represented by a <strong>Promise</strong>: an object representing a value that isn't ready yet, but will be.</li>
 <li>A Promise is either <strong>pending</strong> (still working), <strong>fulfilled</strong> (succeeded, with a result), or <strong>rejected</strong> (failed, with an error).</li>
 <li><code>fetch()</code> returns a Promise <strong>immediately</strong>, before the network request has actually finished.</li>
 <li>We handle a Promise's eventual result with <code>.then()</code>, or with the cleaner async/await syntax.</li></ul>
 <figure class="fig">${SVG_PROMISE}<figcaption>The slide's figure: pending becomes fulfilled (handled with .then() or await) or rejected (handled with .catch() or catch).</figcaption></figure>
 <h3>See the order yourself (our demo)</h3>
 ${PRE(C_ORDER)}
 ${RUN(C_ORDER,185,"promise order output")}<figcaption>Note that 3 printed before 4: fetch returned a pending Promise, the code carried on, and the response arrived later.</figcaption></figure>
 <h3>Which state?</h3>
 <div class="drill" data-drill="prom"></div>`,
 example:"Like the food-court buzzer (the slide's example): you get the buzzer now (a pending Promise) and sit down. When it buzzes, either the food is ready (fulfilled) or they tell you the dish is sold out (rejected). Meanwhile you do other things.",
 mistake:"Thinking fetch() returns the data directly. It returns a Promise at once, and the data is still on its way. If you write const data = fetch(url) and print data, you get a Promise, not the data.",
 linkback:"Week 5's code was all synchronous (top to bottom). Events (Week 5 part 16) were the first time code waited; a Promise is the same idea for the network.",
 q:{text:"<code>const x = fetch(url); console.log(x);</code> prints:",opts:["The JSON data","A Promise (still pending)","undefined","The status code"],correct:1,why:"fetch() returns a Promise immediately, before the network request has actually finished."}},

{id:"p14",title:"The Fetch API: a basic GET request",
 idea:"fetch(url) starts an HTTP GET and returns a Promise. That Promise resolves with a Response object, not the data itself: only metadata like the status code. You must call .json() on the response (which also returns a Promise) to get the body as data. This two-step unwrapping is what confuses beginners most.",
 body:`<ul><li><code>fetch(url)</code> starts an HTTP GET request to that URL and returns a Promise.</li>
 <li>That Promise resolves with a <strong>Response object</strong>, but importantly <strong>NOT the actual data yet</strong>, just metadata like the status code.</li>
 <li>You must call <code>.json()</code> on the response (which itself returns another Promise) to actually extract the JSON body as usable JavaScript data.</li>
 <li>This two-step 'unwrapping' (response, then response body) is the most common point of confusion for beginners; we'll practise it repeatedly.</li></ul>
 ${PRE(C_THEN)}
 ${RUN(C_THEN,115,"fetch then output")}<figcaption>The grey line comes from the page's fake server (so the demo works offline), followed by the data.</figcaption></figure>
 <p>What does the first step alone give you? (our experiment)</p>
 ${PRE(C_THEN2)}
 ${RUN(C_THEN2,95,"response object output")}<figcaption>200, true, and json is a function: the body hasn't been read yet.</figcaption></figure>`,
 example:"Like an Amazon delivery: when the courier arrives you get the box (Response) with the shipping label on it (status). To reach the product you must open the box (.json()), a second step that takes its own time.",
 mistake:"Writing .then(response =&gt; console.log(response.name)) and expecting the data. The response isn't the data; you need response.json() first. And .json() is itself a Promise, so it needs another .then() or await.",
 linkback:"The arrow functions (Week 5 part 10) are what goes inside .then(). The Promise is from the previous part.",
 q:{text:"What does <code>response.json()</code> return?",opts:["The data as an object, immediately","A Promise that resolves with the data","A JSON string","The status code"],correct:1,why:"You must call .json() on the response (which itself returns another Promise)."}},

{id:"p15",title:"async/await: a cleaner syntax",
 idea:"async/await sits on top of Promises but reads top to bottom like ordinary code. Mark the function async, then await a Promise to pause until it resolves without blocking the page. The rule: await works only inside an async function, and it's the default for the rest of the course.",
 body:`${PRE(C_AWAIT)}
 ${RUN(C_AWAIT_RUN,115,"async await output")}<figcaption>(The const URL line is ours, so the code runs.)</figcaption></figure>
 <table><tr><th>Box on the slide</th><th>Text</th></tr>
 <tr><td>Same Promises, easier to read</td><td>async/await sits on top of Promises but reads top to bottom, like ordinary code.</td></tr>
 <tr><td>How it works</td><td>Mark a function async, then await a Promise to pause until it resolves, without blocking the page.</td></tr>
 <tr><td>Rule</td><td>await only works inside an async function. It is the default for the rest of the course.</td></tr></table>
 <p>Compare with the previous part: the same two steps (fetch, then .json()), but the .then() chain became two await lines.</p>
 <h3>Two independent requests: Promise.all (from the worksheet)</h3>
 <p>(Extra) If you need <code>/api/users</code> and <code>/api/posts</code> and neither depends on the other, don't wait for the first to finish before starting the second. Start both together with <code>Promise.all()</code> and await the result.</p>
 ${PRE(C_ALL)}
 ${RUN(C_ALL,185,"Promise.all timing output")}<figcaption>Each request in the demo takes about 500ms: one after the other about 1000ms, together about 500ms.</figcaption></figure>`,
 example:"await is like standing in the queue at the bakery: you wait your turn, but the shop (the page) keeps serving everyone else. Promise.all is sending your brother for bread while you queue for beans: both happen at the same time.",
 mistake:"Using await in an ordinary function without async: a SyntaxError. And thinking await freezes the page; it pauses only that function (without blocking the page).",
 linkback:"The same Promise (part 13) and the same fetch and .json() (part 14), written more clearly.",
 q:{text:"<code>function load() { const r = await fetch(url); }</code> What's wrong?",opts:["Nothing","await inside a function that isn't async","fetch needs .then","It needs var"],correct:1,why:"Rule: await only works inside an async function."}},

{id:"p16",title:"Handling errors with fetch",
 idea:"The trap: fetch() rejects only when the network fails. A 404 or 500 counts as a successful fetch. The fix: check response.ok (true only for 2xx) and throw your own error. try/catch covers both (network and bad status). The full pattern: response.ok, try/catch, finally for cleanup, four UI states, and a technical log for developers plus a clean message for users.",
 body:`<h3>A 404 is not a rejection</h3>
 ${PRE(C_ERR)}
 <table><tr><th>Box</th><th>Text</th></tr>
 <tr><td>The trap</td><td>fetch() rejects only on network failure. A 404 or 500 still counts as a successful fetch.</td></tr>
 <tr><td>The fix</td><td>Check response.ok (true only for 2xx) and throw your own error.</td></tr>
 <tr><td>The safety net</td><td>try/catch covers both network failures and bad statuses. Never assume success.</td></tr></table>
 <p>Try all three cases:</p>
 ${RUN(C_ERR_RUN,330,"fetch error handling demo",H_ERR)}<figcaption>The 404 arrived as an ordinary response, and if (!response.ok) turned it into an error; the network failure reached catch by itself.</figcaption></figure>
 <p>And without the ok check (our experiment): no error, and the code carries on as if all is well:</p>
 ${RUN(C_NAIVE,135,"naive fetch output")}</figure>
 <h3>Production-Safe Fetch (the full pattern)</h3>
 ${PRE(C_SAFE)}
 <table><tr><th>Box</th><th>Text</th></tr>
 <tr><td>Never skip</td><td>response.ok check, try/catch for network and parsing errors, finally for cleanup.</td></tr>
 <tr><td>Four UI states</td><td>Loading, success, empty (no data) and error. Never leave a blank page.</td></tr>
 <tr><td>Two audiences</td><td>Log the technical error for developers; show a clean message to users.</td></tr></table>
 <p>Try the four states (loading shows for half a second before each reply):</p>
 ${RUN(C_SAFE_RUN,270,"production-safe fetch demo",H_SAFE)}<figcaption>users = success, empty = "No users yet.", server error = a clean message for the user and a red technical line for the developer.</figcaption></figure>`,
 example:"fetch is like a postman: they count the job done if they delivered any letter, even one saying \"your application is rejected\" (404). They only fail if the road is cut (network failure). That's why you must open the letter and read it (response.ok).",
 mistake:"Thinking try/catch alone catches a 404. fetch doesn't reject on 404, so nothing reaches catch unless you throw after checking response.ok.",
 linkback:"The families from part 8: response.ok is true only for 2xx. throw/catch builds on the rejected Promise from part 13.",
 q:{text:"An API returned 500 and the code has try/catch but no response.ok check. What happens?",opts:["catch runs by itself","No error; the code continues as if the request succeeded","The browser retries","The Promise stays pending"],correct:1,why:"A 404 or 500 still counts as a successful fetch. You need if (!response.ok) throw."}},

{id:"p17",title:"Sending data: POST with fetch()",
 idea:"fetch's second argument is an options object holding method, headers and body; GET is only the default. The body must be text, so we use JSON.stringify, and Content-Type: application/json tells the server it's JSON. The same response.ok and try/catch checks apply to POST exactly as to GET.",
 body:`${PRE(C_POST)}
 ${RUN(C_POST_RUN,115,"POST output")}<figcaption>The fake server returned 201 Created and (our addition) an echo of the data it received.</figcaption></figure>
 <table><tr><th>Box</th><th>Text</th></tr>
 <tr><td>Options object</td><td>The second argument sets method, headers and body. GET is only the default.</td></tr>
 <tr><td>JSON.stringify</td><td>The body must be text. Content-Type tells the server it is JSON.</td></tr>
 <tr><td>Same checks</td><td>response.ok and try/catch apply to POST exactly as they do to GET.</td></tr></table>
 <p>Note: <code>{ name, message }</code> is shorthand for <code>{ name: name, message: message }</code> (extra). And this request is exactly the one from part 6: <code>POST /api/messages</code>, <code>Content-Type: application/json</code>, and a JSON body.</p>`,
 example:"POST is like sending a parcel: you choose the service (method: \"POST\"), label it \"fragile\" (headers: Content-Type), and box the item (JSON.stringify), because the post office won't carry anything unpacked.",
 mistake:"Sending body: { name, message } without JSON.stringify. The body must be text. And forgetting method: \"POST\" makes the request a GET, because that's the default.",
 linkback:"Exactly the request from part 6, JSON.stringify from part 10, and response.ok from part 16.",
 q:{text:"If you forget <code>method: \"POST\"</code> in the options, the request is:",opts:["Still POST","GET, because it's the default","PUT","An error"],correct:1,why:"GET is only the default: without method, the request is a GET."}},

{id:"p18",title:"Worksheet short answers",
 idea:"Model answers for the Week 6 worksheet's written questions: what happens in await fetch and await response.json, why check response.ok alongside try/catch, an advantage of JSON over XML, and why asynchronous matters.",
 body:`<p>The worksheet header says "5 questions", but 4 are printed. Model answers from the slides:</p>
 <h3>1. Step by step: <code>const response = await fetch(url); const data = await response.json();</code></h3>
 <ol><li><code>fetch(url)</code> starts an HTTP GET request and immediately returns a (pending) Promise.</li>
 <li><code>await</code> pauses only this async function (not the page) until the Promise resolves.</li>
 <li>The Promise resolves with a Response object holding the status and headers, not yet the body. If the network fails, it rejects.</li>
 <li><code>response.json()</code> reads the body and parses it as JSON, returning another Promise.</li>
 <li>The second <code>await</code> waits for it, and <code>data</code> is now an ordinary JavaScript object/array.</li></ol>
 <h3>2. Why check response.ok even with try/catch?</h3>
 <p>Because <code>fetch()</code> rejects only when the network itself fails. A 404 or 500 counts as a successful fetch, so nothing reaches catch. You need <code>if (!response.ok) throw new Error(...)</code> to turn a bad status into an error that catch handles.</p>
 <h3>3. One advantage of JSON over XML</h3>
 <p>JSON is lighter and more compact (no closing tags), and it maps directly onto JavaScript objects and arrays with no special parsing library.</p>
 <h3>4. Why 'asynchronous' matters for a network request</h3>
 <p>The network is slow and unreliable. A synchronous request would freeze the page until the reply arrived. Asynchronously, the request runs in the background and the page stays usable (scrolling, clicking, typing); when the reply arrives, we update only the part that needs it.</p>`,
 example:"Like a well-built essay answer: each question maps to a specific part of the lecture, and the answer gives the English term, the explanation and the reason.",
 mistake:"In question 1, saying fetch returns the data directly. Correct: a Promise, then a Response, then .json()'s second Promise, then the data.",
 linkback:"Question 1: parts 13, 14 and 15. Question 2: part 16. Question 3: part 11. Question 4: part 12.",
 q:{text:"In <code>await response.json()</code>, why is a second await needed?",opts:["It isn't","Because .json() itself returns a Promise","To repeat the request","For response.ok"],correct:1,why:"You must call .json() on the response (which itself returns another Promise)."}}
];

const LECTURE={
key:"web-programming/06",
title:"Web Programming - Week 6",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:6,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 6",
     sub:"HTTP, AJAX &amp; JSON · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 6: HTTP, AJAX &amp; JSON</span> و الـ <span class="en">Week 6 Worksheet</span> (ECU). الكود في الصفحة بيشتغل فعلاً؛ الـ fetch بيكلّم <span class="en">fake server</span> صغير جوه الصفحة عشان يشتغل من غير نت.'},
 en:{title:"Web Programming · Week 6",
     sub:"HTTP, AJAX &amp; JSON · CSC3101 · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 6: HTTP, AJAX &amp; JSON</span> slides and the <span class="en">Week 6 Worksheet</span> (ECU). The code on this page really runs; fetch talks to a small fake server inside the page so it works offline.'}
},
parts:{ar:AR,en:EN},

drills:{
 anat:{choices:[{v:"line",label:{ar:"Request/Status line",en:"Request/status line"}},{v:"hdr",label:"Header"},{v:"body",label:"Body"}],
  ar:[
   {t:"POST /api/messages HTTP/1.1",a:"line",why:"method + path + version."},
   {t:"Content-Type: application/json",a:"hdr",why:"metadata عن شكل الـ body."},
   {t:"{\"name\": \"Ada\", \"message\": \"Hello!\"}",a:"body",why:"الداتا نفسها."},
   {t:"HTTP/1.1 200 OK",a:"line",why:"version + code + reason phrase."},
   {t:"Host: api.example.com",a:"hdr",why:"header."},
   {t:"&lt;html&gt;…&lt;/html&gt; اللي السيرفر رجّعه",a:"body",why:"المحتوى."}],
  en:[
   {t:"POST /api/messages HTTP/1.1",a:"line",why:"Method + path + version."},
   {t:"Content-Type: application/json",a:"hdr",why:"Metadata about the body's format."},
   {t:"{\"name\": \"Ada\", \"message\": \"Hello!\"}",a:"body",why:"The data itself."},
   {t:"HTTP/1.1 200 OK",a:"line",why:"Version + code + reason phrase."},
   {t:"Host: api.example.com",a:"hdr",why:"A header."},
   {t:"The &lt;html&gt;…&lt;/html&gt; the server sent back",a:"body",why:"The content."}]},
 meth:{choices:[{v:"GET",label:"GET"},{v:"POST",label:"POST"},{v:"PUT",label:"PUT"},{v:"PATCH",label:"PATCH"},{v:"DELETE",label:"DELETE"}],
  ar:[
   {t:"تجيب قايمة المستخدمين",a:"GET",why:"Retrieve data."},
   {t:"تبعت رسالة جديدة من الـ contact form",a:"POST",why:"submit data / create."},
   {t:"تغيّر رقم التليفون بس في البروفايل",a:"PATCH",why:"partial update."},
   {t:"تستبدل البروفايل كله ببيانات جديدة كاملة",a:"PUT",why:"replace entirely."},
   {t:"تمسح بوست",a:"DELETE",why:"Remove a resource."}],
  en:[
   {t:"Fetch the list of users",a:"GET",why:"Retrieve data."},
   {t:"Send a new message from the contact form",a:"POST",why:"Submit data / create."},
   {t:"Change only the phone number on a profile",a:"PATCH",why:"Partial update."},
   {t:"Replace the whole profile with a complete new one",a:"PUT",why:"Replace entirely."},
   {t:"Delete a post",a:"DELETE",why:"Remove a resource."}]},
 codes:{choices:[{v:"200",label:"200"},{v:"201",label:"201"},{v:"301",label:"301"},{v:"400",label:"400"},{v:"401",label:"401"},{v:"403",label:"403"},{v:"404",label:"404"},{v:"500",label:"500"}],
  ar:[
   {t:"POST نجح والسيرفر عمل رسالة جديدة",a:"201",why:"Created."},
   {t:"مستخدم مش عامل login بيحاول يفتح صفحة محتاجة login",a:"401",why:"Authentication is required."},
   {t:"مستخدم عامل login بس مش admin بيحاول يفتح صفحة الـ admin",a:"403",why:"Authenticated, but not allowed."},
   {t:"/api/userz (اسم غلط)",a:"404",why:"doesn't exist."},
   {t:"السيرفر وقع بـ exception في الكود بتاعه",a:"500",why:"unexpected error."},
   {t:"بعت JSON ناقص قوس فالسيرفر مش فاهمه",a:"400",why:"malformed."},
   {t:"الصفحة اتنقلت لعنوان جديد للأبد",a:"301",why:"Permanent redirect."},
   {t:"GET رجّع الداتا عادي",a:"200",why:"OK."}],
  en:[
   {t:"A POST succeeded and the server created a new message",a:"201",why:"Created."},
   {t:"A user who isn't logged in opens a page that needs login",a:"401",why:"Authentication is required."},
   {t:"A logged-in user who isn't an admin opens the admin page",a:"403",why:"Authenticated, but not allowed."},
   {t:"/api/userz (a typo)",a:"404",why:"Doesn't exist."},
   {t:"The server crashed with an exception in its code",a:"500",why:"Unexpected error."},
   {t:"You sent JSON missing a bracket and the server can't read it",a:"400",why:"Malformed."},
   {t:"The page moved to a new address for good",a:"301",why:"Permanent redirect."},
   {t:"A GET returned the data normally",a:"200",why:"OK."}]},
 json:{choices:[{v:"Y",label:{ar:"JSON صحيح",en:"Valid JSON"}},{v:"N",label:{ar:"مش JSON صحيح",en:"Not valid JSON"}}],
  ar:[
   {t:"{\"name\": \"Ali\"}",a:"Y",why:"double quotes للـ key والقيمة."},
   {t:"{name: \"Ali\"}",a:"N",why:"الـ key من غير quotes."},
   {t:"{'name': 'Ali'}",a:"N",why:"single quotes."},
   {t:"{\"age\": 28, \"ok\": true, \"nick\": null}",a:"Y",why:"number و boolean و null مسموحين."},
   {t:"{\"skills\": [\"HTML\", \"CSS\"], \"address\": {\"city\": \"Cairo\"}}",a:"Y",why:"arrays و nested objects."}],
  en:[
   {t:"{\"name\": \"Ali\"}",a:"Y",why:"Double quotes for key and value."},
   {t:"{name: \"Ali\"}",a:"N",why:"Unquoted key."},
   {t:"{'name': 'Ali'}",a:"N",why:"Single quotes."},
   {t:"{\"age\": 28, \"ok\": true, \"nick\": null}",a:"Y",why:"Numbers, booleans and null are allowed."},
   {t:"{\"skills\": [\"HTML\", \"CSS\"], \"address\": {\"city\": \"Cairo\"}}",a:"Y",why:"Arrays and nested objects."}]},
 ps:{choices:[{v:"parse",label:"JSON.parse"},{v:"str",label:"JSON.stringify"}],
  ar:[
   {t:"تحضّر الـ body لطلب POST",a:"str",why:"The body must be text."},
   {t:"نص JSON وصل وعايز تقرا .name منه",a:"parse",why:"string → object."},
   {t:"تحفظ object في localStorage (اللي بيشيل نصوص بس)",a:"str",why:"object → string. (شرح إضافي)"},
   {t:"تقرا اللي حفظته في localStorage كـ object تاني",a:"parse",why:"string → object."}],
  en:[
   {t:"Prepare the body for a POST request",a:"str",why:"The body must be text."},
   {t:"JSON text arrived and you want to read .name from it",a:"parse",why:"string → object."},
   {t:"Save an object in localStorage (which stores only strings)",a:"str",why:"object → string. (Extra)"},
   {t:"Read what you saved in localStorage back as an object",a:"parse",why:"string → object."}]},
 prom:{choices:[{v:"pend",label:"pending"},{v:"ful",label:"fulfilled"},{v:"rej",label:"rejected"}],
  ar:[
   {t:"لسه ندهت fetch() والشبكة لسه بتشتغل",a:"pend",why:"still working."},
   {t:"السيرفر رد بـ 200",a:"ful",why:"succeeded, with a result."},
   {t:"السيرفر رد بـ 404",a:"ful",why:"الفخ: fetch بيعتبره نجاح؛ response.ok = false بس."},
   {t:"الإنترنت مقطوع",a:"rej",why:"network failure."},
   {t:"السيرفر رد بـ 500",a:"ful",why:"A 404 or 500 still counts as a successful fetch."}],
  en:[
   {t:"You just called fetch() and the network is still working",a:"pend",why:"Still working."},
   {t:"The server replied 200",a:"ful",why:"Succeeded, with a result."},
   {t:"The server replied 404",a:"ful",why:"The trap: fetch counts it as success; only response.ok is false."},
   {t:"The internet connection is down",a:"rej",why:"Network failure."},
   {t:"The server replied 500",a:"ful",why:"A 404 or 500 still counts as a successful fetch."}]}
},

final:{
ar:[
 {text:"أنهي عائلة status codes معناها غلط من ناحية الـ client؟",opts:["2xx","3xx","4xx","5xx"],correct:2,part:"p8",why:"4xx (Client Error): something is wrong with the request itself."},
 {text:"<code>JSON.parse()</code> بيعمل إيه؟",opts:["بيحوّل object لـ JSON string","بيحوّل JSON string لـ JavaScript object","بيبعت network request","بيعمل validate للـ HTML"],correct:1,part:"p10",why:"converts a JSON-formatted string into a real, usable JavaScript object."},
 {text:"<code>fetch()</code> بيرجّع إيه فوراً لما تنده؟",opts:["الداتا نفسها","Promise","JSON string","undefined دايماً"],correct:1,part:"p13",why:"fetch() returns a Promise immediately."},
 {text:"طلب fetch رجّع 404. إيه اللي بيحصل افتراضياً؟",opts:["الـ Promise بيـ reject لوحده","الـ Promise بيـ resolve عادي؛ و response.ok = false","JSON.parse بيعمل throw على طول","الـ browser بيمنع الطلب"],correct:1,part:"p16",why:"fetch() rejects only on network failure."},
 {text:"محتاج /api/users و /api/posts ومحدش معتمد على التاني. أسرع طريقة:",opts:["await للأول وبعدين await للتاني","Promise.all() على الاتنين و await على النتيجة","setTimeout بينهم","تجيب users مرتين للاحتياط"],correct:1,part:"p15",why:"(شرح إضافي) Promise.all بيبدأ الاتنين مع بعض."},
 {text:"مستخدم عامل login بيحاول يفتح صفحة admin مش مسموحله. أنسب code:",opts:["401 Unauthorized","403 Forbidden","404 Not Found","500 Internal Server Error"],correct:1,part:"p8",why:"403: Authenticated, but not allowed to access this."},
 {text:"تمثيل JSON الصح لـ <code>{ name: \"Ali\" }</code>:",opts:["{ name: \"Ali\" }","{ \"name\": \"Ali\" }","{ 'name': 'Ali' }","(name: \"Ali\")"],correct:1,part:"p9",why:"double quotes for all keys and string values."},
 {text:"ليه JSON حل محل XML في الـ APIs؟",opts:["XML مش بيمثّل arrays خالص","JSON أخف وبيتحوّل مباشرة لـ objects و arrays في JavaScript","JSON معيار W3C و XML لأ","الـ browsers مش بتقرا XML"],correct:1,part:"p11",why:"more compact، maps directly onto native JavaScript data structures."},
 {text:"عشان تستخدم await جوه function لازم تكون:",opts:["promise","async","fetch","defer"],correct:1,part:"p15",why:"await only works inside an async function."},
 {text:"ليه نحط <code>form.noValidate = true</code>؟",opts:["عشان نقفل الـ submit","عشان فحوصات required/pattern بتاعة الـ browser متمنعش الحدث، ورسايلنا احنا تظهر","عشان الـ form يتبعت أسرع","عشان نلغي الـ preventDefault"],correct:1,part:"p1",why:"Native required/pattern checks run first and can block the event."},
 {text:"<code>setInterval(fn, 1000)</code>:",opts:["بيشغّل fn مرة بعد ثانية","بيشغّل fn كل ثانية لحد clearInterval","بيشغّل fn 1000 مرة","بيستنى 1000 ثانية"],correct:1,part:"p4",why:"runs a function repeatedly, every ms milliseconds, until stopped."},
 {text:"تعديل الإيميل بس في بروفايل موجود:",opts:["GET","POST","PUT","PATCH"],correct:3,part:"p7",why:"PATCH: Partially update an existing resource."},
 {text:"في طلب POST بـ fetch، ليه بنستخدم JSON.stringify في الـ body؟",opts:["عشان يتعمل encrypt","لأن الـ body لازم يكون text","عشان الـ method يبقى POST","عشان response.ok"],correct:1,part:"p17",why:"The body must be text. Content-Type tells the server it is JSON."},
 {text:"الـ X في AJAX عملياً النهارده:",opts:["XML دايماً","JSON تقريباً دايماً","XHTML","مفيش"],correct:1,part:"p12",why:"the 'X' is now almost always JSON in practice, but the name stuck."},
 {text:"في الـ Production-Safe Fetch، الـ finally بيُستخدم لـ:",opts:["إعادة الطلب","التنضيف زي showLoading(false)","عرض الداتا","الـ JSON.parse"],correct:1,part:"p16",why:"finally for cleanup: بيشتغل في النجاح والفشل."},
 {text:"الأربع حالات اللي الـ UI لازم يغطيها:",opts:["GET و POST و PUT و DELETE","Loading و success و empty و error","200 و 300 و 400 و 500","pending و fulfilled و rejected و done"],correct:1,part:"p16",why:"Four UI states: Loading, success, empty (no data) and error."}],
en:[
 {text:"Which status code family indicates a client-side error?",opts:["2xx","3xx","4xx","5xx"],correct:2,part:"p8",why:"4xx (Client Error): something is wrong with the request itself."},
 {text:"What does <code>JSON.parse()</code> do?",opts:["Converts an object into a JSON string","Converts a JSON string into a JavaScript object","Sends a network request","Validates HTML"],correct:1,part:"p10",why:"Converts a JSON-formatted string into a real, usable JavaScript object."},
 {text:"What does <code>fetch()</code> return immediately when called?",opts:["The actual data","A Promise","A JSON string","Always undefined"],correct:1,part:"p13",why:"fetch() returns a Promise immediately."},
 {text:"A fetch request gets a 404. What happens by default?",opts:["The Promise rejects automatically","The Promise resolves normally; response.ok is false","JSON.parse throws immediately","The browser blocks the request"],correct:1,part:"p16",why:"fetch() rejects only on network failure."},
 {text:"You need /api/users and /api/posts and neither depends on the other. Fastest approach:",opts:["await the first, then await the second","Wrap both in Promise.all() and await the result","setTimeout between them","Fetch users twice to be safe"],correct:1,part:"p15",why:"(Extra) Promise.all starts both at once."},
 {text:"A logged-in user tries to open an admin page they're not allowed to see. Best code:",opts:["401 Unauthorized","403 Forbidden","404 Not Found","500 Internal Server Error"],correct:1,part:"p8",why:"403: authenticated, but not allowed to access this."},
 {text:"The correct JSON for <code>{ name: \"Ali\" }</code>:",opts:["{ name: \"Ali\" }","{ \"name\": \"Ali\" }","{ 'name': 'Ali' }","(name: \"Ali\")"],correct:1,part:"p9",why:"Double quotes for all keys and string values."},
 {text:"Why did JSON replace XML for web APIs?",opts:["XML can't represent arrays at all","JSON is lighter and maps directly onto JavaScript objects and arrays","JSON is a W3C standard and XML isn't","Browsers can't parse XML"],correct:1,part:"p11",why:"More compact, and maps directly onto native JavaScript data structures."},
 {text:"To use await inside a function, the function must be:",opts:["promise","async","fetch","defer"],correct:1,part:"p15",why:"await only works inside an async function."},
 {text:"Why set <code>form.noValidate = true</code>?",opts:["To disable submit","So the browser's required/pattern checks don't block the event, and our own messages show","So the form sends faster","To cancel preventDefault"],correct:1,part:"p1",why:"Native required/pattern checks run first and can block the event."},
 {text:"<code>setInterval(fn, 1000)</code>:",opts:["Runs fn once after a second","Runs fn every second until clearInterval","Runs fn 1000 times","Waits 1000 seconds"],correct:1,part:"p4",why:"Runs a function repeatedly, every ms milliseconds, until stopped."},
 {text:"Changing only the email on an existing profile:",opts:["GET","POST","PUT","PATCH"],correct:3,part:"p7",why:"PATCH: partially update an existing resource."},
 {text:"In a fetch POST, why use JSON.stringify for the body?",opts:["To encrypt it","Because the body must be text","To make the method POST","For response.ok"],correct:1,part:"p17",why:"The body must be text. Content-Type tells the server it is JSON."},
 {text:"The X in AJAX, in practice today, is:",opts:["Always XML","Almost always JSON","XHTML","Nothing"],correct:1,part:"p12",why:"The 'X' is now almost always JSON in practice, but the name stuck."},
 {text:"In Production-Safe Fetch, finally is used for:",opts:["Retrying the request","Cleanup like showLoading(false)","Showing the data","JSON.parse"],correct:1,part:"p16",why:"finally for cleanup: it runs on success and failure."},
 {text:"The four states a UI must cover:",opts:["GET, POST, PUT and DELETE","Loading, success, empty and error","200, 300, 400 and 500","pending, fulfilled, rejected and done"],correct:1,part:"p16",why:"Four UI states: loading, success, empty (no data) and error."}]
},

keyPoints:{
ar:[
 "Validation: submit listener + preventDefault أول سطر + form.noValidate = true؛ اقرا element.value؛ اجمع كل المشاكل؛ span لكل خانة بـ textContent وامسحه لما تتصلّح.",
 "setTimeout مرة بعد ms؛ setInterval كل ms لحد clearInterval(id)؛ الوحدة milliseconds.",
 "Request = request line (method path version) + headers + body اختياري (POST/PUT/PATCH). Response = status line (version code reason) + headers + body.",
 "GET يجيب، POST ينشئ، PUT يستبدل كله، PATCH يعدّل جزء، DELETE يمسح.",
 "اقرا أول رقم: 2xx نجاح، 3xx redirect، 4xx غلطتك، 5xx غلطة السيرفر. 200 و 201 و 301/302 و 400 و 401 (مين انت؟) و 403 (ممنوع) و 404 و 500.",
 "JSON نص بـ double quotes، language-independent. JSON.parse: string → object؛ JSON.stringify: object → string. كسب XML لأنه أخف وبيتحوّل لـ objects مباشرة.",
 "AJAX = داتا من غير reload، في الخلفية. Promise: pending / fulfilled / rejected. fetch بيرجّع Promise ← Response ← .json() Promise تاني ← الداتا. await جوه async بس.",
 "fetch مش بيـ reject مع 404/500: شيك response.ok و throw، و try/catch/finally، و 4 حالات UI. POST: { method, headers: Content-Type, body: JSON.stringify(...) }."],
en:[
 "Validation: submit listener + preventDefault as the first line + form.noValidate = true; read element.value; collect all problems; one span per field via textContent, cleared when fixed.",
 "setTimeout once after ms; setInterval every ms until clearInterval(id); the unit is milliseconds.",
 "Request = request line (method path version) + headers + optional body (POST/PUT/PATCH). Response = status line (version code reason) + headers + body.",
 "GET retrieves, POST creates, PUT replaces entirely, PATCH updates partly, DELETE removes.",
 "Read the first digit: 2xx success, 3xx redirect, 4xx your fault, 5xx the server's. 200, 201, 301/302, 400, 401 (who are you?), 403 (not allowed), 404, 500.",
 "JSON is text with double quotes, language-independent. JSON.parse: string → object; JSON.stringify: object → string. It beat XML by being lighter and mapping straight onto objects.",
 "AJAX = data without a reload, in the background. Promise: pending / fulfilled / rejected. fetch returns a Promise → Response → .json()'s second Promise → the data. await only inside async.",
 "fetch doesn't reject on 404/500: check response.ok and throw, use try/catch/finally, cover 4 UI states. POST: { method, headers: Content-Type, body: JSON.stringify(...) }."]
},

glossary:[
 ["noValidate","بيقفل فحوصات الـ browser عشان رسايلك تظهر","Turns off the browser's checks so your messages show"],
 ["element.value","قيمة الخانة (input / textarea / select)","A field's value (input / textarea / select)"],
 ["trim()","بيشيل المسافات من الأول والآخر","Removes spaces at both ends"],
 ["includes()","true لو النص فيه الجزء ده","true if the text contains the given part"],
 ["setTimeout / setInterval","مرة بعد تأخير / كل فترة","Once after a delay / repeatedly"],
 ["clearInterval(id)","بيوقف interval بالـ ID بتاعه","Stops an interval by its ID"],
 ["Request line","method + path + protocol version","method + path + protocol version"],
 ["Status line","version + status code + reason phrase","version + status code + reason phrase"],
 ["Header","metadata زي Host و Content-Type","Metadata like Host and Content-Type"],
 ["Content-Type","بيقول الـ body نوعه إيه (application/json)","Says what format the body is (application/json)"],
 ["GET / POST / PUT / PATCH / DELETE","يجيب / ينشئ / يستبدل / يعدّل جزء / يمسح","Retrieve / create / replace / partly update / remove"],
 ["Status code families","1xx معلومة، 2xx نجاح، 3xx redirect، 4xx client، 5xx server","1xx info, 2xx success, 3xx redirect, 4xx client, 5xx server"],
 ["401 vs 403","محتاج login / عامل login بس ممنوع","Needs login / logged in but not allowed"],
 ["JSON","format نصي للداتا بـ double quotes","A text data format with double quotes"],
 ["JSON.parse / JSON.stringify","string → object / object → string","string → object / object → string"],
 ["XML","format قديم مبني على tags، الـ X في AJAX","Older tag-based format, the X in AJAX"],
 ["AJAX","داتا من السيرفر من غير reload للصفحة","Server data without reloading the page"],
 ["Asynchronous","في الخلفية والصفحة شغالة","In the background while the page keeps working"],
 ["Promise","قيمة لسه مش جاهزة: pending / fulfilled / rejected","A not-yet-ready value: pending / fulfilled / rejected"],
 ["fetch()","بيبعت HTTP request ويرجّع Promise","Sends an HTTP request and returns a Promise"],
 ["Response object","الـ status والـ headers؛ الـ body بـ .json()","Status and headers; body via .json()"],
 ["async / await","function بتستنى Promises وتتقري من فوق لتحت","A function that waits on Promises, read top to bottom"],
 ["response.ok","true بس للـ 2xx","true only for 2xx"],
 ["try / catch / finally","امسك الـ errors / نضّف في الآخر","Catch errors / clean up at the end"],
 ["Promise.all","يبدأ كذا Promise مع بعض ويستنى الكل","Starts several Promises together and waits for all"],
 ["Options object","method و headers و body في fetch","method, headers and body for fetch"]
],

tables:[
 {title:{ar:"HTTP Methods",en:"HTTP methods"},head:{ar:["Method","Typical Use"],en:["Method","Typical Use"]},en:[0,1],
  rows:[["GET","Retrieve data, no side effects"],["POST","Create a new resource / submit data"],["PUT","Replace an existing resource entirely"],["PATCH","Partially update an existing resource"],["DELETE","Remove a resource"]]},
 {title:{ar:"Status codes",en:"Status codes"},head:{ar:["Code","Meaning"],en:["Code","Meaning"]},en:[0,1],
  rows:[["200 OK","Request succeeded"],["201 Created","A new resource was successfully created"],["301 / 302","Permanent / temporary redirect"],["400 Bad Request","The request was malformed or invalid"],["401 Unauthorized","Authentication is required or has failed"],["403 Forbidden","Authenticated, but not allowed to access this"],["404 Not Found","The requested resource doesn't exist"],["500 Internal Server Error","The server encountered an unexpected error"]]},
 {title:{ar:"fetch خطوة بخطوة",en:"fetch step by step"},head:{ar:["الخطوة","النتيجة"],en:["Step","Result"]},en:[0],
  rows:[["fetch(url)",{ar:"Promise (pending)",en:"Promise (pending)"}],["await fetch(url)",{ar:"Response: status و headers",en:"Response: status and headers"}],["response.ok",{ar:"true للـ 2xx بس",en:"true only for 2xx"}],["response.json()",{ar:"Promise تاني",en:"Another Promise"}],["await response.json()",{ar:"الداتا (object / array)",en:"The data (object / array)"}]]}
]
};
