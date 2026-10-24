/* Big Data · Section 2 (Lab 2) · Spark for Big Data
   Source: "Section 2/Lab_2.pptx" (30 slides with speaker notes) + "Section 2/Lab_2.ipynb". */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"ليه محتاجين Big Data أصلاً",
 idea:"Big Data = داتا كبيرة أو سريعة أو متلخبطة لدرجة إن جهاز واحد عادي مش قادر يخزنها أو يعالجها في وقت معقول. الحل: نقسم الداتا والشغل على cluster ونشتغل بالتوازي.",
 body:`<p><strong>What is Big Data?</strong> <span class="en">Data so large, fast or messy that one normal computer cannot store or process it in reasonable time.</span></p>
 <p>مثال السلايد: ملف Excel فيه 10,000 صف سهل. كل بوستات Facebook، أو كل عمليات الكروت البنكية في مصر في يوم واحد، لأ.</p>
 <table><tr><th>Traditional processing</th><th>Big Data approach</th></tr>
 <tr><td>جهاز واحد، database واحدة. لما الداتا تكبر: بطء، الرامات أو الديسك يخلصوا، أو يقع.</td><td>قسّم الداتا والشغل على أجهزة كتير (<span class="en">cluster</span>) وشغّلهم بالتوازي. الفكرة: workers كتير شايلين شغلانة واحدة ضخمة بدل worker واحد بيعمل كل حاجة.</td></tr></table>
 <h3>The 3 Vs</h3>
 <table><tr><th>V</th><th>معناها</th><th>مثال السلايد</th></tr>
 <tr><td class="en">Volume</td><td>How MUCH data: terabytes و petabytes</td><td>كل الصور اللي بتترفع على Instagram</td></tr>
 <tr><td class="en">Velocity</td><td>How FAST data arrives: لازم تتعالج بسرعة، أحياناً live</td><td>عمليات الكروت اللي بتتفحص للـ fraud في ثواني</td></tr>
 <tr><td class="en">Variety</td><td>How DIFFERENT the data is: جداول، نص، صور، logs، فيديو</td><td>تويتة مقابل جدول بنك</td></tr></table>
 <p>فيه Vs تانية (زي <span class="en">Veracity</span> = جودة الداتا)، بس التلاتة دول كفاية للـ lab.</p>`,
 example:"زي نقل عفش شقة كاملة: شخص واحد (جهاز واحد) هياخد أسبوع وممكن ضهره يتقطع. 10 عمال (cluster) كل واحد شايل حاجة، بيخلصوا في ساعتين.",
 mistake:"افتكار إن Big Data معناها حجم كبير بس. ملاحظات المعيد: الحجم جزء، المشكلة إن الطريقة التقليدية (جهاز واحد) مبقتش كافية، سواء بسبب الحجم أو السرعة أو التنوع. ومش لازم التلاتة يتحققوا مع بعض: Velocity عالية لوحدها ممكن تحتاج Big Data tools.",
 linkback:"الـ Lab 01 قاس ده بالأرقام: شهر تاكسي واحد 472 MB رامات، ومليار رحلة محتاجة حوالي 131 GB. ده سبب الـ cluster.",
 q:{text:"حسب ملاحظات المعيد، لازم التلات Vs يتحققوا مع بعض عشان نحتاج Big Data tools؟",opts:["أيوه، لازم التلاتة","لأ، واحدة بس ممكن تكفي (زي Velocity عالية)","لازم Volume بس","لازم Variety و Volume"],correct:1,why:"Students May Ask: لازم الـ 3 يتحققوا مع بعض؟ Answer: لأ، لو واحدة بس مشكلة ممكن تحتاج Big Data tools."}},

{id:"p2",title:"خريطة أدوات الـ Big Data",
 idea:"مفيش أداة واحدة بتعمل كل حاجة، فيه ecosystem: كل أداة ليها دور (تخزين، نقل، معالجة، استعلام).",
 body:`<table><tr><th>الأداة</th><th>الدور</th></tr>
 <tr><td class="en">Hadoop</td><td>Platform: HDFS storage + MapReduce processing across a cluster.</td></tr>
 <tr><td class="en">Apache Spark</td><td>Fast engine for batch, streaming, SQL and ML.</td></tr>
 <tr><td class="en">Apache Kafka</td><td>Message pipeline: moves live data streams between systems.</td></tr>
 <tr><td class="en">Apache Storm</td><td>Real-time processing of events as they arrive.</td></tr>
 <tr><td class="en">Apache Flink</td><td>Stream-first processing engine, also supports batch.</td></tr>
 <tr><td class="en">Apache Hive</td><td>SQL-like queries over data stored in Hadoop.</td></tr>
 <tr><td class="en">Apache HBase</td><td>NoSQL database for fast reads/writes on huge tables.</td></tr></table>
 <p><strong>Different tools, different roles</strong>: storage، messaging، processing، querying.</p>
 <p>من ملاحظات المعيد: Kafka زي خط نقل بيوصّل الداتا اللايف من مكان لمكان، <strong>مش بيحللها</strong>. Storm و Flink بيعالجوا الأحداث وقت وصولها.</p>`,
 example:"زي سلسلة مطاعم: Kafka هو عربية التوصيل اللي بتنقل الخامات، HDFS هو المخزن، Spark هو المطبخ اللي بيطبخ، Hive هو الكاشير اللي بيرد على سؤالك بلغة سهلة (SQL).",
 mistake:"Spark مقابل Kafka: ملاحظات المعيد بتقول Kafka بينقل ويخزّن الـ stream مؤقتاً، و Spark بيعالج الداتا. الاتنين مش بدايل لبعض، وبيشتغلوا مع بعض كتير.",
 linkback:"Hadoop و Hive و HBase و Kafka و Flink كلهم اتشرحوا في Lecture 04 و Lecture 2 (Key Technologies للـ Velocity).",
 q:{text:"أنهي أداة شغلتها \"Message pipeline: moves live data streams between systems\"؟",opts:["Apache Hive","Apache Kafka","Apache HBase","Hadoop"],correct:1,why:"Kafka: message pipeline بينقل الـ streams، مش بيحللها."}},

{id:"p3",title:"Hadoop و Spark مش منافسين",
 idea:"Hadoop ecosystem فيه تخزين (HDFS) ومعالجة (MapReduce) وإدارة موارد (YARN). Spark engine معالجة بس، ملهوش تخزين، وبيقدر يشتغل فوق Hadoop: HDFS بيخزن و Spark بيحسب.",
 body:`<table><tr><th>Hadoop (ecosystem)</th><th>Spark (processing engine)</th></tr>
 <tr><td><ul><li><span class="en">HDFS</span>: distributed storage.</li><li><span class="en">MapReduce</span>: processing that <strong>writes intermediate results to disk</strong>.</li><li><span class="en">YARN</span>: resource manager.</li></ul></td>
 <td><ul><li>Computes on data across a cluster.</li><li><strong>Keeps data in memory</strong> when possible.</li><li><strong>Has no storage of its own</strong>: reads from HDFS، S3، Azure Storage...</li></ul></td></tr></table>
 <div class="box idea">Spark can run on top of Hadoop: <strong>HDFS stores, Spark computes</strong>.</div>
 <p>ملاحظات المعيد: الغلط الشائع إن Hadoop و Spark منافسين. Spark بيستبدل <strong>MapReduce بس</strong>، مش Hadoop كله. وممكن يقرا من HDFS ويشتغل على cluster بتاع Hadoop (YARN).</p>`,
 example:"زي مطبخ مطعم: Hadoop هو المطعم كله (المخزن، الطباخ القديم، المدير). Spark طباخ جديد أسرع بيشتغل في نفس المطعم وبياخد من نفس المخزن (HDFS). الطباخ الجديد بدّل الطباخ القديم (MapReduce)، مش المطعم.",
 mistake:"\"لو بستخدم Spark مش محتاج Hadoop؟\" الإجابة في الملاحظات: مش لازم. تقدر تشغّله لوحده أو مع S3 أو YARN. وفي الـ lab نفسه هنشتغل على Colab من غير Hadoop خالص. بس Spark لوحده ملوش تخزين، لازم يقرا من مكان.",
 linkback:"Lecture 04 قالت نفس الكلام: Hadoop provides the foundation. Spark extends the capabilities. و Spark Storage = Uses HDFS, cloud storage.",
 q:{text:"إيه الفرق الأساسي في المعالجة بين MapReduce و Spark حسب السلايد؟",opts:["MapReduce بيستخدم SQL و Spark لأ","MapReduce بيكتب النتايج الوسيطة على الديسك، و Spark بيحتفظ بالداتا في الرامات لما يقدر","Spark بيخزن الداتا و MapReduce لأ","مفيش فرق"],correct:1,why:"MapReduce: processing that writes intermediate results to disk. Spark: keeps data in memory when possible."}},

{id:"p4",title:"ليه Spark بالذات في الـ lab ده",
 idea:"Spark سريع (in-memory)، engine واحد لكل حاجة، سهل (DataFrames و Python)، scalable (نفس الكود على لابتوب أو cluster)، بيتكامل مع غيره، وبيشتغل على Colab.",
 body:`<table><tr><th>الميزة</th><th>معناها</th></tr>
 <tr><td class="en">Fast</td><td>In-memory processing, less disk I/O</td></tr>
 <tr><td class="en">One engine</td><td>Batch, streaming, SQL, MLlib, graphs</td></tr>
 <tr><td class="en">Easy</td><td>DataFrames + SQL, Python via PySpark</td></tr>
 <tr><td class="en">Scalable</td><td>Same code on a laptop or a cluster</td></tr>
 <tr><td class="en">Integrates</td><td>Works with HDFS, S3, Kafka, Hive</td></tr>
 <tr><td class="en">Student-friendly</td><td>Runs on Colab: <code>pip install pyspark</code></td></tr></table>
 <p>مش بنقول إن الأدوات التانية أوحش: Spark هو بس الأنسب عشان نتعلم الأفكار الأساسية.</p>
 <h3>أسئلة الطلبة من الملاحظات</h3>
 <ul><li><strong>PySpark vs Spark؟</strong> Spark هو الـ engine (مكتوب بـ Scala على JVM)، و PySpark هي واجهة Python للتعامل معاه.</li>
 <li><strong>إيه معنى in-memory؟</strong> بيحتفظ بالنتايج الوسيطة في الرامات بدل ما يكتبها على الديسك كل مرة، فأسرع.</li>
 <li><strong>Batch vs Streaming؟</strong> Batch بيعالج داتا متخزنة كلها مرة واحدة. Streaming بيعالج الداتا أول بأول وهي بتوصل.</li></ul>`,
 example:"\"Same code on a laptop or a cluster\": زي وصفة أكل بتكتبها مرة واحدة. تطبخها في مطبخ البيت لـ 4 أفراد، أو في مطبخ فندق لـ 400 بنفس الوصفة، اللي اتغير بس عدد الطباخين.",
 mistake:"افتكار إن PySpark نسخة تانية من Spark مكتوبة بـ Python. PySpark مجرد واجهة: الكود اللي بتكتبه بـ Python بيتنفذ في الآخر على Spark engine اللي شغال على JVM. عشان كده محتاج Java متثبتة.",
 linkback:"In-memory هو اللي بيخلي Spark \"Faster processing than MapReduce\" زي ما Lecture 04 قالت.",
 q:{text:"PySpark هي:",opts:["engine مكتوب بـ Python بدل Spark","واجهة Python للتعامل مع Spark engine (المكتوب بـ Scala على JVM)","قاعدة بيانات","نسخة من Pandas"],correct:1,why:"Spark هو الـ engine (Scala على JVM)، و PySpark واجهة Python ليه."}},

