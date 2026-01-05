import { useEffect, useRef } from 'react';
import { useAlert } from '@/contexts/AlertContext';
import ErrorBell from '@/assets/images/errorBell.svg?react';
import SuccessBell from '@/assets/images/successNotificationIcon.svg?react';
import XSmall from '@/assets/images/xSmall.svg?react';
import animatedBell from '@/assets/images/gifBell.gif';

interface AlertProps {
  timer?: number;
}

const Alert: React.FC<AlertProps> = ({ timer = 10000 }) => {
  const alertRef = useRef<HTMLDivElement>(null);
  const { alertMessage, clearAlert } = useAlert();

  const handleClose = () => {
    if (alertRef.current) {
      alertRef.current.classList.add('animate-slide-out');
      setTimeout(() => {
        clearAlert();
      }, 450);
    }
  };

  useEffect(() => {
    if (!alertMessage?.message) return;

    const timeoutId = setTimeout(() => {
      handleClose();
    }, timer);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [alertMessage, timer]);

  if (!alertMessage?.message) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[999999]">
      <div
        ref={alertRef}
        className="fixed top-2.5 left-1/2 -translate-x-1/2 min-w-[245px] min-h-[62px] w-full max-w-[863px] px-5 py-1 flex items-center gap-5 rounded-full bg-white shadow-[0px_10px_37px_0px_rgba(53,54,54,0.36)] pointer-events-auto animate-slide-in md:px-5 md:gap-5 max-md:w-[96%] max-md:px-3 max-md:gap-2"
      >
        {/* Icon */}
        <div className="flex-shrink-0">
          {!alertMessage.negative && <SuccessBell className="w-10 h-10" />}
          {alertMessage.negative && alertMessage.animated && (
            <img src={animatedBell} alt="Alert" className="w-10 h-10" />
          )}
          {alertMessage.negative && !alertMessage.animated && <ErrorBell className="w-10 h-10" />}
        </div>

        {/* Message */}
        <span className="flex-1 text-black font-['Quicksand'] text-base font-medium leading-normal">
          {alertMessage.message}
        </span>

        {/* Close button */}
        <button
          onClick={handleClose}
          className="flex-shrink-0 w-[30px] h-[30px] rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors"
          aria-label="Close alert"
        >
          <XSmall className="w-[30px] h-[30px]" />
        </button>
      </div>
    </div>
  );
};

export default Alert;