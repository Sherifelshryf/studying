/* Big Data · Lecture 00 · Foundations of Big Data & The Relational Scaling Ceiling
   Source: "Lec_00_Intro_to_BD.pdf" (INF3101, Dr. Mohammed Al-Gunaid, ECU), 24 slides. */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"ليه الـ RDBMS وصلت لسقف: عنق زجاجة الـ I/O",
 idea:"الـ RDBMS بتعدّل الصفحات في مكانها على الديسك. أول ما الداتا اللي شغال عليها تبقى أكبر من الرامات، كل قراءة عشوائية من الديسك بتبقى بطيئة جداً.",
 body:`<p>المحاضرة بتبدأ بـ <span class="en">Engineering Motivation</span>: لأكتر من ٣٠ سنة، الـ <span class="en">RDBMS</span> المبنية على الـ <span class="en">relational algebra</span> بتاعة <span class="en">Edgar F. Codd</span> كانت الأساس اللي محدش بيناقشه في أنظمة الشركات. بس شغل الويب والموبايل والـ AI والـ IoT الحديث زقّ الأنظمة دي لبره حدود تصميمها النظري والفيزيائي. المحاضرة بتحدد ٤ حيطان، وده أولها.</p>
 <h3>The Mechanical and Solid-State I/O Bottleneck</h3>
 <ul><li>الـ relational engines بتعتمد على <span class="en">in-place page updates</span>: التعديل بيحصل في نفس مكان الصفحة على الديسك.</li>
 <li>الصفحات دي بتتدار عن طريق <span class="en">buffer pools</span> (كاش في الرامات) و<span class="en">B+Tree indexes</span>.</li>
 <li>لما الـ <span class="en">working set</span> (الداتا اللي الشغل محتاجها دلوقتي) يبقى أكبر من الـ RAM الفعلية، الـ engine يضطر يقرا من الديسك عشوائياً، وده بيعمل <span class="en">catastrophic latency wall</span>.</li>
 <li>وقت الـ random seek: <strong>5–10 ms</strong> للـ HDD، و<strong>20–100 μs</strong> للـ NVMe SSD.</li>
 <li>والـ <span class="en">Write-ahead logging (WAL)</span> والـ <span class="en">index page splits</span> بيخنقوا الـ <span class="en">write concurrency</span>.</li></ul>
 <p>عشان تحس بالأرقام: الرامات بتقرا في حدود النانوثانية. 5 ms دي = 5,000,000 نانوثانية. يعني كل مرة الداتا مش في الرامات، الطلب بيستنى ملايين أضعاف الوقت.</p>`,
 example:"زي موظف أرشيف عنده مكتب صغير (الرامات) ومخزن في البدروم (الديسك). طول ما الملفات اللي بيشتغل عليها على المكتب، الشغل بيطير. لو الملفات المطلوبة بقت أكتر من مساحة المكتب، كل طلب هيخليه ينزل البدروم ويطلع، والطابور كله يقف.",
 mistake:"افتكار إن الـ SSD حلت المشكلة. هي أسرع من الـ HDD بحوالي ١٠٠ مرة، بس 20–100 μs لسه أبطأ بكتير جداً من الرامات، والمحاضرة حاطة الاتنين تحت نفس العنوان: Mechanical <strong>and Solid-State</strong> I/O Bottleneck.",
 linkback:"في Lecture −1 شفنا مشكلة Processing data faster: الداتا بتزيد أسرع من سرعة القراءة والكتابة على الديسك. هنا نفس المشكلة من جوه الـ database: الـ working set أكبر من الرامات فالديسك بقى هو عنق الزجاجة.",
 q:{text:"إمتى الـ random disk seeks بتعمل \"catastrophic latency wall\" في الـ RDBMS حسب المحاضرة؟",opts:["لما عدد الجداول يزيد عن ١٠٠","لما الـ working set يبقى أكبر من الـ RAM الفعلية","لما نستخدم SSD بدل HDD","لما نعمل backup"],correct:1,why:"النص: When the working set exceeds physical RAM, random disk seek times create a catastrophic latency wall."}},

{id:"p2",title:"الـ Scale-Up بقى غالي جداً",
 idea:"الـ RDBMS بتكبر بإنك تشتري سيرفر أكبر (Scale-Up). التكلفة بتزيد أسرع من القدرة (Cost ∝ N^1.8)، وفي الآخر بتخبط في حدود الهاردوير ونقطة فشل واحدة.",
 body:`<h3>The Economic Inflection of Vertical Scaling (Scale-Up)</h3>
 <ul><li>الـ RDBMS التقليدية بتشتغل على معمارية <span class="en">Symmetric Multiprocessing (SMP)</span>: <span class="en">shared memory</span> و<span class="en">shared disks</span>.</li>
 <li>الـ <span class="en">Vertical scaling</span> يعني تشتري سيرفرات أكبر، بـ 128+ CPU core وتيرابايتات رامات.</li>
 <li>التكلفة بتزيد <span class="en">superlinear</span>: <strong>Cost ∝ N<sup>1.8</sup></strong>. يعني لو عايز ضعف القدرة، هتدفع تقريباً 2<sup>1.8</sup> ≈ 3.5 أضعاف.</li>
 <li>وغير الفلوس، بتخبط في <span class="en">memory interconnect contention</span> (اسمها <span class="en">NUMA bottlenecks</span>): الـ cores الكتير بتتزاحم على نفس الرامات.</li>
 <li>وفي الآخر عندك <span class="en">single-point-of-failure</span>: لو السيرفر الكبير ده وقع، كل حاجة وقعت.</li></ul>
 <table><tr><th></th><th>Scale-Up (vertical)</th><th>Scale-Out (horizontal)</th></tr>
 <tr><td>بتكبر إزاي</td><td>سيرفر واحد أكبر</td><td>أجهزة أكتر عادية</td></tr>
 <tr><td>التكلفة</td><td>superlinear (N<sup>1.8</sup>)</td><td>تقريباً خطية</td></tr>
 <tr><td>الفشل</td><td>single point of failure</td><td>جهاز يقع والباقي يكمل</td></tr></table>
 <p>الـ Scale-Out مش مكتوب كجدول في السلايد، بس هو البديل اللي الـ Big Data بتمشي عليه، وهتشوفه في الـ Shared-Nothing بعد شوية.</p>`,
 example:"لو مطعمك زحمة وعايز تخدم ضعف الزباين: الـ Scale-Up إنك تكسّر الحيطان وتعمل مطبخ واحد عملاق بأفران صناعية مخصوصة، وده بيتكلف أضعاف. الـ Scale-Out إنك تفتح فرع تاني بنفس المطبخ العادي.",
 mistake:"فهم N^1.8 غلط. ده مش يعني إن السيرفر الأكبر أرخص للوحدة، بالعكس: كل ما تكبر، سعر الوحدة من القدرة بيغلى. الأس أكبر من 1 معناه superlinear.",
 linkback:"في Lecture −1 جدول Traditional DB vs Big Data قال big central servers و Expensive و Limited scalability للتقليدي. هنا السبب الهندسي ورا الكلمات دي.",
 q:{text:"معادلة التكلفة في السلايد Cost ∝ N^1.8. ده معناه إيه؟",opts:["التكلفة بتزيد أبطأ من القدرة","التكلفة بتزيد بنفس نسبة القدرة","التكلفة بتزيد أسرع من القدرة (superlinear)","التكلفة ثابتة"],correct:2,why:"الأس 1.8 أكبر من 1، يعني superlinear cost growth: ضعف القدرة بتكلف حوالي 3.5 أضعاف."}},

{id:"p3",title:"ضريبة الـ ACID مع الداتا السريعة",
 idea:"الـ ACID الصارم محتاج locks و 2PC. مع آلاف الكتابات المتزامنة من الحساسات والـ clickstream، الطوابير على الـ locks والـ rollbacks بيقللوا الأداء بشكل exponential.",
 body:`<h3>ACID Concurrency Tax Under High-Velocity Streams</h3>
 <p>الـ <span class="en">ACID</span> هي ضمانات الـ transaction في الـ RDBMS: <span class="en">Atomicity</span> (كله أو ولا حاجة)، <span class="en">Consistency</span> (الداتا تفضل صحيحة)، <span class="en">Isolation</span> (الـ transactions متتداخلش)، <span class="en">Durability</span> (اللي اتكتب ميضيعش).</p>
 <p>السلايد بيقول إن الـ <span class="en">Strict ACID</span> محتاج واحدة من دول:</p>
 <ul><li><span class="en">multi-phase locking</span>: تقفل الداتا وانت شغال عليها.</li>
 <li><span class="en">snapshot isolation</span>: كل transaction تشوف نسخة ثابتة.</li>
 <li><span class="en">distributed two-phase commit (2PC)</span>: لو الداتا على أكتر من جهاز، كلهم لازم يوافقوا قبل الـ commit.</li></ul>
 <p>والمشكلة: تحت آلاف الـ <span class="en">concurrent sensor streams</span> أو كتابات الـ <span class="en">web clickstream</span>، الـ <span class="en">lock contention</span> والـ <span class="en">rollback abort cascades</span> بيقللوا الـ <span class="en">throughput</span> بشكل <strong>exponential</strong>.</p>`,
 example:"زي شباك واحد في مصلحة حكومية لازم كل ورقة تتختم من ٣ موظفين بالترتيب. لو جالك ١٠ مواطنين ماشي. لو جالك ١٠ آلاف في نفس الوقت، الطابور مش هيزيد بالراحة، ده هيتشل. ولو موظف رفض ورقة، كل اللي اتختم قبلها يترجع (rollback).",
 mistake:"افتكار إن المحاضرة بتقول الـ ACID وحش. الـ ACID مهم جداً في البنوك مثلاً. الفكرة إن له <strong>ضريبة</strong> (Tax) في الأداء، والضريبة دي بتبقى غالية جداً مع الـ high-velocity streams.",
 linkback:"الـ high-velocity هنا هي الـ Velocity من الـ Vs، والـ sensor streams والـ clickstream هما الـ Machine Generated Data اللي شفناها في Lecture −1.",
 q:{text:"إيه اللي بيقلل الـ throughput في الـ RDBMS تحت آلاف الكتابات المتزامنة حسب السلايد؟",opts:["حجم الـ indexes","الـ lock contention والـ rollback abort cascades","عدد الأعمدة","سرعة الشبكة"],correct:1,why:"النص: lock contention and rollback abort cascades degrade throughput exponentially."}},

