/* Machine Learning · Lab 1 · Data Foundations (EDA, cleaning, missing values, outliers)
   Source: "Lecture 1/Data Foundations-lab 1.pdf" (61 slides, content is screenshots; read from the rendered slides). */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=s=>`<pre><code>${escH(s)}</code></pre>`;

const C_LIB=`# EDA
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns`;
const C_READ=`# Read Data
data = pd.read_csv(r'Dataset/cardio_train.csv', delimiter=';')
df = data.copy()
df.head()`;
const C_EXPLORE=`df.sample(5)        # 5 random rows
df.shape            # (70000, 13)
df.info()           # columns, non-null counts, dtypes
df.columns          # names of the columns
df.describe().T     # count, mean, std, min, 25%, 50%, 75%, max
df.nunique()        # number of unique values per column`;
const C_BAL=`# Check Balance Of Data
df['cardio'].value_counts()                      # 0: 35021   1: 34979
df['cardio'].value_counts(normalize=True) * 100  # 0: 50.03   1: 49.97`;
const C_NULL=`# Check Null (Missing Values)
df.isna().sum()

# Method 1: Drop Null
df.dropna(inplace=True)
df.isna().sum()`;
const C_FILL=`# Method 2
df['col'] = df['col'].fillna(df['col'].mean())

# Method 3
from sklearn.impute import SimpleImputer
imputer = SimpleImputer(strategy='mean')   # mean  median  most_frequent
SimpleImputer(strategy="constant", fill_value=0)   # constant`;
const C_DUP=`# Check Duplicated Values
print(f' Duplicated = {df.duplicated().sum()}')
df[df.duplicated()]

# Drop Duplicated
df = df.drop_duplicates()`;
const C_HIST=`# Check Normal Distribution
plt.figure(figsize=(15, 10))
for i, feature in enumerate(num_cols):
    plt.subplot(5, 3, i + 1)
    sns.histplot(df[feature], kde=True, bins=30, color="skyblue")
    plt.title(f"Distribution of {feature}")
plt.tight_layout()
plt.show()`;
const C_BOX=`# Check Outlier
num_cols = df.select_dtypes(include=["number"]).columns.tolist()
plt.figure(figsize=(15, 10))
for i, feature in enumerate(num_cols):
    plt.subplot(7, 2, i + 1)
    sns.boxplot(x=df[feature])
    plt.title(f'Box Plot of {feature}')
plt.tight_layout()
plt.show()`;
const C_Z=`from scipy import stats
for i, feature in enumerate(num_cols):
    plt.subplot(7, 2, i + 1)
    z_scores = stats.zscore(df[feature])            # Calculate Z-score
    sns.scatterplot(x=np.arange(len(z_scores)), y=z_scores)
    plt.axhline(y=3,  color='red', linestyle='--')  # Outlier threshold
    plt.axhline(y=-3, color='red', linestyle='--')`;
const C_ADV=`from sklearn.ensemble import IsolationForest
from sklearn.neighbors import LocalOutlierFactor
from sklearn.cluster import DBSCAN`;
const C_REMOVE=`continuous_cols = ['age', 'height', 'weight', 'ap_hi', 'ap_lo']
df_no_outliers = df.copy()
for col in continuous_cols:
    Q1 = df_no_outliers[col].quantile(0.25)
    Q3 = df_no_outliers[col].quantile(0.75)
    IQR = Q3 - Q1
    lower = Q1 - 1.5 * IQR
    upper = Q3 + 1.5 * IQR
    df_no_outliers = df_no_outliers[(df_no_outliers[col] >= lower) &
                                    (df_no_outliers[col] <= upper)]
print("Original data shape:", df.shape)
print("Data shape after removing outliers:", df_no_outliers.shape)`;
const C_BOXCOX=`from scipy import stats
# Box-Cox transform (values must be > 0)
df['col'], fitted_lambda = stats.boxcox(df['col'])
print("Best lambda:", fitted_lambda)`;
const C_YJ=`from sklearn.preprocessing import PowerTransformer
pt = PowerTransformer(method='yeo-johnson')
df_transformed = pd.DataFrame(pt.fit_transform(df[num_cols]), columns=num_cols)`;

