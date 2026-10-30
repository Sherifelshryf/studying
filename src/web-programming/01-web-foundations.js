/* Web & Network Programming (CSC3101) · Week 1 · Course Introduction & Foundations of the Web
   Source: "Lecture 1/CSC3101_Week01_Lecture.pdf" + "Lecture 1/Week01_Worksheet.pdf" (Google Drive folder). */

const SVG_LAYERS=(a,b,c,d)=>`<figure class="fig"><svg viewBox="0 0 420 230" width="100%" style="max-width:440px" role="img" aria-label="TCP/IP layers">
 <g font-family="inherit" font-size="13" fill="currentColor">
  <rect x="10" y="8" width="400" height="48" rx="8" fill="var(--accent-soft)" stroke="currentColor"/>
  <text x="22" y="28" font-weight="700">Application Layer</text><text x="22" y="46" font-size="11.5">HTTP, SMTP, FTP, DNS</text>
  <rect x="10" y="62" width="400" height="48" rx="8" fill="var(--surface-2)" stroke="currentColor"/>
  <text x="22" y="82" font-weight="700">Transport Layer</text><text x="22" y="100" font-size="11.5">TCP, UDP</text>
  <rect x="10" y="116" width="400" height="48" rx="8" fill="var(--accent-soft)" stroke="currentColor"/>
  <text x="22" y="136" font-weight="700">Internet Layer</text><text x="22" y="154" font-size="11.5">IP addressing &amp; routing</text>
  <rect x="10" y="170" width="400" height="48" rx="8" fill="var(--surface-2)" stroke="currentColor"/>
  <text x="22" y="190" font-weight="700">Network Access Layer</text><text x="22" y="208" font-size="11.5">Ethernet, Wi-Fi</text>
  <text x="402" y="28" text-anchor="end" font-size="11.5">${a}</text><text x="402" y="82" text-anchor="end" font-size="11.5">${b}</text>
  <text x="402" y="136" text-anchor="end" font-size="11.5">${c}</text><text x="402" y="190" text-anchor="end" font-size="11.5">${d}</text>
 </g></svg>`;

