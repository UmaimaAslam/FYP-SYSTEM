namespace FypManagementSystem.DTOs
{
    public class ProjectDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public int StudentId { get; set; }
        public string StudentName { get; set; } = string.Empty;
        public int? SupervisorId { get; set; }
        public string? SupervisorName { get; set; }
        public int? ClientId { get; set; }
        public string? ClientName { get; set; }
        public string? DocumentUrl { get; set; }
        public DateTime SubmittedAt { get; set; }
        public DateTime? ApprovedAt { get; set; }
        public DateTime? CompletedAt { get; set; }
    }

    public class CreateProjectDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public int? SupervisorId { get; set; }
        public int? ClientId { get; set; }
        public string? DocumentUrl { get; set; }
    }

    public class UpdateProjectDto
    {
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Status { get; set; }
        public int? SupervisorId { get; set; }
        public int? ClientId { get; set; }
        public string? DocumentUrl { get; set; }
    }
}
