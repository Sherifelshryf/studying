/* Web & Network Programming (CSC3101) · Lab 7 · Event loop, http, Express, REST, errors. Source: lab7.pptx (45 slides). */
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
const C_PR=`setImmediate(() => {
  console.log("Print Fifth");
});

setTimeout(() => {
  console.log("Print Third");
});

process.nextTick(() => {
  console.log("Print Second");
});

console.log("Print First");

setTimeout(() => {
  console.log("Print Forth");
});`;
const C_DB=`console.log("Starting Node.js");

db.query("SELECT * FROM public.cars", function (err, res) {
  console.log("Query executed");
});

console.log("Before query result");`;
const C_H=`const http = require('http');

http.createServer(function (req, res) {
  res.write('Hello World!');
  res.end();
}).listen(8080);`;
const C_R=`const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.url == '/home')
    res.write(fs.readFileSync('./views/home.html', 'utf8'))
  else if (req.url == '/about')
    res.write(fs.readFileSync('./views/about.html', 'utf8'))
  else if (req.url == '/contact')
    res.write(fs.readFileSync('./views/contact.html', 'utf8'))
  else if (req.url == '/services')
    res.write(fs.readFileSync('./views/services.html', 'utf8'))
  else {
    res.statusCode = 404
    res.write(\`<h1>Not found \${req.url}</h1>\`)
  }
  res.end();
});
server.listen(8080, () => console.log('listening on ', 8080));`;
const C_MW=`const express = require('express');
const app = express();

// Logger middleware
const loggerMiddleware = (req, res, next) => {
  console.log(\`Received a \${req.method} request to \${req.url}\`);
  next(); // Call the next middleware function in the stack
};
app.use(loggerMiddleware);

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/about', (req, res) => {
  res.send('about');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});`;
