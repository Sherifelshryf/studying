/* Web & Network Programming (CSC3101) · Week 5 · JavaScript Fundamentals & the DOM
   Source: "Lecture 5/CSC3101_Week05_Lecture.pdf" (31 slides) + "CSC3101_Week05_Worksheet.pdf". */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;
/* RUN: the code really runs in a sandboxed frame; console.log and errors print inside it, under any demo HTML. */
const RUN_HEAD=`<body style="font:14px/1.5 ui-monospace,Consolas,monospace;margin:8px;color:#111;background:#fff">`+
 `<style>#log div{white-space:pre-wrap}.card{display:inline-block;border:1px solid #bbb;border-radius:6px;padding:2px 8px;margin:2px;font-family:system-ui}`+
 `button,input{font:14px system-ui;margin:2px}.alert-box{display:none;padding:6px 10px;border-radius:6px;background:#eef;font-family:system-ui}`+
 `.alert-box.error{background:#fde2e2;color:#a00;border:1px solid #e99}#out{font-family:system-ui;border:1px dashed #aaa;padding:4px 8px;margin:4px 0;min-height:1.5em}</style>`+
 `<script>(function(){function f(v){if(v&&v.nodeType===1)return "<"+v.tagName.toLowerCase()+(v.id?' id="'+v.id+'"':"")+">";`+
 `return typeof v==="string"?v:(v&&typeof v==="object")?JSON.stringify(v):String(v)}`+
 `function add(t,c){var l=document.getElementById("log");if(!l){l=document.createElement("div");l.id="log";document.body.appendChild(l)}`+
 `var d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;l.appendChild(d)}`+
 `console.log=function(){add([].map.call(arguments,f).join(" "))};`+
 `window.onerror=function(m){add(String(m),"#c00000");return true}})()<\/script>`;
const RUN=(code,h,label,html="",forms=false)=>`<figure class="fig"><iframe title="${label}" sandbox="allow-scripts${forms?" allow-forms":""}" loading="lazy" srcdoc="${escH(RUN_HEAD+html+"<div id=\"log\"></div><script>"+code+"<\/script></body>").replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;

/* ---------- code from the slides ---------- */
const C_CONSOLE=`console.log("Hello, JavaScript!");
console.log(2 + 2);

// Open DevTools,
// then the Console tab.`;
const C_LETCONST=`let score = 0;
score = score + 10;
// OK: let can change

const pi = 3.14159;
// pi = 3.14;
// ^ this would cause an error`;
const C_PI=`const pi = 3.14159;
console.log(pi);
pi = 3.14;   // the line the slide comments out
console.log(pi);`;
const C_TYPES=`let name = "Ada";
let age = 28;
let isStudent = true;
let nickname;
// undefined
let middleName = null;
// intentionally empty`;
const C_TYPES_RUN=C_TYPES+`

console.log(typeof name, typeof age, typeof isStudent);
console.log(nickname, middleName);`;
const C_TPL=`let name = "Ada";
let age = 28;

// Old way
console.log("Hi " + name +
  ", you are " + age);

// Template literal
console.log(
  \`Hi \${name}, you are
\${age}\`);`;
const C_OBJ=`const student = {
  id: 1205,
  name: "Alex",
  year: 3,
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(student.name);
console.log(student.skills[0]);

for (const skill of student.skills) {
  console.log(\`Skill: \${skill}\`);
}`;
const C_EQ=`console.log("5" == 5);
// true (coerces types)

console.log("5" === 5);
// false (different types)

console.log(5 !== 3);   // true
console.log(5 !== 5);   // false

console.log(5 === 5); // true`;
const C_LOGIC=`let age = 20;
let hasID = true;

console.log(age >= 18 && hasID);
// true
console.log(age < 13 || age > 65);
// false
console.log(!hasID);
// false`;
const C_IF=`let grade = 85;

if (grade >= 90) {
  console.log("A");
} else if (grade >= 80) {
  console.log("B");
} else {
  console.log("C or below");
}`;
const C_SWITCH=`let day = "Mon";

switch (day) {
  case "Mon":
    console.log("Lecture day");
    break;
  case "Wed":
    console.log("Lab day");
    break;
  default:
    console.log("No class");
}`;
const C_FALL=`let day = "Mon";
switch (day) {
  case "Mon":
    console.log("Lecture day");   // no break here
  case "Wed":
    console.log("Lab day");
    break;
  default:
    console.log("No class");
}`;
const C_FOR=`for (let i = 1; i <= 5; i++) {
  console.log(\`Count: \${i}\`);
}
// prints Count: 1 through Count: 5`;
const C_WHILE=`let count = 0;
while (count < 3) {
  console.log(\`Run \${count}\`);
  count++;
  // essential!
}`;
const C_DECL=`function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet("Ada");
greet("Sam");`;
const C_EXPR=`// Function expression
const greet = function(name) {
  console.log(\`Hello, \${name}!\`);
};

// Arrow function
const square = (n) => n * n;
console.log(square(5)); // 25`;
const C_EXPR_RUN=C_EXPR+`

greet("Ada");`;
const C_HOIST=`sayHi();                 // works: declarations are hoisted
function sayHi() { console.log("Hi from a declaration"); }

sayBye();                // fails: the expression isn't defined yet
const sayBye = function() { console.log("Bye"); };`;
const C_RET=`function add(a, b) {
  return a + b;
}

let result = add(3, 4);
console.log(result);
// 7, not undefined`;
const C_RET_BAD=`function addLog(a, b) {
  console.log(a + b);   // only displays it
}

let result = addLog(3, 4);
console.log(result);`;
const C_SCOPE=`function calculateTotal() {
  let total = 0;
  // only visible in here
  total += 10;
  return total;
}

console.log(total);
// Error: total is not
// defined here`;
const C_SELECT=`const title =
document.getElementById("pageTitle");

const firstCard =
document.querySelector(".card");

const allCards =
document.querySelectorAll(".card");

console.log(allCards.length);`;
const H_SELECT=`<h3 id="pageTitle" style="margin:0 0 4px;font-family:system-ui">My page</h3><span class="card">card 1</span><span class="card">card 2</span><span class="card">card 3</span>`;
const C_TEXT=`const msg =
document.querySelector("#status");

msg.textContent =
  "Form submitted successfully!";
// Safe: plain text, not markup`;
const H_TEXT=`<p id="status" style="font-family:system-ui;margin:4px 0">Waiting...</p>`;
const H_TEXT2=`<input id="inp" value="<b>bold?</b> <img src=x onerror=alert(1)>" style="width:95%"><br><button id="t">textContent</button><button id="h">innerHTML</button><div id="out"></div>`;
const C_TEXT2=`const out = document.querySelector("#out");
const inp = document.querySelector("#inp");
document.querySelector("#t").addEventListener("click", function () {
  out.textContent = inp.value;   // shown as plain text
});
document.querySelector("#h").addEventListener("click", function () {
  out.innerHTML = inp.value;     // parsed as HTML: tags become real elements
  console.log("innerHTML created", out.children.length, "element(s)");
});`;
const C_STYLE=`const box =
document.querySelector(".alert-box");

box.style.display = "block";
// direct style

box.classList.add("error");
// preferred approach`;
const H_STYLE=`<div class="alert-box">Please fill in your email.</div><button id="tg">classList.toggle("error")</button>`;
const C_STYLE_RUN=C_STYLE+`

document.querySelector("#tg").addEventListener("click", function () {
  box.classList.toggle("error");
  console.log("has error class:", box.classList.contains("error"));
});`;
const C_CLICK=`const button =
document.querySelector("#saveBtn");

button.addEventListener("click",
  function () {
    console.log("Button was clicked!");
  });`;
const H_CLICK=`<button id="saveBtn">Save</button> <input id="name" placeholder="type here (input event)">`;
const C_CLICK_RUN=C_CLICK+`

document.querySelector("#name").addEventListener("input", function () {
  console.log("input:", this.value);
});`;
const C_SUBMIT=`form.addEventListener("submit",
  function (event) {
    event.preventDefault();
    // stop the page reloading

    console.log("Submitted by:",
                event.target);
  });`;
const H_SUBMIT=`<form id="contact" style="font-family:system-ui"><input name="email" placeholder="email"> <button>Send</button></form>`;
const C_SUBMIT_RUN=`const form = document.querySelector("#contact");
`+C_SUBMIT;

/* ---------- figures ---------- */
const FIG_PILLARS=`<figure class="fig"><table>
<tr><th>Layer</th><th>Example on the slide</th><th>Role</th></tr>
<tr><td><strong>HTML</strong>: structure</td><td><code>&lt;button&gt;Buy&lt;/button&gt;</code></td><td>What is on the page.</td></tr>
<tr><td><strong>CSS</strong>: presentation</td><td><code>button { color: white; }</code></td><td>How it looks.</td></tr>
<tr><td><strong>JavaScript</strong>: behavior</td><td><code>if (stock &gt; 0) { buy(); }</code></td><td>What it does, and when.</td></tr></table>`;
const SVG_DOM=`<svg viewBox="0 0 520 210" width="100%" role="img" aria-label="HTML parsed into a DOM tree">
<g font-family="ui-monospace,monospace" font-size="12">
<rect x="6" y="20" width="190" height="110" rx="8" fill="var(--accent-soft)" stroke="currentColor"/>
<text x="16" y="14" fill="currentColor" font-family="system-ui" font-weight="700">HTML</text>
<text x="16" y="44" fill="currentColor">&lt;form&gt;</text>
<text x="28" y="64" fill="currentColor">&lt;input id="email"&gt;</text>
<text x="28" y="84" fill="currentColor">&lt;button&gt;...</text>
<text x="16" y="104" fill="currentColor">&lt;/form&gt;</text>
<path d="M204 75 H 248" stroke="currentColor" stroke-width="2" marker-end="url(#ar5)"/>
<text x="268" y="14" fill="currentColor" font-family="system-ui" font-weight="700">DOM tree</text>
<g stroke="currentColor" fill="none"><path d="M290 36 V150 M290 58 H306 M306 58 V128 M306 80 H322 M306 102 H322 M322 102 V146 M322 124 H338 M322 146 H338"/></g>
<rect x="272" y="24" width="40" height="20" rx="4" fill="currentColor"/><text x="280" y="38" fill="var(--bg,#fff)">html</text>
<rect x="306" y="48" width="40" height="20" rx="4" fill="currentColor"/><text x="312" y="62" fill="var(--bg,#fff)">body</text>
<rect x="322" y="70" width="28" height="20" rx="4" fill="var(--accent-soft)" stroke="currentColor"/><text x="328" y="84" fill="currentColor">h1</text>
<rect x="322" y="92" width="40" height="20" rx="4" fill="var(--accent-soft)" stroke="currentColor"/><text x="327" y="106" fill="currentColor">form</text>
<rect x="338" y="114" width="96" height="20" rx="4" fill="#c00000"/><text x="344" y="128" fill="#fff">input#email</text>
<rect x="338" y="136" width="58" height="20" rx="4" fill="var(--accent-soft)" stroke="currentColor"/><text x="344" y="150" fill="currentColor">button</text>
<rect x="6" y="172" width="508" height="32" rx="6" fill="#c00000"/>
<text x="16" y="192" fill="#fff">document.querySelector("#email")</text>
<text x="262" y="192" fill="#fff" font-family="system-ui">selects a node, reads it, changes it. The page redraws.</text>
</g>
<defs><marker id="ar5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="currentColor"/></marker></defs>
</svg>`;
const SVG_EVENTS=`<svg viewBox="0 0 360 250" width="100%" style="max-width:420px" role="img" aria-label="Event loop steps">
<g font-family="system-ui" font-size="13">
${[["1","Page loads, code registers listeners","addEventListener(\"click\", handler)","currentColor"],
   ["2","Code waits","nothing runs; the browser is idle","#6b7280"],
   ["3","User acts","click, key press, submit","#0f766e"],
   ["4","Handler runs","your function reacts, then waits again","#c00000"]].map(([n,a,b,c],i)=>
 `<rect x="4" y="${4+i*62}" width="352" height="48" rx="8" fill="var(--accent-soft)" stroke="currentColor"/>
  <circle cx="30" cy="${28+i*62}" r="14" fill="${c}"/><text x="30" y="${33+i*62}" text-anchor="middle" fill="#fff" font-weight="700">${n}</text>
  <text x="54" y="${24+i*62}" fill="currentColor" font-weight="700">${a}</text>
  <text x="54" y="${42+i*62}" fill="currentColor" font-size="11">${escH(b)}</text>`+
 (i<3?`<path d="M180 ${53+i*62} v8" stroke="currentColor" stroke-width="2"/>`:"")).join("")}
</g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ JavaScript: الركن التالت",
 idea:"JavaScript هي scripting language بتضيف interactivity و logic للصفحة، وهي الركن التالت جنب HTML (structure) و CSS (presentation). ملهاش أي علاقة بـ Java، وهي interpreted: الـ browser بيشغّل الكود على طول من غير compilation.",
 body:`<p>أول سلايد في الأسبوع (Week 5 at a glance) بيلخّص كل حاجة:</p>
 <ul><li><strong>Core concepts</strong>: الـ variables بتخزن قيم، والـ operators بتحوّلها، والـ conditions بتقرر، والـ loops بتكرر، والـ functions بتلم الـ logic في حتة واحدة.</li>
 <li><strong>Debugging habit</strong>: استخدم <code>console.log</code> عن قصد، واتأكد من الـ type والـ value لما الناتج يطلع غير اللي متوقعه.</li>
 <li><strong>You will build</strong>: calculator و grade functions، وبعدين contact form بيعمل validation وانت بتكتب (live).</li>
 <li><strong>Watch out</strong>: <code>console.log</code> بدل <code>return</code>، و <code>==</code> بدل <code>===</code>، ونسيان <code>preventDefault()</code>.</li>
 <li><strong>By the end of the week</strong>: اكتب logic نضيف في الـ console الأول، وبعدين استخدمه عشان تتحكم في الصفحة.</li></ul>
 <p>والصورة في السلايد بتمشي الخطوات بالترتيب، وعنوانها <bdi dir="ltr">"Small concepts. Big possibilities."</bdi>:</p>
 <p dir="ltr"><code>Variables → Data Types → Operators → Conditions → Loops → Functions</code></p>
 <h3>What Is JavaScript?</h3>
 <ul><li>JavaScript is a <strong>scripting language</strong> that adds <strong>interactivity and logic</strong> to web pages: the third pillar alongside HTML (structure) and CSS (presentation).</li>
 <li>رغم تشابه الاسم، JavaScript و Java لغتين ملهمش علاقة ببعض، شركات مختلفة عملتهم لأغراض مختلفة.</li>
 <li><strong>JavaScript is interpreted</strong>: الـ browser بيشغّل الكود بتاعك مباشرة، من غير خطوة compilation منفصلة.</li>
 <li>JavaScript تقدر تقرا وتكتب محتوى الـ HTML، وتتفاعل مع أحداث المستخدم (events)، وتعمل validation للداتا، وتكلّم السيرفرات.</li></ul>
 <p>السلايد بيرسم التلات طبقات جنب بعض:</p>
 ${FIG_PILLARS}<figcaption>نفس الزرار: HTML بتحطه، و CSS بيلوّنه، و JavaScript بتقرر يحصل إيه لما تدوس عليه.</figcaption></figure>`,
 example:"محل: HTML هو الرفوف والبضاعة (إيه الموجود)، CSS هو الديكور والإضاءة (شكله إيه)، و JavaScript هو الكاشير: لو المنتج موجود في المخزن (stock &gt; 0) يبيعهولك، لو مش موجود يقولك خلص.",
 mistake:"افتكار إن JavaScript نسخة مبسطة من Java. السلايد صريح: unrelated languages, developed by different companies. التشابه في الاسم بس.",
 linkback:"Lab 4 (جزء 1) قال نفس الكلام: interpreted ومن غير compilation. و Week 4 كانت عن CSS (الركن التاني)، والأسبوع ده الركن التالت.",
 q:{text:"في تقسيمة السلايد، <code>if (stock &gt; 0) { buy(); }</code> تبع أنهي طبقة؟",opts:["HTML: structure","CSS: presentation","JavaScript: behavior","Java: compilation"],correct:2,why:"JavaScript = behavior: What it does, and when. الشرط والفعل logic، مش شكل ولا محتوى."}},

{id:"p2",title:"الـ JavaScript بتتحط فين",
 idea:"3 أماكن: Inline جوه attribute زي onclick (سريع بس صعب تصلّحه، ابعد عنه)، Internal في &lt;script&gt; جوه الصفحة (لحاجات صغيرة)، و External في ملف <code>.js</code> بـ &lt;script src&gt; (المُفضّل، وده اللي هنستخدمه طول الترم). وحط الـ &lt;script&gt; قبل &lt;/body&gt; أو استخدم defer عشان الـ HTML يتحمّل الأول.",
 body:`<table><tr><th>النوع</th><th>مثال السلايد</th><th>بيأثر على</th><th>الحكم</th></tr>
 <tr><td><strong>1. Inline</strong></td><td><code>&lt;button onclick="go()"&gt;</code></td><td>one element</td><td>quick, but hard to maintain: ابعد عنه، زي الـ inline CSS بالظبط</td></tr>
 <tr><td><strong>2. Internal</strong></td><td><code>&lt;script&gt; console.log('hi'); &lt;/script&gt;</code></td><td>one page</td><td>كويس لـ snippets صغيرة خاصة بالصفحة دي</td></tr>
 <tr><td><strong>3. External</strong> (USE THIS)</td><td><code>&lt;script src="script.js"&gt;&lt;/script&gt;</code></td><td>every page</td><td>recommended: reusable و cacheable، وده اللي هنستخدمه طول الترم</td></tr></table>
 ${PRE(`  ...page content...
  <script src="script.js"></script>
</body>`)}
 <p>القاعدة المهمة: حط الـ <code>&lt;script&gt;</code> tag <strong>قبل <code>&lt;/body&gt;</code> على طول</strong> (أو استخدم الـ <code>defer</code> attribute). كده الـ HTML بيتحمّل كله قبل ما الـ JavaScript تحاول تتعامل معاه ("Place it just before &lt;/body&gt; (or use defer) so the HTML exists first").</p>
 <p><strong>ليه؟</strong> الـ browser بيقرا الصفحة من فوق لتحت. لو السكريبت في الـ head وبيدوّر على <code>#email</code>، الـ input لسه ما اتعملش، فـ <code>querySelector</code> هيرجّع <code>null</code> والكود يقع.</p>`,
 example:"زي ما تيجي تظبط الكراسي في قاعة فرح قبل ما الكراسي توصل: مش هتلاقي حاجة تظبطها. السكريبت لازم ييجي بعد ما الـ HTML (الكراسي) يبقى موجود.",
 mistake:"افتكار إن مكان الـ &lt;script&gt; مش فارق. لو في الـ head من غير defer، الكود بيشتغل قبل ما الـ elements تتعمل، فـ getElementById أو querySelector بيرجّعوا null.",
 linkback:"Lab 4 (جزء 2) ورّانا &lt;script src&gt; في الـ head. هنا بقى عندنا سبب نحطه قبل &lt;/body&gt;. ونفس تقسيمة inline/internal/external بتاعة CSS (Lab 2).",
 q:{text:"سكريبت في الـ &lt;head&gt; (من غير defer) بيعمل <code>document.querySelector(\"#email\")</code>، والـ input تحت في الـ body. هيحصل إيه؟",opts:["هيلاقيه عادي","هيرجّع null لأن الـ HTML لسه ما اتحمّلش","الـ browser هيأجّل السكريبت لوحده","Syntax error"],correct:1,why:"الـ HTML لسه ما اتقريش لحد الـ input، فمفيش element. الحل: قبل &lt;/body&gt; أو defer."}},

