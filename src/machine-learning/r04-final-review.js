/* Machine Learning · Final Review · Lectures 1-9 (labs not included)
   Source: the nine lecture pages of this course, "Midterm Revision.pdf" and Sheets 1-4.
   Parts p14-p18 are practice problems written for this page (not from the course material). */

const LNK=(n,t)=>`<a href="${n}.html">${t}</a>`;
const M=rows=>`<table dir="ltr" class="mat">${rows.map(r=>`<tr>${r.map(c=>`<td>${String(c).replace("-","−")}</td>`).join("")}</tr>`).join("")}</table>`;
const T_MET=`<table dir="ltr"><tr><th>Metric</th><th>Formula</th><th>TP 105, FP 15, TN 55, FN 10</th></tr>
 <tr><td>Accuracy</td><td>(TP + TN) / total</td><td>160/185 = 0.8649</td></tr>
 <tr><td>Precision</td><td>TP / (TP + FP)</td><td>105/120 = 0.875</td></tr>
 <tr><td>Recall</td><td>TP / (TP + FN)</td><td>105/115 = 0.913</td></tr>
 <tr><td>F1</td><td>2PR / (P + R)</td><td>≈ 0.894</td></tr></table>`;
const T_GATE=`<table dir="ltr"><tr><th>Gate</th><th>Weights (bias, x1, x2)</th><th>One neuron?</th></tr>
 <tr><td>OR</td><td>−10, 20, 20</td><td>Yes</td></tr><tr><td>AND</td><td>−30, 20, 20</td><td>Yes</td></tr>
 <tr><td>NOT x1</td><td>10, −20</td><td>Yes</td></tr><tr><td>(NOT x1) AND (NOT x2)</td><td>10, −20, −20</td><td>Yes</td></tr>
 <tr><td>XOR / XNOR</td><td>needs a hidden layer</td><td>No</td></tr></table>`;
const T_CHAIN=`<table dir="ltr"><tr><th>Term</th><th>Comes from</th><th>Value</th></tr>
 <tr><td>∂L/∂ŷ</td><td>L = ½(y − ŷ)²</td><td>ŷ − y</td></tr>
 <tr><td>∂ŷ/∂z</td><td>ŷ = 1/(1 + e^(−z))</td><td>ŷ(1 − ŷ)</td></tr>
 <tr><td>∂z/∂W</td><td>z = Σ Wx + b</td><td>the input of that weight</td></tr></table>`;
const T_DIST=`<table dir="ltr"><tr><th>Distance</th><th>Formula</th><th>(2, 3) to (6, 7)</th></tr>
 <tr><td>Euclidean</td><td>√Σ(x − y)²</td><td>5.66</td></tr><tr><td>Squared Euclidean</td><td>Σ(x − y)²</td><td>32</td></tr>
 <tr><td>Manhattan</td><td>Σ|x − y|</td><td>8</td></tr><tr><td>Chebyshev</td><td>max |x − y|</td><td>4</td></tr></table>`;
const T_PLUS=`<table dir="ltr"><tr><th>Where</th><th>Formula</th><th>The +1 is</th></tr>
 <tr><td>Θ size</td><td>s(j+1) × (s(j) <strong>+ 1</strong>)</td><td>the bias unit</td></tr>
 <tr><td>Conv parameters</td><td>(F·F·D <strong>+ 1</strong>) × filters</td><td>one bias per filter</td></tr>
 <tr><td>Conv / pool output</td><td>(N + 2P − F)/S <strong>+ 1</strong></td><td>the starting position</td></tr>
 <tr><td>Laplace</td><td>(count <strong>+ 1</strong>) / (class + number of values)</td><td>one extra case per value</td></tr>
 <tr><td>Perceptron</td><td>x0 = <strong>1</strong></td><td>the input of w0</td></tr></table>`;
const T_PER=`<table dir="ltr"><tr><th>Ep</th><th>(x1, x2), y</th><th>w before</th><th>net</th><th>y'</th><th>w after</th></tr>
 <tr><td>1</td><td>(2, 1), 1</td><td>(0, 0, 0)</td><td>0</td><td>0</td><td><strong>(1, 2, 1)</strong></td></tr>
 <tr><td>1</td><td>(1, −1), 0</td><td>(1, 2, 1)</td><td>2</td><td>1</td><td><strong>(0, 1, 2)</strong></td></tr>
 <tr><td>1</td><td>(−1, 2), 1</td><td>(0, 1, 2)</td><td>3</td><td>1</td><td>no change</td></tr>
 <tr><td>1</td><td>(−2, −1), 0</td><td>(0, 1, 2)</td><td>−4</td><td>0</td><td>no change</td></tr>
 <tr><td>2</td><td>all four</td><td>(0, 1, 2)</td><td>4, −1, 3, −4</td><td>1, 0, 1, 0</td><td>no change</td></tr></table>`;
const T_KM1=`<table dir="ltr"><tr><th>Point</th><th>to c1 (1, 1)</th><th>to c2 (2, 1)</th><th>Cluster</th></tr>
 <tr><td>A (1, 1)</td><td>0</td><td>1</td><td>1</td></tr><tr><td>B (2, 1)</td><td>1</td><td>0</td><td>2</td></tr>
 <tr><td>C (4, 3)</td><td>√13 = 3.61</td><td>√8 = 2.83</td><td>2</td></tr><tr><td>D (5, 4)</td><td>5</td><td>√18 = 4.24</td><td>2</td></tr></table>`;
const T_KM2=`<table dir="ltr"><tr><th>Point</th><th>to c1 (1, 1)</th><th>to c2 (3.67, 2.67)</th><th>Cluster</th></tr>
 <tr><td>A (1, 1)</td><td>0</td><td>3.14</td><td>1</td></tr><tr><td>B (2, 1)</td><td>1</td><td>2.36</td><td><strong>1 (moved)</strong></td></tr>
 <tr><td>C (4, 3)</td><td>3.61</td><td>0.47</td><td>2</td></tr><tr><td>D (5, 4)</td><td>5</td><td>1.89</td><td>2</td></tr></table>`;
const T_HD=`<table dir="ltr"><tr><th></th><th>P</th><th>Q</th><th>R</th><th>S</th></tr>
 <tr><th>P</th><td>0</td><td>2</td><td>5</td><td>9</td></tr><tr><th>Q</th><td>2</td><td>0</td><td>3</td><td>7</td></tr>
 <tr><th>R</th><td>5</td><td>3</td><td>0</td><td>4</td></tr><tr><th>S</th><td>9</td><td>7</td><td>4</td><td>0</td></tr></table>`;
const T_CNN=`<table dir="ltr"><tr><th>Layer</th><th>Settings</th><th>Output (H × W × D)</th><th>Parameters</th></tr>
 <tr><td>Input</td><td></td><td>64 × 64 × 3</td><td></td></tr>
 <tr><td>Conv1</td><td>16 filters 5 × 5, S 1, P 0</td><td>60 × 60 × 16</td><td>(5·5·3 + 1)·16 = 1216</td></tr>
 <tr><td>Pool1</td><td>2 × 2, S 2</td><td>30 × 30 × 16</td><td>0</td></tr>
 <tr><td>Conv2</td><td>32 filters 3 × 3, S 1, P 1</td><td>30 × 30 × 32</td><td>(3·3·16 + 1)·32 = 4640</td></tr>
 <tr><td>Pool2</td><td>2 × 2, S 2</td><td>15 × 15 × 32</td><td>0</td></tr>
 <tr><td>Flatten</td><td></td><td>7200</td><td>0</td></tr></table>`;
