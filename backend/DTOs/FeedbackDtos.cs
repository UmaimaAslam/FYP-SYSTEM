namespace FypManagementSystem.DTOs
{
    public class FeedbackDto
    {
        public int Id { get; set; }
        public int ProjectId { get; set; }
        public string ProjectTitle { get; set; } = string.Empty;
        public int ReviewerId { get; set; }
        public string ReviewerName { get; set; } = string.Empty;
        public string Comments { get; set; } = string.Empty;
        public int? Rating { get; set; }
        public string Type { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }

    public class CreateFeedbackDto
    {
        public int ProjectId { get; set; }
        public string Comments { get; set; } = string.Empty;
        public int? Rating { get; set; }
        public string Type { get; set; } = "General";
    }
}
