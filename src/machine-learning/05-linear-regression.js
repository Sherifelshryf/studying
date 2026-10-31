/* Machine Learning · Lecture 5 · Linear Regression (Fall 2025)
   Source: "Lec 5 - Linear Rergression.pdf" (64 slides) + Sheet 2 (Q1) + Midterm Revision (Q5). */

const SVG_BOWL=`<svg viewBox="0 0 320 190" width="100%" style="max-width:360px" direction="ltr" role="img" aria-label="J of theta1 bowl">
<g font-family="system-ui" font-size="12" fill="currentColor">
<line x1="40" y1="160" x2="300" y2="160" stroke="currentColor"/><line x1="60" y1="20" x2="60" y2="165" stroke="currentColor"/>
<path d="${Array.from({length:53},(_,i)=>{const t=-0.3+i*0.05;const J=(14/6)*(t-1)*(t-1);const X=60+(t+0.5)*80;const Y=160-J*32;return (i?"L":"M")+X.toFixed(1)+" "+Y.toFixed(1);}).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>
${[[0,2.33],[0.5,0.58],[1,0],[1.5,0.58],[2,2.33]].map(([t,J])=>`<circle cx="${60+(t+0.5)*80}" cy="${160-J*32}" r="4.5" fill="#c00000"/>`).join("")}
${[-0.5,0,0.5,1,1.5,2,2.5].map(t=>`<text x="${60+(t+0.5)*80}" y="177" text-anchor="middle">${t}</text>`).join("")}
<text x="300" y="150" text-anchor="end">θ₁</text><text x="66" y="26">J(θ₁)</text>
<text x="88" y="80" text-anchor="end">J(0) ≈ 2.3</text><text x="122" y="136" text-anchor="end">J(0.5) ≈ 0.58</text><text x="186" y="152" font-weight="600">J(1) = 0</text>
</g></svg>`;
const T_SAL=`<table dir="ltr"><tr><th>Experience (x)</th><th>Salary (y)</th><th>h = 0</th><th>h − y</th><th>(h − y)·x</th></tr>
<tr><td>2</td><td>3</td><td>0</td><td>−3</td><td>−6</td></tr><tr><td>6</td><td>10</td><td>0</td><td>−10</td><td>−60</td></tr>
<tr><td>5</td><td>4</td><td>0</td><td>−4</td><td>−20</td></tr><tr><td>7</td><td>13</td><td>0</td><td>−13</td><td>−91</td></tr>
<tr><td colspan="3"><strong>Σ</strong></td><td><strong>−30</strong></td><td><strong>−177</strong></td></tr></table>`;
const T_REV=`<table dir="ltr"><tr><th>x (budget)</th><th>y (sales)</th><th>h = 1 + x</th><th>h − y</th><th>(h − y)·x</th></tr>
<tr><td>1</td><td>5</td><td>2</td><td>−3</td><td>−3</td></tr><tr><td>2</td><td>7</td><td>3</td><td>−4</td><td>−8</td></tr>
<tr><td>3</td><td>9</td><td>4</td><td>−5</td><td>−15</td></tr><tr><td>4</td><td>11</td><td>5</td><td>−6</td><td>−24</td></tr>
<tr><td colspan="3"><strong>Σ</strong></td><td><strong>−18</strong></td><td><strong>−50</strong></td></tr></table>`;
const T_S2=`<table dir="ltr"><tr><th>x (floors)</th><th>y (rent)</th><th>Iter 1: h = 10 + 5x</th><th>h − y</th><th>Iter 2: h = 10.4 + 7.075x</th><th>h − y</th></tr>
<tr><td>2</td><td>55</td><td>20</td><td>−35</td><td>24.55</td><td>−30.45</td></tr>
<tr><td>4</td><td>70</td><td>30</td><td>−40</td><td>38.70</td><td>−31.30</td></tr>
<tr><td>6</td><td>80</td><td>40</td><td>−40</td><td>52.85</td><td>−27.15</td></tr>
<tr><td>8</td><td>95</td><td>50</td><td>−45</td><td>67.00</td><td>−28.00</td></tr>
<tr><td colspan="2">Σ(h − y)</td><td colspan="2">−160</td><td colspan="2">−116.9</td></tr>
<tr><td colspan="2">Σ(h − y)·x</td><td colspan="2">−830</td><td colspan="2">−573</td></tr></table>`;
const T_MULTI=`<table dir="ltr"><tr><th>Size (feet²) x₁</th><th>Bedrooms x₂</th><th>Floors x₃</th><th>Age x₄</th><th>Price (1000s) y</th></tr>
<tr><td>2104</td><td>5</td><td>1</td><td>45</td><td>460</td></tr><tr><td>1416</td><td>3</td><td>2</td><td>40</td><td>232</td></tr>
<tr><td>1534</td><td>3</td><td>2</td><td>30</td><td>315</td></tr><tr><td>852</td><td>2</td><td>1</td><td>36</td><td>178</td></tr></table>`;
const T_HOUSE=`<table dir="ltr"><tr><th>House</th><th>Bedrooms</th><th>Floors</th><th>Age</th><th>Price (1000)</th></tr>
<tr><td>1</td><td>3</td><td>2</td><td>5</td><td>3.0</td></tr><tr><td>2</td><td>4</td><td>2</td><td>10</td><td>4.0</td></tr>
<tr><td>3</td><td>2</td><td>1</td><td>2</td><td>2.5</td></tr><tr><td>4</td><td>3</td><td>2</td><td>8</td><td>3.5</td></tr>
<tr><td>5</td><td>4</td><td>3</td><td>15</td><td>3.8</td></tr></table>`;
const MAT=`$$\\begin{bmatrix}1&21\\\\1&31\\\\1&45\\\\1&11\\end{bmatrix}\\begin{bmatrix}-7\\\\3\\end{bmatrix}=\\begin{bmatrix}56\\\\86\\\\128\\\\26\\end{bmatrix}$$`;
const MAT3=`$$\\begin{bmatrix}1&21\\\\1&31\\\\1&45\\\\1&11\\end{bmatrix}\\begin{bmatrix}-7&20&-15\\\\3&1&4\\end{bmatrix}=\\begin{bmatrix}56&41&69\\\\86&51&109\\\\128&65&165\\\\26&31&29\\end{bmatrix}$$`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"يعني إيه Linear Regression؟",
 idea:"Statistical method بيربط dependent variable (y) بـ independent variable واحد أو أكتر (x) عن طريق رسم خط مستقيم على النقط. مثال: سعر البيت (y) من المساحة (x).",
 body:`<p><span class="qt">Linear regression is a statistical method that models the relationship between a dependent variable and one or more independent variables by fitting a straight line to the data points.</span></p>
 <p>تطبيقات من السلايد: <span class="en">House price prediction</span>، <span class="en">Sales forecast</span>، <span class="en">Stock market predictions</span>.</p>
 <h3>مثال: House price prediction</h3>
 <ul><li><strong>Independent variable</strong> (محور X): مساحة البيت (square footage).</li>
 <li><strong>Dependent variable</strong> (محور Y): سعر البيت.</li></ul>
 <h3>Linear Regression with One Variable</h3>
 <ul><li>اسمه كمان <strong>univariate</strong>.</li><li>بنتنبأ بـ output واحد y من input واحد x.</li></ul>
 <p>السلايد بيرسم Housing Prices (Portland, Oregon) بالآلاف، وبيت مساحته 1250 feet² ← نطلع لحد الخط ← سعره حوالي <strong>230</strong> (ألف).</p>`,
 example:"لو كل ما ساعات المذاكرة بتزيد الدرجة بتزيد تقريباً بنفس المعدل، نقدر نرسم خط ونتوقع درجة طالب ذاكر 6 ساعات.",
 mistake:"الخلط بين dependent و independent. الـ dependent هو اللي بنتنبأ بيه (y، السعر)، والـ independent هو الـ input (x، المساحة).",
 linkback:"Lecture 1: regression = output رقم مستمر. KNN Regressor (Lab 2) و Decision Tree Regressor (Lab 3) كانوا regression برضه، بس من غير خط.",
 q:{text:"في توقع المبيعات من ميزانية الإعلانات، الـ dependent variable هو:",opts:["المبيعات","ميزانية الإعلانات","الـ slope","الـ intercept"],correct:0,why:"اللي بنتنبأ بيه = y = dependent."}},

{id:"p2",title:"معادلة الخط وأنواع العلاقات",
 idea:"Y = bX + a: الـ b هو الـ slope (Y بتتغير قد إيه مع X)، والـ a هو الـ intercept (فين الخط بيقطع محور Y). العلاقة ممكن تكون positive linear، negative linear، not linear، أو مفيش علاقة.",
 body:`$$Y = bX + a$$
 <ul><li><strong>X</strong>: الـ input variable</li><li><strong>Y</strong>: الـ predicted output</li>
 <li><strong>b</strong>: الـ <span class="en">slope</span> (Y بتتغير قد إيه مع X)</li>
 <li><strong>a</strong>: الـ <span class="en">intercept</span> (فين الخط بيقطع محور Y)</li></ul>
 <h3>Types of Regression models (٤ رسومات في السلايد)</h3>
 <table><tr><th>العلاقة</th><th>الشكل</th></tr>
 <tr><td><span class="en">Positive Linear Relationship</span></td><td>خط طالع</td></tr>
 <tr><td><span class="en">Negative Linear Relationship</span></td><td>خط نازل</td></tr>
 <tr><td><span class="en">Relationship NOT Linear</span></td><td>منحنى</td></tr>
 <tr><td><span class="en">No Relationship</span></td><td>خط أفقي، y مش بتتغير مع x</td></tr></table>
 <h3>درّب نفسك: نوع العلاقة؟</h3><div class="drill" data-drill="rel"></div>`,
 example:"تاكسي: الأجرة = 3 جنيه لكل كيلو + 10 جنيه فتحة عداد. الـ slope = 3 والـ intercept = 10.",
 mistake:"افتكار إن الـ slope السالب معناه خطأ. Negative slope معناه علاقة عكسية صحيحة: كل ما عمر العربية يزيد سعرها يقل.",
 linkback:"الـ Decision Tree Regressor (Lab 3) كان بيدّي قيم متقطعة (سلالم). هنا خط واحد ناعم.",
 q:{text:"Y = 5X + 20. لو X زادت 2، Y بتزيد:",opts:["10","20","5","30"],correct:0,why:"slope × التغير = 5 × 2. الـ intercept مبيأثرش على التغير."}},

{id:"p3",title:"الـ Hypothesis Function",
 idea:"ŷ = hθ(x) = θ0 + θ1·x. الـ θ0 و θ1 هما الـ parameters (weights). الـ Learning algorithm بياخد الـ training set ويطلّع h اللي بتحوّل x لـ predicted y.",
 body:`$$\\hat y = h_\\theta(x) = \\theta_0 + \\theta_1 x$$
 <ul><li>زي معادلة الخط ($\\theta_0$ = intercept، $\\theta_1$ = slope).</li>
 <li>$\\theta_0, \\theta_1$ اسمهم <span class="en">Parameters / weights</span>.</li>
 <li>بنحاول نعمل function اسمها $h_\\theta$ بتحوّل الـ input (الـ x's) للـ output (الـ y's).</li></ul>
 <p>السلايد بيرسم: <span class="en">Training set</span> ← <span class="en">Learning algorithm</span> ← <span class="en">h</span>. وبعدين x (مساحة البيت) تدخل على h وتطلع predicted y (السعر المتوقع).</p>
 <p>السؤال: <strong>How can we choose the θᵢ values?</strong> السلايد بيرسم كذا خط (أحمر، أبيض، أزرق، برتقالي) على نفس النقط. مين فيهم الأحسن؟ ده دور الـ cost function.</p>`,
 example:"وصفة: الـ hypothesis هي الوصفة (كمية دقيق × عدد الأشخاص + ثابت). الـ θ هي الأرقام في الوصفة. الـ training هو إنك تظبط الأرقام دي لحد ما الطعم يبقى مظبوط.",
 mistake:"افتكار إن x و y هما اللي بيتعلموا. الداتا (x و y) ثابتة؛ اللي بيتغير ويتعلم هو θ0 و θ1.",
 linkback:"نفس Y = bX + a من p2، بس بأسماء ML: θ0 = a و θ1 = b.",
 q:{text:"في hθ(x) = θ0 + θ1x، الموديل بيتعلم:",opts:["θ0 و θ1","x","y","m"],correct:0,why:"الـ parameters. x و y داتا."}},

