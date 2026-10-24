/* Big Data · Section 1 (Lab 01) · Understanding and Profiling a Large Dataset
   Source: "Section 1/INF3101_Lab01_Profiling_Large_Dataset.pptx" (actually a Jupyter notebook) +
   NYC Yellow Taxi parquet files. Numbers marked "on February" were measured by running the notebook's
   code on yellow_tripdata_2024-02.parquet (the January file in the folder is truncated). */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"هدف الـ Lab والداتاسيت",
 idea:"تحمّل داتا حقيقية كبيرة بـ Pandas، تستكشفها (EDA)، وتقيس الوقت والرامات بيكبروا إزاي مع الحجم، عشان تشوف بعينك ليه الـ Big Data محتاجة Hadoop و Spark.",
 body:`<p><strong>Lab 01: Understanding and Profiling a Large Dataset</strong>، الداتاسيت: <span class="en">NYC Yellow Taxi Trips (2024)</span>.</p>
 <ul><li>كل صف = <strong>رحلة تاكسي واحدة</strong> في نيويورك، متسجلة من عداد التاكسي (NYC Taxi &amp; Limousine Commission).</li>
 <li>الشهر الواحد ≈ <strong>3 مليون رحلة</strong>، متنشرة كملفات <span class="en">Parquet</span>.</li>
 <li>الملفات بتتحط في فولدر <code>data</code> جنب الـ notebook: <code>yellow_tripdata_2024-01.parquet</code> لحد <code>2024-06</code>، و<code>taxi_zone_lookup.csv</code>.</li></ul>
 <table><tr><th>#</th><th>Stage</th><th>السؤال</th><th>الوقت</th></tr>
 <tr><td>1</td><td class="en">Data Ingestion &amp; I/O</td><td>التحميل بياخد قد إيه؟</td><td>15 min</td></tr>
 <tr><td>2</td><td class="en">Dimensionality &amp; Data Types</td><td>شكل الداتا ومعناها إيه؟</td><td>10 min</td></tr>
 <tr><td>3</td><td class="en">Summary Statistics &amp; Cardinality</td><td>القيم شكلها عامل إزاي؟</td><td>15 min</td></tr>
 <tr><td>4</td><td class="en">Null Counts &amp; Sparsity</td><td>إيه اللي ناقص؟</td><td>10 min</td></tr>
 <tr><td>5</td><td class="en">Memory Footprint</td><td>محتاجة رامات قد إيه؟</td><td>10 min</td></tr>
 <tr><td>6</td><td class="en">Scale Barriers</td><td>إمتى جهاز واحد مبقاش كفاية؟</td><td>20 min</td></tr></table>
 <p>الأرقام اللي في الصفحة دي (لما يتقال \"على فبراير\") اتقاست فعلاً بتشغيل كود الـ notebook على ملف فبراير اللي في الفولدر. أرقام جهازك هتختلف شوية في الوقت، بس الحجم وعدد الصفوف هيبقوا نفس الحاجة.</p>`,
 example:"زي دكتور قبل العملية: مش بيفتح على طول. بيعمل تحاليل الأول (الحجم، الضغط، السكر). الـ profiling هو \"تحاليل\" الداتاسيت قبل ما تحللها فعلاً.",
 mistake:"افتكار إن الـ lab ده عن Pandas. Pandas هنا أداة القياس بس. الهدف الحقيقي إنك تشوف بالأرقام إمتى جهاز واحد بيفشل، وده اللي بيبرر HDFS و MapReduce و Spark في الـ labs الجاية.",
 linkback:"ده Lab_01_Data من خريطة الـ labs في Lecture 00: Understanding and Profiling a Large Dataset، وهدفه dimensionality و scale barriers و memory footprint.",
 q:{text:"كل صف في الداتاسيت بيمثل إيه؟",opts:["سواق تاكسي","رحلة تاكسي واحدة","يوم كامل من الرحلات","منطقة في نيويورك"],correct:1,why:"Each row = one taxi trip، متسجلة من عداد التاكسي. والمناطق في ملف taxi_zone_lookup منفصل."}},

{id:"p2",title:"الـ Setup",
 idea:"بتثبت pandas و pyarrow و matplotlib و psutil مرة واحدة، تحط الملفات في data/، والكود بيعرّفك الشهور الموجودة وحجم الرامات عندك.",
 body:`<pre><code># Run ONCE, with internet, if the libraries are missing (then restart the kernel)
# %pip install pandas pyarrow matplotlib psutil</code></pre>
 <ul><li><span class="en">pandas</span>: الـ DataFrames. <span class="en">pyarrow</span>: عشان يقرا Parquet. <span class="en">matplotlib</span>: الرسومات. <span class="en">psutil</span>: عشان يقرا رامات الجهاز.</li>
 <li>فيه خلية <code>DOWNLOAD_DATA = False</code>: لو خليتها True وشغلتها (بإنترنت)، بتنزّل الشهور من 1 لـ 6 وملف المناطق، وبعدين ترجعها False.</li></ul>
 <pre><code>MB = 1024 ** 2
GB = 1024 ** 3
DATA_DIR = Path("data")
def month_file(m):
    return DATA_DIR / f"yellow_tripdata_2024-{m:02d}.parquet"
months = [m for m in range(1, 13) if month_file(m).exists()]
print("Months available:", months)
print(f"RAM: {psutil.virtual_memory().total / GB:.1f} GB total, ...")</code></pre>
 <div class="box mistake"><span class="lbl">ملاحظة على الملفات اللي عندك (مش من الـ lab)</span>ملف <code>yellow_tripdata_2024-01.parquet</code> اللي في الفولدر حجمه 12 KB بس (الطبيعي حوالي 50 MB)، يعني التحميل اتقطع والملف بايظ. ولما تقراه هيطلع <code>ArrowInvalid: Parquet magic bytes not found</code>. الـ notebook بيستخدم يناير في Stages 1 لـ 5، فإما تنزّله تاني بـ <code>DOWNLOAD_DATA = True</code>، أو غيّر <code>month_file(1)</code> لـ <code>month_file(2)</code>. وكمان شهر أبريل (04) مش موجود.</div>`,
 example:"psutil زي إنك تبص على عداد البنزين قبل السفر: قبل ما تحمّل 6 شهور، لازم تعرف الرامات عندك تكفي ولا لأ.",
 mistake:"افتكار إن MB = 1,000,000 هنا. الكود بيعرّف MB = 1024² و GB = 1024³ (الوحدات الثنائية من Lecture −1). فالأرقام اللي بتطلع بالـ MB والـ GB ثنائية.",
 linkback:"الوحدات الثنائية (1024) هي نفس جدول الوحدات في Lecture −1.",
 q:{text:"المكتبة اللي الـ lab بيستخدمها عشان يقرا رامات الجهاز:",opts:["pyarrow","psutil","matplotlib","pandas"],correct:1,why:"import psutil # to read the computer's RAM. أما pyarrow فعشان Parquet."}},

{id:"p3",title:"Stage 1: الـ Ingestion و I/O",
 idea:"لازم الداتا تنتقل من الديسك للرامات قبل أي تحليل. والديسك أبطأ من الرامات بمئات لآلاف المرات، فالتحميل غالباً أبطأ خطوة.",
 body:`<p><strong>Purpose</strong>: الداتا لازم تتنقل من <strong>disk</strong> لـ <strong>RAM</strong> قبل ما نحللها. ده بيكلّف قد إيه؟</p>
 <figure class="fig"><img src="asset:s01-latency.png" alt="Access latency on a log scale: L1 cache 0.5-1 ns, RAM 80-120 ns, NVMe SSD 20-100 µs, network round trip 300-700 µs, HDD seek 5-10 ms"><figcaption>رسمة الـ lab: زمن الوصول (log scale). الرامات والتخزين بيختلفوا من 100× لـ 100,000×.</figcaption></figure>
 <table><tr><th>المكان</th><th>زمن الوصول</th></tr>
 <tr><td class="en">CPU L1 cache</td><td>0.5 – 1 ns</td></tr>
 <tr><td class="en">Main memory (RAM)</td><td>80 – 120 ns</td></tr>
 <tr><td class="en">NVMe SSD random read</td><td>20 – 100 μs</td></tr>
 <tr><td class="en">Network round trip (same data center)</td><td>300 – 700 μs</td></tr>
 <tr><td class="en">HDD random seek</td><td>5 – 10 ms</td></tr></table>
 <pre><code>file = month_file(1)
print(f"File size on disk: {file.stat().st_size / MB:.1f} MB")
start = time.perf_counter()
df = pd.read_parquet(file)
load_time = time.perf_counter() - start
print(f"Loaded {len(df):,} rows in {load_time:.2f} seconds")</code></pre>
 <p><strong>على فبراير</strong>: الملف 56.4 MB على الديسك، اتحمّل <strong>3,514,289</strong> صف في حوالي 1.4 ثانية.</p>`,
 example:"زي إنك تجيب ورقة من على مكتبك (رامات) مقابل إنك تنزل الأرشيف في البدروم (ديسك). لو الأرشيف أبطأ 100,000 مرة، يبقى أغلب وقتك رايح في المشي مش في القراية.",
 mistake:"افتكار إن الـ SSD زي الرامات. حتى أسرع NVMe SSD (20 – 100 μs) أبطأ من الرامات (80 – 120 ns) بحوالي 1000 مرة، والـ HDD أبطأ بحوالي 100,000 مرة.",
 linkback:"نفس أرقام Lecture 00 (5–10 ms للـ HDD و 20–100 μs للـ SSD)، والرسمة نفسها مكتوب عليها إن الأرقام دي من Lecture 00.",
 q:{text:"حسب رسمة الـ lab، أنهي واحد أبطأ حاجة؟",opts:["Main memory (RAM)","NVMe SSD random read","Network round trip","HDD random seek"],correct:3,why:"HDD random seek: 5 – 10 ms، أبطأ من الشبكة (300 – 700 μs) ومن الـ SSD والرامات."}},

{id:"p4",title:"Parquet: اقرا الأعمدة اللي محتاجها بس",
 idea:"Parquet صيغة columnar: تقدر تقرا أعمدة معينة بس بدل الملف كله. CSV لازم يتقرا كله. أول تحسين في الـ Big Data: اقرا أقل.",
 body:`<pre><code>two_cols = pd.read_parquet(file, columns=["fare_amount", "tip_amount"])
print(f"2 columns: ... s   vs   all 19 columns: ... s")</code></pre>
 <p><strong>على فبراير</strong>: عمودين بس في حوالي <strong>0.06 ثانية</strong> مقابل كل الـ 19 عمود في حوالي <strong>1.4 ثانية</strong>، يعني أسرع بأكتر من 20 مرة.</p>
 <table><tr><th></th><th class="en">Parquet</th><th class="en">CSV</th></tr>
 <tr><td>التخزين</td><td>columnar (كل عمود متخزن مع بعضه)</td><td>row-based (صف ورا صف كنص)</td></tr>
 <tr><td>قراية أعمدة معينة</td><td>أيوه، بيقرا الأعمدة المطلوبة بس</td><td>لأ، لازم يتقرا كله</td></tr>
 <tr><td>الحجم</td><td>مضغوط</td><td>نص عادي</td></tr></table>
 <div class="box idea"><span class="lbl">Takeaway</span>Loading time grows with the amount of data read. Reading less (fewer columns, better formats) is the first optimization in Big Data.</div>`,
 example:"زي إنك عايز درجات الطلبة في مادة واحدة. لو الكشف متخزن لكل طالب في ورقة (row-based)، لازم تقلّب كل الورق. لو متخزن لكل مادة في عمود (columnar)، بتسحب عمود المادة دي بس.",
 mistake:"افتكار إن السرعة جت من إن عمودين \"أصغر\" وخلاص. الفكرة إن Parquet <strong>قادر</strong> يتخطى باقي الأعمدة على الديسك. لو نفس الداتا CSV، حتى لو عايز عمودين، Pandas لازم يقرا الملف كله.",
 linkback:"Parquet ظهر في Lecture 03 كـ \"Optimized format for big data systems\" في الـ Database Extraction.",
 q:{text:"ليه قراية عمودين من Parquet أسرع بكتير من قراية كل الأعمدة؟",opts:["عشان Parquet بيستخدم GPU","عشان Parquet columnar وبيقرا الأعمدة المطلوبة بس","عشان العمودين دول مضغوطين أكتر","عشان Pandas بيعمل cache"],correct:1,why:"Parquet is a columnar format: it can read only the columns we need. CSV لازم يتقرا كله."}},

