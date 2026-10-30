/* Web & Network Programming (CSC3101) · Lab 3 · HTML & CSS3 Practice Examples
   Source: "Lecture 3/Lab3.pptx" (13 slides, Google Drive folder). Code is the slides' code, verbatim. */

const escH=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PRE=(label,s)=>`<p><strong>${label}</strong></p><pre><code>${escH(s)}</code></pre>`;
const LIVE=(html,css,h,title)=>{
  const doc=html.replace('<link rel="stylesheet" href="style.css">',`<style>${css}</style>`);
  return `<figure class="fig"><iframe title="${title}" sandbox="" loading="lazy" srcdoc="${escH(doc).replace(/"/g,"&quot;")}" style="width:100%;height:${h}px;border:1px solid var(--line);border-radius:8px;background:#fff"></iframe>`;
};

/* ---------- Example 1 (Easy): Student Card ---------- */
const EX1_HTML=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Student Card</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="card">
    <h1>Ahmed Ali</h1>
    <p class="job">Computer Science Student</p>
    <p>Interested in Web Development and Artificial Intelligence.</p>
    <button>View Profile</button>
  </div>
</body>
</html>`;
const EX1_CSS=`body {
  background-color: #f2f2f2;
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 40px;
}
.card {
  width: 300px;
  margin: 50px auto;
  padding: 25px;
  background-color: white;
  border: 2px solid #333;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
  text-align: center;
}
.card h1 {
  color: #333;
  margin-bottom: 8px;
}
.job {
  color: #0077cc;
  font-weight: bold;
}
button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background-color: #0077cc;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}
button:hover {
  background-color: #005fa3;
  transform: scale(1.05);
}`;

/* ---------- Example 2 (Medium): Product Cards (Flexbox) ---------- */
const EX2_HTML=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Product Cards</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1 class="title">Our Products</h1>
  <div class="products">
    <div class="product">
      <div class="icon">💻</div>
      <h2>Laptop</h2>
      <p>Powerful laptop for study and programming.</p>
      <span>$800</span>
      <button>Buy Now</button>
    </div>
    <div class="product">
      <div class="icon">📱</div>
      <h2>Smart Phone</h2>
      <p>Modern phone with a beautiful display.</p>
      <span>$500</span>
      <button>Buy Now</button>
    </div>
    <div class="product">
      <div class="icon">🎧</div>
      <h2>Headphones</h2>
      <p>Comfortable headphones with clear sound.</p>
      <span>$100</span>
      <button>Buy Now</button>
    </div>
  </div>
</body>
</html>`;
const EX2_CSS=`* {
  box-sizing: border-box;
}
body {
  margin: 0;
  padding: 30px;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
}
.title {
  text-align: center;
  margin-bottom: 30px;
}
.products {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
.product {
  width: 260px;
  padding: 20px;
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  transition: 0.3s;
}
.product:hover {
  transform: translateY(-8px);
}
.icon {
  font-size: 50px;
  margin-bottom: 10px;
}
.product h2 {
  margin: 10px 0;
}
.product span {
  display: block;
  font-size: 22px;
  font-weight: bold;
  margin: 15px 0;
}
button {
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  background-color: #222;
  color: white;
  cursor: pointer;
}
button:hover {
  opacity: 0.8;
}`;

/* ---------- Example 3 (Hard): Responsive Mini Website ---------- */
const EX3_HTML=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Code Academy</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
<header class="navbar">
  <h2>Code Academy</h2>
  <nav>
    <a href="#home">Home</a>
    <a href="#courses">Courses</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
<section id="home" class="hero">
  <div>
    <h1>Learn. Code. Build.</h1>
    <p>Start your journey in web development.</p>
    <a class="hero-btn" href="#courses">Explore Courses</a>
  </div>
</section>
<section id="courses" class="courses">
  <h1>Our Courses</h1>
  <div class="course-grid">
    <div class="course">
      <h2>HTML</h2>
      <p>Learn how to build the structure of web pages.</p>
      <a href="#">Read More</a>
    </div>
    <div class="course">
      <h2>CSS3</h2>
      <p>Learn how to design beautiful and responsive pages.</p>
      <a href="#">Read More</a>
    </div>
    <div class="course">
      <h2>JavaScript</h2>
      <p>Make your web pages interactive and dynamic.</p>
      <a href="#">Read More</a>
    </div>
  </div>
</section>
<section id="contact" class="contact">
  <h1>Contact Us</h1>
  <form>
    <input type="text" placeholder="Your Name" required>
    <input type="email" placeholder="Your Email" required>
    <textarea rows="5" placeholder="Your Message"></textarea>
    <button type="submit">Send Message</button>
  </form>
</section>
<footer>
  <p>© 2026 Code Academy</p>
