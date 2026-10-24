/* Big Data · Lecture 04 · Hadoop Ecosystem
   Source: "Lec_04_Intro_to_BD_Vr01.pdf" (INF3101, Dr. Mohammed Al-Gunaid, ECU), 40 slides (image-only). */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"ليه الأنظمة التقليدية بتفشل",
 idea:"المدينة الذكية بتطلّع داتا أكبر من قدرة سيرفر واحد. السيرفر الواحد عنده 5 مشاكل، والحل معمارية موزعة على cluster من أجهزة عادية: Hadoop.",
 body:`<p>سؤال المحاضرة: <span class="en">How Do We Store and Process Massive Datasets?</span></p>
 <h3>Smart City Data Explosion</h3>
 <p>المصادر: Traffic Cameras (video streams، high volume)، IoT Sensors، GPS Vehicles، Smart Parking، Mobile Applications، Weather Stations، Social Media، Municipal Systems. والنتيجة: <strong>Thousands</strong> of devices and sensors · <strong>Millions</strong> of events per day · <strong>Multiple</strong> data types and formats · <strong>Real-Time</strong> and historical data. \"A smarter city generates data every second.\"</p>
 <h3>Why Traditional Systems Fail</h3>
 <table><tr><th>Traditional System (Single Server Architecture)</th><th>Hadoop Distributed Architecture (Cluster of Commodity Machines)</th></tr>
 <tr><td><ul><li><span class="en">Storage Limitations</span>: مش قادر يشيل أحجام ضخمة</li><li><span class="en">Processing Bottlenecks</span>: تحليل بطيء ووقت تنفيذ أطول</li><li><span class="en">Expensive Scaling</span>: محتاج hardware أكبر وأغلى</li><li><span class="en">Single Point of Failure</span>: خطر توقف عالي</li><li><span class="en">Difficult Recovery</span>: الاسترجاع معقد وبياخد وقت</li></ul><strong>Not Suitable for Big Data</strong>: Limited Scalability | Higher Cost | Higher Risk</td>
 <td><ul><li>Distributed Storage (HDFS)</li><li>Parallel Processing (MapReduce)</li><li>Resource Management (YARN)</li><li>Fault Tolerance</li><li>Horizontal Scalability</li><li>Cost Effective</li></ul><strong>Built for Big Data</strong>: Scalable | Reliable | Cost-Effective | High Performance</td></tr></table>
 <h3>Learning Objectives</h3>
 <p>1. Distributed Computing · 2. Cluster Computing · 3. Hadoop Ecosystem · 4. Big Data Storage · 5. Scalability · 6. Engineering Analysis (تقييم الـ trade-offs واختيار المكون الصح).</p>`,
 example:"لو مطعم عنده طباخ واحد بس (single server): لو الطلبات زادت مش هيلحق، لو تعب المطعم يقفل، ولو عايز تزود سرعته محتاج \"سوبر طباخ\" مرتبه أضعاف. Hadoop زي إنك تجيب 20 طباخ عاديين وكل واحد يعمل جزء.",
 mistake:"الخلط بين Storage Limitations و Processing Bottlenecks. الأولى عن المساحة (مش قادر يخزن)، والتانية عن السرعة (قادر يخزن بس التحليل بطيء). Hadoop بيحل الأولى بـ HDFS والتانية بـ MapReduce.",
 linkback:"المشاكل دي هي نفس الحيطان الأربعة في Lecture 00 (I/O و Scale-Up و SPOF)، ونفس مشاكل Big Data التلاتة في Lecture −1.",
 q:{text:"أنهي واحدة من دول من مشاكل الـ Traditional System (single server) في السلايد؟",opts:["Horizontal Scalability","Single Point of Failure","Fault Tolerance","Parallel Processing"],correct:1,why:"Traditional: Storage Limitations · Processing Bottlenecks · Expensive Scaling · Single Point of Failure · Difficult Recovery. الباقي مميزات Hadoop."}},

{id:"p2",title:"Distributed Computing و Cluster Computing",
 idea:"Distributed computing: بدل ما 100% من الشغل على جهاز واحد، الشغل بيتوزع على nodes كتير بتشتغل كأنها نظام واحد. والـ cluster هو مجموعة الأجهزة المتوصلة دي.",
 body:`<h3>Distributed Computing: Multiple Computers Working as One System</h3>
 <table><tr><th>Traditional Computing (Single Machine)</th><th>Distributed Computing (Cluster)</th></tr>
 <tr><td>Limited Capacity, High Risk · <strong>100% Workload on One Machine</strong> · Overloaded · Limited Storage · Processing Bottleneck · Single Point of Failure · Difficult to Scale · High Hardware Cost</td>
 <td>Scalable, Reliable, Cost-Effective · <strong>Workload Distributed Across Multiple Nodes</strong> (Many Computers Working as One System) · Parallel Execution · Shared Storage · Fault Tolerance · Horizontal Scaling · High Availability · Cost Efficient</td></tr></table>
 <p>المميزات: Scalable Architecture · Fault Tolerant · Cost Effective · Parallel Processing · Shared Resources · Supports Large-Scale Applications.</p>
 <h3>Cluster Computing</h3>
 <div class="box idea"><span class="en">A cluster is a group of interconnected computers that work together as a single system to provide higher computing power, storage capacity, and reliability.</span></div>
 <p><strong>Key Characteristics</strong>: Multiple connected nodes · Shared resources (storage, compute, network) · Cooperative processing · Scalable expansion · Uses commodity hardware · <strong>Centralized management</strong>.</p>
 <p>الرسمة: Clients/Applications ← <strong>Master Node</strong> (Manages the cluster، Coordinates resources، Schedules workloads) ← <strong>Worker Nodes</strong> (Compute &amp; Storage: Store data، Execute tasks، Work together، Scale horizontally).</p>
 <p><strong>Why Use Clusters?</strong> Higher Performance · Improved Reliability · Cost Effective · Flexible Scalability · Supports Big Data Applications.</p>`,
 example:"مشروع تخرج: بدل ما طالب واحد يعمل البحث كله (single machine)، الفريق بيتقسم: حد يجمع الداتا، حد يكتب الكود، حد يعمل التقرير (worker nodes)، وقائد الفريق بينسق ويوزع (master node). لو حد غاب، القائد بيدي شغله لحد تاني.",
 mistake:"افتكار إن الـ cluster مفيهوش إدارة مركزية عشان موزع. السلايد بيقول Centralized management: فيه Master Node بيدير ويوزع، والـ Worker Nodes بتنفذ.",
 linkback:"ده نفس Shared-Nothing من Lecture 00: كل worker node ليه compute و storage خاص بيه.",
 q:{text:"في رسمة Cluster Computing، مين اللي بيعمل Schedules workloads؟",opts:["Worker Nodes","Master Node","Clients","Commodity hardware"],correct:1,why:"Master Node: Manages the cluster، Coordinates resources، Schedules workloads. الـ Worker Nodes بتخزن وتنفذ."}},

{id:"p3",title:"Hadoop: التعريف والتطور وفلسفة التصميم",
 idea:"Hadoop هو open-source framework بيخزن ويعالج datasets ضخمة على clusters من أجهزة عادية. مش database ومش هو الـ Big Data نفسها، هو ecosystem.",
 body:`<div class="box idea"><span class="en">Hadoop is an open-source framework designed to store and process very large datasets using clusters of computers.</span></div>
 <ul><li><span class="en">Open-Source Framework</span>: built by a global community.</li><li><span class="en">Distributed Storage</span>: stores massive data.</li><li><span class="en">Distributed Processing</span>: processes data in parallel.</li><li><span class="en">Commodity Hardware</span>: works on cost-effective machines.</li><li><span class="en">Fault-Tolerant Design</span>: handles hardware failures.</li><li><span class="en">Horizontally Scalable</span>: grows by adding more nodes.</li></ul>
 <p><strong>Why Does Hadoop Exist?</strong> الأنظمة التقليدية مش قادرة على الأحجام الضخمة · محتاجين distributed storage and processing · تحليل أنواع داتا مختلفة · دعم الـ ecosystems الرقمية (smart cities، IoT، social media).</p>
 <p><strong>Key Takeaways</strong>: <strong>Hadoop is not a database</strong> · <strong>Hadoop is not Big Data itself</strong> · <strong>Hadoop is an ecosystem</strong> · Built for scale, reliability, and cost efficiency · Foundation for modern data engineering.</p>
 <h3>Evolution Toward Hadoop</h3>
 <p>Traditional Systems (1990s – early 2000s: single servers، structured، limited scale) ← Web &amp; Internet Growth (early 2000s) ← Mobile &amp; Social Media (2010s: unstructured data) ← IoT &amp; Smart Devices (2010s – today: real-time) ← Big Data Challenge (TB → PB، high velocity، high variety) ← <strong>Hadoop Emergence</strong> (distributed storage، distributed processing، open-source ecosystem).</p>
 <h3>Hadoop Design Philosophy</h3>
 <table><tr><th>المبدأ</th><th>معناه</th></tr>
 <tr><td class="en">Scale Out, Not Up</td><td>Add more nodes, not bigger servers</td></tr>
 <tr><td class="en">Expect Hardware Failures</td><td>Built-in fault tolerance. Design for reliability, not perfect hardware</td></tr>
 <tr><td class="en">Move Compute Close to Data</td><td>Reduce network data movement. يحسّن الأداء والكفاءة</td></tr>
 <tr><td class="en">Cost-Effective Infrastructure</td><td>Uses commodity hardware. قدرة كبيرة بتكلفة أقل</td></tr>
 <tr><td class="en">Parallel Processing</td><td>Process data in parallel. يقسم ويعالج مهام كبيرة بكفاءة</td></tr>
 <tr><td class="en">Open Ecosystem</td><td>Community-driven innovation. أدوات واستخدامات كتير</td></tr></table>`,
 example:"\"Move Compute Close to Data\": لو عندك 1 PB داتا على 1000 جهاز، نقل الداتا لجهاز واحد يحللها هياخد أيام على الشبكة. بدل كده بتبعت الكود (كام KB) لكل جهاز يحلل الجزء اللي عنده.",
 mistake:"\"Expect Hardware Failures\" مش معناها إن Hadoop بيستخدم أجهزة بايظة. معناها إنه مصمم على افتراض إن مع آلاف الأجهزة، أكيد فيه حاجة هتبوظ، فالنظام لازم يكمل شغال عادي (fault tolerance) بدل ما يعتمد على hardware مثالي.",
 linkback:"Hadoop is not a database ولا Big Data نفس جمل Lecture −1. و Scale Out, Not Up هو رد Lecture 00 على مشكلة Cost ∝ N^1.8.",
 q:{text:"أنهي واحدة من دول من مبادئ Hadoop Design Philosophy؟",opts:["Scale Up, Not Out","Move Data to Compute","Move Compute Close to Data","Avoid Hardware Failures with expensive servers"],correct:2,why:"المبادئ: Scale Out Not Up · Expect Hardware Failures · Move Compute Close to Data · Cost-Effective · Parallel Processing · Open Ecosystem."}},

{id:"p4",title:"الـ Ecosystem والمعمارية الأساسية (3 طبقات)",
 idea:"قلب Hadoop 3 مكونات في 3 طبقات: HDFS (التخزين)، MapReduce (المعالجة)، و YARN (إدارة الموارد). وحواليهم أدوات للـ ingestion والتحليل والتنسيق.",
 body:`<h3>Hadoop Ecosystem Overview</h3>
 <table><tr><th>المجموعة</th><th>الأدوات</th></tr>
 <tr><td><strong>Core Hadoop Platform</strong></td><td><span class="en">HDFS</span> (distributed storage) · <span class="en">YARN</span> (resource management) · <span class="en">MapReduce</span> (distributed processing)</td></tr>
 <tr><td>Data Ingestion</td><td><span class="en">Flume</span> (collects and moves streaming data) · <span class="en">Sqoop</span> (transfers data between RDBMS and Hadoop)</td></tr>
 <tr><td>Data Access &amp; Analytics</td><td><span class="en">Hive</span> (SQL-like queries and data warehousing) · <span class="en">Pig</span> (high-level data processing)</td></tr>
 <tr><td>Data Storage</td><td><span class="en">HBase</span> (scalable NoSQL database)</td></tr>
 <tr><td>Advanced Processing</td><td><span class="en">Spark</span> (high-performance analytics and machine learning)</td></tr>
 <tr><td>Coordination &amp; Workflow</td><td><span class="en">ZooKeeper</span> (coordination service for distributed systems) · <span class="en">Oozie</span> (workflow scheduling and automation)</td></tr></table>
 <h3>Hadoop Core Architecture: Three Layers, One Powerful Platform</h3>
 <table><tr><th>الطبقة</th><th>المكون</th></tr>
 <tr><td>Application Layer (Access &amp; Analytics)</td><td>Hive (SQL-like queries) · Pig (data processing) · Spark (advanced analytics)</td></tr>
 <tr><td><strong>Resource Management Layer</strong></td><td><strong>YARN</strong>: resource management and job scheduling</td></tr>
 <tr><td><strong>Processing Layer</strong></td><td><strong>MapReduce</strong>: distributed processing</td></tr>
 <tr><td><strong>Storage Layer</strong></td><td><strong>HDFS</strong>: distributed storage for massive datasets</td></tr>
 <tr><td>Hadoop Cluster</td><td>Commodity Hardware</td></tr></table>
 <p><strong>Key Points</strong>: Separation of concerns (Storage، Processing، Resource management) · Scalable architecture (grows by adding nodes) · Fault tolerant design · Supports multiple users and applications · Foundation for ecosystem (other tools build on top). <strong>A unified platform to manage Big Data at scale.</strong></p>`,
 example:"فكر في Hadoop زي مول: HDFS هو المخازن تحت الأرض، MapReduce هو العمال اللي بيجهزوا البضاعة، YARN هو مدير المول اللي بيوزع العمال والمساحات على المحلات، و Hive و Pig و Spark هم المحلات اللي الزباين بيتعاملوا معاها.",
 mistake:"افتكار إن Spark و Hive جزء من الـ Core. الـ Core 3 بس: HDFS و YARN و MapReduce. الباقي (Hive، Pig، Spark، HBase، Flume، Sqoop، Oozie، ZooKeeper) أدوات Ecosystem مبنية فوق الـ Core.",
 linkback:"Lecture −1 قالت HDFS و MapReduce هما المكونين الأساسيين. Lecture 04 بتضيف التالت: YARN لإدارة الموارد.",
 q:{text:"في Hadoop Core Architecture، YARN في أنهي طبقة؟",opts:["Storage Layer","Processing Layer","Resource Management Layer","Application Layer"],correct:2,why:"Storage = HDFS · Processing = MapReduce · Resource Management = YARN · Application = Hive, Pig, Spark."}},

{id:"p5",title:"HDFS: Hadoop Distributed File System",
 idea:"HDFS بيقسم الملفات لـ blocks ويوزعها على DataNodes كتير. الـ NameNode بيحتفظ بالـ metadata (فين كل block)، والـ DataNodes بتخزن الـ blocks نفسها.",
 body:`<h3>Introduction to HDFS</h3>
 <ul><li><span class="en">Distributed file system</span>: stores data across multiple nodes.</li>
 <li><span class="en">Stores massive datasets</span>: supports TB–PB scale.</li>
 <li><span class="en">Multiple storage nodes</span>: data distributed in blocks.</li>
 <li><span class="en">Fault-tolerant design</span>: replicates data for reliability.</li>
 <li><span class="en">Horizontal scalability</span>: add nodes as data grows.</li>
 <li><span class="en">Hadoop storage foundation</span>: core component of ecosystem.</li></ul>
 <h3>HDFS Architecture (Simplified View)</h3>
 <table><tr><th>المكون</th><th>دوره</th></tr>
 <tr><td class="en">NameNode</td><td>Manages file system metadata: file names، block locations، permissions، system information</td></tr>
 <tr><td class="en">DataNode</td><td>Stores data blocks (فيه DataNodes كتير)</td></tr></table>
 <p>Massive Data Ingestion ← HDFS ← Distributed Storage. و\"Data is split into blocks and stored across multiple nodes.\"</p>
 <p><strong>HDFS Value for Smart Cities</strong>: Stores large volumes (videos، sensor data، logs) · Reliable and fault-tolerant (data replicated across nodes) · Scales with city growth (add more storage nodes) · Cost-effective (commodity hardware) · Supports long-term storage (historical data for analytics).</p>`,
 example:"HDFS زي فهرس مكتبة كبيرة: الـ NameNode هو الكتالوج اللي بيقولك كتاب \"X\" فصل 1 في رف 3 وفصل 2 في رف 7. الـ DataNodes هي الرفوف نفسها اللي عليها الصفحات. ولو رف وقع، فيه نسخة من نفس الفصل على رف تاني (replication).",
 mistake:"افتكار إن الـ NameNode بيخزن الداتا. الـ NameNode بيخزن الـ metadata بس (أسماء الملفات وأماكن الـ blocks والصلاحيات). الداتا الفعلية على الـ DataNodes.",
 linkback:"Lecture −1 قالت HDFS بيقسم ملف 512 MB لـ 4 blocks كل واحد 128 MB، و Lab 04 في Lecture 00 بيحاكي block size و replication factor 3x.",
 q:{text:"في HDFS، مين بيحتفظ بـ block locations و permissions؟",opts:["DataNode","NameNode","YARN","MapReduce"],correct:1,why:"NameNode: manages file system metadata (file names، block locations، permissions). DataNode: stores data blocks."}},

