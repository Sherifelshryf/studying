/* Big Data (INF3101) · Lecture 10 · AI-Enabled Data Ecosystems. Source: Lec_10_Intro_to_BD.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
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
const F_7=FL([["7 Value|public outcomes"],["6 Decision|people authorize"],["5 AI|predict, generate"],["4 Analytics|the four questions"],["3 Processing|Spark"],["2 Storage|data lake + NoSQL"],["1 Data|acquire, validate"]],"Seven layers",210).replace(/<path[^>]*marker-end[^>]*>/g,"").replace(/<line[^>]*marker-end[^>]*>/g,"");
const T_ME=TB(["","AI model","AI ecosystem"],[["Scope","One defined computational task","Connected services and workflows"],["Data","Task-specific inputs","Shared, governed flows"],["Output","Prediction, classification, generation","Decision support and controlled action"],["Operations","Training, inference, evaluation","Integration, monitoring, recovery"],["Governance","Validation and documentation","Policies, ownership, oversight"],["Success","Task performance and reliability","Measured service and public outcomes"]]);
const F_EV=FL([["Data","Information","Insight","Prediction"],["Decision intelligence","AI ecosystems","*Public value"]],"The evolution");
const T_LY=TB(["Layer","Does","City example"],[["1 Data","Acquire, integrate, validate","Cameras, GPS, IoT"],["2 Storage","History in a lake, live data in NoSQL","HDFS, Cassandra"],["3 Processing","Clean, join, aggregate","Spark batch + streaming"],["4 Analytics","Describe, diagnose, predict, prescribe","Average speed per road"],["5 AI","ML, vision, language, generation","Speed in 30 minutes"],["6 Decision","Recommend, review, authorize","Operator approves"],["7 Value","Measure public outcomes","Shorter trips"]]);
const F_DEC=FL([["Evidence","Prediction","Recommendation","*Human review","Authorized action"]],"The decision layer",112);
const F_ALC=FL([["1 Define","2 Collect & prepare","3 Train","4 Evaluate"],["5 Deploy","*6 Monitor","7 Review","8 Improve or retire"]],"The AI lifecycle");
const F_AG=FL([["Observe","Reason","Act","*Evaluate|then again"]],"The agent loop");
const T_AG=TB(["Agent","Watches","Suggests"],[["Traffic","Flow, incidents","Signal changes"],["Emergency","Calls, vehicles","Fastest route"],["Parking","Free spaces","Where to park"],["Citizen service","Requests","Answers, alerts"]]);
const F_AW=FL([["Detect","Analyze","Coordinate"],["*Approve|human gate","Execute","Monitor"]],"Bounded autonomy");
const T_HA=TB(["","Human","AI-assisted"],[["Context","Rich, experience","Limited to the data given"],["Speed","Slower","Fast"],["Options","A few","Many compared"],["Consistency","Varies","Consistent, even when wrong"],["Main risk","Fatigue, bias","Automation bias, data errors"],["Accountability","People and institutions","Still people and institutions"]]);
const T_FB=TB(["Part of Fabric","Job"],[["OneLake","One logical data lake for all"],["Data Factory","Ingest and orchestrate"],["Data Engineering","Spark"],["Data Science","Models"],["Data Warehouse","SQL"],["Real-Time Intelligence","Streams"],["Power BI","Reports"]]);
const F_RAG=FL([["Question","*Retrieval|Azure AI Search","Grounded prompt","Draft|Azure OpenAI","Human review"]],"RAG",112);
const T_PF=TB(["Platform","Main strength"],[["Microsoft Fabric","Unified analytics"],["Azure AI","AI applications"],["Databricks","Data engineering and AI on a lakehouse"],["Google Vertex AI","ML and generative AI"],["Amazon SageMaker","Managed ML lifecycle"]]);
const T_CD=TB(["","Centralized","Hybrid","Distributed (edge)"],[["Compute","One pooled site","Edge filters, centre analyses","On each device"],["Latency","Depends on network","Medium","Lowest"],["Network down","Stops","Partly works","Keeps working"],["Management","Easiest","Medium","A fleet to update"],["Data leaves the device","All","A summary","Little or none"]]);
const T_RB=TB(["","Rule-based system","AI-enabled system"],[["Logic","Written by people","Learned from data"],["Change","Edit the rule","Retrain and re-evaluate"],["Explaining it","Easy","Harder"],["Can automate?","Yes","Yes"],["Monitoring","System health","System health + model errors"]]);
const F_PY=FL([["*Public value"],["Trust"],["People"],["Governance"],["Models"],["Data"],["Technology"]],"Responsible AI pyramid",190).replace(/<path[^>]*marker-end[^>]*>/g,"").replace(/<line[^>]*marker-end[^>]*>/g,"");
const T_MT=TB(["Stage","The organisation can"],[["1 Data Collection","Record what happens"],["2 Analytics","Explain it"],["3 Machine Learning","Predict"],["4 Artificial Intelligence","See, read, generate"],["5 Decision Intelligence","Turn predictions into decisions"],["6 AI Ecosystems","Connect it all, and measure value"]]);

PT(["إيه هو الـ AI-Enabled Data Ecosystem",
"[[An ecosystem connects capabilities into a service.]]",
P("بيوصل: [[data platform + analytics + AI services + decision support + authorized action + measured public value]].")+FG(F_EV,"كل محطة بتزود سؤال")+T_ME+P("السلايد: [[Different scopes, not competing alternatives.]] الـ [[model]] جزء من الـ [[ecosystem]].")+H3("Model ولا Ecosystem؟")+DR("me"),
"موتور عربية ممتاز على ترابيزة مش هيوصلك. محتاج عجل وفرامل وبنزين وسواق ورخصة.",
"موديل دقته [[99%]] مش [[ecosystem]]. مين بيستخدمه؟ مين مسؤول؟ مين بيراقبه؟",
"[[Lecture 09]] خلصت عند [[AI-augmented analytics]]. هنا بنشوف المنظومة كلها.",
"نجاح الـ ecosystem بيتقاس بإيه؟",["accuracy الموديل","عدد الموديلات","نتايج الخدمة على الناس","حجم الداتا"],
"الـ [[accuracy]] مقياس الموديل لوحده."],
["What an AI-enabled data ecosystem is",
"An ecosystem connects capabilities into a service.",
P("It connects: data platform + analytics + AI services + decision support + authorized action + measured public value.")+FG(F_EV,"Each stop adds a question")+T_ME+P("The slide: \"Different scopes, not competing alternatives.\" The model is one part of the ecosystem.")+H3("Model or ecosystem?")+DR("me"),
"An excellent car engine on a table takes you nowhere. It needs wheels, brakes, fuel, a driver and a licence.",
"A model with 99% accuracy is not an ecosystem. Who uses it? Who is responsible? Who monitors it?",
"Lecture 09 ended at AI-augmented analytics. Here is the whole system.",
"How is an ecosystem's success measured?",["The model's accuracy","The number of models","The service's outcomes for people","The size of the data"],
"Accuracy measures the model alone."],2);

PT(["الطبقات السبعة",
"[[Data, Storage, Processing, Analytics, AI, Decision, Value]]، والـ [[governance]] على كلهم.",
FG(F_7,"من تحت لفوق")+T_LY+P("مثال حساب الـ [[processing]]: قراءات [[24, 30, 18]] متوسطها "+IC("(24 + 30 + 18) / 3 = 24 km/h")+".")+P("ملحوظات السلايد: الأسئلة الأربعة [[complementary]] مش سلم إجباري، و [[association ≠ causation]].")+H3("أنهي طبقة؟")+DR("ly"),
"مطعم: خضار (data)، تلاجة (storage)، تجهيز (processing)، تذوق (analytics)، وصفة جديدة (AI)، الشيف يوافق (decision)، زبون مبسوط (value).",
"الـ [[governance]] مش طبقة تامنة فوق. هي ماشية جنب السبعة كلهم.",
"كل طبقة تقريباً ليها محاضرة: [[HDFS]] و [[NoSQL]] تخزين، [[Spark]] معالجة، [[Analytics]] تحليل.",
"\"المشغل وافق على تغيير الإشارة.\" أنهي طبقة؟",["AI","Decision","Analytics","Value"],
"التنفيذ بموافقة. القيمة بتيجي لما نقيس الأثر بعدها."],
["The seven layers",
"Data, storage, processing, analytics, AI, decision, value, with governance across them all.",
FG(F_7,"From bottom to top")+T_LY+P("The processing example: readings 24, 30, 18 have a mean of (24 + 30 + 18) / 3 = 24 km/h.")+P("The slide's notes: the four questions are complementary, not a compulsory ladder, and association ≠ causation.")+H3("Which layer?")+DR("ly"),
"A restaurant: vegetables (data), fridge (storage), prep (processing), tasting (analytics), a new recipe (AI), the chef approves (decision), a happy customer (value).",
"Governance is not an eighth layer on top. It runs alongside all seven.",
"Nearly every layer has its lecture: HDFS and NoSQL for storage, Spark for processing, Analytics for analysis.",
"\"The operator approved the signal change.\" Which layer?",["AI","Decision","Analytics","Value"],
"An authorized action. Value comes when we measure the effect afterwards."],1);

PT(["الـ AI والـ ML Layer",
"[[ML is part of AI]]، والتقييم على داتا جاية بعد التدريب.",
P("الـ [[AI]] فيه: [[machine learning, computer vision, language processing, generative AI, reasoning support]].")+P("مثال السلايد: توقع السرعة بعد [[30]] دقيقة.")+TB(["Term","Here"],[["Features","Current speed, hour, weather"],["Target","Speed 30 minutes ahead"],["Baseline","\"It will stay as it is now\""]])+UL(["قسم الداتا بترتيب الزمن: اتدرب على القديم، وقيم على الجديد.","قارن بـ [[baseline]] بسيط. لو الموديل مش أحسن منه، مالوش لازمة."])+PC("Jan ---------- Oct | Nov -- Dec\n      train        |   test"),
"بتذاكر امتحانات السنين اللي فاتت، وتختبر نفسك بامتحان السنة دي. مش العكس.",
"[[Random split]] في داتا الزمن = [[data leakage]]: الموديل شاف المستقبل، ودقته كدابة.",
"في كورس [[ML]] كان الـ [[split]] عشوائي. هنا الزمن بيغير القاعدة.",
"موديلك غلطه 5 km/h، والـ baseline غلطه 4. القرار؟",["ممتاز، نشره","زود الداتا بس من غير مقارنة","قسم عشوائي","مايتنشرش، الـ baseline أحسن"],
"المقارنة هي اللي كشفت. رقم [[5]] لوحده مايقولش حاجة."],
["The AI and ML layer",
"ML is part of AI, and evaluation uses data from after the training period.",
P("AI includes machine learning, computer vision, language processing, generative AI, reasoning support.")+P("The slide's example: predict speed 30 minutes ahead.")+TB(["Term","Here"],[["Features","Current speed, hour, weather"],["Target","Speed 30 minutes ahead"],["Baseline","\"It will stay as it is now\""]])+UL(["Split by time: train on the old, evaluate on the new.","Compare with a simple baseline. If the model is no better, it is not needed."])+PC("Jan ---------- Oct | Nov -- Dec\n      train        |   test"),
"You study past years' exams and test yourself on this year's, not the other way round.",
"A random split on time data is data leakage: the model saw the future and its accuracy is false.",
"In your ML course the split was random. Here time changes the rule.",
"Your model's error is 5 km/h and the baseline's is 4. Your decision?",["Excellent, deploy it","Just add data, no comparison","Split at random","Do not deploy; the baseline is better"],
"The comparison revealed it. The number 5 alone says nothing."],3);

PT(["الـ Decision Layer: مين بيقرر",
"[[AI supports decisions. People authorize actions.]]",
FG(F_DEC,"الإنسان قبل التنفيذ")+T_HA+P("[[Automation bias]]: تصدق الجهاز عشان هو جهاز.")+P("السلايد: [[confidence]] مش معناها [[correctness]]. و المسؤولية بتفضل على الناس والمؤسسات.")+H3("Operational intelligence")+P("[[Observe → Interpret → Coordinate → Act & Measure]]: نفس الفكرة وقت التشغيل اليومي."),
"الـ [[GPS]] قالك ادخل شارع، وأنت شايف قدامك حفر. تصدق عينك.",
"\"الـ AI هو اللي قرر\" مش عذر. حد صرحله.",
"امتداد مباشر للـ [[DSS]] في [[Lecture 09]].",
"مشغل وافق على 200 توصية في ساعة من غير ما يقرا ولا واحدة. ده:",["Automation bias","Human oversight سليم","Data leakage","Bounded autonomy"],
"المراجعة شكلية، فكأنها مش موجودة."],
["The decision layer: who decides",
"AI supports decisions. People authorize actions.",
FG(F_DEC,"A human before execution")+T_HA+P("<strong>Automation bias</strong>: believing the machine because it is a machine.")+P("The slide: confidence does not mean correctness. And accountability stays with people and institutions.")+H3("Operational intelligence")+P("Observe → interpret → coordinate → act and measure: the same idea in daily operation."),
"The GPS says turn into a street and you can see it is dug up. Believe your eyes.",
"\"The AI decided\" is no excuse. Someone authorized it.",
"A direct extension of the DSS in Lecture 09.",
"An operator approved 200 recommendations in an hour without reading one. This is:",["Automation bias","Proper human oversight","Data leakage","Bounded autonomy"],
"The review is a formality, so it might as well not exist."],0);

PT(["دورة حياة الـ AI",
"[[Deployment is a milestone, not the end.]]",
FG(F_ALC,"[[8]] مراحل")+UL(["[[Define]]: المشكلة ومقياس النجاح.","[[Monitor]]: الداتا بتتغير، والدقة بتقع ([[drift]]).","[[Review]]: ناس تبص على النتايج.","[[Improve or Retire]]: تصلحه أو توقفه."])+P("السلايد: [[monitoring]] مش معناه [[automatic retraining]]. الإنذار يجيب مراجعة، مش تدريب أوتوماتيك."),
"عربية جديدة: التسليم أول يوم، مش آخر يوم. فيه صيانة، ويوم هتبيعها.",
"[[Retire]] مش فشل. موديل قديم شغال غلط أخطر من مفيش.",
"زي [[lifecycle]] التحليل: دايرة.",
"كوبري جديد اتفتح ودقة موديل المرور وقعت. أول خطوة؟",["نسيبه يتعود","نمسح كل الداتا القديمة","نراجع السبب ونقرر نحسن ولا نوقف","نزود الـ confidence"],
"[[Monitor → Review → Improve or Retire]]."],
["The AI lifecycle",
"Deployment is a milestone, not the end.",
FG(F_ALC,"Eight stages")+UL(["<strong>Define</strong>: the problem and the measure of success.","<strong>Monitor</strong>: data changes and accuracy falls (drift).","<strong>Review</strong>: people look at the results.","<strong>Improve or retire</strong>: fix it or stop it."])+P("The slide: monitoring does not mean automatic retraining. An alert triggers a review, not an automatic train."),
"A new car: delivery is the first day, not the last. There is servicing, and one day you sell it.",
"Retiring is not failure. An old model that is wrong is more dangerous than none.",
"Like the analytics lifecycle: a circle.",
"A new bridge opened and the traffic model's accuracy fell. First step?",["Leave it to adapt","Delete all old data","Review the cause and decide to improve or stop","Raise the confidence"],
"Monitor → review → improve or retire."],2);

PT(["مسألة السعة: 58 حدث في الثانية",
"[[events × size]] للحجم، و [[rate × service time]] للي شغال في نفس اللحظة.",
P("المعطيات: [[5 million events/day]]، الحدث [[2 kB]]، الذروة [[10×]] المتوسط، والـ [[inference]] [[20 ms]].")+PC("volume   = 5,000,000 × 2 kB   = 10 GB/day\n30 days  = 10 × 30            = 300 GB (raw)\naverage  = 5,000,000 / 86,400 ≈ 58 events/s\npeak     = 57.87 × 10         ≈ 579 events/s\nin flight= 579 × 0.020        ≈ 11.6, so 12")+H3("الـ latency من الأول للآخر")+TB(["Step","ms"],[["Ingest","200"],["Process","300"],["Infer","20"],["Policy check","80"],["Deliver","200"],["Total","<strong>800</strong>"]])+P("السلايد: من غير [[overhead]] ومن غير مراجعة بشرية. و [[300 GB]] خام من غير [[replication]]: مع [[RF 3]] تبقى [[900 GB]].")+H3("تمرين محلول (من عندنا)")+P("[[8.64M events/day]]، [[5 kB]]، ذروة [[5×]]، [[40 ms]]:")+PC("8,640,000 × 5 kB  = 43.2 GB/day\n8,640,000 / 86,400 = 100/s\npeak = 500/s\n500 × 0.040 = 20 in flight"),
"كاشير بياخد 20 ثانية للزبون، وبيدخل 3 زباين في الدقيقة: عنده دايماً واحد. دي نفس المعادلة.",
"حول الـ [[ms]] لثواني قبل الضرب: [[20 ms = 0.02 s]].",
"قسمة تانية زي [[HDFS]] و [[NoSQL]]، بس الزمن هنا بالثانية.",
"لتقليل الـ 800 ms، تبدأ بإيه؟",["Infer (20)","Process (300)","Policy (80)","تغيير الموديل"],
"أكبر رقم. تسريع الـ [[inference]] للنص هيوفر [[10 ms]] بس."],
["The capacity problem: 58 events a second",
"events × size for volume, and rate × service time for how many run at once.",
P("Given: 5 million events a day, 2 kB each, a peak of 10× the average, and 20 ms inference.")+PC("volume   = 5,000,000 × 2 kB   = 10 GB/day\n30 days  = 10 × 30            = 300 GB (raw)\naverage  = 5,000,000 / 86,400 ≈ 58 events/s\npeak     = 57.87 × 10         ≈ 579 events/s\nin flight= 579 × 0.020        ≈ 11.6, so 12")+H3("End-to-end latency")+TB(["Step","ms"],[["Ingest","200"],["Process","300"],["Infer","20"],["Policy check","80"],["Deliver","200"],["Total","<strong>800</strong>"]])+P("The slide excludes overhead and human review. And 300 GB is raw, with no replication: RF 3 makes it 900 GB.")+H3("Solved exercise (ours)")+P("8.64M events a day, 5 kB, 5× peak, 40 ms:")+PC("8,640,000 × 5 kB  = 43.2 GB/day\n8,640,000 / 86,400 = 100/s\npeak = 500/s\n500 × 0.040 = 20 in flight"),
"A cashier takes 20 seconds a customer and 3 arrive a minute: there is always one being served. The same formula.",
"Convert ms to seconds before multiplying: 20 ms = 0.02 s.",
"Another division like HDFS and NoSQL, but here time is in seconds.",
"To cut the 800 ms, where do you start?",["Infer (20)","Process (300)","Policy (80)","Change the model"],
"The biggest number. Halving inference saves only 10 ms."],1);

PT(["الـ Intelligent Agents",
"[[goal + context + tools]]، وحلقة: [[Observe → Reason → Act → Evaluate]].",
FG(F_AG,"بيلف لحد ما يوصل للهدف")+P("السلايد: [[A model generates an output; an agent coordinates steps toward a goal.]]")+H3("Multi-agent")+T_AG+P("بيشتركوا في نفس الـ [[context]]. والسلايد بتحذر: استخدمه بس لو الفايدة تستاهل التعقيد.")+H3("Autonomous workflow")+FG(F_AW,"استقلال بحدود: فيه بوابة موافقة")+P("[[Bounded autonomy]]: مسموحله بحاجات معينة، والخطير محتاج موافقة."),
"مساعد شخصي قلتله \"احجزلي سفر لأسوان بأقل من 2000\". هيدور، يقارن، يرجعلك قبل الدفع.",
"[[Chatbot]] بيرد على سؤال مش بالضرورة [[agent]]. لازم هدف وأدوات وخطوات.",
"بيستخدم موديلات الجزء [[3]]، وبيقف عند بوابة الجزء [[4]].",
"أنهي واحد agent؟",["موديل بيرجع رقم السرعة","تقرير شهري","SQL query","نظام بيراقب الركن ويحجز ويتأكد إن الحجز تم"],
"ملاحظة، فعل، وتقييم نحو هدف."],
["Intelligent agents",
"goal + context + tools, in a loop: observe → reason → act → evaluate.",
FG(F_AG,"It loops until it reaches the goal")+P("The slide: \"A model generates an output; an agent coordinates steps toward a goal.\"")+H3("Multi-agent")+T_AG+P("They share the same context. The slide warns: use this only when the benefit justifies the complexity.")+H3("Autonomous workflow")+FG(F_AW,"Autonomy with limits: there is an approval gate")+P("<strong>Bounded autonomy</strong>: some actions are allowed, and risky ones need approval."),
"A personal assistant told \"book me a trip to Aswan under 2,000\". They search, compare, and come back to you before paying.",
"A chatbot that answers a question is not necessarily an agent. It needs a goal, tools and steps.",
"It uses part 3's models and stops at part 4's gate.",
"Which one is an agent?",["A model returning a speed","A monthly report","A SQL query","A system that watches parking, books, and confirms the booking"],
"Observation, action and evaluation toward a goal."],3);

PT(["المنصات: Fabric و Azure AI والباقي",
"[[Choose by workload, not popularity.]]",
H3("Microsoft Fabric")+T_FB+H3("Azure AI والـ RAG")+FG(F_RAG,"[[Retrieval-Augmented Generation]]")+P("بدل ما الموديل يجاوب من ذاكرته، بيدور في مستنداتك الأول ويجاوب منها. السلايد: [[supports grounding, not guaranteed correctness]].")+H3("مقارنة")+T_PF+H3("أنهي أداة؟")+DR("pf"),
"[[RAG]] = امتحان [[open book]]: بتفتح الكتاب، تلاقي الصفحة، وتكتب منها. ممكن برضه تفهمها غلط.",
"[[RAG]] مش بيدرب الموديل من جديد. الموديل زي ما هو، والسياق هو اللي بيتغير.",
"[[OneLake]] هو طبقة التخزين، و [[Data Engineering]] هو [[Spark]] اللي اتعلمته.",
"القوانين بتتغير كل أسبوع وعايز chatbot يجاوب بالأحدث. الأنسب؟",["RAG على المستندات","تدريب موديل من الصفر كل أسبوع","Clustering","Power BI"],
"حدث المستندات بس، والـ [[retrieval]] هيجيب الجديد."],
["The platforms: Fabric, Azure AI and others",
"Choose by workload, not popularity.",
H3("Microsoft Fabric")+T_FB+H3("Azure AI and RAG")+FG(F_RAG,"Retrieval-Augmented Generation")+P("Instead of answering from memory, the model first searches your documents and answers from them. The slide: it supports grounding, not guaranteed correctness.")+H3("Comparison")+T_PF+H3("Which tool?")+DR("pf"),
"RAG is an open-book exam: you open the book, find the page and write from it. You can still misread it.",
"RAG does not retrain the model. The model is unchanged; the context is what changes.",
"OneLake is the storage layer, and Data Engineering is the Spark you learned.",
"Regulations change weekly and you want a chatbot with the latest. Best fit?",["RAG over the documents","Training a model from scratch weekly","Clustering","Power BI"],
"Update the documents only, and retrieval brings the new text."],0);

PT(["مركزي ولا موزع، قواعد ولا AI",
"[[Edge]] للسرعة والخصوصية، والمركز للصورة الكاملة، والـ [[hybrid]] بينهم.",
T_CD+H3("Rule-based مقابل AI-enabled")+T_RB+P("السلايد: الاتنين يقدروا يعملوا [[automation]]. الفرق إن الـ [[AI]] محتاج كمان مراقبة أخطاء الموديل.")+H3("خدمة كاملة في 8 خطوات (تلخيصنا)")+PC("sense -> ingest -> store -> process\n-> predict -> recommend -> approve -> act & measure"),
"كاميرا بتعد العربيات عندها وتبعت رقم (edge)، بدل ما تبعت الفيديو كله للمركز.",
"[[Rule-based]] مش قديم ووحش. لو القاعدة واضحة ([[speed > 120]]) فهو أرخص وأسهل في التفسير.",
"نفس مبدأ [[data locality]]: قرب الحساب من الداتا.",
"فرامل طوارئ في عربية ذاتية القيادة. الموديل يشتغل فين؟",["في المركز","على العربية نفسها","في الـ data lake","في الـ warehouse"],
"مفيش وقت لرحلة شبكة، والشبكة ممكن تقطع."],
["Central or distributed, rules or AI",
"Edge for speed and privacy, the centre for the full picture, and hybrid between.",
T_CD+H3("Rule-based versus AI-enabled")+T_RB+P("The slide: both can automate. The difference is that AI also needs its model errors monitored.")+H3("A full service in 8 steps (our summary)")+PC("sense -> ingest -> store -> process\n-> predict -> recommend -> approve -> act & measure"),
"A camera counts cars itself and sends a number (edge), instead of sending all its video to the centre.",
"Rule-based is not old and bad. If the rule is clear (speed > 120) it is cheaper and easier to explain.",
"The data locality principle again: bring computing close to the data.",
"Emergency braking in a self-driving car. Where should the model run?",["In the centre","On the car itself","In the data lake","In the warehouse"],
"There is no time for a network trip, and the network may drop."],1);

PT(["الـ AI Governance والـ Responsible AI",
"[[A property of the whole system, not just the model.]]",
P("خمس ركايز: [[security, privacy, transparency, accountability, human oversight]].")+FG(F_PY,"الهرم من تحت: تكنولوجيا، لحد فوق: قيمة للناس")+TB(["Pillar","A question to ask"],[["Security","Who can change the model or data?"],["Privacy","Do we need this personal data?"],["Transparency","Can we explain the result?"],["Accountability","Who answers for a mistake?"],["Human oversight","Who can stop it?"]]),
"مستشفى فيها أحدث جهاز بس الممرض مش متدرب ومفيش حد مسؤول. الجهاز لوحده مش أمان.",
"موديل عادل على داتا منحازة = نظام منحاز. ماتبصش على الموديل لوحده.",
"نفس مبادئ [[Lecture 09]]، بس على مستوى المنظومة.",
"قاعدة الهرم في السلايد؟",["Trust","Public Value","Technology","People"],
"الترتيب: [[Technology, Data, Models, Governance, People, Trust, Public Value]]."],
["AI governance and responsible AI",
"A property of the whole system, not just the model.",
P("Five pillars: security, privacy, transparency, accountability, human oversight.")+FG(F_PY,"The pyramid runs from technology at the base to public value at the top")+TB(["Pillar","A question to ask"],[["Security","Who can change the model or data?"],["Privacy","Do we need this personal data?"],["Transparency","Can we explain the result?"],["Accountability","Who answers for a mistake?"],["Human oversight","Who can stop it?"]]),
"A hospital with the newest machine but an untrained nurse and nobody in charge. The machine alone is not safety.",
"A fair model on biased data is a biased system. Do not look at the model alone.",
"Lecture 09's principles, at the level of the whole system.",
"The base of the slide's pyramid?",["Trust","Public Value","Technology","People"],
"The order: technology, data, models, governance, people, trust, public value."],2);

PT(["النضج، الاتجاهات، والكورس كله في صورة",
"[[Reliable outcomes, not technology counts.]]",
T_MT+P("الاتجاهات: [[generative AI, agentic systems, digital twins, edge AI, bounded autonomy]].")+P("الوظايف: [[data engineer, big data engineer, data scientist, ML engineer, AI engineer, AI architect]].")+H3("خطوات المعمل")+P("[[Prepare → Validate → Process → Analyze → Evaluate → Document]]. السلايد: [[Build evidence before conclusions.]]")+H3("رحلة الكورس")+TB(["Lectures","Question answered"],[["1 and 2","What is big data? The 5 Vs"],["3","How do we collect it?"],["4 and 5","Where do we store it? Hadoop, HDFS"],["6 and 7","How do we process it? MapReduce, Spark"],["8","How do we store flexible data? NoSQL"],["9","How do we get decisions from it?"],["10","How does it all work as one service?"]]),
"مدرسة فيها 100 سبورة ذكية ومحدش بيعرف يستخدمها أقل نضج من مدرسة فيها 5 شغالين صح.",
"النضج مش عدد الأدوات اللي اشتريتها.",
"دي نهاية الخط: كل اللي فات بقى طبقة هنا.",
"مؤسسة بتتوقع الزحمة كويس بس التوقعات محدش بياخد بيها قرار. وقفت عند:",["Data Collection","Analytics","AI Ecosystems","Machine Learning"],
"ناقصها [[Decision Intelligence]]: تحويل التوقع لقرار."],
["Maturity, trends, and the whole course in one picture",
"Reliable outcomes, not technology counts.",
T_MT+P("Trends: generative AI, agentic systems, digital twins, edge AI, bounded autonomy.")+P("Careers: data engineer, big data engineer, data scientist, ML engineer, AI engineer, AI architect.")+H3("The lab workflow")+P("Prepare → validate → process → analyze → evaluate → document. The slide: \"Build evidence before conclusions.\"")+H3("The course's journey")+TB(["Lectures","Question answered"],[["1 and 2","What is big data? The 5 Vs"],["3","How do we collect it?"],["4 and 5","Where do we store it? Hadoop, HDFS"],["6 and 7","How do we process it? MapReduce, Spark"],["8","How do we store flexible data? NoSQL"],["9","How do we get decisions from it?"],["10","How does it all work as one service?"]]),
"A school with 100 smart boards nobody can use is less mature than one with 5 used well.",
"Maturity is not the number of tools you bought.",
"The end of the line: everything before is now a layer here.",
"An organisation predicts congestion well but nobody decides anything from it. It stopped at:",["Data Collection","Analytics","AI Ecosystems","Machine Learning"],
"It lacks decision intelligence: turning a prediction into a decision."],3);

const LECTURE=EX({key:"big-data/10",title:"Big Data - Lecture 10",course:CRS,number:10,
meta:META("Lecture 10","AI-Enabled Data Ecosystems","Lec_10_Intro_to_BD (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
me:DQ([{v:"M",label:"AI model"},{v:"E",label:"AI ecosystem"}],[
["بيصنف صورة: عربية ولا أتوبيس","Classifies a picture as car or bus","M","مهمة واحدة.","One task."],
["سياسات وملكية ورقابة","Policies, ownership and oversight","E","حوكمة منظومة.","Governance of a system."],
["Training و inference و evaluation","Training, inference, evaluation","M","عمليات الموديل.","A model's operations."],
["وقت الرحلة على المواطن قل","Citizens' trips became shorter","E","أثر الخدمة.","The service's outcome."],
["Integration و recovery","Integration and recovery","E","تشغيل خدمة كاملة.","Running a whole service."]]),
ly:DQ([{v:"S",label:"Storage"},{v:"P",label:"Processing"},{v:"A",label:"AI"},{v:"D",label:"Decision"},{v:"V",label:"Value"}],[
["Join بين GPS والكاميرات بـ Spark","Joining GPS and camera data with Spark","P","تنظيف ودمج.","Cleaning and joining."],
["أرشيف 5 سنين على HDFS","Five years of history on HDFS","S","[[data lake]].","A data lake."],
["توقع السرعة بعد 30 دقيقة","Predicting speed 30 minutes ahead","A","[[ML]].","ML."],
["مراجعة المشغل قبل التنفيذ","The operator reviews before execution","D","تصريح.","Authorization."],
["زمن الإسعاف قل 3 دقايق","Ambulances arrive 3 minutes sooner","V","نتيجة مقاسة.","A measured outcome."]]),
pf:DQ([{v:"L",label:"OneLake"},{v:"F",label:"Data Factory"},{v:"B",label:"Power BI"},{v:"R",label:"RAG"}],[
["شات بيجاوب من لوائح البلدية","A chat that answers from city regulations","R","[[retrieval]] الأول.","Retrieval first."],
["نقل الداتا كل ليلة من 10 مصادر","Moving data nightly from 10 sources","F","[[ingest & orchestrate]].","Ingest and orchestrate."],
["لوحة للمحافظ","A dashboard for the governor","B","عرض.","Presentation."],
["مكان واحد لكل الداتا","One place for all data","L","[[unified logical data lake]].","A unified logical data lake."]])},
final:FQ([
["p1","الـ ecosystem بيوصل:","An ecosystem connects:",["موديلات بس|Only models","قدرات في خدمة واحدة|Capabilities into one service","أجهزة بس|Only hardware","فرق البرمجة|Coding teams"],1,"نص السلايد.","The slide's words."],
["p2","الـ governance مكانها:","Governance sits:",["على كل الطبقات|Across all layers","في الـ AI بس|Only in AI","فوق الـ Value|Above value","في الـ storage بس|Only in storage"],0,"مش طبقة لوحدها.","It is not a layer of its own."],
["p2","متوسط 24, 30, 18:","The mean of 24, 30, 18:",["26","22","24","30"],2,IC("72 / 3")+".","72 / 3."],
["p3","تقسيم داتا زمنية:","Splitting time data:",["عشوائي|At random","التدريب على الأحدث|Train on the newest","من غير test|With no test","بترتيب الزمن|In time order"],3,"عشان مايشوفش المستقبل.","So it never sees the future."],
["p4","مين بيصرح بالتنفيذ؟","Who authorizes the action?",["People","AI","Agents","Dashboard"],0,"[[People authorize actions]].","People authorize actions."],
["p5","آخر مرحلة في دورة حياة الـ AI:","The last stage of the AI lifecycle:",["Deploy","Monitor","Improve or retire","Train"],2,"الـ [[deploy]] رقم [[5]].","Deploy is number 5."],
["p6","864,000 حدث في اليوم. المتوسط في الثانية؟","864,000 events a day: the average per second?",["10","100","36","864"],0,IC("864,000 / 86,400")+".","864,000 / 86,400."],
["p6","200 طلب/ث و 50 ms. كام شغال مع بعض؟","200 requests/s at 50 ms: how many in flight?",["4","100","40","10"],3,IC("200 × 0.05")+".","200 × 0.05."],
["p7","Agent = هدف + سياق +:","Agent = goal + context +:",["labels","tools","shards","charts"],1,"أدوات ينفذ بيها.","Tools to act with."],
["p7","Bounded autonomy يعني:","Bounded autonomy means:",["من غير AI|No AI","حرية كاملة|Full freedom","استقلال بحدود وموافقات|Autonomy with limits and approvals","جهاز واحد|One machine"],2,"فيه بوابات.","There are gates."],
["p8","RAG بيضمن صحة الإجابة؟","Does RAG guarantee a correct answer?",["لأ، بيدعم الاستناد لمصدر بس|No, it only supports grounding","آه دايماً|Yes, always","لو الموديل كبير|If the model is large","لو الداتا في OneLake|If data is in OneLake"],0,"لسه محتاج مراجعة.","It still needs review."],
["p9","الشبكة قطعت، أنهي تصميم يكمل؟","The network drops. Which design carries on?",["Centralized","ولا واحد|None","Data warehouse","Distributed edge"],3,"الحساب محلي.","It computes locally."],
["p10","قمة هرم Responsible AI:","The top of the Responsible AI pyramid:",["Models","Public Value","Governance","Technology"],1,"وتحتها [[Trust]].","Trust is just below."],
["p11","بعد Machine Learning في سلم النضج:","After Machine Learning on the maturity ladder:",["Analytics","AI Ecosystems","Artificial Intelligence","Data Collection"],2,"وبعدها [[Decision Intelligence]].","Then decision intelligence."]]),
keyPoints:{ar:["[[Model]] مهمة · [[Ecosystem]] خدمة كاملة.","[[7]] طبقات: [[Data, Storage, Processing, Analytics, AI, Decision, Value]].","[[AI supports. People authorize.]]","[[Deployment]] محطة مش نهاية.","[[in flight = rate × service time]].","[[Agent = goal + context + tools]].","[[RAG]] بيستند لمصدر، مش بيضمن الصحة.","[[Edge]] أسرع · [[Central]] أسهل إدارة."],
en:["Model = a task · ecosystem = a whole service.","7 layers: data, storage, processing, analytics, AI, decision, value.","AI supports. People authorize.","Deployment is a milestone, not the end.","in flight = rate × service time.","Agent = goal + context + tools.","RAG grounds an answer; it does not guarantee it.","Edge is faster · central is easier to manage."]},
glossary:[["AI ecosystem","قدرات متوصلة في خدمة","Capabilities connected into a service"],["Baseline","حل بسيط تقارن بيه","A simple solution to compare with"],["Data leakage","الموديل شاف معلومة من المستقبل","The model saw future information"],["Drift","الداتا اتغيرت والدقة وقعت","Data changed and accuracy fell"],["Inference","استخدام الموديل بعد التدريب","Using a trained model"],["Agent","بينسق خطوات لهدف","Coordinates steps toward a goal"],["Bounded autonomy","استقلال بحدود","Autonomy with limits"],["Automation bias","تصديق الآلة من غير مراجعة","Trusting the machine unchecked"],["RAG","يدور الأول وبعدين يجاوب","Retrieve first, then answer"],["Grounding","ربط الإجابة بمصدر","Tying an answer to a source"],["OneLake","الـ data lake الموحد في Fabric","Fabric's unified data lake"],["Edge AI","الموديل على الجهاز نفسه","The model runs on the device"],["Decision intelligence","تحويل التوقع لقرار","Turning predictions into decisions"]],
tables:[{title:{ar:"أرقام المسألة",en:"The worked numbers"},head:{ar:["الحاجة","القيمة"],en:["Item","Value"]},en:[0,1],rows:[["Daily volume","10 GB"],["30 days raw","300 GB"],["Average rate","58 / s"],["Peak rate","579 / s"],["In flight","12"],["End-to-end latency","800 ms"]]}]
});
