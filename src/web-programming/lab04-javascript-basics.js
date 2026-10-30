/* Web & Network Programming (CSC3101) · Lab 4 · Basics of JavaScript
   Source: "Lecture 4/Lab4-JS.pptx" (46 slides, content is screenshots; read from the rendered slides). */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;
/* RUN: the slide's code really runs in a sandboxed frame; console.log, document.write and errors show below it. */
const RUN_HEAD=`<body style="font:14px/1.5 ui-monospace,Consolas,monospace;margin:8px;color:#111;background:#fff">`+
 `<script>(function(){function f(v){return typeof v==="string"?v:(v&&typeof v==="object")?JSON.stringify(v):String(v)}`+
 `function add(t,c){var d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;document.body.appendChild(d)}`+
 `console.log=function(){add([].map.call(arguments,f).join(" "))};`+
 `window.onerror=function(m){add(String(m).replace(/^Uncaught /,"Uncaught "),"#c00000");return true};`+
 `window.alert=function(m){add("[alert] "+m,"#555")}})()<\/script>`;
const RUN=(code,h,label)=>`<figure class="fig"><iframe title="${label}" sandbox="allow-scripts" loading="lazy" srcdoc="${escH(RUN_HEAD+"<script>"+code+"<\/script></body>").replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;

/* ---------- code shown on the slides (verbatim, reformatted onto lines) ---------- */
const C_CHANGE=`<p id="demo">java script can change html content</p>
<button onclick="document.getElementById('demo').innerHTML='hello js'">click me</button>`;
const C_ATTR=`<p>JavaScript can change HTML attribute values.</p>
<button onclick="document.getElementById('myImage').src='image/pic_bulbon.gif'">turn on</button>
<img src="image/pic_bulboff.gif" id="myImage" width="100px">
<button onclick="document.getElementById('myImage').src='image/pic_bulboff.gif'">turn off</button>`;
const C_REV=`// function reverses the order of characters in a word
function rev(w) {
  var revw = "";
  // loops over the characters in reverse order
  for (var i = w.length - 1; i >= 0; i--) {
    // adds characters to a new word
    revw = revw.concat(w[i]);
  }
  return revw;
}
console.log(rev("Hello"));`;
const C_REDECL=`var firstname = "Osama";
document.write(firstname);
document.write("<br />");
var firstname;
document.write(firstname);`;
const C_TYPES=`var num=5;
console.log(typeof num);
var lan="java script";
console.log(typeof lan);
var y=true;
console.log(typeof y);
var z=[1,2,3,4];
console.log(z[0]);
// console.log(z);

var car={
  name:'bmw',
  color:'red',
  price:"1000$"
};
console.log(car.name);
var age;
console.log(age)
var z=null;`;
const C_COERCE=`console.log(+3)
console.log(-3)
console.log(+"3")
console.log(+true)
console.log(+false)`;
const C_IF=`var a = 1;
var b = 2;
if (a > b) {
  console.log("a is greater than b");
} else {
  console.log("a is less than or equal to b");
}`;
const C_ELSEIF=`var weather = "sunny";
if (weather === "snow") {
  console.log("Bring a coat.");
} else if (weather === "rain") {
  console.log("Bring a rain jacket.");
} else {
  console.log("Wear what you have on.");
}`;
const C_SWITCH=`var option = 3;
switch (option) {
  case 1:
    console.log("You selected option 1.");
    break;
  case 2:
    console.log("You selected option 2.");
    break;
  case 3:
    console.log("You selected option 3.");
    break;
  case 4:
    console.log("You selected option 4.");
    break;
  case 5:
    console.log("You selected option 5.");
    break;
  case 6:
    console.log("You selected option 6.");
    break; // technically, not needed
}`;
const C_FUN=`function calc(){
  var x=5;
  var y=5;
  console.log(x+y);
}
calc()

function calcs(x,y){
  console.log(x+y);
}
calcs(6,6)

function returnData(){
  var x=5;
  return x;
}
returnData()
var data=returnData()
console.log(data)`;
const C_FOR=`for (var i = 0; i < 6; i = i + 1) {
  console.log("Printing out i = " + i);
}`;
const C_WHILE=`var i = 0;
while (i <= 5) {
  document.write("The number is " + i);
  document.write("<br />"); i++;
}`;
const C_DO=`var i=1;
do{
  console.log(i);
  i++;
}
while(i<5);`;
const C_AJAX=`//AJAX
function loadDoc() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if (this.readyState == 4 && this.status == 200) {
      console.log( this.responseText);
    }
  };
  xhttp.open("GET","https://jsonplaceholder.typicode.com/posts",false);
  xhttp.send();
}
loadDoc();`;
const C_GLOBAL=`var globalVar = 'I am a global variable';
function myFunction() {
  document.write(globalVar);
}

myFunction();`;
const C_LOCAL=`function myFunction() {
  var local="locsl scopes"
  document.write(local);
}
document.write(local)`;
const C_VARLOOP=`for(var i=0;i<5;i++)
{
  document.write(i+"<br/>")
}
document.write("end of loop <br/>")
document.write(i)`;
const C_ARR=`var fruits = ['apple', 'banana', 'orange'];
fruits[2] = 'grape'; // Changing 'orange' to 'grape'
console.log(fruits); // Output: ['apple', 'banana', 'grape']
console.log(fruits[0]); // Output: 'apple'
console.log(fruits.length); // Output: 3`;
const C_LETLOOP=`for (let i = 0; i < 5; i++) {
  console.log(i);
}
console.log("After loop "); console.log(i)`;
const C_LETDEF=`let x;
console.log(x); //output undefined`;
const C_CONSTINIT=`const x;
console.log(x) // Uncaught SyntaxError: Missing initializer in const declaration`;
const C_HOIST=`console.log(x)
const x='constant'`;
const C_REDECL_LET=`{
  let myvar=12
  console.log(myvar)
  let myvar=45
}
document.write(myvar)`;
const C_SHADOW=`{
  let myvar="from local"
  console.log(myvar)
}
let myvar="from global"
console.log(myvar)`;
const C_CONST_OK=`const obj1={
  name:'Nada',
  age:25,
  salary:"1200$"
}
obj1.salary='1500$'
console.log('Nada salary is '+obj1.salary)`;
const C_CONST_BAD=`const obj1={
  name:'Nada',
  age:25,
  salary:"1200$"
}
const obj2={
  name:'mohammed',
  age:30,
  salary:"1600$"
}
obj1=obj2
console.log('Nada salary is '+obj1.salary)`;

