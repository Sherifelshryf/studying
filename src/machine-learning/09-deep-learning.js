/* Machine Learning · Lecture 9 · Introduction to Deep Learning (CNN) (Fall 2025)
   Source: "Lec 9 - Introduction to Deep learning.pdf" (57 slides) + Sheet 4 (Q3, Q4). */

const M=(rows,cls="")=>`<table dir="ltr" class="mat ${cls}">${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const X6=[[1,0,0,0,0,1],[0,1,0,0,1,0],[0,0,1,1,0,0],[1,0,0,0,1,0],[0,1,0,0,1,0],[0,0,1,0,1,0]];
const F1=[[1,-1,-1],[-1,1,-1],[-1,-1,1]], F2=[[-1,1,-1],[-1,1,-1],[-1,1,-1]];
const FM1=[[3,-1,-3,-1],[-3,1,0,-3],[-3,-3,0,1],[3,-2,-2,-1]], FM2=[[-1,-1,-1,-1],[-1,-1,-2,1],[-1,-1,-2,1],[-1,0,-4,3]];
const IMG5=[[1,2,1,0,0],[0,1,0,0,1],[1,2,2,1,1],[0,0,1,1,0],[0,1,0,0,1]], KV=[[1,0,-1],[1,0,-1],[1,0,-1]], OUT5=[[-1,4,1],[-2,1,1],[-2,1,1]];
const P4=[[4,3,2,1],[2,5,4,6],[1,2,2,3],[3,4,1,2]];
const POOL=[[1,3,5,3],[6,2,0,8],[4,6,1,4],[2,8,0,3]];
const ROW=(...items)=>`<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;direction:ltr">${items.join("")}</div>`;
const CAP=(t,m)=>`<div style="text-align:center"><div style="font-size:.85em;opacity:.8">${t}</div>${m}</div>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"يعني إيه Deep Learning؟",
 idea:"DL = subset من ML بيستخدم neural networks بـ layers كتير (deep neural networks) عشان يتعلم patterns لوحده من داتا كبيرة. الطبقات بتعمل feature identification و processing على مراحل زي المخ. ممتاز مع الصور والكلام والفيديو والنصوص.",
 body:`<ul><li><span class="qt">Deep Learning (DL) is a subset of Machine Learning (ML) that uses neural networks with many layers (called deep neural networks) to automatically learn patterns from large amounts of data.</span></li>
 <li>الطبقات اللي بين الـ input والـ output بتعمل <strong>feature identification and processing</strong> على مراحل، زي ما المخ بيعمل.</li>
 <li>بيشتغل كويس جداً مع <strong>images، speech، video، text</strong>.</li>
 <li>نجح في: <span class="en">Computer vision</span>، <span class="en">Natural language processing</span>، <span class="en">Speech recognition</span>، <span class="en">Recommendation systems</span>.</li></ul>`,
 example:"تطبيق الصور في الموبايل اللي بيعرف وشوش صحابك ويجمّع صورهم: deep learning.",
 mistake:"افتكار إن DL حاجة منفصلة عن ML. هو جوه ML (زي الدواير في Lecture 1).",
 linkback:"Lecture 1: DL ⊂ ML ⊂ AI، والفرق إن الشبكة بتطلّع الـ features لوحدها. Lecture 7: الـ ANN اللي هي أساسه.",
 q:{text:"\"Deep\" في Deep Learning معناها:",opts:["Neural networks بـ layers كتير","داتا قليلة","Algorithm واحد بسيط","Supervised بس"],correct:0,why:"many layers."}},

{id:"p2",title:"أنواع الـ Neural Networks",
 idea:"Feed Forward (أبسط، اتجاه واحد)، CNN (grid data زي الصور)، RNN (sequential data، loops، LSTM و GRU بيحلوا vanishing gradient)، GANs (generator ضد discriminator)، Autoencoders (unsupervised، ضغط وإعادة بناء)، Transformers (self-attention، GPT و BERT).",
 body:`<table><tr><th>Type</th><th>الفكرة</th><th>بيستخدم في</th></tr>
 <tr><td><span class="en">Feed Forward NN</span></td><td>أبسط ANN، الداتا ماشية في اتجاه واحد من input لـ output</td><td>basic classification</td></tr>
 <tr><td><span class="en">Convolutional NN</span></td><td>متخصص في <strong>grid-like data</strong> زي الصور، convolutional layers بتلقط spatial hierarchies</td><td>computer vision</td></tr>
 <tr><td><span class="en">Recurrent NN</span></td><td><strong>sequential data</strong> (time series، لغة)، فيه loops بتحفظ معلومات مع الوقت. LSTMs و GRUs بيحلوا الـ vanishing gradient</td><td>language modeling، speech recognition</td></tr>
 <tr><td><span class="en">GANs</span></td><td>شبكتين (<strong>generator</strong> و <strong>discriminator</strong>) بيتنافسوا عشان يعملوا داتا واقعية</td><td>image generation، style transfer، data augmentation</td></tr>
 <tr><td><span class="en">Autoencoders</span></td><td><strong>unsupervised</strong>، بيضغطوا الـ input لـ latent representation ويعيدوا بناءه</td><td>dimensionality reduction، anomaly detection</td></tr>
 <tr><td><span class="en">Transformers</span></td><td><strong>self-attention</strong>، أساس NLP الحديث</td><td>translation، text generation، sentiment (GPT، BERT)</td></tr></table>
 <h3>درّب نفسك: أنهي نوع؟</h3><div class="drill" data-drill="nn"></div>`,
 example:"ترجمة جوجل: Transformers. فلتر الوشوش في سناب: CNN. اقتراح الكلمة الجاية في الكيبورد زمان: RNN. صور وشوش ناس مش موجودين: GAN.",
 mistake:"الخلط بين RNN و CNN: RNN للـ sequences (نص، وقت)، CNN للـ grids (صور).",
 linkback:"الـ Feed Forward هو الـ ANN من Lecture 7.",
 q:{text:"شبكة فيها generator و discriminator:",opts:["GAN","Autoencoder","RNN","Transformer"],correct:0,why:"بيتنافسوا."}},

{id:"p3",title:"مميزات Deep Learning",
 idea:"High accuracy (state-of-the-art)، Automated feature engineering، Scalability (داتا ضخمة)، Flexibility (صور ونصوص وكلام).",
 body:`<ol><li><strong>High accuracy</strong>: state-of-the-art في image recognition و NLP.</li>
 <li><strong>Automated feature engineering</strong>: بيكتشف الـ features المهمة لوحده من غير manual feature engineering.</li>
 <li><strong>Scalability</strong>: بيتعامل مع datasets كبيرة ومعقدة، وبيتعلم من كميات ضخمة.</li>
 <li><strong>Flexibility</strong>: ينفع لمهام كتير وأنواع داتا كتير (images، text، speech).</li></ol>`,
 example:"زمان عشان تعرف عربية في صورة كنت تكتب كود يدوّر على عجل وشبابيك. DL بيتعلمهم لوحده.",
 mistake:"افتكار إن automated feature engineering معناها مش محتاج داتا. بالعكس، محتاج داتا كتير عشان يتعلمها.",
 linkback:"عكس Lab 1 و Lecture 2 اللي كنا فيهم بنجهز الـ features بإيدنا.",
 q:{text:"أنهي ميزة معناها \"مش لازم تصمم الـ features بإيدك\"؟",opts:["Automated feature engineering","Scalability","Flexibility","High accuracy"],correct:0,why:"بيتعلمها من الداتا."}},

{id:"p4",title:"الصور أرقام، وليه مش Hand-engineered Features",
 idea:"الكمبيوتر بيشوف الصورة matrix أرقام [0, 255] (RGB 1080 × 1080 × 3). المهمة: regression (رقم) أو classification (label). الـ features اليدوية (أنف، عجل، شبابيك) مكلفة ومش scalable، فعايزين نتعلم hierarchy من الـ features من الداتا.",
 body:`<ul><li><span class="qt">What the computer understands → An image is just a matrix of numbers [0,255]!</span> مثلاً <strong>1080 × 1080 × 3</strong> لصورة RGB.</li>
 <li><strong>Regression</strong>: نتنبأ بقيمة مستمرة. <strong>Classification</strong>: نتنبأ بـ class label.</li></ul>
 <h3>High-level feature detection</h3>
 <p>لكل category features مميزة: وش (Nose، Eyes، Mouth)، عربية (Wheels، License Plate، Headlights)، بيت (Door، Windows، Steps).</p>
 <p><span class="qt">Hand engineered features are time consuming, and not scalable in practice.</span> هل نقدر نتعلم <strong>hierarchy of features</strong> من الداتا مباشرة؟ ← CNN.</p>`,
 example:"صورة 100 × 100 أبيض وأسود = 10,000 رقم. ملون = 30,000 رقم.",
 mistake:"افتكار إن الـ 3 في 1080 × 1080 × 3 عدد الصور. ده عدد الـ channels (R، G، B).",
 linkback:"Regression و classification من Lecture 1، بس الـ input دلوقتي صورة.",
 q:{text:"صورة RGB 64 × 64. عدد الأرقام:",opts:["12,288","4,096","192","64"],correct:0,why:"64 × 64 × 3."}},

{id:"p5",title:"ليه CNN للصور؟",
 idea:"3 properties: (1) بعض الـ patterns أصغر من الصورة، فالـ neuron مش محتاج يشوف الصورة كلها. (2) نفس الـ pattern ممكن يظهر في أماكن مختلفة. (3) الـ subsampling مش بيغيّر الـ object. الـ CNN = feature extraction (conv + pooling) ثم classification (FC).",
 body:`<table><tr><th>Property</th><th>المعنى</th><th>بيؤدي لـ</th></tr>
 <tr><td>1</td><td>بعض الـ patterns أصغر من الصورة كلها؛ الـ neuron مش محتاج يشوف الصورة كلها عشان يلاقي الـ pattern</td><td>filter صغير، parameters أقل</td></tr>
 <tr><td>2</td><td>نفس الـ pattern ممكن يظهر في مناطق مختلفة</td><td>نفس الـ filter بيتحرك على الصورة كلها</td></tr>
 <tr><td>3</td><td>Subsampling للبيكسلات مش بيغيّر الـ object</td><td>Pooling</td></tr></table>
 <p><strong>The whole CNN</strong>: (Convolution ← Max pooling) تتكرر للـ feature extraction، وبعدين Flatten ← Fully connected للـ classification.</p>
 <p>عايزين نصنف X إنها X حتى لو اتحركت أو صغرت أو لفت أو اتشوهت: بنلاقي features صغيرة (أجزاء الـ X) بـ filters.</p>`,
 example:"عشان تعرف إن فيه عين في صورة، مش لازم تبص على الصورة كلها، كفاية تبص على منطقة صغيرة. والعين ممكن تبقى فوق شمال أو فوق يمين، نفس الكاشف ينفع.",
 mistake:"افتكار إن CNN بيوصّل كل بيكسل بكل neuron زي الـ ANN. لأ، الـ filter بيشوف منطقة صغيرة (local)، وده اللي بيقلل الـ parameters.",
 linkback:"الـ fully connected اللي في الآخر هو ANN من Lecture 7.",
 q:{text:"أنهي property بتبرر الـ pooling؟",opts:["Subsampling مش بيغير الـ object","Patterns أصغر من الصورة","نفس الـ pattern في أماكن مختلفة","الصور أرقام"],correct:0,why:"Property 3."}},

{id:"p6",title:"الـ Convolutional Layer",
 idea:"Filter (weights) بنحركه على الصورة: element-wise multiply ثم sum ← رقم في الـ feature map. filters كتير ← features مختلفة. 32 × 32 × 3 مع filter 5 × 5 × 3 ← activation map 28 × 28 × 1؛ 6 filters ← 28 × 28 × 6.",
 body:`<ol><li>نطبّق مجموعة weights (<strong>filter</strong>) عشان نطلّع <strong>local features</strong>.</li>
 <li>نستخدم <strong>multiple filters</strong> عشان نطلّع features مختلفة.</li></ol>
 <p>Convolution: نحرك الـ filter (مثلاً 3 × 3) على الصورة، نضرب element-wise ونجمع ← رقم واحد في الـ <strong>feature map</strong>، ونكرر في كل الأماكن.</p>
 <h3>Filters على volumes</h3>
 <ul><li>صورة <strong>32 × 32 × 3</strong>، filter <strong>5 × 5 × 3</strong> (عمق الـ filter = عمق الصورة) ← activation map <strong>28 × 28 × 1</strong>.</li>
 <li>filter تاني (أخضر) ← map تانية.</li>
 <li><strong>6 filters 5 × 5</strong> ← 6 activation maps ← "new image" <strong>28 × 28 × 6</strong>.</li></ul>
 <p>ConvNet = sequence من conv layers بينهم activation (ReLU): 32 × 32 × 3 ← (6 filters 5 × 5 × 3) ← 28 × 28 × 6 ← (10 filters 5 × 5 × 6) ← 24 × 24 × 10.</p>`,
 example:"الـ filter زي ستانسل بشكل خط مايل، بتحركه على الصورة وتشوف فين الصورة شبهه (رقم كبير) وفين لأ (رقم صغير).",
 mistake:"نسيان إن عمق الـ filter = عمق الـ input. filter 5 × 5 على صورة RGB هو فعلياً 5 × 5 × 3.",
 linkback:"كل رقم في الـ feature map = Σ wx + b زي الـ neuron (Lecture 7).",
 q:{text:"صورة 32 × 32 × 3 و 12 filter 5 × 5 (stride 1، no padding): الناتج:",opts:["28 × 28 × 12","32 × 32 × 12","28 × 28 × 3","27 × 27 × 12"],correct:0,why:"(32 − 5)/1 + 1 = 28، وعمق = عدد الـ filters."}},

{id:"p7",title:"مثال: Filterين على صورة 6 × 6",
 idea:"Filter 1 (قطر) و Filter 2 (عمود في النص) على صورة 6 × 6. Stride 1: أول قيمة 3 ثم −1؛ stride 2: 3 ثم −3. كل filter بيدّي 4 × 4، فالـ feature map = 4 × 4 × 2.",
 body:`${ROW(CAP("6 × 6 image",M(X6)),CAP("Filter 1",M(F1)),CAP("Filter 2",M(F2)))}
 <p><strong>Property 1</strong>: كل filter بيلقط pattern صغير (3 × 3).</p>
 <ul><li><strong>Stride = 1</strong>: أول مكان (أعلى شمال) dot product = <strong>3</strong>، اللي بعده <strong>−1</strong>.</li>
 <li><strong>Stride = 2</strong> (نتنقل خطوتين): <strong>3</strong> ثم <strong>−3</strong>.</li></ul>
 ${ROW(CAP("Filter 1 → feature map (stride 1)",M(FM1)),CAP("Filter 2 → feature map",M(FM2)))}
 <p><strong>Property 2</strong>: الـ 3 ظهرت في أعلى شمال وتحت شمال: نفس الـ pattern (القطر) في مكانين، ونفس الـ filter لقاه.</p>
 <p>نكرر لكل filter ← <strong>Feature map = 4 × 4 × 2</strong> (feature map = activation map).</p>`,
 example:"Filter 1 بيدوّر على خط مائل (القطر الرئيسي). لما بيلاقيه بالظبط بيدّي 3 (أعلى قيمة ممكنة هنا).",
 mistake:"افتكار إن الـ stride بيغير حجم الـ filter. الـ stride بيغير خطوة التنقل، فبيغير حجم الـ output.",
 linkback:"تطبيق p6 بالأرقام.",
 q:{text:"أول قيمة لـ Filter 2 (أعلى شمال، stride 1):",opts:["−1","3","1","0"],correct:0,why:"زي الـ feature map: −1."}},

{id:"p8",title:"حجم الـ Output والـ Padding وعدد الـ Parameters",
 idea:"Output = (N − F)/stride + 1. مع padding: (N + 2P − F)/stride + 1. 7 × 7 و 3 × 3: stride 1 ← 5، stride 2 ← 3، pad 1 ← 7. 32 × 32 × 3 مع 10 filters 5 × 5، stride 1، pad 2 ← 32 × 32 × 10، parameters = (5·5·3 + 1) × 10 = 760.",
 body:`$$\\text{Output} = \\frac{N - F}{\\text{stride}} + 1 \\qquad \\text{with padding: } \\frac{N + 2P - F}{\\text{stride}} + 1$$
 <table dir="ltr"><tr><th>N</th><th>F</th><th>Stride</th><th>Pad</th><th>Output</th></tr>
 <tr><td>7</td><td>3</td><td>1</td><td>0</td><td>(7 − 3)/1 + 1 = 5</td></tr>
 <tr><td>7</td><td>3</td><td>2</td><td>0</td><td>(7 − 3)/2 + 1 = 3</td></tr>
 <tr><td>7</td><td>3</td><td>1</td><td>1</td><td>(7 + 2 − 3)/1 + 1 = 7</td></tr>
 <tr><td>32</td><td>5</td><td>1</td><td>2</td><td>(32 + 4 − 5)/1 + 1 = 32</td></tr></table>
 <p>32 × 32 بـ filters 5 × 5 بتصغر بسرعة (32 ← 28 ← 24 ...)، و<strong>shrinking too fast is not good</strong>، فشائع نعمل <strong>zero padding</strong> للحدود.</p>
 <h3>عدد الـ parameters</h3>
 <p>Input 32 × 32 × 3، 10 filters 5 × 5، stride 1، pad 2: كل filter فيه $5 \\times 5 \\times 3 + 1 = 76$ (+1 bias) ← $76 \\times 10 = 760$.</p>`,
 example:"الـ padding زي إطار أبيض حوالين الصورة، عشان الـ filter يقدر يقعد على الحواف من غير ما الصورة تصغر.",
 mistake:"نسيان الـ +1 bias لكل filter، أو نسيان عمق الـ input (3) في عدد الـ weights.",
 linkback:"زي أبعاد Θ في Lecture 7: +1 للـ bias.",
 q:{text:"Input 10 × 10، filter 3 × 3، stride 1، pad 1. الـ output:",opts:["10 × 10","8 × 8","12 × 12","5 × 5"],correct:0,why:"(10 + 2 − 3)/1 + 1 = 10."}},

{id:"p9",title:"الـ Pooling Layer",
 idea:"بنصغّر الصورة (subsample) ← parameters أقل. Max pooling 2 × 2 stride 2: أكبر قيمة في كل 2 × 2، على كل activation map لوحدها: 4 × 4 × 2 ← 2 × 2 × 2. Mean pooling: المتوسط. Sub-sampling: نسيب كل input تاني.",
 body:`<ul><li>بنعمل <strong>subsample</strong> للبيكسلات عشان الصورة تصغر ← <strong>fewer parameters</strong>.</li>
 <li><strong>Max pooling</strong>: بيشتغل على كل activation map لوحدها؛ max pool بـ 2 × 2 filters و stride 2.</li>
 <li>حجم الـ output: $(N - F)/\\text{stride} + 1$ ← (4 − 2)/2 + 1 = 2.</li></ul>
 <p>مثال السلايد: feature map 4 × 4 × 2 ← max pool ← <strong>2 × 2 × 2</strong> (الأولى [3, 0; 3, 4]، التانية [0, 1; 0, 3]).</p>
 <h3>3 طرق للـ down-sampling (مثال 4 × 4 ← 2 × 2)</h3>
 ${ROW(CAP("4 × 4",M(POOL)),CAP("Sub-sampling",M([[1,5],[4,1]])),CAP("Max-pooling",M([[6,8],[8,4]])),CAP("Mean-pooling",M([[3,4],[5,2]])))}
 <ul><li><strong>Sub-sampling</strong>: نحتفظ بكل input تاني.</li><li><strong>Max-pooling</strong>: كل output = أكبر قيمة في الـ 2 × 2.</li><li><strong>Mean-pooling</strong>: كل output = متوسط الـ 2 × 2.</li></ul>
 <p><strong>Note</strong> (السلايد): feature map ← <strong>ReLU</strong> (السالب يبقى 0) ← <strong>Pooling</strong>.</p>
 <h3>درّب نفسك</h3><div class="drill" data-drill="pool"></div>`,
 example:"زي ما تصغّر صورة لـ thumbnail: لسه تعرف إنها قطة رغم إن البيكسلات أقل (Property 3).",
 mistake:"الـ pooling بيغيّر العمق. لأ، بيشتغل على كل map لوحدها، فالعمق ثابت (×2 ← ×2).",
 linkback:"Property 3 من p5.",
 q:{text:"Max pool 2 × 2 stride 2 على block [[1, 7], [3, 2]]:",opts:["7","3.25","1","13"],correct:0,why:"max."}},

{id:"p10",title:"Flattening و Fully Connected",
 idea:"بعد الـ conv والـ pooling، نعمل flatten للـ feature maps لـ vector واحد، وندخّله fully connected feedforward network. الـ CNN = feature extraction (conv + ReLU + pooling) + classification (FC + softmax).",
 body:`<ul><li><strong>Flattening</strong>: الـ maps (مثلاً 2 × 2 × 2) بتتحول لـ vector واحد (8 أرقام).</li>
 <li>الـ vector بيدخل <strong>Fully Connected Feedforward network</strong>.</li></ul>
 <p>السلايد: <strong>Feature extraction</strong> (Convolutional layer + Pooling layer + Flattening) ← <strong>Classification</strong> (FC). Forward propagation و backpropagation \"all over the network\".</p>
 <p>الصورة الأخيرة: Input (zebra) ← Convolution + ReLU ← Pooling (× 3) ← Flatten layer ← Fully connected ← Output بـ <span class="en">SoftMax Activation Function</span> (Horse 0.2، Zebra 0.7، Dog 0.1): <strong>Probabilistic distribution</strong>.</p>`,
 example:"زي ما تلخّص كتاب: الفصول (conv) بتطلّع أفكار، التلخيص (pooling) بيصغرها، وبعدين تكتبهم في قايمة واحدة (flatten) وتقرر (FC) الكتاب ده عن إيه.",
 mistake:"افتكار إن الـ classification بيحصل في الـ conv layers. الـ conv للـ features، والـ FC هو اللي بيصنف.",
 linkback:"الـ FC هو ANN (Lecture 7)، والـ softmax زي one-vs-all (Lecture 6) بس بيدّي احتمالات مجموعها 1.",
 q:{text:"Feature maps 64 × 5 × 5 بعد الـ flatten:",opts:["1600","320","69","25"],correct:0,why:"64 × 5 × 5."}},

{id:"p11",title:"مثال CNN كامل: 1 × 28 × 28",
 idea:"1 × 28 × 28 ← Conv (32 filter 3 × 3، stride 1، pad 0) ← 32 × 26 × 26 ← Max pool 2 × 2 stride 2 ← 32 × 13 × 13 ← Conv (64 filter 3 × 3) ← 64 × 11 × 11 ← Max pool ← 64 × 5 × 5 ← Flatten 1600 ← FC. Params لكل filter: 3·3·1 + 1 = 10، ثم 3·3·32 + 1 = 289.",
 body:`<table dir="ltr"><tr><th>Layer</th><th>Settings</th><th>Output</th><th>Params per filter</th></tr>
 <tr><td>Input</td><td></td><td>1 × 28 × 28</td><td></td></tr>
 <tr><td>Conv1</td><td>32 filters 3 × 3, stride 1, pad 0</td><td>32 × 26 × 26</td><td>3 × 3 × 1 + 1 = 10</td></tr>
 <tr><td>Max Pool 1</td><td>2 × 2, stride 2</td><td>32 × 13 × 13</td><td>0</td></tr>
 <tr><td>Conv2</td><td>64 filters 3 × 3, stride 1, pad 0</td><td>64 × 11 × 11</td><td>3 × 3 × 32 + 1 = 289</td></tr>
 <tr><td>Max Pool 2</td><td>3 × 3, stride 2</td><td>64 × 5 × 5</td><td>0</td></tr>
 <tr><td>Flatten</td><td></td><td>1600</td><td></td></tr>
 <tr><td>FC</td><td>feedforward network</td><td>Output</td><td></td></tr></table>
 <p>الحسابات: (28 − 3)/1 + 1 = 26؛ (26 − 2)/2 + 1 = 13؛ (13 − 3)/1 + 1 = 11؛ (11 − 3)/2 + 1 = 5؛ 64 × 5 × 5 = 1600.</p>
 <p><small>ملحوظة: السلايد كاتب Max Pool 2 بـ "3x3 filters, stride 2"، وده اللي بيدّي 5 من 11.</small></p>`,
 example:"زي ما تحسب أبعاد صورة بتتقص كل مرحلة: كل خطوة بتطبّق نفس المعادلة.",
 mistake:"في params Conv2 استخدام عمق 1 بدل 32. الـ filter عمقه = عمق الـ input (32 بعد Conv1).",
 linkback:"معادلات p8 و p9.",
 q:{text:"عدد الـ parameters الكلي في Conv1 (32 filter):",opts:["320","10","288","32"],correct:0,why:"10 × 32."}},

{id:"p12",title:"مسألة Sheet 4 Q3: CNN sizes",
 idea:"Input 128 × 128 × 3، CONV1: 32 filter 5 × 5، stride 1، pad 2 ← 128 × 128 × 32. Parameters = (5·5·3 + 1) × 32 = 2432. POOL1 2 × 2 stride 2 ← 64 × 64 × 32.",
 body:`<p><span class="qt">The first layer (CONV1): 32- 5×5 filters applied at stride 1 with a padding of 2, and the input image size is 128×128×3. The second layer (POOL1): 2×2 filters applied at stride 2.</span></p>
 <h3>الحل (حسابنا)</h3>
 <p><strong>1) Output of layer 1</strong>: $(128 + 2\\cdot2 - 5)/1 + 1 = 128$ ← <strong>128 × 128 × 32</strong>.</p>
 <p><strong>2) Parameters</strong>: كل filter $5 \\times 5 \\times 3 + 1 = 76$ ← $76 \\times 32 = $ <strong>2432</strong>.</p>
 <p><strong>3) Output of layer 2</strong>: $(128 - 2)/2 + 1 = 64$ ← <strong>64 × 64 × 32</strong>.</p>`,
 example:"نفس مثال 32 × 32 × 3 في السلايد (p8)، بأرقام أكبر.",
 mistake:"كتابة عمق الـ output 3. العمق = عدد الـ filters (32).",
 linkback:"p8 و p9.",
 q:{text:"لو CONV1 كان pad 0، الـ output:",opts:["124 × 124 × 32","128 × 128 × 32","126 × 126 × 32","124 × 124 × 3"],correct:0,why:"(128 − 5)/1 + 1 = 124."}},

{id:"p13",title:"مسألة Sheet 4 Q4: Convolution و Average Pooling",
 idea:"A) صورة 5 × 5 مع filter [[1, 0, −1]] × 3 (vertical edge)، padding 0، stride 1 ← output 3 × 3 = [[−1, 4, 1], [−2, 1, 1], [−2, 1, 1]]. B) Average pooling 2 × 2 stride 2 على 4 × 4 ← [[3.5, 3.25], [2.5, 2]].",
 body:`<h3>A) Convolution (الحل حسابنا)</h3>
 ${ROW(CAP("Image 5 × 5",M(IMG5)),CAP("Filter",M(KV)),CAP("Output 3 × 3",M(OUT5)))}
 <p>الحجم: (5 − 3)/1 + 1 = 3. أول خانة: العمود الشمال (1 + 0 + 1) × 1 + العمود اليمين (1 + 0 + 2) × (−1) = 2 − 3 = <strong>−1</strong>. التانية: (2 + 1 + 2) − (0 + 0 + 1) = <strong>4</strong>.</p>
 <h3>B) Average pooling 2 × 2، stride 2</h3>
 ${ROW(CAP("4 × 4",M(P4)),CAP("Average pool",M([[3.5,3.25],[2.5,2]])))}
 <p>(4 + 3 + 2 + 5)/4 = 3.5؛ (2 + 1 + 4 + 6)/4 = 3.25؛ (1 + 2 + 3 + 4)/4 = 2.5؛ (2 + 3 + 1 + 2)/4 = 2.</p>`,
 example:"الـ filter ده بيقيس الفرق بين يمين وشمال: قيمة كبيرة يعني فيه edge رأسي (فاتح شمال، غامق يمين).",
 mistake:"قلب الـ filter (زي الـ convolution الرياضي). في الـ CNN بنعمل element-wise multiply مباشرة زي السلايد.",
 linkback:"p7 (convolution) و p9 (mean pooling).",
 q:{text:"لو B كان max pooling بدل average، أول خانة:",opts:["5","3.5","14","4"],correct:0,why:"max(4, 3, 2, 5)."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"What deep learning is",
 idea:"DL = a subset of ML using neural networks with many layers (deep neural networks) to learn patterns automatically from large data. The layers identify and process features in stages, as the brain seems to. It works very well with images, speech, video and text.",
 body:`<ul><li><span class="qt">Deep Learning (DL) is a subset of Machine Learning (ML) that uses neural networks with many layers (called deep neural networks) to automatically learn patterns from large amounts of data.</span></li>
 <li>The layers between input and output do <strong>feature identification and processing</strong> in stages, just as our brains seem to.</li>
 <li>Works very well with <strong>images, speech, video and text</strong>.</li>
 <li>Success in: <span class="en">computer vision</span>, <span class="en">natural language processing</span>, <span class="en">speech recognition</span>, <span class="en">recommendation systems</span>.</li></ul>`,
 example:"The phone gallery that recognises your friends' faces and groups their photos: deep learning.",
 mistake:"Thinking DL is separate from ML. It sits inside ML (the circles of Lecture 1).",
 linkback:"Lecture 1: DL ⊂ ML ⊂ AI, with the network extracting the features itself. Lecture 7: the ANN it is built on.",
 q:{text:"\"Deep\" in deep learning means:",opts:["Neural networks with many layers","Little data","One simple algorithm","Supervised only"],correct:0,why:"Many layers."}},

{id:"p2",title:"Types of neural networks",
 idea:"Feed-forward (simplest, one direction), CNN (grid data like images), RNN (sequences, loops; LSTM and GRU fix vanishing gradients), GANs (generator vs discriminator), autoencoders (unsupervised, compress and reconstruct), transformers (self-attention; GPT, BERT).",
 body:`<table><tr><th>Type</th><th>Idea</th><th>Used for</th></tr>
 <tr><td><span class="en">Feed-forward NN</span></td><td>Simplest ANN; data flows one way, input to output</td><td>Basic classification</td></tr>
 <tr><td><span class="en">Convolutional NN</span></td><td>Specialised for <strong>grid-like data</strong> such as images; conv layers detect spatial hierarchies</td><td>Computer vision</td></tr>
 <tr><td><span class="en">Recurrent NN</span></td><td><strong>Sequential data</strong> (time series, language); loops keep information over time. LSTMs and GRUs fix vanishing gradients</td><td>Language modelling, speech recognition</td></tr>
 <tr><td><span class="en">GANs</span></td><td>Two networks (<strong>generator</strong> and <strong>discriminator</strong>) compete to create realistic data</td><td>Image generation, style transfer, data augmentation</td></tr>
 <tr><td><span class="en">Autoencoders</span></td><td><strong>Unsupervised</strong>; compress the input into a latent representation and reconstruct it</td><td>Dimensionality reduction, anomaly detection</td></tr>
 <tr><td><span class="en">Transformers</span></td><td><strong>Self-attention</strong>; the backbone of modern NLP</td><td>Translation, text generation, sentiment (GPT, BERT)</td></tr></table>
 <h3>Practice: which type?</h3><div class="drill" data-drill="nn"></div>`,
 example:"Google Translate: transformers. Snapchat face filters: CNN. Old next-word keyboard suggestions: RNN. Photos of people who don't exist: GAN.",
 mistake:"Mixing up RNN and CNN: RNN for sequences (text, time), CNN for grids (images).",
 linkback:"The feed-forward network is the ANN of Lecture 7.",
 q:{text:"A network with a generator and a discriminator:",opts:["GAN","Autoencoder","RNN","Transformer"],correct:0,why:"They compete."}},

{id:"p3",title:"Advantages of deep learning",
 idea:"High accuracy (state of the art), automated feature engineering, scalability (huge data), flexibility (images, text, speech).",
 body:`<ol><li><strong>High accuracy</strong>: state-of-the-art in image recognition and NLP.</li>
 <li><strong>Automated feature engineering</strong>: discovers relevant features itself, without manual feature engineering.</li>
 <li><strong>Scalability</strong>: handles large, complex datasets and learns from massive amounts of data.</li>
 <li><strong>Flexibility</strong>: applies to many tasks and data types (images, text, speech).</li></ol>`,
 example:"To detect a car in a photo you once had to code searches for wheels and windows. DL learns them itself.",
 mistake:"Thinking automated feature engineering means no data is needed. The opposite: it needs a lot of data to learn them.",
 linkback:"Unlike Lab 1 and Lecture 2, where we prepared features by hand.",
 q:{text:"Which advantage means \"you don't design the features by hand\"?",opts:["Automated feature engineering","Scalability","Flexibility","High accuracy"],correct:0,why:"Learned from the data."}},

{id:"p4",title:"Images are numbers; why not hand-engineered features",
 idea:"A computer sees an image as a matrix of numbers in [0, 255] (RGB 1080 × 1080 × 3). The task is regression (a number) or classification (a label). Hand-engineered features (nose, wheels, windows) are slow and don't scale, so we want to learn a hierarchy of features from the data.",
 body:`<ul><li><span class="qt">What the computer understands → An image is just a matrix of numbers [0,255]!</span> E.g. <strong>1080 × 1080 × 3</strong> for an RGB image.</li>
 <li><strong>Regression</strong>: predict a continuous value. <strong>Classification</strong>: predict a class label.</li></ul>
 <h3>High-level feature detection</h3>
 <p>Each category has key features: face (nose, eyes, mouth), car (wheels, licence plate, headlights), house (door, windows, steps).</p>
 <p><span class="qt">Hand engineered features are time consuming, and not scalable in practice.</span> Can we learn a <strong>hierarchy of features</strong> directly from the data? → CNN.</p>`,
 example:"A 100 × 100 greyscale image = 10,000 numbers; in colour, 30,000.",
 mistake:"Reading the 3 in 1080 × 1080 × 3 as the number of images. It is the number of channels (R, G, B).",
 linkback:"Regression and classification from Lecture 1, now with an image as input.",
 q:{text:"A 64 × 64 RGB image holds how many numbers?",opts:["12,288","4,096","192","64"],correct:0,why:"64 × 64 × 3."}},

{id:"p5",title:"Why CNNs for images?",
 idea:"Three properties: (1) some patterns are smaller than the image, so a neuron need not see all of it; (2) the same pattern can appear in different places; (3) subsampling pixels doesn't change the object. A CNN = feature extraction (conv + pooling), then classification (FC).",
 body:`<table><tr><th>Property</th><th>Meaning</th><th>Leads to</th></tr>
 <tr><td>1</td><td>Some patterns are much smaller than the whole image; a neuron need not see the whole image to find them</td><td>Small filters, fewer parameters</td></tr>
 <tr><td>2</td><td>The same pattern can appear in different regions</td><td>The same filter slides over the whole image</td></tr>
 <tr><td>3</td><td>Subsampling the pixels does not change the object</td><td>Pooling</td></tr></table>
 <p><strong>The whole CNN</strong>: (convolution → max pooling) repeated for feature extraction, then flatten → fully connected for classification.</p>
 <p>We want to classify an X as an X even if it is shifted, shrunk, rotated or deformed: we find small features (pieces of the X) with filters.</p>`,
 example:"To know there is an eye in a photo you only need to look at a small region; and the eye can be top-left or top-right, the same detector works.",
 mistake:"Thinking a CNN connects every pixel to every neuron like an ANN. No: a filter sees a small local region, which cuts the parameters.",
 linkback:"The fully connected part at the end is the ANN of Lecture 7.",
 q:{text:"Which property justifies pooling?",opts:["Subsampling doesn't change the object","Patterns are smaller than the image","The same pattern appears in different places","Images are numbers"],correct:0,why:"Property 3."}},

{id:"p6",title:"The convolutional layer",
 idea:"A filter (weights) slides over the image: element-wise multiply, then sum → one number in the feature map. Many filters → different features. 32 × 32 × 3 with a 5 × 5 × 3 filter → a 28 × 28 × 1 activation map; 6 filters → 28 × 28 × 6.",
 body:`<ol><li>Apply a set of weights (a <strong>filter</strong>) to extract <strong>local features</strong>.</li>
 <li>Use <strong>multiple filters</strong> to extract different features.</li></ol>
 <p>Convolution: slide the filter (e.g. 3 × 3) over the image, multiply element-wise and add → one number in the <strong>feature map</strong>; repeat at every position.</p>
 <h3>Filters on volumes</h3>
 <ul><li>A <strong>32 × 32 × 3</strong> image with a <strong>5 × 5 × 3</strong> filter (filter depth = image depth) → a <strong>28 × 28 × 1</strong> activation map.</li>
 <li>A second (green) filter → a second map.</li>
 <li><strong>6 filters of 5 × 5</strong> → 6 activation maps → a \"new image\" of <strong>28 × 28 × 6</strong>.</li></ul>
 <p>A ConvNet is a sequence of conv layers with activations (ReLU) between: 32 × 32 × 3 → (6 filters 5 × 5 × 3) → 28 × 28 × 6 → (10 filters 5 × 5 × 6) → 24 × 24 × 10.</p>`,
 example:"A filter is like a stencil of a diagonal line: slide it over the image and see where the image matches (big number) and where it doesn't (small number).",
 mistake:"Forgetting that filter depth = input depth. A 5 × 5 filter on an RGB image is really 5 × 5 × 3.",
 linkback:"Each feature-map value = Σ wx + b, like a neuron (Lecture 7).",
 q:{text:"A 32 × 32 × 3 image with 12 filters of 5 × 5 (stride 1, no padding) gives:",opts:["28 × 28 × 12","32 × 32 × 12","28 × 28 × 3","27 × 27 × 12"],correct:0,why:"(32 − 5)/1 + 1 = 28; depth = number of filters."}},

{id:"p7",title:"Example: two filters on a 6 × 6 image",
 idea:"Filter 1 (a diagonal) and filter 2 (a middle column) on a 6 × 6 image. Stride 1: the first values are 3 then −1; stride 2: 3 then −3. Each filter gives 4 × 4, so the feature map is 4 × 4 × 2.",
 body:`${ROW(CAP("6 × 6 image",M(X6)),CAP("Filter 1",M(F1)),CAP("Filter 2",M(F2)))}
 <p><strong>Property 1</strong>: each filter detects a small (3 × 3) pattern.</p>
 <ul><li><strong>Stride = 1</strong>: at the first (top-left) position the dot product is <strong>3</strong>, then <strong>−1</strong>.</li>
 <li><strong>Stride = 2</strong> (move two at a time): <strong>3</strong>, then <strong>−3</strong>.</li></ul>
 ${ROW(CAP("Filter 1 → feature map (stride 1)",M(FM1)),CAP("Filter 2 → feature map",M(FM2)))}
 <p><strong>Property 2</strong>: the 3 appears at top-left and bottom-left: the same pattern (the diagonal) in two places, found by the same filter.</p>
 <p>Repeat for each filter → <strong>feature map = 4 × 4 × 2</strong> (feature map = activation map).</p>`,
 example:"Filter 1 looks for a diagonal line. Where it finds it exactly, it outputs 3 (the highest possible value here).",
 mistake:"Thinking stride changes the filter size. It changes the step between positions, and so the output size.",
 linkback:"p6 with numbers.",
 q:{text:"Filter 2's first value (top-left, stride 1):",opts:["−1","3","1","0"],correct:0,why:"As in its feature map: −1."}},

{id:"p8",title:"Output size, padding and parameter count",
 idea:"Output = (N − F)/stride + 1. With padding: (N + 2P − F)/stride + 1. 7 × 7 with 3 × 3: stride 1 → 5, stride 2 → 3, pad 1 → 7. 32 × 32 × 3 with 10 filters 5 × 5, stride 1, pad 2 → 32 × 32 × 10; parameters = (5·5·3 + 1) × 10 = 760.",
 body:`$$\\text{Output} = \\frac{N - F}{\\text{stride}} + 1 \\qquad \\text{with padding: } \\frac{N + 2P - F}{\\text{stride}} + 1$$
 <table dir="ltr"><tr><th>N</th><th>F</th><th>Stride</th><th>Pad</th><th>Output</th></tr>
 <tr><td>7</td><td>3</td><td>1</td><td>0</td><td>(7 − 3)/1 + 1 = 5</td></tr>
 <tr><td>7</td><td>3</td><td>2</td><td>0</td><td>(7 − 3)/2 + 1 = 3</td></tr>
 <tr><td>7</td><td>3</td><td>1</td><td>1</td><td>(7 + 2 − 3)/1 + 1 = 7</td></tr>
 <tr><td>32</td><td>5</td><td>1</td><td>2</td><td>(32 + 4 − 5)/1 + 1 = 32</td></tr></table>
 <p>32 × 32 with 5 × 5 filters shrinks fast (32 → 28 → 24 ...); <strong>shrinking too fast is not good</strong>, so it is common to <strong>zero-pad</strong> the border.</p>
 <h3>Number of parameters</h3>
 <p>Input 32 × 32 × 3, 10 filters 5 × 5, stride 1, pad 2: each filter has $5 \\times 5 \\times 3 + 1 = 76$ (+1 bias) → $76 \\times 10 = 760$.</p>`,
 example:"Padding is like a white frame around the photo so the filter can sit on the edges without the image shrinking.",
 mistake:"Forgetting the +1 bias per filter, or the input depth (3) in the weight count.",
 linkback:"Like the Θ dimensions in Lecture 7: +1 for the bias.",
 q:{text:"Input 10 × 10, filter 3 × 3, stride 1, pad 1. Output:",opts:["10 × 10","8 × 8","12 × 12","5 × 5"],correct:0,why:"(10 + 2 − 3)/1 + 1 = 10."}},

{id:"p9",title:"The pooling layer",
 idea:"Subsample the image to make it smaller → fewer parameters. Max pooling 2 × 2 with stride 2 takes the largest value in each 2 × 2, on each activation map separately: 4 × 4 × 2 → 2 × 2 × 2. Mean pooling: the average. Sub-sampling: keep every other input.",
 body:`<ul><li>We <strong>subsample</strong> the pixels to make the image smaller → <strong>fewer parameters</strong>.</li>
 <li><strong>Max pooling</strong>: operates on each activation map independently; max pool with 2 × 2 filters and stride 2.</li>
 <li>Output size: $(N - F)/\\text{stride} + 1$ → (4 − 2)/2 + 1 = 2.</li></ul>
 <p>The slide's example: a 4 × 4 × 2 feature map → max pool → <strong>2 × 2 × 2</strong> (the first [3, 0; 3, 4], the second [0, 1; 0, 3]).</p>
 <h3>Three ways to down-sample (4 × 4 → 2 × 2)</h3>
 ${ROW(CAP("4 × 4",M(POOL)),CAP("Sub-sampling",M([[1,5],[4,1]])),CAP("Max-pooling",M([[6,8],[8,4]])),CAP("Mean-pooling",M([[3,4],[5,2]])))}
 <ul><li><strong>Sub-sampling</strong>: keep every other input.</li><li><strong>Max-pooling</strong>: each output = the largest value in its 2 × 2 block.</li><li><strong>Mean-pooling</strong>: each output = the mean of its 2 × 2 block.</li></ul>
 <p><strong>Note</strong> (slide): feature map → <strong>ReLU</strong> (negatives become 0) → <strong>pooling</strong>.</p>
 <h3>Practice</h3><div class="drill" data-drill="pool"></div>`,
 example:"Shrinking a photo to a thumbnail: you still see it's a cat with fewer pixels (property 3).",
 mistake:"Thinking pooling changes the depth. It works on each map separately, so the depth stays the same (×2 → ×2).",
 linkback:"Property 3 from p5.",
 q:{text:"Max pool 2 × 2, stride 2, on the block [[1, 7], [3, 2]]:",opts:["7","3.25","1","13"],correct:0,why:"max."}},

{id:"p10",title:"Flattening and the fully connected layer",
 idea:"After conv and pooling, flatten the feature maps into one vector and feed it into a fully connected feed-forward network. A CNN = feature extraction (conv + ReLU + pooling) + classification (FC + softmax).",
 body:`<ul><li><strong>Flattening</strong>: the maps (e.g. 2 × 2 × 2) become one vector (8 numbers).</li>
 <li>The vector enters a <strong>fully connected feed-forward network</strong>.</li></ul>
 <p>The slide: <strong>feature extraction</strong> (convolutional layer + pooling layer + flattening) → <strong>classification</strong> (FC), with forward propagation and backpropagation \"all over the network\".</p>
 <p>The final picture: input (zebra) → convolution + ReLU → pooling (× 3) → flatten layer → fully connected → output with a <span class="en">softmax activation function</span> (horse 0.2, zebra 0.7, dog 0.1): a <strong>probabilistic distribution</strong>.</p>`,
 example:"Like summarising a book: chapters (conv) produce ideas, summarising (pooling) shrinks them, you list them in one column (flatten) and decide (FC) what the book is about.",
 mistake:"Thinking classification happens in the conv layers. Conv layers make features; the FC layers classify.",
 linkback:"The FC part is an ANN (Lecture 7); softmax is like one-vs-all (Lecture 6) but gives probabilities that sum to 1.",
 q:{text:"64 × 5 × 5 feature maps after flattening:",opts:["1600","320","69","25"],correct:0,why:"64 × 5 × 5."}},

{id:"p11",title:"A full CNN example: 1 × 28 × 28",
 idea:"1 × 28 × 28 → conv (32 filters 3 × 3, stride 1, pad 0) → 32 × 26 × 26 → max pool 2 × 2 stride 2 → 32 × 13 × 13 → conv (64 filters 3 × 3) → 64 × 11 × 11 → max pool → 64 × 5 × 5 → flatten 1600 → FC. Params per filter: 3·3·1 + 1 = 10, then 3·3·32 + 1 = 289.",
 body:`<table dir="ltr"><tr><th>Layer</th><th>Settings</th><th>Output</th><th>Params per filter</th></tr>
 <tr><td>Input</td><td></td><td>1 × 28 × 28</td><td></td></tr>
 <tr><td>Conv1</td><td>32 filters 3 × 3, stride 1, pad 0</td><td>32 × 26 × 26</td><td>3 × 3 × 1 + 1 = 10</td></tr>
 <tr><td>Max Pool 1</td><td>2 × 2, stride 2</td><td>32 × 13 × 13</td><td>0</td></tr>
 <tr><td>Conv2</td><td>64 filters 3 × 3, stride 1, pad 0</td><td>64 × 11 × 11</td><td>3 × 3 × 32 + 1 = 289</td></tr>
 <tr><td>Max Pool 2</td><td>3 × 3, stride 2</td><td>64 × 5 × 5</td><td>0</td></tr>
 <tr><td>Flatten</td><td></td><td>1600</td><td></td></tr>
 <tr><td>FC</td><td>feed-forward network</td><td>Output</td><td></td></tr></table>
 <p>The arithmetic: (28 − 3)/1 + 1 = 26; (26 − 2)/2 + 1 = 13; (13 − 3)/1 + 1 = 11; (11 − 3)/2 + 1 = 5; 64 × 5 × 5 = 1600.</p>
 <p><small>Note: the slide writes Max Pool 2 as \"3x3 filters, stride 2\", which is what gives 5 from 11.</small></p>`,
 example:"Like tracking a photo's size as it is cut at each stage: every step applies the same formula.",
 mistake:"Using depth 1 instead of 32 for Conv2's parameters. A filter's depth = its input depth (32 after Conv1).",
 linkback:"The formulas of p8 and p9.",
 q:{text:"Total parameters in Conv1 (32 filters):",opts:["320","10","288","32"],correct:0,why:"10 × 32."}},

