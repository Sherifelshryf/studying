/* Machine Learning · Lecture 6 · Logistic Regression (Fall 2025)
   Source: "Lec 6 - Logistic Rergression.pdf" (26 slides; p15 from the updated 34-slide version) + Sheet 2 (Q3). */

const SVG_SIG=`<svg viewBox="0 0 340 170" width="100%" style="max-width:380px" direction="ltr" role="img" aria-label="Sigmoid curve">
<g font-family="system-ui" font-size="12" fill="currentColor">
<line x1="20" y1="140" x2="320" y2="140" stroke="currentColor"/><line x1="170" y1="15" x2="170" y2="145" stroke="currentColor"/>
<line x1="20" y1="20" x2="320" y2="20" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>
<line x1="20" y1="80" x2="320" y2="80" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>
<path d="${Array.from({length:61},(_,i)=>{const z=-6+i*0.2;const g=1/(1+Math.exp(-z));return (i?"L":"M")+(170+z*25).toFixed(1)+" "+(140-g*120).toFixed(1);}).join(" ")}" fill="none" stroke="#c00000" stroke-width="2.5"/>
<text x="174" y="76">0.5</text><text x="174" y="16">1</text><text x="300" y="156">z = θᵀx</text><text x="176" y="156">0</text>
<text x="40" y="128">predict 0</text><text x="240" y="40">predict 1</text></g></svg>`;