const SVG_REQUEST=`<svg viewBox="0 0 420 250" width="100%" style="max-width:440px" role="img" aria-label="Browser, DNS and web server sequence">
 <defs><marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>
 <g font-family="inherit" font-size="12" fill="currentColor" stroke="currentColor">
  <text x="45" y="18" text-anchor="middle" stroke="none" font-weight="700">Browser</text>
  <text x="210" y="18" text-anchor="middle" stroke="none" font-weight="700">DNS</text>
  <text x="375" y="18" text-anchor="middle" stroke="none" font-weight="700">Web server</text>
  <line x1="45" y1="26" x2="45" y2="215" stroke-dasharray="4 4"/><line x1="210" y1="26" x2="210" y2="215" stroke-dasharray="4 4"/><line x1="375" y1="26" x2="375" y2="215" stroke-dasharray="4 4"/>
  <line x1="45" y1="55" x2="206" y2="55" marker-end="url(#ar1)"/><text x="125" y="48" text-anchor="middle" stroke="none">① example.com?</text>
  <line x1="210" y1="90" x2="49" y2="90" marker-end="url(#ar1)"/><text x="125" y="83" text-anchor="middle" stroke="none">② 93.184.216.34</text>
  <line x1="45" y1="130" x2="371" y2="130" marker-end="url(#ar1)"/><text x="210" y="123" text-anchor="middle" stroke="none">③ HTTP GET /index.html</text>
  <line x1="375" y1="170" x2="49" y2="170" marker-end="url(#ar1)"/><text x="210" y="163" text-anchor="middle" stroke="none">④ 200 OK + HTML</text>
  <rect x="10" y="222" width="200" height="24" rx="6" fill="var(--accent-soft)"/><text x="110" y="238" text-anchor="middle" stroke="none">⑤ Browser renders the page</text>
 </g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الكورس ده عن إيه، وماشي إزاي",
 idea:"CSC3101 بياخدك من الصفر لحد ما تبني full-stack web app: الـ HTML للهيكل، والـ CSS للشكل، والـ JavaScript للتفاعل، والـ Node.js للسيرفر. وكل أسبوع فيه Lecture و Lab و Sheet على نفس الموضوع.",
 body:`<p>الكورس بيدرّسه <strong>Dr. Asmaa Hekal</strong> و <strong>Dr. Sherif Aboul</strong>. وهو <span class="en">hands-on, project-driven</span>: كل مفهوم بتاخده في المحاضرة بتطبقه على طول في الـ Lab بتاع نفس الأسبوع.</p>
 <table><tr><th></th><th>بتعمل فيه إيه</th></tr>
 <tr><td class="en">Lecture</td><td>Concepts, theory, live demos</td></tr>
 <tr><td class="en">Lab</td><td>Hands-on coding, same topic</td></tr>
 <tr><td class="en">Sheet</td><td>Practice + graded homework</td></tr></table>
 <p>الكورس بيعلّمك تبني محتوى بـ <strong>HTML</strong>، وتستايله بـ <strong>CSS</strong>، وتضيف تفاعل بـ <strong>JavaScript</strong>، وتبني back-end server حقيقي بـ <strong>Node.js</strong>. وفي السكة هتفهم الـ Internet والـ Web شغالين إزاي من جوه، "not just how to copy code". وفي الآخر فيه <span class="en">capstone project</span>: تصمم وتبني full-stack application مع فريق صغير.</p>
 <h3>خريطة الأسابيع (من السلايد)</h3>
 <table><tr><th>Week</th><th>Topic</th></tr>
 <tr><td>W1</td><td>Web foundations</td></tr><tr><td>W2–3</td><td>HTML: structure, forms</td></tr>
 <tr><td>W4–5</td><td>CSS: style &amp; layout</td></tr><tr><td>W6–7</td><td>JavaScript &amp; DOM</td></tr>
 <tr><td>W8</td><td>HTTP, AJAX, JSON</td></tr><tr><td>W9</td><td>Node.js &amp; Express API</td></tr>
 <tr><td>W10</td><td>Database &amp; security</td></tr><tr><td colspan="2">then: Capstone project</td></tr></table>
 <h3>الأدوات المطلوبة</h3>
 <table><tr><th>Tool</th><th>ليه</th></tr>
 <tr><td class="en">VS Code</td><td>Code editor، مجاني وعلى كل الأنظمة، والكورس كله عليه.</td></tr>
 <tr><td class="en">Chrome / Firefox + DevTools</td><td>Browser حديث فيه developer tools.</td></tr>
 <tr><td class="en">Node.js (LTS)</td><td>JavaScript runtime، بيتسطب في Lab 1 وبيتستخدم من Week 9.</td></tr>
 <tr><td class="en">Git</td><td>Version control (optional but recommended) للـ labs والـ capstone.</td></tr></table>
 <p>كل البرامج مجانية وشغالة على Windows و macOS و Linux.</p>
 <h3>Week 1 at a glance</h3>
 <ul><li><strong>Big idea</strong>: الـ browser بيبعت <span class="en">request</span>، والـ server بيرجّع <span class="en">response</span>. كل حاجة تانية مبنية على اللفة دي.</li>
 <li><strong>Key vocabulary</strong>: Internet = the network. Web = a service on top of it. URL = the address of a resource.</li>
 <li><strong>Watch out</strong>: "Internet" is not "Web"، والـ HTML مش بيتـ "execute" زي لغة برمجة.</li>
 <li><strong>By the end of the week</strong>: تقدر تتتبع المسار كله من كتابة URL لحد ما الصفحة تظهر على الشاشة.</li></ul>`,
 example:"الكورس زي تعلّم بناء بيت: HTML هو الطوب والحيطان، CSS هو الدهان والديكور، JavaScript هو الكهربا اللي بتخلي الأبواب تفتح لوحدها، و Node.js هو غرفة المحركات في البدروم اللي بتخدم كل الشقق.",
 mistake:"افتكار إن الـ HTML لغة برمجة بتتنفذ. السلايد بيحذّر: HTML is not \"executed\" like a programming language. الـ HTML بيوصف هيكل الصفحة، والـ browser بيقرأه ويرسمه. اللي بيتنفذ فعلاً هو الـ JavaScript.",
 linkback:"ده أول جزء في الكورس، مفيش قبله حاجة. كل اللي جاي (HTML، CSS، JS، Node) مبني على لفة الـ request والـ response اللي هنشرحها هنا.",
 q:{text:"من خريطة الكورس، الـ Node.js بيتسطب امتى وبيتستخدم من امتى؟",opts:["بيتسطب في Lab 1 وبيتستخدم من Week 9","بيتسطب في Week 9 وبيتستخدم على طول","مش مطلوب أصلاً","بيتسطب في Week 4 مع الـ CSS"],correct:0,why:"Node.js (LTS version): installed in Lab 1, then used from Week 9 onward. والـ W9 في الخريطة هو Node.js & Express API."}},

{id:"p2",title:"الدرجات وقواعد الكورس",
 idea:"الـ Final Exam عليه 40 من 100، والـ Midterm 20، والـ Capstone 15. ومسموح تستخدم AI بس لازم تقدر تشرح وتعدّل كل سطر بتسلّمه، والامتحانات هتختبر ده.",
 body:`<table><tr><th>Component</th><th>Marks</th></tr>
 <tr><td>Weekly Attendance (Lectures + Labs)</td><td>10</td></tr>
 <tr><td>Weekly Sheets (Homework)</td><td>5</td></tr>
 <tr><td>Quizzes</td><td>10</td></tr>
 <tr><td>Midterm Exam</td><td>20</td></tr>
 <tr><td>Capstone Project</td><td>15</td></tr>
 <tr><td>Final Exam</td><td>40</td></tr></table>
 <h3>Course Policies</h3>
 <ul><li><strong>Attendance</strong>: الـ labs عملية وتراكمية، لو فوّت واحد اللي بعده هيبقى أصعب بشكل واضح.</li>
 <li><strong>Late submissions</strong>: مقبولة لحد 24 ساعة متأخر مع خصم، إلا لو اتعلن غير كده.</li>
 <li><strong>Academic integrity</strong>: الـ labs والـ sheets شغل فردي إلا لو مكتوب pair/group، والـ capstone جماعي بطبيعته.</li>
 <li><strong>AI coding assistants</strong>: مسموحة للتعلّم والـ debugging، بس <em>you must be able to explain and modify every line you submit — exams will test this directly</em>.</li>
 <li><strong>Ask questions early</strong>: في كورس متراكب زي ده، اللخبطة الصغيرة بتكبر بسرعة.</li></ul>`,
 example:"لو سلّمت كود عمله ChatGPT ومش فاهمه، الامتحان ممكن يقولك \"غيّر السطر ده عشان يعمل كذا\" وهتقف. نفس الكود، بس اللي فاهمه بياخد الدرجة.",
 mistake:"افتكار إن الـ Sheets عليها درجات كتير عشان بتتسلّم كل أسبوع. الـ Weekly Sheets عليها 5 بس، والـ Final لوحده 40. الـ Sheets قيمتها الحقيقية إنها تدريب على أسئلة الامتحان.",
 linkback:"الـ Sheet هو التالت في تقسيمة الأسبوع من الجزء اللي فات (Lecture + Lab + Sheet).",
 q:{text:"أنهي عنصر عليه أكبر درجة بعد الـ Final Exam؟",opts:["Capstone Project (15)","Midterm Exam (20)","Quizzes (10)","Weekly Attendance (10)"],correct:1,why:"Final 40، بعده Midterm 20، وبعده Capstone 15."}},

{id:"p3",title:"الـ Internet إيه، وطبقاته الأربعة",
 idea:"الـ Internet شبكة ضخمة من الشبكات بتتكلم بـ TCP/IP. هو بنية تحتية بتنقل داتا من جهاز لجهاز، مش service، ومحدش بيملكه. والسلايد بيقسمه 4 طبقات: Application و Transport و Internet و Network Access.",
 body:`<p>The Internet is a massive <strong>network of networks</strong> connected via a shared public backbone, communicating using the <strong>TCP/IP protocol suite</strong>.</p>
 <ul><li>هو <span class="en">networking infrastructure, not a service</span>: بس بينقل الداتا من جهاز لجهاز في أي حتة في العالم.</li>
 <li>مفيش شركة ولا حكومة واحدة بتملكه: هو نظام تعاوني من شبكات مستقلة متفقة تتكلم نفس الـ protocols.</li>
 <li>الـ Web واحد بس من services كتير شغالة <strong>فوق</strong> الـ Internet: الإيميل ونقل الملفات والـ messaging كلهم ماشيين على نفس الـ backbone.</li></ul>
 ${SVG_LAYERS("الخدمات اللي بتستخدمها","توصيل موثوق ومترتب","العناوين والتوجيه","الهاردوير والوصلة")}<figcaption>السلايد بيرسم 4 مستطيلات فوق بعض: Application فوق، و Network Access تحت.</figcaption></figure>
 <table><tr><th>Layer</th><th>Protocols</th><th>دورها</th></tr>
 <tr><td class="en">Application</td><td>HTTP, SMTP, FTP, DNS</td><td>the services you use</td></tr>
 <tr><td class="en">Transport</td><td>TCP, UDP</td><td>reliable delivery, ordering</td></tr>
 <tr><td class="en">Internet</td><td>IP</td><td>IP addressing &amp; routing between networks</td></tr>
 <tr><td class="en">Network Access</td><td>Ethernet, Wi-Fi</td><td>the physical/link hardware</td></tr></table>
 <h3>كل protocol في أنهي طبقة؟</h3>
 <div class="drill" data-drill="layer"></div>`,
 example:"الطبقات زي إرسال جواب بالبريد: انت بتكتب الجواب (Application)، مكتب البريد بيتأكد إنه يوصل كامل ومترتب (Transport)، الطوابع والعنوان بيحددوا الطريق (Internet)، والعربية والموتوسيكل اللي بيشيلوه فعلاً (Network Access). كل طبقة مش محتاجة تعرف تفاصيل اللي تحتها.",
 mistake:"افتكار إن الـ DNS في الـ Internet layer عشان بيتعامل مع IP addresses. السلايد حاطه في الـ Application Layer مع HTTP و SMTP و FTP: هو service بتستخدمها، حتى لو شغلتها إنها ترجّع IP.",
 linkback:"الـ \"loop\" بتاع الـ request والـ response في الجزء 1 بيحصل في الـ Application layer (HTTP)، وبيتنقل فعلاً عن طريق الطبقات اللي تحتها.",
 q:{text:"TCP و UDP في أنهي طبقة؟",opts:["Application","Transport","Internet","Network Access"],correct:1,why:"Transport Layer: TCP, UDP — reliable delivery, ordering. والـ IP هو اللي في الـ Internet layer."}},

{id:"p4",title:"الـ Protocols: قواعد الكلام",
 idea:"الـ communication protocol هو مجموعة قواعد لتبادل الداتا بين الأجهزة، زي آداب المكالمة: إزاي تسلّم، وتاخد دورك، وتقفل. ولأن كل الأجهزة متفقة عليها، تليفون ولابتوب وسيرفر من شركات مختلفة يقدروا يتكلموا.",
 body:`<p><strong>A communication protocol is a set of rules for how computers exchange data</strong> — analogous to the social rules of a phone call: how to greet, take turns speaking, and end the call.</p>
 <ul><li>الـ protocols بتحدد <strong>exact formats</strong>: الرسالة شكلها إيه، والـ fields بأنهي ترتيب، والأخطاء بتتبلّغ إزاي.</li>
 <li>عشان كل جهاز على الـ Internet متفق على نفس الـ protocols، تليفون ولابتوب وسيرفر متعملين من شركات مختلفة خالص يقدروا يكلموا بعض.</li>
 <li>هنقابل protocols كتير الترم ده: HTTP (Week 8)، TCP/IP (النهارده)، و application-level formats زي JSON (Week 8).</li></ul>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td>Why protocols?</td><td>So unrelated systems can interoperate</td></tr>
 <tr><td>Format rules</td><td>Exact structure for every message</td></tr>
 <tr><td>Error handling</td><td>What to do when something goes wrong</td></tr></table>`,
 example:"لو كل شركة موبايلات عملت شكل رقم تليفون خاص بيها (واحدة 8 أرقام وواحدة بحروف)، مكنتش هتعرف تكلم حد على شبكة تانية. الاتفاق على شكل واحد للرقم هو اللي بيخلي فودافون تكلم أورانج.",
 mistake:"افتكار إن الـ protocol برنامج أو جهاز. الـ protocol هو <strong>قواعد</strong> (rules): شكل الرسالة وترتيبها والتعامل مع الأخطاء. البرامج (زي الـ browser) هي اللي بتطبّق القواعد دي.",
 linkback:"الطبقات الأربعة في الجزء اللي فات كل واحدة فيها protocols. وده سؤال الـ Worksheet: الطبقات بتخلي browser من شركة يكلم server من شركة تانية لأن كل طبقة متفق على قواعدها.",
 q:{text:"ليه لازم كل الأجهزة على الـ Internet تتفق على نفس الـ protocols؟",opts:["عشان تبقى أسرع","So unrelated systems can interoperate: أجهزة من شركات مختلفة تفهم بعض","عشان الحكومة بتفرض كده","عشان توفّر كهربا"],correct:1,why:"Why protocols? So unrelated systems can interoperate. الهدف التفاهم مش السرعة."}},

{id:"p5",title:"الداتا بتسافر إزاي: Packets و Routing",
 idea:"الداتا بتتقسم لـ packets صغيرة، كل واحدة فيها حتة داتا + عنوان الوجهة. كل packet ممكن تمشي في طريق مختلف عبر الـ routers، وفي الآخر TCP بيجمّعهم بالترتيب الصح.",
 body:`<ul><li>Data sent over the Internet is broken into small chunks called <strong>packets</strong>، كل واحدة شايلة جزء من الداتا + addressing information.</li>
 <li>كل packet ممكن تاخد <strong>physical path مختلف</strong> عبر شبكة الـ routers.</li>
 <li>الـ <span class="en">Routers</span> بتبص على الـ destination IP address بتاع كل packet وتبعتها للـ <span class="en">next hop</span>، خطوة أقرب للوجهة.</li>
 <li>عند الوجهة، الـ packets بتتجمّع بالترتيب الصح، ودي واحدة من الشغلانات الأساسية بتاعة <strong>TCP</strong>.</li></ul>
 <p>السلايد بيرسم جهازك (<em>splits data into packets</em>) ومنه 3 مسارات ملونة عبر Router A و Router B و Router C للـ Server (<em>reassembles in order</em>). وتحته: <strong>Each packet</strong> = a piece of data + the destination address. Packets may take <strong>different paths</strong>; <strong>TCP</strong> reassembles them in order.</p>`,
 example:"زي إنك تبعت عفش شقة في 3 عربيات نقل: كل عربية تاخد طريق (الدائري، المحور، الكورنيش) حسب الزحمة، وكل كرتونة مكتوب عليها رقمها والعنوان. في الشقة الجديدة بتفتح الكراتين بالترتيب حسب أرقامها، مش حسب مين وصل الأول.",
 mistake:"افتكار إن الـ packets بتوصل بنفس الترتيب اللي اتبعتت بيه عشان ماشية على نفس الطريق. لأ: كل packet ممكن تاخد طريق مختلف وتوصل في وقت مختلف، و TCP هو اللي بيرتبها عند الوجهة.",
 linkback:"الـ Routers بتقرأ الـ IP address (الـ Internet layer)، والترتيب مسؤولية TCP (الـ Transport layer)، من الطبقات في الجزء 3.",
 q:{text:"مين اللي بيعيد ترتيب الـ packets عند الوجهة؟",opts:["الـ Router","TCP","DNS","الـ Browser"],correct:1,why:"packets are reassembled in the correct order — this is one of TCP's core jobs. الـ Router بيوجّه بس."}},

{id:"p6",title:"أشهر Internet Protocols",
 idea:"6 protocols لازم تحفظ اسمها الكامل ووظيفتها: HTTP/HTTPS للصفحات، DNS للأسماء، SMTP للإيميل، FTP للملفات، TCP للتوصيل المرتب، IP للعناوين والتوجيه.",
 body:`<table><tr><th>Protocol</th><th>Full Name</th><th>What It's For</th></tr>
 <tr><td class="en">HTTP/HTTPS</td><td>HyperText Transfer Protocol (Secure)</td><td>Fetching and sending web pages/data</td></tr>
 <tr><td class="en">DNS</td><td>Domain Name System</td><td>Translating names like example.com into IP addresses</td></tr>
 <tr><td class="en">SMTP</td><td>Simple Mail Transfer Protocol</td><td>Sending email</td></tr>
 <tr><td class="en">FTP</td><td>File Transfer Protocol</td><td>Transferring files between computers</td></tr>
 <tr><td class="en">TCP</td><td>Transmission Control Protocol</td><td>Reliable, ordered delivery of data</td></tr>
 <tr><td class="en">IP</td><td>Internet Protocol</td><td>Addressing and routing packets</td></tr></table>
 <h3>اختار الـ protocol</h3>
 <div class="drill" data-drill="proto"></div>`,
 example:"DNS زي دليل التليفونات: انت فاكر اسم \"مطعم أبو شقرة\" بس الموبايل محتاج الرقم. DNS بياخد example.com ويرجّعلك الرقم (الـ IP) عشان الجهاز يعرف يتصل.",
 mistake:"الخلط بين SMTP و FTP لأن الاتنين \"Transfer Protocol\". SMTP = <strong>Mail</strong> (Sending email)، FTP = <strong>File</strong> (Transferring files). وكمان HTTPS مش protocol منفصل في الجدول: هو HTTP + Secure.",
 linkback:"دي نفس الـ protocols اللي في طبقات الجزء 3: HTTP و DNS و SMTP و FTP في الـ Application، و TCP في الـ Transport، و IP في الـ Internet.",
 q:{text:"\"Translating names like example.com into IP addresses\" وظيفة:",opts:["HTTP","DNS","IP","SMTP"],correct:1,why:"DNS = Domain Name System. الـ IP بيعمل addressing and routing packets، بس مش بيترجم أسماء."}},

{id:"p7",title:"الـ Web مش هو الـ Internet",
 idea:"الـ Internet هو الشبكة (الطريق)، والـ Web هو service واحدة ماشية عليها (نوع من العربيات). الـ Internet شغال بـ TCP/IP من أواخر الستينات، والـ Web شغال بـ HTTP/HTTPS واتخترع 1989–1991.",
 body:`<ul><li>The Web is a way of accessing information over the medium of the Internet — <strong>it is a service, not the network itself</strong>.</li>
 <li>The Web is the collection of Web servers that make information available via <strong>HTTP</strong> (HyperText Transfer Protocol).</li>
 <li>الـ Internet شغال بـ TCP/IP ويرجع لـ <strong>late 1960s</strong>؛ الـ Web شغال بـ HTTP/HTTPS واتخترع <strong>1989–1991</strong>.</li>
 <li>ناس كتير بتستخدم الكلمتين مكان بعض في الكلام العادي، بس كمهندسين لازم تبقى دقيق.</li></ul>
 <p>السلايد بيرسم مستطيل كبير منقّط اسمه <strong>The Internet</strong> (TCP/IP)، وجواه: <strong>The Web</strong> (HTTP/HTTPS) كأكبر مربع، وجنبه Email (SMTP, IMAP) و File transfer (FTP) و Streaming (video &amp; calls).</p>
 <table><tr><th></th><th>The Internet</th><th>The Web</th></tr>
 <tr><td>إيه هو</td><td>Network infrastructure</td><td>A service on top of it</td></tr>
 <tr><td>Protocol</td><td>TCP/IP</td><td>HTTP/HTTPS</td></tr>
 <tr><td>ظهر امتى</td><td>Late 1960s</td><td>1989–1991</td></tr></table>
 <div class="box idea"><strong>Rule of thumb</strong>: the Internet is the <em>road network</em>; the Web is one kind of <em>traffic</em> on it.</div>`,
 example:"لما بتبعت رسالة واتساب أو تتفرج على ماتش بث مباشر، انت بتستخدم الـ Internet من غير الـ Web. لما بتفتح موقع الكلية في Chrome، ده الـ Web (اللي هو نفسه ماشي على الـ Internet).",
 mistake:"\"الـ Web والـ Internet نفس الحاجة\" أو \"الـ Web اتعمل الأول\". الاتنين غلط ودول أسئلة Worksheet: الـ Internet هو الـ infrastructure والـ Web service فوقه، والـ Internet أقدم بحوالي 20 سنة.",
 linkback:"في الجزء 3 قلنا الـ Internet \"not a service\" وإن الـ Web واحد من services كتير فوقه. هنا التفصيل: الـ Web = Web servers + HTTP.",
 q:{text:"أنهي واحدة service ماشية فوق الـ Internet ومش جزء من الـ Internet نفسه؟",opts:["TCP/IP","Ethernet cabling","The World Wide Web","IP addressing"],correct:2,why:"الـ Web is a service, not the network itself. TCP/IP و Ethernet و IP addressing كلهم أجزاء من الشبكة نفسها."}},

{id:"p8",title:"مصطلحات الـ Web الأساسية",
 idea:"Web client = أي حاجة بتطلب. Web browser = البرنامج اللي المستخدم بيفتحه. Web server = اللي بيستنى الطلبات ويخدمها. Web page = document (غالباً HTML). Hyperlink = رابط بينقلك لـ document تاني بكليك.",
 body:`<table><tr><th>Term</th><th>Definition (من السلايد)</th></tr>
 <tr><td class="en">Web client</td><td>Any machine or program that requests information over the Web.</td></tr>
 <tr><td class="en">Web browser</td><td>The software an end user runs to access the Web (Chrome, Firefox, Safari, Edge).</td></tr>
 <tr><td class="en">Web server</td><td>Software that listens for requests and serves Web pages and other resources.</td></tr>
 <tr><td class="en">Web page</td><td>A document — typically HTML — that may contain text, graphics, sounds, video, and hyperlinks to other pages.</td></tr>
 <tr><td class="en">Hyperlink</td><td>A reference embedded in a document that lets a user jump to another document with a click.</td></tr></table>
 <p>والسلايد بيلخص في 3 كروت: <strong>Client</strong> (Requests information)، <strong>Server</strong> (Serves information)، <strong>Hyperlink</strong> (Connects documents together).</p>`,
 example:"لما تطلب أكل من تطبيق: الموبايل بتاعك هو الـ client (بيطلب)، والتطبيق نفسه هو الـ browser (البرنامج اللي انت شايفه)، والمطعم هو الـ server (بيستنى الطلبات ويجهزها)، والمنيو هي الـ web page، وزرار \"شوف الحلويات\" هو الـ hyperlink.",
 mistake:"افتكار إن الـ client لازم يكون browser. التعريف: any machine or program that requests. تطبيق موبايل أو script بيطلب داتا هو client برضه. الـ browser هو النوع الأشهر بس.",
 linkback:"الـ Web servers هما اللي في تعريف الـ Web في الجزء اللي فات (the collection of Web servers ... via HTTP).",
 q:{text:"\"Software that listens for requests and serves Web pages\" ده تعريف:",opts:["Web client","Web browser","Web server","Hyperlink"],correct:2,why:"Web server: listens for requests and serves Web pages and other resources."}},

{id:"p9",title:"URI و URL و URN، وأجزاء الـ URL",
 idea:"URI هو المظلة: أي string بيعرّف resource. URL نوع من URI بيقول كمان إزاي تجيب الـ resource (https://...). URN بيعرّف بالاسم بس من غير مكان (urn:isbn:...). وفي الشغل اليومي انت بتتعامل مع URLs.",
 body:`<table><tr><th></th><th>Definition</th><th>Example</th></tr>
 <tr><td class="en">URI (Uniform Resource Identifier)</td><td>The umbrella term — any string that identifies a resource by location, name, or both.</td><td><code>https://example.org/articles/intro?lang=en#section1</code></td></tr>
 <tr><td class="en">URL (Uniform Resource Locator)</td><td>A URI that also says <strong>how to fetch</strong> the resource.</td><td><code>https://example.com/page.html</code></td></tr>
 <tr><td class="en">URN (Uniform Resource Name)</td><td>Identifies a resource by name only — <strong>no location</strong>.</td><td><code>urn:isbn:0451450523</code></td></tr></table>
 <div class="box idea">A URL is one kind of URI. (URN: No location — just a name.)</div>
 <h3>أجزاء الـ URL</h3>
 <p><code>https://www.example.com:443/courses/lab1.html?week=1#notes</code></p>
 <table><tr><th>Part</th><th>في المثال</th><th>Meaning</th></tr>
 <tr><td class="en">scheme</td><td><code>https</code></td><td>protocol</td></tr>
 <tr><td class="en">host</td><td><code>www.example.com</code></td><td>which server</td></tr>
 <tr><td class="en">port</td><td><code>443</code></td><td>door number</td></tr>
 <tr><td class="en">path</td><td><code>/courses/lab1.html</code></td><td>which resource</td></tr>
 <tr><td class="en">query</td><td><code>?week=1</code></td><td>extra parameters</td></tr>
 <tr><td class="en">fragment</td><td><code>#notes</code></td><td>spot in the page</td></tr></table>
 <p>والـ URN ليه 3 أجزاء: <code>urn:isbn:9780131103627</code> = <strong>scheme</strong> (URN prefix) + <strong>namespace</strong> (naming system: isbn) + <strong>identifier</strong> (unique name).</p>
 <p>في الشغل اليومي تقريباً دايماً بتتعامل مع URLs؛ كلمة "URI" بتظهر غالباً في الـ specifications وتصميم الـ REST API.</p>
 <h3>أنهي جزء من الـ URL؟</h3>
 <div class="drill" data-drill="url"></div>`,
 example:"الـ URL زي عنوان كامل: \"بالعربية (scheme)، عمارة 12 شارع التحرير (host)، مدخل 3 (port)، الدور الخامس شقة 10 (path)، اسأل على أحمد (query)، الأوضة اللي على اليمين (fragment)\". الـ URN زي الرقم القومي: بيحدد الشخص بالظبط بس مش بيقولك ساكن فين.",
 mistake:"افتكار إن URL و URI عكس بعض أو منفصلين. كل URL هو URI، بس مش كل URI هو URL (الـ URN مثلاً URI مش URL لأنه من غير location). وفي الـ Worksheet: https://example.com/page.html هو الـ URL، و urn:isbn:... لأ.",
 linkback:"الـ host في الـ URL هو اللي الـ DNS (من الجزء 6) بيترجمه لـ IP address.",
 q:{text:"في https://www.example.com:443/courses/lab1.html?week=1#notes، الـ 443 اسمه إيه؟",opts:["host","port","query","fragment"],correct:1,why:"port = door number. والـ host هو www.example.com، والـ query هو ?week=1."}},

{id:"p10",title:"أول كود Web: أبسط HTML document",
 idea:"كل صفحة ويب بتبدأ كـ plain text، من غير compile. الـ &lt;!DOCTYPE html&gt; بيقول للـ browser يستخدم قواعد HTML5. كل اللي الزائر بيشوفه جوه &lt;body&gt;، و &lt;head&gt; بيوصف الصفحة ومش بيترسم.",
 body:`<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello, Web!&lt;/h1&gt;
  &lt;p&gt;This page is served to you as plain text —
     your browser turns it into what you see.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <table><tr><th>Line</th><th>بيعمل إيه</th></tr>
 <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Tells the browser to use modern HTML5 rules.</td></tr>
 <tr><td><code>lang="en"</code></td><td>Declares the page's language for accessibility tools.</td></tr>
 <tr><td><code>&lt;head&gt;</code></td><td>Describes the page (metadata: charset, title) but is never rendered directly.</td></tr>
 <tr><td><code>&lt;body&gt;</code></td><td>Everything a visitor sees lives inside it.</td></tr></table>
 <p>كل صفحة ويب بتبدأ plain text زي ده: no compiling and no special software required to write it. وفي Lab 1 هتحفظ ملف زي ده، تفتحه بـ <span class="en">Live Server</span>، وتشوف الـ browser بيرسمه real time.</p>`,
 example:"الـ &lt;head&gt; زي بيانات الكتاب في صفحة الكتالوج (العنوان، اللغة، الطبعة)، والـ &lt;body&gt; هو صفحات الكتاب نفسها اللي بتقراها. محدش بيقرا بيانات الكتالوج وهو بيذاكر، بس من غيرها المكتبة مش هتعرف ترتب الكتاب.",
 mistake:"افتكار إن الـ &lt;title&gt; بيظهر في الصفحة نفسها لأنه بيتكتب في الـ HTML. الـ &lt;title&gt; جوه &lt;head&gt;، فهو مش بيترسم في الصفحة: بيظهر في تاب الـ browser بس. اللي بيظهر في الصفحة هو الـ &lt;h1&gt; اللي في &lt;body&gt;.",
 linkback:"الـ Web page في الجزء 8 اتعرفت إنها \"a document — typically HTML\". ده شكل الـ document ده من جوه.",
 q:{text:"أنهي element بيحتوي الـ metadata بتاعة الصفحة (زي الـ title والـ character encoding) مش المحتوى الظاهر؟",opts:["&lt;body&gt;","&lt;html&gt;","&lt;head&gt;","&lt;meta-data&gt;"],correct:2,why:"&lt;head&gt; describes the page but is never rendered directly. ومفيش element اسمه &lt;meta-data&gt;؛ اللي موجود &lt;meta&gt; وهو نفسه جوه &lt;head&gt;."}},

{id:"p11",title:"الـ Client-Server Model",
 idea:"الـ client بيطلب resource أو action، والـ server بيستنى الطلبات ويعالجها ويرجّع response. سيرفر واحد (Apache أو Nginx أو Node.js) يقدر يخدم آلاف الـ clients في نفس الوقت.",
 body:`<ul><li>A <strong>client</strong> requests a resource or action; a <strong>server</strong> listens for requests, processes them, and returns a response.</li>
 <li>الـ browser هو أشهر client، بس <strong>mobile apps</strong> وبرامج تانية ممكن يبقوا clients برضه.</li>
 <li>سيرفر واحد شغال عليه software زي <span class="en">Apache</span> أو <span class="en">Nginx</span> أو <span class="en">Node.js</span> application يقدر يتعامل مع requests من آلاف الـ clients بالتوازي.</li>
 <li>الـ <strong>request-response</strong> pattern ده بيتكرر في كل مستوى في الـ Web، من تحميل صورة واحدة لحد تنفيذ طلب شراء معقد.</li></ul>
 <p>السلايد بيرسم Client (your browser) على الشمال و Server (Nginx · Node.js) على اليمين: سهم <strong>1 · Request</strong> (<code>GET /index.html</code>) رايح، وسهم <strong>2 · Response</strong> (<code>200 OK + HTML</code>) راجع. وتحته: <em>One server answers thousands of clients at once</em> و <em>Browsers are the most common client; apps and scripts can be clients too</em>.</p>`,
 example:"زي الكاشير في سوبر ماركت: الزبون (client) بيطلب، والكاشير (server) بيستنى الطلبات ويحاسب ويرجّعلك الفاتورة (response). الفرق إن السيرفر \"كاشير\" بيخدم آلاف الزباين في نفس اللحظة.",
 mistake:"افتكار إن السيرفر هو اللي بيبدأ الكلام ويبعت الصفحات للـ browser. في الـ model ده الـ server <strong>listens</strong>: مش بيعمل حاجة لحد ما client يبعتله request. (وده سؤال Worksheet: الـ browser دوره Client مش Server ولا Router.)",
 linkback:"ده الـ Big idea بتاع الأسبوع من الجزء 1: A browser sends a request; a server sends back a response.",
 q:{text:"في الـ client-server model، الـ web browser دوره عادةً:",opts:["Server","Client","Router","Protocol"],correct:1,why:"The browser is the most common client application. الـ Router بيوجّه packets، والـ Protocol قواعد مش دور."}},

{id:"p12",title:"Anatomy of a Web Request: من الـ URL للصفحة",
 idea:"5 خطوات: تكتب URL ← الـ browser يسأل DNS عن الـ IP ← يفتح connection ويبعت HTTP request ← السيرفر يعالج ويرجّع HTTP response ← الـ browser يرسم الصفحة.",
 body:`<ol><li>You type a URL or click a link in your browser.</li>
 <li>The browser asks <strong>DNS</strong> to translate the domain name (e.g., example.com) into an <strong>IP address</strong>.</li>
 <li>The browser opens a connection to the server at that IP address and sends an <strong>HTTP request</strong>.</li>
 <li>The server processes the request — reading a file, querying a database, running code — and sends back an <strong>HTTP response</strong>.</li>
 <li>The browser receives the response and <strong>renders</strong> the page for you to see.</li></ol>
 <figure class="fig">${SVG_REQUEST}<figcaption>نفس رسمة السلايد: Browser و DNS و Web server كخطوط رأسية، والأسهم المرقمة من ① لـ ⑤.</figcaption></figure>
 <h3>رتّب الخطوات</h3>
 <div class="drill" data-drill="steps"></div>`,
 example:"زي ما تروح لدكتور أول مرة: بتعرف اسم العيادة (URL)، بتسأل على العنوان من جوجل ماب (DNS)، بتروح وتحجز وتقول عايز كشف (HTTP request)، الدكتور يكشف ويكتب الروشتة (processing + response)، وانت تقرا الروشتة وتفهمها (rendering).",
 mistake:"افتكار إن الـ browser بيكلم السيرفر بالاسم example.com مباشرة. الأول لازم DNS يترجم الاسم لـ IP (زي 93.184.216.34)، وبعدين الـ connection بيتفتح على الـ IP ده. والـ DNS مش بيشفّر ولا بيضغط ولا بيخزن cookies (دي اختيارات غلط في الـ Worksheet).",
 linkback:"بتجمع كل اللي فات: الـ URL (جزء 9) ← DNS (جزء 6) ← HTTP بين client و server (جزء 11).",
 q:{text:"في دورة الـ request/response، الـ DNS مسؤول عن إيه؟",opts:["Encrypting the HTTP request","Translating a domain name like example.com into an IP address","Compressing the response body","Storing browser cookies"],correct:1,why:"The browser asks DNS to translate the domain name into an IP address. التشفير شغل HTTPS، مش DNS."}},

{id:"p13",title:"شكل الـ Request والـ Response فعلاً",
 idea:"الـ request فيه method (GET) و path و headers و body اختياري. الـ response بيبدأ بـ status code، و 200 معناها \"OK، اتفضل المحتوى\". وفي Lab 1 هتشوف ده بعينك في الـ DevTools Network tab.",
 body:`<pre><code>GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html

