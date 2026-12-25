/* Web & Network Programming (CSC3101) · Final review, Weeks 1-9. Sources: CSC3101 Week 1-9 lectures, Labs 6-7, revision sheet, midterm. */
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
const EL=s=>`<span dir="ltr" style="display:block;text-align:left">${s}</span>`;
const CB=s=>`<code dir="ltr" style="display:block;white-space:pre-wrap;text-align:left;margin:6px 0;line-height:1.55">${escH(s)}</code>`;
const J_BACK=`// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const Todo = mongoose.model("Todo", new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  completed: { type: Boolean, default: false }
}, { timestamps: true }));

app.get("/todos", async (req, res, next) => {
  try {
    res.json(await Todo.find().sort({ createdAt: -1 }));
  } catch (err) { next(err); }
});

app.post("/todos", async (req, res, next) => {
  try {
    const todo = await Todo.create({ title: req.body.title });
    res.status(201).json(todo);
  } catch (err) { next(err); }
});

app.use((err, req, res, next) => {
  const bad = err.name === "ValidationError" || err.name === "CastError";
  res.status(bad ? 400 : 500)
    .json({ error: bad ? err.message : "Server error" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(3000))
  .catch(err => { console.error(err.message); process.exit(1); });`;
const J_FRONT=`// public/script.js
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const response = await fetch("/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });
  const data = await response.json();
  if (!response.ok) {
    msg.textContent = data.error;
    return;
  }
  const li = document.createElement("li");
  li.textContent = data.title;
  list.prepend(li);
});`;

PT(["رحلة الطلب: من الزرار للـ Database وبالعكس",
"كل الكورس في سطر واحد: [[form → fetch → route → model → MongoDB → JSON → DOM]].",
`<h3>المتصفح</h3>`+PC(J_FRONT)+`<h3>السيرفر</h3>`+PC(J_BACK)+TB(["الخطوة","الأسبوع"],[["[[HTML form, CSS]]","2, 3, 4"],["[[submit, preventDefault]]","5"],["[[fetch, JSON.stringify, await]]","6"],["[[Express, express.json()]]","7"],["[[POST → 201, error handler]]","8"],["[[Schema, Todo.create]]","9"]])+`<p>الكود ده تجميعنا إحنا من أكواد السلايدات.</p>`,
"زي طلب في مطعم: الورقة ([[form]])، الجرسون ([[fetch]])، الشباك ([[route]])، الطباخ ([[model]])، المخزن ([[database]])، والرجوع بنفس الطريق.",
"تحفظ كل أسبوع جزيرة لوحده. سؤال الـ [[final]] ممكن يجيب كود من أسبوعين.",
"كل سطر هنا ليه صفحة كاملة في الأسابيع.",
"العنوان وصل السيرفر فاضي \"\". أول مكان هيرفضه في الكود ده:",["express.json()","الـ schema: required","express.static","mongoose.connect"],"[[ValidationError → 400]]."],
["A request's journey: button to database and back",
"The whole course in one line: form → fetch → route → model → MongoDB → JSON → DOM.",
`<h3>Browser</h3>`+PC(J_FRONT)+`<h3>Server</h3>`+PC(J_BACK)+TB(["Step","Week"],[["HTML form, CSS","2, 3, 4"],["submit, preventDefault","5"],["fetch, JSON.stringify, await","6"],["Express, express.json()","7"],["POST = 201, error handler","8"],["Schema, Todo.create","9"]])+`<p>This code is our assembly of the slides' snippets.</p>`,
"A restaurant order: the slip (form), the waiter (fetch), the hatch (route), the cook (model), the store room (database), and back the same way.",
"Learning each week as an island. A final question can use code from two weeks.",
"Every line here has a full page in the weekly notes.",
"The title reaches the server as an empty \"\". The first place in this code that rejects it:",["express.json()","the schema: required","express.static","mongoose.connect"],"ValidationError = 400."],1);