const GD6=`<table dir="ltr"><tr><th>x1</th><th>x2</th><th>y</th><th>z = 0 + x1 + x2</th><th>h</th><th>h − y</th></tr><tr><td>2</td><td>1</td><td>1</td><td>3</td><td>0.952574</td><td>−0.047426</td></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0.5</td><td>+0.5</td></tr></table>
<pre dir="ltr"><code>J  = −½ [ln(0.952) + ln(1 − 0.5)] = −½ [−0.049 − 0.693] = 0.37
θ0 = 0 − (0.5/2)[−0.047426 + 0.5]           = −0.113144
θ1 = 1 − (0.5/2)[(−0.047426)(2) + (0.5)(0)] =  1.023713
θ2 = 1 − (0.5/2)[(−0.047426)(1) + (0.5)(0)] =  1.011856
new h(2, 1) = g(2.946138)  = 0.950081
new h(0, 0) = g(−0.113144) = 0.471744
new J = −½ [−0.051208 − 0.638175] = 0.344692</code></pre>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ Classification",
 idea:"Classification = function F بتدّي category c لكل input vector X بـ d أبعاد: F(x) = y. Binary: spam/not spam، malignant/benign، fraudulent/not، يحصل (yes) / ميحصلش (no).",
 body:`<p><span class="qt">Classification Is a function F that assigns a category c to each input vector X of dimension d</span>: $X = (x_1, x_2, \\ldots, x_d)$، $F(x) = y$.</p>
 <h3>أمثلة Binary Classification</h3>
 <ul><li>Email: <span class="en">Spam / not Spam</span></li><li>Tumor: <span class="en">Malignant / Benign</span></li><li>Transaction: <span class="en">Fraudulent / not Fraudulent</span></li><li>عموماً: <span class="en">happens (yes) / not-happens (no)</span></li></ul>
 <p>السلايد بيرسم نقط زرقا وحمرا وخط بيفصلهم: ده الـ classifier.</p>`,
 example:"البنك بيقرر: العميل ده هيسدد القرض (yes) ولا لأ (no). مفيش رقم في النص، يا ده يا ده.",
 mistake:"افتكار إن الـ classification لازم تبقى binary. فيه multi-class (p13)، بس المحاضرة بتبدأ بالـ binary.",
 linkback:"Lecture 1: classification = فئة، regression = رقم. Lecture 5 كانت regression؛ هنا بنرجع للـ classification بأداة جديدة.",
 q:{text:"أنهي ده binary classification؟",opts:["هل المعاملة احتيال ولا لأ","سعر البيت","درجة الحرارة بكرة","عدد العملاء الشهر الجاي"],correct:0,why:"category من اتنين. الباقي أرقام (regression)."}},

{id:"p2",title:"ليه Linear Regression مينفعش للـ Classification؟",
 idea:"لو استخدمنا خط: predict 1 لو hθ(x) ≥ 0.5 و 0 لو أقل. المشكلة: الخط بيطلّع قيم أكبر من 1 أو أقل من 0، ودي ملهاش معنى كاحتمال (Non-Probabilistic Output). الحل: Logistic Regression.",
 body:`<p>السلايد بيرسم Tumor Size على x و Malignant (Yes = 1 / No = 0) على y، وخط أخضر:</p>
 <ul><li>لو $h_\\theta(x) \\ge 0.5$ ← predict "y = 1"</li><li>لو $h_\\theta(x) &lt; 0.5$ ← predict "y = 0"</li></ul>
 <table dir="ltr"><tr><th>Tumor size</th><th>type</th></tr><tr><td>4.5</td><td>0</td></tr><tr><td>6.2</td><td>1</td></tr><tr><td>8.2</td><td>1</td></tr><tr><td>3.5</td><td>0</td></tr><tr><td>5.1</td><td>0</td></tr><tr><td>11.2</td><td>1</td></tr></table>
 <h3>Disadvantages</h3>
 <p><strong>Non-Probabilistic Output</strong>: التوقعات ممكن تطلع أكبر من 1 أو أقل من 0، وده ملوش معنى في الـ classification. <strong>Solution? ← Logistic Regression</strong>.</p>`,
 example:"لو موديل قالك \"احتمال المطر 140%\" أو \"−20%\"، إنت عارف إن فيه حاجة غلط. الخط المستقيم بيعمل كده.",
 mistake:"افتكار إن المشكلة الوحيدة هي الـ threshold. المشكلة الأساسية اللي في السلايد إن الـ output مش احتمال (ممكن > 1 أو < 0).",
 linkback:"hθ(x) = θ0 + θ1x من Lecture 5 هي نفسها اللي بنجربها هنا.",
 q:{text:"المشكلة الأساسية في استخدام linear regression للـ classification حسب السلايد:",opts:["الـ output ممكن يبقى > 1 أو < 0 فمش احتمال","بطيء جداً","مش بيستخدم features","لازم داتا كتير"],correct:0,why:"Non-Probabilistic Output."}},

{id:"p3",title:"Logistic Regression",
 idea:"Classification model بيستخدم الـ sigmoid عشان يطلّع احتمالات، وبيتنبأ بالـ class بـ threshold (مثلاً 0.5). اسمها regression لأنها بتبدأ بمعادلة linear regression وبعدين بتدخّل الناتج في الـ sigmoid.",
 body:`<ul><li><span class="qt">Logistic Regression is a classification model.</span></li>
 <li>بيستخدم الـ <strong>sigmoid function</strong> عشان يطلّع <strong>probabilities</strong>.</li>
 <li>بيتنبأ بالـ class label حسب <strong>probability threshold</strong> (مثلاً 0.5).</li></ul>
 <h3>ليه اسمها Regression وهي classification؟</h3>
 <p>لأنها <strong>بتبدأ بمعادلة linear regression</strong>، بس بدل ما تطلّع رقم مستمر على طول، بتدخّل الناتج في <strong>logistic (sigmoid) function</strong>.</p>`,
 example:"زي ما تحسب \"نقاط خطر\" لعميل بمعادلة (linear)، وبعدين تحوّل النقاط لنسبة مئوية بين 0 و 100% (sigmoid)، وتقرر: فوق 50% = مخاطرة.",
 mistake:"حطها تحت regression في سؤال \"نوع الـ algorithm\". هي classification (زي ما Lecture 1 قالت).",
 linkback:"الحل للمشكلة اللي في p2.",
 q:{text:"اسمها Logistic \"Regression\" لأن:",opts:["بتبدأ بمعادلة linear regression وبعدين sigmoid","بتتنبأ بأرقام مستمرة","بتستخدم MSE","مش classification"],correct:0,why:"linear equation ← sigmoid ← احتمال ← class."}},

{id:"p4",title:"الـ Hypothesis كاحتمال",
 idea:"0 ≤ hθ(x) ≤ 1. hθ(x) = P(y = 1 | x; θ). و P(y = 0 | x; θ) = 1 − P(y = 1 | x; θ). مثال: hθ(x) = 0.47 ← malignant 47%، benign 53%.",
 body:`<p>نحوّل المعادلة عشان الناتج يبقى دايماً بين 0 و 1: $0 \\le h_\\theta(x) \\le 1$.</p>
 $$h_\\theta(x) = P(y=1 \\mid x;\\theta), \\qquad P(y=0 \\mid x;\\theta) = 1 - P(y=1 \\mid x;\\theta)$$
 <p>يعني $P(y=1|x;\\theta) + P(y=0|x;\\theta) = 1$. <small>(السلايد كاتبها "hθ(x) = P(y=1) + P(y=0) = 1"؛ المقصود إن المجموع 1، و hθ هي P(y=1).)</small></p>
 <h3>مثال</h3>
 <p>$h_\\theta(x) = 0.47$ معناها احتمال الورم يكون <strong>Malignant (y = 1)</strong> هو 47%، فاحتمال <strong>Benign (y = 0)</strong> هو 53%.</p>
 <p>السلايد بيرسم step function: تحت حجم معين 0، وفوقه 1، والخط المستقيم بيقطعها.</p>`,
 example:"تطبيق الطقس بيقول \"احتمال مطر 30%\" ← يعني 70% مفيش مطر. نفس الفكرة.",
 mistake:"افتكار إن hθ(x) = 0.47 معناها الـ class هو 0.47. ده احتمال الـ class 1؛ الـ class نفسه بيتحدد بالـ threshold (0.47 < 0.5 ← 0).",
 linkback:"الـ sigmoid من p3 هو اللي بيضمن إن الناتج بين 0 و 1.",
 q:{text:"hθ(x) = 0.8 لإيميل (1 = spam). P(not spam):",opts:["0.2","0.8","1.8","0.5"],correct:0,why:"1 − 0.8."}},

{id:"p5",title:"الـ Sigmoid و Decision Boundary",
 idea:"hθ(x) = g(θᵀx)، و g(z) = 1 / (1 + e^(−z)). predict 1 لو hθ(x) ≥ 0.5 يعني z = θᵀx ≥ 0، و 0 لو z < 0.",
 body:`$$h_\\theta(x) = g(\\theta^T x), \\qquad g(z) = \\frac{1}{1+e^{-z}}$$
 <figure class="fig">${SVG_SIG}<figcaption>الـ sigmoid: z كبير موجب ← قريب من 1، كبير سالب ← قريب من 0، z = 0 ← 0.5 بالظبط.</figcaption></figure>
 <table dir="ltr"><tr><th>Predict</th><th>if</th><th>same as</th></tr>
 <tr><td>y = 1</td><td>hθ(x) ≥ 0.5</td><td>z = θᵀx ≥ 0</td></tr>
 <tr><td>y = 0</td><td>hθ(x) &lt; 0.5</td><td>z = θᵀx &lt; 0</td></tr></table>
 <p>الفكرة: مش محتاج تحسب الـ sigmoid عشان تعرف الـ class؛ كفاية تشوف إشارة $\\theta^T x$.</p>`,
 example:"زي ميزان: لو مجموع الأوزان في ناحية الـ \"نعم\" أكبر من صفر، الميزان بيميل لـ نعم. الـ sigmoid بس بيقولك \"بيميل قد إيه\".",
 mistake:"افتكار إن الـ boundary عند z = 0.5. لأ: عند hθ = 0.5 يعني z = 0، لأن g(0) = 1/(1 + 1) = 0.5.",
 linkback:"θᵀx هي نفس hypothesis الـ linear regression (Lecture 5)؛ الجديد بس g.",
 q:{text:"θᵀx = −2. التوقع:",opts:["y = 0 (hθ < 0.5)","y = 1","hθ = −2","مش معروف"],correct:0,why:"z < 0 ← g(z) < 0.5 ← 0. (g(−2) ≈ 0.12)"}},

{id:"p6",title:"Decision Boundary: مثال خطي",
 idea:"θ = [−5, 1, 1] ← hθ(x) = g(−5 + x1 + x2). predict 1 لو x1 + x2 ≥ 5. الخط x1 + x2 = 5 هو الـ boundary (فيه hθ = 0.5 بالظبط)، بيقطع المحاور عند (0, 5) و (5, 0).",
 body:`<p><span class="qt">We can create the boundary with the hypothesis and parameters without any data.</span> لو عندك θ، تقدر تحدد الـ boundary. الداتا بتستخدم بعدين عشان نحدد قيم θ.</p>
 $$h_\\theta(x) = g(-5 + 1x_1 + 1x_2), \\qquad \\theta = \\begin{bmatrix}-5\\\\1\\\\1\\end{bmatrix}$$
 <p>Predict y = 1 لو $-5 + x_1 + x_2 \\ge 0$ يعني $x_1 + x_2 \\ge 5$.</p>
 <ul><li>الخط المستقيم = النقط اللي فيها $h_\\theta(x) = 0.5$ بالظبط ← $x_1 + x_2 = 5$.</li>
 <li>لو $x_1 = 0$ ← $x_2 = 5$؛ لو $x_2 = 0$ ← $x_1 = 5$.</li>
 <li>فوق الخط (أزرق) Y = 1، تحته (أخضر) Y = 0.</li></ul>
 <h3>درّب نفسك: y = 1 ولا 0؟</h3><div class="drill" data-drill="bd"></div>`,
 example:"قاعدة نجاح: \"لو مجموع درجة الميدترم + درجة الأعمال ≥ 5 تنجح\". دي decision boundary خطية.",
 mistake:"نسيان الـ θ0 (−5) أو قلب الإشارة. القاعدة: θ0 + θ1x1 + θ2x2 ≥ 0.",
 linkback:"تطبيق مباشر لـ z = θᵀx ≥ 0 من p5.",
 q:{text:"بنفس θ = [−5, 1, 1]، النقطة (2, 2):",opts:["y = 0","y = 1","على الـ boundary","مش ممكن"],correct:0,why:"−5 + 4 = −1 < 0."}},

{id:"p7",title:"Non-linear Decision Boundary",
 idea:"نضيف features مربعة: hθ(x) = g(θ0 + θ1x1 + θ2x2 + θ3x1² + θ4x2²). بـ θ = [−0.6, 0, 0, 1, 1] ← y = 1 لو x1² + x2² ≥ 0.6: دايرة.",
 body:`$$h_\\theta(x) = g(\\theta_0 + \\theta_1x_1 + \\theta_2x_2 + \\theta_3x_1^2 + \\theta_4x_2^2) = g(-0.6 + 0x_1 + 0x_2 + 1x_1^2 + 1x_2^2)$$
 <p>$y = 1$ لو $-0.6 + x_1^2 + x_2^2 \\ge 0$ يعني $x_1^2 + x_2^2 \\ge 0.6$.</p>
 <p>الـ <strong>Decision boundary</strong>: $x_1^2 + x_2^2 = 0.6$، دايرة. السلايد بيرسم نقط خضرا جوه الدايرة (y = 0) وحمرا براها (y = 1).</p>`,
 example:"منطقة توصيل حوالين مطعم: أي عنوان جوه دايرة نصف قطرها كذا = توصيل مجاني (0)، بره = برسوم (1). ده boundary دايري.",
 mistake:"افتكار إن logistic regression مبتعملش غير خطوط مستقيمة. بالـ features المربعة بتعمل دواير وأشكال تانية.",
 linkback:"نفس قاعدة p5 (θᵀx ≥ 0)، بس الـ features فيها x².",
 q:{text:"بنفس الموديل (x1² + x2² ≥ 0.6)، النقطة (0.5, 0.5):",opts:["y = 0 (0.5 < 0.6)","y = 1","على الـ boundary","مش ممكن"],correct:0,why:"0.25 + 0.25 = 0.5 < 0.6 ← جوه الدايرة."}},

{id:"p8",title:"من الـ Odds للـ Sigmoid",
 idea:"p بين 0 و 1 لكن θᵀX أي رقم حقيقي. odds = p/(1 − p) أي رقم موجب. log(p/(1 − p)) = θᵀX أي رقم حقيقي. نعكس: p = e^(θᵀX)/(1 + e^(θᵀX)) = 1/(1 + e^(−θᵀX)).",
 body:`<p>عندنا $X = \\{X^{(1)}, \\ldots, X^{(m)}\\}$ و $y \\in \\{0, 1\\}$. المشكلة: $p(y_i|x_i;\\theta)$ بين 0 و 1، لكن $\\sum_j x_j^{(i)}\\theta_j = \\theta^T X$ ممكن يبقى أي رقم حقيقي.</p>
 <ol><li>نحوّل الاحتمال لـ <strong>Odds</strong>: $\\text{odds} = \\frac{p}{1-p}$، أي رقم موجب.</li>
 <li>ناخد الـ log: $\\log\\frac{p}{1-p} = \\theta^T X$، دلوقتي أي رقم حقيقي زي الناحية التانية.</li>
 <li>نعكس: $\\frac{p}{1-p} = e^{\\theta^T X}$</li></ol>
 $$p = \\frac{e^{\\theta^T X}}{1 + e^{\\theta^T X}} = \\frac{1}{1 + e^{-\\theta^T X}}$$
 <p>← <strong>Our hypothesis in logistic regression</strong> (Standard logistic / sigmoid function).</p>
 <h3>Logistic vs Linear</h3>
 <p>السلايد بيرسم الـ Linear model $y = b_0 + b_1x$ (خط بيعدّي 0 و 1) والـ Logistic model $p = \\frac{1}{1+e^{-(b_0+b_1x)}}$ (منحنى S محصور بين 0 و 1).</p>`,
 example:"المراهنات: odds 3 يعني \"3 لـ 1\" ← p = 3/4 = 0.75. الـ odds ممكن تبقى 100 لكن الاحتمال عمره ما يعدّي 1.",
 mistake:"افتكار إن log-odds = p. الـ log-odds هو θᵀX (أي رقم)؛ الـ p هي الـ sigmoid بتاعه.",
 linkback:"ده سبب ظهور الـ sigmoid في p5.",
 q:{text:"p = 0.8. الـ odds:",opts:["4","0.8","0.2","1.25"],correct:0,why:"0.8 / 0.2."}},

{id:"p9",title:"مثال: هل العميل هيعمل Default؟",
 idea:"Bank: hθ(x) = θ0 + θ1x مع θ0 = 0.73257 و θ1 = −9.9238e−5. credit score 8000: y = −0.06134 ← p = 1/(1 + e^0.06134) = 0.4846 = 48.46% ← default = 0.",
 body:`<p>بنك عايز يتنبأ مين من العملاء هيعمل <strong>default</strong> على القرض من الـ credit score.</p>
 <p>الـ regression model: $\\theta_0 = 0.73257$، $\\theta_1 = -9.9238 \\times 10^{-5}$.</p>
 $$y = 0.73257 - 9.9238\\times10^{-5} \\times 8000 = -0.06134$$
 $$p(\\text{default}=1) = \\frac{1}{1 + e^{0.06134}} = 0.4846 = 48.46\\%$$
 <p>أقل من 0.5 ← <strong>the decision predict default = 0</strong>.</p>`,
 example:"credit score عالي ← θ1 سالبة ← z بيقل ← احتمال الـ default بيقل. منطقي.",
 mistake:"نسيان إشارة السالب في الأس: $p = 1/(1 + e^{-z})$ و z = −0.06134 ← $e^{+0.06134}$.",
 linkback:"sigmoid من p5 و p8 على رقم حقيقي.",
 q:{text:"لو z = 0 لعميل، p(default):",opts:["0.5","0","1","0.73"],correct:0,why:"1/(1 + e⁰) = 1/2."}},

{id:"p10",title:"Maximum Likelihood Estimation",
 idea:"p(yᵢ|xᵢ; θ) = hᵢ^yᵢ · (1 − hᵢ)^(1 − yᵢ) (بتجمع الحالتين). Likelihood L(θ) = Π على كل الأمثلة. عايزين θ اللي بتعظّم L، يعني نقلل −L (الـ Loss).",
 body:`<p>الـ prediction model: $p(y_i = 1|x_i;\\theta) = \\frac{1}{1+e^{-\\theta^T x_i}}$ و $p(y_i = 0|x_i;\\theta) = 1 - \\frac{1}{1+e^{-\\theta^T x_i}}$. ونتنبأ بـ 1 لو ≥ 0.5.</p>
 <p>المعادلتين بيتجمعوا في واحدة:</p>
 $$p(y_i|x_i;\\theta) = h_\\theta(x_i)^{y_i}\\,\\big(1 - h_\\theta(x_i)\\big)^{1-y_i}$$
 <p>(لو $y_i = 1$ الجزء التاني بيبقى أس 0 = 1؛ لو $y_i = 0$ الأول بيختفي.)</p>
 <h3>Likelihood</h3>
 $$L(\\theta) = P(y|X;\\theta) = \\prod_{i=1}^{m} h_\\theta(x_i)^{y_i}\\,\\big(1 - h_\\theta(x_i)\\big)^{1-y_i}$$
 <p>عايزين θ اللي <strong>Maximize</strong> الـ Likelihood ← يعني <strong>Minimize</strong> سالب الـ Likelihood (Loss).</p>`,
 example:"لو موديل بيدّي احتمال عالي للإجابات الصح في كل الأمثلة، حاصل ضرب الاحتمالات دي (الـ likelihood) بيبقى كبير. ده اللي بندوّر عليه.",
 mistake:"افتكار إننا بنقلل الـ likelihood. إحنا بنعظّمه، وده نفس تقليل سالبه.",
 linkback:"Naive Bayes (Lecture 4) كان بيضرب احتمالات برضه؛ هنا بنضرب احتمالات كل الأمثلة.",
 q:{text:"لو y = 0، الـ p(y|x;θ) = h^y (1 − h)^(1 − y) بتبقى:",opts:["1 − h","h","1","0"],correct:0,why:"h⁰ = 1، (1 − h)¹."}},

{id:"p11",title:"Cost Function: Log Loss",
 idea:"ناخد log الـ likelihood (أسهل في التفاضل، و log monotone فالـ minimum نفسه). J(θ) = −(1/m) Σ [y log h + (1 − y) log(1 − h)]. لو y = 1: −log h (∞ لما h ← 0). لو y = 0: −log(1 − h).",
 body:`<p>الـ function صعبة في التفاضل، فناخد الـ <strong>log</strong>. الـ log <span class="en">monotone</span>، فأي minimum للـ Loss هو minimum للـ Log Loss. (Log rules: log ab = log a + log b، log aᵇ = b log a.)</p>
 $$\\text{Loss} = -\\sum_{i=1}^{m}\\Big[y^{(i)}\\log h_\\theta(x^{(i)}) + (1-y^{(i)})\\log\\big(1-h_\\theta(x^{(i)})\\big)\\Big]$$
 $$J(\\theta) = -\\frac1m\\sum_{i=1}^{m}\\Big[y^{(i)}\\log h_\\theta(x^{(i)}) + (1-y^{(i)})\\log\\big(1-h_\\theta(x^{(i)})\\big)\\Big]$$
 <h3>لكل مثال</h3>
 $$\\text{Cost}(h_\\theta(x), y) = \\begin{cases}-\\log h_\\theta(x) & y = 1\\\\ -\\log\\big(1 - h_\\theta(x)\\big) & y = 0\\end{cases}$$
 <ul><li><strong>y = 1</strong>: Cost = 0 لو $h_\\theta(x) = 1$، ولو $h_\\theta(x) \\to 0$ ← Cost ← ∞. يعني الموديل بيتعاقب بـ cost كبير جداً لو قال 0 والحقيقة 1.</li>
 <li><strong>y = 0</strong>: نفس الكلام بالعكس: cost كبير لو $h_\\theta = 1$، وصفر لو طابق.</li></ul>`,
 example:"امتحان بيعاقبك جامد لو كنت واثق 100% من إجابة غلط، وخفيف لو كنت متردد. ده بالظبط الـ log loss.",
 mistake:"استخدام MSE (Lecture 5) للـ logistic regression. السلايد بيستخدم الـ log loss.",
 linkback:"من الـ likelihood في p10: log ← سالب ← متوسط.",
 q:{text:"y = 1 والموديل قال h = 0.01. الـ cost:",opts:["كبير جداً (−log 0.01 ≈ 4.6)","صفر","0.01","سالب"],correct:0,why:"−log h كبير لما h قريبة من 0."}},

{id:"p12",title:"Gradient Descent للـ Logistic Regression",
 idea:"θj := θj − α (1/m) Σ (hθ(x⁽ⁱ⁾) − y⁽ⁱ⁾) xⱼ⁽ⁱ⁾، بنفس شكل الـ linear regression، بس hθ(x) = 1/(1 + e^(−θᵀx)).",
 body:`<p>عشان $\\min_\\theta J(\\theta)$:</p>
 $$\\text{Repeat: } \\theta_j := \\theta_j - \\alpha\\frac1m\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)x_j^{(i)}$$
 $$\\text{where } h_\\theta(x) = \\frac{1}{1 + e^{-\\theta^T x}}$$
 <p>المعادلة شكلها نفس الـ linear regression (Lecture 5)؛ الفرق الوحيد في تعريف $h_\\theta$.</p>`,
 example:"نفس الوصفة، مكون واحد اتغير: بدل الخط بقى sigmoid.",
 mistake:"افتكار إن الـ update مختلف تماماً. الشكل واحد؛ اللي اتغير hθ والـ cost.",
 linkback:"Update rule من Lecture 5 p9.",
 q:{text:"الفرق بين GD في linear و logistic regression:",opts:["تعريف hθ (sigmoid)","شكل الـ update مختلف تماماً","logistic مفيهوش α","linear مفيهوش x"],correct:0,why:"نفس الـ update، hθ مختلفة."}},

{id:"p13",title:"Multiclass Classification: One-vs-All",
 idea:"خوارزميات كتير binary بس. One-vs-all: نقسم المشكلة لـ K مشاكل binary (Blue / not Blue، Green / not Green، Red / not Red)، نعمل classifier لكل class، ونختار الـ class صاحب أكبر hθ: Winner Takes All.",
 body:`<ul><li>خوارزميات classification كتير محدودة بالـ binary.</li><li>محتاجين طريقة نصنف أكتر من 2 classes.</li>
 <li>نقسم التنبؤ لـ binary decisions متعددة.</li><li>بنعتمد على تقسيم الداتا لداتا binary متعددة.</li></ul>
 <p>أمثلة السلايد: Iris (Versicolor، Virginica، Setosa)، Fruits (pear، bananas، apple).</p>
 <h3>One-vs-all</h3>
 <p>الداتا الأصلية فيها 3 classes. نعمل 3 نسخ: <span class="en">Blue / not Blue</span>، <span class="en">Green / not Green</span>، <span class="en">Red / not Red</span>، وكل واحدة binary classifier.</p>
 <p><strong>Training</strong>: لكل label k، نعمل label vector جديد z (zᵢ = 1 لو yᵢ = k، و 0 غير كده)، وندرّب الـ binary classifier عليه ← $f_k$.</p>
 <p><strong>Prediction</strong>: نطبّق كل الـ classifiers على العينة الجديدة، ونختار الـ label اللي الـ classifier بتاعه بيدّي أعلى confidence:</p>
 $$\\text{prediction} = \\max_i h_\\theta^{(i)}(x), \\qquad \\hat y = \\arg\\max_{k} f_k(x)$$
 <p><strong>Winner Takes All</strong>.</p>`,
 example:"3 حكام في مسابقة، كل واحد متخصص في نوع: \"ده تفاح؟\"، \"ده موز؟\"، \"ده كمثرى؟\". اللي يقول \"أيوه\" بأعلى ثقة يكسب.",
 mistake:"افتكار إن one-vs-all بيعمل classifier واحد. بيعمل K classifiers (واحد لكل class).",
 linkback:"Macro-F1 (Lecture 2) كان بيتعامل مع multi-class بنفس الروح: كل class لوحده.",
 q:{text:"one-vs-all على 4 classes: عدد الـ binary classifiers:",opts:["4","1","3","6"],correct:0,why:"واحد لكل class."}},

{id:"p14",title:"مسألة Sheet 2 Q3: Overweight",
 idea:"θ0 = −6، θ1 = 0.05 (height)، θ2 = 0.04 (weight). height 70، weight 100: z = −6 + 3.5 + 4 = 1.5 ← p = 1/(1 + e^(−1.5)) ≈ 0.818 ← Class = 1 (overweight).",
 body:`<p><span class="qt">After training the model we got the following weights: θ0 = −6, θ1 = 0.05, θ2 = 0.04. … predict whether an individual with height 70 inches and weight 100 pounds is overweight.</span></p>
 <h3>الحل (حسابنا)</h3>
 $$z = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 = -6 + 0.05(70) + 0.04(100) = -6 + 3.5 + 4 = 1.5$$
 $$p(\\text{overweight}) = \\frac{1}{1 + e^{-1.5}} = \\frac{1}{1 + 0.2231} \\approx 0.818$$
 <p>0.818 ≥ 0.5 ← <strong>Predicted class = 1 (overweight)</strong>. (أو أسرع: z = 1.5 ≥ 0 ← 1.)</p>`,
 example:"نفس طريقة مثال البنك (p9) بـ featureين.",
 mistake:"نسيان θ0، أو كتابة e^(+1.5) في المقام: p = 1/(1 + e^(−z)).",
 linkback:"z = θᵀx (p5) ثم sigmoid (p8).",
 q:{text:"بنفس الأوزان، height 60 و weight 50: الـ class:",opts:["0 (z = −1)","1","0.5","مش ممكن"],correct:0,why:"−6 + 3 + 2 = −1 < 0."}},

{id:"p15",title:"مثال السلايد: iteration كامل بالأرقام",
 idea:"نقطتين (2، 1) ← 1 و (0، 0) ← 0، البداية θ = (0، 1، 1) و α = 0.5. بعد iteration: θ = (−0.113، 1.024، 1.012) و J نزلت من 0.37 لـ 0.344.",
 body:`<p>الخطوات في السلايد: (1) احسب h بالـ sigmoid، (2) احسب J، (3) حدّث الأوزان، (4) احسب h و J تاني.</p>${GD6}<p>السلايد: <span class="qt">Cost is decreased from 0.37 to 0.344, showing that gradient descent is making progress.</span></p><p>لاحظ إن السلايد بيستخدم <strong>ln</strong>. تدريب أكبر (4 عملاء، iterationين): <a href="r07-solved-sheets.html">Sheet 2 Q4 محلولة</a>.</p>`,
 example:"النقطة (0، 0) مبتحركش θ1 و θ2 خالص لأن x بتاعتها صفر؛ بتحرك الـ bias بس. زي حد غايب عن الاجتماع: مأثرش في غير الموعد.",
 mistake:"تحديث θ1 وبعدين استخدام قيمتها الجديدة وانت بتحسب θ2. كل الأوزان بتتحدث بنفس الـ h القديمة.",
 linkback:"قاعدة p12 والـ cost بتاع p11، بالأرقام.",
 q:{text:"احتمال النقطة (2، 1) قل من 0.952 لـ 0.950 مع إن الصح 1. هل ده غلط؟",opts:["لأ، المهم J الكلية قلت؛ النقطة التانية اتحسنت أكتر","أيوه، α سالبة","أيوه، لازم كل نقطة تتحسن","لأ، لأن h لازم تقل"],correct:0,why:"الـ GD بيقلل متوسط الـ cost. النقطة (0، 0) راحت من 0.5 لـ 0.472 ودي كسبت أكتر."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Classification",
 idea:"Classification = a function F that assigns a category c to each input vector X of dimension d: F(x) = y. Binary: spam/not spam, malignant/benign, fraudulent/not, happens (yes) / not (no).",
 body:`<p><span class="qt">Classification Is a function F that assigns a category c to each input vector X of dimension d</span>: $X = (x_1, x_2, \\ldots, x_d)$, $F(x) = y$.</p>
 <h3>Binary classification examples</h3>
 <ul><li>Email: <span class="en">spam / not spam</span></li><li>Tumour: <span class="en">malignant / benign</span></li><li>Transaction: <span class="en">fraudulent / not fraudulent</span></li><li>In general: <span class="en">happens (yes) / not-happens (no)</span></li></ul>
 <p>The slide draws blue and red points with a line separating them: that line is the classifier.</p>`,
 example:"A bank deciding whether a customer will repay a loan (yes) or not (no). There is no in-between answer.",
 mistake:"Thinking classification must be binary. Multi-class exists (p13); the lecture just starts with binary.",
 linkback:"Lecture 1: classification = a category, regression = a number. Lecture 5 was regression; here we return to classification with a new tool.",
 q:{text:"Which is binary classification?",opts:["Is the transaction fraudulent or not","A house price","Tomorrow's temperature","Next month's customer count"],correct:0,why:"One of two categories. The others are numbers (regression)."}},

{id:"p2",title:"Why linear regression fails at classification",
 idea:"With a line: predict 1 if hθ(x) ≥ 0.5, else 0. The problem: the line outputs values above 1 or below 0, which are meaningless as probabilities (non-probabilistic output). The fix: logistic regression.",
 body:`<p>The slide plots tumour size on x and malignant (yes = 1 / no = 0) on y, with a green line:</p>
 <ul><li>if $h_\\theta(x) \\ge 0.5$ → predict "y = 1"</li><li>if $h_\\theta(x) &lt; 0.5$ → predict "y = 0"</li></ul>
 <table dir="ltr"><tr><th>Tumor size</th><th>type</th></tr><tr><td>4.5</td><td>0</td></tr><tr><td>6.2</td><td>1</td></tr><tr><td>8.2</td><td>1</td></tr><tr><td>3.5</td><td>0</td></tr><tr><td>5.1</td><td>0</td></tr><tr><td>11.2</td><td>1</td></tr></table>
 <h3>Disadvantages</h3>
 <p><strong>Non-probabilistic output</strong>: predictions can be greater than 1 or less than 0, which is meaningless for classification. <strong>Solution? → logistic regression</strong>.</p>`,
 example:"A model telling you \"140% chance of rain\" or \"−20%\": you'd know something is wrong. A straight line does exactly that.",
 mistake:"Thinking the only problem is the threshold. The main problem on the slide is that the output is not a probability (can be > 1 or < 0).",
 linkback:"hθ(x) = θ0 + θ1x from Lecture 5 is the line being tried here.",
 q:{text:"The main problem with linear regression for classification, per the slide:",opts:["Its output can be > 1 or < 0, so it is not a probability","It is very slow","It uses no features","It needs a lot of data"],correct:0,why:"Non-probabilistic output."}},

{id:"p3",title:"Logistic regression",
 idea:"A classification model that uses the sigmoid to output probabilities and predicts the class with a threshold (e.g. 0.5). It is called regression because it starts with a linear regression equation and feeds the result into the sigmoid.",
 body:`<ul><li><span class="qt">Logistic Regression is a classification model.</span></li>
 <li>It uses the <strong>sigmoid function</strong> to output <strong>probabilities</strong>.</li>
 <li>It predicts class labels based on a <strong>probability threshold</strong> (e.g. 0.5).</li></ul>
 <h3>Why \"regression\" if it is classification?</h3>
 <p>Because it <strong>starts with a linear regression equation</strong>, but instead of outputting a continuous value directly, it feeds the result into a <strong>logistic (sigmoid) function</strong>.</p>`,
 example:"Computing a customer's \"risk points\" with an equation (linear), then turning the points into a percentage between 0 and 100% (sigmoid), and deciding: above 50% = risky.",
 mistake:"Putting it under regression in a \"type of algorithm\" question. It is classification (as Lecture 1 said).",
 linkback:"The fix for the problem in p2.",
 q:{text:"It is called logistic \"regression\" because:",opts:["It starts with a linear regression equation, then a sigmoid","It predicts continuous numbers","It uses MSE","It is not classification"],correct:0,why:"Linear equation → sigmoid → probability → class."}},

{id:"p4",title:"The hypothesis as a probability",
 idea:"0 ≤ hθ(x) ≤ 1. hθ(x) = P(y = 1 | x; θ), and P(y = 0 | x; θ) = 1 − P(y = 1 | x; θ). Example: hθ(x) = 0.47 → malignant 47%, benign 53%.",
 body:`<p>We change the equation so the output is always between 0 and 1: $0 \\le h_\\theta(x) \\le 1$.</p>
 $$h_\\theta(x) = P(y=1 \\mid x;\\theta), \\qquad P(y=0 \\mid x;\\theta) = 1 - P(y=1 \\mid x;\\theta)$$
 <p>So $P(y=1|x;\\theta) + P(y=0|x;\\theta) = 1$. <small>(The slide writes \"hθ(x) = P(y=1) + P(y=0) = 1\"; it means the two sum to 1, and hθ is P(y=1).)</small></p>
 <h3>Example</h3>
 <p>$h_\\theta(x) = 0.47$ means the probability the tumour is <strong>malignant (y = 1)</strong> is 47%, so the probability it is <strong>benign (y = 0)</strong> is 53%.</p>
 <p>The slide draws a step function: 0 below a certain size, 1 above it, with the straight line cutting across.</p>`,
 example:"A weather app saying \"30% chance of rain\" → 70% no rain. Same idea.",
 mistake:"Reading hθ(x) = 0.47 as \"the class is 0.47\". It is the probability of class 1; the class itself comes from the threshold (0.47 < 0.5 → 0).",
 linkback:"The sigmoid from p3 guarantees the output is between 0 and 1.",
 q:{text:"hθ(x) = 0.8 for an email (1 = spam). P(not spam):",opts:["0.2","0.8","1.8","0.5"],correct:0,why:"1 − 0.8."}},

{id:"p5",title:"The sigmoid and the decision boundary",
 idea:"hθ(x) = g(θᵀx), with g(z) = 1 / (1 + e^(−z)). Predict 1 if hθ(x) ≥ 0.5, i.e. z = θᵀx ≥ 0; predict 0 if z < 0.",
 body:`$$h_\\theta(x) = g(\\theta^T x), \\qquad g(z) = \\frac{1}{1+e^{-z}}$$
 <figure class="fig">${SVG_SIG}<figcaption>The sigmoid: large positive z → near 1, large negative → near 0, z = 0 → exactly 0.5.</figcaption></figure>
 <table dir="ltr"><tr><th>Predict</th><th>if</th><th>same as</th></tr>
 <tr><td>y = 1</td><td>hθ(x) ≥ 0.5</td><td>z = θᵀx ≥ 0</td></tr>
 <tr><td>y = 0</td><td>hθ(x) &lt; 0.5</td><td>z = θᵀx &lt; 0</td></tr></table>
 <p>The point: you don't need to compute the sigmoid to get the class; the sign of $\\theta^T x$ is enough.</p>`,
 example:"A balance: if the total weight on the \"yes\" side is above zero, it tips to yes. The sigmoid just tells you how far it tips.",
 mistake:"Thinking the boundary is at z = 0.5. No: hθ = 0.5 happens at z = 0, because g(0) = 1/(1 + 1) = 0.5.",
 linkback:"θᵀx is the same hypothesis as linear regression (Lecture 5); only g is new.",
 q:{text:"θᵀx = −2. Prediction:",opts:["y = 0 (hθ < 0.5)","y = 1","hθ = −2","Unknown"],correct:0,why:"z < 0 → g(z) < 0.5 → 0. (g(−2) ≈ 0.12)"}},

