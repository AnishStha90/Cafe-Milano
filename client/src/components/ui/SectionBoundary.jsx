import { Component } from 'react';

/**
 * Catches a crash inside one part of a page so the rest of the page still renders.
 * In development the failed part shows a small notice; on the live site it is simply left out.
 */
export default class SectionBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(`[${this.props.name || 'section'}] failed to render`, error, info?.componentStack);
  }

  componentDidUpdate(prevProps) {
    // Let a new page (or changed content) try again.
    if (this.state.failed && prevProps.resetKey !== this.props.resetKey) this.setState({ failed: false });
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    if (!import.meta.env.DEV) return null;
    return (
      <div role="alert" className="container-editorial py-6 font-ui text-sm text-milano-red">
        “{this.props.name || 'This section'}” could not be shown. See the browser console for details.
      </div>
    );
  }
}
