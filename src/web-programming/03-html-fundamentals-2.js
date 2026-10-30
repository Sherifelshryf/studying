/* Web & Network Programming (CSC3101) · Week 3 · HTML Fundamentals II: nesting, div & span, tables, forms
   Source: "Lecture 3/CSC3101_Week03_Lecture.pdf" + "Lecture 3/Week03_Worksheet.pdf" (Google Drive folder). */

const SOLVE_TABLE=`<table class="demo-table"><tr><th>Day</th><th>Time</th><th>Subject</th></tr>
 <tr><td rowspan="2">Monday</td><td>9:00 AM</td><td>HTML</td></tr>
 <tr><td>10:00 AM</td><td>CSS</td></tr>
 <tr><td>Wednesday</td><td>11:00 AM</td><td>JavaScript</td></tr>
 <tr><td>Thursday</td><td colspan="2">Web Design Workshop</td></tr></table>`;
const SOLVE_CODE=`<pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th&gt;Day&lt;/th&gt;
    &lt;th&gt;Time&lt;/th&gt;
    &lt;th&gt;Subject&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td rowspan="2"&gt;Monday&lt;/td&gt;
    &lt;td&gt;9:00 AM&lt;/td&gt;
    &lt;td&gt;HTML&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;10:00 AM&lt;/td&gt;
    &lt;td&gt;CSS&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Wednesday&lt;/td&gt;
    &lt;td&gt;11:00 AM&lt;/td&gt;
    &lt;td&gt;JavaScript&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Thursday&lt;/td&gt;
    &lt;td colspan="2"&gt;Web Design Workshop&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>`;

