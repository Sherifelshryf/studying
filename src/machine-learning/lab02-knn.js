/* Machine Learning · Lab 2 · K Nearest Neighbours with scikit-learn
   Source: "Lecture 2/KNN lab 2.pptx" (33 slides, content is screenshots; read from the rendered slides). */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;

const C_CLF_LIB=`import pandas as pd
import numpy as np
# Dataset
from sklearn.datasets import load_iris
# KNN Model
from sklearn.neighbors import KNeighborsClassifier
# Data Splitting
from sklearn.model_selection import train_test_split`;
const C_CLF_SPLIT=`# Split Data
Load_iris = load_iris()
x = Load_iris.data
y = Load_iris.target
x.shape          # (150, 4)

x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.3,
                                                    shuffle=True, random_state=44)`;
const C_CLF_TRAIN=`# Train
KNeighborsClassifierModel = KNeighborsClassifier(n_neighbors=5, weights='uniform', algorithm='auto')
KNeighborsClassifierModel.fit(x_train, y_train)

print(f'Train Score = {KNeighborsClassifierModel.score(x_train, y_train)}')
print(f'Test Score  = {KNeighborsClassifierModel.score(x_test, y_test)}')
# Train Score = 0.9714285714285714
# Test Score  = 0.9777777777777777`;
const C_DOC_CLF=`class sklearn.neighbors.KNeighborsClassifier(n_neighbors=5, *, weights='uniform',
      algorithm='auto', leaf_size=30, p=2, metric='minkowski', metric_params=None, n_jobs=None)`;
const C_REG_LIB=`from sklearn.datasets import fetch_california_housing
from sklearn.neighbors import KNeighborsRegressor
from sklearn.model_selection import train_test_split`;
const C_REG=`california_housing = fetch_california_housing()
x = california_housing.data      # shape (20640, 8)
y = california_housing.target    # array([4.526, 3.585, 3.521, ..., 0.923, 0.847, 0.894])
x_train, x_test, y_train, y_test = train_test_split(x, y, test_size=0.3,
                                                    shuffle=True, random_state=44)

KNeighborsRegressorModel = KNeighborsRegressor(n_neighbors=5, weights='uniform', algorithm='auto')
KNeighborsRegressorModel.fit(x_train, y_train)
# Train Score = 0.43547626764116365
# Test Score  = 0.1455410638680451`;
const C_UNS=`from sklearn.datasets import load_iris
from sklearn.neighbors import NearestNeighbors
from sklearn.model_selection import train_test_split

iris = load_iris()
X = iris.data                     # no labels used
x_train, x_test = train_test_split(X, test_size=0.3, shuffle=True, random_state=44)

# Train Nearest Neighbors (Unsupervised KNN)
NearestNeighborsModel = NearestNeighbors(n_neighbors=5, algorithm='auto')
NearestNeighborsModel.fit(x_train)

distances, indices = NearestNeighborsModel.kneighbors(x_test[:5])
print("Indices of Neighbors:\\n", indices)
print("Distances to Neighbors:\\n", distances)`;
const C_UNS_OUT=`Indices of Neighbors:
 [[  2  98  90  39   7]
  [ 54  92   8  64  37]
  [ 44  26  17  13  68]
  [101  36  81  97  96]
  [ 10  80   2  39  90]]
Distances to Neighbors:
 [[0.24494897 0.3        0.31622777 0.4        0.43588989]
  [0.1        0.17320508 0.17320508 0.17320508 0.2       ]
  ...`;

