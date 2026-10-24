/* Big Data · Lecture 03 · Data Acquisition and Integration
   Source: "Lec_03_Intro_to_BD-2.pdf" (INF3101, Dr. Mohammed Al-Gunaid, ECU), 47 slides (image-only). */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"ليه الـ Data Acquisition مهم",
 idea:"من غير ما تجمع الداتا وتدمجها صح، مفيش تحليل ولا insights. الداتا لازم تتجمع وتتدمج وتتجهز قبل ما تتستخدم.",
 body:`<p>سلايد <span class="en">Why Data Acquisition Matters</span> بيقول: <strong>\"No Data. No Smarter Cities.\"</strong></p>
 <table><tr><th>لو...</th><th>النتيجة</th></tr>
 <tr><td class="en">NO DATA</td><td>No analytics, no insights.</td></tr>
 <tr><td class="en">NO COLLECTION</td><td>Important information is lost.</td></tr>
 <tr><td class="en">NO INTEGRATION</td><td>Fragmented view, limited value.</td></tr>
 <tr><td class="en">GARBAGE IN</td><td>Garbage out.</td></tr></table>
 <p>والحل: <span class="en">ACQUIRE → INTEGRATE → PREPARE → USE</span>. و<strong>High-Quality, Integrated Data</strong> هي أساس الأنظمة الذكية والمدن الذكية.</p>
 <h3>Lecture 03 Roadmap</h3>
 <p>المحاضرة ماشية في 7 خطوات: <span class="en">Data Sources</span> (مصادر كتير) ← <span class="en">Data Acquisition</span> (جمع الداتا من كل حتة) ← <span class="en">Data Integration</span> (دمجها في صورة كاملة) ← <span class="en">Data Pipelines</span> (أتمتة تدفق الداتا) ← <span class="en">Unified Data Platform</span> (تخزين scalable) ← <span class="en">Analytics &amp; AI</span> ← <span class="en">Smart City Outcomes</span>.</p>
 <p>والشريط اللي تحت كل سلايد: <span class="en">DATA → INGESTION → INTEGRATION → INSIGHT → VALUE</span>.</p>
 <p>ومشكلة المدينة الذكية لسه هي هي: كاميرات (5,000+، فيديو)، حساسات طرق (50,000+)، عربيات بـ GPS (100,000+)، Smart Parking، تطبيقات موبايل، وخدمات طقس. كلها بتولّد داتا باستمرار، فهل قاعدة بيانات تقليدية تقدر تديرها بكفاءة؟</p>`,
 example:"زي مطبخ مطعم: لو مفيش خضار (No Data) مفيش أكل. لو الخضار وصل بس محدش استلمه (No Collection) باظ. لو كل طباخ عنده حتة من الوصفة ومحدش جمّعهم (No Integration) الطبق ناقص. ولو الخضار بايظ أصلاً (Garbage In) الأكل هيطلع وحش مهما كان الشيف شاطر.",
 mistake:"افتكار إن الـ Big Data بتبدأ من التحليل والـ ML. المحاضرة دي بتأكد إن أول خطوة هي الجمع (Acquisition) والدمج (Integration)، ومن غيرهم كل اللي بعدهم مالوش لازمة.",
 linkback:"في Lecture 2 شفنا Garbage In → Garbage Out تحت الـ Veracity. هنا نفس الجملة بس من زاوية جمع ودمج الداتا.",
 q:{text:"حسب السلايد، \"NO INTEGRATION\" بتأدي لإيه؟",opts:["No analytics, no insights","Important information is lost","Fragmented view, limited value","Garbage out"],correct:2,why:"No Data → no insights · No Collection → info lost · No Integration → fragmented view, limited value · Garbage In → Garbage Out."}},

{id:"p2",title:"يعني إيه Data Acquisition، ودورة حياته",
 idea:"Data acquisition هو جمع الداتا الخام من مصادر كتير بطرق أوتوماتيك عشان التحليل والتخزين والقرار. وهو أول خطوة لعالم data-driven.",
 body:`<div class="box idea"><span class="en">Data acquisition is the process of collecting raw data from multiple sources using automated methods for analysis, storage, and decision-making.</span></div>
 <ul><li><span class="en">Collecting Raw Data</span>: الحصول على الداتا من مصادر مختلفة.</li>
 <li><span class="en">Multiple Data Sources</span>: ناس، أجهزة، أنظمة، وحساسات.</li>
 <li><span class="en">Automated Processes</span>: جمع مستمر و scalable.</li>
 <li><span class="en">Continuous Operation</span>: real-time و batch.</li></ul>
 <p>والـ Data Acquisition بيعمل: <span class="en">Collect | Transfer | Validate | Store</span>، والنتيجة: Stored Data ← Processed Data ← Analytics ← Insights ← Smarter Decisions.</p>
 <h3>Data Acquisition Lifecycle (6 خطوات)</h3>
 <table><tr><th>#</th><th>المرحلة</th><th>بتعمل إيه</th><th>أمثلة</th></tr>
 <tr><td>1</td><td class="en">Data Sources</td><td>Generate real-world data</td><td>Traffic cameras, IoT sensors, GPS, mobile apps, social media, enterprise systems</td></tr>
 <tr><td>2</td><td class="en">Data Collection</td><td>Capture data from sources</td><td>APIs, streaming ingestion, batch collection, database extraction, file collection (CSV, JSON, logs)</td></tr>
 <tr><td>3</td><td class="en">Data Transfer</td><td>Move data to storage</td><td>Network protocols (HTTP, FTP, MQTT), secure transmission, security (encryption, access control), high throughput</td></tr>
 <tr><td>4</td><td class="en">Data Storage</td><td>Keep data for processing</td><td>Data lake (raw data), distributed storage, scalable infrastructure, cloud and on-premises, high availability</td></tr>
 <tr><td>5</td><td class="en">Data Processing</td><td>Prepare data for analysis</td><td>Cleaning, transformation, integration, enrichment, validation, format conversion</td></tr>
 <tr><td>6</td><td class="en">Analytics &amp; Value</td><td>Turn data into intelligence</td><td>Dashboards, ML, predictive analytics, real-time insights, better decisions</td></tr></table>`,
 example:"تطبيق توصيل: (1) موبايل المندوب بيطلّع GPS، (2) الـ app بيجمعه كل ٥ ثواني، (3) بيتبعت للسيرفر بـ HTTPS، (4) بيتخزن، (5) بيتنضف (نشيل النقط اللي GPS فيها قافز)، (6) بيظهر على الخريطة ويحسب وقت الوصول.",
 mistake:"الخلط بين Data Collection و Data Transfer. الـ Collection هو التقاط الداتا من المصدر (API، sensor). الـ Transfer هو نقلها لمكان التخزين بأمان (بروتوكولات زي HTTP و MQTT وتشفير).",
 linkback:"المرحلة 6 (Analytics & Value) هي الـ Value من الـ 5Vs، وكل المراحل اللي قبلها هي الشغل اللي بيخلي الوصول ليها ممكن.",
 q:{text:"MQTT و HTTP و FTP بيظهروا في أنهي مرحلة من Data Acquisition Lifecycle؟",opts:["Data Sources","Data Collection","Data Transfer","Data Processing"],correct:2,why:"Data Transfer: Move data to storage، وفيها Network Protocols (HTTP, FTP, MQTT)."}},

{id:"p3",title:"مصادر الداتا: بشر، أجهزة، ومؤسسات",
 idea:"الداتا جاية من 3 أنواع مصادر: Human-generated (اللي الناس بتعمله)، Machine-generated (حساسات وأجهزة من غير تدخل بشري)، و Enterprise (أنظمة الشركات).",
 body:`<h3>Human-Generated Data</h3>
 <p>الناس بتعمل كمية ضخمة من الداتا كل يوم من نشاطها الرقمي وتواصلها:</p>
 <ul><li><span class="en">Social Media</span>: بوستات، صور، فيديوهات، لايكات، هاشتاجات.</li>
 <li><span class="en">Emails</span>: إيميلات شخصية وشغل، مرفقات، metadata (الوقت، المرسل).</li>
 <li><span class="en">Documents</span>: تقارير، عروض، spreadsheets.</li>
 <li><span class="en">Online Forms</span>: تسجيل، استبيانات، feedback.</li>
 <li><span class="en">Reviews and Ratings</span>: تقييمات منتجات وخدمات، آراء.</li>
 <li><span class="en">Images and Multimedia</span>: صور، فيديو، صوت.</li></ul>
 <h3>Machine-Generated Data</h3>
 <p>أجهزة وحساسات بتولّد داتا كتير باستمرار <strong>من غير تدخل بشري</strong>:</p>
 <ul><li><span class="en">Sensors</span>: بيئة، مرور، جودة هوا، ضوضاء، حرارة. (Real-time environment data)</li>
 <li><span class="en">IoT Devices</span>: كاميرات مراقبة، عدادات ذكية، wearables، أجهزة البيت الذكي.</li>
 <li><span class="en">GPS and Telematics</span>: مكان العربية وسرعتها وحركتها، إدارة أساطيل.</li>
 <li><span class="en">Industrial Systems</span>: logs المكن، حالة المعدات، predictive maintenance.</li>
 <li><span class="en">Network Logs</span>: system logs، access logs، أحداث أمان، performance metrics.</li>
 <li><span class="en">Weather and Environmental Systems</span>.</li></ul>
 <p>خصائصها: <span class="en">Continuous Generation · High Velocity · Time-Series Data · Multiple Devices · Reliable and Automated</span>.</p>
 <h3>Enterprise Data Sources</h3>
 <table><tr><th>المصدر</th><th>الداتا</th></tr>
 <tr><td class="en">ERP Systems (SAP)</td><td>المالية والمحاسبة، المشتريات، سلسلة الإمداد، الموارد البشرية (core business operations data)</td></tr>
 <tr><td class="en">CRM Systems (Salesforce)</td><td>بروفايلات العملاء، المبيعات، الشكاوى، الحملات (customer and market data)</td></tr>
 <tr><td class="en">Databases (SQL Server, Oracle, MySQL)</td><td>المعاملات، الداتا التشغيلية (trusted and structured data)</td></tr>
 <tr><td class="en">Web Applications</td><td>نشاط المستخدمين، clickstream، الجلسات (digital interaction data)</td></tr>
 <tr><td class="en">Business Logs</td><td>system logs، application logs، security logs، audit trails</td></tr>
 <tr><td class="en">External Enterprise Data</td><td>داتا الشركاء والموردين والحكومة، open data</td></tr></table>`,
 example:"في كلية: الطلبة بيكتبوا بوستات في جروب الدفعة (Human). الكروت الذكية على البوابة بتسجل دخول وخروج كل طالب (Machine). نظام شئون الطلبة فيه الدرجات والمصاريف (Enterprise).",
 mistake:"افتكار إن الصور والفيديوهات دايماً Human-generated. صورة صورتها بموبايلك Human، بس فيديو كاميرا المراقبة اللي شغالة 24 ساعة Machine-generated، لأن مفيش حد بيدوس record.",
 linkback:"تقسيم Human/Machine نفسه اللي في Lecture −1، والمحاضرة دي بتضيف نوع تالت: Enterprise Data Sources (ERP و CRM).",
 q:{text:"نظام ERP زي SAP بيدّي داتا إيه أساساً؟",opts:["Customer profiles and sales","Core business operations data (finance, procurement, HR)","Sensor readings","Social media posts"],correct:1,why:"ERP: Finance and accounting, procurement, supply chain, inventory, HR = core business operations data. أما الـ CRM فهو داتا العملاء."}},

{id:"p4",title:"IoT و GPS و Social Media، وانفجار الداتا",
 idea:"IoT بيدّي داتا مستمرة 24/7 وسريعة و time-series. GPS بيوري الناس رايحة فين. السوشيال ميديا بتحوّل صوت الناس لداتا. والكل مع بعض بيعمل انفجار: 175 ZB متوقعة سنة 2030.",
 body:`<h3>IoT Data Generation</h3>
 <ul><li><span class="en">Continuous Sensing</span>: جمع داتا 24/7 من البيئة.</li>
 <li><span class="en">High Velocity</span>: real-time data streams كبيرة.</li>
 <li><span class="en">Time-Series Data</span>: داتا متسلسلة ومعاها timestamps.</li>
 <li><span class="en">Real-Time Insights</span>: اكتشاف واستجابة فورية.</li></ul>
 <p>السلسلة: <span class="en">IoT Sensors → Data Transmission (Wireless, Cellular, 5G, LPWAN) → Data Ingestion (stream processing and storage) → Real-Time Analytics → Smarter City Services</span>.</p>
 <h3>Mobile and GPS Data</h3>
 <p><span class="en">Location Updates</span> (GPS coordinates، cell tower triangulation، Wi-Fi positioning) · <span class="en">Navigation Data</span> (origin/destination، الطرق، الزحمة) · <span class="en">Mobility Patterns</span> (رحلات يومية، ساعات الذروة، population density maps) · <span class="en">User Activities</span> (check-ins، بحث، social data).</p>
 <h3>Social Media Streams</h3>
 <p>Posts (اللي الناس بتفكر فيه) · Comments (اللي بتقوله) · Images (اللي بتشوفه) · Video · Reactions (اللي بتحسه) · Hashtags (اللي trending). والاستخدام: مراقبة المرور، اكتشاف الحوادث، فهم احتياجات المواطنين، قياس الرأي العام.</p>
 <h3>The Data Explosion (أرقام السلايد)</h3>
 <table><tr><th>2010</th><th>2015</th><th>2020</th><th>2025</th><th>2030 (est.)</th></tr>
 <tr><td>2 ZB</td><td>12 ZB</td><td>33 ZB</td><td>64 ZB</td><td><strong>175 ZB</strong></td></tr></table>
 <p>و: 5.8B مستخدم إنترنت سنة 2024 · 500 ساعة فيديو بتترفع كل دقيقة · 2.5 quintillion bytes كل يوم · <strong>85%</strong> من الداتا بتتولد <strong>بره قواعد البيانات التقليدية</strong>. السبب: More People · More Devices · More Systems · More Channels.</p>`,
 example:"خريطة جوجل بتعرف إن الطريق زحمة من غير ولا كاميرا: موبايلات آلاف السواقين بتبعت أماكنها، ولو كلهم ماشيين بـ 10 كم/س على طريق سرعته 80، يبقى فيه زحمة. ده Mobile and GPS Data بيتحول لـ insight.",
 mistake:"الأرقام هنا مختلفة عن Lecture 2: هناك 47 ZB سنة 2020 و 181 ZB سنة 2030، وهنا 33 ZB و 175 ZB. لو جالك سؤال حدد المحاضرة. والرقم المهم هنا: 85% من الداتا بره الـ traditional databases.",
 linkback:"الـ IoT والـ GPS دول Machine-generated، والسوشيال ميديا Human-generated، من التقسيم في الجزء اللي فات.",
 q:{text:"حسب سلايد The Data Explosion، نسبة الداتا اللي بتتولد بره قواعد البيانات التقليدية:",opts:["15%","50%","85%","90%"],correct:2,why:"85% of data generated outside traditional databases."}},

{id:"p5",title:"طرق جمع الداتا الستة",
 idea:"6 طرق: Batch (دوري)، Streaming (real-time)، API (خدمات خارجية)، Database Extraction (من قواعد بيانات)، File-Based (ملفات)، و Sensor (أجهزة IoT).",
 body:`<table><tr><th>#</th><th>الطريقة</th><th>الوصف</th><th>أمثلة</th></tr>
 <tr><td>1</td><td class="en">Batch Acquisition</td><td>Collect data periodically: scheduled، يومي/شهري، داتا تاريخية، أحجام كبيرة، lower complexity</td><td>Logs, reports</td></tr>
 <tr><td>2</td><td class="en">Streaming Acquisition</td><td>Capture real-time data: تدفق مستمر، low latency، event-driven، high velocity</td><td>Sensors, IoT</td></tr>
 <tr><td>3</td><td class="en">API-Based Collection</td><td>Access external services: REST APIs، JSON/XML، external data providers، real-time or batch</td><td>Maps, payments, weather</td></tr>
 <tr><td>4</td><td class="en">Database Extraction</td><td>Collect data from databases: SQL queries، full or incremental، change data capture</td><td>ERP, CRM</td></tr>
 <tr><td>5</td><td class="en">File-Based Acquisition</td><td>Import files and logs: أشكال كتير، يدوي أو أوتوماتيك، bulk transfer</td><td>CSV, JSON, logs</td></tr>
 <tr><td>6</td><td class="en">Sensor Data Collection</td><td>Acquire from IoT devices: continuous monitoring، time-series، edge or cloud collection</td><td>Traffic, weather</td></tr></table>
 <p>والسلسلة: <span class="en">Data Sources → Acquisition → Transfer → Storage → Processing → Insights → Smarter Cities</span>. والمدن الذكية بتستخدم <strong>كذا طريقة</strong> مع بعض عشان تجيب داتا من كل حتة.</p>
 <h3>صنّف: أنهي طريقة؟</h3>
 <div class="drill" data-drill="methods"></div>`,
 example:"تطبيق طقس: بيسحب درجة الحرارة من OpenWeather API (API-Based)، وبيستقبل قراءات من محطات الأرصاد كل دقيقة (Sensor/Streaming)، وكل ليلة بيستورد ملف CSV بالأرقام التاريخية من الحكومة (File-Based/Batch).",
 mistake:"افتكار إن لازم تختار طريقة واحدة. السلايد بيقول Smart Cities Use Multiple Acquisition Methods، وفي الآخر هتشوف إن الـ Batch والـ Streaming Complementary Approaches.",
 linkback:"كل طريقة بتناسب نوع مصدر من الجزء اللي فات: Sensor للـ machine-generated، Database Extraction للـ enterprise، API للـ web و external data.",
 q:{text:"\"Change data capture\" و \"full or incremental\" من خصائص أنهي طريقة؟",opts:["Streaming Acquisition","API-Based Collection","Database Extraction","Sensor Data Collection"],correct:2,why:"Database Extraction: SQL queries · Full or incremental · Change data capture · Structured data · Enterprise systems."}},

