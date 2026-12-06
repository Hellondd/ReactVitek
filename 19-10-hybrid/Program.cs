using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddAuthorization();
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.Cookie.Name = "SharedAuth";
        options.Cookie.Path = "/";
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.Strict;
        options.Events.OnRedirectToLogin = context =>
        {
            context.Response.StatusCode = StatusCodes.Status401Unauthorized;
            return Task.CompletedTask;
        };
    });
var app = builder.Build();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/session", (ClaimsPrincipal user) => Results.Ok(new { name = user.Identity!.Name }))
    .RequireAuthorization();
app.MapPost("/api/login", async (Credentials credentials, HttpContext context, IConfiguration config) =>
{
    var password = config["DEMO_PASSWORD"];
    if (string.IsNullOrEmpty(password))
        return Results.Problem("Перед запуском задайте DEMO_PASSWORD.", statusCode: 503);
    if (credentials.Name != "student" || credentials.Password != password)
        return Results.Unauthorized();
    var identity = new ClaimsIdentity([new Claim(ClaimTypes.Name, credentials.Name)],
        CookieAuthenticationDefaults.AuthenticationScheme);
    await context.SignInAsync(new ClaimsPrincipal(identity));
    return Results.Ok(new { name = credentials.Name });
});
app.MapPost("/api/logout", async (HttpContext context) =>
{
    await context.SignOutAsync();
    return Results.NoContent();
}).RequireAuthorization();

app.MapGet("/", () => Results.Redirect("/react/"));
app.MapFallbackToFile("/react/{*path:nonfile}", "react/index.html");
app.MapFallbackToFile("/angular/{*path:nonfile}", "angular/index.html");
app.Run();

record Credentials(string Name, string Password);
