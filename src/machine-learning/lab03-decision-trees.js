/* Machine Learning · Lab 3 · Decision Tree with scikit-learn (CART / ID3, classifier and regressor)
   Source: "Lecture 3/Decision Tree lab 3.pptx" (37 slides, read from the rendered slides). */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;

const C_LIB=`# Import libraries
import pandas as pd
from sklearn.tree import DecisionTreeClassifier, plot_tree, export_text
import matplotlib.pyplot as plt
from sklearn.preprocessing import LabelEncoder`;
const C_DATA=`# Create dataset (Play Tennis example)
data = {
  'Outlook': ['Sunny','Sunny','Overcast','Rain','Rain','Rain','Overcast',
              'Sunny','Sunny','Rain','Sunny','Overcast','Overcast','Rain'],
  'Temperature': ['Hot','Hot','Hot','Mild','Cool','Cool','Cool',
                  'Mild','Cool','Mild','Mild','Mild','Hot','Mild'],
  'Humidity': ['High','High','High','High','Normal','Normal','Normal',
               'High','Normal','Normal','Normal','High','Normal','High'],
  'Windy': ['False','True','False','False','False','True','True',
            'False','False','False','True','True','False','True'],
  'Play': ['No','No','Yes','Yes','Yes','No','Yes',
           'No','Yes','Yes','Yes','Yes','Yes','No']
}
# Convert to DataFrame
df = pd.DataFrame(data)

# Encode categorical variables as numbers
le = LabelEncoder()
for col in df.columns:
    df[col] = le.fit_transform(df[col])

# Split into features (X) and target (y)
X = df.drop('Play', axis=1)
y = df['Play']`;
const C_TRAIN=`# Build Decision Tree model using Gini (CART)
cart_model = DecisionTreeClassifier(criterion='gini', random_state=0)
cart_model.fit(X, y)

plt.figure(figsize=(20,10))
plot_tree(cart_model,
          feature_names=X.columns,
          class_names=['No','Yes'],
          filled=True,
          rounded=True,
          fontsize=10)
plt.title("Decision Tree - GINI (CART)")
plt.show()`;
const C_CLF_SIG=`class sklearn.tree.DecisionTreeClassifier(*, criterion='gini',
    splitter='best', max_depth=None, min_samples_split=2,
    min_samples_leaf=1, min_weight_fraction_leaf=0.0,
    max_features=None, random_state=None, max_leaf_nodes=None,
    min_impurity_decrease=0.0, class_weight=None, ccp_alpha=0.0,
    monotonic_cst=None)`;
const C_REG_SIG=`class sklearn.tree.DecisionTreeRegressor(*, criterion='squared_error',
    splitter='best', max_depth=None, min_samples_split=2,
    min_samples_leaf=1, min_weight_fraction_leaf=0.0,
    max_features=None, random_state=None, max_leaf_nodes=None,
    min_impurity_decrease=0.0, ccp_alpha=0.0, monotonic_cst=None)`;
const C_RESULT=`Outlook <= 0.5   gini=0.459 samples=14 value=[5, 9] class=Yes
├─ True : gini=0.0  samples=4  value=[0, 4] class=Yes
└─ False: Humidity <= 0.5  gini=0.5 samples=10 value=[5, 5] class=No
   ├─ True : Outlook <= 1.5  gini=0.32 samples=5 value=[4, 1] class=No
   │  ├─ True : Windy <= 0.5  gini=0.5 samples=2 value=[1, 1] class=No
   │  │  ├─ True : gini=0.0 samples=1 value=[0, 1] class=Yes
   │  │  └─ False: gini=0.0 samples=1 value=[1, 0] class=No
   │  └─ False: gini=0.0 samples=3 value=[3, 0] class=No
   └─ False: Windy <= 0.5  gini=0.32 samples=5 value=[1, 4] class=Yes
      ├─ True : gini=0.0 samples=3 value=[0, 3] class=Yes
      └─ False: Temperature <= 1.0  gini=0.5 samples=2 value=[1, 1] class=No
         ├─ True : gini=0.0 samples=1 value=[1, 0] class=No
         └─ False: gini=0.0 samples=1 value=[0, 1] class=Yes`;

/* SVG tree helper (same as Lecture 3) */
const TREE=(w,h,nodes,edges,aria)=>{
 const box=n=>{const tw=n[2].length*7.2+18;return {x:n[0]-tw/2,y:n[1]-13,w:tw,h:26};};
 const e=edges.map(([a,b,l])=>{const A=nodes[a],B=nodes[b];const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  return `<line x1="${A[0]}" y1="${A[1]+13}" x2="${B[0]}" y2="${B[1]-13}" stroke="currentColor" stroke-width="1.3"/>`+
   (l?`<text x="${mx+(B[0]<A[0]?-6:B[0]>A[0]?6:4)}" y="${my}" text-anchor="${B[0]<A[0]?"end":"start"}" font-size="11.5">${l}</text>`:"");}).join("");
 const n=nodes.map(nd=>{const b=box(nd);const leaf=nd[3]==="l";
  return `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${leaf?13:4}" fill="${leaf?"var(--accent-soft)":"none"}" stroke="currentColor" stroke-width="${leaf?1:1.6}"/>`+
   `<text x="${nd[0]}" y="${nd[1]+4.5}" text-anchor="middle" font-weight="${leaf?400:600}">${nd[2]}</text>`;}).join("");
 return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w+40}px" direction="ltr" role="img" aria-label="${aria}"><g font-family="system-ui" font-size="13" fill="currentColor">${e}${n}</g></svg>`;
};
const SVG_ANIMAL=TREE(400,170,[[200,20,"Color == Yellow?"],[95,85,"Height >= 10?"],[305,85,"Height < 10?"],[40,150,"Giraffe","l"],[140,150,"Tiger","l"],[260,150,"Monkey","l"],[360,150,"Elephant","l"]],
 [[0,1,"True"],[0,2,"False"],[1,3,"True"],[1,4,"False"],[2,5,"True"],[2,6,"False"]],"Animal decision tree");
const SVG_IRIS=TREE(340,170,[[170,20,"Petal.Length < 2.5"],[70,85,"setosa","l"],[250,85,"Petal.Width < 1.8"],[190,150,"versicolor","l"],[300,150,"virginica","l"]],
 [[0,1,"yes"],[0,2,"no"],[2,3,"yes"],[2,4,"no"]],"Iris tree");
const SVG_WEEK=TREE(420,230,[[150,20,"Parents"],[50,85,"Cinema","l"],[260,85,"Weather"],[150,150,"Tennis","l"],[260,150,"Stay In","l"],[370,150,"Money"],[320,215,"Shopping","l"],[400,215,"Cinema","l"]],
 [[0,1,"Yes"],[0,2,"No"],[2,3,"Sunny"],[2,4,"Rainy"],[2,5,"Windy"],[5,6,"Rich"],[5,7,"Poor"]],"Weekend Gini tree");
const SVG_REG=TREE(300,170,[[150,20,"x < 1.5"],[60,85,"1.6","l"],[220,85,"y < −2"],[170,150,"−3.5","l"],[270,150,"0.5","l"]],
 [[0,1,"yes"],[0,2,"no"],[2,3,""],[2,4,""]],"Regression tree with numeric leaves");