{id:"p5",title:"يعني إيه Apache Spark، وفلسفته",
 idea:"Spark = unified computing engine + مكتبات للمعالجة الموزعة على نطاق واسع. فلسفته: Unified (engine واحد لكل حاجة)، Computing Engine (حساب مش تخزين)، و Libraries فوق الـ engine.",
 body:`<p><strong>What is Apache Spark?</strong> <span class="en">A unified computing engine and a set of libraries for large-scale distributed data processing.</span></p>
 <ul><li>بيدعم <span class="en">Python, Java, Scala and R</span>.</li>
 <li>المكتبات: <span class="en">MLlib</span> (machine learning)، <span class="en">Spark SQL</span>، <span class="en">Structured Streaming</span> (real-time)، <span class="en">GraphX</span> (graphs).</li>
 <li>مكتوب بـ <strong>Scala</strong> وبيشتغل على <strong>JVM</strong>: محتاج Java متثبتة بس (+ Python أو R لو هتستخدمهم).</li></ul>
 <h3>Spark's Philosophy</h3>
 <table><tr><th>المبدأ</th><th>معناه</th></tr>
 <tr><td class="en">Unified</td><td>One engine for all workloads (SQL, streaming, ML, graphs), in Scala, Java, Python, SQL or R. One application, one API.</td></tr>
 <tr><td class="en">Computing Engine</td><td>Focuses on fast parallel computation, <strong>not storage</strong>. Reads from Azure Storage, Amazon S3, Apache Hadoop and other file systems.</td></tr>
 <tr><td class="en">Libraries</td><td>Built on the unified engine: Spark SQL, MLlib, Structured Streaming, GraphX.</td></tr></table>`,
 example:"\"Unified\" زي موبايل حديث: بدل ما تشيل كاميرا ومشغل أغاني وGPS وتليفون (أدوات منفصلة)، عندك جهاز واحد بيعمل كله. Spark بيعمل SQL و streaming و ML في نفس البرنامج.",
 mistake:"افتكار إن \"Computing Engine\" معناها إن Spark بيخزن الداتا. بالعكس، السلايد بيقول focuses on computation, not storage. التخزين دايماً في حتة تانية (HDFS، S3، Azure).",
 linkback:"المكتبات الأربعة (Spark SQL، Streaming، MLlib، GraphX) هي نفس Spark Core Components في جدول Hadoop vs Spark في Lecture 04.",
 q:{text:"أنهي مكتبة في Spark للـ machine learning؟",opts:["GraphX","Spark SQL","MLlib","Structured Streaming"],correct:2,why:"MLlib (machine learning) · Spark SQL · Structured Streaming (real-time) · GraphX (graphs)."}},

{id:"p6",title:"معمارية Spark: Driver و Cluster Manager و Executors",
 idea:"الـ Driver (جوّه SparkSession) هو المخ: بيقسم الشغل ويوزعه. الـ Cluster Manager بيدي الموارد. الـ Executors بينفذوا على أجهزة مختلفة، وكل واحد فيه cores. والداتا متقسمة partitions.",
 body:`<ul><li>جهاز واحد مش كفاية لداتا ضخمة: الـ <span class="en">cluster</span> بيجمع أجهزة كتير كأنها جهاز واحد.</li>
 <li>الـ <span class="en">cluster manager</span> بينسق: <strong>Spark standalone</strong> أو <strong>YARN</strong> أو <strong>Mesos</strong>.</li>
 <li>الـ <span class="en">Spark Applications</span> بتتبعت للـ manager، وهو بيدي الموارد.</li>
 <li>اللغات: Scala (default)، Java، Python، SQL (subset of SQL 2003)، R (SparkR، sparklyr).</li></ul>
 <p>رسمة السلايد (من الملاحظات): على الشمال الـ <strong>Spark Application</strong>، جواه الـ <strong>Spark Driver</strong>، وجواه الـ <strong>SparkSession</strong>. في النص الـ <strong>Cluster Manager</strong>. على اليمين <strong>Spark Executors</strong>، كل واحد على جهاز وجواه <strong>Cores</strong> (الدواير البرتقاني)، كل core بينفّذ task. الـ Driver بيطلب موارد من الـ Cluster Manager، وبعدين بيكلم الـ Executors مباشرةً.</p>
 <table><tr><th>المكون</th><th>دوره</th></tr>
 <tr><td class="en">Driver</td><td>The heart of the app. Maintains app info, responds to the user program, analyzes, distributes and schedules work on executors.</td></tr>
 <tr><td class="en">Executors</td><td>Run code assigned by the driver and report computation state back to it.</td></tr>
 <tr><td class="en">Partitions</td><td>Data is split into chunks (rows on one machine) so executors work in parallel on nearby data.</td></tr>
 <tr><td class="en">SparkSession</td><td>Single unified entry point to all Spark functionality.</td></tr></table>`,
 example:"مثال المعيد: الـ Driver مدير المشروع، الـ Cluster Manager هو الـ HR اللي بيوفّر موظفين، والـ Executors هم الموظفين. والـ partitions هي أجزاء الشغل اللي كل موظف بياخدها.",
 mistake:"\"الـ Driver بيشيل الداتا؟\" لأ (من الملاحظات): الداتا على الـ Executors، والـ Driver بيخطط ويوزّع بس. عشان كده collect() خطر: بيجيب كل الداتا للـ Driver.",
 linkback:"الـ Cluster Manager ممكن يكون YARN، وده نفس Resource Management Layer في Hadoop (Lecture 04). والـ Driver/Executors زي Master/Worker Nodes.",
 q:{text:"مين اللي بيقسم الشغل ويجدوله على الـ executors؟",opts:["Cluster Manager","Driver","Executor","Partition"],correct:1,why:"Driver: analyzes, distributes and schedules work on executors. الـ Cluster Manager بيدي الموارد بس."}},

{id:"p7",title:"الـ DataFrames",
 idea:"DataFrame = جدول صفوف وأعمدة زي جدول SQL، بيتعالج بـ transformations وتقدر توصله بـ SQL.",
 body:`<ul><li>A table of rows and columns, like a relational SQL table.</li>
 <li>Evaluated by Spark transformations and accessed through SQL.</li>
 <li>مثال: عمود واحد فيه 1,000 صف (من 0 لـ 999).</li></ul>
 <pre><code>import pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()
myRange = spark.range(1000).toDF("number")
myRange.show()</code></pre>
 <p>الـ output: عمود اسمه <code>number</code> فيه 0، 1، 2، ... لحد 19، وبعدين <code>only showing top 20 rows</code>. يعني <code>show()</code> من غير رقم بيعرض أول 20 صف بس.</p>`,
 example:"DataFrame زي شيت Excel، بس الفرق إن الشيت ده ممكن يكون متقسم على 100 جهاز، وكل جهاز شايل جزء من الصفوف (partitions)، وانت بتتعامل معاه كأنه جدول واحد.",
 mistake:"افتكار إن show() بيعرض كل الداتا. show() من غير رقم بيعرض أول 20 صف بس (only showing top 20 rows)، حتى لو الـ DataFrame فيه 1000 أو مليون صف.",
 linkback:"نفس فكرة Pandas DataFrame في Lab 01، بس Pandas على جهاز واحد و Spark DataFrame موزع (ده بالظبط Pandas works on one machine only → Spark).",
 q:{text:"spark.range(1000).toDF(\"number\").show() هيعرض كام صف؟",opts:["1000","20","10","صف واحد"],correct:1,why:"show() من غير رقم بيعرض أول 20 صف: only showing top 20 rows."}},

{id:"p8",title:"الـ Transformations: Narrow و Wide",
 idea:"Transformation بتعمل DataFrame جديد من غير ما تغيّر القديم (immutability). Narrow: كل partition داخل بيروح لـ partition واحد خارج. Wide: الـ partitions بتتوزع على كذا partition (shuffle).",
 body:`<ul><li>Transform a DataFrame into a new one <strong>without changing the original</strong> (immutability)، مثلاً <code>select()</code> و<code>filter()</code>.</li>
 <li><strong>Narrow</strong>: each input partition feeds only one output partition.</li>
 <li><strong>Wide</strong>: input partitions feed many outputs (<strong>shuffle</strong>).</li></ul>
 <p>مثال السلايد (جدول موظفين Tom 10000 IT، Mike 20000 IT، John 30000 ADMIN، كل واحد في partition):</p>
 <table><tr><th></th><th>Narrow</th><th>Wide</th></tr>
 <tr><td>العملية</td><td><code>df.filter(col("salary") &lt; 25000)</code></td><td><code>df.groupBy("Dept").agg(sum("salary"))</code></td></tr>
 <tr><td>النتيجة</td><td>Tom في partition 1، Mike في partition 2 (كل partition لوحده)</td><td>IT = 30000 من partitions 1 و 2 مع بعض، ADMIN = 30000 من partition 3</td></tr>
 <tr><td>ليه</td><td>كل صف بيتقرر لوحده، مش محتاج partitions تانية</td><td>لازم صفوف الـ IT اللي على partitions مختلفة تتجمع في مكان واحد</td></tr></table>
 <h3>Narrow ولا Wide؟</h3>
 <div class="drill" data-drill="nw"></div>`,
 example:"Narrow: كل مدرس بيصحح ورق فصله لوحده. Wide: عايز تعرف أعلى درجة في كل مادة على مستوى المدرسة، فلازم الورق من كل الفصول يتنقل ويتجمع حسب المادة، وده النقل (shuffle) اللي بياخد وقت.",
 mistake:"افتكار إن الـ filter بيعدّل الـ DataFrame الأصلي. بسبب الـ immutability، filter بيرجع DataFrame جديد والقديم زي ما هو. لازم تخزن النتيجة في متغير: <code>df2 = df.filter(...)</code>.",
 linkback:"الـ Shuffle هنا هو نفس Shuffle & Sort في MapReduce (Lecture 04): تجميع نفس المفاتيح من أجهزة مختلفة.",
 q:{text:"df.groupBy(\"Dept\") نوعها إيه؟",opts:["Narrow، عشان كل partition لوحده","Wide، عشان محتاجة shuffle تجمع نفس الـ Dept من partitions مختلفة","Action","مش transformation"],correct:1,why:"Group by transformation (Wide): input partitions feed many outputs (shuffle)."}},

{id:"p9",title:"Lazy Evaluation والـ Actions",
 idea:"الـ transformations lazy: Spark مش بينفذ حاجة لحد ما تنادي action. الـ transformations بتبني plan (DAG)، والـ action بتشغّل job بيتقسم stages و tasks على الـ cluster.",
 body:`<ul><li>Transformations are evaluated <strong>lazily</strong>: Spark delays execution until an <strong>action</strong> is called or data is read or written.</li>
 <li>Transformations build the logical plan (a <span class="en">DAG</span>); an action starts execution as a <strong>job</strong>, split into <strong>stages</strong> and <strong>tasks</strong> across the cluster.</li>
 <li>To create a new DataFrame/Dataset call a <strong>transformation</strong>; to compute or convert to native types call an <strong>action</strong>.</li></ul>
 <p>رسمة السلايد: <code>DF → T → DF → T → DF</code> (سلسلة transformations بتطلّع DataFrames)، و<code>DF → T → DF → A → DF</code> (الـ A = Action هي اللي بتشغّل).</p>
 <h3>Transformation ولا Action؟</h3>
 <div class="drill" data-drill="ta"></div>`,
 example:"زي إنك بتكتب طلب أكل في تطبيق: بتضيف بيتزا، بتشيل البصل، بتزود جبنة (transformations: بتعدّل الطلب بس). مفيش حاجة بتتطبخ لحد ما تدوس \"Order\" (action). ساعتها المطبخ بيطبخ الطلب كله مرة واحدة.",
 mistake:"افتكار إن الكود بيتنفذ سطر بسطر زي Python العادي. في Spark، 10 transformations ورا بعض مش بيعملوا أي حساب. Spark بيستنى الـ action عشان يشوف الـ plan كله ويحسّنه قبل ما ينفذ.",
 linkback:"Lazy evaluation هو اللي بيخلي Spark يعمل optimization للـ plan كله، وده جزء من ليه أسرع من MapReduce.",
 q:{text:"إمتى Spark فعلياً بيبدأ يحسب؟",opts:["أول ما تكتب أي transformation","لما تنادي action (زي take أو collect أو show)","لما تعمل import pyspark","كل سطر بيتنفذ فوراً"],correct:1,why:"Spark delays execution until an action is called. الـ transformations بتبني الـ plan بس."}},

