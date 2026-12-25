/* Web & Network Programming (CSC3101) · Week 9 · Databases: MongoDB & Mongoose. Source: CSC3101_Week09_Lecture.pdf (19 slides). */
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
const C_DOC=`// One document in a "todos" collection
{
  "_id": "65f1a2b3c4d5e6f7a8b9c0d1",
  "title": "Learn MongoDB",
  "completed": false,
  "createdAt": "2026-03-10T09:00:00Z"
}`;
const C_URI=`mongodb+srv://ada:<password>@cluster0.ab12c.mongodb.net/
  csc3101?retryWrites=true&w=majority

# ada:<password>   -> database user
# cluster0...net   -> your cluster
# /csc3101         -> database name`;
const C_ENV=`// .env   (never commit this file!)
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/mydb

// server.js
require("dotenv").config();
console.log(process.env.MONGO_URI);

// .gitignore
.env
node_modules`;
const C_MOD=`const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URI);

const todoSchema = new mongoose.Schema({
  title: String,
  completed: { type: Boolean, default: false }
});

const Todo = mongoose.model("Todo", todoSchema);`;
const C_START=`require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());

async function start() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");
    app.listen(3000, () =>
      console.log("API on :3000"));
  } catch (err) {
    console.error("DB failed:", err.message);
    process.exit(1);
  }
}
start();`;
const C_SCH=`const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "title is required"],
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  completed: { type: Boolean, default: false },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium"
  },
  dueDate: Date
}, { timestamps: true });`;
const C_CRUD=`app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

app.post("/todos", async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title
  });
  res.status(201).json(todo);
});`;
const C_CRUD2=`app.patch("/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndUpdate(
    req.params.id,
    { completed: req.body.completed },
    { new: true, runValidators: true }
  );
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

app.delete("/todos/:id", async (req, res) => {
  const todo = await Todo.findByIdAndDelete(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.status(204).end();
});`;
const C_Q=`// completed, newest first, 10 max
await Todo.find({ completed: true })
  .sort({ createdAt: -1 }).limit(10);

// priority is high OR medium
await Todo.find({
  priority: { $in: ["high", "medium"] } });

// due before a date
await Todo.find({
  dueDate: { $lt: new Date("2026-12-01") } });

// title contains "exam", any case
await Todo.find({
  title: { $regex: "exam", $options: "i" } });

// only some fields
await Todo.find().select("title completed");`;
const C_REL=`const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true }
});
const User = mongoose.model("User", userSchema);

const todoSchema = new mongoose.Schema({
  title: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});
// replace each owner id with the user document
const todos = await Todo.find()
  .populate("owner", "name email");`;
const C_POP=`// without populate()
{ "title": "Study", "owner": "65f1a2b3c4d5e6f7a8b9c0d1" }

// with .populate("owner", "name email")
{ "title": "Study", "owner": { "_id": "65f1…", "name": "Ada", "email": "ada@ecu.edu" } }`;
const C_ERR=`app.use((err, req, res, next) => {
  if (err.name === "ValidationError")
    return res.status(400)
      .json({ error: err.message });
  if (err.name === "CastError")
    return res.status(400)
      .json({ error: "Invalid id" });
  if (err.code === 11000)
    return res.status(409)
      .json({ error: "Already exists" });
  console.error(err);
  res.status(500).json({ error: "Server error" });
});`;
const C_NEXT=`app.post("/todos", async (req, res, next) => {
  try {
    const todo = await Todo.create({ title: req.body.title });
    res.status(201).json(todo);
  } catch (err) {
    next(err);          // → the error handler decides 400, 409 or 500
  }
});`;
const DOCS=[["1","Study for exam","true","high","2026-11-20"],["2","Buy milk","false","low","2026-12-10"],["3","Exam papers","false","medium","2026-11-25"],["4","Call Sara","true","medium","2026-12-05"]];
const TD=TB([IC("_id"),"title","completed","priority","dueDate"],DOCS);

PT(["ليه محتاجين Database؟",
"الـ [[array]] بتاع [[Week 8]] بيتمسح مع كل [[restart]]. الـ [[database]] بتحفظ البيانات وتدور فيها بكفاءة.",
TB(["","[[In-memory array]]","[[MongoDB]]"],[["السيرفر عمل [[restart]]","كل حاجة راحت","البيانات موجودة"],["مين يستخدمه","[[process]] واحد","عملاء كتير بأمان"],["الكود",IC("let todos = [ ... ]"),IC("Todo.find()")]])+`<p>التعريف: برنامج [[specifically engineered to store, retrieve, and manage data durably and efficiently at scale]].</p><p>المعادلة في السلايد: [[Week 8 API + a database = persistence]].</p>`,
"[[array]] زي الكتابة على السبورة: أول ما تتمسح خلاص. الـ [[database]] زي الكشكول.",
"\"أحفظ في ملف [[JSON]] وخلاص\". طلبين يكتبوا في نفس اللحظة ممكن يبوظوا الملف، والـ [[database]] معمولة تتعامل مع ده.",
"[[Persistence]] كانت من شغل الـ [[back end]] في أول [[Week 7]].",
"nodemon شغال وعندك 5 todos في array. حفظت الملف. كام todo؟",["0","5","1","10"],"[[nodemon]] عمل [[restart]]، والـ [[array]] بيبدأ من الأول."],
["Why do we need a database?",
"Week 8's array is wiped at every restart. A database keeps data and queries it efficiently.",
TB(["","In-memory array","MongoDB"],[["The server restarts","Everything is gone","Data is still there"],["Used by","One process only","Many clients, safely"],["Code",IC("let todos = [ ... ]"),IC("Todo.find()")]])+`<p>Definition: software specifically engineered to store, retrieve, and manage data durably and efficiently at scale.</p><p>The slide's equation: Week 8 API + a database = persistence.</p>`,
"An array is writing on the board: once wiped, gone. A database is the notebook.",
"\"I will just save to a JSON file.\" Two requests writing at once can corrupt it; a database is built to handle that.",
"Persistence was one of the back end's jobs at the start of Week 7.",
"nodemon is running and the array holds 5 todos. You save the file. How many todos now?",["0","5","1","10"],"nodemon restarted the server and the array starts again."],0);

