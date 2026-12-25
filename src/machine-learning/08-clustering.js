/* Machine Learning · Lecture 8 · Introduction to Clustering (Fall 2025)
   Source: "Lec 8 - Clustering.pdf" (49 slides; p13, p14 and the unsupervised types from the updated 51-slide version). */

const T_KM=`<table dir="ltr"><tr><th>Instance</th><th>X</th><th>Y</th></tr><tr><td>1</td><td>185</td><td>72</td></tr><tr><td>2</td><td>170</td><td>56</td></tr><tr><td>3</td><td>168</td><td>60</td></tr><tr><td>4</td><td>179</td><td>68</td></tr><tr><td>5</td><td>182</td><td>72</td></tr><tr><td>6</td><td>188</td><td>77</td></tr></table>`;
const T_IT1=`<table dir="ltr"><tr><th>Point</th><th>d(c1 = (185, 72))</th><th>d(c2 = (170, 56))</th><th>Cluster</th></tr>
<tr><td>1</td><td>0</td><td>21.93</td><td>c1</td></tr><tr><td>2</td><td>21.93</td><td>0</td><td>c2</td></tr>
<tr><td>3 (168, 60)</td><td>√433 = 20.81</td><td>√20 = 4.47</td><td>c2</td></tr>
<tr><td>4 (179, 68)</td><td>√52 = 7.21</td><td>√225 = 15</td><td>c1</td></tr>
<tr><td>5 (182, 72)</td><td>√9 = 3</td><td>√400 = 20</td><td>c1</td></tr>
<tr><td>6 (188, 77)</td><td>√34 = 5.83</td><td>√765 = 27.66</td><td>c1</td></tr></table>`;
const T_IT2=`<table dir="ltr"><tr><th>Point</th><th>d(c1 = (183.5, 72.25))</th><th>d(c2 = (169, 58))</th><th>Cluster</th></tr>
<tr><td>1</td><td>1.5207</td><td>21.2603</td><td>c1</td></tr><tr><td>2</td><td>21.1261</td><td>2.2361</td><td>c2</td></tr>
<tr><td>3</td><td>19.7563</td><td>2.2361</td><td>c2</td></tr><tr><td>4</td><td>6.1897</td><td>14.1421</td><td>c1</td></tr>
<tr><td>5</td><td>1.5207</td><td>19.1050</td><td>c1</td></tr><tr><td>6</td><td>6.5431</td><td>26.8701</td><td>c1</td></tr></table>`;
const T_HD=`<table dir="ltr"><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
<tr><th>A</th><td>0</td><td>2.00</td><td><strong>1.00</strong></td><td>5.83</td><td>7.21</td></tr>
<tr><th>B</th><td>2.00</td><td>0</td><td>2.24</td><td>5.10</td><td>6.32</td></tr>
<tr><th>C</th><td>1.00</td><td>2.24</td><td>0</td><td>6.71</td><td>8.06</td></tr>
<tr><th>D</th><td>5.83</td><td>5.10</td><td>6.71</td><td>0</td><td>1.41</td></tr>
<tr><th>E</th><td>7.21</td><td>6.32</td><td>8.06</td><td>1.41</td><td>0</td></tr></table>`;
const SVG_DEND=`<svg viewBox="0 0 360 200" width="100%" style="max-width:400px" direction="ltr" role="img" aria-label="Dendrogram D E B A C">
<g font-family="system-ui" font-size="13" fill="currentColor" stroke="currentColor" stroke-width="1.6">
${(()=>{const X={D:40,E:100,B:180,A:250,C:310};const Y=h=>175-h*28;
 const ln=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
 let s="";s+=ln(X.A,175,X.A,Y(1))+ln(X.C,175,X.C,Y(1))+ln(X.A,Y(1),X.C,Y(1));const ac=(X.A+X.C)/2;
 s+=ln(X.D,175,X.D,Y(1.41))+ln(X.E,175,X.E,Y(1.41))+ln(X.D,Y(1.41),X.E,Y(1.41));const de=(X.D+X.E)/2;
 s+=ln(ac,Y(1),ac,Y(2))+ln(X.B,175,X.B,Y(2))+ln(X.B,Y(2),ac,Y(2));const acb=(X.B+ac)/2;
 s+=ln(de,Y(1.41),de,Y(5.1))+ln(acb,Y(2),acb,Y(5.1))+ln(de,Y(5.1),acb,Y(5.1));
 s+=Object.entries(X).map(([k,x])=>`<text x="${x}" y="192" text-anchor="middle" stroke="none">${k}</text>`).join("");
 s+=`<text x="${ac+6}" y="${Y(1)-4}" stroke="none" font-size="11">1.00</text><text x="${de+6}" y="${Y(1.41)-4}" stroke="none" font-size="11">1.41</text><text x="${acb+6}" y="${Y(2)-4}" stroke="none" font-size="11">2.00</text><text x="${(de+acb)/2+6}" y="${Y(5.1)-4}" stroke="none" font-size="11">5.10</text>`;return s;})()}
</g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Clustering: Unsupervised Learning",
 idea:"Clustering = unsupervised technique بيجمّع الـ data points المتشابهة في clusters. الهدف: نلاقي التجمعات الطبيعية في الداتا بأقل معرفة مسبقة. الـ cluster: عناصر شبه بعض جوه نفس المجموعة، ومختلفة عن اللي في المجموعات التانية.",
 body:`<p>السلايدات بتبدأ بمقارنة: <strong>Supervised</strong> (نقط ملونة بالـ labels وخط بيفصلهم) مقابل <strong>Unsupervised</strong> (نقط من غير labels).</p>
 <ul><li><span class="qt">Clustering is an unsupervised machine learning technique used to group similar data points into clusters.</span></li>
 <li>الهدف: نحدد <strong>natural groupings</strong> في الداتا حسب الـ similarity، بـ <strong>minimal prior knowledge</strong>.</li>
 <li>Clustering هو "the process of organizing objects into groups whose members are similar in some way".</li></ul>
 <h3>Cluster</h3>
 <ul><li>مجموعة data objects:</li><li><strong>Similar</strong> (or related) لبعض جوه نفس المجموعة.</li><li><strong>Dissimilar</strong> (or unrelated) عن الـ objects في المجموعات التانية.</li></ul>
 <p>الـ clustering الجيد: <strong>high intra-cluster similarity</strong> (النقط جوه الـ cluster شبه بعض) و <strong>low inter-cluster similarity</strong> (الـ clusters مختلفة عن بعض).</p>
 <h3>Main types of unsupervised learning</h3><ul><li><span class="en">Clustering</span></li><li><span class="en">Dimensionality reduction</span></li><li><span class="en">Association rule mining</span></li><li><span class="en">Anomaly detection</span></li></ul>`,
 example:"لو عندك صور 1000 عميل من غير أي تصنيف، الـ clustering ممكن يطلّعلك \"طلبة\"، \"عائلات\"، \"رجال أعمال\" من سلوكهم، من غير ما حد يقوله الأسماء دي.",
 mistake:"افتكار إن الـ clustering بيحتاج labels. هو unsupervised: مفيش y خالص.",
 linkback:"Lecture 1: unsupervised = \"دول بيروحوا مع بعض\". هنا أول algorithms فعلية للفكرة دي.",
 q:{text:"الفرق الأساسي بين classification و clustering:",opts:["Clustering مفيهوش labels","Clustering بيتنبأ بأرقام","Classification unsupervised","مفيش فرق"],correct:0,why:"Clustering unsupervised."}},

{id:"p2",title:"Applications of Clustering",
 idea:"Document classification (K-means على المحتوى والـ topics)، Customer segmentation (حسب الـ transactions والـ demography)، Cyber profiling (علاقات الناس)، Image segmentation (تجميع البيكسلات المتشابهة).",
 body:`<table><tr><th>Application</th><th>إزاي</th></tr>
 <tr><td><span class="en">Document Classification</span></td><td>بـ k-means نقسم المستندات لـ clusters حسب المحتوى والـ topics والـ tags</td></tr>
 <tr><td><span class="en">Customer segmentation</span></td><td>السوبرماركت والـ e-commerce بيقسموا العملاء حسب الـ transaction data والـ demography عشان يستهدفوهم بمنتجات مناسبة</td></tr>
 <tr><td><span class="en">Cyber profiling</span></td><td>نجمع داتا أفراد ومجموعات ونعمل clusters حسب العلاقات عشان نلاقي patterns</td></tr>
 <tr><td><span class="en">Image segmentation</span></td><td>تجميع البيكسلات المتشابهة (السلايد: صورة قطة اتقسمت لقطة وعشب وسما)</td></tr></table>`,
 example:"تطبيق توصيل أكل بيقسم العملاء: \"بيطلب بالليل\"، \"بيطلب للعيلة\"، \"بيدوّر على عروض\"، ويبعت لكل مجموعة عروض مختلفة.",
 mistake:"الخلط بين document classification هنا (clustering من غير labels) و classification العادي (supervised).",
 linkback:"Recommendation و document classification ظهروا في Naive Bayes (Lecture 4) كـ supervised؛ هنا بنعملهم من غير labels.",
 q:{text:"تقسيم بيكسلات صورة لمناطق متشابهة:",opts:["Image segmentation","Customer segmentation","Cyber profiling","Regression"],correct:0,why:"grouping similar pixels."}},

{id:"p3",title:"أنواع الـ Clustering",
 idea:"Hierarchical (Agglomerative / Divisive)، Probabilistic، Disjoint (زي K-means)، Overlapping.",
 body:`<p>السلايد بيرسم شجرة:</p>
 <ul><li><strong>Hierarchical</strong> ← <span class="en">Agglomerative</span> و <span class="en">Divisive</span></li>
 <li><strong>Probabilistic</strong></li>
 <li><strong>Disjoint</strong> ← <span class="en">K-means</span></li>
 <li><strong>Overlapping</strong></li></ul>
 <p><small>إضافة للفهم (مش في السلايد): disjoint يعني كل نقطة في cluster واحد بس؛ overlapping يعني نقطة ممكن تبقى في أكتر من cluster.</small></p>`,
 example:"Disjoint: كل طالب في فصل واحد. Overlapping: طالب ممكن يبقى في فريق الكورة وفريق الشطرنج مع بعض.",
 mistake:"حط K-means تحت hierarchical. K-means تحت disjoint.",
 linkback:"بنفصّل K-means (p4 لـ p9) و Hierarchical (p10 لـ p12).",
 q:{text:"K-means من نوع:",opts:["Disjoint","Hierarchical","Overlapping","Probabilistic"],correct:0,why:"زي شجرة السلايد."}},

{id:"p4",title:"K-means: الفكرة",
 idea:"Unsupervised iterative algorithm بيقسم الداتا لـ k clusters. يبدأ بـ k centroids عشوائية ← كل نقطة لأقرب centroid ← centroid جديد = mean النقط ← كرر لحد ما الـ clusters تثبت.",
 body:`<ul><li><span class="qt">K-means clustering is an unsupervised machine learning algorithm used to group a dataset into k clusters.</span></li>
 <li>Iterative: يبدأ باختيار <strong>k centroids عشوائياً</strong>.</li>
 <li>بعدين الداتا كلها بتتقسم لـ clusters حسب المسافة من الـ centroids.</li>
 <li>في الـ clusters الجديدة، الـ centroid الجديد = <strong>mean</strong> النقط.</li>
 <li>بالـ centroids الجديدة نعيد التقسيم، ونكرر لحد ما الـ clusters تبقى <strong>stable</strong>.</li></ul>
 <p>السلايدات بترسم خطوتين متكررين: <strong>Cluster Assignment</strong> (كل نقطة تتلون بلون أقرب X) و <strong>Move centroids</strong> (الـ X بتتحرك لنص النقط بتاعتها)، لحد ما الـ X متتحركش.</p>
 <h3>K-means for non-separated clusters</h3>
 <p>حتى لو الداتا مش متفرقة بوضوح، K-means بيقسمها. مثال السلايد: <strong>T-shirt sizing</strong> بالطول والوزن ← 3 clusters (S، M، L) رغم إن النقط متلزقة.</p>`,
 example:"3 مطاعم عايزين يفتحوا فروع: يحطوا الفروع عشوائي، كل زبون يروح لأقرب فرع، وبعدين كل فرع يتنقل لنص زباينه، ويكرروا لحد ما الأماكن تثبت.",
 mistake:"افتكار إن الـ centroid لازم يكون نقطة من الداتا. هو mean، ممكن يبقى أي نقطة.",
 linkback:"المسافات نفسها اللي في KNN (Lecture 2)، بس هنا مفيش labels.",
 q:{text:"الـ centroid الجديد في K-means بيتحسب:",opts:["Mean النقط في الـ cluster","أبعد نقطة","Median دايماً","عشوائي كل مرة"],correct:0,why:"taking the mean of the data points."}},

{id:"p5",title:"K-means Algorithm",
 idea:"Input: K و training set. Randomly initialize μ1…μK. Repeat: لكل i: c⁽ⁱ⁾ = index أقرب centroid لـ x⁽ⁱ⁾. لكل k: μk = mean النقط اللي في cluster k. (Flowchart: لو مفيش object اتنقل ← End.)",
 body:`<p><strong>Input</strong>: $K$ (number of clusters)، training set $\\{x^{(1)}, \\ldots, x^{(m)}\\}$.</p>
 <p>Randomly initialize $K$ cluster centroids $\\mu_1, \\ldots, \\mu_K \\in \\mathbb{R}^n$</p>
 <p><strong>Repeat</strong> {</p>
 <ul><li>for i = 1 to m: $c^{(i)}$ := index (من 1 لـ K) للـ centroid الأقرب لـ $x^{(i)}$ ← <span class="en">Cluster assignment</span></li>
 <li>for k = 1 to K: $\\mu_k$ := average (mean) للنقط اللي في cluster k ← <span class="en">Move centroids</span></li></ul>
 <p>}</p>
 <p>الـ flowchart: Start ← Number of clusters K ← Centroid ← Distance objects to centroids ← Grouping based on minimum distance ← <strong>No object move group?</strong> لو آه ← End، لو لأ ← نرجع لـ Centroid.</p>`,
 example:"زي ما تعيد ترتيب الطلبة في مجموعات مذاكرة كل أسبوع لحد ما محدش يحتاج يغير مجموعته.",
 mistake:"وقف الخوارزمية بعد iteration واحدة. بنقف لما مفيش نقطة تغير الـ cluster بتاعها.",
 linkback:"تفصيل للخطوات في p4.",
 q:{text:"شرط التوقف في الـ flowchart:",opts:["مفيش object غيّر مجموعته","بعد K iterations","لما الـ centroids = 0","بعد iteration واحدة"],correct:0,why:"No object move group → End."}},

{id:"p6",title:"Distance Measures",
 idea:"الـ distance بتحدد إزاي بنقيس الـ similarity وبتأثر على شكل الـ clusters. Euclidean (A(2,3)، B(6,7) ← 5.66)، Squared Euclidean (32، وزن أكبر للـ outliers)، Normalized Euclidean، Manhattan (8)، Minkowski، Chebyshev (max).",
 body:`<p><span class="qt">Distance measure will determine how the similarity of two elements is calculated and it will influence the shape of the clusters.</span></p>
 <table dir="ltr"><tr><th>#</th><th>Measure</th><th>Formula</th><th>Example A = (2, 3), B = (6, 7)</th></tr>
 <tr><td>1</td><td>Euclidean</td><td>√Σ(xᵢ − yᵢ)²</td><td>√(16 + 16) = 5.66</td></tr>
 <tr><td>2</td><td>Squared Euclidean</td><td>Σ(xᵢ − yᵢ)²</td><td>32 (more weight to outliers)</td></tr>
 <tr><td>3</td><td>Normalized Euclidean</td><td>√Σ (1/σᵢ²)(xᵢ − yᵢ)²</td><td>each dimension weighted by 1/variability</td></tr>
 <tr><td>4</td><td>Manhattan</td><td>Σ|xᵢ − yᵢ|</td><td>4 + 4 = 8</td></tr>
 <tr><td>5</td><td>Minkowski</td><td>(Σ|xᵢ − yᵢ|ᵐ)^(1/m)</td><td>generalises Euclidean and Manhattan</td></tr>
 <tr><td>6</td><td>Chebyshev</td><td>maxᵢ |xᵢ − yᵢ|</td><td>A = (2, 5), B = (6, 7): max(4, 2) = 4</td></tr></table>
 <h3>درّب نفسك</h3><div class="drill" data-drill="dist"></div>`,
 example:"Manhattan زي المشي في شوارع وسط البلد (لازم تمشي في البلوكات)، و Euclidean زي الطيران في خط مستقيم.",
 mistake:"افتكار إن Squared Euclidean بيدّي نفس ترتيب Euclidean من غير أي فرق. الترتيب واحد، بس بيكبّر المسافات الكبيرة فبيدّي وزن أكبر للـ outliers.",
 linkback:"Euclidean و Manhattan و Minkowski و Chebyshev من KNN (Lecture 2، Lab 2).",
 q:{text:"Normalized Euclidean بيعمل إيه زيادة؟",opts:["بيوزن كل dimension بعكس الـ variability بتاعها","بيربّع المسافة","بياخد الـ max","بيجمع القيم المطلقة"],correct:0,why:"1/σᵢ² لكل dimension."}},

{id:"p7",title:"مثال K-means: Iteration 1",
 idea:"6 نقط، K = 2، أول نقطتين centroids: c1 = (185, 72)، c2 = (170, 56). Euclidean: 3 ← c2 (√20 < √433)، 4 ← c1 (√52 < √225)، 5 ← c1 (√9)، 6 ← c1 (√34). Clusters: {1, 4, 5, 6} و {2, 3}.",
 body:`<p><span class="qt">Apply K(=2)-Means algorithm over the following data up to two iterations and show the clusters. Initially choose first two objects as initial centroids. Measure the distances using Euclidean distance.</span></p>${T_KM}
 <h3>Iteration 1: cluster assignment</h3>${T_IT1}
 <p>مثال: $d(c_1, 3) = \\sqrt{(185-168)^2 + (72-60)^2} = \\sqrt{289 + 144} = \\sqrt{433}$، و $d(c_2, 3) = \\sqrt{4 + 16} = \\sqrt{20}$ ← 3 تروح c2.</p>
 <p><strong>c1 = {1, 4, 5, 6}</strong>، <strong>c2 = {2, 3}</strong>.</p>`,
 example:"نقط بطول ووزن: الطوال التقال في مجموعة، والقصيرين الخفاف في مجموعة.",
 mistake:"مقارنة الجذور غلط: لو بتقارن بس، ممكن تقارن تحت الجذر (433 > 20) وتوفر وقت؛ الترتيب نفسه.",
 linkback:"خطوة الـ assignment من p5.",
 q:{text:"في iteration 1، النقطة 4 (179, 68) راحت:",opts:["c1 (√52 < √225)","c2","الاتنين","ولا واحد"],correct:0,why:"7.21 < 15."}},

{id:"p8",title:"مثال K-means: Iteration 2",
 idea:"Centroids جديدة: c1 = mean(1, 4, 5, 6) = (183.5, 72.25)، c2 = mean(2, 3) = (169, 58). نعيد التوزيع: نفس الـ clusters {1, 4, 5, 6} و {2, 3} ← stable.",
 body:`<h3>حساب الـ centroids</h3>
 $$c_1 = \\Big(\\tfrac{185+179+182+188}{4},\\ \\tfrac{72+68+72+77}{4}\\Big) = (183.5,\\ 72.25)$$
 $$c_2 = \\Big(\\tfrac{170+168}{2},\\ \\tfrac{56+60}{2}\\Big) = (169,\\ 58)$$
 <h3>Iteration 2: cluster assignment</h3>${T_IT2}
 <p>مثال: $d(c_1, 1) = \\sqrt{(183.5-185)^2 + (72.25-72)^2} = 1.5207$.</p>
 <p>النتيجة: <strong>c1 = {1, 4, 5, 6}</strong>، <strong>c2 = {2, 3}</strong>، نفس iteration 1، فالـ clusters stable.</p>`,
 example:"بعد ما الفروع اتنقلت لنص زباينها، كل زبون لسه أقرب لنفس الفرع، فمفيش تغيير.",
 mistake:"حساب الـ centroid الجديد بالنقطتين الأصليتين بس. لازم mean كل نقط الـ cluster.",
 linkback:"Move centroids من p5.",
 q:{text:"لو cluster فيه (2, 4) و (4, 8)، الـ centroid:",opts:["(3, 6)","(6, 12)","(2, 4)","(4, 8)"],correct:0,why:"mean."}},

{id:"p9",title:"مميزات وعيوب K-means",
 idea:"مميزات: سهل، scalable (10 أو 10 مليون record)، guaranteed convergence، general، بيخزن الـ centroids بس. عيوب: لازم تحدد K مسبقاً، حساس للـ outliers، وحساس للـ initialization (ممكن local optimum).",
 body:`<h3>Advantages</h3>
 <ol><li><strong>Easy to implement</strong>: iterable وبسيط نسبياً.</li>
 <li><strong>Scalability</strong>: ينفع مع 10 records أو 10 مليون.</li>
 <li><strong>Convergence</strong>: guaranteed، هيدّي نتيجة أكيد.</li>
 <li><strong>Generalization</strong>: مش مخصوص لمشكلة معينة.</li>
 <li><strong>Efficient Memory Usage</strong>: بيخزن الـ cluster centroids بس.</li></ol>
 <h3>Disadvantages</h3>
 <ol><li><strong>Requires Choosing K in Advance</strong>: لازم تحدد عدد الـ clusters قبل التشغيل، وده ممكن ميبقاش واضح.</li>
 <li><strong>Sensitive to Outliers</strong>: الـ outliers بتشد الـ centroids بعيد عن المركز الحقيقي.</li>
 <li><strong>Sensitive to Initialization</strong>: centroids بداية مختلفة ← نتايج مختلفة؛ initialization وحشة ← clustering وحش.</li></ol>
 <p>السلايد: نفس الداتا، 3 initializations مختلفة ← 3 نتايج؛ ممكن الخوارزمية تقع في <strong>local optimum</strong>.</p>`,
 example:"لو حطيت فرعين في نفس الحي في البداية، ممكن يفضلوا يتقاسموا نفس الزباين وحي تاني كبير مالوش فرع (local optimum).",
 mistake:"افتكار إن \"guaranteed convergence\" معناها أحسن حل. هي بتوصل لحل، بس ممكن يكون local optimum.",
 linkback:"Mean حساس للـ outliers (Lab 1)، وده سبب حساسية K-means.",
 q:{text:"عيب K-means اللي بيخلّي نتيجتين مختلفتين لنفس الداتا:",opts:["Sensitive to initialization","Scalability","Memory","Generalization"],correct:0,why:"Different initial centroids → different results."}},

{id:"p10",title:"Hierarchical Clustering و Dendrogram",
 idea:"بيبني شجرة (dendrogram) من الـ clusters. Agglomerative (bottom-up): كل نقطة cluster لوحدها ونجمّع. Divisive (top-down): الكل cluster واحد ونقسم. الـ dendrogram: كل ما نقطة الدمج تبقى أوطى، كل ما المجموعات أشبه ببعض.",
 body:`<p><span class="qt">Hierarchical clustering builds a tree (dendrogram) of clusters by either merging smaller clusters (agglomerative) or splitting larger clusters (divisive).</span></p>
 <ol><li><strong>Agglomerative ("bottom-up")</strong>: كل عنصر cluster لوحده، ونجمّع لـ clusters أكبر.</li>
 <li><strong>Divisive ("top-down")</strong>: نبدأ بالمجموعة كلها ونقسمها لـ clusters أصغر.</li></ol>
 <p>السلايد: Agglomerative: A، B، C، D، E، F ← BC، DE ← DEF ← BCDEF ← ABCDEF. والـ Divisive نفس الشجرة بالعكس.</p>
 <h3>Dendrogram</h3>
 <ul><li>زي <strong>family tree</strong> للـ clusters.</li><li>بيوري إزاي النقط أو المجموعات بتندمج.</li>
 <li>تحت: كل نقطة لوحدها؛ وإحنا طالعين، المجموعات المتشابهة بتندمج.</li>
 <li><strong>The lower the merge point, the more similar the groups are.</strong></li>
 <li>بيساعدنا نشوف التجميع خطوة بخطوة.</li></ul>`,
 example:"شجرة العيلة: الأخوات بيتقابلوا في نقطة واطية (قريبين جداً)، وولاد العم أعلى، وكل العيلة فوق خالص.",
 mistake:"الخلط بين agglomerative و divisive. Agglomerative = تجميع (من تحت لفوق)، Divisive = تقسيم (من فوق لتحت).",
 linkback:"نوع Hierarchical من p3.",
 q:{text:"في الـ dendrogram، مجموعتين اندمجوا عند ارتفاع 0.5 ومجموعتين عند 4:",opts:["اللي عند 0.5 أشبه ببعض","اللي عند 4 أشبه","زي بعض","الارتفاع ملوش معنى"],correct:0,why:"lower merge = more similar."}},

{id:"p11",title:"Agglomerative Algorithm و Linkage",
 idea:"1 كل نقطة cluster ← 2 احسب المسافات بين كل الأزواج ← 3 ادمج الأقرب ← 4 حدّث الـ distance matrix ← 5 كرر لحد cluster واحد ← 6 ارسم dendrogram. Linkage: Single = min، Complete = max، Average = متوسط المسافات بين النقط.",
 body:`<h3>Agglomerative Algorithm Steps</h3>
 <ol><li><strong>Start with individual points</strong>: كل نقطة cluster.</li>
 <li><strong>Calculate distances between clusters</strong>: بين كل زوج.</li>
 <li><strong>Merge the closest clusters</strong>: أقل مسافة ← cluster واحد.</li>
 <li><strong>Update distance matrix</strong>: بقى عندنا cluster أقل؛ نحسب المسافة من الجديد للباقيين.</li>
 <li><strong>Repeat steps 3 and 4</strong> لحد ما يفضل cluster واحد.</li>
 <li><strong>Create a dendrogram</strong>.</li></ol>
 <h3>Inter-cluster distance (Linkage)</h3>
 <table><tr><th>Linkage</th><th>المسافة بين clusterين</th></tr>
 <tr><td><span class="en">Single</span></td><td><strong>أقل</strong> مسافة بين نقط الاتنين</td></tr>
 <tr><td><span class="en">Complete</span></td><td><strong>أكبر</strong> مسافة</td></tr>
 <tr><td><span class="en">Average</span></td><td><strong>متوسط</strong> المسافات</td></tr></table>
 <h3>مميزات وعيوب</h3>
 <ul><li>✓ مش محتاج تحدد عدد الـ clusters مسبقاً. ✓ بيدّي dendrogram بيوري شكل الداتا.</li>
 <li>✗ Computationally intensive للداتا الكبيرة. ✗ حساس لاختيار الـ distance metric والـ linkage.</li></ul>
 <h3>درّب نفسك: أنهي linkage؟</h3><div class="drill" data-drill="link"></div>`,
 example:"Single linkage زي \"المسافة بين مدينتين = أقرب نقطتين حدود\"، Complete = \"أبعد نقطتين\"، Average = \"متوسط كل الأزواج\".",
 mistake:"افتكار إن hierarchical زي K-means محتاج K. ميزته الأساسية إنه مش محتاج.",
 linkback:"عيب K-means الأول (لازم K) هو ميزة hierarchical.",
 q:{text:"Cluster {A, C} و B: d(A,B) = 2.00، d(C,B) = 2.24. بالـ single linkage:",opts:["2.00","2.24","2.12","4.24"],correct:0,why:"min."}},

{id:"p12",title:"مثال Hierarchical: Single Linkage",
 idea:"5 نقط A(1,4)، B(1,2)، C(0,4)، D(6,1)، E(7,0). أقل مسافة A-C = 1.00 ← AC. بعدين D-E = 1.41 ← DE. بعدين AC-B = 2.00 ← ACB. آخر دمج ACB-DE = 5.10. النتيجة (((A, C), B), (D, E)).",
 body:`<table dir="ltr"><tr><th>Instance</th><th>X</th><th>Y</th></tr><tr><td>A</td><td>1</td><td>4</td></tr><tr><td>B</td><td>1</td><td>2</td></tr><tr><td>C</td><td>0</td><td>4</td></tr><tr><td>D</td><td>6</td><td>1</td></tr><tr><td>E</td><td>7</td><td>0</td></tr></table>
 <h3>Step 1: Pairwise Euclidean distances</h3>${T_HD}
 <p>مثال: $d(A, B) = \\sqrt{(1-1)^2 + (2-4)^2} = 2.00$.</p>
 <h3>Step 2: Single linkage</h3>
 <ol><li><strong>Iteration 1</strong>: أقل مسافة d(A, C) = 1.00 ← Merge AC. d(AC, B) = min(2.00, 2.24) = 2.00؛ d(AC, D) = min(5.83, 6.71) = 5.83؛ d(AC, E) = min(7.21, 8.06) = 7.21.</li>
 <li><strong>Iteration 2</strong>: أقل مسافة d(D, E) = 1.41 ← Merge DE. d(DE, AC) = min(5.83, 7.21) = 5.83؛ d(DE, B) = min(5.10, 6.32) = 5.10.</li>
 <li><strong>Iteration 3</strong>: أقل مسافة d(AC, B) = 2.00 ← Merge ACB. d(ACB, DE) = min(5.83, 5.10) = 5.10.</li>
 <li><strong>Iteration 4</strong>: Merge ACB و DE عند 5.10.</li></ol>
 <p>Final: <strong>(((A, C), B), (D, E))</strong>.</p>
 <h3>Step 3: Dendrogram</h3>
 <figure class="fig">${SVG_DEND}<figcaption>الترتيب تحت: D E B A C زي السلايد. ارتفاع كل دمج = المسافة.</figcaption></figure>`,
 example:"زي ما تجمّع صحابك: الأقرب لبعض الأول (A و C)، وبعدين اللي بعدهم، لحد ما الكل يبقى مجموعة واحدة.",
 mistake:"في single linkage استخدام max أو average بدل min وأنت بتحدّث الـ matrix.",
 linkback:"خطوات p11 بالأرقام.",
 q:{text:"لو استخدمنا complete linkage، d(AC, B) =",opts:["2.24","2.00","1.00","5.10"],correct:0,why:"max(2.00, 2.24)."}},

{id:"p13",title:"اختيار K: الـ Elbow method",
 idea:"شغّل k-means لكذا K، احسب WCSS لكل واحدة، وارسمها. خد الـ K اللي بعدها النزول بقى بسيط. في رسمة السلايد K = 3.",
 body:`$$WCSS = \\sum_{j=1}^{K}\\sum_{x_i \\in C_j}\\lVert x_i - \\mu_j\\rVert^2$$
 <ul><li>لكل نقطة: مربع بُعدها عن centroid بتاعها، ونجمع الكل.</li><li><span class="qt">As K increases, WCSS generally decreases.</span></li><li>الهدف: النقطة اللي بعدها زيادة clusters بتدي تحسن بسيط.</li></ul>
 <p>رسمة السلايد: من حوالي 900 عند K = 1 لحوالي 420 عند 2 ثم 170 عند 3، وبعدها الخط شبه مسطح. مسألة كاملة: <a href="r07-solved-sheets.html">Sheet 3 Q3</a>.</p>`,
 example:"أول كاشيرين في السوبر ماركت بيفرقوا جداً، والرابع مبتحسش بيه.",
 mistake:"اختيار أقل WCSS. أقل قيمة هي صفر لما كل نقطة تبقى cluster لوحدها.",
 linkback:"حل لعيب \"لازم تختار K مقدماً\" (p9).",
 q:{text:"WCSS لـ cluster فيه 4 و 8 (centroid = 6):",opts:["8","4","2","16"],correct:0,why:"(4 − 6)² + (8 − 6)² = 4 + 4."}},

{id:"p14",title:"اختيار K: الـ Silhouette score",
 idea:"s(i) = (b − a)/max(a، b): a = متوسط البعد عن نقط الـ cluster بتاعها، b = أقل متوسط بعد عن cluster تاني. من −1 لـ 1، والأكبر أحسن.",
 body:`$$s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))}$$
 <table dir="ltr"><tr><th>s(i)</th><th>Meaning on the slide</th></tr><tr><td>close to +1</td><td>Well-separated cluster membership</td></tr><tr><td>close to 0</td><td>Point lies near a cluster boundary</td></tr><tr><td>negative</td><td>Point may fit better in another cluster</td></tr></table>
 <p>بيقيس حاجتين: <strong>compactness</strong> (a) و <strong>separation</strong> (b). مسألة كاملة: <a href="r07-solved-sheets.html">Sheet 3 Q2</a>.</p>`,
 example:"قاعد مع شلة: a = قد إيه انت بعيد عن شلتك، b = قد إيه بعيد عن أقرب شلة تانية.",
 mistake:"تحط النقطة نفسها في متوسط a. لو الـ cluster فيه 3 نقط بنقسم على 2.",
 linkback:"الـ elbow (p13) بيبص على الـ compactness بس، ده بيضيف الـ separation.",
 q:{text:"a = 3 و b = 12. s(i) =",opts:["0.75","−0.75","0.25","9"],correct:0,why:"(12 − 3)/12."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Clustering: unsupervised learning",
 idea:"Clustering = an unsupervised technique that groups similar data points into clusters. Goal: find natural groupings in the data with minimal prior knowledge. A cluster: objects similar within the group and dissimilar to objects in other groups.",
 body:`<p>The slides open with a comparison: <strong>supervised</strong> (points coloured by labels with a separating line) vs <strong>unsupervised</strong> (points with no labels).</p>
 <ul><li><span class="qt">Clustering is an unsupervised machine learning technique used to group similar data points into clusters.</span></li>
 <li>The goal: identify <strong>natural groupings</strong> based on similarity, with <strong>minimal prior knowledge</strong>.</li>
 <li>Clustering is \"the process of organizing objects into groups whose members are similar in some way\".</li></ul>
 <h3>Cluster</h3>
 <ul><li>A collection of data objects:</li><li><strong>Similar</strong> (or related) to one another within the same group.</li><li><strong>Dissimilar</strong> (or unrelated) to the objects in other groups.</li></ul>
 <p>A good clustering has <strong>high intra-cluster similarity</strong> (points inside a cluster are alike) and <strong>low inter-cluster similarity</strong> (different clusters differ).</p>
 <h3>Main types of unsupervised learning</h3><ul><li>Clustering</li><li>Dimensionality reduction</li><li>Association rule mining</li><li>Anomaly detection</li></ul>`,
 example:"Given 1000 unlabelled customers, clustering might reveal \"students\", \"families\" and \"business people\" from their behaviour, without anyone naming those groups.",
 mistake:"Thinking clustering needs labels. It is unsupervised: there is no y at all.",
 linkback:"Lecture 1: unsupervised = \"these belong together\". These are the first real algorithms for that idea.",
 q:{text:"The key difference between classification and clustering:",opts:["Clustering has no labels","Clustering predicts numbers","Classification is unsupervised","No difference"],correct:0,why:"Clustering is unsupervised."}},

{id:"p2",title:"Applications of clustering",
 idea:"Document classification (k-means on content and topics), customer segmentation (by transactions and demography), cyber profiling (relationships between people), image segmentation (grouping similar pixels).",
 body:`<table><tr><th>Application</th><th>How</th></tr>
 <tr><td><span class="en">Document classification</span></td><td>k-means divides documents into clusters by content, topics and tags</td></tr>
 <tr><td><span class="en">Customer segmentation</span></td><td>Supermarkets and e-commerce sites group customers by transaction data and demography to target them with relevant products</td></tr>
 <tr><td><span class="en">Cyber profiling</span></td><td>Collect data on individuals and groups and cluster people by their connections to find patterns</td></tr>
 <tr><td><span class="en">Image segmentation</span></td><td>Group similar pixels (the slide: a cat photo split into cat, grass and sky)</td></tr></table>`,
 example:"A food delivery app groups customers into \"orders late at night\", \"orders for the family\" and \"hunts for deals\", and sends each group different offers.",
 mistake:"Confusing document classification here (clustering without labels) with ordinary supervised classification.",
 linkback:"Recommendation and document classification appeared with Naive Bayes (Lecture 4) as supervised; here they are done without labels.",
 q:{text:"Splitting an image's pixels into similar regions:",opts:["Image segmentation","Customer segmentation","Cyber profiling","Regression"],correct:0,why:"Grouping similar pixels."}},

{id:"p3",title:"Types of clustering",
 idea:"Hierarchical (agglomerative / divisive), probabilistic, disjoint (e.g. k-means), overlapping.",
 body:`<p>The slide draws a tree:</p>
 <ul><li><strong>Hierarchical</strong> → <span class="en">agglomerative</span> and <span class="en">divisive</span></li>
 <li><strong>Probabilistic</strong></li>
 <li><strong>Disjoint</strong> → <span class="en">k-means</span></li>
 <li><strong>Overlapping</strong></li></ul>
 <p><small>Added for understanding (not on the slide): disjoint means each point belongs to exactly one cluster; overlapping means a point may belong to several.</small></p>`,
 example:"Disjoint: each student is in exactly one class. Overlapping: a student can be on the football team and the chess team.",
 mistake:"Putting k-means under hierarchical. It is under disjoint.",
 linkback:"We detail k-means (p4 to p9) and hierarchical (p10 to p12).",
 q:{text:"K-means is of type:",opts:["Disjoint","Hierarchical","Overlapping","Probabilistic"],correct:0,why:"As in the slide's tree."}},

{id:"p4",title:"K-means: the idea",
 idea:"An unsupervised, iterative algorithm that divides the data into k clusters. Start with k random centroids → assign each point to the nearest centroid → new centroid = mean of its points → repeat until the clusters are stable.",
 body:`<ul><li><span class="qt">K-means clustering is an unsupervised machine learning algorithm used to group a dataset into k clusters.</span></li>
 <li>Iterative: it starts by <strong>randomly selecting k centroids</strong>.</li>
 <li>The whole dataset is divided into clusters by distance from the centroids.</li>
 <li>In the new clusters, each centroid is recomputed as the <strong>mean</strong> of its points.</li>
 <li>With the new centroids we regroup, and repeat until the clusters are <strong>stable</strong>.</li></ul>
 <p>The slides draw two repeating steps: <strong>cluster assignment</strong> (each point takes the colour of the nearest X) and <strong>move centroids</strong> (each X moves to the middle of its points), until the X's stop moving.</p>
 <h3>K-means for non-separated clusters</h3>
 <p>Even when the data has no clear gaps, k-means still splits it. The slide's example: <strong>T-shirt sizing</strong> by height and weight → 3 clusters (S, M, L) though the points touch.</p>`,
 example:"Three restaurants opening branches: place them randomly, send each customer to the nearest branch, move each branch to the middle of its customers, and repeat until the locations settle.",
 mistake:"Thinking a centroid must be a data point. It is a mean, so it can be anywhere.",
 linkback:"The same distances as KNN (Lecture 2), but with no labels.",
 q:{text:"The new centroid in k-means is computed as:",opts:["The mean of the cluster's points","The farthest point","Always the median","Random each time"],correct:0,why:"Taking the mean of the data points."}},

