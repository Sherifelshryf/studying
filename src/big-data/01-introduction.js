/* Big Data · Lecture −1 · Introduction to Big Data and Big Data Analytics
   Source: "Lecture -1 introduction to Big Data.pdf" (Dr Ramy Ebeid, ECU), 67 slides. */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الداتا اتغيرت إزاي، ووحدات قياسها",
 idea:"زمان شركات قليلة بس هي اللي بتنتج داتا والباقي بيستهلك. دلوقتي كلنا بننتج داتا وكلنا بنستهلكها، وده اللي فجّر حجمها.",
 body:`<p>المحاضرة بتبدأ بجملة: <span class="en">The Model of Generating/Consuming Data has Changed</span>.</p>
 <ul><li><span class="en">Old Model</span>: شركات قليلة بتنتج الداتا، وكل الناس التانية بتستهلكها.</li>
 <li><span class="en">New Model</span>: كلنا بننتج داتا، وكلنا بنستهلك داتا.</li></ul>
 <p>وعشان تحس بالأحجام، السلايد بيدي جدول الوحدات. كل وحدة أكبر من اللي قبلها بـ 2<sup>10</sup> = 1024 مرة بالظبط (تقريباً ألف):</p>
 <table><tr><th>الوحدة</th><th>الحجم بالظبط</th><th>تقريباً</th><th>مثال من السلايد</th></tr>
 <tr><td class="en">KB</td><td>2<sup>10</sup> = 1024 bytes</td><td>10<sup>3</sup> (ألف)</td><td>نكتة عادية</td></tr>
 <tr><td class="en">MB</td><td>2<sup>20</sup> bytes</td><td>10<sup>6</sup> (مليون)</td><td>أعمال Shakespeare كلها = 5MB</td></tr>
 <tr><td class="en">GB</td><td>2<sup>30</sup> bytes</td><td>10<sup>9</sup> (مليار)</td><td>رف كتب طوله ١٠ ياردة = 1GB</td></tr>
 <tr><td class="en">TB</td><td>2<sup>40</sup> bytes</td><td>10<sup>12</sup></td><td>كل أشعة مستشفى كبيرة = 1TB، والتويتات اليومية = 121TB</td></tr>
 <tr><td class="en">PB</td><td>2<sup>50</sup> bytes</td><td>10<sup>15</sup></td><td>كل مكتبات الأبحاث الأكاديمية في أمريكا = 2PB، واللي Google بتعالجه في يوم = 24PB</td></tr>
 <tr><td class="en">EB</td><td>2<sup>60</sup> bytes</td><td>10<sup>18</sup></td><td>كل الداتا اللي اتعملت في العالم سنة 2006 = 161EB</td></tr>
 <tr><td class="en">ZB</td><td>2<sup>70</sup> bytes</td><td>10<sup>21</sup></td><td>داتا العالم سنة 2012 = 2.7ZB، والمتوقع 44ZB سنة 2020</td></tr>
 <tr><td class="en">YB</td><td>2<sup>80</sup> bytes</td><td>10<sup>24</sup></td><td>—</td></tr></table>
 <p>السلايد معلّم من الـ <span class="en">PB</span> وانت طالع بكلمة <span class="en">BIG DATA</span>، يعني الأحجام دي هي اللي بنتكلم عنها في الكورس.</p>`,
 example:"زمان كانت الجرنال بيكتبها صحفيين وانت بتقرا بس. دلوقتي انت بتكتب بوست، وتصوّر ستوري، وتعمل لايك، وكل حركة من دول داتا جديدة. ملايين الناس بيعملوا كده كل ثانية.",
 mistake:"افتكار إن 1KB = 1000 byte بالظبط. هي 1024 byte (2^10)، والألف ده التقريب بس. وخلي بالك من الترتيب: KB ← MB ← GB ← TB ← PB ← EB ← ZB ← YB، وكل خطوة ×1024.",
 linkback:"دي أول نقطة في الكورس. كل اللي جاي مبني على فكرة إن الداتا كبرت لدرجة إن الأدوات القديمة مش قادرة عليها.",
 q:{text:"الوحدة اللي بعد الـ PB على طول هي:",opts:["TB","EB","ZB","YB"],correct:1,why:"الترتيب: TB ← PB ← EB ← ZB ← YB. فاللي بعد الـ PB هي الـ EB (exabyte)."}},

{id:"p2",title:"إيه اللي خلّى الداتا تكبر كده",
 idea:"أربع أسباب في المحاضرة: تطور التكنولوجيا، الـ IoT، السوشيال ميديا، وقطاعات تانية زي البنوك والمستشفيات.",
 body:`<p>السلايدات من ٥ لـ ٨ بتشرح <span class="en">Evolution of Big Data</span> بأربع أسباب:</p>
 <ol><li><span class="en">Evolution of Technology</span>: التليفون الأرضي بقى موبايل، الكمبيوتر الـ Desktop بقى Cloud، والعربية العادية بقت <span class="en">Smart Car</span> مليانة حساسات.</li>
 <li><span class="en">IoT</span> (Internet of Things): أي حاجة بقت متوصلة بالنت: كونتينرات الشحن، العدادات، الموبايلات، الحاجات اللي بتتلبس، الحيوانات، عربيات السوبرماركت، العربيات، طلمبات البنزين، توربينات الرياح، الكاميرات، عدادات الركن، إشارات المرور. السلايد بيقول <span class="en">IoT: 50 Billion devices by 2020</span>.</li>
 <li><span class="en">Social Media</span>: في دقيقة واحدة السلايد بيقول: 1,736,111 صورة Instagram، و4,166,667 لايك و200,000 صورة على Facebook، و347,222 تويتة، و204,000,000 إيميل، و300 ساعة فيديو بتترفع على YouTube.</li>
 <li><span class="en">Other Factors</span>: قطاعات كلها بتطلّع داتا: Retail، Banking &amp; Finance، Insurance، Media &amp; Entertainment، Transportation، Healthcare، Government، Education.</li></ol>`,
 example:"عربيتك لو حديثة فيها حساسات للسرعة والفرامل والكاوتش والـ GPS، وكلها بتبعت قراءات كل ثانية. عربية واحدة بتطلّع داتا في يوم أكتر من اللي كان بيطلّعه مصنع كامل زمان.",
 mistake:"الطالب بيحصر الـ Big Data في السوشيال ميديا بس. المحاضرة بتحط الـ IoT والحساسات كسبب أساسي، وفي الجزء الجاي هتلاقي إن داتا الأجهزة أكبر بكتير من داتا البشر.",
 linkback:"في الجزء اللي فات شفنا إن كلنا بقينا ننتج داتا. هنا بنشوف مين بالظبط بيطلّعها: إحنا (social media) والأجهزة (IoT) والقطاعات المختلفة.",
 q:{text:"عداد كهربا ذكي بيبعت قراءته كل ربع ساعة. ده تابع لأنهي سبب من أسباب تطور الـ Big Data؟",opts:["Social Media","IoT","Evolution of Technology فقط لأنه جهاز جديد","مش Big Data أصلاً"],correct:1,why:"جهاز متوصل بالنت وبيبعت داتا لوحده، وده تعريف الـ IoT. والـ Smart Meter مكتوب صريح في رسمة الـ IoT في السلايد."}},

{id:"p3",title:"مصادر الـ Big Data",
 idea:"الداتا يا إما Human Generated (إيميلات، صور، تويتات) يا إما Machine Generated (حساسات و logs)، والتانية أكبر بمراحل.",
 body:`<ul><li><span class="en">Human Generated Data</span>: الإيميلات والمستندات والصور والتويتات. بننتجها أسرع من أي وقت، وفكر في عدد الفيديوهات اللي بتترفع على YouTube.</li>
 <li><span class="en">Machine Generated Data</span>: نوع جديد. فيه <span class="en">sensor data</span> والـ <span class="en">logs</span> اللي بتطلّعها الأجهزة، زي <span class="en">email logs</span> و<span class="en">click stream logs</span>. والسلايد بيقول إنها <strong>orders of magnitude larger</strong> من الـ Human Generated.</li></ul>
 <h3>Web Data</h3>
 <ul><li><span class="en">Social media data</span>: Facebook و Twitter و LinkedIn بيطلّعوا كميات ضخمة. السلايد: 12+ TB تويتات كل يوم.</li>
 <li><span class="en">Click stream data</span>: لما المستخدم يتنقل في موقع، كل click بتتسجل عشان تتحلل بعدين (زي <span class="en">navigation patterns</span>). مهمة جداً في الإعلانات أونلاين والـ <span class="en">E-Commerce</span>. السلايد: 25+ TB log data كل يوم.</li></ul>
 <h3>Sensor data</h3>
 <p>حساسات في الطرق لمراقبة المرور وغيرها. أرقام السلايد: 30 مليار <span class="en">RFID tags</span> (كانوا 1.3 مليار سنة 2005)، و4.6 مليار موبايل بكاميرا، ومئات الملايين من أجهزة الـ GPS بتتباع كل سنة، و76 مليون <span class="en">smart meter</span> سنة 2009 وبقوا 200 مليون سنة 2014، وأكتر من 2 مليار إنسان على النت آخر 2011.</p>`,
 example:"لما تفتح أمازون وتدوّر على سماعة: البحث اللي كتبته Human Generated. بس كل ضغطة ووقت وقوفك على كل منتج والصفحة اللي خرجت منها، ده كله click stream بيتسجل لوحده، وهو Machine Generated وحجمه أضعاف اللي كتبته.",
 mistake:"افتكار إن الـ click stream دي Human Generated عشان الإنسان هو اللي بيدوس. المحاضرة بتحط الـ click stream logs صراحةً تحت Machine Generated، لأن السيستم هو اللي بيسجلها أوتوماتيك.",
 linkback:"الـ IoT من الجزء اللي فات هو بالظبط مصدر الـ sensor data هنا، والسوشيال ميديا هي الـ social media data تحت الـ Web Data.",
 q:{text:"حسب المحاضرة، أنهي نوع حجمه أكبر بمراحل؟",opts:["Human Generated Data","Machine Generated Data","الاتنين نفس الحجم","Web Data بس"],correct:1,why:"السلايد بيقول إن الـ Machine Generated Data أكبر من الـ Human Generated بـ orders of magnitude."}},

{id:"p4",title:"يعني إيه Big Data أصلاً؟",
 idea:"مفيش تعريف واحد، بس الفكرة: داتا كبيرة ومعقدة لدرجة إن أدوات معالجة الداتا التقليدية مش قادرة تتعامل معاها.",
 body:`<p>السلايد بيبدأ بـ <span class="en">No single standard definition</span>، وبعدين يدي التعريف ده:</p>
 <div class="box idea"><span class="en">Big data is the term for a collection of data sets so large and complex that it becomes difficult to process using traditional data processing applications.</span></div>
 <p>وتعريف تاني في سلايد ١٣: الـ Big Data بتوصف داتا فيها <span class="en">great variety</span> و<span class="en">huge volumes</span> و<span class="en">even more velocity</span>. وغير الحجم، هي معقدة لدرجة إن ولا أداة من أدوات إدارة الداتا التقليدية تقدر تخزنها أو تعالجها بكفاءة. والداتا ممكن تكون <span class="en">structured</span> أو <span class="en">semi structured</span> أو <span class="en">unstructured</span>.</p>
 <table><tr><th>الشركة</th><th>حجم الداتا</th><th>بتجمع في اليوم</th></tr>
 <tr><td class="en">Facebook</td><td>40 PB</td><td>100 TB</td></tr>
 <tr><td class="en">Yahoo</td><td>60 PB</td><td>—</td></tr>
 <tr><td class="en">Twitter</td><td>—</td><td>8 TB</td></tr>
 <tr><td class="en">eBay</td><td>40 PB</td><td>50 TB</td></tr></table>
 <p>أمثلة الـ Big Data في السلايد: تفاصيل الموبايلات، محتوى السوشيال ميديا، السجلات الطبية، الداتا المالية والمعاملات، عمليات البحث على النت، المستندات المالية، معلومات الطقس. وممكن تتولد من المستخدمين (إيميلات، صور، معاملات) أو من الأجهزة (IoT، خوارزميات ML).</p>`,
 example:"ملف Excel فيه ١٠٠ ألف صف تقدر تفتحه على اللابتوب، ده مش Big Data. سجلات كل المكالمات اللي عدّت على شبكة فودافون في سنة، دي مستحيل تفتحها على جهاز واحد أو تحطها في MySQL عادية، وهنا بقت Big Data.",
 mistake:"افتكار إن الـ Big Data معناها حجم كبير وخلاص. التعريف بيقول large <strong>and complex</strong>، والسلايد التاني بيزود variety و velocity. داتا كبيرة بس منظمة وبطيئة ممكن قاعدة بيانات عادية تشيلها.",
 linkback:"الأرقام هنا (Facebook 100TB في اليوم مثلاً) هي نتيجة الأسباب والمصادر اللي شفناها في الجزأين اللي فاتوا.",
 q:{text:"إيه اللي بيخلّي الداتا Big Data حسب تعريف المحاضرة؟",opts:["إنها أكبر من 1 TB","إنها كبيرة ومعقدة لدرجة إن أدوات المعالجة التقليدية مش قادرة عليها","إنها جاية من السوشيال ميديا","إنها unstructured بس"],correct:1,why:"التعريف مش رقم ثابت. هو مرتبط بعجز الأدوات التقليدية بسبب الحجم والتعقيد."}},

{id:"p5",title:"أنواع الداتا الرقمية: Structured و Semi و Unstructured",
 idea:"Structured ليها schema ثابتة زي جداول قواعد البيانات. Semi-structured فيها تركيب جزئي زي JSON و XML. Unstructured ملهاش شكل زي الصور والفيديو والنصوص.",
 body:`<table><tr><th></th><th class="en">Structured</th><th class="en">Semi-structured</th><th class="en">Unstructured</th></tr>
 <tr><td>التعريف</td><td>داتا ماشية على <span class="en">pre-defined schema/structure</span>، في صفوف وأعمدة، والبرنامج يستخدمها بسهولة. وفيه علاقات بين الكيانات زي الـ classes والـ objects.</td><td>اسمها كمان <span class="en">self describing structure</span>. مش ماشية على data model، بس فيها شوية تركيب. مش في شكل جاهز للبرنامج مباشرة.</td><td>مش ماشية على أي data model، ومش في شكل البرنامج يستخدمه بسهولة.</td></tr>
 <tr><td>أمثلة</td><td><span class="en">Databases</span>، RDBMS</td><td><span class="en">XML, JSON, HTML, Email, Web pages, CSV, TSV</span></td><td><span class="en">Audio, Video, Image, Natural language, Documents</span>، memos، chat rooms، PowerPoint، رسايل، أبحاث، body بتاع الإيميل</td></tr>
 <tr><td>نسبتها في المؤسسة</td><td>حوالي 10% في نص السلايد (والرسمة بتقول 20%)</td><td>حوالي 10%</td><td>حوالي 80%</td></tr></table>
 <p>والرسمة بتقارن كمان: الـ structured محتاجة تخزين أقل وأسهل في الإدارة والحماية بالأدوات القديمة، والـ unstructured محتاجة تخزين أكتر وأصعب في الإدارة والحماية.</p>
 <h3>صنّف كل حالة</h3>
 <div class="drill" data-drill="types"></div>`,
 example:"فاتورة سوبرماركت متخزنة في جدول (رقم الصنف، السعر، الكمية) دي structured. نفس الفاتورة مبعوتة كـ JSON من تطبيق الدليفري دي semi-structured. صورة الفاتورة اللي صورتها بموبايلك دي unstructured.",
 mistake:"الإيميل بيلخبط: الإيميل كـ نوع في الجدول مكتوب تحت semi-structured (لأن فيه حقول ثابتة: From و To و Subject و Date)، بس السلايد بيقول إن الـ body بتاع الإيميل نفسه (النص الحر) unstructured. وخد بالك إن السلايدات مش متفقة على نسبة الـ structured: النص بيقول 10% والرسمة 20%. اللي متفقين عليه إن الـ unstructured حوالي 80%.",
 linkback:"تعريف الـ Big Data في الجزء اللي فات قال إن الداتا ممكن تكون structured أو semi structured أو unstructured. هنا بنفهم كل واحدة يعني إيه.",
 q:{text:"ملف JSON راجع من API فيه أسماء الحقول جوه الداتا نفسها. ده نوعه إيه؟",opts:["Structured","Semi-structured","Unstructured","مش داتا رقمية"],correct:1,why:"الـ JSON فيه تركيب بيوصف نفسه (self describing) بس من غير schema ثابتة زي جداول قواعد البيانات، فهو semi-structured."}},

