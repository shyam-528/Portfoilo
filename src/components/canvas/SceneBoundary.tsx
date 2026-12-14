import { Component, type PropsWithChildren } from "react";

type SceneBoundaryProps = PropsWithChildren<{ onSceneError?: () => void }>;

class SceneBoundary extends Component<SceneBoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onSceneError?.();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default SceneBoundary;
