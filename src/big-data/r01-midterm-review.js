/* Big Data (INF3101) · Midterm Review · Lectures −1, 00, 02, 03, 04 (sections are not in the exam)
   Built from the five lecture pages of this course. */

const LNK=(n,t)=>`<a href="${n}.html">${t}</a>`;
const AUTO=t=>t.replace(/<td>/g,'<td dir="auto">');
const T_VS=AUTO(`<table dir="ltr"><tr><th>Model</th><th>Vs</th><th>Where</th></tr>
<tr><td>3Vs (original)</td><td>Volume, Velocity, Variety</td><td>Lecture 02</td></tr>
<tr><td>4Vs (NIST)</td><td>Volume, Velocity, Variety, <b>Variability</b></td><td>Lecture 00</td></tr>
<tr><td>5Vs</td><td>Volume, Velocity, Variety, <b>Veracity</b>, <b>Value</b></td><td>Lectures −1 and 02</td></tr></table>`);
const T_5V=AUTO(`<table dir="ltr"><tr><th>V</th><th>Question</th><th>Technology</th></tr>
<tr><td>Volume</td><td>How much data?</td><td>Hadoop, HDFS</td></tr>
<tr><td>Velocity</td><td>How fast?</td><td>Spark Streaming, Kafka</td></tr>
<tr><td>Variety</td><td>What types?</td><td>NoSQL (MongoDB, Cassandra)</td></tr>
<tr><td>Veracity</td><td>Can we trust it?</td><td>Data engineering (ETL, governance)</td></tr>
<tr><td>Value</td><td>What useful outcomes?</td><td>Cloud analytics &amp; AI</td></tr></table>`);
const T_CMP=AUTO(`<table dir="ltr"><tr><th>Topic</th><th>Traditional side</th><th>Big Data side</th></tr>
<tr><td>Traditional DB vs Big Data (Lec −1)</td><td>expensive reliable central server, structured only, schema</td><td>cheap clusters that can fail, all data types, no schema</td></tr>
<tr><td>Scaling (Lec 00, 04)</td><td>Scale-Up: bigger machine, Cost ∝ N^1.8, hard limit, SPOF</td><td>Scale-Out: add commodity nodes (shared-nothing)</td></tr>
<tr><td>Schema (Lec 00)</td><td>Schema-on-Write = Structure First</td><td>Schema-on-Read = Data First</td></tr>
<tr><td>RDBMS vs Hadoop (Lec 04)</td><td>OLTP, ACID, fixed schema, scale up</td><td>OLAP, schema-on-read, scale out, fault tolerance</td></tr>
<tr><td>Batch vs Streaming (Lec 03)</td><td>Batch: periodic, higher latency, simpler, reports and model training</td><td>Streaming: continuous, low latency, event-driven, monitoring and alerts</td></tr>
<tr><td>ETL vs ELT (Lec 03)</td><td>ETL: transform before load, warehouse, structured, compliance</td><td>ELT: load raw into a data lake, transform after, all types, ML</td></tr></table>`);
const T_TOOL=AUTO(`<table dir="ltr"><tr><th>Need</th><th>Tool</th></tr>
<tr><td>Store huge files across machines</td><td>HDFS (NameNode = metadata, DataNode = blocks)</td></tr>
<tr><td>Batch parallel processing</td><td>MapReduce (Map → Shuffle &amp; Sort → Reduce)</td></tr>
<tr><td>Cluster resources (CPU, memory)</td><td>YARN (ResourceManager + NodeManager)</td></tr>
<tr><td>SQL on Hadoop</td><td>Hive (HiveQL)</td></tr>
<tr><td>Data-flow scripts</td><td>Pig (Pig Latin)</td></tr>
<tr><td>Fast random read/write, NoSQL</td><td>HBase</td></tr>
<tr><td>RDBMS ↔ Hadoop</td><td>Sqoop</td></tr>
<tr><td>Streaming and log ingestion</td><td>Flume (Source → Channel → Sink)</td></tr>
<tr><td>Job workflows</td><td>Oozie</td></tr>
<tr><td>Coordination, leader election</td><td>ZooKeeper</td></tr>
<tr><td>In-memory analytics, ML, streaming</td><td>Spark</td></tr>
<tr><td>Machine learning library (Lec −1)</td><td>Mahout</td></tr></table>`);
const T_CALC=AUTO(`<table dir="ltr"><tr><th>Calculation</th><th>Result</th><th>Lecture</th></tr>
<tr><td>500 cameras × 2 GB/day</td><td>1 TB/day · 30 TB/month · 365 TB/year</td><td>02</td></tr>
<tr><td>2 GB/day per camera in MB/s</td><td>2,000 MB ÷ 86,400 s ≈ 0.023 MB/s</td><td>02</td></tr>
<tr><td>× 500 cameras</td><td>≈ 11.5 MB/s ≈ 690 MB/minute</td><td>02</td></tr>
<tr><td>5,000 cameras × 2 GB/hour</td><td>10 TB/hour · 240 TB/day · 7.2 PB/month</td><td>04</td></tr>
<tr><td>512 MB file in HDFS</td><td>4 blocks of 128 MB on 4 machines</td><td>−1</td></tr>
<tr><td>4-hour job on 1 machine, split over 4</td><td>1 hour</td><td>−1</td></tr>
<tr><td>Smart meters every 15 minutes</td><td>96 million reads/day per million meters</td><td>−1</td></tr>
<tr><td>Units</td><td>each = 2¹⁰ = 1024 × the previous: KB, MB, GB, TB, PB, EB, ZB, YB; PB and up = Big Data</td><td>−1</td></tr></table>`);

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Lecture −1: مقدمة الـ Big Data و Hadoop",
 idea:"Big Data = داتا كبيرة ومعقدة لدرجة إن الأدوات التقليدية مش قادرة عليها. Structured / Semi / Unstructured (~80%). 5Vs. Analytics: Descriptive، Diagnostic، Predictive، Prescriptive. Hadoop = HDFS (تخزين) + MapReduce (معالجة)، وهو مش database ومش Big Data.",
 body:`<ul><li><strong>الموديل اتغير</strong>: زمان شركات قليلة بتنتج والباقي بيستهلك؛ دلوقتي كلنا بننتج وكلنا بنستهلك.</li>
 <li><strong>الأسباب</strong>: تطور التكنولوجيا، IoT، social media، قطاعات زي البنوك والصحة.</li>
 <li><strong>المصادر</strong>: Human generated (إيميلات، صور، تويتات) و Machine generated (sensors، logs) والتانية أكبر بكتير.</li>
 <li><strong>أنواع الداتا</strong>: Structured (tables، schema ثابت)، Semi-structured (JSON، XML، email)، Unstructured (صور، فيديو، نص حر) ≈ 80%.</li>
 <li><strong>Traditional vs Big Data</strong>: server مركزي غالي و structured بس و schema، مقابل clusters رخيصة ممكن تقع وكل أنواع الداتا ومن غير schema.</li>
 <li><strong>Analytics stages</strong>: Identifying Problem ← Designing Data Requirement ← Pre-processing ← Performing Analytics ← Visualizing.</li>
 <li><strong>Analytics types</strong>: Descriptive (إيه اللي بيحصل)، Diagnostic (ليه)، Predictive (إيه اللي ممكن يحصل)، Prescriptive (نعمل إيه).</li>
 <li><strong>مشاكل Big Data</strong>: تخزين داتا بتكبر exponentially، داتا structure معقد، معالجة بسرعة.</li>
 <li><strong>Hadoop</strong>: HDFS (blocks 128 MB، WORM، أي نوع داتا، من غير schema validation) + MapReduce (Map ثم Reduce بالتوازي، المعالجة بتروح للداتا). مميزاته: Scalable، Economical، Efficient، Reliable، Free.</li>
 <li><strong>Ecosystem</strong>: Hive (SQL)، Pig (Pig Latin)، Sqoop (RDBMS ↔ Hadoop)، Mahout (ML).</li>
 <li><strong>Use cases</strong>: Starbucks (سلوك العملاء)، P&amp;G (سلة المشتريات)، Walmart (طلب قبل إعصار)، IBM smart meters (كل 15 دقيقة ← time-of-use pricing).</li></ul>
 <p>صفحة المحاضرة: ${LNK("01-introduction","Lecture −1")}</p>`,
 example:"صور الموبايل والتويتات = human generated. حساسات العربية وسجلات السيرفرات = machine generated وأكبر بكتير.",
 mistake:"\"Hadoop هو Big Data\" أو \"Hadoop database\". السلايد صريح: مش ده ولا ده، هو framework/platform.",
 linkback:"الأساس لكل المحاضرات اللي بعدها.",
 q:{text:"\"إيه اللي هيحصل الشهر الجاي في المبيعات؟\" نوع الـ analytics:",opts:["Predictive","Descriptive","Diagnostic","Prescriptive"],correct:0,why:"what might happen."}},