{id:"p6",title:"الـ 5 Vs: Volume و Velocity",
 idea:"Volume هو الحجم الضخم، و Velocity هي السرعة اللي الداتا بتتولد بيها كل دقيقة.",
 body:`<p>خصائص الـ Big Data معروفة باسم <span class="en">5 Vs</span>: <span class="en">Volume</span> و<span class="en">Velocity</span> و<span class="en">Variety</span> و<span class="en">Veracity</span> و<span class="en">Value</span>.</p>
 <h3>1st V: Volume</h3>
 <p>التعريف: <span class="en">Refers to the enormous volumes of data</span>. أرقام السلايد: زيادة <strong>44 ضعف</strong> من 2009 لـ 2020، من 0.8 زيتابايت لـ 35 زيتابايت، والحجم بيزيد <span class="en">exponentially</span>.</p>
 <h3>2nd V: Velocity</h3>
 <p>التعريف: <span class="en">Data is being generated at every minute</span>، أو زي ما الملخص بيقول: <span class="en">data is being generated at an alarming rate</span>. أمثلة الدقيقة الواحدة:</p>
 <table><tr><th>المنصة</th><th>في الدقيقة</th></tr>
 <tr><td class="en">Facebook</td><td>4,166,667 لايك</td></tr>
 <tr><td class="en">Twitter</td><td>347,222 تويتة</td></tr>
 <tr><td class="en">Reddit</td><td>18,327 صوت</td></tr>
 <tr><td class="en">Instagram</td><td>1,736,111 لايك</td></tr>
 <tr><td class="en">YouTube</td><td>300 ساعة فيديو جديد</td></tr></table>`,
 example:"Volume زي إن عندك مخزن فيه مليون كرتونة. Velocity زي إن فيه ١٠٠ عربية بتفرّغ كراتين جديدة كل دقيقة. ممكن تبقى عندك مشكلة في واحدة من غير التانية.",
 mistake:"خلط الـ Volume بالـ Velocity. السؤال اللي بيفرق: بنتكلم عن كام إجمالي (Volume)، ولا عن قد إيه بيتولد في وحدة الزمن (Velocity)؟ \"300 ساعة كل دقيقة\" ده Velocity.",
 linkback:"تعريف سلايد ١٣ قال huge volumes و more velocity. دول أول اتنين V، وأرقام السوشيال ميديا هنا هي نفسها اللي شفناها في أسباب التطور.",
 q:{text:"\"Twitter بيستقبل 347,222 تويتة كل دقيقة\" ده مثال على أنهي V؟",opts:["Volume","Velocity","Variety","Value"],correct:1,why:"الرقم بيوصف معدل التوليد في الدقيقة، وده Velocity."}},

{id:"p7",title:"الـ 5 Vs: Variety و Veracity و Value",
 idea:"Variety هي تنوع أشكال الداتا، و Veracity هي عدم الدقة والتناقضات فيها، و Value هي إنك تطلّع منها معنى صح.",
 body:`<h3>3rd V: Variety</h3>
 <p><span class="en">different kinds of data generated from various sources</span>: Structured (جداول)، و Semi-Structured (<span class="en">JSON, XML, CSV, TSV, E-mail</span>)، و Un-Structured (<span class="en">Log, Audio, Video, Image</span>).</p>
 <h3>4th V: Veracity</h3>
 <p><span class="en">uncertainties and inconsistencies in big data</span>. السلايد بيوري جدول فيه أعمدة <span class="en">Min, Max, Mean, SD</span>، وفيه خانات فاضية (?) وأرقام مش منطقية: صف الـ Min فيه 15000 والـ Max بتاعه 7.9، وصف الـ SD فيه 50000000 والـ Mean بتاعه 3.05. يعني الداتا نفسها مش موثوقة.</p>
 <h3>5th V: Value</h3>
 <p><span class="en">Mechanism to bring correct meaning out of the data</span>. الرسمة: بتحفر في الداتا الخام، تعدّيها على فلتر وتحليل، وتسأل: فيه <span class="en">Value</span>؟</p>
 <p>وآخر ملخص بيقول: <span class="en">V's associated with Big Data may grow with time</span>، يعني العدد مش مقفول على خمسة.</p>`,
 example:"استبيان أونلاين: الناس كتبت أعمارها، واحد كتب 250 وواحد ساب الخانة فاضية وواحد كتب \"كبير\". ده Veracity. الإجابات جات نصوص وصور وفويسات، ده Variety. وفي الآخر لو مطلعتش منه قرار تعمل بيه حاجة، يبقى مفيش Value.",
 mistake:"الخلط بين Veracity و Value. الـ Veracity عن جودة الداتا ودقتها (فيها غلط ولا لأ). الـ Value عن الفايدة اللي تطلع منها (هتعمل بيها إيه). داتا دقيقة جداً ممكن تكون من غير Value لو مش هتستخدمها في حاجة.",
 linkback:"الـ Variety هنا هي نفس التلات أنواع اللي شفناها في جزء أنواع الداتا الرقمية: structured و semi-structured و unstructured.",
 q:{text:"قاعدة بيانات فيها قيم ناقصة وأرقام متناقضة. دي مشكلة في أنهي V؟",opts:["Volume","Variety","Veracity","Velocity"],correct:2,why:"الـ Veracity هي uncertainties and inconsistencies in big data، يعني جودة ودقة الداتا."}},

{id:"p8",title:"قاعدة البيانات التقليدية مقابل الـ Big Data",
 idea:"التقليدي: سيرفر مركزي غالي وموثوق، structured بس، وله schema. الـ Big Data: clusters رخيصة ممكن تبوظ، كل أنواع الداتا، ومن غير schema.",
 body:`<table><tr><th></th><th>Traditional database / data warehouse</th><th>Big Data</th></tr>
 <tr><td rowspan="2"><strong>Data</strong></td><td>TB to PB</td><td>PB to ZB</td></tr>
 <tr><td>Only structured</td><td>structured and unstructured</td></tr>
 <tr><td rowspan="4"><strong>Hardware</strong></td><td>big central servers</td><td>computer clusters</td></tr>
 <tr><td>Expensive</td><td>Cost effective</td></tr>
 <tr><td>Hardware reliability</td><td>Unreliable HW</td></tr>
 <tr><td>Limited scalability</td><td>Scales further</td></tr>
 <tr><td rowspan="3"><strong>Software</strong></td><td>Centralized</td><td>Distributed</td></tr>
 <tr><td>Schema based</td><td>Not schema based</td></tr>
 <tr><td>Oracle / MySQL / SQL Server</td><td>Hadoop</td></tr></table>
 <p>النقطة اللي محتاجة فهم: الـ Big Data بتعتمد على <span class="en">Unreliable HW</span> عمداً. بدل سيرفر واحد غالي مستحيل يقع، بتستخدم أجهزة كتير عادية ورخيصة، وتتوقع إن أي واحد منهم ممكن يبوظ، والسوفتوير هو اللي بيتعامل مع ده.</p>`,
 example:"زي الفرق بين إنك تشتري أتوبيس واحد غالي جداً لنقل الموظفين، وبين إنك تأجر ٢٠ ميكروباص عادي. لو ميكروباص عطل الباقي يكمل، ولو الشغل زاد تزود ميكروباصات. الأتوبيس لو عطل الكل وقف، ولو الشغل زاد مش هتعرف تكبّره.",
 mistake:"افتكار إن Unreliable HW عيب في الـ Big Data. ده اختيار مقصود عشان التكلفة والـ scalability، والسوفتوير (زي HDFS) مبني من الأول على إنه يتوقع الأعطال، زي ما هنشوف في آخر المحاضرة.",
 linkback:"تعريف الـ Big Data قال difficult to process using traditional data processing applications. الجدول ده بيوضح بالظبط الأدوات التقليدية ناقصها إيه.",
 q:{text:"أنهي واحدة من دول من خصائص الـ Big Data حسب الجدول؟",opts:["Schema based","big central servers","Distributed و Not schema based","Hardware reliability"],correct:2,why:"Schema based و big central servers و Hardware reliability كلهم في عمود التقليدي. الـ Big Data: Distributed و Not schema based."}},

{id:"p9",title:"أدوات الـ Big Data",
 idea:"السوق مليان أدوات، والسلايد بيقسمها لطبقتين: Apps فوق (تحليل وعرض) و Infrastructure تحت (تخزين ومعالجة).",
 body:`<p>سلايد <span class="en">Big data tools</span> عبارة عن خريطة لوجوهات شركات، متقسمة كده:</p>
 <table><tr><th>الطبقة</th><th>الأقسام</th><th>أمثلة من السلايد</th></tr>
 <tr><td rowspan="5" class="en">Apps</td><td class="en">Vertical Apps</td><td class="en">Myrrix, Quantivo</td></tr>
 <tr><td class="en">Ad / Media Apps</td><td class="en">DataXu, Turn</td></tr>
 <tr><td class="en">Business Intelligence</td><td class="en">Cognos, IBM, Pentaho, Domo, Birst</td></tr>
 <tr><td class="en">Analytics and Visualization</td><td class="en">Tableau, SAS, Palantir, QlikView, Alteryx, TIBCO</td></tr>
 <tr><td class="en">Operational Intelligence / Data As A Service</td><td class="en">Splunk, Loggly, Kaggle, Factual</td></tr>
 <tr><td rowspan="4" class="en">Infrastructure</td><td class="en">Analytics Infrastructure</td><td class="en">Cloudera, Hortonworks, MapR, Vertica</td></tr>
 <tr><td class="en">Operational Infrastructure</td><td class="en">10gen (MongoDB), Couchbase, VoltDB</td></tr>
 <tr><td class="en">Infrastructure As A Service</td><td class="en">Qubole, Mortar</td></tr>
 <tr><td class="en">Structured Databases</td><td class="en">Oracle, SQL Server, MySQL, Sybase, IBM DB2</td></tr>
 <tr><td class="en">Technologies</td><td>—</td><td class="en">HBase, Cassandra, Hadoop</td></tr></table>
 <p>مش مطلوب تحفظ كل اسم. المهم تفهم التقسيم: فيه أدوات بتخزن وتعالج (Infrastructure)، وأدوات بتحلل وتعرض للبيزنس (Apps).</p>`,
 example:"زي مطعم: المطبخ والتلاجات والمخازن هم الـ Infrastructure، والمنيو والجرسون اللي بيقدم للزبون هم الـ Apps. الزبون (المدير) بيشوف التقرير الحلو بس، بس من غير المطبخ مفيش أكل.",
 mistake:"افتكار إن Hadoop أداة تحليل وعرض زي Tableau. Hadoop تحت في طبقة الـ Technologies/Infrastructure، يعني تخزين ومعالجة. والـ dashboards بتتعمل بأدوات الـ Apps فوقه.",
 linkback:"آخر صف في جدول المقارنة اللي فات كان Oracle/MySQL للتقليدي و Hadoop للـ Big Data. هنا شايفين الاتنين في الخريطة: Oracle تحت Structured Databases، و Hadoop تحت Technologies.",
 q:{text:"Tableau و QlikView في خريطة الأدوات تحت أنهي قسم؟",opts:["Structured Databases","Analytics and Visualization","Infrastructure As A Service","Technologies"],correct:1,why:"الاتنين أدوات تحليل وعرض، وده قسم Analytics and Visualization في طبقة الـ Apps."}},

{id:"p10",title:"الـ Big Data Analytics ومراحله",
 idea:"الـ Big Data Analytics بيدوّر في داتا كبيرة ومتنوعة على أنماط مستخبية وعلاقات و insights، وبيمشي على ٥ مراحل.",
 body:`<p>التعريف من السلايد:</p>
 <div class="box idea"><span class="en">"Big data analytics examines large and different types of data to uncover hidden patterns, correlations and other insights"</span></div>
 <p>والمراحل الخمسة (<span class="en">Stages in Big data analytics</span>) بالترتيب، وهي دايرة:</p>
 <ol><li><span class="en">Identifying Problem</span>: إيه المشكلة اللي عايز تحلها.</li>
 <li><span class="en">Designing Data Requirement</span>: محتاج داتا إيه عشان تحلها.</li>
 <li><span class="en">Pre-processing Data</span>: تنضيف وتجهيز الداتا.</li>
 <li><span class="en">Performing Analytics Over Data</span>: التحليل نفسه.</li>
 <li><span class="en">Visualizing Data</span>: عرض النتايج في رسومات تتفهم.</li></ol>`,
 example:"سلسلة صيدليات عايزة تعرف ليه المبيعات قلت في فرع معين: تحدد المشكلة، تقرر محتاجة داتا المبيعات والزباين والمنافسين حوالين الفرع، تنضف الداتا، تحللها، وتعرض للمدير رسمة توضح إن صيدلية جديدة فتحت جنبهم.",
 mistake:"البدء بالتحليل على طول. المرحلة الأولى تحديد المشكلة، والتانية تحديد الداتا المطلوبة، وبعدين التنضيف. ولو سألك عن المرحلة قبل الـ Visualizing فهي Performing Analytics.",
 linkback:"الـ Value (آخر V) كان \"إنك تطلّع معنى صح من الداتا\". الـ Analytics هو الطريقة اللي بنطلّع بيها الـ Value ده.",
 q:{text:"المرحلة التانية في مراحل الـ Big Data Analytics هي:",opts:["Pre-processing Data","Designing Data Requirement","Identifying Problem","Visualizing Data"],correct:1,why:"الترتيب: Identifying Problem ← Designing Data Requirement ← Pre-processing Data ← Performing Analytics ← Visualizing Data."}},

