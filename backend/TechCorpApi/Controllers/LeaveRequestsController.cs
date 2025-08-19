using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TechCorpApi.Data;
using TechCorpApi.Models;
using Microsoft.AspNetCore.Authorization;
using TechCorpApi.Services;
using Hangfire;

namespace TechCorpApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Policy = "EmployeeAccess")]
    public class LeaveRequestsController : ControllerBase
    {
        private readonly TechCorpContext _context;
        private readonly INotificationService _notificationService;
        private readonly ILogger<LeaveRequestsController> _logger;

        public LeaveRequestsController(TechCorpContext context, INotificationService notificationService, ILogger<LeaveRequestsController> logger)
        {
            _context = context;
            _notificationService = notificationService;
            _logger = logger;
        }


        [HttpGet]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<ActionResult<IEnumerable<LeaveRequest>>> GetLeaveRequests()
        {
            return await _context.LeaveRequests.OrderByDescending(lr => lr.CreatedAt).ToListAsync();
        }


        [HttpGet("user/{userId}")]
        public async Task<ActionResult<IEnumerable<LeaveRequest>>> GetUserLeaveRequests(int userId)
        {
            return await _context.LeaveRequests
                .Where(lr => lr.UserId == userId)
                .OrderByDescending(lr => lr.CreatedAt)
                .ToListAsync();
        }

        [HttpGet("username/{username}")]
        public async Task<ActionResult<IEnumerable<LeaveRequest>>> GetUserLeaveRequestsByUsername(string username)
        {
            return await _context.LeaveRequests
                .Where(lr => lr.UserName == username)
                .OrderByDescending(lr => lr.CreatedAt)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<LeaveRequest>> GetLeaveRequest(int id)
        {
            var leaveRequest = await _context.LeaveRequests.FindAsync(id);

            if (leaveRequest == null)
            {
                return NotFound();
            }

            return leaveRequest;
        }

        [HttpPost]
        public async Task<ActionResult<LeaveRequest>> PostLeaveRequest(LeaveRequest leaveRequest)
        {

            if (leaveRequest.StartDate.Kind == DateTimeKind.Unspecified)
            {
                leaveRequest.StartDate = DateTime.SpecifyKind(leaveRequest.StartDate, DateTimeKind.Utc);
            }
            if (leaveRequest.EndDate.Kind == DateTimeKind.Unspecified)
            {
                leaveRequest.EndDate = DateTime.SpecifyKind(leaveRequest.EndDate, DateTimeKind.Utc);
            }


            leaveRequest.Days = (int)(leaveRequest.EndDate - leaveRequest.StartDate).TotalDays + 1;
            leaveRequest.CreatedAt = DateTime.UtcNow;
            leaveRequest.UpdatedAt = DateTime.UtcNow;
            leaveRequest.Status = "Beklemede";

            _context.LeaveRequests.Add(leaveRequest);
            await _context.SaveChangesAsync();


            BackgroundJob.Schedule(
                () => _notificationService.SendLeaveRequestNotificationToManagerAsync(
                    leaveRequest.Id,
                    leaveRequest.EmployeeName,
                    leaveRequest.LeaveType,
                    leaveRequest.StartDate,
                    leaveRequest.EndDate
                ),
                TimeSpan.FromSeconds(10)
            );

            return CreatedAtAction("GetLeaveRequest", new { id = leaveRequest.Id }, leaveRequest);
        }

        [HttpPut("{id}/approve")]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<IActionResult> ApproveLeaveRequest(int id, [FromBody] string? adminComment = null)
        {
            var leaveRequest = await _context.LeaveRequests.FindAsync(id);
            if (leaveRequest == null)
            {
                return NotFound();
            }


            leaveRequest.Status = "Onaylandı";
            leaveRequest.AdminComment = adminComment;
            leaveRequest.UpdatedAt = DateTime.UtcNow;


            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.Name == leaveRequest.EmployeeName);

            if (employee != null)
            {

                if (leaveRequest.StartDate.Date == DateTime.UtcNow.Date)
                {
                    employee.Status = "İzinli";
                    employee.UpdatedAt = DateTime.UtcNow;
                    Console.WriteLine($"Employee {employee.Name} status updated to İzinli");
                }
                else
                {
                    Console.WriteLine($"Employee {employee.Name} status will be updated to İzinli on {leaveRequest.StartDate:yyyy-MM-dd}");
                }
            }
            else
            {
                Console.WriteLine($"Employee not found: {leaveRequest.EmployeeName}");
            }

            try
            {
                await _context.SaveChangesAsync();


                BackgroundJob.Schedule(
                    () => _notificationService.SendLeaveResponseNotificationToEmployeeAsync(
                        $"{leaveRequest.UserName}@techcorp.com",
                        leaveRequest.EmployeeName,
                        true,
                        adminComment ?? ""
                    ),
                    TimeSpan.FromSeconds(10)
                );
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!LeaveRequestExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpPut("{id}/reject")]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<IActionResult> RejectLeaveRequest(int id, [FromBody] string? adminComment = null)
        {
            var leaveRequest = await _context.LeaveRequests.FindAsync(id);
            if (leaveRequest == null)
            {
                return NotFound();
            }


            leaveRequest.Status = "Reddedildi";
            leaveRequest.AdminComment = adminComment;
            leaveRequest.UpdatedAt = DateTime.UtcNow;


            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.Name == leaveRequest.EmployeeName);

            if (employee != null && employee.Status == "İzinli")
            {
                employee.Status = "Aktif";
                employee.UpdatedAt = DateTime.UtcNow;
            }

            try
            {
                await _context.SaveChangesAsync();


                BackgroundJob.Schedule(
                    () => _notificationService.SendLeaveResponseNotificationToEmployeeAsync(
                        $"{leaveRequest.UserName}@techcorp.com",
                        leaveRequest.EmployeeName,
                        false,
                        adminComment ?? ""
                    ),
                    TimeSpan.FromSeconds(10)
                );
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!LeaveRequestExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<IActionResult> DeleteLeaveRequest(int id)
        {
            var leaveRequest = await _context.LeaveRequests.FindAsync(id);
            if (leaveRequest == null)
            {
                return NotFound();
            }


            if (leaveRequest.Status == "Onaylandı")
            {
                var employee = await _context.Employees
                    .FirstOrDefaultAsync(e => e.Name == leaveRequest.EmployeeName);

                if (employee != null && employee.Status == "İzinli")
                {
                    employee.Status = "Aktif";
                    employee.UpdatedAt = DateTime.UtcNow;
                    Console.WriteLine($"Employee {employee.Name} status updated back to Aktif (leave request deleted)");
                }
            }

            _context.LeaveRequests.Remove(leaveRequest);
            await _context.SaveChangesAsync();

            return NoContent();
        }


        [HttpPut("check-expired")]
        [Authorize(Policy = "AdminOnly")]
        public async Task<IActionResult> CheckExpiredLeaves()
        {
            var today = DateTime.UtcNow.Date;


            var expiredLeaves = await _context.LeaveRequests
                .Where(lr => lr.Status == "Onaylandı" && lr.EndDate.Date < today)
                .ToListAsync();

            foreach (var leave in expiredLeaves)
            {

                var employee = await _context.Employees
                    .FirstOrDefaultAsync(e => e.Name == leave.EmployeeName);

                if (employee != null && employee.Status == "İzinli")
                {
                    employee.Status = "Aktif";
                    employee.UpdatedAt = DateTime.UtcNow;
                }
            }

            try
            {
                await _context.SaveChangesAsync();
                return Ok(new { message = $"{expiredLeaves.Count} çalışanın izin durumu güncellendi." });
            }
            catch (DbUpdateConcurrencyException)
            {
                return BadRequest("Güncelleme sırasında hata oluştu.");
            }
        }

        private bool LeaveRequestExists(int id)
        {
            return _context.LeaveRequests.Any(e => e.Id == id);
        }
    }
}