const T_WEEK=`<table dir="ltr" class="compact"><tr><th>Weekend</th><th>Weather</th><th>Parents</th><th>Money</th><th>Decision</th></tr>
${[["W1","Sunny","Yes","Rich","Cinema"],["W2","Sunny","No","Rich","Tennis"],["W3","Windy","Yes","Rich","Cinema"],["W4","Rainy","Yes","Poor","Cinema"],["W5","Rainy","No","Rich","Stay In"],["W6","Rainy","Yes","Poor","Cinema"],["W7","Windy","No","Poor","Cinema"],["W8","Windy","No","Rich","Shopping"],["W9","Windy","Yes","Rich","Cinema"],["W10","Sunny","No","Rich","Tennis"]].map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const T_WGINI=`<table dir="ltr"><tr><th>Split on</th><th>Groups (classes)</th><th>Weighted Gini</th></tr>
<tr><td><strong>Parents</strong></td><td>Yes 5: all Cinema → 0 · No 5: Tennis 2, Stay In 1, Cinema 1, Shopping 1 → 0.72</td><td><strong>0.36</strong></td></tr>
<tr><td>Weather</td><td>Sunny 3 → 0.444 · Windy 4 → 0.375 · Rainy 3 → 0.444</td><td>0.417</td></tr>
<tr><td>Money</td><td>Rich 7 → 0.694 · Poor 3: all Cinema → 0</td><td>0.486</td></tr></table>`;
const T_ALG=`<table dir="ltr"><tr><th>Algorithm</th><th>Splitting measure</th><th>Pure node</th></tr>
<tr><td>CART</td><td>Gini index: 1 − Σ pⱼ²</td><td>0</td></tr>
<tr><td>ID3</td><td>Entropy function + information gain</td><td>0</td></tr></table>`;
const T_ENC=`<table dir="ltr"><tr><th>Column</th><th>LabelEncoder (alphabetical)</th></tr>
<tr><td>Outlook</td><td>Overcast = 0, Rain = 1, Sunny = 2</td></tr>
<tr><td>Temperature</td><td>Cool = 0, Hot = 1, Mild = 2</td></tr>
<tr><td>Humidity</td><td>High = 0, Normal = 1</td></tr>
<tr><td>Windy</td><td>False = 0, True = 1</td></tr>
<tr><td>Play</td><td>No = 0, Yes = 1</td></tr></table>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ Decision Tree: Training phase و Testing phase",
 idea:"Flowchart-like model بيقسم الداتا بأسئلة yes/no لحد قرار نهائي، supervised للـ classification والـ regression. Training: نختار hyperparameters ← نقسم على أحسن feature و threshold ← نكمل لحد stopping condition ← نحفظ الشجرة. Testing: من الـ root لـ leaf.",
 body:`<p>الـ Agenda: <span class="en">Introduction</span>، <span class="en">Decision Tree Classifier</span>، <span class="en">Decision Tree Regressor</span>، <span class="en">Example</span>.</p>
 <ul><li><strong>Structure</strong>: <span class="qt">A Decision Tree is a flowchart-like model that splits data into branches based on conditions (yes/no questions) until a final decision or prediction is made.</span></li>
 <li><strong>Learning Type</strong>: supervised، للـ classification والـ regression.</li></ul>
 <h3>Training Phase</h3>
 <ol><li>اختار الـ model parameters (<strong><span class="en">Hyperparameter Tuning</span></strong>)، مثلاً <code>max_depth</code> و <code>min_samples_split</code> و <code>criterion</code> (Gini أو Entropy).</li>
 <li>قسّم الداتا على أحسن feature و threshold، اللي بيدّي أعلى information gain أو أقل impurity.</li>
 <li>كمّل تقسيم كل branch لحد stopping condition (مثلاً maximum depth أو minimum samples).</li>
 <li>احفظ شكل الشجرة النهائي.</li></ol>
 <h3>Testing Phase</h3>
 <ol><li>خد data point جديدة.</li><li>ابدأ من الـ root وامشي على القواعد لتحت.</li><li>اوصل لـ leaf node.</li>
 <li>القرار: <strong>Classification</strong> ← أكتر class متكرر في الـ leaf. <strong>Regression</strong> ← متوسط (أو weighted average) قيم الـ leaf.</li></ol>`,
 example:"زي ما تبني كتالوج تصليح عربيات: في الـ training بتكتب الأسئلة (\"العربية بتدور؟\" ثم \"فيه صوت؟\")، وفي الـ testing أي عربية جديدة بتمشي على الأسئلة لحد التشخيص.",
 mistake:"افتكار إن الـ testing phase بيعيد بناء الشجرة. لأ، الشجرة بتتبني مرة واحدة في الـ training وتتحفظ. ده عكس KNN اللي كان lazy وكل الشغل وقت الـ testing.",
 linkback:"Lab 2: KNN كان الـ training فيه مجرد تخزين. هنا الـ training هو بناء الشجرة بالـ Max-Gain أو الـ Gini اللي في Lecture 3.",
 q:{text:"في decision tree للـ regression، الـ leaf فيها القيم 10 و 20 و 30. التنبؤ:",opts:["20 (المتوسط)","30 (أكبر قيمة)","أكتر قيمة متكررة","10"],correct:0,why:"Regression ← average لقيم الـ leaf. أكتر قيمة متكررة ده للـ classification."}},

{id:"p2",title:"قراءة شجرة: مثال الحيوانات و Income",
 idea:"كل internal node سؤال (True/False أو قيمة)، وكل leaf إجابة. عشان تتنبأ: ابدأ من الـ root وامشي حسب قيم الحالة.",
 body:`<figure class="fig">${SVG_ANIMAL}<figcaption>السلايد: Color == Yellow؟ True ← Height ≥ 10؟ (True زرافة، False نمر). False ← Height &lt; 10؟ (True قرد، False فيل).</figcaption></figure>
 <p>السلايد اللي بعده شجرة أكبر لقرار شراء (Yes/No): الـ root هو <span class="en">Income</span> (High / Medium / Low).</p>
 <ul><li><strong>High</strong> ← Age: ≤ 30 No، 31…40 Yes.</li>
 <li><strong>Medium</strong> ← Student، وتحته فرع بيسأل Age تاني و CR (Fair / Excellent).</li>
 <li><strong>Low</strong> ← CR: Fair Yes، Excellent ← Age (&gt; 40 No، 31…40 Yes).</li></ul>
 <p>لاحظ إن نفس الـ feature (Age، CR) ممكن تتسأل في أكتر من فرع، وكل فرع ليه أسئلته.</p>`,
 example:"زي خريطة مترو: المحطة الأولى (root) واحدة، وبعدين كل خط بيتفرع، ولازم تمشي على اختياراتك لحد آخر محطة (leaf).",
 mistake:"افتكار إن كل feature بيتسأل مرة واحدة بس في الشجرة كلها. في شجرة الـ Income، Age اتسأل تحت High وتحت Low وتحت Medium.",
 linkback:"نفس الـ Root / Internal / Leaf من Lecture 3 (مثال الـ Credit).",
 q:{text:"في شجرة الحيوانات، حيوان مش أصفر وطوله 15. النتيجة:",opts:["Elephant","Monkey","Giraffe","Tiger"],correct:0,why:"Yellow False ← Height < 10؟ False ← Elephant. Giraffe ده لو كان أصفر وطويل."}},

{id:"p3",title:"الـ Classifier وشكل الحدود: بسيط، مش linear، معقد",
 idea:"كل split بيرسم خط موازي لمحور. Iris اتقسم بسؤالين، لكن داتا على شكل Ellipse محتاجة سلسلة splits طويلة، وخريطة California بقت مستطيلات كتير.",
 body:`<h3>Iris: Linearly Separable</h3>
 <figure class="fig">${SVG_IRIS}<figcaption>السلايد بيرسم Petal Length مقابل Petal Width، والشجرة بسؤالين بس.</figcaption></figure>
 <h3>Ellipse: Not Linear</h3>
 <p>نقط حمرا وسودا على شكل ellipse. الشجرة طلعت سلسلة طويلة من الأسئلة على x و y (<code>x &lt; 0.98</code>، <code>x &lt; -0.33</code>، <code>y &gt;= 0.13</code>، <code>x &gt;= 0.035</code>، <code>y &lt; -0.3</code>، …)، والحدود في الرسم خطوط رأسية وأفقية بس.</p>
 <h3>Complex: California</h3>
 <p>خريطة Latitude و Longitude. على اليمين نفس الخريطة مقسومة بمستطيلات كتير متداخلة حوالين المناطق الكثيفة.</p>
 <p>ليه؟ كل سؤال بيقارن feature واحدة بـ threshold، فالحد دايماً خط رأسي أو أفقي. عشان تقرّب منحنى لازم درجات سلم كتير.</p>`,
 example:"زي ما ترسم دايرة بمكعبات Lego: لازم تستخدم مكعبات كتير على شكل سلم، ولسه الحافة مش ناعمة.",
 mistake:"\"الشجرة مبتعرفش تتعامل مع داتا مش linear\". بتعرف، بس بسلسلة splits كتير (شجرة أعمق)، وده بيزوّد خطر الـ overfitting.",
 linkback:"ده بالظبط عيب Lack of smoothness في Lecture 3: الحدود rectangular و abrupt.",
 q:{text:"Petal.Length = 4 و Petal.Width = 2.1 في شجرة الـ Iris:",opts:["virginica","versicolor","setosa","مش معروف"],correct:0,why:"4 مش < 2.5 ← Petal.Width < 1.8؟ لأ ← virginica."}},

