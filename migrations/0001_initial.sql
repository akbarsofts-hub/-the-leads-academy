CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name TEXT NOT NULL,
  father_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  class_name TEXT NOT NULL,
  city TEXT DEFAULT '',
  message TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'New',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO settings(key,value) VALUES
('academy_name','The Leads Academy'),
('tagline','F-8 Islamabad'),
('address','F-8 Islamabad, Pakistan'),
('phone','0309-7153253'),
('whatsapp','0309-7153253'),
('email','akbarsofts@gmail.com'),
('facebook','https://www.facebook.com/theleadsacademyf8'),
('instagram','https://www.instagram.com/theleadsacadmeyf8islamabad?bqrl=MWthNHU5dGlxeGRicQ=='),
('tiktok','https://www.tiktok.com/@theleadsacademyf8?_r=1&_t=ZS-9CIDOdHgC6G'),
('youtube',''),
('logo_url','');

INSERT INTO courses(title,description,sort_order) VALUES
('Federal Board — Classes 9th to 12th','Board examination preparation and academic support.',1),
('IMAT Preparation 2027','Preparation programme for the 2027 intake.',2);