{id:"p5",title:"Stage 2: الأبعاد وأنواع الداتا",
 idea:"قبل التحليل لازم تعرف الحجم (rows × columns) ونوع كل عمود. ونوع الداتا مش هو معناها: أرقام كتير هي أكواد مش كميات.",
 body:`<pre><code>print("Shape:", df.shape)
df.head()
df.dtypes</code></pre>
 <p><strong>على فبراير</strong>: <code>(3514289, 19)</code>. الأنواع: <code>int32</code> (VendorID، PULocationID، DOLocationID)، <code>datetime64</code> (pickup و dropoff)، <code>float64</code> (المسافة والفلوس و passenger_count و RatecodeID)، <code>int64</code> (payment_type)، و<code>str</code> (store_and_fwd_flag).</p>
 <p><strong>Data type ≠ meaning</strong>. أعمدة متخزنة كأرقام بس هي في الحقيقة <strong>أكواد</strong>:</p>
 <table><tr><th>Column</th><th>Stored as</th><th>Real meaning</th></tr>
 <tr><td class="en">payment_type</td><td>int</td><td>1 = credit card, 2 = cash, 3 = no charge, 4 = dispute</td></tr>
 <tr><td class="en">PULocationID / DOLocationID</td><td>int</td><td>pickup / drop-off zone (1–265)</td></tr>
 <tr><td class="en">RatecodeID</td><td>float</td><td>1 = standard, 2 = JFK airport, …</td></tr></table>
 <p>حساب <em>متوسط</em> <code>payment_type</code> مالوش أي معنى.</p>
 <h3>رقم ولا كود؟</h3>
 <div class="drill" data-drill="code"></div>`,
 example:"رقم الكود في الجامعة: الطالب 2023045 مش \"أكبر\" من الطالب 2023044. متوسط أكواد الطلبة رقم ملهوش معنى، بالظبط زي متوسط payment_type.",
 mistake:"الاعتماد على df.dtypes لوحده عشان تعرف تعمل إيه. RatecodeID متخزن float بس هو كود (1 أو 2...)، و PULocationID متخزن int بس هو رقم منطقة. لازم ترجع لوصف الداتا (data dictionary).",
 linkback:"الـ Dimensionality (عدد الـ features/الأعمدة) هي نفس المصطلح في Machine Learning Lecture 1.",
 q:{text:"عمود payment_type متخزن int. إيه العملية اللي مالهاش معنى عليه؟",opts:["عدّ كل قيمة (value counts)","الـ groupby بيه","حساب المتوسط (mean)","فلترة القيم = 2"],correct:2,why:"payment_type كود (1 = card، 2 = cash...)، فالمتوسط مالوش معنى. الـ groupby والعدّ والفلترة منطقيين."}},

{id:"p6",title:"حتى الداتا الرسمية فيها تواريخ غلط",
 idea:"ملف شهر واحد المفروض كل رحلاته في الشهر ده. بس الداتا الرسمية فيها تواريخ برّه الشهر، وده Veracity.",
 body:`<pre><code># The file is for January 2024: are all trips really in January?
print("First pickup:", df["tpep_pickup_datetime"].min())
print("Last pickup :", df["tpep_pickup_datetime"].max())</code></pre>
 <p><strong>على فبراير</strong> (الملف المفروض كله فبراير 2024):</p>
 <table><tr><th></th><th>القيمة</th></tr>
 <tr><td>First pickup</td><td><strong>2002-12-31</strong> 22:10:04</td></tr>
 <tr><td>Last pickup</td><td><strong>2024-05-01</strong> 00:02:36</td></tr></table>
 <p>يعني فيه رحلات \"قبلها بـ 21 سنة\" ورحلات \"بعدها بشهرين\" جوه ملف فبراير.</p>
 <div class="box idea"><span class="lbl">Takeaway</span>Millions of rows for just <strong>one month</strong>; and even official data contains wrong dates (<strong>Veracity</strong>).</div>`,
 example:"زي كشف حضور مكتوب عليه \"أكتوبر\" وفيه إمضا متسجل بتاريخ 2002. مش معناه إن الطالب جه من 20 سنة، معناه إن ساعة الجهاز اللي سجّل كانت غلط.",
 mistake:"الثقة في اسم الملف أو في إن الداتا \"رسمية\". الـ lab بيوري إن داتا حكومية منشورة فيها أخطاء، فلازم تتحقق بنفسك (min / max) قبل ما تبني أي تحليل.",
 linkback:"ده بالظبط Veracity من Lecture 2: Incorrect or Noisy Data، وهيتعالج في Lab 02 (Data Cleaning).",
 q:{text:"ملف فبراير فيه رحلة pickup سنة 2002. دي مشكلة في أنهي V؟",opts:["Volume","Velocity","Variety","Veracity"],correct:3,why:"تاريخ مستحيل = جودة ودقة الداتا = Veracity."}},

{id:"p7",title:"Stage 3: الإحصاءات والقيم المشبوهة",
 idea:"describe() بيوريك شكل القيم، ومنه بتلاقي حاجات مستحيلة: أجرة بالسالب، رحلات مسافتها صفر، ركاب صفر.",
 body:`<pre><code>df[["trip_distance", "fare_amount", "tip_amount", "total_amount", "passenger_count"]].describe()
print("Negative fares      :", (df["fare_amount"] &lt; 0).sum())
print("Zero-distance trips :", (df["trip_distance"] == 0).sum())
print("Zero passengers     :", (df["passenger_count"] == 0).sum())</code></pre>
 <p><strong>على فبراير</strong>:</p>
 <table><tr><th></th><th class="en">trip_distance</th><th class="en">fare_amount</th><th class="en">tip_amount</th><th class="en">passenger_count</th></tr>
 <tr><td>count</td><td>3,514,289</td><td>3,514,289</td><td>3,514,289</td><td><strong>3,105,713</strong></td></tr>
 <tr><td>mean</td><td>5.28</td><td>18.97</td><td>3.23</td><td>1.33</td></tr>
 <tr><td>median (50%)</td><td>1.80</td><td>13.50</td><td>2.56</td><td>1.00</td></tr>
 <tr><td>min</td><td>0.00</td><td><strong>−997.00</strong></td><td>−95.00</td><td>0</td></tr>
 <tr><td>max</td><td><strong>270,766.80</strong></td><td>1,034.80</td><td>526.21</td><td>9</td></tr></table>
 <table><tr><th>القيمة المشبوهة</th><th>العدد على فبراير</th></tr>
 <tr><td>Negative fares</td><td>57,568</td></tr>
 <tr><td>Zero-distance trips</td><td>45,813</td></tr>
 <tr><td>Zero passengers</td><td>39,591</td></tr></table>
 <p>لاحظ: رحلة مسافتها 270,766 ميل (أكتر من المسافة للقمر نصها)! ومتوسط المسافة 5.28 بس الـ median 1.80، لأن القيم الشاذة دي بتشد المتوسط لفوق.</p>`,
 example:"لو درجات الفصل كلها بين 10 و 20 وفيه طالب مكتوب له 2000 بالغلط، المتوسط هيطلع 100 تقريباً. الـ median (الدرجة اللي في النص) مش هيتأثر. عشان كده بنبص على الاتنين.",
 mistake:"الاعتماد على الـ mean لوحده. على فبراير متوسط المسافة 5.28 ميل بس نص الرحلات أقل من 1.80 ميل. القيم الشاذة (270,766 ميل) بتبوظ المتوسط، والـ median والـ min/max بيكشفوها.",
 linkback:"Negative fares و zero passengers هم Impossible values من Veracity في Lecture 2، زي مثال Age: 250.",
 q:{text:"على فبراير، count بتاع passenger_count (3,105,713) أقل من باقي الأعمدة (3,514,289). ده معناه إيه؟",opts:["فيه رحلات ركابها صفر","فيه قيم ناقصة (null) في passenger_count","الملف بايظ","describe() بيحسب الـ median بس"],correct:1,why:"describe() بيعدّ القيم غير الفاضية بس. الفرق (حوالي 408 ألف) قيم null، وده Stage 4. أما الركاب صفر فبيتعدّوا عادي في count."}},

{id:"p8",title:"الـ Cardinality",
 idea:"Cardinality = عدد القيم المختلفة في العمود. Low cardinality يعني categories (كويسة للتجميع). High cardinality يعني بيتصرف زي ID (التجميع بيه غالي).",
 body:`<pre><code># Cardinality: distinct values per column
df.nunique().sort_values()</code></pre>
 <p><strong>على فبراير</strong>:</p>
 <table><tr><th>العمود</th><th>عدد القيم المختلفة</th><th>النوع</th></tr>
 <tr><td class="en">store_and_fwd_flag</td><td>2</td><td>Low</td></tr>
 <tr><td class="en">VendorID</td><td>3</td><td>Low</td></tr>
 <tr><td class="en">payment_type</td><td>6</td><td>Low</td></tr>
 <tr><td class="en">RatecodeID</td><td>7</td><td>Low</td></tr>
 <tr><td class="en">passenger_count</td><td>10</td><td>Low</td></tr>
 <tr><td class="en">PULocationID / DOLocationID</td><td>259 / 261</td><td>متوسطة (مناطق)</td></tr>
 <tr><td class="en">fare_amount</td><td>10,353</td><td>عالية</td></tr>
 <tr><td class="en">total_amount</td><td>20,705</td><td>عالية</td></tr>
 <tr><td class="en">tpep_pickup_datetime</td><td><strong>1,675,142</strong></td><td>High (زي ID)</td></tr></table>
 <ul><li><strong>Low cardinality</strong> (زي <code>payment_type</code>، قيم قليلة) ← categories، كويسة للتجميع.</li>
 <li><strong>High cardinality</strong> (زي الـ timestamps، مئات الآلاف من القيم) ← بيتصرف زي ID، والتجميع بيه غالي.</li></ul>
 <h3>Low ولا High؟</h3>
 <div class="drill" data-drill="card"></div>`,
 example:"في كلية: عمود \"الفرقة\" فيه 4 قيم بس (Low)، فتقدر تعمل تقرير لكل فرقة. عمود \"الرقم القومي\" كل طالب له قيمة مختلفة (High)، فلو جمّعت بيه هيطلعلك جروب لكل طالب لوحده.",
 mistake:"افتكار إن high cardinality يعني الداتا كتير. Cardinality مش عدد الصفوف، دي عدد القيم <strong>المختلفة</strong>. عمود فيه 3.5 مليون صف ممكن يكون فيه 2 قيم بس (store_and_fwd_flag).",
 linkback:"عدد القيم المختلفة ده بيأثر على Stage 6 كمان: الـ groupby على عمود low cardinality أخف بكتير.",
 q:{text:"على فبراير، أنهي عمود الأنسب للـ groupby عشان تعمل تقرير لكل فئة؟",opts:["tpep_pickup_datetime (1,675,142 قيمة)","total_amount (20,705 قيمة)","payment_type (6 قيم)","fare_amount (10,353 قيمة)"],correct:2,why:"Low cardinality → categories، good for grouping. الـ timestamps high cardinality وبتتصرف زي ID."}},

