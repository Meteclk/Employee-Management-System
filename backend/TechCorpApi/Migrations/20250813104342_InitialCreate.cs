using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 

namespace TechCorpApi.Migrations
{

    public partial class InitialCreate : Migration
    {

        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Employees",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Position = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Department = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Email = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Phone = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Avatar = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    Status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false, defaultValue: "Aktif"),
                    CreatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employees", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "LeaveRequests",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    UserId = table.Column<int>(type: "integer", nullable: false),
                    UserName = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    EmployeeName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    LeaveType = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    StartDate = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    EndDate = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    Days = table.Column<int>(type: "integer", nullable: false),
                    Reason = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: false),
                    Status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false, defaultValue: "Beklemede"),
                    AdminComment = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LeaveRequests", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Username = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    Password = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Name = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
                    Role = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Notifications",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Title = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Message = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: false),
                    Type = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    IsRead = table.Column<bool>(type: "boolean", nullable: false, defaultValue: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    UserId = table.Column<int>(type: "integer", nullable: false),
                    LeaveRequestId = table.Column<int>(type: "integer", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Notifications", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Notifications_LeaveRequests_LeaveRequestId",
                        column: x => x.LeaveRequestId,
                        principalTable: "LeaveRequests",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                    table.ForeignKey(
                        name: "FK_Notifications_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Employees",
                columns: new[] { "Id", "Avatar", "CreatedAt", "Department", "Email", "Name", "Phone", "Position", "Status", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, "👨‍💻", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Yazılım", "ahmet@techcorp.com", "Ahmet Yılmaz", "+90 532 123 45 67", "Frontend Developer", "Aktif", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) },
                    { 2, "👩‍🎨", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Tasarım", "ayse@techcorp.com", "Ayşe Demir", "+90 532 234 56 78", "UI/UX Designer", "Aktif", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) },
                    { 3, "👨‍💼", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Yazılım", "mehmet@techcorp.com", "Mehmet Kaya", "+90 532 345 67 89", "Backend Developer", "Aktif", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) },
                    { 4, "👩‍💼", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Pazarlama", "fatma@techcorp.com", "Fatma Şahin", "+90 532 456 78 90", "Data Analyst", "Aktif", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) },
                    { 5, "👨‍🔧", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Yazılım", "can@techcorp.com", "Can Özkan", "+90 532 567 89 01", "DevOps Engineer", "İzinli", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) },
                    { 6, "👩‍💻", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Yönetim", "zeynep@techcorp.com", "Zeynep Arslan", "+90 532 678 90 12", "Product Manager", "Aktif", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc) }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Name", "Password", "Role", "UpdatedAt", "Username" },
                values: new object[,]
                {
                    { 1, new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Zeynep Arslan", "admin123", "Yönetici", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "admin" },
                    { 2, new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "Ayşe Demir", "manager123", "Müdür", new DateTime(2025, 8, 5, 12, 30, 1, 0, DateTimeKind.Utc), "manager" },
                    { 3, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Mehmet Kaya", "mehmet123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "mehmet.kaya" },
                    { 4, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Aydın Yılmaz", "aydin123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "aydin.yilmaz" },
                    { 5, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Emre Toprak", "emre123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "emre.toprak" }
                });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[] { 1, new DateTime(2025, 8, 13, 10, 0, 0, 0, DateTimeKind.Utc), null, "Ayşe Demir tarafından yıllık izin talebi gönderildi", "Yeni İzin Talebi", "leave_request", 1 });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "IsRead", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[] { 2, new DateTime(2025, 8, 13, 8, 0, 0, 0, DateTimeKind.Utc), true, null, "Mehmet Kaya'nın izin talebi başarıyla onaylandı", "İzin Talebi Onaylandı", "leave_approved", 1 });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[,]
                {
                    { 3, new DateTime(2025, 8, 13, 9, 0, 0, 0, DateTimeKind.Utc), null, "İzin süresi dolan çalışanlar kontrol edildi", "Sistem Hatırlatıcısı", "system", 1 },
                    { 4, new DateTime(2025, 8, 13, 9, 30, 0, 0, DateTimeKind.Utc), null, "15-20 Ağustos tarihleri arasındaki yıllık izin talebiniz onaylandı", "İzin Talebiniz Onaylandı", "leave_approved", 3 }
                });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "IsRead", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[] { 5, new DateTime(2025, 8, 12, 9, 0, 0, 0, DateTimeKind.Utc), true, null, "İzin dönüş tarihiniz yarın (21 Ağustos)", "Hatırlatma", "reminder", 3 });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[] { 6, new DateTime(2025, 8, 13, 9, 15, 0, 0, DateTimeKind.Utc), null, "10-15 Ağustos tarihleri arasındaki yıllık izin talebiniz onaylandı", "İzin Talebiniz Onaylandı", "leave_approved", 4 });

            migrationBuilder.CreateIndex(
                name: "IX_Employees_Email",
                table: "Employees",
                column: "Email",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Notifications_CreatedAt",
                table: "Notifications",
                column: "CreatedAt");

            migrationBuilder.CreateIndex(
                name: "IX_Notifications_IsRead",
                table: "Notifications",
                column: "IsRead");

            migrationBuilder.CreateIndex(
                name: "IX_Notifications_LeaveRequestId",
                table: "Notifications",
                column: "LeaveRequestId");

            migrationBuilder.CreateIndex(
                name: "IX_Notifications_UserId",
                table: "Notifications",
                column: "UserId");

            migrationBuilder.CreateIndex(
                name: "IX_Users_Username",
                table: "Users",
                column: "Username",
                unique: true);
        }


        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Employees");

            migrationBuilder.DropTable(
                name: "Notifications");

            migrationBuilder.DropTable(
                name: "LeaveRequests");

            migrationBuilder.DropTable(
                name: "Users");
        }
    }
}