{id:"p4",title:"الـ Cost Function",
 idea:"J(θ0, θ1) = (1/2m) Σ (hθ(x⁽ⁱ⁾) − y⁽ⁱ⁾)². Squared error function بتقيس قد إيه التوقعات بعيدة عن القيم الحقيقية. الهدف: minimize J.",
 body:`<p>السلايد بيرسم خط والنقط حواليه، وكل نقطة ليها خط أحمر رأسي = <span class="en">Error</span> بين <span class="en">y Actual Value</span> و <span class="en">y Predicted Value</span>.</p>
 <p>الـ <span class="en">cost function</span> بتقيس دقة الـ hypothesis: متوسط الفرق بين نتايج h على الـ x's والـ y's الحقيقية.</p>
 $$J(\\theta_0, \\theta_1) = \\frac{1}{2m}\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)^2$$
 <ul><li>$m$ = عدد الـ training examples</li><li>$(x^{(i)}, y^{(i)})$ = الـ training example رقم i</li>
 <li>$h_\\theta(x^{(i)})$ = <span class="en">the predicted value</span>، $y^{(i)}$ = <span class="en">the actual value</span></li>
 <li>اسمها <span class="en">Squared error function</span></li></ul>
 <p><strong>Objective (Our goal)</strong>: $\\min_{\\theta_0, \\theta_1} J(\\theta_0, \\theta_1)$. يعني نختار $\\theta_0, \\theta_1$ بحيث $h_\\theta(x)$ تبقى قريبة من y.</p>
 <p><small>الـ ½ موجودة عشان لما نفاضل الـ تربيع، الـ 2 تتلغي (توضيح مننا).</small></p>`,
 example:"زي ما تحسب غلطاتك في توقع مواعيد الأتوبيس: كل يوم الفرق بين توقعك والميعاد الحقيقي، تربّعه (عشان الغلطة الكبيرة تتعاقب أكتر)، وتاخد المتوسط.",
 mistake:"نسيان التربيع وجمع الأخطاء عادي: −3 و +3 هيلغوا بعض والـ cost هيطلع صفر رغم إن فيه أخطاء. وكمان القسمة على 2m مش m.",
 linkback:"ده بيجاوب سؤال p3: أحسن θ = اللي بتدّي أقل J.",
 q:{text:"m = 2، الأخطاء (h − y) = 2 و −2. J:",opts:["2","0","4","8"],correct:0,why:"(4 + 4) / (2 × 2) = 2. لو نسيت التربيع هتطلع 0."}},

{id:"p5",title:"Simplified Example: تخمين θ",
 idea:"داتا (0, 4)، (1, 7)، (2, 7)، (3, 8). تخمين θ0 = θ1 = 2 ← hθ(x) = 2 + 2x. عند x = 1: ŷ = 4 والحقيقي 7، يعني off by 3. بنجرب قيم θ تانية لحد أحسن fit.",
 body:`<table dir="ltr"><tr><th>input x</th><th>output y</th><th>h = 2 + 2x</th><th>error</th></tr>
 <tr><td>0</td><td>4</td><td>2</td><td>−2</td></tr><tr><td>1</td><td>7</td><td>4</td><td>−3</td></tr>
 <tr><td>2</td><td>7</td><td>6</td><td>−1</td></tr><tr><td>3</td><td>8</td><td>8</td><td>0</td></tr></table>
 <p>السلايد: <span class="qt">So, for input of x=1 to our hypothesis hθ(1): ŷ = 4. This is off by 3.</span></p>
 <p>وبيقول إننا هنجرب قيم مختلفة لـ $\\theta_0, \\theta_1$ عشان نلاقي أحسن "fit"، يعني أكتر "straight line" بيمثل النقط.</p>
 <p><small>إضافة مننا: J لـ θ = (2, 2) = (4 + 9 + 1 + 0) / 8 = 1.75.</small></p>`,
 example:"زي ما تظبط مراية العربية: تجرب زاوية، تبص، تعدّل، لحد ما تشوف أحسن.",
 mistake:"حساب h(1) = 2 + 2 = 4 وكتابة error = +3. الإشارة: h − y = 4 − 7 = −3 (التوقع أقل من الحقيقي).",
 linkback:"تطبيق مباشر لـ hθ (p3) والـ error اللي جوه J (p4).",
 q:{text:"بنفس h = 2 + 2x، التوقع عند x = 5:",opts:["12","10","7","14"],correct:0,why:"2 + 2 × 5."}},

{id:"p6",title:"J(θ1): الـ Cost كدالة في θ",
 idea:"بـ hθ = θ1·x على (1,1)، (2,2)، (3,3): J(0) ≈ 2.3، J(0.5) ≈ 0.58، J(1) = 0. رسم J مقابل θ1 = وعاء (bowl). أقل cost = أحسن خط.",
 body:`<p>نبسّط: $\\theta_0 = 0$، فـ $h_\\theta = \\theta_1 x$. الداتا: (1, 1)، (2, 2)، (3, 3)، m = 3، فـ $\\frac{1}{2m} = \\frac16$.</p>
 $$\\begin{aligned}J(0) &= \\tfrac16\\big((0-1)^2 + (0-2)^2 + (0-3)^2\\big)\\\\ &= \\tfrac16(1+4+9) \\approx 2.3\\end{aligned}$$
 $$\\begin{aligned}J(0.5) &= \\tfrac16\\big((0.5-1)^2 + (1-2)^2 + (1.5-3)^2\\big)\\\\ &= \\tfrac16(0.25+1+2.25) \\approx 0.58\\end{aligned}$$
 $$\\begin{aligned}J(1) &= \\tfrac16\\big((1-1)^2 + (2-2)^2 + (3-3)^2\\big)\\\\ &= 0\\end{aligned}$$
 <figure class="fig">${SVG_BOWL}<figcaption>كل θ1 بتدّي خط في رسمة h، ونقطة في رسمة J. J(1.5) و J(2) زي J(0.5) و J(0) (تماثل، حسابنا).</figcaption></figure>
 <p><strong>Minimum cost = Best fit line (our objective)</strong>.</p>
 <p>لاحظ الفرق: $h_\\theta(x)$ دالة في x (لـ θ ثابتة)، و $J(\\theta_1)$ دالة في الـ parameter.</p>`,
 example:"زي ما تدوّر على أنسب درجة حرارة للفرن: كل درجة بتدّي نتيجة، ولو رسمت \"قد إيه الكيكة وحشة\" مقابل الدرجة، هتلاقي وعاء، وتحته أحسن درجة.",
 mistake:"قسمة على m = 3 بس بدل 2m = 6. J(0) هتطلع 4.67 بدل 2.33.",
 linkback:"J من p4، بس هنا بنرسمها كدالة في θ عشان نشوف الـ minimum.",
 q:{text:"بنفس الداتا (1,1)، (2,2)، (3,3) و hθ = θ1x، J(2) =",opts:["2.33","0","0.58","4.67"],correct:0,why:"(1 + 4 + 9)/6: الأخطاء +1، +2، +3، نفس J(0) بالظبط."}},

{id:"p7",title:"J(θ0, θ1): Convex Bowl و Contour Plots",
 idea:"بـ parameterين، J سطح 3D على شكل وعاء (convex function)، أو contour plot (دواير). كل نقطة في الـ contour = خط في رسمة البيوت. مركز الدواير = أقل cost = أحسن خط.",
 body:`<p>Hypothesis: $h_\\theta(x) = \\theta_0 + \\theta_1 x$ على داتا البيوت (السعر بالآلاف مقابل المساحة).</p>
 <ul><li>الخط $h = 10 + 0.06x$ بعيد عن النقط ← نقطة عالية على السطح.</li>
 <li>السطح $J(\\theta_0, \\theta_1)$ <strong>Convex function</strong> (وعاء)، وتحته <strong>our objective</strong>.</li></ul>
 <p>السلايدات بتعرض خطوط وموقعها على الـ contour plot:</p>
 <table dir="ltr"><tr><th>Hypothesis</th><th>On the contour plot</th></tr>
 <tr><td>800 − 0.15x</td><td>far from the centre (slopes the wrong way)</td></tr>
 <tr><td>500 − 0.5x</td><td>far from the centre</td></tr>
 <tr><td>100 + 0.1x</td><td>θ0 = 100, θ1 = 0.1: near the centre, "our objective"</td></tr></table>
 <h3>Quick summary until now</h3>
 <ul><li>Hypothesis: $h_\\theta(x) = \\theta_0 + \\theta_1 x$</li>
 <li>Cost: $J(\\theta_0,\\theta_1) = \\frac1{2m}\\sum (h_\\theta(x^{(i)}) - y^{(i)})^2$</li>
 <li>Goal: $\\min J(\\theta_0, \\theta_1)$</li></ul>
 <p><strong>Our strategy until now</strong>: نفضل نغيّر $\\theta_0, \\theta_1$ عشان نقلل J لحد ما نوصل (نتمنى) لـ minimum.</p>`,
 example:"خريطة جبال بخطوط ارتفاع (contour): كل حلقة ارتفاع ثابت، وأوطى نقطة في نص الحلقات الصغيرة. إنت عايز توصل للوادي.",
 mistake:"افتكار إن كل نقطة على الـ contour plot هي نقطة داتا. لأ، كل نقطة هي اختيار (θ0, θ1) يعني خط كامل.",
 linkback:"تعميم p6 (وعاء 2D) لـ parameterين (وعاء 3D).",
 q:{text:"Contour plot لـ J(θ0, θ1): النقطة في مركز أصغر حلقة بتمثل:",opts:["θ0 و θ1 اللي بيدّوا أقل cost","أكبر error","نقطة داتا","x = 0"],correct:0,why:"المركز = minimum = best fit."}},

{id:"p8",title:"Optimization: Random Search مقابل Gradient",
 idea:"Optimization = إيجاد الـ parameters اللي بتقلل الـ cost. Strategy 1 (فكرة وحشة): Random search. Strategy 2: Following the Gradient، الاتجاه اللي مضمون رياضياً إنه steepest descent.",
 body:`<p><span class="qt">Optimization is the process of finding the set of parameters/weights θ0, θ1 that minimize the cost function.</span></p>
 <h3>Strategy 1: A first very bad idea solution: RANDOM SEARCH</h3>
 <ul><li>جرّب parameters عشوائية كتير واحفظ الأحسن (iterative refinement).</li>
 <li>ابدأ بـ weights عشوائية وحسّنها مع الوقت عشان cost أقل.</li></ul>
 <h3>Strategy 2: Following the Gradient</h3>
 <ul><li>احسب أحسن اتجاه نغيّر فيه الـ parameter vector، اتجاه مضمون رياضياً إنه <strong>steepest descend</strong>.</li>
 <li>الاتجاه ده مرتبط بالـ <strong>gradient</strong> بتاع الـ cost function.</li></ul>
 <p>السلايد بيرسم سطح $J(\\theta_0, \\theta_1)$ بجبال ووديان، ومسار نجوم نازل من فوق لأوطى نقطة: ده الـ gradient descent.</p>`,
 example:"تايه على جبل في الضباب: Random search = تنط في أماكن عشوائية. Gradient = تحس الأرض تحت رجلك وتمشي في أكتر اتجاه نازل.",
 mistake:"\"Random search مستحيل يوصل\". ممكن يوصل، بس بطيء جداً وغير مضمون؛ عشان كده السلايد بيسميه very bad idea.",
 linkback:"الـ strategy في p7 \"نفضل نغيّر θ\" محتاجة طريقة ذكية نعرف بيها نغيّر في أنهي اتجاه.",
 q:{text:"Gradient descent بيمشي في اتجاه:",opts:["Steepest descent (أسرع نزول للـ cost)","عشوائي","أكبر cost","ثابت دايماً"],correct:0,why:"الاتجاه المضمون رياضياً إنه steepest descend."}},