const IMG=[[1,2,0,1],[0,1,3,1],[2,1,0,0],[1,0,1,2]], FIL=[[1,0],[0,-1]], FMAP=[[0,-1,-1],[-1,1,3],[2,0,-2]], RELU=[[0,0,0],[0,1,3],[2,0,0]], PMAP=[[1,3],[2,3]];
const PIPE=`<div dir="ltr" style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;margin:8px 0">${[["Image 4 × 4",IMG],["Filter 2 × 2",FIL],["Feature map 3 × 3",FMAP],["After ReLU",RELU],["Max pool 2 × 2, S 1",PMAP]].map(([t,m])=>`<div><small>${t}</small>${M(m)}</div>`).join("")}</div>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"خريطة المنهج: أنهي algorithm لأنهي سؤال",
 idea:"أول سؤال في أي مسألة: فيه label ولا لأ؟ لو فيه: الـ output فئة (classification) ولا رقم (regression)؟ لو مفيش: clustering. بعد كده اختار الـ algorithm.",
 body:`<table dir="ltr"><tr><th>Lec</th><th>Algorithm</th><th>Type</th><th>Key idea</th></tr>
 <tr><td>2</td><td>KNN</td><td>Supervised, lazy</td><td>Vote of the K nearest</td></tr>
 <tr><td>3</td><td>Decision tree / random forest</td><td>Supervised</td><td>Max information gain / bagging</td></tr>
 <tr><td>4</td><td>Naive Bayes</td><td>Classification, probabilistic</td><td>argmax P(C) Π P(x|C)</td></tr>
 <tr><td>5</td><td>Linear regression</td><td>Regression</td><td>Minimise J by gradient descent</td></tr>
 <tr><td>6</td><td>Logistic regression</td><td>Classification</td><td>Sigmoid of θᵀx</td></tr>
 <tr><td>7</td><td>ANN</td><td>Supervised</td><td>Layers of neurons + backprop</td></tr>
 <tr><td>8</td><td>K-means / hierarchical</td><td>Unsupervised</td><td>Group by distance</td></tr>
 <tr><td>9</td><td>CNN</td><td>Deep learning</td><td>Filters + pooling + FC</td></tr></table>
 <p>في الـ 9 محاضرات فيه 3 أفكار بترجع كل شوية: <strong>المسافة</strong> (KNN، k-means، hierarchical)، <strong>الـ gradient descent</strong> (linear، logistic، ANN، CNN)، و<strong>الـ sigmoid</strong> (logistic، neuron).</p>
 <h3>اتدرّب: أنهي نوع؟</h3><div class="drill" data-drill="type"></div>`,
 example:"مستشفى: \"المريض هيرجع خلال شهر ولا لأ\" = classification. \"هيقعد كام يوم\" = regression. \"قسّم المرضى لمجموعات متشابهة\" = clustering. \"الأشعة دي فيها كسر؟\" = CNN.",
 mistake:"حط Logistic regression تحت regression، أو k-means تحت supervised. الاتنين أسئلة MCQ جاهزة.",
 linkback:"القايمة دي هي هيكل المراجعة كلها: كل سطر ليه جزء تحت.",
 q:{text:"عندك مليون عميل من غير أي label وعايز 5 شرايح. الاختيار الأنسب:",opts:["K-means بـ K = 5","Hierarchical","Logistic regression","KNN بـ K = 5"],correct:0,why:"مفيش labels، وعدد المجموعات معروف، والداتا كبيرة (k-means scalable). الـ K في KNN حاجة تانية: عدد الجيران، ومحتاج labels."}},

{id:"p2",title:"Lectures 1-2: الأساسيات و KNN",
 idea:"ML: Data + Answers ← Rules. KNN: non-parametric، lazy: مسافة ← أقرب K ← majority vote. K فردي، و normalization الأول. Overfitting = حفظ الـ noise.",
 body:`<ul><li><strong>الدواير</strong>: DL جوه ML جوه AI. Data Science متداخلة معاهم.</li>
 <li><span class="en">Dimensionality</span> = عدد الـ features بس. <strong>Algorithm</strong> = الطريقة، <strong>Model</strong> = ناتج الـ training.</li>
 <li><strong>Pipeline</strong>: Collection ← Preprocessing ← Feature engineering (PCA / LDA) ← Model selection ← Training ← Evaluation ← Deployment.</li>
 <li><strong>Features</strong>: continuous / discrete، nominal (من غير ترتيب) / ordinal (بترتيب).</li>
 <li><strong>المسافات</strong>: Euclidean $\\sqrt{\\sum(x-y)^2}$، Manhattan $\\sum|x-y|$، Minkowski (q = 1 Manhattan، q = 2 Euclidean)، Hamming للـ categorical.</li>
 <li><strong>K</strong>: صغير ← حدود متعرجة (overfitting)، كبير ← أنعم. بنختاره بالتجربة.</li>
 <li><strong>Min-Max</strong>: $(X-\\min)/(\\max-\\min)$.</li></ul>
 <p>مسألة الـ revision: S = (78، 7) ← أقرب 3 مسافات 2.236 B، 3.000 B، 7.071 A ← <strong>B</strong>.</p>
 <p>التفاصيل: ${LNK("01-introduction","Lecture 1")} · ${LNK("02-knn-evaluation","Lecture 2")} · ${LNK("r01-midterm-review","مراجعة الميدترم")}</p>`,
 example:"سعر شقة من أقرب 3 شقق ليها في المساحة والموقع: نفس فكرة KNN.",
 mistake:"تسيب المرتب (بالآلاف) والعمر (بالعشرات) من غير scaling: المرتب هيقرر لوحده.",
 linkback:"المسافات هنا هي هي اللي في clustering (p11).",
 q:{text:"المسافة بين (1، 5) و (4، 1): Euclidean ثم Manhattan:",opts:["5 ثم 7","7 ثم 5","25 ثم 7","5 ثم 4"],correct:0,why:"√(9 + 16) = 5، و 3 + 4 = 7. الـ 25 هي الـ squared Euclidean."}},

{id:"p3",title:"Lecture 2: قياس الموديل",
 idea:"Precision مقامها اللي الموديل قال عليهم positive. Recall مقامها الـ positive الحقيقيين. Accuracy بتضلل مع imbalance.",
 body:`${T_MET}
 <ul><li><strong>FP</strong>: قال positive وهو negative. <strong>FN</strong>: قال negative وهو positive.</li>
 <li>الأمراض: الـ FN أخطر ← نهتم بالـ recall. الـ spam: الـ FP أخطر ← نهتم بالـ precision.</li>
 <li>Macro-F1 = متوسط F1 لكل class (multi-class).</li></ul>`,
 example:"لجنة بتمسك الغش: Precision = من اللي اتمسكوا، كام غشاش فعلاً. Recall = من كل الغشاشين، كام اتمسك.",
 mistake:"قلب المقامين. وكمان: اقرا عناوين الجدول الأول، مش كل confusion matrix صفوفها actual.",
 linkback:"تتطبق على أي classifier: KNN، tree، Naive Bayes، logistic، ANN.",
 q:{text:"داتا فيها 950 سليم و 50 مريض. موديل قال \"سليم\" للكل. Accuracy و Recall للمرضى:",opts:["95% و 0","95% و 50%","50% و 0","0 و 95%"],correct:0,why:"950/1000 صح، بس TP = 0 ← recall = 0/50. ده المثال الكلاسيك لتضليل الـ accuracy."}},

{id:"p4",title:"Lecture 3: Decision Tree و Random Forest",
 idea:"Entropy = −Σ p log₂ p. Gain = Entropy(S) − Σ (|Sv|/|S|) Entropy(Sv). أكبر gain = الـ root. Random Forest = bagging على شجر.",
 body:`<ul><li>Non-parametric، divide-and-conquer، greedy top-down recursive.</li>
 <li>قيم محفوظة: نقي 0، 50/50 = 1، 9/5 = 0.940، 3/2 = 0.971، 2/1 = 0.918، 3/1 = 0.811.</li>
 <li><strong>Play Tennis</strong>: Outlook 0.246 (root) &gt; Humidity 0.151 &gt; Wind 0.048 &gt; Temp 0.029.</li>
 <li><strong>Edibility</strong>: IG(Color) = 0.6667، IG(Flavor) = 0.0817 ← Color. Red Yes، Blue No، Green ← Flavor.</li>
 <li><strong>العيوب</strong>: overfitting، instability، bias للـ many levels، greedy، lack of smoothness.</li>
 <li><strong>Bagging</strong> (متوازي، with replacement) مقابل <strong>Boosting</strong> (sequential: AdaBoost، XGBoost).</li></ul>
 <p>التفاصيل: ${LNK("03-decision-trees","Lecture 3")}</p>`,
 example:"لعبة 20 سؤال: السؤال اللي يقسم الاحتمالات أحسن تقسيم تسأله الأول. ده الـ information gain.",
 mistake:"المتوسط العادي بدل الموزون، أو استخدام gains الـ root جوه فرع من غير ما تحسبها تاني على صفوف الفرع.",
 linkback:"Overfitting من Lecture 2 هو أكبر عيب للشجرة، والـ random forest هو الحل.",
 q:{text:"S فيها 8 صفوف (4 Yes، 4 No). attribute بيقسمها: فرع 4 Yes / 0 No، وفرع 0 Yes / 4 No. الـ gain:",opts:["1","0","0.5","0.811"],correct:0,why:"Entropy(S) = 1، والفرعين نقيين (0) ← 1 − 0 = 1. أكبر gain ممكن هنا."}},

{id:"p5",title:"Lecture 4: Naive Bayes",
 idea:"نختار argmax P(C) × Π P(xᵢ|C). الـ likelihood = عدد القيمة مع الـ class ÷ عدد الـ class. صفر ← Laplace.",
 body:`<ul><li>$P(C|X) = \\dfrac{P(X|C)\\,P(C)}{P(X)}$، و P(X) بنشيله لأنه نفسه لكل الـ classes.</li>
 <li>"Naive" = بنفترض الـ features independent لما نعرف الـ class.</li>
 <li><strong>Play Tennis</strong> (Sunny، Cool، High، Strong): Yes 0.0053، No 0.0206 ← <strong>No</strong>.</li>
 <li><strong>العربيات</strong> (Red، SUV، Domestic): Yes 0.024، No 0.072 ← <strong>No</strong>.</li>
 <li><strong>Laplace</strong>: 0/1000 بـ 3 قيم ← 1/1003 (المقام + عدد القيم).</li></ul>
 <p>التفاصيل: ${LNK("04-naive-bayes","Lecture 4")}</p>`,
 example:"دكتور بيضرب احتمال كل عَرَض لوحده بدل ما يستنى مريض بنفس الأعراض كلها.",
 mistake:"القسمة على كل الصفوف (2/14) بدل عدد الـ class (2/9)، أو نسيان الـ prior.",
 linkback:"Classifier بيطلّع احتمالات، زي logistic regression (p7) بس بالعد مش بالـ θ.",
 q:{text:"P(A|Yes) = 0.5، P(B|Yes) = 0.2، P(Yes) = 0.6؛ P(A|No) = 0.3، P(B|No) = 0.5، P(No) = 0.4. الـ class لـ (A، B):",opts:["Tie: 0.06 و 0.06","Yes: 0.1 مقابل 0.06","No: 0.15 مقابل 0.1","Yes: 0.6 مقابل 0.4"],correct:0,why:"0.6 × 0.5 × 0.2 = 0.06، و 0.4 × 0.3 × 0.5 = 0.06. اللي قال No نسي الـ prior."}},

{id:"p6",title:"Lecture 5: Linear Regression و Gradient Descent",
 idea:"hθ = θᵀx. J = (1/2m) Σ(h − y)². θj −= (α/m) Σ(h − y) xⱼ، كلهم مع بعض. J بتزيد ← قلّل α.",
 body:`<ul><li>θ0 بيتضرب في x0 = 1، فمفيش x في update بتاعه.</li>
 <li>Slope موجب ← θ تقل. سالب ← θ تزيد.</li>
 <li><strong>Batch</strong>: update لكل epoch. <strong>SGD</strong>: لكل مثال، noisy. <strong>Mini-batch</strong>: 32 لـ 256، الأشهر في DL.</li>
 <li><strong>Revision Q5</strong>: θ = (1، 1)، α = 0.01 ← J = 10.75، θ0 = 1.045، θ1 = 1.125.</li>
 <li><strong>Sheet 2 Q1</strong>: (10، 5) ← (10.4، 7.075) ← (10.69225، 8.5075).</li></ul>
 <p>التفاصيل: ${LNK("05-linear-regression","Lecture 5")}</p>`,
 example:"نازل جبل في الضباب: بتحس بميل الأرض وتاخد خطوة لتحت. α هو طول الخطوة.",
 mistake:"تحدّث θ0 الأول وبعدين تستخدم الجديد في حساب θ1. لازم simultaneous: احسب الاتنين من القديم.",
 linkback:"نفس معادلة الـ update هترجع في logistic (p8) والـ perceptron (p9) والـ backprop (p10).",
 q:{text:"m = 2، الأخطاء (h − y) = 2 و −4، و x = 1 و 3، α = 0.1. التغيير في θ1:",opts:["+0.5","−0.5","+0.1","+1"],correct:0,why:"Σ(h − y)x = 2 − 12 = −10 ← −(0.1/2)(−10) = +0.5. الـ +0.1 هو تغيير θ0 (نسي × x)."}},

{id:"p7",title:"Lecture 6: Logistic Regression والـ decision boundary",
 idea:"Classification. hθ(x) = 1/(1 + e^(−θᵀx)) = P(y = 1|x). نتوقع 1 لو θᵀx ≥ 0. الـ boundary هو θᵀx = 0.",
 body:`<ul><li><strong>ليه مش linear؟</strong> ناتج الخط ممكن يبقى أكبر من 1 أو أقل من 0، فمش احتمال.</li>
 <li><strong>اسمها regression</strong> لأنها بتبدأ بمعادلة linear وبعدين تدخلها في الـ sigmoid.</li>
 <li>$g(0) = 0.5$، z كبير موجب ← 1، z كبير سالب ← 0. P(y = 0) = 1 − hθ.</li>
 <li><strong>خط</strong>: θ = [−5، 1، 1] ← x1 + x2 ≥ 5 ← y = 1.</li>
 <li><strong>دايرة</strong>: θ = [−0.6، 0، 0، 1، 1] مع x1² و x2² ← x1² + x2² ≥ 0.6.</li>
 <li><strong>Odds</strong> = p/(1 − p)، و log(odds) = θᵀx (أي رقم حقيقي).</li>
 <li>البنك: credit 8000 ← z = −0.06134 ← p = 0.4846 ← default = 0. الـ overweight (Sheet 2 Q3): z = 1.5 ← 0.818 ← 1.</li></ul>
 <p>التفاصيل: ${LNK("06-logistic-regression","Lecture 6")}</p>`,
 example:"احتمال إنك تنجح حسب ساعات المذاكرة: 0 ساعات قريب من 0، 20 ساعة قريب من 1، وفي النص منحنى S.",
 mistake:"فاكر إن الـ boundary عند z = 0.5. لأ: h = 0.5 عند z = 0.",
 linkback:"نفس θᵀx بتاعة Lecture 5، بس جوه sigmoid.",
 q:{text:"θ = [6، −2، 0] و x = (x1، x2). نتوقع y = 1 لما:",opts:["x1 ≤ 3","x1 ≥ 3","x1 ≥ 6","x2 ≤ 3"],correct:0,why:"6 − 2x1 ≥ 0 ← x1 ≤ 3. θ1 سالبة فالعلامة بتتقلب، والـ x2 مالوش تأثير (θ2 = 0)."}},

{id:"p8",title:"Lecture 6: الـ cost والـ MLE والـ multiclass",
 idea:"نعظّم الـ likelihood = نقلل log loss: J = −(1/m) Σ [y log h + (1 − y) log(1 − h)]. الـ GD نفس شكل linear. Multiclass: one-vs-all، K classifiers، وناخد الأعلى.",
 body:`<ul><li>معادلة واحدة للحالتين: $p(y|x;\\theta) = h^{y}(1-h)^{1-y}$.</li>
 <li><strong>Likelihood</strong> = حاصل ضرب p لكل الأمثلة. ناخد log عشان التفاضل أسهل، والـ log monotone فمكان الـ minimum مبيتغيرش.</li>
 <li>y = 1: cost = −log h (لو h ← 0 يبقى ∞). y = 0: cost = −log(1 − h).</li>
 <li><strong>Update</strong>: $\\theta_j := \\theta_j - \\frac{\\alpha}{m}\\sum(h-y)x_j$، والـ h هنا sigmoid.</li>
 <li><strong>One-vs-all</strong>: 3 classes ← 3 classifiers (أزرق / مش أزرق…) ← argmax: winner takes all.</li></ul>
 <table dir="ltr"><tr><th></th><th>Linear</th><th>Logistic</th></tr><tr><td>Output</td><td>any real number</td><td>0 to 1</td></tr><tr><td>Cost</td><td>(1/2m) Σ(h − y)²</td><td>log loss</td></tr><tr><td>GD update</td><td colspan="2">same form, different h</td></tr></table>`,
 example:"أستاذ بيعاقب بشدة على الثقة الغلط: لو قلت \"متأكد 99%\" وطلعت غلط، الخصم ضخم. ده الـ log loss.",
 mistake:"استخدام MSE مع logistic، أو إن one-vs-all موديل واحد.",
 linkback:"الـ update بتاع Lecture 5 حرفياً، والـ loss بيتقارن بالـ ½(y − ŷ)² في backprop (p10).",
 q:{text:"مثالين y = 1: الأول h = 0.9 والتاني h = 0.1. مين cost أكبر وليه؟",opts:["التاني: −log 0.1 ≈ 2.30 مقابل 0.11","الأول: −log 0.9 أكبر","زي بعض","التاني: 0.9 مقابل 0.1"],correct:0,why:"−ln 0.1 = 2.303، −ln 0.9 = 0.105. الموديل كان واثق في الغلط فالعقاب أكبر."}},

{id:"p9",title:"Lecture 7: الـ neuron والـ perceptron والـ gates",
 idea:"Neuron: f(b + Σ wx). SLP: input و output بس؛ لو y' ≠ y: w = w + η(y − y')x. بيحل OR / AND / NOT، ومبيحلش XOR ← hidden layer.",
 body:`<ul><li><strong>Activations</strong>: tanh (−1 لـ 1)، ReLU = max(0، z)، sigmoid (0 لـ 1). ليه؟ non-linearity + مدى مفيد.</li>
 <li><strong>مثال المحاضرة</strong>: أوزان نهائية (−2، 2، 2) (f = 1 لو net ≥ 0). <strong>Sheet 4 Q1</strong>: (0، −2، 0)، و [1، 1] ← 0 (f = 1 لو net &gt; 0).</li></ul>
 ${T_GATE}
 <p>XNOR = (x1 AND x2) OR ((NOT x1) AND (NOT x2)): الـ hidden layer بتحسب الجزئين والـ output بيعمل OR.</p>
 <p>التفاصيل: ${LNK("07-ann","Lecture 7")}</p>`,
 example:"نور السلم بمفتاحين: بينوّر لو المفتاحين مختلفين (XOR). مفيش خط واحد يفصل الحالات.",
 mistake:"نسيان x0 = 1 في الـ net والـ update، أو تعديل الأوزان وهي صح.",
 linkback:"Neuron بـ sigmoid = logistic regression (p7) بالظبط.",
 q:{text:"neuron: g(−30 + 20x1 + 20x2 + 20x3) على inputs 0/1. بيدّي 1 لما:",opts:["2 أو أكتر من الـ 3 يساووا 1","كلهم 1 بس","أي واحد 1","ولا واحد 1"],correct:0,why:"محتاج 20k > 30 ← k ≥ 2 (10). مع 3 inputs الأوزان دي مبقتش AND."}},

{id:"p10",title:"Lecture 7: Architecture والـ backpropagation",
 idea:"Θ⁽ʲ⁾ حجمها s(j+1) × (s(j) + 1). التعلم: forward ← loss ← backward (chain rule) ← W −= α ∂L/∂W. ∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · x.",
 body:`<ul><li>Fully connected: كل node متوصلة بكل node في الـ layer اللي بعدها.</li>
 <li>"3-layer net" = 2 hidden + output (الـ input مش بيتعد).</li>
 <li>Input units = عدد الـ features. Output units: 1 للـ binary، K للـ K classes.</li></ul>
 ${T_CHAIN}
 <ul><li><strong>Neuron واحد</strong> (x = 2، 3): ŷ ≈ 0.69 ← W1 = 0.51326، W2 = −0.38011.</li>
 <li><strong>شبكة 2-2-2</strong>: out_o1 = 0.75136507، E = 0.298371109، w5 = 0.4 − 0.5(0.082167041) = 0.35891648.</li>
 <li><strong>Sheet 4 Q2</strong>: out ≈ 0.7537، E ≈ 0.2766، w5 ≈ 0.3916، w6 ≈ 0.4416.</li></ul>
 <p>لوزن بين hidden و output، "الـ input بتاعه" = <strong>out</strong> بتاع الـ hidden node (مش net).</p>`,
 example:"فريق كورة خسر: بتسأل كل لاعب ساهم في الغلط بقد إيه، وتعدّل على قد مساهمته. ده الـ gradient.",
 mistake:"نسيان ŷ(1 − ŷ)، أو ضرب في net بدل out.",
 linkback:"Gradient descent بتاع Lecture 5، بس الـ derivative بـ chain rule.",
 q:{text:"شبكة: 4 features، hidden فيها 6 units، و 3 classes. حجم Θ⁽¹⁾ و Θ⁽²⁾:",opts:["6 × 5 و 3 × 7","5 × 6 و 7 × 3","6 × 4 و 3 × 6","4 × 6 و 6 × 3"],correct:0,why:"s(j+1) × (s(j) + 1): 6 × (4 + 1)، و 3 × (6 + 1). الـ +1 للـ bias."}},

{id:"p11",title:"Lecture 8: Clustering",
 idea:"Unsupervised. K-means: assign لأقرب centroid ← centroid = mean ← كرر لحد ما يثبت. Hierarchical: dendrogram؛ single = min، complete = max، average = متوسط.",
 body:`<table dir="ltr"><tr><th></th><th>K-means</th><th>Hierarchical</th></tr>
 <tr><td>Type</td><td>Disjoint</td><td>Agglomerative (bottom-up) / divisive (top-down)</td></tr>
 <tr><td>Needs K?</td><td>Yes</td><td>No</td></tr>
 <tr><td>Large data</td><td>Scalable</td><td>Computationally intensive</td></tr>
 <tr><td>Sensitive to</td><td>Outliers, initialisation (local optimum)</td><td>Distance metric, linkage</td></tr></table>
 ${T_DIST}
 <ul><li><strong>K-means المحاضرة</strong> (K = 2): {1، 4، 5، 6} و {2، 3}؛ الـ centroids (183.5، 72.25) و (169، 58).</li>
 <li><strong>Hierarchical المحاضرة</strong> (single): A-C عند 1.00، D-E عند 1.41، AC-B عند 2.00، والكل عند 5.10 ← <bdi dir="ltr">(((A, C), B), (D, E))</bdi>.</li>
 <li>في الـ dendrogram: كل ما الدمج أوطى، المجموعتين أشبه.</li>
 <li><strong>اختيار K</strong>: Elbow = WCSS (مجموع مربعات البعد عن الـ centroid)، خد الـ K اللي بعدها التحسن بسيط. Silhouette = <bdi dir="ltr">(b − a)/max(a, b)</bdi> من −1 لـ 1، الأكبر أحسن: a جوه الـ cluster، b لأقرب cluster تاني.</li>
 <li>مسائل كاملة: ${LNK("r07-solved-sheets","حل Sheet 3")}.</li></ul>
 <p>تطبيقات: document classification، customer segmentation، cyber profiling، image segmentation. التفاصيل: ${LNK("08-clustering","Lecture 8")}</p>`,
 example:"محل هدوم بيقسم المقاسات S و M و L من أطوال وأوزان الزباين: k-means بـ K = 3.",
 mistake:"\"K-means بيوصل دايماً\" ≠ \"بيوصل للأحسن\". ممكن يقف عند local optimum.",
 linkback:"نفس مسافات KNN (p2)، بس هنا مفيش labels ومفيش vote.",
 q:{text:"cluster فيه (0، 0) و (2، 0) و (4، 6). الـ centroid:",opts:["(2, 2)","(2, 0)","(3, 3)","(4, 6)"],correct:0,why:"(0 + 2 + 4)/3 = 2، (0 + 0 + 6)/3 = 2. الـ centroid مش لازم يكون نقطة من الداتا."}},

{id:"p12",title:"Lecture 9: Deep Learning وأنواع الشبكات",
 idea:"DL = ML بشبكات فيها layers كتير، بتتعلم الـ features لوحدها. CNN للصور، RNN للـ sequences، GAN للتوليد، Autoencoder للضغط، Transformer للـ self-attention.",
 body:`<ul><li><strong>المميزات</strong>: high accuracy، automated feature engineering، scalability، flexibility.</li>
 <li><strong>الصورة</strong> = matrix أرقام [0، 255]؛ RGB = H × W × 3.</li>
 <li><strong>ليه CNN للصور؟</strong> (1) الـ patterns أصغر من الصورة، (2) نفس الـ pattern بيظهر في أماكن مختلفة، (3) الـ subsampling مبيغيرش الـ object ← pooling.</li>
 <li>الـ CNN = <strong>feature extraction</strong> (conv + ReLU + pooling) ثم <strong>classification</strong> (flatten ← FC ← softmax).</li>
 <li>LSTM و GRU بيحلوا الـ vanishing gradients في الـ RNN.</li></ul>
 <h3>اتدرّب: أنهي شبكة؟</h3><div class="drill" data-drill="nn"></div>
 <p>التفاصيل: ${LNK("09-deep-learning","Lecture 9")}</p>`,
 example:"فلتر الموبايل اللي بيعرف الوش: CNN. الكيبورد اللي بيتوقع الكلمة الجاية: RNN أو Transformer.",
 mistake:"Autoencoder مش supervised: مفيش labels، بيحاول يرجّع نفس الـ input.",
 linkback:"الـ FC في آخر الـ CNN هو الـ ANN بتاع Lecture 7.",
 q:{text:"الخاصية اللي بتخلي نفس الـ filter يتحرك على الصورة كلها:",opts:["نفس الـ pattern بيظهر في أماكن مختلفة","الصورة 3 channels","الـ subsampling مبيغيرش الـ object","الـ softmax مجموعه 1"],correct:0,why:"Property 2. التالتة هي سبب الـ pooling."}},

{id:"p13",title:"Lecture 9: مقاسات الـ CNN والـ parameters",
 idea:"Output = (N + 2P − F)/S + 1. Depth = عدد الـ filters. Params = (F × F × input depth + 1) × filters. الـ pooling مالوش params ومبيغيرش الـ depth.",
 body:`<table dir="ltr"><tr><th>Case</th><th>Calculation</th><th>Result</th></tr>
 <tr><td>7, F 3, S 1</td><td>(7 − 3)/1 + 1</td><td>5</td></tr>
 <tr><td>7, F 3, S 2</td><td>(7 − 3)/2 + 1</td><td>3</td></tr>
 <tr><td>7, F 3, S 1, P 1</td><td>(7 + 2 − 3)/1 + 1</td><td>7</td></tr>
 <tr><td>32 × 32 × 3, ten 5 × 5, P 2</td><td>(5·5·3 + 1)·10</td><td>32 × 32 × 10, 760 params</td></tr>
 <tr><td>Sheet 4 Q3: 128 × 128 × 3, 32 of 5 × 5, P 2</td><td>76 · 32</td><td>128 × 128 × 32, 2432 params; pool → 64 × 64 × 32</td></tr></table>
 <ul><li><strong>الـ convolution</strong>: ضرب element-wise ثم جمع، من غير قلب الـ filter.</li>
 <li><strong>Max</strong> = أكبر قيمة، <strong>mean</strong> = المتوسط، <strong>sub-sampling</strong> = input وواحد لأ.</li>
 <li>مثال المحاضرة: 1 × 28 × 28 ← 26 ← 13 ← 11 ← 5 ← flatten 64 × 5 × 5 = 1600.</li></ul>
 <h3>اتدرّب: مقاس الـ output</h3><div class="drill" data-drill="size"></div>`,
 example:"كارت مقاس 3 بيتزحلق على مسطرة 7 خانات: بيقف في 5 أماكن. ده (7 − 3) + 1.",
 mistake:"نسيان الـ +1 bias لكل filter، أو نسيان depth الـ input في عدد الأوزان.",
 linkback:"الـ bias هنا هو نفس +1 في Θ (p10).",
 q:{text:"عايز الـ output نفس مقاس الـ input بـ filter 7 × 7 و stride 1. الـ padding:",opts:["3","1","2","7"],correct:0,why:"P = (F − 1)/2 = 3 ← N + 6 − 7 + 1 = N. نفس الفكرة: 5 ← 2، و 3 ← 1."}},

{id:"p14",title:"تدريب أول: Logistic (z، احتمال، boundary، update)",
 idea:"أي مسألة logistic: احسب z ← لو عايزين الـ class بس شوف العلامة ← لو عايزين احتمال احسب الـ sigmoid ← الـ update (h − y)x.",
 body:`<p>مسألة تدريب من عندنا (مش من المنهج): احتمال النجاح بـ θ0 = −4، θ1 = 0.5 (ساعات)، θ2 = 1 (assignments).</p>
 <ol><li><strong>طالب (3، 2)</strong>: $z = -4 + 1.5 + 2 = -0.5$ ← $p = 1/(1+e^{0.5}) = 0.3775$ ← 0.</li>
 <li><strong>طالب (6، 2)</strong>: $z = -4 + 3 + 2 = 1$ ← $p = 1/(1+e^{-1}) = 0.7311$ ← 1.</li>
 <li><strong>الـ boundary</strong>: $0.5x_1 + x_2 = 4$ ← بيقطع المحاور عند (8، 0) و (0، 4).</li>
 <li><strong>الـ cost للطالب التاني</strong>: لو y = 1: $-\\ln 0.7311 = 0.3133$. لو y = 0: $-\\ln 0.2689 = 1.3133$.</li>
 <li><strong>خطوة GD</strong> على المثال ده بس (y = 1، α = 0.1): $h - y = -0.2689$, $\\;-\\alpha(h-y) = 0.0269$
 $$\\begin{aligned}\\theta_0 &= -4 + 0.0269(1) = -3.9731\\\\ \\theta_1 &= 0.5 + 0.0269(6) = 0.6614\\\\ \\theta_2 &= 1 + 0.0269(2) = 1.0538\\end{aligned}$$</li>
 <li><strong>One-vs-all</strong>: 3 classifiers طلّعوا A 0.30، B 0.72، C 0.55 ← <strong>B</strong> (مش لازم مجموعهم 1).</li></ol>`,
 example:"زي ما بتحسب نقط الثانوية وتشوف هتعدي الحد ولا لأ: z هي النقط، والحد صفر.",
 mistake:"علامة الأس: p = 1/(1 + e^(−z)). مع z = −0.5 الأس بيبقى +0.5.",
 linkback:"نفس طريقة Sheet 2 Q3 (p7).",
 q:{text:"في نفس الموديل، طالب ذاكر 2 ساعة. كام assignment محتاج عشان يبقى p ≥ 0.5؟",opts:["3","2","4","1"],correct:0,why:"−4 + 1 + x2 ≥ 0 ← x2 ≥ 3."}},

{id:"p15",title:"تدريب تاني: تدريب perceptron خطوة بخطوة",
 idea:"جدول: w ← net ← y' ← لو غلط w += η(y − y')x. وقّف لما epoch كامل يعدي من غير تعديل.",
 body:`<p>مسألة تدريب من عندنا: (2، 1) ← 1، (1، −1) ← 0، (−1، 2) ← 1، (−2، −1) ← 0. w = (0، 0، 0)، η = 1، f = 1 لو net &gt; 0 وإلا 0.</p>
 ${T_PER}
 <ul><li>أول تعديل: y − y' = 1 − 0 = 1 ← (0، 0، 0) + (1، 2، 1).</li>
 <li>تاني تعديل: y − y' = 0 − 1 = −1 ← (1، 2، 1) − (1، 1، −1) = (0، 1، 2).</li></ul>
 <p><strong>الأوزان النهائية (0، 1، 2)</strong>. توقع (3، −2): net = 0 + 3 − 4 = −1 ← <strong>0</strong>.</p>`,
 example:"زي ما تظبط وصفة أكل: بتغيّر بس لما الطعم يطلع غلط، ولما كله يعجب الناس تثبّتها.",
 mistake:"تقف بعد epoch واحد فيه تعديل. لازم epoch كامل نضيف (epoch 2 هنا).",
 linkback:"قاعدة p9، ونفس فورمة Sheet 4 Q1.",
 q:{text:"لو الـ f كانت 1 لما net ≥ 0، أول sample (2، 1) بـ w = (0، 0، 0) كان هيحصل فيه إيه؟",opts:["مفيش تعديل: net = 0 ← 1 = الـ target","نفس التعديل","w = (−1, −2, −1)","error"],correct:0,why:"net = 0 بقى يدّي 1 وده الصح. عشان كده لازم تقرا شرط الـ f في السؤال."}},

{id:"p16",title:"تدريب تالت: Backprop على neuron واحد",
 idea:"z ← ŷ ← L ← δ = (ŷ − y)·ŷ(1 − ŷ) ← ∂L/∂W = δ·x ← W −= α·δ·x. والـ bias بـ x = 1.",
 body:`<p>مسألة تدريب من عندنا: x = (1، 2)، W = (0.4، 0.3)، b = 0.2، y = 0، α = 0.5، sigmoid.</p>
 $$z = 0.4(1) + 0.3(2) + 0.2 = 1.2$$ $$\\hat y = \\frac{1}{1+e^{-1.2}} = 0.7685$$
 $$L = \\tfrac12(0 - 0.7685)^2 = 0.2953$$
 $$\\begin{aligned}\\delta &= 0.7685 \\times 0.7685(1 - 0.7685)\\\\ &= 0.7685 \\times 0.1779 = 0.1367\\end{aligned}$$
 $$\\begin{aligned}W_1 &= 0.4 - 0.5(0.1367)(1) = 0.3316\\\\ W_2 &= 0.3 - 0.5(0.1367)(2) = 0.1633\\\\ b &= 0.2 - 0.5(0.1367)(1) = 0.1316\\end{aligned}$$
 <p><strong>التأكد</strong>: بالأوزان الجديدة ŷ = 0.6878، أقرب لـ 0. الاتجاه صح.</p>
 <p><small>إضافة (مش في السلايدات): لوزن قبل الـ hidden node، بنجمع الـ error اللي راجع من كل output: ∂E/∂w1 = (Σ δ_o · w_o) · out_h(1 − out_h) · i1. في شبكة المحاضرة ده بيدّي w1 ≈ 0.14978.</small></p>`,
 example:"ترموستات أعلى من المطلوب: كل المفاتيح تقل، واللي تأثيره أكبر (x أكبر) يقل أكتر.",
 mistake:"العلامة: ŷ أكبر من y ← الأوزان (مع x موجب) تقل. لو زادت، راجع الإشارة.",
 linkback:"نفس خطوات مثال Lecture 7 و Sheet 4 Q2 (p10).",
 q:{text:"لو y كانت 1 بدل 0 في نفس المسألة، W1 و W2:",opts:["هيزيدوا، لأن ŷ − y سالبة","هيقلوا","مش هيتغيروا","W1 يزيد و W2 يقل"],correct:0,why:"0.7685 − 1 = −0.2315 ← gradient سالب ← W − α(سالب) بيزيد."}},

{id:"p17",title:"تدريب رابع: K-means والـ linkage",
 idea:"K-means: جدول مسافات ← clusters ← means ← كرر. Hierarchical: ادمج الأصغر ← حدّث المصفوفة بـ min أو max ← كرر. الـ linkage ممكن يغيّر الشجرة.",
 body:`<p><strong>أ) K-means</strong> (من عندنا): A(1، 1)، B(2، 1)، C(4، 3)، D(5، 4)، K = 2، البداية c1 = A و c2 = B.</p>
 ${T_KM1}<p>c1 = (1، 1)، c2 = <bdi dir="ltr">((2 + 4 + 5)/3, (1 + 3 + 4)/3) = (3.67, 2.67)</bdi>.</p>
 ${T_KM2}<p>B اتنقلت. c1 = (1.5، 1)، c2 = (4.5، 3.5). الـ iteration التالت: نفس الـ clusters ← <strong>{A، B} و {C، D}</strong>.</p>
 <p><strong>ب) Hierarchical</strong> (من عندنا): P = 0، Q = 2، R = 5، S = 9 على خط.</p>${T_HD}
 <ul><li><strong>Single</strong> (min): PQ عند 2 ← PQ-R = min(5، 3) = 3 ← ندمج R عند 3 ← S عند 4 ← <strong><bdi dir="ltr">(((P, Q), R), S)</bdi></strong>.</li>
 <li><strong>Complete</strong> (max): PQ عند 2 ← PQ-R = max(5، 3) = 5، و R-S = 4 ← ندمج RS عند 4 ← الكل عند 9 ← <strong><bdi dir="ltr">((P, Q), (R, S))</bdi></strong>.</li></ul>`,
 example:"تقسيم شلل في الرحلة: لو كفاية تعرف واحد في الشلة (single) بتطلع سلسلة طويلة، لو لازم تعرف الكل (complete) بتطلع شلل صغيرة متماسكة.",
 mistake:"في complete: بنحدّث بالـ max، بس لسه بندمج أصغر رقم في المصفوفة. مش بندمج الأكبر.",
 linkback:"نفس خطوات مثالين Lecture 8 (p11).",
 q:{text:"في (أ)، ليه B اتنقلت من cluster 2 لـ cluster 1؟",opts:["c2 اتحرك بعيد لما بقى متوسط B و C و D","لأن c1 اتحرك","لأن K اتغيرت","عشان B هي أول centroid"],correct:0,why:"c2 راح (3.67، 2.67)، فبقى أبعد من B (2.36) من c1 (1)."}},

{id:"p18",title:"تدريب خامس: CNN كامل بالمقاسات و convolution بالإيد",
 idea:"لكل layer: مقاس، depth، params. وبعدين flatten = H × W × D. في الـ convolution: ضرب وجمع في كل مكان، ثم ReLU، ثم pool.",
 body:`<p><strong>أ) المقاسات</strong> (من عندنا):</p>${T_CNN}
 <p>الحسابات: (64 − 5) + 1 = 60؛ 60/2 = 30؛ (30 + 2 − 3) + 1 = 30؛ 30/2 = 15؛ 15 × 15 × 32 = 7200. لو بعده FC لـ 10 classes: (7200 + 1) × 10 = 72010 parameters.</p>
 <p><strong>ب) Convolution</strong> (stride 1، من غير padding) ثم ReLU ثم max pool 2 × 2 بـ stride 1:</p>${PIPE}
 <p>أول خانة: 1·1 + 2·0 + 0·0 + 1·(−1) = 0. الخانة (2، 3): 3·1 + 0·(−1) = 3. مقاس الـ map: (4 − 2) + 1 = 3، والـ pool: (3 − 2) + 1 = 2.</p>`,
 example:"زي ما تحسب كام بلاطة في أوضة: المقاس الأول، وبعدين العدد. لو غلطت في أول layer كل اللي بعده هيغلط.",
 mistake:"في Conv2 تستخدم depth 3 بدل 16. الـ filter عمقه = عمق الـ input بتاعه هو.",
 linkback:"معادلات p13 و Sheet 4 Q3 و Q4.",
 q:{text:"في (أ)، لو Conv1 بقى stride 2 بدل 1 (وكل حاجة زي ما هي)، ناتج Conv1:",opts:["30 × 30 × 16","29 × 29 × 16","60 × 60 × 16","32 × 32 × 16"],correct:0,why:"(64 − 5)/2 + 1 = 30.5، بناخد الجزء الصحيح ← 30 (آخر خطوة مش بتكمل). الـ depth زي ما هو 16."}},

{id:"p19",title:"الفخاخ: الحاجات اللي شبه بعض",
 idea:"أغلب الغلطات في الـ final بتيجي من خلط حاجتين شبه بعض، ومن نسيان الـ +1 والإشارات.",
 body:`<table dir="ltr"><tr><th>Looks alike</th><th>The difference</th></tr>
 <tr><td>K in KNN / K in k-means</td><td>number of neighbours / number of clusters</td></tr>
 <tr><td>Linear / logistic regression</td><td>number / class; squared error / log loss</td></tr>
 <tr><td>Precision / recall</td><td>÷ (TP + FP) / ÷ (TP + FN)</td></tr>
 <tr><td>Bagging / boosting</td><td>parallel, with replacement / sequential</td></tr>
 <tr><td>f: net ≥ 0 / net &gt; 0</td><td>read the question: net = 0 changes the answer</td></tr>
 <tr><td>net / out</td><td>before / after the sigmoid; the next layer gets <strong>out</strong></td></tr>
 <tr><td>Single / complete linkage</td><td>min / max when updating; always merge the smallest</td></tr>
 <tr><td>Agglomerative / divisive</td><td>merge up / split down</td></tr>
 <tr><td>Filter count / input depth</td><td>output depth / weights per filter</td></tr>
 <tr><td>Stride / padding</td><td>shrinks the output / keeps its size</td></tr>
 <tr><td>CNN / RNN</td><td>grids (images) / sequences (text, time)</td></tr></table>
 <h3>الـ +1 اللي بيتنسي</h3>
 ${T_PLUS}`,
 example:"قبل ما تسلّم أي مسألة: اتأكد من المقام، الإشارة، الـ +1، وشرط الـ activation.",
 mistake:"المذاكرة بالقراءة بس. حل الخمس تدريبات اللي فاتوا بإيدك على ورقة من غير ما تبص على الحل.",
 linkback:"ملخص لكل اللي فات. لو سطر مش واضح ارجع للجزء بتاعه.",
 q:{text:"10 filters مقاس 3 × 3 على input عمقه 8. الـ output depth وعدد الـ params:",opts:["10 و 730","8 و 730","10 و 720","10 و 100"],correct:0,why:"Depth = عدد الـ filters = 10. (3·3·8 + 1) × 10 = 730. الـ 720 نسي الـ bias، والـ 100 نسي الـ depth."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Course map: which algorithm for which question",
 idea:"First question in any problem: is there a label? If yes: is the output a category (classification) or a number (regression)? If no: clustering. Then choose the algorithm.",
 body:`<table dir="ltr"><tr><th>Lec</th><th>Algorithm</th><th>Type</th><th>Key idea</th></tr>
 <tr><td>2</td><td>KNN</td><td>Supervised, lazy</td><td>Vote of the K nearest</td></tr>
 <tr><td>3</td><td>Decision tree / random forest</td><td>Supervised</td><td>Max information gain / bagging</td></tr>
 <tr><td>4</td><td>Naive Bayes</td><td>Classification, probabilistic</td><td>argmax P(C) Π P(x|C)</td></tr>
 <tr><td>5</td><td>Linear regression</td><td>Regression</td><td>Minimise J by gradient descent</td></tr>
 <tr><td>6</td><td>Logistic regression</td><td>Classification</td><td>Sigmoid of θᵀx</td></tr>
 <tr><td>7</td><td>ANN</td><td>Supervised</td><td>Layers of neurons + backprop</td></tr>
 <tr><td>8</td><td>K-means / hierarchical</td><td>Unsupervised</td><td>Group by distance</td></tr>
 <tr><td>9</td><td>CNN</td><td>Deep learning</td><td>Filters + pooling + FC</td></tr></table>
 <p>Three ideas keep coming back across the 9 lectures: <strong>distance</strong> (KNN, k-means, hierarchical), <strong>gradient descent</strong> (linear, logistic, ANN, CNN) and the <strong>sigmoid</strong> (logistic, neuron).</p>
 <h3>Practice: which type?</h3><div class="drill" data-drill="type"></div>`,
 example:"A hospital: \"will the patient come back within a month\" = classification. \"How many days will they stay\" = regression. \"Split patients into similar groups\" = clustering. \"Is there a fracture in this X-ray?\" = CNN.",
 mistake:"Putting logistic regression under regression, or k-means under supervised. Both are ready-made MCQs.",
 linkback:"This list is the skeleton of the whole review: each row has a part below.",
 q:{text:"You have a million customers with no labels and want 5 segments. Best choice:",opts:["K-means with K = 5","Hierarchical","Logistic regression","KNN with K = 5"],correct:0,why:"No labels, a known number of groups, and large data (k-means is scalable). The K in KNN is something else: the number of neighbours, and it needs labels."}},

{id:"p2",title:"Lectures 1-2: basics and KNN",
 idea:"ML: Data + Answers → Rules. KNN: non-parametric, lazy: distance → nearest K → majority vote. Odd K, and normalise first. Overfitting = memorising noise.",
 body:`<ul><li><strong>Circles</strong>: DL inside ML inside AI. Data science overlaps them.</li>
 <li><span class="en">Dimensionality</span> = number of features only. <strong>Algorithm</strong> = the method; <strong>model</strong> = what training produces.</li>
 <li><strong>Pipeline</strong>: collection → preprocessing → feature engineering (PCA / LDA) → model selection → training → evaluation → deployment.</li>
 <li><strong>Features</strong>: continuous / discrete, nominal (no order) / ordinal (ordered).</li>
 <li><strong>Distances</strong>: Euclidean $\\sqrt{\\sum(x-y)^2}$, Manhattan $\\sum|x-y|$, Minkowski (q = 1 Manhattan, q = 2 Euclidean), Hamming for categorical.</li>
 <li><strong>K</strong>: small → jagged boundary (overfitting), large → smoother. Chosen experimentally.</li>
 <li><strong>Min-max</strong>: $(X-\\min)/(\\max-\\min)$.</li></ul>
 <p>Revision problem: S = (78, 7) → nearest three 2.236 B, 3.000 B, 7.071 A → <strong>B</strong>.</p>
 <p>Details: ${LNK("01-introduction","Lecture 1")} · ${LNK("02-knn-evaluation","Lecture 2")} · ${LNK("r01-midterm-review","midterm review")}</p>`,
 example:"Pricing a flat from the 3 most similar flats in size and location: that is KNN.",
 mistake:"Leaving salary (thousands) and age (tens) unscaled: salary decides alone.",
 linkback:"The distances here are the same ones used in clustering (p11).",
 q:{text:"Distance between (1, 5) and (4, 1): Euclidean then Manhattan:",opts:["5 then 7","7 then 5","25 then 7","5 then 4"],correct:0,why:"√(9 + 16) = 5, and 3 + 4 = 7. 25 is the squared Euclidean distance."}},

{id:"p3",title:"Lecture 2: evaluating a model",
 idea:"Precision divides by what the model called positive. Recall divides by the real positives. Accuracy misleads with imbalance.",
 body:`${T_MET}
 <ul><li><strong>FP</strong>: said positive, was negative. <strong>FN</strong>: said negative, was positive.</li>
 <li>Disease: FN is worse → care about recall. Spam: FP is worse → care about precision.</li>
 <li>Macro-F1 = mean of the per-class F1 (multi-class).</li></ul>`,
 example:"Catching cheaters: precision = of those caught, how many really cheated. Recall = of all cheaters, how many were caught.",
 mistake:"Swapping the denominators. Also read the table's headings first: not every confusion matrix has actual classes as rows.",
 linkback:"Applies to any classifier: KNN, tree, Naive Bayes, logistic, ANN.",
 q:{text:"950 healthy and 50 sick. A model says \"healthy\" to everyone. Accuracy, and recall for the sick:",opts:["95% and 0","95% and 50%","50% and 0","0 and 95%"],correct:0,why:"950/1000 correct, but TP = 0 → recall = 0/50. The classic case of misleading accuracy."}},

{id:"p4",title:"Lecture 3: decision trees and random forest",
 idea:"Entropy = −Σ p log₂ p. Gain = Entropy(S) − Σ (|Sv|/|S|) Entropy(Sv). Largest gain = the root. Random forest = bagging over trees.",
 body:`<ul><li>Non-parametric, divide-and-conquer, greedy top-down recursive.</li>
 <li>Values to know: pure 0, 50/50 = 1, 9/5 = 0.940, 3/2 = 0.971, 2/1 = 0.918, 3/1 = 0.811.</li>
 <li><strong>Play Tennis</strong>: Outlook 0.246 (root) &gt; Humidity 0.151 &gt; Wind 0.048 &gt; Temp 0.029.</li>
 <li><strong>Edibility</strong>: IG(Color) = 0.6667, IG(Flavor) = 0.0817 → Color. Red Yes, Blue No, Green → Flavor.</li>
 <li><strong>Limitations</strong>: overfitting, instability, bias toward many levels, greedy, lack of smoothness.</li>
 <li><strong>Bagging</strong> (parallel, with replacement) vs <strong>boosting</strong> (sequential: AdaBoost, XGBoost).</li></ul>
 <p>Details: ${LNK("03-decision-trees","Lecture 3")}</p>`,
 example:"Twenty questions: you ask the question that splits the possibilities best first. That is information gain.",
 mistake:"A plain average instead of the weighted one, or reusing root gains inside a branch without recomputing them on the branch's rows.",
 linkback:"Overfitting from Lecture 2 is the tree's biggest weakness; the random forest is the fix.",
 q:{text:"S has 8 rows (4 Yes, 4 No). An attribute splits it into 4 Yes / 0 No and 0 Yes / 4 No. The gain:",opts:["1","0","0.5","0.811"],correct:0,why:"Entropy(S) = 1 and both branches are pure (0) → 1 − 0 = 1, the largest possible here."}},

{id:"p5",title:"Lecture 4: Naive Bayes",
 idea:"Pick argmax P(C) × Π P(xᵢ|C). Likelihood = count of the value with the class ÷ class count. Zero → Laplace.",
 body:`<ul><li>$P(C|X) = \\dfrac{P(X|C)\\,P(C)}{P(X)}$, and P(X) is dropped because it is the same for every class.</li>
 <li>"Naive" = we assume the features are independent once the class is known.</li>
 <li><strong>Play Tennis</strong> (Sunny, Cool, High, Strong): Yes 0.0053, No 0.0206 → <strong>No</strong>.</li>
 <li><strong>Cars</strong> (Red, SUV, Domestic): Yes 0.024, No 0.072 → <strong>No</strong>.</li>
 <li><strong>Laplace</strong>: 0/1000 with 3 values → 1/1003 (denominator + number of values).</li></ul>
 <p>Details: ${LNK("04-naive-bayes","Lecture 4")}</p>`,
 example:"A doctor multiplies the probability of each symptom instead of waiting for a patient with the exact same set.",
 mistake:"Dividing by all rows (2/14) instead of the class count (2/9), or forgetting the prior.",
 linkback:"A classifier that outputs probabilities, like logistic regression (p7), but by counting rather than with θ.",
 q:{text:"P(A|Yes) = 0.5, P(B|Yes) = 0.2, P(Yes) = 0.6; P(A|No) = 0.3, P(B|No) = 0.5, P(No) = 0.4. The class for (A, B):",opts:["Tie: 0.06 and 0.06","Yes: 0.1 vs 0.06","No: 0.15 vs 0.1","Yes: 0.6 vs 0.4"],correct:0,why:"0.6 × 0.5 × 0.2 = 0.06 and 0.4 × 0.3 × 0.5 = 0.06. Whoever says No forgot the prior."}},

{id:"p6",title:"Lecture 5: linear regression and gradient descent",
 idea:"hθ = θᵀx. J = (1/2m) Σ(h − y)². θj −= (α/m) Σ(h − y) xⱼ, all together. J rising → decrease α.",
 body:`<ul><li>θ0 multiplies x0 = 1, so its update has no x.</li>
 <li>Positive slope → θ decreases. Negative → θ increases.</li>
 <li><strong>Batch</strong>: one update per epoch. <strong>SGD</strong>: per example, noisy. <strong>Mini-batch</strong>: 32 to 256, most common in DL.</li>
 <li><strong>Revision Q5</strong>: θ = (1, 1), α = 0.01 → J = 10.75, θ0 = 1.045, θ1 = 1.125.</li>
 <li><strong>Sheet 2 Q1</strong>: (10, 5) → (10.4, 7.075) → (10.69225, 8.5075).</li></ul>
 <p>Details: ${LNK("05-linear-regression","Lecture 5")}</p>`,
 example:"Walking down a mountain in fog: you feel the slope and step downhill. α is the length of the step.",
 mistake:"Updating θ0 first and then using the new value to compute θ1. The update is simultaneous: compute both from the old values.",
 linkback:"The same update returns in logistic regression (p8), the perceptron (p9) and backprop (p10).",
 q:{text:"m = 2, errors (h − y) = 2 and −4, x = 1 and 3, α = 0.1. The change in θ1:",opts:["+0.5","−0.5","+0.1","+1"],correct:0,why:"Σ(h − y)x = 2 − 12 = −10 → −(0.1/2)(−10) = +0.5. +0.1 is the change in θ0 (forgot × x)."}},

{id:"p7",title:"Lecture 6: logistic regression and the decision boundary",
 idea:"Classification. hθ(x) = 1/(1 + e^(−θᵀx)) = P(y = 1|x). Predict 1 if θᵀx ≥ 0. The boundary is θᵀx = 0.",
 body:`<ul><li><strong>Why not linear?</strong> The line's output can be above 1 or below 0, so it is not a probability.</li>
 <li><strong>Called regression</strong> because it starts with a linear equation, then feeds it into the sigmoid.</li>
 <li>$g(0) = 0.5$; large positive z → 1, large negative z → 0. P(y = 0) = 1 − hθ.</li>
 <li><strong>Line</strong>: θ = [−5, 1, 1] → x1 + x2 ≥ 5 → y = 1.</li>
 <li><strong>Circle</strong>: θ = [−0.6, 0, 0, 1, 1] with x1² and x2² → x1² + x2² ≥ 0.6.</li>
 <li><strong>Odds</strong> = p/(1 − p), and log(odds) = θᵀx (any real number).</li>
 <li>Bank: credit 8000 → z = −0.06134 → p = 0.4846 → default = 0. Overweight (Sheet 2 Q3): z = 1.5 → 0.818 → 1.</li></ul>
 <p>Details: ${LNK("06-logistic-regression","Lecture 6")}</p>`,
 example:"The chance of passing by hours studied: near 0 at 0 hours, near 1 at 20, and an S-curve in between.",
 mistake:"Thinking the boundary is at z = 0.5. No: h = 0.5 happens at z = 0.",
 linkback:"The same θᵀx as Lecture 5, inside a sigmoid.",
 q:{text:"θ = [6, −2, 0] and x = (x1, x2). We predict y = 1 when:",opts:["x1 ≤ 3","x1 ≥ 3","x1 ≥ 6","x2 ≤ 3"],correct:0,why:"6 − 2x1 ≥ 0 → x1 ≤ 3. θ1 is negative so the inequality flips, and x2 has no effect (θ2 = 0)."}},

{id:"p8",title:"Lecture 6: cost, MLE and multiclass",
 idea:"Maximising the likelihood = minimising log loss: J = −(1/m) Σ [y log h + (1 − y) log(1 − h)]. GD has the same form as linear. Multiclass: one-vs-all, K classifiers, take the highest.",
 body:`<ul><li>One equation for both cases: $p(y|x;\\theta) = h^{y}(1-h)^{1-y}$.</li>
 <li><strong>Likelihood</strong> = product of p over the examples. We take the log because it is easier to differentiate; log is monotone, so the minimum stays in place.</li>
 <li>y = 1: cost = −log h (∞ as h → 0). y = 0: cost = −log(1 − h).</li>
 <li><strong>Update</strong>: $\\theta_j := \\theta_j - \\frac{\\alpha}{m}\\sum(h-y)x_j$, where h is the sigmoid.</li>
 <li><strong>One-vs-all</strong>: 3 classes → 3 classifiers (blue / not blue…) → argmax: winner takes all.</li></ul>
 <table dir="ltr"><tr><th></th><th>Linear</th><th>Logistic</th></tr><tr><td>Output</td><td>any real number</td><td>0 to 1</td></tr><tr><td>Cost</td><td>(1/2m) Σ(h − y)²</td><td>log loss</td></tr><tr><td>GD update</td><td colspan="2">same form, different h</td></tr></table>`,
 example:"A teacher who punishes confident mistakes: say \"99% sure\" and be wrong, and the penalty is huge. That is log loss.",
 mistake:"Using MSE with logistic regression, or thinking one-vs-all is a single model.",
 linkback:"Literally Lecture 5's update; compare the loss with ½(y − ŷ)² in backprop (p10).",
 q:{text:"Two examples with y = 1: h = 0.9 and h = 0.1. Which costs more, and why?",opts:["The second: −log 0.1 ≈ 2.30 vs 0.11","The first: −log 0.9 is larger","The same","The second: 0.9 vs 0.1"],correct:0,why:"−ln 0.1 = 2.303, −ln 0.9 = 0.105. The model was confident and wrong, so it pays more."}},

{id:"p9",title:"Lecture 7: neurons, the perceptron and logic gates",
 idea:"Neuron: f(b + Σ wx). SLP: input and output only; if y' ≠ y: w = w + η(y − y')x. It solves OR / AND / NOT but not XOR → hidden layer.",
 body:`<ul><li><strong>Activations</strong>: tanh (−1 to 1), ReLU = max(0, z), sigmoid (0 to 1). Why? Non-linearity + a useful range.</li>
 <li><strong>Lecture example</strong>: final weights (−2, 2, 2) (f = 1 if net ≥ 0). <strong>Sheet 4 Q1</strong>: (0, −2, 0), and [1, 1] → 0 (f = 1 if net &gt; 0).</li></ul>
 ${T_GATE}
 <p>XNOR = (x1 AND x2) OR ((NOT x1) AND (NOT x2)): the hidden layer computes the two pieces and the output ORs them.</p>
 <p>Details: ${LNK("07-ann","Lecture 7")}</p>`,
 example:"A staircase light with two switches: on when the switches differ (XOR). No single line separates the cases.",
 mistake:"Forgetting x0 = 1 in the net and the update, or updating weights when the prediction is right.",
 linkback:"A sigmoid neuron is exactly logistic regression (p7).",
 q:{text:"A neuron g(−30 + 20x1 + 20x2 + 20x3) on 0/1 inputs outputs 1 when:",opts:["2 or more of the 3 are 1","Only when all are 1","Any one is 1","None is 1"],correct:0,why:"It needs 20k > 30 → k ≥ 2 (gives 10). With 3 inputs these weights are no longer AND."}},

{id:"p10",title:"Lecture 7: architecture and backpropagation",
 idea:"Θ⁽ʲ⁾ is s(j+1) × (s(j) + 1). Learning: forward → loss → backward (chain rule) → W −= α ∂L/∂W. ∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · x.",
 body:`<ul><li>Fully connected: every node connects to every node in the next layer.</li>
 <li>"3-layer net" = 2 hidden + output (the input is not counted).</li>
 <li>Input units = number of features. Output units: 1 for binary, K for K classes.</li></ul>
 ${T_CHAIN}
 <ul><li><strong>One neuron</strong> (x = 2, 3): ŷ ≈ 0.69 → W1 = 0.51326, W2 = −0.38011.</li>
 <li><strong>2-2-2 network</strong>: out_o1 = 0.75136507, E = 0.298371109, w5 = 0.4 − 0.5(0.082167041) = 0.35891648.</li>
 <li><strong>Sheet 4 Q2</strong>: out ≈ 0.7537, E ≈ 0.2766, w5 ≈ 0.3916, w6 ≈ 0.4416.</li></ul>
 <p>For a weight from hidden to output, "its input" = the hidden node's <strong>out</strong> (not its net).</p>`,
 example:"A football team loses: you ask how much each player contributed to the mistake and correct each by that much. That is the gradient.",
 mistake:"Forgetting ŷ(1 − ŷ), or multiplying by net instead of out.",
 linkback:"Lecture 5's gradient descent, with the derivative from the chain rule.",
 q:{text:"A network: 4 features, a hidden layer of 6 units, 3 classes. Sizes of Θ⁽¹⁾ and Θ⁽²⁾:",opts:["6 × 5 and 3 × 7","5 × 6 and 7 × 3","6 × 4 and 3 × 6","4 × 6 and 6 × 3"],correct:0,why:"s(j+1) × (s(j) + 1): 6 × (4 + 1) and 3 × (6 + 1). The +1 is the bias."}},