/* ============ المحتوى بالعربي ============ */
const AR=[
{id:"p1",title:"قواعد الـ Nesting، و Block مقابل Inline تاني",
 idea:"الـ tags لازم تتقفل بعكس ترتيب ما اتفتحت: &lt;p&gt;&lt;strong&gt;…&lt;/strong&gt;&lt;/p&gt; صح، و &lt;p&gt;&lt;strong&gt;…&lt;/p&gt;&lt;/strong&gt; غلط (متقاطعين). والـ browser ساعات بيصلّح الغلط ده بصمت فبيخبّي bugs. والنهارده div و span: النسخة العامة من block و inline.",
 body:`<h3>Week 3 at a glance</h3>
 <ul><li><strong>Tables</strong>: Use tables only for real row/column data. Use caption, th, thead and tbody for clarity.</li>
 <li><strong>Forms</strong>: Every input needs a label. The name attribute is the key sent to the server.</li>
 <li><strong>You will build</strong>: A schedule table and a contact form using required, type and pattern carefully.</li>
 <li><strong>By the end of the week</strong>: Tables organize data; forms collect data. They solve different web problems.</li>
 <li><strong>Watch out</strong>: Tables for layout, placeholder instead of label, forgotten name attributes.</li></ul>
 <h3>Rules of Nesting</h3>
 <ul><li>If one element sits inside another, the inner element's content is also considered content of the outer element.</li>
 <li>HTML requires elements to be properly nested — closing tags must close in the <strong>reverse order</strong> they were opened.</li>
 <li><code>&lt;p&gt;&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;</code> is valid; <code>&lt;p&gt;&lt;strong&gt;bold&lt;/p&gt;&lt;/strong&gt;</code> is not — the tags cross each other.</li>
 <li>Browsers often try to recover from bad nesting <strong>silently</strong>, which can hide bugs — always nest correctly rather than relying on browser forgiveness.</li></ul>
 <pre><code>&lt;!-- Valid --&gt;
&lt;p&gt;&lt;strong&gt;Important&lt;/strong&gt; text&lt;/p&gt;

&lt;!-- Invalid: tags cross --&gt;
&lt;p&gt;&lt;strong&gt;Important&lt;/p&gt;&lt;/strong&gt;</code></pre>
 <h3>Block vs. Inline, Revisited</h3>
 <ul><li>Block-level elements start on a new line and take the full available width — <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;section&gt;</code>.</li>
 <li>Inline elements flow within surrounding text and are only as wide as their content — <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;span&gt;</code>.</li>
 <li>This distinction determines what you're even <strong>allowed to nest</strong>: some elements only accept specific children.</li>
 <li>Today's two new elements, <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code>, are the <strong>generic versions</strong> of block and inline, respectively.</li></ul>
 <h3>الـ nesting ده سليم؟</h3>
 <div class="drill" data-drill="nest"></div>`,
 example:"الـ nesting زي العلب جوه بعض: لو فتحت علبة كبيرة وجواها علبة صغيرة، لازم تقفل الصغيرة الأول وبعدين الكبيرة. مينفعش تقفل الكبيرة والصغيرة لسه مفتوحة ونصها برّه.",
 mistake:"\"الصفحة شكلها سليم في Chrome، يبقى الـ nesting صح\". لأ: Browsers often try to recover from bad nesting silently, which can hide bugs. وكمان &lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt; غلط (سؤال Worksheet): block جوه inline.",
 linkback:"block و inline من Week 2 (جزء 8). الجديد إن التقسيمة دي بتحدد مين ينفع يتحط جوه مين.",
 q:{text:"أنهي واحد invalid حسب قواعد الـ nesting؟",opts:["&lt;p&gt;&lt;span&gt;text&lt;/span&gt;&lt;/p&gt;","&lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt;","&lt;div&gt;&lt;p&gt;text&lt;/p&gt;&lt;/div&gt;","&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;"],correct:1,why:"&lt;p&gt; block جوه &lt;span&gt; inline: some elements only accept specific children، والـ inline مينفعش يلف block."}},

{id:"p2",title:"&lt;div&gt;: الـ Generic Block Container",
 idea:"&lt;div&gt; بيجمّع محتوى block في sections، وملوش معنى semantic. بيستخدم للـ layout (header wrapper، card، sidebar). مش بيعمل أي حاجة في الشكل لوحده: قوته من CSS أو JavaScript. واستخدم semantic element لو فيه واحد مناسب.",
 body:`<ul><li><code>&lt;div&gt;</code> groups block-level content into sections — it carries <strong>no semantic meaning</strong> of its own.</li>
 <li>Commonly used for layout structuring: wrapping a header's contents, a card component, a sidebar.</li>
 <li>It does <strong>nothing visually by default</strong>; its only power comes from CSS or JavaScript applied to it (Weeks 4-7).</li>
 <li>Prefer a semantic element (header, section, article...) whenever one fits — reach for <code>&lt;div&gt;</code> only when none does.</li></ul>
 <pre><code>&lt;div class="card"&gt;
  &lt;h1&gt;Welcome&lt;/h1&gt;
  &lt;p&gt;This is a paragraph inside a div.&lt;/p&gt;
&lt;/div&gt;</code></pre>`,
 example:"الـ div زي كرتونة فاضية من غير ما يتكتب عليها حاجة: تقدر تحط فيها كتب وتشيلها مع بعض، بس محدش يعرف فيها إيه غير لما يفتحها. الـ &lt;section&gt; زي كرتونة مكتوب عليها \"كتب الترم الأول\".",
 mistake:"افتكار إن &lt;div&gt; بيعمل إطار أو مسافة أو لون. It does nothing visually by default: الكارت اللي في المثال بيبان كارت بس لما CSS يتطبق على class=\"card\".",
 linkback:"ده الـ div اللي Week 2 (جزء 4) قالت \"we'll cover them in Week 3\"، ونفس القاعدة: semantic الأول، و div لو مفيش أدق.",
 q:{text:"&lt;div class=\"card\"&gt; من غير أي CSS هيبان إزاي؟",opts:["كارت بإطار وظل","زي أي block عادي، مفيش شكل مميز","مخفي","inline"],correct:1,why:"It does nothing visually by default; its only power comes from CSS or JavaScript applied to it."}},

{id:"p3",title:"&lt;span&gt;: الـ Generic Inline Container، و div مقابل span",
 idea:"&lt;span&gt; بيجمّع كلمات أو حروف قليلة جوه block، من غير معنى semantic، وعمره ما بيعمل line break. بيستخدم لتلوين كلمة أو لف قيمة الـ JavaScript هتغيّرها. div = block لأجزاء من الصفحة، span = inline لحتة صغيرة من النص.",
 body:`<ul><li><code>&lt;span&gt;</code> groups inline content — a few words or characters within a larger block — again with <strong>no semantic meaning</strong>.</li>
 <li>Common use cases: styling a single word a different color, wrapping a value that JavaScript will update dynamically, marking a small piece of text for scripting.</li>
 <li>Unlike <code>&lt;div&gt;</code>, <code>&lt;span&gt;</code> <strong>never causes a line break</strong>; it flows naturally inside its parent's text.</li>
 <li>We'll use <code>&lt;span&gt;</code> constantly once we reach CSS (Week 4) and JavaScript DOM updates (Week 7).</li></ul>
 <pre><code>&lt;p&gt;
  Your balance is
  &lt;span class="amount"&gt;$240.00&lt;/span&gt;.
&lt;/p&gt;</code></pre>
 <table><tr><th>&lt;div&gt;</th><th>&lt;span&gt;</th></tr>
 <tr><td>Block-level</td><td>Inline</td></tr>
 <tr><td>Groups sections of a page</td><td>Groups a small piece of text</td></tr>
 <tr><td>Causes a line break before/after</td><td>Flows within a sentence</td></tr>
 <tr><td>Example: a card, a header wrapper</td><td>Example: highlighting one word/value</td></tr></table>
 <h3>div ولا span؟</h3>
 <div class="drill" data-drill="ds"></div>`,
 example:"في تطبيق البنك: \"رصيدك 240 جنيه\". الرقم 240 جوه &lt;span class=\"amount\"&gt; عشان الـ JavaScript يحدّثه لما تحوّل فلوس من غير ما يغيّر باقي الجملة. والكارت كله اللي فيه الرصيد والاسم والصورة &lt;div class=\"card\"&gt;.",
 mistake:"إنك تستخدم &lt;div&gt; جوه &lt;span&gt; عشان تجمع عنوان وفقرة (سؤال 5 في الـ Worksheet). الـ span inline ومينفعش يلف block. الصح &lt;div&gt; (أو semantic element زي &lt;section&gt;).",
 linkback:"الـ span هو المثال الأشهر لـ inline من Lab 1 (جزء 14)، والـ div المثال الأشهر لـ block.",
 q:{text:"عايز تلوّن كلمة واحدة في نص جملة من غير ما السطر يتكسر. تستخدم:",opts:["&lt;div&gt;","&lt;span&gt;","&lt;section&gt;","&lt;td&gt;"],correct:1,why:"&lt;span&gt;: styling a single word a different color، و never causes a line break."}},

{id:"p4",title:"امتى تستخدم Table وامتى لأ",
 idea:"الـ tables للداتا الجدولية فعلاً (صفوف وأعمدة من قيم مرتبطة زي جدول حصص أو قايمة أسعار). ممنوع تستخدمها للـ layout (غلطة التسعينات)؛ ده شغل CSS Grid و Flexbox. الاختبار: الداتا ليها معنى لو screen reader قراها صف صف؟",
 body:`<ul><li>Tables exist to present <strong>genuinely tabular data</strong>: rows and columns of related values, like a class schedule or a price list.</li>
 <li>Do <strong>NOT</strong> use tables purely for <strong>visual page layout</strong> (positioning a sidebar next to content, for example) — that was a common 1990s/2000s mistake; <strong>CSS Grid and Flexbox</strong> (Week 5) are the correct tools for layout.</li>
 <li>A good test: does the data still make sense <strong>read row-by-row by a screen reader</strong>? If yes, a table is likely appropriate.</li>
 <li>We will build one real table in today's lab: a weekly course schedule.</li></ul>
 <h3>Table ولا لأ؟</h3>
 <div class="drill" data-drill="tbl"></div>`,
 example:"جدول مواعيد القطارات (المحطة، الميعاد، رقم القطر) = table: كل صف ليه معنى لو اتقرا لوحده. تقسيم الصفحة لعمود جانبي ومحتوى = layout، مش داتا، فده CSS.",
 mistake:"استخدام table عشان تحط صورة جنب نص أو تعمل sidebar. ده بالظبط الـ Watch out: Tables for layout. والـ screen reader هيقرا الصفحة كأنها جدول داتا ويلخبط المستخدم.",
 linkback:"الـ tables الأساسية (tr و td و th) من Lab 1 (جزء 11). هنا القاعدة امتى تستخدمها أصلاً.",
 q:{text:"الـ tables المفروض تستخدم أساساً لـ:",opts:["وضع sidebar جنب المحتوى","داتا جدولية فعلاً (صفوف وأعمدة من قيم مرتبطة)","عمل navigation menus","لف الصفحة كلها"],correct:1,why:"Tables exist to present genuinely tabular data. الـ layout شغل CSS Grid و Flexbox."}},

{id:"p5",title:"هيكل الـ Table: thead و tbody و tfoot و caption",
 idea:"&lt;table&gt; فيه &lt;tr&gt; صفوف، فيها &lt;td&gt; خلايا و &lt;th&gt; headers. و &lt;thead&gt; بيلف صف الـ headers، و &lt;tbody&gt; الداتا، و &lt;tfoot&gt; صف الملخص. و &lt;caption&gt; عنوان الجدول كله والـ screen reader بيقراه الأول. الـ browser بيرسمهم زي الجدول العادي: الفايدة semantic وستايل أسهل بعدين.",
 body:`<h3>Basic Table Structure</h3>
 <ul><li><code>&lt;table&gt;</code> is the container for the entire table.</li>
 <li><code>&lt;tr&gt;</code> defines a table row.</li>
 <li><code>&lt;td&gt;</code> defines a standard data cell within a row.</li>
 <li><code>&lt;th&gt;</code> defines a header cell — bold and centered by default, and <strong>semantically marked</strong> as a header for its row/column.</li></ul>
 <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Day&lt;/th&gt;&lt;th&gt;Topic&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Mon&lt;/td&gt;&lt;td&gt;HTML&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
 <h3>Structuring a Table Properly</h3>
 <ul><li><code>&lt;thead&gt;</code> wraps the header row(s); <code>&lt;tbody&gt;</code> wraps the main data rows; <code>&lt;tfoot&gt;</code> wraps summary/footer rows.</li>
 <li>This structure is optional for tiny tables but <strong>strongly recommended</strong> — it clarifies intent and enables independent styling of headers vs. body (Week 4).</li>
 <li><code>&lt;caption&gt;</code> provides a title for the whole table, <strong>read first by screen readers</strong>.</li>
 <li>Browsers render thead/tbody/tfoot <strong>identically to a flat table</strong> by default — the benefit today is semantic clarity, and later, easier styling.</li></ul>
 <p>السلايد بيرسم جدول "Weekly Schedule": الـ caption فوق، وصف Day/Topic هو الـ thead، وصفوف Mon/HTML و Wed/CSS هما الـ tbody، و "Total: 2 sessions" هو الـ tfoot.</p>
 <table><caption>Weekly Schedule</caption><thead><tr><th>Day</th><th>Topic</th></tr></thead><tbody><tr><td>Mon</td><td>HTML</td></tr><tr><td>Wed</td><td>CSS</td></tr></tbody><tfoot><tr><td colspan="2">Total: 2 sessions</td></tr></tfoot></table>`,
 example:"زي كشف درجات: العنوان فوق \"نتيجة الفصل الدراسي الأول\" (caption)، صف أسماء المواد (thead)، صفوف الطلبة (tbody)، وصف \"المتوسط\" في الآخر (tfoot).",
 mistake:"افتكار إن thead و tbody و tfoot بيغيّروا شكل الجدول. Browsers render them identically to a flat table by default. الفايدة semantic clarity وستايل أسهل بعدين. وكمان الخلط بين &lt;caption&gt; (عنوان الجدول) و &lt;thead&gt; (صف الـ headers).",
 linkback:"&lt;th&gt; bold و centered من Lab 1 (جزء 11)؛ الجديد إنه semantically marked as a header مش شكل بس.",
 q:{text:"أنهي element بيلف صف (صفوف) الـ headers في جدول داتا؟",opts:["&lt;tbody&gt;","&lt;thead&gt;","&lt;tfoot&gt;","&lt;caption&gt;"],correct:1,why:"&lt;thead&gt; wraps the header row(s); &lt;tbody&gt; wraps the main data rows."}},

{id:"p6",title:"colspan و rowspan، ومثال Try to Solve",
 idea:"colspan=\"n\" بيخلي الخلية تفرد على n أعمدة (زي عنوان بعرض الجدول). rowspan=\"n\" بيخليها تفرد على n صفوف (زي label واحد لكذا صف). الـ span بيقلل عدد الـ td في الصف اللي تحته، فارسم الجدول على ورقة الأول.",
 body:`<ul><li><code>colspan="n"</code> makes a cell span <strong>n columns</strong> — useful for a title row that spans the whole table width.</li>
 <li><code>rowspan="n"</code> makes a cell span <strong>n rows</strong> — useful when one label applies to several rows underneath it.</li>
 <li>Spanning cells <strong>reduce the total number</strong> of <code>&lt;td&gt;</code>/<code>&lt;th&gt;</code> elements needed in that row — plan your grid carefully on paper first.</li>
 <li>Overusing spans can make a table hard to read for screen readers — keep it simple whenever possible.</li></ul>
 <pre><code>&lt;tr&gt;
  &lt;th colspan="2"&gt;Morning Session&lt;/th&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;td rowspan="2"&gt;Room A&lt;/td&gt;
  &lt;td&gt;9:00 - HTML&lt;/td&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;td&gt;10:00 - CSS&lt;/td&gt;
&lt;/tr&gt;</code></pre>
 <p>لاحظ: الصف التالت فيه <code>&lt;td&gt;</code> واحد بس، لأن "Room A" واخدة مكان العمود الأول فيه بالـ rowspan.</p>
 <h3>Try to Solve (من السلايد)</h3>
 <p>المطلوب تكتب الكود اللي يطلّع الجدول ده:</p>
 ${SOLVE_TABLE}
 <p>الحل (من السلايد اللي بعده):</p>
 ${SOLVE_CODE}
 <p>Monday واخدة صفين (<code>rowspan="2"</code>)، فصف 10:00 AM فيه خليتين بس. و "Web Design Workshop" واخدة عمودين (<code>colspan="2"</code>)، فصف Thursday فيه خليتين بس.</p>
 <h3>colspan ولا rowspan؟</h3>
 <div class="drill" data-drill="span"></div>`,
 example:"جدول حصص الأيام فيه أعمدة والحصص صفوف: مادة \"معمل\" واخدة حصتين ورا بعض يوم الاتنين = خلية واحدة rowspan=\"2\" (بتنزل على صفين). ويوم \"إجازة رسمية\" مكتوب مرة واحدة بعرض كل الأعمدة = colspan.",
 mistake:"إنك تكتب 3 خلايا في الصف اللي تحت خلية فيها rowspan=\"2\". الخلية الممدودة واخدة مكانها في الصف ده، فلو كتبت 3 الجدول هيطلع عمود زيادة ويتلخبط. Spanning cells reduce the number of td needed.",
 linkback:"colspan و rowspan attributes على &lt;td&gt; و &lt;th&gt; من الجزء اللي فات، وبيستخدموا مع tbody و thead عادي.",
 q:{text:"colspan على &lt;td&gt; أو &lt;th&gt; بيعمل إيه؟",opts:["بيفرد الخلية على كذا صف","بيفرد الخلية على كذا عمود","بيغيّر لون الخلية","بيرتب العمود أبجدياً"],correct:1,why:"colspan=\"n\" makes a cell span n columns. والصفوف هي rowspan."}},

{id:"p7",title:"Table Headers للـ Screen Readers: scope و caption",
 idea:"scope=\"col\" بيقول إن الـ header ده لكل الخلايا تحته في العمود، و scope=\"row\" إنه لباقي الصف. من غير scope الـ screen reader بيقول القيم من غير سياق ('Monday, 2:00 PM' بقوا رقمين وخلاص). والـ &lt;caption&gt; بيتقري قبل ما يدخل الجدول.",
 body:`<pre><code>&lt;table&gt;
  &lt;caption&gt;Weekly Office Hours&lt;/caption&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;th scope="col"&gt;Day&lt;/th&gt;
      &lt;th scope="col"&gt;Time&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;
      &lt;th scope="row"&gt;Monday&lt;/th&gt;
      &lt;td&gt;2:00 PM&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
 <ul><li><code>scope="col"</code> tells assistive tech that a header applies to <strong>every cell below it</strong> in that column.</li>
 <li><code>scope="row"</code> does the same for a header that labels <strong>the rest of its row</strong> — common when rows have titles.</li>
 <li>Without scope, a screen reader announces cell values with no context — 'Monday, 2:00 PM' becomes just two numbers.</li>
 <li><code>&lt;caption&gt;</code> names the whole table, and is announced before a screen reader even enters it.</li></ul>`,
 example:"لو حد بيقرالك جدول مواعيد الدكاترة في التليفون: \"الاتنين، 2 الضهر\" مش مفهومة. لكن \"اليوم: الاتنين، الميعاد: 2 الضهر\" مفهومة. الـ scope هو اللي بيخلي الـ screen reader يقول \"اليوم\" و\"الميعاد\".",
 mistake:"افتكار إن &lt;th&gt; ممكن يبقى في أول عمود بس. المثال فيه &lt;th scope=\"row\"&gt;Monday&lt;/th&gt; جوه tbody: header للصف. وكمان افتكار إن scope بيغيّر الشكل: هو للـ assistive tech بس.",
 linkback:"&lt;caption&gt; من الجزء 5 (read first by screen readers). هنا السبب العملي: بيتقري قبل ما المستخدم يدخل الجدول.",
 q:{text:"أنهي element بيدي الجدول عنوان ظاهر والـ screen reader بيقوله قبل محتوى الجدول؟",opts:["&lt;thead&gt;","&lt;caption&gt;","&lt;th&gt;","&lt;legend&gt;"],correct:1,why:"&lt;caption&gt; names the whole table, and is announced before a screen reader even enters it. (&lt;legend&gt; للـ fieldset.)"}},

{id:"p8",title:"الـ Forms و الـ &lt;form&gt; Element",
 idea:"الـ forms هي طريقة المستخدم الأساسية يبعت داتا للسيرفر (search، login، checkout، contact). &lt;form&gt; بيلف الـ controls: action = الـ URL اللي الداتا بتتبعتله، و method = GET أو POST. النهارده HTML بس؛ السيرفر Week 9 والـ validation بـ JS Week 7.",
 body:`<ul><li>Forms let users <strong>send data to a server</strong>: search boxes, login screens, checkout pages, contact forms.</li>
 <li>Today we build the <strong>HTML structure only</strong>; real submission handling requires a back-end (Node.js/Express, Week 9) and validation logic (JavaScript, Week 7).</li>
 <li>Understanding forms deeply now makes both of those future topics far easier to grasp.</li></ul>
 <p>السلايد بيرسم 3 خطوات: ① User fills form (Client) ← ② Submits data (HTTP request) ← ③ Server processes it (Week 9-10).</p>
 <h3>The &lt;form&gt; Element</h3>
 <ul><li><code>&lt;form&gt;</code> wraps all related input controls and defines where/how the data is sent.</li>
 <li><code>action="..."</code> specifies the <strong>URL</strong> the data is sent to when submitted.</li>
 <li><code>method="..."</code> specifies the <strong>HTTP method</strong> used — typically GET or POST.</li>
 <li>Without a real back-end yet, our lab forms will point action to a placeholder — we'll wire up a true server in Week 9.</li></ul>`,
 example:"الفورم زي ظرف جواب: الـ inputs هي الورق اللي جواه، و action هو العنوان المكتوب على الظرف، و method هو طريقة الإرسال (كارت بوستال الكل يشوفه = GET، ولا ظرف مقفول = POST).",
 mistake:"افتكار إن الفورم بيعالج الداتا بنفسه. HTML بتجمع وتبعت بس؛ المعالجة محتاجة back-end (Node.js/Express، Week 9). عشان كده فورم الـ lab بيعمل reload للصفحة بس.",
 linkback:"الـ action و name=value من Lab 1 (جزء 13). والإرسال نفسه HTTP request (Week 1 جزء 12).",
 q:{text:"في &lt;form action=\"/register\" method=\"post\"&gt;، الـ action بيحدد:",opts:["طريقة الإرسال","الـ URL اللي الداتا بتتبعتله","اسم الفورم","شكل الزرار"],correct:1,why:"action specifies the URL the data is sent to. والطريقة هي method."}},

{id:"p9",title:"Input Types، و name و id و placeholder",
 idea:"أنواع input: text و email (الـ browser بيتأكد من @) و password (بيخبي الحروف) و number و checkbox و radio و date. والـ name أساسي: هو الـ key اللي القيمة بتتبعت تحته. الـ id لربط الـ label. والـ placeholder تلميح مش بديل للـ label.",
 body:`<table><tr><th>&lt;input type="..."&gt;</th><th>Used For</th></tr>
 <tr><td><code>text</code></td><td>General single-line text</td></tr>
 <tr><td><code>email</code></td><td>Email address (browsers validate the @ format)</td></tr>
 <tr><td><code>password</code></td><td>Masks the typed characters</td></tr>
 <tr><td><code>number</code></td><td>Numeric input, often with min/max</td></tr>
 <tr><td><code>checkbox</code></td><td>One or more independent yes/no choices</td></tr>
 <tr><td><code>radio</code></td><td>Exactly one choice from a group</td></tr>
 <tr><td><code>date</code></td><td>A calendar date picker</td></tr></table>
 <h3>Writing Input Elements</h3>
 <ul><li><code>&lt;input&gt;</code> is a void element — its behavior is entirely controlled by its attributes.</li>
 <li>The <strong>name</strong> attribute is essential: it becomes the <strong>key under which the value is sent</strong> to the server.</li>
 <li>The <strong>id</strong> attribute is used to connect the input to its <code>&lt;label&gt;</code> — <strong>do not confuse id with name</strong>.</li>
 <li><strong>placeholder</strong> shows greyed-out hint text inside an empty field — it is not a substitute for a real label.</li></ul>
 <pre><code>&lt;input type="text"
       id="fullname"
       name="fullname"
       placeholder="Jane Doe"&gt;</code></pre>
 <h3>name ولا id ولا placeholder؟</h3>
 <div class="drill" data-drill="nid"></div>`,
 example:"name زي اسم الخانة في ملف Excel اللي الموظف بيستلمه (\"fullname: Jane Doe\"). id زي رقم الخانة على الاستمارة عشان العنوان المطبوع جنبها يشاور عليها. placeholder زي المثال المكتوب بالرمادي \"مثال: أحمد محمد\".",
 mistake:"Forgotten name attributes (من الـ Watch out). input من غير name مش هيتبعت للسيرفر خالص، حتى لو المستخدم كتب فيه. والـ id مش بديل: الـ id للـ label، والـ name للسيرفر.",
 linkback:"Lab 2 (جزء 1) استخدم email و tel و date و number و file. هنا الإضافة password (masks the typed characters) وإن email بيتأكد من الـ @.",
 q:{text:"أنهي attribute هو الـ key اللي قيمة الـ input بتتبعت تحته للسيرفر؟",opts:["id","name","placeholder","type"],correct:1,why:"The name attribute is essential: it becomes the key under which the value is sent to the server."}},

{id:"p10",title:"الـ Labels، و Checkbox و Radio و File",
 idea:"&lt;label for=\"id\"&gt; بيربط النص بالـ input، والضغط على النص بيعمل focus أو toggle. الـ placeholder مش label (بيختفي ومش بيتعامل كـ label). Checkboxes مستقلين، و radio بنفس الـ name = اختيار واحد. و type=\"file\" محتاج الـ form يبقى enctype=\"multipart/form-data\" وإلا الملف مش هيتبعت.",
 body:`<h3>Labels: Don't Skip Them</h3>
 <ul><li><code>&lt;label for="id"&gt;Text&lt;/label&gt;</code> associates a text label with a specific input by <strong>matching the input's id</strong>.</li>
 <li>Clicking or tapping the label text <strong>focuses (or toggles)</strong> the associated input — a real usability benefit, not just accessibility.</li>
 <li>A placeholder is not an accessible substitute for a label: it disappears once the user starts typing, and many assistive technologies don't treat it as a label.</li>
 <li>Every input in your lab's contact form today must have a properly associated <code>&lt;label&gt;</code>.</li></ul>
 <pre><code>&lt;label for="email"&gt;Email Address&lt;/label&gt;
&lt;input type="email" id="email" name="email"&gt;</code></pre>
 <h3>Checkboxes, Radio Buttons &amp; File Uploads</h3>
 <pre><code>&lt;!-- Checkbox: zero, one or many --&gt;
&lt;input type="checkbox" id="veg" name="diet" value="vegetarian"&gt;
&lt;label for="veg"&gt;Vegetarian&lt;/label&gt;

&lt;!-- Radio: same name = pick one --&gt;
&lt;input type="radio" id="sizeS" name="size" value="small"&gt;
&lt;label for="sizeS"&gt;Small&lt;/label&gt;
&lt;input type="radio" id="sizeM" name="size" value="medium"&gt;
&lt;label for="sizeM"&gt;Medium&lt;/label&gt;

&lt;!-- File upload --&gt;
&lt;input type="file" id="resume" name="resume" accept=".pdf,.docx"&gt;</code></pre>
 <ul><li>Checkboxes are <strong>independent</strong> — any number of them can be checked, so each needs its own value sent under a shared or individual name.</li>
 <li>Radio buttons only make sense in groups: giving several inputs the <strong>same name</strong> attribute is what makes them mutually exclusive.</li>
 <li><code>type="file"</code> needs its enclosing <code>&lt;form&gt;</code> to set <code>enctype="multipart/form-data"</code>, or the browser will <strong>not actually send the file's contents</strong>.</li></ul>
 <p>(شرح إضافي) <code>accept=".pdf,.docx"</code> بيخلي نافذة اختيار الملف تعرض الصيغ دي بس.</p>`,
 example:"جرّب في أي فورم: لما تدوس على كلمة \"I agree\" جنب checkbox، الـ checkbox بيتعلّم. ده الـ label for شغال. ولو الكلمة مش label هتضطر تدوس على المربع الصغير نفسه بالظبط، وده صعب على الموبايل.",
 mistake:"Placeholder instead of label (من الـ Watch out). الـ placeholder بيختفي أول ما تكتب فتنسى الخانة دي كانت لإيه، والـ screen readers مش بتعتبره label. وكمان إنك تنسى enctype مع file: الملف مش هيتبعت.",
 linkback:"radio بنفس الـ name و checkbox بنفس الـ name شفناهم في فورم الوظيفة في Lab 2 (جزء 1 و 2).",
 q:{text:"إزاي الـ &lt;label&gt; بيترابط بالـ &lt;input&gt; بتاعه؟",opts:["الـ label بيطابق الـ class","الـ for بتاع الـ label بيطابق الـ id بتاع الـ input","الـ name بتاع الـ label بيطابق الـ name","مش محتاجين ربط لو جنب بعض"],correct:1,why:"&lt;label for=\"id\"&gt; associates a text label with a specific input by matching the input's id."}},

{id:"p11",title:"Textarea و Select",
 idea:"&lt;textarea&gt; صندوق نص متعدد السطور بيتكبّر (رسايل، تعليقات). &lt;select&gt; قايمة منسدلة وكل اختيار &lt;option&gt; جواها (وليه value). الاتنين محتاجين label. و rows و cols بيقترحوا حجم مبدئي بس، مش بيحددوا كمية النص.",
 body:`<ul><li><code>&lt;textarea&gt;</code> provides a <strong>resizable multi-line</strong> text box — used for messages, comments, and longer input.</li>
 <li><code>&lt;select&gt;</code> creates a dropdown list; each choice is an <code>&lt;option&gt;</code> inside it.</li>
 <li>Both need proper <code>&lt;label&gt;</code> associations, exactly like <code>&lt;input&gt;</code>.</li>
 <li>The <code>rows</code> and <code>cols</code> attributes on <code>&lt;textarea&gt;</code> suggest an initial size but <strong>do not limit</strong> how much text can be typed.</li></ul>
 <pre><code>&lt;label for="msg"&gt;Message&lt;/label&gt;
&lt;textarea id="msg" name="msg" rows="4"&gt;&lt;/textarea&gt;

&lt;label for="topic"&gt;Topic&lt;/label&gt;
&lt;select id="topic" name="topic"&gt;
  &lt;option value="support"&gt;Support&lt;/option&gt;
  &lt;option value="sales"&gt;Sales&lt;/option&gt;
&lt;/select&gt;</code></pre>
 <p>(شرح إضافي) لو المستخدم اختار "Support"، اللي بيتبعت <code>topic=support</code> (الـ value)، مش النص الظاهر.</p>`,
 example:"خانة \"اكتب شكوتك\" في موقع شركة الكهربا = textarea (ممكن تكتب صفحة). \"اختار المحافظة\" = select. وrows=\"4\" زي مقاس الورقة اللي قدامك، مش حد أقصى للكلام.",
 mistake:"افتكار إن rows=\"4\" بيمنع المستخدم يكتب أكتر من 4 سطور. rows و cols suggest an initial size but do not limit. لو عايز حد أقصى استخدم maxlength (الجزء الجاي).",
 linkback:"textarea و select من Lab 1 (جزء 13). الجديد: option ليه value، و rows/cols مش حد.",
 q:{text:"&lt;textarea rows=\"4\"&gt;: المستخدم يقدر يكتب أكتر من 4 سطور؟",opts:["لأ، rows حد أقصى","أيوه، rows حجم مبدئي بس","بس لو فيه cols","لأ، الفورم مش هيتبعت"],correct:1,why:"rows and cols suggest an initial size but do not limit how much text can be typed."}},

{id:"p12",title:"Validation Attributes الجاهزة",
 idea:"required: مفيش إرسال والخانة فاضية. pattern=\"regex\": الشكل لازم يطابق (زي 10 أرقام). minlength/maxlength للطول، و min/max للأرقام. و title بيشرح الشكل المطلوب. كل ده validation مجاني من غير JavaScript، و Week 7 هتضيف validation مخصص.",
 body:`<ul><li><code>required</code> prevents submission until that field has a value.</li>
 <li><code>pattern="regex"</code> restricts input to match a specific format (e.g., a phone number shape).</li>
 <li><code>minlength</code> / <code>maxlength</code> and <code>min</code> / <code>max</code> constrain text length or numeric range.</li>
 <li>These give free, basic <strong>client-side validation with zero JavaScript</strong> — Week 7 adds fully custom validation logic and messaging on top of this foundation.</li></ul>
 <pre><code>&lt;input type="text" id="phone" name="phone"
       pattern="[0-9]{10}"
       required
       title="Enter 10 digits"&gt;</code></pre>
 <p>(شرح إضافي) <code>[0-9]{10}</code> معناها "رقم من 0 لـ 9، متكرر 10 مرات بالظبط". والـ <code>title</code> بيظهر كـ tooltip وكجزء من رسالة الخطأ، فالمستخدم يعرف الشكل المطلوب بدل "Please match the requested format" بس.</p>
 <h3>أنهي attribute؟</h3>
 <div class="drill" data-drill="val"></div>`,
 example:"رقم الموبايل المصري 11 رقم، فممكن pattern=\"[0-9]{11}\" و title=\"اكتب 11 رقم\". لو حد كتب 10 أرقام، الـ browser يمنع الإرسال ويقوله الشكل المطلوب من غير ولا سطر JavaScript.",
 mistake:"افتكار إن الـ pattern لوحده كفاية. من غير title، الـ browser بيقول رسالة عامة (match the requested format) والمستخدم مش هيعرف الشكل المطلوب. وكمان الـ placeholder مش validation: مش بيمنع حاجة.",
 linkback:"required شفناه في فورم الوظيفة في Lab 2، و min/max على type=\"number\". هنا pattern و minlength/maxlength.",
 q:{text:"أنهي attribute بيمنع إرسال الفورم والخانة فاضية من غير JavaScript؟",opts:["placeholder","required","value","name"],correct:1,why:"required prevents submission until that field has a value."}},

{id:"p13",title:"fieldset و legend، والإرسال",
 idea:"&lt;fieldset&gt; بيجمّع controls مرتبطة شكلاً ومعنىً، و &lt;legend&gt; عنوان المجموعة والـ screen reader بيقراه قبل محتواها (مفيد لمجموعة radio بتمثّل سؤال واحد). و &lt;button type=\"submit\"&gt; أو &lt;input type=\"submit\"&gt; بيبعت كل الحقول اللي ليها name للـ action بالـ method.",
 body:`<h3>Grouping Related Fields</h3>
 <ul><li><code>&lt;fieldset&gt;</code> visually and semantically groups related controls together.</li>
 <li><code>&lt;legend&gt;</code> provides a caption for the group, <strong>read by screen readers before the group's contents</strong>.</li>
 <li>A common use case: grouping a set of radio buttons that represent <strong>one logical question</strong>.</li>
 <li>This is optional for small forms but improves both clarity and accessibility for longer ones.</li></ul>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Contact Method&lt;/legend&gt;
  &lt;input type="radio" id="c1" name="contact" value="email"&gt;
  &lt;label for="c1"&gt;Email&lt;/label&gt;
  &lt;input type="radio" id="c2" name="contact" value="phone"&gt;
  &lt;label for="c2"&gt;Phone&lt;/label&gt;
&lt;/fieldset&gt;</code></pre>
 <h3>Submitting a Form</h3>
 <ul><li><code>&lt;button type="submit"&gt;Send&lt;/button&gt;</code> (or <code>&lt;input type="submit"&gt;</code>) triggers form submission.</li>
 <li>On submit, the browser gathers <strong>every named field's value</strong> and sends it to the form's action URL using its method.</li>
 <li>Without a real back-end, submitting today's lab form (<code>action="#"</code>) simply <strong>reloads the page</strong> — completely expected at this stage.</li>
 <li>Week 9 finally gives us a real Express server to receive and respond to this exact submission.</li></ul>`,
 example:"من غير legend، الـ screen reader بيقول \"Email، radio button. Phone، radio button\" والمستخدم مش عارف السؤال إيه. مع legend بيقول \"Contact Method: Email...\" فيفهم إن ده سؤال \"تحب نتواصل معاك إزاي؟\".",
 mistake:"\"دوست submit والصفحة عملت reload ومفيش حاجة حصلت، يبقى الكود غلط\". لأ: with action=\"#\" it simply reloads the page — completely expected. السيرفر الحقيقي في Week 9.",
 linkback:"fieldset و legend شفناهم في فورم الوظيفة في Lab 2 (جزء 1). وهنا السبب: الـ legend بيتقري قبل المجموعة (سؤال 3 في الـ Worksheet).",
 q:{text:"إيه المشكلة اللي fieldset و legend بيحلوها لمجموعة radio buttons؟",opts:["بيخلوا الـ radios تتبعت أسرع","بيدّوا المجموعة عنوان (السؤال) بيتقري قبل الاختيارات، فتبقى مفهومة","بيسمحوا باختيار أكتر من واحد","بيخفوا الاختيارات"],correct:1,why:"&lt;legend&gt; provides a caption for the group, read by screen readers before the group's contents."}},

{id:"p14",title:"GET مقابل POST",
 idea:"GET: الداتا بتتلزق في الـ URL كـ query string، ظاهرة في شريط العنوان والـ history، ومناسب للطلبات غير الحساسة اللي بتقرا بس (search). POST: الداتا في الـ request body، مش ظاهرة في العنوان، ومناسب للحساس أو اللي بيغيّر داتا (login، contact).",
 body:`<table><tr><th>GET</th><th>POST</th></tr>
 <tr><td>Data appended to the URL as a <strong>query string</strong></td><td>Data sent in the <strong>request body</strong>, not the URL</td></tr>
 <tr><td>Visible in the address bar and browser history</td><td>Not visible in the address bar</td></tr>
 <tr><td>Best for non-sensitive, <strong>read-only</strong> requests (e.g. search)</td><td>Best for <strong>sensitive or data-changing</strong> submissions (e.g. login, contact forms)</td></tr></table>
 <p>(شرح إضافي) فورم search بـ GET ممكن يطلّع URL زي <code>/search?q=html</code>: الـ <code>?q=html</code> هو الـ query من Week 1. وده كمان بيخليك تعمل bookmark أو تبعت لينك البحث لحد.</p>
 <h3>GET ولا POST؟</h3>
 <div class="drill" data-drill="gp"></div>`,
 example:"GET زي كارت بوستال: اللي بيوصله وأي حد في السكة يقدر يقرا المكتوب، وده تمام لو المكتوب \"دوّر لي على html\". POST زي ظرف مقفول: مناسب للباسورد ورسالة شكوى فيها رقم تليفونك.",
 mistake:"إنك تستخدم GET لفورم login. الباسورد هيظهر في الـ URL وفي الـ history (Visible in the address bar and browser history). اللي بيعمل login أو contact أو بيغيّر داتا: POST.",
 linkback:"الـ query string هو جزء الـ query في الـ URL (Week 1 جزء 9: extra parameters)، والـ method هو method الـ HTTP request (GET في Week 1 جزء 13).",
 q:{text:"أنهي HTTP method بيخلي الداتا المبعوتة برّه الـ URL والـ browser history؟",opts:["GET","POST","LINK","HEAD"],correct:1,why:"POST: Data sent in the request body, not the URL. Not visible in the address bar."}},

{id:"p15",title:"الـ Worksheet: أسئلة الـ Short-Answer",
 idea:"الجزء B من Worksheet الأسبوع التالت فيه 5 أسئلة مقالية. الإجابات النموذجية تحت مبنية على المحاضرة.",
 body:`<p>إجابات مقترحة منّا (مش من السلايدات)، اكتبها بأسلوبك.</p>
 <h3>1. مثال مناسب لجدول ومثال مش مناسب (مش من المحاضرة)</h3>
 <p>مناسب: جدول نتايج الدوري (الفريق، لعب، فاز، نقاط): داتا جدولية ليها معنى لو اتقرت صف صف. مش مناسب: استخدام جدول عشان تحط اللوجو جنب القايمة في الـ header؛ ده layout ومكانه CSS (Flexbox/Grid).</p>
 <h3>2. ليه pattern="[0-9]{10}" مفيد، وليه محتاجين title معاه؟</h3>
 <p>الـ pattern بيمنع الإرسال لو الرقم مش 10 أرقام بالظبط، وده validation مجاني من غير JavaScript. والـ title بيشرح للمستخدم الشكل المطلوب ("Enter 10 digits")؛ من غيره الرسالة عامة ومش هيعرف يصلّح إيه.</p>
 <h3>3. fieldset/legend بيحلوا إيه لمجموعة radio buttons؟</h3>
 <p>بيجمّعوا الاختيارات شكلاً ومعنىً كسؤال واحد، والـ legend (السؤال نفسه) بيتقري للـ screen reader قبل الاختيارات، فالمستخدم يعرف "Email / Phone" إجابات على "Contact Method".</p>
 <h3>4. ليه فورم الـ contact بيستخدم POST مش GET؟</h3>
 <p>لأن الداتا (اسم، إيميل، رقم، رسالة) شخصية، و GET بيحطها في الـ URL والـ history. POST بيبعتها في الـ request body، وهو المناسب للطلبات الحساسة أو اللي بتغيّر داتا.</p>
 <h3>5. div جوه span عشان يجمع heading وفقرة</h3>
 <p>غلط لأن &lt;span&gt; inline و &lt;div&gt; (والـ heading والـ paragraph) block، والـ inline element مينفعش يلف block (some elements only accept specific children). المفروض يستخدم &lt;div&gt; كـ container (أو semantic element زي &lt;section&gt; أو &lt;article&gt; لو مناسب).</p>`,
 example:"في سؤال 5 الإجابة الكاملة فيها جزئين: ليه غلط (inline مش بيلف block) + البديل (div أو section). لو كتبت جزء واحد بس هتاخد نص الدرجة.",
 mistake:"في سؤال 1 تدّي \"جدول الحصص\" كمثال: ده من المحاضرة (class schedule). السؤال بيقول not from lecture.",
 linkback:"1 ← جزء 4، 2 ← جزء 12، 3 ← جزء 13، 4 ← جزء 14، 5 ← جزء 1 و 3.",
 q:{text:"زميلك عمل &lt;span&gt;&lt;h2&gt;…&lt;/h2&gt;&lt;p&gt;…&lt;/p&gt;&lt;/span&gt;. التصليح:",opts:["يغيّر الـ span لـ div","يحط span تاني جوه","يغيّر الـ h2 لـ span","مفيش مشكلة"],correct:0,why:"&lt;span&gt; inline مينفعش يلف block (h2 و p). الـ container الصح &lt;div&gt; (generic block)."}}
];

