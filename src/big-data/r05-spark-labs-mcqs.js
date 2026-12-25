/* Big Data (INF3101) · Spark Labs 2-4 practice MCQs. Source: MCQ Practice.docx (no key in the file; answers ours, run on PySpark). */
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
const MC=[[1, ["You have a Python list data with 1,000,000 integers in the driver, and you want a distributed dataset split into exactly 8 partitions. Which call does that?"], ["sc.textFile(data, 8)", "sc.parallelize(data, 8)", "spark.read.csv(data, 8)", "rdd.collect(data, 8)"]],
[2, ["Each line of example2.txt is a sentence. You need ONE flat RDD whose elements are single words (no nested lists). Which is correct?"], ["rdd.map(lambda l: l.split())", "rdd.flatMap(lambda l: l.split())", "rdd.filter(lambda l: l.split())", "rdd.groupBy(lambda l: l.split())"]],
[3, ["The file has 4 lines: 'first ', 'second line', 'the third line', 'then a fourth line'. What are the element counts of the map(split) result and the flatMap(split) result, in that order?"], ["4 and 4", "4 and 10", "10 and 4", "10 and 10"]],
[4, ["rdd = sc.parallelize(['John','Fred','Anna','James','Frank']), then rdd.groupBy(lambda w: w[0]).collect(). What is the second element of each returned tuple?"], ["A Python list like ['John','James']", "A ResultIterable object that must be converted with list(v)", "The count of words in the group", "The first word of the group"]],
[5, ["rdd1 = [('a',1),('b',2)] and rdd2 = [('a',3),('a',4),('b',5)]. How many elements does rdd1.join(rdd2).collect() return?"], ["2", "3", "5", "6"]],
[6, ["rdd = sc.parallelize([1,2,3,3,4,5,10,5,5,5,2,2,2]). What does rdd.distinct().count() return?"], ["13", "6", "7", "5"]],
[7, ["rdd = sc.parallelize([1,2,3,4,5]). What does rdd.reduce(lambda a, b: a + b) return?"], ["A new RDD with one element", "A list [15]", "The Python integer 15", "Nothing, because it is lazy"]],
[8, ["Which call brings at most N elements to the driver as a Python list, without pulling the whole dataset?"], ["collect()", "take(N)", "limit(N)", "first()"]],
[11, ["Look at this code:", "rdd6 = rdd2.map(lambda x: x / 0)", "rdd6.take(2)", "Where does the ZeroDivisionError appear?"], ["On the first line, because map is an action", "On take(2), because map is lazy and the function only runs when an action executes", "Nowhere, because Python ignores division by zero inside a lambda", "On both lines"]],
[12, ["Which line actually launches a Spark job?"], ["rdd.map(f).filter(g)", "rdd.map(f).filter(g).count()", "rdd.persist()", "rdd.flatMap(f).distinct()"]],
[13, ["You run rdd2.persist(), then rdd2.collect(), rdd3.collect() and rdd4.collect(), where rdd3 and rdd4 are built from rdd2. When is rdd2 actually stored in memory?"], ["At the moment persist() is called", "When the first action runs on rdd2 (or on an RDD derived from it)", "When sc.parallelize is called", "Never, persist() only prints a message"]],
[14, ["Which list contains ONLY narrow transformations?"], ["map, filter, flatMap", "map, groupBy, filter", "filter, join, distinct", "flatMap, distinct, collect"]],
[15, ["Compare df.select(count(\"StockCode\")) with df.count():"], ["Both return an integer immediately", "The first returns a DataFrame and stays lazy; the second is an action that returns an integer", "The first is an action; the second is a transformation", "Both are lazy and return DataFrames"]],
[16, ["flightData2015.sort(\"count\").explain() prints a line Exchange rangepartitioning(count ASC NULLS FIRST, 200). What does it tell you?"], ["A narrow dependency, so no data moves between executors", "A shuffle: rows are redistributed across partitions by ranges of count", "The data is read from a CSV file", "The result was cached"]],
[17, ["Why is a global sort a wide transformation?"], ["Because it reads a CSV file", "Because every output partition needs rows that come from many input partitions", "Because it uses a lambda", "Because it is an action"]],
[18, ["Which pair contains BOTH wide transformations?"], ["distinct and join", "map and groupBy", "filter and sort", "flatMap and distinct"]],
[19, ["How many shuffles does this pipeline cause?", "rdd.map(f).filter(g).groupBy(h).map(k).collect()"], ["0", "1", "2", "4"]],
[20, ["In the lab, sc.parallelize(list(range(10))).getNumPartitions() returned 2. How many partitions does the result of .map(f).filter(g) have?"], ["1", "2", "10", "200"]],
[21, ["After rdd2 = rdd1.map(lambda x: x ** 2), what happened to rdd1?"], ["It was modified in place", "It is unchanged, because RDDs and DataFrames are immutable and map returns a new RDD", "It was deleted", "It was cached automatically"]],
[23, ["What does spark_df.collect()[0][2] return?"], ["'United States'", "'Romania'", "15", "Row(DEST_COUNTRY_NAME='United States', ...)"]],
[24, ["What is the type of spark_df.limit(5)?"], ["A Python list of 5 Rows", "A DataFrame (lazy, no job yet)", "An RDD", "An integer"]],
[25, ["In StructField('author', StringType(), False), what does False mean?"], ["The column cannot contain nulls (nullable=False)", "The column is not a primary key", "The column is read-only", "The column has no default value"]],
[26, ["What is the difference between spark.read.json(path) and spark.read.schema(testSchema).json(path)?"], ["The first defines the schema explicitly; the second infers it", "The first lets the source define the schema (schema-on-read); the second applies a schema you defined yourself", "The first is an action; the second is a transformation", "There is no difference"]],
[27, ["You build myDf = spark.createDataFrame([Row('Hello', None, 1)], myManualSchema) and call myDf.show(). How is the None value displayed?"], ["None", "NULL", "An empty string", "The call raises an error"]],
[28, ["What does this return?", "spark_df.select(expr(\"DEST_COUNTRY_NAME\"),", "                col(\"DEST_COUNTRY_NAME\"),", "                column(\"DEST_COUNTRY_NAME\")).show(2)"], ["An error, because only one style is allowed", "Three identical columns, because the three styles are interchangeable", "One column", "Three different columns"]],
[30, ["How do you express an OR condition in Spark filters?"], ["Chain two where calls", "Put both conditions in the same expression, e.g. where('A = 1 or B > 3')", "Use two select calls", "Use distinct"]],
[31, ["The first five rows of invoice 536365 have UnitPrice 2.55, 3.39, 2.75, 3.39, 3.39. Among these five rows, how many satisfy InvoiceNo = 536365 and UnitPrice > 3, and how many satisfy InvoiceNo = 536365 or UnitPrice > 3?"], ["3 and 5", "5 and 3", "3 and 3", "2 and 5"]],
[32, ["What is the data type of the new column in spark_df.withColumn(\"withinCountry\", expr(\"ORIGIN_COUNTRY_NAME == DEST_COUNTRY_NAME\"))?"], ["string", "boolean", "long", "array"]],
[33, ["select(\"ORIGIN_COUNTRY_NAME\", \"DEST_COUNTRY_NAME\").distinct().count() returned 256, but select(\"ORIGIN_COUNTRY_NAME\").distinct().count() returned 125. Why?"], ["The first counts unique pairs of the two columns; the second counts unique values of one column", "One of them is a bug", "The second counts only nulls", "The first is an action and the second is not"]],
[34, ["In spark_df.orderBy(\"count\", \"DEST_COUNTRY_NAME\"), why does Burkina Faso (count 1) appear before Cote d'Ivoire (count 1)?"], ["Both have count = 1, so the second sort column, DEST_COUNTRY_NAME ascending, breaks the tie", "The whole table is sorted alphabetically", "The order is random", "ORIGIN_COUNTRY_NAME breaks the tie"]],
[35, ["Which columns remain after spark_df.drop(\"ORIGIN_COUNTRY_NAME\", \"DEST_COUNTRY_NAME\")?"], ["None", "count", "count and withinCountry", "The call raises an error"]],
[36, ["After new2_df = spark_df.withColumnRenamed(\"DEST_COUNTRY_NAME\", \"dest\"), which columns does spark_df have?"], ["dest, ORIGIN_COUNTRY_NAME, count", "DEST_COUNTRY_NAME, ORIGIN_COUNTRY_NAME, count (unchanged)", "dest only", "The call raises an error"]],
[37, ["In df.describe().show() on the retail data, count is 3108 for most columns but 1968 for CustomerID. Why?"], ["describe skips CustomerID", "Counting a column ignores its null values, and CustomerID has missing values", "It is a bug", "CustomerID is a double"]],
[38, ["Which rows remain after Null_df.na.drop(thresh=2)?"], ["emp4 only", "emp1, emp3, emp4", "All four rows", "emp2 only"]],
[39, ["Null_df.na.drop(\"all\") returns all four rows even though emp2 has two NULLs. Why?"], ["It is a bug", "Id is non-null in every row, and \"all\" drops a row only if every column is null", "\"all\" ignores NULL values", "drop never changes the DataFrame"]],
[40, ["Which rows remain after Null_df.na.drop(how=\"all\", subset=[\"Name\", \"Sales\"])?"], ["emp4 only", "emp1, emp3, emp4", "emp2 only", "All four rows"]],
[41, ["Null_df.na.fill(\"No name\") filled only the Name column, and Null_df.na.fill(0) filled only Sales. Why?"], ["fill applies a value only to columns whose type matches the value's type", "fill always targets the first column of that value's type position", "fill replaces NULLs in every column", "fill raises an error on mixed types"]],
[42, ["A DataFrame has 5 rows, and column X has 2 NULLs. What do count(\"*\") and count(\"X\") return, in that order?"], ["5 and 3", "5 and 5", "3 and 3", "3 and 5"]],
[43, ["On the retail data, sum(\"Quantity\") is 5176450 but sumDistinct(\"Quantity\") is 29310. Why?"], ["sumDistinct adds each distinct quantity value only once", "sumDistinct has a bug", "sumDistinct removes negative values", "sumDistinct sums distinct invoices"]],
[45, ["In the lab output, var_pop(Quantity) = 47559.30 and var_samp(Quantity) = 47559.39. Why is the sample value larger, and which one does variance() return by default?"], ["Sample divides by n - 1 so it is larger; variance() returns the sample variance", "Population divides by n - 1 so it is larger; variance() returns the population variance", "They are equal; the difference is rounding", "The sample value depends on partitions; variance() returns the population variance"]],
[46, ["Why did the lab run spark.conf.set(\"spark.sql.ansi.enabled\", \"false\") before covar_pop(\"InvoiceNo\", \"Quantity\")?"], ["So that invalid casts (InvoiceNo values like 'C563068') return NULL instead of throwing an error", "To make the query faster", "To enable window functions", "To enable UDFs"]],
[47, ["Which statement about df.groupBy(\"InvoiceNo\").count() is correct?"], ["groupBy returns a DataFrame and count returns a RelationalGroupedDataset", "groupBy returns a RelationalGroupedDataset, the aggregation returns a lazy DataFrame", "Both return RDDs", "Both are actions"]],
[48, ["The retail DataFrame has 541,909 rows and N unique InvoiceNo values (N is much smaller). How many rows come back from groupBy(\"InvoiceNo\").count() and from withColumn(\"c\", count(\"InvoiceNo\").over(Window.partitionBy(\"InvoiceNo\")))?"], ["Both return N rows", "groupBy returns N rows; the window version returns 541,909 rows", "groupBy returns 541,909 rows; the window version returns N rows", "Both return 541,909 rows"]],
[49, ["regexp_replace(Description, \"BLACK|WHITE|RED|GREEN|BLUE\", \"COLOR\") is applied to RED WOOLLY HOTTIE WHITE HEART.. What is the result?"], ["COLOR WOOLLY HOTTIE WHITE HEART.", "COLOR WOOLLY HOTTIE COLOR HEART.", "RED WOOLLY HOTTIE COLOR HEART.", "COLOR"]],
[50, ["regexp_extract(Description, \"(BLACK|WHITE|RED|GREEN|BLUE)\", 1) is applied to the same string, RED WOOLLY HOTTIE WHITE HEART.. What does it return?"], ["WHITE", "RED", "RED, WHITE", "An empty string"]],
[51, ["For Description = 'RED WOOLLY HOTTIE WHITE HEART.', what are size(split(Description, ' ')), array_contains(split(Description, ' '), 'WHITE') and array_contains(split(Description, ' '), 'HEART')?"], ["5, true, true", "5, true, false", "4, true, true", "5, false, false"]],
[52, ["What does df.selectExpr(\"struct(Description, InvoiceNo) as complex\") produce?"], ["Two separate columns", "One column of struct type (a record holding both values)", "One column of array type", "A map column"]],
[53, ["power3udf = udf(power3) is created with no return type. What is the data type of udfExampleDF.select(power3udf(\"num\"))?"], ["long", "double", "string", "int"]],
[54, ["What is the default scope of a UDF registered with udf(...)?"], ["Permanent on the whole cluster", "A temporary function for that specific SparkSession", "Every user of the cluster", "A file on disk"]],
[55, ["The StockCode values appear in this row order: '85123A', '71053', '22138'. What do first(\"StockCode\") and last(\"StockCode\") return?"], ["71053 and 85123A", "85123A and 22138", "22138 and 85123A", "71053 and 22138"]]];
/* the 50 lab MCQs: right option index + why (ours; every runnable one was run on PySpark) */
const KY={1:[1,"[[parallelize(data, n)]] للـ [[list]] اللي عندك في الـ [[driver]]. [[textFile]] للملفات.","parallelize(data, n) is for a list in the driver. textFile is for files."],
2:[1,"[[flatMap]] بيفرد القوايم. [[map]] بيرجع قايمة جوه قايمة.","flatMap flattens the lists. map returns a list inside a list."],
3:[1,"[[map]]: عنصر لكل سطر = [[4]]. [[flatMap]]: "+IC("1 + 2 + 3 + 4 = 10")+" كلمات.","map gives one element per line = 4. flatMap gives 1 + 2 + 3 + 4 = 10 words."],
4:[1,"بيرجع [[ResultIterable]]. لازم "+IC("list(v)")+" عشان تشوفه.","It returns a ResultIterable. Use list(v) to see it."],
5:[1,"[[a]]: "+IC("1 × 2 = 2")+"، و [[b]]: [[1]]. المجموع [[3]].","a gives 1 × 2 = 2 and b gives 1. Total 3."],
6:[1,"القيم المختلفة: [[1, 2, 3, 4, 5, 10]].","The distinct values: 1, 2, 3, 4, 5, 10."],
7:[2,"[[reduce]] هي [[action]] وبترجع قيمة عادية في [[Python]].","reduce is an action and returns a plain Python value."],
8:[1,"[[take(N)]] بيجيب [[list]] بـ [[N]]. [[limit]] بيرجع [[DataFrame]]، و [[first]] عنصر واحد.","take(N) returns a list of N. limit returns a DataFrame, and first returns one element."],
11:[1,"السطر الأول كتب الخطة بس. جربناها: الغلط ظهر عند [[take]].","The first line only wrote the plan. We tried it: the error appears at take."],
12:[1,"[[count]] هي الـ [[action]] الوحيدة هنا. و [[persist]] نفسها [[lazy]].","count is the only action here. persist itself is lazy."],
13:[1,"[[persist]] بتعلم عليه بس. التخزين بيحصل مع أول [[action]].","persist only marks it. Storing happens with the first action."],
14:[0,"كل عنصر بيتعالج في مكانه. [[groupBy, join, distinct]] كلهم [[wide]].","Each element is handled in place. groupBy, join and distinct are all wide."],
15:[1,"[[count(\"X\")]] جوه [[select]] عمود. [[df.count()]] بترجع [[int]] فوراً.","count(\"X\") inside select is a column. df.count() returns an int at once."],
16:[1,"كلمة [[Exchange]] في الخطة = [[shuffle]].","The word Exchange in a plan means a shuffle."],
17:[1,"عشان تعرف أصغر قيمة لازم تبص على كل الـ [[partitions]].","To find the smallest value you must look at every partition."],
18:[0,"الاتنين محتاجين يجمعوا المتشابه في مكان واحد. في الباقي واحد [[narrow]].","Both must bring equal values together. Each other pair has a narrow one."],
19:[1,"[[groupBy]] بس. باقي السلسلة [[narrow]].","Only groupBy. The rest is narrow."],
20:[1,"[[Narrow]] مش بتغير عدد الـ [[partitions]].","Narrow steps keep the number of partitions."],
21:[1,"[[Immutable]]: دايماً حاجة جديدة.","Immutable: always something new."],
23:[2,"الصف الأول "+IC("[0]")+"، والعمود التالت "+IC("[2]")+".","First row [0], third column [2]."],
24:[1,"[[limit]] تحويل. عكس [[take]].","limit is a transformation, unlike take."],
25:[0,"تالت حاجة في [[StructField]] هي [[nullable]].","The third argument of StructField is nullable."],
26:[1,"من غير [[schema]] بيستنتجها من الملف، وبـ [[schema]] أنت اللي حددت.","Without a schema it infers one from the file; with it, you decide."],
27:[1,"جربناها: بيظهر [[NULL]] (نسخ قديمة كانت بتكتب [[null]]).","We tried it: it shows NULL (older versions wrote null)."],
28:[1,"تلات طرق لنفس العمود.","Three ways to name the same column."],
30:[1,"[[where]] ورا [[where]] = [[AND]].","One where after another means AND."],
31:[0,"الأكبر من [[3]]: تلات قيم [[3.39]]. ومع [[or]] كل الخمسة لأن رقم الفاتورة متحقق.","Greater than 3: the three 3.39 values. With or, all five, since the invoice number holds."],
32:[1,"المقارنة بترجع [[true / false]].","A comparison gives true / false."],
33:[0,"أزواج البلدين المختلفة أكتر من البلاد لوحدها.","Distinct pairs outnumber distinct countries."],
34:[0,"العمود التاني بيفك التعادل، و [[B]] قبل [[C]].","The second column breaks the tie, and B comes before C."],
35:[1,"كانوا تلاتة وشلنا اتنين.","There were three and two were dropped."],
36:[1,"الاسم الجديد في [[new2_df]] بس.","The new name is only in new2_df."],
37:[1,IC("3108 − 1968 = 1140")+" قيمة [[NULL]].","3108 − 1968 = 1140 NULLs."],
38:[1,"[[thresh=2]]: خلي الصف لو فيه قيمتين سليمتين على الأقل. [[emp2]] عنده واحدة بس.","thresh=2 keeps a row with at least two non-null values. emp2 has only one."],
39:[1,"الـ [[Id]] موجود دايماً، فمفيش صف كله [[NULL]].","Id is always present, so no row is all NULL."],
40:[1,"بيبص على العمودين دول بس، و [[emp2]] الاتنين عنده [[NULL]].","It looks only at those two columns, and emp2 has both NULL."],
41:[0,"نص للأعمدة النص، ورقم للأعمدة الرقم.","Text fills text columns, a number fills number columns."],
42:[0,"[[count(*)]] بيعد الصفوف، و [[count(X)]] بيعد غير الـ [[NULL]]: "+IC("5 − 2 = 3")+".","count(*) counts rows; count(X) counts non-nulls: 5 − 2 = 3."],
43:[0,"كل كمية مختلفة مرة واحدة. مثال: [[1, 1, 2, 3]] مجموعها [[7]]، والمختلف [[6]].","Each distinct quantity once. Example: 1, 1, 2, 3 sums to 7, but distinct gives 6."],
45:[0,"القسمة على "+IC("n − 1")+" بتكبر الناتج. و [[variance()]] هي [[var_samp]].","Dividing by n − 1 makes it larger. variance() is var_samp."],
46:[0,"جربناها: والـ [[ANSI]] شغال بيرمي [[error]]، ومقفول بيرجع [[NULL]].","We tried it: with ANSI on it throws an error, with it off it returns NULL."],
47:[1,"[[groupBy]] لوحده مش جدول. لازم [[aggregation]]. (في [[PySpark]] اسمه [[GroupedData]].)","groupBy alone is not a table; it needs an aggregation. (PySpark calls it GroupedData.)"],
48:[1,"[[groupBy]] بيلم الصفوف. الـ [[window]] بيسيبهم ويزود عمود.","groupBy collapses rows. A window keeps them and adds a column."],
49:[1,"[[replace]] بيبدل كل اللي يلاقيه.","replace changes every match."],
50:[1,"[[extract]] بياخد أول [[match]] بس.","extract takes the first match only."],
51:[1,"خمس كلمات. الأخيرة "+IC("HEART.")+" بنقطة، فمش "+IC("HEART")+".","Five words. The last is HEART. with a full stop, so it is not HEART."],
52:[1,"[[struct]] = سجل جوه عمود.","A struct is a record inside one column."],
53:[2,"الافتراضي [[StringType]]. جربناها على [[n**3]] ورجعت [[string]].","The default is StringType. We tried n**3 and got string."],
54:[1,"بتخلص مع الـ [[session]].","It ends with the session."],
55:[1,"حسب ترتيب الصفوف، مش أصغر وأكبر.","By row order, not smallest and largest."]};
const L4="ABCD";
const MQ=(ids,ar)=>ids.map(n=>{const [,stem,ops]=MC.find(q=>q[0]===n),k=KY[n];
 return `<div dir="ltr" style="text-align:left;border:1px solid var(--line,rgba(128,128,128,.35));border-radius:10px;padding:10px 14px;margin:12px 0;overflow-wrap:anywhere"><p style="margin:0 0 6px"><strong>Q${n}.</strong> ${stem.map(s=>!/ (What|How|then|and) /.test(s)&&/^\s*(rdd\d*\s*=|rdd\d*\.|spark_df\.select\(expr|\s+col)/.test(s)?`<br><code style="white-space:normal;overflow-wrap:anywhere">${escH(s.trim())}</code>`:" "+escH(s)).join("")}</p><p style="margin:0">${ops.map((o,i)=>`<strong>${L4[i]}.</strong> ${escH(o)}`).join("<br>")}</p><details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700;color:var(--accent)">${ar?"الإجابة":"Answer"}</summary><p style="margin:6px 0 0"${ar?' dir="rtl" ':" "}${ar?'data-a="1"':""}><strong>${L4[k[0]]}</strong>${ar?": ":". "}${k[ar?1:2]}</p></details></div>`;}).join("");