{id:"p6",title:"Decision boundary: a linear example",
 idea:"θ = [−5, 1, 1] → hθ(x) = g(−5 + x1 + x2). Predict 1 if x1 + x2 ≥ 5. The line x1 + x2 = 5 is the boundary (where hθ = 0.5 exactly), crossing the axes at (0, 5) and (5, 0).",
 body:`<p><span class="qt">We can create the boundary with the hypothesis and parameters without any data.</span> Given θ, you can find the boundary; the data is used later to determine θ.</p>
 $$h_\\theta(x) = g(-5 + 1x_1 + 1x_2), \\qquad \\theta = \\begin{bmatrix}-5\\\\1\\\\1\\end{bmatrix}$$
 <p>Predict y = 1 if $-5 + x_1 + x_2 \\ge 0$, i.e. $x_1 + x_2 \\ge 5$.</p>
 <ul><li>The straight line is the set of points where $h_\\theta(x) = 0.5$ exactly → $x_1 + x_2 = 5$.</li>
 <li>If $x_1 = 0$ → $x_2 = 5$; if $x_2 = 0$ → $x_1 = 5$.</li>
 <li>Above the line (blue) Y = 1; below (green) Y = 0.</li></ul>
 <h3>Practice: y = 1 or 0?</h3><div class="drill" data-drill="bd"></div>`,
 example:"A pass rule: \"if midterm mark + coursework mark ≥ 5 you pass\". That is a linear decision boundary.",
 mistake:"Forgetting θ0 (−5) or flipping the sign. The rule is θ0 + θ1x1 + θ2x2 ≥ 0.",
 linkback:"A direct use of z = θᵀx ≥ 0 from p5.",
 q:{text:"Same θ = [−5, 1, 1], the point (2, 2):",opts:["y = 0","y = 1","On the boundary","Impossible"],correct:0,why:"−5 + 4 = −1 < 0."}},

