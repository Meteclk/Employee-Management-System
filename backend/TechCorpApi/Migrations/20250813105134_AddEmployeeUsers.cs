using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 

namespace TechCorpApi.Migrations
{

    public partial class AddEmployeeUsers : Migration
    {

        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Name", "Password", "Role", "UpdatedAt", "Username" },
                values: new object[,]
                {
                    { 4, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Ahmet Yılmaz", "ahmet123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "ahmet.yilmaz" },
                    { 5, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Fatma Şahin", "fatma123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "fatma.sahin" },
                    { 6, new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "Can Özkan", "can123", "Çalışan", new DateTime(2025, 8, 11, 12, 30, 1, 0, DateTimeKind.Utc), "can.ozkan" }
                });
        }


        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 6);
        }
    }
}