const T_FEAT=`<table><tr><th>Group</th><th>Feature</th><th>Type</th><th>Meaning</th></tr>
<tr><td>Demographic</td><td class="en">age</td><td>int (days)</td><td>age in days (can be converted to years)</td></tr>
<tr><td></td><td class="en">height</td><td>int (cm)</td><td>height in centimetres</td></tr>
<tr><td></td><td class="en">weight</td><td>float (kg)</td><td>weight in kilograms</td></tr>
<tr><td></td><td class="en">gender</td><td>categorical (1 or 2)</td><td>1 = female, 2 = male (or vice versa)</td></tr>
<tr><td>Blood pressure</td><td class="en">ap_hi</td><td>int</td><td>systolic (higher value)</td></tr>
<tr><td></td><td class="en">ap_lo</td><td>int</td><td>diastolic (lower value)</td></tr>
<tr><td>Health indicators</td><td class="en">cholesterol</td><td>categorical (1, 2, 3)</td><td>1 normal, 2 above normal, 3 well above normal</td></tr>
<tr><td></td><td class="en">gluc</td><td>categorical (1, 2, 3)</td><td>glucose, same scale</td></tr>
<tr><td>Lifestyle</td><td class="en">smoke / alco / active</td><td>binary (0, 1)</td><td>smokes / drinks alcohol / physically active</td></tr>
<tr><td><strong>Target</strong></td><td class="en"><strong>cardio</strong></td><td>binary (0, 1)</td><td>has cardiovascular disease (1 = yes)</td></tr></table>`;
const T_IMP=`<table><tr><th>Method</th><th>Best Used For</th><th>Notes</th></tr>
<tr><td>Mean Imputation</td><td>Continuous numerical (Normal distribution)</td><td>Sensitive to outliers</td></tr>
<tr><td>Median Imputation</td><td>Continuous or ordinal (Poor &lt; Average &lt; Good &lt; Excellent)</td><td>Robust to outliers, good for skewed data</td></tr>
<tr><td>Most Frequent (Mode)</td><td>Categorical or discrete</td><td>Can introduce bias if one category dominates</td></tr></table>`;
const SVG_SKEW=`<svg viewBox="0 0 420 170" width="100%" style="max-width:460px" role="img" aria-label="Right-skewed distribution with mode, median, mean">
<path d="M10 150 C 60 150, 70 20, 110 20 C 150 20, 160 90, 230 120 C 290 140, 350 148, 410 150" fill="var(--accent-soft)" stroke="currentColor" stroke-width="2"/>
<line x1="10" y1="150" x2="410" y2="150" stroke="currentColor"/>
<g stroke="currentColor" stroke-dasharray="4 3"><line x1="110" y1="20" x2="110" y2="150"/><line x1="140" y1="40" x2="140" y2="150"/><line x1="172" y1="86" x2="172" y2="150"/></g>
<g font-family="system-ui" font-size="13" fill="currentColor" text-anchor="middle"><text x="100" y="166">mode</text><text x="140" y="166">median</text><text x="182" y="166">mean</text></g>
<text x="300" y="100" font-family="system-ui" font-size="12" fill="currentColor">long tail to the right</text>
</svg>`;
const SVG_FLOW=`<svg viewBox="0 0 420 220" width="100%" style="max-width:460px" role="img" aria-label="Choosing an outlier method">
<g font-family="system-ui" font-size="13" fill="currentColor" text-anchor="middle" stroke="currentColor">
<rect x="150" y="6" width="120" height="30" rx="6" fill="var(--accent-soft)"/><text x="210" y="26" stroke="none">Shape of Data?</text>
<path d="M210 36 V56 M210 56 H80 V80 M210 56 H330 V80" fill="none"/>
<text x="140" y="52" stroke="none">1D</text><text x="285" y="52" stroke="none">Multi-D</text>
<rect x="20" y="80" width="120" height="30" rx="6" fill="var(--accent-soft)"/><text x="80" y="100" stroke="none">IQR or Z-score</text>
<rect x="270" y="80" width="120" height="30" rx="6" fill="var(--accent-soft)"/><text x="330" y="100" stroke="none">Clusters?</text>
<path d="M330 110 V130 M330 130 H260 V150 M330 130 H390 V150" fill="none"/>
<text x="290" y="126" stroke="none">No</text><text x="372" y="126" stroke="none">Yes</text>
<rect x="205" y="150" width="110" height="34" rx="6" fill="var(--accent-soft)"/><text x="260" y="171" stroke="none">Isolation Forest</text>
<rect x="335" y="150" width="80" height="34" rx="6" fill="var(--accent-soft)"/><text x="375" y="171" stroke="none">LOF / DBSCAN</text>
</g></svg>`;
const SVG_IQR=`<svg viewBox="0 0 440 120" width="100%" style="max-width:480px" role="img" aria-label="Box plot with IQR fences">
<g font-family="system-ui" font-size="12" fill="currentColor" text-anchor="middle" stroke="currentColor">
<line x1="20" y1="60" x2="420" y2="60" stroke-dasharray="3 3"/>
<line x1="90" y1="45" x2="90" y2="75"/><line x1="330" y1="45" x2="330" y2="75"/>
<line x1="90" y1="60" x2="160" y2="60"/><line x1="260" y1="60" x2="330" y2="60"/>
<rect x="160" y="40" width="100" height="40" fill="var(--accent-soft)"/><line x1="205" y1="40" x2="205" y2="80"/>
<circle cx="370" cy="60" r="5" fill="#c00000" stroke="none"/><circle cx="395" cy="60" r="5" fill="#c00000" stroke="none"/><circle cx="40" cy="60" r="5" fill="#c00000" stroke="none"/>
<text x="160" y="32" stroke="none">Q1 (25%)</text><text x="205" y="98" stroke="none">Q2 median</text><text x="260" y="32" stroke="none">Q3 (75%)</text>
<text x="90" y="98" stroke="none">Q1 − 1.5·IQR</text><text x="330" y="98" stroke="none">Q3 + 1.5·IQR</text>
<text x="210" y="116" stroke="none">IQR = Q3 − Q1 · red dots = outliers</text></g></svg>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"دورة حياة مشروع الـ ML، والمكتبات",
 idea:"أي مشروع ML بيمشي ٥ خطوات في دايرة: Collect ← Prepare ← Train ← Evaluate ← Improve. الـ lab ده كله في خطوة Prepare: نفهم الداتا، ننضّفها، ونتعامل مع الـ outliers.",
 body:`<p>السلايد بيرسم الـ <span class="en">Machine Learning Project Lifecycle</span> كدايرة: <span class="en">Collect the data</span> ← <span class="en">Prepare the data</span> ← <span class="en">Train a model</span> ← <span class="en">Evaluate the model</span> ← <span class="en">Improve &amp; Optimize the model</span>، وبعدين ترجع تاني.</p>
 <p>الـ <span class="en">Agenda</span> تلات أجزاء:</p>
 <ol><li><span class="en">Data Understanding</span>: Read Data، Random Sample، Size، Information، Names of columns، Description، Number of Unique، Balance.</li>
 <li><span class="en">Data Cleaning</span>: الـ missing values (تشيكها وتعمل impute)، والـ duplicate rows (تكتشفها وتمسحها).</li>
 <li><span class="en">Outliers</span>: تكتشفها، وبعدين تعالجها.</li></ol>
 <p>المكتبات اللي بنستخدمها في الـ EDA (Exploratory Data Analysis):</p>
 ${PRE(C_LIB)}
 <table><tr><th>المكتبة</th><th>شغلتها</th></tr><tr><td class="en">numpy</td><td>حسابات على arrays</td></tr><tr><td class="en">pandas</td><td>الـ DataFrame: قراية الجدول والتعامل معاه</td></tr><tr><td class="en">matplotlib.pyplot</td><td>الرسم</td></tr><tr><td class="en">seaborn</td><td>رسومات إحصائية جاهزة (histplot و boxplot)</td></tr></table>`,
 example:"زي الطباخ: قبل ما يطبخ (Train) لازم يجيب الخضار (Collect) ويغسله ويقشره ويرمي البايظ (Prepare). لو طبخ بخضار بايظ، أحسن وصفة في الدنيا هتطلع وحشة.",
 mistake:"افتكار إن الشغل الحقيقي هو الـ Train. في الواقع معظم وقت المشروع بيروح في الـ Prepare، والموديل اللي بيتدرب على داتا وسخة بيطلع نتايج غلط مهما كان قوي (Garbage in, garbage out).",
 linkback:"في Lecture 1 شفنا الـ ML Pipeline والـ ML Project cycle. الـ lab ده بيطبّق مرحلة تجهيز الداتا اللي اتكلمنا عنها هناك بالكود.",
 q:{text:"تنضيف الـ missing values والـ outliers تبع أنهي خطوة في الـ lifecycle؟",opts:["Collect the data","Prepare the data","Train a model","Evaluate the model"],correct:1,why:"كل حاجة في الـ lab ده (فهم الداتا وتنضيفها) جوه Prepare the data، قبل الـ Train."}},

{id:"p2",title:"الـ Dataset: أمراض القلب",
 idea:"الـ dataset فيها ٧٠ ألف شخص و ١٣ عمود: معلومات ديموجرافية، ضغط الدم، تحاليل، وعادات. الـ target هو cardio (0 أو 1)، يعني المهمة binary classification.",
 body:`<p>السلايد بيعرض <span class="en">Cardiovascular Dataset Feature Guide</span>، الـ features متقسمة ٥ مجموعات:</p>
 ${T_FEAT}
 <p><strong>Prediction task</strong>: <span class="en">Binary classification</span>: نتنبأ هل <code>cardio = 0</code> ولا <code>1</code>.</p>
 <p>لاحظ الأنواع: فيه أرقام continuous (age و height و weight و ap_hi و ap_lo)، وفيه categorical بترتيب (cholesterol و gluc: 1 و 2 و 3)، وفيه binary (0/1). النوع ده هو اللي هيحدد بعدين نعمل impute بإيه ونشيك outliers على أنهي أعمدة.</p>`,
 example:"زي ملف المريض في العيادة: بيانات شخصية (السن والطول والوزن)، قياسات (الضغط)، تحاليل (الكوليسترول والسكر)، وأسئلة عن العادات (بيدخن؟). والدكتور عايز يعرف في الآخر: عنده مرض قلب ولا لأ؟",
 mistake:"معاملة cholesterol كرقم عادي ممكن ناخد متوسطه. هو categorical مترتب (1 و 2 و 3)، فالمتوسط 1.37 مالوش معنى طبي. وكمان age مكتوب بالأيام مش بالسنين.",
 linkback:"في Lecture 1 فرّقنا بين classification و regression. هنا الـ target فئتين (0 و 1)، فدي classification مش regression.",
 q:{text:"الـ target في الـ dataset دي:",opts:["ap_hi، ورقم continuous","cardio، و binary (0, 1)","cholesterol، و categorical","age، بالأيام"],correct:1,why:"Target Variable: cardio, binary (0,1). Prediction task: Binary classification."}},

{id:"p3",title:"قراية الداتا: read_csv والـ delimiter",
 idea:"pd.read_csv بيقرا الملف لـ DataFrame. لو الملف بيفصل الأعمدة بـ ; لازم تقول delimiter=';' وإلا كل الصف هيتحط في عمود واحد. وبعدين df = data.copy() عشان الأصلي يفضل سليم.",
 body:`${PRE(C_READ)}
 <p>السلايد بيوري المحاولة الأولى من غير <code>delimiter</code>: الجدول طلع عمود واحد اسمه <code>id;age;gender;height;...</code> وكل صف نص طويل زي <code>0;18393;2;168;62.0;110;80;1;1;0;0;1;0</code>. السبب إن الملف بيفصل بـ <code>;</code> مش بالـ comma الافتراضية.</p>
 <p>بعد <code>delimiter=';'</code> الجدول اتقسم صح لـ ١٣ عمود: id و age و gender و height و weight و ap_hi و ap_lo و cholesterol و gluc و smoke و alco و active و cardio.</p>
 <ul><li><code>data.copy()</code>: نسخة نشتغل عليها، فلو بوّظنا حاجة نرجع للأصل من غير ما نقرا الملف تاني.</li>
 <li><code>df.head()</code>: أول ٥ صفوف.</li></ul>`,
 example:"زي ما تفتح ملف Excel اتصدّر من برنامج فرنساوي: الأعمدة مفصولة بـ ; فكل الداتا بتظهر في خانة A. لازم تقول للبرنامج إن الفاصل ; عشان يقسمها صح.",
 mistake:"إنك تكمّل شغل على الـ DataFrame اللي طالع عمود واحد. أي describe أو isna هيطلع كلام فاضي. أول ما head() تطلع عمود واحد، الـ delimiter غلط.",
 linkback:"ده أول تطبيق لـ Collect the data في الـ lifecycle (الجزء اللي فات).",
 q:{text:"df.head() طلع عمود واحد اسمه id;age;gender;... إيه الحل؟",opts:["df.dropna()","pd.read_csv(path, delimiter=';')","df.copy()","df.sample(5)"],correct:1,why:"الملف بيفصل بـ ; فلازم delimiter=';' عشان يقسم الأعمدة."}},

{id:"p4",title:"فهم الداتا: sample و shape و info و columns",
 idea:"sample(5) صفوف عشوائية، shape عدد الصفوف والأعمدة (70000, 13)، info() أنواع الأعمدة وعدد الـ non-null، columns أسماء الأعمدة، و nunique() عدد القيم المختلفة في كل عمود.",
 body:`${PRE(C_EXPLORE)}
 <table><tr><th>الأمر</th><th>طلع إيه في السلايد</th></tr>
 <tr><td><code>df.sample(5)</code></td><td>٥ صفوف عشوائية (أحسن من head لأنها مش أول الملف بس)</td></tr>
 <tr><td><code>df.shape</code></td><td><code>(70000, 13)</code>: ٧٠ ألف صف و ١٣ عمود</td></tr>
 <tr><td><code>df.info()</code></td><td>RangeIndex 70000، كل الأعمدة 70000 non-null، الأنواع float64(1) (الـ weight) و int64(12)، memory 6.9 MB</td></tr>
 <tr><td><code>df.columns</code></td><td>Index بالـ ١٣ اسم</td></tr>
 <tr><td><code>df.nunique()</code></td><td>id 70000، age 8076، gender 2، height 109، weight 287، ap_hi 153، ap_lo 157، cholesterol 3، gluc 3، smoke 2، alco 2، active 2، cardio 2</td></tr></table>
 <p><strong>ليه nunique مهم؟</strong> عمود قيمه المختلفة قليلة (2 أو 3) غالباً categorical أو binary. وعمود كل قيمه مختلفة (id = 70000) ده معرّف مالوش قيمة للموديل.</p>`,
 example:"زي ما تستلم كشف درجات جديد: تبص على كام صف عشوائي، تعد الطلبة والمواد (shape)، تشوف كل عمود نوعه إيه (info)، وتعد كام قيمة مختلفة في عمود الشعبة (nunique) عشان تعرف عندك كام شعبة.",
 mistake:"الخلط بين shape و size: shape بيرجّع (صفوف، أعمدة) = (70000, 13)، مش عدد الخانات. وكمان info() بتقول 70000 non-null يعني مفيش missing، مش إن الداتا سليمة: لسه فيه قيم مستحيلة هنشوفها في describe.",
 linkback:"الـ data types اللي ظهرت هنا (int و float) هي نفس الأنواع اللي في feature guide (الجزء اللي فات).",
 q:{text:"df.nunique() طلّع gender = 2 و id = 70000. ده معناه:",opts:["gender عمود continuous و id categorical","gender فيه قيمتين بس (categorical)، و id كل صف ليه قيمة مختلفة (معرّف)","الداتا فيها missing","لازم نمسح gender"],correct:1,why:"قيمتين بس = categorical/binary. و id بعدد الصفوف بالظبط = معرّف فريد مالوش معنى كـ feature."}},

{id:"p5",title:"describe(): اكتشاف القيم المستحيلة",
 idea:"df.describe().T بيدّي count و mean و std و min و 25% و 50% و 75% و max لكل عمود. السلايد معلّم على قيم مستحيلة: height من 55 لـ 250 سم، و ap_hi من -150 لـ 16020، و ap_lo من -70 لـ 11000. دي outliers أو أخطاء إدخال.",
 body:`<p>السلايد بيعرض <code>df.describe().T</code> (الـ <code>.T</code> بيقلب الجدول عشان كل عمود يبقى صف)، ومعلّم بالأحمر على:</p>
 <table><tr><th>العمود</th><th>min</th><th>max</th><th>المشكلة</th></tr>
 <tr><td class="en">height</td><td>55</td><td>250</td><td>طول 55 سم أو 250 سم لشخص بالغ؟</td></tr>
 <tr><td class="en">ap_hi</td><td>-150</td><td>16020</td><td>ضغط سالب أو 16 ألف مستحيل</td></tr>
 <tr><td class="en">ap_lo</td><td>-70</td><td>11000</td><td>نفس المشكلة</td></tr></table>
 <p>وكمان الـ mean والـ median (50%) بيبعدوا عن بعض لما فيه قيم شاذة: ap_hi mean 128.8 بس الـ std 154 ضخم مقارنة بالـ median 120.</p>
 <p><strong>الدرس:</strong> <code>info()</code> قال مفيش missing، بس <code>describe()</code> كشف إن الداتا فيها قيم غلط. لازم نشيك الاتنين.</p>`,
 example:"زي ما تبص على كشف رواتب شركة وتلاقي أقل مرتب -500 وأعلى مرتب 50 مليون: من غير ما تقرا كل صف، الـ min والـ max لوحدهم قالولك إن فيه غلط في الإدخال.",
 mistake:"افتكار إن الـ mean بيمثّل الداتا كويس دايماً. قيمة واحدة زي 16020 بتشد الـ mean لفوق وتكبّر الـ std، بينما الـ median (50%) بيفضل ثابت تقريباً. عشان كده الـ median أحسن في الداتا اللي فيها outliers.",
 linkback:"في الجزء اللي فات info() قال كل الأعمدة 70000 non-null. هنا describe بيورينا إن مش كل قيمة موجودة تبقى صح.",
 q:{text:"في describe، ap_hi: min = -150 و max = 16020. ده يدل على:",opts:["الداتا balanced","وجود قيم مستحيلة (outliers أو أخطاء إدخال)","مفيش مشاكل لأن count = 70000","العمود categorical"],correct:1,why:"الضغط مينفعش يبقى سالب ولا بالآلاف: دي قيم شاذة لازم تتعالج في جزء الـ outliers."}},

{id:"p6",title:"توازن الـ classes: value_counts",
 idea:"value_counts() بيعد كل class في الـ target، و normalize=True * 100 بيحولها نسب. هنا 0 = 35021 (50.03%) و 1 = 34979 (49.97%)، يعني الداتا balanced تقريباً.",
 body:`${PRE(C_BAL)}
 <p>الـ dataset متوازنة: نص الناس عندهم مرض قلب ونص لأ تقريباً.</p>
 <p><strong>ليه ده مهم؟</strong> (شرح إضافي) لو الداتا imbalanced، زي 95% class 0 و 5% class 1، موديل غبي بيقول "0" دايماً هياخد accuracy 95% وهو فاشل في اكتشاف المرضى. لما الداتا balanced، الـ accuracy رقم له معنى أكتر.</p>`,
 example:"لو عايز تعلّم حد يفرّق بين القطط والكلاب وورّيته 950 صورة قطة و 50 صورة كلب، هيتعلم يقول \"قطة\" على طول. لازم الأمثلة تبقى متقاربة.",
 mistake:"الخلط بين value_counts() و value_counts(normalize=True): الأول بيدّي أعداد (35021)، والتاني نسب من 0 لـ 1 (0.5003)، ولو ضربتها في 100 تبقى نسبة مئوية (50.03).",
 linkback:"الـ target ده (cardio) هو اللي عرفناه في feature guide (جزء 2).",
 q:{text:"cardio: 0 = 35021 و 1 = 34979. الداتا:",opts:["imbalanced بشدة","balanced تقريباً (50.03% و 49.97%)","فيها missing","مينفعش نعمل عليها classification"],correct:1,why:"النسبتين قريبين جداً من 50%، فالـ classes متوازنة."}},

{id:"p7",title:"الـ Missing Values: isna و dropna",
 idea:"df.isna().sum() بيعد الـ missing في كل عمود. أول طريقة للتعامل: dropna(inplace=True) تمسح أي صف فيه قيمة ناقصة. سهلة بس بتضيّع داتا.",
 body:`${PRE(C_NULL)}
 <p>في الـ dataset دي كل الأعمدة طلعت 0 missing، قبل وبعد. السلايدات بتشرح الطرق عشان تستخدمها مع أي dataset تانية.</p>
 <ul><li><code>isna()</code>: بيرجّع True مكان كل قيمة ناقصة، و <code>.sum()</code> بيعدهم لكل عمود.</li>
 <li><strong>Method 1: Drop</strong>: <code>dropna(inplace=True)</code> بيمسح الصفوف اللي فيها missing. <code>inplace=True</code> يعني يعدّل على df نفسه بدل ما يرجّع نسخة.</li></ul>
 <p>(شرح إضافي) الحذف مناسب لما الصفوف الناقصة قليلة جداً. لو كتير، هتخسر داتا مهمة، وساعتها الأحسن تعمل <strong>imputation</strong> (الجزء الجاي).</p>`,
 example:"لو عندك استبيان 1000 شخص و 3 بس سابوا سؤال فاضي، تشيلهم عادي. لكن لو 400 سابوه فاضي، لو شيلتهم هتخسر نص الاستبيان.",
 mistake:"إنك تكتب df.dropna() من غير inplace=True ومن غير ما تحطها في متغير، وتفتكر الداتا اتنضفت. من غيرهم بيرجّع نسخة جديدة والـ df الأصلي زي ما هو.",
 linkback:"الـ info() في جزء 4 كان بيقول non-null count، وده نفس اللي isna().sum() بيعده بطريقة أوضح.",
 q:{text:"df.isna().sum() بيعمل إيه؟",opts:["بيمسح الصفوف الناقصة","بيعد القيم الناقصة في كل عمود","بيملا القيم الناقصة بالمتوسط","بيعد الصفوف المكررة"],correct:1,why:"isna بيعلّم الناقص، و sum بيعده لكل عمود."}},

{id:"p8",title:"الـ Imputation: الـ Mean",
 idea:"الـ imputation يعني تملا القيمة الناقصة بدل ما تمسح الصف. الـ mean = مجموع القيم ÷ عددها. مناسب للداتا الـ continuous الـ normal، بس بيتأثر بالـ outliers. وفي الداتا الـ skewed: mode < median < mean.",
 body:`<p>السلايد بيرسم توزيع skewed لليمين (ديل طويل يمين) وعليه ٣ خطوط: الـ <span class="en">mode</span> عند القمة، وبعده الـ <span class="en">median</span>، وبعده الـ <span class="en">mean</span> اللي الديل بيشده لبرّه.</p>
 <figure class="fig">${SVG_SKEW}<figcaption>في الداتا الـ skewed لليمين: mode &lt; median &lt; mean.</figcaption></figure>
 <p>$$\\text{mean} = \\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}$$</p>
 <p><strong>مثال السلايد:</strong> العمود فيه 5 و 7 و (missing) و 6 و 8 و (missing) و 6. الـ mean imputation بيحط نفس القيمة مكان الاتنين الناقصين.</p>
 <p>السلايد كاتب <strong>6.5</strong>، بس لو حسبتها: $(5+7+6+8+6)/5 = 32/5 = 6.4$. فالقيمة الصح <strong>6.4</strong>، والـ 6.5 في السلايد تقريب أو غلطة.</p>`,
 example:"لو ٤ زمايل جابوا 70 و 72 و 68 و 70 في امتحان وواحد غاب، تحطله 70 (المتوسط) عشان متكسرش الحسبة. بس لو واحد فيهم جاب 0 بالغلط، المتوسط هيقع وهيظلم الغايب.",
 mistake:"استخدام الـ mean على عمود فيه outliers زي ap_hi (فيه 16020). الـ mean هيتشد لفوق وكل القيم الناقصة هتتملي برقم غلط. هنا الـ median أحسن.",
 linkback:"في جزء 5 شفنا الـ mean والـ median بيبعدوا عن بعض في ap_hi بسبب القيم الشاذة: ده بالظبط سبب إن الـ mean sensitive to outliers.",
 q:{text:"القيم المعروفة 4 و 6 و 8 و 10 وفيه قيمة ناقصة. الـ mean imputation هيحط:",opts:["6","7","8","10"],correct:1,why:"(4+6+8+10)/4 = 28/4 = 7."}},

{id:"p9",title:"الـ Median والـ Mode",
 idea:"الـ median هو القيمة اللي في النص بعد الترتيب: لو n فردي، العنصر رقم (n+1)/2؛ لو زوجي، متوسط العنصرين رقم n/2 و n/2+1. الـ mode هو الأكتر تكراراً، وبيتستخدم مع الداتا الـ categorical.",
 body:`<h3>Median</h3>
 <p><strong>EVEN</strong> (عدد زوجي):</p><p>$$\\text{median} = \\frac{(\\frac{n}{2})^{th} + (\\frac{n}{2}+1)^{th}}{2}$$</p>
 <p>مثال السلايد: الأعمار 20 و 25 و ؟ و 30 و 35. القيم المعروفة ٤ (زوجي): الترتيب 20، 25، 30، 35، والنص بين 25 و 30، فـ $\\frac{25+30}{2} = 27.5$. والسلايد بيملا الخانة الناقصة بـ <strong>27.5</strong>.</p>
 <p><strong>ODD</strong> (عدد فردي):</p><p>$$\\text{median} = (\\tfrac{n+1}{2})^{th}$$</p>
 <p>مثال السلايد: المرتبات 2000 و 2500 و ؟ و 3000 و 3500 و 4000. القيم المعروفة ٥ (فردي): العنصر رقم $\\frac{5+1}{2} = 3$ وهو <strong>3000</strong>.</p>
 <h3>Mode</h3>
 <p>$\\text{Mode}(X) = \\arg\\max_x \\text{freq}(x)$: القيمة الأكتر تكراراً.</p>
 <p>مثال السلايد: Red و Blue و Red و ؟ و Green و Red. الـ Red اتكرر ٣ مرات، فالخانة الناقصة تبقى <strong>RED</strong>.</p>
 <h3>اختار أنهي؟</h3>
 <div class="drill" data-drill="imp"></div>`,
 example:"الـ median زي إنك ترتب ٥ طلبة بالطول وتختار اللي في النص: لو واحد فيهم طوله 2.5 متر (outlier)، اللي في النص مش هيتغير. أما الـ mean كان هيتشد.",
 mistake:"نسيان ترتيب القيم قبل ما تختار النص. وكمان حساب n بما فيهم الخانة الناقصة: في مثال الأعمار n = 4 (المعروفين بس)، مش 5.",
 linkback:"الرسمة في الجزء اللي فات وريتنا الـ median بين الـ mode والـ mean، وعشان كده أقل تأثراً بالديل.",
 q:{text:"الـ median لـ 3 و 9 و 1 و 7:",opts:["5","4","8","7"],correct:0,why:"بعد الترتيب 1، 3، 7، 9. العدد زوجي فالـ median = (3+7)/2 = 5."}},

{id:"p10",title:"مقارنة طرق الـ Imputation، و fillna و SimpleImputer",
 idea:"Mean للـ continuous الـ normal (حساس للـ outliers)، Median للـ continuous أو الـ ordinal (robust وكويس للـ skewed)، Mode للـ categorical (ممكن يعمل bias لو فئة مسيطرة). في الكود: fillna (Method 2) أو SimpleImputer من sklearn (Method 3).",
 body:`${T_IMP}
 <p>الـ <span class="en">ordinal</span> يعني فئات ليها ترتيب: Poor &lt; Average &lt; Good &lt; Excellent. ينفع ناخد النص بتاعها (median) بس مينفعش ناخد متوسط.</p>
 ${PRE(C_FILL)}
 <ul><li><strong>Method 2</strong>: <code>fillna(df['col'].mean())</code> تملا عمود واحد بقيمة تحسبها بنفسك.</li>
 <li><strong>Method 3</strong>: <code>SimpleImputer</code> من sklearn، والـ <code>strategy</code> واحدة من <code>'mean'</code> و <code>'median'</code> و <code>'most_frequent'</code> (= mode) و <code>'constant'</code> مع <code>fill_value</code>.</li></ul>`,
 example:"عمود \"المحافظة\" ناقص فيه قيم: مينفعش mean ولا median لأسماء محافظات، فتستخدم mode (القاهرة مثلاً لأنها الأكتر). بس لو 90% من الداتا القاهرة، كل الناقص هيبقى القاهرة وده bias.",
 mistake:"افتكار إن strategy='mode' موجودة في SimpleImputer. الاسم الصح 'most_frequent'.",
 linkback:"ده تلخيص للجزئين اللي فاتوا (mean ثم median و mode) في جدول واحد.",
 q:{text:"عمود \"تقييم الخدمة\" (Poor, Average, Good, Excellent) فيه missing. أنسب طريقة:",opts:["Mean","Median","حذف العمود","Constant = 0"],correct:1,why:"Ordinal: Median imputation (Continuous or ordinal). الـ mean مالوش معنى على فئات."}},

{id:"p11",title:"الصفوف المكررة: duplicated و drop_duplicates",
 idea:"df.duplicated().sum() بيعد الصفوف المكررة، و df[df.duplicated()] بيعرضها، و df.drop_duplicates() بيمسحها. في الـ dataset دي العدد 0.",
 body:`${PRE(C_DUP)}
 <p>في السلايد: <code>Duplicated = 0</code> قبل المسح وبعده. بس الخطوة لازمة في أي dataset، لأن الصف المكرر بيدّي وزن زيادة لنفس الحالة.</p>
 <p>لاحظ إن <code>drop_duplicates()</code> بيرجّع نسخة جديدة، فلازم <code>df = df.drop_duplicates()</code>.</p>`,
 example:"لو مريض اتسجل في السيستم مرتين بالغلط، الموديل هيتعلم من حالته ضعف الباقيين، كأنه شافه مرتين.",
 mistake:"الخلط بين duplicated() و nunique(): الأول بيدوّر على صفوف كاملة متطابقة، والتاني بيعد القيم المختلفة جوه عمود واحد.",
 linkback:"ده الجزء التاني من Data Cleaning في الـ agenda (جزء 1)، بعد الـ missing values.",
 q:{text:"عشان تمسح الصفوف المكررة فعلاً من df:",opts:["df.duplicated()","df = df.drop_duplicates()","df.dropna()","df.nunique()"],correct:1,why:"drop_duplicates بيرجّع نسخة جديدة، فلازم تحطها في df."}},

{id:"p12",title:"الـ Outliers: نختار الطريقة إزاي، وتوزيع الداتا",
 idea:"الـ flowchart: لو الداتا 1D (عمود واحد) استخدم IQR أو Z-score. لو Multi-D: فيه clusters؟ لأ ← Isolation Forest، أيوه ← LOF أو DBSCAN. وقبلها ارسم histplot لكل عمود تشوف هو normal ولا لأ.",
 body:`<figure class="fig">${SVG_FLOW}<figcaption>رسمة السلايد Select Method.</figcaption></figure>
 ${PRE(C_HIST)}
 <p>الـ <code>histplot</code> مع <code>kde=True</code> بيرسم الـ histogram وفوقه منحنى ناعم. في السلايد: age و height و weight شكلهم قريب من الـ normal (جرس)، بس ap_hi و ap_lo عمود واحد عالي جنب الصفر والباقي ديل طويل لحد آلاف، وده بسبب القيم المستحيلة. والأعمدة الـ categorical (gender و cholesterol و smoke...) بتطلع أعمدة منفصلة.</p>
 <p><strong>ليه نشيك الـ normal؟</strong> لأن الـ Z-score مبني على إن الداتا normal. لو مش normal، الـ IQR أأمن.</p>
 <h3>أنهي طريقة؟</h3>
 <div class="drill" data-drill="out"></div>`,
 example:"لو بتدوّر على طالب شاذ في الطول بس (بُعد واحد)، تبص على الطول وخلاص (IQR). لو بتدوّر على طالب غريب بالطول والوزن والسن مع بعض (أبعاد كتير)، محتاج طريقة بتبص على كل الأبعاد مع بعض.",
 mistake:"تطبيق الـ Z-score على عمود مش normal (زي ap_hi المليان قيم شاذة). الـ mean والـ std نفسهم متأثرين بالـ outliers، فالـ Z-score هيبوظ.",
 linkback:"القيم المستحيلة اللي شفناها في describe (جزء 5) هي اللي بتبوّظ شكل الـ histogram هنا.",
 q:{text:"داتا multi-dimensional ومفيهاش clusters واضحة. حسب الـ flowchart:",opts:["IQR","Z-score","Isolation Forest","DBSCAN"],correct:2,why:"Multi-D ← Clusters? No ← Isolation Forest."}},

{id:"p13",title:"الطريقة 1: الـ IQR Rule",
 idea:"IQR = Q3 − Q1 (المسافة بين 25% و 75%). أي قيمة أقل من Q1 − 1.5·IQR أو أكبر من Q3 + 1.5·IQR تبقى outlier. والـ boxplot بيرسم ده: الصندوق من Q1 لـ Q3، والنقط برّه الـ whiskers هي الـ outliers.",
 body:`<p>السلايد: الخط من 0% (Min) لـ 100% (Max)، وعليه Q1 عند 25% و Q2 (الـ median) عند 50% و Q3 عند 75%. والـ IQR هو المسافة بين Q1 و Q3، والـ outliers برّه $[Q_1 - 1.5\\,IQR,\\; Q_3 + 1.5\\,IQR]$.</p>
 <figure class="fig">${SVG_IQR}</figure>
 ${PRE(C_BOX)}
 <p>في الـ boxplots بتاعة السلايد: height و weight و ap_hi و ap_lo فيهم نقط كتير برّه، والأعمدة الـ binary (smoke و alco) بتطلع نقطة واحدة "outlier" لأن الأغلبية 0. (فيديو السلايد: youtu.be/STSP8gTSdT8)</p>
 <p><strong>مثال محسوب (مننا):</strong> Q1 = 120 و Q3 = 140. IQR = 20. الحدود: $120 - 30 = 90$ و $140 + 30 = 170$. يعني ضغط 16020 أو -150 outliers، و 150 عادي.</p>`,
 example:"زي ما المدرس يقول: نص الفصل جاب بين 60 و 80 (ده الصندوق). اللي جاب أقل من 30 أو أكتر من 110 (برّه 1.5 مرة طول الصندوق) ده حالة غريبة لازم نبص عليها.",
 mistake:"افتكار إن IQR = Max − Min. ده الـ range. الـ IQR = Q3 − Q1، والـ 1.5 بتتضرب في الـ IQR مش في Q1 أو Q3.",
 linkback:"الـ IQR مناسب للـ 1D حسب الـ flowchart (الجزء اللي فات)، ومش محتاج الداتا تكون normal.",
 q:{text:"Q1 = 40 و Q3 = 60. الحد الأعلى للـ outliers:",opts:["60","90","80","100"],correct:1,why:"IQR = 20، والحد الأعلى = Q3 + 1.5×20 = 60 + 30 = 90."}},

{id:"p14",title:"الطريقة 2: الـ Z-score",
 idea:"z = (x − μ) / σ: بعد القيمة عن المتوسط بوحدات الـ standard deviation. في الـ normal distribution: 68% بين ±1σ، و 95% بين ±2σ، و 99.7% بين ±3σ. فاللي |z| > 3 بنعتبره outlier.",
 body:`<p>$$z = \\frac{x - \\mu}{\\sigma}$$</p>
 <p>$\\mu$ = Mean و $\\sigma$ = Standard Deviation.</p>
 <p>السلايد بيرسم <span class="en">Normal Distribution and the 68–95–99.7 Rule</span>: جرس، والمنطقة بين −1 و +1 فيها 68%، وبين −2 و +2 فيها 95%، وبين −3 و +3 فيها 99.7%. الخطوط الحمرا عند ±3.</p>
 ${PRE(C_Z)}
 <p>الكود بيحسب <code>stats.zscore</code> لكل عمود ويرسم كل نقطة، والخطين الأحمر عند <code>y=3</code> و <code>y=-3</code>: أي نقطة برّاهم outlier.</p>
 <p><strong>مثال (مننا):</strong> mean = 120 و std = 15. ضغط 180: $z = (180-120)/15 = 4$ ← outlier. ضغط 135: $z = 1$ ← عادي.</p>`,
 example:"لو متوسط طول الطلبة 170 سم والـ std 10، طالب طوله 200 سم يبقى z = 3: واحد من كل ٣٠٠ تقريباً. طالب 230 سم يبقى z = 6: ده يا غلطة يا حالة نادرة جداً.",
 mistake:"افتكار إن z = 3 معناها 3 سم أو 3 وحدات. معناها ٣ standard deviations بعيد عن المتوسط. وكمان الـ Z-score بيفترض إن الداتا normal.",
 linkback:"عشان كده شيكنا التوزيع بالـ histplot في جزء 12 قبل ما نستخدم الـ Z-score.",
 q:{text:"mean = 50 و std = 5. القيمة 65 الـ z بتاعها:",opts:["1","2","3","15"],correct:2,why:"z = (65 − 50) / 5 = 3، يعني على حد الـ outlier."}},

{id:"p15",title:"الطرق 3 و 4 و 5: Isolation Forest و LOF و DBSCAN",
 idea:"Isolation Forest: الـ outlier بيتعزل بعدد تقسيمات أقل. LOF: بيقارن كثافة النقطة بكثافة جيرانها. DBSCAN: بيقسم النقط Core و Border و Noise، والـ Noise هي الـ outliers. الـ ٣ للداتا الـ multi-dimensional.",
 body:`${PRE(C_ADV)}
 <h3>3. Isolation Forest</h3>
 <p>$$s(x,m) = 2^{-\\frac{E(h(x))}{c(m)}}$$</p>
 <p>(شرح إضافي) الفكرة: لو قسمت الداتا عشوائياً كذا مرة، النقطة الشاذة بتتعزل لوحدها بسرعة (عمق $h(x)$ صغير)، فالـ score بتاعها يقرب من 1. النقطة العادية محتاجة تقسيمات كتير.</p>
 <h3>4. Local Outlier Factor (LOF)</h3>
 <p>$$LOF_k(X_1) = \\frac{\\sum_{X_i \\in N_k(X_1)} LRD(X_i)}{|N_k(X_1)|\\, LRD(X_1)}$$</p>
 <p>السلايد بيرسم نقط ومجموعتين كثيفتين، وحوالين كل نقطة دايرة حمرا حجمها حسب الـ outlier score: النقط المعزولة دوايرها كبيرة. (LRD = local reachability density: كثافة النقطة.) لو كثافة النقطة أقل بكتير من جيرانها، LOF أكبر من 1 ← outlier.</p>
 <h3>5. DBSCAN</h3>
 <p>Density-Based Spatial Clustering of Applications with Noise. لكل نقطة p بنعد جيرانها في نص قطر ε:</p>
 <table><tr><th>النوع</th><th>الشرط</th></tr><tr><td>Core</td><td>$|N_\\varepsilon(p)| \\ge MinPts$</td></tr><tr><td>Border</td><td>جيرانها أقل من MinPts، بس جنبها Core</td></tr><tr><td>Noise</td><td>غير كده ← <strong>outlier</strong></td></tr></table>
 <p>مثال السلايد (eps = 0.5, MinPts = 2): نقط على خط عند 1 و 2 و 2.05 و 8 و 8.1. الـ 2 و 2.05 cluster، و 8 و 8.1 cluster، والنقطة عند 1 لوحدها حمرا: Noise.</p>`,
 example:"DBSCAN زي إنك تبص على خريطة بيوت: البيوت اللي حواليها بيوت كتير (Core) حي، والبيت اللي على طرف الحي (Border) تبع الحي، والبيت اللي لوحده في الصحرا (Noise) شاذ.",
 mistake:"افتكار إن DBSCAN طريقة outliers بس. هو أساساً clustering algorithm، والـ outliers هي النقط اللي مدخلتش أي cluster (Noise). وكمان LOF بيقارن بالجيران (local)، مش بالداتا كلها.",
 linkback:"الـ flowchart في جزء 12: Isolation Forest لما مفيش clusters، و LOF / DBSCAN لما فيه clusters.",
 q:{text:"في DBSCAN، النقطة اللي مش Core ومش جنب أي Core تتصنف:",opts:["Core","Border","Noise (outlier)","Centroid"],correct:2,why:"Core لو جيرانها ≥ MinPts، Border لو جنب Core، وغير كده Noise."}},

{id:"p16",title:"علاج الـ Outliers: الحذف بالـ IQR",
 idea:"٥ طرق علاج: Remove و Transformation و Imputation و Ignoring و Capping. الحذف بالـ IQR: تحسب lower و upper لكل عمود continuous وتسيب الصفوف اللي جوه الحدود بس.",
 body:`<p><span class="en">Outliers Treatment Techniques</span>:</p>
 <ol><li><strong>Remove</strong>: تمسح الصفوف.</li><li><strong>Transformation</strong>: تغيّر شكل القيم (log مثلاً) فالشاذ يقرب (الجزء الجاي).</li><li><strong>Imputation</strong>: تبدّل الـ outlier بقيمة زي الـ median.</li><li><strong>Ignoring</strong>: تسيبه لو حقيقي ومهم.</li><li><strong>Capping</strong>: تقص القيم عند الحد (أي حاجة أكبر من upper تبقى upper). (شرح إضافي)</li></ol>
 ${PRE(C_REMOVE)}
 <p>الكود بيشتغل على الأعمدة الـ continuous بس (age و height و weight و ap_hi و ap_lo)، مش على الـ categorical والـ binary. والـ boxplots في السلايد قبل وبعد: بعد الحذف، الـ ap_hi بقى تقريباً بين 90 و 170 والـ ap_lo بين 65 و 105، والنقط البعيدة اختفت.</p>`,
 example:"Capping زي الامتحان اللي درجته من 100 وواحد اتسجل له 150 بالغلط: بدل ما تمسح الطالب، تخليها 100 (الحد الأقصى).",
 mistake:"إنك تطبق حذف الـ IQR على الأعمدة الـ binary زي smoke. الأقلية (الـ 1) هتطلع outliers وهتتمسح كلها! عشان كده الكود محدد continuous_cols بس.",
 linkback:"نفس معادلة الـ IQR من جزء 13، بس هنا بنستخدمها للحذف مش للرسم.",
 q:{text:"ليه كود الحذف بيستخدم continuous_cols بس؟",opts:["عشان أسرع","لأن الـ IQR على عمود binary هيعتبر الأقلية outliers ويمسحها","لأن الأعمدة التانية فيها missing","لأن sklearn بيطلب كده"],correct:1,why:"في smoke معظم القيم 0، فالـ IQR = 0 وأي 1 هيبقى برّه الحدود."}},

{id:"p17",title:"علاج بالـ Transformation: log و sqrt و Box-Cox و Yeo-Johnson",
 idea:"الـ log بيحوّل الداتا الـ skewed لشكل أقرب للـ normal. الـ square root أخف من الـ log ولقيم موجبة. Box-Cox بيختار أحسن λ تلقائياً بس للقيم الموجبة بس. Yeo-Johnson زي Box-Cox بس بيشتغل مع الصفر والسالب.",
 body:`<table><tr><th>Transformation</th><th>المعادلة</th><th>امتى</th></tr>
 <tr><td>Log</td><td>$x' = \\log(x)$</td><td>داتا skewed لليمين جامد</td></tr>
 <tr><td>Square Root</td><td>$x' = \\sqrt{x}$</td><td>For positive values with high variance. Less influence than the log.</td></tr>
 <tr><td>Box-Cox</td><td>$x' = \\frac{x^\\lambda - 1}{\\lambda}$ لو $\\lambda \\ne 0$، و $\\log(x)$ لو $\\lambda = 0$</td><td>بيختار أحسن λ عشان التوزيع يقرب من الـ normal. القيم لازم &gt; 0</td></tr>
 <tr><td>Yeo-Johnson</td><td>(نفس فكرة Box-Cox)</td><td>Similar to Box-Cox but works with negative or zero values</td></tr></table>
 <p>السلايد بيرسم histogram قبل الـ log (برتقالي، كله متكوم عند الصفر وديل طويل لحد 16) وبعده (أخضر، شكل جرس تقريباً من −5 لـ 3).</p>
 <p>(سطر Box-Cox في السلايد مكتوب "The values should be a single meal"، والمقصود حسب الكود إن القيم لازم تكون موجبة: <code># values must be &gt; 0</code>.)</p>
 ${PRE(C_BOXCOX)}
 ${PRE(C_YJ)}`,
 example:"الـ log زي ما تحوّل المرتبات لعدد الأصفار: 1,000 و 10,000 و 1,000,000 تبقى 3 و 4 و 6. المليونير لسه أعلى، بس مبقاش بعيد بشكل يبوّظ الرسمة.",
 mistake:"استخدام Box-Cox أو log على عمود فيه صفر أو سالب (زي ap_hi = -150): log(0) مش موجود. هنا تستخدم Yeo-Johnson.",
 linkback:"الـ Transformation هي الطريقة رقم 2 في قايمة العلاج (الجزء اللي فات)، وبتقرّب الداتا من الـ normal اللي الـ Z-score محتاجه (جزء 14).",
 q:{text:"عمود فيه قيم سالبة وأصفار وعايز تقرّبه من الـ normal:",opts:["Log","Box-Cox","Yeo-Johnson","Square root"],correct:2,why:"Yeo-Johnson works with negative or zero values. الباقيين محتاجين قيم موجبة."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"The ML project lifecycle, and the libraries",
 idea:"Every ML project runs 5 steps in a loop: Collect → Prepare → Train → Evaluate → Improve. This whole lab is about Prepare: understand the data, clean it, and deal with outliers.",
 body:`<p>The slide draws the <span class="en">Machine Learning Project Lifecycle</span> as a loop: <span class="en">Collect the data</span> → <span class="en">Prepare the data</span> → <span class="en">Train a model</span> → <span class="en">Evaluate the model</span> → <span class="en">Improve &amp; Optimize the model</span>, then round again.</p>
 <p>The <span class="en">Agenda</span> has three parts:</p>
 <ol><li><span class="en">Data Understanding</span>: Read Data, Random Sample, Size, Information, Names of columns, Description, Number of Unique, Balance.</li>
 <li><span class="en">Data Cleaning</span>: missing values (check and impute) and duplicate rows (detect and drop).</li>
 <li><span class="en">Outliers</span>: detect them, then treat them.</li></ol>
 <p>The libraries used for EDA (Exploratory Data Analysis):</p>
 ${PRE(C_LIB)}
 <table><tr><th>Library</th><th>Job</th></tr><tr><td class="en">numpy</td><td>Array maths</td></tr><tr><td class="en">pandas</td><td>The DataFrame: reading and handling the table</td></tr><tr><td class="en">matplotlib.pyplot</td><td>Plotting</td></tr><tr><td class="en">seaborn</td><td>Ready-made statistical plots (histplot, boxplot)</td></tr></table>`,
 example:"Like a cook: before cooking (Train) they buy the vegetables (Collect), wash, peel and throw out the rotten ones (Prepare). Cook with rotten vegetables and the best recipe still tastes bad.",
 mistake:"Thinking the real work is training. Most of a project's time goes into preparation, and a model trained on dirty data gives wrong results however powerful it is (garbage in, garbage out).",
 linkback:"Lecture 1 showed the ML pipeline and the project cycle. This lab implements the data-preparation stage in code.",
 q:{text:"Cleaning missing values and outliers belongs to which lifecycle step?",opts:["Collect the data","Prepare the data","Train a model","Evaluate the model"],correct:1,why:"Everything in this lab (understanding and cleaning data) is Prepare the data, before training."}},

{id:"p2",title:"The dataset: cardiovascular disease",
 idea:"The dataset has 70,000 people and 13 columns: demographics, blood pressure, test results and habits. The target is cardio (0 or 1), so the task is binary classification.",
 body:`<p>The slide shows a <span class="en">Cardiovascular Dataset Feature Guide</span>, with features in 5 groups:</p>
 ${T_FEAT}
 <p><strong>Prediction task</strong>: <span class="en">Binary classification</span>: predict whether <code>cardio = 0</code> or <code>1</code>.</p>
 <p>Notice the types: continuous numbers (age, height, weight, ap_hi, ap_lo), ordered categories (cholesterol, gluc: 1, 2, 3) and binary (0/1). The type decides later how we impute and which columns we check for outliers.</p>`,
 example:"Like a patient's file at a clinic: personal data (age, height, weight), measurements (blood pressure), tests (cholesterol, sugar) and lifestyle questions (do you smoke?). The doctor wants to know: heart disease or not?",
 mistake:"Treating cholesterol as an ordinary number you can average. It's an ordered category (1, 2, 3), so a mean of 1.37 has no medical meaning. Also, age is in days, not years.",
 linkback:"Lecture 1 separated classification from regression. Here the target has two classes (0 and 1), so this is classification.",
 q:{text:"The target in this dataset is:",opts:["ap_hi, a continuous number","cardio, binary (0, 1)","cholesterol, categorical","age, in days"],correct:1,why:"Target variable: cardio, binary (0,1). Prediction task: binary classification."}},

{id:"p3",title:"Reading the data: read_csv and the delimiter",
 idea:"pd.read_csv reads the file into a DataFrame. If the file separates columns with ;, you must pass delimiter=';' or each row lands in one column. Then df = data.copy() keeps the original safe.",
 body:`${PRE(C_READ)}
 <p>The slide shows the first attempt without <code>delimiter</code>: one column named <code>id;age;gender;height;...</code>, each row a long string like <code>0;18393;2;168;62.0;110;80;1;1;0;0;1;0</code>. The file uses <code>;</code>, not the default comma.</p>
 <p>With <code>delimiter=';'</code> the table splits correctly into 13 columns: id, age, gender, height, weight, ap_hi, ap_lo, cholesterol, gluc, smoke, alco, active, cardio.</p>
 <ul><li><code>data.copy()</code>: a working copy, so if we break something we can go back without re-reading the file.</li>
 <li><code>df.head()</code>: the first 5 rows.</li></ul>`,
 example:"Like opening an Excel file exported from a French program: columns are separated by ; so everything shows up in column A. You must tell the program the separator is ; to split it.",
 mistake:"Carrying on with the one-column DataFrame. Any describe or isna is then meaningless. As soon as head() shows one column, the delimiter is wrong.",
 linkback:"This is the first step of Collect the data in the lifecycle (previous part).",
 q:{text:"df.head() shows one column named id;age;gender;... The fix:",opts:["df.dropna()","pd.read_csv(path, delimiter=';')","df.copy()","df.sample(5)"],correct:1,why:"The file is separated by ;, so delimiter=';' is needed to split the columns."}},

{id:"p4",title:"Understanding the data: sample, shape, info, columns",
 idea:"sample(5) gives random rows, shape the rows and columns (70000, 13), info() the column types and non-null counts, columns the names, and nunique() the number of distinct values per column.",
 body:`${PRE(C_EXPLORE)}
 <table><tr><th>Command</th><th>What the slide shows</th></tr>
 <tr><td><code>df.sample(5)</code></td><td>5 random rows (better than head, which only shows the top)</td></tr>
 <tr><td><code>df.shape</code></td><td><code>(70000, 13)</code>: 70,000 rows and 13 columns</td></tr>
 <tr><td><code>df.info()</code></td><td>RangeIndex 70000, every column 70000 non-null, dtypes float64(1) (weight) and int64(12), memory 6.9 MB</td></tr>
 <tr><td><code>df.columns</code></td><td>An Index with the 13 names</td></tr>
 <tr><td><code>df.nunique()</code></td><td>id 70000, age 8076, gender 2, height 109, weight 287, ap_hi 153, ap_lo 157, cholesterol 3, gluc 3, smoke 2, alco 2, active 2, cardio 2</td></tr></table>
 <p><strong>Why nunique matters:</strong> a column with few distinct values (2 or 3) is probably categorical or binary. A column where every value is different (id = 70000) is an identifier with no value for the model.</p>`,
 example:"Like receiving a new mark sheet: glance at a few random rows, count students and subjects (shape), check each column's type (info), and count distinct values in the section column (nunique) to see how many sections there are.",
 mistake:"Confusing shape with size: shape returns (rows, columns) = (70000, 13), not the number of cells. Also, info() saying 70000 non-null means no missing values, not that the data is correct: impossible values still show up in describe.",
 linkback:"The data types shown here (int, float) match the feature guide (previous part).",
 q:{text:"df.nunique() shows gender = 2 and id = 70000. This means:",opts:["gender is continuous and id categorical","gender has only two values (categorical), and id is different in every row (an identifier)","the data has missing values","gender must be dropped"],correct:1,why:"Two values = categorical/binary. id equal to the row count = a unique identifier, meaningless as a feature."}},

{id:"p5",title:"describe(): spotting impossible values",
 idea:"df.describe().T gives count, mean, std, min, 25%, 50%, 75% and max per column. The slide highlights impossible values: height from 55 to 250 cm, ap_hi from −150 to 16020, ap_lo from −70 to 11000. These are outliers or data-entry errors.",
 body:`<p>The slide shows <code>df.describe().T</code> (<code>.T</code> transposes so each column becomes a row) and marks in red:</p>
 <table><tr><th>Column</th><th>min</th><th>max</th><th>Problem</th></tr>
 <tr><td class="en">height</td><td>55</td><td>250</td><td>55 cm or 250 cm for an adult?</td></tr>
 <tr><td class="en">ap_hi</td><td>−150</td><td>16020</td><td>Negative or 16,000 blood pressure is impossible</td></tr>
 <tr><td class="en">ap_lo</td><td>−70</td><td>11000</td><td>Same problem</td></tr></table>
 <p>Mean and median (50%) also drift apart when there are extreme values: ap_hi has mean 128.8 but a huge std of 154, against a median of 120.</p>
 <p><strong>The lesson:</strong> <code>info()</code> said nothing is missing, but <code>describe()</code> revealed wrong values. Check both.</p>`,
 example:"Like looking at a company payroll and finding a minimum salary of −500 and a maximum of 50 million: without reading every row, min and max alone tell you there are entry errors.",
 mistake:"Thinking the mean always represents the data well. One value like 16020 drags the mean up and inflates the std, while the median (50%) barely moves. That's why the median is better for data with outliers.",
 linkback:"In the previous part info() said every column had 70000 non-null values. describe shows that present doesn't mean correct.",
 q:{text:"In describe, ap_hi has min = −150 and max = 16020. This indicates:",opts:["The data is balanced","Impossible values (outliers or entry errors)","No problem, since count = 70000","The column is categorical"],correct:1,why:"Blood pressure can't be negative or in the thousands: these values must be treated in the outlier stage."}},

{id:"p6",title:"Class balance: value_counts",
 idea:"value_counts() counts each class in the target, and normalize=True * 100 turns them into percentages. Here 0 = 35021 (50.03%) and 1 = 34979 (49.97%), so the data is roughly balanced.",
 body:`${PRE(C_BAL)}
 <p>The dataset is balanced: about half the people have heart disease and half don't.</p>
 <p><strong>Why it matters:</strong> (extra) with imbalanced data, say 95% class 0 and 5% class 1, a dumb model that always says \"0\" scores 95% accuracy while missing every patient. With balanced data, accuracy is more meaningful.</p>`,
 example:"If you teach someone to tell cats from dogs with 950 cat photos and 50 dog photos, they'll learn to always say \"cat\". The examples need to be similar in number.",
 mistake:"Confusing value_counts() with value_counts(normalize=True): the first gives counts (35021), the second proportions from 0 to 1 (0.5003); times 100 that's a percentage (50.03).",
 linkback:"This target (cardio) is the one defined in the feature guide (part 2).",
 q:{text:"cardio: 0 = 35021 and 1 = 34979. The data is:",opts:["Heavily imbalanced","Roughly balanced (50.03% and 49.97%)","Missing values","Unsuitable for classification"],correct:1,why:"Both proportions are very close to 50%, so the classes are balanced."}},

