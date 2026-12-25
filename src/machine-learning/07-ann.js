/* Machine Learning · Lecture 7 · Artificial Neural Network (Fall 2025)
   Source: "Lec 7 - ANN.pdf" (49 slides) + Sheet 4 (Q1, Q2). */

const NET=(labels)=>`<svg viewBox="0 0 420 220" width="100%" style="max-width:460px" direction="ltr" role="img" aria-label="2-2-2 network">
<g font-family="system-ui" font-size="12" fill="currentColor" stroke="currentColor">
${[[60,60,"i1"],[60,150,"i2"],[210,60,"h1"],[210,150,"h2"],[360,60,"o1"],[360,150,"o2"]].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="20" fill="var(--accent-soft)"/><text x="${x}" y="${y+4}" text-anchor="middle" stroke="none">${t}</text>`).join("")}
${[[60,60,210,60],[60,60,210,150],[60,150,210,60],[60,150,210,150],[210,60,360,60],[210,60,360,150],[210,150,360,60],[210,150,360,150]].map(([a,b,c,d])=>`<line x1="${a+20}" y1="${b}" x2="${c-20}" y2="${d}"/>`).join("")}
</g><g font-family="system-ui" font-size="11.5" fill="currentColor">${labels}</g></svg>`;
const SVG_MAZUR=NET(`<text x="100" y="52">w1 .15</text><text x="88" y="92">w2 .20</text><text x="88" y="130">w3 .25</text><text x="100" y="168">w4 .30</text>
<text x="250" y="52">w5 .40</text><text x="238" y="92">w6 .45</text><text x="238" y="130">w7 .50</text><text x="250" y="168">w8 .55</text>
<text x="40" y="200">i1 = .05, i2 = .10</text><text x="160" y="200">b1 = .35</text><text x="300" y="200">b2 = .60</text><text x="300" y="25">targets .01, .99</text>`);

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"يعني إيه Artificial Neural Network؟",
 idea:"ANN مستوحاة من الـ biological neuron بس متصممة للحساب: nodes (neurons) متوصلة ببعض ومترتبة في layers. محتاجينها لأن الموديلات التقليدية (linear، logistic) قدرتها محدودة، والمشاكل الحقيقية فيها patterns معقدة non-linear.",
 body:`<h3>What is an ANN?</h3>
 <ul><li>مستوحاة من الـ <strong>biological neuron</strong> لكن متصممة للحساب.</li>
 <li>عبارة عن <strong>interconnected nodes (neurons)</strong> مترتبة في <strong>layers</strong>.</li>
 <li>كانت مستخدمة جداً في الـ 80s وأول الـ 90s، وشعبيتها قلت آخر الـ 90s.</li>
 <li>رجعت تاني: <span class="en">state-of-the-art</span> في تطبيقات كتير.</li></ul>
 <h3>Why do we need ANN?</h3>
 <ul><li>الموديلات التقليدية (linear regression، logistic regression) <strong>limited capacity</strong>.</li>
 <li>مشاكل كتير محتاجة تتعلم <strong>complex, nonlinear patterns</strong>.</li>
 <li>مفيدة في <span class="en">image recognition</span>، <span class="en">speech processing</span>، <span class="en">medical diagnosis</span>، وغيرهم.</li></ul>
 <p>السلايد بيقارن: الـ neuron البيولوجي (Dendrites ← Cell body ← Axon) مقابل الـ artificial neuron (Inputs ← weights ← Σ ← activation ← Output).</p>`,
 example:"التعرف على وش في صورة: مفيش خط مستقيم يفصل \"وش\" عن \"مش وش\" بالبيكسلات. محتاج طبقات بتتعلم حواف، وبعدين أشكال، وبعدين ملامح.",
 mistake:"افتكار إن ANN حاجة جديدة خالص. السلايد بيقول كانت مشهورة في الـ 80s وقلت، ورجعت تاني.",
 linkback:"Logistic regression (Lecture 6) هي في الحقيقة neuron واحد بـ sigmoid. الـ ANN = كتير منهم في طبقات.",
 q:{text:"ليه محتاجين ANN بدل logistic regression حسب السلايد؟",opts:["الموديلات التقليدية capacity محدودة والمشاكل فيها non-linear patterns","لأن ANN أسرع دايماً","لأن logistic مبتشتغلش","لأن ANN مش محتاجة داتا"],correct:0,why:"limited capacity + complex nonlinear patterns."}},

{id:"p2",title:"الـ Artificial Neuron (Perceptron)",
 idea:"الـ node بتاخد الـ weighted sum للـ inputs + bias وتعدّيه على activation function non-linear: z = f(b + Σ xᵢwᵢ). Forward: من الـ inputs للـ ŷ. Backward: الـ error C = ½(ŷ − y)² بيرجع يعدّل الـ weights.",
 body:`<p><span class="qt">A given node takes the weighted sum of its inputs plus bias and passes it through a non-linear activation function.</span></p>
 $$z = f\\Big(b + \\sum_{i=1}^{n} x_i w_i\\Big)$$
 <ul><li><strong>n</strong>: عدد الـ inputs للـ node</li><li><strong>wᵢ</strong>: الـ weight</li><li><strong>xᵢ</strong>: الـ input (feature)</li><li><strong>f</strong>: الـ activation function</li><li><strong>z</strong>: الـ hypothesis</li></ul>
 <h3>Forward و Backward لـ neuron واحد</h3>
 <ul><li><strong>Forward</strong>: الـ inputs X1…Xm بتتضرب في الـ weights وتتجمع وتعدّي على f ← ŷ (Output value). نقارنها بـ y (Actual value) بـ $C = \\frac12(\\hat y - y)^2$.</li>
 <li><strong>Backward</strong>: الـ cost C بيرجع لورا (أسهم بنفسجي) يعدّل W1…Wm.</li></ul>`,
 example:"زي لجنة تقييم: كل عضو (input) له وزن في القرار (weight)، بيتجمعوا، وفيه انحياز ثابت (bias)، وبعدين قاعدة القرار (activation) بتقول قبول ولا رفض.",
 mistake:"نسيان الـ bias. الـ neuron بيجمع Σxw <strong>+ b</strong> قبل الـ activation.",
 linkback:"Logistic regression = neuron بـ f = sigmoid (Lecture 6).",
 q:{text:"neuron: x = (1, 2)، w = (0.5, 0.5)، b = −1، f = identity. z:",opts:["0.5","1.5","−1","2.5"],correct:0,why:"0.5 + 1 − 1."}},

{id:"p3",title:"ليه Activation Functions؟",
 idea:"عشان الـ perceptron يتعلم non-linear patterns (صور، كلام، classification معقد)، وعشان نخلي الـ outputs في range مفيد. أمثلة: tanh، ReLU = max(0, z)، sigmoid = 1/(1 + e^(−z)).",
 body:`<ul><li>عشان الـ perceptron يتعلم <strong>non-linear patterns</strong>، ودي أساسية في المشاكل الحقيقية (images، speech، complex classification).</li>
 <li>عشان نخلي الـ outputs في <strong>useful range</strong>.</li></ul>
 <table dir="ltr"><tr><th>Function</th><th>g(z)</th><th>Range</th></tr>
 <tr><td>Tanh</td><td>(eᶻ − e⁻ᶻ) / (eᶻ + e⁻ᶻ)</td><td>−1 to 1</td></tr>
 <tr><td>ReLU</td><td>max(0, z)</td><td>0 to ∞</td></tr>
 <tr><td>Sigmoid</td><td>1 / (1 + e⁻ᶻ)</td><td>0 to 1</td></tr></table>`,
 example:"من غير activation، أي عدد طبقات = طبقة واحدة linear، زي ما تركّب عدسات مكبرة مستقيمة: الناتج لسه عدسة مستقيمة.",
 mistake:"\"ReLU بين 0 و 1\". لأ: max(0, z) ممكن يبقى أي رقم موجب. الـ sigmoid هو اللي بين 0 و 1.",
 linkback:"الـ sigmoid هو نفسه بتاع Lecture 6.",
 q:{text:"ReLU(−3) و ReLU(2):",opts:["0 و 2","−3 و 2","0 و 1","0.05 و 0.88"],correct:0,why:"max(0, z)."}},

{id:"p4",title:"Single Layer Perceptron وخوارزميته",
 idea:"SLP: input layer + output layer، مفيش hidden layers. الخوارزمية: initialize w، لف على الأمثلة كذا مرة، predict y' = sgn(wᵀx)، ولو y' ≠ y: w = w + η(y − y')x، غير كده متغيرش.",
 body:`<p>A <strong>Single Layer Perceptron (SLP)</strong>:</p>
 <ul><li>One input layer</li><li>One output layer</li><li>No hidden layers</li></ul>
 <p>السلايد بيرسم: Inputs ← Weights ← Σ(wᵢxᵢ) + bias ← Activation (step: 1 لو Σwx + b ≥ 0، و 0 غير كده) ← Output ŷ.</p>
 <h3>الخوارزمية</h3>
 <ol><li>Initialize $w \\in R^n$</li>
 <li>Cycle through all examples [multiple times]:
 <ol type="a"><li>Predict: $y' = \\text{sgn}(w^T x)$</li><li>لو $y' \\ne y$: <strong>update</strong> $w = w + \\eta(y - y')\\,x$ (η = learning rate)</li></ol></li>
 <li>لو $y' = y$: سيب الـ weights زي ما هي.</li></ol>
 <p>الـ bias بيتعامل كـ $w_0$ مع $x_0 = 1$.</p>`,
 example:"مدرس بيظبط معايير التصحيح: لو طالب اتظلم (اتنبأ غلط)، يعدّل الوزن ناحية الصح بقيمة تتناسب مع الخطأ. لو صح، مايلمسش حاجة.",
 mistake:"تحديث الـ weights في كل مثال حتى لو صح. التحديث بس لما y' ≠ y.",
 linkback:"الـ update شبه GD (Lecture 5) بس بيستخدم الخطأ (y − y') مباشرة.",
 q:{text:"η = 1، y = −1، y' = 1، x = (1, 2, 3). w الجديدة = w +",opts:["(−2, −4, −6)","(2, 4, 6)","(0, 0, 0)","(−1, −2, −3)"],correct:0,why:"1 × (−1 − 1) × x = −2x."}},

{id:"p5",title:"مثال المحاضرة: تدريب Perceptron",
 idea:"Data: (1, 3) → 1، (−1, 2) → 1، (−1, −1) → −1، (−2, −3) → −1. F = 1 لو Net ≥ 0 و −1 غير كده، η = 1، w = 0. التحديث الوحيد في العينة 3 ← (−2, 2, 2). Epoch 2 كله صح ← Final (−2, 2, 2).",
 body:`<table dir="ltr"><tr><th>x1</th><th>x2</th><th>Label</th></tr><tr><td>1</td><td>3</td><td>1</td></tr><tr><td>−1</td><td>2</td><td>1</td></tr><tr><td>−1</td><td>−1</td><td>−1</td></tr><tr><td>−2</td><td>−3</td><td>−1</td></tr></table>
 <p>$F(\\text{Net}) = 1$ لو Net ≥ 0، و −1 لو Net &lt; 0. η = 1، w0 = w1 = w2 = 0. كل sample مكتوبة (x0 = 1، x1، x2).</p>
 <table dir="ltr"><tr><th>Epoch</th><th>Sample</th><th>w</th><th>Net</th><th>F</th><th>Action</th></tr>
 <tr><td>1</td><td>(1, 1, 3), y = 1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>1</td><td>(1, −1, 2), y = 1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>1</td><td>(1, −1, −1), y = −1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td><strong>update</strong></td></tr>
 <tr><td>1</td><td>(1, −2, −3), y = −1</td><td>(−2, 2, 2)</td><td>−12</td><td>−1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, 1, 3)</td><td>(−2, 2, 2)</td><td>6</td><td>1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, −1, 2)</td><td>(−2, 2, 2)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, −1, −1)</td><td>(−2, 2, 2)</td><td>−6</td><td>−1</td><td>correct</td></tr></table>
 <p>الـ update: $w_0 = 0 + 1(-1-1)(1) = -2$، $w_1 = 0 + 1(-1-1)(-1) = 2$، $w_2 = 0 + 1(-1-1)(-1) = 2$.</p>
 <p><strong>Final weights = (−2, 2, 2)</strong>.</p>`,
 example:"زي ما تتعلم تفرق بين فاكهة حلوة ووحشة: أول غلطة بتعدّل قاعدتك، وبعدها كل حاجة بتطلع صح فتقف.",
 mistake:"نسيان x0 = 1 في حساب الـ Net والـ update. w0 بيتحدّث بـ (y − y') × 1.",
 linkback:"خوارزمية p4 بالأرقام.",
 q:{text:"بالـ weights النهائية (−2, 2, 2)، النقطة (x1, x2) = (2, 1):",opts:["1 (Net = 4)","−1","0","مش معروف"],correct:0,why:"−2 + 4 + 2 = 4 ≥ 0."}},

{id:"p6",title:"مسألة Sheet 4 Q1: Perceptron",
 idea:"Data: (−1, 1) → 1، (−1, −1) → 1، (0, 0) → 0، (1, 0) → 0. w = (0, −1, 1)، η = 1، f = 1 لو net > 0. Epoch 1: تحديثين ← (0, −2, 0). Epoch 2 كله صح. [1, 1]: net = −2 ← 0.",
 body:`<p><span class="qt">Assuming initial weights (w0 = 0, w1 = −1, w2 = 1): a. Train a Single Layer Perceptron to find the Final Weights using learning rate = 1, and f(net) = 1 if net > 0, 0 if net ≤ 0. b. Predict the class label for the input [1,1].</span></p>
 <h3>الحل (حسابنا)</h3>
 <table dir="ltr"><tr><th>Ep</th><th>(x1, x2), y</th><th>w before</th><th>net</th><th>y'</th><th>w after</th></tr>
 <tr><td>1</td><td>(−1, 1), 1</td><td>(0, −1, 1)</td><td>2</td><td>1</td><td>no change</td></tr>
 <tr><td>1</td><td>(−1, −1), 1</td><td>(0, −1, 1)</td><td>0</td><td>0</td><td><strong>(1, −2, 0)</strong></td></tr>
 <tr><td>1</td><td>(0, 0), 0</td><td>(1, −2, 0)</td><td>1</td><td>1</td><td><strong>(0, −2, 0)</strong></td></tr>
 <tr><td>1</td><td>(1, 0), 0</td><td>(0, −2, 0)</td><td>−2</td><td>0</td><td>no change</td></tr>
 <tr><td>2</td><td>all four</td><td>(0, −2, 0)</td><td>2, 2, 0, −2</td><td>1, 1, 0, 0</td><td>no change</td></tr></table>
 <p>التحديث التاني: y − y' = 1 − 0 = 1 ← w + 1·(1, −1, −1) = (1, −2, 0). التالت: y − y' = 0 − 1 = −1 ← w − (1, 0, 0) = (0, −2, 0).</p>
 <p><strong>a) Final weights = (0, −2, 0)</strong>. <strong>b)</strong> [1, 1]: net = 0 − 2 + 0 = −2 ≤ 0 ← <strong>class 0</strong>.</p>`,
 example:"نفس طريقة p5، بس هنا الـ labels 0/1 والـ f بيدّي 1 لو net > 0 (أكبر تماماً).",
 mistake:"اعتبار net = 0 ← 1. هنا الشرط net > 0، فـ net = 0 ← 0 (عكس مثال المحاضرة اللي كان ≥ 0).",
 linkback:"الخوارزمية من p4.",
 q:{text:"في Sheet 4 Q1، ليه العينة (−1, −1) اتحدّثت في epoch 1؟",opts:["net = 0 ← y' = 0 والصح 1","net سالب","الـ label 0","مش اتحدّثت"],correct:0,why:"f = 1 بس لو net > 0."}},

{id:"p7",title:"عيوب الـ SLP، و OR / AND / NOT",
 idea:"SLP مبيعرفش يعمل complex relationships ولا non-linear problems زي XOR، عشان كده MLP. لكن OR و AND و NOT ينفعوا بـ neuron واحد: OR = g(−10 + 20x1 + 20x2)، AND = g(−30 + 20x1 + 20x2)، NOT = g(10 − 20x1).",
 body:`<h3>Single Layer Perceptron Limitations</h3>
 <ul><li>Cannot model complex relationships.</li><li>Cannot solve non-linear problems, like <strong>XOR</strong>.</li></ul>
 <p>عشان كده محتاجين <strong>MLPs (Multi-Layer Perceptrons)</strong> بـ hidden layers. السلايد: A (خط يفصل) ✓، B (دايرة جوه دايرة) ✗.</p>
 <h3>Logic gates بـ neuron واحد (g = sigmoid)</h3>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>OR: g(−10+20x1+20x2)</th><th>AND: g(−30+20x1+20x2)</th></tr>
 <tr><td>0</td><td>0</td><td>g(−10) ≈ 0</td><td>g(−30) ≈ 0</td></tr>
 <tr><td>0</td><td>1</td><td>g(10) ≈ 1</td><td>g(−10) ≈ 0</td></tr>
 <tr><td>1</td><td>0</td><td>g(10) ≈ 1</td><td>g(−10) ≈ 0</td></tr>
 <tr><td>1</td><td>1</td><td>g(30) ≈ 1</td><td>g(10) ≈ 1</td></tr></table>
 <p>NOT x1: $h = g(10 - 20x_1)$: x1 = 0 ← g(10) ≈ 1، x1 = 1 ← g(−10) ≈ 0. والسلايد بيكتب كمان (NOT x1) AND (NOT x2).</p>
 <p><small>تمرين السلايد (OR بالـ perceptron، step: 1 لو Net > 0، η = 1، w = 0): بالحل اليدوي (حسابنا) الـ weights النهائية (w0, w1, w2) = (0, 1, 1) بعد 4 epochs.</small></p>
 <h3>درّب نفسك: ≈ 1 ولا ≈ 0؟</h3><div class="drill" data-drill="gate"></div>`,
 example:"OR زي \"هتخرج لو فيه فلوس أو فيه وقت\": أي واحد يكفي. AND زي \"هتسافر لو فيه فلوس ووقت\": لازم الاتنين.",
 mistake:"افتكار إن SLP مبيعرفش OR أو AND. بيعرفهم (linearly separable). اللي مبيعرفوش XOR.",
 linkback:"Decision boundary خطية زي Lecture 6 p6.",
 q:{text:"AND network: x1 = 1، x2 = 1 ← z =",opts:["10 ← ≈ 1","30","−10 ← ≈ 0","0"],correct:0,why:"−30 + 20 + 20."}},

{id:"p8",title:"XOR/XNOR وليه Hidden Layers",
 idea:"XNOR = (x1 AND x2) OR ((NOT x1) AND (NOT x2)). مفيش خط واحد يفصله، لكن بـ hidden layer: a1 = AND، a2 = (NOT x1) AND (NOT x2)، والـ output = a1 OR a2.",
 body:`<p>السلايد \"Why hidden layers?\": كل hidden layer بتتعلم feature (texture، color، shape، size) لحد ما الـ output يعرف الفاكهة.</p>
 <h3>XOR / XNOR</h3>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>XNOR</th></tr><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></table>
 <p>$A \\text{ XNOR } B = (A \\land B) \\lor (\\lnot A \\land \\lnot B)$. النقط (0,0) و (1,1) في class، و (0,1) و (1,0) في class تاني: مفيش خط واحد يفصلهم.</p>
 <h3>Putting it together</h3>
 <table dir="ltr"><tr><th>Unit</th><th>Weights (bias, x1, x2)</th><th>Function</th></tr>
 <tr><td>a₁⁽²⁾</td><td>−30, 20, 20</td><td>x1 AND x2</td></tr>
 <tr><td>a₂⁽²⁾</td><td>10, −20, −20</td><td>(NOT x1) AND (NOT x2)</td></tr>
 <tr><td>a₁⁽³⁾ = hθ</td><td>−10, 20, 20 (on a₁, a₂)</td><td>a₁ OR a₂</td></tr></table>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>a₁⁽²⁾</th><th>a₂⁽²⁾</th><th>hθ</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr></table>`,
 example:"زي ما تقرر \"هنخرج لو الاتنين فاضيين، أو الاتنين مشغولين ونعمل حاجة في البيت مع بعض\": قرار مركّب محتاج خطوتين.",
 mistake:"محاولة حل XOR بـ perceptron واحد. مستحيل، لازم hidden layer.",
 linkback:"بنركّب AND و NOT و OR من p7.",
 q:{text:"في شبكة XNOR، x1 = 0، x2 = 0: a₂⁽²⁾ =",opts:["1 (g(10))","0","−10","0.5"],correct:0,why:"10 − 0 − 0 = 10 ← ≈ 1."}},

{id:"p9",title:"ANN Architectures",
 idea:"Fully-connected: كل node متوصلة بكل node في اللي بعدها. Input layer + hidden layers + output layer. \"2-layer net\" = 1 hidden. L = عدد الـ layers، s_l = عدد الـ units (من غير bias). Binary ← 1 output unit؛ K classes (K ≥ 3) ← K output units.",
 body:`<ul><li><span class="qt">Artificial Neural Networks (ANN) are multi-layer fully-connected neural nets.</span> كل node في layer متوصلة بكل node في الـ layer اللي بعدها.</li>
 <li>Input layer، hidden layer واحدة أو أكتر، output layer. عشان الشبكة تبقى أعمق، بنزود الـ hidden layers.</li>
 <li>أي حاجة مش input ومش output اسمها <strong>hidden layer</strong>.</li></ul>
 <table dir="ltr"><tr><th>Name</th><th>Means</th></tr><tr><td>"2-layer Neural Net"</td><td>1-hidden-layer</td></tr><tr><td>"3-layer Neural Net"</td><td>2-hidden-layer</td></tr></table>
 <p>السلايد \"Impacts of hidden layers\": 0 hidden ← حد خطي، 3 hidden ← حد منحني، 20 hidden ← حد معقد جداً.</p>
 <h3>Notation</h3>
 <ul><li>$L$ = total no. of layers. $s_l$ = no. of units (not counting bias) in layer l. مثال: $s_1 = 3, s_2 = 5, s_3 = 5, s_4 = 4$.</li>
 <li><strong>Binary</strong>: y = 0 أو 1، <strong>1 output unit</strong> ($s_L = 1$).</li>
 <li><strong>Multi-class (K classes)</strong>: $y \\in R^K$ (مثلاً pedestrian [1,0,0,0]، car، motorcycle، truck)، <strong>K output units</strong>، $s_L = K$، K ≥ 3.</li></ul>
 <h3>Training a neural network: اختيار الـ architecture</h3>
 <ul><li>No. of input units = dimension of features $x^{(i)}$.</li><li>No. of output units = number of classes.</li>
 <li>Reasonable default: 1 hidden layer، أو لو أكتر من 1 نفس عدد الـ units في كل hidden layer (usually the more the better).</li></ul>`,
 example:"لو بتصنف صور لـ 10 أرقام (0 لـ 9) بـ 784 بيكسل: 784 input units، 10 output units، وفي النص hidden layers.",
 mistake:"عد الـ input layer لما تقول \"2-hidden-layer\". \"3-layer net\" = input + 2 hidden + output بحسب السلايد (الـ input مش بيتعد).",
 linkback:"One-vs-all (Lecture 6) كان K classifiers؛ هنا شبكة واحدة بـ K outputs.",
 q:{text:"تصنيف لـ 5 classes و 20 feature: الـ input و output units:",opts:["20 و 5","5 و 20","20 و 1","21 و 5"],correct:0,why:"input = features، output = classes."}},

{id:"p10",title:"الرموز: a و Θ وأبعاد الـ Matrix",
 idea:"aᵢ⁽ʲ⁾ = activation الـ unit i في layer j. Θ⁽ʲ⁾ = matrix الـ weights من layer j لـ j+1. أبعادها s(j+1) × (s(j) + 1). مثال: s1 = 2، s2 = 4 ← Θ⁽¹⁾ = 4 × 3.",
 body:`<ul><li>$a_i^{(j)}$ = "activation" of unit i in layer j.</li><li>$\\Theta^{(j)}$ = matrix of weights controlling function mapping from layer j to layer j + 1.</li></ul>
 <p>السلايد بيرسم: Layer 1 ($x_0, x_1, x_2, x_3$) ← Θ⁽¹⁾ ← Layer 2 hidden ($a_0^{(2)}, \\ldots, a_3^{(2)}$) ← Θ⁽²⁾ ← Layer 3 output $h_\\Theta(x)$. الـ weights زي $\\theta_{30}, \\theta_{32}, \\theta_{33}$.</p>
 $$\\text{size of }\\Theta^{(j)} = s_{j+1} \\times (s_j + 1)$$
 <p>مثال السلايد: Layer 1 فيها $s_1 = 2$ ($x_1, x_2$)، Layer 2 فيها $s_2 = 4$ ← $\\Theta^{(1)}$ = 4 × (2 + 1) = <strong>4 × 3</strong>. الـ +1 عشان الـ bias.</p>`,
 example:"لو عندك 3 features و hidden layer فيها 5 units: Θ⁽¹⁾ = 5 × 4 = 20 weight (منهم 5 bias).",
 mistake:"نسيان الـ +1 (الـ bias) أو قلب الأبعاد. الصفوف = units الـ layer الجاية، الأعمدة = units الحالية + 1.",
 linkback:"الـ bias هنا هو θ0 / x0 = 1 من Lecture 5.",
 q:{text:"s_j = 3، s_(j+1) = 5. أبعاد Θ⁽ʲ⁾:",opts:["5 × 4","5 × 3","4 × 5","3 × 5"],correct:0,why:"s(j+1) × (s(j) + 1)."}},

{id:"p11",title:"Forward Propagation وخطوات التعلم",
 idea:"Forward: z = Θa (مع bias)، a = g(z)، layer بعد layer لحد hθ(x). التعلم 4 خطوات: Forward ← Loss (مثلاً L = ½(y − ŷ)²) ← Backward (gradients بالـ chain rule) ← Update W = W − α ∂L/∂W.",
 body:`<p>لكل sample $(x^{(i)}, y^{(i)})$، بنحسب layer بعد layer. مثال unit واحدة:</p>
 $$z_2^{(2)} = \\theta_{20}^{(1)}x_0 + \\theta_{21}^{(1)}x_1 + \\theta_{22}^{(1)}x_2, \\qquad a_2^{(2)} = g(z_2^{(2)}) = \\frac{1}{1 + e^{-z_2^{(2)}}}$$
 <p>و $x_0 = a_0^{(2)} = a_0^{(3)} = 1$ (bias units).</p>
 <h3>The Learning Process</h3>
 <ol><li><strong>Forward Propagation</strong>: احسب الـ output بالـ weights الحالية.</li>
 <li><strong>Compute Loss</strong>: مثلاً MSE: $L = \\frac12(y - \\hat y)^2$.</li>
 <li><strong>Backward Propagation</strong>: gradients للـ loss بالنسبة للـ weights بالـ <strong>chain rule</strong>.</li>
 <li><strong>Weight Update</strong>: $W = W - \\alpha\\,\\frac{\\partial L}{\\partial W}$.</li></ol>
 <p>Backpropagation بيحسّن الـ weights بتقليل الـ error.</p>`,
 example:"خط إنتاج: المادة الخام (input) بتعدّي على محطات (layers)، كل محطة بتشتغل على ناتج اللي قبلها، لحد المنتج النهائي (output).",
 mistake:"نسيان الـ bias unit (= 1) في كل layer وأنت بتحسب z.",
 linkback:"نفس GD من Lecture 5، بس الـ gradients بتتحسب بالـ backprop.",
 q:{text:"ترتيب خطوات التعلم:",opts:["Forward ← Loss ← Backward ← Update","Backward ← Forward ← Update ← Loss","Update ← Forward ← Loss ← Backward","Loss ← Update ← Forward ← Backward"],correct:0,why:"زي السلايد."}},

{id:"p12",title:"Backpropagation والـ Chain Rule",
 idea:"Backprop بيرجّع الـ error من الـ output للـ input. لـ neuron واحد: ∂L/∂W = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂W = (ŷ − y) · ŷ(1 − ŷ) · xᵢ.",
 body:`<ul><li>Training algorithm بيعدّل الـ weights حسب الـ errors.</li><li>بيـ propagate الـ error <strong>backward</strong> من الـ output layer للـ input layer.</li><li>بيقلل الـ loss بالـ gradient descent.</li></ul>
 <h3>الـ Chain rule</h3>
 <p>الـ gradient بيرجع عبر الـ layers، والـ chain rule بيحسب المشتقات الجزئية لكل weight، والـ gradient بيقول كل weight ساهم قد إيه في الـ error.</p>
 $$\\frac{\\partial L}{\\partial W} = \\frac{\\partial L}{\\partial \\hat y}\\cdot\\frac{\\partial \\hat y}{\\partial z}\\cdot\\frac{\\partial z}{\\partial W}$$
 <table dir="ltr"><tr><th>Piece</th><th>From</th><th>Derivative</th></tr>
 <tr><td>1</td><td>L = ½(y − ŷ)²</td><td>∂L/∂ŷ = ŷ − y</td></tr>
 <tr><td>2</td><td>ŷ = 1/(1 + e⁻ᶻ)</td><td>∂ŷ/∂z = ŷ(1 − ŷ)</td></tr>
 <tr><td>3</td><td>z = Σ Wᵢxᵢ + b</td><td>∂z/∂W = xᵢ</td></tr></table>`,
 example:"لو المنتج النهائي فيه عيب، بترجع تسأل كل محطة: إنتي ساهمتي قد إيه في العيب؟ وكل واحدة تتعدّل بقدر مساهمتها.",
 mistake:"نسيان مشتقة الـ sigmoid ŷ(1 − ŷ). لازم الـ 3 حدود تتضرب.",
 linkback:"خطوة 3 في p11.",
 q:{text:"ŷ = 0.5. ∂ŷ/∂z للـ sigmoid:",opts:["0.25","0.5","1","0"],correct:0,why:"0.5 × 0.5."}},

{id:"p13",title:"مثال: Backprop على Neuron واحد",
 idea:"x = (2, 3)، W = (0.5, −0.4)، b = 1، y = 1، α = 0.1. z = 0.8، ŷ ≈ 0.69، L = 0.0484. ∂L/∂ŷ = −0.31، ∂ŷ/∂z = 0.2139. ∂L/∂W1 = −0.1326، ∂L/∂W2 = −0.1989. W1 = 0.51326، W2 = −0.38011.",
 body:`<h3>Step 1: Forward</h3>
 $$z = (0.5)(2) + (-0.4)(3) + 1 = 0.8, \\qquad \\hat y = \\frac{1}{1 + e^{-0.8}} \\approx 0.69$$
 <h3>Step 2: Error</h3>
 $$L = \\tfrac12(1 - 0.69)^2 = 0.0484$$
 <h3>Step 3: Gradients</h3>
 $$\\frac{\\partial L}{\\partial \\hat y} = 0.69 - 1 = -0.31, \\qquad \\frac{\\partial \\hat y}{\\partial z} = 0.69(1 - 0.69) = 0.2139$$
 $$\\frac{\\partial L}{\\partial W_1} = (-0.31)(0.2139)(2) = -0.1326, \\qquad \\frac{\\partial L}{\\partial W_2} = (-0.31)(0.2139)(3) = -0.1989$$
 <h3>Step 4: Update</h3>
 $$W_1 = 0.5 - 0.1(-0.1326) = 0.51326, \\qquad W_2 = -0.4 - 0.1(-0.1989) = -0.38011$$
 <p><small>ملحوظة: L المكتوبة في السلايد 0.0484 = ½ × 0.0961 ≈ 0.048 (تقريب).</small></p>`,
 example:"التوقع (0.69) أقل من الهدف (1)، فالـ gradient سالب، فالـ weights بتزيد عشان z تكبر و ŷ تقرب من 1.",
 mistake:"إشارة الـ update: W − α × (سالب) = زيادة. لو طرحت غلط، الـ weights هتمشي عكس الاتجاه.",
 linkback:"الـ chain rule من p12 بالأرقام.",
 q:{text:"في المثال، لو x1 كانت 4 بدل 2، ∂L/∂W1:",opts:["−0.2652","−0.1326","−0.0663","0.2652"],correct:0,why:"−0.31 × 0.2139 × 4."}},

{id:"p14",title:"مثال شبكة 2-2-2: Forward Pass",
 idea:"i1 = .05، i2 = .10، w1-w4 = .15، .20، .25، .30، b1 = .35، w5-w8 = .40، .45، .50، .55، b2 = .60. net_h1 = 0.3775 ← out_h1 = 0.593269992، out_h2 = 0.596884378. net_o1 = 1.105905967 ← out_o1 = 0.75136507، out_o2 = 0.772928465.",
 body:`<figure class="fig">${SVG_MAZUR}<figcaption>الشبكة اللي في السلايد (w1: i1→h1، w2: i2→h1، w3: i1→h2، w4: i2→h2، و w5…w8 بنفس الترتيب للـ output).</figcaption></figure>
 $$net_{h1} = w_1 i_1 + w_2 i_2 + b_1 = 0.15(0.05) + 0.2(0.1) + 0.35 = 0.3775$$
 $$out_{h1} = \\frac{1}{1 + e^{-0.3775}} = 0.593269992, \\qquad out_{h2} = 0.596884378$$
 $$net_{o1} = w_5\\,out_{h1} + w_6\\,out_{h2} + b_2 = 0.4(0.593269992) + 0.45(0.596884378) + 0.6 = 1.105905967$$
 $$out_{o1} = \\frac{1}{1 + e^{-1.105905967}} = 0.75136507, \\qquad out_{o2} = 0.772928465$$`,
 example:"نفس فكرة الـ neuron الواحد، بس بنعيدها لكل unit، طبقة بطبقة.",
 mistake:"نسيان الـ bias (0.35 أو 0.6) أو استخدام net بدل out كـ input للطبقة اللي بعدها.",
 linkback:"Forward propagation من p11.",
 q:{text:"net_h2 = w3·i1 + w4·i2 + b1 =",opts:["0.3925","0.3775","0.45","1.1"],correct:0,why:"0.25(0.05) + 0.3(0.1) + 0.35."}},

{id:"p15",title:"مثال شبكة 2-2-2: Backward Pass (w5 لـ w8)",
 idea:"Targets o1 = 0.01، o2 = 0.99. E_o1 = 0.274811083، E_o2 = 0.023560026، E_total = 0.298371109. ∂E/∂w5 = 0.74136507 × 0.186815602 × 0.593269992 = 0.082167041. α = 0.5 ← w5 = 0.35891648، w6 = 0.408666186، w7 = 0.511301270، w8 = 0.561370121.",
 body:`$$E_{o1} = \\tfrac12(0.01 - 0.75136507)^2 = 0.274811083, \\qquad E_{o2} = 0.023560026$$
 $$E_{total} = E_{o1} + E_{o2} = 0.298371109$$
 <h3>Chain rule لـ w5</h3>
 $$\\frac{\\partial E_{total}}{\\partial w_5} = \\frac{\\partial E_{total}}{\\partial out_{o1}}\\cdot\\frac{\\partial out_{o1}}{\\partial net_{o1}}\\cdot\\frac{\\partial net_{o1}}{\\partial w_5}$$
 <table dir="ltr"><tr><th>Piece</th><th>Value</th></tr>
 <tr><td>∂E/∂out_o1 = −(target − out)</td><td>−(0.01 − 0.75136507) = 0.74136507</td></tr>
 <tr><td>∂out/∂net = out(1 − out)</td><td>0.75136507(1 − 0.75136507) = 0.186815602</td></tr>
 <tr><td>∂net/∂w5 = out_h1</td><td>0.593269992</td></tr>
 <tr><td>Product</td><td><strong>0.082167041</strong></td></tr></table>
 $$w_5^+ = w_5 - \\alpha\\,\\frac{\\partial E_{total}}{\\partial w_5} = 0.4 - 0.5(0.082167041) = 0.35891648$$
 <p>بنفس الطريقة: $w_6^+ = 0.408666186$، $w_7^+ = 0.511301270$، $w_8^+ = 0.561370121$.</p>`,
 example:"w5 قلّت لأن o1 كانت أكبر بكتير من الهدف (0.75 مقابل 0.01)، فالشبكة بتقلل الوزن اللي بيكبّرها.",
 mistake:"نسيان إن ∂E/∂out = −(target − out) = out − target. الإشارة مهمة.",
 linkback:"Chain rule من p12 على شبكة.",
 q:{text:"لـ w6 (h2 ← o1)، الحد الأخير ∂net_o1/∂w6 =",opts:["out_h2 = 0.596884378","out_h1","out_o1","1"],correct:0,why:"net_o1 = w5·out_h1 + w6·out_h2 + b2."}},

{id:"p16",title:"مسألة Sheet 4 Q2: Backprop",
 idea:"x = (0.10, 0.20)، w1 = .25، w2 = .35 (h1)، w3 = .30، w4 = .35 (h2)، w5 = .40، w6 = .45، b_h = .35، b_o = .60، target .01، η = 0.1. out_h1 ≈ 0.6094، out_h2 ≈ 0.6106، output ≈ 0.7537، E ≈ 0.2766. w5 ≈ 0.3916، w6 ≈ 0.4416.",
 body:`<p><span class="qt">Given an input vector of {x1=0.10, x2=0.20}, a target output of {0.01}, and learning rate {0.1}: a. Calculate the final output using the sigmoid activation function. b. Compute the total squared error. c. Find the updated weights of w5 and w6.</span></p>
 <h3>الحل (حسابنا)</h3>
 <p><strong>a) Forward</strong></p>
 $$net_{h1} = 0.25(0.1) + 0.35(0.2) + 0.35 = 0.445 \\Rightarrow out_{h1} = 0.6094$$
 $$net_{h2} = 0.30(0.1) + 0.35(0.2) + 0.35 = 0.45 \\Rightarrow out_{h2} = 0.6106$$
 $$net_o = 0.4(0.6094) + 0.45(0.6106) + 0.6 = 1.1186 \\Rightarrow out_o = 0.7537$$
 <p><strong>b) Error</strong>: $E = \\frac12(0.01 - 0.7537)^2 = 0.2766$</p>
 <p><strong>c) Update</strong></p>
 $$\\delta = (out - t)\\cdot out(1 - out) = 0.7437 \\times 0.1856 = 0.1381$$
 $$\\frac{\\partial E}{\\partial w_5} = 0.1381 \\times 0.6094 = 0.0841 \\Rightarrow w_5 = 0.40 - 0.1(0.0841) = 0.3916$$
 $$\\frac{\\partial E}{\\partial w_6} = 0.1381 \\times 0.6106 = 0.0843 \\Rightarrow w_6 = 0.45 - 0.1(0.0843) = 0.4416$$`,
 example:"نفس طريقة p14 و p15 بالظبط، بأرقام تانية و output واحد.",
 mistake:"استخدام α = 0.5 من مثال المحاضرة. هنا η = 0.1.",
 linkback:"p14 (forward) و p15 (backward).",
 q:{text:"في Sheet 4 Q2، ليه w5 و w6 قلّوا؟",opts:["لأن الـ output (0.75) أكبر بكتير من الهدف (0.01)","لأن η سالبة","لأن الـ bias كبير","مقلّوش"],correct:0,why:"gradient موجب ← w − η × موجب."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"What an artificial neural network is",
 idea:"An ANN is inspired by the biological neuron but designed for computation: interconnected nodes (neurons) organised in layers. We need it because traditional models (linear, logistic) have limited capacity and real problems contain complex non-linear patterns.",
 body:`<h3>What is an ANN?</h3>
 <ul><li>Inspired by the <strong>biological neuron</strong> but designed for computation.</li>
 <li>Consists of <strong>interconnected nodes (neurons)</strong> organised in <strong>layers</strong>.</li>
 <li>Widely used in the 80s and early 90s; popularity fell in the late 90s.</li>
 <li>Recent resurgence: <span class="en">state-of-the-art</span> for many applications.</li></ul>
 <h3>Why do we need ANN?</h3>
 <ul><li>Traditional models (linear regression, logistic regression) have <strong>limited capacity</strong>.</li>
 <li>Many real problems need <strong>complex, non-linear patterns</strong>.</li>
 <li>Useful in <span class="en">image recognition</span>, <span class="en">speech processing</span>, <span class="en">medical diagnosis</span>, and more.</li></ul>
 <p>The slide compares the biological neuron (dendrites → cell body → axon) with the artificial one (inputs → weights → Σ → activation → output).</p>`,
 example:"Recognising a face in a photo: no straight line separates \"face\" from \"not face\" in pixel space. You need layers that learn edges, then shapes, then features.",
 mistake:"Thinking ANNs are brand new. The slide says they were popular in the 80s, faded, and came back.",
 linkback:"Logistic regression (Lecture 6) is really a single neuron with a sigmoid. An ANN is many of them in layers.",
 q:{text:"Why do we need ANNs instead of logistic regression, per the slide?",opts:["Traditional models have limited capacity and real problems are non-linear","ANNs are always faster","Logistic regression doesn't work","ANNs need no data"],correct:0,why:"Limited capacity + complex non-linear patterns."}},

{id:"p2",title:"The artificial neuron (perceptron)",
 idea:"A node takes the weighted sum of its inputs plus a bias and passes it through a non-linear activation: z = f(b + Σ xᵢwᵢ). Forward: inputs to ŷ. Backward: the error C = ½(ŷ − y)² flows back to adjust the weights.",
 body:`<p><span class="qt">A given node takes the weighted sum of its inputs plus bias and passes it through a non-linear activation function.</span></p>
 $$z = f\\Big(b + \\sum_{i=1}^{n} x_i w_i\\Big)$$
 <ul><li><strong>n</strong>: number of inputs to the node</li><li><strong>wᵢ</strong>: the weight</li><li><strong>xᵢ</strong>: the input (feature)</li><li><strong>f</strong>: the activation function</li><li><strong>z</strong>: the hypothesis</li></ul>
 <h3>Forward and backward for one neuron</h3>
 <ul><li><strong>Forward</strong>: inputs X1…Xm are multiplied by the weights, summed and passed through f → ŷ (output value), compared with y (actual value) by $C = \\frac12(\\hat y - y)^2$.</li>
 <li><strong>Backward</strong>: the cost C flows back (purple arrows) to adjust W1…Wm.</li></ul>`,
 example:"A judging panel: each member (input) has a weight in the decision, the votes are summed, there is a fixed bias, and a decision rule (activation) says accept or reject.",
 mistake:"Forgetting the bias. The neuron sums Σxw <strong>+ b</strong> before the activation.",
 linkback:"Logistic regression = a neuron with f = sigmoid (Lecture 6).",
 q:{text:"A neuron: x = (1, 2), w = (0.5, 0.5), b = −1, f = identity. z:",opts:["0.5","1.5","−1","2.5"],correct:0,why:"0.5 + 1 − 1."}},

{id:"p3",title:"Why activation functions?",
 idea:"So the perceptron can learn non-linear patterns (images, speech, complex classification), and to keep outputs in a useful range. Examples: tanh, ReLU = max(0, z), sigmoid = 1/(1 + e^(−z)).",
 body:`<ul><li>To let the perceptron learn <strong>non-linear patterns</strong>, essential in real problems (images, speech, complex classification).</li>
 <li>To keep outputs within a <strong>useful range</strong>.</li></ul>
 <table dir="ltr"><tr><th>Function</th><th>g(z)</th><th>Range</th></tr>
 <tr><td>Tanh</td><td>(eᶻ − e⁻ᶻ) / (eᶻ + e⁻ᶻ)</td><td>−1 to 1</td></tr>
 <tr><td>ReLU</td><td>max(0, z)</td><td>0 to ∞</td></tr>
 <tr><td>Sigmoid</td><td>1 / (1 + e⁻ᶻ)</td><td>0 to 1</td></tr></table>`,
 example:"Without activations, any number of layers collapses into one linear layer, like stacking flat lenses: the result is still a flat lens.",
 mistake:"\"ReLU is between 0 and 1.\" No: max(0, z) can be any positive number. The sigmoid is the one between 0 and 1.",
 linkback:"The sigmoid is the same one from Lecture 6.",
 q:{text:"ReLU(−3) and ReLU(2):",opts:["0 and 2","−3 and 2","0 and 1","0.05 and 0.88"],correct:0,why:"max(0, z)."}},

{id:"p4",title:"The single-layer perceptron and its algorithm",
 idea:"SLP: an input layer and an output layer, no hidden layers. Algorithm: initialise w, cycle through the examples several times, predict y' = sgn(wᵀx); if y' ≠ y, w = w + η(y − y')x, otherwise leave it.",
 body:`<p>A <strong>single layer perceptron (SLP)</strong> contains:</p>
 <ul><li>One input layer</li><li>One output layer</li><li>No hidden layers</li></ul>
 <p>The slide draws: inputs → weights → Σ(wᵢxᵢ) + bias → activation (step: 1 if Σwx + b ≥ 0, else 0) → output ŷ.</p>
 <h3>The algorithm</h3>
 <ol><li>Initialise $w \\in R^n$</li>
 <li>Cycle through all examples [multiple times]:
 <ol type="a"><li>Predict: $y' = \\text{sgn}(w^T x)$</li><li>If $y' \\ne y$: <strong>update</strong> $w = w + \\eta(y - y')\\,x$ (η = learning rate)</li></ol></li>
 <li>If $y' = y$, leave the weights unchanged.</li></ol>
 <p>The bias is treated as $w_0$ with $x_0 = 1$.</p>`,
 example:"A teacher adjusting the marking scheme: when a student was misjudged (wrong prediction), shift the weight toward the right answer in proportion to the error; when right, change nothing.",
 mistake:"Updating the weights on every example even when correct. Update only when y' ≠ y.",
 linkback:"The update resembles GD (Lecture 5) but uses the error (y − y') directly.",
 q:{text:"η = 1, y = −1, y' = 1, x = (1, 2, 3). New w = w +",opts:["(−2, −4, −6)","(2, 4, 6)","(0, 0, 0)","(−1, −2, −3)"],correct:0,why:"1 × (−1 − 1) × x = −2x."}},

{id:"p5",title:"The lecture's example: training a perceptron",
 idea:"Data: (1, 3) → 1, (−1, 2) → 1, (−1, −1) → −1, (−2, −3) → −1. F = 1 if Net ≥ 0 else −1, η = 1, w = 0. The only update is at sample 3 → (−2, 2, 2). Epoch 2 is all correct → final (−2, 2, 2).",
 body:`<table dir="ltr"><tr><th>x1</th><th>x2</th><th>Label</th></tr><tr><td>1</td><td>3</td><td>1</td></tr><tr><td>−1</td><td>2</td><td>1</td></tr><tr><td>−1</td><td>−1</td><td>−1</td></tr><tr><td>−2</td><td>−3</td><td>−1</td></tr></table>
 <p>$F(\\text{Net}) = 1$ if Net ≥ 0, −1 if Net &lt; 0. η = 1, w0 = w1 = w2 = 0. Each sample is written (x0 = 1, x1, x2).</p>
 <table dir="ltr"><tr><th>Epoch</th><th>Sample</th><th>w</th><th>Net</th><th>F</th><th>Action</th></tr>
 <tr><td>1</td><td>(1, 1, 3), y = 1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>1</td><td>(1, −1, 2), y = 1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>1</td><td>(1, −1, −1), y = −1</td><td>(0, 0, 0)</td><td>0</td><td>1</td><td><strong>update</strong></td></tr>
 <tr><td>1</td><td>(1, −2, −3), y = −1</td><td>(−2, 2, 2)</td><td>−12</td><td>−1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, 1, 3)</td><td>(−2, 2, 2)</td><td>6</td><td>1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, −1, 2)</td><td>(−2, 2, 2)</td><td>0</td><td>1</td><td>correct</td></tr>
 <tr><td>2</td><td>(1, −1, −1)</td><td>(−2, 2, 2)</td><td>−6</td><td>−1</td><td>correct</td></tr></table>
 <p>The update: $w_0 = 0 + 1(-1-1)(1) = -2$, $w_1 = 0 + 1(-1-1)(-1) = 2$, $w_2 = 0 + 1(-1-1)(-1) = 2$.</p>
 <p><strong>Final weights = (−2, 2, 2)</strong>.</p>`,
 example:"Learning to tell good fruit from bad: the first mistake adjusts your rule, then everything comes out right, so you stop.",
 mistake:"Forgetting x0 = 1 in the Net and the update. w0 is updated by (y − y') × 1.",
 linkback:"The p4 algorithm with numbers.",
 q:{text:"With the final weights (−2, 2, 2), the point (x1, x2) = (2, 1):",opts:["1 (Net = 4)","−1","0","Unknown"],correct:0,why:"−2 + 4 + 2 = 4 ≥ 0."}},

{id:"p6",title:"Sheet 4 Q1: perceptron",
 idea:"Data: (−1, 1) → 1, (−1, −1) → 1, (0, 0) → 0, (1, 0) → 0. w = (0, −1, 1), η = 1, f = 1 if net > 0. Epoch 1: two updates → (0, −2, 0). Epoch 2 all correct. [1, 1]: net = −2 → 0.",
 body:`<p><span class="qt">Assuming initial weights (w0 = 0, w1 = −1, w2 = 1): a. Train a Single Layer Perceptron to find the Final Weights using learning rate = 1, and f(net) = 1 if net > 0, 0 if net ≤ 0. b. Predict the class label for the input [1,1].</span></p>
 <h3>Solution (ours)</h3>
 <table dir="ltr"><tr><th>Ep</th><th>(x1, x2), y</th><th>w before</th><th>net</th><th>y'</th><th>w after</th></tr>
 <tr><td>1</td><td>(−1, 1), 1</td><td>(0, −1, 1)</td><td>2</td><td>1</td><td>no change</td></tr>
 <tr><td>1</td><td>(−1, −1), 1</td><td>(0, −1, 1)</td><td>0</td><td>0</td><td><strong>(1, −2, 0)</strong></td></tr>
 <tr><td>1</td><td>(0, 0), 0</td><td>(1, −2, 0)</td><td>1</td><td>1</td><td><strong>(0, −2, 0)</strong></td></tr>
 <tr><td>1</td><td>(1, 0), 0</td><td>(0, −2, 0)</td><td>−2</td><td>0</td><td>no change</td></tr>
 <tr><td>2</td><td>all four</td><td>(0, −2, 0)</td><td>2, 2, 0, −2</td><td>1, 1, 0, 0</td><td>no change</td></tr></table>
 <p>Second update: y − y' = 1 − 0 = 1 → w + 1·(1, −1, −1) = (1, −2, 0). Third: y − y' = 0 − 1 = −1 → w − (1, 0, 0) = (0, −2, 0).</p>
 <p><strong>a) Final weights = (0, −2, 0)</strong>. <strong>b)</strong> [1, 1]: net = 0 − 2 + 0 = −2 ≤ 0 → <strong>class 0</strong>.</p>`,
 example:"The same method as p5, but here the labels are 0/1 and f gives 1 only if net > 0 (strictly).",
 mistake:"Treating net = 0 as 1. Here the condition is net > 0, so net = 0 → 0 (unlike the lecture's example, which used ≥ 0).",
 linkback:"The algorithm from p4.",
 q:{text:"In Sheet 4 Q1, why was sample (−1, −1) updated in epoch 1?",opts:["net = 0 → y' = 0 but the target is 1","net was negative","Its label is 0","It wasn't"],correct:0,why:"f = 1 only if net > 0."}},

{id:"p7",title:"SLP limitations, and OR / AND / NOT",
 idea:"An SLP cannot model complex relationships or non-linear problems like XOR, hence MLPs. But OR, AND and NOT work with one neuron: OR = g(−10 + 20x1 + 20x2), AND = g(−30 + 20x1 + 20x2), NOT = g(10 − 20x1).",
 body:`<h3>Single layer perceptron limitations</h3>
 <ul><li>Cannot model complex relationships.</li><li>Cannot solve non-linear problems, like <strong>XOR</strong>.</li></ul>
 <p>That's why we need <strong>MLPs (multi-layer perceptrons)</strong> with hidden layers. The slide: A (a line separates) ✓, B (a ring around a cluster) ✗.</p>
 <h3>Logic gates with one neuron (g = sigmoid)</h3>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>OR: g(−10+20x1+20x2)</th><th>AND: g(−30+20x1+20x2)</th></tr>
 <tr><td>0</td><td>0</td><td>g(−10) ≈ 0</td><td>g(−30) ≈ 0</td></tr>
 <tr><td>0</td><td>1</td><td>g(10) ≈ 1</td><td>g(−10) ≈ 0</td></tr>
 <tr><td>1</td><td>0</td><td>g(10) ≈ 1</td><td>g(−10) ≈ 0</td></tr>
 <tr><td>1</td><td>1</td><td>g(30) ≈ 1</td><td>g(10) ≈ 1</td></tr></table>
 <p>NOT x1: $h = g(10 - 20x_1)$: x1 = 0 → g(10) ≈ 1, x1 = 1 → g(−10) ≈ 0. The slide also lists (NOT x1) AND (NOT x2).</p>
 <p><small>The slide's exercise (OR with the perceptron rule, step 1 if Net > 0, η = 1, w = 0): solved by hand (ours), the final weights (w0, w1, w2) are (0, 1, 1) after 4 epochs.</small></p>
 <h3>Practice: ≈ 1 or ≈ 0?</h3><div class="drill" data-drill="gate"></div>`,
 example:"OR is \"you go out if you have money or time\": either is enough. AND is \"you travel if you have money and time\": both are needed.",
 mistake:"Thinking an SLP can't do OR or AND. It can (they are linearly separable). XOR is what it cannot do.",
 linkback:"A linear decision boundary, like Lecture 6 p6.",
 q:{text:"AND network: x1 = 1, x2 = 1 → z =",opts:["10 → ≈ 1","30","−10 → ≈ 0","0"],correct:0,why:"−30 + 20 + 20."}},

{id:"p8",title:"XOR/XNOR and why hidden layers",
 idea:"XNOR = (x1 AND x2) OR ((NOT x1) AND (NOT x2)). No single line separates it, but with a hidden layer: a1 = AND, a2 = (NOT x1) AND (NOT x2), output = a1 OR a2.",
 body:`<p>The \"Why hidden layers?\" slide: each hidden layer learns a feature (texture, colour, shape, size) until the output recognises the fruit.</p>
 <h3>XOR / XNOR</h3>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>XNOR</th></tr><tr><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></table>
 <p>$A \\text{ XNOR } B = (A \\land B) \\lor (\\lnot A \\land \\lnot B)$. Points (0,0) and (1,1) are one class, (0,1) and (1,0) the other: no single line separates them.</p>
 <h3>Putting it together</h3>
 <table dir="ltr"><tr><th>Unit</th><th>Weights (bias, x1, x2)</th><th>Function</th></tr>
 <tr><td>a₁⁽²⁾</td><td>−30, 20, 20</td><td>x1 AND x2</td></tr>
 <tr><td>a₂⁽²⁾</td><td>10, −20, −20</td><td>(NOT x1) AND (NOT x2)</td></tr>
 <tr><td>a₁⁽³⁾ = hθ</td><td>−10, 20, 20 (on a₁, a₂)</td><td>a₁ OR a₂</td></tr></table>
 <table dir="ltr"><tr><th>x1</th><th>x2</th><th>a₁⁽²⁾</th><th>a₂⁽²⁾</th><th>hθ</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr></table>`,
 example:"Deciding \"we go out if both of us are free, or both are busy and we do something at home together\": a compound decision that needs two steps.",
 mistake:"Trying to solve XOR with one perceptron. Impossible; a hidden layer is needed.",
 linkback:"Built from AND, NOT and OR in p7.",
 q:{text:"In the XNOR network, x1 = 0, x2 = 0: a₂⁽²⁾ =",opts:["1 (g(10))","0","−10","0.5"],correct:0,why:"10 − 0 − 0 = 10 → ≈ 1."}},

{id:"p9",title:"ANN architectures",
 idea:"Fully connected: every node connects to every node in the next layer. Input layer + hidden layers + output layer. \"2-layer net\" = 1 hidden. L = number of layers, s_l = units (excluding bias). Binary → 1 output unit; K classes (K ≥ 3) → K output units.",
 body:`<ul><li><span class="qt">Artificial Neural Networks (ANN) are multi-layer fully-connected neural nets.</span> Every node in one layer connects to every node in the next.</li>
 <li>An input layer, one or more hidden layers, and an output layer. To make the network deeper, add hidden layers.</li>
 <li>Anything that isn't the input or output layer is a <strong>hidden layer</strong>.</li></ul>
 <table dir="ltr"><tr><th>Name</th><th>Means</th></tr><tr><td>"2-layer Neural Net"</td><td>1-hidden-layer</td></tr><tr><td>"3-layer Neural Net"</td><td>2-hidden-layer</td></tr></table>
 <p>The \"impacts of hidden layers\" slide: 0 hidden → a linear boundary, 3 hidden → a curved one, 20 hidden → a very complex one.</p>
 <h3>Notation</h3>
 <ul><li>$L$ = total number of layers. $s_l$ = number of units (not counting bias) in layer l. Example: $s_1 = 3, s_2 = 5, s_3 = 5, s_4 = 4$.</li>
 <li><strong>Binary</strong>: y = 0 or 1, <strong>1 output unit</strong> ($s_L = 1$).</li>
 <li><strong>Multi-class (K classes)</strong>: $y \\in R^K$ (e.g. pedestrian [1,0,0,0], car, motorcycle, truck), <strong>K output units</strong>, $s_L = K$, K ≥ 3.</li></ul>
 <h3>Training a network: choosing the architecture</h3>
 <ul><li>Number of input units = dimension of the features $x^{(i)}$.</li><li>Number of output units = number of classes.</li>
 <li>Reasonable default: 1 hidden layer, or if more than one, the same number of units in every hidden layer (usually the more the better).</li></ul>`,
 example:"Classifying images of the 10 digits with 784 pixels: 784 input units, 10 output units, hidden layers in between.",
 mistake:"Counting the input layer when naming. On the slide a \"3-layer net\" is input + 2 hidden + output, with the input not counted.",
 linkback:"One-vs-all (Lecture 6) used K classifiers; here one network has K outputs.",
 q:{text:"Classifying 5 classes from 20 features: input and output units:",opts:["20 and 5","5 and 20","20 and 1","21 and 5"],correct:0,why:"Inputs = features, outputs = classes."}},

{id:"p10",title:"Notation: a, Θ and matrix dimensions",
 idea:"aᵢ⁽ʲ⁾ = activation of unit i in layer j. Θ⁽ʲ⁾ = the weight matrix from layer j to j+1, of size s(j+1) × (s(j) + 1). Example: s1 = 2, s2 = 4 → Θ⁽¹⁾ is 4 × 3.",
 body:`<ul><li>$a_i^{(j)}$ = \"activation\" of unit i in layer j.</li><li>$\\Theta^{(j)}$ = matrix of weights controlling the function mapping from layer j to layer j + 1.</li></ul>
 <p>The slide draws layer 1 ($x_0, x_1, x_2, x_3$) → Θ⁽¹⁾ → layer 2, hidden ($a_0^{(2)}, \\ldots, a_3^{(2)}$) → Θ⁽²⁾ → layer 3, output $h_\\Theta(x)$, with weights such as $\\theta_{30}, \\theta_{32}, \\theta_{33}$.</p>
 $$\\text{size of }\\Theta^{(j)} = s_{j+1} \\times (s_j + 1)$$
 <p>The slide's example: layer 1 has $s_1 = 2$ ($x_1, x_2$), layer 2 has $s_2 = 4$ → $\\Theta^{(1)}$ = 4 × (2 + 1) = <strong>4 × 3</strong>. The +1 is for the bias.</p>`,
 example:"With 3 features and a hidden layer of 5 units, Θ⁽¹⁾ is 5 × 4 = 20 weights (5 of them biases).",
 mistake:"Forgetting the +1 (bias) or swapping the dimensions. Rows = units of the next layer; columns = units of the current layer + 1.",
 linkback:"The bias here is θ0 / x0 = 1 from Lecture 5.",
 q:{text:"s_j = 3, s_(j+1) = 5. The size of Θ⁽ʲ⁾:",opts:["5 × 4","5 × 3","4 × 5","3 × 5"],correct:0,why:"s(j+1) × (s(j) + 1)."}},