{id:"p9",title:"Gradient Descent: الـ Slope والـ Update Rule",
 idea:"Derivative = slope الـ tangent. Positive slope ← θ تقل. Negative slope ← θ تزيد. θj := θj − α · ∂J/∂θj، والتحديث simultaneous لـ θ0 و θ1.",
 body:`<p><strong>Derivative of function = Slope of a tangent line at any point</strong>. الـ slope رقم (scalar) ممكن يكون موجب أو سالب: positive بيطلع من الشمال لليمين، negative بينزل. (الـ horizontal slope = 0، والـ vertical undefined.)</p>
 <ul><li><span class="en">Positive slope</span> (رقم موجب) ← $\\theta$ will <strong>decrease</strong>: $\\theta_1 = \\theta_1 - \\alpha(+ve)$</li>
 <li><span class="en">Negative slope</span> (رقم سالب) ← $\\theta$ will <strong>increase</strong>: $\\theta_1 = \\theta_1 - \\alpha(-ve)$</li>
 <li>بننجح لما الـ cost يبقى في قاع الوادي، يعني minimum.</li></ul>
 <h3>الخوارزمية</h3>
 <p>بنمشي خطوات نازلين في اتجاه الـ steepest descent، وحجم الخطوة هو $\\alpha$ = <strong>learning rate</strong>.</p>
 $$\\text{repeat until convergence:}\\quad \\theta_j := \\theta_j - \\alpha\\,\\frac{\\partial}{\\partial \\theta_j}J(\\theta_0, \\theta_1) \\qquad (j = 0, 1)$$
 <p>(The new θ = the old θ − the learning rate × derivative at that point.)</p>
 <h3>المشتقات</h3>
 $$j=0:\\; \\frac{\\partial J}{\\partial \\theta_0} = \\frac1m\\sum_{i=1}^{m}(h_\\theta(x_i) - y_i)$$
 $$j=1:\\; \\frac{\\partial J}{\\partial \\theta_1} = \\frac1m\\sum_{i=1}^{m}(h_\\theta(x_i) - y_i)\\,x_i$$
 $$\\theta_0 := \\theta_0 - \\alpha\\frac1m\\sum(h_\\theta(x_i) - y_i)$$
 $$\\theta_1 := \\theta_1 - \\alpha\\frac1m\\sum(h_\\theta(x_i) - y_i)\\,x_i$$
 <ul><li>في $\\theta_0$ <strong>مفيش x</strong> لأننا بنفترض $x_0 = 1$.</li>
 <li><strong>Should be done simultaneously</strong>: احسب الاتنين بالـ θ القديمة، وبعدين حدّثهم مع بعض.</li></ul>
 <p>Repeat until convergence (لحد ما الـ error يبقى صغير): احسب predictions ← احسب الـ cost ← لو كبير حدّث الـ parameters بالـ GD.</p>
 <h3>درّب نفسك: θ هتزيد ولا تقل؟</h3><div class="drill" data-drill="dir"></div>`,
 example:"ماشي في وادي معصوب العينين: لو الأرض طالعة قدامك (slope موجب) ارجع لورا، لو نازلة (سالب) امشي لقدام. وحجم خطوتك هو α.",
 mistake:"تحديث θ0 الأول واستخدام القيمة الجديدة في حساب θ1. ده غلط؛ لازم simultaneous: الاتنين من نفس الـ predictions القديمة.",
 linkback:"Strategy 2 من p8 بالمعادلات.",
 q:{text:"عند θ1 الحالية، dJ/dθ1 = −4 و α = 0.1. θ1 الجديدة:",opts:["بتزيد 0.4","بتقل 0.4","مبتتغيرش","بتزيد 4"],correct:0,why:"θ1 − 0.1 × (−4) = θ1 + 0.4. negative slope ← θ تزيد."}},

{id:"p10",title:"الـ Learning Rate α",
 idea:"α كبير ← ممكن يـ overshoot ومـ يـ converge. α صغير جداً ← بطيء ومكلف. الشائع: 0.001، 0.003، 0.01 (default)، 0.03، 0.1، 0.3. ارسم J مقابل iterations: لازم تقل كل iteration، وإلا قلّل α.",
 body:`<p><span class="qt">The learning rate (step size) determines how big the step would be on each iteration.</span> بيحدد بنتحرك بسرعة قد إيه ناحية الـ optimal weights.</p>
 <ul><li><strong>large</strong>: ممكن <strong>fail to converge</strong> و <strong>overshoot</strong> الـ minimum (السلايد: أسهم بتنط من جنب لجنب في الوعاء).</li>
 <li><strong>very small</strong>: هياخد وقت طويل يـ converge ويبقى computationally expensive (خطوات صغيرة كتير).</li></ul>
 <p>الـ rates الشائعة: <strong>0.001، 0.003، 0.01 (default)، 0.03، 0.1، 0.3</strong>.</p>
 <p>السلايدات 32 لـ 40 بتعرض الـ GD خطوة بخطوة: كل خطوة الـ X على الـ contour بتقرب للمركز، والخط في رسمة البيوت بيلف لحد ما يعدّي وسط النقط، وبعدين بيتوقع سعر بيت 1250 feet².</p>
 <h3>Debugging gradient descent</h3>
 <p>ارسم <em>number of iterations</em> على x و $J(\\theta)$ على y. $J(\\theta)$ <strong>لازم تقل بعد كل iteration</strong>، وإلا ← <strong>decrease α</strong>.</p>
 <table><tr><th>الرسمة</th><th>المعنى</th></tr>
 <tr><td>A: نزول سريع ثم ثبات</td><td>Converges (كويس)</td></tr>
 <tr><td>B: نزول بطيء جداً</td><td>α too small: slow convergence</td></tr>
 <tr><td>C: J بتزيد</td><td>α too high: the cost function is increasing</td></tr></table>
 <h3>درّب نفسك: تشخيص α</h3><div class="drill" data-drill="lr"></div>`,
 example:"بتظبط صوت التلفزيون: لو بتلف الزرار لفات كبيرة هتعدّي الصوت المناسب رايح جاي (α كبير). لو بتلفه شعرة شعرة هتاخد ساعة (α صغير).",
 mistake:"لما الـ cost يزيد، تزوّد α عشان \"توصل أسرع\". العكس: الـ cost اللي بيزيد علامة إن α كبير ولازم تقلله.",
 linkback:"الـ α هو اللي بيتضرب في الـ derivative في update rule بتاع p9.",
 q:{text:"J(θ) بتزيد مع كل iteration. الحل:",opts:["قلّل α","زوّد α","زوّد عدد الـ features","وقّف الـ training، ده converged"],correct:0,why:"If α is too high: the cost function is increasing ← decrease α."}},

{id:"p11",title:"مثال محلول: Experience و Salary (Iteration 1)",
 idea:"θ0 = θ1 = 0، α = 0.001، m = 4. J = 294/8 = 36.75. θ0 = 0 − (0.001/4)(−30) = 0.0075. θ1 = 0 − (0.001/4)(−177) = 0.04425.",
 body:`<p>Experience (x) و Salary (y، بالـ lakhs). البداية: $\\theta_0 = 0$، $\\theta_1 = 0$ (random)، $\\alpha = 0.001$.</p>${T_SAL}
 <h3>c) Cost</h3>
 $$\\begin{aligned}J &= \\frac{1}{2\\cdot 4}\\big((0-3)^2 + (0-10)^2 + (0-4)^2 + (0-13)^2\\big)\\\\ &= \\frac18(9+100+16+169) = 36.75\\end{aligned}$$
 <h3>d) θ0 (j = 0)</h3>
 $$\\theta_0 = 0 - \\frac{0.001}{4}(-30) = 0.0075$$
 <h3>e) θ1 (j = 1)</h3>
 $$\\begin{aligned}\\theta_1 &= 0 - \\frac{0.001}{4}(-6 - 60 - 20 - 91)\\\\ &= -\\frac{0.001}{4}(-177) = 0.04425\\end{aligned}$$
 <h3>Iteration 2</h3>
 <p>بـ $\\theta_0 = 0.0075$ و $\\theta_1 = 0.04425$، الـ predictions:</p>
 <p dir="ltr">h = 0.0075 + 0.04425x → 0.096, 0.273, 0.22875, 0.31725</p>
 <p>ونكرر: cost ← update ← لحد ما الـ cost ميقلش تاني (converge). ساعتها الـ θ دي أحسن قيم.</p>`,
 example:"زي أول يوم في الجيم: البداية من صفر، وكل تمرين بيقربك خطوة صغيرة (α صغيرة) من الهدف.",
 mistake:"نسيان ضرب (h − y) في x في معادلة θ1. مجموع (h − y) = −30 ده لـ θ0 بس؛ لـ θ1 المجموع −177.",
 linkback:"Update rule من p9 بالأرقام.",
 q:{text:"في iteration 2، التوقع لـ x = 6:",opts:["0.273","0.0075","0.2655","6.04"],correct:0,why:"0.0075 + 0.04425 × 6 = 0.273."}},

{id:"p12",title:"الـ Hypothesis كضرب Matrices و Testing",
 idea:"نعرّف x0 = 1، فـ hθ(x) = θ0x0 + θ1x1 = θᵀx. للـ testing: matrix (عمود 1 وعمود x) × θ = كل الـ predictions مرة واحدة. ولأكتر من hypothesis: × matrix فيها θ لكل واحدة.",
 body:`$$x = \\begin{bmatrix}x_0\\\\x_1\\end{bmatrix} \\in \\mathbb{R}^2,\\quad \\theta = \\begin{bmatrix}\\theta_0\\\\\\theta_1\\end{bmatrix} \\in \\mathbb{R}^2,\\quad x_0 = 1 \\;\\Rightarrow\\; h_\\theta(x) = \\theta_0x_0 + \\theta_1x_1 = \\theta^T x$$
 <h3>Testing: hypothesis واحدة</h3>
 <p>Experiences 21، 31، 45، 11 و $h_\\theta(x) = -7 + 3x$. Matrix 4×2 × 2×1 = predictions 4×1:</p>${MAT}
 <h3>أكتر من hypothesis</h3>
 <p>$h_1 = -7 + 3x$، $h_2 = 20 + x$، $h_3 = -15 + 4x$. Matrix 4×2 × 2×3 = predictions 4×3 (عمود لكل hypothesis):</p>${MAT3}`,
 example:"زي شيت Excel: عمود 1 وعمود سنين الخبرة، وتضربهم في معاملات المرتب مرة واحدة بدل ما تحسب كل موظف لوحده.",
 mistake:"نسيان عمود الـ 1. من غيره مينفعش تضرب (أبعاد غلط)، والـ θ0 مش هيتضاف.",
 linkback:"نفس hθ من p3، مكتوبة بشكل يخلي الحساب أسرع.",
 q:{text:"بـ h = 20 + x، التوقع لـ 45 سنة خبرة:",opts:["65","135","165","128"],correct:0,why:"20 + 45. الـ 128 لـ h1 والـ 165 لـ h3."}},