</footer>
</body>
</html>`;
const EX3_CSS=`* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #222;
}
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 8%;
  background-color: #222;
}
.navbar h2 {
  color: white;
  margin: 0;
}
.navbar a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  transition: 0.3s;
}
.navbar a:hover {
  color: #00c6ff;
}
.hero {
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 40px 20px;
  background: linear-gradient(135deg, #111, #0077cc);
}
.hero h1 {
  font-size: 48px;
  margin-bottom: 10px;
}
.hero-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 22px;
  background-color: white;
  color: #0077cc;
  text-decoration: none;
  border-radius: 8px;
  transition: 0.3s;
}
.hero-btn:hover {
  transform: scale(1.08);
}
.courses {
  padding: 50px 8%;
  text-align: center;
}
.course-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 30px;
}
.course {
  padding: 25px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  transition: 0.3s;
}
.course:hover {
  transform: translateY(-8px);
}
.course a {
  display: inline-block;
  margin-top: 15px;
  text-decoration: none;
  font-weight: bold;
}
.contact {
  padding: 50px 8%;
  background-color: #f3f3f3;
  text-align: center;
}
form {
  max-width: 500px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
input, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #aaa;
  border-radius: 7px;
  font-size: 16px;
}
button {
  padding: 12px;
  border: none;
  border-radius: 7px;
  background-color: #0077cc;
  color: white;
  cursor: pointer;
  transition: 0.3s;
}
button:hover {
  background-color: #005fa3;
}
footer {
  padding: 20px;
  text-align: center;
  background-color: #222;
  color: white;
}
@media (max-width: 700px) {
  .navbar {
    flex-direction: column;
    gap: 10px;
  }
  .navbar a {
    margin: 0 8px;
  }
  .hero h1 {
    font-size: 34px;
  }
  .course-grid {
    grid-template-columns: 1fr;
  }
}`;

const MEDIA_CSS=`@media (max-width: 700px) {
  .navbar { flex-direction: column; gap: 10px; }
  .navbar a { margin: 0 8px; }
  .hero h1 { font-size: 34px; }
  .course-grid { grid-template-columns: 1fr; }
}`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"Example 1 (Easy): Student Card، الكود والناتج",
 idea:"كارت أبيض في نص صفحة رمادي فاتح: اسم، و job title أزرق، ووصف قصير، وزرار View Profile. الـ HTML عبارة عن div.card فيه h1 و p و button، وكل الشكل جاي من style.css.",
 body:`${PRE("HTML — index.html",EX1_HTML)}${PRE("CSS — style.css",EX1_CSS)}
 <h3>الناتج (live، جرّب الـ hover على الزرار)</h3>
 ${LIVE(EX1_HTML,EX1_CSS,430,"Student Card output")}<figcaption>ده نفس الكود اللي فوق شغال فعلاً جوه الصفحة.</figcaption></figure>
 <h3>Output in the Browser (من السلايد)</h3>
 <ul><li>Centered white card on a light-gray page</li>
 <li>Name, blue job title, short description</li>
 <li>Rounded corners and soft shadow</li>
 <li>"View Profile" button grows and darkens on hover</li></ul>`,
 example:"ده بالظبط شكل كارت \"الطالب\" في أي منصة تعليمية أو LinkedIn: صورة أو اسم، المسمى بلون مختلف، سطرين وصف، وزرار. أغلب كروت الويب مبنية بنفس الوصفة دي.",
 mistake:"افتكار إن الـ div.card بيبان كارت لوحده. الـ div مالوش شكل (Week 3)؛ كل اللي بتشوفه (الأبيض، الإطار، الزوايا، الظل) جاي من قاعدة .card في CSS.",
 linkback:"الـ class selector (.card و .job) من Lab 2 (جزء 7)، والـ div كـ generic container من Week 3 (جزء 2).",
 q:{text:"في Example 1، اللون الأزرق بتاع \"Computer Science Student\" جاي منين؟",opts:["من الـ h1","من قاعدة .job { color: #0077cc; }","من الـ button","من الـ body"],correct:1,why:"&lt;p class=\"job\"&gt; ومعاه .job { color: #0077cc; font-weight: bold; }."}},

{id:"p2",title:"اللي جديد في Example 1: التوسيط والظل والـ hover",
 idea:"width ثابت + margin: 50px auto بيوسّط الكارت أفقياً. border-radius بيعمل زوايا مدورة و box-shadow ظل يخلي الكارت كأنه طاير. text-align: center بيوسّط المحتوى. و button:hover بيعمل transform: scale(1.05) مع transition: 0.3s فالزرار يكبر بنعومة.",
 body:`<h3>KEY POINTS (من السلايد)</h3>
 <ul><li><code>.card</code> is centered with <code>width</code> + <code>margin: 50px auto</code></li>
 <li><code>border-radius</code> and <code>box-shadow</code> create the rounded, floating card</li>
 <li><code>text-align: center</code> aligns all content inside the card</li>
 <li><code>button:hover</code> uses <code>transform: scale(1.05)</code> with <code>transition: 0.3s</code></li></ul>
 <h3>كل property جديدة بتعمل إيه (شرح إضافي)</h3>
 <table><tr><th>Property</th><th>في المثال</th><th>بتعمل إيه</th></tr>
 <tr><td><code>margin: 50px auto</code></td><td>.card</td><td>50px فوق وتحت، و auto يمين وشمال: الـ browser بيقسم المساحة الفاضية بالتساوي فالكارت يتوسّط. لازم يبقى فيه width ثابت (300px).</td></tr>
 <tr><td><code>border-radius: 15px</code></td><td>.card</td><td>زوايا مدورة بنصف قطر 15px.</td></tr>
 <tr><td><code>box-shadow: 0 5px 15px rgba(0,0,0,0.2)</code></td><td>.card</td><td>ظل: إزاحة أفقية 0، رأسية 5px لتحت، blur 15px، ولون أسود بشفافية 20%.</td></tr>
 <tr><td><code>cursor: pointer</code></td><td>button</td><td>الماوس يبقى إيد لما يعدّي على الزرار.</td></tr>
 <tr><td><code>transition: 0.3s</code></td><td>button</td><td>أي تغيير في الستايل (زي الـ hover) يحصل على مدار 0.3 ثانية بدل ما ينط فجأة.</td></tr>
 <tr><td><code>transform: scale(1.05)</code></td><td>button:hover</td><td>يكبّر الزرار 5%.</td></tr></table>
 <h3>أنهي property؟</h3>
 <div class="drill" data-drill="p1"></div>`,
 example:"margin: auto زي إنك تحط ترابيزة في نص أوضة: بتسيب نفس المسافة من الحيطة اليمين والشمال. والـ transition زي dimmer الإضاءة: النور بيعلى بالتدريج بدل ما يولّع مرة واحدة.",
 mistake:"إنك تكتب margin: auto من غير width. الـ block element بياخد العرض كله (Lab 1)، فمفيش مساحة فاضية يقسمها والتوسيط مش هيبان. لازم width: 300px الأول. وكمان transition بيتحط على الحالة العادية (button) مش على :hover بس.",
 linkback:"الـ margin shorthand بقيمتين (فوق/تحت، يمين/شمال) امتداد للـ shorthand اللي في Lab 2 (جزء 9). و :hover من Lab 2 (جزء 14). و rgba هي RGB + alpha من Lab 2 (جزء 8).",
 q:{text:"إيه اللي بيوسّط .card أفقياً في الصفحة؟",opts:["text-align: center","width: 300px مع margin: 50px auto","border-radius: 15px","padding: 25px"],correct:1,why:".card is centered with width + margin: 50px auto. الـ text-align بيوسّط المحتوى اللي جواه بس."}},

{id:"p3",title:"Example 2 (Medium): Product Cards، الكود والناتج",
 idea:"عنوان \"Our Products\" وتحته 3 كروت متساوية في صف (Laptop و Smart Phone و Headphones). كل كارت: emoji icon، اسم، وصف، سعر في span، وزرار Buy Now. والـ container بتاعهم div.products هو اللي عليه display: flex.",
 body:`${PRE("HTML — index.html",EX2_HTML)}${PRE("CSS — style.css",EX2_CSS)}
 <h3>الناتج (live: الكروت بتنزل لسطر جديد لو العرض صغير)</h3>
 ${LIVE(EX2_HTML,EX2_CSS,560,"Product Cards output")}<figcaption>على الموبايل هتلاقي الكروت تحت بعض: ده flex-wrap شغال.</figcaption></figure>
 <h3>Output in the Browser (من السلايد)</h3>
 <ul><li>Three equal product cards in a row</li>
 <li>Emoji icon, name, description, price, button</li>
 <li>Each card has a border, radius and shadow</li>
 <li>Hovering a card lifts it; the button fades slightly</li></ul>`,
 example:"ده شكل صفحة منتجات أي متجر أونلاين (أمازون، نون): كروت متساوية جنب بعض، وعلى الموبايل بتنزل تحت بعض. نفس الـ HTML، والـ CSS هو اللي بيقرر الترتيب.",
 mistake:"إنك تحط display: flex على كل .product. الـ flex بيتحط على الـ <strong>container</strong> (.products) عشان يرتب العيال اللي جواه. لو حطيته على الكارت هيرتب الـ icon والعنوان والسعر جنب بعض جوه الكارت.",
 linkback:"display كان block و inline و inline-block و none في Lab 2 (جزء 12). هنا قيمة جديدة: flex.",
 q:{text:"في Example 2، display: flex متحط على أنهي element؟",opts:["كل .product","الـ container .products","الـ body","الـ button"],correct:1,why:".products { display: flex; ... }: الـ container بيرتب الكروت اللي جواه في صف."}},

{id:"p4",title:"اللي جديد في Example 2: Flexbox و box-sizing والرفع",
 idea:"display: flex بيحط الكروت في صف. justify-content: center + gap: 20px بيوزعوهم بمسافات متساوية في النص. flex-wrap: wrap بينزّلهم لسطر جديد على الشاشات الصغيرة. box-sizing: border-box بيخلي الـ padding جوه العرض المحدد. و translateY(-8px) بيرفع الكارت في الـ hover.",
 body:`<h3>KEY POINTS (من السلايد)</h3>
 <ul><li><code>display: flex</code> puts the three cards in one row</li>
 <li><code>justify-content: center</code> + <code>gap: 20px</code> space them evenly</li>
 <li><code>flex-wrap: wrap</code> moves cards to the next line on small screens</li>
 <li><code>box-sizing: border-box</code> keeps padding inside the set width</li>
 <li><code>.product:hover</code> lifts a card with <code>translateY(-8px)</code></li></ul>
 <h3>تفاصيل (شرح إضافي)</h3>
 <table><tr><th>Property</th><th>بتعمل إيه</th></tr>
 <tr><td><code>* { box-sizing: border-box; }</code></td><td>الـ <code>*</code> = كل الـ elements. من غير border-box، كارت width 260px + padding 20px من كل ناحية = 300px فعلياً. مع border-box بيفضل 260px والـ padding بيتحسب جواه.</td></tr>
 <tr><td><code>justify-content: center</code></td><td>بيلم الكروت في نص الصف بدل ما تبدأ من الشمال.</td></tr>
 <tr><td><code>gap: 20px</code></td><td>مسافة ثابتة بين الكروت (من غير ما تحط margin لكل واحد).</td></tr>
 <tr><td><code>flex-wrap: wrap</code></td><td>من غيره الكروت هتتزنق في سطر واحد حتى لو الشاشة صغيرة.</td></tr>
 <tr><td><code>transform: translateY(-8px)</code></td><td>بيحرك الكارت 8px لفوق (السالب = فوق).</td></tr>
 <tr><td><code>.product span { display: block; }</code></td><td>الـ span inline بطبيعته؛ هنا بقى block عشان السعر ياخد سطر لوحده ويقبل margin فوق وتحت.</td></tr>
 <tr><td><code>button:hover { opacity: 0.8; }</code></td><td>الزرار يبهت شوية (the button fades slightly).</td></tr></table>
 <h3>أنهي property؟</h3>
 <div class="drill" data-drill="p2"></div>`,
 example:"flex-wrap زي ركاب واقفين في صف عند البوابة: لو الطرقة ضيقة، اللي مش لاقي مكان بيقف في صف تاني وراهم بدل ما يتزنقوا كلهم. و gap زي إنك تقول \"سيبوا متر بين كل واحد\" مرة واحدة للكل.",
 mistake:"افتكار إن translateY(-8px) بينزّل الكارت. في الويب الـ Y بيزيد لتحت، فالسالب = لفوق. وكمان افتكار إن box-sizing بيغيّر شكل الكارت: هو بيغيّر طريقة حساب العرض بس.",
 linkback:"الـ span كان أشهر inline element (Week 3)، و display: block بيقلبه block (Lab 2 جزء 12). والـ opacity من Lab 2 (جزء 14).",
 q:{text:"إيه اللي بيخلي الكروت تنزل لسطر جديد على الشاشات الصغيرة؟",opts:["justify-content: center","gap: 20px","flex-wrap: wrap","box-sizing: border-box"],correct:2,why:"flex-wrap: wrap moves cards to the next line on small screens."}},

{id:"p5",title:"Example 3 (Hard): الموقع الـ Responsive، الهيكل والناتج",
 idea:"موقع Code Academy صفحة واحدة: navbar (header) فيه روابط #home و #courses و #contact، و hero بعنوان \"Learn. Code. Build.\"، وقسم courses فيه 3 كروت، وفورم contact، و footer. وفي الـ head فيه meta viewport عشان الموبايل يعرض الصفحة صح.",
 body:`${PRE("HTML — index.html",EX3_HTML)}
 <ul><li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>: الـ viewport اللي Week 2 قالت إنه controls responsive scaling on mobile screens. من غيره الموبايل بيعرض نسخة desktop مصغّرة والـ media query مش هتشتغل صح.</li>
 <li>الروابط <code>href="#courses"</code> بتنط للـ section اللي عنده <code>id="courses"</code> في نفس الصفحة.</li>
 <li>الهيكل semantic: <code>header</code> و <code>nav</code> و <code>section</code> و <code>footer</code>.</li></ul>
 <h3>الناتج (live، دوس على Courses أو Contact)</h3>
 ${LIVE(EX3_HTML,EX3_CSS,620,"Code Academy responsive website output")}<figcaption>الـ frame ده موقع كامل. على الموبايل هتشوف النسخة الـ mobile (الـ navbar تحت بعض والكروت عمود واحد).</figcaption></figure>
 <h3>Output on Desktop (من السلايد)</h3>
 <ul><li>Dark sticky navbar with Home / Courses / Contact</li>
 <li>Blue gradient hero with "Learn. Code. Build." and a button</li>
 <li>Three course cards in a grid</li>
 <li>Contact form and dark footer below</li></ul>`,
 example:"ده شكل landing page لأي كورس أونلاين أو أكاديمية: شريط فوق ثابت، صورة كبيرة بجملة ترحيب وزرار، الكورسات في كروت، وفورم تواصل في الآخر. موقع كامل من ملفين بس.",
 mistake:"إنك تنسى الـ meta viewport وتستغرب إن الـ @media مش شغالة على الموبايل. الموبايل من غيرها بيتظاهر إن شاشته عريضة (حوالي 980px) فشرط max-width: 700px عمره ما يتحقق.",
 linkback:"href=\"#id\" من Week 2 (جزء 12)، والـ semantic elements من Week 2 (جزء 4)، والفورم من Week 3.",
 q:{text:"لما تدوس على &lt;a href=\"#contact\"&gt;Contact&lt;/a&gt; في الـ navbar، بيحصل إيه؟",opts:["بيفتح صفحة contact.html","بينزل لـ &lt;section id=\"contact\"&gt; في نفس الصفحة","بيبعت الفورم","بيفتح تاب جديد"],correct:1,why:"An href starting with # links to an element with that id on the same page."}},

{id:"p6",title:"الـ Navbar: sticky و flex و smooth scroll",
 idea:"position: sticky مع top: 0 بيخلي الـ navbar يفضل فوق وانت بتعمل scroll، و z-index: 10 بيخليه فوق المحتوى. display: flex مع justify-content: space-between بيحط الاسم في ناحية والروابط في الناحية التانية، و align-items: center بيوسّطهم رأسياً. و scroll-behavior: smooth بيخلي نطة الـ # ناعمة.",
 body:`<pre><code>html {
  scroll-behavior: smooth;
}
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 8%;
  background-color: #222;
}
.navbar a:hover {
  color: #00c6ff;
}</code></pre>
 <table><tr><th>Property</th><th>بتعمل إيه</th></tr>
 <tr><td><code>position: sticky; top: 0;</code></td><td>keeps the navbar at the top while scrolling (من الـ KEY POINTS). بيمشي عادي لحد ما يوصل لـ top: 0 ويثبت.</td></tr>
 <tr><td><code>z-index: 10</code></td><td>(شرح إضافي) ترتيب الطبقات: الرقم الأكبر فوق، فالمحتوى اللي بيعدّي تحت الـ navbar مش بيغطيه.</td></tr>
 <tr><td><code>justify-content: space-between</code></td><td>(شرح إضافي) أول عنصر (h2) على أول الصف، وآخر عنصر (nav) على آخره، والمسافة كلها في النص.</td></tr>
 <tr><td><code>align-items: center</code></td><td>(شرح إضافي) بيوسّط العناصر رأسياً جوه الصف.</td></tr>
 <tr><td><code>padding: 15px 8%</code></td><td>(شرح إضافي) 15px فوق وتحت، و 8% من العرض يمين وشمال (بيتغير مع الشاشة).</td></tr>
 <tr><td><code>scroll-behavior: smooth</code></td><td>animates the # links (من الـ KEY POINTS).</td></tr></table>`,
 example:"sticky زي يافطة اسم المحل اللي فوق الرف في السوبر ماركت وانت ماشي في الطرقة: لما توصل للرف تفضل شايفها فوقك. و space-between زي إنك تحط اللوجو على شمال اللافتة ورقم التليفون على يمينها.",
 mistake:"الخلط بين sticky و fixed. fixed ثابت في الشاشة دايماً من الأول، و sticky بيمشي مع الصفحة لحد ما يوصل لـ top: 0 وبعدين يثبت. ومن غير top: 0 الـ sticky مش هيشتغل.",
 linkback:"sticky و fixed من قيم الـ position في Lab 2 (جزء 13): sticky switches between relative and fixed on scroll.",
 q:{text:"إيه اللي بيخلي الـ navbar يفضل فوق وانت بتعمل scroll؟",opts:["display: flex","position: sticky مع top: 0","justify-content: space-between","scroll-behavior: smooth"],correct:1,why:"position: sticky keeps the navbar at the top while scrolling."}},

