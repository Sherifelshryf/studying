/* Machine Learning · Lecture 4 · Naive Bayes (Fall 2025)
   Source: "Lec 4 - Naive Bayes.pdf" (22 slides) + Sheet 1 (Q2) + Midterm Revision (Q4). */

const T_TEN_LIK=`<div class="tw"><table dir="ltr"><tr><th>Outlook</th><th>Yes</th><th>No</th></tr><tr><td>Sunny</td><td>2/9</td><td>3/5</td></tr><tr><td>Overcast</td><td>4/9</td><td>0/5</td></tr><tr><td>Rain</td><td>3/9</td><td>2/5</td></tr></table>
<table dir="ltr"><tr><th>Temperature</th><th>Yes</th><th>No</th></tr><tr><td>Hot</td><td>2/9</td><td>2/5</td></tr><tr><td>Mild</td><td>4/9</td><td>2/5</td></tr><tr><td>Cool</td><td>3/9</td><td>1/5</td></tr></table>
<table dir="ltr"><tr><th>Humidity</th><th>Yes</th><th>No</th></tr><tr><td>High</td><td>3/9</td><td>4/5</td></tr><tr><td>Normal</td><td>6/9</td><td>1/5</td></tr></table>
<table dir="ltr"><tr><th>Wind</th><th>Yes</th><th>No</th></tr><tr><td>Strong</td><td>3/9</td><td>3/5</td></tr><tr><td>Weak</td><td>6/9</td><td>2/5</td></tr></table></div>`;
const T_ANIMAL=`<table dir="ltr" class="compact"><tr><th>#</th><th>Animal</th><th>Size</th><th>Body Color</th><th>Can we pet them</th></tr>
${[["Dog","Medium","Black","Yes"],["Dog","Big","White","No"],["Rat","Small","White","Yes"],["Cow","Big","White","Yes"],["Cow","Small","Brown","No"],["Cow","Big","Black","Yes"],["Rat","Big","Brown","No"],["Dog","Small","Brown","Yes"],["Dog","Medium","Brown","Yes"],["Cow","Medium","White","No"],["Dog","Small","Black","Yes"],["Rat","Medium","Black","No"],["Rat","Small","Brown","No"],["Cow","Big","White","Yes"]].map((r,i)=>`<tr><td>${i}</td>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const T_ANIMAL_LIK=`<div class="tw"><table dir="ltr"><tr><th>Animal</th><th>Yes (8)</th><th>No (6)</th></tr><tr><td>Dog</td><td>4/8</td><td>1/6</td></tr><tr><td>Rat</td><td>1/8</td><td>3/6</td></tr><tr><td>Cow</td><td>3/8</td><td>2/6</td></tr></table>
<table dir="ltr"><tr><th>Size</th><th>Yes</th><th>No</th></tr><tr><td>Medium</td><td>2/8</td><td>2/6</td></tr><tr><td>Big</td><td>3/8</td><td>2/6</td></tr><tr><td>Small</td><td>3/8</td><td>2/6</td></tr></table>
<table dir="ltr"><tr><th>Body Color</th><th>Yes</th><th>No</th></tr><tr><td>Black</td><td>3/8</td><td>1/6</td></tr><tr><td>White</td><td>3/8</td><td>2/6</td></tr><tr><td>Brown</td><td>2/8</td><td>3/6</td></tr></table></div>`;
const T_CAR=`<table dir="ltr" class="compact"><tr><th>#</th><th>Color</th><th>Type</th><th>Origin</th><th>Stolen?</th></tr>
${[["Red","Sports","Domestic","Yes"],["Red","Sports","Domestic","No"],["Red","Sports","Domestic","Yes"],["Yellow","Sports","Domestic","No"],["Yellow","Sports","Imported","Yes"],["Yellow","SUV","Imported","No"],["Yellow","SUV","Imported","Yes"],["Yellow","SUV","Domestic","No"],["Red","SUV","Imported","No"],["Red","Sports","Imported","Yes"]].map((r,i)=>`<tr><td>${i+1}</td>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const T_CAR_LIK=`<table dir="ltr"><tr><th>Feature value</th><th>Given Yes (5)</th><th>Given No (5)</th></tr>
<tr><td>Red</td><td>3/5 = 0.60</td><td>2/5 = 0.40</td></tr><tr><td>SUV</td><td>1/5 = 0.20</td><td>3/5 = 0.60</td></tr><tr><td>Domestic</td><td>2/5 = 0.40</td><td>3/5 = 0.60</td></tr></table>`;
const T_SPAM=`<table dir="ltr"><tr><th>Word(s)</th><th>Spam</th><th>No spam</th><th>P(spam | word)</th></tr>
<tr><td>"Buy"</td><td>20</td><td>5</td><td>20/25 = 80%</td></tr>
<tr><td>"Cheap"</td><td>15</td><td>10</td><td>15/25 = 60%</td></tr>
<tr><td>"Buy" and "Cheap"</td><td>12</td><td>0</td><td>12/12 = 100%</td></tr></table>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Spam Detector: الاحتمال من العدّ",
 idea:"لو 20 إيميل spam و 5 مش spam فيهم كلمة \"Buy\"، يبقى P(spam | Buy) = 20/25 = 80%. \"Cheap\" ← 60%. الاتنين مع بعض ← 12 و 0 ← 100%.",
 body:`<p>السلايدات بتبدأ بـ quiz: لو إيميل فيه كلمة معينة، احتمال يكون spam كام؟ وبترسم علامات تحذير وتعدّها:</p>${T_SPAM}
 <p>الفكرة: الاحتمال = عدد الـ spam اللي فيهم الكلمة ÷ كل الإيميلات اللي فيها الكلمة. ده بالظبط <span class="en">conditional probability</span>: $P(\\text{spam} \\mid \\text{word})$.</p>
 <p>لاحظ آخر سطر: الإيميلات اللي فيها الكلمتين مع بعض قليلة، وفي الداتا مفيش ولا واحد منهم مش spam، فطلعت 100%. كل ما نزود كلمات، عدد الإيميلات اللي فيها التركيبة دي بالظبط بيقل جداً، وده اللي هيخلّي Naive Bayes يحسب كل كلمة لوحدها (p7).</p>`,
 example:"لو من 25 رسالة فيها \"مبروك كسبت\" طلع 20 نصب، أي رسالة جديدة فيها الجملة دي احتمال تكون نصب 80%.",
 mistake:"حساب 20 / (كل الـ spam) بدل 20 / (كل اللي فيهم الكلمة). المقام هو الإيميلات اللي فيها الكلمة (20 + 5 = 25)، لأن الشرط هو وجود الكلمة.",
 linkback:"KNN و Decision Tree كانوا بيدّوا class. هنا الموديل بيدّي احتمال لكل class.",
 q:{text:"\"Free\" ظهرت في 30 spam و 10 مش spam. P(spam | Free):",opts:["75%","30%","25%","33%"],correct:0,why:"30 / (30 + 10) = 0.75. الـ 25% هي P(not spam | Free)."}},

{id:"p2",title:"يعني إيه Naive Bayes؟",
 idea:"Supervised algorithm للـ classification (حتى multi-class). Probabilistic: بيحسب الـ conditional probabilities للـ features ويدّي توزيع احتمالات على الـ classes. بسيط وسريع، محتاج داتا أقل، وأقل عرضة للـ overfitting.",
 body:`<ul><li><span class="qt">Naive Bayes is a supervised machine learning algorithm that can be trained to classify data into multi-class categories.</span></li>
 <li>هو <strong>probabilistic model</strong>: بيحسب الـ conditional probabilities بتاعة الـ input features ويوزّع احتمالات على كل class ممكن.</li>
 <li><strong>Simplicity and Speed</strong>: معروف ببساطته وسرعته مقارنة بموديلات معقدة على داتا كبيرة.</li>
 <li><strong>Training Data and Overfitting</strong>: محتاج training data أقل، وأقل عرضة للـ overfitting من موديلات كتير.</li></ul>`,
 example:"زي دكتور خبرة بيقول \"الأعراض دي غالباً برد بنسبة 70%، انفلونزا 25%\" بدل ما يقول اسم مرض واحد من غير أرقام.",
 mistake:"\"Naive Bayes للـ binary classification بس\". السلايد بيقول multi-class categories.",
 linkback:"الـ Decision tree (Lecture 3) كان عرضة للـ overfitting جداً. Naive Bayes أقل عرضة.",
 q:{text:"أنهي صفة مش من صفات Naive Bayes حسب السلايد؟",opts:["Probabilistic","محتاج داتا أقل","عرضة جداً للـ overfitting","سريع وبسيط"],correct:2,why:"السلايد بيقول less prone to overfitting."}},

{id:"p3",title:"Applications",
 idea:"Spam filtering، Sentiment analysis، Document classification، Medical diagnosis assistance، Recommendation systems.",
 body:`<table><tr><th>Application</th><th>إزاي</th></tr>
 <tr><td><span class="en">Email Spam Filtering</span></td><td>بيحلل وجود keywords في الرسالة</td></tr>
 <tr><td><span class="en">Sentiment Analysis</span></td><td>بيقيس word frequencies عشان يعرف النبرة positive ولا negative</td></tr>
 <tr><td><span class="en">Document Classification</span></td><td>بيصنف المستندات لـ topics محددة</td></tr>
 <tr><td><span class="en">Medical Diagnosis Assistance</span></td><td>بيتنبأ بالأمراض من الأعراض</td></tr>
 <tr><td><span class="en">Recommendation Systems</span></td><td>بيقترح منتجات حسب تفضيلات المستخدم</td></tr></table>`,
 example:"تقييمات مطعم على جوجل: كلمات زي \"تحفة\" و\"هرجع تاني\" بترفع احتمال positive، و\"بارد\" و\"اتأخر\" بترفع احتمال negative.",
 mistake:"افتكار إن Naive Bayes مينفعش مع النصوص. العكس، أشهر تطبيقاته نصوص (spam، sentiment، documents) لأن كل كلمة feature.",
 linkback:"Spam Detector (p1) هو أول تطبيق في القايمة.",
 q:{text:"تصنيف تويتة إنها \"سعيدة\" أو \"زعلانة\" من الكلمات اللي فيها:",opts:["Sentiment Analysis","Recommendation","Medical diagnosis","Regression"],correct:0,why:"word frequencies لتحديد positive/negative tone."}},

{id:"p4",title:"Bayes Rule",
 idea:"P(A, B) = P(A|B) P(B) = P(B|A) P(A)، ومنها P(A|B) = P(B|A) P(A) / P(B).",
 body:`<p>احتمال إن A و B يحصلوا مع بعض:</p>
 $$P(A,B) = P(A\\mid B)\\,P(B) = P(B\\mid A)\\,P(A)$$
 <p>نساوي الطرفين:</p>
 $$P(A\\mid B)\\,P(B) = P(B\\mid A)\\,P(A) \\;\\Rightarrow\\; P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}$$
 <p>السلايد بيرسم دايرتين متداخلتين (Venn): A و B، والجزء المشترك هو $P(A,B)$.</p>
 <p>الفايدة: لو عارف $P(B\\mid A)$ وعايز $P(A\\mid B)$، Bayes بيقلبها.</p>`,
 example:"عارف إن 90% من مرضى الانفلونزا عندهم سخونية (P(سخونية | انفلونزا)). عايز تعرف العكس: واحد سخن، احتمال يكون عنده انفلونزا كام؟ Bayes بيحسبها.",
 mistake:"افتكار إن P(A|B) = P(B|A). مش شرط خالص: معظم اللي عندهم انفلونزا سخنين، بس مش معظم السخنين عندهم انفلونزا.",
 linkback:"في p1 حسبنا P(spam | word) بالعد المباشر. Bayes بيحسبه من الاتجاه التاني لما العد المباشر صعب.",
 q:{text:"P(B|A) = 0.5، P(A) = 0.2، P(B) = 0.25. P(A|B):",opts:["0.4","0.1","0.5","0.625"],correct:0,why:"0.5 × 0.2 / 0.25 = 0.4. الـ 0.1 هو البسط من غير قسمة."}},

{id:"p5",title:"Bayes للـ Classification: Posterior و Likelihood و Prior",
 idea:"عندنا X و classes C1…CN. نحسب P(Ci | X) لكل class ونختار الأكبر. P(Ci|X) = P(X|Ci) P(Ci) / P(X): posterior = likelihood × prior / evidence.",
 body:`<p>من السلايد: <span class="qt">Given unknown vector "X" and "N" Classes C1, C2, C3, …, CN. Required the probability that "X" belongs to class Ci.</span></p>
 <p>يعني نحسب $P(C_i\\mid X)$ لكل $i = 1 \\ldots N$، ونحط X في class m لو $P(C_m\\mid X) > P(C_i\\mid X)$ لكل $i \\ne m$.</p>
 $$P(C_i\\mid X) = \\frac{P(X\\mid C_i)\\,P(C_i)}{P(X)}$$
 <table><tr><th>الجزء</th><th>اسمه</th><th>معناه</th></tr>
 <tr><td>$P(C_i\\mid X)$</td><td><span class="en">Posterior</span></td><td>احتمال الـ class بعد ما شفنا الـ features</td></tr>
 <tr><td>$P(X\\mid C_i)$</td><td><span class="en">Likelihood</span></td><td>احتمال الـ features دي لو الـ class هو Ci</td></tr>
 <tr><td>$P(C_i)$</td><td><span class="en">Prior</span></td><td>احتمال الـ class قبل أي features (نسبته في الداتا)</td></tr>
 <tr><td>$P(X)$</td><td><span class="en">Evidence</span></td><td>احتمال الـ features نفسها</td></tr></table>
 <p><small>كلمة Evidence مش مكتوبة على السلايد (السلايد بيسمّي Posterior و likelihood و Prior بس)؛ إضافة لأنها شائعة.</small></p>
 <h3>درّب نفسك: أنهي جزء؟</h3><div class="drill" data-drill="term"></div>`,
 example:"Prior: 10% من الإيميلات spam أصلاً. Likelihood: احتمال كلمة \"Buy\" في الـ spam. Posterior: بعد ما شفنا \"Buy\"، احتمال spam بقى كام.",
 mistake:"الخلط بين Prior و Posterior. الـ Prior قبل ما نشوف الـ features (نسبة الـ class في الداتا)، والـ Posterior بعد.",
 linkback:"Bayes Rule (p4) بعد ما نبدّل A بـ class و B بـ features.",
 q:{text:"في Play Tennis، P(Play = Yes) = 9/14 اسمها:",opts:["Prior","Likelihood","Posterior","Evidence"],correct:0,why:"نسبة الـ class في الداتا قبل أي features."}},

{id:"p6",title:"MAP: نختار الـ Class صاحب أكبر Posterior",
 idea:"P(X) واحد لكل الـ classes فبنشيله. نحسب P(X|Ci) × P(Ci) لكل class ونختار argmax. ده MAP: Maximum A Posteriori.",
 body:`<p>لـ N classes بنقارن:</p>
 $$\\frac{P(X\\mid C_1)P(C_1)}{P(X)},\\; \\frac{P(X\\mid C_2)P(C_2)}{P(X)},\\; \\ldots,\\; \\frac{P(X\\mid C_N)P(C_N)}{P(X)}$$
 <p><strong>P(X) can be ignored</strong>: المقام نفسه في كل الكسور، فمش بيغيّر مين الأكبر.</p>
 <p><strong>MAP: Maximum A Posterior</strong>. اختار الـ class صاحب أكبر احتمال:</p>
 $$\\hat C = \\arg\\max_i \\; P(X\\mid C_i)\\,P(C_i)$$`,
 example:"لو بتقارن مرتبات 3 أشخاص وكلهم هيدفعوا نفس الضريبة بالنسبة، مش محتاج تحسب الضريبة عشان تعرف مين أعلى.",
 mistake:"افتكار إن الأرقام اللي بتطلع (0.0053 و 0.0206) احتمالات حقيقية مجموعها 1. هي قيم من غير قسمة على P(X)؛ بتنفع للمقارنة بس. (لو عايز احتمالات: اقسم كل واحدة على مجموعهم.)",
 linkback:"قاعدة \"assign X to class m لو posterior بتاعها الأكبر\" من p5، بس من غير المقام.",
 q:{text:"ليه بنشيل P(X) في Naive Bayes؟",opts:["لأنها دايماً 1","لأنها نفسها لكل الـ classes فمبتأثرش على الـ argmax","لأنها صفر","لأنها الـ prior"],correct:1,why:"نفس المقام لكل الكسور. مش 1 ولا صفر."}},

{id:"p7",title:"الافتراض الـ Naive: Independent Features",
 idea:"لو x1…xn independent بشرط الـ class، P(X|Ci) = P(x1|Ci) × P(x2|Ci) × … × P(xn|Ci). ده الافتراض اللي اداله اسم \"naive\".",
 body:`<p>Feature vector $X = (x_1, x_2, x_3, \\ldots, x_n)$. لو الـ features <strong>independent</strong>:</p>
 $$P(X\\mid C_i) = P(x_1\\mid C_i)\\cdot P(x_2\\mid C_i)\\cdot P(x_3\\mid C_i)\\cdots = \\prod_{k=1}^{n} P(x_k\\mid C_i)$$
 <p><span class="qt">Naïve Bayes Classifier assumes independent features.</span></p>
 <p>فالقاعدة النهائية:</p>
 $$\\hat C = \\arg\\max_i \\; P(C_i)\\prod_{k=1}^{n} P(x_k\\mid C_i)$$
 <p>ليه ده مهم؟ في p1 تركيبة \"Buy\" و\"Cheap\" مع بعض كانت نادرة. مع الافتراض ده بنحسب كل كلمة لوحدها من الداتا (الأعداد كتير وموثوقة)، ونضرب.</p>`,
 example:"عشان تخمّن إن حد أهلاوي: احتمال إنه بيلبس أحمر لو أهلاوي، × احتمال إنه بيتفرج على الماتشات لو أهلاوي. بنعامل الحاجتين كأنهم مستقلين، رغم إنهم في الحقيقة مرتبطين، ولسه التخمين بيشتغل كويس غالباً.",
 mistake:"افتكار إن الافتراض لازم يكون صح عشان الموديل يشتغل. هو \"naive\" لأنه غالباً مش صح (الكلمات مرتبطة ببعض)، ومع ذلك الموديل بيدّي نتايج كويسة عملياً.",
 linkback:"الـ Likelihood $P(X\\mid C_i)$ من p5 بقت حاصل ضرب likelihoods بسيطة.",
 q:{text:"\"Naive\" في Naive Bayes معناها:",opts:["الموديل بيفترض إن الـ features independent بشرط الـ class","الموديل مبيتعلمش","الموديل بيستخدم feature واحدة","الموديل بيتجاهل الـ prior"],correct:0,why:"Assumes independent features. لسه بيستخدم كل الـ features والـ prior."}},

