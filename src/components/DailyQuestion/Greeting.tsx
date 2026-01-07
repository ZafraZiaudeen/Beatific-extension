import React from "react";

interface GreetingProps {
    userName: string;
}

const Greeting: React.FC<GreetingProps> = ({ userName }) => {
    return (
        <h1
            className="text-white text-center font-quicksand font-extralight tracking-[0px] max-md:text-lg"
            style={{
                fontSize: "25px",
                lineHeight: "26px",
                textShadow: "0 4px 36px rgb(53 54 54 / 68%)",
            }}
        >
            Hi, Amazing {userName}!
        </h1>
    );
};

export default Greeting;