const LIVE_CHANGE=`<figure class="fig"><iframe title="Change HTML demo" sandbox="allow-scripts" loading="lazy" srcdoc="${escH(`<body style="font:15px system-ui;margin:10px;color:#111;background:#fff">${C_CHANGE}</body>`).replace(/"/g,"&quot;")}" style="width:100%;height:110px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ JavaScript إيه، وبتتستخدم في إيه",
 idea:"JavaScript اتعملت عشان تضيف interactivity لصفحات الـ HTML، وغالباً بتتحط جوه الصفحة مباشرة. هي interpreted language: بتتنفذ من غير compilation مسبق، ومجانية من غير license. ومش للويب بس: موبايل وألعاب وسيرفر وdesktop.",
 body:`<h3>What is JavaScript?</h3>
 <ul><li>JavaScript was designed to add <strong>interactivity</strong> to HTML pages.</li>
 <li>JavaScript is usually <strong>embedded directly</strong> into HTML pages.</li>
 <li>JavaScript is an <strong>interpreted language</strong> (means that scripts execute <strong>without preliminary compilation</strong>).</li>
 <li>Everyone can use JavaScript without purchasing a license.</li></ul>
 <h3>Uses</h3>
 <table><tr><th>المجال</th><th>Tools (من السلايد)</th></tr>
 <tr><td>Web App</td><td>—</td></tr>
 <tr><td>Mobile App</td><td>react native, ionic, flutter</td></tr>
 <tr><td>Games</td><td>pixi, play canvas</td></tr>
 <tr><td>Server</td><td>node, MongoDB, express</td></tr>
 <tr><td>Desktop App</td><td>nwjs, Appjs, proton native</td></tr></table>`,
 example:"HTML هي الأوضة، و CSS هو الدهان والفرش، و JavaScript هو مفتاح النور: لما تدوس، حاجة بتحصل. من غيرها الصفحة بتتفرج عليها بس.",
 mistake:"افتكار إن JavaScript و Java نفس اللغة أو إن JS لازم تتعمل compile. JS interpreted: الـ browser بينفذها سطر سطر على طول.",
 linkback:"Week 2 (جزء 15) قالت إن HTML static ومش بتتفاعل مع clicks، وده دور JavaScript. و Week 1 قالت إن JS بتشتغل في الـ browser وفي السيرفر (Node.js).",
 q:{text:"\"JavaScript is an interpreted language\" معناها:",opts:["لازم compile قبل التشغيل","السكريبتات بتتنفذ من غير compilation مسبق","محتاجة license","بتشتغل على السيرفر بس"],correct:1,why:"scripts execute without preliminary compilation."}},

{id:"p2",title:"ربط الـ JavaScript بالصفحة",
 idea:"&lt;script&gt; بيحط JS في الـ head أو الـ body، أو تحطها في ملف خارجي <code>.js</code> تربطه بـ src. الملف الخارجي مينفعش يكون فيه &lt;script&gt;&lt;/script&gt; tags، ومفيد لكود بيتستخدم في كذا صفحة.",
 body:`<ul><li>The HTML <code>&lt;script&gt;</code> tag is used to insert a JavaScript into the <strong>head</strong> section of an HTML page.</li>
 <li>JavaScript can be put in the <code>&lt;body&gt;</code> section of an HTML page.</li>
 <li>JavaScript can also be placed in <strong>external files</strong>.</li>
 <li>External JavaScript files often contain code to be used on several different web pages.</li>
 <li>External JavaScript files have the file extension <strong>.js</strong>.</li>
 <li><strong>Note</strong>: External script cannot contain the <code>&lt;script&gt;&lt;/script&gt;</code> tags!</li>
 <li>To use an external script, point to the .js file in the <strong>"src"</strong> attribute of the <code>&lt;script&gt;</code> tag:</li></ul>
 ${PRE(`<head>
<script type="text/javascript" src="javascripts/test.js"></script>
</head>`)}`,
 example:"الملف الخارجي .js زي style.css بالظبط بس للسلوك: تكتب الكود مرة وكل الصفحات تستخدمه، ولو صلّحت bug بتصلّحه في مكان واحد.",
 mistake:"إنك تكتب &lt;script&gt; جوه ملف test.js نفسه. السلايد صريح: External script cannot contain the &lt;script&gt;&lt;/script&gt; tags. الـ tag بيبقى في الـ HTML بس.",
 linkback:"نفس فكرة الـ external CSS بـ &lt;link&gt; (Lab 2 جزء 5): CSS بـ &lt;link href&gt;، و JS بـ &lt;script src&gt;.",
 q:{text:"إزاي تربط ملف JavaScript خارجي؟",opts:["&lt;link href=\"test.js\"&gt;","&lt;script src=\"test.js\"&gt;&lt;/script&gt;","&lt;js file=\"test.js\"&gt;","&lt;style src=\"test.js\"&gt;"],correct:1,why:"point to the .js file in the \"src\" attribute of the &lt;script&gt; tag."}},

{id:"p3",title:"الـ Output في JavaScript، وتغيير الـ HTML",
 idea:"4 طرق للـ output: innerHTML أو innerText (تكتب جوه element)، <code>document.write()</code> (تكتب في الصفحة)، <code>window.alert()</code> (alert box)، <code>console.log()</code> (الـ console). و JS تقدر تغيّر محتوى الـ HTML وقيم الـ attributes (زي src بتاع صورة).",
 body:`<table><tr><th>Method</th><th>بيكتب فين</th></tr>
 <tr><td><code>innerHTML</code> / <code>innerText</code></td><td>Writing into an HTML element</td></tr>
 <tr><td><code>document.write()</code></td><td>Writing into the HTML output</td></tr>
 <tr><td><code>window.alert()</code></td><td>Writing into an alert box</td></tr>
 <tr><td><code>console.log()</code></td><td>Writing into the browser console</td></tr></table>
 <h3>JavaScript Can Change HTML</h3>
 ${PRE(C_CHANGE)}
 <p>جرّب (live): دوس click me والجملة هتتغير لـ hello js.</p>
 ${LIVE_CHANGE}<figcaption>نفس كود السلايد شغال.</figcaption></figure>
 <h3>JavaScript Can Change HTML Attribute Values</h3>
 ${PRE(C_ATTR)}
 <p>السلايد بيرسم لمبة: turn on بيغيّر الـ <code>src</code> لصورة اللمبة منوّرة، و turn off بيرجّعه لصورة اللمبة مطفية. نفس الـ &lt;img&gt;، والـ attribute هو اللي اتغير.</p>
 <h3>أنهي طريقة output؟</h3>
 <div class="drill" data-drill="out"></div>`,
 example:"console.log زي ورقة ملاحظات المهندس اللي بيكتب عليها وهو بيصلّح: المستخدم مش بيشوفها. innerHTML زي إنك تغيّر الكلام المكتوب على اليافطة اللي قدام الناس.",
 mistake:"افتكار إن console.log بيظهر في الصفحة. بيظهر في الـ browser console بس (DevTools). عشان المستخدم يشوف حاجة: innerHTML أو document.write أو alert.",
 linkback:"getElementById('demo') بيدوّر على الـ id اللي في Lab 1 (جزء 6) و Week 4 قالت IDs are hooks for JavaScript. و onclick هو الحدث.",
 q:{text:"عايز تكتب رسالة debugging المستخدم مش هيشوفها. تستخدم:",opts:["innerHTML","document.write()","window.alert()","console.log()"],correct:3,why:"Writing into the browser console, using console.log()."}},

{id:"p4",title:"الـ Statements والـ Comments",
 idea:"الـ statement أمر للـ browser بيقوله يعمل إيه. الـ semicolon في آخره عادي بس optional. والكود سلسلة statements. والـ comments: // لسطر واحد و /* */ لأكتر من سطر، بتشرح الكود أو توقّف جزء منه.",
 body:`<ul><li>A JavaScript statement is a <strong>command to a browser</strong>. The purpose of the command is to tell the browser what to do.</li>
 <li>It is normal to add a semicolon at the end of each executable statement, But the semicolon is <strong>optional</strong>.</li>
 <li>JavaScript code (or just JavaScript) is a sequence of JavaScript statements.</li></ul>
 <h3>Comments</h3>
 <p>Comments can be added to explain the JavaScript, or to make the code more readable.</p>
 ${PRE(`// this is a single-line comment

/*
this is
a multi-line
comment
*/`)}
 <p>مثال السلايد ("Hello" → "olleH"): function بتقلب الكلمة، والـ comments بتشرح كل خطوة.</p>
 ${PRE(C_REV)}
 <p>الناتج (live):</p>
 ${RUN(C_REV,60,"reverse word output")}<figcaption>(السطر الأخير console.log مضاف مننا عشان نشوف الناتج.)</figcaption></figure>`,
 example:"الـ statements زي خطوات وصفة: \"سخّن الزيت\"، \"حط البصل\". كل سطر أمر، والـ comment زي ملاحظة الشيف في الهامش \"متسيبوش يتحرق\".",
 mistake:"الخلط بين comments اللغات: JS بـ // و /* */، و CSS بـ /* */ بس، و HTML بـ &lt;!-- --&gt;. لو كتبت // جوه CSS مش هيشتغل.",
 linkback:"الـ /* */ نفس comment الـ CSS (Lab 2 جزء 5)، و // جديد على JS.",
 q:{text:"الـ semicolon في آخر statement في JavaScript:",opts:["إجباري وإلا error","عادي يتحط بس optional","ممنوع","لازم بعد كل كلمة"],correct:1,why:"It is normal to add a semicolon at the end of each executable statement, But the semicolon is optional."}},

{id:"p5",title:"الـ Variables وإعادة التعريف بـ var",
 idea:"الـ variable بيشيل قيمة أو expression، واسمه ممكن قصير (x) أو وصفي (carName). الأسماء case sensitive (y غير Y) ولازم تبدأ بحرف أو _. بـ var: التعريف اسمه declaring، وبعده الـ variable فاضي، وتقدر تعيد تعريفه ومش هيفقد قيمته.",
 body:`<h3>JavaScript Variables</h3>
 <ul><li>JavaScript variables are used to hold values or expressions.</li>
 <li>A variable can have a short name, like <code>x</code>, or a more descriptive name, like <code>carName</code>.</li>
 <li>Rules for JavaScript variable names:
  <ul><li>Variable names are <strong>case sensitive</strong> (y and Y are two different variables).</li>
  <li>Variable names must begin with a <strong>letter or the underscore</strong> character.</li></ul></li>
 <li>A variable's value can change during the execution of a script. You can refer to a variable by its name to display or change its value.</li></ul>
 <h3>Declaring And Redeclaring Variables</h3>
 <ul><li>Creating variables in JavaScript is most often referred to as <strong>"declaring"</strong> variables.</li>
 <li>You declare JavaScript variables with the <strong>var</strong> keyword.</li>
 <li>After the declaration the variables are <strong>empty</strong>.</li>
 <li>You can assign values to the variables when you declare them.</li>
 <li>In JavaScript you can <strong>redeclare</strong> the variables.</li>
 <li>Redeclared variable <strong>will not lose its original value</strong>.</li></ul>
 ${PRE(C_REDECL)}
 ${RUN(C_REDECL,64,"redeclare output")}<figcaption>Osama مرتين: الـ var firstname التانية ما مسحتش القيمة.</figcaption></figure>`,
 example:"var firstname; التانية زي إنك تقول \"عندي درج اسمه firstname\" والدرج موجود أصلاً وفيه ورقة \"Osama\". مقولتش \"فضّيه\"، فالورقة لسه جواه.",
 mistake:"افتكار إن var x; بعد x = 5 بيرجّع x لـ undefined. Redeclared variable will not lose its original value. (وده مع var بس؛ let بيعمل error زي ما هنشوف في جزء 16.)",
 linkback:"قاعدة الـ case sensitive عكس HTML اللي tags فيها مش case-sensitive (Week 2 جزء 3).",
 q:{text:"<code>var name = \"Ali\"; var name; console.log(name);</code> هيطبع:",opts:["undefined","Ali","error","null"],correct:1,why:"In JavaScript you can redeclare the variables. Redeclared variable will not lose its original value."}},

{id:"p6",title:"الـ Data Types و typeof",
 idea:"7 أنواع في الجدول: String (نص بين quotes)، Number، BigInt (رقم صحيح كبير)، Boolean (true/false)، Object (key-value pairs)، Undefined (variable من غير قيمة)، Null (غياب الـ object). و typeof بيقولك نوع القيمة.",
 body:`<table><tr><th>Type</th><th>Description</th></tr>
 <tr><td class="en">String</td><td>A text of characters enclosed in quotes</td></tr>
 <tr><td class="en">Number</td><td>A number representing a mathematical value</td></tr>
 <tr><td class="en">BigInt</td><td>A number representing a large integer</td></tr>
 <tr><td class="en">Boolean</td><td>A data type representing true or false</td></tr>
 <tr><td class="en">Object</td><td>A collection of key-value pairs of data</td></tr>
 <tr><td class="en">Undefined</td><td>A primitive variable with no assigned value</td></tr>
 <tr><td class="en">Null</td><td>A primitive value representing object absence</td></tr></table>
 ${PRE(C_TYPES)}
 <p>الناتج في السلايد (وده هو نفسه live تحت): number، string، boolean، 1، bmw، undefined.</p>
 ${RUN(C_TYPES,150,"typeof output")}</figure>
 <h3>typeof بيرجّع إيه؟</h3>
 <div class="drill" data-drill="type"></div>`,
 example:"الـ object زي بطاقة عربية: name: 'bmw'، color: 'red'، price: '1000$'. كل معلومة ليها اسم (key) وقيمة (value)، و car.name بتجيب قيمة الاسم.",
 mistake:"الخلط بين undefined و null: undefined = متغير اتعرّف ومتحطش فيه قيمة (var age;). null = انت حطيت قصداً قيمة \"مفيش\" (var z=null;). وكمان \"5\" بين quotes string مش number.",
 linkback:"الـ object بالـ key-value شبه name=value بتاع الفورم (Lab 1 جزء 13) والـ JSON اللي هيجي في Week 6.",
 q:{text:"<code>var y=true; console.log(typeof y);</code> هيطبع:",opts:["true","boolean","string","undefined"],correct:1,why:"Boolean: A data type representing true or false. typeof بيرجّع اسم النوع."}},

{id:"p7",title:"Arithmetic Operators و ++ و -- والـ Coercion",
 idea:"الـ arithmetic: + و - و * و / و % (باقي القسمة) و ++ و --. الفرق المهم: ++y (prefix) بيزوّد الأول وبعدين يدّي القيمة، و y++ (postfix) بيدّي القيمة القديمة وبعدين يزوّد. والـ + قبل قيمة بيحولها number (+\"3\" = 3، +true = 1).",
 body:`<p>Arithmetic operators are used to perform arithmetic between variables and/or values. Given that <strong>y=5</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Example</th><th>Result y</th><th>Result x</th></tr>
 <tr><td>+</td><td>Addition</td><td><code>x = y + 2</code></td><td>y = 5</td><td>x = 7</td></tr>
 <tr><td>-</td><td>Subtraction</td><td><code>x = y - 2</code></td><td>y = 5</td><td>x = 3</td></tr>
 <tr><td>*</td><td>Multiplication</td><td><code>x = y * 2</code></td><td>y = 5</td><td>x = 10</td></tr>
 <tr><td>/</td><td>Division</td><td><code>x = y / 2</code></td><td>y = 5</td><td>x = 2.5</td></tr>
 <tr><td>%</td><td>Modulus (division remainder)</td><td><code>x = y % 2</code></td><td>y = 5</td><td>x = 1</td></tr>
 <tr><td rowspan="2">++</td><td rowspan="2">Increment</td><td><code>x = ++y</code></td><td>y = 6</td><td>x = 6</td></tr>
 <tr><td><code>x = y++</code></td><td>y = 6</td><td>x = 5</td></tr>
 <tr><td rowspan="2">--</td><td rowspan="2">Decrement</td><td><code>x = --y</code></td><td>y = 4</td><td>x = 4</td></tr>
 <tr><td><code>x = y--</code></td><td>y = 4</td><td>x = 5</td></tr></table>
 <h3>Coercion (+): Convert Data Types to Number</h3>
 ${PRE(C_COERCE)}
 ${RUN(C_COERCE,130,"coercion output")}<figcaption>3، -3، 3، 1، 0: الـ + الأحادي بيحوّل لـ number.</figcaption></figure>
 <h3>x كام؟</h3>
 <div class="drill" data-drill="arith"></div>`,
 example:"y++ زي إنك تقول لصاحبك سنك قبل عيد ميلادك بثانية وبعدين يزيد: هو سمع الرقم القديم. ++y زي إنك تستنى عيد الميلاد وبعدين تقول: سمع الرقم الجديد. في الحالتين سنك في الآخر زاد.",
 mistake:"افتكار إن x = y++ و x = ++y نفس الناتج. الاتنين y بقى 6، بس x = y++ ياخد 5 (القديمة) و x = ++y ياخد 6. وكمان % مش نسبة مئوية: باقي القسمة (5 % 2 = 1).",
 linkback:"الـ + هنا رياضي؛ لكن في console.log(\"Printing out i = \" + i) (جزء 12) الـ + بيلزق strings.",
 q:{text:"<code>y = 5; x = y++;</code> قيمة x و y:",opts:["x = 6, y = 6","x = 5, y = 6","x = 5, y = 5","x = 6, y = 5"],correct:1,why:"x = y++ → y = 6, x = 5 من جدول السلايد: postfix بيدّي القديمة وبعدين يزوّد."}},

{id:"p8",title:"Assignment Operators",
 idea:"= بيحط قيمة، و += و -= و *= و /= و %= اختصارات: x += y يساوي x = x + y. مع x=10 و y=5: النتايج 5، 15، 5، 50، 2، 0.",
 body:`<p>Assignment operators are used to assign values to JavaScript variables. Given that <strong>x=10</strong> and <strong>y=5</strong>:</p>
 <table><tr><th>Operator</th><th>Example</th><th>Same As</th><th>Result</th></tr>
 <tr><td>=</td><td><code>x = y</code></td><td><code>x = y</code></td><td>x = 5</td></tr>
 <tr><td>+=</td><td><code>x += y</code></td><td><code>x = x + y</code></td><td>x = 15</td></tr>
 <tr><td>-=</td><td><code>x -= y</code></td><td><code>x = x - y</code></td><td>x = 5</td></tr>
 <tr><td>*=</td><td><code>x *= y</code></td><td><code>x = x * y</code></td><td>x = 50</td></tr>
 <tr><td>/=</td><td><code>x /= y</code></td><td><code>x = x / y</code></td><td>x = 2</td></tr>
 <tr><td>%=</td><td><code>x %= y</code></td><td><code>x = x % y</code></td><td>x = 0</td></tr></table>`,
 example:"x += y زي رصيد الموبايل: \"ضيف 5 جنيه على الرصيد\" = الرصيد الجديد = الرصيد القديم + 5. مش بتكتب الرصيد من الأول.",
 mistake:"افتكار إن كل صف في الجدول بيكمّل على اللي قبله. كل صف مستقل بادئ من x=10 و y=5. فـ x *= y = 50 مش 75.",
 linkback:"i = i + 1 في الـ for loop (جزء 12) ممكن تتكتب i += 1 أو i++.",
 q:{text:"x = 10، y = 5. بعد <code>x %= y</code>، x كام؟",opts:["2","0","5","15"],correct:1,why:"x %= y → x = x % y → 10 % 5 = 0."}},

{id:"p9",title:"Comparison و Logical و الـ Conditional Operator",
 idea:"<code>==</code> بيقارن القيمة بس، و <code>===</code> القيمة والنوع (<code>5 === \"5\"</code> بـ false). و <code>!=</code> و <code>!==</code> عكسهم. و <code>&amp;&amp;</code> (and) و <code>||</code> (or) و <code>!</code> (not) للمنطق. والـ ternary: <code>variable = condition ? value1 : value2</code>.",
 body:`<h3>Comparison operators</h3>
 <p>Comparison operators are used in logical statements to determine equality or difference between variables or values. Given that <strong>x=5</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Comparing</th><th>Returns</th></tr>
 <tr><td rowspan="2">==</td><td rowspan="2">equal to</td><td><code>x == 8</code></td><td>false</td></tr>
 <tr><td><code>x == 5</code></td><td>true</td></tr>
 <tr><td rowspan="2">===</td><td rowspan="2">equal value and equal type</td><td><code>x === "5"</code></td><td>false</td></tr>
 <tr><td><code>x === 5</code></td><td>true</td></tr>
 <tr><td>!=</td><td>not equal</td><td><code>x != 8</code></td><td>true</td></tr>
 <tr><td rowspan="2">!==</td><td rowspan="2">not equal value or not equal type</td><td><code>x !== "5"</code></td><td>true</td></tr>
 <tr><td><code>x !== 5</code></td><td>false</td></tr>
 <tr><td>&gt;</td><td>greater than</td><td><code>x &gt; 8</code></td><td>false</td></tr>
 <tr><td>&lt;</td><td>less than</td><td><code>x &lt; 8</code></td><td>true</td></tr>
 <tr><td>&gt;=</td><td>greater than or equal to</td><td><code>x &gt;= 8</code></td><td>false</td></tr>
 <tr><td>&lt;=</td><td>less than or equal to</td><td><code>x &lt;= 8</code></td><td>true</td></tr></table>
 <h3>Logical operators</h3>
 <p>Logical operators are used to determine the logic between variables or values. Given that <strong>x=6</strong> and <strong>y=3</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Example</th></tr>
 <tr><td>&amp;&amp;</td><td>and</td><td><code>(x &lt; 10 &amp;&amp; y &gt; 1)</code> is true</td></tr>
 <tr><td>||</td><td>or</td><td><code>(x == 5 || y == 5)</code> is false</td></tr>
 <tr><td>!</td><td>not</td><td><code>!(x == y)</code> is true</td></tr></table>
 <h3>Conditional operator</h3>
 <p>Used to assign a value to a variable based on some condition.</p>
 ${PRE(`variablename = condition ? value1 : value2;

var name = visitor == "Admin" ? "Dear Admin " : "Dear ";`)}
 <p>If the variable visitor has the value of "Admin", then the variable name will be assigned the value "Dear Admin" else it will be assigned "Dear".</p>
 <h3>true ولا false؟</h3>
 <div class="drill" data-drill="cmp"></div>`,
 example:"== زي إنك تقول \"الـ 5 جنيه الورق زي الـ 5 جنيه المعدن\" (نفس القيمة). === بيقول \"لأ، واحدة ورق وواحدة معدن\" (نوع مختلف). و && زي شرط القبول \"مجموع فوق 90 و سن تحت 20\": الاتنين لازم.",
 mistake:"افتكار إن x == \"5\" و x === \"5\" نفس النتيجة لما x = 5. الأولى true (القيمة بس) والتانية false (النوع مختلف: number و string). وكمان || بيكون false بس لو الشرطين false.",
 linkback:"الـ ternary اختصار لـ if...else اللي في الجزء الجاي.",
 q:{text:"x = 5. <code>x === \"5\"</code> بيرجّع:",opts:["true","false","undefined","error"],correct:1,why:"=== equal value and equal type: \"5\" string و 5 number، فـ false."}},

{id:"p10",title:"Conditional Statements: if و else if و switch",
 idea:"if: نفّذ لو الشرط true. if...else: كود لو true وكود لو لأ. if...else if...else: اختار واحد من كذا. و switch: اختار block من كذا block حسب قيمة، وكل case بيخلص بـ break، و default لو مفيش case طابق.",
 body:`<h3>if statement</h3>
 <p>Use the if statement to execute some code only if a specified condition is true.</p>
 ${PRE(`if (condition) { code to be executed if condition is true }`)}
 <h3>if...else statement</h3>
 <p>Use the if....else statement to execute some code if a condition is true and another code if the condition is not true.</p>
 ${PRE(C_IF)}
 ${RUN(C_IF,64,"if else output")}</figure>
 <h3>if...else if...else statement</h3>
 <p>Use the if....else if...else statement to select one of several blocks of code to be executed.</p>
 ${PRE(C_ELSEIF)}
 ${RUN(C_ELSEIF,40,"else if output")}</figure>
 <h3>Switch statement</h3>
 <p>Use the switch statement to select one of many blocks of code to be executed.</p>
 ${PRE(`switch (n) {
case 1: //execute code block 1
  break;
case 2: //execute code block 2
  break;
default: //code to be executed if n is different from case 1 and 2
}`)}
 ${PRE(C_SWITCH)}
 ${RUN(C_SWITCH,40,"switch output")}</figure>`,
 example:"if/else if زي إشارة المرور: لو أحمر قف، لو أصفر استعد، غير كده امشي. و switch زي مصعد: اختار الدور (case) فيروح عليه بالظبط، والـ default زي \"الدور مش موجود\".",
 mistake:"إنك تنسى break في الـ switch. من غيرها التنفيذ بيكمّل في الـ cases اللي بعدها (fall through) فيطبع أكتر من رسالة. (الـ break في آخر case \"technically, not needed\" زي ما السلايد كاتب.)",
 linkback:"الشروط دي بتستخدم الـ comparison operators من الجزء اللي فات (=== و &gt;).",
 q:{text:"في مثال <code>weather = \"sunny\"</code>، هيطبع إيه؟",opts:["Bring a coat.","Bring a rain jacket.","Wear what you have on.","مفيش"],correct:2,why:"sunny مش snow ومش rain، فيروح للـ else."}},

{id:"p11",title:"الـ Functions، والنداء من زرار",
 idea:"الـ functions الوحدات الأساسية في JS: function <code>name(arguments)</code> { code }، وبتتنفذ لما تناديها <code>name()</code>. ممكن تاخد parameters (<code>calcs(6,6)</code> = 12) وترجّع قيمة بـ return. ومن زرار: onclick=\"<code>display()</code>\".",
 body:`<p>Functions are the <strong>central working units</strong> of JavaScript. Nearly every script you'll write uses one or more functions.</p>
 ${PRE(`function Function_name(arguments) {
  //code to be executed
}

function name() {
  alert("hello world");
}
name();`)}
 <h3>Calling Function From Button</h3>
 <p>To call a function from a button put function name in the event "on click" of the button:</p>
 ${PRE(`<input type="button" value="click" onclick="display()"/>`)}
 <p>Display is a function written in the script element.</p>
 <h3>أمثلة السلايد</h3>
 ${PRE(C_FUN)}
 ${RUN(C_FUN,80,"functions output")}<figcaption>10 (calc)، 12 (calcs(6,6))، 5 (القيمة اللي returnData رجّعتها).</figcaption></figure>
 <p>لاحظ: <code>returnData()</code> لوحدها مش بتطبع حاجة؛ القيمة بترجع بس. لازم تحطها في variable (<code>var data=returnData()</code>) وتطبعها.</p>`,
 example:"الـ function زي ماكينة عصير: الـ parameters هي الفاكهة اللي بتحطها (x و y)، والـ return هو العصير اللي بيطلع وتقدر تحطه في كوباية (variable). لو الماكينة بتعمل console.log بس، يبقى بتصبّه على الأرض.",
 mistake:"افتكار إن return بيطبع القيمة. return بيرجّعها لمكان النداء بس؛ عشان تشوفها لازم console.log(returnData()) أو تحطها في variable. وكمان كتابة الـ function مش بيشغّلها: لازم تناديها.",
 linkback:"onclick هو نفس الحدث اللي غيّر الـ innerHTML في جزء 3، بس هنا بينادي function.",
 q:{text:"<code>function f(){ var x=5; return x; } f();</code> هيطبع إيه في الـ console؟",opts:["5","undefined","مفيش حاجة","error"],correct:2,why:"return بيرجّع القيمة بس، ومفيش console.log. عشان تطبعها: console.log(f())."}},

{id:"p12",title:"الـ Loops: for و while و do...while",
 idea:"for: لما تعرف عدد المرات من الأول. while: كرر طول ما الشرط true. do...while: بينفّذ الـ block مرة الأول وبعدين يكرر طول ما الشرط true، فبيتنفذ مرة على الأقل حتى لو الشرط false من البداية.",
 body:`<h3>For Loops</h3>
 <p>The for loop is used when you know <strong>in advance how many times</strong> the script should run.</p>
 ${PRE(`for (variable = startvalue; variable <= endvalue; variable += increment)
{
  // code to be executed
}`)}
 ${PRE(C_FOR)}
 ${RUN(C_FOR,140,"for loop output")}<figcaption>بيطبع من i = 0 لحد i = 5، يعني 6 مرات.</figcaption></figure>
 <h3>While Loops</h3>
 <p>The while loop loops through a block of code while a specified condition is true.</p>
 ${PRE(`while (variable <= endvalue) {
  // code to be executed
}`)}
 ${PRE(C_WHILE)}
 ${RUN(C_WHILE,140,"while loop output")}</figure>
 <h3>Do..While Loops</h3>
 <p>The do...while loop is a variant of the while loop. This loop will execute the block of code <strong>ONCE</strong>, and then it will repeat the loop as long as the specified condition is true.</p>
 ${PRE(`do {
  // code to be executed
} while (variable <= endvalue);`)}
 ${PRE(C_DO)}
 ${RUN(C_DO,100,"do while output")}<figcaption>1، 2، 3، 4: لما i بقى 5 الشرط i&lt;5 بقى false.</figcaption></figure>
 <h3>كام مرة؟</h3>
 <div class="drill" data-drill="loop"></div>`,
 example:"for زي \"لف حوالين الملعب 6 لفات\" (عارف العدد). while زي \"اجري لحد ما تتعب\" (شرط). do...while زي \"دوق الأكل الأول، ولو عجبك كمّل\": بتدوق مرة على الأقل.",
 mistake:"توقّع إن الـ for في المثال بيطبع لحد 6. i &lt; 6 يعني آخر قيمة 5 (من 0 لـ 5 = 6 مرات). وكمان نسيان i++ في الـ while بيعمل infinite loop.",
 linkback:"الـ i = i + 1 هو assignment (جزء 8)، والشرط i &lt; 6 comparison (جزء 9).",
 q:{text:"<code>var i = 10; do { console.log(i); i++; } while (i &lt; 5);</code> هيطبع:",opts:["مفيش حاجة","10 مرة واحدة","10 لحد ما يقف","5"],correct:1,why:"do...while will execute the block of code ONCE, and then repeat as long as the condition is true. الشرط false من الأول، فمرة واحدة."}},

{id:"p13",title:"AJAX و XMLHttpRequest",
 idea:"AJAX = Asynchronous JavaScript And XML. مش لغة برمجة؛ هو تركيبة من XMLHttpRequest (object جاهز في الـ browser يطلب داتا من سيرفر) + JavaScript و HTML DOM (يعرض الداتا). الـ readyState 4 و status 200 يعني الرد جاهز وتمام.",
 body:`<ul><li>AJAX = <strong>A</strong>synchronous <strong>J</strong>avaScript <strong>A</strong>nd <strong>X</strong>ML.</li>
 <li>AJAX is <strong>not a programming language</strong>.</li>
 <li>AJAX just uses a combination of:
  <ul><li>A browser built-in <strong>XMLHttpRequest</strong> object (to request data from a web server)</li>
  <li><strong>JavaScript and HTML DOM</strong> (to display or use the data)</li></ul></li></ul>
 <h3>How AJAX Works (رسمة السلايد)</h3>
 <ol><li><strong>Browser</strong>: An event occurs... → Create an XMLHttpRequest object → Send HttpRequest</li>
 <li>→ <strong>Internet</strong> →</li>
 <li><strong>Server</strong>: Process HTTPRequest → Create a response and send data back to the browser</li>
 <li>→ <strong>Internet</strong> →</li>
 <li><strong>Browser</strong>: Process the returned data using JavaScript → Update page content</li></ol>
 <h3>The XMLHttpRequest Object</h3>
 <table><tr><th>Property</th><th>Description</th></tr>
 <tr><td><code>onreadystatechange</code></td><td>Defines a function to be called when the readyState property changes</td></tr>
 <tr><td><code>readyState</code></td><td>Holds the status of the XMLHttpRequest.<br>0: request not initialized<br>1: server connection established<br>2: request received<br>3: processing request<br>4: request finished and response is ready</td></tr>
 <tr><td><code>status</code></td><td>200: "OK"<br>403: "Forbidden"<br>404: "Page not found"</td></tr>
 <tr><td><code>statusText</code></td><td>Returns the status-text (e.g. "OK" or "Not Found")</td></tr></table>
 <h3>Example</h3>
 ${PRE(C_AJAX)}
 <p>الناتج في السلايد: الـ console بيطبع JSON array من الـ posts (userId و id و title و body لكل post).</p>
 <p>(شرح إضافي) <code>false</code> في <code>open()</code> معناها synchronous: الصفحة بتستنى الرد. عادةً بنستخدم <code>true</code> (asynchronous، وده الـ A في AJAX) عشان الصفحة متتجمدش. هنشوف ده بالتفصيل في Week 6.</p>`,
 example:"AJAX زي إنك تبعت رسالة واتساب وانت لسه بتتصفح: الصفحة مش بتعمل reload، والرد لما يوصل بيظهر في مكانه بس. زي ما Gmail بيعرض إيميل جديد من غير ما الصفحة كلها تتحمل تاني.",
 mistake:"افتكار إن AJAX لغة برمجة أو إنه محتاج XML. AJAX is not a programming language، وفي المثال نفسه الرد JSON مش XML. و readyState 4 لوحده مش كفاية: لازم status 200 كمان.",
 linkback:"status 200 هو نفس \"200 OK\" من Week 1 (جزء 13)، و 404 و 403 من عائلات الـ status codes اللي هتيجي في Week 6.",
 q:{text:"readyState == 4 معناه:",opts:["request not initialized","server connection established","request finished and response is ready","processing request"],correct:2,why:"4: request finished and response is ready."}},

{id:"p14",title:"الـ Scope: Global و Local",
 idea:"الـ scope معناه فين الـ variable متاح. Global: معرّف برّه أي function أو block، متاح في كل حتة. Local: جوه function (function scope، var) أو جوه { } (block scope، let و const). و var function-scoped: لو اتعرّف في loop برّه أي function بيفضل متاح بعد الـ loop.",
 body:`<p>In JavaScript, <strong>scope</strong> refers to the accessibility or visibility of variables, functions, and objects in particular parts of your code during runtime.</p>
 <table><tr><th>Scope</th><th>من الرسمة</th></tr>
 <tr><td><strong>Global Scope</strong></td><td>Accessible everywhere</td></tr>
 <tr><td><strong>Local Scope</strong></td><td>Limited accessibility، ونوعين:</td></tr>
 <tr><td>↳ Block Scope (let, const)</td><td>Accessible between two curly braces</td></tr>
 <tr><td>↳ Function Scope (var)</td><td>Accessible inside a function</td></tr></table>
 <h3>Global Scope</h3>
 <p>Variables declared outside any function or block have global scope, meaning they are accessible anywhere in the code.</p>
 ${PRE(C_GLOBAL)}
 ${RUN(C_GLOBAL,40,"global scope output")}<figcaption>(السلايد مكتوب فيه document.write(globalVarobalVar) وده typo؛ الناتج اللي معروض "I am a global variable".)</figcaption></figure>
 <h3>Local Scope</h3>
 <p>Variables declared inside a function (function scope) or {} (block scope) have local scope.</p>
 ${PRE(C_LOCAL)}
 ${RUN(C_LOCAL,64,"local scope output")}<figcaption>السطر الأخير برّه الـ function، فالـ local مش موجود هناك والنتيجة ReferenceError.</figcaption></figure>
 <h3>Consider the following example: what is the output?</h3>
 ${PRE(C_VARLOOP)}
 ${RUN(C_VARLOOP,150,"var loop scope output")}</figure>
 <p><strong>Why?</strong> Any variable defined with <strong>var keyword is functional scope</strong> that means it's always considered global but if <strong>defined in function only, it is considered as local</strong> to this function. فالـ i بعد الـ loop قيمته 5 ومتاح.</p>
 <h3>الناتج إيه؟</h3>
 <div class="drill" data-drill="scope"></div>`,
 example:"Global زي إذاعة المدرسة: كل الفصول سامعاها. Function scope زي كلام المدرس جوه فصل: برّه الفصل محدش سمعه. و var في loop برّه أي function زي كلام في الطرقة: كل المدرسة سمعته.",
 mistake:"افتكار إن الـ i في <code>for(var i...)</code> بيختفي بعد الـ loop. مع var بيفضل موجود وقيمته 5 (آخر قيمة)، لأن var function-scoped مش block-scoped. مع let هيختفي (الجزء الجاي).",
 linkback:"الـ { } هنا هي نفس الـ blocks بتاعة if و for (جزء 10 و 12).",
 q:{text:"<code>for(var i=0;i&lt;5;i++){} document.write(i);</code> هيطبع:",opts:["4","5","undefined","error"],correct:1,why:"var is functional scope: الـ i متاح بعد الـ loop وآخر قيمة خلّت الشرط false هي 5."}},

{id:"p15",title:"الـ Arrays",
 idea:"الـ array بتشيل قيم كتير في variable واحد، وهي نوع من الـ object، وممكن تشيل أنواع مختلفة (strings، numbers، objects، functions، وarrays تانية). الـ index بيبدأ من 0، و length عدد العناصر.",
 body:`<ul><li>Arrays in JavaScript are used to store <strong>multiple values in a single variable</strong>.</li>
 <li>They are a type of <strong>object</strong>.</li>
 <li>Arrays in JavaScript can hold <strong>different types</strong> of elements like strings, numbers, objects, functions, and even other arrays.</li></ul>
 ${PRE(C_ARR)}
 ${RUN(C_ARR,80,"array output")}</figure>`,
 example:"الـ array زي علبة أقلام فيها خانات مترقمة من 0: الخانة 0 فيها قلم أزرق، و 1 أحمر. fruits[2] = 'grape' زي إنك تشيل القلم اللي في الخانة 2 وتحط واحد تاني.",
 mistake:"افتكار إن أول عنصر fruits[1]. الـ index بيبدأ من 0: fruits[0] = 'apple'. وآخر عنصر fruits[fruits.length - 1] مش fruits[fruits.length].",
 linkback:"var z=[1,2,3,4]; console.log(z[0]); في جزء 6 طبع 1، نفس الفكرة.",
 q:{text:"<code>var a = ['x','y','z'];</code> <code>a.length</code> و <code>a[1]</code>:",opts:["3 و 'x'","3 و 'y'","2 و 'y'","4 و 'z'"],correct:1,why:"length = 3، والـ index بيبدأ من 0 فـ a[1] = 'y'."}},

{id:"p16",title:"let و const",
 idea:"let و const اتضافوا في ES6 (2015): block scope، لازم يتعرّفوا قبل الاستخدام، ومينفعش يتعاد تعريفهم في نفس الـ scope. let من غير قيمة = undefined، و const لازم يتعمله initialize. والـ hoisting مقفول: الاستخدام قبل التعريف = ReferenceError.",
 body:`<ul><li>The let &amp; const keyword was introduced in <strong>ES6 (2015)</strong>.</li>
 <li>Variables declared with let &amp; const:
  <ul><li>Have <strong>Block Scope</strong>.</li>
  <li><strong>Must be Declared before use</strong>.</li>
  <li><strong>Cannot be Redeclared</strong> in the same scope.</li></ul></li></ul>
 ${PRE(C_LETLOOP)}
 ${RUN(C_LETLOOP,175,"let loop output")}<figcaption>0 لـ 4، After loop، وبعدين ReferenceError: i is not defined (الـ i بتاع let مش متاح برّه الـ { }).</figcaption></figure>
 <h3>Default value و const initialization</h3>
 <p>The default value for let variable is <strong>undefined</strong>:</p>
 ${PRE(C_LETDEF)}
 <p>Any variable with <strong>const must be initialized</strong>:</p>
 ${PRE(C_CONSTINIT)}
 <h3>Hoisting is disabled when using let &amp; const</h3>
 ${PRE(C_HOIST)}
 ${RUN(C_HOIST,64,"hoisting output")}<figcaption>مع const مفيش hoisting، فاستخدام x قبل سطر التعريف بيدّي ReferenceError.</figcaption></figure>
 <h3>Variables declared with let cannot be Redeclared in the same scope</h3>
 ${PRE(C_REDECL_LET)}
 ${RUN(C_REDECL_LET,64,"redeclare let output")}<figcaption>الـ SyntaxError بيوقّف السكريبت كله قبل ما يبدأ، فولا حاجة اتطبعت حتى أول console.log.</figcaption></figure>
 <h3>What is the output of the following code?</h3>
 ${PRE(C_SHADOW)}
 ${RUN(C_SHADOW,60,"shadowing output")}<figcaption>from local، ثم from global: كل myvar في scope مختلف، فمفيش redeclaration.</figcaption></figure>`,
 example:"let زي كرسي محجوز باسمك في قاعة معينة (block): برّه القاعة مالكش كرسي، وجوه نفس القاعة مينفعش يتحجز كرسيين بنفس الاسم. لكن في قاعتين مختلفتين عادي يبقى فيه اتنين بنفس الاسم.",
 mistake:"افتكار إن آخر مثال (from local / from global) error لأن myvar اتعرّف مرتين. الاتنين في scopes مختلفة (block و global) فده مسموح. الـ error بيحصل بس لو اتعرّفوا في نفس الـ scope زي المثال اللي قبله.",
 linkback:"عكس var في جزء 5 (redeclare عادي ومش بيفقد قيمته) وجزء 14 (var بيفضل بعد الـ loop).",
 q:{text:"<code>for (let i = 0; i &lt; 3; i++) {} console.log(i);</code> هيطبع:",opts:["3","2","undefined","ReferenceError: i is not defined"],correct:3,why:"let Have Block Scope: الـ i مش موجود برّه الـ { } بتاعة الـ loop."}},

{id:"p17",title:"var مقابل let مقابل const، و const object",
 idea:"var: function-scoped، يتعاد تعيينه ويتعاد تعريفه، hoisted بـ undefined. let: block-scoped، يتعاد تعيينه بس مش يتعاد تعريفه في نفس الـ scope. const: block-scoped، لا تعيين جديد ولا تعريف جديد، ولازم initialize. بس const object تقدر تعدّل محتواه (<code>obj1.salary</code>=...) ومتقدرش تديله object تاني (obj1=obj2).",
 body:`<table><tr><th>Feature</th><th>var</th><th>let</th><th>const</th></tr>
 <tr><td>Scope</td><td>Function-scoped</td><td>Block-scoped</td><td>Block-scoped</td></tr>
 <tr><td>Reassignment</td><td>Allowed</td><td>Allowed</td><td>Not allowed</td></tr>
 <tr><td>Redeclaration</td><td>Allowed</td><td>Not allowed within same scope</td><td>Not allowed</td></tr>
 <tr><td>Hoisting</td><td>Yes (initialized with undefined)</td><td>No</td><td>No</td></tr>
 <tr><td>Initialization</td><td>Can be declared without initialization</td><td>Can be declared without initialization</td><td>Must be initialized</td></tr></table>
 <h3>Const object</h3>
 <p>User defined object is allowed to <strong>modify the object content</strong> even if declared with const.</p>
 <p><strong>Allowed</strong>:</p>
 ${PRE(C_CONST_OK)}
 ${RUN(C_CONST_OK,40,"const object allowed output")}</figure>
 <p><strong>Not Allowed</strong>:</p>
 ${PRE(C_CONST_BAD)}
 ${RUN(C_CONST_BAD,64,"const object not allowed output")}<figcaption>السطر <code>obj1=obj2</code> هو reassignment، فبيدّي TypeError.</figcaption></figure>
 <h3>مسموح ولا لأ؟</h3>
 <div class="drill" data-drill="vlc"></div>`,
 example:"const object زي عقد إيجار شقة باسمك: مينفعش العقد يتنقل لشقة تانية (obj1 = obj2)، بس تقدر تغيّر الفرش جوه الشقة (obj1.salary = '1500$').",
 mistake:"افتكار إن const بيخلي الـ object كله ثابت. const بيمنع إعادة التعيين (=) بس، مش تعديل الخصائص. obj1.salary='1500$' شغال و obj1=obj2 TypeError.",
 linkback:"الجدول بيلخص جزء 5 (var) و 14 (scope) و 16 (let و const).",
 q:{text:"<code>const obj = {a: 1};</code> أنهي سطر بيعمل error؟",opts:["obj.a = 2;","obj.b = 3;","obj = {a: 5};","console.log(obj.a);"],correct:2,why:"const: Reassignment Not allowed. تعديل المحتوى (obj.a و obj.b) مسموح، لكن obj = {...} reassignment."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What JavaScript is, and what it's used for",
 idea:"JavaScript was designed to add interactivity to HTML pages and is usually embedded directly in them. It's an interpreted language: scripts run without preliminary compilation, and it's free with no licence. And it's not just for the web: mobile, games, servers and desktop too.",
 body:`<h3>What is JavaScript?</h3>
 <ul><li>JavaScript was designed to add <strong>interactivity</strong> to HTML pages.</li>
 <li>JavaScript is usually <strong>embedded directly</strong> into HTML pages.</li>
 <li>JavaScript is an <strong>interpreted language</strong> (means that scripts execute <strong>without preliminary compilation</strong>).</li>
 <li>Everyone can use JavaScript without purchasing a license.</li></ul>
 <h3>Uses</h3>
 <table><tr><th>Area</th><th>Tools (from the slide)</th></tr>
 <tr><td>Web App</td><td>—</td></tr>
 <tr><td>Mobile App</td><td>react native, ionic, flutter</td></tr>
 <tr><td>Games</td><td>pixi, play canvas</td></tr>
 <tr><td>Server</td><td>node, MongoDB, express</td></tr>
 <tr><td>Desktop App</td><td>nwjs, Appjs, proton native</td></tr></table>`,
 example:"HTML is the room, CSS the paint and furniture, and JavaScript the light switch: press it and something happens. Without it, you can only look at the page.",
 mistake:"Thinking JavaScript and Java are the same language, or that JS must be compiled. JS is interpreted: the browser runs it line by line straight away.",
 linkback:"Week 2 (part 15) said HTML is static and can't react to clicks; that's JavaScript's role. Week 1 said JS runs in the browser and on the server (Node.js).",
 q:{text:"\"JavaScript is an interpreted language\" means:",opts:["It must be compiled before running","Scripts execute without preliminary compilation","It needs a licence","It runs only on servers"],correct:1,why:"Scripts execute without preliminary compilation."}},

{id:"p2",title:"Linking JavaScript to a page",
 idea:"&lt;script&gt; puts JS in the head or body, or you put it in an external .js file linked with src. The external file must not contain &lt;script&gt;&lt;/script&gt; tags, and it's handy for code shared by several pages.",
 body:`<ul><li>The HTML <code>&lt;script&gt;</code> tag is used to insert a JavaScript into the <strong>head</strong> section of an HTML page.</li>
 <li>JavaScript can be put in the <code>&lt;body&gt;</code> section of an HTML page.</li>
 <li>JavaScript can also be placed in <strong>external files</strong>.</li>
 <li>External JavaScript files often contain code to be used on several different web pages.</li>
 <li>External JavaScript files have the file extension <strong>.js</strong>.</li>
 <li><strong>Note</strong>: an external script cannot contain the <code>&lt;script&gt;&lt;/script&gt;</code> tags!</li>
 <li>To use an external script, point to the .js file in the <strong>"src"</strong> attribute of the <code>&lt;script&gt;</code> tag:</li></ul>
 ${PRE(`<head>
<script type="text/javascript" src="javascripts/test.js"></script>
</head>`)}`,
 example:"An external .js file is exactly like style.css, but for behaviour: write the code once and every page uses it; fix a bug and you fix it in one place.",
 mistake:"Writing &lt;script&gt; inside test.js itself. The slide is explicit: an external script cannot contain the &lt;script&gt;&lt;/script&gt; tags. The tag belongs in the HTML only.",
 linkback:"The same idea as external CSS with &lt;link&gt; (Lab 2 part 5): CSS uses &lt;link href&gt;, JS uses &lt;script src&gt;.",
 q:{text:"How do you link an external JavaScript file?",opts:["&lt;link href=\"test.js\"&gt;","&lt;script src=\"test.js\"&gt;&lt;/script&gt;","&lt;js file=\"test.js\"&gt;","&lt;style src=\"test.js\"&gt;"],correct:1,why:"Point to the .js file in the \"src\" attribute of the &lt;script&gt; tag."}},

{id:"p3",title:"Output in JavaScript, and changing the HTML",
 idea:"Four output ways: innerHTML or innerText (write into an element), document.write() (write into the page), window.alert() (an alert box), console.log() (the console). JS can change HTML content and attribute values (like an image's src).",
 body:`<table><tr><th>Method</th><th>Writes to</th></tr>
 <tr><td><code>innerHTML</code> / <code>innerText</code></td><td>Writing into an HTML element</td></tr>
 <tr><td><code>document.write()</code></td><td>Writing into the HTML output</td></tr>
 <tr><td><code>window.alert()</code></td><td>Writing into an alert box</td></tr>
 <tr><td><code>console.log()</code></td><td>Writing into the browser console</td></tr></table>
 <h3>JavaScript Can Change HTML</h3>
 ${PRE(C_CHANGE)}
 <p>Try it (live): click "click me" and the sentence changes to hello js.</p>
 ${LIVE_CHANGE}<figcaption>The slide's code, running.</figcaption></figure>
 <h3>JavaScript Can Change HTML Attribute Values</h3>
 ${PRE(C_ATTR)}
 <p>The slide draws a light bulb: turn on changes the <code>src</code> to the lit-bulb image and turn off switches it back to the unlit one. The same &lt;img&gt;; only the attribute changed.</p>
 <h3>Which output method?</h3>
 <div class="drill" data-drill="out"></div>`,
 example:"console.log is like an engineer's scratch notes while fixing something: the user never sees them. innerHTML is like changing the words on the sign in front of the customers.",
 mistake:"Thinking console.log shows on the page. It shows only in the browser console (DevTools). For the user to see something: innerHTML, document.write or alert.",
 linkback:"getElementById('demo') looks up the id from Lab 1 (part 6), and Week 4 said IDs are hooks for JavaScript. onclick is the event.",
 q:{text:"You want to write a debugging message the user won't see. You use:",opts:["innerHTML","document.write()","window.alert()","console.log()"],correct:3,why:"Writing into the browser console, using console.log()."}},

{id:"p4",title:"Statements and comments",
 idea:"A statement is a command telling the browser what to do. A semicolon at its end is normal but optional. Code is a sequence of statements. Comments: // for one line and /* */ for several; they explain code or disable part of it.",
 body:`<ul><li>A JavaScript statement is a <strong>command to a browser</strong>. The purpose of the command is to tell the browser what to do.</li>
 <li>It is normal to add a semicolon at the end of each executable statement, but the semicolon is <strong>optional</strong>.</li>
 <li>JavaScript code (or just JavaScript) is a sequence of JavaScript statements.</li></ul>
 <h3>Comments</h3>
 <p>Comments can be added to explain the JavaScript, or to make the code more readable.</p>
 ${PRE(`// this is a single-line comment

/*
this is
a multi-line
comment
*/`)}
 <p>The slide's example ("Hello" → "olleH"): a function reversing a word, with comments explaining each step.</p>
 ${PRE(C_REV)}
 <p>The output (live):</p>
 ${RUN(C_REV,60,"reverse word output")}<figcaption>(The final console.log line is ours, to show the output.)</figcaption></figure>`,
 example:"Statements are like recipe steps: \"heat the oil\", \"add the onion\". Each line is a command, and a comment is the chef's margin note \"don't let it burn\".",
 mistake:"Mixing up comment styles: JS uses // and /* */, CSS only /* */, HTML &lt;!-- --&gt;. Write // inside CSS and it won't work.",
 linkback:"/* */ is the same as a CSS comment (Lab 2 part 5); // is new in JS.",
 q:{text:"A semicolon at the end of a JavaScript statement is:",opts:["Mandatory, or it errors","Normal but optional","Forbidden","Needed after every word"],correct:1,why:"It is normal to add a semicolon at the end of each executable statement, but the semicolon is optional."}},

{id:"p5",title:"Variables and redeclaring with var",
 idea:"A variable holds a value or expression; its name can be short (x) or descriptive (carName). Names are case sensitive (y isn't Y) and must start with a letter or _. With var, creating one is called declaring; it's empty afterwards; you can redeclare it and it keeps its value.",
 body:`<h3>JavaScript Variables</h3>
 <ul><li>JavaScript variables are used to hold values or expressions.</li>
 <li>A variable can have a short name, like <code>x</code>, or a more descriptive name, like <code>carName</code>.</li>
 <li>Rules for JavaScript variable names:
  <ul><li>Variable names are <strong>case sensitive</strong> (y and Y are two different variables).</li>
  <li>Variable names must begin with a <strong>letter or the underscore</strong> character.</li></ul></li>
 <li>A variable's value can change during the execution of a script. You can refer to a variable by its name to display or change its value.</li></ul>
 <h3>Declaring And Redeclaring Variables</h3>
 <ul><li>Creating variables in JavaScript is most often referred to as <strong>"declaring"</strong> variables.</li>
 <li>You declare JavaScript variables with the <strong>var</strong> keyword.</li>
 <li>After the declaration the variables are <strong>empty</strong>.</li>
 <li>You can assign values to the variables when you declare them.</li>
 <li>In JavaScript you can <strong>redeclare</strong> the variables.</li>
 <li>A redeclared variable <strong>will not lose its original value</strong>.</li></ul>
 ${PRE(C_REDECL)}
 ${RUN(C_REDECL,64,"redeclare output")}<figcaption>Osama twice: the second var firstname didn't wipe the value.</figcaption></figure>`,
 example:"The second var firstname; is like saying \"I have a drawer called firstname\" when the drawer already exists with a note \"Osama\" in it. You didn't say \"empty it\", so the note is still there.",
 mistake:"Thinking var x; after x = 5 resets x to undefined. A redeclared variable will not lose its original value. (That's var only; let throws an error, as part 16 shows.)",
 linkback:"Case sensitivity is unlike HTML, whose tag names aren't case-sensitive (Week 2 part 3).",
 q:{text:"<code>var name = \"Ali\"; var name; console.log(name);</code> prints:",opts:["undefined","Ali","An error","null"],correct:1,why:"In JavaScript you can redeclare variables. A redeclared variable will not lose its original value."}},

