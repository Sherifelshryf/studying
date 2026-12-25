/* Big Data (INF3101) · Lecture 09 · Big Data Analytics. Source: Lec_09_Intro_to_BD.pdf (INF3101, Dr. Mohammed Al-Gunaid, ECU; 40 image-only slides). */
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
const F_VC=FL([["Data|raw numbers","Information|organised","*Insight|meaning","Action|decision","Impact|value"]],"The value chain",112);
const F_LC=FL([["1 Collection","2 Preparation","3 Analysis","4 Insight"],["5 Decision","6 Action","*7 Value|then back to 1"]],"The analytics lifecycle");
const T_4T=TB(["Type","Question","Techniques","City example"],[["Descriptive","What happened?","Aggregation, visualization, reports","12.4M vehicles this month"],["Diagnostic","Why did it happen?","Drill-down, correlation, root cause","A concert caused the jam"],["Predictive","What will happen?","ML, statistical models","Peak at 5 to 7 PM"],["Prescriptive","What should we do?","Optimization, simulation, AI","Extend green by 20 s"]]);
const F_PYR=FL([["*Prescriptive|What should we do?"],["Predictive|What will happen?"],["Diagnostic|Why?"],["Descriptive|What happened?"]],"Value and complexity rise upward",210).replace(/<path[^>]*marker-end[^>]*>/g,"").replace(/<line[^>]*marker-end[^>]*>/g,"");
const T_DB=TB(["KPI","Value","Change"],[["Vehicles","12.4M","+8%"],["Parking occupancy","68%",""],["Incidents","1,320","−12%"],["Air quality (AQI)","42","−18%"]]);
const T_CAUSE=TB(["Factor","Change"],[["Accidents","+35%"],["Events","+30%"],["Construction","+25%"],["Peak hours","+20%"],["Bad weather","+15%"]]);
const T_PM=TB(["Family","Predicts","Algorithms"],[["Regression","A number","Linear regression, trees"],["Classification","A class","Logistic regression, random forest"],["Time series","The next values","ARIMA, Prophet, LSTM"],["Deep learning","Complex patterns","Neural networks"]]);
const T_SC=TB(["Scenario","Time (min)","Fuel (L)","CO₂ (kg)","Slide's label"],[["Current","18","1,250","3,200",""],["A: adjust signals","12","980","2,450","Good"],["B: reroute","14","1,050","2,700","Better (?)"],["C: both","6","720","1,800","Best"]]);
const F_WF=FL([["1 Sources","2 Collection","3 Preparation","4 Analytics"],["5 Machine learning","6 Visualization","7 Decision support","*8 Action"]],"The analytics workflow");
const T_DQ=TB(["Problem","Before","After","How"],[["Missing","NULL, N/A","78, 72","Fill with a sensible value"],["Duplicate","Same row twice","One row","Remove"],["Invalid","−5 or 130 km/h","Corrected","Domain rules"],["Inconsistent","Mixed date formats","One format","Standardize"]]);
const T_ML=TB(["Model","Example","Algorithms"],[["Classification","Congested or not","Logistic regression, random forest"],["Regression","Speed in 30 min","Linear regression"],["Clustering","Similar districts","K-Means, DBSCAN"],["Time series","Tomorrow's traffic","ARIMA, LSTM"],["Anomaly detection","A broken sensor","Isolation Forest, Autoencoders"],["Recommendation","Best route for you","Collaborative filtering"]]);
const T_CHT=TB(["Chart","Shows"],[["Line","A trend over time"],["Bar","A comparison between categories"],["Pie / donut","Parts of a whole"],["Map","Location"],["Heat map","Density"],["KPI card","One number that matters"]]);
const T_DSS=TB(["Type","Built on"],[["Model-driven","Mathematical models, simulation"],["Data-driven","Large historical datasets"],["Knowledge-driven","Expert rules"],["Hybrid","A mix of them"]]);
const F_DSS=FL([["Inputs|data + models","*DSS engine","Options","Human decides","Action"]],"A decision support system",112);
const F_PLT=FL([["Sources|cameras, IoT, GPS"],["Storage|lake, warehouse"],["*Analytics & processing|Spark, Databricks, Fabric"],["Visualization|Power BI"],["Decision support"],["Outcomes"]],"Platform layers",210);
const F_RT=FL([["Sensors","Kafka / Event Hubs","*Spark streaming","Alerts + dashboards"]],"Real-time analytics");
const T_BR=TB(["","Batch","Real-time"],[["Data","Stored, historical","As it is generated"],["Latency","Minutes to hours","Milliseconds to seconds"],["Use","Monthly report","Accident alert"]]);
const T_C1=TB(["Traffic case study","Before","Result"],[["Vehicles","2.4M, +40% from 2019 to 2025","Congestion −32%"],["Average trip","35 min","Travel time −25%"],["Transport share of CO₂","28%","Emissions −18%"],["Satisfaction","","+40%"]]);
const T_C2=TB(["Smart parking","Before","Result"],[["Search time","8 to 15 min","−40%"],["Traffic that is just searching","30%",""],["Extra emissions","12%","−25%"],["Utilization","","+15%"],["Model","","Accuracy 92%, MAE 4.8%, RMSE 6.2%"]]);
const T_KPI=TB(["Area","Example KPI","Result"],[["Mobility","Congestion","−32%"],["Environment","CO₂","−25%"],["Safety","Response time","40% faster"],["Citizen service","Satisfaction","+28%"],["Operations","Cost","−20%"]]);
const T_GOV=TB(["","Governance","Privacy","Security","Ethics"],[["Asks","Who owns it, by what rules?","Whose personal data is it?","Who could break in?","Should we do it at all?"],["Tools","Policies, roles, audits, quality","Consent, anonymization, masking","TLS, encryption, IAM, MFA, SIEM","Fairness checks, human oversight"]]);
const T_RAI=TB(["Principle","Means"],[["Fairness","No group is treated worse"],["Privacy","Personal data protected"],["Transparency","Decisions can be explained"],["Reliability","Works safely and consistently"],["Accountability","A named person answers"],["Human-centered","People stay in control"]]);
const T_CAR=TB(["Role","Main work"],[["Data analyst","Reports, answers questions"],["BI analyst","Dashboards"],["Data engineer","Pipelines"],["Big data engineer","Spark, Hadoop at scale"],["Data scientist","Models and experiments"],["ML engineer","Puts models in production"],["AI engineer","Builds AI applications"]]);