{id:"p3",title:"الـ Console: أول أداة",
 idea:"<code>console.log()</code> بيطبع قيمة في الـ Console بتاع DevTools، وده أداة الـ debugging الأساسية من النهارده. اطبع variables ونتايج functions ورسايل progress عشان تشوف الكود بيعمل إيه بالظبط. وتقدر تكتب JavaScript في الـ Console مباشرة من غير ملف.",
 body:`<ul><li><code>console.log()</code> prints a value to the browser's <strong>DevTools Console</strong>: your primary debugging tool from today onward.</li>
 <li>استخدمه كتير وانت بتتعلم: اطبع الـ variables ونتايج الـ functions ورسايل الـ progress عشان تشوف الكود بيعمل إيه بالظبط.</li>
 <li>الـ Console panel كمان بيخليك تكتب JavaScript وتشغّلها مباشرة من غير ملف خالص: ممتاز للتجارب السريعة.</li>
 <li>في Part A من الـ lab هنعتمد على <code>console.log()</code> قبل ما نلمس الـ DOM في Part B.</li></ul>
 ${PRE(C_CONSOLE)}
 ${RUN(C_CONSOLE,60,"console output")}<figcaption>الناتج شغال فعلاً: النص، وبعده 4 (الـ 2 + 2 اتحسبت).</figcaption></figure>
 <p>عشان تفتح الـ Console في الـ browser: <code>F12</code> أو <code>Ctrl+Shift+I</code> (على الـ Mac <code>Cmd+Option+I</code>)، وبعدين تبويب Console (شرح إضافي).</p>`,
 example:"console.log زي الترمومتر للدكتور: مش علاج، بس من غيره بتخمّن. بدل ما تقول \"الكود مش شغال\"، تطبع القيمة وتشوف بنفسك هي إيه.",
 mistake:"افتكار إن console.log بيظهر للمستخدم في الصفحة. بيظهر في الـ DevTools Console بس، والمستخدم العادي عمره ما هيشوفه. وكمان console.log مش بيرجّع قيمة (جزء 11).",
 linkback:"Lab 4 (جزء 3) حط console.log في جدول طرق الـ output الأربعة. هنا بقى الأداة الأساسية.",
 q:{text:"<code>console.log(2 + 2);</code> بيطبع إيه؟",opts:["2 + 2","4","\"4\"","22"],correct:1,why:"الـ expression بيتحسب الأول (2 + 2 = 4)، وبعدين القيمة بتتطبع. \"22\" تحصل لو الاتنين strings."}},

{id:"p4",title:"تعريف المتغيرات: let و const",
 idea:"let لمتغير هيتغير بعدين. const لمتغير مش هيتعاد تعيينه، وهو الـ default: استخدمه دايماً وغيّر لـ let بس لما تعرف إنك هتحتاج reassignment. و var الطريقة القديمة بقواعد scope ملخبطة، فابعد عنها في الكود الجديد. والأسماء case-sensitive وبتتكتب camelCase.",
 body:`<ul><li><strong>let</strong> declares a variable that can be reassigned later: use it for values that will change.</li>
 <li><strong>const</strong> declares a variable that cannot be reassigned after its initial value: <strong>use it by default</strong>, and only switch to let when you know reassignment is needed.</li>
 <li><strong>var</strong> is the old way of declaring variables; it has confusing scoping rules and should be avoided in new code.</li>
 <li>أسماء المتغيرات case-sensitive، والعُرف إنها تتكتب <strong>camelCase</strong>: <code>firstName</code>، <code>totalPrice</code>.</li></ul>
 ${PRE(C_LETCONST)}
 <p>جرّب السطر اللي السلايد عامله comment (الكود شغال فعلاً):</p>
 ${PRE(C_PI)}
 ${RUN(C_PI,90,"const reassignment output")}<figcaption>أول console.log اشتغل، وبعدين TypeError لما حاولنا نغيّر الـ const، فالسطر الأخير ما اتنفذش.</figcaption></figure>
 <h3>let ولا const؟</h3>
 <div class="drill" data-drill="decl"></div>`,
 example:"const زي رقمك القومي: بيتكتب مرة ومبيتغيرش. let زي رصيد المحفظة: بيتغير كل يوم. لو مش متأكد، ابدأ بـ const؛ لو احتجت تغيّره الـ browser هيقولك بـ error، ساعتها حوّله let.",
 mistake:"افتكار إن let هو الاختيار العادي و const للحالات الخاصة. السلايد بيقول العكس: const by default، و let بس لما تحتاج reassignment.",
 linkback:"Lab 4 (جزء 16 و 17) شرح let و const و var بالتفصيل (block scope، hoisting). المحاضرة بتضيف القاعدة العملية: const الأول.",
 q:{text:"عداد بيزيد كل ما المستخدم يدوس زرار. تعرّفه بإيه؟",opts:["const، لأنه الـ default","let، لأن قيمته هتتعاد تعيينها","var، لأنه أسرع","مش محتاج تعريف"],correct:1,why:"العداد هيتغير (count = count + 1)، وده reassignment. const هيعمل TypeError."}},

{id:"p5",title:"الـ Primitive Data Types و Template Literals",
 idea:"String نص بين علامات تنصيص (double أو single أو backticks)، Number واحد للصحيح والعشري، Boolean true أو false، و undefined (اتعرّف ومتحطش فيه قيمة) و null (فاضي عن قصد). والـ template literal بـ backticks و ${...} بيدخّل قيم جوه النص، وأنضف من الـ + وبيدعم أكتر من سطر.",
 body:`<h3>Primitive Data Types</h3>
 <table><tr><th>Type</th><th>من السلايد</th></tr>
 <tr><td class="en">String</td><td>text, written in quotes: <code>"hello"</code>، <code>'hello'</code>، أو <code>\`hello\`</code></td></tr>
 <tr><td class="en">Number</td><td>الأعداد الصحيحة والعشرية نوع واحد في JavaScript: <code>42</code>، <code>3.14</code>، <code>-7</code></td></tr>
 <tr><td class="en">Boolean</td><td>قيمتين بالظبط، true أو false: أساس كل condition و comparison</td></tr>
 <tr><td class="en">undefined</td><td>variable اتعرّف بس لسه ما اتحطش فيه قيمة</td></tr>
 <tr><td class="en">null</td><td>intentionally 'no value': فاضي عن قصد</td></tr></table>
 <p>الاتنين الأخيرين نوعين مختلفين ولهم معنى: both distinct, meaningful absence-of-value types.</p>
 ${PRE(C_TYPES)}
 ${RUN(C_TYPES_RUN,64,"types output")}<figcaption>(سطرين الـ console.log مضافين مننا عشان نشوف الأنواع والقيم.)</figcaption></figure>
 <h3>Template Literals</h3>
 <ul><li>Backtick-quoted strings (<code>\`...\`</code>) allow embedded expressions using <code>\${...}</code>: far cleaner than string concatenation with +.</li>
 <li>بيدعموا كمان نص على أكتر من سطر حقيقي من غير escape characters.</li>
 <li>هنستخدمهم من النهارده في أي رسالة فيها نص وقيم متغيرات مع بعض: الطريقة الحديثة والمفضّلة، استخدمها بدل الـ +.</li></ul>
 ${PRE(C_TPL)}
 ${RUN(C_TPL,84,"template literal output")}<figcaption>نفس الرسالة بالطريقتين. لاحظ إن الـ template literal طبع السطر الجديد اللي جواه زي ما هو.</figcaption></figure>`,
 example:"الـ template literal زي استمارة فيها فراغات: \"أنا ${name} وعندي ${age} سنة\". بتملا الفراغات بدل ما تقطّع الجملة وتلزقها بـ + وتنسى المسافات.",
 mistake:"كتابة \"Hi ${name}\" بـ double quotes أو single quotes. الـ ${} بيشتغل جوه backticks بس؛ غير كده بيطبع ${name} حرفياً.",
 linkback:"Lab 4 (جزء 6) كان فيه 7 أنواع (منهم BigInt و Object). المحاضرة بتركّز على الـ primitives الأساسية، والـ objects في الجزء الجاي.",
 q:{text:"<code>let x; let y = null;</code> الفرق بين x و y:",opts:["مفيش فرق","x قيمته undefined (ما اتحطش فيه حاجة)، و y فاضي عن قصد (null)","x فيه 0 و y فيه \"\"","x error"],correct:1,why:"undefined = declared but not yet assigned. null = intentionally 'no value'."}},

{id:"p6",title:"الـ Arrays والـ Objects",
 idea:"الـ array مرتّب (ordered) وبتوصله بالـ index، والـ object ليه properties بأسماء (named) وبتوصله بالنقطة. والمطلوب كحد أدنى: تعمل arrays و objects، تقرا وتكتب properties، وتلف على array. و JSON نص، لكن الـ JavaScript object قيمة حية.",
 body:`<p>From single values to structured data: بدل variable لكل قيمة، نجمّع الداتا.</p>
 ${PRE(C_OBJ)}
 ${RUN(C_OBJ,110,"arrays and objects output")}<figcaption>Alex، HTML، وبعدين Skill لكل عنصر في الـ array (نفس الناتج المكتوب في السلايد).</figcaption></figure>
 <ul><li><code>student.name</code>: بتقرا property بالاسم (object).</li>
 <li><code>student.skills[0]</code>: الـ skills array، و <code>[0]</code> أول عنصر فيه.</li>
 <li><code>for (const skill of student.skills)</code>: loop بيعدّي على كل عنصر في الـ array بالترتيب. <code>const</code> هنا مسموح لأن كل لفة بتعمل skill جديد، مش بتغيّر القديم.</li></ul>
 <table><tr><th>المربع في السلايد</th><th>الكلام</th></tr>
 <tr><td>Minimum mastery</td><td>Create arrays and objects, read and write properties, loop over an array of objects.</td></tr>
 <tr><td>Common misconception</td><td>JSON is text; a JavaScript object is a live value. Arrays are ordered; objects have named properties.</td></tr></table>`,
 example:"الـ object زي كارنيه الطالب: كل خانة ليها اسم (id، name، year). الـ array زي طابور: كل واحد ليه رقم في الترتيب، والأول رقمه 0.",
 mistake:"الخلط بين JSON والـ object. JSON نص (string) بيتبعت على الشبكة؛ عشان تستخدمه لازم تحوّله object الأول. والـ object نفسه قيمة جوه البرنامج تقدر تعدّلها. (التحويل ده في Week 6.)",
 linkback:"Lab 4 (جزء 6 و 15): car.name و fruits[0]. هنا نفس الفكرة بس متداخلة: array جوه object.",
 q:{text:"إزاي تجيب \"CSS\" من الـ student object؟",opts:["student.skills.CSS","student.skills[1]","student[1]","student.skills(1)"],correct:1,why:"skills array، و \"CSS\" تاني عنصر، والـ index بيبدأ من 0، فـ [1]."}},

{id:"p7",title:"الـ Operators: <code>==</code> مقابل <code>===</code> والـ Logical",
 idea:"<code>==</code> (loose equality) بيحوّل الأنواع قبل المقارنة، فـ <code>\"5\" == 5</code> بـ true. و <code>===</code> (strict equality) بيقارن القيمة والنوع من غير تحويل، فـ <code>\"5\" === 5</code> بـ false. استخدم دايماً <code>===</code> و <code>!==</code>. و <code>&amp;&amp;</code> لازم الاتنين، و <code>||</code> واحد كفاية، و <code>!</code> بيقلب.",
 body:`<h3>الـ Comparison Operators: <code>==</code> مقابل <code>===</code> (مهم جداً)</h3>
 <ul><li><strong><code>==</code> ('loose equality')</strong>: بيقارن القيم بعد ما يحوّل الأنواع لو محتاج، فـ <code>"5" == 5</code> بـ true، وده بيفاجئ المبتدئين.</li>
 <li><strong><code>===</code> ('strict equality')</strong>: بيقارن القيمة والنوع الاتنين (value AND type) من غير أي تحويل، فـ <code>"5" === 5</code> بـ false.</li>
 <li>استخدم دايماً <code>===</code> و <code>!==</code> في الكود بتاعك (Always prefer): بيبعدوك عن مفاجآت الـ type coercion خالص.</li>
 <li>العادة دي لوحدها بتمنع نسبة ضخمة من bugs الـ JavaScript في الواقع.</li></ul>
 ${PRE(C_EQ)}
 ${RUN(C_EQ,110,"comparison output")}</figure>
 <h3>Logical Operators</h3>
 <ul><li><strong><code>&amp;&amp;</code> (AND)</strong>: true بس لو الناحيتين true، عشان تشترط كذا شرط مع بعض.</li>
 <li><strong><code>||</code> (OR)</strong>: true لو ناحية واحدة على الأقل true، عشان تقبل أي شرط من كذا.</li>
 <li><strong><code>!</code> (NOT)</strong>: بيقلب الـ boolean: true تبقى false والعكس.</li>
 <li>بيتركّبوا مع الـ comparisons عشان نبني شروط الـ if.</li></ul>
 ${PRE(C_LOGIC)}
 ${RUN(C_LOGIC,70,"logical output")}</figure>
 <h3>الناتج إيه؟</h3>
 <div class="drill" data-drill="eq"></div>`,
 example:"&amp;&amp; زي بوابة النادي: لازم تكون عضو و معاك الكارنيه. || زي خصم المواصلات: طالب أو فوق 65 سنة، أيهم كفاية. و === زي موظف البنك اللي مش بيقبل \"خمسة\" مكتوبة بالحروف مكان الرقم 5.",
 mistake:"افتكار إن \"5\" == 5 بـ false لأن واحد نص. == بيحوّل النوع فبيطلع true، وده بالظبط سبب إن السلايد بيقول استخدم ===. وكمان age &lt; 13 || age &gt; 65 مع age = 20 بـ false (ولا واحد فيهم صح).",
 linkback:"Lab 4 (جزء 9) كان فيه نفس الجداول بـ x = 5. المحاضرة بتضيف القاعدة: always prefer ===.",
 q:{text:"<code>let age = 16; let hasID = true;</code> قيمة <code>age &gt;= 18 &amp;&amp; hasID</code>:",opts:["true","false","16","undefined"],correct:1,why:"&amp;&amp; true بس لو الاتنين true. age &gt;= 18 بـ false، فالنتيجة false."}},

