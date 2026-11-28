(() => {
  'use strict';
  const PHONE_LOCAL = '0914730070';
  const PHONE_INTL = '218914730070';
  const money = n => `${Number(n || 0).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1')} د.ل`;
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name) => ({
    truck:'♧',shield:'⬡',cash:'د.ل',support:'☏',home:'⌂',box:'▣',cart:'♧',search:'⌕',check:'✓',pin:'⌖',clock:'◷',sun:'☼',moon:'◐',heart:'♡',arrow:'←'
  }[name] || '✦');

  const fallbackProducts = [
    {id:'car-gap-organizer',slug:'car-gap-organizer',name:'منظم فجوات مقاعد السيارة – طقم قطعتين',short_desc:'مساحة إضافية لترتيب الأغراض الصغيرة بجانب مقعد السيارة.',description:'منظم عملي يثبت في الفراغ بين المقعد والكونسول أو بجانبه بحسب تصميم السيارة. يساعد على إبقاء الأغراض اليومية قريبة ومرتبة بدل سقوطها في الفراغ.',details:['الصورة المعروضة تُظهر قطعتين','تصميم أسود بمظهر جلدي وخياطة ظاهرة','مناسب لحفظ الهاتف والأغراض الصغيرة بحسب الحجم','الملاءمة تختلف باختلاف السيارة والمسافة بين المقعد والكونسول'],usage:['قِس الفراغ بجانب المقعد قبل الطلب.','جرّب القطعة دون إجبارها على مكان ضيق.','لا تضعها في مسار حركة حزام الأمان أو الوسائد الهوائية.'],price:15,stock:50,image:'/assets/products/car-organizer.webp',category:'السيارة',active:1},
    {id:'fridge-storage-set',slug:'fridge-storage-set',name:'طقم علب تنظيم الثلاجة – 4 قطع',short_desc:'أربع علب شفافة قابلة للسحب لترتيب الخضروات والمحتويات.',description:'طقم من أربع حاويات شفافة لتنظيم مساحة الثلاجة، ورؤية المحتويات بسهولة وسحب العلبة عند الحاجة. يساعد على فصل الأنواع وتقليل الفوضى داخل الرفوف.',details:['الطقم يتكون من 4 علب','تصميم شفاف لتسهيل رؤية المحتويات','قابلة للسحب والترتيب على رفوف الثلاجة','الأبعاد والسعات التفصيلية غير محددة في بيانات المنتج الحالية'],usage:['قِس عمق وعرض رف الثلاجة قبل الطلب.','رتب المحتويات بحيث لا تتجاوز حمولة الرف.','لا تضعها في الميكروويف أو غسالة الصحون إلا إذا كانت تعليمات العبوة تسمح بذلك.'],price:25,stock:50,image:'/assets/products/fridge-bins.webp',category:'المطبخ والمنزل',active:1},
    {id:'fridge-odor-absorber',slug:'fridge-odor-absorber',name:'مزيل روائح الثلاجة القابل لإعادة الاستخدام',short_desc:'أداة توضع داخل الثلاجة للمساعدة على تقليل الروائح غير المرغوبة.',description:'مزيل روائح مخصص للاستخدام داخل الثلاجة. يوضع في مكان مناسب بعيدًا عن الطعام المكشوف، ويُستخدم وفق تعليمات العبوة المرفقة. طريقة إعادة الاستخدام أو التنشيط تعتمد على الموديل الذي يتم توريده.',details:['تصميم مدمج مناسب لوضعه على رف الثلاجة','الصورة المعروضة توضح وحدات زرقاء بفتحات تهوية','مخصص للاستخدام داخل الثلاجة','لا تتوفر حاليًا بيانات مؤكدة عن مادة الامتصاص أو مدة الفعالية'],usage:['اتبع تعليمات الاستخدام الموجودة على العبوة.','لا تفتح الوحدة أو تضع محتوياتها مباشرة على الطعام.','استبدلها أو أعد تنشيطها حسب تعليمات الشركة المصنعة.'],price:6,stock:50,image:'/assets/products/odor-absorber.webp',category:'المطبخ والمنزل',active:1},
    {id:'digital-kitchen-scale',slug:'digital-kitchen-scale',name:'ميزان طعام إلكتروني رقمي SF400',short_desc:'ميزان مطبخ رقمي بسعة معلنة تصل إلى 10 كجم وتدرج 1 جم.',description:'ميزان رقمي للاستخدام في المطبخ وقياس مكونات الطعام. تعرض بيانات القائمة المصورة سعة تصل إلى 10 كجم وتدرجًا قدره 1 جم. اقرأ دليل الاستخدام وتأكد من اختيار وحدة القياس المناسبة قبل الوزن.',details:['الموديل الظاهر في الصورة: SF400','السعة المعلنة: حتى 10 كجم','التدرج المعلن: 1 جم','شاشة LCD رقمية','الأبعاد ومصدر الطاقة والملحقات تحتاج تأكيدًا من العبوة عند التوريد'],usage:['ضع الميزان على سطح مستوٍ وثابت.','لا تتجاوز السعة القصوى المعلنة.','تجنب غسل الميزان بالماء؛ نظّف سطحه بقطعة قماش مناسبة.'],price:30,stock:50,image:'/assets/products/scale.webp',category:'المطبخ والمنزل',active:1}
  ];

  let products = [...fallbackProducts];
  let cart = readStore('noqta_cart_v1', []);
  let favorites = readStore('noqta_favs_v1', []);
  let adminAuthed = false;
  let adminData = {products:[],orders:[]};
  let toastTimer;

  function readStore(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } }
  function writeStore(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
  function getProduct(id) { return products.find(p => p.id === id || p.slug === id); }
  function availableProducts() { return products.filter(p => Number(p.active ?? 1) === 1); }
  function cartCount() { return cart.reduce((sum, item) => sum + item.qty, 0); }
  function cartSubtotal() { return cart.reduce((sum, item) => { const p=getProduct(item.id); return sum + (p ? p.price * item.qty : 0); },0); }
  function saveCart() { writeStore('noqta_cart_v1', cart); updateHeader(); }
  function updateHeader() { const el=document.getElementById('cartCount'); if(el) el.textContent=cartCount(); }
  function showToast(message) { const el=document.getElementById('toast'); if(!el)return; el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2600); }
  function go(hash) { window.location.hash=hash; }
  function waLink(text='مرحبًا، أريد الاستفسار عن منتجات نُقطة.') { return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`; }
  async function api(url, options={}) {
    const response=await fetch(url,{credentials:'same-origin',headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
    let data={}; try{data=await response.json();}catch{}
    if(!response.ok) throw new Error(data.error || 'تعذر إكمال العملية. حاول مرة أخرى.');
    return data;
  }

  async function loadProducts() {
    try { const data=await api('/api/products',{method:'GET',headers:{}}); if(Array.isArray(data.products) && data.products.length) products=data.products.map(p=>({...p,details:parseJson(p.details,[]),usage:parseJson(p.usage,[]),active:Number(p.active)})); }
    catch { /* Static preview uses the supplied catalog until D1 is connected. */ }
  }
  function parseJson(value,fallback){try{return typeof value==='string'?JSON.parse(value):value??fallback;}catch{return fallback;}}
  function productCard(p) {
    const low=Number(p.stock)<=5;
    return `<article class="product-card">
      <a class="product-photo" href="#/product/${encodeURIComponent(p.slug||p.id)}"><img loading="lazy" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"><span class="product-tag">${escapeHtml(p.category||'منتج مختار')}</span></a>
      <button class="heart-btn" data-fav="${escapeHtml(p.id)}" aria-label="إضافة إلى المفضلة">${favorites.includes(p.id)?'♥':'♡'}</button>
      <div class="product-info"><a href="#/product/${encodeURIComponent(p.slug||p.id)}"><h3>${escapeHtml(p.name)}</h3></a><p>${escapeHtml(p.short_desc||'منتج عملي من اختيارات نُقطة.')}</p>
        <div class="product-bottom"><span class="price">${money(p.price)} <small>/ القطعة أو الطقم</small></span><button class="add-btn" data-add="${escapeHtml(p.id)}" aria-label="أضف إلى السلة">＋</button></div>
        <div class="stock-note">${Number(p.stock)>0?(low?`متبقي ${p.stock} فقط`:`متوفر — ${p.stock} قطعة`):'غير متوفر حاليًا'}</div>
      </div>
    </article>`;
  }
  function serviceStrip(){return `<section class="service-strip wrap">
    <div class="service-item"><span class="service-icon">${icon('truck')}</span><div><b>التوصيل داخل ليبيا</b><small>تُحدد التكلفة حسب الطلب والمدينة</small></div></div>
    <div class="service-item"><span class="service-icon">${icon('cash')}</span><div><b>الدفع عند الاستلام</b><small>لا تدفع أونلاين داخل الموقع</small></div></div>
    <div class="service-item"><span class="service-icon">${icon('shield')}</span><div><b>تأكيد قبل التجهيز</b><small>نتواصل معك لتأكيد التفاصيل</small></div></div>
    <div class="service-item"><span class="service-icon">${icon('support')}</span><div><b>خدمة العملاء</b><small><span class="ltr">${PHONE_LOCAL}</span></small></div></div>
  </section>`;}
  function homePage() {
    const items=availableProducts();
    return `<div class="hero wrap"><div class="hero-box"><div class="hero-copy"><span class="eyebrow">نُقطة — تفاصيل تصنع الفرق</span><h1>اختيارات عملية،<br>وتسوّق براحة.</h1><p>اكتشف أدوات مختارة للمنزل والمطبخ والسيارة. اطلب بخطوات بسيطة، وسنؤكد معك الطلب وتكلفة التوصيل قبل التجهيز.</p><div class="hero-actions"><a class="btn btn-primary" href="#/shop">تسوّق المنتجات <span>←</span></a><a class="btn btn-ghost" href="#/track">تتبع طلبك</a></div></div><div class="hero-art"><div class="hero-orbit"></div><div class="hero-product-stack"><img src="/assets/products/fridge-bins.webp" alt="علب تنظيم الثلاجة"><img src="/assets/products/car-organizer.webp" alt="منظم السيارة"></div><div class="hero-feature one">منتجات عملية<b>نختارها بعناية</b></div><div class="hero-feature two">الدفع عند الاستلام<b>داخل ليبيا</b></div></div></div></div>
      ${serviceStrip()}
      <section class="wrap"><div class="section-head"><div><h2>تسوّق حسب احتياجك</h2><p>أقسام بسيطة تساعدك توصل للمنتج بسرعة.</p></div></div><div class="category-row"><a class="category-chip active" href="#/shop">كل المنتجات · ${items.length}</a><a class="category-chip" href="#/shop?cat=المطبخ والمنزل">المطبخ والمنزل</a><a class="category-chip" href="#/shop?cat=السيارة">السيارة</a></div></section>
      <section class="wrap"><div class="section-head"><div><h2>منتجات نُقطة</h2><p>تفاصيل واضحة وسعر ظاهر قبل الطلب.</p></div><a class="text-link" href="#/shop">عرض كل المنتجات ←</a></div><div class="product-grid">${items.map(productCard).join('')}</div></section>
      <section class="banner-cta wrap"><div><h3>تحتاج مساعدة قبل الطلب؟</h3><p>اسألنا عن المنتج أو توافقه مع احتياجك عبر واتساب.</p></div><a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink()}">تواصل معنا عبر واتساب ↗</a></section>`;
  }
  function shopPage(query='') {
    const params=new URLSearchParams(query); const category=params.get('cat')||''; const q=(params.get('q')||'').trim().toLowerCase();
    const items=availableProducts().filter(p=>(!category||p.category===category)&&(!q||`${p.name} ${p.short_desc} ${p.category}`.toLowerCase().includes(q)));
    return `<section class="page-shell wrap"><div class="breadcrumbs"><a href="#/">الرئيسية</a> / المنتجات</div><h1 class="page-title">كل المنتجات</h1><p class="page-subtitle">اختر ما تحتاجه، وافتح صفحة المنتج لمعرفة التفاصيل قبل إضافته إلى السلة.</p><div class="category-row"><a class="category-chip ${!category?'active':''}" href="#/shop">الكل</a><a class="category-chip ${category==='المطبخ والمنزل'?'active':''}" href="#/shop?cat=${encodeURIComponent('المطبخ والمنزل')}">المطبخ والمنزل</a><a class="category-chip ${category==='السيارة'?'active':''}" href="#/shop?cat=${encodeURIComponent('السيارة')}">السيارة</a></div>${q?`<div class="notice">نتائج البحث عن: <b>${escapeHtml(q)}</b></div>`:''}${items.length?`<div class="product-grid">${items.map(productCard).join('')}</div>`:`<div class="empty-state"><div class="empty-symbol">⌕</div><h3>لا توجد نتائج مطابقة</h3><p>جرّب كلمة بحث أخرى أو اعرض كل المنتجات.</p><a class="btn btn-outline" href="#/shop">عرض كل المنتجات</a></div>`}</section>`;
  }
  function detailPage(id) {
    const p=getProduct(decodeURIComponent(id)); if(!p)return `<section class="page-shell wrap"><div class="empty-state"><h3>المنتج غير موجود</h3><a class="btn btn-primary" href="#/shop">العودة للتسوق</a></div></section>`;
    const details=parseJson(p.details,[]), usage=parseJson(p.usage,[]);
    return `<section class="page-shell wrap"><div class="breadcrumbs"><a href="#/">الرئيسية</a> / <a href="#/shop">المنتجات</a> / ${escapeHtml(p.name)}</div><div class="detail-layout"><div class="detail-image"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"></div><div class="detail-copy"><span class="eyebrow">${escapeHtml(p.category||'اختيارات نُقطة')}</span><h1>${escapeHtml(p.name)}</h1><p class="detail-description">${escapeHtml(p.description||p.short_desc)}</p><div class="detail-price">${money(p.price)}</div><div class="muted" style="font-size:11px">السعر للمنتج كما هو موضح في عنوانه. لا توجد رسوم مخفية داخل السعر.</div><div class="shipping-note">التوصيل: حسب مجموع الطلبات والمدينة. سنخبرك بالتكلفة النهائية ونأخذ موافقتك قبل تجهيز الطلب.</div><div class="detail-actions"><button class="btn btn-primary" data-add="${escapeHtml(p.id)}">＋ أضف إلى السلة</button><a class="btn btn-outline" href="${waLink(`مرحبًا، لدي استفسار عن ${p.name}.`)}" target="_blank" rel="noopener">اسأل عن المنتج ↗</a></div><div class="detail-points"><div class="detail-point"><b>المخزون المسجل</b><small>${Number(p.stock)} قطعة</small></div><div class="detail-point"><b>طريقة الدفع</b><small>نقدًا عند الاستلام</small></div></div><div class="detail-block"><h3>ماذا ستحصل عليه؟</h3><ul>${details.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul></div><div class="detail-block"><h3>طريقة الاستخدام والعناية</h3><ul>${usage.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul></div><div class="detail-block"><h3>ملاحظات مهمة قبل الشراء</h3><p>الصور توضيحية للمنتج المرسل من المتجر، وقد تختلف الألوان أو التفاصيل البسيطة بين دفعات التوريد. المواصفات غير الظاهرة في بيانات المنتج لا نفترضها؛ يمكنك التواصل معنا للتحقق منها قبل الطلب.</p></div></div></div></section>`;
  }
  function cartPage() {
    const valid=cart.map(item=>({...item,p:getProduct(item.id)})).filter(x=>x.p);
    if(!valid.length)return `<section class="page-shell wrap"><h1 class="page-title">سلة المشتريات</h1><div class="empty-state"><div class="empty-symbol">♧</div><h3>سلتك ما زالت فارغة</h3><p>أضف المنتجات التي أعجبتك، وستظهر هنا لمراجعتها.</p><a class="btn btn-primary" href="#/shop">ابدأ التسوق</a></div></section>`;
    return `<section class="page-shell wrap"><h1 class="page-title">سلة المشتريات</h1><p class="page-subtitle">راجع المنتجات والكميات قبل الانتقال لإتمام الطلب.</p><div class="cart-layout"><div class="cart-list">${valid.map(({p,qty})=>`<div class="cart-item"><a href="#/product/${encodeURIComponent(p.slug||p.id)}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"></a><div><a href="#/product/${encodeURIComponent(p.slug||p.id)}"><h3>${escapeHtml(p.name)}</h3></a><small>${money(p.price)} × ${qty}</small><div class="qty-control"><button data-qty="${escapeHtml(p.id)}" data-delta="-1" aria-label="تقليل الكمية">−</button><b>${qty}</b><button data-qty="${escapeHtml(p.id)}" data-delta="1" aria-label="زيادة الكمية">＋</button><button class="remove-btn" data-remove="${escapeHtml(p.id)}">حذف</button></div></div><b class="price">${money(p.price*qty)}</b></div>`).join('')}</div><aside class="summary-card"><h3>ملخص الطلب</h3><div class="summary-row"><span>عدد القطع</span><b>${cartCount()}</b></div><div class="summary-row"><span>مجموع المنتجات</span><b>${money(cartSubtotal())}</b></div><div class="summary-row"><span>التوصيل</span><b>يُحدد لاحقًا</b></div><div class="summary-row total"><span>المجموع قبل التوصيل</span><b>${money(cartSubtotal())}</b></div><a class="btn btn-primary" href="#/checkout">إتمام الطلب ←</a><a class="btn btn-outline" href="#/shop">متابعة التسوق</a><p class="secure-note">لن يتم اعتماد الطلب إلا بعد التواصل معك وتأكيد تكلفة التوصيل.</p></aside></div></section>`;
  }
  function favoritesPage() {
    const items=availableProducts().filter(p=>favorites.includes(p.id));
    return `<section class="page-shell wrap"><h1 class="page-title">المنتجات المفضلة</h1><p class="page-subtitle">احتفظ بالمنتجات التي تود الرجوع إليها لاحقًا.</p>${items.length?`<div class="product-grid">${items.map(productCard).join('')}</div>`:`<div class="empty-state"><div class="empty-symbol">♡</div><h3>لا توجد منتجات في المفضلة</h3><p>اضغط على علامة القلب في أي منتج لإضافته هنا.</p><a class="btn btn-primary" href="#/shop">اكتشف المنتجات</a></div>`}</section>`;
  }
  function checkoutPage() {
    if(!cart.length)return cartPage();
    const lines=cart.map(item=>{const p=getProduct(item.id);return p?`<div class="summary-row"><span>${escapeHtml(p.name)} × ${item.qty}</span><b>${money(p.price*item.qty)}</b></div>`:''}).join('');
    return `<section class="page-shell wrap"><h1 class="page-title">إتمام الطلب</h1><p class="page-subtitle">أدخل بيانات الاستلام بدقة. سنتواصل معك لتأكيد الطلب والتوصيل.</p><div class="checkout-layout"><form id="checkoutForm" class="form-card"><h3 style="margin-top:0">بيانات العميل والتوصيل</h3><div class="form-grid"><div class="field"><label for="custName">الاسم الكامل *</label><input id="custName" name="name" required maxlength="100" autocomplete="name" placeholder="الاسم الذي نستلم به الطلب"></div><div class="field"><label for="custPhone">رقم الهاتف *</label><input id="custPhone" name="phone" required maxlength="20" inputmode="tel" autocomplete="tel" placeholder="091XXXXXXX"></div><div class="field"><label for="custCity">المدينة *</label><input id="custCity" name="city" required maxlength="80" placeholder="مثال: مصراتة"></div><div class="field"><label for="custArea">المنطقة أو الحي</label><input id="custArea" name="area" maxlength="100" placeholder="اسم المنطقة أو الحي"></div><div class="field full"><label for="custAddress">العنوان أو نقطة الاستلام *</label><textarea id="custAddress" name="address" required maxlength="400" placeholder="اكتب العنوان أو أقرب نقطة دالة بوضوح"></textarea></div><div class="field full"><label for="custNotes">ملاحظات إضافية (اختياري)</label><textarea id="custNotes" name="notes" maxlength="500" placeholder="وقت مناسب للتواصل أو تفاصيل تساعدنا في الوصول إليك"></textarea></div><div class="honeypot"><label>اترك هذا الحقل فارغًا<input name="website" tabindex="-1" autocomplete="off"></label></div></div><h3>طريقة الدفع</h3><div class="payment-choice"><span style="font-size:24px">د.ل</span><div><b>الدفع نقدًا عند الاستلام</b><small>لا نقبل الدفع الإلكتروني في الوقت الحالي.</small></div></div><div class="notice">تكلفة التوصيل ليست ضمن مجموع المنتجات. سنحددها وفق المدينة ومجموع الطلبات ونؤكدها معك قبل تجهيز الطلب.</div><button class="btn btn-primary" style="width:100%" type="submit">تأكيد إرسال الطلب ←</button><p class="secure-note">بإرسال الطلب، توافق على استخدام بيانات الاتصال والعنوان للتواصل بشأن هذا الطلب فقط وفق <a class="text-link" href="#/privacy">سياسة الخصوصية</a>.</p></form><aside class="summary-card"><h3>طلبك</h3>${lines}<div class="summary-row"><span>التوصيل</span><b>حسب الطلب</b></div><div class="summary-row total"><span>مجموع المنتجات</span><b>${money(cartSubtotal())}</b></div><p class="secure-note">المبلغ النهائي شامل التوصيل سيُبلغ لك قبل تأكيد التجهيز.</p></aside></div></section>`;
  }
  function trackPage() {
    return `<section class="page-shell wrap"><h1 class="page-title">تتبع طلبك</h1><p class="page-subtitle">استخدم رقم التتبع الذي ظهر لك بعد إرسال الطلب ورقم الهاتف المسجل فيه.</p><div class="form-card" style="max-width:560px"><form id="trackForm" class="form-grid"><div class="field full"><label for="trackCode">رقم التتبع</label><input id="trackCode" required maxlength="20" placeholder="مثال: A1B2C3D4" dir="ltr"></div><div class="field full"><label for="trackPhone">رقم الهاتف</label><input id="trackPhone" required maxlength="20" inputmode="tel" placeholder="رقم الهاتف المستخدم في الطلب"></div><div class="field full"><button class="btn btn-primary" type="submit">عرض حالة الطلب</button></div></form><div id="trackResult"></div></div></section>`;
  }
  function orderResult(order) {
    const statuses=['جديد','قيد التأكيد','قيد التجهيز','تم الشحن','مكتمل'];
    const current=statuses.indexOf(order.status);
    return `<div class="track-result"><div class="summary-row"><span>حالة الطلب</span><b class="status-pill">${escapeHtml(order.status)}</b></div><div class="summary-row"><span>مجموع المنتجات</span><b>${money(order.total)}</b></div><div class="summary-row"><span>التوصيل</span><b>يتم تأكيده معك</b></div><div class="timeline">${statuses.map((s,i)=>`<span class="${i<=current?'current':''}">${escapeHtml(s)}</span>`).join('')}</div>${order.items?.length?`<div class="detail-block"><h3>المنتجات</h3><ul>${order.items.map(it=>`<li>${escapeHtml(it.product_name)} × ${it.quantity}</li>`).join('')}</ul></div>`:''}</div>`;
  }
  function aboutPage(){return `<section class="page-shell wrap"><h1 class="page-title">عن نُقطة</h1><p class="page-subtitle">متجر ليبي يركز على المنتجات العملية والتجربة الواضحة.</p><div class="two-col"><article class="content-card"><span class="eyebrow">فكرتنا</span><h2>نختار المفيد، ونوضح التفاصيل.</h2><p>نُقطة متجر إلكتروني يهدف إلى تقديم منتجات تساعد في تفاصيل الحياة اليومية، مع عرض السعر والمعلومات الأساسية وطريقة الطلب بوضوح.</p><p>نضيف المنتجات تدريجيًا، ونراجع تفاصيلها وأسعارها ومخزونها باستمرار.</p></article><article class="contact-card"><span class="eyebrow">تواصل معنا</span><h2>نحن قريبون منك</h2><p>للاستفسار عن منتج أو متابعة طلبك تواصل معنا عبر الهاتف أو واتساب.</p><h2 class="ltr">${PHONE_LOCAL}</h2><a class="btn" href="${waLink()}" target="_blank" rel="noopener">فتح واتساب ↗</a></article></div><div class="content-card" style="margin-top:16px"><h3>كيف تتم عملية الطلب؟</h3><ol><li>اختر المنتج واقرأ تفاصيله.</li><li>أضفه إلى السلة وأدخل بياناتك وعنوانك.</li><li>يراجع فريق نُقطة الطلب ويتواصل معك.</li><li>نؤكد سعر التوصيل والموعد قبل التجهيز.</li><li>تدفع نقدًا عند استلام الطلب.</li></ol></div></section>`;}
  function privacyPage(){return `<section class="page-shell wrap"><h1 class="page-title">الخصوصية والشروط</h1><p class="page-subtitle">معلومات واضحة حول الطلب والتوصيل والبيانات.</p><div class="content-card"><h3>1. بيانات الطلب</h3><p>نستخدم الاسم ورقم الهاتف والمدينة والعنوان والملاحظات لتنفيذ الطلب والتواصل مع العميل بشأنه. لا تعرض هذه البيانات للزوار، وتكون إدارة الطلبات متاحة لإدارة المتجر فقط.</p><h3>2. الأسعار والتوصيل</h3><p>الأسعار المعروضة بالدينار الليبي. تكلفة التوصيل غير محسوبة تلقائيًا، وتُحدد بحسب المدينة ومجموع الطلبات ثم تُؤكد للعميل قبل التجهيز.</p><h3>3. الدفع</h3><p>وسيلة الدفع الحالية هي الدفع نقدًا عند الاستلام. لا يطلب الموقع بيانات بطاقة مصرفية.</p><h3>4. المواصفات والصور</h3><p>نعرض وصفًا مبنيًا على المعلومات المتاحة لكل منتج. أي مواصفة غير مؤكدة نوضح أنها تحتاج تحققًا قبل الطلب. قد توجد اختلافات بسيطة في اللون أو تفاصيل دفعات التوريد.</p><h3>5. الإلغاء والتعديل</h3><p>لطلب تعديل أو إلغاء، يرجى التواصل معنا مباشرة قبل تجهيز أو تسليم الطلب.</p><h3>6. التواصل</h3><p>الهاتف وواتساب: <span class="ltr">${PHONE_LOCAL}</span>.</p><h3>حقوق الملكية</h3><p>© 2026 نُقطة — جميع الحقوق محفوظة. تطوير وإدارة: قصي سوالم.</p></div></section>`;}

  async function adminPage(){
    const shell=`<section class="page-shell wrap"><div class="admin-wrap"><div class="breadcrumbs"><a href="#/">الرئيسية</a> / إدارة المتجر</div><h1 class="page-title">لوحة إدارة نُقطة</h1><p class="page-subtitle">إدارة المنتجات والمخزون والطلبات من مكان واحد.</p><div id="adminArea"><div class="page-loader"><span></span> جارٍ التحقق من صلاحية الدخول...</div></div></div></section>`;
    document.getElementById('app').innerHTML=shell;
    const area=document.getElementById('adminArea');
    try { const s=await api('/api/admin/session',{method:'GET',headers:{}}); adminAuthed=!!s.authenticated; }
    catch { adminAuthed=false; }
    if(!adminAuthed){area.innerHTML=`<div class="admin-login form-card"><h2 style="margin-top:0">دخول الإدارة</h2><p class="muted" style="font-size:12px">هذه الصفحة مخصصة لصاحب المتجر فقط.</p><form id="adminLoginForm"><div class="field"><label for="adminPass">كلمة مرور الإدارة</label><input id="adminPass" type="password" required autocomplete="current-password" placeholder="أدخل كلمة المرور"></div><button class="btn btn-primary" style="width:100%" type="submit">تسجيل الدخول</button></form><p class="admin-hint">يجب ضبط ADMIN_PASSWORD و SESSION_SECRET في إعدادات Cloudflare قبل الاستخدام.</p></div>`;return;}
    await loadAdminData(); renderAdminDashboard();
  }
  async function loadAdminData(){
    const data=await api('/api/admin/dashboard',{method:'GET',headers:{}});
    adminData={products:data.products||[],orders:data.orders||[]};
  }
  function renderAdminDashboard(tab='orders'){
    const area=document.getElementById('adminArea');if(!area)return;
    const pending=adminData.orders.filter(o=>!['مكتمل','ملغي'].includes(o.status)).length;
    const revenue=adminData.orders.filter(o=>o.status==='مكتمل').reduce((a,o)=>a+Number(o.total),0);
    let body='';
    if(tab==='products'){
      body=`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>المنتج</th><th>السعر د.ل</th><th>المخزون</th><th>الحالة</th><th>حفظ</th></tr></thead><tbody>${adminData.products.map(p=>`<tr><td><div class="admin-product"><img src="${escapeHtml(p.image)}" alt=""><b>${escapeHtml(p.name)}</b></div></td><td><input class="admin-input" style="width:90px" type="number" min="0" step="0.01" value="${Number(p.price)}" data-price="${escapeHtml(p.id)}"></td><td><input class="admin-input" style="width:78px" type="number" min="0" step="1" value="${Number(p.stock)}" data-stock="${escapeHtml(p.id)}"></td><td><select class="admin-input" style="width:100px" data-active="${escapeHtml(p.id)}"><option value="1" ${Number(p.active)===1?'selected':''}>ظاهر</option><option value="0" ${Number(p.active)===0?'selected':''}>مخفي</option></select></td><td><button class="btn btn-primary btn-small" data-save-product="${escapeHtml(p.id)}">حفظ</button></td></tr>`).join('')}</tbody></table></div><p class="admin-hint">تعديل المخزون هنا يحدّث العدد المعروض في المتجر. تأكد من مطابقته للمخزون الفعلي عندك.</p>`;
    } else {
      body=`<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>رقم الطلب</th><th>العميل</th><th>الهاتف / المدينة</th><th>المجموع</th><th>الحالة</th><th>تحديث</th></tr></thead><tbody>${adminData.orders.length?adminData.orders.map(o=>`<tr><td><b>${escapeHtml(o.tracking_code)}</b><br><small class="muted">${escapeHtml((o.created_at||'').replace('T',' ').slice(0,16))}</small></td><td><b>${escapeHtml(o.customer_name)}</b><br><small class="muted">${escapeHtml(o.items_text||'')}</small></td><td><span class="ltr">${escapeHtml(o.phone)}</span><br>${escapeHtml(o.city)} — ${escapeHtml(o.area||'')}<br><small class="muted">${escapeHtml(o.address||'')}</small>${o.notes?`<br><small class="muted">ملاحظة: ${escapeHtml(o.notes)}</small>`:''}</td><td>${money(o.total)}</td><td><select class="admin-input" style="min-width:120px" data-order-status="${escapeHtml(o.id)}">${['جديد','قيد التأكيد','قيد التجهيز','تم الشحن','مكتمل','ملغي'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select></td><td><button class="btn btn-primary btn-small" data-save-order="${escapeHtml(o.id)}">تحديث</button></td></tr>`).join(''):`<tr><td colspan="6" class="muted">لا توجد طلبات حتى الآن.</td></tr>`}</tbody></table></div><p class="admin-hint">عند تغيير حالة الطلب إلى «ملغي» تُعاد كمياته إلى المخزون تلقائيًا مرة واحدة.</p>`;
    }
    area.innerHTML=`<div class="admin-toolbar"><div class="admin-kpis" style="flex:1"><div class="kpi"><small>إجمالي الطلبات</small><b>${adminData.orders.length}</b></div><div class="kpi"><small>طلبات قيد المتابعة</small><b>${pending}</b></div><div class="kpi"><small>مبيعات الطلبات المكتملة</small><b>${money(revenue)}</b></div></div><button class="btn btn-outline btn-small" id="adminLogout">تسجيل الخروج</button></div><div class="admin-tabs"><button data-admin-tab="orders" class="${tab==='orders'?'active':''}">الطلبات</button><button data-admin-tab="products" class="${tab==='products'?'active':''}">المنتجات والمخزون</button><button id="refreshAdmin">تحديث البيانات ↻</button></div>${body}`;
  }

  function renderRoute(){
    const app=document.getElementById('app');const raw=window.location.hash.slice(1)||'/';const [path,query='']=raw.split('?');const parts=path.split('/').filter(Boolean);
    document.getElementById('mobileNav')?.classList.remove('open');
    if(path==='/admin'){adminPage();return;}
    if(path==='/'){app.innerHTML=homePage();}
    else if(path==='/shop'){app.innerHTML=shopPage(query);}
    else if(parts[0]==='product'){app.innerHTML=detailPage(parts[1]||'');}
    else if(path==='/cart'){app.innerHTML=cartPage();}
    else if(path==='/favorites'){app.innerHTML=favoritesPage();}
    else if(path==='/checkout'){app.innerHTML=checkoutPage();}
    else if(path==='/track'){app.innerHTML=trackPage();}
    else if(path==='/about'){app.innerHTML=aboutPage();}
    else if(path==='/privacy'){app.innerHTML=privacyPage();}
    else {app.innerHTML=`<section class="page-shell wrap"><div class="empty-state"><h3>الصفحة غير موجودة</h3><a class="btn btn-primary" href="#/">الصفحة الرئيسية</a></div></section>`;}
    window.scrollTo({top:0,behavior:'instant'});updateHeader();
  }

  document.addEventListener('click', async (event)=>{
    const add=event.target.closest('[data-add]');if(add){const id=add.dataset.add,p=getProduct(id);if(!p)return;if(Number(p.stock)<=0){showToast('عذرًا، المنتج غير متوفر حاليًا.');return;}const line=cart.find(x=>x.id===id);if(line){if(line.qty>=Number(p.stock)){showToast('وصلت إلى الحد المتاح في المخزون.');return;}line.qty++;}else cart.push({id,qty:1});saveCart();showToast('تمت إضافة المنتج إلى السلة');return;}
    const qty=event.target.closest('[data-qty]');if(qty){const item=cart.find(x=>x.id===qty.dataset.qty),p=getProduct(qty.dataset.qty);if(!item||!p)return;const next=item.qty+Number(qty.dataset.delta);if(next<=0)cart=cart.filter(x=>x.id!==item.id);else if(next>Number(p.stock)){showToast('الكمية المطلوبة تتجاوز المخزون المسجل.');return;}else item.qty=next;saveCart();renderRoute();return;}
    const remove=event.target.closest('[data-remove]');if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);saveCart();renderRoute();return;}
    const fav=event.target.closest('[data-fav]');if(fav){const id=fav.dataset.fav;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];writeStore('noqta_favs_v1',favorites);showToast(favorites.includes(id)?'أضيف إلى المفضلة':'أزيل من المفضلة');fav.textContent=favorites.includes(id)?'♥':'♡';return;}
    const tab=event.target.closest('[data-admin-tab]');if(tab){renderAdminDashboard(tab.dataset.adminTab);return;}
    const saveProduct=event.target.closest('[data-save-product]');if(saveProduct){const id=saveProduct.dataset.saveProduct;const price=document.querySelector(`[data-price="${CSS.escape(id)}"]`),stock=document.querySelector(`[data-stock="${CSS.escape(id)}"]`),active=document.querySelector(`[data-active="${CSS.escape(id)}"]`);try{await api('/api/admin/products',{method:'PATCH',body:JSON.stringify({id,price:Number(price.value),stock:Number(stock.value),active:Number(active.value)})});await loadAdminData();renderAdminDashboard('products');showToast('تم حفظ بيانات المنتج');}catch(e){showToast(e.message);}return;}
    const saveOrder=event.target.closest('[data-save-order]');if(saveOrder){const id=saveOrder.dataset.saveOrder;const status=document.querySelector(`[data-order-status="${CSS.escape(id)}"]`).value;try{await api('/api/admin/orders',{method:'PATCH',body:JSON.stringify({id,status})});await loadAdminData();renderAdminDashboard('orders');showToast('تم تحديث حالة الطلب');}catch(e){showToast(e.message);}return;}
    if(event.target.closest('#adminLogout')){try{await api('/api/admin/logout',{method:'POST',body:'{}'});}catch{}adminAuthed=false;renderRoute();return;}
    if(event.target.closest('#refreshAdmin')){try{await loadAdminData();renderAdminDashboard();showToast('تم تحديث البيانات');}catch(e){showToast(e.message);}return;}
  });

  document.getElementById('searchForm').addEventListener('submit',(event)=>{event.preventDefault();const q=document.getElementById('searchInput').value.trim();go(`#/shop?q=${encodeURIComponent(q)}`);});
  document.getElementById('themeToggle').addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;writeStore('noqta_theme',next);});
  document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mobileNav').classList.toggle('open'));
  document.addEventListener('submit',async(event)=>{
    const form=event.target;
    if(form.id==='checkoutForm'){
      event.preventDefault();const data=new FormData(form);if(data.get('website'))return;
      const submit=form.querySelector('button[type="submit"]');submit.disabled=true;submit.innerHTML='<span class="spinner"></span> جارٍ إرسال الطلب...';
      const payload={customer_name:String(data.get('name')).trim(),phone:String(data.get('phone')).trim(),city:String(data.get('city')).trim(),area:String(data.get('area')||'').trim(),address:String(data.get('address')).trim(),notes:String(data.get('notes')||'').trim(),items:cart.map(x=>({id:x.id,quantity:x.qty}))};
      try{const result=await api('/api/orders',{method:'POST',body:JSON.stringify(payload)});cart=[];saveCart();const app=document.getElementById('app');app.innerHTML=`<section class="page-shell wrap"><div class="success-panel"><div class="success-icon">✓</div><span class="eyebrow">وصلنا طلبك</span><h2>شكرًا لثقتك في نُقطة</h2><p class="muted">تم تسجيل طلبك. سنتواصل معك لتأكيد العنوان وتكلفة التوصيل قبل التجهيز.</p><div class="order-code">${escapeHtml(result.tracking_code)}</div><p class="secure-note">احتفظ برقم التتبع واستخدمه مع رقم هاتفك في صفحة تتبع الطلب.</p><div class="hero-actions" style="justify-content:center"><a class="btn btn-primary" href="#/track">تتبع الطلب</a><a class="btn btn-outline" target="_blank" rel="noopener" href="${waLink(`مرحبًا، أرسلت طلبًا إلى نُقطة ورقم تتبعه ${result.tracking_code}. أرجو تأكيد الطلب والتوصيل.`)}">تأكيد عبر واتساب ↗</a></div></div></section>`;window.scrollTo({top:0,behavior:'instant'});}
      catch(e){showToast(e.message);submit.disabled=false;submit.textContent='تأكيد إرسال الطلب ←';}
      return;
    }
    if(form.id==='trackForm'){
      event.preventDefault();const code=document.getElementById('trackCode').value.trim(),phone=document.getElementById('trackPhone').value.trim(),out=document.getElementById('trackResult');out.innerHTML='<div class="page-loader"><span></span> جارٍ البحث عن الطلب...</div>';
      try{const result=await api('/api/track',{method:'POST',body:JSON.stringify({tracking_code:code,phone})});out.innerHTML=orderResult(result.order);}
      catch(e){out.innerHTML=`<div class="notice">${escapeHtml(e.message)}</div>`;}
      return;
    }
    if(form.id==='adminLoginForm'){
      event.preventDefault();const pass=document.getElementById('adminPass').value;const btn=form.querySelector('button');btn.disabled=true;
      try{await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:pass})});adminAuthed=true;await adminPage();showToast('تم تسجيل الدخول');}
      catch(e){showToast(e.message);btn.disabled=false;}
    }
  });
  window.addEventListener('hashchange',renderRoute);
  document.documentElement.dataset.theme=readStore('noqta_theme','light');
  document.getElementById('yearNow').textContent=new Date().getFullYear();
  updateHeader();
  loadProducts().finally(renderRoute);
})();