PT(["الويب والبروتوكولات (Week 1)",
"[[DNS]] الأول، بعده [[TCP/IP]]، وفوقهم [[HTTP]].",
TB(["[[Protocol]]","شغلته"],[["[[HTTP]]","صفحات الويب"],["[[DNS]]","اسم الدومين لـ [[IP]]"],["[[TCP]]","توصيل مضمون ومرتب"],["[[IP]]","عنونة وتوجيه"],["[[SMTP]]","إرسال إيميل"],["[[FTP]]","نقل ملفات"]])+`<ol><li>تكتب الـ [[URL]].</li><li>[[DNS]] بيجيب الـ [[IP]].</li><li>[[HTTP request]].</li><li>[[HTTP response]].</li><li>المتصفح يرسم.</li></ol>`+TB(["","معناه"],[["[[URL]]","مكان + طريقة الوصول"],["[[URN]]","اسم من غير مكان"],["[[Website / application]]","قراية / تفاعل"]]),
"الـ [[DNS]] زي ما تدور على اسم صاحبك في الموبايل عشان تلاقي رقمه.",
"\"الويب = الإنترنت\". الإنترنت الشبكة، والويب خدمة عليها.",
"أول خطوة في الرحلة اللي فوق.",
"بعت إيميل، ونزلت ملف من سيرفر ملفات. البروتوكولين بالترتيب:",["FTP, SMTP","HTTP, DNS","SMTP, FTP","SMTP, DNS"],"[[mail → SMTP]]."],
["The Web and its protocols (Week 1)",
"DNS first, then TCP/IP, with HTTP on top.",
TB(["Protocol","Job"],[["HTTP","Web pages"],["DNS","Domain name to IP"],["TCP","Reliable, ordered delivery"],["IP","Addressing and routing"],["SMTP","Sending email"],["FTP","Transferring files"]])+`<ol><li>You type the URL.</li><li>DNS gives the IP.</li><li>HTTP request.</li><li>HTTP response.</li><li>The browser renders.</li></ol>`+TB(["","Meaning"],[["URL","Location + how to get there"],["URN","A name with no location"],["Website / application","Read / interact"]]),
"DNS is looking up a friend's name in your phone to find the number.",
"\"The Web = the Internet.\" The Internet is the network; the Web is a service on it.",
"The first step of the journey above.",
"You send an email, then download from a file server. The two protocols in order:",["FTP, SMTP","HTTP, DNS","SMTP, FTP","SMTP, DNS"],"Mail = SMTP."],2);

PT(["الـ HTML والـ Forms (Weeks 2–3)",
"[[semantic]] للمعنى، و [[alt]] للصور، و [[name / id / for / method]] للفورم.",
TB(["العنصر أو الخاصية","احفظ"],[[IC("<header> <nav> <main> <footer>"),"فوق، قايمة، محتوى، تحت"],[IC("alt=\"\""),"لصورة الزينة بس"],[IC("<br> <img> <input>"),"[[void]]: مابتتقفلش"],[IC("&lt; &gt; &amp; &nbsp;"),"< و > و & ومسافة"],[IC("name"),"اللي بيتبعت"],[IC("id + for"),"ربط الـ [[label]]"],[IC("same name"),"[[radio]] واحد بس"],[IC("rowspan / colspan"),"صفوف / أعمدة"],[IC("scope"),"[[th]] لعمود ولا لصف"],[IC("multipart/form-data + post"),"رفع ملف"]].map(r=>[r[0],r[1].replace("< و > و &","&lt; و &gt; و &amp;")]))+TB(["[[GET]]","[[POST]]"],[["البيانات في الـ [[URL]]","في الـ [[body]]"],["بحث، ينفع [[bookmark]]","باسورد، تسجيل، ملف"]]),
"[[GET]] كارت بوستال، و [[POST]] ظرف مقفول.",
"\"[[POST]] بيشفر\". لأ، بس مش في الـ [[URL]]. التشفير [[HTTPS]].",
"[[form]] هي بداية الرحلة.",
"صف في جدول 4 أعمدة، وفوقه خليتين rowspan=\"2\". محتاج:",["4 td","3 td","1 td","2 td"],IC("4 - 2")],
["HTML and forms (Weeks 2–3)",
"Semantic elements for meaning, alt for images, and name / id / for / method for forms.",
TB(["Element or attribute","Remember"],[[IC("<header> <nav> <main> <footer>"),"top, menu, content, bottom"],[IC("alt=\"\""),"decorative images only"],[IC("<br> <img> <input>"),"void: never closed"],[IC("&lt; &gt; &amp; &nbsp;"),"&lt;, &gt;, &amp; and a space"],[IC("name"),"what is sent"],[IC("id + for"),"links the label"],[IC("same name"),"only one radio"],[IC("rowspan / colspan"),"rows / columns"],[IC("scope"),"th for a column or a row"],[IC("multipart/form-data + post"),"file upload"]])+TB(["GET","POST"],[["Data in the URL","In the body"],["Search, can be bookmarked","Password, sign-up, file"]]),
"GET is a postcard; POST is a sealed envelope.",
"\"POST encrypts.\" No, it is only not in the URL. Encryption is HTTPS.",
"The form is where the journey starts.",
"A row in a 4-column table has two rowspan=\"2\" cells above it. It needs:",["4 td","3 td","1 td","2 td"],"4 − 2."],3);

