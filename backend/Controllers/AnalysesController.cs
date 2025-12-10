using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FypManagementSystem.Data;
using FypManagementSystem.Models;

namespace FypManagementSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AnalysesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AnalysesController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Analysis>>> GetAnalyses([FromQuery] int? projectId = null)
        {
            var query = _context.Analyses.AsQueryable();

            if (projectId.HasValue)
            {
                query = query.Where(a => a.ProjectId == projectId.Value);
            }

            var analyses = await query
                .OrderByDescending(a => a.CreatedAt)
                .ToListAsync();

            return Ok(analyses);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Analysis>> GetAnalysis(int id)
        {
            var analysis = await _context.Analyses.FindAsync(id);

            if (analysis == null)
            {
                return NotFound();
            }

            return Ok(analysis);
        }

        [HttpPost]
        [Authorize(Roles = "Supervisor,Admin")]
        public async Task<ActionResult<Analysis>> CreateAnalysis([FromBody] Analysis analysis)
        {
            analysis.CreatedAt = DateTime.UtcNow;
            _context.Analyses.Add(analysis);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetAnalysis), new { id = analysis.Id }, analysis);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteAnalysis(int id)
        {
            var analysis = await _context.Analyses.FindAsync(id);

            if (analysis == null)
            {
                return NotFound();
            }

            _context.Analyses.Remove(analysis);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
