/* Big Data · Section 3 (Lab 3) · Apache Spark Fundamentals: RDDs and DataFrames with PySpark
   Source: "Section 3/Lab 3.pptx" (14-slide code walkthrough) + "Section 3/Lab_3.ipynb" (outputs). */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ Lab بيغطي إيه، والـ Setup",
 idea:"3 أجزاء: Setup (SparkSession و SparkContext)، RDDs (إنشاء، transformations، actions، إحصاءات)، و DataFrames (JSON، schemas، وعمليات الأعمدة والصفوف). والهدف: تفهم إزاي Spark بيوصف الشغل lazy وبعدين ينفذه على cluster.",
 body:`<table><tr><th>#</th><th>الجزء</th><th>بيغطي</th></tr>
 <tr><td>1</td><td>Setup</td><td>Install PySpark and create the SparkSession and SparkContext.</td></tr>
 <tr><td>2</td><td>RDDs</td><td>Create RDDs, apply transformations, trigger actions and compute statistics.</td></tr>
 <tr><td>3</td><td>DataFrames</td><td>Read JSON, define schemas, then select, filter, add, rename, drop and sort.</td></tr></table>
 <p><strong>Goal</strong>: understand how Spark describes work <strong>lazily</strong> and then runs it across a cluster.</p>
 <pre><code>pip install pyspark
import pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()
sc = spark.sparkContext</code></pre>
 <table><tr><th></th><th>دوره</th></tr>
 <tr><td class="en">SparkSession</td><td>The unified entry point for DataFrames and SQL.</td></tr>
 <tr><td class="en">SparkContext</td><td>The entry point for the low-level RDD API, taken from the session.</td></tr></table>
 <p>والـ notebook بيبدأ برفع ملفين على Colab بـ <code>files.upload()</code>: <code>2015-summary.json</code> و <code>example2.txt</code>.</p>
 <h3>Important Terms</h3>
 <table><tr><th>Term</th><th>Definition</th></tr>
 <tr><td class="en">RDD</td><td>Resilient Distributed Dataset</td></tr>
 <tr><td class="en">Transformation</td><td>Spark operation that produces an RDD</td></tr>
 <tr><td class="en">Action</td><td>Spark operation that produces a local object (يرجّع نتيجة للـ Driver)</td></tr></table>`,
 example:"SparkSession زي مفتاح العربية: بيشغّل كل حاجة (الـ DataFrames والـ SQL). و sc = spark.sparkContext زي إنك تفتح كبوت نفس العربية عشان توصل للموتور مباشرة (RDDs).",
 mistake:"إنك تعمل SparkContext() جديد بعد ما عملت SparkSession. الـ Lab ده بياخد الـ sc من الـ session (spark.sparkContext) بدل ما يعمل واحد تاني، لأن Spark مش بيسمح بـ context تاني شغال.",
 linkback:"نفس Setup الـ Section 2. والجديد هنا: actions إحصائية، و wide transformations زي join و distinct، والـ DataFrame API بالتفصيل.",
 q:{text:"في الـ Lab ده، الـ SparkContext بيتجاب منين؟",opts:["SparkContext() جديد","من الـ session: spark.sparkContext","من HDFS","من Colab"],correct:1,why:"SparkContext: the entry point for the low-level RDD API, taken from the session."}},

{id:"p2",title:"إنشاء RDDs و reduce",
 idea:"طريقتين: parallelize لـ list في الـ Driver، أو textFile لملف من أي storage بيدعمه Hadoop. و reduce(f) action بتجمع كل العناصر في قيمة واحدة.",
 body:`<p>فيه طريقتين لإنشاء RDDs: <strong>parallelizing</strong> collection موجودة في الـ driver program، أو <strong>referencing a dataset</strong> في storage خارجي (shared filesystem، HDFS، HBase، أو أي مصدر بيدعم Hadoop InputFormat).</p>
 <table><tr><th>Call</th><th>What it does</th></tr>
 <tr><td><code>sc.parallelize(list)</code></td><td>RDD from a Python list</td></tr>
 <tr><td><code>sc.textFile(path)</code></td><td>RDD of lines from a file</td></tr>
 <tr><td><code>collect()</code></td><td>All items to the driver</td></tr>
 <tr><td><code>count()</code> / <code>first()</code></td><td>Size / first element</td></tr>
 <tr><td><code>reduce(f)</code></td><td>Combine all elements</td></tr></table>
 <pre><code>data = [1,2,3,4,5]
rdd = sc.parallelize(data)
rdd.collect()                    # [1, 2, 3, 4, 5]
rdd.reduce(lambda a,b: a+b)      # 15</code></pre>
 <p><code>reduce(lambda a,b: a+b)</code> بتاخد عنصرين وتجمعهم، وتكرر لحد ما يفضل رقم واحد: ((((1+2)+3)+4)+5) = 15.</p>
 <p>PySpark يقدر يعمل datasets موزعة من أي storage بيدعمه Hadoop: local file system، HDFS، Cassandra، HBase، Amazon S3، إلخ. وبيدعم text files و SequenceFiles وأي Hadoop InputFormat.</p>`,
 example:"reduce زي عدّ فلوس الخزنة: بتاخد ورقتين، تجمعهم، تاخد الناتج مع الورقة اللي بعدها، وهكذا لحد ما يطلع إجمالي واحد. وفي Spark كل partition بيعدّ لوحده وبعدين النتايج بتتجمع.",
 mistake:"افتكار إن reduce transformation. reduce هي action: بترجّع قيمة واحدة (15) للـ Driver، مش RDD جديد. وده الفرق عن map اللي بترجع RDD.",
 linkback:"reduce هي نفس فكرة Reduce في MapReduce (Lecture −1 و Lecture 04): تجميع النتايج في نتيجة واحدة.",
 q:{text:"sc.parallelize([1,2,3,4,5]).reduce(lambda a,b: a*b) هيطلع:",opts:["15","5","120","[1,2,6,24,120]"],correct:2,why:"reduce بتجمع العناصر بالدالة: 1×2×3×4×5 = 120. (مع a+b طلعت 15.) وبترجع قيمة واحدة مش list."}},

{id:"p3",title:"RDD من ملف: count و first و filter",
 idea:"textFile بيعمل RDD كل عنصر فيه سطر. count() بيرجع عدد العناصر، و first() أول عنصر، والاتنين actions. و filter (narrow) بيحتفظ بالعناصر اللي الشرط بتاعها true بس.",
 body:`<pre><code>rdd1 = sc.textFile("/content/example2.txt")
rdd1.collect()           # ['first ', 'second line', 'the third line', 'then a fourth line']
rdd1.getNumPartitions()  # 2
rdd1.count()             # 4
rdd1.first()             # 'first '</code></pre>
 <p>لاحظ إن <code>'first '</code> فيها مسافة في الآخر: Spark بيرجع السطر زي ما هو في الملف بالظبط.</p>
 <h3>Filter</h3>
 <p><strong>Transformation / Narrow</strong>: Return a new RDD containing only the elements that satisfy a predicate.</p>
 <pre><code>rdd2 = rdd1.filter(lambda line: 'second' in line)
rdd2            # PythonRDD[6] ... (لسه مفيش داتا)
rdd2.collect()  # ['second line']
rdd3 = rdd1.filter(lambda line: 'third' in line)
rdd3.collect()  # ['the third line']</code></pre>`,
 example:"filter زي إنك تدوّر في رسايل الموبايل على كلمة \"ميعاد\": بيطلعلك الرسايل اللي فيها الكلمة بس، والرسايل الأصلية كلها لسه موجودة زي ما هي.",
 mistake:"افتكار إن count() بيعدّ الكلمات. على RDD من textFile، كل عنصر = سطر، فـ count() = عدد السطور (4)، مش عدد الكلمات (10). عشان تعدّ الكلمات محتاج flatMap الأول.",
 linkback:"نفس ملف example2.txt اللي استخدمناه في Section 2 مع map و flatMap.",
 q:{text:"rdd1 من textFile فيه 4 سطور. rdd1.filter(lambda l: 'line' in l).count() هيطلع:",opts:["4","3","1","10"],correct:1,why:"'second line' و 'the third line' و 'then a fourth line' فيهم line، و 'first ' لأ: 3."}},

{id:"p4",title:"map و filter على أرقام",
 idea:"map بتطبّق دالة على كل عنصر وترجّع output واحد لكل input. filter بتحتفظ بالعناصر اللي الشرط بتاعها true بس. الاتنين narrow.",
 body:`<pre><code>rdd = sc.parallelize(list(range(8)))
rdd.collect()                              # [0, 1, 2, 3, 4, 5, 6, 7]
rdd.map(lambda x: x ** 2).collect()        # [0, 1, 4, 9, 16, 25, 36, 49]
rdd.filter(lambda x: x % 2 == 0).collect() # [0, 2, 4, 6]</code></pre>
 <table><tr><th></th><th>بيعمل إيه</th><th>عدد العناصر</th></tr>
 <tr><td class="en">map</td><td>Applies a function to every element and returns one output per input.</td><td>نفس العدد (8 ← 8)</td></tr>
 <tr><td class="en">filter</td><td>Keeps only the elements for which the predicate is true.</td><td>أقل أو نفس العدد (8 ← 4)</td></tr></table>
 <h3>جدول الـ Transformations في الـ notebook</h3>
 <table><tr><th>Transformation Example</th><th>Result</th></tr>
 <tr><td><code>filter(lambda x: x % 2 == 0)</code></td><td>Discard non-even elements</td></tr>
 <tr><td><code>map(lambda x: x * 2)</code></td><td>Multiply each RDD element by 2</td></tr>
 <tr><td><code>map(lambda x: x.split())</code></td><td>Split each string into words</td></tr>
 <tr><td><code>flatMap(lambda x: x.split())</code></td><td>Split each string into words and flatten sequence</td></tr>
 <tr><td><code>distinct()</code></td><td>Remove duplicates in RDD</td></tr></table>`,
 example:"map زي ماكينة تعبئة: كل زجاجة داخلة بتطلع مقفولة (نفس العدد). filter زي مراقب جودة: بيشيل الزجاجات المكسورة ويعدّي السليمة بس (عدد أقل).",
 mistake:"الخلط بين filter(lambda x: x % 2 == 0) و map(lambda x: x % 2 == 0). الـ filter بيرجع [0, 2, 4, 6] (الأرقام الزوجية). الـ map بيرجع [True, False, True, False...] (نتيجة الشرط لكل رقم).",
 linkback:"ده تطبيق تاني لـ narrow transformations من Section 2: كل عنصر بيتعالج في الـ partition بتاعه.",
 q:{text:"sc.parallelize(range(8)).map(lambda x: x % 2 == 0).collect() هيطلع:",opts:["[0, 2, 4, 6]","[True, False, True, False, True, False, True, False]","[1, 3, 5, 7]","4"],correct:1,why:"map بترجع output لكل input: نتيجة الشرط (True/False) لكل رقم. لو عايز الأرقام الزوجية نفسها، filter."}},

{id:"p5",title:"Lazy، و Narrow مقابل Wide، و Actions",
 idea:"الـ transformations بتبني plan بس، ومفيش حاجة بتشتغل لحد action زي collect(). Narrow (map، filter، flatMap): كل partition لـ partition. Wide (groupBy، join، distinct): shuffle بين الـ partitions.",
 body:`<table><tr><th></th><th>المعنى</th><th>أمثلة</th></tr>
 <tr><td><strong>Lazy evaluation</strong></td><td>Transformations only build a plan. Nothing runs until an action such as <code>collect()</code> is called.</td><td>—</td></tr>
 <tr><td><strong>Narrow</strong></td><td>Each input partition feeds one output partition.</td><td><code>map</code>، <code>filter</code>، <code>flatMap</code></td></tr>
 <tr><td><strong>Wide</strong></td><td>Partitions are <strong>shuffled</strong> across the cluster.</td><td><code>groupBy</code>، <code>join</code>، <code>distinct</code></td></tr></table>
 <pre><code>rdd1.map(lambda line: line.split())      # list of lists
rdd1.flatMap(lambda line: line.split())  # one flat list of words</code></pre>
 <p>الاتنين narrow: <code>map</code> بيرجّع list لكل سطر (4 lists)، و<code>flatMap</code> بيفرد الكلمات في list واحدة.</p>
 <p>من الـ notebook: في Spark الـ core data structures <strong>immutable</strong>، يعني مينفعش تتغير بعد ما تتعمل. عشان \"تغيّر\" DataFrame، بتدّي Spark تعليمات تحوّل اللي عندك للي انت عايزه، والتعليمات دي هي الـ transformations.</p>
 <h3>RDD Actions</h3>
 <p>Once you have your 'recipe' of transformations ready, you execute them by calling an action. Actions بتخلي Spark يحسب ويرجّع النتيجة للـ driver.</p>
 <table><tr><th>Action</th><th>Result</th></tr>
 <tr><td><code>collect()</code></td><td>Convert RDD to in-memory list</td></tr>
 <tr><td><code>take(3)</code></td><td>First 3 elements of RDD</td></tr>
 <tr><td><code>sum()</code></td><td>Find element sum (assumes numeric elements)</td></tr>
 <tr><td><code>mean()</code></td><td>Find element mean (assumes numeric elements)</td></tr>
 <tr><td><code>stdev()</code></td><td>Find element deviation (assumes numeric elements)</td></tr></table>
 <h3>Narrow ولا Wide؟</h3>
 <div class="drill" data-drill="nw"></div>`,
 example:"الـ recipe (الوصفة) هي الـ transformations: \"قطّع، اقلي، ضيف ملح\". مفيش أكل بيتعمل لحد ما حد يقول \"اطبخ\" (action). وكلمة recipe دي من الـ notebook نفسه.",
 mistake:"افتكار إن distinct narrow عشان مجرد \"شيل المكرر\". عشان تعرف إن رقم 5 مكرر، لازم تشوف كل الـ 5s اللي في كل الـ partitions، يعني لازم shuffle. عشان كده distinct wide.",
 linkback:"نفس تقسيمة Section 2 (filter narrow و groupBy wide)، والجديد هنا join و distinct كـ wide.",
 q:{text:"أنهي واحدة من دول wide transformation؟",opts:["map","filter","flatMap","distinct"],correct:3,why:"Narrow: map، filter، flatMap · Wide: groupBy، join، distinct."}},