{id:"p6",title:"Data types and typeof",
 idea:"Seven types in the table: String (text in quotes), Number, BigInt (a large integer), Boolean (true/false), Object (key-value pairs), Undefined (a variable with no value), Null (absence of an object). typeof tells you a value's type.",
 body:`<table><tr><th>Type</th><th>Description</th></tr>
 <tr><td class="en">String</td><td>A text of characters enclosed in quotes</td></tr>
 <tr><td class="en">Number</td><td>A number representing a mathematical value</td></tr>
 <tr><td class="en">BigInt</td><td>A number representing a large integer</td></tr>
 <tr><td class="en">Boolean</td><td>A data type representing true or false</td></tr>
 <tr><td class="en">Object</td><td>A collection of key-value pairs of data</td></tr>
 <tr><td class="en">Undefined</td><td>A primitive variable with no assigned value</td></tr>
 <tr><td class="en">Null</td><td>A primitive value representing object absence</td></tr></table>
 ${PRE(C_TYPES)}
 <p>The slide's output (running live below): number, string, boolean, 1, bmw, undefined.</p>
 ${RUN(C_TYPES,150,"typeof output")}</figure>
 <h3>What does typeof return?</h3>
 <div class="drill" data-drill="type"></div>`,
 example:"An object is like a car's registration card: name: 'bmw', color: 'red', price: '1000$'. Each fact has a name (key) and a value, and car.name fetches the name's value.",
 mistake:"Confusing undefined and null: undefined = a declared variable with no value put in it (var age;). null = you deliberately set the value \"nothing\" (var z=null;). Also, \"5\" in quotes is a string, not a number.",
 linkback:"An object's key-value pairs resemble a form's name=value (Lab 1 part 13) and the JSON coming in Week 6.",
 q:{text:"<code>var y=true; console.log(typeof y);</code> prints:",opts:["true","boolean","string","undefined"],correct:1,why:"Boolean: a data type representing true or false. typeof returns the type's name."}},