const C_NF=`const express = require("express");
const app = express();
app.use(express.json());

app.get("/api", (req, res, next) => {
  try {
    res.json("Hello, World!");
  } catch (error) {
    next(new Error("Database Error"));
  }
});

// Page Not Found middleware: after the routes
app.use((req, res, next) => {
  const error = new Error("Page Not Found");
  error.status = 404;
  next(error);
});

// Error handling middleware: last
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(3000);`;
const Q=(x,y,w,t,s,on)=>`<rect x="${x}" y="${y}" width="${w}" height="42" rx="7" fill="${on?"var(--accent-soft)":"none"}" stroke="currentColor"/><text x="${x+w/2}" y="${y+18}" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">${t}</text><text x="${x+w/2}" y="${y+33}" text-anchor="middle" font-size="10" fill="currentColor">${s}</text>`;
const LN=(d)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" marker-end="url(#l7a)"/>`;
const S_EL=`<svg viewBox="0 0 560 270" width="560" style="max-width:100%;height:auto" direction="ltr"><defs><marker id="l7a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="currentColor"/></marker></defs>`+
Q(205,6,150,"1. Timer queue","setTimeout / setInterval",1)+Q(410,112,145,"2. I/O queue","files, network",1)+Q(205,222,150,"3. Check queue","setImmediate",1)+Q(5,112,145,"4. Close queue","close handlers",1)+
Q(205,88,150,"nextTick queue","first",0)+Q(205,134,150,"promise queue","second",0)+`<text x="280" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">microtasks: between every two stations</text>`+
LN("M355 27 Q480 30 482 110")+LN("M482 154 Q480 240 357 243")+LN("M205 243 Q80 240 78 156")+LN("M78 112 Q80 30 203 27")+`</svg>`;

PT(["إيه هو الـ Event Loop؟",
"[[Node]] خيط واحد ([[single-threaded]]) بس مابيستناش: بيسلم الشغل البطيء للنظام ويكمل، والـ [[event loop]] يرجع للـ [[callback]] لما يخلص.",
`<ul><li>مش [[API]] ولا لغة: [[process]] شغالة طول ما فيه كود [[asynchronous]].</li><li>[[Continuously running, semi-infinite loop]]: بتفضل تلف طول ما فيه عملية [[async]] مستنية.</li><li>أمر [[node]] بيشغل الكود وبعدين يبدأ الـ [[event loop]].</li><li>[[timers, files, network I/O]] بتتسلم للـ [[native system]] أو الـ [[thread pool]]. أنظمة التشغيل [[multi-threaded]] فبتعمل كذا حاجة مع بعض وتبلغ [[Node]].</li></ul>`,
"طباخ واحد: حط الرز على النار ([[async]])، وبدأ يقطع السلطة. لما الجرس يرن ([[callback]]) يرجع للرز.",
"\"[[single-threaded]] يعني طلب واحد في المرة\". الكود خيط واحد، بس الانتظار بيحصل بره.",
"ده معنى [[non-blocking, event-driven]] في [[Week 7]].",
"إيه اللي بيوقف السيرفر كله لثواني؟",["100 طلب مستنيين database","setTimeout لمدة 5 ثواني","حلقة حساب طويلة بتشتغل 5 ثواني","fs.readFile لملف كبير"],"دي بتشغل الخيط الوحيد. الباقي انتظار بره."],
["What is the event loop?",
"Node is single-threaded but does not wait: it hands slow work to the system and continues, and the event loop returns to the callback when it finishes.",
`<ul><li>Not an API or a language: a process that runs whenever you have asynchronous code.</li><li>A continuously running, semi-infinite loop: it runs as long as an async operation is pending.</li><li>The node command executes your code and starts the event loop.</li><li>Timers, files and network I/O are offloaded to the native system or the thread pool. Operating systems are multi-threaded, so they do several at once and notify Node.</li></ul>`,
"One cook: puts rice on the stove (async) and starts cutting salad. When the timer rings (callback), they return to the rice.",
"\"Single-threaded means one request at a time.\" The code has one thread, but the waiting happens outside it.",
"This is what non-blocking, event-driven meant in Week 7.",
"What freezes the whole server for seconds?",["100 requests waiting for the database","A setTimeout of 5 seconds","A calculation loop that runs for 5 seconds","fs.readFile on a large file"],"It occupies the only thread. The others are waiting done elsewhere."],2);

PT(["مثال الـ Query: الطباعة بالترتيب",
"الـ [[callback]] مابيشتغلش غير لما الـ [[call stack]] يفضى، حتى لو الـ [[query]] خلص بسرعة.",
PC(C_DB)+PC(`Starting Node.js
Before query result
Query executed`)+`<p>السلايد راسم أربع أماكن: [[call stack]] (في [[V8]])، [[Libuv API]] (الشغل اللي بره)، [[event queue]] (الجاهز)، و [[event loop]] اللي بينقل من الـ [[queue]] للـ [[stack]] لما يفضى.</p><ol><li>[[console.log]] يدخل الـ [[stack]] ويطلع.</li><li>[[db.query]] يتسلم لـ [[Libuv]].</li><li>السطر الأخير يشتغل فوراً.</li><li>الـ [[query]] يخلص، الـ [[callback]] يقف في الـ [[queue]]، ثم يشتغل.</li></ol>`,
"رقم في البنك: خلصت ورقك، بس مش هتدخل غير لما الموظف يخلص اللي قدامه.",
"ترتب الطباعة بترتيب السطور. أي حاجة جوه [[callback]] بتتأجل.",
"نفس سؤال [[A]] و [[B]] مع [[setTimeout]] في [[revision sheet, Week 6]].",
"لو الـ query أخدت 0 ثانية، الترتيب:",["Query executed الأول","عشوائي","Query executed في النص","نفس الترتيب: Query executed الآخر"],"لازم الكود [[synchronous]] يخلص كله الأول."],
["The query example: order of output",
"A callback runs only when the call stack is empty, even if the query finished quickly.",
PC(C_DB)+PC(`Starting Node.js
Before query result
Query executed`)+`<p>The slide draws four places: the call stack (in V8), the Libuv API (work outside), the event queue (what is ready), and the event loop, which moves callbacks from the queue to the stack once it is empty.</p><ol><li>console.log enters the stack and leaves.</li><li>db.query is handed to Libuv.</li><li>The last line runs at once.</li><li>The query finishes, its callback waits in the queue, then runs.</li></ol>`,
"A bank ticket: your papers are ready, but you go in only when the clerk finishes with the person in front.",
"Ordering the output by line number. Anything inside a callback is postponed.",
"The same as the A and B setTimeout question in the revision sheet, Week 6.",
"If the query took 0 seconds, the order would be:",["Query executed first","Random","Query executed in the middle","The same: Query executed last"],"All synchronous code must finish first."],3);

PT(["ترتيب المحطات",
"الترتيب: [[synchronous]]، بعده [[nextTick]]، بعده [[promises]]، وبعدين [[timers, I/O, check, close]]. والـ [[microtasks]] بين كل محطتين.",
FG(S_EL,"أربع محطات في الدايرة، والـ microtasks في النص بتتنفذ بين كل محطة والتانية")+TB(["[[Queue]]","جواها"],[["[[nextTick]]",IC("process.nextTick()")],["[[Promise]]",IC(".then / await")],["[[Timer]]",IC("setTimeout, setInterval")],["[[I/O]]","ملفات و [[network]] خلصت"],["[[Check]]",IC("setImmediate()")],["[[Close]]","تنظيف بعد قفل اتصال أو [[stream]]"]])+`<p>السلايد بيقول إن الـ [[microtask queues]] مش جزء من [[libuv]].</p>`,
"أتوبيس بيلف على أربع محطات، وبين كل محطة والتانية بيقف للي معاهم تذكرة [[VIP]] ([[nextTick]] الأول، بعدين [[promises]]).",
"تحط [[promise]] قبل [[nextTick]]. [[nextTick]] دايماً الأول.",
"[[await fetch()]] بتاع [[Week 6]] بيكمل من الـ [[promise queue]].",
"فيه setTimeout و Promise.then جاهزين بعد الكود العادي. مين الأول؟",["Promise.then","setTimeout","مع بعض","اللي اتكتب الأول"],"[[microtasks]] قبل أول محطة."],
["The order of the stations",
"The order: synchronous code, then nextTick, then promises, then timers, I/O, check, close. Microtasks run between every two stations.",
FG(S_EL,"Four stations on the circle; the microtasks in the middle run between each one and the next")+TB(["Queue","Holds"],[["nextTick",IC("process.nextTick()")],["Promise",IC(".then / await")],["Timer",IC("setTimeout, setInterval")],["I/O","Finished files and network"],["Check",IC("setImmediate()")],["Close","Clean-up when a connection or stream closes"]])+`<p>The slide notes that the two microtask queues are not part of libuv.</p>`,
"A bus circles four stops, and between stops it lets on those with VIP tickets (nextTick first, then promises).",
"Putting promises before nextTick. nextTick always goes first.",
"await fetch() from Week 6 resumes from the promise queue.",
"A setTimeout and a Promise.then are both ready after the normal code. Which is first?",["Promise.then","setTimeout","Together","Whichever was written first"],"Microtasks come before the first station."],0);

PT(["تمرين الترتيب: First لـ Fifth",
"رتب حسب المحطة مش حسب السطر.",
PC(C_PR)+`<h3>كل سطر يتطبع رقم كام؟ (حسب السلايد)</h3><div class="drill" data-drill="ord"></div><p>الناتج في السلايد: [[First, Second, Third, Forth, Fifth]]. الـ [[timers]] الاتنين بترتيب كتابتهم.</p><p>(إضافي) جربناه على [[Node]] حقيقي، وساعات [[Fifth]] طلعت قبل [[Third]]. لما [[setTimeout]] و [[setImmediate]] يتكتبوا في الملف الرئيسي ترتيبهم مش مضمون. في الامتحان جاوب بترتيب السلايد.</p>`,
"اكتب جنب كل سطر حرف محطته: [[S]] ثم [[N]] ثم [[T]] ثم [[C]]، وبعدين رتب.",
"تكتب [[Fifth]] الأول عشان أول سطر في الملف.",
"نفس قاعدة الجزء اللي فات، بس بالإيد.",
"لو زودت Promise.resolve().then(() => console.log(\"P\")) في آخر الملف، P تتطبع:",["آخر واحدة","بعد Second وقبل Third","قبل First","بعد Forth"],"[[nextTick]]، بعده [[promises]]، بعده [[timers]]."],
["Ordering exercise: First to Fifth",
"Order by station, not by line.",
PC(C_PR)+`<h3>In which position does each print? (by the slide)</h3><div class="drill" data-drill="ord"></div><p>The slide's output: First, Second, Third, Forth, Fifth. The two timers keep the order in which they were written.</p><p>(Extra) We ran it on real Node, and Fifth sometimes came before Third. When setTimeout and setImmediate are both in the main file, their order is not guaranteed. In the exam, answer with the slide's order.</p>`,
"Write each line's station beside it: S, then N, then T, then C, and sort.",
"Writing Fifth first because it is the first line of the file.",
"The rule of the previous part, by hand.",
"You add Promise.resolve().then(() => console.log(\"P\")) at the end of the file. P prints:",["Last","After Second and before Third","Before First","After Forth"],"nextTick, then promises, then timers."],1);

PT(["سيرفر http و req.url",
"[[createServer]] مع [[listen(8080)]]، والـ [[req.url]] بيقولك المستخدم طلب إيه. ومن غير [[res.end()]] الصفحة بتحمل للأبد.",
PC(C_H)+`<ul><li>[[8080]] رقم الـ [[port]]، والعنوان [[localhost:8080]].</li><li>"`+IC("res.write(req.url)")+`": لو كتبت [[localhost:8080/anything]] هيطبع "`+IC("/anything")+`".</li><li>(تصحيح) السلايد كاتب [[req.url() function]]، بس دي [[property]] من غير أقواس، والكود في السلايد نفسه كاتبها صح.</li></ul>`,
"[[port]] زي رقم شباك في مصلحة: نفس المبنى، شباك مختلف.",
"تكتب "+IC("req.url()")+" بأقواس: [[TypeError: req.url is not a function]].",
"السيرفر الخام في [[Week 7]] بس على [[port]] تاني.",
"السيرفر بيكتب بـ res.write ومفيش res.end. المتصفح:",["بيعرض 404","بيقفل","بيعرض الصفحة ويخلص","بيفضل يحمل"],"مايعرفش إن الرد خلص."],
["An http server and req.url",
"createServer with listen(8080); req.url tells what the user requested. Without res.end() the page loads forever.",
PC(C_H)+`<ul><li>8080 is the port; the address is localhost:8080.</li><li>res.write(req.url): typing localhost:8080/anything prints /anything.</li><li>(Correction) The slide says "req.url() function", but it is a property with no brackets; the slide's own code writes it correctly.</li></ul>`,
"A port is like a window number in an office: the same building, another window.",
"Writing req.url() with brackets: TypeError: req.url is not a function.",
"Week 7's raw server on another port.",
"The server uses res.write but has no res.end. The browser:",["Shows 404","Closes","Shows the page and finishes","Keeps loading"],"It cannot know that the response is finished."],3);

PT(["الـ Routing بإيدك",
"[[if / else if]] على [[req.url]]، وكل صفحة وكل ملف [[CSS]] محتاج سطر.",
PC(C_R)+`<p>تمرين السلايد: أربع ملفات في فولدر [[views]]، كل واحد فيه [[h1]] باسمه، و [[route]] لكل واحد. والأخير [[404]].</p><p>وبعدين سؤال مهم: ضفت [[CSS]] لـ [[home.html]] والستايل مش شغال. السبب إن ملف الـ [[CSS]] طلب لوحده، ومحتاج [[route]] هو كمان.</p>`,
"بواب عمارة حافظ كل شقة. ساكن جديد مش على القايمة؟ \"مش موجود\".",
"تفتكر الـ [[CSS]] بيتبعت مع الـ [[HTML]]. كل [[link]] هو [[request]] جديد.",
"ده بالظبط اللي [[express.static]] بيحله بسطر واحد في [[Week 7]].",
"صفحة فيها CSS واحد وصورتين. كام request؟",["1","2","4","3"],"الـ [[HTML]] و 3 ملفات."],
["Routing by hand",
"if / else if on req.url, and every page and every CSS file needs its own line.",
PC(C_R)+`<p>The slide's exercise: four files in a views folder, each with an h1 of its name, and a route for each. The last case is 404.</p><p>Then an important question: CSS was added to home.html and the style does not work. The CSS file is a separate request and needs a route too.</p>`,
"A doorman who knows every flat by heart. A new tenant not on the list? \"Not here.\"",
"Thinking the CSS is sent with the HTML. Every link is a new request.",
"This is exactly what express.static solves in one line in Week 7.",
"A page has one CSS file and two images. How many requests?",["1","2","4","3"],"The HTML plus 3 files."],2);

PT(["ليه Express؟ والـ Middleware",
"[[http]] أساسي بس. [[Express]] بيبني عليه: [[routes]]، [[middleware]]، وقراية بيانات بأقل إعداد.",
TB(["ميزة","معناها"],[["[[Simplicity]]","أساسيات السيرفر جاهزة"],["[[Routing]]","حسب الـ [[URL]] والـ [[method]]"],["[[Performance]]","خفيف"],["[[Flexibility]]","مابيجبركش على [[ORM]] أو [[templating engine]]"],["[[Middleware]]","يوصل لـ [[req, res, next]]"]])+`<h3>الـ [[middleware]] يقدر يعمل أربع حاجات</h3><ol><li>يعدل [[req]] و [[res]]: مثلاً يحط المستخدم في [[req.user]].</li><li>يشغل أي كود: [[logging, auth, validation]].</li><li>ينهي الدورة: [[res.send() / res.json()]].</li><li>ينادي اللي بعده: [[next()]].</li></ol>`+RX(C_MW,[["GET","/"],["GET","/about"],["GET","/x"]],250,"شوف الـ logger بيطبع قبل كل رد، حتى الـ 404"),
"نقطة تفتيش في الطريق للـ [[route]]: تفحص، تختم الورق، تعدي، أو ترجعك.",
"تنهي الدورة وتنادي [[next()]] مع بعض. يا ترد يا تعدي.",
"نفس الـ [[logger]] بتاع [[Week 8]].",
"middleware بيحط req.user. مين يقدر يقراه؟",["الـ middleware نفسه بس","أي حاجة بعده في السلسلة","المتصفح","أي حاجة قبله"],"نفس الـ [[req]] بيعدي لقدام."],
["Why Express? And middleware",
"http gives only the basics. Express builds on it: routes, middleware, and reading data with minimal configuration.",
TB(["Feature","Meaning"],[["Simplicity","Basic server features ready"],["Routing","By URL and method"],["Performance","Minimal"],["Flexibility","Does not force an ORM or templating engine"],["Middleware","Access to req, res, next"]])+`<h3>Middleware can do four things</h3><ol><li>Modify req and res: e.g. attach the user to req.user.</li><li>Run any code: logging, authentication checks, validation.</li><li>End the cycle: res.send() / res.json().</li><li>Call the next one: next().</li></ol>`+RX(C_MW,[["GET","/"],["GET","/about"],["GET","/x"]],250,"The logger prints before every answer, even the 404"),
"A checkpoint on the way to your route: it checks, stamps the papers, lets you pass, or sends you back.",
"Ending the cycle and calling next() together. Either respond or pass on.",
"The same logger as Week 8.",
"Middleware sets req.user. Who can read it?",["Only that middleware","Anything after it in the chain","The browser","Anything before it"],"The same req moves forward."],1);

PT(["ملخص REST في اللاب",
"خمس [[routes]] لكل [[entity]]: [[INDEX, SHOW, CREATE, EDIT, DELETE]].",
TB(["الاسم","[[Request]]","[[Response]]"],[["[[INDEX]]",IC("GET /api/customers"),"[[array]] من كل العملاء"],["[[SHOW]]",IC("GET /api/customers/1"),"عميل واحد"],["[[CREATE]]",IC("POST /api/customers")+" + [[body]]","العميل الجديد بالـ [[id]]"],["[[EDIT]]",IC("PUT /api/customers/1")+" + [[body]]","بعد التعديل"],["[[DELETE]]",IC("DELETE /api/customers/1"),"فاضي"]])+`<p>[[Query string]]: بتبدأ بعلامة الاستفهام، وتربط بـ "`+IC("&")+`": "`+IC("?decaf=true&size=large&creamer=soy")+`".</p>`+TB(["المدى","معناه","أمثلة"],[["[[100-199]]","[[information]]","[[100 Continue]]"],["[[200-299]]","نجاح","[[200 OK, 201 Created]]"],["[[300-399]]","تحويل","[[301 Moved Permanently, 307 Temporary Redirect]]"],["[[400-499]]","غلطة العميل","[[400, 401 Unauthorized, 405 Method Not Allowed]]"],["[[500-599]]","غلطة السيرفر","[[500]]"]]),
"كافيه: \"قهوة ديكاف كبيرة بحليب صويا\" هي بالظبط [[query]] السلايد.",
"[[POST]] على "+IC("/api/customers/1")+". الإضافة على المجموعة من غير [[id]].",
"جدول [[Week 8]] بأسماء تانية.",
"SHOW بترجع إيه؟",["كل العملاء","صفحة HTML","رد فاضي","عميل واحد بالـ id"],"والكل اسمه [[INDEX]]."],
["REST in the lab",
"Five routes per entity: INDEX, SHOW, CREATE, EDIT, DELETE.",
TB(["Name","Request","Response"],[["INDEX",IC("GET /api/customers"),"An array of all customers"],["SHOW",IC("GET /api/customers/1"),"One customer"],["CREATE",IC("POST /api/customers")+" + body","The new customer with its id"],["EDIT",IC("PUT /api/customers/1")+" + body","The updated customer"],["DELETE",IC("DELETE /api/customers/1"),"Empty"]])+`<p>Query string: starts with ? and joins with &amp;: ${IC("?decaf=true&size=large&creamer=soy")}.</p>`+TB(["Range","Meaning","Examples"],[["100-199","information","100 Continue"],["200-299","success","200 OK, 201 Created"],["300-399","redirect","301 Moved Permanently, 307 Temporary Redirect"],["400-499","client-side error","400, 401 Unauthorized, 405 Method Not Allowed"],["500-599","server-side error","500"]]),
"A café: \"a large decaf with soy\" is exactly the slide's query.",
"POST to /api/customers/1. Creation goes to the collection, without an id.",
"Week 8's table with other names.",
"What does SHOW return?",["All customers","An HTML page","An empty response","One customer by id"],"All of them is INDEX."],3);

PT(["الأخطاء و Page Not Found",
"[[404 middleware]] بعد الـ [[routes]]، وبعده [[error handler]] عام. ولازم ترضي اتنين: المستخدم والمبرمج.",
`<ul><li>المستخدم محتاج [[feedback]]: إيه حصل ويكمل إزاي.</li><li>المبرمج محتاج رسالة دقيقة عشان يلاقي الـ [[bug]].</li></ul>`+RX(C_NF,[["GET","/api"],["GET","/nothing"]],240,"أي عنوان مش معروف بيوصل للـ Page Not Found")+`<ol><li>حط الـ [[error handler]] آخر [[middleware]].</li><li>خلي الـ [[routes]] تبعت الخطأ بـ [[next(error)]].</li><li>ضيف [[PageNotFound]] قبله، وفيه [[status]] و [[message]].</li></ol>`,
"موظف الاستعلامات في آخر الدور: لو ماحدش من الشبابيك عرف يخدمك، هو يقولك \"العنوان غلط\".",
"تحط [[PageNotFound]] قبل الـ [[routes]]. كل الطلبات هتاخد [[404]]، لأنها بتطابق أي حاجة.",
"الـ [[error handler]] بتاع [[Week 8]] بالظبط.",
"ليه الـ 404 middleware بتلات parameters والتاني بأربعة؟",["الـ 404 طلب عادي ماحدش رد عليه، والتاني بيستقبل err","غلطة في السلايد","عشان أسرع","الأربعة للـ POST"],"مفيش [[error]] حصل لسه، هو اللي بيعمله ويبعته."],
["Errors and Page Not Found",
"A 404 middleware after the routes, then a general error handler. It must serve two people: the user and the developer.",
`<ul><li>The user needs feedback: what happened and how to continue.</li><li>The developer needs an accurate message to find the bug.</li></ul>`+RX(C_NF,[["GET","/api"],["GET","/nothing"]],240,"Any unknown address reaches Page Not Found")+`<ol><li>Put the error handler as the last middleware.</li><li>Make routes pass errors with next(error).</li><li>Add PageNotFound before it, setting the status and message.</li></ol>`,
"The enquiries desk at the end of the hall: if no window could help you, it says \"wrong address\".",
"Putting PageNotFound before the routes. Every request gets 404, because it matches anything.",
"Exactly Week 8's error handler.",
"Why does the 404 middleware have three parameters and the other four?",["A 404 is a normal request nobody answered; the other receives err","A mistake in the slide","For speed","Four is for POST"],"No error has happened yet; this one creates it and passes it on."],0);

const OR=[["console.log(\"Print First\")","1","[[synchronous]].","Synchronous."],["process.nextTick(… \"Print Second\")","2","[[microtask]].","A microtask."],["setTimeout(… \"Print Third\")","3","أول [[timer]].","The first timer."],["setTimeout(… \"Print Forth\")","4","تاني [[timer]].","The second timer."],["setImmediate(… \"Print Fifth\")","5","[[check queue]].","The check queue."]];
const OK=[2,0,1,4,3].map(i=>OR[i]);
const MO=k=>OK.map(x=>({t:`<code dir="ltr">${x[0].replace(/"Print \w+"/,s=>s)}</code>`.replace(/"Print (\w+)"/,(_,w)=>({First:'"A"',Second:'"B"',Third:'"C" (first timer)',Forth:'"D" (second timer)',Fifth:'"E"'})[w]),a:x[1],why:x[k]}));
const LECTURE=EX({key:"web-programming/lab07",title:"Web Programming - Lab 7",course:CRS,number:7,
meta:META("Lab 7","Event loop, http, Express, REST and error handling","CSC3101 Lab 7 slides"),parts:{ar:AR,en:EN},
drills:{ord:{choices:["1","2","3","4","5"].map(v=>({v,label:v})),ar:MO(2),en:MO(3)}},
final:{ar:[
{text:"Node بيتعامل مع I/O بطيء إزاي؟",opts:["بيستناه","بيسلمه للنظام أو thread pool","بيرفضه","بيفتح متصفح"],correct:1,part:"p1",why:"[[offloads]]."},
{text:"مين الأول بعد الكود العادي؟",opts:["setTimeout","setImmediate","process.nextTick","Promise"],correct:2,part:"p3",why:"أول الـ [[microtasks]]."},
{text:"setImmediate مكانها:",opts:["check queue","timer queue","close queue","promise queue"],correct:0,part:"p3",why:"بعد الـ [[I/O]]."},
{text:"إمتى الـ microtasks بتتنفذ؟",opts:["في آخر البرنامج","مرة واحدة","بعد close بس","بين كل محطة والتانية"],correct:3,part:"p3",why:"خطوات 1 و 3 و 5 و 7 و 9."},
{text:"الناتج: log A، setTimeout B، nextTick C، log D:",opts:["A B C D","A D C B","A C D B","C A D B"],correct:1,part:"p4",why:"[[sync]] ثم [[nextTick]] ثم [[timer]]."},
{text:"localhost:8080/about. قيمة req.url:",opts:["localhost","8080","/about","about.html"],correct:2,part:"p5",why:"المسار."},
{text:"HTML شغال والـ CSS لأ في سيرفر http خام. السبب:",opts:["مفيش route لملف الـ CSS","الـ CSS قديم","ناقص npm","الـ port غلط"],correct:0,part:"p6",why:"طلب منفصل."},
{text:"أنهي واحدة مش من الأربع حاجات اللي middleware بيعملها؟",opts:["يعدل req","ينهي الدورة","ينادي next","يغير نظام التشغيل"],correct:3,part:"p7",why:"والرابعة تشغيل أي كود."},
{text:"GET /api/customers اسمها:",opts:["SHOW","INDEX","EDIT","CREATE"],correct:1,part:"p8",why:"كل العناصر."},
{text:"الترتيب الصح:",opts:["404، routes، error","error، 404، routes","routes، 404، error","routes، error، 404"],correct:2,part:"p9",why:"والـ [[error handler]] آخر واحد."}],
en:[
{text:"How does Node deal with slow I/O?",opts:["It waits for it","It hands it to the system or thread pool","It refuses it","It opens a browser"],correct:1,part:"p1",why:"It offloads the operation."},
{text:"What comes first after the normal code?",opts:["setTimeout","setImmediate","process.nextTick","Promise"],correct:2,part:"p3",why:"First of the microtasks."},
{text:"setImmediate belongs to the:",opts:["check queue","timer queue","close queue","promise queue"],correct:0,part:"p3",why:"After I/O."},
{text:"When do microtasks run?",opts:["At the end of the program","Once","Only after close","Between every two stations"],correct:3,part:"p3",why:"Steps 1, 3, 5, 7 and 9."},
{text:"Output of: log A, setTimeout B, nextTick C, log D:",opts:["A B C D","A D C B","A C D B","C A D B"],correct:1,part:"p4",why:"Sync, then nextTick, then the timer."},
{text:"localhost:8080/about. req.url is:",opts:["localhost","8080","/about","about.html"],correct:2,part:"p5",why:"The path."},
{text:"On a raw http server the HTML works but the CSS does not. Why?",opts:["There is no route for the CSS file","The CSS is old","npm is missing","The port is wrong"],correct:0,part:"p6",why:"It is a separate request."},
{text:"Which is not one of the four things middleware does?",opts:["Modify req","End the cycle","Call next","Change the operating system"],correct:3,part:"p7",why:"The fourth is running any code."},
{text:"GET /api/customers is called:",opts:["SHOW","INDEX","EDIT","CREATE"],correct:1,part:"p8",why:"All items."},
{text:"The right order:",opts:["404, routes, error","error, 404, routes","routes, 404, error","routes, error, 404"],correct:2,part:"p9",why:"The error handler is last."}]},
keyPoints:{ar:["خيط واحد، والانتظار بره.","الترتيب: [[sync, nextTick, promises, timers, I/O, check, close]].","[[res.end()]] وإلا تحميل للأبد.","كل ملف [[CSS]] أو صورة [[request]] لوحده.","[[INDEX, SHOW, CREATE, EDIT, DELETE]].","الآخر: [[routes]]، بعدها [[404]]، بعدها [[error handler]]."],
en:["One thread; the waiting happens outside.","Order: sync, nextTick, promises, timers, I/O, check, close.","res.end(), or it loads forever.","Every CSS file or image is its own request.","INDEX, SHOW, CREATE, EDIT, DELETE.","At the end: routes, then 404, then the error handler."]},
glossary:[["Event loop","الحلقة اللي بتشغل الـ callbacks","The loop that runs callbacks"],["Call stack","الكود اللي شغال دلوقتي","The code running now"],["libuv","المكتبة اللي بتعمل الـ I/O لـ Node","The library that does Node's I/O"],["Microtask","nextTick و promises","nextTick and promises"],["setImmediate","بيشتغل في check queue","Runs in the check queue"],["Port","رقم الباب على الجهاز","A door number on the machine"]]
});