{id:"p8",title:"Play Tennis: Learning Phase",
 idea:"Prior: P(Yes) = 9/14، P(No) = 5/14. لكل feature جدول likelihood: عدد مرات القيمة مع Yes ÷ 9، ومع No ÷ 5.",
 body:`<p>نفس جدول Play Tennis (14 يوم، D1 لـ D14) بتاع Lecture 3.</p>
 <p><strong>Learning Phase</strong>: $P(\\text{Play=Yes}) = 9/14$، $P(\\text{Play=No}) = 5/14$.</p>${T_TEN_LIK}
 <p>مثلاً Sunny: الأيام الـ Sunny اللي فيها Yes هي D9 و D11 ← 2 من 9 Yes ← 2/9. والـ Sunny مع No هي D1 و D2 و D8 ← 3 من 5 ← 3/5.</p>
 <p>كل عمود مجموعه 1 (مثلاً 2/9 + 4/9 + 3/9 = 1).</p>`,
 example:"زي ما تعمل إحصائية لأيام الماتش: من 9 مرات لعبت فيهم، كام مرة كان الجو مشمس؟ ومن 5 مرات ما لعبتش، كام مرة؟",
 mistake:"القسمة على 14 بدل عدد الـ class. P(Sunny | Yes) = 2/9 مش 2/14؛ المقام هو عدد أيام Yes بس.",
 linkback:"نفس داتا الـ ID3 في Lecture 3، بس هنا بنعدّ احتمالات بدل ما نحسب entropy.",
 q:{text:"من الجدول، P(Humidity = Normal | Play = No):",opts:["1/5","6/9","4/5","1/14"],correct:0,why:"يوم واحد Normal من 5 أيام No (D6). 6/9 دي مع Yes."}},