{id:"p7",title:"Arithmetic operators, ++ and --, and coercion",
 idea:"Arithmetic: +, -, *, /, % (remainder), ++ and --. The key difference: ++y (prefix) increments first then gives the value; y++ (postfix) gives the old value then increments. A + before a value converts it to a number (+\"3\" = 3, +true = 1).",
 body:`<p>Arithmetic operators are used to perform arithmetic between variables and/or values. Given that <strong>y=5</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Example</th><th>Result y</th><th>Result x</th></tr>
 <tr><td>+</td><td>Addition</td><td><code>x = y + 2</code></td><td>y = 5</td><td>x = 7</td></tr>
 <tr><td>-</td><td>Subtraction</td><td><code>x = y - 2</code></td><td>y = 5</td><td>x = 3</td></tr>
 <tr><td>*</td><td>Multiplication</td><td><code>x = y * 2</code></td><td>y = 5</td><td>x = 10</td></tr>
 <tr><td>/</td><td>Division</td><td><code>x = y / 2</code></td><td>y = 5</td><td>x = 2.5</td></tr>
 <tr><td>%</td><td>Modulus (division remainder)</td><td><code>x = y % 2</code></td><td>y = 5</td><td>x = 1</td></tr>
 <tr><td rowspan="2">++</td><td rowspan="2">Increment</td><td><code>x = ++y</code></td><td>y = 6</td><td>x = 6</td></tr>
 <tr><td><code>x = y++</code></td><td>y = 6</td><td>x = 5</td></tr>
 <tr><td rowspan="2">--</td><td rowspan="2">Decrement</td><td><code>x = --y</code></td><td>y = 4</td><td>x = 4</td></tr>
 <tr><td><code>x = y--</code></td><td>y = 4</td><td>x = 5</td></tr></table>
 <h3>Coercion (+): Convert Data Types to Number</h3>
 ${PRE(C_COERCE)}
 ${RUN(C_COERCE,130,"coercion output")}<figcaption>3, -3, 3, 1, 0: the unary + converts to a number.</figcaption></figure>
 <h3>What is x?</h3>
 <div class="drill" data-drill="arith"></div>`,
 example:"y++ is like telling a friend your age a second before your birthday, then it goes up: they heard the old number. ++y is waiting for the birthday then saying it: they hear the new one. Either way you're older afterwards.",
 mistake:"Thinking x = y++ and x = ++y give the same x. In both y becomes 6, but x = y++ takes 5 (the old value) while x = ++y takes 6. And % isn't a percentage: it's the remainder (5 % 2 = 1).",
 linkback:"The + here is arithmetic; in console.log(\"Printing out i = \" + i) (part 12) + joins strings.",
 q:{text:"<code>y = 5; x = y++;</code> the values of x and y:",opts:["x = 6, y = 6","x = 5, y = 6","x = 5, y = 5","x = 6, y = 5"],correct:1,why:"x = y++ → y = 6, x = 5 in the slide's table: postfix gives the old value, then increments."}},

