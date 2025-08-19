using System.ComponentModel.DataAnnotations;

namespace TechCorpApi.Models
{

    public class LeaveRequest
    {


        public int Id { get; set; }


        [Required]
        public int UserId { get; set; }


        [Required]
        public string UserName { get; set; } = string.Empty;


        [Required]
        public string EmployeeName { get; set; } = string.Empty;


        [Required]
        public string LeaveType { get; set; } = string.Empty;


        [Required]
        public DateTime StartDate { get; set; }


        [Required]
        public DateTime EndDate { get; set; }


        public int Days { get; set; }


        [Required]
        public string Reason { get; set; } = string.Empty;


        public string Status { get; set; } = "Beklemede";


        public string? AdminComment { get; set; }


        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;



        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