{id:"p11",title:"Lecture 8: clustering",
 idea:"Unsupervised. K-means: assign to nearest centroid → centroid = mean → repeat until stable. Hierarchical: dendrogram; single = min, complete = max, average = mean.",
 body:`<table dir="ltr"><tr><th></th><th>K-means</th><th>Hierarchical</th></tr>
 <tr><td>Type</td><td>Disjoint</td><td>Agglomerative (bottom-up) / divisive (top-down)</td></tr>
 <tr><td>Needs K?</td><td>Yes</td><td>No</td></tr>
 <tr><td>Large data</td><td>Scalable</td><td>Computationally intensive</td></tr>
 <tr><td>Sensitive to</td><td>Outliers, initialisation (local optimum)</td><td>Distance metric, linkage</td></tr></table>
 ${T_DIST}
 <ul><li><strong>Lecture's k-means</strong> (K = 2): {1, 4, 5, 6} and {2, 3}; centroids (183.5, 72.25) and (169, 58).</li>
 <li><strong>Lecture's hierarchical</strong> (single): A-C at 1.00, D-E at 1.41, AC-B at 2.00, all at 5.10 → (((A, C), B), (D, E)).</li>
 <li>In a dendrogram, the lower the merge, the more similar the groups.</li>
 <li><strong>Choosing K</strong>: elbow = WCSS (sum of squared distances to the centroid), take the K after which it improves little. Silhouette = (b − a)/max(a, b), from −1 to 1, larger is better: a is inside the cluster, b is to the nearest other cluster.</li>
 <li>Full problems: ${LNK("r07-solved-sheets","Sheet 3 solved")}.</li></ul>
 <p>Applications: document classification, customer segmentation, cyber profiling, image segmentation. Details: ${LNK("08-clustering","Lecture 8")}</p>`,
 example:"A clothes shop splitting customers' heights and weights into S, M, L: k-means with K = 3.",
 mistake:"\"K-means always converges\" ≠ \"to the best answer\". It can stop at a local optimum.",
 linkback:"The same distances as KNN (p2), but no labels and no vote.",
 q:{text:"A cluster holds (0, 0), (2, 0) and (4, 6). Its centroid:",opts:["(2, 2)","(2, 0)","(3, 3)","(4, 6)"],correct:0,why:"(0 + 2 + 4)/3 = 2, (0 + 0 + 6)/3 = 2. A centroid need not be a data point."}},