{id:"p7",title:"الـ Hero: gradient و flex centering",
 idea:"الـ hero بيوسّط محتواه أفقياً ورأسياً بـ display: flex + align-items: center + justify-content: center، وارتفاعه على الأقل 350px (min-height). والخلفية linear-gradient(135deg, #111, #0077cc) من أسود لأزرق مايل. والزرار inline-block وبيكبر 8% في الـ hover.",
 body:`<pre><code>.hero {
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 40px 20px;
  background: linear-gradient(135deg, #111, #0077cc);
}
.hero h1 {
  font-size: 48px;
  margin-bottom: 10px;
}
.hero-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 22px;
  background-color: white;
  color: #0077cc;
  text-decoration: none;
  border-radius: 8px;
  transition: 0.3s;
}
.hero-btn:hover {
  transform: scale(1.08);
}</code></pre>
 <table><tr><th>Property</th><th>بتعمل إيه</th></tr>
 <tr><td><code>linear-gradient(135deg, #111, #0077cc)</code></td><td>builds the hero background (من الـ KEY POINTS): تدرّج من #111 (أسود) لـ #0077cc (أزرق) بزاوية 135 درجة (مايل).</td></tr>
 <tr><td><code>min-height: 350px</code></td><td>(شرح إضافي) أقل ارتفاع 350px، ويكبر لو المحتوى أكتر.</td></tr>
 <tr><td><code>align-items: center</code> + <code>justify-content: center</code></td><td>(شرح إضافي) مع flex: توسيط رأسي وأفقي مع بعض.</td></tr>
 <tr><td><code>display: inline-block</code> على الـ link</td><td>(شرح إضافي) الـ &lt;a&gt; inline؛ inline-block بيخليه يقبل padding و margin-top كأنه زرار وهو لسه في السطر.</td></tr></table>`,
 example:"الـ hero هو الـ \"واجهة المحل\": أول حاجة بتشوفها في الموقع، جملة كبيرة وزرار واحد واضح \"ادخل\". والـ gradient زي سما المغرب: لونين بيدوبوا في بعض.",
 mistake:"افتكار إن text-align: center لوحده بيوسّط المحتوى رأسياً. text-align أفقي للنص بس. التوسيط الرأسي في الـ hero جاي من display: flex مع align-items: center.",
 linkback:"inline-block من Lab 2 (جزء 12)، و transform: scale و transition من Example 1 (جزء 2).",
 q:{text:"إيه اللي بيعمل خلفية الـ hero المتدرّجة من الأسود للأزرق؟",opts:["background-color: blue","linear-gradient(135deg, #111, #0077cc)","box-shadow","opacity"],correct:1,why:"linear-gradient builds the hero background."}},

{id:"p8",title:"Grid الكورسات: repeat(3, 1fr)",
 idea:"display: grid مع grid-template-columns: repeat(3, 1fr) بيعمل 3 أعمدة متساوية للكروت، و gap: 25px مسافة بينهم. وكل .course بيترفع 8px في الـ hover زي Example 2.",
 body:`<pre><code>.course-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 30px;
}
.course {
  padding: 25px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  transition: 0.3s;
}
.course:hover {
  transform: translateY(-8px);
}</code></pre>
 <ul><li><code>display: grid</code> + <code>repeat(3, 1fr)</code> makes three equal course columns (من الـ KEY POINTS).</li>
 <li>(شرح إضافي) <code>1fr</code> = "حتة واحدة من المساحة الفاضية". <code>repeat(3, 1fr)</code> = <code>1fr 1fr 1fr</code>: 3 أعمدة كل واحد تلت العرض.</li></ul>
 <table><tr><th></th><th>Flexbox (Example 2)</th><th>Grid (Example 3)</th></tr>
 <tr><td>الترتيب</td><td>صف واحد بيلف (wrap)</td><td>أعمدة محددة مسبقاً</td></tr>
 <tr><td>المقاس</td><td>كل كارت width: 260px</td><td>كل عمود 1fr من المساحة</td></tr></table>
 <p>(الجدول ده مقارنة توضيحية مننا بين المثالين.)</p>`,
 example:"repeat(3, 1fr) زي إنك تقسم ترابيزة طويلة على 3 أصحاب بالتساوي: مهما الترابيزة كبرت أو صغرت، كل واحد واخد التلت.",
 mistake:"افتكار إن 1fr = 1 pixel أو 1%. الـ fr = fraction من المساحة المتاحة. وكمان افتكار إن الـ grid هيحط الكروت تحت بعض على الموبايل لوحده: من غير الـ @media (الجزء الأخير) هيفضلوا 3 أعمدة ضيقة جداً.",
 linkback:"Week 3 (جزء 4) قالت إن الـ layout بيتعمل بـ CSS Grid و Flexbox مش tables: ده Grid فعلاً.",
 q:{text:"grid-template-columns: repeat(3, 1fr) بيعمل إيه؟",opts:["3 صفوف متساوية","3 أعمدة متساوية","عمود واحد عرضه 3px","3 كروت تحت بعض"],correct:1,why:"display: grid + repeat(3, 1fr) makes three equal course columns."}},

