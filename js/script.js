document.addEventListener('DOMContentLoaded', function() {

    // --- 1. İLETİŞİM FORMU KONTROLÜ (Değiştirilmedi) ---
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Sayfa yenilenmesini engelle

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            // Boş alan kontrolü
            if (!name || !email || !message) {
                alert('Lütfen tüm alanları doldurun.');
                return;
            }

            // Basit email kontrolü
            if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
                alert('Geçerli bir e-posta adresi giriniz.');
                return;
            }

            alert(`Teşekkürler ${name}! Mesajınız başarıyla gönderildi.`);
            this.reset(); // Formu temizle
        });
    }

    // --- 2. ANA SAYFA SLAYTI (Değiştirilmedi) ---
    const carouselSlide = document.querySelector('.carousel-slide');
    const prevBtn = document.querySelector('#prevBtn');
    const nextBtn = document.querySelector('#nextBtn');
    const images = document.querySelectorAll('.carousel-slide img');

    if (carouselSlide && images.length > 0) {
        let counter = 0;
        const totalImages = images.length; 

        // Slaytı güncelleyen fonksiyon
        const updateCarousel = () => {
            const size = counter * 20; 
            carouselSlide.style.transform = 'translateX(-' + size + '%)';
        };

        // İleri Butonu
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (counter >= totalImages - 1) {
                    counter = 0; 
                } else {
                    counter++;
                }
                updateCarousel();
                resetTimer(); 
            });
        }

        // Geri Butonu
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (counter <= 0) {
                    counter = totalImages - 1; 
                } else {
                    counter--;
                }
                updateCarousel();
                resetTimer();
            });
        }

        // Otomatik Kaydırma (3 Saniye)
        let slideInterval = setInterval(() => {
            if (counter >= totalImages - 1) {
                counter = 0;
            } else {
                counter++;
            }
            updateCarousel();
        }, 3000);

        // Zamanlayıcı sıfırlama
        function resetTimer() {
            clearInterval(slideInterval);
            slideInterval = setInterval(() => {
                if (counter >= totalImages - 1) {
                    counter = 0;
                } else {
                    counter++;
                }
                updateCarousel();
            }, 3000);
        }
    }

    // --- 3. MÜZİK ÇALAR AYARLARI ---
    const audioPlayer = document.querySelector('audio');
    
    if (audioPlayer) {
        // Ses seviyesi ayarı korundu
        audioPlayer.volume = 0.3; 
        
        // DİKKAT: Otomatik oynatma kodu buradan silindi.
        // Artık müzik sadece sen "Oynat" tuşuna basınca çalacak.
    }
});