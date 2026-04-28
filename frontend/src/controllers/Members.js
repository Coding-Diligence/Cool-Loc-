import axios from 'axios';
import viewMembers from '../views/members';
import formatDateHuman from '../../utils/functions/formatDateHuman';
import getDaysSince from '../../utils/functions/getDaysSince';
import Controller from './Controller';
import initInvitePeopleModal from '../../utils/functions/invite/initInvitePeopleModal';

const Members = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  getAllMembers() {
    /* Get all members
     * @return {void}
     */
    axios.get(`${process.env.API_URL}/users/${this.userData.colo_id}`)
      .then((response) => {
        this.putMembersInTable(response.data);
      })
      .catch((error) => error);
  }

  putMembersInTable(members) {
    /* Put members in table (HTML)
     * @param {Array} members
     *
     * @return {void}
     */
    const table = document.querySelector('#members-table');

    if (Object.keys(members).length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td colspan="5">Aucun membre</td>
      `;
      table.appendChild(tr);
      return;
    }

    members.forEach((member) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${member.id}</td>
        <td>${member.first_name} ${member.last_name}</td>
        <td>${member.tasks_todo}</td>
        <td>${formatDateHuman(member.in_colo_since, true)} <i>(${getDaysSince(new Date(member.in_colo_since), true)})</i></td>
      `;
      table.appendChild(tr);
    });
  }

  render() {
    return `
      ${viewMembers()}
    `;
  }

  run() {
    this.el.innerHTML += this.render();

    this.getAllMembers();

    initInvitePeopleModal(this.userData);
  }
};

export default Members;