{id:"p2",title:"Lecture 00: ليه الـ RDBMS وصل لسقف",
 idea:"4 حيطان: I/O bottleneck (الداتا > RAM)، Scale-Up غالي (Cost ∝ N^1.8، NUMA، SPOF)، ACID tax (locks و 2PC مع كتابات كتير)، Schema rigidity (sparse، nested، JSON بيتغير، JOINs ضخمة). ISO: too large, too fast, too diverse, or too changeable. Schema-on-Read و Shared-Nothing.",
 body:`<table><tr><th>الحيطة</th><th>المشكلة</th></tr>
 <tr><td><span class="en">I/O Bottleneck</span></td><td>in-place page updates؛ لما الـ working set أكبر من الـ RAM، الـ random disk seeks (5–10 ms HDD، 20–100 μs NVMe) بتبقى حيطة latency</td></tr>
 <tr><td><span class="en">Vertical Scaling</span></td><td>Cost ∝ N^1.8، NUMA bottlenecks، single point of failure</td></tr>
 <tr><td><span class="en">ACID Tax</span></td><td>strict ACID محتاج locking أو snapshot isolation أو 2PC؛ مع آلاف الكتابات الـ throughput بيقع exponentially</td></tr>
 <tr><td><span class="en">Schema Rigidity</span></td><td>sparse attributes، nested arrays، evolving JSON، والـ JOINs على مليارات الصفوف بتفشل</td></tr></table>
 <ul><li><strong>ISO/IEC 20546:2019</strong>: data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently. (NIST بنفس المعنى.)</li>
 <li><strong>Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable</strong>.</li>
 <li><strong>4 Vs هنا</strong>: Volume، Velocity، Variety، <strong>Variability</strong>.</li>
 <li><strong>Schema-on-Write</strong> = Structure First (تقليدي). <strong>Schema-on-Read</strong> = Data First (Big Data).</li>
 <li><strong>Shared-Nothing</strong> (Stonebraker 1986): كل node ليها CPU و memory و storage، وبيتكلموا بالـ network بس.</li>
 <li>الدرجات: Final 40، Midterm 20 (week 6)، Quiz 1 (week 4) و Quiz 2 (week 9) و Labs و Project 10 لكل واحد.</li></ul>
 <p>صفحة المحاضرة: ${LNK("02-foundations","Lecture 00")}</p>`,
 example:"مكتبة: Schema-on-Write زي إنك ترتب كل كتاب في رفه قبل ما تدخله. Schema-on-Read زي إنك ترمي كله في مخزن وترتب لما تحتاج.",
 mistake:"الخلط بين 4Vs هنا (Variability) و 5Vs في Lecture −1 و 02 (Veracity، Value). حدد المحاضرة.",
 linkback:"بيشرح ليه Hadoop (Lecture −1 و 04) لازم.",
 q:{text:"Strict ACID مع آلاف الكتابات المتزامنة بيعمل:",opts:["Lock contention و throughput بيقع","Schema-on-Read","Scale-out أرخص","Sparse attributes"],correct:0,why:"ACID concurrency tax."}},

{id:"p3",title:"Lecture 02: الـ 5Vs",
 idea:"من 3Vs (Volume، Velocity، Variety) لـ 5Vs بإضافة Veracity و Value. كل V بيفرض technology: Volume ← Hadoop/HDFS، Velocity ← Spark Streaming/Kafka، Variety ← NoSQL، Veracity ← Data engineering، Value ← Analytics/AI.",
 body:`${T_5V}
 <ul><li>Data explosion: 2 ZB (2010) ← 181 ZB متوقع (2030)؛ 90% من داتا العالم اتعملت في آخر سنتين.</li>
 <li>الـ DB التقليدية: structured، MB–GB، server واحد. المطلوب: TB–EB، real-time، أنواع كتير، distributed.</li>
 <li><strong>Variety</strong>: unstructured 80–90%؛ أكبر تحدي integration؛ الحلول NoSQL، data lakes، pipelines.</li>
 <li><strong>Veracity</strong>: Missing، Duplicate، Incorrect/Noisy، Inconsistency، Bias. Garbage In ← Garbage Out.</li>
 <li><strong>Value</strong>: الداتا لوحدها ملهاش قيمة: Raw Data ← Information ← Analytics ← Knowledge ← Decision ← Business Value.</li>
 <li>Industries: Uber = Velocity، Netflix = Variety و Value، البنوك = Velocity و Veracity (fraud).</li>
 <li>الحسبة: 500 كاميرا × 2 GB/يوم = 1 TB/يوم = 30 TB/شهر = 365 TB/سنة؛ ≈ 11.5 MB/s ≈ 690 MB/دقيقة.</li></ul>
 <p>صفحة المحاضرة: ${LNK("03-five-vs","Lecture 02")}</p>`,
 example:"Uber: الـ V المسيطر Velocity، لازم يربط العربية بالراكب في ثواني.",
 mistake:"افتكار إن Value V من الـ 3Vs الأصلية. الأصلية Volume و Velocity و Variety بس.",
 linkback:"تفصيل للـ 5Vs اللي اتذكرت في Lecture −1.",
 q:{text:"داتا فيها duplicates و missing values: الـ V:",opts:["Veracity","Velocity","Volume","Value"],correct:0,why:"جودة وثقة."}},

{id:"p4",title:"Lecture 03: Data Acquisition و Integration",
 idea:"Lifecycle: Sources ← Collection ← Transfer ← Storage ← Processing ← Analytics. مصادر: Human، Machine، Enterprise. 6 طرق: Batch، Streaming، API، Database extraction، File-based، Sensor. Integration: Ingestion ← Transformation ← Mapping ← Quality. ETL مقابل ELT.",
 body:`<ul><li><strong>Sources</strong>: human-generated، machine-generated (من غير تدخل بشري)، enterprise (ERP، CRM، databases، logs).</li>
 <li><strong>6 acquisition methods</strong>: Batch (دوري)، Streaming (real-time؛ Kafka، Flink، Kinesis، Spark Streaming)، API (GET/POST/PUT/DELETE ← JSON)، Database extraction (full أو incremental، CDC)، File-based (CSV، Excel، JSON، logs: الأبسط والأشهر)، Sensor (IoT time-series).</li>
 <li><strong>Acquisition challenges</strong>: Massive volume، High velocity، High variety، Data quality، Connectivity، Security &amp; privacy.</li>
 <li><strong>Integration</strong> = دمج مصادر كتير في view واحد متسق؛ من غيره silos. تحدياته: Different formats، Different schemas، Data quality، Data silos، Scalability، Security.</li>
 <li><strong>Schema mapping</strong>: تحليل الـ schemas ← mapping rules (userId←id، fullName←name) ← transform ← validate ← load.</li>
 <li><strong>Transformation</strong>: Cleaning ← Standardization ← Conversion ← Enrichment ← Validation.</li>
 <li><strong>Unified data platform</strong> (data lake، single source of truth) و <strong>data pipeline</strong> (الطريق الأوتوماتيكي من المصدر للقيمة).</li>
 <li><strong>Trade-offs</strong>: Cost، Performance، Scalability، Complexity، Governance، Reliability. No one-size-fits-all.</li>
 <li><strong>Quality controls</strong>: Validation، Cleaning، Deduplication، Governance، Monitoring، Metrics.</li></ul>
 <p>صفحة المحاضرة: ${LNK("04-acquisition-integration","Lecture 03")}</p>`,
 example:"تقرير مبيعات آخر الشهر = Batch. تنبيه احتيال وقت ما الكارت يتسحب = Streaming.",
 mistake:"\"ETL و ELT نفس الحاجة\". الفرق في ترتيب Transform و Load ومكانه (warehouse مقابل data lake).",
 linkback:"خطوة Ingestion في الـ pipeline (Lecture 04: Flume و Sqoop).",
 q:{text:"تحميل الداتا الخام في data lake وبعدين التحويل جوه المنصة:",opts:["ELT","ETL","Batch only","Schema mapping"],correct:0,why:"Extract، Load، Transform."}},