{id:"p11",title:"Forward propagation and the learning steps",
 idea:"Forward: z = Θa (with bias), a = g(z), layer by layer up to hθ(x). Learning in 4 steps: forward → loss (e.g. L = ½(y − ŷ)²) → backward (gradients by the chain rule) → update W = W − α ∂L/∂W.",
 body:`<p>For each sample $(x^{(i)}, y^{(i)})$, compute layer by layer. One unit, for example:</p>
 $$z_2^{(2)} = \\theta_{20}^{(1)}x_0 + \\theta_{21}^{(1)}x_1 + \\theta_{22}^{(1)}x_2, \\qquad a_2^{(2)} = g(z_2^{(2)}) = \\frac{1}{1 + e^{-z_2^{(2)}}}$$
 <p>with $x_0 = a_0^{(2)} = a_0^{(3)} = 1$ (bias units).</p>
 <h3>The learning process</h3>
 <ol><li><strong>Forward propagation</strong>: compute the output with the current weights.</li>
 <li><strong>Compute loss</strong>: e.g. MSE: $L = \\frac12(y - \\hat y)^2$.</li>
 <li><strong>Backward propagation</strong>: gradients of the loss w.r.t. the weights by the <strong>chain rule</strong>.</li>
 <li><strong>Weight update</strong>: $W = W - \\alpha\\,\\frac{\\partial L}{\\partial W}$.</li></ol>
 <p>Backpropagation optimises the weights by minimising the error.</p>`,
 example:"A production line: raw material (input) passes through stations (layers), each working on the previous station's output, until the final product (output).",
 mistake:"Forgetting the bias unit (= 1) in each layer when computing z.",
 linkback:"The same GD as Lecture 5, with gradients computed by backprop.",
 q:{text:"Order of the learning steps:",opts:["Forward → Loss → Backward → Update","Backward → Forward → Update → Loss","Update → Forward → Loss → Backward","Loss → Update → Forward → Backward"],correct:0,why:"As on the slide."}},