{id:"p9",title:"Play Tennis: Test Phase",
 idea:"x = (Sunny, Cool, High, Strong). Yes: 2/9 × 3/9 × 3/9 × 3/9 × 9/14 = 0.0053. No: 3/5 × 1/5 × 4/5 × 3/5 × 5/14 = 0.0206. No أكبر ← No.",
 body:`<p><span class="qt">Given a new instance, predict its label</span>: <code>x = (Outlook=Sunny, Temperature=Cool, Humidity=High, Wind=Strong)</code></p>
 <table dir="ltr"><tr><th></th><th>Play = Yes</th><th>Play = No</th></tr>
 <tr><td>P(Sunny | ·)</td><td>2/9</td><td>3/5</td></tr><tr><td>P(Cool | ·)</td><td>3/9</td><td>1/5</td></tr>
 <tr><td>P(High | ·)</td><td>3/9</td><td>4/5</td></tr><tr><td>P(Strong | ·)</td><td>3/9</td><td>3/5</td></tr>
 <tr><td>Prior</td><td>9/14</td><td>5/14</td></tr></table>
 $$P(\\text{Yes}\\mid x) \\propto \\tfrac29\\cdot\\tfrac39\\cdot\\tfrac39\\cdot\\tfrac39\\cdot\\tfrac{9}{14} = 0.0053$$
 $$P(\\text{No}\\mid x) \\propto \\tfrac35\\cdot\\tfrac15\\cdot\\tfrac45\\cdot\\tfrac35\\cdot\\tfrac{5}{14} = 0.0206$$
 <p>← <strong>label x to be "No"</strong>.</p>
 <h3>تمرين السلايد: Z = (Rain، Hot، High، Weak)</h3>
 <p>السلايد بيسيبه سؤال. الحل (حسابنا):</p>
 $$\\text{Yes}: \\tfrac39\\cdot\\tfrac29\\cdot\\tfrac39\\cdot\\tfrac69\\cdot\\tfrac{9}{14} = 0.0106$$
 $$\\text{No}: \\tfrac25\\cdot\\tfrac25\\cdot\\tfrac45\\cdot\\tfrac25\\cdot\\tfrac{5}{14} = 0.0183$$
 <p>← <strong>No</strong>.</p>`,
 example:"زي ما تقارن مرشحين لوظيفة بنقط: كل صفة ليها نقط، تضرب النقط، واللي مجموعه أكبر يكسب، حتى لو الأرقام صغيرة.",
 mistake:"نسيان ضرب الـ prior (9/14 و 5/14) في الآخر. من غيره ممكن تطلع إجابة غلط لما الـ classes مش متوازنة.",
 linkback:"argmax من p6، والضرب من p7، والأرقام من جداول p8.",
 q:{text:"لو يوم (Overcast، Hot، High، Weak)، P(No | x) هتبقى:",opts:["صفر، لأن P(Overcast | No) = 0/5","أكبر من Yes","1","مش ممكن تتحسب"],correct:0,why:"أي عامل صفر بيصفّر حاصل الضرب كله. ده الـ zero-probability problem (p12)."}},