--- server responds ---

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256

&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;body&gt;Hello, Web!&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <table><tr><th></th><th>فيه إيه</th></tr>
 <tr><td>Request</td><td>A method (<code>GET</code>), a path (<code>/index.html</code>), headers (<code>Host</code>, <code>User-Agent</code>, <code>Accept</code>), and optionally a body.</td></tr>
 <tr><td>Response</td><td>Starts with a status code — <code>200</code> means 'OK, here is your content.' Then headers (<code>Content-Type</code>, <code>Content-Length</code>) and the HTML.</td></tr></table>
 <p>هنذاكر عائلات الـ HTTP status codes كاملة والـ Fetch API في Week 8. وفي Lab 1 هتفتح الـ <strong>DevTools Network tab</strong> وتشوف التبادل ده بالظبط لصفحة حقيقية.</p>`,
 example:"الـ request زي ورقة طلب في مصلحة حكومية: نوع الطلب (GET = استعلام)، الشباك (path)، وبياناتك (headers). والـ response زي الرد: أول حاجة الختم (200 = مقبول)، وبعدين المستند نفسه.",
 mistake:"افتكار إن 200 معناها خطأ أو \"مش موجود\". 200 = The request succeeded and the content is being returned. (Not found و internal error و not authorized دول codes تانية هتاخدها في Week 8.)",
 linkback:"ده تفصيل الخطوتين ③ و ④ في الجزء اللي فات: HTTP GET /index.html ← 200 OK + HTML.",
 q:{text:"HTTP response بـ status code 200 معناه:",opts:["The page was not found","The server encountered an internal error","The request succeeded and the content is being returned","The client is not authorized"],correct:2,why:"200 means 'OK, here is your content.'"}},

{id:"p14",title:"Website ولا Web Application",
 idea:"الـ Website محتواه ثابت أو ديناميكي خفيف وأغلبه front-end (blogs، أخبار). الـ Web Application تفاعلي وdata-driven فيه login وتخزين وتحديثات real-time، ومحتاج front-end + back-end + database (Gmail، بنوك).",
 body:`<table><tr><th>Website</th><th>Web Application</th></tr>
 <tr><td>Primarily static or lightly dynamic content</td><td>Interactive, dynamic, data-driven</td></tr>
 <tr><td>Minimal user interaction beyond reading/navigating</td><td>Authentication, storage, real-time updates</td></tr>
 <tr><td>Examples: blogs, news portals, company pages</td><td>Examples: Gmail, online banking, e-commerce</td></tr>
 <tr><td>Mostly front-end technologies</td><td>Requires front-end + back-end + database</td></tr></table>
 <h3>Website ولا Web App؟</h3>
 <div class="drill" data-drill="site"></div>`,
 example:"صفحة مطعم فيها المنيو والعنوان ومواعيد الفتح = website. تطبيق طلبات زي طلبات أو Talabat فيه حسابك وسلة وتتبع الأوردر live = web application.",
 mistake:"افتكار إن أي موقع كبير أو شكله حلو يبقى web application. المقياس هو التفاعل والداتا: لو فيه login وتخزين بيانات المستخدم ومحتاج back-end + database يبقى web app. موقع أخبار ضخم لسه website.",
 linkback:"الـ web app بيعمل لفة الـ request/response (جزء 11) كتير جداً: كل ضغطة زرار ممكن تبقى request للسيرفر.",
 q:{text:"أنهي واحد web application مش website؟",opts:["مدونة شخصية","صفحة تعريف بشركة","Online banking","بوابة أخبار"],correct:2,why:"Online banking فيه authentication وتخزين وتحديثات: Web Application. الباقي أمثلة website من السلايد."}},

{id:"p15",title:"Front-End و Back-End والـ Stack والوظائف",
 idea:"الـ Front-end شغال في الـ browser بـ HTML و CSS و JS. الـ Back-end شغال على السيرفر وبيتعامل مع الداتا والـ logic والـ security. والـ stack في الكورس ده: HTML/CSS/JS + Node.js/Express + MongoDB.",
 body:`<table><tr><th>Front-End</th><th>Back-End</th></tr>
 <tr><td>Runs in the user's browser</td><td>Runs on the server</td></tr>
 <tr><td>Built with HTML, CSS, JavaScript</td><td>Handles data, logic, authentication, security</td></tr>
 <tr><td>Responsible for layout, styling, interactivity</td><td>Built with languages like JavaScript (Node.js), Python, Java, PHP</td></tr>
 <tr><td>Frameworks: React, Angular, Vue (beyond this course)</td><td>This course uses Node.js + Express</td></tr></table>
 <h3>The Modern Web Technology Stack</h3>
 <p>الـ <strong>stack</strong> هو مجموعة التكنولوجيات اللي بتستخدم مع بعض لبناء application، من اللي المستخدم بيشوفه لحد مكان تخزين الداتا.</p>
 <table><tr><th>Layer</th><th>في الكورس</th><th>دورها</th></tr>
 <tr><td>Front-End</td><td>HTML, CSS, JavaScript</td><td>HTML for structure، CSS for style، JavaScript for behavior: الـ 3 شغالين في الـ browser.</td></tr>
 <tr><td>Back-End</td><td>Node.js + Express</td><td>Server-side runtime + framework بيحدد الـ requests بتتعالج إزاي.</td></tr>
 <tr><td>Database</td><td>MongoDB</td><td>Persists information between requests.</td></tr></table>
 <p>الـ stack ده بالظبط (أحياناً اسمه JavaScript-based full stack) من أكتر الـ stacks استخداماً في الصناعة.</p>
 <h3>Career Paths</h3>
 <table><tr><th>Role</th><th>بيركز على</th></tr>
 <tr><td class="en">Front-end developer</td><td>What users see and interact with — layout, styling, interactivity, accessibility (UI, UX).</td></tr>
 <tr><td class="en">Back-end developer</td><td>Servers, databases, business logic, and APIs.</td></tr>
 <tr><td class="en">Full-stack developer</td><td>Comfortable across the entire stack — front-end, back-end, and often databases and deployment.</td></tr></table>
 <p>ولأن نفس لغة JavaScript بتتستخدم في الـ front-end والـ back-end (Node.js)، الكورس بيديك head start حقيقي ناحية full-stack.</p>
 <h3>Front-end ولا Back-end؟</h3>
 <div class="drill" data-drill="fb"></div>`,
 example:"في مطعم: الصالة والمنيو والديكور والجرسون = front-end (اللي الزبون شايفه). المطبخ والمخزن والحسابات = back-end (الشغل الحقيقي ورا الكواليس). والمخزن نفسه هو الـ database.",
 mistake:"افتكار إن JavaScript front-end بس. في الكورس ده JavaScript شغالة في الاتنين: في الـ browser (front-end) وفي Node.js (back-end). وكمان React و Angular و Vue مش جزء من الكورس (beyond this course).",
 linkback:"الـ web application من الجزء اللي فات \"Requires front-end + back-end + database\": ده بالظبط الـ stack اللي هنا.",
 q:{text:"في الـ stack بتاع الكورس، إيه اللي بيحفظ الداتا بين الـ requests؟",opts:["HTML","Express","MongoDB","CSS"],correct:2,why:"Data layer: a database (we introduce MongoDB) that persists information between requests. Express هو الـ framework بتاع الـ back-end."}},

{id:"p16",title:"الـ Worksheet: أسئلة الـ Short-Answer",
 idea:"الجزء B من Worksheet الأسبوع الأول فيه 5 أسئلة مقالية. الإجابات النموذجية تحت مبنية على المحاضرة، واللي من Lab 1 أو زيادة متعلّم عليه.",
 body:`<p>دي إجابات مقترحة منّا (مش من السلايدات)، مبنية على المحاضرة. اكتبها بأسلوبك.</p>
 <h3>1. Website vs web application (ومثال لكل واحد مش من المحاضرة)</h3>
 <p>الـ website محتواه أغلبه ثابت والمستخدم بيقرا ويتنقل بس، والـ web application تفاعلي وفيه login وبيخزّن بيانات المستخدم ومحتاج back-end + database. مثال website: موقع وزارة التعليم العالي أو صفحة مطعم. مثال web app: منصة الكلية (LMS) أو Instapay على الويب.</p>
 <h3>2. من كتابة الـ URL لحد ظهور الصفحة</h3>
 <ol><li>تكتب الـ URL.</li><li>الـ browser يسأل DNS يترجم الـ domain لـ IP address.</li><li>يفتح connection للـ IP ده ويبعت HTTP request (مثلاً GET /index.html).</li><li>السيرفر يعالج الطلب (يقرا ملف، يسأل database، يشغّل كود) ويرجّع HTTP response (200 OK + HTML).</li><li>الـ browser يستقبل الـ response ويرسم الصفحة.</li></ol>
 <h3>3. ليه لازم protocols مشتركة؟</h3>
 <p>عشان unrelated systems can interoperate: لو كل شركة عملت format خاص بيها، الأجهزة مش هتفهم بعض. الـ protocols بتحدد شكل الرسالة بالظبط وترتيب الـ fields والتعامل مع الأخطاء، فتليفون ولابتوب وسيرفر من شركات مختلفة يقدروا يتكلموا.</p>
 <h3>4. file:// مقابل Live Server (http://) <em>(من Lab 1)</em></h3>
 <p>مع <code>file://</code> الـ browser بيقرا الملف من الهارد مباشرة: مفيش server ولا HTTP request. مع Live Server الصفحة بتتخدم من server محلي على <code>http://127.0.0.1:5500</code> (أو localhost) فبيحصل HTTP request و response حقيقيين. اللي تقدر تلاحظه: شريط العنوان (file:/// مقابل http://)، والـ DevTools Network tab بيبين الـ request و status <code>200</code> مع Live Server، وكمان Live Server بيعمل reload تلقائي لما تحفظ.</p>
 <h3>5. ليه الطبقات بتخلي browser من شركة يكلم server من شركة تانية؟</h3>
 <p>كل طبقة ليها شغلانة واحدة وprotocols متفق عليها: الـ browser والـ server بيتفقوا على HTTP في الـ Application layer بس، ومش محتاجين يعرفوا الداتا بتتنقل إزاي تحت. TCP بيضمن التوصيل والترتيب، و IP بيوجّه، و Ethernet/Wi-Fi بيشيلوا البتات. أي شركة تطبّق قواعد طبقتها صح تقدر تتعامل مع أي حد تاني، وتقدر تغيّر طبقة (Wi-Fi بدل كابل) من غير ما الباقي يتأثر.</p>`,
 example:"في الامتحان، السؤال المقالي اللي بيقول \"step by step\" عايز الخطوات مرقمة وبالمصطلحات بالظبط (DNS، IP address، HTTP request، response، render)، مش فقرة عامة.",
 mistake:"في سؤال 1 تدّي أمثلة من المحاضرة (Gmail، banking، blogs). السؤال بيقول صراحةً: not used in lecture. نفس الفكرة بأمثلة جديدة.",
 linkback:"كل إجابة هنا مبنية على جزء: 1 ← جزء 14، 2 ← جزء 12، 3 ← جزء 4، 5 ← جزء 3.",
 q:{text:"سؤال: \"اشرح step by step اللي بيحصل من كتابة URL لحد ظهور الصفحة\". أنهي ترتيب صح؟",opts:["HTTP request ← DNS ← render ← response","DNS ← HTTP request ← server processes ← response ← render","render ← DNS ← response ← HTTP request","response ← HTTP request ← DNS ← render"],correct:1,why:"Anatomy of a Web Request: DNS الأول يجيب الـ IP، بعدين الـ request، المعالجة، الـ response، والـ render آخر حاجة."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What this course is about, and how it runs",
 idea:"CSC3101 takes you from zero to building a full-stack web app: HTML for structure, CSS for style, JavaScript for interactivity, Node.js for the server. Each week has a Lecture, a Lab and a Sheet on the same topic.",
 body:`<p>The course is co-taught by <strong>Dr. Asmaa Hekal</strong> and <strong>Dr. Sherif Aboul</strong>. It is <span class="en">hands-on, project-driven</span>: every concept from lecture is practised immediately in that week's lab.</p>
 <table><tr><th></th><th>What you do</th></tr>
 <tr><td class="en">Lecture</td><td>Concepts, theory, live demos</td></tr>
 <tr><td class="en">Lab</td><td>Hands-on coding, same topic</td></tr>
 <tr><td class="en">Sheet</td><td>Practice + graded homework</td></tr></table>
 <p>You learn to structure content with <strong>HTML</strong>, style it with <strong>CSS</strong>, add interactivity with <strong>JavaScript</strong>, and build a real back-end server with <strong>Node.js</strong>. Along the way you learn how the Internet and the Web actually work under the hood, "not just how to copy code". The course ends with a <span class="en">capstone project</span>: an original full-stack application built in a small team.</p>
 <h3>The weekly roadmap (from the slide)</h3>
 <table><tr><th>Week</th><th>Topic</th></tr>
 <tr><td>W1</td><td>Web foundations</td></tr><tr><td>W2–3</td><td>HTML: structure, forms</td></tr>
 <tr><td>W4–5</td><td>CSS: style &amp; layout</td></tr><tr><td>W6–7</td><td>JavaScript &amp; DOM</td></tr>
 <tr><td>W8</td><td>HTTP, AJAX, JSON</td></tr><tr><td>W9</td><td>Node.js &amp; Express API</td></tr>
 <tr><td>W10</td><td>Database &amp; security</td></tr><tr><td colspan="2">then: Capstone project</td></tr></table>
 <h3>Required tools</h3>
 <table><tr><th>Tool</th><th>Why</th></tr>
 <tr><td class="en">VS Code</td><td>Code editor; free, cross-platform, standard for the whole course.</td></tr>
 <tr><td class="en">Chrome / Firefox + DevTools</td><td>A modern browser with developer tools.</td></tr>
 <tr><td class="en">Node.js (LTS)</td><td>JavaScript runtime; installed in Lab 1, used from Week 9 onward.</td></tr>
 <tr><td class="en">Git</td><td>Version control (optional but recommended) for labs and the capstone.</td></tr></table>
 <p>All software is free and works on Windows, macOS and Linux.</p>
 <h3>Week 1 at a glance</h3>
 <ul><li><strong>Big idea</strong>: a browser sends a <span class="en">request</span>; a server sends back a <span class="en">response</span>. Everything else builds on this loop.</li>
 <li><strong>Key vocabulary</strong>: Internet = the network. Web = a service on top of it. URL = the address of a resource.</li>
 <li><strong>Watch out</strong>: "Internet" is not "Web", and HTML is not "executed" like a programming language.</li>
 <li><strong>By the end of the week</strong>: trace the full path from typing a URL to seeing the page on your screen.</li></ul>`,
 example:"The course is like learning to build a house: HTML is the bricks and walls, CSS the paint and décor, JavaScript the wiring that makes doors open by themselves, and Node.js the plant room in the basement serving every flat.",
 mistake:"Thinking HTML is a programming language that runs. The slide warns: HTML is not \"executed\" like a programming language. HTML describes the page's structure and the browser reads and draws it. What actually executes is JavaScript.",
 linkback:"This is the first part of the course; nothing comes before it. Everything ahead (HTML, CSS, JS, Node) builds on the request-response loop explained here.",
 q:{text:"From the course roadmap, when is Node.js installed and when is it used?",opts:["Installed in Lab 1, used from Week 9","Installed in Week 9 and used immediately","It isn't required","Installed in Week 4 alongside CSS"],correct:0,why:"Node.js (LTS version): installed in Lab 1, then used from Week 9 onward. W9 on the roadmap is Node.js & Express API."}},

{id:"p2",title:"Grading and course rules",
 idea:"The Final Exam carries 40 of 100, the Midterm 20 and the Capstone 15. AI assistants are allowed, but you must be able to explain and modify every line you submit, and exams test this.",
 body:`<table><tr><th>Component</th><th>Marks</th></tr>
 <tr><td>Weekly Attendance (Lectures + Labs)</td><td>10</td></tr>
 <tr><td>Weekly Sheets (Homework)</td><td>5</td></tr>
 <tr><td>Quizzes</td><td>10</td></tr>
 <tr><td>Midterm Exam</td><td>20</td></tr>
 <tr><td>Capstone Project</td><td>15</td></tr>
 <tr><td>Final Exam</td><td>40</td></tr></table>
 <h3>Course Policies</h3>
 <ul><li><strong>Attendance</strong>: labs are hands-on and cumulative; missing one makes the next noticeably harder to follow.</li>
 <li><strong>Late submissions</strong>: accepted up to 24 hours late with a grade penalty, unless otherwise announced.</li>
 <li><strong>Academic integrity</strong>: labs and sheets are individual unless marked pair/group; the capstone is team-based by design.</li>
 <li><strong>AI coding assistants</strong>: allowed for learning and debugging, but <em>you must be able to explain and modify every line you submit — exams will test this directly</em>.</li>
 <li><strong>Ask questions early</strong>: in a stacked course like this, small confusions compound fast.</li></ul>`,
 example:"Hand in code ChatGPT wrote without understanding it, and the exam may say \"change this line so it does X\" and you'll be stuck. Same code, but the one who understands it gets the marks.",
 mistake:"Thinking the Sheets carry lots of marks because they're weekly. Weekly Sheets are worth only 5, while the Final alone is 40. The Sheets' real value is practice for exam questions.",
 linkback:"The Sheet is the third piece of each week from the previous part (Lecture + Lab + Sheet).",
 q:{text:"Which component carries the most marks after the Final Exam?",opts:["Capstone Project (15)","Midterm Exam (20)","Quizzes (10)","Weekly Attendance (10)"],correct:1,why:"Final 40, then Midterm 20, then Capstone 15."}},

{id:"p3",title:"What the Internet is, and its four layers",
 idea:"The Internet is a huge network of networks speaking TCP/IP. It is infrastructure that moves data between machines, not a service, and nobody owns it. The slide splits it into four layers: Application, Transport, Internet and Network Access.",
 body:`<p>The Internet is a massive <strong>network of networks</strong> connected via a shared public backbone, communicating using the <strong>TCP/IP protocol suite</strong>.</p>
 <ul><li>It is <span class="en">networking infrastructure, not a service</span>: it just moves data from one machine to another, anywhere in the world.</li>
 <li>No single company or government owns it; it is a cooperative system of independently operated networks that agree to speak the same protocols.</li>
 <li>The Web is only one of many services running <strong>on top of</strong> the Internet: email, file transfer and messaging ride the same backbone.</li></ul>
 ${SVG_LAYERS("the services you use","reliable delivery, ordering","addressing & routing","physical/link hardware")}<figcaption>The slide draws four stacked boxes: Application on top, Network Access at the bottom.</figcaption></figure>
 <table><tr><th>Layer</th><th>Protocols</th><th>Role</th></tr>
 <tr><td class="en">Application</td><td>HTTP, SMTP, FTP, DNS</td><td>the services you use</td></tr>
 <tr><td class="en">Transport</td><td>TCP, UDP</td><td>reliable delivery, ordering</td></tr>
 <tr><td class="en">Internet</td><td>IP</td><td>IP addressing &amp; routing between networks</td></tr>
 <tr><td class="en">Network Access</td><td>Ethernet, Wi-Fi</td><td>the physical/link hardware</td></tr></table>
 <h3>Which layer is each protocol in?</h3>
 <div class="drill" data-drill="layer"></div>`,
 example:"The layers are like posting a letter: you write the letter (Application), the post office makes sure it arrives complete and in order (Transport), the stamp and address decide the route (Internet), and the van and motorbike physically carry it (Network Access). No layer needs the details of the one below.",
 mistake:"Thinking DNS belongs to the Internet layer because it deals with IP addresses. The slide puts it in the Application Layer with HTTP, SMTP and FTP: it is a service you use, even though its job is to return an IP.",
 linkback:"Part 1's request-response loop happens in the Application layer (HTTP) and is actually carried by the layers beneath it.",
 q:{text:"Which layer are TCP and UDP in?",opts:["Application","Transport","Internet","Network Access"],correct:1,why:"Transport Layer: TCP, UDP — reliable delivery, ordering. IP is the one in the Internet layer."}},

{id:"p4",title:"Protocols: the rules of the road",
 idea:"A communication protocol is a set of rules for how computers exchange data, like the etiquette of a phone call: greet, take turns, hang up. Because every device agrees on them, a phone, a laptop and a server from different companies can talk.",
 body:`<p><strong>A communication protocol is a set of rules for how computers exchange data</strong> — analogous to the social rules of a phone call: how to greet, take turns speaking, and end the call.</p>
 <ul><li>Protocols specify <strong>exact formats</strong>: what a message looks like, the order of its fields, and how errors are signalled.</li>
 <li>Because every device on the Internet agrees on the same protocols, a phone, a laptop and a server built by completely different companies can still talk to each other.</li>
 <li>We'll meet many protocols this term: HTTP (Week 8), TCP/IP (today), and application-level formats like JSON (Week 8).</li></ul>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td>Why protocols?</td><td>So unrelated systems can interoperate</td></tr>
 <tr><td>Format rules</td><td>Exact structure for every message</td></tr>
 <tr><td>Error handling</td><td>What to do when something goes wrong</td></tr></table>`,
 example:"If every mobile network invented its own phone-number format (one with 8 digits, another with letters), you couldn't call anyone on another network. Agreeing on one format is what lets one carrier call another.",
 mistake:"Thinking a protocol is a program or a device. A protocol is <strong>rules</strong>: the message format, its order and error handling. Programs (like the browser) are what implement those rules.",
 linkback:"Each of the four layers in the previous part has its protocols. This is a worksheet question: layering lets one company's browser talk to another's server because each layer's rules are agreed.",
 q:{text:"Why must every device on the Internet agree on the same protocols?",opts:["To be faster","So unrelated systems can interoperate: devices from different companies understand each other","Because governments require it","To save power"],correct:1,why:"Why protocols? So unrelated systems can interoperate. The goal is mutual understanding, not speed."}},

{id:"p5",title:"How data travels: packets and routing",
 idea:"Data is split into small packets, each with a piece of data plus the destination address. Each packet may take a different path through the routers, and TCP reassembles them in the right order at the end.",
 body:`<ul><li>Data sent over the Internet is broken into small chunks called <strong>packets</strong>, each carrying a piece of the data plus addressing information.</li>
 <li>Each packet can travel a <strong>different physical path</strong> across the network of routers.</li>
 <li><span class="en">Routers</span> examine each packet's destination IP address and forward it to the <span class="en">next hop</span>, one step closer to its destination.</li>
 <li>At the destination, packets are reassembled in the correct order — one of <strong>TCP</strong>'s core jobs.</li></ul>
 <p>The slide draws your device (<em>splits data into packets</em>) with three coloured paths through Router A, Router B and Router C to the Server (<em>reassembles in order</em>). Below it: <strong>Each packet</strong> = a piece of data + the destination address. Packets may take <strong>different paths</strong>; <strong>TCP</strong> reassembles them in order.</p>`,
 example:"Like moving flat in three removal vans: each van takes a different route (ring road, bridge, corniche) depending on traffic, and every box is numbered and addressed. At the new flat you unpack in number order, not in order of arrival.",
 mistake:"Thinking packets arrive in the order sent because they follow the same route. No: each packet can take a different path and arrive at a different time, and TCP puts them in order at the destination.",
 linkback:"Routers read the IP address (the Internet layer), and ordering is TCP's job (the Transport layer), from the layers in part 3.",
 q:{text:"What reorders the packets at the destination?",opts:["The router","TCP","DNS","The browser"],correct:1,why:"Packets are reassembled in the correct order — this is one of TCP's core jobs. Routers only forward."}},

{id:"p6",title:"Common Internet protocols",
 idea:"Six protocols to know by full name and job: HTTP/HTTPS for pages, DNS for names, SMTP for email, FTP for files, TCP for ordered delivery, IP for addressing and routing.",
 body:`<table><tr><th>Protocol</th><th>Full Name</th><th>What It's For</th></tr>
 <tr><td class="en">HTTP/HTTPS</td><td>HyperText Transfer Protocol (Secure)</td><td>Fetching and sending web pages/data</td></tr>
 <tr><td class="en">DNS</td><td>Domain Name System</td><td>Translating names like example.com into IP addresses</td></tr>
 <tr><td class="en">SMTP</td><td>Simple Mail Transfer Protocol</td><td>Sending email</td></tr>
 <tr><td class="en">FTP</td><td>File Transfer Protocol</td><td>Transferring files between computers</td></tr>
 <tr><td class="en">TCP</td><td>Transmission Control Protocol</td><td>Reliable, ordered delivery of data</td></tr>
 <tr><td class="en">IP</td><td>Internet Protocol</td><td>Addressing and routing packets</td></tr></table>
 <h3>Pick the protocol</h3>
 <div class="drill" data-drill="proto"></div>`,
 example:"DNS is like a phone book: you remember the restaurant's name, but the phone needs the number. DNS takes example.com and gives back the number (the IP) so the device can connect.",
 mistake:"Confusing SMTP and FTP because both are a \"Transfer Protocol\". SMTP = <strong>Mail</strong> (sending email), FTP = <strong>File</strong> (transferring files). Also, HTTPS isn't a separate protocol in the table: it's HTTP + Secure.",
 linkback:"These are the protocols in part 3's layers: HTTP, DNS, SMTP and FTP in Application, TCP in Transport, IP in Internet.",
 q:{text:"\"Translating names like example.com into IP addresses\" is the job of:",opts:["HTTP","DNS","IP","SMTP"],correct:1,why:"DNS = Domain Name System. IP does addressing and routing packets, but doesn't translate names."}},

{id:"p7",title:"The Web is not the Internet",
 idea:"The Internet is the network (the roads); the Web is one service running on it (one kind of traffic). The Internet runs on TCP/IP and dates from the late 1960s; the Web runs on HTTP/HTTPS and was invented in 1989–1991.",
 body:`<ul><li>The Web is a way of accessing information over the medium of the Internet — <strong>it is a service, not the network itself</strong>.</li>
 <li>The Web is the collection of Web servers that make information available via <strong>HTTP</strong> (HyperText Transfer Protocol).</li>
 <li>The Internet runs on TCP/IP and dates back to the <strong>late 1960s</strong>; the Web runs on HTTP/HTTPS and was invented in <strong>1989–1991</strong>.</li>
 <li>Many people use the two words interchangeably in casual speech, but as future engineers you should always be precise.</li></ul>
 <p>The slide draws a large dashed box labelled <strong>The Internet</strong> (TCP/IP), containing <strong>The Web</strong> (HTTP/HTTPS) as the largest block, alongside Email (SMTP, IMAP), File transfer (FTP) and Streaming (video &amp; calls).</p>
 <table><tr><th></th><th>The Internet</th><th>The Web</th></tr>
 <tr><td>What it is</td><td>Network infrastructure</td><td>A service on top of it</td></tr>
 <tr><td>Protocol</td><td>TCP/IP</td><td>HTTP/HTTPS</td></tr>
 <tr><td>When</td><td>Late 1960s</td><td>1989–1991</td></tr></table>
 <div class="box idea"><strong>Rule of thumb</strong>: the Internet is the <em>road network</em>; the Web is one kind of <em>traffic</em> on it.</div>`,
 example:"Sending a WhatsApp message or watching a live match stream uses the Internet without the Web. Opening your faculty's website in Chrome is the Web (which itself runs on the Internet).",
 mistake:"\"The Web and the Internet are the same thing\" or \"the Web came first\". Both are wrong and both are worksheet questions: the Internet is the infrastructure and the Web a service on top, and the Internet is about twenty years older.",
 linkback:"Part 3 said the Internet is \"not a service\" and the Web is one of many services on it. Here's the detail: the Web = Web servers + HTTP.",
 q:{text:"Which of these is a service running on top of the Internet, not part of the Internet itself?",opts:["TCP/IP","Ethernet cabling","The World Wide Web","IP addressing"],correct:2,why:"The Web is a service, not the network itself. TCP/IP, Ethernet and IP addressing are all parts of the network."}},

{id:"p8",title:"Key Web vocabulary",
 idea:"Web client = anything that requests. Web browser = the program the user runs. Web server = what listens for requests and serves them. Web page = a document (usually HTML). Hyperlink = a link that takes you to another document with a click.",
 body:`<table><tr><th>Term</th><th>Definition (from the slide)</th></tr>
 <tr><td class="en">Web client</td><td>Any machine or program that requests information over the Web.</td></tr>
 <tr><td class="en">Web browser</td><td>The software an end user runs to access the Web (Chrome, Firefox, Safari, Edge).</td></tr>
 <tr><td class="en">Web server</td><td>Software that listens for requests and serves Web pages and other resources.</td></tr>
 <tr><td class="en">Web page</td><td>A document — typically HTML — that may contain text, graphics, sounds, video, and hyperlinks to other pages.</td></tr>
 <tr><td class="en">Hyperlink</td><td>A reference embedded in a document that lets a user jump to another document with a click.</td></tr></table>
 <p>The slide sums it up in three cards: <strong>Client</strong> (Requests information), <strong>Server</strong> (Serves information), <strong>Hyperlink</strong> (Connects documents together).</p>`,
 example:"Ordering food through an app: your phone is the client (it requests), the app is the browser (the program you see), the restaurant is the server (it waits for orders and prepares them), the menu is the web page, and the \"see desserts\" button is the hyperlink.",
 mistake:"Thinking a client must be a browser. The definition: any machine or program that requests. A mobile app or a script fetching data is also a client; the browser is just the most common one.",
 linkback:"Web servers are the ones in the previous part's definition of the Web (the collection of Web servers … via HTTP).",
 q:{text:"\"Software that listens for requests and serves Web pages\" defines:",opts:["Web client","Web browser","Web server","Hyperlink"],correct:2,why:"Web server: listens for requests and serves Web pages and other resources."}},

{id:"p9",title:"URI, URL and URN, and the parts of a URL",
 idea:"URI is the umbrella: any string identifying a resource. A URL is a URI that also says how to fetch it (https://…). A URN identifies by name only, with no location (urn:isbn:…). In daily work you handle URLs.",
 body:`<table><tr><th></th><th>Definition</th><th>Example</th></tr>
 <tr><td class="en">URI (Uniform Resource Identifier)</td><td>The umbrella term — any string that identifies a resource by location, name, or both.</td><td><code>https://example.org/articles/intro?lang=en#section1</code></td></tr>
 <tr><td class="en">URL (Uniform Resource Locator)</td><td>A URI that also says <strong>how to fetch</strong> the resource.</td><td><code>https://example.com/page.html</code></td></tr>
 <tr><td class="en">URN (Uniform Resource Name)</td><td>Identifies a resource by name only — <strong>no location</strong>.</td><td><code>urn:isbn:0451450523</code></td></tr></table>
 <div class="box idea">A URL is one kind of URI. (URN: no location — just a name.)</div>
 <h3>Parts of a URL</h3>
 <p><code>https://www.example.com:443/courses/lab1.html?week=1#notes</code></p>
 <table><tr><th>Part</th><th>In the example</th><th>Meaning</th></tr>
 <tr><td class="en">scheme</td><td><code>https</code></td><td>protocol</td></tr>
 <tr><td class="en">host</td><td><code>www.example.com</code></td><td>which server</td></tr>
 <tr><td class="en">port</td><td><code>443</code></td><td>door number</td></tr>
 <tr><td class="en">path</td><td><code>/courses/lab1.html</code></td><td>which resource</td></tr>
 <tr><td class="en">query</td><td><code>?week=1</code></td><td>extra parameters</td></tr>
 <tr><td class="en">fragment</td><td><code>#notes</code></td><td>spot in the page</td></tr></table>
 <p>A URN has three parts: <code>urn:isbn:9780131103627</code> = <strong>scheme</strong> (URN prefix) + <strong>namespace</strong> (naming system: isbn) + <strong>identifier</strong> (unique name).</p>
 <p>In daily web work you almost always handle URLs; "URI" appears mostly in specifications and REST API design.</p>
 <h3>Which part of the URL?</h3>
 <div class="drill" data-drill="url"></div>`,
 example:"A URL is like a full address: \"by car (scheme), building 12 Tahrir Street (host), entrance 3 (port), fifth floor flat 10 (path), ask for Ahmed (query), the room on the right (fragment)\". A URN is like a national ID number: it pins down exactly who someone is, but not where they live.",
 mistake:"Thinking URL and URI are opposites or separate. Every URL is a URI, but not every URI is a URL (a URN is a URI without a location). In the worksheet: https://example.com/page.html is the URL; urn:isbn:… is not.",
 linkback:"The URL's host is what DNS (from part 6) translates into an IP address.",
 q:{text:"In https://www.example.com:443/courses/lab1.html?week=1#notes, what is 443?",opts:["host","port","query","fragment"],correct:1,why:"port = door number. The host is www.example.com and the query is ?week=1."}},

{id:"p10",title:"Your first web code: a minimal HTML document",
 idea:"Every web page starts as plain text, with no compiling. &lt;!DOCTYPE html&gt; tells the browser to use HTML5 rules. Everything the visitor sees is inside &lt;body&gt;; &lt;head&gt; describes the page and is never rendered.",
 body:`<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello, Web!&lt;/h1&gt;
  &lt;p&gt;This page is served to you as plain text —
     your browser turns it into what you see.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <table><tr><th>Line</th><th>What it does</th></tr>
 <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Tells the browser to use modern HTML5 rules.</td></tr>
 <tr><td><code>lang="en"</code></td><td>Declares the page's language for accessibility tools.</td></tr>
 <tr><td><code>&lt;head&gt;</code></td><td>Describes the page (metadata: charset, title) but is never rendered directly.</td></tr>
 <tr><td><code>&lt;body&gt;</code></td><td>Everything a visitor sees lives inside it.</td></tr></table>
 <p>Every web page starts as plain text like this: no compiling and no special software required to write it. In Lab 1 you'll save a file like this, open it with <span class="en">Live Server</span>, and watch the browser render it in real time.</p>`,
 example:"&lt;head&gt; is like a book's catalogue card (title, language, edition), and &lt;body&gt; is the book's pages that you actually read. Nobody reads the catalogue card while studying, but without it the library can't shelve the book.",
 mistake:"Thinking &lt;title&gt; appears on the page because it's written in the HTML. &lt;title&gt; is inside &lt;head&gt;, so it isn't drawn on the page: it shows only on the browser tab. What appears on the page is the &lt;h1&gt; inside &lt;body&gt;.",
 linkback:"Part 8 defined a web page as \"a document — typically HTML\". This is what that document looks like inside.",
 q:{text:"Which element holds the page's metadata (such as its title and character encoding) rather than visible content?",opts:["&lt;body&gt;","&lt;html&gt;","&lt;head&gt;","&lt;meta-data&gt;"],correct:2,why:"&lt;head&gt; describes the page but is never rendered directly. There is no &lt;meta-data&gt; element; there is &lt;meta&gt;, which itself sits inside &lt;head&gt;."}},

