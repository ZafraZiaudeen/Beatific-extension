import springOne from "@/assets/images/springOne.png";
import springOneX from "@/assets/images/springOneX.png";
import springTwo from "@/assets/images/springTwo.png";
import springTwoX from "@/assets/images/springTwoX.png";
import springThree from "@/assets/images/springThree.png";
import springThreeX from "@/assets/images/springThreeX.png";
import springFour from "@/assets/images/springFour.png";
import springFourX from "@/assets/images/springFourX.png";
import springFive from "@/assets/images/springFive.png";
import springFiveX from "@/assets/images/springFiveX.png";
import springFiveFirstItem from "@/assets/images/springFiveFirstItem.png";
import springFiveLastItem from "@/assets/images/springFiveLastItem.png";
import springSix from "@/assets/images/springSix.png";
import springSixX from "@/assets/images/springSixX.png";
import springSixFirstItem from "@/assets/images/springSixFirstItem.png";
import springSixLastItem from "@/assets/images/springSixLastItem.png";

export interface Spring {
    preview?: string;
    image?: string;
    maxWidth: number;
    height: number;
    marginLeft?: number;
    firstItem?: string;
    lastItem?: string;
}

export const springs: Spring[] = [
    {
        preview: springOne,
        image: springOneX,
        maxWidth: 87,
        height: 52.94
    },
    {
        preview: springTwo,
        image: springTwoX,
        maxWidth: 87,
        height: 50.86
    },
    {
        preview: springThree,
        image: springThreeX,
        maxWidth: 79,
        height: 48.39
    },
    {
        preview: springFour,
        image: springFourX,
        maxWidth: 87,
        marginLeft: 6.5,
        height: 45.13
    },
    {
        preview: springFive,
        image: springFiveX,
        firstItem: springFiveFirstItem,
        lastItem: springFiveLastItem,
        maxWidth: 63,
        marginLeft: 29.5,
        height: 41.27,
    },
    {
        preview: springSix,
        image: springSixX,
        firstItem: springSixFirstItem,
        lastItem: springSixLastItem,
        maxWidth: 87,
        height: 35.53,
    },
];

export default springs;