{id:"p7",title:"Missing values: isna and dropna",
 idea:"df.isna().sum() counts the missing values per column. The first way to handle them: dropna(inplace=True) deletes any row with a missing value. Easy, but it throws data away.",
 body:`${PRE(C_NULL)}
 <p>In this dataset every column shows 0 missing, before and after. The slides teach the methods for use with any other dataset.</p>
 <ul><li><code>isna()</code>: True wherever a value is missing; <code>.sum()</code> counts them per column.</li>
 <li><strong>Method 1: Drop</strong>: <code>dropna(inplace=True)</code> deletes rows with missing values. <code>inplace=True</code> changes df itself instead of returning a copy.</li></ul>
 <p>(Extra) Dropping suits cases where very few rows are incomplete. If many are, you lose important data, and <strong>imputation</strong> (next part) is better.</p>`,
 example:"If 3 out of 1,000 survey respondents left a question blank, drop them. If 400 left it blank, dropping them loses almost half the survey.",
 mistake:"Writing df.dropna() without inplace=True and without assigning it, then thinking the data is clean. Without either, it returns a new copy and the original df is unchanged.",
 linkback:"info() in part 4 showed the non-null count; isna().sum() shows the same thing more directly.",
 q:{text:"What does df.isna().sum() do?",opts:["Deletes incomplete rows","Counts the missing values in each column","Fills missing values with the mean","Counts duplicate rows"],correct:1,why:"isna marks what's missing and sum counts it per column."}},