{id:"p11",title:"The client-server model",
 idea:"A client requests a resource or action; a server listens for requests, processes them and returns a response. One server (Apache, Nginx or Node.js) can serve thousands of clients at once.",
 body:`<ul><li>A <strong>client</strong> requests a resource or action; a <strong>server</strong> listens for requests, processes them, and returns a response.</li>
 <li>The browser is the most common client, but <strong>mobile apps</strong> and other programs can be clients too.</li>
 <li>A single server running software like <span class="en">Apache</span>, <span class="en">Nginx</span> or a <span class="en">Node.js</span> application can handle requests from thousands of parallel clients.</li>
 <li>This <strong>request-response</strong> pattern repeats at every scale of the Web, from loading a single image to submitting a complex online order.</li></ul>
 <p>The slide draws the Client (your browser) on the left and the Server (Nginx · Node.js) on the right: a <strong>1 · Request</strong> arrow (<code>GET /index.html</code>) going over and a <strong>2 · Response</strong> arrow (<code>200 OK + HTML</code>) coming back. Below: <em>One server answers thousands of clients at once</em> and <em>Browsers are the most common client; apps and scripts can be clients too</em>.</p>`,
 example:"Like a supermarket cashier: the customer (client) asks, and the cashier (server) waits for requests, rings them up and hands back the receipt (response). The difference is that a server is a \"cashier\" serving thousands of customers at the same instant.",
 mistake:"Thinking the server starts the conversation and pushes pages to the browser. In this model the server <strong>listens</strong>: it does nothing until a client sends a request. (Worksheet question: the browser's role is Client, not Server or Router.)",
 linkback:"This is the week's Big idea from part 1: a browser sends a request; a server sends back a response.",
 q:{text:"In the client-server model, a web browser normally plays the role of:",opts:["Server","Client","Router","Protocol"],correct:1,why:"The browser is the most common client application. A router forwards packets, and a protocol is rules, not a role."}},

