import Typewriter from "typewriter-effect";
import "./TypeWriter.css";

interface TypeWriterProps {
  steps: {
    stepOne: boolean;
    stepTwo: boolean;
    stepThree: boolean;
    stepFour: boolean;
  };
  setSteps: () => void;
}

export function WriteName({ steps }: TypeWriterProps) {
  const completeStep = () => {
    // Step tracking is now handled by the parent component's step state
  };

  return (
    <div className="typewriter-container">
      <span id="txt-type">
        {steps.stepOne ? "Who's the legend joining us?" : ""}
        {!steps.stepOne && (
          <Typewriter
            onInit={(typewriter) => {
              typewriter
                .typeString("Who's the legend joi")
                .pauseFor(200)
                .deleteChars(4)
                .typeString(" joining us?")
                .start()
                .callFunction(completeStep);
            }}
            options={{
              delay: 100,
            }}
          />
        )}
      </span>
    </div>
  );
}

export function WriteEmail(): React.ReactNode {
  return (
    <div className="typewriter-container">
      <span id="txt-type">Legend's inbox, please?</span>
    </div>
  );
}

export function WriteEmailConfirmation() {
  return (
    <div className="typewriter-container">
      <span id="txt-type">Confirm your email</span>
    </div>
  );
}

export function WritePassword() {
  return (
    <div className="typewriter-container">
      <span id="txt-type">Create a password</span>
    </div>
  );
}


export function WriteNewPassword() {
  return (
    <div className="typewriter-container">
      <span id="txt-type">Enter new password</span>
    </div>
  );
}

export function WriteConfirmPassword() {
  return (
    <div className="typewriter-container">
      <span id="txt-type">Confirm new password</span>
    </div>
  );
}