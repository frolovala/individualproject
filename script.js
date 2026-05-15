document.querySelectorAll('.product__card-heart').forEach(heart => {
    heart.addEventListener('click', function() {
        this.classList.toggle('active');
        this.innerHTML = this.classList.contains('active') ? '♥' : '♡';
    });
});


