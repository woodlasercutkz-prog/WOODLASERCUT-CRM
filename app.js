const KEYS = { orders: 'orders', archive: 'archive', clients: 'clients', stock: 'stock', cart: 'woodlasercut-cart', products: 'woodlasercut-products', site: 'woodlasercut-site', reviews: 'woodlasercut-reviews', theme: 'woodlasercut-theme', language: 'woodlasercut-language' };
const PRODUCT_CATEGORIES = [
  { name: 'Именные сувениры и подарки', icon: '✦', kk: 'Атаулы кәдесыйлар мен сыйлықтар', en: 'Personalized souvenirs & gifts' },
  { name: 'Шкатулки', icon: '▣', kk: 'Әшекей қораптар', en: 'Keepsake boxes' },
  { name: 'Конфетницы', icon: '❀', kk: 'Кәмпит салғыштар', en: 'Candy bowls' },
  { name: 'Подарочные сундучки', icon: '♧', kk: 'Сыйлық сандықшалар', en: 'Gift chests' },
  { name: 'Шежіре', icon: '♧', kk: 'Шежіре', en: 'Family trees' },
  { name: 'Салфетницы', icon: '▤', kk: 'Майлық ұстағыштар', en: 'Napkin holders' },
  { name: 'Органайзеры', icon: '▦', kk: 'Органайзерлер', en: 'Organizers' },
  { name: 'Подставки', icon: '▱', kk: 'Тұғырлар', en: 'Stands' },
  { name: 'Часы', icon: '◷', kk: 'Сағаттар', en: 'Clocks' },
  { name: 'Копилки', icon: '◉', kk: 'Ақша жинағыштар', en: 'Piggy banks' },
  { name: 'Вазы декоративные', icon: '♧', kk: 'Сәндік құмыралар', en: 'Decorative vases' },
  { name: 'Брелки', icon: '⌘', kk: 'Салпыншақтар', en: 'Keychains' },
  { name: 'Ключницы', icon: '⚿', kk: 'Кілт салғыштар', en: 'Key holders' },
  { name: 'Чайные домики', icon: '⌂', kk: 'Шай үйлері', en: 'Tea bag houses' },
  { name: 'Коробки для специй', icon: '▥', kk: 'Дәмдеуіш қораптары', en: 'Spice boxes' },
  { name: 'Панно', icon: '▧', kk: 'Паннолар', en: 'Decorative panels' },
  { name: 'Декор на стену', icon: '✿', kk: 'Қабырға декоры', en: 'Wall decor' },
  { name: 'Рамки для картин и фото', icon: '▣', kk: 'Сурет пен фото жақтаулары', en: 'Picture & photo frames' },
  { name: 'Надписи на дощечки под заказ', icon: '✎', kk: 'Тапсырыспен тақтайшаға жазу', en: 'Custom wooden signs' },
  { name: 'Менажницы', icon: '◫', kk: 'Ас мәзіріне арналған табақтар', en: 'Serving boards' },
  { name: 'Хлебницы', icon: '▱', kk: 'Нан салғыштар', en: 'Bread boxes' },
  { name: 'Банные таблички', icon: '♨', kk: 'Моншаға арналған тақтайшалар', en: 'Sauna signs' },
  { name: 'Номерочки', icon: '№', kk: 'Нөмірлер', en: 'Number plaques' },
  { name: 'Оформление «офисные названия кабинетов»', icon: '▤', kk: 'Кеңсе бөлмелеріне арналған атаулар', en: 'Office door signs' },
  { name: 'Конверты из бумаги', icon: '✉', kk: 'Қағаз конверттер', en: 'Paper envelopes' },
  { name: 'Упаковки для подарков', icon: '▣', kk: 'Сыйлық қаптамалары', en: 'Gift packaging' }
];
const DEFAULT_PRODUCT_STORE_CATEGORIES = {
  nameplate: 'Надписи на дощечки под заказ',
  keychain: 'Брелки',
  nightlight: 'Именные сувениры и подарки',
  'cake-topper': 'Именные сувениры и подарки',
  organizer: 'Органайзеры',
  'flower-decor': 'Декор на стену'
};
const PRODUCT_CATEGORY_SHORTLIST = [
  'Именные сувениры и подарки',
  'Шкатулки',
  'Шежіре',
  'Органайзеры',
  'Декор на стену',
  'Брелки'
];
let activeStoreCategory = '*';
const DEFAULT_PRODUCTS = [
  { id: 'nameplate', name: 'Именная табличка', category: 'Фанера', storeCategory: 'Надписи на дощечки под заказ', price: 8500, stock: 4, art: '✿', color: '#fbe5cc', tag: 'Хит мастерской', description: 'Тёплая деталь с именем для дома или мастерской.', image: '', visible: true },
  { id: 'keychain', name: 'Брелок с гравировкой', category: 'Фанера', storeCategory: 'Брелки', price: 2500, stock: 8, art: '♡', color: '#f9dbe5', tag: 'Маленькая радость', description: 'Небольшой подарок с личной гравировкой.', image: '', visible: true },
  { id: 'nightlight', name: 'Ночник «Уют»', category: 'Акрил', storeCategory: 'Именные сувениры и подарки', price: 12500, stock: 2, art: '☼', color: '#e5e0ff', tag: 'Тёплый свет', description: 'Мягкий свет и персональный дизайн для уютного вечера.', image: '', visible: true },
  { id: 'cake-topper', name: 'Свадебный топпер', category: 'Фанера', storeCategory: 'Именные сувениры и подарки', price: 3500, stock: 0, art: '✧', color: '#f9edc9', tag: 'Для особенного дня', description: 'Декор для торта с именами и важной датой.', image: '', visible: true },
  { id: 'organizer', name: 'Настольный органайзер', category: 'Фанера', storeCategory: 'Органайзеры', price: 6500, stock: 3, art: '▤', color: '#dff1e7', tag: 'Порядок с душой', description: 'Удобное место для мелочей и любимых инструментов.', image: '', visible: true },
  { id: 'flower-decor', name: 'Декор «Цветы»', category: 'Оргстекло', storeCategory: 'Декор на стену', price: 7200, stock: 0, art: '❀', color: '#f7dff0', tag: 'Добавь красок', description: 'Лёгкое цветочное украшение, созданное специально для тебя.', image: '', visible: true }
];
const DEFAULT_SITE = {
  heroEyebrow: 'СДЕЛАНО ВРУЧНУЮ · С ЛЮБОВЬЮ',
  heroTitle: 'Подарки с твоей историей',
  heroDescription: 'Дерево, акрил и гравировка — создаём особенные вещи по вашим идеям.',
  heroPromise: '✦ Каждую вещь можно персонализировать',
  catalogTitle: 'Каталог изделий',
  catalogSubtitle: 'Создано на заказ в нашей мастерской',
  categoryImages: {},
  sections: { hero: true, catalog: true, reviews: true },
  design: { fontFamily: 'Trebuchet MS', bodyFontSize: 14, headingFontSize: 32 }
};
const UI_TRANSLATIONS = {
  'Магазин': ['Дүкен', 'Store'], 'Обзор': ['Шолу', 'Overview'], 'Заказы': ['Тапсырыстар', 'Orders'],
  'Галерея работ': ['Жұмыстар галереясы', 'Gallery'], 'Чат': ['Чат', 'Chat'], 'Корзина': ['Себет', 'Cart'],
  'Профиль': ['Профиль', 'Profile'], 'О приложении': ['Қолданба туралы', 'About the app'],
  'Связаться с покупателем по WhatsApp': ['WhatsApp арқылы клиентке жазу', 'Contact a customer on WhatsApp'],
  'Работы нашей мастерской': ['Шеберханамыздың жұмыстары', 'Our workshop projects'],
  'Готовые изделия и идеи для индивидуального заказа.': ['Дайын бұйымдар мен тапсырысқа арналған идеялар.', 'Finished pieces and ideas for custom orders.'],
  'Пока нет опубликованных работ.': ['Әзірше жарияланған жұмыс жоқ.', 'No published work yet.'],
  'Написать в WhatsApp': ['WhatsApp-қа жазу', 'Message on WhatsApp'],
  'В корзину': ['Себетке қосу', 'Add to cart'],
  'О мастерской': ['Шеберхана туралы', 'About the workshop'],
  'WOODLASERCUT — приложение мастерской.': ['WOODLASERCUT — шеберхана қолданбасы.', 'WOODLASERCUT workshop app.'],
  'Позвонить →': ['Қоңырау шалу →', 'Call →'],
  'WOODLASERCUT создаёт подарки и сувениры из дерева и акрила с персональной гравировкой.': ['WOODLASERCUT ағаш пен акрилден жеке гравировкасы бар сыйлықтар мен кәдесыйлар жасайды.', 'WOODLASERCUT makes personalized wooden and acrylic gifts and souvenirs.'],
  'Корзина появится, когда каталог будет включён.': ['Каталог қосылғанда себет қолжетімді болады.', 'The cart will be available when the catalog is enabled.'],
  'Клиенты': ['Клиенттер', 'Customers'], 'Материалы': ['Материалдар', 'Materials'], 'Редактор сайта': ['Сайт редакторы', 'Site editor'],
  'Отчёты': ['Есептер', 'Reports'], 'На главную': ['Басты бетке', 'Home'], 'РАБОЧЕЕ ПРОСТРАНСТВО': ['ЖҰМЫС КЕҢІСТІГІ', 'WORKSPACE'],
  'Мастерская': ['Шеберхана', 'Workshop'], 'На связи': ['Байланыста', 'Online'], 'Офлайн-режим': ['Офлайн режим', 'Offline mode'],
  'Данные хранятся на сервере': ['Деректер серверде сақталады', 'Data is stored on the server'],
  'Сменить тему': ['Тақырыпты ауыстыру', 'Switch theme'], 'Владелец мастерской': ['Шеберхана иесі', 'Workshop owner'],
  'Новый заказ': ['Жаңа тапсырыс', 'New order'], 'Привет, мастер! ✨': ['Сәлем, шебер! ✨', 'Hello, maker! ✨'],
  'ТВОЯ МАСТЕРСКАЯ СЕГОДНЯ': ['БҮГІНГІ ШЕБЕРХАНАҢ', 'YOUR WORKSHOP TODAY'],
  'Все заказы и материалы под рукой. Давай создадим что-то красивое.': ['Барлық тапсырыстар мен материалдар қол астында. Әдемі дүние жасайық.', 'All your orders and materials at hand. Let’s make something beautiful.'],
  'Маленькие цифры, большие дела': ['Шағын сандар, үлкен істер', 'Small numbers, big things'],
  'Сводка по активным заказам': ['Белсенді тапсырыстардың қысқаша есебі', 'Active orders summary'],
  'Активные заказы': ['Белсенді тапсырыстар', 'Active orders'], 'Сумма заказов': ['Тапсырыстар сомасы', 'Order value'],
  'всего в твоей мастерской': ['шеберханаңда барлығы', 'in your workshop'],
  'Свежие заказы': ['Жаңа тапсырыстар', 'Recent orders'], 'Самое важное — всегда на виду': ['Маңыздысы әрдайым көз алдыңда', 'The important things, always in view'],
  'Все заказы →': ['Барлық тапсырыс →', 'All orders →'], 'Материалы в деле': ['Жұмыстағы материалдар', 'Materials in use'],
  'Остатки на складе': ['Қоймадағы қалдықтар', 'Stock on hand'], 'Склад →': ['Қойма →', 'Inventory →'],
  'Пока нет заказов — добавь первый!': ['Әзірше тапсырыс жоқ — біріншісін қос!', 'No orders yet — add your first!'],
  'Добавь материалы, чтобы следить за остатками.': ['Қалдықтарды бақылау үшін материалдар қос.', 'Add materials to track stock levels.'],
  'Каждая классная вещь начинается с идеи.': ['Әрбір тамаша дүние идеядан басталады.', 'Every great thing starts with an idea.'],
  'Поиск по клиенту или изделию': ['Клиент не бұйым бойынша іздеу', 'Search customers or products'],
  'Все статусы': ['Барлық мәртебе', 'All statuses'], 'Активные': ['Белсенді', 'Active'], 'Архив': ['Мұрағат', 'Archive'],
  'Клиент': ['Клиент', 'Customer'], 'Изделие': ['Бұйым', 'Product'], 'Материал': ['Материал', 'Material'],
  'Стоимость': ['Бағасы', 'Price'], 'Статус': ['Мәртебе', 'Status'], 'Оплата': ['Төлем', 'Payment'],
  'Дата': ['Күні', 'Date'], 'Действия': ['Әрекеттер', 'Actions'], 'Поиск по клиенту или изделию': ['Клиент не бұйым бойынша іздеу', 'Search customers or products'],
  'Без имени': ['Атаусыз', 'Unnamed'], 'Телефон не указан': ['Телефон көрсетілмеген', 'No phone provided'],
  'Новый': ['Жаңа', 'New'], 'В работе': ['Орындалуда', 'In progress'], 'Готов': ['Дайын', 'Ready'],
  'Оплачен': ['Төленді', 'Paid'], 'Не оплачен': ['Төленбеді', 'Unpaid'], 'Звонок': ['Қоңырау', 'Call'],
  'Вернуть': ['Қайтару', 'Restore'], 'Ничего не нашлось — попробуй другой запрос.': ['Ештеңе табылмады — басқа сұрау енгіз.', 'No results — try another search.'],
  'В архиве пока пусто.': ['Мұрағат әзірше бос.', 'The archive is empty.'], 'Заказов пока нет — пора создать первый!': ['Әзірше тапсырыс жоқ — біріншісін жаса!', 'No orders yet — create the first one!'],
  'Люди, которые выбирают вещи с душой.': ['Жан жылуын бағалайтын адамдар.', 'People who choose things made with care.'],
  'Найти клиента': ['Клиентті табу', 'Find a customer'], 'Клиент': ['Клиент', 'Customer'],
  'Добавь первый заказ — здесь появятся клиенты.': ['Алғашқы тапсырысты қос — клиенттер осында көрінеді.', 'Add the first order to see customers here.'],
  'Всё нужное для новых красивых проектов.': ['Жаңа әдемі жобаларға қажеттінің бәрі.', 'Everything you need for beautiful new projects.'],
  'На складе': ['Қоймада', 'In stock'], 'низкий остаток отмечен': ['аз қалдық белгіленген', 'low stock is flagged'],
  'Почти закончилось': ['Бітуге жақын', 'Running low'], 'Всё в порядке': ['Барлығы дұрыс', 'All good'],
  'Добавить материал': ['Материал қосу', 'Add material'], 'Повторное название обновит остаток': ['Атауы қайталанса, қалдық жаңартылады.', 'An existing name updates its stock.'],
  'Название материала': ['Материал атауы', 'Material name'], 'Количество, ед.': ['Саны, дана', 'Quantity, units'],
  'Например, фанера 3 мм': ['Мысалы, 3 мм фанера', 'For example, 3 mm plywood'], '＋ Сохранить остаток': ['＋ Қалдықты сақтау', '＋ Save stock'],
  'Пока пусто — добавь свой первый материал.': ['Әзірше бос — алғашқы материалыңды қос.', 'Nothing here yet — add your first material.'],
  'Цифры помогают мастерской расти.': ['Сандар шеберхананың дамуына көмектеседі.', 'Numbers help your workshop grow.'],
  'Экспорт заказов CSV': ['Тапсырыстарды CSV-ге экспорттау', 'Export orders CSV'],
  'Резервная копия JSON': ['JSON сақтық көшірмесі', 'JSON backup'], 'Активные заказы на сумму': ['Белсенді тапсырыстар сомасы', 'Active order value'],
  'Уже оплачено': ['Төленді', 'Paid so far'], 'Ожидает оплаты': ['Төлем күтілуде', 'Awaiting payment'],
  'Заказы за неделю': ['Аптадағы тапсырыстар', 'Orders this week'],
  'Сумма новых заказов за последние 7 дней': ['Соңғы 7 күндегі жаңа тапсырыстар сомасы', 'Value of new orders in the last 7 days'],
  'Перенос данных': ['Деректерді тасымалдау', 'Data transfer'],
  'Скачай резервную копию или восстанови данные из файла.': ['Сақтық көшірмені жүктеп ал немесе деректерді файлдан қалпына келтір.', 'Download a backup or restore data from a file.'],
  'Скачать резервную копию': ['Сақтық көшірмені жүктеу', 'Download backup'], 'Восстановить из JSON': ['JSON-нан қалпына келтіру', 'Restore from JSON'],
  'Очистить все данные': ['Барлық деректі өшіру', 'Clear all data'], 'Разделы сайта': ['Сайт бөлімдері', 'Site sections'],
  'Товары витрины': ['Дүкен тауарлары', 'Store products'], 'Отзывы покупателей': ['Сатып алушылар пікірлері', 'Customer reviews'],
  'Настраивай витрину: её разделы, товары и отзывы.': ['Витрина бөлімдерін, тауарлар мен пікірлерді бапта.', 'Customize storefront sections, products, and reviews.'],
  'Открыть витрину →': ['Витринаны ашу →', 'Open storefront →'], 'Первый экран': ['Басты экран', 'Hero section'],
  'Заголовок и приветствие на главной витрины': ['Витринаның басты бетіндегі тақырып пен сәлемдесу', 'Storefront headline and welcome message'],
  'Надпись над заголовком': ['Тақырып үстіндегі жазу', 'Eyebrow text'], 'Заголовок': ['Тақырып', 'Heading'],
  'Описание': ['Сипаттама', 'Description'], 'Короткая подпись': ['Қысқа жазу', 'Short tagline'],
  'Показывать первый экран': ['Басты экранды көрсету', 'Show hero section'], 'Промо-блок в начале витрины': ['Витрина басындағы промо-блок', 'Promotional block at top of storefront'],
  'Каталог': ['Каталог', 'Catalog'], 'Заголовки товарного раздела': ['Тауар бөлімінің тақырыптары', 'Product section headings'],
  'Заголовок раздела': ['Бөлім тақырыбы', 'Section heading'], 'Подзаголовок': ['Қосымша тақырып', 'Subtitle'],
  'Показывать каталог и корзину': ['Каталог пен себетті көрсету', 'Show catalog and cart'],
  'Посетители смогут выбирать и заказывать товары': ['Келушілер тауарларды таңдап, тапсырыс бере алады', 'Visitors can select and order products'],
  'Публикуй отзывы после согласия клиентов': ['Клиенттердің келісімімен пікірлерді жарияла', 'Publish reviews with customers’ permission'],
  'Показывать отзывы на витрине': ['Пікірлерді витринада көрсету', 'Show reviews on storefront'],
  'Отзывы добавляются во вкладке «Отзывы»': ['Пікірлер «Пікірлер» бөлімінде қосылады', 'Add reviews in the Reviews tab'],
  'Изменения сохраняются на сервере.': ['Өзгерістер серверде сақталады.', 'Changes are saved on the server.'],
  'Сохранить разделы': ['Бөлімдерді сақтау', 'Save sections'], 'Товары витрины': ['Дүкен тауарлары', 'Store products'],
  'Добавляй изделия, описания и фотографии.': ['Бұйымдар, сипаттамалар мен фотолар қос.', 'Add products, descriptions, and photos.'],
  '＋ Новый товар': ['＋ Жаңа тауар', '＋ New product'], 'Каталог пуст. Добавь свой первый товар.': ['Каталог бос. Алғашқы тауарыңды қос.', 'The catalog is empty. Add your first product.'],
  'Описание не добавлено': ['Сипаттама қосылмаған', 'No description added'], 'В магазине': ['Дүкенде', 'In store'],
  'Скрыт': ['Жасырын', 'Hidden'], 'Изменить': ['Өзгерту', 'Edit'], 'Показать': ['Көрсету', 'Show'],
  'Удалить': ['Жою', 'Delete'], 'Добавляй отзывы с разрешения клиентов и публикуй их на витрине.': ['Клиенттердің рұқсатымен пікір қосып, витринада жарияла.', 'Add reviews with customer consent and publish them on the storefront.'],
  '＋ Новый отзыв': ['＋ Жаңа пікір', '＋ New review'], 'Опубликован': ['Жарияланған', 'Published'],
  'Отзывов пока нет. Добавь первый, получив согласие клиента.': ['Әзірше пікір жоқ. Клиенттің келісімімен біріншісін қос.', 'No reviews yet. Add one with the customer’s consent.'],
  'Разделы редактора': ['Редактор бөлімдері', 'Editor sections'], 'Отзывы': ['Пікірлер', 'Reviews'],
  'СДЕЛАНО ВРУЧНУЮ · С ЛЮБОВЬЮ': ['ҚОЛМЕН ЖАСАЛҒАН · СҮЙІСПЕНШІЛІКПЕН', 'HANDMADE · WITH LOVE'],
  'Вещи, которые становятся историями.': ['Естелікке айналатын бұйымдар.', 'Objects that become stories.'],
  'Дерево, акрил и немного волшебства. Выбери изделие — мы бережно изготовим его для тебя.': ['Ағаш, акрил және сиқыр. Бұйымды таңда — біз оны саған ұқыппен жасаймыз.', 'Wood, acrylic, and a little magic. Choose an item and we’ll carefully make it for you.'],
  '✦ Каждую вещь можно персонализировать': ['✦ Әр бұйымды жекелендіруге болады', '✦ Every item can be personalized'],
  'Маленький каталог больших радостей': ['Үлкен қуаныш сыйлайтын шағын каталог', 'A little catalog of big joys'],
  'Создано на заказ в нашей мастерской': ['Шеберханада тапсырыспен жасалған', 'Made to order in our workshop'],
  'Найти изделие': ['Бұйымды табу', 'Find a product'], 'Твоя корзина': ['Себетің', 'Your cart'],
  'Корзина пока пустая': ['Себет әзірше бос', 'Your cart is empty'], 'Выбери что-нибудь особенное из каталога.': ['Каталогтан ерекше бір бұйым таңда.', 'Choose something special from the catalog.'],
  'Итого': ['Барлығы', 'Total'], 'Перейти к оформлению': ['Рәсімдеуге өту', 'Proceed to checkout'],
  'Сначала подтвердим заказ, потом обсудим оплату.': ['Алдымен тапсырысты растап, содан кейін төлемді талқылаймыз.', 'We’ll confirm the order first, then discuss payment.'],
  '＋ В корзину': ['＋ Себетке', '＋ Add to cart'], 'Хит мастерской': ['Шеберхана хиті', 'Workshop favorite'],
  'Пока нет отзывов. Стань первым, кто поделится впечатлением.': ['Әзірше пікір жоқ. Алғашқы болып әсеріңмен бөліс.', 'No reviews yet. Be the first to share your thoughts.'],
  'Тёплые слова покупателей': ['Сатып алушылардың жылы лебізі', 'Kind words from customers'],
  'Нам важно, что ты думаешь о нашей работе.': ['Біздің жұмыс туралы пікірің маңызды.', 'We care about what you think of our work.'],
  'Витрина скоро пополнится изделиями.': ['Витрина жақында жаңа бұйымдармен толығады.', 'The storefront will have new products soon.'],
  'Витрина временно скрыта. Открой редактор сайта, чтобы показать разделы.': ['Витрина уақытша жасырылған. Бөлімдерді көрсету үшін сайт редакторын аш.', 'The storefront is hidden. Open the site editor to show sections.'],
  'На заказ в нашей мастерской': ['Шеберханада тапсырыспен', 'Made to order in our workshop'],
  'Оценка': ['Баға', 'Rating'], 'Имя покупателя': ['Сатып алушының аты', 'Customer name'], 'Отзыв': ['Пікір', 'Review'],
  'Сохранить товар': ['Тауарды сақтау', 'Save product'], 'Сохранить отзыв': ['Пікірді сақтау', 'Save review'],
  'Новое изделие': ['Жаңа бұйым', 'New product'], 'Изменить товар': ['Тауарды өзгерту', 'Edit product'],
  'Добавить отзыв': ['Пікір қосу', 'Add review'], 'Изменить отзыв': ['Пікірді өзгерту', 'Edit review'],
  'ТВОЯ КОРЗИНА': ['СЕБЕТІҢ', 'YOUR CART'], 'Создать заказ': ['Тапсырыс жасау', 'Create order'],
  'Имя клиента': ['Клиенттің аты', 'Customer name'], 'Телефон': ['Телефон', 'Phone'],
  'Стоимость, ₸': ['Бағасы, ₸', 'Price, ₸'], 'Примечание': ['Ескертпе', 'Note'],
  'Фото изделия': ['Бұйым фотосы', 'Product photo'], 'Заказ уже оплачен': ['Тапсырыс төленді', 'Order already paid'],
  'Отмена': ['Болдырмау', 'Cancel'], 'Сохранить заказ': ['Тапсырысты сақтау', 'Save order'],
  'Куда доставить радость?': ['Қуанышты қайда жеткіземіз?', 'Where should we deliver your joy?'],
  'Пожелания к заказу': ['Тапсырысқа тілектер', 'Order preferences'], 'Оформить заказ': ['Тапсырыс беру', 'Place order'],
  'Вернуться в магазин': ['Дүкенге оралу', 'Back to store'], 'Показывать товар в магазине': ['Тауарды дүкенде көрсету', 'Show product in store'],
  'Оценка': ['Баға', 'Rating'], 'Показывать отзыв в магазине': ['Пікірді дүкенде көрсету', 'Show review in store'],
  'Оформление текста': ['Мәтін безендірілуі', 'Typography'], 'Настрой шрифт и размеры на витрине и в CRM.': ['Витрина мен CRM-дегі қаріп пен өлшемді бапта.', 'Set fonts and sizes for the storefront and CRM.'],
  'Шрифт интерфейса': ['Интерфейс қарпі', 'Interface font'], 'Размер текста': ['Мәтін өлшемі', 'Text size'],
  'Размер заголовков': ['Тақырып өлшемі', 'Heading size'], 'Именная табличка': ['Атаулы тақтайша', 'Name plaque'],
  'Брелок с гравировкой': ['Оюлы салпыншақ', 'Engraved keychain'], 'Ночник «Уют»': ['«Жайлылық» түнгі шамы', '“Cozy” night light'],
  'Свадебный топпер': ['Үйлену тортына арналған безендіргіш', 'Wedding cake topper'],
  'Настольный органайзер': ['Үстел органайзері', 'Desk organizer'], 'Декор «Цветы»': ['«Гүлдер» декоры', '“Flowers” decor'],
  'Фанера': ['Фанера', 'Plywood'], 'Акрил': ['Акрил', 'Acrylic'], 'Оргстекло': ['Органикалық шыны', 'Plexiglass'],
  'Тёплая деталь с именем для дома или мастерской.': ['Үйге не шеберханаға арналған есімі бар жылы бұйым.', 'A warm personalized touch for home or workshop.'],
  'Небольшой подарок с личной гравировкой.': ['Жеке оюы бар шағын сыйлық.', 'A small gift with a personal engraving.'],
  'Мягкий свет и персональный дизайн для уютного вечера.': ['Жайлы кешке арналған жұмсақ жарық пен жеке дизайн.', 'Soft light and a custom design for cozy evenings.'],
  'Декор для торта с именами и важной датой.': ['Есімдер мен маңызды күні бар торт безендіргіші.', 'Cake decor with names and a special date.'],
  'Удобное место для мелочей и любимых инструментов.': ['Ұсақ заттар мен сүйікті құралдарға ыңғайлы орын.', 'A handy place for small items and favorite tools.'],
  'Лёгкое цветочное украшение, созданное специально для тебя.': ['Саған арнап жасалған жеңіл гүл әшекейі.', 'A delicate floral decoration made just for you.'],
  'Тёплый свет': ['Жылы жарық', 'Warm light'], 'Маленькая радость': ['Шағын қуаныш', 'A little joy'],
  'Для особенного дня': ['Ерекше күнге', 'For a special day'], 'Порядок с душой': ['Жан жылуымен жасалған тәртіп', 'Organized with care'],
  'Добавь красок': ['Бояу қос', 'Add some color'], 'Другое': ['Басқа', 'Other'], 'Дерево': ['Ағаш', 'Wood'],
  'Покупатель': ['Сатып алушы', 'Customer'], 'Сохранить разделы': ['Бөлімдерді сақтау', 'Save sections'],
  'Не удалось сохранить данные. Возможно, хранилище заполнено.': ['Деректер сақталмады. Құрылғы жады толған болуы мүмкін.', 'Could not save data. Storage may be full.'],
  'Изменения товара сохранены': ['Тауар өзгерістері сақталды', 'Product changes saved'], 'Товар добавлен в каталог': ['Каталогқа тауар қосылды', 'Product added to catalog'],
  'Изменения отзыва сохранены': ['Пікір өзгерістері сақталды', 'Review changes saved'], 'Отзыв добавлен': ['Пікір қосылды', 'Review added'],
  'Разделы витрины сохранены': ['Витрина бөлімдері сақталды', 'Storefront sections saved'],
  'Заказ добавлен — пусть получится красиво! ✨': ['Тапсырыс қосылды — әдемі дүние болсын! ✨', 'Order added — let’s make something beautiful! ✨'],
  'Заказ оформлен! Скоро свяжемся с тобой ✨': ['Тапсырыс берілді! Жақында хабарласамыз ✨', 'Order placed! We’ll be in touch soon ✨'],
  'Корзина пуста — добавь изделие из каталога.': ['Себет бос — каталогтан бұйым қос.', 'Your cart is empty — add a product from the catalog.'],
  'Товар опубликован в магазине': ['Тауар дүкенде жарияланды', 'Product published in store'], 'Товар скрыт в магазине': ['Тауар дүкенде жасырылды', 'Product hidden in store'],
  'Товар удалён из каталога': ['Тауар каталогтан жойылды', 'Product removed from catalog'],
  'Отзыв опубликован': ['Пікір жарияланды', 'Review published'], 'Отзыв скрыт': ['Пікір жасырылды', 'Review hidden'],
  'Отзыв удалён': ['Пікір жойылды', 'Review deleted'], 'Заказ перемещён в архив': ['Тапсырыс мұрағатқа жіберілді', 'Order moved to archive'],
  'Заказ возвращён в активные': ['Тапсырыс белсенділерге қайтарылды', 'Order restored to active'],
  'Оплата отмечена': ['Төлем белгіленді', 'Payment marked as received'], 'Отметка об оплате снята': ['Төлем белгісі алынды', 'Payment mark removed'],
  'Статус заказа обновлён': ['Тапсырыс мәртебесі жаңартылды', 'Order status updated'],
  'Добавили в корзину ✨': ['Себетке қосылды ✨', 'Added to cart ✨'], 'Данные мастерской очищены': ['Шеберхана деректері өшірілді', 'Workshop data cleared'],
  'Сначала скачай резервную копию.': ['Алдымен сақтық көшірмені жүктеп ал.', 'Download a backup first.'],
  'Язык интерфейса': ['Интерфейс тілі', 'Interface language'],
  'Вход и регистрация': ['Кіру және тіркелу', 'Sign in and register'],
  'Запрос отправлен продавцу': ['Сұрау сатушыға жіберілді', 'Request sent to the seller'],
  'Обновить список': ['Тізімді жаңарту', 'Refresh list'], 'Гость': ['Қонақ', 'Guest'],
  'Вы вошли в кабинет продавца.': ['Сатушы кабинетіне кірдіңіз.', 'You are signed in to the seller dashboard.'],
  'Вы вошли как': ['Сіз кірдіңіз:', 'Signed in as'], 'Телефон:': ['Телефон:', 'Phone:'],
  'Войти / регистрация': ['Кіру / тіркелу', 'Sign in / register'], 'Клиент': ['Клиент', 'Customer'],
  'Продавец': ['Сатушы', 'Seller'], 'Заявки': ['Сұраулар', 'Requests'],
  'Регистрация': ['Тіркелу', 'Register'], 'Вход в аккаунт': ['Аккаунтқа кіру', 'Sign in'],
  'Отправить запрос': ['Сұрау жіберу', 'Send request'], 'Подтвердить код': ['Кодты растау', 'Verify code'],
  'Запрос поступит продавцу в WhatsApp. После подтверждения код придёт на этот номер.': ['Сұрау сатушының WhatsApp нөміріне жіберіледі. Растағаннан кейін код осы нөмірге келеді.', 'Your request will be sent to the seller on WhatsApp. After approval, a code will be sent to this number.'],
  'Код из WhatsApp': ['WhatsApp кодын енгізіңіз', 'WhatsApp code'], 'Пароль продавца': ['Сатушы құпиясөзі', 'Seller password'],
  'Войти в кабинет продавца': ['Сатушы кабинетіне кіру', 'Sign in to seller dashboard'],
  'Выйти из аккаунта': ['Аккаунттан шығу', 'Sign out'], 'Ожидание подтверждения продавцом.': ['Сатушының растауы күтілуде.', 'Waiting for seller approval.'],
  'Заявки на вход и регистрацию': ['Кіру және тіркелу сұраулары', 'Sign-in and registration requests'],
  'Подтверждай запрос только после проверки номера клиента.': ['Клиент нөмірін тексергеннен кейін ғана сұрауды раста.', 'Approve a request only after checking the customer number.'],
  'Код 2FA для подтверждения': ['Растауға арналған 2FA коды', '2FA code to approve'],
  'Подтвердить и отправить код': ['Растап, код жіберу', 'Approve and send code'],
  'Новых заявок нет.': ['Жаңа сұраулар жоқ.', 'No pending requests.'],
  'Аккаунт клиента': ['Клиент аккаунты', 'Customer account'], 'Кабинет продавца': ['Сатушы кабинеті', 'Seller dashboard'],
  'Код отправлен. Проверьте WhatsApp.': ['Код жіберілді. WhatsApp-ты тексеріңіз.', 'Code sent. Check WhatsApp.'],
  'Сессия восстановлена': ['Сессия қалпына келтірілді', 'Session restored'],
  'Вход выполнен': ['Сәтті кірдіңіз', 'Signed in successfully'],
  'Вы вышли из аккаунта': ['Аккаунттан шықтыңыз', 'Signed out'],
  'Не удалось связаться с сервером авторизации. Проверьте адрес API и подключение.': ['Авторизация серверіне қосылу мүмкін болмады. API мекенжайы мен байланысты тексеріңіз.', 'Could not reach the authentication server. Check the API URL and connection.'],
  'Неверный номер или действие. Используйте международный формат с кодом страны.': ['Нөмір немесе әрекет қате. Ел коды бар халықаралық пішімді пайдаланыңыз.', 'Invalid number or action. Use international format with country code.'],
  'WhatsApp не настроен на сервере.': ['Серверде WhatsApp бапталмаған.', 'WhatsApp is not configured on the server.'],
  'Не удалось отправить сообщение WhatsApp.': ['WhatsApp хабарламасын жіберу мүмкін болмады.', 'Could not send the WhatsApp message.'],
  'Код неверный или срок его действия истёк.': ['Код қате немесе мерзімі өтіп кеткен.', 'The code is incorrect or has expired.'],
  'Неверный пароль или код 2FA.': ['Құпиясөз немесе 2FA коды қате.', 'Incorrect password or 2FA code.'],
  'Нет доступа. Войдите в кабинет продавца.': ['Рұқсат жоқ. Сатушы кабинетіне кіріңіз.', 'Access denied. Sign in to the seller dashboard.'],
  'Сервис авторизации не настроен.': ['Авторизация қызметі бапталмаған.', 'Authentication service is not configured.'],
  'Слишком много попыток. Попробуйте позже.': ['Әрекет тым көп. Кейінірек қайталаңыз.', 'Too many attempts. Try again later.'],
  'Шрифт и размеры': ['Қаріп пен өлшем', 'Fonts and sizes'],
  'МАСТЕРСКАЯ': ['ШЕБЕРХАНА', 'WORKSHOP'], 'Твоя мастерская, твои правила.': ['Шеберханаң, өз ережең.', 'Your workshop, your rules.'],
  'Остаток материалов обновлён': ['Материал қалдығы жаңартылды', 'Material stock updated'],
  'Категории товаров': ['Тауар санаттары', 'Product categories'],
  'Все товары': ['Барлық тауар', 'All products'],
  'Все категории': ['Барлық санат', 'All categories'],
  'Под заказ': ['Тапсырыспен', 'Made to order'],
  'Подобрать подарок в WhatsApp': ['WhatsApp арқылы сыйлық таңдау', 'Find a gift on WhatsApp'],
  'Листать каталог': ['Каталогты қарау', 'Browse the catalog'],
  'Ручная работа': ['Қолдан жасалған', 'Handmade'],
  'Персональная гравировка': ['Жеке гравировка', 'Personalized engraving'],
  'Доставка по Казахстану': ['Қазақстан бойынша жеткізу', 'Delivery across Kazakhstan'],
  'Каталог изделий': ['Бұйымдар каталогы', 'Product catalog'],
  'Подарки с твоей историей': ['Өз тарихың бар сыйлықтар', 'Gifts with your story'],
  'Дерево, акрил и гравировка — создаём особенные вещи по вашим идеям.': ['Ағаш, акрил және гравировка — идеяңыз бойынша ерекше бұйымдар жасаймыз.', 'Wood, acrylic, and engraving — made to bring your ideas to life.'],
  'Создаём на заказ — от идеи до готового подарка.': ['Идеядан дайын сыйлыққа дейін тапсырыспен жасаймыз.', 'Made to order, from your idea to a finished gift.'],
  'Найти изделие или категорию': ['Бұйым не санатты іздеу', 'Search products or categories'],
  'В каталоге': ['Каталогта', 'In catalog'],
  'Ещё категории': ['Тағы санаттар', 'More categories'],
  'В этой категории пока нет опубликованных товаров.': ['Бұл санатта әзірге жарияланған тауар жоқ.', 'No published products in this category yet.'],
  'Ничего не найдено — попробуйте другой запрос.': ['Ештеңе табылмады — басқа сұрау енгізіңіз.', 'No results found — try another search.'],
  'Измените запрос или выберите другую категорию.': ['Сұрауды өзгертіңіз немесе басқа санатты таңдаңыз.', 'Change your search or choose another category.'],
  'Напишите нам — изготовим по вашему запросу.': ['Бізге жазыңыз — сұрауыңыз бойынша жасап береміз.', 'Message us and we’ll make it to order.'],
  'Витрина скоро пополнится изделиями.': ['Витрина жақында жаңа бұйымдармен толығады.', 'New pieces are coming to the storefront soon.'],
  'Материал изделия': ['Бұйым материалы', 'Product material'],
  'Категория витрины': ['Витрина санаты', 'Storefront category'],
  'Выберите категорию': ['Санатты таңдаңыз', 'Choose a category'],
  'Например, фанера 3 мм': ['Мысалы, 3 мм фанера', 'For example, 3 mm plywood'],
  'Доступные категории': ['Қолжетімді санаттар', 'Available categories']
};
const CALENDAR_NAMES = {
  ru: {
    weekdays: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
    weekdaysShort: ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'],
    months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
    monthsShort: ['янв.', 'февр.', 'мар.', 'апр.', 'май', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.']
  },
  kk: {
    weekdays: ['жексенбі', 'дүйсенбі', 'сейсенбі', 'сәрсенбі', 'бейсенбі', 'жұма', 'сенбі'],
    weekdaysShort: ['жк', 'дс', 'сс', 'ср', 'бс', 'жм', 'сб'],
    months: ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'],
    monthsShort: ['қаң.', 'ақп.', 'нау.', 'сәу.', 'мам.', 'мау.', 'шіл.', 'там.', 'қыр.', 'қаз.', 'қар.', 'желт.']
  },
  en: {
    weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
};
const PUBLIC_VIEWS = new Set(['store', 'gallery', 'about']);
let currentView = 'store';
let editorTab = 'sections';
const savedLanguage = localStorage.getItem(KEYS.language);
let currentLanguage = ['ru', 'kk', 'en'].includes(savedLanguage) ? savedLanguage : 'ru';
let authSession = null;
let authToken = sessionStorage.getItem('crm_auth_token') || '';
let sellerRequests = [];
let sellerLoginOpen = false;
let sellerPhoneLookup = null;
let toastTimer;
let deferredInstallPrompt;
let orders = [];
let archive = [];
let clients = [];
let stock = [];
let products = [];
let siteContent = normalizeSiteContent();
let reviews = [];
let cart = readArray(KEYS.cart)
  .map(item => ({ id: item.id, quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)) }));
