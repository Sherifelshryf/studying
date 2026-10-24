/* Machine Learning · Lecture 1 · Introduction (Fall 2025)
   Source: course slides "Machine Learning, Fall 2025, Lecture 1 - Introduction".
   Build with: node tools/build.mjs */

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الكورس ماشي على إيه، والدرجات رايحة فين",
 idea:"الكورس بيمشي من أبسط algorithm لحد الـ deep learning، والدرجة متوزعة على شغل طول الترم مش على امتحان واحد.",
 body:`<p>أهداف الكورس زي ما هي مكتوبة في السلايد الأول: تفهم المفاهيم الأساسية للـ machine learning، وتعرف تنفذ الـ algorithms بـ <span class="en">PyTorch</span> و<span class="en">Scikit-Learn</span>، وتبني models على <span class="en">real-world datasets</span>، وتفهم الـ <span class="en">trade-offs</span> والحدود بتاعة كل technique، وتقيّم الموديلات وتختار الأنسب للمشكلة اللي قدامك.</p>
 <p>المواضيع ١١ بند، مرتبين كده:</p>
 <ul><li><span class="en">Machine Learning Basics</span></li><li><span class="en">Classifying with k-Nearest Neighbors</span></li><li><span class="en">Decision trees</span> (تقسيم الـ dataset feature ورا feature)</li><li><span class="en">Naïve Bayes</span> (التصنيف باستخدام probability theory)</li><li><span class="en">Logistic regression</span></li><li><span class="en">Support vector machines</span></li><li><span class="en">Model Evaluation and Improvement</span>: Cross-validation, Grid Search, Evaluation Metrics, Scoring</li><li><span class="en">Ensemble learning</span> و<span class="en">AdaBoost</span></li><li><span class="en">Introduction to Neural Networks</span> لبناء NN للـ binary و multiclass classification</li><li><span class="en">Convolutional Neural Network (CNN)</span></li><li><span class="en">Pretrained models</span> زي <span class="en">VGG</span> و<span class="en">AlexNet</span></li></ul>
 <p>المراجع: الـ handouts بتاعة الـ lectures والـ labs، وكتابين. الأول <span class="en">Machine Learning with PyTorch and Scikit-Learn</span> لـ Liu Yuxi و Sebastian Raschka و Vahid Mirjalili، والتاني <span class="en">Machine Learning in Action</span> لـ Peter Harrington.</p>
 <table><tr><th>البند</th><th>النسبة</th></tr><tr><td class="en">Quizzes</td><td>10%</td></tr><tr><td class="en">Assignments</td><td>10%</td></tr><tr><td class="en">Project</td><td>20%</td></tr><tr><td class="en">Midterm</td><td>20%</td></tr><tr><td class="en">Final</td><td>40%</td></tr></table>`,
 example:"لاحظ إن الـ Project لوحده بـ 20%، نفس الـ Midterm. يعني المشروع العملي بيتحسب زي امتحان كامل، والترتيب ده معناه إن اللي بيشتغل على الكود طول الترم بيدخل الـ Final وهو مرتاح.",
 mistake:"الطالب بيفتكر إن الـ labs حاجة جانبية والمحاضرات هي الأساس. بس الـ labs هي اللي فيها الـ implementation بـ PyTorch و Scikit-Learn، والمشروع 20% متبني عليها.",
 linkback:"دي نقطة البداية، فمفيش حاجة قبلها. خزّن في دماغك إن الكورس ماشي من algorithms بسيطة للـ neural networks، عشان لما نشوف خريطة الـ ML Algorithms في الآخر تلاقيها نفس الترتيب.",
 q:{text:"الـ Final بياخد كام من الدرجة النهائية؟",opts:["20%","30%","40%","50%"],correct:2,why:"الـ Final بـ 40%، والباقي موزع: Midterm 20%, Project 20%, Quizzes 10%, Assignments 10%."}},

{id:"p2",title:"AI و ML و Deep Learning و Data Science",
 idea:"دوائر جوه بعض: الـ Deep Learning جوه الـ Machine Learning، والـ Machine Learning جوه الـ AI. أما الـ Data Science فدايرة منفصلة بتتقاطع معاهم.",
 body:`<p>السلايد بيرسم ٣ دوائر متداخلة. الدايرة الكبيرة <span class="en">Artificial Intelligence</span>، وجواها <span class="en">Machine Learning</span>، وجوه دي <span class="en">Deep Learning</span>. جنبهم دايرة متقطعة اسمها <span class="en">Data Science</span>، وفيها <span class="en">Big Data</span> و<span class="en">Domain Analysis</span> و<span class="en">Data Acquisition</span> و<span class="en">Data Transformation</span> و<span class="en">Data Visualizations</span>. المنطقة اللي الدايرتين بيتقاطعوا فيها هي <span class="en">Data Preparation</span>.</p>
 <p>الـ AI نفسها فيها فروع كتير غير الـ ML: <span class="en">Speech</span> (text to speech و speech to text)، و<span class="en">Vision</span> (image recognition و machine vision)، و<span class="en">Language Processing (NLP)</span> (classification و translation و data extraction)، و<span class="en">Expert Systems</span>، و<span class="en">Planning &amp; Optimization</span>، و<span class="en">Robotics</span>. والـ Machine Learning نفسها فيها <span class="en">Predictive Analytics</span> و<span class="en">Deep Learning</span>.</p>
 <p>التعريفين من السلايد:</p>
 <ul><li><span class="en">AI</span>: مجموعة كل المهام اللي الكمبيوتر يقدر ياخد فيها قرار.</li><li><span class="en">ML</span>: مجموعة كل المهام اللي الكمبيوتر ياخد فيها قرار <strong>بناءً على data</strong>.</li></ul>
 <p>الفرق بين التعريفين كلمة واحدة: <span class="en">based on data</span>. فلو برنامج بياخد قرار من قواعد انت كاتبها بإيدك، ده AI بس مش ML.</p>`,
 example:"الـ Expert System القديم اللي بيشخّص عطل في عربية بقواعد كتبها مهندس (لو الصوت كذا وكذا يبقى العطل كذا) ده AI. لما تجيب بيانات ١٠ آلاف عربية اتصلحت وتخلي البرنامج يستنتج القواعد لوحده، هنا بقى ML.",
 mistake:"خلط Deep Learning مع ML كأنهم نوعين مختلفين. الـ Deep Learning جوه الـ ML، مش جنبها. والخطأ التاني إن الطالب يفتكر الـ Data Science نوع من الـ ML، وهي مجال متقاطع معاها في جزء الـ Data Preparation.",
 linkback:"في الجزء اللي فات شفنا إن الكورس بينتهي بـ CNN و pretrained models، ودي كلها Deep Learning. يعني إحنا داخلين من الدايرة الكبيرة ونازلين للصغيرة على طول الترم.",
 q:{text:"الـ Deep Learning تقع فين بالظبط؟",opts:["جوه الـ Data Science","جوه الـ Machine Learning اللي هي جوه الـ AI","دايرة مستقلة بره الـ AI","هي نفسها الـ AI بمسمى تاني"],correct:1,why:"الترتيب من الكبير للصغير: AI ← ML ← Deep Learning. والـ Data Science دايرة تانية بتتقاطع معاهم عند الـ Data Preparation."}},

{id:"p3",title:"الإنسان بياخد قرار إزاي، وليه ده مهم",
 idea:"البني آدم بياخد قرار بطريقتين: بالـ logic and reasoning، أو بالـ experience. الـ ML بتقلّد الطريقة التانية.",
 body:`<p>السلايد بيقول إن قراراتنا بتيجي من واحدة من الاتنين دول: <span class="en">logic and reasoning</span> يعني استنتاج منطقي، أو <span class="en">experience</span> يعني خبرة سابقة.</p>
 <p>والرسمة بتوضح الخبرة على ٣ خطوات، وهي نفس خطوات أي model:</p>
 <ul><li><span class="en">Remember</span>: الراجل فاكر إنها نزلت مطرة أغلب أيام الأسبوع اللي فات. دي الـ data.</li><li><span class="en">Formulate</span>: بيستنتج إنها بتمطر معظم الوقت. دي القاعدة، يعني الـ model.</li><li><span class="en">Predict</span>: يقول غالباً هتمطر النهارده. ده الـ prediction على يوم جديد.</li></ul>
 <p>الخطوات التلاتة دول هما حرفياً اللي بيحصل في أي supervised model: بياخد بيانات قديمة، يطلّع منها قاعدة، يستخدم القاعدة على حالة جديدة.</p>`,
 example:"سواق التاكسي اللي شغال من ١٥ سنة ميعرفش معادلات، بس بيقولك الطريق ده الساعة ٨ الصبح زحمة. هو عمل Remember لأيام كتير، وعمل Formulate لقاعدة، وبيعمل Predict على النهارده.",
 mistake:"الطالب بيحفظ الكلمات التلاتة من غير ما يربطها بمراحل الموديل. لما نوصل لـ Training و Testing هتلاقي إن Remember و Formulate دول الـ training، و Predict ده الـ testing.",
 linkback:"في الجزء اللي فات قلنا إن الفرق بين AI و ML كلمة based on data. هنا بقى بنشوف الـ data دي بتستخدم إزاي: بتتخزن، بتتحول لقاعدة، والقاعدة بتتطبق على حالة جديدة.",
 q:{text:"المرحلة اللي الموديل بيطلّع فيها قاعدة من اللي شافه اسمها إيه؟",opts:["Remember","Formulate","Predict","Deploy"],correct:1,why:"Remember هي تخزين الملاحظات، Formulate هي صياغة القاعدة، Predict هي استخدام القاعدة على حالة جديدة."}},

