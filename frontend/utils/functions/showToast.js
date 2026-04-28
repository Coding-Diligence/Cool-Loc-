// eslint-disable-next-line import/no-extraneous-dependencies
import { toast } from 'bulma-toast';

function showToast(toastStatus, toastMessage) {
  toast({
    message: toastMessage,
    type: `is-${toastStatus}`,
    position: 'top-right',
    closeOnClick: true,
    pauseOnHover: true,
    animate: { in: 'fadeIn', out: 'fadeOut' }
  });
}

export default showToast;
