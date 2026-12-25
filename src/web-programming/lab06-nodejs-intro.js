/* Web & Network Programming (CSC3101) · Lab 6 · Introduction to Backend Development, Node.js. Source: Lab6.pptx (39 slides). */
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
const C_LOG=`// log.js
let num1 = 45
let num2 = 50
let add = _ => num1 + num2
let sub = _ => num1 - num2
let mul = _ => num1 * num2
let div = _ => num1 / num2
module.exports = { n1: num1, num2, addition: add, sub, mul, div }

// test.js
const logger = require('./log.js')
console.log('number 1       = ', logger.n1)
console.log('number 2       = ', logger.num2)
console.log('addition       = ', logger.addition())
console.log('subtraction    = ', logger.sub())
console.log('multiplication = ', logger.mul())
console.log('division       = ', logger.div())`;
const O_LOG=`$ node test.js
number 1       =  45
number 2       =  50
addition       =  95
subtraction    =  -5
multiplication =  2250
division       =  0.9`;
const C_EXP=`// way 1: one object
module.exports = { alias: functionOrVariable }

// way 2: one by one
exports.add = () => console.log('hello from add function')
exports.tt = 12

// way 3: a single function
var bb = () => console.log('rr')
module.exports = bb
// in test.js:
const loger = require('./log')
loger()          // rr`;
const C_WRAP=`(function (exports, require, module, __filename, __dirname) {
  // module code
});`;
const C_CACHE=`// log.js
console.log("hello from log.js")

// test.js
const logger1 = require('./log')
const logger2 = require('./log')
const logger3 = require('./log')

$ node test.js
hello from log.js`;
const C_NPM=`npm init        # initialize a new project (asks questions)
npm init -y     # the same with all defaults
npm install     # install dependencies
npm update      # update packages
npm audit       # check for vulnerabilities

npm i module-name                    # to dependencies
npm i --save-dev module-name         # to dev dependencies
npm i --save-dev module-name@1.19    # a specific version`;
const C_RUN=`$ node              # opens the REPL
> 2 + 3
5
$ node main.js      # runs a file
hello

node --check app.js                       # check syntax without executing
node --trace-warnings app.js              # stack traces for warnings
node --max-old-space-size=4096 app.js     # max memory in MB
node --require dotenv/config app.js       # preload a module first`;

PT(["الـ Backend في سطرين",
"الـ [[backend]] الجزء اللي المستخدم مابيشوفوش: بيعالج الـ [[requests]] ويدير البيانات. اسمه كمان [[data-access layer]] أو [[server-side]].",
`<p>السلايد راسم: [[Frontend]]، وبعده السيرفر وجواه الـ [[application]]، وبعده الـ [[database]]. السيرفر هو [[req receiver]]، والـ [[application]] هو [[req handler]]. وتطبيق ويب وتطبيق موبايل يقدروا يستخدموا نفس الـ [[back-end service]].</p><ul><li>يستضيف موقع.</li><li>يخزن وينظم ويقدم البيانات.</li><li>يبعت إيميلات و [[push notifications]].</li><li>[[Authentication and security]].</li><li>[[Scalability]]: يستحمل كل الطلبات اللي جاية.</li></ul>`,
"تطبيق [[Uber]] على [[Android]] و [[iPhone]] والموقع: تلات واجهات، و [[backend]] واحد.",
"تفتكر لكل واجهة [[backend]] لوحدها. الـ [[API]] واحدة والكل بيكلمها.",
"نفس أول جزء في [[Week 7]].",
"في رسمة السلايد، مين الـ req handler؟",["المتصفح","الـ application اللي جوه السيرفر","الـ database","الـ mobile app"],"السيرفر بيستقبل، والـ [[application]] بيتعامل."],
["The backend in two lines",
"The backend is the part the user does not see: it processes requests and manages data. Also called the data-access layer or server-side.",
`<p>The slide draws: frontend, then the server with the application inside it, then the database. The server is the req receiver, the application the req handler. A web app and a mobile app can use the same back-end service.</p><ul><li>Hosts a website.</li><li>Stores, organizes and serves data.</li><li>Sends emails or push notifications.</li><li>Authentication and security.</li><li>Scalability: capacity for all incoming requests.</li></ul>`,
"Uber on Android, iPhone and the web: three front ends, one backend.",
"Thinking each front end has its own backend. There is one API and all of them call it.",
"The same as the first part of Week 7.",
"In the slide's drawing, which is the req handler?",["The browser","The application inside the server","The database","The mobile app"],"The server receives; the application handles."],1);