{id:"p4",title:"Classical Programming مقابل Machine Learning",
 idea:"في البرمجة العادية انت بتدي Rules + Data وتاخد Answers. في الـ ML بتدي Data + Answers وتاخد Rules.",
 body:`<p>دي أهم رسمة في المحاضرة. اتجاه السهم هو الفرق كله:</p>
 <table><tr><th>الطريقة</th><th>الداخل</th><th>الخارج</th></tr><tr><td class="en">Classical Programming</td><td class="en">Rules + Data</td><td class="en">Answers</td></tr><tr><td class="en">Machine Learning</td><td class="en">Data + Answers</td><td class="en">Rules</td></tr></table>
 <p>والسلايد بيعرّف إن الـ ML systems بتتعلم إزاي تجمّع الـ input عشان تطلّع <span class="en">useful predictions</span> على <span class="en">never-before-seen data</span>. الجزء الأخير ده مهم: النجاح مش إنه يحفظ البيانات اللي اتدرب عليها، النجاح إنه يشتغل صح على بيانات مشافهاش قبل كده.</p>
 <p>تعريفين لازم تفرّق بينهم:</p>
 <ul><li><span class="en">MODEL</span>: مجموعة قواعد بتمثّل الـ data بتاعتنا وتتستخدم في عمل predictions.</li><li><span class="en">ALGORITHM</span>: إجراء بيُستخدم لحل مشكلة، وغالباً هدفه إنه يبني model.</li></ul>
 <p>يعني الـ algorithm هو الطريقة، والـ model هو الناتج. الـ algorithm زي الوصفة، الـ model زي الأكلة الجاهزة اللي هتقدمها للناس.</p>`,
 example:"فلتر الـ spam. بالطريقة القديمة كنت هتكتب بإيدك: لو الرسالة فيها كلمة مجاناً ومفيهاش اسمي، حطها spam. بالـ ML بتدي الجهاز ١٠ آلاف رسالة كل واحدة مكتوب جنبها spam أو not spam، وهو يطلّع القواعد لوحده.",
 mistake:"خلط الـ Model بالـ Algorithm في الامتحان. الـ KNN مثلاً algorithm، أما الحاجة اللي طلعت بعد ما شغّلت الـ KNN على بياناتك ده الـ model. وخطأ تاني: الطالب يفتكر إن الموديل الكويس هو اللي بيجيب نتيجة مظبوطة على بيانات التدريب، والمطلوب هو الأداء على بيانات جديدة.",
 linkback:"خطوات Remember و Formulate و Predict اللي فاتت هي بالظبط الصندوق الأزرق بتاع الـ Machine Learning في الرسمة: الـ Data والـ Answers داخلين، والـ Rules طالعة.",
 q:{text:"لو دخلت Data مع Answers وطلعت Rules، انت بتعمل إيه؟",opts:["Classical Programming","Machine Learning","Data Visualization","Expert System"],correct:1,why:"ده تعريف الـ ML بالظبط. الـ Classical Programming عكسه: Rules + Data تدخل، والـ Answers تطلع."}},

{id:"p5",title:"ML Terminologies",
 idea:"أي dataset فيها أعمدة داخلة اسمها features ورمزها x، وعمود واحد عايزين نتنبأ بيه اسمه label ورمزه y.",
 body:`<p>الجدول ده هتلاقيه معاك في كل محاضرة جاية، فخليه محفوظ:</p>
 <table><tr><th>المصطلح</th><th>التعريف</th></tr>
 <tr><td class="en">Label / Target / Output Variable / "y"</td><td>النتيجة اللي عايزين نتنبأ بيها</td></tr>
 <tr><td class="en">Feature / Input Variable / "x"</td><td>البيانات الداخلة اللي بتساعد على التنبؤ</td></tr>
 <tr><td class="en">Feature Engineering / Transformation</td><td>إعادة تشكيل البيانات الخام عشان تدي insights أكتر</td></tr>
 <tr><td class="en">Dimensionality</td><td>عدد الـ features</td></tr>
 <tr><td class="en">Model Weights / Parameters</td><td>مجموعة أرقام جوه الموديل بيستخدمها في التنبؤ</td></tr>
 <tr><td class="en">Model Training</td><td>تطبيق optimization techniques للوصول لأفضل مجموعة weights</td></tr></table>
 <p>خد بالك إن للحاجة الواحدة أكتر من اسم. الـ label هو نفسه الـ target هو نفسه الـ y، والدكتور ممكن يستخدم أي اسم فيهم في أي وقت.</p>`,
 example:"جدول شقق فيه: المساحة بالمتر، الدور، عدد الغرف، وسعر الشقة. التلاتة الأولانيين features والسعر هو الـ label. والـ dimensionality هنا = 3. ولو عملت عمود جديد اسمه سعر المتر = السعر ÷ المساحة، تبقى عملت feature engineering.",
 mistake:"حساب أعمدة زي الـ ID أو رقم السجل ضمن الـ features. ده رقم مالوش علاقة بالنتيجة وبيضر الموديل. وخطأ تاني: الطالب يحسب الـ label ضمن الـ dimensionality، والـ dimensionality بتعد الـ features بس.",
 linkback:"الـ Rules اللي الموديل بيطلّعها في الجزء اللي فات بتتخزن في شكل أرقام، والأرقام دي هي الـ weights أو الـ parameters اللي في الجدول.",
 q:{text:"عندك جدول: المساحة، عدد الغرف، الدور، والسعر. والمطلوب نتنبأ بالسعر. الـ dimensionality كام؟",opts:["1","3","4","مش محددة"],correct:1,why:"الـ dimensionality = عدد الـ features = 3 (المساحة، عدد الغرف، الدور). السعر هو الـ label ومش بيتعد."}},

{id:"p6",title:"ML Pipeline",
 idea:"دورة حياة أي مشروع ML خمس خطوات، وهي دايرة مش خط مستقيم.",
 body:`<p>الـ <span class="en">Machine Learning Life Cycle</span> في السلايد بالترتيب:</p>
 <ul><li><span class="en">1. Define Project Objectives</span>: انت بتحل مشكلة إيه أصلاً وإيه اللي يعتبر نجاح.</li><li><span class="en">2. Acquire and Explore Data</span>: تجيب البيانات وتتفرج عليها.</li><li><span class="en">3. Data Preparation</span>: تنضفها وتجهزها.</li><li><span class="en">4. Model Selection and Training</span>: تختار الموديل وتدرّبه.</li><li><span class="en">5. Model Deployment</span>: تنزّله للناس تستخدمه.</li></ul>
 <p>والسهم من الخطوة الخامسة بيرجع للأولى تاني، فالشغل ميخلصش عند الـ deployment.</p>`,
 example:"لو مستشفى عايزة تتوقع المرضى اللي هيرجعوا تاني خلال شهر: الخطوة الأولى تحديد يعني إيه نجاح (نقلل الرجوع بكام في المية)، وبعدين تجيب ملفات المرضى، تنضفها، تدرّب الموديل، وتحطه في النظام اللي الممرضين بيستخدموه.",
 mistake:"الطالب بيبدأ من الخطوة ٤ على طول. بيفتح الـ notebook ويجرب models من غير ما يعرف هو بيحل إيه ولا شاف البيانات أصلاً. أغلب الوقت الحقيقي في أي مشروع بيروح للخطوتين ٢ و ٣.",
 linkback:"الخطوة ٣ (Data Preparation) هي بالظبط المنطقة اللي شفناها متقاطعة بين الـ Machine Learning والـ Data Science في رسمة الدوائر.",
 q:{text:"أول خطوة في الـ ML Pipeline إيه؟",opts:["Acquire and Explore Data","Model Selection and Training","Define Project Objectives","Data Preparation"],correct:2,why:"الترتيب: Define Project Objectives ← Acquire and Explore Data ← Data Preparation ← Model Selection and Training ← Model Deployment."}},

{id:"p7",title:"ML Applications: ستة أنواع من المشاكل",
 idea:"أي مشكلة ML في الشغل بتقع تحت واحد من ٦ أنواع، والمحاضرة بتدي مثال من Amazon لكل نوع.",
 body:`<table><tr><th>Problem type</th><th>المعنى</th><th>مثال من السلايد</th></tr>
 <tr><td class="en">Ranking</td><td>تساعد المستخدم يلاقي أكتر العناصر صلة بيه</td><td class="en">Ranking algorithm within Amazon Search</td></tr>
 <tr><td class="en">Recommendation</td><td>تدي المستخدم العناصر اللي غالباً هتعجبه</td><td class="en">Recommendations across the website</td></tr>
 <tr><td class="en">Classification</td><td>تحدد العنصر ده بيتبع أنهي فئة</td><td class="en">Product classification for our catalog</td></tr>
 <tr><td class="en">Regression</td><td>تتنبأ بقيمة رقمية للعنصر</td><td class="en">Predicting sales for specific ASINs</td></tr>
 <tr><td class="en">Clustering</td><td>تحط العناصر الشبه بعض مع بعض</td><td class="en">Close-matching for near-duplicates</td></tr>
 <tr><td class="en">Anomaly Detection</td><td>تلاقي العناصر غير المعتادة</td><td class="en">Fruit freshness</td></tr></table>
 <p>مثال الـ Regression في السلايد بيتوقع المبيعات لمنتج معين، وبيحط تحته تلات عوامل بتأثر على الرقم: <span class="en">Seasonality</span> و<span class="en">Out of stock</span> و<span class="en">Promotions</span>.</p>
 <p>ومثال الـ Anomaly Detection على فحص الفاكهة: الكاميرا بتشوف الفراولة وتحكم عليها <span class="en">Good</span> ولا <span class="en">Damage</span> ولا <span class="en">Serious Damage</span> ولا <span class="en">Decay</span>، بدل ما حد يقف يبص بعينه.</p>`,
 example:"الفرق بين Ranking و Recommendation بيلخبط الناس. لما تدوّر بنفسك على قميص وييجي ترتيب النتايج، ده Ranking لأنه رد على طلب منك. لما تفتح الصفحة الرئيسية ويجيلك عرض من غير ما تطلب، ده Recommendation.",
 mistake:"اعتبار الـ Classification والـ Clustering نفس الحاجة لأن الاتنين بيجمّعوا. الـ Classification بيحط العنصر في فئة انت محددها قبل كده ومعاك labels، أما الـ Clustering فمعندهوش أسماء فئات أصلاً وبيكتشف المجموعات لوحده.",
 linkback:"الـ Classification والـ Regression اللي في الجدول ده هما نفسهم اللي هنشرحهم بالتفصيل تحت الـ Supervised Learning، والـ Clustering هيبقى تحت الـ Unsupervised.",
 q:{text:"موقع عايز يكتشف إن تلات صفحات منتجات دول نفس المعطف المكرر، من غير ما يكون عنده قايمة فئات جاهزة. ده أنهي نوع؟",opts:["Classification","Clustering","Ranking","Regression"],correct:1,why:"مفيش فئات محددة قبل كده، والمطلوب تجميع الشبه ببعضه. ده Clustering، وهو نفس مثال close-matching for near-duplicates في السلايد."}},