{id:"p6",title:"MapReduce و YARN",
 idea:"MapReduce بيقسم الشغل الكبير لمهام صغيرة بتتنفذ بالتوازي: Map ← Shuffle & Sort ← Reduce. و YARN هو اللي بيوزع الموارد (CPU، رامات) على كل التطبيقات اللي شغالة على الـ cluster.",
 body:`<h3>Introduction to MapReduce</h3>
 <div class="box idea"><span class="en">MapReduce is a distributed processing framework that processes large datasets by dividing work into smaller tasks executed in parallel across a cluster.</span></div>
 <p><strong>Key Characteristics</strong>: Parallel processing · Distributed computation · <strong>Batch processing model</strong> · Works with HDFS · Handles large datasets · Scalable and fault tolerant.</p>
 <p><strong>How MapReduce Works</strong>: Input Data (in HDFS، data splits) ← <span class="en">Map Phase</span> (process in parallel) ← Intermediate Key-Value Pairs ← <span class="en">Shuffle &amp; Sort</span> (group same keys together) ← <span class="en">Reduce Phase</span> (combine results) ← Output Results (in HDFS).</p>
 <p><strong>Smart City Traffic Analysis</strong>: Traffic data (input) ← <strong>Map</strong>: process traffic records ← <strong>Shuffle</strong>: group by location ← <strong>Reduce</strong>: calculate totals ← Traffic insights (output).</p>
 <h3>YARN: Yet Another Resource Negotiator</h3>
 <p>Cluster Resource Management Layer:</p>
 <ul><li><span class="en">ResourceManager</span>: <strong>Global</strong> Resource Management: Resource Allocation، Job Scheduling، Cluster Monitoring، Fault Tolerance، Multi-User Support.</li>
 <li><span class="en">NodeManager</span> (واحد على كل node): Manages Node Resources (CPU، Memory، Disk، Network).</li></ul>
 <p><strong>Multiple Users and Applications</strong>: Data Analysts (Hive queries) · Data Engineers (MapReduce jobs) · Data Scientists (Spark applications) · City Applications (real-time analytics) · Scheduled Jobs (Oozie workflows).</p>
 <p><strong>Applications Running on YARN</strong>: MapReduce (batch) · Spark (advanced analytics) · Hive (SQL analytics) · Pig (data processing) · other custom workloads.</p>
 <p>المميزات: Improved Resource Utilization · Supports Multiple Users · Scalable Cluster Management · Reliable Workload Execution.</p>`,
 example:"عدّ العربيات اللي عدّت على كل تقاطع في يوم: Map: كل node تقرا سجلاتها وتطلّع (تقاطع_5، 1) لكل عربية. Shuffle: كل سجلات تقاطع_5 تتجمع مع بعض. Reduce: تجمع الـ 1s فيطلع (تقاطع_5، 12,430).",
 mistake:"افتكار إن YARN بيعالج الداتا. YARN مش بيعالج حاجة، هو \"مدير الموارد\": بيقرر كل تطبيق (MapReduce، Spark، Hive) ياخد كام CPU وكام رامات وعلى أنهي node. والـ ResourceManager واحد global، أما الـ NodeManager واحد على كل node.",
 linkback:"مثال عدّ الكلمات (XBB، CBA، XAC) في Lecture −1 هو نفس Map ← Shuffle ← Reduce. والـ Shuffle & Sort كان \"Combine / Partition\" هناك.",
 q:{text:"في MapReduce، أنهي مرحلة بتعمل \"group same keys together\"؟",opts:["Map Phase","Shuffle & Sort","Reduce Phase","Input Split"],correct:1,why:"Map (process in parallel) ← Shuffle & Sort (group same keys together) ← Reduce (combine results)."}},

{id:"p7",title:"Hive و Pig: الوصول للداتا من غير Java",
 idea:"Hive بيخليك تكتب SQL (HiveQL) على داتا Hadoop، ومناسب للمحللين. Pig بيخليك تكتب scripts بلغة Pig Latin لتحويل الداتا، وبيركز على \"إيه\" مش \"إزاي\".",
 body:`<h3>Hive Overview: SQL-Like Access to Big Data</h3>
 <p><strong>HIVE: Data Warehousing on Hadoop</strong> · SQL-Like Interface:</p>
 <ul><li>Simplifies data analysis</li><li>Works with Hadoop data</li><li>Analyst-friendly interface</li><li>Supports reporting and BI</li><li>Handles large datasets</li><li>Integrates with ecosystem</li></ul>
 <p>Analysts &amp; Decision Makers بيستخدموا SQL-like queries المعروفة عشان يحللوا داتا ضخمة. والتكامل: <span class="en">HiveQL (SQL-like)</span> ← Hive ← HDFS (storage) + MapReduce / Spark (processing) + <span class="en">Metastore</span> (metadata).</p>
 <pre><code>SELECT road, AVG(vehicle_count)
FROM traffic_data
WHERE date = '2024-11-01'
GROUP BY road;</code></pre>
 <p>النتيجة: King Fahd Rd 1250 · Corniche Rd 980 · Airport Rd 760 · City Center 1430. Use Cases: Traffic Analysis، Parking Utilization، Weather Trends، Citizen Services، Infrastructure Planning.</p>
 <h3>Pig Overview: High-Level Data Processing Platform</h3>
 <p><span class="en">Apache Pig is a high-level data processing platform for Hadoop that simplifies the development of large-scale data workflows using a scripting language called Pig Latin.</span></p>
 <p><strong>Why Use Pig?</strong> Simplifies complex MapReduce tasks · Higher-level abstraction · Faster development · Focus on data logic not infrastructure · Works with Hadoop ecosystem tools.</p>
 <p><strong>Workflow</strong>: Raw Data (HDFS: logs، sensor data) ← Pig Latin Scripts (.pig: load، filter، transform، join، aggregate) ← Execute on Hadoop (runs on MapReduce or other engines) ← Processed Data (HDFS).</p>
 <pre><code>data    = LOAD 'traffic_logs.csv' USING PigStorage(',');
busy    = FILTER data BY speed &lt; 30;
grouped = GROUP busy BY road;
result  = FOREACH grouped GENERATE group, COUNT(busy);
STORE result INTO 'traffic_summary';</code></pre>
 <p>\"<strong>Focus on What to Process, Not How to Process It</strong>\". Key Benefits: Simplified data processing · Reduced development time · Handles large datasets · Increases productivity · Complements Hadoop ecosystem.</p>`,
 example:"لو مديرك بيعرف SQL وعايز يعرف متوسط الزحمة على كل طريق، Hive. لو انت data engineer عايز تعمل سلسلة خطوات تنضيف (حمّل، فلتر، جمّع، احفظ) من غير ما تكتب Java، Pig.",
 mistake:"الخلط بين Hive و HBase عشان الاسمين قريبين. Hive = SQL للتحليل (batch، data warehousing). HBase = قاعدة بيانات NoSQL للقراءة والكتابة السريعة real-time (الجزء الجاي).",
 linkback:"Lecture −1 قالت Hive لمحللين بيعرفوا SQL كويس ولغته HiveQL، و Pig لغته Pig Latin، والاتنين بيتحولوا لـ MapReduce jobs.",
 q:{text:"\"Focus on What to Process, Not How to Process It\" شعار:",opts:["Hive","Pig","HBase","YARN"],correct:1,why:"ده من سلايد Pig Overview: Pig Latin بيخليك تركز على منطق الداتا مش البنية التحتية."}},

{id:"p8",title:"HBase و Sqoop و Flume",
 idea:"HBase: قاعدة NoSQL column-oriented فوق HDFS للوصول السريع real-time. Sqoop: نقل الداتا بين RDBMS و Hadoop. Flume: جمع ونقل الـ streaming والـ logs لـ Hadoop.",
 body:`<h3>HBase: A Scalable NoSQL Database</h3>
 <p><span class="en">Apache HBase is a distributed, scalable, column-oriented NoSQL database built on top of HDFS, designed to store large volumes of structured and semi-structured data and provide fast access to it.</span></p>
 <p><strong>Key Characteristics</strong>: Column-oriented storage · Fast random read/write · Distributed architecture · Scales to massive datasets · Flexible schema · Integrated with Hadoop.</p>
 <p><strong>Why Use HBase?</strong> Fast access to large datasets · Handles high read/write loads · Scalable and distributed · Supports real-time applications · Integrates with Hadoop ecosystem · Suitable for time-series and sensor data. مثال: تخزين داتا الحساسات real-time، ومعرفة حالة المرور الحالية، و location-based queries.</p>
 <h3>Sqoop: Connecting Relational Databases with Hadoop</h3>
 <p><span class="en">Apache Sqoop is a tool designed to transfer data between relational databases and the Hadoop ecosystem.</span> بيمكّن import و export كفء للـ structured data.</p>
 <p>Relational Databases (Operational DB زي finance و ERP، Customer DB زي CRM، Municipal DB) ← <strong>Import</strong> (to Hadoop) ← Sqoop ← HDFS / Hive / MapReduce / Spark. و <strong>Export</strong> (from Hadoop) بيرجّع النتايج للـ RDBMS.</p>
 <p><strong>Key Characteristics</strong>: Transfers data between RDBMS and Hadoop · Supports import and export · Works with structured data · High-performance data transfer · Connects legacy systems · Scalable and reliable.</p>
 <h3>Flume: Reliable and Scalable Data Ingestion</h3>
 <p><span class="en">Apache Flume is a distributed, reliable, and scalable service for collecting and transporting large volumes of event data such as log data, sensor data, and streaming data into Hadoop.</span></p>
 <p><strong>Flume Architecture</strong>: <span class="en">Source</span> (collects data from sources) ← <span class="en">Channel</span> (buffers data، reliable queue) ← <span class="en">Sink</span> (delivers data to Hadoop: HDFS، HBase، etc.). المصادر: Log files، IoT sensors، web servers، smart devices، mobile apps، social media، application logs، system events.</p>
 <p><strong>Key Characteristics</strong>: Distributed and reliable · Handles high-volume data · Real-time and batch ingestion · Flexible and extensible · Supports multiple sources · Fault-tolerant delivery.</p>
 <h3>صنّف: أنهي أداة؟</h3>
 <div class="drill" data-drill="ingest"></div>`,
 example:"المدينة عايزة تحلل سجلات تراخيص العربيات اللي في Oracle (Sqoop: import لـ Hadoop)، مع logs الكاميرات اللي بتتولد كل ثانية (Flume: Source ← Channel ← Sink في HDFS)، وتطبيق الموبايل محتاج يعرف حالة شارع معين حالاً (HBase: fast random read).",
 mistake:"الخلط بين Sqoop و Flume لأن الاتنين ingestion. Sqoop للداتا الـ structured من قواعد البيانات العلائقية (RDBMS ↔ Hadoop، في الاتجاهين). Flume للـ event data المستمرة (logs، sensors، streaming).",
 linkback:"Sqoop هو تطبيق عملي لـ Database Extraction، و Flume لـ Streaming Acquisition من Lecture 03. و HBase هو الـ wide-column NoSQL اللي اتذكر في Variety في Lecture 2.",
 q:{text:"في Flume Architecture، الـ Channel دوره إيه؟",opts:["بيجمع الداتا من المصادر","Buffers data (reliable queue)","بيسلّم الداتا لـ HDFS","بيعمل SQL queries"],correct:1,why:"Source: collects · Channel: buffers data (reliable queue) · Sink: delivers to Hadoop."}},

{id:"p9",title:"Oozie و ZooKeeper و Spark",
 idea:"Oozie بيجدول وينسق سلسلة jobs (workflow). ZooKeeper بينسق الأنظمة الموزعة (configuration، leader election، synchronization). و Spark محرك سريع in-memory للتحليل والـ ML والـ streaming.",
 body:`<h3>Oozie: Workflow Scheduler for the Hadoop Ecosystem</h3>
 <p><span class="en">Workflow Scheduler and Coordinator</span>: automates and manages Hadoop workflows.</p>
 <p><strong>Why Do We Need Oozie?</strong> Coordinate multiple jobs · Schedule and automate (run jobs at specific times) · Handle dependencies (ensure correct execution order) · Improve reliability · Operational efficiency.</p>
 <p><strong>Key Capabilities</strong>: Workflow Scheduling · Job Dependencies · Process Orchestration · Supports Hadoop Jobs · Time and Event Triggers · Reliable Execution.</p>
 <p><strong>Oozie Workflow Example (Daily Traffic Analytics)</strong>:</p>
 <table><tr><th>الوقت</th><th>الخطوة</th><th>الأداة</th></tr>
 <tr><td>00:00</td><td>Ingest Data</td><td>Flume</td></tr>
 <tr><td>01:00</td><td>Clean &amp; Transform</td><td>Pig</td></tr>
 <tr><td>02:00</td><td>Traffic Analysis</td><td>Spark</td></tr>
 <tr><td>03:00</td><td>Generate Reports</td><td>Hive</td></tr>
 <tr><td>04:00</td><td>Publish Results</td><td>Dashboard</td></tr></table>
 <h3>ZooKeeper: Distributed Coordination</h3>
 <p><span class="en">Apache ZooKeeper is a distributed coordination service that helps large-scale systems maintain configuration information, synchronize components, and provide reliable coordination.</span></p>
 <p><strong>Key Features</strong>: Distributed coordination · Configuration management · Synchronization services · High availability · Reliable and consistent · Used by multiple Hadoop tools.</p>
 <p>ZooKeeper بينسق لـ: HDFS (metadata management)، YARN (resource coordination)، HBase (service discovery)، Hive (metastore coordination)، Oozie (workflow coordination). ووظايفه: <span class="en">Leader Election</span> (helps servers elect a leader) · <span class="en">Service Coordination</span> (keeps distributed components in sync) · <span class="en">Configuration Management</span> (stores and manages configuration data). \"Behind Every Reliable System There is Coordination.\"</p>
 <h3>Spark in Hadoop Ecosystem</h3>
 <p><span class="en">Apache Spark is a distributed processing engine designed for fast and scalable analytics, machine learning, and data engineering. It can run alongside Hadoop and work with its storage and resource management layers.</span></p>
 <p><strong>Key Features</strong>: <strong>In-memory processing</strong> · High performance · Supports multiple workloads · Integrated with Hadoop · APIs for data engineering, analytics, and AI.</p>
 <p>Spark within Hadoop: Data Engineering (ETL) · Analytics (interactive) · Machine Learning (predictive models) · Streaming (real-time). وبيشتغل فوق Hadoop Integration Layer: HDFS (storage) و YARN (resource management) و Hive (SQL analytics).</p>
 <p><strong>Why Use Spark with Hadoop?</strong> <strong>Faster processing than MapReduce</strong> · Works with HDFS and YARN · Supports diverse workloads · Complements Hadoop ecosystem · Widely adopted · Enables advanced analytics and AI.</p>`,
 example:"Oozie زي منبه بيشغّل خطوات الطبخ بالترتيب: الساعة 12 حط الأكل يتسيّح، الساعة 1 قطّع، الساعة 2 اطبخ. لو الخطوة 1 فشلت، مش هيبدأ الخطوة 2 (handle dependencies). ZooKeeper زي مشرف الوردية اللي بيعرّف كل العمال مين الرئيس النهارده ولو غاب مين ياخد مكانه (leader election).",
 mistake:"الخلط بين Oozie و YARN لأن الاتنين فيهم \"scheduling\". YARN بيوزع موارد الـ cluster (CPU، رامات) على التطبيقات. Oozie بيرتب ترتيب تشغيل الـ jobs ومواعيدها والاعتماديات بينها (workflow).",
 linkback:"Spark هو نفسه key technology للـ Velocity في Lecture 2، والمحرك العملي الأساسي للكورس في Lecture 00.",
 q:{text:"\"Leader Election\" من وظايف:",opts:["Oozie","ZooKeeper","Flume","Sqoop"],correct:1,why:"ZooKeeper: Leader Election · Service Coordination · Configuration Management."}},

{id:"p10",title:"اختيار المكون الصح",
 idea:"Different Problems. Different Tools: كل احتياج ليه أداة. تخزين → HDFS، معالجة batch → MapReduce، موارد → YARN، SQL → Hive، تحويل → Pig، وصول سريع → HBase، RDBMS → Sqoop، streaming/logs → Flume، workflows → Oozie، تنسيق → ZooKeeper، تحليل متقدم و AI → Spark.",
 body:`<table><tr><th>Requirement / Use Case</th><th>Recommended Component</th></tr>
 <tr><td>Store large volumes of data (distributed storage)</td><td class="en">HDFS</td></tr>
 <tr><td>Process large datasets (batch computation)</td><td class="en">MapReduce</td></tr>
 <tr><td>Manage cluster resources (resource allocation)</td><td class="en">YARN</td></tr>
 <tr><td>Run SQL-like queries (data warehousing)</td><td class="en">Hive</td></tr>
 <tr><td>Data transformation (high-level processing)</td><td class="en">Pig</td></tr>
 <tr><td>Fast random access (NoSQL database)</td><td class="en">HBase</td></tr>
 <tr><td>Transfer data from/to RDBMS (database integration)</td><td class="en">Sqoop</td></tr>
 <tr><td>Collect streaming and log data (data ingestion)</td><td class="en">Flume</td></tr>
 <tr><td>Schedule and coordinate workflows (workflow management)</td><td class="en">Oozie</td></tr>
 <tr><td>Coordinate distributed services (coordination service)</td><td class="en">ZooKeeper</td></tr>
 <tr><td>Advanced analytics and AI (fast processing)</td><td class="en">Spark</td></tr></table>
 <h3>A Simple Selection Guide</h3>
 <p>What is your main goal? ← Store data? <strong>Yes</strong> → HDFS · <strong>No</strong> ← Process data at scale? Yes → MapReduce (or Spark) · No ← Need SQL access? Yes → Hive · No ← Ingest, integrate or manage workflows? Yes → Flume / Sqoop / Oozie / Others. \"Use the right tool for the right problem!\"</p>
 <p><strong>Smart City Examples</strong>: Traffic Camera Videos → HDFS · Traffic Analytics → MapReduce / Spark · Urban Reports → Hive · Sensor Data Ingestion → Flume · Municipal Databases → Sqoop.</p>
 <h3>اختار المكون</h3>
 <div class="drill" data-drill="pick"></div>`,
 example:"سؤال امتحان نموذجي: \"شركة عايزة تنقل جدول العملاء من MySQL لـ Hadoop وتحلله بـ SQL، وتشغّل التحليل ده كل يوم الساعة 3\". الإجابة: Sqoop (النقل) + Hive (SQL) + Oozie (الجدولة اليومية).",
 mistake:"اختيار Spark لكل حاجة عشان \"أسرع\". Spark للمعالجة والتحليل، بس مش بيخزن (ده HDFS)، ومش بينقل من RDBMS (ده Sqoop)، ومش بيجدول workflows (ده Oozie). كل أداة ليها دور.",
 linkback:"الجدول ده هو ملخص كل الأدوات اللي اتشرحت في الأجزاء 4 لـ 9.",
 q:{text:"\"Fast random access (NoSQL database)\" المكون الموصى بيه:",opts:["HDFS","Hive","HBase","Pig"],correct:2,why:"Fast random access (NoSQL database) → HBase."}},

