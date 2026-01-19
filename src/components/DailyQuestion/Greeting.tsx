import React from "react";

interface GreetingProps {
    userName: string;
}

const Greeting: React.FC<GreetingProps> = ({ userName }) => {
    return (
        <h1
            className="text-white font-quicksand max-md:text-lg"
            style={{
                fontFamily: '"Quicksand Regular"',
                fontSize: "25px",
                fontWeight: 200,
                letterSpacing: "0px",
                lineHeight: "26px",
                textAlign: "center",
                textShadow: "rgba(53, 54, 54, 0.68) 0px 4px 36px",
            }}
        >
            Hi, Amazing {userName}!
        </h1>
    );
};

export default Greeting;
