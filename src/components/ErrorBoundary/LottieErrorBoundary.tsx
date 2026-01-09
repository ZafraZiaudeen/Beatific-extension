import React, { type ReactNode } from "react";

interface LottieErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class LottieErrorBoundary extends React.Component<LottieErrorBoundaryProps, State> {
  constructor(props: LottieErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Lottie Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          {this.props.fallback || (
            <div style={{ padding: "10px", color: "#999" }}>
              Animation failed to load
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default LottieErrorBoundary;