{id:"p6",title:"groupBy",
 idea:"groupBy (wide) بيعمل أزواج: المفتاح هو ناتج الدالة، والقيمة كل العناصر اللي طلعت نفس المفتاح. والقيمة بتطلع ResultIterable، فلازم تحولها list عشان تشوفها.",
 body:`<p><strong>Transformation / Wide</strong>: Group the data in the original RDD. Create pairs where the key is the output of a user function, and the value is all items for which the function yields this key.</p>
 <pre><code>data = ['John','Fred','Anna','James','Frank']
rdd = sc.parallelize(data)
rdd2 = rdd.groupBy(lambda w: w[0])     # group by first letter
rdd2.collect()
# [('J', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;),
#  ('F', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;),
#  ('A', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;)]

rdd2_lst = rdd2.collect()
[(k, list(v)) for (k, v) in rdd2_lst]
# [('J', ['John', 'James']), ('F', ['Fred', 'Frank']), ('A', ['Anna'])]</code></pre>
 <p>لاحظ: <code>collect()</code> لوحده رجّع <code>ResultIterable</code> (object مش list). عشان تشوف الأسماء، بتعدّي على النتيجة بـ Python وتعمل <code>list(v)</code>.</p>`,
 example:"زي فرز كشكول الحضور بأول حرف من الاسم: J فيها John و James، F فيها Fred و Frank، A فيها Anna. ولو الأسماء على 5 أجهزة، لازم كل اسم يبدأ بـ J يتنقل لنفس المكان (shuffle).",
 mistake:"توقّع إن groupBy(...).collect() هيطبع الأسماء على طول. بيطبع ResultIterable at 0x...، ودي مش غلطة. الحل [(k, list(v)) for (k, v) in ...]. وكمان ترتيب المجموعات ممكن يختلف من تشغيل لتشغيل.",
 linkback:"groupBy هنا هو نفس groupBy(\"Dept\") في Section 2: wide لأن العناصر اللي ليها نفس المفتاح لازم تتجمع في مكان واحد.",
 q:{text:"sc.parallelize(['Ali','Amr','Omar']).groupBy(lambda w: w[0]) هيعمل كام مجموعة؟",opts:["1","2: A و O","3","0"],correct:1,why:"المفتاح أول حرف: 'A' (Ali و Amr) و 'O' (Omar). يعني مجموعتين."}},

{id:"p7",title:"join و distinct",
 idea:"join (wide) بيرجع كل الأزواج اللي ليها نفس المفتاح في الـ RDDs الاتنين. distinct (wide) بيشيل المكرر. وترتيب الناتج ممكن يتغير لأن فيه shuffle.",
 body:`<h3>Join</h3>
 <p><strong>Transformation / Wide</strong>: Return a new RDD containing all pairs of elements having the same key in the original RDDs.</p>
 <pre><code>rdd1 = sc.parallelize([("a", 1), ("b", 2)])
rdd2 = sc.parallelize([("a", 3), ("a", 4), ("b", 5)])
rdd1.join(rdd2).collect()
# [('b', (2, 5)), ('a', (1, 3)), ('a', (1, 4))]</code></pre>
 <p>"a" في rdd1 قيمتها 1، وفي rdd2 ليها قيمتين (3 و 4)، فبيطلع زوجين: (1, 3) و (1, 4). و "b": (2, 5).</p>
 <h3>Distinct</h3>
 <p><strong>Transformation / Wide</strong>: Return a new RDD containing distinct items from the original RDD (omitting all duplicates).</p>
 <pre><code>rdd_dis = sc.parallelize([1,2,3,3,4,5,10,5,5,5,2,2,2])
rdd_dis.distinct().collect()
# [2, 4, 10, 1, 3, 5]</code></pre>
 <p>والسلايد بيدّي مثال أصغر: <code>[1, 2, 3, 3, 4, 5, 5, 2]</code> becomes <code>[1, 2, 3, 4, 5]</code>.</p>
 <div class="box idea">All three (groupBy، join، distinct) are wide transformations, so Spark shuffles data between partitions. <strong>Output order may vary.</strong></div>`,
 example:"join زي إنك عندك كشف أسماء الطلبة بالـ ID (rdd1) وكشف درجات بالـ ID (rdd2). الـ join بيحط اسم كل طالب جنب درجاته. ولو الطالب ليه درجتين (مادتين)، اسمه هيطلع مرتين.",
 mistake:"توقّع إن distinct هيرجع [1, 2, 3, 4, 5, 10] مترتبة. الناتج في الـ notebook [2, 4, 10, 1, 3, 5] لأن الـ shuffle بيلخبط الترتيب. لو عايزه مترتب لازم sortBy بعده.",
 linkback:"الـ join هنا بالمفتاح هو نفس فكرة الـ JOIN في SQL، واللي Lecture 00 قالت إنه بيبقى مشكلة على مليارات الصفوف في RDBMS.",
 q:{text:"rdd1 = [(\"a\",1)] و rdd2 = [(\"a\",3),(\"a\",4)]. rdd1.join(rdd2).count() هيطلع:",opts:["1","2","3","0"],correct:1,why:"\"a\" في rdd1 بيتقابل مع قيمتين في rdd2: ('a',(1,3)) و ('a',(1,4))، يعني 2."}},

{id:"p8",title:"Actions رقمية على RDD",
 idea:"max و min و sum و mean و variance و stdev كلهم actions بترجّع رقم للـ Driver. على 0..7: max 7، min 0، sum 28، mean 3.5، variance 5.25، stdev ≈ 2.29.",
 body:`<p><strong>Action / To Driver</strong>: Compute the respective function (maximum value, minimum value, sum, mean, variance, or standard deviation) from a numeric RDD.</p>
 <pre><code>rdd_num = sc.parallelize(list(range(8)))
print('Max: ', rdd_num.max())
print('Min: ', rdd_num.min())
print('Sum: ', rdd_num.sum())
print('Mean: ', rdd_num.mean())
print('Variance: ', rdd_num.variance())
print('Stdev: ', rdd_num.stdev())</code></pre>
 <table><tr><th>Action</th><th>Result for 0..7</th></tr>
 <tr><td><code>max()</code></td><td>7</td></tr>
 <tr><td><code>min()</code></td><td>0</td></tr>
 <tr><td><code>sum()</code></td><td>28</td></tr>
 <tr><td><code>mean()</code></td><td>3.5</td></tr>
 <tr><td><code>variance()</code></td><td>5.25</td></tr>
 <tr><td><code>stdev()</code></td><td>2.29128784747792</td></tr></table>
 <p><strong>(شرح إضافي مش من السلايد)</strong> ليه الـ variance = 5.25؟ الانحرافات عن 3.5 تربيعها: 12.25 + 6.25 + 2.25 + 0.25 + 0.25 + 2.25 + 6.25 + 12.25 = 42، و 42 ÷ 8 = 5.25. يعني <code>variance()</code> في PySpark بيقسم على <strong>n</strong> (population variance). والـ stdev = √5.25 ≈ 2.29.</p>`,
 example:"لو عندك درجات 8 طلبة من 0 لـ 7، الـ mean 3.5 هو الدرجة \"العادية\"، والـ stdev 2.29 معناها إن الدرجات بعيدة عن المتوسط بحوالي درجتين في المتوسط.",
 mistake:"(شرح إضافي) حساب الـ variance بالقسمة على n−1 (sample variance) هيطلّع 42 ÷ 7 = 6.0، مش 5.25. PySpark variance() و stdev() بيقسموا على n. لو محتاج sample فيه sampleVariance() و sampleStdev().",
 linkback:"نفس الإحصاءات اللي describe() طلّعها في Lab 01 (mean و std و min و max)، بس هنا محسوبة بشكل موزع على partitions.",
 q:{text:"sc.parallelize([2, 4, 6]).mean() هيطلع:",opts:["12","4.0","6","3"],correct:1,why:"(2 + 4 + 6) ÷ 3 = 4.0. و sum() كان هيطلع 12."}},

{id:"p9",title:"DataFrames من JSON، و show",
 idea:"spark.read.json() بيعمل DataFrame من ملف JSON. show() بيطبع أول 20 صف كجدول، و show(5) أول 5.",
 body:`<pre><code>spark_df = spark.read.json("/content/2015-summary.json")
# (another way)
# spark_df = spark.read.format("json").load("/content/2015-summary.json")
spark_df.show(5)</code></pre>
 <pre><code>+-----------------+-------------------+-----+
|DEST_COUNTRY_NAME|ORIGIN_COUNTRY_NAME|count|
+-----------------+-------------------+-----+
|    United States|            Romania|   15|
|    United States|            Croatia|    1|
|    United States|            Ireland|  344|
|            Egypt|      United States|   15|
|    United States|              India|   62|
+-----------------+-------------------+-----+
only showing top 5 rows</code></pre>
 <p>ده نفس داتا الرحلات بتاعة Section 2 بس بصيغة JSON. و<code>show()</code> من غير رقم بيطبع 20 صف، وبيقصّ الأسماء الطويلة (<code>Turks and Caicos ...</code>).</p>`,
 example:"read.json و read.csv زي إنك تفتح نفس الكتاب بلغتين: المحتوى واحد (رحلات 2015)، والشكل مختلف. Spark بيقرا الاتنين ويطلّع نفس الـ DataFrame.",
 mistake:"افتكار إن show() بيقصّ الداتا نفسها. show() بيقصّ <strong>العرض</strong> بس (أول 20 صف، والنص الطويل بـ ...). الداتا كاملة في الـ DataFrame زي ما هي.",
 linkback:"نفس الـ flight data من Section 2 (2015-summary.csv) وبنفس الأعمدة: DEST_COUNTRY_NAME و ORIGIN_COUNTRY_NAME و count.",
 q:{text:"spark_df.show() من غير رقم بيعرض:",opts:["كل الصفوف","أول 20 صف","أول 5 صفوف","صف واحد"],correct:1,why:"show() بيعرض 20 صف (only showing top 20 rows)، و show(5) بيعرض 5."}},