const T_DIST=`<table><tr><th>Distance</th><th>Formula</th><th>Shape of "distance = 1"</th></tr>
<tr><td><strong>Minkowski</strong></td><td>$D(x,y) = \\left(\\sum_{i=1}^{n}|x_i - y_i|^p\\right)^{1/p}$</td><td>p = 3: rounded square</td></tr>
<tr><td><strong>Manhattan</strong> (p = 1)</td><td>$D_m = \\sum_{i=1}^{n}|p_i - q_i|$</td><td>diamond</td></tr>
<tr><td><strong>Euclidean</strong> (p = 2)</td><td>$D_e = \\left(\\sum_{i=1}^{n}(p_i - q_i)^2\\right)^{1/2}$</td><td>circle</td></tr>
<tr><td><strong>Chebyshev</strong> (p → ∞)</td><td>$D = \\max_{i=1}^{n}|x_i - y_i|$</td><td>square</td></tr></table>`;
const SVG_SHAPES=`<svg viewBox="0 0 440 130" width="100%" style="max-width:480px" role="img" aria-label="Unit circles for Manhattan, Euclidean, Minkowski p=3, Chebyshev">
<g fill="none" stroke="currentColor" stroke-width="2" font-family="system-ui" font-size="12" text-anchor="middle">
<path d="M55 15 L95 55 L55 95 L15 55 Z" stroke="#c00000"/>
<circle cx="165" cy="55" r="40" stroke="#c00000"/>
<rect x="235" y="15" width="80" height="80" rx="24" stroke="#c00000"/>
<rect x="345" y="15" width="80" height="80" stroke="#c00000"/>
<g fill="currentColor" stroke="none"><text x="55" y="120">Manhattan p=1</text><text x="165" y="120">Euclidean p=2</text><text x="275" y="120">Minkowski p=3</text><text x="385" y="120">Chebyshev p=∞</text></g>
</g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ KNN: الفكرة والخطوات",
 idea:"KNN algorithm بسيط و lazy: بيصنّف أو يتنبأ حسب التشابه (المسافة) مع الداتا الموجودة. بيشتغل في Classification و Regression و unsupervised. ٥ خطوات: اختار K (hyperparameter tuning) ← احفظ الداتا (training) ← احسب المسافات ← اختار أقرب K ← قرر (testing).",
 body:`<p>الـ <span class="en">Agenda</span>: Introduction to KNN، و KNeighborsClassifier، و KNeighborsRegressor، و Unsupervised KNN Model.</p>
 <ul><li>K-Nearest Neighbors (KNN) is a simple Machine Learning algorithm <strong>(Lazy Learning)</strong>.</li><li>It classifies or predicts values based on the <strong>similarity (distance)</strong> to existing data points.</li><li>Works for both <strong>Classification, Regression and unsupervised</strong> tasks.</li></ul>
 <h3>How KNN Works</h3>
 <table><tr><th>#</th><th>الخطوة</th><th>المرحلة</th></tr>
 <tr><td>1</td><td>Choose the value of K (number of neighbors)</td><td>Hyperparameter Tuning</td></tr>
 <tr><td>2</td><td>Save the data (features + labels)</td><td>Training Phase</td></tr>
 <tr><td>3</td><td>Calculate the distance between the new point and all existing points (Euclidean, Manhattan)</td><td>Testing Phase</td></tr>
 <tr><td>4</td><td>Select the closest K neighbors based on distance</td><td>Testing Phase</td></tr>
 <tr><td>5</td><td>Make a decision: Classification ← most common class، Regression ← average (or weighted average) of the neighbors' values</td><td>Testing Phase</td></tr></table>
 <h3>أنهي مرحلة؟</h3><div class="drill" data-drill="ph"></div>
 <p>السلايد بيرسم Class A (أزرق) و Class B (أحمر) ونجمة خضرا مجهولة، ودايرتين: k = 3 (جواها 2 أحمر و 1 أزرق ← B) و k = 6 (جواها 4 أزرق و 2 أحمر ← A). نفس النقطة بتتغير نتيجتها حسب K، وعشان كده K hyperparameter بنظبطه.</p>`,
 example:"الـ training في KNN زي إنك تحفظ دفتر عناوين الجيران وخلاص. الشغل الحقيقي بيبدأ لما ييجي حد جديد وتبدأ تقارنه بكل الناس في الدفتر.",
 mistake:"افتكار إن خطوة \"Save the data\" فيها تعلّم معادلة. الـ training في KNN هو التخزين بس، وكل الحسابات في الـ testing phase.",
 linkback:"Lecture 2 شرحت نفس الخطوات للـ classification. الـ lab بيضيف الـ regression والـ unsupervised.",
 q:{text:"في KNN regression، الـ prediction بيبقى:",opts:["أكتر class تكراراً","متوسط (أو متوسط مرجّح) قيم الجيران","أقرب جار بس","الـ median للداتا كلها"],correct:1,why:"For Regression → take the average (or weighted average) of the neighbors' values."}},

{id:"p2",title:"مقاييس المسافة وشكلها",
 idea:"Minkowski هو الصيغة العامة (Σ|x−y|^p)^(1/p). p = 1 ← Manhattan (شكل معين)، p = 2 ← Euclidean (دايرة)، p → ∞ ← Chebyshev = أكبر فرق (مربع).",
 body:`${T_DIST}
 <figure class="fig">${SVG_SHAPES}<figcaption>رسمة السلايد "Minkowski Distance Shapes for Different p": كل النقط اللي مسافتها 1 من المركز.</figcaption></figure>
 <p>ورسمة تانية بين A (1, 2) و B (6, 5): <strong>Euclidean = 5.83</strong> (الخط المايل)، <strong>Manhattan = 8</strong> (يمين 5 + فوق 3)، <strong>Chebyshev = 5</strong> (أكبر فرق: max(5, 3)).</p>
 <p>حساب: $\\sqrt{5^2 + 3^2} = \\sqrt{34} \\approx 5.83$، و $5 + 3 = 8$، و $\\max(5, 3) = 5$.</p>`,
 example:"Chebyshev زي حركة الملك في الشطرنج: يقدر يمشي خطوة في أي اتجاه حتى القطري، فعدد الخطوات = أكبر فرق بين الصف والعمود.",
 mistake:"افتكار إن Chebyshev بيجمع الفروق. ده Manhattan. Chebyshev بياخد أكبر فرق بس.",
 linkback:"Lecture 2 ذكرت Euclidean و Manhattan و Minkowski و Hamming. الـ lab بيضيف Chebyshev وشكل كل واحد.",
 q:{text:"Chebyshev بين (1, 2) و (6, 5):",opts:["8","5","5.83","3"],correct:1,why:"max(|6−1|, |5−2|) = max(5, 3) = 5."}},

{id:"p3",title:"مثال: Classification و Regression جنب بعض",
 idea:"نفس الخطوات للاتنين بـ K = 3. Classification: طالب ذاكر 4 ساعات، أقرب 3: 2 good و 1 average ← good. Regression: بيت 120 م²، أقرب 3 أسعارهم 100k و 120k و 110k ← المتوسط 110k.",
 body:`<table><tr><th>Step</th><th>Classification Example</th><th>Regression Example</th></tr>
 <tr><td>Choose K</td><td>Selected K = 3</td><td>Selected K = 3</td></tr>
 <tr><td>Save Data</td><td>Stored student table: (study hours, level: good/average)</td><td>Stored house table: (size, price)</td></tr>
 <tr><td>Distance Calculation</td><td>New student studied 4 hours → calculate distance to all other students</td><td>New house size = 120 m² → calculate distance to all other houses</td></tr>
 <tr><td>Select K Neighbors</td><td>Chose the 3 closest students</td><td>Chose the 3 closest houses</td></tr>
 <tr><td>Make Decision</td><td>Among 3 students: 2 "good" + 1 "average" → majority = "good"</td><td>Prices of 3 houses = [100k, 120k, 110k] → average = 110k → predicted price = 110k</td></tr></table>
 <p>السلايدين بيرسموا: <strong>KNN Classification (Voting)</strong>: نجمة عند (5, 4) متوصلة بـ 3 جيران (2 Class 0 أزرق و 1 Class 1 أحمر) ← Class 0. و <strong>KNN Regression (Averaging Neighbors)</strong>: نجمة عند x = 5 متوصلة بـ 3 جيران، والـ Predicted = 4.37.</p>`,
 example:"تقدير سعر شقة: سمسار يقولك \"أقرب ٣ شقق في نفس العمارة اتباعت بـ 100 و 120 و 110 ألف، يبقى شقتك حوالي 110\". ده KNN regression بالظبط.",
 mistake:"استخدام التصويت في الـ regression. مع أرقام مستمرة مفيش \"أغلبية\"؛ بناخد المتوسط.",
 linkback:"الخطوة الخامسة من How KNN Works (جزء 1).",
 q:{text:"KNN regression بـ K = 3، الجيران 200 و 260 و 230. التنبؤ:",opts:["200","230","260","690"],correct:1,why:"(200 + 260 + 230) / 3 = 230."}},

{id:"p4",title:"KNeighborsClassifier: الـ parameters",
 idea:"KNeighborsClassifier(n_neighbors=5, weights='uniform', algorithm='auto', leaf_size=30, p=2, metric='minkowski'). يعني افتراضياً K = 5 وكل الجيران ليهم نفس الوزن، والمسافة Minkowski بـ p = 2 = Euclidean.",
 body:`${PRE(C_DOC_CLF)}
 <table><tr><th>Parameter</th><th>Default</th><th>معناه</th></tr>
 <tr><td class="en">n_neighbors</td><td>5</td><td>K</td></tr>
 <tr><td class="en">weights</td><td>'uniform'</td><td>كل جار صوته واحد ('distance' يخلي الأقرب أتقل) (شرح إضافي)</td></tr>
 <tr><td class="en">algorithm</td><td>'auto'</td><td>طريقة البحث عن الجيران</td></tr>
 <tr><td class="en">p</td><td>2</td><td>أُس الـ Minkowski: 1 Manhattan، 2 Euclidean</td></tr>
 <tr><td class="en">metric</td><td>'minkowski'</td><td>نوع المسافة</td></tr></table>
 <p>جدول الـ <span class="en">Distance [Documentation]</span> في السلايد: <code>'cityblock'</code> و <code>'l1'</code> و <code>'manhattan'</code> كلهم manhattan_distances، و <code>'euclidean'</code> و <code>'l2'</code> euclidean_distances، وكمان <code>'cosine'</code> و <code>'haversine'</code> و <code>'nan_euclidean'</code>.</p>`,
 example:"weights='uniform' زي انتخابات كل واحد صوت. weights='distance' زي إن رأي جارك اللي على الباب أهم من رأي اللي آخر الشارع.",
 mistake:"افتكار إن الـ default بتاع metric هو 'euclidean' بالاسم. هو 'minkowski' مع p=2، والنتيجة واحدة.",
 linkback:"Minkowski بـ p من جزء 2.",
 q:{text:"KNeighborsClassifier() من غير parameters بيستخدم:",opts:["K = 3 و Manhattan","K = 5 و Euclidean (minkowski, p=2)","K = 1 و Chebyshev","K = 5 و Hamming"],correct:1,why:"n_neighbors=5، metric='minkowski'، p=2."}},

{id:"p5",title:"KNeighborsClassifier على Iris: split و fit و score",
 idea:"load_iris (150 صف، 4 features)، train_test_split بـ test_size=0.3 و random_state=44، fit على الـ train، و score بيرجّع الـ accuracy: Train 0.971 و Test 0.978.",
 body:`${PRE(C_CLF_LIB)}
 ${PRE(C_CLF_SPLIT)}
 ${PRE(C_CLF_TRAIN)}
 <ul><li><code>test_size=0.3</code>: 30% test و 70% train.</li><li><code>shuffle=True</code>: يخلط قبل التقسيم.</li><li><code>random_state=44</code>: نفس التقسيم كل مرة (reproducible).</li><li><code>.fit()</code>: في KNN = يخزن الداتا.</li><li><code>.score()</code>: للـ classifier بيرجّع الـ <strong>accuracy</strong>.</li></ul>
 <p>Train 0.971 و Test 0.978 متقاربين: مفيش overfitting.</p>
 <p>(لاحظ إن السلايد كاتب في الـ print كلمة <code>KNeighborsRegressorModel</code> و "Train Score" مرتين وهو classifier والسطر التاني test. ده نسخ ولصق من الـ regressor.)</p>`,
 example:"random_state زي ما تقول للي بيوزع الورق \"اخلط بنفس الطريقة كل مرة\": عشان لو صاحبك شغّل الكود يطلعله نفس الأرقام.",
 mistake:"تقييم الموديل بالـ train score بس. لازم الـ test score، وهنا الاتنين قريبين فالموديل كويس.",
 linkback:"Splitting من خطوة Preprocessing في الـ pipeline (Lecture 2 جزء 1)، والـ accuracy من جزء 10.",
 q:{text:"score() في KNeighborsClassifier بيرجّع:",opts:["MSE","Accuracy","F1","R²"],correct:1,why:"للـ classifiers، score = mean accuracy."}},

{id:"p6",title:"KNeighborsRegressor على California Housing",
 idea:"نفس الكود بس KNeighborsRegressor وداتا أسعار بيوت (20640 صف، 8 features). score هنا R² مش accuracy: Train 0.435 و Test 0.146، يعني أداء ضعيف.",
 body:`${PRE(C_REG_LIB)}
 ${PRE(C_REG)}
 <p>السلايد بيرسم <strong>KNN Regression (Averaging Neighbors)</strong>: النقطة المتوقعة 4.37 = متوسط أقرب جيرانها.</p>
 <p><strong>ليه الـ score وحش؟</strong> (شرح إضافي) <code>score()</code> في الـ regressor بيرجّع R² (1 ممتاز، 0 زي ما تتوقع المتوسط دايماً). القيم 0.43 و 0.15 ضعيفة، وأقوى سبب إن الـ features متقاسناش (scaling): KNN بيعتمد على المسافة، والـ features في California Housing مداها مختلف جداً (الدخل حوالي 8، والسكان بالآلاف، وخطوط الطول حوالي −122). ده بالظبط درس الـ Feature Normalization في Lecture 2.</p>`,
 example:"لو بتقارن بيوت بالمساحة (بالآلاف) وعدد الأوض (1 لـ 5) من غير scaling، المساحة لوحدها هي اللي بتحدد مين جارك، والأوض ملهاش لازمة.",
 mistake:"افتكار إن score في الـ regressor accuracy. هو R²، ومينفعش تقارنه بأرقام الـ classifier.",
 linkback:"Feature Normalization (Lecture 2 جزء 9): distance is dominated by the attribute with the largest range.",
 q:{text:"أحسن خطوة لتحسين الـ KNN regressor ده:",opts:["زود test_size","اعمل feature scaling (normalization)","غيّر random_state","استخدم K = 1"],correct:1,why:"KNN distance-based، والـ features مداها مختلف جداً."}},

{id:"p7",title:"الـ Unsupervised KNN: NearestNeighbors",
 idea:"NearestNeighbors من غير labels: fit(X) بس، و kneighbors(points) بترجّع لكل نقطة indices أقرب 5 نقط في الـ train والمسافات ليهم. مفيش prediction لـ class؛ مجرد بحث عن الأقرب.",
 body:`${PRE(C_UNS)}
 ${PRE(C_UNS_OUT)}
 <p>السلايد بيرسم <strong>Unsupervised KNN (Nearest Neighbors Search)</strong>: نقط زرقا ونجمة خضرا (query point) متوصلة بأقرب نقطة ليها.</p>
 <p>الـ documentation: <code>NearestNeighbors(*, n_neighbors=5, radius=1.0, algorithm='auto', leaf_size=30, metric='minkowski', p=2, ...)</code>.</p>
 <p>كل صف في <code>indices</code> = أرقام أقرب 5 نقط لنقطة من x_test، وكل صف في <code>distances</code> = المسافات ليهم بالترتيب (أول نقطة: 0.245، 0.3، 0.316، 0.4، 0.436).</p>
 <p>(شرح إضافي) بيتستخدم في الـ recommendation (منتجات شبه اللي اشتريته) والبحث عن تشابه، و DBSCAN و LOF من Lab 1 مبنيين على نفس فكرة الجيران.</p>`,
 example:"زي ميزة \"منتجات مشابهة\" في متجر أونلاين: مش بيصنّف المنتج، بيدوّر على أقرب ٥ منتجات ليه في الخصائص ويعرضهم.",
 mistake:"إنك تبعت y لـ NearestNeighbors.fit أو تستنى منه predict(). هو unsupervised: fit(X) بس، والنتيجة جيران ومسافات.",
 linkback:"الخطوات 3 و 4 من How KNN Works (حساب المسافة واختيار أقرب K) من غير الخطوة 5 (القرار).",
 q:{text:"NearestNeighborsModel.kneighbors(x_test[:5]) بيرجّع:",opts:["predicted classes","distances و indices لأقرب جيران كل نقطة","accuracy","R²"],correct:1,why:"distances, indices = model.kneighbors(...)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"KNN: the idea and the steps",
 idea:"KNN is a simple, lazy algorithm: it classifies or predicts from similarity (distance) to existing data. It works for classification, regression and unsupervised tasks. Five steps: choose K (hyperparameter tuning) → save the data (training) → compute distances → pick the nearest K → decide (testing).",
 body:`<p>The <span class="en">Agenda</span>: Introduction to KNN, KNeighborsClassifier, KNeighborsRegressor, and the Unsupervised KNN Model.</p>
 <ul><li>K-Nearest Neighbors (KNN) is a simple Machine Learning algorithm <strong>(Lazy Learning)</strong>.</li><li>It classifies or predicts values based on the <strong>similarity (distance)</strong> to existing data points.</li><li>Works for both <strong>Classification, Regression and unsupervised</strong> tasks.</li></ul>
 <h3>How KNN Works</h3>
 <table><tr><th>#</th><th>Step</th><th>Phase</th></tr>
 <tr><td>1</td><td>Choose the value of K (number of neighbors)</td><td>Hyperparameter Tuning</td></tr>
 <tr><td>2</td><td>Save the data (features + labels)</td><td>Training Phase</td></tr>
 <tr><td>3</td><td>Calculate the distance between the new point and all existing points (Euclidean, Manhattan)</td><td>Testing Phase</td></tr>
 <tr><td>4</td><td>Select the closest K neighbors based on distance</td><td>Testing Phase</td></tr>
 <tr><td>5</td><td>Make a decision: classification → most common class; regression → average (or weighted average) of the neighbors' values</td><td>Testing Phase</td></tr></table>
 <h3>Which phase?</h3><div class="drill" data-drill="ph"></div>
 <p>The slide draws Class A (blue), Class B (red) and an unknown green star, with two rings: k = 3 (2 red, 1 blue → B) and k = 6 (4 blue, 2 red → A). The same point changes class with K, which is why K is a hyperparameter we tune.</p>`,
 example:"Training in KNN is like memorising your neighbours' address book, nothing more. The real work starts when someone new arrives and you compare them with everyone in the book.",
 mistake:"Thinking \"save the data\" means learning an equation. KNN training is just storage; all the computation is in the testing phase.",
 linkback:"Lecture 2 covered the same steps for classification. The lab adds regression and the unsupervised version.",
 q:{text:"In KNN regression, the prediction is:",opts:["The most common class","The average (or weighted average) of the neighbours' values","The single nearest neighbour","The median of all the data"],correct:1,why:"For regression → take the average (or weighted average) of the neighbors' values."}},

{id:"p2",title:"Distance measures and their shapes",
 idea:"Minkowski is the general form (Σ|x−y|^p)^(1/p). p = 1 → Manhattan (a diamond), p = 2 → Euclidean (a circle), p → ∞ → Chebyshev = the largest difference (a square).",
 body:`${T_DIST}
 <figure class="fig">${SVG_SHAPES}<figcaption>The slide's \"Minkowski Distance Shapes for Different p\": all points at distance 1 from the centre.</figcaption></figure>
 <p>A second figure between A (1, 2) and B (6, 5): <strong>Euclidean = 5.83</strong> (the diagonal), <strong>Manhattan = 8</strong> (right 5 + up 3), <strong>Chebyshev = 5</strong> (the largest difference: max(5, 3)).</p>
 <p>Working: $\\sqrt{5^2 + 3^2} = \\sqrt{34} \\approx 5.83$, $5 + 3 = 8$, and $\\max(5, 3) = 5$.</p>`,
 example:"Chebyshev is how a chess king moves: one step in any direction, diagonals included, so the number of moves is the larger of the row and column differences.",
 mistake:"Thinking Chebyshev adds the differences. That's Manhattan. Chebyshev takes only the largest difference.",
 linkback:"Lecture 2 listed Euclidean, Manhattan, Minkowski and Hamming. The lab adds Chebyshev and each one's shape.",
 q:{text:"Chebyshev distance between (1, 2) and (6, 5):",opts:["8","5","5.83","3"],correct:1,why:"max(|6−1|, |5−2|) = max(5, 3) = 5."}},

{id:"p3",title:"Example: classification and regression side by side",
 idea:"The same steps for both with K = 3. Classification: a student who studied 4 hours; nearest 3 are 2 good and 1 average → good. Regression: a 120 m² house; nearest 3 cost 100k, 120k and 110k → average 110k.",
 body:`<table><tr><th>Step</th><th>Classification Example</th><th>Regression Example</th></tr>
 <tr><td>Choose K</td><td>Selected K = 3</td><td>Selected K = 3</td></tr>
 <tr><td>Save Data</td><td>Stored student table: (study hours, level: good/average)</td><td>Stored house table: (size, price)</td></tr>
 <tr><td>Distance Calculation</td><td>New student studied 4 hours → calculate distance to all other students</td><td>New house size = 120 m² → calculate distance to all other houses</td></tr>
 <tr><td>Select K Neighbors</td><td>Chose the 3 closest students</td><td>Chose the 3 closest houses</td></tr>
 <tr><td>Make Decision</td><td>Among 3 students: 2 "good" + 1 "average" → majority = "good"</td><td>Prices of 3 houses = [100k, 120k, 110k] → average = 110k → predicted price = 110k</td></tr></table>
 <p>The two slides draw <strong>KNN Classification (Voting)</strong>: a star at (5, 4) linked to 3 neighbours (2 blue Class 0, 1 red Class 1) → Class 0; and <strong>KNN Regression (Averaging Neighbors)</strong>: a star at x = 5 linked to 3 neighbours, predicted 4.37.</p>`,
 example:"Pricing a flat: an estate agent says \"the 3 nearest flats in the same building sold for 100, 120 and 110 thousand, so yours is about 110\". That's KNN regression exactly.",
 mistake:"Voting in regression. With continuous numbers there's no \"majority\"; you take the average.",
 linkback:"Step 5 of How KNN Works (part 1).",
 q:{text:"KNN regression with K = 3, neighbours 200, 260 and 230. Prediction:",opts:["200","230","260","690"],correct:1,why:"(200 + 260 + 230) / 3 = 230."}},

{id:"p4",title:"KNeighborsClassifier: the parameters",
 idea:"KNeighborsClassifier(n_neighbors=5, weights='uniform', algorithm='auto', leaf_size=30, p=2, metric='minkowski'). By default K = 5, every neighbour counts equally, and the distance is Minkowski with p = 2 = Euclidean.",
 body:`${PRE(C_DOC_CLF)}
 <table><tr><th>Parameter</th><th>Default</th><th>Meaning</th></tr>
 <tr><td class="en">n_neighbors</td><td>5</td><td>K</td></tr>
 <tr><td class="en">weights</td><td>'uniform'</td><td>Every neighbour gets one vote ('distance' makes nearer ones weigh more) (extra)</td></tr>
 <tr><td class="en">algorithm</td><td>'auto'</td><td>How neighbours are searched</td></tr>
 <tr><td class="en">p</td><td>2</td><td>The Minkowski power: 1 Manhattan, 2 Euclidean</td></tr>
 <tr><td class="en">metric</td><td>'minkowski'</td><td>The distance type</td></tr></table>
 <p>The slide's <span class="en">Distance [Documentation]</span> table: <code>'cityblock'</code>, <code>'l1'</code> and <code>'manhattan'</code> all map to manhattan_distances, <code>'euclidean'</code> and <code>'l2'</code> to euclidean_distances, plus <code>'cosine'</code>, <code>'haversine'</code> and <code>'nan_euclidean'</code>.</p>`,
 example:"weights='uniform' is an election with one vote each. weights='distance' is like your next-door neighbour's opinion counting more than someone's at the end of the street.",
 mistake:"Thinking the default metric is named 'euclidean'. It's 'minkowski' with p=2, which gives the same result.",
 linkback:"Minkowski with p from part 2.",
 q:{text:"KNeighborsClassifier() with no arguments uses:",opts:["K = 3 and Manhattan","K = 5 and Euclidean (minkowski, p=2)","K = 1 and Chebyshev","K = 5 and Hamming"],correct:1,why:"n_neighbors=5, metric='minkowski', p=2."}},

