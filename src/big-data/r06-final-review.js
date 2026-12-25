/* Big Data (INF3101) · Final review, Lectures -1 to 10. Sources: the lecture slides; solved problems are ours. */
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
const DF=TB(["Term","Definition (key words from the slides)"],[
["HDFS","A distributed file system for very large files across a cluster of commodity hardware"],
["MapReduce","A distributed programming model and execution framework for processing large datasets in parallel across a cluster of commodity hardware"],
["Apache Spark","A fast, general-purpose, distributed computing framework for large-scale data processing, with in-memory execution"],
["RDD","An immutable, distributed collection of objects that can be processed in parallel across a cluster, with automatic fault tolerance"],
["NoSQL","A family of distributed database technologies for structured, semi-structured and unstructured data with flexible schemas"],
["Sharding","Horizontally partitioning data across nodes, where each shard stores a subset"],
["Big Data Analytics","Examining large and complex datasets to discover patterns, trends, relationships and actionable insights that support smarter decisions"],
["AI ecosystem","Connects capabilities into a service"]]);
const MAPT=TB(["Lecture","Its question","One line to keep"],[
["−1, 00","What is big data, and why not an RDBMS?","Scale-up hits a ceiling; go shared-nothing"],
["02","What makes data big?","Volume, velocity, variety, veracity, value"],
["03","How do we collect it?","Batch or streaming; ETL or ELT"],
["04","What is in Hadoop?","HDFS stores, YARN manages, tools on top"],
["05 HDFS","How is it stored?","128 MB blocks, 3 copies, NameNode holds metadata"],
["06 MapReduce","How is it processed on disk?","Map, shuffle & sort, reduce"],
["07 Spark","How is it processed in memory?","Lazy DAG, lineage, 10× to 100×"],
["08 NoSQL","How do we store flexible data?","Four types, CAP, sharding"],
["09 Analytics","How do we decide?","Descriptive, diagnostic, predictive, prescriptive"],
["10 AI","How does it become a service?","Seven layers; people authorize"]]);
const C1=TB(["","NameNode","DataNode"],[["Holds","Metadata","Blocks"],["How many","One active","Many"],["If it dies","Cluster stops (without HA)","Blocks are re-replicated"]]);
const C2=TB(["","MapReduce","Spark"],[["Works in","Disk","Memory"],["Fault tolerance","Re-execute task","Lineage"],["Good at","One-pass batch","Iterative, SQL, streaming"],["API","map, reduce","Rich: RDD, DataFrame, SQL"]]);
const C3=TB(["","Transformation","Action"],[["Runs","Later","Now"],["Returns","RDD / DataFrame","Value or output"],["Examples","map, filter, join","count, collect, take"]]);
const C4=TB(["","Replication","Sharding"],[["Each node","Same data","Different data"],["Gives","Availability","Capacity"]]);
const C5=TB(["","ACID","BASE"],[["Consistency","Strong","Eventual"],["Best for","Money","Scale"]]);
const C6=TB(["","ETL","ELT"],[["Order","Transform then load","Load then transform"],["Target","Data warehouse","Data lake"]]);
const C7=TB(["","Re-execution","Speculative execution"],[["When","Task failed","Task is slow"],["Result used","The new one","Whichever finishes first"]]);
const C8=TB(["","AI model","AI ecosystem"],[["Scope","One task","A whole service"],["Success","Accuracy","Public outcomes"]]);
const FO=TB(["Want","Formula","Slide's example"],[
["Blocks in a file","ceil(size / 128 MB)","1 GB = 8 blocks"],
["Space with copies","size × RF","1 TB × 3 = 3 TB"],
["Map tasks","size / 128 MB","1 TB = 8,192"],
["Speedup","old time / new time","27 h / 20 min ≈ 80×"],
["Reduce time","(intermediate / reducers) / rate","30 GB / 500 MB/min = 60 min"],
["Reducer for a key","hash(key) % R","7 % 3 = 1, the second"],
["Spark tasks per stage","number of partitions","20 TB ≈ 160,000"],
["Total cores","nodes × cores","50 × 8 = 400"],
["Records per shard","records / shards","1B / 4 = 250M"],
["Yearly capacity","daily × 365 × RF","30 TB → 32.85 PB"],
["Average rate","events / 86,400","5M ≈ 58 per second"],
["In flight","rate × service time","579 × 0.02 ≈ 12"]]);
const PR=PC(`1) A 700 MB file, 128 MB blocks, RF = 3.
   700 / 128 = 5.47 -> 6 blocks (last one 700 - 5 x 128 = 60 MB)
   copies: 6 x 3 = 18      space: 700 x 3 = 2,100 MB

2) 2 TB input, 400 GB intermediate, 20 reducers at 500 MB/min.
   maps   = 2 x 1024 x 1024 / 128 = 16,384
   each   = 400 / 20 = 20 GB = 20,000 MB
   reduce = 20,000 / 500 = 40 min

3) 8 TB/day for one year, RF = 3.
   8 x 365 = 2,920 TB = 2.92 PB
   x 3     = 8.76 PB

4) 1.728M events/day, peak 10x, 50 ms each.
   1,728,000 / 86,400 = 20/s   peak = 200/s
   200 x 0.050 = 10 in flight`);
