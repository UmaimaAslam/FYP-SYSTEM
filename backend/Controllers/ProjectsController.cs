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
    public class ProjectsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProjectsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProjectDto>>> GetProjects([FromQuery] string? status = null)
        {
            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var userRole = User.FindFirstValue(ClaimTypes.Role);

            var query = _context.Projects
                .Include(p => p.Student)
                .Include(p => p.Supervisor)
                .Include(p => p.Client)
                .AsQueryable();

            // Filter based on user role
            if (userRole == "Student")
            {
                query = query.Where(p => p.StudentId == userId);
            }
            else if (userRole == "Supervisor")
            {
                query = query.Where(p => p.SupervisorId == userId);
            }
            else if (userRole == "Client")
            {
                query = query.Where(p => p.ClientId == userId);
            }
            // Admin and Coordinator can see all projects - no filtering needed

            if (!string.IsNullOrEmpty(status))
            {
                query = query.Where(p => p.Status == status);
            }

            var projects = await query
                .Select(p => new ProjectDto
                {
                    Id = p.Id,
                    Title = p.Title,
                    Description = p.Description,
                    Status = p.Status,
                    StudentId = p.StudentId,
                    StudentName = p.Student.Name,
                    SupervisorId = p.SupervisorId,
                    SupervisorName = p.Supervisor != null ? p.Supervisor.Name : null,
                    ClientId = p.ClientId,
                    ClientName = p.Client != null ? p.Client.Name : null,
                    DocumentUrl = p.DocumentUrl,
                    SubmittedAt = p.SubmittedAt,
                    ApprovedAt = p.ApprovedAt,
                    CompletedAt = p.CompletedAt
                })
                .OrderByDescending(p => p.SubmittedAt)
                .ToListAsync();

            return Ok(projects);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProjectDto>> GetProject(int id)
        {
            var project = await _context.Projects
                .Include(p => p.Student)
                .Include(p => p.Supervisor)
                .Include(p => p.Client)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (project == null)
            {
                return NotFound();
            }

            var projectDto = new ProjectDto
            {
                Id = project.Id,
                Title = project.Title,
                Description = project.Description,
                Status = project.Status,
                StudentId = project.StudentId,
                StudentName = project.Student.Name,
                SupervisorId = project.SupervisorId,
                SupervisorName = project.Supervisor?.Name,
                ClientId = project.ClientId,
                ClientName = project.Client?.Name,
                DocumentUrl = project.DocumentUrl,
                SubmittedAt = project.SubmittedAt,
                ApprovedAt = project.ApprovedAt,
                CompletedAt = project.CompletedAt
            };

            return Ok(projectDto);
        }

        [HttpPost]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<ProjectDto>> CreateProject([FromBody] CreateProjectDto createProjectDto)
        {
            var studentId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var project = new Project
            {
                Title = createProjectDto.Title,
                Description = createProjectDto.Description,
                StudentId = studentId,
                SupervisorId = createProjectDto.SupervisorId,
                ClientId = createProjectDto.ClientId,
                DocumentUrl = createProjectDto.DocumentUrl,
                Status = "Pending",
                SubmittedAt = DateTime.UtcNow
            };

            _context.Projects.Add(project);
            await _context.SaveChangesAsync();

            // Create notification for supervisor if assigned
            if (project.SupervisorId.HasValue)
            {
                var notification = new Notification
                {
                    UserId = project.SupervisorId.Value,
                    Title = "New Project Submission",
                    Message = $"Student has submitted a new project: {project.Title}",
                    Type = "Info",
                    CreatedAt = DateTime.UtcNow
                };
                _context.Notifications.Add(notification);
                await _context.SaveChangesAsync();
            }

            return CreatedAtAction(nameof(GetProject), new { id = project.Id }, project);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProject(int id, [FromBody] UpdateProjectDto updateProjectDto)
        {
            var project = await _context.Projects.FindAsync(id);

            if (project == null)
            {
                return NotFound();
            }

            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var userRole = User.FindFirstValue(ClaimTypes.Role);

            // Only student who owns the project, admin, or coordinator can update
            if (project.StudentId != userId && userRole != "Admin" && userRole != "Coordinator")
            {
                return Forbid();
            }

            if (!string.IsNullOrEmpty(updateProjectDto.Title))
                project.Title = updateProjectDto.Title;

            if (!string.IsNullOrEmpty(updateProjectDto.Description))
                project.Description = updateProjectDto.Description;

            if (!string.IsNullOrEmpty(updateProjectDto.Status))
                project.Status = updateProjectDto.Status;

            if (updateProjectDto.SupervisorId.HasValue)
                project.SupervisorId = updateProjectDto.SupervisorId;

            if (updateProjectDto.ClientId.HasValue)
                project.ClientId = updateProjectDto.ClientId;

            if (!string.IsNullOrEmpty(updateProjectDto.DocumentUrl))
                project.DocumentUrl = updateProjectDto.DocumentUrl;

            project.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost("{id}/approve")]
        [Authorize(Roles = "Supervisor,Admin,Coordinator")]
        public async Task<IActionResult> ApproveProject(int id)
        {
            var project = await _context.Projects.FindAsync(id);

            if (project == null)
            {
                return NotFound();
            }

            project.Status = "Approved";
            project.ApprovedAt = DateTime.UtcNow;
            project.UpdatedAt = DateTime.UtcNow;

            // Create notification for student
            var notification = new Notification
            {
                UserId = project.StudentId,
                Title = "Project Approved",
                Message = $"Your project '{project.Title}' has been approved!",
                Type = "Success",
                CreatedAt = DateTime.UtcNow
            };
            _context.Notifications.Add(notification);

            await _context.SaveChangesAsync();

            return Ok(new { message = "Project approved successfully" });
        }

        [HttpPost("{id}/reject")]
        [Authorize(Roles = "Supervisor,Admin,Coordinator")]
        public async Task<IActionResult> RejectProject(int id, [FromBody] string reason)
        {
            var project = await _context.Projects.FindAsync(id);

            if (project == null)
            {
                return NotFound();
            }

            project.Status = "Rejected";
            project.UpdatedAt = DateTime.UtcNow;

            // Create notification for student
            var notification = new Notification
            {
                UserId = project.StudentId,
                Title = "Project Rejected",
                Message = $"Your project '{project.Title}' has been rejected. Reason: {reason}",
                Type = "Error",
                CreatedAt = DateTime.UtcNow
            };
            _context.Notifications.Add(notification);

            await _context.SaveChangesAsync();

            return Ok(new { message = "Project rejected" });
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteProject(int id)
        {
            var project = await _context.Projects.FindAsync(id);

            if (project == null)
            {
                return NotFound();
            }

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