PT(["من الداتا للقيمة",
"[[Data alone has no value.]] القيمة بتيجي لما حد ياخد قرار.",
FG(F_VC,"سلسلة القيمة")+P("التعريف: [[Big Data Analytics is the process of examining large and complex datasets to discover patterns, trends, relationships, and actionable insights that support smarter decisions.]]")+TB(["Stage","Traffic example (ours)"],[["Data","42, 38, 12, 9"],["Information","Average speed on A12 fell from 40 to 10"],["Insight","It falls every Thursday at 5 PM"],["Action","Longer green on Thursdays"],["Impact","The trip is 10 minutes shorter"]])+P("بتشوفها كل يوم: [[Netflix]] يرشح، [[Google]] يرتب، [[Amazon]] يقترح، [[Uber]] يسعر."),
"ميزان الحرارة بيقول 39 (data). ده سخونية (information). بقالها يومين مع كحة (insight). روح للدكتور (action).",
"[[Information]] مش [[insight]]. الأولى \"حصل إيه\"، والتانية \"وده معناه إيه\".",
"المحاضرات اللي فاتت خزنت وعالجت. دي بتجاوب: وبعدين؟",
"\"المبيعات بتقل 20% في كل أسبوع امتحانات.\" دي إيه؟",["Data","Insight","Action","Impact"],
"نمط ليه معنى تقدر تبني عليه قرار. القرار نفسه لسه ماتخدش."],
["From data to value",
"Data alone has no value. Value comes when someone decides.",
FG(F_VC,"The value chain")+P("Definition: <strong>Big Data Analytics is the process of examining large and complex datasets to discover patterns, trends, relationships, and actionable insights that support smarter decisions.</strong>")+TB(["Stage","Traffic example (ours)"],[["Data","42, 38, 12, 9"],["Information","Average speed on A12 fell from 40 to 10"],["Insight","It falls every Thursday at 5 PM"],["Action","Longer green on Thursdays"],["Impact","The trip is 10 minutes shorter"]])+P("You see it daily: Netflix recommends, Google ranks, Amazon suggests, Uber sets prices."),
"The thermometer says 39 (data). That is a fever (information). It has lasted two days with a cough (insight). See a doctor (action).",
"Information is not insight. The first is \"what happened\"; the second is \"what that means\".",
"Earlier lectures stored and processed. This one answers: and then what?",
"\"Sales drop 20% in every exam week.\" What is this?",["Data","Insight","Action","Impact"],
"A meaningful pattern you can base a decision on. The decision itself has not been made."],1);

PT(["الـ Lifecycle والـ Workflow",
"دورة، مش خط: القيمة بترجع تولد داتا جديدة.",
FG(F_LC,"[[7]] مراحل دايرة")+FG(F_WF,"الـ [[workflow]] التفصيلي: [[8]] خطوات")+P("الـ [[lifecycle]] بيقولك ليه، والـ [[workflow]] بيقولك بأنهي أدوات."),
"بتذاكر، تمتحن، تشوف غلطك، تغير طريقتك، وتذاكر تاني.",
"السهم الأخير مهم: من غير قياس الـ [[action]] مش هتعرف هي نفعت ولا لأ.",
"أول أربع خطوات فيها هي محاضرات الـ [[acquisition]] والـ [[storage]] والـ [[processing]].",
"المدينة غيرت الإشارات وخلصت على كده. إيه اللي ناقص؟",["Data collection جديدة تقيس الأثر","Data preparation","Machine learning","مفيش"],
"الدورة لازم تتقفل: قيس وارجع للأول."],
["The lifecycle and the workflow",
"A cycle, not a line: value produces new data.",
FG(F_LC,"Seven stages in a loop")+FG(F_WF,"The detailed workflow in 8 steps")+P("The lifecycle says why; the workflow says with which tools."),
"You study, sit the exam, see your mistakes, change your method, and study again.",
"The last arrow matters: without measuring the action you never learn whether it worked.",
"Its first four steps are the acquisition, storage and processing lectures.",
"The city changed its signals and stopped there. What is missing?",["New data collection to measure the effect","Data preparation","Machine learning","Nothing"],
"The loop must close: measure and go round again."],0);

PT(["الأنواع الأربعة: أهم جدول في المحاضرة",
"[[What happened? Why? What will happen? What should we do?]]",
FG(F_PYR,"كل ما تطلع: قيمة أكتر وصعوبة أكتر")+T_4T+H3("أنهي نوع؟")+DR("four"),
"الدكتور: حرارتك 39 (descriptive)، عندك التهاب (diagnostic)، هتعلى بالليل (predictive)، خد المضاد ده (prescriptive).",
"[[Predictive]] بيقول هيحصل إيه وبس. أول ما يقول \"اعمل كذا\" بقى [[prescriptive]].",
"كل نوع فيهم ليه جزء لوحده جاي.",
"\"لو ماعملناش حاجة، الشارع هيقف الساعة 6 باحتمال 87%.\" ده:",["Descriptive","Diagnostic","Predictive","Prescriptive"],
"توقع باحتمال، من غير توصية."],
["The four types: the lecture's key table",
"What happened? Why? What will happen? What should we do?",
FG(F_PYR,"Going up: more value, more difficulty")+T_4T+H3("Which type?")+DR("four"),
"The doctor: your temperature is 39 (descriptive), you have an infection (diagnostic), it will rise tonight (predictive), take this antibiotic (prescriptive).",
"Predictive says only what will happen. The moment it says \"do this\", it is prescriptive.",
"Each type has its own part coming up.",
"\"If we do nothing, the road will jam at 6 with 87% probability.\" This is:",["Descriptive","Diagnostic","Predictive","Prescriptive"],
"A forecast with a probability and no recommendation."],2);