const G1=FL([["Client","NameNode|gives DataNodes","*DataNode 1"],["DataNode 2","DataNode 3","Ack|back to client"]],"HDFS write",140);
const G2=FL([["Input split","Map","*Shuffle & sort","Reduce","Output"]],"MapReduce",112);
const G3=FL([["Driver|DAG","Cluster manager"],["Executor~","Executor~","Executor"]],"Spark",150);
const G4=FL([["Question","Retrieve","Grounded prompt","Draft","*Human review"]],"RAG",112);
const TRP=TB(["The slip","The right version"],[
["A 1 GB file's last block is 104 MB (slide)","1,024 / 128 = 8 full blocks"],
["RF = 3 means 3 extra copies","3 in total, original included"],
["Secondary NameNode is a backup","It only merges checkpoints"],
["Map adds numbers up","Map transforms; reduce adds"],
["The shuffle sorts by value","By key"],
["cache() stores at once","At the first action"],
["Spark replaces HDFS","It replaces MapReduce at most"],
["In CAP you pick 2 at any time","The choice bites when the network splits"],
["Scenario B is \"Better\" than A (slide)","A wins on all three numbers"],
["High r proves a cause","Correlation ≠ causation"],
["Monitoring = automatic retraining","It triggers a review"],
["RAG guarantees truth","It only grounds the answer"]]);

PT(["الكورس في صفحة","كل محاضرة بتجاوب سؤال واحد.",MAPT+P("الترتيب نفسه قصة: عرفنا المشكلة، جمعنا، خزنا، عالجنا، حللنا، وقررنا."),
"مطعم: مورد، تلاجة، مطبخ، شيف، وزبون. كل محاضرة محطة.",
"السؤال ممكن يخلط محاضرتين: \"[[Spark]] يقرا من [[HDFS]]\". مش بديلين، طبقتين.",
"ده تجميع للكل. لو سطر مش واضح، ارجع لمحاضرته.",
"\"Lazy DAG و lineage\" دي محاضرة:",["05","06","07","08"],"الاتنين مصطلحات [[Spark]]."],
["The course on one page","Each lecture answers one question.",MAPT+P("The order is itself a story: we met the problem, collected, stored, processed, analysed, and decided."),
"A restaurant: supplier, fridge, kitchen, chef, customer. Each lecture is a station.",
"A question may mix two lectures: \"Spark reads from HDFS\". They are not rivals but two layers.",
"This gathers everything. If a line is unclear, go back to its lecture.",
"\"Lazy DAG and lineage\" belong to lecture:",["05","06","07","08"],"Both are Spark terms."],2);