{id:"p12",title:"Backpropagation and the chain rule",
 idea:"Backprop sends the error back from the output to the input. For one neuron: ∂L/∂W = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂W = (ŷ − y) · ŷ(1 − ŷ) · xᵢ.",
 body:`<ul><li>A training algorithm that adjusts weights based on errors.</li><li>It propagates the error <strong>backward</strong> from the output layer to the input layer.</li><li>It minimises the loss with gradient descent.</li></ul>
 <h3>The chain rule</h3>
 <p>The gradient flows back through the layers; the chain rule computes the partial derivatives for each weight, and the gradient says how much each weight contributed to the error.</p>
 $$\\frac{\\partial L}{\\partial W} = \\frac{\\partial L}{\\partial \\hat y}\\cdot\\frac{\\partial \\hat y}{\\partial z}\\cdot\\frac{\\partial z}{\\partial W}$$
 <table dir="ltr"><tr><th>Piece</th><th>From</th><th>Derivative</th></tr>
 <tr><td>1</td><td>L = ½(y − ŷ)²</td><td>∂L/∂ŷ = ŷ − y</td></tr>
 <tr><td>2</td><td>ŷ = 1/(1 + e⁻ᶻ)</td><td>∂ŷ/∂z = ŷ(1 − ŷ)</td></tr>
 <tr><td>3</td><td>z = Σ Wᵢxᵢ + b</td><td>∂z/∂W = xᵢ</td></tr></table>`,
 example:"If the final product is faulty, you go back and ask each station how much it contributed to the fault, and each is adjusted by its share.",
 mistake:"Forgetting the sigmoid derivative ŷ(1 − ŷ). All three terms must be multiplied.",
 linkback:"Step 3 of p11.",
 q:{text:"ŷ = 0.5. ∂ŷ/∂z for the sigmoid:",opts:["0.25","0.5","1","0"],correct:0,why:"0.5 × 0.5."}},

