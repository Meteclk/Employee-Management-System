-- TechCorp Çalışan Yönetim Sistemi - PostgreSQL Veritabanı Şeması
-- Tarih: 2025-08-07
-- Kullanıcılar Tablosu (Giriş yapan kullanıcılar - admin ve çalışanlar)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    -- Hash'lenmiş şifre
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('Yönetici', 'Çalışan')),
    email VARCHAR(100) UNIQUE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Çalışanlar Tablosu (Detaylı çalışan bilgileri)
CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE
    SET NULL,
        -- Kullanıcı hesabı varsa bağlantı
        name VARCHAR(100) NOT NULL,
        position VARCHAR(100) NOT NULL,
        department VARCHAR(50) NOT NULL,
        email VARCHAR(100) UNIQUE,
        phone VARCHAR(20),
        avatar VARCHAR(10) DEFAULT '👨‍💻',
        status VARCHAR(20) DEFAULT 'Aktif' CHECK (status IN ('Aktif', 'İzinli', 'Pasif')),
        hire_date DATE DEFAULT CURRENT_DATE,
        salary DECIMAL(10, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- İzin Talepleri Tablosu
CREATE TABLE IF NOT EXISTS leave_requests (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    employee_name VARCHAR(100) NOT NULL,
    leave_type VARCHAR(50) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    days INTEGER NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'Beklemede' CHECK (
        status IN ('Beklemede', 'Onaylandı', 'Reddedildi')
    ),
    admin_comment TEXT,
    approved_by INTEGER REFERENCES users(id) ON DELETE
    SET NULL,
        approved_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Oturum Tablosu
CREATE TABLE IF NOT EXISTS sessions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    token VARCHAR(255) NOT NULL UNIQUE,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Departmanlar Tablosu
CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description TEXT,
    manager_id INTEGER REFERENCES employees(id) ON DELETE
    SET NULL,
        budget DECIMAL(15, 2),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Mali İşlemler Tablosu (Muhasebe modülü için)
CREATE TABLE IF NOT EXISTS financial_transactions (
    id SERIAL PRIMARY KEY,
    type VARCHAR(20) NOT NULL CHECK (type IN ('Gelir', 'Gider')),
    category VARCHAR(50) NOT NULL,
    -- 'Maaş', 'Kira', 'Satış' vs.
    amount DECIMAL(15, 2) NOT NULL,
    description TEXT,
    transaction_date DATE DEFAULT CURRENT_DATE,
    department_id INTEGER REFERENCES departments(id) ON DELETE
    SET NULL,
        created_by INTEGER REFERENCES users(id) ON DELETE
    SET NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- İndeksler (Performans optimizasyonu için)
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);
CREATE INDEX IF NOT EXISTS idx_leave_requests_user_id ON leave_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_leave_requests_status ON leave_requests(status);
CREATE INDEX IF NOT EXISTS idx_leave_requests_dates ON leave_requests(start_date, end_date);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_financial_type_date ON financial_transactions(type, transaction_date);
-- Tetikleyiciler (Otomatik güncelleme zamanları)
CREATE OR REPLACE FUNCTION update_updated_at_column() RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = CURRENT_TIMESTAMP;
RETURN NEW;
END;
$$ language 'plpgsql';
CREATE TRIGGER update_users_updated_at BEFORE
UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_employees_updated_at BEFORE
UPDATE ON employees FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_leave_requests_updated_at BEFORE
UPDATE ON leave_requests FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
-- Başlangıç Verileri
-- Varsayılan departmanları ekle
INSERT INTO departments (name, description, budget)
VALUES (
        'Yazılım',
        'Yazılım geliştirme departmanı',
        500000.00
    ),
    ('Tasarım', 'UI/UX tasarım departmanı', 200000.00),
    (
        'Pazarlama',
        'Pazarlama ve satış departmanı',
        300000.00
    ),
    ('Yönetim', 'Üst yönetim departmanı', 400000.00),
    ('İnsan Kaynakları', 'İK departmanı', 150000.00),
    ('Satış', 'Satış departmanı', 250000.00) ON CONFLICT (name) DO NOTHING;
-- Varsayılan admin kullanıcısı (şifre: admin123)
INSERT INTO users (username, password, name, role, email)
VALUES (
        'admin',
        '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'Sistem Yöneticisi',
        'Yönetici',
        'admin@techcorp.com'
    ),
    (
        'employee1',
        '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
        'Ahmet Yılmaz',
        'Çalışan',
        'ahmet@techcorp.com'
    ) ON CONFLICT (username) DO NOTHING;
-- Örnek çalışanlar
INSERT INTO employees (
        user_id,
        name,
        position,
        department,
        email,
        phone,
        avatar,
        salary
    )
VALUES (
        1,
        'Sistem Yöneticisi',
        'Genel Müdür',
        'Yönetim',
        'admin@techcorp.com',
        '+90 212 555 00 01',
        '👨‍💼',
        25000.00
    ),
    (
        2,
        'Ahmet Yılmaz',
        'Frontend Developer',
        'Yazılım',
        'ahmet@techcorp.com',
        '+90 532 123 45 67',
        '👨‍💻',
        15000.00
    ),
    (
        NULL,
        'Ayşe Kaya',
        'UI/UX Designer',
        'Tasarım',
        'ayse@techcorp.com',
        '+90 532 234 56 78',
        '👩‍🎨',
        12000.00
    ),
    (
        NULL,
        'Mehmet Demir',
        'Backend Developer',
        'Yazılım',
        'mehmet@techcorp.com',
        '+90 532 345 67 89',
        '👨‍💻',
        16000.00
    ),
    (
        NULL,
        'Fatma Öz',
        'Pazarlama Uzmanı',
        'Pazarlama',
        'fatma@techcorp.com',
        '+90 532 456 78 90',
        '👩‍🎯',
        11000.00
    ),
    (
        NULL,
        'Ali Yıldız',
        'DevOps Engineer',
        'Yazılım',
        'ali@techcorp.com',
        '+90 532 567 89 01',
        '👨‍🔧',
        17000.00
    ) ON CONFLICT (email) DO NOTHING;
-- Örnek mali işlemler (Muhasebe modülü için)
INSERT INTO financial_transactions (
        type,
        category,
        amount,
        description,
        transaction_date,
        department_id
    )
VALUES (
        'Gelir',
        'Satış Gelirleri',
        2200000.00,
        'Mart ayı satış gelirleri',
        '2025-03-31',
        NULL
    ),
    (
        'Gelir',
        'Hizmet Gelirleri',
        250000.00,
        'Danışmanlık hizmetleri',
        '2025-03-31',
        NULL
    ),
    (
        'Gelir',
        'Diğer Gelirler',
        45000.00,
        'Çeşitli gelirler',
        '2025-03-31',
        NULL
    ),
    (
        'Gider',
        'Personel Maaşları',
        420000.00,
        'Mart ayı maaşları',
        '2025-03-31',
        NULL
    ),
    (
        'Gider',
        'Kira Giderleri',
        85000.00,
        'Ofis kirası',
        '2025-03-01',
        NULL
    ),
    (
        'Gider',
        'Elektrik & Su',
        25000.00,
        'Faturalar',
        '2025-03-15',
        NULL
    ),
    (
        'Gider',
        'İnternet & Telefon',
        12000.00,
        'İletişim giderleri',
        '2025-03-01',
        NULL
    ),
    (
        'Gider',
        'Malzeme Giderleri',
        180000.00,
        'Proje malzemeleri',
        '2025-03-20',
        1
    ),
    (
        'Gider',
        'Pazarlama Giderleri',
        65000.00,
        'Reklam ve tanıtım',
        '2025-03-25',
        3
    ) ON CONFLICT DO NOTHING;