/* Machine Learning · Lecture 2 · KNN & Model Evaluation (Fall 2025)
   Source: "Lecture 2/Lec 2 - KNN & Model evaluation.pdf" (42 slides) + Sheet 1 (Q1, Q4) + Midterm Revision (Q1, Q2). */

const T_EX=`<table><tr><th>Brightness</th><th>Saturation</th><th>Class</th><th>Distance to (20, 35)</th></tr>
<tr><td>10</td><td>25</td><td>Red</td><td>14.14 <small>(slide: 10)</small></td></tr>
<tr><td>40</td><td>20</td><td>Red</td><td>25</td></tr>
<tr><td>50</td><td>50</td><td>Blue</td><td>33.54</td></tr>
<tr><td>25</td><td>80</td><td>Blue</td><td>45.28</td></tr>
<tr><td>60</td><td>10</td><td>Red</td><td>47.17</td></tr>
<tr><td>70</td><td>70</td><td>Blue</td><td>61.03</td></tr>
<tr><td>60</td><td>90</td><td>Blue</td><td>68.01</td></tr></table>`;
const T_IRIS=`<table><tr><th>Sepal L</th><th>Sepal W</th><th>Species</th><th>Distance to (5.2, 3.1)</th></tr>
<tr><td>5.1</td><td>3.3</td><td>Setosa</td><td>0.224</td></tr>
<tr><td>5.4</td><td>3.4</td><td>Setosa</td><td>0.361</td></tr>
<tr><td>5.1</td><td>2.5</td><td>Versicolor</td><td>0.608</td></tr>
<tr><td>5.3</td><td>3.7</td><td>Setosa</td><td>0.608</td></tr>
<tr><td>5.8</td><td>2.8</td><td>Virginica</td><td>0.671</td></tr>
<tr><td colspan="4"><small>next: 5.1, 3.8 Setosa 0.707 · 5.5, 2.4 Versicolor 0.762 · … the rest are farther</small></td></tr></table>`;
const CM=(fp,tn,tp,fn)=>`<table class="cm"><tr><th></th><th>Pred. positive</th><th>Pred. negative</th></tr><tr><th>Actual negative</th><td>FP = ${fp}</td><td>TN = ${tn}</td></tr><tr><th>Actual positive</th><td>TP = ${tp}</td><td>FN = ${fn}</td></tr></table>`;
const SVG_FIT=`<svg viewBox="0 0 480 150" width="100%" style="max-width:520px" role="img" aria-label="Underfitting, desired fit, overfitting">
<g font-family="system-ui" font-size="13" fill="currentColor" text-anchor="middle">
${[0,1,2].map(k=>{const x=k*160;const pts=[[20,110],[40,80],[60,95],[80,55],[100,70],[120,35],[140,45]];
 const dots=pts.map(([a,b])=>`<circle cx="${x+a}" cy="${b}" r="4" fill="currentColor"/>`).join("");
 const line=k===0?`<line x1="${x+10}" y1="75" x2="${x+150}" y2="75" stroke="#c00000" stroke-width="2.5"/>`:
  k===1?`<path d="M${x+10} 115 Q ${x+80} 70 ${x+150} 35" fill="none" stroke="#c00000" stroke-width="2.5"/>`:
  `<polyline points="${pts.map(([a,b])=>`${x+a},${b}`).join(" ")}" fill="none" stroke="#c00000" stroke-width="2.5"/>`;
 return dots+line+`<text x="${x+80}" y="140">${["Underfitting","Desired","Overfitting"][k]}</text>`;}).join("")}
</g></svg>`;
const SVG_KNN=`<svg viewBox="0 0 320 220" width="100%" style="max-width:360px" role="img" aria-label="KNN with K=5">
<g font-family="system-ui" font-size="12" fill="currentColor">
<circle cx="150" cy="110" r="62" fill="var(--accent-soft)" stroke="currentColor" stroke-dasharray="5 4"/>
${[[100,120],[120,150],[130,90],[90,160],[70,130],[60,170]].map(([a,b])=>`<text x="${a}" y="${b}" fill="#c00000" font-size="20" text-anchor="middle">+</text>`).join("")}
${[[185,100],[200,70],[230,60],[250,90],[240,40],[270,70]].map(([a,b])=>`<text x="${a}" y="${b}" fill="#1a7f37" font-size="20" text-anchor="middle">+</text>`).join("")}
<circle cx="150" cy="108" r="6" fill="currentColor"/><text x="160" y="125">new point</text>
<text x="10" y="200">K = 5: Category 1 (red) 3</text><text x="10" y="216">Category 2 (green) 2 → Category 1</text>
</g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ ML Pipeline: من الداتا للـ deployment",
 idea:"٧ خطوات: Data Collection ← Data Preprocessing ← Feature Engineering & Selection ← Model Selection ← Training ← Evaluation ← Deployment & Monitoring. والـ preprocessing فيه cleaning و transformation و splitting لـ train و validation و test.",
 body:`<p>السلايد بيرسم الـ <span class="en">Machine Learning Life Cycle</span> كدايرة بالـ ٧ خطوات:</p>
 <ol><li><span class="en">Data Collection</span></li><li><span class="en">Data Preprocessing</span></li><li><span class="en">Feature Engineering &amp; Selection</span></li><li><span class="en">Model Selection</span></li><li><span class="en">Training</span></li><li><span class="en">Evaluation</span></li><li><span class="en">Deployment &amp; Monitoring</span></li></ol>
 <h3>Data Collection &amp; Preprocessing</h3>
 <ul><li><strong>Data Collection</strong>: جمع الداتا من databases و sensors و APIs والويب.</li>
 <li><strong>Data Cleaning</strong>: التعامل مع الـ missing values والـ duplicates والـ noise.</li>
 <li><strong>Data Transformation</strong>: <span class="en">normalization</span> و <span class="en">standardization</span> و <span class="en">encoding</span>.</li>
 <li><strong>Splitting</strong>: تقسيم لـ <span class="en">Train</span> و <span class="en">validation</span> و <span class="en">test</span> sets.</li></ul>
 <h3>Feature Engineering &amp; Selection</h3>
 <ul><li>عمل features جديدة من الداتا الخام.</li><li><span class="en">Dimensionality reduction</span> (PCA, LDA).</li><li>اختيار أهم الـ features (<span class="en">filter, wrapper, embedded methods</span>).</li><li>بيقلل الـ overfitting ويحسّن الـ accuracy.</li></ul>`,
 example:"زي تجهيز طبخة كبيرة: تشتري (Collection)، تنضّف وتقطّع (Preprocessing)، تختار المكونات المهمة وتعمل صوص جديد منها (Feature engineering)، تختار الوصفة (Model selection)، تطبخ (Training)، تدوق (Evaluation)، وبعدين تقدّم وتشوف رأي الناس (Deployment & Monitoring).",
 mistake:"افتكار إن الـ Evaluation بتحصل على نفس الداتا اللي اتدرب عليها الموديل. لازم test set منفصل، وده سبب خطوة الـ Splitting.",
 linkback:"Lab 1 كان كله خطوة Data Cleaning (missing و duplicates و outliers). هنا بنشوف مكانها في الـ pipeline كله.",
 q:{text:"PCA و LDA تبع أنهي خطوة؟",opts:["Data Collection","Feature Engineering & Selection (dimensionality reduction)","Evaluation","Deployment"],correct:1,why:"Dimensionality reduction (PCA, LDA) جزء من Feature Engineering & Selection."}},

{id:"p2",title:"أنواع الـ Features",
 idea:"٥ أنواع: Numerical و Categorical و Text و Image و Time-Series. الـ Numerical: continuous (أي رقم في مدى) أو discrete (أعداد). الـ Categorical: nominal (من غير ترتيب) أو ordinal (ليها ترتيب).",
 body:`<ol><li><strong>Numerical Features</strong></li><li><strong>Categorical Features</strong></li><li><strong>Text Features</strong>: كلمات وجمل ومستندات (NLP).</li><li><strong>Image Features</strong>: pixels و shapes و edges (computer vision).</li><li><strong>Time-Series Features</strong>: داتا متتابعة زمنياً (sensor data).</li></ol>
 <table><tr><th>النوع</th><th>الفرع</th><th>تعريف السلايد</th><th>مثال</th></tr>
 <tr><td rowspan="2">Numerical</td><td class="en">Continuous</td><td>Values can take any number within a range</td><td>height, temperature</td></tr>
 <tr><td class="en">Discrete</td><td>Countable numbers</td><td>number of children, items purchased</td></tr>
 <tr><td rowspan="2">Categorical</td><td class="en">Nominal</td><td>Categories with <em>no natural order</em></td><td>gender, country, color</td></tr>
 <tr><td class="en">Ordinal</td><td>Categories with a <em>meaningful order</em></td><td>Education = {High School &lt; Bachelor &lt; Master &lt; PhD}</td></tr></table>
 <h3>صنّف الـ feature</h3>
 <div class="drill" data-drill="ft"></div>`,
 example:"في استمارة تقديم شغل: المرتب المطلوب continuous، عدد سنين الخبرة discrete، المحافظة nominal، والمؤهل (ثانوي، بكالوريوس، ماجستير) ordinal.",
 mistake:"اعتبار أي حاجة مكتوبة بأرقام numerical. كود المحافظة (1 القاهرة، 2 الجيزة) أرقام بس nominal: مفيش معنى إن 2 أكبر من 1.",
 linkback:"في Lab 1 شفنا cholesterol (1، 2، 3) ordinal، و gender (1، 2) nominal، و weight continuous.",
 q:{text:"\"Rating: Poor < Average < Good\" نوعه:",opts:["Continuous","Discrete","Nominal","Ordinal"],correct:3,why:"Categories with a meaningful order = Ordinal."}},

{id:"p3",title:"Training و Evaluation، و Overfitting و Underfitting",
 idea:"المهم الـ generalization: الموديل يشتغل كويس على داتا جديدة. Overfitting = حفظ تفاصيل الـ training (والـ noise) فبيفشل على الجديد. Underfitting = متعلمش كفاية من الـ training أو الداتا مكفتش.",
 body:`<ul><li><strong>Training</strong>: إدخال الداتا للـ algorithm (Decision Trees, Neural Networks).</li><li><strong>Evaluation</strong>: metrics زي accuracy و precision و recall و F1-score.</li><li><strong>Cross-validation</strong>: بتضمن الـ generalization.</li></ul>
 <p><strong>We care about generalization to new (unseen) examples.</strong></p>
 <figure class="fig">${SVG_FIT}<figcaption>السلايد بيرسم ٣ حالات للـ regression وللـ classification: خط مستقيم مش ماسك الداتا، منحنى معقول، وخط ملفوف بيعدّي على كل نقطة.</figcaption></figure>
 <table><tr><th></th><th>تعريف السلايد</th></tr>
 <tr><td><strong>Overfitting</strong></td><td>It occurs when you pay too much attention to the specifics of the training data, and are not able to generalize well. Often, this means that your model is fitting <strong>noise</strong>.</td></tr>
 <tr><td><strong>Underfitting</strong></td><td>Learning algorithm had the opportunity to learn more from training data, but didn't. Or didn't have sufficient data to learn from.</td></tr></table>`,
 example:"Overfitting زي طالب حافظ إجابات امتحانات السنين اللي فاتت حرف حرف: لو السؤال اتغير كلمة، يقع. Underfitting زي طالب قرا العناوين بس: مش عارف حاجة لا في القديم ولا الجديد.",
 mistake:"افتكار إن accuracy 100% على الـ training data حاجة كويسة دايماً. غالباً معناها overfitting، والمهم الأداء على الـ test.",
 linkback:"الـ test set اللي جه من خطوة Splitting (جزء 1) هو اللي بيكشف الـ overfitting.",
 q:{text:"موديل training accuracy = 99% و test accuracy = 60%. ده:",opts:["Underfitting","Overfitting","Generalization ممتاز","Data imbalance بس"],correct:1,why:"حافظ الـ training (و الـ noise) ومش بيعمّم على الجديد."}},

{id:"p4",title:"الـ K-NN: الفكرة",
 idea:"KNN بيصنّف نقطة جديدة حسب جيرانها الأقرب. هو non-parametric (مفيش معادلة بمعاملات)، و instance-based (بيحتفظ بالأمثلة نفسها)، و lazy (مفيش training: الشغل كله وقت الـ prediction).",
 body:`<p><span class="en">K-NN Intuition</span>:</p>
 <ul><li><strong>Non-parametric</strong> classification algorithm.</li><li><strong>Instance based</strong> algorithm.</li><li><strong>Lazy learning</strong> algorithm. (صورة السلايد دب قطبي نايم: "I'm NOT lazy, I'm HIGHLY motivated to do NOTHING".)</li></ul>
 <p><strong>What K-NN does for you</strong>: السلايد بيرسم Category 1 (أحمر) و Category 2 (أخضر) ونقطة جديدة رمادي بينهم. بعد KNN، النقطة اتحطت في Category 1.</p>
 <p>الـ lecture بيلخّص: عندنا training set كله labels. لما تيجي نقطة جديدة من غير label، بنقارنها بـ <strong>every</strong> piece of existing data، نختار أقرب k (عادةً أقل من 20)، وناخد <strong>majority vote</strong>.</p>`,
 example:"لو اتنقلت حي جديد وعايز تعرف تشجع أهلي ولا زمالك من غير ما تسأل: تبص على أقرب ٥ جيران. لو ٣ أهلاوية و ٢ زملكاوية، غالباً المنطقة أهلاوية.",
 mistake:"افتكار إن \"lazy\" يعني بطيء أو وحش. معناه إنه مش بيتعلم أي حاجة وقت الـ training (بيخزن الداتا بس)، والحساب كله بيحصل وقت التنبؤ، فالـ prediction هو اللي ممكن يبقى بطيء.",
 linkback:"KNN هو تاني موضوع في Course Topics، وده classification (لو بنتنبأ بفئة) زي ما فرّقنا في Lecture 1.",
 q:{text:"ليه KNN اسمه lazy learner؟",opts:["لأنه بطيء في التدريب","لأنه مش بيبني model في الـ training وبيأجل الحساب لوقت الـ prediction","لأنه بيستخدم أمثلة قليلة","لأنه unsupervised"],correct:1,why:"Training = تخزين الداتا بس، والحساب كله وقت التصنيف."}},

{id:"p5",title:"خطوات الـ KNN والـ Euclidean Distance",
 idea:"١: اختار K. ٢: خد أقرب K جار حسب الـ Euclidean distance. ٣: عِد كل category بين الـ K. ٤: حط النقطة في الـ category الأكتر. والـ Euclidean = √((x₂−x₁)² + (y₂−y₁)²).",
 body:`<ol><li>STEP 1: Choose the number <strong>K</strong> of neighbors (السلايد: K = 5).</li><li>STEP 2: Take the K nearest neighbors of the new data point, according to the <strong>Euclidean distance</strong>.</li><li>STEP 3: Among these K neighbors, count the number of data points in each category.</li><li>STEP 4: Assign the new data point to the category where you counted the most neighbors. ← <em>Your Model is Ready</em></li></ol>
 <p>$$d(P_1, P_2) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$</p>
 <figure class="fig">${SVG_KNN}<figcaption>السلايد: من الـ ٥ جيران، Category 1: 3 neighbors و Category 2: 2 neighbors ← Category 1.</figcaption></figure>`,
 example:"المسافة الإقليدية هي المسافة \"زي ما الغراب بيطير\": خط مستقيم بين نقطتين على الخريطة، مش طريق الشوارع.",
 mistake:"نسيان الجذر التربيعي أو التربيع. (20−40)² = 400 مش −400، والفرق بالسالب بيتربع فيبقى موجب.",
 linkback:"ده تفصيل الـ majority vote اللي في الجزء اللي فات.",
 q:{text:"المسافة الإقليدية بين (1, 2) و (4, 6):",opts:["7","5","25","√7"],correct:1,why:"√((4−1)² + (6−2)²) = √(9 + 16) = √25 = 5."}},

{id:"p6",title:"مثال السلايد: Brightness و Saturation",
 idea:"النقطة الجديدة (20, 35). نحسب المسافة لكل صف، نرتب، وناخد أقرب 5: Red و Red و Blue و Blue و Red ← Red. (السلايد غلطان في مسافة (10, 25): الصح 14.14 مش 10، والنتيجة متغيرتش.)",
 body:`<p>أول صف: </p><p>$$d_1 = \\sqrt{(20-40)^2 + (35-20)^2} = \\sqrt{400 + 225} = \\sqrt{625} = 25$$</p>
 ${T_EX}
 <p>بعد الترتيب وناخد <strong>K = 5</strong>: Red (14.14) و Red (25) و Blue (33.54) و Blue (45.28) و Red (47.17). Red = 3، Blue = 2 ← <strong>Red</strong>.</p>
 <p><strong>تنبيه:</strong> السلايد كاتب مسافة (10, 25) = 10، بس $\\sqrt{(20-10)^2 + (35-25)^2} = \\sqrt{100+100} = \\sqrt{200} \\approx 14.14$. والسلايد كاتب 45 لـ (25, 80) والدقيق 45.28. الترتيب والإجابة نفسهم.</p>`,
 example:"زي ما تدوّر على أقرب ٥ صيدليات لبيتك: تحسب المسافة لكل واحدة، ترتبهم، وتاخد أول ٥.",
 mistake:"إنك تاخد أول ٥ صفوف في الجدول الأصلي من غير ما ترتب بالمسافة. لازم تحسب كل المسافات وترتب الأول.",
 linkback:"تطبيق مباشر للخطوات الأربعة والـ Euclidean (الجزء اللي فات).",
 q:{text:"في نفس المثال لو K = 3، النتيجة:",opts:["Red","Blue","تعادل","مينفعش"],correct:0,why:"أقرب ٣: Red (14.14) و Red (25) و Blue (33.54) ← Red 2 مقابل 1."}},

{id:"p7",title:"مقاييس المسافة: Euclidean و Manhattan و Minkowski و Hamming",
 idea:"للمتغيرات الـ continuous: Euclidean (√Σ(x−y)²) و Manhattan (Σ|x−y|) و Minkowski ((Σ|x−y|^q)^(1/q)). للـ categorical: Hamming (عدد الخانات المختلفة: نفس القيمة 0، مختلفة 1).",
 body:`<table><tr><th>نوع المتغيرات</th><th>المقياس</th><th>المعادلة</th></tr>
 <tr><td rowspan="3">continuous</td><td class="en">Euclidean</td><td>$\\sqrt{\\sum_{i=1}^{k}(x_i - y_i)^2}$</td></tr>
 <tr><td class="en">Manhattan</td><td>$\\sum_{i=1}^{k}|x_i - y_i|$</td></tr>
 <tr><td class="en">Minkowski</td><td>$\\left(\\sum_{i=1}^{k}|x_i - y_i|^q\\right)^{1/q}$</td></tr>
 <tr><td>categorical</td><td class="en">Hamming</td><td>$D_H = \\sum_{i=1}^{k}|x_i - y_i|$، و $x = y \\Rightarrow D = 0$، و $x \\ne y \\Rightarrow D = 1$</td></tr></table>
 <p>مثال Hamming في السلايد: Male و Male ← 0، و Male و Female ← 1.</p>
 <p>(شرح إضافي) Minkowski هو العام: q = 1 يبقى Manhattan، و q = 2 يبقى Euclidean.</p>
 <h3>احسب</h3>
 <div class="drill" data-drill="dist"></div>`,
 example:"Manhattan زي ما تمشي في شوارع وسط البلد المتعامدة: لازم تمشي يمين وبعدين فوق، فالمسافة = الفرق الأفقي + الرأسي. Euclidean زي الطيارة اللي بتطير خط مستقيم.",
 mistake:"استخدام Euclidean على داتا categorical زي اللون. مفيش معنى لـ (أحمر − أزرق)². استخدم Hamming.",
 linkback:"الـ Euclidean من جزء 5 هو حالة خاصة من Minkowski (q = 2).",
 q:{text:"Manhattan distance بين (1, 2) و (4, 6):",opts:["5","7","25","12"],correct:1,why:"|4−1| + |6−2| = 3 + 4 = 7."}},

{id:"p8",title:"اختيار قيمة K والـ Decision Boundary",
 idea:"K بيتحدد تجريبياً: ابدأ بـ k = 1 وقيس الـ error على test set، زوّد k = k + 2، واختار أقل error. و K لازم فردي عشان التعادل. K = 1: كل نقطة ليها منطقتها (حدود معقدة). K أكبر ← حدود أنعم. K = N: الفضاء كله منطقة واحدة.",
 body:`<p>السلايد بيرسم نقطة مجهولة وحواليها مربعات ومثلثات ودواير بـ k مختلف:</p>
 <table><tr><th>K</th><th>النتيجة</th></tr><tr><td>k = 1</td><td>Belongs to square class</td></tr><tr><td>k = 3</td><td>Belongs to triangle class</td></tr><tr><td>k = 7</td><td>Belongs to square class</td></tr></table>
 <p><strong>Determined Experimentally</strong>:</p>
 <ul><li>Start with k = 1 and use a test set to validate the error rate of the classifier.</li><li>Repeat with k = k + 2. Choose the value of k for which the error rate is minimum.</li><li>Note: <strong>k should be odd number to avoid ties</strong>.</li></ul>
 <h3>Decision Boundary</h3>
 <ul><li>K يتحكم في الـ complexity of the hypothesis space.</li><li>If k = 1, every training example has its own neighborhood.</li><li>If k = N, the entire feature space is one neighborhood!</li><li><strong>Higher k yields smoother decision boundaries.</strong></li></ul>
 <p>السلايد بيقارن k = 1 (حدود متعرجة جداً حوالين كل نقطة) و k = 15 (حدود ناعمة).</p>`,
 example:"K صغير زي إنك تسأل جار واحد بس: لو هو غريب الأطوار، رأيك هيطلع غلط (overfitting). K كبير جداً زي إنك تسأل الحي كله: هتاخد رأي الأغلبية في المدينة حتى لو شارعك مختلف (underfitting).",
 mistake:"افتكار إن K الأكبر دايماً أحسن. K = N بيخلي كل نقطة جديدة تاخد الـ class الأكتر في الداتا كلها. وكمان K زوجي ممكن يعمل تعادل.",
 linkback:"K = 1 قريب من الـ overfitting و K = N قريب من الـ underfitting (جزء 3).",
 q:{text:"ليه K يفضل يكون فردي في binary classification؟",opts:["أسرع","عشان ميحصلش تعادل في التصويت","عشان الـ Euclidean","ده شرط في sklearn"],correct:1,why:"k should be odd number to avoid ties."}},

{id:"p9",title:"الـ Feature Normalization",
 idea:"KNN بيعتمد على المسافة، فالـ feature اللي مداه كبير بتسيطر على الحساب. الحل: Min-Max scaling: Xs = (X − Min) / (Max − Min)، فكل feature تبقى بين 0 و 1.",
 body:`<p>KNN is <strong>distance-based</strong>, so features with <strong>larger numerical ranges dominate</strong> the distance calculation.</p>
 <p><strong>Solution:</strong> Attributes may have to be scaled to prevent distance measures from being dominated by one of the attributes. أمثلة: الطول من 1.5 لـ 1.8 م، الوزن من 55 لـ 120 كجم، الدخل من USD 10K لـ USD 1M.</p>
 <p>مثال السلايد: Age (من 20 لـ 60) و Loan (من USD 18,000 لـ USD 220,000) و Default (Y/N)، والنقطة الجديدة Age 48 و Loan USD 142,000. المسافات طلعت بالآلاف (102000، 82000، ... ، 8000): <strong>Distance is Dominated by the attribute Loan, but attribute Age has no impact.</strong></p>
 <p>$$X_s = \\frac{X - Min}{Max - Min}$$</p>
 <p>بعد الـ scaling: النقطة الجديدة بقت Age 0.7 و Loan 0.61، والمسافات بقت من 0.31 لـ 0.92، والعمرين ليهم تأثير.</p>`,
 example:"لو بتقارن بيتين بالمساحة (100 متر) وعدد الأوض (3)، فرق 20 متر هيبان أكبر بكتير من فرق أوضتين، مع إن الأوضتين ممكن يكونوا أهم. الـ scaling بيخلي الاتنين على نفس المقياس من 0 لـ 1.",
 mistake:"الـ normalization على الـ training والـ test كل واحد بالـ min والـ max بتوعه. (شرح إضافي) لازم تستخدم min و max الـ training على الاتنين.",
 linkback:"Data Transformation (normalization) في خطوة Preprocessing في الـ pipeline (جزء 1).",
 q:{text:"Age من 20 لـ 60. قيمة Age = 50 بعد Min-Max:",opts:["0.5","0.75","0.83","50"],correct:1,why:"(50 − 20) / (60 − 20) = 30 / 40 = 0.75."}},

{id:"p10",title:"الـ Accuracy ومشكلتها",
 idea:"Accuracy = عدد التصنيفات الصح ÷ الكل. بس مع داتا imbalanced ممكن تخدعك: موديلين ممكن ياخدوا نفس الـ accuracy وواحد منهم مش بيلاقي الـ positive خالص.",
 body:`<p><strong>Model Evaluation</strong>: Accuracy و Precision و Recall و F-measure.</p>
 <p><strong>Accuracy</strong>: What fraction of the examples are classified correctly? مثال السلايد: 10 كور اتصنفوا في سلتين C1 و C2، و 9 منهم صح ← Accuracy = 9/10.</p>
 <p>بعدين السلايد بيحط موديلين M1 و M2 على 10 كور: 2 حمرا (positive) و 8 خضرا.</p>
 <ul><li><strong>M1</strong>: سلة C1 فيها 1 أحمر و 2 أخضر، و C2 فيها 1 أحمر و 6 أخضر ← صح = 1 + 6 = <strong>7/10</strong>.</li>
 <li><strong>M2</strong>: سلة C1 فيها 1 أخضر بس، و C2 فيها 2 أحمر و 7 أخضر ← صح = 0 + 7 = <strong>7/10</strong>.</li></ul>
 <p><strong>What's the problem?</strong> الاتنين نفس الـ accuracy، بس M2 ملقاش ولا كورة حمرا. الـ accuracy مش كفاية، ومحتاجين نشوف الـ confusion matrix.</p>`,
 example:"جهاز كشف حرايق قال \"مفيش حريقة\" ٣٦٥ يوم والحريقة حصلت يوم واحد: accuracy 99.7%، بس الجهاز فاشل تماماً في الحاجة الوحيدة المهمة.",
 mistake:"الحكم على الموديل بالـ accuracy بس. السلايد بيقول: Good measure when classes are nearly balanced!",
 linkback:"في Lab 1 شيكنا الـ balance بـ value_counts: الداتا balanced، فالـ accuracy هناك مقياس معقول.",
 q:{text:"داتا فيها 95 سليم و 5 مرضى. موديل بيقول \"سليم\" لكل الناس. الـ accuracy:",opts:["5%","50%","95%","0%"],correct:2,why:"95 صح من 100، بس الموديل ملقاش ولا مريض: ده سبب إن الـ accuracy مش كفاية."}},