{id:"p10",title:"مثال كامل: داتا الرحلات (Flight Data)",
 idea:"تعمل SparkSession، تقرا CSV بـ header=True و inferSchema=True، و take(n) action بترجّع صفوف للـ Driver. sort() transformation، و explain() بيوريك Spark هينفذ إزاي.",
 body:`<pre><code>flightData2015 = spark.read.csv(
    "/content/2015-summary.csv",
    header=True,       # first line holds column names, not data
    inferSchema=True   # scan the data and guess each column's type
)
flightData2015.take(5)</code></pre>
 <p>من تعليقات الـ notebook: من غير <code>inferSchema</code> كل حاجة بتتقرا string، حتى <code>count</code>، فـ <code>sum("count")</code> أو الترتيب هيشتغلوا غلط.</p>
 <p>الـ output:</p>
 <pre><code>[Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Croatia', count=1),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Ireland', count=344),
 Row(DEST_COUNTRY_NAME='Egypt', ORIGIN_COUNTRY_NAME='United States', count=15),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='India', count=62)]</code></pre>
 <p>السلسلة: <code>CSV File → read → DataFrame → take(n) → Array(Row(...), Row(...))</code>.</p>
 <h3>sort و explain و max</h3>
 <ul><li><code>sort()</code> transformation: بيرجع DataFrame جديد ومش بيعدّل القديم.</li>
 <li><code>explain()</code> بيوريك Spark هينفذ الـ query إزاي:</li></ul>
 <pre><code>flightData2015.sort("count").explain()
== Physical Plan ==
AdaptiveSparkPlan isFinalPlan=false
+- Sort [count#19 ASC NULLS FIRST], true, 0
   +- Exchange rangepartitioning(count#19 ASC NULLS FIRST, 200), ...
      +- FileScan csv [DEST_COUNTRY_NAME#17,ORIGIN_COUNTRY_NAME#18,count#19] ...</code></pre>
 <p>تقرا الـ plan <strong>من تحت لفوق</strong>: FileScan (يقرا الملف) ← <strong>Exchange</strong> (ده الـ shuffle، لأن الترتيب wide) على 200 partition ← Sort.</p>
 <pre><code>from pyspark.sql.functions import max
flightData2015.select(max("count")).take(1)
# [Row(max(count)=370002)]</code></pre>`,
 example:"explain() زي إنك تطلب من GPS يوريك الطريق قبل ما تتحرك: مش بيوديك، بيقولك هيعدي على أنهي شوارع. وكلمة Exchange في الـ plan زي \"هنا فيه زحمة\": نقل داتا بين الأجهزة.",
 mistake:"افتكار إن header=True و inferSchema=True نفس الحاجة. header بيقول إن أول سطر أسماء أعمدة. inferSchema بيخمّن نوع كل عمود. من غير inferSchema، count هيبقى string و \"9\" > \"10\" في الترتيب.",
 linkback:"Exchange في الـ plan هو الـ shuffle بتاع الـ wide transformation من الجزء 8: الـ sort محتاج يشوف كل الـ partitions.",
 q:{text:"في explain() بتاع sort، كلمة Exchange معناها:",opts:["تحويل CSV لـ JSON","shuffle: نقل الداتا بين الـ partitions","تبديل الأعمدة","خطأ في الكود"],correct:1,why:"Exchange rangepartitioning = الـ shuffle، لأن sort wide transformation محتاجة تشوف كل الـ partitions."}},

{id:"p11",title:"جولة في أدوات Spark: Streaming و MLlib",
 idea:"Structured Streaming: نفس عمليات الـ batch بتشتغل streaming تقريباً من غير تعديل. MLlib: ML على نطاق واسع فوق DataFrames. والـ streaming محتاج schema محددة.",
 body:`<p>رسمة السلايد (طبقات): فوق <span class="en">Structured Streaming</span> و<span class="en">Advanced Analytics</span> و<span class="en">Libraries &amp; Ecosystem</span> ← في النص <span class="en">Structured APIs</span>: Datasets و DataFrames و SQL ← تحت <span class="en">Low-level APIs</span>: RDDs و Distributed Variables.</p>
 <table><tr><th></th><th>الوصف</th></tr>
 <tr><td class="en">Structured Streaming</td><td>High-level API: run the same batch operations in a streaming fashion with almost no code changes. Lower latency, incremental processing.</td></tr>
 <tr><td class="en">MLlib</td><td>Built on DataFrame APIs: pre-processing, training models and predictions at scale. Classification, regression, clustering, deep learning.</td></tr></table>
 <h3>Structured Streaming على Flight Data</h3>
 <ul><li>Static: <code>spark.read</code> · Streaming: <code>spark.readStream</code>.</li>
 <li>الـ streaming read بـ <code>inferSchema</code> بيفشل: <strong>لازم schema</strong>.</li>
 <li>الحل: استخدم الـ schema بتاعة الـ static.</li></ul>
 <pre><code>staticFlightData = spark.read.csv("data/flight-data/csv/2015-summary.csv", header=True, inferSchema=True)
staticSchema = staticFlightData.schema

streamFlightData = spark.readStream.csv(..., header=True, inferSchema=True)
# IllegalArgumentException: Schema must be specified when creating a streaming source DataFrame.

streamFlightData = spark.readStream.schema(staticSchema).csv("data/flight-data/csv/2015-summary.csv", header=True)</code></pre>`,
 example:"ليه الـ streaming محتاج schema؟ زي إنك بتستقبل طرود على سير متحرك: مينفعش تستنى لحد ما كل الطرود توصل عشان تعرف شكلها. لازم تعرف من الأول كل طرد هيبقى فيه إيه.",
 mistake:"افتكار إن inferSchema بيشتغل مع readStream زي read. الـ streaming مش بيقدر يقرا الداتا كلها الأول عشان يخمّن الأنواع، فبيرمي IllegalArgumentException: Schema must be specified.",
 linkback:"Structured Streaming هو تطبيق Streaming Acquisition من Lecture 03، و Spark Streaming اتذكر كـ Key Technology للـ Velocity في Lecture 2.",
 q:{text:"spark.readStream.csv(..., inferSchema=True) هيعمل إيه؟",opts:["هيشتغل عادي","هيرمي error: Schema must be specified","هيقرا أول 20 صف بس","هيحول الملف لـ JSON"],correct:1,why:"Streaming read with inferSchema fails: a schema must be specified. الحل reuse the static schema."}},

{id:"p12",title:"الـ Datasets",
 idea:"Dataset امتداد لـ DataFrame API: immutable و lazy وبياخد مميزات Catalyst optimizer، وبيضيف type safety وقت الـ compile. يُستخدم بس لما تحتاجه.",
 body:`<ul><li>Extension of the DataFrame API; <strong>immutable</strong> and <strong>lazily evaluated</strong>.</li>
 <li>Gets <span class="en">Catalyst query optimizer</span> benefits.</li>
 <li><span class="en">Compile-time safety</span>، <span class="en">object-oriented interface</span>، <span class="en">advanced encoders</span> (use only when needed).</li></ul>
 <h3>ترتيب ظهورهم</h3>
 <table><tr><th>API</th><th>Release</th><th>السنة</th></tr>
 <tr><td class="en">RDDs</td><td>1.0</td><td>2011</td></tr>
 <tr><td class="en">DataFrames</td><td>1.3</td><td>2013</td></tr>
 <tr><td class="en">Datasets</td><td>1.6</td><td>2015</td></tr></table>
 <h3>Creating a Dataset</h3>
 <p>From a sequence of elements (<code>toDS()</code>) · From a sequence of case classes · From an RDD · From a DataFrame.</p>
 <pre><code>scala&gt; case class Employee(name:String, age:Int)
scala&gt; val employeeSeq = Seq(Employee("chris",23), Employee("john",34), Employee("peter",54))
scala&gt; val employeeDs = employeeSeq.toDS()
employeeDs: org.apache.spark.sql.Dataset[Employee] = [name: string, age: int]</code></pre>
 <p>لاحظ إن المثال بـ <strong>Scala</strong>: الـ Datasets بتظهر قوتها في اللغات اللي فيها types وقت الـ compile (Scala و Java).</p>`,
 example:"Compile-time safety زي مصحح إملائي بيعلّم على الغلط وانت بتكتب، قبل ما تبعت الإيميل. لو كتبت employee.agee (غلط)، Scala بتقولك فوراً، بدل ما يقع البرنامج بعد ساعة شغل.",
 mistake:"الخلط في ترتيب الإصدارات. الأقدم RDD (2011)، بعده DataFrame (2013)، وبعده Dataset (2015). والـ DataFrame مش أحدث من الـ Dataset.",
 linkback:"Datasets و DataFrames الاتنين في طبقة Structured APIs في رسمة Spark's Toolset اللي في الجزء اللي فات.",
 q:{text:"الترتيب الزمني الصح:",opts:["DataFrames ← RDDs ← Datasets","RDDs (2011) ← DataFrames (2013) ← Datasets (2015)","Datasets ← DataFrames ← RDDs","RDDs ← Datasets ← DataFrames"],correct:1,why:"RDDs 1.0 release 2011 · DataFrames 1.3 release 2013 · Datasets 1.6 release 2015."}},

{id:"p13",title:"RDDs و SparkContext مقابل SparkSession",
 idea:"RDD = Resilient Distributed Dataset: مجموعة objects موزعة و immutable، متقسمة partitions على nodes مختلفة. تستخدمه للتحكم low-level أو الداتا unstructured. و SparkSession هي نقطة الدخول الجديدة بدل SparkContext.",
 body:`<h3>Low-level APIs: RDDs</h3>
 <ul><li><span class="en">Resilient Distributed Dataset</span>: immutable distributed collection of objects.</li>
 <li>Split into logical <strong>partitions</strong> computed on different nodes.</li>
 <li>Holds any Python, Java or Scala object.</li>
 <li>Use RDDs for: low-level control، <strong>unstructured data</strong> (text, media)، no schema needed، أو لما تقدر تستغنى عن DataFrame optimizations.</li></ul>
 <p>رسمة السلايد: RDD (Collection) ← Partition 1، 2، 3، 4 ← بيتوزعوا على Slave Nodes، كل node فيها Memory Blocks و Data Node Blocks.</p>
 <h3>SparkSession vs. SparkContext</h3>
 <table><tr><th>SparkContext (old)</th><th>SparkSession (new)</th></tr>
 <tr><td>محتاج <span class="en">SQLContext</span> و <span class="en">HiveContext</span> منفصلين</td><td>نقطة دخول واحدة: <code>SparkSession.builder.getOrCreate()</code></td></tr></table>
 <p>وتقدر توصل للـ SparkContext من الـ session: <code>sc = spark.sparkContext</code>.</p>`,
 example:"SparkContext القديم زي إنك محتاج كارنيه للمكتبة وكارنيه للمعمل وكارنيه للكافتيريا. SparkSession زي كارنيه الجامعة الموحد اللي بيدخلك كل حتة.",
 mistake:"افتكار إن RDD قديم يبقى مش مهم. السلايد بيحدد إمتى تستخدمه: low-level control، أو داتا unstructured (نص، ميديا) ملهاش schema. وكمان الـ DataFrames نفسها مبنية فوق RDDs.",
 linkback:"الـ partitions هنا هي نفس فكرة HDFS blocks (Lecture 04): الداتا متقسمة على أجهزة مختلفة وكل جهاز بيعالج اللي عنده.",
 q:{text:"إمتى السلايد بينصح تستخدم RDD؟",opts:["دايماً بدل DataFrames","لما تحتاج low-level control أو داتا unstructured من غير schema","للـ SQL queries بس","للـ streaming بس"],correct:1,why:"Use RDDs for: low-level control, unstructured data (text, media), no schema needed."}},

{id:"p14",title:"الـ Lab: الـ Setup وإنشاء RDD من collection",
 idea:"على Colab: ترفع الملف، pip install pyspark، تعمل SparkSession، تاخد منها SparkContext، وتعمل RDD بـ parallelize. لحد هنا مفيش حساب اتعمل.",
 body:`<pre><code>from google.colab import files
uploaded = files.upload()          # opens a file picker in Colab
import os
os.listdir('/content')             # check the file is there
pip install pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()</code></pre>
 <p>ملاحظة المعيد: لو المسار مش مظبوط، الخطوات اللي بعد كده (read.csv) هتفشل بـ file not found.</p>
 <h3>RDD من collection</h3>
 <pre><code>sc = spark.sparkContext            # low-level entry point for RDDs
data = list(range(10))             # [0, 1, 2, ..., 9]
rdd1 = sc.parallelize(data)        # distribute a local Python list across partitions
rdd1                               # ParallelCollectionRDD[25] at readRDDFromFile ...
rdd1.getNumPartitions()            # 2</code></pre>
 <ul><li><code>parallelize()</code> بيوزّع list عادية على partitions.</li>
 <li><code>rdd1</code> لوحده مجرد <strong>plan</strong>: لما تطبعه بيطلّع وصف (<code>ParallelCollectionRDD</code>) مش الأرقام.</li></ul>
 <div class="box mistake"><span class="lbl">بديل في الـ notebook</span><code>from pyspark import SparkContext; sc = SparkContext()</code> (الطريقة القديمة). ملاحظة المعيد: غالباً هيطلع error لو الـ SparkSession اتعملت قبلها، لأن فيه SparkContext شغال بالفعل (Spark بيشتكي من context تاني). التوصية: استخدم <code>spark.sparkContext</code>.</div>`,
 example:"parallelize زي إنك عندك 10 ورقات امتحان وبتوزعهم على مصححين (partitions). بس لحد ما تقول \"صححوا\" (action)، محدش بيمسك قلم.",
 mistake:"افتكار إن rdd1 فيه الأرقام بعد parallelize. لما تكتب rdd1 بيطلّعلك ParallelCollectionRDD[25]، مش [0..9]. عشان تشوف الداتا لازم action زي collect().",
 linkback:"getNumPartitions() = 2 يعني الـ list اتقسمت على partitions، وده الـ Partitions من معمارية Spark في الجزء 6.",
 q:{text:"بعد rdd1 = sc.parallelize(list(range(10)))، لو كتبت rdd1 لوحده هيطلع:",opts:["[0, 1, 2, ..., 9]","وصف زي ParallelCollectionRDD[...] (مفيش داتا لسه)","error","10"],correct:1,why:"rdd1 it doesn't contain any data yet: مجرد plan لحد ما تنادي action."}},