{id:"p8",title:"ML Types: التلات أنواع الكبيرة",
 idea:"الفرق بين الأنواع التلاتة هو شكل البيانات اللي داخلة: labeled، ولا unlabeled، ولا مفيش بيانات جاهزة والموديل بيجرب في environment.",
 body:`<p>السلايد بيقسم الـ machine learning لتلاتة:</p>
 <ul><li><span class="en">Supervised learning</span>: بيشتغل بـ <span class="en">labeled data</span>.</li><li><span class="en">Unsupervised learning</span>: بيشتغل بـ <span class="en">unlabeled data</span>.</li><li><span class="en">Reinforcement learning</span>: بيتفاعل مع environment وبياخد feedback.</li></ul>
 <p>ورسمة الكلاب والقطط بتوضح الفرق بين شكل البيانات:</p>
 <ul><li>بيانات مكتوب جنب كل صورة <span class="en">Dog</span> أو <span class="en">Cat</span>: دي labeled والـ label هنا فئة.</li><li>بيانات مكتوب جنب كل صورة <span class="en">18 pounds</span> أو <span class="en">12 pounds</span>: دي كمان labeled بس الـ label هنا رقم.</li><li>نفس الصور من غير أي كتابة: دي <span class="en">unlabeled</span>.</li></ul>
 <p>يبقى كلمة labeled متعنيش فئات بس. أي قيمة مكتوبة جنب الـ sample وعايزين نتنبأ بيها تعتبر label، سواء كانت كلمة أو رقم.</p>`,
 example:"عندك ١٠ آلاف صورة أشعة. لو دكتور قعد وكتب جنب كل صورة سليم أو مريض، البيانات بقت labeled وتقدر تعمل supervised. لو الصور موجودة من غير أي تقرير، أقصى حاجة تعملها هي unsupervised تجمّع الصور الشبه بعض.",
 mistake:"الطالب بيفتكر إن الـ labeled data لازم تكون فئات. الصورة التانية في السلايد labeled برضه رغم إن الـ label رقم بالباوند، وده اللي هيفرق بعدين بين classification و regression.",
 linkback:"الستة أنواع اللي فاتت بيتوزعوا هنا: Classification و Regression و Ranking تحت supervised، والـ Clustering و Anomaly Detection تحت unsupervised.",
 q:{text:"عندك مجموعة صور من غير أي بيانات مكتوبة جنبها. تقدر تستخدم إيه؟",opts:["Supervised learning","Unsupervised learning","Reinforcement learning","مش هينفع تعمل حاجة"],correct:1,why:"من غير labels مفيش supervised. الـ unsupervised هو اللي بيشتغل على unlabeled data ويكتشف المجموعات لوحده."}},

{id:"p9",title:"Supervised Learning: Training و Testing",
 idea:"في الـ training بتدي الموديل x و y مع بعض عشان يطلّع الـ parameters. في الـ testing بتدي x بس مع الـ parameters، وهو يطلّع y المتوقعة.",
 body:`<p>رسمة السلايد بتفصل بين مرحلتين:</p>
 <p><strong>Training:</strong> بيدخل <span class="en">training data x<sub>i</sub></span> ومعاه <span class="en">ground truth labels y<sub>i</sub></span>، يعني الإجابات الصح. الـ ML Algorithm بيشتغل وبيطلع <span class="en">θ</span> يعني الـ <span class="en">parameters</span>.</p>
 <p><strong>Testing:</strong> بيدخل <span class="en">test data x<sub>i</sub></span> ومعاه <span class="en">learned parameters θ</span>. الناتج <span class="en">ŷ<sub>i</sub></span> يعني <span class="en">predicted label</span>.</p>
 <p>خد بالك من حاجة: في الـ testing مفيش y داخلة. الـ y الحقيقية بتفضل عندك انت عشان تقارن بيها بعدين وتعرف الموديل غلط قد إيه. الموديل نفسه ميشفهاش.</p>
 <p>والسلايد بيقول إن الـ supervised learning بينقسم لـ <span class="en">classification</span> و<span class="en">regression</span> على حسب نوع الكمية اللي بنتنبأ بيها.</p>`,
 example:"امتحان. الـ training زي المسائل المحلولة اللي بتذاكر منها، شايف السؤال وشايف الحل. الـ testing زي ورقة الامتحان، شايف السؤال بس. والـ θ هي اللي استقر في دماغك بعد المذاكرة.",
 mistake:"اختبار الموديل على نفس بيانات التدريب. وقتها النتيجة هتطلع عالية وهتفرح، بس الرقم ده بيقيس الحفظ مش الفهم. ده اللي قصده السلايد بـ never-before-seen data.",
 linkback:"الـ θ دي هي نفسها الـ Model Weights / Parameters من جدول الـ terminologies، والـ Model Training هناك كان تعريفه الوصول لأفضل مجموعة منها بالـ optimization.",
 q:{text:"الـ θ (parameters) بتتحدد في أنهي مرحلة؟",opts:["Testing","Training","Deployment","Data Preparation"],correct:1,why:"في الـ training بيدخل x مع y الحقيقية ويطلع θ. في الـ testing الـ θ بتكون جاهزة وبتدخل مع x عشان يطلع ŷ."}},

{id:"p10",title:"Classification مقابل Regression",
 idea:"السؤال الوحيد اللي بيفرّق بينهم: المخرج رقم على خط متصل ولا فئة من فئات محددة؟",
 body:`<p>من السلايد: لو المخرج <span class="en">y</span> كمية <span class="en">discrete</span> (يعني <span class="en">K distinct classes</span>) تبقى <span class="en">classification problem</span>. ولو المخرج كمية <span class="en">continuous</span> (زي رقم حقيقي، مثلاً سعر سهم) تبقى <span class="en">regression problem</span>.</p>
 <table><tr><th></th><th class="en">Classification</th><th class="en">Regression</th></tr>
 <tr><td>بيعمل إيه</td><td>بيحط البيانات في فئات أو classes محددة</td><td>بيتنبأ بقيمة مستمرة</td></tr>
 <tr><td>السؤال اللي بيرد عليه</td><td>العنصر ده تابع لأنهي فئة؟</td><td>القيمة الرقمية المتوقعة كام؟</td></tr>
 <tr><td>مثال من السلايد</td><td>هل الجو هيبقى حر ولا برد بكرة؟</td><td>درجة الحرارة بكرة هتبقى كام؟</td></tr></table>
 <p>لاحظ المثالين دول: نفس الموضوع بالظبط (الجو بكرة)، والفرق في شكل الإجابة المطلوبة. فالسؤال مش الموضوع إيه، السؤال المخرج شكله إيه.</p>
 <h3>تمرين السلايد: صنّف كل حالة</h3>
 <div class="drill" data-drill="cr"></div>`,
 example:"درجتك في المادة. لو عايز تتنبأ بالدرجة من 100 فده Regression. لو عايز تتنبأ بالتقدير (امتياز، جيد جداً، جيد) فده Classification. نفس الطالب ونفس البيانات، ومع ذلك نوع المشكلة اتغير.",
 mistake:"الحالة التالتة في التمرين هي الفخ. تتوقع السن من صورة = Regression لأن السن رقم. تتوقع هو في ثانوي ولا جامعة ولا خريج = Classification لأن دي تلات فئات، رغم إن الاتنين بيتكلموا عن العمر.",
 linkback:"ده تفصيل للفرع الأول من الـ Supervised Learning اللي شفناه في الجزء اللي فات. وهو كمان بيفسر ليه السلايد عرض صورتين labeled في رسمة الكلاب: واحدة labels بتاعتها فئات وواحدة labels بتاعتها أرقام.",
 q:{text:"عندك بيانات مساحات شقق والمطلوب تتوقع السعر. المشكلة دي إيه؟",opts:["Classification","Regression","Clustering","Anomaly Detection"],correct:1,why:"السعر قيمة continuous، فدي regression. لو كان المطلوب غالية ولا رخيصة كانت بقت classification."}},

{id:"p11",title:"Unsupervised Learning",
 idea:"من غير labels، الموديل ميقدرش يقولك ده إيه، بس يقدر يقولك دول شبه بعض ودول لأ.",
 body:`<p>تعريف السلايد: فرع الـ machine learning اللي بيشتغل بـ <span class="en">unlabeled data</span>. والرسمة بتحط على لسان الموديل جملة معناها: معرفش انت ادتني إيه، بس أقدر أقولك إن الاتنين دول مختلفين عن الاتنين اللي على الناحية التانية.</p>
 <table><tr><th class="en">Regression</th><th class="en">Classification</th><th class="en">Clustering</th></tr>
 <tr><td>بيتنبأ بـ <strong>continuous output value</strong> من الـ input features</td><td>بيحط الـ input في <strong>discrete categories or classes</strong> محددة مسبقاً</td><td>بيجمّع النقط الشبه بعض في <strong>clusters</strong> من غير labels محددة مسبقاً</td></tr>
 <tr><td class="en">Supervised Learning</td><td class="en">Supervised Learning</td><td class="en">Unsupervised Learning</td></tr>
 <tr><td>How Many?</td><td>What Category?</td><td>In What Group?</td></tr></table>
 <p>وفيه نوع تاني تحت الـ unsupervised اسمه <span class="en">Dimensionality Reduction</span>، وشغلته تقليل عدد الـ features في الـ dataset.</p>`,
 example:"شركة موبايلات عندها بيانات استهلاك ٥ مليون عميل من غير ما حد يصنفهم. الـ clustering بيطلّع ٤ مجموعات بتتصرف بشكل مختلف. التسمية (دول شباب بيستخدموا نت كتير) دي شغل البني آدم بعد كده، مش شغل الموديل.",
 mistake:"الطالب بيتوقع إن الـ clustering هيطلّع أسماء للمجموعات. هو بيطلّع أرقام مجموعات بس (Cluster 1, Cluster 2)، والمعنى انت اللي بتديهوله.",
 linkback:"الأسئلة التلاتة في آخر الجدول هي أسرع طريقة تفتكر بيها الفرق: How Many للـ Regression، What Category للـ Classification، In What Group للـ Clustering.",
 q:{text:"الـ Dimensionality Reduction بتعمل إيه؟",opts:["بتقلل عدد الـ samples في الـ dataset","بتقلل عدد الـ features في الـ dataset","بتقلل عدد الـ classes","بتقلل وقت التدريب عن طريق حذف labels"],correct:1,why:"الـ dimensionality هي عدد الـ features زي ما قال جدول الـ terminologies، فتقليلها يعني تقليل عدد الـ features."}},