const BD=(ids,ar,en)=>[ar+H3("أسئلة المعمل")+P("حل الأول، وبعدين افتح الإجابة.")+MQ(ids,true),en+H3("The lab questions")+P("Answer first, then open the solution.")+MQ(ids,false)];
const B1=BD([1,2,3,4,5,6,7,8],
PC(`rdd = sc.parallelize([1, 2, 3, 4], 2)      # list -> RDD, 2 partitions
rdd.map(lambda x: x * 2)                    # 1 in, 1 out
lines.flatMap(lambda l: l.split())          # 1 in, many out, flat
rdd.reduce(lambda a, b: a + b)              # action: 10`)+TB(["Call","Returns"],[["map(split)","A list for each line"],["flatMap(split)","Single words"],["groupBy(f)","(key, ResultIterable)"],["join","Every matching pair"],["take(n)","A Python list"],["reduce(f)","One value"]]),
PC(`rdd = sc.parallelize([1, 2, 3, 4], 2)      # list -> RDD, 2 partitions
rdd.map(lambda x: x * 2)                    # 1 in, 1 out
lines.flatMap(lambda l: l.split())          # 1 in, many out, flat
rdd.reduce(lambda a, b: a + b)              # action: 10`)+TB(["Call","Returns"],[["map(split)","A list for each line"],["flatMap(split)","Single words"],["groupBy(f)","(key, ResultIterable)"],["join","Every matching pair"],["take(n)","A Python list"],["reduce(f)","One value"]]));
PT(["الـ RDD: إنشاء وتحويلات أساسية","[[map]] واحد لواحد. [[flatMap]] واحد لكتير ومفرود.",B1[0],
"[[map]]: كل كيس يفضل كيس. [[flatMap]]: تفضي كل الأكياس على الترابيزة.",
"الـ [[join]] مش بيرجع عدد المفاتيح. بيرجع كل التوافيق: مفتاح متكرر [[2]] في ناحية و [[3]] في التانية = [[6]].",
"نفس [[Lab 2]] و [[Lab 3]].",
"rdd1 فيه ('x',1),('x',2) و rdd2 فيه ('x',5),('x',6). الـ join كام عنصر؟",["2","1","4","3"],IC("2 × 2 = 4")+"."],
["RDDs: creation and basic transformations","map is one to one. flatMap is one to many, flattened.",B1[1],
"map: each bag stays a bag. flatMap: empty all the bags onto the table.",
"join does not return the number of keys. It returns every combination: a key found 2 times on one side and 3 on the other gives 6.",
"The same ground as Labs 2 and 3.",
"rdd1 has ('x',1),('x',2) and rdd2 has ('x',5),('x',6). How many elements in the join?",["2","1","4","3"],"2 × 2 = 4."],2);