{id:"p15",title:"الـ RDDs immutable، و collect() و persist()",
 idea:"كل transformation بترجع RDD جديد، والقديم مش بيتغير. collect() action بتجيب كل العناصر للـ Driver كـ list، فاستخدمها على داتا صغيرة بس. persist() بيحتفظ بالـ RDD عشان ميتحسبش تاني.",
 body:`<pre><code>rdd2 = rdd1.map(lambda x: x**2)
rdd3 = rdd2.map(lambda x: x+5)
rdd4 = rdd2.map(lambda x: x-5)
rdd2.persist()        # keep rdd2 so later actions can reuse it
rdd1.collect()  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
rdd2.collect()  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
rdd3.collect()  # [5, 6, 9, 14, 21, 30, 41, 54, 69, 86]
rdd4.collect()  # [-5, -4, -1, 4, 11, 20, 31, 44, 59, 76]</code></pre>
 <ul><li>Each transformation returns a <strong>NEW</strong> RDD. <code>rdd1</code> و <code>rdd2</code> never change.</li>
 <li>لاحظ إن rdd3 و rdd4 الاتنين طالعين من rdd2، و rdd2 فضل زي ما هو.</li></ul>
 <h3>collect(): an Action</h3>
 <p>بيشغّل التنفيذ، وبيرجع <strong>كل</strong> العناصر للـ Driver كـ Python list. رسمة السلايد: Executor 1 (Partition 0)، Executor 2 (Partition 1)، Executor 3 (Partition 2) ← كلهم بيبعتوا للـ <strong>Driver</strong>.</p>
 <div class="box idea">Use <code>collect()</code> on small data; use <code>take(n)</code> on big data.</div>
 <p><code>persist()</code>: من غيره، rdd3.collect() و rdd4.collect() كل واحد هيحسب rdd2 من الأول (لأن lazy). مع persist، rdd2 بيتحسب مرة واحدة ويتحفظ.</p>`,
 example:"collect() زي إنك تطلب من كل فروع الشركة يبعتوا كل فواتيرهم لمكتبك. لو 3 فروع صغيرة ماشي. لو 1000 فرع، مكتبك هيتدفن في الورق (الـ Driver رامات خلصت). take(5) زي إنك تطلب 5 فواتير عينة بس.",
 mistake:"افتكار إن rdd2.map(lambda x: x+5) بيعدّل rdd2. الـ RDDs immutable: rdd2 فضل [0, 1, 4, 9...]، والنتيجة الجديدة في rdd3. وده سبب إن rdd4 طلع من rdd2 الأصلي مش من rdd3.",
 linkback:"الـ Driver اللي بيستقبل نتيجة collect() هو نفس الـ Driver من معمارية Spark، واللي قلنا إنه مش المفروض يشيل الداتا.",
 q:{text:"rdd2 = [0, 1, 4, 9, ...]. بعد rdd3 = rdd2.map(lambda x: x+5)، rdd2.collect() هيطلع:",opts:["[5, 6, 9, 14, ...]","[0, 1, 4, 9, ...] (زي ما هو)","error","list فاضية"],correct:1,why:"RDDs are immutable: each transformation returns a NEW RDD. rdd2 never changes."}},

{id:"p16",title:"Lazy evaluation على أرض الواقع، و lambda",
 idea:"rdd2.map(lambda x: x/0) مش بيطلّع error، لأنه transformation (lazy). الـ error بيظهر بس لما تعمل take() (action). و lambda دالة قصيرة من غير اسم، مناسبة لـ map().",
 body:`<pre><code>rdd6 = rdd2.map(lambda x: x/0)   # no error yet
rdd6.take(2)                     # ZeroDivisionError: division by zero</code></pre>
 <p><strong>QUESTION FOR STUDENTS</strong>: ليه الـ error بيظهر بس لما ننادي <code>take()</code>؟ Hint: أنهي سطر Transformation وأنهي Action؟</p>
 <p><strong>الإجابة</strong>: <code>map</code> transformation، فـ Spark سجّلها في الـ plan بس من غير ما يحسب. <code>take(2)</code> action، فساعتها Spark حاول يحسب x/0 فعلاً، فطلع الـ error.</p>
 <h3>Lambda Functions</h3>
 <table><tr><th>Regular function</th><th>Lambda expression</th></tr>
 <tr><td><pre><code>def sq(x):
    return x**2</code></pre></td><td><pre><code>sq = lambda x: x**2</code></pre></td></tr></table>
 <p><code>sq(3)</code> = 9 بالطريقتين. و<code>rdd2.map(sq)</code> هي نفسها <code>rdd2.map(lambda x: x**2)</code>.</p>
 <p>A lambda is a short, anonymous function written as one expression, ideal for <code>map()</code>.</p>`,
 example:"زي إنك تكتب في الطلب \"ساندوتش من غير عيش\" (غلط منطقي). التطبيق بيقبل الطلب عادي (transformation). المشكلة بتظهر لما المطبخ يحاول يعمله فعلاً (action).",
 mistake:"افتكار إن الكود اللي مطلّعش error صح. في Spark، سطر غلط ممكن يعدي من غير أي مشكلة لو هو transformation، والـ error يظهر بعدين في action بعيد عنه. عشان كده لازم تعرف تتتبع الغلط لحد الـ transformation اللي سببته.",
 linkback:"ده تطبيق مباشر لـ Lazy Evaluation من الجزء 9: Spark delays execution until an action is called.",
 q:{text:"rdd6 = rdd2.map(lambda x: x/0). الـ ZeroDivisionError هيظهر إمتى؟",opts:["في سطر map نفسه","لما ننادي action زي rdd6.take(2)","مش هيظهر خالص","لما نعمل import"],correct:1,why:"map transformation (lazy) فمش بيحسب. take() action، فساعتها بيحسب x/0 ويطلع الـ error."}},

