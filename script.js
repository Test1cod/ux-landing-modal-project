const openModalBtn = document.querySelector(".btn");
const modalOverlay = document.querySelector(".modal-overlay");
const closeModalBtn = document.querySelector(".close-modal");
const modal=document.querySelector(".modal");

function openModal(e){
  e?.preventDefault();
  modalOverlay.classList.add("active");
  modalOverlay.setAttribute("aria-hidden", "false");
  closeModalBtn.focus();
  document.body.style.overflow = "hidden";
}

function closeModal(e){
  e?.preventDefault();

  modal.classList.add("closing");

  setTimeout(() => {
    modalOverlay.classList.remove("active");
    modal.classList.remove("closing");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    openModalBtn.focus();
  }, 350);

}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (e) => {
  if (!e.target.closest(".modal")) {
    closeModal(e);
  }
});


document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});