const B2=BD([11,12,13,15,24,21],
TB(["Lazy (plan only)","Action (runs)"],[["map, filter, flatMap","collect, take, first"],["distinct, groupBy, join","count, reduce"],["select, limit, sort","show"],["persist / cache","saveAsTextFile"]])+P("سؤال واحد بيحل كله: بترجع [[RDD / DataFrame]]؟ يبقى [[lazy]]. بترجع قيمة أو بتطبع أو بتكتب؟ يبقى [[action]]."),
TB(["Lazy (plan only)","Action (runs)"],[["map, filter, flatMap","collect, take, first"],["distinct, groupBy, join","count, reduce"],["select, limit, sort","show"],["persist / cache","saveAsTextFile"]])+P("One question settles them all: does it return an RDD or DataFrame? Then it is lazy. Does it return a value, print or write? Then it is an action."));
PT(["الـ Lazy والـ Action","الغلط بيظهر عند الـ [[action]]، مش عند السطر الغلط.",B2[0],
"كتبت وصفة فيها \"ملح 5 كيلو\". المصيبة مش وأنت بتكتب، لما حد يطبخها.",
"[[persist]] مش [[action]]. و [[limit]] مش [[take]].",
"الجزء [[8]] في محاضرة [[Spark]].",
"df.select('a').distinct() كتبتها لوحدها في سكريبت. كام job اشتغل؟",["1","2","عدد الـ partitions","0"],"مفيش [[action]]."],
["Lazy versus action","An error shows at the action, not at the faulty line.",B2[1],
"You wrote a recipe saying \"5 kilos of salt\". The disaster is not when you write it but when someone cooks it.",
"persist is not an action, and limit is not take.",
"Part 8 of the Spark lecture.",
"A script contains df.select('a').distinct() on its own. How many jobs ran?",["1","2","One per partition","0"],"There is no action."],3);