{id:"p10",title:"جمع الصفوف للـ Driver",
 idea:"show و take و limit().collect() و first() رخاص. collect() بيجيب كل الصفوف لجهاز واحد، فهو الأغلى: استخدمه على نتايج صغيرة بس.",
 body:`<table><tr><th>Method</th><th>What it returns</th><th>Cost</th></tr>
 <tr><td><code>show(5)</code></td><td>Prints 5 rows as a table</td><td>Low</td></tr>
 <tr><td><code>take(5)</code></td><td>First 5 rows as a list</td><td>Low</td></tr>
 <tr><td><code>limit(5).collect()</code></td><td>Restricts first, then collects</td><td>Low</td></tr>
 <tr><td><code>first()</code></td><td>The first Row</td><td>Low</td></tr>
 <tr><td><code>collect()</code></td><td>Every row in the DataFrame</td><td><strong>Highest</strong></td></tr></table>
 <div class="box mistake">collect() moves all the data to one machine, so use it only on small results.</div>
 <pre><code>spark_df.collect()        # the most expensive operation: all 256 rows
spark_df.collect()[0]     # Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15)
spark_df.collect()[0][2]  # 15
spark_df.limit(5).collect()
spark_df.take(5)          # works with an Integer count, selects the first N rows
spark_df.first()          # Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15)</code></pre>
 <p>الفرق: <code>show</code> <strong>بيطبع</strong> (مش بيرجّع حاجة تستخدمها)، و<code>take</code> و<code>collect</code> <strong>بيرجّعوا</strong> list من Row objects تقدر تشتغل عليها بـ Python.</p>`,
 example:"collect()[0][2] زي إنك تطلب كل ملفات الأرشيف لمكتبك عشان تقرا رقم واحد من أول ملف. شغال، بس ليه؟ first()[2] أو take(1) بيجيبوا نفس الرقم من غير ما تنقل الأرشيف كله.",
 mistake:"افتكار إن limit(5).collect() زي collect()[:5]. limit(5) بيقيّد في Spark الأول فبيجيب 5 بس (Low cost). collect()[:5] بيجيب كل الصفوف للـ Driver وبعدين Python بياخد 5 (Highest cost).",
 linkback:"نفس تحذير Section 2: Use collect() on small data; use take(n) on big data، لأن الـ Driver جهاز واحد.",
 q:{text:"أنهي طريقة الأغلى (Highest cost)؟",opts:["show(5)","take(5)","limit(5).collect()","collect()"],correct:3,why:"collect() moves all the data to one machine. الباقي Low cost."}},

{id:"p11",title:"الـ Schemas: schema-on-read ولا صريحة",
 idea:"الـ schema بتحدد أسماء الأعمدة وأنواعها. يا إما تسيب مصدر الداتا يحددها (schema-on-read)، يا إما تكتبها بنفسك بـ StructType و StructField (الاسم، النوع، nullable).",
 body:`<p>A schema defines the column names and types of a DataFrame. We can either let a data source define the schema (called <strong>schema-on-read</strong>) or we can define it <strong>explicitly</strong> ourselves.</p>
 <pre><code>spark_df.printSchema()
root
 |-- DEST_COUNTRY_NAME: string (nullable = true)
 |-- ORIGIN_COUNTRY_NAME: string (nullable = true)
 |-- count: long (nullable = true)</code></pre>
 <h3>Explicit schema</h3>
 <pre><code>from pyspark.sql.types import *
testSchema = StructType([
    StructField("DEST_COUNTRY_NAME", StringType(), True),
    StructField("ORIGIN_COUNTRY_NAME", StringType(), True),
    StructField("count", LongType(), False) ])
spark_df = spark.read.schema(testSchema).json("/content/2015-summary.json")</code></pre>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td>Schema-on-read</td><td>Spark infers column names and types.</td></tr>
 <tr><td>Explicit schema</td><td>Name, type and nullable flag per column: <code>StructField(name, type, nullable)</code>.</td></tr></table>
 <p>مثال أبسط في الـ notebook: <code>StructType([StructField('author', StringType(), False), StructField('pages', IntegerType(), True)])</code>.</p>`,
 example:"Schema-on-read زي إنك تستلم شحنة وتفتحها عشان تعرف فيها إيه. Explicit schema زي إنك تكتب للمورّد قبلها \"عايز 3 كراتين: الأول فيه كتب، التاني فيه أقلام، والتالت لازم ميبقاش فاضي\" (nullable = False).",
 mistake:"الخلط في الحرف التالت في StructField. StructField(\"count\", LongType(), False) معناها count <strong>مينفعش يبقى null</strong>. True = مسموح null. ولاحظ إن الـ schema اللي Spark استنتجها كانت count nullable = true.",
 linkback:"Schema-on-read هو نفس مفهوم Lecture 00 (Data First)، والـ explicit schema هي اللي Section 2 استخدمها عشان readStream (Schema must be specified).",
 q:{text:"StructField(\"pages\", IntegerType(), True). الـ True معناها:",opts:["العمود primary key","العمود ممكن يكون null (nullable)","العمود لازم يكون موجب","العمود مترتب"],correct:1,why:"StructField(name, type, nullable): التالت هو الـ nullable flag."}},

{id:"p12",title:"Rows وإنشاء DataFrame يدوي",
 idea:"Row = سجل واحد، و None فيه بتبقى null. وتقدر تعمل DataFrame من list of Rows + schema بـ spark.createDataFrame.",
 body:`<pre><code>from pyspark.sql import Row
myRow = Row("Hello", None, 1)
myRow[0]    # 'Hello'
myRow[2]    # 1

myManualSchema = StructType([
    StructField("some", StringType(), True),
    StructField("col", StringType(), True),
    StructField("names", LongType(), False) ])
myDf = spark.createDataFrame([myRow, myRow], myManualSchema)
myDf.show()</code></pre>
 <pre><code>+-----+----+-----+
| some| col|names|
+-----+----+-----+
|Hello|NULL|    1|
|Hello|NULL|    1|
+-----+----+-----+</code></pre>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td class="en">Row</td><td>A single record. <code>None</code> becomes a null value.</td></tr>
 <tr><td>Result</td><td>Two rows: Hello, null, 1. The schema fixes column names and types.</td></tr></table>
 <p>وبتوصل لعناصر الـ Row بالـ index زي tuple: <code>myRow[0]</code> = 'Hello'.</p>`,
 example:"Row زي استمارة واحدة: \"الاسم: Hello، العنوان: (فاضي)، العدد: 1\". و createDataFrame زي إنك تحط كذا استمارة في ملف واحد مع ورقة غلاف بتقول كل خانة اسمها إيه ونوعها إيه (الـ schema).",
 mistake:"افتكار إن None هيبوظ الـ DataFrame. None بيتحول null عادي (بيظهر NULL في show). المشكلة بس لو حطيت None في عمود nullable = False، زي عمود names هنا.",
 linkback:"الـ Row objects دي هي نفس اللي take() و collect() بيرجعوها: Row(DEST_COUNTRY_NAME='United States', ...).",
 q:{text:"Row(\"Hello\", None, 1)[1] قيمتها:",opts:["'Hello'","None (هتبقى null في الـ DataFrame)","1","error"],correct:1,why:"الـ index 1 هو العنصر التاني: None، و None becomes a null value."}},

{id:"p13",title:"select و selectExpr، والأعمدة والـ expressions",
 idea:"select بيختار أعمدة زي SELECT في SQL، و selectExpr بيقبل expressions كنص. وتقدر تشاور على العمود بـ expr أو col أو column (كلهم نفس الحاجة)، وتعمل alias بـ as أو .alias().",
 body:`<p>في SQL: <code>SELECT columnName * 10, otherColumn, someOtherCol as c FROM dataFrameTable</code>. و select بيعمل نفس الحاجة على DataFrame.</p>
 <pre><code>spark_df.select("DEST_COUNTRY_NAME").show(2)
spark_df.selectExpr("DEST_COUNTRY_NAME", "ORIGIN_COUNTRY_NAME").show(2)</code></pre>
 <h3>Columns and Expressions</h3>
 <pre><code>from pyspark.sql.functions import *
spark_df.select(expr("DEST_COUNTRY_NAME"),
                col("DEST_COUNTRY_NAME"),
                column("DEST_COUNTRY_NAME")).show(2)
# 3 أعمدة متطابقة: DEST_COUNTRY_NAME | DEST_COUNTRY_NAME | DEST_COUNTRY_NAME

spark_df.select(expr("DEST_COUNTRY_NAME as destination")).show(2)
spark_df.select(col("DEST_COUNTRY_NAME").alias("destination")).show(2)
# الاتنين: عمود واحد اسمه destination</code></pre>
 <table><tr><th></th><th>المعنى</th></tr>
 <tr><td>Interchangeable</td><td><code>expr</code>، <code>col</code> و <code>column</code> all refer to the same column.</td></tr>
 <tr><td>Aliasing</td><td>Use <code>"as"</code> inside <code>expr</code>، or <code>.alias()</code> on a column.</td></tr></table>`,
 example:"expr و col و column زي إنك تنادي صاحبك باسمه أو بلقبه أو \"يا هندسة\": نفس الشخص بيرد. و alias زي إنك تكتب له اسم مستعار على جروب الواتساب: الشخص نفسه، الاسم المعروض اتغير.",
 mistake:"افتكار إن alias بيغيّر اسم العمود في الـ DataFrame الأصلي. select(...alias(\"destination\")) بيرجّع DataFrame جديد فيه الاسم الجديد، و spark_df زي ما هو (immutable). لو عايز تغيّر الاسم بشكل دايم، withColumnRenamed.",
 linkback:"selectExpr و expr بيخلوك تكتب SQL جوه Python، وده نفس فكرة Hive (SQL على big data) من Lecture 04.",
 q:{text:"أنهي واحدة بتعمل عمود اسمه destination من DEST_COUNTRY_NAME؟",opts:["col(\"DEST_COUNTRY_NAME\").alias(\"destination\")","drop(\"destination\")","where(\"destination\")","distinct(\"destination\")"],correct:0,why:"Aliasing: .alias() on a column، أو \"as\" جوه expr."}},

{id:"p14",title:"فلترة الصفوف: where و filter",
 idea:"where و filter نفس الحاجة: بتعمل expression نتيجتها true أو false وتشيل الصفوف اللي false. والـ notebook بيستخدم where لأنه شبه SQL. وتقدر تسلسل كذا where.",
 body:`<p>عشان تفلتر صفوف، بتعمل expression نتيجتها true أو false، والصفوف اللي false بتتشال. فيه طريقتين: <code>where</code> أو <code>filter</code>، وهما بيعملوا نفس العملية وبياخدوا نفس الـ arguments مع الـ DataFrames.</p>
 <pre><code>spark_df.select('*').where('count &gt; 3000').show(10)</code></pre>
 <pre><code>+-----------------+-------------------+------+
|DEST_COUNTRY_NAME|ORIGIN_COUNTRY_NAME| count|
+-----------------+-------------------+------+
|           Mexico|      United States|  7140|
|    United States|      United States|370002|
|           Canada|      United States|  8399|
|    United States|             Mexico|  7187|
|    United States|             Canada|  8483|
+-----------------+-------------------+------+</code></pre>
 <p>طلبنا 10 بس طلع 5، لأن 5 صفوف بس فيهم count &gt; 3000.</p>
 <pre><code>spark_df.where(col("count") &lt; 2).where(col("ORIGIN_COUNTRY_NAME") != "Croatia").show(2)
# United States | Singapore | 1
# Moldova       | United States | 1</code></pre>
 <p>تسلسل <code>where</code> ورا بعض = AND: الاتنين لازم يتحققوا.</p>`,
 example:"where('count > 3000') زي إنك تسأل \"مين الدول اللي رحلاتها أكتر من 3000؟\" والإجابة 5 بس (المكسيك وكندا وأمريكا). ولو طلبت show(10) مش هيخترع 5 تانيين.",
 mistake:"افتكار إن where و filter مختلفين. الـ notebook بيقول صراحةً: they both will perform the same operation and accept the same argument types. اختيار where عشان شبه SQL بس.",
 linkback:"where هنا هي نفس filter الـ narrow transformation في Section 2 (filter(col(\"salary\") < 25000)).",
 q:{text:"where('count > 3000').show(10) طلّع 5 صفوف بس. ليه؟",opts:["show(10) فيه bug","5 صفوف بس اللي count بتاعهم أكتر من 3000","Spark بيعرض 5 كـ default","الداتا اتحذفت"],correct:1,why:"show(n) بيعرض لحد n صف من النتيجة. النتيجة نفسها فيها 5 صفوف بس."}},