PT(["الـ Descriptive: إيه اللي حصل",
"تلخيص الماضي في أرقام ورسومات.",
P("التقنيات: [[aggregation, grouping, trend analysis, visualization, reporting]].")+H3("لوحة المدينة في السلايد")+T_DB+P("بـ [[Spark SQL]] ده كله "+IC("GROUP BY")+" و "+IC("COUNT / AVG")+"."),
"كشف حساب الموبايل: كام دقيقة وكام جيجا. مابيقولش ليه.",
"حوادث [[−12%]] مش معناها إن خطتك نجحت. ده وصف بس، السبب محتاج [[diagnostic]].",
"أول درجة في الهرم.",
"أنهي سؤال descriptive؟",["ليه الحوادث زادت؟","كام حادثة الشهر ده؟","كام حادثة الشهر الجاي؟","نحط كاميرا فين؟"],
"عد على حاجة حصلت."],
["Descriptive: what happened",
"The past, summed up in numbers and charts.",
P("Techniques: aggregation, grouping, trend analysis, visualization, reporting.")+H3("The slide's city dashboard")+T_DB+P("In Spark SQL all of this is "+IC("GROUP BY")+" with "+IC("COUNT / AVG")+"."),
"Your phone bill: how many minutes and gigabytes. It does not say why.",
"Incidents at −12% does not prove your plan worked. This only describes; the cause needs diagnostics.",
"The first step of the pyramid.",
"Which question is descriptive?",["Why did accidents rise?","How many accidents this month?","How many next month?","Where should we put a camera?"],
"It counts something that already happened."],1);

PT(["الـ Diagnostic: ليه حصل",
"[[Drill-down, correlation, comparison, root cause]].",
P("مثال [[1]]: الازدحام زاد [[20%]] (من [[18]] لـ [[22]] دقيقة: "+IC("(22 − 18) / 18 = 22%")+"، والسلايد مقرباها). العوامل:")+T_CAUSE+P("مثال [[2]]: طريق الملك فهد زاد [[65%]]، من [[18]] لـ [[47]] دقيقة، ومن [[12,000]] لـ [[32,000]] عربية في الساعة. السبب: حفلة [[75,000]] شخص. الارتباط "+IC("r = 0.82")+".")+P("ملحوظة: [[18]] لـ [[47]] زيادة "+IC("(47 − 18) / 18 = 161%")+"، والعربيات "+IC("167%")+". يعني الـ [[65%]] مش طالعة من الأرقام دي، والسلايد مش موضح بتقيس إيه.")+P("[[Drill-down]]: مدينة ← حي ← وقت ← حدث.")+H3("Correlation مش Causation")+P("[[r]] من [[−1]] لـ [[+1]]. [[0.82]] ارتباط قوي، بس مش دليل سببية لوحده."),
"الآيس كريم والغرق بيزيدوا مع بعض. الآيس كريم مش بيغرق حد. الصيف هو السبب.",
"اللي طول عمره بييجي: [[correlation ≠ causation]]. لازم سبب منطقي أو تجربة.",
"الـ [[descriptive]] قالك زاد. هنا بتحفر.",
"r = −0.9 بين المطر وسرعة العربيات. ده معناه:",["مفيش علاقة","المطر بيزود السرعة","غلط في الحساب","علاقة قوية عكسية"],
"القوة في الرقم، والاتجاه في الإشارة."],
["Diagnostic: why it happened",
"Drill-down, correlation, comparison, root cause.",
P("Example 1: congestion rose 20% (18 to 22 minutes; (22 − 18) / 18 = 22%, which the slide rounds). The factors:")+T_CAUSE+P("Example 2: King Fahd Road rose 65%, from 18 to 47 minutes and from 12,000 to 32,000 vehicles an hour. The cause: a concert with 75,000 people. The correlation is r = 0.82.")+P("Note: 18 to 47 is a rise of (47 − 18) / 18 = 161%, and vehicles rose 167%. So the 65% does not come from these numbers, and the slide does not say what it measures.")+P("Drill-down: city → district → time → event.")+H3("Correlation is not causation")+P("r runs from −1 to +1. 0.82 is strong, but on its own it does not prove cause."),
"Ice cream sales and drownings rise together. Ice cream drowns nobody. Summer is the cause.",
"The perennial exam point: correlation ≠ causation. You need a logical cause or an experiment.",
"Descriptive told you it rose. Here you dig.",
"r = −0.9 between rain and vehicle speed. This means:",["No relationship","Rain raises speed","A calculation error","A strong inverse relationship"],
"Strength is in the number, direction in the sign."],3);