{id:"p8",title:"Assignment operators",
 idea:"= assigns a value, and +=, -=, *=, /= and %= are shorthands: x += y equals x = x + y. With x=10 and y=5 the results are 5, 15, 5, 50, 2, 0.",
 body:`<p>Assignment operators are used to assign values to JavaScript variables. Given that <strong>x=10</strong> and <strong>y=5</strong>:</p>
 <table><tr><th>Operator</th><th>Example</th><th>Same As</th><th>Result</th></tr>
 <tr><td>=</td><td><code>x = y</code></td><td><code>x = y</code></td><td>x = 5</td></tr>
 <tr><td>+=</td><td><code>x += y</code></td><td><code>x = x + y</code></td><td>x = 15</td></tr>
 <tr><td>-=</td><td><code>x -= y</code></td><td><code>x = x - y</code></td><td>x = 5</td></tr>
 <tr><td>*=</td><td><code>x *= y</code></td><td><code>x = x * y</code></td><td>x = 50</td></tr>
 <tr><td>/=</td><td><code>x /= y</code></td><td><code>x = x / y</code></td><td>x = 2</td></tr>
 <tr><td>%=</td><td><code>x %= y</code></td><td><code>x = x % y</code></td><td>x = 0</td></tr></table>`,
 example:"x += y is like topping up phone credit: \"add 5 to my balance\" = new balance = old balance + 5. You don't retype the balance from scratch.",
 mistake:"Thinking each table row continues from the previous one. Every row starts fresh from x=10 and y=5. So x *= y = 50, not 75.",
 linkback:"i = i + 1 in the for loop (part 12) can be written i += 1 or i++.",
 q:{text:"x = 10, y = 5. After <code>x %= y</code>, x is:",opts:["2","0","5","15"],correct:1,why:"x %= y → x = x % y → 10 % 5 = 0."}},

{id:"p9",title:"Comparison, logical and the conditional operator",
 idea:"== compares value only, === value and type (5 === \"5\" is false). != and !== are their opposites. && (and), || (or) and ! (not) do logic. The ternary: variable = condition ? value1 : value2.",
 body:`<h3>Comparison operators</h3>
 <p>Comparison operators are used in logical statements to determine equality or difference between variables or values. Given that <strong>x=5</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Comparing</th><th>Returns</th></tr>
 <tr><td rowspan="2">==</td><td rowspan="2">equal to</td><td><code>x == 8</code></td><td>false</td></tr>
 <tr><td><code>x == 5</code></td><td>true</td></tr>
 <tr><td rowspan="2">===</td><td rowspan="2">equal value and equal type</td><td><code>x === "5"</code></td><td>false</td></tr>
 <tr><td><code>x === 5</code></td><td>true</td></tr>
 <tr><td>!=</td><td>not equal</td><td><code>x != 8</code></td><td>true</td></tr>
 <tr><td rowspan="2">!==</td><td rowspan="2">not equal value or not equal type</td><td><code>x !== "5"</code></td><td>true</td></tr>
 <tr><td><code>x !== 5</code></td><td>false</td></tr>
 <tr><td>&gt;</td><td>greater than</td><td><code>x &gt; 8</code></td><td>false</td></tr>
 <tr><td>&lt;</td><td>less than</td><td><code>x &lt; 8</code></td><td>true</td></tr>
 <tr><td>&gt;=</td><td>greater than or equal to</td><td><code>x &gt;= 8</code></td><td>false</td></tr>
 <tr><td>&lt;=</td><td>less than or equal to</td><td><code>x &lt;= 8</code></td><td>true</td></tr></table>
 <h3>Logical operators</h3>
 <p>Logical operators are used to determine the logic between variables or values. Given that <strong>x=6</strong> and <strong>y=3</strong>:</p>
 <table><tr><th>Operator</th><th>Description</th><th>Example</th></tr>
 <tr><td>&amp;&amp;</td><td>and</td><td><code>(x &lt; 10 &amp;&amp; y &gt; 1)</code> is true</td></tr>
 <tr><td>||</td><td>or</td><td><code>(x == 5 || y == 5)</code> is false</td></tr>
 <tr><td>!</td><td>not</td><td><code>!(x == y)</code> is true</td></tr></table>
 <h3>Conditional operator</h3>
 <p>Used to assign a value to a variable based on some condition.</p>
 ${PRE(`variablename = condition ? value1 : value2;

var name = visitor == "Admin" ? "Dear Admin " : "Dear ";`)}
 <p>If the variable visitor has the value of "Admin", then the variable name will be assigned the value "Dear Admin", else it will be assigned "Dear".</p>
 <h3>true or false?</h3>
 <div class="drill" data-drill="cmp"></div>`,
 example:"== is like saying \"a 5-pound note equals a 5-pound coin\" (same value). === says \"no, one is paper and one is metal\" (different type). && is like an admission rule \"score above 90 and age under 20\": both must hold.",
 mistake:"Thinking x == \"5\" and x === \"5\" give the same result when x = 5. The first is true (value only), the second false (different types: number and string). And || is false only when both conditions are false.",
 linkback:"The ternary is a shorthand for the if...else in the next part.",
 q:{text:"x = 5. <code>x === \"5\"</code> returns:",opts:["true","false","undefined","An error"],correct:1,why:"=== equal value and equal type: \"5\" is a string and 5 a number, so false."}},