{id:"p15",title:"إضافة وتغيير اسم وحذف أعمدة",
 idea:"withColumn بيضيف عمود جديد من expression، و withColumnRenamed بيغيّر اسم عمود، و drop بيشيل عمود أو أكتر. وكلهم بيرجّعوا DataFrame جديد.",
 body:`<h3>Adding Columns</h3>
 <pre><code>new_df = spark_df.withColumn("withinCountry",
                             expr("ORIGIN_COUNTRY_NAME == DEST_COUNTRY_NAME"))
new_df.show()
# DEST_COUNTRY_NAME | ORIGIN_COUNTRY_NAME | count | withinCountry
# United States     | Romania             | 15    | false
# ...</code></pre>
 <h3>Renaming Columns</h3>
 <pre><code>new2_df = spark_df.withColumnRenamed("DEST_COUNTRY_NAME", "dest")
# dest | ORIGIN_COUNTRY_NAME | count</code></pre>
 <h3>Removing Columns</h3>
 <p>ممكن تعمل ده بـ select، بس فيه method مخصوصة: <code>drop</code>.</p>
 <pre><code>drop_df  = spark_df.drop("ORIGIN_COUNTRY_NAME")                       # DEST_COUNTRY_NAME | count
drop2_df = spark_df.drop("ORIGIN_COUNTRY_NAME", "DEST_COUNTRY_NAME")  # count</code></pre>
 <table><tr><th>Task</th><th>Method</th><th>Example</th></tr>
 <tr><td>Add a column</td><td><code>withColumn</code></td><td><code>withColumn("withinCountry", expr(...))</code></td></tr>
 <tr><td>Rename a column</td><td><code>withColumnRenamed</code></td><td><code>("DEST_COUNTRY_NAME", "dest")</code></td></tr>
 <tr><td>Remove columns</td><td><code>drop</code></td><td><code>drop("ORIGIN_COUNTRY_NAME")</code></td></tr></table>`,
 example:"withinCountry بيجاوب على سؤال \"الرحلة دي داخلية؟\": لو بلد الوصول = بلد القيام يبقى true. وصف United States → United States هو اللي فيه 370,002 رحلة.",
 mistake:"افتكار إن drop بيمسح العمود من spark_df. drop بيرجّع DataFrame جديد (drop_df)، و spark_df لسه فيه التلات أعمدة. لو كتبت spark_df.drop(...) من غير ما تخزن النتيجة، مفيش حاجة اتغيرت.",
 linkback:"كل دول transformations immutable زي ما شفنا في Section 2: بترجّع DataFrame جديد ومش بتعدّل القديم.",
 q:{text:"spark_df.drop(\"ORIGIN_COUNTRY_NAME\", \"DEST_COUNTRY_NAME\") هيفضل فيه كام عمود؟",opts:["0","1 (count)","2","3"],correct:1,why:"الـ DataFrame فيه 3 أعمدة، شلنا 2، فاضل count بس."}},

{id:"p16",title:"القيم المختلفة والترتيب",
 idea:"distinct بيشيل الصفوف المكررة. sort و orderBy نفس الحاجة، والـ default تصاعدي. وعشان تنازلي تستخدم desc().",
 body:`<h3>Getting Unique Rows</h3>
 <pre><code>spark_df.select("ORIGIN_COUNTRY_NAME", "DEST_COUNTRY_NAME").distinct().count()  # 256
# -- in SQL: SELECT COUNT(DISTINCT ORIGIN_COUNTRY_NAME) FROM dfTable
spark_df.select("ORIGIN_COUNTRY_NAME").distinct().count()                        # 125</code></pre>
 <p>256 زوج (قيام، وصول) مختلف، بس 125 بلد قيام مختلفة.</p>
 <h3>Sorting Rows</h3>
 <p><code>sort</code> و <code>orderBy</code> بيشتغلوا بالظبط نفس الطريقة، بياخدوا column expressions و strings وكذا عمود. <strong>الـ default ascending</strong>.</p>
 <pre><code>spark_df.sort("count").show(3)                        # أقل count = 1
spark_df.orderBy("count", "DEST_COUNTRY_NAME").show(50) # بالـ count وبعدين أبجدياً
from pyspark.sql.functions import *
spark_df.sort(col("count").desc()).show(2)
# United States | United States | 370002
# United States | Canada        | 8483</code></pre>
 <p>عشان تحدد الاتجاه بشكل صريح على column، تستخدم <code>asc</code> و <code>desc</code>.</p>
 <h3>اختار الـ method</h3>
 <div class="drill" data-drill="ops"></div>`,
 example:"orderBy(\"count\", \"DEST_COUNTRY_NAME\") زي ترتيب كشف الطلبة بالمجموع، ولو اتنين نفس المجموع ترتبهم أبجدياً. عشان كده كل الدول اللي count = 1 طلعت بالترتيب الأبجدي (Burkina Faso، Cote d'Ivoire، Cyprus...).",
 mistake:"افتكار إن sort(\"count\") بيجيب الأكبر الأول. الـ default ascending، فبيجيب الأصغر (count = 1). عشان الأكبر: sort(col(\"count\").desc()).",
 linkback:"الـ sort wide transformation محتاجة shuffle، وشفنا الـ Exchange بتاعها في explain() في Section 2.",
 q:{text:"spark_df.sort(\"count\").show(1) هيطلّع صف count بتاعه:",opts:["370002","1","8483","15"],correct:1,why:"sort بالـ default ascending، فأول صف هو الأقل: count = 1. عشان 370002 محتاج desc()."}},