{id:"p12",title:"Lecture 9: deep learning and network types",
 idea:"DL = ML with many-layered networks that learn the features themselves. CNN for images, RNN for sequences, GAN for generation, autoencoder for compression, transformer for self-attention.",
 body:`<ul><li><strong>Advantages</strong>: high accuracy, automated feature engineering, scalability, flexibility.</li>
 <li><strong>An image</strong> = a matrix of numbers in [0, 255]; RGB = H × W × 3.</li>
 <li><strong>Why CNNs for images?</strong> (1) patterns are smaller than the image, (2) the same pattern appears in different places, (3) subsampling doesn't change the object → pooling.</li>
 <li>A CNN = <strong>feature extraction</strong> (conv + ReLU + pooling), then <strong>classification</strong> (flatten → FC → softmax).</li>
 <li>LSTMs and GRUs fix vanishing gradients in RNNs.</li></ul>
 <h3>Practice: which network?</h3><div class="drill" data-drill="nn"></div>
 <p>Details: ${LNK("09-deep-learning","Lecture 9")}</p>`,
 example:"Face unlock on your phone: CNN. The keyboard predicting your next word: RNN or transformer.",
 mistake:"Autoencoders are not supervised: no labels; they try to reproduce their own input.",
 linkback:"The FC part at the end of a CNN is Lecture 7's ANN.",
 q:{text:"The property that lets one filter slide over the whole image:",opts:["The same pattern can appear in different places","The image has 3 channels","Subsampling doesn't change the object","Softmax sums to 1"],correct:0,why:"Property 2. The third one is the reason for pooling."}},

