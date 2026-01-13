
export function useLottieAnimation(animationData: Record<string, unknown>) {
  return JSON.parse(JSON.stringify(animationData)) as Record<string, unknown>;
}