{id:"p8",title:"if / else و switch",
 idea:"if بينفّذ block لو الشرط true، و else لو false، و else if بتسلسل شروط زيادة. استخدم الأقواس { } دايماً حتى لو سطر واحد. و switch بيقارن قيمة واحدة بكذا case؛ كل case محتاج break وإلا التنفيذ بيكمّل (falls through) للي بعده، و default زي الـ else الأخيرة.",
 body:`<h3>if / else</h3>
 <ul><li><code>if (condition) { ... }</code> runs a block only when the condition evaluates to true.</li>
 <li><code>else { ... }</code> بيشتغل لما شرط الـ if يطلع false، و <code>else if</code> بيخليك تسلسل شروط زيادة.</li>
 <li>الشروط عادةً بتتبني من الـ comparison والـ logical operators.</li>
 <li>الـ curly braces optional تقنياً لو الـ block سطر واحد، <strong>بس استخدمها دايماً</strong>: بتمنع نوع شائع جداً من الـ bugs لما حد يعدّل الكود بعدين.</li></ul>
 ${PRE(C_IF)}
 ${RUN(C_IF,40,"if else output")}<figcaption>85 مش &gt;= 90، بس &gt;= 80، فـ B.</figcaption></figure>
 <h3>switch</h3>
 <ul><li>switch compares <strong>one value against several possible cases</strong>: غالباً أنضف من سلسلة else if طويلة.</li>
 <li>Each case needs a <strong>break</strong> statement, or execution <strong>'falls through'</strong> into the next case: وده عادةً مش اللي انت عايزه.</li>
 <li><code>default</code> بيشتغل لما مفيش case يطابق، زي الـ else الأخيرة.</li>
 <li>استخدم switch لما بتقارن variable واحد بقيم محددة كتير؛ و if/else للشروط العامة (زي grade &gt;= 90).</li></ul>
 ${PRE(C_SWITCH)}
 ${RUN(C_SWITCH,40,"switch output")}</figure>
 <p>ولو شيلنا الـ break من أول case (تجربة مننا) تشوف الـ fall through بعينك:</p>
 ${PRE(C_FALL)}
 ${RUN(C_FALL,60,"fall through output")}<figcaption>"Lecture day" و "Lab day" الاتنين اتطبعوا، مع إن day = "Mon".</figcaption></figure>`,
 example:"if/else if زي تقدير الامتحان: 90 وفوق A، 80 وفوق B، غير كده C. و switch زي قائمة أيام الأسبوع على باب المعمل: الاتنين محاضرة، الأربع lab، أي يوم تاني مفيش.",
 mistake:"ترتيب الشروط غلط: لو كتبت if (grade &gt;= 80) الأول، الـ 95 هتاخد B لأن أول شرط صح بيكسب ومش بيكمّل. ابدأ بالأعلى. وفي switch، نسيان break مش syntax error؛ الكود بيشتغل بس بيطبع أكتر من المطلوب.",
 linkback:"الشروط مبنية على === و &gt;= من الجزء اللي فات، و Lab 4 (جزء 10) كان فيه مثال الـ weather و option.",
 q:{text:"في كود الـ grade، لو grade = 90 هيطبع إيه؟",opts:["A","B","C or below","A و B"],correct:0,why:"90 &gt;= 90 true، فـ A وخلاص: بعد أول شرط صح الباقي بيتعدّى."}},

{id:"p9",title:"الـ Loops: for و while",
 idea:"for (initialization; condition; update): الـ initialization مرة واحدة، والـ condition قبل كل لفة، والـ update بعد كل لفة؛ للعدد المعروف. while بيكرر طول ما الشرط true، للعدد المش معروف؛ ولو الشرط false من الأول مش بيتنفذ خالص. لازم تغيّر حاجة جوه الـ loop وإلا infinite loop. واتأكد من أول وآخر لفة عشان الـ off-by-one.",
 body:`<h3>for Loops</h3>
 <ul><li><code>for (initialization; condition; update) { ... }</code> repeats a block a specific number of times.</li>
 <li>الـ initialization بتشتغل <strong>مرة واحدة</strong>؛ الـ condition بيتشيك <strong>قبل</strong> كل لفة؛ الـ update بيشتغل <strong>بعد</strong> كل لفة.</li>
 <li>الاستخدام الكلاسيكي: تكرار عدد ثابت، أو اللف على indices بتاعة array (هنستخدمها مع الـ DOM).</li>
 <li><strong>Off-by-one errors</strong> (لفة زيادة أو ناقصة) شائعة جداً: دايماً تتبّع أول وآخر لفة بإيدك.</li></ul>
 ${PRE(C_FOR)}
 ${RUN(C_FOR,120,"for loop output")}</figure>
 <h3>while Loops</h3>
 <ul><li><code>while (condition) { ... }</code> repeats as long as the condition remains true: لما مش عارف عدد اللفات بالظبط مقدماً.</li>
 <li>الشرط بيتشيك قبل كل لفة؛ لو false من الأول، الـ body عمره ما بيتنفذ.</li>
 <li>لازم تغيّر حاجة جوه الـ loop تخلي الشرط يبقى false في الآخر؛ لو نسيت = <strong>infinite loop</strong> بيجمّد الصفحة.</li>
 <li>for و while يقدروا يحلوا نفس المشاكل؛ اختار اللي أوضح في القراية.</li></ul>
 ${PRE(C_WHILE)}
 ${RUN(C_WHILE,70,"while loop output")}<figcaption>Run 0، Run 1، Run 2: لما count بقى 3 الشرط بقى false.</figcaption></figure>
 <h3>كام لفة؟</h3>
 <div class="drill" data-drill="loops"></div>`,
 example:"for زي \"اعمل 10 تمرين ضغط\": عارف العدد. while زي \"اشرب مية لحد ما العطش يروح\": مش عارف كام كوباية. ولو نسيت count++ يبقى بتشرب للأبد.",
 mistake:"i &lt;= 5 مقابل i &lt; 5: الأولى 5 لفات من 1، والتانية 4 بس لو بدأت من 1. ده الـ off-by-one. والسبب الأشهر للـ infinite loop: المتغير اللي في الشرط مش بيتغير جوه الـ loop (مش استخدام === ولا template literal).",
 linkback:"Lab 4 (جزء 12) كان فيه for و while و do...while. هنا الـ template literal (جزء 5) جوه الـ loop بدل الـ +.",
 q:{text:"<code>for (let i = 0; i &lt; 10; i += 2)</code> كام لفة؟",opts:["10","5","6","4"],correct:1,why:"i = 0، 2، 4، 6، 8؛ لما i = 10 الشرط i &lt; 10 false. يعني 5 لفات."}},

{id:"p10",title:"الـ Functions: Declaration و Expression و Arrow",
 idea:"function <code>name(parameters)</code> { } بتعرّف function، و <code>name(arguments)</code> بتناديها. الـ declarations بتتعملها hoisting فتقدر تناديها قبل مكانها. الـ function expression (function محطوطة في variable) مش hoisted فلازم تتعرّف قبل الاستخدام. والـ arrow (=>) كتابة أقصر، ولو expression واحد ممكن تشيل { } و return (implicit return).",
 body:`<h3>Function Declarations</h3>
 <ul><li>A function groups reusable code under a name, run whenever you 'call' it.</li>
 <li><code>function name(parameters) { ... }</code> defines a function; <code>name(arguments)</code> calls it.</li>
 <li>Function declarations are <strong>'hoisted'</strong>: تقدر تناديها في الملف قبل المكان اللي مكتوبة فيه (بس الكتابة من فوق لتحت لسه أوضح).</li>
 <li>فكّر في الـ function كـ <strong>وصفة ليها اسم</strong>: تكتب الخطوات مرة وتستخدمها وقت ما تحتاج.</li></ul>
 ${PRE(C_DECL)}
 ${RUN(C_DECL,50,"function declaration output")}</figure>
 <h3>Function Expressions &amp; Arrow Functions</h3>
 <ul><li>الـ function ممكن تتخزن في variable: <strong>'function expression'</strong>، ودي <strong>NOT hoisted</strong>، فلازم تتعرّف قبل ما تستخدمها.</li>
 <li><strong>Arrow functions (=&gt;)</strong> are a shorter, modern syntax for writing function expressions: شائعة جداً في الـ functions القصيرة.</li>
 <li>لو الـ arrow function فيها expression واحد بس، ممكن تشيل الـ curly braces والـ return خالص (<strong>'implicit return'</strong>).</li></ul>
 ${PRE(C_EXPR)}
 ${RUN(C_EXPR_RUN,50,"arrow function output")}<figcaption>25 من square(5)، و (مضاف مننا) greet("Ada").</figcaption></figure>
 <p>الفرق في الـ hoisting (تجربة مننا):</p>
 ${PRE(C_HOIST)}
 ${RUN(C_HOIST,110,"hoisting output")}<figcaption>الـ declaration اشتغلت قبل سطرها؛ الـ expression وقّعت ReferenceError.</figcaption></figure>`,
 example:"الـ function زي وصفة المكرونة بالبشاميل في كراسة ماما: مكتوبة مرة، وكل ما حد يقول \"اعملي مكرونة\" (call) بتتعمل. والـ parameters هي \"لكام فرد\".",
 mistake:"افتكار إن كل الـ functions تتنادي قبل تعريفها. ده للـ declarations بس. const greet = function... أو arrow: لو ناديتها قبل السطر ده = ReferenceError.",
 linkback:"Lab 4 (جزء 11) كان فيه function declarations بس. الـ arrow جديدة، و const هنا نفس قاعدة جزء 4.",
 q:{text:"<code>const double = (n) =&gt; n * 2;</code> قيمة <code>double(7)</code>:",opts:["undefined، لأن مفيش return","14","n * 2","error"],correct:1,why:"single-expression arrow function: الـ return ضمني (implicit return)، فبترجّع 14."}},

{id:"p11",title:"Parameters و Arguments و Return",
 idea:"الـ parameters هي الأسماء في تعريف الـ function (a و b)، والـ arguments هي القيم الحقيقية وقت النداء (3 و 4). return بيرجّع قيمة لمكان النداء؛ من غيره الـ function بترجّع undefined. وأشهر bug: <code>console.log</code> جوه الـ function بدل return، فالنتيجة \"بتختفي\".",
 body:`<ul><li><strong>Parameters</strong> are the named placeholders in a function's definition; <strong>arguments</strong> are the actual values passed in when calling it.</li>
 <li><strong>return</strong> sends a value back out of the function to wherever it was called: من غيره الـ function بترجّع <code>undefined</code> ضمنياً.</li>
 <li>الـ function ممكن تاخد parameters كتير، وترجّع قيمة واحدة بالظبط (بس القيمة دي ممكن تكون array أو object).</li>
 <li>لازم تفهم return كويس: bug شائع جداً إنك تستخدم <code>console.log()</code> جوه الـ function بدل return، وبعدين تستغرب النتيجة "اختفت" ليه.</li></ul>
 ${PRE(C_RET)}
 ${RUN(C_RET,40,"return output")}</figure>
 <p>ونفس الـ function بـ console.log بدل return (تجربة مننا):</p>
 ${PRE(C_RET_BAD)}
 ${RUN(C_RET_BAD,50,"console.log instead of return output")}<figcaption>7 اتطبعت من جوه، بس result قيمته undefined: مفيش حاجة رجعت.</figcaption></figure>
 <table><tr><th></th><th><code>return a + b;</code></th><th><code>console.log(a + b);</code></th></tr>
 <tr><td>بيعمل إيه</td><td>بيرجّع القيمة للي نادى</td><td>بيعرضها في الـ console بس</td></tr>
 <tr><td>add(3, 4) قيمتها</td><td>7</td><td>undefined</td></tr>
 <tr><td>تقدر تستخدم النتيجة؟</td><td>أيوه: add(3,4) * 2 = 14</td><td>لأ</td></tr></table>`,
 example:"return زي إنك تبعت حد يشتري عيش ويرجعهولك. console.log زي إنه يشتري العيش ويوريهولك من الشباك ويمشي: شفته، بس مش في إيدك.",
 mistake:"افتكار إن function بتعمل console.log قيمتها هي اللي اتطبعت. قيمتها undefined. ومن غير return خالص النتيجة undefined، مش 0 ولا null ولا error.",
 linkback:"Lab 4 (جزء 11) كان فيه returnData(). والسلايد الأولاني (Watch out) حط \"console.log instead of return\" أول غلطة.",
 q:{text:"في <code>add(3, 4)</code>، الـ 3 والـ 4 اسمهم:",opts:["parameters","arguments","return values","variables global"],correct:1,why:"arguments = the actual values passed in when calling. الـ a و b في التعريف هم الـ parameters."}},

{id:"p12",title:"الـ Scope: المتغير ظاهر فين",
 idea:"متغير let أو const جوه function أو block { } بيبقى ظاهر جوه الـ block ده بس (block scope). متغير برّه أي function في أعلى السكريبت global وظاهر في كل حتة. خلّي المتغيرات local قد ما تقدر عشان أجزاء الكود متدخلش في بعض.",
 body:`<ul><li>A variable declared with <strong>let or const inside a function or a { } block</strong> is only visible inside that block: this is called <strong>block scope</strong>.</li>
 <li>A variable declared outside any function, at the top level of your script, has <strong>global scope</strong> and is visible everywhere.</li>
 <li>خلّي المتغيرات local scoped على قد ما تقدر: كده أجزاء الكود المختلفة مش هتبوّظ في بعض بالغلط.</li>
 <li>هنشوف الـ scope بيفرق فعلاً لما نكتب كذا function كل واحدة محتاجة متغيراتها في Part A من الـ lab.</li></ul>
 ${PRE(C_SCOPE)}
 ${RUN(C_SCOPE,64,"scope output")}<figcaption>الـ total موجود جوه calculateTotal بس، فبرّاها ReferenceError.</figcaption></figure>
 <p>عشان تاخد القيمة برّه، استخدم اللي الـ function بترجّعه: <code>console.log(calculateTotal());</code> بيطبع 10.</p>`,
 example:"المتغير الـ local زي حاجتك في الدولاب بتاعك في الأوضة: محدش برّه الأوضة يقدر يوصلها، ولا حد يغيّرها بالغلط. الـ global زي التلاجة في الصالة: الكل يوصلها، والكل يقدر ياكل منها.",
 mistake:"إنك تحاول تقرا متغير الـ function من برّه بدل ما تستخدم الـ return. total مش موجود برّه أصلاً؛ اللي بيطلع برّه هو القيمة اللي return بيرجّعها.",
 linkback:"Lab 4 (جزء 14 و 16) فرّق بين function scope (var) و block scope (let/const). هنا let جوه function: نفس النتيجة، مش ظاهر برّه.",
 q:{text:"<code>let x = 1; function f() { let y = 2; console.log(x + y); } f();</code> هيطبع:",opts:["3","ReferenceError: x is not defined","1","ReferenceError: y is not defined"],correct:0,why:"x global فظاهر جوه f، و y local جوه f. فـ 1 + 2 = 3."}},

{id:"p13",title:"الـ DOM واختيار الـ Elements",
 idea:"الـ DOM هو الشجرة اللي الـ browser بيبنيها من الـ HTML في الميموري، و JavaScript تقدر تقراها وتعدّلها والصفحة بتترسم تاني على طول. getElementById بيجيب element بالـ id، و querySelector أول element يطابق أي CSS selector، و querySelectorAll كلهم كـ list تلف عليها.",
 body:`<h3>What Is the DOM, Again? (Recap)</h3>
 <ul><li>من Week 2: الـ browser بيحوّل الـ HTML لشجرة في الميموري اسمها <strong>DOM (Document Object Model)</strong>.</li>
 <li>JavaScript can read AND modify this tree live, and the browser instantly re-renders the page to match: ده أساس كل حاجة النهارده.</li>
 <li>لحد دلوقتي الـ JavaScript كانت بتطبع في الـ Console بس؛ ولا حاجة من دي لمست الصفحة نفسها.</li>
 <li>دلوقتي نفس مهارات النص الأول (functions و conditions و loops) هتتربط بمحتوى حقيقي ظاهر في الصفحة.</li></ul>
 <figure class="fig">${SVG_DOM}<figcaption>رسمة السلايد: الـ form بيتحوّل لشجرة (html ← body ← h1 و form ← input#email و button)، و querySelector بيمسك node منها.</figcaption></figure>
 <h3>Selecting Elements</h3>
 <table><tr><th>Method</th><th>بيرجّع</th></tr>
 <tr><td><code>document.getElementById("id")</code></td><td>الـ element الوحيد اللي ليه الـ id ده بالظبط: سريع وبسيط</td></tr>
 <tr><td><code>document.querySelector("CSS selector")</code></td><td><strong>أول</strong> element يطابق أي CSS selector: classes و tags و attributes، أي حاجة اتعلمتها في Week 4</td></tr>
 <tr><td><code>document.querySelectorAll("CSS selector")</code></td><td><strong>كل</strong> العناصر اللي بتطابق كـ list تقدر تلف عليها</td></tr></table>
 <p>querySelector و querySelectorAll هم الـ default الحديث والمرن؛ getElementById بنستخدمها غالباً من العادة أو للاختصار.</p>
 ${PRE(C_SELECT)}
 ${RUN(C_SELECT,90,"selecting output",H_SELECT)}<figcaption>الصفحة الصغيرة فيها 3 عناصر بـ class="card"، فـ allCards.length = 3.</figcaption></figure>
 <h3>أنهي method؟</h3>
 <div class="drill" data-drill="sel"></div>`,
 example:"الـ DOM زي شجرة العيلة: html الجد، و body الأب، والـ form والـ h1 الأولاد. getElementById زي إنك تنادي حد برقمه القومي، و querySelector زي \"أول واحد لابس أحمر\"، و querySelectorAll \"كل اللي لابسين أحمر\".",
 mistake:"افتكار إن querySelector(\".card\") بيرجّع كل الكروت. بيرجّع أول واحد بس. وكمان querySelector محتاج CSS selector كامل: \"#email\" بالـ #، لكن getElementById(\"email\") من غير #.",
 linkback:"Week 2 شرحت الـ DOM tree، و Week 4 الـ selectors (.class و #id). هنا بنستخدم نفس الـ selectors من JavaScript.",
 q:{text:"عايز تلف على كل الـ &lt;li&gt; جوه <code>#menu</code>. تستخدم:",opts:["getElementById(\"menu li\")","querySelector(\"#menu li\")","querySelectorAll(\"#menu li\")","getElementById(\"li\")"],correct:2,why:"querySelectorAll بيرجّع ALL matching elements as a list you can loop over. querySelector أول واحد بس."}},