const pageContent = document.getElementById('pageContent');
const orderDialog = document.getElementById('orderDialog');
const orderForm = document.getElementById('orderForm');
const checkoutDialog = document.getElementById('checkoutDialog');
const checkoutForm = document.getElementById('checkoutForm');
const productDialog = document.getElementById('productDialog');
const productForm = document.getElementById('productForm');
const productDetailDialog = document.getElementById('productDetailDialog');
const galleryPhotoDialog = document.getElementById('galleryPhotoDialog');
const reviewDialog = document.getElementById('reviewDialog');
const reviewForm = document.getElementById('reviewForm');
const authDialog = document.getElementById('authDialog');
const customerRequestForm = document.getElementById('customerRequestForm');
const customerVerifyForm = document.getElementById('customerVerifyForm');
const sellerLoginForm = document.getElementById('sellerLoginForm');
const API_BASE_URL = (document.querySelector('meta[name="api-base-url"]')?.content || '').trim().replace(/\/+$/, '');
const SUPABASE_PUBLISHABLE_KEY = document.querySelector('meta[name="supabase-publishable-key"]')?.content || '';

const DATA_API_URL = ((document.querySelector('meta[name="api-data-url"]')?.content || '').trim().replace(/\/+$/, '')) ||
  API_BASE_URL.replace(/\/crm-api$/, '/crm-data');
