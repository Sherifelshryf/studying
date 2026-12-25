/* Web & Network Programming (CSC3101) · Week 7 · Node.js & Express: Your First Server.
   Source: CSC3101_Week07.pdf (25 slides) + Week07_Worksheet.pdf (answers are ours). */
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
/* MINI: a very small Express that runs inside the page, so the slide's routes can be tried without installing anything.
   Checked against real Express 4 with the same requests. */
const MINI=String.raw`
function express(){
  var L=[],app={};
  function add(m,p,hs,use){var keys=[],re=use?null:new RegExp("^"+p.replace(/:(\w+)/g,function(_,k){keys.push(k);return "([^/]+)"})+"/?$");
    hs.forEach(function(h){L.push({m:m,p:p,re:re,keys:keys,h:h,use:use})})}
  ["get","post","put","patch","delete"].forEach(function(m){app[m]=function(p){add(m.toUpperCase(),p,[].slice.call(arguments,1))}});
  app.use=function(p){var a=[].slice.call(arguments);if(typeof p==="string")a.shift();else p="";add("",p,a,true)};
  app.listen=function(port,cb){app.port=port;if(cb)setTimeout(cb,0)};
  app.run=function(method,url,body,done){
    var q=url.split("?"),req={method:method,url:url,path:q[0],query:{},params:{},raw:body},i=0,over=false,code=200;
    (q[1]||"").split("&").filter(Boolean).forEach(function(x){var y=x.split("=");req.query[decodeURIComponent(y[0])]=decodeURIComponent(y[1]||"")});
    function fin(type,b){if(over)return;over=true;done({status:code,type:type,body:b})}
    var res={status:function(c){code=c;return res},json:function(o){fin("application/json",JSON.stringify(o))},
      send:function(t){typeof t==="object"&&t?res.json(t):fin("text/html",String(t))},end:function(){fin("","")}};
    function next(err){
      while(i<L.length){var l=L[i++],bad=l.h.length===4;
        if(!!err!==bad)continue;
        if(l.use){if(l.p&&req.path!==l.p&&req.path.indexOf(l.p+"/")!==0)continue}
        else{if(l.m!==method)continue;var k=l.re.exec(req.path);if(!k)continue;req.params={};l.keys.forEach(function(n,j){req.params[n]=decodeURIComponent(k[j+1])})}
        try{bad?l.h(err,req,res,next):l.h(req,res,next)}catch(e){next(e)}
        return}
      if(err){code=err.status||500;fin("text/html",err.name+": "+err.message)}
      else{code=404;fin("text/html","Cannot "+method+" "+req.path)}
    }
    next();
    setTimeout(function(){if(!over){over=true;done(null)}},900)};
  express.app=app;return app}
express.json=function(){return function(req,res,next){if(!req.raw){req.body={};return next()}try{req.body=JSON.parse(req.raw)}catch(e){e.status=400;return next(e)}next()}};
express.files={"/":"index.html","/index.html":"index.html","/styles.css":"styles.css","/script.js":"script.js"};
express.static=function(dir){return function(req,res,next){var f=req.method==="GET"&&express.files[req.path];f?res.send("[file "+dir+"/"+f+"]"):next()}};
function require(n){if(n==="express")return express;throw new Error("Cannot find module '"+n+"'")}
`;
const RX_HEAD=`<body style="font:14px/1.5 ui-monospace,Consolas,monospace;margin:8px;color:#111;background:#fff"><style>button,select,input{font:13px ui-monospace,Consolas,monospace;margin:2px;padding:5px 7px}`+
 `#log div{white-space:pre-wrap;word-break:break-word;border-top:1px solid #eee;padding:3px 0}#own{border-top:1px solid #ddd;margin-top:5px;padding-top:4px}</style>`+
 `<div id="bar"></div><div id="own"><select id="m"><option>GET<option>POST<option>PUT<option>PATCH<option>DELETE</select><input id="u" size="16" value="/"><input id="b" size="22" placeholder='body: {"title":"x"}'><button id="s">Send</button></div><div id="log"></div>`+
 `<script>function add(t,c){var l=document.getElementById("log"),d=document.createElement("div");d.textContent=t;if(c)d.style.color=c;l.insertBefore(d,l.firstChild)}`+
 `function sh(v){return v instanceof Error?v.name+": "+v.message:typeof v==="object"&&v?JSON.stringify(v):String(v)}`+
 `console.log=function(){add("[terminal] "+[].map.call(arguments,sh).join(" "),"#777")};console.error=function(){add("[terminal] "+[].map.call(arguments,sh).join(" ").split("\\n")[0],"#a00")};`+
 `window.onerror=function(m){add(m,"#c00000");return true};<\/script><script>`+MINI+`<\/script>`;
const RX_TAIL=`<script>function go(m,u,b){express.app.run(m,u,b,function(r){var h=m+" "+u+(b?"  "+b:"")+"\\n→ ";if(!r)add(h+"no response… the request hangs","#c00000");else add(h+r.status+(r.body?"  "+r.body:"  (empty body)"),r.status<400?"#0a6a35":"#b00000")})}`+
 `window.__R.forEach(function(r){var b=document.createElement("button");b.textContent=r[0]+" "+r[1]+(r[2]?" "+r[2]:"");b.onclick=function(){go(r[0],r[1],r[2])};document.getElementById("bar").appendChild(b)});`+
 `document.getElementById("s").onclick=function(){go(document.getElementById("m").value,document.getElementById("u").value,document.getElementById("b").value)}<\/script></body>`;
