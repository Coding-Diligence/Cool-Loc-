import formatDateHuman from '../../utils/functions/formatDateHuman';
import getRelativeTime from '../../utils/functions/getRelativeTime';

export default (data) => (`
  <div class="column is-4 expenseToPayCard" expense-id="${data.id}">
    <div class="box feature-box is-clipped expense-box">
      <div class="content child-div">
        <div class="level">
          <div class="level-left">
            <p class="title is-4 expense-card-title is-clipped">${data.title}</p>
          </div>
          <div class="level-right">
            <p class="title is-5">${data.total}€</p>
          </div>
        </div>
        
        <div class="content card-content">
          ${data.userId === data.ownerId ? `
            <p>Vous avez reçu <strong>${data.amountPaid.toFixed(2)}€</strong> / <strong>${data.total.toFixed(2)}€</strong> <i>(${(data.total - data.amountPaid).toFixed(2)}€ restants)</i></p>
            
            ${data.haveNotPaid.length > 0 ? `
              <p><strong>${data.haveNotPaid.map((user) => user.first_name).join(', ')}</strong> ${data.haveNotPaid.length === 1 ? 'doit' : 'doivent'} payer <strong>${data.amount.toFixed(2)}€</strong> ${data.haveNotPaid.length === 1 ? '' : 'chacun'}</p>
            ` : `
              <p>Vous avez tout reçu !</p>
            `}
            
          ` : `
          <p>Vous devez payer <strong>${data.amount.toFixed(2)}€</strong> à <strong>${data.owner}</strong> avant le <strong class="expense-card-date">${formatDateHuman(data.date)}</strong> <i>(${getRelativeTime(new Date(data.date))})</i><br/></p>
          `}
        </div>
         
        <progress class="progress is-primary is-small" value=${data.amountPaid} max=${data.total}>
          30%
        </progress>
        <div class="level is-mobile">
            <div class="level-left">
                ${data.userId === data.ownerId ? `
                  <a class="button mark-as-finish-button" expense-id="${data.id}"><span class="icon is-small full-click"><i class="fa-solid fa-flag-checkered"></i></span><span class="full-click">Terminer</span></a>
                  ` : `
                  <a class="button is-primary mark-as-paid-button" expense-id="${data.id}"><span class="icon is-small full-click"><i class="fa-solid fa-circle-check full-click"></i></span><span>Marquer comme payé</span></a>
                `}
            </div>
            <div class="level-right">
                <i class="fa-solid fa-clock fa-shake is-hidden late-icon is-color-danger" expense-id="${data.id}"></i>
            </div>
        </div>
      </div>
    </div>
  </div>
`);
