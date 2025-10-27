using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System.Net.Mail;
using System.Net;

namespace dotnetapp.Services
{
    public class FeedbackService
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;
        private readonly IUserLogService _userLogService;
        public FeedbackService(ApplicationDbContext context, IUserLogService userLogService, IConfiguration configuration)
        {
            _context = context;
            _userLogService = userLogService;
            _configuration = configuration;

        }

        public async Task<string> GetUsernameByUserId(int userId)
        {
            var user = await _context.Users.FindAsync(userId); return user?.Username;
        }

        public async Task<IEnumerable<Feedback>> GetAllFeedbacks()
        {
            return await _context.Feedbacks.Include(f => f.User).ToListAsync();
        }

        public async Task<IEnumerable<Feedback>> GetFeedbacksByUserId(int userId)
        {
            return await _context.Feedbacks.Where(f => f.UserId == userId).ToListAsync();
        }

        public async Task<bool> AddFeedback(Feedback feedback)
        {
            _context.Feedbacks.Add(feedback);
            await _context.SaveChangesAsync();
            await _userLogService.LogActionAsync(feedback.UserId, "Added Feedback");
            SendFeedbackMail(feedback);
            return true;
        }

        public async Task<bool> DeleteFeedback(int feedbackId)
        {
            var feedback = await _context.Feedbacks.FindAsync(feedbackId);
            if (feedback == null) return false;

            _context.Feedbacks.Remove(feedback);
            await _context.SaveChangesAsync();
            await _userLogService.LogActionAsync(feedback.UserId, "Deleted Feedback");
            return true;
        }

        public async Task<bool> SendFeedbackMail(Feedback feedback)
        {
            try
            {
                using (var smtpClient = new SmtpClient(_configuration["Smtp:Host"], int.Parse(_configuration["Smtp:Port"])))
                {
                    smtpClient.Credentials = new NetworkCredential(_configuration["Smtp:Username"], _configuration["Smtp:Password"]);
                    smtpClient.EnableSsl = true;
                    string email = _context.Users.Find(feedback.UserId).Email;
                    string username = _context.Users.Find(feedback.UserId).Username;

                    var mailMessage = new MailMessage
                    {
                        From = new MailAddress(_configuration["Smtp:SenderEmail"], _configuration["Smtp:SenderName"]),
                        Subject = "We Appreciate Your Suggestions",
                        Body = @$"Hi {username},
Thanks for your honest feedback. We’re reviewing your suggestions and will work on making things better.
Your input helps us grow.
Sincerely,
Farm Finance Team",
                        IsBodyHtml = false
                    };
                    mailMessage.To.Add(email);

                    smtpClient.Send(mailMessage);
                }
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine("SMTP Error: " + ex.Message);
                return false;
            }
        }

    }
}