const SERVER_KEYS = ['orders', 'archive', 'clients', 'stock', 'products', 'site', 'reviews'];
const LEGACY_KEYS = { orders: KEYS.orders, archive: KEYS.archive, clients: KEYS.clients, stock: KEYS.stock, products: KEYS.products, site: KEYS.site, reviews: KEYS.reviews };
let dataLoaded = false;
let loadedRole = null;
let dataFailed = '';
let lastDataRole = null;
let serverSnapshot = {};
let serverNulls = {};
let knownOrderIds = [];
let loadSeq = 0;
let savingCount = 0;
let saveChain = Promise.resolve();
let legacyPending = false;

function currentDocs() {
  return { orders, archive, clients, stock, products, site: siteContent, reviews };
}

async function dataApi(path, options = {}) {
  if (!DATA_API_URL) throw new Error('Не настроен адрес сервера данных.');
  const headers = { 'Content-Type': 'application/json' };
  if (SUPABASE_PUBLISHABLE_KEY) headers.apikey = SUPABASE_PUBLISHABLE_KEY;
  if (authToken) headers.Authorization = `Bearer ${authToken}`;
  let response;
  try {
    response = await fetch(`${DATA_API_URL}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });
  } catch (error) {
    console.error('Data API request failed.', error);
    throw new Error('Нет связи с сервером. Проверьте подключение к интернету.');
  }
  let payload = null;
  try { payload = await response.json(); } catch (error) { payload = null; }
  if (!response.ok) {
    const code = payload?.error?.code;
    const messages = {
      AUTHENTICATION_REQUIRED: 'Сессия истекла. Войдите заново.',
      ROLE_FORBIDDEN: 'Недостаточно прав для этого действия.',
      RATE_LIMITED: 'Слишком много попыток. Подождите и повторите.',
      BODY_TOO_LARGE: 'Слишком большой объём данных. Уменьшите размер фотографий.',
      ORIGIN_NOT_ALLOWED: 'Этому сайту не разрешено обращаться к серверу.',
      OTP_SERVICE_NOT_CONFIGURED: 'Защита сервера не настроена.',
      SUPABASE_NOT_CONFIGURED: 'Сервис Supabase не настроен.',
      INVALID_REQUEST: payload?.error?.message || 'Проверьте введённые данные.'
    };
    const error = new Error(messages[code] || payload?.error?.message || 'Ошибка сервера. Попробуйте позже.');
    error.status = response.status;
    error.code = code;
    throw error;
  }
  return payload;
}

function hasUnsavedChanges() {
  if (authSession?.role !== 'seller' || loadedRole !== 'seller') return false;
  const docs = currentDocs();
  return SERVER_KEYS.some(key => serverSnapshot[key] !== JSON.stringify(docs[key]));
}

function applyServerData(data, role) {
  const list = value => (Array.isArray(value) ? value : null);
  const isSeller = role === 'seller';
  products = (list(data.products) || DEFAULT_PRODUCTS).map(normalizeProduct);
  const site = data.site && typeof data.site === 'object' && !Array.isArray(data.site) ? data.site : {};
  siteContent = normalizeSiteContent(site);
  reviews = (list(data.reviews) || []).map(normalizeReview);
  orders = isSeller ? (list(data.orders) || []).map(normalizeOrder) : [];
  archive = isSeller ? (list(data.archive) || []).map(normalizeOrder) : [];
  clients = isSeller ? (list(data.clients) || []) : [];
  stock = isSeller ? (list(data.stock) || []) : [];
  cart = cart.filter(item => products.some(product => product.id === item.id));
  serverNulls = {};
  SERVER_KEYS.forEach(key => { serverNulls[key] = data[key] === null || data[key] === undefined; });
  const docs = currentDocs();
  serverSnapshot = {};
  SERVER_KEYS.forEach(key => { serverSnapshot[key] = JSON.stringify(docs[key]); });
  knownOrderIds = orders.map(order => order.id);
  loadedRole = role === 'seller' ? 'seller' : 'guest';
}

function mergeLegacyData() {
  if (loadedRole !== 'seller') return false;
  const readLocal = key => {
    try {
      const raw = localStorage.getItem(LEGACY_KEYS[key]);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  };
  let changed = false;
  const unionBy = (current, legacy, idOf, normalize) => {
    const seen = new Set(current.map(idOf));
    const extra = legacy.filter(item => item && !seen.has(idOf(item))).map(normalize);
    if (!extra.length) return current;
    changed = true;
    return [...current, ...extra];
  };
  const localOrders = readLocal('orders');
  if (Array.isArray(localOrders)) orders = unionBy(orders, localOrders, item => String(item.id), normalizeOrder);
  const localArchive = readLocal('archive');
  if (Array.isArray(localArchive)) archive = unionBy(archive, localArchive, item => String(item.id), normalizeOrder);
  const localClients = readLocal('clients');
  if (Array.isArray(localClients)) clients = unionBy(clients, localClients, item => JSON.stringify(item), item => item);
  const localStock = readLocal('stock');
  if (Array.isArray(localStock)) stock = unionBy(stock, localStock, item => String(item.name).toLowerCase(), item => item);
  const localProducts = readLocal('products');
  if (Array.isArray(localProducts) && localProducts.length &&
      JSON.stringify(products) === JSON.stringify(DEFAULT_PRODUCTS.map(normalizeProduct))) {
    products = localProducts.map(normalizeProduct);
    changed = true;
  }
  const localSite = readLocal('site');
  if (serverNulls.site && localSite && typeof localSite === 'object' && !Array.isArray(localSite)) {
    siteContent = normalizeSiteContent(localSite);
    changed = true;
  }
  const localReviews = readLocal('reviews');
  if (serverNulls.reviews && Array.isArray(localReviews) && localReviews.length) {
    reviews = localReviews.map(normalizeReview);
    changed = true;
  }
  if (changed) legacyPending = true;
  else removeLegacyData();
  return changed;
}

function removeLegacyData() {
  try {
    Object.values(LEGACY_KEYS).forEach(key => localStorage.removeItem(key));
  } catch (error) {
    console.error('Не удалось очистить старые локальные данные.', error);
  }
}

async function refreshData({ silent = false } = {}) {
  const seq = ++loadSeq;
  let result;
  try {
    result = await dataApi('/api/data');
  } catch (error) {
    if (seq !== loadSeq) return;
    console.error('Не удалось загрузить данные.', error);
    if (!dataLoaded) {
      dataFailed = error.message;
      render();
    } else if (!silent) {
      showToast(error.message);
    }
    return;
  }
  if (seq !== loadSeq) return;
  const role = result.role === 'seller' ? 'seller' : 'guest';
  if (role === 'seller' && authSession?.role !== 'seller') return;
  if (dataLoaded && (savingCount > 0 || hasUnsavedChanges())) return;
  if (dataLoaded && silent) {
    const active = document.activeElement;
    if (active && pageContent.contains(active) && active.matches('input, textarea, select')) return;
  }
  const before = JSON.stringify(currentDocs());
  applyServerData(result.data || {}, role);
  dataLoaded = true;
  dataFailed = '';
  const migrated = mergeLegacyData();
  if (migrated) persist();
  if (!silent || before !== JSON.stringify(currentDocs())) render();
}

function handleRoleChange() {
  const role = authSession?.role || 'guest';
  if (role === lastDataRole) return;
  lastDataRole = role;
  dataLoaded = false;
  loadedRole = null;
  dataFailed = '';
  if (role !== 'seller') {
    orders = []; archive = []; clients = []; stock = [];
    products = [];
    reviews = [];
  }
  refreshData();
}

function queueSave() {
  saveChain = saveChain.then(runSave).catch(error => console.error('Ошибка сохранения.', error));
}

async function runSave() {
  if (authSession?.role !== 'seller' || loadedRole !== 'seller') return;
  savingCount += 1;
  let failed = false;
  let needsRender = false;
  try {
    for (const key of SERVER_KEYS) {
      const value = currentDocs()[key];
      const raw = JSON.stringify(value);
      if (serverSnapshot[key] === raw) continue;
      try {
        const body = key === 'orders' ? { value, knownIds: knownOrderIds } : { value };
        const result = await dataApi(`/api/data/${key}`, { method: 'PUT', body });
        if (key === 'orders' && Array.isArray(result.value)) {
          const merged = result.value.map(normalizeOrder);
          if (JSON.stringify(orders) === raw) {
            if (JSON.stringify(merged) !== raw) { orders = merged; needsRender = true; }
            knownOrderIds = merged.map(order => order.id);
            serverSnapshot.orders = JSON.stringify(orders);
          } else {
            knownOrderIds = [...new Set([...knownOrderIds, ...value.map(order => order.id)])];
            serverSnapshot.orders = raw;
          }
        } else {
          serverSnapshot[key] = raw;
        }
      } catch (error) {
        failed = true;
        console.error(`Не удалось сохранить "${key}" на сервере.`, error);
        if (error.status === 401) {
          setAuthSession(null);
          render();
        }
        showToast(`Не удалось сохранить на сервере: ${error.message}`);
        break;
      }
    }
    if (!failed && legacyPending) {
      legacyPending = false;
      removeLegacyData();
    }
  } finally {
    savingCount -= 1;
  }
  if (needsRender) render();
}

function renderDataGate() {
  if (dataFailed) {
    return `<section class="panel"><div class="block-heading"><div><h2>Нет связи с сервером</h2><p>${escapeHtml(dataFailed)}</p></div></div><button class="button button-primary" data-action="retry-data">Повторить</button></section>`;
  }
  return '<section class="panel"><div class="block-heading"><div><h2>Загружаем данные…</h2><p>Подключаемся к серверу.</p></div></div></section>';
}

async function authApi(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('Не настроен адрес Supabase Edge Function. Укажите его в api-base-url.');
  }
  let response;
  try {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (SUPABASE_PUBLISHABLE_KEY) headers.apikey = SUPABASE_PUBLISHABLE_KEY;
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers
    });
  } catch (error) {
    console.error('Authentication API request failed.', error);
    throw new Error('Не удалось связаться с сервером авторизации. Проверьте адрес API и подключение.');
  }
  if (response.status === 204) return null;
  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    console.error('Authentication API returned an invalid response.', error);
    throw new Error('Сервис авторизации не настроен.');
  }
  if (!response.ok) {
    const messages = {
      INVALID_REQUEST: 'Неверный номер или действие. Используйте международный формат с кодом страны.',
      SUPABASE_NOT_CONFIGURED: 'Сервис Supabase не настроен.',
      SELLER_AUTH_NOT_CONFIGURED: 'Вход продавца не настроен на сервере.',
      SELLER_CONTACT_NOT_CONFIGURED: 'Сервис авторизации не настроен.',
      OTP_SERVICE_NOT_CONFIGURED: 'Сервис авторизации не настроен.',
      WHATSAPP_NOT_CONFIGURED: 'WhatsApp не настроен на сервере.',
      WHATSAPP_SEND_FAILED: 'Не удалось отправить сообщение WhatsApp.',
      OTP_INVALID: 'Код неверный или срок его действия истёк.',
      ACCOUNT_FLOW_INVALID: 'Запрос не подходит для этого аккаунта.',
      SELLER_CREDENTIALS_INVALID: 'Неверный номер телефона или пароль продавца.',
      SELLER_TOTP_INVALID: 'Неверный код подтверждения заявки.',
      AUTHENTICATION_REQUIRED: 'Нет доступа. Войдите в кабинет продавца.',
      ROLE_FORBIDDEN: 'Нет доступа. Войдите в кабинет продавца.',
      RATE_LIMITED: 'Слишком много попыток. Попробуйте позже.',
      REQUEST_NOT_FOUND: 'Заявка уже обработана или не найдена.'
    };
    const code = payload?.error?.code;
    throw new Error(messages[code] || payload?.error?.message || 'Сервис авторизации не настроен.');
  }
  return payload;
}

function showAuthError(error) {
  console.error('Authentication action failed.', error);
  showToast(error.message || 'Сервис авторизации не настроен.');
}

function setAuthSession(session) {
  if (session?.accessToken) {
    authToken = session.accessToken;
    sessionStorage.setItem('crm_auth_token', authToken);
  } else if (!session?.authenticated) {
    authToken = '';
    sessionStorage.removeItem('crm_auth_token');
  }
  authSession = session && session.authenticated ? session : null;
  handleRoleChange();
  const isSeller = authSession?.role === 'seller';
  document.querySelectorAll('.nav-link[data-view]').forEach(link => {
    link.hidden = !PUBLIC_VIEWS.has(link.dataset.view) && !isSeller;
  });
  document.querySelector('.whatsapp-nav').hidden = !isSeller;
  document.querySelector('.top-add').hidden = !isSeller || PUBLIC_VIEWS.has(currentView);
  document.getElementById('accountButton').textContent = authSession
    ? (isSeller ? 'Кабинет продавца' : 'Аккаунт клиента')
    : 'Войти / регистрация';
  document.querySelector('.profile strong').textContent = isSeller ? 'WOODLASERCUT' : 'Гость';
  document.querySelector('.profile small').textContent = isSeller ? 'Владелец мастерской' : 'Клиент';
  document.getElementById('authAccountPanel').hidden = !authSession;
  document.getElementById('authAccountStatus').textContent = authSession
    ? (isSeller ? translateText('Вы вошли в кабинет продавца.') : `${translateText('Вы вошли как')} ${authSession.customer?.phone || 'клиент'}.`)
    : '';
  const hasPendingRequest = Boolean(customerVerifyForm.elements.requestId.value);
  customerRequestForm.hidden = Boolean(authSession) || hasPendingRequest;
  customerVerifyForm.hidden = Boolean(authSession) || !hasPendingRequest;
  document.getElementById('customerAuthPanel').hidden = Boolean(authSession) || sellerLoginOpen;
  document.getElementById('sellerAuthPanel').hidden = Boolean(authSession) || !sellerLoginOpen;
  document.getElementById('customerProfile').hidden = !authSession || isSeller;
  document.getElementById('customerProfile').textContent = !isSeller && authSession
    ? `${translateText('Телефон:')} ${authSession.customer?.phone || ''}` : '';
  sellerLoginForm.hidden = Boolean(authSession);
  if (!isSeller && !PUBLIC_VIEWS.has(currentView)) currentView = 'store';
}

async function restoreAuthSession() {
  if (!API_BASE_URL) {
    setAuthSession(null);
    render();
    return;
  }
  try {
    const session = await authApi('/api/auth/me');
    setAuthSession(session);
    if (authSession?.role === 'seller') currentView = 'dashboard';
  } catch (error) {
    showAuthError(error);
  }
  render();
}

async function loadSellerRequests() {
  const result = await authApi('/api/seller/requests');
  sellerRequests = Array.isArray(result.requests) ? result.requests : [];
}

function normalizeAuthPhone(value) {
  return String(value || '').trim().replace(/[()\s.-]/g, '');
}

function identifyPhone(phone) {
  const normalizedPhone = normalizeAuthPhone(phone);
  if (!/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
    return Promise.resolve({ role: 'customer' });
  }
  if (sellerPhoneLookup?.phone === normalizedPhone) return sellerPhoneLookup.promise;
  const promise = authApi('/api/auth/identify', {
    method: 'POST',
    body: JSON.stringify({ phone: normalizedPhone })
  });
  sellerPhoneLookup = { phone: normalizedPhone, promise };
  promise.catch(() => {
    if (sellerPhoneLookup?.promise === promise) sellerPhoneLookup = null;
  });
  return promise;
}

function showSellerLogin(phone) {
  sellerLoginOpen = true;
  sellerLoginForm.elements.phone.value = normalizeAuthPhone(phone);
  document.getElementById('authDialogTitle').textContent = 'Вход продавца';
  setAuthSession(authSession);
  sellerLoginForm.elements.password.focus();
}

function openAuthDialog() {
  sellerLoginOpen = false;
  document.getElementById('authDialogTitle').textContent = authSession?.role === 'seller'
    ? 'Кабинет продавца'
    : authSession?.role === 'customer' ? 'Аккаунт покупателя' : 'Регистрация покупателя';
  setAuthSession(authSession);
  if (!authDialog.open) authDialog.showModal();
}

function readArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    if (!Array.isArray(value)) throw new TypeError(`Ожидался список в "${key}".`);
    return value;
  } catch (error) {
    console.error(`Не удалось прочитать данные "${key}" из хранилища.`, error);
    showToast(`Не удалось прочитать сохранённые данные: ${key}`);
    return [];
  }
}

function readObject(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '{}');
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new TypeError(`Ожидались настройки в "${key}".`);
    return value;
  } catch (error) {
    console.error(`Не удалось прочитать настройки "${key}" из хранилища.`, error);
    showToast(`Не удалось прочитать настройки сайта: ${key}`);
    return {};
  }
}

function normalizeProduct(product) {
  return {
    id: String(product.id || createId()),
    name: String(product.name || 'Новое изделие').slice(0, 100),
    category: String(product.category || 'Другое').slice(0, 60),
    storeCategory: String(inferProductStoreCategory(product)).slice(0, 80),
    price: Math.max(0, Number(product.price) || 0),
    stock: Math.max(0, Math.floor(Number(product.stock) || 0)),
    art: String(product.art || '✦').slice(0, 4),
    color: /^#[0-9a-f]{6}$/i.test(product.color) ? product.color : '#e5d2b2',
    tag: String(product.tag || '').slice(0, 60),
    description: String(product.description || '').slice(0, 240),
    image: typeof product.image === 'string' ? product.image : '',
    visible: product.visible !== false
  };
}

function normalizeReview(review) {
  return {
    id: String(review.id || createId()),
    customer: String(review.customer || 'Покупатель').slice(0, 80),
    text: String(review.text || '').slice(0, 500),
    rating: Math.max(1, Math.min(5, Number(review.rating) || 5)),
    visible: review.visible !== false
  };
}

function normalizeSiteContent(site = {}) {
  const source = site && typeof site === 'object' && !Array.isArray(site) ? site : {};
  const categoryImages = {};
  const sourceImages = source.categoryImages && typeof source.categoryImages === 'object' && !Array.isArray(source.categoryImages)
    ? source.categoryImages
    : {};
  PRODUCT_CATEGORIES.forEach(category => {
    const productId = String(sourceImages[category.name] || '');
    if (productId) categoryImages[category.name] = productId;
  });
  return {
    ...DEFAULT_SITE,
    ...source,
    categoryImages,
    sections: { ...DEFAULT_SITE.sections, ...(source.sections || {}) },
    design: { ...DEFAULT_SITE.design, ...(source.design || {}) }
  };
}

function normalizeOrder(order) {
  return {
    id: String(order.id || createId()),
    customer: String(order.customer || order.client || order.name || ''),
    phone: String(order.phone || ''),
    category: String(order.category || order.material || 'Другое'),
    product: String(order.product || order.itemName || 'Изделие'),
    price: Number(order.price) || 0,
    paid: Boolean(order.paid),
    status: String(order.status || 'Новый'),
    note: String(order.note || ''),
    photo: typeof order.photo === 'string' ? order.photo : '',
    date: order.date || order.createdAt || new Date().toISOString()
  };
}

function createId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function persist() {
  try {
    localStorage.setItem(KEYS.cart, JSON.stringify(cart));
  } catch (error) {
    console.error('Не удалось сохранить корзину.', error);
  }
  if (authSession?.role === 'seller') {
    if (!dataLoaded || loadedRole !== 'seller') {
      showToast('Данные ещё не загружены с сервера. Подождите и повторите.');
      return false;
    }
    queueSave();
  }
  return true;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function money(value) {
  return `${new Intl.NumberFormat(getLocale()).format(Number(value) || 0)} ₸`;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const names = CALENDAR_NAMES[currentLanguage];
  return currentLanguage === 'en'
    ? `${names.monthsShort[date.getMonth()]} ${date.getDate()}`
    : `${date.getDate()} ${names.monthsShort[date.getMonth()]}`;
}

function formatCalendarDate(date, { weekday = false, month = 'long', short = false } = {}) {
  const names = CALENDAR_NAMES[currentLanguage];
  const weekdayName = short ? names.weekdaysShort[date.getDay()] : names.weekdays[date.getDay()];
  const monthName = month === 'short' ? names.monthsShort[date.getMonth()] : names.months[date.getMonth()];
  if (currentLanguage === 'en') {
    const dateText = `${monthName} ${date.getDate()}`;
    return weekday ? `${weekdayName}, ${dateText}` : dateText;
  }
  const dateText = `${date.getDate()} ${monthName}`;
  return weekday ? `${weekdayName}, ${dateText}` : dateText;
}

function getLocale() {
  return currentLanguage === 'kk' ? 'kk-KZ' : currentLanguage === 'en' ? 'en-US' : 'ru-RU';
}

function translateText(value) {
  const translation = UI_TRANSLATIONS[String(value).trim()];
  if (!translation || currentLanguage === 'ru') return value;
  return translation[currentLanguage === 'kk' ? 0 : 1] || value;
}

function productCategoryLabel(category) {
  const entry = PRODUCT_CATEGORIES.find(item => item.name === category);
  return entry ? (currentLanguage === 'kk' ? entry.kk : currentLanguage === 'en' ? entry.en : entry.name) : translateText(category);
}

function categoryImageFor(categoryName) {
  const productId = siteContent.categoryImages?.[categoryName] || '';
  return products.find(product => product.id === productId && product.image)?.image || '';
}

function dominantImageColor(imageSource) {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 48;
      canvas.height = 48;
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const colors = new Map();
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index + 3] < 180) continue;
        const red = Math.round(pixels[index] / 24) * 24;
        const green = Math.round(pixels[index + 1] / 24) * 24;
        const blue = Math.round(pixels[index + 2] / 24) * 24;
        const key = `${red},${green},${blue}`;
        colors.set(key, (colors.get(key) || 0) + 1);
      }
      const dominant = [...colors.entries()].sort((left, right) => right[1] - left[1])[0]?.[0];
      resolve(dominant ? `rgb(${dominant})` : '');
    };
    image.onerror = () => resolve('');
    image.src = imageSource;
  });
}

async function applyHeroPhotoColor() {
  const hero = document.querySelector('.shop-hero');
  if (!hero) return;
  const photo = products.find(product => product.visible && product.image)?.image;
  if (!photo) return;
  const color = await dominantImageColor(photo);
  if (color) hero.style.setProperty('--hero-photo-color', color);
}

function inferProductStoreCategory(product) {
  if (PRODUCT_CATEGORIES.some(item => item.name === product.storeCategory)) return product.storeCategory;
  if (PRODUCT_CATEGORIES.some(item => item.name === product.category)) return product.category;
  if (DEFAULT_PRODUCT_STORE_CATEGORIES[product.id]) return DEFAULT_PRODUCT_STORE_CATEGORIES[product.id];
  const identity = `${product.name || ''} ${product.category || ''}`.toLowerCase();
  if (/брелок|keychain/.test(identity)) return 'Брелки';
  if (/органайзер|organizer/.test(identity)) return 'Органайзеры';
  if (/таблич|надпис|topper/.test(identity)) return 'Надписи на дощечки под заказ';
  if (/декор|панно|flower/.test(identity)) return 'Декор на стену';
  return PRODUCT_CATEGORIES[0].name;
}

function localizeInterface() {
  document.documentElement.lang = currentLanguage;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.__i18nSource === undefined) node.__i18nSource = node.nodeValue;
    const text = node.__i18nSource;
    const trimmed = text.trim();
    if (!trimmed) continue;
    const translated = translateText(trimmed);
    node.nodeValue = text.replace(trimmed, translated);
  }
  document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(element => {
    ['placeholder', 'aria-label', 'title'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const sourceAttribute = `data-i18n-source-${attribute}`;
      if (!element.hasAttribute(sourceAttribute)) element.setAttribute(sourceAttribute, element.getAttribute(attribute));
      element.setAttribute(attribute, translateText(element.getAttribute(sourceAttribute)));
    });
  });
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) languageSelect.value = currentLanguage;
}

function applySiteAppearance(overrides = null) {
  const fonts = {
    'Trebuchet MS': '"Trebuchet MS", "Segoe UI", sans-serif',
    Georgia: 'Georgia, "Times New Roman", serif',
    Arial: 'Arial, "Segoe UI", sans-serif',
    Verdana: 'Verdana, "Segoe UI", sans-serif',
    Tahoma: 'Tahoma, "Segoe UI", sans-serif',
    'Courier New': '"Courier New", monospace'
  };
  const design = overrides || siteContent.design || DEFAULT_SITE.design;
  document.documentElement.style.setProperty('--app-font-family', fonts[design.fontFamily] || fonts[DEFAULT_SITE.design.fontFamily]);
  document.documentElement.style.setProperty('--body-font-size', `${Math.min(20, Math.max(12, Number(design.bodyFontSize) || DEFAULT_SITE.design.bodyFontSize))}px`);
  document.documentElement.style.setProperty('--heading-font-size', `${Math.min(48, Math.max(24, Number(design.headingFontSize) || DEFAULT_SITE.design.headingFontSize))}px`);
}

function allOrders() {
  return [...orders, ...archive];
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = translateText(message);
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function pageHeading(title, subtitle, action = '') {
  return `<div class="page-title-row"><div><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}

function render() {
  const isSeller = authSession?.role === 'seller';
  if (!isSeller && !PUBLIC_VIEWS.has(currentView)) currentView = 'store';
  document.querySelectorAll('.nav-link[data-view]').forEach(link => {
    link.classList.toggle('active', link.dataset.view === currentView);
    link.hidden = !PUBLIC_VIEWS.has(link.dataset.view) && !isSeller;
  });
  document.querySelector('.whatsapp-nav').hidden = !isSeller;
  document.querySelector('.top-add').hidden = !isSeller || PUBLIC_VIEWS.has(currentView);
  const labels = { store: 'Магазин', gallery: 'Галерея работ', about: 'О приложении', dashboard: 'Обзор', orders: 'Заказы', clients: 'Клиенты', whatsapp: 'Связаться с покупателем по WhatsApp', inventory: 'Материалы', reports: 'Отчёты', editor: 'Редактор сайта', requests: 'Заявки' };
  document.getElementById('pageName').textContent = labels[currentView];
  document.getElementById('navOrderCount').textContent = String(orders.length);
  const mobileCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('mobileCartCount').textContent = String(mobileCartCount);
  document.getElementById('mobileCartCount').hidden = mobileCartCount === 0;
  document.querySelectorAll('[data-mobile-view]').forEach(link => {
    link.classList.toggle('active', link.dataset.mobileView === currentView);
  });
  document.querySelector('[data-mobile-action="cart"]').classList.remove('active');
  pageContent.innerHTML = (dataLoaded ? ({
    store: renderStore,
    gallery: renderGallery,
    about: renderAbout,
    dashboard: renderDashboard,
    orders: renderOrders,
    clients: renderClients,
    whatsapp: renderClients,
    inventory: renderInventory,
    reports: renderReports,
    editor: renderEditor,
    requests: renderSellerRequests
  }) : ({ [currentView]: renderDataGate }))[currentView]();
  if (dataLoaded && currentView === 'store') applyStoreFilters();
  if (dataLoaded && currentView === 'orders') drawOrders();
  applySiteAppearance();
  localizeInterface();
  if (dataLoaded && currentView === 'store') applyHeroPhotoColor();
  document.getElementById('todayLabel').textContent = formatCalendarDate(new Date(), { weekday: true, month: 'long' });
}

function renderSellerRequests() {
  const rows = sellerRequests.map(request => `<form class="seller-request panel" data-request-approval>
    <input type="hidden" name="requestId" value="${escapeHtml(request.requestId)}">
    <div><strong>${escapeHtml(request.phone)}</strong><small>${request.action === 'register' ? 'Регистрация' : 'Вход в аккаунт'} · ${formatDate(request.createdAt)}</small></div>
    <label>Код 2FA для подтверждения<input name="totp" type="text" inputmode="numeric" pattern="[0-9]{6}" minlength="6" maxlength="6" autocomplete="one-time-code" required placeholder="000000"></label>
    <button class="button button-primary" type="submit">Подтвердить и отправить код</button>
  </form>`).join('');
  return `${pageHeading('Заявки на вход и регистрацию', 'Подтверждай запрос только после проверки номера клиента.')}
    <section class="seller-requests">${rows || '<div class="panel empty-state">Новых заявок нет.</div>'}</section>
    <button class="button button-quiet" data-action="refresh-requests">Обновить список</button>`;
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderStore() {
  const visibleProducts = products.filter(product => product.visible);
  const productCountIn = category => visibleProducts.filter(product => product.storeCategory === category).length;
  const renderCategoryButton = category => {
    const count = productCountIn(category.name);
    const label = productCategoryLabel(category.name);
    const isActive = activeStoreCategory === category.name;
    const categoryImage = categoryImageFor(category.name);
    const backgroundStyle = categoryImage ? ` style="--category-bg-image:url(&quot;${escapeHtml(categoryImage)}&quot;)"` : '';
    return `<button class="store-category-card${isActive ? ' active' : ''}${categoryImage ? ' has-category-background' : ''}" type="button" data-store-category="${escapeHtml(category.name)}" aria-label="${escapeHtml(label)}" aria-pressed="${isActive}"${backgroundStyle}>
      <span class="store-category-icon" aria-hidden="true">${escapeHtml(category.icon)}</span>
      <span class="store-category-name">${escapeHtml(label)}</span>
      <small>${count ? `${count} ${escapeHtml(translateText('В каталоге'))}` : escapeHtml(translateText('Под заказ'))}</small>
    </button>`;
  };
  const featuredCategories = PRODUCT_CATEGORY_SHORTLIST
    .map(name => PRODUCT_CATEGORIES.find(category => category.name === name))
    .filter(Boolean);
  const remainingCategories = PRODUCT_CATEGORIES.filter(category => !PRODUCT_CATEGORY_SHORTLIST.includes(category.name));
  const cards = visibleProducts.map(product => {
    const searchableText = `${product.name} ${product.description} ${product.storeCategory} ${product.category}`.toLowerCase();
    return `
    <article class="product-card" data-product-id="${escapeHtml(product.id)}" data-product-name="${escapeHtml(product.name.toLowerCase())}" data-store-category="${escapeHtml(product.storeCategory)}" data-search="${escapeHtml(searchableText)}">
      <div class="product-art" style="--art-color:${escapeHtml(product.color)}">${product.image ? `<img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">` : `<span>${escapeHtml(product.art)}</span>`}${product.tag ? `<small>${escapeHtml(product.tag)}</small>` : ''}</div>
      <div class="product-info"><span class="product-category">${escapeHtml(productCategoryLabel(product.storeCategory))}</span><h3>${escapeHtml(product.name)}</h3>${product.description ? `<p class="product-description">${escapeHtml(product.description)}</p>` : ''}<div class="product-buy"><strong>${money(product.price)}</strong><button class="button button-primary button-small" data-action="add-to-cart" data-product-id="${escapeHtml(product.id)}">＋ ${escapeHtml(translateText('В корзину'))}</button></div></div>
    </article>`;
  }).join('');
  const cartContents = cart.length ? cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return '';
    return `<div class="cart-item"><div class="cart-item-main"><strong>${escapeHtml(product.name)}</strong><small>${money(product.price)} · ${escapeHtml(product.category)} · ${escapeHtml(productCategoryLabel(product.storeCategory))}</small><div class="quantity-control"><button data-action="cart-minus" data-product-id="${escapeHtml(product.id)}" aria-label="Уменьшить количество">−</button><span>${item.quantity}</span><button data-action="cart-plus" data-product-id="${escapeHtml(product.id)}" aria-label="Увеличить количество">＋</button></div></div><strong class="cart-item-total">${money(product.price * item.quantity)}</strong><button class="cart-remove" data-action="remove-cart" data-product-id="${escapeHtml(product.id)}" aria-label="Убрать товар">×</button></div>`;
  }).join('') : '<div class="cart-empty"><span>♡</span><strong>Корзина пока пустая</strong><small>Выбери что-нибудь особенное из каталога.</small></div>';
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const sections = [];
  if (siteContent.sections.hero) {
    sections.push(`<section class="shop-hero"><div class="shop-hero-content"><span class="eyebrow">${escapeHtml(siteContent.heroEyebrow)}</span><h1>${escapeHtml(siteContent.heroTitle)}</h1><p>${escapeHtml(siteContent.heroDescription)}</p><div class="shop-hero-actions"><a class="button button-primary" href="#storeCatalog">${escapeHtml(translateText('Листать каталог'))} <span>↓</span></a></div><span class="shop-promise">${escapeHtml(siteContent.heroPromise)}</span></div><div class="shop-hero-stamp"><span>✦</span><strong>WOODLASERCUT</strong><small>${escapeHtml(translateText('Ручная работа'))}</small></div></section>`);
  }
  if (siteContent.sections.catalog) {
    sections.push(`<section class="store-categories" aria-labelledby="storeCategoriesTitle"><div class="store-section-heading"><div><span class="eyebrow">${escapeHtml(translateText('WOODLASERCUT · КАТАЛОГ'))}</span><h2 id="storeCategoriesTitle">${escapeHtml(translateText('Категории товаров'))}</h2></div><button class="store-all-button${activeStoreCategory === '*' ? ' active' : ''}" type="button" data-store-category="*" aria-pressed="${activeStoreCategory === '*'}">${escapeHtml(translateText('Все товары'))}<span>→</span></button></div><div class="store-category-grid">${featuredCategories.map(renderCategoryButton).join('')}</div><details class="store-more-categories"><summary>${escapeHtml(translateText('Ещё категории'))}<span>＋</span></summary><div class="store-category-grid store-category-grid-more">${remainingCategories.map(renderCategoryButton).join('')}</div></details></section>
      <div class="store-layout"><section class="catalog" id="storeCatalog"><div class="section-heading store-heading"><div><span class="eyebrow">${escapeHtml(translateText('WOODLASERCUT · МАСТЕРСКАЯ'))}</span><h2>${escapeHtml(translateText(siteContent.catalogTitle))}</h2><p>${escapeHtml(translateText('Создаём на заказ — от идеи до готового подарка.'))}</p></div><label class="search-box store-search"><span>⌕</span><input id="storeSearch" type="search" placeholder="${escapeHtml(translateText('Найти изделие или категорию'))}"></label></div><div class="product-grid" id="productGrid">${cards}</div><div class="store-empty-state empty-state" hidden><span>✦</span><strong>${escapeHtml(translateText('В этой категории пока нет опубликованных товаров.'))}</strong><p>${escapeHtml(translateText('Напишите нам — изготовим по вашему запросу.'))}</p></div></section>
      <aside class="cart-panel"><div class="block-heading"><div><h2>Твоя корзина</h2><p>${cartCount} ${pluralProducts(cartCount)}</p></div><span class="cart-bag">♡</span></div><div class="cart-items">${cartContents}</div><div class="cart-footer"><div class="cart-total"><span>Итого</span><strong>${money(cartTotal())}</strong></div><button class="button button-primary checkout-button" data-action="checkout" ${cart.length ? '' : 'disabled'}>Перейти к оформлению <span>→</span></button><small>Сначала подтвердим заказ, потом обсудим оплату.</small></div></aside></div>`);
  }
  if (siteContent.sections.reviews) sections.push(renderStoreReviews());
  return `<div class="store-page">${sections.join('') || '<div class="panel empty-state"><span>✦</span>Витрина временно скрыта. Открой редактор сайта, чтобы показать разделы.</div>'}</div>`;
}

function applyStoreFilters() {
  const query = document.getElementById('storeSearch')?.value.trim().toLowerCase() || '';
  let visibleCount = 0;
  document.querySelectorAll('.product-card').forEach(card => {
    const matchesCategory = activeStoreCategory === '*' || card.dataset.storeCategory === activeStoreCategory;
    const matchesQuery = card.dataset.search.includes(query);
    card.hidden = !matchesCategory || !matchesQuery;
    if (!card.hidden) visibleCount += 1;
  });
  document.querySelectorAll('[data-store-category][aria-pressed]').forEach(button => {
    const active = button.dataset.storeCategory === activeStoreCategory;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const emptyState = document.querySelector('.store-empty-state');
  if (emptyState) {
    emptyState.hidden = visibleCount > 0;
    const heading = emptyState.querySelector('strong');
    const message = emptyState.querySelector('p');
    if (query) {
      heading.textContent = translateText('Ничего не найдено — попробуйте другой запрос.');
      message.textContent = translateText('Измените запрос или выберите другую категорию.');
    } else {
      heading.textContent = translateText('В этой категории пока нет опубликованных товаров.');
      message.textContent = translateText('Напишите нам — изготовим по вашему запросу.');
    }
  }
}

function renderGallery() {
  const cards = products.filter(product => product.visible && product.image).map(product => `
    <article class="gallery-card">
      <button class="gallery-photo-button" type="button" data-gallery-photo="${escapeHtml(product.id)}" aria-label="Открыть фото ${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
      </button>
      <div class="gallery-card-frame"><h2>${escapeHtml(product.name)}</h2><button class="button button-primary" type="button" data-action="order-gallery-product" data-product-id="${escapeHtml(product.id)}">Заказать <span>→</span></button></div>
    </article>`).join('');
  return `<div class="gallery-page">${pageHeading('Галерея работ', 'Готовые изделия и идеи для индивидуального заказа.')}
    ${cards ? `<section class="gallery-grid">${cards}</section>` : '<div class="panel empty-state"><span>✦</span>Пока нет опубликованных фотографий работ.</div>'}
    ${renderStoreReviews()}</div>`;
}

function renderAbout() {
  return `${pageHeading('О приложении', 'WOODLASERCUT — приложение мастерской.')}
    <section class="panel about-app">
      <img src="assets/logo-square.png" alt="WOODLASERCUT" loading="lazy">
      <div><span class="eyebrow">WOODLASERCUT</span><h2>О мастерской</h2><p>WOODLASERCUT создаёт подарки и сувениры из дерева и акрила с персональной гравировкой.</p></div>
    </section>`;
}

function renderStoreReviews() {
  const visibleReviews = reviews.filter(review => review.visible !== false);
  const cards = visibleReviews.length ? visibleReviews.map(review => `
    <article class="store-review"><div class="review-stars" aria-label="${review.rating} из 5 звёзд">${'★'.repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)))}</div><p>${escapeHtml(review.text)}</p><strong>${escapeHtml(review.customer)}</strong></article>`).join('') : '<div class="empty-state">Пока нет отзывов. Стань первым, кто поделится впечатлением.</div>';
  return `<section class="store-reviews"><div class="section-heading"><div><h2>Тёплые слова покупателей</h2><p>Нам важно, что ты думаешь о нашей работе.</p></div></div><div class="review-grid">${cards}</div></section>`;
}

function renderEditor() {
  const tabs = [
    ['sections', 'Разделы сайта'],
    ['products', `${currentLanguage === 'en' ? 'Products' : currentLanguage === 'kk' ? 'Тауарлар' : 'Товары'} (${products.length})`],
    ['reviews', `${currentLanguage === 'en' ? 'Reviews' : currentLanguage === 'kk' ? 'Пікірлер' : 'Отзывы'} (${reviews.length})`]
  ];
  const tabContent = {
    sections: renderSectionEditor,
    products: renderProductEditor,
    reviews: renderReviewEditor
  }[editorTab]();
  return `${pageHeading('Редактор сайта', 'Настраивай витрину: её разделы, товары и отзывы.', '<button class="button button-primary" data-navigate="store">Открыть витрину →</button>')}
    <nav class="editor-tabs" aria-label="Разделы редактора">${tabs.map(([id, label]) => `<button class="editor-tab ${editorTab === id ? 'active' : ''}" data-editor-tab="${id}">${label}</button>`).join('')}</nav>
    ${tabContent}`;
}

function renderSectionEditor() {
  const publishedCount = reviews.filter(review => review.visible).length;
  const publishedLabel = currentLanguage === 'en'
    ? `${publishedCount} published`
    : currentLanguage === 'kk' ? `${publishedCount} жарияланды` : `${publishedCount} опубликовано`;
  const photoProducts = products.filter(product => product.image);
  const categoryImageRows = PRODUCT_CATEGORIES.map(category => {
    const selectedProductId = siteContent.categoryImages[category.name] || '';
    const options = photoProducts.map(product =>
      `<option value="${escapeHtml(product.id)}" ${product.id === selectedProductId ? 'selected' : ''}>${escapeHtml(product.name)}</option>`
    ).join('');
    return `<div class="category-background-row"><span><strong>${escapeHtml(productCategoryLabel(category.name))}</strong><small>${escapeHtml(category.name)}</small></span><select name="categoryImage:${escapeHtml(category.name)}" ${photoProducts.length ? '' : 'disabled'}><option value="">Без фона</option>${options}</select></div>`;
  }).join('');
  return `<form class="editor-form" id="siteForm">
    <section class="panel editor-panel"><div class="block-heading"><div><h2>Первый экран</h2><p>Заголовок и приветствие на главной витрины</p></div></div>
      <div class="form-grid">
        <label class="form-wide">Надпись над заголовком<input name="heroEyebrow" maxlength="80" value="${escapeHtml(siteContent.heroEyebrow)}"></label>
        <label class="form-wide">Заголовок<textarea name="heroTitle" rows="2" maxlength="120">${escapeHtml(siteContent.heroTitle)}</textarea></label>
        <label class="form-wide">Описание<textarea name="heroDescription" rows="3" maxlength="300">${escapeHtml(siteContent.heroDescription)}</textarea></label>
        <label class="form-wide">Короткая подпись<input name="heroPromise" maxlength="120" value="${escapeHtml(siteContent.heroPromise)}"></label>
      </div>
      <label class="editor-toggle"><input name="heroVisible" type="checkbox" ${siteContent.sections.hero ? 'checked' : ''}><span><strong>Показывать первый экран</strong><small>Промо-блок в начале витрины</small></span></label>
    </section>
    <section class="panel editor-panel"><div class="block-heading"><div><h2>Каталог</h2><p>Заголовки товарного раздела</p></div></div>
      <div class="form-grid">
        <label>Заголовок раздела<input name="catalogTitle" maxlength="100" value="${escapeHtml(siteContent.catalogTitle)}"></label>
        <label>Подзаголовок<input name="catalogSubtitle" maxlength="140" value="${escapeHtml(siteContent.catalogSubtitle)}"></label>
      </div>
      <label class="editor-toggle"><input name="catalogVisible" type="checkbox" ${siteContent.sections.catalog ? 'checked' : ''}><span><strong>Показывать каталог и корзину</strong><small>Посетители смогут выбирать и заказывать товары</small></span></label>
    </section>
    <section class="panel editor-panel category-background-editor"><div class="block-heading"><div><h2>Фоны категорий</h2><p>Выбери фото товара для фона каждой категории</p></div></div>
      ${photoProducts.length ? `<div class="category-background-list">${categoryImageRows}</div>` : '<div class="empty-state">Сначала добавь фото товара во вкладке «Товары».</div>'}
    </section>
    <section class="panel editor-panel"><div class="block-heading"><div><h2>Отзывы покупателей</h2><p>Публикуй отзывы после согласия клиентов</p></div><span class="editor-count">${publishedLabel}</span></div>
      <label class="editor-toggle"><input name="reviewsVisible" type="checkbox" ${siteContent.sections.reviews ? 'checked' : ''}><span><strong>Показывать отзывы на витрине</strong><small>Отзывы добавляются во вкладке «Отзывы»</small></span></label>
    </section>
    <section class="panel editor-panel"><div class="block-heading"><div><h2>Оформление текста</h2><p>Настрой шрифт и размеры на витрине и в CRM.</p></div></div>
      <div class="font-setting-grid">
        <label>Шрифт интерфейса<select name="fontFamily">${['Trebuchet MS','Georgia','Arial','Verdana','Tahoma','Courier New'].map(font => `<option value="${font}" ${siteContent.design.fontFamily === font ? 'selected' : ''}>${font}</option>`).join('')}</select></label>
        <label>Размер текста <output data-font-size-output="body">${siteContent.design.bodyFontSize}px</output><input name="bodyFontSize" type="range" min="12" max="20" step="1" value="${siteContent.design.bodyFontSize}"></label>
        <label>Размер заголовков <output data-font-size-output="heading">${siteContent.design.headingFontSize}px</output><input name="headingFontSize" type="range" min="24" max="48" step="1" value="${siteContent.design.headingFontSize}"></label>
      </div>
    </section>
    <div class="editor-savebar"><span>Изменения сохраняются на сервере.</span><button class="button button-primary" type="submit">Сохранить разделы</button></div>
  </form>`;
}

function renderProductEditor() {
  const rows = products.map(product => `
    <article class="editor-item">
      <div class="editor-item-media">${product.image ? `<img src="${escapeHtml(product.image)}" alt="">` : `<span>${escapeHtml(product.art)}</span>`}</div>
      <div class="editor-item-copy"><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(productCategoryLabel(product.storeCategory))} · ${escapeHtml(product.category)} · ${money(product.price)}</small><p>${escapeHtml(product.description || 'Описание не добавлено')}</p></div>
      <span class="editor-visibility ${product.visible ? 'visible' : ''}">${product.visible ? 'В магазине' : 'Скрыт'}</span>
      <div class="editor-item-actions"><button class="action-button" data-action="edit-product" data-product-id="${escapeHtml(product.id)}">Изменить</button><button class="action-button" data-action="toggle-product" data-product-id="${escapeHtml(product.id)}">${product.visible ? 'Скрыть' : 'Показать'}</button><button class="action-button danger" data-action="delete-product" data-product-id="${escapeHtml(product.id)}">Удалить</button></div>
    </article>`).join('');
  return `<section class="panel editor-panel"><div class="block-heading"><div><h2>Товары витрины</h2><p>Добавляй изделия, описания и фотографии.</p></div><button class="button button-primary" data-action="new-product">＋ Новый товар</button></div><div class="editor-item-list">${rows || '<div class="empty-state">Каталог пуст. Добавь свой первый товар.</div>'}</div></section>`;
}

function renderReviewEditor() {
  const rows = reviews.map(review => `
    <article class="editor-item review-editor-item">
      <div class="review-avatar">${escapeHtml(review.customer.slice(0, 1).toUpperCase())}</div>
      <div class="editor-item-copy"><div class="review-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div><strong>${escapeHtml(review.customer)}</strong><p>${escapeHtml(review.text)}</p></div>
      <span class="editor-visibility ${review.visible ? 'visible' : ''}">${review.visible ? 'Опубликован' : 'Скрыт'}</span>
      <div class="editor-item-actions"><button class="action-button" data-action="edit-review" data-review-id="${escapeHtml(review.id)}">Изменить</button><button class="action-button" data-action="toggle-review" data-review-id="${escapeHtml(review.id)}">${review.visible ? 'Скрыть' : 'Опубликовать'}</button><button class="action-button danger" data-action="delete-review" data-review-id="${escapeHtml(review.id)}">Удалить</button></div>
    </article>`).join('');
  return `<section class="panel editor-panel"><div class="block-heading"><div><h2>Отзывы покупателей</h2><p>Добавляй отзывы с разрешения клиентов и публикуй их на витрине.</p></div><button class="button button-primary" data-action="new-review">＋ Новый отзыв</button></div><div class="editor-item-list">${rows || '<div class="empty-state">Отзывов пока нет. Добавь первый, получив согласие клиента.</div>'}</div></section>`;
}

function openProductEditor(product = null) {
  productForm.reset();
  document.getElementById('productId').value = product?.id || '';
  document.getElementById('productDialogTitle').textContent = product ? 'Изменить товар' : 'Новое изделие';
  productForm.elements.name.value = product?.name || '';
  const storeCategorySelect = productForm.elements.storeCategory;
  storeCategorySelect.innerHTML = PRODUCT_CATEGORIES.map(category => `<option value="${escapeHtml(category.name)}">${escapeHtml(productCategoryLabel(category.name))}</option>`).join('');
  if (product && !PRODUCT_CATEGORIES.some(category => category.name === product.storeCategory)) {
    const option = document.createElement('option');
    option.value = product.storeCategory;
    option.textContent = productCategoryLabel(product.storeCategory);
    storeCategorySelect.add(option);
  }
  storeCategorySelect.value = product?.storeCategory || PRODUCT_CATEGORIES[0].name;
  productForm.elements.category.value = product?.category || '';
  productForm.elements.price.value = product?.price ?? '';
  productForm.elements.stock.value = product?.stock ?? 0;
  productForm.elements.tag.value = product?.tag || '';
  productForm.elements.description.value = product?.description || '';
  productForm.elements.visible.checked = product ? product.visible : true;
  const preview = document.getElementById('productImagePreview');
  preview.hidden = !product?.image;
  preview.src = product?.image || '';
  productDialog.showModal();
}

function openProductDetail(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const image = document.getElementById('productDetailImage');
  const art = document.getElementById('productDetailArt');
  const preorder = document.getElementById('productDetailPreorder');
  document.getElementById('productDetailName').textContent = product.name;
  document.getElementById('productDetailCategory').textContent = productCategoryLabel(product.storeCategory);
  document.getElementById('productDetailDescription').textContent = product.description || 'Подробности изделия можно уточнить в чате.';
  document.getElementById('productDetailMaterial').textContent = product.category;
  document.getElementById('productDetailPrice').textContent = money(product.price);
  document.getElementById('productDetailStock').textContent = product.stock > 0 ? `${product.stock} шт.` : 'Нет в наличии';
  image.classList.remove('fullscreen');
  image.hidden = !product.image;
  image.src = product.image || '';
  image.alt = product.name;
  art.hidden = Boolean(product.image);
  art.textContent = product.art;
  art.style.setProperty('--art-color', product.color);
  preorder.hidden = product.stock > 0;
  const chatText = `Здравствуйте! Хочу уточнить заказ: ${product.name}, ${money(product.price)}.`;
  document.getElementById('productDetailChat').href = `https://wa.me/77081241853?text=${encodeURIComponent(chatText)}`;
  productDetailDialog.showModal();
}

function openGalleryPhoto(productId) {
  const product = products.find(item => item.id === productId && item.image);
  if (!product) return;
  const image = document.getElementById('galleryPhotoImage');
  image.src = product.image;
  image.alt = product.name;
  document.getElementById('galleryPhotoTitle').textContent = product.name;
  galleryPhotoDialog.showModal();
}

function navigateToStoreProduct(productId) {
  activeStoreCategory = '*';
  currentView = 'store';
  render();
  requestAnimationFrame(() => {
    const card = Array.from(document.querySelectorAll('.product-card'))
      .find(item => item.dataset.productId === productId);
    if (!card) return;
    card.classList.add('selected-product');
    card.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center'
    });
    card.setAttribute('tabindex', '-1');
    card.focus({ preventScroll: true });
  });
}