{id:"p11",title:"أهداف الـ Big Data Analytics ومجالاته",
 idea:"أربع أهداف: منظمات أذكى وأكفأ، تحسين العمليات من سلوك العملاء، تقليل التكلفة، ومنتجات جيل جديد.",
 body:`<p>الرسمة العامة بتحط حوالين الـ <span class="en">Big Data Analytics</span>: <span class="en">Cost Reduction</span> (تخزين رخيص للداتا الضخمة)، و<span class="en">Faster and Better Decision Making</span> (تحليل المعلومات بسرعة وأخذ قرار)، و<span class="en">Improved Services or Products</span> (فهم احتياجات العميل ورضاه)، و<span class="en">Next Generation Products</span> (زي العربيات الأوتوماتيك والصحة).</p>
 <table><tr><th>الهدف</th><th>مثال السلايد</th></tr>
 <tr><td class="en">1. Making organizations smarter and efficient</td><td>شرطة New York بتستخدم أنماط الداتا والتحليل العلمي عشان تمنع الجريمة قبل ما تحصل.</td></tr>
 <tr><td class="en">2. Optimize Business Operations by analysing customer behaviour</td><td>Amazon بتستخدم الـ click-stream وتاريخ الشراء لأكتر من 300 مليون عميل، وكل مستخدم بيشوف صفحات مخصوصة ليه.</td></tr>
 <tr><td class="en">3. Cost Reduction</td><td>مستشفى Parkland استخدمت الـ predictive modelling عشان تعرف المرضى عاليين الخطورة بعد الخروج، فقللت رجوع مرضى القلب خلال ٣٠ يوم بنسبة 31%، ووفرت 500,000 دولار في السنة.</td></tr>
 <tr><td class="en">4. Next Generation Products</td><td>عربيات Google الذاتية القيادة (Toyota Prius بكاميرات و GPS وحساسات)، و Netflix عملت مواسم House of Cards على أساس تقييمات ومشاهدات المستخدمين، و yoga mat ذكية بتصحح وضعك.</td></tr></table>
 <h3>المجالات اللي بتستخدمه</h3>
 <p><span class="en">Healthcare, Telecom, Insurance, Government, Finance, Automobile, Education, Retail</span>.</p>`,
 example:"لو Talabat لاحظت إن ناس كتير في منطقة معينة بيطلبوا أكل صحي الساعة ١١ بالليل ومفيش مطاعم فاتحة، ممكن تقنع مطعم يفتح فرع هناك. ده Optimize Business Operations by analysing customer behaviour.",
 mistake:"مثال Parkland بيتحط أحياناً تحت \"صحة\" فالطالب يفتكره Next Generation Product. في المحاضرة هو تحت Cost Reduction، لأن الرقم المهم فيه هو التوفير (500,000 دولار).",
 linkback:"الـ click stream data اللي شفناها في مصادر الـ Big Data هي بالظبط اللي Amazon بتستخدمه هنا.",
 q:{text:"Netflix قررت تعمل مسلسل بناءً على تقييمات ومشاهدات المستخدمين. ده تحت أنهي هدف في المحاضرة؟",opts:["Cost Reduction","Making organizations smarter","Next Generation Products","Visualizing Data"],correct:2,why:"مثال Netflix و House of Cards مكتوب في سلايد الهدف الرابع: Next Generation Products."}},

{id:"p12",title:"Use cases: Starbucks و P&G و Walmart وغيرهم",
 idea:"كل شركة استخدمت الـ Big Data بطريقة: Starbucks سلوك الزباين، P&G سلة المشتريات، Walmart توقع الطلب قبل الإعصار.",
 body:`<table><tr><th>الشركة</th><th>عملت إيه</th></tr>
 <tr><td class="en">Starbucks</td><td><span class="en">behavioural analytics</span>: بتجمع معلومات عن عادات شرب القهوة، من المشروب المفضل لوقت الطلب، وتبعت عروض وكوبونات تحافظ على اهتمام الزبون.</td></tr>
 <tr><td class="en">Procter &amp; Gamble</td><td><span class="en">Market Basket Analysis</span> و<span class="en">price optimization</span>. الـ Market Basket Analysis بيحلل عادات الشراء بإنه يلاقي علاقات بين المنتجات اللي الزباين بيحطوها في \"سلة\" واحدة. وكمان simulation models و predictive analysis عشان أحسن تصميم للمنتج.</td></tr>
 <tr><td class="en">Walmart</td><td>وهي بتتوقع الطلب على مستلزمات الطوارئ قبل إعصار Sandy، لقت إن مع الكشافات ومعدات الطوارئ فيه زيادة في مبيعات <span class="en">Strawberry Pop-Tarts</span>، فبعتت منها كميات زيادة للمحلات في طريق الإعصار سنة 2012 واتباعت كويس جداً.</td></tr>
 <tr><td>حملة Trump الانتخابية</td><td>جمعوا داتا شخصية من مصادر كتير (كروت النوادي، اشتراكات الجرايد، السوشيال ميديا)، وعملوا algorithm يحدد المدن اللي فيها أعلى تركيز للناخبين اللي ممكن يتقنعوا، والرسايل اتوجهت حسب بروفايل الناخب على Facebook و Snapchat و Pandora.</td></tr>
 <tr><td class="en">Apixio</td><td>80% من معلومات المرضى في شكل unstructured زي ملاحظات الدكاترة المكتوبة. بيحللوها بطرق ML و NLP، ويجمعوا الـ patient data model على مستوى السكان عشان يطلّعوا insights زي انتشار الأمراض وأنماط العلاج.</td></tr></table>`,
 example:"لو سوبرماركت لاحظ إن اللي بيشتري فول بيشتري عيش بلدي غالباً، يحطهم جنب بعض أو يعمل عرض عليهم سوا. ده نفس فكرة الـ Market Basket Analysis بتاعة P&G.",
 mistake:"افتكار إن الـ Walmart كانت بتدوّر على Pop-Tarts. هما كانوا بيتوقعوا الطلب على مستلزمات الطوارئ، والـ Pop-Tarts طلعت <strong>insight</strong> محدش كان متوقعه. وده بالظبط معنى hidden patterns في تعريف الـ analytics.",
 linkback:"Apixio بيأكد الأرقام بتاعة جزء أنواع الداتا: أغلب الداتا (80%) unstructured، ودي اللي محتاجة أدوات Big Data.",
 q:{text:"تحليل العلاقات بين المنتجات اللي الزباين بيشتروها مع بعض في نفس السلة اسمه إيه؟",opts:["Behavioural analytics","Market Basket Analysis","Price optimization","Click stream analysis"],correct:1,why:"ده تعريف الـ Market Basket Analysis زي ما في سلايد P&G: finding associations between the different items customers place in their shopping baskets."}},

{id:"p13",title:"Use case: IBM والعدادات الذكية",
 idea:"العدادات الذكية خلّت القراءات كل ربع ساعة بدل كل شهر، فالداتا انفجرت، و IBM خزنتها وحللتها عشان تعمل تسعير حسب وقت الاستخدام.",
 body:`<p>القصة على ٤ سلايدات:</p>
 <ol><li><strong>الداتا</strong>: زمان القراءة كانت بتتجمع مرة في الشهر، دلوقتي كل 15 دقيقة. يعني <strong>96 مليون قراءة في اليوم لكل مليون عداد</strong>. والـ volume والـ velocity دول ممكن يغرقوا أنظمة الـ IT الموجودة.</li>
 <li><strong>المشكلة</strong>: عشان شركات الكهربا تستفيد، لازم يبقى عندها <span class="en">high-volume data management</span> و<span class="en">advanced analytics</span> يحولوا الداتا لـ <span class="en">actionable insights</span>. يعني خطوتين: <span class="en">Store</span> و <span class="en">Analyze</span>.</li>
 <li><strong>التحليل</strong>: قبل التحليل، الاستهلاك والفواتير كانوا بيزيدوا. بعد التحليل اتضح إن في الـ peak-load الناس محتاجة طاقة أكتر، وفي الـ off-peak أقل. فعملوا <span class="en">Time-of-use pricing</span> اللي بيشجع المستخدمين الكبار (زي المصانع بالمكن التقيل) يشغلوا في أوقات الـ off-peak.</li>
 <li><strong>حل IBM</strong>: باقة منتجات فيها Data Analysis و Data Mining و Data Warehousing و User Data Security و Reporting، وبتستخدم في: إدارة داتا العدادات، مراقبة شبكة التوزيع، <span class="en">optimizing unit commitment</span>، تحسين تجارة الطاقة، وتوقع وجدولة الأحمال.</li></ol>`,
 example:"لو الكهربا أرخص بعد ١٢ بالليل، المغسلة اللي في الحي هتشغل كل الغسالات بالليل. الشبكة ارتاحت الضهر، والمغسلة وفرت فلوس. ده Time-of-use pricing.",
 mistake:"حفظ الحل من غير ما تفهم إن القصة نفسها مثال على الـ Vs: من شهري لكل ١٥ دقيقة = Velocity، و96 مليون قراءة يومياً = Volume. أسئلة الامتحان ممكن تسألك المثال ده بيوضح أنهي V.",
 linkback:"الـ smart meters ظهروا في جزء المصادر (76 مليون سنة 2009 و200 مليون سنة 2014). هنا بنشوف إيه اللي بيحصل للداتا اللي بيطلعوها.",
 q:{text:"في مثال IBM، 96 مليون قراءة يومياً لكل مليون عداد. كل عداد بيبعت قراءة كل قد إيه؟",opts:["كل ساعة","كل 15 دقيقة","كل يوم","كل شهر"],correct:1,why:"اليوم = 96 ربع ساعة، يعني 96 قراءة لكل عداد في اليوم × مليون عداد = 96 مليون. وده مكتوب في السلايد: Data is collected in 15 Minutes."}},

{id:"p14",title:"أنواع الـ Big Data Analytics",
 idea:"أربع أنواع، كل واحد بيرد على سؤال: Descriptive (إيه اللي بيحصل)، Diagnostic (ليه حصل)، Predictive (إيه اللي ممكن يحصل)، Prescriptive (المفروض نعمل إيه).",
 body:`<table><tr><th>النوع</th><th>السؤال</th><th>مثال السلايد</th></tr>
 <tr><td class="en">Descriptive</td><td><span class="en">What is happening now based on incoming data</span></td><td><span class="en">Google Analytics</span>: البيزنس بيعرف إيه اللي حصل فعلاً، ويتأكد هل حملة دعائية نجحت بناءً على حاجات أساسية زي الـ page views.</td></tr>
 <tr><td class="en">Diagnostic</td><td><span class="en">Why did it happen</span></td><td>حملة تسويق على السوشيال ميديا: تعد البوستات والـ mentions والمتابعين والـ page views والريفيوهات، وتحلل ليه الحملة نجحت أو فشلت.</td></tr>
 <tr><td class="en">Predictive</td><td><span class="en">What might happen in the future</span></td><td>Southwest Airlines بتحلل داتا الحساسات في طياراتها عشان تلاقي أنماط بتدل على عطل محتمل، فتصلح قبل الميعاد.</td></tr>
 <tr><td class="en">Prescriptive</td><td><span class="en">What action should be taken</span></td><td>عربية Google الذاتية القيادة: بتحلل البيئة حواليها وتقرر تمشي في أنهي اتجاه بناءً على الداتا.</td></tr></table>
 <h3>صنّف كل حالة</h3>
 <div class="drill" data-drill="analytics"></div>`,
 example:"دكتور: \"عندك حرارة ٣٩\" ده Descriptive. \"الحرارة بسبب التهاب في الزور\" ده Diagnostic. \"لو مخدتش علاج هتبقى ٤٠ بكرة\" ده Predictive. \"خد المضاد ده ٣ مرات في اليوم\" ده Prescriptive.",
 mistake:"الخلط بين Predictive و Prescriptive. الـ Predictive بيتوقع (الطيارة ممكن تعطل). الـ Prescriptive بياخد قرار أو يقولك تعمل إيه (العربية تلف يمين). وخد بالك إن ترتيب السلايد Descriptive ثم Predictive ثم Prescriptive ثم Diagnostic، مش الترتيب المنطقي.",
 linkback:"مرحلة Performing Analytics Over Data في مراحل الـ analytics ممكن تكون أي نوع من الأربعة دول، حسب السؤال اللي حددته في Identifying Problem.",
 q:{text:"شركة طيران بتحلل داتا الحساسات عشان تعرف المحرك ممكن يعطل إمتى. ده أنهي نوع؟",opts:["Descriptive","Diagnostic","Predictive","Prescriptive"],correct:2,why:"السؤال هنا What might happen in the future، وده مثال Southwest Airlines للـ Predictive في السلايد بالظبط."}},

{id:"p15",title:"مشاكل الـ Big Data",
 idea:"تلات مشاكل: تخزين داتا بتكبر exponentially، معالجة داتا تركيبها معقد، ومعالجتها بسرعة.",
 body:`<table><tr><th>المشكلة</th><th>اللي في السلايد</th></tr>
 <tr><td><strong>Problem 1</strong>: <span class="en">Storing exponentially growing huge datasets</span></td><td>الداتا اللي اتعملت في آخر سنتين أكتر من كل التاريخ اللي قبلها. وبحلول 2020 الداتا هتوصل حوالي 44 زيتابايت، وحوالي 1.7 MB معلومات جديدة كل ثانية لكل إنسان.</td></tr>
 <tr><td><strong>Problem 2</strong>: <span class="en">Processing data having complex structure</span></td><td>Structured: منظمة وschema ثابتة (RDBMS). Semi-structured: منظمة جزئياً ومن غير تركيب رسمي (XML و JSON). Unstructured: مش منظمة وschema مجهولة (ملفات ميديا).</td></tr>
 <tr><td><strong>Problem 3</strong>: <span class="en">Processing data faster</span></td><td>الداتا بتزيد أسرع بكتير من سرعة القراءة والكتابة على الهارد (رسمة: سعة الهارد طالعة صاروخ وسرعة النقل تقريباً ثابتة). ونقل كمية ضخمة من الداتا لوحدة المعالجة (Master) بيبقى <span class="en">bottleneck</span>.</td></tr></table>`,
 example:"Problem 3 زي إنك عندك مكتبة فيها مليون كتاب، وكل ما تحب تقرا حاجة لازم حد يجيبلك الكتب لمكتبك واحد واحد. المشكلة مش في سرعة قرايتك، المشكلة في الطريق بين الرفوف والمكتب.",
 mistake:"افتكار إن حل Problem 3 هو هارد أسرع أو سيرفر أقوى. السلايد بيوضح إن عنق الزجاجة هو <strong>نقل</strong> الداتا للمعالج، فالحل (اللي جاي) هو العكس: ننقل المعالجة للداتا.",
 linkback:"Problem 1 هو الـ Volume، و Problem 2 هو الـ Variety (نفس التلات أنواع)، و Problem 3 مرتبط بالـ Velocity. يعني المشاكل التلاتة هي الـ Vs من زاوية تقنية.",
 q:{text:"إيه السبب اللي المحاضرة بتديه لمشكلة Processing data faster؟",opts:["الداتا كلها unstructured","الداتا بتزيد أسرع من سرعة القراءة والكتابة على الهارد، ونقلها للمعالج bottleneck","مفيش سيرفرات كفاية في العالم","الـ schema بتتغير كتير"],correct:1,why:"السلايد بيقول: The data is growing at much faster rate than that of disk read/write speed، و Bringing huge amount of data to computation unit becomes a bottleneck."}},