{id:"p5",title:"The k-means algorithm",
 idea:"Input: K and the training set. Randomly initialise μ1…μK. Repeat: for each i, c⁽ⁱ⁾ = index of the closest centroid to x⁽ⁱ⁾; for each k, μk = mean of the points in cluster k. (Flowchart: if no object moved group → end.)",
 body:`<p><strong>Input</strong>: $K$ (number of clusters), training set $\\{x^{(1)}, \\ldots, x^{(m)}\\}$.</p>
 <p>Randomly initialise $K$ cluster centroids $\\mu_1, \\ldots, \\mu_K \\in \\mathbb{R}^n$</p>
 <p><strong>Repeat</strong> {</p>
 <ul><li>for i = 1 to m: $c^{(i)}$ := index (1 to K) of the centroid closest to $x^{(i)}$ → <span class="en">cluster assignment</span></li>
 <li>for k = 1 to K: $\\mu_k$ := average (mean) of the points assigned to cluster k → <span class="en">move centroids</span></li></ul>
 <p>}</p>
 <p>The flowchart: start → number of clusters K → centroid → distance of objects to centroids → grouping by minimum distance → <strong>no object moved group?</strong> yes → end; no → back to centroid.</p>`,
 example:"Like reshuffling study groups each week until nobody needs to change group.",
 mistake:"Stopping after one iteration. Stop when no point changes cluster.",
 linkback:"The steps of p4 in detail.",
 q:{text:"The stopping condition in the flowchart:",opts:["No object changed group","After K iterations","When the centroids are 0","After one iteration"],correct:0,why:"No object moved group → end."}},