{id:"p12",title:"Anatomy of a web request: from URL to page",
 idea:"Five steps: you type a URL → the browser asks DNS for the IP → it opens a connection and sends an HTTP request → the server processes it and returns an HTTP response → the browser renders the page.",
 body:`<ol><li>You type a URL or click a link in your browser.</li>
 <li>The browser asks <strong>DNS</strong> to translate the domain name (e.g., example.com) into an <strong>IP address</strong>.</li>
 <li>The browser opens a connection to the server at that IP address and sends an <strong>HTTP request</strong>.</li>
 <li>The server processes the request — reading a file, querying a database, running code — and sends back an <strong>HTTP response</strong>.</li>
 <li>The browser receives the response and <strong>renders</strong> the page for you to see.</li></ol>
 <figure class="fig">${SVG_REQUEST}<figcaption>The slide's diagram: Browser, DNS and Web server as vertical lines, with numbered arrows ① to ⑤.</figcaption></figure>
 <h3>Order the steps</h3>
 <div class="drill" data-drill="steps"></div>`,
 example:"Like visiting a new doctor: you know the clinic's name (URL), look up the address on Google Maps (DNS), go and say you want a check-up (HTTP request), the doctor examines you and writes a prescription (processing + response), and you read and understand it (rendering).",
 mistake:"Thinking the browser contacts the server by the name example.com directly. First DNS must translate the name into an IP (such as 93.184.216.34), then the connection opens to that IP. And DNS does not encrypt, compress or store cookies (the worksheet's wrong options).",
 linkback:"It ties together everything so far: the URL (part 9) → DNS (part 6) → HTTP between client and server (part 11).",
 q:{text:"In the request/response cycle, what is DNS responsible for?",opts:["Encrypting the HTTP request","Translating a domain name like example.com into an IP address","Compressing the response body","Storing browser cookies"],correct:1,why:"The browser asks DNS to translate the domain name into an IP address. Encryption is HTTPS's job, not DNS's."}},

