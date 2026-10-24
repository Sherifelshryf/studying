/* Big Data · Lecture 2 · Characteristics of Big Data (5Vs)
   Source: "Lec_02_Intro_to_BD.pdf" (INF3101, Dr. Mohammed Al-Gunaid, ECU), 41 slides (image-only). */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"المشكلة: مدينة ذكية بتطلّع داتا من كل حتة",
 idea:"المؤسسات الحديثة بتطلّع داتا بمعدلات غير مسبوقة، والأنظمة التقليدية مش قادرة تتعامل معاها بكفاءة. سؤال المحاضرة: إيه اللي بيخلي الـ Big Data مختلفة؟",
 body:`<h3>Recap من Lecture 1</h3>
 <p>اللي اتغطى: What is Data؟ والفرق بين <span class="en">Information</span> و<span class="en">Knowledge</span>، و<span class="en">Digital Transformation</span>، و<span class="en">Data Explosion</span>، و<span class="en">Data-Driven Organizations</span>، ومقدمة للـ Big Data. السلسلة: <span class="en">Data → Information → Knowledge</span>.</p>
 <p><strong>Key Conclusion</strong>: المؤسسات الحديثة بتولّد داتا بمعدلات غير مسبوقة، وده بيعمل تحديات الأنظمة التقليدية مش قادرة تتعامل معاها بكفاءة.</p>
 <p><strong>سؤال النهارده</strong>: <span class="en">What characteristics make Big Data different, and why are traditional systems insufficient?</span> والإجابة: <span class="en">The 5Vs of Big Data</span>.</p>
 <h3>Engineering Problem: Smart City Traffic System</h3>
 <table><tr><th>المصدر</th><th>العدد / النوع</th></tr>
 <tr><td class="en">Road sensors</td><td>50,000 sensor</td></tr>
 <tr><td class="en">Traffic cameras</td><td>5,000 كاميرا</td></tr>
 <tr><td class="en">Vehicle GPS data</td><td>100,000 عربية</td></tr>
 <tr><td class="en">Smart parking systems</td><td>داتا ركن real-time</td></tr>
 <tr><td class="en">Mobile applications</td><td>داتا المستخدم والمكان</td></tr></table>
 <p><strong>Challenge</strong>: كل الأنظمة دي بتطلّع داتا باستمرار. هل قاعدة بيانات تقليدية تقدر تديرها بكفاءة؟ و<strong>سؤال النقاش</strong>: تتوقع إيه تحديات في تخزين ومعالجة الداتا دي؟</p>
 <p>والـ Learning Journey بتاع الكورس: Foundations (Lecture 1) ← 5Vs (Lecture 2) ← Distributed Computing ← Hadoop &amp; HDFS ← Spark ← AI &amp; Analytics.</p>`,
 example:"تقاطع واحد في القاهرة فيه ٤ كاميرات و٢٠ حساس. اضرب ده في آلاف التقاطعات، وضيف موقع كل عربية أوبر وكل أتوبيس كل ثانية. محدش هيسجل ده في جدول Excel.",
 mistake:"افتكار إن المشكلة في الحجم بس. سلايد المدينة الذكية فيه كاميرات (فيديو) وحساسات (أرقام) و GPS (مواقع) وتطبيقات (مستخدمين)، يعني حجم وسرعة وأنواع مختلفة في نفس الوقت. وده اللي هتشرحه الـ 5Vs.",
 linkback:"في Lecture 00 شفنا ليه الـ RDBMS وصلت لسقف. هنا بنشوف مثال حقيقي (المدينة الذكية) بيوري التحديات دي بالأرقام.",
 q:{text:"حسب سلايد Recap، السلسلة الصح هي:",opts:["Knowledge → Information → Data","Data → Information → Knowledge","Information → Data → Knowledge","Data → Knowledge → Information"],correct:1,why:"الداتا الخام بتتنظم فتبقى Information، والـ Information بتتفهم فتبقى Knowledge."}},

{id:"p2",title:"انفجار الداتا (The Data Explosion Problem)",
 idea:"إحنا بنولّد داتا أكتر من أي وقت فات: من 2 زيتابايت سنة 2010 لـ 181 زيتابايت متوقعة سنة 2030، و90% من داتا العالم اتعملت في آخر سنتين.",
 body:`<h3>Global Data Growth (Zettabytes)</h3>
 <table><tr><th>السنة</th><th>2010</th><th>2015</th><th>2020</th><th>2025</th><th>2030</th></tr>
 <tr><td>الحجم</td><td>2 ZB</td><td>12 ZB</td><td>47 ZB</td><td>120 ZB</td><td><strong>181 ZB</strong></td></tr></table>
 <h3>Key Facts</h3>
 <ul><li><strong>90%</strong> من داتا العالم اتعملت في آخر سنتين.</li>
 <li><strong>2.5 quintillion bytes</strong> داتا بتتعمل كل يوم.</li>
 <li>أكتر من <strong>5 billion</strong> مستخدم إنترنت بيولّدوا داتا كل يوم.</li>
 <li>الداتا بتتولد من الناس والأجهزة والأنظمة والبيئة، في كل حتة.</li></ul>
 <h3>Data Everywhere</h3>
 <p><span class="en">Mobile Devices</span> (مكالمات، تطبيقات، مكان) · <span class="en">CCTV &amp; Video</span> · <span class="en">Vehicles</span> (GPS، حساسات) · <span class="en">Online Shopping</span> (معاملات، clicks) · <span class="en">Social Media</span> · <span class="en">Healthcare</span> · <span class="en">Industrial IoT</span> · <span class="en">Satellites &amp; Weather</span>.</p>
 <p>السؤال: <span class="en">Can traditional databases handle this data efficiently?</span> وده سبب إننا محتاجين <span class="en">Big Data technologies</span>.</p>`,
 example:"2.5 quintillion = 2.5 × 10^18 byte = 2.5 exabyte في اليوم. لو كل byte حبة رز، الرز ده يغطي مصر كلها بارتفاع كذا متر، كل يوم.",
 mistake:"الخلط بين أرقام المحاضرات. Lecture −1 قالت 44 ZB سنة 2020 (توقع قديم) وهنا المنحنى بيقول 47 ZB سنة 2020. لو السؤال من المحاضرة دي، استخدم أرقامها: 181 ZB سنة 2030.",
 linkback:"مصادر الداتا هنا (موبايلات، كاميرات، عربيات، IoT) هي نفس اللي في المدينة الذكية في الجزء اللي فات، بس على مستوى العالم.",
 q:{text:"حسب المحاضرة، كام في المية من داتا العالم اتعملت في آخر سنتين؟",opts:["20%","50%","80%","90%"],correct:3,why:"Key Facts: 90% of the world's data was created in the last 2 years."}},

{id:"p3",title:"ليه قواعد البيانات التقليدية بتعاني",
 idea:"القواعد التقليدية اتصممت لعصر تاني: داتا structured بحجم MB لـ GB على سيرفر واحد. الطلبات الحديثة TB لـ EB، real-time، أنواع كتير، وموزعة.",
 body:`<table><tr><th>Traditional Databases (Designed for a Different Era)</th><th>Modern Big Data Requirements</th></tr>
 <tr><td>Structured data (tables, fixed schema)</td><td>Massive data size (TBs – PBs – EBs)</td></tr>
 <tr><td>Single server (vertical scaling)</td><td>High-speed data (real-time streams)</td></tr>
 <tr><td>Moderate data size (MBs – GBs)</td><td>Multiple data types (structured, semi-structured, unstructured)</td></tr>
 <tr><td>Batch processing (periodic updates)</td><td>Distributed storage and processing (horizontal scaling)</td></tr>
 <tr><td>Lower complexity and cost (for small data)</td><td>High availability and fault tolerance</td></tr>
 <tr><td></td><td>Real-time analytics and machine learning</td></tr></table>
 <p>التقليدي لسه ممتاز في التطبيقات العادية: <span class="en">payroll</span>، سجلات الطلبة، المخزون. بس <strong>مش كفاية</strong> لتحديات الداتا النهارده.</p>
 <h3>Emergence of Big Data Technologies</h3>
 <table><tr><th>التحدي</th><th>معناه</th></tr>
 <tr><td class="en">Too Much Data</td><td>الحجم أكبر من الأنظمة التقليدية</td></tr>
 <tr><td class="en">Too Fast</td><td>توليد ومعالجة بسرعة عالية</td></tr>
 <tr><td class="en">Too Many Formats</td><td>structured و semi و unstructured</td></tr>
 <tr><td class="en">Poor Data Quality</td><td>داتا ناقصة ومتناقضة وفيها noise</td></tr>
 <tr><td class="en">Need for Business Value</td><td>الداتا لازم تطلّع insights مفيدة</td></tr></table>
 <p><strong>Technologies Developed</strong>: <span class="en">Hadoop</span> (distributed computing)، <span class="en">HDFS</span> (distributed storage)، <span class="en">MapReduce</span> (parallel processing)، <span class="en">Apache Spark</span> (fast in-memory processing)، <span class="en">NoSQL Databases</span> (flexible data storage)، <span class="en">Cloud Analytics</span> (scalable platforms).</p>
 <p><strong>Key Insight</strong>: الـ 5Vs بتشرح ليه التكنولوجيات دي مطلوبة وإزاي بتحل التحديات الحديثة. <em>New challenges require new technologies.</em></p>`,
 example:"سجل مرتبات شركة فيها ٥٠٠ موظف: MySQL على سيرفر واحد أكتر من كفاية. سجل كل حركة لكل عميل على تطبيق بنك فيه ١٠ مليون مستخدم لحظة بلحظة: ده محتاج distributed storage و real-time processing.",
 mistake:"افتكار إن المحاضرة بتقول الـ databases التقليدية خلاص ماتت. السلايد بيقول Works well for traditional business applications. المشكلة إنها مش كفاية للـ Big Data بس.",
 linkback:"التحديات الخمسة (Too Much, Too Fast, Too Many Formats, Poor Quality, Need for Value) هي الـ 5Vs بالترتيب، وجملة Lecture 00 كانت Too Much + Too Fast + Too Different.",
 q:{text:"أنهي واحدة من دول خاصية للـ Traditional Databases حسب السلايد؟",opts:["Horizontal scaling","Real-time streams","Batch processing (periodic updates)","Multiple data types"],correct:2,why:"التقليدي: structured، single server (vertical)، MBs–GBs، batch processing، lower complexity. الباقي طلبات الـ Big Data."}},

{id:"p4",title:"الـ 5Vs، والتطور من 3Vs",
 idea:"الموديل الأصلي كان 3Vs (Volume, Velocity, Variety) عن الحجم والسرعة والتنوع. اتوسّع لـ 5Vs بإضافة Veracity و Value لأن الداتا الكبيرة مش مفيدة لو مش موثوقة وما بتعملش قيمة.",
 body:`<table><tr><th>V</th><th>السؤال</th><th>المعنى</th></tr>
 <tr><td class="en">Volume</td><td>How much data?</td><td>Massive amounts of data</td></tr>
 <tr><td class="en">Velocity</td><td>How fast?</td><td>High-speed data generation and processing</td></tr>
 <tr><td class="en">Variety</td><td>What types of data?</td><td>Different formats and sources</td></tr>
 <tr><td class="en">Veracity</td><td>Can we trust the data?</td><td>Data quality and reliability</td></tr>
 <tr><td class="en">Value</td><td>What useful outcomes?</td><td>Turn data into insights and real-world value</td></tr></table>
 <h3>Evolution from 3Vs to 5Vs</h3>
 <ul><li><strong>The Original 3Vs</strong>: <span class="en">Volume, Velocity, Variety</span>. ركزت على الحجم والسرعة والتنوع، وساعدت توضح التحديات التقنية الأساسية.</li>
 <li><strong>Why Expand?</strong>
  <ul><li>جودة الداتا بقت مشكلة كبيرة (<span class="en">Data quality issues became critical</span>).</li>
  <li>الداتا الكبيرة مش دايماً مفيدة (<span class="en">Large datasets are not always useful</span>).</li>
  <li>المؤسسات محتاجة نتايج تتقاس (<span class="en">measurable value</span>).</li>
  <li>الـ Big Data مفيدة بس لما تكون <span class="en">trustworthy</span> وتعمل <span class="en">value</span>.</li></ul></li>
 <li><strong>The Extended 5Vs</strong>: ضافت <span class="en">Veracity</span> (Quality) و<span class="en">Value</span> (Insights)، فالموديل بقى عملي أكتر ومرتبط باحتياجات الواقع.</li></ul>
 <div class="box idea"><strong>Key Insight</strong>: Big Data is not just about big data, it is about <strong>better data and real value</strong>. التطور من 3Vs لـ 5Vs بيعكس النقلة من التعامل مع الداتا لصناعة <strong>trust and value</strong> منها.</div>
 <h3>صنّف: أنهي V؟</h3>
 <div class="drill" data-drill="vs"></div>`,
 example:"مستشفى عندها ١٠ مليون سجل (Volume كبير) بيتحدّثوا كل دقيقة (Velocity) وفيهم صور أشعة ونصوص (Variety). بس لو نص السجلات أعمار المرضى فيها غلط، والتحليل مطلّعش أي قرار يحسّن العلاج، يبقى كل ده مالوش لازمة. عشان كده اتضافت Veracity و Value.",
 mistake:"Lecture 00 قالت 4 Vs والرابعة Variability. المحاضرة دي (Lecture 2) بتقول 5Vs: Volume, Velocity, Variety, <strong>Veracity, Value</strong>. والـ 3Vs الأصلية هي Volume و Velocity و Variety، مش Value.",
 linkback:"Lecture −1 كانت بتشرح نفس الـ 5Vs. هنا الإضافة الجديدة هي قصة التطور: ليه الـ 3Vs بقوا 5.",
 q:{text:"إيه الـ Vs اللي اتضافوا للـ 3Vs الأصلية؟",opts:["Volume و Velocity","Veracity و Value","Variety و Variability","Value و Velocity"],correct:1,why:"الأصلية: Volume, Velocity, Variety. المضافة: Veracity (Quality) و Value (Insights)."}},

