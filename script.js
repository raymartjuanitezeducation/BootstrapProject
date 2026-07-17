const buttons = document.querySelectorAll('.card .btn');


buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
       
        const cardTitle = this.closest('.card').querySelector('.card-title').textContent.trim();
        const actionText = this.textContent.trim();
       
        alert(`You clicked "${actionText}" on the ${cardTitle} card.`);
    });
});