{id:"p11",title:"الـ Confusion Matrix، و FP مقابل FN",
 idea:"جدول بيقارن الـ Actual بالـ Predicted: TP (positive وصح)، TN (negative وصح)، FP (قال positive وهو negative)، FN (قال negative وهو positive). وأنهي أسوأ FP ولا FN بيعتمد على المشكلة.",
 body:`<p>السلايد: الصفوف Actual (negative فوق، positive تحت) والأعمدة Predicted (positive، negative):</p>
 ${CM("FP","TN","TP","FN")}
 <p>للموديلين من الجزء اللي فات (الأحمر positive):</p>
 <table><tr><th></th><th>M1</th><th>M2</th></tr><tr><td>FP</td><td>2</td><td>1</td></tr><tr><td>TN</td><td>6</td><td>7</td></tr><tr><td>TP</td><td>1</td><td>0</td></tr><tr><td>FN</td><td>1</td><td>2</td></tr></table>
 <h3>False Positive or False Negative؟</h3>
 <table><tr><th>المثال</th><th>FN</th><th>FP</th><th>الأسوأ</th></tr>
 <tr><td>Medical: Sick 1000 / 200، Healthy 800 / 8000</td><td>200 مريض اتقالهم سليمين</td><td>800 سليم اتقالهم مرضى</td><td><strong>FN</strong>: مريض مش هيتعالج</td></tr>
 <tr><td>Spam: Spam 1000 / 200، Not spam 800 / 8000</td><td>200 spam دخلوا الـ inbox</td><td>800 إيميل مهم راحوا الـ spam</td><td><strong>FP</strong>: إيميل شغل ضاع</td></tr></table>`,
 example:"FP زي إنذار الحريقة اللي بيضرب من دخان التوست: مزعج بس مش كارثة. FN زي إن الحريقة تحصل والإنذار يسكت: كارثة.",
 mistake:"الخلط في الاسم: الكلمة التانية (Positive/Negative) هي اللي الموديل قالها، والأولى (True/False) هل كان صح. FN = الموديل قال Negative وكان غلطان، يعني الحقيقة positive.",
 linkback:"مشكلة الـ accuracy (الجزء اللي فات) بتتحل لما نفصّل الأخطاء لنوعين FP و FN.",
 q:{text:"موديل كشف سرطان قال لمريض فعلاً \"سليم\". ده:",opts:["TP","TN","FP","FN"],correct:3,why:"قال Negative وكان غلطان (الحقيقة positive) = False Negative، وهنا ده الأخطر."}},