{id:"p5",title:"1. Volume: حجم الداتا",
 idea:"Volume هو الكمية الضخمة من الداتا اللي بتتولد وتتخزن وتتعالج. هو أساس الـ Big Data وسبب أساسي للـ distributed computing.",
 body:`<p><strong>Definition</strong>: <span class="en">Volume refers to the massive amount of data generated, stored and processed.</span></p>
 <h3>Common Units</h3>
 <table><tr><th>GB</th><th>TB</th><th>PB</th><th>EB</th><th>ZB</th></tr>
 <tr><td>10<sup>9</sup></td><td>10<sup>12</sup></td><td>10<sup>15</sup></td><td>10<sup>18</sup></td><td>10<sup>21</sup></td></tr></table>
 <p>(والسلايد التاني بيبدأ من Kilobyte 10<sup>3</sup> و Megabyte 10<sup>6</sup>.) أحجام الداتا بتكبر من gigabytes لـ petabytes وأكتر.</p>
 <h3>Characteristics</h3>
 <ul><li>أحجام ضخمة جداً (GB → TB → PB → EB).</li><li><span class="en">Continuous growth</span>.</li><li>بتتخزن لفترات طويلة.</li><li>محتاجة <span class="en">distributed storage</span> و scalable storage and processing.</li></ul>
 <h3>Examples</h3>
 <p>Video streaming (YouTube) · Satellite images (Earth observation) · IoT sensor data (smart cities) · Healthcare records · Social media posts · Financial transactions.</p>
 <h3>Engineering Implications</h3>
 <ul><li>الأنظمة التقليدية مش قادرة على داتا كبيرة جداً.</li><li>محتاج <span class="en">distributed storage</span> و<span class="en">parallel processing</span>.</li><li>محتاج حلول scalable وبتكلفة معقولة.</li></ul>
 <p><strong>Think About It</strong>: <span class="en">Can a single computer store and process petabytes of data?</span> <strong>No!</strong></p>
 <p><strong>Key Insight</strong>: الحجم الضخم أكبر من قدرة الأنظمة التقليدية، فمحتاجين distributed storage و parallel processing زي <span class="en">Hadoop</span> و<span class="en">HDFS</span>.</p>`,
 example:"هارد اللابتوب بتاعك غالباً 1 TB. Petabyte = 1000 TB، يعني ألف لابتوب مليانين. مستحيل جهاز واحد يشيلها، فلازم تتوزع.",
 mistake:"السلايد هنا بيستخدم وحدات عشرية (GB = 10^9)، و Lecture −1 قالت 2^30 = 1,073,741,824 بالظبط. الاتنين صح: 10^9 هو التقريب و 2^30 هو الرقم الثنائي. لو السؤال من المحاضرة دي اكتب 10^9.",
 linkback:"الحل اللي السلايد بيشاور عليه (Hadoop و HDFS) هو نفس اللي شرحناه في Lecture −1: تقسيم الملفات لـ blocks على cluster.",
 q:{text:"حسب السلايد، ZB تساوي تقريباً:",opts:["10^15 bytes","10^18 bytes","10^21 bytes","10^24 bytes"],correct:2,why:"GB 10^9 · TB 10^12 · PB 10^15 · EB 10^18 · ZB 10^21."}},

{id:"p6",title:"2. Velocity: سرعة الداتا",
 idea:"Velocity هي السرعة اللي الداتا بتتولد وتتنقل وتتعالج بيها. بتحوّل الـ Big Data من سجلات تاريخية لـ insights وقرارات real-time.",
 body:`<p><strong>Definition</strong>: <span class="en">Velocity refers to the speed at which data is generated, transmitted, and processed.</span> (Data in Motion: Generated. Transmitted. Processed. Continuously.)</p>
 <h3>Characteristics</h3>
 <ul><li><span class="en">Real-time data generation</span> / high-speed generation</li><li><span class="en">Continuous data streams</span></li><li><span class="en">Low-latency processing</span></li><li><span class="en">High data throughput</span>: كميات كبيرة في وقت قصير</li></ul>
 <h3>Examples of High-Velocity Data</h3>
 <p>Vehicle GPS data (m/second) · Online transactions (thousands per second) · Video streams (real-time) · Sensor networks (continuous) · Social media feeds (posts per second) · Stock markets (trades in milliseconds) · Healthcare (patient monitoring continuously).</p>
 <h3>Engineering Implications</h3>
 <ul><li>محتاج <span class="en">real-time processing</span> و<span class="en">stream processing frameworks</span>.</li><li>معماريات <span class="en">low-latency</span>.</li><li>أنظمة scalable و <span class="en">fault-tolerant</span>.</li></ul>
 <h3>Key Technologies</h3>
 <p><span class="en">Apache Kafka</span> · <span class="en">Spark Streaming</span> · <span class="en">Flink</span> · <span class="en">Cloud Streaming Services</span>.</p>
 <p><strong>Key Insight</strong>: الداتا عالية السرعة محتاجة تكنولوجيات <span class="en">stream processing</span> زي <span class="en">Apache Spark</span> عشان تحليل real-time وقرار فوري.</p>`,
 example:"تطبيق البنك بيكتشف إن كارتك اتسحب منه في القاهرة وبعدها بدقيقتين في دبي، فيوقف الكارت فوراً. لو التحليل كان batch آخر اليوم، الفلوس كانت راحت.",
 mistake:"الخلط بين batch و stream. الـ Traditional DB في الجزء 3 كانت batch processing (تحديثات دورية). الـ Velocity بتطلب stream: معالجة الداتا وهي جاية، مش تخزينها وتستناها.",
 linkback:"في الجزء اللي فات: Velocity = How fast. هنا التفاصيل، والتكنولوجيات (Kafka, Spark Streaming) هي الرد على تحدي Too Fast.",
 q:{text:"أنهي تكنولوجيا من دول من Key Technologies للـ Velocity في السلايد؟",opts:["MongoDB","Apache Kafka","Power BI","MySQL"],correct:1,why:"Key Technologies للـ Velocity: Apache Kafka و Spark Streaming و Flink و Cloud Streaming Services."}},

{id:"p7",title:"أمثلة Velocity: المدينة الذكية و Uber",
 idea:"في المدينة الذكية، الداتا بتتولد كل ثانية من مصادر كتير، ولازم تتجمع وتتعالج وتتحول لقرار (زي تعديل إشارات المرور) في نفس اللحظة.",
 body:`<h3>Real-Time Traffic Data in a Smart City</h3>
 <table><tr><th>المصدر</th><th>المعدل</th></tr>
 <tr><td class="en">Traffic Cameras</td><td>~2 GB/hour (video streams)</td></tr>
 <tr><td class="en">Road Sensors</td><td>~1000 records/second (vehicle count, speed)</td></tr>
 <tr><td class="en">Vehicle GPS</td><td>~10 records/second (location, movement)</td></tr>
 <tr><td class="en">Public Transport</td><td>~5 records/second (bus locations)</td></tr>
 <tr><td class="en">Mobile Apps</td><td>~100 records/second (user reports)</td></tr></table>
 <p><strong>Key Numbers (Example City)</strong>: 10,000+ sensor records per second · 5,000 HD cameras (continuous video) · 100,000 vehicles (GPS updates).</p>
 <p><strong>From Data to Real-Time Insights</strong>: <span class="en">Collect</span> (من مصادر كتير) ← <span class="en">Process</span> (تحليل real-time، مثلاً Spark) ← <span class="en">Detect</span> (أنماط المرور والزحمة) ← <span class="en">Respond</span> (تعديل الإشارات، تنبيهات) ← <span class="en">Value</span> (مرور أسلس، مدن أأمن).</p>
 <p><strong>Engineering Challenge</strong>: معدل داتا عالي جداً، low latency، real-time processing، وبنية scalable و fault-tolerant. <strong>Technologies</strong>: Apache Kafka، Spark Streaming، Flink، Cloud Streaming.</p>
 <h3>Velocity Example: Uber</h3>
 <ul><li><strong>Context</strong>: Uber بتعالج داتا باستمرار من الركاب والسواقين وشبكة الطرق عشان توفّق الرحلات، وتحسّن الطرق، وتتوقع وقت الوصول.</li>
 <li><strong>Dominant V</strong>: <span class="en">Velocity</span>: الداتا بتتولد وتتعالج real-time (ride requests كل ثانية، GPS updates، أماكن السواقين، حالة المرور).</li>
 <li><strong>Engineering Challenges</strong>: high-speed streams، low-latency، بنية scalable، قرارات real-time.</li>
 <li><strong>Business Value</strong>: انتظار أقل، تخطيط أكفأ للطرق، تجربة مستخدم أحسن، كفاءة تشغيل أعلى.</li></ul>`,
 example:"لو حادثة حصلت على الدائري، الحساسات بتلاحظ السرعة وقعت لـ 5 كم/س، الكاميرا بتأكد، النظام يغيّر الإشارات على المداخل ويبعت تنبيه لتطبيقات الخرايط. كل ده لازم يحصل في ثواني، مش بكرة الصبح.",
 mistake:"افتكار إن Uber مثال على Volume بس عشان الداتا كتير. السلايد صريح: <strong>Dominant V: Velocity</strong>، لأن القيمة كلها في إن القرار (مين يوصل الراكب) بيتاخد لحظياً.",
 linkback:"خطوات Collect ← Process ← Detect ← Respond ← Value هي نسخة real-time من مراحل الـ analytics اللي شفناها في Lecture −1.",
 q:{text:"حسب سلايد Uber، الـ Dominant V هو:",opts:["Volume","Velocity","Variety","Veracity"],correct:1,why:"Dominant V: Velocity. Data is generated and processed in real time."}},

{id:"p8",title:"3. Variety: أنواع الداتا",
 idea:"Variety هي إن الداتا بتيجي بأشكال كتير: structured و semi-structured و unstructured. بتزوّد التعقيد، بس كمان بتفتح فرص.",
 body:`<table><tr><th></th><th>Structured</th><th>Semi-Structured</th><th>Unstructured</th></tr>
 <tr><td>الوصف</td><td>Well-organized and easy to manage. Fixed schema، rows and columns، easy to query</td><td>Some structure, flexible format. Flexible schema، self-describing format</td><td>No fixed format. No predefined structure، صعبة في التخزين والتحليل، محتاجة أدوات متخصصة</td></tr>
 <tr><td>الشكل</td><td>Tables</td><td>JSON / XML (key-value pairs)</td><td>Images, videos, audio, text, social media</td></tr>
 <tr><td>أمثلة</td><td>Student records, transactions, payroll, inventory</td><td>JSON, XML, log files, API data, sensor data</td><td>Images, videos, audio, emails, social media, PDFs</td></tr></table>
 <p>مثال الـ JSON في السلايد:</p>
 <pre><code>{ "id": "001", "name": "Ali", "age": 20,
  "city": "London", "courses": ["AI", "Data Science"] }</code></pre>
 <p>لاحظ: <code>courses</code> قايمة جوه الـ record، وده مستحيل في عمود واحد في جدول عادي. ده الـ \"some structure\".</p>
 <p><strong>Real-World Data Sources</strong>: CCTV Cameras (video)، Mobile Devices (app data)، IoT Sensors، Social Media، Healthcare Systems، Satellites، E-commerce.</p>
 <p><strong>The Bigger Picture</strong>: Structured + Semi-Structured + Unstructured → <span class="en">Integrated Data for Deeper Insights</span>.</p>
 <p><strong>Key Takeaway</strong>: Variety بتزود تعقيد إدارة الداتا، بس كمان بتعمل فرص جديدة للابتكار. <em>Variety makes data more complex, but also more valuable.</em></p>`,
 example:"ملف مريض: بياناته الشخصية في جدول (structured)، نتايج التحاليل جاية من جهاز المعمل كـ JSON (semi)، وصورة الأشعة وملاحظات الدكتور المكتوبة (unstructured). علشان تفهم حالته لازم تدمج التلاتة.",
 mistake:"افتكار إن log files حاجة unstructured عشان نص. السلايد بيحط log files و sensor data و API data تحت Semi-Structured، لأن ليها شكل ثابت جزئياً (timestamp، level، message).",
 linkback:"نفس التلات أنواع اللي في Lecture −1. الجديد هنا التركيز على إن التنوع ده بيخلي الدمج (integration) هو التحدي الأكبر.",
 q:{text:"حسب سلايد Variety، الـ log files تحت أنهي نوع؟",opts:["Structured","Semi-Structured","Unstructured","مش داتا"],correct:1,why:"Semi-Structured examples: JSON, XML, log files, API data, sensor data."}},

{id:"p9",title:"Variety: الـ Unstructured وتحديات الدمج",
 idea:"80–90% من داتا العالم unstructured. التحدي الأكبر هو دمج المصادر المختلفة، والحلول: NoSQL و Data Lakes و Pipelines و Distributed Computing.",
 body:`<h3>Unstructured Data: Data Without a Fixed Format</h3>
 <p>الـ <span class="en">Unstructured data</span> هي داتا من غير شكل أو schema محددة، ومش بتدخل في صفوف وأعمدة تقليدية.</p>
 <ul><li><strong>Key Characteristics</strong>: no fixed structure، variety of formats، difficult to store and manage، محتاجة advanced tools للمعالجة والتحليل.</li>
 <li><strong>Growth Trend</strong>: <strong>80–90%</strong> من داتا العالم unstructured.</li>
 <li><strong>أمثلة</strong>: Videos (CCTV)، Images (photos, satellite, medical)، Audio، Text (documents, emails, reports)، Social Media، Web Content، Medical Records، IoT and Sensor Data، PDFs و handwritten notes.</li>
 <li><strong>Challenges</strong>: صعبة في التخزين والفهرسة، معقدة في البحث والتحليل، محتاجة storage كبير، ومحتاجة أدوات متخصصة و AI/ML.</li>
 <li><strong>Real-World Example</strong>: Netflix بتعالج داتا unstructured (فيديوهات، ريفيوهات، clickstream) عشان توصيات مخصوصة.</li></ul>
 <h3>Challenges and Engineering Solutions</h3>
 <table><tr><th>Key Challenges</th><th>Engineering Solutions</th></tr>
 <tr><td>Data Integration (مصادر وأشكال مختلفة)</td><td>NoSQL Databases (flexible data models)</td></tr>
 <tr><td>Storage Management (structured و unstructured)</td><td>Data Lakes (store all data types)</td></tr>
 <tr><td>Data Transformation (تحويل وتنضيف)</td><td>Data Engineering Pipelines (ingest, transform, integrate)</td></tr>
 <tr><td>Schema Flexibility (داتا بتتغير)</td><td>Cloud Platforms (scalable storage and processing)</td></tr>
 <tr><td>Scalability</td><td>Distributed Computing (Hadoop, Spark)</td></tr>
 <tr><td>Security and Governance</td><td>Data Governance (quality, security, compliance)</td></tr></table>
 <p>الرسمة: Databases و Files (CSV, Excel) و APIs (JSON, XML) و Images و Videos و IoT Sensors (streaming) ← <span class="en">Data Integration and Processing (ETL / ELT / Streaming)</span> ← <span class="en">Unified Data Platform (Data Lake / Data Warehouse)</span> ← Analytics، Machine Learning، Business Intelligence، Applications.</p>
 <p><strong>Technologies for Data Variety</strong>: Hadoop، HDFS، Apache Spark، <span class="en">MongoDB</span> (document)، <span class="en">Cassandra</span> (wide-column)، <span class="en">Redis</span> (key-value)، Cloud Platforms (AWS, Azure, GCP).</p>`,
 example:"شركة اتصالات عايزة تفهم ليه العملاء بيمشوا: فواتير في Oracle، شكاوى مكالمات صوتية، تويتات، و logs الشبكة. كل واحدة في مكان وبشكل. الـ Data Lake بيحطهم كلهم في مكان واحد، والـ pipeline بينضف ويوحّد، وبعدين ML يتوقع مين هيمشي.",
 mistake:"افتكار إن Data Lake و Data Warehouse نفس الحاجة. الـ Data Lake بيخزن كل الأنواع زي ما هي (Store all data types)، وده قريب من الـ Schema-on-Read في Lecture 00. الـ Warehouse عادة structured ومنظّم.",
 linkback:"Schema Flexibility هنا هي نفس مشكلة Schema Rigidity في Lecture 00، و NoSQL (MongoDB) هو اللي هتتدرب عليه في Lab 06.",
 q:{text:"حسب المحاضرة، نسبة الداتا الـ unstructured في العالم حوالي:",opts:["10–20%","40–50%","80–90%","100%"],correct:2,why:"Growth Trend: 80–90% of the world's data is unstructured."}},