/* RX(code, requests, height, caption): shows the code and a small client that sends requests to it */
const RX=(code,reqs,h,cap)=>{if(globalThis.__DEMOS)globalThis.__DEMOS.push({code,reqs});return PC(code)+`<figure class="fig"><iframe title="try the server" sandbox="allow-scripts" loading="lazy" srcdoc="${escH(RX_HEAD+"<script>window.__R="+JSON.stringify(reqs).replace(/\[\[/g,"[ [").replace(/\]\]/g,"] ]")+"<\/script><script>{"+code+"\n}<\/script>"+RX_TAIL).replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe><figcaption>${cap}</figcaption></figure>`};
const ARW=`<path d="M0 0 8 4 0 8z" fill="currentColor"/>`;
const bx=(x,y,w,t,s,c="var(--accent-soft)")=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="7" fill="${c}" stroke="currentColor"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">${t}</text><text x="${x+w/2}" y="${y+36}" text-anchor="middle" font-size="10.5" fill="currentColor">${s}</text>`;
const ar=(x1,y1,x2,y2,t="")=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.6" marker-end="url(#w7a)"/>${t?`<text x="${(x1+x2)/2}" y="${y1-6}" text-anchor="middle" font-size="10.5" fill="currentColor">${t}</text>`:""}`;
const SV=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" width="${w}" style="max-width:100%;height:auto" direction="ltr"><defs><marker id="w7a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">${ARW}</marker></defs>${b}</svg>`;
const S_LAY=SV(600,100,bx(5,30,150,"Browser","HTML · CSS · JavaScript")+bx(225,30,160,"Server","Node.js + Express")+bx(455,30,140,"Database","MongoDB (Week 9)")+ar(155,42,225,42,"request")+ar(225,66,157,66)+`<text x="190" y="82" text-anchor="middle" font-size="10.5" fill="currentColor">response</text>`+ar(385,53,455,53));
const S_V8=SV(520,60,bx(5,7,130,"JS Code","server.js")+bx(195,7,140,"V8 engine","outside the browser")+bx(395,7,120,"Machine Code","runs")+ar(135,30,195,30)+ar(335,30,395,30));

const C_OS=`const os = require("os");

console.log(os.platform());
console.log(os.totalmem());`;
const C_MATH=`// math.js
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }
module.exports = { add, multiply };

// app.js
const { add, multiply } = require("./math");
console.log(add(2, 3));        // 5
console.log(multiply(4, 5));   // 20`;
const C_FS=`const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data", "notes.txt");

fs.readFile(file, "utf8", (err, text) => {
  if (err) {
    console.error("Could not read:", err.message);
    return;
  }
  console.log(text);
});`;
const C_PKG=`{
  "name": "week07-api",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.19.2"
  }
}`;
const C_SCR=`{
  "name": "week07-api",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": { "express": "^4.19.2" },
  "devDependencies": { "nodemon": "^3.1.0" }
}

$ npm install --save-dev nodemon
$ npm run dev`;
const C_HTTP=`const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from a raw Node server!");
});

server.listen(3000, () => console.log("Server on port 3000"));`;
const C_EXP=`const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => console.log("Server on port 3000"));`;
const C_ANA=`// 1. Import and create
const express = require("express");
const app = express();
const PORT = 3000;
// 2. Middleware
app.use(express.json());
// 3. Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
// 4. Start listening
app.listen(PORT, () => console.log(\`http://localhost:\${PORT}\`));`;
const C_ROUTE=`const express = require("express");
const app = express();

app.get("/todos", (req, res) => { res.send("list all"); });
app.post("/todos", (req, res) => { res.send("create one"); });
app.get("/todos/:id", (req, res) => { res.send("get one: " + req.params.id); });
app.delete("/todos/:id", (req, res) => { res.send("delete one: " + req.params.id); });

app.listen(3000);`;
const C_REQ=`const express = require("express");
const app = express();
app.use(express.json());

app.get("/products/:id", (req, res) => {
  res.json({
    method: req.method,
    path: req.path,
    id: req.params.id,
    sort: req.query.sort
  });
});
app.post("/todos", (req, res) => {
  res.status(201).json({ got: req.body.title });
});

app.listen(3000);`;
const C_STAT=`const express = require("express");
const app = express();

app.use(express.static("public"));
app.get("/api/products", (req, res) => res.json([{ id: 1, name: "Pen" }]));

app.listen(3000);`;
const C_TREE=`week07-lab/
  server.js
  public/
    index.html
    styles.css
    script.js

GET /            -> public/index.html
GET /styles.css  -> public/styles.css`;
const C_W4=`const express = require("express");
const app = express();

app.use(express.json());                       // (1) JSON bodies
app.use(express.static("public"));             // (2) the files in public

app.get("/api/health", (req, res) => {         // (3)
  res.json({ status: "ok" });
});
app.get("/api/products/:id", (req, res) => {   // (4)
  res.json({ id: req.params.id });
});

app.listen(3000);                              // (5)`;

PT(["الـ Front End والـ Back End",
"الـ [[front end]] بيشتغل في متصفح المستخدم. الـ [[back end]] بيشتغل على سيرفر انت متحكم فيه. وبينهم [[HTTP]] بس.",
FG(S_LAY,"التلات طبقات اللي في السلايد")+`<ul><li>المتصفح: [[HTML, CSS, JavaScript]] بيرسموا الصفحة ويردوا على الضغطات.</li><li>السيرفر: بيستقبل [[HTTP requests]]، بيطبق القواعد، بيكلم الـ [[database]]، وبيرد.</li><li>أي حاجة سرية أو لازم تكون موثوقة ([[prices, passwords, permissions]]) قرارها في الـ [[back end]].</li></ul><h3>شغل الـ [[back end]]</h3>`+TB(["الشغلانة","معناها"],[["[[Routing]]","مين الكود اللي يرد على [[GET /products]] ومين على [[POST /orders]]"],["[[Validation]]","متثقش في المتصفح: افحص كل [[input]] تاني"],["[[Business logic]]","احسب الإجمالي، وقرر كل مستخدم مسموحله إيه"],["[[Persistence]]","احفظ في [[database]] عشان البيانات تعيش بعد الـ [[restart]]"],["[[Security]]","[[hash]] للباسوردات، حماية الـ [[private routes]]، والأسرار بره المتصفح"]]),
"مطعم: الصالة والمنيو ([[front end]])، المطبخ ([[back end]])، والمخزن ([[database]]). الزبون بيطلب بورقة ([[HTTP]]) ومابيدخلش المطبخ.",
"\"الـ [[front end]] عمل [[validation]] فخلاص\". أي حد يقدر يبعت [[request]] بإيده من غير صفحتك. لازم تتأكد تاني على السيرفر.",
"نفس الـ [[fetch()]] والـ [[JSON]] بتوع [[Week 6]]، بس دلوقتي بنكتب الناحية التانية.",
"فين لازم يتحسب إجمالي الأوردر النهائي؟",["في الـ CSS","في الـ front end بس","في الـ back end","في الـ URL"],"السعر لازم يكون موثوق، والمستخدم يقدر يغير أي حاجة في المتصفح."],
["Front end vs back end",
"The front end runs in the user's browser. The back end runs on a server you control. The two talk only through HTTP.",
FG(S_LAY,"The three layers drawn on the slide")+`<ul><li>Browser: HTML, CSS and JavaScript draw the page and react to clicks.</li><li>Server: receives HTTP requests, applies rules, talks to the database, and responds.</li><li>Anything secret or that must be trusted (prices, passwords, permissions) is decided on the back end.</li></ul><h3>What a back end does</h3>`+TB(["Job","Meaning"],[["Routing","Which code handles GET /products and which handles POST /orders"],["Validation","Never trust the browser: check every input again"],["Business logic","Calculate totals and decide what each user may do"],["Persistence","Save to a database so data survives restarts"],["Security","Hash passwords, protect private routes, keep secrets out of the browser"]]),
"A restaurant: the hall and menu (front end), the kitchen (back end), the store room (database). The customer orders on a slip (HTTP) and never enters the kitchen.",
"\"The front end validated it, so we are fine.\" Anyone can send a request by hand without your page. Check again on the server.",
"The same fetch() and JSON from Week 6, but now we write the other side.",
"Where must an order's final total be calculated?",["In the CSS","In the front end only","In the back end","In the URL"],"The price must be trusted, and a user can change anything in the browser."],2);

PT(["إيه هو Node.js؟",
"[[Node.js]] هو [[runtime environment]] مفتوح المصدر وبيشتغل على كل الأنظمة، بيشغل [[JavaScript]] بره المتصفح.",
FG(S_V8,"كودك بيدخل محرك V8 ويطلع machine code")+`<ul><li>الـ [[runtime]]: البيئة اللي بتفسر وتشغل لغة برمجة. [[Node]] بيستخدم نفس محرك [[V8]] بتاع [[Google Chrome]].</li><li>بيدي [[JavaScript]] حاجات المتصفح مانعها عن قصد: [[file system, networking, operating-system processes]].</li><li>لغة واحدة للـ [[full stack]]: كل اللي اتعلمته في [[Weeks 5-6]] بيتنقل زي ما هو.</li><li>الـ [[I/O]] بتاعه [[non-blocking, event-driven]]، فمناسب لطلبات كتير في نفس الوقت، يعني [[web APIs]].</li></ul>`,
"[[non-blocking]]: جرسون واحد بياخد طلب ترابيزة 1، يسلمه للمطبخ، ويروح لترابيزة 2 من غير ما يقف مستني الأكل.",
"\"[[Node]] لغة برمجة جديدة\" أو \"[[framework]]\". غلط: اللغة [[JavaScript]]، و [[Node]] [[runtime]]، و [[Express]] هو الـ [[framework]].",
"[[V8]] هو اللي كان بيشغل كود [[Week 5]] جوه [[Chrome]].",
"ليه المتصفح مانع JavaScript من قراية ملفات جهازك و Node لأ؟",["عشان Node أسرع","عشان كود المتصفح جاي من مواقع مش موثوقة، وكود Node انت اللي مشغله","عشان المتصفح مفيهوش V8","عشان الملفات بصيغة مختلفة"],"المنع للأمان. لو أي موقع يقدر يقرا ملفاتك تبقى كارثة."],
["What is Node.js?",
"Node.js is an open-source, cross-platform runtime environment for executing JavaScript outside of a browser.",
FG(S_V8,"Your code enters V8 and comes out as machine code")+`<ul><li>Runtime: the environment that interprets and runs a programming language. Node uses the same V8 engine that powers Google Chrome.</li><li>It gives JavaScript things browsers deliberately restrict: the file system, networking, operating-system processes.</li><li>One language for the full stack: everything from Weeks 5-6 transfers directly.</li><li>Its non-blocking, event-driven I/O suits many simultaneous requests, so it fits web APIs.</li></ul>`,
"Non-blocking: one waiter takes table 1's order, hands it to the kitchen, and goes to table 2 instead of standing and waiting for the food.",
"\"Node is a new language\" or \"a framework\". No: the language is JavaScript, Node is a runtime, and Express is the framework.",
"V8 is what ran your Week 5 code inside Chrome.",
"Why does the browser stop JavaScript from reading your files while Node does not?",["Because Node is faster","Browser code comes from untrusted sites; Node code is run by you","Because the browser has no V8","Because the files use another format"],"The restriction is for safety. If any site could read your files, it would be a disaster."],1);

PT(["تثبيت Node وتشغيل ملف",
"نزل نسخة [[LTS]] من [[nodejs.org]]، اتأكد بـ "+IC("node -v")+"، وشغل الملف بـ "+IC("node server.js")+".",
PC(`$ node -v
v20.15.0
$ npm -v
10.7.0
$ pwd
/Users/ada/csc3101/week07-lab
$ node server.js
Hello from Node!`)+`<ul><li>الـ [[npm]] بينزل مع [[Node]] لوحده. [[LTS = Long-Term Support]].</li><li>لو الأمر [[not found]]: اقفل وافتح [[VS Code]] (أو الجهاز) عشان الـ [[PATH]] يتحدث.</li><li>دايماً شغل الأوامر من جوه فولدر المشروع: اتأكد بـ [[pwd]] في [[macOS/Linux]] أو [[cd]] في [[Windows]].</li><li>الـ [[console.log()]] بيطبع في الـ [[terminal]] مش في [[DevTools]].</li></ul>`,
"زي ما تشغل برنامج من سطر الأوامر: مفيش [[HTML]] ومفيش [[tab]].",
"تفتح [[server.js]] في المتصفح وتستنى يشتغل. الملف ده بيتشغل بـ [[node]] من الـ [[terminal]].",
"الـ [[integrated terminal]] بتاع [[Week 1]].",
"كتبت node server.js وطلع Cannot find module. أول حاجة تتأكد منها:",["إن Chrome محدث","إن فيه HTML","إن الـ CSS سليم","إنك جوه فولدر المشروع"],"[[Node]] بيدور على الملف في الفولدر اللي انت واقف فيه."],
["Installing Node and running a file",
"Download the LTS version from nodejs.org, verify with node -v, and run a file with node server.js.",
PC(`$ node -v
v20.15.0
$ npm -v
10.7.0
$ pwd
/Users/ada/csc3101/week07-lab
$ node server.js
Hello from Node!`)+`<ul><li>npm comes with Node automatically. LTS = Long-Term Support.</li><li>If the command is not found, restart VS Code (or the computer) so the PATH updates.</li><li>Always run commands from inside the project folder: check with pwd (macOS/Linux) or cd (Windows).</li><li>console.log() prints to the terminal, not to DevTools.</li></ul>`,
"Like running any program from the command line: no HTML and no tab.",
"Opening server.js in the browser and expecting it to run. It is run with node from the terminal.",
"The integrated terminal from Week 1.",
"node server.js says Cannot find module. What do you check first?",["That Chrome is updated","That there is an HTML file","That the CSS is valid","That you are inside the project folder"],"Node looks for the file in the folder you are standing in."],3);

PT(["مقارنة: JavaScript في المتصفح وفي Node",
"نفس اللغة، بس الأدوات اللي حواليها مختلفة: المتصفح عنده [[DOM]]، و [[Node]] عنده ملفات وسيرفر.",
TB(["الميزة","في المتصفح","في Node.js"],[["[[Global object]]",IC("window"),IC("global")],["[[Page access]]","[[document and the DOM]]","مفيش [[DOM]] خالص"],["[[Files on disk]]","ممنوع للأمان","[[fs]] يقرا ويكتب"],["[[console.log]]","[[DevTools Console]]","الـ [[terminal]]"],["[[Loading code]]",IC("<script>"),IC("require()")+" / "+IC("import")],["[[Started by]]","فتح صفحة",IC("node file.js")],["[[Typical job]]","يرسم الـ [[UI]] ويرد على الضغطات","يرد على [[HTTP requests]]"]])+`<h3>تشتغل فين؟</h3><div class="drill" data-drill="where"></div>`,
"نفس السواق ([[JavaScript]])، مرة على عربية ملاكي ومرة على نقل. السواقة واحدة، بس اللي تقدر تشيله مختلف.",
"تكتب "+IC("document.querySelector()")+" في [[server.js]]. هيطلع [[ReferenceError: document is not defined]].",
"الـ [[DOM]] بتاع [[Week 5]] ملك المتصفح، مش ملك اللغة.",
"أنهي سطر هيشتغل في الاتنين؟",["document.title","require(\"fs\")","[1, 2, 3].map(n => n * 2)","window.alert(\"Hi\")"],"[[Arrays]] جزء من اللغة نفسها. الباقي من البيئة."],
["Browser JavaScript vs Node.js",
"The same language with different tools around it: the browser has the DOM, Node has files and servers.",
TB(["Feature","In the browser","In Node.js"],[["Global object",IC("window"),IC("global")],["Page access","document and the DOM","No DOM at all"],["Files on disk","Blocked for safety","fs can read and write"],["console.log output","DevTools Console","The terminal"],["Loading code",IC("<script>")+" tags",IC("require()")+" / "+IC("import")],["Started by","Opening a page",IC("node file.js")],["Typical job","Draw the UI, react to clicks","Answer HTTP requests"]])+`<h3>Where does it work?</h3><div class="drill" data-drill="where"></div>`,
"The same driver (JavaScript), once in a car and once in a lorry. The driving is the same; what you can carry is not.",
"Writing document.querySelector() in server.js. You get ReferenceError: document is not defined.",
"The DOM from Week 5 belongs to the browser, not to the language.",
"Which line works in both?",["document.title","require(\"fs\")","[1, 2, 3].map(n => n * 2)","window.alert(\"Hi\")"],"Arrays are part of the language. The rest belong to an environment."],2);

PT(["الـ Modules الجاهزة",
"الـ [[module]] بلوك كود [[reusable, self-contained]] تقدر تستورده في ملف تاني.",
PC(C_OS)+TB(["[[Built-in module]]","شغلته"],[["[[http]]","سيرفر خام"],["[[fs]]","الملفات"],["[[path]]","مسارات الملفات"],["[[os]]","معلومات عن الجهاز"]])+`<ul><li>الـ [[built-in]] جاي مع [[Node]]: مفيش [[install]].</li><li>هتشوف كمان [[import]] الأحدث. الاتنين موجودين، و [[require()]] لسه منتشر جداً في مشاريع [[Express]].</li></ul>`,
"شنطة عدة: بتطلع المفك وقت ما تحتاجه بدل ما تصنعه.",
"تعمل "+IC("npm install fs")+". مش محتاج، ده جوه [[Node]].",
"بدل كذا [[script tag]] في [[HTML]]، كل ملف بيستورد اللي محتاجه.",
"أنهي سطر محتاج npm install قبله؟",["require(\"express\")","require(\"fs\")","require(\"path\")","require(\"http\")"],"الباقي [[built-in]]."],
["Built-in modules",
"A module is a reusable, self-contained block of code that you can import and use in another file.",
PC(C_OS)+TB(["Built-in module","Job"],[["http","raw servers"],["fs","file system access"],["path","working with file paths"],["os","information about the machine"]])+`<ul><li>Built-in modules ship with Node: no installation.</li><li>You may also meet the newer import syntax. Both exist, and require() remains extremely common in Express projects.</li></ul>`,
"A tool bag: you take the screwdriver out when needed instead of making one.",
"Running npm install fs. It is not needed; fs is inside Node.",
"Instead of many script tags in HTML, each file imports what it needs.",
"Which line needs an npm install first?",["require(\"express\")","require(\"fs\")","require(\"path\")","require(\"http\")"],"The rest are built in."],0);

PT(["اعمل الـ Module بتاعك",
"اللي تحطه في [[module.exports]] هو اللي الملف التاني بيستلمه من [[require()]].",
PC(C_MATH)+`<ul><li>"[[./]]" معناها ملف محلي: `+IC('require("./math")')+` بيحمل ملفك، و `+IC('require("express")')+` بيحمل [[package]].</li><li>ملف لكل شغلانة: [[routes, data, helpers]] في ملفات منفصلة.</li></ul>`,
"[[module.exports]] زي شباك المحل: اللي مش معروض فيه الزبون مايشوفوش، حتى لو موجود جوه.",
"تنسى [[module.exports]]، أو تكتب "+IC('require("math")')+" من غير [[./]]. ساعتها [[Node]] هيدور في [[node_modules]] ويطلع [[Cannot find module]].",
"الـ [[destructuring]] بالأقواس اللي حوالين [[add, multiply]] بياخد خاصيتين من [[object]].",
"math.js فيه الدالة subtract بس مش في module.exports. في app.js:",["شغالة عادي","بتشتغل مرة واحدة","بتتحمل من npm","undefined، والنداء عليها يطلع error"],"كل حاجة جوه الملف [[private]] إلا اللي اتصدر."],
["Creating your own module",
"Whatever you assign to module.exports is what other files receive from require().",
PC(C_MATH)+`<ul><li>./ means a local file: ${IC('require("./math")')} loads your file, ${IC('require("express")')} loads a package.</li><li>One job per file: routes, data and helpers in separate files keep a growing server readable.</li></ul>`,
"module.exports is like a shop window: what is not in it, the customer does not see, even if it is inside.",
"Forgetting module.exports, or writing require(\"math\") without ./. Node then looks in node_modules and says Cannot find module.",
"The braces around add, multiply are destructuring: they take two properties from an object.",
"math.js has a function subtract that is not in module.exports. In app.js it is:",["Working normally","Working once","Downloaded from npm","undefined, and calling it is an error"],"Everything in the file is private except what is exported."],3);

PT(["قراية ملف بـ fs و path",
"[[path.join]] بيبني المسار صح على أي نظام، والـ [[callback]] بيستلم [[(err, result)]]: الـ [[error]] الأول.",
PC(C_FS)+`<ul><li>[[__dirname]]: فولدر الملف الحالي، مش الفولدر اللي شغلت منه [[node]].</li><li>[[path.join()]]: مسار سليم على [[Windows]] و [[macOS]].</li><li>دايماً افحص [[err]] قبل ما تستخدم النتيجة، واعمل [[return]].</li></ul>`,
"طرد وصلك وعليه ورقة \"فيه كسر؟\". اقرا الورقة قبل ما تفتح وتستخدم.",
"تنسى [[return]] جوه الـ [[if]]. الكود هيكمل ويطبع [[undefined]] بعد رسالة الخطأ.",
"[[readFile]] [[asynchronous]] زي [[fetch()]]: النتيجة بتيجي بعدين جوه الـ [[callback]].",
"شغلت node src/app.js من فولدر المشروع. الـ __dirname جوه app.js هو:",["فولدر المشروع","فولدر src","node_modules","فولدر المستخدم"],"فولدر الملف نفسه، بغض النظر شغلته منين."],
["Reading files with fs and path",
"path.join builds a correct path on any system, and the callback receives (err, result): the error first.",
PC(C_FS)+`<ul><li>__dirname: the folder of the current file, not the folder you ran node from.</li><li>path.join(): correct paths on Windows and macOS alike.</li><li>Always check err before using the result, and return.</li></ul>`,
"A parcel arrives with a note \"damaged?\". Read the note before you open and use it.",
"Forgetting return inside the if. The code continues and prints undefined after the error message.",
"readFile is asynchronous like fetch(): the result comes later, inside the callback.",
"You run node src/app.js from the project folder. Inside app.js, __dirname is:",["The project folder","The src folder","node_modules","The user's home folder"],"The folder of the file itself, wherever you ran it from."],1);

PT(["مدير الحزم npm",
"[[npm]] بينزل ويدير وينشر [[packages]]. من غير [[-g]] بينزل في المشروع، ومعاها بينزل للجهاز كله.",
PC(`npm install express
# local, saved in this project (node_modules)

npm install -g nodemon
# global, available everywhere`)+TB(["","[[Local]]","[[Global (-g)]]"],[["بينزل فين","فولدر [[node_modules]]","الجهاز كله"],["مين يستخدمه","المشروع ده","أي مشروع"],["مثال","[[express]]","[[nodemon]]"]])+`<p>[[Express]] هو أول [[dependency]] حقيقي في الكورس.</p>`,
"[[Local]]: كتاب في شنطة المادة. [[Global]]: قاموس على رف البيت لكل المواد.",
"تنزل [[express]] بـ [[-g]] وتستنى المشروع يلاقيه. اللي المشروع محتاجه ينزل [[local]] ويتسجل في [[package.json]].",
"الـ [[built-in modules]] مش محتاجة [[npm]] أصلاً.",
"npm install express بيحط الملفات فين؟",["في node_modules جوه المشروع","في public","جوه server.js","في مجلد Node للجهاز كله"],"[[local]] هو الافتراضي."],
["npm: the Node Package Manager",
"npm installs, manages and publishes packages. Without -g it installs into the project; with -g, for the whole machine.",
PC(`npm install express
# local, saved in this project (node_modules)

npm install -g nodemon
# global, available everywhere`)+TB(["","Local","Global (-g)"],[["Where","the node_modules folder","the whole machine"],["Used by","this project","any project"],["Example","express","nodemon"]])+`<p>Express is the first real dependency in the course.</p>`,
"Local: a book in the bag of one course. Global: a dictionary on the shelf at home for every course.",
"Installing express with -g and expecting the project to find it. What the project needs is installed locally and recorded in package.json.",
"Built-in modules do not need npm at all.",
"Where does npm install express put the files?",["In node_modules inside the project","In public","Inside server.js","In a machine-wide Node folder"],"Local is the default."],0);

PT(["ملف package.json",
"[[package.json]] هو [[manifest]] المشروع: الاسم، الإصدار، والـ [[dependencies]]. وبيه أي حد يعمل [[npm install]] ويشتغل.",
PC(C_PKG)+`<ul><li>بيتعمل بـ [[npm init]] (أو `+IC("npm init -y")+` بالإعدادات الافتراضية).</li><li>كل [[package]] تنزله بيتسجل لوحده تحت [[dependencies]].</li><li>زميلك ياخد المشروع ويكتب [[npm install]] مرة واحدة وينزل كل المطلوب.</li><li>لو مسحت [[node_modules]] المشروع مش هيشتغل، بس تقدر ترجعه كله من [[package.json]] بـ [[npm install]].</li></ul><p>(إضافي) الإصدارات بالحرف بتتسجل في [[package-lock.json]] اللي بيتعمل لوحده.</p>`,
"[[package.json]] = قايمة المشتريات. [[node_modules]] = الأكياس. ضاعت الأكياس؟ القايمة معاك.",
"ترفع [[node_modules]] على [[GitHub]] أو تبعته لزميلك. ابعت [[package.json]] بس.",
"زي قايمة الـ [[links]] في [[head]]: الصفحة بتقول محتاجة إيه.",
"مسحت package.json وفضل node_modules. إيه اللي ضاع؟",["ولا حاجة","ملفات express نفسها","سجل الـ dependencies والـ scripts، فزميلك مش هيعرف ينزل إيه","محرك V8"],"الملفات نفسها لسه موجودة، بس الوصفة ضاعت."],
["package.json: the project's manifest",
"package.json is the manifest: name, version and dependencies. It lets anyone run npm install and start working.",
PC(C_PKG)+`<ul><li>Created by npm init (or ${IC("npm init -y")} with the defaults).</li><li>Every package you install is recorded automatically under dependencies.</li><li>A teammate runs npm install once and gets the same set of packages.</li><li>If you delete node_modules the project will not run, but you can recreate it entirely from package.json with a fresh npm install.</li></ul><p>(Extra) The exact versions are kept in package-lock.json, which npm writes by itself.</p>`,
"package.json is the shopping list, node_modules the bags. Lost the bags? You still have the list.",
"Uploading node_modules to GitHub or sending it to a teammate. Send package.json only.",
"Like the links in the head of a page: it says what the page needs.",
"You deleted package.json but node_modules is still there. What was lost?",["Nothing","Express's own files","The record of dependencies and scripts, so a teammate cannot know what to install","The V8 engine"],"The files are still there, but the recipe is gone."],2);

PT(["الـ npm Scripts و nodemon",
"[[npm run dev]] بيشغل الأمر اللي اسمه [[dev]] في [[scripts]]. و [[nodemon]] بيعيد تشغيل السيرفر كل ما تحفظ.",
PC(C_SCR)+TB(["","معناها"],[["[[npm run dev]]","بيشغل "+IC("nodemon server.js")+": نفس الأمر لكل الفريق"],["[[nodemon]]","بيعيد التشغيل مع كل [[save]]: مفيش [[Ctrl+C, node, Enter]]"],["[[dependencies]]","محتاجها السيرفر الحقيقي: [[express]]"],["[[devDependencies]]","أدوات وقت التطوير بس: [[nodemon]]"]]),
"[[devDependencies]] زي السقالة: محتاجها وانت بتبني، مش جزء من العمارة.",
"تعدل [[server.js]] وتعمل [[refresh]] والنتيجة قديمة. [[node]] لوحده محتاج تقفله وتشغله تاني، [[nodemon]] بيعملها عنك.",
"الـ [[scripts]] موجودة في نفس [[package.json]] بتاع الجزء اللي فات.",
"حفظت تعديل والسيرفر شغال بـ npm start. إيه اللي هيحصل؟",["السيرفر هيعيد تشغيل نفسه","هيتنزل package جديد","هيقفل بـ error","هيفضل شغال بالكود القديم لحد ما توقفه وتشغله"],"[[start]] بيستخدم [[node]] مش [[nodemon]]."],
["npm scripts and nodemon",
"npm run dev runs the command named dev in scripts, and nodemon restarts the server every time you save.",
PC(C_SCR)+TB(["","Meaning"],[["npm run dev","Runs "+IC("nodemon server.js")+": the same command for every teammate"],["nodemon","Restarts on every save: no more Ctrl+C, node, Enter"],["dependencies","Needed by the real server: express"],["devDependencies","Tools needed only while developing: nodemon"]]),
"devDependencies are like scaffolding: needed while building, not part of the building.",
"Editing server.js, refreshing, and seeing the old result. Plain node must be stopped and started again; nodemon does it for you.",
"The scripts live in the same package.json as the previous part.",
"You save a change while the server runs with npm start. What happens?",["The server restarts itself","A new package is installed","It stops with an error","It keeps running the old code until you stop and start it"],"start uses node, not nodemon."],3);

PT(["سيرفر خام بـ http",
"[[http.createServer()]] بياخد دالة بتشتغل مع كل [[request]]، وكل حاجة فيها يدوي.",
PC(C_HTTP)+`<ul><li>من غير أي [[package]].</li><li>[[res.writeHead]] بيكتب الـ [[status]] والـ [[headers]]، و [[res.end]] بيبعت الرد ويقفل.</li><li>الـ [[routing]] والـ [[headers]] وتنسيق الرد كلهم عليك. عشان كده [[Express]] موجود.</li></ul>`,
"تعمل بيتزا من الدقيق، مقابل عجينة جاهزة.",
"تنسى [[res.end()]]. المتصفح هيفضل يحمل للأبد.",
"نفس الـ [[status line]] والـ [[headers]] بتوع [[Week 6]]، بس انت اللي بتكتبهم.",
"في السيرفر الخام، GET /about بيرجع إيه؟",["404 تلقائي","نفس الرسالة، لأن الدالة بتشتغل لأي request","ملف about.html","error في الـ terminal"],"مفيش [[routing]] إلا لو كتبت [[if]] على [[req.url]] بنفسك."],
["A raw server with http",
"http.createServer() takes a function that runs for every incoming request, and everything is manual.",
PC(C_HTTP)+`<ul><li>No packages needed.</li><li>res.writeHead writes the status and headers; res.end sends the response and closes it.</li><li>Routing, headers and response formatting are all your job. That is why Express exists.</li></ul>`,
"Making pizza from flour, compared with ready dough.",
"Forgetting res.end(). The browser keeps loading forever.",
"The same status line and headers as Week 6, but now you write them.",
"In this raw server, what does GET /about return?",["An automatic 404","The same message, because the function runs for any request","The file about.html","An error in the terminal"],"There is no routing unless you write if statements on req.url yourself."],1);

PT(["أول سيرفر Express وترتيبه",
"[[Express]] أشهر [[framework]] لـ [[Node]]: [[routing]] وردود من غير شغل يدوي. وأي تطبيق أربع أجزاء بنفس الترتيب.",
PC(C_EXP)+`<p>هو [[unopinionated and minimal]]: بيديك الأساسيات وانت تضيف اللي محتاجه.</p><h3>التشريح</h3><ol><li>[[Import and create]]</li><li>[[Middleware]]</li><li>[[Routes]]</li><li>[[Start listening]]</li></ol>`+RX(C_ANA,[["GET","/api/health"],["GET","/api/other"]],230,"اضغط على طلب وشوف رد السيرفر (نسخة صغيرة من Express شغالة جوه الصفحة)")+`<ul><li>الترتيب مهم: [[Express]] بيقرا من فوق لتحت. الـ [[middleware]] قبل الـ [[routes]]، و [[listen]] في الآخر.</li><li>[[localhost:3000]]: جهازك انت، [[port]] 3000. محدش غيرك يوصله وانت بتطور.</li><li>[[Ctrl + C]] بيوقف السيرفر.</li></ul>`,
"زي يوم في محل: افتح، ظبط الكاشير، رتب الأقسام، وبعدين اقلب اليافطة \"مفتوح\" ([[listen]]).",
"تحط "+IC("express.json()")+" بعد الـ [[routes]]. الـ [[route]] هيشتغل قبلها و [[req.body]] يبقى [[undefined]].",
"نفس السيرفر الخام اللي فات بس بربع الكود.",
"طلبت /api/other ومفيش route ليه. Express بيرد:",["200 فاضي","500","404","مابيردش خالص"],"مفيش حاجة طابقت، فـ [[Express]] بيبعت [[Cannot GET /api/other]] بـ [[404]]."],
["Your first Express server and its order",
"Express is the most widely used Node web framework: routing and responses without the manual work. Every app has four parts in the same order.",
PC(C_EXP)+`<p>It is "unopinionated and minimal": it gives the essentials and you add what the project needs.</p><h3>Anatomy</h3><ol><li>Import and create</li><li>Middleware</li><li>Routes</li><li>Start listening</li></ol>`+RX(C_ANA,[["GET","/api/health"],["GET","/api/other"]],230,"Press a request to see the server's answer (a small Express running inside this page)")+`<ul><li>Order matters: Express reads top to bottom. Middleware before routes, listen last.</li><li>localhost:3000 is your own computer, port 3000. Only you can reach it while developing.</li><li>Ctrl + C stops the server.</li></ul>`,
"Like a day in a shop: open up, set up the till, arrange the sections, then turn the sign to \"open\" (listen).",
"Putting express.json() after the routes. The route runs before it and req.body is undefined.",
"The previous raw server with a quarter of the code.",
"You request /api/other and there is no route for it. Express answers:",["An empty 200","500","404","Nothing at all"],"Nothing matched, so Express sends Cannot GET /api/other with 404."],2);

PT(["الـ Routing: method + path = handler",
"[[Express]] بيجرب الـ [[routes]] بالترتيب، وأول واحد [[method]] و [[path]] بتوعه يطابقوا هو اللي بيشتغل.",
RX(C_ROUTE,[["GET","/todos/7"],["GET","/todos"],["POST","/todos"],["DELETE","/todos/7"],["PUT","/todos/7"]],250,"السلايد بيتتبع GET /todos/7: أول اتنين لأ، التالت MATCH، والباقي بيتساب")+`<ul><li>كل [[handler]] بياخد [[req]] و [[res]].</li><li>"[[:id]]" مكان متغير: `+IC("/todos/7")+` يخلي `+IC("req.params.id")+` يساوي `+IC('"7"')+`.</li></ul>`,
"موظف استقبال ماشي على قايمة: \"زيارة؟ دور 2. تسليم؟ الباب الخلفي\". أول سطر يطابق يبعتك.",
"تحط "+IC("/todos/:id")+" قبل "+IC("/todos/stats")+". كلمة [[stats]] هتتاخد كأنها [[id]] والـ [[route]] التاني عمره ما هيشتغل. المحدد الأول.",
"نفس الـ [[methods]] بتوع [[Week 6]].",
"الطلب PUT /todos/7 على الكود ده:",["404 لأن مفيش app.put","بيشغل GET /todos/:id","بيشغل DELETE","بيعمل todo جديد"],"الـ [[path]] طابق بس الـ [[method]] لأ. لازم الاتنين."],
["Routing: method + path = handler",
"Express tries the routes in order, and the first one whose method and path both match is the one that runs.",
RX(C_ROUTE,[["GET","/todos/7"],["GET","/todos"],["POST","/todos"],["DELETE","/todos/7"],["PUT","/todos/7"]],250,"The slide traces GET /todos/7: the first two are \"no\", the third is a MATCH, the rest are skipped")+`<ul><li>Each handler gets req and res.</li><li>:id is a variable place: /todos/7 makes req.params.id equal to "7".</li></ul>`,
"A receptionist going down a list: \"Visit? Floor 2. Delivery? Back door.\" The first line that fits sends you.",
"Putting /todos/:id before /todos/stats. The word stats is taken as an id and the second route never runs. Specific routes first.",
"The same methods as Week 6.",
"PUT /todos/7 sent to this code gives:",["404, because there is no app.put","It runs GET /todos/:id","It runs DELETE","It creates a new todo"],"The path matched but the method did not. Both are needed."],0);

PT(["الـ req والـ res",
"[[req]] فيه كل اللي جه من العميل. [[res]] هو اللي بترد بيه.",
TB(["[[Property / method]]","بيديك إيه"],[[IC("req.method"),"الـ [[method]]: [[GET, POST]]"],[IC("req.path"),"المسار: [[/api/products]]"],[IC("req.params"),"قيم من المسار: [[/products/:id]]"],[IC("req.query"),"القيم بعد علامة الاستفهام: [[?sort=price]]"],[IC("req.body"),"البيانات المبعوتة، ومحتاجة [[express.json()]]"],[IC("res.status(code)"),"بيحدد الـ [[status code]]، وبتكمل بعدها"],[IC("res.json(data)"),"بيبعت [[JSON]] ويظبط [[Content-Type]] لوحده"],[IC("res.send(text)"),"نص أو [[HTML]]"]])+RX(C_REQ,[["GET","/products/42?sort=price"],["GET","/products/42"],["POST","/todos",'{"title":"Read"}']],250,"جرب، ولاحظ إن id راجع بين علامات تنصيص")+`<h3>جاية منين؟</h3><div class="drill" data-drill="src"></div>`,
"طلب ديليفري: رقم الشقة ([[params]])، \"من غير بصل\" ([[query]])، والفلوس في الظرف ([[body]]).",
"تفتكر [[req.params.id]] رقم. دايماً [[string]]، فالمقارنة "+IC('req.params.id === 42')+" بـ [[false]].",
"نفس تشريح الـ [[request]] في [[Week 6]] بس بأسماء [[Express]].",
"الطلب: GET /products/9?color=red&size=M. قيمة req.query:",["\"9\"","{ id: \"9\" }","undefined","{ color: \"red\", size: \"M\" }"],"كل اللي بعد علامة الاستفهام. الـ [[9]] في [[params]]."],
["req and res",
"req holds everything that came from the client. res is what you answer with.",
TB(["Property / method","What it gives you"],[[IC("req.method"),"The HTTP method: GET, POST"],[IC("req.path"),"The requested path: /api/products"],[IC("req.params"),"Values from the path: /products/:id"],[IC("req.query"),"Values after ?: ?sort=price"],[IC("req.body"),"Data in the request body; needs express.json()"],[IC("res.status(code)"),"Sets the status code; chain it before sending"],[IC("res.json(data)"),"Sends JSON and sets Content-Type automatically"],[IC("res.send(text)"),"Sends plain text or HTML"]])+RX(C_REQ,[["GET","/products/42?sort=price"],["GET","/products/42"],["POST","/todos",'{"title":"Read"}']],250,"Try it, and notice that id comes back in quotes")+`<h3>Where does it come from?</h3><div class="drill" data-drill="src"></div>`,
"A delivery order: the flat number (params), \"no onions\" (query), and the money in the envelope (body).",
"Thinking req.params.id is a number. It is always a string, so req.params.id === 42 is false.",
"The same request anatomy as Week 6, with Express names.",
"The request is GET /products/9?color=red&size=M. req.query is:",["\"9\"","{ id: \"9\" }","undefined","{ color: \"red\", size: \"M\" }"],"Everything after the question mark. The 9 is in params."],3);

PT(["ملفات الموقع: express.static",
"[[express.static]] بيقدم كل ملف في الفولدر زي ما هو، من غير ما تكتب [[route]] لكل ملف.",
PC(C_TREE)+RX(C_STAT,[["GET","/"],["GET","/styles.css"],["GET","/api/products"],["GET","/photo.png"]],240,"الملفات من public والـ API على نفس الـ port")+`<ul><li>[[Same origin]]: الصفحة والـ [[API]] على نفس الـ [[port]]، فـ `+IC('fetch("/api/products")')+` بيشتغل من غير مشاكل [[CORS]].</li><li>موقعك من [[Weeks 1-5]] ممكن يتحط في [[public]] النهاردة.</li></ul>`,
"رف مجلات في عيادة: خد اللي عايزه، محدش بيسلمك كل مجلة بإيده.",
"تكتب "+IC('href="public/styles.css"')+" في [[HTML]]. اسم الفولدر مش جزء من الـ [[URL]]: الصح "+IC("/styles.css")+".",
"بيجمع [[HTML/CSS/JS]] بتاع أول الترم مع الـ [[API]].",
"إيه اللي بيرد على GET /؟",["404 لأن مفيش app.get(\"/\")","public/index.html","قايمة الملفات","server.js"],"[[static]] بيرجع [[index.html]] للـ [[root]]."],
["Serving static files: express.static",
"express.static serves every file in a folder exactly as it is, with no route per file.",
PC(C_TREE)+RX(C_STAT,[["GET","/"],["GET","/styles.css"],["GET","/api/products"],["GET","/photo.png"]],240,"Files from public and the API on one port")+`<ul><li>Same origin: page and API share one port, so ${IC('fetch("/api/products")')} just works, with no CORS problem.</li><li>Your site from Weeks 1-5 can live in public/ today.</li></ul>`,
"A magazine rack in a clinic: take what you want; nobody hands you each one.",
"Writing href=\"public/styles.css\" in the HTML. The folder name is not part of the URL: it is /styles.css.",
"It joins the HTML/CSS/JS of the first weeks with the API.",
"What answers GET / ?",["404, because there is no app.get(\"/\")","public/index.html","A list of files","server.js"],"static returns index.html for the root."],1);

PT(["حل الـ Worksheet: الاختياري",
"عشر أسئلة، وسبعة منهم متكررين بنفس الفكرة في [[revision sheet]]. جاوب الأول وبعدين اقرا السبب.",
`<p>الإجابات من عندنا، الـ [[worksheet]] مفيهاش حل.</p><div class="drill" data-drill="ws"></div>`,
"لو جبت 9 من 10، انتقل لـ [[Week 8]].",
"سؤال 10: تختار [[404]] عشان مفيش [[route]]. [[static]] بيرد قبل ما نوصل للـ [[routes]].",
"كل سؤال من جزء في الصفحة دي.",
"سؤال 5 في الـ worksheet: ليه npm init غلط؟",["بيمسح المشروع","بينزل express عالمي","بيشغل السيرفر","بيعمل package.json جديد ومابينزلش الـ packages"],"المطلوب تنزيل الموجود: [[npm install]]."],
["Worksheet solved: multiple choice",
"Ten questions, and seven of the ideas return in the revision sheet. Answer first, then read the reason.",
`<p>The answers are ours; the worksheet has no key.</p><div class="drill" data-drill="ws"></div>`,
"With 9 out of 10, move on to Week 8.",
"Question 10: choosing 404 because there is no route. static answers before the routes are reached.",
"Each question comes from a part of this page.",
"Worksheet question 5: why is npm init wrong?",["It deletes the project","It installs express globally","It starts the server","It creates a new package.json and does not install the packages"],"You need to install what is listed: npm install."],3);

PT(["حل الـ Worksheet: المقالي",
"خمس إجابات نموذجية بالإنجليزي عشان تكتبها زي ما هي في الامتحان.",
`<div dir="ltr" lang="en" style="text-align:left"><h3>1. Why must the back end check the price again?</h3><p>The browser is under the user's control. Anyone can edit the page in DevTools or send a request by hand, so front-end checks only help honest users. The server must look up the real price and calculate the total itself. Example: a user changes price: 500 to price: 1 in the request body and buys a phone for 1 EGP.</p><h3>2. Three differences, and files</h3><p>(1) Global object: window vs global. (2) The browser has document and the DOM; Node has none. (3) The browser loads code with script tags by opening a page; Node uses require() and starts with node file.js. Node may read files because you chose to run that program on your machine; a browser runs code from unknown websites, so file access is blocked for safety.</p><h3>3. package.json and node_modules</h3><p>package.json is the manifest: name, version, scripts, dependencies. node_modules holds the downloaded packages. It can be deleted because npm install recreates it from package.json. npm run dev runs nodemon server.js, which starts the server and restarts it on every save.</p><h3>4. The server</h3>`+PC(C_W4)+`<p>Order matters because Express reads top to bottom: the body must be parsed before a route uses it, and listen comes after everything is registered.</p><h3>5. Raw http vs Express</h3><p>With http.createServer() you check req.url and req.method yourself, write headers, and turn objects into JSON text. Express gives app.get(path, handler), req.params, req.query, express.json() and res.json(). res.status(404).json({ error: "Not found" }) sets the status code to 404, then sends the object as JSON with Content-Type: application/json and ends the response.</p></div>`,
"سؤال 4 هو تقريباً نفس شكل أسئلة الكود: احفظ الخمس خطوات بالترتيب.",
"في سؤال 1 تكتب \"للأمان\" بس. لازم مثال محدد، السؤال طالبه بالنص.",
"سؤال 1: جزء 1. سؤال 2: جزء 4. سؤال 3: أجزاء 9 و 10. سؤال 4: جزء 12. سؤال 5: أجزاء 11 و 14.",
"في السيرفر بتاع سؤال 4، لو شلت express.json() إيه اللي هيقف؟",["ولا route من الموجودين، بس أي POST بعد كده مش هيلاقي req.body","GET /api/health","الملفات في public","listen"],"مفيش [[route]] هنا بيقرا [[body]]، لكن المطلوب في السؤال وجودها."],
["Worksheet solved: written questions",
"Five model answers, short enough to write in the exam.",
`<h3>1. Why must the back end check the price again?</h3><p>The browser is under the user's control. Anyone can edit the page in DevTools or send a request by hand, so front-end checks only help honest users. The server must look up the real price and calculate the total itself. Example: a user changes price: 500 to price: 1 in the request body and buys a phone for 1 EGP.</p><h3>2. Three differences, and files</h3><p>(1) Global object: window vs global. (2) The browser has document and the DOM; Node has none. (3) The browser loads code with script tags by opening a page; Node uses require() and starts with node file.js. Node may read files because you chose to run that program on your machine; a browser runs code from unknown websites, so file access is blocked for safety.</p><h3>3. package.json and node_modules</h3><p>package.json is the manifest: name, version, scripts, dependencies. node_modules holds the downloaded packages. It can be deleted because npm install recreates it from package.json. npm run dev runs nodemon server.js, which starts the server and restarts it on every save.</p><h3>4. The server</h3>`+PC(C_W4)+`<p>Order matters because Express reads top to bottom: the body must be parsed before a route uses it, and listen comes after everything is registered.</p><h3>5. Raw http vs Express</h3><p>With http.createServer() you check req.url and req.method yourself, write headers, and turn objects into JSON text. Express gives app.get(path, handler), req.params, req.query, express.json() and res.json(). res.status(404).json({ error: "Not found" }) sets the status code to 404, then sends the object as JSON with Content-Type: application/json and ends the response.</p>`,
"Question 4 has the shape of the coding questions: memorize the five steps in order.",
"Writing only \"for security\" in question 1. It asks for a concrete example.",
"Question 1: part 1. Question 2: part 4. Question 3: parts 9 and 10. Question 4: part 12. Question 5: parts 11 and 14.",
"In question 4's server, what stops working if you remove express.json()?",["None of these routes, but any later POST would find no req.body","GET /api/health","The files in public","listen"],"No route here reads a body, but the question asks for it."],0);

const CH4=["A","B","C","D"].map(v=>({v,label:v}));
const OPT=(q,o)=>q+"<br>"+o.map((x,i)=>"ABCD"[i]+". "+x).join("<br>");
const WQ=[
[OPT("1. Which statement best describes Node.js?",["A new language that replaces JavaScript on servers","A runtime that executes JavaScript outside the browser, using V8","A browser extension that reads files","A database for JavaScript objects"]),"B","[[runtime]] مش لغة.","A runtime, not a language."],
[OPT("2. A browser script is run with node server.js. Which line fails?",["console.log(\"Ready\");","const fs = require(\"fs\");","document.querySelector(\"#title\").textContent = \"Hi\";","let total = 5 + 10;"]),"C","مفيش [[DOM]] في [[Node]].","Node has no DOM."],
[OPT("3. In require(\"./math\"), what does ./ tell Node?",["Load the local file math.js from the same folder","Download math from npm","Load the built-in module math","Load from the global node_modules"]),"A","ملف محلي.","A local file."],
[OPT("4. What must math.js contain so app.js can use add()?",["export add;","window.add = add;","return { add };","module.exports = { add };"]),"D","[[A]] مش [[syntax]] صحيح أصلاً.","A is not even valid syntax."],
[OPT("5. A clone has package.json but no node_modules. Which ONE command?",["npm init","npm install","node server.js","npm install -g express"]),"B","بيقرا [[package.json]] وينزل كله.","It reads package.json and installs everything."],
[OPT("6. Why npm install --save-dev nodemon?",["A tool used only while developing: devDependencies","Needed by the production server","It replaces Express","--save-dev installs globally"]),"A","السيرفر الحقيقي مش محتاجه.","The production server does not need it."],
[OPT("7. In fs.readFile(file, \"utf8\", (err, text) => …), what comes FIRST?",["Print text","Call path.join() again","Return text to the caller","Check whether err is set and stop if it is"]),"D","[[error-first callback]].","An error-first callback."],
[OPT("8. Route /products/:id, request GET /products/42?sort=price. params.id and query.sort?",["42 (a number) and undefined","\"price\" and \"42\"","\"42\" and \"price\"","undefined and \"price\""]),"C","الاتنين [[strings]].","Both are strings."],
[OPT("9. req.body is undefined in POST /todos. What is missing?",["app.use(express.json());","app.listen(3000)","res.json(...)","app.use(express.static(\"public\"));"]),"A","هي اللي بتقرا الـ [[JSON body]].","It parses the JSON body."],
[OPT("10. express.static(\"public\") and public/styles.css exist, no route. GET /styles.css?",["404, no route was written","Express sends the file as JSON","The server sends public/index.html","The server sends public/styles.css"]),"D","[[static]] بيرد لوحده.","static answers by itself."]];
const WH=[["document.querySelector(\"#a\")","B"],["require(\"fs\")","N"],["JSON.parse(text)","2"],["window","B"],["__dirname","N"],["console.log(\"x\")","2"],["app.listen(3000)","N"],["alert(\"Hi\")","B"],["async / await","2"]];
const SR=[["/users/<b>5</b>","P"],["/users?<b>page=2</b>","Q"],["POST + {\"name\":\"Ada\"}","B"],["/search?<b>q=node</b>","Q"],["DELETE /todos/<b>12</b>","P"],["PATCH + {\"completed\":true}","B"]];
const DR=(l,w)=>l.map(([t,a])=>({t:`<code dir="ltr">${t.includes("<b>")?t:escH(t)}</code>`,a}));
const LECTURE=EX({key:"web-programming/07",title:"Web Programming - Week 7",course:CRS,number:7,
meta:META("Week 7","Node.js &amp; Express: Your First Server","CSC3101 Week 7 slides and the Week 7 Worksheet"),parts:{ar:AR,en:EN},
drills:{
where:{choices:[{v:"B",label:{ar:"المتصفح بس",en:"Browser only"}},{v:"N",label:{ar:"Node بس",en:"Node only"}},{v:"2",label:{ar:"الاتنين",en:"Both"}}],ar:DR(WH),en:DR(WH)},
src:{choices:[{v:"P",label:"req.params"},{v:"Q",label:"req.query"},{v:"B",label:"req.body"}],ar:DR(SR),en:DR(SR)},
ws:{choices:CH4,ar:WQ.map(q=>({t:q[0],a:q[1],why:q[2]})),en:WQ.map(q=>({t:q[0],a:q[1],why:q[3]}))}},
final:{ar:[
{text:"أنهي وصف صح؟",opts:["Node لغة، Express runtime","Node runtime، Express framework","Node framework، npm لغة","Express متصفح"],correct:1,part:"p2",why:"واللغة [[JavaScript]]."},
{text:"console.log في server.js بيطبع فين؟",opts:["في DevTools","في الصفحة","في الـ terminal","في package.json"],correct:2,part:"p4",why:"الكود شغال على السيرفر."},
{text:"مين منهم package محتاج تثبيت؟",opts:["express","path","os","http"],correct:0,part:"p5",why:"الباقي [[built-in]]."},
{text:"require(\"math\") لملف math.js جنبك بيطلع error. ليه؟",opts:["لازم الامتداد .js","لازم import","الاسم محجوز","ناقص ./"],correct:3,part:"p6",why:"من غيرها بيدور على [[package]]."},
{text:"callback بيبدأ بـ (err, data). err قيمته null يعني:",opts:["العملية فشلت","العملية نجحت","الملف فاضي","لازم تعيد المحاولة"],correct:1,part:"p7",why:"مفيش [[error]]."},
{text:"زميلك بعتلك المشروع من غير node_modules. أول أمر:",opts:["npm init","node server.js","npm install","npm install -g"],correct:2,part:"p9",why:"بيرجعها من [[package.json]]."},
{text:"أنهي أداة مكانها devDependencies؟",opts:["express","mongoose","dotenv","nodemon"],correct:3,part:"p10",why:"وقت التطوير بس."},
{text:"سيرفر http خام والمتصفح بيحمل للأبد. غالباً ناقص:",opts:["res.end()","express()","npm init","__dirname"],correct:0,part:"p11",why:"الرد ماتقفلش."},
{text:"الترتيب الصح:",opts:["listen، routes، middleware، import","import، routes، listen، middleware","import، middleware، routes، listen","middleware، import، listen، routes"],correct:2,part:"p12",why:"من فوق لتحت."},
{text:"app.get(\"/a/:x\") وبعدها app.get(\"/a/list\"). الطلب GET /a/list:",opts:["يشغل التاني","يشغل الأول و x = \"list\"","يشغل الاتنين","404"],correct:1,part:"p13",why:"أول واحد يطابق."},
{text:"typeof req.params.id في /products/42:",opts:["\"number\"","\"object\"","\"undefined\"","\"string\""],correct:3,part:"p14",why:"دايماً [[string]]."},
{text:"res.json(obj) بتعمل إيه زيادة عن send للنص؟",opts:["بتحول لـ JSON وتظبط Content-Type","بتغير الـ status لـ 201","بتحفظ في database","بتعمل validation"],correct:0,part:"p14",why:"الـ [[status]] يفضل [[200]] إلا لو غيرته."},
{text:"ملف public/img/logo.png. الـ URL الصح:",opts:["/public/img/logo.png","/logo.png","/img/logo.png","/static/logo.png"],correct:2,part:"p15",why:"[[public]] نفسها مش في الـ [[URL]]."}],
en:[
{text:"Which description is right?",opts:["Node is a language, Express a runtime","Node is a runtime, Express a framework","Node is a framework, npm a language","Express is a browser"],correct:1,part:"p2",why:"And the language is JavaScript."},
{text:"Where does console.log in server.js print?",opts:["In DevTools","On the page","In the terminal","In package.json"],correct:2,part:"p4",why:"The code runs on the server."},
{text:"Which one is a package that needs installing?",opts:["express","path","os","http"],correct:0,part:"p5",why:"The rest are built in."},
{text:"require(\"math\") fails for math.js in the same folder. Why?",opts:["The .js extension is required","import is required","The name is reserved","./ is missing"],correct:3,part:"p6",why:"Without it Node looks for a package."},
{text:"A callback starts with (err, data). err being null means:",opts:["The operation failed","The operation succeeded","The file is empty","You must retry"],correct:1,part:"p7",why:"There is no error."},
{text:"A teammate sends the project without node_modules. First command:",opts:["npm init","node server.js","npm install","npm install -g"],correct:2,part:"p9",why:"It rebuilds it from package.json."},
{text:"Which tool belongs in devDependencies?",opts:["express","mongoose","dotenv","nodemon"],correct:3,part:"p10",why:"Used only while developing."},
{text:"A raw http server leaves the browser loading forever. Probably missing:",opts:["res.end()","express()","npm init","__dirname"],correct:0,part:"p11",why:"The response was never closed."},
{text:"The right order:",opts:["listen, routes, middleware, import","import, routes, listen, middleware","import, middleware, routes, listen","middleware, import, listen, routes"],correct:2,part:"p12",why:"Top to bottom."},
{text:"app.get(\"/a/:x\") comes before app.get(\"/a/list\"). GET /a/list:",opts:["Runs the second","Runs the first with x = \"list\"","Runs both","404"],correct:1,part:"p13",why:"The first match runs."},
{text:"typeof req.params.id for /products/42:",opts:["\"number\"","\"object\"","\"undefined\"","\"string\""],correct:3,part:"p14",why:"Always a string."},
{text:"What does res.json(obj) do that sending text does not?",opts:["Converts to JSON and sets Content-Type","Changes the status to 201","Saves to a database","Validates"],correct:0,part:"p14",why:"The status stays 200 unless you change it."},
{text:"The file is public/img/logo.png. The right URL:",opts:["/public/img/logo.png","/logo.png","/img/logo.png","/static/logo.png"],correct:2,part:"p15",why:"public itself is not in the URL."}]},
keyPoints:{ar:["[[Node]] = [[runtime]] · [[Express]] = [[framework]] · [[npm]] = [[package manager]].","مفيش [[DOM]] في [[Node]]، ومفيش [[fs]] في المتصفح.","[[module.exports]] بيصدر، و [[require(\"./x\")]] بيستورد ملف محلي.","[[package.json]] القايمة، و [[node_modules]] بترجع بـ [[npm install]].","الترتيب: [[import, middleware, routes, listen]].","[[params]] من المسار · [[query]] بعد علامة الاستفهام · [[body]] محتاج [[express.json()]]. والأولانيين [[strings]].","افحص كل حاجة تاني على السيرفر."],
en:["Node = runtime · Express = framework · npm = package manager.","No DOM in Node, no fs in the browser.","module.exports exports, require(\"./x\") imports a local file.","package.json is the list; node_modules comes back with npm install.","Order: import, middleware, routes, listen.","params from the path · query after ? · body needs express.json(). The first two are strings.","Check everything again on the server."]},
glossary:[["Runtime","البيئة اللي بتشغل اللغة","The environment that runs a language"],["V8","محرك JavaScript بتاع Chrome و Node","The JavaScript engine of Chrome and Node"],["Module","ملف كود قابل للاستيراد","A reusable, importable block of code"],["npm","مدير الحزم","Node Package Manager"],["package.json","بيان المشروع","The project's manifest"],["node_modules","فولدر الحزم المنزلة","The folder of installed packages"],["nodemon","بيعيد تشغيل السيرفر مع كل حفظ","Restarts the server on every save"],["devDependencies","أدوات وقت التطوير","Tools needed only while developing"],["Express","أشهر framework لـ Node","The most used Node web framework"],["Route","method و path وليهم handler","A method + path with a handler"],["Handler","الدالة اللي بترد","The function that answers a request"],["express.static","بيقدم ملفات فولدر","Serves the files of a folder"],["localhost","جهازك انت","Your own computer"],["__dirname","فولدر الملف الحالي","The folder of the current file"]]
});