{id:"p4",title:"جمود الـ Schema وكثرة الأبعاد",
 idea:"داتا الويب مش جداول نضيفة ثابتة: فيها مئات الخصائص الفاضية غالباً، و arrays جوه بعض، و JSON بيتغير. الـ normalization والـ JOINs على مليارات الصفوف بيقعوا.",
 body:`<h3>The Curse of High Dimensionality and Schema Rigidity</h3>
 <ul><li>الداتاسيتس اللي بحجم الويب نادراً ما تبقى <span class="en">clean, static tabular schemas</span>.</li>
 <li>الـ <span class="en">Relational normalization</span> (زي <span class="en">3NF</span> و<span class="en">BCNF</span>) بتبوظ لما الكيانات يبقى فيها:
  <ul><li>مئات الـ <span class="en">sparse attributes</span>: خصائص موجودة عند عدد قليل بس من الصفوف، فأغلب الخانات فاضية.</li>
  <li><span class="en">nested arrays</span>: قوايم جوه قوايم.</li>
  <li><span class="en">evolving JSON structures</span>: الشكل بيتغير مع الوقت.</li></ul></li>
 <li>وتنفيذ <span class="en">multi-table relational JOINs</span> على جداول فيها مليارات الصفوف بيعمل <span class="en">combinatorial query optimization failures</span>: عدد طرق تنفيذ الـ query بيبقى ضخم والـ optimizer بيفشل يختار.</li></ul>`,
 example:"متجر إلكتروني: الموبايل له مواصفات (شاشة، كاميرا، بطارية)، والتيشيرت له (مقاس، خامة، لون)، والكتاب له (مؤلف، عدد صفحات). لو عملت جدول واحد فيه كل الخصائص، كل صف هيبقى فيه مئات الأعمدة وأغلبها فاضي (sparse). ولو ضفت نوع منتج جديد لازم تعدّل الـ schema.",
 mistake:"افتكار إن high dimensionality يعني الداتا كبيرة في عدد الصفوف. الـ dimensionality هي عدد الخصائص (الأعمدة/الـ attributes). المشكلة هنا إن الأعمدة كتير وأغلبها فاضي، مش إن الصفوف كتير.",
 linkback:"ده الـ Variety من الـ Vs، ونفس النقطة اللي في جدول Lecture −1: التقليدي Schema based، والـ Big Data Not schema based.",
 q:{text:"الـ \"sparse attributes\" معناها:",opts:["أعمدة فيها قيم مكررة كتير","خصائص موجودة عند عدد قليل من الصفوف، فأغلب الخانات فاضية","أعمدة مشفرة","مفاتيح أساسية"],correct:1,why:"Sparse يعني متناثر: الخاصية دي مش موجودة غير عند صفوف قليلة، فالجدول مليان قيم فاضية."}},

{id:"p5",title:"التعريفات الرسمية للـ Big Data",
 idea:"ISO و NIST متفقين: Big Data هي داتا كبيرة أو سريعة أو متنوعة أو متغيرة لدرجة إن الأنظمة التقليدية مش قادرة تتعامل معاها بكفاءة.",
 body:`<table><tr><th>المصدر</th><th>التعريف</th></tr>
 <tr><td class="en">ISO/IEC 20546:2019</td><td><span class="en">Big Data is data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently.</span></td></tr>
 <tr><td class="en">NIST Big Data Interoperability Framework</td><td><span class="en">Big Data is data that becomes difficult for traditional data systems to store, process, and analyze because of its size, speed, diversity, or changing nature.</span></td></tr></table>
 <p>جملة الحفظ من السلايد:</p>
 <div class="box idea"><strong>Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable</strong></div>
 <p>مثال السلايد: YouTube بيستقبل كميات ضخمة من الفيديوهات والكومنتات والمشاهدات ونشاط المستخدمين كل ثانية، وقواعد البيانات التقليدية لوحدها ممكن متقدرش تخزن وتعالج ده بكفاءة.</p>
 <h3>الـ 4 Vs في المحاضرة دي</h3>
 <p>مثال منصة سوشيال ميديا بتستقبل:</p>
 <ul><li>ملايين البوستات ← <span class="en">Volume</span></li>
 <li>آلاف البوستات كل ثانية ← <span class="en">Velocity</span></li>
 <li>نص وصور وفيديو وصوت ← <span class="en">Variety</span></li>
 <li>أنماط داتا بتتغير باستمرار ← <span class="en">Variability</span></li></ul>
 <p><strong>Volume + Velocity + Variety + Variability → Big Data Challenge</strong></p>`,
 example:"\"Too Unpredictable\" زي ترند مفاجئ: ماتش كورة فيه جول في آخر دقيقة، فجأة التويتات بتضرب ١٠ أضعاف لمدة ربع ساعة وبعدين ترجع. النظام لازم يستحمل التغيير ده، مش بس الحجم.",
 mistake:"Lecture −1 كانت 5 Vs (Volume, Velocity, Variety, Veracity, Value). المحاضرة دي بتقول 4 Vs، والرابعة فيها <strong>Variability</strong> (الأنماط بتتغير) مش Veracity. في الامتحان ركّز على المحاضرة اللي السؤال جاي منها، ومتخلطش Variability (التغير) بـ Veracity (الدقة).",
 linkback:"الحيطان الأربعة اللي فاتت هي ليه الأنظمة التقليدية مش قادرة. التعريفات هنا بتقول نفس الكلام بشكل رسمي: too large (الـ I/O)، too fast (الـ ACID tax)، too diverse/changeable (الـ schema rigidity).",
 q:{text:"في المحاضرة دي، \"Data patterns that constantly change\" بتقابل أنهي V؟",opts:["Veracity","Variability","Value","Volume"],correct:1,why:"المثال في السلايد: Data patterns that constantly change → Variability."}},

{id:"p6",title:"Schema-on-Write مقابل Schema-on-Read",
 idea:"Schema-on-Write: تحدد شكل الداتا قبل ما تخزنها (Structure First). Schema-on-Read: تخزن الداتا الأول وتحدد تفسيرها وقت ما تستخدمها (Data First).",
 body:`<p>من <span class="en">SWEBOK / Data Management</span>:</p>
 <table><tr><th></th><th class="en">Schema-on-Write</th><th class="en">Schema-on-Read</th></tr>
 <tr><td>التعريف</td><td>Decide the data structure <strong>before</strong> storing the data.</td><td>Store the data first, and decide how to interpret it <strong>when you use it</strong>.</td></tr>
 <tr><td>مين بيستخدمها</td><td>Traditional database</td><td>Big Data</td></tr>
 <tr><td>الخطوات</td><td class="en">Define table → Define columns → Validate data → Store data</td><td class="en">Collect raw data → Store it → Read/process it → Apply the required structure</td></tr>
 <tr><td>للحفظ</td><td><strong>Structure First</strong></td><td><strong>Data First</strong></td></tr></table>
 <h3>صنّف كل حالة</h3>
 <div class="drill" data-drill="schema"></div>`,
 example:"Schema-on-Write زي استمارة حكومية: لازم تملا الخانات المحددة بالظبط وإلا الورقة ترجعلك. Schema-on-Read زي إنك ترمي كل الإيصالات في درج، ولما تيجي تعمل حسابات آخر الشهر تقرر وقتها هتصنفها إزاي.",
 mistake:"افتكار إن Schema-on-Read معناها مفيش schema خالص. فيه schema، بس بتتطبق وقت القراءة مش وقت الكتابة. وده نفس معنى \"No schema validation is done while dumping data\" في HDFS.",
 linkback:"جمود الـ schema في الحيطة الرابعة سببه إن الـ RDBMS ماشية Schema-on-Write. الـ Schema-on-Read هو الحل اللي بيخليك تخزن JSON بيتغير من غير ما تعدل جداول.",
 q:{text:"\"Collect raw data → Store it → Read/process it → Apply the required structure\" ده:",opts:["Schema-on-Write","Schema-on-Read","Normalization","2PC"],correct:1,why:"الداتا بتتخزن الأول والـ structure بيتطبق بعدين، وده Schema-on-Read (Data First)."}},

