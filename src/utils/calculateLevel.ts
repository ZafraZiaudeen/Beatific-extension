export const calculateLevel = (points: number): number => {
    const total = 30;
    const progress = (points / total) * 100;

    if (progress >= 83) return 6;
    if (progress >= 66.4) return 5;
    if (progress >= 49.8) return 4;
    if (progress >= 33.2) return 3;
    if (progress >= 16.6) return 2;
    return 1;
};