{id:"p8",title:"Imputation: the mean",
 idea:"Imputation means filling a missing value instead of deleting the row. Mean = sum of values ÷ count. Suited to continuous, normally distributed data, but sensitive to outliers. In skewed data: mode < median < mean.",
 body:`<p>The slide draws a right-skewed distribution (long tail to the right) with three lines: the <span class="en">mode</span> at the peak, then the <span class="en">median</span>, then the <span class="en">mean</span>, pulled outward by the tail.</p>
 <figure class="fig">${SVG_SKEW}<figcaption>In right-skewed data: mode &lt; median &lt; mean.</figcaption></figure>
 <p>$$\\text{mean} = \\bar{x} = \\frac{\\sum_{i=1}^{n} x_i}{n}$$</p>
 <p><strong>The slide's example:</strong> the column holds 5, 7, (missing), 6, 8, (missing), 6. Mean imputation puts the same value in both gaps.</p>
 <p>The slide writes <strong>6.5</strong>, but computing it: $(5+7+6+8+6)/5 = 32/5 = 6.4$. The correct value is <strong>6.4</strong>; the 6.5 on the slide is a rounding or a mistake.</p>`,
 example:"If 4 classmates scored 70, 72, 68 and 70 and one was absent, give them 70 (the mean) so the totals still work. But if one score was entered as 0 by mistake, the mean drops and penalises the absent student.",
 mistake:"Using the mean on a column with outliers like ap_hi (which contains 16020). The mean is dragged up and every gap gets a wrong value. The median is better here.",
 linkback:"In part 5, ap_hi's mean and median drifted apart because of extreme values: exactly why the mean is sensitive to outliers.",
 q:{text:"Known values 4, 6, 8, 10 and one missing. Mean imputation fills:",opts:["6","7","8","10"],correct:1,why:"(4+6+8+10)/4 = 28/4 = 7."}},