{id:"p14",title:"قراية وتغيير المحتوى: textContent و innerHTML",
 idea:"textContent بيقرا أو يكتب النص العادي بأمان، واستخدمه دايماً مع نص جاي من المستخدم. innerHTML بيقرا أو يكتب المحتوى كـ HTML بالـ tags: قوي بس خطير لو فيه input مش موثوق (script injection). قاعدة الكورس: textContent افتراضياً، و innerHTML بس لـ markup انت متحكم فيه.",
 body:`<ul><li><strong>element.textContent</strong> reads or sets an element's plain text content, <strong>safely</strong>: استخدمه دايماً مع نص جاي من المستخدم.</li>
 <li><strong>element.innerHTML</strong> reads or sets an element's content <strong>AS HTML</strong>, including tags: قوي، بس خطير لو دخل فيه input مش موثوق (this can enable <strong>script injection attacks</strong>).</li>
 <li>قاعدة الكورس: textContent by default؛ و innerHTML بس لما تكون عايز تحط HTML markup حقيقي انت متحكم فيه بالكامل.</li>
 <li>هنطبّق القاعدة دي في الـ lab واحنا بنعرض رسايل الـ validation.</li></ul>
 ${PRE(C_TEXT)}
 ${RUN(C_TEXT,50,"textContent output",H_TEXT)}<figcaption>الـ Waiting... اتغيرت للرسالة أول ما السكريبت اشتغل.</figcaption></figure>
 <h3>جرّب الفرق بنفسك (demo مننا)</h3>
 <p>الخانة فيها نص فيه tags. دوس على الزرارين وقارن:</p>
 ${RUN(C_TEXT2,170,"textContent vs innerHTML demo",H_TEXT2)}<figcaption>textContent بيعرض الـ tags كحروف عادية. innerHTML بيحوّلها elements حقيقية (الـ bold والصورة)، ولو الـ onerror ده كان كود خبيث كان هيشتغل. (الـ alert مقفول في الـ demo.)</figcaption></figure>
 <h3>textContent ولا innerHTML؟</h3>
 <div class="drill" data-drill="txt"></div>`,
 example:"textContent زي إنك تطبع كلام الزبون على يافطة زي ما هو. innerHTML زي إنك تدّيه الماكينة نفسها: لو كتب أوامر، الماكينة هتنفذها. مع كلام الغُرب، اطبع بس.",
 mistake:"افتكار إن innerHTML أحسن لأنه \"بيعمل كل حاجة\". مع input المستخدم ده بالظبط الخطر: tags زي &lt;img onerror&gt; بتتنفذ. والإجابة الافتراضية في الامتحان: textContent.",
 linkback:"Lab 4 (جزء 3) استخدم innerHTML عشان يغيّر الـ #demo. المحاضرة بتقول: ده مسموح لأن النص ثابت ومن عندك، لكن مع داتا المستخدم textContent.",
 q:{text:"عايز تعرض اسم المستخدم اللي كتبه في الفورم جوه <code>&lt;p id=\"hi\"&gt;</code>. الأأمن:",opts:["hi.innerHTML = name","hi.textContent = name","hi.outerHTML = name","hi.style = name"],correct:1,why:"textContent: plain text, safely، فأي tags في الاسم بتتعرض كحروف ومش بتتنفذ."}},

{id:"p15",title:"تغيير الـ Styles والـ Classes",
 idea:"<code>element.style.propertyName</code> بيحط CSS property واحدة inline، كويس لتغيير سريع. <code>element.classList.add</code> / remove / toggle بيضيف أو يشيل أو يقلب class، وده الأسلوب المفضّل: الـ styling يفضل في CSS والسلوك في JavaScript (separation of concerns).",
 body:`<ul><li><strong>element.style.propertyName</strong> sets one inline CSS property directly from JavaScript: fine for quick, one-off changes.</li>
 <li><strong>element.classList.add("name") / .remove("name") / .toggle("name")</strong> add, remove, or flip a CSS class: <strong>the preferred approach</strong> لمعظم الـ interactivity الحقيقية.</li>
 <li>الـ toggle بتاع الـ classes بيخلي الـ styling logic في CSS (مكانه الطبيعي) والـ behavior logic في JavaScript: a clean separation of concerns.</li>
 <li>هنستخدم <code>classList.toggle()</code> النهارده عشان نظهر ونخفي رسايل الـ validation.</li></ul>
 ${PRE(C_STYLE)}
 ${RUN(C_STYLE_RUN,110,"classList demo",H_STYLE)}<figcaption>الـ box ظهر بـ style.display، وأخد شكل الـ error من الـ class. دوس الزرار عشان تقلب الـ class.</figcaption></figure>
 <h3>toggle بـ argument تاني (من الـ worksheet)</h3>
 <p>(شرح إضافي) <code>toggle("name", true)</code> بيضيف الـ class دايماً، و <code>toggle("name", false)</code> بيشيله دايماً (أو يسيبه مش موجود). مفيد في الـ validation: <code>input.classList.toggle("invalid", !isValid)</code> سطر واحد بدل if/else.</p>
 <table><tr><th>Call</th><th>النتيجة</th></tr>
 <tr><td><code>classList.add("error")</code></td><td>يضيف</td></tr>
 <tr><td><code>classList.remove("error")</code></td><td>يشيل</td></tr>
 <tr><td><code>classList.toggle("error")</code></td><td>يقلب: موجود يشيله، مش موجود يضيفه</td></tr>
 <tr><td><code>classList.toggle("error", false)</code></td><td>يشيله (أو يسيبه مش موجود)</td></tr></table>`,
 example:"style.color زي إنك تدهن حيطة واحدة بإيدك. classList زي إنك تحط على الأوضة يافطة \"أوضة ضيوف\" والديكور كله معمول مسبقاً في CSS: لما تشيل اليافطة الأوضة ترجع عادية.",
 mistake:"إنك تكتب كل الـ styles من JavaScript (box.style.color و box.style.border...). ده بيخلط الشكل بالسلوك. السلايد بيقول classList هو الـ preferred approach.",
 linkback:"Week 4: الـ classes بتربط الـ HTML بالـ CSS. هنا JavaScript بتلبّس وتشيل الـ classes دي، والـ CSS هو اللي بيقرر الشكل.",
 q:{text:"عايز الـ menu يفتح ويقفل مع كل click على نفس الزرار. أنضف سطر:",opts:["menu.style.display = \"block\"","menu.classList.add(\"open\")","menu.classList.toggle(\"open\")","menu.innerHTML = \"open\""],correct:2,why:"toggle flips the class: كل click بيقلبها، والشكل بتاع .open في CSS."}},

{id:"p16",title:"الـ Events و addEventListener",
 idea:"الـ event حاجة بتحصل في الـ browser: click، ضغطة زرار، submit، الصفحة خلصت تحميل. والـ event-driven programming معناه إن الكود بيستنى ويرد على الأحداث بدل ما يشتغل من فوق لتحت ويقف. <code>element.addEventListener(\"eventType\", function)</code> بيربط handler، وده أحسن من onclick في الـ HTML.",
 body:`<h3>What Are Events? (CORE CONCEPT)</h3>
 <ul><li>An <strong>event</strong> is something that happens in the browser: a click, a key press, a form submission, the page finishing loading.</li>
 <li><strong>Event-driven programming</strong> means your code reacts to these occurrences rather than running top-to-bottom once and stopping.</li>
 <li>ده mental model مختلف من الأساس عن سكريبتات النص الأول: معظم كود النهارده هيقعد يستنى، ومش هيشتغل غير لما المستخدم يعمل حاجة.</li>
 <li>تقريباً كل feature تفاعلية في الويب (buttons و dropdowns و live validation) مبنية على النمط ده بالظبط.</li></ul>
 <figure class="fig">${SVG_EVENTS}<figcaption>رسمة السلايد: الصفحة بتسجّل الـ listeners، الكود بيستنى، المستخدم يعمل حاجة، الـ handler يشتغل ويرجع يستنى.</figcaption></figure>
 <h3>addEventListener</h3>
 <ul><li><code>element.addEventListener("eventType", function)</code> attaches a handler function that runs whenever that event occurs on that element.</li>
 <li>أشهر الـ event types: <code>"click"</code>، <code>"submit"</code>، <code>"input"</code>، <code>"change"</code>، <code>"keydown"</code>، <code>"mouseover"</code>.</li>
 <li>تقدر تربط أكتر من listener على نفس الـ element، ونفس الـ function على أكتر من element: very flexible.</li>
 <li>استخدم addEventListener بدل <code>onclick="..."</code> القديم في الـ HTML: بيفصل السلوك عن الـ structure، زي ما بنفصل الـ CSS عن الـ HTML.</li></ul>
 ${PRE(C_CLICK)}
 ${RUN(C_CLICK_RUN,130,"addEventListener demo",H_CLICK)}<figcaption>دوس Save، واكتب في الخانة: الـ input event (مضاف مننا) بيشتغل مع كل حرف.</figcaption></figure>
 <h3>أنهي event؟</h3>
 <div class="drill" data-drill="ev"></div>`,
 example:"الـ event listener زي جرس الباب: البيت مش بيقعد يفتح الباب كل دقيقة يشوف فيه حد. بيستنى، ولما الجرس يرن (event) بيروح يفتح (handler).",
 mistake:"كتابة button.addEventListener(\"click\", save()) بالأقواس. كده save بتتنفذ فوراً مرة واحدة، والـ listener بياخد قيمتها مش الـ function. الصح: save من غير () أو function () { ... }. (شرح إضافي)",
 linkback:"Lab 4 استخدم onclick=\"...\" جوه الـ HTML، وجزء 2 هنا قال inline صعب يتصان. addEventListener هو البديل.",
 q:{text:"ليه addEventListener أحسن من <code>onclick=\"...\"</code> في الـ HTML؟",opts:["أسرع في التنفيذ","بيفصل السلوك عن الـ structure، وبيسمح بأكتر من listener","onclick مش شغال في browsers جديدة","addEventListener مش محتاج function"],correct:1,why:"it keeps behavior separate from structure، و You can attach multiple listeners to the same element."}},

{id:"p17",title:"الـ Event Object و preventDefault",
 idea:"كل handler بياخد event object بيوصف اللي حصل. <code>event.target</code> هو الـ element اللي الحدث حصل عليه بالظبط. و <code>event.preventDefault()</code> بيوقّف السلوك الافتراضي للـ browser، وده أساسي في الفورم لأن الافتراضي reload للصفحة؛ هننادي preventDefault في كل submit عشان نعمل الـ validation بتاعتنا الأول.",
 body:`<ul><li>Every event handler automatically receives an <strong>event object</strong> describing what happened.</li>
 <li><strong>event.target</strong> refers to the exact element the event occurred on: مفيد لما handler واحد بيغطي عناصر كتير.</li>
 <li><strong>event.preventDefault()</strong> stops the browser's default behavior for that event: critical for forms، لأن الافتراضي reload أو navigation للصفحة فوراً.</li>
 <li>من دلوقتي هننادي <code>preventDefault()</code> في كل form submission، عشان نشغّل الـ validation logic بتاعتنا الأول.</li></ul>
 ${PRE(C_SUBMIT)}
 ${RUN(C_SUBMIT_RUN,90,"submit preventDefault demo",H_SUBMIT,true)}<figcaption>دوس Send: الصفحة مش بتعمل reload، والـ event.target هو الـ form نفسه. (سطر const form مضاف مننا.)</figcaption></figure>
 <h3>ليه نعمل validation تاني في الـ submit؟ (من الـ worksheet)</h3>
 <p>حتى لو بتعمل validation مع الـ input event وانت بتكتب، لازم تعيد التشيك على كل الخانات جوه الـ submit handler: المستخدم ممكن يعمل submit من غير ما الـ input event يشتغل خالص (مثلاً يلزق ويبعت على طول، أو يسيب خانة فاضية عمره ما لمسها).</p>`,
 example:"preventDefault زي إنك تمسك الجواب قبل ما يقع في صندوق البوسطة: \"استنى، خليني أراجع العنوان الأول\". من غيرها الجواب (الفورم) بيتبعت والصفحة بتتحمل تاني قبل ما تراجع حاجة.",
 mistake:"الخلط بين preventDefault و stopPropagation أو form.reset(). اللي بيمنع الـ reload هو event.preventDefault(). وكمان لازم ييجي في أول الـ handler، قبل أي كود ممكن يعمل error.",
 linkback:"الفورم من Week 3 و Lab 2 كان بيبعت ويعمل reload. دلوقتي بنمسكه بـ submit listener (جزء 16) قبل ما يمشي.",
 q:{text:"handler واحد مربوط على 10 زراير. إزاي تعرف أنهي زرار اتداس؟",opts:["this.name","event.target","event.preventDefault()","document.querySelector(\"button\")"],correct:1,why:"event.target refers to the exact element the event occurred on: useful when one handler covers many elements."}},

{id:"p18",title:"أسئلة الـ Worksheet: Short Answers",
 idea:"إجابات نموذجية للأسئلة المقالية في Week 5 worksheet: == مقابل ===، معنى الـ scope لـ let جوه function، اختبار الحد بين 90 و 89، و textContent مقابل innerHTML.",
 body:`<p>الـ worksheet مكتوب عليه "6 questions" بس المطبوع 4 أسئلة بس. دي إجابات نموذجية مبنية على السلايدات:</p>
 <h3>1. == مقابل === بمثال، وأنهي نستخدم؟</h3>
 <p><code>==</code> (loose) بيحوّل الأنواع قبل ما يقارن، فـ <code>"5" == 5</code> بـ true. <code>===</code> (strict) بيقارن القيمة والنوع من غير تحويل، فـ <code>"5" === 5</code> بـ false. نستخدم <code>===</code> و <code>!==</code> دايماً عشان نتجنب مفاجآت الـ type coercion.</p>
 <h3>2. يعني إيه scope لمتغير let جوه function؟</h3>
 <p>المتغير ظاهر جوه الـ function (أو الـ { } block) اللي اتعرّف فيه بس. برّاها مش موجود، ولو حاولت تستخدمه = <code>ReferenceError: ... is not defined</code>. ده بيمنع الـ functions المختلفة إنها تبوّظ متغيرات بعض.</p>
 <h3>3. شرط الحد بين 90 (A) و 89 (B)</h3>
 ${PRE(`function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  return "C or below";
}