PT(["الـ Predictive: إيه اللي هيحصل",
"[[Probabilities, not certainties.]]",
T_PM+P("مثال السلايد: الذروة المتوقعة [[18,200 vehicles/h]] من [[5]] لـ [[7 PM]]، خطر [[high]]، والثقة [[87%]].")+P("موديل المرور [[LSTM]] متدرب على سنتين، ودقته [[92%]].")+OL(["داتا تاريخية.","تدريب موديل.","تقييم على داتا ماشافهاش.","توقع مع نسبة ثقة."]),
"نشرة الجو: 80% مطر. مش وعد، بس هتاخد شمسية.",
"[[87% confidence]] مش معناها إنه صح. معناها إنه ممكن يغلط، وخطتك لازم تستحمل ده.",
"الموديلات دي هي كورس [[Machine Learning]]، ونسختها الموزعة [[MLlib]].",
"توقع عدد العربيات بكرة الساعة 5 من سنتين قراءات. الأنسب؟",["Time series","Clustering","Classification","Drill-down"],
"قيم مترتبة بالزمن وعايز اللي بعدها. مثلاً [[LSTM]] أو [[ARIMA]]."],
["Predictive: what will happen",
"Probabilities, not certainties.",
T_PM+P("The slide's example: a predicted peak of 18,200 vehicles an hour from 5 to 7 PM, high risk, confidence 87%.")+P("The traffic LSTM was trained on two years of data, with 92% accuracy.")+OL(["Historical data.","Train a model.","Evaluate on data it has not seen.","Predict, with a confidence level."]),
"The forecast says 80% rain. Not a promise, but you take an umbrella.",
"87% confidence does not mean it is right. It means it can be wrong, and your plan must survive that.",
"These models are your Machine Learning course, and MLlib is their distributed version.",
"Predict tomorrow's 5 PM vehicle count from two years of readings. Best fit?",["Time series","Clustering","Classification","Drill-down"],
"Values ordered in time, and you want the next. For example LSTM or ARIMA."],0);

PT(["الـ Prescriptive: نعمل إيه",
"محرك [[optimization]] بيقارن سيناريوهات ويرشح الأحسن.",
FG(FL([["History + predictions","Rules + constraints","*Optimization engine","Recommended action"]],"Prescriptive analytics"),"المدخلات للمخرج")+P("مثال: إشارة ذكية تزود الأخضر [[20]] ثانية. التأخير من [[18]] لـ [[6]] دقايق، وقت السفر [[−32%]]، الانبعاثات [[−18%]]، التدفق [[+25%]].")+T_SC+P("ملحوظة مهمة: السلايد كاتبة [[B]] \"[[Better]]\" بعد [[A]] \"[[Good]]\". بس [[A]] أحسن من [[B]] في التلات أرقام:")+PC("time   12 < 14\nfuel   980 < 1,050\nCO2    2,450 < 2,700")+P("لو جه سؤال بالأرقام، الترتيب: [[C, A, B]].")+P("الـ [[constraints]] زي: ميزانية، أمان المشاة، أقل وقت أخضر."),
"[[Google Maps]] مش بس بيقول زحمة. بيقولك لف يمين، وهتوفر 7 دقايق.",
"أحسن حل رياضياً ممكن يخالف قاعدة. لو نسيت الـ [[constraint]]، المحرك هيرشح حاجة ماتنفعش.",
"بيستخدم توقعات الـ [[predictive]] كمدخل.",
"من الجدول، لو C ممنوعة، تختار إيه؟",["B لأنها Better","الوضع الحالي","A لأن أرقامها أقل من B","الاتنين زي بعض"],
"الحكم للأرقام: وقت ووقود و [[CO₂]] أقل."],
["Prescriptive: what should we do",
"An optimization engine compares scenarios and recommends the best.",
FG(FL([["History + predictions","Rules + constraints","*Optimization engine","Recommended action"]],"Prescriptive analytics"),"From inputs to output")+P("Example: an adaptive signal extends green by 20 seconds. Delay falls from 18 to 6 minutes, travel time −32%, emissions −18%, flow +25%.")+T_SC+P("An important note: the slide labels B \"Better\" after A \"Good\". But A beats B on all three numbers: 12 < 14, 980 < 1,050, 2,450 < 2,700. If a question uses the numbers, the order is C, A, B.")+P("Constraints include budget, pedestrian safety, and a minimum green time."),
"Google Maps does not only say there is traffic. It says turn right and save 7 minutes.",
"The mathematically best answer may break a rule. Forget a constraint and the engine recommends something unusable.",
"It takes the predictive forecasts as input.",
"From the table, if C is not allowed, which do you choose?",["B, since it is \"Better\"","The current setup","A, since its numbers are lower than B's","They are equal"],
"The numbers decide: less time, fuel and CO₂."],2);

PT(["الـ Data Preparation",
"[[Garbage in, garbage out.]]",
P("المراحل: [[Collect → Clean → Transform → Integrate → Validate → Analytics-ready]].")+T_DQ+TB(["Tool family","Examples"],[["Processing","Spark, Pandas, SQL"],["ETL","Informatica, Talend"],["Quality","Great Expectations"]])+H3("أنهي مشكلة؟")+DR("dq"),
"عصير من برتقان معفن: أحسن خلاط في الدنيا مش هينقذه.",
"[[NULL]] مش صفر. لو حطيت صفر مكان سرعة ناقصة، المتوسط هينزل بالكدب.",
"في [[Lab 1]] عملنا [[profiling]] عشان نلاقي المشاكل دي، وهنا بنحلها.",
"سرعة = 400 km/h في شارع جانبي. دي مشكلة إيه؟",["Missing","Duplicate","Inconsistent format","Invalid"],
"قيمة موجودة وشكلها سليم، بس مستحيلة حسب [[domain rules]]."],
["Data preparation",
"Garbage in, garbage out.",
P("Stages: collect → clean → transform → integrate → validate → analytics-ready.")+T_DQ+TB(["Tool family","Examples"],[["Processing","Spark, Pandas, SQL"],["ETL","Informatica, Talend"],["Quality","Great Expectations"]])+H3("Which problem?")+DR("dq"),
"Juice from rotten oranges: the best blender in the world will not save it.",
"NULL is not zero. Put zero in place of a missing speed and the average falsely drops.",
"Lab 1 used profiling to find these problems; here we fix them.",
"Speed = 400 km/h on a side street. What kind of problem?",["Missing","Duplicate","Inconsistent format","Invalid"],
"The value exists and is well formed, but impossible under domain rules."],3);