{id:"p5",title:"Lecture 04: Hadoop Ecosystem",
 idea:"Hadoop = open-source framework لتخزين ومعالجة داتا ضخمة على clusters من أجهزة عادية؛ مش database ومش Big Data، ecosystem. Core: HDFS (storage) + MapReduce (processing) + YARN (resources). حوالينهم Hive، Pig، HBase، Sqoop، Flume، Oozie، ZooKeeper، Spark.",
 body:`<ul><li><strong>Single server</strong>: storage limits، processing bottlenecks، expensive scaling، SPOF، difficult recovery.</li>
 <li><strong>Distributed / cluster computing</strong>: الشغل متوزع على nodes كتير بيشتغلوا كنظام واحد.</li>
 <li><strong>Design philosophy</strong>: Scale Out Not Up، Expect Hardware Failures، Move Compute Close to Data، Commodity Hardware، Parallel، Open.</li>
 <li><strong>HDFS</strong>: blocks على DataNodes كتير؛ <strong>NameNode</strong> = metadata (أسماء، أماكن الـ blocks، permissions)، <strong>DataNode</strong> = الـ blocks؛ replication.</li>
 <li><strong>MapReduce</strong>: Map ← Shuffle &amp; Sort (تجميع نفس الـ keys) ← Reduce؛ batch.</li>
 <li><strong>YARN</strong>: ResourceManager (global) + NodeManager (لكل node).</li>
 <li>Data flow: Ingestion (Flume/Sqoop) ← Storage (HDFS) ← Processing (MapReduce/Spark) ← Access (Hive/HBase) ← Decision support.</li>
 <li><strong>RDBMS vs Hadoop</strong>: OLTP/ACID/scale up مقابل OLAP/schema-on-read/scale out. <strong>Hadoop vs Spark</strong>: Spark مش بديل؛ Integrate, Don't Replace.</li>
 <li>Trade-offs: مكسب (horizontal scaling، fault tolerance، تكلفة أقل، تخزين ضخم) مقابل تمن (complexity، coordination، management، أدوات كتير).</li>
 <li>الحسبة: 5,000 كاميرا × 2 GB/ساعة = 10 TB/ساعة = 240 TB/يوم = 7.2 PB/شهر ← حل architectural مش server أكبر.</li></ul>
 <p>صفحة المحاضرة: ${LNK("05-hadoop-ecosystem","Lecture 04")}</p>`,
 example:"مدينة ذكية: Flume بيلم logs الكاميرات، HDFS بيخزن، Spark بيحلل، Hive بيخلّي المحلل يسأل بـ SQL.",
 mistake:"\"NameNode بيخزن الداتا\". لأ، بيخزن الـ metadata بس؛ الداتا في الـ DataNodes.",
 linkback:"Lecture −1 قدّمت HDFS و MapReduce؛ هنا الـ ecosystem كامل مع YARN.",
 q:{text:"أنهي component بيوزّع الـ CPU والـ memory على الـ applications؟",opts:["YARN","HDFS","Hive","Sqoop"],correct:0,why:"Resource management."}},

{id:"p6",title:"الـ Vs: أنهي موديل وأنهي V؟",
 idea:"3Vs الأصلية (Volume، Velocity، Variety)؛ Lecture 00 (NIST): 4Vs بـ Variability؛ Lectures −1 و 02: 5Vs بـ Veracity و Value. حدد الـ V من السؤال: كمية، سرعة، أنواع، ثقة، قيمة، أو تغيّر.",
 body:`${T_VS}
 <h3>درّب نفسك: أنهي V؟</h3><div class="drill" data-drill="v"></div>`,
 example:"\"آلاف البوستات في الثانية\" = Velocity. \"ملايين البوستات\" = Volume. \"نص وصور وفيديو\" = Variety. \"الأنماط بتتغير\" = Variability.",
 mistake:"الإجابة بـ 5Vs على سؤال من Lecture 00 بيسأل عن الـ 4Vs. الـ 4Vs فيها Variability مش Veracity.",
 linkback:"p2 و p3.",
 q:{text:"الـ V الموجودة في Lecture 00 ومش في الـ 5Vs:",opts:["Variability","Veracity","Value","Volume"],correct:0,why:"NIST 4Vs."}},

{id:"p7",title:"المقارنات اللي بتيجي في الامتحان",
 idea:"Traditional vs Big Data، Scale-Up vs Scale-Out، Schema-on-Write vs Read، RDBMS vs Hadoop، Batch vs Streaming، ETL vs ELT.",
 body:`${T_CMP}`,
 example:"Scale-Up = تشتري عربية أكبر. Scale-Out = تشتري كذا عربية عادية.",
 mistake:"قلب ETL و ELT، أو Schema-on-Write و Read. افتكر: الحروف بالترتيب (ETL: Transform قبل Load، ELT: Load قبل Transform).",
 linkback:"من كل المحاضرات.",
 q:{text:"Schema-on-Read معناها:",opts:["خزّن الأول وحدد الشكل وقت الاستخدام","حدد الشكل قبل التخزين","مفيش schema أبداً","ACID"],correct:0,why:"Data First."}},

{id:"p8",title:"الأداة المناسبة لكل احتياج",
 idea:"HDFS تخزين، MapReduce batch، YARN resources، Hive SQL، Pig Pig Latin، HBase NoSQL سريع، Sqoop RDBMS ↔ Hadoop، Flume logs/streams، Oozie workflows، ZooKeeper coordination، Spark in-memory analytics، Mahout ML.",
 body:`${T_TOOL}
 <h3>درّب نفسك: أنهي أداة؟</h3><div class="drill" data-drill="tool"></div>`,
 example:"محلل بيعرف SQL بس وعايز يسأل الداتا اللي في HDFS ← Hive.",
 mistake:"الخلط بين Sqoop (databases) و Flume (logs و streams). الاتنين ingestion بس مصدرهم مختلف.",
 linkback:"Lecture 04 (والـ 4 الأوائل من Lecture −1).",
 q:{text:"نقل جداول MySQL لـ HDFS:",opts:["Sqoop","Flume","Oozie","Pig"],correct:0,why:"RDBMS ↔ Hadoop."}},