{id:"p4",title:"Algorithms: CART و ID3",
 idea:"CART بيستخدم Gini index. ID3 بيستخدم Entropy و Information Gain. الاتنين بيدوّروا على أنقى children.",
 body:`${T_ALG}
 <p>السلايد بيرسم شجرة صغيرة: <span class="en">ALGORITHMS</span> ← <span class="en">CART</span> (Gini Index) و <span class="en">ID3</span> (Entropy Function، Information Gain).</p>
 <p>في sklearn، الـ <code>DecisionTreeClassifier</code> هو تطبيق CART، والـ <code>criterion</code> بيختار المقياس: <code>"gini"</code> (الـ default) أو <code>"entropy"</code> أو <code>"log_loss"</code>.</p>
 <h3>درّب نفسك: CART ولا ID3؟</h3><div class="drill" data-drill="alg"></div>`,
 example:"زي ميزانين مختلفين بيوزنوا نفس الحاجة: الاتنين بيقولوا الأنقى أحسن، بس الأرقام مختلفة شوية.",
 mistake:"\"Gini و Entropy بيدّوا نفس الأرقام\". لأ: Gini لـ 50/50 = 0.5 والـ entropy = 1. بس الاتنين = 0 للـ node النقية، وغالباً بيختاروا نفس الـ split.",
 linkback:"ID3 هو اللي اشتغلنا بيه في Lecture 3 (Play Tennis و Edibility).",
 q:{text:"criterion الـ default في DecisionTreeClassifier:",opts:["entropy","gini","log_loss","squared_error"],correct:1,why:"criterion='gini'. الـ squared_error للـ Regressor."}},

{id:"p5",title:"ID3 على Play Tennis (مراجعة بـ p و n)",
 idea:"P = 9، N = 5، Total = 14. Entropy بـ p و n، بعدين I(Attribute) = Σ (pᵢ + nᵢ)/(p + n) · Entropy، و Gain = Entropy(S) − I. الشجرة: Outlook ← Sunny Humidity، Overcast Yes، Rainy Windy.",
 body:`<p>نفس جدول Play Tennis بتاع المحاضرة (S. No. من 1 لـ 14، Windy = Weak / Strong).</p>
 $$\\text{Entropy} = -\\frac{p}{p+n}\\log_2\\frac{p}{p+n} - \\frac{n}{p+n}\\log_2\\frac{n}{p+n}$$
 $$I(\\text{Attribute}) = \\sum \\frac{p_i+n_i}{p+n}\\,\\text{Entropy}(A), \\qquad \\text{Gain} = \\text{Entropy}(S) - I(\\text{Attribute})$$
 <ul><li><strong>Entropy</strong>: كمية الـ uncertainty في الداتا.</li><li><strong>Average Information</strong>: الـ entropy الموزونة بعد التقسيم.</li><li><strong>Information Gain</strong>: الفرق في الـ entropy قبل وبعد التقسيم على A.</li></ul>
 <p>الحل في السلايد: <strong>outlook</strong> ← sunny: <strong>humidity</strong> (high no، normal yes)، overcast: <strong>yes</strong>، rainy: <strong>windy</strong> (Weak yes، Strong no).</p>
 <p><small>الأرقام (0.940، 0.246، …) محلولة بالتفصيل في Lecture 3.</small></p>`,
 example:"P و N زي عدد الناجحين والساقطين في فصل؛ الـ entropy بتقيس قد إيه صعب تخمّن نتيجة طالب عشوائي.",
 mistake:"كتابة I(Attribute) بقسمة على عدد القيم. الوزن (pᵢ + nᵢ)/(p + n) يعني عدد صفوف القيمة ÷ كل الصفوف.",
 linkback:"Lecture 3 p7 لـ p9: نفس الحساب والشجرة.",
 q:{text:"في معادلة I(Attribute)، الكسر (pᵢ + nᵢ)/(p + n) معناه:",opts:["نسبة الـ positive في القيمة","نسبة صفوف القيمة دي من كل الداتا","الـ entropy","الـ gain"],correct:1,why:"pᵢ + nᵢ = عدد صفوف القيمة i. ده الوزن."}},

{id:"p6",title:"Gini Index",
 idea:"Gini = 1 − Σ pⱼ². Node نقية ← 0. 2 classes نص ونص ← 0.5. أقل weighted Gini بعد التقسيم = أحسن split.",
 body:`$$\\text{Gini} = 1 - \\sum_j p_j^2$$
 <p>الـ $p_j$ نسبة الـ class j في الـ node.</p>
 <table dir="ltr"><tr><th>Node</th><th>Gini</th></tr>
 <tr><td>4/0 (pure)</td><td>1 − 1 = 0</td></tr>
 <tr><td>5/5</td><td>1 − 0.25 − 0.25 = 0.5</td></tr>
 <tr><td>9/5 (Play Tennis root)</td><td>1 − (9/14)² − (5/14)² = 0.459</td></tr>
 <tr><td>4/1</td><td>1 − 0.64 − 0.04 = 0.32</td></tr>
 <tr><td>3/1</td><td>0.375</td></tr></table>
 <p>زي الـ entropy، بنحسب Gini لكل child ونعمل متوسط موزون بعدد الصفوف، ونختار الـ split اللي بيدّي <strong>أقل</strong> weighted Gini.</p>
 <p><small>الجدول ده حسابنا؛ الـ 0.459 و 0.5 و 0.32 بيظهروا في ناتج الكود (p10).</small></p>
 <h3>درّب نفسك: Gini كام؟</h3><div class="drill" data-drill="gini"></div>`,
 example:"اسحب كورتين عشوائي من كيس: Gini هو احتمال إنهم يطلعوا من لونين مختلفين. كيس كله أحمر ← 0.",
 mistake:"نسيان الـ \"1 −\" وكتابة Gini = Σ p². ده بيدّي 1 للـ node النقية، والصح 0.",
 linkback:"نفس دور الـ entropy في Lecture 3 p4، بمعادلة أبسط من غير log.",
 q:{text:"Node فيها 6 Yes و 2 No. الـ Gini:",opts:["0.375","0.811","0.25","0.5"],correct:0,why:"1 − 0.75² − 0.25² = 1 − 0.5625 − 0.0625 = 0.375. الـ 0.811 ده entropy مش Gini."}},

{id:"p7",title:"CART على مثال الـ Weekend",
 idea:"10 weekends، Decision = Cinema 6، Tennis 2، Stay In 1، Shopping 1. الشجرة: Parents Yes ← Cinema؛ No ← Weather: Sunny Tennis، Rainy Stay In، Windy ← Money.",
 body:`${T_WEEK}
 <p>شجرة السلايد:</p>
 <figure class="fig">${SVG_WEEK}<figcaption>السلايد بيوقف عند Money (Windy). من الجدول: Windy و Parents = No هما W7 (Poor ← Cinema) و W8 (Rich ← Shopping).</figcaption></figure>
 <h3>ليه Parents في الـ root؟ (حسابنا بالـ Gini)</h3>
 <p>Gini الـ root = 1 − (0.6² + 0.2² + 0.1² + 0.1²) = 0.58.</p>${T_WGINI}
 <p>أقل weighted Gini ← <strong>Parents</strong>. جوه Parents = No: Weather بيدّي 2/5 × 0.5 = 0.2 و Money بيدّي 0.5 ← <strong>Weather</strong>. وجوه Windy يفضل Money.</p>`,
 example:"لو أهلك جايين (Parents = Yes) هتروحوا سينما مهما كان الجو أو الفلوس. ده سؤال بيحسم نص الحالات مرة واحدة.",
 mistake:"افتكار إن CART لازم يكون binary في الحسابات اليدوية. في السلايد Weather اتقسم 3 فروع. (sklearn بس هو اللي بيعمل splits ثنائية دايماً، زي ما هنشوف في p10.)",
 linkback:"نفس منطق Play Tennis، بس بـ Gini بدل Entropy و 4 classes بدل 2.",
 q:{text:"Weekend جديد: Parents = No، Weather = Windy، Money = Rich. القرار:",opts:["Shopping","Cinema","Tennis","Stay In"],correct:0,why:"No ← Weather ← Windy ← Money ← Rich ← Shopping (زي W8). Cinema لو Poor."}},