console.log(getGrade(90) === "A");   // must be true: 90 is included in A
console.log(getGrade(89) === "B");   // must be true: 89 is not an A`)}
 ${RUN(`function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  return "C or below";
}
console.log(getGrade(90) === "A");
console.log(getGrade(89) === "B");`,50,"boundary test output")}<figcaption>الاتنين true. لو حد كتب score &gt; 90 بدل &gt;= 90، الـ 90 هتاخد B والتيست الأول يفشل.</figcaption></figure>
 <h3>4. textContent مقابل innerHTML</h3>
 <p><code>textContent</code> بيتعامل مع المحتوى كنص عادي، فأي tags بتتعرض كحروف: آمن، ونستخدمه افتراضياً، خصوصاً مع داتا جاية من المستخدم. <code>innerHTML</code> بيفسّر النص كـ HTML وبيعمل elements حقيقية: نستخدمه بس لما نحتاج markup حقيقي احنا متحكمين فيه، لأن مع input مش موثوق ممكن يسمح بـ script injection.</p>`,
 example:"زي ما بتذاكر إجابات نموذجية للمقالي: الفكرة إنك تكتب التعريف، وبعده مثال كود صغير، وبعده \"نستخدم إيه وليه\". التلات حاجات دول بياخدوا الدرجة كاملة.",
 mistake:"في سؤال الحد، إنك تختبر 95 و 85 بس. الأرقام دي بعيدة عن الحد ومش هتكشف غلطة &gt; مقابل &gt;=. لازم تختبر 90 و 89 بالظبط.",
 linkback:"كل إجابة راجعة لجزء: == و === (جزء 7)، scope (جزء 12)، if/else (جزء 8)، textContent (جزء 14).",
 q:{text:"عشان تتأكد إن grade calculator بيفصل صح بين A (90 وفوق) و B، تختبر:",opts:["95 و 85","90 و 89","100 و 0","80 و 70"],correct:1,why:"اختبار الحد (boundary): القيمة اللي على الحد بالظبط (90) واللي قبلها على طول (89)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"JavaScript: the third pillar",
 idea:"JavaScript is a scripting language that adds interactivity and logic to the page; it is the third pillar beside HTML (structure) and CSS (presentation). It has nothing to do with Java, and it is interpreted: the browser runs the code directly, with no compilation.",
 body:`<p>The week's first slide (Week 5 at a glance) sums everything up:</p>
 <ul><li><strong>Core concepts</strong>: variables store values; operators transform them; conditions decide, loops repeat, functions package logic.</li>
 <li><strong>Debugging habit</strong>: use <code>console.log</code> deliberately and check type and value when the output is unexpected.</li>
 <li><strong>You will build</strong>: calculator and grade functions, then a live-validated contact form.</li>
 <li><strong>Watch out</strong>: <code>console.log</code> instead of <code>return</code>, <code>==</code> instead of <code>===</code>, forgetting <code>preventDefault()</code>.</li>
 <li><strong>By the end of the week</strong>: write clean logic in the console first; then use it to control the page.</li></ul>
 <p>The slide's picture walks the steps in order: Variables → Data Types → Operators → Conditions → Loops → Functions ("Small concepts. Big possibilities.").</p>
 <h3>What Is JavaScript?</h3>
 <ul><li>JavaScript is a <strong>scripting language</strong> that adds <strong>interactivity and logic</strong> to web pages: the third pillar alongside HTML (structure) and CSS (presentation).</li>
 <li>Despite the similar name, JavaScript and Java are unrelated languages, developed by different companies for different purposes.</li>
 <li><strong>JavaScript is interpreted</strong>: the browser runs your code directly, with no separate compilation step.</li>
 <li>JavaScript can read and write HTML content, react to user events, validate data, and communicate with servers.</li></ul>
 <p>The slide draws the three layers side by side:</p>
 ${FIG_PILLARS}<figcaption>The same button: HTML puts it there, CSS colours it, JavaScript decides what happens when you press it.</figcaption></figure>`,
 example:"A shop: HTML is the shelves and goods (what's there), CSS the décor and lighting (how it looks), and JavaScript the cashier: if the item is in stock (stock &gt; 0) they sell it; if not, they tell you it's sold out.",
 mistake:"Thinking JavaScript is a simplified Java. The slide is explicit: unrelated languages, developed by different companies. Only the name is similar.",
 linkback:"Lab 4 (part 1) said the same: interpreted, no compilation. Week 4 was about CSS (the second pillar); this week is the third.",
 q:{text:"In the slide's breakdown, <code>if (stock &gt; 0) { buy(); }</code> belongs to which layer?",opts:["HTML: structure","CSS: presentation","JavaScript: behavior","Java: compilation"],correct:2,why:"JavaScript = behavior: what it does, and when. A condition and an action are logic, not looks or content."}},

{id:"p2",title:"Where JavaScript lives",
 idea:"Three places: inline inside an attribute like onclick (quick but hard to maintain; avoid it), internal in a &lt;script&gt; on the page (for small snippets), and external in a .js file via &lt;script src&gt; (recommended, and what we use all term). Put the &lt;script&gt; just before &lt;/body&gt; or use defer so the HTML loads first.",
 body:`<table><tr><th>Kind</th><th>The slide's example</th><th>Affects</th><th>Verdict</th></tr>
 <tr><td><strong>1. Inline</strong></td><td><code>&lt;button onclick="go()"&gt;</code></td><td>one element</td><td>Quick, but hard to maintain: avoid it, just like inline CSS</td></tr>
 <tr><td><strong>2. Internal</strong></td><td><code>&lt;script&gt; console.log('hi'); &lt;/script&gt;</code></td><td>one page</td><td>Fine for small, page-specific snippets</td></tr>
 <tr><td><strong>3. External</strong> (USE THIS)</td><td><code>&lt;script src="script.js"&gt;&lt;/script&gt;</code></td><td>every page</td><td>Recommended: reusable, cacheable, and what we'll use all term</td></tr></table>
 ${PRE(`  ...page content...
  <script src="script.js"></script>
</body>`)}
 <p>The key rule: place your <code>&lt;script&gt;</code> tag <strong>just before the closing <code>&lt;/body&gt;</code></strong> tag (or use the <code>defer</code> attribute). That ensures the HTML is fully loaded before your JavaScript tries to interact with it ("Place it just before &lt;/body&gt; (or use defer) so the HTML exists first").</p>
 <p><strong>Why?</strong> The browser reads the page top to bottom. If a script in the head looks for <code>#email</code>, the input hasn't been created yet, so <code>querySelector</code> returns <code>null</code> and the code breaks.</p>`,
 example:"Like arranging the chairs in a wedding hall before the chairs arrive: there's nothing to arrange. The script has to come after the HTML (the chairs) exists.",
 mistake:"Thinking the &lt;script&gt; position doesn't matter. In the head without defer, the code runs before the elements exist, so getElementById or querySelector return null.",
 linkback:"Lab 4 (part 2) put &lt;script src&gt; in the head. Now there's a reason to put it before &lt;/body&gt;. It's the same inline/internal/external split as CSS (Lab 2).",
 q:{text:"A script in the &lt;head&gt; (no defer) runs <code>document.querySelector(\"#email\")</code>, and the input is lower down in the body. What happens?",opts:["It finds it normally","It returns null because the HTML hasn't loaded yet","The browser delays the script by itself","A syntax error"],correct:1,why:"The HTML hasn't been read down to the input, so there's no element. The fix: before &lt;/body&gt; or defer."}},

{id:"p3",title:"The Console: your first tool",
 idea:"console.log() prints a value to the DevTools Console, your main debugging tool from today. Print variables, function results and progress messages to see exactly what your code is doing. You can also type JavaScript into the Console directly, with no file.",
 body:`<ul><li><code>console.log()</code> prints a value to the browser's <strong>DevTools Console</strong>: your primary debugging tool from today onward.</li>
 <li>Use it constantly while learning: print variables, function results, and progress messages to see exactly what your code is doing.</li>
 <li>The Console panel also lets you type and run JavaScript directly, without a file at all: great for quick experiments.</li>
 <li>We lean on <code>console.log()</code> in Part A of the lab before we touch the DOM in Part B.</li></ul>
 ${PRE(C_CONSOLE)}
 ${RUN(C_CONSOLE,60,"console output")}<figcaption>Really running: the text, then 4 (2 + 2 was evaluated).</figcaption></figure>
 <p>To open the Console in a browser: <code>F12</code> or <code>Ctrl+Shift+I</code> (on a Mac <code>Cmd+Option+I</code>), then the Console tab (extra).</p>`,
 example:"console.log is like a doctor's thermometer: not a cure, but without it you're guessing. Instead of saying \"the code doesn't work\", print the value and see for yourself.",
 mistake:"Thinking console.log shows on the page for the user. It appears only in the DevTools Console, which an ordinary user never sees. And console.log doesn't return a value (part 11).",
 linkback:"Lab 4 (part 3) listed console.log among the four output methods. Here it becomes the main tool.",
 q:{text:"<code>console.log(2 + 2);</code> prints:",opts:["2 + 2","4","\"4\"","22"],correct:1,why:"The expression is evaluated first (2 + 2 = 4), then the value is printed. \"22\" would happen if both were strings."}},

{id:"p4",title:"Declaring variables: let and const",
 idea:"let is for a variable that will change. const is for one that won't be reassigned, and it's the default: always use it, switching to let only when you know you need reassignment. var is the old way with confusing scope rules, so avoid it in new code. Names are case-sensitive and written in camelCase.",
 body:`<ul><li><strong>let</strong> declares a variable that can be reassigned later: use it for values that will change.</li>
 <li><strong>const</strong> declares a variable that cannot be reassigned after its initial value: <strong>use it by default</strong>, and only switch to let when you know reassignment is needed.</li>
 <li><strong>var</strong> is the old way of declaring variables; it has confusing scoping rules and should be avoided in new code.</li>
 <li>Variable names are case-sensitive and conventionally written in <strong>camelCase</strong>: <code>firstName</code>, <code>totalPrice</code>.</li></ul>
 ${PRE(C_LETCONST)}
 <p>Try the line the slide comments out (this code really runs):</p>
 ${PRE(C_PI)}
 ${RUN(C_PI,90,"const reassignment output")}<figcaption>The first console.log ran, then a TypeError when we tried to change the const, so the last line never ran.</figcaption></figure>
 <h3>let or const?</h3>
 <div class="drill" data-drill="decl"></div>`,
 example:"const is like your national ID number: written once, never changes. let is like your wallet balance: it changes daily. If unsure, start with const; if you need to change it, the browser will tell you with an error, and then you switch to let.",
 mistake:"Thinking let is the normal choice and const is for special cases. The slide says the opposite: const by default, let only when you need reassignment.",
 linkback:"Lab 4 (parts 16 and 17) covered let, const and var in detail (block scope, hoisting). The lecture adds the practical rule: const first.",
 q:{text:"A counter that goes up each time the user clicks a button. Declare it with:",opts:["const, because it's the default","let, because its value will be reassigned","var, because it's faster","It needs no declaration"],correct:1,why:"The counter will change (count = count + 1), which is reassignment. const would throw a TypeError."}},

{id:"p5",title:"Primitive data types and template literals",
 idea:"String is text in quotes (\"\", '' or backticks), Number is one type for integers and decimals, Boolean is true or false, undefined means declared with no value yet, and null means intentionally empty. A template literal uses backticks and ${...} to insert values into text; it's cleaner than + and supports multiple lines.",
 body:`<h3>Primitive Data Types</h3>
 <table><tr><th>Type</th><th>From the slide</th></tr>
 <tr><td class="en">String</td><td>text, written in quotes: <code>"hello"</code>, <code>'hello'</code>, or <code>\`hello\`</code></td></tr>
 <tr><td class="en">Number</td><td>both integers and decimals share one type in JavaScript: <code>42</code>, <code>3.14</code>, <code>-7</code></td></tr>
 <tr><td class="en">Boolean</td><td>exactly two values, true or false: the backbone of every condition and comparison</td></tr>
 <tr><td class="en">undefined</td><td>a variable declared but not yet assigned</td></tr>
 <tr><td class="en">null</td><td>intentionally 'no value'</td></tr></table>
 <p>The last two are both distinct, meaningful absence-of-value types.</p>
 ${PRE(C_TYPES)}
 ${RUN(C_TYPES_RUN,64,"types output")}<figcaption>(The two console.log lines are ours, to show the types and values.)</figcaption></figure>
 <h3>Template Literals</h3>
 <ul><li>Backtick-quoted strings (<code>\`...\`</code>) allow embedded expressions using <code>\${...}</code>: far cleaner than string concatenation with +.</li>
 <li>Template literals also support real multi-line strings without special escape characters.</li>
 <li>We'll use these constantly starting today, whenever we build a message that mixes text and variable values: the modern, preferred way; prefer it over + concatenation.</li></ul>
 ${PRE(C_TPL)}
 ${RUN(C_TPL,84,"template literal output")}<figcaption>The same message both ways. Notice the template literal printed its embedded line break as is.</figcaption></figure>`,
 example:"A template literal is like a form with blanks: \"I am ${name} and I'm ${age}\". You fill the blanks instead of chopping the sentence up, gluing it with +, and forgetting the spaces.",
 mistake:"Writing \"Hi ${name}\" with double or single quotes. ${} works only inside backticks; otherwise it prints ${name} literally.",
 linkback:"Lab 4 (part 6) had 7 types (including BigInt and Object). The lecture focuses on the core primitives; objects come in the next part.",
 q:{text:"<code>let x; let y = null;</code> The difference between x and y:",opts:["None","x is undefined (nothing assigned); y is intentionally empty (null)","x holds 0 and y holds \"\"","x is an error"],correct:1,why:"undefined = declared but not yet assigned. null = intentionally 'no value'."}},

{id:"p6",title:"Arrays and objects",
 idea:"An array is ordered and accessed by index; an object has named properties accessed with a dot. The minimum mastery: create arrays and objects, read and write properties, and loop over an array. JSON is text, while a JavaScript object is a live value.",
 body:`<p>From single values to structured data: instead of one variable per value, we group the data.</p>
 ${PRE(C_OBJ)}
 ${RUN(C_OBJ,110,"arrays and objects output")}<figcaption>Alex, HTML, then a Skill line per array element (the same output the slide shows).</figcaption></figure>
 <ul><li><code>student.name</code>: reading a property by name (object).</li>
 <li><code>student.skills[0]</code>: the skills array, and <code>[0]</code> its first element.</li>
 <li><code>for (const skill of student.skills)</code>: a loop over every array element in order. <code>const</code> is allowed because each pass creates a new skill rather than changing the old one.</li></ul>
 <table><tr><th>Box on the slide</th><th>Text</th></tr>
 <tr><td>Minimum mastery</td><td>Create arrays and objects, read and write properties, loop over an array of objects.</td></tr>
 <tr><td>Common misconception</td><td>JSON is text; a JavaScript object is a live value. Arrays are ordered; objects have named properties.</td></tr></table>`,
 example:"An object is like a student ID card: every field has a name (id, name, year). An array is like a queue: everyone has a position, and the first is position 0.",
 mistake:"Confusing JSON with an object. JSON is text (a string) sent over the network; to use it you must turn it into an object first. The object itself is a value inside the program that you can modify. (That conversion is Week 6.)",
 linkback:"Lab 4 (parts 6 and 15): car.name and fruits[0]. Same idea here, but nested: an array inside an object.",
 q:{text:"How do you get \"CSS\" from the student object?",opts:["student.skills.CSS","student.skills[1]","student[1]","student.skills(1)"],correct:1,why:"skills is an array, \"CSS\" is its second element, and indexes start at 0, so [1]."}},

{id:"p7",title:"Operators: == vs === and logical operators",
 idea:"== (loose equality) converts types before comparing, so \"5\" == 5 is true. === (strict equality) compares value and type with no conversion, so \"5\" === 5 is false. Always use === and !==. && needs both sides, || needs one, ! flips.",
 body:`<h3>Comparison Operators: == vs. === (VERY IMPORTANT)</h3>
 <ul><li><strong>== ('loose equality')</strong> compares values after converting types if needed: <code>"5" == 5</code> is true, which often surprises beginners.</li>
 <li><strong>=== ('strict equality')</strong> compares both value AND type, with no conversion: <code>"5" === 5</code> is false.</li>
 <li><strong>Always prefer === and !==</strong> in your own code: they avoid type-coercion surprises entirely.</li>
 <li>This single habit prevents an enormous share of real-world JavaScript bugs.</li></ul>
 ${PRE(C_EQ)}
 ${RUN(C_EQ,110,"comparison output")}</figure>
 <h3>Logical Operators</h3>
 <ul><li><strong>&amp;&amp; (AND)</strong> is true only if both sides are true: used to require multiple conditions at once.</li>
 <li><strong>|| (OR)</strong> is true if at least one side is true: used to accept any of several conditions.</li>
 <li><strong>! (NOT)</strong> flips a boolean's value: true becomes false and vice versa.</li>
 <li>These combine directly with comparisons to build the conditions we use in if statements.</li></ul>
 ${PRE(C_LOGIC)}
 ${RUN(C_LOGIC,70,"logical output")}</figure>
 <h3>What's the result?</h3>
 <div class="drill" data-drill="eq"></div>`,
 example:"&amp;&amp; is like a club gate: you must be a member and carry your card. || is like a transport discount: student or over 65, either is enough. And === is like a bank clerk who won't accept \"five\" written in words in place of the number 5.",
 mistake:"Thinking \"5\" == 5 is false because one is text. == converts the type, so it's true, which is exactly why the slide says use ===. Also, age &lt; 13 || age &gt; 65 with age = 20 is false (neither holds).",
 linkback:"Lab 4 (part 9) had the same tables with x = 5. The lecture adds the rule: always prefer ===.",
 q:{text:"<code>let age = 16; let hasID = true;</code> The value of <code>age &gt;= 18 &amp;&amp; hasID</code>:",opts:["true","false","16","undefined"],correct:1,why:"&amp;&amp; is true only if both are true. age &gt;= 18 is false, so the result is false."}},