function openReviewEditor(review = null) {
  reviewForm.reset();
  document.getElementById('reviewId').value = review?.id || '';
  document.getElementById('reviewDialogTitle').textContent = review ? 'Изменить отзыв' : 'Добавить отзыв';
  reviewForm.elements.customer.value = review?.customer || '';
  reviewForm.elements.text.value = review?.text || '';
  reviewForm.elements.rating.value = String(review?.rating || 5);
  reviewForm.elements.visible.checked = review ? review.visible : true;
  reviewDialog.showModal();
}

function pluralProducts(count) {
  if (currentLanguage === 'en') return count === 1 ? 'item' : 'items';
  if (currentLanguage === 'kk') return 'бұйым';
  const remainder = count % 10;
  if (count % 100 >= 11 && count % 100 <= 14) return 'изделий';
  if (remainder === 1) return 'изделие';
  return remainder >= 2 && remainder <= 4 ? 'изделия' : 'изделий';
}

function saveCart() {
  try {
    localStorage.setItem(KEYS.cart, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error('Не удалось сохранить корзину.', error);
    showToast('Не удалось сохранить корзину на устройстве.');
    return false;
  }
}

function changeCart(productId, delta) {
  const previous = cart.map(item => ({ ...item }));
  const existing = cart.find(item => item.id === productId);
  if (!existing && delta > 0) cart.push({ id: productId, quantity: 1 });
  else if (existing) {
    existing.quantity += delta;
    if (existing.quantity <= 0) cart = cart.filter(item => item.id !== productId);
    if (existing.quantity > 99) existing.quantity = 99;
  }
  if (!saveCart()) cart = previous;
  render();
}

function renderDashboard() {
  const revenue = orders.reduce((sum, order) => sum + order.price, 0);
  const paid = orders.filter(order => order.paid).reduce((sum, order) => sum + order.price, 0);
  const customerCount = new Set(allOrders().map(order => order.phone || order.customer.toLowerCase())).size;
  const newOrderCount = orders.filter(item => item.status === 'Новый').length;
  const lowStockCount = stock.filter(item => Number(item.qty) <= 3).length;
  const newOrdersSummary = currentLanguage === 'en'
    ? `${newOrderCount} new, need attention`
    : currentLanguage === 'kk' ? `${newOrderCount} жаңа, назар аударуды күтеді` : `${newOrderCount} новых, ждут внимания`;
  const paidSummary = currentLanguage === 'en'
    ? `${money(paid)} already paid`
    : currentLanguage === 'kk' ? `${money(paid)} төленді` : `${money(paid)} уже оплачено`;
  const lowStockSummary = currentLanguage === 'en'
    ? `${lowStockCount} low-stock items`
    : currentLanguage === 'kk' ? `${lowStockCount} материал аз қалды` : `${lowStockCount} позиции на исходе`;
  const latest = [...orders].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const recentRows = latest.length ? latest.map(order => `
    <div class="order-row">
      <div class="customer-cell"><span class="mini-avatar">${escapeHtml(order.customer.slice(0, 1).toUpperCase() || '•')}</span><span><strong>${escapeHtml(order.customer || 'Без имени')}</strong><small>${escapeHtml(order.phone || formatDate(order.date))}</small></span></div>
      <div class="order-product">${escapeHtml(order.product)}<small>${escapeHtml(order.category)}</small></div>
      <strong class="order-price">${money(order.price)}</strong>
      <span class="status ${statusClass(order.status)}">${escapeHtml(order.status)}</span>
    </div>`).join('') : `<div class="empty-state"><span>✦</span>Пока нет заказов — добавь первый!</div>`;

  const stockPreview = stock.length ? stock.slice(0, 5).map((item, index) => {
    const quantity = Math.max(0, Number(item.qty) || 0);
    const width = Math.min(100, quantity * 10);
    const unit = currentLanguage === 'en' ? (quantity === 1 ? 'unit' : 'units') : currentLanguage === 'kk' ? 'дана' : 'ед.';
    return `<div class="inventory-line"><div class="quick-item"><span class="quick-item-label"><i class="material-dot ${['', 'orange', 'pink', 'green'][index % 4]}"></i>${escapeHtml(item.name)}</span><span class="quick-stock">${quantity} ${unit}</span></div><div class="progress-track"><div class="progress-fill" style="width:${width}%"></div></div></div>`;
  }).join('') : `<div class="empty-state">Добавь материалы, чтобы следить за остатками.</div>`;

  return `
    <section class="welcome"><div class="welcome-copy"><span class="eyebrow">ТВОЯ МАСТЕРСКАЯ СЕГОДНЯ</span><h1>Привет, мастер! ✨</h1><p>Все заказы и материалы под рукой. Давай создадим что-то красивое.</p></div><div class="welcome-art" aria-hidden="true"><div class="art-circle"></div><span class="art-spark">✦</span><div class="art-card back">♡</div><div class="art-card">✿</div></div></section>
    <div class="section-heading"><div><h2>Маленькие цифры, большие дела</h2><p>Сводка по активным заказам</p></div></div>
    <section class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>Активные заказы</span><span class="stat-icon lilac">▤</span></div><strong class="stat-value">${orders.length}</strong><div class="stat-foot">${newOrdersSummary}</div></article>
      <article class="stat-card"><div class="stat-top"><span>Сумма заказов</span><span class="stat-icon peach">₸</span></div><strong class="stat-value">${money(revenue)}</strong><div class="stat-foot">${paidSummary}</div></article>
      <article class="stat-card"><div class="stat-top"><span>Клиенты</span><span class="stat-icon mint">♙</span></div><strong class="stat-value">${customerCount}</strong><div class="stat-foot">всего в твоей мастерской</div></article>
      <article class="stat-card"><div class="stat-top"><span>Материалы</span><span class="stat-icon rose">▦</span></div><strong class="stat-value">${stock.length}</strong><div class="stat-foot">${lowStockSummary}</div></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="block-heading"><div><h2>Свежие заказы</h2><p>Самое важное — всегда на виду</p></div><button class="text-button" data-navigate="orders">Все заказы →</button></div><div class="orders-list">${recentRows}</div></article>
      <article class="panel"><div class="block-heading"><div><h2>Материалы в деле</h2><p>Остатки на складе</p></div><button class="text-button" data-navigate="inventory">Склад →</button></div><div class="quick-list">${stockPreview}</div></article>
    </section>`;
}

function statusClass(status) {
  if (status === 'В работе') return 'work';
  if (status === 'Готов' || status === 'Завершён') return 'ready';
  return '';
}

function renderOrders() {
  return `${pageHeading('Заказы', 'Каждая классная вещь начинается с идеи.', '<button class="button button-primary" data-open-order>＋ Новый заказ</button>')}
    <div class="toolbar"><label class="search-box"><span>⌕</span><input id="orderSearch" type="search" placeholder="Поиск по клиенту или изделию"></label><select id="orderStatus"><option value="">Все статусы</option><option value="Новый">Новый</option><option value="В работе">В работе</option><option value="Готов">Готов</option></select><select id="orderScope"><option value="active">Активные</option><option value="archive">Архив</option></select></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>Клиент</th><th>Изделие</th><th>Материал</th><th>Стоимость</th><th>Статус</th><th>Оплата</th><th>Дата</th><th>Действия</th></tr></thead><tbody id="ordersBody"></tbody></table></div>`;
}

function drawOrders() {
  const body = document.getElementById('ordersBody');
  if (!body) return;
  const archived = document.getElementById('orderScope').value === 'archive';
  const search = document.getElementById('orderSearch').value.trim().toLowerCase();
  const status = document.getElementById('orderStatus').value;
  const source = archived ? archive : orders;
  const filtered = source.filter(order => {
    const matchesText = `${order.customer} ${order.phone} ${order.product} ${order.category}`.toLowerCase().includes(search);
    return matchesText && (!status || order.status === status);
  });
  body.innerHTML = filtered.length ? filtered.map(order => {
    const list = archived ? 'archive' : 'orders';
    const index = (archived ? archive : orders).findIndex(item => item.id === order.id);
    return `<tr><td><strong>${escapeHtml(order.customer || 'Без имени')}</strong><small>${escapeHtml(order.phone || 'Телефон не указан')}</small></td>
      <td>${order.photo ? `<img class="order-photo" src="${escapeHtml(order.photo)}" alt="Фото изделия" loading="lazy">` : ''}<strong>${escapeHtml(order.product)}</strong>${order.note ? `<small>${escapeHtml(order.note)}</small>` : ''}</td>
      <td>${escapeHtml(order.category)}</td><td><strong>${money(order.price)}</strong></td>
      <td><select class="field-control status-select" data-status-index="${index}" data-list="${list}" aria-label="Статус заказа">${['Новый','В работе','Готов'].map(value => `<option value="${value}" ${value === order.status ? 'selected' : ''}>${value}</option>`).join('')}</select></td>
      <td><button class="status ${order.paid ? 'paid' : ''}" data-action="paid" data-index="${index}" data-list="${list}">${order.paid ? 'Оплачен' : 'Не оплачен'}</button></td>
      <td>${formatDate(order.date)}</td><td><div class="table-actions">${order.phone ? `<a class="action-button" href="tel:${escapeHtml(order.phone)}" aria-label="Позвонить клиенту">Звонок</a>` : ''}<button class="action-button" data-action="${archived ? 'restore' : 'archive'}" data-index="${index}">${archived ? 'Вернуть' : 'Архив'}</button><button class="action-button danger" data-action="delete" data-index="${index}" data-list="${list}">×</button></div></td></tr>`;
  }).join('') : `<tr><td colspan="8"><div class="empty-state"><span>✦</span>${search ? 'Ничего не нашлось — попробуй другой запрос.' : archived ? 'В архиве пока пусто.' : 'Заказов пока нет — пора создать первый!'}</div></td></tr>`;
  localizeInterface();
}

function renderClients() {
  const map = new Map();
  [...clients, ...allOrders().map(order => ({ name: order.customer, phone: order.phone }))].forEach(client => {
    const name = String(client.name || client.customer || '').trim();
    const phone = String(client.phone || '').trim();
    if (!name && !phone) return;
    const key = phone || name.toLowerCase();
    const existing = map.get(key) || { name, phone, count: 0, total: 0, lastDate: '' };
    const related = allOrders().filter(order => (phone && order.phone === phone) || (!phone && order.customer.toLowerCase() === name.toLowerCase()));
    existing.count = related.length;
    existing.total = related.reduce((sum, order) => sum + order.price, 0);
    existing.lastDate = related.map(order => order.date).sort((a, b) => new Date(b) - new Date(a))[0] || '';
    map.set(key, existing);
  });
  const cards = [...map.values()].sort((a, b) => b.count - a.count).map(client => {
    const whatsappUrl = getWhatsAppUrl(client.phone);
    return `<article class="client-card"><div class="client-top"><span class="mini-avatar">${escapeHtml((client.name || client.phone).slice(0,1).toUpperCase())}</span><span><strong>${escapeHtml(client.name || 'Клиент')}</strong><small>${escapeHtml(client.phone || 'Телефон не указан')}</small></span></div><div class="client-meta"><span>${client.count} ${pluralOrders(client.count)}</span><strong>${money(client.total)}</strong></div>${client.phone ? `<div class="client-contact-actions"><a class="text-button" href="tel:${escapeHtml(client.phone)}">Позвонить →</a>${whatsappUrl ? `<a class="text-button" href="${escapeHtml(whatsappUrl)}" target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a>` : ''}</div>` : ''}</article>`;
  }).join('');
  return `${pageHeading('Клиенты', 'Люди, которые выбирают вещи с душой.')}<div class="toolbar"><label class="search-box"><span>⌕</span><input id="clientSearch" type="search" placeholder="Найти клиента"></label></div><div class="client-grid" id="clientGrid">${cards || '<div class="empty-state">Добавь первый заказ — здесь появятся клиенты.</div>'}</div>`;
}

function getWhatsAppUrl(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return /^\d{8,15}$/.test(digits) ? `https://wa.me/${digits}` : '';
}

function pluralOrders(count) {
  if (currentLanguage === 'en') return count === 1 ? 'order' : 'orders';
  if (currentLanguage === 'kk') return 'тапсырыс';
  const remainder = count % 10;
  if (count % 100 >= 11 && count % 100 <= 14) return 'заказов';
  if (remainder === 1) return 'заказ';
  return remainder >= 2 && remainder <= 4 ? 'заказа' : 'заказов';
}

function renderInventory() {
  const stockSummary = currentLanguage === 'en'
    ? `${stock.length} ${stock.length === 1 ? 'item' : 'items'} · low stock is flagged`
    : currentLanguage === 'kk' ? `${stock.length} материал · аз қалдық белгіленген`
      : `${stock.length} ${stock.length === 1 ? 'позиция' : 'позиций'} · низкий остаток отмечен`;
  const rows = stock.map((item, index) => {
    const quantity = Number(item.qty) || 0;
    const quantityUnit = currentLanguage === 'en' ? (quantity === 1 ? 'unit' : 'units') : currentLanguage === 'kk' ? 'дана' : 'ед.';
    return `<div class="stock-row"><span class="mini-avatar">▦</span><div class="stock-row-info"><strong>${escapeHtml(item.name)}</strong><small>${quantity <= 3 ? '<span class="stock-warning">Почти закончилось</span>' : 'Всё в порядке'}</small></div><strong class="stock-number">${quantity} ${quantityUnit}</strong><button class="action-button danger" data-action="delete-stock" data-index="${index}" aria-label="Удалить материал">×</button></div>`;
  }).join('');
  return `${pageHeading('Материалы', 'Всё нужное для новых красивых проектов.')}
    <div class="inventory-grid"><section class="panel"><div class="block-heading"><div><h2>На складе</h2><p>${stockSummary}</p></div></div><div class="quick-list">${rows || '<div class="empty-state">Пока пусто — добавь свой первый материал.</div>'}</div></section>
    <section class="panel"><div class="block-heading"><div><h2>Добавить материал</h2><p>Повторное название обновит остаток</p></div></div><form class="stock-form" id="stockForm"><label>Название материала<input name="name" required maxlength="60" placeholder="Например, фанера 3 мм"></label><label>Количество, ед.<input name="qty" type="number" min="0" step="1" required placeholder="12"></label><button class="button button-primary" type="submit">＋ Сохранить остаток</button></form></section></div>`;
}

function renderReports() {
  const revenue = orders.reduce((sum, order) => sum + order.price, 0);
  const paid = orders.filter(order => order.paid).reduce((sum, order) => sum + order.price, 0);
  const outstanding = revenue - paid;
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const key = date.toDateString();
    const amount = allOrders().filter(order => new Date(order.date).toDateString() === key).reduce((sum, order) => sum + order.price, 0);
    return { label: formatCalendarDate(date, { weekday: true, short: true }).split(',')[0], amount };
  });
  const maxAmount = Math.max(...days.map(day => day.amount), 1);
  const bars = days.map(day => `<div class="chart-column"><div class="chart-bar" style="height:${Math.max(3, day.amount / maxAmount * 100)}%" title="${money(day.amount)}"></div><span>${escapeHtml(day.label)}</span></div>`).join('');
  const exportButtons = '<button class="button button-quiet" data-action="export-csv">Экспорт заказов CSV</button><button class="button button-quiet" data-action="export-json">Резервная копия JSON</button>';
  return `${pageHeading('Отчёты', 'Цифры помогают мастерской расти.', exportButtons)}
    <div class="report-summary"><article class="report-card"><span>Активные заказы на сумму</span><strong>${money(revenue)}</strong></article><article class="report-card"><span>Уже оплачено</span><strong>${money(paid)}</strong></article><article class="report-card"><span>Ожидает оплаты</span><strong>${money(outstanding)}</strong></article></div>
    <section class="panel chart-panel"><div class="block-heading"><div><h2>Заказы за неделю</h2><p>Сумма новых заказов за последние 7 дней</p></div></div><div class="chart">${bars}</div></section>
    <section class="panel chart-panel"><div class="block-heading"><div><h2>Перенос данных</h2><p>Скачай резервную копию или восстанови данные из файла.</p></div></div><div class="toolbar"><button class="button button-quiet" data-action="export-json">Скачать резервную копию</button><label class="button button-quiet" for="importFile">Восстановить из JSON</label><input id="importFile" type="file" accept="application/json,.json" hidden><button class="button button-quiet" data-action="clear-data">Очистить все данные</button></div></section>`;
}

