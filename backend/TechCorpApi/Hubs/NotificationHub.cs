using Microsoft.AspNetCore.SignalR;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace TechCorpApi.Hubs
{


    [Authorize]
    public class NotificationHub : Hub
    {


        public override async Task OnConnectedAsync()
        {
            var username = Context.User?.FindFirst(ClaimTypes.Name)?.Value;

            if (!string.IsNullOrEmpty(username))
            {

                await Groups.AddToGroupAsync(Context.ConnectionId, $"user_{username}");

                Console.WriteLine($"SignalR Bağlantısı: {username} bağlandı (ConnectionId: {Context.ConnectionId})");
            }

            await base.OnConnectedAsync();
        }


        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            var username = Context.User?.FindFirst(ClaimTypes.Name)?.Value;

            if (!string.IsNullOrEmpty(username))
            {
                Console.WriteLine($"SignalR Bağlantısı Kesildi: {username} (ConnectionId: {Context.ConnectionId})");
            }

            await base.OnDisconnectedAsync(exception);
        }



        public async Task SendMessage(string message)
        {
            var username = Context.User?.FindFirst(ClaimTypes.Name)?.Value;

            if (message.ToLower() == "ping")
            {
                await Clients.Caller.SendAsync("ReceiveMessage", "pong");
            }

            Console.WriteLine($"📨 {username} mesaj gönderdi: {message}");
        }



        public async Task MarkAllNotificationsAsRead()
        {
            var username = Context.User?.FindFirst(ClaimTypes.Name)?.Value;

            if (!string.IsNullOrEmpty(username))
            {

                await Clients.Group($"user_{username}").SendAsync("AllNotificationsMarkedAsRead");

                Console.WriteLine($"{username} tüm bildirimleri okundu olarak işaretledi");
            }
        }
    }
}