PT(["الـ Machine Learning في التحليل",
"[[ML is a subset of AI]]: يتعلم من الداتا بدل ما تكتبله القواعد.",
TB(["Learning type","Data"],[["Supervised","With labels"],["Unsupervised","No labels"],["Semi-supervised","A few labels"],["Reinforcement","Reward and penalty"]])+T_ML,
"تعلم عيل: توريه صور باسمها (supervised)، تسيبه يفرز لعب بشكلها (unsupervised)، أو تكافئه لما يصيب (reinforcement).",
"[[Clustering]] مش [[classification]]. الأول مفيهوش إجابة صح متعلمة عليها.",
"بيخدم الـ [[predictive]] أساساً، و [[anomaly detection]] بيخدم الـ [[diagnostic]].",
"عايز تكتشف حساس بيبعت قراءات غريبة ومفيش labels. الأنسب؟",["Linear regression","Isolation Forest","Logistic regression","ARIMA"],
"[[anomaly detection]] من غير [[labels]]."],
["Machine learning in analytics",
"ML is a subset of AI: it learns from data instead of being given rules.",
TB(["Learning type","Data"],[["Supervised","With labels"],["Unsupervised","No labels"],["Semi-supervised","A few labels"],["Reinforcement","Reward and penalty"]])+T_ML,
"Teaching a child: show named pictures (supervised), let them sort toys by look (unsupervised), or reward a right move (reinforcement).",
"Clustering is not classification. The first has no right answer to learn from.",
"It mainly serves predictive analytics, and anomaly detection serves diagnostics.",
"You want to catch a sensor sending odd readings, with no labels. Best fit?",["Linear regression","Isolation Forest","Logistic regression","ARIMA"],
"Anomaly detection without labels."],1);

PT(["الـ Visualization والـ BI",
"الرسمة الصح بتجاوب السؤال في ثانية.",
T_CHT+P("الأدوات: [[Power BI, Tableau, Apache Superset, Grafana]]. و [[Power BI]] فيه [[KPI cards, slicers, drill-down]] وبيتوصل بمصادر كتير.")+TB(["Do","Avoid"],[["One message per chart","Too many colours"],["Clear titles and units","Pie with 12 slices"],["Start bar axes at zero","Cut axes that exaggerate"],["Design for the audience","3-D effects"]])+H3("أنهي رسمة؟")+DR("chart"),
"لوحة العربية: سرعة وبنزين وحرارة. مش كتالوج الموتور.",
"[[Dashboard]] فيها 30 رسمة محدش هيقراها. الكتير بيخبي المهم.",
"دي وش الـ [[descriptive]] اللي المدير بيشوفه.",
"عايز توضح إن الزحمة بتزيد من يناير لديسمبر. تستخدم:",["Line","Pie","Heat map","KPI card"],
"اتجاه مع الزمن = خط."],
["Visualization and BI",
"The right chart answers the question in a second.",
T_CHT+P("Tools: Power BI, Tableau, Apache Superset, Grafana. Power BI has KPI cards, slicers and drill-down, and connects to many sources.")+TB(["Do","Avoid"],[["One message per chart","Too many colours"],["Clear titles and units","Pie with 12 slices"],["Start bar axes at zero","Cut axes that exaggerate"],["Design for the audience","3-D effects"]])+H3("Which chart?")+DR("chart"),
"A car's dashboard: speed, fuel, temperature. Not the engine manual.",
"Nobody reads a dashboard with 30 charts. Too much hides what matters.",
"This is the face of descriptive analytics that a manager sees.",
"You want to show congestion rising from January to December. Use a:",["Line","Pie","Heat map","KPI card"],
"A trend over time is a line."],0);

PT(["الـ Decision Support Systems والمنصات",
"النظام يقترح، والبني آدم يقرر.",
FG(F_DSS,"الإنسان جوه الحلقة")+T_DSS+FG(F_PLT,"طبقات منصة التحليل")+P("مكان [[Spark]]: طبقة المعالجة. مكان [[Power BI]]: العرض. و [[Microsoft Fabric]] و [[Databricks]] بيجمعوا أكتر من طبقة."),
"[[GPS]]: يعرض تلات طرق ووقت كل واحد. أنت اللي بتلف الدركسيون.",
"[[DSS]] مش نظام بينفذ لوحده. كلمة [[support]] هي الفرق.",
"مخرجات الـ [[prescriptive]] هي اللي بتتعرض هنا كاختيارات.",
"نظام بيشخص أعطال بقواعد كتبها خبراء. نوعه؟",["Data-driven","Model-driven","Knowledge-driven","Real-time"],
"معرفة الخبير متحولة لقواعد."],
["Decision support systems and platforms",
"The system suggests; a person decides.",
FG(F_DSS,"The human is inside the loop")+T_DSS+FG(F_PLT,"Layers of an analytics platform")+P("Spark's place is processing; Power BI's is presentation. Microsoft Fabric and Databricks cover several layers."),
"A GPS shows three routes and their times. You turn the wheel.",
"A DSS does not act on its own. The word \"support\" is the difference.",
"Prescriptive outputs appear here as options.",
"A system diagnoses faults using rules written by experts. Its type?",["Data-driven","Model-driven","Knowledge-driven","Real-time"],
"Expert knowledge turned into rules."],2);