{id:"p7",title:"معمارية Shared-Nothing",
 idea:"كل جهاز شغال لوحده بالـ CPU والرامات والتخزين بتوعه، والأجهزة بتتكلم مع بعض عن طريق الشبكة بس.",
 body:`<p>من <span class="en">Stonebraker (1986)</span>:</p>
 <div class="box idea"><span class="en">Each computer works independently with its own CPU, memory, and storage, and computers communicate with each other through a network.</span></div>
 <p>رسمة السلايد:</p>
 <table><tr><th>بدل (Instead of)</th><th>بنستخدم (We use)</th></tr>
 <tr><td><span class="en">ONE BIG COMPUTER</span>: CPU + Memory و Shared Disk</td><td>Node 1 و Node 2 و Node 3، كل واحد له CPU و Memory و Storage، ومتوصلين بـ Network</td></tr></table>
 <p>جملة الحفظ: <strong>Shared-Nothing = Every node has its own resources</strong>.</p>
 <h3>ملخص التعريفات (سلايد 3/4)</h3>
 <table><tr><th>Concept</th><th>Easy Definition</th><th>Remember</th></tr>
 <tr><td class="en">Big Data</td><td>داتا كبيرة أو سريعة أو متنوعة أو متغيرة على الأنظمة التقليدية</td><td>4 Vs</td></tr>
 <tr><td class="en">Schema-on-Write</td><td>تحدد الشكل قبل التخزين</td><td>Structure First</td></tr>
 <tr><td class="en">Schema-on-Read</td><td>تخزن الأول وتحدد الشكل وقت الاستخدام</td><td>Data First</td></tr>
 <tr><td class="en">Shared-Nothing</td><td>كل node ليها CPU ورامات وتخزين</td><td>Independent Nodes</td></tr></table>
 <p>والجملة المظللة: الـ Big Data محتاجة <span class="en">scalable architectures</span> لأن الداتا ممكن تبقى كبيرة وسريعة ومتنوعة ومتغيرة جداً، ومعماريات زي Schema on Read و Shared Nothing بتساعد الأنظمة تتعامل مع التحدي ده.</p>
 <h3>Case study (4/4)</h3>
 <figure class="fig"><img src="asset:l00-case-study.jpg" alt="Two-layer system: a Datacenter layer on top and a PLC/IPC layer below"><figcaption>رسمة السلايد: طبقتين، كل واحدة ليها storage و data bus خاص بيها.</figcaption></figure>
 <p>الرسمة نظام صناعي على طبقتين:</p>
 <ul><li><span class="en">DATACENTER (DC) LAYER</span>: فيه <span class="en">DC Subsystems Core</span>: Administration، Upper-level data storage، Reporting، Info exchange w/ lower level، Upper-level data bus، Notification، وفوقهم <span class="en">User Interface Subsystem</span>.</li>
 <li><span class="en">PLC/IPC LAYER</span>: Info exchange w/ upper level، Lower-level data storage، Lower-level data bus، Diagnostics، و<span class="en">Lower-level data acquisition subsystem</span> اللي بيجمع الداتا من الأجهزة.</li></ul>
 <p>الطبقتين بيتكلموا عن طريق الـ info exchange بس، وكل طبقة ليها تخزينها. ده تطبيق لفكرة إن كل جزء يشتغل باستقلالية ويتواصل عبر قناة واضحة.</p>`,
 example:"Shared-Nothing زي ٣ فروع لنفس السوبرماركت، كل فرع له كاشير ومخزن خاص بيه، وبيتكلموا مع الإدارة بالتليفون. لو فرع النور قطع فيه، الفرعين التانيين شغالين عادي. عكس محل واحد ضخم بمخزن واحد: لو المخزن اتقفل، كله وقف.",
 mistake:"الخلط بين SMP (shared memory و shared disks) و Shared-Nothing. الـ SMP اللي في جزء الـ Scale-Up كل الـ cores بتشارك نفس الرامات والديسك. الـ Shared-Nothing كل node عندها كل حاجة لوحدها، والمشاركة بس عن طريق الشبكة.",
 linkback:"الـ Shared-Nothing هو الرد على الحيطة التانية (Scale-Up غالي و SPOF): بدل سيرفر واحد كبير، أجهزة كتير مستقلة. وده نفس الـ computer clusters و Distributed في جدول Lecture −1.",
 q:{text:"في معمارية Shared-Nothing، الأجهزة بتشارك إيه مع بعض؟",opts:["الرامات","الديسك","الـ CPU","مفيش غير الشبكة للتواصل"],correct:3,why:"كل node ليها CPU و memory و storage خاصين بيها، والتواصل بس through a network."}},

{id:"p8",title:"توزيع الدرجات",
 idea:"الـ Final بـ 40% والـ Midterm بـ 20%، والباقي 40% متقسم بالتساوي على Quiz 1 و Quiz 2 والـ Labs والمشروع (10% لكل واحد).",
 body:`<table><tr><th>البند</th><th>الوزن</th><th>النقط</th><th>التوقيت</th></tr>
 <tr><td class="en">Quiz 01</td><td>10%</td><td>10</td><td>Week 4</td></tr>
 <tr><td class="en">Quiz 02</td><td>10%</td><td>10</td><td>Week 9</td></tr>
 <tr><td class="en">Labs / Sections</td><td>10%</td><td>10</td><td>Weeks 1–12 (Progressive)</td></tr>
 <tr><td class="en">Group Project</td><td>10%</td><td>10</td><td>Weeks 9–12 (Final defense Week 12)</td></tr>
 <tr><td class="en">Midterm Exam</td><td>20%</td><td>20</td><td>Week 6</td></tr>
 <tr><td class="en">Final Exam</td><td>40%</td><td>40</td><td>Post-Week 12</td></tr>
 <tr><td><strong>TOTAL</strong></td><td>100%</td><td>100</td><td>12 Teaching Weeks</td></tr></table>`,
 example:"جدول المذاكرة: Quiz 1 في الأسبوع ٤ يعني المحاضرات ٠ لـ ٣ لازم تبقى مقفولة. الـ Midterm أسبوع ٦، و Quiz 2 أسبوع ٩ في نفس وقت ما المشروع بيبدأ.",
 mistake:"افتكار إن الـ Labs ملهاش وزن. عليها 10% بتتجمع طول الـ 12 أسبوع (Progressive)، يعني كل تسليم أسبوعي بيفرق.",
 linkback:"ده الجزء الإداري من المحاضرة. الـ Labs اللي عليها 10% دي هي الـ roadmap اللي جاي، وكل lab مربوط بمفهوم من الأجزاء اللي فاتت.",
 q:{text:"الـ Midterm في أنهي أسبوع؟",opts:["Week 4","Week 6","Week 9","Week 12"],correct:1,why:"Midterm Exam: 20%، Week 6. أما Week 4 فـ Quiz 01 و Week 9 فـ Quiz 02."}},

{id:"p9",title:"خريطة الـ Labs (12 lab)",
 idea:"الـ Labs ماشية بالترتيب: Data ← Storage ← Processing ← Pipeline ← Analytics ← Application، وكلها على Google Colab / PySpark من غير ما تجهز cluster.",
 body:`<table><tr><th>Lab</th><th>الموضوع</th><th>بتعمل إيه</th><th>الهدف</th></tr>
 <tr><td class="en">01_Data</td><td>Understanding and Profiling a Large Dataset</td><td>تستورد داتاسيت بحجم كذا GB وتحسب summary statistics و cardinality و null counts وأنواع الداتا بـ Pandas</td><td>dimensionality و scale barriers و memory footprint</td></tr>
 <tr><td class="en">02_Data</td><td>Data Cleaning and Preparation at Scale</td><td>missing records، formatting، توحيد التواريخ، فلترة الصفوف البايظة</td><td>تحديات الـ Veracity</td></tr>
 <tr><td class="en">03_Storage</td><td>Designing a Big Data Architecture</td><td>تصميم معمارية 6 طبقات: sources، ingestion، storage، processing، visualization</td><td>تحويل المتطلبات لمكونات</td></tr>
 <tr><td class="en">04_Storage</td><td>Distributed Storage &amp; HDFS Concepts</td><td>محاكاة توزيع الـ blocks، اختيار block size (128MB vs 256MB)، replication factor (3x)، rack awareness</td><td>throughput عالي و fault tolerance على commodity servers</td></tr>
 <tr><td class="en">05_Processing</td><td>MapReduce Concepts &amp; Execution</td><td>Map و Shuffle-and-Sort و Reduce بـ Python (word count و inverted index)</td><td>divide-and-conquer</td></tr>
 <tr><td class="en">06_Storage</td><td>NoSQL Database Operations</td><td>MongoDB: CRUD، تصميم documents (embedded vs referenced)، aggregation pipelines</td><td>schema-on-read و JSON/BSON</td></tr>
 <tr><td class="en">07_Processing</td><td>Apache Spark DataFrames Introduction</td><td>PySpark session، DataFrames من CSV/JSON، schema و execution plan</td><td>lazy evaluation و partitions</td></tr>
 <tr><td class="en">08_Processing</td><td>Spark SQL and Aggregations</td><td>Spark SQL، window functions، joins</td><td>Catalyst optimizer</td></tr>
 <tr><td class="en">09_Pipeline</td><td>Building a Simple Data Pipeline</td><td>API ← تنضيف بـ Python/Spark ← حفظ في MongoDB</td><td>ingestion + processing + persistence</td></tr>
 <tr><td class="en">10_Processing</td><td>Batch vs Streaming Data Simulation</td><td>batch مقابل streaming بـ sliding time-window</td><td>latency و throughput و state</td></tr>
 <tr><td class="en">11_Analytics</td><td>Big Data Analytics and Visualization</td><td>descriptive و diagnostic بـ Matplotlib/Seaborn و Power BI</td><td>actionable intelligence</td></tr>
 <tr><td class="en">12_Application</td><td>Project Integration &amp; Presentation</td><td>دمج المشروع والتجهيز للعرض</td><td>engineering defense</td></tr></table>
 <p>بيئة التنفيذ لكل الـ labs: <span class="en">Google Colab / PySpark</span>، <span class="en">No bare-metal cluster setup needed</span>.</p>`,
 example:"Lab 04 بيطلب replication factor 3x: يعني كل block من الملف بيتخزن على 3 أجهزة. لو جهاز مات، فيه نسختين تانيين، وده اللي اسمه fault recovery after simulated node death في الـ deliverable.",
 mistake:"افتكار إن لازم تركّب Hadoop cluster على جهازك عشان الـ labs. كل lab مكتوب فيه No bare-metal cluster setup needed، والشغل على Colab.",
 linkback:"الـ labs بتغطي كل اللي اتقال لحد دلوقتي: Lab 02 هو الـ Veracity، Lab 04 هو HDFS من Lecture −1، Lab 05 هو MapReduce، و Lab 06 هو الـ schema-on-read.",
 q:{text:"أنهي lab بيتدرب فيه على الـ Veracity؟",opts:["Lab_01_Data","Lab_02_Data","Lab_04_Storage","Lab_07_Processing"],correct:1,why:"Lab 02 (Data Cleaning and Preparation at Scale) هدفه: Understand Veracity challenges and why dirty data degrades downstream analytics."}},