{id:"p12",title:"Reinforcement Learning",
 idea:"مفيش dataset جاهزة. الموديل بيتحرك في environment، وبياخد reward أو عقاب، وبيتعلم من النتيجة.",
 body:`<p>تعريف السلايد: الـ <span class="en">reinforcement learning algorithms</span> بتتفاعل مع <span class="en">environment</span>، فبيبقى فيه <span class="en">feedback loop</span> بين نظام التعلم وخبراته.</p>
 <p>الرسمة روبوت على شبكة مربعات، وقدامه صندوق كنز وتنين. كل حركة بتجيب نتيجة، وبعد محاولات كتير بيعرف الطريق اللي بيوصّله للكنز من غير ما يعدي على التنين.</p>
 <p>الفرق الجوهري عن الاتنين اللي فاتوا: هنا مفيش حد قاله الإجابة الصح من الأول. هو بيكتشفها بالتجربة والنتيجة.</p>`,
 example:"لعبة شطرنج. محدش بيقول للموديل النقلة دي صح، بس في آخر اللعبة بيعرف كسب ولا خسر، وبيرجع يعدّل تقييمه للنقلات اللي عملها.",
 mistake:"الطالب بيحط الـ reinforcement learning تحت الـ unsupervised لأن مفيش labels. ده نوع تالت مستقل: الـ unsupervised عنده بيانات ثابتة بيحللها، أما الـ RL فبيولّد خبرته بنفسه من التفاعل.",
 linkback:"خلي بالك إن ده تالت نوع في رسمة الـ ML Types اللي شفناها: unsupervised و supervised و reinforcement.",
 q:{text:"موديل بيتعلم بالتجربة من غير بيانات متسمّاة، وبياخد reward على نتيجة كل حركة. ده إيه؟",opts:["Supervised learning","Unsupervised learning","Reinforcement learning","Dimensionality reduction"],correct:2,why:"وجود الـ environment والـ feedback loop هو علامة الـ reinforcement learning."}},

{id:"p13",title:"Machine Learning مقابل Deep Learning",
 idea:"الفرق العملي في مين بيستخرج الـ features: انت بإيدك في الـ ML، ولا الشبكة لوحدها في الـ Deep Learning.",
 body:`<p>من السلايد:</p>
 <ul><li><span class="en">Machine Learning</span> مناسبة للمشاكل اللي البيانات فيها محدودة والعلاقات جواها بسيطة نسبياً، وبتحتاج <span class="en">manual feature engineering</span>.</li><li><span class="en">Deep Learning</span> بتتفوق في الحالات اللي فيها <span class="en">large datasets with complex patterns</span>. بتعمل الـ feature extraction أوتوماتيك عن طريق طبقات neural networks، بس بتحتاج قدرة حسابية كبيرة.</li></ul>
 <p>ومثال الرسمة بيوضح ده: في الـ ML الطريق هو <span class="en">INPUT ← FEATURE EXTRACTION ← CLASSIFICATION ← OUTPUT</span>. في الـ Deep Learning الخطوتين الوسطانيين بيتجمعوا في صندوق واحد: <span class="en">FEATURE EXTRACTION + CLASSIFICATION</span>.</p>`,
 example:"لو عايز تعرف الصورة فيها عربية ولا لأ بالـ ML التقليدي، لازم حد يقعد يحدد: عدد الدواير (العجل)، نسبة الطول للعرض، الألوان الغالبة. في الـ CNN انت بتدي الصورة خام والشبكة بتكتشف بنفسها إن فيه حواف وعجل.",
 mistake:"الطالب بيستنتج إن الـ Deep Learning أحسن دايماً. السلايد بيحدد الشرط: بيانات كتير وأنماط معقدة وموارد حسابية. على ١٠٠٠ صف في ملف Excel، الـ decision tree البسيط غالباً هيبقى أحسن وأسرع وأسهل في التفسير.",
 linkback:"الـ manual feature engineering المذكور هنا هو نفسه البند اللي في جدول الـ terminologies: إعادة تشكيل البيانات الخام عشان تدي insights أكتر.",
 q:{text:"استخراج الـ features بيحصل أوتوماتيك في أنهي حالة؟",opts:["في الـ Machine Learning التقليدي","في الـ Deep Learning","في الاتنين بنفس الطريقة","في الـ Data Visualization"],correct:1,why:"الـ Deep Learning بيعمل feature extraction أوتوماتيك عبر الطبقات، أما الـ ML التقليدي فمحتاج manual feature engineering."}},

{id:"p14",title:"خريطة الـ ML Algorithms",
 idea:"كل algorithm هتدرسها في الكورس ليها مكان محدد على الخريطة دي، والمكان ده بيقولك هي بتحل نوع مشاكل إيه.",
 body:`<table><tr><th>الفرع</th><th>التقسيم</th><th>الـ Algorithms</th></tr>
 <tr><td rowspan="2" class="en">Supervised</td><td class="en">Regression</td><td class="en">Simple linear, Multiple linear, Polynomial, Lasso, Ridge</td></tr>
 <tr><td class="en">Classification</td><td class="en">Logistic regression, KNN, SVM, Kernel SVM, Naïve Bayes</td></tr>
 <tr><td rowspan="2" class="en">Unsupervised</td><td class="en">Clustering</td><td class="en">K-means, Hierarchical, GMM</td></tr>
 <tr><td class="en">Dimensionality Reduction</td><td class="en">PCA, Kernel PCA, LDA</td></tr>
 <tr><td class="en">Reinforcement</td><td>—</td><td class="en">Upper confidence bound, Thompson sampling, Q-Learning, Deep Q-Learning, A3C</td></tr></table>
 <p>وتحت الـ supervised فيه صندوقين زيادة:</p>
 <ul><li><span class="en">Ensemble Methods</span>: Decision Tree, Random Forest, XGBoost, CatBoost.</li><li><span class="en">Deep learning</span>: Artificial neural networks, Convolutional neural networks, Recurrent neural networks, Transformers + Attention.</li></ul>`,
 example:"قارن الخريطة دي بمواضيع الكورس في الجزء الأول: KNN، decision trees، naïve Bayes، logistic regression، SVM، ensemble و AdaBoost، وبعدين neural networks و CNN. الكورس كله ماشي في عمود الـ Supervised تقريباً.",
 mistake:"الـ Logistic regression. الاسم فيه كلمة regression، بس مكانها في العمود بتاع الـ Classification. دي من أكتر الأسئلة اللي بتتحط في الامتحانات.",
 linkback:"الخريطة دي هي تجميع لكل اللي فات: التلات أنواع من جزء الـ ML Types، وتحت الـ supervised التقسيمة بتاعة classification و regression من جزء الفرق بينهم.",
 q:{text:"الـ PCA بتقع تحت أنهي فرع؟",opts:["Supervised / Classification","Supervised / Regression","Unsupervised / Dimensionality Reduction","Reinforcement"],correct:2,why:"الـ PCA مع Kernel PCA و LDA كلهم تحت الـ Dimensionality Reduction في فرع الـ Unsupervised."}},

