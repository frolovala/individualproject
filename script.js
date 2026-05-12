document.querySelectorAll('.product-card').forEach(card => {
    const img = card.querySelector('.product__grid--img');
    const originalSrc = img.src;
    const altImages = card.dataset.images.split(',');
    const allImages = [originalSrc, ...altImages];
    
    let interval = null;
    let i = 0;

    
    card.addEventListener('mouseenter', () => {
        interval = setInterval(() => {
            img.classList.add('fade-out'); 
            setTimeout(() => {
                i = (i + 1) % allImages.length;
                img.src = allImages[i];
                img.classList.remove('fade-out'); 
            }, 300);
        }, 1500);
    });

    
    card.addEventListener('mouseleave', () => {
        clearInterval(interval);
        img.src = originalSrc;
        i = 0;
    });
});


document.querySelectorAll('.product__grid--heart').forEach(heart => {
    heart.addEventListener('click', function() {
        this.classList.toggle('active');
        this.innerHTML = this.classList.contains('active') ? '♥' : '♡';
    });
});


function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();