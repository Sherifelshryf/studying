/* Web & Network Programming (CSC3101) · Week 4 · CSS Fundamentals & Layout
   Source: "Lecture 4/CSC3101_Week04_Lecture.pdf" + "Lecture 4/Week04_Worksheet.pdf" (Google Drive folder). */

/* Live flex rows: each is real CSS, so the picture is exactly what the value does. */
const BOX=(n,h)=>`<span style="display:inline-flex;align-items:center;justify-content:center;width:34px;${h?`height:${h}px;`:""}min-height:22px;border-radius:5px;background:${["#1f2937","#c00000","#2a7a7a"][n-1]};color:#fff;font:600 12px/1 system-ui">${n}</span>`;
const ROW=(css,label,note,hs)=>`<div style="display:grid;grid-template-columns:minmax(110px,30%) 1fr;gap:10px;align-items:center;margin:6px 0">
 <div><code>${label}</code><br><small>${note}</small></div>
 <div style="direction:ltr;display:flex;gap:6px;${css};border:1.5px dashed currentColor;border-radius:6px;padding:4px;min-height:${hs?64:32}px">${BOX(1,hs?hs[0]:0)}${BOX(2,hs?hs[1]:0)}${BOX(3,hs?hs[2]:0)}</div></div>`;
const JC=(t)=>`<figure class="fig" style="text-align:start">
 ${ROW("justify-content:flex-start","flex-start",t[0])}${ROW("justify-content:center","center",t[1])}${ROW("justify-content:flex-end","flex-end",t[2])}${ROW("justify-content:space-between","space-between",t[3])}${ROW("justify-content:space-around","space-around",t[4])}
 <figcaption>${t[5]}</figcaption></figure>`;
const AI=(t)=>`<figure class="fig" style="text-align:start">
 ${ROW("align-items:stretch","stretch",t[0],[0,0,0])}${ROW("align-items:flex-start","flex-start",t[1],[22,40,14])}${ROW("align-items:center","center",t[2],[22,40,14])}${ROW("align-items:flex-end","flex-end",t[3],[22,40,14])}
 <figcaption>${t[4]}</figcaption></figure>`;

const FIG_BOX=(c)=>`<figure class="fig"><svg viewBox="0 0 320 200" width="100%" style="max-width:340px" role="img" aria-label="margin, border, padding, content">
 <g font-family="inherit" font-size="12" fill="currentColor">
  <rect x="6" y="6" width="308" height="188" rx="6" fill="var(--surface-2)" stroke="currentColor" stroke-dasharray="5 4"/><text x="16" y="24">margin 24px</text>
  <rect x="34" y="34" width="252" height="132" rx="4" fill="none" stroke="#c00000" stroke-width="6"/><text x="46" y="54" fill="#c00000">border 2px</text>
  <rect x="44" y="62" width="232" height="96" rx="3" fill="var(--accent-soft)" stroke="none"/><text x="54" y="80">padding 16px</text>
  <rect x="92" y="88" width="136" height="56" rx="4" fill="currentColor" opacity=".85"/><text x="160" y="112" text-anchor="middle" fill="var(--bg,#fff)" style="fill:var(--bg,#fff)">content</text><text x="160" y="130" text-anchor="middle" font-size="10" style="fill:var(--bg,#fff)">text or image</text>
 </g></svg><figcaption>${c}</figcaption></figure>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"الـ CSS إيه، و3 طرق لإضافته",
 idea:"CSS لغة style-sheet بتتحكم الـ HTML بيتعرض إزاي. هي declarative: بتوصف الشكل المطلوب مش الخطوات. و\"Cascading\" هي القواعد اللي بتقرر أنهي style يكسب لو أكتر من rule على نفس الـ element. والطريقة المعتمدة: External stylesheet واحد مربوط من كل صفحة.",
 body:`<h3>Week 4 at a glance</h3>
 <ul><li><strong>Core mental model</strong>: HTML gives structure; CSS chooses presentation. Every element is a box; Flexbox and Grid arrange the boxes.</li>
 <li><strong>Debugging focus</strong>: Inspect computed styles in DevTools; check cascade and box sizing before guessing.</li>
 <li><strong>You will build</strong>: One shared stylesheet for the four-page site: Flexbox nav, wrapping cards, responsive Grid form.</li>
 <li><strong>By the end of the week</strong>: CSS is a system: learn to reason about the cascade and the box before you tweak.</li>
 <li><strong>Watch out</strong>: Overusing IDs, mixing padding and margin, fixed pixel widths, testing one screen only.</li></ul>
 <h3>What Is CSS?</h3>
 <ul><li>CSS (Cascading Style Sheets) is a style-sheet language that controls how HTML elements are presented — on screen, in print, or elsewhere.</li>
 <li>CSS is <strong>neither a programming language nor a markup language</strong> — it is <strong>declarative</strong>: you describe the desired appearance, not the steps to achieve it.</li>
 <li><strong>'Cascading'</strong> refers to the rules that decide which style wins when multiple rules could apply to the same element (specificity, later today).</li>
 <li>Every visual choice you've seen on a real website — color, spacing, layout, fonts — ultimately comes from CSS.</li></ul>
 <h3>Three Ways to Add CSS</h3>
 <table><tr><th>Way</th><th>الحكم عليه في المحاضرة</th></tr>
 <tr><td><strong>Inline</strong>: a <code>style</code> attribute on one element</td><td>Quick, but hard to maintain and impossible to reuse — avoid it except for quick debugging.</td></tr>
 <tr><td><strong>Internal</strong>: a <code>&lt;style&gt;</code> block in <code>&lt;head&gt;</code></td><td>Fine for a single, unique page, but doesn't share across pages.</td></tr>
 <tr><td><strong>External</strong> (recommended): a <code>.css</code> file linked via <code>&lt;link&gt;</code></td><td>What we use for the rest of the course: maintainability and caching benefits — always prefer this.</td></tr></table>`,
 example:"Declarative زي إنك تقول للنجار \"عايز الدولاب أبيض بمقابض دهبي\" من غير ما تقوله يمسك الفرشة إزاي. انت بتوصف النتيجة، والـ browser هو اللي بيعرف يوصلها إزاي.",
 mistake:"افتكار إن CSS لغة برمجة. السلايد: neither a programming language nor a markup language — declarative. مفيش خطوات ولا loops؛ بتوصف الشكل بس.",
 linkback:"الـ 3 طرق شفناهم في Lab 2 (جزء 5). الجديد هنا الحكم: inline للـ debugging بس، و external هو اللي هنستخدمه دايماً.",
 q:{text:"أنهي طريقة لإضافة CSS هي الموصى بيها لموقع حقيقي متعدد الصفحات؟",opts:["Inline style على كل element","&lt;style&gt; داخلي متنسخ في كل صفحة","Stylesheet خارجي واحد مربوط من كل صفحة","كتابة الستايل في الـ browser console"],correct:2,why:"External (recommended): a separate .css file linked from every HTML page via &lt;link&gt;."}},

{id:"p2",title:"الـ Syntax و Element Selectors",
 idea:"الـ rule = selector (إيه اللي هيتستايل) + declaration block بين { }. كل declaration = property : value وبتخلص بـ ;. الـ element selector (زي p) بيطبق على كل الـ elements من النوع ده، وتقدر تجمع كذا selector بفاصلة.",
 body:`<ul><li>A CSS rule has a <strong>selector</strong> (what to style) and a <strong>declaration block</strong> in curly braces.</li>
 <li>Each declaration is a <strong>property : value</strong> pair, ending with a <strong>semicolon</strong>.</li>
 <li>Whitespace and line breaks are flexible — use consistent indentation for readability, exactly like HTML.</li>
 <li>Comments use <code>/* ... */</code> and are ignored by the browser.</li></ul>
 <pre><code>p {
  color: darkslategray;
  font-size: 16px;
}</code></pre>
 <table><tr><th>Part</th><th>في المثال</th><th>Meaning</th></tr>
 <tr><td>Selector</td><td><code>p</code></td><td>what to style</td></tr>
 <tr><td>Property</td><td><code>color</code></td><td>what to change</td></tr>
 <tr><td>Value</td><td><code>darkslategray</code></td><td>how to change it</td></tr>
 <tr><td>Declaration</td><td><code>color: darkslategray;</code></td><td>property: value;</td></tr></table>
 <h3>Element (Type) Selectors</h3>
 <ul><li>The simplest selector: the tag name itself, applying to <strong>every matching element</strong> on the page.</li>
 <li>Useful for broad, consistent defaults — e.g., styling every paragraph or every heading level the same way.</li>
 <li>Because it applies globally to that tag, use it for genuinely universal rules, not one-off exceptions.</li>
 <li>Multiple element selectors can be listed together, separated by commas, to share the same declarations.</li></ul>
 <pre><code>p {
  line-height: 1.6;
}

h1, h2, h3 {
  font-family: Georgia, serif;
}</code></pre>`,
 example:"p { line-height: 1.6; } زي قرار في كتاب مدرسي \"كل الفقرات بمسافة سطر ونص\". بيتطبق على كل فقرة في الكتاب، فمتستخدمهوش لحاجة استثنائية في صفحة واحدة.",
 mistake:"إنك تستخدم element selector لاستثناء: لو عايز فقرة واحدة حمرا وكتبت p { color: red; } كل الفقرات هتبقى حمرا. للاستثناء استخدم class.",
 linkback:"نفس الـ syntax من Lab 2 (جزء 6)، والإضافة: grouping بالفاصلة (h1, h2, h3) وقاعدة امتى تستخدم element selector.",
 q:{text:"في p { color: darkslategray; }، الـ darkslategray اسمها:",opts:["Selector","Property","Value","Declaration block"],correct:2,why:"Value = how to change it. الـ property هي color."}},

{id:"p3",title:"Class و ID Selectors",
 idea:"Class selector بيبدأ بنقطة (.highlight) وينفع على elements كتير، وهو الأكتر استخداماً. ID selector بيبدأ بـ # (#site-header) وبيستهدف element واحد مميز. الـ ID بيتستخدم كمان كـ anchor للـ links و hook للـ JavaScript، فاستخدم الـ classes للستايل.",
 body:`<h3>Class Selectors</h3>
 <ul><li>A class selector starts with a <strong>period</strong>: <code>.highlight</code> targets any element with <code>class="highlight"</code>.</li>
 <li>The same class can be applied to many different elements across a page — <strong>the reusable building block</strong> of CSS.</li>
 <li>An element can carry multiple classes, space-separated: <code>class="card featured"</code>.</li>
 <li>Classes are the selector you'll use most often in real projects — favor them over IDs for styling.</li></ul>
 <pre><code>/* CSS */
.highlight {
  background-color: yellow;
}

&lt;!-- HTML --&gt;
&lt;p class="highlight"&gt;Important note&lt;/p&gt;</code></pre>
 <h3>ID Selectors</h3>
 <ul><li>An ID selector starts with a <strong>hash</strong>: <code>#site-header</code> targets the one element with <code>id="site-header"</code>.</li>
 <li>An id must be <strong>unique</strong> within a page — never reuse the same id twice.</li>
 <li>IDs are also used as anchor targets for in-page links (<code>&lt;a href="#section2"&gt;</code>) and as hooks for JavaScript.</li>
 <li>Because of their <strong>higher specificity</strong> and uniqueness constraint, prefer classes for styling and reserve IDs for unique structural anchors.</li></ul>
 <pre><code>/* CSS */
#site-header {
  background-color: #13233B;
}

&lt;!-- HTML --&gt;
&lt;header id="site-header"&gt;
  ...
&lt;/header&gt;</code></pre>
 <h3>أنهي selector؟</h3>
 <div class="drill" data-drill="sel"></div>`,
 example:"الـ class زي زي المدرسة: طلاب كتير لابسينه وتقدر تقول \"كل اللي لابسين الزي ده يقفوا هنا\". الـ ID زي رقم الجلوس: واحد بس عليه، وبتستخدمه عشان تنادي على طالب بعينه (زي ما الـ JavaScript هتنادي على element).",
 mistake:"Overusing IDs (من الـ Watch out). لو استايلت كل حاجة بـ IDs، الـ specificity بتاعتها عالية فأي class بعدين مش هيقدر يغيّرها، وكمان مش هتقدر تعيد استخدام الستايل. Classes للستايل، و IDs للـ anchors والـ JS.",
 linkback:"الـ id لـ anchor هو href=\"#id\" من Week 2 (جزء 12). والـ class selector من Lab 2 (جزء 7).",
 q:{text:"أنهي selector المفروض تفضّله للستايل اللي بيتكرر؟",opts:["ID selector (#name)","Class selector (.name)","Universal selector (*)","Attribute selector بس"],correct:1,why:"Classes are the selector you'll use most often — favor them over IDs for styling."}},

{id:"p4",title:"الـ Specificity: مين يكسب؟",
 idea:"الـ specificity بتتحسب كـ (ID, class/attribute/pseudo-class, element) وبتتقارن من الشمال لليمين. أي ID بيغلب أي عدد من الـ classes، والـ class بيغلب الـ element، والـ inline بيغلب الكل. ولو تعادلوا بالظبط، الـ rule المكتوب بعدين يكسب.",
 body:`<pre><code>/* CSS */
p { color: black; }
/* score 0-0-1  Element */

.intro { color: navy; }
/* score 0-1-0  Class */

#p main.intro { color: crimson; }
/* score 1-1-1  ID */

&lt;!-- HTML --&gt;
&lt;p id="main" class="intro"&gt;Text&lt;/p&gt;
&lt;!-- crimson wins: 1-1-1 --&gt;</code></pre>
 <div class="box mistake"><strong>ملحوظة مننا</strong>: السلايد كاتب الـ selector التالت <code>#p main.intro</code>، وده غالباً typo. الـ score 1-1-1 (ID + class + element) بيطابق <code>p#main.intro</code>: element <code>p</code> + id <code>main</code> + class <code>intro</code>، وده اللي بيطابق الـ HTML تحته.</div>
 <ul><li>Specificity is scored as <strong>(ID, class/attribute/pseudo-class, element)</strong> — compare left to right, highest wins.</li>
 <li>An ID selector <strong>always outweighs any number of classes</strong>; a class always outweighs a plain element selector. <strong>Inline styles beat them all</strong>.</li>
 <li>When specificity ties exactly, the rule <strong>written later</strong> in the stylesheet wins — source order still matters.</li>
 <li>Avoid overusing IDs and <code>!important</code> in your CSS — both make future overrides painful; prefer classes as styling hooks.</li></ul>
 <h3>مين يكسب؟</h3>
 <div class="drill" data-drill="spec"></div>`,
 example:"زي الرتب في الجيش: لواء واحد (ID) بيغلب أي عدد من الملازمين (classes)، والملازم بيغلب العسكري (element). ولو اتنين بنفس الرتبة اختلفوا، اللي اتكلم آخر هو اللي أمره بيتنفذ (source order).",
 mistake:"إنك تعدّ الـ selectors كأرقام عادية: 11 class مش بيغلبوا ID واحد. الـ score بيتقارن خانة خانة من الشمال: (1,0,0) أكبر من (0,11,0). وكمان افتكار إن الترتيب ملوش لازمة: في التعادل، اللي بعدين يكسب.",
 linkback:"ده معنى كلمة Cascading اللي في اسم CSS (جزء 1): القواعد اللي بتقرر مين يكسب.",
 q:{text:"p { color: black; } و .intro { color: navy; }. الفقرة عليها class=\"intro\" ومن غير id. اللون:",opts:["black لأنها أول rule","navy لأن الـ class (0-1-0) أعلى من الـ element (0-0-1)","مزيج من الاتنين","الـ default"],correct:1,why:"A class always outweighs a plain element selector."}},

{id:"p5",title:"Grouping و Descendant و Pseudo-classes",
 idea:"الفاصلة بتجمع selectors مختلفة لنفس الـ rule (h1, h2). المسافة بتعمل descendant selector: nav a = كل a جوه nav، فتقدر تستايل الـ links في الـ nav غير اللي في النص. والـ pseudo-class بيستهدف حالة: :hover، و :first-child و :last-child لمكان الـ element بين إخواته.",
 body:`<h3>Combining &amp; Grouping Selectors</h3>
 <ul><li><strong>Grouping</strong> with commas applies the same rule to several unrelated selectors at once: <code>h1, h2 { ... }</code>.</li>
 <li>A <strong>descendant selector</strong> (space-separated) targets elements nested inside another: <code>nav a</code> targets every <code>&lt;a&gt;</code> inside a <code>&lt;nav&gt;</code>.</li>
 <li>This lets you scope styles precisely — e.g., styling links differently inside a navigation bar versus inside body text.</li></ul>
 <pre><code>nav a {
  text-decoration: none;
  color: white;
}

