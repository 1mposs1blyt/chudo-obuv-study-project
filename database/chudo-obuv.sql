PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;
CREATE TABLE roles (
  id   INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
INSERT INTO roles VALUES(1,'Администратор');
INSERT INTO roles VALUES(2,'Менеджер');
INSERT INTO roles VALUES(3,'Авторизованный пользователь');
CREATE TABLE users (
  id          INTEGER PRIMARY KEY,
  role_id     INTEGER NOT NULL REFERENCES roles(id) ON DELETE RESTRICT,
  login       TEXT NOT NULL UNIQUE,
  last_name   TEXT NOT NULL,
  first_name  TEXT NOT NULL,
  middle_name TEXT
);
INSERT INTO users VALUES(1,1,'isivanov','Иванов','Иван','Сергеевич');
INSERT INTO users VALUES(2,2,'papetrov','Петров','Пётр','Алексеевич');
INSERT INTO users VALUES(3,3,'asidorova','Сидорова','Анна','Дмитриевна');
INSERT INTO users VALUES(4,2,'ekuznetsova','Кузнецова','Екатерина','Андреевна');
INSERT INTO users VALUES(5,3,'dsmirnov','Смирнов','Дмитрий','Владимирович');
INSERT INTO users VALUES(6,1,'apopov','Попов','Алексей','Николаевич');
INSERT INTO users VALUES(7,3,'ovasileva','Васильева','Ольга','Игоревна');
INSERT INTO users VALUES(8,2,'psokolov','Соколов','Павел','Викторович');
INSERT INTO users VALUES(9,3,'tmikhailova','Михайлова','Татьяна','Юрьевна');
INSERT INTO users VALUES(10,2,'nnovikova','Новикова','Наталья','Сергеевна');
INSERT INTO users VALUES(11,1,'afedorov','Фёдоров','Андрей','Максимович');
INSERT INTO users VALUES(12,3,'smorozov','Морозов','Сергей','Павлович');
INSERT INTO users VALUES(13,2,'jvolkova','Волкова','Юлия','Александровна');
INSERT INTO users VALUES(14,3,'aalekseev','Алексеев','Артём','Евгеньевич');
INSERT INTO users VALUES(15,3,'ilebedeva','Лебедева','Ирина','Владимировна');
INSERT INTO users VALUES(16,2,'negorov','Егоров','Никита','Денисович');
INSERT INTO users VALUES(17,3,'epavlova','Павлова','Елена','Петровна');
INSERT INTO users VALUES(18,1,'rkozlov','Козлов','Роман','Олегович');
INSERT INTO users VALUES(19,2,'vstepanova','Степанова','Виктория','Романовна');
INSERT INTO users VALUES(20,3,'vnikolaev','Николаев','Владимир','Иванович');
CREATE TABLE categories (
  id        INTEGER PRIMARY KEY,
  parent_id INTEGER REFERENCES categories(id) ON DELETE RESTRICT,
  name      TEXT NOT NULL,
  UNIQUE (parent_id, name)
);
INSERT INTO categories VALUES(1,NULL,'Детская обувь');
INSERT INTO categories VALUES(2,1,'Кроссовки');
INSERT INTO categories VALUES(3,1,'Сапоги');
INSERT INTO categories VALUES(4,1,'Босоножки');
INSERT INTO categories VALUES(5,1,'Туфли');
INSERT INTO categories VALUES(6,NULL,'Женская обувь');
INSERT INTO categories VALUES(7,6,'Сапоги');
INSERT INTO categories VALUES(8,6,'Босоножки');
INSERT INTO categories VALUES(9,6,'Туфли');
INSERT INTO categories VALUES(10,6,'Кроссовки');
INSERT INTO categories VALUES(11,NULL,'Мужская обувь');
INSERT INTO categories VALUES(12,11,'Кроссовки');
INSERT INTO categories VALUES(13,11,'Туфли');
INSERT INTO categories VALUES(14,11,'Ботинки');
CREATE TABLE products (
  id           INTEGER PRIMARY KEY,
  category_id  INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  name         TEXT NOT NULL,
  manufacturer TEXT NOT NULL,
  description  TEXT NOT NULL,
  composition  TEXT NOT NULL,
  price        INTEGER NOT NULL CHECK (price >= 0),
  image        TEXT
);
INSERT INTO products VALUES(1,2,'Кроссовки детские «Звёздочка» экокожа','Малыш-Спорт','Кроссовки детские «Звёздочка» экокожа. Производитель: ООО «Малыш-Спорт», г. Смоленск','Верх — экокожа (полиуретан на хлопковой основе), подкладка — хлопок 100%, подошва — ПВХ',2190,'IMG_KS_195217.png');
INSERT INTO products VALUES(2,2,'Кроссовки детские «Гонщик» экокожа','Топ-Топ','Кроссовки детские «Гонщик» экокожа. Производитель: Фабрика «Топ-Топ», г. Киров','Верх — экокожа (микрофибра), подкладка — текстиль сетчатый (полиэстер), подошва — термопластичная резина (ТЭП)',2490,'IMG_KS_195213.png');
INSERT INTO products VALUES(3,2,'Кроссовки детские «Радуга» экокожа перфорированная','Лапушка','Кроссовки детские «Радуга» экокожа перфорированная. Производитель: ИП Смирнова Л.В. (бренд «Лапушка»), г. Вологда','Верх — экокожа перфорированная, вставки — нейлон, стелька — ортопедическая с латексной подушкой, подошва — ЭВА',1990,'IMG_KS_195222.png');
INSERT INTO products VALUES(4,3,'Сапожки детские «Снежинка» зимние на меху','Тёплые ножки','Сапожки детские «Снежинка» зимние на меху. Производитель: ООО «Тёплые ножки», г. Новосибирск','Верх — экокожа морозостойкая, утеплитель — искусственный мех (акрил 70%, полиэстер 30%), подкладка — флис, подошва — термоэластопласт (ТЭП)',3490,'IMG_KB_185501.png');
INSERT INTO products VALUES(5,3,'Сапожки детские «Медвежонок» демисезонные непромокаемые','Северята','Сапожки детские «Медвежонок» демисезонные непромокаемые. Производитель: Компания «Северята», г. Архангельск','Верх — плащёвая ткань с водоотталкивающей пропиткой (полиэстер 100%), отделка — экокожа, подкладка — микрофибра, мембрана — AirTex, подошва — резина',3190,'IMG_KB_164816.png');
INSERT INTO products VALUES(6,3,'Сапожки детские «Принцесса» кожаные','Весна','Сапожки детские «Принцесса» кожаные. Производитель: Мастерская «Весна», г. Тула','Верх — натуральная кожа (КРС), подкладка — шерсть натуральная (70%), байка (30%), стелька — войлочная, подошва — полиуретан',4290,'IMG_KB_164811.png');
INSERT INTO products VALUES(7,4,'Сандалии детские «Пчёлка» ортопедические летние','Здоровый шаг','Сандалии детские «Пчёлка» ортопедические летние. Производитель: ООО «Здоровый шаг», г. Воронеж','Верх — нубук натуральный, подкладка — кожа растительного дубления, стелька — анатомическая с супинатором (латекс + пробка), подошва — каучук',2790,'IMG_KSd_195207.png');
INSERT INTO products VALUES(8,4,'Сандалии детские «Морячок» текстильные с фиксатором','Карапуз','Сандалии детские «Морячок» текстильные с фиксатором. Производитель: ИП Кузнецов А.Д. (бренд «Карапуз»), г. Краснодар','Верх — джинсовая ткань (хлопок 100%), окантовка — искусственная кожа, подкладка — хлопок, подошва — ЭВА лёгкая',1690,'IMG_KSd_185508.png');
INSERT INTO products VALUES(9,5,'Туфли детские «Бантик» лаковые праздничные','Маленький франт','Туфли детские «Бантик» лаковые праздничные. Производитель: Дом обуви «Маленький франт», г. Москва','Верх — искусственная лаковая кожа (ПВХ), носок усиленный — термопластичный полиуретан, подкладка — кожа искусственная дышащая, стелька — анатомическая с амортизацией, подошва — полиуретан',2390,'IMG_KSho_185512.png');
INSERT INTO products VALUES(10,7,'Сапоги зимние натуральная кожа','Барбари','Сапоги женские зимние, нескользящая, устойчивая подошва, натуральный мех. Производитель: Дом обуви «Барбари», г. Новороссийск','Верх — натуральная кожа, подкладка — евромех, натуральный мех, текстильный утеплитель, подошва — резина',25000,'IMG_WB_170905.png');
INSERT INTO products VALUES(11,7,'Сапоги осенние натуральная кожа','Барбари','Сапоги женские демисезонные из высококачественной натуральной кожи. Производитель: Дом обуви «Барбари», г. Новороссийск','Верх — натуральная кожа, подкладка — текстильный утеплитель, стелька — текстиль, подошва — ТПР',15000,'IMG_WB_170859.png');
INSERT INTO products VALUES(12,7,'Сапоги трубы демисезонные замшевые','Твой комфорт','Сапоги женские демисезонные замшевые. Производитель: ОАО «Твой комфорт», г. Ярославль','Верх — натуральная замша, утепленные, тракторная подошва, стелька — байка, подошва — резина',17000,'IMG_WB_170906.png');
INSERT INTO products VALUES(13,8,'Босоножки «Песчаный берег» коричневые','Стиль и комфорт','Коричневая кожаная модель с открытым носком, боковой пряжкой и закрытым каблуком. Производитель: ИП «Стиль и комфорт», г. Санкт-Петербург','Верх — 100% козья кожа, подкладка — 100% кожа; подошва: 100% кожа',7500,'IMG_WSd_174332.png');
INSERT INTO products VALUES(14,8,'Женские босоножки «Черный кофе» со скульптурным каблуком','Кожевенные традиции','Открытый носок и ремешок со сборной пряжкой, низкий каблук и резиновая подошва гарантируют комфорт. Производитель: ЗАО «Кожевенные традиции», г. Вятка','Верх — кожа собственного производств, подкладка — кожа; подошва: резина',5600,'IMG_WSd_185156.png');
INSERT INTO products VALUES(15,8,'Босоножки женские «Летний бриз»','Модный силуэт','Босоножки женские кожаные белые, регулируемый ремешок, закрытый каблук и кожаная подошва. Производитель: ООО «Модный силуэт», г. Кострома','Верх — натуральная кожа, подкладка — натуральная кожа, подошва — кожа',7130,'IMG_WSd_185551.png');
INSERT INTO products VALUES(16,9,'Демисезонные туфли натуральная кожа','Модный силуэт','Комфортные лаконичные лодочки, классический дизайна с современными акцентами. Производитель: ООО «Модный силуэт», г. Кострома','Верх — натуральная овечья кожа, подкладка и стелька — натуральная овечья кожа, подошва — резина',12340,'IMG_WSho_174409.png');
INSERT INTO products VALUES(17,9,'Туфли женские натуральная кожа с металлическими вставками','Кожевенные традиции','Стильные туфли для весеннего и летнего сезона. Производитель: ЗАО «Кожевенные традиции», г. Вятка','Верх — натуральная телячьей кожа, металлическая пряжка, подкладка и стелька— натуральная овечья кожа, подошва — резина',7757,'IMG_WSho_185202.png');
INSERT INTO products VALUES(18,9,'Туфли классические лодочки натуральная кожа','Стиль и комфорт','Модель из натуральной кожи, классический острый носок и изящная шпилька. Производитель: ИП «Стиль и комфорт», г. Санкт-Петербург','Верх — натуральная кожа, подкладка и стелька — натуральная кожа, подошва — тунит',7550,'IMG_WSho_185545.png');
INSERT INTO products VALUES(19,10,'Кроссовки белые с оранжевым и красным','Топ-Топ','Многослойный верх из кожи и текстиля. Производитель: Фабрика «Топ-Топ», г. Киров','Верх — 70% кожа, 30% текстиль, подкладка — текстиль, подошва — резина',9450,'IMG_WS_174110.png');
INSERT INTO products VALUES(20,10,'Кроссовки летние кожаные','Топ-Топ','Уверенность на каждом шагу. Материал обеспечивает долговечность и комфорт при носке. Производитель: Фабрика «Топ-Топ», г. Киров','Верх — 87% кожа, 11% текстиль, 2% синтетика; подкладка: 100% текстиль; подошва: резина, пластик',8565,'IMG_WS_185528.png');
INSERT INTO products VALUES(21,10,'Кроссовки кожаные','Стиль и комфорт','Кроссовки женские из натуральной кожи. Производитель: ИП «Стиль и комфорт», г. Санкт-Петербург','Верх — натуральная кожа, подкладка — кожа, подошва — полиуретан',8765,'IMG_WS_185535.png');
INSERT INTO products VALUES(22,10,'Кроссовки «Стиль и комфорт»','Стиль и комфорт','Кроссовки женские из натуральной кожи и синтетических материалов, сетчатые вставки. Производитель: ИП «Стиль и комфорт», г. Санкт-Петербург','Верх — 70% кожа, 20% полиамид, 10% полиуретан; подкладка — текстиль, подошва — ТПУ',7795,'IMG_WS_185538.png');
INSERT INTO products VALUES(23,12,'Кроссовки для бега «Драйв»','Азимут','Сочетание стиля, комфорта и современных технологий. Производитель: Фабрика «Азимут», г. Санкт-Петербург','Верх — сетка, подкладка — текстиль, подошва — резина',6550,'IMG_MS_185531.png');
INSERT INTO products VALUES(24,12,'Кроссовки «Азимут Бег»','Азимут','Универсальный выбор для повседневного использования. Производитель: Фабрика «Азимут», г. Санкт-Петербург','Верх — 6% кожа, 29% текстиль, 15% полимерные материалы; подкладка — 100% текстиль; подошва — полимерные материалы, резина',7890,'IMG_MS_185532.png');
INSERT INTO products VALUES(25,12,'Кроссовки','Топ-Топ','Кроссовки для мужчин, идеальное сочетание стиля и комфорта. Производитель: Фабрика «Топ-Топ», г. Киров','Верх — 56% кожа, 29% текстиль, 15% полимерные материалы; подкладка — 100% текстиль; подошва — полимерные материалы, резина',9567,'IMG_MS_185533.png');
INSERT INTO products VALUES(26,13,'Черные туфли в классическом стиле','Барбари','Модель выполнена из натуральной кожи, на резиновой подошве. Производитель: Дом обуви «Барбари», г. Новороссийск','Верх — натуральная кожа, подкладка — текстиль, стелька — натуральная кожа, подошва — резина',24569,'IMG_MSho_190514.png');
INSERT INTO products VALUES(27,13,'Туфли мужские светлые классика демисезонные','Берестов','Туфли на низком каблуке кожаные','Верх — натуральная кожа, подкладка — текстиль, стелька — натуральная кожа, подошва — ТЭП',10155,'IMG_MSho_190518.png');
INSERT INTO products VALUES(28,13,'Туфли из натуральной кожи','Берестов','Модель выполнена из натуральной кожи, на резиновой подошве, поддеживает классический и деловой стиль образов. Производитель: Дом обуви «Берестов», г. Москва','Верх — натуральная кожа, подкладка — натуральная кожа, стелька — натуральная кожа, подошва — резина',25625,'IMG_MSho_191612.png');
INSERT INTO products VALUES(29,14,'Ботинки мужские демисезонные','Барбари','Ботинки из натуральной кожи темно-коричневого и черного цвета на шнурках. Производитель: Дом обуви «Берестов», г. Москва','Верх — натуральная кожа, подкладка — текстиль, подошва — искусственный материал',21500,'IMG_MB_174349.png');
INSERT INTO products VALUES(30,14,'Ботинки черные из натуральной кожи','Кожевенные традиции','Ботинки представляют баланс традиций и современности. Выполнены из натуральной кожи насыщенного черного цвета. Производитель: ЗАО «Кожевенные традиции», г. Вятка','Верх — натуральная кожа, подкладка — ворсин, стелька — ворсин, подошва — тунит',14567,'IMG_MB_191200.png');
INSERT INTO products VALUES(31,14,'Ботинки зимние классические','Барбари','Выбор на каждый день — натуральная кожа, натуральный мех. Производитель: Дом обуви «Барбари», г. Новороссийск','Верх — натуральная кожа, подкладка — натуральный мех, стелька — натуральный мех, подошва — ТЭП',15670,'IMG_MB_191205.png');
CREATE TABLE sizes (
  id    INTEGER PRIMARY KEY,
  value REAL NOT NULL UNIQUE CHECK (value > 0)
);
INSERT INTO sizes VALUES(1,18.0);
INSERT INTO sizes VALUES(2,19.0);
INSERT INTO sizes VALUES(3,20.0);
INSERT INTO sizes VALUES(4,21.0);
INSERT INTO sizes VALUES(5,22.0);
INSERT INTO sizes VALUES(6,23.0);
INSERT INTO sizes VALUES(7,24.0);
INSERT INTO sizes VALUES(8,25.0);
INSERT INTO sizes VALUES(9,26.0);
INSERT INTO sizes VALUES(10,27.0);
INSERT INTO sizes VALUES(11,28.0);
INSERT INTO sizes VALUES(12,29.0);
INSERT INTO sizes VALUES(13,30.0);
INSERT INTO sizes VALUES(14,31.0);
INSERT INTO sizes VALUES(15,32.0);
INSERT INTO sizes VALUES(16,33.0);
INSERT INTO sizes VALUES(17,34.0);
INSERT INTO sizes VALUES(18,35.0);
INSERT INTO sizes VALUES(19,36.0);
INSERT INTO sizes VALUES(20,36.5);
INSERT INTO sizes VALUES(21,37.0);
INSERT INTO sizes VALUES(22,37.5);
INSERT INTO sizes VALUES(23,38.0);
INSERT INTO sizes VALUES(24,38.5);
INSERT INTO sizes VALUES(25,39.0);
INSERT INTO sizes VALUES(26,39.5);
INSERT INTO sizes VALUES(27,40.0);
INSERT INTO sizes VALUES(28,40.5);
INSERT INTO sizes VALUES(29,41.0);
INSERT INTO sizes VALUES(30,41.5);
INSERT INTO sizes VALUES(31,42.0);
INSERT INTO sizes VALUES(32,42.5);
INSERT INTO sizes VALUES(33,43.0);
INSERT INTO sizes VALUES(34,44.0);
INSERT INTO sizes VALUES(35,45.0);
CREATE TABLE product_items (
  id         INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size_id    INTEGER NOT NULL REFERENCES sizes(id) ON DELETE RESTRICT,
  quantity   INTEGER NOT NULL CHECK (quantity >= 0),
  UNIQUE (product_id, size_id)
);
INSERT INTO product_items VALUES(1,1,3,20);
INSERT INTO product_items VALUES(2,1,4,20);
INSERT INTO product_items VALUES(3,1,5,20);
INSERT INTO product_items VALUES(4,1,6,20);
INSERT INTO product_items VALUES(5,1,7,20);
INSERT INTO product_items VALUES(6,1,8,20);
INSERT INTO product_items VALUES(7,2,16,2);
INSERT INTO product_items VALUES(8,2,17,2);
INSERT INTO product_items VALUES(9,3,2,30);
INSERT INTO product_items VALUES(10,3,3,30);
INSERT INTO product_items VALUES(11,4,2,15);
INSERT INTO product_items VALUES(12,4,3,15);
INSERT INTO product_items VALUES(13,5,4,5);
INSERT INTO product_items VALUES(14,5,5,5);
INSERT INTO product_items VALUES(15,5,6,5);
INSERT INTO product_items VALUES(16,6,1,4);
INSERT INTO product_items VALUES(17,6,2,4);
INSERT INTO product_items VALUES(18,6,3,4);
INSERT INTO product_items VALUES(19,7,4,4);
INSERT INTO product_items VALUES(20,7,5,4);
INSERT INTO product_items VALUES(21,7,6,4);
INSERT INTO product_items VALUES(22,7,7,4);
INSERT INTO product_items VALUES(23,8,10,7);
INSERT INTO product_items VALUES(24,8,11,7);
INSERT INTO product_items VALUES(25,8,12,7);
INSERT INTO product_items VALUES(26,8,13,7);
INSERT INTO product_items VALUES(27,9,1,7);
INSERT INTO product_items VALUES(28,9,2,7);
INSERT INTO product_items VALUES(29,9,3,7);
INSERT INTO product_items VALUES(30,10,19,12);
INSERT INTO product_items VALUES(31,10,21,12);
INSERT INTO product_items VALUES(32,11,25,2);
INSERT INTO product_items VALUES(33,11,27,2);
INSERT INTO product_items VALUES(34,12,21,5);
INSERT INTO product_items VALUES(35,12,25,5);
INSERT INTO product_items VALUES(36,12,27,5);
INSERT INTO product_items VALUES(37,13,19,10);
INSERT INTO product_items VALUES(38,13,21,10);
INSERT INTO product_items VALUES(39,13,23,10);
INSERT INTO product_items VALUES(40,13,25,10);
INSERT INTO product_items VALUES(41,13,27,10);
INSERT INTO product_items VALUES(42,14,18,3);
INSERT INTO product_items VALUES(43,15,21,23);
INSERT INTO product_items VALUES(44,15,25,23);
INSERT INTO product_items VALUES(45,15,27,23);
INSERT INTO product_items VALUES(46,16,19,25);
INSERT INTO product_items VALUES(47,16,21,25);
INSERT INTO product_items VALUES(48,16,23,25);
INSERT INTO product_items VALUES(49,17,19,4);
INSERT INTO product_items VALUES(50,17,23,4);
INSERT INTO product_items VALUES(51,17,25,4);
INSERT INTO product_items VALUES(52,17,27,4);
INSERT INTO product_items VALUES(53,18,18,9);
INSERT INTO product_items VALUES(54,18,23,9);
INSERT INTO product_items VALUES(55,19,18,2);
INSERT INTO product_items VALUES(56,19,19,2);
INSERT INTO product_items VALUES(57,20,21,5);
INSERT INTO product_items VALUES(58,20,22,5);
INSERT INTO product_items VALUES(59,20,23,5);
INSERT INTO product_items VALUES(60,20,24,5);
INSERT INTO product_items VALUES(61,21,18,16);
INSERT INTO product_items VALUES(62,21,19,16);
INSERT INTO product_items VALUES(63,21,23,16);
INSERT INTO product_items VALUES(64,21,25,16);
INSERT INTO product_items VALUES(65,22,18,3);
INSERT INTO product_items VALUES(66,22,23,3);
INSERT INTO product_items VALUES(67,23,30,18);
INSERT INTO product_items VALUES(68,23,31,18);
INSERT INTO product_items VALUES(69,23,32,18);
INSERT INTO product_items VALUES(70,23,33,18);
INSERT INTO product_items VALUES(71,24,23,50);
INSERT INTO product_items VALUES(72,24,24,50);
INSERT INTO product_items VALUES(73,24,25,50);
INSERT INTO product_items VALUES(74,24,26,50);
INSERT INTO product_items VALUES(75,24,27,50);
INSERT INTO product_items VALUES(76,24,29,50);
INSERT INTO product_items VALUES(77,25,29,3);
INSERT INTO product_items VALUES(78,25,31,3);
INSERT INTO product_items VALUES(79,25,34,3);
INSERT INTO product_items VALUES(80,26,27,23);
INSERT INTO product_items VALUES(81,26,29,23);
INSERT INTO product_items VALUES(82,26,33,23);
INSERT INTO product_items VALUES(83,27,31,15);
INSERT INTO product_items VALUES(84,27,33,15);
INSERT INTO product_items VALUES(85,27,34,15);
INSERT INTO product_items VALUES(86,28,34,3);
INSERT INTO product_items VALUES(87,29,29,1);
INSERT INTO product_items VALUES(88,29,31,1);
INSERT INTO product_items VALUES(89,30,31,20);
INSERT INTO product_items VALUES(90,30,33,20);
INSERT INTO product_items VALUES(91,31,29,30);
INSERT INTO product_items VALUES(92,31,31,30);
CREATE TABLE orders (
  id         INTEGER PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  order_date TEXT NOT NULL
);
INSERT INTO orders VALUES(1,3,'2026-04-02');
INSERT INTO orders VALUES(2,17,'2026-04-05');
INSERT INTO orders VALUES(3,7,'2026-04-08');
INSERT INTO orders VALUES(4,15,'2026-04-12');
INSERT INTO orders VALUES(5,12,'2026-04-18');
INSERT INTO orders VALUES(6,9,'2026-04-22');
INSERT INTO orders VALUES(7,14,'2026-04-25');
INSERT INTO orders VALUES(8,20,'2026-04-28');
INSERT INTO orders VALUES(9,5,'2026-05-05');
INSERT INTO orders VALUES(10,17,'2026-05-08');
CREATE TABLE order_items (
  id              INTEGER PRIMARY KEY,
  order_id        INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_item_id INTEGER NOT NULL REFERENCES product_items(id) ON DELETE RESTRICT,
  quantity        INTEGER NOT NULL CHECK (quantity > 0),
  unit_price      INTEGER NOT NULL CHECK (unit_price >= 0),
  UNIQUE (order_id, product_item_id)
);
INSERT INTO order_items VALUES(1,1,1,1,2190);
INSERT INTO order_items VALUES(2,1,20,1,2790);
INSERT INTO order_items VALUES(3,2,30,1,25000);
INSERT INTO order_items VALUES(4,2,39,1,7500);
INSERT INTO order_items VALUES(5,3,34,1,17000);
INSERT INTO order_items VALUES(6,3,57,1,8565);
INSERT INTO order_items VALUES(7,3,65,1,7795);
INSERT INTO order_items VALUES(8,4,50,1,7757);
INSERT INTO order_items VALUES(9,4,48,1,12340);
INSERT INTO order_items VALUES(10,4,44,1,7130);
INSERT INTO order_items VALUES(11,4,62,1,8765);
INSERT INTO order_items VALUES(12,4,32,1,15000);
INSERT INTO order_items VALUES(13,5,77,1,9567);
INSERT INTO order_items VALUES(14,5,87,1,21500);
INSERT INTO order_items VALUES(15,5,73,1,7890);
INSERT INTO order_items VALUES(16,6,80,1,24569);
INSERT INTO order_items VALUES(17,6,89,1,14567);
INSERT INTO order_items VALUES(18,6,91,1,15670);
INSERT INTO order_items VALUES(19,7,16,1,4290);
INSERT INTO order_items VALUES(20,7,2,2,2190);
INSERT INTO order_items VALUES(21,7,24,1,1690);
INSERT INTO order_items VALUES(22,8,86,1,25625);
INSERT INTO order_items VALUES(23,8,75,3,7890);
INSERT INTO order_items VALUES(24,8,70,2,6550);
INSERT INTO order_items VALUES(25,9,7,1,2490);
INSERT INTO order_items VALUES(26,9,14,2,3190);
INSERT INTO order_items VALUES(27,10,53,1,7550);
INSERT INTO order_items VALUES(28,10,43,1,7130);
INSERT INTO order_items VALUES(29,10,46,1,12340);
INSERT INTO order_items VALUES(30,10,61,2,8765);
COMMIT;