PT(["الـ CSS والـ Layout (Week 4)",
"احسب الصندوق، رتب القوة، واختار [[flex]] ولا [[grid]].",
`<p>[[content-box]]: العرض + `+IC("2×padding + 2×border")+`. [[border-box]]: العرض زي ما هو.</p>`+TB(["القوة","المثال"],[["[[inline]] الأقوى",IC("style=\"...\"")],["[[id]] (1,0,0)",IC("#note")],["[[class, :hover]] (0,1,0)",IC(".info.big")],["[[element]] (0,0,1)",IC("p")]])+TB(["[[Flex]] صف أو عمود","[[Grid]] صفوف وأعمدة"],[[IC("justify-content")+" الأساسي",IC("repeat(3, 1fr)")],[IC("align-items")+" العكسي",IC("gap")]])+PC(`/* mobile-first */
.gallery { display: grid; grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}`)+`<h3>احسب العرض (من غير margin)</h3><div class="drill" data-drill="box"></div>`,
"[[specificity]] زي الرتب: لواء واحد أقوى من مية عسكري.",
"آخر قاعدة بتكسب دايماً. لأ، بس لو القوة متساوية.",
"سؤالين في الـ [[midterm]] من هنا.",
"شاشة 768px بالظبط و @media (min-width: 768px):",["بتتطبق","مابتتطبقش","على الموبايل بس","محتاجة JavaScript"],"[[min]] شاملة الرقم نفسه."],
["CSS and layout (Week 4)",
"Compute the box, rank the strength, and choose flex or grid.",
`<p>content-box: width + 2×padding + 2×border. border-box: the width as written.</p>`+TB(["Strength","Example"],[["inline, strongest",IC("style=\"...\"")],["id (1,0,0)",IC("#note")],["class, :hover (0,1,0)",IC(".info.big")],["element (0,0,1)",IC("p")]])+TB(["Flex: a row or a column","Grid: rows and columns"],[[IC("justify-content")+" main axis",IC("repeat(3, 1fr)")],[IC("align-items")+" cross axis",IC("gap")]])+PC(`/* mobile-first */
.gallery { display: grid; grid-template-columns: 1fr; }
@media (min-width: 768px) {
  .gallery { grid-template-columns: repeat(3, 1fr); }
}`)+`<h3>Compute the width (without margin)</h3><div class="drill" data-drill="box"></div>`,
"Specificity is like ranks: one general outranks a hundred soldiers.",
"The last rule always wins. No, only when the strength is equal.",
"Two midterm questions come from here.",
"A screen of exactly 768px and @media (min-width: 768px):",["It applies","It does not apply","Only on phones","It needs JavaScript"],"min includes the number itself."],0);

PT(["الـ JavaScript: توقع الناتج (Week 5)",
"[[+]] مع نص بيلزق، [[===]] بتقارن النوع، و [[let / const]] جوه الـ [[block]].",
`<div class="drill" data-drill="out"></div>`+TB(["الموقف","النتيجة"],[["دالة من غير [[return]]","[[undefined]]"],["تغيير [[const]]","[[TypeError]]"],["متغير بره مكانه","[[ReferenceError]]"],["[[case]] من غير [[break]]","بيكمل في اللي بعده"],["[[querySelectorAll]]","قايمة، لازم [[forEach]]"],["[[querySelector]] مالقاش","[[null]]"]]),
"[[let]] جوه [[block]] زي كلام جوه أوضة: بره محدش سامع.",
"ترجع من [[console.log]] قيمة. الطباعة مش [[return]].",
"[[textContent]] و [[preventDefault]] في كود الرحلة.",
"الأأمن لعرض اسم كتبه مستخدم:",["innerHTML","document.write","textContent","eval"],"مابيتنفذش كـ [[HTML]]."],
["JavaScript: predict the output (Week 5)",
"+ with a string joins, === compares types too, and let / const live inside their block.",
`<div class="drill" data-drill="out"></div>`+TB(["Situation","Result"],[["A function without return","undefined"],["Changing a const","TypeError"],["A variable outside its place","ReferenceError"],["case without break","Continues into the next case"],["querySelectorAll","A list: use forEach"],["querySelector finds nothing","null"]]),
"let inside a block is talk inside a room: nobody outside hears it.",
"Treating console.log as return. Printing is not returning.",
"textContent and preventDefault appear in the journey's code.",
"The safest way to show a name typed by a user:",["innerHTML","document.write","textContent","eval"],"It is not executed as HTML."],2);

