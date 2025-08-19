using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 

namespace TechCorpApi.Migrations
{

    public partial class RemoveUsersFromSeedData : Migration
    {

        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Notifications",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4);
        }


        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Name", "Password", "Role", "UpdatedAt", "Username" },
                values: new object[,]
                {
                    { 4, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Aydın Yılmaz", "aydin123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "aydin.yilmaz" },
                    { 5, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Emre Toprak", "emre123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "emre.toprak" }
                });

            migrationBuilder.InsertData(
                table: "Notifications",
                columns: new[] { "Id", "CreatedAt", "LeaveRequestId", "Message", "Title", "Type", "UserId" },
                values: new object[] { 6, new DateTime(2025, 8, 13, 9, 15, 0, 0, DateTimeKind.Utc), null, "10-15 Ağustos tarihleri arasındaki yıllık izin talebiniz onaylandı", "İzin Talebiniz Onaylandı", "leave_approved", 4 });
        }
    }
}