PT(["التعريفات اللي تتكتب بالنص","لو السؤال [[Define]]، اكتب الكلمات الأساسية دي.",DF+P("الكلمات اللي عليها الدرجة: [[distributed, parallel, commodity hardware, in-memory, immutable, flexible schemas]]."),
"زي رقم البطاقة: تقريباً صح يعني غلط.",
"تعريف [[MapReduce]] فيه كلمتين: [[model]] و [[framework]]. وتعريف [[Spark]] فيه [[in-memory]].",
"كل تعريف مشروح في أول جزء من محاضرته.",
"أنهي كلمة لازم تظهر في تعريف RDD؟",["Relational","Schema","Disk","Immutable"],"ومعاها [[distributed]] و [[fault tolerance]]."],
["Definitions to write word for word","If the question says Define, use these key words.",DF+P("The words that carry the marks: distributed, parallel, commodity hardware, in-memory, immutable, flexible schemas."),
"Like an ID number: nearly right is wrong.",
"MapReduce's definition has two words: model and framework. Spark's has in-memory.",
"Each definition is explained in the first part of its lecture.",
"Which word must appear in the RDD definition?",["Relational","Schema","Disk","Immutable"],"Along with distributed and fault tolerance."],3);

PT(["المقارنات","[[8]] جداول بتغطي أغلب أسئلة [[Compare]].",C1+C2+C3+C4+C5+C6+C7+C8+H3("صنف")+DR("cmp"),
"مقارنة موبايلين: لازم نفس البنود قدام بعض. ماتكتبش فقرة عن كل واحد.",
"في سؤال [[Compare]] اكتب جدول بأساس المقارنة في أول عمود. ده بياخد الدرجة أسرع.",
"الجداول الكاملة في محاضراتها.",
"أنهي زوج مش بيتقارن منطقياً؟",["HDFS و Spark كبديلين","ETL و ELT","ACID و BASE","Replication و Sharding"],"واحد تخزين والتاني معالجة. بيكملوا بعض."],
["The comparisons","Eight tables cover most Compare questions.",C1+C2+C3+C4+C5+C6+C7+C8+H3("Sort them")+DR("cmp"),
"Comparing two phones: the same items side by side. Do not write a paragraph on each.",
"For a Compare question write a table with the basis of comparison in the first column. It earns the marks faster.",
"The full tables are in their lectures.",
"Which pair is not a sensible comparison?",["HDFS and Spark as rivals","ETL and ELT","ACID and BASE","Replication and sharding"],"One stores and the other processes. They complement each other."],0);

PT(["الحسابات كلها","اكتب القانون، عوض، واكتب الوحدة.",FO+H3("أربع مسائل محلولة (من عندنا)")+PR+H3("[[1000]] ولا [[1024]]؟")+P("السلايدات بتخلط. اختار واحدة، اكتبها في أول الحل، وامشي عليها. الاتنين مقبولين لو واضحين."),
"فاتورة الكهربا: الاستهلاك × السعر × الشهور. نفس الضرب بأسماء تانية.",
"تلات غلطات: تنسى الـ [[RF]]، تقرب البلوكات لتحت، وتسيب الـ [[ms]] من غير تحويل لثواني.",
"[[HDFS]] جزء السعة، [[MapReduce]] جزء [[16]]، [[Spark]] جزء [[16]]، [[NoSQL]] جزء [[13]]، [[AI]] جزء [[6]].",
"ملف 300 MB، بلوك 128، RF 3. كام نسخة بلوك في الـ cluster؟",["3","9","6","7"],IC("300 / 128 = 2.34")+" يبقى [[3]] بلوكات، و "+IC("3 × 3 = 9")+"."],
["All the calculations","Write the formula, substitute, and write the unit.",FO+H3("Four solved problems (ours)")+PR+H3("1000 or 1024?")+P("The slides mix them. Choose one, state it at the start of your answer, and keep to it. Either is fine if it is clear."),
"An electricity bill: usage × price × months. The same multiplication under other names.",
"Three slips: forgetting RF, rounding blocks down, and leaving ms unconverted to seconds.",
"HDFS capacity part, MapReduce part 16, Spark part 16, NoSQL part 13, AI part 6.",
"A 300 MB file, 128 MB blocks, RF 3. How many block copies are in the cluster?",["3","9","6","7"],"300 / 128 = 2.34, so 3 blocks, and 3 × 3 = 9."],1);