{id:"p9",title:"فورم الـ Contact والـ Footer",
 idea:"الفورم بيترتب عمودي بـ display: flex + flex-direction: column + gap: 12px، وعرضه أقصاه 500px ومتوسّط بـ margin: auto. والـ inputs والـ textarea عرضهم 100%. والـ footer أسود بنص أبيض في النص.",
 body:`<pre><code>form {
  max-width: 500px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
input, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #aaa;
  border-radius: 7px;
  font-size: 16px;
}
footer {
  padding: 20px;
  text-align: center;
  background-color: #222;
  color: white;
}</code></pre>
 <ul><li><code>form</code> uses <code>flex-direction: column</code> with <code>gap</code> (من الـ KEY POINTS).</li>
 <li>(شرح إضافي) <code>flex-direction: column</code> بيقلب اتجاه الـ flex: العناصر تحت بعض بدل جنب بعض.</li>
 <li>(شرح إضافي) <code>max-width: 500px</code>: على الشاشة الكبيرة الفورم مش هيعدّي 500px، وعلى الموبايل بياخد العرض المتاح.</li>
 <li>(شرح إضافي) <code>input, textarea</code> بالفاصلة: نفس الـ rule للاتنين.</li></ul>`,
 example:"max-width زي مقاس \"لحد\" في الملابس: التيشيرت بيوسع لحد مقاس معين وبعدين يقف. على الموبايل الفورم بياخد عرض الشاشة، وعلى اللابتوب بيقف عند 500px عشان ميبقاش ممطوط.",
 mistake:"افتكار إن flex دايماً بيحط العناصر جنب بعض. الـ default row، بس flex-direction: column بيخليهم تحت بعض، والـ gap لسه شغال بينهم.",
 linkback:"الفورم نفسه (input، textarea، required، placeholder) من Week 3، والـ input, textarea بالفاصلة زي td, th في Lab 2 (جزء 11).",
 q:{text:"إيه اللي بيرتب عناصر الفورم تحت بعض بمسافة ثابتة؟",opts:["display: grid","display: flex + flex-direction: column + gap","float: left","position: sticky"],correct:1,why:"form uses flex-direction: column with gap."}},

