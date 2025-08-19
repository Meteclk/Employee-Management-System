
using System;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;
using TechCorpApi.Data;

#nullable disable

namespace TechCorpApi.Migrations
{
    [DbContext(typeof(TechCorpContext))]
    [Migration("20250813105134_AddEmployeeUsers")]
    partial class AddEmployeeUsers
    {

        protected override void BuildTargetModel(ModelBuilder modelBuilder)
        {
#pragma warning disable 612, 618
            modelBuilder
                .HasAnnotation("ProductVersion", "9.0.8")
                .HasAnnotation("Relational:MaxIdentifierLength", 63);

            NpgsqlModelBuilderExtensions.UseIdentityByDefaultColumns(modelBuilder);

            modelBuilder.Entity("TechCorpApi.Models.Employee", b =>
                {
                    b.Property<int>("Id")
                        .HasColumnType("integer");

                    b.Property<string>("Avatar")
                        .IsRequired()
                        .HasMaxLength(10)
                        .HasColumnType("character varying(10)");

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<string>("Department")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.Property<string>("Email")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<string>("Phone")
                        .IsRequired()
                        .HasMaxLength(20)
                        .HasColumnType("character varying(20)");

                    b.Property<string>("Position")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<string>("Status")
                        .IsRequired()
                        .ValueGeneratedOnAdd()
                        .HasMaxLength(20)
                        .HasColumnType("character varying(20)")
                        .HasDefaultValue("Aktif");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.HasKey("Id");

                    b.HasIndex("Email")
                        .IsUnique();

                    b.ToTable("Employees");

                    b.HasData(
                        new
                        {
                            Id = 1,
                            Avatar = "👨‍💻",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Yazılım",
                            Email = "ahmet@techcorp.com",
                            Name = "Ahmet Yılmaz",
                            Phone = "+90 532 123 45 67",
                            Position = "Frontend Developer",
                            Status = "Aktif",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        },
                        new
                        {
                            Id = 2,
                            Avatar = "👩‍🎨",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Tasarım",
                            Email = "ayse@techcorp.com",
                            Name = "Ayşe Demir",
                            Phone = "+90 532 234 56 78",
                            Position = "UI/UX Designer",
                            Status = "Aktif",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        },
                        new
                        {
                            Id = 3,
                            Avatar = "👨‍💼",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Yazılım",
                            Email = "mehmet@techcorp.com",
                            Name = "Mehmet Kaya",
                            Phone = "+90 532 345 67 89",
                            Position = "Backend Developer",
                            Status = "Aktif",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        },
                        new
                        {
                            Id = 4,
                            Avatar = "👩‍💼",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Pazarlama",
                            Email = "fatma@techcorp.com",
                            Name = "Fatma Şahin",
                            Phone = "+90 532 456 78 90",
                            Position = "Data Analyst",
                            Status = "Aktif",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        },
                        new
                        {
                            Id = 5,
                            Avatar = "👨‍🔧",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Yazılım",
                            Email = "can@techcorp.com",
                            Name = "Can Özkan",
                            Phone = "+90 532 567 89 01",
                            Position = "DevOps Engineer",
                            Status = "İzinli",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        },
                        new
                        {
                            Id = 6,
                            Avatar = "👩‍💻",
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Department = "Yönetim",
                            Email = "zeynep@techcorp.com",
                            Name = "Zeynep Arslan",
                            Phone = "+90 532 678 90 12",
                            Position = "Product Manager",
                            Status = "Aktif",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc)
                        });
                });

            modelBuilder.Entity("TechCorpApi.Models.LeaveRequest", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<string>("AdminComment")
                        .HasMaxLength(500)
                        .HasColumnType("character varying(500)");

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<int>("Days")
                        .HasColumnType("integer");

                    b.Property<string>("EmployeeName")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<DateTime>("EndDate")
                        .HasColumnType("timestamp without time zone");

                    b.Property<string>("LeaveType")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.Property<string>("Reason")
                        .IsRequired()
                        .HasMaxLength(500)
                        .HasColumnType("character varying(500)");

                    b.Property<DateTime>("StartDate")
                        .HasColumnType("timestamp without time zone");

                    b.Property<string>("Status")
                        .IsRequired()
                        .ValueGeneratedOnAdd()
                        .HasMaxLength(20)
                        .HasColumnType("character varying(20)")
                        .HasDefaultValue("Beklemede");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<int>("UserId")
                        .HasColumnType("integer");

                    b.Property<string>("UserName")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.HasKey("Id");

                    b.ToTable("LeaveRequests");
                });