{id:"p16",title:"Hadoop بيحل المشاكل التلاتة إزاي",
 idea:"Hadoop = HDFS للتخزين + MapReduce للمعالجة. HDFS بيقسّم الملفات على أجهزة كتير ويقبل أي نوع، و MapReduce بيعالج كل جزء في مكانه بالتوازي.",
 body:`<p>تعريف السلايد: <span class="en">Hadoop is a framework that allows us to store and process large data sets in parallel and distributed fashion</span>. وفيه مكونين أساسيين:</p>
 <ul><li><span class="en">HDFS (Storage)</span>: بيخليك ترمي أي نوع داتا على الـ cluster.</li>
 <li><span class="en">MapReduce (Processing)</span>: بيعالج الداتا المتخزنة في HDFS بالتوازي.</li></ul>
 <table><tr><th>المشكلة</th><th>الحل</th></tr>
 <tr><td>1. تخزين داتا بتكبر exponentially</td><td><strong>HDFS</strong>: وحدة التخزين في Hadoop، <span class="en">Distributed File System</span>، بيقسّم الملفات لـ chunks صغيرة ويوزعها على الـ cluster، و <span class="en">Scalable as per requirement</span>. مثال السلايد: ملف 512 MB بيتقسم لـ 4 أجزاء كل واحد 128 MB على 4 أجهزة.</td></tr>
 <tr><td>2. تخزين داتا unstructured</td><td><strong>HDFS</strong>: بيخزن أي نوع داتا (structured أو semi أو unstructured)، وماشي بـ <span class="en">WORM (Write Once Read Many)</span>، و <span class="en">No schema validation is done while dumping data</span>.</td></tr>
 <tr><td>3. معالجة الداتا بسرعة</td><td><strong>MapReduce</strong>: بيعالج داتا HDFS بالتوازي، وبيخلي كل node تشتغل <span class="en">locally</span> على الجزء المتخزن عندها. مثال السلايد: شغل بياخد 4 ساعات على جهاز واحد، بياخد ساعة لما يتوزع على 4.</td></tr></table>
 <p>وعن HDFS كمان: بيخزن على <span class="en">commodity hardware</span>، و<span class="en">Built to expect hardware failures</span>، ومعمول للملفات الكبيرة والـ <span class="en">batch inserts</span>.</p>`,
 example:"ملف 1 GB على HDFS بـ blocks حجمها 128 MB هيتقسم لـ 8 أجزاء. لو عندك 8 أجهزة، كل جهاز يعالج جزءه في نفس الوقت بدل ما جهاز واحد يعدي على الـ 8 ورا بعض.",
 mistake:"افتكار إن WORM معناها إنك متقدرش تقرا الداتا كتير. بالعكس: Write Once Read Many يعني تكتب مرة واحدة وتقرا مرات كتير. اللي مش مناسب لـ HDFS هو التعديل المستمر في نفس الملف.",
 linkback:"المشكلة التالتة في الجزء اللي فات كانت إن نقل الداتا للمعالج bottleneck. الـ MapReduce بيحلها بالعكس: المعالجة بتروح للداتا (process data locally).",
 q:{text:"ملف حجمه 512 MB اتخزن على HDFS بـ block size قدره 128 MB. هيتقسم لكام block؟",opts:["2","4","8","مش هيتقسم"],correct:1,why:"512 ÷ 128 = 4، وده بالظبط مثال السلايد: 512 MB File ← 4 × 128 MB."}},

{id:"p17",title:"Hadoop إيه وإيه لأ، وليه مفيد",
 idea:"Hadoop مش هو الـ Big Data ومش database. هو platform/framework لكتابة وتشغيل أنظمة موزعة، وميزته إنه scalable و economical و efficient و reliable ومجاني.",
 body:`<p>سلايد <span class="en">So what is Hadoop?</span>:</p>
 <ul><li><span class="en">Hadoop is not Bigdata</span>.</li><li><span class="en">Hadoop is not a database</span>.</li>
 <li><span class="en">Hadoop is a platform/framework</span> بيخلي المستخدم يكتب ويختبر distributed systems بسرعة، وبيوزع الداتا والشغل على الأجهزة أوتوماتيك بكفاءة.</li></ul>
 <p>وهو <span class="en">a bunch of tools</span> فيه مكونات كتير، و HDFS و MapReduce هما الأساس. يعني Hadoop منصة سوفتوير بتخليك تكتب وتشغل تطبيقات بتعالج big data بسهولة.</p>
 <h3>Why Hadoop is useful</h3>
 <table><tr><th>الميزة</th><th>معناها</th></tr>
 <tr><td class="en">Scalable</td><td>يقدر يخزن ويعالج petabytes بشكل موثوق.</td></tr>
 <tr><td class="en">Economical</td><td>بيوزع الداتا والمعالجة على clusters من أجهزة عادية متوفرة (بالآلاف).</td></tr>
 <tr><td class="en">Efficient</td><td>بتوزيع الداتا، يقدر يعالجها بالتوازي على الـ nodes اللي الداتا موجودة عليها.</td></tr>
 <tr><td class="en">Reliable</td><td>بيحتفظ أوتوماتيك بكذا نسخة من الداتا، ولو حاجة وقعت بيعيد توزيع الشغل.</td></tr>
 <tr><td>Free</td><td>ومجاني كمان.</td></tr></table>`,
 example:"Hadoop زي نظام تشغيل لمصنع فيه ألف عامل: هو مش المنتج (مش الداتا)، ومش المخزن بس (مش database)، هو النظام اللي بيوزع الخامات والشغل على العمال، ولو عامل غاب يدي شغله لغيره.",
 mistake:"الإجابة إن Hadoop هو database، أو إن Hadoop و Big Data نفس الحاجة. السلايد كاتب الاتنين بالنفي صراحةً. الـ Big Data هي المشكلة (الداتا)، و Hadoop أداة لحلها.",
 linkback:"ميزة Reliable هنا (نسخ متعددة وإعادة توزيع الشغل) هي اللي بتخلي Unreliable HW في جدول المقارنة مش مشكلة.",
 q:{text:"أنهي جملة صح عن Hadoop حسب المحاضرة؟",opts:["Hadoop هو نوع من قواعد البيانات","Hadoop هو الـ Big Data نفسها","Hadoop هو platform/framework بيوزع الداتا والشغل على أجهزة كتير","Hadoop بيشتغل على سيرفر مركزي واحد"],correct:2,why:"السلايد: Hadoop is not Bigdata، Hadoop is not a database، Hadoop is a platform/framework."}},

{id:"p18",title:"MapReduce بيشتغل إزاي",
 idea:"Map بتاخد (key, value) وتطلّع (key, value) وسيطة، و Reduce بتجمعها وتطلّع النتيجة. والشغل بيتقسم على nodes كتير بالتوازي (Divide and Conquer).",
 body:`<p>من السلايد: في قلب MapReduce دالتين ورا بعض، <span class="en">Map</span> و <span class="en">Reduce</span>:</p>
 <ul><li><strong>Map</strong>: بتاخد الـ input من الديسك كـ أزواج <code>&lt;key,value&gt;</code>، تعالجها، وتطلّع أزواج <code>&lt;key,value&gt;</code> وسيطة.</li>
 <li><strong>Reduce</strong>: بتاخد أزواج <code>&lt;key,value&gt;</code> وتطلّع أزواج <code>&lt;key,value&gt;</code> كـ output.</li></ul>
 <h3>مثال عدّ الكلمات من السلايد</h3>
 <table><tr><th class="en">Input</th><th class="en">Split</th><th class="en">Map</th><th class="en">Combine / Partition</th><th class="en">Reduce</th></tr>
 <tr><td rowspan="3" class="en">XBB<br>CBA<br>XAC</td><td class="en">XBB</td><td class="en">X,1 B,1 B,1</td><td class="en">A,1 A,1</td><td class="en">A,2</td></tr>
 <tr><td class="en">CBA</td><td class="en">C,1 B,1 A,1</td><td class="en">B,1 B,1 B,1</td><td class="en">B,3</td></tr>
 <tr><td class="en">XAC</td><td class="en">X,1 A,1 C,1</td><td class="en">C,1 C,1 / X,1 X,1</td><td class="en">C,2 / X,2</td></tr></table>
 <p>الرسمة العامة: كل <span class="en">split</span> من HDFS بيروح لـ map، الناتج بيتعمله <span class="en">sort</span> و<span class="en">copy</span> للـ reducers، وكل reducer بيعمل <span class="en">merge</span> ويكتب <span class="en">part</span> من النتيجة في HDFS بـ replication.</p>
 <h3>الميزة الكبيرة: Parallel Processing</h3>
 <p>الشغل بيتقسم على nodes كتير وكل node بتشتغل على جزء في نفس الوقت، فالـ MapReduce مبني على <span class="en">Divide and Conquer</span>، والوقت بيقل جداً. والرسمة بتقارن: الطريقة التقليدية <span class="en">Moving data to the Processing Unit</span>، وطريقة MapReduce <span class="en">Moving Processing Unit to the data</span>.</p>`,
 example:"عايز تعد أصوات انتخابات في ١٠ لجان. بدل ما تشيل كل الصناديق لمكان واحد (نقل الداتا)، كل لجنة تعد صناديقها (Map، على الداتا في مكانها)، وبعدين ترفع النتيجة بس (رقم صغير) للجنة العامة اللي تجمع (Reduce).",
 mistake:"افتكار إن Reduce بتطلّع رقم واحد بس. هي بتطلّع أزواج &lt;key,value&gt; برضه (A,2 و B,3...). وخطأ تاني: نسيان إن الـ input نفسه للـ Map بيبقى &lt;key,value&gt; مش نص خام.",
 linkback:"ده تفصيل الحل التالت من جزء Hadoop: MapReduce بيعالج كل جزء من HDFS في الـ node اللي هو عليها.",
 q:{text:"في مثال عدّ الكلمات (XBB, CBA, XAC)، الـ Reduce هيطلّع إيه للحرف B؟",opts:["B,1","B,2","B,3","B,4"],correct:2,why:"B موجود مرتين في XBB ومرة في CBA، يعني 3. وده الناتج في السلايد: B,3."}},