{id:"p9",title:"The median and the mode",
 idea:"The median is the middle value after sorting: for odd n, the element at position (n+1)/2; for even n, the mean of positions n/2 and n/2+1. The mode is the most frequent value, used for categorical data.",
 body:`<h3>Median</h3>
 <p><strong>EVEN</strong>:</p><p>$$\\text{median} = \\frac{(\\frac{n}{2})^{th} + (\\frac{n}{2}+1)^{th}}{2}$$</p>
 <p>The slide's example: ages 20, 25, ?, 30, 35. Four known values (even), sorted 20, 25, 30, 35; the middle is between 25 and 30, so $\\frac{25+30}{2} = 27.5$. The slide fills the gap with <strong>27.5</strong>.</p>
 <p><strong>ODD</strong>:</p><p>$$\\text{median} = (\\tfrac{n+1}{2})^{th}$$</p>
 <p>The slide's example: salaries 2000, 2500, ?, 3000, 3500, 4000. Five known values (odd): position $\\frac{5+1}{2} = 3$, which is <strong>3000</strong>.</p>
 <h3>Mode</h3>
 <p>$\\text{Mode}(X) = \\arg\\max_x \\text{freq}(x)$: the most frequent value.</p>
 <p>The slide's example: Red, Blue, Red, ?, Green, Red. Red appears 3 times, so the gap becomes <strong>RED</strong>.</p>
 <h3>Which one?</h3>
 <div class="drill" data-drill="imp"></div>`,
 example:"The median is like lining 5 students up by height and picking the middle one: if one is 2.5 m tall (an outlier), the middle one doesn't change. The mean would shift.",
 mistake:"Forgetting to sort before picking the middle. And counting the missing cell in n: in the age example n = 4 (known values only), not 5.",
 linkback:"The figure in the previous part showed the median sitting between the mode and the mean, which is why it's less affected by the tail.",
 q:{text:"The median of 3, 9, 1, 7 is:",opts:["5","4","8","7"],correct:0,why:"Sorted: 1, 3, 7, 9. Even count, so median = (3+7)/2 = 5."}},