const B3=BD([14,16,17,18,19,20],
TB(["Narrow (no shuffle)","Wide (shuffle)"],[["map, filter, flatMap","groupBy, reduceByKey"],["select, where, withColumn","distinct"],["union","join"],["coalesce (fewer)","sort, orderBy, repartition"]])+P("[[Narrow]]: كل [[partition]] ناتج محتاج واحد بس من اللي قبله. [[Wide]]: محتاج من كتير. في "+IC("explain()")+" دور على كلمة [[Exchange]].")+P("(إضافي: [[join]] ممكن مايعملش [[shuffle]] لو جدول منهم صغير واتبعت لكل الأجهزة، اسمه [[broadcast join]]. في الأسئلة اعتبره [[wide]].)"),
TB(["Narrow (no shuffle)","Wide (shuffle)"],[["map, filter, flatMap","groupBy, reduceByKey"],["select, where, withColumn","distinct"],["union","join"],["coalesce (fewer)","sort, orderBy, repartition"]])+P("Narrow: each output partition needs only one input partition. Wide: it needs many. In "+IC("explain()")+" look for the word Exchange.")+P("(Extra: a join may avoid the shuffle if one table is small and is sent to every machine, a broadcast join. In these questions treat it as wide.)"));
PT(["الـ Narrow والـ Wide والـ Shuffle","[[Wide = shuffle = Exchange]].",B3[0],
"تصحيح ورقتك مكانك (narrow). ترتيب المدرج كله بالدرجات: لازم الكل يتحرك (wide).",
"[[distinct]] شكلها بسيطة، بس لازم المتشابه يتقابل، فهي [[wide]].",
"كل [[wide]] = [[stage]] جديدة في محاضرة [[Spark]].",
"map ثم distinct ثم filter ثم sortBy ثم count. كام shuffle؟",["1","2","4","0"],"[[distinct]] و [[sortBy]]."],
["Narrow, wide and the shuffle","Wide = shuffle = Exchange.",B3[1],
"Marking your paper at your own desk (narrow). Ordering the whole hall by grade: everyone must move (wide).",
"distinct looks simple, but equal values must meet, so it is wide.",
"Every wide step is a new stage in the Spark lecture.",
"map, distinct, filter, sortBy, then count. How many shuffles?",["1","2","4","0"],"distinct and sortBy."],1);