{id:"p6",title:"Batch مقابل Streaming",
 idea:"Batch: بتجمع كمية كبيرة كل فترة (يومي، أسبوعي، شهري) وتعالجها بعدين. Streaming: بتلقط وتعالج الداتا وهي جاية لحظياً. والاتنين بيكملوا بعض.",
 body:`<h3>Batch Acquisition</h3>
 <p>بيجمع الداتا في <strong>أوقات محددة</strong>، ويخزن كميات كبيرة عشان تتعالج بعدين.</p>
 <ul><li><span class="en">Scheduled Collection</span>: على فترات ثابتة (كل ساعة، كل يوم).</li><li><span class="en">Large Volumes</span>: بيتعامل مع داتا تاريخية كبيرة بكفاءة.</li><li><span class="en">Stored for Later Processing</span>: بيتخزن ويتعالج في batches، مش real-time.</li><li><span class="en">Lower Complexity</span>: معمارية أبسط من الـ streaming.</li></ul>
 <p>Workflow: Data Sources ← Scheduled Collection (daily, weekly, monthly) ← Batch Transfer (full or incremental) ← Storage (Data Lake / Data Warehouse).</p>
 <h3>Streaming Acquisition</h3>
 <p>Real-Time Data Sources ← <span class="en">Streaming Ingestion</span> (Apache Kafka، Apache Flink، Amazon Kinesis) ← <span class="en">Stream Processing</span> (Spark Streaming: event-driven analytics، window operations) ← <span class="en">Real-Time Storage</span> (Redis in-memory، NoSQL، Data Lake HDFS/S3) ← <span class="en">Real-Time Analytics</span> (dashboards، alerts، anomaly detection).</p>
 <p>خصائصه: Continuous · Low Latency · High Volume · Event-Driven · Real Impact.</p>
 <h3>المقارنة</h3>
 <table><tr><th></th><th>Batch</th><th>Streaming</th></tr>
 <tr><td>الجمع</td><td>Periodic: daily, weekly, or monthly</td><td>Continuous: data arrives in real-time</td></tr>
 <tr><td>الميزة</td><td>Large volumes: massive historical data</td><td>Low latency: immediate availability</td></tr>
 <tr><td>المعمارية</td><td>Simpler: easier to implement and manage</td><td>Event-driven: processes events as they happen · scalable for high-velocity data</td></tr>
 <tr><td>التكلفة</td><td>Lower cost</td><td>—</td></tr>
 <tr><td>مناسب لـ</td><td>Reports, analytics, model training</td><td>Monitoring, alerts, real-time decisions</td></tr>
 <tr><td>أمثلة</td><td>Sales data, logs, transaction records</td><td>Traffic data, sensor data, social media feeds</td></tr>
 <tr><td>Advantages / Limitations</td><td>✓ داتا كبيرة، موثوق، رخيص، ممتاز للتحليل التاريخي · ✗ مش real-time، latency أعلى، أقل مناسبة للأحداث اللحظية</td><td>—</td></tr></table>
 <p><strong>Complementary Approaches</strong>: <span class="en">Use Batch for Historical Insights and Streaming for Real-Time Actions</span>. \"Same Data. Different Timing. Bigger Impact.\"</p>
 <h3>صنّف: Batch ولا Streaming؟</h3>
 <div class="drill" data-drill="batch"></div>`,
 example:"البنك: كشف الحساب الشهري بيتعمل batch آخر الشهر (مش مستعجل). لكن رسالة \"تم سحب 500 جنيه من كارتك\" لازم تيجي فوراً، streaming. نفس الداتا (المعاملات)، توقيت مختلف.",
 mistake:"افتكار إن الـ Streaming أحسن من الـ Batch في كل حاجة. الـ Batch أبسط وأرخص وأحسن لتدريب الموديلات والتقارير التاريخية. السلايد بيقول complementary، مش واحد بيلغي التاني.",
 linkback:"الـ Streaming هو الرد الهندسي على الـ Velocity في Lecture 2، وأدواته (Kafka، Spark Streaming، Flink) هي نفس Key Technologies اللي شفناها هناك.",
 q:{text:"أنهي حالة الأنسب ليها Batch Acquisition؟",opts:["تنبيه لحظي لما حساس يكتشف حريق","تدريب موديل ML على مبيعات السنة اللي فاتت","تتبع عربيات الإسعاف على الخريطة","كشف احتيال وقت الدفع"],correct:1,why:"Batch مناسب لـ Reports, analytics, model training على داتا تاريخية. الباقي محتاج real-time."}},

{id:"p7",title:"الجمع بالـ API وبالاستخراج من قواعد البيانات",
 idea:"API: بتطلب الداتا من خدمة خارجية (GET/POST/PUT/DELETE) وترجعلك JSON. Database Extraction: بتتصل بالقاعدة، تعمل query، وتطلّع بس اللي محتاجه.",
 body:`<h3>API-Based Data Collection</h3>
 <p><strong>External Data Sources</strong>: Weather APIs، Maps &amp; Location APIs، Transport APIs، Open Data Portals، Social Media APIs، Enterprise APIs، E-commerce APIs. والاتصال عن طريق <span class="en">HTTPS</span>.</p>
 <table><tr><th>API Request</th><th>العملية</th></tr>
 <tr><td class="en">GET</td><td>Retrieve data (Read)</td></tr>
 <tr><td class="en">POST</td><td>Send data (Create)</td></tr>
 <tr><td class="en">PUT</td><td>Update data (Modify)</td></tr>
 <tr><td class="en">DELETE</td><td>Remove data (Delete)</td></tr></table>
 <p><span class="en">REST API</span>: standard and widely used. والـ response بيرجع <span class="en">JSON</span>: lightweight وسهل الجهاز يقراه:</p>
 <pre><code>{ "status": "success",
  "data": { "temperature": 28, "city": "Cairo",
            "condition": "Sunny", "timestamp": "2024-11-01T10:00:00Z" } }</code></pre>
 <p>Popular APIs: OpenWeather، Google Maps، Twitter/X، YouTube، City Open Data، AWS، Microsoft Azure، Google Cloud. والاستخدامات: real-time analytics، smart transportation، environmental monitoring، citizen services.</p>
 <h3>Database Extraction</h3>
 <p><strong>Source Databases</strong>: MySQL (operational)، PostgreSQL (enterprise)، Oracle (business)، SQL Server (organizational)، MongoDB (semi-structured)، وقواعد legacy.</p>
 <p><strong>Data Extraction Process</strong>: 1. Connect to Database (بأمان) ← 2. Run Queries ← 3. Extract Data (Full or incremental) ← 4. Export Data (structured formats) ← 5. Transfer to Target (pipeline أو storage).</p>
 <pre><code>SELECT id, vehicle_id, timestamp, location, speed
FROM traffic_data
WHERE timestamp &gt;= '2024-11-01'
ORDER BY timestamp;</code></pre>
 <p><strong>Extract Only What You Need</strong>: يقلل نقل الداتا ويحسّن الكفاءة. والـ output ممكن يبقى: CSV (tabular، بسيط ومنتشر)، JSON (structured، API-ready)، <span class="en">Parquet</span> (optimized format لأنظمة الـ Big Data)، XML (hierarchical، system integration).</p>`,
 example:"تطبيق مواصلات: بيعمل GET على Google Maps API بموقعك ووجهتك، يرجعله JSON فيه الطريق والوقت. وكل ليلة بيعمل SELECT من قاعدة الرحلات بتاعته على رحلات اليوم بس (incremental) عشان يحدّث التقارير.",
 mistake:"افتكار إن Full extraction أحسن عشان أضمن. الـ incremental (اللي اتغير بس، زي WHERE timestamp >= ...) أسرع وأخف على القاعدة. والسلايد بيقول صراحةً: Extract Only What You Need.",
 linkback:"API و Database Extraction هما الطريقتين 3 و 4 من الطرق الستة في الجزء 5.",
 q:{text:"في REST API، أنهي method بتستخدمها عشان تجيب داتا (Read)؟",opts:["POST","PUT","GET","DELETE"],correct:2,why:"GET = Retrieve data (Read) · POST = Create · PUT = Update · DELETE = Delete."}},

{id:"p8",title:"الجمع من الملفات والحساسات والويب",
 idea:"File-based: الأبسط والأشهر، بيستورد CSV و Excel و JSON و logs. Sensor: داتا IoT time-series سريعة. Web: crawling و scraping و APIs، وليه تحديات قانونية وتقنية.",
 body:`<h3>File-Based Acquisition</h3>
 <p>بيجمع الداتا من ملفات بأشكال مختلفة: <span class="en">Widely Used</span> (بسيط ومنتشر) · <span class="en">Multiple Formats</span> (structured و semi و unstructured) · <span class="en">Flexible Sources</span> · <span class="en">Easy to Implement</span> (ممكن يتأتمت ويتجدول).</p>
 <table><tr><th>الصيغة</th><th>النوع</th></tr>
 <tr><td class="en">CSV</td><td>Tabular data, simple format</td></tr>
 <tr><td class="en">Excel</td><td>Spreadsheets and business data</td></tr>
 <tr><td class="en">JSON</td><td>Semi-structured data, APIs</td></tr>
 <tr><td class="en">XML</td><td>Structured data, data exchange</td></tr>
 <tr><td class="en">Log Files</td><td>System logs, application logs</td></tr>
 <tr><td class="en">PDF</td><td>Reports and documents</td></tr>
 <tr><td class="en">Images / Video / Audio</td><td>Multimedia</td></tr></table>
 <p>المصادر: Enterprise systems (تقارير، dumps)، Applications، IoT and Sensors (log files)، Open Data Portals، Documents and Records (PDF، scanned).</p>
 <h3>Sensor Data Collection</h3>
 <p>أنواع الحساسات: Environmental (حرارة، رطوبة، AQI، ضوضاء) · Traffic and Road (عدّ العربيات، السرعة) · Surveillance (CCTV، ANPR لوحات العربيات) · Weather Stations · Industrial and Utility (ضغط، flow rate، استهلاك طاقة، جودة مياه) · IoT Devices and Wearables.</p>
 <p>خصائص داتا الحساسات: <span class="en">High Velocity · Time-Series · Continuous Streams · Large Volume · Variety of Sensors · Needs Integration</span>. والسلسلة: Sense Real World ← Transmit Data ← Store and Integrate ← Analyze and Predict ← Enable Smarter Decisions.</p>
 <h3>Web Data Collection</h3>
 <p><strong>Collection Methods</strong>: <span class="en">Web Crawlers</span> (تصفح أوتوماتيك) · <span class="en">Web Scraping</span> (استخراج داتا structured) · APIs · <span class="en">Browser Automation</span> (محاكاة تفاعل المستخدم) · Scheduled Collection · Cloud Services.</p>
 <p><strong>Challenges</strong>: Access restrictions (anti-scraping)، Dynamic content (صفحات JavaScript)، Large data volume، Data quality (noise وداتا مش مهمة)، <span class="en">Legal and ethical issues</span> (terms of service والخصوصية)، Changing web structures (الصفحات بتتغير).</p>`,
 example:"لو عايز تعرف أسعار الشقق في التجمع: Web Scraping من مواقع العقارات. بس الموقع ممكن يحجبك (access restrictions)، وممكن يغيّر تصميمه بكرة فالكود يبوظ (changing structures)، ولازم تحترم شروط الاستخدام (legal and ethical).",
 mistake:"افتكار إن Web Scraping مسموح دايماً عشان الداتا ظاهرة على الموقع. السلايد بيحط Legal and ethical issues (terms of service and privacy) من ضمن التحديات، وتحت الـ Smart City: Responsible Collection, Sustainable Use.",
 linkback:"ملفات الـ CSV و JSON هي نفس الـ output formats في الـ database extraction، والـ JSON هو نفس الـ semi-structured من Lecture 2.",
 q:{text:"أنهي واحدة من دول من تحديات Web Data Collection في السلايد؟",opts:["Dynamic content و Changing web structures","Low latency","Batch processing","Schema-on-write"],correct:0,why:"Challenges: Access restrictions · Dynamic content · Large data volume · Data quality · Legal and ethical issues · Changing web structures."}},

{id:"p9",title:"تحديات جمع الداتا",
 idea:"6 تحديات: Massive Volume، High Velocity، High Variety، Data Quality، Connectivity، و Security and Privacy. ولكل واحد حل هندسي.",
 body:`<table><tr><th>التحدي</th><th>المشكلة</th><th>الحلول</th></tr>
 <tr><td>1. <span class="en">Massive Volume</span></td><td>داتا ضخمة ونمو مستمر، حدود التخزين والشبكة، تكلفة</td><td>Distributed storage · Scalable architecture · Cloud platforms</td></tr>
 <tr><td>2. <span class="en">High Velocity</span></td><td>real-time streams، low latency، peak-time surges</td><td>Stream processing · Real-time ingestion · Event-driven architecture</td></tr>
 <tr><td>3. <span class="en">High Variety</span></td><td>structured و semi و unstructured، schemas مختلفة، أجهزة كتير</td><td>Unified data models · Schema mapping · Data integration tools</td></tr>
 <tr><td>4. <span class="en">Data Quality</span></td><td>داتا ناقصة أو غلط، noise، تكرار، عدم توحيد</td><td>Data validation · Cleaning and enrichment · Quality monitoring</td></tr>
 <tr><td>5. <span class="en">Connectivity</span></td><td>اتصال مش ثابت، bandwidth محدود، أعطال أجهزة، أماكن نائية</td><td>Reliable network design · Edge computing · Fault-tolerant mechanisms</td></tr>
 <tr><td>6. <span class="en">Security and Privacy</span></td><td>داتا حساسة وشخصية، access control، اختراقات، regulatory compliance (زي GDPR)</td><td>Encryption and access control · Security monitoring · Compliance and governance</td></tr></table>
 <p><strong>Key Takeaway</strong>: الـ Data acquisition ضروري بس صعب. الحلول الهندسية بتخلي الجمع reliable و scalable و secure.</p>`,
 example:"حساسات مياه في قرى بعيدة: الشبكة بتقطع (Connectivity). الحل Edge computing: الحساس نفسه يخزن ويلخص القراءات، ولما الشبكة ترجع يبعت الملخص بدل ما يضيع كل حاجة.",
 mistake:"افتكار إن التحديات 4 من الـ Vs بس. تلاتة منهم Vs فعلاً (Volume, Velocity, Variety) والرابع Veracity (Data Quality)، بس فيه اتنين جداد: Connectivity و Security and Privacy.",
 linkback:"Schema mapping اللي ظهر هنا كحل للـ Variety هيتشرح بالتفصيل بعد شوية، والـ Data Quality هي الـ Veracity من Lecture 2.",
 q:{text:"\"Edge computing\" في السلايد حل لأنهي تحدي؟",opts:["Massive Volume","High Variety","Connectivity","Data Quality"],correct:2,why:"Connectivity: Reliable network design · Edge computing · Fault-tolerant mechanisms."}},

{id:"p10",title:"الـ Data Integration: يعني إيه وليه مهم",
 idea:"Data integration هو دمج الداتا من مصادر كتير عشان تدي صورة موحدة ومتسقة وموثوقة للتحليل والقرار. من غيره عندك silos وصورة مكسرة.",
 body:`<div class="box idea"><span class="en">Data integration is the process of combining data from multiple sources to provide a unified, consistent, and reliable view for analysis and decision-making.</span></div>
 <h3>Why Data Integration Matters</h3>
 <table><tr><th>Without Integration (Disconnected View)</th><th>With Integration (Complete View)</th></tr>
 <tr><td>Separate systems · Isolated data silos · Inconsistent information · Limited insights · Duplicated data · Missed opportunities</td><td>Complete and unified view · Better decision making · Improved operational efficiency · Enhanced citizen services · Identify patterns and trends · Create greater value</td></tr></table>
 <p>الـ Data Integration بيعمل: <span class="en">Combine · Clean · Transform · Unify</span>. والـ Key Benefits: Complete Information · Better Decisions · Operational Efficiency · Enhanced Services · New Opportunities · Sustainable Development. <em>\"Integrated data turns information into action.\"</em></p>
 <h3>Data Integration Process (4 خطوات)</h3>
 <table><tr><th>الخطوة</th><th>بتعمل إيه</th></tr>
 <tr><td class="en">Data Ingestion</td><td>Collect · Extract · Connect · Transfer</td></tr>
 <tr><td class="en">Data Transformation</td><td>Clean · Standardize · Convert · Enrich</td></tr>
 <tr><td class="en">Data Mapping</td><td>Match fields · Resolve conflicts · Handle formats · Create schema</td></tr>
 <tr><td class="en">Data Quality</td><td>Validate · Remove duplicates · Handle missing data · Ensure consistency</td></tr></table>
 <p>ومن تحتهم <span class="en">Integration Layer</span> (Tools | APIs | Middleware | Data Pipelines)، والنتيجة <span class="en">Unified Data Platform</span>: Unified View · Reliable Data · Ready for Analytics.</p>`,
 example:"مستشفى: المريض ليه ملف في الاستقبال، وملف في المعمل، وملف في الأشعة، وملف في الصيدلية. من غير integration، الدكتور ممكن يكتب دوا المريض عنده حساسية منه لأن المعلومة في نظام تاني (silo).",
 mistake:"الخلط بين Data Acquisition و Data Integration. الـ Acquisition = جمع الداتا من المصادر. الـ Integration = دمج اللي اتجمع في صورة واحدة متسقة. ممكن تجمع داتا كتير جداً ولسه تبقى مكسرة لو مدمجتهاش.",
 linkback:"مشكلة الـ silos هي نفس \"NO INTEGRATION → Fragmented view\" في أول المحاضرة.",
 q:{text:"أنهي خطوة في Data Integration Process فيها \"Match fields, Resolve conflicts, Create schema\"؟",opts:["Data Ingestion","Data Transformation","Data Mapping","Data Quality"],correct:2,why:"Data Mapping: Match fields · Resolve conflicts · Handle formats · Create schema."}},