{id:"p13",title:"Example: backprop on one neuron",
 idea:"x = (2, 3), W = (0.5, −0.4), b = 1, y = 1, α = 0.1. z = 0.8, ŷ ≈ 0.69, L = 0.0484. ∂L/∂ŷ = −0.31, ∂ŷ/∂z = 0.2139. ∂L/∂W1 = −0.1326, ∂L/∂W2 = −0.1989. W1 = 0.51326, W2 = −0.38011.",
 body:`<h3>Step 1: forward</h3>
 $$z = (0.5)(2) + (-0.4)(3) + 1 = 0.8, \\qquad \\hat y = \\frac{1}{1 + e^{-0.8}} \\approx 0.69$$
 <h3>Step 2: error</h3>
 $$L = \\tfrac12(1 - 0.69)^2 = 0.0484$$
 <h3>Step 3: gradients</h3>
 $$\\frac{\\partial L}{\\partial \\hat y} = 0.69 - 1 = -0.31, \\qquad \\frac{\\partial \\hat y}{\\partial z} = 0.69(1 - 0.69) = 0.2139$$
 $$\\frac{\\partial L}{\\partial W_1} = (-0.31)(0.2139)(2) = -0.1326, \\qquad \\frac{\\partial L}{\\partial W_2} = (-0.31)(0.2139)(3) = -0.1989$$
 <h3>Step 4: update</h3>
 $$W_1 = 0.5 - 0.1(-0.1326) = 0.51326, \\qquad W_2 = -0.4 - 0.1(-0.1989) = -0.38011$$
 <p><small>Note: the slide's L = 0.0484; ½ × 0.0961 ≈ 0.048 (rounded).</small></p>`,
 example:"The prediction (0.69) is below the target (1), so the gradient is negative and the weights increase, making z larger and ŷ closer to 1.",
 mistake:"The update's sign: W − α × (negative) = an increase. Subtract wrongly and the weights move the wrong way.",
 linkback:"The chain rule from p12 with numbers.",
 q:{text:"In the example, if x1 were 4 instead of 2, ∂L/∂W1 would be:",opts:["−0.2652","−0.1326","−0.0663","0.2652"],correct:0,why:"−0.31 × 0.2139 × 4."}},