{id:"p7",title:"Non-linear decision boundaries",
 idea:"Add squared features: hθ(x) = g(θ0 + θ1x1 + θ2x2 + θ3x1² + θ4x2²). With θ = [−0.6, 0, 0, 1, 1] → y = 1 if x1² + x2² ≥ 0.6: a circle.",
 body:`$$h_\\theta(x) = g(\\theta_0 + \\theta_1x_1 + \\theta_2x_2 + \\theta_3x_1^2 + \\theta_4x_2^2) = g(-0.6 + 0x_1 + 0x_2 + 1x_1^2 + 1x_2^2)$$
 <p>$y = 1$ if $-0.6 + x_1^2 + x_2^2 \\ge 0$, i.e. $x_1^2 + x_2^2 \\ge 0.6$.</p>
 <p>The <strong>decision boundary</strong> $x_1^2 + x_2^2 = 0.6$ is a circle. The slide draws green points inside (y = 0) and red points outside (y = 1).</p>`,
 example:"A delivery zone around a restaurant: any address inside a circle of some radius gets free delivery (0), outside pays (1). A circular boundary.",
 mistake:"Thinking logistic regression only draws straight lines. With squared features it draws circles and other shapes.",
 linkback:"The same rule as p5 (θᵀx ≥ 0), with x² features.",
 q:{text:"Same model (x1² + x2² ≥ 0.6), the point (0.5, 0.5):",opts:["y = 0 (0.5 < 0.6)","y = 1","On the boundary","Impossible"],correct:0,why:"0.25 + 0.25 = 0.5 < 0.6 → inside the circle."}},