{id:"p6",title:"Distance measures",
 idea:"The distance decides how similarity is measured and shapes the clusters. Euclidean (A(2,3), B(6,7) → 5.66), squared Euclidean (32, more weight to outliers), normalised Euclidean, Manhattan (8), Minkowski, Chebyshev (max).",
 body:`<p><span class="qt">Distance measure will determine how the similarity of two elements is calculated and it will influence the shape of the clusters.</span></p>
 <table dir="ltr"><tr><th>#</th><th>Measure</th><th>Formula</th><th>Example A = (2, 3), B = (6, 7)</th></tr>
 <tr><td>1</td><td>Euclidean</td><td>√Σ(xᵢ − yᵢ)²</td><td>√(16 + 16) = 5.66</td></tr>
 <tr><td>2</td><td>Squared Euclidean</td><td>Σ(xᵢ − yᵢ)²</td><td>32 (more weight to outliers)</td></tr>
 <tr><td>3</td><td>Normalized Euclidean</td><td>√Σ (1/σᵢ²)(xᵢ − yᵢ)²</td><td>each dimension weighted by 1/variability</td></tr>
 <tr><td>4</td><td>Manhattan</td><td>Σ|xᵢ − yᵢ|</td><td>4 + 4 = 8</td></tr>
 <tr><td>5</td><td>Minkowski</td><td>(Σ|xᵢ − yᵢ|ᵐ)^(1/m)</td><td>generalises Euclidean and Manhattan</td></tr>
 <tr><td>6</td><td>Chebyshev</td><td>maxᵢ |xᵢ − yᵢ|</td><td>A = (2, 5), B = (6, 7): max(4, 2) = 4</td></tr></table>
 <h3>Practice</h3><div class="drill" data-drill="dist"></div>`,
 example:"Manhattan is walking a city grid (you follow the blocks); Euclidean is flying in a straight line.",
 mistake:"Thinking squared Euclidean changes nothing. The ordering is the same, but it inflates large distances and so gives outliers more weight.",
 linkback:"Euclidean, Manhattan, Minkowski and Chebyshev from KNN (Lecture 2, Lab 2).",
 q:{text:"What does normalised Euclidean add?",opts:["Weights each dimension by the inverse of its variability","Squares the distance","Takes the max","Sums absolute values"],correct:0,why:"1/σᵢ² per dimension."}},

