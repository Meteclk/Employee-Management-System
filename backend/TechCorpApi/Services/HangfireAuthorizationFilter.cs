using Hangfire.Dashboard;

namespace TechCorpApi.Services
{



    public class HangfireAuthorizationFilter : IDashboardAuthorizationFilter
    {
        public bool Authorize(DashboardContext context)
        {

            var httpContext = context.GetHttpContext();


            if (httpContext?.RequestServices.GetService<IWebHostEnvironment>()?.IsDevelopment() == true)
            {
                return true;
            }



            return false;
        }
    }
}