{id:"p11",title:"معمارية الـ Cluster وتدفق الداتا وتفاعل المكونات",
 idea:"الطبقات من تحت لفوق: Cluster Nodes ← HDFS ← MapReduce ← YARN ← Hive/Pig/Spark ← Users. والداتا بتمشي: Ingestion (Flume/Sqoop) ← Storage (HDFS) ← Processing (MapReduce/Spark) ← Access (Hive/HBase) ← Decision Support.",
 body:`<h3>Hadoop Cluster Architecture (Layered View)</h3>
 <table><tr><th>الطبقة</th><th>المحتوى</th></tr>
 <tr><td>Users &amp; Applications</td><td>Analyst Tools · Business Intelligence · Data Science Tools · Custom Applications · Mobile Apps</td></tr>
 <tr><td>Data Access &amp; Processing Layer</td><td>Hive (SQL-like queries) · Pig (data processing) · Spark (advanced analytics) · Other Tools</td></tr>
 <tr><td>YARN: Resource Management Layer</td><td>Resource Allocation · Scheduling · Multi-User Support · Cluster Monitoring</td></tr>
 <tr><td>MapReduce: Distributed Processing Layer</td><td>Parallel Execution · Large-Scale Computation · Batch Processing · Works with HDFS</td></tr>
 <tr><td>HDFS: Distributed Storage Layer</td><td>Distributed File System · Stores Massive Datasets · Fault Tolerant · Horizontal Scalability</td></tr>
 <tr><td>Cluster Nodes (Commodity Hardware)</td><td>Scalable infrastructure · multiple machines · data stored in blocks · computing resources</td></tr></table>
 <p>Key Architectural Benefits: Scalability (add more nodes) · Reliability (fault tolerant design) · Cost-Effective (commodity hardware) · Flexibility (multiple tools) · Ecosystem Integration.</p>
 <h3>Hadoop Data Flow Architecture</h3>
 <p>Smart City Data Sources ← <strong>Data Ingestion</strong> (Flume: logs، sensors، events · Sqoop: relational databases) ← <strong>Distributed Storage</strong> (HDFS: scalable، fault-tolerant) ← <strong>Data Processing</strong> (MapReduce: batch · Spark: analytics and ML) ← <strong>Data Access &amp; Analytics</strong> (Hive: SQL-like queries · HBase: fast data access for operational applications) ← <strong>Decision Support &amp; Applications</strong> (Dashboards، Reports، AI Models، Smarter City Services).</p>
 <p>بالمختصر: Data Collection ← Data Ingestion ← Storage ← Processing ← Analytics ← Decisions.</p>
 <h3>Component Interaction Model</h3>
 <p>Flume (streaming ingestion) و Sqoop (database integration) بيدخّلوا الداتا ← فوق YARN (resource management) بيشتغل Hive و Pig و Spark ← وتحت YARN: HDFS (distributed storage) و MapReduce (batch processing) و HBase (NoSQL database) ← و<strong>Supporting Services</strong>: Oozie (workflow scheduling) و ZooKeeper (distributed coordination) بيخدموا الكل.</p>`,
 example:"رحلة صورة من كاميرا مرور: Flume بيلقط الـ event ← بيتخزن في HDFS ← Spark بيعدّ العربيات بالليل ← النتيجة في Hive عشان التقارير، وفي HBase عشان التطبيق يعرض حالة الشارع حالاً ← Dashboard عند غرفة التحكم. و Oozie هو اللي شغّل الخطوات بالترتيب، و ZooKeeper مخلي كل ده متزامن.",
 mistake:"الخلط في ترتيب الطبقات. من تحت لفوق: Hardware ← HDFS ← MapReduce ← YARN ← Hive/Pig/Spark. لاحظ إن في الرسمة دي MapReduce تحت YARN (YARN بيدير الموارد للـ MapReduce وغيره).",
 linkback:"ده نفس Data Pipeline في Lecture 03 (Sources ← Ingest ← Transform ← Store ← Analyze ← Value)، بس بأسماء أدوات Hadoop.",
 q:{text:"في Hadoop Data Flow Architecture، مين بيعمل Data Ingestion؟",opts:["Hive و HBase","Flume و Sqoop","MapReduce و Spark","HDFS"],correct:1,why:"Data Ingestion: Flume (logs، sensors، events) و Sqoop (relational databases)."}},

{id:"p12",title:"Traditional مقابل Hadoop، و Vertical مقابل Horizontal",
 idea:"التقليدي مركزي (سيرفر واحد، scale up، fault tolerance محدود). Hadoop موزع (cluster، scale out، built-in fault tolerance). والـ scale up بيوصل لحد في الأداء والتكلفة، والـ scale out بيكبر مع الداتا.",
 body:`<h3>Traditional Systems vs Hadoop</h3>
 <table><tr><th>Feature</th><th>Traditional Systems (Centralized)</th><th>Hadoop (Distributed)</th></tr>
 <tr><td>Architecture</td><td>Centralized (Single Server)</td><td>Distributed (Cluster)</td></tr>
 <tr><td>Scaling</td><td>Vertical (Scale Up)</td><td>Horizontal (Scale Out)</td></tr>
 <tr><td>Fault Tolerance</td><td>Limited</td><td>Built-in</td></tr>
 <tr><td>Storage Growth</td><td>Restricted</td><td>Highly Expandable</td></tr>
 <tr><td>Data Types</td><td>Structured</td><td>Structured, Semi-structured, Unstructured</td></tr>
 <tr><td>Processing</td><td>Transaction-Oriented</td><td>Large-scale Analytics</td></tr>
 <tr><td>Cost Model</td><td>Expensive (High-end hardware)</td><td>Cost-effective (Commodity hardware)</td></tr>
 <tr><td>Best For</td><td>Small to medium datasets</td><td>Large-scale datasets (TB–PB+)</td></tr></table>
 <p>التقليدي: <em>Struggles with Big Data Scale, Variety and Velocity</em>. Hadoop: <em>Designed for Big Data Challenges</em>.</p>
 <h3>Vertical vs Horizontal Scaling</h3>
 <table><tr><th></th><th>Vertical Scaling (Scale Up): Get a Bigger Server</th><th>Horizontal Scaling (Scale Out): Add More Servers</th></tr>
 <tr><td>Approach</td><td>Increase capacity of a single server</td><td>Increase capacity by adding more servers</td></tr>
 <tr><td>Method</td><td>Add more CPU, RAM, and storage</td><td>Add new nodes to the cluster</td></tr>
 <tr><td>Scalability</td><td>Limited (physical limits)</td><td>High (virtually unlimited)</td></tr>
 <tr><td>Cost</td><td>Expensive hardware</td><td>Cost-effective (commodity hardware)</td></tr>
 <tr><td>Management</td><td>Simpler</td><td>More complex (cluster management)</td></tr>
 <tr><td>Fault Tolerance</td><td>Single point of failure</td><td>Built-in redundancy</td></tr>
 <tr><td>Best For</td><td>Small to medium workloads</td><td>Large-scale data and analytics</td></tr>
 <tr><td>Example</td><td>Traditional databases, enterprise systems</td><td>Hadoop, distributed systems</td></tr></table>
 <p>Vertical: <em>Eventually reaches a performance and cost limit</em>. Horizontal: <em>Scales with your data and your needs</em>. \"A Smarter City Scales Out, Not Up.\"</p>`,
 example:"Vertical زي إنك تبيع عربيتك وتشتري أكبر كل ما العيلة تكبر: في الآخر مفيش عربية أكبر من الأتوبيس، وكل مرة بتدفع أكتر. Horizontal زي إنك تشتري عربية تانية عادية جنب الأولى: مفيش حد أقصى، ولو واحدة عطلت التانية شغالة.",
 mistake:"افتكار إن Horizontal scaling مالوش عيوب. الجدول بيقول Management: More complex (cluster management). وده سبب وجود أدوات زي YARN و ZooKeeper.",
 linkback:"Scale Up/Scale Out هو نفس جدول Lecture 00 (Cost ∝ N^1.8 والـ NUMA)، و Hadoop Design Philosophy: Scale Out, Not Up.",
 q:{text:"حسب جدول Vertical vs Horizontal، الـ Management في الـ Horizontal Scaling:",opts:["Simpler","More complex (cluster management)","Not needed","Single point of failure"],correct:1,why:"Vertical: Management Simpler · Horizontal: More complex (cluster management)."}},

{id:"p13",title:"RDBMS مقابل Hadoop، و Hadoop مقابل Spark",
 idea:"RDBMS للمعاملات (OLTP، ACID، structured، scale up). Hadoop للتحليل الضخم (OLAP، schema-on-read، scale out). و Spark مش بديل لـ Hadoop: Hadoop هو الأساس (تخزين و batch)، و Spark بيضيف تحليل سريع in-memory و AI.",
 body:`<h3>RDBMS vs Hadoop Ecosystem</h3>
 <table><tr><th></th><th>RDBMS (Transactional and Operational Data)</th><th>Hadoop Ecosystem (Large-Scale Storage and Analytics)</th></tr>
 <tr><td>Data Type</td><td>Structured data</td><td>Structured, semi-structured, unstructured</td></tr>
 <tr><td>Data Volume</td><td>GB – TB scale</td><td>TB – PB scale</td></tr>
 <tr><td>Query Language</td><td>SQL-centric</td><td>Multiple tools (Hive, Pig, Spark)</td></tr>
 <tr><td>Primary Use</td><td>Transactions (<strong>OLTP</strong>)</td><td>Large-scale analytics (<strong>OLAP</strong>)</td></tr>
 <tr><td>Scaling Strategy</td><td>Vertical scaling (scale up)</td><td>Horizontal scaling (scale out)</td></tr>
 <tr><td>Schema</td><td>Known and fixed schema</td><td>Flexible schema (schema-on-read)</td></tr>
 <tr><td>Strengths</td><td>ACID, data consistency, real-time transactions</td><td>Scalability, fault tolerance, cost-effective storage, data variety</td></tr>
 <tr><td>Typical Examples</td><td>Oracle, MySQL, SQL Server, PostgreSQL</td><td>HDFS, MapReduce, YARN, Hive, Pig, HBase, Sqoop, Flume, Oozie, Spark</td></tr></table>
 <p><strong>Complementary Technologies</strong>: Different Problems. Different Strengths. Greater Value Together. <strong>Right Technology for the Right Problem: Integrate, Don't Replace.</strong> (RDBMS: banking، student information، inventory، ERP · Hadoop: traffic video analytics، IoT sensor data، social media streams، smart city analytics.)</p>
 <h3>Hadoop vs Spark (Preview)</h3>
 <table><tr><th></th><th>Hadoop: The Foundation for Big Data</th><th>Spark: High-Performance Analytics</th></tr>
 <tr><td>Focus</td><td>Complete ecosystem</td><td>Distributed processing engine</td></tr>
 <tr><td>Core Components</td><td>HDFS, MapReduce, YARN (and ecosystem tools)</td><td>Spark Core, SQL, Streaming, MLlib, GraphX</td></tr>
 <tr><td>Primary Role</td><td>Storage and batch processing</td><td>Fast analytics and data processing</td></tr>
 <tr><td>Storage</td><td>HDFS (distributed storage)</td><td>Uses HDFS, cloud storage, etc.</td></tr>
 <tr><td>Processing Model</td><td>MapReduce (batch-oriented)</td><td>In-memory processing</td></tr>
 <tr><td>Workload Type</td><td>Batch processing</td><td>Batch, real-time, interactive, machine learning</td></tr>
 <tr><td>Scalability</td><td>High (horizontal scaling)</td><td>High (in-memory, distributed)</td></tr>
 <tr><td>Best For</td><td>Large-scale data storage and processing</td><td>Advanced analytics, AI, real-time applications</td></tr>
 <tr><td>Lecture Coverage</td><td>Lecture 04 (overview), Lectures 05–06 (in depth)</td><td>Lecture 07 (in depth)</td></tr></table>
 <p><strong>Better Together</strong>: Shared Storage (HDFS) · Resource Management (YARN) · Integrated Ecosystem · End-to-End Analytics. <strong>Key Takeaway: Hadoop provides the foundation. Spark extends the capabilities.</strong></p>`,
 example:"البنك: رصيدك وتحويلاتك في Oracle (RDBMS، OLTP، لازم ACID: مينفعش فلوس تتخصم ومتوصلش). بالليل الـ transactions بتتنقل بـ Sqoop لـ Hadoop، و Spark بيحلل أنماط الاحتيال على سنين من الداتا (OLAP). الاتنين مع بعض، مش واحد بدل التاني.",
 mistake:"افتكار إن Spark بيخزن الداتا أو إنه بيلغي Hadoop. السلايد: Spark Storage = Uses HDFS, cloud storage. يعني Spark محتاج مكان تخزين، وغالباً بيكون HDFS، وبيشتغل على YARN.",
 linkback:"ACID و real-time transactions هي الضريبة اللي شرحناها في Lecture 00 (ACID Concurrency Tax)، و schema-on-read من نفس المحاضرة.",
 q:{text:"حسب السلايد، Spark Processing Model:",opts:["MapReduce (batch-oriented)","In-memory processing","Transaction-oriented","Schema-on-write"],correct:1,why:"Hadoop: MapReduce (batch-oriented) · Spark: In-memory processing."}},

{id:"p14",title:"حسبة داتا الكاميرات: ليه Hadoop ضروري",
 idea:"5,000 كاميرا × 2 GB في الساعة = 10 TB في الساعة = 240 TB في اليوم = 7.2 PB في الشهر. ده أكبر من أي سيرفر واحد، فالحل معماري مش سيرفر أكبر.",
 body:`<h3>Traffic Data Volume Calculation (Cameras Only)</h3>
 <p><strong>Smart City Data Sources</strong>: 5,000 Traffic Cameras (<strong>2 GB/hour each</strong>) · 50,000 Road Sensors · GPS Vehicles · Weather Stations · Mobile Applications · Social Media.</p>
 <table><tr><th>الخطوة</th><th>الحساب</th><th>النتيجة</th></tr>
 <tr><td>Hourly Data Volume</td><td>5,000 cameras × 2 GB/hour = 10,000 GB/hour</td><td><strong>= 10 TB/hour</strong></td></tr>
 <tr><td>Daily Volume</td><td>10 TB × 24 hours</td><td><strong>= 240 TB/day</strong></td></tr>
 <tr><td>Monthly Volume (30 days)</td><td>240 TB × 30 days = 7,200 TB/month</td><td><strong>= 7.2 PB/month</strong></td></tr></table>
 <p><strong>Key Numbers (Cameras Only)</strong>: 10 TB per hour · 240 TB per day · 7.2 PB per month. وده من غير Additional Data Sources (50,000 sensors، GPS، weather، apps، social media). \"Massive Data. Real Impact. Smart City Systems Generate Petabytes of Data.\"</p>
 <h3>Why Hadoop Becomes Necessary</h3>
 <table><tr><th>Traditional Single-Server Approach (Not Practical)</th><th>Hadoop Distributed Cluster (Scalable, Fault-Tolerant, Cost-Effective)</th></tr>
 <tr><td>7.2 PB/month (camera data only) · Exceeds single-server capacity · Very high cost for larger hardware · Single point of failure · Processing is slow and limited → <strong>OVERLOADED</strong>. Vertical Scaling has Practical Limits: Bigger Servers Are Not the Solution.</td>
 <td>Horizontal Scaling (add more nodes) · Fault Tolerance (data replicated across nodes) · Cost-Effective (commodity hardware) · Parallel Processing (faster analytics) · Supports Future Growth. Distributed Storage and Processing Turns Big Data Challenges into Opportunities.</td></tr></table>
 <div class="box idea"><strong>Big Data Challenges Require Architectural Solutions, Not Just Bigger Servers.</strong></div>`,
 example:"قارن بحسبة Lecture 2: هناك 500 كاميرا × 2 GB <strong>في اليوم</strong> = 1 TB/يوم. هنا 5,000 كاميرا × 2 GB <strong>في الساعة</strong> = 240 TB/يوم. عشرة أضعاف الكاميرات × 24 ضعف المعدل = 240 ضعف الداتا.",
 mistake:"نسيان إن المعدل هنا في الساعة مش في اليوم. 2 GB/hour × 5,000 = 10 TB كل ساعة. لو ضربت في 30 على طول هتغلط؛ لازم ×24 الأول (240 TB/day) وبعدين ×30 (7.2 PB/month).",
 linkback:"نفس منطق حسبة Lecture 2 (Volume)، والنتيجة نفس الاستنتاج: single server مش كفاية، فمحتاج distributed storage زي HDFS.",
 q:{text:"5,000 كاميرا × 2 GB في الساعة. الحجم في اليوم:",opts:["10 TB","240 TB","7.2 PB","1 TB"],correct:1,why:"10 TB/hour × 24 = 240 TB/day. (و × 30 = 7.2 PB/month.)"}},