{id:"p14",title:"A 2-2-2 network: forward pass",
 idea:"i1 = .05, i2 = .10, w1-w4 = .15, .20, .25, .30, b1 = .35, w5-w8 = .40, .45, .50, .55, b2 = .60. net_h1 = 0.3775 → out_h1 = 0.593269992, out_h2 = 0.596884378. net_o1 = 1.105905967 → out_o1 = 0.75136507, out_o2 = 0.772928465.",
 body:`<figure class="fig">${SVG_MAZUR}<figcaption>The slide's network (w1: i1→h1, w2: i2→h1, w3: i1→h2, w4: i2→h2, and w5…w8 in the same order to the outputs).</figcaption></figure>
 $$net_{h1} = w_1 i_1 + w_2 i_2 + b_1 = 0.15(0.05) + 0.2(0.1) + 0.35 = 0.3775$$
 $$out_{h1} = \\frac{1}{1 + e^{-0.3775}} = 0.593269992, \\qquad out_{h2} = 0.596884378$$
 $$net_{o1} = w_5\\,out_{h1} + w_6\\,out_{h2} + b_2 = 0.4(0.593269992) + 0.45(0.596884378) + 0.6 = 1.105905967$$
 $$out_{o1} = \\frac{1}{1 + e^{-1.105905967}} = 0.75136507, \\qquad out_{o2} = 0.772928465$$`,
 example:"The same idea as one neuron, repeated for every unit, layer by layer.",
 mistake:"Forgetting the bias (0.35 or 0.6), or feeding net instead of out into the next layer.",
 linkback:"Forward propagation from p11.",
 q:{text:"net_h2 = w3·i1 + w4·i2 + b1 =",opts:["0.3925","0.3775","0.45","1.1"],correct:0,why:"0.25(0.05) + 0.3(0.1) + 0.35."}},

