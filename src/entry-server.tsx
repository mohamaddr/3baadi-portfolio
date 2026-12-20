import { renderToString } from 'react-dom/server';
import App from './App';
import { ErrorBoundary } from './components/error-boundary';

// Use the same tree as the browser so the static page hydrates without replacing it.
export function render() {
  return renderToString(<ErrorBoundary><App /></ErrorBoundary>);
}