const B4=BD([23,25,26,27,28],
PC(`schema = StructType([
  StructField("author", StringType(), False),   # nullable = False
  StructField("pages",  LongType(),   True)])

df = spark.read.schema(schema).json(path)        # your schema
df = spark.read.json(path)                       # inferred (schema-on-read)

df.select(expr("a"), col("a"), column("a"))      # the same column 3 times
df.collect()[0][2]                               # row 0, column 2`),
PC(`schema = StructType([
  StructField("author", StringType(), False),   # nullable = False
  StructField("pages",  LongType(),   True)])

df = spark.read.schema(schema).json(path)        # your schema
df = spark.read.json(path)                       # inferred (schema-on-read)

df.select(expr("a"), col("a"), column("a"))      # the same column 3 times
df.collect()[0][2]                               # row 0, column 2`));
PT(["الـ DataFrame والـ Schema","[[StructField(name, type, nullable)]].",B4[0],
"فورم مطبوع بخانات محددة (schema بتاعك)، ولا ورقة بيضا وحد يخمن الخانات (inferred).",
"العد من صفر: "+IC("[0][2]")+" الصف الأول والعمود التالت.",
"[[schema-on-read]] من [[Lecture 00]].",
"StructField('age', IntegerType(), True). القيمة الناقصة:",["بترمي error","بتبقى 0","الصف بيتمسح","مسموحة"],"[[nullable=True]]."],
["DataFrames and schemas","StructField(name, type, nullable).",B4[1],
"A printed form with set boxes (your schema), or a blank sheet where someone guesses the boxes (inferred).",
"Counting starts at zero: [0][2] is the first row and the third column.",
"Schema-on-read comes from Lecture 00.",
"StructField('age', IntegerType(), True). A missing value:",["Raises an error","Becomes 0","Deletes the row","Is allowed"],"nullable=True."],3);

