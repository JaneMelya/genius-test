const modal = document.querySelector('.backdrop');
const modalBtnOpen = document.querySelector('.modal-btn__open');
const modalBtnClose = document.querySelector('.modal-btn__close');

const toggleModal = () => modal.classList.toggle('is-hidden');

modalBtnOpen.addEventListener('click', toggleModal);
modalBtnClose.addEventListener('click', toggleModal);