{id:"p17",title:"RDD من ملف نصي: map مقابل flatMap",
 idea:"sc.textFile() بيعمل RDD كل عنصر فيه سطر. map بترجّع output واحد لكل input (list of lists). flatMap بتفرد النتايج في list واحدة.",
 body:`<pre><code># first: files.upload() -&gt; example2.txt
rdd = sc.textFile("/content/example2.txt")
rdd.getNumPartitions()   # 2
rdd.collect()            # any action returns a list
# ['first ', 'second line', 'the third line', 'then a fourth line']</code></pre>
 <table><tr><th></th><th><code>map(lambda line: line.split())</code></th><th><code>flatMap(lambda line: line.split())</code></th></tr>
 <tr><td>النتيجة</td><td><strong>list of lists</strong>: output واحد لكل سطر</td><td><strong>one flat list</strong>: كل الكلمات</td></tr>
 <tr><td>الـ output في الـ notebook</td><td><code>[['first'], ['second', 'line'], ['the', 'third', 'line'], ['then', 'a', 'fourth', 'line']]</code></td><td><code>['first', 'second', 'line', 'the', 'third', 'line', 'then', 'a', 'fourth', 'line']</code></td></tr>
 <tr><td>عدد العناصر</td><td>4 (زي عدد السطور)</td><td>10 (عدد الكلمات)</td></tr></table>
 <p>ملاحظة المعيد: كل ده lazy، لحد ما نعمل <code>collect()</code> مفيش حاجة اتنفذت.</p>`,
 example:"عندك 4 أكياس فيها برتقال. map: بتقشر كل كيس وترجعه كيس (4 أكياس برتقال مقشر). flatMap: بتقشر وتفضّي كل الأكياس في سلة واحدة (10 برتقانات في سلة واحدة).",
 mistake:"افتكار إن map و flatMap بيرجعوا نفس عدد العناصر. map دايماً عدد العناصر = عدد الـ input (4 سطور ← 4 lists). flatMap ممكن يزود أو يقلل (4 سطور ← 10 كلمات). عشان تعدّ الكلمات لازم flatMap.",
 linkback:"flatMap ده أول خطوة في مثال عدّ الكلمات بتاع MapReduce (Lecture −1 و Lab 05): تقسيم السطور لكلمات.",
 q:{text:"ملف فيه 4 سطور و10 كلمات. rdd.flatMap(lambda l: l.split()).count() هيطلع:",opts:["4","10","1","14"],correct:1,why:"flatMap بيفرد كل الكلمات في list واحدة: 10 عناصر. أما map هيطلع 4 (list لكل سطر)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Why we need Big Data at all",
 idea:"Big Data = data so large, fast or messy that one normal computer cannot store or process it in reasonable time. The answer: split the data and the work across a cluster and run in parallel.",
 body:`<p><strong>What is Big Data?</strong> <span class="en">Data so large, fast or messy that one normal computer cannot store or process it in reasonable time.</span></p>
 <p>The slide's example: one Excel file with 10,000 rows is easy. All Facebook posts, or every card payment in Egypt in a day, is not.</p>
 <table><tr><th>Traditional processing</th><th>Big Data approach</th></tr>
 <tr><td>One machine, one database. When data grows: slow, runs out of memory/disk, or crashes.</td><td>Split the data and the work across many machines (a <span class="en">cluster</span>) and run in parallel. Idea: many workers sharing one huge job instead of one worker doing it all.</td></tr></table>
 <h3>The 3 Vs</h3>
 <table><tr><th>V</th><th>Meaning</th><th>Slide example</th></tr>
 <tr><td class="en">Volume</td><td>How MUCH data: terabytes and petabytes</td><td>All photos uploaded to Instagram</td></tr>
 <tr><td class="en">Velocity</td><td>How FAST data arrives: must be processed quickly, sometimes live</td><td>Card payments checked for fraud in seconds</td></tr>
 <tr><td class="en">Variety</td><td>How DIFFERENT the data is: tables, text, images, logs, video</td><td>A tweet vs. a bank table</td></tr></table>
 <p>Other Vs (e.g. <span class="en">Veracity</span> = data quality) exist, but these three are enough for this lab.</p>`,
 example:"Like moving a whole flat's furniture: one person (one machine) takes a week and may wreck their back. Ten movers (a cluster), each carrying something, finish in two hours.",
 mistake:"Thinking Big Data just means large size. The TA's notes: size is part of it; the problem is that the traditional approach (one machine) is no longer enough, because of size, speed or variety. And all three needn't hold together: high Velocity alone can call for Big Data tools.",
 linkback:"Lab 01 measured this: one taxi month took 472 MB of RAM, and a billion trips would need about 131 GB. That's the reason for the cluster.",
 q:{text:"According to the TA's notes, must all three Vs hold before we need Big Data tools?",opts:["Yes, all three","No, one alone can be enough (e.g. high Velocity)","Only Volume","Variety and Volume"],correct:1,why:"Students May Ask: must all 3 hold together? Answer: no; if just one is a problem, you may need Big Data tools."}},

{id:"p2",title:"The Big Data tools landscape",
 idea:"No single tool does everything; there is an ecosystem in which each tool has a role (storage, messaging, processing, querying).",
 body:`<table><tr><th>Tool</th><th>Role</th></tr>
 <tr><td class="en">Hadoop</td><td>Platform: HDFS storage + MapReduce processing across a cluster.</td></tr>
 <tr><td class="en">Apache Spark</td><td>Fast engine for batch, streaming, SQL and ML.</td></tr>
 <tr><td class="en">Apache Kafka</td><td>Message pipeline: moves live data streams between systems.</td></tr>
 <tr><td class="en">Apache Storm</td><td>Real-time processing of events as they arrive.</td></tr>
 <tr><td class="en">Apache Flink</td><td>Stream-first processing engine, also supports batch.</td></tr>
 <tr><td class="en">Apache Hive</td><td>SQL-like queries over data stored in Hadoop.</td></tr>
 <tr><td class="en">Apache HBase</td><td>NoSQL database for fast reads/writes on huge tables.</td></tr></table>
 <p><strong>Different tools, different roles</strong>: storage, messaging, processing, querying.</p>
 <p>From the TA's notes: Kafka is like a transport line carrying live data from place to place; it <strong>does not analyse it</strong>. Storm and Flink process events as they arrive.</p>`,
 example:"Like a restaurant chain: Kafka is the delivery van moving ingredients, HDFS the storeroom, Spark the kitchen that cooks, and Hive the cashier who answers your question in plain language (SQL).",
 mistake:"Spark versus Kafka: the TA's notes say Kafka moves and temporarily stores the stream, while Spark processes the data. They are not substitutes, and they often work together.",
 linkback:"Hadoop, Hive, HBase, Kafka and Flink were all covered in Lecture 04 and Lecture 2 (key Velocity technologies).",
 q:{text:"Which tool's job is \"Message pipeline: moves live data streams between systems\"?",opts:["Apache Hive","Apache Kafka","Apache HBase","Hadoop"],correct:1,why:"Kafka: a message pipeline that moves streams; it doesn't analyse them."}},

{id:"p3",title:"Hadoop and Spark are not rivals",
 idea:"The Hadoop ecosystem has storage (HDFS), processing (MapReduce) and resource management (YARN). Spark is only a processing engine with no storage, and it can run on top of Hadoop: HDFS stores, Spark computes.",
 body:`<table><tr><th>Hadoop (ecosystem)</th><th>Spark (processing engine)</th></tr>
 <tr><td><ul><li><span class="en">HDFS</span>: distributed storage.</li><li><span class="en">MapReduce</span>: processing that <strong>writes intermediate results to disk</strong>.</li><li><span class="en">YARN</span>: resource manager.</li></ul></td>
 <td><ul><li>Computes on data across a cluster.</li><li><strong>Keeps data in memory</strong> when possible.</li><li><strong>Has no storage of its own</strong>: reads from HDFS, S3, Azure Storage…</li></ul></td></tr></table>
 <div class="box idea">Spark can run on top of Hadoop: <strong>HDFS stores, Spark computes</strong>.</div>
 <p>The TA's notes: the common mistake is thinking Hadoop and Spark compete. Spark replaces <strong>only MapReduce</strong>, not all of Hadoop, and it can read from HDFS and run on a Hadoop cluster (YARN).</p>`,
 example:"Think of a restaurant kitchen: Hadoop is the whole restaurant (storeroom, old cook, manager). Spark is a faster new cook working in the same restaurant and taking from the same storeroom (HDFS). The new cook replaced the old cook (MapReduce), not the restaurant.",
 mistake:"\"If I use Spark, I don't need Hadoop?\" The notes' answer: not necessarily. You can run it alone, with S3, or with YARN, and in this lab you'll work on Colab with no Hadoop at all. But Spark has no storage of its own; it must read from somewhere.",
 linkback:"Lecture 04 said the same: Hadoop provides the foundation; Spark extends the capabilities. And Spark Storage = uses HDFS, cloud storage.",
 q:{text:"According to the slide, what is the key processing difference between MapReduce and Spark?",opts:["MapReduce uses SQL and Spark doesn't","MapReduce writes intermediate results to disk, while Spark keeps data in memory when possible","Spark stores data and MapReduce doesn't","There is no difference"],correct:1,why:"MapReduce: processing that writes intermediate results to disk. Spark: keeps data in memory when possible."}},

{id:"p4",title:"Why Spark in particular for this lab",
 idea:"Spark is fast (in-memory), one engine for everything, easy (DataFrames and Python), scalable (same code on a laptop or a cluster), integrates with others, and runs on Colab.",
 body:`<table><tr><th>Strength</th><th>Meaning</th></tr>
 <tr><td class="en">Fast</td><td>In-memory processing, less disk I/O</td></tr>
 <tr><td class="en">One engine</td><td>Batch, streaming, SQL, MLlib, graphs</td></tr>
 <tr><td class="en">Easy</td><td>DataFrames + SQL, Python via PySpark</td></tr>
 <tr><td class="en">Scalable</td><td>Same code on a laptop or a cluster</td></tr>
 <tr><td class="en">Integrates</td><td>Works with HDFS, S3, Kafka, Hive</td></tr>
 <tr><td class="en">Student-friendly</td><td>Runs on Colab: <code>pip install pyspark</code></td></tr></table>
 <p>We are not saying other tools are worse: Spark is just the best fit to learn the core ideas.</p>
 <h3>Students' questions from the notes</h3>
 <ul><li><strong>PySpark vs Spark?</strong> Spark is the engine (written in Scala on the JVM), and PySpark is the Python interface to it.</li>
 <li><strong>What does in-memory mean?</strong> It keeps intermediate results in RAM instead of writing them to disk each time, so it's faster.</li>
 <li><strong>Batch vs Streaming?</strong> Batch processes stored data all at once. Streaming processes data bit by bit as it arrives.</li></ul>`,
 example:"\"Same code on a laptop or a cluster\": like a recipe written once. You cook it in your home kitchen for four or in a hotel kitchen for four hundred with the same recipe; only the number of cooks changed.",
 mistake:"Thinking PySpark is another version of Spark written in Python. PySpark is just an interface: the Python code you write ends up running on the Spark engine on the JVM. That's why you need Java installed.",
 linkback:"In-memory is what makes Spark \"faster processing than MapReduce\", as Lecture 04 said.",
 q:{text:"PySpark is:",opts:["An engine written in Python instead of Spark","The Python interface to the Spark engine (written in Scala on the JVM)","A database","A version of Pandas"],correct:1,why:"Spark is the engine (Scala on the JVM), and PySpark is its Python interface."}},

{id:"p5",title:"What Apache Spark is, and its philosophy",
 idea:"Spark = a unified computing engine + libraries for large-scale distributed processing. Its philosophy: Unified (one engine for everything), Computing Engine (computation, not storage), and Libraries built on the engine.",
 body:`<p><strong>What is Apache Spark?</strong> <span class="en">A unified computing engine and a set of libraries for large-scale distributed data processing.</span></p>
 <ul><li>Supports <span class="en">Python, Java, Scala and R</span>.</li>
 <li>Libraries: <span class="en">MLlib</span> (machine learning), <span class="en">Spark SQL</span>, <span class="en">Structured Streaming</span> (real-time), <span class="en">GraphX</span> (graphs).</li>
 <li>Written in <strong>Scala</strong>, runs on the <strong>JVM</strong>: you only need Java installed (plus Python or R if you use those APIs).</li></ul>
 <h3>Spark's Philosophy</h3>
 <table><tr><th>Principle</th><th>Meaning</th></tr>
 <tr><td class="en">Unified</td><td>One engine for all workloads (SQL, streaming, ML, graphs), in Scala, Java, Python, SQL or R. One application, one API.</td></tr>
 <tr><td class="en">Computing Engine</td><td>Focuses on fast parallel computation, <strong>not storage</strong>. Reads from Azure Storage, Amazon S3, Apache Hadoop and other file systems.</td></tr>
 <tr><td class="en">Libraries</td><td>Built on the unified engine: Spark SQL, MLlib, Structured Streaming, GraphX.</td></tr></table>`,
 example:"\"Unified\" is like a modern phone: instead of carrying a camera, a music player, a GPS and a phone (separate tools), one device does it all. Spark does SQL, streaming and ML in the same program.",
 mistake:"Thinking \"Computing Engine\" means Spark stores data. The opposite: the slide says it focuses on computation, not storage. Storage is always elsewhere (HDFS, S3, Azure).",
 linkback:"The four libraries (Spark SQL, Streaming, MLlib, GraphX) are the Spark Core Components in Lecture 04's Hadoop vs Spark table.",
 q:{text:"Which Spark library is for machine learning?",opts:["GraphX","Spark SQL","MLlib","Structured Streaming"],correct:2,why:"MLlib (machine learning) · Spark SQL · Structured Streaming (real-time) · GraphX (graphs)."}},

{id:"p6",title:"Spark's architecture: driver, cluster manager and executors",
 idea:"The driver (holding the SparkSession) is the brain: it splits and distributes the work. The cluster manager grants resources. Executors run on different machines, each with cores. Data is split into partitions.",
 body:`<ul><li>One computer is not enough for huge data: a <span class="en">cluster</span> pools many machines like one.</li>
 <li>A <span class="en">cluster manager</span> coordinates it: <strong>Spark standalone</strong>, <strong>YARN</strong> or <strong>Mesos</strong>.</li>
 <li><span class="en">Spark Applications</span> are submitted to the manager, which grants resources.</li>
 <li>Languages: Scala (default), Java, Python, SQL (subset of SQL 2003), R (SparkR, sparklyr).</li></ul>
 <p>The slide's drawing (from the notes): on the left the <strong>Spark Application</strong>, inside it the <strong>Spark Driver</strong>, inside that the <strong>SparkSession</strong>. In the middle the <strong>Cluster Manager</strong>. On the right the <strong>Spark Executors</strong>, each on a machine with <strong>cores</strong> (the orange circles), each core running a task. The driver asks the cluster manager for resources, then talks to the executors directly.</p>
 <table><tr><th>Component</th><th>Role</th></tr>
 <tr><td class="en">Driver</td><td>The heart of the app. Maintains app info, responds to the user program, analyzes, distributes and schedules work on executors.</td></tr>
 <tr><td class="en">Executors</td><td>Run code assigned by the driver and report computation state back to it.</td></tr>
 <tr><td class="en">Partitions</td><td>Data is split into chunks (rows on one machine) so executors work in parallel on nearby data.</td></tr>
 <tr><td class="en">SparkSession</td><td>Single unified entry point to all Spark functionality.</td></tr></table>`,
 example:"The TA's example: the driver is the project manager, the cluster manager is HR who supplies staff, and the executors are the employees. Partitions are the chunks of work each employee takes.",
 mistake:"\"Does the driver hold the data?\" No (from the notes): the data is on the executors; the driver only plans and distributes. That's why collect() is risky: it brings all the data to the driver.",
 linkback:"The cluster manager can be YARN, Hadoop's Resource Management Layer (Lecture 04). Driver/executors resemble master/worker nodes.",
 q:{text:"Who splits the work and schedules it on the executors?",opts:["Cluster Manager","Driver","Executor","Partition"],correct:1,why:"Driver: analyzes, distributes and schedules work on executors. The cluster manager only grants resources."}},

{id:"p7",title:"DataFrames",
 idea:"A DataFrame = a table of rows and columns like an SQL table, processed with transformations and accessible through SQL.",
 body:`<ul><li>A table of rows and columns, like a relational SQL table.</li>
 <li>Evaluated by Spark transformations and accessed through SQL.</li>
 <li>Example: one column, 1,000 rows (0 to 999).</li></ul>
 <pre><code>import pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()
myRange = spark.range(1000).toDF("number")
myRange.show()</code></pre>
 <p>The output: a column named <code>number</code> holding 0, 1, 2, … up to 19, then <code>only showing top 20 rows</code>. So <code>show()</code> with no argument displays only the first 20 rows.</p>`,
 example:"A DataFrame is like an Excel sheet, except this sheet may be split across 100 machines, each holding some of the rows (partitions), while you handle it as one table.",
 mistake:"Thinking show() displays all the data. show() with no argument shows only the first 20 rows (only showing top 20 rows), even if the DataFrame has a thousand or a million.",
 linkback:"The same idea as the Pandas DataFrame in Lab 01, except Pandas lives on one machine and a Spark DataFrame is distributed (exactly Pandas works on one machine only → Spark).",
 q:{text:"How many rows will spark.range(1000).toDF(\"number\").show() display?",opts:["1000","20","10","One row"],correct:1,why:"show() with no argument displays the first 20 rows: only showing top 20 rows."}},

{id:"p8",title:"Transformations: narrow and wide",
 idea:"A transformation makes a new DataFrame without changing the old one (immutability). Narrow: each input partition feeds one output partition. Wide: partitions feed many outputs (shuffle).",
 body:`<ul><li>Transform a DataFrame into a new one <strong>without changing the original</strong> (immutability), e.g. <code>select()</code>, <code>filter()</code>.</li>
 <li><strong>Narrow</strong>: each input partition feeds only one output partition.</li>
 <li><strong>Wide</strong>: input partitions feed many outputs (<strong>shuffle</strong>).</li></ul>
 <p>The slide's example (an employee table: Tom 10000 IT, Mike 20000 IT, John 30000 ADMIN, one per partition):</p>
 <table><tr><th></th><th>Narrow</th><th>Wide</th></tr>
 <tr><td>Operation</td><td><code>df.filter(col("salary") &lt; 25000)</code></td><td><code>df.groupBy("Dept").agg(sum("salary"))</code></td></tr>
 <tr><td>Result</td><td>Tom in partition 1, Mike in partition 2 (each partition on its own)</td><td>IT = 30000 from partitions 1 and 2 together, ADMIN = 30000 from partition 3</td></tr>
 <tr><td>Why</td><td>Each row is decided alone; no other partition is needed</td><td>The IT rows on different partitions must be gathered in one place</td></tr></table>
 <h3>Narrow or wide?</h3>
 <div class="drill" data-drill="nw"></div>`,
 example:"Narrow: each teacher marks their own class's papers. Wide: to find the top mark per subject across the whole school, papers from every class must move and be grouped by subject, and that moving (the shuffle) takes time.",
 mistake:"Thinking filter modifies the original DataFrame. Because of immutability, filter returns a new DataFrame and the old one is unchanged. Store the result in a variable: <code>df2 = df.filter(...)</code>.",
 linkback:"The shuffle here is MapReduce's Shuffle & Sort (Lecture 04): gathering the same keys from different machines.",
 q:{text:"What kind of operation is df.groupBy(\"Dept\")?",opts:["Narrow, because each partition is alone","Wide, because it needs a shuffle to gather the same Dept from different partitions","An action","Not a transformation"],correct:1,why:"Group by transformation (wide): input partitions feed many outputs (shuffle)."}},

{id:"p9",title:"Lazy evaluation and actions",
 idea:"Transformations are lazy: Spark runs nothing until you call an action. Transformations build a plan (a DAG), and an action starts a job split into stages and tasks across the cluster.",
 body:`<ul><li>Transformations are evaluated <strong>lazily</strong>: Spark delays execution until an <strong>action</strong> is called or data is read or written.</li>
 <li>Transformations build the logical plan (a <span class="en">DAG</span>); an action starts execution as a <strong>job</strong>, split into <strong>stages</strong> and <strong>tasks</strong> across the cluster.</li>
 <li>To create a new DataFrame/Dataset call a <strong>transformation</strong>; to compute or convert to native types call an <strong>action</strong>.</li></ul>
 <p>The slide's drawing: <code>DF → T → DF → T → DF</code> (a chain of transformations producing DataFrames) and <code>DF → T → DF → A → DF</code> (A = the action that triggers execution).</p>
 <h3>Transformation or action?</h3>
 <div class="drill" data-drill="ta"></div>`,
 example:"Like building a food order in an app: you add a pizza, remove the onion, add cheese (transformations: you only edit the order). Nothing is cooked until you press \"Order\" (the action). Then the kitchen cooks the whole order at once.",
 mistake:"Thinking the code runs line by line like ordinary Python. In Spark, ten transformations in a row compute nothing. Spark waits for the action to see the whole plan and optimise it before running.",
 linkback:"Lazy evaluation is what lets Spark optimise the whole plan, part of why it's faster than MapReduce.",
 q:{text:"When does Spark actually start computing?",opts:["As soon as you write any transformation","When you call an action (such as take, collect or show)","When you import pyspark","Every line runs immediately"],correct:1,why:"Spark delays execution until an action is called. Transformations only build the plan."}},

{id:"p10",title:"An end-to-end example: flight data",
 idea:"Create a SparkSession, read a CSV with header=True and inferSchema=True, and take(n) is an action returning rows to the driver. sort() is a transformation, and explain() shows how Spark will run it.",
 body:`<pre><code>flightData2015 = spark.read.csv(
    "/content/2015-summary.csv",
    header=True,       # first line holds column names, not data
    inferSchema=True   # scan the data and guess each column's type
)
flightData2015.take(5)</code></pre>
 <p>From the notebook's comments: without <code>inferSchema</code> everything is read as string, even <code>count</code>, so <code>sum("count")</code> or sorting would behave badly.</p>
 <p>The output:</p>
 <pre><code>[Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Croatia', count=1),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Ireland', count=344),
 Row(DEST_COUNTRY_NAME='Egypt', ORIGIN_COUNTRY_NAME='United States', count=15),
 Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='India', count=62)]</code></pre>
 <p>The chain: <code>CSV File → read → DataFrame → take(n) → Array(Row(...), Row(...))</code>.</p>
 <h3>sort, explain and max</h3>
 <ul><li><code>sort()</code> is a transformation: it returns a new DataFrame and does not modify the old one.</li>
 <li><code>explain()</code> shows how Spark will execute the query:</li></ul>
 <pre><code>flightData2015.sort("count").explain()
== Physical Plan ==
AdaptiveSparkPlan isFinalPlan=false
+- Sort [count#19 ASC NULLS FIRST], true, 0
   +- Exchange rangepartitioning(count#19 ASC NULLS FIRST, 200), ...
      +- FileScan csv [DEST_COUNTRY_NAME#17,ORIGIN_COUNTRY_NAME#18,count#19] ...</code></pre>
 <p>Read the plan <strong>bottom to top</strong>: FileScan (read the file) → <strong>Exchange</strong> (the shuffle, because sorting is wide) over 200 partitions → Sort.</p>
 <pre><code>from pyspark.sql.functions import max
flightData2015.select(max("count")).take(1)
# [Row(max(count)=370002)]</code></pre>`,
 example:"explain() is like asking the GPS to show the route before you move: it doesn't take you there, it tells you which streets it will use. And \"Exchange\" in the plan is like \"traffic here\": data moving between machines.",
 mistake:"Thinking header=True and inferSchema=True are the same. header says the first line holds column names. inferSchema guesses each column's type. Without inferSchema, count is a string and \"9\" > \"10\" when sorting.",
 linkback:"Exchange in the plan is the wide transformation's shuffle from part 8: sorting has to see every partition.",
 q:{text:"In the sort's explain() output, the word Exchange means:",opts:["Converting CSV to JSON","A shuffle: moving data between partitions","Swapping columns","An error in the code"],correct:1,why:"Exchange rangepartitioning is the shuffle, because sort is a wide transformation that must see every partition."}},

{id:"p11",title:"A tour of Spark's toolset: Streaming and MLlib",
 idea:"Structured Streaming: the same batch operations run as a stream with almost no code changes. MLlib: ML at scale on DataFrames. And streaming needs a specified schema.",
 body:`<p>The slide's layered drawing: on top <span class="en">Structured Streaming</span>, <span class="en">Advanced Analytics</span> and <span class="en">Libraries &amp; Ecosystem</span> → in the middle the <span class="en">Structured APIs</span>: Datasets, DataFrames and SQL → at the bottom the <span class="en">Low-level APIs</span>: RDDs and Distributed Variables.</p>
 <table><tr><th></th><th>Description</th></tr>
 <tr><td class="en">Structured Streaming</td><td>High-level API: run the same batch operations in a streaming fashion with almost no code changes. Lower latency, incremental processing.</td></tr>
 <tr><td class="en">MLlib</td><td>Built on DataFrame APIs: pre-processing, training models and predictions at scale. Classification, regression, clustering, deep learning.</td></tr></table>
 <h3>Structured Streaming on flight data</h3>
 <ul><li>Static: <code>spark.read</code> · Streaming: <code>spark.readStream</code>.</li>
 <li>A streaming read with <code>inferSchema</code> fails: <strong>a schema must be specified</strong>.</li>
 <li>The fix: reuse the static schema.</li></ul>
 <pre><code>staticFlightData = spark.read.csv("data/flight-data/csv/2015-summary.csv", header=True, inferSchema=True)
staticSchema = staticFlightData.schema

streamFlightData = spark.readStream.csv(..., header=True, inferSchema=True)
# IllegalArgumentException: Schema must be specified when creating a streaming source DataFrame.

streamFlightData = spark.readStream.schema(staticSchema).csv("data/flight-data/csv/2015-summary.csv", header=True)</code></pre>`,
 example:"Why does streaming need a schema? Like receiving parcels on a moving belt: you can't wait for every parcel to arrive to learn their shape. You must know up front what each parcel will contain.",
 mistake:"Thinking inferSchema works with readStream as with read. A stream can't read all the data first to guess the types, so it throws IllegalArgumentException: Schema must be specified.",
 linkback:"Structured Streaming applies Streaming Acquisition from Lecture 03, and Spark Streaming was a key Velocity technology in Lecture 2.",
 q:{text:"What will spark.readStream.csv(..., inferSchema=True) do?",opts:["Work normally","Throw an error: Schema must be specified","Read only the first 20 rows","Convert the file to JSON"],correct:1,why:"A streaming read with inferSchema fails: a schema must be specified. The fix is to reuse the static schema."}},

{id:"p12",title:"Datasets",
 idea:"A Dataset extends the DataFrame API: immutable, lazy, and benefiting from the Catalyst optimizer, plus compile-time type safety. Use it only when you need it.",
 body:`<ul><li>Extension of the DataFrame API; <strong>immutable</strong> and <strong>lazily evaluated</strong>.</li>
 <li>Gets <span class="en">Catalyst query optimizer</span> benefits.</li>
 <li><span class="en">Compile-time safety</span>, <span class="en">object-oriented interface</span>, <span class="en">advanced encoders</span> (use only when needed).</li></ul>
 <h3>The order they appeared</h3>
 <table><tr><th>API</th><th>Release</th><th>Year</th></tr>
 <tr><td class="en">RDDs</td><td>1.0</td><td>2011</td></tr>
 <tr><td class="en">DataFrames</td><td>1.3</td><td>2013</td></tr>
 <tr><td class="en">Datasets</td><td>1.6</td><td>2015</td></tr></table>
 <h3>Creating a Dataset</h3>
 <p>From a sequence of elements (<code>toDS()</code>) · from a sequence of case classes · from an RDD · from a DataFrame.</p>
 <pre><code>scala&gt; case class Employee(name:String, age:Int)
scala&gt; val employeeSeq = Seq(Employee("chris",23), Employee("john",34), Employee("peter",54))
scala&gt; val employeeDs = employeeSeq.toDS()
employeeDs: org.apache.spark.sql.Dataset[Employee] = [name: string, age: int]</code></pre>
 <p>Note the example is in <strong>Scala</strong>: Datasets show their strength in languages with compile-time types (Scala and Java).</p>`,
 example:"Compile-time safety is like a spell-checker that underlines the mistake as you type, before you send the email. Write employee.agee (wrong) and Scala tells you at once, instead of the program crashing an hour into the run.",
 mistake:"Mixing up the release order. Oldest is RDD (2011), then DataFrame (2013), then Dataset (2015). The DataFrame is not newer than the Dataset.",
 linkback:"Datasets and DataFrames both sit in the Structured APIs layer of the Spark toolset drawing in the previous part.",
 q:{text:"The correct chronological order:",opts:["DataFrames → RDDs → Datasets","RDDs (2011) → DataFrames (2013) → Datasets (2015)","Datasets → DataFrames → RDDs","RDDs → Datasets → DataFrames"],correct:1,why:"RDDs 1.0 release 2011 · DataFrames 1.3 release 2013 · Datasets 1.6 release 2015."}},

{id:"p13",title:"RDDs, and SparkContext versus SparkSession",
 idea:"An RDD = Resilient Distributed Dataset: an immutable distributed collection of objects, split into partitions on different nodes. Use it for low-level control or unstructured data. SparkSession is the new entry point replacing SparkContext.",
 body:`<h3>Low-level APIs: RDDs</h3>
 <ul><li><span class="en">Resilient Distributed Dataset</span>: immutable distributed collection of objects.</li>
 <li>Split into logical <strong>partitions</strong> computed on different nodes.</li>
 <li>Holds any Python, Java or Scala object.</li>
 <li>Use RDDs for: low-level control, <strong>unstructured data</strong> (text, media), no schema needed, or when you can give up DataFrame optimizations.</li></ul>
 <p>The slide's drawing: an RDD (collection) → partitions 1, 2, 3, 4 → spread across slave nodes, each with memory blocks and data node blocks.</p>
 <h3>SparkSession vs. SparkContext</h3>
 <table><tr><th>SparkContext (old)</th><th>SparkSession (new)</th></tr>
 <tr><td>Needs separate <span class="en">SQLContext</span> and <span class="en">HiveContext</span></td><td>One entry point: <code>SparkSession.builder.getOrCreate()</code></td></tr></table>
 <p>And you can reach the SparkContext from the session: <code>sc = spark.sparkContext</code>.</p>`,
 example:"The old SparkContext is like needing one card for the library, one for the lab and one for the cafeteria. SparkSession is the single university card that gets you in everywhere.",
 mistake:"Thinking RDDs are old and therefore unimportant. The slide says when to use them: low-level control, or unstructured data (text, media) with no schema. And DataFrames themselves are built on RDDs.",
 linkback:"Partitions here are the same idea as HDFS blocks (Lecture 04): data split across machines, each processing what it holds.",
 q:{text:"When does the slide advise using an RDD?",opts:["Always, instead of DataFrames","When you need low-level control or have unstructured data with no schema","Only for SQL queries","Only for streaming"],correct:1,why:"Use RDDs for: low-level control, unstructured data (text, media), no schema needed."}},

{id:"p14",title:"The lab: setup and an RDD from a collection",
 idea:"On Colab: upload the file, pip install pyspark, create a SparkSession, take its SparkContext, and build an RDD with parallelize. Nothing has been computed yet.",
 body:`<pre><code>from google.colab import files
uploaded = files.upload()          # opens a file picker in Colab
import os
os.listdir('/content')             # check the file is there
pip install pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()</code></pre>
 <p>The TA's note: if the path is wrong, the next steps (read.csv) fail with file not found.</p>
 <h3>An RDD from a collection</h3>
 <pre><code>sc = spark.sparkContext            # low-level entry point for RDDs
data = list(range(10))             # [0, 1, 2, ..., 9]
rdd1 = sc.parallelize(data)        # distribute a local Python list across partitions
rdd1                               # ParallelCollectionRDD[25] at readRDDFromFile ...
rdd1.getNumPartitions()            # 2</code></pre>
 <ul><li><code>parallelize()</code> distributes an ordinary list across partitions.</li>
 <li><code>rdd1</code> alone is only a <strong>plan</strong>: printing it shows a description (<code>ParallelCollectionRDD</code>), not the numbers.</li></ul>
 <div class="box mistake"><span class="lbl">An alternative in the notebook</span><code>from pyspark import SparkContext; sc = SparkContext()</code> (the older style). The TA's note: it will probably raise an error if a SparkSession was created first, because a SparkContext is already running (Spark complains about a second context). Recommendation: use <code>spark.sparkContext</code>.</div>`,
 example:"parallelize is like having ten exam papers and handing them out to markers (partitions). But until you say \"mark them\" (the action), nobody picks up a pen.",
 mistake:"Thinking rdd1 holds the numbers after parallelize. Typing rdd1 shows ParallelCollectionRDD[25], not [0..9]. To see the data you need an action such as collect().",
 linkback:"getNumPartitions() = 2 means the list was split into partitions: the Partitions of Spark's architecture in part 6.",
 q:{text:"After rdd1 = sc.parallelize(list(range(10))), typing rdd1 alone shows:",opts:["[0, 1, 2, ..., 9]","A description such as ParallelCollectionRDD[...] (no data yet)","An error","10"],correct:1,why:"rdd1 doesn't contain any data yet: it's only a plan until an action is called."}},

{id:"p15",title:"RDDs are immutable; collect() and persist()",
 idea:"Every transformation returns a new RDD; the old one never changes. collect() is an action bringing all elements to the driver as a list, so use it on small data only. persist() keeps an RDD so it isn't recomputed.",
 body:`<pre><code>rdd2 = rdd1.map(lambda x: x**2)
rdd3 = rdd2.map(lambda x: x+5)
rdd4 = rdd2.map(lambda x: x-5)
rdd2.persist()        # keep rdd2 so later actions can reuse it
rdd1.collect()  # [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
rdd2.collect()  # [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]
rdd3.collect()  # [5, 6, 9, 14, 21, 30, 41, 54, 69, 86]
rdd4.collect()  # [-5, -4, -1, 4, 11, 20, 31, 44, 59, 76]</code></pre>
 <ul><li>Each transformation returns a <strong>NEW</strong> RDD. <code>rdd1</code> and <code>rdd2</code> never change.</li>
 <li>Notice rdd3 and rdd4 both come from rdd2, and rdd2 stays as it was.</li></ul>
 <h3>collect(): an Action</h3>
 <p>It triggers execution and returns <strong>all</strong> elements to the driver as a Python list. The slide's drawing: Executor 1 (Partition 0), Executor 2 (Partition 1), Executor 3 (Partition 2) → all send to the <strong>Driver</strong>.</p>
 <div class="box idea">Use <code>collect()</code> on small data; use <code>take(n)</code> on big data.</div>
 <p><code>persist()</code>: without it, rdd3.collect() and rdd4.collect() would each recompute rdd2 from scratch (laziness). With persist, rdd2 is computed once and kept.</p>`,
 example:"collect() is like asking every branch of a company to send all its invoices to your desk. Three small branches, fine. A thousand branches and you're buried in paper (the driver runs out of RAM). take(5) is asking for five sample invoices.",
 mistake:"Thinking rdd2.map(lambda x: x+5) modifies rdd2. RDDs are immutable: rdd2 stays [0, 1, 4, 9…], and the new result is in rdd3. That's why rdd4 comes from the original rdd2, not from rdd3.",
 linkback:"The driver receiving collect()'s result is the same driver from Spark's architecture, which we said isn't meant to hold the data.",
 q:{text:"rdd2 = [0, 1, 4, 9, …]. After rdd3 = rdd2.map(lambda x: x+5), rdd2.collect() gives:",opts:["[5, 6, 9, 14, …]","[0, 1, 4, 9, …] (unchanged)","An error","An empty list"],correct:1,why:"RDDs are immutable: each transformation returns a NEW RDD. rdd2 never changes."}},

{id:"p16",title:"Lazy evaluation in practice, and lambdas",
 idea:"rdd2.map(lambda x: x/0) raises no error, because it's a transformation (lazy). The error only appears at take() (an action). A lambda is a short anonymous function, ideal for map().",
 body:`<pre><code>rdd6 = rdd2.map(lambda x: x/0)   # no error yet
rdd6.take(2)                     # ZeroDivisionError: division by zero</code></pre>
 <p><strong>QUESTION FOR STUDENTS</strong>: why does the error appear only when we call <code>take()</code>? Hint: which line is a transformation, and which one is an action?</p>
 <p><strong>The answer</strong>: <code>map</code> is a transformation, so Spark only records it in the plan without computing. <code>take(2)</code> is an action, so Spark then really tries to compute x/0, and the error appears.</p>
 <h3>Lambda Functions</h3>
 <table><tr><th>Regular function</th><th>Lambda expression</th></tr>
 <tr><td><pre><code>def sq(x):
    return x**2</code></pre></td><td><pre><code>sq = lambda x: x**2</code></pre></td></tr></table>
 <p><code>sq(3)</code> = 9 either way, and <code>rdd2.map(sq)</code> is the same as <code>rdd2.map(lambda x: x**2)</code>.</p>
 <p>A lambda is a short, anonymous function written as one expression, ideal for <code>map()</code>.</p>`,
 example:"Like ordering \"a sandwich without bread\" (a logical error). The app accepts the order fine (the transformation). The problem appears only when the kitchen actually tries to make it (the action).",
 mistake:"Thinking code that raised no error is correct. In Spark, a wrong line can pass without complaint if it's a transformation, and the error shows up later in a distant action. You must be able to trace the error back to the transformation that caused it.",
 linkback:"This applies Lazy Evaluation from part 9 directly: Spark delays execution until an action is called.",
 q:{text:"rdd6 = rdd2.map(lambda x: x/0). When does the ZeroDivisionError appear?",opts:["On the map line itself","When an action such as rdd6.take(2) is called","Never","At import time"],correct:1,why:"map is a lazy transformation, so nothing is computed. take() is an action, which computes x/0 and raises the error."}},

{id:"p17",title:"An RDD from a text file: map versus flatMap",
 idea:"sc.textFile() creates an RDD where each element is a line. map returns one output per input (a list of lists). flatMap flattens the results into one list.",
 body:`<pre><code># first: files.upload() -&gt; example2.txt
rdd = sc.textFile("/content/example2.txt")
rdd.getNumPartitions()   # 2
rdd.collect()            # any action returns a list
# ['first ', 'second line', 'the third line', 'then a fourth line']</code></pre>
 <table><tr><th></th><th><code>map(lambda line: line.split())</code></th><th><code>flatMap(lambda line: line.split())</code></th></tr>
 <tr><td>Result</td><td><strong>A list of lists</strong>: one output per line</td><td><strong>One flat list</strong>: all the words</td></tr>
 <tr><td>Output in the notebook</td><td><code>[['first'], ['second', 'line'], ['the', 'third', 'line'], ['then', 'a', 'fourth', 'line']]</code></td><td><code>['first', 'second', 'line', 'the', 'third', 'line', 'then', 'a', 'fourth', 'line']</code></td></tr>
 <tr><td>Number of elements</td><td>4 (the number of lines)</td><td>10 (the number of words)</td></tr></table>
 <p>The TA's note: all of this is lazy; until we call <code>collect()</code>, nothing has run.</p>`,
 example:"You have four bags of oranges. map: peel each bag and give it back as a bag (four bags of peeled oranges). flatMap: peel them and empty every bag into one basket (ten oranges in one basket).",
 mistake:"Thinking map and flatMap return the same number of elements. map always returns as many elements as its input (4 lines → 4 lists). flatMap can return more or fewer (4 lines → 10 words). To count words you need flatMap.",
 linkback:"flatMap is the first step of the MapReduce word-count example (Lecture −1 and Lab 05): splitting lines into words.",
 q:{text:"A file has 4 lines and 10 words. rdd.flatMap(lambda l: l.split()).count() gives:",opts:["4","10","1","14"],correct:1,why:"flatMap flattens every word into one list: 10 elements. map would give 4 (one list per line)."}}
];