{id:"p8",title:"DecisionTreeClassifier في sklearn",
 idea:"DecisionTreeClassifier(criterion='gini', splitter='best', max_depth=None, min_samples_split=2, min_samples_leaf=1, …). الـ criterion: gini أو entropy أو log_loss.",
 body:`${PRE(C_CLF_SIG)}
 <table dir="ltr"><tr><th>Parameter</th><th>Default</th><th>Meaning</th></tr>
 <tr><td><code>criterion</code></td><td>'gini'</td><td>{"gini", "entropy", "log_loss"}: quality of a split</td></tr>
 <tr><td><code>max_depth</code></td><td>None</td><td>max levels (None = grow until pure)</td></tr>
 <tr><td><code>min_samples_split</code></td><td>2</td><td>min samples to split a node</td></tr>
 <tr><td><code>min_samples_leaf</code></td><td>1</td><td>min samples in a leaf</td></tr>
 <tr><td><code>random_state</code></td><td>None</td><td>fixes randomness so results repeat</td></tr></table>
 <p>الـ documentation: <span class="qt">Supported criteria are "gini" for the Gini impurity and "log_loss" and "entropy" both for the Shannon information gain.</span></p>
 <p><small>شرح الـ max_depth و min_samples_* مش في السلايد بالتفصيل (السلايد بيذكرهم كأمثلة hyperparameters)؛ إضافة للفهم.</small></p>`,
 example:"max_depth زي إنك تقول للمحقق \"عندك 3 أسئلة بس\": هيضطر يختار أهم الأسئلة ومش هيقدر يحفظ كل تفصيلة.",
 mistake:"سيب max_depth = None على داتا فيها noise. الشجرة هتكبر لحد ما كل leaf نقية، يعني overfitting. تحديد max_depth أو min_samples_leaf بيحد ده.",
 linkback:"الـ hyperparameters دي هي خطوة 1 في الـ Training phase (p1).",
 q:{text:"عايز تخلي الـ Classifier يستخدم Information Gain زي ID3:",opts:["criterion='entropy'","criterion='gini'","splitter='random'","criterion='squared_error'"],correct:0,why:"entropy (أو log_loss) = Shannon information gain."}},

{id:"p9",title:"Decision Tree Regressor",
 idea:"نفس الشجرة بس الـ leaf فيها رقم (متوسط). الـ criteria: MSE (squared_error، default)، Friedman MSE، MAE (absolute_error)، Poisson.",
 body:`<figure class="fig">${SVG_REG}<figcaption>السلايد: "Data: Linearly Dependent" (نقط على خط)، والشجرة الـ leaves فيها أرقام مش classes.</figcaption></figure>
 <h3>الـ Criteria</h3>
 $$\\text{MSE} = \\frac1N\\sum_{i=1}^{N}(y_i - \\bar y)^2 \\qquad \\text{Friedman MSE} = \\sum_{i=1}^{N}(g_i - \\bar g_{\\text{node}})^2$$
 $$\\text{MAE} = \\frac1N\\sum_{i=1}^{N}|y_i - \\tilde y| \\qquad \\text{Poisson} = \\frac1N\\sum_{i=1}^{N}\\Big(y_i\\log\\frac{y_i}{\\hat y_i} - (y_i - \\hat y_i)\\Big)$$
 ${PRE(C_REG_SIG)}
 <p><code>criterion</code>: {"squared_error", "friedman_mse", "absolute_error", "poisson"}، default = "squared_error".</p>
 <h3>درّب نفسك: Classifier ولا Regressor؟</h3><div class="drill" data-drill="crit"></div>`,
 example:"توقع سعر شقة: الشجرة تسأل \"المساحة < 100؟\" ثم \"في القاهرة؟\"، والـ leaf فيها متوسط أسعار الشقق اللي شبهها، مثلاً 1.6 مليون.",
 mistake:"استخدام criterion='gini' مع الـ Regressor. الـ Gini والـ entropy للـ classes بس؛ الـ Regressor بيقيس الخطأ في الأرقام (squared_error وأخواتها).",
 linkback:"Lab 2: KNeighborsRegressor كان بياخد متوسط الجيران. هنا متوسط الـ leaf.",
 q:{text:"أنهي criterion مش متاح في DecisionTreeRegressor؟",opts:["gini","squared_error","absolute_error","poisson"],correct:0,why:"gini للـ Classifier. الباقي من قايمة الـ Regressor."}},

{id:"p10",title:"المثال بالكود: Play Tennis بـ CART",
 idea:"نعمل DataFrame، نحوّل كل عمود لأرقام بـ LabelEncoder، X = كل حاجة غير Play، y = Play، وبعدين DecisionTreeClassifier(criterion='gini', random_state=0).fit(X, y) و plot_tree.",
 body:`<h3>Library</h3>${PRE(C_LIB)}
 <h3>Split Data</h3>${PRE(C_DATA)}
 <p>الـ <code>LabelEncoder</code> بيدّي أرقام بالترتيب الأبجدي:</p>${T_ENC}
 <h3>Train &amp; Evaluate</h3>${PRE(C_TRAIN)}
 <p>"Split Data" هنا معناه فصل الـ features (X) عن الـ target (y)، مش train/test split.</p>`,
 example:"LabelEncoder زي إنك تدّي كل محافظة كود رقمي عشان الكمبيوتر يفهم: Alexandria = 0، Cairo = 1، Giza = 2.",
 mistake:"الفكرة إن الكود بيقيّم الموديل على test set. الكود بيعمل fit على كل الـ 14 صف ويرسم الشجرة بس؛ مفيش train_test_split ولا accuracy. وكمان LabelEncoder بيرتب أبجدياً، فـ Overcast = 0 مش Sunny.",
 linkback:"Lab 2 كان فيه train_test_split و score. هنا الهدف نشوف شكل الشجرة.",
 q:{text:"بعد LabelEncoder، قيمة Outlook = Rain بقت:",opts:["1","0","2","3"],correct:0,why:"أبجدي: Overcast 0، Rain 1، Sunny 2."}},

