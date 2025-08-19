using Microsoft.EntityFrameworkCore;
using TechCorpApi.Data;
using TechCorpApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Hangfire;
using Hangfire.PostgreSql;


var builder = WebApplication.CreateBuilder(args);



builder.Services.AddControllers();


builder.Services.AddScoped<IJwtService, JwtService>();


builder.Services.AddScoped<INotificationService, NotificationService>();


var jwtSecret = builder.Configuration["Jwt:Secret"] ?? "TechCorp_Super_Secret_Key_2025_@#$%^&*()_Very_Long_And_Secure";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "TechCorpApi";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "TechCorpClient";

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtIssuer,
        ValidAudience = jwtAudience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret)),
        ClockSkew = TimeSpan.Zero
    };


    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            var accessToken = context.Request.Query["access_token"];
            var path = context.HttpContext.Request.Path;
            if (!string.IsNullOrEmpty(accessToken) && path.StartsWithSegments("/notificationHub"))
            {
                context.Token = accessToken;
            }
            return Task.CompletedTask;
        }
    };
});


builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy => policy.RequireRole("Yönetici"));
    options.AddPolicy("ManagerOnly", policy => policy.RequireRole("Yönetici", "Müdür"));
    options.AddPolicy("EmployeeAccess", policy => policy.RequireRole("Yönetici", "Müdür", "Çalışan"));
});


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {

            policy.WithOrigins("http://localhost:3000", "http://localhost:3001")
                .AllowAnyHeader()
                .AllowAnyMethod()
                .AllowCredentials();
        });
});




builder.Services.AddDbContext<TechCorpContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("PostgreSQLConnection"),
        o => o.UseQuerySplittingBehavior(QuerySplittingBehavior.SplitQuery)));

Console.WriteLine("PostgreSQL veritabanı kullanılıyor...");


AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);




builder.Services.AddHangfire(config =>
{
    config.SetDataCompatibilityLevel(CompatibilityLevel.Version_170)
        .UseSimpleAssemblyNameTypeSerializer()
        .UseRecommendedSerializerSettings()
        .UsePostgreSqlStorage(c => c.UseNpgsqlConnection(builder.Configuration.GetConnectionString("PostgreSQLConnection")));
});


builder.Services.AddHangfireServer(options =>
{
    options.WorkerCount = 2;
});

Console.WriteLine("Hangfire arka plan görev sistemi yapılandırıldı...");


builder.Services.AddOpenApi();



builder.Services.AddSignalR();

Console.WriteLine("SignalR anlık bildirim sistemi yapılandırıldı...");


var app = builder.Build();



app.MapOpenApi();



if (app.Environment.IsDevelopment())
{
    app.UseHangfireDashboard("/hangfire", new DashboardOptions
    {
        Authorization = new[] { new HangfireAuthorizationFilter() },
        DisplayStorageConnectionString = false
    });
}


app.UseCors("AllowReactApp");


app.UseHttpsRedirection();


app.UseAuthentication();


app.UseAuthorization();


app.MapControllers();


app.MapHub<TechCorpApi.Hubs.NotificationHub>("/notificationHub");



using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<TechCorpContext>();
    try
    {

        context.Database.Migrate();
        Console.WriteLine("Veritabanı migration'ları başarıyla uygulandı.");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Veritabanı oluşturma hatası: {ex.Message}");
        Console.WriteLine("Uygulama veritabanı bağlantısı olmadan çalışmaya devam ediyor...");
    }
}


Console.WriteLine("TechCorp API başlatılıyor...");
Console.WriteLine($"Ortam: {app.Environment.EnvironmentName}");
Console.WriteLine("Veritabanı: PostgreSQL");
Console.WriteLine("API endpoints hazır - Frontend bağlantısı bekleniyor...");


app.Run();