{id:"p19",title:"الـ Hadoop Ecosystem",
 idea:"فوق HDFS و MapReduce فيه أدوات بتسهّل الشغل: Hive للي بيعرف SQL، و Pig للـ data flow، و Sqoop لنقل الداتا من وإلى الـ RDBMS، و Mahout للـ machine learning.",
 body:`<p>رسمة الـ <span class="en">Hadoop ecosystem</span> طبقات من تحت لفوق:</p>
 <table><tr><th>الطبقة</th><th>المحتوى</th></tr>
 <tr><td>فوق خالص (مصادر واستخدامات)</td><td class="en">ETL Tools · BI Reporting · RDBMS</td></tr>
 <tr><td>الأدوات</td><td class="en">Pig (Data Flow) · Hive (SQL) · Sqoop</td></tr>
 <tr><td>المعالجة</td><td class="en">MapReduce (Job Scheduling / Execution System)</td></tr>
 <tr><td>التخزين</td><td class="en">HDFS (Hadoop Distributed File System)</td></tr></table>
 <ul><li><span class="en">Hive</span>: لمحللي الداتا اللي بيعرفوا SQL كويس. بيدي <span class="en">SQL-like interface</span> و relational data model، ولغته اسمها <span class="en">HiveQL</span> وقريبة جداً من SQL. Hive بيحوّل الـ queries لسلسلة MapReduce jobs.</li>
 <li><span class="en">Pig</span>: platform عالي المستوى لمعالجة big data على Hadoop clusters. فيه لغة data flow اسمها <span class="en">Pig Latin</span>، وبيئة تشغيل من الـ console. برامج Pig Latin بتتحول من ورا الستارة لسلسلة برامج MapReduce.</li>
 <li><span class="en">Mahout</span>: مكتبة machine learning مفتوحة المصدر.</li>
 <li><span class="en">Sqoop</span>: في الرسمة فوق RDBMS، وشغلته نقل الداتا بين قواعد البيانات العلائقية و Hadoop.</li></ul>`,
 example:"محلل في بنك بيعرف SQL بس ومش بيعرف Java. بدل ما يكتب برنامج MapReduce، يكتب في Hive: SELECT city, COUNT(*) FROM transactions GROUP BY city، و Hive يحولها لـ MapReduce jobs ويشغلها على الـ cluster.",
 mistake:"افتكار إن Hive قاعدة بيانات بتشتغل لوحدها زي MySQL. Hive واجهة SQL فوق Hadoop، وكل query بتتحول في الآخر لـ MapReduce jobs على داتا HDFS. ونفس الكلام لـ Pig: Pig Latin بيتحول لـ MapReduce.",
 linkback:"الطبقتين اللي تحت في الرسمة (HDFS و MapReduce) هما المكونين الأساسيين اللي شرحناهم في الأجزاء اللي فاتت. الـ ecosystem بيبني فوقهم.",
 q:{text:"محلل بيانات بيعرف SQL كويس وعايز يستعلم داتا على Hadoop من غير ما يكتب MapReduce. يستخدم إيه؟",opts:["Pig","Hive","Mahout","HDFS"],correct:1,why:"Hive معمول للمحللين اللي بيعرفوا SQL، ولغته HiveQL قريبة جداً من SQL، وبيحول الـ queries لـ MapReduce jobs."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"How data changed, and the units that measure it",
 idea:"A few companies used to produce data while everyone else consumed it. Now all of us produce data and all of us consume it, and that is what blew up its size.",
 body:`<p>The lecture opens with: <span class="en">The Model of Generating/Consuming Data has Changed</span>.</p>
 <ul><li><span class="en">Old Model</span>: few companies are generating data, all others are consuming data.</li>
 <li><span class="en">New Model</span>: all of us are generating data, and all of us are consuming data.</li></ul>
 <p>To give a feel for the sizes, the slide lists the units. Each unit is exactly 2<sup>10</sup> = 1024 times the one before (roughly a thousand):</p>
 <table><tr><th>Unit</th><th>Exact size</th><th>Approximate</th><th>Example from the slide</th></tr>
 <tr><td class="en">KB</td><td>2<sup>10</sup> = 1024 bytes</td><td>10<sup>3</sup> (thousand)</td><td>A typical joke</td></tr>
 <tr><td class="en">MB</td><td>2<sup>20</sup> bytes</td><td>10<sup>6</sup> (million)</td><td>The complete works of Shakespeare = 5MB</td></tr>
 <tr><td class="en">GB</td><td>2<sup>30</sup> bytes</td><td>10<sup>9</sup> (billion)</td><td>Ten yards of books on a shelf = 1GB</td></tr>
 <tr><td class="en">TB</td><td>2<sup>40</sup> bytes</td><td>10<sup>12</sup></td><td>All the X-rays of a large hospital = 1TB; tweets created daily = 121TB</td></tr>
 <tr><td class="en">PB</td><td>2<sup>50</sup> bytes</td><td>10<sup>15</sup></td><td>All U.S. academic research libraries = 2PB; data Google processes in a day = 24PB</td></tr>
 <tr><td class="en">EB</td><td>2<sup>60</sup> bytes</td><td>10<sup>18</sup></td><td>Total global data created in 2006 = 161EB</td></tr>
 <tr><td class="en">ZB</td><td>2<sup>70</sup> bytes</td><td>10<sup>21</sup></td><td>Global data created in 2012 = 2.7ZB, expected 44ZB by 2020</td></tr>
 <tr><td class="en">YB</td><td>2<sup>80</sup> bytes</td><td>10<sup>24</sup></td><td>—</td></tr></table>
 <p>The slide marks everything from <span class="en">PB</span> upward as <span class="en">BIG DATA</span>: those are the sizes this course is about.</p>`,
 example:"A newspaper used to be written by journalists and you only read it. Now you write a post, film a story and press like, and every one of those actions is new data. Millions of people do this every second.",
 mistake:"Thinking 1KB is exactly 1000 bytes. It is 1024 bytes (2^10); a thousand is only the approximation. Keep the order straight too: KB → MB → GB → TB → PB → EB → ZB → YB, each step ×1024.",
 linkback:"This is the very first idea of the course. Everything after it rests on the point that data has grown so large the old tools cannot cope.",
 q:{text:"The unit that comes right after PB is:",opts:["TB","EB","ZB","YB"],correct:1,why:"The order is TB → PB → EB → ZB → YB, so the one after PB is the EB (exabyte)."}},

{id:"p2",title:"What made data grow this much",
 idea:"The lecture gives four causes: technology evolving, the IoT, social media, and other sectors such as banking and healthcare.",
 body:`<p>Slides 5 to 8 explain the <span class="en">Evolution of Big Data</span> through four causes:</p>
 <ol><li><span class="en">Evolution of Technology</span>: the landline became the mobile, the desktop became the cloud, and the ordinary car became a <span class="en">Smart Car</span> full of sensors.</li>
 <li><span class="en">IoT</span> (Internet of Things): everything is now online: cargo containers, energy substations, smartphones, wearables, animals, shopping carts, vehicles, gas pumps, wind turbines, cameras, parking meters, traffic lights. The slide says <span class="en">IoT: 50 Billion devices by 2020</span>.</li>
 <li><span class="en">Social Media</span>: in a single minute, per the slide: 1,736,111 Instagram pictures, 4,166,667 likes and 200,000 photos on Facebook, 347,222 tweets, 204,000,000 emails, and 300 hours of video uploaded to YouTube.</li>
 <li><span class="en">Other Factors</span>: whole sectors generate data: Retail, Banking &amp; Finance, Insurance, Media &amp; Entertainment, Transportation, Healthcare, Government, Education.</li></ol>`,
 example:"A modern car has sensors for speed, brakes, tyres and GPS, all sending readings every second. One car now produces more data in a day than a whole factory once did.",
 mistake:"Limiting Big Data to social media. The lecture puts the IoT and sensors down as a main cause, and the next part shows that machine data is far larger than human data.",
 linkback:"The previous part said all of us now produce data. This part shows exactly who produces it: us (social media), devices (IoT), and the different sectors.",
 q:{text:"A smart electricity meter sends its reading every fifteen minutes. Which cause of Big Data's growth does that belong to?",opts:["Social Media","IoT","Only Evolution of Technology, because it is a new device","It is not Big Data at all"],correct:1,why:"A connected device sending data on its own is the IoT, and the Smart Meter appears by name on the slide's IoT diagram."}},

{id:"p3",title:"Sources of Big Data",
 idea:"Data is either Human Generated (emails, photos, tweets) or Machine Generated (sensors and logs), and the second is vastly larger.",
 body:`<ul><li><span class="en">Human Generated Data</span>: emails, documents, photos and tweets. We generate it faster than ever; just think of the videos uploaded to YouTube.</li>
 <li><span class="en">Machine Generated Data</span>: a new type, made of <span class="en">sensor data</span> and <span class="en">logs</span> generated by machines, such as <span class="en">email logs</span> and <span class="en">click stream logs</span>. The slide says it is <strong>orders of magnitude larger</strong> than Human Generated Data.</li></ul>
 <h3>Web Data</h3>
 <ul><li><span class="en">Social media data</span>: Facebook, Twitter and LinkedIn generate huge amounts. Slide: 12+ TB of tweets every day.</li>
 <li><span class="en">Click stream data</span>: as users navigate a website, every click is logged for later analysis (such as <span class="en">navigation patterns</span>). It matters greatly in online advertising and <span class="en">E-Commerce</span>. Slide: 25+ TB of log data every day.</li></ul>
 <h3>Sensor data</h3>
 <p>Sensors embedded in roads to monitor traffic, and more. The slide's numbers: 30 billion <span class="en">RFID tags</span> today (1.3 billion in 2005), 4.6 billion camera phones worldwide, hundreds of millions of GPS-enabled devices sold every year, 76 million <span class="en">smart meters</span> in 2009 and 200 million by 2014, and more than 2 billion people on the Web by the end of 2011.</p>`,
 example:"You open Amazon and search for headphones: the search you typed is human generated. But every click, how long you paused on each product and which page you left from are all click stream, logged automatically. That is machine generated, and many times larger than what you typed.",
 mistake:"Calling click stream human generated because a person does the clicking. The lecture lists click stream logs under Machine Generated, because the system records them automatically.",
 linkback:"The IoT from the previous part is exactly where the sensor data here comes from, and social media is the social media data under Web Data.",
 q:{text:"According to the lecture, which kind is orders of magnitude larger?",opts:["Human Generated Data","Machine Generated Data","Both are the same size","Only Web Data"],correct:1,why:"The slide states that Machine Generated Data is orders of magnitude larger than Human Generated Data."}},

{id:"p4",title:"What is Big Data, exactly?",
 idea:"There is no single definition, but the idea is: data so large and complex that traditional data processing tools cannot handle it.",
 body:`<p>The slide starts with <span class="en">No single standard definition</span>, then gives this one:</p>
 <div class="box idea"><span class="en">Big data is the term for a collection of data sets so large and complex that it becomes difficult to process using traditional data processing applications.</span></div>
 <p>Slide 13 adds a second definition: Big Data describes data of <span class="en">great variety</span>, <span class="en">huge volumes</span> and <span class="en">even more velocity</span>. Apart from its size, it is complex enough that none of the conventional data management tools can store or process it effectively. The data can be <span class="en">structured</span>, <span class="en">semi structured</span> or <span class="en">unstructured</span>.</p>
 <table><tr><th>Company</th><th>Data held</th><th>Captured per day</th></tr>
 <tr><td class="en">Facebook</td><td>40 PB</td><td>100 TB</td></tr>
 <tr><td class="en">Yahoo</td><td>60 PB</td><td>—</td></tr>
 <tr><td class="en">Twitter</td><td>—</td><td>8 TB</td></tr>
 <tr><td class="en">eBay</td><td>40 PB</td><td>50 TB</td></tr></table>
 <p>The slide's examples of big data: mobile phone details, social media content, health records, transactional data, web searches, financial documents, weather information. It can be generated by users (emails, images, transactions) or by machines (IoT, ML algorithms).</p>`,
 example:"An Excel file with 100,000 rows opens on your laptop; that is not Big Data. A year of every call that crossed a mobile network cannot be opened on one machine or loaded into an ordinary MySQL, and that is Big Data.",
 mistake:"Thinking Big Data just means a lot of data. The definition says large <strong>and complex</strong>, and the second slide adds variety and velocity. Data that is large but orderly and slow can still live in an ordinary database.",
 linkback:"The numbers here (Facebook's 100TB a day, for instance) are the result of the causes and sources from the two previous parts.",
 q:{text:"According to the lecture's definition, what makes data Big Data?",opts:["Being larger than 1 TB","Being so large and complex that traditional processing tools cannot handle it","Coming from social media","Being only unstructured"],correct:1,why:"The definition is not a fixed number. It is tied to traditional tools failing because of size and complexity."}},

{id:"p5",title:"Types of digital data: structured, semi-structured, unstructured",
 idea:"Structured data has a fixed schema, like database tables. Semi-structured has partial structure, like JSON and XML. Unstructured has no form at all, like images, video and free text.",
 body:`<table><tr><th></th><th class="en">Structured</th><th class="en">Semi-structured</th><th class="en">Unstructured</th></tr>
 <tr><td>Definition</td><td>Follows a <span class="en">pre-defined schema/structure</span>, in rows and columns, easily used by a program. Relationships exist between entities, such as classes and their objects.</td><td>Also called a <span class="en">self describing structure</span>. Does not conform to a data model but has some structure; not in a form a program can use directly.</td><td>Does not conform to any data model and is not in a form a program can easily use.</td></tr>
 <tr><td>Examples</td><td><span class="en">Databases</span>, RDBMS</td><td><span class="en">XML, JSON, HTML, Email, Web pages, CSV, TSV</span></td><td><span class="en">Audio, Video, Image, Natural language, Documents</span>, memos, chat rooms, PowerPoint, letters, research papers, the body of an email</td></tr>
 <tr><td>Share of an organisation's data</td><td>About 10% in the slide text (the figure says 20%)</td><td>About 10%</td><td>About 80%</td></tr></table>
 <p>The figure also compares them: structured data needs less storage and is easier to manage and protect with legacy tools; unstructured data needs more storage and is harder to manage and protect.</p>
 <h3>Classify each case</h3>
 <div class="drill" data-drill="types"></div>`,
 example:"A supermarket receipt stored in a table (item code, price, quantity) is structured. The same receipt sent as JSON by a delivery app is semi-structured. A photo of the receipt on your phone is unstructured.",
 mistake:"Email trips people up: email as a type sits under semi-structured (it has fixed fields: From, To, Subject, Date), but the slide calls the body of an email, the free text itself, unstructured. Also note the slides disagree on the structured share: the text says 10% and the figure 20%. What they agree on is that unstructured is about 80%.",
 linkback:"The Big Data definition in the previous part said data can be structured, semi structured or unstructured. Here is what each one means.",
 q:{text:"A JSON file returned by an API carries the field names inside the data itself. What type is it?",opts:["Structured","Semi-structured","Unstructured","Not digital data"],correct:1,why:"JSON has a self-describing structure but no fixed schema like database tables, so it is semi-structured."}},

{id:"p6",title:"The 5 Vs: Volume and Velocity",
 idea:"Volume is the enormous size; Velocity is the speed at which data is generated every minute.",
 body:`<p>The characteristics of Big Data are known as the <span class="en">5 Vs</span>: <span class="en">Volume</span>, <span class="en">Velocity</span>, <span class="en">Variety</span>, <span class="en">Veracity</span> and <span class="en">Value</span>.</p>
 <h3>1st V: Volume</h3>
 <p>Definition: <span class="en">Refers to the enormous volumes of data</span>. The slide's numbers: a <strong>44x</strong> increase from 2009 to 2020, from 0.8 zettabytes to 35 ZB, with volume growing <span class="en">exponentially</span>.</p>
 <h3>2nd V: Velocity</h3>
 <p>Definition: <span class="en">Data is being generated at every minute</span>, or as the summary puts it, <span class="en">data is being generated at an alarming rate</span>. Examples per minute:</p>
 <table><tr><th>Platform</th><th>Per minute</th></tr>
 <tr><td class="en">Facebook</td><td>4,166,667 likes</td></tr>
 <tr><td class="en">Twitter</td><td>347,222 tweets</td></tr>
 <tr><td class="en">Reddit</td><td>18,327 votes</td></tr>
 <tr><td class="en">Instagram</td><td>1,736,111 likes</td></tr>
 <tr><td class="en">YouTube</td><td>300 hours of new video</td></tr></table>`,
 example:"Volume is a warehouse holding a million boxes. Velocity is a hundred trucks unloading new boxes every minute. You can have a problem with one without the other.",
 mistake:"Mixing up Volume and Velocity. The question that separates them: are we talking about the total amount (Volume), or how much is produced per unit of time (Velocity)? \"300 hours every minute\" is Velocity.",
 linkback:"Slide 13's definition said huge volumes and more velocity. These are the first two Vs, and the social media numbers here are the same ones from the causes of growth.",
 q:{text:"\"Twitter receives 347,222 tweets every minute\" is an example of which V?",opts:["Volume","Velocity","Variety","Value"],correct:1,why:"The number describes a rate of generation per minute, which is Velocity."}},

{id:"p7",title:"The 5 Vs: Variety, Veracity and Value",
 idea:"Variety is the range of data forms, Veracity is the uncertainty and inconsistency in it, and Value is getting correct meaning out of it.",
 body:`<h3>3rd V: Variety</h3>
 <p><span class="en">different kinds of data generated from various sources</span>: Structured (tables), Semi-Structured (<span class="en">JSON, XML, CSV, TSV, E-mail</span>) and Un-Structured (<span class="en">Log, Audio, Video, Image</span>).</p>
 <h3>4th V: Veracity</h3>
 <p><span class="en">uncertainties and inconsistencies in big data</span>. The slide shows a table with <span class="en">Min, Max, Mean, SD</span> columns that has blank cells (?) and impossible values: one row has a Min of 15000 and a Max of 7.9, another an SD of 50000000 next to a Mean of 3.05. The data itself cannot be trusted.</p>
 <h3>5th V: Value</h3>
 <p><span class="en">Mechanism to bring correct meaning out of the data</span>. The picture: you dig into raw data, pass it through filtering and analysis, and ask whether there is any <span class="en">Value</span>.</p>
 <p>The closing summary adds: <span class="en">V's associated with Big Data may grow with time</span>, so the list is not fixed at five.</p>`,
 example:"An online survey: people typed their age; one wrote 250, one left it blank, one wrote \"old\". That is Veracity. Answers arrived as text, photos and voice notes: that is Variety. And if no decision comes out of it in the end, there is no Value.",
 mistake:"Confusing Veracity with Value. Veracity is about the data's quality and accuracy (is it wrong or not). Value is about the benefit you get from it (what will you do with it). Perfectly accurate data can have no Value if nothing uses it.",
 linkback:"Variety here is the same three types from the part on digital data: structured, semi-structured and unstructured.",
 q:{text:"A database has missing values and contradictory numbers. Which V is that a problem with?",opts:["Volume","Variety","Veracity","Velocity"],correct:2,why:"Veracity is the uncertainties and inconsistencies in big data, meaning its quality and accuracy."}},

{id:"p8",title:"Traditional databases versus Big Data",
 idea:"Traditional: an expensive, reliable central server, structured data only, with a schema. Big Data: cheap clusters that can fail, every kind of data, and no schema.",
 body:`<table><tr><th></th><th>Traditional database / data warehouse</th><th>Big Data</th></tr>
 <tr><td rowspan="2"><strong>Data</strong></td><td>TB to PB</td><td>PB to ZB</td></tr>
 <tr><td>Only structured</td><td>structured and unstructured</td></tr>
 <tr><td rowspan="4"><strong>Hardware</strong></td><td>big central servers</td><td>computer clusters</td></tr>
 <tr><td>Expensive</td><td>Cost effective</td></tr>
 <tr><td>Hardware reliability</td><td>Unreliable HW</td></tr>
 <tr><td>Limited scalability</td><td>Scales further</td></tr>
 <tr><td rowspan="3"><strong>Software</strong></td><td>Centralized</td><td>Distributed</td></tr>
 <tr><td>Schema based</td><td>Not schema based</td></tr>
 <tr><td>Oracle / MySQL / SQL Server</td><td>Hadoop</td></tr></table>
 <p>The row that needs understanding: Big Data deliberately relies on <span class="en">Unreliable HW</span>. Instead of one expensive server that must never fail, it uses many ordinary, cheap machines, expects any of them to break, and lets the software deal with that.</p>`,
 example:"It is the difference between buying one very expensive bus to move staff and renting twenty ordinary minibuses. If one minibus breaks down the rest carry on, and if the work grows you add minibuses. If the bus breaks down everyone stops, and if the work grows you cannot enlarge it.",
 mistake:"Treating Unreliable HW as a flaw of Big Data. It is a deliberate choice for cost and scalability, and the software (such as HDFS) is built from the start to expect failures, as the end of the lecture shows.",
 linkback:"The Big Data definition said difficult to process using traditional data processing applications. This table shows exactly what those traditional tools lack.",
 q:{text:"Which of these is a Big Data characteristic according to the table?",opts:["Schema based","big central servers","Distributed and Not schema based","Hardware reliability"],correct:2,why:"Schema based, big central servers and Hardware reliability are all in the traditional column. Big Data is Distributed and Not schema based."}},

{id:"p9",title:"Big Data tools",
 idea:"The market is full of tools, and the slide splits them into two layers: Apps on top (analysis and display) and Infrastructure underneath (storage and processing).",
 body:`<p>The <span class="en">Big data tools</span> slide is a map of company logos, divided like this:</p>
 <table><tr><th>Layer</th><th>Section</th><th>Examples on the slide</th></tr>
 <tr><td rowspan="5" class="en">Apps</td><td class="en">Vertical Apps</td><td class="en">Myrrix, Quantivo</td></tr>
 <tr><td class="en">Ad / Media Apps</td><td class="en">DataXu, Turn</td></tr>
 <tr><td class="en">Business Intelligence</td><td class="en">Cognos, IBM, Pentaho, Domo, Birst</td></tr>
 <tr><td class="en">Analytics and Visualization</td><td class="en">Tableau, SAS, Palantir, QlikView, Alteryx, TIBCO</td></tr>
 <tr><td class="en">Operational Intelligence / Data As A Service</td><td class="en">Splunk, Loggly, Kaggle, Factual</td></tr>
 <tr><td rowspan="4" class="en">Infrastructure</td><td class="en">Analytics Infrastructure</td><td class="en">Cloudera, Hortonworks, MapR, Vertica</td></tr>
 <tr><td class="en">Operational Infrastructure</td><td class="en">10gen (MongoDB), Couchbase, VoltDB</td></tr>
 <tr><td class="en">Infrastructure As A Service</td><td class="en">Qubole, Mortar</td></tr>
 <tr><td class="en">Structured Databases</td><td class="en">Oracle, SQL Server, MySQL, Sybase, IBM DB2</td></tr>
 <tr><td class="en">Technologies</td><td>—</td><td class="en">HBase, Cassandra, Hadoop</td></tr></table>
 <p>You don't need to memorise every name. What matters is the split: some tools store and process (Infrastructure), others analyse and present to the business (Apps).</p>`,
 example:"Think of a restaurant: the kitchen, fridges and stores are the Infrastructure; the menu and the waiter serving the customer are the Apps. The customer (the manager) only sees the nice report, but without the kitchen there is no food.",
 mistake:"Thinking Hadoop is an analysis and display tool like Tableau. Hadoop sits down in the Technologies/Infrastructure layer, meaning storage and processing; dashboards are built with App-layer tools on top of it.",
 linkback:"The last row of the comparison table had Oracle/MySQL for traditional and Hadoop for Big Data. Both appear on this map: Oracle under Structured Databases and Hadoop under Technologies.",
 q:{text:"On the tools map, Tableau and QlikView sit under which section?",opts:["Structured Databases","Analytics and Visualization","Infrastructure As A Service","Technologies"],correct:1,why:"Both are analysis and display tools, which is the Analytics and Visualization section of the Apps layer."}},

{id:"p10",title:"Big Data Analytics and its stages",
 idea:"Big Data Analytics searches large and varied data for hidden patterns, correlations and insights, and it runs through five stages.",
 body:`<p>The definition from the slide:</p>
 <div class="box idea"><span class="en">"Big data analytics examines large and different types of data to uncover hidden patterns, correlations and other insights"</span></div>
 <p>The five <span class="en">Stages in Big data analytics</span>, in order, forming a cycle:</p>
 <ol><li><span class="en">Identifying Problem</span>: what problem you want to solve.</li>
 <li><span class="en">Designing Data Requirement</span>: what data you need to solve it.</li>
 <li><span class="en">Pre-processing Data</span>: cleaning and preparing the data.</li>
 <li><span class="en">Performing Analytics Over Data</span>: the analysis itself.</li>
 <li><span class="en">Visualizing Data</span>: presenting the results as charts people can understand.</li></ol>`,
 example:"A pharmacy chain wants to know why sales dropped at one branch: it defines the problem, decides it needs sales, customer and competitor data around the branch, cleans the data, analyses it, and shows the manager a chart revealing that a new pharmacy opened next door.",
 mistake:"Jumping straight to analysis. Stage one is defining the problem, stage two is defining the data you need, then the cleaning. And if asked for the stage before Visualizing, it is Performing Analytics.",
 linkback:"Value, the last V, was \"getting correct meaning out of the data\". Analytics is how that Value gets extracted.",
 q:{text:"The second stage of Big Data Analytics is:",opts:["Pre-processing Data","Designing Data Requirement","Identifying Problem","Visualizing Data"],correct:1,why:"The order: Identifying Problem → Designing Data Requirement → Pre-processing Data → Performing Analytics → Visualizing Data."}},

{id:"p11",title:"Goals and domains of Big Data Analytics",
 idea:"Four goals: smarter and more efficient organisations, optimised operations from customer behaviour, lower costs, and next-generation products.",
 body:`<p>The overview figure surrounds <span class="en">Big Data Analytics</span> with <span class="en">Cost Reduction</span> (cost-effective storage for huge data sets), <span class="en">Faster and Better Decision Making</span> (analysing information quickly to make decisions), <span class="en">Improved Services or Products</span> (evaluating customer needs and satisfaction) and <span class="en">Next Generation Products</span> (automated cars, healthcare, etc.).</p>
 <table><tr><th>Goal</th><th>Slide example</th></tr>
 <tr><td class="en">1. Making organizations smarter and efficient</td><td>The New York Police Department uses data patterns, scientific analysis and technological tools to prevent crime before it happens.</td></tr>
 <tr><td class="en">2. Optimize Business Operations by analysing customer behaviour</td><td>Amazon uses click-stream and purchase history data from more than 300 million customers, and each user sees customised pages.</td></tr>
 <tr><td class="en">3. Cost Reduction</td><td>Parkland Hospital used predictive modelling to identify high-risk patients after discharge, cutting 30-day readmissions for heart failure patients by 31% and saving $500,000 a year.</td></tr>
 <tr><td class="en">4. Next Generation Products</td><td>Google's self-driving cars (a Toyota Prius fitted with cameras, GPS and sensors), Netflix launching seasons of House of Cards based on user reviews, ratings and viewership, and a smart yoga mat that corrects your posture.</td></tr></table>
 <h3>Domains that use it</h3>
 <p><span class="en">Healthcare, Telecom, Insurance, Government, Finance, Automobile, Education, Retail</span>.</p>`,
 example:"If a delivery app notices that many people in one district order healthy food at 11pm and nothing is open, it can convince a restaurant to open a branch there. That is optimising business operations by analysing customer behaviour.",
 mistake:"Parkland is a health story, so students file it under Next Generation Products. In the lecture it sits under Cost Reduction, because the number that matters is the saving ($500,000).",
 linkback:"The click stream data from the sources part is exactly what Amazon uses here.",
 q:{text:"Netflix decided to make a show based on user ratings and viewing. Which goal does the lecture put that under?",opts:["Cost Reduction","Making organizations smarter","Next Generation Products","Visualizing Data"],correct:2,why:"The Netflix House of Cards example is on the slide for the fourth goal: Next Generation Products."}},

{id:"p12",title:"Use cases: Starbucks, P&G, Walmart and others",
 idea:"Each company used Big Data its own way: Starbucks on customer behaviour, P&G on shopping baskets, Walmart on forecasting demand ahead of a hurricane.",
 body:`<table><tr><th>Company</th><th>What it did</th></tr>
 <tr><td class="en">Starbucks</td><td><span class="en">Behavioural analytics</span>: it gathers information on coffee-buying habits, from preferred drinks to the time of day people usually order, and sends offers and coupons that keep customers interested.</td></tr>
 <tr><td class="en">Procter &amp; Gamble</td><td><span class="en">Market Basket Analysis</span> and <span class="en">price optimization</span>. Market Basket Analysis studies buying habits by finding associations between the items customers place in their \"shopping baskets\". P&amp;G also uses simulation models and predictive analysis to create the best design for its products.</td></tr>
 <tr><td class="en">Walmart</td><td>While forecasting demand for emergency supplies ahead of Hurricane Sandy, it found that along with flashlights and emergency equipment, sales of <span class="en">Strawberry Pop-Tarts</span> surged. Extra supplies went to stores in the hurricane's path in 2012 and sold extremely well.</td></tr>
 <tr><td>The Trump campaign</td><td>Collected personal data from many sources (club cards, newspaper subscriptions, social media), built an algorithm to find the cities with the highest concentration of persuadable voters, and targeted messages by voter profile on Facebook, Snapchat, Pandora radio and others.</td></tr>
 <tr><td class="en">Apixio</td><td>80% of medical and clinical information about patients is unstructured, such as written physician notes. Apixio analyses it with machine-learning and NLP methods, and aggregates the patient data model across the population to derive insights such as disease prevalence and treatment patterns.</td></tr></table>`,
 example:"If a supermarket notices that people who buy beans usually buy bread too, it can shelve them together or run a joint offer. That is the same idea as P&G's Market Basket Analysis.",
 mistake:"Thinking Walmart was looking for Pop-Tarts. It was forecasting demand for emergency supplies, and the Pop-Tarts turned out to be an <strong>insight</strong> nobody expected. That is exactly what hidden patterns means in the analytics definition.",
 linkback:"Apixio confirms the numbers from the digital data part: most data (80%) is unstructured, and that is the data that needs Big Data tools.",
 q:{text:"Analysing the associations between items customers buy together in the same basket is called:",opts:["Behavioural analytics","Market Basket Analysis","Price optimization","Click stream analysis"],correct:1,why:"That is the definition of Market Basket Analysis on the P&G slide: finding associations between the different items customers place in their shopping baskets."}},

{id:"p13",title:"Use case: IBM and smart meters",
 idea:"Smart meters moved readings from monthly to every fifteen minutes, so data exploded; IBM stored and analysed it to enable time-of-use pricing.",
 body:`<p>The story runs over four slides:</p>
 <ol><li><strong>The data</strong>: readings used to be collected once a month; now they are collected every 15 minutes. That means <strong>96 million reads per day for every million meters</strong>, and that volume and velocity can overwhelm existing IT resources.</li>
 <li><strong>The problem</strong>: to gain insight, utility companies need <span class="en">high-volume data management</span> and <span class="en">advanced analytics</span> that turn data into <span class="en">actionable insights</span>. Two steps: <span class="en">Store</span> and <span class="en">Analyze</span>.</li>
 <li><strong>The analysis</strong>: before analysing, energy use and billing kept rising. Analysis showed that users need more energy at peak load and less off-peak. That led to <span class="en">Time-of-use pricing</span>, which encourages cost-savvy large users such as industrial heavy machinery to run at off-peak times.</li>
 <li><strong>IBM's solution</strong>: an integrated suite covering Data Analysis, Data Mining, Data Warehousing, User Data Security and Reporting, used for managing smart meter data, monitoring the distribution grid, <span class="en">optimizing unit commitment</span>, optimising energy trading, and forecasting and scheduling loads.</li></ol>`,
 example:"If electricity is cheaper after midnight, the neighbourhood laundry runs all its machines at night. The grid gets relief at midday and the laundry saves money. That is time-of-use pricing.",
 mistake:"Memorising the solution without seeing that the story itself illustrates the Vs: from monthly to every 15 minutes is Velocity, and 96 million reads a day is Volume. An exam can ask which V this example shows.",
 linkback:"Smart meters appeared in the sources part (76 million in 2009, 200 million by 2014). Here is what happens to the data they produce.",
 q:{text:"In the IBM example, there are 96 million reads a day for every million meters. How often does each meter send a reading?",opts:["Every hour","Every 15 minutes","Every day","Every month"],correct:1,why:"A day has 96 quarter-hours, so 96 reads per meter per day × one million meters = 96 million. The slide says Data is collected in 15 Minutes."}},

{id:"p14",title:"Types of Big Data Analytics",
 idea:"Four types, each answering a question: Descriptive (what is happening), Diagnostic (why it happened), Predictive (what might happen), Prescriptive (what action to take).",
 body:`<table><tr><th>Type</th><th>Question</th><th>Slide example</th></tr>
 <tr><td class="en">Descriptive</td><td><span class="en">What is happening now based on incoming data</span></td><td><span class="en">Google Analytics</span>: a business sees what actually happened in the past and checks whether a promotional campaign worked, based on basic parameters such as page views.</td></tr>
 <tr><td class="en">Diagnostic</td><td><span class="en">Why did it happen</span></td><td>A social media marketing campaign: count posts, mentions, followers, fans, page views, reviews and pins, and analyse why the campaign failed or succeeded.</td></tr>
 <tr><td class="en">Predictive</td><td><span class="en">What might happen in the future</span></td><td>Southwest Airlines analyses sensor data from its planes to find patterns that indicate a potential malfunction, so repairs happen before schedule.</td></tr>
 <tr><td class="en">Prescriptive</td><td><span class="en">What action should be taken</span></td><td>Google's self-driving car analyses its surroundings and decides which direction to take based on the data.</td></tr></table>
 <h3>Classify each case</h3>
 <div class="drill" data-drill="analytics"></div>`,
 example:"A doctor: \"you have a 39° fever\" is Descriptive. \"The fever comes from a throat infection\" is Diagnostic. \"Without treatment it will be 40° tomorrow\" is Predictive. \"Take this antibiotic three times a day\" is Prescriptive.",
 mistake:"Confusing Predictive with Prescriptive. Predictive forecasts (the plane might break down). Prescriptive decides or tells you what to do (the car turns right). Note too that the slide lists them as Descriptive, Predictive, Prescriptive, Diagnostic, not in logical order.",
 linkback:"The Performing Analytics Over Data stage from the analytics stages can be any of these four types, depending on the question set in Identifying Problem.",
 q:{text:"An airline analyses sensor data to find out when an engine might fail. Which type is that?",opts:["Descriptive","Diagnostic","Predictive","Prescriptive"],correct:2,why:"The question is what might happen in the future, and this is exactly the slide's Southwest Airlines example of Predictive analytics."}},

{id:"p15",title:"The problems with Big Data",
 idea:"Three problems: storing data that grows exponentially, processing data with a complex structure, and processing it fast.",
 body:`<table><tr><th>Problem</th><th>What the slide says</th></tr>
 <tr><td><strong>Problem 1</strong>: <span class="en">Storing exponentially growing huge datasets</span></td><td>Data generated in the past two years is more than all previous history. By 2020 total digital data will reach about 44 zettabytes, and about 1.7 MB of new information will be created every second for every person.</td></tr>
 <tr><td><strong>Problem 2</strong>: <span class="en">Processing data having complex structure</span></td><td>Structured: organised, fixed schema (RDBMS). Semi-structured: partially organised, no formal structure (XML, JSON). Unstructured: unorganised, unknown schema (multimedia files).</td></tr>
 <tr><td><strong>Problem 3</strong>: <span class="en">Processing data faster</span></td><td>Data grows much faster than disk read/write speed (the chart: disk capacity shoots up while transfer rate stays nearly flat). And bringing a huge amount of data to the computation unit (the Master) becomes a <span class="en">bottleneck</span>.</td></tr></table>`,
 example:"Problem 3 is like a library of a million books where, every time you want to read something, someone has to carry the books to your desk one by one. Your reading speed is not the problem; the corridor between the shelves and the desk is.",
 mistake:"Thinking the fix for Problem 3 is a faster disk or a bigger server. The slide shows that the bottleneck is <strong>moving</strong> data to the processor, so the fix (coming next) is the reverse: move the processing to the data.",
 linkback:"Problem 1 is Volume, Problem 2 is Variety (the same three types), and Problem 3 is tied to Velocity. The three problems are the Vs seen from the technical side.",
 q:{text:"What reason does the lecture give for the processing-data-faster problem?",opts:["All data is unstructured","Data grows faster than disk read/write speed, and moving it to the processor is a bottleneck","There are not enough servers in the world","The schema changes too often"],correct:1,why:"The slide says the data is growing at a much faster rate than disk read/write speed, and bringing huge amounts of data to the computation unit becomes a bottleneck."}},

{id:"p16",title:"How Hadoop solves the three problems",
 idea:"Hadoop = HDFS for storage + MapReduce for processing. HDFS splits files across many machines and accepts any type; MapReduce processes each piece where it sits, in parallel.",
 body:`<p>The slide's definition: <span class="en">Hadoop is a framework that allows us to store and process large data sets in parallel and distributed fashion</span>. It has two core components:</p>
 <ul><li><span class="en">HDFS (Storage)</span>: lets you dump any kind of data across the cluster.</li>
 <li><span class="en">MapReduce (Processing)</span>: processes the data stored in HDFS in parallel.</li></ul>
 <table><tr><th>Problem</th><th>Solution</th></tr>
 <tr><td>1. Storing exponentially growing datasets</td><td><strong>HDFS</strong>: Hadoop's storage unit, a <span class="en">Distributed File System</span> that divides files into smaller chunks, stores them across the cluster, and is <span class="en">Scalable as per requirement</span>. Slide example: a 512 MB file becomes 4 blocks of 128 MB on 4 machines.</td></tr>
 <tr><td>2. Storing unstructured data</td><td><strong>HDFS</strong>: stores any kind of data (structured, semi-structured or unstructured), follows <span class="en">WORM (Write Once Read Many)</span>, and <span class="en">No schema validation is done while dumping data</span>.</td></tr>
 <tr><td>3. Processing data faster</td><td><strong>MapReduce</strong>: processes HDFS data in parallel and lets each node work <span class="en">locally</span> on the part of the data stored on it. Slide example: a job that takes 4 hours on one machine takes 1 hour spread over 4.</td></tr></table>
 <p>More on HDFS: it stores data on <span class="en">commodity hardware</span>, is <span class="en">Built to expect hardware failures</span>, and is intended for large files and <span class="en">batch inserts</span>.</p>`,
 example:"A 1 GB file on HDFS with 128 MB blocks is split into 8 pieces. With 8 machines, each one processes its piece at the same time instead of one machine going through all 8 in turn.",
 mistake:"Reading WORM as \"you can't read the data often\". It is the opposite: Write Once Read Many means write once and read many times. What HDFS is not suited to is constantly editing the same file.",
 linkback:"The third problem in the previous part was that moving data to the processor is a bottleneck. MapReduce solves it the other way round: the processing goes to the data (process data locally).",
 q:{text:"A 512 MB file is stored on HDFS with a 128 MB block size. How many blocks does it become?",opts:["2","4","8","It is not split"],correct:1,why:"512 ÷ 128 = 4, exactly the slide's example: a 512 MB File → 4 × 128 MB."}},

{id:"p17",title:"What Hadoop is and isn't, and why it is useful",
 idea:"Hadoop is not Big Data and not a database. It is a platform/framework for writing and running distributed systems, and its strengths are being scalable, economical, efficient, reliable and free.",
 body:`<p>The <span class="en">So what is Hadoop?</span> slide:</p>
 <ul><li><span class="en">Hadoop is not Bigdata</span>.</li><li><span class="en">Hadoop is not a database</span>.</li>
 <li><span class="en">Hadoop is a platform/framework</span> that lets the user quickly write and test distributed systems, and that distributes data and work across machines automatically and efficiently.</li></ul>
 <p>It is <span class="en">a bunch of tools</span> with many components, of which HDFS and MapReduce are the core. So Hadoop is a software platform that makes it easy to write and run applications that process big data.</p>
 <h3>Why Hadoop is useful</h3>
 <table><tr><th>Strength</th><th>Meaning</th></tr>
 <tr><td class="en">Scalable</td><td>It can reliably store and process petabytes.</td></tr>
 <tr><td class="en">Economical</td><td>It distributes data and processing across clusters of commonly available computers (in thousands).</td></tr>
 <tr><td class="en">Efficient</td><td>By distributing the data, it can process it in parallel on the nodes where the data is located.</td></tr>
 <tr><td class="en">Reliable</td><td>It automatically keeps multiple copies of data and automatically redeploys computing tasks after failures.</td></tr>
 <tr><td>Free</td><td>And Hadoop is free.</td></tr></table>`,
 example:"Hadoop is like the operating system of a factory with a thousand workers: it is not the product (not the data) and not just the warehouse (not a database). It is the system that hands materials and work to the workers, and gives an absent worker's job to someone else.",
 mistake:"Answering that Hadoop is a database, or that Hadoop and Big Data are the same thing. The slide negates both explicitly. Big Data is the problem (the data); Hadoop is a tool for solving it.",
 linkback:"The Reliable strength here (multiple copies, redeploying work) is what makes the Unreliable HW in the comparison table a non-issue.",
 q:{text:"Which statement about Hadoop is right according to the lecture?",opts:["Hadoop is a kind of database","Hadoop is Big Data itself","Hadoop is a platform/framework that distributes data and work across many machines","Hadoop runs on one central server"],correct:2,why:"The slide: Hadoop is not Bigdata, Hadoop is not a database, Hadoop is a platform/framework."}},

{id:"p18",title:"How MapReduce works",
 idea:"Map takes (key, value) pairs and produces intermediate (key, value) pairs; Reduce combines them into the result. The work is split across many nodes in parallel (Divide and Conquer).",
 body:`<p>From the slide: at the crux of MapReduce are two functions, <span class="en">Map</span> and <span class="en">Reduce</span>, sequenced one after the other:</p>
 <ul><li><strong>Map</strong>: takes input from the disk as <code>&lt;key,value&gt;</code> pairs, processes them, and produces another set of intermediate <code>&lt;key,value&gt;</code> pairs.</li>
 <li><strong>Reduce</strong>: takes <code>&lt;key,value&gt;</code> pairs as input and produces <code>&lt;key,value&gt;</code> pairs as output.</li></ul>
 <h3>The slide's word-count example</h3>
 <table><tr><th class="en">Input</th><th class="en">Split</th><th class="en">Map</th><th class="en">Combine / Partition</th><th class="en">Reduce</th></tr>
 <tr><td rowspan="3" class="en">XBB<br>CBA<br>XAC</td><td class="en">XBB</td><td class="en">X,1 B,1 B,1</td><td class="en">A,1 A,1</td><td class="en">A,2</td></tr>
 <tr><td class="en">CBA</td><td class="en">C,1 B,1 A,1</td><td class="en">B,1 B,1 B,1</td><td class="en">B,3</td></tr>
 <tr><td class="en">XAC</td><td class="en">X,1 A,1 C,1</td><td class="en">C,1 C,1 / X,1 X,1</td><td class="en">C,2 / X,2</td></tr></table>
 <p>The general diagram: each <span class="en">split</span> from HDFS goes to a map, the output is <span class="en">sort</span>ed and <span class="en">copy</span>'d to the reducers, and each reducer <span class="en">merge</span>s and writes one <span class="en">part</span> of the result back to HDFS with replication.</p>
 <h3>The big advantage: Parallel Processing</h3>
 <p>The job is divided among many nodes and each works on its part simultaneously, so MapReduce is based on <span class="en">Divide and Conquer</span> and the time drops enormously. The figure compares the traditional approach, <span class="en">Moving data to the Processing Unit</span>, with the MapReduce approach, <span class="en">Moving Processing Unit to the data</span>.</p>`,
 example:"You need to count election votes in ten polling stations. Instead of hauling every ballot box to one place (moving the data), each station counts its own boxes (Map, on the data where it is) and sends up only the result, a small number, to the central committee that adds them (Reduce).",
 mistake:"Thinking Reduce outputs a single number. It also outputs &lt;key,value&gt; pairs (A,2, B,3, …). Another one: forgetting that the input to Map is itself &lt;key,value&gt; pairs, not raw text.",
 linkback:"This is the detail of the third solution in the Hadoop part: MapReduce processes each piece of HDFS on the node where it lives.",
 q:{text:"In the word-count example (XBB, CBA, XAC), what does Reduce output for the letter B?",opts:["B,1","B,2","B,3","B,4"],correct:2,why:"B appears twice in XBB and once in CBA, so 3. That is the slide's output: B,3."}},

{id:"p19",title:"The Hadoop ecosystem",
 idea:"On top of HDFS and MapReduce sit tools that make the work easier: Hive for people who know SQL, Pig for data flow, Sqoop for moving data to and from RDBMSs, and Mahout for machine learning.",
 body:`<p>The <span class="en">Hadoop ecosystem</span> figure is layered, bottom to top:</p>
 <table><tr><th>Layer</th><th>Contents</th></tr>
 <tr><td>Top (sources and uses)</td><td class="en">ETL Tools · BI Reporting · RDBMS</td></tr>
 <tr><td>Tools</td><td class="en">Pig (Data Flow) · Hive (SQL) · Sqoop</td></tr>
 <tr><td>Processing</td><td class="en">MapReduce (Job Scheduling / Execution System)</td></tr>
 <tr><td>Storage</td><td class="en">HDFS (Hadoop Distributed File System)</td></tr></table>
 <ul><li><span class="en">Hive</span>: for data analysts with strong SQL skills. It provides an <span class="en">SQL-like interface</span> and a relational data model; its language, <span class="en">HiveQL</span>, is very similar to SQL. Hive translates queries into a series of MapReduce jobs.</li>
 <li><span class="en">Pig</span>: a high-level platform for processing big data on Hadoop clusters. It has a data flow language called <span class="en">Pig Latin</span> and an execution environment that runs programs from a console. Pig Latin programs are converted, under the covers, into a series of MapReduce programs.</li>
 <li><span class="en">Mahout</span>: an open-source machine-learning library.</li>
 <li><span class="en">Sqoop</span>: sits above RDBMS in the figure; its job is moving data between relational databases and Hadoop.</li></ul>`,
 example:"A bank analyst knows SQL but not Java. Instead of writing a MapReduce program, they write in Hive: SELECT city, COUNT(*) FROM transactions GROUP BY city, and Hive turns it into MapReduce jobs and runs them on the cluster.",
 mistake:"Thinking Hive is a standalone database like MySQL. Hive is an SQL interface on top of Hadoop, and every query ends up as MapReduce jobs over HDFS data. The same goes for Pig: Pig Latin becomes MapReduce.",
 linkback:"The two bottom layers of the figure (HDFS and MapReduce) are the two core components explained in the previous parts. The ecosystem builds on top of them.",
 q:{text:"A data analyst who is strong in SQL wants to query data on Hadoop without writing MapReduce. What should they use?",opts:["Pig","Hive","Mahout","HDFS"],correct:1,why:"Hive is built for analysts who know SQL; its HiveQL is very similar to SQL, and it turns queries into MapReduce jobs."}}
];

