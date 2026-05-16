const nodemailer = require('nodemailer');

const mailProvider = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT),
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

mailProvider.verify((error) => {
  if (error) {
    console.error(error);
    return;
  }
});

module.exports = {
  mailProvider,
};