{id:"p10",title:"المشروع الجماعي",
 idea:"المشروع على 10 درجات: تختار مشكلة حقيقية من 12 مجال، وتبني pipeline كامل من المصدر للـ insight، وأعلى الدرجات على المعمارية والـ pipeline والتحليل (2 لكل واحد).",
 body:`<h3>12 مجال مقترح</h3>
 <p>Social Media Analytics · Smart City Data · Traffic &amp; Mobility · Energy &amp; Smart Grid · E-Commerce Analytics · Healthcare &amp; Patient Telemetry · Weather &amp; Climate · Financial Transactions &amp; Fraud · Industrial IoT Sensor Networks · Precision Agriculture · Municipal Water Consumption · Transportation Logistics &amp; Fleet.</p>
 <h3>Project Evaluation Rubric (10 Points)</h3>
 <table><tr><th>المعيار</th><th>المطلوب</th><th>النقط</th></tr>
 <tr><td class="en">Problem Definition &amp; Scope</td><td>المشكلة الحقيقية والمجال، وليه محتاجة Big Data مش spreadsheet واحدة. الـ stakeholders و الـ 5Vs والهدف.</td><td>1</td></tr>
 <tr><td class="en">Dataset &amp; Data Sources</td><td>داتاسيت حقيقية كبيرة أو متنوعة من مصادر مفتوحة أو APIs، مع توثيق الـ schema والمصدر والحجم.</td><td>1</td></tr>
 <tr><td class="en">System Architecture Design</td><td>معمارية كاملة: <span class="en">Data Source → Ingestion → Storage → Processing → Analytics → Visualization → Insights</span>، مع تبرير اختيار التكنولوجيا.</td><td>2</td></tr>
 <tr><td class="en">Data Processing Pipeline</td><td>تنفيذ عملي للتنضيف والتحويل أو الـ distributed aggregation (PySpark / Python / NoSQL)، بكود نضيف ومتعلق عليه.</td><td>2</td></tr>
 <tr><td class="en">Analytical Depth &amp; Evaluation</td><td>queries تحليلية ذات معنى، أنماط، أو ML features، بتطلّع علاقات أو توقعات مش تافهة.</td><td>2</td></tr>
 <tr><td class="en">Visualization &amp; Actionable Insights</td><td>رسومات أو dashboards بتترجم الأرقام لتوصيات: \"What next?\"</td><td>1</td></tr>
 <tr><td class="en">Presentation &amp; Teamwork</td><td>عرض أسبوع 12، demo مباشر، توزيع شغل عادل، ودفاع تقني في الأسئلة.</td><td>1</td></tr></table>`,
 example:"مشروع Energy & Smart Grid: داتا عدادات ذكية (زي مثال IBM في Lecture −1) من open data portal، تخزنها، تنضفها بـ PySpark، تحلل أوقات الذروة، وتعمل dashboard يقترح تسعير حسب الوقت. ده بيغطي كل خانات الـ rubric.",
 mistake:"صرف كل الوقت على الـ dashboard الحلو. الـ Visualization عليها درجة واحدة بس، بينما المعمارية والـ pipeline والتحليل عليهم 6 من 10.",
 linkback:"معيار Problem Definition بيطلب تبرر ليه المشكلة Big Data، يعني ترجع للـ Vs وللحيطان الأربعة اللي في أول المحاضرة.",
 q:{text:"أنهي معيار في rubric المشروع عليه 2 نقطة؟",opts:["Problem Definition & Scope","Visualization & Actionable Insights","System Architecture Design","Presentation & Teamwork"],correct:2,why:"اللي عليهم 2: System Architecture Design و Data Processing Pipeline و Analytical Depth & Evaluation. الباقي نقطة واحدة."}},