{id:"p8",title:"if / else and switch",
 idea:"if runs a block when the condition is true, else when it's false, and else if chains more conditions. Always use { } even for one line. switch compares one value against several cases; each case needs break or execution falls through to the next, and default works like a final else.",
 body:`<h3>if / else</h3>
 <ul><li><code>if (condition) { ... }</code> runs a block only when the condition evaluates to true.</li>
 <li><code>else { ... }</code> runs when the if condition was false; <code>else if</code> lets you chain additional conditions.</li>
 <li>Conditions are typically built from the comparison and logical operators.</li>
 <li>Curly braces are technically optional for single-statement blocks, <strong>but always use them</strong>: it prevents a very common class of bugs when code is edited later.</li></ul>
 ${PRE(C_IF)}
 ${RUN(C_IF,40,"if else output")}<figcaption>85 isn't &gt;= 90 but is &gt;= 80, so B.</figcaption></figure>
 <h3>switch</h3>
 <ul><li>switch compares <strong>one value against several possible cases</strong>: often cleaner than a long chain of else if statements.</li>
 <li>Each case needs a <strong>break</strong> statement, or execution <strong>'falls through'</strong> into the next case: usually not what you want.</li>
 <li><code>default</code> runs when no case matches, similar to a final else.</li>
 <li>Use switch when you're checking one variable against many specific values; use if/else for more general conditions (like grade &gt;= 90).</li></ul>
 ${PRE(C_SWITCH)}
 ${RUN(C_SWITCH,40,"switch output")}</figure>
 <p>Remove the break from the first case (our experiment) and you see the fall-through:</p>
 ${PRE(C_FALL)}
 ${RUN(C_FALL,60,"fall through output")}<figcaption>Both "Lecture day" and "Lab day" printed, even though day = "Mon".</figcaption></figure>`,
 example:"if/else if is like exam grading: 90 and above A, 80 and above B, otherwise C. switch is like the days list on the lab door: Monday lecture, Wednesday lab, any other day no class.",
 mistake:"Wrong condition order: if you write if (grade &gt;= 80) first, a 95 gets B because the first true condition wins and the rest are skipped. Start with the highest. And in a switch, a missing break isn't a syntax error; the code runs but prints more than intended.",
 linkback:"The conditions use === and &gt;= from the previous part; Lab 4 (part 10) had the weather and option examples.",
 q:{text:"In the grade code, if grade = 90 what prints?",opts:["A","B","C or below","A and B"],correct:0,why:"90 &gt;= 90 is true, so A, and that's it: after the first true condition, the rest are skipped."}},

{id:"p9",title:"Loops: for and while",
 idea:"for (initialization; condition; update): initialization once, condition before every pass, update after every pass; for a known count. while repeats as long as the condition is true, for an unknown count; if the condition starts false it never runs. You must change something inside or you get an infinite loop. Trace the first and last pass to avoid off-by-one errors.",
 body:`<h3>for Loops</h3>
 <ul><li><code>for (initialization; condition; update) { ... }</code> repeats a block a specific number of times.</li>
 <li>The initialization runs <strong>once</strong>; the condition is checked <strong>before</strong> every iteration; the update runs <strong>after</strong> every iteration.</li>
 <li>Classic use case: iterating a fixed number of times, or over the indices of an array (which we'll use with the DOM).</li>
 <li><strong>Off-by-one errors</strong> (looping one time too many or too few) are extremely common: always trace through your loop's first and last iteration by hand.</li></ul>
 ${PRE(C_FOR)}
 ${RUN(C_FOR,120,"for loop output")}</figure>
 <h3>while Loops</h3>
 <ul><li><code>while (condition) { ... }</code> repeats as long as the condition remains true: used when you don't know the exact number of iterations in advance.</li>
 <li>The condition is checked before each iteration; if it's false immediately, the loop body never runs at all.</li>
 <li>You must change something inside the loop that eventually makes the condition false; forgetting this creates an <strong>infinite loop</strong> that freezes your page.</li>
 <li>for loops and while loops can solve the same problems; choose whichever reads more clearly.</li></ul>
 ${PRE(C_WHILE)}
 ${RUN(C_WHILE,70,"while loop output")}<figcaption>Run 0, Run 1, Run 2: once count reached 3 the condition became false.</figcaption></figure>
 <h3>How many passes?</h3>
 <div class="drill" data-drill="loops"></div>`,
 example:"for is \"do 10 push-ups\": you know the count. while is \"drink water until you're not thirsty\": you don't know how many glasses. Forget count++ and you drink forever.",
 mistake:"i &lt;= 5 vs i &lt; 5: starting from 1, the first gives 5 passes and the second only 4. That's off-by-one. And the classic cause of an infinite loop: the variable in the condition never changes inside the loop (not using === or a template literal).",
 linkback:"Lab 4 (part 12) had for, while and do...while. Here a template literal (part 5) replaces + inside the loop.",
 q:{text:"<code>for (let i = 0; i &lt; 10; i += 2)</code> How many passes?",opts:["10","5","6","4"],correct:1,why:"i = 0, 2, 4, 6, 8; at i = 10 the condition i &lt; 10 is false. So 5 passes."}},

{id:"p10",title:"Functions: declarations, expressions and arrows",
 idea:"function name(parameters) { } defines a function and name(arguments) calls it. Declarations are hoisted, so you can call them before where they're written. A function expression (a function stored in a variable) is not hoisted, so define it before use. An arrow (=>) is shorter syntax; with a single expression you can drop the { } and return (implicit return).",
 body:`<h3>Function Declarations</h3>
 <ul><li>A function groups reusable code under a name, run whenever you 'call' it.</li>
 <li><code>function name(parameters) { ... }</code> defines a function; <code>name(arguments)</code> calls it.</li>
 <li>Function declarations are <strong>'hoisted'</strong>: you can call them earlier in your file than where they're written (though writing top-to-bottom is still clearer).</li>
 <li>Think of a function as a <strong>named recipe</strong>: write the steps once, use them whenever you need them.</li></ul>
 ${PRE(C_DECL)}
 ${RUN(C_DECL,50,"function declaration output")}</figure>
 <h3>Function Expressions &amp; Arrow Functions</h3>
 <ul><li>A function can also be stored in a variable, a <strong>'function expression'</strong>, which is <strong>NOT hoisted</strong>, so it must be defined before use.</li>
 <li><strong>Arrow functions (=&gt;)</strong> are a shorter, modern syntax for writing function expressions, especially common for short, simple functions.</li>
 <li>For a single-expression arrow function, the curly braces and return keyword can be omitted entirely (an <strong>'implicit return'</strong>).</li></ul>
 ${PRE(C_EXPR)}
 ${RUN(C_EXPR_RUN,50,"arrow function output")}<figcaption>25 from square(5), and (added by us) greet("Ada").</figcaption></figure>
 <p>The hoisting difference (our experiment):</p>
 ${PRE(C_HOIST)}
 ${RUN(C_HOIST,110,"hoisting output")}<figcaption>The declaration ran before its line; the expression threw a ReferenceError.</figcaption></figure>`,
 example:"A function is like the baked-pasta recipe in Mum's notebook: written once, and every time someone says \"make pasta\" (a call) it gets made. The parameters are \"for how many people\".",
 mistake:"Thinking every function can be called before it's defined. That's declarations only. const greet = function... or an arrow: call it before that line and you get a ReferenceError.",
 linkback:"Lab 4 (part 11) had only function declarations. Arrows are new, and const here is the same rule as part 4.",
 q:{text:"<code>const double = (n) =&gt; n * 2;</code> The value of <code>double(7)</code>:",opts:["undefined, since there's no return","14","n * 2","An error"],correct:1,why:"A single-expression arrow function returns implicitly, so it gives 14."}},

{id:"p11",title:"Parameters, arguments and return",
 idea:"Parameters are the names in the function's definition (a and b); arguments are the actual values at the call (3 and 4). return sends a value back to where the function was called; without it the function returns undefined. The classic bug: console.log inside the function instead of return, so the result 'disappears'.",
 body:`<ul><li><strong>Parameters</strong> are the named placeholders in a function's definition; <strong>arguments</strong> are the actual values passed in when calling it.</li>
 <li><strong>return</strong> sends a value back out of the function to wherever it was called: without it, a function implicitly returns <code>undefined</code>.</li>
 <li>A function can accept multiple parameters and return exactly one value (though that value can be a more complex structure, like an array or object).</li>
 <li>Understanding return clearly is essential: a very common beginner bug is using <code>console.log()</code> inside a function instead of return, then being confused why the result 'disappears'.</li></ul>
 ${PRE(C_RET)}
 ${RUN(C_RET,40,"return output")}</figure>
 <p>The same function with console.log instead of return (our experiment):</p>
 ${PRE(C_RET_BAD)}
 ${RUN(C_RET_BAD,50,"console.log instead of return output")}<figcaption>7 printed from inside, but result is undefined: nothing came back.</figcaption></figure>
 <table><tr><th></th><th><code>return a + b;</code></th><th><code>console.log(a + b);</code></th></tr>
 <tr><td>What it does</td><td>Hands the value back to the caller</td><td>Only shows it in the console</td></tr>
 <tr><td>Value of add(3, 4)</td><td>7</td><td>undefined</td></tr>
 <tr><td>Can you use the result?</td><td>Yes: add(3,4) * 2 = 14</td><td>No</td></tr></table>`,
 example:"return is like sending someone to buy bread and bring it back to you. console.log is like them buying it, showing it to you through the window, and walking off: you saw it, but you don't have it.",
 mistake:"Thinking a function that console.logs has the printed value as its result. Its value is undefined. And with no return at all the result is undefined, not 0, null or an error.",
 linkback:"Lab 4 (part 11) had returnData(). And the first slide (Watch out) listed \"console.log instead of return\" first.",
 q:{text:"In <code>add(3, 4)</code>, the 3 and 4 are called:",opts:["Parameters","Arguments","Return values","Global variables"],correct:1,why:"Arguments are the actual values passed in when calling. The a and b in the definition are the parameters."}},

{id:"p12",title:"Scope: where variables are visible",
 idea:"A let or const variable inside a function or { } block is visible only inside that block (block scope). A variable outside any function, at the top of the script, is global and visible everywhere. Keep variables as local as possible so parts of your code don't interfere with each other.",
 body:`<ul><li>A variable declared with <strong>let or const inside a function or a { } block</strong> is only visible inside that block: this is called <strong>block scope</strong>.</li>
 <li>A variable declared outside any function, at the top level of your script, has <strong>global scope</strong> and is visible everywhere.</li>
 <li>Prefer keeping variables as locally scoped as possible: it prevents different parts of your code from accidentally interfering with each other.</li>
 <li>We'll see scope matter directly once we write multiple functions that each need their own working variables in Part A of the lab.</li></ul>
 ${PRE(C_SCOPE)}
 ${RUN(C_SCOPE,64,"scope output")}<figcaption>total exists only inside calculateTotal, so outside it's a ReferenceError.</figcaption></figure>
 <p>To get the value outside, use what the function returns: <code>console.log(calculateTotal());</code> prints 10.</p>`,
 example:"A local variable is like your things in the wardrobe in your room: nobody outside the room can reach them or change them by accident. A global is like the fridge in the living room: everyone can reach it, and everyone can eat from it.",
 mistake:"Trying to read a function's variable from outside instead of using return. total doesn't exist outside at all; what comes out is the value return hands back.",
 linkback:"Lab 4 (parts 14 and 16) separated function scope (var) and block scope (let/const). Here let inside a function: same result, not visible outside.",
 q:{text:"<code>let x = 1; function f() { let y = 2; console.log(x + y); } f();</code> prints:",opts:["3","ReferenceError: x is not defined","1","ReferenceError: y is not defined"],correct:0,why:"x is global so it's visible inside f, and y is local to f. So 1 + 2 = 3."}},

{id:"p13",title:"The DOM and selecting elements",
 idea:"The DOM is the tree the browser builds in memory from your HTML; JavaScript can read and modify it and the page redraws instantly. getElementById gets one element by id, querySelector the first element matching any CSS selector, and querySelectorAll all of them as a list you can loop over.",
 body:`<h3>What Is the DOM, Again? (Recap)</h3>
 <ul><li>Recall from Week 2: the browser parses your HTML into an in-memory tree structure called the <strong>DOM (Document Object Model)</strong>.</li>
 <li>JavaScript can read AND modify this tree live, and the browser instantly re-renders the page to match: this is the foundation of everything today.</li>
 <li>Until now, our JavaScript only printed to the Console with console.log(); none of that touched the actual page.</li>
 <li>Now the exact same logic skills from the first half (functions, conditions, loops) get connected directly to real, visible page content.</li></ul>
 <figure class="fig">${SVG_DOM}<figcaption>The slide's figure: the form becomes a tree (html → body → h1 and form → input#email and button), and querySelector grabs a node from it.</figcaption></figure>
 <h3>Selecting Elements</h3>
 <table><tr><th>Method</th><th>Returns</th></tr>
 <tr><td><code>document.getElementById("id")</code></td><td>The single element with that exact id: fast and simple</td></tr>
 <tr><td><code>document.querySelector("CSS selector")</code></td><td>The <strong>FIRST</strong> element matching any CSS selector: classes, tags, attributes, anything you learned in Week 4</td></tr>
 <tr><td><code>document.querySelectorAll("CSS selector")</code></td><td><strong>ALL</strong> matching elements as a list you can loop over</td></tr></table>
 <p>querySelector/querySelectorAll are the modern, flexible default; reach for getElementById mainly out of habit or brevity.</p>
 ${PRE(C_SELECT)}
 ${RUN(C_SELECT,90,"selecting output",H_SELECT)}<figcaption>The small page has 3 elements with class="card", so allCards.length = 3.</figcaption></figure>
 <h3>Which method?</h3>
 <div class="drill" data-drill="sel"></div>`,
 example:"The DOM is like a family tree: html the grandparent, body the parent, form and h1 the children. getElementById is calling someone by their ID number, querySelector is \"the first one wearing red\", querySelectorAll is \"everyone wearing red\".",
 mistake:"Thinking querySelector(\".card\") returns all the cards. It returns only the first. Also, querySelector needs a full CSS selector: \"#email\" with the #, whereas getElementById(\"email\") takes no #.",
 linkback:"Week 2 explained the DOM tree and Week 4 the selectors (.class and #id). Here we use the same selectors from JavaScript.",
 q:{text:"You want to loop over every &lt;li&gt; inside <code>#menu</code>. Use:",opts:["getElementById(\"menu li\")","querySelector(\"#menu li\")","querySelectorAll(\"#menu li\")","getElementById(\"li\")"],correct:2,why:"querySelectorAll returns ALL matching elements as a list you can loop over. querySelector returns only the first."}},

{id:"p14",title:"Reading and changing content: textContent vs innerHTML",
 idea:"textContent reads or sets plain text safely; always use it with user-provided text. innerHTML reads or sets the content as HTML, tags included: powerful but dangerous with untrusted input (script injection). Course rule: textContent by default, innerHTML only for markup you fully control.",
 body:`<ul><li><strong>element.textContent</strong> reads or sets an element's plain text content, <strong>safely</strong>: always prefer this when working with user-provided text.</li>
 <li><strong>element.innerHTML</strong> reads or sets an element's content <strong>AS HTML</strong>, including tags: powerful, but dangerous if it ever includes untrusted user input (this can enable <strong>script injection attacks</strong>).</li>
 <li>As a rule for this course: use textContent by default; only use innerHTML when you deliberately need to insert real HTML markup you fully control.</li>
 <li>We'll apply this rule directly in the lab when displaying validation messages.</li></ul>
 ${PRE(C_TEXT)}
 ${RUN(C_TEXT,50,"textContent output",H_TEXT)}<figcaption>"Waiting..." changed to the message as soon as the script ran.</figcaption></figure>
 <h3>See the difference yourself (our demo)</h3>
 <p>The box holds text with tags in it. Press both buttons and compare:</p>
 ${RUN(C_TEXT2,170,"textContent vs innerHTML demo",H_TEXT2)}<figcaption>textContent shows the tags as ordinary characters. innerHTML turns them into real elements (the bold and the image); had that onerror been malicious code, it would have run. (alert is blocked in the demo.)</figcaption></figure>
 <h3>textContent or innerHTML?</h3>
 <div class="drill" data-drill="txt"></div>`,
 example:"textContent is like printing a customer's words on a sign exactly as written. innerHTML is like handing them the machine itself: if they type commands, the machine runs them. With strangers' words, just print.",
 mistake:"Thinking innerHTML is better because it \"does everything\". With user input that's exactly the danger: tags like &lt;img onerror&gt; run. The default exam answer: textContent.",
 linkback:"Lab 4 (part 3) used innerHTML to change #demo. The lecture says that's fine because the text is fixed and yours; with user data, use textContent.",
 q:{text:"You want to show the name a user typed in a form inside <code>&lt;p id=\"hi\"&gt;</code>. Safest:",opts:["hi.innerHTML = name","hi.textContent = name","hi.outerHTML = name","hi.style = name"],correct:1,why:"textContent: plain text, safely, so any tags in the name show as characters and never run."}},