{id:"p11",title:"قراءة ناتج plot_tree",
 idea:"كل node فيها: الشرط، gini، samples، value = [No, Yes]، class. الـ root: Outlook ≤ 0.5 (يعني Overcast)، gini 0.459، 14، [5, 9]. شجرة sklearn binary فشكلها مختلف عن شجرة ID3.",
 body:`${PRE(C_RESULT)}
 <ul><li><code>Outlook &lt;= 0.5</code> = هل Outlook = Overcast (0)؟ True ← 4 أيام كلهم Yes، gini 0.</li>
 <li><code>value=[5, 9]</code> = 5 No و 9 Yes (بترتيب الـ encoding: No = 0، Yes = 1).</li>
 <li><code>gini=0.459</code> = 1 − (5/14)² − (9/14)².</li>
 <li><code>Humidity &lt;= 0.5</code> = High. <code>Windy &lt;= 0.5</code> = False (Weak).</li>
 <li>في node فيها <code>[1, 1]</code> الـ class المكتوب No (أول class في التعادل).</li></ul>
 <h3>ليه مختلفة عن شجرة ID3؟</h3>
 <p>sklearn بيعمل splits <strong>binary</strong> على أرقام (≤ threshold)، مش فرع لكل قيمة. فـ Outlook اتقسم الأول لـ Overcast مقابل الباقي، وبعدين Humidity على Sunny و Rain مع بعض، وبعدين Outlook تاني (≤ 1.5 = Rain). الشجرة أعمق، بس بتصنف الـ 14 صف صح برضه.</p>
 <p><small>الـ tree ده مكتوب كنص من صورة الـ Result في السلايد (الصورة صغيرة؛ الأرقام اتراجعت على الداتا).</small></p>`,
 example:"زي ما تفتح ملف طالب: samples = عدد الطلاب في المجموعة، value = كام راسب وكام ناجح، gini = قد إيه المجموعة متلخبطة.",
 mistake:"قراءة value=[5, 9] على إنها 5 Yes و 9 No. الترتيب حسب الـ encoding: index 0 = No، index 1 = Yes.",
 linkback:"Gini من p6، والـ encoding من p10.",
 q:{text:"Node: gini = 0.32، samples = 5، value = [4, 1]. ده معناه:",opts:["4 No و 1 Yes، والـ class = No","4 Yes و 1 No","5 Yes","pure node"],correct:0,why:"index 0 = No. وGini = 1 − 0.8² − 0.2² = 0.32."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Decision tree: training phase and testing phase",
 idea:"A flowchart-like model that splits data with yes/no questions until a final decision; supervised, for classification and regression. Training: choose hyperparameters → split on the best feature and threshold → continue until a stopping condition → save the tree. Testing: root to leaf.",
 body:`<p>Agenda: <span class="en">Introduction</span>, <span class="en">Decision Tree Classifier</span>, <span class="en">Decision Tree Regressor</span>, <span class="en">Example</span>.</p>
 <ul><li><strong>Structure</strong>: <span class="qt">A Decision Tree is a flowchart-like model that splits data into branches based on conditions (yes/no questions) until a final decision or prediction is made.</span></li>
 <li><strong>Learning type</strong>: supervised, used for both classification and regression.</li></ul>
 <h3>Training phase</h3>
 <ol><li>Choose the model parameters (<strong><span class="en">Hyperparameter Tuning</span></strong>), e.g. <code>max_depth</code>, <code>min_samples_split</code>, <code>criterion</code> (Gini or Entropy).</li>
 <li>Split the data on the best feature and threshold: highest information gain or lowest impurity.</li>
 <li>Continue splitting each branch until a stopping condition is met (e.g. maximum depth or minimum samples).</li>
 <li>Save the final tree structure.</li></ol>
 <h3>Testing phase</h3>
 <ol><li>Take a new data point.</li><li>Start from the root and follow the decision rules down.</li><li>Reach a leaf node.</li>
 <li>Decide: <strong>classification</strong> → the most common class in that leaf; <strong>regression</strong> → the average (or weighted average) of the leaf values.</li></ol>`,
 example:"Like writing a car-repair guide: in training you write the questions (\"does it start?\" then \"is there a noise?\"); in testing any new car follows them to a diagnosis.",
 mistake:"Thinking the testing phase rebuilds the tree. The tree is built once during training and saved. That is the opposite of KNN, which is lazy and does all the work at test time.",
 linkback:"Lab 2: KNN's training was just storing data. Here training means building the tree with the Max-Gain or Gini rules from Lecture 3.",
 q:{text:"In a regression tree, a leaf holds the values 10, 20 and 30. The prediction:",opts:["20 (the average)","30 (the largest)","The most frequent value","10"],correct:0,why:"Regression → average of the leaf values. The most frequent value is for classification."}},

{id:"p2",title:"Reading a tree: the animal and income examples",
 idea:"Each internal node is a question (True/False or a value) and each leaf an answer. To predict, start at the root and follow the case's values.",
 body:`<figure class="fig">${SVG_ANIMAL}<figcaption>The slide: Color == Yellow? True → Height ≥ 10? (True giraffe, False tiger). False → Height &lt; 10? (True monkey, False elephant).</figcaption></figure>
 <p>The next slide shows a larger buy / don't-buy tree with root <span class="en">Income</span> (High / Medium / Low):</p>
 <ul><li><strong>High</strong> → Age: ≤ 30 No, 31…40 Yes.</li>
 <li><strong>Medium</strong> → Student, with a branch that asks Age again and CR (Fair / Excellent).</li>
 <li><strong>Low</strong> → CR: Fair Yes, Excellent → Age (&gt; 40 No, 31…40 Yes).</li></ul>
 <p>The same feature (Age, CR) can be asked in several branches; each branch has its own questions.</p>`,
 example:"Like a metro map: one starting station (root), lines branching out, and you follow your choices to the last station (leaf).",
 mistake:"Thinking each feature is asked only once in the whole tree. In the income tree, Age is asked under High, under Low and under Medium.",
 linkback:"The same root / internal / leaf structure as Lecture 3 (the credit example).",
 q:{text:"In the animal tree, an animal that is not yellow and is 15 tall:",opts:["Elephant","Monkey","Giraffe","Tiger"],correct:0,why:"Yellow False → Height < 10? False → Elephant. Giraffe needs yellow and tall."}},

{id:"p3",title:"Classifier boundaries: simple, non-linear, complex",
 idea:"Each split draws an axis-parallel line. Iris is separated with two questions; ellipse-shaped data needs a long chain of splits; the California map becomes many rectangles.",
 body:`<h3>Iris: linearly separable</h3>
 <figure class="fig">${SVG_IRIS}<figcaption>The slide plots petal length against petal width; the tree needs only two questions.</figcaption></figure>
 <h3>Ellipse: not linear</h3>
 <p>Red and black points in an ellipse shape. The tree becomes a long chain of questions on x and y (<code>x &lt; 0.98</code>, <code>x &lt; -0.33</code>, <code>y &gt;= 0.13</code>, <code>x &gt;= 0.035</code>, <code>y &lt; -0.3</code>, …) and the plotted boundaries are only vertical and horizontal lines.</p>
 <h3>Complex: California</h3>
 <p>A latitude/longitude map. On the right, the same map is cut into many nested rectangles around the dense areas.</p>
 <p>Why: each question compares one feature with a threshold, so every boundary is vertical or horizontal. Approximating a curve takes many staircase steps.</p>`,
 example:"Like drawing a circle with Lego bricks: you need many bricks in a staircase, and the edge is still not smooth.",
 mistake:"\"Trees cannot handle non-linear data.\" They can, with many splits (a deeper tree), which raises the risk of overfitting.",
 linkback:"This is the lack-of-smoothness limitation from Lecture 3: rectangular, abrupt boundaries.",
 q:{text:"Petal.Length = 4 and Petal.Width = 2.1 in the Iris tree:",opts:["virginica","versicolor","setosa","Unknown"],correct:0,why:"4 is not < 2.5 → Petal.Width < 1.8? No → virginica."}},

{id:"p4",title:"Algorithms: CART and ID3",
 idea:"CART uses the Gini index. ID3 uses the entropy function and information gain. Both look for the purest children.",
 body:`${T_ALG}
 <p>The slide draws: <span class="en">ALGORITHMS</span> → <span class="en">CART</span> (Gini index) and <span class="en">ID3</span> (entropy function, information gain).</p>
 <p>In sklearn, <code>DecisionTreeClassifier</code> implements CART, and <code>criterion</code> picks the measure: <code>"gini"</code> (default), <code>"entropy"</code> or <code>"log_loss"</code>.</p>
 <h3>Practice: CART or ID3?</h3><div class="drill" data-drill="alg"></div>`,
 example:"Two different scales weighing the same thing: both say purer is better, with slightly different numbers.",
 mistake:"\"Gini and entropy give the same numbers.\" No: for 50/50, Gini = 0.5 and entropy = 1. Both are 0 for a pure node, and they usually pick the same split.",
 linkback:"ID3 is what we used in Lecture 3 (Play Tennis and Edibility).",
 q:{text:"The default criterion of DecisionTreeClassifier:",opts:["entropy","gini","log_loss","squared_error"],correct:1,why:"criterion='gini'. squared_error belongs to the regressor."}},

{id:"p5",title:"ID3 on Play Tennis (review with p and n)",
 idea:"P = 9, N = 5, total 14. Entropy with p and n, then I(Attribute) = Σ (pᵢ + nᵢ)/(p + n) · Entropy, and Gain = Entropy(S) − I. Tree: Outlook → Sunny Humidity, Overcast Yes, Rainy Windy.",
 body:`<p>The same Play Tennis table as the lecture (S. No. 1 to 14, Windy = Weak / Strong).</p>
 $$\\text{Entropy} = -\\frac{p}{p+n}\\log_2\\frac{p}{p+n} - \\frac{n}{p+n}\\log_2\\frac{n}{p+n}$$
 $$I(\\text{Attribute}) = \\sum \\frac{p_i+n_i}{p+n}\\,\\text{Entropy}(A), \\qquad \\text{Gain} = \\text{Entropy}(S) - I(\\text{Attribute})$$
 <ul><li><strong>Entropy</strong>: the amount of uncertainty in the dataset.</li><li><strong>Average information</strong>: the weighted entropy after the split.</li><li><strong>Information gain</strong>: the difference in entropy before and after splitting on A.</li></ul>
 <p>The slide's solution: <strong>outlook</strong> → sunny: <strong>humidity</strong> (high no, normal yes); overcast: <strong>yes</strong>; rainy: <strong>windy</strong> (Weak yes, Strong no).</p>
 <p><small>The numbers (0.940, 0.246, …) are worked in detail in Lecture 3.</small></p>`,
 example:"P and N are like the numbers of students who passed and failed; entropy measures how hard it is to guess a random student's result.",
 mistake:"Dividing I(Attribute) by the number of values. The weight (pᵢ + nᵢ)/(p + n) is that value's row count over all rows.",
 linkback:"Lecture 3 p7 to p9: the same calculation and tree.",
 q:{text:"In I(Attribute), the fraction (pᵢ + nᵢ)/(p + n) is:",opts:["The share of positives in that value","The share of all rows that have this value","The entropy","The gain"],correct:1,why:"pᵢ + nᵢ is the row count for value i: that is the weight."}},

{id:"p6",title:"Gini index",
 idea:"Gini = 1 − Σ pⱼ². A pure node → 0. Two classes half and half → 0.5. The split with the lowest weighted Gini wins.",
 body:`$$\\text{Gini} = 1 - \\sum_j p_j^2$$
 <p>$p_j$ is the share of class j in the node.</p>
 <table dir="ltr"><tr><th>Node</th><th>Gini</th></tr>
 <tr><td>4/0 (pure)</td><td>1 − 1 = 0</td></tr>
 <tr><td>5/5</td><td>1 − 0.25 − 0.25 = 0.5</td></tr>
 <tr><td>9/5 (Play Tennis root)</td><td>1 − (9/14)² − (5/14)² = 0.459</td></tr>
 <tr><td>4/1</td><td>1 − 0.64 − 0.04 = 0.32</td></tr>
 <tr><td>3/1</td><td>0.375</td></tr></table>
 <p>As with entropy, compute Gini for each child, take the average weighted by row counts, and choose the split with the <strong>lowest</strong> weighted Gini.</p>
 <p><small>This table is our own; 0.459, 0.5 and 0.32 also appear in the code output (p10).</small></p>
 <h3>Practice: what is the Gini?</h3><div class="drill" data-drill="gini"></div>`,
 example:"Draw two balls at random from a bag: Gini is the chance they have different colours. A bag of only red balls → 0.",
 mistake:"Forgetting the \"1 −\" and writing Gini = Σ p². That gives 1 for a pure node; the correct value is 0.",
 linkback:"Same role as entropy in Lecture 3 p4, with a simpler formula and no logarithm.",
 q:{text:"A node with 6 Yes and 2 No. Its Gini:",opts:["0.375","0.811","0.25","0.5"],correct:0,why:"1 − 0.75² − 0.25² = 1 − 0.5625 − 0.0625 = 0.375. 0.811 is the entropy, not Gini."}},

{id:"p7",title:"CART on the weekend example",
 idea:"10 weekends; decision = Cinema 6, Tennis 2, Stay In 1, Shopping 1. Tree: Parents Yes → Cinema; No → Weather: Sunny Tennis, Rainy Stay In, Windy → Money.",
 body:`${T_WEEK}
 <p>The slide's tree:</p>
 <figure class="fig">${SVG_WEEK}<figcaption>The slide stops at Money (Windy). From the table: Windy with Parents = No is W7 (Poor → Cinema) and W8 (Rich → Shopping).</figcaption></figure>
 <h3>Why Parents at the root? (our Gini calculation)</h3>
 <p>Root Gini = 1 − (0.6² + 0.2² + 0.1² + 0.1²) = 0.58.</p>${T_WGINI}
 <p>Lowest weighted Gini → <strong>Parents</strong>. Inside Parents = No: Weather gives 2/5 × 0.5 = 0.2, Money gives 0.5 → <strong>Weather</strong>. Inside Windy, Money remains.</p>`,
 example:"If your parents are visiting (Parents = Yes) you go to the cinema whatever the weather or money. That one question settles half the cases.",
 mistake:"Thinking CART must be binary in hand calculations. On the slide, Weather splits three ways. (Only sklearn always makes binary splits, as p10 shows.)",
 linkback:"Same logic as Play Tennis, with Gini instead of entropy and 4 classes instead of 2.",
 q:{text:"New weekend: Parents = No, Weather = Windy, Money = Rich. Decision:",opts:["Shopping","Cinema","Tennis","Stay In"],correct:0,why:"No → Weather → Windy → Money → Rich → Shopping (like W8). Cinema would be Poor."}},

{id:"p8",title:"DecisionTreeClassifier in sklearn",
 idea:"DecisionTreeClassifier(criterion='gini', splitter='best', max_depth=None, min_samples_split=2, min_samples_leaf=1, …). criterion: gini, entropy or log_loss.",
 body:`${PRE(C_CLF_SIG)}
 <table dir="ltr"><tr><th>Parameter</th><th>Default</th><th>Meaning</th></tr>
 <tr><td><code>criterion</code></td><td>'gini'</td><td>{"gini", "entropy", "log_loss"}: quality of a split</td></tr>
 <tr><td><code>max_depth</code></td><td>None</td><td>max levels (None = grow until pure)</td></tr>
 <tr><td><code>min_samples_split</code></td><td>2</td><td>min samples to split a node</td></tr>
 <tr><td><code>min_samples_leaf</code></td><td>1</td><td>min samples in a leaf</td></tr>
 <tr><td><code>random_state</code></td><td>None</td><td>fixes randomness so results repeat</td></tr></table>
 <p>The documentation: <span class="qt">Supported criteria are "gini" for the Gini impurity and "log_loss" and "entropy" both for the Shannon information gain.</span></p>
 <p><small>The meanings of max_depth and min_samples_* are not detailed on the slides (they appear as hyperparameter examples); added for understanding.</small></p>`,
 example:"max_depth is like telling a detective \"you get three questions\": they must choose the most important ones and cannot memorise every detail.",
 mistake:"Leaving max_depth = None on noisy data. The tree grows until every leaf is pure, i.e. overfitting. Limiting max_depth or min_samples_leaf controls this.",
 linkback:"These hyperparameters are step 1 of the training phase (p1).",
 q:{text:"To make the classifier use information gain like ID3:",opts:["criterion='entropy'","criterion='gini'","splitter='random'","criterion='squared_error'"],correct:0,why:"entropy (or log_loss) = Shannon information gain."}},

{id:"p9",title:"Decision tree regressor",
 idea:"The same tree, but each leaf holds a number (an average). Criteria: MSE (squared_error, default), Friedman MSE, MAE (absolute_error), Poisson.",
 body:`<figure class="fig">${SVG_REG}<figcaption>The slide: "Data: Linearly Dependent" (points on a line); the tree's leaves hold numbers, not classes.</figcaption></figure>
 <h3>Criteria</h3>
 $$\\text{MSE} = \\frac1N\\sum_{i=1}^{N}(y_i - \\bar y)^2 \\qquad \\text{Friedman MSE} = \\sum_{i=1}^{N}(g_i - \\bar g_{\\text{node}})^2$$
 $$\\text{MAE} = \\frac1N\\sum_{i=1}^{N}|y_i - \\tilde y| \\qquad \\text{Poisson} = \\frac1N\\sum_{i=1}^{N}\\Big(y_i\\log\\frac{y_i}{\\hat y_i} - (y_i - \\hat y_i)\\Big)$$
 ${PRE(C_REG_SIG)}
 <p><code>criterion</code>: {"squared_error", "friedman_mse", "absolute_error", "poisson"}, default "squared_error".</p>
 <h3>Practice: classifier or regressor?</h3><div class="drill" data-drill="crit"></div>`,
 example:"Predicting a flat's price: the tree asks \"area < 100?\" then \"in Cairo?\", and the leaf holds the average price of similar flats, say 1.6 million.",
 mistake:"Using criterion='gini' with the regressor. Gini and entropy are for classes; the regressor measures numeric error (squared_error and the others).",
 linkback:"Lab 2: KNeighborsRegressor averaged the neighbours. Here the leaf is averaged.",
 q:{text:"Which criterion is not available in DecisionTreeRegressor?",opts:["gini","squared_error","absolute_error","poisson"],correct:0,why:"gini is for the classifier. The others are on the regressor's list."}},

{id:"p10",title:"The code example: Play Tennis with CART",
 idea:"Build a DataFrame, turn every column into numbers with LabelEncoder, X = everything except Play, y = Play, then DecisionTreeClassifier(criterion='gini', random_state=0).fit(X, y) and plot_tree.",
 body:`<h3>Library</h3>${PRE(C_LIB)}
 <h3>Split Data</h3>${PRE(C_DATA)}
 <p><code>LabelEncoder</code> assigns numbers in alphabetical order:</p>${T_ENC}
 <h3>Train &amp; Evaluate</h3>${PRE(C_TRAIN)}
 <p>"Split Data" here means separating the features (X) from the target (y), not a train/test split.</p>`,
 example:"LabelEncoder is like giving each governorate a numeric code so the computer can use it: Alexandria = 0, Cairo = 1, Giza = 2.",
 mistake:"Assuming the code evaluates on a test set. It fits on all 14 rows and draws the tree; there is no train_test_split and no accuracy. Also, LabelEncoder sorts alphabetically, so Overcast = 0, not Sunny.",
 linkback:"Lab 2 used train_test_split and score. Here the goal is to see the tree.",
 q:{text:"After LabelEncoder, Outlook = Rain becomes:",opts:["1","0","2","3"],correct:0,why:"Alphabetical: Overcast 0, Rain 1, Sunny 2."}},

{id:"p11",title:"Reading the plot_tree output",
 idea:"Each node shows: the condition, gini, samples, value = [No, Yes], class. Root: Outlook ≤ 0.5 (i.e. Overcast), gini 0.459, 14, [5, 9]. sklearn's tree is binary, so it looks different from the ID3 tree.",
 body:`${PRE(C_RESULT)}
 <ul><li><code>Outlook &lt;= 0.5</code> = is Outlook Overcast (0)? True → 4 days, all Yes, gini 0.</li>
 <li><code>value=[5, 9]</code> = 5 No and 9 Yes (encoding order: No = 0, Yes = 1).</li>
 <li><code>gini=0.459</code> = 1 − (5/14)² − (9/14)².</li>
 <li><code>Humidity &lt;= 0.5</code> = High. <code>Windy &lt;= 0.5</code> = False (Weak).</li>
 <li>A node with <code>[1, 1]</code> shows class No (the first class wins a tie).</li></ul>
 <h3>Why it differs from the ID3 tree</h3>
 <p>sklearn makes <strong>binary</strong> splits on numbers (≤ threshold), not one branch per value. So Outlook is first split into Overcast versus the rest, then Humidity on Sunny and Rain together, then Outlook again (≤ 1.5 = Rain). The tree is deeper but still classifies all 14 rows correctly.</p>
 <p><small>This tree is transcribed as text from the slide's Result image (the image is small; the numbers were checked against the data).</small></p>`,
 example:"Like reading a student file: samples = how many students in the group, value = how many failed and passed, gini = how mixed the group is.",
 mistake:"Reading value=[5, 9] as 5 Yes and 9 No. The order follows the encoding: index 0 = No, index 1 = Yes.",
 linkback:"Gini from p6, encoding from p10.",
 q:{text:"A node: gini = 0.32, samples = 5, value = [4, 1]. This means:",opts:["4 No and 1 Yes, class = No","4 Yes and 1 No","5 Yes","A pure node"],correct:0,why:"Index 0 = No, and Gini = 1 − 0.8² − 0.2² = 0.32."}}
];

