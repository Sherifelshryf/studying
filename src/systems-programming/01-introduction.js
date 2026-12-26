/* Systems Programming (CSC4041) · Lecture 1 · Introduction to System Programming. Source: Lect_1.pptx (23 slides). */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en" dir="ltr">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;
const TB=(h,r)=>`<table${/[\u0600-\u06ff]/.test(JSON.stringify([h,r]))?"":' dir="ltr"'}><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const CRS={ar:"Systems Programming",en:"Systems Programming"};
const META=(n,topic,src)=>({
 ar:{title:"مذاكرة Systems Programming · "+n,sub:topic+" · CSC4041 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى مأخوذ من [['+src+']] (ECU)، والإضافات مكتوب جنبها إنها إضافية.'},
 en:{title:"Systems Programming · "+n,sub:topic+" · CSC4041 · study guide",foot:"Content comes from "+src+" (ECU); anything extra is marked."}});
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
/* tree: node = [label, child, child, …]; "a|b" breaks the label, a leading * highlights it */
const TR=(root,label,bw=92)=>{const gx=12,bh=36,gy=30;let nx=0,mx=0,s="";
 const lay=(n,d)=>{mx=Math.max(mx,d);const k=n.slice(1).map(c=>lay(c,d+1));const x=k.length?(k[0].x+k[k.length-1].x)/2:nx++*(bw+gx);return {t:n[0],d,x,k};};
 const r=lay(root,0),w=nx*(bw+gx)-gx+8,h=(mx+1)*bh+mx*gy+8;
 const dr=n=>{const x=n.x+4,y=4+n.d*(bh+gy),hi=n.t[0]==="*",ls=(hi?n.t.slice(1):n.t).split("|");
  n.k.forEach(c=>{s+=`<path d="M${x+bw/2} ${y+bh}L${c.x+4+bw/2} ${y+bh+gy}" stroke="currentColor" fill="none"/>`;});
  s+=`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="7" fill="${hi?"var(--accent-soft)":"none"}" stroke="${hi?"var(--accent)":"currentColor"}" stroke-width="${hi?1.8:1}"/>`+ls.map((l,i)=>`<text x="${x+bw/2}" y="${y+bh/2+4+(i-(ls.length-1)/2)*13}" text-anchor="middle" font-size="11.5" ${i===0?'font-weight="600"':""} fill="currentColor">${escH(l)}</text>`).join("");n.k.forEach(dr);};dr(r);
 return `<div style="overflow-x:auto"><svg viewBox="0 0 ${w} ${h}" width="${w}" style="min-width:${Math.min(w,540)}px;max-width:100%;height:auto" role="img" aria-label="${escH(label)}" direction="ltr">${s}</svg></div>`;};
/* vertical stack of boxes: [name, note, highlight?] */
const VS=(rows,label,top,bot)=>{const w=430,bh=38;let s="",y=22;if(top)s+=`<text x="4" y="14" font-size="11.5" fill="currentColor">${escH(top)}</text>`;
 rows.forEach(([n,t,hi])=>{s+=`<rect x="4" y="${y}" width="${w-8}" height="${bh-4}" rx="6" fill="${hi?"var(--accent-soft)":"none"}" stroke="${hi?"var(--accent)":"currentColor"}" ${n?"":'stroke-dasharray="4 4"'}/><text x="16" y="${y+22}" font-size="13" font-weight="700" fill="currentColor">${escH(n)}</text><text x="${w-14}" y="${y+22}" text-anchor="end" font-size="12" fill="currentColor">${escH(t)}</text>`;y+=bh;});
 if(bot)s+=`<text x="4" y="${y+12}" font-size="11.5" fill="currentColor">${escH(bot)}</text>`;
 return `<svg viewBox="0 0 ${w} ${y+18}" width="${w}" style="max-width:100%;height:auto" role="img" aria-label="${escH(label)}" direction="ltr">${s}</svg>`;};
PT(["الـ System Programming يعني إيه","برمجة بتدير الهاردوير وتستخدمه مباشرة وبكفاءة.",P("تعريف السلايد:")+P("[[System programming is the development of software that directly manages and utilizes computer hardware resources efficiently.]]")+UL(["الموارد: [[CPU, memory, I/O devices]] وغيرها.","محتاجة [[hardware awareness]]: تبقى فاهم الجهاز نفسه.","ليه الكفاءة مهمة؟ يا إما البرنامج نفسه [[performance-critical]]، يا إما تحسين صغير بيوفر وقت وفلوس كتير."]),
"عامل توصيل عادي بيمشي بالـ [[GPS]]. اللي حافظ المدينة عارف أنهي شارع بيقفل الساعة 3. الاتنين بيوصلوا، بس التاني بيوفر بنزين كل يوم.",
"مش معناها \"برمجة أنظمة الشركات\". الموقع بتاع البنك [[application]]، حتى لو كبير جداً.",
"دي أول محاضرة. كل اللي بعدها تفصيل للجملة دي: [[compiler]]، [[memory]]، [[threads]]، [[files]].",
"أنهي سبب بيخلي الكفاءة مهمة في البرامج دي بالذات؟",["عشان شكل البرنامج يبقى أحسن","عشان المستخدم يفهم الكود","تحسين بسيط بيتكرر كتير فيوفر وقت أو فلوس","عشان الكود يبقى أقصر"],"البرامج دي شغالة تحت كل حاجة، فأي توفير صغير بيتضرب في عدد مرات التشغيل."],
["What system programming is","Programming that manages and uses the hardware directly and efficiently.",P("The slide's definition:")+P("System programming is the development of software that directly manages and utilizes computer hardware resources efficiently.")+UL(["The resources: CPU, memory, I/O devices and others.","It needs hardware awareness: you must understand the machine itself.","Why does efficiency matter? Either the software is performance-critical, or a small improvement saves a lot of time or money."]),
"An ordinary courier follows the GPS. One who knows the city knows which street jams at 3 pm. Both arrive, but the second saves petrol every day.",
"It does not mean \"programming company systems\". A bank's website is an application, however large it is.",
"This is the first lecture. Everything after it details this one sentence: compiler, memory, threads, files.",
"Which reason makes efficiency matter in this kind of software?",["The program looks better","The user understands the code","A small gain repeated many times saves time or money","The code becomes shorter"],"This software runs beneath everything, so a small saving is multiplied by every run."],2);

const VOC=TB(["Word","Meaning"],[["Program","Instructions in computer memory to make it do something"],["Programmer","Person who writes instructions to make the computer perform a task"],["Programming","A process of problem solving"],["Computer","Programmable machine designed to follow instructions"]]);
PT(["ليه بنبرمج أصلاً","من غير مبرمجين مفيش برامج، ومن غير برامج الكمبيوتر مش بيعمل حاجة.",VOC+P("لاحظ تعريف [[Programming]]: حل مشاكل، مش كتابة كود. الكود آخر خطوة."),
"مكنة قهوة من غير زراير مبرمجة = صندوق حديد.",
"سؤال \"[[What is programming?]]\" إجابته [[a process of problem solving]]. ماتكتبش \"كتابة كود\" بس.",
"الأربع كلمات دول جايين في [[Sheet 1]] أسئلة [[11]] و [[12]].",
"الجهاز شغال والكهربا واصلة ومفيش عليه أي برنامج. يقدر يعمل إيه؟",["ولا حاجة مفيدة","يفتح الملفات بس","يحسب عمليات بسيطة","يتصل بالنت"],"الجهاز بينفذ تعليمات، ومفيش تعليمات."],
["Why we program at all","Without programmers there are no programs, and without programs a computer cannot do anything.",VOC+P("Notice the definition of programming: problem solving, not writing code. Code is the last step."),
"A coffee machine with no programmed buttons is a metal box.",
"The answer to \"What is programming?\" is a process of problem solving. Do not write only \"writing code\".",
"These four words are Sheet 1 questions 11 and 12.",
"A machine is on, has power, and has no program at all. What can it do?",["Nothing useful","Only open files","Simple arithmetic","Connect to the internet"],"It follows instructions, and there are none."],0);

const HWT=TB(["Category","Job","Example"],[["CPU","Executes the instructions","Intel, ARM"],["Main memory (RAM)","Holds running programs and their data","8 GB RAM"],["Secondary storage","Keeps data when the power is off","SSD, hard disk"],["Input devices","Send data in","Keyboard, mouse"],["Output devices","Show results","Screen, printer"]]);
PT(["مكونات الـ Hardware","خمس مجموعات: [[CPU]]، ذاكرة، تخزين، إدخال، وإخراج.",P("أي نظام كمبيوتر = [[hardware]] + [[software]]. والهاردوير خمس فئات في السلايد (الوظيفة والمثال إضافة للتوضيح):")+HWT+P("شكل [[1-2]] في السلايد: الـ [[CPU]] والـ [[main memory]] في النص، والإدخال من ناحية والإخراج من الناحية التانية، والتخزين تحت."),
"مطبخ: الشيف ([[CPU]])، الرخامة قدامه ([[RAM]])، المخزن ([[storage]])، شباك الطلبات ([[input]])، وشباك التسليم ([[output]]).",
"[[RAM]] بتفضى لما الكهربا تقطع. الهارد لأ. كلمة [[memory]] لوحدها غالباً قصدهم بيها الـ [[RAM]].",
"محاضرة [[4]] كلها عن السطر التاني في الجدول.",
"فتحت ملف Word وعدلت ومحفظتش، والكهربا قطعت. التعديل كان فين؟",["في الـ SSD","في الـ CPU بس","في الـ RAM","في الشاشة"],"الـ [[RAM]] مؤقتة، والحفظ بينقل للتخزين."],
["Hardware components","Five groups: CPU, memory, storage, input and output.",P("Any computer system = hardware + software. The hardware falls into five categories on the slide (the job and example columns are added to explain):")+HWT+P("Figure 1-2 on the slide: the CPU and main memory sit in the middle, input on one side, output on the other, storage below."),
"A kitchen: the chef (CPU), the worktop (RAM), the storeroom (storage), the order window (input) and the serving window (output).",
"RAM is emptied when the power goes. A disk is not. \"Memory\" on its own usually means RAM.",
"Lecture 4 is entirely about the second row.",
"You edited a Word file, did not save, and the power failed. Where were the edits?",["On the SSD","Only in the CPU","In RAM","On the screen"],"RAM is temporary; saving moves the data to storage."],2);

const SAT=TB(["","System software","Application software"],[["Used for","Operating the computer hardware","A specific user task"],["Installed","When the operating system is installed","According to the user's needs"],["User interaction","In general none; works in the background","The user interacts with it"],["Runs alone?","Yes, it provides the platform","No, it needs system software"],["Examples","Compiler, assembler, debugger, driver","Word processor, browser, media player"]]);
PT(["الـ System Software والـ Application Software","[[Application]] بيخدم المستخدم. [[System]] بيخدم الجهاز والبرامج.",FG(FL([["Users","*Application|software","*Operating +|systems software","Hardware"]],"Layers from users to hardware",126),"المستخدم مش بيوصل للهاردوير غير عن طريق الطبقتين")+SAT+P("الـ [[application]] بيطلب، والـ [[system software]] هو اللي بيوجه الهاردوير ينفذ.")+H3("صنف")+DR("sw"),
"في المطعم: الجرسون ([[application]]) بيتعامل معاك. الكهربا والغاز والتهوية ([[system]]) محدش بيشوفهم بس من غيرهم مفيش أكل.",
"الـ [[compiler]] بيستخدمه المبرمج بإيده، ومع ذلك هو [[system software]]. المقياس: بيخدم مين؟ مش مين بيشغله.",
"الجزء اللي فات كان الهاردوير، وده النص التاني من المعادلة.",
"أنهي واحد منهم System software؟",["متصفح","تعريف كارت الشاشة","لعبة","برنامج محاسبة"],"الـ [[driver]] بيتحكم في هاردوير."],
["System software and application software","Application software serves the user. System software serves the machine and other programs.",FG(FL([["Users","*Application|software","*Operating +|systems software","Hardware"]],"Layers from users to hardware",126),"The user reaches the hardware only through the two layers")+SAT+P("The application asks, and system software directs the hardware to do it.")+H3("Sort them")+DR("sw"),
"In a restaurant the waiter (application) deals with you. Electricity, gas and ventilation (system) go unseen, but without them there is no food.",
"A programmer runs the compiler by hand, yet it is system software. The test is whom it serves, not who starts it.",
"The last part was hardware; this is the other half of the equation.",
"Which of these is system software?",["A browser","A graphics card driver","A game","An accounting program"],"A driver controls hardware."],1);

const SPT=TB(["","System programming","Application programming"],[["Produces","Assemblers, compilers, editors","Information systems, MS Word"],["Debugging","Difficult","Not difficult"],["Fault fixing","Not easy, but reliable","Easy and reliable"],["Builds","Operating system, DBMS","Website, video games"],["Effect","Makes the machine do work","Makes the system program do work"]]);
PT(["الـ System Programming والـ Application Programming","نفس المقارنة، بس عن الكتابة نفسها مش عن البرنامج الجاهز.",SPT+P("في صف [[4]] السلايد كاتب إن مبرمج الـ [[system]] \"بيستخدمها عشان يبني [[application]]\" والمثال [[Operating System, DBMS]]. المقصود إنه بيبني الحاجة اللي البرامج بتقوم عليها."),
"غلطة في لعبة: اللعبة تقفل. غلطة في [[kernel]]: الجهاز كله يقف. عشان كده الـ [[debugging]] أصعب.",
"جدولين شبه بعض: واحد عن [[software]] (الناتج) وواحد عن [[programming]] (الشغل). اقرا رأس السؤال كويس.",
"الجدول اللي فات قارن البرامج، وده بيقارن كتابتها.",
"ليه الـ debugging أصعب في الـ system programming؟ (تفسير منطقي)",["لأن الكود دايماً أطول","لأن الغلطة ممكن توقف النظام اللي بتتابع منه","لأنه بيتكتب بلغات قديمة","لأنه من غير compiler"],"أنت بتصلح الأرضية اللي واقف عليها."],
["System programming and application programming","The same comparison, but about writing the software rather than the finished product.",SPT+P("In row 4 the slide says the system programmer \"used to build application\" with the examples Operating System and DBMS. What is meant is building the thing applications stand on."),
"A bug in a game closes the game. A bug in a kernel stops the whole machine. That is why debugging is harder.",
"Two similar tables: one about software (the product) and one about programming (the work). Read the question's heading.",
"The last table compared the programs; this one compares writing them.",
"Why is debugging harder in system programming? (a reasoned answer)",["The code is always longer","A bug can stop the very system you are watching from","It uses old languages","It has no compiler"],"You are repairing the floor you stand on."],1);

const ALG=PC(`1. Display "How many hours did you work?"
2. Wait for the number of hours; store it in memory.
3. Display "How much do you get paid per hour?"
4. Wait for the hourly pay rate; store it in memory.
5. Multiply hours by rate; store the result in memory.
6. Display the amount of money earned.`);
PT(["الـ Algorithm والـ Machine Language","[[Algorithm]] = خطوات واضحة. الكمبيوتر بينفذ [[machine language]] بس.",P("[[Algorithm: a set of well-defined steps.]] مثال السلايد: حساب [[gross pay]]:")+ALG+P("الخطوات دي واضحة ليك، بس الجهاز مش بيفهمها. هو بيفهم أرقام ثنائية:")+PC("1011010000000101")+P("محدش بيكتب كده، فاتعملت لغات البرمجة، وفي حاجة بتترجم."),
"وصفة أكل بالعربي مظبوطة، بس الشيف ياباني. الوصفة هي الـ [[algorithm]]، والترجمة شغل الـ [[compiler]].",
"[[Algorithm]] مش [[program]]. الأول خطوات بأي لغة، والتاني تعليمات الجهاز يقدر ينفذها.",
"تعريف [[Program]] من الجزء [[2]].",
"40 ساعة × 50 جنيه، والبرنامج طبع 2000 من غير ما يسأل عن السعر. أنهي خطوات ناقصة؟",["1 و 2","5 و 6","2 و 5","3 و 4"],"سؤال السعر وقراءته هما [[3]] و [[4]]."],
["Algorithms and machine language","An algorithm is clear steps. The computer executes only machine language.",P("Algorithm: a set of well-defined steps. The slide's example calculates gross pay:")+ALG+P("These steps are clear to you, but the machine does not understand them. It understands binary numbers:")+PC("1011010000000101")+P("Nobody writes that, so programming languages were made, and something translates them."),
"A correct recipe in Arabic for a Japanese chef. The recipe is the algorithm; translating it is the compiler's job.",
"An algorithm is not a program. The first is steps in any language; the second is instructions the machine can execute.",
"\"Program\" was defined in part 2.",
"40 hours at 50 pounds: the program printed 2000 without asking for the rate. Which steps are missing?",["1 and 2","5 and 6","2 and 5","3 and 4"],"Asking for and reading the rate are steps 3 and 4."],3);

PT(["الـ Low-level والـ High-level","[[Low]] قريب من الجهاز. [[High]] قريب من البني آدم.",TB(["","Low-level","High-level"],[["Close to","Hardware","Human language"],["Written as","Often binary, 0s and 1s","Words and symbols"],["Examples","Machine code, assembly","C++, Java, Python, C#"]])+P("لغات مشهورة في السلايد: [[C, C++, C#, Java, JavaScript, Python, Ruby, Visual Basic, BASIC, FORTRAN, COBOL]].")+P("(إضافي) [[C]] متصنفة [[high-level]]، بس بتديك [[pointers]] ووصول للذاكرة، عشان كده هي لغة المادة دي."),
"[[Low-level]]: \"حرك الدركسيون 12 درجة\". [[High-level]]: \"لف يمين\".",
"السلايد بيقول الـ [[low-level]] \"غالباً\" [[binary]]. الـ [[assembly]] كمان [[low-level]] مع إنها كلمات.",
"محاضرة [[2]] فيها [[assembly]] بالتفصيل.",
"أنهي سبب بيخلي المبرمج يختار High-level؟",["أقرب لتفكيره وأسهل في القراءة","الـ CPU بينفذها مباشرة","مش محتاجة ترجمة","بتشتغل من غير ذاكرة"],"الـ [[CPU]] مش بينفذها مباشرة: لازم تتترجم."],
["Low-level and high-level languages","Low is close to the machine. High is close to people.",TB(["","Low-level","High-level"],[["Close to","Hardware","Human language"],["Written as","Often binary, 0s and 1s","Words and symbols"],["Examples","Machine code, assembly","C++, Java, Python, C#"]])+P("Well-known languages on the slide: C, C++, C#, Java, JavaScript, Python, Ruby, Visual Basic, BASIC, FORTRAN, COBOL.")+P("(Extra) C is classed as high-level, but it gives you pointers and access to memory, which is why it is this course's language."),
"Low-level: \"turn the wheel 12 degrees\". High-level: \"turn right\".",
"The slide says low-level is \"often\" binary. Assembly is low-level too, although it is made of words.",
"Lecture 2 covers assembly in detail.",
"Which reason makes a programmer choose a high-level language?",["Closer to human thinking and easier to read","The CPU executes it directly","It needs no translation","It runs without memory"],"The CPU does not execute it directly: it must be translated."],0);

const PIPE=FG(FL([["Source code|main.cpp","*Preprocessor","Modified source"],["*Compiler","Assembly code","*Assembler"],["Object code|main.o","*Linker","Executable"],["*Loader","Main memory|running"]],"From source code to main memory",138),"PIPECAP");
const PIT=TB(["Step","Tool","In","Out"],[["a","Text editor","You","Source code"],["b","Preprocessor","Source code","Modified source code"],["c","Compiler","Modified source","Assembly code"],["d","Assembler","Assembly code","Object code"],["e","Linker","Object files","Executable file"],["f","Loader","Executable file","Program in main memory"]]);
const ZX=PC(`z = x + y;                    C++ code
        | compiler