document.addEventListener('click', event => {
  const sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('open') &&
      !event.target.closest('#sidebar') &&
      !event.target.closest('#menuButton')) {
    sidebar.classList.remove('open');
  }
  if (event.target.closest('#languageSelect')) return;
  const storeCategoryButton = event.target.closest('[data-store-category][aria-pressed]');
  if (storeCategoryButton) {
    activeStoreCategory = storeCategoryButton.dataset.storeCategory;
    applyStoreFilters();
    requestAnimationFrame(() => {
      document.getElementById('storeCatalog')?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start'
      });
    });
    return;
  }
  if (event.target.closest('#accountButton')) {
    openAuthDialog();
    return;
  }
  if (event.target.closest('[data-auth-back]')) {
    sellerLoginOpen = false;
    sellerLoginForm.reset();
    document.getElementById('authDialogTitle').textContent = 'Регистрация покупателя';
    setAuthSession(authSession);
    customerRequestForm.elements.phone.focus();
    return;
  }
  if (event.target.closest('[data-close-auth]')) {
    authDialog.close();
    return;
  }
  if (event.target.closest('#authLogoutButton')) {
    authApi('/api/auth/logout', { method: 'POST' })
      .then(() => {
        customerRequestForm.reset();
        customerVerifyForm.reset();
        sellerLoginForm.reset();
        sellerLoginOpen = false;
        document.getElementById('authDialogTitle').textContent = 'Регистрация покупателя';
        setAuthSession(null);
        sellerRequests = [];
        currentView = 'store';
        authDialog.close();
        render();
        showToast('Вы вышли из аккаунта');
      })
      .catch(showAuthError);
    return;
  }
  const editorTabButton = event.target.closest('[data-editor-tab]');
  if (editorTabButton) {
    editorTab = editorTabButton.dataset.editorTab;
    render();
    return;
  }
  const mobileViewLink = event.target.closest('[data-mobile-view]');
  if (mobileViewLink) {
    currentView = mobileViewLink.dataset.mobileView;
    document.getElementById('sidebar').classList.remove('open');
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const mobileAction = event.target.closest('[data-mobile-action]');
  if (mobileAction?.dataset.mobileAction === 'profile') {
    openAuthDialog();
    return;
  }
  if (mobileAction?.dataset.mobileAction === 'cart') {
    if (currentView !== 'store') {
      currentView = 'store';
      render();
    }
    requestAnimationFrame(() => {
      const cartPanel = document.querySelector('.cart-panel');
      if (!cartPanel) {
        showToast('Корзина появится, когда каталог будет включён.');
        return;
      }
      document.querySelectorAll('.mobile-bottom-item').forEach(item => item.classList.remove('active'));
      mobileAction.classList.add('active');
      cartPanel.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center'
      });
    });
    return;
  }
  const viewLink = event.target.closest('[data-view]');
  if (viewLink) {
    if (!PUBLIC_VIEWS.has(viewLink.dataset.view) && authSession?.role !== 'seller') {
      openAuthDialog();
      return;
    }
    currentView = viewLink.dataset.view;
    document.getElementById('sidebar').classList.remove('open');
    render();
    if (currentView === 'requests') {
      loadSellerRequests().then(render).catch(showAuthError);
    }
    return;
  }
  const navigate = event.target.closest('[data-navigate]');
  if (navigate) {
    if (!PUBLIC_VIEWS.has(navigate.dataset.navigate) && authSession?.role !== 'seller') {
      openAuthDialog();
      return;
    }
    currentView = navigate.dataset.navigate;
    render();
    return;
  }
  if (event.target.closest('[data-open-order]')) {
    orderDialog.showModal();
    return;
  }
  if (event.target.closest('[data-close-dialog]')) {
    orderDialog.close();
    return;
  }
  if (event.target.closest('[data-close-checkout]')) {
    checkoutDialog.close();
    return;
  }
  if (event.target.closest('[data-close-editor-dialog]')) {
    if (productDialog.open) productDialog.close();
    if (reviewDialog.open) reviewDialog.close();
    return;
  }
  if (event.target.closest('[data-close-product-detail]')) {
    productDetailDialog.close();
    return;
  }
  if (event.target.closest('[data-close-gallery-photo]')) {
    galleryPhotoDialog.close();
    return;
  }
  if (event.target.closest('[data-gallery-photo-image]')) {
    galleryPhotoDialog.close();
    return;
  }
  const galleryPhoto = event.target.closest('[data-gallery-photo]');
  if (galleryPhoto) {
    openGalleryPhoto(galleryPhoto.dataset.galleryPhoto);
    return;
  }
  if (event.target.closest('[data-product-detail-image]')) {
    event.target.closest('[data-product-detail-image]').classList.toggle('fullscreen');
    return;
  }
  if (event.target.closest('#themeButton')) {
    document.body.classList.toggle('dark');
    localStorage.setItem(KEYS.theme, document.body.classList.contains('dark') ? 'dark' : 'light');
    return;
  }
  if (event.target.closest('#menuButton')) {
    document.getElementById('sidebar').classList.toggle('open');
    return;
  }
  const action = event.target.closest('[data-action]');
  if (action) {
    handleAction(action);
    return;
  }
  const productCard = event.target.closest('.product-card[data-product-id]');
  if (productCard) openProductDetail(productCard.dataset.productId);
});

