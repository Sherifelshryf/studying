/* Machine Learning · Midterm Review · Lectures 1-5 and Labs 1-3
   Source: "Midterm Revision.pdf" (5 solved questions) + the lecture and lab pages of this course. */

const AUTO=t=>t.replace(/<td>/g,'<td dir="auto">');
const T_Q1=AUTO(`<table><tr><th>Attendance</th><th>Assignment</th><th>Grade</th><th>Distance to S (78, 7)</th></tr>
<tr><td>70</td><td>6</td><td>B</td><td>√(64 + 1) = 8.062</td></tr>
<tr><td>80</td><td>8</td><td>B</td><td>√(4 + 1) = 2.236</td></tr>
<tr><td>90</td><td>9</td><td>A</td><td>√(144 + 4) = 12.166</td></tr>
<tr><td>75</td><td>7</td><td>B</td><td>√(9 + 0) = 3.000</td></tr>
<tr><td>85</td><td>6</td><td>A</td><td>√(49 + 1) = 7.071</td></tr></table>`);
const CM=`<table dir="ltr" class="cm"><tr><th></th><th>Pred. yes</th><th>Pred. no</th></tr><tr><th>Actual yes</th><td>TP = 105</td><td>FN = 10</td></tr><tr><th>Actual no</th><td>FP = 15</td><td>TN = 55</td></tr></table>`;
const T_ED=`<table dir="ltr"><tr><th>Color</th><th>Flavor</th><th>Edible</th></tr><tr><td>Red</td><td>Grape</td><td>Yes</td></tr><tr><td>Red</td><td>Cherry</td><td>Yes</td></tr><tr><td>Green</td><td>Grape</td><td>Yes</td></tr><tr><td>Green</td><td>Cherry</td><td>No</td></tr><tr><td>Blue</td><td>Grape</td><td>No</td></tr><tr><td>Blue</td><td>Cherry</td><td>No</td></tr></table>`;
const T_CAR=`<table dir="ltr"><tr><th>Value</th><th>| Yes (5)</th><th>| No (5)</th></tr><tr><td>Red</td><td>3/5 = 0.6</td><td>2/5 = 0.4</td></tr><tr><td>SUV</td><td>1/5 = 0.2</td><td>3/5 = 0.6</td></tr><tr><td>Domestic</td><td>2/5 = 0.4</td><td>3/5 = 0.6</td></tr></table>`;
const T_LR=`<table dir="ltr"><tr><th>x</th><th>y</th><th>h = 1 + x</th><th>h − y</th><th>(h − y)x</th></tr><tr><td>1</td><td>5</td><td>2</td><td>−3</td><td>−3</td></tr><tr><td>2</td><td>7</td><td>3</td><td>−4</td><td>−8</td></tr><tr><td>3</td><td>9</td><td>4</td><td>−5</td><td>−15</td></tr><tr><td>4</td><td>11</td><td>5</td><td>−6</td><td>−24</td></tr><tr><td colspan="3">Σ</td><td>−18</td><td>−50</td></tr></table>`;
const LNK=(n,t)=>`<a href="${n}.html">${t}</a>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Lecture 1: مقدمة الـ ML",
 idea:"ML = AI مبني على الداتا. Classical: Rules + Data ← Answers. ML: Data + Answers ← Rules. Supervised (labeled: classification / regression)، Unsupervised (unlabeled)، Reinforcement (environment + reward).",
 body:`<ul><li><strong>الدواير</strong>: Deep Learning جوه ML جوه AI. Data Science دايرة منفصلة متداخلة معاهم.</li>
 <li><strong>Features</strong> (x) و <strong>Label</strong> (y). الـ <span class="en">Dimensionality</span> = عدد الـ features بس (من غير الـ label).</li>
 <li><strong>Algorithm</strong> = الطريقة، <strong>Model</strong> = الناتج بعد الـ training.</li>
 <li><strong>Supervised</strong>: Training (x + y ← parameters)، Testing (x + parameters ← predicted y).</li>
 <li><strong>Classification</strong> = فئة من مجموعة ثابتة. <strong>Regression</strong> = رقم مستمر. (Logistic regression تحت classification رغم اسمها.)</li>
 <li><strong>Unsupervised</strong>: مفيش labels، بيجمّع المتشابه (clustering).</li>
 <li><strong>Reinforcement</strong>: مفيش dataset، الموديل بيتحرك في environment وياخد reward أو penalty.</li>
 <li><strong>ML vs DL</strong>: في ML إنت بتطلّع الـ features بإيدك، في DL الشبكة بتطلّعها لوحدها.</li></ul>
 <p>صفحة المحاضرة: ${LNK("01-introduction","Lecture 1")}</p>`,
 example:"توقع سعر شقة = regression. توقع \"هيدفع القرض ولا لأ\" = classification. تقسيم العملاء لمجموعات من غير labels = unsupervised. روبوت بيتعلم يمشي بالتجربة = reinforcement.",
 mistake:"عدّ الـ label ضمن الـ dimensionality، أو حط Logistic regression تحت regression. الاتنين فخ امتحان.",
 linkback:"أساس كل اللي بعده: كل algorithm في المنهج بيتصنف بالخريطة دي.",
 q:{text:"داتا فيها 6 أعمدة features وعمود label واحد. الـ dimensionality:",opts:["6","7","1","5"],correct:0,why:"Dimensionality = عدد الـ features بس."}},

{id:"p2",title:"Lab 1: تجهيز الداتا",
 idea:"Missing ← dropna أو impute (mean للـ normal، median للـ skewed/ordinal، mode للـ categorical). Duplicates ← drop_duplicates. Outliers 1D ← IQR أو Z-score (|z| > 3). Multi-D ← Isolation Forest، أو LOF / DBSCAN لو فيه clusters.",
 body:`<table><tr><th>المشكلة</th><th>الكشف</th><th>العلاج</th></tr>
 <tr><td>Missing</td><td><code>df.isna().sum()</code></td><td><code>dropna</code> أو <code>fillna</code> / <code>SimpleImputer</code></td></tr>
 <tr><td>Duplicates</td><td><code>df.duplicated().sum()</code></td><td><code>df.drop_duplicates()</code></td></tr>
 <tr><td>Impossible values</td><td><code>df.describe().T</code></td><td>outlier treatment</td></tr>
 <tr><td>Outliers (1D)</td><td>IQR: خارج [Q1 − 1.5·IQR، Q3 + 1.5·IQR]؛ Z-score |z| > 3</td><td>Remove، Transform، Impute، Ignore، Cap</td></tr></table>
 <ul><li><strong>Mean</strong>: continuous normal، حساس للـ outliers. <strong>Median</strong>: robust، للـ skewed والـ ordinal. <strong>Mode</strong>: categorical.</li>
 <li>Median: n فردي ← العنصر (n+1)/2؛ زوجي ← متوسط n/2 و n/2+1. Right-skewed: mode &lt; median &lt; mean.</li>
 <li>Transformations: log، sqrt، Box-Cox (موجب بس)، Yeo-Johnson (صفر وسالب).</li>
 <li><code>read_csv(..., delimiter=';')</code> لو الأعمدة مفصولة بـ ;.</li></ul>
 <p>صفحة اللاب: ${LNK("lab01-data-foundations","Lab 1")}</p>`,
 example:"عمود ضغط الدم فيه 16020: مستحيل طبياً، يبقى outlier أو غلطة إدخال. describe بيبيّنه حتى لو info بيقول مفيش missing.",
 mistake:"استخدام mean لتعويض عمود فيه outliers كتير. الـ median أأمن.",
 linkback:"خطوة Preprocessing في الـ pipeline (Lecture 1 و 2).",
 q:{text:"عمود categorical (المحافظة) فيه missing. نعوّض بـ:",opts:["Mode","Mean","Median","Z-score"],correct:0,why:"Mode (most_frequent) للـ categorical."}},

{id:"p3",title:"Lecture 2 + Lab 2: KNN",
 idea:"KNN: non-parametric، instance-based، lazy. اختار K ← احسب المسافات ← أقرب K ← majority vote (classification) أو average (regression). K فردي، أكبر ← حدود أنعم. لازم normalization.",
 body:`<ul><li><strong>Euclidean</strong> $\\sqrt{\\sum(x-y)^2}$، <strong>Manhattan</strong> $\\sum|x-y|$، <strong>Minkowski</strong> $(\\sum|x-y|^q)^{1/q}$ (q=1 Manhattan، q=2 Euclidean، ∞ Chebyshev = max)، <strong>Hamming</strong> للـ categorical.</li>
 <li><strong>اختيار K</strong>: تجريبياً، نبدأ بـ 1 ونزود 2 ونختار أقل test error. K = 1 حدود متعرجة (overfitting)، K كبير حدود أنعم.</li>
 <li><strong>Min-Max</strong>: $X_s = (X - \\min)/(\\max - \\min)$.</li>
 <li><strong>Overfitting</strong> = حفظ الـ training والـ noise. <strong>Underfitting</strong> = متعلمش كفاية.</li>
 <li><strong>Features</strong>: numerical (continuous / discrete)، categorical (nominal / ordinal)، text، image، time-series.</li>
 <li><strong>sklearn</strong>: <code>KNeighborsClassifier(n_neighbors=5, weights='uniform', p=2, metric='minkowski')</code>، <code>score</code> = accuracy للـ classifier و R² للـ regressor.</li></ul>
 <p>الصفحات: ${LNK("02-knn-evaluation","Lecture 2")} · ${LNK("lab02-knn","Lab 2")}</p>`,
 example:"تقييم شقة جديدة من أقرب 3 شقق شبهها في نفس الشارع: متوسط أسعارهم = KNN regression.",
 mistake:"KNN من غير normalization: الـ feature اللي مداها بالآلاف (المرتب) بتمسح تأثير اللي مداها صغير (العمر).",
 linkback:"أول algorithm supervised في المنهج.",
 q:{text:"Minkowski بـ p = 1:",opts:["Manhattan","Euclidean","Chebyshev","Hamming"],correct:0,why:"Σ|x − y|."}},

{id:"p4",title:"Model Evaluation",
 idea:"Accuracy = (TP + TN)/الكل، بتضلل مع imbalance. Precision = TP/(TP + FP). Recall = TP/(TP + FN). F1 = 2PR/(P + R). Macro-F1 = متوسط F1 الـ classes.",
 body:`<table dir="ltr"><tr><th>Metric</th><th>Formula</th><th>Question it answers</th></tr>
 <tr><td>Accuracy</td><td>(TP + TN) / total</td><td>How many are right overall?</td></tr>
 <tr><td>Precision</td><td>TP / (TP + FP)</td><td>Of predicted positives, how many are real?</td></tr>
 <tr><td>Recall</td><td>TP / (TP + FN)</td><td>Of real positives, how many were found?</td></tr>
 <tr><td>F1</td><td>2PR / (P + R)</td><td>Balance of P and R (harmonic mean)</td></tr>
 <tr><td>Macro-F1</td><td>mean of per-class F1</td><td>Multi-class summary</td></tr></table>
 <ul><li><strong>FP</strong>: قال positive وهو negative. <strong>FN</strong>: قال negative وهو positive.</li>
 <li>في الأمراض الـ FN أخطر (مريض اتقال عليه سليم). في الـ spam الـ FP أخطر (إيميل مهم راح spam).</li></ul>`,
 example:"كشف سرطان: موديل بيقول \"سليم\" للكل يجيب accuracy 99% لو 1% بس مرضى، بس recall = 0. ده ليه الـ accuracy لوحدها بتضلل.",
 mistake:"قلب Precision و Recall. Precision مقامها اللي الموديل قال عليهم positive (TP + FP). Recall مقامها الـ positive الحقيقيين (TP + FN).",
 linkback:"بتتطبق على أي classifier: KNN، Tree، Naive Bayes.",
 q:{text:"TP = 40، FP = 10، FN = 40. Recall:",opts:["0.5","0.8","0.44","0.2"],correct:0,why:"40/(40 + 40). الـ 0.8 هي precision."}},

{id:"p5",title:"Lecture 3 + Lab 3: Decision Tree و Random Forest",
 idea:"Entropy = −Σ p log₂ p. Gain = Entropy(S) − Σ |Sv|/|S| Entropy(Sv)؛ ID3 بيختار أكبر gain. Gini = 1 − Σ p² (CART). Random Forest = bagging على شجر: vote أو average.",
 body:`<ul><li>Non-parametric، divide-and-conquer، greedy top-down recursive. Root / Internal / Leaf.</li>
 <li>طرق الاختيار: Random، Least-Values، Most-Values، <strong>Max-Gain (ID3)</strong>.</li>
 <li>Entropy: نقي = 0، 50/50 = 1، 9/5 = 0.940، 3/2 = 0.971، 2/1 = 0.918، 3/1 = 0.811.</li>
 <li>Play Tennis: Outlook 0.246 &gt; Humidity 0.151 &gt; Wind 0.048 &gt; Temp 0.029. Sunny ← Humidity، Overcast ← Yes، Rain ← Wind.</li>
 <li>Gini (CART، sklearn default): نقي 0، 50/50 = 0.5، 9/5 = 0.459.</li>
 <li><strong>العيوب</strong>: Overfitting، Instability، Bias للـ many levels، Greedy (local optima)، Lack of smoothness.</li>
 <li><strong>Bagging</strong>: bootstrap with replacement + موديلات independent + vote/average. <strong>Boosting</strong>: sequential (AdaBoost، XGBoost).</li>
 <li><strong>sklearn</strong>: Classifier criterion gini / entropy / log_loss؛ Regressor squared_error (default) / friedman_mse / absolute_error / poisson. LabelEncoder أبجدي.</li></ul>
 <p>الصفحات: ${LNK("03-decision-trees","Lecture 3")} · ${LNK("lab03-decision-trees","Lab 3")}</p>`,
 example:"Random Forest زي رأي الجمهور: كل شجرة ممكن تغلط، بس الأغلبية غالباً صح.",
 mistake:"المتوسط العادي بدل الموزون في الـ expected entropy، أو استخدام gains الـ root جوه فرع.",
 linkback:"Overfitting من Lecture 2 هو أكبر عيب للشجرة، والـ Random Forest هو الحل.",
 q:{text:"Random Forest للـ regression بيجمع بـ:",opts:["Average","Majority vote","Max","أول شجرة"],correct:0,why:"Regression ← average."}},

{id:"p6",title:"Lecture 4: Naive Bayes",
 idea:"P(C|X) = P(X|C) P(C) / P(X). P(X) بنشيله، والـ features independent: نختار argmax P(C) × Π P(xᵢ|C). Likelihood = عدد القيمة مع الـ class ÷ عدد الـ class. صفر ← Laplace (+1).",
 body:`<ul><li>Supervised، probabilistic، multi-class، بسيط وسريع، داتا أقل، overfitting أقل.</li>
 <li>Posterior $P(C|X)$، Likelihood $P(X|C)$، Prior $P(C)$.</li>
 <li><strong>MAP</strong>: $\\hat C = \\arg\\max_i P(C_i)\\prod_k P(x_k|C_i)$.</li>
 <li>Play Tennis x = (Sunny، Cool، High، Strong): Yes 0.0053، No 0.0206 ← No.</li>
 <li>Animals (Cow، Medium، Black): Yes 0.0200، No 0.0079 ← Yes.</li>
 <li>Laplace: low 0/1000 ← 1/1003؛ المقام + عدد القيم.</li></ul>
 <p>صفحة المحاضرة: ${LNK("04-naive-bayes","Lecture 4")}</p>`,
 example:"فلتر spam بيضرب احتمال كل كلمة لوحدها بدل ما يدوّر على نفس الإيميل بالظبط في الداتا.",
 mistake:"القسمة على كل الصفوف بدل عدد الـ class (2/14 بدل 2/9)، أو نسيان ضرب الـ prior.",
 linkback:"Classifier تالت بعد KNN و Tree، بس بيدّي احتمالات.",
 q:{text:"في Naive Bayes، P(X) بنشيله لأن:",opts:["نفسه لكل الـ classes","= 1","= 0","هو الـ prior"],correct:0,why:"نفس المقام، مبيغيرش الـ argmax."}},

{id:"p7",title:"Lecture 5: Linear Regression و Gradient Descent",
 idea:"hθ = θ0 + θ1x. J = (1/2m) Σ(h − y)². GD: θ0 −= (α/m)Σ(h − y)، θ1 −= (α/m)Σ(h − y)x، مع بعض. α كبير ← overshoot، صغير ← بطيء (default 0.01).",
 body:`<ul><li>Dependent (y) و independent (x). Univariate = feature واحدة.</li>
 <li>J(θ1) على (1,1)(2,2)(3,3): J(0) ≈ 2.3، J(0.5) ≈ 0.58، J(1) = 0. J convex bowl.</li>
 <li>Slope موجب ← θ تقل؛ سالب ← θ تزيد. simultaneous update.</li>
 <li>J بتزيد مع الـ iterations ← قلّل α. الشائع: 0.001، 0.003، 0.01، 0.03، 0.1، 0.3.</li>
 <li>Batch (update لكل epoch)، SGD (لكل مثال، noisy، ممكن يهرب من local minima)، Mini-batch (32، 64، 128، 256؛ الأشهر في DL).</li>
 <li>Multivariate: hθ = θᵀx (x0 = 1). Feature scaling لـ −1..1 (مش x0).</li>
 <li>Matrix: [1 x] × [θ0; θ1] = predictions. h = −7 + 3x على 21، 31، 45، 11 ← 56، 86، 128، 26.</li></ul>
 <p>صفحة المحاضرة: ${LNK("05-linear-regression","Lecture 5")}</p>`,
 example:"زي ما تظبط حرارة الدش: لو سخن قوي تلف ناحية البارد، وحجم اللفة هو α.",
 mistake:"القسمة على m بدل 2m في J، أو نسيان ضرب × x في update θ1.",
 linkback:"أول موديل regression بمعادلة. الـ KNN و Tree regressors كانوا من غير معادلة.",
 q:{text:"dJ/dθ1 موجب. θ1:",opts:["تقل","تزيد","تفضل","تبقى صفر"],correct:0,why:"θ1 − α(+)."}},

{id:"p8",title:"Revision Q1: KNN (Attendance و Assignment)",
 idea:"S = (78، 7). المسافات: 8.062، 2.236، 12.166، 3.000، 7.071. K = 1 ← أقرب (2.236) = B. K = 3 ← 2.236 B، 3.000 B، 7.071 A ← B.",
 body:`<p><span class="qt">Consider the following 5 students rated on two parameters: Attendance (%) and Assignment Score (/10). A new student S has: Attendance = 78, Assignment Score = 7.</span></p>${T_Q1}
 <p><strong>i) K = 1</strong>: أقرب واحد (80، 8) بمسافة 2.236 ← <strong>Grade B</strong>.</p>
 <p><strong>ii) K = 3</strong>: الأقرب 2.236 (B)، 3.000 (B)، 7.071 (A) ← 2 B مقابل 1 A ← <strong>Grade B</strong>.</p>
 <p><strong>طريقة الحل</strong>: (1) احسب المسافة لكل صف، (2) رتّب، (3) خد أول K، (4) majority vote.</p>`,
 example:"زي ما تسأل أقرب 3 زمايل في المستوى عن تقديرهم عشان تتوقع تقديرك.",
 mistake:"نسيان الجذر أو أخذ أقرب K من غير ترتيب. وكمان: مفيش normalization هنا لأن السؤال مطلبهاش، بس لاحظ إن الـ attendance (مداها أكبر) مسيطرة.",
 linkback:"خطوات KNN من Lecture 2 (p3 هنا).",
 q:{text:"لو K = 5 في نفس المسألة:",opts:["B (3 B مقابل 2 A)","A","تعادل","مش ممكن"],correct:0,why:"كل الـ 5: B، B، A، B، A ← 3 B."}},

{id:"p9",title:"Revision Q2: Confusion Matrix",
 idea:"TP = 105، FP = 15، TN = 55، FN = 10. Accuracy = 160/185 = 0.8649. Precision = 105/120 = 0.875. Recall = 105/115 = 0.913. F1 ≈ 0.894.",
 body:`${CM}
 $$\\text{Accuracy} = \\frac{105 + 55}{185} = 0.8649 \\qquad \\text{Precision} = \\frac{105}{120} = 0.875$$
 $$\\text{Recall} = \\frac{105}{115} = 0.913 \\qquad F1 = \\frac{2 \\times 0.875 \\times 0.913}{0.875 + 0.913} \\approx 0.894$$
 <p><small>ملف الـ revision كاتب F1 = 0.896؛ الحساب بالأرقام الكاملة بيدّي 0.8936. لو كتبت 0.894 أو 0.896 الاتنين من نفس الطريقة.</small></p>
 <p><strong>طريقة الحل</strong>: حدد الـ positive class (yes)، طلّع TP/FP/TN/FN من الجدول، طبّق المعادلات.</p>`,
 example:"زي ما تقيّم جهاز أمن المطار: Precision = من اللي وقّفهم، كام فعلاً معاهم ممنوعات؛ Recall = من كل اللي معاهم ممنوعات، كام اتمسك.",
 mistake:"قراءة الجدول بالعكس (صفوف predicted بدل actual). اقرا عناوين الصفوف والأعمدة الأول.",
 linkback:"معادلات p4.",
 q:{text:"في نفس الجدول، Specificity = TN/(TN + FP) (إضافة، مش في السلايد):",opts:["0.786","0.846","0.913","0.5"],correct:0,why:"55/70 = 0.786."}},

{id:"p10",title:"Revision Q3: Decision Tree (Edibility)",
 idea:"H(S) = 1. IG(Color) = 1 − 0.3333 = 0.6667. IG(Flavor) = 1 − 0.9183 = 0.0817 ← Color. Red ← Yes، Blue ← No، Green ← Flavor (Grape Yes، Cherry No).",
 body:`${T_ED}
 <ol><li>$H(S) = -\\frac36\\log_2\\frac36 - \\frac36\\log_2\\frac36 = 1$</li>
 <li>Color: Red 0، Green 1، Blue 0 ← weighted $= \\frac26 \\cdot 1 = 0.3333$ ← IG = 0.6667</li>
 <li>Flavor: Grape (2Y، 1N) و Cherry (1Y، 2N) كل واحدة 0.9183 ← weighted 0.9183 ← IG = 0.0817</li>
 <li>Split on Color؛ Green لسه مختلط ← Flavor.</li></ol>
 <pre><code>Color