{id:"p15",title:"Changing styles and classes",
 idea:"element.style.propertyName sets one inline CSS property, fine for a quick change. element.classList.add / remove / toggle adds, removes or flips a class, the preferred approach: styling stays in CSS and behaviour in JavaScript (separation of concerns).",
 body:`<ul><li><strong>element.style.propertyName</strong> sets one inline CSS property directly from JavaScript: fine for quick, one-off changes.</li>
 <li><strong>element.classList.add("name") / .remove("name") / .toggle("name")</strong> add, remove, or flip a CSS class: <strong>the preferred approach</strong> for most real interactivity.</li>
 <li>Toggling classes keeps your styling logic in CSS (where it belongs) and your behavior logic in JavaScript: a clean separation of concerns.</li>
 <li>We'll use <code>classList.toggle()</code> today to show/hide validation error messages.</li></ul>
 ${PRE(C_STYLE)}
 ${RUN(C_STYLE_RUN,110,"classList demo",H_STYLE)}<figcaption>The box appeared via style.display and took the error look from the class. Press the button to flip the class.</figcaption></figure>
 <h3>toggle with a second argument (from the worksheet)</h3>
 <p>(Extra) <code>toggle("name", true)</code> always adds the class, and <code>toggle("name", false)</code> always removes it (or leaves it off). Handy for validation: <code>input.classList.toggle("invalid", !isValid)</code> is one line instead of an if/else.</p>
 <table><tr><th>Call</th><th>Result</th></tr>
 <tr><td><code>classList.add("error")</code></td><td>Adds</td></tr>
 <tr><td><code>classList.remove("error")</code></td><td>Removes</td></tr>
 <tr><td><code>classList.toggle("error")</code></td><td>Flips: present → removed, absent → added</td></tr>
 <tr><td><code>classList.toggle("error", false)</code></td><td>Removes it (or leaves it off)</td></tr></table>`,
 example:"style.color is painting one wall by hand. classList is hanging a \"guest room\" sign on the room while all the décor is predefined in CSS: take the sign down and the room goes back to normal.",
 mistake:"Writing all styles from JavaScript (box.style.color, box.style.border…). That mixes looks with behaviour. The slide says classList is the preferred approach.",
 linkback:"Week 4: classes link HTML to CSS. Here JavaScript puts those classes on and takes them off, and CSS decides the look.",
 q:{text:"You want a menu to open and close with each click on the same button. Cleanest line:",opts:["menu.style.display = \"block\"","menu.classList.add(\"open\")","menu.classList.toggle(\"open\")","menu.innerHTML = \"open\""],correct:2,why:"toggle flips the class: every click flips it, and the .open look lives in CSS."}},

{id:"p16",title:"Events and addEventListener",
 idea:"An event is something that happens in the browser: a click, a key press, a submit, the page finishing loading. Event-driven programming means the code waits and reacts instead of running top to bottom once. element.addEventListener(\"eventType\", function) attaches a handler, and it's better than onclick in the HTML.",
 body:`<h3>What Are Events? (CORE CONCEPT)</h3>
 <ul><li>An <strong>event</strong> is something that happens in the browser: a click, a key press, a form submission, the page finishing loading.</li>
 <li><strong>Event-driven programming</strong> means your code reacts to these occurrences rather than running top-to-bottom once and stopping.</li>
 <li>This is a fundamentally different mental model from the first half's scripts: most of today's code will sit and wait, only running in response to user actions.</li>
 <li>Nearly every interactive feature on the modern Web (buttons, dropdowns, live validation) is built on this exact pattern.</li></ul>
 <figure class="fig">${SVG_EVENTS}<figcaption>The slide's figure: the page registers listeners, the code waits, the user acts, the handler runs and goes back to waiting.</figcaption></figure>
 <h3>addEventListener</h3>
 <ul><li><code>element.addEventListener("eventType", function)</code> attaches a handler function that runs whenever that event occurs on that element.</li>
 <li>Common event types: <code>"click"</code>, <code>"submit"</code>, <code>"input"</code>, <code>"change"</code>, <code>"keydown"</code>, <code>"mouseover"</code>.</li>
 <li>You can attach multiple listeners to the same element, and the same function to multiple elements: very flexible.</li>
 <li>Prefer addEventListener over old-style <code>onclick="..."</code> HTML attributes: it keeps behavior separate from structure, mirroring why we separate CSS from HTML.</li></ul>
 ${PRE(C_CLICK)}
 ${RUN(C_CLICK_RUN,130,"addEventListener demo",H_CLICK)}<figcaption>Click Save, and type in the box: the input event (added by us) fires on every character.</figcaption></figure>
 <h3>Which event?</h3>
 <div class="drill" data-drill="ev"></div>`,
 example:"An event listener is like a doorbell: the house doesn't open the door every minute to check for visitors. It waits, and when the bell rings (event) someone goes to open it (handler).",
 mistake:"Writing button.addEventListener(\"click\", save()) with parentheses. That runs save immediately, once, and the listener gets its return value instead of the function. Correct: save without (), or function () { ... }. (Extra)",
 linkback:"Lab 4 used onclick=\"...\" inside the HTML, and part 2 here said inline is hard to maintain. addEventListener is the replacement.",
 q:{text:"Why is addEventListener better than <code>onclick=\"...\"</code> in the HTML?",opts:["It executes faster","It separates behaviour from structure and allows several listeners","onclick doesn't work in new browsers","addEventListener needs no function"],correct:1,why:"It keeps behavior separate from structure, and you can attach multiple listeners to the same element."}},

{id:"p17",title:"The event object and preventDefault",
 idea:"Every handler receives an event object describing what happened. event.target is the exact element the event occurred on. event.preventDefault() stops the browser's default behaviour, which is critical for forms because the default is a page reload; we call it on every submit so our own validation runs first.",
 body:`<ul><li>Every event handler automatically receives an <strong>event object</strong> describing what happened.</li>
 <li><strong>event.target</strong> refers to the exact element the event occurred on: useful when one handler covers many elements.</li>
 <li><strong>event.preventDefault()</strong> stops the browser's default behavior for that event: critical for forms, where the default is an immediate page reload/navigation.</li>
 <li>We will call <code>preventDefault()</code> on every form submission from now on, so we can run our own validation logic first.</li></ul>
 ${PRE(C_SUBMIT)}
 ${RUN(C_SUBMIT_RUN,90,"submit preventDefault demo",H_SUBMIT,true)}<figcaption>Click Send: the page doesn't reload, and event.target is the form itself. (The const form line is ours.)</figcaption></figure>
 <h3>Why validate again on submit? (from the worksheet)</h3>
 <p>Even if you validate on the input event as the user types, re-check every field inside the submit handler: a user can submit without ever triggering the input event (for example, pasting then submitting instantly, or leaving a field they never touched empty).</p>`,
 example:"preventDefault is like catching a letter before it drops into the postbox: \"wait, let me check the address first\". Without it the letter (the form) goes off and the page reloads before you check anything.",
 mistake:"Confusing preventDefault with stopPropagation or form.reset(). What stops the reload is event.preventDefault(). And it should come first in the handler, before any code that might throw.",
 linkback:"The forms from Week 3 and Lab 2 submitted and reloaded. Now we catch them with a submit listener (part 16) before they go.",
 q:{text:"One handler is attached to 10 buttons. How do you know which button was clicked?",opts:["this.name","event.target","event.preventDefault()","document.querySelector(\"button\")"],correct:1,why:"event.target refers to the exact element the event occurred on: useful when one handler covers many elements."}},

{id:"p18",title:"Worksheet short answers",
 idea:"Model answers for the Week 5 worksheet's written questions: == vs ===, what scope means for let inside a function, testing the boundary between 90 and 89, and textContent vs innerHTML.",
 body:`<p>The worksheet header says "6 questions", but only 4 are printed. Model answers built from the slides:</p>
 <h3>1. == vs === with an example, and which to use</h3>
 <p><code>==</code> (loose) converts types before comparing, so <code>"5" == 5</code> is true. <code>===</code> (strict) compares value and type with no conversion, so <code>"5" === 5</code> is false. Always use <code>===</code> and <code>!==</code> to avoid type-coercion surprises.</p>
 <h3>2. What scope means for a let variable inside a function</h3>
 <p>The variable is visible only inside the function (or the { } block) where it was declared. Outside it doesn't exist, and using it gives <code>ReferenceError: ... is not defined</code>. This stops different functions from clobbering each other's variables.</p>
 <h3>3. The boundary condition between 90 (A) and 89 (B)</h3>
 ${PRE(`function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  return "C or below";
}