.card h2, .card p {
  margin: 0;
}</code></pre>
 <h3>Pseudo-Classes: Styling States</h3>
 <ul><li>A pseudo-class targets an element in a particular state, written as <code>selector:state</code>.</li>
 <li><code>:hover</code> applies while the user's pointer is over the element — commonly used on links and buttons.</li>
 <li><code>:first-child</code> and <code>:last-child</code> target an element's <strong>position among its siblings</strong>.</li></ul>
 <pre><code>a:hover {
  color: crimson;
  text-decoration: underline;
}
p:first-child {
  color: red;
}

&lt;div&gt;
  &lt;p&gt;Ahmed&lt;/p&gt;
  &lt;p&gt;Mohamed&lt;/p&gt;
  &lt;p&gt;Ali&lt;/p&gt;
&lt;/div&gt;</code></pre>
 <p>(شرح إضافي) هنا "Ahmed" بس اللي هيبقى أحمر، لأنه الـ p الأول بين إخواته جوه الـ div.</p>`,
 example:"nav a زي إنك تقول \"الموظفين اللي في قسم الحسابات\" مش \"كل الموظفين\": نفس النوع، بس محصور في مكان. و :first-child زي \"أول واحد في الطابور\".",
 mistake:"الخلط بين nav a (مسافة = a جوه nav) و nav, a (فاصلة = كل nav وكل a). حرف واحد بيغيّر المعنى خالص. وكمان .card h2, .card p محتاج .card مرتين؛ .card h2, p هيطبق على كل p في الصفحة.",
 linkback:":hover و :active من Lab 2 (جزء 14). و td, th بالفاصلة شفناها في Lab 2 (جزء 11).",
 q:{text:"nav a { color: white; } بيطبق على:",opts:["كل nav وكل a في الصفحة","كل &lt;a&gt; موجود جوه &lt;nav&gt;","أول a بس","الـ nav اللي جواه a"],correct:1,why:"A descendant selector (space-separated): nav a targets every &lt;a&gt; inside a &lt;nav&gt;."}},

{id:"p6",title:"الـ Box Model",
 idea:"كل element بيترسم كصندوق من 4 طبقات من جوه لبرّه: content، padding (جوه الـ border)، border (حافة الصندوق)، margin (برّه الـ border). وأغلب أسئلة \"ليه فيه فراغ هنا؟\" بترجع لطبقة من دول. والـ margins بين block elements ممكن تـ collapse.",
 body:`<ul><li>Every HTML element is rendered as a rectangular box made of four layers, from the inside out: <strong>content, padding, border, and margin</strong>.</li>
 <li><strong>Content</strong> is the actual text/image; <strong>padding</strong> is space inside the border; <strong>border</strong> is the box's edge; <strong>margin</strong> is space outside the border, separating it from neighboring elements.</li>
 <li>Understanding this model is essential — most 'why is there a gap here?' questions trace back to one of these four layers.</li>
 <li>We'll use browser DevTools' box-model diagram throughout the term to debug spacing visually.</li></ul>
 ${FIG_BOX("رسمة السلايد: الـ <code>.card</code> اللي في الكود، من جوه لبرّه: content ثم <strong>padding</strong> ثم <strong>border</strong> ثم <strong>margin</strong>.")}
 <h3>Setting Box-Model Properties</h3>
 <ul><li>padding, border, and margin can each be set with one value (all four sides) or shorthand for top/right/bottom/left.</li>
 <li>border needs three parts: <strong>width, style, and color</strong>, e.g. <code>border: 2px solid black;</code>.</li>
 <li>Margins between two block elements can <strong>'collapse'</strong> — the browser sometimes uses the <strong>larger</strong> of two adjacent margins rather than adding them together.</li></ul>
 <pre><code>.card {
  padding: 16px;
  border: 2px solid #ccc;
  margin: 24px 0;
}</code></pre>
 <p>(شرح إضافي) لو فقرة عليها margin-bottom: 30px والفقرة اللي بعدها margin-top: 20px، المسافة بينهم 30px (الأكبر) مش 50px.</p>
 <h3>رتّب الطبقات من جوه لبرّه</h3>
 <div class="drill" data-drill="box"></div>`,
 example:"زي هدية: الهدية نفسها (content)، الفلين اللي حواليها (padding)، الكرتونة (border)، والمسافة بين الكرتونة دي والكرتونة اللي جنبها على الرف (margin).",
 mistake:"Mixing padding and margin (من الـ Watch out). لو عايز مسافة بين النص وحافة الكارت: padding. لو عايز مسافة بين الكارت والكارت اللي جنبه: margin. وكمان توقّع إن margins الـ blocks بتتجمع: ممكن تـ collapse وتاخد الأكبر.",
 linkback:"margin و padding و border من Lab 2 (جزء 9). الجديد: الـ 4 طبقات كنموذج واحد، و margin collapsing.",
 q:{text:"ترتيب طبقات الـ box model من جوه لبرّه:",opts:["Border, Padding, Content, Margin","Content, Padding, Border, Margin","Margin, Border, Padding, Content","Content, Border, Padding, Margin"],correct:1,why:"four layers, from the inside out: content, padding, border, and margin."}},

{id:"p7",title:"box-sizing: border-box",
 idea:"بالـ default الـ width و height بيتطبقوا على الـ content بس، والـ padding والـ border بيتضافوا فوقيهم فالـ element يطلع أكبر من الـ width اللي كتبته. border-box بيخلي الـ width يشمل الـ padding والـ border، فالمقاسات تبقى متوقعة. وبيتحط global في أول الملف.",
 body:`<ul><li>By default, width/height apply <strong>only to the content box</strong> — padding and border are added on top, making the element bigger than the width you set.</li>
 <li><code>box-sizing: border-box</code> changes this: width/height now <strong>include padding and border</strong>, making sizing far more predictable.</li>
 <li>Most real-world stylesheets apply border-box globally at the very top of the file.</li>
 <li>We will add this reset as the very first rule in today's lab stylesheet.</li></ul>
 <pre><code>*, *::before, *::after {
  box-sizing: border-box;
}</code></pre>
 <p>(شرح إضافي) مثال بالأرقام: <code>width: 200px; padding: 16px; border: 2px</code>.</p>
 <table><tr><th></th><th>content-box (default)</th><th>border-box</th></tr>
 <tr><td>العرض الفعلي على الشاشة</td><td>200 + 16×2 + 2×2 = <strong>236px</strong></td><td><strong>200px</strong> (الـ content بيصغر لـ 164px)</td></tr></table>
 <p>(شرح إضافي) <code>*</code> = كل الـ elements، و <code>*::before</code> و <code>*::after</code> = الـ pseudo-elements اللي CSS ممكن تضيفها؛ فالـ rule بيغطي كل حاجة.</p>`,
 example:"زي إنك تطلب برواز \"مقاسه 30 سم\". content-box: الصورة 30 سم والبرواز بيتضاف حواليها فالمقاس النهائي 36. border-box: المقاس النهائي 30 بالبرواز، والصورة بتتظبط جواه. التاني هو اللي بيدخل الحيطة اللي قستها.",
 mistake:"افتكار إن border-box بيشيل الـ borders (اختيار غلط في الـ Worksheet). هو مش بيشيل حاجة؛ بيغيّر طريقة حساب الـ width بس: width/height now include padding and border.",
 linkback:"شفناه في Lab 3 (جزء 4): * { box-sizing: border-box; } خلّى الـ product card يفضل 260px.",
 q:{text:"box-sizing: border-box بيغيّر إيه؟",opts:["بيشيل كل الـ borders","الـ width/height بقوا يشملوا الـ padding والـ border","بيلغي الـ margins","بيخلي الـ elements شفافة"],correct:1,why:"width/height now include padding and border."}},

{id:"p8",title:"نظرة أولى على display",
 idea:"كل element ليه display default: block (سطر جديد وبالعرض كله: div و p و h1–h6)، أو inline (جوه النص ومش بيسمع لـ width/height: span و a و strong)، أو inline-block (جوه السطر بس بيحترم width/height/padding). و Flexbox هو الطريقة الحديثة لصف الصناديق.",
 body:`<ul><li>Every element has a default <code>display</code> value: <strong>block</strong>, <strong>inline</strong>, or <strong>inline-block</strong> (among others).</li>
 <li><strong>block</strong> elements start on a new line and fill available width (recall div, p, h1-h6 from Weeks 2-3).</li>
 <li><strong>inline</strong> elements flow within text and <strong>ignore width/height</strong> (recall span, a, strong).</li>
 <li><strong>inline-block</strong> behaves like inline for flow but <strong>respects width/height/padding</strong> like block — a useful hybrid, but Flexbox (later today) is the modern way to line boxes up.</li></ul>
 <table><tr><th>display</th><th>من السلايد</th></tr>
 <tr><td>block</td><td>new line, full width (&lt;h1&gt;، &lt;p&gt;)</td></tr>
 <tr><td>inline</td><td>flows in text, ignores width/height (Read the &lt;a&gt; docs and &lt;strong&gt; notes.)</td></tr>
 <tr><td>inline-block</td><td>in a line, but respects size (صناديق A و B و C جنب بعض بأحجام مختلفة)</td></tr></table>`,
 example:"لو كتبت span { width: 300px; } ومحصلش حاجة، ده مش bug: الـ inline elements ignore width/height. حوّله inline-block أو block وهيسمع الكلام.",
 mistake:"توقّع إن width و height بيشتغلوا على &lt;a&gt; أو &lt;span&gt; عادي. inline elements ignore width/height. عشان كده Lab 3 حط display: inline-block على الـ hero-btn.",
 linkback:"display: block و inline و inline-block و none من Lab 2 (جزء 12)، والجديد إن inline بيتجاهل width/height.",
 q:{text:"عملت span { width: 200px; height: 50px; } ومفيش أي تغيير. ليه؟",opts:["الـ span مش موجود في HTML5","inline elements بتتجاهل width/height","لازم تكتبهم بالـ %","الـ CSS باظ"],correct:1,why:"inline elements flow within text and ignore width/height."}},

{id:"p9",title:"خصائص الـ Font",
 idea:"font-family: الخط، ودايماً قايمة بدائل آخرها generic family (serif أو sans-serif أو monospace). font-size: px دقيق وثابت، و rem/em نسبي لحجم أساسي. font-weight: التخانة (normal، bold، 400، 700). line-height: المسافة بين السطور، ومهمة جداً للقراءة.",
 body:`<ul><li><code>font-family</code> sets the typeface; always provide a <strong>fallback list ending in a generic family</strong> (serif, sans-serif, monospace) in case the first choice isn't available.</li>
 <li><code>font-size</code> controls text size — <strong>px</strong> gives precise, absolute control; <strong>rem/em</strong> scale relative to a base size.</li>
 <li><code>font-weight</code> controls boldness (normal, bold, or numeric values like 400/700).</li>
 <li><code>line-height</code> controls the vertical spacing between lines of text — a huge factor in readability, often underused by beginners.</li></ul>
 <pre><code>body {
  font-family: "Segoe UI", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

h1 { font-weight: 700; }</code></pre>
 <p>(شرح إضافي) <code>line-height: 1.6</code> من غير وحدة = 1.6 × حجم الخط. و 400 = normal، و 700 = bold. واسم الخط اللي فيه مسافة بيتكتب بين quotes ("Segoe UI").</p>`,
 example:"الـ fallback list زي إنك تقول للمطعم \"عايز كشري، ولو مفيش يبقى فول، ولو مفيش يبقى أي حاجة نباتي\". الـ sans-serif في الآخر هو \"أي حاجة من النوع ده\" عشان عمرك ما تفضل من غير أكل.",
 mistake:"إنك تكتب font-family: \"Segoe UI\"; بس من غير بدائل. على جهاز مفيهوش الخط ده، الـ browser هيرجع للـ default (غالباً serif) والشكل هيتبوظ. القايمة لازم تخلص بـ generic family.",
 linkback:"font-family و font-size و font-weight من Lab 2 (جزء 10). الجديد: line-height و rem/em والـ generic family.",
 q:{text:"ليه font-family بيخلص بـ sans-serif؟",opts:["عشان الخط يبقى أكبر","generic fallback لو الخطوط اللي قبله مش موجودة","عشان الـ SEO","مش ضروري"],correct:1,why:"always provide a fallback list ending in a generic family in case the first choice isn't available."}},

{id:"p10",title:"الألوان، والـ background مقابل opacity",
 idea:"صيغ الألوان: named (crimson)، و Hex (#C00000، الأشهر في المشاريع)، و rgb(192, 0, 0) نفس اللون، و rgba(192, 0, 0, 0.5) بشفافية 50%. وopacity بيبهّت الـ element كله بالنص اللي جواه. عشان تبهّت الخلفية بس والنص يفضل واضح: rgba في background-color.",
 body:`<h3>Color in CSS</h3>
 <table><tr><th>Format</th><th>Example</th><th>Notes</th></tr>
 <tr><td>Named</td><td><code>crimson</code></td><td>Limited palette, very readable</td></tr>
 <tr><td>Hex</td><td><code>#C00000</code></td><td>Most common in real projects</td></tr>
 <tr><td>rgb()</td><td><code>rgb(192, 0, 0)</code></td><td>Same color as the hex example</td></tr>
 <tr><td>rgba()</td><td><code>rgba(192, 0, 0, 0.5)</code></td><td>Adds 50% transparency</td></tr></table>
 <ul><li>Hexadecimal: <code>#RRGGBB</code> (or shorthand <code>#RGB</code>).</li>
 <li><code>rgb(255, 0, 0)</code> is pure red; the 'a' variant adds an <strong>alpha</strong> (transparency) channel from 0 to 1.</li>
 <li>Pick one format and use it <strong>consistently</strong> across a project.</li></ul>
 <h3>Background Color &amp; Opacity</h3>
 <ul><li><code>background-color</code> sets the fill behind an element's <strong>content and padding</strong> (not its margin).</li>
 <li><code>opacity</code> controls the transparency of an <strong>ENTIRE element, including its text and children</strong> — from 0 (invisible) to 1 (fully opaque).</li>
 <li>To make <strong>only the background</strong> translucent while keeping text fully opaque, use <code>rgba()</code>/<code>hsla()</code> on background-color instead of opacity.</li></ul>
 <pre><code>/* Fades everything, text too */
.card { opacity: 0.5; }

/* Fades only the background */
.card {
  background-color: rgba(19, 35, 59, 0.5);
}</code></pre>
 <div style="display:flex;gap:10px;flex-wrap:wrap;direction:ltr;margin:10px 0">
  <div style="flex:1;min-width:140px;padding:10px;border-radius:8px;background:#13233b;color:#fff;opacity:.5">opacity: 0.5 (text fades too)</div>
  <div style="flex:1;min-width:140px;padding:10px;border-radius:8px;background:rgba(19,35,59,.5);color:#fff;font-weight:600">rgba(…, 0.5) (text stays solid)</div></div>
 <h3>opacity ولا rgba؟</h3>
 <div class="drill" data-drill="op"></div>`,
 example:"لو عايز header شفاف فوق صورة والنص يفضل مقروء (ده اللي في الـ lab)، rgba في الخلفية. لو استخدمت opacity، النص نفسه هيبهت ويبقى صعب القراية.",
 mistake:"استخدام opacity عشان تبهّت خلفية كارت. opacity بيبهّت كل حاجة جواه بالنص. ده سؤال Worksheet: fade only the background → background-color with rgba().",
 linkback:"الألوان و opacity من Lab 2 (جزء 8 و 14). الجديد: الفرق بين opacity و rgba في الخلفية، وإن الـ background مش بيغطي الـ margin.",
 q:{text:"عايز تبهّت خلفية element بس والنص يفضل مقروء تماماً. تستخدم:",opts:["opacity","background-color بـ rgba()","visibility","filter: blur()"],correct:1,why:"To make only the background translucent while keeping text fully opaque, use rgba() on background-color instead of opacity."}},

{id:"p11",title:"Flexbox: الـ Container والمحورين",
 idea:"display: flex بيحوّل الـ element لـ flex container، وعياله المباشرين بيبقوا flex items في صف بحجم محتواهم. الـ main axis هو اتجاه الترتيب (أفقي بالـ default، flex-direction: row)، والـ cross axis عمودي عليه. flex-direction: column بيبدّل المحورين.",
 body:`<h3>Introducing Flexbox</h3>
 <ul><li>Turn any element into a <strong>flex container</strong> with <code>display: flex</code> — its <strong>direct children</strong> automatically become flex items.</li>
 <li>Flex items default to <strong>sitting in a row</strong>, sized to their content, without the whitespace quirks of inline-block.</li>
 <li>In this week's lab we build the nav and a card layout with Flexbox.</li></ul>
 <pre><code>nav ul {
  display: flex;
  list-style: none;
  padding: 0;
}

&lt;nav&gt;
  &lt;ul&gt;
    &lt;li&gt;Home&lt;/li&gt;
    &lt;li&gt;About&lt;/li&gt;
    &lt;li&gt;Contact&lt;/li&gt;
  &lt;/ul&gt;
&lt;/nav&gt;</code></pre>
 <p>السلايد بيرسم Before Flexbox: Home و About و Contact تحت بعض (li عادية)، و After Flexbox: التلاتة جنب بعض في صف.</p>
 <h3>The Two Axes of Flexbox</h3>
 <ul><li>The <strong>main axis</strong> runs in the direction items are laid out — horizontal by default (<code>flex-direction: row</code>).</li>
 <li>The <strong>cross axis</strong> runs perpendicular to the main axis — vertical by default.</li>
 <li>Nearly every Flexbox property either aligns things along the main axis or the cross axis — memorizing this mental model makes the rest of Flexbox click into place.</li>
 <li>Switching <code>flex-direction</code> to <code>column</code> swaps which axis is which, but the same properties still apply consistently.</li></ul>
 <pre><code>.container {
  display: flex;
  flex-direction: column;
}</code></pre>
 <table><tr><th></th><th>flex-direction: row (default)</th><th>flex-direction: column</th></tr>
 <tr><td>Main axis</td><td>أفقي →</td><td>رأسي ↓</td></tr>
 <tr><td>Cross axis</td><td>رأسي ↓</td><td>أفقي →</td></tr></table>`,
 example:"الـ main axis زي اتجاه الطابور: الناس واقفة ورا بعض في اتجاه واحد. الـ cross axis هو العرض: الطوال والقصيرين واقفين إزاي بالنسبة لبعض. لو الطابور لف وبقى عمودي، المحورين بيتبدلوا.",
 mistake:"افتكار إن display: flex بيأثر على الأحفاد كلهم. بيأثر على direct children بس. في nav ul { display: flex; } الـ li هي الـ flex items، مش النص اللي جواها.",
 linkback:"Lab 3 (جزء 3 و 4) استخدم display: flex على .products. هنا النموذج الكامل: container و items ومحورين.",
 q:{text:"في flex container بـ flex-direction: column، الـ main axis بقى:",opts:["أفقي","رأسي","مفيش main axis","قطري"],correct:1,why:"Switching flex-direction to column swaps which axis is which: الـ main axis بقى رأسي."}},

{id:"p12",title:"justify-content و align-items",
 idea:"justify-content بيوزّع الـ items على الـ main axis: flex-start (الـ default)، center، flex-end، space-between (مسافات متساوية ومفيش على الأطراف)، space-around (مسافات متساوية حوالين كل item). align-items على الـ cross axis: stretch (الـ default)، flex-start، center، flex-end.",
 body:`<h3>justify-content: Aligning Along the Main Axis</h3>
 ${JC(["packed at the start (default)","centered on the main axis","packed at the end","equal gaps, none at the edges","equal gaps around every item","الصفوف دي CSS حقيقي شغال (نفس رسمة السلايد)."])}
 <pre><code>.container {
  display: flex;
  justify-content: center;
}</code></pre>
 <h3>align-items: Aligning Along the Cross Axis</h3>
 ${AI(["fill the cross axis (default)","top of the cross axis","centered on the cross axis","bottom of the cross axis","الـ container هنا row، فالـ cross axis رأسي. (الصناديق بأطوال مختلفة عشان الفرق يبان.)"])}
 <pre><code>.container {
  display: flex;
  height: 200px;
  align-items: center;
}</code></pre>
 <h3>justify-content ولا align-items؟</h3>
 <div class="drill" data-drill="ax"></div>`,
 example:"justify-content زي ترتيب كراسي في صف في قاعة: كلهم في الأول، ولا في النص، ولا موزعين على طول الصف. align-items زي ارتفاع كل كرسي: كلهم على الأرض (flex-start)، ولا في النص، ولا ممدودين لحد السقف (stretch).",
 mistake:"الخلط بين الاتنين: justify-content = main axis، و align-items = cross axis (سؤال Worksheet). وكمان space-between مش بيسيب مسافة على الأطراف، أما space-around بيسيب.",
 linkback:"justify-content: center و space-between و align-items: center شفناهم في Lab 3 (جزء 6 و 7) في الـ navbar والـ hero.",
 q:{text:"أنهي property بتحاذي الـ flex items على الـ MAIN axis؟",opts:["align-items","justify-content","flex-wrap","grid-template-columns"],correct:1,why:"justify-content: Aligning Along the Main Axis. align-items للـ cross axis."}},

{id:"p13",title:"flex-wrap و gap، و3 patterns جاهزة",
 idea:"بالـ default الـ items بتحاول تفضل في سطر واحد وتنضغط. flex-wrap: wrap بينزّلها سطر جديد. flex-direction: column بيحطها تحت بعض. gap مسافة ثابتة من غير margins. والـ patterns: nav = flex + space-between، cards = flex + wrap + gap، توسيط أي حاجة = flex + justify-content: center + align-items: center.",
 body:`<h3>flex-wrap and flex-direction</h3>
 <ul><li>By default, flex items try to fit on one line, <strong>shrinking if needed</strong> — often not what you want on narrow screens.</li>
 <li><code>flex-wrap: wrap</code> allows items to flow onto multiple lines once they run out of horizontal space.</li>
 <li><code>flex-direction: column</code> stacks items vertically instead of horizontally.</li>
 <li><code>gap</code> adds consistent spacing between flex items, without needing individual margins (and without margin-collapsing headaches).</li></ul>
 <pre><code>.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}</code></pre>
 <h3>Flexbox in Practice: Navigation &amp; Cards</h3>
 <table><tr><th>Pattern</th><th>CSS</th><th>النتيجة</th></tr>
 <tr><td><strong>Navigation bars</strong></td><td><code>display: flex</code> + <code>justify-content: space-between</code></td><td>logo on the left and links on the right</td></tr>
 <tr><td><strong>Card grids</strong></td><td><code>display: flex</code> + <code>flex-wrap: wrap</code> + <code>gap</code></td><td>cards reflow naturally as the window resizes</td></tr>
 <tr><td><strong>Centering anything</strong></td><td><code>display: flex; justify-content: center; align-items: center;</code></td><td>the most reliable way to center content both ways</td></tr></table>
 <h3>أنهي pattern؟</h3>
 <div class="drill" data-drill="pat"></div>`,
 example:"pattern التوسيط ده تقريباً في كل موقع: شاشة \"جاري التحميل\" في نص الصفحة، أو زرار في نص كارت. 3 أسطر CSS وخلاص، بدل حيل قديمة كتير.",
 mistake:"إنك تستخدم text-align: center عشان توسّط صندوق رأسياً وأفقياً. text-align للنص بس وأفقي بس. التوسيط في الاتجاهين: display: flex + justify-content: center + align-items: center (سؤال Worksheet).",
 linkback:"الـ 3 patterns اتطبقوا في Lab 3: الـ navbar (space-between)، والـ product cards (wrap + gap)، والـ hero (center + center).",
 q:{text:"أنهي مجموعة بتوسّط item أفقياً ورأسياً جوه flex container؟",opts:["text-align: center","display: flex; justify-content: center; align-items: center","float: center","margin: center"],correct:1,why:"Centering anything: display: flex; justify-content: center; align-items: center;"}},

{id:"p14",title:"CSS Grid و الـ fr Unit",
 idea:"display: grid بيعمل grid container تحدد فيه الصفوف والأعمدة صراحةً. grid-template-columns بيحدد عدد ومقاس الأعمدة. fr بيقسم المساحة المتبقية بالنسبة: 1fr 1fr 1fr = 3 أعمدة متساوية، و 200px 1fr = sidebar ثابت ومحتوى مرن. و repeat(3, 1fr) = 1fr 1fr 1fr.",
 body:`<h3>Introducing CSS Grid</h3>
 <ul><li><code>display: grid</code> turns an element into a grid container, letting you define <strong>both rows and columns</strong> explicitly.</li>
 <li><code>grid-template-columns</code> defines the number and size of columns — this is where Grid earns its two-dimensional power.</li>
 <li>Grid excels at <strong>whole-page layouts</strong> (header, sidebar, main content, footer) where Flexbox would require awkward nesting.</li>
 <li>Flexbox and Grid are <strong>not competitors</strong> — professional stylesheets use both.</li></ul>
 <pre><code>.page-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 20px;
}</code></pre>
 <h3>The fr Unit and grid-gap</h3>
 <ul><li><strong>fr</strong> (fraction unit) divides <strong>remaining space</strong> proportionally — <code>1fr 1fr 1fr</code> creates three equal-width columns.</li>
 <li>Mixing units is common: <code>200px 1fr</code> gives a fixed-width sidebar and a flexible main content column.</li>
 <li><code>gap</code> (formerly <code>grid-gap</code>) adds consistent spacing between rows and columns, just like in Flexbox.</li>
 <li><code>repeat()</code> avoids repetitive typing: <code>repeat(3, 1fr)</code> is identical to <code>1fr 1fr 1fr</code>.</li></ul>
 <pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}</code></pre>
 <p>(شرح إضافي) <code>1fr 2fr</code> = عمودين، التاني ضعف الأول (تلت وتلتين من المساحة).</p>`,
 example:"200px 1fr زي مكتب: الدرج اللي على الجنب مقاسه ثابت (200px) مهما المكتب كان كبير، وسطح الشغل بياخد الباقي كله (1fr).",
 mistake:"افتكار إن fr نسبة من العرض الكلي زي %. fr بيقسم المساحة <strong>المتبقية</strong> بعد الأعمدة الثابتة. في 200px 1fr، الـ 1fr = العرض الكلي ناقص 200px ناقص الـ gap.",
 linkback:"repeat(3, 1fr) هو نفس course-grid في Lab 3 (جزء 8)، وده الـ Grid اللي Week 3 قالت إنه البديل الصح للـ tables في الـ layout.",
 q:{text:"أنهي وحدة في CSS Grid بتقسم المساحة المتبقية بالنسبة بين الأعمدة؟",opts:["px","%","fr","em"],correct:2,why:"fr (fraction unit) divides remaining space proportionally."}},

{id:"p15",title:"Flexbox ولا Grid؟",
 idea:"Flexbox = 1D: صف واحد أو عمود واحد (nav، أزرار، صف كروت)، والمقاس حسب المحتوى، وأسهل للمبتدئين. Grid = 2D: صفوف وأعمدة مع بعض (layout الصفحة، dashboards، معارض صور)، بتحدد الـ grid الأول، وتحكم أكتر في المكان.",
 body:`<table><tr><th>Flexbox (1D)</th><th>Grid (2D)</th></tr>
 <tr><td>Best for a single row or column</td><td>Best when you need rows AND columns together</td></tr>
 <tr><td>Navigation bars, button groups, card rows</td><td>Whole-page layouts, dashboards, image galleries</td></tr>
 <tr><td>Content-driven sizing</td><td>Layout-driven sizing (you define the grid first)</td></tr>
 <tr><td>Simpler mental model for beginners</td><td>More explicit control over placement</td></tr></table>
 <h3>Flexbox ولا Grid؟</h3>
 <div class="drill" data-drill="fg"></div>`,
 example:"Flexbox زي رص كتب على رف واحد: بتصفها جنب بعض وكل كتاب بمقاسه. Grid زي مكتبة كاملة برفوف وأعمدة متقسمة من الأول، وبتحط كل كتاب في خانته.",
 mistake:"افتكار إن لازم تختار واحد للموقع كله. Flexbox and Grid are not competitors: Lab 3 استخدم grid للكورسات و flex للـ navbar والفورم في نفس الصفحة.",
 linkback:"الجدولين ده بيلخّص جزء 11–14.",
 q:{text:"Flexbox أنسب وصف ليه:",opts:["layout ثنائي الأبعاد (صفوف وأعمدة مع بعض)","layout أحادي البعد (صف واحد أو عمود واحد)","animations","validation للفورم"],correct:1,why:"Flexbox (1D): Best for a single row or column."}},

{id:"p16",title:"الـ Responsive Design والـ Viewport Meta Tag",
 idea:"Responsive = موقع واحد بيتكيّف مع أي شاشة. Mobile-first: اكتب الـ base styles للشاشة الصغيرة وزوّد للكبيرة بـ media queries. ومن غير meta viewport الموبايل بيرسم الصفحة بعرض desktop وهمي ويصغّرها، فالنص يبقى صغير والـ CSS ملوش لازمة.",
 body:`<h3>What Is Responsive Design?</h3>
 <ul><li><strong>Responsive design</strong> means a single site adapts its layout to fit any screen size — phone, tablet, laptop, or large desktop monitor.</li>
 <li><strong>Mobile-first</strong> is the recommended approach: write your base styles for small screens, then progressively add complexity for larger screens using media queries.</li>
 <li>This matches how most real-world traffic arrives today — mobile devices are the majority for many kinds of sites.</li>
 <li>Everything we've styled so far is 'responsive by accident' at best — now we make it responsive on purpose.</li></ul>
 <p>السلايد بيرسم 3 شاشات (phone و tablet و desktop) بنفس المربعات متربة بشكل مختلف: <strong>One site, reorganized for each screen.</strong> Start with the phone layout, then add for larger screens.</p>
 <h3>The Viewport Meta Tag</h3>
 <ul><li>Without this tag, mobile browsers render pages at a <strong>fake 'desktop' width and then zoom out</strong> — making text tiny and your careful CSS useless on phones.</li>
 <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> tells the browser to use the device's <strong>actual width</strong> and a <strong>1:1 initial zoom</strong>.</li>
 <li>This single line is one of the most common real-world web development bugs.</li>
 <li>Add it to the <code>&lt;head&gt;</code> of every page, before any other responsive work matters.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport"
        content="width=device-width, initial-scale=1.0"&gt;