{id:"p10",title:"Conditional statements: if, else if and switch",
 idea:"if: run code when the condition is true. if...else: one block if true, another if not. if...else if...else: pick one of several. switch: pick one block by value; each case ends with break, and default runs if no case matches.",
 body:`<h3>if statement</h3>
 <p>Use the if statement to execute some code only if a specified condition is true.</p>
 ${PRE(`if (condition) { code to be executed if condition is true }`)}
 <h3>if...else statement</h3>
 <p>Use the if....else statement to execute some code if a condition is true and another code if the condition is not true.</p>
 ${PRE(C_IF)}
 ${RUN(C_IF,64,"if else output")}</figure>
 <h3>if...else if...else statement</h3>
 <p>Use the if....else if...else statement to select one of several blocks of code to be executed.</p>
 ${PRE(C_ELSEIF)}
 ${RUN(C_ELSEIF,40,"else if output")}</figure>
 <h3>Switch statement</h3>
 <p>Use the switch statement to select one of many blocks of code to be executed.</p>
 ${PRE(`switch (n) {
case 1: //execute code block 1
  break;
case 2: //execute code block 2
  break;
default: //code to be executed if n is different from case 1 and 2
}`)}
 ${PRE(C_SWITCH)}
 ${RUN(C_SWITCH,40,"switch output")}</figure>`,
 example:"if/else if is like a traffic light: red, stop; amber, get ready; otherwise go. switch is like a lift: choose the floor (case) and it goes straight there; default is \"that floor doesn't exist\".",
 mistake:"Forgetting break in a switch. Without it, execution carries on into the following cases (fall-through) and prints several messages. (The break in the last case is \"technically, not needed\", as the slide says.)",
 linkback:"These conditions use the comparison operators from the previous part (=== and &gt;).",
 q:{text:"In the <code>weather = \"sunny\"</code> example, what's printed?",opts:["Bring a coat.","Bring a rain jacket.","Wear what you have on.","Nothing"],correct:2,why:"sunny is neither snow nor rain, so it reaches the else."}},

{id:"p11",title:"Functions, and calling one from a button",
 idea:"Functions are JS's basic units: function name(arguments) { code }, run when called with name(). They can take parameters (calcs(6,6) = 12) and give back a value with return. From a button: onclick=\"display()\".",
 body:`<p>Functions are the <strong>central working units</strong> of JavaScript. Nearly every script you'll write uses one or more functions.</p>
 ${PRE(`function Function_name(arguments) {
  //code to be executed
}

function name() {
  alert("hello world");
}
name();`)}
 <h3>Calling Function From Button</h3>
 <p>To call a function from a button put the function name in the "on click" event of the button:</p>
 ${PRE(`<input type="button" value="click" onclick="display()"/>`)}
 <p>display is a function written in the script element.</p>
 <h3>The slide's examples</h3>
 ${PRE(C_FUN)}
 ${RUN(C_FUN,80,"functions output")}<figcaption>10 (calc), 12 (calcs(6,6)), 5 (the value returnData returned).</figcaption></figure>
 <p>Note: <code>returnData()</code> on its own prints nothing; the value is only returned. You must store it (<code>var data=returnData()</code>) and print it.</p>`,
 example:"A function is like a juicer: the parameters are the fruit you put in (x and y), and return is the juice that comes out, which you can pour into a glass (a variable). A function that only console.logs is pouring it on the floor.",
 mistake:"Thinking return prints the value. return only hands it back to where the function was called; to see it, console.log(returnData()) or store it in a variable. And writing a function doesn't run it: you must call it.",
 linkback:"onclick is the same event that changed innerHTML in part 3, now calling a function.",
 q:{text:"<code>function f(){ var x=5; return x; } f();</code> prints what in the console?",opts:["5","undefined","Nothing","An error"],correct:2,why:"return only hands the value back, and there's no console.log. To print it: console.log(f())."}},

{id:"p12",title:"Loops: for, while and do...while",
 idea:"for: when you know the number of runs in advance. while: repeat while the condition is true. do...while: runs the block once first, then repeats while the condition is true, so it runs at least once even if the condition starts false.",
 body:`<h3>For Loops</h3>
 <p>The for loop is used when you know <strong>in advance how many times</strong> the script should run.</p>
 ${PRE(`for (variable = startvalue; variable <= endvalue; variable += increment)
{
  // code to be executed
}`)}
 ${PRE(C_FOR)}
 ${RUN(C_FOR,140,"for loop output")}<figcaption>Prints: Printing out i = 0 … i = 5.</figcaption></figure>
 <h3>While Loops</h3>
 <p>The while loop loops through a block of code while a specified condition is true.</p>
 ${PRE(`while (variable <= endvalue) {
  // code to be executed
}`)}
 ${PRE(C_WHILE)}
 ${RUN(C_WHILE,140,"while loop output")}</figure>
 <h3>Do..While Loops</h3>
 <p>The do...while loop is a variant of the while loop. This loop will execute the block of code <strong>ONCE</strong>, and then it will repeat the loop as long as the specified condition is true.</p>
 ${PRE(`do {
  // code to be executed
} while (variable <= endvalue);`)}
 ${PRE(C_DO)}
 ${RUN(C_DO,100,"do while output")}<figcaption>1, 2, 3, 4: once i reaches 5, i&lt;5 is false.</figcaption></figure>
 <h3>How many times?</h3>
 <div class="drill" data-drill="loop"></div>`,
 example:"for is \"run 6 laps of the pitch\" (you know the count). while is \"run until you're tired\" (a condition). do...while is \"taste the food first, and keep eating if you like it\": you taste at least once.",
 mistake:"Expecting the for example to print up to 6. i &lt; 6 means the last value is 5 (0 to 5 = six runs). And forgetting i++ in a while loop makes an infinite loop.",
 linkback:"i = i + 1 is assignment (part 8), and the condition i &lt; 6 is comparison (part 9).",
 q:{text:"<code>var i = 10; do { console.log(i); i++; } while (i &lt; 5);</code> prints:",opts:["Nothing","10, once","10 until it stops","5"],correct:1,why:"do...while executes the block ONCE, then repeats while the condition is true. The condition is false from the start, so once."}},

{id:"p13",title:"AJAX and XMLHttpRequest",
 idea:"AJAX = Asynchronous JavaScript And XML. It's not a programming language; it's a combination of XMLHttpRequest (a built-in browser object that requests data from a server) + JavaScript and the HTML DOM (to display the data). readyState 4 and status 200 mean the response is ready and OK.",
 body:`<ul><li>AJAX = <strong>A</strong>synchronous <strong>J</strong>avaScript <strong>A</strong>nd <strong>X</strong>ML.</li>
 <li>AJAX is <strong>not a programming language</strong>.</li>
 <li>AJAX just uses a combination of:
  <ul><li>A browser built-in <strong>XMLHttpRequest</strong> object (to request data from a web server)</li>
  <li><strong>JavaScript and HTML DOM</strong> (to display or use the data)</li></ul></li></ul>
 <h3>How AJAX Works (the slide's diagram)</h3>
 <ol><li><strong>Browser</strong>: an event occurs… → create an XMLHttpRequest object → send HttpRequest</li>
 <li>→ <strong>Internet</strong> →</li>
 <li><strong>Server</strong>: process HTTPRequest → create a response and send data back to the browser</li>
 <li>→ <strong>Internet</strong> →</li>
 <li><strong>Browser</strong>: process the returned data using JavaScript → update page content</li></ol>
 <h3>The XMLHttpRequest Object</h3>
 <table><tr><th>Property</th><th>Description</th></tr>
 <tr><td><code>onreadystatechange</code></td><td>Defines a function to be called when the readyState property changes</td></tr>
 <tr><td><code>readyState</code></td><td>Holds the status of the XMLHttpRequest.<br>0: request not initialized<br>1: server connection established<br>2: request received<br>3: processing request<br>4: request finished and response is ready</td></tr>
 <tr><td><code>status</code></td><td>200: "OK"<br>403: "Forbidden"<br>404: "Page not found"</td></tr>
 <tr><td><code>statusText</code></td><td>Returns the status-text (e.g. "OK" or "Not Found")</td></tr></table>
 <h3>Example</h3>
 ${PRE(C_AJAX)}
 <p>The slide's output: the console prints a JSON array of posts (userId, id, title and body for each post).</p>
 <p>(Extra explanation) <code>false</code> in <code>open()</code> means synchronous: the page waits for the reply. Normally we use <code>true</code> (asynchronous, the A in AJAX) so the page doesn't freeze. Week 6 covers this in detail.</p>`,
 example:"AJAX is like sending a WhatsApp message while you keep browsing: the page doesn't reload, and when the reply arrives it appears in its place. Just as Gmail shows a new email without reloading the whole page.",
 mistake:"Thinking AJAX is a programming language or needs XML. AJAX is not a programming language, and in the example itself the reply is JSON, not XML. And readyState 4 alone isn't enough: status must also be 200.",
 linkback:"Status 200 is the \"200 OK\" from Week 1 (part 13); 404 and 403 belong to the status-code families coming in Week 6.",
 q:{text:"readyState == 4 means:",opts:["Request not initialized","Server connection established","Request finished and response is ready","Processing request"],correct:2,why:"4: request finished and response is ready."}},

{id:"p14",title:"Scope: global and local",
 idea:"Scope = where a variable is accessible. Global: declared outside any function or block, accessible everywhere. Local: inside a function (function scope, var) or inside { } (block scope, let and const). var is function-scoped: declared in a loop outside any function, it's still available after the loop.",
 body:`<p>In JavaScript, <strong>scope</strong> refers to the accessibility or visibility of variables, functions, and objects in particular parts of your code during runtime.</p>
 <table><tr><th>Scope</th><th>From the diagram</th></tr>
 <tr><td><strong>Global Scope</strong></td><td>Accessible everywhere</td></tr>
 <tr><td><strong>Local Scope</strong></td><td>Limited accessibility, in two kinds:</td></tr>
 <tr><td>↳ Block Scope (let, const)</td><td>Accessible between two curly braces</td></tr>
 <tr><td>↳ Function Scope (var)</td><td>Accessible inside a function</td></tr></table>
 <h3>Global Scope</h3>
 <p>Variables declared outside any function or block have global scope, meaning they are accessible anywhere in the code.</p>
 ${PRE(C_GLOBAL)}
 ${RUN(C_GLOBAL,40,"global scope output")}<figcaption>(The slide's code reads document.write(globalVarobalVar), a typo; the output shown is "I am a global variable".)</figcaption></figure>
 <h3>Local Scope</h3>
 <p>Variables declared inside a function (function scope) or {} (block scope) have local scope.</p>
 ${PRE(C_LOCAL)}
 ${RUN(C_LOCAL,64,"local scope output")}<figcaption>Uncaught ReferenceError: local is not defined (line 5 is outside the function).</figcaption></figure>
 <h3>Consider the following example: what is the output?</h3>
 ${PRE(C_VARLOOP)}
 ${RUN(C_VARLOOP,150,"var loop scope output")}</figure>
 <p><strong>Why?</strong> Any variable defined with the <strong>var keyword is functional scope</strong>, meaning it's always considered global, but if <strong>defined in a function, it is considered local</strong> to that function only. So after the loop i is 5 and still accessible.</p>
 <h3>What's the output?</h3>
 <div class="drill" data-drill="scope"></div>`,
 example:"Global is like the school's PA system: every classroom hears it. Function scope is like a teacher speaking in one classroom: nobody outside hears. var in a loop outside any function is like talking in the corridor: the whole school hears.",
 mistake:"Thinking the i in <code>for(var i...)</code> disappears after the loop. With var it remains, holding 5 (its last value), because var is function-scoped, not block-scoped. With let it vanishes (next part).",
 linkback:"The { } here are the same blocks as in if and for (parts 10 and 12).",
 q:{text:"<code>for(var i=0;i&lt;5;i++){} document.write(i);</code> prints:",opts:["4","5","undefined","An error"],correct:1,why:"var is functional scope: i is available after the loop, and the value that made the condition false is 5."}},

{id:"p15",title:"Arrays",
 idea:"An array stores many values in one variable, is a type of object, and can hold different types (strings, numbers, objects, functions, other arrays). Indexes start at 0, and length is the number of elements.",
 body:`<ul><li>Arrays in JavaScript are used to store <strong>multiple values in a single variable</strong>.</li>
 <li>They are a type of <strong>object</strong>.</li>
 <li>Arrays in JavaScript can hold <strong>different types</strong> of elements like strings, numbers, objects, functions, and even other arrays.</li></ul>
 ${PRE(C_ARR)}
 ${RUN(C_ARR,80,"array output")}</figure>`,
 example:"An array is like a pencil case with numbered slots starting at 0: slot 0 holds a blue pen, slot 1 a red one. fruits[2] = 'grape' is taking the pen out of slot 2 and putting another in.",
 mistake:"Thinking the first element is fruits[1]. Indexes start at 0: fruits[0] = 'apple'. And the last element is fruits[fruits.length - 1], not fruits[fruits.length].",
 linkback:"var z=[1,2,3,4]; console.log(z[0]); in part 6 printed 1: the same idea.",
 q:{text:"<code>var a = ['x','y','z'];</code> <code>a.length</code> and <code>a[1]</code>:",opts:["3 and 'x'","3 and 'y'","2 and 'y'","4 and 'z'"],correct:1,why:"length = 3, and indexes start at 0, so a[1] = 'y'."}},

