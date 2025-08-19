using System.ComponentModel.DataAnnotations;

namespace TechCorpApi.Models
{


    public class Employee
    {

        public int Id { get; set; }



        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;


        [Required]
        [StringLength(100)]
        public string Position { get; set; } = string.Empty;


        [Required]
        [StringLength(50)]
        public string Department { get; set; } = string.Empty;


        [Required]
        [EmailAddress]
        [StringLength(100)]
        public string Email { get; set; } = string.Empty;



        [StringLength(20)]
        public string Phone { get; set; } = string.Empty;



        [StringLength(10)]
        public string Avatar { get; set; } = string.Empty;



        [Required]
        [StringLength(20)]
        public string Status { get; set; } = "Aktif";


        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;



        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