PT(["الـ HTTP والـ fetch (Week 6)",
"الـ [[method]] بيقول تعمل إيه، والـ [[status]] بيقول حصل إيه، و [[fetch]] محتاجة [[await]] مرتين.",
TB(["الكود","إمتى"],[["[[200]]","تمام"],["[[201]]","اتعمل"],["[[204]]","تمام ومفيش محتوى"],["[[400]]","البيانات غلط"],["[[401]]","مش عامل [[login]]"],["[[403]]","معروف بس ممنوع"],["[[404]]","مش موجود"],["[[409]]","متكرر"],["[[500]]","السيرفر وقع"]])+`<h3>أنهي كود؟</h3><div class="drill" data-drill="st"></div>`+TB(["","[[JSON]]","[[JS object]]"],[["المفاتيح","بتنصيص مزدوج","ممكن من غير"],["فاصلة في الآخر","ممنوعة","عادي"],["تحويل",IC("JSON.parse(text)"),IC("JSON.stringify(obj)")]])+TB(["[[Timer]]",""],[[IC("setTimeout(f, 2000)"),"مرة بعد ثانيتين"],[IC("const id = setInterval(f, 1000)"),"كل ثانية"],[IC("clearInterval(id)"),"يوقف"]]),
"[[401]]: البواب مايعرفكش. [[403]]: عارفك ومانعك.",
"تستنى [[catch]] يمسك [[404]]. افحص [[response.ok]].",
"نفس الأكواد هترجع في [[REST]].",
"const data = await fetch(url); وبعدها data.name. الناتج:",["الاسم","undefined، لأن ده الـ response مش البيانات","error في fetch","null"],"ناقص [[await response.json()]]."],
["HTTP and fetch (Week 6)",
"The method says what to do, the status says what happened, and fetch needs two awaits.",
TB(["Code","When"],[["200","OK"],["201","Created"],["204","OK, no content"],["400","Bad data"],["401","Not logged in"],["403","Known but not allowed"],["404","Not there"],["409","Duplicate"],["500","The server failed"]])+`<h3>Which code?</h3><div class="drill" data-drill="st"></div>`+TB(["","JSON","JS object"],[["Keys","In double quotes","Quotes optional"],["Trailing comma","Not allowed","Fine"],["Convert",IC("JSON.parse(text)"),IC("JSON.stringify(obj)")]])+TB(["Timer",""],[[IC("setTimeout(f, 2000)"),"once, after 2 seconds"],[IC("const id = setInterval(f, 1000)"),"every second"],[IC("clearInterval(id)"),"stops it"]]),
"401: the doorman does not know you. 403: they know you and refuse.",
"Waiting for catch to catch a 404. Check response.ok.",
"The same codes return in REST.",
"const data = await fetch(url); then data.name. The result:",["The name","undefined, because this is the response, not the data","An error in fetch","null"],"await response.json() is missing."],1);

PT(["الـ Node والـ Express (Week 7 + Labs 6–7)",
"[[Node]] بيشغل [[JS]] بره المتصفح، و [[Express]] بيرتب الـ [[routes]].",
TB(["منين","مثال","القيمة"],[[IC("req.params.id"),IC("/products/42"),"\"42\""],[IC("req.query.sort"),IC("?sort=price"),"\"price\""],[IC("req.body.title"),"[[JSON body]] + "+IC("express.json()"),"\"Study\""]])+TB(["الأمر","بيعمل"],[[IC("npm init -y"),"[[package.json]]"],[IC("npm install express"),"في المشروع"],[IC("npm install --save-dev nodemon"),"للتطوير بس"],[IC("npm install"),"يرجع [[node_modules]]"],[IC("npm run dev"),"سكريبت من [[package.json]]"]])+`<p>[[Modules]]: "`+IC("module.exports = { add }")+`" ثم "`+IC("require(\"./math\")")+`". الملف بيشتغل مرة واحدة ([[caching]]).</p><p>ترتيب الـ [[event loop]]: [[sync, nextTick, promises, timers, I/O, check, close]].</p><h3>الناتج بالترتيب؟</h3><div class="drill" data-drill="ev"></div>`,
"[[params]] رقم الشقة، و [[query]] ملاحظات للبواب، و [[body]] اللي جوه الطرد.",
"[[require(\"math\")]] من غير "+IC("./")+": هيدور في [[node_modules]].",
"أول نص في سيرفر الرحلة.",
"أنهي سطر لازم يبقى قبل app.post؟",["app.listen","error handler","404 middleware","app.use(express.json())"],"عشان [[req.body]] تتقري."],
["Node and Express (Week 7 + Labs 6–7)",
"Node runs JS outside the browser, and Express organizes the routes.",
TB(["From","Example","Value"],[[IC("req.params.id"),IC("/products/42"),"\"42\""],[IC("req.query.sort"),IC("?sort=price"),"\"price\""],[IC("req.body.title"),"JSON body + "+IC("express.json()"),"\"Study\""]])+TB(["Command","Does"],[[IC("npm init -y"),"package.json"],[IC("npm install express"),"into the project"],[IC("npm install --save-dev nodemon"),"development only"],[IC("npm install"),"restores node_modules"],[IC("npm run dev"),"a script from package.json"]])+`<p>Modules: ${IC("module.exports = { add }")} then ${IC("require(\"./math\")")}. The file runs once (caching).</p><p>Event loop order: sync, nextTick, promises, timers, I/O, check, close.</p><h3>Output order?</h3><div class="drill" data-drill="ev"></div>`,
"params is the flat number, query is notes for the doorman, body is what is in the parcel.",
"require(\"math\") without ./ looks in node_modules.",
"The first half of the journey's server.",
"Which line must come before app.post?",["app.listen","error handler","404 middleware","app.use(express.json())"],"So that req.body can be read."],3);