{id:"p12",title:"Precision و Recall و F1",
 idea:"Precision = TP / (TP + FP): من اللي قال عليهم positive، كام صح. Recall = TP / (TP + FN): من الـ positive الحقيقيين، كام لقاهم. F1 = 2PR / (P + R): الـ harmonic mean للاتنين.",
 body:`<p>$$P = \\frac{TP}{TP + FP} \\qquad R = \\frac{TP}{TP + FN} \\qquad F_1 = \\frac{2 \\cdot P \\cdot R}{P + R}$$</p>
 <ul><li><strong>Precision</strong>: Out of all the positive predicted, what percentage is truly positive. (% of positive predictions that are correct.)</li>
 <li><strong>Recall</strong>: Out of the total positive, what percentage are predicted positive. (% of gold positive examples that are found.)</li>
 <li><strong>F-measure</strong>: there should be a metric that combines both. Harmonic mean of P and R: $F_1 = \\frac{2}{\\frac{1}{P} + \\frac{1}{R}}$.</li></ul>
 <table><tr><th></th><th>M1</th><th>M2</th></tr><tr><td>Precision</td><td>1/3 = 0.33</td><td>0/1 = 0</td></tr><tr><td>Recall</td><td>1/2 = 0.5</td><td>0/2 = 0</td></tr><tr><td>F1</td><td>0.4</td><td>0</td></tr></table>
 <p>دلوقتي الفرق بان: M1 أحسن بكتير، مع إن الـ accuracy كانت واحدة.</p>`,
 example:"صياد بشبكة: Precision = من السمك اللي في الشبكة، كام سمكة من النوع اللي عايزه (مش زبالة). Recall = من كل السمك من النوع ده في البحيرة، كام واحدة مسكتها.",
 mistake:"الخلط بين المقامين: Precision مقامها TP + FP (عمود الـ predicted positive)، و Recall مقامها TP + FN (صف الـ actual positive).",
 linkback:"بنحسبهم من خانات الـ confusion matrix (الجزء اللي فات).",
 q:{text:"TP = 8 و FP = 2 و FN = 8. الـ Precision والـ Recall:",opts:["0.8 و 0.5","0.5 و 0.8","0.8 و 0.8","0.2 و 0.5"],correct:0,why:"P = 8/10 = 0.8، R = 8/16 = 0.5."}},

