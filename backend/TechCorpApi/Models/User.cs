using System.ComponentModel.DataAnnotations;

namespace TechCorpApi.Models
{

    public class User
    {


        public int Id { get; set; }



        [Required]
        [StringLength(50)]
        public string Username { get; set; } = string.Empty;



        [Required]
        [StringLength(100)]
        public string Password { get; set; } = string.Empty;



        [Required]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;



        [Required]
        [StringLength(50)]
        public string Role { get; set; } = string.Empty;



        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;



        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