{id:"p15",title:"A 2-2-2 network: backward pass (w5 to w8)",
 idea:"Targets o1 = 0.01, o2 = 0.99. E_o1 = 0.274811083, E_o2 = 0.023560026, E_total = 0.298371109. ∂E/∂w5 = 0.74136507 × 0.186815602 × 0.593269992 = 0.082167041. α = 0.5 → w5 = 0.35891648, w6 = 0.408666186, w7 = 0.511301270, w8 = 0.561370121.",
 body:`$$E_{o1} = \\tfrac12(0.01 - 0.75136507)^2 = 0.274811083, \\qquad E_{o2} = 0.023560026$$
 $$E_{total} = E_{o1} + E_{o2} = 0.298371109$$
 <h3>The chain rule for w5</h3>
 $$\\frac{\\partial E_{total}}{\\partial w_5} = \\frac{\\partial E_{total}}{\\partial out_{o1}}\\cdot\\frac{\\partial out_{o1}}{\\partial net_{o1}}\\cdot\\frac{\\partial net_{o1}}{\\partial w_5}$$
 <table dir="ltr"><tr><th>Piece</th><th>Value</th></tr>
 <tr><td>∂E/∂out_o1 = −(target − out)</td><td>−(0.01 − 0.75136507) = 0.74136507</td></tr>
 <tr><td>∂out/∂net = out(1 − out)</td><td>0.75136507(1 − 0.75136507) = 0.186815602</td></tr>
 <tr><td>∂net/∂w5 = out_h1</td><td>0.593269992</td></tr>
 <tr><td>Product</td><td><strong>0.082167041</strong></td></tr></table>
 $$w_5^+ = w_5 - \\alpha\\,\\frac{\\partial E_{total}}{\\partial w_5} = 0.4 - 0.5(0.082167041) = 0.35891648$$
 <p>Likewise: $w_6^+ = 0.408666186$, $w_7^+ = 0.511301270$, $w_8^+ = 0.561370121$.</p>`,
 example:"w5 decreased because o1 was far above its target (0.75 vs 0.01), so the network reduces the weight that pushes it up.",
 mistake:"Forgetting that ∂E/∂out = −(target − out) = out − target. The sign matters.",
 linkback:"The chain rule of p12 on a network.",
 q:{text:"For w6 (h2 → o1), the last term ∂net_o1/∂w6 =",opts:["out_h2 = 0.596884378","out_h1","out_o1","1"],correct:0,why:"net_o1 = w5·out_h1 + w6·out_h2 + b2."}},

