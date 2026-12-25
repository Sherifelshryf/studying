/* Big Data (INF3101) · Lecture 05 · HDFS. Source: Lec_05_Intro_to_BD_Vr03.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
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
const T_ROLE=TB(["Component","Primary role"],[["NameNode","Manages metadata, maintains the namespace, coordinates the cluster"],["DataNode","Stores data blocks, sends heartbeats, reports block information"],["Secondary NameNode","Creates metadata checkpoints, helps with recovery (<strong>not a hot standby</strong>)"],["HDFS Client","Requests metadata, then reads / writes data directly to DataNodes"]]);
const F_ARCH=FL([["HDFS Client|1 where? 2 read / write","*NameNode|metadata only"],["DataNode 1|blocks~","DataNode 2|blocks~","DataNode 3|blocks"]],"Client asks the NameNode, then uses the DataNodes",160);
const T_META=TB(["","Metadata (NameNode)","Actual data (DataNodes)"],[["Type","File information","File content"],["Examples","Names, permissions, block locations","Video, sensor data, logs"],["Storage","RAM (with disk backup)","Local disks"],["Size","Small (GBs)","Very large (TBs to PBs)"],["Persistence","fsimage + edit logs","Blocks with replication"]]);
const F_START=FL([["1 Load fsimage","2 Apply edit logs","3 Rebuild|namespace in RAM","*4 Active state|serve clients"]],"NameNode startup");
const T_BS=TB(["Aspect","Smaller blocks (64 MB)","Larger blocks (256 MB)"],[["Metadata overhead","Higher","Lower"],["Parallelism","Higher","Lower"],["Recovery","Faster","Slower"],["Storage efficiency","Lower","Higher"],["Best for","Many small files","Large sequential files"]]);
const F_LIFE=FL([["File creation","Allocation","Storage","Replication","Monitoring","Deletion"]],"Block lifecycle",112);
const T_ST=TB(["State","Meaning"],[["Under Construction","Being written to by a client"],["Complete","Successfully written and replicated"],["Replica","A copy of a block on another DataNode"],["Corrupt","Failed checksum verification"],["Deleted","Marked for deletion and removed"],["Missing","Expected replica not found"]]);
const T_RF=TB(["Factor","Fault tolerance","Storage","Typical use"],[["1","None","1×","Temporary data, intermediate results"],["2","One node failure","2×","Non-critical data, research"],["3 (default)","Rack failures","3×","Most production workloads"],["4+","Higher resilience","4× or more","Critical data, high availability"]]);
const T_PL=TB(["Scenario","Replica 1","Replica 2","Replica 3"],[["Client on a node in Rack 1","Local node (Rack 1)","Different rack (Rack 2)","Same rack as replica 2 (Rack 2)"],["Client outside the cluster","Any rack (Rack 2)","Different rack (Rack 1)","Same rack as replica 2 (Rack 1)"],["Single-rack cluster (dev / test)","Node 1","Node 2","Node 3"]]);
const F_WR=FL([["Client","NameNode|allocates blocks"],["*DataNode 1|replica 1","*DataNode 2|replica 2","*DataNode 3|replica 3"],["Acknowledgement|back to the client"]],"Write pipeline");
const F_RD=FL([["Client","NameNode|block locations"],["*Read from the nearest|DataNodes, in parallel"],["Assemble the file"]],"Read flow",170);
const T_RW=TB(["","Read","Write"],[["Client","Reads directly from DataNodes","Sends data through a pipeline"],["NameNode's role","Provides block locations","Decides block placement"],["Data flow","DataNodes → client","Client → DataNodes"],["Parallelism","Several blocks in parallel","Pipelined"],["Common use","Analytics, processing","Ingestion, logging"]]);
const T_FL=TB(["Failure","Detected by","Recovery"],[["DataNode failure","Missing heartbeats","Automatic re-replication"],["Disk failure","I/O errors, checksum mismatch","Read another replica, create a new one"],["Rack failure","Several nodes in one rack unavailable","Re-replicate to other racks"],["Power outage","Nodes stop sending heartbeats","Automatic recovery when nodes return"]]);
const T_RS=TB(["Recovery state","Description","Action"],[["Under-replicated","Fewer replicas than required","Schedule a new replica"],["Corrupt","Checksum mismatch","Delete and recreate"],["Missing","No valid replica on that node","Restore from another replica"],["Recovering","New replica being created","Monitor progress"],["Healthy","Replication factor met","No action"]]);
const T_CFG=TB(["Parameter","Default","Recommended","Purpose"],[["dfs.blocksize","128 MB","256 MB to 1 GB","Block size"],["dfs.replication","3","2 to 3","Number of replicas"],["dfs.namenode.handler.count","10","50 to 100","Concurrent client requests"],["dfs.datanode.max.transfer.threads","4096","8192","Parallel transfers"],["dfs.client.read.shortcircuit","false","true","Read local blocks without the network"],["io.file.buffer.size","4096","65536","I/O buffer"]]);
const T_TP=TB(["Block size","Read MB/s","Write MB/s"],[["64 MB","320","180"],["128 MB","520","310"],["256 MB","720","480"],["512 MB","850","620"],["1 GB","900","680"]]);
const T_USE=TB(["Use case","HDFS?","Why"],[["Large files (video, logs)","Excellent","High throughput"],["Batch analytics","Excellent","Built for large sequential reads"],["Long-term archiving","Excellent","Reliable, though replication costs space"],["Real-time applications","Not suitable","High latency: use NoSQL or streaming"],["Many small files","Not suitable","Metadata overhead"],["Random read / write","Limited","Use HBase or another system"]]);
const T_TR=TB(["Feature","Traditional (NTFS, ext4)","HDFS"],[["Architecture","Single machine","Distributed cluster"],["Scalability","Vertical, limited","Horizontal, petabytes"],["Data size","GBs to TBs","TBs to exabytes"],["Fault tolerance","Limited, manual backup","Built-in replication"],["Access","Low latency, random","High throughput, sequential"],["Cost","Expensive high-end storage","Commodity hardware"],["Metadata","Stored with file data","In the NameNode, separate"]]);
const T_ALT=TB(["","HDFS","Object storage (S3)","NoSQL (HBase)"],[["Scalability","High","Very high","High"],["Latency","Higher","Medium","Low"],["Files","Large","Large","Small / medium"],["Access","Write once, read many","Read / write","Random read / write"],["Best use","Big data analytics","Cloud storage","Real-time, random access"]]);
PT(["التحدي: نخزن داتا مدينة كاملة إزاي؟ وإيه هو الـ HDFS",
"[[HDFS]] هو [[Hadoop Distributed File System]]: ملفات ضخمة متقسمة ومتكررة على أجهزة عادية كتير.",
P("سؤال المحاضرة: إزاي نخزن داتا ضخمة بشكل [[reliable, cost-effective, at petabyte scale]] رغم إن الأجهزة بتعطل؟ من غير حل هيحصل [[data loss, limited growth, service disruption, higher costs, loss of public trust]].")+P("التعريف الرسمي: [[a distributed, scalable, and fault-tolerant file system designed to store very large files across clusters of commodity hardware]].")+TB(["HDFS is","HDFS is not"],[["A distributed file system","A traditional file system like NTFS"],["For big data workloads","For low-latency access"],["For large, sequential files","Ideal for many small files"],["Fault tolerant through replication","A replacement for relational databases"],["Built for horizontal scalability","A real-time data processing system"],["Open source (Apache Hadoop)","Limited to the Hadoop ecosystem"]])+P("مكانه في الـ [[ecosystem]]: طبقة التخزين. فوقه [[MapReduce / Spark]] للمعالجة، وفوقهم [[Hive / Pig]]، و [[YARN]] بيدير الموارد."),
"مكتبة فيها مليون كتاب مش هتكفيها شقة واحدة. توزعها على عشر شقق، وتعمل من كل كتاب نسخ، وتحط فهرس واحد يقولك كل كتاب فين.",
"الـ [[HDFS]] بيخزن بس، مش بيعالج. المعالجة شغل [[MapReduce / Spark]].",
"في [[Lecture 04]] كان [[HDFS]] سطر واحد في الـ [[ecosystem]]. المحاضرة دي كلها عليه.",
"تطبيق محتاج يقرأ ويعدل سجلات صغيرة في أجزاء من الثانية. الـ HDFS مناسب؟",["آه، لأنه موزع","آه لو زودنا الـ replication","لأ، هو معمول لـ high throughput مش low latency","لأ، لأنه مش open source"],
"الـ [[HDFS]] بيضحي بالـ [[latency]] مقابل الـ [[throughput]]. زيادة النسخ مش بتغير ده."],
["The challenge: storing a whole city's data, and what HDFS is",
"HDFS is the Hadoop Distributed File System: huge files split up and copied across many ordinary machines.",
P("The lecture's question: how can we store massive data reliably, cost-effectively and at petabyte scale even though hardware fails? Without an answer you get data loss, limited growth, service disruption, higher costs and loss of public trust.")+P("Formal definition: <strong>a distributed, scalable, and fault-tolerant file system designed to store very large files across clusters of commodity hardware</strong>.")+TB(["HDFS is","HDFS is not"],[["A distributed file system","A traditional file system like NTFS"],["For big data workloads","For low-latency access"],["For large, sequential files","Ideal for many small files"],["Fault tolerant through replication","A replacement for relational databases"],["Built for horizontal scalability","A real-time data processing system"],["Open source (Apache Hadoop)","Limited to the Hadoop ecosystem"]])+P("Its place in the ecosystem is the storage layer. MapReduce and Spark sit above it for processing, Hive and Pig above them, and YARN manages resources."),
"A million books will not fit in one flat. You spread them over ten flats, make copies of each, and keep one index that says where every book is.",
"HDFS only stores. Processing is the job of MapReduce or Spark.",
"In Lecture 04 HDFS was one line in the ecosystem. This whole lecture is about it.",
"An app must read and edit tiny records in milliseconds. Is HDFS a good fit?",["Yes, because it is distributed","Yes, if we raise the replication","No, it is built for high throughput, not low latency","No, because it is not open source"],
"HDFS gives up latency to gain throughput. More copies do not change that."],2);

PT(["مبادئ التصميم الخمسة",
"احفظهم: [[Scalability, Fault Tolerance, High Throughput, Commodity Hardware, Data Locality]].",
TB(["Principle","In action"],[["Scalability","Scale out, not up: add nodes as data grows"],["Fault Tolerance","Expect failures, keep running: automatic replication"],["High Throughput","Optimized for large sequential files"],["Commodity Hardware","Standard, cost-effective servers"],["Data Locality","Move computation to the stored data, not data to computation"]])+P("السلايد اللي بعدها بتعرض قايمة شبهها: [[Scalability, Fault Tolerance, Cost-Effectiveness, High Throughput, Simplicity]]. نفس الفكرة: [[commodity hardware]] هو سبب الـ [[cost-effectiveness]]، والـ [[simplicity]] معناها معمارية بسيطة وإدارة أقل.")+P("السبب ورا كل ده: الداتا بتكبر كل يوم، وعطل الأجهزة في [[cluster]] كبير حاجة عادية مش استثناء."),
"محل عنده طلبات أكتر: يا يجيب عامل خارق واحد (scale up)، يا يجيب خمس عمال عاديين (scale out). لو واحد غاب، التاني يكمل.",
"[[Data locality]] معناها إن الكود بيروح للداتا. مش العكس.",
"نفس فكرة [[horizontal scaling]] اللي في [[Lecture 04]].",
"أنهي مبدأ بيقلل زحمة الشبكة مباشرة؟",["Data Locality","Commodity Hardware","Scalability","Simplicity"],
"لما المعالجة تتم على نفس الجهاز اللي فيه الـ [[block]]، الداتا مش بتتنقل. الباقي بيأثر على التكلفة والحجم."],
["The five design principles",
"Memorise them: scalability, fault tolerance, high throughput, commodity hardware, data locality.",
TB(["Principle","In action"],[["Scalability","Scale out, not up: add nodes as data grows"],["Fault Tolerance","Expect failures, keep running: automatic replication"],["High Throughput","Optimized for large sequential files"],["Commodity Hardware","Standard, cost-effective servers"],["Data Locality","Move computation to the stored data, not data to computation"]])+P("The next slide gives a similar list: scalability, fault tolerance, cost-effectiveness, high throughput, simplicity. Same idea: commodity hardware is what makes it cost-effective, and simplicity means a simple architecture with little to manage.")+P("The reason behind them: data grows every day, and in a large cluster a failing machine is normal, not an exception."),
"A shop gets more orders. It can hire one superhuman worker (scale up) or five ordinary ones (scale out). If one is absent, the others carry on.",
"Data locality means the code goes to the data, not the other way round.",
"This is the horizontal scaling idea from Lecture 04.",
"Which principle reduces network traffic directly?",["Data Locality","Commodity Hardware","Scalability","Simplicity"],
"When processing happens on the machine that holds the block, the data does not travel. The others affect cost and size."],0);

PT(["المعمارية: NameNode و DataNodes و Client",
"[[master-slave]]: الـ [[NameNode]] عنده الـ [[metadata]]، والـ [[DataNodes]] عندهم الداتا نفسها.",
FG(F_ARCH,"الـ [[client]] بيسأل الـ [[NameNode]] عن الأماكن، وبعدين يكلم الـ [[DataNodes]] مباشرة")+T_ROLE+H3("التفاعلات الخمسة")+OL(["الـ [[client]] يكلم الـ [[NameNode]].","الـ [[NameNode]] يرجع أماكن الـ [[blocks]].","الـ [[client]] يقرأ أو يكتب مع الـ [[DataNodes]] مباشرة.","الـ [[DataNodes]] تبعت [[heartbeats]].","الـ [[NameNode]] يدي أوامر: [[replication, deletion, rebalancing]]."])+H3("مين بيعمل إيه؟")+DR("who"),
"موظف الاستقبال في المستشفى عارف كل دكتور في أنهي أوضة. بيقولك المكان، بس هو مش اللي بيكشف عليك.",
"الداتا نفسها عمرها ما بتعدي على الـ [[NameNode]]. و الـ [[Secondary NameNode]] مش بديل بيشتغل لو الأساسي وقع: وظيفته [[checkpoints]].",
"في الميدترم [[Version B]] كان مطلوب تكمل الرسمة دي: [[NameNode, Secondary NameNode, DataNode, DataNode]].",
"الـ NameNode وقع والـ Secondary NameNode شغال. إيه اللي يحصل؟",["الـ Secondary ياخد مكانه فوراً","الـ DataNodes تنتخب NameNode جديد","الـ cluster مش متاح، والـ checkpoint بيساعد في الاسترجاع","الداتا كلها تتمسح"],
"السلايد كاتبة [[not a hot standby]]. الـ [[blocks]] سليمة على الـ [[DataNodes]] بس مفيش حد عارف خريطتها."],
["The architecture: NameNode, DataNodes and the client",
"Master-slave: the NameNode holds the metadata and the DataNodes hold the data itself.",
FG(F_ARCH,"The client asks the NameNode for locations, then talks to the DataNodes directly")+T_ROLE+H3("The five interactions")+OL(["The client contacts the NameNode.","The NameNode returns block locations.","The client reads or writes directly with the DataNodes.","DataNodes send heartbeats.","The NameNode issues instructions: replication, deletion, rebalancing."])+H3("Who does what?")+DR("who"),
"A hospital receptionist knows which room each doctor is in. They tell you where to go, but they are not the one who examines you.",
"The data itself never passes through the NameNode. And the Secondary NameNode is not a backup that takes over: its job is checkpoints.",
"Midterm Version B asked you to complete this drawing: NameNode, Secondary NameNode, DataNode, DataNode.",
"The NameNode goes down while the Secondary NameNode is running. What happens?",["The Secondary takes over at once","The DataNodes elect a new NameNode","The cluster is unavailable; the checkpoint helps recovery","All the data is erased"],
"The slide says \"not a hot standby\". The blocks are safe on the DataNodes, but nobody knows the map to them."],2);

PT(["الـ NameNode والـ metadata: fsimage و edit log",
"الـ [[metadata]] عايشة في الـ [[RAM]] للسرعة، ومحفوظة على الديسك في ملفين: [[fsimage]] و [[edit log]].",
P("السلايد سمته [[the brain of HDFS]]. بيخزن: [[namespace, block locations, permissions, file attributes, configuration, edit logs]].")+T_META+UL(["[[fsimage]]: صورة كاملة للـ [[metadata]] في لحظة معينة.","[[Edit log]]: كل تغيير بالترتيب بعد الصورة.","[[Checkpoint]]: دمج الاتنين في صورة جديدة."])+FG(F_START,"خطوات تشغيل الـ [[NameNode]]")+P("مثال السلايد: "+IC("/city/traffic/cam1.mp4")+" حجمه [[4 GB]]، والـ [[block 128 MB]]، يبقى [[32 blocks]]، والـ [[replication 3]]."),
"كشكول الحسابات: صورة الرصيد أول الشهر (fsimage)، وتحتها كل عملية اتعملت (edit log). آخر الشهر تجمعهم وتبدأ صفحة جديدة (checkpoint).",
"التحدي إن الـ [[RAM]] لازم تكفي كل الـ [[metadata]]. عشان كده ملايين الملفات الصغيرة بتخنق الـ [[NameNode]] حتى لو حجمها قليل.",
"الـ [[NameNode]] من الجزء اللي فات: ده اللي جواه.",
"بعد restart، إيه اللي بيدي الـ NameNode آخر حالة صحيحة؟",["الـ fsimage لوحده","الـ fsimage وبعده الـ edit log","الـ heartbeats لوحدها","الـ blocks نفسها"],
"الـ [[fsimage]] قديم شوية، والـ [[edit log]] فيه اللي حصل بعده. لازم الاتنين."],
["The NameNode and metadata: fsimage and edit log",
"Metadata lives in RAM for speed and is kept on disk in two files: the fsimage and the edit log.",
P("The slide calls it \"the brain of HDFS\". It stores the namespace, block locations, permissions, file attributes, configuration and edit logs.")+T_META+UL(["<strong>fsimage</strong>: a full snapshot of the metadata at one moment.","<strong>Edit log</strong>: every change since then, in order.","<strong>Checkpoint</strong>: merging the two into a new snapshot."])+FG(F_START,"NameNode startup")+P("The slide's example: "+IC("/city/traffic/cam1.mp4")+" is 4 GB with 128 MB blocks, so 32 blocks, replication 3."),
"A cash book: the balance at the start of the month (fsimage), then every transaction below it (edit log). At month end you combine them and start a new page (checkpoint).",
"The challenge is that RAM must hold all the metadata. That is why millions of small files choke the NameNode even when they take little space.",
"The NameNode from the previous part: this is what is inside it.",
"After a restart, what gives the NameNode its latest correct state?",["The fsimage alone","The fsimage, then the edit log","The heartbeats alone","The blocks themselves"],
"The fsimage is slightly old and the edit log holds what happened after it. You need both."],1);

PT(["الـ DataNode: heartbeat و block report",
"الـ [[DataNode]] بيخزن الـ [[blocks]]، ويقول للـ [[NameNode]] حاجتين: أنا عايش ([[heartbeat]])، وعندي البلوكات دي ([[block report]]).",
P("وظايفه الستة: [[store blocks, serve read/write, send heartbeats, send block reports, manage local storage, checksum verification]].")+TB(["","Heartbeat","Block report"],[["Says","I am alive, plus storage and capacity status","The full list of stored blocks"],["How often","Every 3 seconds","Periodic, e.g. every hour"],["If missing","Node marked dead, re-replication starts","NameNode's map becomes outdated"]])+P("كل [[block]] على الديسك ملفين: ملف الداتا، وملف "+IC(".meta")+" فيه الـ [[checksum]].")+TB(["Aspect","NameNode","DataNode"],[["Stores data","No","Yes"],["Maintains namespace","Yes","No"],["Heartbeats","Receives","Sends"],["How many","One: single point","Many, in parallel"]]),
"أمين مخزن بيبعت كل شوية \"أنا موجود\"، ومرة في الساعة يبعت جرد كامل.",
"الـ [[heartbeat]] مش فيه قايمة البلوكات. القايمة في الـ [[block report]].",
"الـ [[NameNode]] بيعرف أماكن البلوكات من التقارير دي.",
"الـ DataNode شغال، بس بلوك عنده اتعطب. مين اللي يكشف ده؟",["الـ heartbeat","الـ fsimage","الـ Secondary NameNode","الـ checksum"],
"الـ [[heartbeat]] بيقول الجهاز عايش بس. التلف جوه البلوك بيبان لما الـ [[checksum]] مايطابقش."],
["The DataNode: heartbeat and block report",
"A DataNode stores blocks and tells the NameNode two things: I am alive (heartbeat) and these are my blocks (block report).",
P("Its six functions: store blocks, serve reads and writes, send heartbeats, send block reports, manage local storage, verify checksums.")+TB(["","Heartbeat","Block report"],[["Says","I am alive, plus storage and capacity status","The full list of stored blocks"],["How often","Every 3 seconds","Periodic, e.g. every hour"],["If missing","Node marked dead, re-replication starts","NameNode's map becomes outdated"]])+P("On disk each block is two files: the data file, and a "+IC(".meta")+" file holding the checksum.")+TB(["Aspect","NameNode","DataNode"],[["Stores data","No","Yes"],["Maintains namespace","Yes","No"],["Heartbeats","Receives","Sends"],["How many","One: single point","Many, in parallel"]]),
"A warehouse keeper who messages \"I'm here\" every few moments, and sends a full stock list once an hour.",
"A heartbeat does not carry the block list. That is the block report.",
"The NameNode learns where blocks are from these reports.",
"A DataNode is up, but one of its blocks is damaged. What reveals it?",["The heartbeat","The fsimage","The Secondary NameNode","The checksum"],
"A heartbeat only says the machine is alive. Damage inside a block shows when the checksum does not match."],3);

PT(["الـ Blocks: الملف بيتقطع إزاي",
"الملف بيتقسم لبلوكات [[128 MB]]. آخر بلوك بس ممكن يبقى أصغر.",
P("خصائص البلوك: [[fixed size, independent, distributed, replicated, metadata-managed, optimized for large files]]. الحجم بيتغير من [[64]] لـ [[256 MB]].")+H3("الحسبة")+P(IC("blocks = ceil(file size / block size)"))+TB(["File","Blocks of 128 MB","Last block"],[["1 GB (1024 MB)","8","128 MB (full)"],["4 GB","32","128 MB (full)"],["500 MB","4","116 MB"],["300 MB","3","44 MB"]])+P("خد بالك من غلطتين في السلايدات: سلايد 22 كاتبة إن [[1 GB]] آخر بلوك فيه [[104 MB]]. ده صح بس لو حسبت [[1 GB = 1000 MB]]؛ لكن الملف مكتوب [[1,073,741,824 bytes]] يعني [[1024 MB]] = [[8]] بلوكات كاملة. وسلايد 24 قسمت [[256 MB]] لتلات بلوكات، والصح اتنين.")+H3("نختار حجم البلوك إزاي؟")+T_BS+P("اليوزر شايف ملف واحد عادي ([[user view]])، والـ [[HDFS]] شايفه بلوكات ([[storage view]]).")+H3("احسب عدد البلوكات (128 MB)")+DR("blk"),
"تنقل عفش في كراتين قد بعض. كله كراتين مليانة، وآخر كرتونة فيها الباقي.",
"آخر بلوك بياخد مساحته الحقيقية بس. بلوك فيه [[44 MB]] مش بيحجز [[128]].",
"كل بلوك ليه سطر في الـ [[metadata]]، فبلوكات أكبر = سطور أقل في الـ [[RAM]].",
"ملف 500 MB و replication 3. كام بلوك مخزن فعلياً في الـ cluster؟",["4","12","3","1500"],
IC("500 / 128 = 3.9")+" يعني [[4]] بلوكات، في [[3]] نسخ = [[12]]. و [[1500]] هي المساحة بالـ [[MB]]."],
["Blocks: how a file is cut up",
"A file is split into 128 MB blocks. Only the last block may be smaller.",
P("Block characteristics: fixed size, independent, distributed, replicated, metadata-managed, optimized for large files. The size is configurable, 64 to 256 MB.")+H3("The calculation")+P(IC("blocks = ceil(file size / block size)"))+TB(["File","Blocks of 128 MB","Last block"],[["1 GB (1024 MB)","8","128 MB (full)"],["4 GB","32","128 MB (full)"],["500 MB","4","116 MB"],["300 MB","3","44 MB"]])+P("Two slips in the slides: slide 22 says a 1 GB file ends with a 104 MB block. That is true only if 1 GB = 1000 MB, but the slide writes 1,073,741,824 bytes, which is 1024 MB = 8 full blocks. And slide 24 splits 256 MB into three blocks; it should be two.")+H3("Choosing the block size")+T_BS+P("The user sees one ordinary file (user view); HDFS sees blocks (storage view).")+H3("How many 128 MB blocks?")+DR("blk"),
"You move house with boxes of one size. All are full except the last, which holds whatever is left.",
"The last block takes only its real size. A 44 MB block does not reserve 128.",
"Each block is a line in the metadata, so bigger blocks mean fewer lines in RAM.",
"A 500 MB file with replication 3: how many blocks are physically stored in the cluster?",["4","12","3","1500"],
"500 / 128 = 3.9, so 4 blocks, times 3 copies = 12. 1500 is the space in MB."],1);

PT(["إدارة البلوكات: دورة الحياة والحالات",
"الـ [[NameNode]] بيقرر البلوك يروح فين، والـ [[DataNodes]] بتخزنه، وبعدها بيتراقب لحد ما يتمسح.",
FG(F_LIFE,"دورة حياة البلوك")+T_ST+P("وقت التخصيص ([[allocation]]) الـ [[NameNode]] بيعمل تلات حاجات: يحدد الـ [[DataNodes]]، يراعي الـ [[rack awareness]]، ويرجع القايمة للـ [[client]]."),
"أوردر في مخزن: اتسجل، اتحدد له رف، اتحط، اتعمل منه احتياطي، بيتراجع، وبعدين يخرج.",
"[[Corrupt]] يعني موجود بس تالف. [[Missing]] يعني مش لاقيينه. الفرق ده سؤال اختيار جاهز.",
"الأرقام بتاعة البلوكات من الجزء اللي فات، وده اللي بيحصل لكل واحد فيهم.",
"بلوك الـ client لسه بيكتب فيه. حالته إيه؟",["Under Construction","Complete","Replica","Missing"],
"لما الكتابة والـ [[replication]] يخلصوا يبقى [[Complete]]."],
["Block management: lifecycle and states",
"The NameNode decides where a block goes, DataNodes store it, and it is monitored until it is deleted.",
FG(F_LIFE,"A block's life")+T_ST+P("At allocation the NameNode does three things: it picks the target DataNodes, considers rack awareness, and returns the list to the client."),
"An order in a warehouse: registered, given a shelf, stored, duplicated, checked, then shipped out.",
"Corrupt means it is there but damaged. Missing means it cannot be found. That difference is a ready-made MCQ.",
"The blocks counted in the last part: this is what happens to each one.",
"A client is still writing to a block. What is its state?",["Under Construction","Complete","Replica","Missing"],
"Once writing and replication finish it becomes Complete."],0);

PT(["الـ Replication: كام نسخة وبكام",
"الافتراضي [[3]] نسخ، والتمن [[3×]] مساحة.",
P("الهدف: [[fault tolerance, high availability, data durability]].")+T_RF+P("لما جهاز يقع: الـ [[NameNode]] يكتشف، ويعمل نسخة جديدة على جهاز تاني لحد ما العدد يرجع [[3]]. ده اسمه [[re-replication]].")+TB(["Parameter","Default","Meaning"],[["dfs.replication","3","Default number of replicas"],["dfs.namenode.replication.min","1","Minimum"],["dfs.namenode.replication.max","512","Maximum"]])+P("العدد بيتحدد لكل ملف لوحده ([[configurable per file]])."),
"مشروع التخرج: نسخة على اللابتوب، ونسخة على الـ Drive، ونسخة على فلاشة عند صاحبك.",
"[[replication]] بيحميك من عطل الأجهزة، مش من إنك تمسح الملف بنفسك: المسح بيمسح كل النسخ (إضافي).",
"كل بلوك من [[p6]] بيتضرب في العدد ده.".replace("[[p6]]","الجزء السادس"),
"عندك 200 TB داتا، والـ replication 3. محتاج مساحة كام؟",["200 TB","203 TB","600 TB","66.7 TB"],
IC("200 × 3 = 600 TB")+". القسمة على [[3]] لو السؤال عكسه: مساحة خام كام تشيل كام."],
["Replication: how many copies, at what price",
"The default is 3 copies, and the price is 3× the space.",
P("The aim: fault tolerance, high availability and data durability.")+T_RF+P("When a machine dies, the NameNode notices and creates a new copy elsewhere until the count is back to 3. That is <strong>re-replication</strong>.")+TB(["Parameter","Default","Meaning"],[["dfs.replication","3","Default number of replicas"],["dfs.namenode.replication.min","1","Minimum"],["dfs.namenode.replication.max","512","Maximum"]])+P("The number can be set per file."),
"Your graduation project: one copy on the laptop, one on Drive, one on a USB stick at a friend's.",
"Replication protects against hardware failure, not against you deleting the file: a delete removes every copy (extra).",
"Each block from part 6 is multiplied by this number.",
"You have 200 TB of data and replication 3. How much space do you need?",["200 TB","203 TB","600 TB","66.7 TB"],
"200 × 3 = 600 TB. Dividing by 3 answers the reverse question: how much data fits in a given raw space."],2);

PT(["الـ Rack Awareness: النسخ بتتحط فين",
"نسخة محلية، ونسخة في [[rack]] تاني، والتالتة في نفس الـ [[rack]] بتاع التانية بس على جهاز مختلف.",
P("لو التلات نسخ في [[rack]] واحد والـ [[switch]] بتاعه وقع، الملف كله ضاع.")+OL(["الأولى: على الـ [[local node]] (لو الـ [[client]] جوه الـ [[cluster]]).","التانية: [[on a different rack]].","التالتة: [[on a different node in the same rack as the second]].","أي زيادة: على [[racks]] مختلفة بالدور ([[round-robin]])."])+T_PL+P("الهدف توازن بين تلات حاجات: [[fault tolerance, high read performance, network efficiency]].")+P("ملحوظة: رسومات السلايدات بتوري النسخ على [[3 racks]] مختلفة، بس القاعدة المكتوبة تحتها (وجدول الأمثلة) بتستخدم [[2 racks]] بس. اللي تكتبه في الامتحان هو القاعدة."),
"مفتاح الشقة: واحد معاك، واحد عند أختك في حي تاني، والتالت عند جارتها. لو حيك كله مقفول، لسه فيه اتنين.",
"التالتة مش في [[rack]] تالت. الكتابة بين الـ [[racks]] مكلفة، فبتحصل مرة واحدة بس.",
"الـ [[replication factor]] قال كام، والـ [[rack awareness]] بيقول فين.",
"الـ client على جهاز في Rack 1. النسخ التلاتة فين؟",["Rack 1, Rack 1, Rack 2","Rack 1, Rack 2, Rack 3","Rack 2, Rack 2, Rack 2","Rack 1, Rack 2, Rack 2"],
"محلية في [[Rack 1]]، وبعدها اتنين مع بعض في [[Rack 2]] على جهازين مختلفين."],
["Rack awareness: where the copies go",
"One copy locally, one on a different rack, and the third on the same rack as the second but on another node.",
P("If all three copies sit in one rack and its switch dies, the whole file is lost.")+OL(["First: on the local node (if the client is in the cluster).","Second: on a different rack.","Third: on a different node in the same rack as the second.","Any more: on different racks, round-robin."])+T_PL+P("The goal balances three things: fault tolerance, high read performance, network efficiency.")+P("Note: the slide pictures show copies on three different racks, but the written policy (and the examples table) uses only two. The policy is what to write in the exam."),
"Your flat key: one with you, one at your sister's in another district, one with her neighbour. If your whole district is cut off, two are still reachable.",
"The third copy is not on a third rack. Writing across racks is expensive, so it happens only once.",
"The replication factor said how many; rack awareness says where.",
"The client runs on a node in Rack 1. Where do the three replicas go?",["Rack 1, Rack 1, Rack 2","Rack 1, Rack 2, Rack 3","Rack 2, Rack 2, Rack 2","Rack 1, Rack 2, Rack 2"],
"Local in Rack 1, then two together in Rack 2 on two different nodes."],3);

PT(["الـ Write: خط الأنابيب",
"الـ [[client]] بيبعت لأول [[DataNode]] بس، وكل [[DataNode]] بيعدي للي بعده.",
FG(F_WR,"الداتا في [[pipeline]]، والتأكيد راجع في الآخر")+OL(["الـ [[client]] يطلب إنشاء الملف (اسم، حجم، صلاحيات).","الـ [[NameNode]] يراجع الصلاحيات ويحدد البلوكات ويرجع الـ [[DataNodes]].","الـ [[client]] يبعت الداتا [[packets]] ([[64 KB]]) لأول [[DataNode]].","كل [[DataNode]] يخزن ويعدي للي بعده: [[pipeline replication]].","التأكيدات ([[acks]]) ترجع من آخر واحد للـ [[client]].","الـ [[NameNode]] يعلّم الملف إنه كامل."])+P("خصائص الكتابة: [[sequential, append-only]]. مفيش تعديل في نص الملف.")+P("ده حل رسمة الميدترم [[Version A]] بالترتيب: [[HDFS Client → Write Request → Return Target DataNodes → Stream Data Blocks → Replication Pipeline → Acknowledgement]]."),
"رسالة في جروب: بتقولها لأول واحد، وهو يقول للي بعده، ولما آخر واحد يسمع يرجعلك \"وصلت\".",
"الـ [[client]] مش بيبعت [[3]] نسخ بنفسه. بيبعت نسخة واحدة والـ [[pipeline]] يكمل.",
"أماكن الـ [[DataNodes]] اللي بترجع هنا جاية من الـ [[rack awareness]].",
"مين بيبعت النسخة لـ DataNode 3؟",["الـ client","DataNode 2","الـ NameNode","DataNode 1"],
"كل واحد بيعدي للي بعده بالترتيب: [[1]] لـ [[2]]، و [[2]] لـ [[3]]."],
["Write: the pipeline",
"The client sends only to the first DataNode; each DataNode passes it on to the next.",
FG(F_WR,"Data flows in a pipeline, and the acknowledgement comes back at the end")+OL(["The client asks to create the file (name, size, permissions).","The NameNode checks permissions, allocates blocks and returns target DataNodes.","The client streams packets (64 KB) to the first DataNode.","Each DataNode stores and forwards to the next: pipeline replication.","Acknowledgements flow back from the last node to the client.","The NameNode marks the file complete."])+P("Writes are sequential and append-only. You cannot edit the middle of a file.")+P("This is the answer to the midterm Version A diagram, in order: HDFS Client → Write Request → Return Target DataNodes → Stream Data Blocks → Replication Pipeline → Acknowledgement."),
"A message passed along a line: you tell the first person, they tell the next, and when the last one hears it \"got it\" comes back to you.",
"The client does not send 3 copies itself. It sends one and the pipeline does the rest.",
"The DataNodes returned here are chosen by rack awareness.",
"Who sends the copy to DataNode 3?",["The client","DataNode 2","The NameNode","DataNode 1"],
"Each passes it to the next in order: 1 to 2, and 2 to 3."],1);

PT(["الـ Read: من أقرب نسخة",
"اسأل الـ [[NameNode]] مرة، واقرأ من أقرب [[DataNodes]] بالتوازي.",
FG(F_RD,"مسار القراءة")+OL(["الـ [[client]] يبعت مسار الملف للـ [[NameNode]].","الـ [[NameNode]] يراجع الصلاحيات ويرجع [[DataNodes]] لكل بلوك مرتبة بالقرب.","الـ [[client]] يقرأ مباشرة من الأقرب، والبلوكات ممكن تتقرأ [[in parallel]].","لو [[DataNode]] بطيء أو واقع، يتحول لنسخة تانية تلقائي.","الـ [[client]] يجمع البلوكات للملف الأصلي."])+T_RW+P("الـ [[client]] بيحفظ أماكن البلوكات عنده ([[cache]]) عشان مايسألش كل مرة. والـ [[Secondary NameNode]] مالوش دور في القراءة."),
"تسأل الاستعلامات مرة عن أماكن الكتب، وبعدين تروح أنت وصحابك كل واحد يجيب كتاب من أقرب رف.",
"القراءة مش [[pipeline]]. القراءة [[parallel]]، والكتابة هي اللي [[pipeline]].",
"نفس الخطوة الأولى في الكتابة: الـ [[NameNode]] الأول، والداتا بعيد عنه.",
"ليه الـ NameNode مش bottleneck في القراءة رغم إن كله بيسأله؟",["لأنه بيرد على client واحد بس","لأن الداتا مخزنة في الـ RAM بتاعته","لأنه بيرجع أماكن بس، والداتا بتيجي من الـ DataNodes","لأن الـ Secondary بيساعده في القراءة"],
"الرد [[metadata]] صغير. الداتا التقيلة بتمشي على خط تاني."],
["Read: from the nearest copy",
"Ask the NameNode once, then read from the nearest DataNodes in parallel.",
FG(F_RD,"The read path")+OL(["The client sends the file path to the NameNode.","The NameNode checks permission and returns the DataNodes for each block, ordered by proximity.","The client reads directly from the nearest; blocks can be read in parallel.","If a DataNode is slow or down, it switches to another replica automatically.","The client assembles the blocks into the original file."])+T_RW+P("The client caches block locations to avoid asking again. The Secondary NameNode plays no part in reads."),
"You ask the desk once where the books are, then you and your friends each fetch one from the nearest shelf.",
"Reading is not a pipeline. Reading is parallel; writing is the pipelined one.",
"Same first step as writing: the NameNode first, and the data stays away from it.",
"Why is the NameNode not a bottleneck for reads, though everyone asks it?",["It answers only one client","The data is stored in its RAM","It returns only locations, and the data comes from the DataNodes","The Secondary helps it with reads"],
"The reply is small metadata. The heavy data travels on another path."],2);

PT(["الأعطال والـ self-healing",
"[[Detect → Identify affected blocks → Re-replicate]]، من غير ما حد يتدخل.",
P("أربع طرق للاكتشاف: [[heartbeat monitoring, timeout interval, block report verification, automatic detection]].")+T_FL+H3("حالات الاسترجاع")+T_RS+P("السلايد بتقول [[heartbeat every 3 seconds]]، ولو مفيش [[heartbeat]] لمدة [[10 seconds]] الجهاز يتعتبر واقع. (إضافي: القيمة الافتراضية الحقيقية في [[Hadoop]] حوالي [[10 دقايق ونص]]؛ في الامتحان اكتب رقم السلايد.)")+P("الـ [[checksum]]: بيتحسب وقت الكتابة ويتخزن مع البلوك. وقت القراءة يتحسب تاني ويتقارن. لو مختلف، اقرأ نسخة تانية."),
"شيفت أمن: كل واحد يبلغ كل شوية. اللي مايبلغش يتبعت بديل مكانه فوراً، والبوابة عمرها ما تفضل فاضية.",
"الـ [[NameNode]] مش بيصلح الجهاز الواقع. هو بيعمل نسخ جديدة من بلوكاته على أجهزة سليمة.",
"إجابة [[Q16]] في الميدترم [[Version A]] كانت [[Re-replication]].",
"DataNode وقع وكان عليه نسخة من بلوك. حالة البلوك بعدها على طول؟",["Under-replicated","Corrupt","Healthy","Under Construction"],
"لسه فيه نسختين سليمتين، يعني أقل من المطلوب. مش [[corrupt]] لأن مفيش [[checksum]] غلط."],
["Failures and self-healing",
"Detect → identify affected blocks → re-replicate, with nobody stepping in.",
P("Four detection mechanisms: heartbeat monitoring, timeout interval, block report verification, automatic detection.")+T_FL+H3("Recovery states")+T_RS+P("The slide says a heartbeat is sent every 3 seconds, and with no heartbeat for 10 seconds the node is considered dead. (Extra: the real Hadoop default is about ten and a half minutes; in the exam give the slide's number.)")+P("Checksums: computed on write and stored with the block. On read they are computed again and compared. If they differ, another replica is read."),
"Security guards who each check in regularly. If one goes silent a replacement is sent at once, and the gate is never empty.",
"The NameNode does not repair the dead machine. It makes new copies of its blocks on healthy machines.",
"The answer to Q16 in midterm Version A was Re-replication.",
"A DataNode dies, taking one replica of a block with it. What is the block's state right after?",["Under-replicated","Corrupt","Healthy","Under Construction"],
"Two good copies remain, fewer than required. It is not corrupt, because no checksum failed."],0);

PT(["الـ Scalability والأداء ومشكلة الملفات الصغيرة",
"بلوكات أكبر وملفات أكبر = أسرع. ملايين ملفات صغيرة = [[NameNode]] مخنوق.",
P("التوسع أفقي: السلايد بيوري [[3 nodes = 10 TB]] و [[30 nodes = 1 PB+]]، والسعة والسرعة بيزيدوا شبه خطي مع عدد الأجهزة.")+H3("تأثير حجم البلوك")+T_TP+P("بس بلوك كبير جداً بيقلل المرونة مع الملفات الصغيرة.")+H3("مشكلة الملفات الصغيرة")+TB(["Problem","Solutions"],[["Each file creates a metadata entry","Sequence files or container formats (Parquet, ORC)"],["High overhead on the NameNode","Combine small files (HDFS concat)"],["Higher latency, poor efficiency","Batch the ingestion, compress"],["Common with IoT and logs","Design for larger files"]])+H3("إعدادات")+T_CFG+P("نتيجة مثال السلايد بعد الضبط: [[2.5×]] سرعة، و [[40%]] أقل [[metadata overhead]]."),
"تنقل رمل: عربية نقل واحدة ولا ألف كيس صغير؟ نفس الوزن، بس الأكياس محتاجة ألف توقيع استلام.",
"المشكلة مش في مساحة الملفات الصغيرة. المشكلة في عددها، لأن كل ملف سطر في [[RAM]] الـ [[NameNode]].",
"نفس سبب \"الـ [[RAM]] لازم تكفي\" في جزء الـ [[NameNode]].",
"مليون قراءة sensor، كل واحدة ملف 10 KB. أحسن حل؟",["زود الـ replication","صغر البلوك لـ 64 MB","زود DataNodes","اجمعهم في ملفات كبيرة زي Parquet"],
"تصغير البلوك مش هيقلل عدد الملفات، والـ [[DataNodes]] الزيادة مش هتوسع [[RAM]] الـ [[NameNode]]."],
["Scalability, performance and the small files problem",
"Bigger blocks and bigger files = faster. Millions of small files = a choked NameNode.",
P("Scaling is horizontal: the slide shows 3 nodes = 10 TB and 30 nodes = 1 PB+, with capacity and speed growing almost linearly with the number of nodes.")+H3("Effect of block size")+T_TP+P("Very large blocks, though, reduce flexibility with small files.")+H3("The small files problem")+TB(["Problem","Solutions"],[["Each file creates a metadata entry","Sequence files or container formats (Parquet, ORC)"],["High overhead on the NameNode","Combine small files (HDFS concat)"],["Higher latency, poor efficiency","Batch the ingestion, compress"],["Common with IoT and logs","Design for larger files"]])+H3("Settings")+T_CFG+P("The slide's result after tuning: 2.5× throughput and 40% lower metadata overhead."),
"Moving sand: one truck or a thousand little bags? Same weight, but the bags need a thousand signatures.",
"The problem is not the space small files take. It is how many there are, because each file is a line in the NameNode's RAM.",
"This is why \"RAM must be large enough\" appeared in the NameNode part.",
"A million sensor readings, each its own 10 KB file. Best fix?",["Raise the replication","Shrink blocks to 64 MB","Add DataNodes","Combine them into large files such as Parquet"],
"Smaller blocks do not reduce the number of files, and more DataNodes do not enlarge the NameNode's RAM."],3);

PT(["الـ Trade-offs والمقارنات، و Uber",
"بتكسب [[scalability, reliability, low cost, throughput]]، وبتدفع [[latency, storage overhead, complexity]].",
TB(["We gain","We trade"],[["Scalability","Higher latency"],["Reliability","Extra storage (replication)"],["Cost effectiveness","Complex management"],["High throughput","Not ideal for small files"],["Horizontal scaling","Resource overhead"]])+H3("ينفع إمتى؟")+T_USE+DR("fit")+H3("مقابل نظام الملفات العادي")+T_TR+H3("مقابل بدايل تانية")+T_ALT+P("[[Uber]]: ملايين الرحلات يومياً في أكتر من [[10,000]] مدينة. بيخزن الرحلات والـ [[GPS]] والـ [[logs]] على [[HDFS]] بحجم [[petabytes]]. الدروس: صمم للحجم من أول يوم، استخدم [[replication]]، رتب الداتا ([[partitioning, compression]])."),
"أتوبيس مقابل تاكسي: الأتوبيس بينقل ناس أكتر بتكلفة أقل ([[throughput]])، والتاكسي بيجيلك أسرع ([[latency]]).",
"الاتنين بيكملوا بعض: [[HDFS]] للفيديو والـ [[logs]]، والنظام العادي لقواعد البيانات وملفات الإعدادات.",
"كل سطر في \"[[we trade]]\" شفت سببه في جزء قبل كده.",
"تطبيق محتاج random read/write سريع على داتا ضخمة. السلايد يرشح إيه؟",["HDFS لوحده","HBase أو NoSQL","NTFS","زيادة الـ replication"],
"الـ [[HDFS]] في [[random read/write]] مكتوب [[Limited]]، والترشيح [[HBase]]."],
["Trade-offs, comparisons, and Uber",
"You gain scalability, reliability, low cost and throughput; you pay in latency, storage overhead and complexity.",
TB(["We gain","We trade"],[["Scalability","Higher latency"],["Reliability","Extra storage (replication)"],["Cost effectiveness","Complex management"],["High throughput","Not ideal for small files"],["Horizontal scaling","Resource overhead"]])+H3("When does it fit?")+T_USE+DR("fit")+H3("Against an ordinary file system")+T_TR+H3("Against other options")+T_ALT+P("<strong>Uber</strong>: millions of rides a day in 10,000+ cities. Trips, GPS and logs are stored on HDFS at petabyte scale. Lessons: design for scale from day one, use replication, organise the data (partitioning, compression)."),
"Bus versus taxi: the bus moves more people for less (throughput), the taxi reaches you sooner (latency).",
"The two complement each other: HDFS for video and logs, an ordinary file system for databases and configuration files.",
"You have already seen the reason for every line under \"we trade\".",
"An app needs fast random read/write on huge data. What does the slide suggest?",["HDFS alone","HBase or another NoSQL store","NTFS","More replication"],
"HDFS is marked \"Limited\" for random read/write, and HBase is the suggestion."],1);

PT(["مسألة السعة: كام DataNode؟",
"بالترتيب: يومي، سنوي، × [[replication]]، × النمو، ÷ مساحة الجهاز، وقرب لفوق.",
P("المعطيات: [[500 cameras]]، [[10 GB/day]] لكل كاميرا، سنة كاملة، [[replication 3]]، نمو [[20%]]، و [[8 TB]] مساحة فعلية لكل جهاز.")+TB(["Step","Formula","Result"],[["1 Daily","500 × 10 GB","5 TB/day"],["2 Annual","5 TB × 365 = 1,825 TB","≈ 1.78 PB"],["3 Replication","1.78 × 3","5.34 PB"],["4 Growth 20%","5.34 × 1.20","6.41 PB"],["5 Nodes","6,410 TB ÷ 8 TB = 801.25","<strong>802 nodes</strong>"]])+P("التكلفة: "+IC("802 × $2,000 ≈ $1.6 million")+".")+P("ملحوظة على الحسبة: السلايد قسم على [[1024]] في خطوة [[2]]، وضرب في [[1000]] في خطوة [[5]]. لو مشيت بـ [[1000]] طول الطريق: "+IC("1825 × 3 × 1.2 = 6570 TB")+"، يعني [[822]] جهاز. الاتنين طريقة صح؛ اكتب خطواتك ووحداتك.")+H3("تمرين محلول (من عندنا)")+P("كاميرات [[200]]، كل واحدة [[20 GB/day]]، لمدة [[90]] يوم، [[replication 3]]، من غير نمو، والجهاز [[10 TB]]:")+PC("200 × 20 GB = 4 TB/day\n4 × 90      = 360 TB\n360 × 3     = 1080 TB\n1080 / 10   = 108 nodes"),
"عزومة: عدد الناس × الأكل لكل واحد، زود احتياطي، واقسم على حجم الحلة. مفيش نص حلة، فقرب لفوق.",
"ماتقربش لتحت أبداً: [[801.25]] يعني [[802]]. ومساحة الجهاز [[usable]]، يعني بعد نظام التشغيل.",
"نفس مسألة الكاميرات اللي في [[Lecture 04]]، بس دلوقتي بالـ [[replication]].",
"لو قللنا الـ replication من 3 لـ 2، عدد الأجهزة يبقى حوالي كام؟",["802","1203","267","535"],
IC("802 × 2/3 ≈ 535")+". المساحة بتتناسب مع عدد النسخ مباشرة."],
["The capacity problem: how many DataNodes?",
"In order: daily, annual, × replication, × growth, ÷ node capacity, round up.",
P("Given: 500 cameras, 10 GB per camera per day, one year, replication 3, 20% growth, 8 TB usable per node.")+TB(["Step","Formula","Result"],[["1 Daily","500 × 10 GB","5 TB/day"],["2 Annual","5 TB × 365 = 1,825 TB","≈ 1.78 PB"],["3 Replication","1.78 × 3","5.34 PB"],["4 Growth 20%","5.34 × 1.20","6.41 PB"],["5 Nodes","6,410 TB ÷ 8 TB = 801.25","<strong>802 nodes</strong>"]])+P("Cost: 802 × $2,000 ≈ $1.6 million.")+P("A note on the arithmetic: the slide divides by 1024 in step 2 and multiplies by 1000 in step 5. Using 1000 all the way gives 1825 × 3 × 1.2 = 6570 TB, so 822 nodes. Either method is fine; write your steps and units.")+H3("Solved exercise (ours)")+P("200 cameras at 20 GB per day for 90 days, replication 3, no growth, 10 TB nodes: 200 × 20 = 4 TB/day → 360 TB → 1080 TB → 108 nodes."),
"Catering: people × food each, add a reserve, divide by the pot size. There is no half pot, so round up.",
"Never round down: 801.25 means 802. And the node's capacity is usable space, after the operating system.",
"The camera problem from Lecture 04, now with replication.",
"If replication drops from 3 to 2, roughly how many nodes?",["802","1203","267","535"],
"802 × 2/3 ≈ 535. Space is directly proportional to the number of copies."],3);

const LECTURE=EX({key:"big-data/05",title:"Big Data - Lecture 05",course:CRS,number:5,
meta:META("Lecture 05","HDFS","Lec_05_Intro_to_BD_Vr03 (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
who:DQ([{v:"N",label:"NameNode"},{v:"D",label:"DataNode"},{v:"S",label:"Secondary NN"},{v:"C",label:"Client"}],[
["بيخزن محتوى الفيديو نفسه","Stores the video content itself","D","الداتا الفعلية.","The actual data."],
["عارف كل بلوك على أنهي أجهزة","Knows which nodes hold each block","N","[[block mapping]].","Block mapping."],
["بيدمج الـ fsimage مع الـ edit log دورياً","Periodically merges the fsimage with the edit log","S","[[checkpoint]].","A checkpoint."],
["بيبعت heartbeat كل 3 ثواني","Sends a heartbeat every 3 seconds","D","بيقول أنا عايش.","It says it is alive."],
["بيجمع البلوكات للملف الأصلي بعد القراءة","Assembles the blocks into the original file after reading","C","آخر خطوة في القراءة.","The last step of a read."],
["بيراجع صلاحيات الملف","Checks file permissions","N","الصلاحيات [[metadata]].","Permissions are metadata."]]),
blk:DQ(["1","2","3","4","8"].map(x=>({v:x,label:x})),[
["ملف 256 MB","A 256 MB file","2",IC("256 / 128 = 2")+".","256 / 128 = 2."],
["ملف 100 MB","A 100 MB file","1","بلوك واحد حجمه الحقيقي [[100 MB]].","One block of real size 100 MB."],
["ملف 300 MB","A 300 MB file","3",IC("2.34")+" يعني [[3]].","2.34 rounds up to 3."],
["ملف 1 GB (1024 MB)","A 1 GB (1024 MB) file","8",IC("1024 / 128 = 8")+".","1024 / 128 = 8."],
["ملف 385 MB","A 385 MB file","4","[[384]] تلاتة كاملين، و [[1 MB]] في الرابع.","384 fills three; 1 MB goes in a fourth."]]),
fit:DQ([{v:"Y",label:{ar:"HDFS مناسب",en:"HDFS fits"}},{v:"N",label:{ar:"مش مناسب",en:"Does not fit"}}],[
["أرشيف فيديو كاميرات المرور لسنة","A year of traffic camera video","Y","ملفات كبيرة، كتابة مرة وقراءة كتير.","Large files, written once, read many times."],
["شاشة رصيد بنكي بتتحدث لحظياً","A bank balance screen updated instantly","N","محتاج [[low latency]].","Needs low latency."],
["ملايين ملفات 5 KB من حساسات","Millions of 5 KB sensor files","N","[[small files problem]].","The small files problem."],
["تحليل logs شهرية batch","Monthly batch log analysis","Y","قراءة متتابعة كبيرة.","Large sequential reads."],
["ملفات إعدادات التطبيق","Application configuration files","N","نظام ملفات عادي.","An ordinary file system."]])},
final:FQ([
["p1","الجملة الصح عن HDFS:","Which statement about HDFS is right?",["بديل لقواعد البيانات العلاقية|A replacement for relational databases","بيعالج الداتا real-time|Processes data in real time","ملفات كبيرة، قراءة متتابعة|Large files, sequential access","مناسب لملفات صغيرة كتير|Suited to many small files"],2,"التلاتة الباقيين في عمود [[HDFS is not]].","The other three are in the \"HDFS is not\" column."],
["p2","Move computation to data اسمها:","\"Move computation to data\" is called:",["Rack awareness","Data locality","High throughput","Checkpointing"],1,"الكود يروح للداتا.","The code goes to the data."],
["p3","الداتا بتعدي على الـ NameNode وقت القراءة؟","Does file data pass through the NameNode on a read?",["لأ، metadata بس|No, only metadata","آه دايماً|Yes, always","أول بلوك بس|Only the first block","لو الملف صغير|If the file is small"],0,"الداتا مباشرة من الـ [[DataNodes]].","Data comes straight from the DataNodes."],
["p4","سجل متتابع لكل تغييرات الـ namespace:","A sequential record of every namespace change:",["fsimage","Block report","Heartbeat","Edit log"],3,"الـ [[fsimage]] صورة لحظة واحدة.","The fsimage is a snapshot of one moment."],
["p5","القايمة الكاملة بالبلوكات بتتبعت في:","The full list of blocks is sent in the:",["Heartbeat","Block report","Edit log","Ack"],1,"الـ [[heartbeat]] بيقول عايش بس.","A heartbeat only says it is alive."],
["p6","ملف 700 MB، بلوك 128 MB. كام بلوك وآخر واحد كام؟","A 700 MB file with 128 MB blocks: how many, and how big is the last?",["5 / 60 MB","6 / 128 MB","6 / 60 MB","7 / 4 MB"],2,IC("5 × 128 = 640")+" والباقي [[60]].","5 × 128 = 640, leaving 60."],
["p7","بلوك فشل في الـ checksum. حالته:","A block failed its checksum. Its state:",["Corrupt","Missing","Deleted","Replica"],0,"موجود بس تالف.","Present but damaged."],
["p8","1 PB مساحة خام، replication 3. داتا فعلية كام تقريباً؟","1 PB of raw space, replication 3. About how much real data fits?",["3 PB","1 PB","0.66 PB","0.33 PB"],3,"اقسم على [[3]].","Divide by 3."],
["p9","النسخة التالتة بتروح:","The third replica goes to:",["rack تالت|A third rack","نفس جهاز التانية|The same node as the second","نفس rack التانية، جهاز تاني|The second's rack, another node","rack الأولى|The first's rack"],2,"قاعدة السلايد حرفياً.","The slide's policy word for word."],
["p10","ترتيب الكتابة الصح:","The right write order:",["بيانات، ثم طلب، ثم ack|Stream, request, ack","طلب، DataNodes، بيانات، pipeline، ack|Request, target DataNodes, stream, pipeline, ack","طلب، ack، بيانات|Request, ack, stream","pipeline، طلب، بيانات|Pipeline, request, stream"],1,"رسمة الميدترم [[Version A]].","The midterm Version A diagram."],
["p11","DataNode وقع وسط القراءة:","A DataNode dies in the middle of a read:",["القراءة تفشل|The read fails","الـ client يستنى|The client waits","الـ NameNode يبعت الداتا|The NameNode sends the data","الـ client يقرأ نسخة تانية|The client reads another replica"],3,"تلقائي.","Automatically."],
["p13","ليه الملفات الصغيرة مشكلة؟","Why are small files a problem?",["metadata كتير على الـ NameNode|Too much metadata on the NameNode","بتاخد مساحة أكبر من حجمها 128 MB|Each takes a full 128 MB","مش بتتنسخ|They are not replicated","الـ client مايقدرش يقراها|The client cannot read them"],0,"العدد هو المشكلة، والبلوك بياخد حجمه الحقيقي.","The count is the problem; a block takes only its real size."],
["p14","إيه اللي بندفعه مقابل الـ reliability؟","What do we pay for reliability?",["Throughput","مساحة تخزين زيادة|Extra storage","Scalability","Data locality"],1,"[[3×]] مساحة.","3× the space."],
["p15","100 كاميرا × 10 GB/يوم × 30 يوم × 3 نسخ، والجهاز 9 TB:","100 cameras × 10 GB/day × 30 days × 3 copies, with 9 TB nodes:",["4","9","10","12"],2,IC("90 TB / 9 = 10")+".","1 TB × 30 × 3 = 90 TB, and 90 / 9 = 10."]]),
keyPoints:{ar:["[[NameNode]] = [[metadata]] في الـ [[RAM]] · [[DataNode]] = الداتا.","[[Secondary NameNode]] = [[checkpoints]]، مش بديل.","البلوك [[128 MB]]، والـ [[replication 3]].","النسخ: محلي، [[rack]] تاني، نفس الـ [[rack]] التاني.","الكتابة [[pipeline]] · القراءة [[parallel]] من الأقرب.","[[heartbeat]] كل [[3]] ثواني · [[block report]] كل ساعة تقريباً.","ملفات صغيرة كتير = [[NameNode]] مخنوق.","السعة: يومي × أيام × نسخ × نمو ÷ جهاز، وقرب لفوق."],
en:["NameNode = metadata in RAM · DataNode = the data.","Secondary NameNode = checkpoints, not a standby.","Block 128 MB, replication 3.","Copies: local, another rack, that same other rack.","Writes are pipelined · reads are parallel, from the nearest.","Heartbeat every 3 seconds · block report about hourly.","Many small files = a choked NameNode.","Capacity: daily × days × copies × growth ÷ node, round up."]},
glossary:[["NameNode","الـ master، بيدير الـ metadata","The master; manages metadata"],["DataNode","الـ worker، بيخزن البلوكات","The worker; stores blocks"],["Secondary NameNode","بيعمل checkpoints للـ metadata","Creates metadata checkpoints"],["Block","جزء ثابت الحجم من الملف (128 MB)","A fixed-size piece of a file (128 MB)"],["Replication factor","عدد نسخ كل بلوك (3)","Copies kept of each block (3)"],["Rack awareness","توزيع النسخ على racks مختلفة","Placing replicas on different racks"],["fsimage","صورة للـ metadata على الديسك","A metadata snapshot on disk"],["Edit log","سجل التغييرات بعد الـ fsimage","Changes since the fsimage"],["Checkpoint","دمج fsimage و edit log","Merging fsimage and edit log"],["Heartbeat","إشارة \"أنا عايش\" كل 3 ثواني","An \"I am alive\" signal every 3 seconds"],["Block report","قايمة بلوكات الـ DataNode","A DataNode's list of blocks"],["Checksum","رقم بيكشف تلف الداتا","A number that reveals corruption"],["Pipeline","كل DataNode يعدي للي بعده","Each DataNode forwards to the next"],["Re-replication","عمل نسخة بديلة بعد عطل","Making a replacement copy after a failure"],["Throughput","كمية الداتا في الثانية","Amount of data per second"],["Commodity hardware","أجهزة عادية رخيصة","Ordinary, inexpensive servers"]],
tables:[{title:{ar:"أرقام تتحفظ",en:"Numbers to know"},head:{ar:["الحاجة","القيمة"],en:["Item","Value"]},en:[0],rows:[["Default block size","128 MB"],["Default replication","3"],["Heartbeat","3 s"],["Timeout (slide)","10 s"],["Write packet","64 KB"],["Max replication","512"]]}]
});