{id:"p15",title:"Trade-offs و Hadoop في الصناعة والقيمة",
 idea:"مميزات Hadoop: scaling أفقي، fault tolerance، تكلفة أقل، تخزين ضخم. التكلفة: تعقيد أكبر، تنسيق، إدارة، وتعلّم أدوات كتير. وشركات زي Google و Amazon و Netflix و Uber بتستخدمه.",
 body:`<h3>Engineering Challenges Solved by Hadoop</h3>
 <table><tr><th>Engineering Challenge</th><th>Hadoop Response</th></tr>
 <tr><td>Massive Data Storage</td><td>HDFS: distributed storage for massive datasets</td></tr>
 <tr><td>Large-Scale Processing</td><td>MapReduce: distributed processing across clusters</td></tr>
 <tr><td>Resource Sharing (multiple users)</td><td>YARN: resource management and job scheduling</td></tr>
 <tr><td>Data Ingestion (streams and logs)</td><td>Flume: collects and transports event data</td></tr>
 <tr><td>Database Integration</td><td>Sqoop: transfers data between RDBMS and Hadoop</td></tr>
 <tr><td>Workflow Automation</td><td>Oozie: workflow scheduling and automation</td></tr></table>
 <h3>Hadoop Engineering Trade-Offs</h3>
 <table><tr><th>Key Benefits</th><th>Key Trade-Offs</th></tr>
 <tr><td><ul><li>Horizontal Scaling: add nodes to increase capacity</li><li>Fault Tolerance: handles hardware failures</li><li>Lower Hardware Cost: commodity hardware</li><li>Massive Storage: TB to PB-scale data</li><li>Flexible Ecosystem: multiple tools for different needs</li><li>High Scalability: grows with data and users</li></ul></td>
 <td><ul><li>Added Complexity: more components to manage</li><li>More Coordination: requires cluster management</li><li>Larger Clusters: many nodes to maintain</li><li>Management Overhead: monitoring and administration</li><li>Component Diversity: different tools and learning effort</li><li>Learning Curve: requires new skills and mindset</li></ul></td></tr></table>
 <p>Engineering Decisions: Weigh Options | Consider Context | Choose Wisely.</p>
 <h3>Hadoop in Industry</h3>
 <table><tr><th>الشركة</th><th>Challenge</th><th>Hadoop Solution</th><th>Business Value</th></tr>
 <tr><td class="en">Google</td><td>Process massive web and user data at scale</td><td>Distributed storage and large-scale processing</td><td>Global services and faster innovation</td></tr>
 <tr><td class="en">Amazon</td><td>Huge volumes of e-commerce data</td><td>Large-scale data storage and analytics</td><td>Improved customer experience and operations</td></tr>
 <tr><td class="en">Netflix</td><td>Streaming behaviour and content data</td><td>Distributed processing and analytics</td><td>Personalized recommendations and better content delivery</td></tr>
 <tr><td class="en">Uber</td><td>Real-time mobility and location data</td><td>Scalable storage and analytics platform</td><td>Efficient operations and improved ride experiences</td></tr>
 <tr><td class="en">Meta</td><td>Large-scale social media data</td><td>Distributed storage and data processing</td><td>Better products and targeted services</td></tr>
 <tr><td class="en">Alibaba</td><td>Massive e-commerce and user data</td><td>Large-scale distributed analytics</td><td>Business growth and customer engagement</td></tr></table>
 <h3>Business Value Generated by Hadoop</h3>
 <p>Better Decisions (from data to knowledge) · Scalable Analytics (from insight to opportunity) · Lower Storage Costs (from cost to efficiency) · Operational Insights (from monitoring to action) · Predictive Capabilities (from prediction to preparedness) · Service Improvement (from services to public value). Data ← Analytics ← Decisions ← Public Value.</p>`,
 example:"شركة ناشئة عندها 50 GB داتا: Hadoop هيبقى تعقيد ملهوش لازمة (cluster وأدوات كتير ومهارات جديدة)، و PostgreSQL على سيرفر واحد أحسن. Hadoop بيكسب لما الداتا تبقى TB لـ PB ومتنوعة.",
 mistake:"كتابة مميزات Hadoop بس في سؤال \"قيّم Hadoop\". السلايد بيحط Trade-Offs صريحة (Complexity، Coordination، Management Overhead، Learning Curve)، والإجابة الكاملة لازم فيها الاتنين.",
 linkback:"ده نفس فكرة Engineering Trade-Offs في Lecture 03: no one-size-fits-all.",
 q:{text:"أنهي واحدة من دول من Key Trade-Offs لـ Hadoop في السلايد؟",opts:["Fault Tolerance","Lower Hardware Cost","Learning Curve","Horizontal Scaling"],correct:2,why:"Trade-Offs: Added Complexity · More Coordination · Larger Clusters · Management Overhead · Component Diversity · Learning Curve. الباقي Benefits."}},