{id:"p8",title:"From odds to the sigmoid",
 idea:"p is between 0 and 1, but θᵀX can be any real number. odds = p/(1 − p) is any positive value. log(p/(1 − p)) = θᵀX is any real value. Invert: p = e^(θᵀX)/(1 + e^(θᵀX)) = 1/(1 + e^(−θᵀX)).",
 body:`<p>We have $X = \\{X^{(1)}, \\ldots, X^{(m)}\\}$ and $y \\in \\{0, 1\\}$. The problem: $p(y_i|x_i;\\theta)$ lies in [0, 1], while $\\sum_j x_j^{(i)}\\theta_j = \\theta^T X$ takes any real value.</p>
 <ol><li>Change the probability to <strong>odds</strong>: $\\text{odds} = \\frac{p}{1-p}$, any positive value.</li>
 <li>Take the log: $\\log\\frac{p}{1-p} = \\theta^T X$, now any real value, like the right-hand side.</li>
 <li>Invert: $\\frac{p}{1-p} = e^{\\theta^T X}$</li></ol>
 $$p = \\frac{e^{\\theta^T X}}{1 + e^{\\theta^T X}} = \\frac{1}{1 + e^{-\\theta^T X}}$$
 <p>→ <strong>our hypothesis in logistic regression</strong> (the standard logistic / sigmoid function).</p>
 <h3>Logistic vs linear</h3>
 <p>The slide draws the linear model $y = b_0 + b_1x$ (a line that passes below 0 and above 1) and the logistic model $p = \\frac{1}{1+e^{-(b_0+b_1x)}}$ (an S-curve held between 0 and 1).</p>`,
 example:"Betting odds of 3 mean \"3 to 1\" → p = 3/4 = 0.75. Odds can be 100, but a probability never exceeds 1.",
 mistake:"Thinking log-odds = p. The log-odds is θᵀX (any number); p is its sigmoid.",
 linkback:"This is why the sigmoid appears in p5.",
 q:{text:"p = 0.8. The odds:",opts:["4","0.8","0.2","1.25"],correct:0,why:"0.8 / 0.2."}},