PT(["إمتى Node.js وإمتى لأ",
"مناسب لـ [[I/O]] كتير وتطبيقات سريعة التوسع. مش مناسب للحسابات التقيلة.",
TB(["مناسب","مش مناسب"],[["[[Ecommerce, blogging, chat apps]]","[[Video processing]]"],["[[Social networking, simple games]]","[[3D games]]"],["[[Content management systems]]","[[Traffic mapping]]"]])+`<ul><li>ليه نستخدمه: [[JavaScript]] في الناحيتين، سهل لو بتعرف [[JS]]، سريع وبيتوسع، و [[ecosystem]] كبير. بيستخدمه [[PayPal, Netflix, Uber]].</li><li>لو جزء محتاج حساب تقيل: [[microservice structure]]، لغة تانية للجزء ده و [[Node]] للباقي.</li></ul>`,
"جرسون واحد سريع جداً ينفع لمطعم فيه طلبات كتير صغيرة. لو طلبت منه يعجن 100 كيلو، كل الترابيزات هتستنى.",
"\"[[Node]] ضعيف\". لأ، هو [[single-threaded]] فالحساب الطويل بيوقف الباقي.",
"السبب هيوضح في [[event loop]] بتاع [[Lab 7]].",
"شركة عندها شات ومعالجة فيديو. الأحسن:",["Node للكل","من غير Node","Node للشات ولغة تانية لخدمة الفيديو","الفيديو في المتصفح"],"[[microservices]]."],
["When to use Node.js, and when not",
"It suits a lot of I/O and apps that grow fast. It does not suit heavy computation.",
TB(["Good for","Not for"],[["Ecommerce, blogging, chat apps","Video processing"],["Social networking, simple games","3D games"],["Content management systems","Traffic mapping"]])+`<ul><li>Why use it: JavaScript on both sides, easy if you know JS, fast and scalable, a large open-source ecosystem. Used by PayPal, Netflix, Uber.</li><li>If one part needs heavy computing: a microservice structure, another language for that part and Node for the rest.</li></ul>`,
"One very fast waiter suits a restaurant with many small orders. Ask them to knead 100 kg of dough and every table waits.",
"\"Node is weak.\" No, it is single-threaded, so a long calculation blocks everything else.",
"The reason becomes clear with the event loop in Lab 7.",
"A company has chat and video processing. Best:",["Node for everything","No Node at all","Node for chat, another language for the video service","Video in the browser"],"Microservices."],2);

PT(["التشغيل: REPL وملفات و flags",
"[[node]] لوحدها بتفتح [[REPL]]، و [[node file.js]] بتشغل ملف. و [[REPL = Read, Evaluate, Print, Loop]].",
PC(C_RUN)+`<ul><li>[[Node]] مش لغة ولا [[framework]]: [[runtime environment]]، فيه [[JavaScript engine]] وحاجات زيادة زي [[file system]] و [[network]].</li></ul>`,
"[[REPL]] زي الآلة الحاسبة: تكتب، يحسب، يطبع، ويستنى اللي بعده.",
"تكتب "+IC("node main.js")+" وانت جوه الـ [[REPL]]. اخرج الأول بـ [[Ctrl+C]] مرتين.",
"زي [[Console]] في [[DevTools]].",
"عايز تتأكد إن الملف مفيهوش syntax error من غير ما يشتغل:",["node --check app.js","node app.js","npm audit","node -v"],"[[check syntax without executing]]."],
["Running: REPL, files and flags",
"node alone opens the REPL; node file.js runs a file. REPL = Read, Evaluate, Print, Loop.",
PC(C_RUN)+`<ul><li>Node is not a language or a framework: it is a runtime environment with a JavaScript engine plus extra objects such as the file system and network.</li></ul>`,
"The REPL is like a calculator: you type, it evaluates, prints, and waits for the next.",
"Typing node main.js while inside the REPL. Leave it first with Ctrl+C twice.",
"Like the Console in DevTools.",
"You want to be sure a file has no syntax error without running it:",["node --check app.js","node app.js","npm audit","node -v"],"Check syntax without executing."],0);

