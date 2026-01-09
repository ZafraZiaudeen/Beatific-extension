/**
 * Custom hook to safely handle Lottie animation data
 * Prevents "Cannot add property __complete, object is not extensible" error
 * by creating a deep copy of imported animation data
 */
export function useLottieAnimation(animationData: Record<string, unknown>) {
  // Create a deep copy to avoid "object is not extensible" errors
  return JSON.parse(JSON.stringify(animationData)) as Record<string, unknown>;
}