{id:"p9",title:"Example: will the customer default?",
 idea:"Bank: hθ(x) = θ0 + θ1x with θ0 = 0.73257 and θ1 = −9.9238e−5. Credit score 8000: y = −0.06134 → p = 1/(1 + e^0.06134) = 0.4846 = 48.46% → default = 0.",
 body:`<p>A bank wants to predict which customers will <strong>default</strong> on their loan from their credit score.</p>
 <p>The regression model gives $\\theta_0 = 0.73257$, $\\theta_1 = -9.9238 \\times 10^{-5}$.</p>
 $$y = 0.73257 - 9.9238\\times10^{-5} \\times 8000 = -0.06134$$
 $$p(\\text{default}=1) = \\frac{1}{1 + e^{0.06134}} = 0.4846 = 48.46\\%$$
 <p>Below 0.5 → <strong>the decision predicts default = 0</strong>.</p>`,
 example:"A higher credit score → θ1 is negative → z falls → the default probability falls. That makes sense.",
 mistake:"Losing the minus sign in the exponent: $p = 1/(1 + e^{-z})$ and z = −0.06134 → $e^{+0.06134}$.",
 linkback:"The sigmoid from p5 and p8 on a real number.",
 q:{text:"If z = 0 for a customer, p(default):",opts:["0.5","0","1","0.73"],correct:0,why:"1/(1 + e⁰) = 1/2."}},

{id:"p10",title:"Maximum likelihood estimation",
 idea:"p(yᵢ|xᵢ; θ) = hᵢ^yᵢ · (1 − hᵢ)^(1 − yᵢ) (both cases in one). Likelihood L(θ) = the product over all examples. We want the θ that maximises L, i.e. minimises −L (the loss).",
 body:`<p>The prediction model: $p(y_i = 1|x_i;\\theta) = \\frac{1}{1+e^{-\\theta^T x_i}}$ and $p(y_i = 0|x_i;\\theta) = 1 - \\frac{1}{1+e^{-\\theta^T x_i}}$; predict 1 if ≥ 0.5.</p>
 <p>Both equations combine into one:</p>
 $$p(y_i|x_i;\\theta) = h_\\theta(x_i)^{y_i}\\,\\big(1 - h_\\theta(x_i)\\big)^{1-y_i}$$
 <p>(If $y_i = 1$ the second factor has power 0 = 1; if $y_i = 0$ the first disappears.)</p>
 <h3>Likelihood</h3>
 $$L(\\theta) = P(y|X;\\theta) = \\prod_{i=1}^{m} h_\\theta(x_i)^{y_i}\\,\\big(1 - h_\\theta(x_i)\\big)^{1-y_i}$$
 <p>We want the θ that <strong>maximises</strong> the likelihood → <strong>minimise</strong> the negative of the likelihood (the loss).</p>`,
 example:"If a model gives high probability to the right answer on every example, the product of those probabilities (the likelihood) is large. That is what we look for.",
 mistake:"Thinking we minimise the likelihood. We maximise it, which is the same as minimising its negative.",
 linkback:"Naive Bayes (Lecture 4) also multiplied probabilities; here we multiply over all examples.",
 q:{text:"If y = 0, p(y|x;θ) = h^y (1 − h)^(1 − y) becomes:",opts:["1 − h","h","1","0"],correct:0,why:"h⁰ = 1, (1 − h)¹."}},

{id:"p11",title:"The cost function: log loss",
 idea:"Take the log of the likelihood (easier to differentiate; log is monotone so the minimum is the same). J(θ) = −(1/m) Σ [y log h + (1 − y) log(1 − h)]. If y = 1: −log h (∞ as h → 0). If y = 0: −log(1 − h).",
 body:`<p>The function is hard to differentiate, so we take the <strong>log</strong>. Log is <span class="en">monotone</span>, so any minimum of the loss is a minimum of the log loss. (Log rules: log ab = log a + log b, log aᵇ = b log a.)</p>
 $$\\text{Loss} = -\\sum_{i=1}^{m}\\Big[y^{(i)}\\log h_\\theta(x^{(i)}) + (1-y^{(i)})\\log\\big(1-h_\\theta(x^{(i)})\\big)\\Big]$$
 $$J(\\theta) = -\\frac1m\\sum_{i=1}^{m}\\Big[y^{(i)}\\log h_\\theta(x^{(i)}) + (1-y^{(i)})\\log\\big(1-h_\\theta(x^{(i)})\\big)\\Big]$$
 <h3>Per example</h3>
 $$\\text{Cost}(h_\\theta(x), y) = \\begin{cases}-\\log h_\\theta(x) & y = 1\\\\ -\\log\\big(1 - h_\\theta(x)\\big) & y = 0\\end{cases}$$
 <ul><li><strong>y = 1</strong>: cost = 0 if $h_\\theta(x) = 1$; as $h_\\theta(x) \\to 0$, cost → ∞. The model is penalised by a very large cost if it outputs 0 when y = 1.</li>
 <li><strong>y = 0</strong>: the same in reverse: a very large cost if $h_\\theta = 1$, zero if it matches.</li></ul>`,
 example:"An exam that punishes you heavily for being 100% sure of a wrong answer and lightly when you hesitated. That is log loss.",
 mistake:"Using MSE (Lecture 5) for logistic regression. The slide uses log loss.",
 linkback:"From the likelihood in p10: log → negative → average.",
 q:{text:"y = 1 and the model says h = 0.01. The cost:",opts:["Very large (−log 0.01 ≈ 4.6)","Zero","0.01","Negative"],correct:0,why:"−log h is large when h is close to 0."}},

{id:"p12",title:"Gradient descent for logistic regression",
 idea:"θj := θj − α (1/m) Σ (hθ(x⁽ⁱ⁾) − y⁽ⁱ⁾) xⱼ⁽ⁱ⁾: the same form as linear regression, but hθ(x) = 1/(1 + e^(−θᵀx)).",
 body:`<p>To $\\min_\\theta J(\\theta)$:</p>
 $$\\text{Repeat: } \\theta_j := \\theta_j - \\alpha\\frac1m\\sum_{i=1}^{m}\\big(h_\\theta(x^{(i)}) - y^{(i)}\\big)x_j^{(i)}$$
 $$\\text{where } h_\\theta(x) = \\frac{1}{1 + e^{-\\theta^T x}}$$
 <p>The equation looks the same as linear regression (Lecture 5); only the definition of $h_\\theta$ differs.</p>`,
 example:"The same recipe with one ingredient changed: a sigmoid instead of a line.",
 mistake:"Thinking the update is completely different. The form is the same; hθ and the cost changed.",
 linkback:"The update rule from Lecture 5 p9.",
 q:{text:"The difference between GD for linear and logistic regression:",opts:["The definition of hθ (sigmoid)","A totally different update form","Logistic has no α","Linear has no x"],correct:0,why:"Same update; a different hθ."}},