{id:"p13",title:"What a request and response actually look like",
 idea:"A request has a method (GET), a path, headers and an optional body. A response starts with a status code, and 200 means \"OK, here is your content\". In Lab 1 you'll see this yourself in the DevTools Network tab.",
 body:`<pre><code>GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html

--- server responds ---

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256

&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;body&gt;Hello, Web!&lt;/body&gt;
&lt;/html&gt;</code></pre>
 <table><tr><th></th><th>Contains</th></tr>
 <tr><td>Request</td><td>A method (<code>GET</code>), a path (<code>/index.html</code>), headers (<code>Host</code>, <code>User-Agent</code>, <code>Accept</code>), and optionally a body.</td></tr>
 <tr><td>Response</td><td>Starts with a status code — <code>200</code> means 'OK, here is your content.' Then headers (<code>Content-Type</code>, <code>Content-Length</code>) and the HTML.</td></tr></table>
 <p>The full HTTP status-code families and the Fetch API come in Week 8. In Lab 1 you'll open the <strong>DevTools Network tab</strong> and see this exact exchange for a real page.</p>`,
 example:"A request is like a form at a government office: the type of request (GET = an enquiry), the counter (path), and your details (headers). The response is the reply: first the stamp (200 = accepted), then the document itself.",
 mistake:"Thinking 200 means an error or \"not found\". 200 = the request succeeded and the content is being returned. (Not found, internal error and not authorised are other codes you'll meet in Week 8.)",
 linkback:"This is the detail of steps ③ and ④ in the previous part: HTTP GET /index.html → 200 OK + HTML.",
 q:{text:"An HTTP response with status code 200 means:",opts:["The page was not found","The server encountered an internal error","The request succeeded and the content is being returned","The client is not authorized"],correct:2,why:"200 means 'OK, here is your content.'"}},

{id:"p14",title:"Website or web application",
 idea:"A website is static or lightly dynamic content, mostly front-end (blogs, news). A web application is interactive and data-driven with login, storage and real-time updates, and needs front-end + back-end + database (Gmail, banking).",
 body:`<table><tr><th>Website</th><th>Web Application</th></tr>
 <tr><td>Primarily static or lightly dynamic content</td><td>Interactive, dynamic, data-driven</td></tr>
 <tr><td>Minimal user interaction beyond reading/navigating</td><td>Authentication, storage, real-time updates</td></tr>
 <tr><td>Examples: blogs, news portals, company pages</td><td>Examples: Gmail, online banking, e-commerce</td></tr>
 <tr><td>Mostly front-end technologies</td><td>Requires front-end + back-end + database</td></tr></table>
 <h3>Website or web app?</h3>
 <div class="drill" data-drill="site"></div>`,
 example:"A restaurant page with the menu, address and opening hours = website. A food-delivery app with your account, a basket and live order tracking = web application.",
 mistake:"Thinking any big or good-looking site is a web application. The test is interaction and data: if it has login, stores user data and needs a back-end + database, it's a web app. A huge news portal is still a website.",
 linkback:"A web app runs the request/response loop (part 11) constantly: every button press can be a request to the server.",
 q:{text:"Which of these is a web application rather than a website?",opts:["A personal blog","A company profile page","Online banking","A news portal"],correct:2,why:"Online banking has authentication, storage and updates: a Web Application. The others are the slide's website examples."}},

{id:"p15",title:"Front-end, back-end, the stack and careers",
 idea:"The front-end runs in the browser with HTML, CSS and JS. The back-end runs on the server and handles data, logic and security. This course's stack: HTML/CSS/JS + Node.js/Express + MongoDB.",
 body:`<table><tr><th>Front-End</th><th>Back-End</th></tr>
 <tr><td>Runs in the user's browser</td><td>Runs on the server</td></tr>
 <tr><td>Built with HTML, CSS, JavaScript</td><td>Handles data, logic, authentication, security</td></tr>
 <tr><td>Responsible for layout, styling, interactivity</td><td>Built with languages like JavaScript (Node.js), Python, Java, PHP</td></tr>
 <tr><td>Frameworks: React, Angular, Vue (beyond this course)</td><td>This course uses Node.js + Express</td></tr></table>
 <h3>The Modern Web Technology Stack</h3>
 <p>A <strong>stack</strong> is the set of technologies used together to build an application, from what the user sees down to where data is stored.</p>
 <table><tr><th>Layer</th><th>In this course</th><th>Role</th></tr>
 <tr><td>Front-End</td><td>HTML, CSS, JavaScript</td><td>HTML for structure, CSS for style, JavaScript for behaviour: all three run in the browser.</td></tr>
 <tr><td>Back-End</td><td>Node.js + Express</td><td>A server-side runtime + a framework defining how requests are handled.</td></tr>
 <tr><td>Database</td><td>MongoDB</td><td>Persists information between requests.</td></tr></table>
 <p>This exact stack (sometimes nicknamed a JavaScript-based full stack) is one of the most widely used in industry today.</p>
 <h3>Career paths</h3>
 <table><tr><th>Role</th><th>Focuses on</th></tr>
 <tr><td class="en">Front-end developer</td><td>What users see and interact with — layout, styling, interactivity, accessibility (UI, UX).</td></tr>
 <tr><td class="en">Back-end developer</td><td>Servers, databases, business logic, and APIs.</td></tr>
 <tr><td class="en">Full-stack developer</td><td>Comfortable across the entire stack — front-end, back-end, and often databases and deployment.</td></tr></table>
 <p>Because the same JavaScript language is used on both front-end and back-end (Node.js), this course gives you a genuine head start towards full-stack roles.</p>
 <h3>Front-end or back-end?</h3>
 <div class="drill" data-drill="fb"></div>`,
 example:"In a restaurant: the dining room, menu, décor and waiter = front-end (what the customer sees). The kitchen, store room and accounts = back-end (the real work behind the scenes). The store room itself is the database.",
 mistake:"Thinking JavaScript is front-end only. In this course JavaScript runs on both sides: in the browser (front-end) and in Node.js (back-end). Also, React, Angular and Vue are not part of the course (beyond this course).",
 linkback:"The previous part's web application \"requires front-end + back-end + database\": that is exactly the stack here.",
 q:{text:"In the course's stack, what keeps data between requests?",opts:["HTML","Express","MongoDB","CSS"],correct:2,why:"Data layer: a database (we introduce MongoDB) that persists information between requests. Express is the back-end framework."}},