{id:"p7",title:"K-means example: iteration 1",
 idea:"6 points, K = 2, the first two points as centroids: c1 = (185, 72), c2 = (170, 56). Euclidean: 3 → c2 (√20 < √433), 4 → c1 (√52 < √225), 5 → c1 (√9), 6 → c1 (√34). Clusters {1, 4, 5, 6} and {2, 3}.",
 body:`<p><span class="qt">Apply K(=2)-Means algorithm over the following data up to two iterations and show the clusters. Initially choose first two objects as initial centroids. Measure the distances using Euclidean distance.</span></p>${T_KM}
 <h3>Iteration 1: cluster assignment</h3>${T_IT1}
 <p>For example: $d(c_1, 3) = \\sqrt{(185-168)^2 + (72-60)^2} = \\sqrt{289 + 144} = \\sqrt{433}$, and $d(c_2, 3) = \\sqrt{4 + 16} = \\sqrt{20}$ → point 3 goes to c2.</p>
 <p><strong>c1 = {1, 4, 5, 6}</strong>, <strong>c2 = {2, 3}</strong>.</p>`,
 example:"Points by height and weight: tall, heavy people in one group, short, light people in the other.",
 mistake:"Wasting time on square roots: to compare you can compare under the root (433 > 20); the order is the same.",
 linkback:"The assignment step of p5.",
 q:{text:"In iteration 1, point 4 (179, 68) goes to:",opts:["c1 (√52 < √225)","c2","Both","Neither"],correct:0,why:"7.21 < 15."}},

