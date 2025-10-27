using System;
using dotnetapp.Models;

namespace dotnetapp.Services
{
    public interface IAuthService
    {
        Task<(int, string)> Registration(User model,string role);
        Task<(int, string)> Login(LoginModel model);
        Task<bool> SendOtpAsync(string email , string name);
        Task<bool> VerifyOtpAsync(string email, string otp);

    }
}