{id:"p16",title:"معمارية Hadoop للمدينة الذكية والخلاصة",
 idea:"Pipeline كامل: Sources ← Ingestion (Flume/Sqoop) ← Storage (HDFS) ← Processing (MapReduce/Spark) ← Access (Hive/HBase) ← Decision Support. و Hadoop بيحل التخزين والمعالجة بـ ecosystem متخصص، والمحاضرة الجاية HDFS بالتفصيل.",
 body:`<h3>Smart City Hadoop Architecture</h3>
 <p>Smart City Data Sources (Traffic Cameras، IoT Sensors، GPS، Smart Parking، Weather، Mobile Apps، Social Media، Municipal Systems) ← Batch + Streaming Data ← <strong>Hadoop Ecosystem for Smart City</strong> (Store · Process · Analyze · Enable Smarter Decisions):</p>
 <ul><li>Users &amp; Applications: City Analysts، Data Scientists، Engineers، Decision Makers، Citizen Portals.</li>
 <li>Analytics &amp; Processing Layer: Hive (SQL-like analytics) · Pig (data processing) · Spark (advanced analytics &amp; AI).</li>
 <li>Resource Management Layer: YARN (resource allocation | job scheduling | cluster management).</li>
 <li>Storage Layer: HDFS (distributed storage for massive datasets).</li>
 <li>Infrastructure Layer: Cluster Nodes (commodity hardware): scalable، fault tolerant، cost effective، expandable.</li></ul>
 <p>Smart City Applications &amp; Outcomes: Traffic Intelligence · City Dashboards · Infrastructure Planning · Public Safety. \"Hadoop Powers Intelligent, Sustainable, and Connected Urban Services.\"</p>
 <h3>End-to-End Smart City Data Pipeline</h3>
 <p>1. Data Sources ← 2. Data Ingestion (Flume: streaming data · Sqoop: import from relational databases) ← 3. Storage Layer (HDFS: scalable، fault-tolerant) ← 4. Processing Layer (MapReduce: batch · Spark: high-performance analytics and ML) ← 5. Data Access &amp; Analytics (Hive: SQL-like queries · HBase: fast data access for operational use) ← 6. Decision Support (traffic intelligence، predictive analytics، operational dashboards، alert systems). \"Integrated Data. Smarter Decisions. Better Cities.\"</p>
 <h3>Summary: Key Takeaways</h3>
 <ul><li>Hadoop solves big data storage and processing challenges.</li><li>Built on distributed computing and clusters.</li><li>Ecosystem of specialized tools for different needs.</li><li>Provides scalability, fault tolerance and cost efficiency.</li><li>Widely adopted in industry and smart city applications.</li><li>Prepares foundation for HDFS, MapReduce, and advanced analytics.</li></ul>
 <p><strong>Key Terms</strong>: Hadoop · HDFS · MapReduce · YARN · Hive · Pig · HBase · Sqoop · Flume · Oozie · ZooKeeper · Spark. <strong>Big Picture</strong>: Data ← Information ← Knowledge ← Decision ← Value.</p>
 <h3>Exercises (من السلايد)</h3>
 <ol><li>Define the Hadoop ecosystem and its purpose.</li>
 <li>Compare HDFS and HBase. When would you use each?</li>
 <li>Explain the role of YARN in resource management.</li>
 <li>Identify the purpose of Flume and Sqoop in data ingestion.</li>
 <li>Choose appropriate Hadoop components for a Smart City scenario.</li></ol>
 <p><strong>Laboratory Preparation</strong>: Review distributed computing concepts · Understand cluster computing architecture · Explore Hadoop ecosystem overview · Familiarize with Linux environment · Prepare for HDFS hands-on lab.</p>
 <p><strong>Next Lecture: Lecture 05 – HDFS</strong>: HDFS architecture in detail · Data storage model · Blocks and replication · Fault tolerance mechanisms · Hands-on laboratory exercises.</p>`,
 example:"إجابة تمرين 2 (HDFS vs HBase): HDFS نظام ملفات للتخزين الضخم والقراءة المتسلسلة (write once, read many)، مناسب لفيديوهات الكاميرات وتحليل batch. HBase قاعدة NoSQL فوق HDFS للقراءة والكتابة العشوائية السريعة، مناسبة لمعرفة حالة حساس معين دلوقتي.",
 mistake:"خلط ترتيب المحاضرات: السلايد الأخير بيقول Lecture 05 = HDFS، Lecture 06 = MapReduce، Lecture 07 = Spark. ده مختلف شوية عن خريطة Lecture 03. اعتمد على آخر سلايد في المحاضرة دي.",
 linkback:"الـ End-to-End Pipeline هنا هو تطبيق Lecture 03 (Acquisition و Integration و Pipeline) بأدوات Hadoop: Flume و Sqoop بيعملوا الـ acquisition، و HDFS هو الـ data lake.",
 q:{text:"في End-to-End Smart City Data Pipeline، HBase موجود في أنهي مرحلة؟",opts:["Data Ingestion","Storage Layer","Processing Layer","Data Access & Analytics"],correct:3,why:"5. Data Access & Analytics: Hive (SQL-like queries) و HBase (fast data access for operational use)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Why traditional systems fail",
 idea:"A smart city produces more data than one server can hold. A single server has five problems; the answer is a distributed architecture on a cluster of ordinary machines: Hadoop.",
 body:`<p>The lecture's question: <span class="en">How Do We Store and Process Massive Datasets?</span></p>
 <h3>Smart City Data Explosion</h3>
 <p>Sources: Traffic Cameras (video streams, high volume), IoT Sensors, GPS Vehicles, Smart Parking, Mobile Applications, Weather Stations, Social Media, Municipal Systems. The result: <strong>Thousands</strong> of devices and sensors · <strong>Millions</strong> of events per day · <strong>Multiple</strong> data types and formats · <strong>Real-Time</strong> and historical data. \"A smarter city generates data every second.\"</p>
 <h3>Why Traditional Systems Fail</h3>
 <table><tr><th>Traditional System (Single Server Architecture)</th><th>Hadoop Distributed Architecture (Cluster of Commodity Machines)</th></tr>
 <tr><td><ul><li><span class="en">Storage Limitations</span>: cannot handle massive data volumes</li><li><span class="en">Processing Bottlenecks</span>: slow analysis and longer execution</li><li><span class="en">Expensive Scaling</span>: requires larger, costlier hardware</li><li><span class="en">Single Point of Failure</span>: high risk of downtime</li><li><span class="en">Difficult Recovery</span>: complex and time-consuming</li></ul><strong>Not Suitable for Big Data</strong>: Limited Scalability | Higher Cost | Higher Risk</td>
 <td><ul><li>Distributed Storage (HDFS)</li><li>Parallel Processing (MapReduce)</li><li>Resource Management (YARN)</li><li>Fault Tolerance</li><li>Horizontal Scalability</li><li>Cost Effective</li></ul><strong>Built for Big Data</strong>: Scalable | Reliable | Cost-Effective | High Performance</td></tr></table>
 <h3>Learning Objectives</h3>
 <p>1. Distributed Computing · 2. Cluster Computing · 3. Hadoop Ecosystem · 4. Big Data Storage · 5. Scalability · 6. Engineering Analysis (evaluating trade-offs and choosing the right component).</p>`,
 example:"A restaurant with a single cook (a single server): when orders rise he can't keep up, if he falls ill the restaurant closes, and to speed up you need a \"super cook\" on many times the salary. Hadoop is hiring twenty ordinary cooks and giving each a share of the work.",
 mistake:"Confusing storage limitations with processing bottlenecks. The first is about space (can't store it), the second about speed (can store it but analysis is slow). Hadoop fixes the first with HDFS and the second with MapReduce.",
 linkback:"These are the four walls from Lecture 00 (I/O, Scale-Up, SPOF) and the three Big Data problems from Lecture −1.",
 q:{text:"Which of these is a Traditional System (single server) problem on the slide?",opts:["Horizontal Scalability","Single Point of Failure","Fault Tolerance","Parallel Processing"],correct:1,why:"Traditional: Storage Limitations · Processing Bottlenecks · Expensive Scaling · Single Point of Failure · Difficult Recovery. The others are Hadoop's strengths."}},

{id:"p2",title:"Distributed computing and cluster computing",
 idea:"Distributed computing: instead of 100% of the work on one machine, it is spread across many nodes acting as one system. A cluster is that group of connected machines.",
 body:`<h3>Distributed Computing: Multiple Computers Working as One System</h3>
 <table><tr><th>Traditional Computing (Single Machine)</th><th>Distributed Computing (Cluster)</th></tr>
 <tr><td>Limited Capacity, High Risk · <strong>100% Workload on One Machine</strong> · Overloaded · Limited Storage · Processing Bottleneck · Single Point of Failure · Difficult to Scale · High Hardware Cost</td>
 <td>Scalable, Reliable, Cost-Effective · <strong>Workload Distributed Across Multiple Nodes</strong> (Many Computers Working as One System) · Parallel Execution · Shared Storage · Fault Tolerance · Horizontal Scaling · High Availability · Cost Efficient</td></tr></table>
 <p>Benefits: Scalable Architecture · Fault Tolerant · Cost Effective · Parallel Processing · Shared Resources · Supports Large-Scale Applications.</p>
 <h3>Cluster Computing</h3>
 <div class="box idea"><span class="en">A cluster is a group of interconnected computers that work together as a single system to provide higher computing power, storage capacity, and reliability.</span></div>
 <p><strong>Key Characteristics</strong>: Multiple connected nodes · Shared resources (storage, compute, network) · Cooperative processing · Scalable expansion · Uses commodity hardware · <strong>Centralized management</strong>.</p>
 <p>The drawing: Clients/Applications → <strong>Master Node</strong> (manages the cluster, coordinates resources, schedules workloads) → <strong>Worker Nodes</strong> (Compute &amp; Storage: store data, execute tasks, work together, scale horizontally).</p>
 <p><strong>Why Use Clusters?</strong> Higher Performance · Improved Reliability · Cost Effective · Flexible Scalability · Supports Big Data Applications.</p>`,
 example:"A graduation project: instead of one student doing everything (a single machine), the team splits up: one gathers data, one writes code, one writes the report (worker nodes), and the team lead coordinates and assigns (master node). If someone is absent, the lead hands their work to someone else.",
 mistake:"Thinking a cluster has no central management because it is distributed. The slide says Centralized management: a Master Node manages and assigns, and Worker Nodes execute.",
 linkback:"This is Lecture 00's Shared-Nothing: each worker node has its own compute and storage.",
 q:{text:"In the Cluster Computing drawing, who schedules workloads?",opts:["Worker Nodes","Master Node","Clients","Commodity hardware"],correct:1,why:"Master Node: manages the cluster, coordinates resources, schedules workloads. Worker nodes store and execute."}},

{id:"p3",title:"Hadoop: definition, evolution and design philosophy",
 idea:"Hadoop is an open-source framework that stores and processes huge datasets on clusters of ordinary computers. It is not a database and not Big Data itself; it is an ecosystem.",
 body:`<div class="box idea"><span class="en">Hadoop is an open-source framework designed to store and process very large datasets using clusters of computers.</span></div>
 <ul><li><span class="en">Open-Source Framework</span>: built by a global community.</li><li><span class="en">Distributed Storage</span>: stores massive data.</li><li><span class="en">Distributed Processing</span>: processes data in parallel.</li><li><span class="en">Commodity Hardware</span>: works on cost-effective machines.</li><li><span class="en">Fault-Tolerant Design</span>: handles hardware failures.</li><li><span class="en">Horizontally Scalable</span>: grows by adding more nodes.</li></ul>
 <p><strong>Why Does Hadoop Exist?</strong> Traditional systems cannot handle massive volumes · need for distributed storage and processing · analytics on diverse data types · supporting digital ecosystems (smart cities, IoT, social media).</p>
 <p><strong>Key Takeaways</strong>: <strong>Hadoop is not a database</strong> · <strong>Hadoop is not Big Data itself</strong> · <strong>Hadoop is an ecosystem</strong> · built for scale, reliability and cost efficiency · the foundation for modern data engineering.</p>
 <h3>Evolution Toward Hadoop</h3>
 <p>Traditional Systems (1990s – early 2000s: single servers, structured, limited scale) → Web &amp; Internet Growth (early 2000s) → Mobile &amp; Social Media (2010s: unstructured data) → IoT &amp; Smart Devices (2010s – today: real-time) → Big Data Challenge (TB → PB, high velocity, high variety) → <strong>Hadoop Emergence</strong> (distributed storage, distributed processing, open-source ecosystem).</p>
 <h3>Hadoop Design Philosophy</h3>
 <table><tr><th>Principle</th><th>Meaning</th></tr>
 <tr><td class="en">Scale Out, Not Up</td><td>Add more nodes, not bigger servers</td></tr>
 <tr><td class="en">Expect Hardware Failures</td><td>Built-in fault tolerance. Design for reliability, not perfect hardware</td></tr>
 <tr><td class="en">Move Compute Close to Data</td><td>Reduce network data movement, improving performance and efficiency</td></tr>
 <tr><td class="en">Cost-Effective Infrastructure</td><td>Uses commodity hardware: large capacity at lower cost</td></tr>
 <tr><td class="en">Parallel Processing</td><td>Process data in parallel: divide and process large tasks efficiently</td></tr>
 <tr><td class="en">Open Ecosystem</td><td>Community-driven innovation: a wide range of tools and use cases</td></tr></table>`,
 example:"\"Move Compute Close to Data\": with 1 PB across 1000 machines, moving the data to one machine for analysis would take days over the network. Instead you send the code (a few KB) to each machine to analyse its own share.",
 mistake:"\"Expect Hardware Failures\" doesn't mean Hadoop uses broken machines. It means the design assumes that with thousands of machines something will break, so the system must keep working (fault tolerance) instead of relying on perfect hardware.",
 linkback:"Hadoop is not a database or Big Data echoes Lecture −1. Scale Out, Not Up is Lecture 00's answer to Cost ∝ N^1.8.",
 q:{text:"Which of these is a Hadoop design principle?",opts:["Scale Up, Not Out","Move Data to Compute","Move Compute Close to Data","Avoid hardware failures with expensive servers"],correct:2,why:"The principles: Scale Out Not Up · Expect Hardware Failures · Move Compute Close to Data · Cost-Effective · Parallel Processing · Open Ecosystem."}},

{id:"p4",title:"The ecosystem and the core architecture (three layers)",
 idea:"Hadoop's core is three components in three layers: HDFS (storage), MapReduce (processing) and YARN (resource management). Around them sit tools for ingestion, analysis and coordination.",
 body:`<h3>Hadoop Ecosystem Overview</h3>
 <table><tr><th>Group</th><th>Tools</th></tr>
 <tr><td><strong>Core Hadoop Platform</strong></td><td><span class="en">HDFS</span> (distributed storage) · <span class="en">YARN</span> (resource management) · <span class="en">MapReduce</span> (distributed processing)</td></tr>
 <tr><td>Data Ingestion</td><td><span class="en">Flume</span> (collects and moves streaming data) · <span class="en">Sqoop</span> (transfers data between RDBMS and Hadoop)</td></tr>
 <tr><td>Data Access &amp; Analytics</td><td><span class="en">Hive</span> (SQL-like queries and data warehousing) · <span class="en">Pig</span> (high-level data processing)</td></tr>
 <tr><td>Data Storage</td><td><span class="en">HBase</span> (scalable NoSQL database)</td></tr>
 <tr><td>Advanced Processing</td><td><span class="en">Spark</span> (high-performance analytics and machine learning)</td></tr>
 <tr><td>Coordination &amp; Workflow</td><td><span class="en">ZooKeeper</span> (coordination service for distributed systems) · <span class="en">Oozie</span> (workflow scheduling and automation)</td></tr></table>
 <h3>Hadoop Core Architecture: Three Layers, One Powerful Platform</h3>
 <table><tr><th>Layer</th><th>Component</th></tr>
 <tr><td>Application Layer (Access &amp; Analytics)</td><td>Hive (SQL-like queries) · Pig (data processing) · Spark (advanced analytics)</td></tr>
 <tr><td><strong>Resource Management Layer</strong></td><td><strong>YARN</strong>: resource management and job scheduling</td></tr>
 <tr><td><strong>Processing Layer</strong></td><td><strong>MapReduce</strong>: distributed processing</td></tr>
 <tr><td><strong>Storage Layer</strong></td><td><strong>HDFS</strong>: distributed storage for massive datasets</td></tr>
 <tr><td>Hadoop Cluster</td><td>Commodity Hardware</td></tr></table>
 <p><strong>Key Points</strong>: separation of concerns (storage, processing, resource management) · scalable architecture (grows by adding nodes) · fault-tolerant design · supports multiple users and applications · foundation for the ecosystem (other tools build on top). <strong>A unified platform to manage Big Data at scale.</strong></p>`,
 example:"Think of Hadoop as a mall: HDFS is the underground stores, MapReduce the workers preparing goods, YARN the mall manager allocating workers and space to shops, and Hive, Pig and Spark the shops customers deal with.",
 mistake:"Thinking Spark and Hive are part of the core. The core is only three: HDFS, YARN and MapReduce. The rest (Hive, Pig, Spark, HBase, Flume, Sqoop, Oozie, ZooKeeper) are ecosystem tools built on top.",
 linkback:"Lecture −1 named HDFS and MapReduce as the two core components. Lecture 04 adds the third: YARN for resource management.",
 q:{text:"In the Hadoop Core Architecture, which layer is YARN in?",opts:["Storage Layer","Processing Layer","Resource Management Layer","Application Layer"],correct:2,why:"Storage = HDFS · Processing = MapReduce · Resource Management = YARN · Application = Hive, Pig, Spark."}},

{id:"p5",title:"HDFS: the Hadoop Distributed File System",
 idea:"HDFS splits files into blocks and spreads them across many DataNodes. The NameNode keeps the metadata (where each block is), and the DataNodes store the blocks themselves.",
 body:`<h3>Introduction to HDFS</h3>
 <ul><li><span class="en">Distributed file system</span>: stores data across multiple nodes.</li>
 <li><span class="en">Stores massive datasets</span>: supports TB–PB scale.</li>
 <li><span class="en">Multiple storage nodes</span>: data distributed in blocks.</li>
 <li><span class="en">Fault-tolerant design</span>: replicates data for reliability.</li>
 <li><span class="en">Horizontal scalability</span>: add nodes as data grows.</li>
 <li><span class="en">Hadoop storage foundation</span>: core component of the ecosystem.</li></ul>
 <h3>HDFS Architecture (Simplified View)</h3>
 <table><tr><th>Component</th><th>Role</th></tr>
 <tr><td class="en">NameNode</td><td>Manages file system metadata: file names, block locations, permissions, system information</td></tr>
 <tr><td class="en">DataNode</td><td>Stores data blocks (there are many DataNodes)</td></tr></table>
 <p>Massive Data Ingestion → HDFS → Distributed Storage. \"Data is split into blocks and stored across multiple nodes.\"</p>
 <p><strong>HDFS Value for Smart Cities</strong>: stores large volumes (videos, sensor data, logs) · reliable and fault-tolerant (data replicated across nodes) · scales with city growth (add more storage nodes) · cost-effective (commodity hardware) · supports long-term storage (historical data for analytics).</p>`,
 example:"HDFS is like a big library's catalogue: the NameNode is the catalogue saying book \"X\" chapter 1 is on shelf 3 and chapter 2 on shelf 7. The DataNodes are the shelves holding the pages. If a shelf collapses, another shelf holds a copy of the same chapter (replication).",
 mistake:"Thinking the NameNode stores the data. The NameNode stores only metadata (file names, block locations, permissions). The actual data lives on the DataNodes.",
 linkback:"Lecture −1 said HDFS splits a 512 MB file into four 128 MB blocks, and Lab 04 in Lecture 00 simulates block size and a 3x replication factor.",
 q:{text:"In HDFS, who keeps block locations and permissions?",opts:["DataNode","NameNode","YARN","MapReduce"],correct:1,why:"NameNode: manages file system metadata (file names, block locations, permissions). DataNode: stores data blocks."}},

{id:"p6",title:"MapReduce and YARN",
 idea:"MapReduce splits a big job into small tasks run in parallel: Map → Shuffle & Sort → Reduce. YARN allocates the resources (CPU, memory) to every application running on the cluster.",
 body:`<h3>Introduction to MapReduce</h3>
 <div class="box idea"><span class="en">MapReduce is a distributed processing framework that processes large datasets by dividing work into smaller tasks executed in parallel across a cluster.</span></div>
 <p><strong>Key Characteristics</strong>: parallel processing · distributed computation · <strong>batch processing model</strong> · works with HDFS · handles large datasets · scalable and fault tolerant.</p>
 <p><strong>How MapReduce Works</strong>: Input Data (in HDFS, data splits) → <span class="en">Map Phase</span> (process in parallel) → Intermediate Key-Value Pairs → <span class="en">Shuffle &amp; Sort</span> (group same keys together) → <span class="en">Reduce Phase</span> (combine results) → Output Results (in HDFS).</p>
 <p><strong>Smart City Traffic Analysis</strong>: traffic data (input) → <strong>Map</strong>: process traffic records → <strong>Shuffle</strong>: group by location → <strong>Reduce</strong>: calculate totals → traffic insights (output).</p>
 <h3>YARN: Yet Another Resource Negotiator</h3>
 <p>The cluster resource management layer:</p>
 <ul><li><span class="en">ResourceManager</span>: <strong>global</strong> resource management: resource allocation, job scheduling, cluster monitoring, fault tolerance, multi-user support.</li>
 <li><span class="en">NodeManager</span> (one per node): manages node resources (CPU, memory, disk, network).</li></ul>
 <p><strong>Multiple Users and Applications</strong>: data analysts (Hive queries) · data engineers (MapReduce jobs) · data scientists (Spark applications) · city applications (real-time analytics) · scheduled jobs (Oozie workflows).</p>
 <p><strong>Applications Running on YARN</strong>: MapReduce (batch) · Spark (advanced analytics) · Hive (SQL analytics) · Pig (data processing) · other custom workloads.</p>
 <p>Benefits: Improved Resource Utilization · Supports Multiple Users · Scalable Cluster Management · Reliable Workload Execution.</p>`,
 example:"Counting cars through each junction in a day: Map: each node reads its records and emits (junction_5, 1) per car. Shuffle: all junction_5 records are grouped together. Reduce: the 1s are summed to give (junction_5, 12,430).",
 mistake:"Thinking YARN processes data. It doesn't; it is the resource manager: it decides how much CPU and memory each application (MapReduce, Spark, Hive) gets and on which node. There is one global ResourceManager and one NodeManager per node.",
 linkback:"The word-count example (XBB, CBA, XAC) in Lecture −1 is the same Map → Shuffle → Reduce, where Shuffle & Sort appeared as \"Combine / Partition\".",
 q:{text:"In MapReduce, which phase does \"group same keys together\"?",opts:["Map Phase","Shuffle & Sort","Reduce Phase","Input Split"],correct:1,why:"Map (process in parallel) → Shuffle & Sort (group same keys together) → Reduce (combine results)."}},

{id:"p7",title:"Hive and Pig: reaching the data without Java",
 idea:"Hive lets you write SQL (HiveQL) over Hadoop data, suited to analysts. Pig lets you write scripts in Pig Latin to transform data, focusing on \"what\", not \"how\".",
 body:`<h3>Hive Overview: SQL-Like Access to Big Data</h3>
 <p><strong>HIVE: Data Warehousing on Hadoop</strong> · SQL-Like Interface:</p>
 <ul><li>Simplifies data analysis</li><li>Works with Hadoop data</li><li>Analyst-friendly interface</li><li>Supports reporting and BI</li><li>Handles large datasets</li><li>Integrates with the ecosystem</li></ul>
 <p>Analysts &amp; decision makers use familiar SQL-like queries to analyse large-scale data. Integration: <span class="en">HiveQL (SQL-like)</span> → Hive → HDFS (storage) + MapReduce / Spark (processing) + <span class="en">Metastore</span> (metadata).</p>
 <pre><code>SELECT road, AVG(vehicle_count)
FROM traffic_data
WHERE date = '2024-11-01'
GROUP BY road;</code></pre>
 <p>The result: King Fahd Rd 1250 · Corniche Rd 980 · Airport Rd 760 · City Center 1430. Use cases: traffic analysis, parking utilisation, weather trends, citizen services, infrastructure planning.</p>
 <h3>Pig Overview: High-Level Data Processing Platform</h3>
 <p><span class="en">Apache Pig is a high-level data processing platform for Hadoop that simplifies the development of large-scale data workflows using a scripting language called Pig Latin.</span></p>
 <p><strong>Why Use Pig?</strong> Simplifies complex MapReduce tasks · higher-level abstraction · faster development · focus on data logic, not infrastructure · works with Hadoop ecosystem tools.</p>
 <p><strong>Workflow</strong>: Raw Data (HDFS: logs, sensor data) → Pig Latin Scripts (.pig: load, filter, transform, join, aggregate) → Execute on Hadoop (runs on MapReduce or other engines) → Processed Data (HDFS).</p>
 <pre><code>data    = LOAD 'traffic_logs.csv' USING PigStorage(',');
busy    = FILTER data BY speed &lt; 30;
grouped = GROUP busy BY road;
result  = FOREACH grouped GENERATE group, COUNT(busy);
STORE result INTO 'traffic_summary';</code></pre>
 <p>\"<strong>Focus on What to Process, Not How to Process It</strong>\". Key Benefits: simplified data processing · reduced development time · handles large datasets · increases productivity · complements the Hadoop ecosystem.</p>`,
 example:"If your manager knows SQL and wants average congestion per road: Hive. If you are a data engineer building a chain of cleaning steps (load, filter, group, store) without writing Java: Pig.",
 mistake:"Confusing Hive with HBase because the names are close. Hive = SQL for analysis (batch, data warehousing). HBase = a NoSQL database for fast real-time reads and writes (next part).",
 linkback:"Lecture −1 said Hive is for analysts strong in SQL, with HiveQL, and Pig uses Pig Latin; both compile to MapReduce jobs.",
 q:{text:"\"Focus on What to Process, Not How to Process It\" is the slogan of:",opts:["Hive","Pig","HBase","YARN"],correct:1,why:"It comes from the Pig Overview slide: Pig Latin lets you focus on data logic, not infrastructure."}},

{id:"p8",title:"HBase, Sqoop and Flume",
 idea:"HBase: a column-oriented NoSQL database on HDFS for fast real-time access. Sqoop: moves data between RDBMSs and Hadoop. Flume: collects and moves streaming data and logs into Hadoop.",
 body:`<h3>HBase: A Scalable NoSQL Database</h3>
 <p><span class="en">Apache HBase is a distributed, scalable, column-oriented NoSQL database built on top of HDFS, designed to store large volumes of structured and semi-structured data and provide fast access to it.</span></p>
 <p><strong>Key Characteristics</strong>: column-oriented storage · fast random read/write · distributed architecture · scales to massive datasets · flexible schema · integrated with Hadoop.</p>
 <p><strong>Why Use HBase?</strong> Fast access to large datasets · handles high read/write loads · scalable and distributed · supports real-time applications · integrates with the Hadoop ecosystem · suitable for time-series and sensor data. Example: storing real-time sensor data, checking current traffic status, location-based queries.</p>
 <h3>Sqoop: Connecting Relational Databases with Hadoop</h3>
 <p><span class="en">Apache Sqoop is a tool designed to transfer data between relational databases and the Hadoop ecosystem.</span> It enables efficient import and export of structured data.</p>
 <p>Relational databases (operational DBs such as finance and ERP, customer DBs such as CRM, municipal DBs) → <strong>Import</strong> (to Hadoop) → Sqoop → HDFS / Hive / MapReduce / Spark. <strong>Export</strong> (from Hadoop) sends results back to the RDBMS.</p>
 <p><strong>Key Characteristics</strong>: transfers data between RDBMS and Hadoop · supports import and export · works with structured data · high-performance data transfer · connects legacy systems · scalable and reliable.</p>
 <h3>Flume: Reliable and Scalable Data Ingestion</h3>
 <p><span class="en">Apache Flume is a distributed, reliable, and scalable service for collecting and transporting large volumes of event data such as log data, sensor data, and streaming data into Hadoop.</span></p>
 <p><strong>Flume Architecture</strong>: <span class="en">Source</span> (collects data from sources) → <span class="en">Channel</span> (buffers data, a reliable queue) → <span class="en">Sink</span> (delivers data to Hadoop: HDFS, HBase, etc.). Sources: log files, IoT sensors, web servers, smart devices, mobile apps, social media, application logs, system events.</p>
 <p><strong>Key Characteristics</strong>: distributed and reliable · handles high-volume data · real-time and batch ingestion · flexible and extensible · supports multiple sources · fault-tolerant delivery.</p>
 <h3>Classify: which tool?</h3>
 <div class="drill" data-drill="ingest"></div>`,
 example:"The city wants to analyse vehicle licence records held in Oracle (Sqoop: import into Hadoop), together with camera logs produced every second (Flume: Source → Channel → Sink into HDFS), while the mobile app needs a given street's status right now (HBase: fast random read).",
 mistake:"Confusing Sqoop and Flume because both do ingestion. Sqoop is for structured data from relational databases (RDBMS ↔ Hadoop, both directions). Flume is for continuous event data (logs, sensors, streaming).",
 linkback:"Sqoop is a practical form of Database Extraction and Flume of Streaming Acquisition from Lecture 03. HBase is the wide-column NoSQL mentioned under Variety in Lecture 2.",
 q:{text:"In the Flume architecture, what does the Channel do?",opts:["Collects data from sources","Buffers data (a reliable queue)","Delivers data to HDFS","Runs SQL queries"],correct:1,why:"Source: collects · Channel: buffers data (reliable queue) · Sink: delivers to Hadoop."}},

{id:"p9",title:"Oozie, ZooKeeper and Spark",
 idea:"Oozie schedules and coordinates a chain of jobs (a workflow). ZooKeeper coordinates distributed systems (configuration, leader election, synchronisation). Spark is a fast in-memory engine for analytics, ML and streaming.",
 body:`<h3>Oozie: Workflow Scheduler for the Hadoop Ecosystem</h3>
 <p><span class="en">Workflow Scheduler and Coordinator</span>: automates and manages Hadoop workflows.</p>
 <p><strong>Why Do We Need Oozie?</strong> Coordinate multiple jobs · schedule and automate (run jobs at specific times) · handle dependencies (ensure correct execution order) · improve reliability · operational efficiency.</p>
 <p><strong>Key Capabilities</strong>: Workflow Scheduling · Job Dependencies · Process Orchestration · Supports Hadoop Jobs · Time and Event Triggers · Reliable Execution.</p>
 <p><strong>Oozie Workflow Example (Daily Traffic Analytics)</strong>:</p>
 <table><tr><th>Time</th><th>Step</th><th>Tool</th></tr>
 <tr><td>00:00</td><td>Ingest Data</td><td>Flume</td></tr>
 <tr><td>01:00</td><td>Clean &amp; Transform</td><td>Pig</td></tr>
 <tr><td>02:00</td><td>Traffic Analysis</td><td>Spark</td></tr>
 <tr><td>03:00</td><td>Generate Reports</td><td>Hive</td></tr>
 <tr><td>04:00</td><td>Publish Results</td><td>Dashboard</td></tr></table>
 <h3>ZooKeeper: Distributed Coordination</h3>
 <p><span class="en">Apache ZooKeeper is a distributed coordination service that helps large-scale systems maintain configuration information, synchronize components, and provide reliable coordination.</span></p>
 <p><strong>Key Features</strong>: distributed coordination · configuration management · synchronisation services · high availability · reliable and consistent · used by multiple Hadoop tools.</p>
 <p>ZooKeeper coordinates for: HDFS (metadata management), YARN (resource coordination), HBase (service discovery), Hive (metastore coordination), Oozie (workflow coordination). Its functions: <span class="en">Leader Election</span> (helps servers elect a leader) · <span class="en">Service Coordination</span> (keeps distributed components in sync) · <span class="en">Configuration Management</span> (stores and manages configuration data). \"Behind Every Reliable System There is Coordination.\"</p>
 <h3>Spark in the Hadoop Ecosystem</h3>
 <p><span class="en">Apache Spark is a distributed processing engine designed for fast and scalable analytics, machine learning, and data engineering. It can run alongside Hadoop and work with its storage and resource management layers.</span></p>
 <p><strong>Key Features</strong>: <strong>in-memory processing</strong> · high performance · supports multiple workloads · integrated with Hadoop · APIs for data engineering, analytics and AI.</p>
 <p>Spark within Hadoop: Data Engineering (ETL) · Analytics (interactive) · Machine Learning (predictive models) · Streaming (real time). It runs on the Hadoop Integration Layer: HDFS (storage), YARN (resource management) and Hive (SQL analytics).</p>
 <p><strong>Why Use Spark with Hadoop?</strong> <strong>Faster processing than MapReduce</strong> · works with HDFS and YARN · supports diverse workloads · complements the Hadoop ecosystem · widely adopted · enables advanced analytics and AI.</p>`,
 example:"Oozie is like an alarm that runs cooking steps in order: at 12 defrost, at 1 chop, at 2 cook. If step 1 fails, step 2 doesn't start (handle dependencies). ZooKeeper is the shift supervisor who tells all workers who is in charge today and who takes over if they're absent (leader election).",
 mistake:"Confusing Oozie with YARN because both involve \"scheduling\". YARN allocates cluster resources (CPU, memory) to applications. Oozie orders the jobs, their timing and the dependencies between them (a workflow).",
 linkback:"Spark is the key Velocity technology from Lecture 2 and the course's main hands-on engine from Lecture 00.",
 q:{text:"\"Leader Election\" is a function of:",opts:["Oozie","ZooKeeper","Flume","Sqoop"],correct:1,why:"ZooKeeper: Leader Election · Service Coordination · Configuration Management."}},

{id:"p10",title:"Choosing the right component",
 idea:"Different problems, different tools: each need has its tool. Storage → HDFS, batch processing → MapReduce, resources → YARN, SQL → Hive, transformation → Pig, fast access → HBase, RDBMS → Sqoop, streaming/logs → Flume, workflows → Oozie, coordination → ZooKeeper, advanced analytics and AI → Spark.",
 body:`<table><tr><th>Requirement / Use Case</th><th>Recommended Component</th></tr>
 <tr><td>Store large volumes of data (distributed storage)</td><td class="en">HDFS</td></tr>
 <tr><td>Process large datasets (batch computation)</td><td class="en">MapReduce</td></tr>
 <tr><td>Manage cluster resources (resource allocation)</td><td class="en">YARN</td></tr>
 <tr><td>Run SQL-like queries (data warehousing)</td><td class="en">Hive</td></tr>
 <tr><td>Data transformation (high-level processing)</td><td class="en">Pig</td></tr>
 <tr><td>Fast random access (NoSQL database)</td><td class="en">HBase</td></tr>
 <tr><td>Transfer data from/to RDBMS (database integration)</td><td class="en">Sqoop</td></tr>
 <tr><td>Collect streaming and log data (data ingestion)</td><td class="en">Flume</td></tr>
 <tr><td>Schedule and coordinate workflows (workflow management)</td><td class="en">Oozie</td></tr>
 <tr><td>Coordinate distributed services (coordination service)</td><td class="en">ZooKeeper</td></tr>
 <tr><td>Advanced analytics and AI (fast processing)</td><td class="en">Spark</td></tr></table>
 <h3>A Simple Selection Guide</h3>
 <p>What is your main goal? → Store data? <strong>Yes</strong> → HDFS · <strong>No</strong> → Process data at scale? Yes → MapReduce (or Spark) · No → Need SQL access? Yes → Hive · No → Ingest, integrate or manage workflows? Yes → Flume / Sqoop / Oozie / others. \"Use the right tool for the right problem!\"</p>
 <p><strong>Smart City Examples</strong>: traffic camera videos → HDFS · traffic analytics → MapReduce / Spark · urban reports → Hive · sensor data ingestion → Flume · municipal databases → Sqoop.</p>
 <h3>Pick the component</h3>
 <div class="drill" data-drill="pick"></div>`,
 example:"A typical exam question: \"a company wants to move its customers table from MySQL into Hadoop, analyse it with SQL, and run that analysis every day at 3\". Answer: Sqoop (transfer) + Hive (SQL) + Oozie (daily scheduling).",
 mistake:"Picking Spark for everything because it is \"faster\". Spark processes and analyses, but it doesn't store (that's HDFS), doesn't transfer from an RDBMS (that's Sqoop) and doesn't schedule workflows (that's Oozie). Each tool has its role.",
 linkback:"This table sums up every tool explained in parts 4 to 9.",
 q:{text:"The recommended component for \"Fast random access (NoSQL database)\":",opts:["HDFS","Hive","HBase","Pig"],correct:2,why:"Fast random access (NoSQL database) → HBase."}},

{id:"p11",title:"Cluster architecture, data flow and component interaction",
 idea:"Layers bottom to top: Cluster Nodes → HDFS → MapReduce → YARN → Hive/Pig/Spark → Users. Data flows: Ingestion (Flume/Sqoop) → Storage (HDFS) → Processing (MapReduce/Spark) → Access (Hive/HBase) → Decision Support.",
 body:`<h3>Hadoop Cluster Architecture (Layered View)</h3>
 <table><tr><th>Layer</th><th>Contents</th></tr>
 <tr><td>Users &amp; Applications</td><td>Analyst Tools · Business Intelligence · Data Science Tools · Custom Applications · Mobile Apps</td></tr>
 <tr><td>Data Access &amp; Processing Layer</td><td>Hive (SQL-like queries) · Pig (data processing) · Spark (advanced analytics) · Other Tools</td></tr>
 <tr><td>YARN: Resource Management Layer</td><td>Resource Allocation · Scheduling · Multi-User Support · Cluster Monitoring</td></tr>
 <tr><td>MapReduce: Distributed Processing Layer</td><td>Parallel Execution · Large-Scale Computation · Batch Processing · Works with HDFS</td></tr>
 <tr><td>HDFS: Distributed Storage Layer</td><td>Distributed File System · Stores Massive Datasets · Fault Tolerant · Horizontal Scalability</td></tr>
 <tr><td>Cluster Nodes (Commodity Hardware)</td><td>Scalable infrastructure · multiple machines · data stored in blocks · computing resources</td></tr></table>
 <p>Key architectural benefits: Scalability (add more nodes) · Reliability (fault-tolerant design) · Cost-Effective (commodity hardware) · Flexibility (multiple tools) · Ecosystem Integration.</p>
 <h3>Hadoop Data Flow Architecture</h3>
 <p>Smart City Data Sources → <strong>Data Ingestion</strong> (Flume: logs, sensors, events · Sqoop: relational databases) → <strong>Distributed Storage</strong> (HDFS: scalable, fault-tolerant) → <strong>Data Processing</strong> (MapReduce: batch · Spark: analytics and ML) → <strong>Data Access &amp; Analytics</strong> (Hive: SQL-like queries · HBase: fast data access for operational applications) → <strong>Decision Support &amp; Applications</strong> (dashboards, reports, AI models, smarter city services).</p>
 <p>In short: Data Collection → Data Ingestion → Storage → Processing → Analytics → Decisions.</p>
 <h3>Component Interaction Model</h3>
 <p>Flume (streaming ingestion) and Sqoop (database integration) bring data in → Hive, Pig and Spark run on YARN (resource management) → beneath YARN sit HDFS (distributed storage), MapReduce (batch processing) and HBase (NoSQL database) → and the <strong>Supporting Services</strong>, Oozie (workflow scheduling) and ZooKeeper (distributed coordination), serve them all.</p>`,
 example:"A traffic-camera frame's journey: Flume captures the event → it lands in HDFS → Spark counts vehicles overnight → the result goes to Hive for reports and to HBase so the app can show the street's status instantly → a dashboard in the control room. Oozie ran the steps in order, and ZooKeeper kept it all in sync.",
 mistake:"Getting the layer order wrong. Bottom to top: Hardware → HDFS → MapReduce → YARN → Hive/Pig/Spark. Note that in this figure MapReduce sits below YARN (YARN manages resources for MapReduce and others).",
 linkback:"This is the Data Pipeline from Lecture 03 (Sources → Ingest → Transform → Store → Analyze → Value), with Hadoop tool names.",
 q:{text:"In the Hadoop Data Flow Architecture, who does Data Ingestion?",opts:["Hive and HBase","Flume and Sqoop","MapReduce and Spark","HDFS"],correct:1,why:"Data Ingestion: Flume (logs, sensors, events) and Sqoop (relational databases)."}},

{id:"p12",title:"Traditional versus Hadoop, and vertical versus horizontal",
 idea:"Traditional is centralised (one server, scale up, limited fault tolerance). Hadoop is distributed (cluster, scale out, built-in fault tolerance). Scaling up hits a performance and cost limit; scaling out grows with the data.",
 body:`<h3>Traditional Systems vs Hadoop</h3>
 <table><tr><th>Feature</th><th>Traditional Systems (Centralized)</th><th>Hadoop (Distributed)</th></tr>
 <tr><td>Architecture</td><td>Centralized (Single Server)</td><td>Distributed (Cluster)</td></tr>
 <tr><td>Scaling</td><td>Vertical (Scale Up)</td><td>Horizontal (Scale Out)</td></tr>
 <tr><td>Fault Tolerance</td><td>Limited</td><td>Built-in</td></tr>
 <tr><td>Storage Growth</td><td>Restricted</td><td>Highly Expandable</td></tr>
 <tr><td>Data Types</td><td>Structured</td><td>Structured, Semi-structured, Unstructured</td></tr>
 <tr><td>Processing</td><td>Transaction-Oriented</td><td>Large-scale Analytics</td></tr>
 <tr><td>Cost Model</td><td>Expensive (High-end hardware)</td><td>Cost-effective (Commodity hardware)</td></tr>
 <tr><td>Best For</td><td>Small to medium datasets</td><td>Large-scale datasets (TB–PB+)</td></tr></table>
 <p>Traditional: <em>Struggles with Big Data Scale, Variety and Velocity</em>. Hadoop: <em>Designed for Big Data Challenges</em>.</p>
 <h3>Vertical vs Horizontal Scaling</h3>
 <table><tr><th></th><th>Vertical Scaling (Scale Up): Get a Bigger Server</th><th>Horizontal Scaling (Scale Out): Add More Servers</th></tr>
 <tr><td>Approach</td><td>Increase capacity of a single server</td><td>Increase capacity by adding more servers</td></tr>
 <tr><td>Method</td><td>Add more CPU, RAM, and storage</td><td>Add new nodes to the cluster</td></tr>
 <tr><td>Scalability</td><td>Limited (physical limits)</td><td>High (virtually unlimited)</td></tr>
 <tr><td>Cost</td><td>Expensive hardware</td><td>Cost-effective (commodity hardware)</td></tr>
 <tr><td>Management</td><td>Simpler</td><td>More complex (cluster management)</td></tr>
 <tr><td>Fault Tolerance</td><td>Single point of failure</td><td>Built-in redundancy</td></tr>
 <tr><td>Best For</td><td>Small to medium workloads</td><td>Large-scale data and analytics</td></tr>
 <tr><td>Example</td><td>Traditional databases, enterprise systems</td><td>Hadoop, distributed systems</td></tr></table>
 <p>Vertical: <em>Eventually reaches a performance and cost limit</em>. Horizontal: <em>Scales with your data and your needs</em>. \"A Smarter City Scales Out, Not Up.\"</p>`,
 example:"Vertical is selling your car for a bigger one every time the family grows: eventually there's nothing bigger than a bus, and every swap costs more. Horizontal is buying a second ordinary car alongside the first: no upper limit, and if one breaks down the other still runs.",
 mistake:"Thinking horizontal scaling has no downside. The table says Management: More complex (cluster management), which is why tools such as YARN and ZooKeeper exist.",
 linkback:"Scale Up/Scale Out is Lecture 00's table (Cost ∝ N^1.8 and NUMA), and Hadoop's design philosophy: Scale Out, Not Up.",
 q:{text:"According to the Vertical vs Horizontal table, management under horizontal scaling is:",opts:["Simpler","More complex (cluster management)","Not needed","A single point of failure"],correct:1,why:"Vertical: Management Simpler · Horizontal: More complex (cluster management)."}},

{id:"p13",title:"RDBMS versus Hadoop, and Hadoop versus Spark",
 idea:"RDBMS is for transactions (OLTP, ACID, structured, scale up). Hadoop is for large-scale analytics (OLAP, schema-on-read, scale out). Spark doesn't replace Hadoop: Hadoop is the foundation (storage and batch), Spark adds fast in-memory analytics and AI.",
 body:`<h3>RDBMS vs Hadoop Ecosystem</h3>
 <table><tr><th></th><th>RDBMS (Transactional and Operational Data)</th><th>Hadoop Ecosystem (Large-Scale Storage and Analytics)</th></tr>
 <tr><td>Data Type</td><td>Structured data</td><td>Structured, semi-structured, unstructured</td></tr>
 <tr><td>Data Volume</td><td>GB – TB scale</td><td>TB – PB scale</td></tr>
 <tr><td>Query Language</td><td>SQL-centric</td><td>Multiple tools (Hive, Pig, Spark)</td></tr>
 <tr><td>Primary Use</td><td>Transactions (<strong>OLTP</strong>)</td><td>Large-scale analytics (<strong>OLAP</strong>)</td></tr>
 <tr><td>Scaling Strategy</td><td>Vertical scaling (scale up)</td><td>Horizontal scaling (scale out)</td></tr>
 <tr><td>Schema</td><td>Known and fixed schema</td><td>Flexible schema (schema-on-read)</td></tr>
 <tr><td>Strengths</td><td>ACID, data consistency, real-time transactions</td><td>Scalability, fault tolerance, cost-effective storage, data variety</td></tr>
 <tr><td>Typical Examples</td><td>Oracle, MySQL, SQL Server, PostgreSQL</td><td>HDFS, MapReduce, YARN, Hive, Pig, HBase, Sqoop, Flume, Oozie, Spark</td></tr></table>
 <p><strong>Complementary Technologies</strong>: Different Problems. Different Strengths. Greater Value Together. <strong>Right Technology for the Right Problem: Integrate, Don't Replace.</strong> (RDBMS: banking, student information, inventory, ERP · Hadoop: traffic video analytics, IoT sensor data, social media streams, smart city analytics.)</p>
 <h3>Hadoop vs Spark (Preview)</h3>
 <table><tr><th></th><th>Hadoop: The Foundation for Big Data</th><th>Spark: High-Performance Analytics</th></tr>
 <tr><td>Focus</td><td>Complete ecosystem</td><td>Distributed processing engine</td></tr>
 <tr><td>Core Components</td><td>HDFS, MapReduce, YARN (and ecosystem tools)</td><td>Spark Core, SQL, Streaming, MLlib, GraphX</td></tr>
 <tr><td>Primary Role</td><td>Storage and batch processing</td><td>Fast analytics and data processing</td></tr>
 <tr><td>Storage</td><td>HDFS (distributed storage)</td><td>Uses HDFS, cloud storage, etc.</td></tr>
 <tr><td>Processing Model</td><td>MapReduce (batch-oriented)</td><td>In-memory processing</td></tr>
 <tr><td>Workload Type</td><td>Batch processing</td><td>Batch, real-time, interactive, machine learning</td></tr>
 <tr><td>Scalability</td><td>High (horizontal scaling)</td><td>High (in-memory, distributed)</td></tr>
 <tr><td>Best For</td><td>Large-scale data storage and processing</td><td>Advanced analytics, AI, real-time applications</td></tr>
 <tr><td>Lecture Coverage</td><td>Lecture 04 (overview), Lectures 05–06 (in depth)</td><td>Lecture 07 (in depth)</td></tr></table>
 <p><strong>Better Together</strong>: Shared Storage (HDFS) · Resource Management (YARN) · Integrated Ecosystem · End-to-End Analytics. <strong>Key Takeaway: Hadoop provides the foundation. Spark extends the capabilities.</strong></p>`,
 example:"A bank: your balance and transfers live in Oracle (RDBMS, OLTP, ACID is a must: money can't leave one account without reaching the other). Overnight, transactions are moved by Sqoop into Hadoop, and Spark analyses years of data for fraud patterns (OLAP). The two work together; one doesn't replace the other.",
 mistake:"Thinking Spark stores data or replaces Hadoop. The slide: Spark Storage = Uses HDFS, cloud storage. Spark needs somewhere to store data, usually HDFS, and runs on YARN.",
 linkback:"ACID and real-time transactions are the tax explained in Lecture 00 (ACID Concurrency Tax), and schema-on-read comes from the same lecture.",
 q:{text:"According to the slide, Spark's processing model is:",opts:["MapReduce (batch-oriented)","In-memory processing","Transaction-oriented","Schema-on-write"],correct:1,why:"Hadoop: MapReduce (batch-oriented) · Spark: In-memory processing."}},

{id:"p14",title:"The camera data calculation: why Hadoop is necessary",
 idea:"5,000 cameras × 2 GB an hour = 10 TB an hour = 240 TB a day = 7.2 PB a month. That exceeds any single server, so the answer is architectural, not a bigger server.",
 body:`<h3>Traffic Data Volume Calculation (Cameras Only)</h3>
 <p><strong>Smart City Data Sources</strong>: 5,000 Traffic Cameras (<strong>2 GB/hour each</strong>) · 50,000 Road Sensors · GPS Vehicles · Weather Stations · Mobile Applications · Social Media.</p>
 <table><tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
 <tr><td>Hourly Data Volume</td><td>5,000 cameras × 2 GB/hour = 10,000 GB/hour</td><td><strong>= 10 TB/hour</strong></td></tr>
 <tr><td>Daily Volume</td><td>10 TB × 24 hours</td><td><strong>= 240 TB/day</strong></td></tr>
 <tr><td>Monthly Volume (30 days)</td><td>240 TB × 30 days = 7,200 TB/month</td><td><strong>= 7.2 PB/month</strong></td></tr></table>
 <p><strong>Key Numbers (Cameras Only)</strong>: 10 TB per hour · 240 TB per day · 7.2 PB per month. And that excludes the additional data sources (50,000 sensors, GPS, weather, apps, social media). \"Massive Data. Real Impact. Smart City Systems Generate Petabytes of Data.\"</p>
 <h3>Why Hadoop Becomes Necessary</h3>
 <table><tr><th>Traditional Single-Server Approach (Not Practical)</th><th>Hadoop Distributed Cluster (Scalable, Fault-Tolerant, Cost-Effective)</th></tr>
 <tr><td>7.2 PB/month (camera data only) · exceeds single-server capacity · very high cost for larger hardware · single point of failure · processing is slow and limited → <strong>OVERLOADED</strong>. Vertical scaling has practical limits: bigger servers are not the solution.</td>
 <td>Horizontal Scaling (add more nodes) · Fault Tolerance (data replicated across nodes) · Cost-Effective (commodity hardware) · Parallel Processing (faster analytics) · Supports Future Growth. Distributed storage and processing turns Big Data challenges into opportunities.</td></tr></table>
 <div class="box idea"><strong>Big Data Challenges Require Architectural Solutions, Not Just Bigger Servers.</strong></div>`,
 example:"Compare with Lecture 2's calculation: there, 500 cameras × 2 GB <strong>a day</strong> = 1 TB/day. Here, 5,000 cameras × 2 GB <strong>an hour</strong> = 240 TB/day. Ten times the cameras × 24 times the rate = 240 times the data.",
 mistake:"Forgetting that the rate here is per hour, not per day. 2 GB/hour × 5,000 = 10 TB every hour. Multiplying straight by 30 is wrong: first ×24 (240 TB/day), then ×30 (7.2 PB/month).",
 linkback:"The same logic as Lecture 2's Volume calculation, with the same conclusion: one server is not enough, so distributed storage such as HDFS is needed.",
 q:{text:"5,000 cameras × 2 GB an hour. What is the daily volume?",opts:["10 TB","240 TB","7.2 PB","1 TB"],correct:1,why:"10 TB/hour × 24 = 240 TB/day. (And × 30 = 7.2 PB/month.)"}},

{id:"p15",title:"Trade-offs, Hadoop in industry, and its value",
 idea:"Hadoop's benefits: horizontal scaling, fault tolerance, lower cost, massive storage. Its costs: more complexity, coordination, management, and many tools to learn. Google, Amazon, Netflix and Uber use it.",
 body:`<h3>Engineering Challenges Solved by Hadoop</h3>
 <table><tr><th>Engineering Challenge</th><th>Hadoop Response</th></tr>
 <tr><td>Massive Data Storage</td><td>HDFS: distributed storage for massive datasets</td></tr>
 <tr><td>Large-Scale Processing</td><td>MapReduce: distributed processing across clusters</td></tr>
 <tr><td>Resource Sharing (multiple users)</td><td>YARN: resource management and job scheduling</td></tr>
 <tr><td>Data Ingestion (streams and logs)</td><td>Flume: collects and transports event data</td></tr>
 <tr><td>Database Integration</td><td>Sqoop: transfers data between RDBMS and Hadoop</td></tr>
 <tr><td>Workflow Automation</td><td>Oozie: workflow scheduling and automation</td></tr></table>
 <h3>Hadoop Engineering Trade-Offs</h3>
 <table><tr><th>Key Benefits</th><th>Key Trade-Offs</th></tr>
 <tr><td><ul><li>Horizontal Scaling: add nodes to increase capacity</li><li>Fault Tolerance: handles hardware failures</li><li>Lower Hardware Cost: commodity hardware</li><li>Massive Storage: TB to PB-scale data</li><li>Flexible Ecosystem: multiple tools for different needs</li><li>High Scalability: grows with data and users</li></ul></td>
 <td><ul><li>Added Complexity: more components to manage</li><li>More Coordination: requires cluster management</li><li>Larger Clusters: many nodes to maintain</li><li>Management Overhead: monitoring and administration</li><li>Component Diversity: different tools and learning effort</li><li>Learning Curve: requires new skills and mindset</li></ul></td></tr></table>
 <p>Engineering decisions: Weigh Options | Consider Context | Choose Wisely.</p>
 <h3>Hadoop in Industry</h3>
 <table><tr><th>Company</th><th>Challenge</th><th>Hadoop Solution</th><th>Business Value</th></tr>
 <tr><td class="en">Google</td><td>Process massive web and user data at scale</td><td>Distributed storage and large-scale processing</td><td>Global services and faster innovation</td></tr>
 <tr><td class="en">Amazon</td><td>Huge volumes of e-commerce data</td><td>Large-scale data storage and analytics</td><td>Improved customer experience and operations</td></tr>
 <tr><td class="en">Netflix</td><td>Streaming behaviour and content data</td><td>Distributed processing and analytics</td><td>Personalised recommendations and better content delivery</td></tr>
 <tr><td class="en">Uber</td><td>Real-time mobility and location data</td><td>Scalable storage and analytics platform</td><td>Efficient operations and improved ride experiences</td></tr>
 <tr><td class="en">Meta</td><td>Large-scale social media data</td><td>Distributed storage and data processing</td><td>Better products and targeted services</td></tr>
 <tr><td class="en">Alibaba</td><td>Massive e-commerce and user data</td><td>Large-scale distributed analytics</td><td>Business growth and customer engagement</td></tr></table>
 <h3>Business Value Generated by Hadoop</h3>
 <p>Better Decisions (from data to knowledge) · Scalable Analytics (from insight to opportunity) · Lower Storage Costs (from cost to efficiency) · Operational Insights (from monitoring to action) · Predictive Capabilities (from prediction to preparedness) · Service Improvement (from services to public value). Data → Analytics → Decisions → Public Value.</p>`,
 example:"A start-up with 50 GB of data: Hadoop would be needless complexity (a cluster, many tools, new skills), and PostgreSQL on one server is better. Hadoop wins once data reaches TB to PB and is varied.",
 mistake:"Listing only Hadoop's benefits in an \"evaluate Hadoop\" question. The slide states explicit trade-offs (complexity, coordination, management overhead, learning curve), and a complete answer covers both.",
 linkback:"This is Lecture 03's Engineering Trade-Offs idea: no one-size-fits-all.",
 q:{text:"Which of these is one of Hadoop's Key Trade-Offs on the slide?",opts:["Fault Tolerance","Lower Hardware Cost","Learning Curve","Horizontal Scaling"],correct:2,why:"Trade-offs: Added Complexity · More Coordination · Larger Clusters · Management Overhead · Component Diversity · Learning Curve. The rest are benefits."}},

{id:"p16",title:"The smart city Hadoop architecture, and the summary",
 idea:"A full pipeline: Sources → Ingestion (Flume/Sqoop) → Storage (HDFS) → Processing (MapReduce/Spark) → Access (Hive/HBase) → Decision Support. Hadoop solves storage and processing with a specialised ecosystem; the next lecture covers HDFS in depth.",
 body:`<h3>Smart City Hadoop Architecture</h3>
 <p>Smart city data sources (traffic cameras, IoT sensors, GPS, smart parking, weather, mobile apps, social media, municipal systems) → batch + streaming data → <strong>Hadoop Ecosystem for Smart City</strong> (Store · Process · Analyze · Enable Smarter Decisions):</p>
 <ul><li>Users &amp; Applications: city analysts, data scientists, engineers, decision makers, citizen portals.</li>
 <li>Analytics &amp; Processing Layer: Hive (SQL-like analytics) · Pig (data processing) · Spark (advanced analytics &amp; AI).</li>
 <li>Resource Management Layer: YARN (resource allocation | job scheduling | cluster management).</li>
 <li>Storage Layer: HDFS (distributed storage for massive datasets).</li>
 <li>Infrastructure Layer: cluster nodes (commodity hardware): scalable, fault tolerant, cost effective, expandable.</li></ul>
 <p>Smart city applications &amp; outcomes: Traffic Intelligence · City Dashboards · Infrastructure Planning · Public Safety. \"Hadoop Powers Intelligent, Sustainable, and Connected Urban Services.\"</p>
 <h3>End-to-End Smart City Data Pipeline</h3>
 <p>1. Data Sources → 2. Data Ingestion (Flume: streaming data · Sqoop: import from relational databases) → 3. Storage Layer (HDFS: scalable, fault-tolerant) → 4. Processing Layer (MapReduce: batch · Spark: high-performance analytics and ML) → 5. Data Access &amp; Analytics (Hive: SQL-like queries · HBase: fast data access for operational use) → 6. Decision Support (traffic intelligence, predictive analytics, operational dashboards, alert systems). \"Integrated Data. Smarter Decisions. Better Cities.\"</p>
 <h3>Summary: Key Takeaways</h3>
 <ul><li>Hadoop solves big data storage and processing challenges.</li><li>Built on distributed computing and clusters.</li><li>An ecosystem of specialised tools for different needs.</li><li>Provides scalability, fault tolerance and cost efficiency.</li><li>Widely adopted in industry and smart city applications.</li><li>Prepares the foundation for HDFS, MapReduce and advanced analytics.</li></ul>
 <p><strong>Key Terms</strong>: Hadoop · HDFS · MapReduce · YARN · Hive · Pig · HBase · Sqoop · Flume · Oozie · ZooKeeper · Spark. <strong>Big Picture</strong>: Data → Information → Knowledge → Decision → Value.</p>
 <h3>Exercises (from the slide)</h3>
 <ol><li>Define the Hadoop ecosystem and its purpose.</li>
 <li>Compare HDFS and HBase. When would you use each?</li>
 <li>Explain the role of YARN in resource management.</li>
 <li>Identify the purpose of Flume and Sqoop in data ingestion.</li>
 <li>Choose appropriate Hadoop components for a Smart City scenario.</li></ol>
 <p><strong>Laboratory Preparation</strong>: review distributed computing concepts · understand cluster computing architecture · explore the Hadoop ecosystem overview · get familiar with the Linux environment · prepare for the HDFS hands-on lab.</p>
 <p><strong>Next Lecture: Lecture 05 – HDFS</strong>: HDFS architecture in detail · data storage model · blocks and replication · fault tolerance mechanisms · hands-on laboratory exercises.</p>`,
 example:"An answer to exercise 2 (HDFS vs HBase): HDFS is a file system for massive storage and sequential reads (write once, read many), suited to camera video and batch analysis. HBase is a NoSQL database on top of HDFS for fast random reads and writes, suited to checking one sensor's status right now.",
 mistake:"Mixing up the lecture order: the last slide says Lecture 05 = HDFS, Lecture 06 = MapReduce, Lecture 07 = Spark, slightly different from Lecture 03's map. Go with this lecture's last slide.",
 linkback:"The end-to-end pipeline here applies Lecture 03 (acquisition, integration and pipelines) with Hadoop tools: Flume and Sqoop do acquisition, and HDFS is the data lake.",
 q:{text:"In the End-to-End Smart City Data Pipeline, which stage includes HBase?",opts:["Data Ingestion","Storage Layer","Processing Layer","Data Access & Analytics"],correct:3,why:"5. Data Access & Analytics: Hive (SQL-like queries) and HBase (fast data access for operational use)."}}
];