/* ============ The same content in English ============ */
const EN=[
{id:"p1",title:"Nesting rules, and block vs inline again",
 idea:"Tags must close in the reverse order they opened: &lt;p&gt;&lt;strong&gt;…&lt;/strong&gt;&lt;/p&gt; is right, &lt;p&gt;&lt;strong&gt;…&lt;/p&gt;&lt;/strong&gt; is wrong (they cross). Browsers sometimes fix this silently, which hides bugs. Today's div and span are the generic versions of block and inline.",
 body:`<h3>Week 3 at a glance</h3>
 <ul><li><strong>Tables</strong>: use tables only for real row/column data. Use caption, th, thead and tbody for clarity.</li>
 <li><strong>Forms</strong>: every input needs a label. The name attribute is the key sent to the server.</li>
 <li><strong>You will build</strong>: a schedule table and a contact form using required, type and pattern carefully.</li>
 <li><strong>By the end of the week</strong>: tables organize data; forms collect data. They solve different web problems.</li>
 <li><strong>Watch out</strong>: tables for layout, placeholder instead of label, forgotten name attributes.</li></ul>
 <h3>Rules of Nesting</h3>
 <ul><li>If one element sits inside another, the inner element's content is also considered content of the outer element.</li>
 <li>HTML requires elements to be properly nested — closing tags must close in the <strong>reverse order</strong> they were opened.</li>
 <li><code>&lt;p&gt;&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;</code> is valid; <code>&lt;p&gt;&lt;strong&gt;bold&lt;/p&gt;&lt;/strong&gt;</code> is not — the tags cross each other.</li>
 <li>Browsers often try to recover from bad nesting <strong>silently</strong>, which can hide bugs — always nest correctly rather than relying on browser forgiveness.</li></ul>
 <pre><code>&lt;!-- Valid --&gt;
&lt;p&gt;&lt;strong&gt;Important&lt;/strong&gt; text&lt;/p&gt;

&lt;!-- Invalid: tags cross --&gt;
&lt;p&gt;&lt;strong&gt;Important&lt;/p&gt;&lt;/strong&gt;</code></pre>
 <h3>Block vs. Inline, Revisited</h3>
 <ul><li>Block-level elements start on a new line and take the full available width — <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;section&gt;</code>.</li>
 <li>Inline elements flow within surrounding text and are only as wide as their content — <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;span&gt;</code>.</li>
 <li>This distinction determines what you're even <strong>allowed to nest</strong>: some elements only accept specific children.</li>
 <li>Today's two new elements, <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code>, are the <strong>generic versions</strong> of block and inline, respectively.</li></ul>
 <h3>Is this nesting sound?</h3>
 <div class="drill" data-drill="nest"></div>`,
 example:"Nesting is like boxes inside boxes: open a big box with a small box inside, and you must close the small one first, then the big one. You can't close the big box while the small one is still open and half outside.",
 mistake:"\"The page looks fine in Chrome, so the nesting is right.\" No: browsers often try to recover from bad nesting silently, which can hide bugs. Also &lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt; is wrong (worksheet question): a block inside an inline.",
 linkback:"Block and inline come from Week 2 (part 8). New: this split decides what may go inside what.",
 q:{text:"Which is invalid according to the nesting rules?",opts:["&lt;p&gt;&lt;span&gt;text&lt;/span&gt;&lt;/p&gt;","&lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt;","&lt;div&gt;&lt;p&gt;text&lt;/p&gt;&lt;/div&gt;","&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;"],correct:1,why:"A block &lt;p&gt; inside an inline &lt;span&gt;: some elements only accept specific children, and an inline can't wrap a block."}},

{id:"p2",title:"&lt;div&gt;: the generic block container",
 idea:"&lt;div&gt; groups block content into sections and carries no semantic meaning. It's used for layout (a header wrapper, a card, a sidebar). On its own it does nothing visually: its power comes from CSS or JavaScript. Use a semantic element when one fits.",
 body:`<ul><li><code>&lt;div&gt;</code> groups block-level content into sections — it carries <strong>no semantic meaning</strong> of its own.</li>
 <li>Commonly used for layout structuring: wrapping a header's contents, a card component, a sidebar.</li>
 <li>It does <strong>nothing visually by default</strong>; its only power comes from CSS or JavaScript applied to it (Weeks 4-7).</li>
 <li>Prefer a semantic element (header, section, article...) whenever one fits — reach for <code>&lt;div&gt;</code> only when none does.</li></ul>
 <pre><code>&lt;div class="card"&gt;
  &lt;h1&gt;Welcome&lt;/h1&gt;
  &lt;p&gt;This is a paragraph inside a div.&lt;/p&gt;
&lt;/div&gt;</code></pre>`,
 example:"A div is like an unlabelled cardboard box: you can put books in it and carry them together, but nobody knows what's inside until they open it. A &lt;section&gt; is a box labelled \"first-term books\".",
 mistake:"Thinking &lt;div&gt; draws a frame, spacing or colour. It does nothing visually by default: the card in the example only looks like a card once CSS is applied to class=\"card\".",
 linkback:"This is the div Week 2 (part 4) said \"we'll cover in Week 3\", with the same rule: semantic first, div if nothing fits.",
 q:{text:"With no CSS at all, how does &lt;div class=\"card\"&gt; look?",opts:["A card with a border and shadow","Like any ordinary block, nothing special","Hidden","Inline"],correct:1,why:"It does nothing visually by default; its only power comes from CSS or JavaScript applied to it."}},

{id:"p3",title:"&lt;span&gt;: the generic inline container, and div vs span",
 idea:"&lt;span&gt; groups a few words or characters inside a block, with no semantic meaning, and never causes a line break. It's used to colour a word or wrap a value JavaScript will change. div = block for sections of a page; span = inline for a small piece of text.",
 body:`<ul><li><code>&lt;span&gt;</code> groups inline content — a few words or characters within a larger block — again with <strong>no semantic meaning</strong>.</li>
 <li>Common use cases: styling a single word a different color, wrapping a value that JavaScript will update dynamically, marking a small piece of text for scripting.</li>
 <li>Unlike <code>&lt;div&gt;</code>, <code>&lt;span&gt;</code> <strong>never causes a line break</strong>; it flows naturally inside its parent's text.</li>
 <li>We'll use <code>&lt;span&gt;</code> constantly once we reach CSS (Week 4) and JavaScript DOM updates (Week 7).</li></ul>
 <pre><code>&lt;p&gt;
  Your balance is
  &lt;span class="amount"&gt;$240.00&lt;/span&gt;.
&lt;/p&gt;</code></pre>
 <table><tr><th>&lt;div&gt;</th><th>&lt;span&gt;</th></tr>
 <tr><td>Block-level</td><td>Inline</td></tr>
 <tr><td>Groups sections of a page</td><td>Groups a small piece of text</td></tr>
 <tr><td>Causes a line break before/after</td><td>Flows within a sentence</td></tr>
 <tr><td>Example: a card, a header wrapper</td><td>Example: highlighting one word/value</td></tr></table>
 <h3>div or span?</h3>
 <div class="drill" data-drill="ds"></div>`,
 example:"In a banking app: \"Your balance is 240 EGP\". The 240 sits in &lt;span class=\"amount\"&gt; so JavaScript can update it after a transfer without touching the rest of the sentence. The whole card holding the balance, name and photo is a &lt;div class=\"card\"&gt;.",
 mistake:"Putting a &lt;div&gt; inside a &lt;span&gt; to group a heading and paragraph (worksheet question 5). span is inline and can't wrap a block. Correct is &lt;div&gt; (or a semantic element like &lt;section&gt;).",
 linkback:"span is the best-known inline example from Lab 1 (part 14), and div the best-known block example.",
 q:{text:"You want to colour one word mid-sentence without breaking the line. You use:",opts:["&lt;div&gt;","&lt;span&gt;","&lt;section&gt;","&lt;td&gt;"],correct:1,why:"&lt;span&gt;: styling a single word a different color, and it never causes a line break."}},

{id:"p4",title:"When (and when not) to use a table",
 idea:"Tables are for genuinely tabular data (rows and columns of related values, like a timetable or price list). Never use them for layout (a 1990s mistake); that's CSS Grid and Flexbox. The test: does the data make sense read row by row by a screen reader?",
 body:`<ul><li>Tables exist to present <strong>genuinely tabular data</strong>: rows and columns of related values, like a class schedule or a price list.</li>
 <li>Do <strong>NOT</strong> use tables purely for <strong>visual page layout</strong> (positioning a sidebar next to content, for example) — that was a common 1990s/2000s mistake; <strong>CSS Grid and Flexbox</strong> (Week 5) are the correct tools for layout.</li>
 <li>A good test: does the data still make sense <strong>read row-by-row by a screen reader</strong>? If yes, a table is likely appropriate.</li>
 <li>We will build one real table in today's lab: a weekly course schedule.</li></ul>
 <h3>Table or not?</h3>
 <div class="drill" data-drill="tbl"></div>`,
 example:"A train timetable (station, time, train number) = a table: each row makes sense read on its own. Splitting the page into a side column and content = layout, not data, so it's CSS.",
 mistake:"Using a table to put an image beside text or build a sidebar. That's exactly the Watch out: tables for layout. A screen reader then reads the page as a data table and confuses the user.",
 linkback:"Basic tables (tr, td, th) come from Lab 1 (part 11). Here is the rule for when to use them at all.",
 q:{text:"Tables should primarily be used for:",opts:["Positioning a sidebar next to content","Genuinely tabular data (rows/columns of related values)","Building navigation menus","Wrapping the whole page"],correct:1,why:"Tables exist to present genuinely tabular data. Layout is CSS Grid and Flexbox's job."}},

{id:"p5",title:"Table structure: thead, tbody, tfoot and caption",
 idea:"&lt;table&gt; holds &lt;tr&gt; rows containing &lt;td&gt; cells and &lt;th&gt; headers. &lt;thead&gt; wraps the header row, &lt;tbody&gt; the data, &lt;tfoot&gt; the summary row. &lt;caption&gt; titles the whole table and is read first by screen readers. Browsers draw them like a plain table: the benefit is semantics and easier styling later.",
 body:`<h3>Basic Table Structure</h3>
 <ul><li><code>&lt;table&gt;</code> is the container for the entire table.</li>
 <li><code>&lt;tr&gt;</code> defines a table row.</li>
 <li><code>&lt;td&gt;</code> defines a standard data cell within a row.</li>
 <li><code>&lt;th&gt;</code> defines a header cell — bold and centered by default, and <strong>semantically marked</strong> as a header for its row/column.</li></ul>
 <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Day&lt;/th&gt;&lt;th&gt;Topic&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Mon&lt;/td&gt;&lt;td&gt;HTML&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
 <h3>Structuring a Table Properly</h3>
 <ul><li><code>&lt;thead&gt;</code> wraps the header row(s); <code>&lt;tbody&gt;</code> wraps the main data rows; <code>&lt;tfoot&gt;</code> wraps summary/footer rows.</li>
 <li>This structure is optional for tiny tables but <strong>strongly recommended</strong> — it clarifies intent and enables independent styling of headers vs. body (Week 4).</li>
 <li><code>&lt;caption&gt;</code> provides a title for the whole table, <strong>read first by screen readers</strong>.</li>
 <li>Browsers render thead/tbody/tfoot <strong>identically to a flat table</strong> by default — the benefit today is semantic clarity, and later, easier styling.</li></ul>
 <p>The slide draws a "Weekly Schedule" table: the caption on top, the Day/Topic row as thead, the Mon/HTML and Wed/CSS rows as tbody, and "Total: 2 sessions" as tfoot.</p>
 <table><caption>Weekly Schedule</caption><thead><tr><th>Day</th><th>Topic</th></tr></thead><tbody><tr><td>Mon</td><td>HTML</td></tr><tr><td>Wed</td><td>CSS</td></tr></tbody><tfoot><tr><td colspan="2">Total: 2 sessions</td></tr></tfoot></table>`,
 example:"Like a results sheet: the title on top \"First-term results\" (caption), the row of subject names (thead), the student rows (tbody), and an \"Average\" row at the end (tfoot).",
 mistake:"Thinking thead, tbody and tfoot change how the table looks. Browsers render them identically to a flat table by default; the benefit is semantic clarity and easier styling later. Also confusing &lt;caption&gt; (the table's title) with &lt;thead&gt; (the header row).",
 linkback:"&lt;th&gt; bold and centred is from Lab 1 (part 11); new is that it is semantically marked as a header, not just styled.",
 q:{text:"Which element should wrap the header row(s) of a data table?",opts:["&lt;tbody&gt;","&lt;thead&gt;","&lt;tfoot&gt;","&lt;caption&gt;"],correct:1,why:"&lt;thead&gt; wraps the header row(s); &lt;tbody&gt; wraps the main data rows."}},

{id:"p6",title:"colspan and rowspan, and the Try to Solve example",
 idea:"colspan=\"n\" stretches a cell across n columns (like a title as wide as the table). rowspan=\"n\" stretches it down n rows (like one label for several rows). A span means fewer tds in the rows it covers, so sketch the grid on paper first.",
 body:`<ul><li><code>colspan="n"</code> makes a cell span <strong>n columns</strong> — useful for a title row that spans the whole table width.</li>
 <li><code>rowspan="n"</code> makes a cell span <strong>n rows</strong> — useful when one label applies to several rows underneath it.</li>
 <li>Spanning cells <strong>reduce the total number</strong> of <code>&lt;td&gt;</code>/<code>&lt;th&gt;</code> elements needed in that row — plan your grid carefully on paper first.</li>
 <li>Overusing spans can make a table hard to read for screen readers — keep it simple whenever possible.</li></ul>
 <pre><code>&lt;tr&gt;
  &lt;th colspan="2"&gt;Morning Session&lt;/th&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;td rowspan="2"&gt;Room A&lt;/td&gt;
  &lt;td&gt;9:00 - HTML&lt;/td&gt;
&lt;/tr&gt;
&lt;tr&gt;
  &lt;td&gt;10:00 - CSS&lt;/td&gt;
&lt;/tr&gt;</code></pre>
 <p>Note: the third row has only one <code>&lt;td&gt;</code>, because "Room A" occupies its first column through rowspan.</p>
 <h3>Try to Solve (from the slide)</h3>
 <p>Write the code that produces this table:</p>
 ${SOLVE_TABLE}
 <p>The solution (from the following slide):</p>
 ${SOLVE_CODE}
 <p>Monday covers two rows (<code>rowspan="2"</code>), so the 10:00 AM row has only two cells. "Web Design Workshop" covers two columns (<code>colspan="2"</code>), so the Thursday row has only two cells.</p>
 <h3>colspan or rowspan?</h3>
 <div class="drill" data-drill="span"></div>`,
 example:"A timetable with days as columns and periods as rows: a two-period \"lab\" on Monday = one cell with rowspan=\"2\" (it runs down two rows). A \"public holiday\" written once across all the day columns = colspan.",
 mistake:"Writing three cells in the row beneath a rowspan=\"2\" cell. The stretched cell already occupies its slot in that row, so three cells add an extra column and wreck the table. Spanning cells reduce the number of tds needed.",
 linkback:"colspan and rowspan are attributes on &lt;td&gt; and &lt;th&gt; from the previous part, and work alongside thead and tbody.",
 q:{text:"What does colspan on a &lt;td&gt; or &lt;th&gt; do?",opts:["Spans the cell across multiple rows","Spans the cell across multiple columns","Changes the cell's colour","Sorts the column alphabetically"],correct:1,why:"colspan=\"n\" makes a cell span n columns. Rows are rowspan."}},

{id:"p7",title:"Table headers screen readers can use: scope and caption",
 idea:"scope=\"col\" says a header applies to every cell below it in the column; scope=\"row\" says it labels the rest of its row. Without scope, a screen reader announces values without context ('Monday, 2:00 PM' become just two numbers). &lt;caption&gt; is announced before entering the table.",
 body:`<pre><code>&lt;table&gt;
  &lt;caption&gt;Weekly Office Hours&lt;/caption&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;th scope="col"&gt;Day&lt;/th&gt;
      &lt;th scope="col"&gt;Time&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;
      &lt;th scope="row"&gt;Monday&lt;/th&gt;
      &lt;td&gt;2:00 PM&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
 <ul><li><code>scope="col"</code> tells assistive tech that a header applies to <strong>every cell below it</strong> in that column.</li>
 <li><code>scope="row"</code> does the same for a header that labels <strong>the rest of its row</strong> — common when rows have titles.</li>
 <li>Without scope, a screen reader announces cell values with no context — 'Monday, 2:00 PM' becomes just two numbers.</li>
 <li><code>&lt;caption&gt;</code> names the whole table, and is announced before a screen reader even enters it.</li></ul>`,
 example:"If someone reads you the doctors' office-hours table over the phone: \"Monday, 2 pm\" is vague. \"Day: Monday, Time: 2 pm\" is clear. scope is what lets a screen reader say \"Day\" and \"Time\".",
 mistake:"Thinking &lt;th&gt; can only sit in the first row. The example has &lt;th scope=\"row\"&gt;Monday&lt;/th&gt; inside tbody: a row header. Also thinking scope changes the look: it's for assistive tech only.",
 linkback:"&lt;caption&gt; from part 5 (read first by screen readers). Here's the practical reason: it's read before the user enters the table.",
 q:{text:"Which element gives a table a visible title that screen readers announce before the table content?",opts:["&lt;thead&gt;","&lt;caption&gt;","&lt;th&gt;","&lt;legend&gt;"],correct:1,why:"&lt;caption&gt; names the whole table, and is announced before a screen reader even enters it. (&lt;legend&gt; is for fieldset.)"}},

{id:"p8",title:"Forms and the &lt;form&gt; element",
 idea:"Forms are the user's main way to send data to a server (search, login, checkout, contact). &lt;form&gt; wraps the controls: action = the URL the data goes to, method = GET or POST. Today is HTML only; the server comes in Week 9 and JS validation in Week 7.",
 body:`<ul><li>Forms let users <strong>send data to a server</strong>: search boxes, login screens, checkout pages, contact forms.</li>
 <li>Today we build the <strong>HTML structure only</strong>; real submission handling requires a back-end (Node.js/Express, Week 9) and validation logic (JavaScript, Week 7).</li>
 <li>Understanding forms deeply now makes both of those future topics far easier to grasp.</li></ul>
 <p>The slide draws three steps: ① User fills form (Client) → ② Submits data (HTTP request) → ③ Server processes it (Week 9-10).</p>
 <h3>The &lt;form&gt; Element</h3>
 <ul><li><code>&lt;form&gt;</code> wraps all related input controls and defines where/how the data is sent.</li>
 <li><code>action="..."</code> specifies the <strong>URL</strong> the data is sent to when submitted.</li>
 <li><code>method="..."</code> specifies the <strong>HTTP method</strong> used — typically GET or POST.</li>
 <li>Without a real back-end yet, our lab forms will point action to a placeholder — we'll wire up a true server in Week 9.</li></ul>`,
 example:"A form is like a letter: the inputs are the pages inside, action is the address on the envelope, and method is how it's posted (a postcard anyone can read = GET, or a sealed envelope = POST).",
 mistake:"Thinking the form processes the data itself. HTML only collects and sends; processing needs a back-end (Node.js/Express, Week 9). That's why the lab form just reloads the page.",
 linkback:"action and name=value come from Lab 1 (part 13). The sending itself is an HTTP request (Week 1 part 12).",
 q:{text:"In &lt;form action=\"/register\" method=\"post\"&gt;, action specifies:",opts:["How it's sent","The URL the data is sent to","The form's name","The button's look"],correct:1,why:"action specifies the URL the data is sent to. How it's sent is method."}},

{id:"p9",title:"Input types, and name, id and placeholder",
 idea:"Input types: text, email (the browser checks the @), password (masks characters), number, checkbox, radio, date. name is essential: it's the key the value is sent under. id links the label. placeholder is a hint, not a substitute for a label.",
 body:`<table><tr><th>&lt;input type="..."&gt;</th><th>Used For</th></tr>
 <tr><td><code>text</code></td><td>General single-line text</td></tr>
 <tr><td><code>email</code></td><td>Email address (browsers validate the @ format)</td></tr>
 <tr><td><code>password</code></td><td>Masks the typed characters</td></tr>
 <tr><td><code>number</code></td><td>Numeric input, often with min/max</td></tr>
 <tr><td><code>checkbox</code></td><td>One or more independent yes/no choices</td></tr>
 <tr><td><code>radio</code></td><td>Exactly one choice from a group</td></tr>
 <tr><td><code>date</code></td><td>A calendar date picker</td></tr></table>
 <h3>Writing Input Elements</h3>
 <ul><li><code>&lt;input&gt;</code> is a void element — its behavior is entirely controlled by its attributes.</li>
 <li>The <strong>name</strong> attribute is essential: it becomes the <strong>key under which the value is sent</strong> to the server.</li>
 <li>The <strong>id</strong> attribute is used to connect the input to its <code>&lt;label&gt;</code> — <strong>do not confuse id with name</strong>.</li>
 <li><strong>placeholder</strong> shows greyed-out hint text inside an empty field — it is not a substitute for a real label.</li></ul>
 <pre><code>&lt;input type="text"
       id="fullname"
       name="fullname"
       placeholder="Jane Doe"&gt;</code></pre>
 <h3>name, id or placeholder?</h3>
 <div class="drill" data-drill="nid"></div>`,
 example:"name is like the column header in the spreadsheet the clerk receives (\"fullname: Jane Doe\"). id is like the box number on a paper form so the printed caption beside it can point to it. placeholder is the grey sample text \"e.g. Ahmed Mohamed\".",
 mistake:"Forgotten name attributes (from the Watch out). An input without a name isn't sent to the server at all, even if the user typed in it. And id is no substitute: id is for the label, name is for the server.",
 linkback:"Lab 2 (part 1) used email, tel, date, number and file. New here: password (masks the typed characters), and email checking the @.",
 q:{text:"Which attribute is the key under which an input's value is sent to the server?",opts:["id","name","placeholder","type"],correct:1,why:"The name attribute is essential: it becomes the key under which the value is sent to the server."}},

{id:"p10",title:"Labels, and checkbox, radio and file",
 idea:"&lt;label for=\"id\"&gt; links text to an input, and tapping the text focuses or toggles it. A placeholder isn't a label (it vanishes and isn't treated as one). Checkboxes are independent; radios sharing a name = one choice. type=\"file\" needs the form to have enctype=\"multipart/form-data\", or the file isn't sent.",
 body:`<h3>Labels: Don't Skip Them</h3>
 <ul><li><code>&lt;label for="id"&gt;Text&lt;/label&gt;</code> associates a text label with a specific input by <strong>matching the input's id</strong>.</li>
 <li>Clicking or tapping the label text <strong>focuses (or toggles)</strong> the associated input — a real usability benefit, not just accessibility.</li>
 <li>A placeholder is not an accessible substitute for a label: it disappears once the user starts typing, and many assistive technologies don't treat it as a label.</li>
 <li>Every input in your lab's contact form today must have a properly associated <code>&lt;label&gt;</code>.</li></ul>
 <pre><code>&lt;label for="email"&gt;Email Address&lt;/label&gt;
&lt;input type="email" id="email" name="email"&gt;</code></pre>
 <h3>Checkboxes, Radio Buttons &amp; File Uploads</h3>
 <pre><code>&lt;!-- Checkbox: zero, one or many --&gt;
&lt;input type="checkbox" id="veg" name="diet" value="vegetarian"&gt;
&lt;label for="veg"&gt;Vegetarian&lt;/label&gt;

&lt;!-- Radio: same name = pick one --&gt;
&lt;input type="radio" id="sizeS" name="size" value="small"&gt;
&lt;label for="sizeS"&gt;Small&lt;/label&gt;
&lt;input type="radio" id="sizeM" name="size" value="medium"&gt;
&lt;label for="sizeM"&gt;Medium&lt;/label&gt;

&lt;!-- File upload --&gt;
&lt;input type="file" id="resume" name="resume" accept=".pdf,.docx"&gt;</code></pre>
 <ul><li>Checkboxes are <strong>independent</strong> — any number of them can be checked, so each needs its own value sent under a shared or individual name.</li>
 <li>Radio buttons only make sense in groups: giving several inputs the <strong>same name</strong> attribute is what makes them mutually exclusive.</li>
 <li><code>type="file"</code> needs its enclosing <code>&lt;form&gt;</code> to set <code>enctype="multipart/form-data"</code>, or the browser will <strong>not actually send the file's contents</strong>.</li></ul>
 <p>(Extra explanation) <code>accept=".pdf,.docx"</code> makes the file picker show only those formats.</p>`,
 example:"Try it on any form: tap the words \"I agree\" next to a checkbox and the box ticks. That's label for at work. If the words weren't a label you'd have to hit the tiny box exactly, which is hard on a phone.",
 mistake:"Placeholder instead of label (from the Watch out). A placeholder vanishes as soon as you type, so you forget what the field was for, and screen readers don't treat it as a label. Also forgetting enctype with file: the file isn't sent.",
 linkback:"Radios sharing a name and checkboxes sharing a name appeared in the job form in Lab 2 (parts 1 and 2).",
 q:{text:"How is a &lt;label&gt; associated with its &lt;input&gt;?",opts:["The label matches the input's class","The label's for matches the input's id","The label's name matches the input's name","No association is needed if they're adjacent"],correct:1,why:"&lt;label for=\"id\"&gt; associates a text label with a specific input by matching the input's id."}},

{id:"p11",title:"Textarea and select",
 idea:"&lt;textarea&gt; is a resizable multi-line text box (messages, comments). &lt;select&gt; is a dropdown, each choice an &lt;option&gt; (with a value). Both need a label. rows and cols only suggest an initial size; they don't limit the amount of text.",
 body:`<ul><li><code>&lt;textarea&gt;</code> provides a <strong>resizable multi-line</strong> text box — used for messages, comments, and longer input.</li>
 <li><code>&lt;select&gt;</code> creates a dropdown list; each choice is an <code>&lt;option&gt;</code> inside it.</li>
 <li>Both need proper <code>&lt;label&gt;</code> associations, exactly like <code>&lt;input&gt;</code>.</li>
 <li>The <code>rows</code> and <code>cols</code> attributes on <code>&lt;textarea&gt;</code> suggest an initial size but <strong>do not limit</strong> how much text can be typed.</li></ul>
 <pre><code>&lt;label for="msg"&gt;Message&lt;/label&gt;
&lt;textarea id="msg" name="msg" rows="4"&gt;&lt;/textarea&gt;

&lt;label for="topic"&gt;Topic&lt;/label&gt;
&lt;select id="topic" name="topic"&gt;
  &lt;option value="support"&gt;Support&lt;/option&gt;
  &lt;option value="sales"&gt;Sales&lt;/option&gt;
&lt;/select&gt;</code></pre>
 <p>(Extra explanation) If the user picks "Support", what's sent is <code>topic=support</code> (the value), not the visible text.</p>`,
 example:"A \"describe your complaint\" box on a utility company's site = textarea (you could write a page). \"Choose your governorate\" = select. rows=\"4\" is like the size of the sheet in front of you, not a limit on what you can say.",
 mistake:"Thinking rows=\"4\" stops the user typing more than four lines. rows and cols suggest an initial size but do not limit. For a maximum, use maxlength (next part).",
 linkback:"textarea and select are from Lab 1 (part 13). New: option has a value, and rows/cols aren't a limit.",
 q:{text:"&lt;textarea rows=\"4\"&gt;: can the user type more than four lines?",opts:["No, rows is a maximum","Yes, rows is only an initial size","Only if cols is set","No, the form won't send"],correct:1,why:"rows and cols suggest an initial size but do not limit how much text can be typed."}},

{id:"p12",title:"Built-in validation attributes",
 idea:"required: no submission while empty. pattern=\"regex\": the format must match (like 10 digits). minlength/maxlength for length, min/max for numbers. title explains the expected format. All free validation with no JavaScript; Week 7 adds custom validation.",
 body:`<ul><li><code>required</code> prevents submission until that field has a value.</li>
 <li><code>pattern="regex"</code> restricts input to match a specific format (e.g., a phone number shape).</li>
 <li><code>minlength</code> / <code>maxlength</code> and <code>min</code> / <code>max</code> constrain text length or numeric range.</li>
 <li>These give free, basic <strong>client-side validation with zero JavaScript</strong> — Week 7 adds fully custom validation logic and messaging on top of this foundation.</li></ul>
 <pre><code>&lt;input type="text" id="phone" name="phone"
       pattern="[0-9]{10}"
       required
       title="Enter 10 digits"&gt;</code></pre>
 <p>(Extra explanation) <code>[0-9]{10}</code> means "a digit 0–9, repeated exactly 10 times". The <code>title</code> appears as a tooltip and in the error message, so the user learns the required format rather than just "Please match the requested format".</p>
 <h3>Which attribute?</h3>
 <div class="drill" data-drill="val"></div>`,
 example:"An Egyptian mobile number has 11 digits, so pattern=\"[0-9]{11}\" with title=\"Enter 11 digits\". If someone types 10 digits, the browser blocks submission and tells them the expected format, without a line of JavaScript.",
 mistake:"Thinking pattern alone is enough. Without title, the browser shows a generic message (match the requested format) and the user can't tell what's expected. Also, placeholder is not validation: it blocks nothing.",
 linkback:"required appeared in Lab 2's job form, and min/max on type=\"number\". New here: pattern and minlength/maxlength.",
 q:{text:"Which attribute stops a form submitting while a field is empty, without JavaScript?",opts:["placeholder","required","value","name"],correct:1,why:"required prevents submission until that field has a value."}},

{id:"p13",title:"fieldset and legend, and submitting",
 idea:"&lt;fieldset&gt; groups related controls visually and semantically, and &lt;legend&gt; captions the group and is read by screen readers before its contents (useful for radios forming one question). &lt;button type=\"submit\"&gt; or &lt;input type=\"submit\"&gt; sends every named field to the action using the method.",
 body:`<h3>Grouping Related Fields</h3>
 <ul><li><code>&lt;fieldset&gt;</code> visually and semantically groups related controls together.</li>
 <li><code>&lt;legend&gt;</code> provides a caption for the group, <strong>read by screen readers before the group's contents</strong>.</li>
 <li>A common use case: grouping a set of radio buttons that represent <strong>one logical question</strong>.</li>
 <li>This is optional for small forms but improves both clarity and accessibility for longer ones.</li></ul>
 <pre><code>&lt;fieldset&gt;
  &lt;legend&gt;Contact Method&lt;/legend&gt;
  &lt;input type="radio" id="c1" name="contact" value="email"&gt;
  &lt;label for="c1"&gt;Email&lt;/label&gt;
  &lt;input type="radio" id="c2" name="contact" value="phone"&gt;
  &lt;label for="c2"&gt;Phone&lt;/label&gt;
&lt;/fieldset&gt;</code></pre>
 <h3>Submitting a Form</h3>
 <ul><li><code>&lt;button type="submit"&gt;Send&lt;/button&gt;</code> (or <code>&lt;input type="submit"&gt;</code>) triggers form submission.</li>
 <li>On submit, the browser gathers <strong>every named field's value</strong> and sends it to the form's action URL using its method.</li>
 <li>Without a real back-end, submitting today's lab form (<code>action="#"</code>) simply <strong>reloads the page</strong> — completely expected at this stage.</li>
 <li>Week 9 finally gives us a real Express server to receive and respond to this exact submission.</li></ul>`,
 example:"Without a legend, a screen reader says \"Email, radio button. Phone, radio button\" and the user doesn't know the question. With a legend it says \"Contact Method: Email…\", so they understand it's \"how should we contact you?\".",
 mistake:"\"I pressed submit, the page reloaded and nothing happened, so my code is wrong.\" No: with action=\"#\" it simply reloads the page — completely expected. The real server comes in Week 9.",
 linkback:"fieldset and legend appeared in Lab 2's job form (part 1). Here is the reason: the legend is read before the group (worksheet question 3).",
 q:{text:"What problem do fieldset and legend solve for a group of radio buttons?",opts:["They make radios send faster","They give the group a title (the question) read before the options, so it makes sense","They allow multiple selections","They hide the options"],correct:1,why:"&lt;legend&gt; provides a caption for the group, read by screen readers before the group's contents."}},

{id:"p14",title:"GET vs POST",
 idea:"GET: data is appended to the URL as a query string, visible in the address bar and history; suited to non-sensitive, read-only requests (search). POST: data goes in the request body, not visible in the address; suited to sensitive or data-changing submissions (login, contact).",
 body:`<table><tr><th>GET</th><th>POST</th></tr>
 <tr><td>Data appended to the URL as a <strong>query string</strong></td><td>Data sent in the <strong>request body</strong>, not the URL</td></tr>
 <tr><td>Visible in the address bar and browser history</td><td>Not visible in the address bar</td></tr>
 <tr><td>Best for non-sensitive, <strong>read-only</strong> requests (e.g. search)</td><td>Best for <strong>sensitive or data-changing</strong> submissions (e.g. login, contact forms)</td></tr></table>
 <p>(Extra explanation) A GET search form might produce a URL like <code>/search?q=html</code>: <code>?q=html</code> is Week 1's query. That also lets you bookmark or share the search link.</p>
 <h3>GET or POST?</h3>
 <div class="drill" data-drill="gp"></div>`,
 example:"GET is a postcard: the postman and anyone along the way can read it, which is fine if it says \"search for html\". POST is a sealed envelope: right for a password or a complaint with your phone number.",
 mistake:"Using GET for a login form. The password ends up in the URL and the history (visible in the address bar and browser history). Anything doing login, contact or changing data: POST.",
 linkback:"The query string is the URL's query part (Week 1 part 9: extra parameters), and method is the HTTP request's method (GET in Week 1 part 13).",
 q:{text:"Which HTTP method keeps submitted data out of the URL and browser history?",opts:["GET","POST","LINK","HEAD"],correct:1,why:"POST: data sent in the request body, not the URL. Not visible in the address bar."}},

{id:"p15",title:"Worksheet: the short-answer questions",
 idea:"Part B of the Week 3 worksheet has five written questions. The model answers below are built on the lecture.",
 body:`<p>Our suggested answers (not from the slides); write them in your own words.</p>
 <h3>1. An appropriate and an inappropriate use of a table (not from lecture)</h3>
 <p>Appropriate: a league table (team, played, won, points): tabular data that makes sense read row by row. Inappropriate: using a table to put the logo beside the menu in the header; that's layout and belongs to CSS (Flexbox/Grid).</p>
 <h3>2. Why pattern="[0-9]{10}" helps, and why title is still needed</h3>
 <p>The pattern blocks submission unless the number is exactly 10 digits: free validation without JavaScript. The title tells the user the expected format ("Enter 10 digits"); without it the message is generic and they can't tell what to fix.</p>
 <h3>3. What fieldset/legend solve for a group of radio buttons</h3>
 <p>They group the options visually and semantically as one question, and the legend (the question itself) is read to screen readers before the options, so the user knows "Email / Phone" answer "Contact Method".</p>
 <h3>4. Why a contact form uses POST, not GET</h3>
 <p>The data (name, email, phone, message) is personal, and GET puts it in the URL and history. POST sends it in the request body, which suits sensitive or data-changing submissions.</p>
 <h3>5. A div inside a span to group a heading and paragraph</h3>
 <p>Invalid because &lt;span&gt; is inline while &lt;div&gt; (and the heading and paragraph) are block, and an inline element can't wrap a block (some elements only accept specific children). They should use &lt;div&gt; as the container (or a semantic element like &lt;section&gt; or &lt;article&gt; if one fits).</p>`,
 example:"In question 5 a full answer has two halves: why it's wrong (inline can't wrap block) + the alternative (div or section). Give only one and you get half the marks.",
 mistake:"Answering question 1 with \"a class timetable\": that's from the lecture (class schedule). The question says not from lecture.",
 linkback:"1 → part 4, 2 → part 12, 3 → part 13, 4 → part 14, 5 → parts 1 and 3.",
 q:{text:"A teammate wrote &lt;span&gt;&lt;h2&gt;…&lt;/h2&gt;&lt;p&gt;…&lt;/p&gt;&lt;/span&gt;. The fix:",opts:["Change the span to a div","Put another span inside","Change the h2 to a span","No problem"],correct:0,why:"An inline &lt;span&gt; can't wrap blocks (h2 and p). The right container is &lt;div&gt; (the generic block)."}}
];

