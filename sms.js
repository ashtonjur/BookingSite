const twilio = require('twilio');

function getClient() {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !token) {
    throw new Error('Brak TWILIO_ACCOUNT_SID lub TWILIO_AUTH_TOKEN w zmiennych srodowiskowych');
  }
  return twilio(sid, token);
}

function normalizePhone(phone) {
  if (!phone) return null;
  const cleaned = String(phone).replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.length === 9) return `+48${cleaned}`;
  return `+${cleaned}`;
}

async function sendBookingConfirmation({ phone, date, time, location }) {
  const to = normalizePhone(phone);
  const from = process.env.TWILIO_FROM_NUMBER;
  if (!to || !from) return null;

  const client = getClient();
  const body = `Potwierdzenie rezerwacji: ${date} o godz. ${time} (lokalizacja: ${location}).`;

  const message = await client.messages.create({
    body,
    from,
    to,
  });

  return message.sid;
}

module.exports = {
  normalizePhone,
  sendBookingConfirmation,
};