PT(["مقارنة: SQL و NoSQL",
"[[SQL]] جداول بأعمدة ثابتة وعلاقات. [[NoSQL]] مستندات مرنة شبه [[JSON]]. ومفيش واحد أحسن دايماً.",
TB(["","[[SQL (relational)]]","[[NoSQL (MongoDB)]]"],[["الشكل","[[tables: rows and columns]]","[[documents]] جوه [[collections]]"],["الـ [[schema]]","محدد من الأول وصارم","مرن: مفيش [[rigid predefined schema]]"],["الربط","[[relationships]] بين الجداول","[[references]] أو [[embedding]]"],["مناسب لـ","بيانات منظمة ومترابطة جداً","بيانات بتتغير بسرعة أو شكلها مستند"],["أمثلة","[[PostgreSQL, MySQL]]","[[MongoDB]]"]])+`<p>اخترنا [[MongoDB]] عشان مستنداته بتطابق الـ [[JSON]] اللي الـ [[front end]] بيتكلمه.</p>`,
"[[SQL]]: استمارة حكومية بخانات ثابتة. [[NoSQL]]: دوسيه لكل واحد فيه اللي يخصه.",
"\"[[NoSQL]] أحسن عشان أحدث\". السلايد نصاً: [[Neither is universally better]].",
"[[document]] شكله نفس الـ [[object]] اللي كنت بتبعته بـ [[res.json]].",
"بنك محتاج حسابات وتحويلات مترابطة وثابتة الشكل. الأنسب غالباً:",["NoSQL دايماً","array في Node","SQL","ملف .env"],"[[highly structured, relational data]]."],
["SQL vs NoSQL",
"SQL has tables with fixed columns and relationships. NoSQL has flexible JSON-like documents. Neither is always better.",
TB(["","SQL (relational)","NoSQL (MongoDB)"],[["Shape","tables: rows and columns","documents in collections"],["Schema","predefined and strict","flexible: no rigid predefined schema"],["Linking","relationships between tables","references or embedding"],["Suits","highly structured, relational data","rapidly evolving or document-shaped data"],["Examples","PostgreSQL, MySQL","MongoDB"]])+`<p>We use MongoDB because its documents map naturally onto the JSON the front end already speaks.</p>`,
"SQL: a government form with fixed boxes. NoSQL: a folder per person with whatever concerns them.",
"\"NoSQL is better because it is newer.\" The slide says: neither is universally better.",
"A document looks like the object you sent with res.json.",
"A bank needs accounts and transfers, linked and fixed in shape. Usually the best fit:",["NoSQL always","An array in Node","SQL","A .env file"],"Highly structured, relational data."],2);

PT(["الـ Documents والـ Collections",
"[[MongoDB]] بيخزن [[JSON-like documents]] جوه [[collections]]، وكل [[document]] بياخد [[_id]] فريد لوحده.",
PC(C_DOC)+TB(["[[MongoDB]]","المقابل في [[SQL]]"],[["[[collection]]","[[table]]"],["[[document]]","[[row]]"],["[[field]]","[[column]]"],["[[_id]]","[[primary key]]"]])+`<p>(الجدول إضافي للتقريب.)</p><p>الـ [[_id]] زي [[nextId]] اللي كنت بتعمله بإيدك في [[Week 8]]، بس أوتوماتيك.</p>`,
"[[collection]] = درج \"الطلبة\". [[document]] = ورقة طالب. [[_id]] = رقم الورقة.",
"تعامل [[_id]] كرقم: "+IC("Number(req.params.id)")+" هتدي [[NaN]]. ده [[ObjectId]] مش رقم، سيبه زي ما هو.",
"نفس الـ [[resource]] بتاع [[REST]]، بس متخزن.",
"مين بيعمل الـ _id؟",["المستخدم في الفورم","لازم تكتبه في الـ schema","express.json()","بيتعمل أوتوماتيك لكل document"],"[[Every document gets a unique _id]]."],
["Documents and collections",
"MongoDB stores JSON-like documents grouped into collections, and every document gets a unique _id automatically.",
PC(C_DOC)+TB(["MongoDB","SQL counterpart"],[["collection","table"],["document","row"],["field","column"],["_id","primary key"]])+`<p>(The table is extra, to help the comparison.)</p><p>_id is like the nextId you made by hand in Week 8, but automatic.</p>`,
"A collection is the \"students\" drawer, a document is one student's sheet, _id is the sheet's number.",
"Treating _id as a number: Number(req.params.id) gives NaN. It is an ObjectId; leave it as it is.",
"The same resource as in REST, now stored.",
"Who creates _id?",["The user in a form","You must write it in the schema","express.json()","It is created automatically for every document"],"Every document gets a unique _id."],3);

PT(["قاعدة بيانات على Atlas",
"[[Atlas]] نسخة [[cloud]] مجانية: اعمل [[cluster]]، ومستخدم للـ [[database]]، واسمح بالـ [[IP]]، وخد الـ [[connection string]].",
`<ol><li>حساب على [[mongodb.com/atlas]] و [[M0 (free) cluster]]: مفيش حاجة تتثبت.</li><li>مستخدم للـ [[database]] (اسم وباسورد). ده مش حساب [[Atlas]] بتاعك.</li><li>[[Network Access]]: اسمح للـ [[IP]] بتاعك. `+IC("0.0.0.0/0")+` للتجربة في الكلاس بس.</li><li>[[Connect → Drivers]] بيديك الـ [[string]]: غير الباسورد وضيف اسم الـ [[database]].</li></ol>`+PC(C_URI),
"زي مخزن بتأجره: العنوان ([[cluster]])، مفتاح أمين المخزن ([[database user]])، وقايمة المسموح لهم يدخلوا ([[IP]]).",
"تحط باسورد حساب [[Atlas]] في الـ [[string]]. المطلوب باسورد الـ [[database user]].",
"نفس تشريح الـ [[URL]] في [[Week 1]]: [[scheme, host, path, query]].",
"في الـ string، كلمة csc3101 بعد الـ / هي:",["اسم الـ database","اسم المستخدم","الـ port","اسم الـ collection"],"والباقي بعد علامة الاستفهام خيارات."],
["A database on Atlas",
"Atlas is a free cloud tier: create a cluster, a database user, allow your IP, and take the connection string.",
`<ol><li>An account at mongodb.com/atlas and an M0 (free) cluster: nothing to install.</li><li>A database user (username + password). This is not your Atlas login.</li><li>Network Access: allow your current IP. 0.0.0.0/0 only for classroom testing.</li><li>Connect → Drivers gives the string: replace the password and add a database name.</li></ol>`+PC(C_URI),
"Like a rented store room: the address (cluster), the keeper's key (database user), and the list of who may enter (IP).",
"Putting your Atlas account password in the string. It needs the database user's password.",
"The same URL anatomy as Week 1: scheme, host, path, query.",
"In the string, csc3101 after the / is:",["The database name","The user name","The port","The collection name"],"What follows the ? is options."],0);

