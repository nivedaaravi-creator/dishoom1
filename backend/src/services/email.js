const nodemailer = require('nodemailer');

// ─── Create transporter ───────────────────────────────────────────────────────
const createTransporter = () =>
  nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS, // Gmail App Password
    },
  });

// ─── OTP Email Template ───────────────────────────────────────────────────────
const otpEmailTemplate = (otp, name = 'Guest') => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <style>
    body { font-family: 'Georgia', serif; background: #f8f5f0; margin: 0; padding: 0; }
    .container { max-width: 520px; margin: 40px auto; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: #1C1E1D; padding: 32px; text-align: center; }
    .logo { color: #D4AF37; font-size: 28px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; }
    .tagline { color: #9a8a6a; font-size: 10px; letter-spacing: 0.3em; text-transform: uppercase; margin-top: 6px; }
    .body { padding: 40px 32px; text-align: center; }
    .greeting { font-size: 18px; color: #1C1E1D; font-weight: 700; margin-bottom: 12px; }
    .message { font-size: 13px; color: #6b6b6a; line-height: 1.7; margin-bottom: 32px; }
    .otp-box { display: inline-block; background: #1C1E1D; color: #D4AF37; font-size: 42px; font-weight: 900; letter-spacing: 0.3em; padding: 20px 40px; border-radius: 12px; margin: 0 auto 32px; font-family: 'Courier New', monospace; }
    .warning { font-size: 11px; color: #c0392b; background: #fdf2f2; border-radius: 8px; padding: 12px 16px; margin-bottom: 24px; }
    .expiry { font-size: 12px; color: #9a8a6a; }
    .footer { background: #f8f5f0; padding: 20px; text-align: center; font-size: 10px; color: #aaa; letter-spacing: 0.1em; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">DISHOOM</div>
      <div class="tagline">Bombay Cafe &amp; Cookery</div>
    </div>
    <div class="body">
      <div class="greeting">Welcome, ${name}!</div>
      <div class="message">
        Use the one-time password below to verify your email address<br/>and complete your Dishoom Lounge registration.
      </div>
      <div class="otp-box">${otp}</div>
      <div class="warning">⏱ This OTP expires in <strong>10 minutes</strong>. Do not share it with anyone.</div>
      <div class="expiry">If you did not request this, please ignore this email.</div>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} DISHOOM &nbsp;|&nbsp; BOMBAY CAFE &amp; COOKERY
    </div>
  </div>
</body>
</html>
`;

// ─── Send OTP email ───────────────────────────────────────────────────────────
const sendOtpEmail = async (toEmail, otp, name) => {
  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: `"Dishoom Lounge" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `${otp} — Your Dishoom Verification Code`,
    html: otpEmailTemplate(otp, name),
  });
  return info;
};

module.exports = { sendOtpEmail };