ADD z, x, y                   assembly code
        | assembler
00001  0011  0001  0010       machine code`);
PT(["من الـ Source لـ Executable","[[Preprocessor → Compiler → Assembler → Linker → Loader]].",PIPE.replace("PIPECAP","الملون أدوات، والباقي ملفات")+PIT+UL(["الـ [[object]] والـ [[executable]] الاتنين [[binary]].","الخطوات [[b]] لـ [[f]] غالباً بتحصل بأمر واحد أو ضغطة زرار.","أي غلطة في خطوة بتوقف اللي بعدها."])+H3("مثال السلايد")+ZX+P("في الرقم: [[00001]] هو [[ADD]]، و [[0011]] = [[3]]، و [[0001]] = [[1]]، و [[0010]] = [[2]]: أرقام أماكن [[z]] و [[x]] و [[y]] (تفسيرنا)."),
"كتاب مترجم: مراجعة المسودة ([[preprocessor]])، ترجمة ([[compiler]])، صف حروف ([[assembler]])، تجليد الفصول مع بعض ([[linker]])، وحطه على المكتب عشان تقراه ([[loader]]).",
"الـ [[linker]] قبل الـ [[loader]]. الأول بيعمل الملف، والتاني بيشغله.",
"محاضرة [[2]] بتاخد كل أداة لوحدها، ومحاضرة [[3]] بتفتح الـ [[compiler]] من جوه.",
"نسيت ; في السطر 5. أنهي ملف مش هيتعمل أول واحد؟",["الـ modified source","الـ assembly","الـ source","ولا واحد، كله هيتعمل"],"الـ [[preprocessor]] مش بيراجع القواعد، فالغلطة بتظهر عند الـ [[compiler]] ومش هيطلع [[assembly]]."],
["From source to executable","Preprocessor → Compiler → Assembler → Linker → Loader.",PIPE.replace("PIPECAP","Shaded boxes are tools; the others are files")+PIT+UL(["Object and executable files are both binary.","Steps b to f are often performed by a single command or button click.","An error at any step prevents the following steps."])+H3("The slide's example")+ZX+P("In the number: 00001 is ADD, and 0011 = 3, 0001 = 1, 0010 = 2 are the locations of z, x and y (our reading)."),
"A translated book: tidy the draft (preprocessor), translate (compiler), typeset (assembler), bind the chapters together (linker), put it on the desk to read (loader).",
"The linker comes before the loader. The first makes the file; the second puts it in memory to run.",
"Lecture 2 takes each tool on its own, and Lecture 3 opens up the compiler.",
"You forgot a ; on line 5. Which file is the first not to be produced?",["The modified source","The assembly","The source","None, all are produced"],"The preprocessor does not check grammar, so the error shows at the compiler and no assembly comes out."],1);

PT(["الـ IDE","برنامج واحد فيه كل الأدوات: كتابة، ترجمة، و [[debugging]].",P("تعريف السلايد: [[An IDE combines all the tools needed to write, compile, and debug a program into a single software application.]]")+P("أمثلة السلايد: [[Microsoft Visual C++, Turbo C++ Explorer, CodeWarrior]].")+P("(إضافي) النهارده: [[Visual Studio, CLion, Code::Blocks]]."),
"سكينة سويسري: مقص ومفك وسكينة في جيب واحد. كل أداة موجودة لوحدها برضه.",
"الـ [[IDE]] مش [[compiler]]. هو بينادي عليه. ممكن نفس الـ [[compiler]] تشغله من الـ [[terminal]].",
"زرار [[Run]] بينفذ الخطوات [[b]] لـ [[f]] من الجزء اللي فات.",
"ضغطت Run في الـ IDE وطلع undefined reference. مين اللي طلع الغلطة؟",["الـ editor","الـ loader","الـ linker","الـ IDE نفسه"],"مش لاقي تعريف دالة في الملفات: شغل الـ [[linker]]. الـ [[IDE]] بيعرض الرسالة بس."],
["The IDE","One program with all the tools: writing, compiling and debugging.",P("The slide's definition: an IDE combines all the tools needed to write, compile, and debug a program into a single software application.")+P("The slide's examples: Microsoft Visual C++, Turbo C++ Explorer, CodeWarrior.")+P("(Extra) Today: Visual Studio, CLion, Code::Blocks."),
"A Swiss army knife: scissors, screwdriver and blade in one pocket. Each tool also exists on its own.",
"An IDE is not a compiler. It calls one. You can run the same compiler from the terminal.",
"The Run button performs steps b to f of the last part.",
"You press Run in the IDE and get \"undefined reference\". Who raised the error?",["The editor","The loader","The linker","The IDE itself"],"A function's definition was not found in the files: that is the linker's job. The IDE only shows the message."],2);

const LECTURE=EX({key:"systems-programming/01",title:"Systems Programming - Lecture 1",course:CRS,number:1,meta:META("Lecture 1","Introduction to System Programming","Lect_1.pptx"),parts:{ar:AR,en:EN},
drills:{sw:DQ([{v:"S",label:"System"},{v:"A",label:"Application"}],[
["Linux","Linux","S","[[operating system]].","An operating system."],["Microsoft Word","Microsoft Word","A","مهمة للمستخدم.","A user's task."],["GCC","GCC","S","[[compiler]].","A compiler."],["مشغل فيديو","A video player","A","للمستخدم.","For the user."],["الـ Linker","The linker","S","أداة بناء برامج.","A program-building tool."],["تعريف الطابعة","A printer driver","S","بيتحكم في هاردوير.","It controls hardware."],["نظام إدارة طلبة","A student management system","A","[[information system]].","An information system."],["الـ Debugger","A debugger","S","في جدول السلايد.","In the slide's table."]])},
final:FQ([
["p1","الهدف الأساسي لـ systems programming:","The primary purpose of systems programming:",["إدارة واستخدام موارد الجهاز|Managing and using system resources","تصميم مواقع|Designing websites","عمل عروض|Making presentations","تصميم واجهات بس|GUI design only"],0,"[[Sheet 1]] سؤال [[21]].","Sheet 1 question 21."],
["p2","تعريف السلايد لـ Programming:","The slide's definition of programming:",["كتابة كود|Writing code","ترجمة|Translating","عملية حل مشاكل|A process of problem solving","تشغيل برامج|Running programs"],2,"الكود وسيلة.","Code is only the means."],
["p3","أنهي واحد Hardware؟","Which one is hardware?",["Compiler","CPU","Operating system","Word processor"],1,"الباقي [[software]].","The others are software."],
["p3","البرنامج وهو شغال موجود فين؟","Where is a program while it runs?",["Main memory","الهارد بس|Only on the disk","الشاشة|The screen","الكيبورد|The keyboard"],0,"الـ [[loader]] بيحطه هناك.","The loader puts it there."],
["p4","برنامج من غيره الـ applications متشتغلش:","Applications cannot run without:",["متصفح|A browser","لعبة|A game","IDE","System software"],3,"هو المنصة.","It is the platform."],
["p4","أنهي واحد Application؟","Which one is an application?",["Assembler","Device driver","Media player","Compiler"],2,"للمستخدم.","It serves the user."],
["p5","في جدول السلايد، DBMS ناتج:","In the slide's table a DBMS is a product of:",["Application programming","System programming","الاتنين|Both","ولا واحد|Neither"],1,"مع الـ [[operating system]].","Listed with the operating system."],
["p6","Algorithm هو:","An algorithm is:",["جزء هاردوير|A hardware part","لغة|A language","ملف ثنائي|A binary file","خطوات محددة كويس|A set of well-defined steps"],3,"قبل أي كود.","It comes before any code."],
["p6","الكمبيوتر بينفذ مباشرة:","The computer directly executes:",["Machine language","C++","Assembly","Python"],0,"حتى الـ [[assembly]] لازم تتترجم.","Even assembly must be translated."],
["p8","بيحول assembly لـ object file:","Converts assembly to an object file:",["Compiler","Linker","Assembler","Preprocessor"],2,"[[Sheet 1]] سؤال [[27]].","Sheet 1 question 27."],
["p8","بيحط الملف التنفيذي في الـ RAM:","Puts the executable in RAM:",["Linker","Loader","Editor","Assembler"],1,"آخر خطوة.","The last step."],
["p8","خطوات b لـ f:","Steps b to f:",["لازم تتعمل يدوي|Must be done by hand","بتحصل كلها في الـ editor|Happen in the editor","مالهاش ترتيب|Have no order","غالباً بأمر واحد|Often run with one command"],3,"زي "+IC("gcc main.c")+".","As with gcc main.c."],
["p9","IDE هي:","An IDE is:",["أدوات الكتابة والترجمة والـ debug في برنامج واحد|Write, compile and debug tools in one program","لغة|A language","قطعة هاردوير|A hardware part","نوع object file|A kind of object file"],0,"مثال: [[Visual C++]].","Example: Visual C++."]]),
keyPoints:{ar:["التعريف: [[directly manages and utilizes hardware resources efficiently]].","الكمبيوتر = [[hardware]] + [[software]].","خمس فئات: [[CPU, main memory, storage, input, output]].","[[System]] بيخدم الجهاز · [[application]] بيخدم المستخدم.","[[Algorithm]] = خطوات محددة.","[[Preprocessor → Compiler → Assembler → Linker → Loader]].","الـ [[object]] والـ [[executable]] ثنائيين.","غلطة في خطوة توقف اللي بعدها."],
en:["Definition: directly manages and utilizes hardware resources efficiently.","Computer = hardware + software.","Five categories: CPU, main memory, storage, input, output.","System software serves the machine · application software serves the user.","Algorithm = well-defined steps.","Preprocessor → Compiler → Assembler → Linker → Loader.","Object and executable files are binary.","An error in one step stops the next."]},
glossary:[["System programming","برمجة بتدير موارد الجهاز","Software that manages hardware resources"],["Hardware awareness","فهم الجهاز نفسه","Understanding the machine itself"],["Algorithm","خطوات محددة","Well-defined steps"],["Source code","اللي كتبته","The text you wrote"],["Modified source","بعد الـ preprocessor","After the preprocessor"],["Object file","كود آلة لملف واحد، ناقص الربط","Machine code for one file, not yet linked"],["Executable","ملف جاهز للتشغيل","A file ready to run"],["Loader","بيحط البرنامج في الذاكرة","Places the program in memory"],["IDE","كل الأدوات في برنامج","All tools in one program"]],tables:[]});