document.addEventListener('change', event => {
  if (event.target.id === 'languageSelect') {
    currentLanguage = ['ru', 'kk', 'en'].includes(event.target.value) ? event.target.value : 'ru';
    localStorage.setItem(KEYS.language, currentLanguage);
    render();
    return;
  }
  if (event.target.matches('#siteForm [name="fontFamily"], #siteForm [name="bodyFontSize"], #siteForm [name="headingFontSize"]')) {
    const form = document.getElementById('siteForm');
    applySiteAppearance({
      fontFamily: form.elements.fontFamily.value,
      bodyFontSize: form.elements.bodyFontSize.value,
      headingFontSize: form.elements.headingFontSize.value
    });
  }
  if (event.target.id === 'orderScope' || event.target.id === 'orderStatus') drawOrders();
  if (event.target.matches('#productForm [name="image"]') && event.target.files[0]) {
    const file = event.target.files[0];
    if (!file.type.startsWith('image/') || file.size > 1024 * 1024) {
      event.target.value = '';
      showToast('Выбери изображение товара размером до 1 МБ.');
      return;
    }
    readFile(file).then(image => {
      const preview = document.getElementById('productImagePreview');
      preview.src = image;
      preview.hidden = false;
    }).catch(error => {
      console.error('Не удалось показать фото товара.', error);
      showToast('Не удалось открыть выбранное фото.');
    });
  }
  if (event.target.matches('[data-status-index]')) {
    const source = event.target.dataset.list === 'archive' ? archive : orders;
    source[Number(event.target.dataset.statusIndex)].status = event.target.value;
    persist();
    render();
    showToast('Статус заказа обновлён');
  }
  if (event.target.id === 'importFile' && event.target.files[0]) importBackup(event.target.files[0]);
});

