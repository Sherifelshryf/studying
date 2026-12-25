/* Big Data (INF3101) · Lecture 08 · NoSQL Databases. Source: Lec_08_Intro_to_BD.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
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
const FL_NS=FL([["MongoDB / Cassandra|raw data","*Spark|transform + analyse","Redis / dashboards|fast results"]],"NoSQL with Spark",160);
const F_CITY=FL([["Ingestion|Kafka, IoT","*Storage|NoSQL"],["Processing|Spark","AI|models","Decision|dashboards"]],"City data platform",140);
const T_4=TB(["Type","Stores","Example","Best for"],[["Document","JSON-like documents","MongoDB","Application data"],["Key-Value","key → value","Redis","Caching, sessions"],["Column-Family","Rows with column families","Cassandra","Time series, large-scale writes"],["Graph","Nodes and relationships","Neo4j","Connected data"]]);
const T_4B=TB(["","Document","Key-Value","Column-Family","Graph"],[["Schema","Flexible","Simple","Flexible","Flexible"],["Scalability","High","Very high","Very high","High"],["Query language","MongoDB QL","GET / SET","CQL","Cypher"],["Typical volume","GB to PB","GB to TB","TB to PB","GB to TB"],["Others","CouchDB, DocumentDB","DynamoDB, Riak","HBase, Bigtable","Neptune, JanusGraph"]]);
const T_SQL=TB(["","SQL (RDBMS)","NoSQL"],[["Data","Structured, tables","Structured, semi-, unstructured"],["Schema","Fixed, defined first","Flexible, dynamic"],["Scaling","Vertical (scale up)","Horizontal (scale out)"],["Transactions","ACID","Often BASE"],["Joins","Complex joins supported","Limited or avoided"],["Consistency","Strong","Often eventual, configurable"],["Best for","Transactions, structured data","Big data, flexible, fast-growing data"]]);
const T_CAP=TB(["Letter","Guarantee"],[["Consistency","Every node returns the same, latest data"],["Availability","Every request gets a response"],["Partition tolerance","Keeps working when the network between nodes breaks"]]);
const T_CAP2=TB(["Choice","Gives up","Slide's examples","Use"],[["CA","Partition tolerance","Traditional RDBMS (PostgreSQL)","Banking"],["CP","Availability","HBase, MongoDB (strong setting)","E-commerce orders"],["AP","Strong consistency","Cassandra, DynamoDB, CouchDB","Social media"]]);
const F_CAP=`<svg viewBox="0 0 420 250" width="420" style="max-width:100%" role="img" aria-label="CAP triangle"><g fill="none" stroke="currentColor" stroke-width="1.6"><path d="M210 45 L75 200 L345 200 Z"/></g><g font-size="14" fill="currentColor" text-anchor="middle" font-family="inherit"><g font-weight="700"><circle cx="210" cy="45" r="26" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="210" y="50">C</text><circle cx="75" cy="200" r="26" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="75" y="205">A</text><circle cx="345" cy="200" r="26" fill="var(--accent-soft)" stroke="var(--accent)"/><text x="345" y="205">P</text></g><text x="95" y="112">CA</text><text x="95" y="130" font-size="11">PostgreSQL</text><text x="325" y="112">CP</text><text x="325" y="130" font-size="11">HBase</text><text x="210" y="222">AP</text><text x="210" y="239" font-size="11">Cassandra, DynamoDB</text></g></svg>`;
const C_DOC=`{
  "_id": "V1001",
  "type": "car",
  "speed": 62,
  "location": { "road": "A12", "lat": 30.04, "lng": 31.23 },
  "tags": ["camera", "peak"]
}`;
const C_MG=`db.traffic.insertOne({ road: "A12", speed: 62 })
db.traffic.find({ speed: { $gt: 60 } })
db.traffic.createIndex({ road: 1 })`;
const F_SH=FL([["Application","*mongos|query router","Config servers|metadata"],["Shard 1|replica set~","Shard 2|replica set~","Shard 3|replica set"]],"MongoDB sharded cluster",140);
const T_RT=TB(["Type","Command","City example"],[["String","SET / GET","Free spots in parking P1"],["Hash","HSET","A vehicle's details"],["List","LPUSH","Latest events"],["Set","SADD","Unique vehicle IDs"],["Sorted Set","ZADD","Busiest roads ranked"],["Bitmap","SETBIT","Spot taken or free"],["HyperLogLog","PFADD","Approximate unique count"],["Stream","XADD","Continuous events"]]);
const C_RD=`SET parking:P1:free 50
DECR parking:P1:free          # 49
EXPIRE session:u7 1800        # disappears after 30 min
ZADD roads 120 "A12" 95 "B07"
ZREVRANGE roads 0 0           # "A12"`;
const C_CQ=`CREATE TABLE sensor_readings (
  sensor_id text,
  ts        timestamp,
  speed     int,
  PRIMARY KEY (sensor_id, ts)
);
SELECT * FROM sensor_readings WHERE sensor_id = 'S17';`;
const C_CY=`MATCH (a:Intersection {name:"Tahrir"})-[:CONNECTED_TO]->(b)
RETURN b.name`;
const T_VH=TB(["","Vertical (scale up)","Horizontal (scale out)"],[["How","A bigger server","More servers"],["Limit","Hardware ceiling","Add nodes as needed"],["Cost","Rises steeply","Commodity machines"],["Failure","Single point of failure","Others carry on"],["Downtime to grow","Usually yes","Usually no"]]);
const T_RS=TB(["Strategy","How","Example"],[["Leader-Follower","Writes to one leader, followers copy","MongoDB"],["Peer-to-Peer","All nodes equal","Cassandra"],["Master-Master","Several masters accept writes; conflicts resolved","CouchDB"],["Quorum-based","A majority must agree","Configurable in several systems"]]);
const T_SS=TB(["Strategy","Rule","Strength / risk"],[["Range","userId 1 to 1M → shard 1","Good range queries / hot spots"],["Hash","userId % N","Even spread / range queries hit all shards"],["Geo","By region","Close to users / uneven regions"],["Time","By month or year","Easy archiving / newest shard is hot"]]);
const T_RVS=TB(["","Replication","Sharding"],[["Each node holds","The same data","Different data"],["Aim","Availability, read speed","Capacity, write speed"],["Node dies","Another copy serves","That part is lost unless replicated too"],["Storage","Multiplied","Divided"]]);
const T_SE=TB(["","Strong consistency","Eventual consistency"],[["After a write","Everyone sees it at once","Replicas catch up later"],["Replication","Synchronous","Asynchronous"],["Latency","Higher","Lower"],["Availability","Lower during failures","Higher"],["City examples","Traffic signals, payments, access control","Parking app, social posts, IoT readings"]]);
const T_AB=TB(["ACID","BASE"],[["Atomicity: all or nothing","Basically Available: always responds"],["Consistency: rules always hold","Soft state: may change over time"],["Isolation: transactions do not interfere","Eventual consistency: copies agree in the end"],["Durability: committed data survives",""],["Banking, reservations","Social feeds, IoT, analytics"]]);
const T_CH=TB(["Need","Choose","Because"],[["Traffic events, citizen mobile data","MongoDB","Flexible documents"],["Sensor time series, large records","Cassandra","Huge write rate"],["Parking spots, live transport","Redis","Sub-millisecond"],["Road network, social analysis","Neo4j","Relationships"]]);
const T_TR=TB(["Database","Strength","Main trade-off","Consistency"],[["MongoDB","Flexible schema","Higher memory usage","Configurable"],["Redis","Fastest","Data persistence needs setup","Eventual"],["Cassandra","Write scale, no single point of failure","Complex data model","Eventual (tunable)"],["Neo4j","Relationship queries","Performance at very large scale","Strong (ACID)"]]);

PT(["ليه الـ RDBMS مش كفاية؟",
"[[Rigid schema, vertical scaling, complex joins, performance bottlenecks]]: دي الأربع مشاكل.",
UL(["[[Rigid schema]]: لازم تعرف الأعمدة من الأول. حساس جديد بحقل جديد = [[ALTER TABLE]].","[[Vertical scaling]]: تشتري سيرفر أكبر، لحد ما مفيش أكبر.","[[Complex joins]]: بطيئة على مليارات الصفوف.","[[Bottleneck]]: كل الطلبات على جهاز واحد."])+P("نمو داتا المدينة في السلايد: [[50 TB]] في [[2023]]، [[150 TB]]، [[400 TB]]، [[1 PB]]، لحد [[4 PB]] في [[2027]].")+T_SQL+P("السلايد واضحة: الاتنين [[complementary]]. مش واحد يلغي التاني."),
"دولاب بأدراج مقاسها ثابت: جميل للقمصان، ومصيبة لو جبت مظلة.",
"[[NoSQL]] معناها [[Not Only SQL]]، مش \"ممنوع SQL\". (إضافي)",
"أول [[lectures]] قالت [[variety]] من الـ [[5 Vs]]. دي إجابتها في التخزين.",
"بنك عايز تحويلات فلوس مضبوطة 100% بين جداول. الأنسب؟",["Key-Value","Document","RDBMS","Column-Family"],
"[[ACID]] وعلاقات منظمة. [[NoSQL]] مش الإجابة لكل حاجة."],
["Why is an RDBMS not enough?",
"Rigid schema, vertical scaling, complex joins, performance bottlenecks: the four problems.",
UL(["<strong>Rigid schema</strong>: columns must be known first. A new sensor with a new field means ALTER TABLE.","<strong>Vertical scaling</strong>: you buy a bigger server until there is none bigger.","<strong>Complex joins</strong>: slow over billions of rows.","<strong>Bottleneck</strong>: every request lands on one machine."])+P("City data growth on the slide: 50 TB in 2023, then 150 TB, 400 TB, 1 PB, up to 4 PB in 2027.")+T_SQL+P("The slide is clear: the two are complementary. Neither cancels the other."),
"A cupboard with fixed-size drawers: lovely for shirts, a disaster when you buy an umbrella.",
"NoSQL means \"Not Only SQL\", not \"SQL is forbidden\". (extra)",
"The first lectures named variety among the 5 Vs. This is its answer in storage.",
"A bank wants fully exact money transfers across tables. Best fit?",["Key-Value","Document","RDBMS","Column-Family"],
"ACID and structured relations. NoSQL is not the answer to everything."],2);

PT(["إيه هو NoSQL والأنواع الأربعة",
"[[Document, Key-Value, Column-Family, Graph]].",
P("التعريف: [[NoSQL is a family of distributed database technologies designed to store, manage, and scale large volumes of structured, semi-structured, and unstructured data with flexible schemas.]]")+T_4+T_4B+H3("داتا المدينة: أنهي نوع؟")+DR("type"),
"ملف مريض كامل (document)، رقم أمانات وشنطة (key-value)، دفتر قراءات العداد (column)، وشجرة العيلة (graph).",
"الاسم الواحد مش قاعدة بيانات واحدة. [[family]] يعني أربع طرق مختلفة خالص.",
"كل مشكلة في الجزء [[1]] ليها نوع بيحلها.",
"عايز \"أصحاب أصحابي اللي ساكنين جنبي\". أنهي نوع؟",["Key-Value","Column-Family","Document","Graph"],
"السؤال كله علاقات فوق علاقات. في غيره محتاج [[joins]] متكررة."],
["What NoSQL is, and the four types",
"Document, key-value, column-family, graph.",
P("Definition: <strong>NoSQL is a family of distributed database technologies designed to store, manage, and scale large volumes of structured, semi-structured, and unstructured data with flexible schemas.</strong>")+T_4+T_4B+H3("City data: which type?")+DR("type"),
"A patient's full file (document), a locker number and its bag (key-value), a meter-reading ledger (column), a family tree (graph).",
"One name is not one database. \"Family\" means four quite different designs.",
"Each problem in part 1 has a type that solves it.",
"You want \"friends of my friends who live near me\". Which type?",["Key-Value","Column-Family","Document","Graph"],
"The whole question is relationships upon relationships. Elsewhere it needs repeated joins."],3);

PT(["الـ CAP Theorem",
"في نظام موزع مش هتضمن التلاتة مع بعض: [[Consistency, Availability, Partition tolerance]].",
P("صاحبها [[Eric Brewer]] سنة [[2000]].")+T_CAP+FG(F_CAP,"كل ضلع = اتنين تختارهم")+T_CAP2+P("المعنى الحقيقي: الشبكة هتقطع يوم ما. ساعتها تختار: ترفض الطلب ([[CP]])، ولا ترد بداتا ممكن تكون قديمة ([[AP]]).")+P("[[CA]] ماينفعش في نظام موزع فعلاً: السلايد بتقول بتشتغل [[when there are no partitions]].")+P("ملحوظة على السلايد: كاتبة [[MongoDB]] في [[CP]] بالإعداد القوي، و [[AP]] كـ [[default]]. المراجع غالباً بتحط الـ [[default]] بتاعها [[CP]] (إضافي). في الامتحان امشي مع السلايد.")+H3("CA ولا CP ولا AP؟")+DR("cap"),
"فرعين بنك والخط بينهم قطع. فرع بيقول \"مش هقدر أسحبلك\" ([[CP]])، وفرع بيديك على حسابه القديم ([[AP]]).",
"الـ [[C]] في [[CAP]] (كل الأجهزة نفس القيمة) غير الـ [[C]] في [[ACID]] (قواعد الداتا متحققة). (إضافي)",
"الـ [[HDFS]] كان بيختار [[consistency]] في الكتابة عن طريق [[NameNode]] واحد.",
"الشبكة قطعت، والنظام فضل يرد بس بعض الردود قديمة. ده:",["CP","AP","CA","ACID"],
"ضحى بالـ [[consistency]] وفضل [[available]]."],
["The CAP theorem",
"A distributed system cannot guarantee all three at once: consistency, availability, partition tolerance.",
P("Stated by Eric Brewer in 2000.")+T_CAP+FG(F_CAP,"Each side is the pair you keep")+T_CAP2+P("The real meaning: one day the network will break. Then you choose: refuse the request (CP), or answer with data that may be old (AP).")+P("CA is not truly possible across machines: the slide says it works when there are no partitions.")+P("A note on the slide: it lists MongoDB as CP with the strong setting and AP by default. References usually class its default as CP (extra). In the exam, follow the slide.")+H3("CA, CP or AP?")+DR("cap"),
"Two bank branches and the line between them is cut. One says \"I cannot let you withdraw\" (CP); the other pays from your old balance (AP).",
"The C in CAP (all nodes show the same value) is not the C in ACID (data rules hold). (extra)",
"HDFS chose consistency for writes through a single NameNode.",
"The network broke and the system kept answering, though some answers were old. This is:",["CP","AP","CA","ACID"],
"It gave up consistency and stayed available."],1);

PT(["الـ Document: MongoDB",
"كل سجل [[JSON document]] كامل، وممكن كل واحد ليه حقول مختلفة.",
PC(C_DOC)+TB(["RDBMS","MongoDB"],[["Database","Database"],["Table","Collection"],["Row","Document"],["Column","Field"],["JOIN","Embedded document"]])+H3("أوامر (إضافي)")+PC(C_MG)+H3("المعمارية")+FG(F_SH,"[[mongos]] يوجه الطلب للـ [[shard]] الصح")+UL(["[[Replica set]]: نسخ من نفس الداتا ([[primary + secondaries]]).","[[Sharding]]: تقسيم الداتا على مجموعات.","[[Config servers]]: عارفين كل حاجة فين.","[[Indexes]]: لتسريع البحث."]),
"فورم كل واحد مالي الخانات اللي تخصه بس، من غير خانات فاضية.",
"[[Flexible schema]] مش معناها من غير تصميم. حقل مكتوب مرة "+IC("speed")+" ومرة "+IC("Speed")+" هيبوظ البحث.",
"[[mongos]] شبه الـ [[NameNode]] في إنه بيعرف الطريق، بس [[config servers]] هي اللي حافظة الخريطة.",
"مين اللي بيقرر أنهي shard ياخد الاستعلام؟",["الـ primary","الـ secondary","mongos","الـ index"],
"بيسأل الـ [[config servers]] ويوجه."],
["Document databases: MongoDB",
"Each record is a complete JSON document, and each can have different fields.",
PC(C_DOC)+TB(["RDBMS","MongoDB"],[["Database","Database"],["Table","Collection"],["Row","Document"],["Column","Field"],["JOIN","Embedded document"]])+H3("Commands (extra)")+PC(C_MG)+H3("Architecture")+FG(F_SH,"mongos sends each request to the right shard")+UL(["<strong>Replica set</strong>: copies of the same data (primary + secondaries).","<strong>Sharding</strong>: splitting data over groups.","<strong>Config servers</strong>: know where everything is.","<strong>Indexes</strong>: speed up searches."]),
"A form where each person fills in only the boxes that apply, with no empty ones.",
"A flexible schema does not mean no design. A field written once as "+IC("speed")+" and once as "+IC("Speed")+" breaks your searches.",
"mongos is like the NameNode in knowing the way, but the config servers hold the map.",
"What decides which shard receives a query?",["The primary","The secondary","mongos","The index"],
"It asks the config servers and routes the request."],2);

PT(["الـ Key-Value: Redis",
"[[key → value]] في الـ [[RAM]]، والرد في أقل من [[millisecond]].",
T_RT+PC(C_RD)+TB(["Strengths","Limits"],[["Sub-millisecond latency","Limited by RAM size"],["Simple, rich data types","Persistence must be configured"],["Primary + replicas","No complex queries"]])+P("الاستخدام: [[caching, sessions, real-time counters, leaderboards]]، وموقع العربيات الحي."),
"أمانات المول: تدي الرقم تاخد الشنطة. ماينفعش تقول \"هاتلي كل الشنط الحمرا\".",
"[[Redis]] مش بديل للداتابيز الأساسية من غير ما تظبط الـ [[persistence]]: الكهربا تقطع والـ [[RAM]] تفضى.",
"نفس فكرة [[Spark cache]]: الذاكرة أسرع من الديسك بكتير.",
"عايز ترتيب أكتر 10 طرق زحمة، بيتحدث كل ثانية. أنهي نوع في Redis؟",["String","Set","Bitmap","Sorted Set"],
"كل عنصر معاه [[score]] وهو مترتب لوحده. الـ [[Set]] من غير ترتيب."],
["Key-value: Redis",
"key → value in RAM, with answers in under a millisecond.",
T_RT+PC(C_RD)+TB(["Strengths","Limits"],[["Sub-millisecond latency","Limited by RAM size"],["Simple, rich data types","Persistence must be configured"],["Primary + replicas","No complex queries"]])+P("Uses: caching, sessions, real-time counters, leaderboards, and live vehicle positions."),
"The mall's lockers: hand over the number, get the bag. You cannot say \"bring me all the red bags\".",
"Redis does not replace your main database unless persistence is set up: the power goes and RAM is empty.",
"The same idea as Spark's cache: memory is far faster than disk.",
"You want the 10 busiest roads ranked, updated every second. Which Redis type?",["String","Set","Bitmap","Sorted Set"],
"Each member has a score and stays ordered. A plain Set has no order."],3);

PT(["الـ Column-Family: Cassandra",
"كتابة ضخمة، من غير مدير ومن غير نقطة ضعف واحدة.",
UL(["[[Row key]]: بيحدد أنهي [[node]].","[[Dynamic columns]]: كل صف أعمدته ممكن تختلف.","[[Timestamp]] لكل قيمة: الأحدث يكسب.","[[Peer-to-peer]]: كل الأجهزة زي بعض."])+PC(C_CQ)+TB(["Strengths","Limits"],[["Linear scalability","No joins"],["No single point of failure","Eventual consistency"],["Very high write speed","Model the table around the query"]])+P("الاستخدام: [[IoT sensors, time series, logs]]."),
"جروب مراقبين من غير رئيس: أي واحد فيهم تديله القراءة ويسجلها، ولو واحد غاب الباقي مكملين.",
"[[CQL]] شكلها [[SQL]] بس مفيهاش [[JOIN]]. ماتفكرش فيها كـ [[MySQL]].",
"الـ [[HDFS]] عنده [[NameNode]] واحد. [[Cassandra]] عكسه: مفيش [[master]].",
"ليه مفيش single point of failure في Cassandra؟",["كل الـ nodes متساوية","فيها NameNode احتياطي","الداتا في الـ RAM","بتستخدم ACID"],
"[[peer-to-peer]]، فأي [[node]] يقدر يستقبل الطلب."],
["Column-family: Cassandra",
"Huge write volume, with no master and no single weak point.",
UL(["<strong>Row key</strong>: decides which node.","<strong>Dynamic columns</strong>: each row's columns can differ.","<strong>Timestamp</strong> on every value: the newest wins.","<strong>Peer-to-peer</strong>: all nodes are equal."])+PC(C_CQ)+TB(["Strengths","Limits"],[["Linear scalability","No joins"],["No single point of failure","Eventual consistency"],["Very high write speed","Model the table around the query"]])+P("Uses: IoT sensors, time series, logs."),
"A team of observers with no boss: hand a reading to any of them, and if one is absent the rest carry on.",
"CQL looks like SQL but has no JOIN. Do not think of it as MySQL.",
"HDFS has one NameNode. Cassandra is the opposite: no master.",
"Why has Cassandra no single point of failure?",["All nodes are equal","It has a spare NameNode","Data is in RAM","It uses ACID"],
"It is peer-to-peer, so any node can take the request."],0);

PT(["الـ Graph: Neo4j",
"العلاقة نفسها متخزنة، مش بتتحسب بـ [[join]].",
TB(["Part","Is","City example"],[["Node","A thing","Intersection, person, vehicle"],["Relationship","A named, directed link","CONNECTED_TO, OWNS"],["Property","A detail on either","name, distance"]])+PC(C_CY)+P("المعنى: هات كل تقاطع متوصل مباشرة بالتحرير.")+TB(["Good for","Not ideal for"],[["Fraud detection","Simple tabular data"],["Recommendations","Massive simple writes"],["Social networks","Tight memory budgets"],["Route finding",""]])+P("[[Neo4j]] بيدعم [[ACID]]، فالـ [[consistency]] عنده قوية."),
"خريطة المترو: بتمشي من محطة لجارتها. مش بتدور في جدول كل المحطات كل مرة.",
"مش كل داتا فيها علاقات تحتاج [[graph]]. لو العلاقة خطوة واحدة، [[JOIN]] عادي يكفي.",
"[[GraphX]] في [[Spark]] بيحلل [[graph]]، و [[Neo4j]] بيخزنه ويرد على أسئلته.",
"ليه Neo4j أسرع في \"6 خطوات بعيد عني\"؟",["بيخزن كله في RAM","بيمشي على الروابط المتخزنة بدل joins","بيقسم الداتا بالـ hash","مابيستخدمش properties"],
"كل خطوة في [[SQL]] [[join]] جديد على الجدول كله. هنا بتمشي للجيران بس."],
["Graph: Neo4j",
"The relationship itself is stored, not computed with a join.",
TB(["Part","Is","City example"],[["Node","A thing","Intersection, person, vehicle"],["Relationship","A named, directed link","CONNECTED_TO, OWNS"],["Property","A detail on either","name, distance"]])+PC(C_CY)+P("Meaning: give me every intersection directly connected to Tahrir.")+TB(["Good for","Not ideal for"],[["Fraud detection","Simple tabular data"],["Recommendations","Massive simple writes"],["Social networks","Tight memory budgets"],["Route finding",""]])+P("Neo4j supports ACID, so its consistency is strong."),
"A metro map: you move from a station to its neighbour. You do not search a table of all stations each time.",
"Not all data with relationships needs a graph. If the relationship is one step, an ordinary JOIN will do.",
"Spark's GraphX analyses a graph; Neo4j stores one and answers questions about it.",
"Why is Neo4j faster at \"six steps away from me\"?",["It keeps everything in RAM","It follows stored links instead of joins","It splits data by hash","It has no properties"],
"In SQL each step is another join over the whole table. Here you only walk to neighbours."],1);

PT(["الـ Scaling: فوق ولا بالعرض",
"[[Scale out, not up]].",
T_VH+P("مثال السلايد للرأسي: [[4 cores / 16 GB / 1 TB]] → [[16 / 128 GB / 10 TB]] → [[64 / 1 TB / 100 TB]]. وبعد كده؟ مفيش.")+P("الأفقي محتاج حاجتين: [[partitioning]] (تقسيم) و [[replication]] (نسخ). ومع بعض بيدوا [[scalability + fault tolerance]]."),
"مطعم زحمة: تكبر المحل لحد حدود الأرض، ولا تفتح فروع؟",
"[[Horizontal]] مش مجاني: محتاج توزيع، تنسيق، والـ [[CAP]] بيظهر.",
"نفس قصة سيرفر واحد مقابل [[cluster]] في [[HDFS]].",
"أهم عيب في الرأسي حتى لو معاك فلوس؟",["بيحتاج sharding","الداتا بتبقى eventual","الجهاز الواحد لو وقع كله وقف","مابيدعمش SQL"],
"[[single point of failure]]، وليه سقف."],
["Scaling: up or out",
"Scale out, not up.",
T_VH+P("The slide's vertical example: 4 cores / 16 GB / 1 TB → 16 / 128 GB / 10 TB → 64 / 1 TB / 100 TB. And then? Nothing bigger.")+P("Horizontal scaling needs two things: partitioning (splitting) and replication (copying). Together they give scalability and fault tolerance."),
"A crowded restaurant: enlarge it to the edge of the plot, or open branches?",
"Horizontal is not free: it needs distribution and coordination, and CAP appears.",
"The same story as one server versus a cluster in HDFS.",
"The main flaw of vertical scaling even when money is no problem?",["It needs sharding","Data becomes eventual","If the one machine fails, everything stops","It has no SQL"],
"A single point of failure, and there is a ceiling."],2);

PT(["الـ Replication",
"نفس الداتا على كذا [[node]]: عشان مايقفش وعشان القراءة أسرع.",
T_RS+P("الفوايد: [[high availability, fault tolerance, read performance, disaster recovery]].")+P("[[RF = 3]]: [[1 primary + 2 replicas]]. (رسمة تانية في السلايدات فيها [[primary]] وتلات نسخ، يعني [[RF = 4]]. العد يشمل الأصل.)")+H3("لما جهاز يقع")+OL(["شغال طبيعي.","جهاز وقع.","الـ [[heartbeat]] وقف، اتكشف.","نسخة جديدة تتعمل على جهاز سليم ([[re-replication]]).","رجعنا للعدد الأصلي."])+H3("Quorum (إضافي)")+P("لو "+IC("R + W > N")+" القراءة هتشوف آخر كتابة. مثال: [[N = 3, W = 2, R = 2]]: "+IC("2 + 2 > 3")+"."),
"ورقة المذاكرة عندك وعند اتنين صحابك. واحد ضيعها، الباقي معاه.",
"[[Replication]] مش [[backup]]. لو مسحت سجل، هيتمسح من كل النسخ.",
"بالظبط زي [[HDFS replication]]، بنفس الـ [[heartbeat]].",
"كاتب واحد وقراء كتير جداً. الأنسب؟",["Sharding بالـ hash","سيرفر واحد أكبر","Master-Master","Leader-Follower بـ followers أكتر"],
"القراءات تتوزع على الـ [[followers]]، والكتابة مكان واحد فمفيش تعارض."],
["Replication",
"The same data on several nodes: so it never stops, and reads are faster.",
T_RS+P("Benefits: high availability, fault tolerance, read performance, disaster recovery.")+P("RF = 3 means 1 primary + 2 replicas. (Another picture in the slides shows a primary with three replicas, which is RF = 4. The count includes the original.)")+H3("When a node fails")+OL(["Normal operation.","A node fails.","Its heartbeat stops, so it is detected.","A new copy is made on a healthy node (re-replication).","The original count is restored."])+H3("Quorum (extra)")+P("If R + W > N, a read sees the latest write. Example: N = 3, W = 2, R = 2, and 2 + 2 > 3."),
"Your revision sheet is with you and two friends. One loses it; the others still have it.",
"Replication is not a backup. Delete a record and it is deleted from every copy.",
"Exactly like HDFS replication, with the same heartbeat.",
"One writer and a very large number of readers. Best fit?",["Hash sharding","One bigger server","Master-Master","Leader-Follower with more followers"],
"Reads spread over the followers, and writes go to one place, so there are no conflicts."],3);

PT(["الـ Sharding",
"كل [[node]] شايل حتة مختلفة من الداتا.",
P("التعريف: [[horizontally partitioning data across multiple nodes, where each node (shard) stores a subset of the data]].")+P(IC("1,000,000,000 / 4 = 250,000,000")+" سجل لكل [[shard]].")+T_SS+T_RVS+P("تاخد بالك: اختيار الـ [[shard key]] أهم قرار، إعادة التوزيع صعبة، الاستعلام اللي بيعدي على كذا [[shard]] أبطأ، والتوزيع ممكن يبقى مش متساوي.")+H3("Replication ولا Sharding؟")+DR("rs"),
"موسوعة 20 جزء، كل صاحب معاه 5. لو كل واحد معاه نسخة كاملة، دي [[replication]].",
"في الإنتاج بتستخدم الاتنين مع بعض: كل [[shard]] ليه نسخه.",
"نفس "+IC("hash(key) % R")+" بتاع الـ [[partitioner]]، بنفس مشكلة الـ [[skew]].",
"shard key = البلد، و 90% من المستخدمين من مصر. المشكلة؟",["مفيش replication","hot spot على shard واحد","الـ schema ثابت","الـ joins كتير"],
"[[shard]] واحد شايل كله والباقي فاضي. [[hash(userId)]] أحسن."],
["Sharding",
"Each node holds a different piece of the data.",
P("Definition: <strong>horizontally partitioning data across multiple nodes, where each node (shard) stores a subset of the data</strong>.")+P("1,000,000,000 / 4 = 250,000,000 records per shard.")+T_SS+T_RVS+P("Watch for: the shard key is the key decision, rebalancing is hard, cross-shard queries are slower, and the spread may be uneven.")+H3("Replication or sharding?")+DR("rs"),
"A 20-volume encyclopedia with 5 volumes per friend. If each friend had a full set, that would be replication.",
"In production you use both: each shard has its own replicas.",
"The same "+IC("hash(key) % R")+" as the partitioner, with the same skew problem.",
"The shard key is the country, and 90% of users are in Egypt. The problem?",["No replication","A hot spot on one shard","A fixed schema","Too many joins"],
"One shard carries it all and the rest are empty. hash(userId) is better."],1);

PT(["الـ Strong والـ Eventual، و ACID مقابل BASE",
"[[Strong]]: كله شايف نفس القيمة فوراً. [[Eventual]]: هيتفقوا كمان شوية.",
T_SE+P("مثال السلايد: موقف فيه [[50]] مكان، عربية دخلت فبقى [[49]]. مع [[eventual]] ممكن تطبيقك يعرض [[50]] ثانية أو اتنين، وبعدين يتظبط.")+T_AB+P("السلايد: [[BASE trades strict consistency for availability, scalability, and performance.]]")+H3("Strong ولا Eventual؟")+DR("se"),
"عدد اللايكات على بوست مختلف بينك وبين صاحبك: عادي. رصيد حسابك مختلف: كارثة.",
"[[Eventual]] مش معناه ممكن مايتفقوش. لو الكتابة وقفت، كل النسخ هتوصل لنفس القيمة.",
"[[CP]] يميل لـ [[strong]]، و [[AP]] يميل لـ [[eventual]].",
"\"Soft state\" في BASE معناها:",["الداتا مش مهمة","الداتا في الـ RAM","القيمة ممكن تتغير من غير كتابة جديدة وهي النسخ بتتزامن","الـ schema مرن"],
"النظام لسه بيوصل للاتفاق، فالحالة مش ثابتة."],
["Strong and eventual consistency, ACID and BASE",
"Strong: everyone sees the same value at once. Eventual: they will agree shortly.",
T_SE+P("The slide's example: a car park has 50 free spots, a car enters, now 49. With eventual consistency your app may show 50 for a second or two, then correct itself.")+T_AB+P("The slide: \"BASE trades strict consistency for availability, scalability, and performance.\"")+H3("Strong or eventual?")+DR("se"),
"You and a friend see different like counts on a post: fine. Different balances on your account: a disaster.",
"Eventual does not mean they may never agree. If writes stop, all copies reach the same value.",
"CP leans to strong, and AP leans to eventual.",
"\"Soft state\" in BASE means:",["The data does not matter","The data is in RAM","A value may change without a new write while copies synchronise","The schema is flexible"],
"The system is still reaching agreement, so its state is not fixed."],2);

PT(["تختار أنهي قاعدة بيانات؟",
"اسأل: شكل الداتا؟ السرعة؟ العلاقات؟ مستوى الـ [[consistency]]؟",
T_CH+T_TR+P("المدينة الواحدة بتستخدم أكتر من واحدة مع بعض. ومعاهم [[Spark]]: يقرا منهم، يحلل، ويرجع يكتب.")+FG(FL_NS,"NoSQL + Spark")+H3("اختار")+DR("db"),
"صندوق عدة: مش هتدق مسمار بمفك عشان هو المفضل عندك.",
"أول سؤال مش \"إيه الأسرع؟\". أول سؤال \"إيه الأسئلة اللي هسألها للداتا؟\".",
"كل صف هنا هو جزء من [[4]] لـ [[7]].",
"مليون قراءة حساس في الدقيقة، والاستعلام دايماً \"حساس X آخر ساعة\". الأنسب؟",["Cassandra","Neo4j","Redis","RDBMS واحد"],
"كتابة ضخمة و [[time series]] بـ [[key]] واضح. [[Redis]] سريع بس الـ [[RAM]] مش هتكفي."],
["Which database do you choose?",
"Ask: what shape is the data? How fast? How connected? How consistent?",
T_CH+T_TR+P("One city uses several at once. Spark joins them: it reads from them, analyses, and writes back.")+FG(FL_NS,"NoSQL + Spark")+H3("Choose")+DR("db"),
"A toolbox: you would not hammer a nail with a screwdriver because it is your favourite.",
"The first question is not \"which is fastest?\" It is \"what will I ask the data?\"",
"Each row here is one of parts 4 to 7.",
"A million sensor readings a minute, always queried as \"sensor X, last hour\". Best fit?",["Cassandra","Neo4j","Redis","One RDBMS"],
"Huge writes and time series with a clear key. Redis is fast but RAM would not be enough."],0);

PT(["مسألة السعة والتكلفة",
"[[daily × 365 × replication]].",
TB(["Source","TB / day"],[["Traffic video","20"],["The other three sources","5 + 3 + 2"],["Total","<strong>30</strong>"]])+P("(رقم الفيديو مش مقري في السلايد. حسبناه من المجموع: "+IC("30 − 5 − 3 − 2 = 20")+".)")+PC("one year  = 30 × 365      = 10,950 TB = 10.95 PB\nwith RF 3 = 10.95 × 3     = 32.85 PB")+H3("التكلفة")+TB(["Item","Count × price","Total"],[["Storage nodes","400 × $4,000","$1.6M"],["Compute nodes","400 × $5,000","$2.0M"],["Network","20 × $10,000","$0.2M"],["Racks","40 × $5,000","$0.2M"],["Total","","<strong>$4.0M</strong>"]])+P("كفاية؟ "+IC("400 × 100 TB = 40 PB > 32.85 PB")+". آه.")+P("ملحوظة: رسم النمو في السلايد ([[32.85, 65.7, 98.6, 150 PB]]) مكتوب عليه [[2× per year]]. أول خطوة بس هي الضعف. لو مضاعفة فعلاً: [[32.85, 65.7, 131.4, 262.8]].")+H3("تمرين محلول (من عندنا)")+P("[[12 TB/day]]، سنتين، [[RF = 2]]:")+PC("12 × 730 = 8,760 TB = 8.76 PB\n8.76 × 2 = 17.52 PB"),
"بتخزن 30 كيلو رز في اليوم وعايز تلات مخازن بنفس الكمية. احسب للسنة واضرب في 3.",
"أشهر غلطة: تنسى الـ [[replication]]. التانية: تخلط اليوم بالسنة.",
"نفس حساب السعة في [[HDFS]].",
"30 TB يومياً لسنة بس RF = 2. كام PB؟",["10.95","32.85","60","21.9"],
IC("10.95 × 2 = 21.9")+"."],
["The capacity and cost problem",
"daily × 365 × replication.",
TB(["Source","TB / day"],[["Traffic video","20"],["The other three sources","5 + 3 + 2"],["Total","<strong>30</strong>"]])+P("(The video figure is unreadable on the slide. We got it from the total: 30 − 5 − 3 − 2 = 20.)")+PC("one year  = 30 × 365      = 10,950 TB = 10.95 PB\nwith RF 3 = 10.95 × 3     = 32.85 PB")+H3("Cost")+TB(["Item","Count × price","Total"],[["Storage nodes","400 × $4,000","$1.6M"],["Compute nodes","400 × $5,000","$2.0M"],["Network","20 × $10,000","$0.2M"],["Racks","40 × $5,000","$0.2M"],["Total","","<strong>$4.0M</strong>"]])+P("Is it enough? 400 × 100 TB = 40 PB > 32.85 PB. Yes.")+P("Note: the slide's growth chart (32.85, 65.7, 98.6, 150 PB) is labelled \"2× per year\". Only the first step doubles. True doubling would be 32.85, 65.7, 131.4, 262.8.")+H3("Solved exercise (ours)")+P("12 TB a day, two years, RF = 2:")+PC("12 × 730 = 8,760 TB = 8.76 PB\n8.76 × 2 = 17.52 PB"),
"You store 30 kilos of rice a day and want three warehouses with the same stock. Work out the year, then multiply by 3.",
"The commonest slip is forgetting replication. The second is mixing days and years.",
"The same capacity sum as in HDFS.",
"30 TB a day for a year but RF = 2. How many PB?",["10.95","32.85","60","21.9"],
"10.95 × 2 = 21.9."],3);

PT(["المنظومة الكاملة ودراسة الحالة",
"[[Ingestion → Storage (NoSQL) → Processing (Spark) → AI → Decision]].",
FG(F_CITY,"الطبقات الخمسة")+P("الموزع بيشتغل مع بعض: تقسيم على [[shards]]، نسخ على [[replicas]]، و [[Spark]] يحلل فوقهم.")+H3("نتايج المدينة")+TB(["Measure","Result"],[["Travel time","−30%"],["Parking search time","−40%"],["Emissions","−25%"],["Response efficiency","+50%"]])+H3("مصطلحات السلايد الأخيرة")+TB(["Term","Meaning"],[["Throughput","Operations per second"],["Latency","Time for one operation"],["Indexing","A structure that speeds up search"],["Write concern","How many replicas must confirm a write"],["Data locality","Compute close to the data"]])+H3("تمرين محلول (من عندنا): صمم لتطبيق توصيل")+UL(["موقع الطيار الحي: [[Redis]].","المنيو والطلبات: [[MongoDB]].","سجل كل المواقع: [[Cassandra]].","الفلوس: [[RDBMS]] بـ [[ACID]].","الشبكة قطعت؟ الدفع [[CP]]، والموقع [[AP]]."]),
"مستشفى: طوارئ، معمل، أرشيف، وحسابات. كل قسم أدواته، والمريض واحد.",
"[[Throughput]] عالي مش معناه [[latency]] قليل. أتوبيس بينقل كتير وبيوصل متأخر.",
"كل المحاضرات من [[04]] لـ [[07]] بتقابل بعضها في الرسمة دي.",
"write concern = majority على 3 نسخ. الكتابة تنجح بعد تأكيد كام؟",["1","2","3","0"],
"الأغلبية من [[3]] هي [[2]]. أبطأ من [[1]] وأأمن."],
["The whole platform and the case study",
"Ingestion → storage (NoSQL) → processing (Spark) → AI → decision.",
FG(F_CITY,"The five layers")+P("The parts work together: split over shards, copied to replicas, with Spark analysing on top.")+H3("The city's results")+TB(["Measure","Result"],[["Travel time","−30%"],["Parking search time","−40%"],["Emissions","−25%"],["Response efficiency","+50%"]])+H3("Terms on the last slide")+TB(["Term","Meaning"],[["Throughput","Operations per second"],["Latency","Time for one operation"],["Indexing","A structure that speeds up search"],["Write concern","How many replicas must confirm a write"],["Data locality","Compute close to the data"]])+H3("Solved exercise (ours): design for a delivery app")+UL(["Rider's live position: Redis.","Menus and orders: MongoDB.","History of all positions: Cassandra.","Money: an RDBMS with ACID.","Network split? Payments are CP, positions are AP."]),
"A hospital: emergency, lab, archive and billing. Each has its tools, and the patient is one.",
"High throughput does not mean low latency. A bus moves many people and arrives late.",
"Lectures 04 to 07 all meet in this picture.",
"write concern = majority over 3 replicas. How many confirmations before a write succeeds?",["1","2","3","0"],
"A majority of 3 is 2. Slower than 1, and safer."],1);

const LECTURE=EX({key:"big-data/08",title:"Big Data - Lecture 08",course:CRS,number:8,
meta:META("Lecture 08","NoSQL Databases","Lec_08_Intro_to_BD (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
type:DQ([{v:"D",label:"Document"},{v:"K",label:"Key-Value"},{v:"C",label:"Column"},{v:"G",label:"Graph"}],[
["Camera metadata","Camera metadata","D","حقول بتختلف.","Fields vary."],
["قراءات IoT بالوقت","IoT readings over time","C","[[time series]].","Time series."],
["موقع GPS الحي","Live GPS position","K","آخر قيمة بسرعة.","The latest value, fast."],
["منشورات سوشيال","Social media posts","D","نص وصور وتاجات.","Text, images, tags."],
["أماكن الركن الفاضية","Free parking spots","K","عداد لحظي.","An instant counter."],
["شبكة الطرق","The road network","G","تقاطعات وروابط.","Junctions and links."]]),
cap:DQ([{v:"CA",label:"CA"},{v:"CP",label:"CP"},{v:"AP",label:"AP"}],[
["Cassandra","Cassandra","AP","[[eventual]] ومتاحة دايماً.","Eventual and always available."],
["HBase","HBase","CP","يرفض أحسن ما يغلط.","It refuses rather than answer wrongly."],
["PostgreSQL على جهاز واحد","PostgreSQL on one machine","CA","مفيش [[partition]] أصلاً.","There is no partition to speak of."],
["DynamoDB","DynamoDB","AP","حسب السلايد.","By the slide."],
["نظام طلبات بيرفض الشراء لو مش متأكد من المخزون","An order system that refuses a sale when stock is uncertain","CP","اختار الـ [[consistency]].","It chose consistency."]]),
rs:DQ([{v:"R",label:"Replication"},{v:"S",label:"Sharding"}],[
["نفس الداتا على 3 أجهزة","The same data on 3 machines","R","نسخ.","Copies."],
["المستخدمين A-M هنا و N-Z هناك","Users A to M here, N to Z there","S","[[range sharding]].","Range sharding."],
["الجهاز وقع ومحدش حس","A node died and nobody noticed","R","فيه نسخة تانية.","Another copy existed."],
["الداتا أكبر من أي جهاز","The data is larger than any machine","S","لازم تتقسم.","It must be split."],
["القراءات كتير على نفس الداتا","Many reads of the same data","R","توزع القراءة على النسخ.","Reads spread over copies."]]),
se:DQ([{v:"S",label:"Strong"},{v:"E",label:"Eventual"}],[
["تحويل بنكي","A bank transfer","S","غلطة = فلوس.","A mistake costs money."],
["عدد المشاهدات","A view counter","E","فرق ثانية عادي.","A second's lag is fine."],
["إشارات المرور","Traffic signals","S","سلامة ناس.","Lives depend on it."],
["منشورات سوشيال","Social posts","E","من السلايد.","From the slide."],
["صلاحيات الدخول","Access control","S","من السلايد.","From the slide."],
["قراءات حرارة IoT","IoT temperature readings","E","من السلايد.","From the slide."]]),
db:DQ(["MongoDB","Redis","Cassandra","Neo4j"].map(x=>({v:x,label:x})),[
["كشف شبكة احتيال بين حسابات","Finding a fraud ring among accounts","Neo4j","علاقات.","Relationships."],
["كتالوج منتجات بمواصفات مختلفة","A product catalogue with varying specs","MongoDB","[[flexible schema]].","A flexible schema."],
["جلسات المستخدمين","User sessions","Redis","سريع وبيتمسح لوحده.","Fast, and it expires by itself."],
["قراءات 100 ألف عداد كل دقيقة","Readings from 100,000 meters a minute","Cassandra","كتابة ضخمة.","Massive writes."],
["موقع الأتوبيس الحي","A bus's live position","Redis","السلايد: [[public transport]].","The slide: public transport."]])},
final:FQ([
["p1","التوسع في RDBMS التقليدي غالباً:","A traditional RDBMS usually scales:",["horizontally","vertically","بالـ sharding التلقائي|By automatic sharding","مابيتوسعش|Not at all"],1,"[[scale up]].","Scale up."],
["p2","أنهي زوج غلط؟","Which pair is wrong?",["Redis: Key-Value","Neo4j: Graph","MongoDB: Document","Cassandra: Graph"],3,"[[Cassandra]] [[column-family]].","Cassandra is column-family."],
["p3","P في CAP:","The P in CAP:",["Partition tolerance","Performance","Persistence","Parallelism"],0,"انقطاع الشبكة.","A broken network."],
["p3","CP ساعة انقطاع الشبكة:","CP when the network splits:",["يرد بداتا قديمة|Answers with old data","يمسح الداتا|Deletes data","ممكن يرفض الطلب|May refuse the request","يتحول لـ SQL|Turns into SQL"],2,"ضحى بالـ [[availability]].","It gave up availability."],
["p4","بديل الـ JOIN في MongoDB:","MongoDB's alternative to JOIN:",["Config server","mongos","Bitmap","Embedded document"],3,"الداتا المرتبطة جوه نفس الـ [[document]].","Related data sits inside the document."],
["p5","الأمر اللي بيزود عنصر لـ Sorted Set:","The command that adds to a Sorted Set:",["SADD","ZADD","HSET","LPUSH"],1,"[[Z]] للـ [[sorted]].","Z is for sorted."],
["p6","معمارية Cassandra:","Cassandra's architecture:",["Peer-to-peer","Leader-follower","Master-worker","Client-only"],0,"مفيش [[master]].","No master."],
["p7","Cypher لغة:","Cypher is the language of:",["Redis","Cassandra","Neo4j","MongoDB"],2,"و [[CQL]] لـ [[Cassandra]].","CQL belongs to Cassandra."],
["p9","RF = 3 يعني:","RF = 3 means:",["3 نسخ غير الأصل|3 copies besides the original","3 نسخ بالأصل|3 copies in total","3 shards","3 كتابات في الثانية|3 writes a second"],1,"[[1 primary + 2 replicas]].","1 primary + 2 replicas."],
["p10","userId = 10، 4 shards، hash = userId % 4:","userId = 10, 4 shards, userId % 4:",["shard 0","shard 1","shard 3","shard 2"],3,IC("10 % 4 = 2")+".","10 % 4 = 2."],
["p11","S في BASE:","The S in BASE:",["Soft state","Strong state","Sharded","Secure"],0,"ممكن يتغير وقت التزامن.","It may change while synchronising."],
["p12","عيب Redis الأساسي في جدول السلايد:","Redis's main trade-off in the slide's table:",["Complex data model","Performance at scale","Data persistence","Higher memory usage"],2,"الـ [[memory usage]] مكتوبة لـ [[MongoDB]].","Memory usage is listed for MongoDB."],
["p13","20 TB/day لسنة، RF = 3. كام PB؟","20 TB a day for a year, RF = 3: how many PB?",["7.3","21.9","60","14.6"],1,IC("20 × 365 × 3 = 21,900 TB")+".","20 × 365 × 3 = 21,900 TB."],
["p14","زمن عملية واحدة اسمه:","The time for one operation is:",["Throughput","Replication","Indexing","Latency"],3,"والـ [[throughput]] عدد العمليات.","Throughput is how many."]]),
keyPoints:{ar:["أربع أنواع: [[Document (MongoDB), Key-Value (Redis), Column (Cassandra), Graph (Neo4j)]].","[[CAP]]: اتنين بس. [[CP]] يرفض، [[AP]] يرد بقديم.","[[Scale out, not up]].","[[Replication]] نفس الداتا · [[Sharding]] داتا مختلفة.","[[Hash sharding]] بيمنع [[hot spots]].","[[ACID]] للفلوس · [[BASE]] للحجم.","[[Cassandra]]: [[peer-to-peer]] ومن غير [[joins]].","السعة: [[daily × 365 × RF]]."],
en:["Four types: Document (MongoDB), Key-Value (Redis), Column (Cassandra), Graph (Neo4j).","CAP: two only. CP refuses, AP answers with old data.","Scale out, not up.","Replication = same data · sharding = different data.","Hash sharding avoids hot spots.","ACID for money · BASE for scale.","Cassandra: peer-to-peer, no joins.","Capacity: daily × 365 × RF."]},
glossary:[["NoSQL","عيلة قواعد موزعة بـ schema مرن","A family of distributed, flexible-schema databases"],["Document","سجل JSON كامل","A full JSON record"],["Collection","مجموعة documents","A group of documents"],["mongos","بيوجه الاستعلام للـ shard","Routes queries to shards"],["Replica set","نسخ من نفس الداتا في MongoDB","Copies of the same data in MongoDB"],["CQL","لغة Cassandra","Cassandra's query language"],["Cypher","لغة Neo4j","Neo4j's query language"],["CAP","اتنين من تلاتة وقت الانقطاع","Two of three during a partition"],["Sharding","تقسيم الداتا على nodes","Splitting data across nodes"],["Shard key","الحقل اللي بيحدد الـ shard","The field that picks the shard"],["Hot spot","shard عليه ضغط أكتر","An overloaded shard"],["Quorum","أغلبية لازم توافق","A majority that must agree"],["Eventual consistency","النسخ هتتفق بعد شوية","Copies agree after a while"],["ACID","ضمانات المعاملات الصارمة","Strict transaction guarantees"],["BASE","متاح، متغير، ويتفق في الآخر","Available, soft, eventually consistent"],["Write concern","كام نسخة تأكد الكتابة","How many replicas confirm a write"]],
tables:[{title:{ar:"الأنواع في سطر",en:"The types in one line"},head:{ar:["النوع","المثال","اللغة","CAP"],en:["Type","Example","Language","CAP"]},en:[0,1,2,3],rows:[["Document","MongoDB","MongoDB QL","CP / AP"],["Key-Value","DynamoDB","GET / PUT","AP"],["Column","Cassandra","CQL","AP"],["Column","HBase","Java API","CP"],["Graph","Neo4j","Cypher","—"]]}]
});