const B5=BD([30,31,32,33,34,35,36],
PC(`df.where("count > 5 and dest = 'Egypt'")          # AND
df.where("count > 5 or  dest = 'Egypt'")          # OR: one expression
df.where("count > 5").where("dest = 'Egypt'")     # chained = AND
df.withColumn("same", expr("origin == dest"))     # new boolean column
df.withColumnRenamed("dest", "to")                # returns a NEW df
df.drop("origin", "dest")
df.orderBy("count", "dest")                       # dest breaks ties
df.orderBy(desc("count"))`),
PC(`df.where("count > 5 and dest = 'Egypt'")          # AND
df.where("count > 5 or  dest = 'Egypt'")          # OR: one expression
df.where("count > 5").where("dest = 'Egypt'")     # chained = AND
df.withColumn("same", expr("origin == dest"))     # new boolean column
df.withColumnRenamed("dest", "to")                # returns a NEW df
df.drop("origin", "dest")
df.orderBy("count", "dest")                       # dest breaks ties
df.orderBy(desc("count"))`));
PT(["الفلترة والأعمدة والترتيب","[[where]] ورا [[where]] = [[AND]]. الـ [[OR]] في جملة واحدة.",B5[0],
"\"شقة في مدينة نصر وتحت 5000\" غير \"في مدينة نصر أو تحت 5000\". التانية هتجيبلك نص البلد.",
"[[withColumnRenamed]] من غير ما تحفظ الناتج في متغير = مفيش حاجة حصلت.",
"نفس [[immutability]] بتاعة الـ [[RDD]].",
"df.orderBy('dept', desc('salary')). الناتج:",["بالمرتب بس","كل قسم مع بعضه، والأعلى مرتب الأول جواه","القسم من Z لـ A","عشوائي"],"العمود الأول أساسي، والتاني جوه المتساوي."],
["Filtering, columns and sorting","where after where means AND. OR goes in one expression.",B5[1],
"\"A flat in Nasr City and under 5,000\" is not \"in Nasr City or under 5,000\". The second returns half the country.",
"withColumnRenamed without storing the result in a variable changes nothing.",
"The same immutability as an RDD.",
"df.orderBy('dept', desc('salary')). The result:",["By salary only","Each department together, highest salary first inside it","Departments from Z to A","Random"],"The first column leads, the second orders ties."],1);

const NT=TB(["Id","Name","Sales"],[["emp1","John","NULL"],["emp2","NULL","NULL"],["emp3","NULL","345.0"],["emp4","Cindy","456.0"]]);
const NC=PC(`Null_df.na.drop()                                  # any NULL -> row out:  emp4
Null_df.na.drop("all")                             # all NULL -> row out:  none removed
Null_df.na.drop(thresh=2)                          # keep if >= 2 non-null: emp1, emp3, emp4
Null_df.na.drop(how="all", subset=["Name","Sales"])  # emp2 out
Null_df.na.fill("No name")                         # string columns only
Null_df.na.fill(0)                                 # numeric columns only`);
const B6=BD([37,38,39,40,41,42],NT+NC,NT+NC);
PT(["الـ NULLs: drop و fill","[[any]] شيل لو فيه واحدة · [[all]] شيل لو كله · [[thresh=n]] خلي لو فيه [[n]] سليمين.",B6[0],
"لجنة بتستبعد: اللي ناقصه أي ورقة (any)، ولا اللي مجابش ولا ورقة (all)، ولا اللي معاه أقل من ورقتين (thresh=2).",
"[[thresh]] بيعد السليم، مش الـ [[NULL]]. ناس كتير بتعكسها.",
"التنضيف في [[Lecture 09]]، هنا بالكود.",
"جدول 3 أعمدة، صف فيه NULL واحدة. na.drop(thresh=3) يعمل إيه فيه؟",["يشيله","يسيبه","يملاه","error"],"فيه [[2]] سليمين بس، وهو عايز [[3]]."],
["NULLs: drop and fill","any drops if one is missing · all drops if everything is · thresh=n keeps rows with n good values.",B6[1],
"A panel rejecting applicants: missing any paper (any), brought none at all (all), or fewer than two (thresh=2).",
"thresh counts the good values, not the NULLs. Many people reverse it.",
"The cleaning of Lecture 09, now in code.",
"A 3-column table; a row has one NULL. What does na.drop(thresh=3) do to it?",["Removes it","Keeps it","Fills it","Raises an error"],"It has only 2 good values and 3 are required."],0);