&lt;/head&gt;</code></pre>`,
 example:"من غير viewport زي إنك تبص على جورنال كامل من خلال خرم مفتاح: الصفحة كلها موجودة بس صغيرة جداً ولازم تعمل zoom. مع viewport الجورنال بيتطبع بمقاس الموبايل من الأول.",
 mistake:"\"الـ CSS فيه media queries للموبايل، يبقى مش محتاج viewport\". من غيره الموبايل بيتظاهر إن عرضه حوالي 980px، فشرط الموبايل عمره ما يتحقق والصفحة تتعرض مصغّرة (سؤال 6 في الـ Worksheet).",
 linkback:"الـ viewport كان واحد من الـ void elements في Week 2 (جزء 3)، واتحط فعلاً في Lab 3 (جزء 5).",
 q:{text:"أنهي meta tag لازم عشان الـ responsive design يشتغل صح على الموبايل؟",opts:["&lt;meta charset=\"UTF-8\"&gt;","&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;","&lt;meta name=\"description\" content=\"...\"&gt;","&lt;meta name=\"robots\" content=\"index\"&gt;"],correct:1,why:"tells the browser to use the device's actual width and a 1:1 initial zoom."}},

{id:"p17",title:"Media Queries و Responsive Images",
 idea:"الـ media query بيلف rules في شرط، ومش بتتطبق غير لو الشرط صح. @media (min-width: 600px) = 600px أو أكتر. Mobile-first: الـ base للموبايل، و min-width بتحسّن للشاشات الأكبر. والصور: max-width: 100% و height: auto عشان متعدّيش عرض الشاشة وتحافظ على النسبة.",
 body:`<h3>Media Queries: Syntax</h3>
 <ul><li>A media query wraps CSS rules in a <strong>condition</strong> — those rules only apply when the condition is true.</li>
 <li><code>@media (min-width: 600px) { ... }</code> applies its rules only when the viewport is <strong>at least 600px</strong> wide.</li>
 <li>Mobile-first means base (unconditional) styles target the smallest screens, and <strong>min-width</strong> queries progressively enhance the layout for larger ones.</li>
 <li>Media queries can also target max-width, orientation, and other device characteristics, though min-width is the most common for mobile-first work.</li></ul>
 <pre><code>/* base: mobile */