{id:"p13",title:"الـ Multi-class و الـ Macro-F1",
 idea:"مع أكتر من class، الـ confusion matrix بتبقى n × n، وبنحسب P و R و F1 لكل class لوحدها، والـ Macro-F1 = متوسط الـ F1 بتاعة الـ classes.",
 body:`<p>السلايد: ٣ classes (أخضر C1، أحمر C2، أزرق C3)، 10 كور. Accuracy = (3 + 3 + 1) / 10 = 0.7. What's the problem? <strong>Good measure when classes are nearly balanced!</strong></p>
 <table><tr><th>Actual \\ Predicted</th><th>أخضر</th><th>أحمر</th><th>أزرق</th></tr>
 <tr><th>أخضر</th><td>3</td><td>0</td><td>1</td></tr><tr><th>أحمر</th><td>0</td><td>3</td><td>1</td></tr><tr><th>أزرق</th><td>1</td><td>0</td><td>1</td></tr></table>
 <p>لكل class: الـ Precision = القطر ÷ مجموع العمود، والـ Recall = القطر ÷ مجموع الصف.</p>
 <table><tr><th></th><th>أخضر</th><th>أحمر</th><th>أزرق</th></tr>
 <tr><td>P</td><td>3/4 = 0.75</td><td>3/3 = 1</td><td>1/3 = 0.333</td></tr>
 <tr><td>R</td><td>3/4 = 0.75</td><td>3/4 = 0.75</td><td>1/2 = 0.5</td></tr>
 <tr><td>F1</td><td>0.75</td><td>0.86</td><td>0.4</td></tr></table>
 <p>$$\\text{Macro-}F_1 = \\frac{0.75 + 0.86 + 0.4}{3} = 0.67$$ (average of the class-wise F1 scores)</p>`,
 example:"زي تقييم مدرس على ٣ فصول: بدل ما تاخد متوسط الطلبة كلهم (الفصل الكبير هيسيطر)، تقيّم كل فصل لوحده وتاخد متوسط التلاتة. كده الفصل الصغير ليه نفس الوزن.",
 mistake:"قسمة الـ Precision على مجموع الصف بدل العمود. Precision لكل class = الصح ÷ كل اللي اتوقع إنه الـ class ده (العمود).",
 linkback:"نفس التعريفات من الجزء اللي فات، بس كل class بتبقى \"positive\" مرة.",
 q:{text:"في الـ multi-class، Recall للـ class = القطر ÷:",opts:["مجموع العمود","مجموع الصف (الـ actual)","كل الداتا","عدد الـ classes"],correct:1,why:"Recall = من الحقيقيين (الصف)، كام اتلقطوا صح."}},