PT(["الـ Real-Time Analytics والـ Digital Twin",
"[[Processes data as it is generated]]: من [[milliseconds]] لثواني.",
FG(F_RT,"مسار الداتا الحية")+T_BR+P("[[Digital twin]]: نسخة رقمية من المدينة بتتحدث من الحساسات، تجرب عليها القرار قبل ما تنفذه في الشارع.")+P("المعمارية كلها: حساسات ← تيار ← [[Spark]] ← موديل ← لوحة وقرار."),
"[[batch]] = تقرير الماتش بكرة. [[real-time]] = الماتش مباشر.",
"مش كل حاجة تستاهل [[real-time]]. تقرير الميزانية السنوي مش هيفرق معاه ثانية، والتكلفة هتفرق.",
"نفس [[Structured Streaming]] في محاضرة [[Spark]].",
"قبل ما تقفل كوبري شهر، عايز تعرف الأثر. تستخدم:",["Dashboard","Data masking","Batch report","Digital twin"],
"تجربة من غير ما توقف الناس."],
["Real-time analytics and the digital twin",
"It processes data as it is generated: milliseconds to seconds.",
FG(F_RT,"The path of live data")+T_BR+P("<strong>Digital twin</strong>: a digital copy of the city, updated from sensors, where you try a decision before doing it in the street.")+P("The whole architecture: sensors → stream → Spark → model → dashboard and decision."),
"Batch is tomorrow's match report. Real-time is the match live.",
"Not everything deserves real-time. A yearly budget report does not care about one second, but the cost does matter.",
"The same Structured Streaming as in the Spark lecture.",
"Before closing a bridge for a month you want to know the effect. Use a:",["Dashboard","Data masking","Batch report","Digital twin"],
"A trial that stops nobody."],3);

PT(["دراسات الحالة والقياس",
"من غير [[KPI]] قبل وبعد، مفيش نجاح تثبته.",
T_C1+T_C2+H3("KPIs")+T_KPI+P("طرق القياس: [[before/after, KPIs, cost-benefit, citizen feedback, benchmarking]].")+P("[[MAE]] متوسط حجم الغلط. [[RMSE]] زيه بس بيعاقب الغلطات الكبيرة أكتر، عشان كده [[6.2]] أكبر من [[4.8]].")+P("ملحوظة: أرقام المرور بتختلف بين السلايدات ([[−18%]] و [[−25%]] للانبعاثات) لأنها دراسات مختلفة. اربط الرقم باسم الدراسة."),
"رجيم من غير ميزان: ممكن تكون خسيت، بس هتثبت إزاي؟",
"[[Accuracy 92%]] للموديل حاجة، و [[−40%]] في وقت البحث حاجة تانية. التاني هو القيمة الحقيقية.",
"دي مرحلة الـ [[Value]] في آخر الـ [[lifecycle]].",
"موديل دقته 95% بس الناس لسه بتدور على ركنة 15 دقيقة. الحكم؟",["نجح","ماحققش القيمة","محتاج دقة 100%","المشكلة في الـ storage"],
"النجاح بيتقاس بالنتيجة على الناس، مش بدقة الموديل بس."],
["Case studies and measurement",
"With no KPI before and after, there is no success to prove.",
T_C1+T_C2+H3("KPIs")+T_KPI+P("Ways to measure: before/after, KPIs, cost-benefit, citizen feedback, benchmarking.")+P("MAE is the average size of the error. RMSE is similar but punishes large errors more, which is why 6.2 is greater than 4.8.")+P("Note: figures differ between slides (−18% and −25% for emissions) because they are different studies. Tie each number to its study."),
"A diet with no scales: you may have lost weight, but how would you prove it?",
"A model's 92% accuracy is one thing; −40% search time is another. The second is the real value.",
"This is the Value stage at the end of the lifecycle.",
"A model is 95% accurate, but people still spend 15 minutes finding a space. The verdict?",["It succeeded","It delivered no value","It needs 100% accuracy","The problem is storage"],
"Success is measured by the outcome for people, not only by model accuracy."],1);

PT(["الـ Governance والـ Privacy والـ Ethics",
"قواعد، خصوصية، أمان، وأخلاق: أربع أسئلة مختلفة.",
T_GOV+P("مبادئ الـ [[governance]]: [[transparency, accountability, fairness, privacy, integrity, sustainability]].")+TB(["Technique","Does"],[["Encryption","Unreadable without a key"],["Anonymization","Identity removed for good"],["Data masking","Shows 01******89"],["Access control","Only those allowed"],["Audit logging","Who did what, when"],["Privacy by design","Built in from the start"]])+P("القوانين والأطر: [[GDPR, NCA (Saudi), ISO 27001, NIST]].")+H3("Responsible AI")+T_RAI+P("تحديات أخلاقية: [[algorithmic bias, privacy, transparency, equity, autonomy, social impact]]. وأرقام الثقة: [[78%]] ثقة المواطنين، [[99.9%]] [[uptime]]، [[85%]] رضا.")+H3("أنهي موضوع؟")+DR("gov"),
"كاميرات الشارع: مين بيشوفها؟ (governance) وشي باين؟ (privacy) حد يخترقها؟ (security) أصلاً ينفع نراقب؟ (ethics)",
"[[Masking]] بيخبي وقت العرض والأصل موجود. [[Anonymization]] المفروض ماترجعش.",
"في محاضرات الـ [[Cyber]] نفس الـ [[CIA]] من زاوية الحماية.",
"موديل قروض بيرفض حي معين أكتر من غيره من غير سبب مالي. المبدأ المكسور؟",["Reliability","Encryption","Fairness","Uptime"],
"[[algorithmic bias]]."],
["Governance, privacy and ethics",
"Rules, privacy, security and ethics: four different questions.",
T_GOV+P("Governance principles: transparency, accountability, fairness, privacy, integrity, sustainability.")+TB(["Technique","Does"],[["Encryption","Unreadable without a key"],["Anonymization","Identity removed for good"],["Data masking","Shows 01******89"],["Access control","Only those allowed"],["Audit logging","Who did what, when"],["Privacy by design","Built in from the start"]])+P("Laws and frameworks: GDPR, NCA (Saudi), ISO 27001, NIST.")+H3("Responsible AI")+T_RAI+P("Ethical challenges: algorithmic bias, privacy, transparency, equity, autonomy, social impact. Trust figures: 78% citizen trust, 99.9% uptime, 85% satisfaction.")+H3("Which topic?")+DR("gov"),
"Street cameras: who may watch them? (governance) Is my face visible? (privacy) Could someone hack them? (security) Should we monitor at all? (ethics)",
"Masking hides on display while the original remains. Anonymization is meant to be irreversible.",
"Your Cyber lectures cover the same CIA from the protection side.",
"A loan model rejects one district more than others with no financial reason. Which principle is broken?",["Reliability","Encryption","Fairness","Uptime"],
"That is algorithmic bias."],2);

