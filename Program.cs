using Microsoft.EntityFrameworkCore;
using SmartHome.Api.Data;
using System.Diagnostics;


var builder = WebApplication.CreateBuilder(args);

// Controllers
builder.Services.AddControllers();

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// DbContext
builder.Services.AddDbContext<SmartHomeDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"))
);

var app = builder.Build();

// ⚠️ BẬT SWAGGER KHÔNG ĐIỀU KIỆN
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "SmartHome API v1");
    c.RoutePrefix = "swagger";
});

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

var nodePath = Path.Combine(Directory.GetCurrentDirectory(), "NodeCron", "server.js");

Process.Start(new ProcessStartInfo
{
    FileName = "node",
    Arguments = nodePath,
    UseShellExecute = true,
    CreateNoWindow = false
});
app.Run();