PT(["تلات أنواع Modules، والـ aliases",
"[[built-in]] مع [[Node]]، و [[npm]] بتتنزل، و [[user defined (local)]] بتاعتك. والاسم اللي تصدر بيه هو اللي تستورد بيه.",
PC(C_LOG)+PC(O_LOG)+`<ul><li>من غير [[module.exports]] كل دالة ومتغير [[private]] للملف.</li><li>هنا [[num1]] طلع باسم [[n1]]، و [[add]] باسم [[addition]]. لو استخدمت "`+IC("logger.add()")+`" هيطلع [[error]].</li><li>الـ [[built-in]] ينفع بـ [[prefix]]: "`+IC("require('node:os')")+`".</li></ul>`,
"اسم الشهرة: الناس بره تعرفه بـ [[n1]] حتى لو اسمه في البطاقة [[num1]].",
"تنادي [[logger.num1]]. النتيجة [[undefined]]، ولو دالة: [[TypeError: logger.add is not a function]].",
"نفس [[math.js]] في [[Week 7]] وزاد الـ [[alias]].",
"module.exports = { total: sum }. إزاي تنادي الدالة من ملف تاني؟",["m.sum()","sum()","m.exports.sum()","m.total()"],"الاسم اللي على الشمال هو اللي بيظهر بره."],
["Three kinds of module, and aliases",
"Built-in ships with Node, npm modules are downloaded, user-defined (local) ones are yours. The name you export is the name you import.",
PC(C_LOG)+PC(O_LOG)+`<ul><li>Without module.exports every function and variable is private to its module.</li><li>Here num1 is exported as n1 and add as addition. Using logger.add() raises an error.</li><li>Built-ins may take a prefix: ${IC("require('node:os')")}.</li></ul>`,
"A stage name: outside, people know it as n1 even if its ID card says num1.",
"Calling logger.num1. You get undefined; for a function: TypeError: logger.add is not a function.",
"The same as math.js in Week 7, plus the alias.",
"module.exports = { total: sum }. How do you call it from another file?",["m.sum()","sum()","m.exports.sum()","m.total()"],"The name on the left is what shows outside."],3);

PT(["تلات طرق للتصدير",
"[[object]] كامل، أو [[exports.name]] واحدة واحدة، أو دالة واحدة بس.",
PC(C_EXP)+`<p>في الطريقة التالتة [[require]] بترجع الدالة نفسها، فتناديها على طول.</p>`,
"تسلم شنطة فيها كل حاجة، أو تسلم كل قطعة لوحدها، أو تسلم مفتاح واحد.",
"(إضافي) تكتب "+IC("exports = { add }")+". ده بيغير المتغير بس ومابيصدرش حاجة. استخدم [[module.exports]].",
"[[require()]] دايماً بترجع اللي في [[module.exports]].",
"log.js فيه module.exports = bb (دالة). في test.js:",["loger.bb()","loger()","exports.bb()","new loger.bb"],"المستورد هو الدالة نفسها."],
["Three ways to export",
"A whole object, exports.name one at a time, or a single function.",
PC(C_EXP)+`<p>In the third way require returns the function itself, so you call it directly.</p>`,
"Handing over a bag with everything, handing over each piece, or handing over one key.",
"(Extra) Writing exports = { add }. That only changes the variable and exports nothing. Use module.exports.",
"require() always returns what is in module.exports.",
"log.js has module.exports = bb (a function). In test.js:",["loger.bb()","loger()","exports.bb()","new loger.bb"],"What you imported is the function itself."],1);