{id:"p13",title:"Lecture 9: CNN sizes and parameters",
 idea:"Output = (N + 2P − F)/S + 1. Depth = number of filters. Params = (F × F × input depth + 1) × filters. Pooling has no parameters and keeps the depth.",
 body:`<table dir="ltr"><tr><th>Case</th><th>Calculation</th><th>Result</th></tr>
 <tr><td>7, F 3, S 1</td><td>(7 − 3)/1 + 1</td><td>5</td></tr>
 <tr><td>7, F 3, S 2</td><td>(7 − 3)/2 + 1</td><td>3</td></tr>
 <tr><td>7, F 3, S 1, P 1</td><td>(7 + 2 − 3)/1 + 1</td><td>7</td></tr>
 <tr><td>32 × 32 × 3, ten 5 × 5, P 2</td><td>(5·5·3 + 1)·10</td><td>32 × 32 × 10, 760 params</td></tr>
 <tr><td>Sheet 4 Q3: 128 × 128 × 3, 32 of 5 × 5, P 2</td><td>76 · 32</td><td>128 × 128 × 32, 2432 params; pool → 64 × 64 × 32</td></tr></table>
 <ul><li><strong>Convolution</strong>: element-wise multiply, then sum, without flipping the filter.</li>
 <li><strong>Max</strong> = largest value, <strong>mean</strong> = average, <strong>sub-sampling</strong> = keep every other input.</li>
 <li>Lecture example: 1 × 28 × 28 → 26 → 13 → 11 → 5 → flatten 64 × 5 × 5 = 1600.</li></ul>
 <h3>Practice: output size</h3><div class="drill" data-drill="size"></div>`,
 example:"A card 3 wide sliding along a 7-slot ruler stops in 5 places. That is (7 − 3) + 1.",
 mistake:"Forgetting the +1 bias per filter, or the input depth in the weight count.",
 linkback:"The bias here is the same +1 as in Θ (p10).",
 q:{text:"You want the output to keep the input's size with a 7 × 7 filter and stride 1. Padding:",opts:["3","1","2","7"],correct:0,why:"P = (F − 1)/2 = 3 → N + 6 − 7 + 1 = N. Same idea: 5 → 2, and 3 → 1."}},

