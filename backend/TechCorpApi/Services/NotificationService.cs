using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.SignalR;
using TechCorpApi.Data;
using TechCorpApi.Models;
using TechCorpApi.Hubs;

namespace TechCorpApi.Services
{


    public class NotificationService : INotificationService
    {
        private readonly TechCorpContext _context;
        private readonly ILogger<NotificationService> _logger;
        private readonly IHubContext<NotificationHub> _hubContext;

        public NotificationService(
            TechCorpContext context,
            ILogger<NotificationService> logger,
            IHubContext<NotificationHub> hubContext)
        {
            _context = context;
            _logger = logger;
            _hubContext = hubContext;
        }



        public async Task SendLeaveRequestNotificationToManagerAsync(int leaveRequestId, string employeeName, string leaveType, DateTime startDate, DateTime endDate)
        {
            try
            {
                _logger.LogInformation($"İzin talebi bildirimi başlatılıyor: LeaveRequestId={leaveRequestId}, Employee={employeeName}");
                _logger.LogInformation($"Başlangıç zamanı: {DateTime.UtcNow:HH:mm:ss}");


                _logger.LogInformation("Yöneticileri sorguluyor...");
                var managers = await _context.Users
                    .Where(u => u.Role == "Yönetici")
                    .ToListAsync();

                _logger.LogInformation($"Bulunan yönetici sayısı: {managers.Count}");
                foreach (var mgr in managers)
                {
                    _logger.LogInformation($" - {mgr.Username} ({mgr.Name}) - Role: {mgr.Role}");
                }

                if (!managers.Any())
                {
                    _logger.LogError("Sistemde yönetici bulunamadı!");
                    return;
                }


                foreach (var manager in managers)
                {
                    var notification = new Notification
                    {
                        Title = "Yeni İzin Talebi",
                        Message = $"{employeeName} tarafından {leaveType} izin talebi gönderildi ({startDate:dd/MM/yyyy} - {endDate:dd/MM/yyyy})",
                        Type = "leave_request",
                        UserId = manager.Id,
                        LeaveRequestId = leaveRequestId,
                        IsRead = false,
                        CreatedAt = DateTime.UtcNow
                    };

                    _context.Notifications.Add(notification);
                }

                await _context.SaveChangesAsync();


                _logger.LogInformation("SignalR bildirimleri gönderiliyor...");
                foreach (var manager in managers)
                {
                    _logger.LogInformation($"{manager.Username} kullanıcısına SignalR bildirimi gönderiliyor...");


                    if (manager.Role != "Yönetici")
                    {
                        _logger.LogWarning($"DİKKAT: SignalR bildirimi yöneticiden farklı bir role ({manager.Role}) sahip kullanıcıya gönderilmeye çalışılıyor: {manager.Username}");
                    }

                    var latestNotification = await _context.Notifications
                        .Where(n => n.UserId == manager.Id)
                        .OrderByDescending(n => n.CreatedAt)
                        .FirstOrDefaultAsync();

                    if (latestNotification != null)
                    {
                        var groupName = $"user_{manager.Username}";
                        _logger.LogInformation($"SignalR Group: {groupName}");

                        await _hubContext.Clients.Group(groupName)
                            .SendAsync("ReceiveNotification", new
                            {
                                id = latestNotification.Id,
                                title = "Yeni İzin Talebi",
                                message = $"{employeeName} tarafından {leaveType} izin talebi gönderildi",
                                type = "leave_request",
                                isRead = false,
                                createdAt = DateTime.UtcNow,
                                leaveRequestId = leaveRequestId,
                                targetUsername = manager.Username
                            });

                        _logger.LogInformation($"SignalR bildirimi gönderildi: {manager.Username}");
                    }
                    else
                    {
                        _logger.LogWarning($"{manager.Username} için bildirim bulunamadı!");
                    }
                }


                foreach (var manager in managers)
                {
                    var subject = $"Yeni İzin Talebi - {employeeName}";
                    var body = $@"
<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <style>
        body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
        .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
        .header {{ background: #495057; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }}
        .content {{ background: #f8f9fa; padding: 20px; border-radius: 0 0 8px 8px; }}
        .info-box {{ background: white; padding: 15px; margin: 15px 0; border-radius: 5px; border-left: 4px solid #495057; }}
        .button {{ background: #495057; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 10px 5px; }}
        .urgent {{ color: #dc3545; font-weight: bold; }}
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>🏢 TechCorp - İzin Yönetimi Sistemi</h2>
            <p>Yeni İzin Talebi Bildirimi</p>
        </div>
        <div class='content'>
            <p><span class='urgent'>⚠️ ACİL:</span> Yeni bir izin talebi onayınızı bekliyor!</p>
            
            <div class='info-box'>
                <h3>📋 İzin Talebi Detayları</h3>
                <p><strong>👤 Çalışan:</strong> {employeeName}</p>
                <p><strong>📅 İzin Türü:</strong> {leaveType}</p>
                <p><strong>🗓️ Başlangıç Tarihi:</strong> {startDate:dd/MM/yyyy}</p>
                <p><strong>🗓️ Bitiş Tarihi:</strong> {endDate:dd/MM/yyyy}</p>
                <p><strong>⏰ Süre:</strong> {(endDate - startDate).Days + 1} gün</p>
                <p><strong>📋 Talep ID:</strong> #{leaveRequestId}</p>
            </div>

            <div style='text-align: center; margin: 20px 0;'>
                <a href='http://localhost:3001/leave-management' class='button'>
                    ✅ İzin Yönetimi Paneline Git
                </a>
            </div>

            <div class='info-box'>
                <h4>⚡ Hızlı İşlemler</h4>
                <p>• Bu talebi incelemek için yukarıdaki butona tıklayın</p>
                <p>• Onay/Red işlemini gerçekleştirin</p>
                <p>• Gerekirse yorum ekleyin</p>
            </div>

            <hr>
            <p style='font-size: 12px; color: #666;'>
                📧 Bu email otomatik olarak gönderilmiştir.<br>
                🤖 TechCorp İnsan Kaynakları Sistemi<br>
                ⏰ Gönderim Zamanı: {DateTime.Now:dd/MM/yyyy HH:mm}
            </p>
        </div>
    </div>
</body>
</html>";

                    await SendEmailAsync($"{manager.Username}@techcorp.com", subject, body);
                    _logger.LogInformation($"Bildirim gönderildi: {manager.Username}@techcorp.com");
                }

                _logger.LogInformation($"İzin talebi bildirimi başarıyla tamamlandı. {managers.Count} yöneticiye gönderildi.");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"İzin talebi bildirimi gönderilirken hata oluştu: LeaveRequestId={leaveRequestId}");
                throw;
            }
        }



        public async Task SendLeaveResponseNotificationToEmployeeAsync(string employeeEmail, string employeeName, bool isApproved, string adminComment)
        {
            try
            {

                var user = await _context.Users.FirstOrDefaultAsync(u => u.Username + "@techcorp.com" == employeeEmail);

                if (user != null)
                {
                    var status = isApproved ? "onaylandı" : "reddedildi";
                    var notification = new Notification
                    {
                        Title = isApproved ? "İzin Talebiniz Onaylandı" : "İzin Talebiniz Reddedildi",
                        Message = $"İzin talebiniz {status}. " + (string.IsNullOrEmpty(adminComment) ? "" : $"Yönetici yorumu: {adminComment}"),
                        Type = isApproved ? "leave_approved" : "leave_rejected",
                        UserId = user.Id,
                        IsRead = false,
                        CreatedAt = DateTime.UtcNow
                    };

                    _context.Notifications.Add(notification);
                    await _context.SaveChangesAsync();


                    var notificationId = notification.Id;
                    await _hubContext.Clients.Group($"user_{user.Username}")
                        .SendAsync("ReceiveNotification", new
                        {
                            id = notificationId,
                            title = notification.Title,
                            message = notification.Message,
                            type = notification.Type,
                            isRead = false,
                            createdAt = notification.CreatedAt,
                            targetUsername = user.Username
                        });

                    _logger.LogInformation($" SignalR izin sonucu bildirimi gönderildi: {user.Username}");
                }

                var statusText = isApproved ? "ONAYLANDI ✅" : "REDDEDİLDİ ❌";
                var statusColor = isApproved ? "#28a745" : "#dc3545";
                var subject = $"🔔 İzin Talebiniz {statusText} - TechCorp";

                var body = $@"
<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <style>
        body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
        .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
        .header {{ background: {statusColor}; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }}
        .content {{ background: #f8f9fa; padding: 20px; border-radius: 0 0 8px 8px; }}
        .status-box {{ background: white; padding: 15px; margin: 15px 0; border-radius: 5px; border-left: 4px solid {statusColor}; }}
        .button {{ background: {statusColor}; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 10px 5px; }}
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>🏢 TechCorp - İzin Yönetimi Sistemi</h2>
            <p>İzin Talebi Sonucu</p>
        </div>
        <div class='content'>
            <p>Merhaba {employeeName},</p>
            <p>İzin talebiniz değerlendirildi.</p>
            
            <div class='status-box'>
                <h3 style='color: {statusColor};'>📋 Talep Sonucu: {statusText}</h3>
                {(string.IsNullOrEmpty(adminComment) ? "" : $"<p><strong>💬 Yönetici Yorumu:</strong> {adminComment}</p>")}
            </div>

            <div style='text-align: center; margin: 20px 0;'>
                <a href='http://localhost:3001/leave-request' class='button'>
                    📋 İzin Durumunu Görüntüle
                </a>
            </div>

            <hr>
            <p style='font-size: 12px; color: #666;'>
                📧 Bu email otomatik olarak gönderilmiştir.<br>
                🤖 TechCorp İnsan Kaynakları Sistemi<br>
                ⏰ Gönderim Zamanı: {DateTime.Now:dd/MM/yyyy HH:mm}
            </p>
        </div>
    </div>
</body>
</html>";

                await SendEmailAsync(employeeEmail, subject, body);
                _logger.LogInformation($"İzin sonucu bildirimi gönderildi: {employeeEmail}");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"İzin sonucu bildirimi gönderilirken hata oluştu: {employeeEmail}");
                throw;
            }
        }




        public async Task SendEmailAsync(string to, string subject, string body)
        {
            try
            {
                // TODO: Gerçek SMTP implementasyonu burada olacak


                _logger.LogInformation($"EMAIL SIMÜLASYONU");
                _logger.LogInformation($"To: {to}");
                _logger.LogInformation($"Subject: {subject}");
                _logger.LogInformation($"Body Length: {body.Length} characters");

                await Task.Delay(100);

                _logger.LogInformation($"Email başarıyla gönderildi (simülasyon): {to}");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, $"Email gönderilirken hata oluştu: {to}");
                throw;
            }
        }
    }
}
