// Tema düğmesi: Sayfanın açık ve koyu görünümü arasında geçiş yapar.
const themeToggle = document.querySelector('#theme-toggle');
let isDarkMode = true;

function toggleTheme() {
  // Durumu tersine çevirir ve görünüm sınıfını günceller.
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('light-mode', !isDarkMode);
  themeToggle.setAttribute('aria-pressed', String(!isDarkMode));
  themeToggle.textContent = isDarkMode ? 'Açık moda geç' : 'Koyu moda geç';
}

themeToggle.addEventListener('click', toggleTheme);

// Form kontrolü: Boş alanları ve geçersiz e-posta adreslerini gönderimden önce yakalar.
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formStatus = document.querySelector('#form-status');

function validateContactForm(event) {
  // Formun sunucuya gitmesini engeller; yalnızca eğitim amaçlı doğrulama yapar.
  event.preventDefault();
  const cleanName = nameInput.value.trim();
  const cleanEmail = emailInput.value.trim();
  const cleanMessage = messageInput.value.trim();

  if (!cleanName || !cleanEmail || !cleanMessage) {
    formStatus.textContent = 'Lütfen ad, e-posta ve mesaj alanlarının tümünü doldurun.';
    return;
  }
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  if (!emailInput.validity.valid || !emailLooksValid) {
    formStatus.textContent = 'Lütfen geçerli bir e-posta adresi girin. Örnek: ad@posta.com';
    emailInput.focus();
    return;
  }
  // Kullanıcı girdisi HTML olarak değil, güvenli metin olarak ekrana yazılır.
  formStatus.textContent = `Teşekkürler, ${cleanName}! Form doğrulandı; bu demo verileri göndermez veya saklamaz.`;
  contactForm.reset();
}

contactForm.addEventListener('submit', validateContactForm);

// Bilgi düğmesi: Her tıklamada sıradaki kısa havacılık bilgisini gösterir.
const aviationFacts = [
  'VOR, uçağın bir yer istasyonuna göre manyetik radyalini belirlemesine yardımcı olur.',
  'METAR, meydandaki mevcut meteorolojik koşulları raporlar.',
  'ILS, uygun donanıma sahip uçaklara hassas yaklaşma kılavuzluğu sağlar.'
];
const factButton = document.querySelector('#fact-button');
const factOutput = document.querySelector('#fact-output');
let currentFactIndex = 0;

function showNextFact() {
  // Diziden sıradaki bilgiyi gösterir; son elemana gelince başa döner.
  factOutput.textContent = aviationFacts[currentFactIndex];
  currentFactIndex += 1;
  if (currentFactIndex >= aviationFacts.length) {
    currentFactIndex = 0;
  }
}

factButton.addEventListener('click', showNextFact);
