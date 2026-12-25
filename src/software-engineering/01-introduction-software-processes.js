/* Software Engineering · Lecture 1 · Introduction and software processes. Source: Lec 0.pdf, Lect 1 2 Software process.pdf (Lecture 1) */
const EX=o=>typeof o==="string"?o.replace(/\[\[(.+?)\]\]/g,'<span class="en">$1</span>'):Array.isArray(o)?o.map(EX):o&&typeof o==="object"?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,EX(v)])):o;
const BX=(x,y,w,t,h=34)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="var(--accent-soft)" stroke="var(--accent)"/>`+t.split("|").map((s,i,a)=>`<text x="${x+w/2}" y="${y+h/2+4+(i-(a.length-1)/2)*13}" text-anchor="middle">${s}</text>`).join("");
const AW=(d,both)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#a1)"${both?' marker-start="url(#a1)"':""}/>`;
const SV=(w,h,b,l)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" role="img" aria-label="${l}"><defs><marker id="a1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker></defs><g font-family="system-ui" font-size="11.5" fill="currentColor">${b}</g></svg>`;
const WATER=SV(560,300,["Requirements|definition","System and|software design","Implementation|and unit testing","Integration and|system testing","Operation and|maintenance"].map((t,i)=>BX(10+i*105,10+i*52,118,t,40)+(i<4?AW(`M${128+i*105} ${30+i*52}H${174+i*105}V${60+i*52}`):"")).join("")+`<path d="M489 258V285H69" fill="none" stroke="currentColor" stroke-dasharray="5 4"/>`+[0,1,2,3].map(i=>`<path d="M${50+i*105} 285V${53+i*52}" fill="none" stroke="currentColor" stroke-dasharray="5 4" marker-end="url(#a1)"/>`).join(""),"Waterfall model: five phases in a staircase with feedback arrows going back up");
const INCR=SV(520,190,BX(5,78,96,"Outline|description",40)+["Specification","Development","Validation"].map((t,i)=>BX(190,20+i*62,110,t)).join("")+["Initial version","Intermediate versions","Final version"].map((t,i)=>BX(370,20+i*62,145,t)+AW(`M302 ${37+i*62}H368`,1)).join("")+AW("M101 98H186")+AW("M245 55V81",1)+AW("M245 117V143",1),"Incremental development: specification, development and validation run concurrently and produce versions");
const REUSE=SV(560,120,["Requirements|specification","Component|analysis","Requirements|modification","System design|with reuse"].map((t,i)=>BX(5+i*140,5,115,t,40)+(i<3?AW(`M${120+i*140} 25H${143+i*140}`):"")).join("")+BX(285,75,115,"Development|and integration",40)+BX(425,75,115,"System|validation",40)+AW("M482 45V60H342V73")+AW("M400 95H423"),"Reuse-oriented process stages");
const FG=(s,c)=>`<figure class="fig">${s}<figcaption>${c}</figcaption></figure>`;

const AR=[
{id:"p1",title:"ليه Software Engineering أصلاً؟",
 idea:"البرامج بتشغّل اقتصاد الدول، ومع ذلك 31% بس من المشاريع بتنجح. المادة دي عن إزاي تبني [[software]] من غير ما تبقى من الـ 69% الباقيين.",
 body:`<p>أسباب السلايد: اقتصاد كل الدول المتقدمة معتمد على الـ [[software]]، وأنظمة أكتر وأكتر بيتحكم فيها [[software]]، والصرف عليه نسبة مهمة من الـ [[GNP]] (الناتج القومي الإجمالي). فـ [[software engineering]] مهتمة بـ <strong>[[theories, methods and tools for professional software development]]</strong>.</p>
 <h3>[[Standish Group CHAOS Report (2020)]]</h3>
 <table><tr><th>النتيجة</th><th>النسبة</th><th>يعني إيه</th></tr><tr><td>[[Successful]]</td><td>31%</td><td>اتسلم في الوقت وفي الميزانية وبكل الـ [[features]] المطلوبة</td></tr><tr><td>[[Challenged]]</td><td>50%</td><td>خلص، بس متأخر أو بميزانية أعلى أو بوظايف أقل</td></tr><tr><td>[[Failed]]</td><td>19%</td><td>اتلغى قبل ما يخلص، أو اتسلم ومحدش استخدمه</td></tr></table>`,
 example:"مقاول بنى العمارة كاملة بس بعد سنة تأخير وبضعف التكلفة: دي [[challenged]]. لو وقف عند الدور التالت وساب الأرض: [[failed]].",
 mistake:"إنك تعتبر مشروع خلص متأخر [[failed]]. طالما اكتمل واتستخدم فهو [[challenged]]. الـ [[failed]] اتلغى أو اتسلم ومتستخدمش.",
 linkback:"دي أول حاجة في المادة، مفيش قبلها. كل اللي جاي هو طرق لتقليل الـ 69%.",
 q:{text:"نظام اتسلم كامل، بس بعد الميعاد بـ 6 شهور وبيستخدموه كل يوم. حسب CHAOS يبقى:",opts:["Successful","Challenged","Failed","Cancelled"],correct:1,why:"اكتمل بس بمشكلة تأخير، فهو [[challenged]]. [[Successful]] لازم الوقت والميزانية والوظايف التلاتة مع بعض."}},
{id:"p2",title:"يعني إيه software وإيه الـ software engineering",
 idea:"[[Software]] مش كود بس: هو البرامج <strong>والـ documentation</strong> بتاعتها. و[[software engineering]] مهتمة بكل جوانب إنتاجه.",
 body:`<ul><li>[[Software]]: <em>[[computer programs and associated documentation]]</em>. ممكن يتعمل لـ [[particular customer]] أو لـ [[general market]].</li>
 <li>[[Good software]]: بيقدم الـ [[functionality]] والـ [[performance]] المطلوبين ([[useful]])، وكمان [[flexible, usable, reliable, available, affordable, maintainable]]. والسلايد بتأكد إن ده بيتأثر جداً بطريقة <strong>تصميمه وكتابته</strong>.</li>
 <li>[[Software engineering]]: <em>[[an engineering discipline that is concerned with all aspects of software production]]</em>.</li></ul>
 <p>الأنشطة الأساسية في سؤال الـ [[FAQ]] أربعة: [[specification, development, validation, evolution]].</p>`,
 example:"تطبيق توصيل شغال تمام بس محدش كتب إزاي يتسطب ولا إزاي يتعدل: ده برنامج، لكن كمنتج [[software]] ناقصه نصه.",
 mistake:"تكتب إن الـ [[software]] هو الكود. التعريف لازم يبقى فيه [[associated documentation]].",
 linkback:"المشاريع اللي في p1 اللي طلعت [[challenged]] غالباً نقصها [[attribute]] من دول أو اتعمل فيها نشاط من الأربعة غلط.",
 q:{text:"أنهي وصف أدق لـ software engineering؟",opts:["كتابة كود سريع","دراسة نظريات الحوسبة","Discipline مهتمة بكل جوانب إنتاج الـ software","تصميم الـ hardware والـ software مع بعض"],correct:2,why:"التعريف: [[all aspects of software production]]. النظريات دي [[computer science]]، والـ [[hardware]] مع الـ [[software]] دي [[system engineering]]."}},
{id:"p3",title:"SE مقابل CS مقابل System Engineering، والـ boundary",
 idea:"[[CS]] نظرية، [[SE]] تطبيق عملي، و[[system engineering]] أشمل منهم لأنها فيها [[hardware]] كمان. و[[SE]] جزء منها.",
 body:`<table><tr><th>المجال</th><th>بيهتم بإيه</th></tr><tr><td>[[Computer science]]</td><td>[[theory and fundamentals]]</td></tr><tr><td>[[Software engineering]]</td><td>[[practicalities of developing and delivering useful software]]</td></tr><tr><td>[[System engineering]]</td><td>كل جوانب تطوير الأنظمة: [[hardware, software and process engineering]]</td></tr></table>
 <h3>تلات كلمات هتقابلك طول المادة</h3><ul><li>[[System boundary]]: خط <strong>تخيلي</strong> بيفصل النظام اللي بندرسه عن "كل حاجة تانية"، يعني الـ [[scope]].</li><li>[[Environment]]: حاجات <strong>مش جزء</strong> من النظام بس ممكن تأثر فيه أو تتأثر بيه.</li><li>[[Domain]]: مجال اهتمام معين ([[a particular area of interest]]).</li></ul>`,
 example:"ماكينة ATM: الكود [[software engineering]]، الكود + الشاشة + درج الفلوس + إجراءات البنك [[system engineering]]. العميل والبنك المركزي في الـ [[environment]]. والـ [[domain]] هو البنوك.",
 mistake:"تقول إن الـ [[environment]] جزء من النظام. هو بره الـ [[boundary]]، بس فيه تأثير متبادل.",
 linkback:"p2 عرّف [[SE]] لوحدها، وهنا حطيناها جنب جيرانها. الـ [[boundary]] هترجع كمستطيل في [[use case diagram]] في Lecture 4.",
 q:{text:"في نظام مكتبة، الـ member اللي بيستلف كتاب يعتبر:",opts:["جزء من الـ system","جزء من الـ environment","الـ system boundary","الـ domain"],correct:1,why:"العضو بره النظام وبيتعامل معاه، فهو في الـ [[environment]]. الـ [[domain]] هو مجال المكتبات نفسه."}},
{id:"p4",title:"الـ software process والـ process model",
 idea:"[[Process]] = مجموعة أنشطة منظمة لازمة لبناء النظام. [[Process model]] = وصف مجرد للـ [[process]] من زاوية معينة.",
 body:`<p>التعريف: <em>[[a structured set of activities required to develop a software system]]</em>. فيه [[processes]] كتير، بس كلها فيها:</p>
 <table><tr><th>النشاط</th><th>بيجاوب على</th></tr><tr><td>[[Specification]]</td><td>النظام المفروض يعمل إيه</td></tr><tr><td>[[Design]]</td><td>تنظيم النظام شكله إيه</td></tr><tr><td>[[Implementation]]</td><td>كتابة النظام فعلاً</td></tr><tr><td>[[Validation (Testing)]]</td><td>بيعمل اللي <strong>العميل</strong> عايزه؟</td></tr><tr><td>[[Evolution (Maintenance)]]</td><td>التغيير مع تغير احتياجات العميل</td></tr></table>
 <p>[[A software process model is an abstract representation of a process]]، يعني تبسيط بيوريك جانب واحد.</p>
 <p>ملحوظة: Lecture 0 عدّهم أربعة لأنه دمج [[design + implementation]] في [[development]]. الاتنين صح.</p>`,
 example:"وصفة الكيكة اللي بتمشي عليها في المطبخ [[process]]. الرسمة اللي في الكتاب بتلات خطوات [[process model]].",
 mistake:"تلخبط [[validation]] بـ [[specification]]: الأولى بتتأكد إن الناتج زي ما العميل عايز، والتانية بتحدد هو عايز إيه أصلاً.",
 linkback:"دي الأنشطة الأربعة بتاعة p2 بتفصيل أكتر. الـ [[models]] الجاية كلها نفس الأنشطة بترتيب مختلف.",
 q:{text:"العميل طلب بعد سنة إضافة الدفع بالمحفظة، والفريق بيعدّل النظام. النشاط ده:",opts:["Specification","Validation","Evolution","Design"],correct:2,why:"تغيير النظام استجابة لاحتياج جديد بعد التشغيل هو [[evolution/maintenance]]."}},
{id:"p5",title:"Plan-driven ولا agile؟",
 idea:"[[Plan-driven]]: كل حاجة متخططة مقدماً والتقدم بيتقاس على الخطة. [[Agile]]: التخطيط [[incremental]] والتغيير أسهل.",
 body:`<table><tr><th></th><th>[[Plan-driven]]</th><th>[[Agile]]</th></tr><tr><td>التخطيط</td><td>كل الأنشطة [[planned in advance]]</td><td>[[planning is incremental]]</td></tr><tr><td>قياس التقدم</td><td>[[measured against this plan]]</td><td>بنسخ شغالة (شرح إضافي)</td></tr><tr><td>تغير الطلبات</td><td>صعب</td><td>أسهل</td></tr></table>
 <p>جملتين بيتسألوا: <strong>[[most practical processes include elements of both]]</strong>، و<strong>[[there are no right or wrong software processes]]</strong>.</p>`,
 example:"رحلة بشركة سياحة ببرنامج مطبوع ساعة بساعة [[plan-driven]]. رحلة مع صحابك بتقرروا كل يوم بالليل بكرة فين [[agile]].",
 mistake:"\"[[Agile]] يعني من غير تخطيط\". غلط: فيه تخطيط، بس على دفعات.",
 linkback:"p4 قال الأنشطة إيه، وهنا السؤال: بتخطط لها كلها مرة واحدة ولا شوية شوية؟",
 q:{text:"أنهي جملة صح حسب السلايدات؟",opts:["Agile دايماً أحسن من plan-driven","الـ practical processes غالباً فيها عناصر من الاتنين","Plan-driven مفيهاش testing","Agile مفيهاش planning"],correct:1,why:"السلايد نصاً: معظم العمليات العملية فيها من الاتنين، ومفيش [[process]] صح أو غلط بالمطلق."}},
{id:"p6",title:"التلات process models",
 idea:"[[Waterfall]] مراحل منفصلة، [[incremental]] مراحل متداخلة، [[reuse-oriented]] تجميع من مكونات جاهزة.",
 body:`<table><tr><th>[[Model]]</th><th>الفكرة</th><th>[[Plan-driven / agile]]</th></tr><tr><td>[[Waterfall]]</td><td>[[separate and distinct phases]]</td><td>[[plan-driven]] فقط</td></tr><tr><td>[[Incremental development]]</td><td>[[specification, development and validation are interleaved]]</td><td>أي واحد فيهم</td></tr><tr><td>[[Reuse-oriented]]</td><td>[[assembled from existing components]]</td><td>أي واحد فيهم</td></tr></table>
 <p>في الواقع معظم الأنظمة الكبيرة بتاخد عناصر من التلاتة.</p>`,
 example:"بيت على رسم هندسي كامل قبل أول طوبة [[waterfall]]. بيت بتبني فيه أوضة وتسكن وبعدين تزود [[incremental]]. بيت جاهز من وحدات بتتركب [[reuse]].",
 mistake:"تفتكر إن [[incremental]] = [[agile]]. السلايد بتقول [[may be plan driven or agile]].",
 linkback:"[[Waterfall]] هو التطبيق المباشر لـ [[plan-driven]] من p5.",
 q:{text:"أنهي model السلايد وصفته بإنه plan-driven بس؟",opts:["Incremental","Reuse-oriented","Waterfall","ولا واحد"],correct:2,why:"الاتنين التانيين مكتوب جنبهم [[may be plan-driven or agile]]. [[Waterfall]] لوحده [[plan-driven model]]."}},
{id:"p7",title:"Waterfall: الخمس مراحل",
 idea:"خمس مراحل زي السلم، ومن حيث المبدأ المرحلة لازم تخلص قبل اللي بعدها.",
 body:FG(WATER,"السلم زي السلايد. الأسهم المتقطعة: الرجوع من التشغيل لأي مرحلة سابقة")+`<ol><li>[[Requirements analysis and definition]]</li><li>[[System and software design]]</li><li>[[Implementation and <strong>unit</strong> testing]]</li><li>[[Integration and <strong>system</strong> testing]]</li><li>[[Operation and maintenance]]</li></ol>
 <p>العيب الأساسي بنص السلايد: <strong>[[the difficulty of accommodating change after the process is underway]]</strong>.</p>`,
 example:"خط إنتاج: مش هتدهن العربية قبل ما الهيكل يخلص، ولو اكتشفت بعد الدهان إن الباب غلط الرجوع غالي.",
 mistake:"تحط [[unit testing]] في مرحلة الـ [[integration]]. الـ [[unit]] مع الـ [[implementation]] (المرحلة 3)، والـ [[system testing]] مع الـ [[integration]] (المرحلة 4).",
 linkback:"دي أنشطة p4 مرتبة ورا بعض، كل واحد مرحلة لوحده.",
 q:{text:"ترتيب waterfall الصح بعد System and software design:",opts:["Integration and system testing","Implementation and unit testing","Operation and maintenance","Requirements definition"],correct:1,why:"بعد التصميم بنكتب ونختبر كل وحدة لوحدها، وبعدها نجمّع ونختبر النظام."}},
{id:"p8",title:"Waterfall: المشاكل وإمتى ينفع",
 idea:"ينفع بس لما الـ [[requirements]] تكون مفهومة كويس والتغيير محدود. وده نادر في أنظمة الـ [[business]].",
 body:`<p>[[Inflexible partitioning of the project into distinct stages]] بيصعّب الاستجابة لتغير الطلبات.</p><ul><li>مناسب <strong>فقط</strong> لما [[requirements are well-understood and changes will be fairly limited]].</li><li>[[Few business systems have stable requirements]].</li><li>بيستخدم غالباً في <strong>[[large systems engineering projects]]</strong> لما النظام بيتطور في <strong>كذا موقع</strong> ([[several sites]]).</li></ul>
 <p>ليه المواقع الكتير؟ لأن الخطة والوثائق الثابتة بتسهّل تنسيق فرق بعيدة عن بعض (شرح إضافي).</p>`,
 example:"نظام تحكم في قمر صناعي بمواصفات ثابتة وتلات شركات شغالة عليه: [[waterfall]] منطقي. تطبيق توصيل كل أسبوع بفكرة جديدة: لأ.",
 mistake:"تكتب إن [[waterfall]] قديم ومحدش بيستخدمه. السلايد بتقول إنه بيستخدم في المشاريع الكبيرة متعددة المواقع.",
 linkback:"العيب في p7 (صعوبة التغيير) هو السبب المباشر في الشروط اللي هنا.",
 q:{text:"أنهي مشروع أنسب لـ waterfall؟",opts:["Startup لسه بتجرب فكرتها","نظام كبير بطلبات ثابتة وبيتطور في 3 مواقع","تطبيق العميل فيه بيغير رأيه كل أسبوع","نظام business طلباته مش واضحة"],correct:1,why:"الشرطين موجودين: طلبات مستقرة، ومشروع كبير على كذا موقع. الباقي كله تغيير."}},
{id:"p9",title:"Incremental development: الفكرة والمميزات",
 idea:"النظام بيتبني ويتسلم في أجزاء صغيرة اسمها [[increments]]، كل جزء بيزود [[features]] لحد ما يكمل.",
 body:FG(INCR,"[[Concurrent activities]]: التلات أنشطة شغالين مع بعض وبيطلعوا نسخ")+`<p>بيجمع [[structured planning with iterative development]]، وبيسمح بتغييرات في الـ [[increments]] الجاية.</p>
 <h3>المميزات التلاتة</h3><ol><li>تكلفة استيعاب التغيير <strong>أقل</strong>.</li><li>أسهل تاخد [[customer feedback]] على اللي اتعمل.</li><li>[[More rapid delivery and deployment]] لحاجة مفيدة للعميل.</li></ol>`,
 example:"مطعم فتح بخمس أصناف، سمع رأي الناس، وزود المنيو كل شهر. أحسن من إنه يستنى سنة لحد ما المنيو كلها تجهز.",
 mistake:"تفتكر الـ [[increment]] الأول مجرد رسمة. هو جزء <strong>شغال</strong> العميل يقدر يستخدمه.",
 linkback:"بيحل أكبر عيب في [[waterfall]] (p8): التغيير بقى أرخص.",
 q:{text:"ليه تكلفة التغيير أقل في incremental؟",opts:["عشان مفيش documentation خالص","عشان بتعيد شغل أقل لو الطلب اتغير بين الـ increments","عشان العميل مش بيتكلم","عشان الكود كله جاهز من قبل"],correct:1,why:"الجزء اللي لسه متعملش مش محتاج إعادة، واللي اتعمل صغير. الكود الجاهز دي فكرة [[reuse]]."}},
{id:"p10",title:"Incremental: المشكلتين",
 idea:"العملية [[not visible]] للمديرين، وهيكل النظام بيتدهور مع كل إضافة لو معملتش [[refactoring]].",
 body:`<ol><li><strong>[[The process is not visible]]</strong>: المديرين محتاجين [[deliverables]] منتظمة عشان يقيسوا التقدم، ومش اقتصادي تعمل وثائق لكل نسخة لو التطوير سريع.</li><li><strong>[[System structure tends to degrade]]</strong>: لو مصرفتش وقت وفلوس على الـ [[refactoring]]، التغيير المستمر بيخرّب الهيكل وكل تغيير بعده يبقى أصعب وأغلى.</li></ol>`,
 example:"بيت كل سنة بتزوّد فيه أوضة: بعد عشر سنين المواسير والكهربا متشابكة ومحدش فاهم إيه ماشي فين.",
 mistake:"\"[[Not visible]]\" مش معناها إن العميل مش شايف المنتج. معناها إن <strong>الإدارة</strong> مش عارفة تقيس التقدم من وثائق.",
 linkback:"الوش التاني لمميزات p9. والـ [[refactoring]] هيرجع كممارسة في [[Extreme Programming]] في Lecture 2.",
 q:{text:"بعد 20 increment كل تعديل بقى ياخد أسبوعين بدل يومين. السبب المتوقع:",opts:["Process not visible","تدهور الـ structure من غير refactoring","Requirements ثابتة زيادة","مفيش feedback من العميل"],correct:1,why:"البطء المتزايد علامة [[structure degradation]]. الـ [[visibility]] مشكلة إدارة ومتابعة مش بطء تعديل."}},
{id:"p11",title:"Reuse-oriented software engineering",
 idea:"النظام بيتجمع من [[existing components]] أو أنظمة [[COTS]] بدل ما يتكتب من الصفر.",
 body:`<p>[[COTS = Commercial-off-the-shelf]]: منتج جاهز بتشتريه. السلايد بتقول إن الـ [[reuse]] بقى <strong>[[the standard approach]]</strong> لأنواع كتير من أنظمة الـ [[business]].</p>`+FG(REUSE,"المراحل زي ما هي مرسومة في السلايد")+`<p>المراحل المميزة: [[component analysis → requirements modification → system design with reuse → development and integration]].</p><p>لاحظ إن الـ [[requirements]] هي اللي بتتعدل عشان تناسب المكونات المتاحة، مش العكس.</p>`,
 example:"محل عايز موقع بيع: بدل ما يكتبه، ياخد [[Shopify]] جاهز ويعدّل طلباته على اللي المنصة بتقدمه.",
 mistake:"تنسى خطوة [[requirements modification]] أو تحطها قبل [[component analysis]]. لازم تشوف المتاح الأول.",
 linkback:"التالت من نماذج p6. موضوع الـ [[reuse]] كامل هيرجع في Lecture 8 و9 ([[architectural]] و[[design patterns]]).",
 q:{text:"إيه اللي بيحصل مباشرة بعد component analysis؟",opts:["System design with reuse","Requirements modification","System validation","Development and integration"],correct:1,why:"بعد ما عرفت المكونات المتاحة بتعدل الطلبات عشان تستفيد منها، وبعدها تصمم."}},
{id:"p12",title:"اختار الـ model",
 idea:"اسأل: الطلبات ثابتة؟ محتاج تسليم بدري؟ فيه مكونات جاهزة؟ الإجابة بتحدد الـ [[model]].",
 body:`<table><tr><th>لو السؤال فيه</th><th>الإجابة</th></tr><tr><td>طلبات واضحة وثابتة، كذا موقع، مشروع ضخم</td><td>[[Waterfall]]</td></tr><tr><td>تغيير، [[feedback]]، تسليم سريع</td><td>[[Incremental]]</td></tr><tr><td>[[COTS]]، مكونات جاهزة، تجميع</td><td>[[Reuse-oriented]]</td></tr></table><h3>صنّف كل حالة</h3><div class="drill" data-drill="pm"></div>`,
 example:"نفس فكرة اختيار مواصلة: القطر لمسار ثابت، التاكسي لو هتغير رأيك في الطريق، ولو صاحبك رايح نفس المكان اركب معاه.",
 mistake:"تختار [[model]] واحد وتقول هو الصح دايماً. في الامتحان اكتب السبب من وصف الحالة.",
 linkback:"بيجمع p7 لـ p11. Lecture 2 بتكمل بالـ [[agile]] بالتفصيل.",
 q:{text:"مستشفى عايزة نظام حسابات، ولقت منتج جاهز بيغطي 90% من طلباتها. الأنسب:",opts:["Waterfall","Reuse-oriented","Incremental من الصفر","ولا واحد"],correct:1,why:"[[COTS]] مناسب موجود، فتعدّل الـ 10% الباقية من الطلبات أو تكمّلها وتدمج."}}
];

const EN=[
{id:"p1",title:"Why software engineering at all?",
 idea:"Software runs national economies, yet only 31% of projects succeed. This course is about building software without joining the other 69%.",
 body:`<p>The slide's reasons: the economies of all developed nations depend on software; more and more systems are software controlled; and spending on it is a significant fraction of GNP (Gross National Product). Software engineering is concerned with <strong>theories, methods and tools for professional software development</strong>.</p>
 <h3>Standish Group CHAOS Report (2020)</h3>
 <table><tr><th>Outcome</th><th>Share</th><th>Meaning</th></tr><tr><td>Successful</td><td>31%</td><td>On time, within budget, with the required features and functions</td></tr><tr><td>Challenged</td><td>50%</td><td>Completed, but with delays, cost overruns or reduced functionality</td></tr><tr><td>Failed</td><td>19%</td><td>Cancelled before completion, or delivered but never used</td></tr></table>`,
 example:"A contractor who finishes the building a year late at double the cost: challenged. One who stops at the third floor and leaves: failed.",
 mistake:"Calling a late project failed. If it was completed and is used, it is challenged. Failed means cancelled, or delivered and never used.",
 linkback:"This is the first idea of the course. Everything after it is a way to shrink that 69%.",
 q:{text:"A system was delivered complete but 6 months late, and is used daily. CHAOS calls it:",opts:["Successful","Challenged","Failed","Cancelled"],correct:1,why:"Completed with a delay means challenged. Successful needs time, budget and features all together."}},
{id:"p2",title:"What software and software engineering are",
 idea:"Software is not only code: it is the programs <strong>and their documentation</strong>. Software engineering covers every aspect of producing it.",
 body:`<ul><li>Software: <em>computer programs and associated documentation</em>. It may be developed for a particular customer or for a general market.</li>
 <li>Good software delivers the required functionality and performance (useful) and is flexible, usable, reliable, available, affordable and maintainable. The slide adds that this is greatly influenced by <strong>how it is designed and written</strong>.</li>
 <li>Software engineering: <em>an engineering discipline that is concerned with all aspects of software production</em>.</li></ul>
 <p>The FAQ slide lists four fundamental activities: specification, development, validation, evolution.</p>`,
 example:"A delivery app that works but has no notes on how to install or change it is a program; as a software product, half of it is missing.",
 mistake:"Writing that software is the code. The definition must include associated documentation.",
 linkback:"The challenged projects in p1 usually missed one of these attributes or did one of the four activities badly.",
 q:{text:"Which describes software engineering best?",opts:["Writing code quickly","Studying theories of computation","A discipline concerned with all aspects of software production","Designing hardware and software together"],correct:2,why:"The definition is all aspects of software production. Theory is computer science; hardware plus software is system engineering."}},
{id:"p3",title:"SE vs CS vs system engineering, and the boundary",
 idea:"CS is theory, SE is practice, and system engineering is wider because it includes hardware. SE is part of it.",
 body:`<table><tr><th>Field</th><th>Concerned with</th></tr><tr><td>Computer science</td><td>Theory and fundamentals</td></tr><tr><td>Software engineering</td><td>The practicalities of developing and delivering useful software</td></tr><tr><td>System engineering</td><td>All aspects of computer-based systems: hardware, software and process engineering</td></tr></table>
 <h3>Three words you will meet all term</h3><ul><li>System boundary: a <strong>conceptual</strong> line dividing the system we study from "everything else", i.e. its scope.</li><li>Environment: things that are <strong>not part</strong> of the system but can affect it or be affected by it.</li><li>Domain: a particular area of interest.</li></ul>`,
 example:"An ATM: the code is software engineering; the code, screen, cash drawer and bank procedures are system engineering. The customer and the central bank are in the environment. The domain is banking.",
 mistake:"Saying the environment is part of the system. It is outside the boundary, with influence in both directions.",
 linkback:"p2 defined SE alone; here it stands next to its neighbours. The boundary returns as a box in use case diagrams (Lecture 4).",
 q:{text:"In a library system, the member borrowing a book is:",opts:["Part of the system","Part of the environment","The system boundary","The domain"],correct:1,why:"The member is outside and interacts with the system, so belongs to the environment. The domain is libraries as a field."}},
{id:"p4",title:"The software process and process models",
 idea:"A process is a structured set of activities for building a system. A process model is an abstract description of a process from one perspective.",
 body:`<p>Definition: <em>a structured set of activities required to develop a software system</em>. There are many processes, but all involve:</p>
 <table><tr><th>Activity</th><th>It answers</th></tr><tr><td>Specification</td><td>What should the system do?</td></tr><tr><td>Design</td><td>How is the system organised?</td></tr><tr><td>Implementation</td><td>Building the system</td></tr><tr><td>Validation (Testing)</td><td>Does it do what the <strong>customer</strong> wants?</td></tr><tr><td>Evolution (Maintenance)</td><td>Changing it as customer needs change</td></tr></table>
 <p>A software process model is an abstract representation of a process: a simplification showing one side.</p>
 <p>Note: Lecture 0 counts four, because it merges design and implementation into development. Both lists are correct.</p>`,
 example:"The cooking you actually do for a cake is the process. The three-step drawing in the book is a process model.",
 mistake:"Mixing validation with specification: validation checks that the result is what the customer wants; specification decides what they want.",
 linkback:"These are the activities of p2 in more detail. Every model that follows is the same activities in a different arrangement.",
 q:{text:"A year after launch the customer asks for wallet payment and the team changes the system. This activity is:",opts:["Specification","Validation","Evolution","Design"],correct:2,why:"Changing a running system in response to a new need is evolution (maintenance)."}},
{id:"p5",title:"Plan-driven or agile?",
 idea:"Plan-driven: everything is planned in advance and progress is measured against the plan. Agile: planning is incremental and change is easier.",
 body:`<table><tr><th></th><th>Plan-driven</th><th>Agile</th></tr><tr><td>Planning</td><td>All activities planned in advance</td><td>Planning is incremental</td></tr><tr><td>Progress</td><td>Measured against the plan</td><td>By working versions (extra)</td></tr><tr><td>Changing requirements</td><td>Hard</td><td>Easier</td></tr></table>
 <p>Two sentences to know: <strong>most practical processes include elements of both</strong>, and <strong>there are no right or wrong software processes</strong>.</p>`,
 example:"A tour with an hour-by-hour printed programme is plan-driven. A trip where you decide each night about tomorrow is agile.",
 mistake:"\"Agile means no planning.\" There is planning, done in steps.",
 linkback:"p4 listed the activities; the question here is whether you plan them all at once or bit by bit.",
 q:{text:"Which is true according to the slides?",opts:["Agile is always better than plan-driven","Practical processes usually contain elements of both","Plan-driven has no testing","Agile has no planning"],correct:1,why:"The slide says most practical processes include both, and no process is right or wrong in itself."}},
{id:"p6",title:"The three process models",
 idea:"Waterfall has separate phases, incremental interleaves them, and reuse-oriented assembles existing components.",
 body:`<table><tr><th>Model</th><th>Idea</th><th>Plan-driven / agile</th></tr><tr><td>Waterfall</td><td>Separate and distinct phases of specification and development</td><td>Plan-driven only</td></tr><tr><td>Incremental development</td><td>Specification, development and validation are interleaved</td><td>Either</td></tr><tr><td>Reuse-oriented</td><td>Assembled from existing components</td><td>Either</td></tr></table>
 <p>In practice most large systems use elements of all three.</p>`,
 example:"A house with full drawings before the first brick: waterfall. A house where you build a room, move in and extend: incremental. A house from ready-made units: reuse.",
 mistake:"Thinking incremental equals agile. The slide says it may be plan driven or agile.",
 linkback:"Waterfall is the direct application of plan-driven from p5.",
 q:{text:"Which model do the slides describe as plan-driven only?",opts:["Incremental","Reuse-oriented","Waterfall","None"],correct:2,why:"The other two are marked may be plan-driven or agile. Waterfall alone is labelled a plan-driven model."}},
{id:"p7",title:"Waterfall: the five phases",
 idea:"Five phases like a staircase; in principle a phase has to be complete before moving to the next.",
 body:FG(WATER,"The staircase as on the slide. Dashed arrows: going back from operation to any earlier phase")+`<ol><li>Requirements analysis and definition</li><li>System and software design</li><li>Implementation and <strong>unit</strong> testing</li><li>Integration and <strong>system</strong> testing</li><li>Operation and maintenance</li></ol>
 <p>The main drawback, in the slide's words: <strong>the difficulty of accommodating change after the process is underway</strong>.</p>`,
 example:"A production line: you do not paint the car before the body is done, and finding a wrong door after painting is expensive.",
 mistake:"Putting unit testing in the integration phase. Unit testing goes with implementation (phase 3); system testing goes with integration (phase 4).",
 linkback:"These are the activities of p4 in a row, each as its own phase.",
 q:{text:"In waterfall, what comes right after System and software design?",opts:["Integration and system testing","Implementation and unit testing","Operation and maintenance","Requirements definition"],correct:1,why:"After design you write and test each unit alone, then integrate and test the whole."}},
{id:"p8",title:"Waterfall: problems and when it fits",
 idea:"It fits only when requirements are well understood and change is limited, which is rare in business systems.",
 body:`<p>Inflexible partitioning of the project into distinct stages makes it difficult to respond to changing requirements.</p><ul><li>Appropriate <strong>only</strong> when requirements are well-understood and changes will be fairly limited during design.</li><li>Few business systems have stable requirements.</li><li>Mostly used for <strong>large systems engineering projects</strong> developed at <strong>several sites</strong>.</li></ul>
 <p>Why several sites? A fixed plan and fixed documents make it easier to coordinate distant teams (extra explanation).</p>`,
 example:"Satellite control with fixed specifications and three companies working on it: waterfall makes sense. A delivery app with a new idea each week: no.",
 mistake:"Writing that waterfall is obsolete. The slide says it is used in large multi-site projects.",
 linkback:"The drawback in p7 (hard to change) directly causes the conditions here.",
 q:{text:"Which project suits waterfall best?",opts:["A startup still testing its idea","A large system with stable requirements built at 3 sites","An app whose customer changes their mind weekly","A business system with unclear requirements"],correct:1,why:"Both conditions hold: stable requirements and a large multi-site project. The others all involve change."}},
{id:"p9",title:"Incremental development: idea and benefits",
 idea:"The system is built and delivered in small parts called increments; each adds features until it is complete.",
 body:FG(INCR,"Concurrent activities: all three run together and produce versions")+`<p>It combines structured planning with iterative development, and allows changes in later increments.</p>
 <h3>The three benefits</h3><ol><li>The cost of accommodating changing requirements is <strong>reduced</strong>.</li><li>It is easier to get customer feedback on work already done.</li><li>More rapid delivery and deployment of useful software.</li></ol>`,
 example:"A restaurant opens with five dishes, listens to customers and extends the menu monthly, instead of waiting a year for the full menu.",
 mistake:"Thinking the first increment is only a drawing. It is a <strong>working</strong> part the customer can use.",
 linkback:"It fixes waterfall's biggest weakness (p8): change becomes cheaper.",
 q:{text:"Why is change cheaper in incremental development?",opts:["Because there is no documentation at all","Because less work is redone when a requirement changes between increments","Because the customer stays silent","Because all code already exists"],correct:1,why:"The parts not yet built need no rework, and what exists is small. Ready-made code is the reuse idea."}},
{id:"p10",title:"Incremental: the two problems",
 idea:"The process is not visible to managers, and the structure degrades with each addition unless you refactor.",
 body:`<ol><li><strong>The process is not visible</strong>: managers need regular deliverables to measure progress, and with fast development it is not cost-effective to document every version.</li><li><strong>System structure tends to degrade</strong>: unless time and money go into refactoring, regular change corrupts the structure and later changes get harder and more costly.</li></ol>`,
 example:"A house that gains a room every year: after ten years the pipes and wires are tangled and nobody knows what runs where.",
 mistake:"\"Not visible\" does not mean the customer cannot see the product. It means <strong>management</strong> cannot measure progress from documents.",
 linkback:"The other side of p9's benefits. Refactoring returns as an Extreme Programming practice in Lecture 2.",
 q:{text:"After 20 increments each change takes two weeks instead of two days. The likely cause:",opts:["Process not visible","Structure degraded without refactoring","Requirements too stable","No customer feedback"],correct:1,why:"Growing slowness is the sign of structure degradation. Visibility is a management problem, not slow changes."}},
{id:"p11",title:"Reuse-oriented software engineering",
 idea:"The system is assembled from existing components or COTS systems instead of being written from scratch.",
 body:`<p>COTS = Commercial-off-the-shelf: a ready product you buy. The slide says reuse is now <strong>the standard approach</strong> for many types of business system.</p>`+FG(REUSE,"The stages as drawn on the slide")+`<p>The distinctive stages: component analysis → requirements modification → system design with reuse → development and integration.</p><p>Notice that the requirements are changed to suit the available components, not the other way round.</p>`,
 example:"A shop wants an online store: instead of writing one, it takes Shopify and adjusts its wishes to what the platform offers.",
 mistake:"Forgetting requirements modification, or placing it before component analysis. You must first see what is available.",
 linkback:"The third model of p6. Reuse gets its own lectures later: 8 and 9 (architectural and design patterns).",
 q:{text:"What comes directly after component analysis?",opts:["System design with reuse","Requirements modification","System validation","Development and integration"],correct:1,why:"Once you know the available components you modify the requirements to use them, and then design."}},
{id:"p12",title:"Choose the model",
 idea:"Ask: are requirements stable? Is early delivery needed? Are components available? The answers pick the model.",
 body:`<table><tr><th>If the question mentions</th><th>Answer</th></tr><tr><td>Clear stable requirements, several sites, huge project</td><td>Waterfall</td></tr><tr><td>Change, feedback, rapid delivery</td><td>Incremental</td></tr><tr><td>COTS, existing components, assembly</td><td>Reuse-oriented</td></tr></table><h3>Classify each case</h3><div class="drill" data-drill="pm"></div>`,
 example:"Like choosing transport: a train for a fixed route, a taxi if you may change your mind, and a friend's car if they are already going there.",
 mistake:"Picking one model as always right. In the exam, give the reason from the case description.",
 linkback:"It combines p7 to p11. Lecture 2 continues with agile in detail.",
 q:{text:"A hospital needs an accounting system and finds a ready product covering 90% of its needs. Best fit:",opts:["Waterfall","Reuse-oriented","Incremental from scratch","None"],correct:1,why:"A suitable COTS product exists, so you adjust or complete the remaining 10% and integrate."}}
];

