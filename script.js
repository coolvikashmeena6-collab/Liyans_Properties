document.addEventListener('DOMContentLoaded', function() {
    const popupForm = document.getElementById('popup-form');
    const openPopupButton = document.getElementById('open-popup');
    const closeBtn = document.querySelector('.close-btn');
    const leadForm = document.getElementById('lead-form');

    openPopupButton.addEventListener('click', (e) => {
        e.preventDefault();
        popupForm.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        popupForm.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target == popupForm) {
            popupForm.style.display = 'none';
        }
    });

    leadForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const location = formData.get('location');
        const buyerType = formData.get('buyer_type');
        const budget = formData.get('budget');
        const timeline = formData.get('timeline');

        const whatsappMessage = `New Lead from Website:
Name: ${name}
Phone: ${phone}
Email: ${email}
Location: ${location}
Buyer Type: ${buyerType}
Budget: ${budget}
Timeline: ${timeline}`;

        const whatsappUrl = `https://api.whatsapp.com/send?phone=917011487150&text=${encodeURIComponent(whatsappMessage)}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        // Hide the form
        popupForm.style.display = 'none';

        // Show download link
        const downloadLink = document.createElement('a');
        downloadLink.href = 'https://drive.google.com/file/d/1sbekFgquG2vzwnoxhTxbikNTYof_f_py/view?usp=sharing';
        downloadLink.target = '_blank';
        downloadLink.innerText = 'Click here to download the brochure.';

        const heroContent = document.querySelector('.hero-content');
        // Clear previous thank you messages if any
        const existingThanks = document.querySelector('.thank-you-message');
        if(existingThanks) {
            existingThanks.remove();
        }

        const thankYouMessage = document.createElement('div');
        thankYouMessage.classList.add('thank-you-message');
        thankYouMessage.innerHTML = '<p>Thank you for your submission! Your brochure is ready to download.</p>';
        thankYouMessage.appendChild(downloadLink);

        heroContent.appendChild(thankYouMessage);

        // Reset the form
        this.reset();
    });

    // Image Slider
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;
    const slideWidth = slides[0].clientWidth;

    function goToSlide(index) {
        if (index < 0) {
            index = slides.length - 1;
        } else if (index >= slides.length) {
            index = 0;
        }
        slider.style.transform = `translateX(-${index * 100}%)`;
        currentIndex = index;
    }

    prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
    });

    setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 5000);

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const currentlyActive = document.querySelector('.faq-item.active');
            if (currentlyActive && currentlyActive !== item) {
                currentlyActive.classList.remove('active');
            }
            item.classList.toggle('active');
        });
    });

    // Video Popup
    const videoPopup = document.getElementById('video-popup');
    const openVideoBtn = document.getElementById('open-video-popup');
    const closeVideoBtn = document.querySelector('.video-close-btn');
    const videoIframe = document.getElementById('youtube-video');
    const videoSrc = "https://www.youtube.com/embed/Ovu5T_1ytyI?autoplay=1";

    openVideoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoIframe.src = videoSrc;
        videoPopup.style.display = 'flex';
    });

    function closeVideoPopup() {
        videoIframe.src = "";
        videoPopup.style.display = 'none';
    }

    closeVideoBtn.addEventListener('click', closeVideoPopup);

    window.addEventListener('click', (e) => {
        if (e.target == videoPopup) {
            closeVideoPopup();
        }
    });
});