.card-grid {
  display: flex;
  flex-direction: column;
}

/* tablets and up */
@media (min-width: 600px) {
  .card-grid {
    flex-direction: row;
    flex-wrap: wrap;
  }
}</code></pre>
 <table><tr><th></th><th>min-width: 600px</th><th>max-width: 600px</th></tr>
 <tr><td>بيتطبق على</td><td>600px <strong>وأكبر</strong></td><td>600px <strong>وأصغر</strong></td></tr>
 <tr><td>بيتستخدم في</td><td>mobile-first (base = موبايل)</td><td>desktop-first (زي Lab 3)</td></tr></table>
 <p>(الجدول مقارنة مننا.)</p>
 <h3>Responsive Images</h3>
 <ul><li><code>max-width: 100%</code> on images prevents them from overflowing their container on small screens — a simple but essential rule.</li>
 <li><code>height: auto</code> alongside it preserves the image's <strong>aspect ratio</strong> as its width adjusts.</li>
 <li>This alone fixes the most common mobile bug: an image that's wider than the phone screen, breaking the whole layout.</li></ul>
 <pre><code>img {
  max-width: 100%;
  height: auto;
}</code></pre>
 <h3>min-width ولا max-width؟</h3>
 <div class="drill" data-drill="mq"></div>`,
 example:"Mobile-first زي إنك تحزم شنطة سفر صغيرة الأول بالحاجات الأساسية، وبعدين لو العربية كبيرة تزوّد شنطة تانية. أسهل من إنك تحزم شنطة ضخمة وبعدين تحاول تشيل منها عشان تدخل الطيارة.",
 mistake:"الخلط بين min-width و max-width: min-width: 900px = 900 أو أكتر (سؤال Worksheet). وكمان افتكار إن Lab 3 (max-width: 700px) غلط: هو desktop-first، والمحاضرة بتنصح بـ mobile-first و min-width.",
 linkback:"Lab 3 (جزء 10) استخدم @media (max-width: 700px)؛ هنا الطريقة المعكوسة الموصى بيها: base للموبايل و min-width.",
 q:{text:"أنهي media query بتطبق القواعد بس لما الـ viewport يكون 900px أو أعرض؟",opts:["@media (max-width: 900px)","@media (min-width: 900px)","@media (width: 900)","@media (orientation: 900px)"],correct:1,why:"@media (min-width: X) applies its rules only when the viewport is at least X wide."}},

{id:"p18",title:"الـ Worksheet: أسئلة الـ Short-Answer",
 idea:"الجزء B من Worksheet الأسبوع الرابع فيه 6 أسئلة مقالية. الإجابات النموذجية تحت مبنية على المحاضرة.",
 body:`<p>إجابات مقترحة منّا (مش من السلايدات)، اكتبها بأسلوبك.</p>
 <h3>1. الـ box model وطبقاته من جوه لبرّه</h3>
 <p>كل element بيترسم كصندوق مستطيل من 4 طبقات: <strong>content</strong> (النص أو الصورة)، ثم <strong>padding</strong> (مسافة جوه الـ border حوالين المحتوى)، ثم <strong>border</strong> (حافة الصندوق)، ثم <strong>margin</strong> (مسافة برّه الـ border بتفصله عن اللي جنبه).</p>
 <h3>2. border-box بيحل إيه، وليه global؟</h3>
 <p>بالـ default الـ width بيتطبق على الـ content بس، فالـ padding والـ border بيكبّروا الـ element عن المقاس اللي كتبته. border-box بيخلي الـ width يشمل الـ padding والـ border فالمقاس متوقع. وبيتحط global في أول الملف (<code>*, *::before, *::after</code>) عشان كل الـ elements تتحسب بنفس الطريقة ومتفتكرش تحطه على كل واحد.</p>
 <h3>3. p { color: black; } و .intro { color: navy; } والفقرة class="intro"</h3>
 <p><strong>navy</strong> يكسب. score الـ .intro هو 0-1-0 و score الـ p هو 0-0-1، والمقارنة من الشمال لليمين: الـ class أعلى من الـ element، فالترتيب في الملف مش هيفرق هنا.</p>
 <h3>4. الـ main axis والـ cross axis</h3>
 <p>الـ main axis هو اتجاه ترتيب الـ items (أفقي بالـ default مع flex-direction: row)، والـ cross axis عمودي عليه (رأسي بالـ default). justify-content بيشتغل على الـ main و align-items على الـ cross. flex-direction: column بيبدّلهم: الـ main يبقى رأسي والـ cross أفقي.</p>
 <h3>5. ليه mobile-first؟</h3>
 <p>لأن أغلب الزيارات من الموبايل، والبداية بالأبسط (عمود واحد) وبعدين التحسين للشاشات الأكبر بـ min-width أسهل وأنضف من إنك تكتب layout معقد للـ desktop وتكتب overrides كتير تفكّه للموبايل.</p>
 <h3>6. إيه اللي هيبوظ على الموبايل من غير الـ viewport؟</h3>
 <p>الموبايل هيرسم الصفحة بعرض desktop وهمي (حوالي 980px) ويصغّرها عشان تدخل الشاشة: النص يبقى صغير جداً ولازم zoom. والـ media queries بتاعة الموبايل مش هتشتغل لأن الـ browser فاكر إن العرض كبير، فالـ CSS اللي اتعمل للموبايل يبقى ملوش لازمة.</p>`,
 example:"في سؤال 3، الإجابة الكاملة: اللون (navy) + السبب بالـ scores (0-1-0 مقابل 0-0-1). لو كتبت \"navy عشان class\" بس هتاخد جزء من الدرجة.",
 mistake:"في سؤال 3 تقول \"navy لأنها مكتوبة بعدين\". الـ source order بيفرق بس لو الـ specificity متساوية بالظبط، وهنا مش متساوية.",
 linkback:"1 ← جزء 6، 2 ← جزء 7، 3 ← جزء 4، 4 ← جزء 11، 5 ← جزء 16 و 17، 6 ← جزء 16.",
 q:{text:"في سؤال 3، ليه .intro يكسب على p؟",opts:["لأنه مكتوب بعدين في الملف","لأن score الـ class (0-1-0) أعلى من الـ element (0-0-1)","لأن navy لون أغمق","لأن الـ class أطول"],correct:1,why:"A class always outweighs a plain element selector. الـ source order بيفرق بس في التعادل."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"What CSS is, and three ways to add it",
 idea:"CSS is a style-sheet language controlling how HTML is presented. It's declarative: you describe the desired look, not the steps. \"Cascading\" is the set of rules deciding which style wins when several rules target the same element. The recommended way: one external stylesheet linked from every page.",
 body:`<h3>Week 4 at a glance</h3>
 <ul><li><strong>Core mental model</strong>: HTML gives structure; CSS chooses presentation. Every element is a box; Flexbox and Grid arrange the boxes.</li>
 <li><strong>Debugging focus</strong>: inspect computed styles in DevTools; check cascade and box sizing before guessing.</li>
 <li><strong>You will build</strong>: one shared stylesheet for the four-page site: Flexbox nav, wrapping cards, responsive Grid form.</li>
 <li><strong>By the end of the week</strong>: CSS is a system: learn to reason about the cascade and the box before you tweak.</li>
 <li><strong>Watch out</strong>: overusing IDs, mixing padding and margin, fixed pixel widths, testing one screen only.</li></ul>
 <h3>What Is CSS?</h3>
 <ul><li>CSS (Cascading Style Sheets) is a style-sheet language that controls how HTML elements are presented — on screen, in print, or elsewhere.</li>
 <li>CSS is <strong>neither a programming language nor a markup language</strong> — it is <strong>declarative</strong>: you describe the desired appearance, not the steps to achieve it.</li>
 <li><strong>'Cascading'</strong> refers to the rules that decide which style wins when multiple rules could apply to the same element (specificity, later today).</li>
 <li>Every visual choice you've seen on a real website — color, spacing, layout, fonts — ultimately comes from CSS.</li></ul>
 <h3>Three Ways to Add CSS</h3>
 <table><tr><th>Way</th><th>The lecture's verdict</th></tr>
 <tr><td><strong>Inline</strong>: a <code>style</code> attribute on one element</td><td>Quick, but hard to maintain and impossible to reuse — avoid it except for quick debugging.</td></tr>
 <tr><td><strong>Internal</strong>: a <code>&lt;style&gt;</code> block in <code>&lt;head&gt;</code></td><td>Fine for a single, unique page, but doesn't share across pages.</td></tr>
 <tr><td><strong>External</strong> (recommended): a <code>.css</code> file linked via <code>&lt;link&gt;</code></td><td>What we use for the rest of the course: maintainability and caching benefits — always prefer this.</td></tr></table>`,
 example:"Declarative is like telling a carpenter \"I want a white wardrobe with gold handles\" without telling them how to hold the brush. You describe the result; the browser works out how to get there.",
 mistake:"Thinking CSS is a programming language. The slide: neither a programming language nor a markup language — declarative. No steps or loops; you only describe the look.",
 linkback:"The three ways were in Lab 2 (part 5). New here is the verdict: inline for debugging only, external for everything from now on.",
 q:{text:"Which way of adding CSS is recommended for a real multi-page site?",opts:["Inline style on every element","An internal &lt;style&gt; copied into every page","One external stylesheet linked from every page","Writing styles in the browser console"],correct:2,why:"External (recommended): a separate .css file linked from every HTML page via &lt;link&gt;."}},

{id:"p2",title:"Syntax and element selectors",
 idea:"A rule = a selector (what to style) + a declaration block in { }. Each declaration = property : value, ending with ;. An element selector (like p) applies to every element of that type, and several can be grouped with commas.",
 body:`<ul><li>A CSS rule has a <strong>selector</strong> (what to style) and a <strong>declaration block</strong> in curly braces.</li>
 <li>Each declaration is a <strong>property : value</strong> pair, ending with a <strong>semicolon</strong>.</li>
 <li>Whitespace and line breaks are flexible — use consistent indentation for readability, exactly like HTML.</li>
 <li>Comments use <code>/* ... */</code> and are ignored by the browser.</li></ul>
 <pre><code>p {
  color: darkslategray;
  font-size: 16px;
}</code></pre>
 <table><tr><th>Part</th><th>In the example</th><th>Meaning</th></tr>
 <tr><td>Selector</td><td><code>p</code></td><td>what to style</td></tr>
 <tr><td>Property</td><td><code>color</code></td><td>what to change</td></tr>
 <tr><td>Value</td><td><code>darkslategray</code></td><td>how to change it</td></tr>
 <tr><td>Declaration</td><td><code>color: darkslategray;</code></td><td>property: value;</td></tr></table>
 <h3>Element (Type) Selectors</h3>
 <ul><li>The simplest selector: the tag name itself, applying to <strong>every matching element</strong> on the page.</li>
 <li>Useful for broad, consistent defaults — e.g., styling every paragraph or every heading level the same way.</li>
 <li>Because it applies globally to that tag, use it for genuinely universal rules, not one-off exceptions.</li>
 <li>Multiple element selectors can be listed together, separated by commas, to share the same declarations.</li></ul>
 <pre><code>p {
  line-height: 1.6;
}

h1, h2, h3 {
  font-family: Georgia, serif;
}</code></pre>`,
 example:"p { line-height: 1.6; } is like a textbook rule \"every paragraph at 1.5 line spacing\". It applies to every paragraph in the book, so don't use it for a one-off on a single page.",
 mistake:"Using an element selector for an exception: want one paragraph red and write p { color: red; }, and every paragraph turns red. For exceptions, use a class.",
 linkback:"The same syntax as Lab 2 (part 6), plus grouping with commas (h1, h2, h3) and the rule for when to use an element selector.",
 q:{text:"In p { color: darkslategray; }, darkslategray is the:",opts:["Selector","Property","Value","Declaration block"],correct:2,why:"Value = how to change it. The property is color."}},

{id:"p3",title:"Class and ID selectors",
 idea:"A class selector starts with a dot (.highlight) and can apply to many elements; it's the most used. An ID selector starts with # (#site-header) and targets one unique element. IDs also serve as link anchors and JavaScript hooks, so use classes for styling.",
 body:`<h3>Class Selectors</h3>
 <ul><li>A class selector starts with a <strong>period</strong>: <code>.highlight</code> targets any element with <code>class="highlight"</code>.</li>
 <li>The same class can be applied to many different elements across a page — <strong>the reusable building block</strong> of CSS.</li>
 <li>An element can carry multiple classes, space-separated: <code>class="card featured"</code>.</li>
 <li>Classes are the selector you'll use most often in real projects — favor them over IDs for styling.</li></ul>
 <pre><code>/* CSS */
.highlight {
  background-color: yellow;
}

