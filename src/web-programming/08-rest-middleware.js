/* Web & Network Programming (CSC3101) · Week 8 · REST APIs & Middleware. Source: CSC3101_Week08.pdf (16 slides). */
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
const HEAD=`const express = require("express");
const app = express();
app.use(express.json());

`;
const TAIL=`

app.listen(3000);`;
const SEED=`let todos = [{ id: 7, title: "Read", completed: false }];
let nextId = 8;

`;
const C_POST=HEAD+`let todos = [];
let nextId = 1;

app.post("/todos", (req, res) => {
  const title = req.body.title?.trim();
  if (!title) {
    return res.status(400)
      .json({ error: "title is required" });
  }
  const todo = {
    id: nextId++,
    title,
    completed: false
  };
  todos.push(todo);
  res.status(201).json(todo);
});
app.get("/todos", (req, res) => res.json(todos));`+TAIL;
const C_PATCH=HEAD+SEED+`app.patch("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    return res.status(404)
      .json({ error: "Todo not found" });
  }
  if (req.body.title !== undefined) {
    todo.title = String(req.body.title).trim();
  }
  if (req.body.completed !== undefined) {
    todo.completed = Boolean(req.body.completed);
  }
  res.json(todo);
});`+TAIL;
const C_DEL=HEAD+SEED+`app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404)
      .json({ error: "Todo not found" });
  }
  const [removed] = todos.splice(index, 1);
  res.json(removed);   // or res.status(204).end()
});`+TAIL;
const C_THREE=HEAD+`// PATCH /todos/7?notify=true   body: { "title": "Read chapter 4" }
app.patch("/todos/:id", (req, res) => {
  res.json({
    params: req.params.id,      // "7"
    query: req.query.notify,    // "true"
    body: req.body.title        // "Read chapter 4"
  });
});`+TAIL;
const C_LOG=HEAD+`function logger(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  next(); // hand off to the next one
}
app.use(logger); // runs on every request

app.get("/todos", (req, res) => {
  res.json({ message: "Logged!" });
});`+TAIL;
const C_HANG=HEAD+`function logger(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  // next() is missing!
}
app.use(logger);

app.get("/todos", (req, res) => {
  res.json({ message: "Logged!" });
});`+TAIL;
const C_VAL=HEAD+`function validateTodo(req, res, next) {
  const title = req.body.title?.trim();
  if (!title) {
    return res.status(400).json({
      error: "title is required"
    });
  }
  req.body.title = title;
  next();
}
function createTodoHandler(req, res) {
  res.status(201).json({ id: 1, title: req.body.title });
}

app.post("/todos", validateTodo, createTodoHandler);`+TAIL;
const C_ERR=HEAD+`const todos = [{ id: 7, title: "Read" }];
function findTodoOrThrow(id) {          // ours: the slide only calls it
  const todo = todos.find(t => t.id === Number(id));
  if (!todo) {
    const err = new Error("Todo not found");
    err.status = 404;
    throw err;
  }
  return todo;
}

app.get("/todos/:id", (req, res, next) => {
  try {
    const todo = findTodoOrThrow(req.params.id);
    res.json(todo);
  } catch (err) {
    next(err); // hand the error to Express
  }
});
app.get("/bug", (req, res) => { throw new Error("boom"); });

// Registered LAST, after every route:
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500)
     .json({ error: err.message });
});`+TAIL;
const C_FULL=HEAD+`let todos = [];
let nextId = 1;

function logger(req, res, next) {
  console.log(req.method, req.url);
  next();
}
function validateTodo(req, res, next) {
  const title = req.body.title?.trim();
  if (!title) return res.status(400).json({ error: "title is required" });
  req.body.title = title;
  next();
}
app.use(logger);

app.get("/todos", (req, res) => res.json(todos));

app.get("/todos/:id", (req, res) => {
  const todo = todos.find(t => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});
app.post("/todos", validateTodo, (req, res) => {
  const todo = { id: nextId++, title: req.body.title, completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});
app.put("/todos/:id", validateTodo, (req, res) => {
  const todo = todos.find(t => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  todo.title = req.body.title;
  todo.completed = Boolean(req.body.completed);   // missing → reset to false
  res.json(todo);
});
app.delete("/todos/:id", (req, res) => {
  const index = todos.findIndex(t => t.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Todo not found" });
  todos.splice(index, 1);
  res.status(204).end();
});

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});`+TAIL;

