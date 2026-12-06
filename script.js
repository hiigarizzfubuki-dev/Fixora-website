/* ==========================================================================
   FIXORA — Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Nomor WhatsApp resmi CS FIXORA (ganti dengan nomor aktif jika diperlukan)
  const FIXORA_WA_NUMBER = '6281234567890';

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
        'Halo Tim CS FIXORA,',
        'Saya ingin mengajukan permintaan layanan dengan detail berikut:',
        '',
        `Nama Pelanggan : ${nama}`,
        `Kelas/Instansi : ${instansi}`,
        `Nomor WhatsApp : ${whatsapp}`,
        `Kategori       : ${kategori}`,
        `Jenis Perangkat: ${perangkat}`,
        `Deskripsi Keluhan:`,
        keluhan,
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
});