PT(["الـ AI-Augmented Analytics والمستقبل",
"[[AI does not replace humans]]. بيسرعهم.",
P("[[AI-augmented]]: تسأل بلغتك العادية، يطلعلك [[insights]] لوحده، يلاقي الشاذ، و [[copilots]] تساعدك تكتب الاستعلام.")+TB(["Period","Stage"],[["1990s","Reporting"],["2000s","Business Intelligence"],["2010s","Big Data"],["2020s","ML and AI"],["Next","Decision intelligence, then autonomous"]])+P("الاتجاهات: [[generative AI, digital twins, edge analytics, explainable AI, autonomous decision systems, sustainable analytics]].")+T_CAR,
"آلة حاسبة: خلت المحاسب أسرع، بس لسه هو اللي بيمضي.",
"[[Copilot]] ممكن يكتب استعلام شكله صح وناتجه غلط. راجع قبل ما تقرر.",
"الموضوع ده هو محاضرة [[10]] كاملة.",
"مين اللي بيبني الـ pipeline اللي بيوصل الداتا للـ data scientist؟",["Data engineer","BI analyst","Data analyst","المدير"],
"والـ [[scientist]] ياخدها جاهزة ويعمل موديل."],
["AI-augmented analytics and the future",
"AI does not replace humans. It speeds them up.",
P("AI-augmented means you ask in plain language, it surfaces insights by itself, finds anomalies, and copilots help you write queries.")+TB(["Period","Stage"],[["1990s","Reporting"],["2000s","Business Intelligence"],["2010s","Big Data"],["2020s","ML and AI"],["Next","Decision intelligence, then autonomous"]])+P("Trends: generative AI, digital twins, edge analytics, explainable AI, autonomous decision systems, sustainable analytics.")+T_CAR,
"The calculator made accountants faster, but the accountant still signs.",
"A copilot can write a query that looks right and returns the wrong thing. Check before you decide.",
"This topic is the whole of Lecture 10.",
"Who builds the pipeline that delivers data to the data scientist?",["Data engineer","BI analyst","Data analyst","The manager"],
"The scientist receives it ready and builds a model."],0);