const LECTURE=EX({
key:"software-engineering/01",
title:"Software Engineering - Lecture 1",
course:{ar:"Software Engineering",en:"Software Engineering"},
number:1,
meta:{
 ar:{title:"مذاكرة Software Engineering · Lecture 1",sub:"Introduction & Software Processes · CSC3201 · شرح بالعامية والمصطلحات بالإنجليزي",foot:'المحتوى كله مأخوذ من سلايدات [[Software Engineering 1, Lecture 0 & Lecture 1 (Dr. Heba Hamdy)]].'},
 en:{title:"Software Engineering · Lecture 1",sub:"Introduction & Software Processes · CSC3201 · study guide",foot:"All content comes from the Software Engineering 1 slides, Lecture 0 and Lecture 1 (Dr. Heba Hamdy)."}
},
parts:{ar:AR,en:EN},
drills:{pm:{choices:[{v:"W",label:"Waterfall"},{v:"I",label:"Incremental"},{v:"R",label:"Reuse-oriented"}],
 ar:[{t:"نظام دفاعي كبير بيتطور في 4 دول ومواصفاته ثابتة",a:"W",why:"طلبات ثابتة + كذا موقع."},{t:"العميل عايز نسخة شغالة بعد شهر وبعدين نزود",a:"I",why:"تسليم سريع على أجزاء."},{t:"تجميع نظام CRM من منتج COTS",a:"R",why:"[[COTS]] = [[reuse]]."},{t:"المديرين بيشتكوا إن مفيش deliverables منتظمة يقيسوا بيها",a:"I",why:"دي مشكلة [[process not visible]] في الـ [[incremental]]."},{t:"مينفعش تبدأ التصميم قبل ما وثيقة الطلبات تخلص",a:"W",why:"المرحلة لازم تكتمل قبل اللي بعدها."},{t:"عدّلنا الطلبات عشان تناسب المكونات المتاحة",a:"R",why:"[[Requirements modification]]."}],
 en:[{t:"A large defence system built in 4 countries with fixed specifications",a:"W",why:"Stable requirements plus several sites."},{t:"The customer wants a working version in a month, then additions",a:"I",why:"Rapid delivery in parts."},{t:"Assembling a CRM from a COTS product",a:"R",why:"COTS means reuse."},{t:"Managers complain there are no regular deliverables to measure",a:"I",why:"The process-not-visible problem of incremental."},{t:"Design may not start before the requirements document is finished",a:"W",why:"A phase must be complete before the next."},{t:"We changed the requirements to suit the available components",a:"R",why:"Requirements modification."}]}},
final:{ar:[
 {text:"حسب CHAOS 2020 نسبة المشاريع الـ challenged:",opts:["19%","31%","50%","69%"],correct:2,part:"p1",why:"31 ناجح، 50 [[challenged]]، 19 فشل."},
 {text:"تعريف الـ software في السلايد:",opts:["Source code فقط","Computer programs and associated documentation","أي حاجة بتشتغل على كمبيوتر","Programs and hardware"],correct:1,part:"p2",why:"البرامج مع وثائقها."},
 {text:"العلاقة بين SE و system engineering:",opts:["نفس الحاجة","System engineering جزء من SE","SE جزء من system engineering","مفيش علاقة"],correct:2,part:"p3",why:"[[SE is part of this more general process]]."},
 {text:"الـ system boundary هو:",opts:["جدار حقيقي حوالين السيرفرات","خط تخيلي بيحدد الـ scope","واجهة المستخدم","قائمة الـ stakeholders"],correct:1,part:"p3",why:"[[a conceptual line]]."},
 {text:"أنهي نشاط بيتأكد إن النظام بيعمل اللي العميل عايزه؟",opts:["Specification","Design","Validation","Evolution"],correct:2,part:"p4",why:"[[checking that it does what the customer wants]]."},
 {text:"\"There are no right or wrong software processes\" معناها:",opts:["أي process ينفع لأي مشروع","الاختيار بيعتمد على المشروع","الـ process مش مهمة","لازم تستخدم الاتنين دايماً"],correct:1,part:"p5",why:"مفيش أفضلية مطلقة، فيه مناسب للحالة."},
 {text:"System testing في الـ waterfall بيحصل مع:",opts:["Implementation","Integration","Design","Maintenance"],correct:1,part:"p7",why:"المرحلة الرابعة: [[Integration and system testing]]."},
 {text:"العيب الأساسي في waterfall:",opts:["كتر النسخ","صعوبة استيعاب التغيير بعد البدء","مفيش documentation","محتاج COTS"],correct:1,part:"p7",why:"نص السلايد."},
 {text:"أنهي واحدة مش من مميزات incremental؟",opts:["تكلفة تغيير أقل","Feedback أسهل","Process visible أكتر للإدارة","تسليم أسرع"],correct:2,part:"p10",why:"العكس: [[the process is not visible]]."},
 {text:"إيه اللي بيمنع تدهور الـ structure في incremental؟",opts:["Refactoring","زيادة المبرمجين","وثائق لكل نسخة","تثبيت الطلبات"],correct:0,part:"p10",why:"لازم وقت وفلوس على الـ [[refactoring]]."},
 {text:"COTS اختصار لـ:",opts:["Component-oriented test system","Commercial-off-the-shelf","Cost of the software","Customer-owned technical spec"],correct:1,part:"p11",why:"منتج تجاري جاهز."},
 {text:"في incremental، الـ specification والـ development والـ validation:",opts:["منفصلين تماماً","متداخلين","بيتعملوا مرة واحدة في الآخر","بيعملهم العميل"],correct:1,part:"p6",why:"[[interleaved]]."}],
 en:[
 {text:"In CHAOS 2020 the share of challenged projects is:",opts:["19%","31%","50%","69%"],correct:2,part:"p1",why:"31 successful, 50 challenged, 19 failed."},
 {text:"The slide's definition of software:",opts:["Source code only","Computer programs and associated documentation","Anything that runs on a computer","Programs and hardware"],correct:1,part:"p2",why:"Programs together with their documentation."},
 {text:"How do SE and system engineering relate?",opts:["They are the same","System engineering is part of SE","SE is part of system engineering","They are unrelated"],correct:2,part:"p3",why:"SE is part of this more general process."},
 {text:"The system boundary is:",opts:["A physical wall around the servers","A conceptual line that sets the scope","The user interface","The list of stakeholders"],correct:1,part:"p3",why:"A conceptual line."},
 {text:"Which activity checks the system does what the customer wants?",opts:["Specification","Design","Validation","Evolution"],correct:2,part:"p4",why:"That is the slide's definition of validation."},
 {text:"\"There are no right or wrong software processes\" means:",opts:["Any process suits any project","The choice depends on the project","The process does not matter","You must always use both"],correct:1,part:"p5",why:"None is best in general; one fits the case better."},
 {text:"In waterfall, system testing happens with:",opts:["Implementation","Integration","Design","Maintenance"],correct:1,part:"p7",why:"Phase four is integration and system testing."},
 {text:"The main drawback of waterfall:",opts:["Too many versions","Difficulty accommodating change once underway","No documentation","It needs COTS"],correct:1,part:"p7",why:"The slide's own words."},
 {text:"Which is NOT a benefit of incremental development?",opts:["Lower cost of change","Easier feedback","A process more visible to management","Faster delivery"],correct:2,part:"p10",why:"The opposite: the process is not visible."},
 {text:"What prevents structure degradation in incremental development?",opts:["Refactoring","More programmers","Documents for every version","Freezing requirements"],correct:0,part:"p10",why:"Time and money must go into refactoring."},
 {text:"COTS stands for:",opts:["Component-oriented test system","Commercial-off-the-shelf","Cost of the software","Customer-owned technical spec"],correct:1,part:"p11",why:"A ready commercial product."},
 {text:"In incremental development, specification, development and validation are:",opts:["Completely separate","Interleaved","All done once at the end","Done by the customer"],correct:1,part:"p6",why:"The slide says interleaved."}]},
keyPoints:{ar:[
 "[[CHAOS 2020]]: 31% [[successful]]، 50% [[challenged]]، 19% [[failed]].",
 "[[Software = programs + associated documentation]].",
 "[[SE = all aspects of software production]]، وهي جزء من [[system engineering]].",
 "الأنشطة: [[specification, design, implementation, validation, evolution]].",
 "[[Waterfall]]: 5 مراحل منفصلة، [[plan-driven]]، للطلبات الثابتة والمشاريع الكبيرة متعددة المواقع. عيبه التغيير.",
 "[[Incremental]]: +تغيير أرخص، +[[feedback]]، +تسليم أسرع. −[[not visible]]، −[[structure degrades]].",
 "[[Reuse]]: [[component analysis → requirements modification → design with reuse → integration]]."],
 en:[
 "CHAOS 2020: 31% successful, 50% challenged, 19% failed.",
 "Software = programs + associated documentation.",
 "SE = all aspects of software production, and is part of system engineering.",
 "Activities: specification, design, implementation, validation, evolution.",
 "Waterfall: 5 separate phases, plan-driven, for stable requirements and large multi-site projects. Weak at change.",
 "Incremental: + cheaper change, + feedback, + faster delivery. − not visible, − structure degrades.",
 "Reuse: component analysis → requirements modification → design with reuse → integration."]},
glossary:[
 ["Software","برامج ووثائقها","Programs and associated documentation"],
 ["Software engineering","هندسة كل جوانب إنتاج الـ software","Discipline covering all aspects of software production"],
 ["System boundary","خط تخيلي بيحدد نطاق النظام","Conceptual line defining the system's scope"],
 ["Environment","اللي بره النظام وبيأثر فيه أو بيتأثر","Outside things that affect or are affected by the system"],
 ["Domain","مجال اهتمام معين","A particular area of interest"],
 ["Software process","أنشطة منظمة لبناء النظام","Structured set of activities to develop a system"],
 ["Process model","وصف مجرد للـ process","Abstract representation of a process"],
 ["Plan-driven","كل حاجة متخططة مقدماً","All activities planned in advance"],
 ["Agile","تخطيط على دفعات وتغيير أسهل","Incremental planning, easier change"],
 ["Waterfall","مراحل منفصلة ورا بعض","Separate sequential phases"],
 ["Increment","جزء شغال بيتضاف للنظام","A working part added to the system"],
 ["Refactoring","تحسين هيكل الكود من غير تغيير وظيفته","Improving structure without changing behaviour"],
 ["COTS","منتج تجاري جاهز","Commercial-off-the-shelf system"]],
tables:[{title:{ar:"مقارنة النماذج",en:"Models compared"},head:{ar:["Model","أنسب لما","العيب"],en:["Model","Best when","Weakness"]},en:[0],rows:[
 ["Waterfall",{ar:"طلبات ثابتة، مشروع كبير، كذا موقع",en:"Stable requirements, large, several sites"},{ar:"التغيير صعب",en:"Change is hard"}],
 ["Incremental",{ar:"طلبات بتتغير، محتاج تسليم بدري",en:"Changing requirements, early delivery"},{ar:"مش visible، الهيكل بيتدهور",en:"Not visible, structure degrades"}],
 ["Reuse-oriented",{ar:"فيه مكونات أو COTS مناسبة",en:"Suitable components or COTS exist"},{ar:"بتعدّل طلباتك على المتاح",en:"You bend requirements to what exists"}]]},
 {title:{ar:"توزيع الدرجات (Lecture 0)",en:"Assessment (Lecture 0)"},head:{ar:["البند","النسبة"],en:["Item","Share"]},en:[0],rows:[["Group project (2 phases)","25%"],["3 quizzes","10%"],["Participation & attendance","5%"],["Midterm","20%"],["Final written exam","40%"]]}]
});