PT(["إيه هو REST؟",
"[[REST]] أسلوب لتصميم [[web APIs]] حوالين [[resources]]: الـ [[URL]] اسم، والـ [[HTTP method]] هو الفعل.",
`<p>[[REST = Representational State Transfer]].</p>`+PC(`GET      /todos     list all
GET      /todos/7   get one
POST     /todos     create
PUT      /todos/7   replace
PATCH    /todos/7   update part
DELETE   /todos/7   remove`)+`<ul><li>كل [[resource]] ليه [[URL]] من أسماء: `+IC("/todos")+` للمجموعة كلها، و `+IC("/todos/7")+` لعنصر واحد.</li><li>الـ [[method]] بيقول نعمل إيه.</li><li>الردود [[status codes]] و [[JSON]] بنفس الشكل دايماً، فأي عميل يقدر يستخدم الـ [[API]] بنفس الطريقة.</li></ul>`,
"مكتبة: \"رف الكتب\" هو العنوان. \"هات، ضيف، بدل، شيل\" هي الأفعال. العنوان مابيتغيرش مع الفعل.",
"\"[[REST]] مكتبة بنثبتها\". لأ، ده أسلوب تصميم. تقدر تعمله بأي لغة.",
"الـ [[routing]] بتاع [[Week 7]] زي ما هو، بس دلوقتي بقواعد تسمية.",
"في REST، مين اللي بيقول إن العملية \"مسح\"؟",["كلمة delete في الـ URL","الـ status code","الـ query string","الـ HTTP method"],"الـ [[URL]] بيقول على إيه، والـ [[method]] بيقول نعمل إيه."],
["What is REST?",
"REST is a style for designing web APIs around resources: the URL is a noun and the HTTP method is the verb.",
`<p>REST = Representational State Transfer.</p>`+PC(`GET      /todos     list all
GET      /todos/7   get one
POST     /todos     create
PUT      /todos/7   replace
PATCH    /todos/7   update part
DELETE   /todos/7   remove`)+`<ul><li>Each resource gets a URL made of nouns: /todos for the collection, /todos/7 for one item.</li><li>The method says what to do.</li><li>Responses use status codes and JSON consistently, so any client can use the API the same way.</li></ul>`,
"A library: \"the book shelf\" is the address. \"Get, add, replace, remove\" are the verbs. The address does not change with the verb.",
"\"REST is a library we install.\" No, it is a design style. Any language can do it.",
"The same routing as Week 7, now with naming rules.",
"In REST, what says that the operation is a deletion?",["The word delete in the URL","The status code","The query string","The HTTP method"],"The URL says what it acts on; the method says what to do."],3);

PT(["تصميم الـ Endpoints",
"أسماء مش أفعال، [[status code]] ليه معنى، و [[JSON]] شكله متوقع.",
TB(["القاعدة","صح","غلط"],[["[[Nouns, not verbs]]",IC("GET /todos"),IC("GET /getTodos")],["[[Meaningful status codes]]","[[201, 400, 404]]","[[200]] مع كل حاجة"],["[[Predictable JSON]]","الـ [[resource]] في النجاح، و "+IC('{ error: "..." }')+" في الفشل","مرة نص ومرة [[HTML]]"]])+PC(`// Every failure has the same shape
res.status(404).json({
  error: "Todo not found"
});`)+`<h3>ينفع في REST؟</h3><div class="drill" data-drill="rest"></div>`,
"لو كل موظف في شركة بيرد بصيغة مختلفة هتتوه. نفس الشكل كل مرة يخلي العميل يكتب كود واحد.",
"ترجع [[200]] ومعاها [[error]]. الـ [[fetch()]] هيشوف [[response.ok = true]] ويفتكرها نجحت.",
"ده السبب إننا كنا بنفحص [[response.ok]] في [[Week 6]].",
"أنهي endpoint الأصح لإضافة منتج؟",["POST /products","POST /createProduct","GET /products/add","PUT /newProduct"],"اسم جمع، والفعل في الـ [[method]]."],
["Designing endpoints",
"Nouns not verbs, meaningful status codes, and predictable JSON.",
TB(["Rule","Good","Bad"],[["Nouns, not verbs",IC("GET /todos"),IC("GET /getTodos")],["Meaningful status codes","201, 400, 404","200 for everything"],["Predictable JSON","The resource on success, "+IC('{ error: "..." }')+" on failure","Sometimes text, sometimes HTML"]])+PC(`// Every failure has the same shape
res.status(404).json({
  error: "Todo not found"
});`)+`<h3>Is it RESTful?</h3><div class="drill" data-drill="rest"></div>`,
"If every employee answers in a different format you get lost. One shape every time lets the client write one piece of code.",
"Returning 200 together with an error. fetch() sees response.ok = true and believes it worked.",
"This is why we checked response.ok in Week 6.",
"Which endpoint is best for adding a product?",["POST /products","POST /createProduct","GET /products/add","PUT /newProduct"],"A plural noun, with the verb in the method."],0);