{id:"p14",title:"مسائل الـ Sheet والـ Midterm Revision",
 idea:"٣ مسائل محلولة خطوة بخطوة: 5-NN على Iris (Sheet 1 Q1)، و KNN بـ K = 1 و 3 (Revision Q1)، والـ metrics من confusion matrix (Sheet 1 Q4 = Revision Q2).",
 body:`<h3>Sheet 1 · Q1: 5-NN على Iris، النقطة (5.2, 3.1)</h3>
 ${T_IRIS}
 <p>أقرب 5: Setosa و Setosa و Versicolor و Setosa و Virginica ← <strong>Setosa</strong> (3 من 5). (مسافة 5.1، 2.5 و 5.3، 3.7 متساويين 0.608، والاتنين داخلين في الـ 5.)</p>
 <h3>Midterm Revision · Q1: Attendance و Assignment، S = (78, 7)</h3>
 <table><tr><th>Attendance</th><th>Score</th><th>Grade</th><th>Distance</th></tr>
 <tr><td>70</td><td>6</td><td>B</td><td>√(64+1) = 8.062</td></tr><tr><td>80</td><td>8</td><td>B</td><td>√(4+1) = 2.236</td></tr><tr><td>90</td><td>9</td><td>A</td><td>√(144+4) = 12.166</td></tr><tr><td>75</td><td>7</td><td>B</td><td>√(9+0) = 3.000</td></tr><tr><td>85</td><td>6</td><td>A</td><td>√(49+1) = 7.071</td></tr></table>
 <p>K = 1: الأقرب 2.236 (B) ← <strong>B</strong>. K = 3: 2.236 (B) و 3.000 (B) و 7.071 (A) ← <strong>B</strong>.</p>
 <h3>Sheet 1 · Q4 / Revision · Q2: الـ confusion matrix</h3>
 <table><tr><th>185</th><th>Predicted: No</th><th>Predicted: Yes</th><th></th></tr><tr><th>Actual: No</th><td>55</td><td>15</td><td>70</td></tr><tr><th>Actual: Yes</th><td>10</td><td>105</td><td>115</td></tr><tr><td></td><td>65</td><td>120</td><td></td></tr></table>
 <p>TP = 105، FP = 15، TN = 55، FN = 10.</p>
 <ul><li>Accuracy = (105 + 55) / 185 = <strong>0.8649</strong></li><li>Precision = 105 / 120 = <strong>0.875</strong></li><li>Recall = 105 / 115 = <strong>0.913</strong></li><li>F1 = 2 × 0.875 × 0.913 / (0.875 + 0.913) = <strong>0.894</strong> (الـ revision كاتبة 0.896 بسبب التقريب)</li></ul>`,
 example:"في الامتحان اكتب الجدول بالمسافات زي ما هو هنا، رتّب، وعلّم على أقرب K. المصحح بيدّي درجة لكل خطوة حتى لو غلطت في رقم.",
 mistake:"في الـ confusion matrix بتاعة الامتحان، الصفوف ممكن تبقى No فوق و Yes تحت (عكس السلايد). حدد الـ positive الأول (هنا Yes) وبعدين طلّع TP و FP من مكانهم الصح.",
 linkback:"جزء 5 و 6 للـ KNN، وجزء 11 و 12 للـ metrics.",
 q:{text:"في مسألة الـ confusion matrix، FP:",opts:["10","15","55","105"],correct:1,why:"Actual No و Predicted Yes = 15."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"The ML pipeline: from data to deployment",
 idea:"Seven steps: Data Collection → Data Preprocessing → Feature Engineering & Selection → Model Selection → Training → Evaluation → Deployment & Monitoring. Preprocessing covers cleaning, transformation and splitting into train, validation and test sets.",
 body:`<p>The slide draws the <span class="en">Machine Learning Life Cycle</span> as a loop of 7 steps:</p>
 <ol><li><span class="en">Data Collection</span></li><li><span class="en">Data Preprocessing</span></li><li><span class="en">Feature Engineering &amp; Selection</span></li><li><span class="en">Model Selection</span></li><li><span class="en">Training</span></li><li><span class="en">Evaluation</span></li><li><span class="en">Deployment &amp; Monitoring</span></li></ol>
 <h3>Data Collection &amp; Preprocessing</h3>
 <ul><li><strong>Data Collection</strong>: gathering data from databases, sensors, APIs, web.</li>
 <li><strong>Data Cleaning</strong>: handling missing values, duplicates, and noise.</li>
 <li><strong>Data Transformation</strong>: <span class="en">normalization</span>, <span class="en">standardization</span>, <span class="en">encoding</span>.</li>
 <li><strong>Splitting</strong>: <span class="en">Train</span>, <span class="en">validation</span> and <span class="en">test</span> sets.</li></ul>
 <h3>Feature Engineering &amp; Selection</h3>
 <ul><li>Creating new features from raw data.</li><li><span class="en">Dimensionality reduction</span> (PCA, LDA).</li><li>Selecting the most relevant features (<span class="en">filter, wrapper, embedded methods</span>).</li><li>Helps reduce overfitting and improves accuracy.</li></ul>`,
 example:"Like preparing a big meal: shop (collection), wash and chop (preprocessing), pick the key ingredients and make a new sauce from them (feature engineering), choose the recipe (model selection), cook (training), taste (evaluation), then serve and watch how people react (deployment & monitoring).",
 mistake:"Thinking evaluation happens on the same data the model was trained on. You need a separate test set, which is why splitting is a step.",
 linkback:"Lab 1 was entirely the data cleaning step (missing values, duplicates, outliers). Here we see where it sits in the whole pipeline.",
 q:{text:"PCA and LDA belong to which step?",opts:["Data Collection","Feature Engineering & Selection (dimensionality reduction)","Evaluation","Deployment"],correct:1,why:"Dimensionality reduction (PCA, LDA) is part of Feature Engineering & Selection."}},

{id:"p2",title:"Types of features",
 idea:"Five types: numerical, categorical, text, image and time-series. Numerical is continuous (any number in a range) or discrete (countable). Categorical is nominal (no order) or ordinal (meaningful order).",
 body:`<ol><li><strong>Numerical Features</strong></li><li><strong>Categorical Features</strong></li><li><strong>Text Features</strong>: words, sentences, documents (NLP).</li><li><strong>Image Features</strong>: pixels, shapes, edges (computer vision).</li><li><strong>Time-Series Features</strong>: sequential data (sensor data).</li></ol>
 <table><tr><th>Type</th><th>Subtype</th><th>Slide definition</th><th>Example</th></tr>
 <tr><td rowspan="2">Numerical</td><td class="en">Continuous</td><td>Values can take any number within a range</td><td>height, temperature</td></tr>
 <tr><td class="en">Discrete</td><td>Countable numbers</td><td>number of children, items purchased</td></tr>
 <tr><td rowspan="2">Categorical</td><td class="en">Nominal</td><td>Categories with <em>no natural order</em></td><td>gender, country, color</td></tr>
 <tr><td class="en">Ordinal</td><td>Categories with a <em>meaningful order</em></td><td>Education = {High School &lt; Bachelor &lt; Master &lt; PhD}</td></tr></table>
 <h3>Classify the feature</h3>
 <div class="drill" data-drill="ft"></div>`,
 example:"On a job application: requested salary is continuous, years of experience discrete, governorate nominal, and qualification (secondary, bachelor, master) ordinal.",
 mistake:"Treating anything written as numbers as numerical. Governorate codes (1 Cairo, 2 Giza) are numbers but nominal: 2 isn't \"more\" than 1.",
 linkback:"In Lab 1, cholesterol (1, 2, 3) was ordinal, gender (1, 2) nominal and weight continuous.",
 q:{text:"\"Rating: Poor < Average < Good\" is:",opts:["Continuous","Discrete","Nominal","Ordinal"],correct:3,why:"Categories with a meaningful order = ordinal."}},

{id:"p3",title:"Training and evaluation; overfitting and underfitting",
 idea:"What matters is generalization: doing well on new data. Overfitting = memorising the training specifics (and noise), so it fails on new data. Underfitting = not learning enough from the training data, or not having enough data.",
 body:`<ul><li><strong>Training</strong>: feeding data into algorithms (Decision Trees, Neural Networks).</li><li><strong>Evaluation</strong>: metrics such as accuracy, precision, recall, F1-score.</li><li><strong>Cross-validation</strong>: ensures generalization.</li></ul>
 <p><strong>We care about generalization to new (unseen) examples.</strong></p>
 <figure class="fig">${SVG_FIT}<figcaption>The slide draws three cases for regression and classification: a straight line that misses the data, a sensible curve, and a wiggly line through every point.</figcaption></figure>
 <table><tr><th></th><th>Slide definition</th></tr>
 <tr><td><strong>Overfitting</strong></td><td>It occurs when you pay too much attention to the specifics of the training data, and are not able to generalize well. Often, this means that your model is fitting <strong>noise</strong>.</td></tr>
 <tr><td><strong>Underfitting</strong></td><td>Learning algorithm had the opportunity to learn more from training data, but didn't. Or didn't have sufficient data to learn from.</td></tr></table>`,
 example:"Overfitting is a student who memorised past papers word for word: change one word in a question and they fail. Underfitting is a student who only read the headings: they know nothing, old or new.",
 mistake:"Thinking 100% training accuracy is always good. It usually means overfitting; what matters is test performance.",
 linkback:"The test set from the splitting step (part 1) is what exposes overfitting.",
 q:{text:"A model with training accuracy 99% and test accuracy 60% is:",opts:["Underfitting","Overfitting","Generalizing well","Just imbalanced data"],correct:1,why:"It memorised the training data (and noise) and doesn't generalize."}},

{id:"p4",title:"K-NN: the idea",
 idea:"KNN classifies a new point by its nearest neighbours. It is non-parametric (no equation with coefficients), instance-based (keeps the examples themselves) and lazy (no training: all the work happens at prediction time).",
 body:`<p><span class="en">K-NN Intuition</span>:</p>
 <ul><li><strong>Non-parametric</strong> classification algorithm.</li><li><strong>Instance based</strong> algorithm.</li><li><strong>Lazy learning</strong> algorithm. (The slide's sleeping polar bear: \"I'm NOT lazy, I'm HIGHLY motivated to do NOTHING\".)</li></ul>
 <p><strong>What K-NN does for you</strong>: the slide draws Category 1 (red) and Category 2 (green) with a grey new point between them. After K-NN, the point is assigned to Category 1.</p>
 <p>The lecture sums it up: we have a labelled training set. When a new unlabelled point arrives, we compare it with <strong>every</strong> piece of existing data, take the top k most similar (k is usually less than 20), and take a <strong>majority vote</strong>.</p>`,
 example:"You move to a new neighbourhood and want to guess whether the area supports Ahly or Zamalek without asking: look at your 5 nearest neighbours. If 3 are Ahly fans and 2 Zamalek, the area is probably Ahly.",
 mistake:"Thinking \"lazy\" means slow or bad. It means it learns nothing at training time (it just stores the data); all computation happens at prediction time, so prediction is what can be slow.",
 linkback:"KNN is the second course topic, and it's classification (predicting a class), as distinguished in Lecture 1.",
 q:{text:"Why is KNN called a lazy learner?",opts:["It's slow to train","It builds no model at training time and defers work to prediction","It uses few examples","It's unsupervised"],correct:1,why:"Training = storing the data; all the computation happens at classification time."}},

{id:"p5",title:"KNN steps and the Euclidean distance",
 idea:"1: choose K. 2: take the K nearest neighbours by Euclidean distance. 3: count each category among them. 4: assign the point to the most common category. Euclidean = √((x₂−x₁)² + (y₂−y₁)²).",
 body:`<ol><li>STEP 1: Choose the number <strong>K</strong> of neighbors (the slide: K = 5).</li><li>STEP 2: Take the K nearest neighbors of the new data point, according to the <strong>Euclidean distance</strong>.</li><li>STEP 3: Among these K neighbors, count the number of data points in each category.</li><li>STEP 4: Assign the new data point to the category where you counted the most neighbors. → <em>Your Model is Ready</em></li></ol>
 <p>$$d(P_1, P_2) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$</p>
 <figure class="fig">${SVG_KNN}<figcaption>The slide: of the 5 neighbours, Category 1: 3 neighbors and Category 2: 2 neighbors → Category 1.</figcaption></figure>`,
 example:"Euclidean distance is the distance \"as the crow flies\": a straight line between two points on a map, not the route along the streets.",
 mistake:"Forgetting the square root or the squaring. (20−40)² = 400, not −400: the negative difference becomes positive when squared.",
 linkback:"This spells out the majority vote from the previous part.",
 q:{text:"The Euclidean distance between (1, 2) and (4, 6):",opts:["7","5","25","√7"],correct:1,why:"√((4−1)² + (6−2)²) = √(9 + 16) = √25 = 5."}},

{id:"p6",title:"The slide's example: brightness and saturation",
 idea:"The new point is (20, 35). Compute the distance to every row, sort, take the 5 nearest: Red, Red, Blue, Blue, Red → Red. (The slide's distance for (10, 25) is wrong: it's 14.14, not 10; the result doesn't change.)",
 body:`<p>First row: </p><p>$$d_1 = \\sqrt{(20-40)^2 + (35-20)^2} = \\sqrt{400 + 225} = \\sqrt{625} = 25$$</p>
 ${T_EX}
 <p>Sorted, with <strong>K = 5</strong>: Red (14.14), Red (25), Blue (33.54), Blue (45.28), Red (47.17). Red = 3, Blue = 2 → <strong>Red</strong>.</p>
 <p><strong>Warning:</strong> the slide gives the distance to (10, 25) as 10, but $\\sqrt{(20-10)^2 + (35-25)^2} = \\sqrt{100+100} = \\sqrt{200} \\approx 14.14$. It also writes 45 for (25, 80), which is 45.28 exactly. The order and the answer are unchanged.</p>`,
 example:"Like finding the 5 pharmacies nearest your home: work out the distance to each, sort them, take the first 5.",
 mistake:"Taking the first 5 rows of the original table without sorting by distance. Compute all distances and sort first.",
 linkback:"A direct application of the four steps and the Euclidean distance (previous part).",
 q:{text:"In the same example with K = 3, the result is:",opts:["Red","Blue","A tie","Undefined"],correct:0,why:"Nearest 3: Red (14.14), Red (25), Blue (33.54) → Red 2 vs 1."}},

{id:"p7",title:"Distance measures: Euclidean, Manhattan, Minkowski, Hamming",
 idea:"For continuous variables: Euclidean (√Σ(x−y)²), Manhattan (Σ|x−y|) and Minkowski ((Σ|x−y|^q)^(1/q)). For categorical: Hamming (count of differing positions: same value 0, different 1).",
 body:`<table><tr><th>Variables</th><th>Measure</th><th>Formula</th></tr>
 <tr><td rowspan="3">continuous</td><td class="en">Euclidean</td><td>$\\sqrt{\\sum_{i=1}^{k}(x_i - y_i)^2}$</td></tr>
 <tr><td class="en">Manhattan</td><td>$\\sum_{i=1}^{k}|x_i - y_i|$</td></tr>
 <tr><td class="en">Minkowski</td><td>$\\left(\\sum_{i=1}^{k}|x_i - y_i|^q\\right)^{1/q}$</td></tr>
 <tr><td>categorical</td><td class="en">Hamming</td><td>$D_H = \\sum_{i=1}^{k}|x_i - y_i|$, with $x = y \\Rightarrow D = 0$ and $x \\ne y \\Rightarrow D = 1$</td></tr></table>
 <p>The slide's Hamming example: Male and Male → 0; Male and Female → 1.</p>
 <p>(Extra) Minkowski is the general form: q = 1 gives Manhattan, q = 2 gives Euclidean.</p>
 <h3>Calculate</h3>
 <div class="drill" data-drill="dist"></div>`,
 example:"Manhattan is like walking a grid of downtown streets: you go right then up, so the distance is horizontal plus vertical. Euclidean is the plane flying straight.",
 mistake:"Using Euclidean on categorical data like colour. (red − blue)² means nothing. Use Hamming.",
 linkback:"The Euclidean distance from part 5 is Minkowski with q = 2.",
 q:{text:"The Manhattan distance between (1, 2) and (4, 6):",opts:["5","7","25","12"],correct:1,why:"|4−1| + |6−2| = 3 + 4 = 7."}},

{id:"p8",title:"Choosing K, and the decision boundary",
 idea:"K is found experimentally: start at k = 1, measure the test error, repeat with k = k + 2, keep the lowest error. K should be odd to avoid ties. K = 1: every point has its own neighbourhood (jagged boundary). Larger K → smoother boundaries. K = N: the whole space is one neighbourhood.",
 body:`<p>The slide draws an unknown point surrounded by squares, triangles and rings of different k:</p>
 <table><tr><th>K</th><th>Result</th></tr><tr><td>k = 1</td><td>Belongs to square class</td></tr><tr><td>k = 3</td><td>Belongs to triangle class</td></tr><tr><td>k = 7</td><td>Belongs to square class</td></tr></table>
 <p><strong>Determined Experimentally</strong>:</p>
 <ul><li>Start with k = 1 and use a test set to validate the error rate of the classifier.</li><li>Repeat with k = k + 2. Choose the value of k for which the error rate is minimum.</li><li>Note: <strong>k should be odd number to avoid ties</strong>.</li></ul>
 <h3>Decision boundary</h3>
 <ul><li>K tunes the complexity of the hypothesis space.</li><li>If k = 1, every training example has its own neighborhood.</li><li>If k = N, the entire feature space is one neighborhood!</li><li><strong>Higher k yields smoother decision boundaries.</strong></li></ul>
 <p>The slide compares k = 1 (very jagged boundaries around each point) with k = 15 (smooth boundaries).</p>`,
 example:"A small K is like asking one neighbour: if they're eccentric, your guess is wrong (overfitting). A huge K is like asking the whole city: you get the city's majority even if your street differs (underfitting).",
 mistake:"Thinking a bigger K is always better. K = N gives every new point the most common class in the whole dataset. An even K can also cause ties.",
 linkback:"K = 1 leans toward overfitting and K = N toward underfitting (part 3).",
 q:{text:"Why should K be odd in binary classification?",opts:["It's faster","To avoid a tied vote","Because of Euclidean distance","sklearn requires it"],correct:1,why:"k should be odd number to avoid ties."}},

{id:"p9",title:"Feature normalization",
 idea:"KNN is distance-based, so a feature with a large range dominates. The fix: min-max scaling, Xs = (X − Min) / (Max − Min), so every feature lies between 0 and 1.",
 body:`<p>KNN is <strong>distance-based</strong>, so features with <strong>larger numerical ranges dominate</strong> the distance calculation.</p>
 <p><strong>Solution:</strong> attributes may have to be scaled to prevent distance measures from being dominated by one of the attributes. Examples: height 1.5 to 1.8 m, weight 55 to 120 kg, income USD 10K to USD 1M.</p>
 <p>The slide's example: Age (20 to 60), Loan (USD 18,000 to USD 220,000) and Default (Y/N), with a new point of Age 48 and Loan USD 142,000. The distances come out in the thousands (102000, 82000, ..., 8000): <strong>distance is dominated by the attribute Loan, but attribute Age has no impact.</strong></p>
 <p>$$X_s = \\frac{X - Min}{Max - Min}$$</p>
 <p>After scaling, the new point is Age 0.7 and Loan 0.61, distances range from 0.31 to 0.92, and both columns matter.</p>`,
 example:"Comparing two flats by area (100 m²) and number of rooms (3): a 20 m² difference looks far bigger than a two-room difference, though the rooms may matter more. Scaling puts both on the same 0–1 scale.",
 mistake:"Normalizing the training and test sets each with their own min and max. (Extra) Use the training min and max on both.",
 linkback:"Data transformation (normalization) is part of preprocessing in the pipeline (part 1).",
 q:{text:"Age ranges 20 to 60. Age = 50 after min-max scaling:",opts:["0.5","0.75","0.83","50"],correct:1,why:"(50 − 20) / (60 − 20) = 30 / 40 = 0.75."}},

{id:"p10",title:"Accuracy and its problem",
 idea:"Accuracy = correct classifications ÷ all. With imbalanced data it can mislead: two models can have the same accuracy while one never finds a positive.",
 body:`<p><strong>Model Evaluation</strong>: Accuracy, Precision, Recall and F-measure.</p>
 <p><strong>Accuracy</strong>: what fraction of the examples are classified correctly? The slide's example: 10 balls sorted into baskets C1 and C2, 9 correctly → accuracy = 9/10.</p>
 <p>Then the slide puts two models M1 and M2 on 10 balls: 2 red (positive) and 8 green.</p>
 <ul><li><strong>M1</strong>: basket C1 holds 1 red and 2 green; C2 holds 1 red and 6 green → correct = 1 + 6 = <strong>7/10</strong>.</li>
 <li><strong>M2</strong>: basket C1 holds 1 green only; C2 holds 2 red and 7 green → correct = 0 + 7 = <strong>7/10</strong>.</li></ul>
 <p><strong>What's the problem?</strong> Same accuracy, but M2 found no red ball at all. Accuracy isn't enough; we need the confusion matrix.</p>`,
 example:"A fire detector that says \"no fire\" all 365 days, when a fire happened on one day: 99.7% accuracy, yet it failed at the only thing that matters.",
 mistake:"Judging a model by accuracy alone. The slide says it's a good measure when classes are nearly balanced!",
 linkback:"In Lab 1 we checked balance with value_counts: that data was balanced, so accuracy was reasonable there.",
 q:{text:"Data with 95 healthy and 5 sick. A model says \"healthy\" for everyone. Accuracy:",opts:["5%","50%","95%","0%"],correct:2,why:"95 of 100 correct, yet it finds no patient: why accuracy isn't enough."}},

{id:"p11",title:"The confusion matrix; FP vs FN",
 idea:"A table comparing actual with predicted: TP (positive, correct), TN (negative, correct), FP (said positive, was negative), FN (said negative, was positive). Whether FP or FN is worse depends on the problem.",
 body:`<p>The slide: rows are actual (negative on top, positive below), columns predicted (positive, negative):</p>
 ${CM("FP","TN","TP","FN")}
 <p>For the two models in the previous part (red = positive):</p>
 <table><tr><th></th><th>M1</th><th>M2</th></tr><tr><td>FP</td><td>2</td><td>1</td></tr><tr><td>TN</td><td>6</td><td>7</td></tr><tr><td>TP</td><td>1</td><td>0</td></tr><tr><td>FN</td><td>1</td><td>2</td></tr></table>
 <h3>False positive or false negative?</h3>
 <table><tr><th>Example</th><th>FN</th><th>FP</th><th>Worse</th></tr>
 <tr><td>Medical: Sick 1000 / 200, Healthy 800 / 8000</td><td>200 sick people told they're healthy</td><td>800 healthy people told they're sick</td><td><strong>FN</strong>: a patient goes untreated</td></tr>
 <tr><td>Spam: Spam 1000 / 200, Not spam 800 / 8000</td><td>200 spam emails reach the inbox</td><td>800 real emails sent to spam</td><td><strong>FP</strong>: an important email is lost</td></tr></table>`,
 example:"An FP is a smoke alarm going off over burnt toast: annoying, not a disaster. An FN is a real fire with a silent alarm: a disaster.",
 mistake:"Misreading the names: the second word (positive/negative) is what the model said; the first (true/false) is whether it was right. FN = the model said negative and was wrong, so the truth is positive.",
 linkback:"The accuracy problem (previous part) is solved by splitting errors into two kinds, FP and FN.",
 q:{text:"A cancer model tells a patient who really has cancer \"healthy\". That's:",opts:["TP","TN","FP","FN"],correct:3,why:"Said negative and was wrong (truth positive) = false negative, the most dangerous error here."}},

{id:"p12",title:"Precision, recall and F1",
 idea:"Precision = TP / (TP + FP): of those predicted positive, how many really are. Recall = TP / (TP + FN): of the real positives, how many were found. F1 = 2PR / (P + R): their harmonic mean.",
 body:`<p>$$P = \\frac{TP}{TP + FP} \\qquad R = \\frac{TP}{TP + FN} \\qquad F_1 = \\frac{2 \\cdot P \\cdot R}{P + R}$$</p>
 <ul><li><strong>Precision</strong>: out of all the positive predicted, what percentage is truly positive (% of positive predictions that are correct).</li>
 <li><strong>Recall</strong>: out of the total positive, what percentage are predicted positive (% of gold positive examples that are found).</li>
 <li><strong>F-measure</strong>: there should be a metric that combines both. The harmonic mean of P and R: $F_1 = \\frac{2}{\\frac{1}{P} + \\frac{1}{R}}$.</li></ul>
 <table><tr><th></th><th>M1</th><th>M2</th></tr><tr><td>Precision</td><td>1/3 = 0.33</td><td>0/1 = 0</td></tr><tr><td>Recall</td><td>1/2 = 0.5</td><td>0/2 = 0</td></tr><tr><td>F1</td><td>0.4</td><td>0</td></tr></table>
 <p>Now the difference shows: M1 is far better, though the accuracy was equal.</p>`,
 example:"A fisherman with a net: precision = of the fish in the net, how many are the species you want (not rubbish). Recall = of all that species in the lake, how many you caught.",
 mistake:"Mixing up the denominators: precision divides by TP + FP (the predicted-positive column), recall by TP + FN (the actual-positive row).",
 linkback:"Computed from the cells of the confusion matrix (previous part).",
 q:{text:"TP = 8, FP = 2, FN = 8. Precision and recall:",opts:["0.8 and 0.5","0.5 and 0.8","0.8 and 0.8","0.2 and 0.5"],correct:0,why:"P = 8/10 = 0.8, R = 8/16 = 0.5."}},

{id:"p13",title:"Multi-class and macro-F1",
 idea:"With more than two classes the confusion matrix is n × n; compute P, R and F1 for each class separately, and macro-F1 = the average of the per-class F1 scores.",
 body:`<p>The slide: 3 classes (green C1, red C2, blue C3), 10 balls. Accuracy = (3 + 3 + 1) / 10 = 0.7. What's the problem? <strong>Good measure when classes are nearly balanced!</strong></p>
 <table><tr><th>Actual \\ Predicted</th><th>Green</th><th>Red</th><th>Blue</th></tr>
 <tr><th>Green</th><td>3</td><td>0</td><td>1</td></tr><tr><th>Red</th><td>0</td><td>3</td><td>1</td></tr><tr><th>Blue</th><td>1</td><td>0</td><td>1</td></tr></table>
 <p>Per class: precision = diagonal ÷ column total; recall = diagonal ÷ row total.</p>
 <table><tr><th></th><th>Green</th><th>Red</th><th>Blue</th></tr>
 <tr><td>P</td><td>3/4 = 0.75</td><td>3/3 = 1</td><td>1/3 = 0.333</td></tr>
 <tr><td>R</td><td>3/4 = 0.75</td><td>3/4 = 0.75</td><td>1/2 = 0.5</td></tr>
 <tr><td>F1</td><td>0.75</td><td>0.86</td><td>0.4</td></tr></table>
 <p>$$\\text{Macro-}F_1 = \\frac{0.75 + 0.86 + 0.4}{3} = 0.67$$ (average of the class-wise F1 scores)</p>`,
 example:"Like rating a teacher across 3 classes: instead of averaging all students together (the big class would dominate), rate each class separately and average the three. The small class gets equal weight.",
 mistake:"Dividing precision by the row total instead of the column. Per-class precision = correct ÷ everything predicted as that class (the column).",
 linkback:"The same definitions as the previous part, with each class taking a turn as \"positive\".",
 q:{text:"In multi-class, a class's recall = diagonal ÷:",opts:["Column total","Row total (actual)","All the data","Number of classes"],correct:1,why:"Recall = of the actual members (the row), how many were caught."}},

{id:"p14",title:"Sheet and midterm-revision problems",
 idea:"Three problems solved step by step: 5-NN on Iris (Sheet 1 Q1), KNN with K = 1 and 3 (Revision Q1), and metrics from a confusion matrix (Sheet 1 Q4 = Revision Q2).",
 body:`<h3>Sheet 1 · Q1: 5-NN on Iris, point (5.2, 3.1)</h3>
 ${T_IRIS}
 <p>Nearest 5: Setosa, Setosa, Versicolor, Setosa, Virginica → <strong>Setosa</strong> (3 of 5). (5.1, 2.5 and 5.3, 3.7 tie at 0.608; both are in the 5.)</p>
 <h3>Midterm Revision · Q1: attendance and assignment, S = (78, 7)</h3>
 <table><tr><th>Attendance</th><th>Score</th><th>Grade</th><th>Distance</th></tr>
 <tr><td>70</td><td>6</td><td>B</td><td>√(64+1) = 8.062</td></tr><tr><td>80</td><td>8</td><td>B</td><td>√(4+1) = 2.236</td></tr><tr><td>90</td><td>9</td><td>A</td><td>√(144+4) = 12.166</td></tr><tr><td>75</td><td>7</td><td>B</td><td>√(9+0) = 3.000</td></tr><tr><td>85</td><td>6</td><td>A</td><td>√(49+1) = 7.071</td></tr></table>
 <p>K = 1: nearest 2.236 (B) → <strong>B</strong>. K = 3: 2.236 (B), 3.000 (B), 7.071 (A) → <strong>B</strong>.</p>
 <h3>Sheet 1 · Q4 / Revision · Q2: the confusion matrix</h3>
 <table><tr><th>185</th><th>Predicted: No</th><th>Predicted: Yes</th><th></th></tr><tr><th>Actual: No</th><td>55</td><td>15</td><td>70</td></tr><tr><th>Actual: Yes</th><td>10</td><td>105</td><td>115</td></tr><tr><td></td><td>65</td><td>120</td><td></td></tr></table>
 <p>TP = 105, FP = 15, TN = 55, FN = 10.</p>
 <ul><li>Accuracy = (105 + 55) / 185 = <strong>0.8649</strong></li><li>Precision = 105 / 120 = <strong>0.875</strong></li><li>Recall = 105 / 115 = <strong>0.913</strong></li><li>F1 = 2 × 0.875 × 0.913 / (0.875 + 0.913) = <strong>0.894</strong> (the revision writes 0.896 due to rounding)</li></ul>`,
 example:"In the exam, write the distance table exactly like this, sort it, and mark the nearest K. The marker gives credit per step even if one number slips.",
 mistake:"In the exam's confusion matrix, rows may be No on top and Yes below (the reverse of the slide). Fix the positive class first (Yes here), then read TP and FP from the right cells.",
 linkback:"Parts 5 and 6 for KNN, parts 11 and 12 for the metrics.",
 q:{text:"In the confusion-matrix problem, FP is:",opts:["10","15","55","105"],correct:1,why:"Actual No and predicted Yes = 15."}}
];