{id:"p16",title:"Sheet 4 Q2: backpropagation",
 idea:"x = (0.10, 0.20), w1 = .25, w2 = .35 (h1), w3 = .30, w4 = .35 (h2), w5 = .40, w6 = .45, b_h = .35, b_o = .60, target .01, η = 0.1. out_h1 ≈ 0.6094, out_h2 ≈ 0.6106, output ≈ 0.7537, E ≈ 0.2766. w5 ≈ 0.3916, w6 ≈ 0.4416.",
 body:`<p><span class="qt">Given an input vector of {x1=0.10, x2=0.20}, a target output of {0.01}, and learning rate {0.1}: a. Calculate the final output using the sigmoid activation function. b. Compute the total squared error. c. Find the updated weights of w5 and w6.</span></p>
 <h3>Solution (ours)</h3>
 <p><strong>a) Forward</strong></p>
 $$net_{h1} = 0.25(0.1) + 0.35(0.2) + 0.35 = 0.445 \\Rightarrow out_{h1} = 0.6094$$
 $$net_{h2} = 0.30(0.1) + 0.35(0.2) + 0.35 = 0.45 \\Rightarrow out_{h2} = 0.6106$$
 $$net_o = 0.4(0.6094) + 0.45(0.6106) + 0.6 = 1.1186 \\Rightarrow out_o = 0.7537$$
 <p><strong>b) Error</strong>: $E = \\frac12(0.01 - 0.7537)^2 = 0.2766$</p>
 <p><strong>c) Update</strong></p>
 $$\\delta = (out - t)\\cdot out(1 - out) = 0.7437 \\times 0.1856 = 0.1381$$
 $$\\frac{\\partial E}{\\partial w_5} = 0.1381 \\times 0.6094 = 0.0841 \\Rightarrow w_5 = 0.40 - 0.1(0.0841) = 0.3916$$
 $$\\frac{\\partial E}{\\partial w_6} = 0.1381 \\times 0.6106 = 0.0843 \\Rightarrow w_6 = 0.45 - 0.1(0.0843) = 0.4416$$`,
 example:"Exactly the p14 and p15 method with other numbers and a single output.",
 mistake:"Using α = 0.5 from the lecture example. Here η = 0.1.",
 linkback:"p14 (forward) and p15 (backward).",
 q:{text:"In Sheet 4 Q2, why did w5 and w6 decrease?",opts:["The output (0.75) is far above the target (0.01)","η is negative","The bias is large","They didn't"],correct:0,why:"Positive gradient → w − η × positive."}}
];

