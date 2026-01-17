// Scroll سلس
document.querySelectorAll('nav a').forEach(link=>{
    link.addEventListener('click',function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
});

const slides = document.querySelectorAll('.slide');
let current = 0;

function nextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
}


// تأكيد عند إرسال الفورم
const form=document.getElementById('contactForm');
form.addEventListener('submit',function(e){
    e.preventDefault();
    alert('🌸 شكراً لتواصلك معنا! سنتواصل معك قريباً 💬');
    form.reset();
});

// تأثير على زر CTA
const ctaButton=document.getElementById('cta-button');
ctaButton.addEventListener('mouseover',()=>{ctaButton.style.transform='scale(1.1)'});
ctaButton.addEventListener('mouseout',()=>{ctaButton.style.transform='scale(1)'});