{id:"p9",title:"Stage 4: القيم الناقصة، والصفر اللي معناه \"ناقص\"",
 idea:"شوف إيه الناقص وهل ليه معنى. أعمدة بنفس نسبة الـ null بالظبط غالباً نفس الصفوف. والصفر ممكن يكون معناه \"مش متسجل\" مش \"صفر\".",
 body:`<pre><code>null_pct = (df.isnull().mean() * 100).round(2)
null_pct[null_pct &gt; 0]</code></pre>
 <p><strong>على فبراير</strong>: خمس أعمدة ناقصة بنفس النسبة بالظبط <strong>11.63%</strong>: <code>passenger_count</code>، <code>RatecodeID</code>، <code>store_and_fwd_flag</code>، <code>congestion_surcharge</code>، <code>Airport_fee</code>.</p>
 <p><strong>Observe</strong>: كذا عمود بنفس الـ null % بالظبط ← غالباً نفس الصفوف فاضية في كلهم (الرحلات دي اتسجلت بطريقة مختلفة).</p>
 <h3>الصفر ممكن يعني \"ناقص\"</h3>
 <p>الـ TLC بيسجّل البقشيش <strong>بس لما الدفع بالكارت</strong>:</p>
 <pre><code># % of trips with tip = 0, by payment type (1 = credit card, 2 = cash)
(df["tip_amount"] == 0).groupby(df["payment_type"]).mean().mul(100).round(1)</code></pre>
 <table><tr><th>payment_type</th><th>% رحلات بقشيشها صفر (فبراير)</th></tr>
 <tr><td>1 = credit card</td><td>5.5%</td></tr>
 <tr><td>2 = cash</td><td><strong>100%</strong></td></tr></table>
 <p>مش معناه إن مفيش راكب كاش بيدي بقشيش؛ معناه إن البقشيش الكاش مش بيتسجل أصلاً.</p>
 <div class="box idea"><span class="lbl">Takeaway</span>Always check what a missing value (or a zero) <strong>means</strong> before analyzing it.</div>`,
 example:"لو استبيان بيسأل \"بتصرف كام على المواصلات؟\" والطلبة اللي ساكنين في المدينة الجامعية مش بيتسألوا السؤال ده أصلاً وبيتسجلهم صفر، متوسط المصاريف هيطلع أقل من الحقيقة. الصفر هنا معناه \"مش متسأل\".",
 mistake:"حساب متوسط البقشيش على كل الرحلات. الرحلات الكاش كلها صفر عشان مش متسجلة، فالمتوسط هيطلع أقل من الحقيقي. الصح تحسبه على رحلات الكارت بس.",
 linkback:"Missing Data هي أول مشكلة في Common Data Quality Issues تحت Veracity في Lecture 2.",
 q:{text:"على فبراير، 100% من رحلات الكاش بقشيشها صفر. التفسير الصح:",opts:["ركاب الكاش مش بيدوا بقشيش خالص","الـ TLC بيسجل البقشيش لرحلات الكارت بس، فالصفر هنا معناه مش متسجل","الملف بايظ","البقشيش الكاش بيتسجل في عمود تاني"],correct:1,why:"The TLC records tips only for credit-card payments. الصفر هنا معناه missing مش صفر حقيقي."}},

{id:"p10",title:"Stage 5: الرامات",
 idea:"Parquet على الديسك مضغوط، في الرامات مش مضغوط. فالداتا بتبقى أكبر بكتير في الرامات، والرامات محدودة.",
 body:`<pre><code>disk_mb = file.stat().st_size / MB
ram_mb = df.memory_usage(deep=True).sum() / MB
print(f"On disk : {disk_mb:,.0f} MB")
print(f"In RAM  : {ram_mb:,.0f} MB   -&gt;  {ram_mb / disk_mb:.1f}x bigger in memory")</code></pre>
 <p><strong>على فبراير</strong>: <strong>56 MB</strong> على الديسك ← <strong>472 MB</strong> في الرامات = <strong>8.4×</strong> أكبر.</p>
 <table><tr><th>العمود (فبراير)</th><th>الرامات</th><th>ليه</th></tr>
 <tr><td>VendorID، PULocationID، DOLocationID</td><td>13.4 MB لكل واحد</td><td>int32 = 4 bytes × 3.5M</td></tr>
 <tr><td>أعمدة float64 و int64 و datetime64</td><td>26.8 MB لكل واحد</td><td>8 bytes × 3.5M</td></tr>
 <tr><td>store_and_fwd_flag</td><td>29.9 MB</td><td>string: نص لكل صف، الأغلى رغم إن فيه قيمتين بس</td></tr></table>
 <pre><code>print(f"One month uses {ram_mb / 1024:.2f} GB  -&gt;  this computer ({ram_gb:.0f} GB RAM) "
      f"could hold at most ~{ram_gb * 1024 / ram_mb:.0f} months of data only")
print("…and operations (sort, merge, copy) need extra memory on top of that.")</code></pre>
 <div class="box idea"><span class="lbl">Takeaway</span>Data is several times bigger in RAM than on disk, and RAM is <strong>limited</strong>.</div>`,
 example:"زي شنطة سفر مضغوطة بالـ vacuum: في الشنطة (الديسك) واخدة مساحة صغيرة، أول ما تفتحها في الأوضة (الرامات) الهدوم بتتنفش وتاخد 8 أضعاف المكان.",
 mistake:"تقدير الرامات المطلوبة من حجم الملف على الديسك. ملف 56 MB احتاج 472 MB. وكمان العمليات زي sort و merge و copy بتحتاج رامات زيادة فوق كده، فاللي تقدر تحمّله فعلياً أقل من القسمة البسيطة.",
 linkback:"ده الـ working set > RAM من Lecture 00: لما الداتا متدخلش الرامات، الأداء بيقع.",
 q:{text:"على فبراير، ملف Parquet حجمه 56 MB على الديسك. في الرامات بقى حوالي:",opts:["56 MB","100 MB","472 MB","5.6 GB"],correct:2,why:"472 MB = 8.4× أكبر، لأن Parquet مضغوط على الديسك ومش مضغوط في الرامات."}},

{id:"p11",title:"Stage 6: الـ Big-O",
 idea:"Big-O بيوصف الشغل بيكبر إزاي مع حجم الداتا n. أغلب العمليات O(n) (لفة واحدة على الصفوف)، والـ sort O(n log n)، والرامات O(n).",
 body:`<p><strong>Time complexity (Big-O)</strong> describes how work grows with the input size <em>n</em>:</p>
 <figure class="fig"><img src="asset:s01-bigo.png" alt="Curves for O(1), O(log n), O(n), O(n log n) and O(n squared)"><figcaption>رسمة الـ lab: الشغل بيكبر إزاي مع الداتا.</figcaption></figure>
 <table><tr><th>Complexity</th><th>مثال من الرسمة</th></tr>
 <tr><td class="en">O(1)</td><td>look up a column's dtype</td></tr>
 <tr><td class="en">O(log n)</td><td>binary search on sorted data</td></tr>
 <tr><td class="en">O(n)</td><td>scan: sum, filter, isnull, nunique (hash)</td></tr>
 <tr><td class="en">O(n log n)</td><td>sort_values, rank</td></tr>
 <tr><td class="en">O(n²)</td><td>naive pairwise comparison</td></tr></table>
 <table><tr><th>Operation</th><th>Complexity</th></tr>
 <tr><td>read file, filter, sum, <code>isnull</code>, <code>groupby</code></td><td><strong>O(n)</strong>: one pass over the rows</td></tr>
 <tr><td><code>sort_values</code></td><td><strong>O(n log n)</strong></td></tr>
 <tr><td>memory of a DataFrame</td><td><strong>O(n)</strong>: every row is stored in RAM</td></tr></table>
 <h3>صنّف كل عملية</h3>
 <div class="drill" data-drill="bigo"></div>`,
 example:"O(n): إنك تعدّ الطلبة في طابور، لو الطابور اتضاعف الوقت اتضاعف. O(n log n): إنك ترتب الطلبة بالطول، لو اتضاعفوا الوقت بيزيد أكتر من الضعف شوية. O(n²): إن كل طالب يسلّم على كل طالب تاني، لو اتضاعفوا الوقت 4 أضعاف.",
 mistake:"افتكار إن O(n) معناها \"سريع\". O(n) معناها إن الوقت بيكبر بنفس نسبة الداتا. ده كويس، بس لو الداتا بقت 1000 ضعف، الوقت برضه هيبقى 1000 ضعف، والرامات كمان (O(n)) هتخلص.",
 linkback:"الرامات O(n) هي سبب Stage 5: كل صف لازم يتخزن، فلو الصفوف اتضاعفت الرامات اتضاعفت.",
 q:{text:"sort_values في الـ lab تعقيده:",opts:["O(1)","O(n)","O(n log n)","O(n²)"],correct:2,why:"sort_values: O(n log n). أما read و filter و sum و groupby فـ O(n)."}},

{id:"p12",title:"التجربة: حمّل 1، 2، 3... شهور وقيس",
 idea:"لما بتزود الشهور، الوقت والرامات بيزيدوا تقريباً في خط مستقيم: ضعف الداتا ≈ ضعف الوقت والرامات. والرامات بتخلص في الآخر.",
 body:`<pre><code>for k in range(1, len(months) + 1):
    # safety check: stop before the computer runs out of memory
    if psutil.virtual_memory().available &lt; ram_mb * MB * k * 3:
        print(f"Stopped at {k} months: not enough RAM!")
        break
    big = pd.concat([pd.read_parquet(month_file(m)) for m in months[:k]], ignore_index=True)
    big.groupby("PULocationID")["fare_amount"].mean()     # O(n)
    big["total_amount"].sort_values()                      # O(n log n)
    ...
    del big</code></pre>
 <p>لاحظ الـ <strong>safety check</strong>: قبل كل خطوة بيتأكد إن الرامات المتاحة أكبر من 3 أضعاف اللي هيحتاجه، عشان الجهاز ميهنجش.</p>
 <p><strong>نتيجة فعلية</strong> (الشهور 2 و 3 و 5 و 6، على جهاز 15 GB رامات):</p>
 <table><tr><th>Months</th><th>Rows</th><th>Memory</th><th>groupby</th><th>sort</th></tr>
 <tr><td>1</td><td>3.51 M</td><td>0.46 GB</td><td>0.29 s</td><td>0.70 s</td></tr>
 <tr><td>2</td><td>6.48 M</td><td>0.85 GB</td><td>0.54 s</td><td>1.64 s</td></tr>
 <tr><td>3</td><td>9.49 M</td><td>1.25 GB</td><td>0.87 s</td><td>2.59 s</td></tr>
 <tr><td>4</td><td>13.07 M</td><td>1.72 GB</td><td>0.94 s</td><td>4.06 s</td></tr></table>
 <p><strong>Observe</strong>: الخطوط قريبة من <strong>مستقيمة</strong> ← ضعف الداتا ≈ ضعف الوقت والرامات (<strong>O(n)</strong>). والـ sort بيزيد أسرع شوية (O(n log n)).</p>
 <pre><code>gb_per_million = res["memory_GB"].iloc[-1] / res["rows_M"].iloc[-1]
print(f"Memory cost: {gb_per_million:.2f} GB per million rows")
print(f"1 billion trips would need ~{gb_per_million * 1000:,.0f} GB of RAM")</code></pre>
 <p><strong>فعلياً</strong>: <strong>0.13 GB لكل مليون صف</strong>. يعني جهاز 16 GB بيتملي عند حوالي <strong>120 مليون صف</strong> (حوالي 3 سنين رحلات)، و<strong>مليار رحلة</strong> محتاجة حوالي <strong>131 GB رامات</strong>.</p>`,
 example:"لو كل مليون صف = 0.13 GB، وداتا التاكسي من 2009 لحد دلوقتي فيها مليارات الرحلات، يبقى محتاج مئات الـ GB رامات على جهاز واحد. ده مش لابتوب، ده مش حتى سيرفر عادي.",
 mistake:"الاستنتاج إن \"الوقت مش مشكلة لأنه خطي\". المشكلة الحقيقية في الرامات: الوقت ممكن تستناه، لكن لو الداتا مدخلتش الرامات، Pandas مش هيشتغل خالص. عشان كده الـ safety check بيوقف قبل ما الجهاز يهنج.",
 linkback:"نفس منطق حسبة الكاميرات في Lecture 2 و Lecture 04: أرقام بسيطة بتكبر لحد ما سيرفر واحد مش كفاية.",
 q:{text:"لو الرامات = 0.13 GB لكل مليون صف، مليار صف محتاج حوالي:",opts:["1.3 GB","13 GB","130 GB","1,300 GB"],correct:2,why:"مليار = 1000 مليون × 0.13 GB = 130 GB تقريباً (الـ lab بيطبع ~131 GB)."}},

