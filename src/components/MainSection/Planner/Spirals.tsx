import { useMemo } from "react";
import { useAppSelector } from "@/api/hooks";
import { springs } from "@/constants/springs";

interface SpiralsProps {
  winHeight: number;
}

const Spirals: React.FC<SpiralsProps> = ({ winHeight }) => {
  const springIndex = useAppSelector((state) => state.settings.springIndex);

  const spiralData = useMemo(() => {
    const height = winHeight - 72;
    const eightyPercent = height * 0.8;
    const springHeight = springs[springIndex]?.height || 51;
    const numSpirals = Math.floor(eightyPercent / springHeight);
    const spiralArray = [...Array(numSpirals).keys()];

    return { spiralArray, numSpirals };
  }, [winHeight, springIndex]);

  const getImage = (index: number) => {
    const isFirstItem = index === 0;
    const isLastItem = index === spiralData.numSpirals - 1;

    if (isFirstItem)
      return springs[springIndex]?.firstItem || springs[springIndex]?.image;
    if (isLastItem)
      return springs[springIndex]?.lastItem || springs[springIndex]?.image;
    return springs[springIndex]?.image;
  };

  return (
    <div className="flex flex-col">
      {spiralData.spiralArray.map((i, index) => (
        <img
          src={getImage(index)}
          alt="spiral"
          key={i}
          style={{
            maxWidth: springs[springIndex]?.maxWidth,
            marginLeft: springs[springIndex]?.marginLeft || 0,
          }}
        />
      ))}
    </div>
  );
};

export default Spirals;