{id:"p13",title:"أنواع Gradient Descent: Batch و Stochastic و Mini-batch",
 idea:"Batch: update بعد ما نعدّي على الداتا كلها (epoch)، تقيل على الميموري. SGD: update بعد كل مثال، أسرع بس noisy، وده ممكن يهرب من local minima. Mini-batch: batches صغيرة (32، 64، 128، 256)، الأشهر في الـ deep learning.",
 body:`<p>٣ أنواع حسب كمية الداتا اللي بنحسب بيها الـ gradient:</p>
 <h3>1. Batch Gradient Descent (Vanilla)</h3>
 <ul><li>بيحسب الـ error لكل observation، بس بيعمل update بعد ما يقيّمهم <strong>كلهم</strong>.</li>
 <li>لفة كاملة على الـ training data اسمها <strong>training epoch</strong>، فالـ update بيحصل في آخر كل epoch.</li>
 <li>مش مستخدم كتير لأنه بياكل resources كتير: الداتا كلها لازم تبقى في الميموري.</li></ul>
 <h3>2. Stochastic Gradient Descent (SGD)</h3>
 <ul><li>بيحسب الـ error ويعمل update <strong>لكل example</strong>.</li>
 <li>عادةً أسرع من الـ batch، بس الـ updates الكتير بتعمل <strong>higher variance</strong> في الـ error rate، ممكن تنط بدل ما تنزل.</li>
 <li>الـ noise ده ممكن يساعد الموديل يهرب من <strong>local minima</strong> (premature convergence).</li></ul>
 <h3>3. Mini-Batch Gradient Descent</h3>
 <ul><li>توازن بين robustness الـ SGD وكفاءة الـ batch.</li>
 <li><strong>الأكتر استخداماً في الـ deep learning</strong>.</li>
 <li>بيقسم الداتا لـ batches صغيرة، يحسب الـ error ويعمل update لكل batch.</li>
 <li>الـ "Batch size" عادةً power of 2: 32، 64، 128، 256.</li></ul>
 <h3>درّب نفسك: أنهي نوع؟</h3><div class="drill" data-drill="gd"></div>`,
 example:"مدرس بيصحح: Batch = يصحح كل الكراسات وبعدين يغيّر طريقة الشرح. SGD = يغيّر بعد كل كراسة. Mini-batch = يغيّر بعد كل 32 كراسة.",
 mistake:"\"SGD يعني الـ error بينزل بنعومة\". العكس: SGD noisy والـ error بينط، بس في المتوسط بينزل.",
 linkback:"الـ update rule في p9 كان Batch (بيجمع Σ على كل الـ m).",
 q:{text:"داتا فيها 1000 مثال و batch size = 100. في epoch واحد، Mini-batch GD بيعمل كام update؟",opts:["10","1","1000","100"],correct:0,why:"1000 / 100 = 10. Batch = 1، SGD = 1000."}},

{id:"p14",title:"Multivariate Linear Regression",
 idea:"أكتر من feature: hθ(x) = θ0 + θ1x1 + … + θnxn = θᵀx (x0 = 1). m = عدد الأمثلة، n = عدد الـ features، x⁽ⁱ⁾ = المثال i، xⱼ⁽ⁱ⁾ = feature j في المثال i.",
 body:`${T_MULTI}
 <ul><li>$m$ = عدد الـ training examples، $n$ = عدد الـ features (هنا 4).</li>
 <li>$x^{(i)}$ = الـ features بتاعة المثال i: $x^{(2)} = [1416, 3, 2, 40]$.</li>
 <li>$x_j^{(i)}$ = قيمة feature j في المثال i: $x_4^{(3)} = 30$.</li></ul>
 $$h_\\theta(x) = \\theta_0 + \\theta_1x_1 + \\theta_2x_2 + \\theta_3x_3 + \\theta_4x_4 \\qquad \\text{e.g. } h_\\theta(x) = 80 + 0.1x_1 + 0.01x_2 + 3x_3 - 2x_4$$
 <p>مع $x_0 = 1$: $x, \\theta \\in \\mathbb{R}^{n+1}$ و $h_\\theta(x) = \\theta^T x$.</p>
 <h3>Cost و GD</h3>
 $$J(\\theta) = \\frac{1}{2m}\\sum_{i=1}^{m}\\Big(\\sum_{j=0}^{n}\\theta_j x_j^{(i)} - y^{(i)}\\Big)^2$$
 $$\\text{Repeat: } \\theta_j := \\theta_j - \\alpha\\frac1m\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)x_j^{(i)} \\quad (j = 0,\\ldots,n \\text{ simultaneously})$$
 <h3>مثال السلايد الأخير</h3>${T_HOUSE}
 <p><small>السلايد بيعرض الجدول بس. قراءته بالرموز (مننا): m = 5، n = 3 (Bedrooms، floors، Age)، $x^{(2)} = [4, 2, 10]$، $x_3^{(4)} = 8$، $y^{(5)} = 3.8$.</small></p>`,
 example:"سعر شقة مش بالمساحة بس: المساحة × شوية + عدد الأوض × شوية + الدور × شوية − عمر العمارة × شوية. كل feature ليها θ.",
 mistake:"الخلط بين $x^{(i)}$ و $x_j$. الرقم اللي فوق بين قوسين هو رقم المثال (الصف)، والرقم اللي تحت هو رقم الـ feature (العمود).",
 linkback:"نفس hθ و J و GD من p3 لـ p9، بس θ بقت vector.",
 q:{text:"في جدول البيوت الأول (Size، Bedrooms، Floors، Age)، $x_1^{(4)}$ =",opts:["852","2","1","36"],correct:0,why:"المثال 4، feature 1 (Size)."}},

{id:"p15",title:"Feature Scaling",
 idea:"GD أسرع لما كل الـ features في نفس المدى تقريباً (−1 ≤ xⱼ ≤ 1). θ بتنزل بسرعة على المدى الصغير وببطء على الكبير، وبتتذبذب لو المديات مختلفة جداً. ماتطبقهاش على x0 = 1.",
 body:`<p><span class="qt">We can speed up gradient descent by having each of our input values in roughly the same range.</span></p>
 <p>لأن θ:</p>
 <ul><li>بتنزل بسرعة على الـ ranges الصغيرة</li><li>بتنزل ببطء على الـ ranges الكبيرة</li>
 <li>بتتذبذب بشكل مش كفء لما الـ variables مختلفة جداً</li></ul>
 <p>← خلي كل feature تقريباً في $-1 \\le x_j \\le 1$. <strong>(Do not apply to $x_0 = 1$)</strong>.</p>
 <p>السلايد بيرسم contour plot لـ <span class="en">Unscaled features</span> (بيضاوي طويل والمسار zigzag) مقابل <span class="en">Scaled features</span> (دواير والمسار مستقيم للمركز).</p>`,
 example:"في جدول البيوت: المساحة بالآلاف (2104) وعدد الأوض من 1 لـ 5. من غير scaling، الـ θ بتاعة المساحة حساسة جداً والتانية بطيئة جداً، فالـ GD بيتلخبط.",
 mistake:"عمل scaling لعمود الـ 1 (x0). لازم يفضل 1 عشان θ0 تفضل intercept.",
 linkback:"نفس فكرة الـ normalization في KNN (Lecture 2)، بس هنا السبب سرعة الـ GD مش المسافة.",
 q:{text:"ليه الـ GD بيبقى بطيء من غير feature scaling؟",opts:["θ بتتذبذب لأن المديات مختلفة جداً، فالـ contours بيضاوية","لأن الداتا قليلة","لأن α = 0","لأن x0 = 1"],correct:0,why:"Oscillate inefficiently when the variables are very uneven."}},