{id:"p16",title:"let and const",
 idea:"let and const came with ES6 (2015): block scope, must be declared before use, and can't be redeclared in the same scope. An uninitialised let is undefined, and const must be initialised. Hoisting is off: using one before its declaration is a ReferenceError.",
 body:`<ul><li>The let &amp; const keywords were introduced in <strong>ES6 (2015)</strong>.</li>
 <li>Variables declared with let &amp; const:
  <ul><li>Have <strong>Block Scope</strong>.</li>
  <li><strong>Must be Declared before use</strong>.</li>
  <li><strong>Cannot be Redeclared</strong> in the same scope.</li></ul></li></ul>
 ${PRE(C_LETLOOP)}
 ${RUN(C_LETLOOP,175,"let loop output")}<figcaption>0 to 4, After loop, then ReferenceError: i is not defined (let's i doesn't exist outside the { }).</figcaption></figure>
 <h3>Default value and const initialisation</h3>
 <p>The default value for a let variable is <strong>undefined</strong>:</p>
 ${PRE(C_LETDEF)}
 <p>Any variable with <strong>const must be initialized</strong>:</p>
 ${PRE(C_CONSTINIT)}
 <h3>Hoisting is disabled when using let &amp; const</h3>
 ${PRE(C_HOIST)}
 ${RUN(C_HOIST,64,"hoisting output")}<figcaption>Uncaught ReferenceError: Cannot access 'x' before initialization.</figcaption></figure>
 <h3>Variables declared with let cannot be redeclared in the same scope</h3>
 ${PRE(C_REDECL_LET)}
 ${RUN(C_REDECL_LET,64,"redeclare let output")}<figcaption>Uncaught SyntaxError: Identifier 'myvar' has already been declared. A SyntaxError stops the whole script, so nothing prints.</figcaption></figure>
 <h3>What is the output of the following code?</h3>
 ${PRE(C_SHADOW)}
 ${RUN(C_SHADOW,60,"shadowing output")}<figcaption>from local, then from global: each myvar lives in a different scope, so there's no redeclaration.</figcaption></figure>`,
 example:"let is like a seat reserved in your name in one particular hall (block): outside that hall you have no seat, and inside it two seats can't be booked under the same name. In two different halls, two people with the same name is fine.",
 mistake:"Thinking the last example (from local / from global) errors because myvar is declared twice. The two are in different scopes (a block and global), so it's allowed. The error only happens when both are in the same scope, as in the previous example.",
 linkback:"The opposite of var in part 5 (redeclaring is fine and keeps the value) and part 14 (var survives the loop).",
 q:{text:"<code>for (let i = 0; i &lt; 3; i++) {} console.log(i);</code> prints:",opts:["3","2","undefined","ReferenceError: i is not defined"],correct:3,why:"let has block scope: i doesn't exist outside the loop's { }."}},

{id:"p17",title:"var vs let vs const, and the const object",
 idea:"var: function-scoped, reassignable and redeclarable, hoisted as undefined. let: block-scoped, reassignable but not redeclarable in the same scope. const: block-scoped, no reassignment and no redeclaration, must be initialised. But a const object's contents can change (obj1.salary=…); it just can't be given another object (obj1=obj2).",
 body:`<table><tr><th>Feature</th><th>var</th><th>let</th><th>const</th></tr>
 <tr><td>Scope</td><td>Function-scoped</td><td>Block-scoped</td><td>Block-scoped</td></tr>
 <tr><td>Reassignment</td><td>Allowed</td><td>Allowed</td><td>Not allowed</td></tr>
 <tr><td>Redeclaration</td><td>Allowed</td><td>Not allowed within same scope</td><td>Not allowed</td></tr>
 <tr><td>Hoisting</td><td>Yes (initialized with undefined)</td><td>No</td><td>No</td></tr>
 <tr><td>Initialization</td><td>Can be declared without initialization</td><td>Can be declared without initialization</td><td>Must be initialized</td></tr></table>
 <h3>Const object</h3>
 <p>A user-defined object is allowed to <strong>modify the object content</strong> even if declared with const.</p>
 <p><strong>Allowed</strong>:</p>
 ${PRE(C_CONST_OK)}
 ${RUN(C_CONST_OK,40,"const object allowed output")}</figure>
 <p><strong>Not Allowed</strong>:</p>
 ${PRE(C_CONST_BAD)}
 ${RUN(C_CONST_BAD,64,"const object not allowed output")}<figcaption>TypeError: Assignment to constant variable: <code>obj1=obj2</code> is a reassignment.</figcaption></figure>
 <h3>Allowed or not?</h3>
 <div class="drill" data-drill="vlc"></div>`,
 example:"A const object is like a flat lease in your name: the lease can't be moved to another flat (obj1 = obj2), but you can change the furniture inside (obj1.salary = '1500$').",
 mistake:"Thinking const freezes the whole object. const only blocks reassignment (=), not changing properties. obj1.salary='1500$' works; obj1=obj2 is a TypeError.",
 linkback:"The table sums up part 5 (var), part 14 (scope) and part 16 (let and const).",
 q:{text:"<code>const obj = {a: 1};</code> which line throws an error?",opts:["obj.a = 2;","obj.b = 3;","obj = {a: 5};","console.log(obj.a);"],correct:2,why:"const: reassignment not allowed. Changing contents (obj.a, obj.b) is allowed, but obj = {…} is a reassignment."}}
];