{id:"p11",title:"تحديات الـ Integration، ودمج كل نوع داتا",
 idea:"6 تحديات للدمج: Different Formats، Different Schemas، Data Quality، Data Silos، Scalability، Security. وكل نوع (structured / semi / unstructured) ليه طريقة دمج.",
 body:`<h3>Data Integration Challenges</h3>
 <table><tr><th>التحدي</th><th>المشكلة</th><th>الحل</th></tr>
 <tr><td>1. Different Formats</td><td>CSV, JSON, XML، نص وصور وفيديو، encoding مختلف</td><td>Flexible data models and format converters</td></tr>
 <tr><td>2. Different Schemas</td><td>أسماء حقول مختلفة، أنواع داتا مختلفة، حقول ناقصة، الـ schema بتتغير</td><td>Schema mapping and data transformation</td></tr>
 <tr><td>3. Data Quality Issues</td><td>قيم ناقصة، تكرار، داتا غلط أو قديمة، noise</td><td>Data cleaning, validation and quality monitoring</td></tr>
 <tr><td>4. Data Silos</td><td>داتا معزولة في أقسام، ملكية مختلفة، صلاحيات مختلفة</td><td>Unified data platform and data governance</td></tr>
 <tr><td>5. Scalability Problems</td><td>نمو سريع، streams سريعة، performance bottlenecks</td><td>Distributed architecture and cloud platforms</td></tr>
 <tr><td>6. Security and Privacy</td><td>داتا حساسة، access control، GDPR، اختراقات</td><td>Encryption, access control and privacy-preserving methods</td></tr></table>
 <h3>دمج كل نوع</h3>
 <ul><li><strong>Structured Data Integration</strong>: داتا من قواعد بيانات علائقية بـ schemas وأشكال وعلاقات واضحة. خصائصها: well-defined schema، consistent format، relationships (keys، constraints، joins)، easier integration. طرق الدمج: <span class="en">Schema mapping · Join operations · ETL tools · Data warehousing</span>. مثال السلايد: جداول Traffic و Parking و Public Transport و Weather بتتدمج بـ Join و Merge في Unified City Data.</li>
 <li><strong>Semi-Structured Data Integration</strong>: JSON (خفيف ومرن، شائع في APIs) · XML (هرمي، self-describing، شائع في الأنظمة المؤسسية) · API Data (REST: GET/POST/PUT/DELETE) · Sensor Data (time-series، JSON/XML). الخطوات: Extract ← Parse ← Transform ← Integrate ← Analyze.</li>
 <li><strong>Unstructured Data Integration</strong>: Image (metadata integration زي الوقت والمكان، image recognition) · Video (frame extraction، object detection، real-time و batch) · Audio (speech-to-text، noise reduction) · Text and Document (text extraction، parsing، <span class="en">NLP</span>، entity and keyword extraction). الخطوات: Collect ← Extract ← Process ← Integrate ← Create Value.</li></ul>`,
 example:"دمج فيديو كاميرا مرور (unstructured): مش هتحط الفيديو نفسه في جدول. بتطلّع منه metadata (الكاميرا رقم 12، الساعة 8:05، عدد العربيات 34 من object detection) وتدمج الأرقام دي مع داتا الحساسات.",
 mistake:"افتكار إن الـ unstructured بيتدمج زي ما هو. السلايد بيوضح إن لازم Extract الأول (metadata، speech-to-text، NLP، object detection) عشان يطلع منه حاجة structured تتدمج.",
 linkback:"التلات أنواع هما نفس الـ Variety من Lecture 2، وهنا بنشوف إزاي كل واحد بيتعامل معاه عملياً.",
 q:{text:"إيه الحل اللي السلايد بيقترحه لتحدي Data Silos؟",opts:["Format converters","Unified data platform and data governance","Edge computing","Speech-to-text"],correct:1,why:"Data Silos → Unified data platform and data governance."}},

{id:"p12",title:"Schema Mapping",
 idea:"Schema mapping بيوصّل structures مختلفة لـ schema موحدة: تحلل الـ schemas، تحدد قواعد الربط، تحوّل، تتأكد وتنضف، وتحمّل.",
 body:`<p><strong>Source Schemas (Different Structures)</strong>: نفس المعلومة جاية بأسماء مختلفة:</p>
 <table><tr><th>المصدر</th><th>الحقول</th></tr>
 <tr><td>Relational Database (SQL)</td><td class="en">id, name, age, city</td></tr>
 <tr><td>JSON (API)</td><td class="en">userId, fullName, location, signupDate</td></tr>
 <tr><td>XML (Enterprise System)</td><td class="en">&lt;id&gt;, &lt;name&gt;, &lt;city&gt;, &lt;joinDate&gt;</td></tr>
 <tr><td>CSV (File)</td><td class="en">ID, Name, Location, Date</td></tr></table>
 <h3>Schema Mapping and Transformation (5 خطوات)</h3>
 <ol><li><span class="en">Analyze Source Schemas</span>: تحدد الحقول والأنواع والمعنى.</li>
 <li><span class="en">Define Mapping Rules</span>: تربط حقول المصدر بحقول الهدف.</li>
 <li><span class="en">Transform and Convert</span>: تتعامل مع اختلاف الأنواع والأشكال والقيم.</li>
 <li><span class="en">Validate and Clean</span>: تضمن الاتساق وجودة الداتا.</li>
 <li><span class="en">Load to Unified Schema</span>: تخزن في المنصة الموحدة.</li></ol>
 <h3>Mapping Examples</h3>
 <table><tr><th>Source</th><th>→ Target</th></tr>
 <tr><td class="en">userId</td><td class="en">id</td></tr>
 <tr><td class="en">fullName</td><td class="en">name</td></tr>
 <tr><td class="en">location / city</td><td class="en">city</td></tr>
 <tr><td class="en">signupDate / date</td><td class="en">registration_date</td></tr></table>
 <p><strong>Target Unified Schema</strong>: <code>id, name, city, registration_date, source</code>. لاحظ عمود <code>source</code> (SQL, API, XML, CSV) عشان تعرف كل صف جه منين.</p>
 <p><strong>Benefits</strong>: Unified data view · Combine multiple sources · Enable consistent analytics · Handle diverse formats · Scalable integration · Greater business value.</p>`,
 example:"لو عندك 3 محلات وكل واحد بيسجل الزبون بشكل: الأول \"phone\" والتاني \"mobile_no\" والتالت \"tel\". الـ schema mapping بيقول: الـ 3 دول = customer_phone في الـ schema الموحدة.",
 mistake:"نسيان خطوة Transform and Convert. مش كفاية تقول signupDate = registration_date. لو واحد مكتوب \"2024-11-01\" والتاني \"01/11/2024\"، لازم توحد الشكل كمان، وإلا هتقع في Inconsistency (الـ Veracity).",
 linkback:"Schema mapping كان حل تحدي Different Schemas في الجزء اللي فات، وكان في Lab 03/06 في Lecture 00.",
 q:{text:"في مثال السلايد، الحقل fullName في الـ JSON بيتربط بإيه في الـ Target Schema؟",opts:["id","name","city","source"],correct:1,why:"Mapping Examples: userId → id · fullName → name · location/city → city · signupDate/date → registration_date."}},

{id:"p13",title:"Data Transformation",
 idea:"Data transformation بيحوّل الداتا الخام لداتا نضيفة ومتسقة ومُثراة جاهزة للدمج والتخزين والتحليل، على 6 مراحل من Raw لـ High-Quality.",
 body:`<div class="box idea"><span class="en">Data transformation converts raw data into clean, consistent, and enriched data that is ready for integration, storage, and analysis.</span></div>
 <table><tr><th>المرحلة</th><th>بتعمل إيه</th></tr>
 <tr><td class="en">Raw Data</td><td>From multiple sources: different formats، missing values، inconsistencies، duplicates، no standard structure</td></tr>
 <tr><td class="en">Data Cleaning</td><td>Fix and improve: handle missing values، remove duplicates، correct errors، standardize formats، fix data types</td></tr>
 <tr><td class="en">Data Standardization</td><td>Make it consistent: unified formats، consistent naming، standard units، standard data types، normalize values</td></tr>
 <tr><td class="en">Data Conversion</td><td>Change format: format conversion (CSV → JSON → Parquet → Database)، data type conversion، encoding transformation، schema alignment، interoperability</td></tr>
 <tr><td class="en">Data Enrichment</td><td>Add more value: add reference data، geocoding and lookup، compute new attributes، merge external data (مثلاً تضيف عمود country = Egypt)</td></tr>
 <tr><td class="en">Data Validation</td><td>Ensure quality: validate rules، check consistency، detect anomalies، ensure completeness → <strong>High-Quality Data</strong></td></tr></table>
 <p>مثال السلايد: <code>cairo</code> و <code>CAIRO</code> و <code>Cairo</code> بيتوحدوا لـ <code>Cairo</code> في الـ Standardization، والقيم الفاضية (null) بتتعالج في الـ Cleaning.</p>
 <p><strong>Transformation Tools</strong>: Python (pandas) · Apache Spark · SQL · ETL Tools (Talend, Informatica) · Dataflow (Apache Beam).</p>
 <p><strong>Smart City Example</strong>: تحويل داتا الحساسات والمرور والطقس لشكل موحد عشان تحليل real-time لحركة المرور.</p>
 <h3>رتّب المراحل</h3>
 <div class="drill" data-drill="transform"></div>`,
 example:"عمود السرعة: حساس بيبعت mph وحساس بيبعت km/h (Standardization: حوّل الكل لـ km/h). قراءة 999 (Cleaning/Validation: شيلها). وبعدين تضيف اسم الشارع من الإحداثيات (Enrichment: geocoding).",
 mistake:"الخلط بين Standardization و Conversion. الـ Standardization بتوحد القيم جوه نفس الشكل (Cairo/CAIRO → Cairo، units موحدة). الـ Conversion بتغير شكل الملف أو النوع (CSV → Parquet، string → date).",
 linkback:"Data Transformation هو الخطوة التانية في Data Integration Process (Clean · Standardize · Convert · Enrich)، وهو الحرف T في ETL و ELT اللي جاي.",
 q:{text:"إضافة عمود جديد زي اسم المدينة من الإحداثيات (geocoding) ده:",opts:["Data Cleaning","Data Standardization","Data Enrichment","Data Validation"],correct:2,why:"Data Enrichment: add reference data · geocoding and lookup · compute new attributes · merge external data."}},

{id:"p14",title:"Unified Data Platform و Data Pipeline",
 idea:"الـ Unified Data Platform بيجمع الداتا من كل المصادر في مكان واحد (Data Lake) ويدي single source of truth. والـ Data Pipeline هو الطريق الأوتوماتيك من المصدر للقيمة.",
 body:`<h3>Unified Data Platform</h3>
 <p><span class="en">A unified data platform integrates data from multiple sources, applies transformation and governance, and provides a single, consistent view for analytics and decision-making.</span></p>
 <ul><li><strong>Data Sources</strong>: Sensors &amp; IoT · Transportation · People &amp; Social · Enterprise Systems · External Data.</li>
 <li><strong>Data Acquisition</strong>: Batch ingestion · Streaming ingestion · API integration · Database extraction · File ingestion.</li>
 <li><strong>Data Integration and Processing</strong>: Cleaning · Transformation · Mapping · Validation · Enrichment.</li>
 <li><strong>Unified Data Platform</strong>: <span class="en">Data Lake</span> (structured + semi-structured + unstructured) + Scalable Storage + Unified Metadata + Data Governance = <strong>A Single Source of Truth</strong>.</li>
 <li><strong>Analytics and AI</strong>: Business analytics · Machine learning · Data exploration · Real-time analytics · Decision support.</li>
 <li><strong>Value and Impact</strong>: Smarter cities · Better services · Lower emissions · Safer communities · Data-driven economy.</li></ul>
 <p>\"From Data Silos to a Unified Smarter City.\"</p>
 <h3>Data Pipeline Concept (6 مراحل)</h3>
 <table><tr><th>#</th><th>المرحلة</th><th>المحتوى</th></tr>
 <tr><td>1</td><td class="en">Data Sources</td><td>Cameras, IoT sensors, GPS, mobile apps, social media, enterprise systems, open data, files and logs</td></tr>
 <tr><td>2</td><td class="en">Ingest / Collect</td><td>Batch ingestion, streaming ingestion, API collection, database extraction, file upload</td></tr>
 <tr><td>3</td><td class="en">Transform</td><td>Cleaning, validation, integration, enrichment, transformation</td></tr>
 <tr><td>4</td><td class="en">Store</td><td>Data lake, data warehouse, cloud storage, distributed storage (HDFS, object storage), NoSQL</td></tr>
 <tr><td>5</td><td class="en">Analyze</td><td>Query and search, data analytics, ML, visualization, real-time analytics</td></tr>
 <tr><td>6</td><td class="en">Value</td><td>Smarter decisions, improved services, operational efficiency, business innovation</td></tr></table>
 <p>مثال Traffic Analytics Pipeline: Capture (traffic video) ← Ingest (video streams) ← Process (detect vehicles) ← Store (in data lake) ← Analyze (traffic patterns) ← Decide (optimize signals) ← Smarter City (reduced congestion). <em>\"A well-designed data pipeline turns raw data into real impact.\"</em></p>`,
 example:"الـ Data Pipeline زي خط إنتاج في مصنع عصير: البرتقال بيدخل (Sources)، يتجمع (Ingest)، يتغسل ويتعصر (Transform)، يتعبى في تانكات (Store)، يتحلل جودته (Analyze)، ويتباع (Value). وكله أوتوماتيك من غير ما حد يشيل حاجة بإيده.",
 mistake:"افتكار إن الـ Data Lake والـ Unified Data Platform نفس الحاجة. الـ Data Lake جزء من المنصة (التخزين)، بس المنصة فيها كمان Metadata و Governance وطبقات Acquisition و Analytics.",
 linkback:"مراحل الـ Pipeline هي نفس Data Acquisition Lifecycle في الجزء 2 تقريباً، بس هنا التركيز على الأتمتة والتدفق المستمر.",
 q:{text:"إيه اللي بيخلي الـ Unified Data Platform \"A Single Source of Truth\"؟",opts:["إنه بيستخدم Excel","إنه بيجمع كل أنواع الداتا مع metadata موحدة و governance في مكان واحد","إنه بيحذف الداتا القديمة","إنه بيشتغل batch بس"],correct:1,why:"Data Lake (structured + semi + unstructured) + Scalable Storage + Unified Metadata + Data Governance = A Single Source of Truth."}},

{id:"p15",title:"معمارية ETL ومعمارية ELT",
 idea:"ETL: تستخرج، تحوّل، وبعدين تحمّل الداتا النضيفة في الـ warehouse. ELT: تستخرج، تحمّل الخام في الـ data lake على طول، وتحوّل جوه المنصة القوية.",
 body:`<h3>ETL Architecture</h3>
 <p><span class="en">ETL (Extract, Transform, Load) extracts data from source systems, transforms it into a clean and consistent format, and loads it into a target data platform.</span></p>
 <table><tr><th>المرحلة</th><th>بتعمل إيه</th></tr>
 <tr><td class="en">Data Sources</td><td>Databases (SQL, NoSQL)، Files (CSV, Excel, Logs)، APIs، Sensors &amp; IoT، Enterprise Systems (ERP, CRM)</td></tr>
 <tr><td class="en">Extract</td><td>Connect to sources · Read data · Extract full or incremental · Handle different formats · Capture metadata → Get the data from the source</td></tr>
 <tr><td class="en">Transform</td><td>Clean and validate · Remove duplicates · Standardize formats · Convert data types · Enrich with reference data · Apply business rules → Make the data clean and consistent</td></tr>
 <tr><td class="en">Load</td><td>Load into target system · Batch loading · Handle updates · Maintain data quality · Monitor loading process → Store the prepared data for analysis</td></tr>
 <tr><td class="en">Target Platform</td><td>Data Warehouse (structured) · Data Lake · Data Marts (departmental) · Analytics Platform (BI, AI, ML)</td></tr></table>
 <p>Key Benefits: Improved Data Quality · Consistent Data Format · Reliable Data Integration · Ready for Advanced Analytics · Better Decision Making.</p>
 <h3>ELT Architecture</h3>
 <p>\"Extract First. Load Fast. Transform at Scale.\" (Flexible · Scalable · Cloud-Native · Built for Big Data)</p>
 <ol><li><strong>Extract</strong>: من Cameras، IoT Sensors، Vehicles، Mobile Apps، Enterprise Systems، Open Data، Files and Logs (batch و streaming).</li>
 <li><strong>Load</strong>: الداتا الخام تتخزن في الـ <span class="en">Data Lake</span> (Hadoop HDFS، Cloud Storage، Amazon S3، Azure Data Lake، Google Cloud Storage). <em>Store First, Transform Later</em>: الداتا بتتحفظ بشكلها الأصلي.</li>
 <li><strong>Transform</strong>: جوه المنصة (Spark، Databricks، Snowflake، BigQuery، Presto): Transform in Place، clean and validate، enrich and combine، analytics-ready datasets.</li>
 <li><strong>Analytics &amp; Value</strong>: SQL queries، dashboards، ML، real-time analytics.</li></ol>
 <p><strong>Why ELT?</strong> Handles large volumes · Faster ingestion · Scales with cloud platforms · Flexible transformations · Cost efficient.</p>`,
 example:"ETL زي إنك تغسل الخضار وتقطعه في البيت قبل ما تحطه في التلاجة (Transform قبل Load): التلاجة نضيفة ومنظمة، بس بتاخد وقت قبل التخزين. ELT زي إنك ترمي الشنط زي ما هي في فريزر كبير جداً، ولما تحتاج حاجة تجهزها ساعتها بأدوات المطبخ الكبيرة.",
 mistake:"افتكار إن الحرفين T و L مجرد ترتيب كتابة. الترتيب هو الفرق كله: في ETL التحويل بيحصل قبل الـ warehouse (على سيرفر وسيط)، في ELT التحويل بيحصل جوه الـ data lake/cloud بقوة المنصة نفسها.",
 linkback:"الـ ELT (Store First, Transform Later) هو نفس فكرة Schema-on-Read (Data First) في Lecture 00، و ETL قريب من Schema-on-Write (Structure First).",
 q:{text:"في ELT، الداتا الخام بتتحمّل فين قبل التحويل؟",opts:["في ملف Excel","في Data Lake (HDFS, S3, Azure Data Lake...)","في Data Mart","مش بتتحمل خالص"],correct:1,why:"ELT: Load = Store raw data in target platform (Data Lake)، Store First, Transform Later."}},