{id:"p16",title:"مسائل محلولة: Revision Q5 و Sheet 2 Q1",
 idea:"Revision: θ0 = θ1 = 1، α = 0.01 ← J = 86/8 = 10.75، θ0 = 1.045، θ1 = 1.125. Sheet 2: θ0 = 10، θ1 = 5 ← iteration 1: 10.4 و 7.075، iteration 2: 10.69225 و 8.5075.",
 body:`<h3>Midterm Revision Q5: Advertising و Daily Sales</h3>
 <p>$\\theta_0 = 1$، $\\theta_1 = 1$، $\\alpha = 0.01$، m = 4.</p>${T_REV}
 <p><strong>a) MSE cost:</strong></p>
 $$J = \\frac{1}{2m}\\sum(\\hat y_i - y_i)^2 = \\frac{9 + 16 + 25 + 36}{8} = \\frac{86}{8} = 10.75$$
 <p><small>ملف الـ revision كاتب "86/4 = 10.75"؛ الرقم النهائي صح بس المقام 8 (2m).</small></p>
 <p><strong>b) Update:</strong></p>
 $$\\theta_0 = 1 - \\frac{0.01}{4}(-18) = 1.045$$
 $$\\theta_1 = 1 - \\frac{0.01}{4}(-50) = 1.125$$
 <h3>Sheet 2 Q1: Rent من عدد الأدوار (أول iterationين)</h3>
 <p>$\\theta_0 = 10$، $\\theta_1 = 5$، $\\alpha = 0.01$، m = 4. <small>(الحل حسابنا.)</small></p>${T_S2}
 <p><strong>Iteration 1:</strong> J = (1225 + 1600 + 1600 + 2025)/8 = 806.25</p>
 $$\\theta_0 = 10 - \\frac{0.01}{4}(-160) = 10.4$$
 $$\\theta_1 = 5 - \\frac{0.01}{4}(-830) = 7.075$$
 <p><strong>Iteration 2:</strong> J ≈ 428.50 (نزل)</p>
 $$\\theta_0 = 10.4 - \\frac{0.01}{4}(-116.9) = 10.69225$$
 $$\\theta_1 = 7.075 - \\frac{0.01}{4}(-573) = 8.5075$$`,
 example:"زي ما تظبط سعر منتج كل أسبوع بناءً على غلطتك في توقع المبيعات: كل أسبوع الغلطة بتقل (806 ← 428).",
 mistake:"في iteration 2 استخدام θ القديمة (10 و 5). لازم تحسب predictions جديدة بـ 10.4 و 7.075 الأول.",
 linkback:"نفس خطوات p11 بالظبط: table ← Σ(h − y) و Σ(h − y)x ← update.",
 q:{text:"في Revision Q5 بعد الـ update، التوقع لـ x = 2:",opts:["3.295","3","2.17","4.25"],correct:0,why:"1.045 + 1.125 × 2 = 3.295."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"What linear regression is",
 idea:"A statistical method that models the relationship between a dependent variable (y) and one or more independent variables (x) by fitting a straight line to the points. Example: house price (y) from size (x).",
 body:`<p><span class="qt">Linear regression is a statistical method that models the relationship between a dependent variable and one or more independent variables by fitting a straight line to the data points.</span></p>
 <p>Applications on the slide: <span class="en">house price prediction</span>, <span class="en">sales forecast</span>, <span class="en">stock market predictions</span>.</p>
 <h3>Example: house price prediction</h3>
 <ul><li><strong>Independent variable</strong> (X-axis): square footage of the house.</li>
 <li><strong>Dependent variable</strong> (Y-axis): house price.</li></ul>
 <h3>Linear regression with one variable</h3>
 <ul><li>Also known as <strong>univariate</strong>.</li><li>Predict a single output y from a single input x.</li></ul>
 <p>The slide plots housing prices (Portland, Oregon) in thousands; a 1250 feet² house → go up to the line → about <strong>230</strong> (thousand).</p>`,
 example:"If more study hours raise the grade at roughly the same rate, we can draw a line and predict the grade of a student who studied 6 hours.",
 mistake:"Mixing up dependent and independent. The dependent variable is what we predict (y, the price); the independent one is the input (x, the size).",
 linkback:"Lecture 1: regression = a continuous numeric output. The KNN regressor (Lab 2) and tree regressor (Lab 3) were regression too, without a line.",
 q:{text:"Predicting sales from advertising budget, the dependent variable is:",opts:["Sales","Advertising budget","The slope","The intercept"],correct:0,why:"What we predict = y = dependent."}},

{id:"p2",title:"The line equation and types of relationship",
 idea:"Y = bX + a: b is the slope (how much Y changes with X), a is the intercept (where the line crosses the Y-axis). The relationship can be positive linear, negative linear, not linear, or none.",
 body:`$$Y = bX + a$$
 <ul><li><strong>X</strong>: the input variable</li><li><strong>Y</strong>: the predicted output</li>
 <li><strong>b</strong>: the <span class="en">slope</span> (how much Y changes with X)</li>
 <li><strong>a</strong>: the <span class="en">intercept</span> (where the line crosses the Y-axis)</li></ul>
 <h3>Types of regression models (four plots on the slide)</h3>
 <table><tr><th>Relationship</th><th>Shape</th></tr>
 <tr><td><span class="en">Positive Linear Relationship</span></td><td>Rising line</td></tr>
 <tr><td><span class="en">Negative Linear Relationship</span></td><td>Falling line</td></tr>
 <tr><td><span class="en">Relationship NOT Linear</span></td><td>A curve</td></tr>
 <tr><td><span class="en">No Relationship</span></td><td>Flat line; y does not change with x</td></tr></table>
 <h3>Practice: which relationship?</h3><div class="drill" data-drill="rel"></div>`,
 example:"A taxi: fare = 3 pounds per km + 10 pounds starting fee. Slope = 3, intercept = 10.",
 mistake:"Thinking a negative slope means an error. It means an inverse relationship: the older the car, the lower its price.",
 linkback:"The decision tree regressor (Lab 3) gave stepwise values. Here it is one smooth line.",
 q:{text:"Y = 5X + 20. If X increases by 2, Y increases by:",opts:["10","20","5","30"],correct:0,why:"Slope × change = 5 × 2. The intercept does not affect the change."}},

{id:"p3",title:"The hypothesis function",
 idea:"ŷ = hθ(x) = θ0 + θ1·x. θ0 and θ1 are the parameters (weights). The learning algorithm takes the training set and outputs h, which maps x to a predicted y.",
 body:`$$\\hat y = h_\\theta(x) = \\theta_0 + \\theta_1 x$$
 <ul><li>Like the equation of a straight line ($\\theta_0$ = intercept, $\\theta_1$ = slope).</li>
 <li>$\\theta_0, \\theta_1$ are the <span class="en">parameters / weights</span>.</li>
 <li>We are creating a function $h_\\theta$ that maps the inputs (x's) to the outputs (y's).</li></ul>
 <p>The slide draws: <span class="en">training set</span> → <span class="en">learning algorithm</span> → <span class="en">h</span>; then x (living area) goes into h and out comes the predicted y (price).</p>
 <p>The question: <strong>how can we choose the θᵢ values?</strong> The slide draws several lines (red, white, blue, orange) on the same points. Which is best? That is the cost function's job.</p>`,
 example:"A recipe: the hypothesis is the recipe (flour × number of people + a constant); θ are the numbers in it; training is adjusting them until it tastes right.",
 mistake:"Thinking x and y are what is learned. The data (x and y) is fixed; θ0 and θ1 are what change and get learned.",
 linkback:"The same Y = bX + a from p2, with ML names: θ0 = a, θ1 = b.",
 q:{text:"In hθ(x) = θ0 + θ1x, the model learns:",opts:["θ0 and θ1","x","y","m"],correct:0,why:"The parameters. x and y are data."}},

{id:"p4",title:"The cost function",
 idea:"J(θ0, θ1) = (1/2m) Σ (hθ(x⁽ⁱ⁾) − y⁽ⁱ⁾)². The squared error function measures how far predictions are from the actual values. Goal: minimise J.",
 body:`<p>The slide draws a line with points around it; each point has a red vertical segment = the <span class="en">error</span> between the <span class="en">actual value y</span> and the <span class="en">predicted value</span>.</p>
 <p>The <span class="en">cost function</span> measures the accuracy of the hypothesis: an average over the hypothesis results on the x's compared with the actual y's.</p>
 $$J(\\theta_0, \\theta_1) = \\frac{1}{2m}\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)^2$$
 <ul><li>$m$ = number of training examples</li><li>$(x^{(i)}, y^{(i)})$ = the i-th training example</li>
 <li>$h_\\theta(x^{(i)})$ = <span class="en">the predicted value</span>, $y^{(i)}$ = <span class="en">the actual value</span></li>
 <li>Called the <span class="en">squared error function</span></li></ul>
 <p><strong>Objective (our goal)</strong>: $\\min_{\\theta_0, \\theta_1} J(\\theta_0, \\theta_1)$: choose $\\theta_0, \\theta_1$ so that $h_\\theta(x)$ is close to y.</p>
 <p><small>The ½ is there so that differentiating the square cancels the 2 (our note).</small></p>`,
 example:"Scoring your bus-time guesses: each day take the difference between your guess and the real time, square it (so big misses count more), and average.",
 mistake:"Forgetting to square and just adding errors: −3 and +3 cancel and the cost looks like zero despite errors. Also, divide by 2m, not m.",
 linkback:"This answers p3's question: the best θ is the one with the smallest J.",
 q:{text:"m = 2, errors (h − y) = 2 and −2. J:",opts:["2","0","4","8"],correct:0,why:"(4 + 4) / (2 × 2) = 2. Without squaring you would get 0."}},

{id:"p5",title:"Simplified example: guessing θ",
 idea:"Data (0, 4), (1, 7), (2, 7), (3, 8). Guess θ0 = θ1 = 2 → hθ(x) = 2 + 2x. At x = 1: ŷ = 4 vs actual 7, off by 3. Try other θ values for the best fit.",
 body:`<table dir="ltr"><tr><th>input x</th><th>output y</th><th>h = 2 + 2x</th><th>error</th></tr>
 <tr><td>0</td><td>4</td><td>2</td><td>−2</td></tr><tr><td>1</td><td>7</td><td>4</td><td>−3</td></tr>
 <tr><td>2</td><td>7</td><td>6</td><td>−1</td></tr><tr><td>3</td><td>8</td><td>8</td><td>0</td></tr></table>
 <p>The slide: <span class="qt">So, for input of x=1 to our hypothesis hθ(1): ŷ = 4. This is off by 3.</span></p>
 <p>We try various values of $\\theta_0, \\theta_1$ to find the best possible "fit", the most representative "straight line" through the points.</p>
 <p><small>Our addition: J for θ = (2, 2) is (4 + 9 + 1 + 0) / 8 = 1.75.</small></p>`,
 example:"Adjusting a car mirror: try an angle, look, adjust, until the view is best.",
 mistake:"Computing h(1) = 4 and writing the error as +3. The sign: h − y = 4 − 7 = −3 (the prediction is below the truth).",
 linkback:"A direct use of hθ (p3) and the error inside J (p4).",
 q:{text:"With h = 2 + 2x, the prediction at x = 5:",opts:["12","10","7","14"],correct:0,why:"2 + 2 × 5."}},

{id:"p6",title:"J(θ1): cost as a function of θ",
 idea:"With hθ = θ1·x on (1,1), (2,2), (3,3): J(0) ≈ 2.3, J(0.5) ≈ 0.58, J(1) = 0. Plotting J against θ1 gives a bowl. Minimum cost = best line.",
 body:`<p>Simplify: $\\theta_0 = 0$, so $h_\\theta = \\theta_1 x$. Data: (1, 1), (2, 2), (3, 3); m = 3, so $\\frac{1}{2m} = \\frac16$.</p>
 $$\\begin{aligned}J(0) &= \\tfrac16\\big((0-1)^2 + (0-2)^2 + (0-3)^2\\big)\\\\ &= \\tfrac16(1+4+9) \\approx 2.3\\end{aligned}$$
 $$\\begin{aligned}J(0.5) &= \\tfrac16\\big((0.5-1)^2 + (1-2)^2 + (1.5-3)^2\\big)\\\\ &= \\tfrac16(0.25+1+2.25) \\approx 0.58\\end{aligned}$$
 $$\\begin{aligned}J(1) &= \\tfrac16\\big((1-1)^2 + (2-2)^2 + (3-3)^2\\big)\\\\ &= 0\\end{aligned}$$
 <figure class="fig">${SVG_BOWL}<figcaption>Each θ1 is a line in the h plot and a point on the J plot. J(1.5) and J(2) mirror J(0.5) and J(0) (symmetry, our calculation).</figcaption></figure>
 <p><strong>Minimum cost = best fit line (our objective)</strong>.</p>
 <p>Note: $h_\\theta(x)$ is a function of x (for fixed θ); $J(\\theta_1)$ is a function of the parameter.</p>`,
 example:"Finding the best oven temperature: each temperature gives a result; plot \"how bad the cake is\" against temperature and you get a bowl whose bottom is the best setting.",
 mistake:"Dividing by m = 3 instead of 2m = 6. J(0) would come out 4.67 instead of 2.33.",
 linkback:"J from p4, now plotted against θ to find the minimum.",
 q:{text:"Same data (1,1), (2,2), (3,3) and hθ = θ1x: J(2) =",opts:["2.33","0","0.58","4.67"],correct:0,why:"(1 + 4 + 9)/6: errors +1, +2, +3, exactly like J(0)."}},

{id:"p7",title:"J(θ0, θ1): convex bowl and contour plots",
 idea:"With two parameters J is a 3D bowl (convex function), or a contour plot (rings). Each point on the contour is one line in the house plot. The centre of the rings = lowest cost = best line.",
 body:`<p>Hypothesis: $h_\\theta(x) = \\theta_0 + \\theta_1 x$ on the house data (price in thousands against size).</p>
 <ul><li>The line $h = 10 + 0.06x$ is far from the points → a high point on the surface.</li>
 <li>The surface $J(\\theta_0, \\theta_1)$ is a <strong>convex function</strong> (a bowl), with <strong>our objective</strong> at its bottom.</li></ul>
 <p>The slides show lines and their position on the contour plot:</p>
 <table dir="ltr"><tr><th>Hypothesis</th><th>On the contour plot</th></tr>
 <tr><td>800 − 0.15x</td><td>far from the centre (slopes the wrong way)</td></tr>
 <tr><td>500 − 0.5x</td><td>far from the centre</td></tr>
 <tr><td>100 + 0.1x</td><td>θ0 = 100, θ1 = 0.1: near the centre, "our objective"</td></tr></table>
 <h3>Quick summary until now</h3>
 <ul><li>Hypothesis: $h_\\theta(x) = \\theta_0 + \\theta_1 x$</li>
 <li>Cost: $J(\\theta_0,\\theta_1) = \\frac1{2m}\\sum (h_\\theta(x^{(i)}) - y^{(i)})^2$</li>
 <li>Goal: $\\min J(\\theta_0, \\theta_1)$</li></ul>
 <p><strong>Our strategy until now</strong>: keep changing $\\theta_0, \\theta_1$ to reduce J until we hopefully end up at a minimum.</p>`,
 example:"A topographic map with contour lines: each ring is one height, and the lowest point is inside the smallest rings. You want to reach the valley.",
 mistake:"Thinking each point on the contour plot is a data point. Each point is a choice of (θ0, θ1), i.e. a whole line.",
 linkback:"Generalises p6 (a 2D bowl) to two parameters (a 3D bowl).",
 q:{text:"On a contour plot of J(θ0, θ1), the centre of the smallest ring is:",opts:["The θ0, θ1 with the lowest cost","The largest error","A data point","x = 0"],correct:0,why:"Centre = minimum = best fit."}},

{id:"p8",title:"Optimisation: random search vs the gradient",
 idea:"Optimisation = finding the parameters that minimise the cost. Strategy 1 (a very bad idea): random search. Strategy 2: follow the gradient, the direction mathematically guaranteed to be the steepest descent.",
 body:`<p><span class="qt">Optimization is the process of finding the set of parameters/weights θ0, θ1 that minimize the cost function.</span></p>
 <h3>Strategy 1: a first very bad idea solution: RANDOM SEARCH</h3>
 <ul><li>Try many random parameters and keep track of what works best (iterative refinement).</li>
 <li>Start with random weights and refine them over time to get lower cost.</li></ul>
 <h3>Strategy 2: following the gradient</h3>
 <ul><li>Compute the best direction to change the parameter vector, mathematically guaranteed to be the <strong>steepest descent</strong>.</li>
 <li>This direction is related to the <strong>gradient</strong> of the cost function.</li></ul>
 <p>The slide draws a $J(\\theta_0, \\theta_1)$ surface with hills and valleys and a path of stars descending to a low point: that is gradient descent.</p>`,
 example:"Lost on a foggy mountain: random search = jumping to random spots; gradient = feeling the ground and walking in the most downhill direction.",
 mistake:"\"Random search can never get there.\" It can, but slowly and with no guarantee, which is why the slide calls it a very bad idea.",
 linkback:"p7's strategy \"keep changing θ\" needs a smart way to know which direction to change.",
 q:{text:"Gradient descent moves in the direction of:",opts:["Steepest descent (fastest decrease of the cost)","A random direction","The largest cost","A fixed direction"],correct:0,why:"The direction mathematically guaranteed to be the steepest descent."}},

{id:"p9",title:"Gradient descent: slope and update rule",
 idea:"Derivative = slope of the tangent. Positive slope → θ decreases. Negative slope → θ increases. θj := θj − α · ∂J/∂θj, updating θ0 and θ1 simultaneously.",
 body:`<p><strong>Derivative of a function = slope of the tangent line at any point</strong>. The slope is a scalar, positive or negative: positive rises from left to right, negative falls. (Horizontal slope = 0; vertical is undefined.)</p>
 <ul><li><span class="en">Positive slope</span> → θ will <strong>decrease</strong>: $\\theta_1 = \\theta_1 - \\alpha(+ve)$</li>
 <li><span class="en">Negative slope</span> → θ will <strong>increase</strong>: $\\theta_1 = \\theta_1 - \\alpha(-ve)$</li>
 <li>We have succeeded when the cost is at the bottom of the pit, i.e. its minimum.</li></ul>
 <h3>The algorithm</h3>
 <p>Take steps down the cost function in the direction of steepest descent; the step size is $\\alpha$, the <strong>learning rate</strong>.</p>
 $$\\text{repeat until convergence:}\\quad \\theta_j := \\theta_j - \\alpha\\,\\frac{\\partial}{\\partial \\theta_j}J(\\theta_0, \\theta_1) \\qquad (j = 0, 1)$$
 <p>(The new θ = the old θ − the learning rate × the derivative at that point.)</p>
 <h3>The derivatives</h3>
 $$j=0:\\; \\frac{\\partial J}{\\partial \\theta_0} = \\frac1m\\sum_{i=1}^{m}(h_\\theta(x_i) - y_i)$$
 $$j=1:\\; \\frac{\\partial J}{\\partial \\theta_1} = \\frac1m\\sum_{i=1}^{m}(h_\\theta(x_i) - y_i)\\,x_i$$
 $$\\theta_0 := \\theta_0 - \\alpha\\frac1m\\sum(h_\\theta(x_i) - y_i)$$
 $$\\theta_1 := \\theta_1 - \\alpha\\frac1m\\sum(h_\\theta(x_i) - y_i)\\,x_i$$
 <ul><li>There is <strong>no x</strong> in the θ0 update because we assume $x_0 = 1$.</li>
 <li><strong>Should be done simultaneously</strong>: compute both with the old θ, then update together.</li></ul>
 <p>Repeat until convergence (until the error is small): predict → compute the cost → if large, update the parameters with GD.</p>
 <h3>Practice: does θ go up or down?</h3><div class="drill" data-drill="dir"></div>`,
 example:"Walking blindfolded in a valley: if the ground rises ahead (positive slope) step back; if it falls (negative) step forward. Your step size is α.",
 mistake:"Updating θ0 first and using the new value when computing θ1. Wrong: updates must be simultaneous, both from the same old predictions.",
 linkback:"Strategy 2 from p8, as equations.",
 q:{text:"At the current θ1, dJ/dθ1 = −4 and α = 0.1. The new θ1:",opts:["Increases by 0.4","Decreases by 0.4","Unchanged","Increases by 4"],correct:0,why:"θ1 − 0.1 × (−4) = θ1 + 0.4. Negative slope → θ increases."}},

{id:"p10",title:"The learning rate α",
 idea:"α too large → may overshoot and fail to converge. α very small → slow and expensive. Common: 0.001, 0.003, 0.01 (default), 0.03, 0.1, 0.3. Plot J against iterations: it must fall every iteration, otherwise decrease α.",
 body:`<p><span class="qt">The learning rate (step size) determines how big the step would be on each iteration.</span> It sets how fast we move toward the optimal weights.</p>
 <ul><li><strong>Large</strong>: may <strong>fail to converge</strong> and <strong>overshoot</strong> the minimum (the slide shows arrows bouncing across the bowl).</li>
 <li><strong>Very small</strong>: takes a long time to converge and becomes computationally expensive (many tiny steps).</li></ul>
 <p>Most commonly used rates: <strong>0.001, 0.003, 0.01 (default), 0.03, 0.1, 0.3</strong>.</p>
 <p>Slides 32 to 40 animate GD: each step the X on the contour plot moves toward the centre while the line in the house plot rotates until it runs through the points, then predicts the price of a 1250 feet² house.</p>
 <h3>Debugging gradient descent</h3>
 <p>Plot the <em>number of iterations</em> on x and $J(\\theta)$ on y. $J(\\theta)$ <strong>should decrease after each iteration</strong>, else → <strong>decrease α</strong>.</p>
 <table><tr><th>Plot</th><th>Meaning</th></tr>
 <tr><td>A: fast drop then flat</td><td>Converges (good)</td></tr>
 <tr><td>B: very slow drop</td><td>α too small: slow convergence</td></tr>
 <tr><td>C: J increases</td><td>α too high: the cost function is increasing</td></tr></table>
 <h3>Practice: diagnose α</h3><div class="drill" data-drill="lr"></div>`,
 example:"Setting the TV volume: turning the knob in big jumps overshoots back and forth (α too large); turning it a hair at a time takes forever (α too small).",
 mistake:"When the cost rises, increasing α to \"get there faster\". The opposite: a rising cost means α is too large and must be reduced.",
 linkback:"α multiplies the derivative in the p9 update rule.",
 q:{text:"J(θ) increases with every iteration. The fix:",opts:["Decrease α","Increase α","Add more features","Stop, it has converged"],correct:0,why:"If α is too high the cost function increases → decrease α."}},

{id:"p11",title:"Worked example: experience and salary (iteration 1)",
 idea:"θ0 = θ1 = 0, α = 0.001, m = 4. J = 294/8 = 36.75. θ0 = 0 − (0.001/4)(−30) = 0.0075. θ1 = 0 − (0.001/4)(−177) = 0.04425.",
 body:`<p>Experience (x) and salary (y, in lakhs). Start: $\\theta_0 = 0$, $\\theta_1 = 0$ (random), $\\alpha = 0.001$.</p>${T_SAL}
 <h3>c) Cost</h3>
 $$\\begin{aligned}J &= \\frac{1}{2\\cdot 4}\\big((0-3)^2 + (0-10)^2 + (0-4)^2 + (0-13)^2\\big)\\\\ &= \\frac18(9+100+16+169) = 36.75\\end{aligned}$$
 <h3>d) θ0 (j = 0)</h3>
 $$\\theta_0 = 0 - \\frac{0.001}{4}(-30) = 0.0075$$
 <h3>e) θ1 (j = 1)</h3>
 $$\\begin{aligned}\\theta_1 &= 0 - \\frac{0.001}{4}(-6 - 60 - 20 - 91)\\\\ &= -\\frac{0.001}{4}(-177) = 0.04425\\end{aligned}$$
 <h3>Iteration 2</h3>
 <p>With $\\theta_0 = 0.0075$ and $\\theta_1 = 0.04425$, the predictions are:</p>
 <p dir="ltr">h = 0.0075 + 0.04425x → 0.096, 0.273, 0.22875, 0.31725</p>
 <p>Repeat: cost → update → until the cost stops decreasing (converges). Those θ values are then the best.</p>`,
 example:"Like the first day at the gym: you start from zero and each session brings you a small step (small α) closer to the goal.",
 mistake:"Forgetting to multiply (h − y) by x in the θ1 update. Σ(h − y) = −30 is for θ0 only; for θ1 the sum is −177.",
 linkback:"The p9 update rule with numbers.",
 q:{text:"In iteration 2, the prediction for x = 6:",opts:["0.273","0.0075","0.2655","6.04"],correct:0,why:"0.0075 + 0.04425 × 6 = 0.273."}},

{id:"p12",title:"The hypothesis as a matrix product, and testing",
 idea:"Define x0 = 1, so hθ(x) = θ0x0 + θ1x1 = θᵀx. For testing: a matrix (a column of 1s and a column of x) × θ = all predictions at once. For several hypotheses, multiply by a matrix with one θ per column.",
 body:`$$x = \\begin{bmatrix}x_0\\\\x_1\\end{bmatrix} \\in \\mathbb{R}^2,\\quad \\theta = \\begin{bmatrix}\\theta_0\\\\\\theta_1\\end{bmatrix} \\in \\mathbb{R}^2,\\quad x_0 = 1 \\;\\Rightarrow\\; h_\\theta(x) = \\theta_0x_0 + \\theta_1x_1 = \\theta^T x$$
 <h3>Testing: one hypothesis</h3>
 <p>Experiences 21, 31, 45, 11 and $h_\\theta(x) = -7 + 3x$. A 4×2 matrix × 2×1 = 4×1 predictions:</p>${MAT}
 <h3>Several hypotheses</h3>
 <p>$h_1 = -7 + 3x$, $h_2 = 20 + x$, $h_3 = -15 + 4x$. 4×2 × 2×3 = 4×3 predictions (one column per hypothesis):</p>${MAT3}`,
 example:"Like a spreadsheet: a column of 1s and a column of years of experience, multiplied by the salary coefficients in one go instead of employee by employee.",
 mistake:"Forgetting the column of 1s. Without it the shapes do not match and θ0 is never added.",
 linkback:"The same hθ from p3, written so that computing is faster.",
 q:{text:"With h = 20 + x, the prediction for 45 years of experience:",opts:["65","135","165","128"],correct:0,why:"20 + 45. 128 is h1 and 165 is h3."}},

{id:"p13",title:"Gradient descent variants: batch, stochastic, mini-batch",
 idea:"Batch: update after going through all the data (one epoch); memory-heavy. SGD: update after each example; faster but noisy, which can escape local minima. Mini-batch: small batches (32, 64, 128, 256), the most common in deep learning.",
 body:`<p>Three variants, by the amount of data used to compute the gradient:</p>
 <h3>1. Batch gradient descent (vanilla)</h3>
 <ul><li>Computes the error for each observation, but updates only after <strong>all</strong> have been evaluated.</li>
 <li>One cycle through the whole training set is a <strong>training epoch</strong>; updates happen at the end of each epoch.</li>
 <li>Not often used: it consumes huge resources, since the entire dataset must stay in memory.</li></ul>
 <h3>2. Stochastic gradient descent (SGD)</h3>
 <ul><li>Computes the error and updates the model <strong>for each example</strong>.</li>
 <li>Usually faster than batch, but frequent updates give a <strong>higher variance</strong> in the error rate, which can jump around instead of decreasing.</li>
 <li>The noisy updates can help the model avoid <strong>local minima</strong> (premature convergence).</li></ul>
 <h3>3. Mini-batch gradient descent</h3>
 <ul><li>Balances SGD's robustness and batch GD's efficiency.</li>
 <li><strong>The most common implementation in deep learning</strong>.</li>
 <li>Splits the training set into small batches used to compute the error and update the coefficients.</li>
 <li>\"Batch size\" is commonly a power of 2: 32, 64, 128, 256.</li></ul>
 <h3>Practice: which variant?</h3><div class="drill" data-drill="gd"></div>`,
 example:"A teacher marking: batch = mark every notebook, then change the teaching; SGD = change after each notebook; mini-batch = change after every 32 notebooks.",
 mistake:"\"SGD means the error falls smoothly.\" The opposite: SGD is noisy and the error jumps around, though it falls on average.",
 linkback:"The p9 update rule was batch (it sums Σ over all m).",
 q:{text:"1000 examples, batch size 100. In one epoch, mini-batch GD makes how many updates?",opts:["10","1","1000","100"],correct:0,why:"1000 / 100 = 10. Batch = 1, SGD = 1000."}},

{id:"p14",title:"Multivariate linear regression",
 idea:"Several features: hθ(x) = θ0 + θ1x1 + … + θnxn = θᵀx (x0 = 1). m = number of examples, n = number of features, x⁽ⁱ⁾ = example i, xⱼ⁽ⁱ⁾ = feature j of example i.",
 body:`${T_MULTI}
 <ul><li>$m$ = number of training examples, $n$ = number of features (here 4).</li>
 <li>$x^{(i)}$ = the features of example i: $x^{(2)} = [1416, 3, 2, 40]$.</li>
 <li>$x_j^{(i)}$ = value of feature j in example i: $x_4^{(3)} = 30$.</li></ul>
 $$h_\\theta(x) = \\theta_0 + \\theta_1x_1 + \\theta_2x_2 + \\theta_3x_3 + \\theta_4x_4 \\qquad \\text{e.g. } h_\\theta(x) = 80 + 0.1x_1 + 0.01x_2 + 3x_3 - 2x_4$$
 <p>With $x_0 = 1$: $x, \\theta \\in \\mathbb{R}^{n+1}$ and $h_\\theta(x) = \\theta^T x$.</p>
 <h3>Cost and GD</h3>
 $$J(\\theta) = \\frac{1}{2m}\\sum_{i=1}^{m}\\Big(\\sum_{j=0}^{n}\\theta_j x_j^{(i)} - y^{(i)}\\Big)^2$$
 $$\\text{Repeat: } \\theta_j := \\theta_j - \\alpha\\frac1m\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)x_j^{(i)} \\quad (j = 0,\\ldots,n \\text{ simultaneously})$$
 <h3>The last example slide</h3>${T_HOUSE}
 <p><small>The slide only shows the table. Reading it with the notation (ours): m = 5, n = 3 (bedrooms, floors, age), $x^{(2)} = [4, 2, 10]$, $x_3^{(4)} = 8$, $y^{(5)} = 3.8$.</small></p>`,
 example:"A flat's price depends on more than its area: area × something + rooms × something + floor × something − building age × something. Each feature has its own θ.",
 mistake:"Confusing $x^{(i)}$ with $x_j$. The superscript in brackets is the example (row) number; the subscript is the feature (column) number.",
 linkback:"The same hθ, J and GD from p3 to p9, with θ now a vector.",
 q:{text:"In the first house table (Size, Bedrooms, Floors, Age), $x_1^{(4)}$ =",opts:["852","2","1","36"],correct:0,why:"Example 4, feature 1 (size)."}},

{id:"p15",title:"Feature scaling",
 idea:"GD is faster when all features are in roughly the same range (−1 ≤ xⱼ ≤ 1). θ descends quickly on small ranges, slowly on large ones, and oscillates when ranges are very uneven. Do not scale x0 = 1.",
 body:`<p><span class="qt">We can speed up gradient descent by having each of our input values in roughly the same range.</span></p>
 <p>Because θ will:</p>
 <ul><li>descend quickly on small ranges</li><li>descend slowly on large ranges</li>
 <li>oscillate inefficiently when the variables are very uneven</li></ul>
 <p>→ Get every feature into approximately $-1 \\le x_j \\le 1$. <strong>(Do not apply to $x_0 = 1$.)</strong></p>
 <p>The slide draws a contour plot for <span class="en">unscaled features</span> (long ellipses, zig-zag path) against <span class="en">scaled features</span> (circles, straight path to the centre).</p>`,
 example:"In the house table, size is in the thousands (2104) while bedrooms run from 1 to 5. Unscaled, the size θ is very sensitive and the other very slow, so GD struggles.",
 mistake:"Scaling the column of 1s (x0). It must stay 1 so that θ0 remains the intercept.",
 linkback:"The same idea as normalisation in KNN (Lecture 2), but here the reason is GD speed, not distance.",
 q:{text:"Why is GD slow without feature scaling?",opts:["θ oscillates because the ranges are very uneven, making the contours elongated","There is too little data","α = 0","x0 = 1"],correct:0,why:"It oscillates inefficiently when the variables are very uneven."}},

{id:"p16",title:"Solved problems: Revision Q5 and Sheet 2 Q1",
 idea:"Revision: θ0 = θ1 = 1, α = 0.01 → J = 86/8 = 10.75, θ0 = 1.045, θ1 = 1.125. Sheet 2: θ0 = 10, θ1 = 5 → iteration 1: 10.4 and 7.075; iteration 2: 10.69225 and 8.5075.",
 body:`<h3>Midterm Revision Q5: advertising and daily sales</h3>
 <p>$\\theta_0 = 1$, $\\theta_1 = 1$, $\\alpha = 0.01$, m = 4.</p>${T_REV}
 <p><strong>a) MSE cost:</strong></p>
 $$J = \\frac{1}{2m}\\sum(\\hat y_i - y_i)^2 = \\frac{9 + 16 + 25 + 36}{8} = \\frac{86}{8} = 10.75$$
 <p><small>The revision file writes \"86/4 = 10.75\"; the result is right but the denominator is 8 (2m).</small></p>
 <p><strong>b) Update:</strong></p>
 $$\\theta_0 = 1 - \\frac{0.01}{4}(-18) = 1.045$$
 $$\\theta_1 = 1 - \\frac{0.01}{4}(-50) = 1.125$$
 <h3>Sheet 2 Q1: rent from number of floors (first two iterations)</h3>
 <p>$\\theta_0 = 10$, $\\theta_1 = 5$, $\\alpha = 0.01$, m = 4. <small>(Our solution.)</small></p>${T_S2}
 <p><strong>Iteration 1:</strong> J = (1225 + 1600 + 1600 + 2025)/8 = 806.25</p>
 $$\\theta_0 = 10 - \\frac{0.01}{4}(-160) = 10.4$$
 $$\\theta_1 = 5 - \\frac{0.01}{4}(-830) = 7.075$$
 <p><strong>Iteration 2:</strong> J ≈ 428.50 (lower)</p>
 $$\\theta_0 = 10.4 - \\frac{0.01}{4}(-116.9) = 10.69225$$
 $$\\theta_1 = 7.075 - \\frac{0.01}{4}(-573) = 8.5075$$`,
 example:"Like adjusting a product's price each week based on how wrong your sales forecast was: the error shrinks every week (806 → 428).",
 mistake:"Using the old θ (10 and 5) in iteration 2. Compute new predictions with 10.4 and 7.075 first.",
 linkback:"Exactly the p11 steps: table → Σ(h − y) and Σ(h − y)x → update.",
 q:{text:"In Revision Q5 after the update, the prediction for x = 2:",opts:["3.295","3","2.17","4.25"],correct:0,why:"1.045 + 1.125 × 2 = 3.295."}}
];