├── Red   → Yes
├── Blue  → No
└── Green → Flavor
            ├── Grape  → Yes
            └── Cherry → No</code></pre>
 <p><strong>طريقة الحل</strong>: Entropy(S) ← لكل attribute: entropy كل قيمة ← weighted ← gain ← أكبر gain root ← كرر في الفروع المش نقية ← ارسم.</p>`,
 example:"فرز فاكهة: اللون بيحسم الأحمر والأزرق، الأخضر بس محتاج تدوقه.",
 mistake:"نسيان رسم الشجرة النهائية، أو كتابة weighted Color = 1.",
 linkback:"ID3 من Lecture 3.",
 q:{text:"IG(Flavor) = 0.0817 معناها:",opts:["Flavor لوحده بيقلل الـ uncertainty قليل جداً","Flavor أحسن من Color","Flavor نقي","غلط"],correct:0,why:"1 − 0.9183: تقريباً مفيش تحسن."}},

{id:"p11",title:"Revision Q4: Naive Bayes (العربيات)",
 idea:"X = (Red، SUV، Domestic). Prior 0.5 / 0.5. Yes: 0.5 × 0.6 × 0.2 × 0.4 = 0.024. No: 0.5 × 0.4 × 0.6 × 0.6 = 0.072 ← No.",
 body:`<p><strong>Step 1: Prior</strong>: P(Yes) = 5/10 = 0.5، P(No) = 5/10 = 0.5.</p>
 <p><strong>Step 2: Likelihood</strong>:</p>${T_CAR}
 <p><strong>Step 3: Posterior scores</strong>:</p>
 $$P(\\text{Yes}|X) \\propto 0.5 \\times 0.6 \\times 0.2 \\times 0.4 = 0.024$$
 $$P(\\text{No}|X) \\propto 0.5 \\times 0.4 \\times 0.6 \\times 0.6 = 0.072$$
 <p>P(No|X) &gt; P(Yes|X) ← <strong>No</strong>.</p>
 <p><strong>طريقة الحل</strong>: prior لكل class ← جدول likelihood للقيم المطلوبة بس ← اضرب ← قارن.</p>`,
 example:"شركة تأمين: الأحمر بيرفع الخطر شوية، بس SUV و Domestic بيقللوه أكتر.",
 mistake:"الوقوف عند feature واحدة، أو القسمة على 10 بدل 5 في الـ likelihood.",
 linkback:"Lecture 4.",
 q:{text:"P(SUV | No):",opts:["3/5","1/5","3/10","2/5"],correct:0,why:"3 SUV من 5 No (صفوف 6، 8، 9)."}},

{id:"p12",title:"Revision Q5: Linear Regression (Gradient Descent)",
 idea:"θ0 = θ1 = 1، α = 0.01، m = 4. أخطاء −3، −4، −5، −6 (Σ = −18)، × x: Σ = −50. MSE = 86/8 = 10.75. θ0 = 1.045، θ1 = 1.125.",
 body:`${T_LR}
 <p><strong>a) MSE</strong>: $J = \\frac{1}{2m}\\sum(\\hat y - y)^2 = \\frac{9 + 16 + 25 + 36}{8} = 10.75$ <small>(الملف كاتب 86/4، والصح 86/8 = 10.75)</small></p>
 <p><strong>b) Update</strong>:</p>
 $$\\theta_0 = 1 - \\frac{0.01}{4}(-18) = 1.045 \\qquad \\theta_1 = 1 - \\frac{0.01}{4}(-50) = 1.125$$
 <p><strong>طريقة الحل</strong>: جدول (x، y، h، h − y، (h − y)x) ← J ← update الاتنين بنفس الجدول.</p>
 <p>Sheet 2 Q1 (نفس الطريقة): θ = (10، 5) ← (10.4، 7.075) ← (10.69225، 8.5075). محلولة في ${LNK("05-linear-regression","Lecture 5")}.</p>`,
 example:"زي ما تعدّل توقعاتك للمبيعات بعد ما تشوف إنك كنت أقل من الحقيقي في كل الأيام: ترفع الاتنين.",
 mistake:"إشارة الـ update: θ − (α/m)(−18) = θ + 0.045. لو غلطت الإشارة θ هتقل والـ cost هيزيد.",
 linkback:"Lecture 5.",
 q:{text:"بعد الـ update، J الجديدة هتبقى:",opts:["أقل من 10.75","أكبر","نفس القيمة","صفر"],correct:0,why:"α صغيرة، والخطوة في اتجاه الـ steepest descent."}},

{id:"p13",title:"الفخاخ المتكررة",
 idea:"أغلب الدرجات بتضيع في: الأوزان، المقامات، الإشارات، ونسيان خطوة.",
 body:`<table><tr><th>الموضوع</th><th>الفخ</th><th>الصح</th></tr>
 <tr><td>Dimensionality</td><td>عد الـ label</td><td>features بس</td></tr>
 <tr><td>Logistic regression</td><td>regression</td><td>classification</td></tr>
 <tr><td>KNN</td><td>K زوجي، من غير scaling</td><td>K فردي + Min-Max</td></tr>
 <tr><td>Precision / Recall</td><td>قلب المقامات</td><td>P: TP + FP · R: TP + FN</td></tr>
 <tr><td>Accuracy</td><td>كفاية دايماً</td><td>بتضلل مع imbalance</td></tr>
 <tr><td>Expected entropy</td><td>متوسط عادي</td><td>موزون |Sv|/|S|</td></tr>
 <tr><td>ID3</td><td>Most-Values</td><td>Max-Gain</td></tr>
 <tr><td>Gini vs Entropy (50/50)</td><td>الاتنين 1</td><td>Gini 0.5، Entropy 1</td></tr>
 <tr><td>Random Forest</td><td>classification بس</td><td>vote أو average</td></tr>
 <tr><td>Bootstrapping</td><td>من غير تكرار</td><td>with replacement</td></tr>
 <tr><td>NB likelihood</td><td>÷ كل الصفوف</td><td>÷ عدد الـ class</td></tr>
 <tr><td>NB</td><td>نسيان الـ prior</td><td>P(C) × Π</td></tr>
 <tr><td>Laplace</td><td>+1 في البسط بس</td><td>المقام + عدد القيم</td></tr>
 <tr><td>Cost J</td><td>÷ m</td><td>÷ 2m</td></tr>
 <tr><td>θ1 update</td><td>Σ(h − y)</td><td>Σ(h − y)·x</td></tr>
 <tr><td>J بتزيد</td><td>زوّد α</td><td>قلّل α</td></tr>
 <tr><td>SGD</td><td>ناعم</td><td>noisy</td></tr></table>`,
 example:"قبل ما تسلّم أي مسألة: راجع المقام، الإشارة، والأوزان.",
 mistake:"المذاكرة من الصفحات من غير ما تحل المسائل بإيدك. المسائل الخمسة دي بتتكرر.",
 linkback:"ملخص لكل اللي فات.",
 q:{text:"في الـ expected entropy، الوزن لكل قيمة:",opts:["|Sv| / |S|","1 / عدد القيم","Entropy(Sv)","Gain"],correct:0,why:"عدد صفوف القيمة ÷ كل الصفوف."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Lecture 1: introduction to ML",
 idea:"ML = AI based on data. Classical: Rules + Data → Answers. ML: Data + Answers → Rules. Supervised (labeled: classification / regression), unsupervised (unlabeled), reinforcement (environment + reward).",
 body:`<ul><li><strong>Circles</strong>: deep learning inside ML inside AI. Data science is a separate circle overlapping them.</li>
 <li><strong>Features</strong> (x) and <strong>label</strong> (y). <span class="en">Dimensionality</span> = the number of features only (not the label).</li>
 <li><strong>Algorithm</strong> = the method; <strong>model</strong> = what training produces.</li>
 <li><strong>Supervised</strong>: training (x + y → parameters), testing (x + parameters → predicted y).</li>
 <li><strong>Classification</strong> = one category out of a fixed set. <strong>Regression</strong> = a continuous number. (Logistic regression sits under classification despite its name.)</li>
 <li><strong>Unsupervised</strong>: no labels; groups similar items (clustering).</li>
 <li><strong>Reinforcement</strong>: no dataset; the model acts in an environment and receives reward or penalty.</li>
 <li><strong>ML vs DL</strong>: in ML you extract features by hand; in DL the network extracts them.</li></ul>
 <p>Lecture page: ${LNK("01-introduction","Lecture 1")}</p>`,
 example:"Predicting a flat's price = regression. Predicting \"will they repay the loan\" = classification. Grouping customers without labels = unsupervised. A robot learning to walk by trial = reinforcement.",
 mistake:"Counting the label in the dimensionality, or putting logistic regression under regression. Both are exam traps.",
 linkback:"The base for everything after: every algorithm in the course sits on this map.",
 q:{text:"A dataset has 6 feature columns and one label column. Dimensionality:",opts:["6","7","1","5"],correct:0,why:"Dimensionality = number of features only."}},

{id:"p2",title:"Lab 1: preparing the data",
 idea:"Missing → dropna or impute (mean for normal, median for skewed/ordinal, mode for categorical). Duplicates → drop_duplicates. 1D outliers → IQR or Z-score (|z| > 3). Multi-D → Isolation Forest, or LOF / DBSCAN with clusters.",
 body:`<table><tr><th>Problem</th><th>Detect</th><th>Treat</th></tr>
 <tr><td>Missing</td><td><code>df.isna().sum()</code></td><td><code>dropna</code> or <code>fillna</code> / <code>SimpleImputer</code></td></tr>
 <tr><td>Duplicates</td><td><code>df.duplicated().sum()</code></td><td><code>df.drop_duplicates()</code></td></tr>
 <tr><td>Impossible values</td><td><code>df.describe().T</code></td><td>Outlier treatment</td></tr>
 <tr><td>Outliers (1D)</td><td>IQR: outside [Q1 − 1.5·IQR, Q3 + 1.5·IQR]; Z-score |z| > 3</td><td>Remove, transform, impute, ignore, cap</td></tr></table>
 <ul><li><strong>Mean</strong>: continuous normal, outlier-sensitive. <strong>Median</strong>: robust, for skewed and ordinal. <strong>Mode</strong>: categorical.</li>
 <li>Median: odd n → element (n+1)/2; even → mean of n/2 and n/2+1. Right-skewed: mode &lt; median &lt; mean.</li>
 <li>Transformations: log, sqrt, Box-Cox (positive only), Yeo-Johnson (zero and negatives).</li>
 <li><code>read_csv(..., delimiter=';')</code> when columns are separated by ;.</li></ul>
 <p>Lab page: ${LNK("lab01-data-foundations","Lab 1")}</p>`,
 example:"A blood-pressure value of 16020 is medically impossible: an outlier or an entry error. describe reveals it even when info shows nothing missing.",
 mistake:"Imputing with the mean in a column full of outliers. The median is safer.",
 linkback:"The preprocessing step of the pipeline (Lectures 1 and 2).",
 q:{text:"A categorical column (governorate) has missing values. Impute with:",opts:["Mode","Mean","Median","Z-score"],correct:0,why:"Mode (most_frequent) for categorical."}},

{id:"p3",title:"Lecture 2 + Lab 2: KNN",
 idea:"KNN: non-parametric, instance-based, lazy. Choose K → compute distances → nearest K → majority vote (classification) or average (regression). Odd K; larger → smoother boundaries. Needs normalisation.",
 body:`<ul><li><strong>Euclidean</strong> $\\sqrt{\\sum(x-y)^2}$, <strong>Manhattan</strong> $\\sum|x-y|$, <strong>Minkowski</strong> $(\\sum|x-y|^q)^{1/q}$ (q=1 Manhattan, q=2 Euclidean, ∞ Chebyshev = max), <strong>Hamming</strong> for categorical.</li>
 <li><strong>Choosing K</strong>: experimentally; start at 1, add 2, keep the lowest test error. K = 1 is jagged (overfitting); larger K is smoother.</li>
 <li><strong>Min-max</strong>: $X_s = (X - \\min)/(\\max - \\min)$.</li>
 <li><strong>Overfitting</strong> = memorising training data and noise. <strong>Underfitting</strong> = not learning enough.</li>
 <li><strong>Features</strong>: numerical (continuous / discrete), categorical (nominal / ordinal), text, image, time-series.</li>
 <li><strong>sklearn</strong>: <code>KNeighborsClassifier(n_neighbors=5, weights='uniform', p=2, metric='minkowski')</code>; <code>score</code> = accuracy for a classifier, R² for a regressor.</li></ul>
 <p>Pages: ${LNK("02-knn-evaluation","Lecture 2")} · ${LNK("lab02-knn","Lab 2")}</p>`,
 example:"Valuing a new flat from the 3 most similar flats on the same street: their average price = KNN regression.",
 mistake:"KNN without normalisation: a feature in the thousands (salary) drowns out one with a small range (age).",
 linkback:"The first supervised algorithm in the course.",
 q:{text:"Minkowski with p = 1:",opts:["Manhattan","Euclidean","Chebyshev","Hamming"],correct:0,why:"Σ|x − y|."}},

{id:"p4",title:"Model evaluation",
 idea:"Accuracy = (TP + TN)/total, misleading with imbalance. Precision = TP/(TP + FP). Recall = TP/(TP + FN). F1 = 2PR/(P + R). Macro-F1 = mean of per-class F1.",
 body:`<table dir="ltr"><tr><th>Metric</th><th>Formula</th><th>Question it answers</th></tr>
 <tr><td>Accuracy</td><td>(TP + TN) / total</td><td>How many are right overall?</td></tr>
 <tr><td>Precision</td><td>TP / (TP + FP)</td><td>Of predicted positives, how many are real?</td></tr>
 <tr><td>Recall</td><td>TP / (TP + FN)</td><td>Of real positives, how many were found?</td></tr>
 <tr><td>F1</td><td>2PR / (P + R)</td><td>Balance of P and R (harmonic mean)</td></tr>
 <tr><td>Macro-F1</td><td>mean of per-class F1</td><td>Multi-class summary</td></tr></table>
 <ul><li><strong>FP</strong>: said positive, was negative. <strong>FN</strong>: said negative, was positive.</li>
 <li>In disease screening FN is worse (a sick patient called healthy). In spam filtering FP is worse (an important email sent to spam).</li></ul>`,
 example:"Cancer screening: a model that says \"healthy\" to everyone scores 99% accuracy if only 1% are sick, but recall = 0. That is why accuracy alone misleads.",
 mistake:"Swapping precision and recall. Precision's denominator is what the model called positive (TP + FP); recall's is the real positives (TP + FN).",
 linkback:"Applies to any classifier: KNN, tree, Naive Bayes.",
 q:{text:"TP = 40, FP = 10, FN = 40. Recall:",opts:["0.5","0.8","0.44","0.2"],correct:0,why:"40/(40 + 40). 0.8 is precision."}},

{id:"p5",title:"Lecture 3 + Lab 3: decision trees and random forest",
 idea:"Entropy = −Σ p log₂ p. Gain = Entropy(S) − Σ |Sv|/|S| Entropy(Sv); ID3 picks the largest gain. Gini = 1 − Σ p² (CART). Random forest = bagging over trees: vote or average.",
 body:`<ul><li>Non-parametric, divide-and-conquer, greedy top-down recursive. Root / internal / leaf.</li>
 <li>Choice methods: random, least-values, most-values, <strong>max-gain (ID3)</strong>.</li>
 <li>Entropy: pure = 0, 50/50 = 1, 9/5 = 0.940, 3/2 = 0.971, 2/1 = 0.918, 3/1 = 0.811.</li>
 <li>Play Tennis: Outlook 0.246 &gt; Humidity 0.151 &gt; Wind 0.048 &gt; Temp 0.029. Sunny → Humidity, Overcast → Yes, Rain → Wind.</li>
 <li>Gini (CART, sklearn default): pure 0, 50/50 = 0.5, 9/5 = 0.459.</li>
 <li><strong>Limitations</strong>: overfitting, instability, bias toward many levels, greedy (local optima), lack of smoothness.</li>
 <li><strong>Bagging</strong>: bootstrap with replacement + independent models + vote/average. <strong>Boosting</strong>: sequential (AdaBoost, XGBoost).</li>
 <li><strong>sklearn</strong>: classifier criterion gini / entropy / log_loss; regressor squared_error (default) / friedman_mse / absolute_error / poisson. LabelEncoder is alphabetical.</li></ul>
 <p>Pages: ${LNK("03-decision-trees","Lecture 3")} · ${LNK("lab03-decision-trees","Lab 3")}</p>`,
 example:"A random forest is like \"ask the audience\": each tree can be wrong, but the majority is usually right.",
 mistake:"A plain average instead of the weighted one in expected entropy, or reusing root gains inside a branch.",
 linkback:"Overfitting from Lecture 2 is the tree's biggest weakness; random forest is the fix.",
 q:{text:"A random forest for regression combines by:",opts:["Average","Majority vote","Max","The first tree"],correct:0,why:"Regression → average."}},

{id:"p6",title:"Lecture 4: Naive Bayes",
 idea:"P(C|X) = P(X|C) P(C) / P(X). Drop P(X) and assume independent features: pick argmax P(C) × Π P(xᵢ|C). Likelihood = count of the value with the class ÷ class count. Zero → Laplace (+1).",
 body:`<ul><li>Supervised, probabilistic, multi-class, simple and fast, needs less data, overfits less.</li>
 <li>Posterior $P(C|X)$, likelihood $P(X|C)$, prior $P(C)$.</li>
 <li><strong>MAP</strong>: $\\hat C = \\arg\\max_i P(C_i)\\prod_k P(x_k|C_i)$.</li>
 <li>Play Tennis x = (Sunny, Cool, High, Strong): Yes 0.0053, No 0.0206 → No.</li>
 <li>Animals (Cow, Medium, Black): Yes 0.0200, No 0.0079 → Yes.</li>
 <li>Laplace: low 0/1000 → 1/1003; denominator + number of values.</li></ul>
 <p>Lecture page: ${LNK("04-naive-bayes","Lecture 4")}</p>`,
 example:"A spam filter multiplies each word's probability instead of looking for the exact same email in the data.",
 mistake:"Dividing by all rows instead of the class count (2/14 instead of 2/9), or forgetting the prior.",
 linkback:"A third classifier after KNN and trees, but one that outputs probabilities.",
 q:{text:"In Naive Bayes, P(X) is dropped because:",opts:["It is the same for every class","It equals 1","It equals 0","It is the prior"],correct:0,why:"Same denominator; it does not change the argmax."}},

{id:"p7",title:"Lecture 5: linear regression and gradient descent",
 idea:"hθ = θ0 + θ1x. J = (1/2m) Σ(h − y)². GD: θ0 −= (α/m)Σ(h − y), θ1 −= (α/m)Σ(h − y)x, together. α too large → overshoot; too small → slow (default 0.01).",
 body:`<ul><li>Dependent (y) and independent (x). Univariate = one feature.</li>
 <li>J(θ1) on (1,1)(2,2)(3,3): J(0) ≈ 2.3, J(0.5) ≈ 0.58, J(1) = 0. J is a convex bowl.</li>
 <li>Positive slope → θ decreases; negative → θ increases. Simultaneous update.</li>
 <li>J rising over iterations → decrease α. Common: 0.001, 0.003, 0.01, 0.03, 0.1, 0.3.</li>
 <li>Batch (update per epoch), SGD (per example, noisy, can escape local minima), mini-batch (32, 64, 128, 256; most common in DL).</li>
 <li>Multivariate: hθ = θᵀx (x0 = 1). Feature scaling to −1..1 (not x0).</li>
 <li>Matrix: [1 x] × [θ0; θ1] = predictions. h = −7 + 3x on 21, 31, 45, 11 → 56, 86, 128, 26.</li></ul>
 <p>Lecture page: ${LNK("05-linear-regression","Lecture 5")}</p>`,
 example:"Adjusting shower temperature: if it's too hot you turn toward cold, and how far you turn is α.",
 mistake:"Dividing by m instead of 2m in J, or forgetting × x in the θ1 update.",
 linkback:"The first regression model with an equation; the KNN and tree regressors had none.",
 q:{text:"dJ/dθ1 is positive. θ1:",opts:["Decreases","Increases","Stays","Becomes zero"],correct:0,why:"θ1 − α(+)."}},

{id:"p8",title:"Revision Q1: KNN (attendance and assignment)",
 idea:"S = (78, 7). Distances: 8.062, 2.236, 12.166, 3.000, 7.071. K = 1 → nearest (2.236) = B. K = 3 → 2.236 B, 3.000 B, 7.071 A → B.",
 body:`<p><span class="qt">Consider the following 5 students rated on two parameters: Attendance (%) and Assignment Score (/10). A new student S has: Attendance = 78, Assignment Score = 7.</span></p>${T_Q1}
 <p><strong>i) K = 1</strong>: the nearest is (80, 8) at 2.236 → <strong>grade B</strong>.</p>
 <p><strong>ii) K = 3</strong>: nearest 2.236 (B), 3.000 (B), 7.071 (A) → 2 B vs 1 A → <strong>grade B</strong>.</p>
 <p><strong>Method</strong>: (1) distance to every row, (2) sort, (3) take the first K, (4) majority vote.</p>`,
 example:"Asking the 3 classmates closest to your level what grade they got, to guess yours.",
 mistake:"Forgetting the square root, or taking K rows without sorting. Note: no normalisation here because the question doesn't ask for it, but attendance (larger range) dominates.",
 linkback:"The KNN steps from Lecture 2 (p3 here).",
 q:{text:"With K = 5 on the same data:",opts:["B (3 B vs 2 A)","A","Tie","Impossible"],correct:0,why:"All five: B, B, A, B, A → 3 B."}},

{id:"p9",title:"Revision Q2: confusion matrix",
 idea:"TP = 105, FP = 15, TN = 55, FN = 10. Accuracy = 160/185 = 0.8649. Precision = 105/120 = 0.875. Recall = 105/115 = 0.913. F1 ≈ 0.894.",
 body:`${CM}
 $$\\text{Accuracy} = \\frac{105 + 55}{185} = 0.8649 \\qquad \\text{Precision} = \\frac{105}{120} = 0.875$$
 $$\\text{Recall} = \\frac{105}{115} = 0.913 \\qquad F1 = \\frac{2 \\times 0.875 \\times 0.913}{0.875 + 0.913} \\approx 0.894$$
 <p><small>The revision file writes F1 = 0.896; with unrounded values it is 0.8936. Either comes from the same method.</small></p>
 <p><strong>Method</strong>: identify the positive class (yes), read TP/FP/TN/FN from the table, apply the formulas.</p>`,
 example:"Rating airport security: precision = of the people stopped, how many really carried something; recall = of everyone carrying something, how many were caught.",
 mistake:"Reading the table the wrong way round (rows as predicted instead of actual). Read the row and column headings first.",
 linkback:"The formulas from p4.",
 q:{text:"Same table, specificity = TN/(TN + FP) (extra, not on the slides):",opts:["0.786","0.846","0.913","0.5"],correct:0,why:"55/70 = 0.786."}},

{id:"p10",title:"Revision Q3: decision tree (edibility)",
 idea:"H(S) = 1. IG(Color) = 1 − 0.3333 = 0.6667. IG(Flavor) = 1 − 0.9183 = 0.0817 → Color. Red → Yes, Blue → No, Green → Flavor (Grape Yes, Cherry No).",
 body:`${T_ED}
 <ol><li>$H(S) = -\\frac36\\log_2\\frac36 - \\frac36\\log_2\\frac36 = 1$</li>
 <li>Color: Red 0, Green 1, Blue 0 → weighted $= \\frac26 \\cdot 1 = 0.3333$ → IG = 0.6667</li>
 <li>Flavor: Grape (2Y, 1N) and Cherry (1Y, 2N), each 0.9183 → weighted 0.9183 → IG = 0.0817</li>
 <li>Split on Color; Green is still mixed → Flavor.</li></ol>
 <pre><code>Color