{id:"p14",title:"Practice 1: logistic (z, probability, boundary, update)",
 idea:"Any logistic problem: compute z → if only the class is asked, read its sign → if a probability is asked, apply the sigmoid → the update is (h − y)x.",
 body:`<p>A practice problem of ours (not from the course): the chance of passing with θ0 = −4, θ1 = 0.5 (hours), θ2 = 1 (assignments).</p>
 <ol><li><strong>Student (3, 2)</strong>: $z = -4 + 1.5 + 2 = -0.5$ → $p = 1/(1+e^{0.5}) = 0.3775$ → 0.</li>
 <li><strong>Student (6, 2)</strong>: $z = -4 + 3 + 2 = 1$ → $p = 1/(1+e^{-1}) = 0.7311$ → 1.</li>
 <li><strong>The boundary</strong>: $0.5x_1 + x_2 = 4$ → crosses the axes at (8, 0) and (0, 4).</li>
 <li><strong>Cost for the second student</strong>: if y = 1: $-\\ln 0.7311 = 0.3133$. If y = 0: $-\\ln 0.2689 = 1.3133$.</li>
 <li><strong>One GD step</strong> on that example alone (y = 1, α = 0.1): $h - y = -0.2689$, $\\;-\\alpha(h-y) = 0.0269$
 $$\\begin{aligned}\\theta_0 &= -4 + 0.0269(1) = -3.9731\\\\ \\theta_1 &= 0.5 + 0.0269(6) = 0.6614\\\\ \\theta_2 &= 1 + 0.0269(2) = 1.0538\\end{aligned}$$</li>
 <li><strong>One-vs-all</strong>: three classifiers say A 0.30, B 0.72, C 0.55 → <strong>B</strong> (they need not sum to 1).</li></ol>`,
 example:"Like adding up points and checking whether you pass the bar: z is the points, and the bar is zero.",
 mistake:"The sign of the exponent: p = 1/(1 + e^(−z)). With z = −0.5 the exponent becomes +0.5.",
 linkback:"The same method as Sheet 2 Q3 (p7).",
 q:{text:"Same model: a student studied 2 hours. How many assignments are needed for p ≥ 0.5?",opts:["3","2","4","1"],correct:0,why:"−4 + 1 + x2 ≥ 0 → x2 ≥ 3."}},

