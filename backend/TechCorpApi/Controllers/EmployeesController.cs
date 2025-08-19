using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TechCorpApi.Data;
using TechCorpApi.Models;
using Microsoft.AspNetCore.Authorization;

namespace TechCorpApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Policy = "EmployeeAccess")]
    public class EmployeesController : ControllerBase
    {
        private readonly TechCorpContext _context;

        public EmployeesController(TechCorpContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Employee>>> GetEmployees()
        {
            return await _context.Employees.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Employee>> GetEmployee(int id)
        {
            var employee = await _context.Employees.FindAsync(id);

            if (employee == null)
            {
                return NotFound();
            }

            return employee;
        }


        [HttpGet("department/{department}")]
        public async Task<ActionResult<IEnumerable<Employee>>> GetEmployeesByDepartment(string department)
        {
            return await _context.Employees
                .Where(e => e.Department.ToLower() == department.ToLower())
                .ToListAsync();
        }


        [HttpGet("status/{status}")]
        public async Task<ActionResult<IEnumerable<Employee>>> GetEmployeesByStatus(string status)
        {
            return await _context.Employees
                .Where(e => e.Status.ToLower() == status.ToLower())
                .ToListAsync();
        }

        [HttpPut("{id}")]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<IActionResult> PutEmployee(int id, Employee employee)
        {
            if (id != employee.Id)
            {
                return BadRequest();
            }

            if (employee.CreatedAt.Kind == DateTimeKind.Unspecified)
            {
                employee.CreatedAt = DateTime.SpecifyKind(employee.CreatedAt, DateTimeKind.Utc);
            }
            if (employee.UpdatedAt.Kind == DateTimeKind.Unspecified)
            {
                employee.UpdatedAt = DateTime.SpecifyKind(employee.UpdatedAt, DateTimeKind.Utc);
            }

            employee.UpdatedAt = DateTime.UtcNow;

            _context.Entry(employee).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EmployeeExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpPost]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<ActionResult<Employee>> PostEmployee(Employee employee)
        {
            if (employee.CreatedAt.Kind == DateTimeKind.Unspecified)
            {
                employee.CreatedAt = DateTime.SpecifyKind(employee.CreatedAt, DateTimeKind.Utc);
            }
            if (employee.UpdatedAt.Kind == DateTimeKind.Unspecified)
            {
                employee.UpdatedAt = DateTime.SpecifyKind(employee.UpdatedAt, DateTimeKind.Utc);
            }

            var nextAvailableId = await GetNextAvailableId();
            employee.Id = nextAvailableId;
            employee.CreatedAt = DateTime.UtcNow;
            employee.UpdatedAt = DateTime.UtcNow;

            _context.Employees.Add(employee);

            var nextAvailableUserId = await GetNextAvailableUserId();

            var generatedUsername = await GenerateUniqueUsername(employee.Name);
            var user = new User
            {
                Id = nextAvailableUserId,
                Username = generatedUsername,
                Password = GeneratePassword(employee.Name),
                Name = employee.Name,
                Role = employee.Position.ToLower().Contains("manager") ||
                       employee.Position.ToLower().Contains("müdür") ||
                       employee.Position.ToLower().Contains("director") ||
                       employee.Position.ToLower().Contains("yönetici") ? "Yönetici" : "Çalışan",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            Console.WriteLine($"Employee {employee.Name} added with auto-generated user account:");
            Console.WriteLine($"  Username: {user.Username}");
            Console.WriteLine($"  Password: {user.Password}");
            Console.WriteLine($"  Role: {user.Role}");

            return CreatedAtAction("GetEmployee", new { id = employee.Id }, employee);
        }
        private string NormalizeForCredential(string input)
        {
            if (string.IsNullOrWhiteSpace(input)) return string.Empty;
            return input
                .Replace('ç', 'c').Replace('Ç', 'c')
                .Replace('ğ', 'g').Replace('Ğ', 'g')
                .Replace('ı', 'i').Replace('İ', 'i')
                .Replace('ö', 'o').Replace('Ö', 'o')
                .Replace('ş', 's').Replace('Ş', 's')
                .Replace('ü', 'u').Replace('Ü', 'u')
                .ToLower()
                .Replace(" ", string.Empty)
                .Replace("'", string.Empty)
                .Replace("’", string.Empty)
                .Replace("-", string.Empty);
        }

        private string GenerateUsername(string fullName)
        {
            var nameParts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            var firstName = nameParts.Length > 0 ? nameParts[0] : fullName;
            var lastName = nameParts.Length > 1 ? nameParts[^1] : string.Empty;

            var first = NormalizeForCredential(firstName);
            var last = NormalizeForCredential(lastName);

            return string.IsNullOrEmpty(last) ? first : $"{first}.{last}";
        }

        private async Task<string> GenerateUniqueUsername(string fullName)
        {
            var baseUsername = GenerateUsername(fullName);
            var candidate = baseUsername;
            int counter = 1;

            while (await _context.Users.AnyAsync(u => u.Username == candidate))
            {
                counter++;
                candidate = $"{baseUsername}{counter}";
            }

            return candidate;
        }

        private string GeneratePassword(string fullName)
        {
            var nameParts = fullName.Split(' ', StringSplitOptions.RemoveEmptyEntries);
            var firstName = nameParts[0];

            var passwordBase = firstName
                .Replace('ç', 'c').Replace('Ç', 'c')
                .Replace('ğ', 'g').Replace('Ğ', 'g')
                .Replace('ı', 'i').Replace('İ', 'i')
                .Replace('ö', 'o').Replace('Ö', 'o')
                .Replace('ş', 's').Replace('Ş', 's')
                .Replace('ü', 'u').Replace('Ü', 'u')
                .ToLower();

            return passwordBase + "123";
        }

        private async Task<int> GetNextAvailableId()
        {
            var existingIds = await _context.Employees
                .OrderBy(e => e.Id)
                .Select(e => e.Id)
                .ToListAsync();

            if (!existingIds.Any())
            {
                return 1;
            }

            var maxId = existingIds.Max();
            for (int i = 1; i <= maxId; i++)
            {
                if (!existingIds.Contains(i))
                {
                    return i;
                }
            }

            return maxId + 1;
        }


        [HttpDelete("{id}")]
        [Authorize(Policy = "ManagerOnly")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {

            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                return NotFound();
            }


            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Name == employee.Name);

            if (user != null)
            {
                _context.Users.Remove(user);
                Console.WriteLine($"User account deleted for: {user.Username} ({user.Name})");
            }
            else
            {
                Console.WriteLine($"No user account found for employee: {employee.Name}");
            }


            _context.Employees.Remove(employee);

            await _context.SaveChangesAsync();

            Console.WriteLine($"Employee {employee.Name} and associated user account deleted successfully");

            return NoContent();
        }



        private bool EmployeeExists(int id)
        {
            return _context.Employees.Any(e => e.Id == id);
        }

        private async Task<int> GetNextAvailableUserId()
        {

            var existingIds = await _context.Users
                .OrderBy(u => u.Id)
                .Select(u => u.Id)
                .ToListAsync();


            if (!existingIds.Any())
            {
                return 1;
            }


            var maxId = existingIds.Max();
            for (int i = 1; i <= maxId; i++)
            {
                if (!existingIds.Contains(i))
                {
                    return i;
                }
            }


            return maxId + 1;
        }
    }
}