{id:"p10",title:"Comparing imputation methods, fillna and SimpleImputer",
 idea:"Mean for continuous normal data (sensitive to outliers), median for continuous or ordinal data (robust, good for skewed), mode for categorical data (can bias toward a dominant category). In code: fillna (method 2) or sklearn's SimpleImputer (method 3).",
 body:`${T_IMP}
 <p><span class="en">Ordinal</span> means ordered categories: Poor &lt; Average &lt; Good &lt; Excellent. You can take their middle (median) but not their average.</p>
 ${PRE(C_FILL)}
 <ul><li><strong>Method 2</strong>: <code>fillna(df['col'].mean())</code> fills one column with a value you compute.</li>
 <li><strong>Method 3</strong>: sklearn's <code>SimpleImputer</code>, with <code>strategy</code> one of <code>'mean'</code>, <code>'median'</code>, <code>'most_frequent'</code> (= mode) and <code>'constant'</code> with <code>fill_value</code>.</li></ul>`,
 example:"A \"governorate\" column has gaps: you can't take a mean or median of place names, so use the mode (Cairo, say, because it's most common). But if 90% of rows are Cairo, every gap becomes Cairo, which is a bias.",
 mistake:"Thinking SimpleImputer has strategy='mode'. The correct name is 'most_frequent'.",
 linkback:"This summarises the two previous parts (mean, then median and mode) in one table.",
 q:{text:"A \"service rating\" column (Poor, Average, Good, Excellent) has gaps. Best method:",opts:["Mean","Median","Drop the column","Constant = 0"],correct:1,why:"Ordinal: median imputation (continuous or ordinal). A mean of categories is meaningless."}},

{id:"p11",title:"Duplicate rows: duplicated and drop_duplicates",
 idea:"df.duplicated().sum() counts duplicate rows, df[df.duplicated()] shows them, and df.drop_duplicates() removes them. In this dataset the count is 0.",
 body:`${PRE(C_DUP)}
 <p>On the slide: <code>Duplicated = 0</code> before and after. The step is still needed for any dataset, because a duplicated row gives the same case extra weight.</p>
 <p>Note that <code>drop_duplicates()</code> returns a new copy, so you need <code>df = df.drop_duplicates()</code>.</p>`,
 example:"If a patient was accidentally registered twice, the model learns from their case twice as much as from everyone else's.",
 mistake:"Confusing duplicated() with nunique(): the first looks for entire identical rows, the second counts distinct values within one column.",
 linkback:"This is the second item of Data Cleaning in the agenda (part 1), after missing values.",
 q:{text:"To actually remove duplicate rows from df:",opts:["df.duplicated()","df = df.drop_duplicates()","df.dropna()","df.nunique()"],correct:1,why:"drop_duplicates returns a new copy, so assign it back to df."}},

{id:"p12",title:"Outliers: choosing a method, and the data's distribution",
 idea:"The flowchart: 1D data (one column) → IQR or Z-score. Multi-D: clusters? No → Isolation Forest; yes → LOF or DBSCAN. First, draw a histplot of each column to see whether it's normal.",
 body:`<figure class="fig">${SVG_FLOW}<figcaption>The slide's Select Method chart.</figcaption></figure>
 ${PRE(C_HIST)}
 <p><code>histplot</code> with <code>kde=True</code> draws the histogram plus a smooth curve. On the slide, age, height and weight look roughly normal (bell-shaped), but ap_hi and ap_lo show one tall bar near zero and a long tail into the thousands, because of the impossible values. Categorical columns (gender, cholesterol, smoke...) show separate bars.</p>
 <p><strong>Why check normality?</strong> The Z-score assumes normal data. If it isn't normal, IQR is safer.</p>
 <h3>Which method?</h3>
 <div class="drill" data-drill="out"></div>`,
 example:"If you're looking for a student unusual only in height (one dimension), just look at height (IQR). If you're looking for one unusual in height, weight and age together (many dimensions), you need a method that looks at all dimensions at once.",
 mistake:"Applying the Z-score to a non-normal column (like ap_hi full of extreme values). The mean and std are themselves distorted by the outliers, so the Z-score breaks.",
 linkback:"The impossible values found by describe (part 5) are what distort the histograms here.",
 q:{text:"Multi-dimensional data with no clear clusters. According to the flowchart:",opts:["IQR","Z-score","Isolation Forest","DBSCAN"],correct:2,why:"Multi-D → Clusters? No → Isolation Forest."}},

{id:"p13",title:"Method 1: the IQR rule",
 idea:"IQR = Q3 − Q1 (the distance between 25% and 75%). Any value below Q1 − 1.5·IQR or above Q3 + 1.5·IQR is an outlier. A boxplot draws this: the box from Q1 to Q3, and dots beyond the whiskers are outliers.",
 body:`<p>The slide: a line from 0% (Min) to 100% (Max), with Q1 at 25%, Q2 (the median) at 50% and Q3 at 75%. The IQR is the distance between Q1 and Q3, and outliers lie outside $[Q_1 - 1.5\\,IQR,\\; Q_3 + 1.5\\,IQR]$.</p>
 <figure class="fig">${SVG_IQR}</figure>
 ${PRE(C_BOX)}
 <p>In the slide's boxplots, height, weight, ap_hi and ap_lo have many dots outside, and the binary columns (smoke, alco) show a single \"outlier\" dot because most values are 0. (The slide's video: youtu.be/STSP8gTSdT8)</p>
 <p><strong>Worked example (ours):</strong> Q1 = 120 and Q3 = 140, so IQR = 20. Bounds: $120 - 30 = 90$ and $140 + 30 = 170$. Blood pressures of 16020 or −150 are outliers; 150 is fine.</p>`,
 example:"Like a teacher saying: half the class scored between 60 and 80 (the box). Anyone below 30 or above 110 (more than 1.5 box-lengths outside) is an unusual case worth checking.",
 mistake:"Thinking IQR = Max − Min. That's the range. IQR = Q3 − Q1, and the 1.5 multiplies the IQR, not Q1 or Q3.",
 linkback:"IQR suits 1D data in the flowchart (previous part) and doesn't require normal data.",
 q:{text:"Q1 = 40 and Q3 = 60. The upper outlier bound is:",opts:["60","90","80","100"],correct:1,why:"IQR = 20, upper bound = Q3 + 1.5×20 = 60 + 30 = 90."}},

{id:"p14",title:"Method 2: the Z-score",
 idea:"z = (x − μ) / σ: how far a value is from the mean, in standard deviations. In a normal distribution 68% lie within ±1σ, 95% within ±2σ and 99.7% within ±3σ, so |z| > 3 is treated as an outlier.",
 body:`<p>$$z = \\frac{x - \\mu}{\\sigma}$$</p>
 <p>$\\mu$ = mean and $\\sigma$ = standard deviation.</p>
 <p>The slide draws the <span class="en">Normal Distribution and the 68–95–99.7 Rule</span>: a bell, with 68% between −1 and +1, 95% between −2 and +2, and 99.7% between −3 and +3. Red lines mark ±3.</p>
 ${PRE(C_Z)}
 <p>The code computes <code>stats.zscore</code> for each column and plots every point, with red lines at <code>y=3</code> and <code>y=-3</code>: anything outside is an outlier.</p>
 <p><strong>Example (ours):</strong> mean = 120 and std = 15. A pressure of 180: $z = (180-120)/15 = 4$ → outlier. A pressure of 135: $z = 1$ → normal.</p>`,
 example:"If the average student height is 170 cm with std 10, a 200 cm student has z = 3: about one in 300. A 230 cm student has z = 6: either an error or extremely rare.",
 mistake:"Thinking z = 3 means 3 cm or 3 units. It means 3 standard deviations from the mean. And the Z-score assumes normal data.",
 linkback:"That's why we checked the distribution with histplot in part 12 before using the Z-score.",
 q:{text:"mean = 50, std = 5. The z of 65 is:",opts:["1","2","3","15"],correct:2,why:"z = (65 − 50) / 5 = 3, right on the outlier threshold."}},