{id:"p10",title:"4. Veracity: جودة الداتا والثقة فيها",
 idea:"Veracity هي دقة الداتا ومصداقيتها وموثوقيتها. مش كل داتا صح أو كاملة أو متسقة، و Garbage In → Garbage Out.",
 body:`<p><strong>What is Veracity?</strong> <span class="en">Veracity refers to the accuracy, trustworthiness and reliability of data.</span> مش كل الداتا صح أو نضيفة أو متسقة.</p>
 <h3>Common Data Quality Issues</h3>
 <table><tr><th>المشكلة</th><th>معناها</th></tr>
 <tr><td class="en">Missing Data</td><td>قيم مهمة مش موجودة</td></tr>
 <tr><td class="en">Duplicate Records</td><td>نفس الداتا متكررة</td></tr>
 <tr><td class="en">Incorrect or Noisy Data</td><td>أخطاء، outliers، أعطال حساسات</td></tr>
 <tr><td class="en">Inconsistency</td><td>أشكال مختلفة أو داتا متعارضة</td></tr>
 <tr><td class="en">Bias</td><td>الداتا مش ممثلة للواقع</td></tr></table>
 <h3>Real-World Examples (من السلايد)</h3>
 <ul><li><strong>-300°C</strong>: invalid sensor reading (مستحيل فيزيائياً، أقل من الصفر المطلق −273°C).</li>
 <li><strong>Age: 250</strong>: impossible values.</li>
 <li>Duplicate user records.</li>
 <li><strong>01/12/2024</strong> مقابل <strong>12/01/2024</strong>: inconsistent data formats (يوم/شهر ولا شهر/يوم؟).</li>
 <li>Noisy image data.</li></ul>
 <p><strong>The Impact of Poor Data Quality</strong>: <span class="en">Garbage In → Processing and Analytics → Garbage Out</span>: داتا وحشة بتطلّع قرارات غلط.</p>
 <h3>Engineering Solutions</h3>
 <p><span class="en">Data Cleaning</span> (شيل الأخطاء والتكرار) · <span class="en">Data Validation</span> (التأكد من الدقة والقواعد) · <span class="en">Data Governance</span> (معايير وسياسات) · <span class="en">Data Quality Monitoring</span> (اكتشاف المشاكل باستمرار) · <span class="en">Metadata and Lineage</span> (تتبع مصدر الداتا وتاريخها).</p>
 <p><strong>Why Veracity Matters?</strong> تحليلات موثوقة، قرارات أحسن، ثقة أعلى في الداتا، ومخاطر وتكلفة أقل.</p>`,
 example:"لو موديل بيتوقع الزحمة واتدرب على داتا حساس عطلان بيقول السرعة 0 طول اليوم، هيفتكر الطريق ده مقفول دايماً ويبعد العربيات عنه. Garbage In → Garbage Out.",
 mistake:"افتكار إن الـ Bias مش مشكلة Veracity عشان الأرقام نفسها صح. السلايد حاطه صراحةً في Common Data Quality Issues: الداتا ممكن تبقى دقيقة بس مش ممثلة للواقع (مثلاً استبيان على الشباب بس).",
 linkback:"Lab 02 في Lecture 00 (Data Cleaning) هدفه بالظبط تحديات الـ Veracity، والمشكلة دي هي Poor Data Quality في تحديات الجزء 3.",
 q:{text:"قراءة حساس بتقول -300°C. دي أنهي نوع من مشاكل الجودة؟",opts:["Duplicate Records","Incorrect or Noisy Data","Bias","Missing Data"],correct:1,why:"قيمة مستحيلة من حساس = Invalid sensor reading، تحت Incorrect or Noisy Data (errors, outliers, sensor faults)."}},

{id:"p11",title:"5. Value: تحويل الداتا لنتايج مفيدة",
 idea:"Value هي قدرة الداتا تطلّع insights وحلول ومنافع تتقاس. الداتا لوحدها مالهاش قيمة، القيمة بتيجي من استخدامها.",
 body:`<p><strong>What is Value?</strong> <span class="en">Value is the ability of data to generate useful insights, solutions and measurable benefits.</span></p>
 <div class="box idea"><strong>Data itself has no value. Value comes from how we use it.</strong></div>
 <h3>From Data to Value</h3>
 <p><span class="en">Data</span> (raw facts) ← <span class="en">Information</span> (organized data) ← <span class="en">Knowledge</span> (meaningful insights) ← <span class="en">Decision</span> (action and strategy) ← <span class="en">Value</span> (real-world benefits)</p>
 <h3>هرم Creating Value from Data (من تحت لفوق)</h3>
 <table><tr><th>المستوى</th><th>المعنى</th></tr>
 <tr><td class="en">Business Value</td><td>Better decisions, higher efficiency, competitive advantage</td></tr>
 <tr><td class="en">Decision</td><td>Choose the best action</td></tr>
 <tr><td class="en">Knowledge</td><td>Understand patterns and trends</td></tr>
 <tr><td class="en">Analytics</td><td>Analyse data to find insights</td></tr>
 <tr><td class="en">Information</td><td>Processed data with meaning</td></tr>
 <tr><td class="en">Raw Data</td><td>Unprocessed facts and figures</td></tr></table>
 <h3>Value in Numbers</h3>
 <ul><li><strong>20%</strong> higher revenue (typical for data-driven companies)</li><li><strong>30%</strong> cost reduction (through predictive analytics)</li><li><strong>40%</strong> better customer satisfaction (with personalized services)</li></ul>
 <h3>Real-World Examples</h3>
 <p>Netflix (personalized content → higher retention) · Amazon (demand prediction / predictive inventory → reduced costs) · Google (better search results) · Healthcare (early disease detection) · Smart Cities (traffic optimization) · Banking &amp; FinTech (fraud detection) · Uber (efficient ride matching) · Environmental (climate monitoring).</p>
 <table><tr><th>Business Value</th><th>Engineering Value</th></tr>
 <tr><td>Increased revenue · Cost savings · Better customer satisfaction · Competitive advantage</td><td>Optimized system performance · Predictive maintenance · Efficient resource utilization · Innovation and new applications</td></tr></table>
 <p><strong>Challenges in Achieving Value</strong>: تحديد use cases مفيدة، التعامل مع داتا كبيرة ومعقدة، ضمان جودة الداتا، دمج مصادر كتير، وقياس الأثر الحقيقي.</p>`,
 example:"سوبرماركت عنده سجل كل فاتورة من ٥ سنين على هارد. طول ما هو متخزن بس، ده تكلفة (كهربا وتخزين). لما يحلله ويكتشف إن الناس بتشتري التمر في رمضان بدري أسبوعين عن المتوقع، فيطلب البضاعة بدري ويبيع أكتر، هنا بس الداتا بقى ليها Value.",
 mistake:"افتكار إن الـ Value بتيجي أوتوماتيك مع الحجم الكبير. سؤال النقاش في آخر المحاضرة: Can high-quality data still have low value? أيوه: داتا دقيقة جداً بس محدش بيستخدمها في قرار مالهاش value.",
 linkback:"الهرم هنا امتداد لسلسلة Data → Information → Knowledge في Recap أول المحاضرة، بس كمّلها لـ Decision و Value.",
 q:{text:"في هرم Creating Value from Data، أعلى مستوى هو:",opts:["Analytics","Knowledge","Decision","Business Value"],correct:3,why:"من تحت لفوق: Raw Data ← Information ← Analytics ← Knowledge ← Decision ← Business Value."}},

{id:"p12",title:"الـ 5Vs بتشكّل تصميم النظام",
 idea:"كل V بيفرض متطلبات هندسية، والمتطلبات بتحدد التكنولوجيا: Volume → Hadoop/HDFS، Velocity → Spark Streaming/Kafka، Variety → NoSQL، Veracity → Data Engineering، Value → Analytics/AI.",
 body:`<table><tr><th>V</th><th>Design Implications</th><th>Key Technologies</th></tr>
 <tr><td class="en">Volume</td><td>Distributed storage · Horizontal scalability · Fault tolerance</td><td class="en">Hadoop, HDFS</td></tr>
 <tr><td class="en">Velocity</td><td>Real-time processing · Low latency · Stream architecture</td><td class="en">Apache Spark (Streaming), Kafka</td></tr>
 <tr><td class="en">Variety</td><td>Flexible data models · Data integration · Schema-on-read</td><td class="en">MongoDB, Cassandra</td></tr>
 <tr><td class="en">Veracity</td><td>Data quality checks · Data validation · Data governance</td><td class="en">ETL / ELT Pipelines, Data Governance Tools</td></tr>
 <tr><td class="en">Value</td><td>Analytics platforms · Machine learning · Scalable infrastructure</td><td class="en">Cloud Platforms (AWS, Azure, GCP), AI &amp; Analytics</td></tr></table>
 <h3>The Technology Roadmap</h3>
 <p>كل V بيعمل تحدي، وكل تحدي بيوصّل لتكنولوجيا: <span class="en">5Vs → Technologies → Real-World Impact</span>.</p>
 <ul><li>Volume → Massive storage, scalable architecture, fault tolerance → <strong>Hadoop &amp; HDFS</strong> (distributed storage for large data)</li>
 <li>Velocity → Real-time processing, low latency, high throughput → <strong>Apache Spark</strong> (fast and real-time processing)</li>
 <li>Variety → Flexible data models, data integration, multi-format support → <strong>NoSQL Databases</strong></li>
 <li>Veracity → Data quality management, validation and cleansing, governance and security → <strong>Data Engineering</strong> (ETL pipelines, data governance)</li>
 <li>Value → Analytics and AI, actionable insights, business value → <strong>Cloud Analytics &amp; AI</strong></li></ul>
 <p><em>The 5Vs don't just describe data, they guide the technologies that power a smarter world.</em></p>`,
 example:"لو بتصمم نظام لمراقبة مرضى العناية المركزة: Velocity عالي جداً (نبض كل ثانية) فمحتاج Kafka و Spark Streaming. Veracity حرج (قراءة غلط ممكن تقتل) فمحتاج validation قوي. لكن Volume مش ضخم. يبقى التصميم يركز على السرعة والجودة مش التخزين.",
 mistake:"حفظ الجدول على إنه \"كل V ليه تكنولوجيا واحدة\". Spark مثلاً بيظهر تحت Velocity بس كمان تحت Variety و Volume في سلايدات تانية. الفكرة الصح: الـ V الأهم في مشكلتك بيحدد أولوياتك في التصميم.",
 linkback:"Schema-on-read تحت Variety هو نفس مفهوم Lecture 00، و Hadoop/HDFS تحت Volume هو حل Lecture −1.",
 q:{text:"حسب سلايد How the 5Vs Influence System Design، Schema-on-read من Design Implications بتاع أنهي V؟",opts:["Volume","Velocity","Variety","Value"],correct:2,why:"Variety: Flexible data models · Data integration · Schema-on-read، وتكنولوجياتها MongoDB و Cassandra."}},

{id:"p13",title:"الـ 5Vs في الصناعات المختلفة",
 idea:"الـ 5Vs موجودة في كل صناعة، بس الـ V المسيطر بيختلف: Uber سرعة، Netflix تنوع وقيمة، البنوك سرعة وجودة لكشف الاحتيال.",
 body:`<table><tr><th>الشركة / المجال</th><th>التحدي</th><th>القيمة</th><th>التكنولوجيا</th></tr>
 <tr><td class="en">Google</td><td>فهرسة ومعالجة داتا ضخمة بسرعة</td><td>نتايج بحث سريعة ومفيدة</td><td class="en">BigTable, MapReduce, Spark</td></tr>
 <tr><td class="en">Amazon</td><td>توصيات شخصية وإدارة مخزون</td><td>مبيعات أعلى ورضا عملاء</td><td class="en">AWS, Spark, DynamoDB</td></tr>
 <tr><td class="en">Netflix</td><td>معالجة وتحليل داتا فيديو ضخمة</td><td>محتوى شخصي وولاء أعلى</td><td class="en">Apache Spark, Cassandra</td></tr>
 <tr><td class="en">Uber</td><td>تتبع real-time وتحسين الطرق</td><td>نقل أكفأ وتجربة أحسن</td><td class="en">Kafka, Spark Streaming, HBase</td></tr>
 <tr><td>Healthcare</td><td>دمج سجلات طبية متنوعة</td><td>تشخيص أحسن ونتايج مرضى أفضل</td><td class="en">Hadoop, Spark, NoSQL, AI/ML</td></tr>
 <tr><td>Smart Cities</td><td>إدارة داتا حساسات ضخمة real-time</td><td>زحمة أقل ومدن أذكى</td><td class="en">Hadoop, Spark, IoT Platforms</td></tr>
 <tr><td>Banking &amp; FinTech</td><td>كشف الاحتيال وتحليل المعاملات real-time</td><td>مخاطر أقل ومعاملات آمنة</td><td class="en">Spark, Kafka, Machine Learning</td></tr>
 <tr><td>Social Media</td><td>معالجة محتوى المستخدمين بحجم ضخم</td><td>تفاعل أعلى وإعلانات موجهة</td><td class="en">Hadoop, Spark, NoSQL, AI/ML</td></tr></table>
 <p>وكمان: Manufacturing (Industry 4.0: predictive maintenance)، Agriculture (Smart Farming)، Education (personalized learning)، Energy and Utilities، Telecommunications (5G)، Government، Media، Research and Science.</p>
 <p><strong>Key Takeaway</strong>: الـ 5Vs مش مقصورة على صناعة واحدة، موجودة في كل حتة، وفهمها بيساعدنا نصمم أنظمة أحسن ونطلّع قيمة أكبر.</p>`,
 example:"بنك بيكشف الاحتيال: لازم يقرر في أقل من ثانية لو المعاملة دي حرامي ولا لأ (Velocity)، ولو الداتا فيها أخطاء هيوقف كروت ناس بريئة (Veracity). عشان كده Kafka و Spark و ML.",
 mistake:"حفظ كل خانة في الجدول. اللي مهم تقدر تحدد الـ V الأهم من وصف المشكلة: real-time = Velocity، أنواع كتير = Variety، حجم ضخم = Volume، جودة = Veracity، أرباح/قرار = Value.",
 linkback:"Uber و Netflix ظهروا قبل كده (Uber كـ Velocity، Netflix في الـ Unstructured والـ Value). هنا الصورة الكاملة على الصناعات.",
 q:{text:"بنك عايز يكشف المعاملات الاحتيالية لحظة حدوثها. أنهي تكنولوجيات في السلايد؟",opts:["Hadoop و HDFS بس","Spark و Kafka و Machine Learning","Power BI و Excel","MySQL بس"],correct:1,why:"Banking & FinTech: Fraud detection and real-time transaction analysis، والتكنولوجيات Spark و Kafka و Machine Learning."}},