PT(["الأسرار في .env",
"الـ [[connection string]] والـ [[API keys]] والباسوردات مكانهم [[.env]]، مش الكود. و [[dotenv]] بيحملهم في [[process.env]].",
PC(C_ENV)+`<ul><li>[[require("dotenv").config()]] لازم أول سطر.</li><li>ضيف [[.env]] في [[.gitignore]]. ماترفعوش أبداً.</li><li>لو سر اتسرب: غيره. مسحه من الكود مش كفاية.</li></ul>`,
"رقم الكارت مابيتكتبش على ضهر الكارت.",
"تمسح الباسورد من الكود وتعمل [[commit]] جديد وتفتكر خلاص. القديم لسه في الـ [[history]]، لازم يتغير.",
"[[Security]] في [[Week 7]]: خلي الأسرار بره المتصفح. وهنا كمان بره [[GitHub]].",
"process.env.MONGO_URI طلعت undefined. السبب الأقرب:",["MongoDB واقع","الـ schema غلط","ناقص app.listen","نسيت dotenv أو كتبته بعد السطر اللي بيقراها"],"[[dotenv]] الأول، قبل أي حد يقرا [[process.env]]."],
["Secrets in .env",
"Connection strings, API keys and passwords live in .env, not in code. dotenv loads them into process.env.",
PC(C_ENV)+`<ul><li>require("dotenv").config() must be the very first line.</li><li>Add .env to .gitignore. Never commit it.</li><li>If a secret leaks, change it. Deleting it from the code is not enough.</li></ul>`,
"You do not write the card's PIN on the back of the card.",
"Deleting the password from the code, committing, and thinking it is over. The old one is still in the history; it must be changed.",
"Security in Week 7: keep secrets out of the browser. Here, out of GitHub too.",
"process.env.MONGO_URI is undefined. The most likely reason:",["MongoDB is down","The schema is wrong","app.listen is missing","dotenv was forgotten or placed after the line that reads it"],"dotenv first, before anything reads process.env."],3);

PT(["الـ Mongoose: Schema وبعدين Model",
"[[Mongoose]] هو [[ODM]]. الـ [[schema]] بيوصف الحقول وأنواعها، والـ [[model]] هو اللي بيديك [[find, create, update, delete]].",
PC(C_MOD)+TB(["","[[Schema]]","[[Model]]"],[["إيه هو","وصف","أداة شغل"],["بيتعمل بـ",IC("new mongoose.Schema({...})"),IC('mongoose.model("Todo", todoSchema)')],["بيكلم الـ [[database]]؟","لأ","أيوه"]])+`<ul><li>[[mongoose.connect()]] مرة واحدة عند بداية السيرفر.</li><li>(إضافي) [[model("Todo")]] بيستخدم [[collection]] اسمها [[todos]]: حروف صغيرة وجمع. و [[ODM = Object Data Modeling]].</li></ul>`,
"[[schema]] = الرسم الهندسي للكرسي. [[model]] = الورشة اللي بتصنع وتصلح الكراسي.",
"تنادي "+IC("todoSchema.find()")+". الـ [[schema]] مفيهاش [[find]]، النداء على الـ [[model]]: "+IC("Todo.find()")+".",
"الـ [[database]] مرنة، والـ [[schema]] هي اللي بتخلي الشكل ثابت في التطبيق.",
"أنهي سطر بيدي الكود القدرة إنه يحفظ؟",["new mongoose.Schema","mongoose.model(\"Todo\", todoSchema)","require(\"mongoose\")","default: false"],"الـ [[model]]."],
["Mongoose: schema, then model",
"Mongoose is an ODM. The schema describes fields and types; the model gives you find, create, update and delete.",
PC(C_MOD)+TB(["","Schema","Model"],[["What it is","A description","The working tool"],["Made with",IC("new mongoose.Schema({...})"),IC('mongoose.model("Todo", todoSchema)')],["Talks to the database?","No","Yes"]])+`<ul><li>Call mongoose.connect() once, at startup.</li><li>(Extra) model("Todo") uses a collection named todos: lower case and plural. ODM = Object Data Modeling.</li></ul>`,
"The schema is the drawing of a chair; the model is the workshop that makes and repairs chairs.",
"Calling todoSchema.find(). A schema has no find; call the model: Todo.find().",
"The database is flexible; the schema is what keeps the shape consistent in your app.",
"Which line gives the code the ability to save?",["new mongoose.Schema","mongoose.model(\"Todo\", todoSchema)","require(\"mongoose\")","default: false"],"The model."],1);

PT(["التشغيل الآمن: dotenv، اتصل، اسمع",
"تلات خطوات بالترتيب: حمل [[.env]]، استنى الاتصال، وبعدين [[app.listen()]]. ولو فشل اقفل بصوت عالي.",
PC(C_START)+`<ul><li>[[dotenv first]]: قبل أي سطر بيقرا [[process.env]].</li><li>[[Connect, then listen]]: متستقبلش طلبات والـ [[database]] مش جاهزة.</li><li>[[Fail loudly]]: رسالة واضحة و [[process.exit(1)]] أحسن من سيرفر شغال نص شغل.</li></ul>`,
"مطعم مابيفتحش بابه قبل ما الغاز يشتغل. ولو الغاز مقطوع يعلق \"مغلق\" بدل ما ياخد طلبات.",
"تكتب "+IC("app.listen(3000)")+" قبل [[connect]] ومن غير [[await]]. أول طلبات هتيجي والـ [[database]] لسه.",
"ترتيب [[Week 7]] ونفس الـ [[async/await]] و [[try/catch]] من [[Week 6]].",
"ليه process.exit(1) مش بس console.error؟",["عشان السيرفر من غير database هيقبل طلبات ويفشل فيها كلها","عشان يمسح البيانات","عشان يعيد المحاولة","عشان 1 معناها نجاح"],"[[A clear error and exit beats a server that half-works]]."],
["Starting safely: dotenv, connect, listen",
"Three steps in order: load .env, await the connection, then app.listen(). If it fails, fail loudly.",
PC(C_START)+`<ul><li>dotenv first: before any line reads process.env.</li><li>Connect, then listen: do not accept requests until the database is ready.</li><li>Fail loudly: a clear error and process.exit(1) beat a server that half-works.</li></ul>`,
"A restaurant does not open before the gas is on. If the gas is cut, it hangs a \"closed\" sign instead of taking orders.",
"Writing app.listen(3000) before connect and without await. The first requests arrive before the database is ready.",
"Week 7's order, with async/await and try/catch from Week 6.",
"Why process.exit(1) and not only console.error?",["A server without its database would accept requests and fail them all","To delete the data","To try again","Because 1 means success"],"A clear error and exit beats a server that half-works."],0);

