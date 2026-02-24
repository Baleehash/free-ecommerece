/* ============================================
   LUXE Fashion - Typing Effect & AOS Init
   ============================================ */

(function() {
    // Inisialisasi AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true,
        offset: 80
    });

    // Typing Effect untuk Hero
    const heroEl = document.getElementById('heroTyping');
    if (!heroEl) return;

    const texts = [
        'Elevate Your Style Game',
        'Tampil Beda Setiap Hari',
        'Fashion Berkelas, Harga Bersahabat'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const current = texts[textIndex];

        if (isDeleting) {
            heroEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            heroEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        // Selesai mengetik
        if (!isDeleting && charIndex === current.length) {
            typingSpeed = 2000; // Pause sebelum hapus
            isDeleting = true;
        }

        // Selesai menghapus
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500; // Pause sebelum ketik baru
        }

        setTimeout(type, typingSpeed);
    }

    // Mulai typing setelah halaman load
    setTimeout(type, 800);
})();