{id:"p15",title:"ML Project: الدورة الكاملة",
 idea:"المشروع عملية مستمرة. بعد الـ production الموديل بيضعف مع الوقت، فبترجع تدرّبه من أول وجديد.",
 body:`<p>السلايد بيرسم الخط ده وفوقه مكتوب <span class="en">Continuous Process</span>:</p>
 <ul><li><span class="en">Problem Definition</span></li><li><span class="en">Data Collection</span>: وتحتها <span class="en">Data Labeling</span> و<span class="en">Data Validation</span>.</li><li><span class="en">Data Preparation</span>: وتحتها <span class="en">EDA</span> و<span class="en">Data Processing</span> و<span class="en">Data Augmentation</span>.</li><li><span class="en">Training Model</span>: وتحتها <span class="en">Model Selection</span> و<span class="en">Cross Validation</span> و<span class="en">Hyperparameter Optimization</span>.</li><li><span class="en">Evaluation</span>: وتحتها <span class="en">Evaluation Metrics</span> و<span class="en">Feature Importance</span> و<span class="en">Performance Metrics</span> و<span class="en">Wrong Predictions</span>.</li><li><span class="en">Production</span>: وتحتها <span class="en">MLOps</span> و<span class="en">Revaluate</span>.</li><li><span class="en">Retraining</span>: وتحتها سؤال <span class="en">Performance Degradation?</span></li></ul>
 <p>وفيه سهمين راجعين: واحد من الـ Evaluation للـ Data Collection مكتوب عليه <span class="en">Improving Model</span>، وواحد من آخر الخط بيرجع للأول خالص.</p>
 <p>خد بالك إن الـ <span class="en">Wrong Predictions</span> مكتوبة كخطوة رسمية. تحليل الحالات اللي الموديل غلط فيها هو اللي بيقولك ترجع تجيب بيانات زيادة من نوع إيه.</p>`,
 example:"موديل بيتوقع طلبات الدليفري اتدرب على بيانات ٢٠٢٣. بعد سنة اتغيرت أسعار وفتحت فروع جديدة، فتوقعاته بقت وحشة. ده الـ Performance Degradation، والرد عليه Retraining على بيانات جديدة.",
 mistake:"اعتبار المشروع خلص عند الـ deployment. السلايد سمّاها Continuous Process بالنص، والجزء الأكبر من شغل أي ML engineer حقيقي بيبقى في المرحلة اللي بعد النزول.",
 linkback:"الـ pipeline الخماسي اللي شفناه قبل كده هو نفس الدورة دي بشكل مختصر. الفرق إن هنا الخطوات مفصّلة أكتر، وظهر فيها الـ retraining صراحةً.",
 q:{text:"الموديل نزل production وأداؤه بدأ يقل مع الوقت. بنعمل إيه؟",opts:["نشيل الموديل ونرجع للبرمجة العادية","Retraining على بيانات محدّثة","نزوّد عدد الـ features بس","نغير الـ evaluation metric عشان الرقم يتحسن"],correct:1,why:"الـ Performance Degradation بيوصّل لخطوة Retraining، والدورة بترجع لجمع بيانات وتدريب من جديد."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What the course covers and where the grades go",
 idea:"The course moves from the simplest algorithm up to deep learning, and the grade is spread across work all term rather than one exam.",
 body:`<p>The objectives, straight from the first slide: understand the fundamental concepts of machine learning, implement the algorithms with <span class="en">PyTorch</span> and <span class="en">Scikit-Learn</span>, build models on <span class="en">real-world datasets</span>, understand the <span class="en">trade-offs</span> and limitations of each technique, and evaluate models well enough to pick the best one for a given problem.</p>
 <p>The topics, 11 of them, in order:</p>
 <ul><li><span class="en">Machine Learning Basics</span></li><li><span class="en">Classifying with k-Nearest Neighbors</span></li><li><span class="en">Decision trees</span> (splitting the dataset one feature at a time)</li><li><span class="en">Naïve Bayes</span> (classifying with probability theory)</li><li><span class="en">Logistic regression</span></li><li><span class="en">Support vector machines</span></li><li><span class="en">Model Evaluation and Improvement</span>: Cross-validation, Grid Search, Evaluation Metrics, Scoring</li><li><span class="en">Ensemble learning</span> and <span class="en">AdaBoost</span></li><li><span class="en">Introduction to Neural Networks</span>, building an NN for binary and multiclass classification</li><li><span class="en">Convolutional Neural Network (CNN)</span></li><li><span class="en">Pretrained models</span> such as <span class="en">VGG</span> and <span class="en">AlexNet</span></li></ul>
 <p>References: the lecture and lab handouts, plus two books. <span class="en">Machine Learning with PyTorch and Scikit-Learn</span> by Liu Yuxi, Sebastian Raschka and Vahid Mirjalili, and <span class="en">Machine Learning in Action</span> by Peter Harrington.</p>
 <table><tr><th>Item</th><th>Weight</th></tr><tr><td class="en">Quizzes</td><td>10%</td></tr><tr><td class="en">Assignments</td><td>10%</td></tr><tr><td class="en">Project</td><td>20%</td></tr><tr><td class="en">Midterm</td><td>20%</td></tr><tr><td class="en">Final</td><td>40%</td></tr></table>`,
 example:"The Project carries 20% on its own, the same as the Midterm. The practical work counts as much as a full exam, which means someone who writes code all term walks into the Final with a cushion.",
 mistake:"Treating the labs as optional and the lectures as the real course. The labs are where the implementation in PyTorch and Scikit-Learn happens, and the 20% project is built on them.",
 linkback:"This is the starting point, so there is nothing before it. Keep in mind that the course runs from simple algorithms up to neural networks, because the ML Algorithms map in the last part follows the same order.",
 q:{text:"How much of the final grade does the Final exam carry?",opts:["20%","30%","40%","50%"],correct:2,why:"The Final is 40%. The rest: Midterm 20%, Project 20%, Quizzes 10%, Assignments 10%."}},

{id:"p2",title:"AI, ML, Deep Learning and Data Science",
 idea:"Circles inside circles: Deep Learning sits inside Machine Learning, which sits inside AI. Data Science is a separate circle that overlaps them.",
 body:`<p>The slide draws three nested circles. The big one is <span class="en">Artificial Intelligence</span>, inside it <span class="en">Machine Learning</span>, and inside that <span class="en">Deep Learning</span>. Beside them is a dashed circle called <span class="en">Data Science</span>, holding <span class="en">Big Data</span>, <span class="en">Domain Analysis</span>, <span class="en">Data Acquisition</span>, <span class="en">Data Transformation</span> and <span class="en">Data Visualizations</span>. The region where the two circles overlap is <span class="en">Data Preparation</span>.</p>
 <p>AI itself has branches besides ML: <span class="en">Speech</span> (text to speech, speech to text), <span class="en">Vision</span> (image recognition, machine vision), <span class="en">Language Processing (NLP)</span> (classification, translation, data extraction), <span class="en">Expert Systems</span>, <span class="en">Planning &amp; Optimization</span> and <span class="en">Robotics</span>. Machine Learning itself holds <span class="en">Predictive Analytics</span> and <span class="en">Deep Learning</span>.</p>
 <p>The two definitions from the slide:</p>
 <ul><li><span class="en">AI</span>: the set of all tasks in which a computer can make decisions.</li><li><span class="en">ML</span>: the set of all tasks in which a computer can make decisions <strong>based on data</strong>.</li></ul>
 <p>Three words separate them: <span class="en">based on data</span>. A program that decides from rules you wrote by hand is AI, but it is not ML.</p>`,
 example:"An old expert system that diagnoses a car fault from rules an engineer wrote (if the sound is this and that, the fault is this) is AI. Feed it records of 10,000 repaired cars and let it work out the rules on its own, and now it is ML.",
 mistake:"Treating Deep Learning and ML as two separate things. Deep Learning is inside ML, not beside it. The other one is assuming Data Science is a kind of ML, when it is a field that overlaps it at Data Preparation.",
 linkback:"The previous part showed the course ending with CNNs and pretrained models, all of which are Deep Learning. So the term moves from the biggest circle inward to the smallest.",
 q:{text:"Where exactly does Deep Learning sit?",opts:["Inside Data Science","Inside Machine Learning, which is inside AI","A separate circle outside AI","It is another name for AI"],correct:1,why:"Largest to smallest: AI → ML → Deep Learning. Data Science is a separate circle overlapping them at Data Preparation."}},

{id:"p3",title:"How humans make decisions, and why it matters here",
 idea:"People decide in two ways: by logic and reasoning, or from experience. ML copies the second one.",
 body:`<p>The slide says our decisions come from one of two places: <span class="en">logic and reasoning</span>, or <span class="en">experience</span>.</p>
 <p>The drawing breaks experience into three steps, which are the steps of any model:</p>
 <ul><li><span class="en">Remember</span>: he recalls that it rained most days last week. That is the data.</li><li><span class="en">Formulate</span>: he concludes that it rains most of the time. That is the rule, the model.</li><li><span class="en">Predict</span>: he says it will probably rain today. That is a prediction on a new day.</li></ul>
 <p>Those three steps are literally what happens in any supervised model: take past data, pull a rule out of it, apply the rule to a new case.</p>`,
 example:"A taxi driver with 15 years on the road knows no equations, but he will tell you this street is jammed at 8am. He did Remember over many days, Formulate into a rule, and Predict for today.",
 mistake:"Memorising the three words without tying them to the stages of a model. Once Training and Testing come up, Remember and Formulate are the training, and Predict is the testing.",
 linkback:"The previous part said the difference between AI and ML is the phrase based on data. Here you see how that data gets used: stored, turned into a rule, and the rule applied to a new case.",
 q:{text:"What is the stage where the model derives a rule from what it has seen?",opts:["Remember","Formulate","Predict","Deploy"],correct:1,why:"Remember stores the observations, Formulate states the rule, Predict applies the rule to a new case."}},

{id:"p4",title:"Classical Programming versus Machine Learning",
 idea:"In ordinary programming you supply Rules + Data and get Answers. In ML you supply Data + Answers and get Rules.",
 body:`<p>This is the most important diagram in the lecture. The direction of the arrow is the whole difference:</p>
 <table><tr><th>Approach</th><th>Goes in</th><th>Comes out</th></tr><tr><td class="en">Classical Programming</td><td class="en">Rules + Data</td><td class="en">Answers</td></tr><tr><td class="en">Machine Learning</td><td class="en">Data + Answers</td><td class="en">Rules</td></tr></table>
 <p>The slide defines ML systems as learning how to combine input to produce <span class="en">useful predictions</span> on <span class="en">never-before-seen data</span>. That last phrase carries weight: success is not memorising the training data, it is working on data the model has never met.</p>
 <p>Two definitions worth keeping apart:</p>
 <ul><li><span class="en">MODEL</span>: a set of rules that represent our data and can be used to make predictions.</li><li><span class="en">ALGORITHM</span>: a procedure used to solve a problem, and usually its goal is to build a model.</li></ul>
 <p>So the algorithm is the method and the model is the product. The algorithm is the recipe, the model is the dish you serve.</p>`,
 example:"A spam filter. The old way, you write by hand: if the message contains the word free and not my name, mark it spam. With ML you hand over 10,000 messages each marked spam or not spam, and the rules come out on their own.",
 mistake:"Mixing up Model and Algorithm in the exam. KNN is an algorithm; the thing that comes out after you run KNN on your data is the model. The second mistake is thinking a good model is one that scores well on the training data, when what counts is performance on new data.",
 linkback:"Remember, Formulate and Predict from the previous part are exactly the blue Machine Learning box in this diagram: Data and Answers in, Rules out.",
 q:{text:"If Data and Answers go in and Rules come out, what are you doing?",opts:["Classical Programming","Machine Learning","Data Visualization","Expert System"],correct:1,why:"That is the definition of ML. Classical Programming is the reverse: Rules + Data in, Answers out."}},

{id:"p5",title:"ML Terminologies",
 idea:"Every dataset has input columns called features, written x, and one column you want to predict called the label, written y.",
 body:`<p>This table follows you through every lecture from here on, so memorise it:</p>
 <table><tr><th>Term</th><th>Definition</th></tr>
 <tr><td class="en">Label / Target / Output Variable / "y"</td><td>The results to predict</td></tr>
 <tr><td class="en">Feature / Input Variable / "x"</td><td>Input data to help make predictions</td></tr>
 <tr><td class="en">Feature Engineering / Transformation</td><td>Reshaping raw input data to give more insights</td></tr>
 <tr><td class="en">Dimensionality</td><td>Number of features</td></tr>
 <tr><td class="en">Model Weights / Parameters</td><td>A set of numbers embedded in a model to make predictions</td></tr>
 <tr><td class="en">Model Training</td><td>Applying optimization techniques to find the best set of model weights</td></tr></table>
 <p>Notice that one thing carries several names. The label is the target is the y, and the lecturer may use any of them at any moment.</p>`,
 example:"A table of apartments with: area in square metres, floor number, number of rooms, and price. The first three are features and the price is the label, so the dimensionality is 3. Add a new column for price per square metre and you have done feature engineering.",
 mistake:"Counting columns like the ID or record number as features. That number has nothing to do with the outcome and it hurts the model. The second mistake is counting the label in the dimensionality, which counts features only.",
 linkback:"The Rules the model produced in the previous part get stored as numbers, and those numbers are the weights or parameters in this table.",
 q:{text:"A table has area, number of rooms, floor and price, and the task is to predict the price. What is the dimensionality?",opts:["1","3","4","Not defined"],correct:1,why:"Dimensionality = number of features = 3 (area, rooms, floor). Price is the label and is not counted."}},

{id:"p6",title:"ML Pipeline",
 idea:"The life cycle of any ML project is five steps, and it is a circle rather than a straight line.",
 body:`<p>The <span class="en">Machine Learning Life Cycle</span> on the slide, in order:</p>
 <ul><li><span class="en">1. Define Project Objectives</span>: what problem you are solving and what counts as success.</li><li><span class="en">2. Acquire and Explore Data</span>: get the data and look at it.</li><li><span class="en">3. Data Preparation</span>: clean it and shape it.</li><li><span class="en">4. Model Selection and Training</span>: pick a model and train it.</li><li><span class="en">5. Model Deployment</span>: put it where people use it.</li></ul>
 <p>An arrow runs from step five back to step one, so the work does not end at deployment.</p>`,
 example:"A hospital predicting which patients will be readmitted within a month: first define what success means (cut readmissions by how much), then pull the patient records, clean them, train the model, and put it inside the system the nurses already use.",
 mistake:"Starting at step 4. Opening a notebook and trying models without knowing what problem is being solved or having looked at the data. Most of the real time on any project goes into steps 2 and 3.",
 linkback:"Step 3, Data Preparation, is exactly the region where Machine Learning and Data Science overlapped in the circles diagram.",
 q:{text:"What is the first step of the ML Pipeline?",opts:["Acquire and Explore Data","Model Selection and Training","Define Project Objectives","Data Preparation"],correct:2,why:"The order is Define Project Objectives → Acquire and Explore Data → Data Preparation → Model Selection and Training → Model Deployment."}},

{id:"p7",title:"ML Applications: six kinds of problem",
 idea:"Any ML problem at work falls under one of six types, and the lecture gives an Amazon example for each.",
 body:`<table><tr><th>Problem type</th><th>What it does</th><th>Example on the slide</th></tr>
 <tr><td class="en">Ranking</td><td>Helping users find the most relevant items</td><td class="en">Ranking algorithm within Amazon Search</td></tr>
 <tr><td class="en">Recommendation</td><td>Giving users the items they may be most interested in</td><td class="en">Recommendations across the website</td></tr>
 <tr><td class="en">Classification</td><td>Figuring out what category an item belongs to</td><td class="en">Product classification for our catalog</td></tr>
 <tr><td class="en">Regression</td><td>Predicting a numerical value of an item</td><td class="en">Predicting sales for specific ASINs</td></tr>
 <tr><td class="en">Clustering</td><td>Putting similar items together</td><td class="en">Close-matching for near-duplicates</td></tr>
 <tr><td class="en">Anomaly Detection</td><td>Finding uncommon items</td><td class="en">Fruit freshness</td></tr></table>
 <p>The regression example predicts sales for a product, and lists three factors underneath that move the number: <span class="en">Seasonality</span>, <span class="en">Out of stock</span> and <span class="en">Promotions</span>.</p>
 <p>The anomaly detection example inspects fruit: a camera looks at the strawberry and calls it <span class="en">Good</span>, <span class="en">Damage</span>, <span class="en">Serious Damage</span> or <span class="en">Decay</span>, instead of a person standing there sorting by eye.</p>`,
 example:"Ranking and Recommendation trip people up. When you search for a shirt yourself and the results come back ordered, that is Ranking, a response to something you asked for. When you open the home page and an offer appears unprompted, that is Recommendation.",
 mistake:"Treating Classification and Clustering as the same thing because both group items. Classification puts an item into a category you defined in advance and it needs labels. Clustering has no category names at all and discovers the groups itself.",
 linkback:"The Classification and Regression rows here are the two branches explained in detail under Supervised Learning, and Clustering lands under Unsupervised.",
 q:{text:"A site wants to spot that three product pages are the same duplicated coat, with no ready list of categories. Which type is this?",opts:["Classification","Clustering","Ranking","Regression"],correct:1,why:"No categories defined in advance, and the job is grouping similar items. That is Clustering, the close-matching for near-duplicates example on the slide."}},

{id:"p8",title:"ML Types: the three big families",
 idea:"What separates the three is the shape of the data going in: labeled, unlabeled, or no prepared data at all while the model experiments in an environment.",
 body:`<p>The slide splits machine learning into three:</p>
 <ul><li><span class="en">Supervised learning</span>: works with <span class="en">labeled data</span>.</li><li><span class="en">Unsupervised learning</span>: works with <span class="en">unlabeled data</span>.</li><li><span class="en">Reinforcement learning</span>: interacts with an environment and takes feedback.</li></ul>
 <p>The cats and dogs picture shows the difference in data shape:</p>
 <ul><li>Images each marked <span class="en">Dog</span> or <span class="en">Cat</span>: labeled, and the label is a category.</li><li>Images each marked <span class="en">18 pounds</span> or <span class="en">12 pounds</span>: also labeled, but the label is a number.</li><li>The same images with nothing written: <span class="en">unlabeled</span>.</li></ul>
 <p>So labeled does not mean categories. Any value written next to a sample that you want to predict counts as a label, word or number.</p>`,
 example:"You have 10,000 X-ray images. If a doctor sat down and marked each one healthy or sick, the data is labeled and supervised learning is open to you. If the images sit there with no report, the most you can do is unsupervised grouping of similar images.",
 mistake:"Assuming labeled data has to mean categories. The second picture on the slide is labeled too, even though the label is a weight in pounds, and that difference is what later separates classification from regression.",
 linkback:"The six problem types from the previous part split across these: Classification, Regression and Ranking under supervised, Clustering and Anomaly Detection under unsupervised.",
 q:{text:"You have a pile of images with nothing written next to them. What can you use?",opts:["Supervised learning","Unsupervised learning","Reinforcement learning","Nothing can be done"],correct:1,why:"No labels means no supervised learning. Unsupervised works on unlabeled data and finds the groups itself."}},

{id:"p9",title:"Supervised Learning: Training and Testing",
 idea:"In training you give the model x and y together so it produces the parameters. In testing you give x with those parameters, and it produces the predicted y.",
 body:`<p>The slide separates two stages:</p>
 <p><strong>Training:</strong> in go <span class="en">training data x<sub>i</sub></span> together with <span class="en">ground truth labels y<sub>i</sub></span>, the right answers. The ML Algorithm runs and out come <span class="en">θ</span>, the <span class="en">parameters</span>.</p>
 <p><strong>Testing:</strong> in go <span class="en">test data x<sub>i</sub></span> together with the <span class="en">learned parameters θ</span>. Out comes <span class="en">ŷ<sub>i</sub></span>, the <span class="en">predicted label</span>.</p>
 <p>Notice that no y goes into testing. The true y stays with you so you can compare afterwards and measure how wrong the model was. The model itself never sees it.</p>
 <p>The slide adds that supervised learning splits into <span class="en">classification</span> and <span class="en">regression</span> depending on the quantity being predicted.</p>`,
 example:"An exam. Training is the worked problems you study from, where you see the question and the solution. Testing is the exam paper, where you see the question only. And θ is whatever settled in your head after studying.",
 mistake:"Testing the model on the same data it trained on. The score comes back high and you feel good, but that number measures memorisation rather than understanding. This is what the slide means by never-before-seen data.",
 linkback:"θ is the same thing as Model Weights / Parameters in the terminologies table, and Model Training there was defined as finding the best set of them through optimization.",
 q:{text:"At which stage are the parameters θ determined?",opts:["Testing","Training","Deployment","Data Preparation"],correct:1,why:"Training takes x with the true y and produces θ. In testing θ already exists and goes in with x to produce ŷ."}},

{id:"p10",title:"Classification versus Regression",
 idea:"One question separates them: is the output a number on a continuous scale, or one category out of a fixed set?",
 body:`<p>From the slide: if the output <span class="en">y</span> is a <span class="en">discrete</span> quantity (that is, <span class="en">K distinct classes</span>) you have a <span class="en">classification problem</span>. If the output is a <span class="en">continuous</span> quantity (a real number such as a stock price) you have a <span class="en">regression problem</span>.</p>
 <table><tr><th></th><th class="en">Classification</th><th class="en">Regression</th></tr>
 <tr><td>What it does</td><td>Assigns input data into discrete categories or classes</td><td>Predicts a continuous output value</td></tr>
 <tr><td>Question it answers</td><td>Which category does this data point belong to?</td><td>What is the expected numerical value?</td></tr>
 <tr><td>Example on the slide</td><td>Will it be hot or cold tomorrow?</td><td>What will the temperature be tomorrow?</td></tr></table>
 <p>Look at those two examples: the same subject exactly (tomorrow's weather), and the difference is the shape of the answer being asked for. The question is never what the topic is, it is what the output looks like.</p>
 <h3>Slide exercise: classify each case</h3>
 <div class="drill" data-drill="cr"></div>`,
 example:"Your mark in a course. Predicting the score out of 100 is Regression. Predicting the grade band (excellent, very good, good) is Classification. Same student, same data, and the problem type changed.",
 mistake:"The third case in the exercise is the trap. Predicting age from a picture is Regression because age is a number. Predicting whether the person is in high school, college or graduate age is Classification because those are three categories, even though both are about age.",
 linkback:"This expands the first branch of Supervised Learning from the previous part. It also explains why the slide showed two labeled pictures of the cats and dogs: one with category labels and one with numeric labels.",
 q:{text:"You have apartment sizes and need to predict the price. What kind of problem is it?",opts:["Classification","Regression","Clustering","Anomaly Detection"],correct:1,why:"Price is a continuous value, so this is regression. Asking whether it is expensive or cheap would have made it classification."}},

{id:"p11",title:"Unsupervised Learning",
 idea:"Without labels the model cannot tell you what something is, but it can tell you these belong together and those do not.",
 body:`<p>The slide's definition: the branch of machine learning that works with <span class="en">unlabeled data</span>. The drawing puts a line in the model's mouth: it has no idea what it was given, but it can say the two on the left are different from the two on the right.</p>
 <table><tr><th class="en">Regression</th><th class="en">Classification</th><th class="en">Clustering</th></tr>
 <tr><td>Predicts a <strong>continuous output value</strong> based on input features</td><td>Assigns input data into predefined <strong>discrete categories or classes</strong></td><td>Groups similar data points into <strong>clusters</strong> without predefined labels</td></tr>
 <tr><td class="en">Supervised Learning</td><td class="en">Supervised Learning</td><td class="en">Unsupervised Learning</td></tr>
 <tr><td>How Many?</td><td>What Category?</td><td>In What Group?</td></tr></table>
 <p>There is a second family under unsupervised called <span class="en">Dimensionality Reduction</span>, whose job is reducing the number of features in a dataset.</p>`,
 example:"A phone company has usage data for 5 million customers and nobody has classified them. Clustering returns four groups that behave differently. Naming them (these are young heavy data users) is human work afterwards, not the model's.",
 mistake:"Expecting clustering to produce names for the groups. It produces group numbers only (Cluster 1, Cluster 2), and the meaning is something you attach.",
 linkback:"The three questions in the last row are the fastest way to hold the difference: How Many for Regression, What Category for Classification, In What Group for Clustering.",
 q:{text:"What does Dimensionality Reduction do?",opts:["Reduces the number of samples in the dataset","Reduces the number of features in the dataset","Reduces the number of classes","Speeds up training by dropping labels"],correct:1,why:"Dimensionality is the number of features, as the terminologies table stated, so reducing it means reducing features."}},

{id:"p12",title:"Reinforcement Learning",
 idea:"There is no prepared dataset. The model moves inside an environment, collects a reward or a penalty, and learns from the result.",
 body:`<p>The slide's definition: <span class="en">reinforcement learning algorithms</span> interact with an <span class="en">environment</span>, so there is a <span class="en">feedback loop</span> between the learning system and its experiences.</p>
 <p>The picture shows a robot on a grid with a treasure chest and a dragon ahead of it. Every move produces an outcome, and after many attempts it knows the path to the treasure that avoids the dragon.</p>
 <p>The core difference from the other two: nobody handed it the right answer up front. It discovers that answer by trying and seeing what happens.</p>`,
 example:"A chess game. Nobody tells the model that a given move was right, but at the end of the game it knows whether it won or lost, and it goes back and adjusts its judgment of the moves it played.",
 mistake:"Filing reinforcement learning under unsupervised because there are no labels. It is a third family of its own: unsupervised analyses a fixed body of data, while RL generates its own experience through interaction.",
 linkback:"Keep in mind this is the third family in the ML Types diagram: unsupervised, supervised and reinforcement.",
 q:{text:"A model learns by trial with no labeled data, taking a reward for the outcome of each move. What is this?",opts:["Supervised learning","Unsupervised learning","Reinforcement learning","Dimensionality reduction"],correct:2,why:"The environment and the feedback loop are the mark of reinforcement learning."}},

{id:"p13",title:"Machine Learning versus Deep Learning",
 idea:"The practical difference is who extracts the features: you by hand in ML, or the network itself in Deep Learning.",
 body:`<p>From the slide:</p>
 <ul><li><span class="en">Machine Learning</span> suits problems where the data is limited and the relationships within it are relatively simple, and it requires <span class="en">manual feature engineering</span>.</li><li><span class="en">Deep Learning</span> shines on <span class="en">large datasets with complex patterns</span>. It automates feature extraction through layered neural networks, but it demands substantial computation.</li></ul>
 <p>The diagram makes it concrete: in ML the path is <span class="en">INPUT → FEATURE EXTRACTION → CLASSIFICATION → OUTPUT</span>. In Deep Learning the two middle steps collapse into one box: <span class="en">FEATURE EXTRACTION + CLASSIFICATION</span>.</p>`,
 example:"To tell whether an image contains a car with traditional ML, somebody has to specify the clues: how many circles (wheels), the width to height ratio, the dominant colours. With a CNN you hand over the raw image and the network works out edges and wheels for itself.",
 mistake:"Concluding that Deep Learning is always better. The slide states the condition: large data, complex patterns, computational resources. On 1,000 rows in a spreadsheet, a plain decision tree is usually better, faster and easier to explain.",
 linkback:"The manual feature engineering named here is the same entry from the terminologies table: reshaping raw input data to give more insights.",
 q:{text:"Where does feature extraction happen automatically?",opts:["In traditional Machine Learning","In Deep Learning","In both the same way","In Data Visualization"],correct:1,why:"Deep Learning automates feature extraction through its layers, while traditional ML needs manual feature engineering."}},

{id:"p14",title:"The ML Algorithms map",
 idea:"Every algorithm in this course has a fixed place on this map, and its place tells you what kind of problem it solves.",
 body:`<table><tr><th>Family</th><th>Branch</th><th>Algorithms</th></tr>
 <tr><td rowspan="2" class="en">Supervised</td><td class="en">Regression</td><td class="en">Simple linear, Multiple linear, Polynomial, Lasso, Ridge</td></tr>
 <tr><td class="en">Classification</td><td class="en">Logistic regression, KNN, SVM, Kernel SVM, Naïve Bayes</td></tr>
 <tr><td rowspan="2" class="en">Unsupervised</td><td class="en">Clustering</td><td class="en">K-means, Hierarchical, GMM</td></tr>
 <tr><td class="en">Dimensionality Reduction</td><td class="en">PCA, Kernel PCA, LDA</td></tr>
 <tr><td class="en">Reinforcement</td><td>—</td><td class="en">Upper confidence bound, Thompson sampling, Q-Learning, Deep Q-Learning, A3C</td></tr></table>
 <p>Two more boxes sit under supervised:</p>
 <ul><li><span class="en">Ensemble Methods</span>: Decision Tree, Random Forest, XGBoost, CatBoost.</li><li><span class="en">Deep learning</span>: Artificial neural networks, Convolutional neural networks, Recurrent neural networks, Transformers + Attention.</li></ul>`,
 example:"Compare this map to the course topics in part one: KNN, decision trees, naïve Bayes, logistic regression, SVM, ensemble and AdaBoost, then neural networks and CNN. Almost the entire course runs down the Supervised column.",
 mistake:"Logistic regression. The name contains the word regression, but its place is in the Classification column. This is one of the most common exam questions.",
 linkback:"This map gathers everything so far: the three families from the ML Types part, and under supervised the classification and regression split from the part that compared them.",
 q:{text:"Which branch does PCA fall under?",opts:["Supervised / Classification","Supervised / Regression","Unsupervised / Dimensionality Reduction","Reinforcement"],correct:2,why:"PCA, Kernel PCA and LDA all sit under Dimensionality Reduction in the Unsupervised family."}},

{id:"p15",title:"ML Project: the full cycle",
 idea:"A project is a continuous process. After production the model decays over time, so you go back and retrain it.",
 body:`<p>The slide draws this line with <span class="en">Continuous Process</span> written above it:</p>
 <ul><li><span class="en">Problem Definition</span></li><li><span class="en">Data Collection</span>: under it <span class="en">Data Labeling</span> and <span class="en">Data Validation</span>.</li><li><span class="en">Data Preparation</span>: under it <span class="en">EDA</span>, <span class="en">Data Processing</span> and <span class="en">Data Augmentation</span>.</li><li><span class="en">Training Model</span>: under it <span class="en">Model Selection</span>, <span class="en">Cross Validation</span> and <span class="en">Hyperparameter Optimization</span>.</li><li><span class="en">Evaluation</span>: under it <span class="en">Evaluation Metrics</span>, <span class="en">Feature Importance</span>, <span class="en">Performance Metrics</span> and <span class="en">Wrong Predictions</span>.</li><li><span class="en">Production</span>: under it <span class="en">MLOps</span> and <span class="en">Revaluate</span>.</li><li><span class="en">Retraining</span>: under it the question <span class="en">Performance Degradation?</span></li></ul>
 <p>Two arrows run backwards: one from Evaluation to Data Collection labelled <span class="en">Improving Model</span>, and one from the end of the line all the way to the start.</p>
 <p>Note that <span class="en">Wrong Predictions</span> is listed as a formal step. Studying the cases the model got wrong is what tells you which extra data to go and collect.</p>`,
 example:"A model predicting delivery orders was trained on 2023 data. A year later prices changed and new branches opened, and its predictions went bad. That is Performance Degradation, and the answer to it is retraining on fresh data.",
 mistake:"Treating the project as finished at deployment. The slide calls it a Continuous Process in writing, and most of a real ML engineer's work sits in the stage after launch.",
 linkback:"The five-step pipeline from earlier is this same cycle in short form. The difference is that here the steps are broken down further and retraining appears explicitly.",
 q:{text:"The model is in production and its performance is dropping over time. What do you do?",opts:["Remove the model and go back to ordinary programming","Retrain on updated data","Only add more features","Change the evaluation metric so the number looks better"],correct:1,why:"Performance Degradation leads to the Retraining step, and the cycle returns to collecting data and training again."}}
];