PT(["أنواع الـ Schema والـ Validation",
"القواعد بتتكتب مرة في الـ [[schema]] وبتتفحص قبل أي حفظ.",
PC(C_SCH)+TB(["القاعدة","بتعمل إيه"],[["[[required]]","لازم موجود، وممكن برسالة خاصة"],["[[minlength / maxlength]]","طول النص"],["[[enum]]","قيمة من قايمة محددة بس"],["[[trim]]","بيشيل المسافات من الأطراف"],["[[default]]","بيملا اللي العميل ماكتبوش"],["[[timestamps: true]]","بيضيف [[createdAt]] و [[updatedAt]]"]])+`<h3>هيحصل إيه؟</h3><div class="drill" data-drill="val"></div><p>(النتايج دي جربناها على [[Mongoose]] فعلاً.)</p>`,
"موظف الشباك: ناقص ورقة يرجعك ([[required]])، كاتب محافظة مش في القايمة يرجعك ([[enum]])، وسايب خانة الجنسية يكتب \"مصري\" ([[default]]).",
"[[trim]] و [[default]] مش [[validation]]: دول بيعدلوا القيمة، مش بيرفضوها.",
"نفس اللي [[validateTodo]] كان بيعمله في [[Week 8]]، بس دلوقتي جنب البيانات نفسها.",
"title قيمته \"  A  \" و minlength: 2 و trim: true. النتيجة:",["بيتقبل لأن طوله 5","بيتحفظ فاضي","بيترفض لأن بعد trim طوله 1","بيتقبل ويتكمل بـ default"],"الـ [[trim]] بيحصل الأول."],
["Schema types and validation",
"Rules are written once in the schema and checked before any document is stored.",
PC(C_SCH)+TB(["Rule","What it does"],[["required","Must be present; can carry its own message"],["minlength / maxlength","Text length"],["enum","Only a value from the list"],["trim","Removes spaces at both ends"],["default","Fills what the client left out"],["timestamps: true","Adds createdAt and updatedAt"]])+`<h3>What happens?</h3><div class="drill" data-drill="val"></div><p>(We ran these on Mongoose to confirm.)</p>`,
"A clerk at a window: a missing paper sends you back (required), a governorate not on the list sends you back (enum), an empty nationality box gets \"Egyptian\" (default).",
"trim and default are not validation: they change the value, they do not reject it.",
"What validateTodo did in Week 8, now next to the data itself.",
"title is \"  A  \" with minlength: 2 and trim: true. Result:",["Accepted, its length is 5","Stored empty","Rejected, because after trim its length is 1","Accepted and filled by default"],"trim happens first."],2);

PT(["دوال الـ Model",
"الـ [[model]] هو الريموت بتاع الـ [[collection]]. واللي بيفرق: مين بيرجع [[array]] ومين بيرجع [[null]].",
TB(["[[Method]]","بتعمل إيه","لو مفيش"],[[IC("Todo.find(filter)"),"كل اللي يطابق","[[array]] فاضية"],[IC("Todo.findById(id)"),"واحد بالـ [[_id]]","[[null]]"],[IC("Todo.findOne(filter)"),"أول واحد يطابق","[[null]]"],[IC("Todo.create(data)"),"[[validate, save, return]]","[[ValidationError]]"],[IC("Todo.findByIdAndUpdate(id, data, options)"),"يعدل واحد","[[null]]"],[IC("Todo.findByIdAndDelete(id)"),"يمسح واحد ويرجعه","[[null]]"],[IC("Todo.countDocuments(filter)"),"العدد","0"]])+`<p>`+IC("{ new: true }")+` بيرجع النسخة بعد التعديل. من غيرها بترجع القديمة.</p><h3>بيرجع إيه؟</h3><div class="drill" data-drill="ret"></div>`,
"[[find]] زي \"هات كل الحمر\": ممكن ترجع بإيد فاضية بس بترجع ([[array]]). [[findById]] زي \"هات رقم 5\": يا تجيبه يا تقول مفيش ([[null]]).",
"تفحص نتيجة [[find]] بـ "+IC("if (!todos)")+". الـ [[array]] الفاضية [[truthy]] فالشرط عمره ما هيتحقق. استخدم "+IC("todos.length === 0")+".",
IC("find()")+" بدل "+IC("todos.find()")+": نفس الاسم، بس دي بترجع كل اللي يطابق مش أول واحد.",
"عدلت العنوان بـ findByIdAndUpdate من غير options ورجعت النتيجة للعميل. هيشوف:",["العنوان الجديد","null","العنوان القديم، رغم إن الـ database اتعدلت","error"],"زود [[{ new: true }]]."],
["The model's methods",
"The model is your collection's remote control. What matters: which return an array and which return null.",
TB(["Method","What it does","If nothing matches"],[[IC("Todo.find(filter)"),"All matching documents","An empty array"],[IC("Todo.findById(id)"),"One by _id","null"],[IC("Todo.findOne(filter)"),"The first match","null"],[IC("Todo.create(data)"),"Validates, saves, returns","ValidationError"],[IC("Todo.findByIdAndUpdate(id, data, options)"),"Updates one","null"],[IC("Todo.findByIdAndDelete(id)"),"Removes one and returns it","null"],[IC("Todo.countDocuments(filter)"),"How many match","0"]])+`<p>{ new: true } returns the updated version. Without it you get the old one.</p><h3>What does it return?</h3><div class="drill" data-drill="ret"></div>`,
"find is \"bring all the red ones\": you may come back with an empty bag, but with a bag (array). findById is \"bring number 5\": you bring it or say there is none (null).",
"Testing find's result with if (!todos). An empty array is truthy, so the condition never holds. Use todos.length === 0.",
"find() instead of todos.find(): the same name, but this one returns every match, not the first.",
"You change the title with findByIdAndUpdate without options and send the result back. The client sees:",["The new title","null","The old title, although the database was updated","An error"],"Add { new: true }."],2);

