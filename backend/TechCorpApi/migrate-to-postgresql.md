# PostgreSQL Migration Rehberi

## 1. PostgreSQL Kurulumu

### macOS için (Homebrew ile):
```bash
# Homebrew kur (eğer yoksa)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# PostgreSQL kur
brew install postgresql@15
brew services start postgresql@15

# Veritabanı oluştur
createdb techcorp_db
```

### Docker ile:
```bash
# Docker Compose ile PostgreSQL başlat
cd /Users/metehancelik/Desktop/projem
docker-compose up -d
```

## 2. Backend'i PostgreSQL'e geçir

### Adım 1: appsettings.json'da PostgreSQL'i aktif et
```json
{
  "UsePostgreSQL": true
}
```

### Adım 2: Migration oluştur ve çalıştır
```bash
cd backend/TechCorpApi

# Mevcut migration'ları sil (SQLite için olanlar)
rm -rf Migrations/

# PostgreSQL için yeni migration oluştur
dotnet ef migrations add InitialPostgreSQL

# Veritabanını oluştur ve migration'ları uygula
dotnet ef database update
```

### Adım 3: Test verileri ekle
```bash
# Uygulama başlatıldığında otomatik seed data eklenir
dotnet run
```

## 3. Mevcut SQLite verilerini PostgreSQL'e taşı

```bash
# SQLite'dan veriyi dışa aktar
sqlite3 techcorp.db ".dump" > techcorp_backup.sql

# SQL dosyasını PostgreSQL uyumlu hale getir ve içe aktar
# (Bu adım manuel düzenleme gerektirebilir)
```

## 4. Geri dönüş (SQLite'a)

```json
{
  "UsePostgreSQL": false
}
```

## 5. Veritabanı bağlantısını test et

```bash
# PostgreSQL'e bağlan
psql -h localhost -U postgres -d techcorp_db

# Tabloları listele
\dt

# Kullanıcıları görüntüle
SELECT * FROM "Users";

# Çalışanları görüntüle
SELECT * FROM "Employees";
```