PT(["الـ Module Wrapper",
"[[Node]] مابيشغلش كودك على طول: بيلفه جوه دالة الأول. ومن هنا جم [[require]] و [[module]] و [[__dirname]].",
PC(C_WRAP)+TB(["[[Parameter]]","إيه هو"],[[IC("exports / module"),"للتصدير"],[IC("require"),"للاستيراد"],[IC("__filename"),"اسم الملف الحالي بمساره"],[IC("__dirname"),"فولدر الملف الحالي"]]),
"كل ساكن في شقة ليها باب: متغيراتك مابتخرجش للجيران لوحدها.",
"تفتكر [[require]] و [[__dirname]] متغيرات [[global]]. دول [[parameters]] للدالة اللي ملفك ملفوف فيها.",
"متغيرات الدالة محلية: نفس قاعدة الـ [[scope]] في [[Week 5]].",
"ليه متغير let x في log.js مش ظاهر في test.js؟",["كل ملف بيتلف في دالة لوحده","let ممنوعة في Node","الملفات بتشتغل بالتوازي","لازم npm"],"الـ [[scope]] بتاعه هو الدالة."],
["The module wrapper",
"Node does not run your code directly: it first wraps it inside a function. That is where require, module and __dirname come from.",
PC(C_WRAP)+TB(["Parameter","What it is"],[[IC("exports / module"),"For exporting"],[IC("require"),"For importing"],[IC("__filename"),"The current file's full name"],[IC("__dirname"),"The current file's folder"]]),
"Each tenant has a flat with a door: your variables do not walk out to the neighbours.",
"Thinking require and __dirname are global variables. They are parameters of the function your file is wrapped in.",
"A function's variables are local: the scope rule of Week 5.",
"Why is let x in log.js not visible in test.js?",["Each file is wrapped in its own function","let is not allowed in Node","Files run in parallel","npm is needed"],"Its scope is that function."],0);

PT(["الـ Module Caching",
"أول [[require]] بيشغل الملف ويحفظ [[exports]]. اللي بعده بياخد المحفوظ من غير تشغيل.",
PC(C_CACHE)+`<p>[[require]] تلات مرات، والطباعة مرة واحدة. الهدف: الأداء.</p>`,
"تطبخ مرة وتحط في التلاجة: تاني مرة بتسخن مش بتطبخ.",
"تستنى الرسالة تتطبع تلات مرات. الكود اللي بره الدوال بيشتغل مرة واحدة لكل تشغيل.",
"عشان كده [[mongoose.connect]] مرة واحدة كفاية للمشروع كله.",
"ملف فيه let n = 0 ودالة inc بتزود. ملفين عملوا له require وكل واحد نادى inc() مرة. n =",["1 في كل ملف","0","2","error"],"الاتنين بيشاركوا نفس النسخة المحفوظة."],
["Module caching",
"The first require runs the file and stores its exports. Later ones get the stored result without running it.",
PC(C_CACHE)+`<p>Three requires, one printed line. The purpose is performance.</p>`,
"Cook once and put it in the fridge: the second time you warm it, you do not cook.",
"Expecting the message three times. Code outside functions runs once per run of the program.",
"This is why one mongoose.connect is enough for the whole project.",
"A file has let n = 0 and inc() that adds one. Two files require it and each calls inc() once. n is:",["1 in each file","0","2","an error"],"Both share the same cached copy."],2);

