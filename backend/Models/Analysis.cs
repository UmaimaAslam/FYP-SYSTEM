using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FypManagementSystem.Models
{
    public class Analysis
    {
        [Key]
        public int Id { get; set; }

        [ForeignKey("Project")]
        public int ProjectId { get; set; }

        [Required]
        [MaxLength(100)]
        public string AnalysisType { get; set; } = string.Empty; // Plagiarism, Quality, Progress

        [Required]
        public string Results { get; set; } = string.Empty; // JSON or detailed text

        [Range(0, 100)]
        public decimal? Score { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation properties
        public Project Project { get; set; } = null!;
    }
}