{id:"p16",title:"Worksheet: the short-answer questions",
 idea:"Part B of the Week 1 worksheet has five written questions. The model answers below are built on the lecture, with anything from Lab 1 or beyond marked.",
 body:`<p>These are our suggested answers (not from the slides), built on the lecture. Write them in your own words.</p>
 <h3>1. Website vs web application (with an example of each not used in lecture)</h3>
 <p>A website's content is mostly static and the user just reads and navigates; a web application is interactive, has login, stores user data and needs a back-end + database. Website example: a ministry's information site or a restaurant page. Web app example: the university LMS or an online payment portal.</p>
 <h3>2. From typing a URL to seeing the page</h3>
 <ol><li>You type the URL.</li><li>The browser asks DNS to translate the domain into an IP address.</li><li>It opens a connection to that IP and sends an HTTP request (e.g. GET /index.html).</li><li>The server processes the request (reads a file, queries a database, runs code) and returns an HTTP response (200 OK + HTML).</li><li>The browser receives the response and renders the page.</li></ol>
 <h3>3. Why shared protocols?</h3>
 <p>So unrelated systems can interoperate: if every vendor used its own format, devices couldn't understand each other. Protocols fix the exact message format, field order and error handling, so a phone, a laptop and a server from different companies can talk.</p>
 <h3>4. file:// versus Live Server (http://) <em>(from Lab 1)</em></h3>
 <p>With <code>file://</code> the browser reads the file straight from disk: no server and no HTTP request. With Live Server the page is served by a local server at <code>http://127.0.0.1:5500</code> (or localhost), so a real HTTP request and response happen. What you can observe: the address bar (file:/// versus http://), the DevTools Network tab showing the request with status <code>200</code> under Live Server, and Live Server auto-reloading when you save.</p>
 <h3>5. Why does layering let one company's browser talk to another's server?</h3>
 <p>Each layer has one job and agreed protocols: the browser and server only need to agree on HTTP at the Application layer, without knowing how the data moves underneath. TCP guarantees delivery and order, IP routes, and Ethernet/Wi-Fi carry the bits. Any company that implements its layer's rules correctly can work with anyone else, and one layer can change (Wi-Fi instead of a cable) without affecting the rest.</p>`,
 example:"In the exam, a written question saying \"step by step\" wants numbered steps using the exact terms (DNS, IP address, HTTP request, response, render), not a general paragraph.",
 mistake:"Giving lecture examples in question 1 (Gmail, banking, blogs). The question says explicitly: not used in lecture. Same idea, new examples.",
 linkback:"Each answer rests on a part: 1 → part 14, 2 → part 12, 3 → part 4, 5 → part 3.",
 q:{text:"Question: \"Describe step by step what happens between typing a URL and seeing the page.\" Which order is right?",opts:["HTTP request → DNS → render → response","DNS → HTTP request → server processes → response → render","render → DNS → response → HTTP request","response → HTTP request → DNS → render"],correct:1,why:"Anatomy of a Web Request: DNS first gets the IP, then the request, the processing, the response, and rendering last."}}
];

const LECTURE={
key:"web-programming/01",
title:"Web Programming - Week 1",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:1,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 1",
     sub:"Course Introduction &amp; Foundations of the Web · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 1</span> ومن الـ <span class="en">Week 1 Worksheet</span> (ECU). إجابات الـ short-answer اقتراح مننا.'},
 en:{title:"Web Programming · Week 1",
     sub:"Course Introduction &amp; Foundations of the Web · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 1</span> slides and the <span class="en">Week 1 Worksheet</span> (ECU). The short-answer model answers are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 layer:{choices:[{v:"A",label:"Application"},{v:"T",label:"Transport"},{v:"I",label:"Internet"},{v:"N",label:"Network Access"}],
  ar:[
   {t:"HTTP",a:"A",why:"Application Layer: HTTP, SMTP, FTP, DNS."},
   {t:"TCP",a:"T",why:"Transport Layer: TCP, UDP."},
   {t:"IP addressing & routing",a:"I",why:"Internet Layer."},
   {t:"Wi-Fi",a:"N",why:"Network Access Layer: Ethernet, Wi-Fi."},
   {t:"DNS",a:"A",why:"DNS في الـ Application Layer حسب السلايد."},
   {t:"UDP",a:"T",why:"Transport Layer."},
   {t:"Ethernet",a:"N",why:"الهاردوير والوصلة: Network Access."},
   {t:"SMTP",a:"A",why:"Application Layer."}],
  en:[
   {t:"HTTP",a:"A",why:"Application Layer: HTTP, SMTP, FTP, DNS."},
   {t:"TCP",a:"T",why:"Transport Layer: TCP, UDP."},
   {t:"IP addressing & routing",a:"I",why:"Internet Layer."},
   {t:"Wi-Fi",a:"N",why:"Network Access Layer: Ethernet, Wi-Fi."},
   {t:"DNS",a:"A",why:"DNS is in the Application Layer on the slide."},
   {t:"UDP",a:"T",why:"Transport Layer."},
   {t:"Ethernet",a:"N",why:"Physical/link hardware: Network Access."},
   {t:"SMTP",a:"A",why:"Application Layer."}]},
 proto:{choices:[{v:"HTTP",label:"HTTP/HTTPS"},{v:"DNS",label:"DNS"},{v:"SMTP",label:"SMTP"},{v:"FTP",label:"FTP"},{v:"TCP",label:"TCP"},{v:"IP",label:"IP"}],
  ar:[
   {t:"بعت إيميل لدكتور المادة",a:"SMTP",why:"Simple Mail Transfer Protocol: Sending email."},
   {t:"فتح صفحة الكلية في Chrome",a:"HTTP",why:"Fetching and sending web pages/data."},
   {t:"ترجمة ecu.edu.eg لعنوان IP",a:"DNS",why:"Domain Name System."},
   {t:"رفع ملفات الموقع على سيرفر",a:"FTP",why:"Transferring files between computers."},
   {t:"التأكد إن الداتا وصلت كاملة ومترتبة",a:"TCP",why:"Reliable, ordered delivery of data."},
   {t:"توجيه كل packet للـ next hop",a:"IP",why:"Addressing and routing packets."}],
  en:[
   {t:"Emailing your course doctor",a:"SMTP",why:"Simple Mail Transfer Protocol: sending email."},
   {t:"Opening the faculty page in Chrome",a:"HTTP",why:"Fetching and sending web pages/data."},
   {t:"Translating ecu.edu.eg into an IP address",a:"DNS",why:"Domain Name System."},
   {t:"Uploading a site's files to a server",a:"FTP",why:"Transferring files between computers."},
   {t:"Making sure data arrives complete and in order",a:"TCP",why:"Reliable, ordered delivery of data."},
   {t:"Forwarding each packet to the next hop",a:"IP",why:"Addressing and routing packets."}]},
 url:{choices:[{v:"s",label:"scheme"},{v:"h",label:"host"},{v:"p",label:"port"},{v:"pa",label:"path"},{v:"q",label:"query"},{v:"f",label:"fragment"}],
  ar:[
   {t:"https",a:"s",why:"scheme = protocol."},
   {t:"www.example.com",a:"h",why:"host = which server."},
   {t:":443",a:"p",why:"port = door number."},
   {t:"/courses/lab1.html",a:"pa",why:"path = which resource."},
   {t:"?week=1",a:"q",why:"query = extra parameters."},
   {t:"#notes",a:"f",why:"fragment = spot in the page."}],
  en:[
   {t:"https",a:"s",why:"scheme = protocol."},
   {t:"www.example.com",a:"h",why:"host = which server."},
   {t:":443",a:"p",why:"port = door number."},
   {t:"/courses/lab1.html",a:"pa",why:"path = which resource."},
   {t:"?week=1",a:"q",why:"query = extra parameters."},
   {t:"#notes",a:"f",why:"fragment = spot in the page."}]},
 steps:{choices:[{v:"1",label:"1"},{v:"2",label:"2"},{v:"3",label:"3"},{v:"4",label:"4"},{v:"5",label:"5"}],
  ar:[
   {t:"الـ browser بيرسم الصفحة",a:"5",why:"The browser receives the response and renders the page: آخر خطوة."},
   {t:"DNS بيترجم example.com لـ IP address",a:"2",why:"قبل أي connection لازم الـ IP."},
   {t:"السيرفر بيعالج الطلب ويرجّع HTTP response",a:"4",why:"reading a file, querying a database, running code."},
   {t:"بتكتب URL أو تدوس على link",a:"1",why:"البداية."},
   {t:"الـ browser بيفتح connection ويبعت HTTP request",a:"3",why:"على الـ IP اللي DNS رجّعه."}],
  en:[
   {t:"The browser renders the page",a:"5",why:"The browser receives the response and renders the page: the last step."},
   {t:"DNS translates example.com into an IP address",a:"2",why:"You need the IP before any connection."},
   {t:"The server processes the request and returns an HTTP response",a:"4",why:"Reading a file, querying a database, running code."},
   {t:"You type a URL or click a link",a:"1",why:"The start."},
   {t:"The browser opens a connection and sends an HTTP request",a:"3",why:"To the IP that DNS returned."}]},
 site:{choices:[{v:"W",label:"Website"},{v:"A",label:"Web Application"}],
  ar:[
   {t:"مدونة طبخ بتنزل وصفات",a:"W",why:"محتوى للقراية والتنقل بس."},
   {t:"منصة الكلية (LMS) فيها login وتسليم assignments",a:"A",why:"Authentication + storage: web app."},
   {t:"صفحة تعريف بشركة",a:"W",why:"company pages: مثال website في السلايد."},
   {t:"متجر أونلاين فيه سلة ودفع",a:"A",why:"e-commerce: مثال web app."},
   {t:"Gmail",a:"A",why:"مثال web app في السلايد."},
   {t:"بوابة أخبار",a:"W",why:"news portals: مثال website."}],
  en:[
   {t:"A cooking blog posting recipes",a:"W",why:"Content to read and navigate only."},
   {t:"The university LMS with login and assignment uploads",a:"A",why:"Authentication + storage: web app."},
   {t:"A company profile page",a:"W",why:"Company pages: the slide's website example."},
   {t:"An online shop with a basket and checkout",a:"A",why:"E-commerce: a web app example."},
   {t:"Gmail",a:"A",why:"The slide's web app example."},
   {t:"A news portal",a:"W",why:"News portals: a website example."}]},
 fb:{choices:[{v:"F",label:"Front-End"},{v:"B",label:"Back-End"}],
  ar:[
   {t:"تنسيق ألوان وخطوط الصفحة بـ CSS",a:"F",why:"styling: front-end."},
   {t:"التحقق من الباسورد عند الـ login",a:"B",why:"authentication, security: back-end."},
   {t:"زرار بيفتح قائمة لما تدوس عليه",a:"F",why:"interactivity في الـ browser."},
   {t:"حفظ الأوردر في الـ database",a:"B",why:"Handles data."},
   {t:"Express route بيستقبل request",a:"B",why:"This course uses Node.js + Express."},
   {t:"ترتيب الصفحة بـ HTML",a:"F",why:"Built with HTML, CSS, JavaScript."}],
  en:[
   {t:"Styling the page's colours and fonts with CSS",a:"F",why:"Styling: front-end."},
   {t:"Checking the password at login",a:"B",why:"Authentication, security: back-end."},
   {t:"A button that opens a menu when clicked",a:"F",why:"Interactivity in the browser."},
   {t:"Saving the order to the database",a:"B",why:"Handles data."},
   {t:"An Express route receiving a request",a:"B",why:"This course uses Node.js + Express."},
   {t:"Structuring the page with HTML",a:"F",why:"Built with HTML, CSS, JavaScript."}]}
},

