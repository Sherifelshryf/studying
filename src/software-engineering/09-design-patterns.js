/* Software Engineering · Lecture 9 · Design patterns. Source: Lect 9.pdf */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const IG=(s,c)=>FG(`<img ${s} alt="${c.replace(/<[^>]+>|\[\[|\]\]|"/g,"")}">`,c);
const TB=(h,r)=>`<table><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const IM={single:'src="asset:l9-single.png"',del:'src="asset:l9-del.png"',stack:'src="asset:l9-stack.png"',ao:'src="asset:l9-ao.png"',train:'src="asset:l9-train.png"',anti:'src="asset:l9-anti.png"',obs:'src="asset:l9-obs.png"',mvc:'src="asset:l9-mvc.png"'};
const GOF=[["Creational","Abstract Factory, Factory Method, Builder, Prototype, <strong>Singleton</strong>"],["Structural","Adapter, Bridge, Composite, Decorator, Façade, Flyweight, Proxy"],["Behavioural","Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, <strong>Observer</strong>, State, Strategy, Template Method, Visitor"]];
const C1=`<pre><code>public class Company {
  private static Company theCompany;
  private Company() { }
  public static Company getInstance() {
    if (theCompany == null)
      theCompany = new Company();
    return theCompany;
  }
}</code></pre>`;
const C2=`<pre><code>public final class Point {
  private final int x, y;
  public Point(int x, int y) { this.x = x; this.y = y; }
  public int getX() { return x; }
  public Point move(int dx) { return new Point(x + dx, y); }
}</code></pre>`;
const C3=`<pre><code>class Stack {
  private LinkedList list = new LinkedList();
  void push(Object o) { list.addFirst(o); }
  Object pop() { return list.removeFirst(); }
  boolean isEmpty() { return list.isEmpty(); }
}</code></pre>`;
const C4=`<pre><code>interface Observer { void update(String news); }
class Agency {
  private List&lt;Observer&gt; observers = new ArrayList&lt;&gt;();
  void attach(Observer o) { observers.add(o); }
  void detach(Observer o) { observers.remove(o); }
  void publish(String n) { for (Observer o : observers) o.update(n); }
}</code></pre>`;

const AR=[
{id:"p1",title:"Design pattern يعني إيه",
 idea:"[[Design pattern]] = <strong>[[problem + solution]]</strong> في [[context]]. تصميم بيتعاد استخدامه، مش كود.",
 body:`<p>[[A solution to a recurring design problem within a particular context]]. وصفه غالباً مستقل عن لغة البرمجة وتفاصيل التنفيذ.</p>`+TB(["[[Class libraries]]","[[Design patterns]]"],[["[[Reusable code]] ([[String, Math]])","[[Reusable design]]"],["[[Language dependent]]","[[Language independent]]"]])+`<p>فوايدها زي Lecture 8: [[common language]]، وجودة أحسن ووقت أقل.</p>`,
 example:"[[Library]]: كرسي جاهز تشتريه. [[Pattern]]: رسمة نجار لكرسي، وتعمله من أي خشب.",
 mistake:"\"[[ArrayList]] ده [[pattern]]\". لأ، ده [[class]] في [[library]] ومربوطة بـ [[Java]].",
 linkback:"نفس فكرة الـ [[patterns]] في Lecture 8 p1 بس على مستوى الـ [[classes]].",
 q:{text:"أنهي جملة صح؟",opts:["Design patterns مربوطة بلغة","Class libraries هي reusable design","Design patterns مستقلة عن اللغة","الاتنين نفس الحاجة"],correct:2,why:"[[Libraries]] كود ومربوطة بلغة. [[Patterns]] تصميم."}},
{id:"p2",title:"إزاي بنوصف pattern",
 idea:"أربع حاجات أساسية: <strong>الاسم، الغرض، الحل، القيود</strong>. والباقي قوالب بتفصلهم.",
 body:TB(["[[Template]]","معناه"],[["[[Context]]","الموقف العام"],["[[Problem]]","الصعوبة في جملة أو اتنين"],["[[Forces]]","الاعتبارات اللي بتأثر على الحل"],["[[Solution]]","الطريقة المقترحة"],["[[Antipatterns]]","([[optional]]) حلول أسوأ أو مش شغالة هنا"],["[[Related patterns]]","([[optional]]) شبهه"],["[[References]]","مين عمله أو ألهمه"]])+`<h3>قالب الـ GoF</h3><p>[[Name, Intent, Problem, Solution, Structure (class diagram), Participants, Consequences, Implementation, Examples]].</p>`,
 example:"وصفة طبخ: اسم، مناسبة، مقادير، طريقة، و\"متعملش كده\".",
 mistake:"تلخبط [[forces]] بـ [[problem]]. [[Problem]] السؤال، و[[forces]] الشروط اللي بتصعّبه.",
 linkback:"بيفصّل تعريف [[problem + solution + context]] في p1.",
 q:{text:"\"الـ constructor الـ public مش بيضمن instance واحدة\" دي في وصف Singleton تبقى:",opts:["Solution","Force","Antipattern","Reference"],correct:1,why:"اعتبار لازم الحل يحترمه."}},
{id:"p3",title:"تلات عائلات",
 idea:"[[Creational]] = إنشاء. [[Structural]] = تركيب. [[Behavioral]] = تفاعل وتوزيع مسؤوليات.",
 body:TB(["[[Category]]","بتهتم بـ"],[["[[Creational]]","[[the creation of objects]]"],["[[Structural]]","[[composition of classes or objects into larger structures]]"],["[[Behavioral]]","[[ways in which classes interact and distribute responsibilities]] (الـ [[flow of control]])"]])+`<h3>أنماط الـ GoF الـ 23</h3>`+TB(["العائلة","[[Patterns]]"],GOF)+`<h3>الخمسة بتوع المحاضرة</h3>`+TB(["العائلة","المختار"],[["[[Creational]]","[[Singleton, Immutable]]"],["[[Structural]]","[[Delegation, Abstraction-Occurrence]]"],["[[Behavioral]]","[[Observer]]"]])+`<div class="drill" data-drill="fam"></div>`,
 example:"مطعم: توظيف الشيف ([[creational]])، تركيب المطبخ ([[structural]])، وإزاي الطلب بيمشي ([[behavioral]]).",
 mistake:"[[Singleton]] مش [[structural]] عشان اسمه \"واحد\". هو بيتحكم في <strong>الإنشاء</strong>.",
 linkback:"بيرتب اللي جاي: p4 لـ p10.",
 q:{text:"Pattern بيحدد إزاي objects بتبلّغ بعضها. العائلة:",opts:["Creational","Structural","Behavioral","Architectural"],correct:2,why:"تفاعل وتوزيع مسؤوليات."}},
{id:"p4",title:"Singleton",
 idea:"[[private constructor]] + [[private static]] متغير + [[public static getInstance()]] = [[instance]] واحدة ومكان واحد توصلها منه.",
 body:TB(["",""],[["[[Context]]","[[classes]] لازم يبقى منها [[instance]] واحدة: [[Company, University, Main Window]]"],["[[Problem]]","إزاي نضمن مفيش غيرها، ونوفر [[global point of access]]؟"],["[[Forces]]","[[public constructor]] مش بيضمن. ولازم تبقى متاحة لكل اللي محتاجها"],["[[Solution]]","[[constructor]] خاص، و[[static method]] بتنشئها أول مرة وتحفظها وترجعها كل مرة"]])+IG(IM.single,"[[theCompany]] و[[getInstance()]] تحتهم خط = [[static]]")+C1,
 example:"رئيس الجامعة: أي كلية تطلبه بيرد نفس الشخص، ومحدش يقدر \"يعمل\" واحد جديد.",
 mistake:"تسيب الـ [[constructor]] عام وتقول \"محدش هيستخدمه\". لازم [[private]] عشان الـ [[compiler]] يمنع.",
 linkback:"[[static]] والـ [[underline]] من Lecture 5 p8. الـ [[private]] من p7.",
 q:{text:"ليه getInstance لازم static؟",opts:["عشان أسرع","عشان ننادى عليها من غير object، ومفيش طريقة نعمل object من برا","عشان private","عشان تبقى abstract"],correct:1,why:"الـ [[constructor]] خاص، فمفيش [[object]] نبدأ منه."}},
{id:"p5",title:"Immutable",
 idea:"القيم بتتحدد في الـ [[constructor]] <strong>بس</strong>، وبعدها مفيش أي [[method]] تغيرها.",
 body:TB(["",""],[["[[Context]]","[[object]] حالته مش بتتغير بعد الإنشاء"],["[[Problem]]","إزاي نعمل [[class]] كده؟"],["[[Forces]]","ممنوع أي ثغرة ([[no loopholes]]) تسمح بتعديل \"غير قانوني\""],["[[Solution]]","الـ [[constructor]] المكان الوحيد لتحديد القيم، والـ [[methods]] متغيرش [[instance variables]]"]])+C2+`<p>لو محتاج قيمة جديدة (شرح إضافي): رجّع [[object]] جديد، زي [[move]] فوق.</p>`,
 example:"شهادة ميلاد مطبوعة: لو فيها غلط بتطلع واحدة جديدة، مش بتشطب.",
 mistake:"تعمل [[setX()]] أو ترجع [[list]] داخلية يقدر حد يعدلها. دي ثغرات.",
 linkback:"زي [[Singleton]] في p4: [[creational]] وبيتحكم في الـ [[constructor]].",
 q:{text:"أنهي method بتكسر Immutable؟",opts:["getX()","toString()","setX(int x)","equals()"],correct:2,why:"بتغير [[instance variable]] بعد الإنشاء."}},
{id:"p6",title:"Delegation",
 idea:"[[class]] تانية عندها الـ [[method]]؟ <strong>خليها عندك كـ [[object]] ونادي عليها</strong>، بدل ما تورثها غلط.",
 body:TB(["",""],[["[[Context]]","بتكتب [[method]]، ولقيت [[class]] تانية فيها الخدمة، والوراثة مش مناسبة (مفيش [[is-a]])"],["[[Problem]]","إزاي نستفيد من [[method]] موجودة؟"],["[[Forces]]","تقليل تكلفة التطوير بـ [[reuse]]"],["[[Solution]]","[[delegating method]] في الـ [[Delegator]] بتنادي [[method]] في الـ [[Delegate]]، ولازم [[association]] بينهم"]])+IG(IM.del,"[[Delegator]] عنده [[Delegate]] وبينادي [[delegate.method()]]")+IG(IM.stack,"[[Stack]] جواها [[LinkedList]]: [[push]] بتنادي [[addFirst]]")+C3,
 example:"المدير عايز تقرير، فبيطلبه من المحاسب ويسلّمه للعميل. العميل شايف المدير بس.",
 mistake:"تفتكر إن الـ [[delegator]] بيورث. لأ، علاقة <strong>[[has-a]]</strong>.",
 linkback:"الـ [[isa rule]] والوراثة من Lecture 5 p15، والـ [[aggregation]] من p14.",
 q:{text:"في رسمة Stack، الـ delegate هو:",opts:["Stack","LinkedList","push()","العميل"],correct:1,why:"هو اللي بيعمل الشغل. [[Stack]] الـ [[delegator]]."}},
{id:"p7",title:"Delegation: الـ anti-patterns",
 idea:"غلطتين: <strong>تورّث</strong> عشان [[method]]، أو <strong>تنسخ</strong> الكود.",
 body:`<ol><li>[[Overuse of generalization]]: [[Stack extends LinkedList]]. المشكلة: [[Stack]] هتورث [[addLast, addAfter, removeLast]]، فأي حد يقدر يحط في النص ويكسر الـ [[LIFO]]. و[[Stack]] مش [[is-a LinkedList]].</li><li>[[Duplication of chunks of code]]: لو فيه غلطة هتصلحها في أكتر من مكان.</li></ol><h3>مبدأين بيجمعهم الـ pattern</h3><ul><li>[[Favor association over inheritance]] لما قوة الوراثة الكاملة مش محتاجة.</li><li>تجنب تكرار الكود.</li></ul>`,
 example:"عايز تشرب قهوة من كافيه، فبتشتري كوباية. مش بتورث الكافيه كله بديونه.",
 mistake:"تقول إن المشكلة في السرعة. المشكلة إن [[methods]] مش مناسبة بقت متاحة.",
 linkback:"بيوضح ليه p6 أحسن.",
 q:{text:"ليه Stack extends LinkedList غلط؟",opts:["Java بتمنعه","بيورث عمليات بتكسر ترتيب الـ Stack","محتاج interface","مفيش push"],correct:1,why:"زي إضافة في النص. السلايد حاطة السؤال ده بالظبط."}},
{id:"p8",title:"Abstraction-Occurrence",
 idea:"المشترك في [[class]] اسمها [[abstraction]]، والمختلف في [[class]] اسمها [[occurrence]]، و<strong>1 لـ *</strong> بينهم.",
 body:TB(["",""],[["[[Context]]","مجموعة [[objects]] مشتركة في معلومات ومختلفة في حاجات مهمة"],["[[Problem]]","إيه أحسن تمثيل؟"],["[[Forces]]","من غير تكرار المعلومات المشتركة"],["[[Solution]]","[[abstraction class + occurrence class + one-to-many association]]"]])+IG(IM.ao,"[[Title—LibraryItem]] و[[TVSeries—Episode]]")+TB(["[[Abstraction]]","[[Occurrence]]"],[["[[Title (name, author, isbn)]]","[[LibraryItem (barCodeNumber)]]"],["[[TVSeries (seriesName, producer)]]","[[Episode (number, title, storySynopsis)]]"],["[[ScheduledTrain (number)]]","[[SpecificTrain (date)]]"]])+IG(IM.train,"مثال أكبر: القطر المجدول ورحلة يوم معين، وكل واحد مقسم لـ [[legs]]"),
 example:"فيلم في السينما: اسمه ومدته ([[abstraction]])، وكل عرض الساعة كام في أنهي قاعة ([[occurrence]]).",
 mistake:"تحط [[barCodeNumber]] في [[Title]]. ده بيختلف من نسخة لنسخة، فمكانه الـ [[occurrence]].",
 linkback:"زي [[RegularFlight / SpecificFlight]] في Lecture 5 p18.",
 q:{text:"محاضرة SE كل أسبوع: اسم المادة والدكتور ثابتين، التاريخ والقاعة بيتغيروا. القاعة تبقى في:",opts:["Abstraction","Occurrence","الاتنين","Singleton"],correct:1,why:"بتختلف من مرة للتانية."}},
{id:"p9",title:"Abstraction-Occurrence: الـ anti-patterns",
 idea:"[[class]] واحدة أو وراثة: الاتنين <strong>بيكرروا</strong> المعلومات المشتركة في كل نسخة.",
 body:IG(IM.anti,"على الشمال وراثة، وعلى اليمين [[class]] واحدة. الاتنين غلط")+`<ol><li><strong>[[Single class]]</strong>: كل نسخة [[object]] فيه [[name, author, isbn]] مكررة.</li><li><strong>[[Inheritance]]</strong>: [[LibraryItem extends Title]] بيورث نفس الـ [[attributes]]، فكل [[object]] برضه شايل نسخة. نفس النتيجة.</li></ol>`,
 example:"10 نسخ من نفس الكتاب، والمؤلف مكتوب غلط: هتصلحه 10 مرات.",
 mistake:"تفتكر إن الوراثة بتشارك <strong>القيم</strong>. بتشارك <strong>التعريف</strong>، وكل [[object]] ليه قيمه.",
 linkback:"عكس الحل في p8، ونفس فخ الوراثة في p7.",
 q:{text:"Title عنده 5 نسخ بالوراثة. اسم المؤلف متخزن كام مرة؟",opts:["1","5","0","2"],correct:1,why:"مرة في كل [[LibraryItem object]]. في الـ [[pattern]] الصح مرة واحدة."}},
{id:"p10",title:"Observer",
 idea:"[[Subject]] عنده قايمة [[observers]]. لما حالته تتغير ينادي [[update()]] على كلهم، <strong>من غير ما يعرف هما مين</strong>.",
 body:TB(["",""],[["[[Context]]","لما تقسم النظام عايز الـ [[coupling]] [[loose]]"],["[[Problem]]","لما [[object]] يتغير، الباقي يتحدث معاه"],["[[Forces]]","الأجزاء متزامنة من غير [[tight coupling]]"],["[[Solution]]","الـ [[observers]] تسجل، والـ [[subject]] يبلغها عند التغيير"]])+IG(IM.obs,"[[Forecaster]] بيبلّغ [[WeatherViewer]]")+IG(IM.mvc,"[[Subject: attach, detach, notify. Observer: update]]")+C4+`<h3>نوعين</h3>`+TB(["[[Push model]]","[[Pull model]]"],[["الـ [[subject]] بيبعت <strong>تفاصيل</strong> التغيير","بيقول \"اتغيرت\" بس، والـ [[observer]] يسأل"]])+`<p>في [[MVC]]: الـ [[View]] بيسجل عند الـ [[Model]].</p>`,
 example:"[[Push]]: \"الماتش 2-1\". [[Pull]]: \"فيه جول!\" وانت تفتح تشوف النتيجة.",
 mistake:"تفتكر [[pull]] معناها إن الـ [[observer]] بيفضل يسأل كل شوية. لأ، بيتبلّغ الأول وبعدين يسأل.",
 linkback:"نسخة الـ [[classes]] من الـ [[Notification style]] في Lecture 8 p11، والـ [[MVC]] في p12.",
 q:{text:"في MVC، الـ Model قال \"I have changed\" والـ View طلب الحالة. ده:",opts:["Push","Pull","Singleton","Delegation"],correct:1,why:"البلاغ من غير تفاصيل، والـ [[View]] جاب اللي محتاجه."}},
{id:"p11",title:"مراجعة: أنهي pattern؟",
 idea:"\"واحد بس\" = [[Singleton]]. \"مش بيتغير\" = [[Immutable]]. \"مش [[is-a]]\" = [[Delegation]]. \"نسخ كتير\" = [[Abstraction-Occurrence]]. \"بلّغ\" = [[Observer]].",
 body:`<div class="drill" data-drill="pt"></div>`,
 example:"زي الدكتور: العرض بيقولك المرض، والمرض بيقولك الدوا.",
 mistake:"[[Delegation]] و[[Observer]] الاتنين فيهم [[object]] بينادي [[object]]. الفرق: واحد بيعمل شغل <strong>مكانك</strong>، والتاني بيتبلّغ بتغيير <strong>عندك</strong>.",
 linkback:"بيجمع p4 لـ p10.",
 q:{text:"\"Manager محتاج شوية وظايف من Worker بس هو مش Worker\":",opts:["Singleton","Delegation","Observer","Inheritance"],correct:1,why:"[[reuse without inheritance]]."}}
];

const EN=[
{id:"p1",title:"What a design pattern is",
 idea:"Design pattern = <strong>problem + solution</strong> in a context. A reusable design, not code.",
 body:`<p>A solution to a recurring design problem within a particular context. Its description is often independent of programming language and implementation details.</p>`+TB(["Class libraries","Design patterns"],[["Reusable code (String, Math)","Reusable design"],["Language dependent","Language independent"]])+`<p>Benefits as in Lecture 8: common language, better quality, less time.</p>`,
 example:"Library: a ready chair you buy. Pattern: a carpenter's drawing of a chair, made from any wood.",
 mistake:"\"ArrayList is a pattern.\" No, it is a class in a library tied to Java.",
 linkback:"The same idea as patterns in Lecture 8 p1 at class level.",
 q:{text:"Which statement is true?",opts:["Design patterns are tied to a language","Class libraries are reusable design","Design patterns are language independent","They are the same"],correct:2,why:"Libraries are code tied to a language. Patterns are design."}},
{id:"p2",title:"How a pattern is described",
 idea:"Four main elements: <strong>name, purpose, solution, constraints</strong>. Templates expand them.",
 body:TB(["Template","Meaning"],[["Context","The general situation"],["Problem","The difficulty in a sentence or two"],["Forces","Issues to consider in the solution"],["Solution","The recommended way"],["Antipatterns","(optional) Inferior solutions or ones that do not work here"],["Related patterns","(optional) Similar ones"],["References","Who developed or inspired it"]])+`<h3>The GoF template</h3><p>Name, Intent, Problem, Solution, Structure (class diagram), Participants, Consequences, Implementation, Examples.</p>`,
 example:"A recipe: name, occasion, ingredients, method, and \"do not do this\".",
 mistake:"Mixing forces with the problem. The problem is the question; forces are the conditions that make it hard.",
 linkback:"It expands p1's problem + solution + context.",
 q:{text:"\"A public constructor cannot guarantee one instance\" in Singleton's description is a:",opts:["Solution","Force","Antipattern","Reference"],correct:1,why:"A concern the solution must respect."}},
{id:"p3",title:"Three families",
 idea:"Creational = creation. Structural = composition. Behavioral = interaction and responsibilities.",
 body:TB(["Category","Concerned with"],[["Creational","the creation of objects"],["Structural","composition of classes or objects into larger structures"],["Behavioral","ways in which classes interact and distribute responsibilities (the flow of control)"]])+`<h3>The 23 GoF patterns</h3>`+TB(["Family","Patterns"],GOF)+`<h3>The lecture's five</h3>`+TB(["Family","Selected"],[["Creational","Singleton, Immutable"],["Structural","Delegation, Abstraction-Occurrence"],["Behavioral","Observer"]])+`<div class="drill" data-drill="fam"></div>`,
 example:"A restaurant: hiring the chef (creational), arranging the kitchen (structural), how an order flows (behavioral).",
 mistake:"Singleton is not structural because of \"single\". It controls <strong>creation</strong>.",
 linkback:"It organizes what follows: p4 to p10.",
 q:{text:"A pattern defines how objects notify each other. The family:",opts:["Creational","Structural","Behavioral","Architectural"],correct:2,why:"Interaction and distribution of responsibilities."}},
{id:"p4",title:"Singleton",
 idea:"Private constructor + private static variable + public static getInstance() = one instance and one way to reach it.",
 body:TB(["",""],[["Context","Classes that must have one instance: Company, University, Main Window"],["Problem","How to ensure there is never another, and provide a global point of access?"],["Forces","A public constructor gives no guarantee. The instance must be accessible to all classes that need it"],["Solution","A private constructor, and a static method that creates it the first time, stores it, and returns it every time"]])+IG(IM.single,"theCompany and getInstance() are underlined = static")+C1,
 example:"The university president: whichever faculty asks gets the same person, and nobody can \"create\" a new one.",
 mistake:"Leaving the constructor public because \"nobody will use it\". It must be private so the compiler prevents it.",
 linkback:"static and underlining from Lecture 5 p8; private from p7.",
 q:{text:"Why must getInstance be static?",opts:["It is faster","It is called without an object, and none can be created from outside","Because it is private","To make it abstract"],correct:1,why:"The constructor is private, so there is no object to start from."}},
{id:"p5",title:"Immutable",
 idea:"Values are set <strong>only</strong> in the constructor, and no method changes them afterwards.",
 body:TB(["",""],[["Context","An object whose state never changes after creation"],["Problem","How do we create such a class?"],["Forces","No loopholes that allow \"illegal\" modification"],["Solution","The constructor is the only place values are set; methods must not change instance variables"]])+C2+`<p>If you need a new value (extra): return a new object, like move above.</p>`,
 example:"A printed birth certificate: if it is wrong you issue a new one, you do not scribble on it.",
 mistake:"Writing setX(), or returning an internal list others can edit. Those are loopholes.",
 linkback:"Like Singleton in p4: creational, and about controlling the constructor.",
 q:{text:"Which method breaks Immutable?",opts:["getX()","toString()","setX(int x)","equals()"],correct:2,why:"It changes an instance variable after creation."}},
{id:"p6",title:"Delegation",
 idea:"Another class has the method? <strong>Keep an object of it and call it</strong>, rather than inheriting wrongly.",
 body:TB(["",""],[["Context","You are writing a method, another class has the service, and inheritance is not appropriate (no is-a)"],["Problem","How to make use of an existing method?"],["Forces","Minimize development cost by reuse"],["Solution","A delegating method in the Delegator calls a method in the Delegate; an association must exist between them"]])+IG(IM.del,"The Delegator holds a Delegate and calls delegate.method()")+IG(IM.stack,"Stack holds a LinkedList: push calls addFirst")+C3,
 example:"The manager needs a report, asks the accountant and hands it to the client. The client sees only the manager.",
 mistake:"Thinking the delegator inherits. No, the relation is <strong>has-a</strong>.",
 linkback:"The isa rule and inheritance from Lecture 5 p15; aggregation from p14.",
 q:{text:"In the Stack figure, the delegate is:",opts:["Stack","LinkedList","push()","The client"],correct:1,why:"It does the work. Stack is the delegator."}},
{id:"p7",title:"Delegation: anti-patterns",
 idea:"Two errors: <strong>inheriting</strong> just to get a method, or <strong>copying</strong> the code.",
 body:`<ol><li>Overuse of generalization: Stack extends LinkedList. The problem: Stack inherits addLast, addAfter and removeLast, so anyone can insert in the middle and break LIFO. And a Stack is not a LinkedList.</li><li>Duplication of chunks of code: a bug must then be fixed in several places.</li></ol><h3>Two principles the pattern combines</h3><ul><li>Favor association over inheritance when the full power of inheritance is not needed.</li><li>Avoid duplicating code.</li></ul>`,
 example:"You want coffee from a café, so you buy a cup. You do not inherit the café with its debts.",
 mistake:"Saying the problem is speed. The problem is that unsuitable methods become available.",
 linkback:"It shows why p6 is better.",
 q:{text:"Why is Stack extends LinkedList wrong?",opts:["Java forbids it","It inherits operations that break the stack's order","It needs an interface","There is no push"],correct:1,why:"Such as inserting in the middle. The slide asks exactly this question."}},
{id:"p8",title:"Abstraction-Occurrence",
 idea:"What is shared goes in an abstraction class, what differs in an occurrence class, with <strong>1 to *</strong> between them.",
 body:TB(["",""],[["Context","A set of objects sharing information but differing in important ways"],["Problem","What is the best way to represent them?"],["Forces","Without duplicating the common information"],["Solution","Abstraction class + occurrence class + one-to-many association"]])+IG(IM.ao,"Title—LibraryItem and TVSeries—Episode")+TB(["Abstraction","Occurrence"],[["Title (name, author, isbn)","LibraryItem (barCodeNumber)"],["TVSeries (seriesName, producer)","Episode (number, title, storySynopsis)"],["ScheduledTrain (number)","SpecificTrain (date)"]])+IG(IM.train,"A larger example: the scheduled train and one day's trip, each split into legs"),
 example:"A film at the cinema: name and length (abstraction), and each showing's time and hall (occurrence).",
 mistake:"Putting barCodeNumber in Title. It differs per copy, so it belongs to the occurrence.",
 linkback:"Like RegularFlight / SpecificFlight in Lecture 5 p18.",
 q:{text:"A weekly SE lecture: course name and lecturer are fixed, date and room change. The room belongs to:",opts:["Abstraction","Occurrence","Both","Singleton"],correct:1,why:"It differs each time."}},
{id:"p9",title:"Abstraction-Occurrence: anti-patterns",
 idea:"One single class, or inheritance: both <strong>duplicate</strong> the shared information in every copy.",
 body:IG(IM.anti,"Left: inheritance. Right: a single class. Both are wrong")+`<ol><li><strong>Single class</strong>: each copy is an object with name, author and isbn repeated.</li><li><strong>Inheritance</strong>: LibraryItem extends Title inherits the same attributes, so each object still holds a copy. The same result.</li></ol>`,
 example:"Ten copies of one book with the author misspelled: you fix it ten times.",
 mistake:"Thinking inheritance shares <strong>values</strong>. It shares the <strong>definition</strong>; each object has its own values.",
 linkback:"The opposite of p8's solution, and the same inheritance trap as p7.",
 q:{text:"A Title has 5 copies using inheritance. How many times is the author stored?",opts:["1","5","0","2"],correct:1,why:"Once in each LibraryItem object. The right pattern stores it once."}},
{id:"p10",title:"Observer",
 idea:"The subject has a list of observers. When its state changes it calls update() on all, <strong>without knowing who they are</strong>.",
 body:TB(["",""],[["Context","When partitioning a system you want loose coupling"],["Problem","When an object changes, related objects must be updated"],["Forces","Parts kept in step without being tightly coupled"],["Solution","Observers register with the subject, which notifies them on change"]])+IG(IM.obs,"Forecaster notifies WeatherViewer")+IG(IM.mvc,"Subject: attach, detach, notify. Observer: update")+C4+`<h3>Two variants</h3>`+TB(["Push model","Pull model"],[["The subject sends <strong>details</strong> of the change","It says only \"changed\", and the observer asks"]])+`<p>In MVC the View registers with the Model.</p>`,
 example:"Push: \"The match is 2-1\". Pull: \"Goal!\" and you open the app to see the score.",
 mistake:"Thinking pull means the observer keeps asking. No, it is notified first and then asks.",
 linkback:"The class-level version of the Notification style in Lecture 8 p11, and MVC in p12.",
 q:{text:"In MVC the Model said \"I have changed\" and the View asked for the state. This is:",opts:["Push","Pull","Singleton","Delegation"],correct:1,why:"A notice without details; the View fetched what it needed."}},
{id:"p11",title:"Review: which pattern?",
 idea:"\"Only one\" = Singleton. \"Never changes\" = Immutable. \"Not is-a\" = Delegation. \"Many copies\" = Abstraction-Occurrence. \"Notify\" = Observer.",
 body:`<div class="drill" data-drill="pt"></div>`,
 example:"Like a doctor: the symptom names the illness, and the illness names the medicine.",
 mistake:"Delegation and Observer both have one object calling another. One does work <strong>for you</strong>; the other is told about a change <strong>in you</strong>.",
 linkback:"It combines p4 to p10.",
 q:{text:"\"Manager needs some features of Worker but is not a Worker\":",opts:["Singleton","Delegation","Observer","Inheritance"],correct:1,why:"Reuse without inheritance."}}
];