{id:"p8",title:"K-means example: iteration 2",
 idea:"New centroids: c1 = mean(1, 4, 5, 6) = (183.5, 72.25), c2 = mean(2, 3) = (169, 58). Reassign: same clusters {1, 4, 5, 6} and {2, 3} → stable.",
 body:`<h3>Computing the centroids</h3>
 $$c_1 = \\Big(\\tfrac{185+179+182+188}{4},\\ \\tfrac{72+68+72+77}{4}\\Big) = (183.5,\\ 72.25)$$
 $$c_2 = \\Big(\\tfrac{170+168}{2},\\ \\tfrac{56+60}{2}\\Big) = (169,\\ 58)$$
 <h3>Iteration 2: cluster assignment</h3>${T_IT2}
 <p>For example: $d(c_1, 1) = \\sqrt{(183.5-185)^2 + (72.25-72)^2} = 1.5207$.</p>
 <p>Result: <strong>c1 = {1, 4, 5, 6}</strong>, <strong>c2 = {2, 3}</strong>, the same as iteration 1, so the clusters are stable.</p>`,
 example:"After each branch moves to the middle of its customers, every customer is still closest to the same branch, so nothing changes.",
 mistake:"Computing the new centroid from the two original points only. Take the mean of all points in the cluster.",
 linkback:"Move centroids from p5.",
 q:{text:"A cluster holds (2, 4) and (4, 8). Its centroid:",opts:["(3, 6)","(6, 12)","(2, 4)","(4, 8)"],correct:0,why:"The mean."}},