{id:"p15",title:"Practice 2: training a perceptron step by step",
 idea:"A table: w → net → y' → if wrong, w += η(y − y')x. Stop when a full epoch passes with no update.",
 body:`<p>A practice problem of ours: (2, 1) → 1, (1, −1) → 0, (−1, 2) → 1, (−2, −1) → 0. w = (0, 0, 0), η = 1, f = 1 if net &gt; 0, else 0.</p>
 ${T_PER}
 <ul><li>First update: y − y' = 1 − 0 = 1 → (0, 0, 0) + (1, 2, 1).</li>
 <li>Second update: y − y' = 0 − 1 = −1 → (1, 2, 1) − (1, 1, −1) = (0, 1, 2).</li></ul>
 <p><strong>Final weights (0, 1, 2)</strong>. Predict (3, −2): net = 0 + 3 − 4 = −1 → <strong>0</strong>.</p>`,
 example:"Like tuning a recipe: you change it only when the taste is wrong, and freeze it once everyone is happy.",
 mistake:"Stopping after an epoch that contained an update. You need one clean epoch (epoch 2 here).",
 linkback:"The rule in p9, and the same layout as Sheet 4 Q1.",
 q:{text:"If f were 1 when net ≥ 0, what would happen at the first sample (2, 1) with w = (0, 0, 0)?",opts:["No update: net = 0 → 1 = the target","The same update","w = (−1, −2, −1)","An error"],correct:0,why:"net = 0 now gives 1, which is right. That is why you must read f's condition in the question."}},

{id:"p16",title:"Practice 3: backprop on one neuron",
 idea:"z → ŷ → L → δ = (ŷ − y)·ŷ(1 − ŷ) → ∂L/∂W = δ·x → W −= α·δ·x. The bias uses x = 1.",
 body:`<p>A practice problem of ours: x = (1, 2), W = (0.4, 0.3), b = 0.2, y = 0, α = 0.5, sigmoid.</p>
 $$z = 0.4(1) + 0.3(2) + 0.2 = 1.2$$ $$\\hat y = \\frac{1}{1+e^{-1.2}} = 0.7685$$
 $$L = \\tfrac12(0 - 0.7685)^2 = 0.2953$$
 $$\\begin{aligned}\\delta &= 0.7685 \\times 0.7685(1 - 0.7685)\\\\ &= 0.7685 \\times 0.1779 = 0.1367\\end{aligned}$$
 $$\\begin{aligned}W_1 &= 0.4 - 0.5(0.1367)(1) = 0.3316\\\\ W_2 &= 0.3 - 0.5(0.1367)(2) = 0.1633\\\\ b &= 0.2 - 0.5(0.1367)(1) = 0.1316\\end{aligned}$$
 <p><strong>Check</strong>: with the new weights ŷ = 0.6878, closer to 0. The direction is right.</p>
 <p><small>Extra (not on the slides): for a weight before the hidden node, add up the error coming back from every output: ∂E/∂w1 = (Σ δ_o · w_o) · out_h(1 − out_h) · i1. In the lecture's network this gives w1 ≈ 0.14978.</small></p>`,
 example:"A thermostat running too hot: every knob turns down, and the one with more effect (larger x) turns down more.",
 mistake:"The sign: ŷ above y → weights (with positive x) go down. If they went up, recheck the sign.",
 linkback:"The same steps as Lecture 7's example and Sheet 4 Q2 (p10).",
 q:{text:"If y were 1 instead of 0 in this problem, W1 and W2 would:",opts:["Increase, because ŷ − y is negative","Decrease","Not change","W1 up and W2 down"],correct:0,why:"0.7685 − 1 = −0.2315 → negative gradient → W − α(negative) increases."}},

{id:"p17",title:"Practice 4: k-means and linkage",
 idea:"K-means: distance table → clusters → means → repeat. Hierarchical: merge the smallest → update the matrix with min or max → repeat. The linkage can change the tree.",
 body:`<p><strong>a) K-means</strong> (ours): A(1, 1), B(2, 1), C(4, 3), D(5, 4), K = 2, starting at c1 = A and c2 = B.</p>
 ${T_KM1}<p>c1 = (1, 1), c2 = ((2 + 4 + 5)/3, (1 + 3 + 4)/3) = (3.67, 2.67).</p>
 ${T_KM2}<p>B moved. c1 = (1.5, 1), c2 = (4.5, 3.5). Iteration 3: same clusters → <strong>{A, B} and {C, D}</strong>.</p>
 <p><strong>b) Hierarchical</strong> (ours): P = 0, Q = 2, R = 5, S = 9 on a line.</p>${T_HD}
 <ul><li><strong>Single</strong> (min): PQ at 2 → PQ-R = min(5, 3) = 3 → R joins at 3 → S at 4 → <strong>(((P, Q), R), S)</strong>.</li>
 <li><strong>Complete</strong> (max): PQ at 2 → PQ-R = max(5, 3) = 5, and R-S = 4 → RS merge at 4 → all at 9 → <strong>((P, Q), (R, S))</strong>.</li></ul>`,
 example:"Forming groups on a trip: if knowing one member is enough (single) you get one long chain; if you must know everyone (complete) you get small tight groups.",
 mistake:"In complete linkage we update with the max, but still merge the smallest number in the matrix. We never merge the largest.",
 linkback:"The same steps as Lecture 8's two examples (p11).",
 q:{text:"In (a), why did B move from cluster 2 to cluster 1?",opts:["c2 moved away when it became the mean of B, C and D","Because c1 moved","Because K changed","Because B was a starting centroid"],correct:0,why:"c2 went to (3.67, 2.67), so it is now farther from B (2.36) than c1 is (1)."}},

{id:"p18",title:"Practice 5: a full CNN, and convolution by hand",
 idea:"For each layer: size, depth, parameters. Then flatten = H × W × D. Convolution: multiply and add at each position, then ReLU, then pool.",
 body:`<p><strong>a) Sizes</strong> (ours):</p>${T_CNN}
 <p>The arithmetic: (64 − 5) + 1 = 60; 60/2 = 30; (30 + 2 − 3) + 1 = 30; 30/2 = 15; 15 × 15 × 32 = 7200. With an FC layer to 10 classes after it: (7200 + 1) × 10 = 72010 parameters.</p>
 <p><strong>b) Convolution</strong> (stride 1, no padding), then ReLU, then 2 × 2 max pooling with stride 1:</p>${PIPE}
 <p>First cell: 1·1 + 2·0 + 0·0 + 1·(−1) = 0. Cell (2, 3): 3·1 + 0·(−1) = 3. Map size: (4 − 2) + 1 = 3; pool: (3 − 2) + 1 = 2.</p>`,
 example:"Like counting tiles in a room: get the size first, then the count. One slip in the first layer breaks everything after it.",
 mistake:"Using depth 3 instead of 16 in Conv2. A filter is as deep as its own input.",
 linkback:"The formulas in p13, and Sheet 4 Q3 and Q4.",
 q:{text:"In (a), if Conv1 used stride 2 instead of 1 (nothing else changes), its output would be:",opts:["30 × 30 × 16","29 × 29 × 16","60 × 60 × 16","32 × 32 × 16"],correct:0,why:"(64 − 5)/2 + 1 = 30.5; keep the whole part → 30 (the last step doesn't fit). Depth stays 16."}},

{id:"p19",title:"The traps: things that look alike",
 idea:"Most final-exam mistakes come from mixing up two similar things, and from a forgotten +1 or sign.",
 body:`<table dir="ltr"><tr><th>Looks alike</th><th>The difference</th></tr>
 <tr><td>K in KNN / K in k-means</td><td>number of neighbours / number of clusters</td></tr>
 <tr><td>Linear / logistic regression</td><td>number / class; squared error / log loss</td></tr>
 <tr><td>Precision / recall</td><td>÷ (TP + FP) / ÷ (TP + FN)</td></tr>
 <tr><td>Bagging / boosting</td><td>parallel, with replacement / sequential</td></tr>
 <tr><td>f: net ≥ 0 / net &gt; 0</td><td>read the question: net = 0 changes the answer</td></tr>
 <tr><td>net / out</td><td>before / after the sigmoid; the next layer gets <strong>out</strong></td></tr>
 <tr><td>Single / complete linkage</td><td>min / max when updating; always merge the smallest</td></tr>
 <tr><td>Agglomerative / divisive</td><td>merge up / split down</td></tr>
 <tr><td>Filter count / input depth</td><td>output depth / weights per filter</td></tr>
 <tr><td>Stride / padding</td><td>shrinks the output / keeps its size</td></tr>
 <tr><td>CNN / RNN</td><td>grids (images) / sequences (text, time)</td></tr></table>
 <h3>The +1 everyone forgets</h3>
 ${T_PLUS}`,
 example:"Before handing in any problem: check the denominator, the sign, the +1, and the activation's condition.",
 mistake:"Studying by reading only. Solve the five practice problems above on paper without looking at the solution.",
 linkback:"A summary of everything above. If a row is unclear, go back to its part.",
 q:{text:"10 filters of 3 × 3 on an input of depth 8. Output depth and number of parameters:",opts:["10 and 730","8 and 730","10 and 720","10 and 100"],correct:0,why:"Depth = number of filters = 10. (3·3·8 + 1) × 10 = 730. 720 forgot the bias; 100 forgot the depth."}}
];

