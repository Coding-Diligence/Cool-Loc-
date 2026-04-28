import getRelativeTime from '../../utils/functions/getRelativeTime';

export default (notification) => (`
  <div class="message" message-id="${notification.message_id}">
    <div class="message-header">
      <span class="icon"><i class="fa-solid fa-comments"></i></span><p><strong>${notification.author_first_name} ${notification.author_last_name}</strong></p>
      <div>
        <button class="read fa-${notification.seen_at !== null ? 'regular fa-circle-check is-color-success' : 'solid fa-circle is-color-link fa-2xs'}" aria-label="delete"></button>
      </div>
    </div>
    
    <div class="message-body">
      <p class="${notification.seen_at !== null ? '' : 'has-text-weight-bold'}">${notification.message}</p>
      <div class="level is-mobile">
        <div class="level-left">
        </div>
        <div class="level-right">
          <p class="is-size-7">${getRelativeTime(new Date(notification.created_at))}</p>
        </div>
      </div>
    </div>
  </div>
`);
