const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

const requestType = new URLSearchParams(window.location.search).get('service');
const ro = document.documentElement.lang === 'ro';
const requestMessages = ro ? {
  'free-sample': 'Aș vrea o mostră gratuită de curățare a datelor (cel mult 100 de rânduri). Spune-mi, te rog, pașii următori și modul sigur de transfer.',
  'quote': 'Aș vrea o ofertă pentru un proiect de curățare a datelor. Spune-mi, te rog, de ce detalii despre proiect ai nevoie.'
} : {
  'free-sample': 'I would like to request a free data cleaning sample (maximum 100 rows). Please let me know the next steps and the secure transfer method.',
  'quote': 'I would like to request a quote for a data cleaning project. Please let me know what project details you need.'
};

if (requestMessages[requestType] && !form.message.value) {
  form.message.value = requestMessages[requestType];
}

form.addEventListener('submit', function(e){
  e.preventDefault();
  status.textContent = '';
  status.className = 'form-status';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  const topic = requestType === 'free-sample' ? (ro ? 'Mostră gratuită de curățare a datelor' : 'Free data cleaning sample') : requestType === 'quote' ? (ro ? 'Ofertă pentru curățarea datelor' : 'Data cleaning quote') : (ro ? 'Mesaj de pe site' : 'Website enquiry');
  const subject = encodeURIComponent(`${topic} ${ro ? 'de la' : 'from'} ${name} — PURCELALEX`);
  const body = encodeURIComponent(`${ro ? 'Nume' : 'Name'}: ${name}\nEmail: ${email}\n\n${ro ? 'Mesaj' : 'Message'}:\n${message}`);

  status.textContent = ro ? "Ar trebui să se deschidă aplicația de e-mail cu mesajul pregătit — apasă acolo „Trimite” ca să ajungă." : "Your email app should open with the message ready — just hit send there to deliver it.";
  status.className = 'form-status success';
  form.reset();

  window.location.href = `mailto:purcelalex@outlook.com?subject=${subject}&body=${body}`;
});