const LECTURE={
key:"machine-learning/02",
title:"Machine Learning - Lecture 2",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:2,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 2",
     sub:"KNN و Model Evaluation · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 2: KNN &amp; Model Evaluation</span>، ومسائل <span class="en">Sheet 1</span> و <span class="en">Midterm Revision</span>.'},
 en:{title:"Machine Learning · Lecture 2",
     sub:"KNN and Model Evaluation · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 2: KNN &amp; Model Evaluation</span> slides, plus problems from <span class="en">Sheet 1</span> and the <span class="en">Midterm Revision</span>.'}
},
parts:{ar:AR,en:EN},

drills:{
 ft:{choices:[{v:"c",label:"Continuous"},{v:"d",label:"Discrete"},{v:"n",label:"Nominal"},{v:"o",label:"Ordinal"}],
  ar:[{t:"درجة الحرارة",a:"c",why:"أي رقم في مدى."},{t:"عدد الأولاد",a:"d",why:"عدد."},{t:"البلد",a:"n",why:"مفيش ترتيب."},{t:"المؤهل: ثانوي < بكالوريوس < ماجستير",a:"o",why:"ترتيب له معنى."},{t:"اللون",a:"n",why:"مفيش ترتيب."},{t:"عدد المنتجات اللي اتشرت",a:"d",why:"عدد."},{t:"الطول",a:"c",why:"continuous."},{t:"تقييم من نجمة لـ ٥",a:"o",why:"فئات مرتبة."}],
  en:[{t:"Temperature",a:"c",why:"Any number in a range."},{t:"Number of children",a:"d",why:"A count."},{t:"Country",a:"n",why:"No order."},{t:"Education: High School < Bachelor < Master",a:"o",why:"Meaningful order."},{t:"Colour",a:"n",why:"No order."},{t:"Items purchased",a:"d",why:"A count."},{t:"Height",a:"c",why:"Continuous."},{t:"A 1 to 5 star rating",a:"o",why:"Ordered categories."}]},
 dist:{choices:[{v:"5",label:"5"},{v:"7",label:"7"},{v:"10",label:"10"},{v:"14",label:"14"},{v:"1",label:"1"},{v:"0",label:"0"}],
  ar:[{t:"Euclidean بين (0, 0) و (3, 4)",a:"5",why:"√(9+16)."},{t:"Manhattan بين (0, 0) و (3, 4)",a:"7",why:"3 + 4."},{t:"Euclidean بين (2, 3) و (8, 11)",a:"10",why:"√(36+64)."},{t:"Manhattan بين (2, 3) و (8, 11)",a:"14",why:"6 + 8."},{t:"Hamming: Male و Female",a:"1",why:"مختلفين."},{t:"Hamming: Red و Red",a:"0",why:"نفس القيمة."}],
  en:[{t:"Euclidean between (0, 0) and (3, 4)",a:"5",why:"√(9+16)."},{t:"Manhattan between (0, 0) and (3, 4)",a:"7",why:"3 + 4."},{t:"Euclidean between (2, 3) and (8, 11)",a:"10",why:"√(36+64)."},{t:"Manhattan between (2, 3) and (8, 11)",a:"14",why:"6 + 8."},{t:"Hamming: Male vs Female",a:"1",why:"Different."},{t:"Hamming: Red vs Red",a:"0",why:"Same value."}]}
},

final:{
ar:[
 {text:"ترتيب الخطوات في الـ ML Pipeline اللي في السلايد:",opts:["Training ← Data Collection ← Evaluation","Data Collection ← Preprocessing ← Feature Engineering ← Model Selection ← Training ← Evaluation ← Deployment","Model Selection ← Data Collection ← Training","Evaluation ← Training ← Deployment"],correct:1,part:"p1",why:"٧ خطوات بالترتيب ده."},
 {text:"Country (Egypt, Japan) نوعه:",opts:["Ordinal","Nominal","Discrete","Continuous"],correct:1,part:"p2",why:"Categories with no natural order."},
 {text:"موديل بيعدّي على كل نقطة في الـ training بالظبط وبيفشل على الجديد:",opts:["Underfitting","Overfitting","Lazy learning","Normalization"],correct:1,part:"p3",why:"fitting noise ومش بيعمّم."},
 {text:"KNN بيتوصف بأنه:",opts:["Parametric و eager","Non-parametric و instance-based و lazy","Unsupervised دايماً","Linear model"],correct:1,part:"p4",why:"التلات صفات من السلايد."},
 {text:"K-NN بـ K = 5: الجيران 3 Category A و 2 Category B. النتيجة:",opts:["A","B","تعادل","لازم K أكبر"],correct:0,part:"p5",why:"Majority vote."},
 {text:"أنسب مقياس مسافة لمتغيرات categorical:",opts:["Euclidean","Manhattan","Hamming","Minkowski"],correct:2,part:"p7",why:"Hamming للـ categorical."},
 {text:"Minkowski بـ q = 2 هو:",opts:["Manhattan","Euclidean","Hamming","Chebyshev"],correct:1,part:"p7",why:"(Σ|x−y|²)^(1/2)."},
 {text:"زيادة K في KNN:",opts:["حدود أكثر تعقيداً","حدود أنعم (smoother)","مفيش تأثير","overfitting أكتر"],correct:1,part:"p8",why:"Higher k yields smoother decision boundaries."},
 {text:"بنختار K إزاي حسب السلايد؟",opts:["K = عدد الـ features","تجريبياً: نبدأ بـ 1 ونزود 2 ونختار أقل error","K = N دايماً","K زوجي دايماً"],correct:1,part:"p8",why:"Determined experimentally."},
 {text:"ليه KNN محتاج normalization؟",opts:["عشان يبقى أسرع","لأن الـ feature اللي مداها كبير بتسيطر على المسافة","عشان الـ labels","مش محتاج"],correct:1,part:"p9",why:"distance-based."},
 {text:"Loan من 18000 لـ 220000. Loan = 119000 بعد Min-Max:",opts:["0.5","0.54","0.45","1"],correct:0,part:"p9",why:"(119000 − 18000) / 202000 = 0.5."},
 {text:"الـ Accuracy مقياس كويس لما:",opts:["الداتا imbalanced","الـ classes متوازنة تقريباً","فيه FN كتير","multi-class بس"],correct:1,part:"p10",why:"Good measure when classes are nearly balanced!"},
 {text:"في فلتر الـ spam، أنهي أسوأ عادةً؟",opts:["FN: spam في الـ inbox","FP: إيميل مهم راح الـ spam","TP","TN"],correct:1,part:"p11",why:"ضياع إيميل حقيقي أسوأ من spam زيادة."},
 {text:"Recall = ",opts:["TP / (TP + FP)","TP / (TP + FN)","(TP + TN) / الكل","2PR / (P + R)"],correct:1,part:"p12",why:"من الـ positive الحقيقيين، كام لقاهم."},
 {text:"P = 0.5 و R = 1. الـ F1:",opts:["0.75","0.667","0.5","1"],correct:1,part:"p12",why:"2 × 0.5 × 1 / 1.5 = 0.667."},
 {text:"F1 لـ ٣ classes = 0.9 و 0.6 و 0.3. Macro-F1:",opts:["0.6","0.9","0.3","1.8"],correct:0,part:"p13",why:"(0.9 + 0.6 + 0.3) / 3 = 0.6."}],
en:[
 {text:"The order of the slide's ML pipeline:",opts:["Training → Data Collection → Evaluation","Data Collection → Preprocessing → Feature Engineering → Model Selection → Training → Evaluation → Deployment","Model Selection → Data Collection → Training","Evaluation → Training → Deployment"],correct:1,part:"p1",why:"The 7 steps in this order."},
 {text:"Country (Egypt, Japan) is:",opts:["Ordinal","Nominal","Discrete","Continuous"],correct:1,part:"p2",why:"Categories with no natural order."},
 {text:"A model passing exactly through every training point and failing on new data is:",opts:["Underfitting","Overfitting","Lazy learning","Normalization"],correct:1,part:"p3",why:"Fitting noise, not generalizing."},
 {text:"KNN is described as:",opts:["Parametric and eager","Non-parametric, instance-based and lazy","Always unsupervised","A linear model"],correct:1,part:"p4",why:"The three properties on the slide."},
 {text:"K-NN with K = 5: neighbours are 3 Category A and 2 Category B. Result:",opts:["A","B","A tie","K must be larger"],correct:0,part:"p5",why:"Majority vote."},
 {text:"The best distance measure for categorical variables:",opts:["Euclidean","Manhattan","Hamming","Minkowski"],correct:2,part:"p7",why:"Hamming for categorical."},
 {text:"Minkowski with q = 2 is:",opts:["Manhattan","Euclidean","Hamming","Chebyshev"],correct:1,part:"p7",why:"(Σ|x−y|²)^(1/2)."},
 {text:"Increasing K in KNN gives:",opts:["More complex boundaries","Smoother boundaries","No effect","More overfitting"],correct:1,part:"p8",why:"Higher k yields smoother decision boundaries."},
 {text:"How is K chosen per the slide?",opts:["K = number of features","Experimentally: start at 1, add 2, keep the lowest error","Always K = N","Always even"],correct:1,part:"p8",why:"Determined experimentally."},
 {text:"Why does KNN need normalization?",opts:["To be faster","A feature with a large range dominates the distance","Because of the labels","It doesn't"],correct:1,part:"p9",why:"It's distance-based."},
 {text:"Loan ranges 18000 to 220000. Loan = 119000 after min-max:",opts:["0.5","0.54","0.45","1"],correct:0,part:"p9",why:"(119000 − 18000) / 202000 = 0.5."},
 {text:"Accuracy is a good measure when:",opts:["Data is imbalanced","Classes are nearly balanced","There are many FNs","Only in multi-class"],correct:1,part:"p10",why:"Good measure when classes are nearly balanced!"},
 {text:"In a spam filter, which is usually worse?",opts:["FN: spam in the inbox","FP: an important email sent to spam","TP","TN"],correct:1,part:"p11",why:"Losing a real email is worse than an extra spam."},
 {text:"Recall = ",opts:["TP / (TP + FP)","TP / (TP + FN)","(TP + TN) / all","2PR / (P + R)"],correct:1,part:"p12",why:"Of the real positives, how many were found."},
 {text:"P = 0.5 and R = 1. F1:",opts:["0.75","0.667","0.5","1"],correct:1,part:"p12",why:"2 × 0.5 × 1 / 1.5 = 0.667."},
 {text:"Per-class F1 of 0.9, 0.6 and 0.3. Macro-F1:",opts:["0.6","0.9","0.3","1.8"],correct:0,part:"p13",why:"(0.9 + 0.6 + 0.3) / 3 = 0.6."}]
},

keyPoints:{
ar:[
 "Pipeline: Collection ← Preprocessing (cleaning، transformation، split) ← Feature Engineering (PCA/LDA، selection) ← Model Selection ← Training ← Evaluation ← Deployment.",
 "Features: Numerical (continuous / discrete)، Categorical (nominal / ordinal)، Text، Image، Time-series.",
 "Overfitting = حفظ الـ training والـ noise. Underfitting = متعلمش كفاية. المهم generalization.",
 "KNN: non-parametric، instance-based، lazy. اختار K ← أقرب K بالـ Euclidean ← عِد ← majority vote.",
 "Euclidean √Σ(x−y)²، Manhattan Σ|x−y|، Minkowski (Σ|x−y|^q)^(1/q)، Hamming للـ categorical.",
 "K فردي، تجريبياً (1، 3، 5…)، K أكبر ← حدود أنعم. Normalization: (X − Min)/(Max − Min).",
 "Confusion: TP، TN، FP (قال positive غلط)، FN (قال negative غلط). Accuracy مضللة مع imbalance.",
 "P = TP/(TP+FP)، R = TP/(TP+FN)، F1 = 2PR/(P+R). Macro-F1 = متوسط F1 الـ classes."],
en:[
 "Pipeline: Collection → Preprocessing (cleaning, transformation, split) → Feature Engineering (PCA/LDA, selection) → Model Selection → Training → Evaluation → Deployment.",
 "Features: numerical (continuous / discrete), categorical (nominal / ordinal), text, image, time-series.",
 "Overfitting = memorising training data and noise. Underfitting = not learning enough. Generalization is what counts.",
 "KNN: non-parametric, instance-based, lazy. Choose K → nearest K by Euclidean → count → majority vote.",
 "Euclidean √Σ(x−y)², Manhattan Σ|x−y|, Minkowski (Σ|x−y|^q)^(1/q), Hamming for categorical.",
 "Odd K, chosen experimentally (1, 3, 5…); larger K → smoother boundaries. Normalization: (X − Min)/(Max − Min).",
 "Confusion: TP, TN, FP (wrongly said positive), FN (wrongly said negative). Accuracy misleads with imbalance.",
 "P = TP/(TP+FP), R = TP/(TP+FN), F1 = 2PR/(P+R). Macro-F1 = mean of per-class F1."]
},

glossary:[
 ["ML Pipeline","الخطوات من جمع الداتا للـ deployment","Steps from data collection to deployment"],
 ["Feature engineering","عمل واختيار الـ features","Creating and selecting features"],
 ["PCA / LDA","تقليل الأبعاد","Dimensionality reduction"],
 ["Continuous / Discrete","أي رقم في مدى / عدد","Any value in a range / countable"],
 ["Nominal / Ordinal","فئات بلا ترتيب / بترتيب","Unordered / ordered categories"],
 ["Generalization","الأداء على داتا جديدة","Performance on unseen data"],
 ["Overfitting / Underfitting","حفظ الـ training والـ noise / تعلم قليل","Memorising training and noise / learning too little"],
 ["KNN","تصنيف بأغلبية أقرب K جار","Classify by majority of the K nearest neighbours"],
 ["Lazy learner","مفيش training، الحساب وقت التنبؤ","No training; computation at prediction time"],
 ["Non-parametric / instance-based","من غير معاملات / بيخزن الأمثلة","No parameters / stores the examples"],
 ["Euclidean / Manhattan","√Σ(x−y)² / Σ|x−y|","√Σ(x−y)² / Σ|x−y|"],
 ["Minkowski","الصيغة العامة (q)","The general form (q)"],
 ["Hamming distance","عدد الخانات المختلفة","Number of differing positions"],
 ["Decision boundary","الحد بين مناطق الـ classes","The border between class regions"],
 ["Min-Max normalization","(X − Min) / (Max − Min)","(X − Min) / (Max − Min)"],
 ["Accuracy","الصح ÷ الكل","Correct ÷ total"],
 ["Confusion matrix","Actual مقابل Predicted","Actual versus predicted"],
 ["TP / TN / FP / FN","صح positive / صح negative / positive غلط / negative غلط","Correct positive / correct negative / false positive / false negative"],
 ["Precision","TP / (TP + FP)","TP / (TP + FP)"],
 ["Recall","TP / (TP + FN)","TP / (TP + FN)"],
 ["F1-score","2PR / (P + R)، harmonic mean","2PR / (P + R), harmonic mean"],
 ["Macro-F1","متوسط F1 لكل class","Mean of per-class F1"]
],

tables:[
 {title:{ar:"معادلات التقييم",en:"Evaluation formulas"},head:{ar:["المقياس","المعادلة","السؤال"],en:["Metric","Formula","Question"]},en:[0,1],
  rows:[["Accuracy","(TP + TN) / total",{ar:"كام % صح؟",en:"What % is correct?"}],["Precision","TP / (TP + FP)",{ar:"من اللي قال positive، كام صح؟",en:"Of predicted positives, how many are right?"}],["Recall","TP / (TP + FN)",{ar:"من الـ positive الحقيقيين، كام لقاهم؟",en:"Of real positives, how many were found?"}],["F1","2PR / (P + R)",{ar:"توازن P و R",en:"Balances P and R"}],["Macro-F1","mean(F1 per class)",{ar:"multi-class",en:"Multi-class"}]]},
 {title:{ar:"مقاييس المسافة",en:"Distance measures"},head:{ar:["المقياس","المعادلة","لـ"],en:["Measure","Formula","For"]},en:[0,1],
  rows:[["Euclidean","√Σ(xᵢ − yᵢ)²","continuous"],["Manhattan","Σ|xᵢ − yᵢ|","continuous"],["Minkowski","(Σ|xᵢ − yᵢ|^q)^(1/q)","continuous"],["Hamming",{ar:"0 لو زي بعض، 1 لو مختلفين",en:"0 if equal, 1 if different"},"categorical"]]}
]
};
