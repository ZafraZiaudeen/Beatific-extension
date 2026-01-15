import { useRef, useEffect } from "react";

// Assets
import chatIcon from "@/assets/images/chatIcon.svg";
import gvan from "@/assets/images/gvan.png";
import sign from "@/assets/images/gvan_sign.png";
import DefaultClose from "@/assets/images/defaultClose.svg?react";

interface ChatProps {
  chatRef: React.RefObject<HTMLDivElement | null>;
  buttonFaded: boolean;
  isOpen: boolean;
  onToggle: () => void;
  plannerVisible?: boolean;
}

const Chat: React.FC<ChatProps> = ({ chatRef, buttonFaded, isOpen, onToggle, plannerVisible }) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen && popupRef.current) {
      popupRef.current.classList.remove("animate-scale-up-bl");
      popupRef.current.classList.add("animate-scale-out-bl");
    }
  }, [isOpen]);

  return (
    <div ref={chatRef}>
      <div className={`absolute bottom-[13px] left-[120px] z-[9999] max-md:left-[13px] max-md:bottom-[140px] ${plannerVisible ? 'max-md:hidden' : ''}`}>
        {/* Toggle Button */}
        <button
          onClick={onToggle}
          className={`flex justify-center items-center mb-[5px] rounded-full border-none outline-none transition-all duration-300 ease-in-out transform ${
            isOpen
              ? "w-6 h-6 bg-white hover:bg-black [&>svg]:hover:text-white"
              : "scale-100 hover:scale-110"
          }`}
          style={buttonFaded ? { opacity: 0.04, transition: "0.3s" } : { transition: "0.3s" }}
          id="doNotClose"
        >
          {!isOpen && (
            <img src={chatIcon} alt="Chat" className="h-[18px] cursor-pointer" id="doNotClose" />
          )}
          {isOpen && (
            <DefaultClose className="w-6 h-6 text-black transition-colors" id="doNotClose" />
          )}
        </button>

        {/* Chat Popup */}
        {isOpen && (
          <div
            ref={popupRef}
            className="w-[362px] h-[393px] bg-[#fffafa] rounded-[20px] fixed bottom-11 z-[9999] overflow-hidden shadow-[0px_4px_4px_rgba(0,0,0,0.25)] animate-scale-up-bl max-md:left-[60px] max-md:w-[calc(100vw-70px)]"
          >
            <div className="w-full h-full">
              {/* Top Section - Header */}
              <div className="w-full h-[58px] bg-[#fff2f2] border-b border-[#fdeaea] flex justify-center items-center">
                <span className="text-black text-base tracking-normal font-quicksand">
                  Lets talk
                </span>
              </div>

              {/* Content Section */}
              <div className="flex flex-col justify-start items-center mt-[18px] px-5">
                {/* Avatar with decorative border */}
                <div className="relative mb-4">
                  <div className="w-[60px] h-[60px] rounded-full overflow-hidden relative">
                    {/* Scalloped border effect */}
                    <div 
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: "radial-gradient(circle at 50% 0%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 93% 7%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 100% 50%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 93% 93%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 50% 100%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 7% 93%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 0% 50%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%), radial-gradient(circle at 7% 7%, #4a7c59 0%, #4a7c59 20%, transparent 20%, transparent 100%)",
                        clipPath: "polygon(50% 0%, 61% 5%, 71% 3%, 79% 9%, 85% 15%, 91% 21%, 95% 29%, 97% 39%, 100% 50%, 97% 61%, 95% 71%, 91% 79%, 85% 85%, 79% 91%, 71% 95%, 61% 97%, 50% 100%, 39% 97%, 29% 95%, 21% 91%, 15% 85%, 9% 79%, 5% 71%, 3% 61%, 0% 50%, 3% 39%, 5% 29%, 9% 21%, 15% 15%, 21% 9%, 29% 5%, 39% 3%)"
                      }}
                    />
                    <img 
                      src={gvan} 
                      alt="Gvan" 
                      className="absolute inset-[3px] w-[54px] h-[54px] rounded-full object-cover"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <span className="text-black text-[15px] tracking-normal font-quicksand text-center leading-tight">
                  Need a hand or just want to say hello?
                </span>
                <span className="text-black text-[15px] tracking-normal font-quicksand text-center leading-tight">
                  Feel free to text or email me anytime
                </span>

                {/* Signature */}
                <img src={sign} alt="Signature" className="my-4 max-w-[321px] w-full" />

                {/* Phone Section */}
                <div className="flex justify-between items-center mt-4 border-t border-b border-[#dfdbdb] py-3 px-1 w-full">
                  <span className="font-quicksand font-medium text-[15px] text-black tracking-normal">
                    Text
                  </span>
                  <span className="text-black text-base tracking-normal font-canela font-light">
                    <a 
                      href="sms:+1(863)582-5477" 
                      className="no-underline text-black hover:text-gray-700 pointer-events-auto"
                    >
                      US +1 (863) 582-5477
                    </a>
                  </span>
                </div>

                {/* Email Section */}
                <div className="flex justify-between items-center w-full mt-0.5 py-2.5 px-1">
                  <span className="font-quicksand font-medium text-[15px] text-black tracking-normal">
                    Email
                  </span>
                  <span className="text-black text-base tracking-normal font-canela font-light">
                    <a 
                      href="mailto:hi@beatific.co" 
                      className="no-underline text-black hover:text-gray-700 pointer-events-auto"
                    >
                      hi@beatific.co
                    </a>
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Chat;