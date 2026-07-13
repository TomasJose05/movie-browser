import { useState, useEffect } from 'react';

/**
 * Runs an async function and tracks its loading / error / data state.
 * Re-runs whenever `deps` change, and ignores stale responses if the component
 * unmounts or the dependencies change mid-flight (prevents race conditions).
 *
 * @param {() => Promise<any>} asyncFn  function that returns the data promise
 * @param {any[]} deps                  dependency array, like useEffect
 */
export function useFetch(asyncFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    asyncFn()
      .then((result) => active && setData(result))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
