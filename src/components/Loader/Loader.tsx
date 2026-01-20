const Loader: React.FC = () => {
  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes grow {
              0%, 100% {
                transform: scale(0);
              }
              50% {
                transform: scale(1);
              }
            }
          `,
        }}
      />

      <div className="h-12 origin-bottom -translate-y-1/5">
        <div
          className="inline-block w-9 h-3 mx-[-8px] rounded-full bg-gray-300"
          style={{
            animation: "grow 1.5s linear infinite",
            animationDelay: "0.2s",
          }}
        />

        <div
          className="inline-block w-9 h-3 mx-[-8px] rounded-full bg-pink-300"
          style={{
            animation: "grow 1.5s linear infinite",
            animationDelay: "0.85s",
          }}
        />
      </div>
    </>
  );
};

export default Loader;