&lt;!-- HTML --&gt;
&lt;p class="highlight"&gt;Important note&lt;/p&gt;</code></pre>
 <h3>ID Selectors</h3>
 <ul><li>An ID selector starts with a <strong>hash</strong>: <code>#site-header</code> targets the one element with <code>id="site-header"</code>.</li>
 <li>An id must be <strong>unique</strong> within a page — never reuse the same id twice.</li>
 <li>IDs are also used as anchor targets for in-page links (<code>&lt;a href="#section2"&gt;</code>) and as hooks for JavaScript.</li>
 <li>Because of their <strong>higher specificity</strong> and uniqueness constraint, prefer classes for styling and reserve IDs for unique structural anchors.</li></ul>
 <pre><code>/* CSS */
#site-header {
  background-color: #13233B;
}

&lt;!-- HTML --&gt;
&lt;header id="site-header"&gt;
  ...
&lt;/header&gt;</code></pre>
 <h3>Which selector?</h3>
 <div class="drill" data-drill="sel"></div>`,
 example:"A class is like a school uniform: many students wear it, and you can say \"everyone in this uniform line up here\". An ID is like an exam seat number: only one student has it, and you use it to call that specific student (as JavaScript will call an element).",
 mistake:"Overusing IDs (from the Watch out). Style everything with IDs and their high specificity means no class can override them later, and nothing is reusable. Classes for styling; IDs for anchors and JS.",
 linkback:"An id as an anchor is href=\"#id\" from Week 2 (part 12). The class selector is from Lab 2 (part 7).",
 q:{text:"Which selector should you generally prefer for reusable styling?",opts:["ID selector (#name)","Class selector (.name)","Universal selector (*)","Attribute selector only"],correct:1,why:"Classes are the selector you'll use most often — favor them over IDs for styling."}},

{id:"p4",title:"Specificity: which rule wins?",
 idea:"Specificity is scored as (ID, class/attribute/pseudo-class, element) and compared left to right. Any ID beats any number of classes, a class beats an element, and inline beats them all. On an exact tie, the rule written later wins.",
 body:`<pre><code>/* CSS */
p { color: black; }
/* score 0-0-1  Element */

.intro { color: navy; }
/* score 0-1-0  Class */

#p main.intro { color: crimson; }
/* score 1-1-1  ID */

&lt;!-- HTML --&gt;
&lt;p id="main" class="intro"&gt;Text&lt;/p&gt;
&lt;!-- crimson wins: 1-1-1 --&gt;</code></pre>
 <div class="box mistake"><strong>Our note</strong>: the slide writes the third selector as <code>#p main.intro</code>, most likely a typo. A score of 1-1-1 (ID + class + element) matches <code>p#main.intro</code>: element <code>p</code> + id <code>main</code> + class <code>intro</code>, which is what the HTML below it matches.</div>
 <ul><li>Specificity is scored as <strong>(ID, class/attribute/pseudo-class, element)</strong> — compare left to right, highest wins.</li>
 <li>An ID selector <strong>always outweighs any number of classes</strong>; a class always outweighs a plain element selector. <strong>Inline styles beat them all</strong>.</li>
 <li>When specificity ties exactly, the rule <strong>written later</strong> in the stylesheet wins — source order still matters.</li>
 <li>Avoid overusing IDs and <code>!important</code> in your CSS — both make future overrides painful; prefer classes as styling hooks.</li></ul>
 <h3>Who wins?</h3>
 <div class="drill" data-drill="spec"></div>`,
 example:"Like military rank: one general (ID) outranks any number of lieutenants (classes), and a lieutenant outranks a private (element). If two of equal rank disagree, whoever spoke last is obeyed (source order).",
 mistake:"Adding selectors up like ordinary numbers: eleven classes don't beat one ID. The score is compared column by column from the left: (1,0,0) beats (0,11,0). And thinking order never matters: on a tie, the later rule wins.",
 linkback:"This is the meaning of \"Cascading\" in CSS's name (part 1): the rules deciding who wins.",
 q:{text:"p { color: black; } and .intro { color: navy; }. The paragraph has class=\"intro\" and no id. Its colour:",opts:["black, because it's the first rule","navy, because a class (0-1-0) beats an element (0-0-1)","A blend of both","The default"],correct:1,why:"A class always outweighs a plain element selector."}},

{id:"p5",title:"Grouping, descendants and pseudo-classes",
 idea:"A comma groups different selectors under one rule (h1, h2). A space makes a descendant selector: nav a = every a inside nav, so nav links can be styled differently from body links. A pseudo-class targets a state: :hover, and :first-child / :last-child for an element's position among its siblings.",
 body:`<h3>Combining &amp; Grouping Selectors</h3>
 <ul><li><strong>Grouping</strong> with commas applies the same rule to several unrelated selectors at once: <code>h1, h2 { ... }</code>.</li>
 <li>A <strong>descendant selector</strong> (space-separated) targets elements nested inside another: <code>nav a</code> targets every <code>&lt;a&gt;</code> inside a <code>&lt;nav&gt;</code>.</li>
 <li>This lets you scope styles precisely — e.g., styling links differently inside a navigation bar versus inside body text.</li></ul>
 <pre><code>nav a {
  text-decoration: none;
  color: white;
}

.card h2, .card p {
  margin: 0;
}</code></pre>
 <h3>Pseudo-Classes: Styling States</h3>
 <ul><li>A pseudo-class targets an element in a particular state, written as <code>selector:state</code>.</li>
 <li><code>:hover</code> applies while the user's pointer is over the element — commonly used on links and buttons.</li>
 <li><code>:first-child</code> and <code>:last-child</code> target an element's <strong>position among its siblings</strong>.</li></ul>
 <pre><code>a:hover {
  color: crimson;
  text-decoration: underline;
}
p:first-child {
  color: red;
}

&lt;div&gt;
  &lt;p&gt;Ahmed&lt;/p&gt;
  &lt;p&gt;Mohamed&lt;/p&gt;
  &lt;p&gt;Ali&lt;/p&gt;
&lt;/div&gt;</code></pre>
 <p>(Extra explanation) Here only "Ahmed" turns red, because it's the first p among its siblings in the div.</p>`,
 example:"nav a is like saying \"the staff in the accounts department\" rather than \"all staff\": the same kind, limited to one place. :first-child is like \"the first person in the queue\".",
 mistake:"Confusing nav a (space = a inside nav) with nav, a (comma = every nav and every a). One character changes everything. Also, .card h2, .card p needs .card twice; .card h2, p would hit every p on the page.",
 linkback:":hover and :active come from Lab 2 (part 14). td, th with a comma appeared in Lab 2 (part 11).",
 q:{text:"nav a { color: white; } applies to:",opts:["Every nav and every a on the page","Every &lt;a&gt; inside a &lt;nav&gt;","Only the first a","The nav that contains an a"],correct:1,why:"A descendant selector (space-separated): nav a targets every &lt;a&gt; inside a &lt;nav&gt;."}},

{id:"p6",title:"The box model",
 idea:"Every element is drawn as a box of four layers from the inside out: content, padding (inside the border), border (the box's edge), margin (outside the border). Most \"why is there a gap here?\" questions trace back to one of them. Margins between block elements can collapse.",
 body:`<ul><li>Every HTML element is rendered as a rectangular box made of four layers, from the inside out: <strong>content, padding, border, and margin</strong>.</li>
 <li><strong>Content</strong> is the actual text/image; <strong>padding</strong> is space inside the border; <strong>border</strong> is the box's edge; <strong>margin</strong> is space outside the border, separating it from neighboring elements.</li>
 <li>Understanding this model is essential — most 'why is there a gap here?' questions trace back to one of these four layers.</li>
 <li>We'll use browser DevTools' box-model diagram throughout the term to debug spacing visually.</li></ul>
 ${FIG_BOX("The slide's figure: .card from the code: content + <strong>padding</strong> + <strong>border</strong> + <strong>margin</strong>, from the inside out.")}
 <h3>Setting Box-Model Properties</h3>
 <ul><li>padding, border, and margin can each be set with one value (all four sides) or shorthand for top/right/bottom/left.</li>
 <li>border needs three parts: <strong>width, style, and color</strong>, e.g. <code>border: 2px solid black;</code>.</li>
 <li>Margins between two block elements can <strong>'collapse'</strong> — the browser sometimes uses the <strong>larger</strong> of two adjacent margins rather than adding them together.</li></ul>
 <pre><code>.card {
  padding: 16px;
  border: 2px solid #ccc;
  margin: 24px 0;
}</code></pre>
 <p>(Extra explanation) If one paragraph has margin-bottom: 30px and the next has margin-top: 20px, the gap between them is 30px (the larger), not 50px.</p>
 <h3>Order the layers, inside out</h3>
 <div class="drill" data-drill="box"></div>`,
 example:"Like a gift: the gift itself (content), the foam around it (padding), the box (border), and the space between that box and the next one on the shelf (margin).",
 mistake:"Mixing padding and margin (from the Watch out). For space between the text and the card's edge: padding. For space between one card and the next: margin. And expecting block margins to add up: they may collapse to the larger.",
 linkback:"margin, padding and border are from Lab 2 (part 9). New: the four layers as one model, and margin collapsing.",
 q:{text:"The box model's layers from innermost to outermost:",opts:["Border, Padding, Content, Margin","Content, Padding, Border, Margin","Margin, Border, Padding, Content","Content, Border, Padding, Margin"],correct:1,why:"Four layers, from the inside out: content, padding, border, and margin."}},

{id:"p7",title:"box-sizing: border-box",
 idea:"By default width and height apply to the content only, and padding and border are added on top, so the element ends up bigger than the width you wrote. border-box makes width include padding and border, so sizes are predictable. It's set globally at the top of the file.",
 body:`<ul><li>By default, width/height apply <strong>only to the content box</strong> — padding and border are added on top, making the element bigger than the width you set.</li>
 <li><code>box-sizing: border-box</code> changes this: width/height now <strong>include padding and border</strong>, making sizing far more predictable.</li>
 <li>Most real-world stylesheets apply border-box globally at the very top of the file.</li>
 <li>We will add this reset as the very first rule in today's lab stylesheet.</li></ul>
 <pre><code>*, *::before, *::after {
  box-sizing: border-box;
}</code></pre>
 <p>(Extra explanation) A worked example: <code>width: 200px; padding: 16px; border: 2px</code>.</p>
 <table><tr><th></th><th>content-box (default)</th><th>border-box</th></tr>
 <tr><td>Actual width on screen</td><td>200 + 16×2 + 2×2 = <strong>236px</strong></td><td><strong>200px</strong> (the content shrinks to 164px)</td></tr></table>
 <p>(Extra explanation) <code>*</code> = every element, and <code>*::before</code> and <code>*::after</code> = the pseudo-elements CSS can add; so the rule covers everything.</p>`,
 example:"Like ordering a \"30 cm\" frame. content-box: the picture is 30 cm and the frame is added around it, so the final size is 36. border-box: the final size is 30 including the frame, and the picture fits inside. Only the second fits the wall space you measured.",
 mistake:"Thinking border-box removes borders (a wrong worksheet option). It removes nothing; it only changes how width is calculated: width/height now include padding and border.",
 linkback:"We saw it in Lab 3 (part 4): * { box-sizing: border-box; } kept the product card at 260px.",
 q:{text:"What does box-sizing: border-box change?",opts:["It removes all borders","width/height now include padding and border","It disables margins","It makes elements transparent"],correct:1,why:"width/height now include padding and border."}},

{id:"p8",title:"A first look at display",
 idea:"Every element has a default display: block (new line, full width: div, p, h1–h6), inline (in the text, ignores width/height: span, a, strong) or inline-block (in the line but respects width/height/padding). Flexbox is the modern way to line boxes up.",
 body:`<ul><li>Every element has a default <code>display</code> value: <strong>block</strong>, <strong>inline</strong>, or <strong>inline-block</strong> (among others).</li>
 <li><strong>block</strong> elements start on a new line and fill available width (recall div, p, h1-h6 from Weeks 2-3).</li>
 <li><strong>inline</strong> elements flow within text and <strong>ignore width/height</strong> (recall span, a, strong).</li>
 <li><strong>inline-block</strong> behaves like inline for flow but <strong>respects width/height/padding</strong> like block — a useful hybrid, but Flexbox (later today) is the modern way to line boxes up.</li></ul>
 <table><tr><th>display</th><th>From the slide</th></tr>
 <tr><td>block</td><td>new line, full width (&lt;h1&gt;, &lt;p&gt;)</td></tr>
 <tr><td>inline</td><td>flows in text, ignores width/height (Read the &lt;a&gt; docs and &lt;strong&gt; notes.)</td></tr>
 <tr><td>inline-block</td><td>in a line, but respects size (boxes A, B and C side by side at different sizes)</td></tr></table>`,
 example:"Write span { width: 300px; } and nothing happens? Not a bug: inline elements ignore width/height. Make it inline-block or block and it listens.",
 mistake:"Expecting width and height to work on a plain &lt;a&gt; or &lt;span&gt;. Inline elements ignore width/height. That's why Lab 3 gave the hero-btn display: inline-block.",
 linkback:"display: block, inline, inline-block and none are from Lab 2 (part 12); new is that inline ignores width/height.",
 q:{text:"You wrote span { width: 200px; height: 50px; } and nothing changed. Why?",opts:["span doesn't exist in HTML5","Inline elements ignore width/height","You must use %","The CSS is broken"],correct:1,why:"Inline elements flow within text and ignore width/height."}},

{id:"p9",title:"Font properties",
 idea:"font-family: the typeface, always with a fallback list ending in a generic family (serif, sans-serif or monospace). font-size: px is precise and absolute; rem/em are relative to a base size. font-weight: boldness (normal, bold, 400, 700). line-height: spacing between lines, a big factor in readability.",
 body:`<ul><li><code>font-family</code> sets the typeface; always provide a <strong>fallback list ending in a generic family</strong> (serif, sans-serif, monospace) in case the first choice isn't available.</li>
 <li><code>font-size</code> controls text size — <strong>px</strong> gives precise, absolute control; <strong>rem/em</strong> scale relative to a base size.</li>
 <li><code>font-weight</code> controls boldness (normal, bold, or numeric values like 400/700).</li>
 <li><code>line-height</code> controls the vertical spacing between lines of text — a huge factor in readability, often underused by beginners.</li></ul>
 <pre><code>body {
  font-family: "Segoe UI", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

h1 { font-weight: 700; }</code></pre>
 <p>(Extra explanation) <code>line-height: 1.6</code> without a unit = 1.6 × the font size. 400 = normal and 700 = bold. A font name containing a space goes in quotes ("Segoe UI").</p>`,
 example:"A fallback list is like telling a restaurant \"koshary; if there isn't any, ful; if not, anything vegetarian\". The final sans-serif is \"anything of that kind\", so you're never left with nothing.",
 mistake:"Writing font-family: \"Segoe UI\"; alone with no fallbacks. On a device without that font the browser falls back to its default (often serif) and the look breaks. The list must end with a generic family.",
 linkback:"font-family, font-size and font-weight are from Lab 2 (part 10). New: line-height, rem/em, and the generic family.",
 q:{text:"Why does a font-family list end with sans-serif?",opts:["To make the text bigger","A generic fallback if the fonts before it aren't available","For SEO","It isn't necessary"],correct:1,why:"Always provide a fallback list ending in a generic family in case the first choice isn't available."}},