{id:"p13",title:"الحل: Scale-Up ولا Scale-Out",
 idea:"Scale-up: جهاز أكبر، غالي وليه سقف ونقطة فشل واحدة. Scale-out (Shared-Nothing): أجهزة عادية كتير، كل واحد يعالج جزء. وكل مشكلة شفناها النهارده ليها أداة و lab.",
 body:`<figure class="fig"><img src="asset:s01-scale.png" alt="Scale-Up: one server with 128+ cores and shared RAM and disk. Scale-Out: three nodes each with CPU, RAM and disk, each holding one data part, joined by a network"><figcaption>رسمة الـ lab: Scale-Up مقابل Scale-Out.</figcaption></figure>
 <ul><li><strong>Scale-up</strong>: تشتري جهاز أكبر (CPU 128+ cores، RAM: TBs shared، Disk shared) ← غالي جداً، ليه حد (hard ceiling)، و single point of failure. والتكلفة بتزيد super-linearly.</li>
 <li><strong>Scale-out (Shared-Nothing)</strong>: أجهزة عادية كتير، كل واحد له CPU و RAM و Disk خاص بيه، وكل واحد بيعالج <strong>جزء</strong> من الداتا. تزود أجهزة رخيصة مع نمو الداتا، والوقت ≈ <strong>n / p</strong> لكل node (+ تكلفة التواصل).</li></ul>
 <table><tr><th>Problem we saw today</th><th>Solution</th><th>Lab</th></tr>
 <tr><td>data does not fit on one machine</td><td><strong>HDFS</strong>: distributed storage</td><td>Lab 04</td></tr>
 <tr><td>processing must be split across machines</td><td><strong>MapReduce</strong></td><td>Lab 05</td></tr>
 <tr><td>Pandas works on one machine only</td><td><strong>Spark</strong>: distributed DataFrames</td><td>Lab 07</td></tr></table>`,
 example:"n / p: لو عندك 130 مليون صف (n) و 10 أجهزة (p)، كل جهاز بيشيل 13 مليون صف بس (حوالي 1.7 GB رامات)، وده لابتوب عادي يقدر عليه.",
 mistake:"افتكار إن Scale-out مجاني. الرسمة كاتبة \"+ communication cost\": الأجهزة لازم تتكلم مع بعض على الشبكة، والشبكة (300 – 700 μs) أبطأ بكتير من الرامات. عشان كده مبدأ Hadoop: Move Compute Close to Data.",
 linkback:"Scale-Up/Scale-Out و Shared-Nothing هم نفس Lecture 00 و Lecture 04، و n/p هو ليه Hadoop بيعمل Parallel Processing.",
 q:{text:"حسب جدول الـ lab، مشكلة \"Pandas works on one machine only\" حلها:",opts:["HDFS","MapReduce","Spark (distributed DataFrames)","Scale-up"],correct:2,why:"Pandas works on one machine only → Spark: distributed DataFrames (Lab 07)."}},

