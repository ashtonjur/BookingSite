const nodemailer = require('nodemailer');

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    throw new Error('Brak GMAIL_USER lub GMAIL_APP_PASSWORD w zmiennych srodowiskowych');
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

async function sendBookingConfirmation({ email, name, date, time, durationMin, location }) {
  if (!email) return null;

  const transporter = getTransporter();
  const info = await transporter.sendMail({
    from: `"Rezerwacje" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `Potwierdzenie rezerwacji: ${date} o ${time}`,
    text: `Czesc ${name},\n\nTwoja rezerwacja zostala potwierdzona.\n\nTermin: ${date} o godz. ${time}\nCzas trwania: ${durationMin} min\nLokalizacja: ${location}\n\nDo zobaczenia!`,
  });

  return info.messageId;
}

module.exports = {
  sendBookingConfirmation,
};