{id:"p10",title:"Colours, and background vs opacity",
 idea:"Colour formats: named (crimson), hex (#C00000, the most common in projects), rgb(192, 0, 0) (the same colour), and rgba(192, 0, 0, 0.5) with 50% transparency. opacity fades the whole element including its text. To fade only the background and keep the text solid, use rgba in background-color.",
 body:`<h3>Color in CSS</h3>
 <table><tr><th>Format</th><th>Example</th><th>Notes</th></tr>
 <tr><td>Named</td><td><code>crimson</code></td><td>Limited palette, very readable</td></tr>
 <tr><td>Hex</td><td><code>#C00000</code></td><td>Most common in real projects</td></tr>
 <tr><td>rgb()</td><td><code>rgb(192, 0, 0)</code></td><td>Same color as the hex example</td></tr>
 <tr><td>rgba()</td><td><code>rgba(192, 0, 0, 0.5)</code></td><td>Adds 50% transparency</td></tr></table>
 <ul><li>Hexadecimal: <code>#RRGGBB</code> (or shorthand <code>#RGB</code>).</li>
 <li><code>rgb(255, 0, 0)</code> is pure red; the 'a' variant adds an <strong>alpha</strong> (transparency) channel from 0 to 1.</li>
 <li>Pick one format and use it <strong>consistently</strong> across a project.</li></ul>
 <h3>Background Color &amp; Opacity</h3>
 <ul><li><code>background-color</code> sets the fill behind an element's <strong>content and padding</strong> (not its margin).</li>
 <li><code>opacity</code> controls the transparency of an <strong>ENTIRE element, including its text and children</strong> — from 0 (invisible) to 1 (fully opaque).</li>
 <li>To make <strong>only the background</strong> translucent while keeping text fully opaque, use <code>rgba()</code>/<code>hsla()</code> on background-color instead of opacity.</li></ul>
 <pre><code>/* Fades everything, text too */
.card { opacity: 0.5; }

/* Fades only the background */
.card {
  background-color: rgba(19, 35, 59, 0.5);
}</code></pre>
 <div style="display:flex;gap:10px;flex-wrap:wrap;direction:ltr;margin:10px 0">
  <div style="flex:1;min-width:140px;padding:10px;border-radius:8px;background:#13233b;color:#fff;opacity:.5">opacity: 0.5 (text fades too)</div>
  <div style="flex:1;min-width:140px;padding:10px;border-radius:8px;background:rgba(19,35,59,.5);color:#fff;font-weight:600">rgba(…, 0.5) (text stays solid)</div></div>
 <h3>opacity or rgba?</h3>
 <div class="drill" data-drill="op"></div>`,
 example:"For a translucent header over a photo whose text stays readable (as in the lab), use rgba on the background. With opacity, the text itself fades and becomes hard to read.",
 mistake:"Using opacity to fade a card's background. opacity fades everything inside, text included. Worksheet question: fade only the background → background-color with rgba().",
 linkback:"Colours and opacity are from Lab 2 (parts 8 and 14). New: the difference between opacity and an rgba background, and that the background doesn't cover the margin.",
 q:{text:"You want to fade only an element's background, keeping its text fully readable. You use:",opts:["opacity","background-color with rgba()","visibility","filter: blur()"],correct:1,why:"To make only the background translucent while keeping text fully opaque, use rgba() on background-color instead of opacity."}},

{id:"p11",title:"Flexbox: the container and the two axes",
 idea:"display: flex turns an element into a flex container, and its direct children become flex items sitting in a row at their content size. The main axis is the layout direction (horizontal by default, flex-direction: row); the cross axis is perpendicular. flex-direction: column swaps them.",
 body:`<h3>Introducing Flexbox</h3>
 <ul><li>Turn any element into a <strong>flex container</strong> with <code>display: flex</code> — its <strong>direct children</strong> automatically become flex items.</li>
 <li>Flex items default to <strong>sitting in a row</strong>, sized to their content, without the whitespace quirks of inline-block.</li>
 <li>In this week's lab we build the nav and a card layout with Flexbox.</li></ul>
 <pre><code>nav ul {
  display: flex;
  list-style: none;
  padding: 0;
}

&lt;nav&gt;
  &lt;ul&gt;
    &lt;li&gt;Home&lt;/li&gt;
    &lt;li&gt;About&lt;/li&gt;
    &lt;li&gt;Contact&lt;/li&gt;
  &lt;/ul&gt;
&lt;/nav&gt;</code></pre>
 <p>The slide shows Before Flexbox: Home, About and Contact stacked (ordinary li), and After Flexbox: all three side by side in a row.</p>
 <h3>The Two Axes of Flexbox</h3>
 <ul><li>The <strong>main axis</strong> runs in the direction items are laid out — horizontal by default (<code>flex-direction: row</code>).</li>
 <li>The <strong>cross axis</strong> runs perpendicular to the main axis — vertical by default.</li>
 <li>Nearly every Flexbox property either aligns things along the main axis or the cross axis — memorizing this mental model makes the rest of Flexbox click into place.</li>
 <li>Switching <code>flex-direction</code> to <code>column</code> swaps which axis is which, but the same properties still apply consistently.</li></ul>
 <pre><code>.container {
  display: flex;
  flex-direction: column;
}</code></pre>
 <table><tr><th></th><th>flex-direction: row (default)</th><th>flex-direction: column</th></tr>
 <tr><td>Main axis</td><td>horizontal →</td><td>vertical ↓</td></tr>
 <tr><td>Cross axis</td><td>vertical ↓</td><td>horizontal →</td></tr></table>`,
 example:"The main axis is the direction of a queue: people one behind another. The cross axis is across it: how tall and short people stand relative to each other. If the queue turns to run vertically, the two axes swap.",
 mistake:"Thinking display: flex affects all descendants. It affects direct children only. In nav ul { display: flex; } the li are the flex items, not the text inside them.",
 linkback:"Lab 3 (parts 3 and 4) used display: flex on .products. Here's the full model: container, items and two axes.",
 q:{text:"In a flex container with flex-direction: column, the main axis is:",opts:["Horizontal","Vertical","There is no main axis","Diagonal"],correct:1,why:"Switching flex-direction to column swaps which axis is which: the main axis becomes vertical."}},

{id:"p12",title:"justify-content and align-items",
 idea:"justify-content distributes items along the main axis: flex-start (default), center, flex-end, space-between (equal gaps, none at the edges), space-around (equal gaps around each item). align-items works on the cross axis: stretch (default), flex-start, center, flex-end.",
 body:`<h3>justify-content: Aligning Along the Main Axis</h3>
 ${JC(["packed at the start (default)","centered on the main axis","packed at the end","equal gaps, none at the edges","equal gaps around every item","These rows are real, working CSS (the same picture as the slide)."])}
 <pre><code>.container {
  display: flex;
  justify-content: center;
}</code></pre>
 <h3>align-items: Aligning Along the Cross Axis</h3>
 ${AI(["fill the cross axis (default)","top of the cross axis","centered on the cross axis","bottom of the cross axis","Shown for a row container: the cross axis is vertical. (Boxes have different heights so the difference shows.)"])}
 <pre><code>.container {
  display: flex;
  height: 200px;
  align-items: center;
}</code></pre>
 <h3>justify-content or align-items?</h3>
 <div class="drill" data-drill="ax"></div>`,
 example:"justify-content is like arranging chairs along a row in a hall: all at the start, in the middle, or spread along the row. align-items is like each chair's height position: all on the floor (flex-start), in the middle, or stretched to the ceiling (stretch).",
 mistake:"Confusing the two: justify-content = main axis, align-items = cross axis (a worksheet question). And space-between leaves no gap at the edges, while space-around does.",
 linkback:"justify-content: center and space-between and align-items: center appeared in Lab 3 (parts 6 and 7) in the navbar and the hero.",
 q:{text:"Which property aligns flex items along the MAIN axis?",opts:["align-items","justify-content","flex-wrap","grid-template-columns"],correct:1,why:"justify-content: aligning along the main axis. align-items is the cross axis."}},

{id:"p13",title:"flex-wrap and gap, and three ready-made patterns",
 idea:"By default items try to stay on one line and shrink. flex-wrap: wrap moves them to new lines. flex-direction: column stacks them. gap gives fixed spacing without margins. Patterns: nav = flex + space-between; cards = flex + wrap + gap; centring anything = flex + justify-content: center + align-items: center.",
 body:`<h3>flex-wrap and flex-direction</h3>
 <ul><li>By default, flex items try to fit on one line, <strong>shrinking if needed</strong> — often not what you want on narrow screens.</li>
 <li><code>flex-wrap: wrap</code> allows items to flow onto multiple lines once they run out of horizontal space.</li>
 <li><code>flex-direction: column</code> stacks items vertically instead of horizontally.</li>
 <li><code>gap</code> adds consistent spacing between flex items, without needing individual margins (and without margin-collapsing headaches).</li></ul>
 <pre><code>.card-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}</code></pre>
 <h3>Flexbox in Practice: Navigation &amp; Cards</h3>
 <table><tr><th>Pattern</th><th>CSS</th><th>Result</th></tr>
 <tr><td><strong>Navigation bars</strong></td><td><code>display: flex</code> + <code>justify-content: space-between</code></td><td>logo on the left and links on the right</td></tr>
 <tr><td><strong>Card grids</strong></td><td><code>display: flex</code> + <code>flex-wrap: wrap</code> + <code>gap</code></td><td>cards reflow naturally as the window resizes</td></tr>
 <tr><td><strong>Centering anything</strong></td><td><code>display: flex; justify-content: center; align-items: center;</code></td><td>the most reliable way to center content both ways</td></tr></table>
 <h3>Which pattern?</h3>
 <div class="drill" data-drill="pat"></div>`,
 example:"The centring pattern is on nearly every site: a \"loading\" screen in the middle of the page, or a button in the middle of a card. Three lines of CSS instead of many old tricks.",
 mistake:"Using text-align: center to centre a box both ways. text-align is for text and horizontal only. Centring both ways: display: flex + justify-content: center + align-items: center (a worksheet question).",
 linkback:"All three patterns appeared in Lab 3: the navbar (space-between), the product cards (wrap + gap), and the hero (center + center).",
 q:{text:"Which set centres an item horizontally and vertically inside a flex container?",opts:["text-align: center","display: flex; justify-content: center; align-items: center","float: center","margin: center"],correct:1,why:"Centering anything: display: flex; justify-content: center; align-items: center;"}},

{id:"p14",title:"CSS Grid and the fr unit",
 idea:"display: grid creates a grid container where rows and columns are defined explicitly. grid-template-columns sets the number and size of columns. fr splits remaining space proportionally: 1fr 1fr 1fr = three equal columns, 200px 1fr = a fixed sidebar and flexible content. repeat(3, 1fr) = 1fr 1fr 1fr.",
 body:`<h3>Introducing CSS Grid</h3>
 <ul><li><code>display: grid</code> turns an element into a grid container, letting you define <strong>both rows and columns</strong> explicitly.</li>
 <li><code>grid-template-columns</code> defines the number and size of columns — this is where Grid earns its two-dimensional power.</li>
 <li>Grid excels at <strong>whole-page layouts</strong> (header, sidebar, main content, footer) where Flexbox would require awkward nesting.</li>
 <li>Flexbox and Grid are <strong>not competitors</strong> — professional stylesheets use both.</li></ul>
 <pre><code>.page-layout {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 20px;
}</code></pre>
 <h3>The fr Unit and grid-gap</h3>
 <ul><li><strong>fr</strong> (fraction unit) divides <strong>remaining space</strong> proportionally — <code>1fr 1fr 1fr</code> creates three equal-width columns.</li>
 <li>Mixing units is common: <code>200px 1fr</code> gives a fixed-width sidebar and a flexible main content column.</li>
 <li><code>gap</code> (formerly <code>grid-gap</code>) adds consistent spacing between rows and columns, just like in Flexbox.</li>
 <li><code>repeat()</code> avoids repetitive typing: <code>repeat(3, 1fr)</code> is identical to <code>1fr 1fr 1fr</code>.</li></ul>
 <pre><code>.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}</code></pre>
 <p>(Extra explanation) <code>1fr 2fr</code> = two columns, the second twice the first (a third and two thirds of the space).</p>`,
 example:"200px 1fr is like a desk: the side drawer unit is a fixed size (200px) however big the desk, and the work surface takes the rest (1fr).",
 mistake:"Thinking fr is a share of the total width like %. fr splits the <strong>remaining</strong> space after fixed columns. In 200px 1fr, the 1fr = total width minus 200px minus the gap.",
 linkback:"repeat(3, 1fr) is Lab 3's course grid (part 8), and this is the Grid Week 3 called the right replacement for layout tables.",
 q:{text:"Which CSS Grid unit divides the remaining space proportionally between columns?",opts:["px","%","fr","em"],correct:2,why:"fr (fraction unit) divides remaining space proportionally."}},

{id:"p15",title:"Flexbox or Grid?",
 idea:"Flexbox = 1D: a single row or column (nav, buttons, a row of cards), sized by content, simpler for beginners. Grid = 2D: rows and columns together (page layouts, dashboards, galleries), you define the grid first, more explicit placement control.",
 body:`<table><tr><th>Flexbox (1D)</th><th>Grid (2D)</th></tr>
 <tr><td>Best for a single row or column</td><td>Best when you need rows AND columns together</td></tr>
 <tr><td>Navigation bars, button groups, card rows</td><td>Whole-page layouts, dashboards, image galleries</td></tr>
 <tr><td>Content-driven sizing</td><td>Layout-driven sizing (you define the grid first)</td></tr>
 <tr><td>Simpler mental model for beginners</td><td>More explicit control over placement</td></tr></table>
 <h3>Flexbox or Grid?</h3>
 <div class="drill" data-drill="fg"></div>`,
 example:"Flexbox is like lining books up on one shelf: side by side, each its own size. Grid is like a whole bookcase divided into shelves and columns in advance, each book placed in its slot.",
 mistake:"Thinking you must pick one for the whole site. Flexbox and Grid are not competitors: Lab 3 used grid for the courses and flex for the navbar and form on the same page.",
 linkback:"This table summarises parts 11–14.",
 q:{text:"Flexbox is best described as a tool for:",opts:["Two-dimensional layout (rows and columns together)","One-dimensional layout (a single row or column)","Animations","Form validation"],correct:1,why:"Flexbox (1D): best for a single row or column."}},

{id:"p16",title:"Responsive design and the viewport meta tag",
 idea:"Responsive = one site adapting to any screen. Mobile-first: write base styles for small screens and add for larger ones with media queries. Without the viewport meta, phones render the page at a fake desktop width and zoom out, so text is tiny and your CSS is wasted.",
 body:`<h3>What Is Responsive Design?</h3>
 <ul><li><strong>Responsive design</strong> means a single site adapts its layout to fit any screen size — phone, tablet, laptop, or large desktop monitor.</li>
 <li><strong>Mobile-first</strong> is the recommended approach: write your base styles for small screens, then progressively add complexity for larger screens using media queries.</li>
 <li>This matches how most real-world traffic arrives today — mobile devices are the majority for many kinds of sites.</li>
 <li>Everything we've styled so far is 'responsive by accident' at best — now we make it responsive on purpose.</li></ul>
 <p>The slide draws three screens (phone, tablet, desktop) with the same blocks arranged differently: <strong>One site, reorganized for each screen.</strong> Start with the phone layout, then add for larger screens.</p>
 <h3>The Viewport Meta Tag</h3>
 <ul><li>Without this tag, mobile browsers render pages at a <strong>fake 'desktop' width and then zoom out</strong> — making text tiny and your careful CSS useless on phones.</li>
 <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> tells the browser to use the device's <strong>actual width</strong> and a <strong>1:1 initial zoom</strong>.</li>
 <li>This single line is one of the most common real-world web development bugs.</li>
 <li>Add it to the <code>&lt;head&gt;</code> of every page, before any other responsive work matters.</li></ul>
 <pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport"
        content="width=device-width, initial-scale=1.0"&gt;
&lt;/head&gt;</code></pre>`,
 example:"Without a viewport it's like viewing a whole newspaper through a keyhole: the page is all there but tiny and you must zoom. With a viewport the newspaper is printed at the phone's size from the start.",
 mistake:"\"The CSS has mobile media queries, so I don't need a viewport.\" Without it the phone pretends to be about 980px wide, so the mobile condition is never met and the page shows shrunken (worksheet question 6).",
 linkback:"viewport was one of the void elements in Week 2 (part 3), and it was used in Lab 3 (part 5).",
 q:{text:"Which meta tag is required for responsive design to work properly on mobile devices?",opts:["&lt;meta charset=\"UTF-8\"&gt;","&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"&gt;","&lt;meta name=\"description\" content=\"...\"&gt;","&lt;meta name=\"robots\" content=\"index\"&gt;"],correct:1,why:"It tells the browser to use the device's actual width and a 1:1 initial zoom."}},