const LECTURE={
key:"machine-learning/01",
title:"Machine Learning - Lecture 1",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:1,
math:false,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 1",
     sub:"مقدمة · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">Machine Learning, Fall 2025, Lecture 1 - Introduction</span>.'},
 en:{title:"Machine Learning · Lecture 1",
     sub:"Introduction · Fall 2025 · study guide",
     foot:'All content comes from the <span class="en">Machine Learning, Fall 2025, Lecture 1 - Introduction</span> slides.'}
},
parts:{ar:AR,en:EN},

/* تمرين السلايد / slide exercise */
drills:{
 cr:{choices:[{v:"C",label:"Classification"},{v:"R",label:"Regression"}],
  ar:[
   {t:"عندك بيانات عن مساحات البيوت في السوق العقاري، والمطلوب تتنبأ بسعرها.",a:"R",why:"السعر رقم continuous."},
   {t:"عندك صورة لشخص، والمطلوب تتنبأ بسنه.",a:"R",why:"السن رقم continuous."},
   {t:"عندك صورة لشخص، والمطلوب تتنبأ هو في ثانوي ولا جامعة ولا خريج.",a:"C",why:"تلات فئات محددة، فدي classification رغم إن الموضوع عن العمر."},
   {t:"البنك عايز يقرر يدي الشخص قرض ولا لأ بناءً على تاريخه الائتماني.",a:"C",why:"الإجابة فئتين: يوافق أو يرفض."}],
  en:[
   {t:"Given data about the size of houses on the real estate market, predict their price.",a:"R",why:"Price is a continuous number."},
   {t:"Given a picture of a person, predict their age.",a:"R",why:"Age is a continuous number."},
   {t:"Given a picture of a person, predict whether they are of high school, college or graduate age.",a:"C",why:"Three fixed categories, so classification, even though the subject is age."},
   {t:"A bank decides whether to give someone a loan based on their credit history.",a:"C",why:"The answer is one of two categories: approve or refuse."}]}
},

