async function sendBookingConfirmation({ email, name, date, time, durationMin, location }) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.SENDER_EMAIL;

  if (!apiKey || !senderEmail) {
    throw new Error('Brak BREVO_API_KEY lub SENDER_EMAIL w zmiennych srodowiskowych');
  }

  const subject = `Potwierdzenie rezerwacji: ${date} o ${time}`;
  const textContent = [
    `Cześć ${name},`,
    '',
    'Twoja rezerwacja została potwierdzona:',
    `Data: ${date}`,
    `Godzina: ${time}`,
    `Czas trwania: ${durationMin} min`,
    `Lokalizacja: ${location}`,
    '',
    'Odwołanie wizyty możliwe do 24h przed spotkaniem pod numerem: 535 544 298.',
    'Do zobaczenia!'
  ].join('\n');

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'api-key': apiKey,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      sender: { name: 'Rezerwacje', email: senderEmail },
      to: [{ email, name }],
      subject,
      textContent
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Blad Brevo (${res.status}): ${errText}`);
  }

  return true;
}

module.exports = { sendBookingConfirmation };