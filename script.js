const FIXORA_WA_NUMBER = "6288802337344";

/* ==========================================================================
   FIXORA — Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Hamburger Menu untuk Layar HP */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup menu saat salah satu tautan diklik
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Tab Interaktif Layanan Utama (Computer Care / Network Support) */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      tabButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });

      tabPanels.forEach((panel) => {
        panel.classList.remove('active');
        panel.hidden = true;
      });

      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      const activePanel = document.getElementById(`panel-${targetTab}`);
      if (activePanel) {
        activePanel.classList.add('active');
        activePanel.hidden = false;
      }
    });
  });

  /* 3. Formulir Permintaan Jasa -> Format Pesan WhatsApp & Konfirmasi */
  const serviceForm = document.getElementById('serviceForm');
  const formConfirmation = document.getElementById('formConfirmation');
  const waPreview = document.getElementById('waPreview');
  const waDirectLink = document.getElementById('waDirectLink');
  const resetFormBtn = document.getElementById('resetFormBtn');

  if (serviceForm) {
    serviceForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!serviceForm.checkValidity()) {
        serviceForm.reportValidity();
        return;
      }

      const nama = document.getElementById('nama').value.trim();
      const instansi = document.getElementById('instansi').value.trim();
      const whatsapp = document.getElementById('whatsapp').value.trim();
      const kategori = document.getElementById('kategori').value;
      const perangkat = document.getElementById('perangkat').value.trim();
      const keluhan = document.getElementById('keluhan').value.trim();

      const messageLines = [
        '*PERMINTAAN LAYANAN BARU - FIXORA*',
        'Halo Tim CS FIXORA, saya ingin mengajukan layanan dengan detail berikut:',
        '',
        '*Nama Pelanggan:*',
        `${nama}`,
        '',
        '*Kelas / Instansi:*',
        `${instansi}`,
        '',
        '*No. WhatsApp Pelanggan:*',
        `${whatsapp}`,
        '',
        '*Kategori Layanan:*',
        `${kategori}`,
        '',
        '*Jenis Perangkat:*',
        `${perangkat}`,
        '',
        '*Keluhan:*',
        `${keluhan}`,
        '',
        'Mohon informasi jadwal pemeriksaan. Terima kasih.'
      ];

      const formattedMessage = messageLines.join('\n');
      const waUrl = `https://wa.me/${FIXORA_WA_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;

      if (waPreview && waDirectLink && formConfirmation) {
        waPreview.textContent = formattedMessage;
        waDirectLink.href = waUrl;
        formConfirmation.hidden = false;
        formConfirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (resetFormBtn && serviceForm && formConfirmation) {
    resetFormBtn.addEventListener('click', () => {
      serviceForm.reset();
      formConfirmation.hidden = true;
    });
  }

  /* 4. Tombol Mengambang WhatsApp (Chat Sekarang) */
  const floatingWaBtn = document.getElementById('floatingWaBtn');
  if (floatingWaBtn) {
    const greeting = "Halo Tim CS FIXORA, saya ingin bertanya-tanya mengenai layanan Computer Care / Network Support.";
    floatingWaBtn.href = `https://wa.me/${FIXORA_WA_NUMBER}?text=${encodeURIComponent(greeting)}`;
  }
});