const LECTURE=EX({key:"big-data/09",title:"Big Data - Lecture 09",course:CRS,number:9,
meta:META("Lecture 09","Big Data Analytics","Lec_09_Intro_to_BD (Dr. Mohammed Al-Gunaid)"),parts:{ar:AR,en:EN},
drills:{
four:DQ([{v:"D",label:"Descriptive"},{v:"G",label:"Diagnostic"},{v:"P",label:"Predictive"},{v:"R",label:"Prescriptive"}],[
["متوسط السرعة الشهر اللي فات","Last month's average speed","D","حصل خلاص.","Already happened."],
["الزحمة زادت عشان حفلة","Congestion rose because of a concert","G","سبب.","A cause."],
["بكرة الذروة 18,200 عربية","Tomorrow's peak will be 18,200 vehicles","P","توقع.","A forecast."],
["زود الأخضر 20 ثانية","Extend green by 20 seconds","R","توصية.","A recommendation."],
["أنهي أسعار تدي أعلى ربح؟","Which prices give the most profit?","R","[[optimization]].","Optimization."],
["أنهي عملاء هيسيبونا؟","Which customers will leave us?","P","لسه ماحصلش.","It has not happened yet."],
["ليه المبيعات وقعت في مايو؟","Why did sales fall in May?","G","كلمة ليه.","The word \"why\"."]]),
dq:DQ([{v:"M",label:"Missing"},{v:"D",label:"Duplicate"},{v:"I",label:"Invalid"},{v:"F",label:"Inconsistent"}],[
["speed = NULL","speed = NULL","M","مفيش قيمة.","No value."],
["نفس السجل مرتين","The same record twice","D","يتشال.","Remove it."],
["speed = −5","speed = −5","I","سرعة سالبة.","A negative speed."],
["2025-01-03 و 03/01/2025","2025-01-03 and 03/01/2025","F","شكلين لنفس التاريخ.","Two forms of one date."],
["N/A","N/A","M","ناقصة برضه.","Also missing."]]),
chart:DQ([{v:"L",label:"Line"},{v:"B",label:"Bar"},{v:"P",label:"Pie"},{v:"H",label:"Heat map"}],[
["السرعة على مدار اليوم","Speed through the day","L","زمن.","Time."],
["عدد الحوادث في 5 أحياء","Accidents in 5 districts","B","مقارنة.","A comparison."],
["نسبة عربية وأتوبيس ومترو من الرحلات","Share of trips by car, bus and metro","P","أجزاء من كل.","Parts of a whole."],
["كثافة الزحمة على الخريطة","Congestion density over the city","H","كثافة.","Density."]]),
gov:DQ([{v:"G",label:"Governance"},{v:"P",label:"Privacy"},{v:"S",label:"Security"},{v:"E",label:"Ethics"}],[
["مين صاحب الداتا دي ومين يعتمدها؟","Who owns this data and approves it?","G","أدوار وسياسات.","Roles and policies."],
["TLS وقت النقل","TLS in transit","S","حماية من الاختراق.","Protection from intruders."],
["نشيل أسماء المواطنين","Removing citizens' names","P","[[anonymization]].","Anonymization."],
["القرار ده عادل لكل الأحياء؟","Is this decision fair to every district?","E","عدالة.","Fairness."]])},
final:FQ([
["p1","الترتيب الصح:","The right order:",["Data, Insight, Information, Action","Data, Information, Insight, Action","Information, Data, Action, Insight","Insight, Data, Impact, Action"],1,"وبعدهم [[Impact]].","Then impact."],
["p2","الـ lifecycle شكله:","The lifecycle is:",["cyclic","linear","hierarchical","random"],0,"القيمة بتولد داتا جديدة.","Value creates new data."],
["p3","أعلى قيمة وأعلى تعقيد:","Highest value and complexity:",["Descriptive","Diagnostic","Predictive","Prescriptive"],3,"قمة الهرم.","The top of the pyramid."],
["p4","Aggregation و reports تبع:","Aggregation and reports belong to:",["Prescriptive","Predictive","Descriptive","Diagnostic"],2,"تلخيص.","Summarising."],
["p5","r = 0.82 بين حفلة وزحمة بيثبت:","r = 0.82 between events and congestion proves:",["الحفلة السبب أكيد|Events certainly cause it","ارتباط قوي بس|Only a strong correlation","مفيش علاقة|No link","علاقة عكسية|An inverse link"],1,"[[correlation ≠ causation]].","Correlation ≠ causation."],
["p6","ARIMA و LSTM لـ:","ARIMA and LSTM are for:",["Time series","Clustering","Data masking","Drill-down"],0,"قيم مترتبة بالزمن.","Values ordered in time."],
["p7","جوهر الـ prescriptive:","The heart of prescriptive analytics:",["Aggregation","Correlation","Optimization","Collection"],2,"مع قواعد وقيود.","With rules and constraints."],
["p8","حرارة 78, NULL, 72. نعمل إيه في NULL؟","Readings 78, NULL, 72. What of the NULL?",["نحطها صفر|Make it zero","نسيبها وخلاص|Leave it anyway","نمسح العمود|Drop the column","نملاها بقيمة منطقية|Fill it with a sensible value"],3,"صفر هيبوظ المتوسط.","Zero would ruin the average."],
["p9","K-Means:","K-Means is:",["unsupervised","supervised","reinforcement","semi-supervised"],0,"من غير [[labels]].","No labels."],
["p10","مقارنة 6 أحياء:","Comparing 6 districts:",["Line","Bar","KPI card","Donut"],1,"فئات = أعمدة.","Categories mean bars."],
["p11","في الـ DSS مين بيقرر؟","In a DSS, who decides?",["المحرك|The engine","قاعدة البيانات|The database","الإنسان|A person","الـ dashboard|The dashboard"],2,"[[support]] بس.","It only supports."],
["p12","النسخة الرقمية اللي بتجرب عليها:","The digital copy you experiment on:",["Data lake","Copilot","DSS","Digital twin"],3,"محدثة من الحساسات.","Updated from sensors."],
["p13","بيعاقب الغلطات الكبيرة أكتر:","Punishes large errors more:",["MAE","RMSE","Accuracy","AQI"],1,"عشان التربيع.","Because of the squaring."],
["p14","رقم موبايل يظهر 01******89:","A phone number shown as 01******89:",["Data masking","Encryption","Audit logging","Benchmarking"],0,"الأصل موجود بس متغطي.","The original exists, covered."]]),
keyPoints:{ar:["[[Data → Information → Insight → Action → Impact]].","[[Descriptive]] حصل إيه · [[Diagnostic]] ليه · [[Predictive]] هيحصل إيه · [[Prescriptive]] نعمل إيه.","[[Correlation ≠ causation]].","التوقع احتمال مش يقين.","[[Garbage in, garbage out]]، و [[NULL]] مش صفر.","[[Line]] اتجاه · [[Bar]] مقارنة · [[Pie]] نسب.","[[DSS]] يقترح والإنسان يقرر.","النجاح = [[KPI]] قبل وبعد."],
en:["Data → information → insight → action → impact.","Descriptive what · diagnostic why · predictive what next · prescriptive what to do.","Correlation ≠ causation.","A prediction is a probability, not a certainty.","Garbage in, garbage out, and NULL is not zero.","Line = trend · bar = comparison · pie = shares.","A DSS suggests; a person decides.","Success = KPIs before and after."]},
glossary:[["Big Data Analytics","فحص داتا ضخمة لاستخراج قرارات","Examining big data to support decisions"],["Insight","معنى تقدر تبني عليه قرار","A meaning you can act on"],["Drill-down","النزول من العام للتفاصيل","Going from summary to detail"],["Correlation","حاجتين بيتغيروا مع بعض","Two things changing together"],["Root cause","السبب الأصلي","The original cause"],["Optimization","اختيار أحسن حل تحت قيود","Choosing the best under constraints"],["Constraint","شرط ماينفعش يتكسر","A rule that cannot be broken"],["KPI","رقم بيقيس النجاح","A number that measures success"],["DSS","نظام بيساعد في القرار","A system that supports decisions"],["Digital twin","نسخة رقمية للتجربة","A digital copy for trials"],["MAE / RMSE","متوسط الغلط / بيعاقب الكبير","Mean error / punishes large errors"],["Anonymization","شيل الهوية نهائي","Removing identity for good"],["Data masking","إخفاء جزء وقت العرض","Hiding part on display"],["Algorithmic bias","ظلم منظم لفئة","Systematic unfairness to a group"],["Governance","قواعد وأدوار الداتا","Data rules and roles"]],
tables:[{title:{ar:"الأنواع الأربعة",en:"The four types"},head:{ar:["النوع","السؤال","التقنية"],en:["Type","Question","Technique"]},en:[0,1,2],rows:[["Descriptive","What happened?","Aggregation"],["Diagnostic","Why?","Drill-down, correlation"],["Predictive","What will happen?","ML, time series"],["Prescriptive","What should we do?","Optimization"]]}]
});