{id:"p12",title:"Sheet 4 Q3: CNN sizes",
 idea:"Input 128 × 128 × 3, CONV1: 32 filters 5 × 5, stride 1, pad 2 → 128 × 128 × 32. Parameters = (5·5·3 + 1) × 32 = 2432. POOL1 2 × 2 stride 2 → 64 × 64 × 32.",
 body:`<p><span class="qt">The first layer (CONV1): 32- 5×5 filters applied at stride 1 with a padding of 2, and the input image size is 128×128×3. The second layer (POOL1): 2×2 filters applied at stride 2.</span></p>
 <h3>Solution (ours)</h3>
 <p><strong>1) Output of layer 1</strong>: $(128 + 2\\cdot2 - 5)/1 + 1 = 128$ → <strong>128 × 128 × 32</strong>.</p>
 <p><strong>2) Parameters</strong>: each filter $5 \\times 5 \\times 3 + 1 = 76$ → $76 \\times 32 = $ <strong>2432</strong>.</p>
 <p><strong>3) Output of layer 2</strong>: $(128 - 2)/2 + 1 = 64$ → <strong>64 × 64 × 32</strong>.</p>`,
 example:"The same as the slide's 32 × 32 × 3 example (p8) with bigger numbers.",
 mistake:"Writing the output depth as 3. The depth = the number of filters (32).",
 linkback:"p8 and p9.",
 q:{text:"If CONV1 had pad 0, the output would be:",opts:["124 × 124 × 32","128 × 128 × 32","126 × 126 × 32","124 × 124 × 3"],correct:0,why:"(128 − 5)/1 + 1 = 124."}},