PT(["جدول CRUD والـ Status Codes",
"احفظ الجدول ده: كل عملية ليها [[method]] ونجاح وفشل متوقع.",
TB(["[[Operation]]","[[Method + path]]","[[Success]]","[[Common errors]]"],[["[[Create]]",IC("POST /todos"),"[[201 Created]]","[[400 invalid body]]"],["[[Read all]]",IC("GET /todos"),"[[200 OK]]","لا يوجد"],["[[Read one]]",IC("GET /todos/:id"),"[[200 OK]]","[[404 not found]]"],["[[Update part]]",IC("PATCH /todos/:id"),"[[200 OK]]","[[400, 404]]"],["[[Replace]]",IC("PUT /todos/:id"),"[[200 OK]]","[[400, 404]]"],["[[Delete]]",IC("DELETE /todos/:id"),"[[200 OK or 204]]","[[404 not found]]"],["[[Server bug]]","أي حاجة","لا يوجد","[[500 Internal Server Error]]"]])+`<h3>أنهي كود؟</h3><div class="drill" data-drill="code"></div>`,
"[[4xx]]: انت كتبت العنوان غلط. [[5xx]]: البوسطة نفسها وقعت.",
"قايمة فاضية مش [[404]]. "+IC("GET /todos")+" من غير عناصر بترجع [[200]] ومعاها "+IC("[]")+".",
"عائلات الـ [[status codes]] من [[Week 6]].",
"POST ناجح رجع 200 بدل 201. إيه المشكلة؟",["العميل هيقفل","الـ JSON مش هيوصل","الـ todo ماتحفظش","شغال، بس مش دقيق: 201 بيقول إن حاجة اتخلقت"],"[[2xx]] كلها نجاح، لكن الامتحان عايز [[201]]."],
["The CRUD and status code table",
"Memorize this table: each operation has a method, a success code and the expected failures.",
TB(["Operation","Method + path","Success","Common errors"],[["Create",IC("POST /todos"),"201 Created","400 invalid body"],["Read all",IC("GET /todos"),"200 OK","none"],["Read one",IC("GET /todos/:id"),"200 OK","404 not found"],["Update part",IC("PATCH /todos/:id"),"200 OK","400, 404"],["Replace",IC("PUT /todos/:id"),"200 OK","400, 404"],["Delete",IC("DELETE /todos/:id"),"200 OK or 204","404 not found"],["Server bug","any","none","500 Internal Server Error"]])+`<h3>Which code?</h3><div class="drill" data-drill="code"></div>`,
"4xx: you wrote the address wrong. 5xx: the post office itself broke down.",
"An empty list is not 404. GET /todos with no items returns 200 with [].",
"The status code families from Week 6.",
"A successful POST returned 200 instead of 201. What is the problem?",["The client will crash","The JSON will not arrive","The todo was not saved","It works but is imprecise: 201 says something was created"],"All 2xx mean success, but the exam wants 201."],3);

PT(["تلات أماكن للبيانات في طلب واحد",
"[[params]] بتقول أنهي عنصر، [[query]] خيارات، و [[body]] البيانات الجديدة.",
RX(C_THREE,[["PATCH","/todos/7?notify=true",'{"title":"Read chapter 4"}'],["PATCH","/todos/7",'{"title":"Hi"}']],240,"طلب واحد فيه التلاتة")+TB(["","بتجاوب على","النوع"],[["[[req.params]]","أنهي [[resource]]؟ جزء من المسار","دايماً [[string]]"],["[[req.query]]","خيارات بعد علامة الاستفهام: [[filters, sorting, paging]]. اختيارية","برضه [[string]]"],["[[req.body]]","البيانات الجديدة مع [[POST, PUT, PATCH]]","حسب الـ [[JSON]]، ومحتاجة [[express.json()]]"]]),
"\"عدّل عقد شقة 7 ([[params]])، وابعتلي إشعار ([[query]])، والبنود الجديدة في الورقة دي ([[body]])\".",
IC('if (req.query.notify === true)')+" عمرها ما هتتحقق: القيمة "+IC('"true"')+" نص.",
"نفس جدول [[req]] في [[Week 7]]، بس التلاتة مع بعض.",
"عايز تجيب الصفحة التانية من الـ todos. رقم الصفحة يتحط فين؟",["في params: /todos/2","في query: /todos?page=2","في body مع GET","في اسم الـ route"],"[[paging]] خيار مش عنصر. "+IC("/todos/2")+" معناها العنصر رقم 2."],
["Three places data arrives in one request",
"params says which item, query carries options, and body carries the new data.",
RX(C_THREE,[["PATCH","/todos/7?notify=true",'{"title":"Read chapter 4"}'],["PATCH","/todos/7",'{"title":"Hi"}']],240,"One request with all three")+TB(["","Answers","Type"],[["req.params","WHICH resource: part of the path","Always a string"],["req.query","Options after ?: filters, sorting, paging. Optional","Also strings"],["req.body","The new data with POST, PUT, PATCH","As in the JSON; needs express.json()"]]),
"\"Change the contract of flat 7 (params), send me a notice (query), and the new terms are on this sheet (body).\"",
"if (req.query.notify === true) is never true: the value is the text \"true\".",
"The same req table as Week 7, all three together.",
"You want the second page of todos. Where does the page number go?",["In params: /todos/2","In query: /todos?page=2","In the body of a GET","In the route's name"],"Paging is an option, not an item. /todos/2 means item number 2."],1);