{id:"p9",title:"K-means advantages and disadvantages",
 idea:"Advantages: easy, scalable (10 or 10 million records), guaranteed convergence, general, stores only centroids. Disadvantages: K must be chosen in advance, sensitive to outliers, sensitive to initialisation (can hit a local optimum).",
 body:`<h3>Advantages</h3>
 <ol><li><strong>Easy to implement</strong>: iterative and relatively simple.</li>
 <li><strong>Scalability</strong>: works with 10 records or 10 million.</li>
 <li><strong>Convergence</strong>: guaranteed; it will give a result.</li>
 <li><strong>Generalization</strong>: not tied to a specific problem.</li>
 <li><strong>Efficient memory usage</strong>: stores only the cluster centroids.</li></ol>
 <h3>Disadvantages</h3>
 <ol><li><strong>Requires choosing K in advance</strong>, which may not be obvious.</li>
 <li><strong>Sensitive to outliers</strong>: outliers pull centroids away from the true centre.</li>
 <li><strong>Sensitive to initialisation</strong>: different initial centroids → different results; poor initialisation → poor clustering.</li></ol>
 <p>The slide: the same data with 3 different initialisations → 3 results; the algorithm may be trapped in a <strong>local optimum</strong>.</p>`,
 example:"If two branches start in the same neighbourhood, they may keep splitting the same customers while a large area elsewhere has no branch (a local optimum).",
 mistake:"Thinking \"guaranteed convergence\" means the best solution. It reaches a solution, which may be a local optimum.",
 linkback:"The mean is sensitive to outliers (Lab 1), which is why k-means is too.",
 q:{text:"The k-means weakness that gives two different results on the same data:",opts:["Sensitive to initialisation","Scalability","Memory","Generalization"],correct:0,why:"Different initial centroids → different results."}},

{id:"p10",title:"Hierarchical clustering and the dendrogram",
 idea:"Builds a tree (dendrogram) of clusters. Agglomerative (bottom-up): each point starts alone and clusters merge. Divisive (top-down): everything starts as one cluster and splits. In a dendrogram, the lower the merge point, the more similar the groups.",
 body:`<p><span class="qt">Hierarchical clustering builds a tree (dendrogram) of clusters by either merging smaller clusters (agglomerative) or splitting larger clusters (divisive).</span></p>
 <ol><li><strong>Agglomerative (\"bottom-up\")</strong>: each element starts as its own cluster; merge into larger clusters.</li>
 <li><strong>Divisive (\"top-down\")</strong>: start with the whole set and divide into smaller clusters.</li></ol>
 <p>The slide: agglomerative: A, B, C, D, E, F → BC, DE → DEF → BCDEF → ABCDEF; divisive is the same tree in reverse.</p>
 <h3>Dendrogram</h3>
 <ul><li>Like a <strong>family tree</strong> for clusters.</li><li>Shows how points or groups merge.</li>
 <li>At the bottom each point is its own group; moving up, similar groups combine.</li>
 <li><strong>The lower the merge point, the more similar the groups are.</strong></li>
 <li>It shows the grouping step by step.</li></ul>`,
 example:"A family tree: siblings meet at a low point (very close), cousins higher, the whole family at the top.",
 mistake:"Mixing up agglomerative and divisive. Agglomerative = merging (bottom-up); divisive = splitting (top-down).",
 linkback:"The hierarchical type from p3.",
 q:{text:"In a dendrogram, two groups merge at height 0.5 and two others at 4:",opts:["The ones at 0.5 are more similar","The ones at 4 are more similar","Equal","Height means nothing"],correct:0,why:"Lower merge = more similar."}},

{id:"p11",title:"The agglomerative algorithm and linkage",
 idea:"1 each point a cluster → 2 compute distances between all pairs → 3 merge the closest → 4 update the distance matrix → 5 repeat until one cluster → 6 draw the dendrogram. Linkage: single = min, complete = max, average = mean of point-to-point distances.",
 body:`<h3>Agglomerative algorithm steps</h3>
 <ol><li><strong>Start with individual points</strong>: each point is a cluster.</li>
 <li><strong>Calculate distances between clusters</strong>: every pair.</li>
 <li><strong>Merge the closest clusters</strong>: smallest distance → one cluster.</li>
 <li><strong>Update the distance matrix</strong>: one cluster fewer; recompute distances from the new cluster to the rest.</li>
 <li><strong>Repeat steps 3 and 4</strong> until one cluster remains.</li>
 <li><strong>Create a dendrogram</strong>.</li></ol>
 <h3>Inter-cluster distance (linkage)</h3>
 <table><tr><th>Linkage</th><th>Distance between two clusters</th></tr>
 <tr><td><span class="en">Single</span></td><td><strong>minimum</strong> distance between their points</td></tr>
 <tr><td><span class="en">Complete</span></td><td><strong>maximum</strong> distance</td></tr>
 <tr><td><span class="en">Average</span></td><td><strong>average</strong> distance</td></tr></table>
 <h3>Advantages and disadvantages</h3>
 <ul><li>✓ No need to specify the number of clusters in advance. ✓ Produces a dendrogram showing the data's structure.</li>
 <li>✗ Computationally intensive for large datasets. ✗ Sensitive to the choice of distance metric and linkage.</li></ul>
 <h3>Practice: which linkage?</h3><div class="drill" data-drill="link"></div>`,
 example:"Single linkage is like \"the distance between two cities = their closest border points\"; complete = \"their farthest points\"; average = \"the average over all pairs\".",
 mistake:"Thinking hierarchical needs K like k-means. Not needing K is its main advantage.",
 linkback:"K-means' first weakness (choosing K) is hierarchical clustering's strength.",
 q:{text:"Cluster {A, C} and B: d(A,B) = 2.00, d(C,B) = 2.24. With single linkage:",opts:["2.00","2.24","2.12","4.24"],correct:0,why:"min."}},