{id:"p13",title:"Multiclass classification: one-vs-all",
 idea:"Many algorithms are binary only. One-vs-all splits the problem into K binary problems (blue / not blue, green / not green, red / not red), trains a classifier for each, and picks the class with the largest hθ: winner takes all.",
 body:`<ul><li>Many classification algorithms are limited to binary classification.</li><li>We need a way to classify more than 2 classes.</li>
 <li>Decompose the prediction into multiple binary decisions.</li><li>This depends on partitioning the data into several binary datasets.</li></ul>
 <p>The slide's examples: Iris (Versicolor, Virginica, Setosa), fruits (pear, bananas, apple).</p>
 <h3>One-vs-all</h3>
 <p>The original data has 3 classes. Make 3 copies: <span class="en">blue / not blue</span>, <span class="en">green / not green</span>, <span class="en">red / not red</span>, each a binary classifier.</p>
 <p><strong>Training</strong>: for each label k, build a new label vector z (zᵢ = 1 if yᵢ = k, else 0) and train the binary classifier on it → $f_k$.</p>
 <p><strong>Prediction</strong>: apply every classifier to the new sample and pick the label whose classifier reports the highest confidence:</p>
 $$\\text{prediction} = \\max_i h_\\theta^{(i)}(x), \\qquad \\hat y = \\arg\\max_{k} f_k(x)$$
 <p><strong>Winner takes all</strong>.</p>`,
 example:"Three judges, each specialised: \"is it an apple?\", \"is it a banana?\", \"is it a pear?\". Whoever says yes with the most confidence wins.",
 mistake:"Thinking one-vs-all builds a single classifier. It builds K classifiers (one per class).",
 linkback:"Macro-F1 (Lecture 2) treated multi-class in the same spirit: each class on its own.",
 q:{text:"One-vs-all on 4 classes: number of binary classifiers:",opts:["4","1","3","6"],correct:0,why:"One per class."}},

{id:"p14",title:"Sheet 2 Q3: overweight",
 idea:"θ0 = −6, θ1 = 0.05 (height), θ2 = 0.04 (weight). Height 70, weight 100: z = −6 + 3.5 + 4 = 1.5 → p = 1/(1 + e^(−1.5)) ≈ 0.818 → class 1 (overweight).",
 body:`<p><span class="qt">After training the model we got the following weights: θ0 = −6, θ1 = 0.05, θ2 = 0.04. … predict whether an individual with height 70 inches and weight 100 pounds is overweight.</span></p>
 <h3>Solution (ours)</h3>
 $$z = \\theta_0 + \\theta_1 x_1 + \\theta_2 x_2 = -6 + 0.05(70) + 0.04(100) = -6 + 3.5 + 4 = 1.5$$
 $$p(\\text{overweight}) = \\frac{1}{1 + e^{-1.5}} = \\frac{1}{1 + 0.2231} \\approx 0.818$$
 <p>0.818 ≥ 0.5 → <strong>predicted class = 1 (overweight)</strong>. (Faster: z = 1.5 ≥ 0 → 1.)</p>`,
 example:"The same method as the bank example (p9), with two features.",
 mistake:"Forgetting θ0, or writing e^(+1.5) in the denominator: p = 1/(1 + e^(−z)).",
 linkback:"z = θᵀx (p5), then the sigmoid (p8).",
 q:{text:"Same weights, height 60 and weight 50: class:",opts:["0 (z = −1)","1","0.5","Impossible"],correct:0,why:"−6 + 3 + 2 = −1 < 0."}},

{id:"p15",title:"The slide's example: one full iteration",
 idea:"Two points (2, 1) → 1 and (0, 0) → 0, starting at θ = (0, 1, 1) with α = 0.5. After one iteration θ = (−0.113, 1.024, 1.012) and J falls from 0.37 to 0.344.",
 body:`<p>The slide's steps: (1) compute h with the sigmoid, (2) compute J, (3) update the weights, (4) recompute h and J.</p>${GD6}<p>The slide: <span class="qt">Cost is decreased from 0.37 to 0.344, showing that gradient descent is making progress.</span></p><p>Note that the slide uses <strong>ln</strong>. A larger exercise (4 applicants, two iterations): <a href="r07-solved-sheets.html">Sheet 2 Q4 solved</a>.</p>`,
 example:"The point (0, 0) does not move θ1 or θ2 at all, because its x values are zero; it only moves the bias.",
 mistake:"Updating θ1 and then using its new value while computing θ2. All weights update from the same old h.",
 linkback:"The rule in p12 and the cost in p11, with numbers.",
 q:{text:"The probability for (2, 1) fell from 0.952 to 0.950 though the target is 1. Is that a mistake?",opts:["No, the total J fell; the other point improved more","Yes, α is negative","Yes, every point must improve","No, because h must always fall"],correct:0,why:"GD lowers the average cost. The point (0, 0) went from 0.5 to 0.472, which gained more."}}
];