{id:"p10",title:"مثال الحيوانات: نقدر نلعب معاه؟",
 idea:"14 حيوان: 8 Yes و 6 No. Test = (Cow، Medium، Black). Yes: 3/8 × 2/8 × 3/8 × 8/14 = 0.0200. No: 2/6 × 2/6 × 1/6 × 6/14 = 0.0079 ← Yes.",
 body:`${T_ANIMAL}
 <p>جداول الـ likelihood اللي في السلايد:</p>${T_ANIMAL_LIK}
 <p>Test = (Animal = Cow، Size = Medium، Color = Black):</p>
 $$P(\\text{Yes}\\mid \\text{Test}) \\propto \\tfrac38\\cdot\\tfrac28\\cdot\\tfrac38\\cdot\\tfrac{8}{14} = 0.0200$$
 $$P(\\text{No}\\mid \\text{Test}) \\propto \\tfrac26\\cdot\\tfrac26\\cdot\\tfrac16\\cdot\\tfrac{6}{14} = 0.0079$$
 <p>Yes أكبر ← <strong>نقدر نلعب معاها (Yes)</strong>.</p>
 <p>لاحظ: مفيش ولا صف في الداتا بالظبط (Cow، Medium، Black)، ومع ذلك قدرنا نتنبأ لأننا بنحسب كل feature لوحدها.</p>`,
 example:"لو عمرك ما شفت بقرة سودا متوسطة الحجم، بس شفت بقر كتير هادي وحيوانات سودا كتير هادية، هتخمن إنها هادية. ده نفس المنطق.",
 mistake:"كتابة P(Black | Yes) = 3/14. المقام 8 (عدد Yes)، فهي 3/8.",
 linkback:"نفس خطوات Play Tennis (p8 و p9) بداتا تانية.",
 q:{text:"في نفس الداتا، Test = (Rat، Small، Brown). أنهي أكبر؟",opts:["No","Yes","متساويين","مش ممكن تتحسب"],correct:0,why:"Yes: 1/8 × 3/8 × 2/8 × 8/14 = 0.0067. No: 3/6 × 2/6 × 3/6 × 6/14 = 0.0357. No."}},

{id:"p11",title:"مسألة Sheet 1 Q2 / Revision Q4: العربيات المسروقة",
 idea:"X = (Red، SUV، Domestic). Prior 0.5 و 0.5. Yes: 0.5 × 0.6 × 0.2 × 0.4 = 0.024. No: 0.5 × 0.4 × 0.6 × 0.6 = 0.072 ← No (مش هتتسرق).",
 body:`<p><span class="qt">Using the Naïve Bayes classification approach, compute in detail the prediction (i.e., will be stolen or not) for a Red, SUV, and Domestic car.</span></p>${T_CAR}
 <h3>Step 1: Prior</h3><p>P(Yes) = 5/10 = 0.5، P(No) = 5/10 = 0.5.</p>
 <h3>Step 2: Likelihood</h3>${T_CAR_LIK}
 <h3>Step 3: Posterior scores</h3>
 $$P(\\text{Yes}\\mid X) \\propto 0.5 \\times 0.6 \\times 0.2 \\times 0.4 = 0.024$$
 $$P(\\text{No}\\mid X) \\propto 0.5 \\times 0.4 \\times 0.6 \\times 0.6 = 0.072$$
 <p>$P(\\text{No}\\mid X) > P(\\text{Yes}\\mid X)$ ← <strong>Prediction: No</strong>.</p>`,
 example:"زي شركة تأمين بتقدّر الخطر: اللون الأحمر بيرفع الخطر شوية، بس الـ SUV والـ Domestic بيقللوه أكتر، فالمحصلة خطر أقل.",
 mistake:"الوقوف عند Red لأن 3/5 من المسروقين حمر وتقول Yes. لازم تضرب كل الـ features؛ SUV (0.2 مقابل 0.6) بيقلب النتيجة.",
 linkback:"نفس طريقة p9 و p10: prior × كل likelihood ← قارن.",
 q:{text:"في نفس الداتا، عربية (Red، Sports، Domestic):",opts:["Yes","No","متساويين","مش ممكن"],correct:0,why:"Yes: 0.5 × 3/5 × 4/5 × 2/5 = 0.096. No: 0.5 × 2/5 × 2/5 × 3/5 = 0.048. Yes (Sports في Yes 4/5 وفي No 2/5)."}},

{id:"p12",title:"الـ Zero-Probability Problem و Laplace Correction",
 idea:"لو أي conditional probability = 0، حاصل الضرب كله بيبقى 0. الحل: Laplace correction، نزود 1 لكل حالة. Low 0/1000 ← 1/1003 = 0.001.",
 body:`<ul><li>Naive Bayes محتاج كل conditional probability تبقى <strong>non-zero</strong>، وإلا الاحتمال المتوقع هيبقى صفر.</li>
 <li>مثال: داتا فيها 1000 tuple: income = low (0)، medium (990)، high (10).</li></ul>
 <table dir="ltr"><tr><th>income</th><th>Before</th><th>Laplace (add 1 to each case)</th></tr>
 <tr><td>low</td><td>0/1000 = 0</td><td>1/1003 = 0.001</td></tr>
 <tr><td>medium</td><td>990/1000 = 0.990</td><td>991/1003 = 0.988</td></tr>
 <tr><td>high</td><td>10/1000 = 0.010</td><td>11/1003 = 0.011</td></tr></table>
 <p>المقام بقى 1003 لأننا زودنا 1 لكل واحدة من الـ 3 قيم (1000 + 3).</p>
 <p><span class="qt">The "corrected" prob. estimates are close to their "uncorrected" counterparts.</span></p>
 <p>في Play Tennis: $P(\\text{Overcast}\\mid\\text{No}) = 0/5$. بالـ Laplace تبقى $(0+1)/(5+3) = 1/8$ (3 قيم لـ Outlook). <small>(تطبيق منّا للقاعدة.)</small></p>`,
 example:"طالب جاب صفر في سؤال واحد، لو الدرجة النهائية حاصل ضرب كل الأسئلة هتبقى صفر مهما كان شاطر في الباقي. Laplace زي إنك تدّي كل سؤال درجة صغيرة على الأقل.",
 mistake:"زيادة 1 على البسط بس ونسيان المقام. لازم تزود عدد القيم الممكنة على المقام (1000 + 3 = 1003)، عشان المجموع يفضل 1.",
 linkback:"سؤال p9: Overcast مع No = 0/5 بيصفّر الـ posterior. ده الحل.",
 q:{text:"Feature ليها 4 قيم، و 20 مثال في الـ class، وقيمة معينة ظهرت 0 مرة. بالـ Laplace:",opts:["1/24","1/20","0","1/21"],correct:0,why:"(0 + 1) / (20 + 4). المقام بيزيد بعدد القيم."}}
];