PT(["الـ REST والـ Middleware (Week 8)",
"الـ [[URL]] اسم، والـ [[method]] فعل. وكل [[middleware]] يا يرد يا [[next()]].",
TB(["[[CRUD]]","[[Request]]","نجاح","غلط"],[["[[Read all]]",IC("GET /todos"),"200",""],["[[Read one]]",IC("GET /todos/7"),"200","404"],["[[Create]]",IC("POST /todos"),"201","400"],["[[Update]]",IC("PATCH /todos/7"),"200","404 / 400"],["[[Replace]]",IC("PUT /todos/7"),"200","404 / 400"],["[[Delete]]",IC("DELETE /todos/7"),"204","404"]])+`<h3>ترتيب الملف</h3><ol><li>[[logger]]</li><li>[[express.json()]]</li><li>[[routes]]</li><li>[[404]]</li><li>[[error handler (err, req, res, next)]]</li></ol><h3>أنهي طلب صح REST؟</h3><div class="drill" data-drill="rest"></div>`,
"تفتيش المطار: يا تعدي للي بعده، يا ترجع.",
"[[PUT]] و [[PATCH]] زي بعض. [[PUT]] لو نسيت حقل بيضيع.",
"نفس الـ [[routes]] هتتحول لـ [[Mongoose]] تحت.",
"DELETE /todos/7 مرتين ورا بعض. الردود:",["204 ثم 204","204 ثم 404","404 ثم 204","500 ثم 404"],"التانية مالقتوش."],
["REST and middleware (Week 8)",
"The URL is a noun and the method a verb. Every middleware either responds or calls next().",
TB(["CRUD","Request","Success","Error"],[["Read all",IC("GET /todos"),"200",""],["Read one",IC("GET /todos/7"),"200","404"],["Create",IC("POST /todos"),"201","400"],["Update",IC("PATCH /todos/7"),"200","404 / 400"],["Replace",IC("PUT /todos/7"),"200","404 / 400"],["Delete",IC("DELETE /todos/7"),"204","404"]])+`<h3>Order in the file</h3><ol><li>logger</li><li>express.json()</li><li>routes</li><li>404</li><li>error handler (err, req, res, next)</li></ol><h3>Is the request RESTful?</h3><div class="drill" data-drill="rest"></div>`,
"Airport checks: you go on to the next one or you are sent back.",
"Treating PUT and PATCH as the same. With PUT, a forgotten field is lost.",
"The same routes become Mongoose below.",
"DELETE /todos/7 twice in a row. The answers:",["204 then 204","204 then 404","404 then 204","500 then 404"],"The second finds nothing."],1);

