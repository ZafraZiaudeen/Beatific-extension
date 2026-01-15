export interface ColorTheme {
    name: "white" | "black";
    background: string;
    text: string;
    borders: string;
    darkBorder: string;
    lightBorderWidth: string;
    lightBorderColor: string;
    lightBorderStyle: string;
    lightBorderToplessWidth: string;
    darkBg: string;
    datePickerBg: string;
    waterBg: string;
    dateContainerFill: string;
    mainThreeToDoBg: string;
    dateBg: string;
    dateBorder: string;
    monthActiveFill: string;
    monthFontColor: string;
    dateActiveFill: string;
    dateFontColor: string;
    inputText: string;
    svgColor: string;
    waterDropBorder?: string;
    waterHrBg: string;
    happyHrBg: string;
    previousPageTwo: string;
    previousPageThree: string;
    waterScaleBorder: string;
    darkBottomBg: string;
}

export const colorThemes: ColorTheme[] = [
    {
        name: "white",
        background: "#FFFFFF",
        text: "#000",
        borders: "0.5px solid #575757",
        darkBorder: "1px solid #000000",
        lightBorderWidth: "0.5px",
        lightBorderColor: "#D8D8D8",
        lightBorderStyle: "solid",
        lightBorderToplessWidth: "0 1px 1px 1px",
        darkBg: "#FDFBFF",
        datePickerBg: "#FFF4F4",
        waterBg: "#F8FDFF",
        dateContainerFill: "#000000", // date display
        mainThreeToDoBg: "#FAFCF7",
        dateBg: "#FFFFFF",
        dateBorder: "#FFE0E0",
        monthActiveFill: "#000000",
        monthFontColor: "#D94F9F",
        dateActiveFill: "#000000",
        dateFontColor: "#D94F9F",
        inputText: "#2d0a4b",
        svgColor: "#000",
        waterDropBorder: "1px solid #B4D6FF",
        waterHrBg: "#B4D6FF",
        happyHrBg: "#FFDDF1",
        previousPageTwo: "#fff",
        previousPageThree: "#fff",
        waterScaleBorder: "#D2E1EA",
        darkBottomBg: "#FAFAFA",
    },
    {
        name: "black",
        background: "#080808",
        text: "#FFFFFF",
        borders: "2px solid #1A1A1A",
        darkBorder: "2px solid #444444",
        lightBorderWidth: "0.5px",
        lightBorderColor: "#1A1A1A",
        lightBorderStyle: "solid",
        lightBorderToplessWidth: "0 1px 1px 1px",
        darkBg: "#000000",
        datePickerBg: "#000000",
        waterBg: "#080808",
        mainThreeToDoBg: "#080808",
        dateContainerFill: "#2E2E2E", // date Display
        dateBg: "#191919",
        dateBorder: "#2C2C2C",
        monthActiveFill: "#FFFFFF",
        monthFontColor: "#d94f9f",
        dateActiveFill: "#000000",
        dateFontColor: "#FFFFFF",
        inputText: "#FFFFFF",
        svgColor: "#575757",
        waterHrBg: "#B4D6FF",
        happyHrBg: "#FFDDF1",
        previousPageTwo: "#1A1A1A",
        previousPageThree: "#2E2E2E",
        waterScaleBorder: "#fff",
        darkBottomBg: "#000",
    },
];

export default colorThemes;