{id:"p16",title:"ETL مقابل ELT: إمتى أستخدم إيه",
 idea:"ETL للداتا الـ structured وقواعد الجودة الصارمة والـ compliance والتقارير التقليدية. ELT للداتا الضخمة والمتنوعة والـ real-time والـ ML.",
 body:`<table><tr><th>Aspect</th><th>ETL</th><th>ELT</th></tr>
 <tr><td>Transformation</td><td>Before loading</td><td>After loading</td></tr>
 <tr><td>Target System</td><td>Data warehouse</td><td>Data lake / cloud</td></tr>
 <tr><td>Data Type</td><td>Structured data</td><td>All data types</td></tr>
 <tr><td>Data Volume</td><td>Medium</td><td>Very large</td></tr>
 <tr><td>Processing Speed</td><td>Slower</td><td>Faster</td></tr>
 <tr><td>Cost</td><td>Higher (pre-processing)</td><td>Lower (cloud-native)</td></tr>
 <tr><td>Flexibility</td><td>Less flexible</td><td>More flexible</td></tr>
 <tr><td>Typical Use Cases</td><td>Business reporting, Regulatory systems</td><td>Big data analytics, AI and machine learning</td></tr></table>
 <table><tr><th>ETL: Key Characteristics</th><th>ELT: Key Characteristics</th></tr>
 <tr><td>Traditional approach · Transform data before loading · Used in data warehouses · Produces structured, clean data · Suitable for smaller to medium data · Higher upfront processing → <strong>Clean data ready for analytics</strong></td><td>Modern and cloud-native approach · Load raw data first · Transform using powerful target system · Handles structured, semi-structured, unstructured data · Scales to massive data volumes · Ideal for big data and real-time analytics → <strong>Raw data at scale, flexible analytics</strong></td></tr></table>
 <table><tr><th>When to Use ETL?</th><th>When to Use ELT?</th></tr>
 <tr><td>Structured data · Strict data quality rules · Regulatory compliance · Traditional BI reporting</td><td>Large-scale data · Diverse data formats · Real-time analytics · Machine learning and AI</td></tr></table>
 <p><strong>Common Use Cases</strong>: Enterprise data warehousing · Financial systems · Government data systems · Healthcare analytics.</p>
 <h3>صنّف: ETL ولا ELT؟</h3>
 <div class="drill" data-drill="etl"></div>`,
 example:"بنك لازم يطلّع تقرير للبنك المركزي بأرقام مظبوطة 100% وبشكل ثابت: ETL، لأن الجودة والـ compliance أهم حاجة. شركة بتجمع كل clicks المستخدمين وصورهم وتعليقاتهم عشان تدرب موديل توصيات: ELT، لأن الداتا ضخمة ومتنوعة.",
 mistake:"افتكار إن ETL أبطأ يبقى وحش. الـ ETL أبطأ وأغلى في المعالجة المسبقة، بس الداتا اللي بتطلع منه نضيفة وجاهزة، وده بالظبط اللي محتاجه في الأنظمة المالية والـ regulatory.",
 linkback:"ده تلخيص الجزء اللي فات في جدول واحد. والاختيار بيرجع للـ Vs: Volume و Variety عاليين → ELT، Veracity و compliance صارمة → ETL.",
 q:{text:"حسب جدول المقارنة، أنهي واحد Cost بتاعه أقل (cloud-native)؟",opts:["ETL","ELT","الاتنين نفس التكلفة","مش مذكور"],correct:1,why:"Cost: ETL Higher (pre-processing) · ELT Lower (cloud-native)."}},

{id:"p17",title:"Engineering Trade-Offs",
 idea:"مفيش حل واحد ينفع لكل حاجة. اختيار طريقة الجمع والدمج بيوازن بين 6 حاجات: Cost، Performance، Scalability، Complexity، Governance، Reliability.",
 body:`<p><span class="en">Choosing the right data acquisition and integration approach requires balancing multiple engineering trade-offs based on goals, constraints, and real-world requirements.</span></p>
 <table><tr><th>العامل</th><th>بيشمل</th></tr>
 <tr><td class="en">Cost</td><td>Infrastructure cost · Operational cost · Total cost of ownership</td></tr>
 <tr><td class="en">Performance</td><td>Throughput · Latency · Response time</td></tr>
 <tr><td class="en">Scalability</td><td>Handle growing data · Horizontal scaling · Elastic resources</td></tr>
 <tr><td class="en">Complexity</td><td>System design · Implementation effort · Maintenance</td></tr>
 <tr><td class="en">Governance</td><td>Data quality · Security and privacy · Regulatory compliance</td></tr>
 <tr><td class="en">Reliability</td><td>Fault tolerance · Data consistency · System availability</td></tr></table>
 <div class="box idea"><strong>Key Takeaway</strong>: There is <strong>no one-size-fits-all solution</strong>. The best approach depends on your data, requirements, and constraints.</div>
 <p><strong>Smart City Example</strong>: داتا المرور real-time محتاجة low latency، بينما الداتا التاريخية للمدينة ممكن تستخدم batch processing بتكلفة أقل.</p>
 <p>الخطوات: Evaluate requirements ← Analyze trade-offs ← Choose the right approach ← Adapt as needs evolve. \"Balance Today. Greater Value Tomorrow.\"</p>`,
 example:"لو عملت كل حاجة streaming عشان سريع، هتدفع كتير على سيرفرات شغالة 24 ساعة (Cost) ونظام معقد (Complexity). لو عملت كل حاجة batch عشان رخيص، هتفوتك الحوادث اللحظية (Performance). الحل: كل نوع داتا بالطريقة المناسبة ليه.",
 mistake:"الإجابة في الامتحان بـ \"أحسن طريقة هي X\" من غير ما تحدد الظروف. السلايد بيقول صراحةً no one-size-fits-all: الإجابة الصح دايماً \"بيعتمد على\" + تبرير بالـ trade-offs.",
 linkback:"الـ Batch vs Streaming و ETL vs ELT اللي فاتوا هما أمثلة على الـ trade-offs دي بالظبط.",
 q:{text:"\"Throughput, Latency, Response time\" تحت أنهي trade-off؟",opts:["Cost","Performance","Scalability","Reliability"],correct:1,why:"Performance: Throughput · Latency · Response time."}},

{id:"p18",title:"معمارية المدينة الذكية وضوابط جودة الداتا",
 idea:"المدينة الذكية بتجمع داتا من مصادر كتير عبر batch و streaming، تدمجها في منصة واحدة، وتحميها بضوابط جودة: Validation، Cleaning، Deduplication، Governance، Monitoring، Metrics.",
 body:`<h3>Smart City Acquisition Architecture</h3>
 <p>المصادر (Traffic Cameras، Road Sensors، GPS Vehicles، Smart Parking، Weather Stations، Citizen Mobile Apps، External Data Sources) ← <span class="en">Data Acquisition Layer</span> (Batch Ingestion | Streaming Ingestion | API Collection | Database Extraction) ← <span class="en">Data Transfer &amp; Messaging</span> (APIs | Message Queues | Event Streams | Secure Transfer)، مع <span class="en">Security &amp; Monitoring</span> (data security، access control، data validation، real-time monitoring).</p>
 <p>النتايج: Reduced Congestion · Improved Safety · Efficient Transportation · Smart Parking · Cleaner Environment · Better City Services.</p>
 <h3>Smart City Traffic Analytics Pipeline</h3>
 <table><tr><th>المرحلة</th><th>التكنولوجيا</th></tr>
 <tr><td>Data Acquisition</td><td>Streaming Ingestion (Kafka / MQTT) · API Collection (REST APIs) · Batch Ingestion · Sensor Gateways (IoT)</td></tr>
 <tr><td>Data Processing</td><td>Spark Stream Processing · Data Cleaning · Data Enrichment · Event Correlation</td></tr>
 <tr><td>Data Storage</td><td>Data Lake (HDFS/S3) · NoSQL Database · Data Warehouse · Cloud Storage</td></tr>
 <tr><td>Analytics &amp; AI</td><td>Real-Time Analytics · Machine Learning · Anomaly Detection · Visual Dashboards</td></tr>
 <tr><td>Decisions &amp; Value</td><td>Optimize Signals · Improve Mobility · Enhance Safety · Reduce Emissions · Better Services</td></tr></table>
 <h3>Data Quality Controls (6)</h3>
 <ol><li><span class="en">Data Validation</span>: check formats، validate ranges and rules، detect invalid values، schema compliance → Valid Data Reduces Errors.</li>
 <li><span class="en">Data Cleaning</span>: missing values، duplicates، inconsistent records، data types → Cleaner Data Higher Reliability.</li>
 <li><span class="en">Deduplication</span>: identify duplicates، matching algorithms، merge or remove، unique identifiers → Unique Data.</li>
 <li><span class="en">Data Governance</span>: quality policies، data ownership، data lineage، regulatory compliance → Governed Data Builds Trust.</li>
 <li><span class="en">Data Monitoring</span>: real-time quality checks، automated alerts، track data drift، quality dashboards.</li>
 <li><span class="en">Data Quality Metrics</span>: <strong>Accuracy · Completeness · Consistency · Timeliness · Validity · Uniqueness</strong>.</li></ol>`,
 example:"حساس سرعة بقاله أسبوع بيبعت قراءات أعلى من الطبيعي بـ 10% تدريجياً. الـ Validation مش هيمسكه (القيم في الـ range)، بس الـ Data Monitoring اللي بيعمل track data drift هيلاحظ إن التوزيع اتغير ويبعت alert إن الحساس محتاج معايرة.",
 mistake:"افتكار إن Data Quality Metrics هي نفس الـ 5Vs. الـ metrics الستة (Accuracy، Completeness، Consistency، Timeliness، Validity، Uniqueness) كلها تفاصيل جوه V واحد بس: Veracity.",
 linkback:"الضوابط دي هي الحلول العملية لمشاكل الـ Veracity في Lecture 2 (missing، duplicate، incorrect، inconsistency).",
 q:{text:"أنهي واحدة من دول من الـ Data Quality Metrics الستة في السلايد؟",opts:["Velocity","Timeliness","Variety","Volume"],correct:1,why:"Data Quality Metrics: Accuracy · Completeness · Consistency · Timeliness · Validity · Uniqueness."}},