PT(["الـ MongoDB والـ Mongoose (Week 9)",
"[[Schema]] يوصف، [[Model]] يشتغل، وكل نداء قبله [[await]].",
TB(["عايز","السطر"],[["كله، الأحدث الأول",IC("await Todo.find().sort({ createdAt: -1 })")],["واحد بالـ [[id]]",IC("await Todo.findById(id)")],["تضيف",IC("await Todo.create({ title: \"Study\" })")],["تعدل وترجع الجديد",IC("await Todo.findByIdAndUpdate(id, data, { new: true })")],["تمسح",IC("await Todo.findByIdAndDelete(id)")],["أي واحد من قايمة",IC("Todo.find({ priority: { $in: [\"high\", \"medium\"] } })")],["بيانات المستخدم كمان",IC(".populate(\"owner\", \"name email\")")]])+TB(["الغلطة","الكود"],[["[[ValidationError]]: قاعدة فشلت","400"],["[[CastError]]: [[id]] شكله غلط","400"],["[[11000]]: متكرر","409"],["[[null]]: مش موجود","404 بإيدك"]])+TB(["[[Embed]]","[[Reference]]"],[["تبع واحد وصغير","مشترك أو بيكبر"],["عنوان، 3 [[tags]]","[[comments, orders, author]]"]]),
"[[Schema]] شروط القبول، و [[Model]] شباك التقديم.",
"[[if (!todos)]] بعد [[find]]. الـ [[array]] الفاضية [[truthy]].",
"مكان الـ [[array]] بتاع [[Week 8]].",
"أنهي ترتيب للتشغيل؟",["listen, dotenv, connect","connect, listen, dotenv","dotenv, connect, listen","dotenv, listen, connect"],"الأسرار، ثم الاتصال، ثم الباب."],
["MongoDB and Mongoose (Week 9)",
"The schema describes, the model works, and every call needs await.",
TB(["You want","The line"],[["All, newest first",IC("await Todo.find().sort({ createdAt: -1 })")],["One by id",IC("await Todo.findById(id)")],["Add",IC("await Todo.create({ title: \"Study\" })")],["Update and get the new version",IC("await Todo.findByIdAndUpdate(id, data, { new: true })")],["Delete",IC("await Todo.findByIdAndDelete(id)")],["Any of a list",IC("Todo.find({ priority: { $in: [\"high\", \"medium\"] } })")],["The user's data too",IC(".populate(\"owner\", \"name email\")")]])+TB(["Problem","Code"],[["ValidationError: a rule failed","400"],["CastError: badly shaped id","400"],["11000: duplicate","409"],["null: not there","404, by you"]])+TB(["Embed","Reference"],[["Belongs to one, small","Shared or growing"],["address, 3 tags","comments, orders, author"]]),
"The schema is the admission rules, the model is the admission desk.",
"if (!todos) after find. An empty array is truthy.",
"It takes the place of Week 8's array.",
"Which startup order?",["listen, dotenv, connect","connect, listen, dotenv","dotenv, connect, listen","dotenv, listen, connect"],"Secrets, then the connection, then the door."],2);

PT(["طلع الغلطة: 10 سطور من كل الأسابيع",
"اقرا السطر، سمّي الغلطة، واكتب التصحيح. ده أكتر شكل سؤال متكرر.",
`<div class="drill" data-drill="bug"></div>`,
"مراجع حسابات: مابيقراش القصة، بيدور على الرقم الغلط.",
"تكتب \"السطر غلط\" من غير التصحيح.",
"كل غلطة ليها جزء فوق.",
"الأحسن في إجابة \"find the mistake\":",["رقم السطر + السطر بعد التصحيح","شرح طويل للموضوع","رقم السطر بس","إعادة كتابة الملف كله"],"ده اللي الـ [[Model Answer]] عمله."],
["Find the mistake: 10 lines from every week",
"Read the line, name the mistake, write the correction. This is the most repeated question type.",
`<div class="drill" data-drill="bug"></div>`,
"An auditor does not read the story; they look for the wrong number.",
"Writing \"the line is wrong\" without the correction.",
"Each mistake has a part above.",
"The best answer to \"find the mistake\":",["Line number + the corrected line","A long explanation of the topic","The line number only","Rewriting the whole file"],"That is what the model answer did."],0);

