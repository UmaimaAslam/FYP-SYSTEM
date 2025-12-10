using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FypManagementSystem.Models
{
    public class Feedback
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey("Project")]
        public int ProjectId { get; set; }

        [ForeignKey("Reviewer")]
        public int ReviewerId { get; set; }

        [Required]
        public string Comments { get; set; } = string.Empty;

        [Range(0, 100)]
        public int? Rating { get; set; }

        [MaxLength(50)]
        public string Type { get; set; } = "General"; // General, Review, Evaluation

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? UpdatedAt { get; set; }

        // Navigation properties
        public Project Project { get; set; } = null!;
        public User Reviewer { get; set; } = null!;
    }
}