{id:"p14",title:"Case study وحسابات الـ Volume",
 idea:"500 كاميرا × 2 GB في اليوم = 1 TB يومياً، يعني 30 TB في الشهر و 365 TB في السنة. حسابات بسيطة بتوري ليه سيرفر واحد مش كفاية.",
 body:`<h3>Case Study: Smart City Traffic Analytics Platform</h3>
 <p><strong>Our Goal</strong>: تقليل الزحمة، تحسين الأمان، ومدينة أحسن للعيش. <strong>المصادر</strong>: Traffic Cameras، Road Sensors، GPS Data، Smart Parking، Mobile Apps، Weather Data، Social Media.</p>
 <table><tr><th>V</th><th>في الـ case study</th><th>التحدي</th></tr>
 <tr><td class="en">Volume</td><td>آلاف الكاميرات وملايين سجلات الحساسات</td><td>تخزين وإدارة داتا ضخمة</td></tr>
 <tr><td class="en">Velocity</td><td>تحديثات حساسات مستمرة، فيديو live، مكان العربيات لحظياً</td><td>low-latency و real-time analytics</td></tr>
 <tr><td class="en">Variety</td><td>Video، sensor data، GPS، text، images، JSON/API</td><td>دمج أشكال مختلفة</td></tr>
 <tr><td class="en">Veracity</td><td>أخطاء حساسات، داتا ناقصة، سجلات مكررة</td><td>داتا دقيقة وموثوقة</td></tr>
 <tr><td class="en">Value</td><td>إدارة مرور أحسن (-30% زحمة، +20% traffic flow، -25% انبعاثات)</td><td>تحويل الداتا لمنافع تتقاس</td></tr></table>
 <p><strong>Outcome</strong>: <span class="en">A More Efficient, Safe and Sustainable City</span>.</p>
 <h3>Worked Example: Calculating Data Volume</h3>
 <p><strong>Scenario</strong>: <strong>500</strong> كاميرا، كل كاميرا بتسجل فيديو HD طول اليوم بـ <strong>2 GB</strong> في اليوم.</p>
 <table><tr><th>الخطوة</th><th>الحساب</th><th>النتيجة</th></tr>
 <tr><td>1. Daily</td><td>500 × 2 GB = 1,000 GB</td><td><strong>1 TB per day</strong></td></tr>
 <tr><td>2. Monthly</td><td>1 TB × 30</td><td><strong>30 TB per month</strong></td></tr>
 <tr><td>3. Yearly</td><td>1 TB × 365</td><td><strong>365 TB per year</strong></td></tr>
 <tr><td>4. Growth</td><td>Year 1: 365 TB · Year 2: 730 TB · Year 3: 1.1 PB · Year 5: 1.8 PB</td><td>Rapid growth over time</td></tr></table>
 <p><strong>Storage Comparison</strong>: Traditional Server (limited storage، cannot scale easily، not cost-effective) مقابل Distributed Storage (Hadoop / HDFS: scalable، fault tolerant، handles large data).</p>
 <p><strong>Key Observations</strong>: الداتا بتكبر بسرعة جداً، سنة واحدة ممكن تطلّع مئات الـ TB، وسيرفر واحد مش قادر على الحجم ده. <em>A few GB per device per day can grow to hundreds of TB per year.</em></p>`,
 example:"جرّب بنفسك: لو المدينة زوّدت الكاميرات لـ 2,000 كاميرا بنفس 2 GB، يبقى اليوم 4 TB، والسنة 4 × 365 = 1,460 TB ≈ 1.46 PB في سنة واحدة.",
 mistake:"نسيان تحويل الوحدات: 1,000 GB = 1 TB (السلايد بيستخدم التحويل العشري). وخلي بالك إن الشهر في المثال 30 يوم والسنة 365، مش 12 × 30.",
 linkback:"ده تطبيق عملي على تعريف الـ Volume في الجزء 5: الحجم بيكبر continuously وبيتخزن لفترات طويلة، فمحتاج distributed storage.",
 q:{text:"1,000 كاميرا، كل واحدة 2 GB في اليوم. الحجم في اليوم؟",opts:["1 TB","2 TB","20 TB","2 PB"],correct:1,why:"1,000 × 2 GB = 2,000 GB = 2 TB في اليوم. (مثال السلايد 500 كاميرا = 1 TB.)"}},

{id:"p15",title:"حساب الـ Velocity",
 idea:"2 GB في اليوم لكل كاميرا = 2,000 MB ÷ 86,400 ثانية ≈ 0.023 MB/s. × 500 كاميرا ≈ 11.5 MB/s، يعني حوالي 690 MB كل دقيقة، بدون توقف.",
 body:`<h3>Worked Example: Velocity Calculation</h3>
 <p><strong>Given</strong>: 500 كاميرا · 2 GB لكل كاميرا في اليوم · 24 ساعة = <strong>86,400 ثانية</strong> · فيديو مستمر.</p>
 <table><tr><th>الخطوة</th><th>الحساب</th><th>النتيجة</th></tr>
 <tr><td>1. Per Camera Velocity</td><td>2 GB/day = 2,000 MB/day ÷ 86,400</td><td><strong>≈ 0.023 MB/s</strong> (per camera)</td></tr>
 <tr><td>2. Total for 500 Cameras</td><td>0.023 MB/s × 500</td><td><strong>≈ 11.5 MB/s</strong> (all cameras)</td></tr>
 <tr><td>3. Data Generated per Minute</td><td>11.5 MB/s × 60</td><td><strong>≈ 690 MB per minute</strong></td></tr></table>
 <p><strong>Data Flow</strong>: الكاميرات ← 11.5 MB/s ← Data Ingestion and Storage ← Storage / Processing / Analytics.</p>
 <h3>Key Takeaways</h3>
 <ul><li>داتا المرور بتتولد باستمرار.</li><li>الـ High-velocity data محتاجة real-time processing.</li><li>سيرفر واحد مش قادر على الداتا دي.</li><li>محتاجين distributed systems (زي Spark).</li></ul>
 <p><strong>Real-World Implication</strong>: الـ real-time processing بيخلي الاستجابة أسرع، والطرق أأمن، والمدن أذكى. <em>High velocity data requires stream processing technologies such as Apache Spark.</em></p>`,
 example:"11.5 MB/s زي إنك بتنزّل فيلم HD كل دقيقتين، ٢٤ ساعة في اليوم، كل يوم. ولازم مش بس تخزنه، لازم تحلله وهو بيوصل.",
 mistake:"القسمة على 24 بدل 86,400. Velocity بتتقاس في الثانية، فلازم تحوّل اليوم لثواني: 24 × 60 × 60 = 86,400. وكمان لازم تحوّل GB لـ MB الأول (×1000).",
 linkback:"الحسبة دي هي نفس سيناريو الـ Volume في الجزء اللي فات (500 كاميرا × 2 GB)، بس شايفينه من زاوية السرعة بدل الحجم الكلي.",
 q:{text:"لو الكاميرات بتطلّع 11.5 MB/s، كام MB في الدقيقة؟",opts:["11.5","115","690","41,400"],correct:2,why:"11.5 × 60 = 690 MB per minute."}},