{id:"p9",title:"الحسابات",
 idea:"500 × 2 GB/يوم = 1 TB/يوم (30 TB/شهر، 365 TB/سنة، ≈ 11.5 MB/s). 5,000 × 2 GB/ساعة = 10 TB/ساعة (240 TB/يوم، 7.2 PB/شهر). 512 MB ← 4 blocks × 128 MB. 4 ساعات على جهاز ← ساعة على 4.",
 body:`${T_CALC}
 <p><strong>الطريقة</strong>: عدد الأجهزة × المعدل، وبعدين حوّل الوحدة (× 24 للساعات، × 30 للشهر). للسرعة: حوّل GB لـ MB (× 1000 زي السلايد) واقسم على 86,400 ثانية في اليوم.</p>
 <h3>درّب نفسك</h3><div class="drill" data-drill="calc"></div>`,
 example:"100 كاميرا × 1 GB/ساعة = 100 GB/ساعة = 2.4 TB/يوم.",
 mistake:"الخلط بين المثالين: Lecture 02 = 500 كاميرا × 2 GB في اليوم؛ Lecture 04 = 5,000 كاميرا × 2 GB في الساعة.",
 linkback:"p3 و p5 و p1.",
 q:{text:"1 GB file في HDFS بـ blocks 128 MB:",opts:["8 blocks","4 blocks","10 blocks","1 block"],correct:0,why:"1024 / 128."}},

{id:"p10",title:"أنواع ومراحل الـ Analytics",
 idea:"Descriptive (إيه اللي بيحصل)، Diagnostic (ليه حصل)، Predictive (إيه اللي ممكن يحصل)، Prescriptive (نعمل إيه). المراحل: Identify problem ← Design data requirement ← Pre-process ← Analyze ← Visualize.",
 body:`<table><tr><th>Type</th><th>السؤال</th></tr><tr><td><span class="en">Descriptive</span></td><td>What is happening?</td></tr><tr><td><span class="en">Diagnostic</span></td><td>Why did it happen?</td></tr><tr><td><span class="en">Predictive</span></td><td>What might happen?</td></tr><tr><td><span class="en">Prescriptive</span></td><td>What action should we take?</td></tr></table>
 <p>Goals: منظمات أذكى وأكفأ، عمليات أحسن من سلوك العملاء، تكلفة أقل، منتجات جيل جديد.</p>
 <h3>درّب نفسك</h3><div class="drill" data-drill="an"></div>`,
 example:"Walmart قبل الإعصار: Predictive (هيشتروا إيه؟) وبعدين Prescriptive (نزوّد المخزون).",
 mistake:"الخلط بين Predictive و Prescriptive: الأول بيتوقع، التاني بيقول تعمل إيه.",
 linkback:"Lecture −1.",
 q:{text:"\"المبيعات وقعت الشهر اللي فات بسبب إيه؟\":",opts:["Diagnostic","Descriptive","Predictive","Prescriptive"],correct:0,why:"why."}},