{id:"p17",title:"Media queries and responsive images",
 idea:"A media query wraps rules in a condition and applies them only when it's true. @media (min-width: 600px) = 600px or wider. Mobile-first: the base is for phones, and min-width enhances for bigger screens. Images: max-width: 100% and height: auto so they never exceed the screen and keep their ratio.",
 body:`<h3>Media Queries: Syntax</h3>
 <ul><li>A media query wraps CSS rules in a <strong>condition</strong> — those rules only apply when the condition is true.</li>
 <li><code>@media (min-width: 600px) { ... }</code> applies its rules only when the viewport is <strong>at least 600px</strong> wide.</li>
 <li>Mobile-first means base (unconditional) styles target the smallest screens, and <strong>min-width</strong> queries progressively enhance the layout for larger ones.</li>
 <li>Media queries can also target max-width, orientation, and other device characteristics, though min-width is the most common for mobile-first work.</li></ul>
 <pre><code>/* base: mobile */
.card-grid {
  display: flex;
  flex-direction: column;
}

/* tablets and up */
@media (min-width: 600px) {
  .card-grid {
    flex-direction: row;
    flex-wrap: wrap;
  }
}</code></pre>
 <table><tr><th></th><th>min-width: 600px</th><th>max-width: 600px</th></tr>
 <tr><td>Applies to</td><td>600px <strong>and wider</strong></td><td>600px <strong>and narrower</strong></td></tr>
 <tr><td>Used in</td><td>mobile-first (base = phone)</td><td>desktop-first (as in Lab 3)</td></tr></table>
 <p>(This table is our comparison.)</p>
 <h3>Responsive Images</h3>
 <ul><li><code>max-width: 100%</code> on images prevents them from overflowing their container on small screens — a simple but essential rule.</li>
 <li><code>height: auto</code> alongside it preserves the image's <strong>aspect ratio</strong> as its width adjusts.</li>
 <li>This alone fixes the most common mobile bug: an image that's wider than the phone screen, breaking the whole layout.</li></ul>
 <pre><code>img {
  max-width: 100%;
  height: auto;
}</code></pre>
 <h3>min-width or max-width?</h3>
 <div class="drill" data-drill="mq"></div>`,
 example:"Mobile-first is like packing a small travel bag with the essentials first, and adding a second bag if the car is big. Easier than packing a huge case and then trying to remove things to get it onto the plane.",
 mistake:"Confusing min-width and max-width: min-width: 900px = 900 or wider (a worksheet question). And thinking Lab 3 (max-width: 700px) is wrong: it's desktop-first, while the lecture recommends mobile-first with min-width.",
 linkback:"Lab 3 (part 10) used @media (max-width: 700px); here is the recommended opposite approach: a phone base and min-width.",
 q:{text:"Which media query applies its rules only when the viewport is at least 900px wide?",opts:["@media (max-width: 900px)","@media (min-width: 900px)","@media (width: 900)","@media (orientation: 900px)"],correct:1,why:"@media (min-width: X) applies its rules only when the viewport is at least X wide."}},

{id:"p18",title:"Worksheet: the short-answer questions",
 idea:"Part B of the Week 4 worksheet has six written questions. The model answers below are built on the lecture.",
 body:`<p>Our suggested answers (not from the slides); write them in your own words.</p>
 <h3>1. The box model and its layers, inside out</h3>
 <p>Every element is drawn as a rectangular box of four layers: <strong>content</strong> (the text or image), then <strong>padding</strong> (space inside the border around the content), then <strong>border</strong> (the box's edge), then <strong>margin</strong> (space outside the border separating it from its neighbours).</p>
 <h3>2. What border-box solves, and why globally</h3>
 <p>By default width applies to the content only, so padding and border make the element bigger than the size you wrote. border-box makes width include padding and border, so sizes are predictable. It's applied globally at the top (<code>*, *::before, *::after</code>) so every element is measured the same way and you never have to remember it per element.</p>
 <h3>3. p { color: black; } and .intro { color: navy; } on a paragraph with class="intro"</h3>
 <p><strong>navy</strong> wins. .intro scores 0-1-0 and p scores 0-0-1; comparing left to right, the class beats the element, so source order doesn't matter here.</p>
 <h3>4. The main axis and the cross axis</h3>
 <p>The main axis is the direction items are laid out (horizontal by default with flex-direction: row); the cross axis is perpendicular (vertical by default). justify-content works on the main axis and align-items on the cross axis. flex-direction: column swaps them: the main axis becomes vertical and the cross axis horizontal.</p>
 <h3>5. Why mobile-first?</h3>
 <p>Most visits come from phones, and starting simple (one column) then enhancing for bigger screens with min-width is easier and cleaner than writing a complex desktop layout and many overrides to undo it for phones.</p>
 <h3>6. What breaks on a phone without the viewport tag?</h3>
 <p>The phone renders the page at a fake desktop width (about 980px) and shrinks it to fit: text is tiny and needs zooming. The mobile media queries don't fire because the browser thinks the screen is wide, so the mobile CSS is wasted.</p>`,
 example:"For question 3, a full answer has the colour (navy) + the reason in scores (0-1-0 versus 0-0-1). Write just \"navy because it's a class\" and you get partial marks.",
 mistake:"Answering question 3 with \"navy because it comes later\". Source order matters only when specificity ties exactly, and here it doesn't.",
 linkback:"1 → part 6, 2 → part 7, 3 → part 4, 4 → part 11, 5 → parts 16 and 17, 6 → part 16.",
 q:{text:"In question 3, why does .intro beat p?",opts:["Because it's written later in the file","Because a class (0-1-0) outscores an element (0-0-1)","Because navy is darker","Because the class name is longer"],correct:1,why:"A class always outweighs a plain element selector. Source order matters only on a tie."}}
];