{id:"p13",title:"Sheet 4 Q4: convolution and average pooling",
 idea:"A) A 5 × 5 image with the filter [[1, 0, −1]] × 3 (vertical edge), padding 0, stride 1 → 3 × 3 output [[−1, 4, 1], [−2, 1, 1], [−2, 1, 1]]. B) Average pooling 2 × 2, stride 2, on a 4 × 4 map → [[3.5, 3.25], [2.5, 2]].",
 body:`<h3>A) Convolution (our solution)</h3>
 ${ROW(CAP("Image 5 × 5",M(IMG5)),CAP("Filter",M(KV)),CAP("Output 3 × 3",M(OUT5)))}
 <p>Size: (5 − 3)/1 + 1 = 3. First cell: left column (1 + 0 + 1) × 1 + right column (1 + 0 + 2) × (−1) = 2 − 3 = <strong>−1</strong>. Second: (2 + 1 + 2) − (0 + 0 + 1) = <strong>4</strong>.</p>
 <h3>B) Average pooling 2 × 2, stride 2</h3>
 ${ROW(CAP("4 × 4",M(P4)),CAP("Average pool",M([[3.5,3.25],[2.5,2]])))}
 <p>(4 + 3 + 2 + 5)/4 = 3.5; (2 + 1 + 4 + 6)/4 = 3.25; (1 + 2 + 3 + 4)/4 = 2.5; (2 + 3 + 1 + 2)/4 = 2.</p>`,
 example:"This filter measures the difference between left and right: a large value means a vertical edge (bright left, dark right).",
 mistake:"Flipping the filter (as in mathematical convolution). In CNNs we multiply element-wise directly, as on the slide.",
 linkback:"p7 (convolution) and p9 (mean pooling).",
 q:{text:"If B used max pooling instead of average, the first cell would be:",opts:["5","3.5","14","4"],correct:0,why:"max(4, 3, 2, 5)."}}
];