{id:"p11",title:"الـ Technology Stack بتاع الكورس",
 idea:"Spark/PySpark هو المحرك العملي الأساسي، و Hadoop/HDFS بيتشرح نظري مع demos، و MongoDB للـ NoSQL، والشغل كله Python على Colab.",
 body:`<table><tr><th>المجموعة</th><th>الأداة</th><th>دورها في الكورس</th></tr>
 <tr><td rowspan="4">Core Languages &amp; Environment</td><td class="en">Python 3.x</td><td>اللغة الأساسية لتجهيز الداتا والسكريبتات والـ pipelines</td></tr>
 <tr><td class="en">Google Colab / Jupyter</td><td>notebooks على الكلاود من غير تسطيب</td></tr>
 <tr><td class="en">Government Open Data Portals</td><td>داتا حقيقية: مدن ذكية، مواصلات، بيئة، حساسات</td></tr>
 <tr><td class="en">SQL</td><td>الجسر من الـ relational لـ Spark SQL</td></tr>
 <tr><td rowspan="2">Big Data Processing Engines</td><td class="en">Apache Spark / PySpark</td><td><strong>المحرك العملي الأساسي</strong>: DataFrames و distributed aggregation و pipelines</td></tr>
 <tr><td class="en">Apache Hadoop / HDFS</td><td>بيتشرح <strong>conceptually</strong> مع demos من الدكتور عشان تفهم الـ distributed storage وتاريخ MapReduce</td></tr>
 <tr><td rowspan="2">Data Management &amp; Storage</td><td class="en">MongoDB (Document Store)</td><td>مقدمة عملية للـ NoSQL والـ flexible schemas و JSON/BSON</td></tr>
 <tr><td class="en">Key-Value, Columnar &amp; Graph</td><td>دراسة نظرية لـ Redis و Cassandra و Neo4j</td></tr>
 <tr><td rowspan="2">Data Sources</td><td class="en">Kaggle &amp; UCI ML Repository</td><td>داتاسيتس جدولية و semi-structured</td></tr>
 <tr><td class="en">Public REST APIs &amp; Synthetic Generators</td><td>محاكاة event streams و logs و time-series</td></tr>
 <tr><td rowspan="2">Analytics &amp; Visualization</td><td class="en">Matplotlib / Seaborn</td><td>رسومات التوزيعات والـ anomalies والعلاقات</td></tr>
 <tr><td class="en">Power BI</td><td>dashboards تفاعلية للإدارة</td></tr></table>`,
 example:"لو عندك ملف CSV بحجم 5 GB: Pandas على Colab ممكن تقع عشان الرامات. PySpark بيقسم الملف partitions ويعالجها، وده بالظبط ليه Spark هو المحرك العملي في الكورس.",
 mistake:"افتكار إن الكورس هيخليك تشغّل Hadoop عملي. السلايد واضح: Hadoop/HDFS taught conceptually، والعملي على Spark/PySpark. ومن الـ NoSQL الأنواع التلاتة (Key-Value, Columnar, Graph) نظري، و MongoDB بس عملي.",
 linkback:"الأدوات هنا هي اللي هتستخدمها في الـ 12 lab وفي المشروع. وفي Lecture −1 شفنا Hadoop كحل؛ هنا بنعرف إن الكورس بيستخدم Spark كمحرك عملي بعده.",
 q:{text:"إيه المحرك الأساسي للشغل العملي في الكورس حسب سلايد الـ Technology Stack؟",opts:["Apache Hadoop / HDFS","Apache Spark / PySpark","Power BI","Neo4j"],correct:1,why:"Apache Spark / PySpark: Primary hands-on engine. أما Hadoop/HDFS فبيتشرح conceptually."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Why RDBMSs hit a ceiling: the I/O bottleneck",
 idea:"An RDBMS updates pages in place on disk. Once the data the work needs is larger than RAM, every random read from disk becomes extremely slow.",
 body:`<p>The lecture opens with <span class="en">Engineering Motivation</span>: for over thirty years, <span class="en">RDBMS</span>s built on <span class="en">Edgar F. Codd</span>'s <span class="en">relational algebra</span> were the unquestioned foundation of enterprise computing. But modern web, mobile, AI and IoT workloads have pushed them beyond their theoretical and physical design limits. The lecture names four walls; this is the first.</p>
 <h3>The Mechanical and Solid-State I/O Bottleneck</h3>
 <ul><li>Relational engines rely on <span class="en">in-place page updates</span>: changes happen where the page sits on disk.</li>
 <li>Those pages are managed through <span class="en">buffer pools</span> (a cache in RAM) and <span class="en">B+Tree indexes</span>.</li>
 <li>When the <span class="en">working set</span> (the data the current work needs) exceeds physical RAM, the engine has to read from disk at random, creating a <span class="en">catastrophic latency wall</span>.</li>
 <li>Random seek time: <strong>5–10 ms</strong> for HDDs, <strong>20–100 μs</strong> for NVMe SSDs.</li>
 <li><span class="en">Write-ahead logging (WAL)</span> and <span class="en">index page splits</span> severely throttle <span class="en">write concurrency</span>.</li></ul>
 <p>To feel the numbers: RAM answers in about nanoseconds. 5 ms is 5,000,000 nanoseconds. Every time the data is not in RAM, the request waits millions of times longer.</p>`,
 example:"An archive clerk has a small desk (RAM) and a storeroom in the basement (disk). While the files in use fit on the desk, work flies. Once the files needed outgrow the desk, every request means a trip downstairs and back, and the whole queue stalls.",
 mistake:"Thinking SSDs solved the problem. They are about a hundred times faster than HDDs, but 20–100 μs is still far slower than RAM, and the lecture puts both under the same heading: Mechanical <strong>and Solid-State</strong> I/O Bottleneck.",
 linkback:"Lecture −1 raised the processing-data-faster problem: data grows faster than disk read/write speed. Here is the same problem from inside the database: the working set outgrows RAM, so the disk becomes the bottleneck.",
 q:{text:"According to the lecture, when do random disk seeks create a \"catastrophic latency wall\" in an RDBMS?",opts:["When there are more than 100 tables","When the working set exceeds physical RAM","When SSDs replace HDDs","During a backup"],correct:1,why:"The text: when the working set exceeds physical RAM, random disk seek times create a catastrophic latency wall."}},

{id:"p2",title:"Scale-Up became too expensive",
 idea:"An RDBMS grows by buying a bigger server (Scale-Up). Cost grows faster than capacity (Cost ∝ N^1.8), and eventually you hit hardware limits and a single point of failure.",
 body:`<h3>The Economic Inflection of Vertical Scaling (Scale-Up)</h3>
 <ul><li>Traditional RDBMSs run on <span class="en">Symmetric Multiprocessing (SMP)</span> architectures with <span class="en">shared memory</span> and <span class="en">shared disks</span>.</li>
 <li><span class="en">Vertical scaling</span> means buying bigger servers, with 128+ CPU cores and terabytes of RAM.</li>
 <li>Cost grows <span class="en">superlinearly</span>: <strong>Cost ∝ N<sup>1.8</sup></strong>. Doubling capacity costs roughly 2<sup>1.8</sup> ≈ 3.5 times as much.</li>
 <li>Beyond money, you hit <span class="en">memory interconnect contention</span> (<span class="en">NUMA bottlenecks</span>): many cores competing for the same memory.</li>
 <li>And you are left with a <span class="en">single point of failure</span>: if that one big server goes down, everything goes down.</li></ul>
 <table><tr><th></th><th>Scale-Up (vertical)</th><th>Scale-Out (horizontal)</th></tr>
 <tr><td>How you grow</td><td>One bigger server</td><td>More ordinary machines</td></tr>
 <tr><td>Cost</td><td>superlinear (N<sup>1.8</sup>)</td><td>roughly linear</td></tr>
 <tr><td>Failure</td><td>single point of failure</td><td>one machine fails, the rest carry on</td></tr></table>
 <p>Scale-Out is not tabled on the slide, but it is the alternative Big Data follows, and you will meet it shortly as Shared-Nothing.</p>`,
 example:"Your restaurant is packed and you want to serve twice as many customers. Scale-Up is knocking down walls to build one giant kitchen with custom industrial ovens, at many times the cost. Scale-Out is opening a second branch with the same ordinary kitchen.",
 mistake:"Misreading N^1.8. It does not mean bigger servers are cheaper per unit; the opposite: the bigger you go, the more each unit of capacity costs. An exponent above 1 means superlinear.",
 linkback:"Lecture −1's Traditional DB vs Big Data table listed big central servers, Expensive and Limited scalability for the traditional side. Here is the engineering reason behind those words.",
 q:{text:"The slide's cost formula is Cost ∝ N^1.8. What does that mean?",opts:["Cost grows more slowly than capacity","Cost grows in proportion to capacity","Cost grows faster than capacity (superlinear)","Cost is constant"],correct:2,why:"The exponent 1.8 is above 1, so cost growth is superlinear: double the capacity costs about 3.5 times as much."}},

{id:"p3",title:"The ACID tax on fast data",
 idea:"Strict ACID needs locks and 2PC. With thousands of concurrent writes from sensors and clickstreams, lock queues and rollbacks cut throughput exponentially.",
 body:`<h3>ACID Concurrency Tax Under High-Velocity Streams</h3>
 <p><span class="en">ACID</span> is the set of transaction guarantees in an RDBMS: <span class="en">Atomicity</span> (all or nothing), <span class="en">Consistency</span> (data stays valid), <span class="en">Isolation</span> (transactions don't interfere), <span class="en">Durability</span> (what is written stays written).</p>
 <p>The slide says <span class="en">Strict ACID</span> requires one of:</p>
 <ul><li><span class="en">multi-phase locking</span>: lock the data while you work on it.</li>
 <li><span class="en">snapshot isolation</span>: each transaction sees a fixed copy.</li>
 <li><span class="en">distributed two-phase commit (2PC)</span>: when the data spans several machines, all must agree before the commit.</li></ul>
 <p>The problem: under thousands of <span class="en">concurrent sensor streams</span> or <span class="en">web clickstream</span> writes, <span class="en">lock contention</span> and <span class="en">rollback abort cascades</span> degrade <span class="en">throughput</span> <strong>exponentially</strong>.</p>`,
 example:"A single government counter where every form needs three stamps from three clerks in order. Ten citizens, fine. Ten thousand at once, and the queue doesn't just grow, it freezes. And if one clerk rejects a form, every stamp before it has to be undone (rollback).",
 mistake:"Thinking the lecture says ACID is bad. ACID matters a great deal, in banking for example. The point is that it carries a performance <strong>tax</strong>, and that tax becomes very expensive under high-velocity streams.",
 linkback:"High velocity here is the Velocity V, and sensor streams and clickstreams are the Machine Generated Data from Lecture −1.",
 q:{text:"According to the slide, what cuts RDBMS throughput under thousands of concurrent writes?",opts:["Index size","Lock contention and rollback abort cascades","The number of columns","Network speed"],correct:1,why:"The text: lock contention and rollback abort cascades degrade throughput exponentially."}},

{id:"p4",title:"Schema rigidity and high dimensionality",
 idea:"Web data isn't clean, fixed tables: it has hundreds of mostly empty attributes, nested arrays and changing JSON. Normalization and JOINs over billions of rows break down.",
 body:`<h3>The Curse of High Dimensionality and Schema Rigidity</h3>
 <ul><li>Web-scale datasets rarely conform to <span class="en">clean, static tabular schemas</span>.</li>
 <li><span class="en">Relational normalization</span> (such as <span class="en">3NF</span> and <span class="en">BCNF</span>) degrades when entities have:
  <ul><li>hundreds of <span class="en">sparse attributes</span>: properties present in only a few rows, so most cells are empty;</li>
  <li><span class="en">nested arrays</span>: lists inside lists;</li>
  <li><span class="en">evolving JSON structures</span>: the shape changes over time.</li></ul></li>
 <li>Running <span class="en">multi-table relational JOINs</span> over multi-billion-row tables causes <span class="en">combinatorial query optimization failures</span>: the number of ways to execute the query explodes and the optimizer fails to choose.</li></ul>`,
 example:"An online store: a phone has specs (screen, camera, battery), a T-shirt has others (size, fabric, colour), a book has others still (author, pages). Put every attribute in one table and each row has hundreds of columns, mostly empty (sparse). Add a new product type and you have to change the schema.",
 mistake:"Thinking high dimensionality means lots of rows. Dimensionality is the number of attributes (columns). The problem here is many columns that are mostly empty, not many rows.",
 linkback:"This is the Variety V, and the same point as Lecture −1's table: traditional is Schema based, Big Data is Not schema based.",
 q:{text:"\"Sparse attributes\" means:",opts:["Columns with many repeated values","Attributes present in only a few rows, so most cells are empty","Encrypted columns","Primary keys"],correct:1,why:"Sparse means scattered: the attribute appears in only a few rows, so the table is full of empty values."}},

{id:"p5",title:"The formal definitions of Big Data",
 idea:"ISO and NIST agree: Big Data is data that is too large, fast, diverse or changeable for traditional systems to handle efficiently.",
 body:`<table><tr><th>Source</th><th>Definition</th></tr>
 <tr><td class="en">ISO/IEC 20546:2019</td><td><span class="en">Big Data is data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently.</span></td></tr>
 <tr><td class="en">NIST Big Data Interoperability Framework</td><td><span class="en">Big Data is data that becomes difficult for traditional data systems to store, process, and analyze because of its size, speed, diversity, or changing nature.</span></td></tr></table>
 <p>The slide's line to remember:</p>
 <div class="box idea"><strong>Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable</strong></div>
 <p>The slide's example: YouTube receives huge amounts of videos, comments, views and user activity every second, and traditional databases alone may struggle to store and process all of it efficiently.</p>
 <h3>The 4 Vs in this lecture</h3>
 <p>A social-media platform receiving:</p>
 <ul><li>millions of posts → <span class="en">Volume</span></li>
 <li>thousands of posts every second → <span class="en">Velocity</span></li>
 <li>text, images, videos, audio → <span class="en">Variety</span></li>
 <li>data patterns that constantly change → <span class="en">Variability</span></li></ul>
 <p><strong>Volume + Velocity + Variety + Variability → Big Data Challenge</strong></p>`,
 example:"\"Too Unpredictable\" is a sudden trend: a last-minute goal in a football match sends tweets up tenfold for fifteen minutes, then back down. The system must survive that change, not just the size.",
 mistake:"Lecture −1 had 5 Vs (Volume, Velocity, Variety, Veracity, Value). This lecture has 4 Vs, and its fourth is <strong>Variability</strong> (patterns change), not Veracity. In the exam, go with the lecture the question comes from, and don't mix Variability (change) with Veracity (accuracy).",
 linkback:"The four walls before this are why traditional systems can't cope. These definitions say the same thing formally: too large (the I/O wall), too fast (the ACID tax), too diverse/changeable (schema rigidity).",
 q:{text:"In this lecture, \"Data patterns that constantly change\" corresponds to which V?",opts:["Veracity","Variability","Value","Volume"],correct:1,why:"The slide's example: data patterns that constantly change → Variability."}},

{id:"p6",title:"Schema-on-Write versus Schema-on-Read",
 idea:"Schema-on-Write: decide the data's shape before storing it (Structure First). Schema-on-Read: store the data first and decide how to interpret it when you use it (Data First).",
 body:`<p>From <span class="en">SWEBOK / Data Management</span>:</p>
 <table><tr><th></th><th class="en">Schema-on-Write</th><th class="en">Schema-on-Read</th></tr>
 <tr><td>Definition</td><td>Decide the data structure <strong>before</strong> storing the data.</td><td>Store the data first, and decide how to interpret it <strong>when you use it</strong>.</td></tr>
 <tr><td>Used by</td><td>Traditional database</td><td>Big Data</td></tr>
 <tr><td>Steps</td><td class="en">Define table → Define columns → Validate data → Store data</td><td class="en">Collect raw data → Store it → Read/process it → Apply the required structure</td></tr>
 <tr><td>Remember</td><td><strong>Structure First</strong></td><td><strong>Data First</strong></td></tr></table>
 <h3>Classify each case</h3>
 <div class="drill" data-drill="schema"></div>`,
 example:"Schema-on-Write is a government form: fill in exactly the boxes provided or it comes back to you. Schema-on-Read is tossing every receipt into a drawer and deciding how to sort them at the end of the month, when you do the accounts.",
 mistake:"Thinking Schema-on-Read means no schema at all. There is a schema; it is applied at read time instead of write time. That is the same meaning as \"No schema validation is done while dumping data\" in HDFS.",
 linkback:"The schema rigidity of the fourth wall comes from RDBMSs being Schema-on-Write. Schema-on-Read is the fix that lets you store changing JSON without altering tables.",
 q:{text:"\"Collect raw data → Store it → Read/process it → Apply the required structure\" is:",opts:["Schema-on-Write","Schema-on-Read","Normalization","2PC"],correct:1,why:"The data is stored first and the structure applied later: Schema-on-Read (Data First)."}},

{id:"p7",title:"Shared-Nothing architecture",
 idea:"Each machine works on its own, with its own CPU, memory and storage, and the machines talk to each other only over the network.",
 body:`<p>From <span class="en">Stonebraker (1986)</span>:</p>
 <div class="box idea"><span class="en">Each computer works independently with its own CPU, memory, and storage, and computers communicate with each other through a network.</span></div>
 <p>The slide's drawing:</p>
 <table><tr><th>Instead of</th><th>We use</th></tr>
 <tr><td><span class="en">ONE BIG COMPUTER</span>: CPU + Memory and a Shared Disk</td><td>Node 1, Node 2 and Node 3, each with its own CPU, Memory and Storage, joined by a Network</td></tr></table>
 <p>The line to remember: <strong>Shared-Nothing = Every node has its own resources</strong>.</p>
 <h3>Summary of the definitions (slide 3/4)</h3>
 <table><tr><th>Concept</th><th>Easy Definition</th><th>Remember</th></tr>
 <tr><td class="en">Big Data</td><td>Data that is too large, fast, diverse, or variable for traditional systems</td><td>4 Vs</td></tr>
 <tr><td class="en">Schema-on-Write</td><td>Define structure before storing data</td><td>Structure First</td></tr>
 <tr><td class="en">Schema-on-Read</td><td>Store data first and define structure when using it</td><td>Data First</td></tr>
 <tr><td class="en">Shared-Nothing</td><td>Each node has its own CPU, memory, and storage</td><td>Independent Nodes</td></tr></table>
 <p>And the highlighted sentence: Big Data needs <span class="en">scalable architectures</span> because the data can be very large, very fast, very diverse and constantly changing; architectures such as Schema on Read and Shared Nothing help systems handle this challenge.</p>
 <h3>Case study (4/4)</h3>
 <figure class="fig"><img src="asset:l00-case-study.jpg" alt="Two-layer system: a Datacenter layer on top and a PLC/IPC layer below"><figcaption>The slide's figure: two layers, each with its own storage and data bus.</figcaption></figure>
 <p>The figure shows an industrial system in two layers:</p>
 <ul><li><span class="en">DATACENTER (DC) LAYER</span>: a <span class="en">DC Subsystems Core</span> with Administration, Upper-level data storage, Reporting, Info exchange w/ lower level, Upper-level data bus and Notification, plus a <span class="en">User Interface Subsystem</span> on top.</li>
 <li><span class="en">PLC/IPC LAYER</span>: Info exchange w/ upper level, Lower-level data storage, Lower-level data bus, Diagnostics, and a <span class="en">Lower-level data acquisition subsystem</span> that collects data from the equipment.</li></ul>
 <p>The two layers talk only through info exchange, and each has its own storage: an application of the idea that each part works independently and communicates through a clear channel.</p>`,
 example:"Shared-Nothing is three branches of the same supermarket, each with its own cashier and stockroom, phoning head office when they need to. If one branch loses power, the other two keep trading. Compare one giant store with a single stockroom: lock the stockroom and everything stops.",
 mistake:"Confusing SMP (shared memory, shared disks) with Shared-Nothing. In the SMP from the Scale-Up part, all cores share the same RAM and disk. In Shared-Nothing each node has everything to itself and shares only through the network.",
 linkback:"Shared-Nothing is the answer to the second wall (expensive Scale-Up and a single point of failure): instead of one big server, many independent machines. It is the computer clusters and Distributed from Lecture −1's table.",
 q:{text:"In a Shared-Nothing architecture, what do the machines share?",opts:["Memory","Disk","CPU","Nothing but the network for communication"],correct:3,why:"Each node has its own CPU, memory and storage; they communicate only through a network."}},

{id:"p8",title:"Grade breakdown",
 idea:"The Final is 40% and the Midterm 20%; the remaining 40% is split evenly between Quiz 1, Quiz 2, Labs and the Project (10% each).",
 body:`<table><tr><th>Item</th><th>Weight</th><th>Points</th><th>Timing</th></tr>
 <tr><td class="en">Quiz 01</td><td>10%</td><td>10</td><td>Week 4</td></tr>
 <tr><td class="en">Quiz 02</td><td>10%</td><td>10</td><td>Week 9</td></tr>
 <tr><td class="en">Labs / Sections</td><td>10%</td><td>10</td><td>Weeks 1–12 (Progressive)</td></tr>
 <tr><td class="en">Group Project</td><td>10%</td><td>10</td><td>Weeks 9–12 (Final defense Week 12)</td></tr>
 <tr><td class="en">Midterm Exam</td><td>20%</td><td>20</td><td>Week 6</td></tr>
 <tr><td class="en">Final Exam</td><td>40%</td><td>40</td><td>Post-Week 12</td></tr>
 <tr><td><strong>TOTAL</strong></td><td>100%</td><td>100</td><td>12 Teaching Weeks</td></tr></table>`,
 example:"For your study plan: Quiz 1 in week 4 means lectures 0 to 3 must be solid by then. The Midterm is week 6, and Quiz 2 lands in week 9, the same week the project starts.",
 mistake:"Thinking the Labs carry no weight. They are worth 10%, accumulated across all 12 weeks (Progressive), so every weekly submission counts.",
 linkback:"This is the administrative part of the lecture. The Labs worth 10% are the roadmap that follows, and each lab ties back to a concept from the earlier parts.",
 q:{text:"Which week is the Midterm?",opts:["Week 4","Week 6","Week 9","Week 12"],correct:1,why:"Midterm Exam: 20%, Week 6. Week 4 is Quiz 01 and Week 9 is Quiz 02."}},

{id:"p9",title:"The lab roadmap (12 labs)",
 idea:"The labs run in order: Data → Storage → Processing → Pipeline → Analytics → Application, all on Google Colab / PySpark with no cluster to set up.",
 body:`<table><tr><th>Lab</th><th>Topic</th><th>What you do</th><th>Objective</th></tr>
 <tr><td class="en">01_Data</td><td>Understanding and Profiling a Large Dataset</td><td>Load a multi-GB dataset; compute summary statistics, cardinality, null counts and data types with Pandas</td><td>dimensionality, scale barriers, memory footprint</td></tr>
 <tr><td class="en">02_Data</td><td>Data Cleaning and Preparation at Scale</td><td>Missing records, formatting, normalising dates, filtering corrupt rows</td><td>Veracity challenges</td></tr>
 <tr><td class="en">03_Storage</td><td>Designing a Big Data Architecture</td><td>A 6-tier architecture: sources, ingestion, storage, processing, visualization</td><td>turning requirements into components</td></tr>
 <tr><td class="en">04_Storage</td><td>Distributed Storage &amp; HDFS Concepts</td><td>Simulate block distribution, block size (128MB vs 256MB), replication factor (3x), rack awareness</td><td>high throughput and fault tolerance on commodity servers</td></tr>
 <tr><td class="en">05_Processing</td><td>MapReduce Concepts &amp; Execution</td><td>Map, Shuffle-and-Sort and Reduce in Python (word count, inverted index)</td><td>divide-and-conquer</td></tr>
 <tr><td class="en">06_Storage</td><td>NoSQL Database Operations</td><td>MongoDB: CRUD, document design (embedded vs referenced), aggregation pipelines</td><td>schema-on-read, JSON/BSON</td></tr>
 <tr><td class="en">07_Processing</td><td>Apache Spark DataFrames Introduction</td><td>PySpark session, DataFrames from CSV/JSON, schema and execution plan</td><td>lazy evaluation, partitions</td></tr>
 <tr><td class="en">08_Processing</td><td>Spark SQL and Aggregations</td><td>Spark SQL, window functions, joins</td><td>the Catalyst optimizer</td></tr>
 <tr><td class="en">09_Pipeline</td><td>Building a Simple Data Pipeline</td><td>API → clean with Python/Spark → persist in MongoDB</td><td>ingestion + processing + persistence</td></tr>
 <tr><td class="en">10_Processing</td><td>Batch vs Streaming Data Simulation</td><td>batch vs streaming with sliding time windows</td><td>latency, throughput, state</td></tr>
 <tr><td class="en">11_Analytics</td><td>Big Data Analytics and Visualization</td><td>descriptive and diagnostic analytics with Matplotlib/Seaborn and Power BI</td><td>actionable intelligence</td></tr>
 <tr><td class="en">12_Application</td><td>Project Integration &amp; Presentation</td><td>integrate the project and prepare the presentation</td><td>engineering defense</td></tr></table>
 <p>Every lab runs on <span class="en">Google Colab / PySpark</span>, <span class="en">No bare-metal cluster setup needed</span>.</p>`,
 example:"Lab 04 asks for a 3x replication factor: each block of a file is stored on three machines. If one dies, two copies remain, which is the fault recovery after simulated node death in the deliverable.",
 mistake:"Thinking you must install a Hadoop cluster on your machine for the labs. Every lab says No bare-metal cluster setup needed; the work runs on Colab.",
 linkback:"The labs cover everything so far: Lab 02 is Veracity, Lab 04 is HDFS from Lecture −1, Lab 05 is MapReduce, and Lab 06 is schema-on-read.",
 q:{text:"Which lab trains you on Veracity?",opts:["Lab_01_Data","Lab_02_Data","Lab_04_Storage","Lab_07_Processing"],correct:1,why:"Lab 02 (Data Cleaning and Preparation at Scale) aims to: understand Veracity challenges and why dirty data degrades downstream analytics."}},

{id:"p10",title:"The group project",
 idea:"The project is worth 10 points: pick a real problem from 12 domains and build a full pipeline from source to insight. The most points go to architecture, pipeline and analysis (2 each).",
 body:`<h3>12 recommended domains</h3>
 <p>Social Media Analytics · Smart City Data · Traffic &amp; Mobility · Energy &amp; Smart Grid · E-Commerce Analytics · Healthcare &amp; Patient Telemetry · Weather &amp; Climate · Financial Transactions &amp; Fraud · Industrial IoT Sensor Networks · Precision Agriculture · Municipal Water Consumption · Transportation Logistics &amp; Fleet.</p>
 <h3>Project Evaluation Rubric (10 Points)</h3>
 <table><tr><th>Criterion</th><th>What is expected</th><th>Points</th></tr>
 <tr><td class="en">Problem Definition &amp; Scope</td><td>The real problem and domain, and why it needs Big Data rather than a single spreadsheet. Stakeholders, the 5Vs, a clear objective.</td><td>1</td></tr>
 <tr><td class="en">Dataset &amp; Data Sources</td><td>Realistic large or heterogeneous datasets from open repositories or APIs, with schema, provenance and volume documented.</td><td>1</td></tr>
 <tr><td class="en">System Architecture Design</td><td>A full blueprint: <span class="en">Data Source → Ingestion → Storage → Processing → Analytics → Visualization → Insights</span>, with justified technology choices.</td><td>2</td></tr>
 <tr><td class="en">Data Processing Pipeline</td><td>Working cleaning, transformation or distributed aggregation (PySpark / Python / NoSQL), in clean, commented code.</td><td>2</td></tr>
 <tr><td class="en">Analytical Depth &amp; Evaluation</td><td>Meaningful analytical queries, patterns or ML features that surface non-trivial correlations or predictions.</td><td>2</td></tr>
 <tr><td class="en">Visualization &amp; Actionable Insights</td><td>Charts or dashboards that turn numbers into recommendations: \"What next?\"</td><td>1</td></tr>
 <tr><td class="en">Presentation &amp; Teamwork</td><td>Week 12 presentation, live demo, fair contribution, and a solid technical Q&amp;A defense.</td><td>1</td></tr></table>`,
 example:"An Energy & Smart Grid project: smart meter data (like IBM's example in Lecture −1) from an open data portal, stored, cleaned with PySpark, analysed for peak hours, and shown in a dashboard that proposes time-of-use pricing. That covers every row of the rubric.",
 mistake:"Spending all the time on a pretty dashboard. Visualization is worth one point, while architecture, pipeline and analysis together are worth 6 of 10.",
 linkback:"The Problem Definition criterion asks you to justify why the problem is Big Data, which means going back to the Vs and the four walls at the start of the lecture.",
 q:{text:"Which rubric criterion is worth 2 points?",opts:["Problem Definition & Scope","Visualization & Actionable Insights","System Architecture Design","Presentation & Teamwork"],correct:2,why:"The 2-point criteria are System Architecture Design, Data Processing Pipeline and Analytical Depth & Evaluation; the rest are worth 1."}},

{id:"p11",title:"The course technology stack",
 idea:"Spark/PySpark is the main hands-on engine, Hadoop/HDFS is taught conceptually with demos, MongoDB covers NoSQL, and everything runs in Python on Colab.",
 body:`<table><tr><th>Group</th><th>Tool</th><th>Role in the course</th></tr>
 <tr><td rowspan="4">Core Languages &amp; Environment</td><td class="en">Python 3.x</td><td>The main language for data preparation, scripting and pipelines</td></tr>
 <tr><td class="en">Google Colab / Jupyter</td><td>Zero-install cloud notebooks</td></tr>
 <tr><td class="en">Government Open Data Portals</td><td>Real data: smart city, transit, environmental, sensor feeds</td></tr>
 <tr><td class="en">SQL</td><td>The bridge from relational foundations to Spark SQL</td></tr>
 <tr><td rowspan="2">Big Data Processing Engines</td><td class="en">Apache Spark / PySpark</td><td><strong>The primary hands-on engine</strong>: DataFrames, distributed aggregation, pipelines</td></tr>
 <tr><td class="en">Apache Hadoop / HDFS</td><td>Taught <strong>conceptually</strong> with instructor demos, to ground distributed storage and MapReduce history</td></tr>
 <tr><td rowspan="2">Data Management &amp; Storage</td><td class="en">MongoDB (Document Store)</td><td>A practical introduction to NoSQL, flexible schemas and JSON/BSON</td></tr>
 <tr><td class="en">Key-Value, Columnar &amp; Graph</td><td>Conceptual study of Redis, Cassandra and Neo4j</td></tr>
 <tr><td rowspan="2">Data Sources</td><td class="en">Kaggle &amp; UCI ML Repository</td><td>Tabular and semi-structured datasets</td></tr>
 <tr><td class="en">Public REST APIs &amp; Synthetic Generators</td><td>Simulated event streams, logs and time series</td></tr>
 <tr><td rowspan="2">Analytics &amp; Visualization</td><td class="en">Matplotlib / Seaborn</td><td>Charts of distributions, anomalies and correlations</td></tr>
 <tr><td class="en">Power BI</td><td>Interactive dashboards for management</td></tr></table>`,
 example:"Given a 5 GB CSV file, Pandas on Colab may crash for lack of RAM. PySpark splits the file into partitions and processes them, which is exactly why Spark is the course's hands-on engine.",
 mistake:"Thinking the course has you run Hadoop hands-on. The slide is clear: Hadoop/HDFS is taught conceptually, and the practical work is on Spark/PySpark. Of NoSQL, the three families (Key-Value, Columnar, Graph) are conceptual and only MongoDB is hands-on.",
 linkback:"These are the tools for the 12 labs and the project. Lecture −1 presented Hadoop as the solution; here you learn that the course uses Spark as the practical engine after it.",
 q:{text:"According to the Technology Stack slide, what is the course's main hands-on engine?",opts:["Apache Hadoop / HDFS","Apache Spark / PySpark","Power BI","Neo4j"],correct:1,why:"Apache Spark / PySpark: Primary hands-on engine. Hadoop/HDFS is taught conceptually."}}
];