PT(["نفس الـ CRUD بس بـ Mongoose",
"نفس الـ [[routes]] ونفس الـ [[status codes]]، والفرق إن كل عملية بترجع [[Promise]] فلازم [[async/await]].",
PC(C_CRUD)+TB(["في [[Week 8 (array)]]","في [[Week 9 (Mongoose)]]"],[[IC("todos"),IC("await Todo.find()")],[IC("todos.find(t => t.id === id)"),IC("await Todo.findById(id)")],[IC("todos.push(todo)"),IC("await Todo.create({...})")],["تعديل الـ [[object]]",IC("await Todo.findByIdAndUpdate(...)")],[IC("todos.splice(index, 1)"),IC("await Todo.findByIdAndDelete(id)")]])+`<h3>باقي الـ [[routes]] (من عندنا)</h3>`+PC(C_CRUD2)+`<p>(إضافي) التعديل مابيشغلش قواعد الـ [[schema]] لوحده، عشان كده [[runValidators: true]].</p>`,
"نفس المحل ونفس الموظفين، بس المخزن بقى في مبنى تاني: لازم تستنى ([[await]]) اللي راح يجيب.",
"تنسى [[await]]: "+IC("const todos = Todo.find()")+" بيدي [[query object]] مش البيانات.",
"[[await]] زي بتاعة [[fetch()]] في [[Week 6]] بالظبط.",
"نسيت await قبل Todo.findById(id) وبعدها if (!todo) return 404. لو الـ id مش موجود:",["مش هيرجع 404 أبداً، لأن todo قيمته query object مش null","هيرجع 404 عادي","هيرجع 400","السيرفر هيقفل"],"الـ [[object]] [[truthy]] دايماً."],
["The same CRUD with Mongoose",
"The same routes and status codes; the difference is that every operation returns a Promise, so async/await is needed.",
PC(C_CRUD)+TB(["Week 8 (array)","Week 9 (Mongoose)"],[[IC("todos"),IC("await Todo.find()")],[IC("todos.find(t => t.id === id)"),IC("await Todo.findById(id)")],[IC("todos.push(todo)"),IC("await Todo.create({...})")],["Change the object",IC("await Todo.findByIdAndUpdate(...)")],[IC("todos.splice(index, 1)"),IC("await Todo.findByIdAndDelete(id)")]])+`<h3>The remaining routes (ours)</h3>`+PC(C_CRUD2)+`<p>(Extra) An update does not run the schema's rules by itself, hence runValidators: true.</p>`,
"The same shop and staff, but the store room moved to another building: you must wait (await) for whoever went to fetch.",
"Forgetting await: const todos = Todo.find() gives a query object, not the data.",
"await works exactly as with fetch() in Week 6.",
"You forget await before Todo.findById(id), then write if (!todo) return 404. If the id does not exist:",["It never returns 404, because todo is a query object, not null","It returns 404 as usual","It returns 400","The server stops"],"An object is always truthy."],0);

PT(["فلاتر البحث والـ Operators",
"الـ [[filter object]] بيقول إيه اللي يطابق، والـ [[operators]] بتبدأ بـ "+IC("$")+"، والـ [[chain]] بيشكل النتيجة.",
PC(C_Q)+TB(["[[Operator / method]]","معناها"],[[IC("$in"),"واحدة من القايمة ([[OR]])"],[IC("$lt / $gt"),"أقل من / أكبر من"],[IC("$regex + $options: \"i\""),"يحتوي على، من غير فرق حروف"],[IC(".sort({ createdAt: -1 })"),"الأحدث الأول، و [[1]] الأقدم الأول"],[IC(".limit(10) / .skip(10)"),"أقصى عدد / عدّي"],[IC('.select("title")'),"حقول معينة بس"]])+`<h3>جرب على الأربعة دول</h3>`+TD+`<div class="drill" data-drill="qry"></div>`,
"فلتر [[Amazon]]: \"الماركة سوني أو سامسونج ([[$in]])، أقل من 5000 ([[$lt]])، الأحدث الأول ([[sort]])، 10 في الصفحة ([[limit]])\".",
"تكتب "+IC('{ priority: ["high", "medium"] }')+" من غير [[$in]]. دي بتدور على قيمة هي الـ [[array]] نفسها.",
"نفس خيارات الـ [[req.query]]: "+IC("?sort=...&page=2")+" بتتحول لـ [[sort]] و [[skip]].",
"تجيب الصفحة التالتة، 10 في الصفحة:",["find().limit(3).skip(10)","find().skip(30).limit(10)","find().limit(30)","find().skip(20).limit(10)"],"عدّي صفحتين = 20، وخد 10."],
["Query filters and operators",
"The filter object says what matches, operators start with $, and the chain shapes the result.",
PC(C_Q)+TB(["Operator / method","Meaning"],[[IC("$in"),"One of the list (OR)"],[IC("$lt / $gt"),"Less than / greater than"],[IC("$regex + $options: \"i\""),"Contains, any case"],[IC(".sort({ createdAt: -1 })"),"Newest first; 1 is oldest first"],[IC(".limit(10) / .skip(10)"),"At most / skip over"],[IC('.select("title")'),"Only some fields"]])+`<h3>Try it on these four</h3>`+TD+`<div class="drill" data-drill="qry"></div>`,
"Amazon's filters: \"brand Sony or Samsung ($in), under 5000 ($lt), newest first (sort), 10 per page (limit)\".",
"Writing { priority: [\"high\", \"medium\"] } without $in. That looks for a value equal to the array itself.",
"The same options as req.query: ?sort=...&page=2 becomes sort and skip.",
"Get the third page, 10 per page:",["find().limit(3).skip(10)","find().skip(30).limit(10)","find().limit(30)","find().skip(20).limit(10)"],"Skip two pages = 20, take 10."],3);