{id:"p19",title:"من الداتا للقرار، والخلاصة",
 idea:"Data ← Information ← Knowledge ← Decision ← Value. والداتا بتبقى ليها قيمة لما تتجمع وتتدمج وتتحول لـ insights مفيدة.",
 body:`<h3>From Data to Decisions</h3>
 <table><tr><th>المرحلة</th><th>السؤال</th><th>في المدينة الذكية</th></tr>
 <tr><td class="en">Data</td><td>What happened?</td><td>Raw facts and events: كاميرات، حساسات، GPS، طقس، بلاغات المواطنين. بتتجمع من مصادر كتير.</td></tr>
 <tr><td class="en">Information</td><td>What does it mean?</td><td>Processed and organized: Average Speed 45 km/h. الداتا بتبقى information لما تتعالج.</td></tr>
 <tr><td class="en">Knowledge</td><td>What do we do?</td><td>Patterns and insights: Peak Congestion 5 PM. الـ information بتبقى knowledge لما نلاقي أنماط.</td></tr>
 <tr><td class="en">Decision</td><td>What will we do?</td><td>Action based on insight: Adjust Traffic Signals، Increase Green Time on Main Road.</td></tr>
 <tr><td class="en">Value</td><td>What it's worth</td><td>A smarter city: زحمة أقل، طرق أأمن، انبعاثات أقل، خدمات أحسن، جودة حياة أعلى.</td></tr></table>
 <p><strong>Key Message</strong>: Data gains value when it is transformed into decisions that improve people's lives.</p>
 <h3>Key Takeaways (6)</h3>
 <ol><li><strong>Data Comes from Many Sources</strong>: Diverse data creates new opportunities.</li>
 <li><strong>Acquisition Is Essential</strong>: No acquisition, no analytics.</li>
 <li><strong>Integration Creates Value</strong>: Integrated data provides a complete picture.</li>
 <li><strong>Pipelines Enable Analytics</strong>: Well-designed pipelines turn data into insights.</li>
 <li><strong>Data Quality Matters</strong>: High-quality data enables trusted decisions.</li>
 <li><strong>Engineering Drives Impact</strong>: From data to a smarter tomorrow.</li></ol>
 <p><em>\"Data becomes valuable when it is collected, integrated, and transformed into meaningful insights.\"</em> (Collect Today ← Integrate Together ← Analyze Wisely ← Create Value)</p>
 <h3>Technology Roadmap (آخر سلايد)</h3>
 <p>L01 Big Data Foundations ← L02 The 5Vs ← <strong>L03 Data Acquisition and Integration</strong> ← L04 Hadoop and HDFS ← L05 MapReduce ← L06 NoSQL Databases ← L07 Apache Spark.</p>`,
 example:"في امتحان: \"حساسات في شارع بتقول السرعة 15 كم/س الساعة 5\" ده Data/Information. \"الشارع ده كل يوم بيزحم الساعة 5\" ده Knowledge. \"نزوّد وقت الإشارة الخضرا الساعة 5\" ده Decision. \"الناس بتوصل بيوتها أسرع بربع ساعة\" ده Value.",
 mistake:"خريطة المحاضرات مش ثابتة بين السلايدات: سلايد Learning Journey في الأول بيحط L05 = MapReduce and NoSQL و L06 = Spark، وآخر سلايد بيحط L05 = MapReduce و L06 = NoSQL و L07 = Spark. المهم الترتيب العام: Hadoop/HDFS ← MapReduce ← NoSQL ← Spark.",
 linkback:"السلسلة دي هي نفس هرم الـ Value في Lecture 2، بمثال المدينة الذكية.",
 q:{text:"\"Peak Congestion 5 PM\" في سلايد From Data to Decisions بيمثل أنهي مرحلة؟",opts:["Data","Information","Knowledge","Decision"],correct:2,why:"Knowledge = Patterns and insights (Peak Congestion 5 PM). أما Average Speed 45 km/h فده Information."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Why data acquisition matters",
 idea:"Without collecting and integrating data properly, there is no analysis and no insight. Data must be acquired, integrated and prepared before it can be used.",
 body:`<p>The <span class="en">Why Data Acquisition Matters</span> slide says: <strong>\"No Data. No Smarter Cities.\"</strong></p>
 <table><tr><th>If…</th><th>Result</th></tr>
 <tr><td class="en">NO DATA</td><td>No analytics, no insights.</td></tr>
 <tr><td class="en">NO COLLECTION</td><td>Important information is lost.</td></tr>
 <tr><td class="en">NO INTEGRATION</td><td>Fragmented view, limited value.</td></tr>
 <tr><td class="en">GARBAGE IN</td><td>Garbage out.</td></tr></table>
 <p>The answer: <span class="en">ACQUIRE → INTEGRATE → PREPARE → USE</span>. <strong>High-Quality, Integrated Data</strong> is the foundation of intelligent systems and smarter cities.</p>
 <h3>Lecture 03 Roadmap</h3>
 <p>The lecture runs in seven steps: <span class="en">Data Sources</span> (many sources) → <span class="en">Data Acquisition</span> (collecting data from everywhere) → <span class="en">Data Integration</span> (combining it into a complete view) → <span class="en">Data Pipelines</span> (automating data flow) → <span class="en">Unified Data Platform</span> (scalable storage) → <span class="en">Analytics &amp; AI</span> → <span class="en">Smart City Outcomes</span>.</p>
 <p>And the strip along the bottom of every slide: <span class="en">DATA → INGESTION → INTEGRATION → INSIGHT → VALUE</span>.</p>
 <p>The smart city problem is unchanged: cameras (5,000+, video), road sensors (50,000+), GPS vehicles (100,000+), smart parking, mobile apps and weather services, all generating data continuously. Can a traditional database manage it efficiently?</p>`,
 example:"Think of a restaurant kitchen: no vegetables (No Data), no food. Vegetables delivered but nobody signs for them (No Collection), they rot. Each cook holds part of the recipe and nobody puts it together (No Integration), the dish is incomplete. Rotten vegetables to begin with (Garbage In), and the food is bad however good the chef.",
 mistake:"Thinking Big Data starts with analysis and ML. This lecture stresses that the first step is collection (Acquisition) and combining (Integration); without them, everything after is pointless.",
 linkback:"Lecture 2 showed Garbage In → Garbage Out under Veracity. Here is the same line from the angle of collecting and integrating data.",
 q:{text:"According to the slide, \"NO INTEGRATION\" leads to:",opts:["No analytics, no insights","Important information is lost","Fragmented view, limited value","Garbage out"],correct:2,why:"No Data → no insights · No Collection → info lost · No Integration → fragmented view, limited value · Garbage In → Garbage Out."}},

{id:"p2",title:"What data acquisition is, and its lifecycle",
 idea:"Data acquisition is collecting raw data from many sources with automated methods for analysis, storage and decision-making. It is the first step towards a data-driven world.",
 body:`<div class="box idea"><span class="en">Data acquisition is the process of collecting raw data from multiple sources using automated methods for analysis, storage, and decision-making.</span></div>
 <ul><li><span class="en">Collecting Raw Data</span>: obtain data from diverse sources.</li>
 <li><span class="en">Multiple Data Sources</span>: people, devices, systems and sensors.</li>
 <li><span class="en">Automated Processes</span>: continuous, scalable collection.</li>
 <li><span class="en">Continuous Operation</span>: real-time and batch.</li></ul>
 <p>Data acquisition does: <span class="en">Collect | Transfer | Validate | Store</span>, leading to Stored Data → Processed Data → Analytics → Insights → Smarter Decisions.</p>
 <h3>Data Acquisition Lifecycle (6 steps)</h3>
 <table><tr><th>#</th><th>Stage</th><th>What it does</th><th>Examples</th></tr>
 <tr><td>1</td><td class="en">Data Sources</td><td>Generate real-world data</td><td>Traffic cameras, IoT sensors, GPS, mobile apps, social media, enterprise systems</td></tr>
 <tr><td>2</td><td class="en">Data Collection</td><td>Capture data from sources</td><td>APIs, streaming ingestion, batch collection, database extraction, file collection (CSV, JSON, logs)</td></tr>
 <tr><td>3</td><td class="en">Data Transfer</td><td>Move data to storage</td><td>Network protocols (HTTP, FTP, MQTT), secure transmission, security (encryption, access control), high throughput</td></tr>
 <tr><td>4</td><td class="en">Data Storage</td><td>Keep data for processing</td><td>Data lake (raw data), distributed storage, scalable infrastructure, cloud and on-premises, high availability</td></tr>
 <tr><td>5</td><td class="en">Data Processing</td><td>Prepare data for analysis</td><td>Cleaning, transformation, integration, enrichment, validation, format conversion</td></tr>
 <tr><td>6</td><td class="en">Analytics &amp; Value</td><td>Turn data into intelligence</td><td>Dashboards, ML, predictive analytics, real-time insights, better decisions</td></tr></table>`,
 example:"A delivery app: (1) the courier's phone produces GPS, (2) the app collects it every 5 seconds, (3) it is sent to the server over HTTPS, (4) stored, (5) cleaned (dropping points where GPS jumped), (6) shown on the map and used to estimate arrival time.",
 mistake:"Confusing Data Collection with Data Transfer. Collection captures the data at the source (an API, a sensor). Transfer moves it safely to storage (protocols such as HTTP and MQTT, plus encryption).",
 linkback:"Stage 6 (Analytics & Value) is the Value V, and every stage before it is the work that makes reaching it possible.",
 q:{text:"MQTT, HTTP and FTP appear in which stage of the Data Acquisition Lifecycle?",opts:["Data Sources","Data Collection","Data Transfer","Data Processing"],correct:2,why:"Data Transfer: Move data to storage, using Network Protocols (HTTP, FTP, MQTT)."}},

{id:"p3",title:"Data sources: people, machines and enterprises",
 idea:"Data comes from three kinds of source: human-generated (what people create), machine-generated (sensors and devices with no human involvement), and enterprise (company systems).",
 body:`<h3>Human-Generated Data</h3>
 <p>People create a massive amount of data every day through their digital activities and communication:</p>
 <ul><li><span class="en">Social Media</span>: posts, images, videos, likes, hashtags.</li>
 <li><span class="en">Emails</span>: personal and business email, attachments, metadata (time, sender).</li>
 <li><span class="en">Documents</span>: reports, presentations, spreadsheets.</li>
 <li><span class="en">Online Forms</span>: registrations, surveys, feedback.</li>
 <li><span class="en">Reviews and Ratings</span>: product and service reviews, opinions.</li>
 <li><span class="en">Images and Multimedia</span>: photos, video, audio.</li></ul>
 <h3>Machine-Generated Data</h3>
 <p>Machines, devices and sensors continuously generate large volumes of data <strong>without human intervention</strong>:</p>
 <ul><li><span class="en">Sensors</span>: environmental, traffic, air quality, noise, temperature (real-time environment data).</li>
 <li><span class="en">IoT Devices</span>: surveillance cameras, smart meters, wearables, smart home devices.</li>
 <li><span class="en">GPS and Telematics</span>: vehicle location, speed and movement, fleet management.</li>
 <li><span class="en">Industrial Systems</span>: machine logs, equipment status, predictive maintenance.</li>
 <li><span class="en">Network Logs</span>: system logs, access logs, security events, performance metrics.</li>
 <li><span class="en">Weather and Environmental Systems</span>.</li></ul>
 <p>Its traits: <span class="en">Continuous Generation · High Velocity · Time-Series Data · Multiple Devices · Reliable and Automated</span>.</p>
 <h3>Enterprise Data Sources</h3>
 <table><tr><th>Source</th><th>Data</th></tr>
 <tr><td class="en">ERP Systems (SAP)</td><td>Finance and accounting, procurement, supply chain, HR (core business operations data)</td></tr>
 <tr><td class="en">CRM Systems (Salesforce)</td><td>Customer profiles, sales, support tickets, campaigns (customer and market data)</td></tr>
 <tr><td class="en">Databases (SQL Server, Oracle, MySQL)</td><td>Transactions, operational data (trusted and structured data)</td></tr>
 <tr><td class="en">Web Applications</td><td>User activity, clickstream, sessions (digital interaction data)</td></tr>
 <tr><td class="en">Business Logs</td><td>System, application and security logs, audit trails</td></tr>
 <tr><td class="en">External Enterprise Data</td><td>Partner, supplier and government data, open data</td></tr></table>`,
 example:"At a university: students post in the class group (Human). Smart cards at the gate log every student in and out (Machine). The student affairs system holds grades and fees (Enterprise).",
 mistake:"Thinking photos and video are always human-generated. A photo you take on your phone is human, but footage from a CCTV camera running 24 hours is machine-generated, because nobody presses record.",
 linkback:"The Human/Machine split is the same as in Lecture −1; this lecture adds a third kind: Enterprise Data Sources (ERP and CRM).",
 q:{text:"What does an ERP system such as SAP mainly provide?",opts:["Customer profiles and sales","Core business operations data (finance, procurement, HR)","Sensor readings","Social media posts"],correct:1,why:"ERP: finance and accounting, procurement, supply chain, inventory, HR = core business operations data. CRM is the customer data."}},

{id:"p4",title:"IoT, GPS, social media, and the data explosion",
 idea:"IoT gives continuous 24/7, fast, time-series data. GPS shows where people go. Social media turns people's voices into data. Together they make an explosion: 175 ZB forecast for 2030.",
 body:`<h3>IoT Data Generation</h3>
 <ul><li><span class="en">Continuous Sensing</span>: 24/7 data collection from the environment.</li>
 <li><span class="en">High Velocity</span>: large real-time data streams.</li>
 <li><span class="en">Time-Series Data</span>: sequential data with timestamps.</li>
 <li><span class="en">Real-Time Insights</span>: immediate detection and response.</li></ul>
 <p>The chain: <span class="en">IoT Sensors → Data Transmission (Wireless, Cellular, 5G, LPWAN) → Data Ingestion (stream processing and storage) → Real-Time Analytics → Smarter City Services</span>.</p>
 <h3>Mobile and GPS Data</h3>
 <p><span class="en">Location Updates</span> (GPS coordinates, cell tower triangulation, Wi-Fi positioning) · <span class="en">Navigation Data</span> (origin/destination, routes, traffic) · <span class="en">Mobility Patterns</span> (daily commutes, peak hours, population density maps) · <span class="en">User Activities</span> (check-ins, searches, social data).</p>
 <h3>Social Media Streams</h3>
 <p>Posts (what people think) · Comments (what people say) · Images (what people see) · Video · Reactions (what people feel) · Hashtags (what's trending). Uses: monitoring traffic, detecting incidents, understanding citizen needs, measuring public sentiment.</p>
 <h3>The Data Explosion (the slide's numbers)</h3>
 <table><tr><th>2010</th><th>2015</th><th>2020</th><th>2025</th><th>2030 (est.)</th></tr>
 <tr><td>2 ZB</td><td>12 ZB</td><td>33 ZB</td><td>64 ZB</td><td><strong>175 ZB</strong></td></tr></table>
 <p>Plus: 5.8B internet users in 2024 · 500 hours of video uploaded every minute · 2.5 quintillion bytes created daily · <strong>85%</strong> of data generated <strong>outside traditional databases</strong>. Driven by More People · More Devices · More Systems · More Channels.</p>`,
 example:"Google Maps knows a road is jammed without a single camera: thousands of drivers' phones send their positions, and if they all crawl at 10 km/h on an 80 km/h road, there is a jam. That is mobile and GPS data becoming an insight.",
 mistake:"These numbers differ from Lecture 2: there it was 47 ZB in 2020 and 181 ZB in 2030; here 33 ZB and 175 ZB. If asked, note which lecture. The key figure here: 85% of data is outside traditional databases.",
 linkback:"IoT and GPS are machine-generated and social media is human-generated, from the split in the previous part.",
 q:{text:"According to The Data Explosion slide, what share of data is generated outside traditional databases?",opts:["15%","50%","85%","90%"],correct:2,why:"85% of data generated outside traditional databases."}},

{id:"p5",title:"The six data acquisition methods",
 idea:"Six methods: Batch (periodic), Streaming (real-time), API (external services), Database Extraction (from databases), File-Based (files), and Sensor (IoT devices).",
 body:`<table><tr><th>#</th><th>Method</th><th>Description</th><th>Examples</th></tr>
 <tr><td>1</td><td class="en">Batch Acquisition</td><td>Collect data periodically: scheduled, daily/monthly, historical data, large volumes, lower complexity</td><td>Logs, reports</td></tr>
 <tr><td>2</td><td class="en">Streaming Acquisition</td><td>Capture real-time data: continuous flow, low latency, event-driven, high velocity</td><td>Sensors, IoT</td></tr>
 <tr><td>3</td><td class="en">API-Based Collection</td><td>Access external services: REST APIs, JSON/XML, external data providers, real-time or batch</td><td>Maps, payments, weather</td></tr>
 <tr><td>4</td><td class="en">Database Extraction</td><td>Collect data from databases: SQL queries, full or incremental, change data capture</td><td>ERP, CRM</td></tr>
 <tr><td>5</td><td class="en">File-Based Acquisition</td><td>Import files and logs: multiple formats, manual or automated, bulk transfer</td><td>CSV, JSON, logs</td></tr>
 <tr><td>6</td><td class="en">Sensor Data Collection</td><td>Acquire from IoT devices: continuous monitoring, time-series, edge or cloud collection</td><td>Traffic, weather</td></tr></table>
 <p>The chain: <span class="en">Data Sources → Acquisition → Transfer → Storage → Processing → Insights → Smarter Cities</span>. Smart cities use <strong>several methods</strong> together to capture data from everywhere.</p>
 <h3>Classify: which method?</h3>
 <div class="drill" data-drill="methods"></div>`,
 example:"A weather app pulls the current temperature from the OpenWeather API (API-Based), receives readings from weather stations every minute (Sensor/Streaming), and imports a nightly CSV of historical figures from the government (File-Based/Batch).",
 mistake:"Thinking you must pick one method. The slide says Smart Cities Use Multiple Acquisition Methods, and later you'll see Batch and Streaming described as Complementary Approaches.",
 linkback:"Each method suits a source type from the previous part: Sensor for machine-generated, Database Extraction for enterprise, API for web and external data.",
 q:{text:"\"Change data capture\" and \"full or incremental\" belong to which method?",opts:["Streaming Acquisition","API-Based Collection","Database Extraction","Sensor Data Collection"],correct:2,why:"Database Extraction: SQL queries · Full or incremental · Change data capture · Structured data · Enterprise systems."}},

{id:"p6",title:"Batch versus streaming",
 idea:"Batch: collect a large amount at intervals (daily, weekly, monthly) and process it later. Streaming: capture and process data as it arrives. The two complement each other.",
 body:`<h3>Batch Acquisition</h3>
 <p>Collects data at <strong>scheduled intervals</strong>, storing large amounts for later processing.</p>
 <ul><li><span class="en">Scheduled Collection</span>: at fixed intervals (hourly, daily).</li><li><span class="en">Large Volumes</span>: efficiently handles large amounts of historical data.</li><li><span class="en">Stored for Later Processing</span>: saved and processed in batches, not in real time.</li><li><span class="en">Lower Complexity</span>: simpler architecture than real-time streaming.</li></ul>
 <p>Workflow: Data Sources → Scheduled Collection (daily, weekly, monthly) → Batch Transfer (full or incremental) → Storage (Data Lake / Data Warehouse).</p>
 <h3>Streaming Acquisition</h3>
 <p>Real-Time Data Sources → <span class="en">Streaming Ingestion</span> (Apache Kafka, Apache Flink, Amazon Kinesis) → <span class="en">Stream Processing</span> (Spark Streaming: event-driven analytics, window operations) → <span class="en">Real-Time Storage</span> (Redis in-memory, NoSQL, Data Lake HDFS/S3) → <span class="en">Real-Time Analytics</span> (dashboards, alerts, anomaly detection).</p>
 <p>Its traits: Continuous · Low Latency · High Volume · Event-Driven · Real Impact.</p>
 <h3>Comparison</h3>
 <table><tr><th></th><th>Batch</th><th>Streaming</th></tr>
 <tr><td>Collection</td><td>Periodic: daily, weekly, or monthly</td><td>Continuous: data arrives in real-time</td></tr>
 <tr><td>Strength</td><td>Large volumes: massive historical data</td><td>Low latency: immediate availability</td></tr>
 <tr><td>Architecture</td><td>Simpler: easier to implement and manage</td><td>Event-driven: processes events as they happen · scalable for high-velocity data</td></tr>
 <tr><td>Cost</td><td>Lower cost</td><td>—</td></tr>
 <tr><td>Suitable for</td><td>Reports, analytics, model training</td><td>Monitoring, alerts, real-time decisions</td></tr>
 <tr><td>Examples</td><td>Sales data, logs, transaction records</td><td>Traffic data, sensor data, social media feeds</td></tr>
 <tr><td>Advantages / Limitations</td><td>✓ large datasets, reliable, cost-effective, ideal for historical analysis · ✗ not real-time, higher latency, less suitable for live events</td><td>—</td></tr></table>
 <p><strong>Complementary Approaches</strong>: <span class="en">Use Batch for Historical Insights and Streaming for Real-Time Actions</span>. \"Same Data. Different Timing. Bigger Impact.\"</p>
 <h3>Classify: batch or streaming?</h3>
 <div class="drill" data-drill="batch"></div>`,
 example:"A bank: the monthly statement is produced as a batch at month end (no rush). But the text \"500 EGP withdrawn from your card\" must arrive immediately: streaming. Same data (transactions), different timing.",
 mistake:"Thinking streaming beats batch at everything. Batch is simpler, cheaper and better for training models and historical reports. The slide calls them complementary; one does not replace the other.",
 linkback:"Streaming is the engineering answer to Velocity from Lecture 2, and its tools (Kafka, Spark Streaming, Flink) are the Key Technologies you saw there.",
 q:{text:"Which case suits batch acquisition best?",opts:["An instant alert when a sensor detects a fire","Training an ML model on last year's sales","Tracking ambulances on a map","Fraud detection at payment time"],correct:1,why:"Batch suits reports, analytics and model training on historical data. The others need real time."}},

{id:"p7",title:"Collecting through APIs and database extraction",
 idea:"API: request data from an external service (GET/POST/PUT/DELETE) and get JSON back. Database extraction: connect to the database, run a query, and pull only what you need.",
 body:`<h3>API-Based Data Collection</h3>
 <p><strong>External Data Sources</strong>: Weather APIs, Maps &amp; Location APIs, Transport APIs, Open Data Portals, Social Media APIs, Enterprise APIs, E-commerce APIs, reached over <span class="en">HTTPS</span>.</p>
 <table><tr><th>API Request</th><th>Operation</th></tr>
 <tr><td class="en">GET</td><td>Retrieve data (Read)</td></tr>
 <tr><td class="en">POST</td><td>Send data (Create)</td></tr>
 <tr><td class="en">PUT</td><td>Update data (Modify)</td></tr>
 <tr><td class="en">DELETE</td><td>Remove data (Delete)</td></tr></table>
 <p><span class="en">REST API</span>: standard and widely used. The response comes back as <span class="en">JSON</span>: lightweight and machine-readable:</p>
 <pre><code>{ "status": "success",
  "data": { "temperature": 28, "city": "Cairo",
            "condition": "Sunny", "timestamp": "2024-11-01T10:00:00Z" } }</code></pre>
 <p>Popular APIs: OpenWeather, Google Maps, Twitter/X, YouTube, City Open Data, AWS, Microsoft Azure, Google Cloud. Uses: real-time analytics, smart transportation, environmental monitoring, citizen services.</p>
 <h3>Database Extraction</h3>
 <p><strong>Source Databases</strong>: MySQL (operational), PostgreSQL (enterprise), Oracle (business), SQL Server (organizational), MongoDB (semi-structured), and legacy databases.</p>
 <p><strong>Data Extraction Process</strong>: 1. Connect to Database (securely) → 2. Run Queries → 3. Extract Data (full or incremental) → 4. Export Data (structured formats) → 5. Transfer to Target (pipeline or storage).</p>
 <pre><code>SELECT id, vehicle_id, timestamp, location, speed
FROM traffic_data
WHERE timestamp &gt;= '2024-11-01'
ORDER BY timestamp;</code></pre>
 <p><strong>Extract Only What You Need</strong>: it reduces data movement and improves efficiency. Output can be CSV (tabular, simple and widely used), JSON (structured, API-ready), <span class="en">Parquet</span> (optimised format for big data systems) or XML (hierarchical, system integration).</p>`,
 example:"A transport app sends a GET to the Google Maps API with your location and destination, and gets JSON back with the route and time. Each night it runs a SELECT on its trips database for today's trips only (incremental) to refresh its reports.",
 mistake:"Thinking full extraction is better to be safe. Incremental (only what changed, like WHERE timestamp >= …) is faster and lighter on the database, and the slide says it outright: Extract Only What You Need.",
 linkback:"API and database extraction are methods 3 and 4 of the six in part 5.",
 q:{text:"In a REST API, which method do you use to fetch data (Read)?",opts:["POST","PUT","GET","DELETE"],correct:2,why:"GET = Retrieve data (Read) · POST = Create · PUT = Update · DELETE = Delete."}},

{id:"p8",title:"Collecting from files, sensors and the web",
 idea:"File-based: the simplest and most common, importing CSV, Excel, JSON and logs. Sensor: fast IoT time-series data. Web: crawling, scraping and APIs, with legal and technical challenges.",
 body:`<h3>File-Based Acquisition</h3>
 <p>Collects data from various file formats: <span class="en">Widely Used</span> (simple and common) · <span class="en">Multiple Formats</span> (structured, semi and unstructured) · <span class="en">Flexible Sources</span> · <span class="en">Easy to Implement</span> (can be automated and scheduled).</p>
 <table><tr><th>Format</th><th>Type</th></tr>
 <tr><td class="en">CSV</td><td>Tabular data, simple format</td></tr>
 <tr><td class="en">Excel</td><td>Spreadsheets and business data</td></tr>
 <tr><td class="en">JSON</td><td>Semi-structured data, APIs</td></tr>
 <tr><td class="en">XML</td><td>Structured data, data exchange</td></tr>
 <tr><td class="en">Log Files</td><td>System logs, application logs</td></tr>
 <tr><td class="en">PDF</td><td>Reports and documents</td></tr>
 <tr><td class="en">Images / Video / Audio</td><td>Multimedia</td></tr></table>
 <p>Sources: enterprise systems (reports, dumps), applications, IoT and sensors (log files), open data portals, documents and records (PDF, scanned).</p>
 <h3>Sensor Data Collection</h3>
 <p>Sensor types: Environmental (temperature, humidity, AQI, noise) · Traffic and Road (vehicle counting, speed) · Surveillance (CCTV, ANPR licence plates) · Weather Stations · Industrial and Utility (pressure, flow rate, energy use, water quality) · IoT Devices and Wearables.</p>
 <p>Sensor data traits: <span class="en">High Velocity · Time-Series · Continuous Streams · Large Volume · Variety of Sensors · Needs Integration</span>. The chain: Sense Real World → Transmit Data → Store and Integrate → Analyze and Predict → Enable Smarter Decisions.</p>
 <h3>Web Data Collection</h3>
 <p><strong>Collection Methods</strong>: <span class="en">Web Crawlers</span> (automated browsing) · <span class="en">Web Scraping</span> (extracting structured data) · APIs · <span class="en">Browser Automation</span> (simulating user interaction) · Scheduled Collection · Cloud Services.</p>
 <p><strong>Challenges</strong>: access restrictions (anti-scraping), dynamic content (JavaScript-rendered pages), large data volume, data quality (noise and irrelevant data), <span class="en">legal and ethical issues</span> (terms of service and privacy), changing web structures (frequent layout updates).</p>`,
 example:"To track flat prices in a new district: web scraping from property sites. But the site may block you (access restrictions), redesign tomorrow and break your code (changing structures), and you must respect its terms (legal and ethical).",
 mistake:"Thinking web scraping is always allowed because the data is visible. The slide lists legal and ethical issues (terms of service and privacy) among the challenges, and the smart city column says Responsible Collection, Sustainable Use.",
 linkback:"CSV and JSON files are the same output formats as in database extraction, and JSON is Lecture 2's semi-structured data.",
 q:{text:"Which of these is a Web Data Collection challenge on the slide?",opts:["Dynamic content and changing web structures","Low latency","Batch processing","Schema-on-write"],correct:0,why:"Challenges: access restrictions · dynamic content · large data volume · data quality · legal and ethical issues · changing web structures."}},

{id:"p9",title:"Challenges in data acquisition",
 idea:"Six challenges: Massive Volume, High Velocity, High Variety, Data Quality, Connectivity, and Security and Privacy, each with an engineering answer.",
 body:`<table><tr><th>Challenge</th><th>Problem</th><th>Solutions</th></tr>
 <tr><td>1. <span class="en">Massive Volume</span></td><td>Huge data, continuous growth, storage and network limits, cost</td><td>Distributed storage · Scalable architecture · Cloud platforms</td></tr>
 <tr><td>2. <span class="en">High Velocity</span></td><td>Real-time streams, low latency, peak-time surges</td><td>Stream processing · Real-time ingestion · Event-driven architecture</td></tr>
 <tr><td>3. <span class="en">High Variety</span></td><td>Structured, semi and unstructured data, different schemas, many devices</td><td>Unified data models · Schema mapping · Data integration tools</td></tr>
 <tr><td>4. <span class="en">Data Quality</span></td><td>Missing or inaccurate data, noise, duplicates, lack of standardisation</td><td>Data validation · Cleaning and enrichment · Quality monitoring</td></tr>
 <tr><td>5. <span class="en">Connectivity</span></td><td>Unstable connections, limited bandwidth, device failures, remote environments</td><td>Reliable network design · Edge computing · Fault-tolerant mechanisms</td></tr>
 <tr><td>6. <span class="en">Security and Privacy</span></td><td>Sensitive and personal data, access control, breaches, regulatory compliance (e.g. GDPR)</td><td>Encryption and access control · Security monitoring · Compliance and governance</td></tr></table>
 <p><strong>Key Takeaway</strong>: data acquisition is essential but challenging. Engineering solutions enable reliable, scalable and secure data collection.</p>`,
 example:"Water sensors in remote villages: the network drops (Connectivity). The fix is edge computing: the sensor stores and summarises readings itself, and sends the summary when the network returns instead of losing everything.",
 mistake:"Thinking the challenges are just the Vs. Three are Vs (Volume, Velocity, Variety) and the fourth is Veracity (Data Quality), but two are new: Connectivity and Security and Privacy.",
 linkback:"Schema mapping, listed here as a fix for Variety, is explained in detail shortly, and Data Quality is Lecture 2's Veracity.",
 q:{text:"On the slide, \"Edge computing\" is a solution to which challenge?",opts:["Massive Volume","High Variety","Connectivity","Data Quality"],correct:2,why:"Connectivity: reliable network design · edge computing · fault-tolerant mechanisms."}},

{id:"p10",title:"Data integration: what it is and why it matters",
 idea:"Data integration combines data from many sources into a unified, consistent, reliable view for analysis and decisions. Without it you have silos and a broken picture.",
 body:`<div class="box idea"><span class="en">Data integration is the process of combining data from multiple sources to provide a unified, consistent, and reliable view for analysis and decision-making.</span></div>
 <h3>Why Data Integration Matters</h3>
 <table><tr><th>Without Integration (Disconnected View)</th><th>With Integration (Complete View)</th></tr>
 <tr><td>Separate systems · Isolated data silos · Inconsistent information · Limited insights · Duplicated data · Missed opportunities</td><td>Complete and unified view · Better decision making · Improved operational efficiency · Enhanced citizen services · Identify patterns and trends · Create greater value</td></tr></table>
 <p>Data integration does: <span class="en">Combine · Clean · Transform · Unify</span>. Key Benefits: Complete Information · Better Decisions · Operational Efficiency · Enhanced Services · New Opportunities · Sustainable Development. <em>\"Integrated data turns information into action.\"</em></p>
 <h3>Data Integration Process (4 steps)</h3>
 <table><tr><th>Step</th><th>What it does</th></tr>
 <tr><td class="en">Data Ingestion</td><td>Collect · Extract · Connect · Transfer</td></tr>
 <tr><td class="en">Data Transformation</td><td>Clean · Standardize · Convert · Enrich</td></tr>
 <tr><td class="en">Data Mapping</td><td>Match fields · Resolve conflicts · Handle formats · Create schema</td></tr>
 <tr><td class="en">Data Quality</td><td>Validate · Remove duplicates · Handle missing data · Ensure consistency</td></tr></table>
 <p>Underneath sits the <span class="en">Integration Layer</span> (Tools | APIs | Middleware | Data Pipelines), producing a <span class="en">Unified Data Platform</span>: Unified View · Reliable Data · Ready for Analytics.</p>`,
 example:"A hospital: the patient has one file at reception, one in the lab, one in radiology and one in the pharmacy. Without integration a doctor could prescribe a drug the patient is allergic to because that fact sits in another system (a silo).",
 mistake:"Confusing data acquisition with data integration. Acquisition gathers data from sources. Integration combines what was gathered into one consistent view. You can collect huge amounts of data and still have a broken picture if you don't integrate it.",
 linkback:"Silos are the \"NO INTEGRATION → Fragmented view\" from the start of the lecture.",
 q:{text:"Which Data Integration Process step involves \"Match fields, Resolve conflicts, Create schema\"?",opts:["Data Ingestion","Data Transformation","Data Mapping","Data Quality"],correct:2,why:"Data Mapping: Match fields · Resolve conflicts · Handle formats · Create schema."}},

{id:"p11",title:"Integration challenges, and integrating each data type",
 idea:"Six integration challenges: Different Formats, Different Schemas, Data Quality, Data Silos, Scalability, Security. And each type (structured / semi / unstructured) has its own integration approach.",
 body:`<h3>Data Integration Challenges</h3>
 <table><tr><th>Challenge</th><th>Problem</th><th>Solution</th></tr>
 <tr><td>1. Different Formats</td><td>CSV, JSON, XML; text, images and video; different encodings</td><td>Flexible data models and format converters</td></tr>
 <tr><td>2. Different Schemas</td><td>Different field names and data types, missing fields, evolving schemas</td><td>Schema mapping and data transformation</td></tr>
 <tr><td>3. Data Quality Issues</td><td>Missing values, duplicates, wrong or outdated data, noise</td><td>Data cleaning, validation and quality monitoring</td></tr>
 <tr><td>4. Data Silos</td><td>Data isolated in departments, different ownership and access policies</td><td>Unified data platform and data governance</td></tr>
 <tr><td>5. Scalability Problems</td><td>Rapid growth, fast streams, performance bottlenecks</td><td>Distributed architecture and cloud platforms</td></tr>
 <tr><td>6. Security and Privacy</td><td>Sensitive data, access control, GDPR, breaches</td><td>Encryption, access control and privacy-preserving methods</td></tr></table>
 <h3>Integrating each type</h3>
 <ul><li><strong>Structured Data Integration</strong>: data from relational databases with clear schemas, formats and relationships. Traits: well-defined schema, consistent format, relationships (keys, constraints, joins), easier integration. Methods: <span class="en">Schema mapping · Join operations · ETL tools · Data warehousing</span>. The slide's example: Traffic, Parking, Public Transport and Weather tables joined and merged into Unified City Data.</li>
 <li><strong>Semi-Structured Data Integration</strong>: JSON (lightweight, flexible, common in APIs) · XML (hierarchical, self-describing, common in enterprise systems) · API Data (REST: GET/POST/PUT/DELETE) · Sensor Data (time-series, JSON/XML). Steps: Extract → Parse → Transform → Integrate → Analyze.</li>
 <li><strong>Unstructured Data Integration</strong>: Image (metadata integration such as time and location, image recognition) · Video (frame extraction, object detection, real-time and batch) · Audio (speech-to-text, noise reduction) · Text and Document (text extraction, parsing, <span class="en">NLP</span>, entity and keyword extraction). Steps: Collect → Extract → Process → Integrate → Create Value.</li></ul>`,
 example:"Integrating traffic-camera video (unstructured): you don't put the video itself in a table. You extract metadata from it (camera 12, 8:05, 34 vehicles from object detection) and integrate those numbers with the sensor data.",
 mistake:"Thinking unstructured data is integrated as it is. The slide shows it must be extracted first (metadata, speech-to-text, NLP, object detection) to produce something structured that can be integrated.",
 linkback:"The three types are Lecture 2's Variety; here you see how each is handled in practice.",
 q:{text:"What solution does the slide propose for the Data Silos challenge?",opts:["Format converters","Unified data platform and data governance","Edge computing","Speech-to-text"],correct:1,why:"Data Silos → unified data platform and data governance."}},

{id:"p12",title:"Schema mapping",
 idea:"Schema mapping connects different structures into one unified schema: analyse the source schemas, define mapping rules, transform, validate and clean, and load.",
 body:`<p><strong>Source Schemas (Different Structures)</strong>: the same information arrives under different names:</p>
 <table><tr><th>Source</th><th>Fields</th></tr>
 <tr><td>Relational Database (SQL)</td><td class="en">id, name, age, city</td></tr>
 <tr><td>JSON (API)</td><td class="en">userId, fullName, location, signupDate</td></tr>
 <tr><td>XML (Enterprise System)</td><td class="en">&lt;id&gt;, &lt;name&gt;, &lt;city&gt;, &lt;joinDate&gt;</td></tr>
 <tr><td>CSV (File)</td><td class="en">ID, Name, Location, Date</td></tr></table>
 <h3>Schema Mapping and Transformation (5 steps)</h3>
 <ol><li><span class="en">Analyze Source Schemas</span>: identify fields, types and meaning.</li>
 <li><span class="en">Define Mapping Rules</span>: match source fields to target fields.</li>
 <li><span class="en">Transform and Convert</span>: handle data types, formats and values.</li>
 <li><span class="en">Validate and Clean</span>: ensure consistency and data quality.</li>
 <li><span class="en">Load to Unified Schema</span>: store in the integrated platform.</li></ol>
 <h3>Mapping Examples</h3>
 <table><tr><th>Source</th><th>→ Target</th></tr>
 <tr><td class="en">userId</td><td class="en">id</td></tr>
 <tr><td class="en">fullName</td><td class="en">name</td></tr>
 <tr><td class="en">location / city</td><td class="en">city</td></tr>
 <tr><td class="en">signupDate / date</td><td class="en">registration_date</td></tr></table>
 <p><strong>Target Unified Schema</strong>: <code>id, name, city, registration_date, source</code>. Note the <code>source</code> column (SQL, API, XML, CSV), recording where each row came from.</p>
 <p><strong>Benefits</strong>: unified data view · combine multiple sources · enable consistent analytics · handle diverse formats · scalable integration · greater business value.</p>`,
 example:"Three shops each record a customer's number differently: one as \"phone\", one as \"mobile_no\", one as \"tel\". Schema mapping says: all three equal customer_phone in the unified schema.",
 mistake:"Skipping Transform and Convert. Declaring signupDate = registration_date is not enough: if one says \"2024-11-01\" and another \"01/11/2024\", you must unify the format too, or you land in Inconsistency (Veracity).",
 linkback:"Schema mapping was the fix for the Different Schemas challenge in the previous part, and it appeared in Labs 03/06 in Lecture 00.",
 q:{text:"In the slide's example, the JSON field fullName maps to what in the target schema?",opts:["id","name","city","source"],correct:1,why:"Mapping Examples: userId → id · fullName → name · location/city → city · signupDate/date → registration_date."}},

{id:"p13",title:"Data transformation",
 idea:"Data transformation turns raw data into clean, consistent, enriched data ready for integration, storage and analysis, in six stages from raw to high quality.",
 body:`<div class="box idea"><span class="en">Data transformation converts raw data into clean, consistent, and enriched data that is ready for integration, storage, and analysis.</span></div>
 <table><tr><th>Stage</th><th>What it does</th></tr>
 <tr><td class="en">Raw Data</td><td>From multiple sources: different formats, missing values, inconsistencies, duplicates, no standard structure</td></tr>
 <tr><td class="en">Data Cleaning</td><td>Fix and improve: handle missing values, remove duplicates, correct errors, standardise formats, fix data types</td></tr>
 <tr><td class="en">Data Standardization</td><td>Make it consistent: unified formats, consistent naming, standard units, standard data types, normalise values</td></tr>
 <tr><td class="en">Data Conversion</td><td>Change format: format conversion (CSV → JSON → Parquet → Database), data type conversion, encoding transformation, schema alignment, interoperability</td></tr>
 <tr><td class="en">Data Enrichment</td><td>Add more value: add reference data, geocoding and lookup, compute new attributes, merge external data (e.g. add a country = Egypt column)</td></tr>
 <tr><td class="en">Data Validation</td><td>Ensure quality: validate rules, check consistency, detect anomalies, ensure completeness → <strong>High-Quality Data</strong></td></tr></table>
 <p>The slide's example: <code>cairo</code>, <code>CAIRO</code> and <code>Cairo</code> become <code>Cairo</code> during standardisation, and empty values (null) are handled during cleaning.</p>
 <p><strong>Transformation Tools</strong>: Python (pandas) · Apache Spark · SQL · ETL Tools (Talend, Informatica) · Dataflow (Apache Beam).</p>
 <p><strong>Smart City Example</strong>: transform sensor, traffic and weather data into a unified format for real-time traffic analysis.</p>
 <h3>Put the stages in order</h3>
 <div class="drill" data-drill="transform"></div>`,
 example:"A speed column: one sensor sends mph, another km/h (Standardization: convert all to km/h). A reading of 999 (Cleaning/Validation: drop it). Then add the street name from the coordinates (Enrichment: geocoding).",
 mistake:"Confusing standardization with conversion. Standardization unifies values within the same format (Cairo/CAIRO → Cairo, consistent units). Conversion changes the file format or data type (CSV → Parquet, string → date).",
 linkback:"Data transformation is the second step of the Data Integration Process (Clean · Standardize · Convert · Enrich), and the T in the ETL and ELT that follow.",
 q:{text:"Adding a new column such as a city name from coordinates (geocoding) is:",opts:["Data Cleaning","Data Standardization","Data Enrichment","Data Validation"],correct:2,why:"Data Enrichment: add reference data · geocoding and lookup · compute new attributes · merge external data."}},

{id:"p14",title:"The unified data platform and the data pipeline",
 idea:"A unified data platform brings data from every source into one place (a data lake) and gives a single source of truth. A data pipeline is the automated route from source to value.",
 body:`<h3>Unified Data Platform</h3>
 <p><span class="en">A unified data platform integrates data from multiple sources, applies transformation and governance, and provides a single, consistent view for analytics and decision-making.</span></p>
 <ul><li><strong>Data Sources</strong>: Sensors &amp; IoT · Transportation · People &amp; Social · Enterprise Systems · External Data.</li>
 <li><strong>Data Acquisition</strong>: batch ingestion · streaming ingestion · API integration · database extraction · file ingestion.</li>
 <li><strong>Data Integration and Processing</strong>: cleaning · transformation · mapping · validation · enrichment.</li>
 <li><strong>Unified Data Platform</strong>: <span class="en">Data Lake</span> (structured + semi-structured + unstructured) + Scalable Storage + Unified Metadata + Data Governance = <strong>A Single Source of Truth</strong>.</li>
 <li><strong>Analytics and AI</strong>: business analytics · machine learning · data exploration · real-time analytics · decision support.</li>
 <li><strong>Value and Impact</strong>: smarter cities · better services · lower emissions · safer communities · a data-driven economy.</li></ul>
 <p>\"From Data Silos to a Unified Smarter City.\"</p>
 <h3>Data Pipeline Concept (6 stages)</h3>
 <table><tr><th>#</th><th>Stage</th><th>Contents</th></tr>
 <tr><td>1</td><td class="en">Data Sources</td><td>Cameras, IoT sensors, GPS, mobile apps, social media, enterprise systems, open data, files and logs</td></tr>
 <tr><td>2</td><td class="en">Ingest / Collect</td><td>Batch ingestion, streaming ingestion, API collection, database extraction, file upload</td></tr>
 <tr><td>3</td><td class="en">Transform</td><td>Cleaning, validation, integration, enrichment, transformation</td></tr>
 <tr><td>4</td><td class="en">Store</td><td>Data lake, data warehouse, cloud storage, distributed storage (HDFS, object storage), NoSQL</td></tr>
 <tr><td>5</td><td class="en">Analyze</td><td>Query and search, data analytics, ML, visualisation, real-time analytics</td></tr>
 <tr><td>6</td><td class="en">Value</td><td>Smarter decisions, improved services, operational efficiency, business innovation</td></tr></table>
 <p>A Traffic Analytics Pipeline example: Capture (traffic video) → Ingest (video streams) → Process (detect vehicles) → Store (in data lake) → Analyze (traffic patterns) → Decide (optimise signals) → Smarter City (reduced congestion). <em>\"A well-designed data pipeline turns raw data into real impact.\"</em></p>`,
 example:"A data pipeline is like a juice factory line: oranges come in (Sources), are gathered (Ingest), washed and pressed (Transform), filled into tanks (Store), quality-tested (Analyze) and sold (Value), all automatic with nobody carrying anything by hand.",
 mistake:"Treating the data lake and the unified data platform as the same thing. The data lake is part of the platform (storage), but the platform also has metadata, governance, and the acquisition and analytics layers.",
 linkback:"The pipeline stages roughly match the Data Acquisition Lifecycle in part 2; here the emphasis is on automation and continuous flow.",
 q:{text:"What makes the unified data platform \"A Single Source of Truth\"?",opts:["It uses Excel","It holds every data type with unified metadata and governance in one place","It deletes old data","It only runs in batch"],correct:1,why:"Data Lake (structured + semi + unstructured) + Scalable Storage + Unified Metadata + Data Governance = A Single Source of Truth."}},

{id:"p15",title:"ETL architecture and ELT architecture",
 idea:"ETL: extract, transform, then load clean data into the warehouse. ELT: extract, load the raw data straight into the data lake, and transform inside the powerful platform.",
 body:`<h3>ETL Architecture</h3>
 <p><span class="en">ETL (Extract, Transform, Load) extracts data from source systems, transforms it into a clean and consistent format, and loads it into a target data platform.</span></p>
 <table><tr><th>Stage</th><th>What it does</th></tr>
 <tr><td class="en">Data Sources</td><td>Databases (SQL, NoSQL), Files (CSV, Excel, Logs), APIs, Sensors &amp; IoT, Enterprise Systems (ERP, CRM)</td></tr>
 <tr><td class="en">Extract</td><td>Connect to sources · Read data · Extract full or incremental · Handle different formats · Capture metadata → Get the data from the source</td></tr>
 <tr><td class="en">Transform</td><td>Clean and validate · Remove duplicates · Standardise formats · Convert data types · Enrich with reference data · Apply business rules → Make the data clean and consistent</td></tr>
 <tr><td class="en">Load</td><td>Load into target system · Batch loading · Handle updates · Maintain data quality · Monitor loading process → Store the prepared data for analysis</td></tr>
 <tr><td class="en">Target Platform</td><td>Data Warehouse (structured) · Data Lake · Data Marts (departmental) · Analytics Platform (BI, AI, ML)</td></tr></table>
 <p>Key Benefits: Improved Data Quality · Consistent Data Format · Reliable Data Integration · Ready for Advanced Analytics · Better Decision Making.</p>
 <h3>ELT Architecture</h3>
 <p>\"Extract First. Load Fast. Transform at Scale.\" (Flexible · Scalable · Cloud-Native · Built for Big Data)</p>
 <ol><li><strong>Extract</strong>: from cameras, IoT sensors, vehicles, mobile apps, enterprise systems, open data, files and logs (batch and streaming).</li>
 <li><strong>Load</strong>: raw data is stored in the <span class="en">Data Lake</span> (Hadoop HDFS, Cloud Storage, Amazon S3, Azure Data Lake, Google Cloud Storage). <em>Store First, Transform Later</em>: data is kept in its original format.</li>
 <li><strong>Transform</strong>: inside the platform (Spark, Databricks, Snowflake, BigQuery, Presto): transform in place, clean and validate, enrich and combine, create analytics-ready datasets.</li>
 <li><strong>Analytics &amp; Value</strong>: SQL queries, dashboards, ML, real-time analytics.</li></ol>
 <p><strong>Why ELT?</strong> Handles large volumes · Faster ingestion · Scales with cloud platforms · Flexible transformations · Cost efficient.</p>`,
 example:"ETL is washing and chopping vegetables at home before putting them in the fridge (Transform before Load): the fridge is clean and tidy, but storing takes time. ELT is throwing the bags as they are into a huge freezer and preparing what you need later with big kitchen tools.",
 mistake:"Thinking T and L are just letter order. The order is the whole difference: in ETL the transformation happens before the warehouse (on an intermediate server); in ELT it happens inside the data lake/cloud using the platform's own power.",
 linkback:"ELT (Store First, Transform Later) is the same idea as Schema-on-Read (Data First) in Lecture 00, and ETL is close to Schema-on-Write (Structure First).",
 q:{text:"In ELT, where is raw data loaded before transformation?",opts:["Into an Excel file","Into a data lake (HDFS, S3, Azure Data Lake…)","Into a data mart","It is never loaded"],correct:1,why:"ELT: Load = store raw data in the target platform (Data Lake); Store First, Transform Later."}},

{id:"p16",title:"ETL versus ELT: when to use which",
 idea:"ETL for structured data, strict quality rules, compliance and traditional reporting. ELT for huge, diverse data, real-time analytics and ML.",
 body:`<table><tr><th>Aspect</th><th>ETL</th><th>ELT</th></tr>
 <tr><td>Transformation</td><td>Before loading</td><td>After loading</td></tr>
 <tr><td>Target System</td><td>Data warehouse</td><td>Data lake / cloud</td></tr>
 <tr><td>Data Type</td><td>Structured data</td><td>All data types</td></tr>
 <tr><td>Data Volume</td><td>Medium</td><td>Very large</td></tr>
 <tr><td>Processing Speed</td><td>Slower</td><td>Faster</td></tr>
 <tr><td>Cost</td><td>Higher (pre-processing)</td><td>Lower (cloud-native)</td></tr>
 <tr><td>Flexibility</td><td>Less flexible</td><td>More flexible</td></tr>
 <tr><td>Typical Use Cases</td><td>Business reporting, Regulatory systems</td><td>Big data analytics, AI and machine learning</td></tr></table>
 <table><tr><th>ETL: Key Characteristics</th><th>ELT: Key Characteristics</th></tr>
 <tr><td>Traditional approach · Transform data before loading · Used in data warehouses · Produces structured, clean data · Suitable for smaller to medium data · Higher upfront processing → <strong>Clean data ready for analytics</strong></td><td>Modern and cloud-native approach · Load raw data first · Transform using powerful target system · Handles structured, semi-structured, unstructured data · Scales to massive data volumes · Ideal for big data and real-time analytics → <strong>Raw data at scale, flexible analytics</strong></td></tr></table>
 <table><tr><th>When to Use ETL?</th><th>When to Use ELT?</th></tr>
 <tr><td>Structured data · Strict data quality rules · Regulatory compliance · Traditional BI reporting</td><td>Large-scale data · Diverse data formats · Real-time analytics · Machine learning and AI</td></tr></table>
 <p><strong>Common Use Cases</strong>: enterprise data warehousing · financial systems · government data systems · healthcare analytics.</p>
 <h3>Classify: ETL or ELT?</h3>
 <div class="drill" data-drill="etl"></div>`,
 example:"A bank must send the central bank a report with 100% exact figures in a fixed format: ETL, because quality and compliance come first. A company collecting every user click, photo and comment to train a recommender: ELT, because the data is huge and varied.",
 mistake:"Thinking ETL is bad because it is slower. ETL is slower and costlier up front, but the data it produces is clean and ready, which is exactly what financial and regulatory systems need.",
 linkback:"This sums up the previous part in one table. The choice goes back to the Vs: high Volume and Variety → ELT; strict Veracity and compliance → ETL.",
 q:{text:"According to the comparison table, which one has the lower cost (cloud-native)?",opts:["ETL","ELT","Both cost the same","Not stated"],correct:1,why:"Cost: ETL Higher (pre-processing) · ELT Lower (cloud-native)."}},

{id:"p17",title:"Engineering trade-offs",
 idea:"There is no one-size-fits-all solution. Choosing how to acquire and integrate data balances six things: Cost, Performance, Scalability, Complexity, Governance, Reliability.",
 body:`<p><span class="en">Choosing the right data acquisition and integration approach requires balancing multiple engineering trade-offs based on goals, constraints, and real-world requirements.</span></p>
 <table><tr><th>Factor</th><th>Covers</th></tr>
 <tr><td class="en">Cost</td><td>Infrastructure cost · Operational cost · Total cost of ownership</td></tr>
 <tr><td class="en">Performance</td><td>Throughput · Latency · Response time</td></tr>
 <tr><td class="en">Scalability</td><td>Handle growing data · Horizontal scaling · Elastic resources</td></tr>
 <tr><td class="en">Complexity</td><td>System design · Implementation effort · Maintenance</td></tr>
 <tr><td class="en">Governance</td><td>Data quality · Security and privacy · Regulatory compliance</td></tr>
 <tr><td class="en">Reliability</td><td>Fault tolerance · Data consistency · System availability</td></tr></table>
 <div class="box idea"><strong>Key Takeaway</strong>: There is <strong>no one-size-fits-all solution</strong>. The best approach depends on your data, requirements, and constraints.</div>
 <p><strong>Smart City Example</strong>: real-time traffic data needs low latency, while historical city data can use batch processing for lower cost.</p>
 <p>Steps: Evaluate requirements → Analyze trade-offs → Choose the right approach → Adapt as needs evolve. \"Balance Today. Greater Value Tomorrow.\"</p>`,
 example:"Make everything streaming because it is fast, and you pay for servers running 24 hours (Cost) and a complex system (Complexity). Make everything batch because it is cheap, and you miss live incidents (Performance). The answer: each kind of data handled the way that suits it.",
 mistake:"Answering an exam question with \"the best method is X\" without stating the conditions. The slide says plainly: no one-size-fits-all. The right answer is always \"it depends on…\" plus a justification in terms of trade-offs.",
 linkback:"Batch vs Streaming and ETL vs ELT from the previous parts are exactly these trade-offs in action.",
 q:{text:"\"Throughput, Latency, Response time\" fall under which trade-off?",opts:["Cost","Performance","Scalability","Reliability"],correct:1,why:"Performance: Throughput · Latency · Response time."}},

{id:"p18",title:"The smart city architecture and data quality controls",
 idea:"The smart city collects data from many sources through batch and streaming, integrates it into one platform, and protects it with quality controls: Validation, Cleaning, Deduplication, Governance, Monitoring, Metrics.",
 body:`<h3>Smart City Acquisition Architecture</h3>
 <p>Sources (Traffic Cameras, Road Sensors, GPS Vehicles, Smart Parking, Weather Stations, Citizen Mobile Apps, External Data Sources) → <span class="en">Data Acquisition Layer</span> (Batch Ingestion | Streaming Ingestion | API Collection | Database Extraction) → <span class="en">Data Transfer &amp; Messaging</span> (APIs | Message Queues | Event Streams | Secure Transfer), with <span class="en">Security &amp; Monitoring</span> (data security, access control, data validation, real-time monitoring).</p>
 <p>Outcomes: Reduced Congestion · Improved Safety · Efficient Transportation · Smart Parking · Cleaner Environment · Better City Services.</p>
 <h3>Smart City Traffic Analytics Pipeline</h3>
 <table><tr><th>Stage</th><th>Technology</th></tr>
 <tr><td>Data Acquisition</td><td>Streaming Ingestion (Kafka / MQTT) · API Collection (REST APIs) · Batch Ingestion · Sensor Gateways (IoT)</td></tr>
 <tr><td>Data Processing</td><td>Spark Stream Processing · Data Cleaning · Data Enrichment · Event Correlation</td></tr>
 <tr><td>Data Storage</td><td>Data Lake (HDFS/S3) · NoSQL Database · Data Warehouse · Cloud Storage</td></tr>
 <tr><td>Analytics &amp; AI</td><td>Real-Time Analytics · Machine Learning · Anomaly Detection · Visual Dashboards</td></tr>
 <tr><td>Decisions &amp; Value</td><td>Optimise Signals · Improve Mobility · Enhance Safety · Reduce Emissions · Better Services</td></tr></table>
 <h3>Data Quality Controls (6)</h3>
 <ol><li><span class="en">Data Validation</span>: check formats, validate ranges and rules, detect invalid values, schema compliance → Valid Data Reduces Errors.</li>
 <li><span class="en">Data Cleaning</span>: missing values, duplicates, inconsistent records, data types → Cleaner Data, Higher Reliability.</li>
 <li><span class="en">Deduplication</span>: identify duplicates, matching algorithms, merge or remove, unique identifiers → Unique Data.</li>
 <li><span class="en">Data Governance</span>: quality policies, data ownership, data lineage, regulatory compliance → Governed Data Builds Trust.</li>
 <li><span class="en">Data Monitoring</span>: real-time quality checks, automated alerts, tracking data drift, quality dashboards.</li>
 <li><span class="en">Data Quality Metrics</span>: <strong>Accuracy · Completeness · Consistency · Timeliness · Validity · Uniqueness</strong>.</li></ol>`,
 example:"A speed sensor has been reporting readings creeping up 10% above normal over a week. Validation won't catch it (the values are in range), but Data Monitoring, which tracks data drift, notices the distribution has shifted and alerts that the sensor needs recalibrating.",
 mistake:"Thinking the Data Quality Metrics are the 5Vs. The six metrics (Accuracy, Completeness, Consistency, Timeliness, Validity, Uniqueness) are all details within a single V: Veracity.",
 linkback:"These controls are the practical fixes for Lecture 2's Veracity issues (missing, duplicate, incorrect, inconsistency).",
 q:{text:"Which of these is one of the six Data Quality Metrics on the slide?",opts:["Velocity","Timeliness","Variety","Volume"],correct:1,why:"Data Quality Metrics: Accuracy · Completeness · Consistency · Timeliness · Validity · Uniqueness."}},

{id:"p19",title:"From data to decisions, and the summary",
 idea:"Data → Information → Knowledge → Decision → Value. Data gains value when it is collected, integrated and turned into useful insights.",
 body:`<h3>From Data to Decisions</h3>
 <table><tr><th>Stage</th><th>Question</th><th>In the smart city</th></tr>
 <tr><td class="en">Data</td><td>What happened?</td><td>Raw facts and events: cameras, sensors, GPS, weather, citizen reports, collected from many sources.</td></tr>
 <tr><td class="en">Information</td><td>What does it mean?</td><td>Processed and organised: Average Speed 45 km/h. Data becomes information when it is processed.</td></tr>
 <tr><td class="en">Knowledge</td><td>What do we do?</td><td>Patterns and insights: Peak Congestion 5 PM. Information becomes knowledge when we find patterns.</td></tr>
 <tr><td class="en">Decision</td><td>What will we do?</td><td>Action based on insight: Adjust Traffic Signals, Increase Green Time on Main Road.</td></tr>
 <tr><td class="en">Value</td><td>What it's worth</td><td>A smarter city: less congestion, safer roads, lower emissions, better services, higher quality of life.</td></tr></table>
 <p><strong>Key Message</strong>: Data gains value when it is transformed into decisions that improve people's lives.</p>
 <h3>Key Takeaways (6)</h3>
 <ol><li><strong>Data Comes from Many Sources</strong>: diverse data creates new opportunities.</li>
 <li><strong>Acquisition Is Essential</strong>: no acquisition, no analytics.</li>
 <li><strong>Integration Creates Value</strong>: integrated data provides a complete picture.</li>
 <li><strong>Pipelines Enable Analytics</strong>: well-designed pipelines turn data into insights.</li>
 <li><strong>Data Quality Matters</strong>: high-quality data enables trusted decisions.</li>
 <li><strong>Engineering Drives Impact</strong>: from data to a smarter tomorrow.</li></ol>
 <p><em>\"Data becomes valuable when it is collected, integrated, and transformed into meaningful insights.\"</em> (Collect Today → Integrate Together → Analyze Wisely → Create Value)</p>
 <h3>Technology Roadmap (last slide)</h3>
 <p>L01 Big Data Foundations → L02 The 5Vs → <strong>L03 Data Acquisition and Integration</strong> → L04 Hadoop and HDFS → L05 MapReduce → L06 NoSQL Databases → L07 Apache Spark.</p>`,
 example:"In an exam: \"sensors on a street read 15 km/h at 5pm\" is Data/Information. \"This street jams every day at 5\" is Knowledge. \"Lengthen the green light at 5\" is a Decision. \"People get home fifteen minutes sooner\" is Value.",
 mistake:"The lecture map isn't consistent between slides: the Learning Journey slide at the start has L05 = MapReduce and NoSQL and L06 = Spark, while the last slide has L05 = MapReduce, L06 = NoSQL, L07 = Spark. What matters is the overall order: Hadoop/HDFS → MapReduce → NoSQL → Spark.",
 linkback:"This chain is Lecture 2's value pyramid, told through the smart city example.",
 q:{text:"On the From Data to Decisions slide, \"Peak Congestion 5 PM\" represents which stage?",opts:["Data","Information","Knowledge","Decision"],correct:2,why:"Knowledge = patterns and insights (Peak Congestion 5 PM). Average Speed 45 km/h is Information."}}
];