const LECTURE={
key:"big-data/04",
title:"Big Data - Lecture 04",
course:{ar:"Big Data",en:"Big Data"},
number:4,
meta:{
 ar:{title:"مذاكرة Big Data · Lecture 04",
     sub:"Hadoop Ecosystem · INF3101 · Dr. Mohammed Al-Gunaid · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">INF3101 Lecture 04: Hadoop Ecosystem</span> (Dr. Mohammed Al-Gunaid, ECU).'},
 en:{title:"Big Data · Lecture 04",
     sub:"Hadoop Ecosystem · INF3101 · Dr. Mohammed Al-Gunaid · study guide",
     foot:'All content comes from the <span class="en">INF3101 Lecture 04: Hadoop Ecosystem</span> slides (Dr. Mohammed Al-Gunaid, ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 ingest:{choices:[{v:"H",label:"HBase"},{v:"S",label:"Sqoop"},{v:"F",label:"Flume"}],
  ar:[
   {t:"نقل جدول العملاء من Oracle لـ HDFS كل ليلة.",a:"S",why:"Sqoop: transfer data between RDBMS and Hadoop."},
   {t:"جمع logs السيرفرات اللي بتتولد كل ثانية وتوصيلها لـ HDFS.",a:"F",why:"Flume: collecting log data and streaming data."},
   {t:"تطبيق محتاج يعرف قراءة حساس معين دلوقتي في ملّي ثانية.",a:"H",why:"HBase: fast random read/write، real-time."},
   {t:"تصدير نتايج التحليل من Hadoop لـ MySQL عشان تطبيق الشركة.",a:"S",why:"Sqoop بيعمل export كمان (from Hadoop)."},
   {t:"Source ← Channel ← Sink من كاميرات المرور لـ HDFS.",a:"F",why:"ده Flume Architecture."}],
  en:[
   {t:"Moving the customers table from Oracle into HDFS every night.",a:"S",why:"Sqoop: transfers data between RDBMS and Hadoop."},
   {t:"Collecting server logs generated every second and delivering them to HDFS.",a:"F",why:"Flume: collecting log and streaming data."},
   {t:"An app needs one sensor's current reading within milliseconds.",a:"H",why:"HBase: fast random read/write, real time."},
   {t:"Exporting analysis results from Hadoop into MySQL for the company's app.",a:"S",why:"Sqoop also exports (from Hadoop)."},
   {t:"Source → Channel → Sink from traffic cameras into HDFS.",a:"F",why:"That is the Flume architecture."}]},
 pick:{choices:[{v:"HDFS",label:"HDFS"},{v:"MR",label:"MapReduce"},{v:"YARN",label:"YARN"},{v:"Hive",label:"Hive"},{v:"Pig",label:"Pig"},{v:"Oozie",label:"Oozie"},{v:"ZK",label:"ZooKeeper"},{v:"Spark",label:"Spark"}],
  ar:[
   {t:"تخزين فيديوهات كاميرات المرور.",a:"HDFS",why:"Store large volumes → HDFS."},
   {t:"محلل عايز يكتب SELECT ... GROUP BY على داتا المرور.",a:"Hive",why:"Run SQL-like queries → Hive."},
   {t:"تشغيل ingest ثم تنضيف ثم تحليل ثم تقرير كل يوم بالترتيب.",a:"Oozie",why:"Schedule and coordinate workflows → Oozie."},
   {t:"تدريب موديل ML يتوقع الزحمة بسرعة in-memory.",a:"Spark",why:"Advanced analytics and AI → Spark."},
   {t:"توزيع CPU والرامات على فرق المحللين والمهندسين اللي شغالين على نفس الـ cluster.",a:"YARN",why:"Manage cluster resources → YARN."},
   {t:"اختيار leader بين السيرفرات وحفظ الـ configuration.",a:"ZK",why:"Coordinate distributed services → ZooKeeper."},
   {t:"كتابة script بـ Pig Latin لفلترة وتجميع الـ logs.",a:"Pig",why:"Data transformation (high-level processing) → Pig."},
   {t:"معالجة batch لكل سجلات السنة بالتوازي (الطريقة الكلاسيكية).",a:"MR",why:"Process large datasets (batch computation) → MapReduce."}],
  en:[
   {t:"Storing traffic camera video.",a:"HDFS",why:"Store large volumes → HDFS."},
   {t:"An analyst wants to write SELECT … GROUP BY over traffic data.",a:"Hive",why:"Run SQL-like queries → Hive."},
   {t:"Running ingest, then cleaning, then analysis, then a report every day, in order.",a:"Oozie",why:"Schedule and coordinate workflows → Oozie."},
   {t:"Training an ML model to predict congestion quickly, in memory.",a:"Spark",why:"Advanced analytics and AI → Spark."},
   {t:"Sharing CPU and memory between analyst and engineering teams on the same cluster.",a:"YARN",why:"Manage cluster resources → YARN."},
   {t:"Electing a leader among servers and storing configuration.",a:"ZK",why:"Coordinate distributed services → ZooKeeper."},
   {t:"Writing a Pig Latin script to filter and group logs.",a:"Pig",why:"Data transformation (high-level processing) → Pig."},
   {t:"Batch-processing a whole year of records in parallel (the classic way).",a:"MR",why:"Process large datasets (batch computation) → MapReduce."}]}
},

final:{
ar:[
 {text:"تعريف Cluster في المحاضرة:",opts:["سيرفر واحد قوي جداً","مجموعة أجهزة متوصلة بتشتغل كنظام واحد عشان قدرة حسابية وتخزين واعتمادية أعلى","قاعدة بيانات NoSQL","أداة لجدولة الـ jobs"],correct:1,part:"p2",why:"A cluster is a group of interconnected computers that work together as a single system."},
 {text:"أنهي جملة صح حسب Key Takeaways بتاعة Hadoop؟",opts:["Hadoop is a database","Hadoop is Big Data itself","Hadoop is an ecosystem","Hadoop needs expensive servers"],correct:2,part:"p3",why:"Hadoop is not a database · not Big Data itself · Hadoop is an ecosystem."},
 {text:"المكونات الـ Core التلاتة لـ Hadoop:",opts:["Hive, Pig, Spark","HDFS, YARN, MapReduce","Flume, Sqoop, Oozie","HBase, ZooKeeper, Hive"],correct:1,part:"p4",why:"Core Hadoop Platform: HDFS (storage)، YARN (resource management)، MapReduce (processing)."},
 {text:"الـ DataNode في HDFS:",opts:["Manages file system metadata","Stores data blocks","Schedules jobs","Runs SQL queries"],correct:1,part:"p5",why:"NameNode: metadata · DataNode: stores data blocks."},
 {text:"YARN اختصار لـ:",opts:["Yet Another Resource Negotiator","Your Application Resource Node","Yet Another Reduce Node","YARN Allocates Real Nodes"],correct:0,part:"p6",why:"YARN: Yet Another Resource Negotiator."},
 {text:"في YARN، مين بيدير موارد الـ node الواحدة (CPU، Memory، Disk، Network)؟",opts:["ResourceManager","NodeManager","NameNode","Oozie"],correct:1,part:"p6",why:"ResourceManager: global · NodeManager: manages node resources."},
 {text:"Hive بيستخدم لغة:",opts:["Pig Latin","HiveQL (SQL-like)","Java بس","Python بس"],correct:1,part:"p7",why:"HiveQL (SQL-like) → Hive."},
 {text:"HBase هي:",opts:["Column-oriented NoSQL database built on top of HDFS","Relational database","Workflow scheduler","File transfer tool"],correct:0,part:"p8",why:"distributed, scalable, column-oriented NoSQL database built on top of HDFS."},
 {text:"Flume Architecture بالترتيب:",opts:["Sink → Channel → Source","Source → Channel → Sink","Channel → Source → Sink","Source → Sink → Channel"],correct:1,part:"p8",why:"Source (collects) → Channel (buffers) → Sink (delivers)."},
 {text:"في مثال Oozie (Daily Traffic Analytics)، الخطوة الساعة 02:00:",opts:["Ingest Data (Flume)","Clean & Transform (Pig)","Traffic Analysis (Spark)","Generate Reports (Hive)"],correct:2,part:"p9",why:"00:00 Flume · 01:00 Pig · 02:00 Spark · 03:00 Hive · 04:00 Dashboard."},
 {text:"\"Transfer data from/to RDBMS\" المكون الموصى بيه:",opts:["Flume","Sqoop","Oozie","HBase"],correct:1,part:"p10",why:"Transfer data from/to RDBMS (database integration) → Sqoop."},
 {text:"حسب جدول Traditional vs Hadoop، Processing في التقليدي:",opts:["Large-scale Analytics","Transaction-Oriented","Batch only","In-memory"],correct:1,part:"p12",why:"Traditional: Transaction-Oriented · Hadoop: Large-scale Analytics."},
 {text:"RDBMS Primary Use حسب السلايد:",opts:["OLAP","OLTP","Streaming","ML"],correct:1,part:"p13",why:"RDBMS: Transactions (OLTP) · Hadoop: Large-scale analytics (OLAP)."},
 {text:"\"Hadoop provides the foundation. Spark ___\":",opts:["replaces it","extends the capabilities","stores the data","schedules the workflows"],correct:1,part:"p13",why:"Key Takeaway: Hadoop provides the foundation. Spark extends the capabilities."},
 {text:"5,000 كاميرا × 2 GB/hour. الحجم في الشهر (30 يوم):",opts:["240 TB","720 TB","7.2 PB","72 PB"],correct:2,part:"p14",why:"10 TB/hour × 24 = 240 TB/day × 30 = 7,200 TB = 7.2 PB/month."},
 {text:"أنهي واحدة من Key Benefits لـ Hadoop (مش trade-off)؟",opts:["Management Overhead","Component Diversity","Fault Tolerance","Learning Curve"],correct:2,part:"p15",why:"Benefits: Horizontal Scaling، Fault Tolerance، Lower Hardware Cost، Massive Storage، Flexible Ecosystem، High Scalability."}],
en:[
 {text:"The lecture's definition of a cluster:",opts:["One very powerful server","A group of interconnected computers working as one system for more computing power, storage and reliability","A NoSQL database","A job-scheduling tool"],correct:1,part:"p2",why:"A cluster is a group of interconnected computers that work together as a single system."},
 {text:"Which statement is right according to Hadoop's Key Takeaways?",opts:["Hadoop is a database","Hadoop is Big Data itself","Hadoop is an ecosystem","Hadoop needs expensive servers"],correct:2,part:"p3",why:"Hadoop is not a database · not Big Data itself · Hadoop is an ecosystem."},
 {text:"Hadoop's three core components:",opts:["Hive, Pig, Spark","HDFS, YARN, MapReduce","Flume, Sqoop, Oozie","HBase, ZooKeeper, Hive"],correct:1,part:"p4",why:"Core Hadoop Platform: HDFS (storage), YARN (resource management), MapReduce (processing)."},
 {text:"An HDFS DataNode:",opts:["Manages file system metadata","Stores data blocks","Schedules jobs","Runs SQL queries"],correct:1,part:"p5",why:"NameNode: metadata · DataNode: stores data blocks."},
 {text:"YARN stands for:",opts:["Yet Another Resource Negotiator","Your Application Resource Node","Yet Another Reduce Node","YARN Allocates Real Nodes"],correct:0,part:"p6",why:"YARN: Yet Another Resource Negotiator."},
 {text:"In YARN, who manages a single node's resources (CPU, memory, disk, network)?",opts:["ResourceManager","NodeManager","NameNode","Oozie"],correct:1,part:"p6",why:"ResourceManager: global · NodeManager: manages node resources."},
 {text:"Hive's language is:",opts:["Pig Latin","HiveQL (SQL-like)","Java only","Python only"],correct:1,part:"p7",why:"HiveQL (SQL-like) → Hive."},
 {text:"HBase is:",opts:["A column-oriented NoSQL database built on top of HDFS","A relational database","A workflow scheduler","A file transfer tool"],correct:0,part:"p8",why:"A distributed, scalable, column-oriented NoSQL database built on top of HDFS."},
 {text:"The Flume architecture in order:",opts:["Sink → Channel → Source","Source → Channel → Sink","Channel → Source → Sink","Source → Sink → Channel"],correct:1,part:"p8",why:"Source (collects) → Channel (buffers) → Sink (delivers)."},
 {text:"In the Oozie example (Daily Traffic Analytics), the 02:00 step is:",opts:["Ingest Data (Flume)","Clean & Transform (Pig)","Traffic Analysis (Spark)","Generate Reports (Hive)"],correct:2,part:"p9",why:"00:00 Flume · 01:00 Pig · 02:00 Spark · 03:00 Hive · 04:00 Dashboard."},
 {text:"The recommended component for \"Transfer data from/to RDBMS\":",opts:["Flume","Sqoop","Oozie","HBase"],correct:1,part:"p10",why:"Transfer data from/to RDBMS (database integration) → Sqoop."},
 {text:"According to the Traditional vs Hadoop table, traditional processing is:",opts:["Large-scale Analytics","Transaction-Oriented","Batch only","In-memory"],correct:1,part:"p12",why:"Traditional: Transaction-Oriented · Hadoop: Large-scale Analytics."},
 {text:"The RDBMS primary use on the slide:",opts:["OLAP","OLTP","Streaming","ML"],correct:1,part:"p13",why:"RDBMS: Transactions (OLTP) · Hadoop: Large-scale analytics (OLAP)."},
 {text:"\"Hadoop provides the foundation. Spark ___\":",opts:["replaces it","extends the capabilities","stores the data","schedules the workflows"],correct:1,part:"p13",why:"Key Takeaway: Hadoop provides the foundation. Spark extends the capabilities."},
 {text:"5,000 cameras × 2 GB/hour. What is the monthly volume (30 days)?",opts:["240 TB","720 TB","7.2 PB","72 PB"],correct:2,part:"p14",why:"10 TB/hour × 24 = 240 TB/day × 30 = 7,200 TB = 7.2 PB/month."},
 {text:"Which is one of Hadoop's Key Benefits (not a trade-off)?",opts:["Management Overhead","Component Diversity","Fault Tolerance","Learning Curve"],correct:2,part:"p15",why:"Benefits: Horizontal Scaling, Fault Tolerance, Lower Hardware Cost, Massive Storage, Flexible Ecosystem, High Scalability."}]
},

keyPoints:{
ar:[
 "Hadoop = open-source framework لتخزين ومعالجة داتا ضخمة على clusters. مش database ومش Big Data نفسها، هو ecosystem.",
 "Design Philosophy: Scale Out Not Up · Expect Hardware Failures · Move Compute Close to Data · Commodity Hardware · Parallel · Open.",
 "Core 3 طبقات: HDFS (storage) · MapReduce (processing) · YARN (resource management).",
 "HDFS: NameNode = metadata (أسماء، أماكن blocks، صلاحيات) · DataNode = الـ blocks نفسها.",
 "MapReduce: Map ← Shuffle & Sort (group same keys) ← Reduce. YARN: ResourceManager (global) + NodeManager (لكل node).",
 "Hive = SQL (HiveQL) · Pig = Pig Latin · HBase = NoSQL fast random access · Sqoop = RDBMS ↔ Hadoop · Flume = Source→Channel→Sink للـ logs/streams · Oozie = workflows · ZooKeeper = coordination/leader election · Spark = in-memory analytics و AI.",
 "RDBMS: OLTP، ACID، fixed schema، scale up · Hadoop: OLAP، schema-on-read، scale out. Integrate, Don't Replace.",
 "5,000 كاميرا × 2 GB/hour = 10 TB/hour = 240 TB/day = 7.2 PB/month → architectural solutions, not bigger servers."],
en:[
 "Hadoop = an open-source framework for storing and processing huge data on clusters. Not a database and not Big Data itself: an ecosystem.",
 "Design philosophy: Scale Out Not Up · Expect Hardware Failures · Move Compute Close to Data · Commodity Hardware · Parallel · Open.",
 "The core's three layers: HDFS (storage) · MapReduce (processing) · YARN (resource management).",
 "HDFS: NameNode = metadata (names, block locations, permissions) · DataNode = the blocks themselves.",
 "MapReduce: Map → Shuffle & Sort (group same keys) → Reduce. YARN: ResourceManager (global) + NodeManager (per node).",
 "Hive = SQL (HiveQL) · Pig = Pig Latin · HBase = NoSQL fast random access · Sqoop = RDBMS ↔ Hadoop · Flume = Source→Channel→Sink for logs/streams · Oozie = workflows · ZooKeeper = coordination/leader election · Spark = in-memory analytics and AI.",
 "RDBMS: OLTP, ACID, fixed schema, scale up · Hadoop: OLAP, schema-on-read, scale out. Integrate, Don't Replace.",
 "5,000 cameras × 2 GB/hour = 10 TB/hour = 240 TB/day = 7.2 PB/month → architectural solutions, not bigger servers."]
},

glossary:[
 ["Distributed Computing","أجهزة كتير بتشتغل كنظام واحد","Multiple computers working as one system"],
 ["Cluster","مجموعة أجهزة متوصلة بتشتغل مع بعض كنظام واحد","A group of interconnected computers working as a single system"],
 ["Master / Worker Node","الـ master بيدير ويوزع، والـ workers بتخزن وتنفذ","The master manages and schedules; workers store and execute"],
 ["Commodity hardware","أجهزة عادية رخيصة","Ordinary, inexpensive machines"],
 ["Hadoop","open-source framework لتخزين ومعالجة داتا ضخمة على clusters","An open-source framework to store and process huge data on clusters"],
 ["HDFS","نظام ملفات موزع بيقسم الملفات لـ blocks على DataNodes","A distributed file system splitting files into blocks across DataNodes"],
 ["NameNode","بيدير الـ metadata: أسماء الملفات وأماكن الـ blocks والصلاحيات","Manages metadata: file names, block locations, permissions"],
 ["DataNode","بيخزن الـ data blocks","Stores the data blocks"],
 ["MapReduce","معالجة batch موزعة: Map ← Shuffle & Sort ← Reduce","Distributed batch processing: Map → Shuffle & Sort → Reduce"],
 ["YARN","Yet Another Resource Negotiator: إدارة موارد الـ cluster وجدولة الـ jobs","Yet Another Resource Negotiator: cluster resource management and job scheduling"],
 ["ResourceManager / NodeManager","مدير الموارد العام / مدير موارد كل node","Global resource manager / per-node resource manager"],
 ["Hive / HiveQL","data warehousing بـ SQL-like على Hadoop","SQL-like data warehousing on Hadoop"],
 ["Pig / Pig Latin","منصة scripting عالية المستوى لتحويل الداتا","A high-level scripting platform for data transformation"],
 ["HBase","NoSQL column-oriented فوق HDFS، قراءة/كتابة عشوائية سريعة","Column-oriented NoSQL on HDFS with fast random read/write"],
 ["Sqoop","نقل الداتا بين RDBMS و Hadoop (import/export)","Transfers data between RDBMS and Hadoop (import/export)"],
 ["Flume","جمع ونقل event data (logs، sensors): Source ← Channel ← Sink","Collects and moves event data (logs, sensors): Source → Channel → Sink"],
 ["Oozie","جدولة وتنسيق الـ workflows","Workflow scheduling and coordination"],
 ["ZooKeeper","خدمة تنسيق موزعة: configuration، sync، leader election","A distributed coordination service: configuration, sync, leader election"],
 ["Spark","محرك معالجة موزع in-memory للتحليل والـ ML والـ streaming","A distributed in-memory engine for analytics, ML and streaming"],
 ["OLTP / OLAP","معاملات تشغيلية / تحليل ضخم","Online transaction processing / online analytical processing"]
],

tables:[
 {title:{ar:"المكون المناسب لكل احتياج",en:"The right component for each need"},head:{ar:["الاحتياج","المكون"],en:["Need","Component"]},en:[1],
  rows:[["Store large volumes","HDFS"],["Batch processing","MapReduce"],["Cluster resources","YARN"],["SQL-like queries","Hive"],["Data transformation","Pig"],["Fast random access (NoSQL)","HBase"],["RDBMS ↔ Hadoop","Sqoop"],["Streaming and log ingestion","Flume"],["Workflows","Oozie"],["Coordination","ZooKeeper"],["Advanced analytics and AI","Spark"]]},
 {title:{ar:"حسبة الكاميرات (5,000 × 2 GB/ساعة)",en:"The camera calculation (5,000 × 2 GB/hour)"},head:{ar:["المقياس","القيمة"],en:["Measure","Value"]},
  rows:[[{ar:"في الساعة",en:"Per hour"},"10 TB"],[{ar:"في اليوم",en:"Per day"},"240 TB"],[{ar:"في الشهر",en:"Per month"},"7.2 PB"]]}
]
};