PT(["إضافة عنصر: POST",
"افحص الأول، السيرفر هو اللي يعمل الـ [[id]]، ورد بـ [[201]] ومعاه العنصر الجديد.",
RX(C_POST,[["POST","/todos",'{"title":"  Study  "}'],["POST","/todos",'{"title":""}'],["POST","/todos","{}"],["GET","/todos"]],290,"جرب عنوان فاضي وعنوان بمسافات")+`<ul><li>[[Validate first]]: افحص الـ [[body]] قبل ما تلمس بياناتك.</li><li>[[201 + the new item]]: العميل يعرف الـ [[id]] على طول.</li><li>[[Server owns the id]]: ماتاخدش [[id]] من [[req.body]].</li><li>"`+IC("?.")+`" بترجع [[undefined]] لو [[title]] مش موجود بدل ما الكود يقع.</li></ul>`,
"السجل المدني هو اللي بيطلعلك الرقم القومي، مش انت اللي بتختاره.",
"تنسى [[return]] قبل [[res.status(400)]]. الكود هيكمل ويضيف العنصر ويحاول يرد مرتين: [[Cannot set headers after they are sent]].",
"[[trim()]] والفحص زي [[isValidName]] في [[Week 6]]، بس على السيرفر.",
"ليه السيرفر مابيقبلش id من العميل؟",["عشان الـ JSON مابيدعمش أرقام","عشان ممكن يتكرر أو يكتب فوق عنصر حد تاني","عشان POST مابياخدش body","عشان الـ id لازم string"],"السيرفر الوحيد اللي عارف كل الـ [[ids]] الموجودة."],
["Creating an item: POST",
"Validate first, let the server create the id, and answer 201 with the new item.",
RX(C_POST,[["POST","/todos",'{"title":"  Study  "}'],["POST","/todos",'{"title":""}'],["POST","/todos","{}"],["GET","/todos"]],290,"Try an empty title and one with spaces")+`<ul><li>Validate first: check the body before touching your data.</li><li>201 + the new item: the client learns the generated id immediately.</li><li>Server owns the id: never accept an id from req.body for a new item.</li><li>?. gives undefined when title is missing, instead of crashing.</li></ul>`,
"The civil registry issues your national ID number; you do not choose it.",
"Forgetting return before res.status(400). The code goes on, adds the item, and tries to answer twice: Cannot set headers after they are sent.",
"trim() and the check are isValidName from Week 6, now on the server.",
"Why does the server not accept an id from the client?",["JSON does not support numbers","It could be a duplicate or overwrite someone else's item","POST has no body","The id must be a string"],"Only the server knows all existing ids."],1);

PT(["تعديل: PATCH ضد PUT",
"[[PATCH]] بيغير الحقول اللي اتبعتت بس. [[PUT]] بيستبدل العنصر كله، واللي ناقص بيرجع للافتراضي.",
RX(C_PATCH,[["PATCH","/todos/7",'{"completed":true}'],["PATCH","/todos/7",'{"title":"Read chapter 4"}'],["PATCH","/todos/99",'{"title":"x"}']],290,"لاحظ إن completed فضل true بعد ما غيرنا العنوان بس")+`<p>[[Find, then 404]]: كل [[route]] فيه "[[:id]]" بيبدأ بنفس التلات خطوات: حوّل لرقم، دور، [[404]] لو مش موجود.</p>`,
"[[PATCH]]: تغير لمبة. [[PUT]]: تسلم الشقة متشطبة من جديد، واللي ماجبتوش مش هتلاقيه.",
"تنسى [[Number()]]: "+IC('7 === "7"')+" بـ [[false]] فـ [[find]] بترجع [[undefined]] وكل طلب يطلع [[404]].",
"الفرق بين "+IC("===")+" و "+IC("==")+" من [[Week 5]] هو اللي بيعمل الـ [[bug]] ده.",
"الكود بيفحص title !== undefined بدل if (req.body.title). ليه في completed بالذات ده مهم؟",["عشان الأسرع","عشان completed بييجي string","عشان false قيمة مقصودة، و if (false) كانت هتتجاهلها","عشان undefined بيعمل error"],"لو كتبت "+IC("if (req.body.completed)")+" عمرك ما هتقدر ترجعها [[false]]."],
["Updating: PATCH vs PUT",
"PATCH changes only the fields that were sent. PUT replaces the whole item, and missing fields are reset.",
RX(C_PATCH,[["PATCH","/todos/7",'{"completed":true}'],["PATCH","/todos/7",'{"title":"Read chapter 4"}'],["PATCH","/todos/99",'{"title":"x"}']],290,"Notice that completed stays true after changing only the title")+`<p>Find, then 404: every :id route starts the same way: convert to a number, find, 404 if missing.</p>`,
"PATCH: change a light bulb. PUT: hand the flat over refinished; what you did not bring is not there.",
"Forgetting Number(): 7 === \"7\" is false, so find returns undefined and every request gives 404.",
"The difference between === and == from Week 5 causes this bug.",
"The code tests !== undefined instead of if (req.body.completed). Why does it matter for completed?",["It is faster","completed arrives as a string","false is an intended value, and if (false) would ignore it","undefined causes an error"],"With if (req.body.completed) you could never set it back to false."],2);

