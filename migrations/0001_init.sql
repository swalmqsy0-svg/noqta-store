PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_desc TEXT NOT NULL,
  description TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '[]',
  usage TEXT NOT NULL DEFAULT '[]',
  price REAL NOT NULL CHECK(price >= 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0),
  image TEXT NOT NULL,
  category TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  tracking_code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  phone_norm TEXT NOT NULL,
  city TEXT NOT NULL,
  area TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  payment_method TEXT NOT NULL DEFAULT 'الدفع عند الاستلام',
  status TEXT NOT NULL DEFAULT 'جديد',
  subtotal REAL NOT NULL CHECK(subtotal >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  unit_price REAL NOT NULL CHECK(unit_price >= 0),
  quantity INTEGER NOT NULL CHECK(quantity > 0),
  line_total REAL NOT NULL CHECK(line_total >= 0)
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_phone_norm ON orders(phone_norm);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

INSERT OR IGNORE INTO products (id,slug,name,short_desc,description,details,usage,price,stock,image,category,active) VALUES
('car-gap-organizer','car-gap-organizer','منظم فجوات مقاعد السيارة – طقم قطعتين','مساحة إضافية لترتيب الأغراض الصغيرة بجانب مقعد السيارة.','منظم عملي يثبت في الفراغ بين المقعد والكونسول أو بجانبه بحسب تصميم السيارة. يساعد على إبقاء الأغراض اليومية قريبة ومرتبة بدل سقوطها في الفراغ.','["الصورة المعروضة تُظهر قطعتين","تصميم أسود بمظهر جلدي وخياطة ظاهرة","مناسب لحفظ الهاتف والأغراض الصغيرة بحسب الحجم","الملاءمة تختلف باختلاف السيارة والمسافة بين المقعد والكونسول"]','["قِس الفراغ بجانب المقعد قبل الطلب.","جرّب القطعة دون إجبارها على مكان ضيق.","لا تضعها في مسار حركة حزام الأمان أو الوسائد الهوائية."]',15,50,'/assets/products/car-organizer.webp','السيارة',1),
('fridge-storage-set','fridge-storage-set','طقم علب تنظيم الثلاجة – 4 قطع','أربع علب شفافة قابلة للسحب لترتيب الخضروات والمحتويات.','طقم من أربع حاويات شفافة لتنظيم مساحة الثلاجة، ورؤية المحتويات بسهولة وسحب العلبة عند الحاجة. يساعد على فصل الأنواع وتقليل الفوضى داخل الرفوف.','["الطقم يتكون من 4 علب","تصميم شفاف لتسهيل رؤية المحتويات","قابلة للسحب والترتيب على رفوف الثلاجة","الأبعاد والسعات التفصيلية غير محددة في بيانات المنتج الحالية"]','["قِس عمق وعرض رف الثلاجة قبل الطلب.","رتب المحتويات بحيث لا تتجاوز حمولة الرف.","لا تضعها في الميكروويف أو غسالة الصحون إلا إذا كانت تعليمات العبوة تسمح بذلك."]',25,50,'/assets/products/fridge-bins.webp','المطبخ والمنزل',1),
('fridge-odor-absorber','fridge-odor-absorber','مزيل روائح الثلاجة القابل لإعادة الاستخدام','أداة توضع داخل الثلاجة للمساعدة على تقليل الروائح غير المرغوبة.','مزيل روائح مخصص للاستخدام داخل الثلاجة. يوضع في مكان مناسب بعيدًا عن الطعام المكشوف، ويُستخدم وفق تعليمات العبوة المرفقة. طريقة إعادة الاستخدام أو التنشيط تعتمد على الموديل الذي يتم توريده.','["تصميم مدمج مناسب لوضعه على رف الثلاجة","الصورة المعروضة توضح وحدات زرقاء بفتحات تهوية","مخصص للاستخدام داخل الثلاجة","لا تتوفر حاليًا بيانات مؤكدة عن مادة الامتصاص أو مدة الفعالية"]','["اتبع تعليمات الاستخدام الموجودة على العبوة.","لا تفتح الوحدة أو تضع محتوياتها مباشرة على الطعام.","استبدلها أو أعد تنشيطها حسب تعليمات الشركة المصنعة."]',6,50,'/assets/products/odor-absorber.webp','المطبخ والمنزل',1),
('digital-kitchen-scale','digital-kitchen-scale','ميزان طعام إلكتروني رقمي SF400','ميزان مطبخ رقمي بسعة معلنة تصل إلى 10 كجم وتدرج 1 جم.','ميزان رقمي للاستخدام في المطبخ وقياس مكونات الطعام. تعرض بيانات القائمة المصورة سعة تصل إلى 10 كجم وتدرجًا قدره 1 جم. اقرأ دليل الاستخدام وتأكد من اختيار وحدة القياس المناسبة قبل الوزن.','["الموديل الظاهر في الصورة: SF400","السعة المعلنة: حتى 10 كجم","التدرج المعلن: 1 جم","شاشة LCD رقمية","الأبعاد ومصدر الطاقة والملحقات تحتاج تأكيدًا من العبوة عند التوريد"]','["ضع الميزان على سطح مستوٍ وثابت.","لا تتجاوز السعة القصوى المعلنة.","تجنب غسل الميزان بالماء؛ نظّف سطحه بقطعة قماش مناسبة."]',30,50,'/assets/products/scale.webp','المطبخ والمنزل',1);