const LECTURE={
key:"big-data/03",
title:"Big Data - Lecture 03",
course:{ar:"Big Data",en:"Big Data"},
number:3,
meta:{
 ar:{title:"مذاكرة Big Data · Lecture 03",
     sub:"Data Acquisition and Integration · INF3101 · Dr. Mohammed Al-Gunaid · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">INF3101 Lecture 03: Data Acquisition and Integration</span> (Dr. Mohammed Al-Gunaid, ECU).'},
 en:{title:"Big Data · Lecture 03",
     sub:"Data Acquisition and Integration · INF3101 · Dr. Mohammed Al-Gunaid · study guide",
     foot:'All content comes from the <span class="en">INF3101 Lecture 03: Data Acquisition and Integration</span> slides (Dr. Mohammed Al-Gunaid, ECU).'}
},
parts:{ar:AR,en:EN},

drills:{
 methods:{choices:[{v:"B",label:"Batch"},{v:"S",label:"Streaming"},{v:"A",label:"API"},{v:"D",label:"Database"},{v:"F",label:"File"},{v:"N",label:"Sensor"}],
  ar:[
   {t:"تطبيق بيطلب حالة الطقس من OpenWeather ويرجعله JSON.",a:"A",why:"API-Based Collection: access external services (weather)."},
   {t:"كل ليلة الساعة 2 بنسحب كل فواتير اليوم من الـ ERP بـ SQL query.",a:"D",why:"Database Extraction: SQL queries من ERP/CRM."},
   {t:"محطة أرصاد بتبعت الحرارة والرطوبة كل دقيقة من أجهزة القياس.",a:"N",why:"Sensor Data Collection: IoT devices، time-series."},
   {t:"المحاسب بيرفع ملف Excel وملفات CSV على السيستم.",a:"F",why:"File-Based Acquisition: import files."},
   {t:"كل البوستات اللي فيها هاشتاج معين بتوصل لحظة بلحظة لـ Kafka.",a:"S",why:"Streaming Acquisition: continuous flow، event-driven."},
   {t:"تقرير مبيعات بيتجمع آخر كل شهر.",a:"B",why:"Batch Acquisition: scheduled، monthly."}],
  en:[
   {t:"An app requests the weather from OpenWeather and gets JSON back.",a:"A",why:"API-Based Collection: access external services (weather)."},
   {t:"Every night at 2am, all of the day's invoices are pulled from the ERP with an SQL query.",a:"D",why:"Database Extraction: SQL queries from ERP/CRM."},
   {t:"A weather station sends temperature and humidity every minute from its instruments.",a:"N",why:"Sensor Data Collection: IoT devices, time-series."},
   {t:"The accountant uploads an Excel file and some CSV files to the system.",a:"F",why:"File-Based Acquisition: import files."},
   {t:"Every post with a given hashtag reaches Kafka the moment it is published.",a:"S",why:"Streaming Acquisition: continuous flow, event-driven."},
   {t:"A sales report is collected at the end of every month.",a:"B",why:"Batch Acquisition: scheduled, monthly."}]},
 batch:{choices:[{v:"B",label:"Batch"},{v:"S",label:"Streaming"}],
  ar:[
   {t:"تدريب موديل على داتا المرور بتاعة سنة كاملة.",a:"B",why:"model training على داتا تاريخية."},
   {t:"تنبيه فوري لما كاميرا تكتشف حادثة.",a:"S",why:"alerts و real-time decisions."},
   {t:"تقرير أسبوعي عن مبيعات الفروع.",a:"B",why:"Periodic: weekly، reports."},
   {t:"Dashboard بيوري أماكن الأتوبيسات دلوقتي.",a:"S",why:"Monitoring و low latency."}],
  en:[
   {t:"Training a model on a full year of traffic data.",a:"B",why:"Model training on historical data."},
   {t:"An instant alert when a camera detects an accident.",a:"S",why:"Alerts and real-time decisions."},
   {t:"A weekly report on branch sales.",a:"B",why:"Periodic (weekly) reports."},
   {t:"A dashboard showing where the buses are right now.",a:"S",why:"Monitoring with low latency."}]},
 transform:{choices:[{v:"C",label:"Cleaning"},{v:"S",label:"Standardization"},{v:"V",label:"Conversion"},{v:"E",label:"Enrichment"},{v:"A",label:"Validation"}],
  ar:[
   {t:"حذف الصفوف المكررة وملء القيم الناقصة.",a:"C",why:"Data Cleaning: remove duplicates، handle missing values."},
   {t:"cairo و CAIRO و Cairo يبقوا كلهم Cairo.",a:"S",why:"Data Standardization: unified formats، consistent naming."},
   {t:"تحويل الملف من CSV لـ Parquet.",a:"V",why:"Data Conversion: format conversion."},
   {t:"إضافة عمود country = Egypt من جدول مرجعي.",a:"E",why:"Data Enrichment: add reference data."},
   {t:"التأكد إن كل سرعة بين 0 و 200 كم/س.",a:"A",why:"Data Validation: validate rules، detect anomalies."}],
  en:[
   {t:"Removing duplicate rows and filling in missing values.",a:"C",why:"Data Cleaning: remove duplicates, handle missing values."},
   {t:"cairo, CAIRO and Cairo all become Cairo.",a:"S",why:"Data Standardization: unified formats, consistent naming."},
   {t:"Converting the file from CSV to Parquet.",a:"V",why:"Data Conversion: format conversion."},
   {t:"Adding a country = Egypt column from a reference table.",a:"E",why:"Data Enrichment: add reference data."},
   {t:"Checking every speed is between 0 and 200 km/h.",a:"A",why:"Data Validation: validate rules, detect anomalies."}]},
 etl:{choices:[{v:"T",label:"ETL"},{v:"L",label:"ELT"}],
  ar:[
   {t:"تقارير مالية للجهات الرقابية بأرقام structured ومظبوطة.",a:"T",why:"Regulatory compliance و structured data."},
   {t:"تخزين كل فيديوهات وصور وتعليقات المستخدمين عشان ML.",a:"L",why:"Diverse formats و ML and AI."},
   {t:"Dashboard BI تقليدي على داتا warehouse.",a:"T",why:"Traditional BI reporting."},
   {t:"Data lake على S3 بيستقبل terabytes كل يوم وبيتحول بـ Spark.",a:"L",why:"Large-scale data و transform in the target platform."}],
  en:[
   {t:"Financial reports for regulators, with exact structured figures.",a:"T",why:"Regulatory compliance and structured data."},
   {t:"Storing every user video, photo and comment for ML.",a:"L",why:"Diverse formats and ML and AI."},
   {t:"A traditional BI dashboard on a data warehouse.",a:"T",why:"Traditional BI reporting."},
   {t:"A data lake on S3 receiving terabytes a day, transformed with Spark.",a:"L",why:"Large-scale data, transformed in the target platform."}]}
},

final:{
ar:[
 {text:"تعريف Data Acquisition في المحاضرة:",opts:["دمج الداتا في صورة موحدة","جمع الداتا الخام من مصادر كتير بطرق أوتوماتيك للتحليل والتخزين والقرار","تنضيف الداتا","عرض الداتا في dashboards"],correct:1,part:"p2",why:"Data acquisition is the process of collecting raw data from multiple sources using automated methods."},
 {text:"الـ CRM زي Salesforce بيدّي:",opts:["Core business operations data","Customer and market data","Sensor data","System logs"],correct:1,part:"p3",why:"CRM: customer profiles، sales، support tickets = customer and market data."},
 {text:"Machine-generated data بتتولد:",opts:["بتدخل بشري","من غير تدخل بشري","من الـ ERP بس","مرة في الشهر"],correct:1,part:"p3",why:"Machines, devices, and sensors continuously generate large volumes of data without human intervention."},
 {text:"Apache Kafka و Apache Flink و Amazon Kinesis أدوات لـ:",opts:["Batch Transfer","Streaming Ingestion","Schema Mapping","Data Warehousing"],correct:1,part:"p6",why:"Streaming Ingestion: Apache Kafka، Apache Flink، Amazon Kinesis."},
 {text:"\"Use Batch for Historical Insights and Streaming for ___\":",opts:["Cheaper storage","Real-Time Actions","Model Training","Reports"],correct:1,part:"p6",why:"Complementary Approaches: Batch for Historical Insights, Streaming for Real-Time Actions."},
 {text:"PUT في REST API معناها:",opts:["Read","Create","Update","Delete"],correct:2,part:"p7",why:"GET Read · POST Create · PUT Update · DELETE Delete."},
 {text:"Parquet في سلايد Database Extraction:",opts:["Tabular simple format","Optimized format for big data systems","Hierarchical format","Image format"],correct:1,part:"p7",why:"Parquet: Optimized format (Big data systems)."},
 {text:"GDPR بيظهر تحت أنهي تحدي؟",opts:["Massive Volume","Connectivity","Security and Privacy","High Variety"],correct:2,part:"p9",why:"Security and Privacy: regulatory compliance (e.g., GDPR)."},
 {text:"خطوات Data Integration Process بالترتيب:",opts:["Mapping → Ingestion → Quality → Transformation","Ingestion → Transformation → Mapping → Quality","Quality → Mapping → Transformation → Ingestion","Transformation → Ingestion → Quality → Mapping"],correct:1,part:"p10",why:"Data Ingestion → Data Transformation → Data Mapping → Data Quality."},
 {text:"Speech-to-text و NLP طرق لدمج:",opts:["Structured data","Semi-structured data","Unstructured data","Relational tables"],correct:2,part:"p11",why:"Unstructured Data Integration: Audio (speech-to-text)، Text (NLP)."},
 {text:"أول خطوة في Schema Mapping:",opts:["Load to Unified Schema","Define Mapping Rules","Analyze Source Schemas","Validate and Clean"],correct:2,part:"p12",why:"Analyze Source Schemas ← Define Mapping Rules ← Transform and Convert ← Validate and Clean ← Load."},
 {text:"توحيد cairo و CAIRO لـ Cairo ده:",opts:["Data Conversion","Data Standardization","Data Enrichment","Deduplication"],correct:1,part:"p13",why:"Data Standardization: unified formats، consistent naming."},
 {text:"في ETL، التحويل بيحصل:",opts:["بعد التحميل في الـ Data Lake","قبل التحميل في الـ target","مش بيحصل","في الـ source database"],correct:1,part:"p15",why:"ETL: Transform Before Loading."},
 {text:"حسب جدول المقارنة، Data Volume المناسب لـ ETL:",opts:["Very large","Medium","Zero","Streaming only"],correct:1,part:"p16",why:"Data Volume: ETL Medium · ELT Very large."},
 {text:"\"There is no one-size-fits-all solution\" هي الـ Key Takeaway بتاعة:",opts:["ETL Architecture","Engineering Trade-Offs","Schema Mapping","IoT Data"],correct:1,part:"p17",why:"Engineering Trade-Offs: the best approach depends on your data, requirements, and constraints."},
 {text:"\"Average Speed 45 km/h\" في From Data to Decisions بيمثل:",opts:["Data","Information","Knowledge","Value"],correct:1,part:"p19",why:"Information = processed and organized data (What does it mean?)."}],
en:[
 {text:"The lecture's definition of data acquisition:",opts:["Combining data into a unified view","Collecting raw data from multiple sources using automated methods for analysis, storage and decision-making","Cleaning data","Showing data in dashboards"],correct:1,part:"p2",why:"Data acquisition is the process of collecting raw data from multiple sources using automated methods."},
 {text:"A CRM such as Salesforce provides:",opts:["Core business operations data","Customer and market data","Sensor data","System logs"],correct:1,part:"p3",why:"CRM: customer profiles, sales, support tickets = customer and market data."},
 {text:"Machine-generated data is produced:",opts:["Through human input","Without human intervention","Only from ERP","Once a month"],correct:1,part:"p3",why:"Machines, devices and sensors continuously generate large volumes of data without human intervention."},
 {text:"Apache Kafka, Apache Flink and Amazon Kinesis are tools for:",opts:["Batch Transfer","Streaming Ingestion","Schema Mapping","Data Warehousing"],correct:1,part:"p6",why:"Streaming Ingestion: Apache Kafka, Apache Flink, Amazon Kinesis."},
 {text:"\"Use Batch for Historical Insights and Streaming for ___\":",opts:["Cheaper storage","Real-Time Actions","Model Training","Reports"],correct:1,part:"p6",why:"Complementary Approaches: Batch for Historical Insights, Streaming for Real-Time Actions."},
 {text:"PUT in a REST API means:",opts:["Read","Create","Update","Delete"],correct:2,part:"p7",why:"GET Read · POST Create · PUT Update · DELETE Delete."},
 {text:"On the Database Extraction slide, Parquet is:",opts:["A tabular simple format","An optimised format for big data systems","A hierarchical format","An image format"],correct:1,part:"p7",why:"Parquet: optimised format (big data systems)."},
 {text:"GDPR appears under which challenge?",opts:["Massive Volume","Connectivity","Security and Privacy","High Variety"],correct:2,part:"p9",why:"Security and Privacy: regulatory compliance (e.g. GDPR)."},
 {text:"The Data Integration Process steps in order:",opts:["Mapping → Ingestion → Quality → Transformation","Ingestion → Transformation → Mapping → Quality","Quality → Mapping → Transformation → Ingestion","Transformation → Ingestion → Quality → Mapping"],correct:1,part:"p10",why:"Data Ingestion → Data Transformation → Data Mapping → Data Quality."},
 {text:"Speech-to-text and NLP are ways of integrating:",opts:["Structured data","Semi-structured data","Unstructured data","Relational tables"],correct:2,part:"p11",why:"Unstructured Data Integration: Audio (speech-to-text), Text (NLP)."},
 {text:"The first step of schema mapping:",opts:["Load to Unified Schema","Define Mapping Rules","Analyze Source Schemas","Validate and Clean"],correct:2,part:"p12",why:"Analyze Source Schemas → Define Mapping Rules → Transform and Convert → Validate and Clean → Load."},
 {text:"Unifying cairo and CAIRO into Cairo is:",opts:["Data Conversion","Data Standardization","Data Enrichment","Deduplication"],correct:1,part:"p13",why:"Data Standardization: unified formats, consistent naming."},
 {text:"In ETL, transformation happens:",opts:["After loading into the data lake","Before loading into the target","Never","In the source database"],correct:1,part:"p15",why:"ETL: Transform Before Loading."},
 {text:"According to the comparison table, the data volume suited to ETL is:",opts:["Very large","Medium","Zero","Streaming only"],correct:1,part:"p16",why:"Data Volume: ETL Medium · ELT Very large."},
 {text:"\"There is no one-size-fits-all solution\" is the key takeaway of:",opts:["ETL Architecture","Engineering Trade-Offs","Schema Mapping","IoT Data"],correct:1,part:"p17",why:"Engineering Trade-Offs: the best approach depends on your data, requirements and constraints."},
 {text:"On From Data to Decisions, \"Average Speed 45 km/h\" represents:",opts:["Data","Information","Knowledge","Value"],correct:1,part:"p19",why:"Information = processed and organised data (What does it mean?)."}]
},

keyPoints:{
ar:[
 "No Data → no insights · No Collection → info lost · No Integration → fragmented view · Garbage In → Garbage Out.",
 "Lifecycle: Sources ← Collection ← Transfer ← Storage ← Processing ← Analytics & Value.",
 "3 أنواع مصادر: Human-generated · Machine-generated (من غير تدخل بشري) · Enterprise (ERP, CRM, databases, logs).",
 "6 طرق جمع: Batch · Streaming · API (GET/POST/PUT/DELETE) · Database Extraction (full/incremental, CDC) · File-Based · Sensor.",
 "Batch للتاريخي والتقارير وتدريب الموديلات · Streaming (Kafka, Flink, Kinesis, Spark Streaming) للـ real-time. الاتنين complementary.",
 "Integration Process: Ingestion ← Transformation ← Mapping ← Quality. Schema mapping: userId→id، fullName→name.",
 "Transformation: Cleaning ← Standardization ← Conversion ← Enrichment ← Validation.",
 "ETL: transform قبل load، warehouse، structured، compliance. ELT: load raw في data lake وبعدين transform، كل الأنواع، ML. ومفيش one-size-fits-all."],
en:[
 "No Data → no insights · No Collection → info lost · No Integration → fragmented view · Garbage In → Garbage Out.",
 "Lifecycle: Sources → Collection → Transfer → Storage → Processing → Analytics & Value.",
 "Three source types: Human-generated · Machine-generated (no human involvement) · Enterprise (ERP, CRM, databases, logs).",
 "Six acquisition methods: Batch · Streaming · API (GET/POST/PUT/DELETE) · Database Extraction (full/incremental, CDC) · File-Based · Sensor.",
 "Batch for history, reports and model training · Streaming (Kafka, Flink, Kinesis, Spark Streaming) for real time. They are complementary.",
 "Integration Process: Ingestion → Transformation → Mapping → Quality. Schema mapping: userId→id, fullName→name.",
 "Transformation: Cleaning → Standardization → Conversion → Enrichment → Validation.",
 "ETL: transform before load, warehouse, structured, compliance. ELT: load raw into a data lake then transform, all types, ML. And there is no one-size-fits-all."]
},

glossary:[
 ["Data Acquisition","جمع الداتا الخام من مصادر كتير بطرق أوتوماتيك","Collecting raw data from many sources with automated methods"],
 ["Data Integration","دمج الداتا من مصادر كتير في صورة موحدة ومتسقة","Combining data from many sources into a unified, consistent view"],
 ["Data Silo","داتا معزولة في قسم أو نظام لوحده","Data isolated in one department or system"],
 ["ERP","نظام موارد المؤسسة: مالية، مشتريات، HR","Enterprise Resource Planning: finance, procurement, HR"],
 ["CRM","نظام إدارة العملاء: بروفايلات، مبيعات، شكاوى","Customer Relationship Management: profiles, sales, tickets"],
 ["Batch Acquisition","جمع الداتا على فترات محددة ومعالجتها بعدين","Collecting data at scheduled intervals for later processing"],
 ["Streaming Acquisition","التقاط ومعالجة الداتا لحظة وصولها","Capturing and processing data as it arrives"],
 ["REST API","واجهة ويب قياسية بـ GET/POST/PUT/DELETE","A standard web interface using GET/POST/PUT/DELETE"],
 ["Incremental extraction","سحب اللي اتغير بس من آخر مرة","Pulling only what changed since last time"],
 ["Change Data Capture (CDC)","التقاط التغييرات في قاعدة البيانات أول بأول","Capturing database changes as they happen"],
 ["Parquet","صيغة ملفات محسّنة لأنظمة الـ Big Data","A file format optimised for big data systems"],
 ["Web Scraping","استخراج داتا structured من صفحات الويب","Extracting structured data from web pages"],
 ["Edge computing","المعالجة عند الجهاز نفسه قبل الإرسال","Processing at the device before sending"],
 ["Schema Mapping","ربط حقول schemas مختلفة بـ schema موحدة","Mapping fields of different schemas onto one unified schema"],
 ["Data Enrichment","إضافة قيمة للداتا: reference data، geocoding، حقول محسوبة","Adding value: reference data, geocoding, computed fields"],
 ["Data Lake","مخزن بيشيل كل أنواع الداتا الخام","A store holding raw data of every type"],
 ["Data Pipeline","طريق أوتوماتيك للداتا من المصدر للقيمة","An automated route for data from source to value"],
 ["ETL","Extract → Transform → Load: تحويل قبل التحميل","Extract → Transform → Load: transform before loading"],
 ["ELT","Extract → Load → Transform: تحميل الخام وبعدين تحويل جوه المنصة","Extract → Load → Transform: load raw, transform in the platform"],
 ["Data Drift","تغيّر توزيع الداتا مع الوقت","A shift in the data's distribution over time"]
],

tables:[
 {title:{ar:"ETL مقابل ELT",en:"ETL vs ELT"},head:{ar:["Aspect","ETL","ELT"],en:["Aspect","ETL","ELT"]},en:[0],
  rows:[["Transformation","Before loading","After loading"],["Target System","Data warehouse","Data lake / cloud"],["Data Type","Structured","All types"],["Data Volume","Medium","Very large"],["Speed","Slower","Faster"],["Cost","Higher","Lower"],["Flexibility","Less","More"],["Use Cases","Reporting, regulatory","Big data analytics, AI/ML"]]},
 {title:{ar:"Batch مقابل Streaming",en:"Batch vs Streaming"},head:{ar:["","Batch","Streaming"],en:["","Batch","Streaming"]},en:[0],
  rows:[["Collection","Periodic","Continuous"],["Latency","Higher","Low"],["Architecture","Simpler","Event-driven"],["Suitable for","Reports, model training","Monitoring, alerts"],["Examples","Sales, logs, transactions","Traffic, sensors, social feeds"]]}
]
};