const LECTURE={
key:"web-programming/03",
title:"Web Programming - Week 3",
course:{ar:"Web & Network Programming",en:"Web & Network Programming"},
number:3,
meta:{
 ar:{title:"مذاكرة Web Programming · Week 3",
     sub:"HTML Fundamentals II: nesting, div &amp; span, tables, forms · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · شرح بالعامية والمصطلحات بالإنجليزي",
     foot:'المحتوى مأخوذ من سلايدات <span class="en">CSC3101 Week 3</span> ومن الـ <span class="en">Week 3 Worksheet</span> (ECU). إجابات الـ short-answer اقتراح مننا.'},
 en:{title:"Web Programming · Week 3",
     sub:"HTML Fundamentals II: nesting, div &amp; span, tables, forms · CSC3101 · Dr. Asmaa Hekal &amp; Dr. Sherif Aboul · study guide",
     foot:'Content from the <span class="en">CSC3101 Week 3</span> slides and the <span class="en">Week 3 Worksheet</span> (ECU). The short-answer model answers are ours.'}
},
parts:{ar:AR,en:EN},

drills:{
 nest:{choices:[{v:"Y",label:"Valid"},{v:"N",label:"Invalid"}],
  ar:[
   {t:"&lt;p&gt;&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;",a:"Y",why:"اتقفلوا بعكس الترتيب."},
   {t:"&lt;p&gt;&lt;strong&gt;bold&lt;/p&gt;&lt;/strong&gt;",a:"N",why:"the tags cross each other."},
   {t:"&lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt;",a:"N",why:"block جوه inline."},
   {t:"&lt;div&gt;&lt;p&gt;text&lt;/p&gt;&lt;/div&gt;",a:"Y",why:"block جوه block عادي."},
   {t:"&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;",a:"Y",why:"الـ li جوه ul."},
   {t:"&lt;em&gt;&lt;a href=\"#\"&gt;link&lt;/em&gt;&lt;/a&gt;",a:"N",why:"اتقفلوا بنفس الترتيب مش بعكسه: متقاطعين."}],
  en:[
   {t:"&lt;p&gt;&lt;strong&gt;bold&lt;/strong&gt;&lt;/p&gt;",a:"Y",why:"Closed in reverse order."},
   {t:"&lt;p&gt;&lt;strong&gt;bold&lt;/p&gt;&lt;/strong&gt;",a:"N",why:"The tags cross each other."},
   {t:"&lt;span&gt;&lt;p&gt;text&lt;/p&gt;&lt;/span&gt;",a:"N",why:"A block inside an inline."},
   {t:"&lt;div&gt;&lt;p&gt;text&lt;/p&gt;&lt;/div&gt;",a:"Y",why:"A block inside a block is fine."},
   {t:"&lt;ul&gt;&lt;li&gt;text&lt;/li&gt;&lt;/ul&gt;",a:"Y",why:"li inside ul."},
   {t:"&lt;em&gt;&lt;a href=\"#\"&gt;link&lt;/em&gt;&lt;/a&gt;",a:"N",why:"Closed in the same order, not reverse: they cross."}]},
 ds:{choices:[{v:"D",label:"&lt;div&gt;"},{v:"S",label:"&lt;span&gt;"}],
  ar:[
   {t:"تلوين كلمة \"خصم\" بالأحمر جوه جملة",a:"S",why:"styling a single word."},
   {t:"كارت منتج فيه صورة واسم وسعر",a:"D",why:"a card component."},
   {t:"رقم الرصيد اللي JavaScript هيحدّثه",a:"S",why:"wrapping a value that JavaScript will update."},
   {t:"wrapper لمحتويات الـ header",a:"D",why:"wrapping a header's contents."},
   {t:"تجميع heading وفقرة لستايل مشترك",a:"D",why:"block content؛ الـ span مينفعش يلف block."}],
  en:[
   {t:"Colouring the word \"discount\" red mid-sentence",a:"S",why:"Styling a single word."},
   {t:"A product card with an image, name and price",a:"D",why:"A card component."},
   {t:"The balance figure JavaScript will update",a:"S",why:"Wrapping a value that JavaScript will update."},
   {t:"A wrapper for the header's contents",a:"D",why:"Wrapping a header's contents."},
   {t:"Grouping a heading and paragraph for shared styling",a:"D",why:"Block content; a span can't wrap blocks."}]},
 tbl:{choices:[{v:"T",label:{ar:"Table مناسب",en:"Table fits"}},{v:"N",label:{ar:"مش table (CSS)",en:"Not a table (CSS)"}}],
  ar:[
   {t:"قايمة أسعار المنتجات (المنتج، السعر، الكمية)",a:"T",why:"a price list: genuinely tabular data."},
   {t:"حط sidebar جنب المحتوى",a:"N",why:"visual page layout ← CSS Grid / Flexbox."},
   {t:"نتايج امتحان (الطالب، الدرجة، التقدير)",a:"T",why:"صفوف وأعمدة من قيم مرتبطة."},
   {t:"حط اللوجو جنب القايمة في الـ header",a:"N",why:"layout مش داتا."},
   {t:"جدول الحصص الأسبوعي",a:"T",why:"a class schedule."}],
  en:[
   {t:"A product price list (product, price, quantity)",a:"T",why:"A price list: genuinely tabular data."},
   {t:"Placing a sidebar next to the content",a:"N",why:"Visual page layout → CSS Grid / Flexbox."},
   {t:"Exam results (student, mark, grade)",a:"T",why:"Rows and columns of related values."},
   {t:"Putting the logo beside the menu in the header",a:"N",why:"Layout, not data."},
   {t:"The weekly timetable",a:"T",why:"A class schedule."}]},
 span:{choices:[{v:"C",label:"colspan"},{v:"R",label:"rowspan"}],
  ar:[
   {t:"عنوان \"Morning Session\" بعرض عمودين",a:"C",why:"a title row that spans the table width."},
   {t:"\"Room A\" تنطبق على حصتين تحت بعض",a:"R",why:"one label applies to several rows underneath."},
   {t:"Monday في المثال واخدة صفين",a:"R",why:"&lt;td rowspan=\"2\"&gt;Monday&lt;/td&gt;."},
   {t:"\"Web Design Workshop\" واخدة عمودين Time و Subject",a:"C",why:"&lt;td colspan=\"2\"&gt;."}],
  en:[
   {t:"A \"Morning Session\" title two columns wide",a:"C",why:"A title row that spans the table width."},
   {t:"\"Room A\" applying to two periods one under the other",a:"R",why:"One label applies to several rows underneath."},
   {t:"Monday in the example covering two rows",a:"R",why:"&lt;td rowspan=\"2\"&gt;Monday&lt;/td&gt;."},
   {t:"\"Web Design Workshop\" covering the Time and Subject columns",a:"C",why:"&lt;td colspan=\"2\"&gt;."}]},
 nid:{choices:[{v:"name",label:"name"},{v:"id",label:"id"},{v:"ph",label:"placeholder"}],
  ar:[
   {t:"الـ key اللي القيمة بتتبعت تحته للسيرفر",a:"name",why:"it becomes the key under which the value is sent."},
   {t:"اللي الـ label for بيطابقه",a:"id",why:"used to connect the input to its &lt;label&gt;."},
   {t:"نص رمادي \"Jane Doe\" بيختفي لما تكتب",a:"ph",why:"greyed-out hint text."},
   {t:"لو نسيته، الحقل مش هيتبعت خالص",a:"name",why:"forgotten name attributes."}],
  en:[
   {t:"The key the value is sent under to the server",a:"name",why:"It becomes the key under which the value is sent."},
   {t:"What label for matches",a:"id",why:"Used to connect the input to its &lt;label&gt;."},
   {t:"Grey \"Jane Doe\" text that vanishes as you type",a:"ph",why:"Greyed-out hint text."},
   {t:"Forget it and the field isn't sent at all",a:"name",why:"Forgotten name attributes."}]},
 val:{choices:[{v:"req",label:"required"},{v:"pat",label:"pattern"},{v:"len",label:"minlength/maxlength"},{v:"mm",label:"min/max"}],
  ar:[
   {t:"الإيميل لازم يتكتب قبل الإرسال",a:"req",why:"prevents submission until that field has a value."},
   {t:"الرقم القومي 14 رقم بالظبط",a:"pat",why:"restricts input to match a specific format: [0-9]{14}."},
   {t:"الباسورد من 8 لـ 20 حرف",a:"len",why:"constrain text length."},
   {t:"السن من 18 لـ 60",a:"mm",why:"numeric range."}],
  en:[
   {t:"The email must be filled in before sending",a:"req",why:"Prevents submission until that field has a value."},
   {t:"A national ID of exactly 14 digits",a:"pat",why:"Restricts input to a specific format: [0-9]{14}."},
   {t:"A password of 8 to 20 characters",a:"len",why:"Constrains text length."},
   {t:"Age from 18 to 60",a:"mm",why:"A numeric range."}]},
 gp:{choices:[{v:"G",label:"GET"},{v:"P",label:"POST"}],
  ar:[
   {t:"فورم search",a:"G",why:"non-sensitive, read-only requests (e.g. search)."},
   {t:"فورم login",a:"P",why:"sensitive."},
   {t:"فورم contact فيه رقم تليفونك",a:"P",why:"e.g. login, contact forms."},
   {t:"فلتر منتجات حسب السعر وعايز تعمل bookmark للنتيجة",a:"G",why:"الداتا في الـ URL فتقدر تحفظ اللينك، وهي read-only."},
   {t:"فورم تغيير الباسورد",a:"P",why:"sensitive و data-changing."}],
  en:[
   {t:"A search form",a:"G",why:"Non-sensitive, read-only requests (e.g. search)."},
   {t:"A login form",a:"P",why:"Sensitive."},
   {t:"A contact form with your phone number",a:"P",why:"E.g. login, contact forms."},
   {t:"A product filter by price whose result you want to bookmark",a:"G",why:"The data is in the URL so the link can be saved, and it's read-only."},
   {t:"A change-password form",a:"P",why:"Sensitive and data-changing."}]}
},

final:{
ar:[
 {text:"أنهي container مناسب لحتة نص صغيرة inline عايز تستايلها أو تعمل عليها script؟",opts:["&lt;div&gt;","&lt;span&gt;","&lt;section&gt;","&lt;td&gt;"],correct:1,part:"p3",why:"&lt;span&gt; groups inline content — a few words or characters."},
 {text:"الـ closing tags لازم تتقفل:",opts:["بنفس ترتيب الفتح","بعكس ترتيب الفتح","بأي ترتيب","في آخر الملف"],correct:1,part:"p1",why:"closing tags must close in the reverse order they were opened."},
 {text:"الـ browser صلّح nesting غلط بصمت. ده:",opts:["ميزة، مش محتاج تصلّح","ممكن يخبّي bugs، فلازم تكتب nesting صح","معناه إن الكود valid","بيحصل في Firefox بس"],correct:1,part:"p1",why:"Browsers often try to recover from bad nesting silently, which can hide bugs."},
 {text:"&lt;div&gt; ملوش:",opts:["closing tag","semantic meaning","مكان في الـ body","attributes"],correct:1,part:"p2",why:"it carries no semantic meaning of its own."},
 {text:"البديل الصح للـ tables في الـ page layout:",opts:["&lt;frameset&gt;","CSS Grid و Flexbox","&lt;div&gt; من غير CSS","مفيش بديل"],correct:1,part:"p4",why:"CSS Grid and Flexbox (Week 5) are the correct tools for layout."},
 {text:"صف ملخص زي \"Total: 2 sessions\" بيتحط في:",opts:["&lt;thead&gt;","&lt;tbody&gt;","&lt;tfoot&gt;","&lt;caption&gt;"],correct:2,part:"p5",why:"&lt;tfoot&gt; wraps summary/footer rows."},
 {text:"خلية فيها rowspan=\"2\" في الصف الأول. الصف التاني جدول 3 أعمدة هيبقى فيه كام &lt;td&gt;؟",opts:["3","2","1","4"],correct:1,part:"p6",why:"Spanning cells reduce the total number of td needed: الخلية الممدودة واخدة عمود في الصف التاني."},
 {text:"&lt;th scope=\"row\"&gt;Monday&lt;/th&gt; معناه:",opts:["Monday عنوان العمود كله","Monday بيوصف باقي الصف","Monday مخفي","Monday ممدود على صفين"],correct:1,part:"p7",why:"scope=\"row\" does the same for a header that labels the rest of its row."},
 {text:"الـ method attribute في &lt;form&gt;:",opts:["URL الإرسال","HTTP method (GET أو POST)","اسم الفورم","نوع الـ encoding"],correct:1,part:"p8",why:"method specifies the HTTP method used — typically GET or POST."},
 {text:"أنهي input type بيخبي الحروف اللي بتتكتب؟",opts:["text","email","password","hidden"],correct:2,part:"p9",why:"password: Masks the typed characters."},
 {text:"أنهي input type بيدّي numeric spinner و validation بسيط في المتصفحات الحديثة؟",opts:["type=\"text\"","type=\"number\"","type=\"email\"","type=\"search\""],correct:1,part:"p9",why:"number: Numeric input, often with min/max."},
 {text:"ليه الـ placeholder مش بديل للـ label؟",opts:["لأنه بيظهر بلون غامق","بيختفي لما المستخدم يكتب، وكتير من الـ assistive tech مش بتعتبره label","لأنه مش بيشتغل في HTML5","لأنه بيتبعت للسيرفر"],correct:1,part:"p10",why:"it disappears once the user starts typing, and many assistive technologies don't treat it as a label."},
 {text:"فورم فيه &lt;input type=\"file\"&gt;. لازم الـ form يبقى فيه:",opts:["method=\"get\"","enctype=\"multipart/form-data\"","accept=\"all\"","target=\"_blank\""],correct:1,part:"p10",why:"type=\"file\" needs its enclosing &lt;form&gt; to set enctype=\"multipart/form-data\", or the browser will not send the file's contents."},
 {text:"الـ validation attributes (required، pattern، min/max) محتاجة:",opts:["JavaScript","مفيش: client-side validation with zero JavaScript","سيرفر","CSS"],correct:1,part:"p12",why:"These give free, basic client-side validation with zero JavaScript."},
 {text:"فورم lab بـ action=\"#\" لما يتعمله submit:",opts:["بيبعت الداتا للسيرفر","بيعمل reload للصفحة بس، وده متوقع","بيعمل error","بيمسح الصفحة"],correct:1,part:"p13",why:"submitting today's lab form (action=\"#\") simply reloads the page — completely expected."},
 {text:"GET بيحط الداتا فين؟",opts:["في الـ request body","في الـ URL كـ query string","في cookie","مش بيبعت داتا"],correct:1,part:"p14",why:"GET: Data appended to the URL as a query string."}],
en:[
 {text:"Which is the right generic container for a small piece of inline text you want to style or script?",opts:["&lt;div&gt;","&lt;span&gt;","&lt;section&gt;","&lt;td&gt;"],correct:1,part:"p3",why:"&lt;span&gt; groups inline content — a few words or characters."},
 {text:"Closing tags must close:",opts:["In the same order they opened","In reverse order of opening","In any order","At the end of the file"],correct:1,part:"p1",why:"Closing tags must close in the reverse order they were opened."},
 {text:"The browser silently fixed bad nesting. This:",opts:["Is a feature, no fix needed","Can hide bugs, so nest correctly","Means the code is valid","Happens only in Firefox"],correct:1,part:"p1",why:"Browsers often try to recover from bad nesting silently, which can hide bugs."},
 {text:"&lt;div&gt; has no:",opts:["Closing tag","Semantic meaning","Place in the body","Attributes"],correct:1,part:"p2",why:"It carries no semantic meaning of its own."},
 {text:"The right replacement for tables in page layout:",opts:["&lt;frameset&gt;","CSS Grid and Flexbox","&lt;div&gt; with no CSS","None"],correct:1,part:"p4",why:"CSS Grid and Flexbox (Week 5) are the correct tools for layout."},
 {text:"A summary row like \"Total: 2 sessions\" goes in:",opts:["&lt;thead&gt;","&lt;tbody&gt;","&lt;tfoot&gt;","&lt;caption&gt;"],correct:2,part:"p5",why:"&lt;tfoot&gt; wraps summary/footer rows."},
 {text:"A cell in the first row has rowspan=\"2\". In a 3-column table, how many &lt;td&gt;s does the second row need?",opts:["3","2","1","4"],correct:1,part:"p6",why:"Spanning cells reduce the number of tds needed: the stretched cell takes one column in the second row."},
 {text:"&lt;th scope=\"row\"&gt;Monday&lt;/th&gt; means:",opts:["Monday heads the whole column","Monday labels the rest of its row","Monday is hidden","Monday spans two rows"],correct:1,part:"p7",why:"scope=\"row\" does the same for a header that labels the rest of its row."},
 {text:"The method attribute of &lt;form&gt;:",opts:["The send URL","The HTTP method (GET or POST)","The form's name","The encoding type"],correct:1,part:"p8",why:"method specifies the HTTP method used — typically GET or POST."},
 {text:"Which input type masks the characters typed?",opts:["text","email","password","hidden"],correct:2,part:"p9",why:"password: masks the typed characters."},
 {text:"Which input type gives a numeric spinner and basic validation in modern browsers?",opts:["type=\"text\"","type=\"number\"","type=\"email\"","type=\"search\""],correct:1,part:"p9",why:"number: numeric input, often with min/max."},
 {text:"Why isn't a placeholder a substitute for a label?",opts:["It's shown in a dark colour","It vanishes as the user types, and many assistive technologies don't treat it as a label","It doesn't work in HTML5","It's sent to the server"],correct:1,part:"p10",why:"It disappears once the user starts typing, and many assistive technologies don't treat it as a label."},
 {text:"A form contains &lt;input type=\"file\"&gt;. The form must have:",opts:["method=\"get\"","enctype=\"multipart/form-data\"","accept=\"all\"","target=\"_blank\""],correct:1,part:"p10",why:"type=\"file\" needs its enclosing &lt;form&gt; to set enctype=\"multipart/form-data\", or the browser will not send the file's contents."},
 {text:"The validation attributes (required, pattern, min/max) need:",opts:["JavaScript","Nothing: client-side validation with zero JavaScript","A server","CSS"],correct:1,part:"p12",why:"These give free, basic client-side validation with zero JavaScript."},
 {text:"A lab form with action=\"#\" is submitted. It:",opts:["Sends the data to the server","Just reloads the page, which is expected","Throws an error","Clears the page"],correct:1,part:"p13",why:"Submitting today's lab form (action=\"#\") simply reloads the page — completely expected."},
 {text:"Where does GET put the data?",opts:["In the request body","In the URL as a query string","In a cookie","It sends no data"],correct:1,part:"p14",why:"GET: data appended to the URL as a query string."}]
},

keyPoints:{
ar:[
 "الـ tags بتتقفل بعكس ترتيب الفتح، ومتتقاطعش. الـ browser بيصلّح بصمت فبيخبّي bugs. والـ inline مينفعش يلف block.",
 "div = generic block (layout، card) و span = generic inline (كلمة أو قيمة). الاتنين من غير معنى، ومن غير شكل لوحدهم.",
 "Tables للداتا الجدولية بس، مش للـ layout (ده CSS Grid / Flexbox). الاختبار: مفهومة صف صف؟",
 "table / tr / td / th + thead / tbody / tfoot + caption (بيتقري الأول). colspan أعمدة، rowspan صفوف، والـ span بيقلل الـ td.",
 "scope=\"col\" و scope=\"row\" بيدّوا الـ screen reader سياق.",
 "form: action = فين، method = GET/POST. name = الـ key للسيرفر، id = للـ label، placeholder مش label.",
 "radio بنفس الـ name = اختيار واحد. file محتاج enctype=\"multipart/form-data\". rows/cols حجم مبدئي مش حد.",
 "required, pattern (+ title), minlength/maxlength, min/max: validation من غير JS. GET في الـ URL (search)، POST في الـ body (login, contact)."],
en:[
 "Tags close in reverse order of opening and never cross. Browsers silently recover, hiding bugs. An inline element can't wrap a block.",
 "div = generic block (layout, card), span = generic inline (a word or value). Both have no meaning and no look of their own.",
 "Tables for tabular data only, not layout (that's CSS Grid / Flexbox). The test: does it make sense row by row?",
 "table / tr / td / th + thead / tbody / tfoot + caption (read first). colspan for columns, rowspan for rows; spans reduce tds.",
 "scope=\"col\" and scope=\"row\" give screen readers context.",
 "form: action = where, method = GET/POST. name = the key for the server, id = for the label, placeholder isn't a label.",
 "Radios sharing a name = one choice. file needs enctype=\"multipart/form-data\". rows/cols are an initial size, not a limit.",
 "required, pattern (+ title), minlength/maxlength, min/max: validation without JS. GET in the URL (search), POST in the body (login, contact)."]
},

glossary:[
 ["Nesting","element جوه element، والقفل بعكس الفتح","An element inside another, closed in reverse order"],
 ["&lt;div&gt;","generic block container من غير معنى","A generic block container with no meaning"],
 ["&lt;span&gt;","generic inline container من غير معنى","A generic inline container with no meaning"],
 ["Tabular data","صفوف وأعمدة من قيم مرتبطة","Rows and columns of related values"],
 ["&lt;thead&gt; / &lt;tbody&gt; / &lt;tfoot&gt;","صف الـ headers / الداتا / الملخص","Header rows / data rows / summary rows"],
 ["&lt;caption&gt;","عنوان الجدول، بيتقري الأول","The table's title, read first"],
 ["colspan / rowspan","خلية بتفرد على أعمدة / صفوف","A cell spanning columns / rows"],
 ["scope","بيقول الـ th ده header لعمود ولا لصف","Says whether a th heads a column or a row"],
 ["action","الـ URL اللي الفورم بيتبعتله","The URL the form is sent to"],
 ["method","الـ HTTP method: GET أو POST","The HTTP method: GET or POST"],
 ["name","الـ key اللي القيمة بتتبعت تحته","The key the value is sent under"],
 ["placeholder","تلميح رمادي مش label","A grey hint, not a label"],
 ["&lt;label for&gt;","بيربط النص بالـ input عن طريق الـ id","Links text to an input via its id"],
 ["enctype=\"multipart/form-data\"","لازم مع type=\"file\" عشان الملف يتبعت","Required with type=\"file\" so the file is sent"],
 ["required","مفيش إرسال والخانة فاضية","No submission while the field is empty"],
 ["pattern","regex لازم القيمة تطابقه","A regex the value must match"],
 ["minlength / maxlength","حدود طول النص","Text length limits"],
 ["fieldset / legend","مجموعة controls / عنوانها","A group of controls / its caption"],
 ["GET","الداتا في الـ URL، للطلبات غير الحساسة","Data in the URL, for non-sensitive requests"],
 ["POST","الداتا في الـ body، للحساس أو اللي بيغيّر داتا","Data in the body, for sensitive or data-changing requests"]
],

tables:[
 {title:{ar:"GET مقابل POST",en:"GET vs POST"},head:{ar:["","GET","POST"],en:["","GET","POST"]},en:[],
  rows:[[{ar:"الداتا فين",en:"Data goes"},{ar:"في الـ URL (query string)",en:"In the URL (query string)"},{ar:"في الـ request body",en:"In the request body"}],[{ar:"ظاهرة؟",en:"Visible?"},{ar:"في العنوان والـ history",en:"In the address bar and history"},{ar:"لأ",en:"No"}],[{ar:"مناسب لـ",en:"Best for"},{ar:"search (read-only)",en:"Search (read-only)"},{ar:"login، contact",en:"Login, contact"}]]},
 {title:{ar:"div مقابل span",en:"div vs span"},head:{ar:["","&lt;div&gt;","&lt;span&gt;"],en:["","&lt;div&gt;","&lt;span&gt;"]},en:[],
  rows:[[{ar:"النوع",en:"Type"},"Block-level","Inline"],[{ar:"بيجمّع",en:"Groups"},{ar:"sections من الصفحة",en:"Sections of a page"},{ar:"حتة نص صغيرة",en:"A small piece of text"}],[{ar:"line break",en:"Line break"},{ar:"قبل وبعد",en:"Before and after"},{ar:"لأ",en:"No"}]]},
 {title:{ar:"Validation attributes",en:"Validation attributes"},head:{ar:["Attribute","بيعمل"],en:["Attribute","Does"]},en:[0],
  rows:[["required",{ar:"مفيش إرسال والخانة فاضية",en:"No submission while empty"}],["pattern",{ar:"الشكل لازم يطابق regex",en:"Format must match a regex"}],["minlength / maxlength",{ar:"طول النص",en:"Text length"}],["min / max",{ar:"مدى الأرقام",en:"Numeric range"}]]}
]
};