final:{
ar:[
 {text:"تعريف الـ Machine Learning في المحاضرة بيختلف عن تعريف الـ AI في إيه؟",opts:["في إنها بتستخدم neural networks","في كلمة based on data","في إنها بتشتغل على الصور بس","مفيش فرق، الاتنين نفس التعريف"],correct:1,part:"p2",why:"الـ AI قرار وخلاص، الـ ML قرار based on data."},
 {text:"الـ Model هو:",opts:["إجراء بيُستخدم لحل مشكلة","مجموعة قواعد بتمثل الـ data وتتستخدم في التنبؤ","عدد الـ features في الـ dataset","مرحلة نزول النظام للمستخدمين"],correct:1,part:"p4",why:"الإجراء ده تعريف الـ Algorithm. الـ Model هو الناتج: القواعد نفسها."},
 {text:"الـ Classical Programming بياخد إيه ويطلّع إيه؟",opts:["Data + Answers ← Rules","Rules + Data ← Answers","Rules + Answers ← Data","Data ← Rules"],correct:1,part:"p4",why:"Rules + Data تدخل وتطلع Answers. الـ ML هو العكس."},
 {text:"الـ Dimensionality معناها:",opts:["عدد الـ samples","عدد الـ features","عدد الـ classes","عدد الـ parameters"],correct:1,part:"p5",why:"الـ Dimensionality = عدد الـ features، والـ label مش بيتعد."},
 {text:"ترتيب الـ ML Pipeline الصح:",opts:["Data Preparation ← Define Objectives ← Training ← Deployment","Define Objectives ← Acquire and Explore Data ← Data Preparation ← Model Selection and Training ← Deployment","Acquire Data ← Define Objectives ← Deployment ← Training","Training ← Evaluation ← Define Objectives ← Deployment"],correct:1,part:"p6",why:"بتبدأ بتحديد الهدف، وبعدين البيانات، وبعدين التجهيز، وبعدين التدريب، وآخر حاجة النزول."},
 {text:"فحص الفاكهة لإيجاد التالف بين السليم ده مثال على:",opts:["Ranking","Recommendation","Anomaly Detection","Regression"],correct:2,part:"p7",why:"بندوّر على العناصر غير المعتادة، وده تعريف الـ Anomaly Detection."},
 {text:"في الـ Testing بيدخل إيه للموديل؟",opts:["x مع y الحقيقية","x مع الـ learned parameters θ","y مع θ","الـ features والـ labels مع بعض"],correct:1,part:"p9",why:"الـ y الحقيقية بتفضل معاك للمقارنة. الموديل بياخد x و θ ويطلّع ŷ."},
 {text:"التنبؤ هل الجو هيبقى حر ولا برد بكرة ده:",opts:["Regression","Classification","Clustering","Dimensionality Reduction"],correct:1,part:"p10",why:"الإجابة فئة من اتنين (حر أو برد)، فدي classification."},
 {text:"الـ Clustering بيستخدم:",opts:["labeled data","unlabeled data","بيانات من environment","parameters جاهزة"],correct:1,part:"p11",why:"الـ Clustering تحت الـ Unsupervised، يعني بيشتغل على unlabeled data."},
 {text:"الـ Logistic Regression مكانها في الخريطة تحت:",opts:["Supervised / Regression","Supervised / Classification","Unsupervised / Clustering","Reinforcement"],correct:1,part:"p14",why:"رغم كلمة regression في الاسم، مكانها في عمود الـ Classification."},
 {text:"إيه اللي بيميّز الـ Deep Learning عن الـ ML التقليدي حسب السلايد؟",opts:["بيشتغل على بيانات أقل","بيعمل feature extraction أوتوماتيك","مش محتاج data خالص","بيدي نتايج أسرع على أي حجم بيانات"],correct:1,part:"p13",why:"الطبقات بتستخرج الـ features لوحدها، بس محتاج بيانات كتير وقدرة حسابية."},
 {text:"الـ Q-Learning و Thompson sampling بيتبعوا أنهي نوع؟",opts:["Supervised","Unsupervised","Reinforcement","Ensemble Methods"],correct:2,part:"p14",why:"الاتنين في عمود الـ Reinforcement في خريطة الـ algorithms."}],
en:[
 {text:"How does the lecture's definition of Machine Learning differ from its definition of AI?",opts:["It uses neural networks","By the phrase based on data","It only works on images","No difference, the definitions are the same"],correct:1,part:"p2",why:"AI is making decisions; ML is making decisions based on data."},
 {text:"A Model is:",opts:["A procedure used to solve a problem","A set of rules that represent the data and are used to make predictions","The number of features in a dataset","The stage where a system reaches its users"],correct:1,part:"p4",why:"The procedure is the Algorithm. The Model is what it produces: the rules themselves."},
 {text:"Classical Programming takes what and produces what?",opts:["Data + Answers → Rules","Rules + Data → Answers","Rules + Answers → Data","Data → Rules"],correct:1,part:"p4",why:"Rules + Data go in and Answers come out. ML is the reverse."},
 {text:"Dimensionality means:",opts:["The number of samples","The number of features","The number of classes","The number of parameters"],correct:1,part:"p5",why:"Dimensionality is the number of features; the label is not counted."},
 {text:"The correct ML Pipeline order is:",opts:["Data Preparation → Define Objectives → Training → Deployment","Define Objectives → Acquire and Explore Data → Data Preparation → Model Selection and Training → Deployment","Acquire Data → Define Objectives → Deployment → Training","Training → Evaluation → Define Objectives → Deployment"],correct:1,part:"p6",why:"Objective first, then data, then preparation, then training, and deployment last."},
 {text:"Inspecting fruit to find the damaged ones among the good is an example of:",opts:["Ranking","Recommendation","Anomaly Detection","Regression"],correct:2,part:"p7",why:"You are looking for uncommon items, which is the definition of Anomaly Detection."},
 {text:"What goes into the model during Testing?",opts:["x together with the true y","x together with the learned parameters θ","y together with θ","Features and labels together"],correct:1,part:"p9",why:"You keep the true y to compare against. The model takes x and θ and produces ŷ."},
 {text:"Predicting whether tomorrow will be hot or cold is:",opts:["Regression","Classification","Clustering","Dimensionality Reduction"],correct:1,part:"p10",why:"The answer is one of two categories (hot or cold), so it is classification."},
 {text:"Clustering uses:",opts:["labeled data","unlabeled data","data from an environment","ready-made parameters"],correct:1,part:"p11",why:"Clustering sits under Unsupervised learning, which works on unlabeled data."},
 {text:"On the algorithms map, Logistic Regression sits under:",opts:["Supervised / Regression","Supervised / Classification","Unsupervised / Clustering","Reinforcement"],correct:1,part:"p14",why:"Despite the word regression in its name, it sits in the Classification column."},
 {text:"According to the slide, what sets Deep Learning apart from traditional ML?",opts:["It works on less data","It performs feature extraction automatically","It needs no data at all","It is faster on any data size"],correct:1,part:"p13",why:"The layers extract the features on their own, at the cost of lots of data and compute."},
 {text:"Q-Learning and Thompson sampling belong to which family?",opts:["Supervised","Unsupervised","Reinforcement","Ensemble Methods"],correct:2,part:"p14",why:"Both are in the Reinforcement column of the algorithms map."}]
},

