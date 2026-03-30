    const openModalButtons = document.querySelectorAll('.buttonModal')
    const windowModal = document.querySelector('.modal')
    const closeModal = document.querySelector('.modal__close')
    const mainBody = document.querySelector('body')


    if (openModalButtons.length > 0) {
        openModalButtons.forEach(button =>{
            button.addEventListener('click',() =>{
                windowModal.classList.toggle('active');
                mainBody.classList.toggle('no-scroll');
            });
        });
}

if (closeModal) {
    closeModal.addEventListener('click', () => {
        windowModal.classList.remove('active');
        mainBody.classList.remove('no-scroll');
    })
}

windowModal.addEventListener('click', event => {
    if (event.target.classList.contains('modal')) {
        windowModal.classList.remove('active');
        mainBody.classList.remove('no-scroll');
    }
})