{id:"p17",title:"الخلاصة",
 idea:"RDDs: low-level و immutable وموزعة. Lazy: الـ transformations بتخطط والـ actions بتنفذ. DataFrames: جداول ليها schema وعمليات أعمدة زي SQL.",
 body:`<table><tr><th></th><th>Key Takeaway</th></tr>
 <tr><td class="en">RDDs</td><td>Low-level, immutable, distributed collections.</td></tr>
 <tr><td class="en">Lazy execution</td><td>Transformations plan the work and actions run it.</td></tr>
 <tr><td class="en">DataFrames</td><td>Schema-aware tables with SQL-style column operations.</td></tr></table>
 <h3>Common DataFrame Operations</h3>
 <table><tr><th>Task</th><th>Method</th><th>Example</th></tr>
 <tr><td>Select columns</td><td><code>select</code>، <code>selectExpr</code></td><td><code>select("DEST_COUNTRY_NAME")</code></td></tr>
 <tr><td>Filter rows</td><td><code>where</code>، <code>filter</code></td><td><code>where("count &gt; 3000")</code></td></tr>
 <tr><td>Add a column</td><td><code>withColumn</code></td><td><code>withColumn("withinCountry", expr(...))</code></td></tr>
 <tr><td>Rename a column</td><td><code>withColumnRenamed</code></td><td><code>("DEST_COUNTRY_NAME", "dest")</code></td></tr>
 <tr><td>Remove columns</td><td><code>drop</code></td><td><code>drop("ORIGIN_COUNTRY_NAME")</code></td></tr>
 <tr><td>Unique rows</td><td><code>distinct</code></td><td><code>select("ORIGIN_COUNTRY_NAME").distinct()</code></td></tr>
 <tr><td>Sort rows</td><td><code>sort</code>، <code>orderBy</code></td><td><code>sort(col("count").desc())</code></td></tr></table>`,
 example:"لو حد سألك في الامتحان \"اكتب كود يطلّع أكتر 3 دول بيروحلها رحلات من أمريكا\": where(col(\"ORIGIN_COUNTRY_NAME\") == \"United States\") ← sort(col(\"count\").desc()) ← show(3). تلات عمليات من الجدول.",
 mistake:"افتكار إن DataFrames و RDDs عالمين منفصلين. الـ DataFrame مبني فوق RDDs، وبيضيف schema عشان Spark يقدر يحسّن الـ plan. RDD لما تحتاج تحكم low-level أو داتا من غير schema.",
 linkback:"الـ Lab الجاي حسب Lecture 00: Lab_04 (HDFS) و Lab_05 (MapReduce)، و Spark DataFrames و Spark SQL بالتفصيل في Lab_07 و Lab_08.",
 q:{text:"\"Schema-aware tables with SQL-style column operations\" ده وصف:",opts:["RDDs","DataFrames","Lazy execution","SparkContext"],correct:1,why:"DataFrames: schema-aware tables with SQL-style column operations. RDDs: low-level, immutable."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What the lab covers, and setup",
 idea:"Three parts: Setup (SparkSession and SparkContext), RDDs (creation, transformations, actions, statistics), and DataFrames (JSON, schemas, column and row operations). The goal: understand how Spark describes work lazily and then runs it across a cluster.",
 body:`<table><tr><th>#</th><th>Part</th><th>Covers</th></tr>
 <tr><td>1</td><td>Setup</td><td>Install PySpark and create the SparkSession and SparkContext.</td></tr>
 <tr><td>2</td><td>RDDs</td><td>Create RDDs, apply transformations, trigger actions and compute statistics.</td></tr>
 <tr><td>3</td><td>DataFrames</td><td>Read JSON, define schemas, then select, filter, add, rename, drop and sort.</td></tr></table>
 <p><strong>Goal</strong>: understand how Spark describes work <strong>lazily</strong> and then runs it across a cluster.</p>
 <pre><code>pip install pyspark
import pyspark
from pyspark.sql import SparkSession
spark = SparkSession.builder.getOrCreate()
sc = spark.sparkContext</code></pre>
 <table><tr><th></th><th>Role</th></tr>
 <tr><td class="en">SparkSession</td><td>The unified entry point for DataFrames and SQL.</td></tr>
 <tr><td class="en">SparkContext</td><td>The entry point for the low-level RDD API, taken from the session.</td></tr></table>
 <p>The notebook starts by uploading two files to Colab with <code>files.upload()</code>: <code>2015-summary.json</code> and <code>example2.txt</code>.</p>
 <h3>Important Terms</h3>
 <table><tr><th>Term</th><th>Definition</th></tr>
 <tr><td class="en">RDD</td><td>Resilient Distributed Dataset</td></tr>
 <tr><td class="en">Transformation</td><td>Spark operation that produces an RDD</td></tr>
 <tr><td class="en">Action</td><td>Spark operation that produces a local object (returns a result to the driver)</td></tr></table>`,
 example:"SparkSession is the car key: it starts everything (DataFrames and SQL). sc = spark.sparkContext is opening the bonnet of the same car to reach the engine directly (RDDs).",
 mistake:"Creating a new SparkContext() after building a SparkSession. This lab takes sc from the session (spark.sparkContext) instead of making another, because Spark won't allow a second running context.",
 linkback:"The same setup as Section 2. New here: statistical actions, wide transformations such as join and distinct, and the DataFrame API in detail.",
 q:{text:"In this lab, where does the SparkContext come from?",opts:["A new SparkContext()","From the session: spark.sparkContext","From HDFS","From Colab"],correct:1,why:"SparkContext: the entry point for the low-level RDD API, taken from the session."}},

{id:"p2",title:"Creating RDDs, and reduce",
 idea:"Two ways: parallelize a list in the driver, or textFile a file from any Hadoop-supported storage. reduce(f) is an action combining all elements into one value.",
 body:`<p>There are two ways to create RDDs: <strong>parallelizing</strong> an existing collection in your driver program, or <strong>referencing a dataset</strong> in an external storage system, such as a shared filesystem, HDFS, HBase, or any data source offering a Hadoop InputFormat.</p>
 <table><tr><th>Call</th><th>What it does</th></tr>
 <tr><td><code>sc.parallelize(list)</code></td><td>RDD from a Python list</td></tr>
 <tr><td><code>sc.textFile(path)</code></td><td>RDD of lines from a file</td></tr>
 <tr><td><code>collect()</code></td><td>All items to the driver</td></tr>
 <tr><td><code>count()</code> / <code>first()</code></td><td>Size / first element</td></tr>
 <tr><td><code>reduce(f)</code></td><td>Combine all elements</td></tr></table>
 <pre><code>data = [1,2,3,4,5]
rdd = sc.parallelize(data)
rdd.collect()                    # [1, 2, 3, 4, 5]
rdd.reduce(lambda a,b: a+b)      # 15</code></pre>
 <p><code>reduce(lambda a,b: a+b)</code> takes two elements, combines them, and repeats until one number remains: ((((1+2)+3)+4)+5) = 15.</p>
 <p>PySpark can create distributed datasets from any storage source supported by Hadoop, including your local file system, HDFS, Cassandra, HBase, Amazon S3, etc. It supports text files, SequenceFiles and any other Hadoop InputFormat.</p>`,
 example:"reduce is like counting the cash drawer: take two notes, add them, add the result to the next note, and so on until one total remains. In Spark each partition counts its own, then the results are combined.",
 mistake:"Thinking reduce is a transformation. reduce is an action: it returns a single value (15) to the driver, not a new RDD. That's the difference from map, which returns an RDD.",
 linkback:"reduce is the same idea as Reduce in MapReduce (Lecture −1 and Lecture 04): combining results into one.",
 q:{text:"sc.parallelize([1,2,3,4,5]).reduce(lambda a,b: a*b) gives:",opts:["15","5","120","[1,2,6,24,120]"],correct:2,why:"reduce combines the elements with the function: 1×2×3×4×5 = 120 (with a+b it was 15). It returns one value, not a list."}},

{id:"p3",title:"An RDD from a file: count, first and filter",
 idea:"textFile makes an RDD where each element is a line. count() returns the number of elements and first() the first one; both are actions. filter (narrow) keeps only elements whose predicate is true.",
 body:`<pre><code>rdd1 = sc.textFile("/content/example2.txt")
rdd1.collect()           # ['first ', 'second line', 'the third line', 'then a fourth line']
rdd1.getNumPartitions()  # 2
rdd1.count()             # 4
rdd1.first()             # 'first '</code></pre>
 <p>Note that <code>'first '</code> has a trailing space: Spark returns the line exactly as it is in the file.</p>
 <h3>Filter</h3>
 <p><strong>Transformation / Narrow</strong>: Return a new RDD containing only the elements that satisfy a predicate.</p>
 <pre><code>rdd2 = rdd1.filter(lambda line: 'second' in line)
rdd2            # PythonRDD[6] ... (no data yet)
rdd2.collect()  # ['second line']
rdd3 = rdd1.filter(lambda line: 'third' in line)
rdd3.collect()  # ['the third line']</code></pre>`,
 example:"filter is like searching your phone's messages for the word \"appointment\": you see only the messages containing it, and all the original messages are still there unchanged.",
 mistake:"Thinking count() counts words. On an RDD from textFile each element is a line, so count() = the number of lines (4), not words (10). To count words you need flatMap first.",
 linkback:"The same example2.txt used in Section 2 with map and flatMap.",
 q:{text:"rdd1 from textFile has 4 lines. rdd1.filter(lambda l: 'line' in l).count() gives:",opts:["4","3","1","10"],correct:1,why:"'second line', 'the third line' and 'then a fourth line' contain line; 'first ' doesn't: 3."}},

{id:"p4",title:"map and filter on numbers",
 idea:"map applies a function to every element and returns one output per input. filter keeps only elements whose predicate is true. Both are narrow.",
 body:`<pre><code>rdd = sc.parallelize(list(range(8)))
rdd.collect()                              # [0, 1, 2, 3, 4, 5, 6, 7]
rdd.map(lambda x: x ** 2).collect()        # [0, 1, 4, 9, 16, 25, 36, 49]
rdd.filter(lambda x: x % 2 == 0).collect() # [0, 2, 4, 6]</code></pre>
 <table><tr><th></th><th>What it does</th><th>Number of elements</th></tr>
 <tr><td class="en">map</td><td>Applies a function to every element and returns one output per input.</td><td>The same (8 → 8)</td></tr>
 <tr><td class="en">filter</td><td>Keeps only the elements for which the predicate is true.</td><td>Fewer or the same (8 → 4)</td></tr></table>
 <h3>The notebook's transformations table</h3>
 <table><tr><th>Transformation Example</th><th>Result</th></tr>
 <tr><td><code>filter(lambda x: x % 2 == 0)</code></td><td>Discard non-even elements</td></tr>
 <tr><td><code>map(lambda x: x * 2)</code></td><td>Multiply each RDD element by 2</td></tr>
 <tr><td><code>map(lambda x: x.split())</code></td><td>Split each string into words</td></tr>
 <tr><td><code>flatMap(lambda x: x.split())</code></td><td>Split each string into words and flatten sequence</td></tr>
 <tr><td><code>distinct()</code></td><td>Remove duplicates in RDD</td></tr></table>`,
 example:"map is a bottling machine: every bottle in comes out capped (same count). filter is a quality inspector: removes the broken bottles and passes only the good ones (fewer).",
 mistake:"Confusing filter(lambda x: x % 2 == 0) with map(lambda x: x % 2 == 0). filter returns [0, 2, 4, 6] (the even numbers). map returns [True, False, True, False…] (the condition's result for each number).",
 linkback:"Another application of Section 2's narrow transformations: each element processed within its own partition.",
 q:{text:"sc.parallelize(range(8)).map(lambda x: x % 2 == 0).collect() gives:",opts:["[0, 2, 4, 6]","[True, False, True, False, True, False, True, False]","[1, 3, 5, 7]","4"],correct:1,why:"map returns one output per input: the condition's result (True/False) for each number. For the even numbers themselves, use filter."}},

{id:"p5",title:"Laziness, narrow versus wide, and actions",
 idea:"Transformations only build a plan; nothing runs until an action such as collect(). Narrow (map, filter, flatMap): partition to partition. Wide (groupBy, join, distinct): a shuffle between partitions.",
 body:`<table><tr><th></th><th>Meaning</th><th>Examples</th></tr>
 <tr><td><strong>Lazy evaluation</strong></td><td>Transformations only build a plan. Nothing runs until an action such as <code>collect()</code> is called.</td><td>—</td></tr>
 <tr><td><strong>Narrow</strong></td><td>Each input partition feeds one output partition.</td><td><code>map</code>, <code>filter</code>, <code>flatMap</code></td></tr>
 <tr><td><strong>Wide</strong></td><td>Partitions are <strong>shuffled</strong> across the cluster.</td><td><code>groupBy</code>, <code>join</code>, <code>distinct</code></td></tr></table>
 <pre><code>rdd1.map(lambda line: line.split())      # list of lists
rdd1.flatMap(lambda line: line.split())  # one flat list of words</code></pre>
 <p>Both are narrow: <code>map</code> returns one list per line (4 lists), and <code>flatMap</code> flattens the words into a single list.</p>
 <p>From the notebook: in Spark the core data structures are <strong>immutable</strong>, meaning they cannot be changed once created. To \"change\" a DataFrame you instruct Spark how to turn what you have into what you want; those instructions are transformations.</p>
 <h3>RDD Actions</h3>
 <p>Once you have your 'recipe' of transformations ready, you execute them by calling an action. Actions make Spark compute and pass the result back to the driver.</p>
 <table><tr><th>Action</th><th>Result</th></tr>
 <tr><td><code>collect()</code></td><td>Convert RDD to in-memory list</td></tr>
 <tr><td><code>take(3)</code></td><td>First 3 elements of RDD</td></tr>
 <tr><td><code>sum()</code></td><td>Find element sum (assumes numeric elements)</td></tr>
 <tr><td><code>mean()</code></td><td>Find element mean (assumes numeric elements)</td></tr>
 <tr><td><code>stdev()</code></td><td>Find element deviation (assumes numeric elements)</td></tr></table>
 <h3>Narrow or wide?</h3>
 <div class="drill" data-drill="nw"></div>`,
 example:"The recipe is the transformations: \"chop, fry, add salt\". No food is made until someone says \"cook\" (the action). The word recipe comes from the notebook itself.",
 mistake:"Thinking distinct is narrow because it's just \"remove duplicates\". To know that 5 is duplicated, you must see every 5 across every partition, which needs a shuffle. That's why distinct is wide.",
 linkback:"The same split as Section 2 (filter narrow, groupBy wide); new here are join and distinct as wide.",
 q:{text:"Which of these is a wide transformation?",opts:["map","filter","flatMap","distinct"],correct:3,why:"Narrow: map, filter, flatMap · Wide: groupBy, join, distinct."}},

{id:"p6",title:"groupBy",
 idea:"groupBy (wide) makes pairs: the key is the function's output, the value is every element giving that key. The value comes back as a ResultIterable, so convert it to a list to see it.",
 body:`<p><strong>Transformation / Wide</strong>: Group the data in the original RDD. Create pairs where the key is the output of a user function, and the value is all items for which the function yields this key.</p>
 <pre><code>data = ['John','Fred','Anna','James','Frank']
rdd = sc.parallelize(data)
rdd2 = rdd.groupBy(lambda w: w[0])     # group by first letter
rdd2.collect()
# [('J', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;),
#  ('F', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;),
#  ('A', &lt;pyspark.resultiterable.ResultIterable at 0x7cb...&gt;)]

rdd2_lst = rdd2.collect()
[(k, list(v)) for (k, v) in rdd2_lst]
# [('J', ['John', 'James']), ('F', ['Fred', 'Frank']), ('A', ['Anna'])]</code></pre>
 <p>Note that <code>collect()</code> alone returned <code>ResultIterable</code> objects, not lists. To see the names, loop over the result in Python and call <code>list(v)</code>.</p>`,
 example:"Like sorting an attendance sheet by first letter: J has John and James, F has Fred and Frank, A has Anna. If the names sit on five machines, every name starting with J must be moved to the same place (the shuffle).",
 mistake:"Expecting groupBy(...).collect() to print the names straight away. It prints ResultIterable at 0x…, and that's not a bug. The fix is [(k, list(v)) for (k, v) in …]. Also, the group order may change between runs.",
 linkback:"groupBy here is the same as groupBy(\"Dept\") in Section 2: wide because elements sharing a key must be gathered in one place.",
 q:{text:"How many groups does sc.parallelize(['Ali','Amr','Omar']).groupBy(lambda w: w[0]) make?",opts:["1","2 (A and O)","3","0"],correct:1,why:"The key is the first letter: 'A' (Ali and Amr) and 'O' (Omar). Two groups."}},

{id:"p7",title:"join and distinct",
 idea:"join (wide) returns every pair sharing a key across the two RDDs. distinct (wide) removes duplicates. The output order may change because of the shuffle.",
 body:`<h3>Join</h3>
 <p><strong>Transformation / Wide</strong>: Return a new RDD containing all pairs of elements having the same key in the original RDDs.</p>
 <pre><code>rdd1 = sc.parallelize([("a", 1), ("b", 2)])
rdd2 = sc.parallelize([("a", 3), ("a", 4), ("b", 5)])
rdd1.join(rdd2).collect()
# [('b', (2, 5)), ('a', (1, 3)), ('a', (1, 4))]</code></pre>
 <p>"a" has value 1 in rdd1 and two values (3 and 4) in rdd2, giving two pairs: (1, 3) and (1, 4). And "b": (2, 5).</p>
 <h3>Distinct</h3>
 <p><strong>Transformation / Wide</strong>: Return a new RDD containing distinct items from the original RDD (omitting all duplicates).</p>
 <pre><code>rdd_dis = sc.parallelize([1,2,3,3,4,5,10,5,5,5,2,2,2])
rdd_dis.distinct().collect()
# [2, 4, 10, 1, 3, 5]</code></pre>
 <p>The slide gives a smaller example: <code>[1, 2, 3, 3, 4, 5, 5, 2]</code> becomes <code>[1, 2, 3, 4, 5]</code>.</p>
 <div class="box idea">All three (groupBy, join, distinct) are wide transformations, so Spark shuffles data between partitions. <strong>Output order may vary.</strong></div>`,
 example:"join is like having a list of student names by ID (rdd1) and a list of marks by ID (rdd2). The join puts each student's name next to their marks. If a student has two marks (two subjects), their name appears twice.",
 mistake:"Expecting distinct to return [1, 2, 3, 4, 5, 10] sorted. The notebook's output is [2, 4, 10, 1, 3, 5] because the shuffle scrambles the order. To sort, add sortBy afterwards.",
 linkback:"Joining by key is the same idea as an SQL JOIN, which Lecture 00 said becomes a problem over billions of rows in an RDBMS.",
 q:{text:"rdd1 = [(\"a\",1)] and rdd2 = [(\"a\",3),(\"a\",4)]. rdd1.join(rdd2).count() gives:",opts:["1","2","3","0"],correct:1,why:"\"a\" in rdd1 matches two values in rdd2: ('a',(1,3)) and ('a',(1,4)), so 2."}},

{id:"p8",title:"Numeric actions on an RDD",
 idea:"max, min, sum, mean, variance and stdev are all actions returning a number to the driver. On 0..7: max 7, min 0, sum 28, mean 3.5, variance 5.25, stdev ≈ 2.29.",
 body:`<p><strong>Action / To Driver</strong>: Compute the respective function (maximum value, minimum value, sum, mean, variance, or standard deviation) from a numeric RDD.</p>
 <pre><code>rdd_num = sc.parallelize(list(range(8)))
print('Max: ', rdd_num.max())
print('Min: ', rdd_num.min())
print('Sum: ', rdd_num.sum())
print('Mean: ', rdd_num.mean())
print('Variance: ', rdd_num.variance())
print('Stdev: ', rdd_num.stdev())</code></pre>
 <table><tr><th>Action</th><th>Result for 0..7</th></tr>
 <tr><td><code>max()</code></td><td>7</td></tr>
 <tr><td><code>min()</code></td><td>0</td></tr>
 <tr><td><code>sum()</code></td><td>28</td></tr>
 <tr><td><code>mean()</code></td><td>3.5</td></tr>
 <tr><td><code>variance()</code></td><td>5.25</td></tr>
 <tr><td><code>stdev()</code></td><td>2.29128784747792</td></tr></table>
 <p><strong>(Extra explanation, not on the slide)</strong> Why is the variance 5.25? The squared deviations from 3.5 are 12.25 + 6.25 + 2.25 + 0.25 + 0.25 + 2.25 + 6.25 + 12.25 = 42, and 42 ÷ 8 = 5.25. So PySpark's <code>variance()</code> divides by <strong>n</strong> (population variance). The stdev = √5.25 ≈ 2.29.</p>`,
 example:"If eight students scored 0 to 7, the mean of 3.5 is the \"typical\" mark, and the stdev of 2.29 means marks sit about two points from the mean on average.",
 mistake:"(Extra) Computing the variance with n−1 (sample variance) gives 42 ÷ 7 = 6.0, not 5.25. PySpark's variance() and stdev() divide by n. For the sample versions there are sampleVariance() and sampleStdev().",
 linkback:"These are the same statistics describe() produced in Lab 01 (mean, std, min, max), but computed in a distributed way across partitions.",
 q:{text:"sc.parallelize([2, 4, 6]).mean() gives:",opts:["12","4.0","6","3"],correct:1,why:"(2 + 4 + 6) ÷ 3 = 4.0. sum() would give 12."}},

{id:"p9",title:"DataFrames from JSON, and show",
 idea:"spark.read.json() creates a DataFrame from a JSON file. show() prints the first 20 rows as a table, and show(5) the first 5.",
 body:`<pre><code>spark_df = spark.read.json("/content/2015-summary.json")
# (another way)
# spark_df = spark.read.format("json").load("/content/2015-summary.json")
spark_df.show(5)</code></pre>
 <pre><code>+-----------------+-------------------+-----+
|DEST_COUNTRY_NAME|ORIGIN_COUNTRY_NAME|count|
+-----------------+-------------------+-----+
|    United States|            Romania|   15|
|    United States|            Croatia|    1|
|    United States|            Ireland|  344|
|            Egypt|      United States|   15|
|    United States|              India|   62|
+-----------------+-------------------+-----+
only showing top 5 rows</code></pre>
 <p>This is Section 2's flight data again, this time as JSON. <code>show()</code> with no argument prints 20 rows and truncates long names (<code>Turks and Caicos ...</code>).</p>`,
 example:"read.json and read.csv are like opening the same book in two languages: the content is the same (2015 flights), the format differs. Spark reads both and produces the same DataFrame.",
 mistake:"Thinking show() trims the data itself. show() trims only the <strong>display</strong> (first 20 rows, long text with …). The full data is still in the DataFrame.",
 linkback:"The same flight data as Section 2 (2015-summary.csv) with the same columns: DEST_COUNTRY_NAME, ORIGIN_COUNTRY_NAME and count.",
 q:{text:"spark_df.show() with no argument displays:",opts:["Every row","The first 20 rows","The first 5 rows","One row"],correct:1,why:"show() displays 20 rows (only showing top 20 rows), and show(5) displays 5."}},

{id:"p10",title:"Collecting rows to the driver",
 idea:"show, take, limit().collect() and first() are cheap. collect() brings every row to one machine, so it is the most expensive: use it only on small results.",
 body:`<table><tr><th>Method</th><th>What it returns</th><th>Cost</th></tr>
 <tr><td><code>show(5)</code></td><td>Prints 5 rows as a table</td><td>Low</td></tr>
 <tr><td><code>take(5)</code></td><td>First 5 rows as a list</td><td>Low</td></tr>
 <tr><td><code>limit(5).collect()</code></td><td>Restricts first, then collects</td><td>Low</td></tr>
 <tr><td><code>first()</code></td><td>The first Row</td><td>Low</td></tr>
 <tr><td><code>collect()</code></td><td>Every row in the DataFrame</td><td><strong>Highest</strong></td></tr></table>
 <div class="box mistake">collect() moves all the data to one machine, so use it only on small results.</div>
 <pre><code>spark_df.collect()        # the most expensive operation: all 256 rows
spark_df.collect()[0]     # Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15)
spark_df.collect()[0][2]  # 15
spark_df.limit(5).collect()
spark_df.take(5)          # works with an Integer count, selects the first N rows
spark_df.first()          # Row(DEST_COUNTRY_NAME='United States', ORIGIN_COUNTRY_NAME='Romania', count=15)</code></pre>
 <p>The difference: <code>show</code> <strong>prints</strong> (returns nothing you can use), while <code>take</code> and <code>collect</code> <strong>return</strong> a list of Row objects you can work with in Python.</p>`,
 example:"collect()[0][2] is like ordering the whole archive to your desk to read one number from the first file. It works, but why? first()[2] or take(1) gets the same number without moving the archive.",
 mistake:"Thinking limit(5).collect() equals collect()[:5]. limit(5) restricts inside Spark first, bringing only 5 (low cost). collect()[:5] brings every row to the driver and then Python takes 5 (highest cost).",
 linkback:"The same warning as Section 2: use collect() on small data and take(n) on big data, because the driver is one machine.",
 q:{text:"Which method is the most expensive (highest cost)?",opts:["show(5)","take(5)","limit(5).collect()","collect()"],correct:3,why:"collect() moves all the data to one machine. The rest are low cost."}},

{id:"p11",title:"Schemas: schema-on-read or explicit",
 idea:"A schema sets the column names and types. Either let the data source define it (schema-on-read), or write it yourself with StructType and StructField (name, type, nullable).",
 body:`<p>A schema defines the column names and types of a DataFrame. We can either let a data source define the schema (called <strong>schema-on-read</strong>) or we can define it <strong>explicitly</strong> ourselves.</p>
 <pre><code>spark_df.printSchema()
root
 |-- DEST_COUNTRY_NAME: string (nullable = true)
 |-- ORIGIN_COUNTRY_NAME: string (nullable = true)
 |-- count: long (nullable = true)</code></pre>
 <h3>Explicit schema</h3>
 <pre><code>from pyspark.sql.types import *
testSchema = StructType([
    StructField("DEST_COUNTRY_NAME", StringType(), True),
    StructField("ORIGIN_COUNTRY_NAME", StringType(), True),
    StructField("count", LongType(), False) ])
spark_df = spark.read.schema(testSchema).json("/content/2015-summary.json")</code></pre>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td>Schema-on-read</td><td>Spark infers column names and types.</td></tr>
 <tr><td>Explicit schema</td><td>Name, type and nullable flag per column: <code>StructField(name, type, nullable)</code>.</td></tr></table>
 <p>A simpler example in the notebook: <code>StructType([StructField('author', StringType(), False), StructField('pages', IntegerType(), True)])</code>.</p>`,
 example:"Schema-on-read is receiving a shipment and opening it to see what's inside. An explicit schema is writing to the supplier beforehand: \"I want three boxes: the first with books, the second with pens, and the third must not be empty\" (nullable = False).",
 mistake:"Misreading StructField's third argument. StructField(\"count\", LongType(), False) means count <strong>cannot be null</strong>. True = null allowed. Note that the schema Spark inferred had count nullable = true.",
 linkback:"Schema-on-read is Lecture 00's concept (Data First), and an explicit schema is what Section 2 needed for readStream (Schema must be specified).",
 q:{text:"StructField(\"pages\", IntegerType(), True). The True means:",opts:["The column is a primary key","The column may be null (nullable)","The column must be positive","The column is sorted"],correct:1,why:"StructField(name, type, nullable): the third argument is the nullable flag."}},

{id:"p12",title:"Rows and building a DataFrame by hand",
 idea:"A Row = one record, and None in it becomes null. You can build a DataFrame from a list of Rows + a schema with spark.createDataFrame.",
 body:`<pre><code>from pyspark.sql import Row
myRow = Row("Hello", None, 1)
myRow[0]    # 'Hello'
myRow[2]    # 1

myManualSchema = StructType([
    StructField("some", StringType(), True),
    StructField("col", StringType(), True),
    StructField("names", LongType(), False) ])
myDf = spark.createDataFrame([myRow, myRow], myManualSchema)
myDf.show()</code></pre>
 <pre><code>+-----+----+-----+
| some| col|names|
+-----+----+-----+
|Hello|NULL|    1|
|Hello|NULL|    1|
+-----+----+-----+</code></pre>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td class="en">Row</td><td>A single record. <code>None</code> becomes a null value.</td></tr>
 <tr><td>Result</td><td>Two rows: Hello, null, 1. The schema fixes column names and types.</td></tr></table>
 <p>You reach a Row's fields by index, like a tuple: <code>myRow[0]</code> = 'Hello'.</p>`,
 example:"A Row is a single form: \"Name: Hello, Address: (blank), Count: 1\". createDataFrame is putting several forms in one folder with a cover sheet saying what each box is called and its type (the schema).",
 mistake:"Thinking None will break the DataFrame. None simply becomes null (shown as NULL in show). The only problem is putting None in a nullable = False column, such as names here.",
 linkback:"These Row objects are what take() and collect() return: Row(DEST_COUNTRY_NAME='United States', …).",
 q:{text:"What is Row(\"Hello\", None, 1)[1]?",opts:["'Hello'","None (becomes null in a DataFrame)","1","An error"],correct:1,why:"Index 1 is the second field: None, and None becomes a null value."}},

{id:"p13",title:"select and selectExpr, columns and expressions",
 idea:"select picks columns like SQL's SELECT, and selectExpr accepts expressions as strings. You can refer to a column with expr, col or column (all the same), and alias with as or .alias().",
 body:`<p>In SQL: <code>SELECT columnName * 10, otherColumn, someOtherCol as c FROM dataFrameTable</code>. select does the same on a DataFrame.</p>
 <pre><code>spark_df.select("DEST_COUNTRY_NAME").show(2)
spark_df.selectExpr("DEST_COUNTRY_NAME", "ORIGIN_COUNTRY_NAME").show(2)</code></pre>
 <h3>Columns and Expressions</h3>
 <pre><code>from pyspark.sql.functions import *
spark_df.select(expr("DEST_COUNTRY_NAME"),
                col("DEST_COUNTRY_NAME"),
                column("DEST_COUNTRY_NAME")).show(2)
# three identical columns: DEST_COUNTRY_NAME | DEST_COUNTRY_NAME | DEST_COUNTRY_NAME

spark_df.select(expr("DEST_COUNTRY_NAME as destination")).show(2)
spark_df.select(col("DEST_COUNTRY_NAME").alias("destination")).show(2)
# both: one column named destination</code></pre>
 <table><tr><th></th><th>Meaning</th></tr>
 <tr><td>Interchangeable</td><td><code>expr</code>, <code>col</code> and <code>column</code> all refer to the same column.</td></tr>
 <tr><td>Aliasing</td><td>Use <code>"as"</code> inside <code>expr</code>, or <code>.alias()</code> on a column.</td></tr></table>`,
 example:"expr, col and column are like calling a friend by their name, their nickname or \"hey engineer\": the same person answers. An alias is like setting a display name in a WhatsApp group: same person, different name shown.",
 mistake:"Thinking alias renames the column in the original DataFrame. select(…alias(\"destination\")) returns a new DataFrame with the new name, and spark_df is unchanged (immutable). For a lasting rename, use withColumnRenamed.",
 linkback:"selectExpr and expr let you write SQL inside Python, the same idea as Hive (SQL on big data) from Lecture 04.",
 q:{text:"Which one makes a column called destination from DEST_COUNTRY_NAME?",opts:["col(\"DEST_COUNTRY_NAME\").alias(\"destination\")","drop(\"destination\")","where(\"destination\")","distinct(\"destination\")"],correct:0,why:"Aliasing: .alias() on a column, or \"as\" inside expr."}},

{id:"p14",title:"Filtering rows: where and filter",
 idea:"where and filter are the same: build an expression that is true or false and drop the false rows. The notebook uses where because it resembles SQL. You can chain several wheres.",
 body:`<p>To filter rows, you create an expression that evaluates to true or false, and rows where it is false are removed. There are two methods: <code>where</code> or <code>filter</code>; they perform the same operation and accept the same argument types with DataFrames.</p>
 <pre><code>spark_df.select('*').where('count &gt; 3000').show(10)</code></pre>
 <pre><code>+-----------------+-------------------+------+
|DEST_COUNTRY_NAME|ORIGIN_COUNTRY_NAME| count|
+-----------------+-------------------+------+
|           Mexico|      United States|  7140|
|    United States|      United States|370002|
|           Canada|      United States|  8399|
|    United States|             Mexico|  7187|
|    United States|             Canada|  8483|
+-----------------+-------------------+------+</code></pre>
 <p>We asked for 10 but got 5, because only five rows have count &gt; 3000.</p>
 <pre><code>spark_df.where(col("count") &lt; 2).where(col("ORIGIN_COUNTRY_NAME") != "Croatia").show(2)
# United States | Singapore | 1
# Moldova       | United States | 1</code></pre>
 <p>Chaining <code>where</code> calls = AND: both conditions must hold.</p>`,
 example:"where('count > 3000') is asking \"which routes have more than 3000 flights?\", and the answer is just five (Mexico, Canada, the US). Asking show(10) won't invent five more.",
 mistake:"Thinking where and filter differ. The notebook says outright: they both perform the same operation and accept the same argument types. where is chosen only because it resembles SQL.",
 linkback:"where here is the same narrow filter transformation as in Section 2 (filter(col(\"salary\") < 25000)).",
 q:{text:"where('count > 3000').show(10) printed only 5 rows. Why?",opts:["show(10) has a bug","Only five rows have count above 3000","Spark shows 5 by default","The data was deleted"],correct:1,why:"show(n) displays up to n rows of the result. The result itself has only five rows."}},

{id:"p15",title:"Adding, renaming and dropping columns",
 idea:"withColumn adds a column from an expression, withColumnRenamed renames one, and drop removes one or more. All return a new DataFrame.",
 body:`<h3>Adding Columns</h3>
 <pre><code>new_df = spark_df.withColumn("withinCountry",
                             expr("ORIGIN_COUNTRY_NAME == DEST_COUNTRY_NAME"))
new_df.show()
# DEST_COUNTRY_NAME | ORIGIN_COUNTRY_NAME | count | withinCountry
# United States     | Romania             | 15    | false
# ...</code></pre>
 <h3>Renaming Columns</h3>
 <pre><code>new2_df = spark_df.withColumnRenamed("DEST_COUNTRY_NAME", "dest")
# dest | ORIGIN_COUNTRY_NAME | count</code></pre>
 <h3>Removing Columns</h3>
 <p>You could do this with select, but there's a dedicated method: <code>drop</code>.</p>
 <pre><code>drop_df  = spark_df.drop("ORIGIN_COUNTRY_NAME")                       # DEST_COUNTRY_NAME | count
drop2_df = spark_df.drop("ORIGIN_COUNTRY_NAME", "DEST_COUNTRY_NAME")  # count</code></pre>
 <table><tr><th>Task</th><th>Method</th><th>Example</th></tr>
 <tr><td>Add a column</td><td><code>withColumn</code></td><td><code>withColumn("withinCountry", expr(...))</code></td></tr>
 <tr><td>Rename a column</td><td><code>withColumnRenamed</code></td><td><code>("DEST_COUNTRY_NAME", "dest")</code></td></tr>
 <tr><td>Remove columns</td><td><code>drop</code></td><td><code>drop("ORIGIN_COUNTRY_NAME")</code></td></tr></table>`,
 example:"withinCountry answers \"is this a domestic route?\": true if the destination country equals the origin country. The United States → United States row is the one with 370,002 flights.",
 mistake:"Thinking drop removes the column from spark_df. drop returns a new DataFrame (drop_df), and spark_df still has all three columns. Call spark_df.drop(...) without storing the result and nothing changes.",
 linkback:"These are all immutable transformations, as seen in Section 2: they return a new DataFrame and don't modify the old one.",
 q:{text:"How many columns remain after spark_df.drop(\"ORIGIN_COUNTRY_NAME\", \"DEST_COUNTRY_NAME\")?",opts:["0","1 (count)","2","3"],correct:1,why:"The DataFrame has three columns; dropping two leaves only count."}},

{id:"p16",title:"Distinct values and sorting",
 idea:"distinct removes duplicate rows. sort and orderBy are the same, ascending by default. For descending, use desc().",
 body:`<h3>Getting Unique Rows</h3>
 <pre><code>spark_df.select("ORIGIN_COUNTRY_NAME", "DEST_COUNTRY_NAME").distinct().count()  # 256
# -- in SQL: SELECT COUNT(DISTINCT ORIGIN_COUNTRY_NAME) FROM dfTable
spark_df.select("ORIGIN_COUNTRY_NAME").distinct().count()                        # 125</code></pre>
 <p>256 distinct (origin, destination) pairs, but only 125 distinct origin countries.</p>
 <h3>Sorting Rows</h3>
 <p><code>sort</code> and <code>orderBy</code> work exactly the same way, accepting column expressions, strings and multiple columns. <strong>The default is ascending</strong>.</p>
 <pre><code>spark_df.sort("count").show(3)                        # smallest count = 1
spark_df.orderBy("count", "DEST_COUNTRY_NAME").show(50) # by count, then alphabetically
from pyspark.sql.functions import *
spark_df.sort(col("count").desc()).show(2)
# United States | United States | 370002
# United States | Canada        | 8483</code></pre>
 <p>To set the direction explicitly on a column, use <code>asc</code> and <code>desc</code>.</p>
 <h3>Pick the method</h3>
 <div class="drill" data-drill="ops"></div>`,
 example:"orderBy(\"count\", \"DEST_COUNTRY_NAME\") is like ranking students by total, breaking ties alphabetically. That's why every country with count = 1 came out in alphabetical order (Burkina Faso, Cote d'Ivoire, Cyprus…).",
 mistake:"Thinking sort(\"count\") puts the largest first. The default is ascending, so it gives the smallest (count = 1). For the largest: sort(col(\"count\").desc()).",
 linkback:"Sorting is a wide transformation needing a shuffle; we saw its Exchange in explain() in Section 2.",
 q:{text:"spark_df.sort(\"count\").show(1) shows a row whose count is:",opts:["370002","1","8483","15"],correct:1,why:"sort is ascending by default, so the first row is the smallest: count = 1. For 370002 you need desc()."}},

{id:"p17",title:"Summary",
 idea:"RDDs: low-level, immutable and distributed. Laziness: transformations plan and actions run. DataFrames: tables with a schema and SQL-style column operations.",
 body:`<table><tr><th></th><th>Key Takeaway</th></tr>
 <tr><td class="en">RDDs</td><td>Low-level, immutable, distributed collections.</td></tr>
 <tr><td class="en">Lazy execution</td><td>Transformations plan the work and actions run it.</td></tr>
 <tr><td class="en">DataFrames</td><td>Schema-aware tables with SQL-style column operations.</td></tr></table>
 <h3>Common DataFrame Operations</h3>
 <table><tr><th>Task</th><th>Method</th><th>Example</th></tr>
 <tr><td>Select columns</td><td><code>select</code>, <code>selectExpr</code></td><td><code>select("DEST_COUNTRY_NAME")</code></td></tr>
 <tr><td>Filter rows</td><td><code>where</code>, <code>filter</code></td><td><code>where("count &gt; 3000")</code></td></tr>
 <tr><td>Add a column</td><td><code>withColumn</code></td><td><code>withColumn("withinCountry", expr(...))</code></td></tr>
 <tr><td>Rename a column</td><td><code>withColumnRenamed</code></td><td><code>("DEST_COUNTRY_NAME", "dest")</code></td></tr>
 <tr><td>Remove columns</td><td><code>drop</code></td><td><code>drop("ORIGIN_COUNTRY_NAME")</code></td></tr>
 <tr><td>Unique rows</td><td><code>distinct</code></td><td><code>select("ORIGIN_COUNTRY_NAME").distinct()</code></td></tr>
 <tr><td>Sort rows</td><td><code>sort</code>, <code>orderBy</code></td><td><code>sort(col("count").desc())</code></td></tr></table>`,
 example:"If an exam asks \"write code to show the top 3 destinations for flights from the US\": where(col(\"ORIGIN_COUNTRY_NAME\") == \"United States\") → sort(col(\"count\").desc()) → show(3). Three operations from the table.",
 mistake:"Thinking DataFrames and RDDs are separate worlds. The DataFrame is built on RDDs and adds a schema so Spark can optimise the plan. Use an RDD when you need low-level control or have schemaless data.",
 linkback:"According to Lecture 00, the next labs are Lab_04 (HDFS) and Lab_05 (MapReduce), with Spark DataFrames and Spark SQL in depth in Lab_07 and Lab_08.",
 q:{text:"\"Schema-aware tables with SQL-style column operations\" describes:",opts:["RDDs","DataFrames","Lazy execution","SparkContext"],correct:1,why:"DataFrames: schema-aware tables with SQL-style column operations. RDDs: low-level, immutable."}}
];