const LECTURE={
key:"big-data/00",
title:"Big Data - Lecture 00",
course:{ar:"Big Data",en:"Big Data"},
number:0,
meta:{
 ar:{title:"مذاكرة Big Data · Lecture 00",
     sub:"Foundations of Big Data &amp; The Relational Scaling Ceiling · INF3101 · Dr. Mohammed Al-Gunaid · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">INF3101 Lecture 00: Foundations of Big Data &amp; The Relational Scaling Ceiling</span> (Dr. Mohammed Al-Gunaid, ECU).'},
 en:{title:"Big Data · Lecture 00",
     sub:"Foundations of Big Data &amp; The Relational Scaling Ceiling · INF3101 · Dr. Mohammed Al-Gunaid · study guide",
     foot:'All content comes from the <span class="en">INF3101 Lecture 00: Foundations of Big Data &amp; The Relational Scaling Ceiling</span> slides (Dr. Mohammed Al-Gunaid, ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 schema:{choices:[{v:"W",label:"Schema-on-Write"},{v:"R",label:"Schema-on-Read"}],
  ar:[
   {t:"بتعمل CREATE TABLE بأعمدة وأنواع محددة، وأي صف مش مطابق بيترفض.",a:"W",why:"Validate data قبل Store data: Structure First."},
   {t:"بترمي logs السيرفر زي ما هي في HDFS، وبعدين تكتب query بتفسرها.",a:"R",why:"خزنت الأول وطبّقت الشكل وقت القراءة: Data First."},
   {t:"بتخزن JSON من API، وكل مرة الشكل بيتغير شوية ومش بتعدل حاجة.",a:"R",why:"مفيش schema ثابتة وقت الكتابة."},
   {t:"نظام بنك بيتأكد إن رقم الحساب 16 رقم قبل ما يسجل العملية.",a:"W",why:"الـ validation قبل التخزين."}],
  en:[
   {t:"You run CREATE TABLE with fixed columns and types, and any non-matching row is rejected.",a:"W",why:"Validate data before Store data: Structure First."},
   {t:"You dump raw server logs into HDFS as they are, and later write a query that interprets them.",a:"R",why:"Stored first, structure applied at read time: Data First."},
   {t:"You store JSON from an API whose shape shifts a little each time, without changing anything.",a:"R",why:"No fixed schema at write time."},
   {t:"A banking system checks that an account number has 16 digits before recording the transaction.",a:"W",why:"Validation happens before storage."}]}
},

final:{
ar:[
 {text:"وقت الـ random seek للـ HDD حسب المحاضرة:",opts:["20–100 μs","5–10 ms","1 ns","1 s"],correct:1,part:"p1",why:"5–10 ms للـ HDD، و 20–100 μs للـ NVMe SSD."},
 {text:"الـ RDBMS التقليدية بتشتغل على معمارية:",opts:["Shared-Nothing","SMP بـ shared memory و shared disks","Peer-to-peer","Serverless"],correct:1,part:"p2",why:"Symmetric Multiprocessing (SMP) architectures with shared memory and shared disks."},
 {text:"الـ NUMA bottlenecks مرتبطة بأنهي مشكلة؟",opts:["Schema rigidity","Vertical scaling","Schema-on-Read","Data Variety"],correct:1,part:"p2",why:"لما تكبّر السيرفر (Scale-Up) بتخبط في memory interconnect contention (NUMA)."},
 {text:"الـ 2PC معناها:",opts:["Two-Phase Commit","Two Primary Copies","Two-Pass Compression","Two Partition Cluster"],correct:0,part:"p3",why:"distributed two-phase commit (2PC): كل الأجهزة توافق قبل الـ commit."},
 {text:"أنهي مستوى normalization مذكور في السلايد؟",opts:["1NF و 2NF","3NF و BCNF","4NF","6NF"],correct:1,part:"p4",why:"Relational normalization (3NF/BCNF) degrades..."},
 {text:"تعريف ISO/IEC 20546:2019 للـ Big Data:",opts:["داتا أكبر من 1 PB","داتا too large, too fast, too diverse, or too changeable للأنظمة التقليدية","داتا unstructured بس","داتا متخزنة على Hadoop"],correct:1,part:"p5",why:"Big Data is data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently."},
 {text:"الـ 4 Vs في Lecture 00 هي:",opts:["Volume, Velocity, Variety, Veracity","Volume, Velocity, Variety, Variability","Volume, Value, Variety, Veracity","Velocity, Value, Variability, Veracity"],correct:1,part:"p5",why:"Volume + Velocity + Variety + Variability → Big Data Challenge."},
 {text:"\"Structure First\" بتوصف:",opts:["Schema-on-Read","Schema-on-Write","Shared-Nothing","MapReduce"],correct:1,part:"p6",why:"Schema-on-Write = Structure First، و Schema-on-Read = Data First."},
 {text:"مين صاحب فكرة الـ Shared-Nothing Architecture حسب السلايد؟",opts:["Codd (1970)","Stonebraker (1986)","Google (2004)","NIST (2019)"],correct:1,part:"p7",why:"Shared-Nothing Architecture — Stonebraker (1986)."},
 {text:"في الـ Case study، الطبقة اللي فيها الـ Lower-level data acquisition subsystem هي:",opts:["Datacenter (DC) Layer","PLC/IPC Layer","User Interface Layer","Reporting Layer"],correct:1,part:"p7",why:"الـ data acquisition في الطبقة اللي تحت: PLC/IPC LAYER."},
 {text:"Quiz 02 في أنهي أسبوع؟",opts:["Week 4","Week 6","Week 9","Week 12"],correct:2,part:"p8",why:"Quiz 01 أسبوع 4، Midterm أسبوع 6، Quiz 02 أسبوع 9."},
 {text:"Lab 04 بيحاكي replication factor قده إيه؟",opts:["1x","2x","3x","5x"],correct:2,part:"p9",why:"replication factor (3x) و block size 128MB vs 256MB."},
 {text:"في rubric المشروع، Data Processing Pipeline عليه:",opts:["نقطة","نقطتين","3 نقط","4 نقط"],correct:1,part:"p10",why:"Architecture و Pipeline و Analytical Depth عليهم 2، والباقي 1."},
 {text:"Hadoop / HDFS في الكورس ده بيتدرس إزاي؟",opts:["عملي على cluster حقيقي","Conceptually مع demos من الدكتور","مش بيتدرس","في المشروع بس"],correct:1,part:"p11",why:"Taught conceptually with instructor demonstrations."}],
en:[
 {text:"According to the lecture, HDD random seek time is:",opts:["20–100 μs","5–10 ms","1 ns","1 s"],correct:1,part:"p1",why:"5–10 ms for HDDs, 20–100 μs for NVMe SSDs."},
 {text:"Traditional RDBMSs run on:",opts:["Shared-Nothing","SMP with shared memory and shared disks","Peer-to-peer","Serverless"],correct:1,part:"p2",why:"Symmetric Multiprocessing (SMP) architectures with shared memory and shared disks."},
 {text:"NUMA bottlenecks are tied to which problem?",opts:["Schema rigidity","Vertical scaling","Schema-on-Read","Data Variety"],correct:1,part:"p2",why:"Growing the server (Scale-Up) runs into memory interconnect contention (NUMA)."},
 {text:"2PC stands for:",opts:["Two-Phase Commit","Two Primary Copies","Two-Pass Compression","Two Partition Cluster"],correct:0,part:"p3",why:"Distributed two-phase commit (2PC): all machines agree before the commit."},
 {text:"Which normal forms does the slide mention?",opts:["1NF and 2NF","3NF and BCNF","4NF","6NF"],correct:1,part:"p4",why:"Relational normalization (3NF/BCNF) degrades…"},
 {text:"ISO/IEC 20546:2019 defines Big Data as:",opts:["Data larger than 1 PB","Data too large, too fast, too diverse, or too changeable for traditional systems","Only unstructured data","Data stored on Hadoop"],correct:1,part:"p5",why:"Big Data is data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently."},
 {text:"The 4 Vs in Lecture 00 are:",opts:["Volume, Velocity, Variety, Veracity","Volume, Velocity, Variety, Variability","Volume, Value, Variety, Veracity","Velocity, Value, Variability, Veracity"],correct:1,part:"p5",why:"Volume + Velocity + Variety + Variability → Big Data Challenge."},
 {text:"\"Structure First\" describes:",opts:["Schema-on-Read","Schema-on-Write","Shared-Nothing","MapReduce"],correct:1,part:"p6",why:"Schema-on-Write = Structure First; Schema-on-Read = Data First."},
 {text:"Who is credited with the Shared-Nothing Architecture on the slide?",opts:["Codd (1970)","Stonebraker (1986)","Google (2004)","NIST (2019)"],correct:1,part:"p7",why:"Shared-Nothing Architecture — Stonebraker (1986)."},
 {text:"In the case study, the Lower-level data acquisition subsystem is in which layer?",opts:["Datacenter (DC) Layer","PLC/IPC Layer","User Interface Layer","Reporting Layer"],correct:1,part:"p7",why:"Data acquisition is in the lower layer: the PLC/IPC LAYER."},
 {text:"Which week is Quiz 02?",opts:["Week 4","Week 6","Week 9","Week 12"],correct:2,part:"p8",why:"Quiz 01 is week 4, the Midterm week 6, Quiz 02 week 9."},
 {text:"What replication factor does Lab 04 simulate?",opts:["1x","2x","3x","5x"],correct:2,part:"p9",why:"Replication factor (3x), with block size 128MB vs 256MB."},
 {text:"In the project rubric, Data Processing Pipeline is worth:",opts:["1 point","2 points","3 points","4 points"],correct:1,part:"p10",why:"Architecture, Pipeline and Analytical Depth are worth 2; the rest 1."},
 {text:"How is Hadoop / HDFS taught in this course?",opts:["Hands-on on a real cluster","Conceptually, with instructor demos","Not at all","Only in the project"],correct:1,part:"p11",why:"Taught conceptually with instructor demonstrations."}]
},

keyPoints:{
ar:[
 "٤ حيطان للـ RDBMS: I/O bottleneck (working set > RAM) · Scale-Up غالي (Cost ∝ N^1.8، NUMA، SPOF) · ضريبة ACID (locks، 2PC) · جمود الـ schema (sparse، nested، JSON، JOINs).",
 "ISO/IEC 20546:2019: too large, too fast, too diverse, or too changeable for traditional systems.",
 "Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable.",
 "الـ 4 Vs هنا: Volume, Velocity, Variety, <strong>Variability</strong>.",
 "Schema-on-Write = Structure First (التقليدي). Schema-on-Read = Data First (Big Data).",
 "Shared-Nothing (Stonebraker 1986): كل node ليها CPU ورامات وتخزين، والتواصل بالشبكة بس.",
 "الدرجات: Final 40، Midterm 20 (أسبوع 6)، Quiz 1 (أسبوع 4) و Quiz 2 (أسبوع 9) و Labs و Project بـ 10 لكل واحد.",
 "Spark/PySpark هو المحرك العملي، و Hadoop/HDFS نظري، و MongoDB للـ NoSQL."],
en:[
 "Four RDBMS walls: the I/O bottleneck (working set > RAM) · expensive Scale-Up (Cost ∝ N^1.8, NUMA, SPOF) · the ACID tax (locks, 2PC) · schema rigidity (sparse, nested, JSON, JOINs).",
 "ISO/IEC 20546:2019: too large, too fast, too diverse, or too changeable for traditional systems.",
 "Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable.",
 "The 4 Vs here: Volume, Velocity, Variety, <strong>Variability</strong>.",
 "Schema-on-Write = Structure First (traditional). Schema-on-Read = Data First (Big Data).",
 "Shared-Nothing (Stonebraker 1986): each node has its own CPU, memory and storage; they talk only over the network.",
 "Grades: Final 40, Midterm 20 (week 6), Quiz 1 (week 4), Quiz 2 (week 9), Labs and Project 10 each.",
 "Spark/PySpark is the hands-on engine, Hadoop/HDFS is conceptual, MongoDB covers NoSQL."]
},

glossary:[
 ["RDBMS","نظام قواعد بيانات علائقية مبني على relational algebra بتاع Codd","Relational database management system, built on Codd's relational algebra"],
 ["Buffer pool","كاش في الرامات للصفحات اللي الـ database بتقرأها","An in-RAM cache of the pages a database reads"],
 ["B+Tree index","الفهرس اللي الـ RDBMS بتدوّر بيه","The index structure an RDBMS searches with"],
 ["Working set","الداتا اللي الشغل الحالي محتاجها","The data the current workload needs"],
 ["WAL","Write-ahead logging: تسجيل التعديل في log قبل تنفيذه","Write-ahead logging: recording a change in a log before applying it"],
 ["Scale-Up / Vertical scaling","تكبير بسيرفر أقوى","Growing by buying a bigger server"],
 ["SMP","معمارية بـ shared memory و shared disks","Symmetric Multiprocessing: shared memory and shared disks"],
 ["NUMA bottleneck","تزاحم الـ cores على الرامات في السيرفرات الكبيرة","Memory interconnect contention in large servers"],
 ["SPOF","نقطة فشل واحدة لو وقعت كله يقع","Single point of failure"],
 ["ACID","Atomicity, Consistency, Isolation, Durability","Atomicity, Consistency, Isolation, Durability"],
 ["2PC","Two-phase commit: كل الأجهزة توافق قبل الـ commit","Two-phase commit: all machines agree before committing"],
 ["Sparse attributes","خصائص موجودة عند صفوف قليلة فأغلب الخانات فاضية","Attributes present in few rows, leaving most cells empty"],
 ["3NF / BCNF","مستويات الـ normalization في التصميم العلائقي","Normal forms in relational design"],
 ["Variability","أنماط الداتا بتتغير باستمرار","Data patterns that constantly change"],
 ["Schema-on-Write","تحدد الشكل قبل التخزين (Structure First)","Define structure before storing (Structure First)"],
 ["Schema-on-Read","تخزن الأول وتحدد الشكل وقت الاستخدام (Data First)","Store first, define structure on use (Data First)"],
 ["Shared-Nothing","كل node ليها CPU ورامات وتخزين خاصين بيها","Each node has its own CPU, memory and storage"],
 ["Replication factor","عدد النسخ من كل block","How many copies of each block are kept"],
 ["Rack awareness","توزيع النسخ على racks مختلفة عشان الأمان","Placing copies on different racks for safety"]
],

tables:[
 {title:{ar:"الحيطان الأربعة للـ RDBMS",en:"The four RDBMS walls"},head:{ar:["الحيطة","السبب"],en:["Wall","Cause"]},
  rows:[["I/O Bottleneck",{ar:"working set > RAM، seeks بطيئة، WAL و page splits",en:"working set > RAM, slow seeks, WAL and page splits"}],
        ["Vertical Scaling",{ar:"Cost ∝ N^1.8، NUMA، SPOF",en:"Cost ∝ N^1.8, NUMA, SPOF"}],
        ["ACID Tax",{ar:"locking و 2PC مع كتابات متزامنة كتير",en:"locking and 2PC under many concurrent writes"}],
        ["Schema Rigidity",{ar:"sparse attributes، nested arrays، JSON بيتغير، JOINs ضخمة",en:"sparse attributes, nested arrays, evolving JSON, huge JOINs"}]],en:[0]},
 {title:{ar:"توزيع الدرجات",en:"Grading"},head:{ar:["البند","الوزن","التوقيت"],en:["Item","Weight","When"]},en:[0],
  rows:[["Quiz 01","10%","Week 4"],["Quiz 02","10%","Week 9"],["Labs / Sections","10%","Weeks 1–12"],["Group Project","10%","Weeks 9–12"],["Midterm","20%","Week 6"],["Final","40%","Post-Week 12"]]}
]
};
