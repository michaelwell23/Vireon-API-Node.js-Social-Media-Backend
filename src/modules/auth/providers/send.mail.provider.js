const { mailProvider } = require('./mail.provider');

async function sendMail({ to, subject, html, text }) {
  await mailProvider.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject,
    html,
    text,
  });
}

module.exports = {
  sendMail,
};
