using Microsoft.EntityFrameworkCore;
using FypManagementSystem.Models;

namespace FypManagementSystem.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Project> Projects { get; set; }
        public DbSet<Feedback> Feedbacks { get; set; }
        public DbSet<Analysis> Analyses { get; set; }
        public DbSet<Notification> Notifications { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User entity configuration
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasIndex(e => e.Email).IsUnique();
                entity.HasIndex(e => e.StudentId);
            });

            // Project entity configuration
            modelBuilder.Entity<Project>(entity =>
            {
                entity.HasOne(p => p.Student)
                    .WithMany(u => u.Projects)
                    .HasForeignKey(p => p.StudentId)
                    .OnDelete(DeleteBehavior.Restrict);

                entity.HasOne(p => p.Supervisor)
                    .WithMany(u => u.SupervisedProjects)
                    .HasForeignKey(p => p.SupervisorId)
                    .OnDelete(DeleteBehavior.NoAction);

                entity.HasOne(p => p.Client)
                    .WithMany(u => u.ClientProjects)
                    .HasForeignKey(p => p.ClientId)
                    .OnDelete(DeleteBehavior.NoAction);

                entity.HasIndex(p => p.Status);
                entity.HasIndex(p => p.StudentId);
            });

            // Feedback entity configuration
            modelBuilder.Entity<Feedback>(entity =>
            {
                entity.HasOne(f => f.Project)
                    .WithMany(p => p.Feedbacks)
                    .HasForeignKey(f => f.ProjectId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(f => f.Reviewer)
                    .WithMany(u => u.FeedbackGiven)
                    .HasForeignKey(f => f.ReviewerId)
                    .OnDelete(DeleteBehavior.Restrict);

                entity.HasIndex(f => f.ProjectId);
            });

            // Analysis entity configuration
            modelBuilder.Entity<Analysis>(entity =>
            {
                entity.HasOne(a => a.Project)
                    .WithMany(p => p.Analyses)
                    .HasForeignKey(a => a.ProjectId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.Property(a => a.Score)
                    .HasPrecision(5, 2);

                entity.HasIndex(a => a.ProjectId);
            });

            // Notification entity configuration
            modelBuilder.Entity<Notification>(entity =>
            {
                entity.HasOne(n => n.User)
                    .WithMany(u => u.Notifications)
                    .HasForeignKey(n => n.UserId)
                    .OnDelete(DeleteBehavior.Cascade);

                entity.HasIndex(n => n.UserId);
                entity.HasIndex(n => n.IsRead);
            });
        }
    }
}