{id:"p10",title:"الـ @media query: النسخة الـ Mobile",
 idea:"@media (max-width: 700px) بيطبق قواعد بس لما الشاشة 700px أو أقل: الـ navbar يبقى عمودي، وعنوان الـ hero يصغر لـ 34px، وgrid الكورسات يبقى عمود واحد. نفس الـ HTML، شكلين.",
 body:`<pre><code>${escH(MEDIA_CSS)}</code></pre>
 <ul><li><code>@media (max-width: 700px)</code> stacks the layout for phones (من الـ KEY POINTS).</li></ul>
 <h3>Full Page and Mobile View (من السلايد)</h3>
 <table><tr><th></th><th>Desktop</th><th>Mobile (≤ 700px)</th></tr>
 <tr><td>Navbar</td><td>الاسم شمال والروابط يمين (row)</td><td>Under 700px the navbar stacks vertically</td></tr>
 <tr><td>Hero title</td><td>48px</td><td>Hero title shrinks to 34px</td></tr>
 <tr><td>Course grid</td><td>3 أعمدة</td><td>Course grid becomes one column</td></tr></table>
 <p>(شرح إضافي) القواعد اللي جوه الـ @media مش بتلغي الباقي: بتكتب فوقه بس للخصائص اللي اتذكرت. يعني الـ navbar لسه sticky وأسود على الموبايل، بس اتجاهه بقى column.</p>
 <h3>Desktop ولا Mobile؟</h3>
 <div class="drill" data-drill="resp"></div>`,
 example:"زي محل ليه ترتيب في الأيام العادية وترتيب في العيد: نفس البضاعة (HTML)، بس لما الزحمة (الشاشة الصغيرة) يتغير الترتيب: الرفوف تبقى صف واحد طويل بدل 3. الشرط \"لو الزحمة كذا\" هو الـ @media.",
 mistake:"افتكار إن max-width: 700px معناها \"الشاشات الأكبر من 700\". max-width = \"لحد 700\"، يعني القواعد بتتطبق على 700px وأقل (الموبايل). وكمان إنك تنسى الـ meta viewport (جزء 5) فالموبايل ميدخلش الشرط.",
 linkback:"الـ responsive design ده هو \"variations in display for different devices and screen sizes\" اللي Lab 2 (جزء 4) قالت إن CSS بتعمله.",
 q:{text:"@media (max-width: 700px) { .course-grid { grid-template-columns: 1fr; } } معناها:",opts:["على الشاشات الأكبر من 700px الكورسات عمود واحد","على الشاشات 700px أو أقل الكورسات عمود واحد","الـ grid عرضه 700px","الكورسات 700 عمود"],correct:1,why:"Under 700px ... Course grid becomes one column. max-width = لحد 700."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Example 1 (Easy): Student Card, the code and the output",
 idea:"A white card centred on a light-grey page: a name, a blue job title, a short description and a View Profile button. The HTML is a div.card holding an h1, two p and a button; all the look comes from style.css.",
 body:`${PRE("HTML — index.html",EX1_HTML)}${PRE("CSS — style.css",EX1_CSS)}
 <h3>The output (live; try hovering the button)</h3>
 ${LIVE(EX1_HTML,EX1_CSS,430,"Student Card output")}<figcaption>This is the code above, actually running inside the page.</figcaption></figure>
 <h3>Output in the Browser (from the slide)</h3>
 <ul><li>Centered white card on a light-gray page</li>
 <li>Name, blue job title, short description</li>
 <li>Rounded corners and soft shadow</li>
 <li>"View Profile" button grows and darkens on hover</li></ul>`,
 example:"This is exactly the profile card on any learning platform or LinkedIn: a photo or name, a title in a different colour, two lines of description and a button. Most web cards follow this same recipe.",
 mistake:"Thinking div.card looks like a card by itself. A div has no look (Week 3); everything you see (white, border, corners, shadow) comes from the .card rule in CSS.",
 linkback:"Class selectors (.card, .job) come from Lab 2 (part 7), and the div as a generic container from Week 3 (part 2).",
 q:{text:"In Example 1, where does the blue of \"Computer Science Student\" come from?",opts:["The h1","The rule .job { color: #0077cc; }","The button","The body"],correct:1,why:"&lt;p class=\"job\"&gt; with .job { color: #0077cc; font-weight: bold; }."}},

{id:"p2",title:"New in Example 1: centring, shadow and hover",
 idea:"A fixed width + margin: 50px auto centres the card horizontally. border-radius rounds the corners and box-shadow makes the card look like it's floating. text-align: center centres the content. button:hover applies transform: scale(1.05) with transition: 0.3s, so the button grows smoothly.",
 body:`<h3>KEY POINTS (from the slide)</h3>
 <ul><li><code>.card</code> is centered with <code>width</code> + <code>margin: 50px auto</code></li>
 <li><code>border-radius</code> and <code>box-shadow</code> create the rounded, floating card</li>
 <li><code>text-align: center</code> aligns all content inside the card</li>
 <li><code>button:hover</code> uses <code>transform: scale(1.05)</code> with <code>transition: 0.3s</code></li></ul>
 <h3>What each new property does (extra explanation)</h3>
 <table><tr><th>Property</th><th>On</th><th>What it does</th></tr>
 <tr><td><code>margin: 50px auto</code></td><td>.card</td><td>50px top and bottom, auto left and right: the browser splits the free space equally, centring the card. It needs a fixed width (300px).</td></tr>
 <tr><td><code>border-radius: 15px</code></td><td>.card</td><td>Rounded corners with a 15px radius.</td></tr>
 <tr><td><code>box-shadow: 0 5px 15px rgba(0,0,0,0.2)</code></td><td>.card</td><td>A shadow: 0 horizontal offset, 5px down, 15px blur, black at 20% opacity.</td></tr>
 <tr><td><code>cursor: pointer</code></td><td>button</td><td>The mouse becomes a hand over the button.</td></tr>
 <tr><td><code>transition: 0.3s</code></td><td>button</td><td>Any style change (like hover) happens over 0.3 seconds instead of jumping.</td></tr>
 <tr><td><code>transform: scale(1.05)</code></td><td>button:hover</td><td>Enlarges the button by 5%.</td></tr></table>
 <h3>Which property?</h3>
 <div class="drill" data-drill="p1"></div>`,
 example:"margin: auto is like placing a table in the middle of a room: equal space from the left and right walls. transition is like a light dimmer: the light rises gradually instead of snapping on.",
 mistake:"Writing margin: auto without a width. A block element takes the full width (Lab 1), so there's no free space to split and nothing visibly centres. width: 300px comes first. Also, transition goes on the normal state (button), not only on :hover.",
 linkback:"The two-value margin shorthand (top/bottom, left/right) extends Lab 2's shorthand (part 9). :hover is from Lab 2 (part 14). rgba is RGB + alpha from Lab 2 (part 8).",
 q:{text:"What centres .card horizontally on the page?",opts:["text-align: center","width: 300px with margin: 50px auto","border-radius: 15px","padding: 25px"],correct:1,why:".card is centered with width + margin: 50px auto. text-align only centres the content inside it."}},

{id:"p3",title:"Example 2 (Medium): Product Cards, the code and the output",
 idea:"An \"Our Products\" heading over three equal cards in a row (Laptop, Smart Phone, Headphones). Each card: an emoji icon, a name, a description, a price in a span and a Buy Now button. Their container, div.products, is what gets display: flex.",
 body:`${PRE("HTML — index.html",EX2_HTML)}${PRE("CSS — style.css",EX2_CSS)}
 <h3>The output (live: cards drop to a new line when narrow)</h3>
 ${LIVE(EX2_HTML,EX2_CSS,560,"Product Cards output")}<figcaption>On a phone the cards stack: that's flex-wrap at work.</figcaption></figure>
 <h3>Output in the Browser (from the slide)</h3>
 <ul><li>Three equal product cards in a row</li>
 <li>Emoji icon, name, description, price, button</li>
 <li>Each card has a border, radius and shadow</li>
 <li>Hovering a card lifts it; the button fades slightly</li></ul>`,
 example:"This is any online shop's product page: equal cards side by side, stacking on a phone. Same HTML; the CSS decides the arrangement.",
 mistake:"Putting display: flex on each .product. flex goes on the <strong>container</strong> (.products) to arrange its children. On a card it would line up the icon, title and price side by side inside the card.",
 linkback:"display was block, inline, inline-block and none in Lab 2 (part 12). Here's a new value: flex.",
 q:{text:"In Example 2, which element has display: flex?",opts:["Each .product","The container .products","The body","The button"],correct:1,why:".products { display: flex; … }: the container arranges the cards inside it in a row."}},

{id:"p4",title:"New in Example 2: Flexbox, box-sizing and lifting",
 idea:"display: flex puts the cards in a row. justify-content: center + gap: 20px space them evenly in the middle. flex-wrap: wrap moves them to a new line on small screens. box-sizing: border-box keeps padding inside the set width. translateY(-8px) lifts a card on hover.",
 body:`<h3>KEY POINTS (from the slide)</h3>
 <ul><li><code>display: flex</code> puts the three cards in one row</li>
 <li><code>justify-content: center</code> + <code>gap: 20px</code> space them evenly</li>
 <li><code>flex-wrap: wrap</code> moves cards to the next line on small screens</li>
 <li><code>box-sizing: border-box</code> keeps padding inside the set width</li>
 <li><code>.product:hover</code> lifts a card with <code>translateY(-8px)</code></li></ul>
 <h3>Details (extra explanation)</h3>
 <table><tr><th>Property</th><th>What it does</th></tr>
 <tr><td><code>* { box-sizing: border-box; }</code></td><td><code>*</code> = every element. Without border-box, a 260px card + 20px padding each side is really 300px wide. With border-box it stays 260px and the padding counts inside.</td></tr>
 <tr><td><code>justify-content: center</code></td><td>Gathers the cards in the middle of the row instead of starting at the left.</td></tr>
 <tr><td><code>gap: 20px</code></td><td>A fixed space between cards (without a margin on each).</td></tr>
 <tr><td><code>flex-wrap: wrap</code></td><td>Without it the cards squeeze into one line even on a small screen.</td></tr>
 <tr><td><code>transform: translateY(-8px)</code></td><td>Moves the card 8px up (negative = up).</td></tr>
 <tr><td><code>.product span { display: block; }</code></td><td>span is inline by nature; here it becomes block so the price takes its own line and accepts top and bottom margin.</td></tr>
 <tr><td><code>button:hover { opacity: 0.8; }</code></td><td>The button fades slightly.</td></tr></table>
 <h3>Which property?</h3>
 <div class="drill" data-drill="p2"></div>`,
 example:"flex-wrap is like passengers queuing at a gate: if the corridor is narrow, whoever doesn't fit forms a second row behind instead of everyone squeezing in. gap is like saying \"leave a metre between each person\" once, for everyone.",
 mistake:"Thinking translateY(-8px) moves the card down. On the web Y grows downward, so negative = up. Also thinking box-sizing changes the card's look: it only changes how the width is calculated.",
 linkback:"span was the best-known inline element (Week 3), and display: block turns it into a block (Lab 2 part 12). opacity is from Lab 2 (part 14).",
 q:{text:"What moves the cards to a new line on small screens?",opts:["justify-content: center","gap: 20px","flex-wrap: wrap","box-sizing: border-box"],correct:2,why:"flex-wrap: wrap moves cards to the next line on small screens."}},

{id:"p5",title:"Example 3 (Hard): the responsive website, structure and output",
 idea:"A one-page Code Academy site: a navbar (header) with links to #home, #courses and #contact, a hero saying \"Learn. Code. Build.\", a courses section with three cards, a contact form and a footer. The head has a viewport meta so phones display the page properly.",
 body:`${PRE("HTML — index.html",EX3_HTML)}
 <ul><li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code>: the viewport Week 2 said controls responsive scaling on mobile screens. Without it, a phone shows a shrunken desktop version and the media query won't work properly.</li>
 <li>Links like <code>href="#courses"</code> jump to the section with <code>id="courses"</code> on the same page.</li>
 <li>The structure is semantic: <code>header</code>, <code>nav</code>, <code>section</code> and <code>footer</code>.</li></ul>
 <h3>The output (live; click Courses or Contact)</h3>
 ${LIVE(EX3_HTML,EX3_CSS,620,"Code Academy responsive website output")}<figcaption>This frame is a complete site. On a phone you'll see the mobile version (stacked navbar, one column of cards).</figcaption></figure>
 <h3>Output on Desktop (from the slide)</h3>
 <ul><li>Dark sticky navbar with Home / Courses / Contact</li>
 <li>Blue gradient hero with "Learn. Code. Build." and a button</li>
 <li>Three course cards in a grid</li>
 <li>Contact form and dark footer below</li></ul>`,
 example:"This is the landing page of any online course or academy: a fixed bar on top, a big welcome line with one clear \"enter\" button, the courses as cards and a contact form at the end. A full site from just two files.",
 mistake:"Forgetting the viewport meta and wondering why the @media doesn't work on phones. Without it a phone pretends its screen is wide (about 980px), so max-width: 700px is never met.",
 linkback:"href=\"#id\" from Week 2 (part 12), semantic elements from Week 2 (part 4), and the form from Week 3.",
 q:{text:"What happens when you click &lt;a href=\"#contact\"&gt;Contact&lt;/a&gt; in the navbar?",opts:["It opens contact.html","It scrolls to &lt;section id=\"contact\"&gt; on the same page","It submits the form","It opens a new tab"],correct:1,why:"An href starting with # links to an element with that id on the same page."}},

{id:"p6",title:"The navbar: sticky, flex and smooth scroll",
 idea:"position: sticky with top: 0 keeps the navbar at the top while scrolling, and z-index: 10 keeps it above the content. display: flex with justify-content: space-between puts the name on one side and the links on the other, and align-items: center centres them vertically. scroll-behavior: smooth makes # jumps glide.",
 body:`<pre><code>html {
  scroll-behavior: smooth;
}
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 8%;
  background-color: #222;
}
.navbar a:hover {
  color: #00c6ff;
}</code></pre>
 <table><tr><th>Property</th><th>What it does</th></tr>
 <tr><td><code>position: sticky; top: 0;</code></td><td>Keeps the navbar at the top while scrolling (KEY POINTS). It scrolls normally until it reaches top: 0, then sticks.</td></tr>
 <tr><td><code>z-index: 10</code></td><td>(Extra) Stacking order: higher numbers sit on top, so content scrolling under the navbar doesn't cover it.</td></tr>
 <tr><td><code>justify-content: space-between</code></td><td>(Extra) The first item (h2) at the start of the row, the last (nav) at the end, all the space between.</td></tr>
 <tr><td><code>align-items: center</code></td><td>(Extra) Centres the items vertically in the row.</td></tr>
 <tr><td><code>padding: 15px 8%</code></td><td>(Extra) 15px top and bottom, 8% of the width left and right (changes with the screen).</td></tr>
 <tr><td><code>scroll-behavior: smooth</code></td><td>Animates the # links (KEY POINTS).</td></tr></table>`,
 example:"sticky is like the aisle sign above a supermarket shelf as you walk along: once you reach that shelf, the sign stays above you. space-between is like putting the logo at the left end of a shop sign and the phone number at the right end.",
 mistake:"Confusing sticky and fixed. fixed stays put on screen from the start; sticky scrolls with the page until it reaches top: 0, then sticks. And without top: 0, sticky doesn't work.",
 linkback:"sticky and fixed are position values from Lab 2 (part 13): sticky switches between relative and fixed on scroll.",
 q:{text:"What keeps the navbar at the top while you scroll?",opts:["display: flex","position: sticky with top: 0","justify-content: space-between","scroll-behavior: smooth"],correct:1,why:"position: sticky keeps the navbar at the top while scrolling."}},

{id:"p7",title:"The hero: gradient and flex centring",
 idea:"The hero centres its content horizontally and vertically with display: flex + align-items: center + justify-content: center, and is at least 350px tall (min-height). Its background is linear-gradient(135deg, #111, #0077cc), diagonal from black to blue. The button is inline-block and grows 8% on hover.",
 body:`<pre><code>.hero {
  min-height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  padding: 40px 20px;
  background: linear-gradient(135deg, #111, #0077cc);
}
.hero h1 {
  font-size: 48px;
  margin-bottom: 10px;
}
.hero-btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 22px;
  background-color: white;
  color: #0077cc;
  text-decoration: none;
  border-radius: 8px;
  transition: 0.3s;
}
.hero-btn:hover {
  transform: scale(1.08);
}</code></pre>
 <table><tr><th>Property</th><th>What it does</th></tr>
 <tr><td><code>linear-gradient(135deg, #111, #0077cc)</code></td><td>Builds the hero background (KEY POINTS): a blend from #111 (black) to #0077cc (blue) at 135 degrees (diagonal).</td></tr>
 <tr><td><code>min-height: 350px</code></td><td>(Extra) At least 350px tall, growing if the content needs more.</td></tr>
 <tr><td><code>align-items: center</code> + <code>justify-content: center</code></td><td>(Extra) With flex: vertical and horizontal centring together.</td></tr>
 <tr><td><code>display: inline-block</code> on the link</td><td>(Extra) &lt;a&gt; is inline; inline-block lets it take padding and margin-top like a button while staying in the line.</td></tr></table>`,
 example:"The hero is the shop front: the first thing you see on the site, a big line and one clear \"come in\" button. The gradient is like a sunset sky: two colours melting into each other.",
 mistake:"Thinking text-align: center alone centres the content vertically. text-align is horizontal and for text only. The hero's vertical centring comes from display: flex with align-items: center.",
 linkback:"inline-block is from Lab 2 (part 12); transform: scale and transition from Example 1 (part 2).",
 q:{text:"What creates the hero's black-to-blue gradient background?",opts:["background-color: blue","linear-gradient(135deg, #111, #0077cc)","box-shadow","opacity"],correct:1,why:"linear-gradient builds the hero background."}},

{id:"p8",title:"The courses grid: repeat(3, 1fr)",
 idea:"display: grid with grid-template-columns: repeat(3, 1fr) makes three equal columns for the cards, with gap: 25px between them. Each .course lifts 8px on hover, as in Example 2.",
 body:`<pre><code>.course-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 30px;
}
.course {
  padding: 25px;
  border: 1px solid #ddd;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  transition: 0.3s;
}
.course:hover {
  transform: translateY(-8px);
}</code></pre>
 <ul><li><code>display: grid</code> + <code>repeat(3, 1fr)</code> makes three equal course columns (KEY POINTS).</li>
 <li>(Extra explanation) <code>1fr</code> = "one share of the free space". <code>repeat(3, 1fr)</code> = <code>1fr 1fr 1fr</code>: three columns, each a third of the width.</li></ul>
 <table><tr><th></th><th>Flexbox (Example 2)</th><th>Grid (Example 3)</th></tr>
 <tr><td>Arrangement</td><td>One row that wraps</td><td>Columns defined up front</td></tr>
 <tr><td>Size</td><td>Each card width: 260px</td><td>Each column 1fr of the space</td></tr></table>
 <p>(This table is our own comparison of the two examples.)</p>`,
 example:"repeat(3, 1fr) is like splitting a long table equally between three friends: however big or small the table, each gets a third.",
 mistake:"Thinking 1fr = 1 pixel or 1%. fr = a fraction of the available space. Also thinking the grid stacks the cards on a phone by itself: without the @media (last part) they'd stay three very narrow columns.",
 linkback:"Week 3 (part 4) said layout is done with CSS Grid and Flexbox, not tables: this is Grid in action.",
 q:{text:"What does grid-template-columns: repeat(3, 1fr) do?",opts:["Three equal rows","Three equal columns","One 3px-wide column","Three cards stacked"],correct:1,why:"display: grid + repeat(3, 1fr) makes three equal course columns."}},

{id:"p9",title:"The contact form and the footer",
 idea:"The form stacks vertically with display: flex + flex-direction: column + gap: 12px, is at most 500px wide and centred with margin: auto. Inputs and textarea are 100% wide. The footer is black with centred white text.",
 body:`<pre><code>form {
  max-width: 500px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
input, textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #aaa;
  border-radius: 7px;
  font-size: 16px;
}
footer {
  padding: 20px;
  text-align: center;
  background-color: #222;
  color: white;
}</code></pre>
 <ul><li><code>form</code> uses <code>flex-direction: column</code> with <code>gap</code> (KEY POINTS).</li>
 <li>(Extra explanation) <code>flex-direction: column</code> flips the flex direction: items stack instead of sitting side by side.</li>
 <li>(Extra explanation) <code>max-width: 500px</code>: on a big screen the form never exceeds 500px; on a phone it takes the available width.</li>
 <li>(Extra explanation) <code>input, textarea</code> with a comma: one rule for both.</li></ul>`,
 example:"max-width is like an \"up to\" clothing size: the T-shirt stretches up to a point and stops. On a phone the form takes the screen's width; on a laptop it stops at 500px so it doesn't look stretched.",
 mistake:"Thinking flex always places items side by side. The default is row, but flex-direction: column stacks them, and gap still works between them.",
 linkback:"The form itself (input, textarea, required, placeholder) comes from Week 3, and input, textarea with a comma is like td, th in Lab 2 (part 11).",
 q:{text:"What stacks the form's fields with a fixed gap?",opts:["display: grid","display: flex + flex-direction: column + gap","float: left","position: sticky"],correct:1,why:"form uses flex-direction: column with gap."}},

{id:"p10",title:"The @media query: the mobile version",
 idea:"@media (max-width: 700px) applies rules only when the screen is 700px or narrower: the navbar stacks, the hero title shrinks to 34px, and the courses grid becomes one column. Same HTML, two layouts.",
 body:`<pre><code>${escH(MEDIA_CSS)}</code></pre>
 <ul><li><code>@media (max-width: 700px)</code> stacks the layout for phones (KEY POINTS).</li></ul>
 <h3>Full Page and Mobile View (from the slide)</h3>
 <table><tr><th></th><th>Desktop</th><th>Mobile (≤ 700px)</th></tr>
 <tr><td>Navbar</td><td>Name left, links right (row)</td><td>Under 700px the navbar stacks vertically</td></tr>
 <tr><td>Hero title</td><td>48px</td><td>Hero title shrinks to 34px</td></tr>
 <tr><td>Course grid</td><td>3 columns</td><td>Course grid becomes one column</td></tr></table>
 <p>(Extra explanation) Rules inside the @media don't cancel the rest: they override only the properties they mention. So the navbar is still sticky and black on a phone; only its direction became column.</p>
 <h3>Desktop or mobile?</h3>
 <div class="drill" data-drill="resp"></div>`,
 example:"Like a shop with a normal layout and an Eid layout: the same goods (HTML), but when it's crowded (a small screen) the arrangement changes: the shelves become one long row instead of three. The condition \"if it's this crowded\" is the @media.",
 mistake:"Thinking max-width: 700px means \"screens wider than 700\". max-width = \"up to 700\", so the rules apply at 700px and below (phones). Also forgetting the viewport meta (part 5), so phones never enter the condition.",
 linkback:"This responsive design is the \"variations in display for different devices and screen sizes\" that Lab 2 (part 4) said CSS provides.",
 q:{text:"@media (max-width: 700px) { .course-grid { grid-template-columns: 1fr; } } means:",opts:["On screens wider than 700px the courses are one column","On screens 700px or narrower the courses are one column","The grid is 700px wide","The courses are 700 columns"],correct:1,why:"Under 700px … course grid becomes one column. max-width = up to 700."}}
];