PT(["العلاقات: ref و populate()",
"خزن الـ [[_id]] بتاع المستخدم في الـ [[todo]]، و [[ref]] تقول ده من أنهي [[model]]، و [[populate()]] تجيب المستخدم نفسه.",
PC(C_REL)+PC(C_POP)+`<ul><li>الـ [[owner]] زي [[foreign key]] في [[SQL]].</li><li>[[populate("owner", "name email")]]: الحقول اللي طلبتها بس (و [[_id]]).</li></ul>`,
"كشف حضور مكتوب فيه أرقام جلوس بس. [[populate]] زي إنك تبدل كل رقم باسم صاحبه من كشف تاني.",
"تفتكر [[ref]] لوحدها بتجيب المستخدم. من غير [[populate()]] هترجع [[id]] بس.",
"بدل الـ [[JOIN]] في [[SQL]].",
"ref: \"User\" بتقول لـ Mongoose:",["يعمل user جديد","يمنع التكرار","الـ id ده تبع أنهي model","يمسح الـ user مع الـ todo"],"[[which model that id points to]]."],
["Relationships: ref and populate()",
"Store the user's _id in the todo, ref says which model it belongs to, and populate() fetches the user.",
PC(C_REL)+PC(C_POP)+`<ul><li>owner is like a foreign key in SQL.</li><li>populate("owner", "name email"): only the fields you ask for (plus _id).</li></ul>`,
"An attendance sheet with seat numbers only. populate is like replacing each number with its owner's name from another list.",
"Thinking ref alone fetches the user. Without populate() you get only the id.",
"It takes the place of a JOIN in SQL.",
"ref: \"User\" tells Mongoose:",["To create a new user","To prevent duplicates","Which model that id points to","To delete the user with the todo"],"Which model that id points to."],2);

PT(["تضمين ولا إشارة: Embed or Reference?",
"لو البيانات تبع أب واحد وصغيرة: [[embed]]. لو مشتركة أو بتكبر: [[reference]].",
TB(["[[Embed]]","[[Reference]]"],[["بتتقري دايماً مع الأب","بيستخدمها مستندات كتير"],["قوايم صغيرة ومحدودة: عنوان، 3 [[tags]]","قوايم كبيرة أو بتزيد: [[orders, comments]]"],["قراية واحدة ترجع كل حاجة","محتاجة [[populate()]] أو [[query]] تاني"],["مثال: روابط صور منتج","مثال: كاتب البوست"],["القاعدة: [[it belongs to one parent]]","القاعدة: [[it lives on its own]]"]])+`<h3>تختار إيه؟</h3><div class="drill" data-drill="emb"></div>`,
"عنوانك مكتوب في بطاقتك ([[embed]]). لكن شركتك ليها سجل لوحدها ومكتوب عندك رقمها بس ([[reference]])، عشان لو غيرت اسمها ماتغيرش آلاف البطايق.",
"تضمن الـ [[comments]] جوه البوست عشان \"قراية واحدة\". مع آلاف التعليقات المستند بيكبر من غير حد.",
"[[embed]] ممكن في [[NoSQL]] عشان المستند مرن.",
"عنوان توصيل واحد لكل طلب، ومابيتغيرش بعد الطلب:",["Embed","Reference","في .env","collection لكل عنوان"],"تبع أب واحد، صغير، وبيتقري معاه."],
["Embed or reference?",
"If the data belongs to one parent and is small: embed. If it is shared or keeps growing: reference.",
TB(["Embed","Reference"],[["Always read together with the parent","Shared by many documents"],["Small, bounded lists: an address, 3 tags","Large or growing lists: orders, comments"],["One read returns everything","Needs populate() or a second query"],["Example: a product's image URLs","Example: a post's author"],["Rule: it belongs to one parent","Rule: it lives on its own"]])+`<h3>What do you choose?</h3><div class="drill" data-drill="emb"></div>`,
"Your address is written on your ID card (embed). Your company has its own record and you hold only its number (reference), so if it changes its name, thousands of cards stay unchanged.",
"Embedding comments in the post for \"one read\". With thousands of comments the document grows without limit.",
"Embedding is possible in NoSQL because the document is flexible.",
"One delivery address per order, never changed after ordering:",["Embed","Reference","In .env","A collection per address"],"It belongs to one parent, is small, and is read with it."],0);

PT(["أخطاء الـ Database",
"تلات أخطاء احفظهم: [[ValidationError]] يبقى [[400]]، و [[CastError]] يبقى [[400]]، وكود [[11000]] يبقى [[409]].",
PC(C_ERR)+TB(["الخطأ","السبب","الكود"],[["[[ValidationError]]","قاعدة في الـ [[schema]] فشلت: [[required, enum, minlength]]","[[400]]"],["[[CastError]]",IC("/todos/abc")+" مش [[ObjectId]] صحيح","[[400]]"],["[[11000 duplicate key]]","قيمة [[unique]] متكررة زي الإيميل","[[409 Conflict]]"],["غير كده","غلطة سيرفر","[[500]]"]])+`<h3>أنهي خطأ؟</h3><div class="drill" data-drill="err"></div><h3>إزاي الخطأ بيوصل هنا؟</h3>`+PC(C_NEXT)+`<p>(إضافي) في [[Express 4]] لازم [[try/catch]] و [[next(err)]] مع [[async]]. من غيرها الخطأ مابيوصلش للـ [[handler]].</p>`,
"[[Validation]]: استمارة ناقصة. [[Cast]]: كاتب اسمك في خانة الرقم. [[11000]]: الرقم القومي ده متسجل قبل كده.",
"تفتكر [[CastError]] يبقى [[404]]. الـ [[id]] شكله أصلاً غلط، فالطلب نفسه غلط: [[400]]. الـ [[404]] لما الشكل صح ومفيش مستند.",
"نفس الـ [[error handler]] بأربع [[parameters]] من [[Week 8]].",
"الـ id شكله سليم بس مفيش todo بيه. findById بيرجع:",["CastError","11000","ValidationError","null، وانت ترد 404"],"مفيش [[error]] هنا، لازم تفحص [[null]] بنفسك."],
["Database errors",
"Three errors to memorize: ValidationError is 400, CastError is 400, and code 11000 is 409.",
PC(C_ERR)+TB(["Error","Cause","Code"],[["ValidationError","A schema rule failed: required, enum, minlength","400"],["CastError","/todos/abc is not a valid ObjectId","400"],["11000 duplicate key","A unique value such as email is already used","409 Conflict"],["Anything else","A server fault","500"]])+`<h3>Which error?</h3><div class="drill" data-drill="err"></div><h3>How does the error get here?</h3>`+PC(C_NEXT)+`<p>(Extra) In Express 4, async routes need try/catch and next(err). Without them the error never reaches the handler.</p>`,
"Validation: an incomplete form. Cast: your name written in the number box. 11000: this national ID is already registered.",
"Thinking CastError is 404. The id's very shape is wrong, so the request is wrong: 400. 404 is when the shape is right but no document exists.",
"The same four-parameter error handler as Week 8.",
"The id has a valid shape but no todo has it. findById gives:",["CastError","11000","ValidationError","null, and you answer 404"],"There is no error here; you must test for null yourself."],3);