{id:"p16",title:"المصطلحات والخطوة الجاية",
 idea:"الـ 5Vs بتشرح إيه اللي بيخلي الداتا Big وليه محتاجين تكنولوجيات جديدة. المحاضرات الجاية: Distributed Computing ← Hadoop ← HDFS ← MapReduce ← Spark ← NoSQL ← Cloud ← AI.",
 body:`<h3>Key Terms Review</h3>
 <table><tr><th>المصطلح</th><th>التعريف من السلايد</th></tr>
 <tr><td class="en">Big Data</td><td>Data that is too large, fast or complex for traditional systems.</td></tr>
 <tr><td class="en">Volume</td><td>The amount of data generated and stored.</td></tr>
 <tr><td class="en">Velocity</td><td>The speed at which data is generated and processed.</td></tr>
 <tr><td class="en">Variety</td><td>Different types and formats of data (structured, semi-structured, unstructured).</td></tr>
 <tr><td class="en">Veracity</td><td>The accuracy, quality and trustworthiness of data.</td></tr>
 <tr><td class="en">Value</td><td>The useful insights and benefits obtained from data.</td></tr>
 <tr><td class="en">Data Analytics</td><td>The process of analyzing data to discover patterns and generate insights.</td></tr>
 <tr><td class="en">Data Engineering</td><td>Designing and building systems to collect, store and process data.</td></tr>
 <tr><td class="en">Distributed Computing</td><td>Processing and storing data across multiple machines.</td></tr>
 <tr><td class="en">Data Governance</td><td>Managing data quality, security, privacy and compliance.</td></tr></table>
 <h3>Preparation for Future Lectures</h3>
 <p>الرحلة: 3. Distributed Computing ← 4. Hadoop Ecosystem ← 5. HDFS ← 6. MapReduce ← 7. Apache Spark ← 8. NoSQL Databases ← 9. Cloud Analytics ← 10. AI &amp; Analytics. والربط: Volume → HDFS, Hadoop · Velocity → Spark Streaming · Variety → NoSQL Databases · Veracity → Data Engineering · Value → Analytics &amp; AI.</p>
 <h3>Discussion and Reflection</h3>
 <ol><li>أنهي V في رأيك الأصعب على المهندسين؟ وليه؟</li>
 <li>ممكن داتا عالية الجودة يبقى ليها قيمة قليلة؟ اديني مثال.</li>
 <li>ليه الـ Volume لوحده مش كفاية لتعريف الـ Big Data؟ (Large Data ≠ Big Data)</li>
 <li>تختار أنهي تكنولوجيا للـ high-velocity streaming data؟ وليه؟</li>
 <li>الـ AI بيعتمد إزاي على جودة الـ Big Data؟</li>
 <li>المدن الذكية تقدر تستخدم الـ 5Vs إزاي لمستقبل أحسن؟</li></ol>
 <p><strong>Next Step</strong>: Laboratory Session، <span class="en">Lab 1: Exploring the Characteristics of Big Data (5Vs)</span>.</p>`,
 example:"إجابة سؤال 3: داتاسيت فيها مليار صف بس كلها أرقام structured نضيفة وبتتحدث مرة في الشهر، ممكن قاعدة بيانات كبيرة تشيلها. هي Large Data بس مش بالضرورة Big Data، لأن مفيش Velocity ولا Variety.",
 mistake:"الخلط بين Data Engineering و Data Analytics. الـ Engineering بيبني الأنظمة اللي بتجمع وتخزن وتعالج (الـ pipeline). الـ Analytics بيحلل الداتا عشان يطلع patterns و insights.",
 linkback:"ده ملخص المحاضرة كلها، والربط بين كل V والتكنولوجيا بتاعته هو نفس جدول System Design في الجزء 12.",
 q:{text:"\"Designing and building systems to collect, store and process data\" ده تعريف:",opts:["Data Analytics","Data Engineering","Data Governance","Distributed Computing"],correct:1,why:"Data Engineering: Designing and building systems to collect, store and process data."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"The problem: a smart city producing data everywhere",
 idea:"Modern organisations generate data at unprecedented rates, and traditional systems can't handle it efficiently. The lecture's question: what makes Big Data different?",
 body:`<h3>Recap from Lecture 1</h3>
 <p>Previously covered: What is Data? The difference between <span class="en">Information</span> and <span class="en">Knowledge</span>, <span class="en">Digital Transformation</span>, the <span class="en">Data Explosion</span>, <span class="en">Data-Driven Organizations</span>, and an introduction to Big Data. The chain: <span class="en">Data → Information → Knowledge</span>.</p>
 <p><strong>Key Conclusion</strong>: modern organisations generate data at unprecedented rates, creating challenges that traditional systems cannot handle efficiently.</p>
 <p><strong>Today's question</strong>: <span class="en">What characteristics make Big Data different, and why are traditional systems insufficient?</span> The answer: <span class="en">The 5Vs of Big Data</span>.</p>
 <h3>Engineering Problem: Smart City Traffic System</h3>
 <table><tr><th>Source</th><th>Count / type</th></tr>
 <tr><td class="en">Road sensors</td><td>50,000 sensors</td></tr>
 <tr><td class="en">Traffic cameras</td><td>5,000 cameras</td></tr>
 <tr><td class="en">Vehicle GPS data</td><td>100,000 vehicles</td></tr>
 <tr><td class="en">Smart parking systems</td><td>Real-time parking data</td></tr>
 <tr><td class="en">Mobile applications</td><td>User and location data</td></tr></table>
 <p><strong>Challenge</strong>: all these systems continuously generate data. Can a traditional database manage it efficiently? <strong>Discussion question</strong>: what challenges do you expect in storing and processing this data?</p>
 <p>The course's Learning Journey: Foundations (Lecture 1) → 5Vs (Lecture 2) → Distributed Computing → Hadoop &amp; HDFS → Spark → AI &amp; Analytics.</p>`,
 example:"One Cairo junction has 4 cameras and 20 sensors. Multiply that by thousands of junctions, then add the position of every Uber car and every bus every second. Nobody is logging that in an Excel sheet.",
 mistake:"Thinking the problem is only size. The smart city slide has cameras (video), sensors (numbers), GPS (locations) and apps (users): size, speed and different types at once. That is what the 5Vs explain.",
 linkback:"Lecture 00 showed why RDBMSs hit a ceiling. Here a real example (the smart city) shows those challenges in numbers.",
 q:{text:"According to the Recap slide, the correct chain is:",opts:["Knowledge → Information → Data","Data → Information → Knowledge","Information → Data → Knowledge","Data → Knowledge → Information"],correct:1,why:"Raw data, once organised, becomes Information; Information, once understood, becomes Knowledge."}},

{id:"p2",title:"The Data Explosion Problem",
 idea:"We generate more data than ever: from 2 zettabytes in 2010 to a forecast 181 ZB in 2030, and 90% of the world's data was created in the last two years.",
 body:`<h3>Global Data Growth (Zettabytes)</h3>
 <table><tr><th>Year</th><th>2010</th><th>2015</th><th>2020</th><th>2025</th><th>2030</th></tr>
 <tr><td>Volume</td><td>2 ZB</td><td>12 ZB</td><td>47 ZB</td><td>120 ZB</td><td><strong>181 ZB</strong></td></tr></table>
 <h3>Key Facts</h3>
 <ul><li><strong>90%</strong> of the world's data was created in the last 2 years.</li>
 <li><strong>2.5 quintillion bytes</strong> of data are created every day.</li>
 <li>Over <strong>5 billion</strong> internet users generate data daily.</li>
 <li>Data is generated from people, devices, systems and the environment, everywhere.</li></ul>
 <h3>Data Everywhere</h3>
 <p><span class="en">Mobile Devices</span> (calls, apps, location) · <span class="en">CCTV &amp; Video</span> · <span class="en">Vehicles</span> (GPS, sensors) · <span class="en">Online Shopping</span> (transactions, clicks) · <span class="en">Social Media</span> · <span class="en">Healthcare</span> · <span class="en">Industrial IoT</span> · <span class="en">Satellites &amp; Weather</span>.</p>
 <p>The question: <span class="en">Can traditional databases handle this data efficiently?</span> This is why we need <span class="en">Big Data technologies</span>.</p>`,
 example:"2.5 quintillion = 2.5 × 10^18 bytes = 2.5 exabytes a day. If each byte were a grain of rice, that rice would cover the whole of Egypt several metres deep, every day.",
 mistake:"Mixing up numbers between lectures. Lecture −1 said 44 ZB by 2020 (an older forecast); this curve says 47 ZB in 2020. If the question comes from this lecture, use its numbers: 181 ZB in 2030.",
 linkback:"The sources here (phones, cameras, vehicles, IoT) are the same as in the smart city from the previous part, at world scale.",
 q:{text:"According to the lecture, what share of the world's data was created in the last two years?",opts:["20%","50%","80%","90%"],correct:3,why:"Key Facts: 90% of the world's data was created in the last 2 years."}},

{id:"p3",title:"Why traditional databases struggle",
 idea:"Traditional databases were designed for a different era: structured data of MBs to GBs on one server. Modern needs are TBs to EBs, real-time, many types, and distributed.",
 body:`<table><tr><th>Traditional Databases (Designed for a Different Era)</th><th>Modern Big Data Requirements</th></tr>
 <tr><td>Structured data (tables, fixed schema)</td><td>Massive data size (TBs – PBs – EBs)</td></tr>
 <tr><td>Single server (vertical scaling)</td><td>High-speed data (real-time streams)</td></tr>
 <tr><td>Moderate data size (MBs – GBs)</td><td>Multiple data types (structured, semi-structured, unstructured)</td></tr>
 <tr><td>Batch processing (periodic updates)</td><td>Distributed storage and processing (horizontal scaling)</td></tr>
 <tr><td>Lower complexity and cost (for small data)</td><td>High availability and fault tolerance</td></tr>
 <tr><td></td><td>Real-time analytics and machine learning</td></tr></table>
 <p>Traditional databases still work well for traditional business applications: <span class="en">payroll</span>, student records, inventory. They are just <strong>not enough</strong> for today's data challenges.</p>
 <h3>Emergence of Big Data Technologies</h3>
 <table><tr><th>Challenge</th><th>Meaning</th></tr>
 <tr><td class="en">Too Much Data</td><td>Data volumes exceed traditional systems</td></tr>
 <tr><td class="en">Too Fast</td><td>High-speed generation and processing</td></tr>
 <tr><td class="en">Too Many Formats</td><td>Structured, semi-structured and unstructured</td></tr>
 <tr><td class="en">Poor Data Quality</td><td>Incomplete, inconsistent and noisy data</td></tr>
 <tr><td class="en">Need for Business Value</td><td>Data must generate useful insights</td></tr></table>
 <p><strong>Technologies Developed</strong>: <span class="en">Hadoop</span> (distributed computing), <span class="en">HDFS</span> (distributed storage), <span class="en">MapReduce</span> (parallel processing), <span class="en">Apache Spark</span> (fast in-memory processing), <span class="en">NoSQL Databases</span> (flexible data storage), <span class="en">Cloud Analytics</span> (scalable platforms).</p>
 <p><strong>Key Insight</strong>: the 5Vs explain why these technologies are needed and how they address modern data challenges. <em>New challenges require new technologies.</em></p>`,
 example:"Payroll for a 500-person company: MySQL on one server is plenty. Every action of every customer on a banking app with 10 million users, moment by moment: that needs distributed storage and real-time processing.",
 mistake:"Thinking the lecture says traditional databases are dead. The slide says they work well for traditional business applications. The problem is only that they are not enough for Big Data.",
 linkback:"The five challenges (Too Much, Too Fast, Too Many Formats, Poor Quality, Need for Value) are the 5Vs in order, and Lecture 00's line was Too Much + Too Fast + Too Different.",
 q:{text:"Which of these is a Traditional Database characteristic on the slide?",opts:["Horizontal scaling","Real-time streams","Batch processing (periodic updates)","Multiple data types"],correct:2,why:"Traditional: structured, single server (vertical), MBs–GBs, batch processing, lower complexity. The others are Big Data requirements."}},

{id:"p4",title:"The 5Vs, and the evolution from 3Vs",
 idea:"The original model was 3Vs (Volume, Velocity, Variety): size, speed and variety. It grew to 5Vs by adding Veracity and Value, because big data isn't useful unless it is trustworthy and creates value.",
 body:`<table><tr><th>V</th><th>Question</th><th>Meaning</th></tr>
 <tr><td class="en">Volume</td><td>How much data?</td><td>Massive amounts of data</td></tr>
 <tr><td class="en">Velocity</td><td>How fast?</td><td>High-speed data generation and processing</td></tr>
 <tr><td class="en">Variety</td><td>What types of data?</td><td>Different formats and sources</td></tr>
 <tr><td class="en">Veracity</td><td>Can we trust the data?</td><td>Data quality and reliability</td></tr>
 <tr><td class="en">Value</td><td>What useful outcomes?</td><td>Turn data into insights and real-world value</td></tr></table>
 <h3>Evolution from 3Vs to 5Vs</h3>
 <ul><li><strong>The Original 3Vs</strong>: <span class="en">Volume, Velocity, Variety</span>. They focused on scale, speed and variety, and helped highlight the main technical challenges.</li>
 <li><strong>Why Expand?</strong>
  <ul><li><span class="en">Data quality issues became critical</span>.</li>
  <li><span class="en">Large datasets are not always useful</span>.</li>
  <li>Organisations needed <span class="en">measurable value</span>.</li>
  <li>Big Data is useful only when it is <span class="en">trustworthy</span> and creates <span class="en">value</span>.</li></ul></li>
 <li><strong>The Extended 5Vs</strong>: added <span class="en">Veracity</span> (Quality) and <span class="en">Value</span> (Insights), making the model more practical and aligned with real-world needs.</li></ul>
 <div class="box idea"><strong>Key Insight</strong>: Big Data is not just about big data, it is about <strong>better data and real value</strong>. The evolution from 3Vs to 5Vs reflects the shift from handling data to creating <strong>trust and value</strong> with it.</div>
 <h3>Classify: which V?</h3>
 <div class="drill" data-drill="vs"></div>`,
 example:"A hospital holds 10 million records (high Volume), updated every minute (Velocity), including X-rays and text (Variety). But if half the patient ages are wrong, and the analysis never produces a decision that improves care, all of it is pointless. That is why Veracity and Value were added.",
 mistake:"Lecture 00 said 4 Vs, the fourth being Variability. This lecture (Lecture 2) says 5Vs: Volume, Velocity, Variety, <strong>Veracity, Value</strong>. And the original 3Vs are Volume, Velocity and Variety, not Value.",
 linkback:"Lecture −1 explained the same 5Vs. What is new here is the evolution story: why 3Vs became 5.",
 q:{text:"Which Vs were added to the original 3Vs?",opts:["Volume and Velocity","Veracity and Value","Variety and Variability","Value and Velocity"],correct:1,why:"Original: Volume, Velocity, Variety. Added: Veracity (Quality) and Value (Insights)."}},

{id:"p5",title:"1. Volume: the amount of data",
 idea:"Volume is the massive amount of data generated, stored and processed. It is the foundation of Big Data and a key reason for distributed computing.",
 body:`<p><strong>Definition</strong>: <span class="en">Volume refers to the massive amount of data generated, stored and processed.</span></p>
 <h3>Common Units</h3>
 <table><tr><th>GB</th><th>TB</th><th>PB</th><th>EB</th><th>ZB</th></tr>
 <tr><td>10<sup>9</sup></td><td>10<sup>12</sup></td><td>10<sup>15</sup></td><td>10<sup>18</sup></td><td>10<sup>21</sup></td></tr></table>
 <p>(The second slide starts from Kilobyte 10<sup>3</sup> and Megabyte 10<sup>6</sup>.) Data volumes are growing from gigabytes to petabytes and beyond.</p>
 <h3>Characteristics</h3>
 <ul><li>Extremely large data sizes (GB → TB → PB → EB).</li><li><span class="en">Continuous growth</span>.</li><li>Stored for long periods.</li><li>Requires <span class="en">distributed storage</span> and scalable storage and processing.</li></ul>
 <h3>Examples</h3>
 <p>Video streaming (YouTube) · Satellite images (Earth observation) · IoT sensor data (smart cities) · Healthcare records · Social media posts · Financial transactions.</p>
 <h3>Engineering Implications</h3>
 <ul><li>Traditional systems cannot handle very large data.</li><li>Need for <span class="en">distributed storage</span> and <span class="en">parallel processing</span>.</li><li>Requires scalable, cost-effective solutions.</li></ul>
 <p><strong>Think About It</strong>: <span class="en">Can a single computer store and process petabytes of data?</span> <strong>No!</strong></p>
 <p><strong>Key Insight</strong>: the enormous volume exceeds the capacity of traditional systems, requiring distributed storage and parallel processing such as <span class="en">Hadoop</span> and <span class="en">HDFS</span>.</p>`,
 example:"Your laptop disk is probably 1 TB. A petabyte is 1000 TB: a thousand full laptops. No single machine holds that, so it has to be spread out.",
 mistake:"This slide uses decimal units (GB = 10^9), while Lecture −1 said exactly 2^30 = 1,073,741,824. Both are right: 10^9 is the approximation, 2^30 the binary value. If the question comes from this lecture, write 10^9.",
 linkback:"The solution the slide points to (Hadoop and HDFS) is the one from Lecture −1: splitting files into blocks across a cluster.",
 q:{text:"According to the slide, a ZB is roughly:",opts:["10^15 bytes","10^18 bytes","10^21 bytes","10^24 bytes"],correct:2,why:"GB 10^9 · TB 10^12 · PB 10^15 · EB 10^18 · ZB 10^21."}},

{id:"p6",title:"2. Velocity: the speed of data",
 idea:"Velocity is the speed at which data is generated, transmitted and processed. It turns Big Data from historical records into real-time insights and decisions.",
 body:`<p><strong>Definition</strong>: <span class="en">Velocity refers to the speed at which data is generated, transmitted, and processed.</span> (Data in Motion: Generated. Transmitted. Processed. Continuously.)</p>
 <h3>Characteristics</h3>
 <ul><li><span class="en">Real-time data generation</span> / high-speed generation</li><li><span class="en">Continuous data streams</span></li><li><span class="en">Low-latency processing</span></li><li><span class="en">High data throughput</span>: large volumes in short time</li></ul>
 <h3>Examples of High-Velocity Data</h3>
 <p>Vehicle GPS data (m/second) · Online transactions (thousands per second) · Video streams (real-time) · Sensor networks (continuous) · Social media feeds (posts per second) · Stock markets (trades in milliseconds) · Healthcare (patient monitoring continuously).</p>
 <h3>Engineering Implications</h3>
 <ul><li>Need for <span class="en">real-time processing</span> and <span class="en">stream processing frameworks</span>.</li><li><span class="en">Low-latency</span> architectures.</li><li>Scalable and <span class="en">fault-tolerant</span> systems.</li></ul>
 <h3>Key Technologies</h3>
 <p><span class="en">Apache Kafka</span> · <span class="en">Spark Streaming</span> · <span class="en">Flink</span> · <span class="en">Cloud Streaming Services</span>.</p>
 <p><strong>Key Insight</strong>: high-velocity data requires <span class="en">stream processing</span> technologies such as <span class="en">Apache Spark</span> to enable real-time analytics and immediate decision making.</p>`,
 example:"Your banking app notices your card was used in Cairo and then two minutes later in Dubai, and blocks the card instantly. If the analysis ran as an end-of-day batch, the money would be gone.",
 mistake:"Mixing up batch and stream. The traditional DB in part 3 did batch processing (periodic updates). Velocity calls for stream processing: handling data as it arrives, not storing it and waiting.",
 linkback:"The previous part said Velocity = How fast. Here are the details, and the technologies (Kafka, Spark Streaming) are the answer to the Too Fast challenge.",
 q:{text:"Which of these is one of the slide's Key Technologies for Velocity?",opts:["MongoDB","Apache Kafka","Power BI","MySQL"],correct:1,why:"Key Technologies for Velocity: Apache Kafka, Spark Streaming, Flink and Cloud Streaming Services."}},

{id:"p7",title:"Velocity examples: the smart city and Uber",
 idea:"In a smart city, data is generated every second from many sources and must be collected, processed and turned into a decision (such as adjusting traffic lights) on the spot.",
 body:`<h3>Real-Time Traffic Data in a Smart City</h3>
 <table><tr><th>Source</th><th>Rate</th></tr>
 <tr><td class="en">Traffic Cameras</td><td>~2 GB/hour (video streams)</td></tr>
 <tr><td class="en">Road Sensors</td><td>~1000 records/second (vehicle count, speed)</td></tr>
 <tr><td class="en">Vehicle GPS</td><td>~10 records/second (location, movement)</td></tr>
 <tr><td class="en">Public Transport</td><td>~5 records/second (bus locations)</td></tr>
 <tr><td class="en">Mobile Apps</td><td>~100 records/second (user reports)</td></tr></table>
 <p><strong>Key Numbers (Example City)</strong>: 10,000+ sensor records per second · 5,000 HD cameras (continuous video) · 100,000 vehicles (GPS updates).</p>
 <p><strong>From Data to Real-Time Insights</strong>: <span class="en">Collect</span> (from multiple sources) → <span class="en">Process</span> (analyse in real time, e.g. Spark) → <span class="en">Detect</span> (traffic patterns and congestion) → <span class="en">Respond</span> (update traffic signals, provide alerts) → <span class="en">Value</span> (smoother traffic, safer cities).</p>
 <p><strong>Engineering Challenge</strong>: very high data rate, low latency, real-time processing, scalable and fault-tolerant infrastructure. <strong>Technologies</strong>: Apache Kafka, Spark Streaming, Flink, Cloud Streaming.</p>
 <h3>Velocity Example: Uber</h3>
 <ul><li><strong>Context</strong>: Uber continuously processes data from riders, drivers and the road network to match rides, optimise routes and estimate arrival times.</li>
 <li><strong>Dominant V</strong>: <span class="en">Velocity</span>: data is generated and processed in real time (ride requests every second, GPS updates, driver locations, traffic conditions).</li>
 <li><strong>Engineering Challenges</strong>: high-speed data streams, low-latency processing, scalable infrastructure, real-time decision making.</li>
 <li><strong>Business Value</strong>: shorter wait times, efficient route planning, better user experience, increased operational efficiency.</li></ul>`,
 example:"An accident on the ring road: sensors see speed drop to 5 km/h, a camera confirms, the system changes the lights at the on-ramps and alerts map apps. All of that has to happen in seconds, not tomorrow morning.",
 mistake:"Calling Uber a Volume example because there is lots of data. The slide is explicit: <strong>Dominant V: Velocity</strong>, because all the value lies in making the decision (who picks up the rider) instantly.",
 linkback:"Collect → Process → Detect → Respond → Value is a real-time version of the analytics stages from Lecture −1.",
 q:{text:"According to the Uber slide, the Dominant V is:",opts:["Volume","Velocity","Variety","Veracity"],correct:1,why:"Dominant V: Velocity. Data is generated and processed in real time."}},

{id:"p8",title:"3. Variety: types of data",
 idea:"Variety means data comes in many forms: structured, semi-structured and unstructured. It adds complexity, but also opens opportunities.",
 body:`<table><tr><th></th><th>Structured</th><th>Semi-Structured</th><th>Unstructured</th></tr>
 <tr><td>Description</td><td>Well-organized and easy to manage. Fixed schema, rows and columns, easy to query</td><td>Some structure, flexible format. Flexible schema, self-describing format</td><td>No fixed format. No predefined structure, difficult to store and analyse, requires specialised tools</td></tr>
 <tr><td>Form</td><td>Tables</td><td>JSON / XML (key-value pairs)</td><td>Images, videos, audio, text, social media</td></tr>
 <tr><td>Examples</td><td>Student records, transactions, payroll, inventory</td><td>JSON, XML, log files, API data, sensor data</td><td>Images, videos, audio, emails, social media, PDFs</td></tr></table>
 <p>The slide's JSON example:</p>
 <pre><code>{ "id": "001", "name": "Ali", "age": 20,
  "city": "London", "courses": ["AI", "Data Science"] }</code></pre>
 <p>Notice: <code>courses</code> is a list inside the record, which a single column in an ordinary table cannot hold. That is the \"some structure\".</p>
 <p><strong>Real-World Data Sources</strong>: CCTV Cameras (video), Mobile Devices (app data), IoT Sensors, Social Media, Healthcare Systems, Satellites, E-commerce.</p>
 <p><strong>The Bigger Picture</strong>: Structured + Semi-Structured + Unstructured → <span class="en">Integrated Data for Deeper Insights</span>.</p>
 <p><strong>Key Takeaway</strong>: Variety increases the complexity of data management, but also creates new opportunities for innovation. <em>Variety makes data more complex, but also more valuable.</em></p>`,
 example:"A patient file: personal details in a table (structured), lab results from the analyser as JSON (semi), X-ray images and handwritten doctor's notes (unstructured). To understand the case you have to combine all three.",
 mistake:"Thinking log files are unstructured because they are text. The slide puts log files, sensor data and API data under Semi-Structured, because they have a partly fixed shape (timestamp, level, message).",
 linkback:"The same three types as in Lecture −1. What is new here is the emphasis on integration as the biggest challenge.",
 q:{text:"On the Variety slide, log files fall under which type?",opts:["Structured","Semi-Structured","Unstructured","Not data"],correct:1,why:"Semi-Structured examples: JSON, XML, log files, API data, sensor data."}},

{id:"p9",title:"Variety: unstructured data and integration challenges",
 idea:"80–90% of the world's data is unstructured. The biggest challenge is integrating different sources, and the solutions are NoSQL, data lakes, pipelines and distributed computing.",
 body:`<h3>Unstructured Data: Data Without a Fixed Format</h3>
 <p><span class="en">Unstructured data</span> has no predefined format or schema and does not fit traditional rows and columns.</p>
 <ul><li><strong>Key Characteristics</strong>: no fixed structure, variety of formats, difficult to store and manage, requires advanced tools for processing and analysis.</li>
 <li><strong>Growth Trend</strong>: <strong>80–90%</strong> of the world's data is unstructured.</li>
 <li><strong>Examples</strong>: Videos (CCTV), Images (photos, satellite, medical), Audio, Text (documents, emails, reports), Social Media, Web Content, Medical Records, IoT and Sensor Data, PDFs and handwritten notes.</li>
 <li><strong>Challenges</strong>: difficult to store and index, complex to search and analyse, requires large storage, needs specialised tools and AI/ML.</li>
 <li><strong>Real-World Example</strong>: Netflix processes unstructured data (videos, user reviews, clickstream) to provide personalised recommendations.</li></ul>
 <h3>Challenges and Engineering Solutions</h3>
 <table><tr><th>Key Challenges</th><th>Engineering Solutions</th></tr>
 <tr><td>Data Integration (different formats and sources)</td><td>NoSQL Databases (flexible data models)</td></tr>
 <tr><td>Storage Management (structured and unstructured)</td><td>Data Lakes (store all data types)</td></tr>
 <tr><td>Data Transformation (convert and clean)</td><td>Data Engineering Pipelines (ingest, transform, integrate)</td></tr>
 <tr><td>Schema Flexibility (changing data)</td><td>Cloud Platforms (scalable storage and processing)</td></tr>
 <tr><td>Scalability</td><td>Distributed Computing (Hadoop, Spark)</td></tr>
 <tr><td>Security and Governance</td><td>Data Governance (quality, security, compliance)</td></tr></table>
 <p>The figure: Databases, Files (CSV, Excel), APIs (JSON, XML), Images, Videos and IoT Sensors (streaming) → <span class="en">Data Integration and Processing (ETL / ELT / Streaming)</span> → <span class="en">Unified Data Platform (Data Lake / Data Warehouse)</span> → Analytics, Machine Learning, Business Intelligence, Applications.</p>
 <p><strong>Technologies for Data Variety</strong>: Hadoop, HDFS, Apache Spark, <span class="en">MongoDB</span> (document), <span class="en">Cassandra</span> (wide-column), <span class="en">Redis</span> (key-value), Cloud Platforms (AWS, Azure, GCP).</p>`,
 example:"A telecom company wants to know why customers leave: bills in Oracle, complaints as recorded calls, tweets, and network logs, each in its own place and shape. A data lake brings them together, a pipeline cleans and aligns them, and ML predicts who will leave.",
 mistake:"Treating a Data Lake and a Data Warehouse as the same thing. A data lake stores every type as it is (Store all data types), close to Schema-on-Read from Lecture 00. A warehouse is usually structured and organised.",
 linkback:"Schema Flexibility here is Lecture 00's Schema Rigidity problem, and NoSQL (MongoDB) is what you will practise in Lab 06.",
 q:{text:"According to the lecture, roughly what share of the world's data is unstructured?",opts:["10–20%","40–50%","80–90%","100%"],correct:2,why:"Growth Trend: 80–90% of the world's data is unstructured."}},

{id:"p10",title:"4. Veracity: data quality and trustworthiness",
 idea:"Veracity is the accuracy, trustworthiness and reliability of data. Not all data is correct, complete or consistent, and Garbage In → Garbage Out.",
 body:`<p><strong>What is Veracity?</strong> <span class="en">Veracity refers to the accuracy, trustworthiness and reliability of data.</span> Not all data is correct, clean or consistent.</p>
 <h3>Common Data Quality Issues</h3>
 <table><tr><th>Issue</th><th>Meaning</th></tr>
 <tr><td class="en">Missing Data</td><td>Important values are absent</td></tr>
 <tr><td class="en">Duplicate Records</td><td>The same data appears multiple times</td></tr>
 <tr><td class="en">Incorrect or Noisy Data</td><td>Errors, outliers, sensor faults</td></tr>
 <tr><td class="en">Inconsistency</td><td>Different formats or conflicting data</td></tr>
 <tr><td class="en">Bias</td><td>Data does not represent reality</td></tr></table>
 <h3>Real-World Examples (from the slide)</h3>
 <ul><li><strong>-300°C</strong>: an invalid sensor reading (physically impossible, below absolute zero at −273°C).</li>
 <li><strong>Age: 250</strong>: impossible values.</li>
 <li>Duplicate user records.</li>
 <li><strong>01/12/2024</strong> versus <strong>12/01/2024</strong>: inconsistent date formats (day/month or month/day?).</li>
 <li>Noisy image data.</li></ul>
 <p><strong>The Impact of Poor Data Quality</strong>: <span class="en">Garbage In → Processing and Analytics → Garbage Out</span>: poor data leads to wrong decisions.</p>
 <h3>Engineering Solutions</h3>
 <p><span class="en">Data Cleaning</span> (remove errors and duplicates) · <span class="en">Data Validation</span> (check accuracy and rules) · <span class="en">Data Governance</span> (set standards and policies) · <span class="en">Data Quality Monitoring</span> (detect issues continuously) · <span class="en">Metadata and Lineage</span> (track data source and history).</p>
 <p><strong>Why Veracity Matters?</strong> Reliable analytics, better decision making, higher trust in data, reduced risk and cost.</p>`,
 example:"If a traffic model trains on data from a broken sensor that reports speed 0 all day, it will think that road is always closed and route cars away from it. Garbage In → Garbage Out.",
 mistake:"Thinking Bias isn't a Veracity issue because the numbers themselves are right. The slide lists it explicitly under Common Data Quality Issues: data can be accurate yet not represent reality (a survey of young people only, for example).",
 linkback:"Lab 02 from Lecture 00 (Data Cleaning) targets exactly these Veracity challenges, and this is the Poor Data Quality challenge from part 3.",
 q:{text:"A sensor reads -300°C. Which data quality issue is that?",opts:["Duplicate Records","Incorrect or Noisy Data","Bias","Missing Data"],correct:1,why:"An impossible sensor value is an invalid sensor reading, under Incorrect or Noisy Data (errors, outliers, sensor faults)."}},

{id:"p11",title:"5. Value: turning data into useful outcomes",
 idea:"Value is data's ability to generate useful insights, solutions and measurable benefits. Data has no value on its own; value comes from how it is used.",
 body:`<p><strong>What is Value?</strong> <span class="en">Value is the ability of data to generate useful insights, solutions and measurable benefits.</span></p>
 <div class="box idea"><strong>Data itself has no value. Value comes from how we use it.</strong></div>
 <h3>From Data to Value</h3>
 <p><span class="en">Data</span> (raw facts) → <span class="en">Information</span> (organized data) → <span class="en">Knowledge</span> (meaningful insights) → <span class="en">Decision</span> (action and strategy) → <span class="en">Value</span> (real-world benefits)</p>
 <h3>The Creating Value from Data pyramid (bottom to top)</h3>
 <table><tr><th>Level</th><th>Meaning</th></tr>
 <tr><td class="en">Business Value</td><td>Better decisions, higher efficiency, competitive advantage</td></tr>
 <tr><td class="en">Decision</td><td>Choose the best action</td></tr>
 <tr><td class="en">Knowledge</td><td>Understand patterns and trends</td></tr>
 <tr><td class="en">Analytics</td><td>Analyse data to find insights</td></tr>
 <tr><td class="en">Information</td><td>Processed data with meaning</td></tr>
 <tr><td class="en">Raw Data</td><td>Unprocessed facts and figures</td></tr></table>
 <h3>Value in Numbers</h3>
 <ul><li><strong>20%</strong> higher revenue (typical for data-driven companies)</li><li><strong>30%</strong> cost reduction (through predictive analytics)</li><li><strong>40%</strong> better customer satisfaction (with personalized services)</li></ul>
 <h3>Real-World Examples</h3>
 <p>Netflix (personalized content → higher retention) · Amazon (demand prediction / predictive inventory → reduced costs) · Google (better search results) · Healthcare (early disease detection) · Smart Cities (traffic optimization) · Banking &amp; FinTech (fraud detection) · Uber (efficient ride matching) · Environmental (climate monitoring).</p>
 <table><tr><th>Business Value</th><th>Engineering Value</th></tr>
 <tr><td>Increased revenue · Cost savings · Better customer satisfaction · Competitive advantage</td><td>Optimized system performance · Predictive maintenance · Efficient resource utilization · Innovation and new applications</td></tr></table>
 <p><strong>Challenges in Achieving Value</strong>: identifying useful use cases, handling very large and complex data, ensuring data quality, integrating data from multiple sources, measuring real impact.</p>`,
 example:"A supermarket keeps every receipt from five years on disk. While it just sits there it is a cost (power and storage). Once analysis shows people buy dates two weeks earlier than expected before Ramadan, so stock is ordered early and sales rise, only then does the data have Value.",
 mistake:"Thinking Value comes automatically with size. The closing discussion asks: can high-quality data still have low value? Yes: very accurate data that no decision ever uses has no value.",
 linkback:"The pyramid extends the Data → Information → Knowledge chain from the recap at the start, carrying it on to Decision and Value.",
 q:{text:"In the Creating Value from Data pyramid, the top level is:",opts:["Analytics","Knowledge","Decision","Business Value"],correct:3,why:"Bottom to top: Raw Data → Information → Analytics → Knowledge → Decision → Business Value."}},

{id:"p12",title:"How the 5Vs shape system design",
 idea:"Each V imposes engineering requirements, and the requirements pick the technology: Volume → Hadoop/HDFS, Velocity → Spark Streaming/Kafka, Variety → NoSQL, Veracity → Data Engineering, Value → Analytics/AI.",
 body:`<table><tr><th>V</th><th>Design Implications</th><th>Key Technologies</th></tr>
 <tr><td class="en">Volume</td><td>Distributed storage · Horizontal scalability · Fault tolerance</td><td class="en">Hadoop, HDFS</td></tr>
 <tr><td class="en">Velocity</td><td>Real-time processing · Low latency · Stream architecture</td><td class="en">Apache Spark (Streaming), Kafka</td></tr>
 <tr><td class="en">Variety</td><td>Flexible data models · Data integration · Schema-on-read</td><td class="en">MongoDB, Cassandra</td></tr>
 <tr><td class="en">Veracity</td><td>Data quality checks · Data validation · Data governance</td><td class="en">ETL / ELT Pipelines, Data Governance Tools</td></tr>
 <tr><td class="en">Value</td><td>Analytics platforms · Machine learning · Scalable infrastructure</td><td class="en">Cloud Platforms (AWS, Azure, GCP), AI &amp; Analytics</td></tr></table>
 <h3>The Technology Roadmap</h3>
 <p>Each V creates challenges, and each challenge leads to specific technologies: <span class="en">5Vs → Technologies → Real-World Impact</span>.</p>
 <ul><li>Volume → Massive storage, scalable architecture, fault tolerance → <strong>Hadoop &amp; HDFS</strong> (distributed storage for large data)</li>
 <li>Velocity → Real-time processing, low latency, high throughput → <strong>Apache Spark</strong> (fast and real-time processing)</li>
 <li>Variety → Flexible data models, data integration, multi-format support → <strong>NoSQL Databases</strong></li>
 <li>Veracity → Data quality management, validation and cleansing, governance and security → <strong>Data Engineering</strong> (ETL pipelines, data governance)</li>
 <li>Value → Analytics and AI, actionable insights, business value → <strong>Cloud Analytics &amp; AI</strong></li></ul>
 <p><em>The 5Vs don't just describe data, they guide the technologies that power a smarter world.</em></p>`,
 example:"Designing a system to monitor intensive-care patients: Velocity is very high (a pulse every second), so Kafka and Spark Streaming. Veracity is critical (a wrong reading can kill), so strong validation. But Volume is not huge. The design focuses on speed and quality, not storage.",
 mistake:"Memorising the table as \"one technology per V\". Spark, for example, shows up under Velocity but also under Variety and Volume on other slides. The right idea: the V that dominates your problem sets your design priorities.",
 linkback:"Schema-on-read under Variety is Lecture 00's concept, and Hadoop/HDFS under Volume is Lecture −1's solution.",
 q:{text:"On the How the 5Vs Influence System Design slide, Schema-on-read is a design implication of which V?",opts:["Volume","Velocity","Variety","Value"],correct:2,why:"Variety: Flexible data models · Data integration · Schema-on-read, with MongoDB and Cassandra as its technologies."}},

{id:"p13",title:"The 5Vs across industries",
 idea:"The 5Vs appear in every industry, but the dominant V differs: Uber is speed, Netflix is variety and value, banks need speed and quality to catch fraud.",
 body:`<table><tr><th>Company / sector</th><th>Challenge</th><th>Value</th><th>Technologies</th></tr>
 <tr><td class="en">Google</td><td>Index and process massive data at high speed</td><td>Fast, relevant search results</td><td class="en">BigTable, MapReduce, Spark</td></tr>
 <tr><td class="en">Amazon</td><td>Personalised recommendations and inventory management</td><td>Increased sales and customer satisfaction</td><td class="en">AWS, Spark, DynamoDB</td></tr>
 <tr><td class="en">Netflix</td><td>Process and analyse large video data</td><td>Personalised content, higher retention</td><td class="en">Apache Spark, Cassandra</td></tr>
 <tr><td class="en">Uber</td><td>Real-time tracking and route optimisation</td><td>Efficient transport, better experience</td><td class="en">Kafka, Spark Streaming, HBase</td></tr>
 <tr><td>Healthcare</td><td>Integrate diverse medical records</td><td>Better diagnosis, improved patient outcomes</td><td class="en">Hadoop, Spark, NoSQL, AI/ML</td></tr>
 <tr><td>Smart Cities</td><td>Manage large-scale sensor data in real time</td><td>Reduced congestion, smarter cities</td><td class="en">Hadoop, Spark, IoT Platforms</td></tr>
 <tr><td>Banking &amp; FinTech</td><td>Fraud detection and real-time transaction analysis</td><td>Lower risk, secure transactions</td><td class="en">Spark, Kafka, Machine Learning</td></tr>
 <tr><td>Social Media</td><td>Process user-generated content at massive scale</td><td>Higher engagement, targeted advertising</td><td class="en">Hadoop, Spark, NoSQL, AI/ML</td></tr></table>
 <p>Also: Manufacturing (Industry 4.0: predictive maintenance), Agriculture (Smart Farming), Education (personalised learning), Energy and Utilities, Telecommunications (5G), Government, Media, Research and Science.</p>
 <p><strong>Key Takeaway</strong>: the 5Vs are not limited to one industry; they apply everywhere, and understanding them helps us design better systems and create more value.</p>`,
 example:"A bank catching fraud must decide in under a second whether a transaction is a thief (Velocity), and if its data has errors it will block innocent people's cards (Veracity). Hence Kafka, Spark and ML.",
 mistake:"Memorising every cell of the table. What matters is spotting the dominant V from a problem description: real-time = Velocity, many types = Variety, huge size = Volume, quality = Veracity, profit/decision = Value.",
 linkback:"Uber and Netflix appeared earlier (Uber as Velocity, Netflix under unstructured data and Value). Here is the full picture across industries.",
 q:{text:"A bank wants to catch fraudulent transactions as they happen. Which technologies does the slide list?",opts:["Only Hadoop and HDFS","Spark, Kafka and Machine Learning","Power BI and Excel","Only MySQL"],correct:1,why:"Banking & FinTech: fraud detection and real-time transaction analysis, with Spark, Kafka and Machine Learning."}},

{id:"p14",title:"The case study and Volume calculations",
 idea:"500 cameras × 2 GB a day = 1 TB daily, which is 30 TB a month and 365 TB a year. Simple arithmetic shows why one server is not enough.",
 body:`<h3>Case Study: Smart City Traffic Analytics Platform</h3>
 <p><strong>Our Goal</strong>: reduce traffic congestion, improve safety and create a more liveable city. <strong>Sources</strong>: Traffic Cameras, Road Sensors, GPS Data, Smart Parking, Mobile Apps, Weather Data, Social Media.</p>
 <table><tr><th>V</th><th>In the case study</th><th>Challenge</th></tr>
 <tr><td class="en">Volume</td><td>Thousands of cameras, millions of sensor records</td><td>Storing and managing massive data</td></tr>
 <tr><td class="en">Velocity</td><td>Continuous sensor updates, live video, instant vehicle location</td><td>Low latency, real-time analytics</td></tr>
 <tr><td class="en">Variety</td><td>Video, sensor data, GPS, text, images, JSON/API</td><td>Integrating diverse formats</td></tr>
 <tr><td class="en">Veracity</td><td>Sensor errors, missing data, duplicate records</td><td>Accurate, trusted data</td></tr>
 <tr><td class="en">Value</td><td>Better traffic management (−30% congestion, +20% traffic flow, −25% emissions)</td><td>Turning data into measurable benefits</td></tr></table>
 <p><strong>Outcome</strong>: <span class="en">A More Efficient, Safe and Sustainable City</span>.</p>
 <h3>Worked Example: Calculating Data Volume</h3>
 <p><strong>Scenario</strong>: <strong>500</strong> cameras, each recording HD video continuously through the day at <strong>2 GB</strong> per day.</p>
 <table><tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
 <tr><td>1. Daily</td><td>500 × 2 GB = 1,000 GB</td><td><strong>1 TB per day</strong></td></tr>
 <tr><td>2. Monthly</td><td>1 TB × 30</td><td><strong>30 TB per month</strong></td></tr>
 <tr><td>3. Yearly</td><td>1 TB × 365</td><td><strong>365 TB per year</strong></td></tr>
 <tr><td>4. Growth</td><td>Year 1: 365 TB · Year 2: 730 TB · Year 3: 1.1 PB · Year 5: 1.8 PB</td><td>Rapid growth over time</td></tr></table>
 <p><strong>Storage Comparison</strong>: Traditional Server (limited storage, cannot scale easily, not cost-effective) versus Distributed Storage (Hadoop / HDFS: scalable, fault tolerant, handles large data).</p>
 <p><strong>Key Observations</strong>: data grows very quickly, one year can produce hundreds of TB, and a single server cannot handle this scale. <em>A few GB per device per day can grow to hundreds of TB per year.</em></p>`,
 example:"Try it yourself: if the city grows to 2,000 cameras at the same 2 GB, that is 4 TB a day and 4 × 365 = 1,460 TB ≈ 1.46 PB in a single year.",
 mistake:"Forgetting unit conversions: 1,000 GB = 1 TB (the slide uses decimal conversion). Note too that the example uses 30 days for a month and 365 for a year, not 12 × 30.",
 linkback:"This is the Volume definition from part 5 in practice: data grows continuously and is kept for long periods, so it needs distributed storage.",
 q:{text:"1,000 cameras, each producing 2 GB a day. What is the daily volume?",opts:["1 TB","2 TB","20 TB","2 PB"],correct:1,why:"1,000 × 2 GB = 2,000 GB = 2 TB a day. (The slide's 500 cameras give 1 TB.)"}},

{id:"p15",title:"Calculating Velocity",
 idea:"2 GB a day per camera = 2,000 MB ÷ 86,400 seconds ≈ 0.023 MB/s. × 500 cameras ≈ 11.5 MB/s, about 690 MB every minute, without pause.",
 body:`<h3>Worked Example: Velocity Calculation</h3>
 <p><strong>Given</strong>: 500 cameras · 2 GB per camera per day · 24 hours = <strong>86,400 seconds</strong> · continuous video streaming.</p>
 <table><tr><th>Step</th><th>Calculation</th><th>Result</th></tr>
 <tr><td>1. Per Camera Velocity</td><td>2 GB/day = 2,000 MB/day ÷ 86,400</td><td><strong>≈ 0.023 MB/s</strong> (per camera)</td></tr>
 <tr><td>2. Total for 500 Cameras</td><td>0.023 MB/s × 500</td><td><strong>≈ 11.5 MB/s</strong> (all cameras)</td></tr>
 <tr><td>3. Data Generated per Minute</td><td>11.5 MB/s × 60</td><td><strong>≈ 690 MB per minute</strong></td></tr></table>
 <p><strong>Data Flow</strong>: cameras → 11.5 MB/s → Data Ingestion and Storage → Storage / Processing / Analytics.</p>
 <h3>Key Takeaways</h3>
 <ul><li>Traffic data is generated continuously.</li><li>High-velocity data requires real-time processing.</li><li>A single server cannot handle this data.</li><li>Distributed systems are needed (e.g. Spark).</li></ul>
 <p><strong>Real-World Implication</strong>: real-time processing enables faster response, safer roads and smarter cities. <em>High velocity data requires stream processing technologies such as Apache Spark.</em></p>`,
 example:"11.5 MB/s is like downloading an HD film every two minutes, 24 hours a day, every day. And you have to analyse it as it arrives, not just store it.",
 mistake:"Dividing by 24 instead of 86,400. Velocity is measured per second, so convert the day to seconds: 24 × 60 × 60 = 86,400. And convert GB to MB first (×1000).",
 linkback:"This is the same scenario as the Volume calculation in the previous part (500 cameras × 2 GB), seen from the angle of speed instead of total size.",
 q:{text:"If the cameras produce 11.5 MB/s, how many MB is that per minute?",opts:["11.5","115","690","41,400"],correct:2,why:"11.5 × 60 = 690 MB per minute."}},

{id:"p16",title:"Key terms and what comes next",
 idea:"The 5Vs explain what makes data big and why new technologies are needed. The coming lectures: Distributed Computing → Hadoop → HDFS → MapReduce → Spark → NoSQL → Cloud → AI.",
 body:`<h3>Key Terms Review</h3>
 <table><tr><th>Term</th><th>Definition from the slide</th></tr>
 <tr><td class="en">Big Data</td><td>Data that is too large, fast or complex for traditional systems.</td></tr>
 <tr><td class="en">Volume</td><td>The amount of data generated and stored.</td></tr>
 <tr><td class="en">Velocity</td><td>The speed at which data is generated and processed.</td></tr>
 <tr><td class="en">Variety</td><td>Different types and formats of data (structured, semi-structured, unstructured).</td></tr>
 <tr><td class="en">Veracity</td><td>The accuracy, quality and trustworthiness of data.</td></tr>
 <tr><td class="en">Value</td><td>The useful insights and benefits obtained from data.</td></tr>
 <tr><td class="en">Data Analytics</td><td>The process of analyzing data to discover patterns and generate insights.</td></tr>
 <tr><td class="en">Data Engineering</td><td>Designing and building systems to collect, store and process data.</td></tr>
 <tr><td class="en">Distributed Computing</td><td>Processing and storing data across multiple machines.</td></tr>
 <tr><td class="en">Data Governance</td><td>Managing data quality, security, privacy and compliance.</td></tr></table>
 <h3>Preparation for Future Lectures</h3>
 <p>The journey: 3. Distributed Computing → 4. Hadoop Ecosystem → 5. HDFS → 6. MapReduce → 7. Apache Spark → 8. NoSQL Databases → 9. Cloud Analytics → 10. AI &amp; Analytics. And the mapping: Volume → HDFS, Hadoop · Velocity → Spark Streaming · Variety → NoSQL Databases · Veracity → Data Engineering · Value → Analytics &amp; AI.</p>
 <h3>Discussion and Reflection</h3>
 <ol><li>Which V do you think is the most challenging for engineers? Why?</li>
 <li>Can high-quality data still have low value? Give an example.</li>
 <li>Why is Volume alone not sufficient to define Big Data? (Large Data ≠ Big Data)</li>
 <li>Which technology would you choose for high-velocity streaming data? Why?</li>
 <li>How do you think AI depends on the quality of Big Data?</li>
 <li>How can smart cities use the 5Vs to create a better future?</li></ol>
 <p><strong>Next Step</strong>: Laboratory Session, <span class="en">Lab 1: Exploring the Characteristics of Big Data (5Vs)</span>.</p>`,
 example:"An answer to question 3: a dataset of a billion rows, all clean structured numbers updated once a month, can live in a large database. It is Large Data but not necessarily Big Data, because there is no Velocity or Variety.",
 mistake:"Confusing Data Engineering with Data Analytics. Engineering builds the systems that collect, store and process data (the pipeline). Analytics analyses the data to find patterns and insights.",
 linkback:"This sums up the whole lecture, and the mapping from each V to its technology is the System Design table from part 12.",
 q:{text:"\"Designing and building systems to collect, store and process data\" is the definition of:",opts:["Data Analytics","Data Engineering","Data Governance","Distributed Computing"],correct:1,why:"Data Engineering: Designing and building systems to collect, store and process data."}}
];