const LECTURE={
key:"web-programming/lab03",
kind:"lab",
title:"Web Programming - Lab 3",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:3,
meta:{
 ar:{title:"مذاكرة Web Programming · Lab 3",
     sub:"HTML &amp; CSS3 Practice Examples: Student Card · Product Cards · Responsive Website · CSC3101 · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'الكود كله مأخوذ حرفياً من سلايدات <span class="en">CSC3101 Lab 3: HTML &amp; CSS3 Practice Examples</span> (ECU)، والناتج اللي في الصفحة هو نفس الكود شغال. الأجزاء المتعلّم عليها "شرح إضافي" مننا.'},
 en:{title:"Web Programming · Lab 3",
     sub:"HTML &amp; CSS3 Practice Examples: Student Card · Product Cards · Responsive Website · CSC3101 · study guide",
     foot:'All code is verbatim from the <span class="en">CSC3101 Lab 3: HTML &amp; CSS3 Practice Examples</span> slides (ECU), and the outputs on this page are that same code running. Parts marked "extra" are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 p1:{choices:[{v:"m",label:"margin: 50px auto"},{v:"r",label:"border-radius"},{v:"s",label:"box-shadow"},{v:"t",label:"transition"},{v:"x",label:"transform: scale"}],
  ar:[
   {t:"الكارت يبقى في نص الصفحة أفقياً",a:"m",why:"width + margin: 50px auto."},
   {t:"زوايا الكارت مدورة",a:"r",why:"border-radius: 15px."},
   {t:"الكارت يبان كأنه طاير بظل خفيف",a:"s",why:"box-shadow: 0 5px 15px rgba(0,0,0,0.2)."},
   {t:"التغيير في الـ hover يحصل بنعومة",a:"t",why:"transition: 0.3s."},
   {t:"الزرار يكبر 5% لما الماوس يعدّي",a:"x",why:"transform: scale(1.05)."}],
  en:[
   {t:"The card sits in the middle of the page horizontally",a:"m",why:"width + margin: 50px auto."},
   {t:"The card's corners are rounded",a:"r",why:"border-radius: 15px."},
   {t:"The card seems to float with a soft shadow",a:"s",why:"box-shadow: 0 5px 15px rgba(0,0,0,0.2)."},
   {t:"The hover change happens smoothly",a:"t",why:"transition: 0.3s."},
   {t:"The button grows 5% when the mouse is over it",a:"x",why:"transform: scale(1.05)."}]},
 p2:{choices:[{v:"flex",label:"display: flex"},{v:"jc",label:"justify-content: center"},{v:"wrap",label:"flex-wrap: wrap"},{v:"bs",label:"box-sizing: border-box"},{v:"ty",label:"translateY(-8px)"}],
  ar:[
   {t:"الكروت التلاتة في صف واحد",a:"flex",why:"display: flex puts the three cards in one row."},
   {t:"الكروت تنزل سطر جديد على الموبايل",a:"wrap",why:"flex-wrap: wrap."},
   {t:"الـ padding يتحسب جوه الـ 260px",a:"bs",why:"box-sizing: border-box keeps padding inside the set width."},
   {t:"الكروت متلمّة في نص الصف",a:"jc",why:"justify-content: center."},
   {t:"الكارت يترفع لفوق في الـ hover",a:"ty",why:".product:hover lifts a card with translateY(-8px)."}],
  en:[
   {t:"The three cards in a single row",a:"flex",why:"display: flex puts the three cards in one row."},
   {t:"Cards drop to a new line on a phone",a:"wrap",why:"flex-wrap: wrap."},
   {t:"Padding counted inside the 260px",a:"bs",why:"box-sizing: border-box keeps padding inside the set width."},
   {t:"The cards gathered in the middle of the row",a:"jc",why:"justify-content: center."},
   {t:"The card rises on hover",a:"ty",why:".product:hover lifts a card with translateY(-8px)."}]},
 resp:{choices:[{v:"D",label:"Desktop"},{v:"M",label:"Mobile (≤ 700px)"}],
  ar:[
   {t:"عنوان الـ hero حجمه 34px",a:"M",why:"Hero title shrinks to 34px."},
   {t:"الكورسات في 3 أعمدة",a:"D",why:"repeat(3, 1fr)."},
   {t:"روابط الـ navbar تحت اسم الموقع",a:"M",why:"the navbar stacks vertically."},
   {t:"الكورسات عمود واحد",a:"M",why:"Course grid becomes one column."},
   {t:"عنوان الـ hero حجمه 48px",a:"D",why:".hero h1 { font-size: 48px; } برّه الـ @media."}],
  en:[
   {t:"The hero title is 34px",a:"M",why:"Hero title shrinks to 34px."},
   {t:"Courses in three columns",a:"D",why:"repeat(3, 1fr)."},
   {t:"Navbar links under the site name",a:"M",why:"The navbar stacks vertically."},
   {t:"Courses in a single column",a:"M",why:"Course grid becomes one column."},
   {t:"The hero title is 48px",a:"D",why:".hero h1 { font-size: 48px; } outside the @media."}]}
},

final:{
ar:[
 {text:"margin: 50px auto على element ليه width ثابت بيعمل إيه؟",opts:["بيخفيه","50px فوق وتحت ويتوسّط أفقياً","بيخليه inline","بيعمل ظل"],correct:1,part:"p2",why:".card is centered with width + margin: 50px auto."},
 {text:"box-shadow: 0 5px 15px rgba(0,0,0,0.2): الـ 15px هي:",opts:["الإزاحة الأفقية","الإزاحة الرأسية","الـ blur","الشفافية"],correct:2,part:"p2",why:"(شرح إضافي) الترتيب: offset-x، offset-y، blur، اللون. والشفافية في rgba (0.2)."},
 {text:"transition: 0.3s بيعمل إيه؟",opts:["بيأخر تحميل الصفحة 0.3 ثانية","بيخلي تغييرات الستايل تحصل تدريجياً على 0.3 ثانية","بيكبّر الزرار","بيلوّن الزرار"],correct:1,part:"p2",why:"button:hover uses transform: scale(1.05) with transition: 0.3s: التغيير بيبقى ناعم."},
 {text:"في Example 2، justify-content: center + gap: 20px بيعملوا إيه؟",opts:["بيخلوا الكروت تحت بعض","space them evenly في نص الصف","بيكبّروا الكروت","بيعملوا ظل"],correct:1,part:"p4",why:"justify-content: center + gap: 20px space them evenly."},
 {text:"box-sizing: border-box معناه:",opts:["الـ border بيختفي","الـ padding بيتحسب جوه الـ width المحدد","الـ box بقى inline","الـ margin بقى صفر"],correct:1,part:"p4",why:"box-sizing: border-box keeps padding inside the set width."},
 {text:"transform: translateY(-8px) بيحرك الكارت:",opts:["8px لتحت","8px لفوق","8px يمين","بيصغّره"],correct:1,part:"p4",why:".product:hover lifts a card: السالب في Y لفوق."},
 {text:"ليه .product span { display: block; }؟",opts:["عشان السعر ياخد سطر لوحده ويقبل margin فوق وتحت","عشان يختفي","عشان يبقى رابط","عشان يبقى جنب العنوان"],correct:0,part:"p4",why:"(شرح إضافي) span inline بطبيعته، و block بيخليه ياخد سطر ويقبل margin: 15px 0."},
 {text:"الـ meta viewport في Example 3 لازم ليه؟",opts:["عشان الـ SEO","عشان الموبايل يعرض الصفحة بعرضه الحقيقي والـ @media تشتغل","عشان الـ gradient","عشان الـ links"],correct:1,part:"p5",why:"viewport: Controls responsive scaling on mobile screens (Week 2)."},
 {text:"position: sticky على الـ navbar بيشتغل صح لازم معاه:",opts:["float: left","top: 0","display: none","opacity: 0"],correct:1,part:"p6",why:".navbar { position: sticky; top: 0; ... }: بيثبت لما يوصل لـ top: 0."},
 {text:"scroll-behavior: smooth على الـ html بيعمل إيه؟",opts:["بيمنع الـ scroll","بيخلي نطة روابط # ناعمة (animated)","بيثبت الـ navbar","بيكبّر الخط"],correct:1,part:"p6",why:"scroll-behavior: smooth animates the # links."},
 {text:"justify-content: space-between في الـ navbar بيعمل إيه؟",opts:["كل العناصر في النص","أول عنصر في البداية وآخر عنصر في النهاية والمسافة بينهم","العناصر تحت بعض","بيخفي الـ nav"],correct:1,part:"p6",why:"(شرح إضافي) h2 على ناحية والـ nav على الناحية التانية."},
 {text:"الـ hero بيوسّط محتواه رأسياً بـ:",opts:["text-align: center لوحده","display: flex + align-items: center","margin-top: 50%","vertical-align: middle"],correct:1,part:"p7",why:".hero { display: flex; align-items: center; justify-content: center; }."},
 {text:"repeat(3, 1fr) يساوي:",opts:["3fr","1fr 1fr 1fr","1fr 3","300px"],correct:1,part:"p8",why:"(شرح إضافي) 3 أعمدة كل واحد 1fr: three equal course columns."},
 {text:"flex-direction: column في الفورم بيعمل إيه؟",opts:["بيحط الحقول جنب بعض","بيحط الحقول تحت بعض","بيخفي الحقول","بيعمل grid"],correct:1,part:"p9",why:"form uses flex-direction: column with gap."},
 {text:"قواعد @media (max-width: 700px) بتتطبق امتى؟",opts:["على الشاشات الأكبر من 700px","على الشاشات 700px أو أقل","دايماً","لما تطبع الصفحة بس"],correct:1,part:"p10",why:"@media (max-width: 700px) stacks the layout for phones: لحد 700."},
 {text:"على الموبايل في Example 3، أنهي واحد مش بيتغير؟",opts:["اتجاه الـ navbar","حجم عنوان الـ hero","عدد أعمدة الكورسات","لون الـ footer"],correct:3,part:"p10",why:"الـ @media فيه navbar و hero h1 و course-grid بس؛ الـ footer زي ما هو."}],
en:[
 {text:"What does margin: 50px auto do on an element with a fixed width?",opts:["Hides it","50px top and bottom and centres it horizontally","Makes it inline","Adds a shadow"],correct:1,part:"p2",why:".card is centered with width + margin: 50px auto."},
 {text:"In box-shadow: 0 5px 15px rgba(0,0,0,0.2), the 15px is the:",opts:["Horizontal offset","Vertical offset","Blur","Opacity"],correct:2,part:"p2",why:"(Extra) The order: offset-x, offset-y, blur, colour. The opacity is in rgba (0.2)."},
 {text:"What does transition: 0.3s do?",opts:["Delays page load by 0.3 seconds","Makes style changes happen gradually over 0.3 seconds","Enlarges the button","Colours the button"],correct:1,part:"p2",why:"button:hover uses transform: scale(1.05) with transition: 0.3s: the change is smooth."},
 {text:"In Example 2, what do justify-content: center + gap: 20px do?",opts:["Stack the cards","Space them evenly in the middle of the row","Enlarge the cards","Add a shadow"],correct:1,part:"p4",why:"justify-content: center + gap: 20px space them evenly."},
 {text:"box-sizing: border-box means:",opts:["The border disappears","Padding is counted inside the set width","The box becomes inline","The margin becomes zero"],correct:1,part:"p4",why:"box-sizing: border-box keeps padding inside the set width."},
 {text:"transform: translateY(-8px) moves the card:",opts:["8px down","8px up","8px right","Smaller"],correct:1,part:"p4",why:".product:hover lifts a card: negative Y is up."},
 {text:"Why .product span { display: block; }?",opts:["So the price takes its own line and accepts top and bottom margin","To hide it","To make it a link","To sit beside the heading"],correct:0,part:"p4",why:"(Extra) span is inline by nature; block makes it take a line and accept margin: 15px 0."},
 {text:"Why does Example 3 need the viewport meta?",opts:["For SEO","So phones display the page at their real width and the @media works","For the gradient","For the links"],correct:1,part:"p5",why:"viewport: controls responsive scaling on mobile screens (Week 2)."},
 {text:"For position: sticky on the navbar to work, it needs:",opts:["float: left","top: 0","display: none","opacity: 0"],correct:1,part:"p6",why:".navbar { position: sticky; top: 0; … }: it sticks on reaching top: 0."},
 {text:"What does scroll-behavior: smooth on html do?",opts:["Prevents scrolling","Animates jumps to # links","Fixes the navbar","Enlarges the font"],correct:1,part:"p6",why:"scroll-behavior: smooth animates the # links."},
 {text:"What does justify-content: space-between do in the navbar?",opts:["Puts everything in the middle","First item at the start, last at the end, space between","Stacks the items","Hides the nav"],correct:1,part:"p6",why:"(Extra) h2 on one side and the nav on the other."},
 {text:"The hero centres its content vertically with:",opts:["text-align: center alone","display: flex + align-items: center","margin-top: 50%","vertical-align: middle"],correct:1,part:"p7",why:".hero { display: flex; align-items: center; justify-content: center; }."},
 {text:"repeat(3, 1fr) is the same as:",opts:["3fr","1fr 1fr 1fr","1fr 3","300px"],correct:1,part:"p8",why:"(Extra) Three columns of 1fr each: three equal course columns."},
 {text:"What does flex-direction: column do on the form?",opts:["Places fields side by side","Stacks the fields","Hides the fields","Makes a grid"],correct:1,part:"p9",why:"form uses flex-direction: column with gap."},
 {text:"When do the rules in @media (max-width: 700px) apply?",opts:["On screens wider than 700px","On screens 700px or narrower","Always","Only when printing"],correct:1,part:"p10",why:"@media (max-width: 700px) stacks the layout for phones: up to 700."},
 {text:"On a phone in Example 3, which of these does NOT change?",opts:["The navbar's direction","The hero title size","The number of course columns","The footer colour"],correct:3,part:"p10",why:"The @media covers only the navbar, hero h1 and course-grid; the footer stays the same."}]
},

keyPoints:{
ar:[
 "Example 1: width + margin: 50px auto للتوسيط، border-radius و box-shadow للكارت الطاير، text-align: center للمحتوى.",
 "transition: 0.3s على الحالة العادية + transform: scale(1.05) في :hover = حركة ناعمة. cursor: pointer للإيد.",
 "Example 2: display: flex على الـ container، justify-content: center + gap للتوزيع، flex-wrap: wrap للموبايل.",
 "* { box-sizing: border-box; } = الـ padding جوه العرض. translateY(-8px) = لفوق. span بـ display: block ياخد سطر.",
 "Example 3: meta viewport ضروري للموبايل. روابط # مع scroll-behavior: smooth.",
 "Navbar: position: sticky; top: 0 + flex + space-between + align-items: center.",
 "Hero: flex centering + linear-gradient(135deg, …). Courses: display: grid + repeat(3, 1fr). Form: flex-direction: column + gap.",
 "@media (max-width: 700px): navbar column، hero 34px، grid عمود واحد. max-width = لحد."],
en:[
 "Example 1: width + margin: 50px auto to centre, border-radius and box-shadow for the floating card, text-align: center for the content.",
 "transition: 0.3s on the normal state + transform: scale(1.05) on :hover = smooth motion. cursor: pointer for the hand.",
 "Example 2: display: flex on the container, justify-content: center + gap to space, flex-wrap: wrap for phones.",
 "* { box-sizing: border-box; } = padding inside the width. translateY(-8px) = up. span with display: block takes a line.",
 "Example 3: the viewport meta is essential on phones. # links with scroll-behavior: smooth.",
 "Navbar: position: sticky; top: 0 + flex + space-between + align-items: center.",
 "Hero: flex centring + linear-gradient(135deg, …). Courses: display: grid + repeat(3, 1fr). Form: flex-direction: column + gap.",
 "@media (max-width: 700px): navbar column, hero 34px, grid one column. max-width = up to."]
},

glossary:[
 ["margin: auto","بيقسم المساحة الفاضية بالتساوي فيتوسّط (مع width ثابت)","Splits free space equally to centre (with a fixed width)"],
 ["border-radius","زوايا مدورة","Rounded corners"],
 ["box-shadow","ظل: إزاحة، blur، لون","A shadow: offset, blur, colour"],
 ["cursor: pointer","الماوس يبقى إيد","The cursor becomes a hand"],
 ["transition","التغيير يحصل تدريجياً على مدة","Changes happen gradually over a duration"],
 ["transform: scale / translateY","تكبير / تحريك رأسي","Scaling / vertical movement"],
 ["display: flex","الـ container بيرتب عياله في صف","The container arranges its children in a row"],
 ["justify-content","توزيع العناصر على المحور الأساسي (center، space-between)","Distributes items on the main axis (center, space-between)"],
 ["align-items","محاذاة العناصر على المحور التاني (center)","Aligns items on the cross axis (center)"],
 ["gap","مسافة ثابتة بين العناصر","A fixed space between items"],
 ["flex-wrap: wrap","العناصر تنزل سطر جديد لو مفيش مكان","Items move to a new line when out of room"],
 ["flex-direction: column","العناصر تحت بعض","Items stacked vertically"],
 ["box-sizing: border-box","الـ padding والـ border جوه الـ width","Padding and border inside the width"],
 ["meta viewport","بيخلي الموبايل يعرض بعرضه الحقيقي","Makes phones render at their real width"],
 ["scroll-behavior: smooth","نطة روابط # ناعمة","Smooth jumps to # links"],
 ["z-index","ترتيب الطبقات (الأكبر فوق)","Stacking order (higher on top)"],
 ["linear-gradient","خلفية متدرّجة بين لونين أو أكتر","A background blending two or more colours"],
 ["min-height / max-width","أقل ارتفاع / أقصى عرض","Minimum height / maximum width"],
 ["display: grid","layout بأعمدة وصفوف","A layout of columns and rows"],
 ["fr","حتة من المساحة المتاحة في الـ grid","A share of the available grid space"],
 ["@media","قواعد بتتطبق بشرط (زي عرض الشاشة)","Rules applied under a condition (like screen width)"]
],

tables:[
 {title:{ar:"الأمثلة التلاتة",en:"The three examples"},head:{ar:["Example","المستوى","الجديد"],en:["Example","Level","New ideas"]},en:[],
  rows:[["Student Card","Easy",{ar:"margin: auto، border-radius، box-shadow، transition، scale",en:"margin: auto, border-radius, box-shadow, transition, scale"}],["Product Cards","Medium",{ar:"flex، justify-content، gap، flex-wrap، box-sizing، translateY",en:"flex, justify-content, gap, flex-wrap, box-sizing, translateY"}],["Responsive Website","Hard",{ar:"sticky، gradient، grid، flex column، @media، viewport",en:"sticky, gradient, grid, flex column, @media, viewport"}]]},
 {title:{ar:"Desktop مقابل Mobile (Example 3)",en:"Desktop vs mobile (Example 3)"},head:{ar:["","Desktop","Mobile ≤ 700px"],en:["","Desktop","Mobile ≤ 700px"]},en:[],
  rows:[["Navbar","row","column"],["Hero h1","48px","34px"],["Course grid","repeat(3, 1fr)","1fr"]]}
]
};
