import React from "react";

interface ChatProps {
  chatRef: React.RefObject<HTMLDivElement | null>;
  buttonFaded: boolean;
}

const Chat: React.FC<ChatProps> = ({ chatRef, buttonFaded }) => {
  return (
    <div
      ref={chatRef}
      className={`fixed transition-opacity duration-300 ${
        buttonFaded ? "opacity-30" : "opacity-100"
      }`}
    >
      {/* Chat component to be implemented */}
    </div>
  );
};

export default Chat;