const LECTURE={
key:"big-data/s02",
kind:"section",
title:"Big Data - Section 2",
course:{ar:"Big Data",en:"Big Data"},
number:2,
meta:{
 ar:{title:"مذاكرة Big Data · Section 2 (Lab 2)",
     sub:"Spark for Big Data · PySpark على Colab · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى من سلايدات وملاحظات <span class="en">Lab 2: Spark for Big Data</span> ومن الـ notebook بتاعه (Lab_2.ipynb).'},
 en:{title:"Big Data · Section 2 (Lab 2)",
     sub:"Spark for Big Data · PySpark on Colab · study guide",
     foot:'Content from the <span class="en">Lab 2: Spark for Big Data</span> slides and notes, and its notebook (Lab_2.ipynb).'}
},
parts:{ar:AR,en:EN},

drills:{
 nw:{choices:[{v:"N",label:"Narrow"},{v:"W",label:"Wide (shuffle)"}],
  ar:[
   {t:"filter(col(\"salary\") < 25000)",a:"N",why:"كل صف بيتقرر لوحده جوه الـ partition بتاعه."},
   {t:"groupBy(\"Dept\")",a:"W",why:"لازم يجمع نفس الـ Dept من partitions مختلفة."},
   {t:"map(lambda x: x**2)",a:"N",why:"كل عنصر لوحده: narrow."},
   {t:"sort(\"count\")",a:"W",why:"الترتيب محتاج يشوف كل الـ partitions (Exchange في الـ plan)."},
   {t:"flatMap(lambda l: l.split())",a:"N",why:"كل سطر بيتقسم في مكانه."}],
  en:[
   {t:"filter(col(\"salary\") < 25000)",a:"N",why:"Each row is decided within its own partition."},
   {t:"groupBy(\"Dept\")",a:"W",why:"It must gather the same Dept from different partitions."},
   {t:"map(lambda x: x**2)",a:"N",why:"Each element on its own: narrow."},
   {t:"sort(\"count\")",a:"W",why:"Sorting must see every partition (Exchange in the plan)."},
   {t:"flatMap(lambda l: l.split())",a:"N",why:"Each line is split where it sits."}]},
 ta:{choices:[{v:"T",label:"Transformation"},{v:"A",label:"Action"}],
  ar:[
   {t:"rdd.map(lambda x: x+5)",a:"T",why:"بترجع RDD جديد ومش بتحسب."},
   {t:"rdd.collect()",a:"A",why:"بترجع كل العناصر للـ Driver."},
   {t:"df.take(5)",a:"A",why:"بترجع 5 صفوف للـ Driver."},
   {t:"df.sort(\"count\")",a:"T",why:"sort() is a transformation: بيرجع DataFrame جديد."},
   {t:"df.show()",a:"A",why:"بيطبع صفوف، يعني لازم يحسب."},
   {t:"df.filter(...)",a:"T",why:"بيبني الـ plan بس."}],
  en:[
   {t:"rdd.map(lambda x: x+5)",a:"T",why:"Returns a new RDD and computes nothing."},
   {t:"rdd.collect()",a:"A",why:"Returns all elements to the driver."},
   {t:"df.take(5)",a:"A",why:"Returns five rows to the driver."},
   {t:"df.sort(\"count\")",a:"T",why:"sort() is a transformation: it returns a new DataFrame."},
   {t:"df.show()",a:"A",why:"It prints rows, so it must compute."},
   {t:"df.filter(...)",a:"T",why:"It only builds the plan."}]}
},

final:{
ar:[
 {text:"تعريف Big Data في الـ lab:",opts:["أي داتا أكبر من 1 TB","داتا كبيرة أو سريعة أو متلخبطة لدرجة إن جهاز واحد عادي مش قادر يخزنها أو يعالجها في وقت معقول","داتا unstructured بس","داتا على Hadoop"],correct:1,part:"p1",why:"Data so large, fast or messy that one normal computer cannot store or process it in reasonable time."},
 {text:"Apache HBase في خريطة الأدوات:",opts:["Message pipeline","NoSQL database for fast reads/writes on huge tables","SQL-like queries over Hadoop","Stream-first engine"],correct:1,part:"p2",why:"HBase: NoSQL database for fast reads/writes on huge tables."},
 {text:"\"HDFS stores, Spark ___\":",opts:["replaces","computes","deletes","schedules"],correct:1,part:"p3",why:"Spark can run on top of Hadoop: HDFS stores, Spark computes."},
 {text:"Spark مكتوب بـ:",opts:["Python","Java","Scala (على JVM)","C++"],correct:2,part:"p5",why:"Written in Scala, runs on the JVM."},
 {text:"الـ Cluster Managers اللي Spark بيدعمها في السلايد:",opts:["Spark standalone و YARN و Mesos","Kafka و Flink","HDFS و HBase","Colab بس"],correct:0,part:"p6",why:"A cluster manager coordinates it: Spark standalone, YARN or Mesos."},
 {text:"\"Single unified entry point to all Spark functionality\":",opts:["SparkContext","SparkSession","Driver","Executor"],correct:1,part:"p6",why:"SparkSession: single unified entry point."},
 {text:"Wide transformation معناها:",opts:["كل input partition بيروح لـ output partition واحد","input partitions بتروح لـ outputs كتير (shuffle)","transformation بترجّع داتا للـ Driver","transformation على عمود واحد"],correct:1,part:"p8",why:"Wide: input partitions feed many outputs (shuffle)."},
 {text:"الـ transformations بتبني:",opts:["الداتا نفسها","الـ logical plan (DAG)","ملفات على الديسك","Cluster جديد"],correct:1,part:"p9",why:"Transformations build the logical plan (a DAG); an action starts execution as a job."},
 {text:"max(\"count\") على flight data 2015 طلع:",opts:["15","344","8,483","370,002"],correct:3,part:"p10",why:"[Row(max(count)=370002)]: رحلات United States → United States."},
 {text:"inferSchema=True بيعمل إيه؟",opts:["بيقول إن أول سطر أسماء أعمدة","بيعمل scan للداتا ويخمّن نوع كل عمود","بيحذف القيم الناقصة","بيقسم الملف partitions"],correct:1,part:"p10",why:"inferSchema: scan the data and guess each column's type. أما header=True فأسماء الأعمدة."},
 {text:"Spark هيعمل إيه مع spark.readStream من غير schema؟",opts:["هيشتغل","IllegalArgumentException: Schema must be specified","هيقرا JSON","هيستخدم Pandas"],correct:1,part:"p11",why:"Streaming read with inferSchema fails: a schema must be specified."},
 {text:"Datasets ظهرت سنة:",opts:["2011","2013","2015","2018"],correct:2,part:"p12",why:"RDDs 2011 · DataFrames 2013 · Datasets 2015 (1.6 release)."},
 {text:"SparkContext القديم كان محتاج إيه عشان SQL و Hive؟",opts:["مفيش حاجة","SQLContext و HiveContext منفصلين","SparkSession","YARN"],correct:1,part:"p13",why:"SparkContext (old): needs separate SQLContext and HiveContext."},
 {text:"rdd1.getNumPartitions() في الـ notebook طلع:",opts:["1","2","10","200"],correct:1,part:"p14",why:"getNumPartitions() = 2 للـ parallelize وللـ textFile في الـ notebook."},
 {text:"\"Use collect() on small data; use ___ on big data\":",opts:["persist()","take(n)","map()","show(1000000)"],correct:1,part:"p15",why:"collect() بيجيب كل حاجة للـ Driver؛ take(n) بيجيب n بس."},
 {text:"map(lambda l: l.split()) على 4 سطور بيرجع:",opts:["10 كلمات في list واحدة","list of lists فيها 4 عناصر","كلمة واحدة","error"],correct:1,part:"p17",why:"map: one output per input line → list of lists."}],
en:[
 {text:"The lab's definition of Big Data:",opts:["Any data over 1 TB","Data so large, fast or messy that one normal computer cannot store or process it in reasonable time","Only unstructured data","Data on Hadoop"],correct:1,part:"p1",why:"Data so large, fast or messy that one normal computer cannot store or process it in reasonable time."},
 {text:"Apache HBase on the tools map:",opts:["A message pipeline","A NoSQL database for fast reads/writes on huge tables","SQL-like queries over Hadoop","A stream-first engine"],correct:1,part:"p2",why:"HBase: NoSQL database for fast reads/writes on huge tables."},
 {text:"\"HDFS stores, Spark ___\":",opts:["replaces","computes","deletes","schedules"],correct:1,part:"p3",why:"Spark can run on top of Hadoop: HDFS stores, Spark computes."},
 {text:"Spark is written in:",opts:["Python","Java","Scala (on the JVM)","C++"],correct:2,part:"p5",why:"Written in Scala, runs on the JVM."},
 {text:"The cluster managers Spark supports on the slide:",opts:["Spark standalone, YARN and Mesos","Kafka and Flink","HDFS and HBase","Only Colab"],correct:0,part:"p6",why:"A cluster manager coordinates it: Spark standalone, YARN or Mesos."},
 {text:"\"Single unified entry point to all Spark functionality\":",opts:["SparkContext","SparkSession","Driver","Executor"],correct:1,part:"p6",why:"SparkSession: the single unified entry point."},
 {text:"A wide transformation means:",opts:["Each input partition feeds one output partition","Input partitions feed many outputs (shuffle)","A transformation returning data to the driver","A transformation on one column"],correct:1,part:"p8",why:"Wide: input partitions feed many outputs (shuffle)."},
 {text:"Transformations build:",opts:["The data itself","The logical plan (a DAG)","Files on disk","A new cluster"],correct:1,part:"p9",why:"Transformations build the logical plan (a DAG); an action starts execution as a job."},
 {text:"max(\"count\") on the 2015 flight data gives:",opts:["15","344","8,483","370,002"],correct:3,part:"p10",why:"[Row(max(count)=370002)]: United States → United States flights."},
 {text:"What does inferSchema=True do?",opts:["Says the first line holds column names","Scans the data and guesses each column's type","Drops missing values","Splits the file into partitions"],correct:1,part:"p10",why:"inferSchema: scan the data and guess each column's type. header=True is for column names."},
 {text:"What will Spark do with spark.readStream and no schema?",opts:["Work","IllegalArgumentException: Schema must be specified","Read JSON","Use Pandas"],correct:1,part:"p11",why:"A streaming read with inferSchema fails: a schema must be specified."},
 {text:"Datasets appeared in:",opts:["2011","2013","2015","2018"],correct:2,part:"p12",why:"RDDs 2011 · DataFrames 2013 · Datasets 2015 (1.6 release)."},
 {text:"What did the old SparkContext need for SQL and Hive?",opts:["Nothing","Separate SQLContext and HiveContext","SparkSession","YARN"],correct:1,part:"p13",why:"SparkContext (old): needs separate SQLContext and HiveContext."},
 {text:"In the notebook, rdd1.getNumPartitions() returned:",opts:["1","2","10","200"],correct:1,part:"p14",why:"getNumPartitions() = 2 for both parallelize and textFile in the notebook."},
 {text:"\"Use collect() on small data; use ___ on big data\":",opts:["persist()","take(n)","map()","show(1000000)"],correct:1,part:"p15",why:"collect() brings everything to the driver; take(n) brings only n."},
 {text:"map(lambda l: l.split()) on 4 lines returns:",opts:["10 words in one list","A list of lists with 4 elements","One word","An error"],correct:1,part:"p17",why:"map: one output per input line → a list of lists."}]
},

keyPoints:{
ar:[
 "Big Data = داتا جهاز واحد مش قادر عليها. الحل cluster بالتوازي. 3 Vs: Volume · Velocity · Variety.",
 "Hadoop و Spark مش منافسين: HDFS stores, Spark computes. Spark بيستبدل MapReduce بس، وملهوش تخزين.",
 "Spark: unified engine (SQL، Streaming، MLlib، GraphX)، مكتوب بـ Scala على JVM. PySpark = واجهة Python.",
 "Driver = المخ (بيوزع ويجدول) · Cluster Manager (standalone / YARN / Mesos) = الموارد · Executors = بينفذوا · Partitions = أجزاء الداتا.",
 "Narrow (filter، map، flatMap) مقابل Wide = shuffle (groupBy، sort). الـ transformations immutable.",
 "Lazy: الـ transformations بتبني DAG، والـ action (take، collect، show، count) بتشغّل. عشان كده x/0 بيقع عند take() بس.",
 "collect() بيجيب كل حاجة للـ Driver: للداتا الصغيرة بس. take(n) للكبيرة. persist() يمنع إعادة الحساب.",
 "map: output لكل input (list of lists) · flatMap: list واحدة. readStream لازم schema. RDD 2011 → DataFrame 2013 → Dataset 2015."],
en:[
 "Big Data = data one machine can't handle. The answer: a cluster working in parallel. The 3 Vs: Volume · Velocity · Variety.",
 "Hadoop and Spark aren't rivals: HDFS stores, Spark computes. Spark replaces only MapReduce and has no storage.",
 "Spark: a unified engine (SQL, Streaming, MLlib, GraphX), written in Scala on the JVM. PySpark = the Python interface.",
 "Driver = the brain (distributes and schedules) · Cluster Manager (standalone / YARN / Mesos) = resources · Executors = run tasks · Partitions = chunks of data.",
 "Narrow (filter, map, flatMap) versus wide = shuffle (groupBy, sort). Transformations are immutable.",
 "Lazy: transformations build a DAG, and an action (take, collect, show, count) runs it. That's why x/0 only fails at take().",
 "collect() brings everything to the driver: small data only. take(n) for big data. persist() avoids recomputation.",
 "map: one output per input (a list of lists) · flatMap: one flat list. readStream needs a schema. RDD 2011 → DataFrame 2013 → Dataset 2015."]
},

glossary:[
 ["Cluster","أجهزة كتير بتشتغل كأنها جهاز واحد","Many machines pooled to work like one"],
 ["Apache Spark","unified computing engine + مكتبات للمعالجة الموزعة","A unified computing engine and libraries for distributed processing"],
 ["PySpark","واجهة Python لـ Spark","The Python interface to Spark"],
 ["In-memory","النتايج الوسيطة في الرامات بدل الديسك","Keeping intermediate results in RAM rather than on disk"],
 ["Driver","المخ: بيحلل ويوزع ويجدول الشغل على الـ executors","The brain: analyses, distributes and schedules work on executors"],
 ["Executor","بينفذ الكود اللي الـ Driver بيديهوله","Runs the code the driver assigns"],
 ["Cluster Manager","بيدي الموارد: standalone أو YARN أو Mesos","Grants resources: standalone, YARN or Mesos"],
 ["Partition","جزء من الداتا على جهاز واحد","A chunk of the data on one machine"],
 ["SparkSession","نقطة الدخول الموحدة لكل Spark","The single unified entry point to Spark"],
 ["SparkContext","نقطة الدخول القديمة للـ RDD API","The older entry point to the RDD API"],
 ["DataFrame","جدول صفوف وأعمدة موزع زي جدول SQL","A distributed table of rows and columns, like an SQL table"],
 ["Dataset","امتداد DataFrame بـ compile-time type safety","A DataFrame extension with compile-time type safety"],
 ["RDD","Resilient Distributed Dataset: مجموعة objects موزعة و immutable","Resilient Distributed Dataset: an immutable distributed collection"],
 ["Transformation","بتعمل DataFrame/RDD جديد، lazy","Creates a new DataFrame/RDD; lazy"],
 ["Action","بتشغّل الحساب وترجّع نتيجة (take، collect، show، count)","Triggers computation and returns a result (take, collect, show, count)"],
 ["Narrow / Wide","partition لـ partition / shuffle بين partitions","Partition to partition / a shuffle across partitions"],
 ["Lazy evaluation","التنفيذ بيتأجل لحد ما تيجي action","Execution is delayed until an action"],
 ["DAG","الـ plan اللي الـ transformations بتبنيه","The plan transformations build"],
 ["inferSchema","Spark بيخمّن نوع كل عمود","Spark guesses each column's type"],
 ["persist()","بيحتفظ بالـ RDD عشان ميتحسبش تاني","Keeps an RDD so it isn't recomputed"],
 ["Lambda","دالة قصيرة من غير اسم في سطر واحد","A short, anonymous one-expression function"],
 ["map / flatMap","output لكل input / النتايج في list واحدة","One output per input / results flattened into one list"]
],

tables:[
 {title:{ar:"Transformations مقابل Actions",en:"Transformations versus actions"},head:{ar:["النوع","أمثلة"],en:["Kind","Examples"]},en:[0],
  rows:[["Transformation (narrow)","map, filter, flatMap, select"],["Transformation (wide)","groupBy, sort, join, distinct"],["Action","take, collect, show, count, first, reduce"]]},
 {title:{ar:"Hadoop مقابل Spark",en:"Hadoop versus Spark"},head:{ar:["","Hadoop","Spark"],en:["","Hadoop","Spark"]},en:[0],
  rows:[[{ar:"الدور",en:"Role"},"Ecosystem (HDFS + MapReduce + YARN)","Processing engine"],[{ar:"النتايج الوسيطة",en:"Intermediate results"},"Disk","Memory"],[{ar:"التخزين",en:"Storage"},"HDFS","None (HDFS, S3, Azure…)"]]}
]
};