const LECTURE={
key:"machine-learning/07",
title:"Machine Learning - Lecture 7",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:7,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 7",
     sub:"Artificial Neural Networks · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 7: Artificial Neural Network</span>، ومسائل <span class="en">Sheet 4 Q2, Q3</span>.'},
 en:{title:"Machine Learning · Lecture 7",
     sub:"Artificial neural networks · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 7: Artificial Neural Network</span> slides, plus <span class="en">Sheet 4 Q1 and Q2</span>.'}
},
parts:{ar:AR,en:EN},
drills:{
 gate:{choices:[{v:"1",label:"≈ 1"},{v:"0",label:"≈ 0"}],
  ar:[{t:"OR (0, 0): g(−10)",a:"0",why:"−10."},{t:"OR (1, 0): g(10)",a:"1",why:"10."},{t:"AND (1, 0): g(−10)",a:"0",why:"−30 + 20."},{t:"AND (1, 1): g(10)",a:"1",why:"−30 + 40."},{t:"NOT x1 = 0: g(10)",a:"1",why:"10 − 0."},{t:"NOT x1 = 1: g(−10)",a:"0",why:"10 − 20."}],
  en:[{t:"OR (0, 0): g(−10)",a:"0",why:"−10."},{t:"OR (1, 0): g(10)",a:"1",why:"10."},{t:"AND (1, 0): g(−10)",a:"0",why:"−30 + 20."},{t:"AND (1, 1): g(10)",a:"1",why:"−30 + 40."},{t:"NOT x1 = 0: g(10)",a:"1",why:"10 − 0."},{t:"NOT x1 = 1: g(−10)",a:"0",why:"10 − 20."}]}
},
final:{
ar:[
 {text:"الـ neuron بيحسب:",opts:["f(b + Σ xᵢwᵢ)","Σ xᵢ","max(x)","b × Σ w"],correct:0,part:"p2",why:"weighted sum + bias ← activation."},
 {text:"ليه activation functions؟",opts:["لتعلم non-linear patterns وحصر الـ outputs في range مفيد","لتسريع الكود","لتقليل الـ features","مش ضرورية"],correct:0,part:"p3",why:"السببين في السلايد."},
 {text:"Single Layer Perceptron فيه:",opts:["input و output، من غير hidden","hidden layers كتير","output بس","input بس"],correct:0,part:"p4",why:"No hidden layers."},
 {text:"Perceptron update لما y' ≠ y:",opts:["w = w + η(y − y')x","w = w − ηx","w = 0","w = w + η"],correct:0,part:"p4",why:"من الخوارزمية."},
 {text:"المثال في المحاضرة: الـ final weights:",opts:["(−2, 2, 2)","(0, 0, 0)","(2, −2, −2)","(−1, 1, 1)"],correct:0,part:"p5",why:"تحديث واحد في العينة 3."},
 {text:"Sheet 4 Q1: الـ final weights:",opts:["(0, −2, 0)","(0, −1, 1)","(1, −2, 0)","(−2, 2, 2)"],correct:0,part:"p6",why:"تحديثين في epoch 1."},
 {text:"SLP مبيعرفش يحل:",opts:["XOR","OR","AND","NOT"],correct:0,part:"p7",why:"non-linear."},
 {text:"OR = g(−10 + 20x1 + 20x2). (0, 1) ←",opts:["g(10) ≈ 1","g(−10) ≈ 0","g(30)","g(0) = 0.5"],correct:0,part:"p7",why:"−10 + 20."},
 {text:"XNOR =",opts:["(x1 AND x2) OR (NOT x1 AND NOT x2)","x1 OR x2","NOT (x1 AND x2)","x1 AND NOT x2"],correct:0,part:"p8",why:"من السلايد."},
 {text:"\"3-layer Neural Net\" =",opts:["2 hidden layers","3 hidden layers","1 hidden layer","مفيش hidden"],correct:0,part:"p9",why:"الـ input مش بيتعد."},
 {text:"Multi-class بـ K = 4: الـ output units:",opts:["4","1","2","3"],correct:0,part:"p9",why:"K output units."},
 {text:"s1 = 2، s2 = 4. أبعاد Θ⁽¹⁾:",opts:["4 × 3","4 × 2","3 × 4","2 × 4"],correct:0,part:"p10",why:"s2 × (s1 + 1)."},
 {text:"∂ŷ/∂z للـ sigmoid:",opts:["ŷ(1 − ŷ)","ŷ − y","xᵢ","1 − ŷ²"],correct:0,part:"p12",why:"مشتقة الـ sigmoid."},
 {text:"المثال (x = 2, 3): W1 الجديدة:",opts:["0.51326","0.48674","0.5","0.6326"],correct:0,part:"p13",why:"0.5 − 0.1(−0.1326)."},
 {text:"شبكة 2-2-2: w5 الجديدة بـ α = 0.5:",opts:["0.35891648","0.44108352","0.4","0.082167041"],correct:0,part:"p15",why:"0.4 − 0.5 × 0.082167041."}],
en:[
 {text:"A neuron computes:",opts:["f(b + Σ xᵢwᵢ)","Σ xᵢ","max(x)","b × Σ w"],correct:0,part:"p2",why:"Weighted sum + bias → activation."},
 {text:"Why activation functions?",opts:["To learn non-linear patterns and keep outputs in a useful range","To speed up code","To reduce features","They aren't needed"],correct:0,part:"p3",why:"The two reasons on the slide."},
 {text:"A single layer perceptron has:",opts:["Input and output, no hidden layer","Many hidden layers","Only an output","Only an input"],correct:0,part:"p4",why:"No hidden layers."},
 {text:"Perceptron update when y' ≠ y:",opts:["w = w + η(y − y')x","w = w − ηx","w = 0","w = w + η"],correct:0,part:"p4",why:"From the algorithm."},
 {text:"The lecture example's final weights:",opts:["(−2, 2, 2)","(0, 0, 0)","(2, −2, −2)","(−1, 1, 1)"],correct:0,part:"p5",why:"One update at sample 3."},
 {text:"Sheet 4 Q1 final weights:",opts:["(0, −2, 0)","(0, −1, 1)","(1, −2, 0)","(−2, 2, 2)"],correct:0,part:"p6",why:"Two updates in epoch 1."},
 {text:"An SLP cannot solve:",opts:["XOR","OR","AND","NOT"],correct:0,part:"p7",why:"Non-linear."},
 {text:"OR = g(−10 + 20x1 + 20x2). (0, 1) →",opts:["g(10) ≈ 1","g(−10) ≈ 0","g(30)","g(0) = 0.5"],correct:0,part:"p7",why:"−10 + 20."},
 {text:"XNOR =",opts:["(x1 AND x2) OR (NOT x1 AND NOT x2)","x1 OR x2","NOT (x1 AND x2)","x1 AND NOT x2"],correct:0,part:"p8",why:"From the slide."},
 {text:"A \"3-layer neural net\" =",opts:["2 hidden layers","3 hidden layers","1 hidden layer","No hidden layer"],correct:0,part:"p9",why:"The input is not counted."},
 {text:"Multi-class with K = 4: output units:",opts:["4","1","2","3"],correct:0,part:"p9",why:"K output units."},
 {text:"s1 = 2, s2 = 4. Size of Θ⁽¹⁾:",opts:["4 × 3","4 × 2","3 × 4","2 × 4"],correct:0,part:"p10",why:"s2 × (s1 + 1)."},
 {text:"∂ŷ/∂z for the sigmoid:",opts:["ŷ(1 − ŷ)","ŷ − y","xᵢ","1 − ŷ²"],correct:0,part:"p12",why:"The sigmoid derivative."},
 {text:"Example (x = 2, 3): the new W1:",opts:["0.51326","0.48674","0.5","0.6326"],correct:0,part:"p13",why:"0.5 − 0.1(−0.1326)."},
 {text:"2-2-2 network: new w5 with α = 0.5:",opts:["0.35891648","0.44108352","0.4","0.082167041"],correct:0,part:"p15",why:"0.4 − 0.5 × 0.082167041."}]
},
keyPoints:{
ar:[
 "Neuron: z = f(b + Σ xᵢwᵢ). Activations: tanh، ReLU = max(0, z)، sigmoid. السبب: non-linearity + range مفيد.",
 "SLP: input + output، مفيش hidden. Update لما y' ≠ y: w = w + η(y − y')x (x0 = 1).",
 "مثال المحاضرة ← (−2, 2, 2). Sheet 4 Q1 ← (0, −2, 0) و [1, 1] ← 0.",
 "SLP بيعمل OR (−10, 20, 20)، AND (−30, 20, 20)، NOT (10, −20)، لكن مش XOR ← hidden layer (XNOR = AND OR (NOT AND NOT)).",
 "Architecture: fully connected؛ \"2-layer\" = 1 hidden. Inputs = features، outputs = classes (binary 1). Θ⁽ʲ⁾ = s(j+1) × (s(j) + 1).",
 "Learning: Forward ← Loss ½(y − ŷ)² ← Backward (chain rule) ← W −= α ∂L/∂W.",
 "∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · x. مثال: W1 0.51326، W2 −0.38011. 2-2-2: w5 0.35891648.",
 "Sheet 4 Q2: out ≈ 0.7537، E ≈ 0.2766، w5 ≈ 0.3916، w6 ≈ 0.4416."],
en:[
 "Neuron: z = f(b + Σ xᵢwᵢ). Activations: tanh, ReLU = max(0, z), sigmoid. Why: non-linearity + a useful range.",
 "SLP: input + output, no hidden. Update when y' ≠ y: w = w + η(y − y')x (x0 = 1).",
 "Lecture example → (−2, 2, 2). Sheet 4 Q1 → (0, −2, 0) and [1, 1] → 0.",
 "An SLP does OR (−10, 20, 20), AND (−30, 20, 20), NOT (10, −20), but not XOR → hidden layer (XNOR = AND OR (NOT AND NOT)).",
 "Architecture: fully connected; \"2-layer\" = 1 hidden. Inputs = features, outputs = classes (binary 1). Θ⁽ʲ⁾ = s(j+1) × (s(j) + 1).",
 "Learning: forward → loss ½(y − ŷ)² → backward (chain rule) → W −= α ∂L/∂W.",
 "∂L/∂W = (ŷ − y) · ŷ(1 − ŷ) · x. Example: W1 0.51326, W2 −0.38011. 2-2-2: w5 0.35891648.",
 "Sheet 4 Q2: out ≈ 0.7537, E ≈ 0.2766, w5 ≈ 0.3916, w6 ≈ 0.4416."]
},
glossary:[
 ["ANN","شبكة neurons متوصلة في layers","Network of connected neurons in layers"],
 ["Perceptron / neuron","f(b + Σ xw)","f(b + Σ xw)"],
 ["Bias","ثابت بيتضاف قبل الـ activation","Constant added before the activation"],
 ["Activation function","non-linearity (tanh، ReLU، sigmoid)","Non-linearity (tanh, ReLU, sigmoid)"],
 ["ReLU","max(0, z)","max(0, z)"],
 ["Single layer perceptron","input + output، مفيش hidden","Input + output, no hidden"],
 ["Learning rate η","حجم التعديل","Update size"],
 ["XOR / XNOR","مش linearly separable","Not linearly separable"],
 ["MLP","Multi-layer perceptron بـ hidden layers","Multi-layer perceptron with hidden layers"],
 ["Hidden layer","أي layer مش input ولا output","Any layer that is neither input nor output"],
 ["Fully connected","كل node متوصلة بكل node في اللي بعدها","Every node connects to every node in the next layer"],
 ["Θ⁽ʲ⁾","weights من layer j لـ j+1، s(j+1) × (s(j) + 1)","Weights from layer j to j+1, s(j+1) × (s(j) + 1)"],
 ["Forward propagation","حساب الـ output طبقة بطبقة","Computing the output layer by layer"],
 ["Backpropagation","رجوع الـ error لحساب الـ gradients","Sending the error back to get gradients"],
 ["Chain rule","∂L/∂W = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂W","∂L/∂W = ∂L/∂ŷ · ∂ŷ/∂z · ∂z/∂W"]
],
tables:[
 {title:{ar:"معادلات الـ backprop لـ neuron بـ sigmoid",en:"Backprop for a sigmoid neuron"},head:{ar:["الحد","القيمة"],en:["Term","Value"]},en:[0,1],
  rows:[["∂L/∂ŷ","ŷ − y"],["∂ŷ/∂z","ŷ(1 − ŷ)"],["∂z/∂W","x (or out of the previous layer)"],["Update","W = W − α · (product)"]]}
]
};