{id:"p15",title:"Methods 3, 4 and 5: Isolation Forest, LOF and DBSCAN",
 idea:"Isolation Forest: an outlier is isolated in fewer splits. LOF: compares a point's density to its neighbours'. DBSCAN: labels points Core, Border or Noise, and Noise points are outliers. All three are for multi-dimensional data.",
 body:`${PRE(C_ADV)}
 <h3>3. Isolation Forest</h3>
 <p>$$s(x,m) = 2^{-\\frac{E(h(x))}{c(m)}}$$</p>
 <p>(Extra) The idea: split the data randomly many times. An unusual point gets isolated quickly (small depth $h(x)$), so its score approaches 1. A normal point needs many splits.</p>
 <h3>4. Local Outlier Factor (LOF)</h3>
 <p>$$LOF_k(X_1) = \\frac{\\sum_{X_i \\in N_k(X_1)} LRD(X_i)}{|N_k(X_1)|\\, LRD(X_1)}$$</p>
 <p>The slide draws points and two dense groups, each point circled in red, sized by its outlier score: isolated points get big circles. (LRD = local reachability density: the point's density.) If a point's density is much lower than its neighbours', LOF is well above 1 → outlier.</p>
 <h3>5. DBSCAN</h3>
 <p>Density-Based Spatial Clustering of Applications with Noise. For each point p, count the neighbours within radius ε:</p>
 <table><tr><th>Type</th><th>Condition</th></tr><tr><td>Core</td><td>$|N_\\varepsilon(p)| \\ge MinPts$</td></tr><tr><td>Border</td><td>Fewer than MinPts neighbours, but next to a Core point</td></tr><tr><td>Noise</td><td>Otherwise → <strong>outlier</strong></td></tr></table>
 <p>The slide's example (eps = 0.5, MinPts = 2): points on a line at 1, 2, 2.05, 8 and 8.1. 2 and 2.05 form a cluster, 8 and 8.1 another, and the point at 1 is alone in red: Noise.</p>`,
 example:"DBSCAN is like looking at a map of houses: a house surrounded by many houses (Core) is in a neighbourhood, one on the edge (Border) belongs to it, and one alone in the desert (Noise) is the odd one out.",
 mistake:"Thinking DBSCAN is only an outlier method. It's a clustering algorithm, and the outliers are the points that join no cluster (Noise). Also, LOF compares a point with its neighbours (local), not the whole dataset.",
 linkback:"The flowchart in part 12: Isolation Forest when there are no clusters, LOF / DBSCAN when there are.",
 q:{text:"In DBSCAN, a point that isn't Core and isn't next to any Core point is:",opts:["Core","Border","Noise (an outlier)","A centroid"],correct:2,why:"Core if neighbours ≥ MinPts, Border if next to a Core point, otherwise Noise."}},

{id:"p16",title:"Treating outliers: removal with IQR",
 idea:"Five treatments: Remove, Transformation, Imputation, Ignoring, Capping. Removal with IQR: compute lower and upper bounds for each continuous column and keep only the rows inside them.",
 body:`<p><span class="en">Outliers Treatment Techniques</span>:</p>
 <ol><li><strong>Remove</strong>: delete the rows.</li><li><strong>Transformation</strong>: reshape the values (log, say) so extremes come closer (next part).</li><li><strong>Imputation</strong>: replace the outlier with a value such as the median.</li><li><strong>Ignoring</strong>: keep it if it's real and meaningful.</li><li><strong>Capping</strong>: clip values at the bound (anything above upper becomes upper). (Extra)</li></ol>
 ${PRE(C_REMOVE)}
 <p>The code works on the continuous columns only (age, height, weight, ap_hi, ap_lo), not on categorical or binary ones. The slide's before-and-after boxplots: afterwards ap_hi sits roughly between 90 and 170 and ap_lo between 65 and 105, and the distant dots are gone.</p>`,
 example:"Capping is like an exam out of 100 where someone was recorded as 150 by mistake: instead of removing the student, you set it to 100, the maximum.",
 mistake:"Applying IQR removal to binary columns like smoke. The minority (the 1s) would count as outliers and all be deleted! That's why the code limits it to continuous_cols.",
 linkback:"The same IQR formula from part 13, used here for removal instead of plotting.",
 q:{text:"Why does the removal code use only continuous_cols?",opts:["It's faster","IQR on a binary column treats the minority as outliers and deletes it","The other columns have missing values","sklearn requires it"],correct:1,why:"In smoke most values are 0, so IQR = 0 and every 1 falls outside the bounds."}},

{id:"p17",title:"Treating with transformations: log, sqrt, Box-Cox, Yeo-Johnson",
 idea:"The log turns right-skewed data into something closer to normal. The square root is gentler than the log, for positive values. Box-Cox picks the best λ automatically but needs positive values. Yeo-Johnson is like Box-Cox but handles zero and negatives.",
 body:`<table><tr><th>Transformation</th><th>Formula</th><th>When</th></tr>
 <tr><td>Log</td><td>$x' = \\log(x)$</td><td>Strongly right-skewed data</td></tr>
 <tr><td>Square Root</td><td>$x' = \\sqrt{x}$</td><td>For positive values with high variance. Less influence than the log.</td></tr>
 <tr><td>Box-Cox</td><td>$x' = \\frac{x^\\lambda - 1}{\\lambda}$ if $\\lambda \\ne 0$, and $\\log(x)$ if $\\lambda = 0$</td><td>Picks the best λ so the distribution is closer to normal. Values must be &gt; 0</td></tr>
 <tr><td>Yeo-Johnson</td><td>(same idea as Box-Cox)</td><td>Similar to Box-Cox but works with negative or zero values</td></tr></table>
 <p>The slide draws a histogram before the log (orange, piled up near zero with a long tail to 16) and after (green, roughly bell-shaped from −5 to 3).</p>
 <p>(The Box-Cox line on the slide reads \"The values should be a single meal\"; judging by the code, it means the values must be positive: <code># values must be &gt; 0</code>.)</p>
 ${PRE(C_BOXCOX)}
 ${PRE(C_YJ)}`,
 example:"The log is like turning salaries into their number of zeros: 1,000, 10,000 and 1,000,000 become 3, 4 and 6. The millionaire is still highest, but no longer so far away that they wreck the chart.",
 mistake:"Using Box-Cox or log on a column with zero or negative values (like ap_hi = −150): log(0) doesn't exist. Use Yeo-Johnson there.",
 linkback:"Transformation is treatment number 2 in the list (previous part), and it brings data closer to the normal shape the Z-score needs (part 14).",
 q:{text:"A column with negative values and zeros that you want closer to normal:",opts:["Log","Box-Cox","Yeo-Johnson","Square root"],correct:2,why:"Yeo-Johnson works with negative or zero values. The others need positive values."}}
];

