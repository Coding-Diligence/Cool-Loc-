import invitePeople from './invitePeople';
import initModalToggle from '../initModalToggle';

function initInvitePeopleModal(userData) {
  /* Initialize invite people modal
    * @return {void}
   */
  const btn = document.querySelector('#showInviteModal');
  const modalDlg = document.querySelector('#image-invite-modal');
  const modalSaveBtn = document.querySelector('#invite-modal-save');
  const modalCloseBtn = document.querySelector('#invite-modal-close');
  const modalCancelBtn = document.querySelector('#invite-modal-cancel');

  modalSaveBtn.addEventListener('click', () => {
    invitePeople(userData);
  });

  initModalToggle(btn, modalDlg, modalCloseBtn, modalCancelBtn);
}

export default initInvitePeopleModal;