{id:"p11",title:"الفخاخ المتكررة",
 idea:"أغلب الغلط: Hadoop = database، NameNode بيخزن داتا، 4Vs مقابل 5Vs، ETL مقابل ELT، Sqoop مقابل Flume، والحسابات.",
 body:`<table><tr><th>الفخ</th><th>الصح</th></tr>
 <tr><td>Hadoop هو Big Data / database</td><td>framework / ecosystem</td></tr>
 <tr><td>NameNode بيخزن الـ blocks</td><td>NameNode = metadata، DataNode = blocks</td></tr>
 <tr><td>Value من الـ 3Vs الأصلية</td><td>Volume، Velocity، Variety</td></tr>
 <tr><td>4Vs فيها Veracity</td><td>4Vs (Lec 00) فيها Variability</td></tr>
 <tr><td>Scale-Up أرخص في الحجم الكبير</td><td>Cost ∝ N^1.8، Scale-Out أرخص</td></tr>
 <tr><td>Schema-on-Write للـ Big Data</td><td>Big Data = Schema-on-Read</td></tr>
 <tr><td>ETL بيحمّل الخام في data lake</td><td>ده ELT</td></tr>
 <tr><td>Sqoop للـ logs</td><td>Sqoop = RDBMS، Flume = logs/streams</td></tr>
 <tr><td>Spark بيلغي Hadoop</td><td>Integrate, Don't Replace</td></tr>
 <tr><td>Structured هي الأغلبية</td><td>Unstructured ≈ 80–90%</td></tr>
 <tr><td>HDFS بيعمل schema validation</td><td>WORM ومن غير schema validation</td></tr>
 <tr><td>MapReduce real-time</td><td>batch</td></tr></table>`,
 example:"قبل ما تجاوب: حدد المحاضرة، وبعدين الكلمة المفتاحية (SQL ← Hive، logs ← Flume، metadata ← NameNode).",
 mistake:"الحفظ من غير ما تربط كل أداة بالاحتياج بتاعها.",
 linkback:"ملخص لكل اللي فات.",
 q:{text:"MapReduce نوع معالجته:",opts:["Batch","Real-time streaming","Interactive SQL","Graph"],correct:0,why:"batch processing model."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Lecture −1: introduction to Big Data and Hadoop",
 idea:"Big Data = data so large and complex that traditional tools cannot handle it. Structured / semi / unstructured (~80%). The 5Vs. Analytics: descriptive, diagnostic, predictive, prescriptive. Hadoop = HDFS (storage) + MapReduce (processing); it is not a database and not Big Data.",
 body:`<ul><li><strong>The model changed</strong>: a few companies used to produce data and everyone else consumed; now all of us produce and all of us consume.</li>
 <li><strong>Causes</strong>: evolving technology, IoT, social media, sectors such as banking and healthcare.</li>
 <li><strong>Sources</strong>: human generated (emails, photos, tweets) and machine generated (sensors, logs), the second far larger.</li>
 <li><strong>Data types</strong>: structured (tables, fixed schema), semi-structured (JSON, XML, email), unstructured (images, video, free text) ≈ 80%.</li>
 <li><strong>Traditional vs Big Data</strong>: an expensive central server, structured only, with a schema, vs cheap clusters that can fail, all data types, no schema.</li>
 <li><strong>Analytics stages</strong>: identifying the problem → designing the data requirement → pre-processing → performing analytics → visualising.</li>
 <li><strong>Analytics types</strong>: descriptive (what is happening), diagnostic (why), predictive (what might happen), prescriptive (what to do).</li>
 <li><strong>Big Data problems</strong>: storing exponentially growing data, data with complex structure, processing it fast.</li>
 <li><strong>Hadoop</strong>: HDFS (128 MB blocks, WORM, any data type, no schema validation) + MapReduce (map then reduce in parallel; processing moves to the data). Strengths: scalable, economical, efficient, reliable, free.</li>
 <li><strong>Ecosystem</strong>: Hive (SQL), Pig (Pig Latin), Sqoop (RDBMS ↔ Hadoop), Mahout (ML).</li>
 <li><strong>Use cases</strong>: Starbucks (customer behaviour), P&amp;G (shopping baskets), Walmart (demand before a hurricane), IBM smart meters (every 15 minutes → time-of-use pricing).</li></ul>
 <p>Lecture page: ${LNK("01-introduction","Lecture −1")}</p>`,
 example:"Phone photos and tweets = human generated. Car sensors and server logs = machine generated, and far bigger.",
 mistake:"\"Hadoop is Big Data\" or \"Hadoop is a database\". The slide is explicit: neither; it is a framework/platform.",
 linkback:"The base for all the later lectures.",
 q:{text:"\"What will sales be next month?\" is which type of analytics?",opts:["Predictive","Descriptive","Diagnostic","Prescriptive"],correct:0,why:"What might happen."}},

{id:"p2",title:"Lecture 00: why RDBMSs hit a ceiling",
 idea:"Four walls: the I/O bottleneck (data > RAM), expensive scale-up (Cost ∝ N^1.8, NUMA, SPOF), the ACID tax (locks and 2PC under many writes), schema rigidity (sparse, nested, evolving JSON, huge JOINs). ISO: too large, too fast, too diverse, or too changeable. Schema-on-read and shared-nothing.",
 body:`<table><tr><th>Wall</th><th>Problem</th></tr>
 <tr><td><span class="en">I/O bottleneck</span></td><td>In-place page updates; once the working set exceeds RAM, random disk seeks (5–10 ms HDD, 20–100 μs NVMe) become a latency wall</td></tr>
 <tr><td><span class="en">Vertical scaling</span></td><td>Cost ∝ N^1.8, NUMA bottlenecks, single point of failure</td></tr>
 <tr><td><span class="en">ACID tax</span></td><td>Strict ACID needs locking, snapshot isolation or 2PC; with thousands of writes, throughput collapses exponentially</td></tr>
 <tr><td><span class="en">Schema rigidity</span></td><td>Sparse attributes, nested arrays, evolving JSON; JOINs over billions of rows fail</td></tr></table>
 <ul><li><strong>ISO/IEC 20546:2019</strong>: data that is too large, too fast, too diverse, or too changeable for traditional systems to handle efficiently. (NIST says the same.)</li>
 <li><strong>Big Data = Too Much + Too Fast + Too Different + Sometimes Too Unpredictable</strong>.</li>
 <li><strong>4 Vs here</strong>: Volume, Velocity, Variety, <strong>Variability</strong>.</li>
 <li><strong>Schema-on-write</strong> = structure first (traditional). <strong>Schema-on-read</strong> = data first (Big Data).</li>
 <li><strong>Shared-nothing</strong> (Stonebraker 1986): each node has its own CPU, memory and storage; they talk only over the network.</li>
 <li>Grades: final 40, midterm 20 (week 6), quiz 1 (week 4), quiz 2 (week 9), labs and project 10 each.</li></ul>
 <p>Lecture page: ${LNK("02-foundations","Lecture 00")}</p>`,
 example:"A library: schema-on-write is shelving every book before it enters; schema-on-read is dumping everything in a store room and sorting when you need it.",
 mistake:"Mixing up the 4Vs here (variability) with the 5Vs of Lectures −1 and 02 (veracity, value). Check which lecture.",
 linkback:"Explains why Hadoop (Lectures −1 and 04) is needed.",
 q:{text:"Strict ACID under thousands of concurrent writes causes:",opts:["Lock contention and collapsing throughput","Schema-on-read","Cheaper scale-out","Sparse attributes"],correct:0,why:"The ACID concurrency tax."}},

{id:"p3",title:"Lecture 02: the 5Vs",
 idea:"From the 3Vs (volume, velocity, variety) to the 5Vs by adding veracity and value. Each V imposes a technology: volume → Hadoop/HDFS, velocity → Spark Streaming/Kafka, variety → NoSQL, veracity → data engineering, value → analytics/AI.",
 body:`${T_5V}
 <ul><li>Data explosion: 2 ZB (2010) → 181 ZB forecast (2030); 90% of the world's data was created in the last two years.</li>
 <li>Traditional DBs: structured, MB–GB, one server. Needed now: TB–EB, real-time, many types, distributed.</li>
 <li><strong>Variety</strong>: unstructured is 80–90%; the biggest challenge is integration; answers are NoSQL, data lakes, pipelines.</li>
 <li><strong>Veracity</strong>: missing, duplicate, incorrect/noisy, inconsistent, biased. Garbage in → garbage out.</li>
 <li><strong>Value</strong>: data alone has none: raw data → information → analytics → knowledge → decision → business value.</li>
 <li>Industries: Uber = velocity, Netflix = variety and value, banks = velocity and veracity (fraud).</li>
 <li>The calculation: 500 cameras × 2 GB/day = 1 TB/day = 30 TB/month = 365 TB/year; ≈ 11.5 MB/s ≈ 690 MB/minute.</li></ul>
 <p>Lecture page: ${LNK("03-five-vs","Lecture 02")}</p>`,
 example:"Uber: the dominant V is velocity; it must match car and rider in seconds.",
 mistake:"Thinking value is one of the original 3Vs. The originals are volume, velocity and variety only.",
 linkback:"Details the 5Vs mentioned in Lecture −1.",
 q:{text:"Data with duplicates and missing values is a problem of:",opts:["Veracity","Velocity","Volume","Value"],correct:0,why:"Quality and trust."}},

{id:"p4",title:"Lecture 03: data acquisition and integration",
 idea:"Lifecycle: sources → collection → transfer → storage → processing → analytics. Sources: human, machine, enterprise. Six methods: batch, streaming, API, database extraction, file-based, sensor. Integration: ingestion → transformation → mapping → quality. ETL vs ELT.",
 body:`<ul><li><strong>Sources</strong>: human-generated, machine-generated (no human involvement), enterprise (ERP, CRM, databases, logs).</li>
 <li><strong>Six acquisition methods</strong>: batch (periodic), streaming (real time; Kafka, Flink, Kinesis, Spark Streaming), API (GET/POST/PUT/DELETE → JSON), database extraction (full or incremental, CDC), file-based (CSV, Excel, JSON, logs: the simplest and most common), sensor (IoT time series).</li>
 <li><strong>Acquisition challenges</strong>: massive volume, high velocity, high variety, data quality, connectivity, security &amp; privacy.</li>
 <li><strong>Integration</strong> = combining many sources into one consistent view; without it, silos. Challenges: different formats, different schemas, data quality, data silos, scalability, security.</li>
 <li><strong>Schema mapping</strong>: analyse the schemas → mapping rules (userId→id, fullName→name) → transform → validate → load.</li>
 <li><strong>Transformation</strong>: cleaning → standardisation → conversion → enrichment → validation.</li>
 <li><strong>Unified data platform</strong> (data lake, single source of truth) and <strong>data pipeline</strong> (the automated route from source to value).</li>
 <li><strong>Trade-offs</strong>: cost, performance, scalability, complexity, governance, reliability. No one-size-fits-all.</li>
 <li><strong>Quality controls</strong>: validation, cleaning, deduplication, governance, monitoring, metrics.</li></ul>
 <p>Lecture page: ${LNK("04-acquisition-integration","Lecture 03")}</p>`,
 example:"An end-of-month sales report = batch. A fraud alert the moment a card is swiped = streaming.",
 mistake:"\"ETL and ELT are the same.\" They differ in the order of transform and load and where it happens (warehouse vs data lake).",
 linkback:"The ingestion step of the pipeline (Lecture 04: Flume and Sqoop).",
 q:{text:"Loading raw data into a data lake, then transforming inside the platform:",opts:["ELT","ETL","Batch only","Schema mapping"],correct:0,why:"Extract, load, transform."}},

{id:"p5",title:"Lecture 04: the Hadoop ecosystem",
 idea:"Hadoop = an open-source framework to store and process huge data on clusters of ordinary machines; not a database and not Big Data, an ecosystem. Core: HDFS (storage) + MapReduce (processing) + YARN (resources). Around them: Hive, Pig, HBase, Sqoop, Flume, Oozie, ZooKeeper, Spark.",
 body:`<ul><li><strong>A single server</strong>: storage limits, processing bottlenecks, expensive scaling, SPOF, difficult recovery.</li>
 <li><strong>Distributed / cluster computing</strong>: work spread across many nodes acting as one system.</li>
 <li><strong>Design philosophy</strong>: scale out not up, expect hardware failures, move compute close to data, commodity hardware, parallel, open.</li>
 <li><strong>HDFS</strong>: blocks across many DataNodes; <strong>NameNode</strong> = metadata (names, block locations, permissions), <strong>DataNode</strong> = the blocks; replication.</li>
 <li><strong>MapReduce</strong>: map → shuffle &amp; sort (group same keys) → reduce; batch.</li>
 <li><strong>YARN</strong>: ResourceManager (global) + NodeManager (per node).</li>
 <li>Data flow: ingestion (Flume/Sqoop) → storage (HDFS) → processing (MapReduce/Spark) → access (Hive/HBase) → decision support.</li>
 <li><strong>RDBMS vs Hadoop</strong>: OLTP/ACID/scale up vs OLAP/schema-on-read/scale out. <strong>Hadoop vs Spark</strong>: Spark is not a replacement; integrate, don't replace.</li>
 <li>Trade-offs: gains (horizontal scaling, fault tolerance, lower cost, massive storage) vs costs (complexity, coordination, management, many tools).</li>
 <li>The calculation: 5,000 cameras × 2 GB/hour = 10 TB/hour = 240 TB/day = 7.2 PB/month → an architectural answer, not a bigger server.</li></ul>
 <p>Lecture page: ${LNK("05-hadoop-ecosystem","Lecture 04")}</p>`,
 example:"A smart city: Flume collects camera logs, HDFS stores, Spark analyses, Hive lets the analyst ask in SQL.",
 mistake:"\"The NameNode stores the data.\" No, only the metadata; the data lives on the DataNodes.",
 linkback:"Lecture −1 introduced HDFS and MapReduce; here is the full ecosystem with YARN.",
 q:{text:"Which component allocates CPU and memory to applications?",opts:["YARN","HDFS","Hive","Sqoop"],correct:0,why:"Resource management."}},

{id:"p6",title:"The Vs: which model, which V?",
 idea:"The original 3Vs (volume, velocity, variety); Lecture 00 (NIST): 4Vs with variability; Lectures −1 and 02: 5Vs with veracity and value. Identify the V from the question: amount, speed, types, trust, value, or change.",
 body:`${T_VS}
 <h3>Practice: which V?</h3><div class="drill" data-drill="v"></div>`,
 example:"\"Thousands of posts per second\" = velocity. \"Millions of posts\" = volume. \"Text, images, video\" = variety. \"Patterns keep changing\" = variability.",
 mistake:"Answering with the 5Vs when a Lecture 00 question asks for the 4Vs. The 4Vs include variability, not veracity.",
 linkback:"p2 and p3.",
 q:{text:"The V in Lecture 00 that is not in the 5Vs:",opts:["Variability","Veracity","Value","Volume"],correct:0,why:"NIST's 4Vs."}},

{id:"p7",title:"The comparisons that come up in exams",
 idea:"Traditional vs Big Data, scale-up vs scale-out, schema-on-write vs read, RDBMS vs Hadoop, batch vs streaming, ETL vs ELT.",
 body:`${T_CMP}`,
 example:"Scale-up = buy a bigger car. Scale-out = buy several ordinary cars.",
 mistake:"Swapping ETL and ELT, or schema-on-write and read. Remember: the letters give the order (ETL: transform before load).",
 linkback:"From every lecture.",
 q:{text:"Schema-on-read means:",opts:["Store first, decide the shape when using it","Decide the shape before storing","Never any schema","ACID"],correct:0,why:"Data first."}},

{id:"p8",title:"The right tool for each need",
 idea:"HDFS storage, MapReduce batch, YARN resources, Hive SQL, Pig Pig Latin, HBase fast NoSQL, Sqoop RDBMS ↔ Hadoop, Flume logs/streams, Oozie workflows, ZooKeeper coordination, Spark in-memory analytics, Mahout ML.",
 body:`${T_TOOL}
 <h3>Practice: which tool?</h3><div class="drill" data-drill="tool"></div>`,
 example:"An analyst who only knows SQL wants to query data in HDFS → Hive.",
 mistake:"Mixing up Sqoop (databases) and Flume (logs and streams). Both ingest, from different sources.",
 linkback:"Lecture 04 (and the first four from Lecture −1).",
 q:{text:"Moving MySQL tables into HDFS:",opts:["Sqoop","Flume","Oozie","Pig"],correct:0,why:"RDBMS ↔ Hadoop."}},

{id:"p9",title:"The calculations",
 idea:"500 × 2 GB/day = 1 TB/day (30 TB/month, 365 TB/year, ≈ 11.5 MB/s). 5,000 × 2 GB/hour = 10 TB/hour (240 TB/day, 7.2 PB/month). 512 MB → 4 blocks × 128 MB. 4 hours on one machine → 1 hour on four.",
 body:`${T_CALC}
 <p><strong>Method</strong>: number of devices × rate, then convert the unit (× 24 for hours, × 30 for a month). For speed: convert GB to MB (× 1000 as on the slide) and divide by the 86,400 seconds in a day.</p>
 <h3>Practice</h3><div class="drill" data-drill="calc"></div>`,
 example:"100 cameras × 1 GB/hour = 100 GB/hour = 2.4 TB/day.",
 mistake:"Mixing the two examples: Lecture 02 = 500 cameras × 2 GB per day; Lecture 04 = 5,000 cameras × 2 GB per hour.",
 linkback:"p3, p5 and p1.",
 q:{text:"A 1 GB file in HDFS with 128 MB blocks:",opts:["8 blocks","4 blocks","10 blocks","1 block"],correct:0,why:"1024 / 128."}},

{id:"p10",title:"Analytics types and stages",
 idea:"Descriptive (what is happening), diagnostic (why it happened), predictive (what might happen), prescriptive (what to do). Stages: identify problem → design data requirement → pre-process → analyse → visualise.",
 body:`<table><tr><th>Type</th><th>Question</th></tr><tr><td><span class="en">Descriptive</span></td><td>What is happening?</td></tr><tr><td><span class="en">Diagnostic</span></td><td>Why did it happen?</td></tr><tr><td><span class="en">Predictive</span></td><td>What might happen?</td></tr><tr><td><span class="en">Prescriptive</span></td><td>What action should we take?</td></tr></table>
 <p>Goals: smarter, more efficient organisations; optimised operations from customer behaviour; lower costs; next-generation products.</p>
 <h3>Practice</h3><div class="drill" data-drill="an"></div>`,
 example:"Walmart before a hurricane: predictive (what will people buy?), then prescriptive (stock up).",
 mistake:"Confusing predictive and prescriptive: the first forecasts, the second says what to do.",
 linkback:"Lecture −1.",
 q:{text:"\"Why did sales drop last month?\":",opts:["Diagnostic","Descriptive","Predictive","Prescriptive"],correct:0,why:"Why."}},

{id:"p11",title:"The recurring traps",
 idea:"Most mistakes: Hadoop = database, the NameNode stores data, 4Vs vs 5Vs, ETL vs ELT, Sqoop vs Flume, and the arithmetic.",
 body:`<table><tr><th>Trap</th><th>Correct</th></tr>
 <tr><td>Hadoop is Big Data / a database</td><td>A framework / ecosystem</td></tr>
 <tr><td>The NameNode stores blocks</td><td>NameNode = metadata, DataNode = blocks</td></tr>
 <tr><td>Value is one of the original 3Vs</td><td>Volume, velocity, variety</td></tr>
 <tr><td>The 4Vs include veracity</td><td>The 4Vs (Lec 00) include variability</td></tr>
 <tr><td>Scale-up is cheaper at large size</td><td>Cost ∝ N^1.8; scale-out is cheaper</td></tr>
 <tr><td>Big Data uses schema-on-write</td><td>Big Data = schema-on-read</td></tr>
 <tr><td>ETL loads raw data into a data lake</td><td>That is ELT</td></tr>
 <tr><td>Sqoop is for logs</td><td>Sqoop = RDBMS, Flume = logs/streams</td></tr>
 <tr><td>Spark replaces Hadoop</td><td>Integrate, don't replace</td></tr>
 <tr><td>Structured data is the majority</td><td>Unstructured ≈ 80–90%</td></tr>
 <tr><td>HDFS validates the schema</td><td>WORM, no schema validation</td></tr>
 <tr><td>MapReduce is real-time</td><td>Batch</td></tr></table>`,
 example:"Before answering: identify the lecture, then the keyword (SQL → Hive, logs → Flume, metadata → NameNode).",
 mistake:"Memorising without linking each tool to its need.",
 linkback:"A summary of everything above.",
 q:{text:"MapReduce's processing model is:",opts:["Batch","Real-time streaming","Interactive SQL","Graph"],correct:0,why:"A batch processing model."}}
];