const cd=s=>`<code dir="ltr">${escH(s)}</code>`;
const mk=(l,k)=>l.map(x=>({t:x[0],a:x[1],why:x[k]}));
const VL=[[cd("{ }"),"V","[[title is required]].","title is required."],[cd('{ title: "  Study  " }'),"S","بيتحفظ [[Study]] و [[priority]] بقت [[medium]].","Stored as Study, with priority medium."],[cd('{ title: "Study", priority: "urgent" }'),"V","مش في الـ [[enum]].","Not in the enum."],[cd('{ title: "Study", completed: "maybe" }'),"V","مش [[Boolean]].","Not a Boolean."],[cd('{ title: "Study", color: "red" }'),"S","(إضافي) الحقل اللي مش في الـ [[schema]] بيتساب.","(Extra) A field not in the schema is dropped."]];
const RT=[[cd("Todo.find({ completed: true })")+" (no match)","A","","" ],[cd("Todo.findById(id)")+" (no match)","N","",""],[cd("Todo.findOne({ title: \"x\" })")+" (no match)","N","",""],[cd("Todo.countDocuments()")+" (empty)","0","",""],[cd("Todo.findByIdAndDelete(id)")+" (found)","D","بترجع اللي اتمسح.","It returns the removed document."],[cd("Todo.create({ title: \"Study\" })"),"D","بترجع الجديد.","It returns the new document."]];
const QR=[[cd("{ completed: true }"),"14"],[cd('{ priority: { $in: ["high", "medium"] } }'),"134"],[cd('{ dueDate: { $lt: new Date("2026-12-01") } }'),"13"],[cd('{ title: { $regex: "exam", $options: "i" } }'),"13"],[cd('{ completed: false, priority: "low" }'),"2"]];
const QW={"14":["1 و 4","1 and 4"],"134":["من غير [[low]]","All except low"],"13":["1 و 3","1 and 3"],"2":["الشرطين مع بعض ([[AND]])","Both conditions together (AND)"]};
const EM=[["Comments on a post","R","بتزيد.","Growing."],["A user's shipping address","E","تبع واحد وصغير.","One owner, small."],["The author of a post","R","بيكتب بوستات كتير.","Writes many posts."],["3 tags on an article","E","قايمة محدودة.","A bounded list."],["Orders of a customer","R","بتزيد مع الوقت.","Growing over time."],["Image URLs of a product","E","مثال السلايد.","The slide's example."]];
const ER=[["POST with no title","400v"],["GET /todos/abc","400c"],["Sign-up with a used email","409"],["priority: \"urgent\"","400v"],["The database connection drops","500"]];
const LECTURE=EX({key:"web-programming/09",title:"Web Programming - Week 9",course:CRS,number:9,
meta:META("Week 9","Databases: MongoDB &amp; Mongoose","CSC3101 Week 9 slides"),parts:{ar:AR,en:EN},
drills:{
val:{choices:[{v:"S",label:{ar:"بيتحفظ",en:"Saved"}},{v:"V",label:"ValidationError"}],ar:mk(VL,2),en:mk(VL,3)},
ret:{choices:[{v:"A",label:"[ ]"},{v:"N",label:"null"},{v:"0",label:"0"},{v:"D",label:"document"}],ar:mk(RT,2),en:mk(RT,3)},
qry:{choices:[{v:"14",label:"<bdi dir=\"ltr\">1, 4</bdi>"},{v:"13",label:"<bdi dir=\"ltr\">1, 3</bdi>"},{v:"134",label:"<bdi dir=\"ltr\">1, 3, 4</bdi>"},{v:"2",label:"2"}],ar:QR.map(q=>({t:q[0],a:q[1],why:QW[q[1]][0]})),en:QR.map(q=>({t:q[0],a:q[1],why:QW[q[1]][1]}))},
emb:{choices:[{v:"E",label:"Embed"},{v:"R",label:"Reference"}],ar:mk(EM,2),en:mk(EM,3)},
err:{choices:[{v:"400v",label:"ValidationError · 400"},{v:"400c",label:"CastError · 400"},{v:"409",label:"11000 · 409"},{v:"500",label:"500"}],ar:ER.map(([t,a])=>({t,a})),en:ER.map(([t,a])=>({t,a}))}},
final:{ar:[
{text:"أكبر مشكلة في array الـ todos:",opts:["بطيء","مابيقبلش objects","بيضيع مع restart","محتاج npm"],correct:2,part:"p1",why:"مفيش [[persistence]]."},
{text:"أنهي جملة عن SQL و NoSQL صح؟",opts:["NoSQL دايماً أسرع","كل واحد مناسب لشكل بيانات","SQL بيخزن JSON","NoSQL جداول"],correct:1,part:"p2",why:"[[Neither is universally better]]."},
{text:"collection في MongoDB أقرب لـ:",opts:["table","row","column","database كاملة"],correct:0,part:"p3",why:"و [[document]] زي [[row]]."},
{text:"الـ connection string اتكتبت في server.js واترفعت على GitHub. أول حاجة:",opts:["تمسح السطر بس","تعمل npm install","تغير اسم الملف","تغير الباسورد، وتنقلها لـ .env"],correct:3,part:"p5",why:"السر اتسرب فعلاً."},
{text:"مين بيوصف الحقول وأنواعها؟",opts:["model","schema","document","populate"],correct:1,part:"p6",why:"والـ [[model]] بيشتغل بيها."},
{text:"الترتيب الصح:",opts:["listen، connect، dotenv","connect، dotenv، listen","dotenv، connect، listen","dotenv، listen، connect"],correct:2,part:"p7",why:"متستقبلش طلبات قبل الـ [[database]]."},
{text:"أنهي واحدة بترفض القيمة؟",opts:["enum","trim","default","timestamps"],correct:0,part:"p8",why:"الباقي بيعدل أو بيضيف."},
{text:"Todo.find() على collection فاضية، وبعدها if (!todos) return 404:",opts:["بيرجع 404","بيطلع error","بيرجع null","بيرجع 200 و []"],correct:3,part:"p9",why:"الـ [[array]] الفاضية [[truthy]]."},
{text:"findByIdAndUpdate رجعت القديم. الحل:",opts:["await مرتين","{ new: true }","populate()","sort()"],correct:1,part:"p9",why:"بترجع بعد التعديل."},
{text:"الأحدث الأول:",opts:["find().sort({ createdAt: 1 })","find().limit(-1)","find().sort({ createdAt: -1 })","find().select(\"new\")"],correct:2,part:"p11",why:"[[-1]] تنازلي."},
{text:"owner راجع كـ id مش اسم. ناقص:",opts:["populate(\"owner\")","ref","unique","trim"],correct:0,part:"p12",why:"[[ref]] موجودة وإلا [[populate]] مش هتعرف."},
{text:"كاتب ليه 500 بوست وبيغير اسمه. الأحسن:",opts:["embed الاسم في كل بوست","الاسم في .env","بوست واحد كبير","reference للكاتب"],correct:3,part:"p13",why:"تعديل في مكان واحد."},
{text:"GET /todos/abc:",opts:["404 لأن مفيش","400 CastError","409","500 دايماً"],correct:1,part:"p14",why:"شكل الـ [[id]] غلط."},
{text:"إيميل متكرر مع unique: true:",opts:["400","404","409","201"],correct:2,part:"p14",why:"[[11000]]."}],
en:[
{text:"The main problem with the todos array:",opts:["It is slow","It cannot hold objects","It is lost on restart","It needs npm"],correct:2,part:"p1",why:"No persistence."},
{text:"Which statement about SQL and NoSQL is right?",opts:["NoSQL is always faster","Each suits a different shape of data","SQL stores JSON","NoSQL has tables"],correct:1,part:"p2",why:"Neither is universally better."},
{text:"A MongoDB collection is closest to a:",opts:["table","row","column","whole database"],correct:0,part:"p3",why:"And a document is like a row."},
{text:"The connection string was written in server.js and pushed to GitHub. First:",opts:["Only delete the line","Run npm install","Rename the file","Change the password and move it to .env"],correct:3,part:"p5",why:"The secret has already leaked."},
{text:"What describes the fields and their types?",opts:["model","schema","document","populate"],correct:1,part:"p6",why:"The model works with it."},
{text:"The right order:",opts:["listen, connect, dotenv","connect, dotenv, listen","dotenv, connect, listen","dotenv, listen, connect"],correct:2,part:"p7",why:"No requests before the database."},
{text:"Which one rejects a value?",opts:["enum","trim","default","timestamps"],correct:0,part:"p8",why:"The others change or add."},
{text:"Todo.find() on an empty collection, then if (!todos) return 404:",opts:["Returns 404","Gives an error","Returns null","Returns 200 and []"],correct:3,part:"p9",why:"An empty array is truthy."},
{text:"findByIdAndUpdate returned the old version. Fix:",opts:["await twice","{ new: true }","populate()","sort()"],correct:1,part:"p9",why:"It returns the updated one."},
{text:"Newest first:",opts:["find().sort({ createdAt: 1 })","find().limit(-1)","find().sort({ createdAt: -1 })","find().select(\"new\")"],correct:2,part:"p11",why:"-1 is descending."},
{text:"owner comes back as an id, not a name. Missing:",opts:["populate(\"owner\")","ref","unique","trim"],correct:0,part:"p12",why:"ref exists already; populate does the fetching."},
{text:"An author has 500 posts and changes their name. Best design:",opts:["Embed the name in every post","The name in .env","One big post","A reference to the author"],correct:3,part:"p13",why:"One place to change."},
{text:"GET /todos/abc:",opts:["404, none exists","400 CastError","409","Always 500"],correct:1,part:"p14",why:"The id's shape is wrong."},
{text:"A repeated email with unique: true:",opts:["400","404","409","201"],correct:2,part:"p14",why:"11000."}]},
keyPoints:{ar:["[[schema]] وصف · [[model]] شغل · [[document]] مستند · [[collection]] مجموعة.","الترتيب: [[dotenv, connect, listen]].","[[find]] بترجع [[array]] · [[findById / findOne]] بترجع [[null]].","[[{ new: true }]] للنسخة الجديدة.","[[$in]] قايمة · [[$lt / $gt]] مقارنة · [[sort -1]] الأحدث.","[[ref]] بتقول منين · [[populate()]] بتجيب.","[[embed]] صغير وتبع واحد · [[reference]] مشترك أو بيكبر.","[[Validation 400]] · [[Cast 400]] · [[11000 → 409]].","[[.env]] في [[.gitignore]] دايماً."],
en:["Schema describes · model works · document = one record · collection = the group.","Order: dotenv, connect, listen.","find returns an array · findById / findOne return null.","{ new: true } for the updated version.","$in list · $lt / $gt comparison · sort -1 newest.","ref says where from · populate() fetches.","Embed small and owned by one · reference shared or growing.","Validation 400 · Cast 400 · 11000 = 409.",".env always in .gitignore."]},
glossary:[["Database","برنامج بيحفظ ويدير البيانات","Software that stores and manages data"],["Collection","مجموعة documents","A group of documents"],["Document","سجل شبه JSON","A JSON-like record"],["_id","المعرف الفريد","The unique identifier"],["ObjectId","نوع الـ _id","The type of _id"],["Atlas","MongoDB على الـ cloud","MongoDB in the cloud"],[".env","ملف الأسرار","The file that holds secrets"],["Mongoose","مكتبة ODM لـ MongoDB","An ODM for MongoDB"],["Schema","وصف الحقول والقواعد","Fields, types and rules"],["Model","أدوات التعامل مع collection","The tool that reads and writes a collection"],["populate","بيبدل الـ id بالمستند","Replaces an id with its document"],["Embed","جوه المستند الأب","Stored inside the parent"],["Reference","_id لمستند تاني","An _id of another document"],["CastError","id شكله غلط","A badly shaped id"],["11000","قيمة unique متكررة","Duplicate unique value"]]
});