{id:"p5",title:"KNeighborsClassifier on Iris: split, fit, score",
 idea:"load_iris (150 rows, 4 features), train_test_split with test_size=0.3 and random_state=44, fit on the training set, and score returns accuracy: train 0.971, test 0.978.",
 body:`${PRE(C_CLF_LIB)}
 ${PRE(C_CLF_SPLIT)}
 ${PRE(C_CLF_TRAIN)}
 <ul><li><code>test_size=0.3</code>: 30% test, 70% train.</li><li><code>shuffle=True</code>: shuffle before splitting.</li><li><code>random_state=44</code>: the same split every time (reproducible).</li><li><code>.fit()</code>: for KNN, stores the data.</li><li><code>.score()</code>: for a classifier, returns <strong>accuracy</strong>.</li></ul>
 <p>Train 0.971 and test 0.978 are close: no overfitting.</p>
 <p>(The slide's print statements say <code>KNeighborsRegressorModel</code> and \"Train Score\" twice, although it's a classifier and the second line is the test score: copied from the regressor.)</p>`,
 example:"random_state is like telling the card dealer \"shuffle the same way every time\", so a friend running your code gets the same numbers.",
 mistake:"Judging the model by the train score alone. You need the test score; here both are close, so the model is fine.",
 linkback:"Splitting is part of preprocessing in the pipeline (Lecture 2 part 1), and accuracy is from part 10.",
 q:{text:"score() on a KNeighborsClassifier returns:",opts:["MSE","Accuracy","F1","R²"],correct:1,why:"For classifiers, score = mean accuracy."}},