keyPoints:{
ar:[
 "الـ ML هي الـ AI بس <strong>based on data</strong>، والـ Deep Learning جوه الـ ML.",
 "Classical: <span class=\"en\">Rules + Data → Answers</span>. ML: <span class=\"en\">Data + Answers → Rules</span>.",
 "الـ Algorithm هو الطريقة، والـ Model هو الناتج.",
 "الـ Dimensionality = عدد الـ features بس، من غير الـ label.",
 "Labeled → Supervised (Classification لو فئات، Regression لو رقم). Unlabeled → Unsupervised. Environment + feedback → Reinforcement.",
 "الـ Logistic regression مكانها تحت الـ Classification رغم اسمها."],
en:[
 "ML is AI <strong>based on data</strong>, and Deep Learning sits inside ML.",
 "Classical: <span class=\"en\">Rules + Data → Answers</span>. ML: <span class=\"en\">Data + Answers → Rules</span>.",
 "The Algorithm is the method; the Model is what it produces.",
 "Dimensionality = the number of features only, not counting the label.",
 "Labeled → Supervised (Classification for categories, Regression for numbers). Unlabeled → Unsupervised. Environment + feedback → Reinforcement.",
 "Logistic regression sits under Classification, despite its name."]
},

glossary:[
 ["AI","كل المهام اللي الكمبيوتر يقدر ياخد فيها قرار","The set of all tasks in which a computer can make decisions"],
 ["Machine Learning","كل المهام اللي الكمبيوتر ياخد فيها قرار بناءً على الـ data","The same set of tasks, with decisions made based on data"],
 ["Model","مجموعة قواعد بتمثل الـ data وتتستخدم للتنبؤ","A set of rules representing the data, used to make predictions"],
 ["Algorithm","إجراء لحل مشكلة، وغالباً هدفه إنه يبني model","A procedure for solving a problem, usually to build a model"],
 ["Label / y","النتيجة اللي عايزين نتنبأ بيها","The result to predict"],
 ["Feature / x","البيانات الداخلة اللي بتساعد على التنبؤ","Input data that helps make the prediction"],
 ["Dimensionality","عدد الـ features","The number of features"],
 ["Parameters / Weights","أرقام جوه الموديل بيستخدمها في التنبؤ، ورمزها θ","Numbers inside the model used to predict, written θ"],
 ["Model Training","تطبيق optimization للوصول لأفضل مجموعة weights","Applying optimization to find the best set of weights"],
 ["Supervised Learning","بيشتغل بـ labeled data، وبينقسم لـ classification و regression","Works with labeled data, split into classification and regression"],
 ["Unsupervised Learning","بيشتغل بـ unlabeled data، زي clustering و dimensionality reduction","Works with unlabeled data, such as clustering and dimensionality reduction"],
 ["Reinforcement Learning","بيتفاعل مع environment وفيه feedback loop","Interacts with an environment through a feedback loop"],
 ["Classification","المخرج discrete، يعني فئة من فئات محددة","The output is discrete, one of a fixed set of classes"],
 ["Regression","المخرج continuous، يعني رقم","The output is continuous, a number"],
 ["Clustering","تجميع العناصر الشبه بعض من غير labels","Grouping similar items without labels"],
 ["Anomaly Detection","إيجاد العناصر غير المعتادة","Finding uncommon items"],
 ["Deep Learning","جزء من ML، بيستخرج الـ features أوتوماتيك عبر طبقات neural network","Part of ML, extracting features automatically through network layers"]
],

tables:[
 {title:{ar:"توزيع الدرجات",en:"Grading"},head:{ar:["البند","النسبة"],en:["Item","Weight"]},en:[0],
  rows:[["Quizzes","10%"],["Assignments","10%"],["Project","20%"],["Midterm","20%"],["Final","40%"]]}
]
};
