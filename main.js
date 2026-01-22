document.addEventListener('DOMContentLoaded', () => {
    // 1. テープの角度装飾
    const navLinks = document.querySelectorAll('.punk-nav .tape-link');
    navLinks.forEach(link => {
        const randomAngle = Math.random() * 12 - 6; 
        link.style.setProperty('--r', `${randomAngle}deg`);
        link.style.transform = `rotate(${randomAngle}deg)`;
    });

    // 2. モーダル（ポップアップ）機能
    const modal = document.getElementById('item-modal');
    const closeBtn = document.getElementById('close-modal');
    const productCards = document.querySelectorAll('.product-card');

    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');

    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title');
            const price = card.getAttribute('data-price');
            const img = card.getAttribute('data-image');
            const desc = card.getAttribute('data-desc');

            modalTitle.textContent = title;
            modalPrice.textContent = price;
            modalImg.src = img;
            modalDesc.textContent = desc;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; 
    };

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape' && modal.classList.contains('active')){
             closeModal();
        }
    });
});