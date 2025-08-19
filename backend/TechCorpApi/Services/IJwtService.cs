using TechCorpApi.Models;

namespace TechCorpApi.Services
{



    public interface IJwtService
    {


        string GenerateToken(User user);


        string? ValidateToken(string token);
    }
}