{id:"p12",title:"Hierarchical example: single linkage",
 idea:"5 points A(1,4), B(1,2), C(0,4), D(6,1), E(7,0). Smallest A-C = 1.00 → AC. Then D-E = 1.41 → DE. Then AC-B = 2.00 → ACB. Final merge ACB-DE = 5.10. Result (((A, C), B), (D, E)).",
 body:`<table dir="ltr"><tr><th>Instance</th><th>X</th><th>Y</th></tr><tr><td>A</td><td>1</td><td>4</td></tr><tr><td>B</td><td>1</td><td>2</td></tr><tr><td>C</td><td>0</td><td>4</td></tr><tr><td>D</td><td>6</td><td>1</td></tr><tr><td>E</td><td>7</td><td>0</td></tr></table>
 <h3>Step 1: pairwise Euclidean distances</h3>${T_HD}
 <p>For example: $d(A, B) = \\sqrt{(1-1)^2 + (2-4)^2} = 2.00$.</p>
 <h3>Step 2: single linkage</h3>
 <ol><li><strong>Iteration 1</strong>: smallest d(A, C) = 1.00 → merge AC. d(AC, B) = min(2.00, 2.24) = 2.00; d(AC, D) = min(5.83, 6.71) = 5.83; d(AC, E) = min(7.21, 8.06) = 7.21.</li>
 <li><strong>Iteration 2</strong>: smallest d(D, E) = 1.41 → merge DE. d(DE, AC) = min(5.83, 7.21) = 5.83; d(DE, B) = min(5.10, 6.32) = 5.10.</li>
 <li><strong>Iteration 3</strong>: smallest d(AC, B) = 2.00 → merge ACB. d(ACB, DE) = min(5.83, 5.10) = 5.10.</li>
 <li><strong>Iteration 4</strong>: merge ACB and DE at 5.10.</li></ol>
 <p>Final: <strong>(((A, C), B), (D, E))</strong>.</p>
 <h3>Step 3: dendrogram</h3>
 <figure class="fig">${SVG_DEND}<figcaption>Leaf order D E B A C as on the slide. Each merge's height is its distance.</figcaption></figure>`,
 example:"Grouping friends: the closest two first (A and C), then the next closest, until everyone is in one group.",
 mistake:"Using max or average instead of min when updating the matrix under single linkage.",
 linkback:"The p11 steps with numbers.",
 q:{text:"With complete linkage, d(AC, B) =",opts:["2.24","2.00","1.00","5.10"],correct:0,why:"max(2.00, 2.24)."}},

{id:"p13",title:"Choosing K: the elbow method",
 idea:"Run k-means for several K, compute the WCSS for each, and plot them. Take the K after which the drop becomes small. In the slide's plot, K = 3.",
 body:`$$WCSS = \\sum_{j=1}^{K}\\sum_{x_i \\in C_j}\\lVert x_i - \\mu_j\\rVert^2$$
 <ul><li>For each point: the squared distance to its centroid, all added up.</li><li><span class="qt">As K increases, WCSS generally decreases.</span></li><li>The goal: the point beyond which more clusters bring little improvement.</li></ul>
 <p>The slide's plot: about 900 at K = 1, about 420 at 2, about 170 at 3, then almost flat. A full problem: <a href="r07-solved-sheets.html">Sheet 3 Q3</a>.</p>`,
 example:"The first two supermarket cashiers make a big difference; you barely notice the fourth.",
 mistake:"Choosing the lowest WCSS. It reaches zero when every point is its own cluster.",
 linkback:"A remedy for \"K must be chosen in advance\" (p9).",
 q:{text:"WCSS of a cluster holding 4 and 8 (centroid = 6):",opts:["8","4","2","16"],correct:0,why:"(4 − 6)² + (8 − 6)² = 4 + 4."}},

{id:"p14",title:"Choosing K: the silhouette score",
 idea:"s(i) = (b − a)/max(a, b): a = mean distance to its own cluster's points, b = lowest mean distance to another cluster. From −1 to 1, larger is better.",
 body:`$$s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))}$$
 <table dir="ltr"><tr><th>s(i)</th><th>Meaning on the slide</th></tr><tr><td>close to +1</td><td>Well-separated cluster membership</td></tr><tr><td>close to 0</td><td>Point lies near a cluster boundary</td></tr><tr><td>negative</td><td>Point may fit better in another cluster</td></tr></table>
 <p>It measures two things: <strong>compactness</strong> (a) and <strong>separation</strong> (b). A full problem: <a href="r07-solved-sheets.html">Sheet 3 Q2</a>.</p>`,
 example:"Sitting with a group of friends: a = how far you are from your own group, b = how far from the nearest other group.",
 mistake:"Including the point itself in the mean for a. In a cluster of 3 points, divide by 2.",
 linkback:"The elbow (p13) only looks at compactness; this adds separation.",
 q:{text:"a = 3 and b = 12. s(i) =",opts:["0.75","−0.75","0.25","9"],correct:0,why:"(12 − 3)/12."}}
];