const mk=(l,k)=>l.map(x=>({t:EL(CB(x[0])),a:x[1],why:x[k]}));
const BX=[["width: 200px; padding: 10px; border: 5px;  /* content-box */","230","200 + 20 + 10"],["width: 200px; padding: 10px; border: 5px;  /* border-box */","200","[[border-box]]","border-box"],["width: 250px; padding: 15px; border: 5px;  /* content-box */","290","250 + 30 + 10"],["width: 180px; padding: 20px; border: 5px;  /* content-box */","230","180 + 40 + 10"]].map(x=>[x[0],x[1],x[2],x[3]||x[2]]);
const OU=[["console.log(\"10\" + 5)","105","لزق","Joined"],["console.log(\"10\" * 5)","50","حساب","Calculated"],["console.log(\"5\" === 5)","false","نوع مختلف","Different types"],["console.log(\"5\" == 5)","true","بيحول الأول","Converts first"],["function f() { 5; }\nconsole.log(f())","undefined","مفيش [[return]]","No return"],["console.log(1 + 2 + \"3\")","33","3 وبعدين لزق","3, then joined"]];
const ST=[["POST /todos  { title: \"Study\" }","201"],["GET /todos/999  (no such id)","404"],["POST /todos  { }","400"],["Sign up with a used email","409"],["Logged in, but not an admin","403"],["The server code throws","500"],["No login at all","401"]].map(x=>[...x,"",""]);
const EV=[["setTimeout(() => console.log(\"A\"), 0);\nconsole.log(\"B\");","BA","[[timer]] بعد الـ [[sync]].","The timer comes after sync code."],["console.log(\"A\");\nprocess.nextTick(() => console.log(\"B\"));","AB","",""],["Promise.resolve().then(() => console.log(\"A\"));\nprocess.nextTick(() => console.log(\"B\"));","BA","[[nextTick]] قبل الـ [[promises]].","nextTick before promises."],["setTimeout(() => console.log(\"A\"), 0);\nPromise.resolve().then(() => console.log(\"B\"));","BA","[[microtask]] الأول.","The microtask first."]];
const RS=[["GET /todos/7","Y","",""],["POST /createTodo","N","الفعل في الـ [[URL]]: "+IC("POST /todos"),"A verb in the URL: POST /todos"],["GET /deleteTodo?id=7","N",IC("DELETE /todos/7"),"DELETE /todos/7"],["PATCH /todos/7","Y","",""],["DELETE /todos/7","Y","",""],["POST /todos/7/update","N",IC("PATCH /todos/7"),"PATCH /todos/7"]];
const cc=IC;
const BG=[["<label for=\"email\">Email</label>\n<input id=\"mail\" name=\"email\">","H","[[for]] ≠ [[id]].","for differs from id."],["<form action=\"/login\" method=\"get\">","H","باسورد في الـ [[URL]]: [[post]].","A password in the URL: use post."],["@media (max-width: 768px)  /* 3 columns on laptops */","C","[[min-width]].","min-width."],["#nav { align-items: space-between; }","C",cc("justify-content: space-between;"),"justify-content: space-between;"],["const data = response.json();","A","ناقص [[await]].","await is missing."],["body: { name, message }","A",cc("JSON.stringify({ name, message })"),"JSON.stringify({ name, message })"],["const m = require(\"math\");  // my own file","N",cc("require(\"./math\")"),"require(\"./math\")"],["function logger(req, res, next) { console.log(req.url); }","N","ناقص [[next()]].","next() is missing."],["app.listen(3000);\nmongoose.connect(uri);","D","اتصل الأول.","Connect first."],["const todos = Todo.find();","D","ناقص [[await]].","await is missing."]];
const ch=a=>a.map(v=>Array.isArray(v)?{v:v[0],label:v[1]}:{v,label:v});
const YN=[{v:"Y",label:{ar:"أيوه",en:"Yes"}},{v:"N",label:{ar:"لأ",en:"No"}}];
const F=[["p1","أنهي مرحلة بتحول نص الـ JSON لـ req.body؟","Which stage turns the JSON text into req.body?",["express.static","express.json()","res.json()","JSON.stringify"],1,"","It reads the request's body."],
["p2","Content-Length: 1256 معناها:","Content-Length: 1256 means:",["1256 سطر|1256 lines","1256 كلمة|1256 words","1256 bytes","1256 ثانية|1256 seconds"],2,"حجم الـ [[body]].","The size of the body."],
["p3","حقل name=\"age\" بقيمة 20 و method=\"get\" و action=\"/r\":","A field name=\"age\" with value 20, method=\"get\", action=\"/r\":",["/r?age=20","/r/20","/r?20=age","/r"],0,"",""],
["p4","p#a.b ضد #a. مين أقوى؟","p#a.b against #a. Which is stronger?",["#a","متساويين|Equal","آخر واحد|The last one","p#a.b"],3,"(1,1,1) ضد (1,0,0).","(1,1,1) against (1,0,0)."],
["p4","توزيع عناصر flex على المحور العكسي:","Aligning flex items on the cross axis:",["justify-content","align-items","flex-wrap","gap"],1,"",""],
["p5","for (let i = 0; i < 5; i++) بيلف كام مرة؟","for (let i = 0; i < 5; i++) runs how many times?",["4","6","5","0"],2,"0 لـ 4.","0 to 4."],
["p5","case بدون break و القيمة مطابقة:","A matching case without break:",["بيكمل في الـ case اللي بعده|Continues into the next case","error","بيقف|It stops","بيرجع لأول switch|It returns to the start of switch"],0,"[[fall-through]].","Fall-through."],
["p6","JSON.parse(\"{'a': 1}\"):","JSON.parse(\"{'a': 1}\"):",["{ a: 1 }","undefined","null","SyntaxError"],3,"لازم تنصيص مزدوج.","Double quotes are required."],
["p6","عايز توقف setInterval. محتاج:","To stop a setInterval you need:",["اسم الدالة|The function's name","الـ id اللي رجع منها|The id it returned","الوقت|The time","reload"],1,"[[clearInterval(id)]].","clearInterval(id)."],
["p7","مسحت node_modules بالغلط. تعمل:","You deleted node_modules by mistake. Run:",["npm init","git init","npm install","npm audit"],2,"من [[package.json]].","From package.json."],
["p8","error handler مكتوب قبل الـ routes. غلطة في route بعده:","The error handler is written before the routes. An error in a later route:",["مش هتوصله|Does not reach it","هتوصله عادي|Reaches it as usual","بتوصله مرتين|Reaches it twice","بتقفل السيرفر دايماً|Always stops the server"],0,"لازم آخر واحد.","It must be last."],
["p8","PUT /users/3 وبعت name بس، والمستخدم كان له email:","PUT /users/3 with only name; the user had an email:",["الـ email يفضل|The email stays","error","الـ email يتكرر|The email is repeated","الـ email يضيع|The email is lost"],3,"استبدال كامل.","Full replacement."],
["p9","Todo.create({}) و title عليه required:","Todo.create({}) when title is required:",["document فاضي|An empty document","ValidationError","null","CastError"],1,"",""],
["p9","منتج ليه 4 صور ثابتة. الصور:","A product with 4 fixed images. The images:",["reference",".env","embed","array في السيرفر|An array in the server"],2,"قليلة وتبعه.","Few, and its own."]];
const pk=(s,i)=>{const a=s.split("|");return a.length>1?a[i]:s;};
const LECTURE=EX({key:"web-programming/r06",title:"Web Programming - Final Review",course:CRS,number:6,kind:"review",
meta:META("مراجعة الـ Final","Weeks 1–9 في 10 أجزاء","CSC3101 Weeks 1–9, Labs 6–7"),parts:{ar:AR,en:EN},
drills:{box:{choices:ch(["200","230","290"]),ar:mk(BX,2),en:mk(BX,3)},out:{choices:ch(["105","50","33","true","false","undefined"]),ar:mk(OU,2),en:mk(OU,3)},
st:{choices:ch(["201","400","401","403","404","409","500"]),ar:mk(ST,2),en:mk(ST,3)},ev:{choices:[{v:"AB",label:"A B"},{v:"BA",label:"B A"}],ar:mk(EV,2),en:mk(EV,3)},
rest:{choices:YN,ar:mk(RS,2),en:mk(RS,3)},bug:{choices:ch([["H","HTML"],["C","CSS"],["A","fetch / JSON"],["N","Node / Express"],["D","MongoDB"]]),ar:mk(BG,2),en:mk(BG,3)}},
final:{ar:F.map(([p,a,,o,c,w])=>({text:a,opts:o.map(x=>pk(x,0)),correct:c,part:p,why:w||"راجع الجدول."})),en:F.map(([p,,e,o,c,,w])=>({text:e,opts:o.map(x=>pk(x,1)),correct:c,part:p,why:w||"See the table."}))},
keyPoints:{ar:["[[DNS]] قبل [[HTTP]].","[[name]] بيتبعت، و [[id]] بيربط.","[[content-box]] بيزود، و [[border-box]] لأ.","نص "+IC("+")+" رقم = لزق.","[[await fetch]] وبعدها [[await response.json()]]، وبينهم [[response.ok]].","[[params, query]] دايماً نصوص.","[[201]] اتعمل · [[400]] بيانات · [[404]] مش موجود · [[409]] متكرر.","[[middleware]] يا رد يا [[next()]]. والـ [[error handler]] آخر واحد وبأربعة.","[[dotenv, connect, listen]].","[[find]] ترجع [[array]]، و [[findById]] ترجع [[null]]."],
en:["DNS before HTTP.","name is sent, id links.","content-box adds, border-box does not.","string + number = joined.","await fetch, then response.ok, then await response.json().","params and query are always strings.","201 created · 400 data · 404 missing · 409 duplicate.","Middleware responds or calls next(). The error handler is last, with four parameters.","dotenv, connect, listen.","find returns an array, findById returns null."]},
glossary:[["CRUD","Create, Read, Update, Delete","Create, Read, Update, Delete"],["Middleware","دالة في طريق الطلب","A function on the request's way"],["Resource","الحاجة اللي الـ API بيتعامل معاها","The thing the API manages"],["Mobile-first","الموبايل الأول وبعدين الكبير","Small screens first, then larger"],["Persistence","البيانات تفضل بعد restart","Data survives a restart"]]
});
LECTURE.meta.ar.sub="Weeks 1–9 · CSC3101 · 11 يناير";LECTURE.meta.en.title="Web Programming · Final Review";LECTURE.meta.en.sub="Weeks 1–9 in ten parts · CSC3101 · 11 January";