final:{
ar:[
 {text:"أنسب تعريف للـ Internet:",opts:["موقع واحد بيوصّل الكمبيوترات","A global network of networks using the TCP/IP protocol suite","اسم تاني للـ World Wide Web","نوع من الـ web browsers"],correct:1,part:"p3",why:"A massive network of networks ... communicating using the TCP/IP protocol suite."},
 {text:"أنهي جملة بتفرّق صح بين الـ Internet والـ Web؟",opts:["الـ Internet هو البنية التحتية، والـ Web service واحدة شغالة بـ HTTP فوقه","هما اسمين لنفس الحاجة","الـ Web ظهر قبل الـ Internet","الـ Internet بيشيل إيميلات بس"],correct:0,part:"p7",why:"The Web is a service, not the network itself. والـ Internet (أواخر الستينات) أقدم من الـ Web (1989–1991)."},
 {text:"أنهي طبقة مسؤولة عن الـ IP addressing والـ routing بين الشبكات؟",opts:["Application","Transport","Internet","Network Access"],correct:2,part:"p3",why:"Internet Layer: IP addressing & routing between networks."},
 {text:"الـ Routers بتقرر تبعت الـ packet فين على أساس:",opts:["حجم الـ packet","الـ destination IP address","اسم الموقع","نوع الـ browser"],correct:1,part:"p5",why:"Routers examine the destination IP address of each packet and forward it toward the next hop."},
 {text:"SMTP اختصار لإيه ووظيفته إيه؟",opts:["Secure Mail Transfer Protocol: تشفير الإيميل","Simple Mail Transfer Protocol: Sending email","Server Message Transfer Protocol: نقل الملفات","Simple Media Transfer Protocol: الفيديو"],correct:1,part:"p6",why:"SMTP = Simple Mail Transfer Protocol: Sending email. ونقل الملفات هو FTP."},
 {text:"أنهي واحد URL، يعني identifier بيقول كمان إزاي تجيب الـ resource؟",opts:["urn:isbn:0451450523","https://example.com/page.html","example","HTTP"],correct:1,part:"p9",why:"URL: a URI that also says how to fetch the resource. الـ URN اسم بس من غير location."},
 {text:"في https://site.com/search?q=html#results، الـ #results هو:",opts:["query","path","fragment","port"],correct:2,part:"p9",why:"fragment = spot in the page. والـ ?q=html هو الـ query."},
 {text:"\"الـ URN: No location — just a name\". يبقى الـ URN:",opts:["نوع من URL","نوع من URI بس مش URL","مش URI أصلاً","هو نفسه الـ host"],correct:1,part:"p9",why:"URI هو المظلة (location أو name أو الاتنين). الـ URN بالاسم بس، فهو URI مش URL."},
 {text:"الـ &lt;!DOCTYPE html&gt; بيعمل إيه؟",opts:["بيكتب عنوان التاب","Tells the browser to use modern HTML5 rules","بيحدد لغة الصفحة","بيعمل compile للصفحة"],correct:1,part:"p10",why:"&lt;!DOCTYPE html&gt; tells the browser to use modern HTML5 rules. ولغة الصفحة هي lang=\"en\"."},
 {text:"سيرفر واحد شغال بـ Nginx أو Node.js يقدر:",opts:["يخدم client واحد بس في المرة","يتعامل مع requests من آلاف الـ clients بالتوازي","يبعت صفحات من غير ما حد يطلب","يشتغل من غير network"],correct:1,part:"p11",why:"A single server ... can handle requests from thousands of parallel clients."},
 {text:"الـ browser بيعمل إيه مباشرة بعد ما DNS يرجّع الـ IP؟",opts:["يرسم الصفحة","Opens a connection to the server and sends an HTTP request","يسأل DNS تاني","يعمل compile للـ HTML"],correct:1,part:"p12",why:"الخطوة 3: opens a connection to the server at that IP address and sends an HTTP request."},
 {text:"في سطر GET /index.html HTTP/1.1، كلمة GET اسمها:",opts:["status code","method","header","body"],correct:1,part:"p13",why:"The request has a method (GET), a path, headers, and optionally a body."},
 {text:"موقع فيه authentication وتخزين وتحديثات real-time ومحتاج back-end + database:",opts:["Website","Web Application","Web page","Hyperlink"],correct:1,part:"p14",why:"Web Application: interactive, dynamic, data-driven."},
 {text:"أنهي واحدة صح عن الـ back-end في الكورس ده؟",opts:["بيتعمل بـ React","Runs on the server، والكورس بيستخدم Node.js + Express","بيشتغل في الـ browser","مسؤول عن الألوان والـ layout"],correct:1,part:"p15",why:"Back-End: runs on the server ... This course uses Node.js + Express. React frontend framework و beyond this course."},
 {text:"درجة الـ Weekly Sheets (Homework) من 100:",opts:["5","10","15","20"],correct:0,part:"p2",why:"Weekly Sheets (Homework): 5. والـ Quizzes 10."}],
en:[
 {text:"The best definition of the Internet:",opts:["A single website connecting computers","A global network of networks using the TCP/IP protocol suite","Another name for the World Wide Web","A type of web browser"],correct:1,part:"p3",why:"A massive network of networks … communicating using the TCP/IP protocol suite."},
 {text:"Which statement correctly distinguishes the Internet from the Web?",opts:["The Internet is the infrastructure; the Web is one HTTP-based service running on top of it","They are two names for the same thing","The Web existed before the Internet","The Internet only carries email"],correct:0,part:"p7",why:"The Web is a service, not the network itself. The Internet (late 1960s) is older than the Web (1989–1991)."},
 {text:"Which layer is responsible for IP addressing and routing between networks?",opts:["Application","Transport","Internet","Network Access"],correct:2,part:"p3",why:"Internet Layer: IP addressing & routing between networks."},
 {text:"Routers decide where to send a packet based on:",opts:["The packet's size","The destination IP address","The website's name","The browser type"],correct:1,part:"p5",why:"Routers examine the destination IP address of each packet and forward it toward the next hop."},
 {text:"What does SMTP stand for and do?",opts:["Secure Mail Transfer Protocol: encrypting email","Simple Mail Transfer Protocol: sending email","Server Message Transfer Protocol: moving files","Simple Media Transfer Protocol: video"],correct:1,part:"p6",why:"SMTP = Simple Mail Transfer Protocol: sending email. Moving files is FTP."},
 {text:"Which of these is a URL, i.e. an identifier that also says how to fetch the resource?",opts:["urn:isbn:0451450523","https://example.com/page.html","example","HTTP"],correct:1,part:"p9",why:"URL: a URI that also says how to fetch the resource. A URN is a name with no location."},
 {text:"In https://site.com/search?q=html#results, #results is the:",opts:["query","path","fragment","port"],correct:2,part:"p9",why:"fragment = spot in the page. ?q=html is the query."},
 {text:"\"URN: no location — just a name.\" So a URN is:",opts:["A kind of URL","A kind of URI but not a URL","Not a URI at all","The same as the host"],correct:1,part:"p9",why:"URI is the umbrella (location, name or both). A URN is by name only, so it's a URI but not a URL."},
 {text:"What does &lt;!DOCTYPE html&gt; do?",opts:["Sets the tab title","Tells the browser to use modern HTML5 rules","Sets the page language","Compiles the page"],correct:1,part:"p10",why:"&lt;!DOCTYPE html&gt; tells the browser to use modern HTML5 rules. The page language is lang=\"en\"."},
 {text:"A single server running Nginx or Node.js can:",opts:["Serve only one client at a time","Handle requests from thousands of parallel clients","Push pages without anyone asking","Run without a network"],correct:1,part:"p11",why:"A single server … can handle requests from thousands of parallel clients."},
 {text:"What does the browser do right after DNS returns the IP?",opts:["Render the page","Open a connection to the server and send an HTTP request","Ask DNS again","Compile the HTML"],correct:1,part:"p12",why:"Step 3: opens a connection to the server at that IP address and sends an HTTP request."},
 {text:"In the line GET /index.html HTTP/1.1, GET is the:",opts:["status code","method","header","body"],correct:1,part:"p13",why:"The request has a method (GET), a path, headers, and optionally a body."},
 {text:"A site with authentication, storage and real-time updates that needs a back-end + database is a:",opts:["Website","Web Application","Web page","Hyperlink"],correct:1,part:"p14",why:"Web Application: interactive, dynamic, data-driven."},
 {text:"Which is true of the back-end in this course?",opts:["It is built with React","It runs on the server, and the course uses Node.js + Express","It runs in the browser","It handles colours and layout"],correct:1,part:"p15",why:"Back-End: runs on the server … This course uses Node.js + Express. React is a front-end framework and beyond this course."},
 {text:"How many of the 100 marks are the Weekly Sheets (Homework) worth?",opts:["5","10","15","20"],correct:0,part:"p2",why:"Weekly Sheets (Homework): 5. Quizzes are 10."}]
},

keyPoints:{
ar:[
 "الـ Big idea: الـ browser بيبعت request والـ server بيرجّع response. كل حاجة مبنية على اللفة دي.",
 "Internet = شبكة من الشبكات بـ TCP/IP (بنية تحتية، أواخر الستينات). Web = service فوقه بـ HTTP (1989–1991).",
 "4 طبقات: Application (HTTP, SMTP, FTP, DNS) · Transport (TCP, UDP) · Internet (IP) · Network Access (Ethernet, Wi-Fi).",
 "الداتا بتتقسم packets، كل واحدة ممكن تمشي طريق مختلف، والـ routers بتوجّه بالـ IP، و TCP بيرتّب.",
 "URI مظلة؛ URL = URI + إزاي تجيبه؛ URN = اسم بس. أجزاء الـ URL: scheme, host, port, path, query, fragment.",
 "الطلب: URL ← DNS (IP) ← HTTP request ← server processes ← response (200 OK) ← render.",
 "&lt;head&gt; = metadata مش بيترسم؛ &lt;body&gt; = كل اللي الزائر بيشوفه؛ &lt;!DOCTYPE html&gt; = HTML5.",
 "Website (ثابت، front-end) مقابل Web App (login، داتا، front + back + DB). Stack الكورس: HTML/CSS/JS + Node.js/Express + MongoDB."],
en:[
 "The big idea: the browser sends a request and the server sends back a response. Everything builds on this loop.",
 "Internet = a network of networks on TCP/IP (infrastructure, late 1960s). Web = a service on top of it using HTTP (1989–1991).",
 "Four layers: Application (HTTP, SMTP, FTP, DNS) · Transport (TCP, UDP) · Internet (IP) · Network Access (Ethernet, Wi-Fi).",
 "Data is split into packets that may take different paths; routers forward by IP, and TCP reorders.",
 "URI is the umbrella; URL = URI + how to fetch; URN = a name only. URL parts: scheme, host, port, path, query, fragment.",
 "A request: URL → DNS (IP) → HTTP request → server processes → response (200 OK) → render.",
 "&lt;head&gt; = metadata, never rendered; &lt;body&gt; = everything the visitor sees; &lt;!DOCTYPE html&gt; = HTML5.",
 "Website (static, front-end) vs web app (login, data, front + back + DB). The course stack: HTML/CSS/JS + Node.js/Express + MongoDB."]
},

glossary:[
 ["Internet","شبكة عالمية من الشبكات بتتكلم TCP/IP","A global network of networks using TCP/IP"],
 ["World Wide Web","service فوق الـ Internet: Web servers بتقدّم معلومات بـ HTTP","A service on the Internet: Web servers sharing information via HTTP"],
 ["Protocol","قواعد تبادل الداتا بين الأجهزة","Rules for how computers exchange data"],
 ["TCP/IP","الـ protocol suite بتاع الـ Internet","The Internet's protocol suite"],
 ["Packet","حتة داتا صغيرة + عنوان الوجهة","A small chunk of data + the destination address"],
 ["Router","بيوجّه الـ packet للـ next hop حسب الـ IP","Forwards a packet to the next hop by IP"],
 ["HTTP / HTTPS","HyperText Transfer Protocol (Secure): نقل صفحات الويب","HyperText Transfer Protocol (Secure): moving web pages"],
 ["DNS","Domain Name System: اسم ← IP address","Domain Name System: name → IP address"],
 ["SMTP","Simple Mail Transfer Protocol: إرسال الإيميل","Simple Mail Transfer Protocol: sending email"],
 ["FTP","File Transfer Protocol: نقل الملفات","File Transfer Protocol: transferring files"],
 ["TCP","توصيل موثوق ومترتب للداتا","Reliable, ordered delivery of data"],
 ["IP","العناوين وتوجيه الـ packets","Addressing and routing packets"],
 ["Web client","أي جهاز أو برنامج بيطلب معلومات من الويب","Any machine or program requesting information over the Web"],
 ["Web browser","البرنامج اللي المستخدم بيفتح بيه الويب","The software an end user runs to access the Web"],
 ["Web server","software بيستنى الطلبات ويقدّم الصفحات","Software that listens for requests and serves pages"],
 ["Web page","document (غالباً HTML)","A document, typically HTML"],
 ["Hyperlink","رابط بينقلك لـ document تاني بكليك","A reference that jumps to another document on click"],
 ["URI","أي string بيعرّف resource","Any string identifying a resource"],
 ["URL","URI بيقول كمان إزاي تجيب الـ resource","A URI that also says how to fetch the resource"],
 ["URN","بيعرّف بالاسم بس، من غير location","Identifies by name only, no location"],
 ["DOCTYPE","بيقول للـ browser يستخدم قواعد HTML5","Tells the browser to use HTML5 rules"],
 ["Status code 200","OK: الطلب نجح وده المحتوى","OK: the request succeeded, here is the content"],
 ["Stack","التكنولوجيات اللي بتتستخدم مع بعض لبناء app","The technologies used together to build an app"],
 ["Front-end / Back-end","اللي في الـ browser / اللي على السيرفر","What runs in the browser / on the server"],
 ["Full-stack developer","مرتاح في الـ stack كله","Comfortable across the whole stack"]
],

tables:[
 {title:{ar:"أشهر الـ Protocols",en:"Common protocols"},head:{ar:["Protocol","Full Name","What It's For"],en:["Protocol","Full Name","What It's For"]},en:[0],
  rows:[["HTTP/HTTPS","HyperText Transfer Protocol (Secure)","Fetching and sending web pages/data"],["DNS","Domain Name System","Translating names into IP addresses"],["SMTP","Simple Mail Transfer Protocol","Sending email"],["FTP","File Transfer Protocol","Transferring files"],["TCP","Transmission Control Protocol","Reliable, ordered delivery"],["IP","Internet Protocol","Addressing and routing packets"]]},
 {title:{ar:"الطبقات الأربعة",en:"The four layers"},head:{ar:["Layer","Protocols"],en:["Layer","Protocols"]},en:[0],
  rows:[["Application","HTTP, SMTP, FTP, DNS"],["Transport","TCP, UDP"],["Internet","IP"],["Network Access","Ethernet, Wi-Fi"]]},
 {title:{ar:"أجزاء الـ URL",en:"URL parts"},head:{ar:["Part","مثال","المعنى"],en:["Part","Example","Meaning"]},en:[0],
  rows:[["scheme","https","protocol"],["host","www.example.com","which server"],["port","443","door number"],["path","/courses/lab1.html","which resource"],["query","?week=1","extra parameters"],["fragment","#notes","spot in the page"]]},
 {title:{ar:"توزيع الدرجات",en:"Grading"},head:{ar:["Component","Marks"],en:["Component","Marks"]},en:[],
  rows:[["Weekly Attendance (Lectures + Labs)","10"],["Weekly Sheets (Homework)","5"],["Quizzes","10"],["Midterm Exam","20"],["Capstone Project","15"],["Final Exam","40"]]}
]
};