const LECTURE={
key:"machine-learning/08",
title:"Machine Learning - Lecture 8",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:8,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 8",
     sub:"Clustering: K-means و Hierarchical · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">Lecture 8: Introduction to Clustering</span>.'},
 en:{title:"Machine Learning · Lecture 8",
     sub:"Clustering: k-means and hierarchical · Fall 2025 · study guide",
     foot:'All content comes from the <span class="en">Lecture 8: Introduction to Clustering</span> slides.'}
},
parts:{ar:AR,en:EN},
drills:{
 dist:{choices:[{v:"566",label:"5.66"},{v:"32",label:"32"},{v:"8",label:"8"},{v:"4",label:"4"},{v:"5",label:"5"}],
  ar:[{t:"Euclidean بين (2, 3) و (6, 7)",a:"566",why:"√32."},{t:"Squared Euclidean بين (2, 3) و (6, 7)",a:"32",why:"16 + 16."},{t:"Manhattan بين (2, 3) و (6, 7)",a:"8",why:"4 + 4."},{t:"Chebyshev بين (2, 5) و (6, 7)",a:"4",why:"max(4, 2)."},{t:"Euclidean بين (0, 0) و (3, 4)",a:"5",why:"√25."}],
  en:[{t:"Euclidean between (2, 3) and (6, 7)",a:"566",why:"√32."},{t:"Squared Euclidean between (2, 3) and (6, 7)",a:"32",why:"16 + 16."},{t:"Manhattan between (2, 3) and (6, 7)",a:"8",why:"4 + 4."},{t:"Chebyshev between (2, 5) and (6, 7)",a:"4",why:"max(4, 2)."},{t:"Euclidean between (0, 0) and (3, 4)",a:"5",why:"√25."}]},
 link:{choices:[{v:"s",label:"Single"},{v:"c",label:"Complete"},{v:"a",label:"Average"}],
  ar:[{t:"المسافة = أقل مسافة بين نقط الـ clusterين",a:"s",why:"min."},{t:"المسافة = أكبر مسافة",a:"c",why:"max."},{t:"المسافة = متوسط كل الأزواج",a:"a",why:"average."},{t:"d(AC, B) = min(2.00, 2.24) = 2.00",a:"s",why:"min."},{t:"d(AC, B) = max(2.00, 2.24) = 2.24",a:"c",why:"max."}],
  en:[{t:"Distance = minimum between the clusters' points",a:"s",why:"min."},{t:"Distance = maximum",a:"c",why:"max."},{t:"Distance = mean of all pairs",a:"a",why:"average."},{t:"d(AC, B) = min(2.00, 2.24) = 2.00",a:"s",why:"min."},{t:"d(AC, B) = max(2.00, 2.24) = 2.24",a:"c",why:"max."}]}
},
final:{
ar:[
 {text:"Clustering نوعه:",opts:["Unsupervised","Supervised","Reinforcement","Regression"],correct:0,part:"p1",why:"مفيش labels."},
 {text:"Cluster جيد: عناصره:",opts:["متشابهة جوه ومختلفة عن الـ clusters التانية","مختلفة جوه","كلها outliers","ليها نفس الـ label"],correct:0,part:"p1",why:"similar inside، dissimilar outside."},
 {text:"تقسيم عملاء سوبرماركت حسب المشتريات:",opts:["Customer segmentation","Image segmentation","Cyber profiling","Regression"],correct:0,part:"p2",why:"من السلايد."},
 {text:"Agglomerative و Divisive تحت:",opts:["Hierarchical","Disjoint","Overlapping","Probabilistic"],correct:0,part:"p3",why:"شجرة الأنواع."},
 {text:"خطوتين K-means المتكررين:",opts:["Cluster assignment و Move centroids","Split و Merge","Forward و Backward","Train و Test"],correct:0,part:"p4",why:"من السلايدات."},
 {text:"K-means بيقف لما:",opts:["مفيش نقطة غيرت الـ cluster","K = 1","الـ centroids = 0","بعد epoch واحدة"],correct:0,part:"p5",why:"stable."},
 {text:"Squared Euclidean بين (2, 3) و (6, 7):",opts:["32","5.66","8","4"],correct:0,part:"p6",why:"16 + 16."},
 {text:"Chebyshev distance:",opts:["max |xᵢ − yᵢ|","Σ|xᵢ − yᵢ|","√Σ(xᵢ − yᵢ)²","min |xᵢ − yᵢ|"],correct:0,part:"p6",why:"max."},
 {text:"مثال K-means iteration 1: النقطة 3 (168, 60) راحت:",opts:["c2","c1","الاتنين","مش معروف"],correct:0,part:"p7",why:"√20 < √433."},
 {text:"iteration 2: c1 الجديد:",opts:["(183.5, 72.25)","(185, 72)","(169, 58)","(178.7, 67.5)"],correct:0,part:"p8",why:"mean(1, 4, 5, 6)."},
 {text:"عيب K-means مع الـ outliers:",opts:["بتشد الـ centroids بعيد","بتمنع الـ convergence","بتزود K","مفيش تأثير"],correct:0,part:"p9",why:"Sensitive to outliers."},
 {text:"في الـ dendrogram، الدمج الأوطى معناه:",opts:["المجموعات أشبه ببعض","أبعد","آخر خطوة","outliers"],correct:0,part:"p10",why:"The lower the merge point, the more similar."},
 {text:"ميزة hierarchical على K-means:",opts:["مش محتاج تحدد عدد الـ clusters","أسرع للداتا الكبيرة","مش حساس للـ linkage","بيستخدم labels"],correct:0,part:"p11",why:"Does not require K."},
 {text:"Complete linkage:",opts:["أكبر مسافة بين نقط الـ clusterين","أقل مسافة","المتوسط","مسافة الـ centroids"],correct:0,part:"p11",why:"max."},
 {text:"المثال الـ hierarchical: أول دمج:",opts:["A و C (1.00)","D و E (1.41)","A و B (2.00)","B و D"],correct:0,part:"p12",why:"أقل مسافة في الـ matrix."},
 {text:"في الـ elbow method بناخد:",opts:["الـ K اللي بعدها التحسن في WCSS بسيط","الـ K صاحبة أقل WCSS","أكبر K","K = 2 دايماً"],correct:0,part:"p13",why:"الكوع، مش أقل رقم."},
 {text:"Silhouette سالب معناه:",opts:["النقطة غالباً أنسب لـ cluster تاني","تصنيف ممتاز","على الحدود بالظبط","K صغيرة"],correct:0,part:"p14",why:"a > b."}],
en:[
 {text:"Clustering is:",opts:["Unsupervised","Supervised","Reinforcement","Regression"],correct:0,part:"p1",why:"No labels."},
 {text:"A good cluster's members are:",opts:["Similar inside and dissimilar to other clusters","Different inside","All outliers","Sharing the same label"],correct:0,part:"p1",why:"Similar inside, dissimilar outside."},
 {text:"Grouping supermarket customers by purchases:",opts:["Customer segmentation","Image segmentation","Cyber profiling","Regression"],correct:0,part:"p2",why:"From the slide."},
 {text:"Agglomerative and divisive fall under:",opts:["Hierarchical","Disjoint","Overlapping","Probabilistic"],correct:0,part:"p3",why:"The types tree."},
 {text:"The two repeating k-means steps:",opts:["Cluster assignment and move centroids","Split and merge","Forward and backward","Train and test"],correct:0,part:"p4",why:"From the slides."},
 {text:"K-means stops when:",opts:["No point changes cluster","K = 1","The centroids are 0","After one epoch"],correct:0,part:"p5",why:"Stable."},
 {text:"Squared Euclidean between (2, 3) and (6, 7):",opts:["32","5.66","8","4"],correct:0,part:"p6",why:"16 + 16."},
 {text:"Chebyshev distance:",opts:["max |xᵢ − yᵢ|","Σ|xᵢ − yᵢ|","√Σ(xᵢ − yᵢ)²","min |xᵢ − yᵢ|"],correct:0,part:"p6",why:"max."},
 {text:"K-means example iteration 1: point 3 (168, 60) goes to:",opts:["c2","c1","Both","Unknown"],correct:0,part:"p7",why:"√20 < √433."},
 {text:"Iteration 2: the new c1:",opts:["(183.5, 72.25)","(185, 72)","(169, 58)","(178.7, 67.5)"],correct:0,part:"p8",why:"mean(1, 4, 5, 6)."},
 {text:"K-means' weakness with outliers:",opts:["They pull centroids away","They prevent convergence","They increase K","No effect"],correct:0,part:"p9",why:"Sensitive to outliers."},
 {text:"In a dendrogram, a lower merge means:",opts:["The groups are more similar","Farther apart","The last step","Outliers"],correct:0,part:"p10",why:"The lower the merge point, the more similar."},
 {text:"Hierarchical's advantage over k-means:",opts:["No need to specify the number of clusters","Faster on large data","Not sensitive to linkage","Uses labels"],correct:0,part:"p11",why:"Does not require K."},
 {text:"Complete linkage:",opts:["Largest distance between the clusters' points","Smallest distance","The average","Distance between centroids"],correct:0,part:"p11",why:"max."},
 {text:"Hierarchical example: the first merge:",opts:["A and C (1.00)","D and E (1.41)","A and B (2.00)","B and D"],correct:0,part:"p12",why:"Smallest distance in the matrix."},
 {text:"In the elbow method you choose:",opts:["The K after which WCSS improves only slightly","The K with the lowest WCSS","The largest K","Always K = 2"],correct:0,part:"p13",why:"The elbow, not the lowest number."},
 {text:"A negative silhouette means:",opts:["The point probably fits another cluster better","Excellent clustering","Exactly on the boundary","K is too small"],correct:0,part:"p14",why:"a > b."}]
},
keyPoints:{
ar:[
 "Clustering: unsupervised، تجميع المتشابه. Cluster: متشابه جوه، مختلف بره.",
 "Applications: documents، customer segmentation، cyber profiling، image segmentation.",
 "Types: Hierarchical (agglomerative / divisive)، Probabilistic، Disjoint (K-means)، Overlapping.",
 "K-means: k centroids عشوائية ← assign لأقرب ← centroid = mean ← كرر لحد ما يثبت.",
 "Distances: Euclidean 5.66، Squared 32، Manhattan 8، Chebyshev max، Normalized (1/σ²)، Minkowski.",
 "مثال K-means: {1, 4, 5, 6} و {2, 3}؛ centroids (183.5, 72.25) و (169, 58).",
 "K-means: سهل، scalable، converges؛ لكن لازم K، حساس للـ outliers والـ initialization (local optimum).",
 "Hierarchical: dendrogram، single = min، complete = max، average. مثال: (((A, C), B), (D, E)) عند 1.00، 1.41، 2.00، 5.10.",
 "اختيار K: elbow (WCSS، خد الكوع) و silhouette = (b − a)/max(a، b)، الأكبر أحسن."],
en:[
 "Clustering: unsupervised grouping of similar items. A cluster is similar inside, different outside.",
 "Applications: documents, customer segmentation, cyber profiling, image segmentation.",
 "Types: hierarchical (agglomerative / divisive), probabilistic, disjoint (k-means), overlapping.",
 "K-means: k random centroids → assign to nearest → centroid = mean → repeat until stable.",
 "Distances: Euclidean 5.66, squared 32, Manhattan 8, Chebyshev max, normalised (1/σ²), Minkowski.",
 "K-means example: {1, 4, 5, 6} and {2, 3}; centroids (183.5, 72.25) and (169, 58).",
 "K-means: easy, scalable, converges; but needs K, sensitive to outliers and initialisation (local optimum).",
 "Hierarchical: dendrogram; single = min, complete = max, average. Example: (((A, C), B), (D, E)) at 1.00, 1.41, 2.00, 5.10.",
 "Choosing K: elbow (WCSS, take the elbow) and silhouette = (b − a)/max(a, b), larger is better."]
},
glossary:[
 ["Clustering","تجميع النقط المتشابهة من غير labels","Grouping similar points without labels"],
 ["Cluster","مجموعة عناصر متشابهة","A group of similar objects"],
 ["Centroid","مركز الـ cluster (mean)","Cluster centre (mean)"],
 ["K-means","K clusters بالـ assign و move centroids","K clusters via assign and move centroids"],
 ["Disjoint / overlapping","نقطة في cluster واحد / أكتر","A point in one cluster / several"],
 ["Hierarchical clustering","شجرة clusters (dendrogram)","A tree of clusters (dendrogram)"],
 ["Agglomerative / divisive","bottom-up تجميع / top-down تقسيم","Bottom-up merging / top-down splitting"],
 ["Dendrogram","شجرة بتوري ترتيب الدمج","Tree showing the merge order"],
 ["Single / complete / average linkage","min / max / متوسط المسافات","min / max / mean distance"],
 ["Squared Euclidean","Σ(x − y)²، وزن أكبر للـ outliers","Σ(x − y)², more weight to outliers"],
 ["Normalized Euclidean","كل بُعد مقسوم على σ²","Each dimension divided by σ²"],
 ["Chebyshev","max |x − y|","max |x − y|"],
 ["Local optimum","حل كويس محلياً مش الأحسن","Locally good, not the best"]
],
tables:[
 {title:{ar:"K-means مقابل Hierarchical",en:"K-means vs hierarchical"},head:{ar:["","K-means","Hierarchical"],en:["","K-means","Hierarchical"]},en:[],
  rows:[[{ar:"لازم K؟",en:"Needs K?"},{ar:"أيوه",en:"Yes"},{ar:"لأ",en:"No"}],[{ar:"الناتج",en:"Output"},{ar:"K clusters + centroids",en:"K clusters + centroids"},"dendrogram"],[{ar:"الداتا الكبيرة",en:"Large data"},"scalable",{ar:"تقيل",en:"Computationally intensive"}],[{ar:"حساس لـ",en:"Sensitive to"},{ar:"outliers، initialization",en:"Outliers, initialisation"},{ar:"distance metric، linkage",en:"Distance metric, linkage"}]]}
]
};