const LECTURE={
key:"machine-learning/05",
title:"Machine Learning - Lecture 5",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:5,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 5",
     sub:"Linear Regression و Gradient Descent · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 5: Linear Regression</span>، ومسائل <span class="en">Sheet 2 Q1</span> و <span class="en">Midterm Revision Q5</span>.'},
 en:{title:"Machine Learning · Lecture 5",
     sub:"Linear regression and gradient descent · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 5: Linear Regression</span> slides, plus <span class="en">Sheet 2 Q1</span> and <span class="en">Midterm Revision Q5</span>.'}
},
parts:{ar:AR,en:EN},
drills:{
 rel:{choices:[{v:"p",label:"Positive linear"},{v:"n",label:"Negative linear"},{v:"c",label:"Not linear"},{v:"z",label:"No relationship"}],
  ar:[{t:"سعر البيت والمساحة",a:"p",why:"بيزيدوا مع بعض."},{t:"سعر العربية وعمرها",a:"n",why:"كل ما تكبر تقل."},{t:"رقم الجزمة ودرجة الامتحان",a:"z",why:"مفيش علاقة."},{t:"طول طفل مع عمره من 0 لـ 20 (بيوقف)",a:"c",why:"بيزيد بسرعة وبعدين يثبت."},{t:"المبيعات وميزانية الإعلانات (Revision Q5)",a:"p",why:"y = 2x + 3."},{t:"وقت الوصول وسرعة العربية",a:"n",why:"سرعة أكبر ← وقت أقل."}],
  en:[{t:"House price and size",a:"p",why:"They rise together."},{t:"Car price and age",a:"n",why:"Older → cheaper."},{t:"Shoe size and exam grade",a:"z",why:"Unrelated."},{t:"A child's height vs age from 0 to 20 (levels off)",a:"c",why:"Rises fast, then flattens."},{t:"Sales and ad budget (Revision Q5)",a:"p",why:"y = 2x + 3."},{t:"Travel time and car speed",a:"n",why:"Faster → less time."}]},
 dir:{choices:[{v:"u",label:"θ increases"},{v:"d",label:"θ decreases"},{v:"s",label:"θ stays"}],
  ar:[{t:"dJ/dθ = +3",a:"d",why:"positive slope ← θ − α(+)."},{t:"dJ/dθ = −2",a:"u",why:"negative slope ← θ − α(−)."},{t:"dJ/dθ = 0 (في القاع)",a:"s",why:"وصلنا الـ minimum."},{t:"Σ(h − y) = −30 (تحديث θ0)",a:"u",why:"التوقعات أقل من الحقيقي."},{t:"كل التوقعات أكبر من الحقيقي (تحديث θ0)",a:"d",why:"Σ(h − y) موجب."}],
  en:[{t:"dJ/dθ = +3",a:"d",why:"Positive slope → θ − α(+)."},{t:"dJ/dθ = −2",a:"u",why:"Negative slope → θ − α(−)."},{t:"dJ/dθ = 0 (at the bottom)",a:"s",why:"At the minimum."},{t:"Σ(h − y) = −30 (θ0 update)",a:"u",why:"Predictions are below the truth."},{t:"All predictions above the truth (θ0 update)",a:"d",why:"Σ(h − y) is positive."}]},
 lr:{choices:[{v:"big",label:"α too large"},{v:"small",label:"α too small"},{v:"ok",label:"Good α"}],
  ar:[{t:"J بتزيد كل iteration",a:"big",why:"overshoot."},{t:"J بتنزل ببطء شديد بعد 10000 iteration",a:"small",why:"slow convergence."},{t:"J بتنزل بسرعة وبعدين بتثبت",a:"ok",why:"converges."},{t:"θ بتنط من جنب الوعاء للجنب التاني",a:"big",why:"خطوات كبيرة."},{t:"α = 0.0000001 والداتا كبيرة",a:"small",why:"computationally expensive."}],
  en:[{t:"J increases every iteration",a:"big",why:"Overshoot."},{t:"J falls very slowly after 10000 iterations",a:"small",why:"Slow convergence."},{t:"J drops fast then flattens",a:"ok",why:"Converges."},{t:"θ bounces from one side of the bowl to the other",a:"big",why:"Steps too big."},{t:"α = 0.0000001 on a large dataset",a:"small",why:"Computationally expensive."}]},
 gd:{choices:[{v:"b",label:"Batch"},{v:"s",label:"SGD"},{v:"m",label:"Mini-batch"}],
  ar:[{t:"update واحد في آخر كل epoch",a:"b",why:"بعد كل الداتا."},{t:"update بعد كل example",a:"s",why:"stochastic."},{t:"batch size = 64",a:"m",why:"power of 2."},{t:"الأشهر في الـ deep learning",a:"m",why:"من السلايد."},{t:"الـ error بينط ويمكن يهرب من local minima",a:"s",why:"noisy updates."},{t:"الداتا كلها لازم تبقى في الميموري",a:"b",why:"huge resources."}],
  en:[{t:"One update at the end of each epoch",a:"b",why:"After all the data."},{t:"An update after every example",a:"s",why:"Stochastic."},{t:"Batch size = 64",a:"m",why:"A power of 2."},{t:"Most common in deep learning",a:"m",why:"From the slide."},{t:"Error jumps around and may escape local minima",a:"s",why:"Noisy updates."},{t:"The whole dataset must stay in memory",a:"b",why:"Huge resources."}]}
},
final:{
ar:[
 {text:"Linear regression with one variable اسمه كمان:",opts:["Univariate","Multivariate","Logistic","Binary"],correct:0,part:"p1",why:"single input x."},
 {text:"في Y = bX + a، الـ a هو:",opts:["الـ intercept","الـ slope","الـ error","الـ learning rate"],correct:0,part:"p2",why:"where the line crosses the Y-axis."},
 {text:"hθ(x) = 3 + 2x. التوقع عند x = 4:",opts:["11","14","9","20"],correct:0,part:"p3",why:"3 + 8."},
 {text:"الـ cost function في السلايد:",opts:["(1/2m) Σ (hθ(x) − y)²","(1/m) Σ |h − y|","Σ (h − y)","1 − Σ p²"],correct:0,part:"p4",why:"Squared error function."},
 {text:"hθ = θ1x على (1,1)، (2,2)، (3,3). J(0.5):",opts:["≈ 0.58","≈ 2.3","0","3.5"],correct:0,part:"p6",why:"(0.25 + 1 + 2.25)/6."},
 {text:"شكل J(θ0, θ1) للـ linear regression:",opts:["Convex bowl بـ minimum واحد","جبال ووديان كتير دايماً","خط مستقيم","دايرة"],correct:0,part:"p7",why:"Convex function."},
 {text:"Positive slope عند θ الحالية ← θ:",opts:["تقل","تزيد","تفضل","تبقى صفر"],correct:0,part:"p9",why:"θ − α(+ve)."},
 {text:"في update θ0، ليه مفيش x؟",opts:["لأننا بنفترض x0 = 1","لأن θ0 ثابتة","لأن α = 1","غلطة"],correct:0,part:"p9",why:"There is no x here because we assume x0 = 1."},
 {text:"الـ default learning rate في السلايد:",opts:["0.01","0.1","0.001","1"],correct:0,part:"p10",why:"0.01 (default)."},
 {text:"Experience/Salary iteration 1: J =",opts:["36.75","73.5","294","9.19"],correct:0,part:"p11",why:"294/8."},
 {text:"[[1,21],[1,31]] × [−7, 3]ᵀ =",opts:["[56, 86]","[63, 93]","[−4, −4]","[14, 24]"],correct:0,part:"p12",why:"−7 + 63 و −7 + 93."},
 {text:"Mini-batch GD:",opts:["Batches صغيرة، الأشهر في الـ deep learning","update بعد كل example","update بعد الداتا كلها","من غير gradient"],correct:0,part:"p13",why:"balance بين SGD و batch."},
 {text:"$x_j^{(i)}$ معناها:",opts:["قيمة feature j في المثال i","المثال j في feature i","θ j","x أس i"],correct:0,part:"p14",why:"i = الصف، j = العمود."},
 {text:"Feature scaling هدفه:",opts:["تسريع الـ GD بجعل الـ features في نفس المدى","زيادة عدد الـ features","تغيير الـ labels","تكبير α"],correct:0,part:"p15",why:"−1 ≤ xⱼ ≤ 1."},
 {text:"Revision Q5 (θ0 = θ1 = 1، α = 0.01) بعد update واحد:",opts:["θ0 = 1.045، θ1 = 1.125","θ0 = 1.18، θ1 = 1.5","θ0 = 0.955، θ1 = 0.875","θ0 = 1.0045، θ1 = 1.0125"],correct:0,part:"p16",why:"1 + 0.0025 × 18 و 1 + 0.0025 × 50."}],
en:[
 {text:"Linear regression with one variable is also called:",opts:["Univariate","Multivariate","Logistic","Binary"],correct:0,part:"p1",why:"A single input x."},
 {text:"In Y = bX + a, a is the:",opts:["Intercept","Slope","Error","Learning rate"],correct:0,part:"p2",why:"Where the line crosses the Y-axis."},
 {text:"hθ(x) = 3 + 2x. The prediction at x = 4:",opts:["11","14","9","20"],correct:0,part:"p3",why:"3 + 8."},
 {text:"The cost function on the slide:",opts:["(1/2m) Σ (hθ(x) − y)²","(1/m) Σ |h − y|","Σ (h − y)","1 − Σ p²"],correct:0,part:"p4",why:"The squared error function."},
 {text:"hθ = θ1x on (1,1), (2,2), (3,3). J(0.5):",opts:["≈ 0.58","≈ 2.3","0","3.5"],correct:0,part:"p6",why:"(0.25 + 1 + 2.25)/6."},
 {text:"The shape of J(θ0, θ1) for linear regression:",opts:["A convex bowl with one minimum","Always many hills and valleys","A straight line","A circle"],correct:0,part:"p7",why:"A convex function."},
 {text:"Positive slope at the current θ → θ:",opts:["Decreases","Increases","Stays","Becomes zero"],correct:0,part:"p9",why:"θ − α(+ve)."},
 {text:"Why is there no x in the θ0 update?",opts:["Because we assume x0 = 1","Because θ0 is fixed","Because α = 1","A mistake"],correct:0,part:"p9",why:"There is no x because we assume x0 = 1."},
 {text:"The default learning rate on the slide:",opts:["0.01","0.1","0.001","1"],correct:0,part:"p10",why:"0.01 (default)."},
 {text:"Experience/salary iteration 1: J =",opts:["36.75","73.5","294","9.19"],correct:0,part:"p11",why:"294/8."},
 {text:"[[1,21],[1,31]] × [−7, 3]ᵀ =",opts:["[56, 86]","[63, 93]","[−4, −4]","[14, 24]"],correct:0,part:"p12",why:"−7 + 63 and −7 + 93."},
 {text:"Mini-batch GD:",opts:["Small batches; the most common in deep learning","Updates after every example","Updates after all the data","Uses no gradient"],correct:0,part:"p13",why:"A balance between SGD and batch."},
 {text:"$x_j^{(i)}$ means:",opts:["The value of feature j in example i","Example j of feature i","θ j","x to the power i"],correct:0,part:"p14",why:"i = row, j = column."},
 {text:"Feature scaling aims to:",opts:["Speed up GD by putting features in the same range","Add features","Change the labels","Enlarge α"],correct:0,part:"p15",why:"−1 ≤ xⱼ ≤ 1."},
 {text:"Revision Q5 (θ0 = θ1 = 1, α = 0.01) after one update:",opts:["θ0 = 1.045, θ1 = 1.125","θ0 = 1.18, θ1 = 1.5","θ0 = 0.955, θ1 = 0.875","θ0 = 1.0045, θ1 = 1.0125"],correct:0,part:"p16",why:"1 + 0.0025 × 18 and 1 + 0.0025 × 50."}]
},
keyPoints:{
ar:[
 "Linear regression: خط مستقيم بين dependent (y) و independent (x). Univariate = feature واحدة.",
 "hθ(x) = θ0 + θ1x (θ0 intercept، θ1 slope). الـ θ هي اللي بتتعلم.",
 "J = (1/2m) Σ (h − y)². الهدف min J. مثال (1,1)(2,2)(3,3): J(0) 2.3، J(0.5) 0.58، J(1) 0.",
 "GD: θj := θj − α ∂J/∂θj. ∂/∂θ0 = (1/m)Σ(h − y)، ∂/∂θ1 = (1/m)Σ(h − y)x. simultaneous. slope موجب ← θ تقل.",
 "α كبير ← overshoot/مبيـ converge؛ صغير ← بطيء. default 0.01. J بتزيد ← قلّل α.",
 "Batch (update لكل epoch)، SGD (لكل example، noisy)، Mini-batch (32/64/128/256، الأشهر في DL).",
 "Multivariate: hθ = θᵀx، x0 = 1. Feature scaling لـ −1..1 (مش x0).",
 "Revision Q5: J 86/8 = 10.75، θ0 1.045، θ1 1.125. Salary: J 36.75، θ0 0.0075، θ1 0.04425."],
en:[
 "Linear regression: a straight line between dependent (y) and independent (x). Univariate = one feature.",
 "hθ(x) = θ0 + θ1x (θ0 intercept, θ1 slope). θ is what is learned.",
 "J = (1/2m) Σ (h − y)². Goal: min J. Example (1,1)(2,2)(3,3): J(0) 2.3, J(0.5) 0.58, J(1) 0.",
 "GD: θj := θj − α ∂J/∂θj. ∂/∂θ0 = (1/m)Σ(h − y), ∂/∂θ1 = (1/m)Σ(h − y)x. Simultaneous. Positive slope → θ decreases.",
 "α too large → overshoot / no convergence; too small → slow. Default 0.01. J rising → decrease α.",
 "Batch (update per epoch), SGD (per example, noisy), mini-batch (32/64/128/256, most common in DL).",
 "Multivariate: hθ = θᵀx, x0 = 1. Feature scaling to −1..1 (not x0).",
 "Revision Q5: J 86/8 = 10.75, θ0 1.045, θ1 1.125. Salary: J 36.75, θ0 0.0075, θ1 0.04425."]
},
glossary:[
 ["Linear regression","خط مستقيم بيربط y بـ x","A straight line relating y to x"],
 ["Dependent / independent variable","اللي بنتنبأ بيه / الـ input","What we predict / the input"],
 ["Univariate / multivariate","feature واحدة / أكتر","One feature / several"],
 ["Slope / intercept","ميل الخط / قطعه لمحور y","Line steepness / y-axis crossing"],
 ["Hypothesis hθ","θ0 + θ1x","θ0 + θ1x"],
 ["Parameters / weights","θ0، θ1، … اللي بتتعلم","θ0, θ1, … the learned values"],
 ["Cost function J","(1/2m) Σ (h − y)²","(1/2m) Σ (h − y)²"],
 ["Convex function","وعاء بـ minimum واحد","A bowl with one minimum"],
 ["Contour plot","رسمة J كحلقات","J drawn as rings"],
 ["Optimization","إيجاد θ اللي بتقلل J","Finding θ that minimises J"],
 ["Gradient descent","θ := θ − α ∂J/∂θ","θ := θ − α ∂J/∂θ"],
 ["Learning rate α","حجم الخطوة","Step size"],
 ["Convergence","J بطلت تقل","J stops decreasing"],
 ["Simultaneous update","تحديث كل θ من نفس القيم القديمة","Update all θ from the same old values"],
 ["Epoch","لفة كاملة على الـ training data","One pass over the training data"],
 ["Batch / SGD / Mini-batch GD","كل الداتا / مثال واحد / batch صغير","All data / one example / small batch"],
 ["Local minimum","قاع محلي مش الأوطى","A local, not global, bottom"],
 ["Feature scaling","تقريب مدى الـ features لـ −1..1","Bringing features to about −1..1"]
],
tables:[
 {title:{ar:"معادلات Linear Regression",en:"Linear regression formulas"},head:{ar:["الاسم","المعادلة"],en:["Name","Formula"]},en:[0,1],
  rows:[["Hypothesis","hθ(x) = θ0 + θ1x = θᵀx"],["Cost","J = (1/2m) Σ (hθ(x⁽ⁱ⁾) − y⁽ⁱ⁾)²"],["θ0 update","θ0 := θ0 − (α/m) Σ (h − y)"],["θ1 update","θ1 := θ1 − (α/m) Σ (h − y)·x"],["θj (multivariate)","θj := θj − (α/m) Σ (h − y)·xⱼ"]]},
 {title:{ar:"خطوات iteration واحدة",en:"One iteration step by step"},head:{ar:["الخطوة","إيه"],en:["Step","What"]},en:[],
  rows:[["1",{ar:"احسب h لكل x بالـ θ الحالية",en:"Compute h for each x with the current θ"}],["2",{ar:"h − y و (h − y)·x واجمعهم",en:"h − y and (h − y)·x, then sum"}],["3",{ar:"J = Σ(h − y)² / 2m",en:"J = Σ(h − y)² / 2m"}],["4",{ar:"θ0 −= (α/m)Σ(h − y)، θ1 −= (α/m)Σ(h − y)x مع بعض",en:"θ0 −= (α/m)Σ(h − y), θ1 −= (α/m)Σ(h − y)x together"}]]}
]
};