const LECTURE={
key:"machine-learning/09",
title:"Machine Learning - Lecture 9",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:9,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 9",
     sub:"Introduction to Deep Learning و CNN · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 9: Introduction to Deep Learning</span>، ومسائل <span class="en">Sheet 4 Q3, Q5</span>.'},
 en:{title:"Machine Learning · Lecture 9",
     sub:"Introduction to deep learning and CNNs · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 9: Introduction to Deep Learning</span> slides, plus <span class="en">Sheet 4 Q3 and Q4</span>.'}
},
parts:{ar:AR,en:EN},
drills:{
 nn:{choices:[{v:"cnn",label:"CNN"},{v:"rnn",label:"RNN"},{v:"gan",label:"GAN"},{v:"ae",label:"Autoencoder"},{v:"tr",label:"Transformer"}],
  ar:[{t:"تصنيف صور أشعة",a:"cnn",why:"grid data."},{t:"توقع سعر سهم من تاريخه",a:"rnn",why:"sequential."},{t:"توليد وشوش ناس مش موجودين",a:"gan",why:"generator و discriminator."},{t:"ضغط الداتا واكتشاف anomalies",a:"ae",why:"latent representation."},{t:"ترجمة نص بـ self-attention",a:"tr",why:"GPT و BERT."},{t:"تقسيم صورة لمناطق",a:"cnn",why:"computer vision."}],
  en:[{t:"Classifying X-ray images",a:"cnn",why:"Grid data."},{t:"Predicting a stock price from its history",a:"rnn",why:"Sequential."},{t:"Generating faces of people who don't exist",a:"gan",why:"Generator and discriminator."},{t:"Compressing data and detecting anomalies",a:"ae",why:"Latent representation."},{t:"Translating text with self-attention",a:"tr",why:"GPT and BERT."},{t:"Segmenting an image into regions",a:"cnn",why:"Computer vision."}]},
 pool:{choices:[{v:"8",label:"8"},{v:"4",label:"4"},{v:"5",label:"5"},{v:"35",label:"3.5"},{v:"2",label:"2"}],
  ar:[{t:"Max pool على [[6, 2], [0, 8]]",a:"8",why:"max."},{t:"Mean pool على [[5, 3], [0, 8]]",a:"4",why:"16/4."},{t:"Mean pool على [[4, 6], [2, 8]]",a:"5",why:"20/4."},{t:"Mean pool على [[4, 3], [2, 5]]",a:"35",why:"14/4."},{t:"Mean pool على [[1, 4], [0, 3]]",a:"2",why:"8/4."},{t:"Max pool على [[1, 4], [0, 3]]",a:"4",why:"max."}],
  en:[{t:"Max pool on [[6, 2], [0, 8]]",a:"8",why:"max."},{t:"Mean pool on [[5, 3], [0, 8]]",a:"4",why:"16/4."},{t:"Mean pool on [[4, 6], [2, 8]]",a:"5",why:"20/4."},{t:"Mean pool on [[4, 3], [2, 5]]",a:"35",why:"14/4."},{t:"Mean pool on [[1, 4], [0, 3]]",a:"2",why:"8/4."},{t:"Max pool on [[1, 4], [0, 3]]",a:"4",why:"max."}]}
},
final:{
ar:[
 {text:"Deep Learning هو:",opts:["Subset من ML بـ neural networks كتير الطبقات","حاجة منفصلة عن AI","Clustering","Decision trees عميقة"],correct:0,part:"p1",why:"من التعريف."},
 {text:"RNN مناسب لـ:",opts:["Sequential data","الصور فقط","Clustering","Tabular صغير"],correct:0,part:"p2",why:"time series و language."},
 {text:"LSTMs و GRUs بيحلوا:",opts:["Vanishing gradient","Overfitting","Missing values","Class imbalance"],correct:0,part:"p2",why:"من السلايد."},
 {text:"Autoencoders:",opts:["Unsupervised، compress ثم reconstruct","Supervised classifiers","Generator و discriminator","Self-attention"],correct:0,part:"p2",why:"latent representation."},
 {text:"صورة RGB 1080 × 1080 × 3: الـ 3:",opts:["Channels","Filters","Layers","Classes"],correct:0,part:"p4",why:"R، G، B."},
 {text:"ليه CNN مش ANN عادي للصور؟",opts:["Patterns صغيرة ومتكررة، والـ subsampling مش بيغير الـ object","CNN مش بيستخدم weights","ANN مبيقبلش أرقام","مفيش فرق"],correct:0,part:"p5",why:"الـ 3 properties."},
 {text:"6 filters 5 × 5 على 32 × 32 × 3: الناتج:",opts:["28 × 28 × 6","32 × 32 × 6","28 × 28 × 3","6 × 6 × 28"],correct:0,part:"p6",why:"(32 − 5) + 1 = 28."},
 {text:"(N − F)/stride + 1 لـ N = 7، F = 3، stride 2:",opts:["3","5","2.5","4"],correct:0,part:"p8",why:"4/2 + 1."},
 {text:"32 × 32 × 3، 10 filters 5 × 5، pad 2: عدد الـ parameters:",opts:["760","750","250","76"],correct:0,part:"p8",why:"(75 + 1) × 10."},
 {text:"Max pooling بيشتغل:",opts:["على كل activation map لوحدها","على كل الـ maps مع بعض","على الـ filters","على الـ labels"],correct:0,part:"p9",why:"independently."},
 {text:"Mean pooling على [[1, 3], [6, 2]]:",opts:["3","6","1","12"],correct:0,part:"p9",why:"12/4."},
 {text:"بعد آخر pooling في CNN:",opts:["Flatten ثم Fully connected","Conv تاني دايماً","Clustering","مفيش حاجة"],correct:0,part:"p10",why:"classification."},
 {text:"المثال 1 × 28 × 28: الـ flatten:",opts:["1600","784","3200","800"],correct:0,part:"p11",why:"64 × 5 × 5."},
 {text:"Sheet 4 Q3: parameters في CONV1:",opts:["2432","2400","800","76"],correct:0,part:"p12",why:"76 × 32."},
 {text:"Sheet 4 Q4A: حجم الـ output:",opts:["3 × 3","5 × 5","2 × 2","4 × 4"],correct:0,part:"p13",why:"(5 − 3) + 1."}],
en:[
 {text:"Deep learning is:",opts:["A subset of ML using many-layered neural networks","Separate from AI","Clustering","Deep decision trees"],correct:0,part:"p1",why:"From the definition."},
 {text:"An RNN suits:",opts:["Sequential data","Images only","Clustering","Small tabular data"],correct:0,part:"p2",why:"Time series and language."},
 {text:"LSTMs and GRUs address:",opts:["Vanishing gradients","Overfitting","Missing values","Class imbalance"],correct:0,part:"p2",why:"From the slide."},
 {text:"Autoencoders are:",opts:["Unsupervised; compress then reconstruct","Supervised classifiers","Generator and discriminator","Self-attention"],correct:0,part:"p2",why:"Latent representation."},
 {text:"An RGB image 1080 × 1080 × 3: the 3 is:",opts:["Channels","Filters","Layers","Classes"],correct:0,part:"p4",why:"R, G, B."},
 {text:"Why a CNN rather than a plain ANN for images?",opts:["Patterns are small and repeat, and subsampling keeps the object","CNNs use no weights","ANNs can't take numbers","No difference"],correct:0,part:"p5",why:"The three properties."},
 {text:"6 filters 5 × 5 on 32 × 32 × 3 give:",opts:["28 × 28 × 6","32 × 32 × 6","28 × 28 × 3","6 × 6 × 28"],correct:0,part:"p6",why:"(32 − 5) + 1 = 28."},
 {text:"(N − F)/stride + 1 for N = 7, F = 3, stride 2:",opts:["3","5","2.5","4"],correct:0,part:"p8",why:"4/2 + 1."},
 {text:"32 × 32 × 3, 10 filters 5 × 5, pad 2: number of parameters:",opts:["760","750","250","76"],correct:0,part:"p8",why:"(75 + 1) × 10."},
 {text:"Max pooling operates:",opts:["On each activation map independently","On all maps together","On the filters","On the labels"],correct:0,part:"p9",why:"Independently."},
 {text:"Mean pooling on [[1, 3], [6, 2]]:",opts:["3","6","1","12"],correct:0,part:"p9",why:"12/4."},
 {text:"After the last pooling layer in a CNN:",opts:["Flatten, then fully connected","Always another conv","Clustering","Nothing"],correct:0,part:"p10",why:"Classification."},
 {text:"The 1 × 28 × 28 example: flatten size:",opts:["1600","784","3200","800"],correct:0,part:"p11",why:"64 × 5 × 5."},
 {text:"Sheet 4 Q3: parameters in CONV1:",opts:["2432","2400","800","76"],correct:0,part:"p12",why:"76 × 32."},
 {text:"Sheet 4 Q4A: output size:",opts:["3 × 3","5 × 5","2 × 2","4 × 4"],correct:0,part:"p13",why:"(5 − 3) + 1."}]
},
keyPoints:{
ar:[
 "DL ⊂ ML: neural networks كتير الطبقات بتتعلم الـ features لوحدها؛ قوي في الصور والكلام والنصوص.",
 "أنواع: FFNN، CNN (صور)، RNN (sequences؛ LSTM/GRU)، GAN (generator ضد discriminator)، Autoencoder (unsupervised)، Transformer (self-attention).",
 "مميزات: accuracy، automated feature engineering، scalability، flexibility.",
 "الصورة = matrix [0, 255]، RGB = H × W × 3. CNN: patterns صغيرة، متكررة، والـ subsampling مش بيغيّر الـ object.",
 "Conv: filter (عمقه = عمق الـ input) بيتحرك، multiply + sum. عدد الـ filters = عمق الـ output.",
 "Output = (N + 2P − F)/S + 1. Params = (F·F·depth + 1) × filters (مثلاً 760، 2432).",
 "Pooling: max / mean / sub-sampling على كل map لوحدها؛ 2 × 2 stride 2 بيقسم الحجم على 2.",
 "CNN = feature extraction (conv + ReLU + pool) ← flatten ← FC (softmax). مثال 1 × 28 × 28 ← 1600."],
en:[
 "DL ⊂ ML: many-layered neural networks that learn features themselves; strong on images, speech and text.",
 "Types: FFNN, CNN (images), RNN (sequences; LSTM/GRU), GAN (generator vs discriminator), autoencoder (unsupervised), transformer (self-attention).",
 "Advantages: accuracy, automated feature engineering, scalability, flexibility.",
 "An image is a [0, 255] matrix; RGB = H × W × 3. CNNs: patterns are small, repeat, and subsampling keeps the object.",
 "Conv: a filter (depth = input depth) slides, multiply + sum. Number of filters = output depth.",
 "Output = (N + 2P − F)/S + 1. Params = (F·F·depth + 1) × filters (e.g. 760, 2432).",
 "Pooling: max / mean / sub-sampling on each map separately; 2 × 2 stride 2 halves the size.",
 "CNN = feature extraction (conv + ReLU + pool) → flatten → FC (softmax). Example 1 × 28 × 28 → 1600."]
},
glossary:[
 ["Deep learning","neural networks بـ layers كتير","Neural networks with many layers"],
 ["CNN","شبكة للصور بالـ convolution","Network for images using convolution"],
 ["RNN / LSTM / GRU","شبكات للـ sequences","Networks for sequences"],
 ["GAN","generator و discriminator بيتنافسوا","Generator and discriminator competing"],
 ["Autoencoder","ضغط لـ latent ثم إعادة بناء","Compress to latent, then reconstruct"],
 ["Transformer","self-attention (GPT، BERT)","Self-attention (GPT, BERT)"],
 ["Filter / kernel","weights صغيرة بتتحرك على الصورة","Small weights slid over the image"],
 ["Feature / activation map","ناتج filter واحد","The output of one filter"],
 ["Stride","خطوة تحريك الـ filter","Step size of the filter"],
 ["Padding","إطار أصفار حوالين الصورة","A border of zeros around the image"],
 ["Max / mean pooling","أكبر قيمة / متوسط كل block","Max / mean of each block"],
 ["Flatten","تحويل الـ maps لـ vector","Turning maps into a vector"],
 ["Fully connected (FC)","layer كل node فيها متوصلة بالكل","A layer fully connected to the previous"],
 ["Softmax","احتمالات للـ classes مجموعها 1","Class probabilities that sum to 1"]
],
tables:[
 {title:{ar:"معادلات الـ CNN",en:"CNN formulas"},head:{ar:["الحاجة","المعادلة"],en:["Quantity","Formula"]},en:[0,1],
  rows:[["Conv output","(N + 2P − F)/S + 1"],["Pool output","(N − F)/S + 1"],["Output depth","number of filters"],["Params per filter","F × F × input depth + 1"],["Layer params","(F·F·depth + 1) × filters"]]}
]
};