{id:"p6",title:"KNeighborsRegressor on California Housing",
 idea:"The same code with KNeighborsRegressor on house-price data (20640 rows, 8 features). score here is R², not accuracy: train 0.435, test 0.146, which is weak.",
 body:`${PRE(C_REG_LIB)}
 ${PRE(C_REG)}
 <p>The slide draws <strong>KNN Regression (Averaging Neighbors)</strong>: the predicted point 4.37 is the average of its nearest neighbours.</p>
 <p><strong>Why the poor score?</strong> (Extra) A regressor's <code>score()</code> returns R² (1 perfect, 0 as good as always predicting the mean). 0.43 and 0.15 are weak, most likely because the features weren't scaled: KNN is distance-based, and California Housing's features have very different ranges (income around 8, population in thousands, longitude around −122). That's exactly the feature-normalization lesson from Lecture 2.</p>`,
 example:"Comparing houses by area (in thousands) and number of rooms (1 to 5) without scaling: area alone decides who your neighbours are, and rooms don't matter.",
 mistake:"Thinking a regressor's score is accuracy. It's R², not comparable with a classifier's numbers.",
 linkback:"Feature normalization (Lecture 2 part 9): the distance is dominated by the attribute with the largest range.",
 q:{text:"The best step to improve this KNN regressor:",opts:["Increase test_size","Apply feature scaling (normalization)","Change random_state","Use K = 1"],correct:1,why:"KNN is distance-based and the feature ranges differ hugely."}},