const LECTURE={
key:"machine-learning/lab01",
kind:"lab",
title:"Machine Learning - Lab 1",
course:{ar:"Machine Learning",en:"Machine Learning"},
number:1,
math:true,
meta:{
 ar:{title:"مذاكرة Machine Learning · Lab 1",
     sub:"Data Foundations: EDA و Cleaning و Outliers · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">Data Foundations - Lab 1</span> (Machine Learning &amp; Deep Learning).'},
 en:{title:"Machine Learning · Lab 1",
     sub:"Data Foundations: EDA, cleaning, outliers · study guide",
     foot:'All content comes from the <span class="en">Data Foundations - Lab 1</span> slides (Machine Learning &amp; Deep Learning).'}
},
parts:{ar:AR,en:EN},

drills:{
 imp:{choices:[{v:"mean",label:"Mean"},{v:"median",label:"Median"},{v:"mode",label:"Mode"}],
  ar:[
   {t:"عمود weight شكله normal ومفيهوش outliers",a:"mean",why:"Continuous numerical, normal distribution."},
   {t:"عمود ap_hi فيه قيم زي 16020 و -150",a:"median",why:"Robust to outliers."},
   {t:"عمود color: Red و Blue و Green",a:"mode",why:"Categorical."},
   {t:"عمود تقييم: Poor &lt; Average &lt; Good &lt; Excellent",a:"median",why:"Ordinal."},
   {t:"عمود المرتبات، skewed لليمين جامد",a:"median",why:"Good for skewed data."},
   {t:"عمود gender (1 أو 2)",a:"mode",why:"Categorical / discrete."}],
  en:[
   {t:"A weight column, roughly normal, no outliers",a:"mean",why:"Continuous numerical, normal distribution."},
   {t:"An ap_hi column with values like 16020 and −150",a:"median",why:"Robust to outliers."},
   {t:"A color column: Red, Blue, Green",a:"mode",why:"Categorical."},
   {t:"A rating column: Poor &lt; Average &lt; Good &lt; Excellent",a:"median",why:"Ordinal."},
   {t:"A salary column, strongly right-skewed",a:"median",why:"Good for skewed data."},
   {t:"A gender column (1 or 2)",a:"mode",why:"Categorical / discrete."}]},
 out:{choices:[{v:"iqr",label:"IQR / Z-score"},{v:"if",label:"Isolation Forest"},{v:"lof",label:"LOF / DBSCAN"}],
  ar:[
   {t:"عمود واحد: height",a:"iqr",why:"1D."},
   {t:"كذا عمود مع بعض ومفيش clusters واضحة",a:"if",why:"Multi-D, no clusters."},
   {t:"كذا عمود والداتا متجمعة في مجموعات كثيفة",a:"lof",why:"Multi-D, clusters."},
   {t:"عمود ap_lo لوحده",a:"iqr",why:"1D."}],
  en:[
   {t:"One column: height",a:"iqr",why:"1D."},
   {t:"Several columns together, no clear clusters",a:"if",why:"Multi-D, no clusters."},
   {t:"Several columns, data grouped in dense clusters",a:"lof",why:"Multi-D, clusters."},
   {t:"The ap_lo column alone",a:"iqr",why:"1D."}]}
},

final:{
ar:[
 {text:"ترتيب الـ ML Project Lifecycle:",opts:["Train ← Collect ← Prepare ← Evaluate ← Improve","Collect ← Prepare ← Train ← Evaluate ← Improve","Prepare ← Collect ← Train ← Improve ← Evaluate","Collect ← Train ← Prepare ← Evaluate ← Improve"],correct:1,part:"p1",why:"Collect the data ← Prepare ← Train ← Evaluate ← Improve & Optimize."},
 {text:"df.shape للـ dataset بيرجّع:",opts:["70000","(70000, 13)","13","910000"],correct:1,part:"p4",why:"(صفوف، أعمدة)."},
 {text:"أنهي أمر بيدّي min و max و الـ quartiles لكل عمود؟",opts:["df.info()","df.describe()","df.nunique()","df.columns"],correct:1,part:"p5",why:"describe: count, mean, std, min, 25%, 50%, 75%, max."},
 {text:"value_counts(normalize=True) بيرجّع:",opts:["أعداد","نسب من 0 لـ 1","أسماء الأعمدة","القيم الناقصة"],correct:1,part:"p6",why:"normalize=True يحوّل الأعداد لنسب، وبضربها في 100 تبقى مئوية."},
 {text:"في داتا skewed لليمين، الترتيب الصح:",opts:["mean < median < mode","mode < median < mean","median < mode < mean","كلهم متساويين"],correct:1,part:"p8",why:"الديل الطويل يمين بيشد الـ mean لبرّه."},
 {text:"الـ median لـ 2000 و 2500 و 3000 و 3500 و 4000:",opts:["3000","2750","3250","2900"],correct:0,part:"p9",why:"n = 5 فردي، العنصر رقم 3 بعد الترتيب = 3000."},
 {text:"SimpleImputer(strategy='most_frequent') بيعمل:",opts:["Mean","Median","Mode","Constant"],correct:2,part:"p10",why:"most_frequent = الـ mode."},
 {text:"أنسب imputation لعمود فيه outliers كتير:",opts:["Mean","Median","Mode","Constant 0"],correct:1,part:"p10",why:"Median: robust to outliers."},
 {text:"Q1 = 100 و Q3 = 140. الحد الأدنى للـ outliers:",opts:["40","60","100","80"],correct:0,part:"p13",why:"IQR = 40 و Q1 − 1.5×40 = 100 − 60 = 40."},
 {text:"في الـ 68–95–99.7 rule، كام % بين ±2σ؟",opts:["68%","95%","99.7%","50%"],correct:1,part:"p14",why:"±1σ = 68%، ±2σ = 95%، ±3σ = 99.7%."},
 {text:"عتبة الـ Z-score اللي الكود بيرسمها للـ outliers:",opts:["±1","±2","±3","±1.5"],correct:2,part:"p14",why:"axhline عند y=3 و y=-3."},
 {text:"DBSCAN بيقسم النقط إلى:",opts:["Q1 و Q2 و Q3","Core و Border و Noise","Train و Test","Mean و Median و Mode"],correct:1,part:"p15",why:"والـ Noise هي الـ outliers."},
 {text:"أنهي واحدة مش من طرق علاج الـ outliers في السلايد؟",opts:["Capping","Transformation","Ignoring","Normalization"],correct:3,part:"p16",why:"الخمسة: Remove, Transformation, Imputation, Ignoring, Capping."},
 {text:"Box-Cox مينفعش يتطبق على:",opts:["قيم موجبة","قيم فيها صفر أو سالب","داتا skewed","أعمدة continuous"],correct:1,part:"p17",why:"القيم لازم > 0، والبديل Yeo-Johnson."},
 {text:"قريت الملف وطلع عمود واحد فيه ; بين القيم. السبب:",opts:["الملف فيه missing","الـ delimiter غلط","الداتا imbalanced","فيه duplicates"],correct:1,part:"p3",why:"الملف بيفصل بـ ; فلازم delimiter=';'."}],
en:[
 {text:"The order of the ML project lifecycle:",opts:["Train → Collect → Prepare → Evaluate → Improve","Collect → Prepare → Train → Evaluate → Improve","Prepare → Collect → Train → Improve → Evaluate","Collect → Train → Prepare → Evaluate → Improve"],correct:1,part:"p1",why:"Collect the data → Prepare → Train → Evaluate → Improve & Optimize."},
 {text:"df.shape for this dataset returns:",opts:["70000","(70000, 13)","13","910000"],correct:1,part:"p4",why:"(rows, columns)."},
 {text:"Which command gives min, max and quartiles per column?",opts:["df.info()","df.describe()","df.nunique()","df.columns"],correct:1,part:"p5",why:"describe: count, mean, std, min, 25%, 50%, 75%, max."},
 {text:"value_counts(normalize=True) returns:",opts:["Counts","Proportions from 0 to 1","Column names","Missing values"],correct:1,part:"p6",why:"normalize=True turns counts into proportions; times 100 gives percentages."},
 {text:"In right-skewed data, the correct order is:",opts:["mean < median < mode","mode < median < mean","median < mode < mean","All equal"],correct:1,part:"p8",why:"The long right tail pulls the mean outward."},
 {text:"The median of 2000, 2500, 3000, 3500, 4000:",opts:["3000","2750","3250","2900"],correct:0,part:"p9",why:"n = 5 is odd; the 3rd element after sorting is 3000."},
 {text:"SimpleImputer(strategy='most_frequent') does:",opts:["Mean","Median","Mode","Constant"],correct:2,part:"p10",why:"most_frequent = the mode."},
 {text:"The best imputation for a column with many outliers:",opts:["Mean","Median","Mode","Constant 0"],correct:1,part:"p10",why:"Median: robust to outliers."},
 {text:"Q1 = 100 and Q3 = 140. The lower outlier bound:",opts:["40","60","100","80"],correct:0,part:"p13",why:"IQR = 40 and Q1 − 1.5×40 = 100 − 60 = 40."},
 {text:"In the 68–95–99.7 rule, what % lies within ±2σ?",opts:["68%","95%","99.7%","50%"],correct:1,part:"p14",why:"±1σ = 68%, ±2σ = 95%, ±3σ = 99.7%."},
 {text:"The Z-score threshold the code draws for outliers:",opts:["±1","±2","±3","±1.5"],correct:2,part:"p14",why:"axhline at y=3 and y=-3."},
 {text:"DBSCAN labels points as:",opts:["Q1, Q2, Q3","Core, Border, Noise","Train, Test","Mean, Median, Mode"],correct:1,part:"p15",why:"Noise points are the outliers."},
 {text:"Which is not one of the slide's outlier treatments?",opts:["Capping","Transformation","Ignoring","Normalization"],correct:3,part:"p16",why:"The five: Remove, Transformation, Imputation, Ignoring, Capping."},
 {text:"Box-Cox can't be applied to:",opts:["Positive values","Values with zero or negatives","Skewed data","Continuous columns"],correct:1,part:"p17",why:"Values must be > 0; the alternative is Yeo-Johnson."},
 {text:"You read the file and get one column with ; between values. The cause:",opts:["Missing values","The wrong delimiter","Imbalanced data","Duplicates"],correct:1,part:"p3",why:"The file is separated by ;, so delimiter=';' is needed."}]
},

keyPoints:{
ar:[
 "Lifecycle: Collect ← Prepare ← Train ← Evaluate ← Improve. الـ lab ده كله Prepare.",
 "Data understanding: read_csv(delimiter=';')، copy، head، sample، shape (70000, 13)، info، columns، describe، nunique، value_counts.",
 "describe بيكشف القيم المستحيلة (ap_hi من -150 لـ 16020) حتى لو info قال مفيش missing.",
 "Missing: isna().sum() ← dropna أو impute. Mean للـ normal (حساس للـ outliers)، Median للـ skewed والـ ordinal، Mode (most_frequent) للـ categorical.",
 "Median: فردي (n+1)/2، زوجي متوسط n/2 و n/2+1. Skewed يمين: mode < median < mean.",
 "Duplicates: duplicated().sum() و df = df.drop_duplicates().",
 "Outliers: 1D ← IQR (Q1 − 1.5·IQR، Q3 + 1.5·IQR) أو Z-score (|z| > 3). Multi-D ← Isolation Forest، أو LOF / DBSCAN (Noise) لو فيه clusters.",
 "العلاج: Remove، Transformation (log، sqrt، Box-Cox للموجب، Yeo-Johnson للصفر والسالب)، Imputation، Ignoring، Capping."],
en:[
 "Lifecycle: Collect → Prepare → Train → Evaluate → Improve. This lab is all Prepare.",
 "Data understanding: read_csv(delimiter=';'), copy, head, sample, shape (70000, 13), info, columns, describe, nunique, value_counts.",
 "describe reveals impossible values (ap_hi from −150 to 16020) even when info shows nothing missing.",
 "Missing: isna().sum() → dropna or impute. Mean for normal data (outlier-sensitive), median for skewed and ordinal, mode (most_frequent) for categorical.",
 "Median: odd (n+1)/2; even, the mean of n/2 and n/2+1. Right-skewed: mode < median < mean.",
 "Duplicates: duplicated().sum() and df = df.drop_duplicates().",
 "Outliers: 1D → IQR (Q1 − 1.5·IQR, Q3 + 1.5·IQR) or Z-score (|z| > 3). Multi-D → Isolation Forest, or LOF / DBSCAN (Noise) when there are clusters.",
 "Treatments: Remove, Transformation (log, sqrt, Box-Cox for positives, Yeo-Johnson for zero/negatives), Imputation, Ignoring, Capping."]
},

glossary:[
 ["EDA","تحليل استكشافي للداتا قبل الموديل","Exploratory Data Analysis before modelling"],
 ["DataFrame","جدول pandas","A pandas table"],
 ["delimiter","الحرف اللي بيفصل الأعمدة في الملف (; أو ,)","The character separating columns in a file"],
 ["shape / info / describe","الحجم / الأنواع والـ non-null / الإحصائيات","Size / types and non-null / statistics"],
 ["nunique","عدد القيم المختلفة في كل عمود","Number of distinct values per column"],
 ["Balanced data","الـ classes بنسب متقاربة","Classes in similar proportions"],
 ["Missing value / NaN","قيمة ناقصة","A missing value"],
 ["Imputation","ملا القيمة الناقصة بدل حذف الصف","Filling a missing value instead of dropping the row"],
 ["Mean / Median / Mode","المتوسط / القيمة اللي في النص / الأكتر تكراراً","Average / middle value / most frequent"],
 ["Skewed distribution","توزيع ليه ديل طويل في ناحية","A distribution with a long tail on one side"],
 ["Ordinal","فئات ليها ترتيب","Ordered categories"],
 ["SimpleImputer","أداة sklearn للـ imputation","sklearn's imputation tool"],
 ["Duplicate row","صف متكرر بالكامل","An entirely repeated row"],
 ["Outlier","قيمة شاذة بعيدة عن الباقي","A value far from the rest"],
 ["IQR","Q3 − Q1","Q3 − Q1"],
 ["Boxplot","رسمة الصندوق والـ whiskers","Box-and-whisker plot"],
 ["Z-score","(x − μ) / σ","(x − μ) / σ"],
 ["68–95–99.7 rule","نسب الداتا جوه ±1 و ±2 و ±3 σ","Share of data within ±1, ±2, ±3 σ"],
 ["Isolation Forest","بيعزل الشاذ بتقسيمات عشوائية قليلة","Isolates anomalies with few random splits"],
 ["LOF","Local Outlier Factor: كثافة النقطة مقارنة بجيرانها","Local Outlier Factor: density versus neighbours"],
 ["DBSCAN","clustering بالكثافة: Core و Border و Noise","Density clustering: Core, Border, Noise"],
 ["Capping","قص القيم عند حد","Clipping values at a bound"],
 ["Log / Box-Cox / Yeo-Johnson","تحويلات تقرّب الداتا من الـ normal","Transformations bringing data closer to normal"]
],

tables:[
 {title:{ar:"مقارنة طرق الـ Imputation",en:"Imputation methods compared"},head:{ar:["Method","Best Used For","Notes"],en:["Method","Best Used For","Notes"]},en:[0],
  rows:[["Mean","Continuous numerical (normal)","Sensitive to outliers"],["Median","Continuous or ordinal","Robust to outliers, good for skewed data"],["Mode (most_frequent)","Categorical or discrete","Can introduce bias if one category dominates"]]},
 {title:{ar:"اكتشاف الـ Outliers",en:"Outlier detection"},head:{ar:["الطريقة","القاعدة","امتى"],en:["Method","Rule","When"]},en:[0],
  rows:[["IQR","< Q1 − 1.5·IQR or > Q3 + 1.5·IQR","1D, any shape"],["Z-score","|z| > 3",{ar:"1D، داتا normal",en:"1D, normal data"}],["Isolation Forest",{ar:"بيتعزل بسرعة",en:"Isolated in few splits"},"Multi-D, no clusters"],["LOF",{ar:"كثافة أقل من الجيران",en:"Lower density than neighbours"},"Multi-D, clusters"],["DBSCAN","Noise points","Multi-D, clusters"]]},
 {title:{ar:"أوامر pandas",en:"pandas commands"},head:{ar:["الأمر","بيعمل إيه"],en:["Command","Does"]},en:[0],
  rows:[["pd.read_csv(path, delimiter=';')",{ar:"قراية الملف",en:"Read the file"}],["df.shape",{ar:"(صفوف، أعمدة)",en:"(rows, columns)"}],["df.info()",{ar:"الأنواع والـ non-null",en:"Types and non-null counts"}],["df.describe().T",{ar:"الإحصائيات",en:"Statistics"}],["df.nunique()",{ar:"عدد القيم المختلفة",en:"Distinct values"}],["df['y'].value_counts()",{ar:"توازن الـ classes",en:"Class balance"}],["df.isna().sum()",{ar:"عدد الناقص",en:"Missing count"}],["df.duplicated().sum()",{ar:"عدد المكرر",en:"Duplicate count"}]]}
]
};
