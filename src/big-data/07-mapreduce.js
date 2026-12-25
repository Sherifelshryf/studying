/* Big Data (INF3101) · Lecture 06 · MapReduce. Source: Lec_06_Intro_to_BD.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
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
const T_SM=TB(["Aspect","Single server","MapReduce"],[["Speed","Slow","Fast"],["Scalability","Limited","Highly scalable"],["Data size","GB to TB","TB to PB+"],["Fault tolerance","Low","High"],["Data movement","High cost","Minimal: compute moves to data"],["Best for","Small datasets","Big data analytics"]]);
const F_CORE=FL([["DIVIDE|splits of 128 MB","PROCESS|Map tasks in parallel","*Shuffle & Sort|group by key","COMBINE|Reduce tasks"]],"The core idea");
const C_MAP=`map(LongWritable key, Text value) {
  // Parse the input record
  String[] fields = value.toString().split(",");
  String roadId = fields[2];
  // Emit key-value pair
  context.write(new Text(roadId),
                new IntWritable(1));
}`;
const T_MO=TB(["Input record","Map output"],[["V1001, Road_A, Car","(Road_A, 1)"],["V1002, Road_A, Bus","(Road_A, 1)"],["V1003, Road_B, Car","(Road_B, 1)"],["V1004, Road_A, Truck","(Road_A, 1)"],["V1005, Road_C, Car","(Road_C, 1)"]]);
const T_PT=TB(["Key","hash(key) % 3","Reducer"],[["Road_A","0","Reducer 1"],["Road_B","1","Reducer 2"],["Road_C","2","Reducer 3"],["Road_D","0","Reducer 1"],["Road_E","1","Reducer 2"]]);
const T_PF=TB(["Partitioner","How it decides"],[["HashPartitioner (default)","hash(key) % R"],["RangePartitioner","Ranges of keys"],["Custom Partitioner","Your own logic, e.g. to fix skew"]]);
const T_SG=TB(["After shuffle (unsorted)","After sort & group"],[["Road_B, 1","Road_A → [1, 1, 1]"],["Road_A, 1","Road_B → [1, 1, 1]"],["Road_C, 1","Road_C → [1, 1]"],["…","Road_D → [1]"],["…","Road_E → [1]"]]);
const T_RED=TB(["Input to reduce","Output (sum)"],[["Road_A, [1, 1, 1, 1]","Road_A, 4"],["Road_B, [1, 1, 1]","Road_B, 3"],["Road_C, [1, 1, 1, 1, 1]","Road_C, 5"],["Road_D, [1, 1]","Road_D, 2"],["Road_E, [1, 1, 1]","Road_E, 3"]]);
const C_RED=`reduce(key, values):
  sum = 0
  for v in values:
    sum = sum + v
  return (key, sum)`;
const F_E2E=FL([["Input|HDFS","Map|(key, value)","Partition|hash(key) % R","*Shuffle|over the network"],["Sort & group|key, [values]","Reduce|aggregate","Output|part-r-00000"]],"End-to-end data flow");
const T_CMP=TB(["Component","Job"],[["InputFormat","Defines how data is split into input splits"],["Mapper","Processes input, generates key-value pairs"],["Shuffle & Sort","Transfers and groups intermediate data"],["Reducer","Aggregates values for each key"],["OutputFormat","Writes final results to HDFS"]]);
const F_YARN=FL([["Client|submits the job","*ResourceManager|YARN, whole cluster","*ApplicationMaster|this one job"],["NodeManager 1|map tasks~","NodeManager 2|map / reduce~","NodeManager N|reduce tasks"]],"MapReduce on YARN",150);
const T_YARN=TB(["Component","Responsibility"],[["Client","Prepares and submits the job (JAR + config), monitors, retrieves results"],["ResourceManager","Accepts submissions, allocates cluster resources, launches the ApplicationMaster"],["ApplicationMaster","Coordinates one job: splits input into map tasks, assigns tasks, monitors, handles failures and retries"],["NodeManager","Runs containers with map / reduce tasks on a worker node"],["HDFS","Holds input and output"]]);
const F_8=FL([["1 Submit","2 Initialize","3 Split input","4 Schedule"],["5 Map","*6 Shuffle & sort","7 Reduce","8 Complete"]],"Eight steps of a job");
const T_TL=TB(["Stage","Time"],[["Job submission","5 s"],["Input splitting","10 s"],["Map execution","2 min"],["Shuffle & sort","1 min"],["Reduce execution","1.5 min"],["Job completion","5 s"]]);
const C_CLI=`hadoop jar wordcount.jar input/ output/   # submit

yarn application -list                    # running applications
mapred job -status  <job_id>              # status and progress
mapred job -counter <job_id> ...          # counters
hdfs dfs -ls output/                      # result files`;
const F_LC=FL([["NEW|created","SCHEDULED|assigned to a node","RUNNING|on a NodeManager","*SUCCEEDED"],["FAILED|error, may be retried~","KILLED|timeout or user"]],"Task states",140);
const T_MT=TB(["","Map task","Reduce task"],[["Works on","One input split","One partition"],["Produces","Intermediate pairs (local disk)","Final results (HDFS)"],["How many","More","Fewer"],["Duration","Shorter","Usually longer"],["Slide's example","10,000 tasks","100 tasks"]]);
const T_FM=TB(["Mechanism","What it does"],[["Heartbeat monitoring","Detects a dead node or task"],["Task timeout","A task that takes too long is treated as failed"],["Task re-execution","Same input split, run again on another node"],["Data replication (HDFS)","The input is still there on other nodes"],["Speculative execution","A second copy of a slow task; the first to finish wins"],["Automatic retries","Configurable number of attempts"]]);
const T_OPT=TB(["Technique","What it fixes"],[["Right number of mappers and reducers","Matches the cluster and the data"],["Combiner","Shrinks intermediate data before the shuffle"],["Compression (Snappy, LZO, Gzip)","Less network and disk"],["Custom partitioner","Balances skewed keys across reducers"],["Tune JVM and I/O","Memory and disk performance"],["Data locality","Processes data where it is stored"]]);
const T_BA=TB(["","Before","After"],[["Execution time","120 min","35 min (3.4× faster)"],["Intermediate data","500 GB","120 GB (76% less)"],["Network traffic","High","Low"],["Cluster utilization","Moderate","High"]]);
const T_PAR=TB(["Parameter","Typical value"],[["mapreduce.job.maps","Auto / 100 to 1000"],["mapreduce.job.reduces","1 to 100"],["mapreduce.map.memory.mb","512 to 4096"],["mapreduce.reduce.memory.mb","512 to 8192"],["mapreduce.compress.codec","Snappy / LZO / Gzip"],["mapreduce.job.speculative","true"]]);
const T_CN=TB(["Counter","Counts"],[["MAP_INPUT_RECORDS","Records read by map tasks"],["MAP_OUTPUT_RECORDS","Intermediate records produced"],["REDUCE_INPUT_RECORDS","Records received by reducers"],["REDUCE_OUTPUT_RECORDS","Output records produced"],["HDFS_BYTES_READ / WRITTEN","Bytes in / out of HDFS"],["MAP_TASKS / REDUCE_TASKS","Total and completed tasks"]]);
const T_AL=TB(["Advantages","Limitations"],[["Highly scalable","High latency, not real-time"],["Fault tolerant","Disk intensive between stages"],["Cost effective","Complex development"],["Reliable and mature","Batch only"],["Well suited to batch","Not ideal for iterative algorithms"],["Rich ecosystem (Hive, Pig)","Higher operational complexity"]]);
const T_WH=TB(["Use MapReduce","Do not use it"],[["Large-scale batch processing","Real-time or low latency"],["Petabytes","Interactive queries"],["Simple workflows","Iterative machine learning"],["High fault tolerance needed","In-memory processing"],["Cost-sensitive environments","Small datasets (overhead is high)"],["Well-defined input and output","Complex, deep pipelines"]]);

PT(["ليه الـ HDFS لوحده مش كفاية",
"[[HDFS stores the data. MapReduce processes the data.]]",
P("خزننا [[petabytes]]، بس الداتا المخزنة لوحدها مالهاش قيمة. السؤال: إزاي نحللها؟ سيرفر واحد هيقف بسبب: [[limited CPU and memory, performance bottleneck, no fault tolerance, high data movement cost, single point of failure]].")+T_SM+P("مثال السلايد: [[10 million]] سجل مرور. سيرفر واحد: [[27 hours]]. [[100 nodes]]: [[20 minutes]]. "+IC("27 × 60 / 20 = 81")+" يعني حوالي [[80×]] أسرع."),
"مليون ورقة امتحان: مصحح واحد ياخد شهور. مية مصحح، كل واحد معاه رزمة، يخلصوا في يومين، وبعدين واحد يجمع النتايج.",
"مية جهاز مش بيدوا [[100×]]. طلعوا [[80×]] بس، لأن التنسيق ونقل الداتا بياخدوا وقت.",
"المحاضرة اللي فاتت خلصنا التخزين. دي الطبقة اللي فوقه.",
"100 جهاز طلعوا 80× بس مش 100×. السبب الأقرب؟",["الـ HDFS بيخزن 3 نسخ","جزء من الوقت رايح في التنسيق والـ shuffle","20 جهاز واقعين","الـ map بيشتغل بالدور"],
"أي نظام موزع فيه [[overhead]]: تقسيم، جدولة، ونقل داتا بين الأجهزة."],
["Why HDFS alone is not enough",
"HDFS stores the data. MapReduce processes the data.",
P("We stored petabytes, but stored data has no value by itself. How do we analyse it? One server gets stuck: limited CPU and memory, a performance bottleneck, no fault tolerance, high data movement cost, a single point of failure.")+T_SM+P("The slide's example: 10 million traffic records. One server: 27 hours. 100 nodes: 20 minutes. 27 × 60 / 20 = 81, about 80× faster."),
"A million exam papers: one marker needs months. A hundred markers with a stack each finish in two days, then one person adds up the results.",
"A hundred machines do not give 100×. They gave about 80×, because coordination and data transfer take time.",
"Last lecture finished storage. This is the layer above it.",
"100 machines gave only 80×, not 100×. The likeliest reason?",["HDFS keeps 3 copies","Some time goes to coordination and the shuffle","20 machines are down","Map tasks run one after another"],
"Every distributed system has overhead: splitting, scheduling and moving data between machines."],1);

PT(["إيه هو الـ MapReduce، والفكرة في تلات كلمات",
"[[Divide, Process, Combine]].",
P("التعريف: [[a distributed programming model and execution framework for processing large datasets in parallel across a cluster of commodity hardware]].")+FG(F_CORE,"الفكرة كلها")+UL(["[[Divide]]: الداتا في الـ [[HDFS]] تتقسم [[input splits]]، كل واحد [[128 MB]].","[[Process]]: كل [[split]] ليه [[Map task]] على جهاز، كلهم مع بعض.","[[Combine]]: النتايج تتجمع حسب الـ [[key]]، والـ [[Reduce]] يحسب الإجابة."])+P("أنت بتكتب دالتين بس: [[map]] و [[reduce]]. الـ [[framework]] بيعمل الباقي: توزيع، نقل، ترتيب، وإعادة الفاشل.")+P("الخصائص الستة: [[simple programming model, automatic parallelization, fault tolerance, scalability, data locality, cost effective]]. وفوقه في الـ [[ecosystem]]: [[Hive, Pig, Mahout]]."),
"انتخابات: كل لجنة تفرز صناديقها (map)، الأوراق تتجمع حسب المرشح (shuffle)، وواحد يجمع لكل مرشح (reduce).",
"[[model]] و [[framework]] مع بعض: طريقة تفكير، ومحرك بينفذها. مش لغة برمجة.",
"الـ [[split]] هنا هو نفس حجم الـ [[block]] في الـ [[HDFS]]، وده مش صدفة.",
"إيه اللي بتكتبه أنت بإيدك في job عادي؟",["توزيع الـ tasks على الأجهزة","إعادة الـ task اللي فشل","نقل الداتا للـ reducers","دالة map ودالة reduce"],
"التلاتة التانيين بيعملهم الـ [[framework]] لوحده."],
["What MapReduce is, in three words",
"Divide, process, combine.",
P("Definition: <strong>a distributed programming model and execution framework for processing large datasets in parallel across a cluster of commodity hardware</strong>.")+FG(F_CORE,"The whole idea")+UL(["<strong>Divide</strong>: data in HDFS is cut into input splits of 128 MB.","<strong>Process</strong>: each split gets its own Map task on some node, all at once.","<strong>Combine</strong>: results are gathered by key and Reduce computes the answer."])+P("You write only two functions: map and reduce. The framework does the rest: distribution, transfer, sorting, re-running failures.")+P("Six characteristics: simple programming model, automatic parallelization, fault tolerance, scalability, data locality, cost effective. Above it in the ecosystem: Hive, Pig, Mahout."),
"An election: each station counts its boxes (map), ballots are gathered per candidate (shuffle), and one person adds up each candidate (reduce).",
"It is a model and a framework: a way of thinking plus an engine that runs it. It is not a programming language.",
"A split is the same size as an HDFS block, and that is no accident.",
"What do you write by hand in an ordinary job?",["Assigning tasks to nodes","Re-running a failed task","Moving data to the reducers","A map function and a reduce function"],
"The framework does the other three by itself."],3);

PT(["الـ Map Phase: من سجل لـ key-value",
"[[map]] بياخد سجل ويطلع [[(key, value)]]. مش بيجمع حاجة.",
P("سؤال السلايد: كام عربية عدت من كل طريق؟ يبقى الـ [[key]] هو الطريق، والـ [[value]] هو [[1]].")+PC(C_MAP)+T_MO+P("تلات خطوات: [[Read input record → Extract key → Emit key-value pair]].")+UL(["كل سجل لوحده ([[independently]])، فينفع يتوزع على أي عدد أجهزة.","لو [[task]] فشل، يتعاد لوحده.","النتيجة بتتكتب على [[local disk]] مش على الـ [[HDFS]]، لأنها مؤقتة."])+P("ملحوظة: في كود السلايد "+IC("fields[2]")+" هو [[Road ID]]، لأن العمود الأول [[Record ID]] والتاني [[Vehicle ID]]، والعد بيبدأ من صفر."),
"واحد على البوابة كل عربية تعدي يرمي ورقة مكتوب عليها اسم الطريق. هو مش بيعد، غيره هيعد.",
"السلايد بالنص: [[The Map phase does not perform aggregation. It only transforms the data.]]",
"الـ [[split]] من الجزء اللي فات هو اللي داخل هنا.",
"عايز متوسط السرعة لكل طريق. الـ map تطلع إيه؟",["(speed, 1)","(road, average)","(road, speed)","(vehicle, road)"],
"الـ [[key]] هو اللي هتجمع عليه. المتوسط لسه مايتحسبش هنا، لأن كل [[map]] شايف جزء بس."],
["The Map phase: from record to key-value",
"map takes a record and emits (key, value). It adds nothing up.",
P("The slide's question: how many vehicles passed on each road? So the key is the road and the value is 1.")+PC(C_MAP)+T_MO+P("Three steps: read input record → extract key → emit key-value pair.")+UL(["Each record is handled independently, so it spreads over any number of machines.","If one task fails, only that task is repeated.","Output goes to local disk, not HDFS, because it is temporary."])+P("Note: in the slide's code "+IC("fields[2]")+" is the Road ID, because column one is Record ID, column two is Vehicle ID, and counting starts at zero."),
"Someone at the gate drops a slip with the road's name for every car. They do not count; someone else will.",
"The slide's words: \"The Map phase does not perform aggregation. It only transforms the data.\"",
"The split from the last part is what comes in here.",
"You want the average speed per road. What should map emit?",["(speed, 1)","(road, average)","(road, speed)","(vehicle, road)"],
"The key is what you group by. The average cannot be computed yet, since each map sees only a part."],2);

PT(["الـ Partitioning: أنهي reducer ياخد أنهي key",
IC("partition(key) = hash(key) mod R")+"، و [[R]] عدد الـ [[reducers]].",
P("القاعدة الذهبية: [[Same key → Same reducer]]. من غيرها كل [[reducer]] هيطلع مجموع ناقص.")+T_PT+T_PF+P("تاخد بالك من: اختيار دالة كويسة، وتجنب الـ [[data skew]] (مفتاح واحد عليه أغلب الداتا)، وتوزيع الحمل.")+H3("احسب الـ reducer (R = 4)")+DR("part"),
"مكتب بريد: كل جوابات حي واحد في شنطة واحدة. لو اتوزعت على شنطتين، محدش هيعرف العدد الحقيقي.",
"الباقي [[0]] يعني [[Reducer 1]] في جدول السلايد، لأن العد من صفر.",
"الـ [[map]] طلعت الأزواج، ودي أول محطة ليها.",
"زودت الـ reducers لعشرين، والـ job لسه بطيء لأن reducer واحد شغال والباقي خلص. الحل؟",["زود reducers تاني","custom partitioner يوزع الـ key المتضخم","قلل الـ mappers","غير الـ replication"],
"ده [[skew]]. زيادة العدد مش بتقسم [[key]] واحد، لأنه لازم يروح لمكان واحد."],
["Partitioning: which reducer gets which key",
IC("partition(key) = hash(key) mod R")+", where R is the number of reducers.",
P("The golden rule: <strong>same key → same reducer</strong>. Without it each reducer would give a partial total.")+T_PT+T_PF+P("Watch for: choosing a good function, avoiding data skew (one key holding most of the data), and balancing load.")+H3("Which reducer? (R = 4)")+DR("part"),
"A post office: all letters for one district go in one bag. Split over two bags, nobody knows the real count.",
"A remainder of 0 means Reducer 1 in the slide's table, because counting starts at zero.",
"Map produced the pairs; this is their first stop.",
"You raised reducers to twenty, yet the job is still slow: one reducer is busy and the rest are done. The fix?",["Add more reducers","A custom partitioner that spreads the hot key","Fewer mappers","Change the replication"],
"That is skew. More reducers do not split one key, because it must go to one place."],1);

PT(["الـ Shuffle و Sort: أغلى مرحلة",
"[[Shuffle]] بينقل على الشبكة، و [[Sort & group]] بيحول الأزواج لـ [[key, [values]]].",
P("توزيع الوقت في السلايد: [[Map 20%, Shuffle 60%, Reduce 20%]]. وممكن الـ [[shuffle]] ياخد من [[50]] لـ [[80%]].")+T_SG+P("تلات خطوات في المحرك: [[Sort by key → Group by key → Prepare for reduce]]. الترتيب بالـ [[key]] مش بالـ [[value]]، وبيحصل لوحده.")+TB(["Challenges","Optimizations"],[["Massive data transfer","Combiners"],["Network congestion","Compress intermediate data"],["Can dominate runtime","Optimize partitioning"],["Sensitive to data skew","Tune the number of reducers"]]),
"بعد الفرز في اللجان، نقل الصناديق في زحمة القاهرة هو اللي بياخد اليوم، مش العد.",
"الـ [[sort]] على الـ [[key]] بس. لو عايز ترتيب بالعدد (أكتر طريق)، ده [[job]] تاني.",
"الـ [[partitioner]] قال مين يروح فين، والـ [[shuffle]] هو اللي بينقل فعلاً.",
"أنهي مرحلة بتستفيد أكتر من compression للنتايج الوسيطة؟",["Shuffle","Job submission","Input splitting","كتابة الـ output"],
"الـ [[shuffle]] هو نقل الداتا على الشبكة، فكل بايت أقل بيفرق."],
["Shuffle and sort: the most expensive stage",
"Shuffle moves data over the network; sort and group turn pairs into key, [values].",
P("The slide's time split: Map 20%, Shuffle 60%, Reduce 20%. Shuffle can take 50 to 80%.")+T_SG+P("Three steps in the engine: sort by key → group by key → prepare for reduce. The sort is by key, not value, and is automatic.")+TB(["Challenges","Optimizations"],[["Massive data transfer","Combiners"],["Network congestion","Compress intermediate data"],["Can dominate runtime","Optimize partitioning"],["Sensitive to data skew","Tune the number of reducers"]]),
"After counting at the stations, moving the boxes through Cairo traffic takes the day, not the counting.",
"The sort is on the key only. Ranking by count (busiest road) is a second job.",
"The partitioner said who goes where; the shuffle does the moving.",
"Which stage gains most from compressing intermediate data?",["Shuffle","Job submission","Input splitting","Writing the output"],
"Shuffle is data moving over the network, so every byte saved counts."],0);

PT(["الـ Reduce Phase: من قايمة لرقم",
"[[reduce]] بياخد [[key]] وكل قيمه، ويطلع نتيجة واحدة.",
PC(C_RED)+T_RED+P("العملية ممكن تكون [[sum, count, average, max]]. كل [[reducer]] شغال لوحده على مفاتيح مختلفة، والناتج يتكتب على الـ [[HDFS]] في ملف "+IC("part-r-00000")+" لكل [[reducer]].")+P("اعتبارات التصميم: عدد الـ [[reducers]] (توازن بين السرعة والـ [[overhead]])، الذاكرة للقوايم الطويلة، [[combiner]] يقلل الداتا قبل ما توصل، والتعامل مع الـ [[skew]]."),
"واحد استلم كل أوراق مرشح واحد، يعدهم، ويكتب الرقم.",
"عدد ملفات الناتج = عدد الـ [[reducers]]، مش عدد الـ [[keys]].",
"القايمة اللي داخلة هنا جاية من الـ [[grouping]] اللي فات.",
"job فيه 3 reducers و 5 طرق. كام ملف part في الـ output؟",["5","1","8","3"],
"ملف لكل [[reducer]]. جواه ممكن أكتر من طريق."],
["The Reduce phase: from a list to a number",
"reduce takes a key with all its values and gives one result.",
PC(C_RED)+T_RED+P("The operation can be sum, count, average or max. Each reducer works alone on different keys, and writes to HDFS in one "+IC("part-r-00000")+" style file per reducer.")+P("Design points: the number of reducers (speed versus overhead), memory for long lists, a combiner to shrink data before it arrives, and handling skew."),
"One person receives all of one candidate's ballots, counts them, and writes the number.",
"The number of output files equals the number of reducers, not the number of keys.",
"The list coming in here was built by the grouping step.",
"A job has 3 reducers and 5 roads. How many part files in the output?",["5","1","8","3"],
"One file per reducer. A file can hold more than one road."],3);

PT(["المشوار كله: تتبع بإيدك",
"[[Input → Map → Partition → Shuffle → Sort → Reduce → Output]].",
FG(F_E2E,"السبع محطات بالترتيب")+T_CMP+H3("مثال كامل (من عندنا): WordCount")+PC("Split 1: \"car bus car\"      Split 2: \"bus car\"\n\nMap 1:  (car,1) (bus,1) (car,1)\nMap 2:  (bus,1) (car,1)\n\nShuffle & sort:  bus → [1, 1]     car → [1, 1, 1]\n\nReduce:  (bus, 2)   (car, 3)")+P("مع [[combiner]] على [[Map 1]]: "+IC("(car,2) (bus,1)")+"، يعني [[2]] أزواج بدل [[3]] على الشبكة، والنتيجة النهائية نفسها.")+H3("أنهي مرحلة؟")+DR("stage"),
"خط إنتاج: كل محطة بتعمل حاجة واحدة وتعدي للي بعدها.",
"الـ [[combiner]] ينفع مع الـ [[sum]] والـ [[max]]، ومينفعش مباشرة مع المتوسط: متوسط المتوسطات غلط (إضافي).",
"ده تجميع للأجزاء [[3]] لـ [[6]].",
"مدخلين: \"a b a\" و \"b b\"، من غير combiner. كام زوج هيعدي في الـ shuffle؟",["2","5","3","4"],
"زوج لكل كلمة: [[3]] من الأول و [[2]] من التاني. مع [[combiner]] كانوا هيبقوا [[3]]."],
["The whole journey: trace it by hand",
"Input → Map → Partition → Shuffle → Sort → Reduce → Output.",
FG(F_E2E,"Seven stops in order")+T_CMP+H3("A full example (ours): WordCount")+PC("Split 1: \"car bus car\"      Split 2: \"bus car\"\n\nMap 1:  (car,1) (bus,1) (car,1)\nMap 2:  (bus,1) (car,1)\n\nShuffle & sort:  bus → [1, 1]     car → [1, 1, 1]\n\nReduce:  (bus, 2)   (car, 3)")+P("With a combiner on Map 1: "+IC("(car,2) (bus,1)")+", so 2 pairs instead of 3 on the network, with the same final result.")+H3("Which stage?")+DR("stage"),
"A production line: each station does one thing and passes it on.",
"A combiner works for sum and max, but not directly for an average: the average of averages is wrong (extra).",
"This pulls parts 3 to 6 together.",
"Two inputs, \"a b a\" and \"b b\", with no combiner. How many pairs cross the shuffle?",["2","5","3","4"],
"One pair per word: 3 from the first and 2 from the second. With a combiner it would be 3."],1);

PT(["المعمارية: Client و YARN و ApplicationMaster",
"الـ [[ResourceManager]] للـ [[cluster]] كله، والـ [[ApplicationMaster]] لـ [[job]] واحد.",
FG(F_YARN,"مين بيكلم مين")+T_YARN+P("السلايدات بتكتب أحياناً [[JobTracker / TaskTracker]]: دي أسماء [[Hadoop]] القديم. الجديد: [[ResourceManager / NodeManager]].")+TB(["Old (Hadoop 1)","YARN"],[["JobTracker","ResourceManager + ApplicationMaster"],["TaskTracker","NodeManager"]])+P("طبقة الـ [[client]]: بتكتب الكود، تحدد الـ [[Mapper, Reducer, input/output paths]] وعدد الـ [[reducers]]، تعمل [[JAR]] وتبعته. هي بتكلم الـ [[YARN]]، مش الأجهزة نفسها."),
"مدير الشركة ([[ResourceManager]]) بيوزع المكاتب على كل المشاريع. ومدير المشروع ([[ApplicationMaster]]) بيتابع مشروعه بس.",
"[[YARN manages resources, not the processing logic.]] المنطق في الـ [[ApplicationMaster]] والـ [[tasks]].",
"في [[Lecture 04]] قلنا [[YARN]] مدير الموارد. دلوقتي شايفينه شغال.",
"مين اللي بيعيد task فشل جوه job معين؟",["الـ Client","الـ DataNode","الـ ApplicationMaster","الـ InputFormat"],
"من مسؤولياته في السلايد: [[handles task failures and retries]]."],
["The architecture: client, YARN and the ApplicationMaster",
"The ResourceManager serves the whole cluster; an ApplicationMaster serves one job.",
FG(F_YARN,"Who talks to whom")+T_YARN+P("The slides sometimes write JobTracker / TaskTracker: those are old Hadoop names. The newer ones are ResourceManager / NodeManager.")+TB(["Old (Hadoop 1)","YARN"],[["JobTracker","ResourceManager + ApplicationMaster"],["TaskTracker","NodeManager"]])+P("The client layer: you write the code, set the Mapper, Reducer, input and output paths and number of reducers, package a JAR and submit it. It talks to YARN, not to individual nodes."),
"The company manager (ResourceManager) assigns offices to every project. The project manager (ApplicationMaster) follows only their own.",
"\"YARN manages resources, not the processing logic.\" The logic is in the ApplicationMaster and the tasks.",
"Lecture 04 called YARN the resource manager. Now you see it at work.",
"Who re-runs a failed task inside a particular job?",["The client","The DataNode","The ApplicationMaster","The InputFormat"],
"One of its duties on the slide: handles task failures and retries."],2);

PT(["تنفيذ الـ job في 8 خطوات",
"[[Submit → Initialize → Split → Schedule → Map → Shuffle → Reduce → Complete]].",
FG(F_8,"الخطوات بالترتيب")+UL(["[[Initialize]]: الـ [[ResourceManager]] يتأكد من الـ [[job]] ويشغل الـ [[ApplicationMaster]].","[[Split]]: [[one split per Map task]].","[[Schedule]]: الـ [[task]] قريب من الداتا.","[[Complete]]: الموارد تتفك، والنتيجة على الـ [[HDFS]]."])+P("مثال السلايد: [[WordCount]] على [[10 nodes]]، حوالي [[5]] دقايق:")+T_TL+H3("أوامر المتابعة")+PC(C_CLI),
"أوردر مطعم: اتسجل، اتأكد، اتقسم على المحطات، اتطبخ، اتجمع في طبق، وخرج.",
"[[Split]] تقسيم منطقي، والـ [[block]] تقسيم فعلي على الديسك. عادة نفس الحجم، بس مش نفس الحاجة.",
"نفس الأدوار اللي في الجزء اللي فات، بس بترتيب زمني.",
"ملف 1 GB والـ split 128 MB. كام map task؟",["1","3","24","8"],
IC("1024 / 128 = 8")+". الـ [[replication]] مالوش دعوة: كل [[split]] بيتعالج مرة واحدة."],
["Running a job in 8 steps",
"Submit → initialize → split → schedule → map → shuffle → reduce → complete.",
FG(F_8,"The steps in order")+UL(["<strong>Initialize</strong>: the ResourceManager validates the job and starts the ApplicationMaster.","<strong>Split</strong>: one split per Map task.","<strong>Schedule</strong>: tasks are placed near the data.","<strong>Complete</strong>: resources are released and results are in HDFS."])+P("The slide's example, WordCount on 10 nodes, about 5 minutes:")+T_TL+H3("Monitoring commands")+PC(C_CLI),
"A restaurant order: recorded, confirmed, split between stations, cooked, put on one plate, served.",
"A split is a logical division; a block is the physical one on disk. Usually the same size, but not the same thing.",
"The roles from the last part, now in time order.",
"A 1 GB file with 128 MB splits: how many map tasks?",["1","3","24","8"],
"1024 / 128 = 8. Replication is irrelevant: each split is processed once."],3);

PT(["دورة حياة الـ task، و Map مقابل Reduce",
"[[NEW → SCHEDULED → RUNNING → SUCCEEDED]]، أو [[FAILED]] أو [[KILLED]].",
FG(F_LC,"الحالات: من RUNNING ممكن تروح SUCCEEDED أو FAILED أو KILLED")+T_MT+P("نتابع بإيه؟ [[progress, logs (stdout / stderr), counters, error messages, automatic retry]]."),
"بلاغ صيانة: جديد، اتحدد له فني، شغال، خلص. أو الفني مشي (failed) أو العميل لغى (killed).",
"[[FAILED]] = خطأ، وممكن يتعاد. [[KILLED]] = حد أو [[timeout]] وقفه.",
"الـ [[ApplicationMaster]] هو اللي بيتابع الحالات دي.",
"الـ task خد out of memory. حالته إيه وإيه اللي بيحصل؟",["KILLED، والـ job يقف","SCHEDULED، ويستنى","FAILED، وممكن يتعاد تلقائي","SUCCEEDED ناقص"],
"ده خطأ في التنفيذ، فـ [[FAILED (may be retried)]]."],
["The task lifecycle, and map versus reduce",
"NEW → SCHEDULED → RUNNING → SUCCEEDED, or FAILED or KILLED.",
FG(F_LC,"From RUNNING a task goes to SUCCEEDED, FAILED or KILLED")+T_MT+P("What to monitor: progress, logs (stdout / stderr), counters, error messages, automatic retry."),
"A repair ticket: new, assigned, in progress, done. Or the technician could not do it (failed), or the customer cancelled (killed).",
"FAILED means an error, and may be retried. KILLED means a user or a timeout stopped it.",
"The ApplicationMaster tracks these states.",
"A task hits an out-of-memory error. What is its state, and what follows?",["KILLED, and the job stops","SCHEDULED, and it waits","FAILED, and it may be retried automatically","SUCCEEDED with partial output"],
"It is an execution error, so FAILED (may be retried)."],2);

PT(["الـ Fault Tolerance و Speculative Execution",
"[[Failures are expected, but completion is guaranteed]].",
P("أربع خطوات: [[Detect (no heartbeat) → Mark as failed → Reschedule on a healthy node → Continue]].")+T_FM+P("أنواع الأعطال: [[node failure, task failure, network failure, data corruption, straggler tasks]].")+P("[[Speculative execution]]: [[task]] بطيء (مش واقع)، يتعمل منه نسخة على جهاز تاني، واللي يخلص الأول ناخد نتيجته والتاني يتلغي.")+P("النتيجة صح ليه؟ لأن الـ [[task]] بيتعاد على [[same input split]] من نسخة [[HDFS]] سليمة، والنتايج المكررة بتتجاهل ([[idempotent]])."),
"طلبت أوبر والسواق واقف مكانه. تطلب واحد تاني، واللي يوصل الأول تركب معاه.",
"[[Speculative]] للبطيء. [[Re-execution]] للفاشل. الاتنين مش نفس الحاجة.",
"من غير [[replication]] الـ [[HDFS]]، مكانش هيبقى فيه داتا نعيد عليها.",
"99 task خلصوا، وواحد شغال على جهاز قديم بقاله ساعة. أنهي آلية بتحل ده؟",["Speculative execution","Data replication","Checkpointing","Partitioning"],
"ده [[straggler]]: شغال بس بطيء، فنسخة تانية بتسابقه."],
["Fault tolerance and speculative execution",
"Failures are expected, but completion is guaranteed.",
P("Four steps: detect (no heartbeat) → mark as failed → reschedule on a healthy node → continue.")+T_FM+P("Kinds of failure: node failure, task failure, network failure, data corruption, straggler tasks.")+P("<strong>Speculative execution</strong>: a task is slow (not dead), so a copy starts on another node. The first to finish is used and the other is cancelled.")+P("Why is the result still right? The task is repeated on the same input split from a healthy HDFS replica, and duplicate outputs are ignored (idempotent)."),
"You order an Uber and the driver is not moving. You order another, and ride with whoever arrives first.",
"Speculative is for slow tasks; re-execution is for failed ones. They are not the same.",
"Without HDFS replication there would be no data to retry on.",
"99 tasks are done and one has been running for an hour on an old machine. Which mechanism solves this?",["Speculative execution","Data replication","Checkpointing","Partitioning"],
"That is a straggler: running but slow, so a second copy races it."],0);

PT(["الـ Data Locality",
"[[Move computation to the data, not data to the computation.]]",
TB(["Move data to computation","Move computation to data"],[["All data crosses the network to one server","Each node processes its own HDFS blocks"],["High latency","Lower network traffic"],["Network bottleneck","Faster execution"],["Limited scalability","Better scalability"]])+P("الكود كام [[KB]]، والداتا [[TB]]. نقل الكود أرخص بكتير. عشان كده الـ [[scheduler]] بيحاول يشغل الـ [[map]] على جهاز عنده نسخة من البلوك.")+P("الـ [[reduce]] مالوش نفس الميزة، لأن داتاه جاية من كل الـ [[mappers]] (إضافي)."),
"الدكتور بيمر على العيانين في أوضهم. مش بننقل خمسين سرير لمكتبه.",
"مش مضمونة [[100%]]: لو الأجهزة اللي عندها البلوك مشغولة، الـ [[task]] هيشتغل بعيد ويقرا على الشبكة (إضافي).",
"نفس المبدأ الخامس في تصميم الـ [[HDFS]].",
"ليه الـ replication = 3 بيساعد الـ data locality؟",["بيصغر حجم الداتا","بيلغي الـ shuffle","فيه 3 أجهزة ممكن الـ task يشتغل عليهم جنب الداتا","بيسرع الـ reduce"],
"كل نسخة فرصة زيادة إن فيه جهاز فاضي عنده البلوك."],
["Data locality",
"Move computation to the data, not data to the computation.",
TB(["Move data to computation","Move computation to data"],[["All data crosses the network to one server","Each node processes its own HDFS blocks"],["High latency","Lower network traffic"],["Network bottleneck","Faster execution"],["Limited scalability","Better scalability"]])+P("The code is a few KB and the data is TBs, so moving the code is far cheaper. The scheduler therefore tries to run each map on a node that holds a copy of its block.")+P("Reduce does not get this benefit, since its data comes from every mapper (extra)."),
"The doctor visits patients in their rooms. We do not wheel fifty beds to the office.",
"It is not guaranteed: if the nodes holding the block are busy, the task runs elsewhere and reads over the network (extra).",
"This is the fifth HDFS design principle.",
"How does replication 3 help data locality?",["It shrinks the data","It removes the shuffle","There are 3 nodes where the task can run beside its data","It speeds up reduce"],
"Each copy is another chance that a free node has the block."],2);

PT(["تسريع الـ job",
"الهدف الأول: قلل اللي بيعدي في الـ [[shuffle]].",
T_OPT+H3("قبل وبعد (مثال السلايد)")+T_BA+P(IC("120 / 35 = 3.4×")+" و "+IC("(500 − 120) / 500 = 76%")+".")+H3("إعدادات")+T_PAR+P("أفضل الممارسات: حلل الداتا الأول، عدد [[reducers]] مناسب، [[compression]] لناتج الـ [[map]] والناتج النهائي، [[combiner]] لما ينفع، [[custom partitioner]] للـ [[skew]]، وجرب على حمل حقيقي."),
"بدل ما تبعت ألف جنيه فكة، تبعت خمس ورقات بميتين. نفس المبلغ، شيلة أقل.",
"زيادة الـ [[reducers]] مش دايماً أسرع: كل واحد ليه [[overhead]] وملف ناتج.",
"كل تقنية هنا بتعالج تحدي شفته في الـ [[shuffle]] أو الـ [[partitioning]].",
"الـ combiner بيشتغل فين؟",["على الـ reducer بعد الجمع","على الـ NameNode","على الـ client","على جهاز الـ map قبل الـ shuffle"],
"لازم قبل النقل، وإلا مش هيوفر شبكة."],
["Making a job faster",
"The first aim: send less through the shuffle.",
T_OPT+H3("Before and after (the slide's example)")+T_BA+P("120 / 35 = 3.4×, and (500 − 120) / 500 = 76%.")+H3("Settings")+T_PAR+P("Best practices: study the data first, choose a suitable number of reducers, compress map output and final output, use a combiner where it fits, a custom partitioner for skew, and test with realistic loads."),
"Instead of sending a thousand pounds in coins, send five 200-pound notes. Same amount, less to carry.",
"More reducers is not always faster: each has overhead and its own output file.",
"Every technique here answers a problem you saw in shuffle or partitioning.",
"Where does a combiner run?",["On the reducer after summing","On the NameNode","On the client","On the map node, before the shuffle"],
"It must run before the transfer, or it saves no network."],3);

PT(["الـ Counters: قياس الـ job",
"[[You cannot improve what you do not measure.]]",
T_CN+P("مثال السلايد: "+IC("10,000,000")+" سجل داخل، "+IC("2,500")+" خارج، [[200 map]] و [[50 reduce]]، قرأ [[320 GB]] وكتب [[45 GB]]. الـ [[maps]] خلصت عند [[12]] دقيقة، والكل عند [[35]].")+P("بنستفيد إيه: نلاقي الـ [[tasks]] البطيئة، نكتشف [[data skew]]، نقيس السرعة، نقارن إعدادات، ونتأكد إن الـ [[job]] صح."),
"عداد البوابة: دخل 500 وخرج 498، يبقى لسه جوه اتنين.",
"عدد الخارج القليل مش معناه داتا ضاعت. [[10M]] سجل على [[2,500]] طريق ده طبيعي في [[aggregation]].",
"الأرقام دي هي اللي بتقولك أنهي [[optimization]] تحتاج.",
"reducer واحد REDUCE_INPUT_RECORDS عنده 100 ضعف الباقي. ده دليل على إيه؟",["Disk failure","Data skew","Data locality","نقص mappers"],
"المفاتيح مش متوزعة بالتساوي، فواحد شايل أغلب الشغل."],
["Counters: measuring a job",
"You cannot improve what you do not measure.",
T_CN+P("The slide's example: 10,000,000 records in, 2,500 out, 200 maps and 50 reduces, 320 GB read and 45 GB written. Maps finished at minute 12, everything at 35.")+P("What they give you: find slow tasks, detect data skew, measure rates, compare settings, and confirm the job is correct."),
"A gate counter: 500 in and 498 out, so two are still inside.",
"A small output count does not mean lost data. 10M records reduced to 2,500 roads is normal for aggregation.",
"These numbers tell you which optimization you need.",
"One reducer's REDUCE_INPUT_RECORDS is 100 times the others'. What does that show?",["Disk failure","Data skew","Data locality","Too few mappers"],
"The keys are unevenly spread, so one reducer carries most of the work."],1);

PT(["الـ Trade-offs، وإمتى تستخدمه، ومين بيستخدمه",
"ممتاز للـ [[batch]] الضخم، ووحش للـ [[real-time]] والـ [[iterative]].",
T_AL+T_WH+DR("use")+P("أسئلة القرار: حجم الداتا؟ محتاج [[real-time]]؟ المنطق معقد قد إيه؟ التكلفة؟ الأداء؟ فيه بديل أحسن زي [[Spark]]؟")+H3("في الصناعة")+TB(["Company","Use"],[["Google","Web search indexing and ranking"],["Meta","Social graph analytics"],["Amazon","Customer behaviour, recommendations"],["Netflix","Viewing behaviour, content recommendation"],["Microsoft","Large-scale telemetry"]])+P("دراسة حالة المرور: [[10 million records/day]] على [[100+ nodes]]. النتايج: [[40%]] أقل في وقت السفر، [[25%]] أقل ازدحام، [[18%]] أقل [[CO₂]]، و [[30%]] أحسن في الركن."),
"القطر ينقل ألف واحد مع بعض، بس مش هتطلبه عشان مشوار السوبر ماركت.",
"داتا صغيرة على [[MapReduce]] أبطأ من لابتوبك، لأن الـ [[overhead]] أكبر من الشغل.",
"الـ [[HDFS]] كان ليه نفس شكل الميزان: [[throughput]] مقابل [[latency]].",
"تدريب موديل بيعدي على نفس الداتا 50 مرة. ليه MapReduce ضعيف هنا؟",["مابيقدرش يقرا داتا كبيرة","مش fault tolerant","محتاج GPU","كل لفة بتقرا وتكتب على الديسك من الأول"],
"السلايد: [[Not ideal for iterative algorithms]]. وده بالظبط اللي [[Spark]] بيحله بالـ [[memory]]."],
["Trade-offs, when to use it, and who uses it",
"Excellent for huge batch jobs, poor for real-time and iterative work.",
T_AL+T_WH+DR("use")+P("Questions to ask: how big is the data? Is real-time needed? How complex is the logic? Cost? Performance? Is there a better option such as Spark?")+H3("In industry")+TB(["Company","Use"],[["Google","Web search indexing and ranking"],["Meta","Social graph analytics"],["Amazon","Customer behaviour, recommendations"],["Netflix","Viewing behaviour, content recommendation"],["Microsoft","Large-scale telemetry"]])+P("Traffic case study: 10 million records a day on 100+ nodes. Results: 40% less travel time, 25% less congestion, 18% less CO₂, 30% better parking use."),
"A train carries a thousand people together, but you would not order one to go to the supermarket.",
"Small data on MapReduce is slower than your laptop, because the overhead outweighs the work.",
"HDFS had the same balance: throughput against latency.",
"Training a model passes over the same data 50 times. Why is MapReduce weak here?",["It cannot read large data","It is not fault tolerant","It needs a GPU","Every pass reads and writes disk from scratch"],
"The slide: \"Not ideal for iterative algorithms\". That is exactly what Spark solves with memory."],3);

PT(["مسألة الوقت: 1 TB في 66 دقيقة",
"[[maps = data / block]]، وبعدين وقت كل مرحلة، واجمعهم.",
P("المعطيات: [[1 TB]]، بلوك [[128 MB]]، [[map 200 MB/min]]، [[reduce 500 MB/min]]، [[10 reducers]]، والداتا الوسيطة [[300 GB]]، والـ [[shuffle]] حوالي [[5]] دقايق.")+TB(["Step","Formula","Result"],[["Map tasks","1 TB / 128 MB","8,192"],["Time per map","128 / 200 MB/min","0.64 min ≈ 38 s"],["Data per reducer","300 GB / 10","30 GB"],["Time per reduce","30 GB / 500 MB/min","60 min"],["Total","0.64 + 5 + 60","<strong>≈ 66 min</strong>"]])+P("الـ [[maps]] كلهم في نفس الوقت، فوقت المرحلة = وقت [[task]] واحد. ونفس الكلام للـ [[reduce]].")+P("تفسير: الـ [[reduce]] هو المسيطر. فالتحسين فيه: [[reducers]] أكتر، [[combiner]]، [[compression]]، [[partitioning]] أحسن.")+P("افتراض مخفي (إضافي): [[8,192 maps]] مع بعض محتاجين [[8,192]] مكان فاضي. لو عندك [[1,000]] بس، هيبقوا [[9]] دفعات: "+IC("9 × 0.64 ≈ 5.8 min")+".")+H3("تمرين محلول (من عندنا)")+P("نفس المسألة بـ [[30 reducers]]:")+PC("300 / 30 = 10 GB each\n10,000 / 500 = 20 min\ntotal = 0.64 + 5 + 20 ≈ 26 min"),
"8 آلاف واحد كل واحد بيغسل طبق في نفس اللحظة: الوقت وقت طبق واحد. بس اتنين بس بينشفوا، فالزحمة عندهم.",
"ماتضربش وقت الـ [[map]] في [[8,192]]. هم متوازيين.",
"نفس الأرقام اللي ورا قاعدة \"قلل الـ [[shuffle]] والداتا الوسيطة\".",
"لو الـ combiner قلل الداتا الوسيطة من 300 لـ 150 GB، الـ reduce ياخد كام؟ (10 reducers)",["60 دقيقة","30 دقيقة","15 دقيقة","120 دقيقة"],
IC("15 GB / 500 MB/min = 30 min")+"."],
["The timing problem: 1 TB in 66 minutes",
"maps = data / block, then the time of each phase, then add.",
P("Given: 1 TB, 128 MB blocks, map 200 MB/min, reduce 500 MB/min, 10 reducers, 300 GB of intermediate data, shuffle about 5 minutes.")+TB(["Step","Formula","Result"],[["Map tasks","1 TB / 128 MB","8,192"],["Time per map","128 / 200 MB/min","0.64 min ≈ 38 s"],["Data per reducer","300 GB / 10","30 GB"],["Time per reduce","30 GB / 500 MB/min","60 min"],["Total","0.64 + 5 + 60","<strong>≈ 66 min</strong>"]])+P("All maps run at once, so the phase takes as long as one task. The same goes for reduce.")+P("Reading it: reduce dominates. Improve it with more reducers, a combiner, compression, better partitioning.")+P("A hidden assumption (extra): 8,192 maps at once need 8,192 free slots. With only 1,000 you get 9 waves: 9 × 0.64 ≈ 5.8 min.")+H3("Solved exercise (ours)")+P("The same problem with 30 reducers:")+PC("300 / 30 = 10 GB each\n10,000 / 500 = 20 min\ntotal = 0.64 + 5 + 20 ≈ 26 min"),
"Eight thousand people each wash one plate at the same moment: it takes the time of one plate. But only a few are drying, so the queue is there.",
"Do not multiply the map time by 8,192. They run in parallel.",
"These are the numbers behind \"reduce the shuffle and the intermediate data\".",
"If a combiner cuts intermediate data from 300 to 150 GB, how long is reduce? (10 reducers)",["60 minutes","30 minutes","15 minutes","120 minutes"],
"15 GB / 500 MB/min = 30 minutes."],1);

const LECTURE=EX({key:"big-data/06",title:"Big Data - Lecture 06",course:CRS,number:6,
meta:META("Lecture 06","MapReduce","Lec_06_Intro_to_BD (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
part:DQ(["1","2","3","4"].map(x=>({v:x,label:"Reducer "+x})),[
["hash = 8","hash = 8","1",IC("8 % 4 = 0")+"، يعني الأول.","8 % 4 = 0, the first."],
["hash = 13","hash = 13","2",IC("13 % 4 = 1")+".","13 % 4 = 1."],
["hash = 7","hash = 7","4",IC("7 % 4 = 3")+".","7 % 4 = 3."],
["hash = 22","hash = 22","3",IC("22 % 4 = 2")+".","22 % 4 = 2."]]),
stage:DQ([{v:"M",label:"Map"},{v:"P",label:"Partition"},{v:"S",label:"Shuffle & Sort"},{v:"R",label:"Reduce"}],[
["سجل واحد يتحول لـ (Road_A, 1)","One record becomes (Road_A, 1)","M","تحويل بس.","Only a transformation."],
["hash(key) % R","hash(key) % R","P","بيحدد الـ [[reducer]].","It picks the reducer."],
["نقل الأزواج بين الأجهزة","Pairs move between machines","S","على الشبكة.","Over the network."],
["(Road_A, [1,1,1]) تبقى (Road_A, 3)","(Road_A, [1,1,1]) becomes (Road_A, 3)","R","تجميع.","Aggregation."],
["القيم تتلم في قايمة لكل key","Values are gathered into a list per key","S","[[grouping]].","Grouping."]]),
use:DQ([{v:"Y",label:"MapReduce"},{v:"N",label:{ar:"حاجة تانية",en:"Something else"}}],[
["تقرير شهري على 2 PB logs","A monthly report over 2 PB of logs","Y","[[batch]] ضخم.","A huge batch."],
["كشف احتيال في ثانية","Fraud detection within a second","N","[[real-time]].","Real-time."],
["تدريب موديل 100 لفة","Training a model for 100 passes","N","[[iterative]].","Iterative."],
["بناء index لمليار صفحة","Building an index of a billion pages","Y","زي [[Google]].","Like Google."],
["ملف 50 MB","A 50 MB file","N","الـ [[overhead]] أكبر من الشغل.","The overhead outweighs the work."]])},
final:FQ([
["p1","الجملة الصح:","The right statement:",["MapReduce بيخزن و HDFS بيعالج|MapReduce stores, HDFS processes","HDFS بيخزن و MapReduce بيعالج|HDFS stores, MapReduce processes","الاتنين تخزين|Both are storage","YARN بيعالج الداتا|YARN processes the data"],1,"أول سطر في المحاضرة.","The first line of the lecture."],
["p3","الـ map بتعمل aggregation؟","Does map aggregate?",["لأ، تحويل بس|No, it only transforms","آه دايماً|Yes, always","لو الـ key واحد|Only for one key","لو فيه reducer واحد|Only with one reducer"],0,"نص السلايد.","The slide's own words."],
["p4","R = 5 و hash = 17. الباقي؟","R = 5 and hash = 17. The remainder?",["3","5","2","0"],2,IC("17 % 5 = 2")+".","17 % 5 = 2."],
["p5","أكتر مرحلة مكلفة غالباً:","Usually the most expensive stage:",["Map","Reduce","Submission","Shuffle"],3,"[[60%]] في مثال السلايد.","60% in the slide's example."],
["p5","بعد الـ sort، الترتيب بيكون حسب:","After the sort, data is ordered by:",["value","key","timestamp","reducer size"],1,"السلايد: [[by key (not by value)]].","The slide: by key, not by value."],
["p6","4 reducers، كام ملف output؟","4 reducers: how many output files?",["4","1","عدد الـ keys|One per key","عدد الـ maps|One per map"],0,"ملف لكل [[reducer]].","One per reducer."],
["p7","مين بيحدد إزاي الداتا تتقسم splits؟","What defines how data becomes splits?",["Reducer","OutputFormat","InputFormat","NodeManager"],2,"والـ [[OutputFormat]] للكتابة.","OutputFormat handles writing."],
["p8","مسؤول عن job واحد بس:","Responsible for one job only:",["ResourceManager","NameNode","NodeManager","ApplicationMaster"],3,"الـ [[ResourceManager]] للكل.","The ResourceManager serves all."],
["p9","ملف 640 MB و split 128. كام map؟","A 640 MB file with 128 MB splits: how many maps?",["6","5","15","4"],1,IC("640 / 128 = 5")+".","640 / 128 = 5."],
["p11","task بطيء اتعمل منه نسخة تانية:","A slow task gets a second copy:",["Speculative execution","Re-replication","Combining","Partitioning"],0,"اللي يخلص الأول يكسب.","The first to finish wins."],
["p13","بيقلل الداتا قبل الـ shuffle على جهاز الـ map:","Shrinks data on the map node before the shuffle:",["Partitioner","Counter","Combiner","Scheduler"],2,"[[mini-reduce]] محلي.","A local mini-reduce."],
["p15","MapReduce مش مناسب لـ:","MapReduce does not suit:",["تحليل petabytes|Petabyte analysis","batch ليلي|A nightly batch","workflow بسيط|A simple workflow","استعلام تفاعلي|Interactive queries"],3,"[[latency]] عالي.","Its latency is high."],
["p16","512 GB داتا، بلوك 128 MB. كام map؟","512 GB of data, 128 MB blocks: how many maps?",["4,096","512","4","65,536"],0,IC("512 × 1024 / 128 = 4096")+".","512 × 1024 / 128 = 4096."],
["p16","60 GB وسيط، 6 reducers، 500 MB/min. وقت الـ reduce؟","60 GB intermediate, 6 reducers, 500 MB/min. Reduce time?",["120","10","20","60"].map(x=>x+" دقيقة|"+x+" min"),2,IC("10,000 / 500 = 20")+".","10,000 / 500 = 20."]]),
keyPoints:{ar:["[[HDFS stores]] · [[MapReduce processes]].","[[map]] يحول · [[reduce]] يجمع.","[[hash(key) mod R]]: نفس الـ [[key]]، نفس الـ [[reducer]].","الـ [[shuffle]] أغلى مرحلة، والترتيب بالـ [[key]].","[[ResourceManager]] للكل · [[ApplicationMaster]] لـ [[job]].","[[split]] = [[map task]] · [[reducer]] = ملف ناتج.","فاشل = [[re-execute]] · بطيء = [[speculative]].","الوقت: [[map]] واحد + [[shuffle]] + [[reduce]] واحد."],
en:["HDFS stores · MapReduce processes.","map transforms · reduce aggregates.","hash(key) mod R: same key, same reducer.","Shuffle is the dearest stage; the sort is by key.","ResourceManager for all · ApplicationMaster for one job.","One split = one map task · one reducer = one output file.","Failed = re-execute · slow = speculative.","Time: one map + shuffle + one reduce."]},
glossary:[["MapReduce","موديل ومحرك للمعالجة الموزعة","A model and engine for distributed processing"],["Input split","الجزء اللي بياخده map واحد","The piece one map task takes"],["Mapper","بيطلع key-value من كل سجل","Emits key-value pairs from records"],["Partitioner","بيحدد الـ reducer لكل key","Picks the reducer for each key"],["Shuffle","نقل الداتا الوسيطة للـ reducers","Moving intermediate data to reducers"],["Sort & group","ترتيب بالـ key ولم القيم","Ordering by key and gathering values"],["Reducer","بيجمع قيم كل key","Aggregates each key's values"],["Combiner","تجميع محلي قبل الـ shuffle","Local aggregation before the shuffle"],["ResourceManager","مدير موارد الـ cluster","Manages cluster resources"],["ApplicationMaster","بيدير job واحد","Coordinates one job"],["NodeManager","بيشغل الـ tasks على جهاز","Runs tasks on a node"],["Speculative execution","نسخة تانية من task بطيء","A second copy of a slow task"],["Straggler","task أبطأ من الباقي بكتير","A task far slower than the rest"],["Data skew","key واحد عليه أغلب الداتا","One key holds most of the data"],["Counter","رقم بيتابع الـ job","A number tracking the job"]],
tables:[{title:{ar:"أرقام المحاضرة",en:"The lecture's numbers"},head:{ar:["الحاجة","القيمة"],en:["Item","Value"]},en:[0],rows:[["Map / shuffle / reduce time","20% / 60% / 20%"],["1 server vs 100 nodes","27 h vs 20 min (≈ 80×)"],["Optimization","120 to 35 min (3.4×)"],["1 TB in 128 MB blocks","8,192 maps"],["Worked example total","≈ 66 min"]]}]
});
