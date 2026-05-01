import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Generic async data fetcher hook.
 * @param {Function} fetchFn - async function that returns { data }
 * @param {Array} deps - dependency array to re-run
 */
export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFn();
      setData(result.data);
    } catch (err) {
      if (err.name !== "CanceledError") {
        setError(
          err.response?.data?.detail || err.message || "Something went wrong"
        );
      }
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch: execute };
}