const LECTURE=EX({
key:"software-engineering/09",
title:"Software Engineering - Lecture 9",
course:{ar:"Software Engineering",en:"Software Engineering"},
number:9,
meta:{
 ar:{title:"مذاكرة Software Engineering · Lecture 9",sub:"Design Patterns · CSC3201 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من سلايدات [[Software Engineering 1, Lecture 9]]، وأمثلة الكود مكتوبة على نفس رسومات السلايد.'},
 en:{title:"Software Engineering · Lecture 9",sub:"Design Patterns · CSC3201 · study guide",foot:"Content comes from the Software Engineering 1, Lecture 9 slides; the code follows the slides' diagrams."}
},
parts:{ar:AR,en:EN},
drills:{
fam:{choices:[{v:"C",label:"Creational"},{v:"S",label:"Structural"},{v:"B",label:"Behavioral"}],
 ar:[{t:"Builder",a:"C",why:"بيبني."},{t:"Adapter",a:"S",why:"بيركّب واجهتين."},{t:"Strategy",a:"B",why:"بيبدّل سلوك."},{t:"Decorator",a:"S",why:"بيلف [[object]]."},{t:"Prototype",a:"C",why:"بينشئ بالنسخ."},{t:"Iterator",a:"B",why:"طريقة المرور."},{t:"Proxy",a:"S",why:"[[object]] مكان [[object]]."},{t:"Immutable",a:"C",why:"تصنيف السلايد."}],
 en:[{t:"Builder",a:"C",why:"It builds."},{t:"Adapter",a:"S",why:"It joins two interfaces."},{t:"Strategy",a:"B",why:"It swaps behaviour."},{t:"Decorator",a:"S",why:"It wraps an object."},{t:"Prototype",a:"C",why:"Creates by copying."},{t:"Iterator",a:"B",why:"A way of traversing."},{t:"Proxy",a:"S",why:"An object standing for another."},{t:"Immutable",a:"C",why:"The slide's classification."}]},
pt:{choices:[{v:"S",label:"Singleton"},{v:"I",label:"Immutable"},{v:"D",label:"Delegation"},{v:"A",label:"Abstraction-Occurrence"},{v:"O",label:"Observer"}],
 ar:[{t:"نافذة رئيسية واحدة للبرنامج",a:"S",why:"[[one instance]]."},{t:"نفس الرحلة بتطلع كل يوم",a:"A",why:"[[RegularFlight / SpecificFlight]]."},{t:"إيميل لكل المشتركين مع كل بوست جديد في المنتدى",a:"O",why:"مثال السلايد."},{t:"Queue بتستخدم LinkedList جواها",a:"D",why:"[[has-a]] ونداء."},{t:"قيمة مبلغ مالي مينفعش تتعدل بعد إنشائها",a:"I",why:"مفيش [[setters]]."},{t:"إعدادات واحدة لكل الـ modules",a:"S",why:"نفس الـ [[object]]."},{t:"عداد حرارة بيبلّغ التكييف والمروحة",a:"O",why:"تغيير واحد وردود كتير."}],
 en:[{t:"One main window for the program",a:"S",why:"One instance."},{t:"The same flight leaves every day",a:"A",why:"RegularFlight / SpecificFlight."},{t:"An e-mail to all subscribers on each new forum post",a:"O",why:"The slide's example."},{t:"A Queue using a LinkedList inside",a:"D",why:"has-a and a call."},{t:"A money value that must not be edited after creation",a:"I",why:"No setters."},{t:"One set of settings for all modules",a:"S",why:"The same object."},{t:"A thermostat telling the AC and the fan",a:"O",why:"One change, many reactions."}]}},
final:{ar:[
 {text:"Class libraries مقابل design patterns:",opts:["كود مقابل تصميم","تصميم مقابل كود","نفس الشيء","الاتنين language independent"],correct:0,part:"p1",why:"[[reusable code / reusable design]]."},
 {text:"أنهي عنصر optional في القالب؟",opts:["Problem","Solution","Antipatterns","Context"],correct:2,part:"p2",why:"ومعاه [[related patterns]]."},
 {text:"Structure في قالب GoF معناها:",opts:["Class diagram","الكود","المؤلف","العيوب"],correct:0,part:"p2",why:"[[Structure: Class diagram]]."},
 {text:"Façade تبع:",opts:["Creational","Structural","Behavioral","Architectural"],correct:1,part:"p3",why:"بتركب واجهة واحدة فوق أجزاء."},
 {text:"أنهي سطر أساسي في Singleton؟",opts:["public constructor","private constructor","abstract class","final method"],correct:1,part:"p4",why:"بيمنع [[new]] من برا."},
 {text:"بعد 3 نداءات لـ getInstance() اتعمل كام object؟",opts:["0","1","3","2"],correct:1,part:"p4",why:"أول نداء بس بينشئ."},
 {text:"في Immutable القيم بتتحدد في:",opts:["Setters","Constructor بس","أي method","main"],correct:1,part:"p5",why:"[[the only place]]."},
 {text:"Delegation محتاج بين الاتنين:",opts:["Inheritance","Association","Package","Interface لازم"],correct:1,part:"p6",why:"[[An association must exist]]."},
 {text:"المبدأ اللي بيشجعه Delegation:",opts:["Inheritance دايماً","Association over inheritance","Global variables","نسخ الكود"],correct:1,part:"p7",why:"لما قوة الوراثة مش محتاجة."},
 {text:"العلاقة بين abstraction و occurrence:",opts:["1 لـ 1","1 لـ *","* لـ *","وراثة"],correct:1,part:"p8",why:"[[one-to-many]]."},
 {text:"ليه الوراثة anti-pattern في Abstraction-Occurrence؟",opts:["بتمنع التعديل","المعلومات المشتركة بتتكرر في كل object","مفيش barcode","بطيئة"],correct:1,part:"p9",why:"نفس نتيجة الـ [[class]] الواحدة."},
 {text:"الـ subject بعت: السعر بقى 50 والقديم 45. ده:",opts:["Pull","Push","Polling","Delegation"],correct:1,part:"p10",why:"تفاصيل التغيير جت مع البلاغ."},
 {text:"Observer بيقلل:",opts:["Cohesion","Coupling","عدد الـ classes","الـ inheritance"],correct:1,part:"p10",why:"الـ [[subject]] عارف [[interface]] بس."}],
 en:[
 {text:"Class libraries against design patterns:",opts:["Code against design","Design against code","The same","Both language independent"],correct:0,part:"p1",why:"Reusable code / reusable design."},
 {text:"Which template element is optional?",opts:["Problem","Solution","Antipatterns","Context"],correct:2,part:"p2",why:"Along with related patterns."},
 {text:"Structure in the GoF template means:",opts:["Class diagram","The code","The author","Drawbacks"],correct:0,part:"p2",why:"Structure: Class diagram."},
 {text:"Façade belongs to:",opts:["Creational","Structural","Behavioral","Architectural"],correct:1,part:"p3",why:"It builds one interface over many parts."},
 {text:"Which line is essential in Singleton?",opts:["public constructor","private constructor","abstract class","final method"],correct:1,part:"p4",why:"It blocks new from outside."},
 {text:"After 3 calls to getInstance(), how many objects were created?",opts:["0","1","3","2"],correct:1,part:"p4",why:"Only the first call creates."},
 {text:"In Immutable, values are set in:",opts:["Setters","The constructor only","Any method","main"],correct:1,part:"p5",why:"The only place."},
 {text:"Delegation needs between the two classes:",opts:["Inheritance","An association","A package","Always an interface"],correct:1,part:"p6",why:"An association must exist."},
 {text:"The principle Delegation encourages:",opts:["Always inheritance","Association over inheritance","Global variables","Copying code"],correct:1,part:"p7",why:"When inheritance's full power is not needed."},
 {text:"The relation between abstraction and occurrence:",opts:["1 to 1","1 to *","* to *","Inheritance"],correct:1,part:"p8",why:"One-to-many."},
 {text:"Why is inheritance an anti-pattern in Abstraction-Occurrence?",opts:["It prevents editing","Shared information is repeated in each object","There is no barcode","It is slow"],correct:1,part:"p9",why:"The same result as a single class."},
 {text:"The subject sent: price is now 50, was 45. This is:",opts:["Pull","Push","Polling","Delegation"],correct:1,part:"p10",why:"The details came with the notice."},
 {text:"Observer reduces:",opts:["Cohesion","Coupling","The number of classes","Inheritance"],correct:1,part:"p10",why:"The subject knows only an interface."}]},
keyPoints:{ar:[
 "[[Pattern = problem + solution + context]]، ومستقل عن اللغة.",
 "[[Creational]] إنشاء، [[Structural]] تركيب، [[Behavioral]] تفاعل.",
 "[[Singleton]]: [[private constructor, private static, public static getInstance()]].",
 "[[Immutable]]: القيم في الـ [[constructor]] بس.",
 "[[Delegation]]: [[has-a]] + نداء. الغلط: وراثة أو نسخ.",
 "[[Abstraction-Occurrence]]: المشترك 1 — * المختلف. الغلط: [[class]] واحدة أو وراثة.",
 "[[Observer]]: [[attach, detach, notify, update]]. [[Push]] بالتفاصيل، [[Pull]] من غير."],
 en:[
 "Pattern = problem + solution + context, language independent.",
 "Creational: creation. Structural: composition. Behavioral: interaction.",
 "Singleton: private constructor, private static, public static getInstance().",
 "Immutable: values set only in the constructor.",
 "Delegation: has-a + a call. Wrong: inheriting or copying.",
 "Abstraction-Occurrence: shared 1 — * different. Wrong: one class or inheritance.",
 "Observer: attach, detach, notify, update. Push sends details, pull does not."]},
glossary:[
 ["Design pattern","حل لمشكلة تصميم متكررة","Solution to a recurring design problem"],
 ["Forces","اعتبارات بتأثر على الحل","Concerns affecting the solution"],
 ["Antipattern","حل شكله كويس بس أسوأ","An inferior solution in the context"],
 ["GoF","Gang of Four، أصحاب كتاب الـ 23 pattern","Gang of Four, authors of the 23 patterns"],
 ["Singleton","instance واحدة","Exactly one instance"],
 ["Immutable","مش بيتغير بعد الإنشاء","State never changes after creation"],
 ["Delegator / Delegate","اللي بيطلب / اللي بينفذ","The one that forwards / the one that works"],
 ["Abstraction / Occurrence","المشترك / النسخة","Shared data / one instance of it"],
 ["Subject / Observer","اللي بيتغير / اللي بيتبلّغ","The one that changes / the one notified"],
 ["Push / Pull","بلاغ بتفاصيل / من غير","Notice with details / without"]],
tables:[{title:{ar:"الخمس patterns",en:"The five patterns"},head:{ar:["Pattern","Family","المشكلة","مفتاح الحل"],en:["Pattern","Family","Problem","Key to the solution"]},en:[0,1],rows:[
 ["Singleton","Creational",{ar:"instance واحدة بس",en:"Only one instance"},"private constructor + static getInstance()"],
 ["Immutable","Creational",{ar:"حالة ثابتة",en:"Fixed state"},{ar:"القيم في الـ constructor بس",en:"set only in constructor"}],
 ["Delegation","Structural",{ar:"استخدام method من غير وراثة",en:"Reuse a method without inheritance"},"delegate.method()"],
 ["Abstraction-Occurrence","Structural",{ar:"معلومات مشتركة لنسخ كتير",en:"Shared data over many copies"},"1 — * association"],
 ["Observer","Behavioral",{ar:"تحديث الباقي عند التغيير",en:"Keep others in step"},"attach / notify / update"]]}]
});