/* ============ English ============ */
const EN=[
{id:"p1",title:"Spam detector: probability from counting",
 idea:"If 20 spam and 5 non-spam emails contain \"Buy\", P(spam | Buy) = 20/25 = 80%. \"Cheap\" → 60%. Both words → 12 and 0 → 100%.",
 body:`<p>The slides open with a quiz: if an email contains a word, what is the probability it is spam? They draw warning icons and count them:</p>${T_SPAM}
 <p>The idea: probability = spam emails containing the word ÷ all emails containing the word. That is a <span class="en">conditional probability</span>: $P(\\text{spam} \\mid \\text{word})$.</p>
 <p>Note the last row: emails with both words are few, and none of them is non-spam, giving 100%. The more words we combine, the fewer emails contain that exact combination, which is why Naive Bayes looks at each word separately (p7).</p>`,
 example:"If 20 of 25 messages saying \"congratulations, you won\" were scams, a new message with that phrase is a scam with probability 80%.",
 mistake:"Computing 20 / (all spam) instead of 20 / (all emails with the word). The denominator is the emails containing the word (20 + 5 = 25), because the condition is the word being present.",
 linkback:"KNN and decision trees output a class. Here the model outputs a probability for each class.",
 q:{text:"\"Free\" appears in 30 spam and 10 non-spam emails. P(spam | Free):",opts:["75%","30%","25%","33%"],correct:0,why:"30 / (30 + 10) = 0.75. 25% is P(not spam | Free)."}},

{id:"p2",title:"What Naive Bayes is",
 idea:"A supervised algorithm for classification (including multi-class). Probabilistic: it computes conditional probabilities of the features and gives a probability distribution over classes. Simple and fast, needs less data, less prone to overfitting.",
 body:`<ul><li><span class="qt">Naive Bayes is a supervised machine learning algorithm that can be trained to classify data into multi-class categories.</span></li>
 <li>It is a <strong>probabilistic model</strong>: it computes the conditional probabilities of the input features and assigns probability distributions to each possible class.</li>
 <li><strong>Simplicity and speed</strong>: known for its simplicity and faster performance than complex models on large datasets.</li>
 <li><strong>Training data and overfitting</strong>: needs less training data and is less prone to overfitting than many other models.</li></ul>`,
 example:"An experienced doctor saying \"these symptoms are probably a cold, 70%, flu 25%\" rather than naming one disease with no numbers.",
 mistake:"\"Naive Bayes is only for binary classification.\" The slide says multi-class categories.",
 linkback:"Decision trees (Lecture 3) overfit easily. Naive Bayes is less prone to it.",
 q:{text:"Which is NOT a property of Naive Bayes according to the slide?",opts:["Probabilistic","Needs less data","Very prone to overfitting","Simple and fast"],correct:2,why:"The slide says less prone to overfitting."}},

{id:"p3",title:"Applications",
 idea:"Spam filtering, sentiment analysis, document classification, medical diagnosis assistance, recommendation systems.",
 body:`<table><tr><th>Application</th><th>How</th></tr>
 <tr><td><span class="en">Email Spam Filtering</span></td><td>Analyses keyword presence in messages</td></tr>
 <tr><td><span class="en">Sentiment Analysis</span></td><td>Uses word frequencies to gauge positive or negative tone</td></tr>
 <tr><td><span class="en">Document Classification</span></td><td>Puts documents into predefined topics</td></tr>
 <tr><td><span class="en">Medical Diagnosis Assistance</span></td><td>Predicts diseases from symptoms</td></tr>
 <tr><td><span class="en">Recommendation Systems</span></td><td>Suggests products based on user preferences</td></tr></table>`,
 example:"Restaurant reviews: words like \"amazing\" and \"will come back\" raise the probability of positive; \"cold\" and \"late\" raise negative.",
 mistake:"Thinking Naive Bayes does not suit text. Most of its well-known uses are text (spam, sentiment, documents), because each word is a feature.",
 linkback:"The spam detector (p1) is the first application on the list.",
 q:{text:"Classifying a tweet as \"happy\" or \"sad\" from its words:",opts:["Sentiment analysis","Recommendation","Medical diagnosis","Regression"],correct:0,why:"Word frequencies to gauge positive/negative tone."}},

{id:"p4",title:"Bayes rule",
 idea:"P(A, B) = P(A|B) P(B) = P(B|A) P(A), hence P(A|B) = P(B|A) P(A) / P(B).",
 body:`<p>The probability that A and B occur at the same time:</p>
 $$P(A,B) = P(A\\mid B)\\,P(B) = P(B\\mid A)\\,P(A)$$
 <p>Equate the two sides:</p>
 $$P(A\\mid B)\\,P(B) = P(B\\mid A)\\,P(A) \\;\\Rightarrow\\; P(A\\mid B) = \\frac{P(B\\mid A)\\,P(A)}{P(B)}$$
 <p>The slide draws two overlapping circles (Venn): A and B, with the overlap being $P(A,B)$.</p>
 <p>The point: if you know $P(B\\mid A)$ and want $P(A\\mid B)$, Bayes flips it.</p>`,
 example:"You know 90% of flu patients have a fever (P(fever | flu)). You want the reverse: someone has a fever, how likely is flu? Bayes computes it.",
 mistake:"Assuming P(A|B) = P(B|A). Not at all: most flu patients have a fever, but most people with a fever do not have flu.",
 linkback:"In p1 we computed P(spam | word) by direct counting. Bayes computes it the other way round when direct counting is hard.",
 q:{text:"P(B|A) = 0.5, P(A) = 0.2, P(B) = 0.25. P(A|B):",opts:["0.4","0.1","0.5","0.625"],correct:0,why:"0.5 × 0.2 / 0.25 = 0.4. 0.1 is the numerator without dividing."}},

{id:"p5",title:"Bayes for classification: posterior, likelihood, prior",
 idea:"Given X and classes C1…CN, compute P(Ci | X) for each class and pick the largest. P(Ci|X) = P(X|Ci) P(Ci) / P(X): posterior = likelihood × prior / evidence.",
 body:`<p>From the slide: <span class="qt">Given unknown vector "X" and "N" Classes C1, C2, C3, …, CN. Required the probability that "X" belongs to class Ci.</span></p>
 <p>So compute $P(C_i\\mid X)$ for $i = 1 \\ldots N$ and assign X to class m if $P(C_m\\mid X) > P(C_i\\mid X)$ for all $i \\ne m$.</p>
 $$P(C_i\\mid X) = \\frac{P(X\\mid C_i)\\,P(C_i)}{P(X)}$$
 <table><tr><th>Part</th><th>Name</th><th>Meaning</th></tr>
 <tr><td>$P(C_i\\mid X)$</td><td><span class="en">Posterior</span></td><td>Probability of the class after seeing the features</td></tr>
 <tr><td>$P(X\\mid C_i)$</td><td><span class="en">Likelihood</span></td><td>Probability of these features if the class is Ci</td></tr>
 <tr><td>$P(C_i)$</td><td><span class="en">Prior</span></td><td>Probability of the class before any features (its share of the data)</td></tr>
 <tr><td>$P(X)$</td><td><span class="en">Evidence</span></td><td>Probability of the features themselves</td></tr></table>
 <p><small>The word \"evidence\" is not on the slide (it names posterior, likelihood and prior only); added because it is common.</small></p>
 <h3>Practice: which part?</h3><div class="drill" data-drill="term"></div>`,
 example:"Prior: 10% of emails are spam to begin with. Likelihood: the chance of \"Buy\" in spam. Posterior: after seeing \"Buy\", the new chance of spam.",
 mistake:"Mixing up prior and posterior. The prior comes before seeing the features (the class share in the data); the posterior comes after.",
 linkback:"Bayes rule (p4) with A replaced by the class and B by the features.",
 q:{text:"In Play Tennis, P(Play = Yes) = 9/14 is the:",opts:["Prior","Likelihood","Posterior","Evidence"],correct:0,why:"The class share in the data before any features."}},

{id:"p6",title:"MAP: pick the class with the largest posterior",
 idea:"P(X) is the same for every class, so drop it. Compute P(X|Ci) × P(Ci) for each class and take the argmax. This is MAP: maximum a posteriori.",
 body:`<p>For N classes we compare:</p>
 $$\\frac{P(X\\mid C_1)P(C_1)}{P(X)},\\; \\frac{P(X\\mid C_2)P(C_2)}{P(X)},\\; \\ldots,\\; \\frac{P(X\\mid C_N)P(C_N)}{P(X)}$$
 <p><strong>P(X) can be ignored</strong>: the denominator is the same in every fraction, so it does not change which is largest.</p>
 <p><strong>MAP: Maximum A Posterior</strong>. Select the class with the maximum probability:</p>
 $$\\hat C = \\arg\\max_i \\; P(X\\mid C_i)\\,P(C_i)$$`,
 example:"Comparing three salaries that all pay the same tax rate: you don't need to compute the tax to know who earns most.",
 mistake:"Treating the resulting numbers (0.0053 and 0.0206) as real probabilities that sum to 1. They are unnormalised (not divided by P(X)) and only useful for comparison. (To get probabilities, divide each by their sum.)",
 linkback:"The \"assign X to class m if its posterior is largest\" rule from p5, without the denominator.",
 q:{text:"Why is P(X) dropped in Naive Bayes?",opts:["It is always 1","It is the same for all classes, so it does not affect the argmax","It is zero","It is the prior"],correct:1,why:"Same denominator for every fraction. It is neither 1 nor 0."}},

{id:"p7",title:"The naive assumption: independent features",
 idea:"If x1…xn are independent given the class, P(X|Ci) = P(x1|Ci) × P(x2|Ci) × … × P(xn|Ci). This assumption is what makes it \"naive\".",
 body:`<p>Feature vector $X = (x_1, x_2, x_3, \\ldots, x_n)$. If the features are <strong>independent</strong>:</p>
 $$P(X\\mid C_i) = P(x_1\\mid C_i)\\cdot P(x_2\\mid C_i)\\cdot P(x_3\\mid C_i)\\cdots = \\prod_{k=1}^{n} P(x_k\\mid C_i)$$
 <p><span class="qt">Naïve Bayes Classifier assumes independent features.</span></p>
 <p>So the final rule is:</p>
 $$\\hat C = \\arg\\max_i \\; P(C_i)\\prod_{k=1}^{n} P(x_k\\mid C_i)$$
 <p>Why it matters: in p1 the combination \"Buy\" and \"Cheap\" was rare. With this assumption each word is counted on its own (many reliable counts) and the results are multiplied.</p>`,
 example:"Guessing whether someone supports a club: the chance they wear its colour if they support it, times the chance they watch its matches if they support it. We treat the two as independent even though they are related, and the guess still works well most of the time.",
 mistake:"Thinking the assumption must hold for the model to work. It is \"naive\" because it is usually false (words are related), yet the model performs well in practice.",
 linkback:"The likelihood $P(X\\mid C_i)$ from p5 becomes a product of simple likelihoods.",
 q:{text:"\"Naive\" in Naive Bayes means:",opts:["It assumes features are independent given the class","It does not learn","It uses a single feature","It ignores the prior"],correct:0,why:"It assumes independent features. It still uses every feature and the prior."}},

{id:"p8",title:"Play Tennis: learning phase",
 idea:"Prior: P(Yes) = 9/14, P(No) = 5/14. One likelihood table per feature: count of the value with Yes ÷ 9, with No ÷ 5.",
 body:`<p>The same Play Tennis table (14 days, D1 to D14) as Lecture 3.</p>
 <p><strong>Learning phase</strong>: $P(\\text{Play=Yes}) = 9/14$, $P(\\text{Play=No}) = 5/14$.</p>${T_TEN_LIK}
 <p>For example, Sunny: the Sunny days with Yes are D9 and D11 → 2 of the 9 Yes days → 2/9. Sunny with No: D1, D2, D8 → 3 of 5 → 3/5.</p>
 <p>Each column sums to 1 (e.g. 2/9 + 4/9 + 3/9 = 1).</p>`,
 example:"Like keeping match-day statistics: of the 9 times you played, how many were sunny? Of the 5 times you didn't, how many?",
 mistake:"Dividing by 14 instead of the class count. P(Sunny | Yes) = 2/9, not 2/14; the denominator is the number of Yes days only.",
 linkback:"The same data as the ID3 example in Lecture 3; here we count probabilities instead of computing entropy.",
 q:{text:"From the table, P(Humidity = Normal | Play = No):",opts:["1/5","6/9","4/5","1/14"],correct:0,why:"One Normal day out of the 5 No days (D6). 6/9 is for Yes."}},

{id:"p9",title:"Play Tennis: test phase",
 idea:"x = (Sunny, Cool, High, Strong). Yes: 2/9 × 3/9 × 3/9 × 3/9 × 9/14 = 0.0053. No: 3/5 × 1/5 × 4/5 × 3/5 × 5/14 = 0.0206. No is larger → No.",
 body:`<p><span class="qt">Given a new instance, predict its label</span>: x = (Outlook = Sunny, Temperature = Cool, Humidity = High, Wind = Strong).</p>
 <table dir="ltr"><tr><th></th><th>Play = Yes</th><th>Play = No</th></tr>
 <tr><td>P(Sunny | ·)</td><td>2/9</td><td>3/5</td></tr><tr><td>P(Cool | ·)</td><td>3/9</td><td>1/5</td></tr>
 <tr><td>P(High | ·)</td><td>3/9</td><td>4/5</td></tr><tr><td>P(Strong | ·)</td><td>3/9</td><td>3/5</td></tr>
 <tr><td>Prior</td><td>9/14</td><td>5/14</td></tr></table>
 $$P(\\text{Yes}\\mid x) \\propto \\tfrac29\\cdot\\tfrac39\\cdot\\tfrac39\\cdot\\tfrac39\\cdot\\tfrac{9}{14} = 0.0053$$
 $$P(\\text{No}\\mid x) \\propto \\tfrac35\\cdot\\tfrac15\\cdot\\tfrac45\\cdot\\tfrac35\\cdot\\tfrac{5}{14} = 0.0206$$
 <p>→ <strong>label x to be \"No\"</strong>.</p>
 <h3>The slide's exercise: Z = (Rain, Hot, High, Weak)</h3>
 <p>The slide leaves it as a question. Solution (our calculation):</p>
 $$\\text{Yes}: \\tfrac39\\cdot\\tfrac29\\cdot\\tfrac39\\cdot\\tfrac69\\cdot\\tfrac{9}{14} = 0.0106$$
 $$\\text{No}: \\tfrac25\\cdot\\tfrac25\\cdot\\tfrac45\\cdot\\tfrac25\\cdot\\tfrac{5}{14} = 0.0183$$
 <p>→ <strong>No</strong>.</p>`,
 example:"Like scoring job candidates: each trait gets points, you multiply them, and the larger product wins even if the numbers are small.",
 mistake:"Forgetting to multiply by the prior (9/14 and 5/14). Without it the answer can be wrong when the classes are unbalanced.",
 linkback:"argmax from p6, the product from p7, the numbers from the p8 tables.",
 q:{text:"For a day (Overcast, Hot, High, Weak), P(No | x) is:",opts:["Zero, because P(Overcast | No) = 0/5","Larger than Yes","1","Impossible to compute"],correct:0,why:"Any zero factor makes the whole product zero. That is the zero-probability problem (p12)."}},

{id:"p10",title:"Animal example: can we pet it?",
 idea:"14 animals: 8 Yes, 6 No. Test = (Cow, Medium, Black). Yes: 3/8 × 2/8 × 3/8 × 8/14 = 0.0200. No: 2/6 × 2/6 × 1/6 × 6/14 = 0.0079 → Yes.",
 body:`${T_ANIMAL}
 <p>The likelihood tables on the slide:</p>${T_ANIMAL_LIK}
 <p>Test = (Animal = Cow, Size = Medium, Color = Black):</p>
 $$P(\\text{Yes}\\mid \\text{Test}) \\propto \\tfrac38\\cdot\\tfrac28\\cdot\\tfrac38\\cdot\\tfrac{8}{14} = 0.0200$$
 $$P(\\text{No}\\mid \\text{Test}) \\propto \\tfrac26\\cdot\\tfrac26\\cdot\\tfrac16\\cdot\\tfrac{6}{14} = 0.0079$$
 <p>Yes is larger → <strong>we can pet it (Yes)</strong>.</p>
 <p>Note: no row in the data is exactly (Cow, Medium, Black), yet we can still predict, because each feature is counted separately.</p>`,
 example:"You have never seen a medium-sized black cow, but you have seen many calm cows and many calm black animals, so you guess it is calm. Same logic.",
 mistake:"Writing P(Black | Yes) = 3/14. The denominator is 8 (the Yes count), so it is 3/8.",
 linkback:"The same steps as Play Tennis (p8 and p9) on different data.",
 q:{text:"Same data, Test = (Rat, Small, Brown). Which is larger?",opts:["No","Yes","Equal","Cannot be computed"],correct:0,why:"Yes: 1/8 × 3/8 × 2/8 × 8/14 = 0.0067. No: 3/6 × 2/6 × 3/6 × 6/14 = 0.0357. No."}},

{id:"p11",title:"Sheet 1 Q2 / Revision Q4: stolen cars",
 idea:"X = (Red, SUV, Domestic). Priors 0.5 and 0.5. Yes: 0.5 × 0.6 × 0.2 × 0.4 = 0.024. No: 0.5 × 0.4 × 0.6 × 0.6 = 0.072 → No (not stolen).",
 body:`<p><span class="qt">Using the Naïve Bayes classification approach, compute in detail the prediction (i.e., will be stolen or not) for a Red, SUV, and Domestic car.</span></p>${T_CAR}
 <h3>Step 1: prior</h3><p>P(Yes) = 5/10 = 0.5, P(No) = 5/10 = 0.5.</p>
 <h3>Step 2: likelihood</h3>${T_CAR_LIK}
 <h3>Step 3: posterior scores</h3>
 $$P(\\text{Yes}\\mid X) \\propto 0.5 \\times 0.6 \\times 0.2 \\times 0.4 = 0.024$$
 $$P(\\text{No}\\mid X) \\propto 0.5 \\times 0.4 \\times 0.6 \\times 0.6 = 0.072$$
 <p>$P(\\text{No}\\mid X) > P(\\text{Yes}\\mid X)$ → <strong>prediction: No</strong>.</p>`,
 example:"Like an insurer estimating risk: red raises the risk a little, but SUV and domestic lower it more, so overall the risk is lower.",
 mistake:"Stopping at Red because 3/5 of stolen cars are red and answering Yes. Multiply every feature; SUV (0.2 versus 0.6) flips the result.",
 linkback:"Same method as p9 and p10: prior × every likelihood → compare.",
 q:{text:"Same data, a (Red, Sports, Domestic) car:",opts:["Yes","No","Equal","Impossible"],correct:0,why:"Yes: 0.5 × 3/5 × 4/5 × 2/5 = 0.096. No: 0.5 × 2/5 × 2/5 × 3/5 = 0.048. Yes (Sports is 4/5 in Yes, 2/5 in No)."}},

{id:"p12",title:"The zero-probability problem and Laplace correction",
 idea:"If any conditional probability is 0, the whole product is 0. Fix: Laplace correction, add 1 to each case. Low 0/1000 → 1/1003 = 0.001.",
 body:`<ul><li>Naive Bayes needs every conditional probability to be <strong>non-zero</strong>; otherwise the predicted probability is zero.</li>
 <li>Example: a dataset with 1000 tuples: income = low (0), medium (990), high (10).</li></ul>
 <table dir="ltr"><tr><th>income</th><th>Before</th><th>Laplace (add 1 to each case)</th></tr>
 <tr><td>low</td><td>0/1000 = 0</td><td>1/1003 = 0.001</td></tr>
 <tr><td>medium</td><td>990/1000 = 0.990</td><td>991/1003 = 0.988</td></tr>
 <tr><td>high</td><td>10/1000 = 0.010</td><td>11/1003 = 0.011</td></tr></table>
 <p>The denominator becomes 1003 because 1 was added to each of the 3 values (1000 + 3).</p>
 <p><span class="qt">The "corrected" prob. estimates are close to their "uncorrected" counterparts.</span></p>
 <p>In Play Tennis: $P(\\text{Overcast}\\mid\\text{No}) = 0/5$. With Laplace it becomes $(0+1)/(5+3) = 1/8$ (Outlook has 3 values). <small>(Our application of the rule.)</small></p>`,
 example:"A student scores zero on one question; if the final mark were the product of all questions it would be zero however good the rest was. Laplace is like giving every question a small minimum.",
 mistake:"Adding 1 to the numerator only. Add the number of possible values to the denominator too (1000 + 3 = 1003) so the probabilities still sum to 1.",
 linkback:"The p9 question: Overcast with No = 0/5 wipes out the posterior. This is the fix.",
 q:{text:"A feature has 4 values, the class has 20 examples, and one value appears 0 times. With Laplace:",opts:["1/24","1/20","0","1/21"],correct:0,why:"(0 + 1) / (20 + 4). The denominator grows by the number of values."}}
];