const LECTURE={
key:"big-data/02",
title:"Big Data - Lecture 2",
course:{ar:"Big Data",en:"Big Data"},
number:2,
meta:{
 ar:{title:"مذاكرة Big Data · Lecture 2",
     sub:"Characteristics of Big Data (5Vs) · INF3101 · Dr. Mohammed Al-Gunaid · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">INF3101 Lecture 2: Characteristics of Big Data (5Vs)</span> (Dr. Mohammed Al-Gunaid, ECU).'},
 en:{title:"Big Data · Lecture 2",
     sub:"Characteristics of Big Data (5Vs) · INF3101 · Dr. Mohammed Al-Gunaid · study guide",
     foot:'All content comes from the <span class="en">INF3101 Lecture 2: Characteristics of Big Data (5Vs)</span> slides (Dr. Mohammed Al-Gunaid, ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 vs:{choices:[{v:"Vo",label:"Volume"},{v:"Ve",label:"Velocity"},{v:"Va",label:"Variety"},{v:"Vr",label:"Veracity"},{v:"Vl",label:"Value"}],
  ar:[
   {t:"منصة بتخزن 365 TB من فيديوهات الكاميرات كل سنة.",a:"Vo",why:"الحجم الإجمالي المتخزن."},
   {t:"Uber بتستقبل طلبات رحلات وتحديثات GPS كل ثانية.",a:"Ve",why:"سرعة التوليد والمعالجة real-time."},
   {t:"المستشفى عندها جداول وتحاليل JSON وصور أشعة وملاحظات مكتوبة.",a:"Va",why:"أشكال مختلفة من مصادر مختلفة."},
   {t:"نص سجلات العملاء فيها أرقام موبايل ناقصة أو مكررة.",a:"Vr",why:"جودة ودقة الداتا."},
   {t:"التحليل خلّى الشركة تقلل التكلفة 30% بالـ predictive analytics.",a:"Vl",why:"منفعة تتقاس طلعت من الداتا."},
   {t:"تاريخ مكتوب 01/12/2024 في نظام و 12/01/2024 في نظام تاني لنفس اليوم.",a:"Vr",why:"Inconsistency من مشاكل الـ Veracity."}],
  en:[
   {t:"A platform stores 365 TB of camera video every year.",a:"Vo",why:"Total stored size."},
   {t:"Uber receives ride requests and GPS updates every second.",a:"Ve",why:"Real-time speed of generation and processing."},
   {t:"A hospital holds tables, JSON lab results, X-rays and handwritten notes.",a:"Va",why:"Different formats from different sources."},
   {t:"Half the customer records have missing or duplicated phone numbers.",a:"Vr",why:"Data quality and accuracy."},
   {t:"Analysis let the company cut costs by 30% through predictive analytics.",a:"Vl",why:"A measurable benefit came out of the data."},
   {t:"The same day is written 01/12/2024 in one system and 12/01/2024 in another.",a:"Vr",why:"Inconsistency is a Veracity issue."}]}
},

final:{
ar:[
 {text:"حسب منحنى Global Data Growth، الداتا المتوقعة سنة 2030:",opts:["47 ZB","120 ZB","181 ZB","2.5 quintillion bytes"],correct:2,part:"p2",why:"2010: 2 · 2015: 12 · 2020: 47 · 2025: 120 · 2030: 181 ZB."},
 {text:"Single server (vertical scaling) و Batch processing من خصائص:",opts:["Modern Big Data Requirements","Traditional Databases","NoSQL","Data Lakes"],correct:1,part:"p3",why:"دول في عمود Traditional Databases: Designed for a Different Era."},
 {text:"الـ 3Vs الأصلية هي:",opts:["Volume, Velocity, Value","Volume, Velocity, Variety","Variety, Veracity, Value","Volume, Veracity, Value"],correct:1,part:"p4",why:"The Original 3Vs: Volume, Velocity, Variety."},
 {text:"\"Big Data is not just about big data, it is about ___\":",opts:["faster servers","better data and real value","more storage","cheaper hardware"],correct:1,part:"p4",why:"Key Insight: it is about better data and real value."},
 {text:"تعريف Velocity في المحاضرة:",opts:["The amount of data stored","The speed at which data is generated, transmitted, and processed","Different formats","Accuracy of data"],correct:1,part:"p6",why:"Velocity refers to the speed at which data is generated, transmitted, and processed."},
 {text:"Road Sensors في مثال المدينة الذكية بتطلّع حوالي:",opts:["5 records/second","10 records/second","100 records/second","1000 records/second"],correct:3,part:"p7",why:"Road Sensors ~1000 records/second، GPS ~10، Public Transport ~5، Mobile Apps ~100."},
 {text:"JSON و XML و log files أمثلة على:",opts:["Structured","Semi-Structured","Unstructured","Raw Data"],correct:1,part:"p8",why:"Semi-Structured: JSON, XML, log files, API data, sensor data."},
 {text:"الحل الهندسي اللي بيخزن كل أنواع الداتا زي ما هي:",opts:["Data Lakes","RDBMS","Batch processing","Data Validation"],correct:0,part:"p9",why:"Data Lakes (store all data types)."},
 {text:"\"Age: 250\" مثال على:",opts:["Impossible values (Veracity)","Velocity","Variety","Value"],correct:0,part:"p10",why:"من Real-World Examples تحت Veracity: impossible values."},
 {text:"\"Garbage In → Garbage Out\" بيوصف أثر:",opts:["Volume كبير","Poor Data Quality","Velocity عالي","Variety"],correct:1,part:"p10",why:"The Impact of Poor Data Quality: poor data leads to poor decisions."},
 {text:"حسب Value in Numbers، الـ predictive analytics بيقلل التكلفة بحوالي:",opts:["20%","30%","40%","90%"],correct:1,part:"p11",why:"20% higher revenue · 30% cost reduction · 40% better customer satisfaction."},
 {text:"Kafka و Spark Streaming هما Key Technologies لأنهي V في جدول System Design؟",opts:["Volume","Velocity","Variety","Veracity"],correct:1,part:"p12",why:"Velocity: Real-time processing · Low latency · Stream architecture → Spark Streaming, Kafka."},
 {text:"500 كاميرا × 2 GB/day. الحجم في السنة:",opts:["30 TB","365 TB","730 TB","1.8 PB"],correct:1,part:"p14",why:"1 TB/day × 365 = 365 TB per year."},
 {text:"معدل الكاميرا الواحدة (2 GB/day) بالثانية تقريباً:",opts:["0.023 MB/s","2.3 MB/s","11.5 MB/s","690 MB/s"],correct:0,part:"p15",why:"2,000 MB ÷ 86,400 s ≈ 0.023 MB/s."},
 {text:"\"Managing data quality, security, privacy and compliance\" ده تعريف:",opts:["Data Engineering","Data Analytics","Data Governance","Distributed Computing"],correct:2,part:"p16",why:"Data Governance: Managing data quality, security, privacy and compliance."}],
en:[
 {text:"According to the Global Data Growth curve, the forecast for 2030 is:",opts:["47 ZB","120 ZB","181 ZB","2.5 quintillion bytes"],correct:2,part:"p2",why:"2010: 2 · 2015: 12 · 2020: 47 · 2025: 120 · 2030: 181 ZB."},
 {text:"Single server (vertical scaling) and batch processing are characteristics of:",opts:["Modern Big Data Requirements","Traditional Databases","NoSQL","Data Lakes"],correct:1,part:"p3",why:"They are in the Traditional Databases column: Designed for a Different Era."},
 {text:"The original 3Vs are:",opts:["Volume, Velocity, Value","Volume, Velocity, Variety","Variety, Veracity, Value","Volume, Veracity, Value"],correct:1,part:"p4",why:"The Original 3Vs: Volume, Velocity, Variety."},
 {text:"\"Big Data is not just about big data, it is about ___\":",opts:["faster servers","better data and real value","more storage","cheaper hardware"],correct:1,part:"p4",why:"Key Insight: it is about better data and real value."},
 {text:"The lecture defines Velocity as:",opts:["The amount of data stored","The speed at which data is generated, transmitted, and processed","Different formats","Accuracy of data"],correct:1,part:"p6",why:"Velocity refers to the speed at which data is generated, transmitted, and processed."},
 {text:"In the smart city example, road sensors produce roughly:",opts:["5 records/second","10 records/second","100 records/second","1000 records/second"],correct:3,part:"p7",why:"Road Sensors ~1000 records/second, GPS ~10, Public Transport ~5, Mobile Apps ~100."},
 {text:"JSON, XML and log files are examples of:",opts:["Structured","Semi-Structured","Unstructured","Raw Data"],correct:1,part:"p8",why:"Semi-Structured: JSON, XML, log files, API data, sensor data."},
 {text:"The engineering solution that stores every data type as it is:",opts:["Data Lakes","RDBMS","Batch processing","Data Validation"],correct:0,part:"p9",why:"Data Lakes (store all data types)."},
 {text:"\"Age: 250\" is an example of:",opts:["Impossible values (Veracity)","Velocity","Variety","Value"],correct:0,part:"p10",why:"From the Real-World Examples under Veracity: impossible values."},
 {text:"\"Garbage In → Garbage Out\" describes the impact of:",opts:["Large Volume","Poor Data Quality","High Velocity","Variety"],correct:1,part:"p10",why:"The Impact of Poor Data Quality: poor data leads to poor decisions."},
 {text:"According to Value in Numbers, predictive analytics cuts costs by about:",opts:["20%","30%","40%","90%"],correct:1,part:"p11",why:"20% higher revenue · 30% cost reduction · 40% better customer satisfaction."},
 {text:"Kafka and Spark Streaming are the Key Technologies for which V in the System Design table?",opts:["Volume","Velocity","Variety","Veracity"],correct:1,part:"p12",why:"Velocity: Real-time processing · Low latency · Stream architecture → Spark Streaming, Kafka."},
 {text:"500 cameras × 2 GB/day. What is the yearly volume?",opts:["30 TB","365 TB","730 TB","1.8 PB"],correct:1,part:"p14",why:"1 TB/day × 365 = 365 TB per year."},
 {text:"One camera at 2 GB/day produces roughly how much per second?",opts:["0.023 MB/s","2.3 MB/s","11.5 MB/s","690 MB/s"],correct:0,part:"p15",why:"2,000 MB ÷ 86,400 s ≈ 0.023 MB/s."},
 {text:"\"Managing data quality, security, privacy and compliance\" is the definition of:",opts:["Data Engineering","Data Analytics","Data Governance","Distributed Computing"],correct:2,part:"p16",why:"Data Governance: Managing data quality, security, privacy and compliance."}]
},

keyPoints:{
ar:[
 "الـ 5Vs: Volume (How much?) · Velocity (How fast?) · Variety (What types?) · Veracity (Can we trust it?) · Value (What useful outcomes?).",
 "الـ 3Vs الأصلية Volume و Velocity و Variety، واتضاف Veracity و Value: <em>better data and real value</em>.",
 "Volume بيوصّل لـ Hadoop/HDFS · Velocity لـ Spark Streaming و Kafka · Variety لـ NoSQL · Veracity لـ Data Engineering · Value لـ Analytics و AI.",
 "Semi-structured: JSON, XML, log files, API data. الـ Unstructured هي 80–90% من داتا العالم.",
 "مشاكل الـ Veracity: Missing, Duplicate, Incorrect/Noisy, Inconsistency, Bias. و Garbage In → Garbage Out.",
 "Data itself has no value: Raw Data ← Information ← Analytics ← Knowledge ← Decision ← Business Value.",
 "500 كاميرا × 2 GB = 1 TB/يوم = 30 TB/شهر = 365 TB/سنة. والسرعة ≈ 11.5 MB/s ≈ 690 MB/دقيقة.",
 "Uber: Dominant V = Velocity. وسلسلة الـ real-time: Collect ← Process ← Detect ← Respond ← Value."],
en:[
 "The 5Vs: Volume (How much?) · Velocity (How fast?) · Variety (What types?) · Veracity (Can we trust it?) · Value (What useful outcomes?).",
 "The original 3Vs were Volume, Velocity and Variety; Veracity and Value were added: <em>better data and real value</em>.",
 "Volume leads to Hadoop/HDFS · Velocity to Spark Streaming and Kafka · Variety to NoSQL · Veracity to Data Engineering · Value to Analytics and AI.",
 "Semi-structured: JSON, XML, log files, API data. Unstructured is 80–90% of the world's data.",
 "Veracity issues: Missing, Duplicate, Incorrect/Noisy, Inconsistency, Bias. Garbage In → Garbage Out.",
 "Data itself has no value: Raw Data → Information → Analytics → Knowledge → Decision → Business Value.",
 "500 cameras × 2 GB = 1 TB/day = 30 TB/month = 365 TB/year. Speed ≈ 11.5 MB/s ≈ 690 MB/minute.",
 "Uber: Dominant V = Velocity. The real-time chain: Collect → Process → Detect → Respond → Value."]
},

glossary:[
 ["Volume","كمية الداتا اللي بتتولد وتتخزن وتتعالج","The amount of data generated, stored and processed"],
 ["Velocity","سرعة توليد ونقل ومعالجة الداتا","The speed at which data is generated, transmitted and processed"],
 ["Variety","أنواع وأشكال الداتا المختلفة","Different types and formats of data"],
 ["Veracity","دقة وجودة ومصداقية الداتا","The accuracy, quality and trustworthiness of data"],
 ["Value","الـ insights والمنافع اللي بتطلع من الداتا","The useful insights and benefits obtained from data"],
 ["Stream processing","معالجة الداتا وهي جاية بدل ما تستنى تتخزن","Processing data as it arrives rather than after storing it"],
 ["Low latency","تأخير قليل بين وصول الداتا والاستجابة","A short delay between data arriving and the response"],
 ["Throughput","كمية الداتا المعالجة في وحدة الزمن","The amount of data processed per unit of time"],
 ["Data Lake","مخزن بيشيل كل أنواع الداتا زي ما هي","A store that holds every data type as it is"],
 ["ETL / ELT","Extract, Transform, Load: سحب وتحويل وتحميل الداتا","Extract, Transform, Load: moving and reshaping data"],
 ["Garbage In → Garbage Out","داتا وحشة تطلّع قرارات وحشة","Poor data leads to poor decisions"],
 ["Data Lineage","تتبع مصدر الداتا وتاريخها","Tracking where data came from and its history"],
 ["Data Analytics","تحليل الداتا لاكتشاف أنماط و insights","Analysing data to discover patterns and insights"],
 ["Data Engineering","تصميم وبناء أنظمة جمع وتخزين ومعالجة الداتا","Designing and building systems to collect, store and process data"],
 ["Distributed Computing","معالجة وتخزين الداتا على أجهزة كتير","Processing and storing data across multiple machines"],
 ["Data Governance","إدارة جودة وأمان وخصوصية الداتا والالتزام","Managing data quality, security, privacy and compliance"],
 ["Apache Kafka","منصة لنقل الـ data streams","A platform for moving data streams"]
],

tables:[
 {title:{ar:"الـ 5Vs والتكنولوجيات",en:"The 5Vs and their technologies"},head:{ar:["V","السؤال","التكنولوجيا"],en:["V","Question","Technology"]},en:[0],
  rows:[["Volume","How much data?","Hadoop, HDFS"],["Velocity","How fast?","Spark Streaming, Kafka"],["Variety","What types of data?","NoSQL (MongoDB, Cassandra)"],["Veracity","Can we trust the data?","Data Engineering (ETL, governance)"],["Value","What useful outcomes?","Cloud Analytics & AI"]]},
 {title:{ar:"حسبة الكاميرات (500 × 2 GB/يوم)",en:"The camera calculation (500 × 2 GB/day)"},head:{ar:["المقياس","القيمة"],en:["Measure","Value"]},
  rows:[[{ar:"في اليوم",en:"Per day"},"1 TB"],[{ar:"في الشهر",en:"Per month"},"30 TB"],[{ar:"في السنة",en:"Per year"},"365 TB"],[{ar:"كاميرا واحدة",en:"One camera"},"≈ 0.023 MB/s"],[{ar:"كل الكاميرات",en:"All cameras"},"≈ 11.5 MB/s"],[{ar:"في الدقيقة",en:"Per minute"},"≈ 690 MB"]]}
]
};
