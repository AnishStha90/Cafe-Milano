import { useEffect, useState } from 'react';

/**
 * Loads data from the API with an offline fallback, so public pages always render.
 * `loader` receives `{ signal }` for cancellation.
 */
export default function useApiResource(loader, fallback, deps = []) {
  const [state, setState] = useState({ data: fallback, loading: true, error: null, fromFallback: false });

  useEffect(() => {
    const controller = new AbortController();
    loader({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        // Use the fallback when the API returns nothing, the wrong type, or an empty list.
        const wrongType = data == null || (Array.isArray(fallback) && !Array.isArray(data));
        const empty = Array.isArray(data) && data.length === 0 && Array.isArray(fallback) && fallback.length > 0;
        const useFallback = wrongType || empty;
        setState({ data: useFallback ? fallback : data, loading: false, error: null, fromFallback: useFallback });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setState({ data: fallback, loading: false, error: error.normalised || error, fromFallback: true });
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
