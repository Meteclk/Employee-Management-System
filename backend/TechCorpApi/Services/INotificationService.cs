namespace TechCorpApi.Services
{


    public interface INotificationService
    {


        Task SendLeaveRequestNotificationToManagerAsync(int leaveRequestId, string employeeName, string leaveType, DateTime startDate, DateTime endDate);



        Task SendLeaveResponseNotificationToEmployeeAsync(string employeeEmail, string employeeName, bool isApproved, string adminComment);



        Task SendEmailAsync(string to, string subject, string body);
    }
}