document.addEventListener('input', event => {
  if (event.target.matches('#siteForm [name="bodyFontSize"], #siteForm [name="headingFontSize"]')) {
    const kind = event.target.name === 'bodyFontSize' ? 'body' : 'heading';
    const output = document.querySelector(`[data-font-size-output="${kind}"]`);
    if (output) output.value = `${event.target.value}px`;
    const form = document.getElementById('siteForm');
    if (form) applySiteAppearance({
      fontFamily: form.elements.fontFamily.value,
      bodyFontSize: form.elements.bodyFontSize.value,
      headingFontSize: form.elements.headingFontSize.value
    });
  }
  if (event.target.id === 'orderSearch') drawOrders();
  if (event.target.id === 'storeSearch') {
    applyStoreFilters();
  }
  if (event.target.id === 'clientSearch') {
    const query = event.target.value.toLowerCase();
    document.querySelectorAll('.client-card').forEach(card => {
      card.hidden = !card.textContent.toLowerCase().includes(query);
    });
  }
});

orderForm.addEventListener('submit', async event => {
  event.preventDefault();
  const formData = new FormData(orderForm);
  let photo = '';
  const file = formData.get('photo');
  if (file && file.size) {
    if (!file.type.startsWith('image/') || file.size > 1024 * 1024) {
      showToast('Выбери изображение размером до 1 МБ.');
      return;
    }
    try {
      photo = await readFile(file);
    } catch (error) {
      console.error('Не удалось загрузить фото заказа.', error);
      showToast('Не удалось загрузить фото. Попробуй ещё раз.');
      return;
    }
  }
  const customer = String(formData.get('customer')).trim();
  const phone = String(formData.get('phone') || '').trim();
  const order = normalizeOrder({
    id: createId(),
    customer,
    phone,
    product: String(formData.get('product')).trim(),
    category: formData.get('category'),
    price: formData.get('price'),
    stock: formData.get('stock'),
    status: formData.get('status'),
    paid: formData.has('paid'),
    note: String(formData.get('note') || '').trim(),
    photo,
    date: new Date().toISOString()
  });
  orders.unshift(order);
  if (!persist()) {
    orders.shift();
    return;
  }
  orderForm.reset();
  orderDialog.close();
  currentView = 'orders';
  render();
  showToast('Заказ добавлен — пусть получится красиво! ✨');
});

checkoutForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!cart.length) {
    checkoutDialog.close();
    showToast('Корзина пуста — добавь изделие из каталога.');
    return;
  }
  const formData = new FormData(checkoutForm);
  const submitButton = checkoutForm.querySelector('[type="submit"]');
  if (submitButton) submitButton.disabled = true;
  try {
    await dataApi('/api/orders', {
      method: 'POST',
      body: {
        customer: String(formData.get('customer') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        note: String(formData.get('note') || '').trim(),
        items: cart.map(item => ({ id: item.id, quantity: item.quantity }))
      }
    });
  } catch (error) {
    console.error('Не удалось отправить заказ.', error);
    showToast(`Не удалось оформить заказ: ${error.message}`);
    if (submitButton) submitButton.disabled = false;
    return;
  }
  if (submitButton) submitButton.disabled = false;
  cart = [];
  saveCart();
  checkoutForm.reset();
  checkoutDialog.close();
  if (authSession?.role === 'seller') {
    refreshData({ silent: true });
    currentView = 'orders';
  } else {
    currentView = 'store';
  }
  render();
  showToast('Заказ оформлен! Скоро свяжемся с тобой ✨');
});

productForm.addEventListener('submit', async event => {
  event.preventDefault();
  const formData = new FormData(productForm);
  const id = String(formData.get('productId') || '');
  const previous = products.find(product => product.id === id);
  let image = previous?.image || '';
  const file = formData.get('image');
  if (file && file.size) {
    if (!file.type.startsWith('image/') || file.size > 1024 * 1024) {
      showToast('Выбери изображение товара размером до 1 МБ.');
      return;
    }
    try {
      image = await readFile(file);
    } catch (error) {
      console.error('Не удалось загрузить фото товара.', error);
      showToast('Не удалось загрузить фото товара.');
      return;
    }
  }
  const product = normalizeProduct({
    id: id || createId(),
    name: String(formData.get('name')).trim(),
    category: String(formData.get('category')).trim(),
    storeCategory: String(formData.get('storeCategory')).trim(),
    price: formData.get('price'),
    tag: String(formData.get('tag') || '').trim(),
    description: String(formData.get('description') || '').trim(),
    image,
    art: previous?.art || '✦',
    color: previous?.color || '#e5d2b2',
    visible: formData.has('visible')
  });
  const previousProducts = products;
  const index = products.findIndex(item => item.id === product.id);
  products = [...products];
  if (index >= 0) products[index] = product;
  else products.unshift(product);
  if (!persist()) {
    products = previousProducts;
    return;
  }
  productForm.reset();
  productDialog.close();
  editorTab = 'products';
  render();
  showToast(index >= 0 ? 'Изменения товара сохранены' : 'Товар добавлен в каталог');
});

reviewForm.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(reviewForm);
  const id = String(formData.get('reviewId') || '');
  const review = normalizeReview({
    id: id || createId(),
    customer: String(formData.get('customer')).trim(),
    text: String(formData.get('text')).trim(),
    rating: formData.get('rating'),
    visible: formData.has('visible')
  });
  const previousReviews = reviews;
  const index = reviews.findIndex(item => item.id === id);
  reviews = [...reviews];
  if (index >= 0) reviews[index] = review;
  else reviews.unshift(review);
  if (!persist()) {
    reviews = previousReviews;
    return;
  }
  reviewForm.reset();
  reviewDialog.close();
  editorTab = 'reviews';
  render();
  showToast(index >= 0 ? 'Изменения отзыва сохранены' : 'Отзыв добавлен');
});

customerRequestForm.elements.phone.addEventListener('blur', event => {
  const phone = event.currentTarget.value;
  if (!/^\+[1-9]\d{7,14}$/.test(normalizeAuthPhone(phone))) return;
  identifyPhone(phone).then(result => {
    if (result.role === 'seller' && normalizeAuthPhone(customerRequestForm.elements.phone.value) === normalizeAuthPhone(phone)) {
      showSellerLogin(phone);
    }
  }).catch(showAuthError);
});

document.addEventListener('submit', event => {
  if (event.target.id === 'customerRequestForm') {
    event.preventDefault();
    const formData = new FormData(event.target);
    const phone = String(formData.get('phone') || '').trim();
    identifyPhone(phone).then(identity => {
      if (identity.role === 'seller') {
        showSellerLogin(phone);
        return null;
      }
      return authApi('/api/auth/requests', {
        method: 'POST',
        body: JSON.stringify({ phone, action: formData.get('action') })
      });
    }).then(result => {
      if (!result) return;
      customerVerifyForm.elements.requestId.value = result.requestId;
      document.getElementById('customerRequestStatus').textContent = 'Ожидание подтверждения продавцом.';
      customerRequestForm.hidden = true;
      customerVerifyForm.hidden = false;
      showToast('Запрос отправлен продавцу');
    }).catch(showAuthError);
    return;
  }
  if (event.target.id === 'customerVerifyForm') {
    event.preventDefault();
    const formData = new FormData(event.target);
    authApi('/api/auth/verify', {
      method: 'POST',
      body: JSON.stringify({ requestId: formData.get('requestId'), otp: String(formData.get('otp') || '').trim() })
    }).then(session => {
      customerVerifyForm.reset();
      setAuthSession(session);
      authDialog.close();
      render();
      showToast('Вход выполнен');
    }).catch(showAuthError);
    return;
  }
  if (event.target.id === 'sellerLoginForm') {
    event.preventDefault();
    const formData = new FormData(event.target);
    authApi('/api/seller/login', {
      method: 'POST',
      body: JSON.stringify({ phone: formData.get('phone'), password: formData.get('password') })
    }).then(session => {
      sellerLoginOpen = false;
      setAuthSession(session);
      currentView = 'dashboard';
      authDialog.close();
      render();
      showToast('Вход выполнен');
    }).catch(showAuthError);
    return;
  }
  if (event.target.matches('[data-request-approval]')) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const requestId = String(formData.get('requestId') || '');
    authApi(`/api/seller/requests/${encodeURIComponent(requestId)}/approve`, {
      method: 'POST',
      body: JSON.stringify({ totp: String(formData.get('totp') || '').trim() })
    }).then(async () => {
      await loadSellerRequests();
      render();
      showToast('Код отправлен. Проверьте WhatsApp.');
    }).catch(showAuthError);
    return;
  }
  if (event.target.id !== 'siteForm') return;
  event.preventDefault();
  const formData = new FormData(event.target);
  const previous = siteContent;
  const categoryImages = {};
  PRODUCT_CATEGORIES.forEach(category => {
    const productId = String(formData.get(`categoryImage:${category.name}`) || '');
    if (productId) categoryImages[category.name] = productId;
  });
  siteContent = normalizeSiteContent({
    heroEyebrow: String(formData.get('heroEyebrow') || '').trim(),
    heroTitle: String(formData.get('heroTitle') || '').trim(),
    heroDescription: String(formData.get('heroDescription') || '').trim(),
    heroPromise: String(formData.get('heroPromise') || '').trim(),
    catalogTitle: String(formData.get('catalogTitle') || '').trim(),
    catalogSubtitle: String(formData.get('catalogSubtitle') || '').trim(),
    categoryImages,
    design: {
      fontFamily: String(formData.get('fontFamily') || DEFAULT_SITE.design.fontFamily),
      bodyFontSize: Math.min(20, Math.max(12, Number(formData.get('bodyFontSize')) || DEFAULT_SITE.design.bodyFontSize)),
      headingFontSize: Math.min(48, Math.max(24, Number(formData.get('headingFontSize')) || DEFAULT_SITE.design.headingFontSize))
    },
    sections: {
      hero: formData.has('heroVisible'),
      catalog: formData.has('catalogVisible'),
      reviews: formData.has('reviewsVisible')
    }
  });
  if (!persist()) {
    siteContent = previous;
    applySiteAppearance();
    return;
  }
  render();
  showToast('Разделы витрины сохранены');
});

function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error || new Error('Ошибка чтения файла'));
    reader.readAsDataURL(file);
  });
}

document.addEventListener('submit', event => {
  if (event.target.id !== 'stockForm') return;
  event.preventDefault();
  const formData = new FormData(event.target);
  const name = String(formData.get('name')).trim();
  const qty = Number(formData.get('qty'));
  const existing = stock.find(item => String(item.name).toLowerCase() === name.toLowerCase());
  if (existing) existing.qty = qty;
  else stock.push({ name, qty });
  persist();
  render();
  showToast('Остаток материалов обновлён');
});

function handleAction(button) {
  const index = Number(button.dataset.index);
  const list = button.dataset.list === 'archive' ? archive : orders;
  switch (button.dataset.action) {
    case 'paid':
      list[index].paid = !list[index].paid;
      persist();
      render();
      showToast(list[index]?.paid ? 'Оплата отмечена' : 'Отметка об оплате снята');
      break;
    case 'archive':
      archive.unshift(orders.splice(index, 1)[0]);
      persist();
      render();
      showToast('Заказ перемещён в архив');
      break;
    case 'restore':
      orders.unshift(archive.splice(index, 1)[0]);
      persist();
      render();
      showToast('Заказ возвращён в активные');
      break;
    case 'delete':
      if (confirm('Удалить заказ без возможности восстановления?')) {
        list.splice(index, 1);
        persist();
        render();
        showToast('Заказ удалён');
      }
      break;
    case 'delete-stock':
      stock.splice(index, 1);
      persist();
      render();
      showToast('Материал удалён со склада');
      break;
    case 'retry-data':
      dataFailed = '';
      render();
      refreshData();
      break;
    case 'refresh-requests':
      loadSellerRequests().then(render).catch(showAuthError);
      break;
    case 'add-to-cart':
      changeCart(button.dataset.productId, 1);
      showToast('Добавили в корзину ✨');
      break;
    case 'order-gallery-product':
      navigateToStoreProduct(button.dataset.productId);
      break;
    case 'cart-plus':
      changeCart(button.dataset.productId, 1);
      break;
    case 'cart-minus':
      changeCart(button.dataset.productId, -1);
      break;
    case 'remove-cart':
      cart = cart.filter(item => item.id !== button.dataset.productId);
      saveCart();
      render();
      break;
    case 'checkout':
      if (!cart.length) return;
      document.getElementById('checkoutSummary').innerHTML = `${cart.map(item => {
        const product = products.find(entry => entry.id === item.id);
        return product ? `<div><span>${escapeHtml(product.name)} × ${item.quantity}</span><strong>${money(product.price * item.quantity)}</strong></div>` : '';
      }).join('')}<div class="checkout-total"><span>Итого</span><strong>${money(cartTotal())}</strong></div>`;
      checkoutDialog.showModal();
      break;
    case 'new-product':
      openProductEditor();
      break;
    case 'edit-product':
      openProductEditor(products.find(product => product.id === button.dataset.productId));
      break;
    case 'toggle-product': {
      const product = products.find(item => item.id === button.dataset.productId);
      if (!product) return;
      const previousProducts = products;
      products = products.map(item => item.id === product.id ? { ...item, visible: !item.visible } : item);
      if (persist()) {
        render();
        showToast(products.find(item => item.id === product.id).visible ? 'Товар опубликован в магазине' : 'Товар скрыт в магазине');
      } else products = previousProducts;
      break;
    }
    case 'delete-product': {
      if (!confirm('Удалить товар из каталога? Это также уберёт его из активной корзины.')) return;
      const previousProducts = products;
      const previousCart = cart;
      products = products.filter(product => product.id !== button.dataset.productId);
      cart = cart.filter(item => item.id !== button.dataset.productId);
      if (persist()) {
        render();
        showToast('Товар удалён из каталога');
      } else {
        products = previousProducts;
        cart = previousCart;
      }
      break;
    }
    case 'new-review':
      openReviewEditor();
      break;
    case 'edit-review':
      openReviewEditor(reviews.find(review => review.id === button.dataset.reviewId));
      break;
    case 'toggle-review': {
      const review = reviews.find(item => item.id === button.dataset.reviewId);
      if (!review) return;
      const previousReviews = reviews;
      reviews = reviews.map(item => item.id === review.id ? { ...item, visible: !item.visible } : item);
      if (persist()) {
        render();
        showToast(reviews.find(item => item.id === review.id).visible ? 'Отзыв опубликован' : 'Отзыв скрыт');
      } else reviews = previousReviews;
      break;
    }
    case 'delete-review': {
      if (confirm('Удалить отзыв без возможности восстановления?')) {
        const previousReviews = reviews;
        reviews = reviews.filter(review => review.id !== button.dataset.reviewId);
        if (persist()) {
          render();
          showToast('Отзыв удалён');
        } else reviews = previousReviews;
      }
      break;
    }
    case 'export-json':
      exportBackup();
      break;
    case 'export-csv':
      exportCsv();
      break;
    case 'clear-data':
      if (confirm('Удалить заказы, товары, отзывы, настройки витрины, архив, клиентов и материалы? Сначала скачай резервную копию, если она понадобится.')) {
        orders = [];
        archive = [];
        clients = [];
        stock = [];
        cart = [];
        products = DEFAULT_PRODUCTS.map(product => ({ ...product }));
        siteContent = normalizeSiteContent();
        reviews = [];
        if (persist()) {
          render();
          showToast('Данные мастерской очищены');
        }
      }
      break;
  }
}

function download(content, type, filename) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportBackup() {
  const backup = { version: 2, exportedAt: new Date().toISOString(), orders, archive, clients, stock, cart, products, siteContent, reviews };
  download(JSON.stringify(backup, null, 2), 'application/json', 'woodlasercut-backup.json');
  showToast('Резервная копия скачана');
}

function exportCsv() {
  const rows = [['Клиент', 'Телефон', 'Изделие', 'Материал', 'Стоимость', 'Оплачен', 'Статус', 'Дата', 'Примечание'], ...allOrders().map(order => [
    order.customer, order.phone, order.product, order.category, order.price, order.paid ? 'Да' : 'Нет', order.status, formatDate(order.date), order.note
  ])];
  const csv = '\uFEFF' + rows.map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(';')).join('\r\n');
  download(csv, 'text/csv;charset=utf-8', 'woodlasercut-orders.csv');
  showToast('Список заказов экспортирован');
}

async function importBackup(file) {
  try {
    const backup = JSON.parse(await file.text());
    if (!backup || !Array.isArray(backup.orders) || !Array.isArray(backup.archive) || !Array.isArray(backup.stock)) {
      throw new Error('Файл не похож на резервную копию WOODLASERCUT.');
    }
    if (!confirm('Заменить текущие заказы, товары, отзывы, настройки витрины и склад данными из файла?')) return;
    orders = backup.orders.map(normalizeOrder);
    archive = backup.archive.map(normalizeOrder);
    clients = Array.isArray(backup.clients) ? backup.clients : [];
    stock = backup.stock;
    products = Array.isArray(backup.products) ? backup.products.map(normalizeProduct) : DEFAULT_PRODUCTS.map(product => ({ ...product }));
    reviews = Array.isArray(backup.reviews) ? backup.reviews.map(normalizeReview) : [];
    siteContent = normalizeSiteContent(backup.siteContent);
    cart = Array.isArray(backup.cart) ? backup.cart.filter(item => products.some(product => product.id === item.id))
      .map(item => ({ id: item.id, quantity: Math.max(1, Math.min(99, Number(item.quantity) || 1)) })) : [];
    if (!persist()) return;
    render();
    showToast('Данные восстановлены из резервной копии');
  } catch (error) {
    console.error('Ошибка импорта резервной копии.', error);
    showToast(`Не удалось импортировать файл: ${error.message}`);
  } finally {
    const input = document.getElementById('importFile');
    if (input) input.value = '';
  }
}

if (localStorage.getItem(KEYS.theme) === 'dark') document.body.classList.add('dark');
const restoredAuthToken = authToken;
setAuthSession(null);
if (restoredAuthToken) {
  authToken = restoredAuthToken;
  sessionStorage.setItem('crm_auth_token', restoredAuthToken);
}
render();
restoreAuthSession();

window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);
function updateConnection() {
  const label = document.getElementById('connectionLabel');
  label.textContent = navigator.onLine ? 'Сервер' : 'Офлайн';
  const indicator = document.querySelector('.server-dot');
  indicator.classList.toggle('offline', !navigator.onLine);
  indicator.parentElement.setAttribute('aria-label', navigator.onLine ? 'Сервер подсоединен' : 'Сервер недоступен');
}
updateConnection();

const isInstallableContext = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const installButton = document.getElementById('installButton');
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
installButton.hidden = isStandalone;
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});
window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
  showToast('Приложение установлено');
});
installButton.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    return;
  }
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  alert(isIos
    ? 'Чтобы установить приложение на iPhone/iPad: откройте сайт в Safari, нажмите «Поделиться» и выберите «На экран “Домой”».'
    : 'Чтобы установить приложение: откройте меню браузера (три точки) и выберите «Установить приложение» или «Добавить на главный экран».');
});

setInterval(() => {
  if (document.hidden || authSession?.role !== 'seller' || loadedRole !== 'seller') return;
  refreshData({ silent: true });
}, 30000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && authSession?.role === 'seller' && loadedRole === 'seller') refreshData({ silent: true });
});
window.addEventListener('online', () => {
  if (hasUnsavedChanges()) queueSave();
});
window.addEventListener('beforeunload', event => {
  if (savingCount > 0 || hasUnsavedChanges()) {
    event.preventDefault();
    event.returnValue = '';
  }
});

if (isInstallableContext && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(error => {
      console.error('Не удалось запустить офлайн-режим.', error);
      showToast('Не удалось включить офлайн-режим.');
    });
  });
}