{id:"p14",title:"الملخص والتسليم",
 idea:"6 دروس: التحميل بياخد وقت، الأنواع مش معاني، الداتا فيها غلط، الناقص ليه سبب، الرامات أكبر من الديسك، والوقت والرامات بيكبروا خطياً لحد ما جهاز واحد مبقاش كفاية.",
 body:`<h3>Summary</h3>
 <ol><li><strong>Ingestion</strong>: loading takes time; Parquet lets us read only the columns we need.</li>
 <li><strong>Dimensionality</strong>: millions of rows per month; data types ≠ meaning.</li>
 <li><strong>Statistics &amp; Cardinality</strong>: real data has wrong values; cardinality tells categories from IDs.</li>
 <li><strong>Sparsity</strong>: missing values (and zeros) have reasons.</li>
 <li><strong>Memory</strong>: data is several times bigger in RAM than on disk.</li>
 <li><strong>Scale</strong>: time and memory grow <strong>linearly</strong> with the data, but RAM is limited → we need <strong>distributed systems</strong>.</li></ol>
 <h3>Deliverable (this week)</h3>
 <p><strong>Profiling report</strong> قصير لشهر واحد، تبدأ من الجدول ده وتجاوب:</p>
 <ol><li>What is the size on disk vs. in RAM? Which columns use the most memory?</li>
 <li>Which columns have <strong>low</strong> and <strong>high</strong> cardinality?</li>
 <li>Which columns have <strong>nulls</strong>? Why is the tip zero for cash trips?</li>
 <li>From your Stage 6 results: how many months can your computer handle? Why do we need Spark?</li></ol>
 <pre><code>report = pd.DataFrame({
    "dtype":           df.dtypes.astype(str),
    "distinct values": df.nunique(),
    "null %":          (df.isnull().mean() * 100).round(2),
    "memory (MB)":     (df.memory_usage(deep=True, index=False) / MB).round(1),
})
report.to_csv("lab01_profile_report.csv")</code></pre>`,
 example:"إجابة سؤال 3 على فبراير: خمس أعمدة null بنسبة 11.63% (passenger_count، RatecodeID، store_and_fwd_flag، congestion_surcharge، Airport_fee)، وغالباً نفس الصفوف. والبقشيش الكاش صفر لأن الـ TLC بيسجل بقشيش الكارت بس.",
 mistake:"تسليم أرقام من غير تفسير. التقرير مش جدول بس: السؤال الرابع بيطلب تقول \"جهازي يستحمل كام شهر، وليه محتاجين Spark\"، يعني تربط الأرقام بالاستنتاج.",
 linkback:"الـ deliverable ده هو Graded Student Deliverable بتاع Lab_01 في Lecture 00: Dataset summary profiling report with cardinality, sparsity, and memory usage analysis.",
 q:{text:"أنهي واحدة من دول مش من أعمدة جدول التقرير (report)؟",opts:["dtype","distinct values","null %","mean"],correct:3,why:"الأعمدة: dtype، distinct values، null %، memory (MB). الـ mean مش منهم."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"The lab's goal and the dataset",
 idea:"Load a real, large dataset with Pandas, explore it (EDA), and measure how time and memory grow with size, so you see for yourself why Big Data needs Hadoop and Spark.",
 body:`<p><strong>Lab 01: Understanding and Profiling a Large Dataset</strong>. Dataset: <span class="en">NYC Yellow Taxi Trips (2024)</span>.</p>
 <ul><li>Each row = <strong>one taxi trip</strong> in New York City, recorded by the taxi meter (NYC Taxi &amp; Limousine Commission).</li>
 <li>One month ≈ <strong>3 million trips</strong>, published as <span class="en">Parquet</span> files.</li>
 <li>The files go in a folder named <code>data</code> next to the notebook: <code>yellow_tripdata_2024-01.parquet</code> up to <code>2024-06</code>, plus <code>taxi_zone_lookup.csv</code>.</li></ul>
 <table><tr><th>#</th><th>Stage</th><th>Question</th><th>Time</th></tr>
 <tr><td>1</td><td class="en">Data Ingestion &amp; I/O</td><td>How long does loading take?</td><td>15 min</td></tr>
 <tr><td>2</td><td class="en">Dimensionality &amp; Data Types</td><td>What is the shape and meaning of the data?</td><td>10 min</td></tr>
 <tr><td>3</td><td class="en">Summary Statistics &amp; Cardinality</td><td>What do the values look like?</td><td>15 min</td></tr>
 <tr><td>4</td><td class="en">Null Counts &amp; Sparsity</td><td>What is missing?</td><td>10 min</td></tr>
 <tr><td>5</td><td class="en">Memory Footprint</td><td>How much RAM does it need?</td><td>10 min</td></tr>
 <tr><td>6</td><td class="en">Scale Barriers</td><td>When is one machine not enough?</td><td>20 min</td></tr></table>
 <p>Numbers on this page marked \"on February\" were actually measured by running the notebook's code on the February file in your folder. Your timings will differ a little, but sizes and row counts will match.</p>`,
 example:"Like a doctor before surgery: they don't operate straight away. They run tests first (blood pressure, sugar). Profiling is the dataset's \"tests\" before the real analysis.",
 mistake:"Thinking this lab is about Pandas. Pandas is just the measuring tool here. The real goal is to see, in numbers, when one machine fails, which justifies HDFS, MapReduce and Spark in the coming labs.",
 linkback:"This is Lab_01_Data from Lecture 00's lab roadmap: Understanding and Profiling a Large Dataset, aimed at dimensionality, scale barriers and memory footprint.",
 q:{text:"What does each row of the dataset represent?",opts:["A taxi driver","One taxi trip","A whole day of trips","A zone in New York"],correct:1,why:"Each row = one taxi trip, recorded by the meter. Zones live in the separate taxi_zone_lookup file."}},

{id:"p2",title:"Setup",
 idea:"Install pandas, pyarrow, matplotlib and psutil once, put the files in data/, and the code tells you which months exist and how much RAM you have.",
 body:`<pre><code># Run ONCE, with internet, if the libraries are missing (then restart the kernel)
# %pip install pandas pyarrow matplotlib psutil</code></pre>
 <ul><li><span class="en">pandas</span>: DataFrames. <span class="en">pyarrow</span>: reads Parquet. <span class="en">matplotlib</span>: charts. <span class="en">psutil</span>: reads the computer's RAM.</li>
 <li>A cell has <code>DOWNLOAD_DATA = False</code>: set it to True and run it (with internet) to download months 1 to 6 and the zone file, then set it back to False.</li></ul>
 <pre><code>MB = 1024 ** 2
GB = 1024 ** 3
DATA_DIR = Path("data")
def month_file(m):
    return DATA_DIR / f"yellow_tripdata_2024-{m:02d}.parquet"
months = [m for m in range(1, 13) if month_file(m).exists()]
print("Months available:", months)
print(f"RAM: {psutil.virtual_memory().total / GB:.1f} GB total, ...")</code></pre>
 <div class="box mistake"><span class="lbl">A note on your files (not part of the lab)</span>The <code>yellow_tripdata_2024-01.parquet</code> in your folder is only 12 KB (normally about 50 MB): the download was cut off and the file is broken. Reading it gives <code>ArrowInvalid: Parquet magic bytes not found</code>. The notebook uses January in Stages 1 to 5, so either re-download it with <code>DOWNLOAD_DATA = True</code>, or change <code>month_file(1)</code> to <code>month_file(2)</code>. April (04) is also missing.</div>`,
 example:"psutil is like checking the fuel gauge before a trip: before loading six months, you need to know whether your RAM is enough.",
 mistake:"Assuming MB = 1,000,000 here. The code defines MB = 1024² and GB = 1024³ (Lecture −1's binary units), so the MB and GB figures it prints are binary.",
 linkback:"The binary units (1024) are the same as Lecture −1's units table.",
 q:{text:"Which library does the lab use to read the computer's RAM?",opts:["pyarrow","psutil","matplotlib","pandas"],correct:1,why:"import psutil # to read the computer's RAM. pyarrow is for Parquet."}},

{id:"p3",title:"Stage 1: ingestion and I/O",
 idea:"Data must move from disk to RAM before any analysis. Disk is hundreds to thousands of times slower than RAM, so loading is often the slowest step.",
 body:`<p><strong>Purpose</strong>: data must move from <strong>disk</strong> to <strong>RAM</strong> before we can analyse it. How much does that cost?</p>
 <figure class="fig"><img src="asset:s01-latency.png" alt="Access latency on a log scale: L1 cache 0.5-1 ns, RAM 80-120 ns, NVMe SSD 20-100 µs, network round trip 300-700 µs, HDD seek 5-10 ms"><figcaption>The lab's chart: access latency (log scale). RAM and storage differ by 100× to 100,000×.</figcaption></figure>
 <table><tr><th>Where</th><th>Access latency</th></tr>
 <tr><td class="en">CPU L1 cache</td><td>0.5 – 1 ns</td></tr>
 <tr><td class="en">Main memory (RAM)</td><td>80 – 120 ns</td></tr>
 <tr><td class="en">NVMe SSD random read</td><td>20 – 100 μs</td></tr>
 <tr><td class="en">Network round trip (same data center)</td><td>300 – 700 μs</td></tr>
 <tr><td class="en">HDD random seek</td><td>5 – 10 ms</td></tr></table>
 <pre><code>file = month_file(1)
print(f"File size on disk: {file.stat().st_size / MB:.1f} MB")
start = time.perf_counter()
df = pd.read_parquet(file)
load_time = time.perf_counter() - start
print(f"Loaded {len(df):,} rows in {load_time:.2f} seconds")</code></pre>
 <p><strong>On February</strong>: the file is 56.4 MB on disk, and <strong>3,514,289</strong> rows loaded in about 1.4 seconds.</p>`,
 example:"It's fetching a sheet from your desk (RAM) versus walking down to the basement archive (disk). If the archive is 100,000 times slower, most of your time goes on walking, not reading.",
 mistake:"Thinking an SSD is like RAM. Even the fastest NVMe SSD (20 – 100 μs) is about 1000 times slower than RAM (80 – 120 ns), and an HDD about 100,000 times slower.",
 linkback:"These are Lecture 00's numbers (5–10 ms for HDD, 20–100 μs for SSD); the chart itself notes they come from Lecture 00.",
 q:{text:"According to the lab's chart, which is slowest?",opts:["Main memory (RAM)","NVMe SSD random read","Network round trip","HDD random seek"],correct:3,why:"HDD random seek: 5 – 10 ms, slower than the network (300 – 700 μs), SSD and RAM."}},

{id:"p4",title:"Parquet: read only the columns you need",
 idea:"Parquet is a columnar format: you can read just some columns instead of the whole file. CSV must be read in full. The first Big Data optimisation: read less.",
 body:`<pre><code>two_cols = pd.read_parquet(file, columns=["fare_amount", "tip_amount"])
print(f"2 columns: ... s   vs   all 19 columns: ... s")</code></pre>
 <p><strong>On February</strong>: two columns in about <strong>0.06 s</strong> versus all 19 columns in about <strong>1.4 s</strong>, over 20 times faster.</p>
 <table><tr><th></th><th class="en">Parquet</th><th class="en">CSV</th></tr>
 <tr><td>Storage</td><td>columnar (each column stored together)</td><td>row-based (row after row as text)</td></tr>
 <tr><td>Reading only some columns</td><td>yes, reads just the requested columns</td><td>no, the whole file is read</td></tr>
 <tr><td>Size</td><td>compressed</td><td>plain text</td></tr></table>
 <div class="box idea"><span class="lbl">Takeaway</span>Loading time grows with the amount of data read. Reading less (fewer columns, better formats) is the first optimization in Big Data.</div>`,
 example:"You want every student's mark in one subject. If the records are kept as one sheet per student (row-based), you flip through every sheet. If they are kept as one column per subject (columnar), you pull out just that column.",
 mistake:"Thinking the speed comes simply from two columns being \"smaller\". The point is that Parquet <strong>can</strong> skip the other columns on disk. With the same data as CSV, Pandas would read the whole file even for two columns.",
 linkback:"Parquet appeared in Lecture 03 as the \"optimised format for big data systems\" in database extraction.",
 q:{text:"Why is reading two columns of a Parquet file so much faster than reading all of them?",opts:["Parquet uses the GPU","Parquet is columnar and reads only the requested columns","Those two columns are more compressed","Pandas caches the file"],correct:1,why:"Parquet is a columnar format: it can read only the columns we need. CSV must be read completely."}},

{id:"p5",title:"Stage 2: dimensions and data types",
 idea:"Before analysing, know the size (rows × columns) and every column's type. And a data type is not its meaning: many numbers are codes, not quantities.",
 body:`<pre><code>print("Shape:", df.shape)
df.head()
df.dtypes</code></pre>
 <p><strong>On February</strong>: <code>(3514289, 19)</code>. Types: <code>int32</code> (VendorID, PULocationID, DOLocationID), <code>datetime64</code> (pickup and drop-off), <code>float64</code> (distance, money, passenger_count, RatecodeID), <code>int64</code> (payment_type) and <code>str</code> (store_and_fwd_flag).</p>
 <p><strong>Data type ≠ meaning</strong>. Some columns are stored as numbers but are really <strong>codes</strong>:</p>
 <table><tr><th>Column</th><th>Stored as</th><th>Real meaning</th></tr>
 <tr><td class="en">payment_type</td><td>int</td><td>1 = credit card, 2 = cash, 3 = no charge, 4 = dispute</td></tr>
 <tr><td class="en">PULocationID / DOLocationID</td><td>int</td><td>pickup / drop-off zone (1–265)</td></tr>
 <tr><td class="en">RatecodeID</td><td>float</td><td>1 = standard, 2 = JFK airport, …</td></tr></table>
 <p>Taking the <em>average</em> of <code>payment_type</code> would be meaningless.</p>
 <h3>Number or code?</h3>
 <div class="drill" data-drill="code"></div>`,
 example:"Student IDs at university: student 2023045 is not \"bigger\" than student 2023044. The average of student IDs is a meaningless number, exactly like the average of payment_type.",
 mistake:"Relying on df.dtypes alone to decide what to do. RatecodeID is stored as float but is a code (1, 2…), and PULocationID is stored as int but is a zone number. You need the data dictionary.",
 linkback:"Dimensionality (the number of features/columns) is the same term as in Machine Learning Lecture 1.",
 q:{text:"payment_type is stored as int. Which operation on it is meaningless?",opts:["Counting each value","Grouping by it","Taking the mean","Filtering for value 2"],correct:2,why:"payment_type is a code (1 = card, 2 = cash…), so its mean is meaningless. Grouping, counting and filtering make sense."}},

{id:"p6",title:"Even official data has wrong dates",
 idea:"A one-month file should hold only that month's trips. But official data contains dates outside the month, and that is Veracity.",
 body:`<pre><code># The file is for January 2024: are all trips really in January?
print("First pickup:", df["tpep_pickup_datetime"].min())
print("Last pickup :", df["tpep_pickup_datetime"].max())</code></pre>
 <p><strong>On February</strong> (the file should all be February 2024):</p>
 <table><tr><th></th><th>Value</th></tr>
 <tr><td>First pickup</td><td><strong>2002-12-31</strong> 22:10:04</td></tr>
 <tr><td>Last pickup</td><td><strong>2024-05-01</strong> 00:02:36</td></tr></table>
 <p>So the February file holds trips \"21 years earlier\" and \"two months later\".</p>
 <div class="box idea"><span class="lbl">Takeaway</span>Millions of rows for just <strong>one month</strong>; and even official data contains wrong dates (<strong>Veracity</strong>).</div>`,
 example:"Like an attendance sheet headed \"October\" with a signature dated 2002. The student didn't attend twenty years ago; the recording device's clock was wrong.",
 mistake:"Trusting the file name or the fact that the data is \"official\". The lab shows published government data containing errors, so check it yourself (min / max) before building any analysis.",
 linkback:"This is exactly Lecture 2's Veracity, Incorrect or Noisy Data, and it gets treated in Lab 02 (Data Cleaning).",
 q:{text:"The February file contains a pickup in 2002. Which V is that a problem with?",opts:["Volume","Velocity","Variety","Veracity"],correct:3,why:"An impossible date is about data quality and accuracy: Veracity."}},

{id:"p7",title:"Stage 3: statistics and suspicious values",
 idea:"describe() shows what the values look like, and from it you find impossible things: negative fares, zero-distance trips, zero passengers.",
 body:`<pre><code>df[["trip_distance", "fare_amount", "tip_amount", "total_amount", "passenger_count"]].describe()
print("Negative fares      :", (df["fare_amount"] &lt; 0).sum())
print("Zero-distance trips :", (df["trip_distance"] == 0).sum())
print("Zero passengers     :", (df["passenger_count"] == 0).sum())</code></pre>
 <p><strong>On February</strong>:</p>
 <table><tr><th></th><th class="en">trip_distance</th><th class="en">fare_amount</th><th class="en">tip_amount</th><th class="en">passenger_count</th></tr>
 <tr><td>count</td><td>3,514,289</td><td>3,514,289</td><td>3,514,289</td><td><strong>3,105,713</strong></td></tr>
 <tr><td>mean</td><td>5.28</td><td>18.97</td><td>3.23</td><td>1.33</td></tr>
 <tr><td>median (50%)</td><td>1.80</td><td>13.50</td><td>2.56</td><td>1.00</td></tr>
 <tr><td>min</td><td>0.00</td><td><strong>−997.00</strong></td><td>−95.00</td><td>0</td></tr>
 <tr><td>max</td><td><strong>270,766.80</strong></td><td>1,034.80</td><td>526.21</td><td>9</td></tr></table>
 <table><tr><th>Suspicious value</th><th>Count on February</th></tr>
 <tr><td>Negative fares</td><td>57,568</td></tr>
 <tr><td>Zero-distance trips</td><td>45,813</td></tr>
 <tr><td>Zero passengers</td><td>39,591</td></tr></table>
 <p>Notice a trip of 270,766 miles (more than halfway to the Moon)! And the mean distance is 5.28 but the median is 1.80, because those outliers drag the mean up.</p>`,
 example:"If a class's marks are all between 10 and 20 and one student is wrongly recorded as 2000, the mean comes out near 100. The median (the middle mark) is unaffected. That's why you look at both.",
 mistake:"Relying on the mean alone. On February, the mean distance is 5.28 miles but half the trips are under 1.80 miles. Outliers (270,766 miles) wreck the mean; the median and min/max reveal them.",
 linkback:"Negative fares and zero passengers are the impossible values under Veracity in Lecture 2, like the Age: 250 example.",
 q:{text:"On February, passenger_count's count (3,105,713) is lower than the other columns (3,514,289). What does that mean?",opts:["Some trips have zero passengers","passenger_count has missing (null) values","The file is broken","describe() only computes the median"],correct:1,why:"describe() counts only non-empty values. The gap (about 408 thousand) is nulls, which is Stage 4. Zero-passenger trips are still counted."}},

{id:"p8",title:"Cardinality",
 idea:"Cardinality = the number of distinct values in a column. Low cardinality means categories (good for grouping). High cardinality behaves like an ID (expensive to group).",
 body:`<pre><code># Cardinality: distinct values per column
df.nunique().sort_values()</code></pre>
 <p><strong>On February</strong>:</p>
 <table><tr><th>Column</th><th>Distinct values</th><th>Kind</th></tr>
 <tr><td class="en">store_and_fwd_flag</td><td>2</td><td>Low</td></tr>
 <tr><td class="en">VendorID</td><td>3</td><td>Low</td></tr>
 <tr><td class="en">payment_type</td><td>6</td><td>Low</td></tr>
 <tr><td class="en">RatecodeID</td><td>7</td><td>Low</td></tr>
 <tr><td class="en">passenger_count</td><td>10</td><td>Low</td></tr>
 <tr><td class="en">PULocationID / DOLocationID</td><td>259 / 261</td><td>Medium (zones)</td></tr>
 <tr><td class="en">fare_amount</td><td>10,353</td><td>High</td></tr>
 <tr><td class="en">total_amount</td><td>20,705</td><td>High</td></tr>
 <tr><td class="en">tpep_pickup_datetime</td><td><strong>1,675,142</strong></td><td>High (like an ID)</td></tr></table>
 <ul><li><strong>Low cardinality</strong> (e.g. <code>payment_type</code>, few values) → categories, good for grouping.</li>
 <li><strong>High cardinality</strong> (e.g. timestamps, hundreds of thousands of values) → behaves like an ID, expensive to group.</li></ul>
 <h3>Low or high?</h3>
 <div class="drill" data-drill="card"></div>`,
 example:"At a university, the \"year\" column has 4 values (low), so you can report per year. The national ID column has a different value for every student (high), so grouping by it gives one group per student.",
 mistake:"Thinking high cardinality means lots of data. Cardinality isn't the number of rows; it's the number of <strong>distinct</strong> values. A column of 3.5 million rows can hold just 2 values (store_and_fwd_flag).",
 linkback:"The number of distinct values affects Stage 6 too: grouping by a low-cardinality column is much lighter.",
 q:{text:"On February, which column is best for a groupby that reports per category?",opts:["tpep_pickup_datetime (1,675,142 values)","total_amount (20,705 values)","payment_type (6 values)","fare_amount (10,353 values)"],correct:2,why:"Low cardinality → categories, good for grouping. Timestamps are high cardinality and behave like IDs."}},

{id:"p9",title:"Stage 4: missing values, and the zero that means \"missing\"",
 idea:"Find what's missing and whether it means something. Columns with exactly the same null % are usually the same rows. And a zero can mean \"not recorded\", not \"zero\".",
 body:`<pre><code>null_pct = (df.isnull().mean() * 100).round(2)
null_pct[null_pct &gt; 0]</code></pre>
 <p><strong>On February</strong>: five columns are missing at exactly the same rate, <strong>11.63%</strong>: <code>passenger_count</code>, <code>RatecodeID</code>, <code>store_and_fwd_flag</code>, <code>congestion_surcharge</code>, <code>Airport_fee</code>.</p>
 <p><strong>Observe</strong>: several columns with exactly the same null % → most likely the same rows are empty in all of them (those trips were recorded differently).</p>
 <h3>A zero can mean \"missing\"</h3>
 <p>The TLC records tips <strong>only for credit-card</strong> payments:</p>
 <pre><code># % of trips with tip = 0, by payment type (1 = credit card, 2 = cash)
(df["tip_amount"] == 0).groupby(df["payment_type"]).mean().mul(100).round(1)</code></pre>
 <table><tr><th>payment_type</th><th>% of trips with zero tip (February)</th></tr>
 <tr><td>1 = credit card</td><td>5.5%</td></tr>
 <tr><td>2 = cash</td><td><strong>100%</strong></td></tr></table>
 <p>That doesn't mean no cash passenger ever tips; it means cash tips are never recorded.</p>
 <div class="box idea"><span class="lbl">Takeaway</span>Always check what a missing value (or a zero) <strong>means</strong> before analyzing it.</div>`,
 example:"A survey asks \"how much do you spend on transport?\", students living in the university dorms are never asked, and they get recorded as zero. Average spending comes out lower than the truth. The zero there means \"not asked\".",
 mistake:"Averaging the tip over all trips. Cash trips are all zero because they're not recorded, so the average comes out too low. Compute it over card trips only.",
 linkback:"Missing Data is the first item under Common Data Quality Issues in Lecture 2's Veracity.",
 q:{text:"On February, 100% of cash trips have a zero tip. The right explanation:",opts:["Cash passengers never tip","The TLC records tips only for card trips, so the zero means not recorded","The file is broken","Cash tips are stored in another column"],correct:1,why:"The TLC records tips only for credit-card payments. The zero here means missing, not a real zero."}},

{id:"p10",title:"Stage 5: memory",
 idea:"Parquet is compressed on disk but not in RAM. So the data is much bigger in RAM, and RAM is limited.",
 body:`<pre><code>disk_mb = file.stat().st_size / MB
ram_mb = df.memory_usage(deep=True).sum() / MB
print(f"On disk : {disk_mb:,.0f} MB")
print(f"In RAM  : {ram_mb:,.0f} MB   -&gt;  {ram_mb / disk_mb:.1f}x bigger in memory")</code></pre>
 <p><strong>On February</strong>: <strong>56 MB</strong> on disk → <strong>472 MB</strong> in RAM = <strong>8.4×</strong> bigger.</p>
 <table><tr><th>Column (February)</th><th>RAM</th><th>Why</th></tr>
 <tr><td>VendorID, PULocationID, DOLocationID</td><td>13.4 MB each</td><td>int32 = 4 bytes × 3.5M</td></tr>
 <tr><td>float64, int64 and datetime64 columns</td><td>26.8 MB each</td><td>8 bytes × 3.5M</td></tr>
 <tr><td>store_and_fwd_flag</td><td>29.9 MB</td><td>string: text per row, the costliest despite having only two values</td></tr></table>
 <pre><code>print(f"One month uses {ram_mb / 1024:.2f} GB  -&gt;  this computer ({ram_gb:.0f} GB RAM) "
      f"could hold at most ~{ram_gb * 1024 / ram_mb:.0f} months of data only")
print("…and operations (sort, merge, copy) need extra memory on top of that.")</code></pre>
 <div class="box idea"><span class="lbl">Takeaway</span>Data is several times bigger in RAM than on disk, and RAM is <strong>limited</strong>.</div>`,
 example:"Like a vacuum-packed suitcase: in the case (disk) it takes little room, but open it in the room (RAM) and the clothes puff up to eight times the space.",
 mistake:"Estimating the RAM you need from the file size on disk. A 56 MB file needed 472 MB. And sort, merge and copy need extra memory on top, so what you can actually load is less than the simple division suggests.",
 linkback:"This is Lecture 00's working set > RAM: when the data doesn't fit in memory, performance collapses.",
 q:{text:"On February, a 56 MB Parquet file on disk became roughly how big in RAM?",opts:["56 MB","100 MB","472 MB","5.6 GB"],correct:2,why:"472 MB = 8.4× bigger, because Parquet is compressed on disk and not in RAM."}},

{id:"p11",title:"Stage 6: Big-O",
 idea:"Big-O describes how work grows with data size n. Most operations are O(n) (one pass over the rows), sorting is O(n log n), and memory is O(n).",
 body:`<p><strong>Time complexity (Big-O)</strong> describes how work grows with the input size <em>n</em>:</p>
 <figure class="fig"><img src="asset:s01-bigo.png" alt="Curves for O(1), O(log n), O(n), O(n log n) and O(n squared)"><figcaption>The lab's chart: how the work grows as the data grows.</figcaption></figure>
 <table><tr><th>Complexity</th><th>Example from the chart</th></tr>
 <tr><td class="en">O(1)</td><td>look up a column's dtype</td></tr>
 <tr><td class="en">O(log n)</td><td>binary search on sorted data</td></tr>
 <tr><td class="en">O(n)</td><td>scan: sum, filter, isnull, nunique (hash)</td></tr>
 <tr><td class="en">O(n log n)</td><td>sort_values, rank</td></tr>
 <tr><td class="en">O(n²)</td><td>naive pairwise comparison</td></tr></table>
 <table><tr><th>Operation</th><th>Complexity</th></tr>
 <tr><td>read file, filter, sum, <code>isnull</code>, <code>groupby</code></td><td><strong>O(n)</strong>: one pass over the rows</td></tr>
 <tr><td><code>sort_values</code></td><td><strong>O(n log n)</strong></td></tr>
 <tr><td>memory of a DataFrame</td><td><strong>O(n)</strong>: every row is stored in RAM</td></tr></table>
 <h3>Classify each operation</h3>
 <div class="drill" data-drill="bigo"></div>`,
 example:"O(n): counting students in a queue; double the queue, double the time. O(n log n): lining them up by height; double them and the time rises a bit more than double. O(n²): every student shaking hands with every other; double them and the time is four times.",
 mistake:"Thinking O(n) means \"fast\". O(n) means time grows in proportion to the data. That's good, but if the data grows 1000 times, so does the time, and memory (also O(n)) runs out.",
 linkback:"Memory being O(n) is the reason for Stage 5: every row must be stored, so doubling the rows doubles the RAM.",
 q:{text:"In the lab, sort_values has complexity:",opts:["O(1)","O(n)","O(n log n)","O(n²)"],correct:2,why:"sort_values: O(n log n). read, filter, sum and groupby are O(n)."}},

{id:"p12",title:"The experiment: load 1, 2, 3… months and measure",
 idea:"As you add months, time and memory grow almost in a straight line: double the data ≈ double the time and memory. And memory eventually runs out.",
 body:`<pre><code>for k in range(1, len(months) + 1):
    # safety check: stop before the computer runs out of memory
    if psutil.virtual_memory().available &lt; ram_mb * MB * k * 3:
        print(f"Stopped at {k} months: not enough RAM!")
        break
    big = pd.concat([pd.read_parquet(month_file(m)) for m in months[:k]], ignore_index=True)
    big.groupby("PULocationID")["fare_amount"].mean()     # O(n)
    big["total_amount"].sort_values()                      # O(n log n)
    ...
    del big</code></pre>
 <p>Note the <strong>safety check</strong>: before each step it makes sure available RAM is more than three times what's needed, so the computer doesn't freeze.</p>
 <p><strong>An actual run</strong> (months 2, 3, 5 and 6, on a 15 GB RAM machine):</p>
 <table><tr><th>Months</th><th>Rows</th><th>Memory</th><th>groupby</th><th>sort</th></tr>
 <tr><td>1</td><td>3.51 M</td><td>0.46 GB</td><td>0.29 s</td><td>0.70 s</td></tr>
 <tr><td>2</td><td>6.48 M</td><td>0.85 GB</td><td>0.54 s</td><td>1.64 s</td></tr>
 <tr><td>3</td><td>9.49 M</td><td>1.25 GB</td><td>0.87 s</td><td>2.59 s</td></tr>
 <tr><td>4</td><td>13.07 M</td><td>1.72 GB</td><td>0.94 s</td><td>4.06 s</td></tr></table>
 <p><strong>Observe</strong>: the lines are close to <strong>straight</strong> → double the data ≈ double the time and memory (<strong>O(n)</strong>). Sorting grows a little faster (O(n log n)).</p>
 <pre><code>gb_per_million = res["memory_GB"].iloc[-1] / res["rows_M"].iloc[-1]
print(f"Memory cost: {gb_per_million:.2f} GB per million rows")
print(f"1 billion trips would need ~{gb_per_million * 1000:,.0f} GB of RAM")</code></pre>
 <p><strong>Actually</strong>: <strong>0.13 GB per million rows</strong>. A 16 GB machine is full at about <strong>120 million rows</strong> (roughly three years of trips), and <strong>a billion trips</strong> would need about <strong>131 GB of RAM</strong>.</p>`,
 example:"At 0.13 GB per million rows, and with billions of taxi trips since 2009, you'd need hundreds of GB of RAM on one machine. That's not a laptop; it's not even an ordinary server.",
 mistake:"Concluding \"time isn't a problem because it's linear\". The real problem is memory: you can wait for time, but if the data doesn't fit in RAM, Pandas doesn't run at all. That's why the safety check stops before the machine freezes.",
 linkback:"The same logic as the camera calculations in Lecture 2 and Lecture 04: simple numbers grow until one server is not enough.",
 q:{text:"At 0.13 GB of RAM per million rows, a billion rows needs about:",opts:["1.3 GB","13 GB","130 GB","1,300 GB"],correct:2,why:"A billion = 1000 million × 0.13 GB ≈ 130 GB (the lab prints ~131 GB)."}},

{id:"p13",title:"The answer: scale up or scale out",
 idea:"Scale-up: a bigger machine, expensive, with a ceiling and a single point of failure. Scale-out (Shared-Nothing): many ordinary machines, each processing a part. Every problem seen today has a tool and a lab.",
 body:`<figure class="fig"><img src="asset:s01-scale.png" alt="Scale-Up: one server with 128+ cores and shared RAM and disk. Scale-Out: three nodes each with CPU, RAM and disk, each holding one data part, joined by a network"><figcaption>The lab's drawing: Scale-Up versus Scale-Out.</figcaption></figure>
 <ul><li><strong>Scale-up</strong>: buy a bigger machine (CPU 128+ cores, RAM: TBs shared, disk shared) → very expensive, has a hard ceiling, single point of failure, and cost grows super-linearly.</li>
 <li><strong>Scale-out (Shared-Nothing)</strong>: many normal machines, each with its own CPU, RAM and disk, each processing <strong>part</strong> of the data. Add cheap nodes as data grows; time ≈ <strong>n / p</strong> per node (+ communication cost).</li></ul>
 <table><tr><th>Problem we saw today</th><th>Solution</th><th>Lab</th></tr>
 <tr><td>data does not fit on one machine</td><td><strong>HDFS</strong>: distributed storage</td><td>Lab 04</td></tr>
 <tr><td>processing must be split across machines</td><td><strong>MapReduce</strong></td><td>Lab 05</td></tr>
 <tr><td>Pandas works on one machine only</td><td><strong>Spark</strong>: distributed DataFrames</td><td>Lab 07</td></tr></table>`,
 example:"n / p: with 130 million rows (n) and 10 machines (p), each machine holds only 13 million rows (about 1.7 GB of RAM), which an ordinary laptop can handle.",
 mistake:"Thinking scale-out is free. The drawing says \"+ communication cost\": the machines must talk over the network, and the network (300 – 700 μs) is far slower than RAM. That's why Hadoop's principle is Move Compute Close to Data.",
 linkback:"Scale-Up/Scale-Out and Shared-Nothing are Lecture 00 and Lecture 04, and n/p is why Hadoop does parallel processing.",
 q:{text:"According to the lab's table, the answer to \"Pandas works on one machine only\" is:",opts:["HDFS","MapReduce","Spark (distributed DataFrames)","Scale-up"],correct:2,why:"Pandas works on one machine only → Spark: distributed DataFrames (Lab 07)."}},

{id:"p14",title:"Summary and the deliverable",
 idea:"Six lessons: loading takes time, types aren't meanings, data has errors, missing values have reasons, RAM is bigger than disk, and time and memory grow linearly until one machine is not enough.",
 body:`<h3>Summary</h3>
 <ol><li><strong>Ingestion</strong>: loading takes time; Parquet lets us read only the columns we need.</li>
 <li><strong>Dimensionality</strong>: millions of rows per month; data types ≠ meaning.</li>
 <li><strong>Statistics &amp; Cardinality</strong>: real data has wrong values; cardinality tells categories from IDs.</li>
 <li><strong>Sparsity</strong>: missing values (and zeros) have reasons.</li>
 <li><strong>Memory</strong>: data is several times bigger in RAM than on disk.</li>
 <li><strong>Scale</strong>: time and memory grow <strong>linearly</strong> with the data, but RAM is limited → we need <strong>distributed systems</strong>.</li></ol>
 <h3>Deliverable (this week)</h3>
 <p>A short <strong>profiling report</strong> for one month of data. Start from the table below and answer:</p>
 <ol><li>What is the size on disk vs. in RAM? Which columns use the most memory?</li>
 <li>Which columns have <strong>low</strong> and <strong>high</strong> cardinality?</li>
 <li>Which columns have <strong>nulls</strong>? Why is the tip zero for cash trips?</li>
 <li>From your Stage 6 results: how many months can your computer handle? Why do we need Spark?</li></ol>
 <pre><code>report = pd.DataFrame({
    "dtype":           df.dtypes.astype(str),
    "distinct values": df.nunique(),
    "null %":          (df.isnull().mean() * 100).round(2),
    "memory (MB)":     (df.memory_usage(deep=True, index=False) / MB).round(1),
})
report.to_csv("lab01_profile_report.csv")</code></pre>`,
 example:"An answer to question 3 on February: five columns have 11.63% nulls (passenger_count, RatecodeID, store_and_fwd_flag, congestion_surcharge, Airport_fee), probably the same rows. Cash tips are zero because the TLC records only card tips.",
 mistake:"Submitting numbers without interpretation. The report isn't just a table: question 4 asks you to say \"my machine can handle N months, and that's why we need Spark\", linking the numbers to the conclusion.",
 linkback:"This deliverable is Lab_01's Graded Student Deliverable in Lecture 00: a dataset summary profiling report with cardinality, sparsity and memory usage analysis.",
 q:{text:"Which of these is not a column of the report table?",opts:["dtype","distinct values","null %","mean"],correct:3,why:"The columns are dtype, distinct values, null % and memory (MB). Mean isn't one of them."}}
];

