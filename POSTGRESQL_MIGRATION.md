# PostgreSQL'e Geçiş Talimatları

## 1. PostgreSQL Kurulumu

### Docker ile (Önerilen):
```bash
# Docker kurulumu sonrası
docker compose up -d
```

### Homebrew ile:
```bash
# Homebrew kurulumu sonrası
brew install postgresql@15
brew services start postgresql@15
```

### Manuel kurulum:
- PostgreSQL'i resmi sitesinden indirip kurun
- Veritabanı ve kullanıcı oluşturun

## 2. Veritabanı Oluşturma

```sql
-- PostgreSQL'e bağlandıktan sonra
CREATE DATABASE techcorp_db;
CREATE USER postgres WITH ENCRYPTED PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE techcorp_db TO postgres;
```

## 3. .NET Projesini Güncelleme

### appsettings.json:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=techcorp_db;Username=postgres;Password=password"
  }
}
```

### Program.cs:
```csharp
// SQLite yerine PostgreSQL kullan
builder.Services.AddDbContext<TechCorpContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));
```

## 4. Migration Oluşturma ve Uygulama

```bash
cd backend/TechCorpApi
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## 5. Veritabanı Bağlantısını Test Etme

```bash
# API'yi çalıştır
dotnet run --urls "http://localhost:5000"

# Başka bir terminalde test et
curl http://localhost:5000/api/employees
```

## Mevcut Durum

Şu anda proje SQLite ile çalışıyor ve tam fonksiyonel durumda. 
PostgreSQL'e geçiş yapmak istediğinizde yukarıdaki adımları takip edebilirsiniz.