{id:"p7",title:"Unsupervised KNN: NearestNeighbors",
 idea:"NearestNeighbors with no labels: just fit(X), and kneighbors(points) returns, for each point, the indices of its 5 nearest training points and their distances. No class prediction, just a nearest-neighbour search.",
 body:`${PRE(C_UNS)}
 ${PRE(C_UNS_OUT)}
 <p>The slide draws <strong>Unsupervised KNN (Nearest Neighbors Search)</strong>: blue points and a green query star linked to its nearest point.</p>
 <p>The documentation: <code>NearestNeighbors(*, n_neighbors=5, radius=1.0, algorithm='auto', leaf_size=30, metric='minkowski', p=2, ...)</code>.</p>
 <p>Each row of <code>indices</code> = the indices of the 5 nearest points to one test point, and each row of <code>distances</code> = their distances in order (first point: 0.245, 0.3, 0.316, 0.4, 0.436).</p>
 <p>(Extra) Used for recommendations (products similar to one you bought) and similarity search; DBSCAN and LOF from Lab 1 build on the same neighbour idea.</p>`,
 example:"Like an online shop's \"similar products\": it doesn't classify the product, it finds the 5 products closest to it in features and shows them.",
 mistake:"Passing y to NearestNeighbors.fit or expecting predict(). It's unsupervised: fit(X) only, and the output is neighbours and distances.",
 linkback:"Steps 3 and 4 of How KNN Works (computing distances, picking the nearest K) without step 5 (the decision).",
 q:{text:"NearestNeighborsModel.kneighbors(x_test[:5]) returns:",opts:["Predicted classes","distances and indices of each point's nearest neighbours","Accuracy","R²"],correct:1,why:"distances, indices = model.kneighbors(...)."}}
];