PT(["الـ npm وأرقام الإصدارات",
"الإصدار تلات أرقام: [[major.minor.patch]]. والعلامة قبله بتقول [[npm]] يحدث لحد فين.",
PC(C_NPM)+TB(["العلامة","بتقبل"],[[IC("*"),"كل التحديثات"],[IC("^2.2.1"),"[[minor]] و [[patch]] بس (نفس الـ [[major]])"],[IC("~2.2.1"),"[[patch]] بس"],[IC("> >= <= <"),"أكبر أو أصغر"],[IC("2.2.1 || >2.2.1 <3.0.0"),"دمج شروط"],[IC("2.2.1"),"الإصدار ده بالظبط"]])+`<p>[[npm]] أداة وموقع فيه أكتر من مليون [[package]]. و [[devDependencies]] للتطوير بس، والـ [[dependencies]] للتطوير والـ [[production]].</p><h3>هيتقبل؟</h3><div class="drill" data-drill="ver"></div>`,
"[[major]]: موديل عربية جديد. [[minor]]: إضافة كماليات. [[patch]]: تصليح عيب.",
"\"السلايد عن "+IC("^")+" بيقول [[minor]] بس\". (توضيح) هي كمان بتقبل [[patch]]، المهم إن الـ [[major]] ثابت.",
"نفس "+IC('"^4.19.2"')+" بتاعة [[express]] في [[Week 7]].",
"\"express\": \"^4.19.2\". أنهي إصدار مش هيتنزل لوحده؟",["4.19.3","4.20.0","4.21.2","5.0.0"],"الـ [[major]] اتغير."],
["npm and version numbers",
"A version is three numbers, major.minor.patch, and the sign before it says how far npm may update.",
PC(C_NPM)+TB(["Sign","Accepts"],[[IC("*"),"All updates"],[IC("^2.2.1"),"Minor and patch only (same major)"],[IC("~2.2.1"),"Patch only"],[IC("> >= <= <"),"Greater or less than"],[IC("2.2.1 || >2.2.1 <3.0.0"),"Combined conditions"],[IC("2.2.1"),"Exactly this version"]])+`<p>npm is a tool and a website with more than a million packages. devDependencies are for development only; dependencies for development and production.</p><h3>Accepted?</h3><div class="drill" data-drill="ver"></div>`,
"Major: a new car model. Minor: added features. Patch: a repaired fault.",
"\"The slide on ^ says minor only.\" (Clarification) It accepts patches too; what matters is that the major stays.",
"The same \"^4.19.2\" as express in Week 7.",
"\"express\": \"^4.19.2\". Which version will not be installed by itself?",["4.19.3","4.20.0","4.21.2","5.0.0"],"The major changed."],3);