const AG=PC(`df.select(count("*"), count("X"))          # rows, non-null X
df.select(countDistinct("InvoiceNo"))
df.select(sum("q"), sumDistinct("q"))      # [1,1,2,3] -> 7, 6
df.select(var_pop("q"), var_samp("q"))     # 0.6875, 0.9167
df.select(first("StockCode"), last("StockCode"))

df.groupBy("InvoiceNo").agg(count("*").alias("n"), avg("q"))`);
const AF=PC("var_pop  = sum((x - mean)^2) / n        = 2.75 / 4 = 0.6875\nvar_samp = sum((x - mean)^2) / (n - 1)  = 2.75 / 3 = 0.9167");
const B7=BD([43,45,46,47,55],AG+P("للقيم [[1, 1, 2, 3]]: المتوسط [[1.75]]، ومجموع مربعات الفروق [[2.75]].")+AF,AG+P("For 1, 1, 2, 3 the mean is 1.75 and the squared differences sum to 2.75.")+AF);
PT(["الـ Aggregations","[[groupBy]] لوحده مش بيرجع جدول. لازم [[count]] أو [[agg]].",B7[0],
"تقسيم الطلبة على مجموعات مش نتيجة. النتيجة متوسط كل مجموعة.",
"[[var_samp]] أكبر من [[var_pop]] دايماً (لو فيه تباين)، و [[variance()]] هي الـ [[sample]].",
"نفس [[reduceByKey]] في [[MapReduce]] و [[Spark]]، بس بأسماء أعمدة.",
"القيم 4, 4, 6. الـ sum و sumDistinct؟",["14 و 14","10 و 14","14 و 10","6 و 4"],IC("4 + 4 + 6 = 14")+" و "+IC("4 + 6 = 10")+"."],
["Aggregations","groupBy alone does not return a table. It needs count or agg.",B7[1],
"Splitting students into groups is not a result. The result is each group's average.",
"var_samp is always larger than var_pop (if there is any variance), and variance() is the sample one.",
"The same as reduceByKey in MapReduce and Spark, but with column names.",
"The values 4, 4, 6. What are sum and sumDistinct?",["14 and 14","10 and 14","14 and 10","6 and 4"],"4 + 4 + 6 = 14 and 4 + 6 = 10."],2);

const WC=PC(`w = Window.partitionBy("InvoiceNo")
df.withColumn("c", count("InvoiceNo").over(w))

w2 = Window.partitionBy("dept").orderBy(desc("salary"))
df.withColumn("r", rank().over(w2))        # rank inside each dept`);
const WT=TB(["InvoiceNo","item","c (window)"],[["1","a","2"],["1","b","2"],["2","c","1"]]);
const B8=BD([48],WC+WT+P("نفس الداتا مع [[groupBy]] ترجع صفين بس: "+IC("(1, 2)")+" و "+IC("(2, 1)")+". جربناها: [[2]] صفوف مقابل [[3]]."),WC+WT+P("The same data with groupBy returns only two rows: (1, 2) and (2, 1). We ran it: 2 rows against 3."));
PT(["الـ Window Functions","[[groupBy]] يلم الصفوف. [[window]] يسيبهم ويزود عمود.",B8[0],
"كل طالب في الكشف مكتوب جنبه متوسط مجموعته. محدش اختفى من الكشف.",
"لو عايز كل صف مع إجمالي مجموعته، [[groupBy]] هيضيع التفاصيل.",
"[[partitionBy]] هنا تقسيم منطقي للحساب، مش عدد [[partitions]].",
"عايز أعلى 3 مرتبات في كل قسم بأسماء أصحابها:",["groupBy مع max","distinct","orderBy مع limit(3)","Window مع rank"],"[[limit(3)]] هيجيب [[3]] من الشركة كلها."],
["Window functions","groupBy collapses the rows. A window keeps them and adds a column.",B8[1],
"Each student on the list has their group's average written beside them. Nobody left the list.",
"If you want every row together with its group's total, groupBy loses the details.",
"partitionBy here divides the calculation logically; it is not the number of partitions.",
"You want the top 3 salaries in each department with names:",["groupBy with max","distinct","orderBy with limit(3)","Window with rank"],"limit(3) would take 3 from the whole company."],3);

const SC=PC(`# Description = "RED WOOLLY HOTTIE WHITE HEART."
colors = "BLACK|WHITE|RED|GREEN|BLUE"
regexp_replace(col("Description"), colors, "COLOR")
#   COLOR WOOLLY HOTTIE COLOR HEART.        (every match)
regexp_extract(col("Description"), "(" + colors + ")", 1)
#   RED                                     (first match)

initcap, lower, upper, trim, lpad, translate`);
const B9=BD([49,50],SC,SC);
PT(["الـ Strings والـ Regex","[[replace]] كل المطابقات · [[extract]] أول واحدة.",B9[0],
"استبدال كل \"سيارة\" بـ \"عربية\" في مقال (replace)، مقابل إنك تدور على أول مرة اتكتبت (extract).",
"الـ [[1]] في [[regexp_extract]] رقم القوس، مش رقم المطابقة.",
"تنضيف نصوص [[Lecture 09]].",
"regexp_extract('BLUE AND RED', '(RED|BLUE)', 1):",["BLUE","RED","BLUE, RED","فاضي"],"أول واحدة في النص، مش في الـ [[pattern]]."],
["Strings and regex","replace changes every match · extract takes the first.",B9[1],
"Changing every \"car\" to \"vehicle\" in an article (replace), against finding where it first appears (extract).",
"The 1 in regexp_extract is the bracket group's number, not the match's.",
"The text cleaning of Lecture 09.",
"regexp_extract('BLUE AND RED', '(RED|BLUE)', 1):",["BLUE","RED","BLUE, RED","Empty"],"First in the text, not first in the pattern."],0);

const CC=PC(`# struct: a record in one column
df.selectExpr("struct(Description, InvoiceNo) as complex")
  .select("complex.Description")

# array
split(col("Description"), " ")                       # 5 words
size(split(...))                                     # 5
array_contains(split(...), "WHITE")                  # true
explode(split(...))                                  # one row per word

# UDF
def power3(n): return n ** 3
p3  = udf(power3)                  # returns STRING by default
p3b = udf(power3, LongType())      # say the type
df.select(p3b("num"))`);
const B10=BD([51,52,53,54],CC,CC);
PT(["الـ Complex Types والـ UDF","[[UDF]] من غير نوع = [[string]].",B10[0],
"[[struct]] = كارت فيه اسم ورقم. [[array]] = قايمة مشتريات.",
"[[array_contains]] بيطابق العنصر كله: "+IC("HEART.")+" مش "+IC("HEART")+".",
"الـ [[UDF]] أبطأ من الدوال الجاهزة لأن [[Catalyst]] مش شايف جواه (إضافي).",
"عايز صف لكل كلمة في الجملة:",["struct","size","explode","array_contains"],"[[explode]] بيفرد الـ [[array]] صفوف."],
["Complex types and UDFs","A UDF with no type returns a string.",B10[1],
"A struct is a card with a name and a number. An array is a shopping list.",
"array_contains matches the whole element: HEART. is not HEART.",
"A UDF is slower than built-in functions because Catalyst cannot see inside it (extra).",
"You want one row per word in a sentence:",["struct","size","explode","array_contains"],"explode turns an array into rows."],2);