const LECTURE={
key:"machine-learning/r04",
kind:"review",
title:"Machine Learning - Final Review",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:4,
math:true,
meta:{
 ar:{title:"مراجعة الفاينال · Machine Learning",sub:"Lectures 1-9 · ملخص كل محاضرة + 5 مسائل تدريب محلولة · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'الملخصات من صفحات المحاضرات و <span class="en">Sheets 1-4</span> و <span class="en">Midterm Revision</span>. مسائل التدريب (p14 لـ p18) من عندنا، مش من المنهج.'},
 en:{title:"Machine Learning · Final Review",sub:"Lectures 1-9 · every lecture summarised + 5 solved practice problems · study guide",
     foot:'Summaries from the lecture pages, Sheets 1-4 and the <span class="en">Midterm Revision</span> file. The practice problems (p14 to p18) are ours, not from the course.'}
},
parts:{ar:AR,en:EN},
drills:{
type:{choices:[{v:"c",label:"Classification"},{v:"r",label:"Regression"},{v:"u",label:"Clustering"}],
 ar:[{t:"كام درجة هتجيب في الفاينال",a:"r",why:"رقم."},{t:"هتنجح ولا لأ",a:"c",why:"فئتين."},{t:"تقسيم الطلبة لمجموعات متشابهة من غير labels",a:"u",why:"مفيش labels."},{t:"الورم malignant ولا benign",a:"c",why:"Binary."},{t:"مبيعات الشهر الجاي",a:"r",why:"رقم مستمر."},{t:"تقسيم pixels الصورة لمناطق",a:"u",why:"Image segmentation."}],
 en:[{t:"Your mark in the final",a:"r",why:"A number."},{t:"Pass or fail",a:"c",why:"Two categories."},{t:"Splitting students into similar groups with no labels",a:"u",why:"No labels."},{t:"Is the tumour malignant or benign",a:"c",why:"Binary."},{t:"Next month's sales",a:"r",why:"A continuous number."},{t:"Splitting an image's pixels into regions",a:"u",why:"Image segmentation."}]},
nn:{choices:[{v:"cnn",label:"CNN"},{v:"rnn",label:"RNN"},{v:"gan",label:"GAN"},{v:"ae",label:"Autoencoder"},{v:"tr",label:"Transformer"}],
 ar:[{t:"التعرف على إشارات المرور من صور",a:"cnn",why:"صور."},{t:"تحويل الكلام لنص بـ loops بتفتكر اللي فات",a:"rnn",why:"Sequence و loops."},{t:"generator ضد discriminator",a:"gan",why:"شبكتين بيتنافسوا."},{t:"ضغط الـ input لـ latent وإعادة بنائه",a:"ae",why:"Compress ثم reconstruct."},{t:"GPT و BERT",a:"tr",why:"Self-attention."}],
 en:[{t:"Recognising traffic signs in photos",a:"cnn",why:"Images."},{t:"Speech recognition with loops that remember earlier input",a:"rnn",why:"Sequences and loops."},{t:"A generator against a discriminator",a:"gan",why:"Two competing networks."},{t:"Compressing the input to a latent code and rebuilding it",a:"ae",why:"Compress, then reconstruct."},{t:"GPT and BERT",a:"tr",why:"Self-attention."}]},
size:{choices:[{v:"5",label:"5"},{v:"7",label:"7"},{v:"8",label:"8"},{v:"14",label:"14"},{v:"28",label:"28"}],
 ar:[{t:"N = 32، F = 5، S = 1، P = 0",a:"28",why:"32 − 5 + 1."},{t:"N = 28، pool 2 × 2، S = 2",a:"14",why:"(28 − 2)/2 + 1."},{t:"N = 9، F = 3، S = 1، P = 0",a:"7",why:"9 − 3 + 1."},{t:"N = 11، F = 3، S = 2، P = 0",a:"5",why:"8/2 + 1."},{t:"N = 8، F = 3، S = 1، P = 1",a:"8",why:"8 + 2 − 3 + 1."}],
 en:[{t:"N = 32, F = 5, S = 1, P = 0",a:"28",why:"32 − 5 + 1."},{t:"N = 28, pool 2 × 2, S = 2",a:"14",why:"(28 − 2)/2 + 1."},{t:"N = 9, F = 3, S = 1, P = 0",a:"7",why:"9 − 3 + 1."},{t:"N = 11, F = 3, S = 2, P = 0",a:"5",why:"8/2 + 1."},{t:"N = 8, F = 3, S = 1, P = 1",a:"8",why:"8 + 2 − 3 + 1."}]}
},
final:{
ar:[
 {text:"أنهي واحد unsupervised؟",opts:["K-means","KNN","Naive Bayes","Logistic regression"],correct:0,part:"p1",why:"مفيش labels. KNN اسمه شبهه بس supervised."},
 {text:"KNN اتسمى lazy لأن:",opts:["مفيش training، الشغل وقت الـ prediction","بطيء في الـ training","مش بيستخدم الداتا كلها","K صغير"],correct:0,part:"p2",why:"بيخزن الداتا وبس."},
 {text:"TP = 60، FP = 20، FN = 40. Precision و Recall:",opts:["0.75 و 0.6","0.6 و 0.75","0.75 و 0.75","0.5 و 0.6"],correct:0,part:"p3",why:"60/80 و 60/100."},
 {text:"Entropy(S) = 0.971، والـ weighted بعد التقسيم = 0.4. الـ gain:",opts:["0.571","1.371","0.4","0.388"],correct:0,part:"p4",why:"0.971 − 0.4."},
 {text:"في Naive Bayes، likelihood = 0/6 مع feature ليها 3 قيم. بعد Laplace:",opts:["1/9","1/7","1/6","0"],correct:0,part:"p5",why:"(0 + 1)/(6 + 3)."},
 {text:"J = 5 ثم 8 ثم 14 مع الـ iterations. تعمل إيه؟",opts:["تقلل α","تزوّد α","تكمل","تشيل الـ bias"],correct:0,part:"p6",why:"Overshoot."},
 {text:"hθ(x) = 0.3 لإيميل (1 = spam). المعنى:",opts:["30% spam ← نتوقع not spam","30% not spam","class = 0.3","70% spam"],correct:0,part:"p7",why:"P(y = 1) = 0.3 < 0.5."},
 {text:"log(p/(1 − p)) = 0. p =",opts:["0.5","0","1","0.25"],correct:0,part:"p7",why:"odds = 1 ← p = 0.5."},
 {text:"One-vs-all على الأرقام 0 لـ 9: كام classifier؟",opts:["10","1","9","45"],correct:0,part:"p8",why:"واحد لكل class."},
 {text:"أنهي gate محتاج hidden layer؟",opts:["XOR","AND","OR","NOT"],correct:0,part:"p9",why:"مش linearly separable."},
 {text:"ŷ = 0.8، y = 1، x = 2 (sigmoid). ∂L/∂W:",opts:["−0.064","0.064","−0.4","−0.032"],correct:0,part:"p10",why:"(0.8 − 1) × 0.16 × 2."},
 {text:"في hierarchical، d(A، B) = 3 و d(A، C) = 7. d(A، BC) بـ complete:",opts:["7","3","5","10"],correct:0,part:"p11",why:"max. (single = 3، average = 5)."},
 {text:"LSTM و GRU اتعملوا عشان:",opts:["Vanishing gradients في الـ RNN","تصغير الصور","الـ overfitting في الشجر","توليد صور"],correct:0,part:"p12",why:"من السلايد."},
 {text:"Input 28 × 28 × 1، و 8 filters مقاس 3 × 3. عدد الـ params:",opts:["80","72","8","640"],correct:0,part:"p13",why:"(9 + 1) × 8."},
 {text:"ReLU على [−3، 0، 4] ثم max pooling عليهم:",opts:["4","0","−3","1"],correct:0,part:"p18",why:"[0، 0، 4] ← 4."}],
en:[
 {text:"Which one is unsupervised?",opts:["K-means","KNN","Naive Bayes","Logistic regression"],correct:0,part:"p1",why:"No labels. KNN sounds similar but is supervised."},
 {text:"KNN is called lazy because:",opts:["No training; the work happens at prediction time","It trains slowly","It ignores part of the data","K is small"],correct:0,part:"p2",why:"It only stores the data."},
 {text:"TP = 60, FP = 20, FN = 40. Precision and recall:",opts:["0.75 and 0.6","0.6 and 0.75","0.75 and 0.75","0.5 and 0.6"],correct:0,part:"p3",why:"60/80 and 60/100."},
 {text:"Entropy(S) = 0.971, weighted entropy after the split = 0.4. The gain:",opts:["0.571","1.371","0.4","0.388"],correct:0,part:"p4",why:"0.971 − 0.4."},
 {text:"In Naive Bayes, a likelihood is 0/6 for a feature with 3 values. After Laplace:",opts:["1/9","1/7","1/6","0"],correct:0,part:"p5",why:"(0 + 1)/(6 + 3)."},
 {text:"J = 5, then 8, then 14 over the iterations. You should:",opts:["Decrease α","Increase α","Carry on","Remove the bias"],correct:0,part:"p6",why:"Overshoot."},
 {text:"hθ(x) = 0.3 for an email (1 = spam). It means:",opts:["30% spam → predict not spam","30% not spam","class = 0.3","70% spam"],correct:0,part:"p7",why:"P(y = 1) = 0.3 < 0.5."},
 {text:"log(p/(1 − p)) = 0. p =",opts:["0.5","0","1","0.25"],correct:0,part:"p7",why:"odds = 1 → p = 0.5."},
 {text:"One-vs-all on the digits 0 to 9: how many classifiers?",opts:["10","1","9","45"],correct:0,part:"p8",why:"One per class."},
 {text:"Which gate needs a hidden layer?",opts:["XOR","AND","OR","NOT"],correct:0,part:"p9",why:"Not linearly separable."},
 {text:"ŷ = 0.8, y = 1, x = 2 (sigmoid). ∂L/∂W:",opts:["−0.064","0.064","−0.4","−0.032"],correct:0,part:"p10",why:"(0.8 − 1) × 0.16 × 2."},
 {text:"Hierarchical: d(A, B) = 3 and d(A, C) = 7. d(A, BC) with complete linkage:",opts:["7","3","5","10"],correct:0,part:"p11",why:"max. (single = 3, average = 5)."},
 {text:"LSTMs and GRUs were designed for:",opts:["Vanishing gradients in RNNs","Shrinking images","Overfitting in trees","Generating images"],correct:0,part:"p12",why:"From the slide."},
 {text:"Input 28 × 28 × 1 with 8 filters of 3 × 3. Number of parameters:",opts:["80","72","8","640"],correct:0,part:"p13",why:"(9 + 1) × 8."},
 {text:"ReLU on [−3, 0, 4], then max pooling over them:",opts:["4","0","−3","1"],correct:0,part:"p18",why:"[0, 0, 4] → 4."}]
},
keyPoints:{
ar:[
 "KNN: مسافة ← أقرب K ← vote. K فردي و Min-Max. P = TP/(TP+FP)، R = TP/(TP+FN).",
 "Gain = Entropy(S) − weighted. Naive Bayes: argmax P(C) Π P(x|C)، Laplace +1.",
 "Linear و logistic نفس الـ update: θj −= (α/m) Σ(h − y)xj. الفرق: h = sigmoid، والـ cost = log loss، و y = 1 لو θᵀx ≥ 0.",
 "Perceptron: لو غلط w += η(y − y')x. XOR محتاج hidden layer. Θ⁽ʲ⁾ = s(j+1) × (s(j) + 1).",
 "Backprop: ∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · input، ثم W −= α × الناتج.",
 "K-means: assign ← mean ← كرر. Linkage: single min، complete max. الدمج دايماً للأصغر.",
 "CNN: output = (N + 2P − F)/S + 1، depth = عدد الـ filters، params = (F·F·D + 1) × filters."],
en:[
 "KNN: distance → nearest K → vote. Odd K and min-max. P = TP/(TP+FP), R = TP/(TP+FN).",
 "Gain = Entropy(S) − weighted. Naive Bayes: argmax P(C) Π P(x|C), Laplace +1.",
 "Linear and logistic share the update θj −= (α/m) Σ(h − y)xj. The difference: h = sigmoid, cost = log loss, and y = 1 if θᵀx ≥ 0.",
 "Perceptron: if wrong, w += η(y − y')x. XOR needs a hidden layer. Θ⁽ʲ⁾ = s(j+1) × (s(j) + 1).",
 "Backprop: ∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · input, then W −= α × that.",
 "K-means: assign → mean → repeat. Linkage: single min, complete max. Always merge the smallest.",
 "CNN: output = (N + 2P − F)/S + 1, depth = number of filters, params = (F·F·D + 1) × filters."]
},
glossary:[],
tables:[
 {title:{ar:"كل المعادلات في مكان واحد",en:"Every formula in one place"},head:{ar:["الموضوع","المعادلة"],en:["Topic","Formula"]},en:[0,1],
  rows:[["Euclidean","√Σ(x − y)²"],["Min-max","(X − min)/(max − min)"],["F1","2PR/(P + R)"],["Entropy","−Σ p log₂ p"],["Information gain","Entropy(S) − Σ |Sv|/|S| · Entropy(Sv)"],["Naive Bayes","argmax P(C) · Π P(xᵢ|C)"],["Linear cost","(1/2m) Σ(h − y)²"],["GD update","θj −= (α/m) Σ(h − y)xj"],["Sigmoid","1/(1 + e^(−z))"],["Log loss","−(1/m) Σ[y log h + (1 − y) log(1 − h)]"],["WCSS (elbow)","Σ ‖x − centroid‖²"],["Silhouette","(b − a)/max(a, b)"],["Perceptron","w += η(y − y')x"],["Backprop","(ŷ − y) · ŷ(1 − ŷ) · input"],["Θ size","s(j+1) × (s(j) + 1)"],["Conv / pool output","(N + 2P − F)/S + 1"],["Conv parameters","(F·F·D + 1) × filters"]]}
]
};