const VV=[["^2.2.1 → 2.3.0","Y"],["^2.2.1 → 3.0.0","N"],["~2.2.1 → 2.2.9","Y"],["~2.2.1 → 2.3.0","N"],["2.2.1 → 2.2.2","N"],["* → 9.0.0","Y"]].map(([t,a])=>({t:`<code dir="ltr">${t}</code>`,a}));
const LECTURE=EX({key:"web-programming/lab06",title:"Web Programming - Lab 6",course:CRS,number:6,
meta:META("Lab 6","Introduction to Backend Development: Node.js","CSC3101 Lab 6 slides"),parts:{ar:AR,en:EN},
drills:{ver:{choices:[{v:"Y",label:{ar:"أيوه",en:"Yes"}},{v:"N",label:{ar:"لأ",en:"No"}}],ar:VV,en:VV}},
final:{ar:[
{text:"REPL اختصار:",opts:["Run, Execute, Process, Load","Read, Evaluate, Print, Loop","Request, Event, Promise, Listen","Read, Edit, Publish, Launch"],correct:1,part:"p3",why:"بيقرا ويحسب ويطبع ويكرر."},
{text:"أنهي تطبيق مش مناسب لـ Node لوحده؟",opts:["شات","مدونة","معالجة فيديو","متجر"],correct:2,part:"p2",why:"حساب تقيل."},
{text:"module.exports = { n1: num1 }. في الملف التاني logger.num1:",opts:["undefined","قيمة num1","error دايماً","null"],correct:0,part:"p4",why:"الاسم بره [[n1]]."},
{text:"أنهي نوع مش من أنواع الـ modules في السلايد؟",opts:["Built in","User defined","npm","Browser"],correct:3,part:"p4",why:"التلاتة: [[built in, npm, user defined]]."},
{text:"exports.tt = 12. في التاني const m = require(\"./log\"). القيمة:",opts:["m()","m.tt","tt","m.exports"],correct:1,part:"p5",why:"خاصية على [[exports]]."},
{text:"مين من دول مش parameter في الـ wrapper؟",opts:["require","__dirname","console","module"],correct:2,part:"p6",why:"[[console]] متاح [[global]]."},
{text:"require نفس الملف 5 مرات وفيه console.log بره الدوال. الطباعة:",opts:["مرة","5","0","4"],correct:0,part:"p7",why:"[[caching]]."},
{text:"في 4.19.2، الرقم 19 هو:",opts:["major","patch","build","minor"],correct:3,part:"p8",why:"[[major.minor.patch]]."},
{text:"npm audit بيعمل إيه؟",opts:["يحدث الحزم","يدور على ثغرات","يمسح node_modules","يعمل package.json"],correct:1,part:"p8",why:"[[check for vulnerabilities]]."},
{text:"~1.4.2 بيقبل:",opts:["1.5.0","2.0.0","1.4.9","1.3.9"],correct:2,part:"p8",why:"[[patch]] بس."}],
en:[
{text:"REPL stands for:",opts:["Run, Execute, Process, Load","Read, Evaluate, Print, Loop","Request, Event, Promise, Listen","Read, Edit, Publish, Launch"],correct:1,part:"p3",why:"It reads, evaluates, prints and repeats."},
{text:"Which app does not suit Node alone?",opts:["Chat","A blog","Video processing","A shop"],correct:2,part:"p2",why:"Heavy computation."},
{text:"module.exports = { n1: num1 }. In the other file, logger.num1 is:",opts:["undefined","num1's value","always an error","null"],correct:0,part:"p4",why:"Outside, its name is n1."},
{text:"Which is not a kind of module in the slides?",opts:["Built in","User defined","npm","Browser"],correct:3,part:"p4",why:"The three: built in, npm, user defined."},
{text:"exports.tt = 12. In the other file const m = require(\"./log\"). The value is:",opts:["m()","m.tt","tt","m.exports"],correct:1,part:"p5",why:"A property on exports."},
{text:"Which is not a parameter of the wrapper?",opts:["require","__dirname","console","module"],correct:2,part:"p6",why:"console is available globally."},
{text:"A file with a console.log outside functions is required 5 times. It prints:",opts:["Once","5 times","Never","4 times"],correct:0,part:"p7",why:"Caching."},
{text:"In 4.19.2, the 19 is the:",opts:["major","patch","build","minor"],correct:3,part:"p8",why:"major.minor.patch."},
{text:"What does npm audit do?",opts:["Updates packages","Checks for vulnerabilities","Deletes node_modules","Creates package.json"],correct:1,part:"p8",why:"Check for vulnerabilities."},
{text:"~1.4.2 accepts:",opts:["1.5.0","2.0.0","1.4.9","1.3.9"],correct:2,part:"p8",why:"Patches only."}]},
keyPoints:{ar:["[[Node]] مناسب لـ [[I/O]]، مش للحساب التقيل.","تلات أنواع [[modules]]: [[built in, npm, user defined]].","الاسم في [[module.exports]] هو اللي يتنادى.","كل ملف ملفوف في دالة: [[exports, require, module, __filename, __dirname]].","[[require]] بيتخزن: الملف بيشتغل مرة.","علامة "+IC("^")+" نفس الـ [[major]] · "+IC("~")+" نفس الـ [[minor]]."],
en:["Node suits I/O, not heavy computation.","Three kinds of module: built in, npm, user defined.","The name in module.exports is the one you call.","Every file is wrapped: exports, require, module, __filename, __dirname.","require is cached: the file runs once.","^ keeps the major · ~ keeps the minor."]},
glossary:[["REPL","سطر تفاعلي لتجربة الكود","An interactive prompt for running code"],["Module wrapper","الدالة اللي ملفك ملفوف فيها","The function around your file"],["Caching","حفظ نتيجة أول require","Storing the result of the first require"],["Alias","اسم تاني للتصدير","Another name used when exporting"],["Microservice","خدمة صغيرة لوحدها","A small independent service"],["LTS","إصدار بدعم طويل","Long-term support"]]
});