const LECTURE={
key:"web-programming/04",
title:"Web Programming - Week 4",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:4,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 4",
     sub:"CSS Fundamentals &amp; Layout: selectors, box model, Flexbox, Grid, media queries · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 4</span> ومن الـ <span class="en">Week 4 Worksheet</span> (ECU). أمثلة الـ flex اللي في الصفحة CSS حقيقي شغال، وإجابات الـ short-answer اقتراح مننا.'},
 en:{title:"Web Programming · Week 4",
     sub:"CSS Fundamentals &amp; Layout: selectors, box model, Flexbox, Grid, media queries · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 4</span> slides and the <span class="en">Week 4 Worksheet</span> (ECU). The flex examples on this page are real, working CSS; the short-answer model answers are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 sel:{choices:[{v:"el",label:"Element (p)"},{v:"cl",label:"Class (.name)"},{v:"id",label:"ID (#name)"}],
  ar:[
   {t:"تدّي كل الفقرات line-height: 1.6",a:"el",why:"genuinely universal rules → element selector."},
   {t:"ستايل \"تنبيه\" هيتكرر على عناصر مختلفة",a:"cl",why:"the reusable building block."},
   {t:"الـ header الوحيد في الصفحة اللي الـ JS هيمسكه",a:"id",why:"unique structural anchors and hooks for JavaScript."},
   {t:"كروت منتجات كتير بنفس الشكل",a:"cl",why:"same class applied to many elements."},
   {t:"هدف لـ &lt;a href=\"#section2\"&gt;",a:"id",why:"anchor targets for in-page links."}],
  en:[
   {t:"Give every paragraph line-height: 1.6",a:"el",why:"Genuinely universal rules → element selector."},
   {t:"An \"alert\" style repeated on different elements",a:"cl",why:"The reusable building block."},
   {t:"The page's single header that JS will grab",a:"id",why:"Unique structural anchors and hooks for JavaScript."},
   {t:"Many product cards with the same look",a:"cl",why:"The same class applied to many elements."},
   {t:"The target of &lt;a href=\"#section2\"&gt;",a:"id",why:"Anchor targets for in-page links."}]},
 spec:{choices:[{v:"A",label:{ar:"الأول",en:"First"}},{v:"B",label:{ar:"التاني",en:"Second"}}],
  ar:[
   {t:"p (0-0-1) مقابل .intro (0-1-0)",a:"B",why:"a class always outweighs a plain element selector."},
   {t:"#main (1-0-0) مقابل .a.b.c (0-3-0)",a:"A",why:"An ID always outweighs any number of classes."},
   {t:".intro مكتوب سطر 5 مقابل .intro تاني مكتوب سطر 20",a:"B",why:"When specificity ties exactly, the rule written later wins."},
   {t:"style=\"color:red\" inline مقابل #main",a:"A",why:"Inline styles beat them all."},
   {t:"nav a (0-0-2) مقابل .link (0-1-0)",a:"B",why:"المقارنة من الشمال: 0-1-0 > 0-0-2."}],
  en:[
   {t:"p (0-0-1) vs .intro (0-1-0)",a:"B",why:"A class always outweighs a plain element selector."},
   {t:"#main (1-0-0) vs .a.b.c (0-3-0)",a:"A",why:"An ID always outweighs any number of classes."},
   {t:".intro on line 5 vs another .intro on line 20",a:"B",why:"When specificity ties exactly, the rule written later wins."},
   {t:"Inline style=\"color:red\" vs #main",a:"A",why:"Inline styles beat them all."},
   {t:"nav a (0-0-2) vs .link (0-1-0)",a:"B",why:"Compare from the left: 0-1-0 > 0-0-2."}]},
 box:{choices:[{v:"1",label:"1"},{v:"2",label:"2"},{v:"3",label:"3"},{v:"4",label:"4"}],
  ar:[
   {t:"border",a:"3",why:"the box's edge."},
   {t:"content",a:"1",why:"the actual text/image: أجوّا طبقة."},
   {t:"margin",a:"4",why:"space outside the border: أبرّا طبقة."},
   {t:"padding",a:"2",why:"space inside the border."}],
  en:[
   {t:"border",a:"3",why:"The box's edge."},
   {t:"content",a:"1",why:"The actual text/image: the innermost layer."},
   {t:"margin",a:"4",why:"Space outside the border: the outermost layer."},
   {t:"padding",a:"2",why:"Space inside the border."}]},
 op:{choices:[{v:"O",label:"opacity"},{v:"R",label:"rgba() background"}],
  ar:[
   {t:"header شفاف فوق صورة والنص يفضل واضح",a:"R",why:"Fades only the background."},
   {t:"تبهّت كارت كامل بمحتواه (معطّل مثلاً)",a:"O",why:"opacity controls the transparency of an ENTIRE element."},
   {t:"صورة تبقى نص شفافة",a:"O",why:"img { opacity: 0.5; }."},
   {t:"صندوق تنبيه بخلفية حمرا خفيفة ونص أحمر غامق",a:"R",why:"الخلفية بس شفافة."}],
  en:[
   {t:"A translucent header over a photo, text staying clear",a:"R",why:"Fades only the background."},
   {t:"Fading a whole card with its content (e.g. disabled)",a:"O",why:"opacity controls the transparency of an ENTIRE element."},
   {t:"An image becoming half transparent",a:"O",why:"img { opacity: 0.5; }."},
   {t:"An alert box with a light red background and dark red text",a:"R",why:"Only the background is translucent."}]},
 ax:{choices:[{v:"J",label:"justify-content"},{v:"A",label:"align-items"}],
  ar:[
   {t:"في صف (row): تحريك الـ items يمين وشمال",a:"J",why:"main axis أفقي في الـ row."},
   {t:"في صف (row): items بأطوال مختلفة تتظبط من فوق",a:"A",why:"cross axis رأسي: flex-start."},
   {t:"اللوجو شمال والروابط يمين",a:"J",why:"space-between على الـ main axis."},
   {t:"في عمود (column): توسيط الـ items أفقياً",a:"A",why:"في column الـ cross axis بقى أفقي."},
   {t:"الـ items تتمد لارتفاع الـ container (الـ default)",a:"A",why:"stretch: fill the cross axis (default)."}],
  en:[
   {t:"In a row: moving items left and right",a:"J",why:"The main axis is horizontal in a row."},
   {t:"In a row: items of different heights aligned at the top",a:"A",why:"Cross axis (vertical): flex-start."},
   {t:"Logo on the left, links on the right",a:"J",why:"space-between on the main axis."},
   {t:"In a column: centring items horizontally",a:"A",why:"In a column the cross axis is horizontal."},
   {t:"Items stretch to the container's height (the default)",a:"A",why:"stretch: fill the cross axis (default)."}]},
 pat:{choices:[{v:"nav",label:"flex + space-between"},{v:"cards",label:"flex + wrap + gap"},{v:"center",label:"flex + center + center"}],
  ar:[
   {t:"navbar: لوجو شمال وروابط يمين",a:"nav",why:"Navigation bars pattern."},
   {t:"كروت تنزل سطر جديد لما الشاشة تضيق",a:"cards",why:"Card grids pattern."},
   {t:"رسالة \"Loading\" في نص الشاشة بالظبط",a:"center",why:"Centering anything."},
   {t:"زرار في نص كارت أفقياً ورأسياً",a:"center",why:"center content both ways."}],
  en:[
   {t:"A navbar: logo left, links right",a:"nav",why:"The navigation bar pattern."},
   {t:"Cards that drop to a new line as the screen narrows",a:"cards",why:"The card grid pattern."},
   {t:"A \"Loading\" message dead centre on screen",a:"center",why:"Centering anything."},
   {t:"A button centred in a card both ways",a:"center",why:"Center content both ways."}]},
 fg:{choices:[{v:"F",label:"Flexbox"},{v:"G",label:"Grid"}],
  ar:[
   {t:"navigation bar",a:"F",why:"Flexbox: navigation bars."},
   {t:"layout الصفحة كلها: header و sidebar و main و footer",a:"G",why:"Grid: whole-page layouts."},
   {t:"مجموعة أزرار في صف",a:"F",why:"button groups."},
   {t:"dashboard فيه صفوف وأعمدة",a:"G",why:"dashboards."},
   {t:"معرض صور منظم صفوف وأعمدة",a:"G",why:"image galleries."}],
  en:[
   {t:"A navigation bar",a:"F",why:"Flexbox: navigation bars."},
   {t:"The whole page layout: header, sidebar, main, footer",a:"G",why:"Grid: whole-page layouts."},
   {t:"A group of buttons in a row",a:"F",why:"Button groups."},
   {t:"A dashboard with rows and columns",a:"G",why:"Dashboards."},
   {t:"An image gallery arranged in rows and columns",a:"G",why:"Image galleries."}]},
 mq:{choices:[{v:"min",label:"min-width"},{v:"max",label:"max-width"}],
  ar:[
   {t:"mobile-first: قواعد للتابلت وأكبر",a:"min",why:"min-width queries progressively enhance for larger screens."},
   {t:"قواعد بتتطبق على 700px وأقل (زي Lab 3)",a:"max",why:"max-width = لحد."},
   {t:"الشاشات 900px أو أعرض",a:"min",why:"at least 900px."},
   {t:"الأكتر استخداماً في الـ mobile-first",a:"min",why:"min-width is the most common for mobile-first work."}],
  en:[
   {t:"Mobile-first: rules for tablets and up",a:"min",why:"min-width queries progressively enhance for larger screens."},
   {t:"Rules applying at 700px and narrower (as in Lab 3)",a:"max",why:"max-width = up to."},
   {t:"Screens 900px or wider",a:"min",why:"At least 900px."},
   {t:"The most common in mobile-first work",a:"min",why:"min-width is the most common for mobile-first work."}]}
},

final:{
ar:[
 {text:"CSS نوعها إيه حسب المحاضرة؟",opts:["لغة برمجة","markup language","declarative: بتوصف الشكل مش الخطوات","database language"],correct:2,part:"p1",why:"neither a programming language nor a markup language — it is declarative."},
 {text:"المحاضرة بتقول على الـ inline CSS:",opts:["الأفضل دايماً","avoid it except for quick debugging","مطلوب لكل element","أسرع في التحميل"],correct:1,part:"p1",why:"Quick, but hard to maintain and impossible to reuse — avoid it except for quick debugging."},
 {text:"أنهي selector ليه أعلى specificity؟",opts:["p","*","#main",".intro"],correct:2,part:"p4",why:"An ID selector always outweighs any number of classes."},
 {text:"اتنين rules بنفس الـ specificity بالظبط على نفس الـ element. مين يكسب؟",opts:["الأول في الملف","اللي مكتوب بعدين","مفيش حد","الأقصر"],correct:1,part:"p4",why:"When specificity ties exactly, the rule written later wins."},
 {text:"أنهي pseudo-class بيطبق ستايل بس والماوس فوق الـ element؟",opts:[":focus",":active",":hover",":visited"],correct:2,part:"p5",why:":hover applies while the user's pointer is over the element."},
 {text:"p:first-child بيستهدف:",opts:["كل الفقرات","الـ p اللي هو أول ابن بين إخواته","أول حرف في الفقرة","آخر فقرة"],correct:1,part:"p5",why:":first-child and :last-child target an element's position among its siblings."},
 {text:"margin-bottom: 30px وبعده element بـ margin-top: 20px (blocks). المسافة غالباً:",opts:["50px","30px (الأكبر، margin collapse)","20px","10px"],correct:1,part:"p6",why:"Margins between two block elements can 'collapse' — the browser uses the larger."},
 {text:"border shorthand لازم فيه:",opts:["width و style و color","color بس","width بس","style و radius"],correct:0,part:"p6",why:"border needs three parts: width, style, and color."},
 {text:"inline-block بيتصرف إزاي؟",opts:["زي block بالظبط","inline في الـ flow بس بيحترم width/height/padding","مخفي","زي grid"],correct:1,part:"p8",why:"inline-block behaves like inline for flow but respects width/height/padding like block."},
 {text:"line-height بيتحكم في:",opts:["حجم الخط","المسافة الرأسية بين السطور","تخانة الخط","نوع الخط"],correct:1,part:"p9",why:"line-height controls the vertical spacing between lines of text."},
 {text:"rgba(192, 0, 0, 0.5) بيدّي:",opts:["أحمر غامق","نفس أحمر الـ hex بشفافية 50%","أسود","أحمر بخط عريض"],correct:1,part:"p10",why:"rgba(): Adds 50% transparency."},
 {text:"display: flex بيأثر على:",opts:["كل الأحفاد","الـ direct children بس (بيبقوا flex items)","الـ parent","الصفحة كلها"],correct:1,part:"p11",why:"its direct children automatically become flex items."},
 {text:"justify-content: space-between:",opts:["مسافات حوالين كل item","مسافات متساوية ومفيش على الأطراف","كله في النص","كله في الأول"],correct:1,part:"p12",why:"space-between: equal gaps, none at the edges."},
 {text:"الـ default بتاع align-items:",opts:["center","flex-start","stretch","flex-end"],correct:2,part:"p12",why:"stretch: fill the cross axis (default)."},
 {text:"grid-template-columns: 200px 1fr بيعمل:",opts:["عمودين متساويين","sidebar ثابت 200px ومحتوى مرن بياخد الباقي","200 عمود","صف واحد"],correct:1,part:"p14",why:"200px 1fr gives a fixed-width sidebar and a flexible main content column."},
 {text:"في الـ mobile-first، الـ media queries غالباً بتستخدم:",opts:["max-width من الـ desktop","min-width من الـ mobile base","orientation بس","مفيش media queries"],correct:1,part:"p17",why:"Mobile-first: base styles for smallest screens, min-width queries for larger ones."},
 {text:"img { max-width: 100%; height: auto; } بيحل:",opts:["الصور البطيئة","صورة أعرض من شاشة الموبايل بتكسر الـ layout","الصور المكسورة","الـ alt text"],correct:1,part:"p17",why:"This alone fixes the most common mobile bug: an image that's wider than the phone screen."}],
en:[
 {text:"What kind of language is CSS, per the lecture?",opts:["A programming language","A markup language","Declarative: it describes the look, not the steps","A database language"],correct:2,part:"p1",why:"Neither a programming language nor a markup language — it is declarative."},
 {text:"What does the lecture say about inline CSS?",opts:["Always best","Avoid it except for quick debugging","Required on every element","Loads faster"],correct:1,part:"p1",why:"Quick, but hard to maintain and impossible to reuse — avoid it except for quick debugging."},
 {text:"Which selector has the highest specificity?",opts:["p","*","#main",".intro"],correct:2,part:"p4",why:"An ID selector always outweighs any number of classes."},
 {text:"Two rules with exactly equal specificity target the same element. Which wins?",opts:["The first in the file","The one written later","Neither","The shorter one"],correct:1,part:"p4",why:"When specificity ties exactly, the rule written later wins."},
 {text:"Which pseudo-class applies only while the mouse pointer is over an element?",opts:[":focus",":active",":hover",":visited"],correct:2,part:"p5",why:":hover applies while the user's pointer is over the element."},
 {text:"p:first-child targets:",opts:["Every paragraph","The p that is the first child among its siblings","The first letter of a paragraph","The last paragraph"],correct:1,part:"p5",why:":first-child and :last-child target an element's position among its siblings."},
 {text:"margin-bottom: 30px followed by a block with margin-top: 20px. The gap is usually:",opts:["50px","30px (the larger: margin collapse)","20px","10px"],correct:1,part:"p6",why:"Margins between two block elements can 'collapse' — the browser uses the larger."},
 {text:"A border shorthand needs:",opts:["Width, style and colour","Colour only","Width only","Style and radius"],correct:0,part:"p6",why:"border needs three parts: width, style, and color."},
 {text:"How does inline-block behave?",opts:["Exactly like block","Inline in the flow but respects width/height/padding","Hidden","Like grid"],correct:1,part:"p8",why:"inline-block behaves like inline for flow but respects width/height/padding like block."},
 {text:"line-height controls:",opts:["Font size","The vertical spacing between lines","Font weight","The typeface"],correct:1,part:"p9",why:"line-height controls the vertical spacing between lines of text."},
 {text:"rgba(192, 0, 0, 0.5) gives:",opts:["Dark red","The hex example's red at 50% transparency","Black","Bold red"],correct:1,part:"p10",why:"rgba(): adds 50% transparency."},
 {text:"display: flex affects:",opts:["All descendants","Direct children only (they become flex items)","The parent","The whole page"],correct:1,part:"p11",why:"Its direct children automatically become flex items."},
 {text:"justify-content: space-between gives:",opts:["Gaps around every item","Equal gaps, none at the edges","Everything centred","Everything at the start"],correct:1,part:"p12",why:"space-between: equal gaps, none at the edges."},
 {text:"The default of align-items:",opts:["center","flex-start","stretch","flex-end"],correct:2,part:"p12",why:"stretch: fill the cross axis (default)."},
 {text:"grid-template-columns: 200px 1fr creates:",opts:["Two equal columns","A fixed 200px sidebar and flexible content taking the rest","200 columns","One row"],correct:1,part:"p14",why:"200px 1fr gives a fixed-width sidebar and a flexible main content column."},
 {text:"In mobile-first design, media queries most commonly use:",opts:["max-width, starting from desktop","min-width, starting from the mobile base","orientation only","No media queries"],correct:1,part:"p17",why:"Mobile-first: base styles for the smallest screens, min-width queries for larger ones."},
 {text:"What does img { max-width: 100%; height: auto; } fix?",opts:["Slow images","An image wider than a phone screen breaking the layout","Broken images","Alt text"],correct:1,part:"p17",why:"This alone fixes the most common mobile bug: an image that's wider than the phone screen."}]
},

keyPoints:{
ar:[
 "CSS declarative. 3 طرق: inline (debugging بس)، internal (صفحة واحدة)، external (الموصى بيه دايماً).",
 "Rule = selector { property: value; }. Element (p)، class (.name: الأكتر استخداماً)، ID (#name: unique، للـ anchors والـ JS).",
 "Specificity (ID, class, element) من الشمال: ID يغلب أي classes، class يغلب element، inline يغلب الكل، والتعادل = اللي بعدين.",
 "Grouping بالفاصلة، descendant بالمسافة (nav a)، :hover و :first-child و :last-child.",
 "Box model من جوه: content → padding → border → margin. border-box: الـ width بيشمل padding و border. margins ممكن تـ collapse.",
 "inline بيتجاهل width/height. font-family بـ generic fallback. opacity بيبهّت كله، rgba في الخلفية بيبهّتها بس.",
 "Flex: container + direct children. justify-content = main axis، align-items = cross axis (stretch default). wrap + gap. التوسيط: flex + center + center.",
 "Grid: grid-template-columns، fr = المساحة المتبقية، repeat(3, 1fr). Flex 1D، Grid 2D. Mobile-first + viewport meta + min-width + img { max-width: 100%; height: auto; }."],
en:[
 "CSS is declarative. Three ways: inline (debugging only), internal (one page), external (always recommended).",
 "Rule = selector { property: value; }. Element (p), class (.name: the most used), ID (#name: unique, for anchors and JS).",
 "Specificity (ID, class, element) compared from the left: ID beats any classes, class beats element, inline beats all, a tie goes to the later rule.",
 "Grouping with commas, descendants with a space (nav a), :hover, :first-child and :last-child.",
 "Box model from inside: content → padding → border → margin. border-box: width includes padding and border. Margins may collapse.",
 "inline ignores width/height. font-family with a generic fallback. opacity fades everything; an rgba background fades only the background.",
 "Flex: container + direct children. justify-content = main axis, align-items = cross axis (stretch default). wrap + gap. Centring: flex + center + center.",
 "Grid: grid-template-columns, fr = remaining space, repeat(3, 1fr). Flex 1D, Grid 2D. Mobile-first + viewport meta + min-width + img { max-width: 100%; height: auto; }."]
},

glossary:[
 ["Declarative","بتوصف النتيجة مش الخطوات","Describing the result, not the steps"],
 ["Cascading","قواعد بتقرر مين يكسب لو أكتر من rule","The rules deciding which of several rules wins"],
 ["Selector / Declaration","إيه اللي هيتستايل / property: value","What to style / property: value"],
 ["Element selector","اسم الـ tag، بيطبق على كل النوع","The tag name, applying to every element of that type"],
 ["Class selector","نقطة + اسم، قابل لإعادة الاستخدام","A dot + name, reusable"],
 ["ID selector","# + اسم، element واحد unique","# + name, one unique element"],
 ["Specificity","score (ID, class, element) بيحدد مين يكسب","The (ID, class, element) score deciding who wins"],
 ["!important","بيكسر الـ cascade؛ ابعد عنه","Breaks the cascade; avoid it"],
 ["Descendant selector","nav a: كل a جوه nav","nav a: every a inside nav"],
 [":first-child / :last-child","أول / آخر ابن بين إخواته","First / last child among siblings"],
 ["Box model","content, padding, border, margin","content, padding, border, margin"],
 ["Margin collapse","margins الـ blocks المتجاورة بتاخد الأكبر","Adjacent block margins take the larger"],
 ["border-box","الـ width بيشمل الـ padding والـ border","width includes padding and border"],
 ["inline-block","inline في الـ flow بس بيقبل width/height","Inline flow but accepts width/height"],
 ["Generic font family","serif, sans-serif, monospace: آخر بديل","serif, sans-serif, monospace: the last fallback"],
 ["rem / em","وحدات نسبية لحجم أساسي","Units relative to a base size"],
 ["line-height","المسافة بين السطور","Spacing between lines"],
 ["rgba / alpha","لون بقناة شفافية من 0 لـ 1","A colour with a 0–1 transparency channel"],
 ["Flex container / item","الـ display: flex / عياله المباشرين","The display: flex element / its direct children"],
 ["Main / Cross axis","اتجاه الترتيب / العمودي عليه","The layout direction / perpendicular to it"],
 ["justify-content","توزيع على الـ main axis","Distribution on the main axis"],
 ["align-items","محاذاة على الـ cross axis","Alignment on the cross axis"],
 ["fr","جزء من المساحة المتبقية في الـ grid","A share of the remaining grid space"],
 ["Mobile-first","base للموبايل ثم min-width للأكبر","A phone base, then min-width for larger"],
 ["Media query","@media (شرط) { rules }","@media (condition) { rules }"]
],

tables:[
 {title:{ar:"قيم justify-content",en:"justify-content values"},head:{ar:["Value","Meaning"],en:["Value","Meaning"]},en:[0],
  rows:[["flex-start","packed at the start (default)"],["center","centered on the main axis"],["flex-end","packed at the end"],["space-between","equal gaps, none at the edges"],["space-around","equal gaps around every item"]]},
 {title:{ar:"قيم align-items",en:"align-items values"},head:{ar:["Value","Meaning"],en:["Value","Meaning"]},en:[0],
  rows:[["stretch","fill the cross axis (default)"],["flex-start","top of the cross axis"],["center","centered on the cross axis"],["flex-end","bottom of the cross axis"]]},
 {title:{ar:"الـ Specificity",en:"Specificity"},head:{ar:["Selector","Score"],en:["Selector","Score"]},en:[0],
  rows:[["p","0-0-1"],[".intro","0-1-0"],["p#main.intro","1-1-1"],["style=\"\" (inline)",{ar:"بيغلب الكل",en:"Beats all"}]]},
 {title:{ar:"Flexbox مقابل Grid",en:"Flexbox vs Grid"},head:{ar:["","Flexbox (1D)","Grid (2D)"],en:["","Flexbox (1D)","Grid (2D)"]},en:[],
  rows:[[{ar:"أحسن لـ",en:"Best for"},{ar:"صف أو عمود واحد",en:"A single row or column"},{ar:"صفوف وأعمدة مع بعض",en:"Rows and columns together"}],[{ar:"أمثلة",en:"Examples"},{ar:"nav، أزرار، صف كروت",en:"Nav, buttons, card rows"},{ar:"layout الصفحة، dashboards",en:"Page layouts, dashboards"}],[{ar:"المقاس",en:"Sizing"},"Content-driven","Layout-driven"]]}
]
};