├── Red   → Yes
├── Blue  → No
└── Green → Flavor
            ├── Grape  → Yes
            └── Cherry → No</code></pre>
 <p><strong>Method</strong>: Entropy(S) → for each attribute: entropy per value → weighted → gain → largest gain is the root → repeat in impure branches → draw.</p>`,
 example:"Sorting fruit: the colour settles red and blue; only green needs tasting.",
 mistake:"Not drawing the final tree, or writing weighted Color = 1.",
 linkback:"ID3 from Lecture 3.",
 q:{text:"IG(Flavor) = 0.0817 means:",opts:["Flavor alone barely reduces uncertainty","Flavor is better than Color","Flavor is pure","An error"],correct:0,why:"1 − 0.9183: almost no improvement."}},

{id:"p11",title:"Revision Q4: Naive Bayes (cars)",
 idea:"X = (Red, SUV, Domestic). Priors 0.5 / 0.5. Yes: 0.5 × 0.6 × 0.2 × 0.4 = 0.024. No: 0.5 × 0.4 × 0.6 × 0.6 = 0.072 → No.",
 body:`<p><strong>Step 1: prior</strong>: P(Yes) = 5/10 = 0.5, P(No) = 5/10 = 0.5.</p>
 <p><strong>Step 2: likelihood</strong>:</p>${T_CAR}
 <p><strong>Step 3: posterior scores</strong>:</p>
 $$P(\\text{Yes}|X) \\propto 0.5 \\times 0.6 \\times 0.2 \\times 0.4 = 0.024$$
 $$P(\\text{No}|X) \\propto 0.5 \\times 0.4 \\times 0.6 \\times 0.6 = 0.072$$
 <p>P(No|X) &gt; P(Yes|X) → <strong>No</strong>.</p>
 <p><strong>Method</strong>: prior per class → likelihood table for the requested values only → multiply → compare.</p>`,
 example:"An insurer: red raises the risk a little, but SUV and domestic lower it more.",
 mistake:"Stopping at one feature, or dividing by 10 instead of 5 in the likelihood.",
 linkback:"Lecture 4.",
 q:{text:"P(SUV | No):",opts:["3/5","1/5","3/10","2/5"],correct:0,why:"3 SUVs among the 5 No rows (6, 8, 9)."}},

{id:"p12",title:"Revision Q5: linear regression (gradient descent)",
 idea:"θ0 = θ1 = 1, α = 0.01, m = 4. Errors −3, −4, −5, −6 (Σ = −18); times x: Σ = −50. MSE = 86/8 = 10.75. θ0 = 1.045, θ1 = 1.125.",
 body:`${T_LR}
 <p><strong>a) MSE</strong>: $J = \\frac{1}{2m}\\sum(\\hat y - y)^2 = \\frac{9 + 16 + 25 + 36}{8} = 10.75$ <small>(the file writes 86/4; correct is 86/8 = 10.75)</small></p>
 <p><strong>b) Update</strong>:</p>
 $$\\theta_0 = 1 - \\frac{0.01}{4}(-18) = 1.045 \\qquad \\theta_1 = 1 - \\frac{0.01}{4}(-50) = 1.125$$
 <p><strong>Method</strong>: table (x, y, h, h − y, (h − y)x) → J → update both from the same table.</p>
 <p>Sheet 2 Q1 (same method): θ = (10, 5) → (10.4, 7.075) → (10.69225, 8.5075). Worked in ${LNK("05-linear-regression","Lecture 5")}.</p>`,
 example:"Adjusting your sales forecast after seeing you were below the real value every day: raise both.",
 mistake:"The update's sign: θ − (α/m)(−18) = θ + 0.045. Get the sign wrong and θ drops while the cost rises.",
 linkback:"Lecture 5.",
 q:{text:"After the update, the new J will be:",opts:["Lower than 10.75","Higher","The same","Zero"],correct:0,why:"α is small and the step goes in the steepest-descent direction."}},

{id:"p13",title:"The recurring traps",
 idea:"Most marks are lost on weights, denominators, signs and skipped steps.",
 body:`<table><tr><th>Topic</th><th>Trap</th><th>Correct</th></tr>
 <tr><td>Dimensionality</td><td>counting the label</td><td>features only</td></tr>
 <tr><td>Logistic regression</td><td>regression</td><td>classification</td></tr>
 <tr><td>KNN</td><td>even K, no scaling</td><td>odd K + min-max</td></tr>
 <tr><td>Precision / recall</td><td>swapped denominators</td><td>P: TP + FP · R: TP + FN</td></tr>
 <tr><td>Accuracy</td><td>always enough</td><td>misleads with imbalance</td></tr>
 <tr><td>Expected entropy</td><td>plain average</td><td>weighted by |Sv|/|S|</td></tr>
 <tr><td>ID3</td><td>most-values</td><td>max-gain</td></tr>
 <tr><td>Gini vs entropy (50/50)</td><td>both 1</td><td>Gini 0.5, entropy 1</td></tr>
 <tr><td>Random forest</td><td>classification only</td><td>vote or average</td></tr>
 <tr><td>Bootstrapping</td><td>without repetition</td><td>with replacement</td></tr>
 <tr><td>NB likelihood</td><td>÷ all rows</td><td>÷ class count</td></tr>
 <tr><td>NB</td><td>forgetting the prior</td><td>P(C) × Π</td></tr>
 <tr><td>Laplace</td><td>+1 on top only</td><td>denominator + number of values</td></tr>
 <tr><td>Cost J</td><td>÷ m</td><td>÷ 2m</td></tr>
 <tr><td>θ1 update</td><td>Σ(h − y)</td><td>Σ(h − y)·x</td></tr>
 <tr><td>J rising</td><td>increase α</td><td>decrease α</td></tr>
 <tr><td>SGD</td><td>smooth</td><td>noisy</td></tr></table>`,
 example:"Before handing in any problem: check the denominator, the sign and the weights.",
 mistake:"Studying from the pages without solving the problems by hand. These five problem types keep coming back.",
 linkback:"A summary of everything above.",
 q:{text:"In expected entropy, the weight of each value is:",opts:["|Sv| / |S|","1 / number of values","Entropy(Sv)","Gain"],correct:0,why:"Rows with that value ÷ all rows."}}
];

const LECTURE={
key:"machine-learning/r01",
kind:"review",
title:"Machine Learning - Midterm Review",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:1,
math:true,
meta:{
 ar:{title:"مراجعة الميدترم · Machine Learning",sub:"Lectures 1-5 و Labs 1-3 · المسائل الخمسة محلولة · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المسائل من ملف <span class="en">Midterm Revision</span>، والملخصات من صفحات المحاضرات واللابات.'},
 en:{title:"Machine Learning · Midterm Review",sub:"Lectures 1-5 and Labs 1-3 · all five revision problems solved · study guide",
     foot:'Problems from the <span class="en">Midterm Revision</span> file; summaries from the lecture and lab pages.'}
},
parts:{ar:AR,en:EN},
drills:{},
final:{
ar:[
 {text:"Data + Answers ← Rules ده:",opts:["Machine Learning","Classical programming","Reinforcement","Clustering"],correct:0,part:"p1",why:"ML بيطلّع القواعد."},
 {text:"عمود فيه outliers كتير وفيه missing (رقمي):",opts:["Median","Mean","Mode","dropna دايماً"],correct:0,part:"p2",why:"robust."},
 {text:"|z| = 3.5 لقيمة:",opts:["Outlier","طبيعية","missing","duplicate"],correct:0,part:"p2",why:"|z| > 3."},
 {text:"KNN بـ K = 1:",opts:["حدود متعرجة / overfitting","حدود ناعمة جداً","underfitting","مفيش حدود"],correct:0,part:"p3",why:"كل نقطة جيرانها لوحدها."},
 {text:"Precision = 0.5، Recall = 1. F1:",opts:["0.667","0.75","0.5","1"],correct:0,part:"p4",why:"2 × 0.5 / 1.5."},
 {text:"Entropy لـ 3 Yes و 1 No:",opts:["0.811","0.918","1","0.375"],correct:0,part:"p5",why:"0.375 ده Gini."},
 {text:"Bagging:",opts:["bootstrap with replacement + موديلات independent","sequential تصحيح الأخطاء","شجرة واحدة","بدون sampling"],correct:0,part:"p5",why:"Boosting هو الـ sequential."},
 {text:"في Naive Bayes، P(Sunny | Yes) في Play Tennis:",opts:["2/9","2/14","3/5","5/14"],correct:0,part:"p6",why:"÷ عدد Yes (9)."},
 {text:"J(θ) بتزيد مع الـ iterations:",opts:["α كبير، قلّله","α صغير","converged","زوّد features"],correct:0,part:"p7",why:"overshoot."},
 {text:"Revision Q1 بـ K = 3:",opts:["B","A","تعادل","C"],correct:0,part:"p8",why:"B، B، A."},
 {text:"Revision Q2: Recall:",opts:["0.913","0.875","0.8649","0.786"],correct:0,part:"p9",why:"105/115."},
 {text:"Revision Q3: الـ root:",opts:["Color","Flavor","Edible","Green"],correct:0,part:"p10",why:"IG 0.6667 > 0.0817."},
 {text:"Revision Q4: P(Yes | X) ∝",opts:["0.024","0.072","0.12","0.5"],correct:0,part:"p11",why:"0.5 × 0.6 × 0.2 × 0.4."},
 {text:"Revision Q5: θ1 الجديدة:",opts:["1.125","1.045","0.875","1.5"],correct:0,part:"p12",why:"1 + 0.0025 × 50."},
 {text:"Laplace على 0/1000 بـ 3 قيم:",opts:["1/1003","1/1001","0","1/1000"],correct:0,part:"p13",why:"المقام + 3."}],
en:[
 {text:"Data + Answers → Rules is:",opts:["Machine learning","Classical programming","Reinforcement","Clustering"],correct:0,part:"p1",why:"ML produces the rules."},
 {text:"A numeric column with many outliers and missing values:",opts:["Median","Mean","Mode","Always dropna"],correct:0,part:"p2",why:"Robust."},
 {text:"A value with |z| = 3.5:",opts:["Outlier","Normal","Missing","Duplicate"],correct:0,part:"p2",why:"|z| > 3."},
 {text:"KNN with K = 1:",opts:["Jagged boundary / overfitting","Very smooth boundary","Underfitting","No boundary"],correct:0,part:"p3",why:"Each point is its own neighbourhood."},
 {text:"Precision = 0.5, recall = 1. F1:",opts:["0.667","0.75","0.5","1"],correct:0,part:"p4",why:"2 × 0.5 / 1.5."},
 {text:"Entropy of 3 Yes and 1 No:",opts:["0.811","0.918","1","0.375"],correct:0,part:"p5",why:"0.375 is the Gini."},
 {text:"Bagging is:",opts:["Bootstrap with replacement + independent models","Sequential error correction","A single tree","No sampling"],correct:0,part:"p5",why:"Boosting is the sequential one."},
 {text:"In Naive Bayes, P(Sunny | Yes) in Play Tennis:",opts:["2/9","2/14","3/5","5/14"],correct:0,part:"p6",why:"÷ number of Yes (9)."},
 {text:"J(θ) increases over iterations:",opts:["α too large, decrease it","α too small","Converged","Add features"],correct:0,part:"p7",why:"Overshoot."},
 {text:"Revision Q1 with K = 3:",opts:["B","A","Tie","C"],correct:0,part:"p8",why:"B, B, A."},
 {text:"Revision Q2: recall:",opts:["0.913","0.875","0.8649","0.786"],correct:0,part:"p9",why:"105/115."},
 {text:"Revision Q3: the root:",opts:["Color","Flavor","Edible","Green"],correct:0,part:"p10",why:"IG 0.6667 > 0.0817."},
 {text:"Revision Q4: P(Yes | X) ∝",opts:["0.024","0.072","0.12","0.5"],correct:0,part:"p11",why:"0.5 × 0.6 × 0.2 × 0.4."},
 {text:"Revision Q5: the new θ1:",opts:["1.125","1.045","0.875","1.5"],correct:0,part:"p12",why:"1 + 0.0025 × 50."},
 {text:"Laplace on 0/1000 with 3 values:",opts:["1/1003","1/1001","0","1/1000"],correct:0,part:"p13",why:"Denominator + 3."}]
},
keyPoints:{
ar:[
 "Supervised: classification (فئة) / regression (رقم). Unsupervised: clustering. Reinforcement: reward.",
 "Missing: mean (normal)، median (skewed)، mode (categorical). Outliers: IQR (1.5) أو |z| > 3.",
 "KNN: مسافة ← أقرب K ← vote/average. K فردي، Min-Max. Minkowski p: 1 Manhattan، 2 Euclidean.",
 "P = TP/(TP+FP)، R = TP/(TP+FN)، F1 = 2PR/(P+R). Revision: 0.8649، 0.875، 0.913، 0.894.",
 "Entropy −Σ p log₂ p، Gain = Entropy(S) − weighted. Gini 1 − Σ p². Edibility: Color root.",
 "NB: argmax P(C) Π P(xᵢ|C). العربيات: 0.024 Yes vs 0.072 No ← No. Laplace +1.",
 "LR: J = Σ(h−y)²/2m، θ0 −= αΣ(h−y)/m، θ1 −= αΣ(h−y)x/m. Revision: 10.75 ← 1.045، 1.125."],
en:[
 "Supervised: classification (category) / regression (number). Unsupervised: clustering. Reinforcement: reward.",
 "Missing: mean (normal), median (skewed), mode (categorical). Outliers: IQR (1.5) or |z| > 3.",
 "KNN: distance → nearest K → vote/average. Odd K, min-max. Minkowski p: 1 Manhattan, 2 Euclidean.",
 "P = TP/(TP+FP), R = TP/(TP+FN), F1 = 2PR/(P+R). Revision: 0.8649, 0.875, 0.913, 0.894.",
 "Entropy −Σ p log₂ p, Gain = Entropy(S) − weighted. Gini 1 − Σ p². Edibility: Color at the root.",
 "NB: argmax P(C) Π P(xᵢ|C). Cars: 0.024 Yes vs 0.072 No → No. Laplace +1.",
 "LR: J = Σ(h−y)²/2m, θ0 −= αΣ(h−y)/m, θ1 −= αΣ(h−y)x/m. Revision: 10.75 → 1.045, 1.125."]
},
glossary:[],
tables:[
 {title:{ar:"خريطة الـ algorithms",en:"Algorithm map"},head:{ar:["Algorithm","النوع","الناتج","الفكرة"],en:["Algorithm","Type","Output","Key idea"]},en:[0],
  rows:[["KNN","Supervised, lazy",{ar:"vote / average",en:"vote / average"},"K nearest"],["Decision Tree","Supervised",{ar:"class / average الـ leaf",en:"class / leaf average"},"max gain / min Gini"],["Random Forest","Ensemble (bagging)","vote / average","bootstrap trees"],["Naive Bayes","Probabilistic","max posterior","P(C) Π P(x|C)"],["Linear Regression","Regression",{ar:"رقم",en:"number"},"min J by GD"]]}
]
};