PT(["مسح: DELETE",
"[[findIndex()]] بيجيب المكان أو [[-1]]، و [[splice()]] بيشيل. تاني مرة بتدي [[404]] مش [[crash]].",
RX(C_DEL,[["DELETE","/todos/7"],["DELETE","/todos/99"]],240,"اضغط DELETE /todos/7 مرتين ورا بعض")+`<ul><li>[[findIndex]] بيرجع [[-1]] لو مفيش: دي الـ [[404]] بتاعتك.</li><li>[[splice(index, 1)]] بيشيل العنصر ويرجعه جوه [[array]]، عشان كده `+IC("const [removed]")+`.</li><li>الرد: [[200]] ومعاه اللي اتمسح، أو [[204]] من غير [[body]].</li></ul>`,
"تلغي حجز ملغي أصلاً: الموظف يقولك \"مش موجود\"، مش السيستم يقع.",
"تنسى فحص "+IC("-1")+". ساعتها "+IC("splice(-1, 1)")+" هتمسح آخر عنصر في القايمة!",
"[[find]] بترجع العنصر، [[findIndex]] بترجع مكانه.",
"إيه الفرق في الرد بين 200 و 204 بعد DELETE؟",["204 معناها فشل","200 معاها body، و 204 من غيره","204 للـ POST بس","مفيش فرق خالص"],"[[204 = No Content]]."],
["Deleting: DELETE",
"findIndex() gives the position or -1, and splice() removes. A second delete gives 404, never a crash.",
RX(C_DEL,[["DELETE","/todos/7"],["DELETE","/todos/99"]],240,"Press DELETE /todos/7 twice")+`<ul><li>findIndex returns -1 when nothing matches: that is your 404.</li><li>splice(index, 1) removes the item and returns it inside an array, hence const [removed].</li><li>The answer is 200 with the removed item, or 204 with no body.</li></ul>`,
"Cancelling a booking that is already cancelled: the clerk says \"not found\"; the system does not crash.",
"Forgetting to test for -1. Then splice(-1, 1) deletes the last item in the list!",
"find returns the item; findIndex returns its position.",
"After DELETE, how do 200 and 204 differ?",["204 means failure","200 has a body, 204 has none","204 is only for POST","No difference at all"],"204 = No Content."],1);

PT(["الـ Middleware ودور next()",
"[[middleware]] دالة شكلها "+IC("(req, res, next)")+" بتشتغل بين وصول الـ [[request]] والرد. يا تنادي [[next()]] يا ترد.",
RX(C_LOG,[["GET","/todos"]],200,"السطر الرمادي هو اللي الـ logger طبعه في الـ terminal")+`<h3>ولو نسيت [[next()]]؟</h3>`+RX(C_HANG,[["GET","/todos"]],200,"الـ logger اشتغل، والـ route ماوصلوش الدور")+`<ul><li>نفس شكل [[express.json()]].</li><li>مناسب للحاجات اللي بتعدي على كل الـ [[routes]]: [[logging, authentication checks, request timing]].</li></ul>`,
"بوابات المطار: تفتيش، جوازات، طيارة. كل موظف يا يعديك ([[next()]]) يا يوقفك (رد).",
"\"لو نسيت [[next()]] السيرفر هيقع\". لأ: مفيش [[error]]، الطلب بيفضل معلق من غير رد.",
IC("express.json()")+" في [[Week 7]] كان [[middleware]] وانت مش واخد بالك.",
"app.use(logger) اتكتبت بعد app.get(\"/todos\"). طلب GET /todos:",["بيتسجل عادي","بيعلق","بيطلع 500","بيترد عليه من غير تسجيل"],"الـ [[route]] رد الأول، فمحدش وصل للـ [[logger]]. الترتيب مهم."],
["Middleware and next()",
"Middleware is a function shaped (req, res, next) that runs between the request arriving and the response. It either calls next() or responds.",
RX(C_LOG,[["GET","/todos"]],200,"The grey line is what the logger printed in the terminal")+`<h3>And if next() is forgotten?</h3>`+RX(C_HANG,[["GET","/todos"]],200,"The logger ran; the route never got its turn")+`<ul><li>The same shape as express.json().</li><li>Fits cross-cutting jobs: logging, authentication checks, request timing.</li></ul>`,
"Airport gates: security, passports, plane. Each officer either lets you through (next()) or stops you (a response).",
"\"If I forget next() the server crashes.\" No: there is no error; the request hangs with no response.",
"express.json() in Week 7 was already middleware.",
"app.use(logger) is written after app.get(\"/todos\"). GET /todos:",["Is logged as usual","Hangs","Gives 500","Is answered without being logged"],"The route answered first, so nothing reached the logger. Order matters."],3);

PT(["فحص قابل لإعادة الاستخدام: validateTodo",
"حط الفحص في [[middleware]] وركبه على أي [[route]]: "+IC("next()")+" كمل، ورد يعني قف.",
RX(C_VAL,[["POST","/todos",'{"title":"  Study "}'],["POST","/todos","{}"],["POST","/todos",'{"title":']],270,"آخر زرار JSON مكسور: express.json() بيرد 400 قبل ما نوصل للـ validator")+`<ul><li>[[Pipeline thinking]]: "`+IC('app.post("/todos", validateTodo, createTodoHandler)')+`" بيمشي من الشمال لليمين.</li><li>[[Testing target]]: [[valid body]] يدي [[201]]، من غير [[title]] يدي [[400]]، و [[malformed JSON]] يبقى [[handled error]].</li><li>نفس الفكرة للـ [[users, products, posts, orders]].</li></ul>`,
"فلتر مياه على الحنفية: تركبه مرة وأي مية بعده نضيفة.",
"تكتب "+IC("validateTodo()")+" بأقواس جوه [[app.post]]. كده بتشغلها فوراً من غير [[req]]. ابعت الاسم بس.",
"نفس فحص الـ [[POST]] من جزء 5، بس طلعناه بره.",
"ليه الـ middleware بيكتب req.body.title = title قبل next()؟",["عشان الـ handler ياخد العنوان بعد trim","عشان next() محتاجاها","عشان الـ status يبقى 201","عشان يمسح الـ body"],"الـ [[req]] نفسه بيعدي للي بعده، فأي تعديل بيوصل."],
["Reusable validation: validateTodo",
"Put the check in middleware and attach it to any route: next() means continue, a response means stop.",
RX(C_VAL,[["POST","/todos",'{"title":"  Study "}'],["POST","/todos","{}"],["POST","/todos",'{"title":']],270,"The last button is broken JSON: express.json() answers 400 before the validator is reached")+`<ul><li>Pipeline thinking: ${IC('app.post("/todos", validateTodo, createTodoHandler)')} runs left to right.</li><li>Testing target: valid body 201, missing title 400, malformed JSON a handled error.</li><li>The same idea validates users, products, posts and orders.</li></ul>`,
"A water filter on the tap: fit it once and all water after it is clean.",
"Writing validateTodo() with brackets inside app.post. That runs it at once with no req. Pass the name only.",
"The same check as the POST in part 5, moved out.",
"Why does the middleware set req.body.title = title before next()?",["So the handler receives the trimmed title","Because next() needs it","To make the status 201","To clear the body"],"The same req passes on, so any change arrives with it."],0);