const LECTURE={
key:"big-data/s03",
kind:"section",
title:"Big Data - Section 3",
course:{ar:"Big Data",en:"Big Data"},
number:3,
meta:{
 ar:{title:"مذاكرة Big Data · Section 3 (Lab 3)",
     sub:"Apache Spark Fundamentals: RDDs and DataFrames with PySpark · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى من سلايدات <span class="en">Lab 3: Apache Spark Fundamentals</span> ومن الـ notebook بتاعه (Lab_3.ipynb) بالـ outputs.'},
 en:{title:"Big Data · Section 3 (Lab 3)",
     sub:"Apache Spark Fundamentals: RDDs and DataFrames with PySpark · study guide",
     foot:'Content from the <span class="en">Lab 3: Apache Spark Fundamentals</span> slides and its notebook (Lab_3.ipynb) with outputs.'}
},
parts:{ar:AR,en:EN},

drills:{
 nw:{choices:[{v:"N",label:"Narrow"},{v:"W",label:"Wide (shuffle)"}],
  ar:[
   {t:"rdd.map(lambda x: x ** 2)",a:"N",why:"كل عنصر في الـ partition بتاعه."},
   {t:"rdd.groupBy(lambda w: w[0])",a:"W",why:"نفس المفتاح لازم يتجمع من كل الـ partitions."},
   {t:"rdd.filter(lambda x: x % 2 == 0)",a:"N",why:"كل عنصر بيتقرر لوحده."},
   {t:"rdd1.join(rdd2)",a:"W",why:"المفاتيح المتشابهة في RDDs مختلفة لازم تتقابل."},
   {t:"rdd.distinct()",a:"W",why:"عشان تعرف المكرر لازم تشوف كل الـ partitions."},
   {t:"rdd.flatMap(lambda l: l.split())",a:"N",why:"كل سطر بيتقسم مكانه."}],
  en:[
   {t:"rdd.map(lambda x: x ** 2)",a:"N",why:"Each element within its own partition."},
   {t:"rdd.groupBy(lambda w: w[0])",a:"W",why:"The same key must be gathered from every partition."},
   {t:"rdd.filter(lambda x: x % 2 == 0)",a:"N",why:"Each element is decided on its own."},
   {t:"rdd1.join(rdd2)",a:"W",why:"Matching keys in different RDDs must meet."},
   {t:"rdd.distinct()",a:"W",why:"To spot duplicates you must see every partition."},
   {t:"rdd.flatMap(lambda l: l.split())",a:"N",why:"Each line is split where it sits."}]},
 ops:{choices:[{v:"sel",label:"select"},{v:"whr",label:"where"},{v:"wc",label:"withColumn"},{v:"ren",label:"withColumnRenamed"},{v:"drp",label:"drop"},{v:"dis",label:"distinct"},{v:"srt",label:"sort"}],
  ar:[
   {t:"عايز بلاد الوصول بس (عمود واحد)",a:"sel",why:"Select columns → select."},
   {t:"الرحلات اللي count بتاعها أكتر من 3000",a:"whr",why:"Filter rows → where / filter."},
   {t:"عمود جديد isBig = count > 1000",a:"wc",why:"Add a column → withColumn."},
   {t:"تغيير DEST_COUNTRY_NAME لـ dest",a:"ren",why:"Rename a column → withColumnRenamed."},
   {t:"شيل عمود ORIGIN_COUNTRY_NAME",a:"drp",why:"Remove columns → drop."},
   {t:"كام بلد قيام مختلفة؟",a:"dis",why:"Unique rows → distinct (وبعدها count)."},
   {t:"الأكبر count الأول",a:"srt",why:"Sort rows → sort(col(\"count\").desc())."}],
  en:[
   {t:"You want only the destination countries (one column)",a:"sel",why:"Select columns → select."},
   {t:"Routes with count above 3000",a:"whr",why:"Filter rows → where / filter."},
   {t:"A new column isBig = count > 1000",a:"wc",why:"Add a column → withColumn."},
   {t:"Renaming DEST_COUNTRY_NAME to dest",a:"ren",why:"Rename a column → withColumnRenamed."},
   {t:"Remove the ORIGIN_COUNTRY_NAME column",a:"drp",why:"Remove columns → drop."},
   {t:"How many distinct origin countries?",a:"dis",why:"Unique rows → distinct (then count)."},
   {t:"Largest count first",a:"srt",why:"Sort rows → sort(col(\"count\").desc())."}]}
},

final:{
ar:[
 {text:"الطريقتين لإنشاء RDD:",opts:["read.csv و read.json","parallelize لـ collection، أو textFile لملف من storage","select و where","map و reduce"],correct:1,part:"p2",why:"parallelizing an existing collection، or referencing a dataset in an external storage system."},
 {text:"sc.parallelize([1,2,3,4,5]).reduce(lambda a,b: a+b):",opts:["[1,3,6,10,15]","15","5","RDD جديد"],correct:1,part:"p2",why:"reduce action بترجع قيمة واحدة: 15."},
 {text:"rdd1.first() على example2.txt رجّع:",opts:["'first'","'first ' (بمسافة في الآخر)","'second line'","4"],correct:1,part:"p3",why:"Spark بيرجع السطر زي ما هو: 'first '."},
 {text:"filter نوعه:",opts:["Action","Transformation / Narrow","Transformation / Wide","Schema"],correct:1,part:"p3",why:"Filter: Transformation / Narrow."},
 {text:"groupBy(...).collect() رجّع ResultIterable. عشان تشوف القيم:",opts:["show()","[(k, list(v)) for (k, v) in rdd2.collect()]","printSchema()","distinct()"],correct:1,part:"p6",why:"بتحول كل ResultIterable لـ list بـ list(v)."},
 {text:"rdd_dis.distinct().collect() طلع [2, 4, 10, 1, 3, 5]. ليه مش مترتب؟",opts:["bug","distinct wide، والـ shuffle بيغير الترتيب (output order may vary)","الداتا غلط","distinct بيرتب عكسي"],correct:1,part:"p7",why:"All three are wide transformations... Output order may vary."},
 {text:"rdd_num = 0..7. sum() و mean():",opts:["28 و 3.5","36 و 4.5","28 و 4","7 و 3.5"],correct:0,part:"p8",why:"0+1+...+7 = 28، و 28 ÷ 8 = 3.5."},
 {text:"rdd_num.variance() على 0..7 طلع 5.25. ده معناه إنه بيقسم على:",opts:["n − 1 = 7","n = 8","2","n² = 64"],correct:1,part:"p8",why:"(شرح إضافي) مجموع مربعات الانحرافات 42 ÷ 8 = 5.25: population variance."},
 {text:"أرخص طريقة تجيب بيها أول 5 صفوف كـ list:",opts:["collect()","take(5)","collect() وبعدين [:5]","show(5)"],correct:1,part:"p10",why:"take(5): First 5 rows as a list، Low cost. show بيطبع بس، و collect() Highest cost."},
 {text:"printSchema() على الـ JSON طلّع count نوعه:",opts:["string","integer","long","double"],correct:2,part:"p11",why:"|-- count: long (nullable = true)."},
 {text:"الحرف التالت في StructField(\"count\", LongType(), False):",opts:["العمود مترتب","العمود مش nullable","العمود primary key","العمود مخفي"],correct:1,part:"p11",why:"StructField(name, type, nullable): False = مينفعش null."},
 {text:"expr(\"X\") و col(\"X\") و column(\"X\"):",opts:["كل واحد بيعمل حاجة مختلفة","Interchangeable: نفس العمود","col بس اللي شغال","expr للـ SQL بس"],correct:1,part:"p13",why:"expr, col and column all refer to the same column."},
 {text:"where و filter على DataFrame:",opts:["مختلفين","نفس العملية وبياخدوا نفس الـ arguments","where للـ RDD بس","filter أسرع"],correct:1,part:"p14",why:"they both will perform the same operation and accept the same argument types."},
 {text:"select(\"ORIGIN_COUNTRY_NAME\").distinct().count() طلع:",opts:["256","125","5","370002"],correct:1,part:"p16",why:"125 بلد قيام مختلفة. و 256 لأزواج (قيام، وصول)."},
 {text:"الترتيب الـ default في sort و orderBy:",opts:["Descending","Ascending","عشوائي","حسب الـ partition"],correct:1,part:"p16",why:"The default is to sort in ascending order. للتنازلي desc()."},
 {text:"\"Low-level, immutable, distributed collections\":",opts:["DataFrames","RDDs","Schemas","Rows"],correct:1,part:"p17",why:"Key Takeaways: RDDs."}],
en:[
 {text:"The two ways to create an RDD:",opts:["read.csv and read.json","parallelize a collection, or textFile a file from storage","select and where","map and reduce"],correct:1,part:"p2",why:"Parallelizing an existing collection, or referencing a dataset in an external storage system."},
 {text:"sc.parallelize([1,2,3,4,5]).reduce(lambda a,b: a+b):",opts:["[1,3,6,10,15]","15","5","A new RDD"],correct:1,part:"p2",why:"reduce is an action returning one value: 15."},
 {text:"rdd1.first() on example2.txt returned:",opts:["'first'","'first ' (with a trailing space)","'second line'","4"],correct:1,part:"p3",why:"Spark returns the line as it is: 'first '."},
 {text:"filter is a:",opts:["Action","Transformation / Narrow","Transformation / Wide","Schema"],correct:1,part:"p3",why:"Filter: Transformation / Narrow."},
 {text:"groupBy(...).collect() returned ResultIterables. To see the values:",opts:["show()","[(k, list(v)) for (k, v) in rdd2.collect()]","printSchema()","distinct()"],correct:1,part:"p6",why:"Convert each ResultIterable to a list with list(v)."},
 {text:"rdd_dis.distinct().collect() gave [2, 4, 10, 1, 3, 5]. Why isn't it sorted?",opts:["A bug","distinct is wide, and the shuffle changes the order (output order may vary)","The data is wrong","distinct sorts in reverse"],correct:1,part:"p7",why:"All three are wide transformations… Output order may vary."},
 {text:"rdd_num = 0..7. sum() and mean():",opts:["28 and 3.5","36 and 4.5","28 and 4","7 and 3.5"],correct:0,part:"p8",why:"0+1+…+7 = 28, and 28 ÷ 8 = 3.5."},
 {text:"rdd_num.variance() on 0..7 gave 5.25. That means it divides by:",opts:["n − 1 = 7","n = 8","2","n² = 64"],correct:1,part:"p8",why:"(Extra) The squared deviations sum to 42; 42 ÷ 8 = 5.25: population variance."},
 {text:"The cheapest way to get the first 5 rows as a list:",opts:["collect()","take(5)","collect() then [:5]","show(5)"],correct:1,part:"p10",why:"take(5): first 5 rows as a list, low cost. show only prints, and collect() is the highest cost."},
 {text:"printSchema() on the JSON showed count's type as:",opts:["string","integer","long","double"],correct:2,part:"p11",why:"|-- count: long (nullable = true)."},
 {text:"The third argument in StructField(\"count\", LongType(), False):",opts:["The column is sorted","The column is not nullable","The column is a primary key","The column is hidden"],correct:1,part:"p11",why:"StructField(name, type, nullable): False = null not allowed."},
 {text:"expr(\"X\"), col(\"X\") and column(\"X\"):",opts:["Each does something different","Interchangeable: the same column","Only col works","expr is only for SQL"],correct:1,part:"p13",why:"expr, col and column all refer to the same column."},
 {text:"where and filter on a DataFrame:",opts:["Differ","Perform the same operation and accept the same arguments","where is for RDDs only","filter is faster"],correct:1,part:"p14",why:"They both perform the same operation and accept the same argument types."},
 {text:"select(\"ORIGIN_COUNTRY_NAME\").distinct().count() gave:",opts:["256","125","5","370002"],correct:1,part:"p16",why:"125 distinct origin countries. 256 is for (origin, destination) pairs."},
 {text:"The default order in sort and orderBy:",opts:["Descending","Ascending","Random","By partition"],correct:1,part:"p16",why:"The default is ascending order. For descending use desc()."},
 {text:"\"Low-level, immutable, distributed collections\":",opts:["DataFrames","RDDs","Schemas","Rows"],correct:1,part:"p17",why:"Key Takeaways: RDDs."}]
},

keyPoints:{
ar:[
 "SparkSession = entry point للـ DataFrames و SQL. sc = spark.sparkContext للـ RDDs.",
 "RDD من parallelize(list) أو textFile(path). Actions: collect، count، first، take، reduce، max/min/sum/mean/variance/stdev.",
 "Narrow: map، filter، flatMap · Wide (shuffle، الترتيب ممكن يتغير): groupBy، join، distinct.",
 "groupBy بيرجع ResultIterable → list(v). join بيرجع كل الأزواج بنفس المفتاح.",
 "على 0..7: sum 28، mean 3.5، variance 5.25 (÷ n)، stdev ≈ 2.29.",
 "collect() الأغلى: بيجيب كل حاجة لجهاز واحد. take(5) و limit(5).collect() و first() و show(5) رخاص.",
 "Schema-on-read (Spark بيستنتج) أو StructType([StructField(name, type, nullable)]). Row: None ← null.",
 "select · where/filter · withColumn · withColumnRenamed · drop · distinct · sort/orderBy (ascending default، desc() للتنازلي). وكلهم immutable."],
en:[
 "SparkSession = the entry point for DataFrames and SQL. sc = spark.sparkContext for RDDs.",
 "An RDD from parallelize(list) or textFile(path). Actions: collect, count, first, take, reduce, max/min/sum/mean/variance/stdev.",
 "Narrow: map, filter, flatMap · Wide (shuffle; order may vary): groupBy, join, distinct.",
 "groupBy returns ResultIterables → list(v). join returns every pair sharing a key.",
 "On 0..7: sum 28, mean 3.5, variance 5.25 (÷ n), stdev ≈ 2.29.",
 "collect() is the costliest: it brings everything to one machine. take(5), limit(5).collect(), first() and show(5) are cheap.",
 "Schema-on-read (Spark infers) or StructType([StructField(name, type, nullable)]). Row: None → null.",
 "select · where/filter · withColumn · withColumnRenamed · drop · distinct · sort/orderBy (ascending by default, desc() for descending). All immutable."]
},

glossary:[
 ["parallelize","بيعمل RDD من Python list","Creates an RDD from a Python list"],
 ["textFile","بيعمل RDD من سطور ملف","Creates an RDD from a file's lines"],
 ["reduce","action بتجمع كل العناصر بدالة في قيمة واحدة","An action combining all elements into one value with a function"],
 ["count / first","عدد العناصر / أول عنصر","Number of elements / the first element"],
 ["groupBy","wide: بيجمّع العناصر بمفتاح من دالة","Wide: groups elements by a key from a function"],
 ["ResultIterable","الـ object اللي groupBy بيرجعه لكل مجموعة","The object groupBy returns for each group"],
 ["join","wide: كل الأزواج اللي ليها نفس المفتاح","Wide: every pair sharing a key"],
 ["distinct","wide: بيشيل المكرر","Wide: removes duplicates"],
 ["variance / stdev","التباين والانحراف المعياري (PySpark بيقسم على n)","Variance and standard deviation (PySpark divides by n)"],
 ["Schema","أسماء الأعمدة وأنواعها","Column names and types"],
 ["StructType / StructField","تعريف schema صريحة: (name, type, nullable)","An explicit schema definition: (name, type, nullable)"],
 ["nullable","هل العمود ممكن يبقى null","Whether a column may be null"],
 ["Row","سجل واحد في DataFrame","A single record in a DataFrame"],
 ["createDataFrame","بيعمل DataFrame من Rows + schema","Builds a DataFrame from Rows + a schema"],
 ["select / selectExpr","اختيار أعمدة / بـ expressions نصية","Choose columns / using string expressions"],
 ["expr / col / column","طرق متبادلة للإشارة لعمود","Interchangeable ways to refer to a column"],
 ["alias","اسم جديد للعمود في النتيجة","A new name for a column in the result"],
 ["where / filter","فلترة صفوف (نفس الحاجة)","Filter rows (the same thing)"],
 ["withColumn","إضافة عمود من expression","Add a column from an expression"],
 ["withColumnRenamed","تغيير اسم عمود","Rename a column"],
 ["drop","حذف عمود أو أكتر","Remove one or more columns"],
 ["sort / orderBy","ترتيب الصفوف (ascending default)","Sort rows (ascending by default)"]
],

tables:[
 {title:{ar:"عمليات الـ DataFrame",en:"DataFrame operations"},head:{ar:["المهمة","الـ Method"],en:["Task","Method"]},en:[1],
  rows:[[{ar:"اختيار أعمدة",en:"Select columns"},"select, selectExpr"],[{ar:"فلترة صفوف",en:"Filter rows"},"where, filter"],[{ar:"إضافة عمود",en:"Add a column"},"withColumn"],[{ar:"تغيير اسم",en:"Rename"},"withColumnRenamed"],[{ar:"حذف أعمدة",en:"Remove columns"},"drop"],[{ar:"صفوف مختلفة",en:"Unique rows"},"distinct"],[{ar:"ترتيب",en:"Sort"},"sort, orderBy"]]},
 {title:{ar:"جمع الصفوف للـ Driver",en:"Collecting rows to the driver"},head:{ar:["Method","بيرجع","التكلفة"],en:["Method","Returns","Cost"]},en:[0],
  rows:[["show(5)",{ar:"بيطبع 5",en:"Prints 5"},"Low"],["take(5)",{ar:"list من 5",en:"A list of 5"},"Low"],["limit(5).collect()",{ar:"يقيّد وبعدين يجمع",en:"Restricts, then collects"},"Low"],["first()",{ar:"أول Row",en:"The first Row"},"Low"],["collect()",{ar:"كل الصفوف",en:"Every row"},"Highest"]]}
]
};