const LECTURE={
key:"machine-learning/lab02",
kind:"lab",
title:"Machine Learning - Lab 2",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:2,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lab 2",sub:"KNN بـ scikit-learn: Classifier و Regressor و NearestNeighbors · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">KNN lab 2</span>.'},
 en:{title:"Machine Learning · Lab 2",sub:"KNN with scikit-learn: classifier, regressor, NearestNeighbors · study guide",
     foot:'All content comes from the <span class="en">KNN lab 2</span> slides.'}
},
parts:{ar:AR,en:EN},
drills:{
 ph:{choices:[{v:"h",label:"Hyperparameter tuning"},{v:"tr",label:"Training"},{v:"te",label:"Testing"}],
  ar:[{t:"اختيار K",a:"h",why:"Hyperparameter."},{t:"حفظ الـ features والـ labels",a:"tr",why:"Training = تخزين."},{t:"حساب المسافة لكل النقط",a:"te",why:"Testing."},{t:"التصويت أو المتوسط",a:"te",why:"Testing."}],
  en:[{t:"Choosing K",a:"h",why:"A hyperparameter."},{t:"Storing features and labels",a:"tr",why:"Training = storage."},{t:"Computing distances to all points",a:"te",why:"Testing."},{t:"Voting or averaging",a:"te",why:"Testing."}]}
},
final:{
ar:[
 {text:"KNN بيشتغل في:",opts:["Classification بس","Regression بس","Classification و Regression و unsupervised","Clustering بس"],correct:2,part:"p1",why:"Works for both Classification, Regression and unsupervised tasks."},
 {text:"حفظ الداتا في KNN تبع أنهي مرحلة؟",opts:["Hyperparameter tuning","Training","Testing","Deployment"],correct:1,part:"p1",why:"Save the data (features + labels) = Training Phase."},
 {text:"Manhattan بين A (1, 2) و B (6, 5):",opts:["5","5.83","8","34"],correct:2,part:"p2",why:"5 + 3 = 8."},
 {text:"شكل الـ Euclidean \"distance = 1\":",opts:["معين","دايرة","مربع","مربع بزوايا مدورة"],correct:1,part:"p2",why:"p = 2 ← دايرة."},
 {text:"Minkowski بـ p = 1 هو:",opts:["Euclidean","Manhattan","Chebyshev","Hamming"],correct:1,part:"p2",why:"Σ|x−y|."},
 {text:"في مثال الطالب بـ K = 3: 2 good و 1 average. النتيجة:",opts:["average","good","تعادل","المتوسط"],correct:1,part:"p3",why:"majority = good."},
 {text:"الـ default بتاع n_neighbors في KNeighborsClassifier:",opts:["3","5","1","10"],correct:1,part:"p4",why:"n_neighbors=5."},
 {text:"p=1 في KNeighborsClassifier معناه:",opts:["Euclidean","Manhattan","Chebyshev","cosine"],correct:1,part:"p4",why:"Minkowski بـ p = 1."},
 {text:"x.shape لـ load_iris().data:",opts:["(150, 4)","(4, 150)","(20640, 8)","(150, 3)"],correct:0,part:"p5",why:"150 وردة و 4 features."},
 {text:"test_size=0.3 معناه:",opts:["30% train","30% test","3 أعمدة","0.3 accuracy"],correct:1,part:"p5",why:"30% للـ test."},
 {text:"score() في KNeighborsRegressor بيرجّع:",opts:["Accuracy","R²","F1","Precision"],correct:1,part:"p6",why:"الـ regressors بترجّع R²."},
 {text:"NearestNeighbors.fit بياخد:",opts:["X و y","X بس","y بس","K"],correct:1,part:"p7",why:"unsupervised، مفيش labels."}],
en:[
 {text:"KNN works for:",opts:["Classification only","Regression only","Classification, regression and unsupervised tasks","Clustering only"],correct:2,part:"p1",why:"Works for classification, regression and unsupervised tasks."},
 {text:"Storing the data in KNN belongs to which phase?",opts:["Hyperparameter tuning","Training","Testing","Deployment"],correct:1,part:"p1",why:"Save the data (features + labels) = training phase."},
 {text:"Manhattan distance between A (1, 2) and B (6, 5):",opts:["5","5.83","8","34"],correct:2,part:"p2",why:"5 + 3 = 8."},
 {text:"The shape of Euclidean \"distance = 1\":",opts:["A diamond","A circle","A square","A rounded square"],correct:1,part:"p2",why:"p = 2 → circle."},
 {text:"Minkowski with p = 1 is:",opts:["Euclidean","Manhattan","Chebyshev","Hamming"],correct:1,part:"p2",why:"Σ|x−y|."},
 {text:"In the student example with K = 3: 2 good and 1 average. Result:",opts:["average","good","A tie","The mean"],correct:1,part:"p3",why:"Majority = good."},
 {text:"The default n_neighbors in KNeighborsClassifier:",opts:["3","5","1","10"],correct:1,part:"p4",why:"n_neighbors=5."},
 {text:"p=1 in KNeighborsClassifier means:",opts:["Euclidean","Manhattan","Chebyshev","cosine"],correct:1,part:"p4",why:"Minkowski with p = 1."},
 {text:"x.shape for load_iris().data:",opts:["(150, 4)","(4, 150)","(20640, 8)","(150, 3)"],correct:0,part:"p5",why:"150 flowers, 4 features."},
 {text:"test_size=0.3 means:",opts:["30% train","30% test","3 columns","0.3 accuracy"],correct:1,part:"p5",why:"30% goes to the test set."},
 {text:"score() on a KNeighborsRegressor returns:",opts:["Accuracy","R²","F1","Precision"],correct:1,part:"p6",why:"Regressors return R²."},
 {text:"NearestNeighbors.fit takes:",opts:["X and y","X only","y only","K"],correct:1,part:"p7",why:"Unsupervised, no labels."}]
},
keyPoints:{
ar:["KNN: lazy، بيعتمد على المسافة، classification و regression و unsupervised.","خطوات: K (tuning) ← حفظ (training) ← مسافات ← أقرب K ← قرار (testing).","Classification = أغلبية. Regression = متوسط (أو مرجّح).","Minkowski (p): 1 Manhattan (معين)، 2 Euclidean (دايرة)، ∞ Chebyshev = max (مربع).","KNeighborsClassifier defaults: n_neighbors=5، weights='uniform'، metric='minkowski'، p=2.","train_test_split(test_size=0.3، shuffle=True، random_state=44) ← fit ← score (accuracy للـ classifier، R² للـ regressor).","Regressor بدون scaling ضعيف (Test R² 0.15). NearestNeighbors: fit(X) ← kneighbors ← distances و indices."],
en:["KNN: lazy, distance-based, for classification, regression and unsupervised tasks.","Steps: K (tuning) → store (training) → distances → nearest K → decide (testing).","Classification = majority; regression = average (or weighted).","Minkowski (p): 1 Manhattan (diamond), 2 Euclidean (circle), ∞ Chebyshev = max (square).","KNeighborsClassifier defaults: n_neighbors=5, weights='uniform', metric='minkowski', p=2.","train_test_split(test_size=0.3, shuffle=True, random_state=44) → fit → score (accuracy for a classifier, R² for a regressor).","The unscaled regressor is weak (test R² 0.15). NearestNeighbors: fit(X) → kneighbors → distances and indices."]
},
glossary:[
 ["Hyperparameter","إعداد بنختاره قبل التدريب (زي K)","A setting chosen before training (like K)"],
 ["Chebyshev distance","أكبر فرق بين الإحداثيات","The largest coordinate difference"],
 ["KNeighborsClassifier / Regressor","KNN للتصنيف / للأرقام","KNN for classes / for numbers"],
 ["NearestNeighbors","بحث عن الجيران من غير labels","Neighbour search without labels"],
 ["train_test_split","تقسيم train و test","Splitting into train and test"],
 ["random_state","ثابت عشان نفس التقسيم","Fixed seed for the same split"],
 ["fit / score","تدريب / تقييم","Train / evaluate"],
 ["weights='uniform' / 'distance'","أصوات متساوية / الأقرب أتقل","Equal votes / nearer counts more"],
 ["R²","مقياس الـ regression (1 ممتاز)","Regression score (1 is perfect)"],
 ["kneighbors","بيرجّع distances و indices","Returns distances and indices"]
],
tables:[
 {title:{ar:"أدوات sklearn في الـ lab",en:"sklearn tools in the lab"},head:{ar:["الكلاس","الداتا","score"],en:["Class","Data","score"]},en:[0,1],
  rows:[["KNeighborsClassifier","load_iris (150, 4)","Train 0.971 / Test 0.978 (accuracy)"],["KNeighborsRegressor","fetch_california_housing (20640, 8)","Train 0.435 / Test 0.146 (R²)"],["NearestNeighbors","load_iris (X only)",{ar:"distances و indices",en:"distances and indices"}]]}
]
};