const LECTURE={
key:"machine-learning/lab03",
kind:"lab",
title:"Machine Learning - Lab 3",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:3,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lab 3",sub:"Decision Tree بـ scikit-learn: CART و ID3، Classifier و Regressor · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">Decision Tree lab 3</span>.'},
 en:{title:"Machine Learning · Lab 3",sub:"Decision trees with scikit-learn: CART and ID3, classifier and regressor · study guide",
     foot:'All content comes from the <span class="en">Decision Tree lab 3</span> slides.'}
},
parts:{ar:AR,en:EN},
drills:{
 alg:{choices:[{v:"c",label:"CART"},{v:"i",label:"ID3"}],
  ar:[{t:"Gini index",a:"c",why:"CART."},{t:"Entropy function",a:"i",why:"ID3."},{t:"Information gain",a:"i",why:"ID3."},{t:"sklearn DecisionTreeClassifier بالـ default",a:"c",why:"criterion='gini'."},{t:"1 − Σ p²",a:"c",why:"معادلة Gini."},{t:"−Σ p log₂ p",a:"i",why:"Entropy."}],
  en:[{t:"Gini index",a:"c",why:"CART."},{t:"Entropy function",a:"i",why:"ID3."},{t:"Information gain",a:"i",why:"ID3."},{t:"sklearn DecisionTreeClassifier by default",a:"c",why:"criterion='gini'."},{t:"1 − Σ p²",a:"c",why:"The Gini formula."},{t:"−Σ p log₂ p",a:"i",why:"Entropy."}]},
 gini:{choices:[{v:"0",label:"0"},{v:"32",label:"0.32"},{v:"375",label:"0.375"},{v:"444",label:"0.444"},{v:"5",label:"0.5"}],
  ar:[{t:"5 Yes، 0 No",a:"0",why:"pure."},{t:"2 Yes، 2 No",a:"5",why:"1 − 0.25 − 0.25."},{t:"4 Yes، 1 No",a:"32",why:"1 − 0.64 − 0.04."},{t:"3 Yes، 1 No",a:"375",why:"1 − 0.5625 − 0.0625."},{t:"2 Yes، 1 No",a:"444",why:"1 − 4/9 − 1/9."},{t:"1 Yes، 4 No",a:"32",why:"نفس 4:1."}],
  en:[{t:"5 Yes, 0 No",a:"0",why:"Pure."},{t:"2 Yes, 2 No",a:"5",why:"1 − 0.25 − 0.25."},{t:"4 Yes, 1 No",a:"32",why:"1 − 0.64 − 0.04."},{t:"3 Yes, 1 No",a:"375",why:"1 − 0.5625 − 0.0625."},{t:"2 Yes, 1 No",a:"444",why:"1 − 4/9 − 1/9."},{t:"1 Yes, 4 No",a:"32",why:"Same as 4:1."}]},
 crit:{choices:[{v:"c",label:"Classifier"},{v:"r",label:"Regressor"}],
  ar:[{t:"gini",a:"c",why:"impurity للـ classes."},{t:"squared_error",a:"r",why:"default الـ Regressor."},{t:"entropy",a:"c",why:"Information gain."},{t:"friedman_mse",a:"r",why:"Regressor."},{t:"absolute_error",a:"r",why:"MAE."},{t:"log_loss",a:"c",why:"Shannon information gain."},{t:"poisson",a:"r",why:"Poisson loss."}],
  en:[{t:"gini",a:"c",why:"Class impurity."},{t:"squared_error",a:"r",why:"Regressor default."},{t:"entropy",a:"c",why:"Information gain."},{t:"friedman_mse",a:"r",why:"Regressor."},{t:"absolute_error",a:"r",why:"MAE."},{t:"log_loss",a:"c",why:"Shannon information gain."},{t:"poisson",a:"r",why:"Poisson loss."}]}
},
final:{
ar:[
 {text:"في الـ Testing phase للـ classification، القرار في الـ leaf:",opts:["المتوسط","أكتر class متكرر","أول مثال","الـ Gini"],correct:1,part:"p1",why:"Regression ← average، classification ← most common class."},
 {text:"max_depth و min_samples_split و criterion أمثلة على:",opts:["Hyperparameters","Features","Labels","Leaf values"],correct:0,part:"p1",why:"خطوة Hyperparameter Tuning."},
 {text:"حدود الـ decision tree في الرسم دايماً:",opts:["دواير","خطوط موازية للمحاور (مستطيلات)","منحنيات ناعمة","خط مايل واحد"],correct:1,part:"p3",why:"كل split = feature واحدة مع threshold."},
 {text:"CART بيستخدم:",opts:["Entropy","Gini index","MSE بس","Distance"],correct:1,part:"p4",why:"CART ← Gini، ID3 ← Entropy/IG."},
 {text:"Gini لـ node فيها 5 Yes و 5 No:",opts:["1","0.5","0","0.25"],correct:1,part:"p6",why:"1 − 0.25 − 0.25. الـ entropy هي اللي = 1."},
 {text:"Gini الـ root في Play Tennis (9 Yes، 5 No):",opts:["0.940","0.459","0.5","0.246"],correct:1,part:"p6",why:"0.940 دي الـ entropy."},
 {text:"في مثال الـ Weekend، الـ root:",opts:["Weather","Money","Parents","Decision"],correct:2,part:"p7",why:"Parents Yes كلها Cinema، أقل weighted Gini (0.36)."},
 {text:"Weekend: Parents = No و Weather = Sunny:",opts:["Tennis","Cinema","Stay In","Shopping"],correct:0,part:"p7",why:"W2 و W10."},
 {text:"criterion='entropy' في DecisionTreeClassifier بيدّي:",opts:["Shannon information gain","Gini impurity","Squared error","Poisson"],correct:0,part:"p8",why:"entropy و log_loss = Shannon information gain."},
 {text:"default criterion في DecisionTreeRegressor:",opts:["gini","squared_error","absolute_error","friedman_mse"],correct:1,part:"p9",why:"default='squared_error'."},
 {text:"الـ Regressor tree الـ leaf بتاعته فيها:",opts:["class","رقم (متوسط)","Gini","سؤال"],correct:1,part:"p9",why:"زي 1.6 و −3.5 و 0.5 في السلايد."},
 {text:"ليه استخدمنا LabelEncoder في المثال؟",opts:["عشان sklearn محتاج أرقام مش نصوص","عشان نعمل normalization","عشان نقسم train/test","عشان نختار الـ criterion"],correct:0,part:"p10",why:"Encode categorical variables as numbers."},
 {text:"في ناتج plot_tree، value=[5, 9] معناها:",opts:["5 No و 9 Yes","5 Yes و 9 No","depth 5","gini 0.59"],correct:0,part:"p11",why:"No = 0 أول index."},
 {text:"ليه شجرة sklearn للـ Play Tennis أعمق من شجرة ID3؟",opts:["عشان Gini غلط","لأن الـ splits binary على أرقام (≤ threshold)","عشان random_state","عشان الداتا اتغيرت"],correct:1,part:"p11",why:"مش فرع لكل قيمة، فـ Outlook اتسأل مرتين."}],
en:[
 {text:"In the testing phase for classification, the leaf decision is:",opts:["The average","The most common class","The first example","The Gini"],correct:1,part:"p1",why:"Regression → average, classification → most common class."},
 {text:"max_depth, min_samples_split and criterion are examples of:",opts:["Hyperparameters","Features","Labels","Leaf values"],correct:0,part:"p1",why:"The hyperparameter tuning step."},
 {text:"A decision tree's plotted boundaries are always:",opts:["Circles","Axis-parallel lines (rectangles)","Smooth curves","One diagonal line"],correct:1,part:"p3",why:"Each split = one feature against a threshold."},
 {text:"CART uses:",opts:["Entropy","Gini index","MSE only","Distance"],correct:1,part:"p4",why:"CART → Gini, ID3 → entropy / IG."},
 {text:"Gini of a node with 5 Yes and 5 No:",opts:["1","0.5","0","0.25"],correct:1,part:"p6",why:"1 − 0.25 − 0.25. It is entropy that equals 1."},
 {text:"Gini at the Play Tennis root (9 Yes, 5 No):",opts:["0.940","0.459","0.5","0.246"],correct:1,part:"p6",why:"0.940 is the entropy."},
 {text:"In the weekend example, the root is:",opts:["Weather","Money","Parents","Decision"],correct:2,part:"p7",why:"Parents Yes is all Cinema; lowest weighted Gini (0.36)."},
 {text:"Weekend: Parents = No and Weather = Sunny:",opts:["Tennis","Cinema","Stay In","Shopping"],correct:0,part:"p7",why:"W2 and W10."},
 {text:"criterion='entropy' in DecisionTreeClassifier gives:",opts:["Shannon information gain","Gini impurity","Squared error","Poisson"],correct:0,part:"p8",why:"entropy and log_loss = Shannon information gain."},
 {text:"The default criterion of DecisionTreeRegressor:",opts:["gini","squared_error","absolute_error","friedman_mse"],correct:1,part:"p9",why:"default='squared_error'."},
 {text:"A regression tree's leaf holds:",opts:["A class","A number (an average)","A Gini value","A question"],correct:1,part:"p9",why:"Like 1.6, −3.5 and 0.5 on the slide."},
 {text:"Why is LabelEncoder used in the example?",opts:["sklearn needs numbers, not strings","For normalization","For a train/test split","To choose the criterion"],correct:0,part:"p10",why:"Encode categorical variables as numbers."},
 {text:"In plot_tree output, value=[5, 9] means:",opts:["5 No and 9 Yes","5 Yes and 9 No","Depth 5","Gini 0.59"],correct:0,part:"p11",why:"No = 0 is the first index."},
 {text:"Why is sklearn's Play Tennis tree deeper than the ID3 tree?",opts:["Gini is wrong","Splits are binary on numbers (≤ threshold)","random_state","The data changed"],correct:1,part:"p11",why:"Not one branch per value, so Outlook is asked twice."}]
},
keyPoints:{
ar:[
 "Training: hyperparameters (max_depth، min_samples_split، criterion) ← أحسن feature/threshold ← stopping condition ← احفظ. Testing: root ← leaf؛ classification أكتر class، regression متوسط.",
 "الحدود axis-parallel مستطيلات: Iris سؤالين، Ellipse سلسلة طويلة، California مستطيلات كتير.",
 "CART ← Gini = 1 − Σ p² (pure 0، 50/50 = 0.5، 9/5 = 0.459). ID3 ← Entropy + Information Gain.",
 "Weekend: Parents (Yes ← Cinema) ← Weather (Sunny Tennis، Rainy Stay In، Windy ← Money).",
 "DecisionTreeClassifier: criterion gini (default) / entropy / log_loss. DecisionTreeRegressor: squared_error (default) / friedman_mse / absolute_error / poisson.",
 "الكود: DataFrame ← LabelEncoder (أبجدي: Overcast 0، Rain 1، Sunny 2) ← X = drop('Play')، y = Play ← fit ← plot_tree.",
 "plot_tree: gini، samples، value = [No, Yes]، class. sklearn binary فـ Outlook ≤ 0.5 = Overcast في الـ root."],
en:[
 "Training: hyperparameters (max_depth, min_samples_split, criterion) → best feature/threshold → stopping condition → save. Testing: root → leaf; classification most common class, regression average.",
 "Boundaries are axis-parallel rectangles: Iris needs two questions, the ellipse a long chain, California many rectangles.",
 "CART → Gini = 1 − Σ p² (pure 0, 50/50 = 0.5, 9/5 = 0.459). ID3 → entropy + information gain.",
 "Weekend: Parents (Yes → Cinema) → Weather (Sunny Tennis, Rainy Stay In, Windy → Money).",
 "DecisionTreeClassifier: criterion gini (default) / entropy / log_loss. DecisionTreeRegressor: squared_error (default) / friedman_mse / absolute_error / poisson.",
 "Code: DataFrame → LabelEncoder (alphabetical: Overcast 0, Rain 1, Sunny 2) → X = drop('Play'), y = Play → fit → plot_tree.",
 "plot_tree: gini, samples, value = [No, Yes], class. sklearn is binary, so Outlook ≤ 0.5 = Overcast at the root."]
},
glossary:[
 ["Hyperparameter tuning","اختيار إعدادات الموديل قبل الـ training","Choosing model settings before training"],
 ["max_depth","أقصى عمق للشجرة","Maximum tree depth"],
 ["min_samples_split","أقل عدد عينات عشان نقسم node","Minimum samples to split a node"],
 ["Stopping condition","شرط وقف التقسيم","When splitting stops"],
 ["CART","algorithm بيستخدم Gini","Algorithm using Gini"],
 ["ID3","algorithm بيستخدم Entropy و IG","Algorithm using entropy and IG"],
 ["Gini index","1 − Σ p²","1 − Σ p²"],
 ["criterion","مقياس جودة الـ split في sklearn","Split-quality measure in sklearn"],
 ["squared_error / friedman_mse / absolute_error / poisson","criteria الـ Regressor","Regressor criteria"],
 ["LabelEncoder","بيحوّل الفئات لأرقام بالترتيب الأبجدي","Turns categories into numbers alphabetically"],
 ["plot_tree","بيرسم الشجرة","Draws the fitted tree"],
 ["export_text","بيطبع الشجرة كنص","Prints the tree as text"],
 ["samples / value","عدد العينات / عدد كل class في الـ node","Sample count / per-class counts in the node"]
],
tables:[
 {title:{ar:"Classifier مقابل Regressor",en:"Classifier vs regressor"},head:{ar:["","Classifier","Regressor"],en:["","Classifier","Regressor"]},en:[1,2],
  rows:[[{ar:"الـ leaf",en:"Leaf"},"most common class","average"],[{ar:"criterion",en:"Criterion"},"gini (default), entropy, log_loss","squared_error (default), friedman_mse, absolute_error, poisson"],["sklearn","DecisionTreeClassifier","DecisionTreeRegressor"]]}
]
};