const LECTURE={
key:"big-data/s01",
kind:"section",
title:"Big Data - Section 1",
course:{ar:"Big Data",en:"Big Data"},
number:1,
meta:{
 ar:{title:"مذاكرة Big Data · Section 1 (Lab 01)",
     sub:"Understanding and Profiling a Large Dataset · NYC Taxi · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى من notebook الـ <span class="en">Lab 01: Understanding and Profiling a Large Dataset</span>، والأرقام اتقاست بتشغيل الكود على ملفات الـ section.'},
 en:{title:"Big Data · Section 1 (Lab 01)",
     sub:"Understanding and Profiling a Large Dataset · NYC Taxi · study guide",
     foot:'Content from the <span class="en">Lab 01: Understanding and Profiling a Large Dataset</span> notebook; numbers measured by running its code on the section\'s files.'}
},
parts:{ar:AR,en:EN},

drills:{
 code:{choices:[{v:"Q",label:{ar:"كمية (رقم حقيقي)",en:"Quantity"}},{v:"C",label:{ar:"كود (رقم بمعنى فئة)",en:"Code"}}],
  ar:[
   {t:"fare_amount",a:"Q",why:"فلوس: المتوسط والمجموع ليهم معنى."},
   {t:"payment_type",a:"C",why:"1 = card، 2 = cash... كود."},
   {t:"PULocationID",a:"C",why:"رقم منطقة من 1 لـ 265، مش مسافة."},
   {t:"trip_distance",a:"Q",why:"مسافة بالميل: كمية."},
   {t:"RatecodeID (متخزن float)",a:"C",why:"1 = standard، 2 = JFK. النوع float بس المعنى كود."}],
  en:[
   {t:"fare_amount",a:"Q",why:"Money: its mean and sum are meaningful."},
   {t:"payment_type",a:"C",why:"1 = card, 2 = cash… a code."},
   {t:"PULocationID",a:"C",why:"A zone number from 1 to 265, not a distance."},
   {t:"trip_distance",a:"Q",why:"A distance in miles: a quantity."},
   {t:"RatecodeID (stored as float)",a:"C",why:"1 = standard, 2 = JFK. Stored as float, but it means a code."}]},
 card:{choices:[{v:"L",label:"Low cardinality"},{v:"H",label:"High cardinality"}],
  ar:[
   {t:"VendorID (3 قيم)",a:"L",why:"قيم قليلة = categories."},
   {t:"tpep_dropoff_datetime (1,673,977 قيمة)",a:"H",why:"زي ID، التجميع بيه غالي."},
   {t:"store_and_fwd_flag (2 قيم)",a:"L",why:"Y أو N بس."},
   {t:"total_amount (20,705 قيمة)",a:"H",why:"قيم كتير جداً، مش فئات."}],
  en:[
   {t:"VendorID (3 values)",a:"L",why:"Few values = categories."},
   {t:"tpep_dropoff_datetime (1,673,977 values)",a:"H",why:"Like an ID; expensive to group by."},
   {t:"store_and_fwd_flag (2 values)",a:"L",why:"Only Y or N."},
   {t:"total_amount (20,705 values)",a:"H",why:"Very many values, not categories."}]},
 bigo:{choices:[{v:"1",label:"O(1)"},{v:"n",label:"O(n)"},{v:"nl",label:"O(n log n)"},{v:"n2",label:"O(n²)"}],
  ar:[
   {t:"df.dtypes (تعرف نوع عمود)",a:"1",why:"look up a column's dtype: O(1)، مش بيعتمد على عدد الصفوف."},
   {t:"df.isnull().sum()",a:"n",why:"scan: لفة واحدة على الصفوف."},
   {t:"df['total_amount'].sort_values()",a:"nl",why:"sort_values: O(n log n)."},
   {t:"df.groupby('PULocationID').mean()",a:"n",why:"groupby: O(n) (hash، لفة واحدة)."},
   {t:"مقارنة كل رحلة بكل رحلة تانية",a:"n2",why:"naive pairwise comparison: O(n²)."}],
  en:[
   {t:"df.dtypes (look up a column's type)",a:"1",why:"Look up a column's dtype: O(1), independent of the number of rows."},
   {t:"df.isnull().sum()",a:"n",why:"A scan: one pass over the rows."},
   {t:"df['total_amount'].sort_values()",a:"nl",why:"sort_values: O(n log n)."},
   {t:"df.groupby('PULocationID').mean()",a:"n",why:"groupby: O(n) (hash, one pass)."},
   {t:"Comparing every trip with every other trip",a:"n2",why:"Naive pairwise comparison: O(n²)."}]}
},

final:{
ar:[
 {text:"الشهر الواحد من داتا التاكسي فيه حوالي:",opts:["30 ألف رحلة","300 ألف رحلة","3 مليون رحلة","300 مليون رحلة"],correct:2,part:"p1",why:"One month ≈ 3 million trips (فبراير: 3,514,289)."},
 {text:"زمن الوصول للرامات حسب رسمة الـ lab:",opts:["0.5 – 1 ns","80 – 120 ns","20 – 100 μs","5 – 10 ms"],correct:1,part:"p3",why:"L1 0.5–1 ns · RAM 80–120 ns · SSD 20–100 μs · HDD 5–10 ms."},
 {text:"\"Reading less (fewer columns, better formats) is the ___ optimization in Big Data\":",opts:["last","first","least important","only"],correct:1,part:"p4",why:"Takeaway Stage 1: the first optimization."},
 {text:"PULocationID متخزن int. ده معناه:",opts:["مسافة الرحلة","رقم منطقة الركوب (1–265)","عدد الركاب","سعر الرحلة"],correct:1,part:"p5",why:"pickup zone (1–265): كود مش كمية."},
 {text:"على فبراير، min بتاع fare_amount:",opts:["0","−997","2.5","−95"],correct:1,part:"p7",why:"min fare −997.00، و57,568 رحلة أجرتها بالسالب."},
 {text:"Cardinality معناها:",opts:["عدد الصفوف","عدد القيم المختلفة في العمود","نسبة القيم الناقصة","حجم العمود في الرامات"],correct:1,part:"p8",why:"Cardinality = number of distinct values in a column."},
 {text:"خمس أعمدة null بنسبة 11.63% بالظبط. الاستنتاج الأرجح:",opts:["صدفة","غالباً نفس الصفوف فاضية في كلهم","الأعمدة دي مكررة","لازم نحذف الأعمدة"],correct:1,part:"p9",why:"same null % → most likely the same rows are empty in all of them."},
 {text:"ليه الداتا أكبر في الرامات من الديسك؟",opts:["Pandas بيكرر الصفوف","Parquet مضغوط على الديسك ومش مضغوط في الرامات","الرامات أبطأ","الديسك بيحذف الأعمدة"],correct:1,part:"p10",why:"Parquet on disk is compressed; in RAM it is not."},
 {text:"أنهي عمود أخد أكتر رامات على فبراير رغم إن فيه قيمتين بس؟",opts:["VendorID","fare_amount","store_and_fwd_flag","PULocationID"],correct:2,part:"p10",why:"store_and_fwd_flag: 29.9 MB لأنه string. الـ int32 أخدوا 13.4 MB."},
 {text:"groupby في الـ lab تعقيده:",opts:["O(1)","O(log n)","O(n)","O(n²)"],correct:2,part:"p11",why:"read, filter, sum, isnull, groupby: O(n), one pass over the rows."},
 {text:"في تجربة Stage 6، الخطوط طلعت قريبة من مستقيمة. ده معناه:",opts:["الوقت ثابت","ضعف الداتا ≈ ضعف الوقت والرامات (O(n))","الوقت بيقل مع الداتا","O(n²)"],correct:1,part:"p12",why:"double the data ≈ double the time and memory (O(n))."},
 {text:"الـ safety check في التجربة بيعمل إيه؟",opts:["بيضغط الداتا","بيوقف قبل ما الرامات تخلص","بيحذف الصفوف الغلط","بيشغّل Spark"],correct:1,part:"p12",why:"stop before the computer runs out of memory: available < ram_mb × k × 3."},
 {text:"في Scale-Out، الوقت لكل node تقريباً:",opts:["n","n × p","n / p (+ communication cost)","p / n"],correct:2,part:"p13",why:"time ≈ n / p per node (+ communication cost)."},
 {text:"\"data does not fit on one machine\" حلها في جدول الـ lab:",opts:["Spark","MapReduce","HDFS","Pandas"],correct:2,part:"p13",why:"HDFS: distributed storage (Lab 04)."}],
en:[
 {text:"One month of taxi data holds about:",opts:["30 thousand trips","300 thousand trips","3 million trips","300 million trips"],correct:2,part:"p1",why:"One month ≈ 3 million trips (February: 3,514,289)."},
 {text:"RAM access latency according to the lab's chart:",opts:["0.5 – 1 ns","80 – 120 ns","20 – 100 μs","5 – 10 ms"],correct:1,part:"p3",why:"L1 0.5–1 ns · RAM 80–120 ns · SSD 20–100 μs · HDD 5–10 ms."},
 {text:"\"Reading less (fewer columns, better formats) is the ___ optimization in Big Data\":",opts:["last","first","least important","only"],correct:1,part:"p4",why:"Stage 1 takeaway: the first optimization."},
 {text:"PULocationID is stored as int. It means:",opts:["Trip distance","The pickup zone number (1–265)","Number of passengers","Trip price"],correct:1,part:"p5",why:"Pickup zone (1–265): a code, not a quantity."},
 {text:"On February, the minimum fare_amount is:",opts:["0","−997","2.5","−95"],correct:1,part:"p7",why:"Min fare −997.00, and 57,568 trips have a negative fare."},
 {text:"Cardinality means:",opts:["The number of rows","The number of distinct values in a column","The share of missing values","A column's size in RAM"],correct:1,part:"p8",why:"Cardinality = number of distinct values in a column."},
 {text:"Five columns are null at exactly 11.63%. The most likely conclusion:",opts:["Coincidence","The same rows are probably empty in all of them","Those columns are duplicates","The columns must be dropped"],correct:1,part:"p9",why:"Same null % → most likely the same rows are empty in all of them."},
 {text:"Why is the data bigger in RAM than on disk?",opts:["Pandas duplicates rows","Parquet is compressed on disk and not in RAM","RAM is slower","The disk drops columns"],correct:1,part:"p10",why:"Parquet on disk is compressed; in RAM it is not."},
 {text:"On February, which column used the most RAM despite having only two values?",opts:["VendorID","fare_amount","store_and_fwd_flag","PULocationID"],correct:2,part:"p10",why:"store_and_fwd_flag: 29.9 MB because it's a string. The int32 columns took 13.4 MB."},
 {text:"In the lab, groupby has complexity:",opts:["O(1)","O(log n)","O(n)","O(n²)"],correct:2,part:"p11",why:"read, filter, sum, isnull, groupby: O(n), one pass over the rows."},
 {text:"In Stage 6's experiment, the lines came out nearly straight. That means:",opts:["Time is constant","Double the data ≈ double the time and memory (O(n))","Time falls as data grows","O(n²)"],correct:1,part:"p12",why:"Double the data ≈ double the time and memory (O(n))."},
 {text:"What does the experiment's safety check do?",opts:["Compresses the data","Stops before RAM runs out","Deletes wrong rows","Starts Spark"],correct:1,part:"p12",why:"Stop before the computer runs out of memory: available < ram_mb × k × 3."},
 {text:"In scale-out, the time per node is about:",opts:["n","n × p","n / p (+ communication cost)","p / n"],correct:2,part:"p13",why:"Time ≈ n / p per node (+ communication cost)."},
 {text:"In the lab's table, the answer to \"data does not fit on one machine\" is:",opts:["Spark","MapReduce","HDFS","Pandas"],correct:2,part:"p13",why:"HDFS: distributed storage (Lab 04)."}]
},

keyPoints:{
ar:[
 "الهدف: تقيس بنفسك إمتى جهاز واحد بيفشل. شهر تاكسي ≈ 3 مليون رحلة، 19 عمود.",
 "الديسك أبطأ من الرامات بمئات لآلاف المرات. Parquet columnar: اقرا الأعمدة اللي محتاجها بس (أول تحسين).",
 "Data type ≠ meaning: payment_type و PULocationID و RatecodeID أكواد.",
 "الداتا الرسمية فيها غلط: تواريخ 2002، أجرة −997، مسافة 270,766 ميل (Veracity). بص على الـ median مش الـ mean بس.",
 "Cardinality = عدد القيم المختلفة. Low = categories للتجميع، High = زي ID.",
 "Null بنفس النسبة = نفس الصفوف. البقشيش الكاش صفر لأنه مش متسجل.",
 "الرامات ≈ 8× الديسك (56 MB ← 472 MB). 0.13 GB لكل مليون صف، فمليار صف ≈ 131 GB.",
 "O(n): read/filter/sum/groupby · O(n log n): sort. الحل Scale-Out: HDFS (Lab 04) · MapReduce (Lab 05) · Spark (Lab 07)."],
en:[
 "The goal: measure for yourself when one machine fails. One taxi month ≈ 3 million trips, 19 columns.",
 "Disk is hundreds to thousands of times slower than RAM. Parquet is columnar: read only the columns you need (the first optimisation).",
 "Data type ≠ meaning: payment_type, PULocationID and RatecodeID are codes.",
 "Official data has errors: 2002 dates, a −997 fare, a 270,766-mile trip (Veracity). Look at the median, not just the mean.",
 "Cardinality = number of distinct values. Low = categories for grouping; high = like an ID.",
 "Nulls at the same rate = the same rows. Cash tips are zero because they aren't recorded.",
 "RAM ≈ 8× disk (56 MB → 472 MB). 0.13 GB per million rows, so a billion rows ≈ 131 GB.",
 "O(n): read/filter/sum/groupby · O(n log n): sort. The answer is scale-out: HDFS (Lab 04) · MapReduce (Lab 05) · Spark (Lab 07)."]
},

glossary:[
 ["EDA","استكشاف الداتا قبل التحليل","Exploratory Data Analysis: exploring data before analysis"],
 ["Profiling","وصف الداتاسيت: حجمها، أنواعها، القيم الناقصة، الرامات","Describing a dataset: size, types, missing values, memory"],
 ["Parquet","صيغة ملفات columnar مضغوطة، بتقرا أعمدة معينة بس","A compressed columnar file format that can read only some columns"],
 ["Ingestion","نقل الداتا من الديسك للرامات","Moving data from disk into RAM"],
 ["Latency","زمن الوصول للداتا","Time to access data"],
 ["Shape","عدد الصفوف × عدد الأعمدة","Rows × columns"],
 ["dtype","نوع الداتا في العمود","A column's data type"],
 ["Cardinality","عدد القيم المختلفة في العمود","The number of distinct values in a column"],
 ["Sparsity","قد إيه الداتا فيها قيم ناقصة","How much of the data is missing"],
 ["Memory footprint","الرامات اللي الداتا بتاخدها","How much RAM the data occupies"],
 ["Big-O","وصف إزاي الشغل بيكبر مع حجم الداتا n","How work grows with input size n"],
 ["Scale-up / Scale-out","جهاز أكبر / أجهزة أكتر","A bigger machine / more machines"],
 ["Shared-Nothing","كل node ليها CPU ورامات وديسك خاص بيها","Each node has its own CPU, RAM and disk"],
 ["psutil","مكتبة Python بتقرا موارد الجهاز زي الرامات","A Python library that reads system resources such as RAM"]
],

tables:[
 {title:{ar:"أرقام فبراير 2024 (اتقاست فعلاً)",en:"February 2024 numbers (actually measured)"},head:{ar:["المقياس","القيمة"],en:["Measure","Value"]},
  rows:[[{ar:"الصفوف × الأعمدة",en:"Rows × columns"},"3,514,289 × 19"],[{ar:"على الديسك ← في الرامات",en:"On disk → in RAM"},"56 MB → 472 MB (8.4×)"],[{ar:"تحميل كل الأعمدة / عمودين",en:"Load all columns / two columns"},"≈1.4 s / ≈0.06 s"],[{ar:"أجرة بالسالب",en:"Negative fares"},"57,568"],[{ar:"null في 5 أعمدة",en:"Nulls in 5 columns"},"11.63%"],[{ar:"رامات لكل مليون صف",en:"RAM per million rows"},"≈0.13 GB"]]},
 {title:{ar:"تعقيد العمليات",en:"Operation complexity"},head:{ar:["العملية","Big-O"],en:["Operation","Big-O"]},en:[1],
  rows:[["dtype lookup","O(1)"],["read, filter, sum, isnull, groupby","O(n)"],["sort_values, rank","O(n log n)"],["pairwise comparison","O(n²)"],[{ar:"رامات الـ DataFrame",en:"DataFrame memory"},"O(n)"]]}
]
};