PT(["الـ Error Handling المركزي",
"[[error handler]] واحد بأربع [[parameters]]: "+IC("(err, req, res, next)")+"، متسجل آخر حاجة. و "+IC("next(err)")+" بتنط عليه.",
RX(C_ERR,[["GET","/todos/7"],["GET","/todos/99"],["GET","/bug"]],290,"404 جاي من err.status، والـ bug بياخد 500 الافتراضي")+`<ul><li>[[Four parameters]]: كده [[Express]] بيعرفه. تلاتة بس يبقى [[middleware]] عادي.</li><li>[[next(err)]] بتعدي كل الـ [[routes]] العادية.</li><li>[[One place]]: تسجل مرة وترد بشكل واحد.</li><li>"`+IC("err.status || 500")+`": لو مفيش [[status]] يبقى [[500]].</li></ul>`,
"طوارئ المستشفى: أي قسم عنده حالة بيحولها لنفس المكان، وهناك عارفين يتصرفوا.",
"تحطه قبل الـ [[routes]]. أخطاء الـ [[routes]] اللي بعده مش هتوصله. لازم في الآخر.",
"زي [[try/catch]] مع [[fetch]] في [[Week 6]]: مكان واحد لكل الأخطاء.",
"كتبت app.use((err, req, res) => …) بتلات parameters. إيه اللي بيحصل؟",["بيشتغل كـ error handler","بيطلع syntax error","السيرفر مابيقومش","Express بيعتبره middleware عادي، فـ err فيها الـ request"],"[[Express]] بيعد الـ [[parameters]]. لازم الأربعة حتى لو مش هتستخدم [[next]]."],
["Centralized error handling",
"One error handler with four parameters, (err, req, res, next), registered last. next(err) jumps to it.",
RX(C_ERR,[["GET","/todos/7"],["GET","/todos/99"],["GET","/bug"]],290,"The 404 comes from err.status; the bug gets the default 500")+`<ul><li>Four parameters: that is how Express recognizes it. With three it is ordinary middleware.</li><li>next(err) skips all normal routes.</li><li>One place: log once and shape one consistent error response.</li><li>err.status || 500: with no status it becomes 500.</li></ul>`,
"A hospital's emergency room: any ward sends its case to the same place, where they know what to do.",
"Putting it before the routes. Errors from later routes never reach it. It must be last.",
"Like try/catch around fetch in Week 6: one place for all errors.",
"You wrote app.use((err, req, res) => …) with three parameters. What happens?",["It works as an error handler","A syntax error","The server does not start","Express treats it as normal middleware, so err holds the request"],"Express counts the parameters. All four are needed even if next is unused."],3);

PT(["السيرفر كامل في صفحة",
"كل اللي فات في ملف واحد. لو تقدر تكتبه من دماغك، أي سؤال كود على [[Week 8]] سهل.",
`<p>(من عندنا، مجمع من كود السلايدات وزودنا [[PUT]] وقراية عنصر واحد.)</p>`+RX(C_FULL,[["POST","/todos",'{"title":"Study"}'],["GET","/todos"],["GET","/todos/1"],["PUT","/todos/1",'{"title":"New"}'],["DELETE","/todos/1"],["POST","/todos",'{"title":']],330,"العب: ضيف، عدل، امسح مرتين، وابعت JSON مكسور")+`<p>(إضافي) السلايد الأول كاتب [[routers]] في العنوان بس مفيش سلايد عنها. الفكرة: `+IC("express.Router()")+` بيجمع [[routes]] كل [[resource]] في ملف لوحده، وبعدين `+IC('app.use("/todos", todosRouter)')+`.</p>`,
"ذاكره كهيكل: [[json, logger, routes, error handler, listen]].",
"البيانات في [[array]] بتضيع مع كل [[restart]]. ده مش [[bug]] في الكود، دي حدود الـ [[array]]، وحلها [[Week 9]].",
"الترتيب بتاع [[Week 7]]: [[import, middleware, routes, listen]]، وزاد عليه [[error handler]] قبل [[listen]].",
"في السيرفر ده، POST بـ JSON مكسور. مين اللي بيرد؟",["validateTodo","route الـ POST","الـ error handler، لأن express.json() نادى next(err)","محدش، بيعلق"],"الخطأ حصل في أول [[middleware]]، فنط على [[handler]] الأخطاء."],
["The complete server on one page",
"Everything so far in one file. If you can write it from memory, any Week 8 coding question is easy.",
`<p>(Ours: assembled from the slides' code, plus PUT and reading one item.)</p>`+RX(C_FULL,[["POST","/todos",'{"title":"Study"}'],["GET","/todos"],["GET","/todos/1"],["PUT","/todos/1",'{"title":"New"}'],["DELETE","/todos/1"],["POST","/todos",'{"title":']],330,"Play: add, change, delete twice, and send broken JSON")+`<p>(Extra) The title slide lists routers, but no slide covers them. The idea: ${IC("express.Router()")} groups each resource's routes in its own file, then ${IC('app.use("/todos", todosRouter)')}.</p>`,
"Study it as a skeleton: json, logger, routes, error handler, listen.",
"Data in an array is lost at every restart. That is not a bug in the code but the limit of an array; Week 9 solves it.",
"Week 7's order, import, middleware, routes, listen, with an error handler added before listen.",
"In this server, a POST arrives with broken JSON. Who answers?",["validateTodo","The POST route","The error handler, because express.json() called next(err)","Nobody; it hangs"],"The error happened in the first middleware, so it jumped to the error handler."],2);

