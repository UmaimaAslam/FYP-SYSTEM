using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FypManagementSystem.Data;
using FypManagementSystem.Models;
using FypManagementSystem.DTOs;
using System.Security.Claims;

namespace FypManagementSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class FeedbackController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public FeedbackController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<FeedbackDto>>> GetFeedback([FromQuery] int? projectId = null)
        {
            var query = _context.Feedbacks
                .Include(f => f.Project)
                .Include(f => f.Reviewer)
                .AsQueryable();

            if (projectId.HasValue)
            {
                query = query.Where(f => f.ProjectId == projectId.Value);
            }

            var feedback = await query
                .Select(f => new FeedbackDto
                {
                    Id = f.Id,
                    ProjectId = f.ProjectId,
                    ProjectTitle = f.Project.Title,
                    ReviewerId = f.ReviewerId,
                    ReviewerName = f.Reviewer.Name,
                    Comments = f.Comments,
                    Rating = f.Rating,
                    Type = f.Type,
                    CreatedAt = f.CreatedAt
                })
                .OrderByDescending(f => f.CreatedAt)
                .ToListAsync();

            return Ok(feedback);
        }

        [HttpGet("project/{projectId}")]
        public async Task<ActionResult<IEnumerable<FeedbackDto>>> GetFeedbackByProject(int projectId)
        {
            var feedback = await _context.Feedbacks
                .Include(f => f.Project)
                .Include(f => f.Reviewer)
                .Where(f => f.ProjectId == projectId)
                .Select(f => new FeedbackDto
                {
                    Id = f.Id,
                    ProjectId = f.ProjectId,
                    ProjectTitle = f.Project.Title,
                    ReviewerId = f.ReviewerId,
                    ReviewerName = f.Reviewer.Name,
                    Comments = f.Comments,
                    Rating = f.Rating,
                    Type = f.Type,
                    CreatedAt = f.CreatedAt
                })
                .OrderByDescending(f => f.CreatedAt)
                .ToListAsync();

            return Ok(feedback);
        }

        [HttpPost]
        [Authorize(Roles = "Supervisor,Client,Admin")]
        public async Task<ActionResult<FeedbackDto>> CreateFeedback([FromBody] CreateFeedbackDto createFeedbackDto)
        {
            var reviewerId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var project = await _context.Projects.FindAsync(createFeedbackDto.ProjectId);
            if (project == null)
            {
                return NotFound("Project not found");
            }

            var feedback = new Feedback
            {
                ProjectId = createFeedbackDto.ProjectId,
                ReviewerId = reviewerId,
                Comments = createFeedbackDto.Comments,
                Rating = createFeedbackDto.Rating,
                Type = createFeedbackDto.Type,
                CreatedAt = DateTime.UtcNow
            };

            _context.Feedbacks.Add(feedback);

            // Create notification for student
            var notification = new Notification
            {
                UserId = project.StudentId,
                Title = "New Feedback Received",
                Message = $"You have received new feedback on your project: {project.Title}",
                Type = "Info",
                CreatedAt = DateTime.UtcNow
            };
            _context.Notifications.Add(notification);

            await _context.SaveChangesAsync();

            var feedbackDto = new FeedbackDto
            {
                Id = feedback.Id,
                ProjectId = feedback.ProjectId,
                ProjectTitle = project.Title,
                ReviewerId = feedback.ReviewerId,
                Comments = feedback.Comments,
                Rating = feedback.Rating,
                Type = feedback.Type,
                CreatedAt = feedback.CreatedAt
            };

            return CreatedAtAction(nameof(GetFeedback), new { id = feedback.Id }, feedbackDto);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteFeedback(int id)
        {
            var feedback = await _context.Feedbacks.FindAsync(id);

            if (feedback == null)
            {
                return NotFound();
            }

            _context.Feedbacks.Remove(feedback);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