const LECTURE={
key:"web-programming/lab04",
kind:"lab",
title:"Web Programming - Lab 4",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:4,
meta:{
 ar:{title:"مذاكرة Web Programming · Lab 4",
     sub:"Basics of JavaScript · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Lab 4: Basics of JavaScript</span> (ECU)، والكود اللي في الصفحة هو كود السلايدات شغال فعلاً والناتج اللي تحته حقيقي.'},
 en:{title:"Web Programming · Lab 4",
     sub:"Basics of JavaScript · CSC3101 · study guide",
     foot:'Content from the <span class="en">CSC3101 Lab 4: Basics of JavaScript</span> slides (ECU); the code on this page is the slides\' code actually running, and the output below it is real.'}
},
parts:{ar:AR,en:EN},

drills:{
 out:{choices:[{v:"inner",label:"innerHTML"},{v:"write",label:"document.write()"},{v:"alert",label:"window.alert()"},{v:"log",label:"console.log()"}],
  ar:[
   {t:"تغيّر النص جوه &lt;p id=\"demo\"&gt;",a:"inner",why:"Writing into an HTML element."},
   {t:"رسالة popup المستخدم لازم يدوس OK عليها",a:"alert",why:"Writing into an alert box."},
   {t:"تتبع قيمة variable وانت بتعمل debugging",a:"log",why:"Writing into the browser console."},
   {t:"تكتب نص في الصفحة وهي بتتحمل",a:"write",why:"Writing into the HTML output."}],
  en:[
   {t:"Change the text inside &lt;p id=\"demo\"&gt;",a:"inner",why:"Writing into an HTML element."},
   {t:"A popup message the user must click OK on",a:"alert",why:"Writing into an alert box."},
   {t:"Tracking a variable's value while debugging",a:"log",why:"Writing into the browser console."},
   {t:"Writing text into the page as it loads",a:"write",why:"Writing into the HTML output."}]},
 type:{choices:[{v:"number",label:"number"},{v:"string",label:"string"},{v:"boolean",label:"boolean"},{v:"undefined",label:"undefined"},{v:"object",label:"object"}],
  ar:[
   {t:"typeof 5",a:"number",why:"Number."},
   {t:"typeof \"5\"",a:"string",why:"text enclosed in quotes."},
   {t:"typeof true",a:"boolean",why:"true or false."},
   {t:"var age; typeof age",a:"undefined",why:"a variable with no assigned value."},
   {t:"typeof {name:'bmw'}",a:"object",why:"key-value pairs."},
   {t:"typeof [1,2,3]",a:"object",why:"Arrays are a type of object."}],
  en:[
   {t:"typeof 5",a:"number",why:"Number."},
   {t:"typeof \"5\"",a:"string",why:"Text enclosed in quotes."},
   {t:"typeof true",a:"boolean",why:"true or false."},
   {t:"var age; typeof age",a:"undefined",why:"A variable with no assigned value."},
   {t:"typeof {name:'bmw'}",a:"object",why:"Key-value pairs."},
   {t:"typeof [1,2,3]",a:"object",why:"Arrays are a type of object."}]},
 arith:{choices:[{v:"1",label:"1"},{v:"2.5",label:"2.5"},{v:"4",label:"4"},{v:"5",label:"5"},{v:"6",label:"6"},{v:"7",label:"7"}],
  ar:[
   {t:"y=5; x = y + 2",a:"7",why:"Addition."},
   {t:"y=5; x = y / 2",a:"2.5",why:"Division."},
   {t:"y=5; x = y % 2",a:"1",why:"Modulus: الباقي."},
   {t:"y=5; x = ++y",a:"6",why:"prefix: زوّد الأول."},
   {t:"y=5; x = y++",a:"5",why:"postfix: القيمة القديمة."},
   {t:"y=5; x = --y",a:"4",why:"prefix decrement."}],
  en:[
   {t:"y=5; x = y + 2",a:"7",why:"Addition."},
   {t:"y=5; x = y / 2",a:"2.5",why:"Division."},
   {t:"y=5; x = y % 2",a:"1",why:"Modulus: the remainder."},
   {t:"y=5; x = ++y",a:"6",why:"Prefix: increment first."},
   {t:"y=5; x = y++",a:"5",why:"Postfix: the old value."},
   {t:"y=5; x = --y",a:"4",why:"Prefix decrement."}]},
 cmp:{choices:[{v:"T",label:"true"},{v:"F",label:"false"}],
  ar:[
   {t:"x=5: x == \"5\"",a:"T",why:"== القيمة بس."},
   {t:"x=5: x === \"5\"",a:"F",why:"equal value and equal type."},
   {t:"x=5: x !== \"5\"",a:"T",why:"not equal type."},
   {t:"x=6, y=3: (x &lt; 10 &amp;&amp; y &gt; 1)",a:"T",why:"الاتنين true."},
   {t:"x=6, y=3: (x == 5 || y == 5)",a:"F",why:"الاتنين false."},
   {t:"x=6, y=3: !(x == y)",a:"T",why:"x == y false، و ! بيقلبها."}],
  en:[
   {t:"x=5: x == \"5\"",a:"T",why:"== compares value only."},
   {t:"x=5: x === \"5\"",a:"F",why:"Equal value and equal type."},
   {t:"x=5: x !== \"5\"",a:"T",why:"Not equal type."},
   {t:"x=6, y=3: (x &lt; 10 &amp;&amp; y &gt; 1)",a:"T",why:"Both true."},
   {t:"x=6, y=3: (x == 5 || y == 5)",a:"F",why:"Both false."},
   {t:"x=6, y=3: !(x == y)",a:"T",why:"x == y is false, and ! flips it."}]},
 loop:{choices:[{v:"0",label:"0"},{v:"1",label:"1"},{v:"4",label:"4"},{v:"5",label:"5"},{v:"6",label:"6"}],
  ar:[
   {t:"for (var i = 0; i &lt; 6; i++)",a:"6",why:"i من 0 لـ 5."},
   {t:"var i=0; while (i &lt;= 5) { … i++; }",a:"6",why:"0 لـ 5 بما فيهم 5."},
   {t:"var i=1; do { … i++; } while (i&lt;5);",a:"4",why:"1، 2، 3، 4."},
   {t:"var i=10; while (i &lt; 5) { … }",a:"0",why:"الشرط false من الأول."},
   {t:"var i=10; do { … i++; } while (i &lt; 5);",a:"1",why:"do...while بينفّذ مرة على الأقل."}],
  en:[
   {t:"for (var i = 0; i &lt; 6; i++)",a:"6",why:"i from 0 to 5."},
   {t:"var i=0; while (i &lt;= 5) { … i++; }",a:"6",why:"0 to 5 inclusive."},
   {t:"var i=1; do { … i++; } while (i&lt;5);",a:"4",why:"1, 2, 3, 4."},
   {t:"var i=10; while (i &lt; 5) { … }",a:"0",why:"The condition is false from the start."},
   {t:"var i=10; do { … i++; } while (i &lt; 5);",a:"1",why:"do...while runs at least once."}]},
 scope:{choices:[{v:"val",label:{ar:"بيطبع قيمة",en:"Prints a value"}},{v:"ref",label:"ReferenceError"},{v:"syn",label:"SyntaxError"}],
  ar:[
   {t:"for(var i=0;i&lt;5;i++){} document.write(i)",a:"val",why:"var: بيطبع 5."},
   {t:"for(let i=0;i&lt;5;i++){} console.log(i)",a:"ref",why:"let block scope: i is not defined."},
   {t:"function f(){ var local=1 } document.write(local)",a:"ref",why:"local is not defined برّه الـ function."},
   {t:"console.log(x); const x='constant'",a:"ref",why:"Cannot access 'x' before initialization."},
   {t:"{ let a=1; let a=2; }",a:"syn",why:"Identifier 'a' has already been declared."},
   {t:"var g='hi'; function f(){ document.write(g) } f()",a:"val",why:"global: بيطبع hi."}],
  en:[
   {t:"for(var i=0;i&lt;5;i++){} document.write(i)",a:"val",why:"var: prints 5."},
   {t:"for(let i=0;i&lt;5;i++){} console.log(i)",a:"ref",why:"let block scope: i is not defined."},
   {t:"function f(){ var local=1 } document.write(local)",a:"ref",why:"local is not defined outside the function."},
   {t:"console.log(x); const x='constant'",a:"ref",why:"Cannot access 'x' before initialization."},
   {t:"{ let a=1; let a=2; }",a:"syn",why:"Identifier 'a' has already been declared."},
   {t:"var g='hi'; function f(){ document.write(g) } f()",a:"val",why:"Global: prints hi."}]},
 vlc:{choices:[{v:"Y",label:{ar:"مسموح",en:"Allowed"}},{v:"N",label:{ar:"مش مسموح",en:"Not allowed"}}],
  ar:[
   {t:"var x=1; var x=2;",a:"Y",why:"var Redeclaration: Allowed."},
   {t:"let x=1; let x=2; (نفس الـ scope)",a:"N",why:"Not allowed within same scope."},
   {t:"let x=1; x=2;",a:"Y",why:"let Reassignment: Allowed."},
   {t:"const x=1; x=2;",a:"N",why:"const Reassignment: Not allowed."},
   {t:"const x;",a:"N",why:"const Must be initialized."},
   {t:"const o={a:1}; o.a=2;",a:"Y",why:"modify the object content: allowed."}],
  en:[
   {t:"var x=1; var x=2;",a:"Y",why:"var redeclaration: allowed."},
   {t:"let x=1; let x=2; (same scope)",a:"N",why:"Not allowed within the same scope."},
   {t:"let x=1; x=2;",a:"Y",why:"let reassignment: allowed."},
   {t:"const x=1; x=2;",a:"N",why:"const reassignment: not allowed."},
   {t:"const x;",a:"N",why:"const must be initialized."},
   {t:"const o={a:1}; o.a=2;",a:"Y",why:"Modifying the object content is allowed."}]}
},

final:{
ar:[
 {text:"JavaScript اتعملت أساساً عشان:",opts:["تستايل الصفحات","تضيف interactivity لصفحات HTML","تخزن الداتا","تعمل compile للـ HTML"],correct:1,part:"p1",why:"JavaScript was designed to add interactivity to HTML pages."},
 {text:"React Native و Ionic و Flutter أمثلة على استخدام JS في:",opts:["Games","Mobile App","Server","Desktop App"],correct:1,part:"p1",why:"Mobile App >> react native, ionic, flutter."},
 {text:"ملف .js خارجي مينفعش يكون فيه:",opts:["functions","comments","&lt;script&gt;&lt;/script&gt; tags","variables"],correct:2,part:"p2",why:"External script cannot contain the &lt;script&gt;&lt;/script&gt; tags!"},
 {text:"<code>document.getElementById('myImage').src='image/pic_bulbon.gif'</code> بيعمل إيه؟",opts:["بيمسح الصورة","بيغيّر قيمة الـ src attribute فالصورة تتغير","بيطبع اسم الصورة","بيعمل alert"],correct:1,part:"p3",why:"JavaScript Can Change HTML Attribute Values."},
 {text:"أسماء المتغيرات في JS لازم تبدأ بـ:",opts:["رقم","حرف أو underscore","$ بس","أي حاجة"],correct:1,part:"p5",why:"Variable names must begin with a letter or the underscore character."},
 {text:"carName و carname في JavaScript:",opts:["نفس المتغير","متغيرين مختلفين (case sensitive)","error","نفس القيمة دايماً"],correct:1,part:"p5",why:"Variable names are case sensitive (y and Y are two different variables)."},
 {text:"\"A primitive value representing object absence\" ده تعريف:",opts:["Undefined","Null","Boolean","BigInt"],correct:1,part:"p6",why:"Null: A primitive value representing object absence."},
 {text:"<code>console.log(+\"3\")</code> و <code>console.log(+true)</code>:",opts:["\"3\" و true","3 و 1","NaN و NaN","3 و true"],correct:1,part:"p7",why:"Coercion (+): بيحوّل لـ number: 3 و 1."},
 {text:"x=10, y=5. x *= y:",opts:["15","50","2","5"],correct:1,part:"p8",why:"x = x * y = 50."},
 {text:"<code>var name = visitor == \"Admin\" ? \"Dear Admin \" : \"Dear \";</code> و <code>visitor = \"Guest\"</code>. name =",opts:["\"Dear Admin \"","\"Dear \"","\"Guest\"","undefined"],correct:1,part:"p9",why:"الشرط false فبياخد value2: \"Dear \"."},
 {text:"في الـ switch، نسيان break بيعمل إيه؟",opts:["error","التنفيذ بيكمّل في الـ cases اللي بعدها","مفيش فرق","بيروح للـ default على طول"],correct:1,part:"p10",why:"(شرح إضافي) من غير break التنفيذ بيعدّي على الـ cases التالية (fall-through)."},
 {text:"<code>calcs(6,6)</code> حيث <code>function calcs(x,y){ console.log(x+y); }</code> بيطبع:",opts:["66","12","6","undefined"],correct:1,part:"p11",why:"x+y = 6+6 = 12 (أرقام مش strings)."},
 {text:"for loop بيستخدم امتى؟",opts:["لما مش عارف عدد المرات","when you know in advance how many times the script should run","مرة واحدة بس","للـ AJAX"],correct:1,part:"p12",why:"The for loop is used when you know in advance how many times the script should run."},
 {text:"AJAX اختصار لـ:",opts:["Advanced JavaScript And XHTML","Asynchronous JavaScript And XML","Automatic Java And XML","Asynchronous JSON And XHR"],correct:1,part:"p13",why:"AJAX = Asynchronous JavaScript And XML."},
 {text:"status 404 معناه:",opts:["OK","Forbidden","Page not found","Server error"],correct:2,part:"p13",why:"404: \"Page not found\"."},
 {text:"var متغير جوه function. برّه الـ function:",opts:["متاح عادي","مش متاح (function scope)","قيمته null","بيتنسخ"],correct:1,part:"p14",why:"defined in function only it is considered as local to this function."},
 {text:"<code>let x; console.log(x);</code> هيطبع:",opts:["null","undefined","0","error"],correct:1,part:"p16",why:"The default value for let variable is undefined."},
 {text:"أنهي واحد عن const صح؟",opts:["Function-scoped","ممكن يتعرّف من غير قيمة","Must be initialized ومش بيتعاد تعيينه","Hoisting بـ undefined"],correct:2,part:"p17",why:"const: Block-scoped، Reassignment Not allowed، Must be initialized."}],
en:[
 {text:"JavaScript was designed mainly to:",opts:["Style pages","Add interactivity to HTML pages","Store data","Compile HTML"],correct:1,part:"p1",why:"JavaScript was designed to add interactivity to HTML pages."},
 {text:"React Native, Ionic and Flutter are examples of JS used for:",opts:["Games","Mobile apps","Servers","Desktop apps"],correct:1,part:"p1",why:"Mobile App >> react native, ionic, flutter."},
 {text:"An external .js file must not contain:",opts:["Functions","Comments","&lt;script&gt;&lt;/script&gt; tags","Variables"],correct:2,part:"p2",why:"An external script cannot contain the &lt;script&gt;&lt;/script&gt; tags!"},
 {text:"What does <code>document.getElementById('myImage').src='image/pic_bulbon.gif'</code> do?",opts:["Deletes the image","Changes the src attribute so the image changes","Prints the image name","Shows an alert"],correct:1,part:"p3",why:"JavaScript can change HTML attribute values."},
 {text:"Variable names in JS must begin with:",opts:["A digit","A letter or underscore","Only $","Anything"],correct:1,part:"p5",why:"Variable names must begin with a letter or the underscore character."},
 {text:"carName and carname in JavaScript are:",opts:["The same variable","Two different variables (case sensitive)","An error","Always the same value"],correct:1,part:"p5",why:"Variable names are case sensitive (y and Y are two different variables)."},
 {text:"\"A primitive value representing object absence\" defines:",opts:["Undefined","Null","Boolean","BigInt"],correct:1,part:"p6",why:"Null: a primitive value representing object absence."},
 {text:"<code>console.log(+\"3\")</code> and <code>console.log(+true)</code>:",opts:["\"3\" and true","3 and 1","NaN and NaN","3 and true"],correct:1,part:"p7",why:"Coercion (+) converts to a number: 3 and 1."},
 {text:"x=10, y=5. x *= y gives:",opts:["15","50","2","5"],correct:1,part:"p8",why:"x = x * y = 50."},
 {text:"<code>var name = visitor == \"Admin\" ? \"Dear Admin \" : \"Dear \";</code> with <code>visitor = \"Guest\"</code>. name =",opts:["\"Dear Admin \"","\"Dear \"","\"Guest\"","undefined"],correct:1,part:"p9",why:"The condition is false, so it takes value2: \"Dear \"."},
 {text:"In a switch, what does forgetting break do?",opts:["An error","Execution carries on into the following cases","No difference","Jumps straight to default"],correct:1,part:"p10",why:"(Extra) Without break, execution falls through into the following cases."},
 {text:"<code>calcs(6,6)</code> with <code>function calcs(x,y){ console.log(x+y); }</code> prints:",opts:["66","12","6","undefined"],correct:1,part:"p11",why:"x+y = 6+6 = 12 (numbers, not strings)."},
 {text:"When is a for loop used?",opts:["When you don't know how many runs","When you know in advance how many times the script should run","Only once","For AJAX"],correct:1,part:"p12",why:"The for loop is used when you know in advance how many times the script should run."},
 {text:"AJAX stands for:",opts:["Advanced JavaScript And XHTML","Asynchronous JavaScript And XML","Automatic Java And XML","Asynchronous JSON And XHR"],correct:1,part:"p13",why:"AJAX = Asynchronous JavaScript And XML."},
 {text:"Status 404 means:",opts:["OK","Forbidden","Page not found","Server error"],correct:2,part:"p13",why:"404: \"Page not found\"."},
 {text:"A var declared inside a function. Outside the function it is:",opts:["Available as normal","Not available (function scope)","null","Copied"],correct:1,part:"p14",why:"Defined in a function, it is considered local to that function."},
 {text:"<code>let x; console.log(x);</code> prints:",opts:["null","undefined","0","An error"],correct:1,part:"p16",why:"The default value for a let variable is undefined."},
 {text:"Which is true of const?",opts:["Function-scoped","Can be declared without a value","Must be initialised and can't be reassigned","Hoisted as undefined"],correct:2,part:"p17",why:"const: block-scoped, reassignment not allowed, must be initialized."}]
},

keyPoints:{
ar:[
 "JS بتضيف interactivity، interpreted (من غير compile)، ومجانية. بتتحط في &lt;script&gt; في head أو body أو ملف .js بـ src (من غير script tags جواه).",
 "Output: innerHTML/innerText، document.write()، window.alert()، console.log(). وتقدر تغيّر محتوى وattributes الـ HTML.",
 "Variables: case sensitive، تبدأ بحرف أو _. var تقدر تعيد تعريفه ومش بيفقد قيمته.",
 "Types: String, Number, BigInt, Boolean, Object, Undefined, Null. typeof بيرجّع اسم النوع. +\"3\" = 3، +true = 1.",
 "x = ++y يزوّد الأول، x = y++ ياخد القديمة. == قيمة بس، === قيمة ونوع. && و || و !. Ternary: c ? a : b.",
 "if / else if / else، switch مع break و default. function + return + نداء name(). onclick=\"display()\".",
 "for (عدد معروف)، while (شرط)، do...while (مرة على الأقل). AJAX = XMLHttpRequest + JS/DOM، readyState 4 + status 200.",
 "Scope: global، function (var)، block (let/const). var بيفضل بعد الـ loop. let/const: block، no redeclare، no hoisting، const لازم initialize ومينفعش reassign، بس محتوى الـ object يتعدّل."],
en:[
 "JS adds interactivity, is interpreted (no compiling) and free. It goes in &lt;script&gt; in head or body, or a .js file via src (no script tags inside).",
 "Output: innerHTML/innerText, document.write(), window.alert(), console.log(). It can change HTML content and attributes.",
 "Variables: case sensitive, start with a letter or _. var can be redeclared and keeps its value.",
 "Types: String, Number, BigInt, Boolean, Object, Undefined, Null. typeof returns the type's name. +\"3\" = 3, +true = 1.",
 "x = ++y increments first; x = y++ takes the old value. == value only; === value and type. &&, || and !. Ternary: c ? a : b.",
 "if / else if / else; switch with break and default. function + return + calling name(). onclick=\"display()\".",
 "for (known count), while (condition), do...while (at least once). AJAX = XMLHttpRequest + JS/DOM; readyState 4 + status 200.",
 "Scope: global, function (var), block (let/const). var survives the loop. let/const: block, no redeclaring, no hoisting; const must be initialised and can't be reassigned, but an object's contents can change."]
},

glossary:[
 ["Interpreted language","بتتنفذ من غير compilation مسبق","Runs without preliminary compilation"],
 ["&lt;script src&gt;","ربط ملف JS خارجي","Linking an external JS file"],
 ["innerHTML / innerText","الكتابة جوه element","Writing into an element"],
 ["document.write()","الكتابة في الصفحة","Writing into the page output"],
 ["console.log()","الكتابة في الـ console","Writing to the console"],
 ["Statement","أمر للـ browser","A command to the browser"],
 ["Variable","بيشيل قيمة أو expression","Holds a value or expression"],
 ["Declaring","إنشاء variable (var / let / const)","Creating a variable (var / let / const)"],
 ["typeof","بيرجّع نوع القيمة","Returns a value's type"],
 ["Undefined / Null","من غير قيمة / غياب object مقصود","No value assigned / deliberate absence of an object"],
 ["Modulus (%)","باقي القسمة","The division remainder"],
 ["Prefix / Postfix (++y / y++)","يزوّد قبل / بعد ما يدّي القيمة","Increments before / after giving the value"],
 ["Coercion","تحويل نوع تلقائي (+\"3\" = 3)","Automatic type conversion (+\"3\" = 3)"],
 ["== / ===","مساواة القيمة / القيمة والنوع","Equal value / equal value and type"],
 ["Ternary operator","condition ? value1 : value2","condition ? value1 : value2"],
 ["switch / break / default","اختيار block / خروج / لو مفيش case طابق","Pick a block / exit / when no case matches"],
 ["Function / return","وحدة كود قابلة للنداء / ترجيع قيمة","A callable unit of code / handing back a value"],
 ["do...while","loop بيتنفذ مرة على الأقل","A loop that runs at least once"],
 ["AJAX","Asynchronous JavaScript And XML","Asynchronous JavaScript And XML"],
 ["XMLHttpRequest","object جاهز في الـ browser يطلب داتا من سيرفر","A built-in browser object requesting server data"],
 ["readyState","حالة الطلب من 0 لـ 4 (4 = جاهز)","Request state 0–4 (4 = ready)"],
 ["Scope","فين الـ variable متاح","Where a variable is accessible"],
 ["Hoisting","استخدام variable قبل تعريفه (var بس، بـ undefined)","Using a variable before its declaration (var only, as undefined)"],
 ["let / const","ES6: block scope؛ const مش بيتعاد تعيينه","ES6: block scope; const can't be reassigned"],
 ["Array","قيم كتير في variable واحد، index من 0","Many values in one variable, indexed from 0"]
],

tables:[
 {title:{ar:"var مقابل let مقابل const",en:"var vs let vs const"},head:{ar:["Feature","var","let","const"],en:["Feature","var","let","const"]},en:[],
  rows:[["Scope","Function","Block","Block"],["Reassignment","Allowed","Allowed","Not allowed"],["Redeclaration","Allowed","Not in same scope","Not allowed"],["Hoisting","Yes (undefined)","No","No"],["Initialization","Optional","Optional","Required"]]},
 {title:{ar:"readyState",en:"readyState"},head:{ar:["Value","Meaning"],en:["Value","Meaning"]},en:[],
  rows:[["0","request not initialized"],["1","server connection established"],["2","request received"],["3","processing request"],["4","request finished and response is ready"]]},
 {title:{ar:"Arithmetic (y = 5)",en:"Arithmetic (y = 5)"},head:{ar:["Example","y","x"],en:["Example","y","x"]},en:[0],
  rows:[["x = ++y","6","6"],["x = y++","6","5"],["x = --y","4","4"],["x = y--","4","5"],["x = y % 2","5","1"]]}
]
};