            modelBuilder.Entity("TechCorpApi.Models.Notification", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<bool>("IsRead")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("boolean")
                        .HasDefaultValue(false);

                    b.Property<int?>("LeaveRequestId")
                        .HasColumnType("integer");

                    b.Property<string>("Message")
                        .IsRequired()
                        .HasMaxLength(1000)
                        .HasColumnType("character varying(1000)");

                    b.Property<string>("Title")
                        .IsRequired()
                        .HasMaxLength(200)
                        .HasColumnType("character varying(200)");

                    b.Property<string>("Type")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.Property<int>("UserId")
                        .HasColumnType("integer");

                    b.HasKey("Id");

                    b.HasIndex("CreatedAt");

                    b.HasIndex("IsRead");

                    b.HasIndex("LeaveRequestId");

                    b.HasIndex("UserId");

                    b.ToTable("Notifications");

                    b.HasData(
                        new
                        {
                            Id = 1,
                            CreatedAt = new DateTime(2025, 8, 13, 10, 0, 0, 0, DateTimeKind.Utc),
                            IsRead = false,
                            Message = "Ayşe Demir tarafından yıllık izin talebi gönderildi",
                            Title = "Yeni İzin Talebi",
                            Type = "leave_request",
                            UserId = 1
                        },
                        new
                        {
                            Id = 2,
                            CreatedAt = new DateTime(2025, 8, 13, 8, 0, 0, 0, DateTimeKind.Utc),
                            IsRead = true,
                            Message = "Mehmet Kaya'nın izin talebi başarıyla onaylandı",
                            Title = "İzin Talebi Onaylandı",
                            Type = "leave_approved",
                            UserId = 1
                        },
                        new
                        {
                            Id = 3,
                            CreatedAt = new DateTime(2025, 8, 13, 9, 0, 0, 0, DateTimeKind.Utc),
                            IsRead = false,
                            Message = "İzin süresi dolan çalışanlar kontrol edildi",
                            Title = "Sistem Hatırlatıcısı",
                            Type = "system",
                            UserId = 1
                        },
                        new
                        {
                            Id = 4,
                            CreatedAt = new DateTime(2025, 8, 13, 9, 30, 0, 0, DateTimeKind.Utc),
                            IsRead = false,
                            Message = "15-20 Ağustos tarihleri arasındaki yıllık izin talebiniz onaylandı",
                            Title = "İzin Talebiniz Onaylandı",
                            Type = "leave_approved",
                            UserId = 3
                        },
                        new
                        {
                            Id = 5,
                            CreatedAt = new DateTime(2025, 8, 12, 9, 0, 0, 0, DateTimeKind.Utc),
                            IsRead = true,
                            Message = "İzin dönüş tarihiniz yarın (21 Ağustos)",
                            Title = "Hatırlatma",
                            Type = "reminder",
                            UserId = 3
                        });
                });

            modelBuilder.Entity("TechCorpApi.Models.User", b =>
                {
                    b.Property<int>("Id")
                        .ValueGeneratedOnAdd()
                        .HasColumnType("integer");

                    NpgsqlPropertyBuilderExtensions.UseIdentityByDefaultColumn(b.Property<int>("Id"));

                    b.Property<DateTime>("CreatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<string>("Name")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<string>("Password")
                        .IsRequired()
                        .HasMaxLength(100)
                        .HasColumnType("character varying(100)");

                    b.Property<string>("Role")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.Property<DateTime>("UpdatedAt")
                        .HasColumnType("timestamp without time zone");

                    b.Property<string>("Username")
                        .IsRequired()
                        .HasMaxLength(50)
                        .HasColumnType("character varying(50)");

                    b.HasKey("Id");

                    b.HasIndex("Username")
                        .IsUnique();

                    b.ToTable("Users");

                    b.HasData(
                        new
                        {
                            Id = 1,
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Zeynep Arslan",
                            Password = "admin123",
                            Role = "Yönetici",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "admin"
                        },
                        new
                        {
                            Id = 2,
                            CreatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Ayşe Demir",
                            Password = "manager123",
                            Role = "Müdür",
                            UpdatedAt = new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "manager"
                        },
                        new
                        {
                            Id = 3,
                            CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Mehmet Kaya",
                            Password = "mehmet123",
                            Role = "Çalışan",
                            UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "mehmet.kaya"
                        },
                        new
                        {
                            Id = 4,
                            CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Ahmet Yılmaz",
                            Password = "ahmet123",
                            Role = "Çalışan",
                            UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "ahmet.yilmaz"
                        },
                        new
                        {
                            Id = 5,
                            CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Fatma Şahin",
                            Password = "fatma123",
                            Role = "Çalışan",
                            UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "fatma.sahin"
                        },
                        new
                        {
                            Id = 6,
                            CreatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Name = "Can Özkan",
                            Password = "can123",
                            Role = "Çalışan",
                            UpdatedAt = new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc),
                            Username = "can.ozkan"
                        });
                });

            modelBuilder.Entity("TechCorpApi.Models.Notification", b =>
                {
                    b.HasOne("TechCorpApi.Models.LeaveRequest", "LeaveRequest")
                        .WithMany()
                        .HasForeignKey("LeaveRequestId")
                        .OnDelete(DeleteBehavior.SetNull);

                    b.HasOne("TechCorpApi.Models.User", "User")
                        .WithMany()
                        .HasForeignKey("UserId")
                        .OnDelete(DeleteBehavior.Cascade)
                        .IsRequired();

                    b.Navigation("LeaveRequest");

                    b.Navigation("User");
                });
#pragma warning restore 612, 618
        }
    }
}
