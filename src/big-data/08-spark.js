/* Big Data (INF3101) · Lecture 07 · Apache Spark. Source: Lec_07_Intro_to_BD.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en" dir="ltr">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const TB=(h,r)=>`<table${/[\u0600-\u06ff]/.test(JSON.stringify([h,r]))?"":' dir="ltr"'}><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const CRS={ar:"Big Data",en:"Big Data"};
const META=(n,topic,src)=>({
 ar:{title:"مذاكرة Big Data · "+n,sub:topic+" · INF3101 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من [['+src+']] (ECU)، والإضافات مكتوب جنبها إنها إضافية.'},
 en:{title:"Big Data · "+n,sub:topic+" · INF3101 · study guide",foot:"Content comes from "+src+" (ECU); anything extra is marked."}});
const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PC=s=>`<pre dir="ltr"><code>${escH(s)}</code></pre>`;
const IC=s=>`<code dir="ltr">${escH(s)}</code>`;
const P=s=>`<p>${s}</p>`;
const H3=s=>`<h3>${s}</h3>`;
const UL=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
const OL=a=>`<ol>${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
const DR=k=>`<div class="drill" data-drill="${k}"></div>`;
/* flow diagram: rows of boxes joined by arrows; "a|b" breaks a line; a leading * highlights the box, a trailing ~ drops the arrow after it */
let flN=0;
const FL=(rows,label,bw=132)=>{const bh=48,gx=30,gy=34,n=Math.max(...rows.map(r=>r.length)),w=n*bw+(n-1)*gx+8,h=rows.length*bh+(rows.length-1)*gy+8,id="fl"+(++flN);let s="";
 rows.forEach((r,j)=>{const x0=(w-(r.length*bw+(r.length-1)*gx))/2,y=4+j*(bh+gy);
  r.forEach((t,i)=>{const nx=t.endsWith("~");if(nx)t=t.slice(0,-1);const hi=t[0]==="*",x=x0+i*(bw+gx),ls=(hi?t.slice(1):t).split("|");
   s+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="8" fill="${hi?"var(--accent-soft)":"none"}" stroke="${hi?"var(--accent)":"currentColor"}" stroke-width="${hi?1.8:1}"/>`+ls.map((l,k)=>`<text x="${x+bw/2}" y="${y+bh/2+4+(k-(ls.length-1)/2)*15}" text-anchor="middle" font-size="12" ${k===0?'font-weight="600"':""} fill="currentColor">${escH(l)}</text>`).join("");
   if(i<r.length-1&&!nx)s+=`<path d="M${x+bw+3} ${y+bh/2}h${gx-8}" stroke="currentColor" fill="none" marker-end="url(#${id})"/>`;});
  if(j<rows.length-1)s+=`<path d="M${w/2} ${y+bh+3}v${gy-8}" stroke="currentColor" fill="none" marker-end="url(#${id})"/>`;});
 return `<div style="overflow-x:auto"><svg viewBox="0 0 ${w} ${h}" width="${w}" style="min-width:${Math.min(w,560)}px;max-width:100%;height:auto" role="img" aria-label="${escH(label)}" direction="ltr"><defs><marker id="${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>${s}</svg></div>`;};
const pk=(s,i)=>{const a=String(s).split("|");return a.length>1?a[i]:s;};
/* final questions: [part, ar, en, ["same" or "ar|en"], correct, why ar, why en] */
const FQ=F=>({ar:F.map(([p,a,,o,c,w])=>({text:a,opts:o.map(x=>pk(x,0)),correct:c,part:p,why:w})),en:F.map(([p,,e,o,c,,w])=>({text:e,opts:o.map(x=>pk(x,1)),correct:c,part:p,why:w}))});
/* drill rows: [ar, en, answer, why ar, why en] */
const DQ=(choices,R)=>({choices,ar:R.map(([a,,v,w])=>({t:a,a:v,why:w})),en:R.map(([,e,v,,w])=>({t:e,a:v,why:w}))});
const AR=[],EN=[];
/* one part: [title, idea, body, example, mistake, linkback, question, options, why] in Arabic then English, then the index of the right option */
const PT=(ar,en,correct)=>{const id="p"+(AR.length+1),f=a=>({id,title:a[0],idea:a[1],body:a[2],example:a[3],mistake:a[4],linkback:a[5],q:{text:a[6],opts:a[7],correct,why:a[8]}});AR.push(f(ar));EN.push(f(en));};
const F_MRSP=FL([["MapReduce","Read disk","Process","Write disk","Read disk"],["*Spark","*Load to RAM","*Process","*Reuse in RAM","*Process"]],"MapReduce goes back to disk between steps; Spark stays in memory",104);
const T_SPD=TB(["Workload","MapReduce","Spark"],[["Log analysis","4 h","8 min"],["Traffic analytics","6 h","10 min"],["PageRank","3 h","5 min"],["Machine learning","12 h","20 min"]]);
const T_LIB=TB(["Library","For"],[["Spark Core","Distributed execution: memory, scheduling, fault tolerance"],["Spark SQL","Structured data, SQL queries"],["Spark Streaming / Structured Streaming","Real-time data"],["MLlib","Machine learning at scale"],["GraphX","Graph data and relationships"]]);
const F_LAY=FL([["Data sources|cameras, IoT, GPS"],["Storage|HDFS, NoSQL, cloud"],["*Processing|Apache Spark"],["Analytics|BI, ML, dashboards"],["Decision support"]],"Five layers with Spark in the middle",170);
const F_AR=FL([["Driver program|the brain","*Cluster manager|resources"],["Executor 1|tasks + cache~","Executor 2|tasks + cache~","Executor N|tasks + cache"]],"Driver, cluster manager and executors",150);
const T_DE=TB(["Driver","Executor"],[["Coordinates execution","Runs tasks"],["Creates the execution plan (DAG)","Stores data in memory"],["Schedules tasks","Performs the computation"],["Collects results","Sends results to the driver"],["One per application","Many, across the cluster"]]);
const T_CM=TB(["","Standalone","Hadoop YARN","Kubernetes"],[["What it is","Spark's own","Hadoop's","Container-based"],["Scalability","Medium","High","Very high"],["Ease of setup","Easy","Moderate","Complex"],["Best for","Development, small clusters","Enterprise, shared clusters","Cloud-native deployments"]]);
const F_EX=FL([["Your code","Logical plan","DAG","*Stages"],["Tasks|one per partition","Executors run them","Results to driver|or storage"]],"From code to results");
const C_RDD=`lines  = sc.textFile("hdfs://city/traffic.csv")      # A12,60  B07,45  A12,42  C03,30

roads  = lines.map(lambda x: x.split(","))           # transformation
fast   = roads.filter(lambda x: int(x[1]) > 40)      # transformation
pairs  = fast.map(lambda x: (x[0], 1))               # transformation
counts = pairs.reduceByKey(lambda a, b: a + b)       # transformation

counts.collect()                                     # ACTION: everything runs now
# [('A12', 2), ('B07', 1)]`;
const T_TA=TB(["","Transformations","Actions"],[["Purpose","Define a new RDD","Trigger computation"],["Execution","Lazy","Eager (now)"],["Returns","A new RDD","A result to the driver, or writes to storage"],["Examples","map, filter, flatMap, groupByKey, reduceByKey, sortByKey, distinct, join, repartition, coalesce, sample","collect, count, first, take, top, reduce, foreach, saveAsTextFile"]]);
const T_ACT=TB(["Action","Returns"],[["collect()","All elements to the driver: avoid on large data"],["count()","Number of elements"],["first() / take(n)","The first element / first n"],["reduce(f)","One value"],["saveAsTextFile(path)","Nothing; writes files"],["foreach(f)","Nothing; applies f on each element"]]);
const F_LIN=FL([["RDD 1|HDFS file","RDD 2|filter","RDD 3|map","RDD 4|reduceByKey"]],"A lineage graph");
const T_LR=TB(["","Spark lineage","Traditional replication"],[["Idea","Recompute from the recipe","Keep copies"],["Storage overhead","Low","High"],["Recovery","Fast recompute","Immediate, use a replica"],["Best for","Iterative analytics","Storage systems (HDFS)"]]);
const T_SL=TB(["Storage level","Where","Use when"],[["MEMORY_ONLY","RAM only","It fits; fastest"],["MEMORY_ONLY_SER","RAM, serialized","Save memory"],["MEMORY_AND_DISK","RAM, spills to disk","Large datasets"],["DISK_ONLY","Disk","Memory is scarce"],["MEMORY_ONLY_2","RAM, 2 replicas","Higher fault tolerance"]]);
const T_RD=TB(["","RDD","DataFrame"],[["Data","Any type","Structured, with a schema"],["Performance","Good","Better (optimized)"],["Optimization","Limited","Catalyst optimizer"],["Ease of use","More complex","Simpler, SQL"],["Use for","Low-level transformations","Most modern applications"]]);
const C_SQL=`df = spark.read.csv("hdfs://data/traffic.csv", header=True, inferSchema=True)
df.createOrReplaceTempView("traffic")

result = spark.sql("""
  SELECT road_id, COUNT(*) AS vehicle_count, AVG(speed) AS avg_speed
  FROM traffic
  GROUP BY road_id
  ORDER BY vehicle_count DESC
""")
result.show()`;
const F_CAT=FL([["SQL query","Logical plan","*Catalyst|optimizer"],["Optimized plan","Physical plan","Execution"]],"What Catalyst does");
const T_BS=TB(["","Batch","Streaming"],[["Data","Historical, stored","Live, continuous"],["Processing","One time","Continuous"],["Latency","Minutes to hours","Seconds"],["Example","Monthly traffic analysis","Live congestion alerts"]]);
const T_WN=TB(["Window","Vehicles"],[["0 to 10 s","120"],["10 to 20 s","95"],["20 to 30 s","140"]]);
const T_ML=TB(["Category","Algorithms in MLlib"],[["Classification","Logistic Regression, Decision Trees, Naive Bayes, Random Forest"],["Regression","Linear Regression, Generalized Linear Models"],["Clustering","K-Means, Gaussian Mixture"],["Recommendation","ALS (Alternating Least Squares)"],["Dimensionality reduction","PCA, SVD"],["Feature extraction","TF-IDF, Word2Vec"]]);
const T_GX=TB(["Algorithm","Finds","In a city"],[["PageRank","Important nodes","Key intersections"],["Connected Components","Connected regions","Linked road networks"],["Shortest Path","Best routes","Route planning"],["Triangle Count","Network density","Traffic interaction patterns"],["Label Propagation","Communities","Traffic zones"]]);
const T_TU=TB(["Setup","Seconds","Speedup"],[["Default","3,600","baseline"],["In-memory caching","900","4×"],["Proper partitioning","450","8×"],["Parquet + compression","300","12×"],["Optimized shuffle","220","16.4×"],["All combined","120","30×"]]);
const T_CF=TB(["Area","Settings"],[["Resources","spark.executor.memory, spark.executor.cores, spark.driver.memory"],["Memory","spark.memory.fraction, spark.memory.storageFraction"],["Parallelism","spark.default.parallelism, spark.sql.shuffle.partitions, spark.executor.instances"],["I/O and shuffle","spark.shuffle.compress, spark.io.compression.codec"]]);
const T_UI=TB(["Spark UI tab","Shows"],[["Jobs","Overall progress"],["Stages","Each stage's tasks and time: start here for a slow job"],["Storage","Cached RDDs and DataFrames"],["Environment","Configuration"],["Executors","Memory and CPU per executor"],["SQL","Query plans"]]);
const T_VS=TB(["","MapReduce","Spark"],[["Processing","Disk-based","In-memory"],["Speed","Minutes to hours","Seconds to minutes"],["Iterative work","Inefficient","Highly efficient"],["Workloads","Batch only","Batch, streaming, SQL, ML, graph"],["Programming","Map and Reduce, Java","Rich APIs: Python, Scala, R, Java"],["Fault tolerance","Re-execution + replication","Lineage"],["Origin","Google, 2004","UC Berkeley, 2009"]]);

PT(["ليه محتاجين حاجة بعد MapReduce؟",
"[[MapReduce]] بيرجع للديسك بعد كل خطوة. [[Spark]] بيسيب الداتا في الـ [[RAM]].",
FG(F_MRSP,"نفس الشغل: فوق كله ديسك، وتحت كله ذاكرة")+P("الفرق في السلايدات: من [[10×]] لـ [[100×]] أسرع.")+T_SPD+P("مثال مرور: [[10 TB]] شهر كامل. [[MapReduce]] حوالي [[6 hours]]، و [[Spark]] حوالي [[6 minutes]]. (في رسم تاني في نفس السلايد مكتوب [[10 min]]. الاتنين أرقام توضيحية، والمهم إنه في مدى [[10× – 100×]].)")+P("مين بيستفيد أكتر؟ الشغل اللي بيعدي على نفس الداتا كذا مرة: [[machine learning]] والتحليل التفاعلي."),
"تطبخ وأنت كل مكون بترجعه التلاجة وتطلعه تاني، مقابل إنك تحط كله على الرخامة قدامك.",
"[[Spark]] مش أسرع لأن الكود أحسن. أسرع لأنه بيقلل [[disk I/O]].",
"آخر جزء في [[Lecture 06]] قال [[MapReduce]] ضعيف في الـ [[iterative]]. ده الحل.",
"job بيقرا الداتا مرة واحدة ويطلع مجموع. فرق Spark هيكون إيه؟",["100× دايماً","أقل بكتير من فرقه في ML بـ 50 لفة","مفيش أي فرق","MapReduce هيبقى أسرع"],
"المكسب الكبير بييجي من إعادة استخدام الداتا في الـ [[RAM]]. مرة واحدة معناها إعادة استخدام أقل."],
["Why something after MapReduce?",
"MapReduce goes back to disk after every step. Spark keeps the data in RAM.",
FG(F_MRSP,"The same work: disk all the way above, memory below")+P("The slides' claim: 10× to 100× faster.")+T_SPD+P("Traffic example: 10 TB, a full month. MapReduce about 6 hours, Spark about 6 minutes. (Another chart on the same slide says 10 minutes. Both are illustrative; the point is the 10× to 100× range.)")+P("Who gains most? Work that passes over the same data repeatedly: machine learning and interactive analysis."),
"Cooking while putting every ingredient back in the fridge each time, versus having everything on the counter.",
"Spark is not faster because the code is better. It is faster because it cuts disk I/O.",
"The end of Lecture 06 said MapReduce is weak at iterative work. This is the answer.",
"A job reads the data once and outputs a sum. How big is Spark's advantage?",["Always 100×","Much smaller than for ML with 50 passes","None at all","MapReduce would be faster"],
"The big gain comes from reusing data in RAM. One pass means little reuse."],1);

PT(["إيه هو Apache Spark",
"[[A fast, general-purpose, distributed computing framework]] بمحرك واحد لكل أنواع التحليل.",
P("التعريف: [[Apache Spark is a fast, general-purpose, distributed computing framework for large-scale data processing, providing high-level APIs in multiple languages and built-in libraries for SQL, streaming, machine learning, and graph processing, with in-memory execution for high performance.]]")+TB(["Design principle","Meaning"],[["Speed","In-memory, up to 100× faster"],["Scalability","GB to PB, elastic resources"],["Fault Tolerance","Lineage-based recomputation"],["Unified Analytics","Batch, streaming, SQL, ML, graph in one engine"],["Ease of Development","Python, Scala, Java, R"]])+P("بدأه [[Matei Zaharia]] في [[UC Berkeley]] سنة [[2009]]."),
"موبايل واحد بدل كاميرا وراديو وخريطة وآلة حاسبة. ده معنى [[unified]].",
"[[Spark]] مش نظام تخزين. بيقرا من [[HDFS]] أو [[S3]] أو [[NoSQL]] ويرجع يكتب هناك.",
"السطر ده: [[HDFS stores, MapReduce processes]]. [[Spark]] بيحل محل النص التاني بس.",
"شركة شالت MapReduce وركبت Spark. الـ HDFS هيحصل له إيه؟",["لازم يتشال، Spark بيخزن","يتحول لـ RAM","ممكن يفضل طبقة التخزين","يشتغل بدل YARN"],
"[[Spark]] طبقة معالجة. تخزينه في الـ [[RAM]] مؤقت وقت الشغل بس."],
["What Apache Spark is",
"A fast, general-purpose, distributed computing framework: one engine for every kind of analysis.",
P("Definition: <strong>Apache Spark is a fast, general-purpose, distributed computing framework for large-scale data processing, providing high-level APIs in multiple languages and built-in libraries for SQL, streaming, machine learning, and graph processing, with in-memory execution for high performance.</strong>")+TB(["Design principle","Meaning"],[["Speed","In-memory, up to 100× faster"],["Scalability","GB to PB, elastic resources"],["Fault Tolerance","Lineage-based recomputation"],["Unified Analytics","Batch, streaming, SQL, ML, graph in one engine"],["Ease of Development","Python, Scala, Java, R"]])+P("Started by Matei Zaharia at UC Berkeley in 2009."),
"One phone instead of a camera, a radio, a map and a calculator. That is what \"unified\" means.",
"Spark is not a storage system. It reads from HDFS, S3 or NoSQL and writes back there.",
"The line was \"HDFS stores, MapReduce processes\". Spark replaces only the second half.",
"A company drops MapReduce for Spark. What happens to HDFS?",["It must go; Spark stores data","It turns into RAM","It can stay as the storage layer","It runs instead of YARN"],
"Spark is a processing layer. What it keeps in RAM lasts only while the work runs."],2);

PT(["المكتبات ومكان Spark في المنظومة",
"كل المكتبات فوق [[Spark Core]].",
T_LIB+FG(F_LAY,"مكانه: بين التخزين والتحليل")+P("تطبيقات المدينة: [[smart traffic, smart parking, public transportation, environmental monitoring]].")+H3("أنهي مكتبة؟")+DR("lib"),
"محل أدوات: الموتور واحد ([[Core]])، وبتركب عليه دريل أو صاروخ أو سنفرة حسب الشغلانة.",
"[[Structured Streaming]] أحدث من [[Spark Streaming]] ومبني على محرك [[Spark SQL]].",
"[[Lecture 04]] عرضت [[Spark]] كعضو في الـ [[Hadoop ecosystem]]. هنا شايفين اللي جواه.",
"عايز تعرف أهم تقاطع في شبكة الطرق. أنهي مكتبة؟",["MLlib","Spark SQL","Spark Streaming","GraphX"],
"شبكة وعلاقات يعني [[graph]]، و [[PageRank]] جواه."],
["The libraries, and where Spark fits",
"Every library sits on Spark Core.",
T_LIB+FG(F_LAY,"Its place: between storage and analytics")+P("City applications: smart traffic, smart parking, public transportation, environmental monitoring.")+H3("Which library?")+DR("lib"),
"A power tool: one motor (Core), and you fit a drill, grinder or sander for the job.",
"Structured Streaming is newer than Spark Streaming and is built on the Spark SQL engine.",
"Lecture 04 showed Spark as a member of the Hadoop ecosystem. Here is what is inside.",
"You want the most important intersection in a road network. Which library?",["MLlib","Spark SQL","Spark Streaming","GraphX"],
"A network of relationships is a graph, and PageRank lives there."],3);

PT(["المعمارية: Driver و Executors",
"الـ [[driver]] يخطط، والـ [[executors]] تنفذ، والـ [[cluster manager]] يوفر الأجهزة.",
FG(F_AR,"[[master-worker]]")+T_DE+P("الـ [[driver]]: [[create SparkContext → build DAG → schedule tasks → monitor → collect results]].")+P("جوه الـ [[executor]] (وهو [[JVM process]]): [[tasks, in-memory cache, block manager, shuffle manager, task threads]].")+H3("Driver ولا Executor؟")+DR("de"),
"مخرج الفيلم ([[driver]]) معاه السيناريو. الممثلين ([[executors]]) بيمثلوا. ومدير الإنتاج ([[cluster manager]]) بيجيب الناس والمعدات.",
"[[collect()]] بيجيب كل الداتا لجهاز الـ [[driver]]. داتا ضخمة = الـ [[driver]] يقع.",
"زي [[NameNode / DataNodes]]، بس للحساب مش للتخزين.",
"executor وقع. إيه اللي يحصل؟",["التطبيق كله يقف","الـ driver يعيد الـ tasks بتاعته على executor تاني","الداتا تضيع","الـ cluster manager يحسب بداله"],
"لو الـ [[driver]] هو اللي وقع، ساعتها التطبيق كله يقف."],
["The architecture: driver and executors",
"The driver plans, the executors do the work, and the cluster manager supplies the machines.",
FG(F_AR,"Master-worker")+T_DE+P("The driver: create SparkContext → build the DAG → schedule tasks → monitor → collect results.")+P("Inside an executor (a JVM process): tasks, in-memory cache, block manager, shuffle manager, task threads.")+H3("Driver or executor?")+DR("de"),
"The film's director (driver) holds the script. The actors (executors) perform. The production manager (cluster manager) supplies people and equipment.",
"collect() brings all the data to the driver's machine. Huge data means the driver crashes.",
"Like NameNode and DataNodes, but for computing rather than storing.",
"An executor dies. What happens?",["The whole application stops","The driver re-runs its tasks on another executor","The data is lost","The cluster manager computes instead"],
"If the driver is what dies, then the whole application stops."],1);

PT(["الـ Cluster Managers: Standalone و YARN و Kubernetes",
"نفس كود [[Spark]] على التلاتة. الفرق في مين بيدير الأجهزة.",
T_CM+P("وظايفه: [[allocate resources, launch executors, monitor, handle failures, multi-tenant usage]].")+P("مثال السلايد لجهاز واحد: [[3 executors]]، كل واحد [[4 cores | 8 GB]]، يعني "+IC("3 × 4 = 12 cores")+" و "+IC("3 × 8 = 24 GB")+"."),
"أوضة في بيتك ([[Standalone]])، شقة في عمارة فيها إدارة ([[YARN]])، أو فندق بيزود أوض وقت الزحمة ([[Kubernetes]]).",
"الـ [[cluster manager]] مش بيعمل الـ [[DAG]]. ده شغل الـ [[driver]].",
"[[YARN]] هو هو اللي كان بيشغل [[MapReduce]].",
"شركة عندها Hadoop شغال وفرق كتير بتشارك الـ cluster. الأنسب؟",["Standalone","Kubernetes","YARN","مفيش manager"],
"السلايد: [[enterprise, shared clusters, Hadoop integration]]."],
["Cluster managers: Standalone, YARN and Kubernetes",
"The same Spark code runs on all three. The difference is who manages the machines.",
T_CM+P("Its duties: allocate resources, launch executors, monitor, handle failures, support multi-tenant use.")+P("The slide's one-machine example: 3 executors of 4 cores and 8 GB each, so 3 × 4 = 12 cores and 3 × 8 = 24 GB."),
"A room in your house (Standalone), a flat in a managed building (YARN), or a hotel that opens more rooms at peak times (Kubernetes).",
"The cluster manager does not build the DAG. That is the driver's job.",
"This is the same YARN that ran MapReduce.",
"A company already runs Hadoop and many teams share the cluster. Best fit?",["Standalone","Kubernetes","YARN","No manager"],
"The slide: enterprise, shared clusters, Hadoop integration."],2);

PT(["من الكود للنتيجة: DAG و Stages و Tasks",
"[[Code → DAG → Stages → Tasks → Results]].",
FG(F_EX,"رحلة أي برنامج")+UL(["[[DAG]]: [[Directed Acyclic Graph]]، خريطة الخطوات من غير لفات.","[[Stage]]: مجموعة خطوات من غير [[shuffle]] بينهم. كل [[shuffle]] يبدأ [[stage]] جديدة.","[[Task]]: [[stage]] واحدة على [[partition]] واحد."])+P(IC("tasks in a stage = number of partitions"))+P("مثال (من عندنا): "+IC("textFile → filter → map → reduceByKey → collect")+" على [[8 partitions]]. فيه [[shuffle]] واحد عند [[reduceByKey]]، يبقى [[2 stages]]، والأولى فيها [[8 tasks]]."),
"وصفة: كل الخطوات اللي على نفس البوتاجاز مرحلة. لما تنقل الأكل لفرن تاني، دي مرحلة جديدة.",
"عدد الـ [[stages]] مش عدد السطور. بيتحدد بعدد الـ [[shuffles]].",
"الـ [[partition]] هنا زي الـ [[split]] في [[MapReduce]].",
"filter ثم map ثم groupByKey ثم map ثم sortByKey ثم collect. كام stage؟",["6","1","2","3"],
"اتنين [[shuffle]] ([[groupByKey, sortByKey]]) يعني [[3]] مراحل."],
["From code to result: DAG, stages and tasks",
"Code → DAG → stages → tasks → results.",
FG(F_EX,"Every program's journey")+UL(["<strong>DAG</strong>: a directed acyclic graph, a map of the steps with no loops.","<strong>Stage</strong>: steps with no shuffle between them. Each shuffle starts a new stage.","<strong>Task</strong>: one stage on one partition."])+P(IC("tasks in a stage = number of partitions"))+P("Example (ours): "+IC("textFile → filter → map → reduceByKey → collect")+" on 8 partitions. There is one shuffle, at reduceByKey, so 2 stages, and the first has 8 tasks."),
"A recipe: everything done on one stove is a stage. Moving the food to another oven starts a new one.",
"The number of stages is not the number of lines. It is set by the number of shuffles.",
"A partition here is like a split in MapReduce.",
"filter, map, groupByKey, map, sortByKey, then collect. How many stages?",["6","1","2","3"],
"Two shuffles (groupByKey, sortByKey) give 3 stages."],3);

PT(["الـ RDD: أساس كل حاجة",
"[[Resilient Distributed Dataset]]: مجموعة [[immutable]] متقسمة [[partitions]] على الأجهزة.",
P("التعريف: [[an immutable, distributed collection of objects that can be processed in parallel across a cluster, with automatic fault tolerance]].")+TB(["Word","Meaning"],[["Resilient","Recovers lost partitions by itself"],["Distributed","Partitions spread over executors"],["Dataset","A collection of records"]])+P("الخصائص: [[in-memory, fault tolerant, immutable, partitioned, lazy evaluation]].")+P("بتعمله من: ملف ([[HDFS, S3, text]])، قاعدة بيانات، [[stream]] ([[Kafka]])، أو [[list]] عندك بـ "+IC("sc.parallelize(data)")+"."),
"طلبية متقسمة على عشر عربيات. تمشيهم كلهم مع بعض، ولو عربية ضاعت عارف إيه اللي كان فيها.",
"[[map]] مش بيغير الـ [[RDD]]. بيعمل واحد جديد.",
"الـ [[partitions]] هي اللي بتتحول لـ [[tasks]] في الجزء اللي فات.",
"rdd2 = rdd1.map(f). rdd1 حصل له إيه؟",["زي ما هو","اتعدل في مكانه","اتمسح من الذاكرة","بقى cached"],
"[[immutable]]. وده اللي بيخلي الـ [[lineage]] ممكن: الأصل موجود دايماً."],
["The RDD: the base of everything",
"A Resilient Distributed Dataset: an immutable collection split into partitions across machines.",
P("Definition: <strong>an immutable, distributed collection of objects that can be processed in parallel across a cluster, with automatic fault tolerance</strong>.")+TB(["Word","Meaning"],[["Resilient","Recovers lost partitions by itself"],["Distributed","Partitions spread over executors"],["Dataset","A collection of records"]])+P("Characteristics: in-memory, fault tolerant, immutable, partitioned, lazy evaluation.")+P("Create one from a file (HDFS, S3, text), a database, a stream (Kafka), or a local list with "+IC("sc.parallelize(data)")+"."),
"A shipment split over ten trucks. They all move at once, and if one is lost you know what it carried.",
"map does not change the RDD. It makes a new one.",
"Partitions are what become tasks in the last part.",
"rdd2 = rdd1.map(f). What happened to rdd1?",["It is unchanged","It was edited in place","It was removed from memory","It became cached"],
"It is immutable. That is what makes lineage possible: the original always exists."],0);

PT(["الـ Transformations و Actions والـ Lazy evaluation",
"[[Transformations]] بتكتب الخطة، و [[actions]] بتشغلها.",
T_TA+PC(C_RDD)+P("شغلنا الكود ده فعلاً على [[Spark]] وطلع الناتج المكتوب. لحد سطر [[reduceByKey]] مفيش أي حاجة اتحسبت.")+H3("الـ actions")+T_ACT+P("ليه [[lazy]]؟ لأن [[Spark]] لما يشوف الخطة كلها، يقدر يحسنها: يدمج خطوات، ويقرا اللي محتاجه بس.")+H3("Transformation ولا Action؟")+DR("ta"),
"قايمة طلبات البقال: بتكتب طول الأسبوع (transformations)، ومرة واحدة بتنزل تشتري (action).",
"كل [[action]] بتشغل السلسلة من الأول. اتنين [[actions]] من غير [[cache]] = الحساب مرتين. (سلايد [[25]] عنوانها مكتوب غلط \"[[Fasiions]]\"، والمقصود [[Actions]].)",
"الـ [[DAG]] من الجزء [[6]] هو الخطة اللي الـ [[transformations]] بتكتبها.",
"كود فيه map ثم filter ثم distinct، والبرنامج خلص في لحظة من غير ناتج. ليه؟",["الداتا فاضية","filter شالت كله","مفيش action","محتاج persist"],
"مفيش حاجة طلبت نتيجة، فالخطة اتكتبت بس. [[persist]] نفسه [[lazy]]."],
["Transformations, actions and lazy evaluation",
"Transformations write the plan; actions run it.",
T_TA+PC(C_RDD)+P("We ran this code on real Spark and got the output shown. Up to the reduceByKey line nothing has been computed.")+H3("The actions")+T_ACT+P("Why lazy? Seeing the whole plan lets Spark improve it: merge steps, and read only what is needed.")+H3("Transformation or action?")+DR("ta"),
"A shopping list: you write on it all week (transformations), then go out once to buy (action).",
"Every action runs the chain from the start. Two actions without a cache means computing twice. (Slide 25's title is misprinted \"Fasiions\"; it means Actions.)",
"The DAG in part 6 is the plan that transformations write.",
"Code has map, filter, distinct, and the program ends instantly with no output. Why?",["The data is empty","filter removed everything","There is no action","It needs persist"],
"Nothing asked for a result, so only the plan was written. persist itself is lazy."],2);

PT(["الـ Lineage: التعافي من غير نسخ",
"[[Spark]] بيحفظ وصفة كل [[partition]]. لو ضاعت، يعملها تاني.",
FG(F_LIN,"كل [[RDD]] فاكر أبوه")+OL(["اكتشف الـ [[partition]] الضايعة.","ارجع في الـ [[lineage]] للأب.","احسبها هي بس تاني.","كمل."])+T_LR+TB(["Fault tolerance","MapReduce","Spark"],[["Strategy","Task re-execution","Lineage recomputation"],["Recovery from","Disk (HDFS)","Lineage"],["Speed","Slower","Faster"],["Overhead","Higher (disk I/O)","Lower (in-memory)"]]),
"وقعت منك كيكة. معاك الوصفة، فتعمل واحدة تانية. مش محتاج تلات كيكات احتياطي.",
"مش بيعيد الـ [[job]] كله، بس الـ [[partitions]] اللي ضاعت.",
"الـ [[HDFS]] بيحمي الداتا الأصلية بالـ [[replication]]، و [[Spark]] بيحمي الوسيطة بالـ [[lineage]]. الاتنين بيكملوا بعض.",
"السلسلة 200 خطوة و partition ضاعت في الآخر. عيب الـ lineage هنا؟",["الداتا ضاعت للأبد","لازم يعيد كل الـ partitions","محتاج 3 نسخ","إعادة الحساب هتبقى طويلة"],
"هترجع، بس من الأول. عشان كده في السلاسل الطويلة بنحفظ نقطة وسطية ([[persist / checkpoint]]) (إضافي)."],
["Lineage: recovery without copies",
"Spark keeps the recipe for every partition. If one is lost, it is made again.",
FG(F_LIN,"Each RDD remembers its parent")+OL(["Detect the missing partition.","Trace the lineage back to its parent.","Recompute only that one.","Carry on."])+T_LR+TB(["Fault tolerance","MapReduce","Spark"],[["Strategy","Task re-execution","Lineage recomputation"],["Recovery from","Disk (HDFS)","Lineage"],["Speed","Slower","Faster"],["Overhead","Higher (disk I/O)","Lower (in-memory)"]]),
"You drop a cake. You have the recipe, so you bake another. You do not need three spare cakes.",
"It does not re-run the whole job, only the lost partitions.",
"HDFS protects the original data with replication; Spark protects intermediate data with lineage. They complement each other.",
"A chain has 200 steps and a partition is lost at the end. Lineage's weakness here?",["The data is gone for good","All partitions must be redone","It needs 3 copies","Recomputing will take long"],
"It will come back, but from the beginning. For long chains you save a midpoint (persist / checkpoint) (extra)."],3);

PT(["الـ Caching: احسب مرة، استخدم كتير",
IC("cache()")+" أو "+IC("persist(level)")+" لأي حاجة هتستخدمها أكتر من مرة.",
P("مثال السلايد: من غير [[cache]] كل [[action]] خدت [[180, 175, 178]] ثانية. مع [[cache]]: الأولى [[40]]، وبعدها [[12]] و [[15]].")+T_SL+P("أول [[action]] هي اللي بتحسب وتخزن. اللي بعدها بتقرا من الذاكرة. لما تخلص: "+IC("unpersist()")+".")+P("تفصيلة (إضافي، جربناها على [[Spark 4]]): "+IC("rdd.cache()")+" افتراضيه [[MEMORY_ONLY]]، لكن "+IC("df.cache()")+" افتراضيه [[MEMORY_AND_DISK]]. السلايد كاتبة [[MEMORY_ONLY]] للاتنين.")+TB(["Do","Avoid"],[["Cache data you reuse","Caching for one-time use"],["Choose the right level","Caching huge data with no memory plan"],["Unpersist when done","Forgetting unpersist()"]]),
"بتذاكر من كتاب في المكتبة: تروح كل مرة، ولا تستلفه وتحطه على مكتبك أسبوع الامتحانات؟",
IC("cache()")+" مش [[action]]. لو ناديتها لوحدها مفيش حاجة بتتخزن.",
"الجزء [[8]] قال كل [[action]] بتعيد السلسلة. ده الحل.",
"DataFrame هتستخدمه مرة واحدة بس. تعمله cache؟",["لأ، هياخد ذاكرة من غير فايدة","آه، دايماً أسرع","آه، عشان الـ fault tolerance","لأ، لأن cache للـ RDD بس"],
"السلايد في [[Things to avoid]]: [[using caching for one-time computations]]."],
["Caching: compute once, use many times",
IC("cache()")+" or "+IC("persist(level)")+" for anything you will use more than once.",
P("The slide's example: without a cache each action took 180, 175 and 178 seconds. With it: 40 for the first, then 12 and 15.")+T_SL+P("The first action computes and stores. Later ones read from memory. When finished: "+IC("unpersist()")+".")+P("A detail (extra, tried on Spark 4): "+IC("rdd.cache()")+" defaults to MEMORY_ONLY, but "+IC("df.cache()")+" defaults to MEMORY_AND_DISK. The slide says MEMORY_ONLY for both.")+TB(["Do","Avoid"],[["Cache data you reuse","Caching for one-time use"],["Choose the right level","Caching huge data with no memory plan"],["Unpersist when done","Forgetting unpersist()"]]),
"Studying from a library book: do you go there each time, or borrow it and keep it on your desk for exam week?",
"cache() is not an action. Called alone, it stores nothing.",
"Part 8 said every action repeats the chain. This is the fix.",
"You will use a DataFrame only once. Cache it?",["No, it takes memory for nothing","Yes, it is always faster","Yes, for fault tolerance","No, cache is only for RDDs"],
"Under \"Things to avoid\" on the slide: using caching for one-time computations."],0);

PT(["الـ Spark SQL و DataFrames و Catalyst",
"[[DataFrame]] = جدول ليه [[schema]]، و [[Catalyst]] بيحسن الاستعلام لوحده.",
T_RD+PC(C_SQL)+P("على داتا الجزء [[8]] من غير فلترة، ده بيطلع: "+IC("A12: 2, 51.0")+"، "+IC("B07: 1, 45.0")+"، "+IC("C03: 1, 30.0")+" (شغلناه).")+FG(F_CAT,"مراحل الاستعلام")+P("تقنيات [[Catalyst]]: [[rule-based and cost-based optimization, predicate pushdown, column pruning, join reordering]]. و [[Tungsten]] محرك التنفيذ السريع.")+UL(["[[Predicate pushdown]]: يفلتر وقت القراءة، مش بعدها.","[[Column pruning]]: يقرا الأعمدة المطلوبة بس."]),
"تقول للسواق رايح فين، وهو يختار أسرع طريق. مش بتقوله لف يمين وشمال.",
"[[createOrReplaceTempView]] مش بينقل الداتا. بيدي الـ [[DataFrame]] اسم تستخدمه في [[SQL]].",
"نفس اللي عملناه في [[Lab 3]] بالـ [[DataFrame API]]، بس بـ [[SQL]].",
"جدول 200 عمود و SELECT طالب عمودين. Catalyst بيعمل إيه؟",["Join reordering","Column pruning","Caching","Replication"],
"بيقرا العمودين بس. ده بيفرق جداً مع [[Parquet]] لأنه متخزن بالأعمدة."],
["Spark SQL, DataFrames and Catalyst",
"A DataFrame is a table with a schema, and Catalyst optimizes the query for you.",
T_RD+PC(C_SQL)+P("On part 8's data with no filter this gives A12: 2, 51.0 · B07: 1, 45.0 · C03: 1, 30.0 (we ran it).")+FG(F_CAT,"A query's stages")+P("Catalyst's techniques: rule-based and cost-based optimization, predicate pushdown, column pruning, join reordering. Tungsten is the fast execution engine.")+UL(["<strong>Predicate pushdown</strong>: filter while reading, not afterwards.","<strong>Column pruning</strong>: read only the columns needed."]),
"You tell the driver where you are going and they pick the fastest road. You do not call out every turn.",
"createOrReplaceTempView does not move data. It gives the DataFrame a name to use in SQL.",
"What Lab 3 did with the DataFrame API, now in SQL.",
"A table has 200 columns and SELECT asks for two. What does Catalyst do?",["Join reordering","Column pruning","Caching","Replication"],
"It reads only those two. That matters a lot with Parquet, which is stored by column."],1);

PT(["الـ Streaming: داتا مابتقفش",
"[[Spark Streaming]] بيقطع التيار لـ [[micro-batches]]. [[Structured Streaming]] بيعامله كجدول بيكبر.",
T_BS+P("[[Spark Streaming]]: الـ [[Streaming Context]] يستقبل الداتا ويقسمها دفعات كل ثانية أو خمسة، والمحرك العادي يعالجها.")+H3("Window operations")+T_WN+P("كل شباك [[10]] ثواني بنتيجته. المجموع "+IC("120 + 95 + 140 = 355")+".")+TB(["","Spark Streaming","Structured Streaming"],[["Built on","Spark Core (micro-batches)","Spark SQL engine"],["Model","A series of small batches","A table that keeps growing"],["API","Its own","Same DataFrame / SQL as batch"],["Guarantee","Fault tolerant","Exactly-once with checkpoints"]])+P("مخرجات: [[live dashboards, alerts, real-time analytics]]."),
"عداد عربيات على الكوبري: بدل ما تستنى آخر الشهر، كل عشر ثواني تكتب الرقم.",
"[[micro-batch]] يعني تأخير بالثواني، مش صفر.",
"[[Lecture 03]] شرحت [[batch vs streaming acquisition]]. ده نفس الفرق، في المعالجة.",
"ميزة Structured Streaming الأساسية على كود الـ batch عندك؟",["مابيحتاجش cluster","بيشتغل من غير schema","بيلغي الـ latency","نفس كود الـ DataFrame تقريباً"],
"السلايد: [[unifies batch and streaming using the same programming model]]."],
["Streaming: data that never stops",
"Spark Streaming cuts the flow into micro-batches. Structured Streaming treats it as a table that grows.",
T_BS+P("Spark Streaming: the Streaming Context receives data and splits it into batches every second or five, and the ordinary engine processes them.")+H3("Window operations")+T_WN+P("Each 10-second window has its own result. The total is 120 + 95 + 140 = 355.")+TB(["","Spark Streaming","Structured Streaming"],[["Built on","Spark Core (micro-batches)","Spark SQL engine"],["Model","A series of small batches","A table that keeps growing"],["API","Its own","Same DataFrame / SQL as batch"],["Guarantee","Fault tolerant","Exactly-once with checkpoints"]])+P("Outputs: live dashboards, alerts, real-time analytics."),
"Counting cars on a bridge: instead of waiting for month end, you write the number every ten seconds.",
"A micro-batch means a delay of seconds, not zero.",
"Lecture 03 covered batch versus streaming acquisition. This is the same difference, in processing.",
"The main advantage of Structured Streaming given your existing batch code?",["It needs no cluster","It works without a schema","It removes latency","Almost the same DataFrame code"],
"The slide: it unifies batch and streaming using the same programming model."],3);

PT(["الـ MLlib و GraphX",
"[[MLlib]] للتعلم على داتا ضخمة، و [[GraphX]] للعلاقات.",
H3("MLlib")+P("المراحل: [[Load → Transform → Train → Evaluate → Deploy]].")+T_ML+TB(["Pipeline part","Job"],[["Transformer","Changes features"],["Estimator","Learns from data"],["Evaluator","Measures performance"],["Pipeline","The whole workflow"],["PipelineModel","The trained workflow"]])+P("السرعة على [[100 GB]]: جهاز واحد [[350 min]]، [[MapReduce 120]]، [[MLlib 15]]. يعني "+IC("350 / 15 ≈ 23×")+" (السلايد كاتبة [[up to 20×]]).")+H3("GraphX")+P("[[Vertices]] (كاميرا، تقاطع، عربية) و [[edges]] (متصل بـ، بيراقب) وكل واحد ليه [[attributes]].")+T_GX,
"[[MLlib]]: تعلم من مليون رحلة. [[GraphX]]: مين متوصل بمين على خريطة المترو.",
"[[Estimator]] بيتعلم ([[fit]])، و [[Transformer]] بيحول ([[transform]]). الموديل المتدرب نفسه [[Transformer]] (إضافي).",
"نفس خوارزميات كورس [[Machine Learning]]، بس موزعة.",
"عايز ترشيح أفلام على مليار تقييم. أنهي خوارزمية في MLlib؟",["ALS","PCA","K-Means","PageRank"],
"[[ALS]] هي خوارزمية الـ [[Recommendation]]. و [[PageRank]] مش في [[MLlib]] أصلاً."],
["MLlib and GraphX",
"MLlib learns from huge data; GraphX handles relationships.",
H3("MLlib")+P("Stages: load → transform → train → evaluate → deploy.")+T_ML+TB(["Pipeline part","Job"],[["Transformer","Changes features"],["Estimator","Learns from data"],["Evaluator","Measures performance"],["Pipeline","The whole workflow"],["PipelineModel","The trained workflow"]])+P("Speed on 100 GB: one machine 350 min, MapReduce 120, MLlib 15. That is 350 / 15 ≈ 23× (the slide says \"up to 20×\").")+H3("GraphX")+P("Vertices (camera, intersection, vehicle) and edges (connected to, monitors), each with attributes.")+T_GX,
"MLlib: learn from a million trips. GraphX: who is connected to whom on the metro map.",
"An Estimator learns (fit) and a Transformer converts (transform). A trained model is itself a Transformer (extra).",
"The same algorithms as your Machine Learning course, only distributed.",
"You want film recommendations from a billion ratings. Which MLlib algorithm?",["ALS","PCA","K-Means","PageRank"],
"ALS is the recommendation algorithm. PageRank is not in MLlib at all."],0);

PT(["الـ Tuning والـ Spark UI",
"[[cache]]، [[partitions]] مظبوطة، [[Parquet]]، و [[shuffle]] أقل.",
T_TU+P("مثال تاني في السلايدات: [[3,600]] ثانية بقت [[420]]، يعني "+IC("3600 / 420 = 8.6×")+".")+H3("عدد الـ partitions")+TB(["Too few","Just right","Too many"],[["Cluster idle, long run","2 to 4 per core, over 100 MB each","Scheduling overhead"]])+H3("الإعدادات")+T_CF+H3("Spark UI")+P("على "+IC("http://<driver-host>:4040")+".")+T_UI+P("خطوات job بطيء: [[slow stage → task distribution → shuffle metrics → memory and GC → optimize and rerun]]."),
"مطعم: طباخ واحد لخمسين طلب بيغرق، وخمسين طباخ لخمس طلبات بيتزاحموا.",
"زيادة الـ [[partitions]] مش دايماً أسرع. [[partitions]] صغيرة = وقت ضايع في الجدولة.",
"كل بند هنا ليه شبيه في [[MapReduce]]: [[combiner, compression, partitioner]].",
"Cluster فيه 400 core. كام partition بداية معقولة؟",["40","400,000","800 إلى 1,600","4"],
IC("400 × 2 = 800")+" و "+IC("400 × 4 = 1600")+"."],
["Tuning and the Spark UI",
"Cache, the right number of partitions, Parquet, and less shuffle.",
T_TU+P("Another example in the slides: 3,600 seconds became 420, so 3600 / 420 = 8.6×.")+H3("Number of partitions")+TB(["Too few","Just right","Too many"],[["Cluster idle, long run","2 to 4 per core, over 100 MB each","Scheduling overhead"]])+H3("Settings")+T_CF+H3("Spark UI")+P("At "+IC("http://<driver-host>:4040")+".")+T_UI+P("For a slow job: slow stage → task distribution → shuffle metrics → memory and GC → optimize and rerun."),
"A restaurant: one cook for fifty orders drowns, and fifty cooks for five orders get in each other's way.",
"More partitions is not always faster. Tiny ones waste time in scheduling.",
"Every item here has a MapReduce twin: combiner, compression, partitioner.",
"A cluster has 400 cores. A sensible starting number of partitions?",["40","400,000","800 to 1,600","4"],
"400 × 2 = 800 and 400 × 4 = 1600."],2);

PT(["مقارنة Spark و MapReduce كاملة",
"[[Spark is not a replacement for MapReduce, but a significant evolution.]]",
T_VS+TB(["Test","MapReduce","Spark","Speedup"],[["Word count, 1 TB","110 min","8 min","13.8×"],["Iterative ML, 10 passes","230 min","4 min","57.5×"]])+TB(["Use MapReduce when","Use Spark when"],[["Very large one-time batch","You need speed"],["Low-cost infrastructure","Iterative algorithms (ML)"],["Simple logic, maximum stability","Real-time or near real-time"],["An existing Hadoop setup","SQL, streaming, ML, graph"]])+H3("أنهي واحد؟")+DR("sm"),
"أتوبيس قديم رخيص بيوصل، وعربية سريعة بتشرب بنزين. الـ [[RAM]] هي البنزين.",
"[[Spark]] عنده [[fault tolerance]] عالي زي [[MapReduce]]. الفرق في الطريقة بس.",
"الأرقام دي بتثبت الجزء الأول: المكسب في الـ [[iterative]] أكبر من مرة واحدة.",
"ليه الـ speedup في ML (57.5×) أكبر من WordCount (13.8×)؟",["داتا الـ ML أصغر","10 لفات بتعيد استخدام الـ RAM","ML محتاج GPU","WordCount فيه shuffle و ML مافيهوش"],
"[[MapReduce]] بيقرا الديسك [[10]] مرات، و [[Spark]] مرة واحدة."],
["Spark and MapReduce, in full",
"Spark is not a replacement for MapReduce, but a significant evolution.",
T_VS+TB(["Test","MapReduce","Spark","Speedup"],[["Word count, 1 TB","110 min","8 min","13.8×"],["Iterative ML, 10 passes","230 min","4 min","57.5×"]])+TB(["Use MapReduce when","Use Spark when"],[["Very large one-time batch","You need speed"],["Low-cost infrastructure","Iterative algorithms (ML)"],["Simple logic, maximum stability","Real-time or near real-time"],["An existing Hadoop setup","SQL, streaming, ML, graph"]])+H3("Which one?")+DR("sm"),
"An old cheap bus that gets there, and a fast car that drinks petrol. RAM is the petrol.",
"Spark's fault tolerance is high, like MapReduce's. Only the method differs.",
"These numbers prove part 1: the gain is larger for iterative work than for one pass.",
"Why is the ML speedup (57.5×) larger than WordCount's (13.8×)?",["ML data is smaller","10 passes reuse the RAM","ML needs a GPU","WordCount shuffles and ML does not"],
"MapReduce reads the disk 10 times, Spark once."],1);

PT(["مسألة: 20 TB في 12 دقيقة",
"[[partitions = data / 128 MB]]، والـ [[cores]] بتحدد كام واحد مع بعض.",
P("المعطيات: [[10,000 cameras]]، [[500,000 GPS vehicles]]، [[2 million IoT records/hour]]. الداتا [[5 TB compressed]]، والسلايد بيحسب على [[20 TB]] في الـ [[HDFS]] (يعني بعد فك الضغط، والسلايد مش موضح ده).")+TB(["Step","Formula","Result"],[["Partitions","20 TB / 128 MB","≈ 160,000"],["Total cores","50 nodes × 8","400"],["Total memory","50 × 32 GB","1.6 TB"],["Time","Empirical estimate","≈ 12 min"],["Against MapReduce","145 / 12","≈ 12×"]])+P("الـ [[160,000]] محسوبة بـ [[1000]]: "+IC("20,000,000 / 128 = 156,250")+" وقربوها. بالـ [[1024]] تطلع [[163,840]]. في الامتحان اكتب وحداتك.")+P("كام دفعة؟ (إضافي) "+IC("160,000 / 400 = 400")+" دفعة من الـ [[tasks]].")+P("تكامل [[Spark]]: يقرا من [[HDFS, NoSQL, S3, Kafka]]، يشتغل على [[Databricks, AWS, Azure, Google Cloud]]، وبيكتب بـ [[Python, Scala, Java, R, SQL]]."),
"مية وستين ألف طبق و [[400]] غسالة: كل غسالة بتاخد طبق، ولما تخلص تاخد اللي بعده.",
"الـ [[12]] دقيقة تقدير عملي، مش معادلة. ماتحاولش تطلعها من الأرقام.",
"نفس قسمة [[Lecture 06]]: [[1 TB]] كانت [[8,192]].",
"نفس الداتا على 100 جهاز بدل 50. عدد الـ partitions؟",["يتضاعف","يتقسم على 2","زي ما هو","يبقى 400"],
"الـ [[partitions]] من حجم الداتا. اللي بيتضاعف هو الـ [[cores]]، يعني اللي بيشتغل في نفس اللحظة."],
["A problem: 20 TB in 12 minutes",
"partitions = data / 128 MB, and the cores decide how many run at once.",
P("Given: 10,000 cameras, 500,000 GPS vehicles, 2 million IoT records an hour. The data is 5 TB compressed, and the slide computes with 20 TB in HDFS (uncompressed, presumably; the slide does not say).")+TB(["Step","Formula","Result"],[["Partitions","20 TB / 128 MB","≈ 160,000"],["Total cores","50 nodes × 8","400"],["Total memory","50 × 32 GB","1.6 TB"],["Time","Empirical estimate","≈ 12 min"],["Against MapReduce","145 / 12","≈ 12×"]])+P("The 160,000 uses 1000s: 20,000,000 / 128 = 156,250, rounded. With 1024 it is 163,840. In the exam write your units.")+P("How many waves? (extra) 160,000 / 400 = 400 waves of tasks.")+P("Integration: Spark reads from HDFS, NoSQL, S3 and Kafka, runs on Databricks, AWS, Azure and Google Cloud, and is written in Python, Scala, Java, R or SQL."),
"160,000 plates and 400 dishwashers: each takes one plate, and when done takes the next.",
"The 12 minutes is an empirical estimate, not a formula. Do not try to derive it.",
"The same division as Lecture 06, where 1 TB gave 8,192.",
"The same data on 100 nodes instead of 50. The number of partitions?",["Doubles","Halves","Stays the same","Becomes 400"],
"Partitions come from the data's size. What doubles is the cores, meaning how many run at the same moment."],2);

const LECTURE=EX({key:"big-data/07",title:"Big Data - Lecture 07",course:CRS,number:7,
meta:META("Lecture 07","Apache Spark","Lec_07_Intro_to_BD (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
lib:DQ([{v:"Q",label:"Spark SQL"},{v:"S",label:"Streaming"},{v:"M",label:"MLlib"},{v:"G",label:"GraphX"}],[
["متوسط السرعة لكل طريق بـ GROUP BY","Average speed per road with GROUP BY","Q","داتا منظمة و [[SQL]].","Structured data and SQL."],
["إنذار ازدحام خلال ثواني","A congestion alert within seconds","S","[[real-time]].","Real-time."],
["توقع زحمة بكرة بـ Random Forest","Predicting tomorrow's traffic with Random Forest","M","تعلم آلة.","Machine learning."],
["أقصر طريق بين تقاطعين","The shortest route between two intersections","G","[[Shortest Path]].","Shortest Path."],
["تقسيم الأحياء بـ K-Means","Grouping districts with K-Means","M","[[clustering]].","Clustering."]]),
de:DQ([{v:"D",label:"Driver"},{v:"E",label:"Executor"}],[
["بيبني الـ DAG","Builds the DAG","D","التخطيط.","Planning."],
["بيخزن الـ cached partitions","Holds cached partitions","E","[[in-memory cache]].","In-memory cache."],
["بيستقبل نتيجة collect()","Receives the result of collect()","D","عشان كده خطر مع داتا كبيرة.","Which is why it is risky on large data."],
["بينفذ filter على partition 3","Runs filter on partition 3","E","ده [[task]].","That is a task."],
["بيعمل الـ SparkContext","Creates the SparkContext","D","أول خطوة.","The first step."]]),
ta:DQ([{v:"T",label:"Transformation"},{v:"A",label:"Action"}],[
["filter()","filter()","T","بترجع [[RDD]].","Returns an RDD."],
["count()","count()","A","بترجع رقم.","Returns a number."],
["reduceByKey()","reduceByKey()","T","رغم اسمها، بترجع [[RDD]].","Despite its name, it returns an RDD."],
["reduce()","reduce()","A","بترجع قيمة واحدة.","Returns a single value."],
["distinct()","distinct()","T","[[RDD]] جديد.","A new RDD."],
["take(5)","take(5)","A","قايمة للـ [[driver]].","A list to the driver."],
["saveAsTextFile()","saveAsTextFile()","A","بتكتب على التخزين.","Writes to storage."]]),
sm:DQ([{v:"S",label:"Spark"},{v:"M",label:"MapReduce"}],[
["ML بـ 100 لفة","ML with 100 passes","S","[[iterative]].","Iterative."],
["batch ضخم مرة في السنة، وأجهزة رخيصة بذاكرة قليلة","A huge yearly batch on cheap low-memory machines","M","[[low-cost, one-time]].","Low cost, one time."],
["لوحة مراقبة حية","A live dashboard","S","[[streaming]].","Streaming."],
["استعلامات SQL تفاعلية","Interactive SQL queries","S","[[Spark SQL]].","Spark SQL."]])},
final:FQ([
["p1","السبب الأساسي لسرعة Spark:","The main reason Spark is fast:",["لغة Scala|The Scala language","in-memory processing","أجهزة أغلى|Dearer machines","replication أقل|Less replication"],1,"[[disk I/O]] أقل.","Less disk I/O."],
["p2","Spark بيخزن الداتا الدايمة فين؟","Where does Spark keep permanent data?",["في الـ executors|In the executors","في الـ driver|In the driver","في الـ DAG|In the DAG","في HDFS أو S3 مثلاً|In HDFS or S3, for example"],3,"[[Spark]] طبقة معالجة.","Spark is a processing layer."],
["p3","كل المكتبات مبنية على:","All libraries are built on:",["Spark Core","MLlib","YARN","HDFS"],0,"المحرك الأساسي.","The base engine."],
["p4","collect() على 2 TB خطر على:","collect() on 2 TB endangers the:",["HDFS","Cluster manager","Driver","NameNode"],2,"كله بييجي لجهاز واحد.","Everything comes to one machine."],
["p6","إيه اللي بيبدأ stage جديدة؟","What starts a new stage?",["كل map|Every map","كل action|Every action","كل ملف|Every file","كل shuffle|Every shuffle"],3,"الخطوات من غير [[shuffle]] في مرحلة واحدة.","Steps without a shuffle share a stage."],
["p6","Stage على 12 partitions. كام task؟","A stage over 12 partitions: how many tasks?",["1","12","24","2"],1,"[[task]] لكل [[partition]].","One per partition."],
["p7","حرف R في RDD:","The R in RDD:",["Replicated","Relational","Resilient","Real-time"],2,"بيتعافى لوحده.","It recovers by itself."],
["p8","أنهي سطر بيشغل الحساب؟","Which line starts the computation?",["rdd.map(f)","rdd.filter(g)","rdd.distinct()","rdd.first()"],3,"الباقي [[lazy]].","The rest are lazy."],
["p9","partition ضاعت. Spark يعمل إيه؟","A partition is lost. What does Spark do?",["يعيد حسابها من الـ lineage|Recomputes it from lineage","ينسخها من replica تالتة|Copies a third replica","يعيد الـ job كله|Re-runs the whole job","يتجاهلها|Ignores it"],0,"هي بس.","Only that one."],
["p10","بعد cache() والـ action الأولى خدت 40 ثانية، التانية تقريباً:","After cache(), the first action took 40 s. The second takes about:",["180","40","12","0"].map(x=>x+" s"),2,"بتقرا من الذاكرة.","It reads from memory."],
["p11","يفلتر الصفوف وقت القراءة من المصدر:","Filters rows while reading the source:",["Column pruning","Predicate pushdown","Tungsten","Checkpointing"],1,"الـ [[predicate]] هو شرط [[WHERE]].","The predicate is the WHERE condition."],
["p12","Structured Streaming بيشوف التيار كأنه:","Structured Streaming sees the stream as:",["جدول بيكبر|A table that grows","ملف واحد|One file","graph","RDD ثابت|A fixed RDD"],0,"عشان كده نفس الـ [[API]].","Hence the same API."],
["p14","16 executors × 5 cores. كام partition بداية؟","16 executors × 5 cores: a starting number of partitions?",["16","80","5","160 إلى 320|160 to 320"],3,IC("80 × 2")+" لـ "+IC("80 × 4")+".","80 × 2 to 80 × 4."],
["p16","10 TB و 128 MB (بالـ 1024). كام partition؟","10 TB at 128 MB (using 1024): how many partitions?",["8,192","81,920","1,280","163,840"],1,IC("8192 × 10")+".","8192 × 10."]]),
keyPoints:{ar:["[[Spark]] = [[in-memory]]، من [[10×]] لـ [[100×]].","[[Driver]] يخطط · [[Executors]] تنفذ · [[Cluster manager]] موارد.","[[DAG → stages → tasks]]، وكل [[shuffle]] مرحلة.","[[RDD]]: [[immutable, partitioned, lazy]].","[[Transformation]] خطة · [[Action]] تشغيل.","[[Lineage]] بدل النسخ.","[[cache]] للي بيتكرر، و [[unpersist]] بعدها.","[[Catalyst]] بيحسن الـ [[DataFrame]] · [[Structured Streaming]] جدول بيكبر.","[[2 – 4 partitions]] لكل [[core]]."],
en:["Spark = in-memory, 10× to 100×.","Driver plans · executors work · cluster manager supplies resources.","DAG → stages → tasks, and each shuffle starts a stage.","RDD: immutable, partitioned, lazy.","Transformation = plan · action = run.","Lineage instead of copies.","cache what you reuse, unpersist after.","Catalyst optimizes DataFrames · Structured Streaming is a growing table.","2 to 4 partitions per core."]},
glossary:[["Driver","بيخطط ويجمع النتايج","Plans and collects results"],["Executor","عملية على worker بتنفذ الـ tasks","A worker process that runs tasks"],["Cluster manager","بيوزع الموارد","Allocates resources"],["DAG","خريطة خطوات من غير لفات","A loop-free map of steps"],["Stage","خطوات من غير shuffle بينها","Steps with no shuffle between"],["Task","stage على partition واحد","A stage on one partition"],["RDD","مجموعة موزعة ثابتة","An immutable distributed collection"],["Transformation","عملية lazy بترجع RDD","A lazy operation returning an RDD"],["Action","بتشغل الحساب","Triggers computation"],["Lineage","سلسلة التحويلات اللي عملت الـ RDD","The chain that produced an RDD"],["cache / persist","تخزين للاستخدام المتكرر","Keeping data for reuse"],["DataFrame","جدول موزع بـ schema","A distributed table with a schema"],["Catalyst","محسن الاستعلامات","The query optimizer"],["Tungsten","محرك التنفيذ","The execution engine"],["Micro-batch","دفعة صغيرة من التيار","A small batch of the stream"],["Window","فترة زمنية للتجميع","A time span to aggregate over"],["ALS","خوارزمية الترشيح","The recommendation algorithm"]],
tables:[{title:{ar:"أرقام المحاضرة",en:"The lecture's numbers"},head:{ar:["الحاجة","القيمة"],en:["Item","Value"]},en:[0],rows:[["Speed claim","10× to 100×"],["Word count 1 TB","110 vs 8 min (13.8×)"],["ML, 10 iterations","230 vs 4 min (57.5×)"],["All tuning combined","3,600 to 120 s (30×)"],["Partitions per core","2 to 4"],["Spark UI port","4040"],["Worked example","160,000 partitions, 400 cores, 12 min"]]}]
});