const RS=[["GET /todos/7","Y","اسم و [[id]].","A noun and an id."],["POST /createTodo","N","الفعل في الـ [[URL]].","A verb in the URL."],["DELETE /todos/7","Y","الـ [[method]] هو الفعل.","The method is the verb."],["GET /deleteTodo?id=7","N","[[GET]] للقراية بس.","GET is only for reading."],["PATCH /users/3","Y","تعديل جزئي.","A partial update."],["POST /todos/delete/7","N","استخدم [[DELETE]].","Use DELETE."],["GET /products?sort=price","Y","الترتيب خيار في [[query]].","Sorting is an option in the query."]];
const CD=[["POST /todos  { \"title\": \"Study\" }","201","اتخلق.","Created."],["POST /todos  { \"title\": \"\" }","400","[[body]] غلط.","An invalid body."],["GET /todos/99 (missing)","404","مش موجود.","Not found."],["GET /todos (empty list)","200","[[array]] فاضية نجاح.","An empty array is a success."],["PATCH /todos/7  { \"completed\": true }","200","اتعدل.","Updated."],["TypeError inside a route","500","غلطة السيرفر.","The server's fault."],["DELETE /todos/7 for the second time","404","اتمسح قبل كده.","Already removed."]];
const IT=(l,k)=>l.map(x=>({t:`<code dir="ltr">${escH(x[0])}</code>`,a:x[1],why:x[k]}));
const LECTURE=EX({key:"web-programming/08",title:"Web Programming - Week 8",course:CRS,number:8,
meta:META("Week 8","REST APIs &amp; Middleware","CSC3101 Week 8 slides"),parts:{ar:AR,en:EN},
drills:{rest:{choices:[{v:"Y",label:"RESTful"},{v:"N",label:{ar:"لأ",en:"No"}}],ar:IT(RS,2),en:IT(RS,3)},
code:{choices:["200","201","400","404","500"].map(v=>({v,label:v})),ar:IT(CD,2),en:IT(CD,3)}},
final:{ar:[
{text:"الـ REST request لمسح منتج 3:",opts:["GET /products/3/delete","DELETE /products/3","POST /deleteProduct","DELETE /products?all"],correct:1,part:"p1",why:"اسم و [[method]]."},
{text:"أنهي رد فشل شكله صح؟",opts:["200 مع { error }","نص \"no\"","404 مع { error: \"Todo not found\" }","404 مع HTML"],correct:2,part:"p2",why:"كود وشكل ثابت."},
{text:"GET /todos والقايمة فاضية:",opts:["200 و []","404","204","400"],correct:0,part:"p3",why:"الطلب نجح."},
{text:"typeof req.query.page في /todos?page=2:",opts:["number","boolean","object","string"],correct:3,part:"p4",why:"[[query]] دايماً [[strings]]."},
{text:"في POST، نسيت return قبل res.status(400).json(...):",opts:["الكود بيقف لوحده","بيكمل ويحاول يرد تاني فيطلع error","بيرد 201 بس","مفيش فرق"],correct:1,part:"p5",why:"[[res.json]] مش بيوقف الدالة."},
{text:"PUT /todos/7 بالـ body: title بس. completed هتبقى:",opts:["زي ما كانت","undefined دايماً","راجعة للقيمة الافتراضية","error 500"],correct:2,part:"p6",why:"[[PUT]] = العنصر كله."},
{text:"todos.find(t => t.id === req.params.id) بترجع undefined دايماً. السبب:",opts:["رقم قدام string مع ===","find مابتشتغلش","الـ id سالب","ناقص await"],correct:0,part:"p6",why:"حول بـ [[Number()]]."},
{text:"findIndex رجعت -1 وماتفحصتش، وبعدها splice(-1, 1):",opts:["مفيش حاجة بتتمسح","error","بيتمسح أول عنصر","بيتمسح آخر عنصر"],correct:3,part:"p7",why:"الرقم السالب بيعد من الآخر."},
{text:"middleware مانداش next() ومابعتش رد:",opts:["404","الطلب بيعلق","500","Express بينادي next لوحده"],correct:1,part:"p8",why:"مفيش رد."},
{text:"أنهي سطر بيركب validator صح؟",opts:["app.post(\"/x\", validate(), h)","app.post(validate, \"/x\", h)","app.post(\"/x\", validate, h)","app.post(\"/x\", h, validate)"],correct:2,part:"p9",why:"الاسم من غير أقواس، وقبل الـ [[handler]]."},
{text:"Express بيعرف الـ error handler من:",opts:["أربع parameters","اسمه","مكانه في فولدر","كلمة catch"],correct:0,part:"p10",why:"[[(err, req, res, next)]]."},
{text:"route رمى error من غير status. الـ handler بتاع السلايد يرد:",opts:["404","400","200","500"],correct:3,part:"p10",why:"[[err.status || 500]]."},
{text:"مكان الـ error handler:",opts:["أول الملف","بعد كل الـ routes","جوه كل route","قبل express.json()"],correct:1,part:"p10",why:"آخر حاجة."}],
en:[
{text:"The RESTful request to delete product 3:",opts:["GET /products/3/delete","DELETE /products/3","POST /deleteProduct","DELETE /products?all"],correct:1,part:"p1",why:"A noun and a method."},
{text:"Which failure response is well shaped?",opts:["200 with { error }","The text \"no\"","404 with { error: \"Todo not found\" }","404 with HTML"],correct:2,part:"p2",why:"The code and a fixed shape."},
{text:"GET /todos when the list is empty:",opts:["200 and []","404","204","400"],correct:0,part:"p3",why:"The request succeeded."},
{text:"typeof req.query.page for /todos?page=2:",opts:["number","boolean","object","string"],correct:3,part:"p4",why:"query values are always strings."},
{text:"In POST you forgot return before res.status(400).json(...):",opts:["The code stops by itself","It continues, answers again, and errors","It answers only 201","No difference"],correct:1,part:"p5",why:"res.json does not end the function."},
{text:"PUT /todos/7 with only a title in the body. completed becomes:",opts:["What it was","Always undefined","Reset to its default","A 500 error"],correct:2,part:"p6",why:"PUT = the whole item."},
{text:"todos.find(t => t.id === req.params.id) always gives undefined. Why?",opts:["A number against a string with ===","find does not work","The id is negative","await is missing"],correct:0,part:"p6",why:"Convert with Number()."},
{text:"findIndex returned -1, nobody checked, then splice(-1, 1):",opts:["Nothing is removed","An error","The first item is removed","The last item is removed"],correct:3,part:"p7",why:"A negative index counts from the end."},
{text:"Middleware neither calls next() nor responds:",opts:["404","The request hangs","500","Express calls next itself"],correct:1,part:"p8",why:"There is no response."},
{text:"Which line attaches a validator correctly?",opts:["app.post(\"/x\", validate(), h)","app.post(validate, \"/x\", h)","app.post(\"/x\", validate, h)","app.post(\"/x\", h, validate)"],correct:2,part:"p9",why:"The name without brackets, before the handler."},
{text:"Express recognizes an error handler by:",opts:["Four parameters","Its name","Its folder","The word catch"],correct:0,part:"p10",why:"(err, req, res, next)."},
{text:"A route throws an error with no status. The slide's handler answers:",opts:["404","400","200","500"],correct:3,part:"p10",why:"err.status || 500."},
{text:"Where the error handler goes:",opts:["At the top of the file","After all routes","Inside each route","Before express.json()"],correct:1,part:"p10",why:"Last."}]},
keyPoints:{ar:["[[URL]] اسم، والـ [[method]] فعل.","[[POST 201/400]] · [[GET 200/404]] · [[PATCH, PUT 200/400/404]] · [[DELETE 200 or 204/404]] · [[bug 500]].","[[PATCH]] بعض الحقول · [[PUT]] العنصر كله.","أي "+IC(":id")+": [[Number()]]، دور، [[404]].","[[middleware]]: يا [[next()]] يا رد. غير كده الطلب بيعلق.","[[error handler]] بأربع [[parameters]] وآخر حاجة.","[[return]] مع كل رد مبكر."],
en:["The URL is a noun, the method is the verb.","POST 201/400 · GET 200/404 · PATCH, PUT 200/400/404 · DELETE 200 or 204/404 · bug 500.","PATCH some fields · PUT the whole item.","Any :id route: Number(), find, 404.","Middleware: next() or a response. Otherwise the request hangs.","The error handler has four parameters and comes last.","return with every early response."]},
glossary:[["REST","أسلوب تصميم APIs حوالين resources","A style for APIs built around resources"],["Resource","الحاجة اللي الـ API بيتعامل معاها","The thing an API works with"],["Endpoint","method و URL","A method plus a URL"],["CRUD","إضافة وقراية وتعديل ومسح","Create, read, update, delete"],["PUT","استبدال كامل","Replaces the whole resource"],["PATCH","تعديل جزئي","Updates some fields"],["Middleware","دالة في الطريق بين الطلب والرد","A function between request and response"],["next()","كمل للي بعده","Hand off to the next function"],["next(err)","نط على error handler","Jump to the error handler"],["findIndex","مكان العنصر أو -1","The item's position or -1"],["splice","بيشيل من array","Removes from an array"]]
});
