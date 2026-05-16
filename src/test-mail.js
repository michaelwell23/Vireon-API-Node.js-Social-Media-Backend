require('dotenv').config();

console.log(process.env.MAIL_HOST);
console.log(process.env.MAIL_PORT);

const { sendMail } = require('./modules/auth/providers/send.mail.provider');

async function main() {
  await sendMail({
    to: 'test@test.com',
    subject: 'Mailtrap Test',
    text: 'Email funcionando',
  });

  console.log('Email enviado');
}

main();