const LECTURE={
key:"machine-learning/06",
title:"Machine Learning - Lecture 6",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:6,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 6",
     sub:"Logistic Regression · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 6: Logistic Regression</span>، ومسألة <span class="en">Sheet 2 Q3</span>.'},
 en:{title:"Machine Learning · Lecture 6",
     sub:"Logistic regression · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 6: Logistic Regression</span> slides, plus <span class="en">Sheet 2 Q3</span>.'}
},
parts:{ar:AR,en:EN},
drills:{
 bd:{choices:[{v:"1",label:"y = 1"},{v:"0",label:"y = 0"}],
  ar:[{t:"(1, 1): −5 + 2",a:"0",why:"−3 < 0."},{t:"(3, 3): −5 + 6",a:"1",why:"1 ≥ 0."},{t:"(5, 0): −5 + 5",a:"1",why:"0 ≥ 0 (على الخط ← 1)."},{t:"(0, 6)",a:"1",why:"1 ≥ 0."},{t:"(4, 0.5)",a:"0",why:"−0.5 < 0."},{t:"(2.5, 2.5)",a:"1",why:"0 ≥ 0."}],
  en:[{t:"(1, 1): −5 + 2",a:"0",why:"−3 < 0."},{t:"(3, 3): −5 + 6",a:"1",why:"1 ≥ 0."},{t:"(5, 0): −5 + 5",a:"1",why:"0 ≥ 0 (on the line → 1)."},{t:"(0, 6)",a:"1",why:"1 ≥ 0."},{t:"(4, 0.5)",a:"0",why:"−0.5 < 0."},{t:"(2.5, 2.5)",a:"1",why:"0 ≥ 0."}]}
},
final:{
ar:[
 {text:"Logistic regression هو:",opts:["Classification model","Regression model","Clustering","Dimensionality reduction"],correct:0,part:"p3",why:"رغم الاسم."},
 {text:"عيب استخدام linear regression للـ classification:",opts:["Output ممكن > 1 أو < 0","بطيء","مفيش threshold","مبيشتغلش مع features"],correct:0,part:"p2",why:"Non-probabilistic output."},
 {text:"hθ(x) في logistic regression:",opts:["P(y = 1 | x; θ)","P(y = 0 | x; θ)","الـ class نفسه","الـ odds"],correct:0,part:"p4",why:"احتمال y = 1."},
 {text:"g(0) =",opts:["0.5","0","1","e"],correct:0,part:"p5",why:"1/(1 + 1)."},
 {text:"Predict y = 1 لما:",opts:["θᵀx ≥ 0","θᵀx ≥ 0.5","θᵀx ≤ 0","hθ = 0"],correct:0,part:"p5",why:"hθ ≥ 0.5 ⟺ z ≥ 0."},
 {text:"θ = [−5, 1, 1]. الـ boundary:",opts:["x1 + x2 = 5","x1 + x2 = −5","x1 = x2","x1 + x2 = 0.5"],correct:0,part:"p6",why:"−5 + x1 + x2 = 0."},
 {text:"θ = [−0.6, 0, 0, 1, 1] مع x1² و x2². الـ boundary:",opts:["دايرة x1² + x2² = 0.6","خط","قطع مكافئ","مفيش"],correct:0,part:"p7",why:"x1² + x2² ≥ 0.6."},
 {text:"Odds =",opts:["p / (1 − p)","1 − p","log p","p²"],correct:0,part:"p8",why:"أي رقم موجب."},
 {text:"log(p/(1 − p)) = θᵀX، فـ p =",opts:["1/(1 + e^(−θᵀX))","e^(θᵀX)","θᵀX","1 − e^(−θᵀX)"],correct:0,part:"p8",why:"الـ sigmoid."},
 {text:"مثال البنك (credit 8000): p(default) ≈",opts:["48.46% ← 0","51.5% ← 1","6.13%","73%"],correct:0,part:"p9",why:"1/(1 + e^0.06134)."},
 {text:"في MLE بنـ:",opts:["Maximize الـ likelihood (= minimize سالبه)","Minimize الـ likelihood","Maximize الـ loss","نستخدم MSE"],correct:0,part:"p10",why:"Maximize L."},
 {text:"Cost لـ y = 1 لما hθ ← 0:",opts:["← ∞","← 0","= 1","سالب"],correct:0,part:"p11",why:"−log h."},
 {text:"Cost function الـ logistic regression:",opts:["−(1/m) Σ [y log h + (1 − y) log(1 − h)]","(1/2m) Σ (h − y)²","1 − Σ p²","Σ |h − y|"],correct:0,part:"p11",why:"Log loss."},
 {text:"One-vs-all بيختار:",opts:["الـ class صاحب أكبر hθ (winner takes all)","الأغلبية","أول classifier","المتوسط"],correct:0,part:"p13",why:"argmax fₖ(x)."},
 {text:"Sheet 2 Q3 (70، 100): p(overweight) ≈",opts:["0.818 ← 1","0.182 ← 0","1.5","0.5"],correct:0,part:"p14",why:"z = 1.5."},
 {text:"θ = (0، 1، 1)، نقط (2، 1) ← 1 و (0، 0) ← 0، α = 0.5. θ0 الجديدة:",opts:["−0.113","0.113","0","−0.45"],correct:0,part:"p15",why:"0 − 0.25(−0.0474 + 0.5)."}],
en:[
 {text:"Logistic regression is a:",opts:["Classification model","Regression model","Clustering method","Dimensionality reduction"],correct:0,part:"p3",why:"Despite its name."},
 {text:"The drawback of linear regression for classification:",opts:["Output can be > 1 or < 0","It is slow","There is no threshold","It cannot use features"],correct:0,part:"p2",why:"Non-probabilistic output."},
 {text:"hθ(x) in logistic regression is:",opts:["P(y = 1 | x; θ)","P(y = 0 | x; θ)","The class itself","The odds"],correct:0,part:"p4",why:"The probability that y = 1."},
 {text:"g(0) =",opts:["0.5","0","1","e"],correct:0,part:"p5",why:"1/(1 + 1)."},
 {text:"Predict y = 1 when:",opts:["θᵀx ≥ 0","θᵀx ≥ 0.5","θᵀx ≤ 0","hθ = 0"],correct:0,part:"p5",why:"hθ ≥ 0.5 ⟺ z ≥ 0."},
 {text:"θ = [−5, 1, 1]. The boundary:",opts:["x1 + x2 = 5","x1 + x2 = −5","x1 = x2","x1 + x2 = 0.5"],correct:0,part:"p6",why:"−5 + x1 + x2 = 0."},
 {text:"θ = [−0.6, 0, 0, 1, 1] with x1² and x2². The boundary:",opts:["The circle x1² + x2² = 0.6","A line","A parabola","None"],correct:0,part:"p7",why:"x1² + x2² ≥ 0.6."},
 {text:"Odds =",opts:["p / (1 − p)","1 − p","log p","p²"],correct:0,part:"p8",why:"Any positive value."},
 {text:"log(p/(1 − p)) = θᵀX, so p =",opts:["1/(1 + e^(−θᵀX))","e^(θᵀX)","θᵀX","1 − e^(−θᵀX)"],correct:0,part:"p8",why:"The sigmoid."},
 {text:"Bank example (credit 8000): p(default) ≈",opts:["48.46% → 0","51.5% → 1","6.13%","73%"],correct:0,part:"p9",why:"1/(1 + e^0.06134)."},
 {text:"In MLE we:",opts:["Maximise the likelihood (= minimise its negative)","Minimise the likelihood","Maximise the loss","Use MSE"],correct:0,part:"p10",why:"Maximise L."},
 {text:"Cost for y = 1 as hθ → 0:",opts:["→ ∞","→ 0","= 1","Negative"],correct:0,part:"p11",why:"−log h."},
 {text:"The cost function of logistic regression:",opts:["−(1/m) Σ [y log h + (1 − y) log(1 − h)]","(1/2m) Σ (h − y)²","1 − Σ p²","Σ |h − y|"],correct:0,part:"p11",why:"Log loss."},
 {text:"One-vs-all picks:",opts:["The class with the largest hθ (winner takes all)","The majority","The first classifier","The average"],correct:0,part:"p13",why:"argmax fₖ(x)."},
 {text:"Sheet 2 Q3 (70, 100): p(overweight) ≈",opts:["0.818 → 1","0.182 → 0","1.5","0.5"],correct:0,part:"p14",why:"z = 1.5."},
 {text:"θ = (0, 1, 1), points (2, 1) → 1 and (0, 0) → 0, α = 0.5. The new θ0:",opts:["−0.113","0.113","0","−0.45"],correct:0,part:"p15",why:"0 − 0.25(−0.0474 + 0.5)."}]
},
keyPoints:{
ar:[
 "Linear regression للـ classification بيطلّع قيم > 1 أو < 0 ← Logistic regression (classification رغم الاسم).",
 "hθ(x) = g(θᵀx) = 1/(1 + e^(−θᵀx)) = P(y = 1 | x). P(y = 0) = 1 − hθ.",
 "Predict 1 لو hθ ≥ 0.5 ⟺ θᵀx ≥ 0. θ = [−5, 1, 1] ← x1 + x2 ≥ 5. x1² + x2² ≥ 0.6 ← دايرة.",
 "odds = p/(1 − p)، log-odds = θᵀX ← p = sigmoid.",
 "MLE: maximize Π h^y (1 − h)^(1−y). Cost: J = −(1/m) Σ [y log h + (1 − y) log(1 − h)].",
 "GD: نفس شكل linear (θj −= α/m Σ(h − y)xj) مع h sigmoid.",
 "Multiclass: one-vs-all، K classifiers، argmax (winner takes all).",
 "Sheet 2 Q3: z = −6 + 3.5 + 4 = 1.5 ← p ≈ 0.818 ← overweight."],
en:[
 "Linear regression for classification outputs values > 1 or < 0 → logistic regression (classification despite the name).",
 "hθ(x) = g(θᵀx) = 1/(1 + e^(−θᵀx)) = P(y = 1 | x). P(y = 0) = 1 − hθ.",
 "Predict 1 if hθ ≥ 0.5 ⟺ θᵀx ≥ 0. θ = [−5, 1, 1] → x1 + x2 ≥ 5. x1² + x2² ≥ 0.6 → a circle.",
 "odds = p/(1 − p), log-odds = θᵀX → p = sigmoid.",
 "MLE: maximise Π h^y (1 − h)^(1−y). Cost: J = −(1/m) Σ [y log h + (1 − y) log(1 − h)].",
 "GD: same form as linear (θj −= α/m Σ(h − y)xj) with a sigmoid h.",
 "Multiclass: one-vs-all, K classifiers, argmax (winner takes all).",
 "Sheet 2 Q3: z = −6 + 3.5 + 4 = 1.5 → p ≈ 0.818 → overweight."]
},
glossary:[
 ["Classification","function بتدّي category لكل input","A function assigning a category to each input"],
 ["Logistic regression","classification بـ sigmoid على معادلة linear","Classification via a sigmoid on a linear equation"],
 ["Sigmoid / logistic function","g(z) = 1/(1 + e^(−z))، بين 0 و 1","g(z) = 1/(1 + e^(−z)), between 0 and 1"],
 ["Threshold","حد القرار (مثلاً 0.5)","Decision cut-off (e.g. 0.5)"],
 ["Decision boundary","النقط اللي فيها hθ = 0.5 (θᵀx = 0)","Points where hθ = 0.5 (θᵀx = 0)"],
 ["Odds","p / (1 − p)","p / (1 − p)"],
 ["Log-odds (logit)","log(p/(1 − p)) = θᵀX","log(p/(1 − p)) = θᵀX"],
 ["Likelihood","حاصل ضرب احتمالات الأمثلة","Product of the examples' probabilities"],
 ["MLE","اختيار θ اللي بتعظّم الـ likelihood","Choosing θ that maximises the likelihood"],
 ["Log loss","−(1/m) Σ [y log h + (1 − y) log(1 − h)]","−(1/m) Σ [y log h + (1 − y) log(1 − h)]"],
 ["One-vs-all","K binary classifiers ثم argmax","K binary classifiers then argmax"],
 ["Winner takes all","الـ class صاحب أعلى confidence","The class with the highest confidence"]
],
tables:[
 {title:{ar:"Linear مقابل Logistic regression",en:"Linear vs logistic regression"},head:{ar:["","Linear","Logistic"],en:["","Linear","Logistic"]},en:[1,2],
  rows:[[{ar:"المهمة",en:"Task"},"Regression","Classification"],["hθ(x)","θᵀx","1/(1 + e^(−θᵀx))"],[{ar:"المدى",en:"Range"},"any real","0 to 1"],["Cost","(1/2m) Σ (h − y)²","−(1/m) Σ [y log h + (1 − y) log(1 − h)]"],["GD update","θj −= (α/m) Σ (h − y) xj","θj −= (α/m) Σ (h − y) xj"]]}
]
};
