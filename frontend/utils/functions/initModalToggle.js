function initModalToggle(btn, modalDlg, modalCloseBtn, modalCancelBtn) {
  /* Initialize modal toggle
    * @param {Element} btn
    * @param {Element} modalDlg
    * @param {Element} modalCloseBtn
    * @param {Element} modalCancelBtn
    *
    * @return {void}
   */
  btn.addEventListener('click', () => {
    modalDlg.classList.add('is-active');
  });

  modalCloseBtn.addEventListener('click', () => {
    modalDlg.classList.remove('is-active');
  });

  modalCancelBtn.addEventListener('click', () => {
    modalDlg.classList.remove('is-active');
  });
}

export default initModalToggle;
