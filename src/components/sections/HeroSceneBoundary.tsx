import { Component, type ErrorInfo, type ReactNode } from "react";

interface HeroSceneBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface HeroSceneBoundaryState {
  hasError: boolean;
}

export class HeroSceneBoundary extends Component<HeroSceneBoundaryProps, HeroSceneBoundaryState> {
  state: HeroSceneBoundaryState = { hasError: false };

  static getDerivedStateFromError(): HeroSceneBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Hero 3D scene failed; showing its static fallback.", error, info.componentStack);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