const LECTURE={
key:"machine-learning/04",
title:"Machine Learning - Lecture 4",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:4,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lecture 4",
     sub:"Naive Bayes · Fall 2025 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">Lecture 4: Naive Bayes</span>، ومسألة <span class="en">Sheet 1 Q2</span> و <span class="en">Midterm Revision Q4</span>.'},
 en:{title:"Machine Learning · Lecture 4",
     sub:"Naive Bayes · Fall 2025 · study guide",
     foot:'Content from the <span class="en">Lecture 4: Naive Bayes</span> slides, plus <span class="en">Sheet 1 Q2</span> and <span class="en">Midterm Revision Q4</span>.'}
},
parts:{ar:AR,en:EN},
drills:{
 term:{choices:[{v:"pr",label:"Prior"},{v:"li",label:"Likelihood"},{v:"po",label:"Posterior"},{v:"ev",label:"Evidence"}],
  ar:[{t:"P(Play = No) = 5/14",a:"pr",why:"نسبة الـ class."},{t:"P(Sunny | Yes) = 2/9",a:"li",why:"feature بشرط class."},{t:"P(Yes | Sunny, Cool, High, Strong)",a:"po",why:"class بشرط الـ features."},{t:"P(Red, SUV, Domestic)",a:"ev",why:"احتمال الـ features نفسها (المقام)."},{t:"P(stolen = Yes) = 0.5",a:"pr",why:"قبل أي features."},{t:"P(Black | can pet = Yes) = 3/8",a:"li",why:"feature بشرط class."}],
  en:[{t:"P(Play = No) = 5/14",a:"pr",why:"Class share."},{t:"P(Sunny | Yes) = 2/9",a:"li",why:"Feature given class."},{t:"P(Yes | Sunny, Cool, High, Strong)",a:"po",why:"Class given features."},{t:"P(Red, SUV, Domestic)",a:"ev",why:"Probability of the features themselves (the denominator)."},{t:"P(stolen = Yes) = 0.5",a:"pr",why:"Before any features."},{t:"P(Black | can pet = Yes) = 3/8",a:"li",why:"Feature given class."}]}
},
final:{
ar:[
 {text:"\"Cheap\" في 15 spam و 10 مش spam. P(spam | Cheap):",opts:["60%","40%","15%","80%"],correct:0,part:"p1",why:"15/25."},
 {text:"Naive Bayes model من نوع:",opts:["Probabilistic، supervised","Distance-based، lazy","Tree-based","Unsupervised clustering"],correct:0,part:"p2",why:"probabilistic model، supervised."},
 {text:"Bayes rule:",opts:["P(A|B) = P(B|A) P(A) / P(B)","P(A|B) = P(A) P(B)","P(A|B) = P(B|A)","P(A|B) = P(A,B) × P(B)"],correct:0,part:"p4",why:"من P(A,B) = P(A|B)P(B) = P(B|A)P(A)."},
 {text:"في P(C|X) = P(X|C) P(C) / P(X)، الـ P(X|C) اسمها:",opts:["Likelihood","Prior","Posterior","MAP"],correct:0,part:"p5",why:"احتمال الـ features بشرط الـ class."},
 {text:"MAP معناها:",opts:["Maximum A Posterior: اختار أكبر posterior","Minimum Average Probability","Mean Absolute Probability","اختار أكبر prior"],correct:0,part:"p6",why:"argmax P(X|C) P(C)."},
 {text:"الافتراض الأساسي في Naive Bayes:",opts:["الـ features independent بشرط الـ class","الـ classes متساوية","الـ features continuous","مفيش prior"],correct:0,part:"p7",why:"assumes independent features."},
 {text:"P(Outlook = Overcast | Play = Yes):",opts:["4/9","4/14","0/5","3/9"],correct:0,part:"p8",why:"4 أيام Overcast كلهم Yes من 9."},
 {text:"في Test phase بتاع Play Tennis، x = (Sunny، Cool، High، Strong) اتصنف:",opts:["No (0.0206 > 0.0053)","Yes","متساوي","مش ممكن"],correct:0,part:"p9",why:"No أكبر."},
 {text:"ليه x = (Sunny، Cool، High، Strong) اتصنف No رغم إن Yes أكتر في الداتا؟",opts:["لأن الـ likelihoods بتاعة No للقيم دي أكبر بكتير وغلبت الـ prior","لأن P(X) أكبر","لأن الـ prior بتاع No أكبر","غلط في السلايد"],correct:0,part:"p9",why:"9/14 > 5/14، بس 3/5 و 4/5 و 3/5 أكبر بكتير من 2/9 و 3/9."},
 {text:"في مثال الحيوانات، P(Size = Medium | Yes):",opts:["2/8","2/6","2/14","3/8"],correct:0,part:"p10",why:"صفين Medium من 8 Yes."},
 {text:"(Cow، Medium، Black) اتصنف:",opts:["Yes (0.0200 > 0.0079)","No","متساوي","مش موجود في الداتا فمينفعش"],correct:0,part:"p10",why:"Naive Bayes بيحسب كل feature لوحدها."},
 {text:"عربية (Red، SUV، Domestic): P(No | X) ∝",opts:["0.072","0.024","0.5","0.096"],correct:0,part:"p11",why:"0.5 × 0.4 × 0.6 × 0.6."},
 {text:"Laplace correction بيحل:",opts:["Zero-probability problem","Overfitting","Imbalanced classes","Missing labels"],correct:0,part:"p12",why:"بيمنع أي احتمال يبقى صفر."},
 {text:"1000 tuple، low = 0، medium = 990، high = 10. بعد Laplace، medium:",opts:["991/1003 = 0.988","990/1000","991/1001","0.990"],correct:0,part:"p12",why:"+1 لكل حالة، والمقام + 3."}],
en:[
 {text:"\"Cheap\" appears in 15 spam and 10 non-spam emails. P(spam | Cheap):",opts:["60%","40%","15%","80%"],correct:0,part:"p1",why:"15/25."},
 {text:"Naive Bayes is a model that is:",opts:["Probabilistic and supervised","Distance-based and lazy","Tree-based","Unsupervised clustering"],correct:0,part:"p2",why:"A probabilistic, supervised model."},
 {text:"Bayes rule:",opts:["P(A|B) = P(B|A) P(A) / P(B)","P(A|B) = P(A) P(B)","P(A|B) = P(B|A)","P(A|B) = P(A,B) × P(B)"],correct:0,part:"p4",why:"From P(A,B) = P(A|B)P(B) = P(B|A)P(A)."},
 {text:"In P(C|X) = P(X|C) P(C) / P(X), P(X|C) is the:",opts:["Likelihood","Prior","Posterior","MAP"],correct:0,part:"p5",why:"Probability of the features given the class."},
 {text:"MAP means:",opts:["Maximum A Posterior: pick the largest posterior","Minimum Average Probability","Mean Absolute Probability","Pick the largest prior"],correct:0,part:"p6",why:"argmax P(X|C) P(C)."},
 {text:"The key assumption of Naive Bayes:",opts:["Features are independent given the class","Classes are equal","Features are continuous","There is no prior"],correct:0,part:"p7",why:"Assumes independent features."},
 {text:"P(Outlook = Overcast | Play = Yes):",opts:["4/9","4/14","0/5","3/9"],correct:0,part:"p8",why:"All 4 Overcast days are Yes, out of 9."},
 {text:"In the Play Tennis test phase, x = (Sunny, Cool, High, Strong) is classified:",opts:["No (0.0206 > 0.0053)","Yes","Tie","Impossible"],correct:0,part:"p9",why:"No is larger."},
 {text:"Why is x = (Sunny, Cool, High, Strong) classified No although Yes is more common in the data?",opts:["No's likelihoods for these values are much larger and outweigh the prior","P(X) is larger","No's prior is larger","A slide error"],correct:0,part:"p9",why:"9/14 > 5/14, but 3/5, 4/5 and 3/5 are far larger than 2/9 and 3/9."},
 {text:"In the animal example, P(Size = Medium | Yes):",opts:["2/8","2/6","2/14","3/8"],correct:0,part:"p10",why:"Two Medium rows out of 8 Yes."},
 {text:"(Cow, Medium, Black) is classified:",opts:["Yes (0.0200 > 0.0079)","No","Tie","Not in the data, so impossible"],correct:0,part:"p10",why:"Naive Bayes counts each feature separately."},
 {text:"Car (Red, SUV, Domestic): P(No | X) ∝",opts:["0.072","0.024","0.5","0.096"],correct:0,part:"p11",why:"0.5 × 0.4 × 0.6 × 0.6."},
 {text:"Laplace correction solves:",opts:["The zero-probability problem","Overfitting","Imbalanced classes","Missing labels"],correct:0,part:"p12",why:"It stops any probability from being zero."},
 {text:"1000 tuples: low = 0, medium = 990, high = 10. After Laplace, medium is:",opts:["991/1003 = 0.988","990/1000","991/1001","0.990"],correct:0,part:"p12",why:"+1 per case, denominator + 3."}]
},
keyPoints:{
ar:[
 "P(spam | word) = spam اللي فيهم الكلمة ÷ كل اللي فيهم الكلمة. Buy 80%، Cheap 60%.",
 "Naive Bayes: supervised، probabilistic، multi-class، بسيط وسريع، داتا أقل، overfitting أقل.",
 "Bayes: P(A|B) = P(B|A) P(A) / P(B). Posterior = Likelihood × Prior / P(X).",
 "MAP: P(X) نشيله، نختار argmax P(C) × Π P(xᵢ | C). الافتراض: features independent.",
 "Likelihood = عدد القيمة مع الـ class ÷ عدد الـ class (2/9 مش 2/14). ما تنساش الـ prior.",
 "Tennis (Sunny، Cool، High، Strong): Yes 0.0053، No 0.0206 ← No. حيوانات (Cow، Medium، Black): Yes 0.0200، No 0.0079 ← Yes.",
 "عربيات (Red، SUV، Domestic): Yes 0.024، No 0.072 ← No.",
 "Zero probability بيصفّر الضرب. Laplace: +1 لكل حالة والمقام + عدد القيم (0/1000 ← 1/1003)."],
en:[
 "P(spam | word) = spam with the word ÷ all with the word. Buy 80%, Cheap 60%.",
 "Naive Bayes: supervised, probabilistic, multi-class, simple and fast, needs less data, overfits less.",
 "Bayes: P(A|B) = P(B|A) P(A) / P(B). Posterior = likelihood × prior / P(X).",
 "MAP: drop P(X), take argmax P(C) × Π P(xᵢ | C). Assumption: independent features.",
 "Likelihood = count of value with the class ÷ class count (2/9, not 2/14). Don't forget the prior.",
 "Tennis (Sunny, Cool, High, Strong): Yes 0.0053, No 0.0206 → No. Animals (Cow, Medium, Black): Yes 0.0200, No 0.0079 → Yes.",
 "Cars (Red, SUV, Domestic): Yes 0.024, No 0.072 → No.",
 "A zero probability wipes out the product. Laplace: +1 per case, denominator + number of values (0/1000 → 1/1003)."]
},
glossary:[
 ["Naive Bayes","classifier احتمالي بيفترض استقلال الـ features","Probabilistic classifier assuming independent features"],
 ["Conditional probability","احتمال حاجة بشرط حاجة تانية P(A|B)","Probability of A given B"],
 ["Joint probability","احتمال حدثين مع بعض P(A,B)","Probability of A and B together"],
 ["Bayes rule","P(A|B) = P(B|A)P(A)/P(B)","P(A|B) = P(B|A)P(A)/P(B)"],
 ["Prior","P(C): نسبة الـ class قبل الـ features","P(C): class share before features"],
 ["Likelihood","P(X|C): احتمال الـ features بشرط الـ class","P(X|C): features given class"],
 ["Posterior","P(C|X): احتمال الـ class بعد الـ features","P(C|X): class after seeing features"],
 ["Evidence","P(X)، المقام، بيتشال","P(X), the denominator, dropped"],
 ["MAP","Maximum A Posteriori: أكبر posterior","Maximum a posteriori: largest posterior"],
 ["argmax","القيمة اللي بتدّي أكبر نتيجة","The argument giving the largest value"],
 ["Independence assumption","P(X|C) = Π P(xᵢ|C)","P(X|C) = Π P(xᵢ|C)"],
 ["Zero-probability problem","احتمال صفر بيصفّر الضرب","A zero probability zeroes the product"],
 ["Laplace correction","+1 لكل حالة","Add 1 to each case"]
],
tables:[
 {title:{ar:"خطوات حل مسألة Naive Bayes",en:"Solving a Naive Bayes problem"},head:{ar:["الخطوة","إيه","مثال (العربيات)"],en:["Step","What","Example (cars)"]},en:[],
  rows:[["1",{ar:"Prior لكل class",en:"Prior per class"},"P(Yes) = P(No) = 0.5"],["2",{ar:"Likelihood لكل قيمة في X بشرط كل class",en:"Likelihood of each value in X per class"},"Red 3/5 | 2/5, SUV 1/5 | 3/5, Domestic 2/5 | 3/5"],["3",{ar:"اضرب prior × likelihoods",en:"Multiply prior × likelihoods"},"Yes 0.024, No 0.072"],["4",{ar:"اختار الأكبر (MAP)",en:"Pick the largest (MAP)"},"No"]]}
]
};