PT(["الرسومات اللي ممكن تتطلب","[[HDFS write]] جات في الـ [[midterm]]. اتدرب ترسمها من غير ما تبص.",FG(G1,"كتابة [[HDFS]]: الـ [[client]] يكتب لأول [[DataNode]] وهو يمرر للي بعده")+FG(G2,"[[MapReduce]]")+FG(G3,"[[Spark]]")+FG(G4,"[[RAG]]")+P("في الرسمة: صناديق بأسماء صح، أسهم باتجاه، ورقم على كل خطوة."),
"خريطة توصيلة لصاحبك: ثلاث صناديق وسهمين أوضح من نص صفحة.",
"في الكتابة الداتا مش بتعدي على الـ [[NameNode]]. لو رسمت سهم داتا ليه، هتخسر الدرجة.",
"الرسمة الأصلية بفراغاتها في صفحة [[Quiz 1 + Midterm]].",
"مين بيبعت الـ block لـ DataNode 2؟",["الـ client","الـ NameNode","DataNode 1","الـ Secondary NameNode"],"ده معنى [[replication pipeline]]."],
["Diagrams you may be asked for","The HDFS write came in the midterm. Practise drawing it without looking.",FG(G1,"HDFS write: the client writes to the first DataNode, which passes it on")+FG(G2,"MapReduce")+FG(G3,"Spark")+FG(G4,"RAG")+P("In a drawing: boxes with the right names, arrows with a direction, and a number on each step."),
"Directions for a friend: three boxes and two arrows beat half a page.",
"In a write the data does not pass through the NameNode. Draw a data arrow to it and you lose the mark.",
"The original with its blanks is on the Quiz 1 + Midterm page.",
"Who sends the block to DataNode 2?",["The client","The NameNode","DataNode 1","The Secondary NameNode"],"That is what replication pipeline means."],2);

PT(["اختار التقنية المناسبة","اقرا الموقف، طلع الكلمة المفتاح، وبعدين اختار.",TB(["Key word in the case","Choose"],[["petabytes, one pass, cheap","MapReduce"],["iterative, in memory, interactive","Spark"],["within seconds, live","Spark Streaming + Kafka"],["fields vary","MongoDB"],["sub-millisecond, session","Redis"],["sensor readings, massive writes","Cassandra"],["relationships, fraud ring","Neo4j"],["money, exact","RDBMS (ACID)"],["answer from documents","RAG"],["no network, instant","Edge AI"]])+DR("pick"),
"دكتور بيسمع الأعراض قبل ما يكتب الدوا.",
"\"[[Big]]\" لوحدها مش كفاية عشان تختار [[Cassandra]]. بص على شكل السؤال اللي هتسأله للداتا.",
"[[Lecture 08]] جزء [[12]] و [[Lecture 07]] جزء [[15]].",
"\"تقرير ضرايب سنوي على 3 PB، من غير استعجال، وأجهزة رخيصة\":",["Redis","Neo4j","Edge AI","MapReduce"],"[[batch]] مرة واحدة وتكلفة قليلة."],
["Choose the right technology","Read the case, find the key word, then choose.",TB(["Key word in the case","Choose"],[["petabytes, one pass, cheap","MapReduce"],["iterative, in memory, interactive","Spark"],["within seconds, live","Spark Streaming + Kafka"],["fields vary","MongoDB"],["sub-millisecond, session","Redis"],["sensor readings, massive writes","Cassandra"],["relationships, fraud ring","Neo4j"],["money, exact","RDBMS (ACID)"],["answer from documents","RAG"],["no network, instant","Edge AI"]])+DR("pick"),
"A doctor listens to symptoms before writing the prescription.",
"\"Big\" alone is not a reason to choose Cassandra. Look at the question you will ask the data.",
"Lecture 08 part 12 and Lecture 07 part 15.",
"\"A yearly tax report over 3 PB, no hurry, cheap machines\":",["Redis","Neo4j","Edge AI","MapReduce"],"A one-time batch at low cost."],3);