const LECTURE=EX({key:"big-data/r05",title:"Big Data - Spark Labs 2-4 MCQs",course:CRS,number:5,kind:"review",
meta:META("Spark Labs 2-4","50 practice MCQs solved and run, with Lab 4 explained","MCQ Practice (Spark Labs 2-4); the file has no key, so the answers are ours, checked on PySpark"),parts:{ar:AR,en:EN},
drills:{},
final:FQ([
["p1","sc.parallelize([3,3,4]).map(lambda x: x+1).distinct().count()","sc.parallelize([3,3,4]).map(lambda x: x+1).distinct().count()",["3","2","1","4"],1,"[[4, 4, 5]] بقت [[4, 5]].","4, 4, 5 becomes 4, 5."],
["p1","['a b','c'] مع flatMap(split). كام عنصر؟","['a b','c'] with flatMap(split): how many elements?",["2","1","4","3"],3,"[[a, b, c]].","a, b, c."],
["p2","أنهي واحد action؟","Which one is an action?",["show()","select()","limit()","cache()"],0,"بيطبع دلوقتي.","It prints now."],
["p2","rdd.persist() وبعدها البرنامج خلص. اتخزن إيه؟","rdd.persist() and then the program ends. What was stored?",["كل الداتا|All the data","partition واحد|One partition","ولا حاجة|Nothing","الـ schema|The schema"],2,"مفيش [[action]].","There was no action."],
["p3","Exchange في الـ plan معناها:","Exchange in a plan means:",["Cache","Shuffle","CSV read","Error"],1,"تبادل صفوف بين الـ [[partitions]].","Rows are swapped between partitions."],
["p3","كلهم narrow:","All narrow:",["join, map","distinct, filter","sort, map","filter, map"],3,"من غير نقل.","No movement."],
["p4","StructField('x', StringType(), False) و x ناقصة:","StructField('x', StringType(), False) and x is missing:",["مش مسموح|Not allowed","بتبقى نص فاضي|Becomes an empty string","بتبقى 0|Becomes 0","عادي|Fine"],0,"[[nullable=False]].","nullable=False."],
["p5","df.where('a>1').where('b<5') تساوي:","df.where('a>1').where('b<5') equals:",["a>1 or b<5","not a>1","a>1 and b<5","b<5 بس|b<5 only"],2,"السلسلة [[AND]].","Chaining is AND."],
["p6","10 صفوف و 4 NULL في X: count(*) و count(X):","10 rows and 4 NULLs in X: count(*) and count(X):",["10 / 10","10 / 6","6 / 6","6 / 10"],1,IC("10 − 4 = 6")+".","10 − 4 = 6."],
["p7","variance() بترجع:","variance() returns:",["var_pop","stddev","الـ mean|the mean","var_samp"],3,"القسمة على "+IC("n − 1")+".","It divides by n − 1."],
["p8","1,000 صف و 50 فاتورة. window count بيرجع كام صف؟","1,000 rows, 50 invoices. How many rows does a window count return?",["1,000","50","20","1"],0,"الـ [[window]] مش بيلم.","A window does not collapse."],
["p9","بيبدل كل المطابقات:","Changes every match:",["regexp_extract","split","regexp_replace","array_contains"],2,"والـ [[extract]] أول واحدة.","extract takes the first."],
["p10","udf(f) من غير نوع بيرجع:","udf(f) with no type returns:",["long","string","double","نوع f|the type of f"],1,"الافتراضي.","The default."]]),
keyPoints:{ar:["[[map]] واحد لواحد · [[flatMap]] بيفرد.","بيرجع [[DataFrame / RDD]]؟ [[lazy]].","[[Wide]]: [[groupBy, distinct, join, sort]].","[[where]] ورا [[where]] = [[AND]].","[[thresh]] بيعد السليم.","[[count(*)]] صفوف · [[count(X)]] غير الـ [[NULL]].","[[groupBy]] يلم · [[window]] يسيب.","[[replace]] الكل · [[extract]] الأول.","[[UDF]] من غير نوع = [[string]]."],
en:["map is one to one · flatMap flattens.","Returns a DataFrame or RDD? It is lazy.","Wide: groupBy, distinct, join, sort.","where after where = AND.","thresh counts good values.","count(*) counts rows · count(X) counts non-nulls.","groupBy collapses · window keeps.","replace all · extract the first.","A UDF with no type returns a string."]},
glossary:[["ResultIterable","اللي بيرجع من groupBy","What groupBy returns per key"],["Narrow","من غير نقل","No data movement"],["Wide","فيه shuffle","Needs a shuffle"],["Exchange","اسم الـ shuffle في الخطة","The shuffle's name in a plan"],["thresh","أقل عدد قيم سليمة","Minimum non-null values"],["Window","حساب على مجموعة من غير لم الصفوف","Group calculation that keeps rows"],["struct","سجل في عمود","A record in a column"],["explode","صف لكل عنصر","One row per element"],["UDF","دالة أنت كاتبها","Your own function"]],
tables:[{title:{ar:"مفتاح الإجابات (من عندنا)",en:"Answer key (ours)"},head:{ar:["السؤال","الإجابة","السؤال","الإجابة"],en:["Q","Answer","Q","Answer"]},en:[0,1,2,3],rows:(()=>{const k=Object.keys(KY).map(Number),h=Math.ceil(k.length/2);return k.slice(0,h).map((q,i)=>["Q"+q,L4[KY[q][0]],k[h+i]?"Q"+k[h+i]:"",k[h+i]?L4[KY[k[h+i]][0]]:""]);})()}]});