console.log(getGrade(90) === "A");   // must be true: 90 is included in A
console.log(getGrade(89) === "B");   // must be true: 89 is not an A`)}
 ${RUN(`function getGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  return "C or below";
}
console.log(getGrade(90) === "A");
console.log(getGrade(89) === "B");`,50,"boundary test output")}<figcaption>Both true. Had someone written score &gt; 90 instead of &gt;= 90, a 90 would get B and the first test would fail.</figcaption></figure>
 <h3>4. textContent vs innerHTML</h3>
 <p><code>textContent</code> treats content as plain text, so any tags show as characters: safe, and the default, especially for user-provided data. <code>innerHTML</code> parses the text as HTML and creates real elements: use it only when you need real markup you control, because with untrusted input it can allow script injection.</p>`,
 example:"Like revising model essay answers: state the definition, then a small code example, then \"which one we use and why\". Those three get full marks.",
 mistake:"For the boundary question, testing only 95 and 85. Those are far from the boundary and won't catch a &gt; vs &gt;= mistake. You must test exactly 90 and 89.",
 linkback:"Each answer goes back to a part: == and === (part 7), scope (part 12), if/else (part 8), textContent (part 14).",
 q:{text:"To be sure a grade calculator separates A (90 and up) from B correctly, you test:",opts:["95 and 85","90 and 89","100 and 0","80 and 70"],correct:1,why:"A boundary test: the value exactly on the boundary (90) and the one just below it (89)."}}
];

const LECTURE={
key:"web-programming/05",
title:"Web Programming - Week 5",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:5,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 5",
     sub:"JavaScript Fundamentals &amp; the DOM · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 5: JavaScript Fundamentals &amp; the DOM</span> و الـ <span class="en">Week 5 Worksheet</span> (ECU). الكود في الصفحة بيشتغل فعلاً والناتج اللي تحته حقيقي.'},
 en:{title:"Web Programming · Week 5",
     sub:"JavaScript Fundamentals &amp; the DOM · CSC3101 · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 5: JavaScript Fundamentals &amp; the DOM</span> slides and the <span class="en">Week 5 Worksheet</span> (ECU). The code on this page really runs, and the output below it is real.'}
},
parts:{ar:AR,en:EN},

drills:{
 decl:{choices:[{v:"let",label:"let"},{v:"const",label:"const"}],
  ar:[
   {t:"const pi = 3.14159",a:"const",why:"مش هيتغير."},
   {t:"score هيزيد مع كل إجابة صح",a:"let",why:"reassignment."},
   {t:"عداد الـ loop: for (… i = 1; i &lt;= 5; i++)",a:"let",why:"i++ بيعيد تعيينه."},
   {t:"const student = {…} وبعدين student.year = 4",a:"const",why:"تعديل property مش reassignment للمتغير."},
   {t:"الزرار اللي جبته بـ querySelector",a:"const",why:"نفس الـ element طول الوقت."},
   {t:"رسالة بتتبني حتة حتة: msg = msg + \"…\"",a:"let",why:"reassignment."}],
  en:[
   {t:"const pi = 3.14159",a:"const",why:"It won't change."},
   {t:"score goes up with every right answer",a:"let",why:"Reassignment."},
   {t:"A loop counter: for (… i = 1; i &lt;= 5; i++)",a:"let",why:"i++ reassigns it."},
   {t:"const student = {…} then student.year = 4",a:"const",why:"Changing a property isn't reassigning the variable."},
   {t:"The button you got with querySelector",a:"const",why:"The same element throughout."},
   {t:"A message built up piece by piece: msg = msg + \"…\"",a:"let",why:"Reassignment."}]},
 eq:{choices:[{v:"T",label:"true"},{v:"F",label:"false"}],
  ar:[
   {t:"\"5\" == 5",a:"T",why:"== بيحوّل النوع."},
   {t:"\"5\" === 5",a:"F",why:"نوع مختلف."},
   {t:"5 !== 3",a:"T",why:"مختلفين."},
   {t:"0 === false",a:"F",why:"number و boolean."},
   {t:"age = 20: age &gt;= 18 &amp;&amp; true",a:"T",why:"الاتنين true."},
   {t:"age = 20: age &lt; 13 || age &gt; 65",a:"F",why:"ولا واحد."},
   {t:"!true",a:"F",why:"! بيقلب."}],
  en:[
   {t:"\"5\" == 5",a:"T",why:"== converts the type."},
   {t:"\"5\" === 5",a:"F",why:"Different types."},
   {t:"5 !== 3",a:"T",why:"They differ."},
   {t:"0 === false",a:"F",why:"A number and a boolean."},
   {t:"age = 20: age &gt;= 18 &amp;&amp; true",a:"T",why:"Both true."},
   {t:"age = 20: age &lt; 13 || age &gt; 65",a:"F",why:"Neither."},
   {t:"!true",a:"F",why:"! flips it."}]},
 loops:{choices:[{v:"0",label:"0"},{v:"3",label:"3"},{v:"4",label:"4"},{v:"5",label:"5"},{v:"inf",label:{ar:"مالانهاية",en:"Infinite"}}],
  ar:[
   {t:"for (let i = 1; i &lt;= 5; i++)",a:"5",why:"1 لـ 5."},
   {t:"for (let i = 1; i &lt; 5; i++)",a:"4",why:"1 لـ 4: off-by-one."},
   {t:"let count = 0; while (count &lt; 3) { …; count++; }",a:"3",why:"0، 1، 2."},
   {t:"let count = 5; while (count &lt; 3) { … }",a:"0",why:"الشرط false من الأول."},
   {t:"let count = 0; while (count &lt; 3) { console.log(count); }",a:"inf",why:"count مش بيتغير."}],
  en:[
   {t:"for (let i = 1; i &lt;= 5; i++)",a:"5",why:"1 to 5."},
   {t:"for (let i = 1; i &lt; 5; i++)",a:"4",why:"1 to 4: off-by-one."},
   {t:"let count = 0; while (count &lt; 3) { …; count++; }",a:"3",why:"0, 1, 2."},
   {t:"let count = 5; while (count &lt; 3) { … }",a:"0",why:"The condition is false from the start."},
   {t:"let count = 0; while (count &lt; 3) { console.log(count); }",a:"inf",why:"count never changes."}]},
 sel:{choices:[{v:"id",label:"getElementById"},{v:"qs",label:"querySelector"},{v:"qsa",label:"querySelectorAll"}],
  ar:[
   {t:"كل الكروت اللي ليها class=\"card\" عشان تلف عليهم",a:"qsa",why:"ALL matching elements."},
   {t:"element واحد id بتاعه pageTitle، وعايز اسم الـ id بس من غير #",a:"id",why:"getElementById(\"pageTitle\")."},
   {t:"أول input جوه الـ form: \"form input\"",a:"qs",why:"FIRST element matching."},
   {t:"كل الـ inputs اللي عليها required: \"input[required]\"",a:"qsa",why:"كلهم كـ list."}],
  en:[
   {t:"Every card with class=\"card\", to loop over them",a:"qsa",why:"ALL matching elements."},
   {t:"One element with id pageTitle, using just the id name without #",a:"id",why:"getElementById(\"pageTitle\")."},
   {t:"The first input inside the form: \"form input\"",a:"qs",why:"The FIRST matching element."},
   {t:"Every input that has required: \"input[required]\"",a:"qsa",why:"All of them, as a list."}]},
 txt:{choices:[{v:"t",label:"textContent"},{v:"h",label:"innerHTML"}],
  ar:[
   {t:"تعرض تعليق كتبه المستخدم",a:"t",why:"user-provided text: الآمن."},
   {t:"تعرض رسالة validation: \"Email is required\"",a:"t",why:"نص عادي، والقاعدة textContent by default."},
   {t:"تحط قايمة &lt;li&gt; انت كاتبها بنفسك في الكود",a:"h",why:"markup حقيقي انت متحكم فيه بالكامل."},
   {t:"تعرض اسم منتج جاي من search box",a:"t",why:"input مش موثوق."}],
  en:[
   {t:"Show a comment the user wrote",a:"t",why:"User-provided text: the safe one."},
   {t:"Show a validation message: \"Email is required\"",a:"t",why:"Plain text; the rule is textContent by default."},
   {t:"Insert a list of &lt;li&gt; items you wrote yourself in the code",a:"h",why:"Real markup you fully control."},
   {t:"Show a product name taken from a search box",a:"t",why:"Untrusted input."}]},
 ev:{choices:[{v:"click",label:"click"},{v:"submit",label:"submit"},{v:"input",label:"input"},{v:"change",label:"change"},{v:"keydown",label:"keydown"},{v:"mouseover",label:"mouseover"}],
  ar:[
   {t:"تشيك على الإيميل مع كل حرف بيتكتب",a:"input",why:"بيشتغل مع كل keystroke جوه الخانة."},
   {t:"المستخدم داس Send في الفورم",a:"submit",why:"form submission."},
   {t:"المستخدم اختار حاجة من dropdown وخلص",a:"change",why:"بعد ما القيمة تتغير وتتأكد. (شرح إضافي)"},
   {t:"توري tooltip لما الماوس يعدّي على صورة",a:"mouseover",why:"الماوس دخل على الـ element."},
   {t:"زرار Save",a:"click",why:"دوسة."},
   {t:"تقفل نافذة لما المستخدم يدوس Escape",a:"keydown",why:"key press."}],
  en:[
   {t:"Check the email on every character typed",a:"input",why:"Fires on every keystroke inside the field."},
   {t:"The user pressed Send on the form",a:"submit",why:"A form submission."},
   {t:"The user picked something from a dropdown",a:"change",why:"After the value changes and is committed. (Extra)"},
   {t:"Show a tooltip when the mouse passes over an image",a:"mouseover",why:"The mouse entered the element."},
   {t:"A Save button",a:"click",why:"A click."},
   {t:"Close a window when the user presses Escape",a:"keydown",why:"A key press."}]}
},

final:{
ar:[
 {text:"أنهي keyword تستخدم افتراضياً لمتغير مش هيتعاد تعيينه؟",opts:["var","let","const","static"],correct:2,part:"p4",why:"const: use it by default."},
 {text:"<code>console.log(\"5\" === 5)</code> بيطبع:",opts:["true","false","\"5\"","undefined"],correct:1,part:"p7",why:"=== بيقارن النوع كمان: string مقابل number."},
 {text:"أنهي جملة عن الـ return صح؟",opts:["console.log() جوه الـ function بيرجّع القيمة للي نادى","return بيرجّع القيمة للي نادى؛ و console.log() بيعرضها بس","function من غير return بترجّع 0","الـ arrow functions مينفعش فيها return"],correct:1,part:"p11",why:"return sends a value back؛ console.log بيعرض بس."},
 {text:"case في switch ناقصه break. إيه اللي بيحصل؟",opts:["syntax error","التنفيذ بيكمّل (falls through) في الـ case اللي بعده","الـ switch كله بيتعدّى","الـ default بس هو اللي بيشتغل"],correct:1,part:"p8",why:"execution 'falls through' into the next case."},
 {text:"أشهر سبب لـ infinite while loop:",opts:["استخدام === بدل ==","متغير الشرط مش بيتغير ناحية إنه يبقى false","template literal جوه الـ loop","تعريف متغير الـ loop بـ const"],correct:1,part:"p9",why:"You must change something inside the loop that eventually makes the condition false."},
 {text:"<code>const name = \"Ada\"</code>. أنهي سطر بيعمل Hi Ada بـ template literal؟",opts:["\"Hi ${name}\"","`Hi ${name}`","'Hi ${name}'","Hi {name}"],correct:1,part:"p5",why:"الـ ${} بيشتغل جوه backticks بس."},
 {text:"function من غير return statement بترجّع:",opts:["null","0","undefined","error"],correct:2,part:"p11",why:"without it, a function implicitly returns undefined."},
 {text:"أنهي method بترجّع كل العناصر اللي بتطابق CSS selector كـ list؟",opts:["document.getElementById","document.querySelector","document.querySelectorAll","document.createElement"],correct:2,part:"p13",why:"querySelectorAll returns ALL matching elements as a list."},
 {text:"أنهي property الأأمن افتراضياً لعرض نص ممكن يكون فيه input من المستخدم؟",opts:["innerHTML","textContent","outerHTML","style"],correct:1,part:"p14",why:"textContent: plain text, safely."},
 {text:"إيه اللي لازم يتنادى في الـ submit handler عشان الصفحة متعملش reload؟",opts:["event.stopPropagation()","event.preventDefault()","form.reset()","console.log()"],correct:1,part:"p17",why:"preventDefault() stops the browser's default behavior: الـ reload."},
 {text:"أنهي event بيشتغل مع كل keystroke جوه text field؟",opts:["change","click","input","submit"],correct:2,part:"p16",why:"input بيشتغل مع كل تغيير في القيمة وانت بتكتب. (شرح إضافي؛ السلايد بيذكره ضمن الـ event types.)"},
 {text:"ليه تعيد الـ validation على كل الخانات في الـ submit handler حتى لو بتعمل validation مع الـ input؟",opts:["الـ submit validation optional لو فيه input validation","المستخدم ممكن يعمل submit من غير ما الـ input event يشتغل (مثلاً يلزق ويبعت على طول)","textContent محتاجها","addEventListener بيشتغل مرة واحدة بس"],correct:1,part:"p17",why:"خانة عمرها ما اتلمست أو اتلزق فيها مش هتعدّي على الـ input validation."},
 {text:"<code>element.classList.toggle(\"invalid\", false)</code> بيعمل إيه؟",opts:["بيضيف class اسمها invalid","بيشيل الـ invalid (أو يسيبها مش موجودة)","بيقلب الـ class بغض النظر عن الـ argument التاني","error"],correct:1,part:"p15",why:"الـ argument التاني false = اشيلها دايماً."},
 {text:"فين أحسن مكان للـ &lt;script src=\"script.js\"&gt; لو مش هتستخدم defer؟",opts:["أول الـ &lt;head&gt;","قبل &lt;/body&gt; على طول","قبل &lt;html&gt;","جوه الـ &lt;title&gt;"],correct:1,part:"p2",why:"just before the closing &lt;/body&gt; so the HTML exists first."},
 {text:"<code>const square = (n) =&gt; n * n; console.log(square(5));</code>",opts:["10","25","undefined","n * n"],correct:1,part:"p10",why:"implicit return: 5 * 5 = 25."},
 {text:"\"JSON is text; a JavaScript object is a ...\"",opts:["string","live value","array","function"],correct:1,part:"p6",why:"Common misconception على السلايد: JSON is text; a JavaScript object is a live value."}],
en:[
 {text:"Which keyword should you use by default for a variable that won't be reassigned?",opts:["var","let","const","static"],correct:2,part:"p4",why:"const: use it by default."},
 {text:"<code>console.log(\"5\" === 5)</code> prints:",opts:["true","false","\"5\"","undefined"],correct:1,part:"p7",why:"=== compares the type too: a string vs a number."},
 {text:"Which statement about return is correct?",opts:["console.log() inside a function sends the value back to the caller","return sends a value back to the caller; console.log() only displays it","A function without return returns 0","Arrow functions can't use return"],correct:1,part:"p11",why:"return sends a value back; console.log only displays it."},
 {text:"A switch case is missing its break. What happens?",opts:["A syntax error","Execution falls through into the next case","The whole switch is skipped","Only the default runs"],correct:1,part:"p8",why:"Execution 'falls through' into the next case."},
 {text:"The most likely cause of an infinite while loop:",opts:["Using === instead of ==","The condition variable is never updated toward becoming false","A template literal inside the loop","Declaring the loop variable with const"],correct:1,part:"p9",why:"You must change something inside the loop that eventually makes the condition false."},
 {text:"<code>const name = \"Ada\"</code>. Which line builds Hi Ada with a template literal?",opts:["\"Hi ${name}\"","`Hi ${name}`","'Hi ${name}'","Hi {name}"],correct:1,part:"p5",why:"${} works only inside backticks."},
 {text:"A function with no return statement returns:",opts:["null","0","undefined","An error"],correct:2,part:"p11",why:"Without it, a function implicitly returns undefined."},
 {text:"Which method returns all elements matching a CSS selector as a list?",opts:["document.getElementById","document.querySelector","document.querySelectorAll","document.createElement"],correct:2,part:"p13",why:"querySelectorAll returns ALL matching elements as a list."},
 {text:"Which property is the safer default for showing text that may include user input?",opts:["innerHTML","textContent","outerHTML","style"],correct:1,part:"p14",why:"textContent: plain text, safely."},
 {text:"What must be called in a submit handler to stop the page reloading?",opts:["event.stopPropagation()","event.preventDefault()","form.reset()","console.log()"],correct:1,part:"p17",why:"preventDefault() stops the browser's default behavior: the reload."},
 {text:"Which event fires on every keystroke inside a text field?",opts:["change","click","input","submit"],correct:2,part:"p16",why:"input fires on every value change as you type. (Extra; the slide lists it among the event types.)"},
 {text:"Why re-validate every field in the submit handler even if you validate on input?",opts:["Submit validation is optional if input validation exists","A user can submit without ever triggering the input event (e.g. pasting then submitting instantly)","textContent requires it","addEventListener only works once"],correct:1,part:"p17",why:"A field never touched, or pasted into, may never pass through input validation."},
 {text:"What does <code>element.classList.toggle(\"invalid\", false)</code> do?",opts:["Adds the class invalid","Removes invalid (or leaves it off)","Flips the class regardless of the second argument","Throws an error"],correct:1,part:"p15",why:"A second argument of false means always remove."},
 {text:"Where is the best place for &lt;script src=\"script.js\"&gt; if you don't use defer?",opts:["At the top of &lt;head&gt;","Just before &lt;/body&gt;","Before &lt;html&gt;","Inside &lt;title&gt;"],correct:1,part:"p2",why:"Just before the closing &lt;/body&gt; so the HTML exists first."},
 {text:"<code>const square = (n) =&gt; n * n; console.log(square(5));</code>",opts:["10","25","undefined","n * n"],correct:1,part:"p10",why:"Implicit return: 5 * 5 = 25."},
 {text:"\"JSON is text; a JavaScript object is a ...\"",opts:["string","live value","array","function"],correct:1,part:"p6",why:"The slide's common misconception: JSON is text; a JavaScript object is a live value."}]
},

keyPoints:{
ar:[
 "JS = behavior (الركن التالت)، interpreted، ملهاش علاقة بـ Java. External .js قبل &lt;/body&gt; أو بـ defer؛ ابعد عن inline onclick.",
 "const افتراضياً، let لو هيتعاد تعيينه، var لأ. camelCase. Types: String, Number, Boolean, undefined (ما اتحطش)، null (فاضي عن قصد).",
 "Template literal: `Hi ${name}` بـ backticks بس. Arrays ordered بالـ index، objects بأسماء properties؛ JSON نص مش object.",
 "=== دايماً (\"5\" == 5 true، \"5\" === 5 false). &amp;&amp; الاتنين، || واحد، ! يقلب. if/else بأقواس دايماً؛ switch محتاج break وإلا fall through.",
 "for للعدد المعروف، while للمش معروف؛ غيّر متغير الشرط وإلا infinite loop؛ اختبر أول وآخر لفة (off-by-one).",
 "Declarations hoisted، expressions لأ؛ arrow بـ implicit return. return بيرجّع، console.log بيعرض بس؛ من غير return = undefined. let جوه function مش ظاهر برّه.",
 "getElementById / querySelector (أول واحد) / querySelectorAll (كلهم). textContent افتراضياً، innerHTML لـ markup انت متحكم فيه بس. classList.toggle أحسن من style.",
 "addEventListener(\"click\", fn) بدل onclick. event.target = الـ element. event.preventDefault() في كل submit، وأعد الـ validation فيه."],
en:[
 "JS = behavior (the third pillar), interpreted, unrelated to Java. External .js before &lt;/body&gt; or with defer; avoid inline onclick.",
 "const by default, let if it will be reassigned, never var. camelCase. Types: String, Number, Boolean, undefined (not assigned), null (intentionally empty).",
 "Template literal: `Hi ${name}`, backticks only. Arrays are ordered by index, objects have named properties; JSON is text, not an object.",
 "Always === (\"5\" == 5 true, \"5\" === 5 false). && both, || one, ! flips. if/else always with braces; switch needs break or it falls through.",
 "for for a known count, while for an unknown one; change the condition variable or loop forever; test the first and last pass (off-by-one).",
 "Declarations are hoisted, expressions aren't; arrows have implicit return. return hands back, console.log only displays; no return = undefined. let inside a function isn't visible outside.",
 "getElementById / querySelector (first) / querySelectorAll (all). textContent by default, innerHTML only for markup you control. classList.toggle beats style.",
 "addEventListener(\"click\", fn) instead of onclick. event.target = the element. event.preventDefault() on every submit, and re-validate there."]
},

glossary:[
 ["Scripting language","لغة بتضيف interactivity و logic للصفحة","A language that adds interactivity and logic to pages"],
 ["Interpreted","الـ browser بيشغّل الكود على طول من غير compilation","The browser runs code directly, no compile step"],
 ["defer","attribute بيأجّل السكريبت لحد ما الـ HTML يتحمّل","Attribute that delays a script until the HTML is parsed"],
 ["DevTools Console","المكان اللي console.log بيطبع فيه","Where console.log prints"],
 ["let / const / var","متغير يتعاد تعيينه / مش بيتعاد / الطريقة القديمة","Reassignable / not reassignable / the old way"],
 ["camelCase","كتابة الأسماء: firstName, totalPrice","Naming style: firstName, totalPrice"],
 ["undefined / null","اتعرّف من غير قيمة / فاضي عن قصد","Declared without a value / intentionally empty"],
 ["Template literal","نص بـ backticks فيه ${...}","A backtick string with ${...}"],
 ["Loose / strict equality","== بيحوّل النوع / === من غير تحويل","== converts types / === doesn't"],
 ["Fall through","التنفيذ بيكمّل للـ case اللي بعده من غير break","Execution runs into the next case without break"],
 ["Off-by-one error","loop بيلف مرة زيادة أو ناقصة","A loop running one time too many or too few"],
 ["Infinite loop","loop شرطه مش بيبقى false أبداً","A loop whose condition never becomes false"],
 ["Hoisting","تقدر تنادي function declaration قبل سطرها","Calling a function declaration before its line"],
 ["Function expression","function محطوطة في variable، مش hoisted","A function stored in a variable, not hoisted"],
 ["Arrow function / implicit return","(n) =&gt; n * n، بيرجّع من غير return","(n) =&gt; n * n, returns without the keyword"],
 ["Parameter / argument","الاسم في التعريف / القيمة وقت النداء","The name in the definition / the value at the call"],
 ["Block scope / global scope","ظاهر جوه الـ { } بس / ظاهر في كل حتة","Visible only inside { } / visible everywhere"],
 ["DOM","الشجرة اللي الـ browser بيبنيها من الـ HTML","The tree the browser builds from the HTML"],
 ["querySelector / querySelectorAll","أول element يطابق / كل العناصر","First matching element / all of them"],
 ["textContent / innerHTML","نص عادي آمن / محتوى كـ HTML","Safe plain text / content as HTML"],
 ["Script injection","كود خبيث بيدخل عن طريق innerHTML","Malicious code entering via innerHTML"],
 ["classList","add / remove / toggle لـ CSS classes","add / remove / toggle CSS classes"],
 ["Event / event-driven","حاجة بتحصل / كود بيستنى ويرد","Something that happens / code that waits and reacts"],
 ["addEventListener","بيربط handler بـ event على element","Attaches a handler for an event on an element"],
 ["event.target","الـ element اللي الحدث حصل عليه","The element the event occurred on"],
 ["preventDefault()","بيوقّف السلوك الافتراضي (reload الفورم)","Stops the default behaviour (form reload)"]
],

tables:[
 {title:{ar:"أين تكتب الـ JavaScript",en:"Where JavaScript lives"},head:{ar:["النوع","مثال","الحكم"],en:["Kind","Example","Verdict"]},en:[0,1],
  rows:[["Inline","onclick=\"go()\"",{ar:"ابعد عنه",en:"Avoid"}],["Internal","&lt;script&gt;…&lt;/script&gt;",{ar:"snippets صغيرة",en:"Small snippets"}],["External","&lt;script src=\"script.js\"&gt;",{ar:"المفضّل، قبل &lt;/body&gt;",en:"Recommended, before &lt;/body&gt;"}]]},
 {title:{ar:"اختيار وتعديل الـ DOM",en:"Selecting and changing the DOM"},head:{ar:["الكود","بيعمل إيه"],en:["Code","Does"]},en:[0],
  rows:[["getElementById(\"id\")",{ar:"element واحد بالـ id",en:"One element by id"}],["querySelector(\"sel\")",{ar:"أول element يطابق",en:"First match"}],["querySelectorAll(\"sel\")",{ar:"كل العناصر كـ list",en:"All matches as a list"}],["el.textContent",{ar:"نص عادي (آمن)",en:"Plain text (safe)"}],["el.innerHTML",{ar:"HTML (خطر مع input المستخدم)",en:"HTML (risky with user input)"}],["el.classList.toggle(\"x\")",{ar:"يقلب class",en:"Flips a class"}],["el.addEventListener(\"click\", fn)",{ar:"يربط handler",en:"Attaches a handler"}],["event.preventDefault()",{ar:"يمنع الـ reload",en:"Stops the reload"}]]},
 {title:{ar:"Watch out (من أول سلايد)",en:"Watch out (from the first slide)"},head:{ar:["الغلط","الصح"],en:["Mistake","Fix"]},en:[0,1],
  rows:[["console.log inside a function","return"],["==","==="],["form submit without preventDefault()","event.preventDefault()"]]}
]
};