const LECTURE={
key:"big-data/r01",
kind:"review",
title:"Big Data - Midterm Review",
course:{ar:"Big Data",en:"Big Data"},
number:1,
math:false,
meta:{
 ar:{title:"مراجعة الميدترم · Big Data",sub:"Lectures −1، 00، 02، 03، 04 · المقارنات والأدوات والحسابات · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'الملخصات من صفحات المحاضرات الخمسة. السكاشن مش في الامتحان.'},
 en:{title:"Big Data · Midterm Review",sub:"Lectures −1, 00, 02, 03, 04 · comparisons, tools and calculations · study guide",
     foot:'Summaries from the five lecture pages. The sections are not in the exam.'}
},
parts:{ar:AR,en:EN},
drills:{
 v:{choices:[{v:"vol",label:"Volume"},{v:"vel",label:"Velocity"},{v:"var",label:"Variety"},{v:"ver",label:"Veracity"},{v:"val",label:"Value"},{v:"vab",label:"Variability"}],
  ar:[{t:"ملايين البوستات",a:"vol",why:"الكمية."},{t:"آلاف البوستات في الثانية",a:"vel",why:"السرعة."},{t:"نص وصور وفيديو وصوت",a:"var",why:"الأنواع."},{t:"داتا فيها duplicates و bias",a:"ver",why:"الثقة."},{t:"تحويل الداتا لقرار بيكسب فلوس",a:"val",why:"القيمة."},{t:"أنماط الداتا بتتغير باستمرار (Lec 00)",a:"vab",why:"التغير."},{t:"Uber لازم يرد في ثواني",a:"vel",why:"real-time."},{t:"365 TB في السنة",a:"vol",why:"الحجم."}],
  en:[{t:"Millions of posts",a:"vol",why:"Amount."},{t:"Thousands of posts per second",a:"vel",why:"Speed."},{t:"Text, images, video, audio",a:"var",why:"Types."},{t:"Data with duplicates and bias",a:"ver",why:"Trust."},{t:"Turning data into a profitable decision",a:"val",why:"Value."},{t:"Data patterns keep changing (Lec 00)",a:"vab",why:"Change."},{t:"Uber must respond in seconds",a:"vel",why:"Real time."},{t:"365 TB a year",a:"vol",why:"Size."}]},
 tool:{choices:[{v:"hdfs",label:"HDFS"},{v:"mr",label:"MapReduce"},{v:"yarn",label:"YARN"},{v:"hive",label:"Hive"},{v:"hbase",label:"HBase"},{v:"sqoop",label:"Sqoop"},{v:"flume",label:"Flume"},{v:"zk",label:"ZooKeeper"},{v:"oozie",label:"Oozie"},{v:"spark",label:"Spark"}],
  ar:[{t:"تخزين فيديوهات الكاميرات على cluster",a:"hdfs",why:"storage."},{t:"محلل عايز SQL على الداتا",a:"hive",why:"HiveQL."},{t:"نقل جداول Oracle لـ Hadoop",a:"sqoop",why:"RDBMS."},{t:"تجميع logs السيرفرات live",a:"flume",why:"logs/streams."},{t:"قراءة سجل عميل واحد بسرعة",a:"hbase",why:"fast random access."},{t:"توزيع الـ CPU والـ memory",a:"yarn",why:"resources."},{t:"تشغيل 5 jobs ورا بعض كل ليلة",a:"oozie",why:"workflow."},{t:"leader election بين الـ nodes",a:"zk",why:"coordination."},{t:"ML و analytics سريع في الـ memory",a:"spark",why:"in-memory."},{t:"Batch: Map ثم Reduce",a:"mr",why:"processing."}],
  en:[{t:"Storing camera videos on a cluster",a:"hdfs",why:"Storage."},{t:"An analyst wants SQL on the data",a:"hive",why:"HiveQL."},{t:"Moving Oracle tables into Hadoop",a:"sqoop",why:"RDBMS."},{t:"Collecting server logs live",a:"flume",why:"Logs/streams."},{t:"Reading one customer record fast",a:"hbase",why:"Fast random access."},{t:"Allocating CPU and memory",a:"yarn",why:"Resources."},{t:"Running 5 jobs in sequence each night",a:"oozie",why:"Workflow."},{t:"Leader election among nodes",a:"zk",why:"Coordination."},{t:"Fast in-memory ML and analytics",a:"spark",why:"In-memory."},{t:"Batch: map then reduce",a:"mr",why:"Processing."}]},
 calc:{choices:[{v:"1tb",label:"1 TB"},{v:"30tb",label:"30 TB"},{v:"10tb",label:"10 TB"},{v:"240tb",label:"240 TB"},{v:"4",label:"4"},{v:"8",label:"8"}],
  ar:[{t:"500 كاميرا × 2 GB في اليوم",a:"1tb",why:"1000 GB."},{t:"نفس الكاميرات في الشهر",a:"30tb",why:"× 30."},{t:"5,000 كاميرا × 2 GB في الساعة",a:"10tb",why:"10,000 GB."},{t:"نفس الـ 5,000 في اليوم",a:"240tb",why:"× 24."},{t:"blocks لملف 512 MB",a:"4",why:"512/128."},{t:"blocks لملف 1 GB",a:"8",why:"1024/128."}],
  en:[{t:"500 cameras × 2 GB per day",a:"1tb",why:"1000 GB."},{t:"Same cameras per month",a:"30tb",why:"× 30."},{t:"5,000 cameras × 2 GB per hour",a:"10tb",why:"10,000 GB."},{t:"The same 5,000 per day",a:"240tb",why:"× 24."},{t:"Blocks for a 512 MB file",a:"4",why:"512/128."},{t:"Blocks for a 1 GB file",a:"8",why:"1024/128."}]},
 an:{choices:[{v:"de",label:"Descriptive"},{v:"di",label:"Diagnostic"},{v:"pr",label:"Predictive"},{v:"ps",label:"Prescriptive"}],
  ar:[{t:"كام عميل اشترى النهارده؟",a:"de",why:"what is happening."},{t:"ليه العملاء سابونا؟",a:"di",why:"why."},{t:"مين هيسيبنا الشهر الجاي؟",a:"pr",why:"what might happen."},{t:"نعمل خصم لمين عشان يفضلوا؟",a:"ps",why:"what to do."},{t:"Dashboard للمبيعات الحالية",a:"de",why:"what is happening."},{t:"توقع الطلب قبل الإعصار",a:"pr",why:"forecast."}],
  en:[{t:"How many customers bought today?",a:"de",why:"What is happening."},{t:"Why did customers leave?",a:"di",why:"Why."},{t:"Who will leave next month?",a:"pr",why:"What might happen."},{t:"Whom should we offer a discount to keep them?",a:"ps",why:"What to do."},{t:"A dashboard of current sales",a:"de",why:"What is happening."},{t:"Forecasting demand before a hurricane",a:"pr",why:"Forecast."}]}
},
final:{
ar:[
 {text:"Big Data حسب Lecture −1:",opts:["داتا كبيرة ومعقدة لدرجة إن الأدوات التقليدية مش قادرة عليها","أي داتا في cloud","داتا structured بس","Hadoop"],correct:0,part:"p1",why:"التعريف."},
 {text:"Unstructured data نسبتها تقريباً:",opts:["80%","20%","50%","5%"],correct:0,part:"p1",why:"≈ 80–90%."},
 {text:"Hadoop =",opts:["HDFS + MapReduce (و YARN في Lec 04)","Database","Big Data نفسها","Spark"],correct:0,part:"p1",why:"framework."},
 {text:"Cost ∝ N^1.8 بيوصف:",opts:["Scale-Up","Scale-Out","Schema-on-Read","Shared-Nothing"],correct:0,part:"p2",why:"vertical scaling غالي."},
 {text:"تعريف ISO/IEC 20546:2019:",opts:["too large, too fast, too diverse, or too changeable","أكتر من 1 PB","أي داتا unstructured","داتا في Hadoop"],correct:0,part:"p2",why:"من السلايد."},
 {text:"Shared-Nothing:",opts:["كل node ليها CPU و memory و storage، والتواصل بالـ network","كل الـ nodes بتشارك disk واحد","server واحد كبير","RDBMS"],correct:0,part:"p2",why:"Stonebraker 1986."},
 {text:"الـ 3Vs الأصلية:",opts:["Volume، Velocity، Variety","Volume، Value، Veracity","Variety، Variability، Value","Velocity، Veracity، Value"],correct:0,part:"p3",why:"Lec 02."},
 {text:"Velocity ← technology:",opts:["Spark Streaming / Kafka","HDFS","NoSQL","ETL"],correct:0,part:"p3",why:"real-time."},
 {text:"تقرير مبيعات كل أسبوع:",opts:["Batch","Streaming","Sensor","API"],correct:0,part:"p4",why:"periodic."},
 {text:"ETL:",opts:["Transform قبل Load، data warehouse","Load قبل Transform، data lake","Streaming بس","مفيش transform"],correct:0,part:"p4",why:"Extract، Transform، Load."},
 {text:"NameNode بيخزن:",opts:["Metadata","الـ blocks","الـ logs","الـ SQL"],correct:0,part:"p5",why:"DataNode للـ blocks."},
 {text:"ترتيب MapReduce:",opts:["Map ← Shuffle & Sort ← Reduce","Reduce ← Map","Shuffle ← Map ← Reduce","Sort ← Reduce ← Map"],correct:0,part:"p5",why:"من السلايد."},
 {text:"Lecture 00 بتستخدم:",opts:["4Vs بـ Variability","5Vs","3Vs","7Vs"],correct:0,part:"p6",why:"NIST."},
 {text:"5,000 كاميرا × 2 GB/ساعة في اليوم:",opts:["240 TB","10 TB","7.2 PB","1 TB"],correct:0,part:"p9",why:"10 TB × 24."},
 {text:"\"نعمل إيه عشان نقلل الـ churn؟\":",opts:["Prescriptive","Predictive","Diagnostic","Descriptive"],correct:0,part:"p10",why:"action."}],
en:[
 {text:"Big Data per Lecture −1:",opts:["Data so large and complex that traditional tools cannot handle it","Any data in the cloud","Structured data only","Hadoop"],correct:0,part:"p1",why:"The definition."},
 {text:"Unstructured data is roughly:",opts:["80%","20%","50%","5%"],correct:0,part:"p1",why:"≈ 80–90%."},
 {text:"Hadoop =",opts:["HDFS + MapReduce (and YARN in Lec 04)","A database","Big Data itself","Spark"],correct:0,part:"p1",why:"A framework."},
 {text:"Cost ∝ N^1.8 describes:",opts:["Scale-up","Scale-out","Schema-on-read","Shared-nothing"],correct:0,part:"p2",why:"Expensive vertical scaling."},
 {text:"The ISO/IEC 20546:2019 definition:",opts:["Too large, too fast, too diverse, or too changeable","More than 1 PB","Any unstructured data","Data in Hadoop"],correct:0,part:"p2",why:"From the slide."},
 {text:"Shared-nothing:",opts:["Each node has its own CPU, memory and storage; they talk over the network","All nodes share one disk","One big server","An RDBMS"],correct:0,part:"p2",why:"Stonebraker 1986."},
 {text:"The original 3Vs:",opts:["Volume, velocity, variety","Volume, value, veracity","Variety, variability, value","Velocity, veracity, value"],correct:0,part:"p3",why:"Lec 02."},
 {text:"Velocity → technology:",opts:["Spark Streaming / Kafka","HDFS","NoSQL","ETL"],correct:0,part:"p3",why:"Real time."},
 {text:"A weekly sales report:",opts:["Batch","Streaming","Sensor","API"],correct:0,part:"p4",why:"Periodic."},
 {text:"ETL:",opts:["Transform before load, data warehouse","Load before transform, data lake","Streaming only","No transform"],correct:0,part:"p4",why:"Extract, transform, load."},
 {text:"The NameNode stores:",opts:["Metadata","The blocks","The logs","The SQL"],correct:0,part:"p5",why:"DataNodes hold blocks."},
 {text:"MapReduce order:",opts:["Map → shuffle & sort → reduce","Reduce → map","Shuffle → map → reduce","Sort → reduce → map"],correct:0,part:"p5",why:"From the slide."},
 {text:"Lecture 00 uses:",opts:["4Vs with variability","5Vs","3Vs","7Vs"],correct:0,part:"p6",why:"NIST."},
 {text:"5,000 cameras × 2 GB/hour, per day:",opts:["240 TB","10 TB","7.2 PB","1 TB"],correct:0,part:"p9",why:"10 TB × 24."},
 {text:"\"What should we do to cut churn?\":",opts:["Prescriptive","Predictive","Diagnostic","Descriptive"],correct:0,part:"p10",why:"Action."}]
},
keyPoints:{
ar:[
 "Big Data: كبيرة ومعقدة على الأدوات التقليدية. ISO: too large/fast/diverse/changeable. Unstructured ≈ 80%.",
 "5Vs (Lec −1، 02): Volume، Velocity، Variety، Veracity، Value. 4Vs (Lec 00): ... + Variability. 3Vs الأصلية.",
 "RDBMS walls: I/O، Scale-Up (N^1.8)، ACID tax، schema rigidity. Schema-on-Read و Shared-Nothing و Scale-Out.",
 "Acquisition: Batch، Streaming، API، DB extraction، File، Sensor. ETL (warehouse) مقابل ELT (data lake).",
 "Hadoop: HDFS (NameNode metadata، DataNode blocks، 128 MB، WORM) + MapReduce (Map ← Shuffle ← Reduce) + YARN.",
 "Hive SQL، Pig، HBase، Sqoop RDBMS، Flume logs، Oozie، ZooKeeper، Spark، Mahout.",
 "500 × 2 GB/يوم = 1 TB/يوم؛ 5,000 × 2 GB/ساعة = 240 TB/يوم = 7.2 PB/شهر.",
 "Analytics: Descriptive، Diagnostic، Predictive، Prescriptive."],
en:[
 "Big Data: too big and complex for traditional tools. ISO: too large/fast/diverse/changeable. Unstructured ≈ 80%.",
 "5Vs (Lec −1, 02): volume, velocity, variety, veracity, value. 4Vs (Lec 00): ... + variability. The original 3Vs.",
 "RDBMS walls: I/O, scale-up (N^1.8), ACID tax, schema rigidity. Schema-on-read, shared-nothing and scale-out.",
 "Acquisition: batch, streaming, API, DB extraction, file, sensor. ETL (warehouse) vs ELT (data lake).",
 "Hadoop: HDFS (NameNode metadata, DataNode blocks, 128 MB, WORM) + MapReduce (map → shuffle → reduce) + YARN.",
 "Hive SQL, Pig, HBase, Sqoop RDBMS, Flume logs, Oozie, ZooKeeper, Spark, Mahout.",
 "500 × 2 GB/day = 1 TB/day; 5,000 × 2 GB/hour = 240 TB/day = 7.2 PB/month.",
 "Analytics: descriptive, diagnostic, predictive, prescriptive."]
},
glossary:[],
tables:[]
};