const LECTURE={
key:"big-data/m1",
title:"Big Data - Lecture -1",
course:{ar:"Big Data",en:"Big Data"},
number:-1,
meta:{
 ar:{title:"مذاكرة Big Data · <bdi>Lecture −1</bdi>",
     sub:"Introduction to Big Data and Big Data Analytics · Dr Ramy Ebeid · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">Chapter -1: Introduction to Big Data and Big Data Analytics</span> (Dr Ramy Ebeid, ECU).'},
 en:{title:"Big Data · Lecture −1",
     sub:"Introduction to Big Data and Big Data Analytics · Dr Ramy Ebeid · study guide",
     foot:'All content comes from the <span class="en">Chapter -1: Introduction to Big Data and Big Data Analytics</span> slides (Dr Ramy Ebeid, ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 types:{choices:[{v:"S",label:"Structured"},{v:"M",label:"Semi-structured"},{v:"U",label:"Unstructured"}],
  ar:[
   {t:"جدول الطلبة في قاعدة بيانات MySQL الكلية.",a:"S",why:"جدول بـ schema ثابتة في RDBMS."},
   {t:"ملف XML فيه إعدادات تطبيق.",a:"M",why:"XML في عمود الـ Semi-structured في السلايد."},
   {t:"فويس نوت على واتساب.",a:"U",why:"Audio في عمود الـ Unstructured."},
   {t:"ملف CSV متصدّر من برنامج حسابات.",a:"M",why:"الـ CSV متحط تحت Semi-Structured في سلايد الـ Variety."},
   {t:"ملاحظات الدكتور المكتوبة بخط إيده عن مريض.",a:"U",why:"نص حر من غير أي تركيب، زي مثال Apixio."},
   {t:"صفحة HTML لموقع جريدة.",a:"M",why:"HTML مذكور مع XML و JSON كـ semi-structured."}],
  en:[
   {t:"The students table in the faculty's MySQL database.",a:"S",why:"A table with a fixed schema in an RDBMS."},
   {t:"An XML file holding an app's settings.",a:"M",why:"XML is in the Semi-structured column on the slide."},
   {t:"A WhatsApp voice note.",a:"U",why:"Audio is in the Unstructured column."},
   {t:"A CSV file exported from accounting software.",a:"M",why:"CSV is listed under Semi-Structured on the Variety slide."},
   {t:"A doctor's handwritten notes about a patient.",a:"U",why:"Free text with no structure, as in the Apixio example."},
   {t:"An HTML page on a newspaper's website.",a:"M",why:"HTML is named alongside XML and JSON as semi-structured."}]},
 analytics:{choices:[{v:"De",label:"Descriptive"},{v:"Di",label:"Diagnostic"},{v:"Pr",label:"Predictive"},{v:"Ps",label:"Prescriptive"}],
  ar:[
   {t:"داشبورد بيوريك عدد الزوار النهارده وامبارح.",a:"De",why:"بيوصف اللي بيحصل دلوقتي، زي Google Analytics."},
   {t:"تحليل ليه المبيعات وقعت في رمضان اللي فات.",a:"Di",why:"السؤال Why did it happen."},
   {t:"توقع عدد الطلبة اللي هيسقطوا في المادة الترم الجاي.",a:"Pr",why:"What might happen in the future."},
   {t:"نظام GPS بيقولك خد الطريق الدائري دلوقتي عشان تتجنب الزحمة.",a:"Ps",why:"بيقولك تعمل إيه، زي العربية الذاتية القيادة."}],
  en:[
   {t:"A dashboard showing today's and yesterday's visitor counts.",a:"De",why:"It describes what is happening, like Google Analytics."},
   {t:"Working out why sales fell last Ramadan.",a:"Di",why:"The question is Why did it happen."},
   {t:"Forecasting how many students will fail the course next term.",a:"Pr",why:"What might happen in the future."},
   {t:"A GPS app telling you to take the ring road now to avoid traffic.",a:"Ps",why:"It tells you what to do, like the self-driving car."}]}
},

final:{
ar:[
 {text:"1 ZB أكبر من 1 EB بكام مرة؟",opts:["10","100","1024","مليون"],correct:2,part:"p1",why:"كل وحدة في الجدول أكبر من اللي قبلها بـ 2^10 = 1024."},
 {text:"الـ click stream logs حسب المحاضرة نوعها:",opts:["Human Generated","Machine Generated","Structured Data","Social media data بس"],correct:1,part:"p3",why:"السلايد بيحط email logs و click stream logs تحت Machine Generated Data."},
 {text:"حسب المحاضرة، حوالي كام في المية من داتا أي مؤسسة unstructured؟",opts:["10%","20%","50%","80%"],correct:3,part:"p5",why:"السلايد والرسمة متفقين: حوالي 80% unstructured."},
 {text:"\"تحويل القراءات من شهرية لكل 15 دقيقة\" في مثال IBM بيوضح أنهي V أكتر؟",opts:["Variety","Velocity","Veracity","Value"],correct:1,part:"p13",why:"زيادة معدل توليد الداتا في وحدة الزمن هي Velocity."},
 {text:"أنهي V معناها \"Mechanism to bring correct meaning out of the data\"؟",opts:["Volume","Veracity","Value","Variety"],correct:2,part:"p7",why:"ده تعريف الـ 5th V: Value."},
 {text:"أنهي واحدة من دول في عمود الـ Traditional DB في جدول المقارنة؟",opts:["Cost effective","Unreliable HW","Schema based","Scales further"],correct:2,part:"p8",why:"الـ Traditional: Schema based. الباقي كله في عمود الـ Big Data."},
 {text:"المرحلة الأولى في مراحل الـ Big Data Analytics:",opts:["Pre-processing Data","Identifying Problem","Performing Analytics","Designing Data Requirement"],correct:1,part:"p10",why:"بتبدأ بتحديد المشكلة، وبعدها تحديد الداتا المطلوبة."},
 {text:"مستشفى Parkland وفرت 500,000 دولار في السنة. ده مثال على أنهي هدف؟",opts:["Next Generation Products","Cost Reduction","Optimize Business Operations","Making organizations smarter"],correct:1,part:"p11",why:"المثال في سلايد الهدف التالت: Cost Reduction."},
 {text:"Google Analytics في المحاضرة مثال على:",opts:["Descriptive","Diagnostic","Predictive","Prescriptive"],correct:0,part:"p14",why:"بيوصف اللي حصل فعلاً (page views وهل الحملة نجحت)."},
 {text:"إيه اللي HDFS بيعمله مع الملفات الكبيرة؟",opts:["بيضغطها في ملف واحد","بيقسمها لـ blocks ويوزعها على الـ cluster","بيرفض أي ملف unstructured","بيحولها لجداول"],correct:1,part:"p16",why:"Divide files into smaller chunks and stores it across the cluster."},
 {text:"WORM في HDFS معناها:",opts:["Write Once Read Many","Write Often Read Minimal","Write Only Remote Memory","Work On Remote Machines"],correct:0,part:"p16",why:"Write Once Read Many: تكتب مرة وتقرا مرات كتير."},
 {text:"MapReduce بيحل مشكلة السرعة إزاي؟",opts:["بينقل كل الداتا لسيرفر أقوى","بينقل المعالجة للداتا وكل node تعالج الجزء اللي عندها بالتوازي","بيقلل حجم الداتا","بيستخدم هارد أسرع"],correct:1,part:"p18",why:"Moving Processing Unit to the data، والـ nodes بتشتغل بالتوازي (Divide and Conquer)."},
 {text:"لغة Pig اسمها:",opts:["HiveQL","Pig Latin","SQL","MapScript"],correct:1,part:"p19",why:"Pig فيه data flow language اسمها Pig Latin. أما HiveQL فلغة Hive."},
 {text:"\"Hadoop is not a database\" — طيب Hadoop إيه؟",opts:["نوع جديد من الـ Big Data","Platform/framework لتخزين ومعالجة الداتا بشكل موزع","أداة visualization","لغة برمجة"],correct:1,part:"p17",why:"Hadoop is a platform/framework بيوزع الداتا والشغل على الأجهزة."}],
en:[
 {text:"1 ZB is how many times larger than 1 EB?",opts:["10","100","1024","A million"],correct:2,part:"p1",why:"Each unit in the table is 2^10 = 1024 times the one before."},
 {text:"According to the lecture, click stream logs are:",opts:["Human Generated","Machine Generated","Structured Data","Only social media data"],correct:1,part:"p3",why:"The slide lists email logs and click stream logs under Machine Generated Data."},
 {text:"According to the lecture, roughly what share of an organisation's data is unstructured?",opts:["10%","20%","50%","80%"],correct:3,part:"p5",why:"The slide text and figure agree: about 80% is unstructured."},
 {text:"\"Moving readings from monthly to every 15 minutes\" in the IBM example mainly shows which V?",opts:["Variety","Velocity","Veracity","Value"],correct:1,part:"p13",why:"A higher rate of data generation per unit of time is Velocity."},
 {text:"Which V means \"Mechanism to bring correct meaning out of the data\"?",opts:["Volume","Veracity","Value","Variety"],correct:2,part:"p7",why:"That is the definition of the 5th V: Value."},
 {text:"Which of these is in the Traditional DB column of the comparison table?",opts:["Cost effective","Unreliable HW","Schema based","Scales further"],correct:2,part:"p8",why:"Traditional is Schema based. All the others are in the Big Data column."},
 {text:"The first stage of Big Data Analytics:",opts:["Pre-processing Data","Identifying Problem","Performing Analytics","Designing Data Requirement"],correct:1,part:"p10",why:"You start by identifying the problem, then decide what data you need."},
 {text:"Parkland Hospital saved $500,000 a year. Which goal is that an example of?",opts:["Next Generation Products","Cost Reduction","Optimize Business Operations","Making organizations smarter"],correct:1,part:"p11",why:"The example is on the slide for the third goal: Cost Reduction."},
 {text:"In the lecture, Google Analytics is an example of:",opts:["Descriptive","Diagnostic","Predictive","Prescriptive"],correct:0,part:"p14",why:"It describes what actually happened (page views, whether a campaign worked)."},
 {text:"What does HDFS do with large files?",opts:["Compresses them into one file","Splits them into blocks and spreads them across the cluster","Rejects any unstructured file","Converts them into tables"],correct:1,part:"p16",why:"It divides files into smaller chunks and stores them across the cluster."},
 {text:"WORM in HDFS stands for:",opts:["Write Once Read Many","Write Often Read Minimal","Write Only Remote Memory","Work On Remote Machines"],correct:0,part:"p16",why:"Write Once Read Many: write once, read many times."},
 {text:"How does MapReduce solve the speed problem?",opts:["It moves all data to a stronger server","It moves the processing to the data, and each node processes its own part in parallel","It shrinks the data","It uses a faster disk"],correct:1,part:"p18",why:"Moving the Processing Unit to the data, with nodes working in parallel (Divide and Conquer)."},
 {text:"Pig's language is called:",opts:["HiveQL","Pig Latin","SQL","MapScript"],correct:1,part:"p19",why:"Pig has a data flow language called Pig Latin. HiveQL is Hive's language."},
 {text:"\"Hadoop is not a database\". So what is Hadoop?",opts:["A new type of Big Data","A platform/framework for storing and processing data in a distributed way","A visualization tool","A programming language"],correct:1,part:"p17",why:"Hadoop is a platform/framework that distributes data and work across machines."}]
},

keyPoints:{
ar:[
 "الـ Big Data: داتا كبيرة ومعقدة لدرجة إن أدوات المعالجة التقليدية مش قادرة عليها.",
 "الـ Machine Generated (حساسات و logs) أكبر بمراحل من الـ Human Generated.",
 "Structured (جداول) · Semi-structured (XML, JSON, Email) · Unstructured (صوت، فيديو، صور، نص حر) = حوالي 80%.",
 "الـ 5 Vs: Volume (الحجم) · Velocity (السرعة) · Variety (التنوع) · Veracity (الدقة والتناقضات) · Value (المعنى المفيد).",
 "أنواع الـ analytics: Descriptive (إيه بيحصل) · Diagnostic (ليه) · Predictive (إيه ممكن يحصل) · Prescriptive (نعمل إيه).",
 "Hadoop = HDFS (تخزين موزع، blocks 128MB، WORM، أي نوع داتا) + MapReduce (معالجة متوازية، المعالجة بتروح للداتا).",
 "Hadoop مش Big Data ومش database. هو platform/framework: Scalable, Economical, Efficient, Reliable, Free.",
 "Hive (SQL / HiveQL) · Pig (Pig Latin) · Mahout (ML) · Sqoop (RDBMS ↔ Hadoop)."],
en:[
 "Big Data: data so large and complex that traditional processing tools cannot handle it.",
 "Machine generated data (sensors, logs) is orders of magnitude larger than human generated data.",
 "Structured (tables) · Semi-structured (XML, JSON, email) · Unstructured (audio, video, images, free text) ≈ 80%.",
 "The 5 Vs: Volume (size) · Velocity (speed) · Variety (forms) · Veracity (accuracy, inconsistencies) · Value (useful meaning).",
 "Analytics types: Descriptive (what is happening) · Diagnostic (why) · Predictive (what might happen) · Prescriptive (what to do).",
 "Hadoop = HDFS (distributed storage, 128MB blocks, WORM, any data type) + MapReduce (parallel processing, processing moves to the data).",
 "Hadoop is not Big Data and not a database. It is a platform/framework: Scalable, Economical, Efficient, Reliable, Free.",
 "Hive (SQL / HiveQL) · Pig (Pig Latin) · Mahout (ML) · Sqoop (RDBMS ↔ Hadoop)."]
},

glossary:[
 ["Big Data","داتا كبيرة ومعقدة لدرجة إن الأدوات التقليدية مش قادرة تعالجها","Data sets so large and complex that traditional tools cannot process them"],
 ["Human / Machine Generated Data","داتا من البشر (إيميلات، صور) / من الأجهزة (حساسات، logs)","Data made by people (emails, photos) / by machines (sensors, logs)"],
 ["Click stream data","تسجيل كل click للمستخدم في الموقع عشان تتحلل","A log of every click a user makes on a website, kept for analysis"],
 ["IoT","أجهزة متوصلة بالنت بتبعت داتا لوحدها","Internet of Things: connected devices that send data on their own"],
 ["Structured data","داتا بـ schema ثابتة في صفوف وأعمدة","Data with a pre-defined schema, in rows and columns"],
 ["Semi-structured data","داتا بتوصف نفسها من غير schema ثابتة، زي XML و JSON","Self-describing data without a fixed schema, such as XML and JSON"],
 ["Unstructured data","داتا من غير data model، زي الصور والفيديو والنص الحر","Data with no data model, such as images, video and free text"],
 ["Volume","الحجم الضخم للداتا","The enormous amount of data"],
 ["Velocity","السرعة اللي الداتا بتتولد بيها","The speed at which data is generated"],
 ["Variety","تنوع أشكال ومصادر الداتا","The range of data forms and sources"],
 ["Veracity","عدم الدقة والتناقضات في الداتا","Uncertainty and inconsistency in the data"],
 ["Value","إنك تطلّع معنى صح ومفيد من الداتا","Getting correct, useful meaning out of the data"],
 ["Big Data Analytics","فحص داتا كبيرة ومتنوعة لاكتشاف أنماط وعلاقات و insights","Examining large, varied data to uncover patterns, correlations and insights"],
 ["Market Basket Analysis","إيجاد العلاقات بين المنتجات اللي بتتشترى سوا","Finding associations between items bought together"],
 ["Descriptive / Diagnostic / Predictive / Prescriptive","إيه بيحصل / ليه / إيه ممكن يحصل / نعمل إيه","What is happening / why / what might happen / what to do"],
 ["Hadoop","framework لتخزين ومعالجة داتا كبيرة بشكل موزع ومتوازي","A framework for storing and processing large data in a distributed, parallel way"],
 ["HDFS","نظام الملفات الموزع بتاع Hadoop: بيقسم الملفات لـ blocks على الأجهزة","Hadoop Distributed File System: splits files into blocks across machines"],
 ["WORM","Write Once Read Many: تكتب مرة وتقرا كتير","Write Once Read Many"],
 ["Commodity hardware","أجهزة عادية رخيصة متوفرة","Ordinary, cheap, widely available machines"],
 ["MapReduce","معالجة متوازية بدالتين: Map و Reduce على أزواج key/value","Parallel processing with two functions, Map and Reduce, on key/value pairs"],
 ["Hive / HiveQL","واجهة SQL فوق Hadoop بتتحول لـ MapReduce","An SQL interface on Hadoop that compiles to MapReduce"],
 ["Pig / Pig Latin","منصة data flow على Hadoop ولغتها Pig Latin","A data flow platform on Hadoop; its language is Pig Latin"],
 ["Mahout","مكتبة machine learning مفتوحة المصدر","An open-source machine-learning library"],
 ["Sqoop","نقل الداتا بين الـ RDBMS و Hadoop","Moves data between relational databases and Hadoop"]
],

tables:[
 {title:{ar:"وحدات حجم الداتا",en:"Data size units"},head:{ar:["الوحدة","بالظبط","تقريباً"],en:["Unit","Exact","Approximate"]},en:[0],
  rows:[["KB","2^10 bytes","10^3"],["MB","2^20","10^6"],["GB","2^30","10^9"],["TB","2^40","10^12"],["PB","2^50","10^15"],["EB","2^60","10^18"],["ZB","2^70","10^21"],["YB","2^80","10^24"]]},
 {title:{ar:"مشاكل الـ Big Data وحلول Hadoop",en:"Big Data problems and Hadoop's answers"},head:{ar:["المشكلة","الحل"],en:["Problem","Solution"]},
  rows:[[{ar:"تخزين داتا بتكبر exponentially",en:"Storing exponentially growing data"},{ar:"HDFS: تقسيم لـ blocks على cluster قابل للتوسع",en:"HDFS: blocks spread over a scalable cluster"}],
        [{ar:"تخزين داتا unstructured",en:"Storing unstructured data"},{ar:"HDFS: أي نوع، WORM، من غير schema validation",en:"HDFS: any type, WORM, no schema validation"}],
        [{ar:"معالجة الداتا بسرعة",en:"Processing data faster"},{ar:"MapReduce: معالجة متوازية محلياً على كل node",en:"MapReduce: parallel, local processing on each node"}]]}
]
};