PT(["الفخاخ، ومنها غلطات السلايدات","لو السلايد والحساب اختلفوا، اكتب الحساب ووضح الخطوات.",TRP,
"خريطة قديمة فيها شارع اتقفل. اللي عارف بيلف من غير ما يتعطل.",
"ماتكتبش في الامتحان \"السلايد غلط\". اكتب خطواتك واضحة وخلاص.",
"كل فخ منهم مشروح في مربع \"الخطأ\" في محاضرته.",
"الـ Secondary NameNode وظيفته:",["يدمج الـ checkpoints","يشتغل فوراً لو الأساسي وقع","يخزن blocks","يوزع الـ tasks"],"اللي بيحل محله فعلاً هو [[Standby NameNode]] في الـ [[HA]]."],
["The traps, including the slides' own mistakes","If the slide and the arithmetic disagree, write the arithmetic and show your steps.",TRP,
"An old map with a closed road. Those who know drive round without stopping.",
"Do not write \"the slide is wrong\" in the exam. Just show your steps clearly.",
"Each trap is explained in the mistake box of its lecture.",
"The Secondary NameNode's job:",["Merging checkpoints","Taking over at once if the main one fails","Storing blocks","Assigning tasks"],"What really takes over is the Standby NameNode in HA."],0);

const LECTURE=EX({key:"big-data/r06",title:"Big Data - Final Review",course:CRS,number:6,kind:"review",
meta:META("Final Review","Lectures −1 to 10 in seven parts","Lectures −1 to 10 (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
cmp:DQ(["MapReduce","Spark","NameNode","DataNode"].map(x=>({v:x,label:x})),[
["بيخزن الـ blocks","Stores the blocks","DataNode","الـ [[NameNode]] للـ [[metadata]].","The NameNode holds metadata."],
["بيكتب على الديسك بين المراحل","Writes to disk between stages","MapReduce","عشان كده أبطأ.","Hence slower."],
["Lineage","Lineage","Spark","بديل النسخ.","Instead of copies."],
["عارف كل block فين","Knows where every block is","NameNode","[[metadata]].","Metadata."],
["بيبعت heartbeat","Sends heartbeats","DataNode","كل [[3]] ثواني.","Every 3 seconds."],
["SQL و streaming و ML في محرك واحد","SQL, streaming and ML in one engine","Spark","[[unified]].","Unified."]]),
pick:DQ(["Spark","MongoDB","Redis","Cassandra","Neo4j"].map(x=>({v:x,label:x})),[
["تدريب موديل بـ 30 لفة على 5 TB","Training a model with 30 passes over 5 TB","Spark","[[iterative]].","Iterative."],
["سلة مشتريات المستخدم المؤقتة","A shopper's temporary basket","Redis","سريعة وبتنتهي.","Fast, and it expires."],
["ملفات مرضى، كل واحد بحقول مختلفة","Patient files, each with different fields","MongoDB","[[flexible schema]].","A flexible schema."],
["نبضات مليون ساعة ذكية كل ثانية","Pulses from a million watches each second","Cassandra","كتابة ضخمة بالزمن.","Massive timed writes."],
["أقصر طريق بين تقاطعين","The shortest path between two junctions","Neo4j","[[graph]].","A graph."]])},
final:FQ([
["p4","640 MB، بلوك 128، RF 2. المساحة الكلية؟","640 MB, 128 MB blocks, RF 2. Total space?",["640 MB","1,280 MB","5 MB","1,920 MB"],1,IC("640 × 2")+".","640 × 2."],
["p1","بيدير موارد الـ cluster:","Manages cluster resources:",["YARN","HDFS","Hive","Driver"],0,"[[Yet Another Resource Negotiator]].","Yet Another Resource Negotiator."],
["p3","Reduce بتستلم:","Reduce receives:",["سجلات خام|Raw records","metadata","key ومعاه كل قيمه|A key with all its values","blocks"],2,"بعد الـ [[grouping]].","After grouping."],
["p3","أنهي واحد بيبدأ shuffle في Spark؟","Which one starts a shuffle in Spark?",["filter","map","flatMap","reduceByKey"],3,"[[wide]].","It is wide."],
["p6","عايز CAP = AP و peer-to-peer:","You want AP and peer-to-peer:",["Cassandra","HBase","PostgreSQL","Neo4j"],0,"من جدول السلايد.","From the slide's table."],
["p3","النسخ بتتفق بعد شوية:","Copies agree after a while:",["Strong","Eventual","Atomic","Isolated"],1,"الـ [[E]] في [[BASE]].","The E in BASE."],
["p2","\"actionable insights that support smarter decisions\" تعريف:","\"actionable insights that support smarter decisions\" defines:",["NoSQL","MapReduce","RDD","Big Data Analytics"],3,"[[Lecture 09]].","Lecture 09."],
["p7","أنهي عبارة صح؟","Which statement is true?",["map بتجمع|map aggregates","cache() action","الترتيب في الـ shuffle بالـ key|The shuffle sorts by key","RF 3 = أربع نسخ|RF 3 = four copies"],2,"مش بالـ [[value]].","Not by value."],
["p4","10 M حدث في اليوم، المتوسط تقريباً:","10M events a day: about how many a second?",["116","1,160","11.6","86"],0,IC("10,000,000 / 86,400 ≈ 115.7")+".","10,000,000 / 86,400 ≈ 115.7."],
["p5","بعد ما النسخ يخلص، الـ client بيستلم:","After replication finishes the client receives:",["Metadata","Acknowledgement","Checkpoint","Heartbeat"],1,"آخر خطوة في رسمة الـ [[midterm]].","The last step in the midterm diagram."],
["p6","\"زود الأخضر 20 ثانية\" ناتج تحليل:","\"Extend green by 20 s\" comes from which analytics?",["Descriptive","Diagnostic","Predictive","Prescriptive"],3,"توصية.","A recommendation."],
["p1","في المنظومة، مين بيصرح بالتنفيذ؟","In the ecosystem, who authorizes action?",["الـ agent|The agent","الـ model|The model","الناس|People","Spark"],2,"[[Lecture 10]].","Lecture 10."],
["p4","6 TB في اليوم × سنة × RF 3 تقريباً:","6 TB a day × a year × RF 3 is about:",["2.19 PB","6.57 PB","18 PB","65.7 PB"],1,IC("6 × 365 × 3 = 6,570 TB")+".","6 × 365 × 3 = 6,570 TB."],
["p7","r = 0.9 بين X و Y:","r = 0.9 between X and Y:",["ارتباط قوي|A strong correlation","X سبب Y|X causes Y","Y سبب X|Y causes X","مفيش علاقة|No relationship"],0,"السببية محتاجة دليل تاني.","Causation needs other evidence."]]),
keyPoints:{ar:["[[HDFS]]: [[128 MB]]، [[RF 3]]، [[NameNode = metadata]].","[[MapReduce]]: [[Map → Shuffle & sort → Reduce]].","[[Spark]]: [[driver + executors, lazy, lineage]].","[[NoSQL]]: [[MongoDB, Redis, Cassandra, Neo4j]] و [[CAP]].","[[Analytics]]: [[what, why, what next, what to do]].","[[AI]]: [[7]] طبقات، والناس بتصرح.","القانون، التعويض، الوحدة."],
en:["HDFS: 128 MB, RF 3, NameNode = metadata.","MapReduce: map → shuffle & sort → reduce.","Spark: driver + executors, lazy, lineage.","NoSQL: MongoDB, Redis, Cassandra, Neo4j, and CAP.","Analytics: what, why, what next, what to do.","AI: 7 layers, and people authorize.","Formula, substitution, unit."]},
glossary:[["RF","عدد النسخ بالأصل","Number of copies, original included"],["HA","النظام يفضل شغال حتى لو جهاز وقع","High availability: it keeps running if a machine fails"],["In flight","اللي بيتعالج في نفس اللحظة","Being processed at the same moment"]],tables:[]});
