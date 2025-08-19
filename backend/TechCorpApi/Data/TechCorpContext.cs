using Microsoft.EntityFrameworkCore;
using TechCorpApi.Models;

namespace TechCorpApi.Data
{

    public class TechCorpContext : DbContext
    {
        public TechCorpContext(DbContextOptions<TechCorpContext> options) : base(options)
        {
        }



        public DbSet<User> Users { get; set; }




        public DbSet<Employee> Employees { get; set; }



        public DbSet<LeaveRequest> LeaveRequests { get; set; }




        public DbSet<Notification> Notifications { get; set; }



        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);


            modelBuilder.Entity<User>(entity =>
            {

                entity.HasKey(e => e.Id);


                entity.HasIndex(e => e.Username).IsUnique();


                entity.Property(e => e.Username).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Password).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Role).IsRequired().HasMaxLength(50);
            });


            modelBuilder.Entity<Employee>(entity =>
            {

                entity.HasKey(e => e.Id);


                entity.Property(e => e.Id).ValueGeneratedNever();


                entity.HasIndex(e => e.Email).IsUnique();


                entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Position).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Department).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Phone).HasMaxLength(20);
                entity.Property(e => e.Avatar).HasMaxLength(10);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(20).HasDefaultValue("Aktif");
            });


            modelBuilder.Entity<LeaveRequest>(entity =>
            {

                entity.HasKey(e => e.Id);


                entity.Property(e => e.UserName).IsRequired().HasMaxLength(50);
                entity.Property(e => e.EmployeeName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.LeaveType).IsRequired().HasMaxLength(50);
                entity.Property(e => e.Reason).IsRequired().HasMaxLength(500);
                entity.Property(e => e.Status).IsRequired().HasMaxLength(20).HasDefaultValue("Beklemede");
                entity.Property(e => e.AdminComment).HasMaxLength(500);
            });


            modelBuilder.Entity<Notification>(entity =>
            {

                entity.HasKey(e => e.Id);


                entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Message).IsRequired().HasMaxLength(1000);
                entity.Property(e => e.Type).IsRequired().HasMaxLength(50);
                entity.Property(e => e.IsRead).IsRequired().HasDefaultValue(false);
                entity.Property(e => e.CreatedAt).IsRequired();


                entity.HasOne(e => e.User)
                    .WithMany()
                    .HasForeignKey(e => e.UserId)
                    .OnDelete(DeleteBehavior.Cascade);


                entity.HasOne(e => e.LeaveRequest)
                    .WithMany()
                    .HasForeignKey(e => e.LeaveRequestId)
                    .OnDelete(DeleteBehavior.SetNull);


                entity.HasIndex(e => e.UserId);
                entity.HasIndex(e => e.IsRead);
                entity.HasIndex(e => e.CreatedAt);
            });


            SeedData(modelBuilder);
        }



        private void SeedData(ModelBuilder modelBuilder)
        {

            modelBuilder.Entity<User>().HasData(

                new User
                {
                    Id = 1,
                    Username = "admin",
                    Password = "admin123",
                    Name = "Zeynep Arslan",
                    Role = "Yönetici",
                    CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, DateTimeKind.Utc)
                },

                new User
                {
                    Id = 2,
                    Username = "manager",
                    Password = "manager123",
                    Name = "Ayşe Demir",
                    Role = "Müdür",
                    CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, DateTimeKind.Utc)
                },

                new User
                {
                    Id = 3,
                    Username = "mehmet.kaya",
                    Password = "mehmet123",
                    Name = "Mehmet Kaya",
                    Role = "Çalışan",
                    CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc)
                },

                new User
                {
                    Id = 4,
                    Username = "ahmet.yilmaz",
                    Password = "ahmet123",
                    Name = "Ahmet Yılmaz",
                    Role = "Çalışan",
                    CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc)
                },

                new User
                {
                    Id = 5,
                    Username = "fatma.sahin",
                    Password = "fatma123",
                    Name = "Fatma Şahin",
                    Role = "Çalışan",
                    CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc)
                },

                new User
                {
                    Id = 6,
                    Username = "can.ozkan",
                    Password = "can123",
                    Name = "Can Özkan",
                    Role = "Çalışan",
                    CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc),
                    UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, DateTimeKind.Utc)
                }
            );


        }
    }
}
