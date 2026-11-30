import { useEffect, useState } from "react";

// Custom hook: downloads JSON from a URL and tells us the loading and error state.
function useFetch(url) {
  // result remembers which request it belongs to (url + attempt number)
  const [result, setResult] = useState({ url: null, attempt: 0, data: null, error: "" });
  const [attempt, setAttempt] = useState(0); // changing this runs the request again

  useEffect(() => {
    const controller = new AbortController(); // lets us cancel the request

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`The server answered with status ${response.status}.`);
        }
        return response.json();
      })
      .then((json) => {
        setResult({ url, attempt, data: json, error: "" });
      })
      .catch((err) => {
        if (err.name === "AbortError") {
          return; // the page was closed, nothing to show
        }
        setResult({ url, attempt, data: null, error: err.message || "Something went wrong." });
      });

    // Cleanup: cancel the request if the page changes before it finishes
    return () => controller.abort();
  }, [url, attempt]);

  // Loading means: the saved result does not belong to the current request yet
  const finished = result.url === url && result.attempt === attempt;

  function retry() {
    setAttempt((current) => current + 1);
  }

  return {
    data: finished ? result.data : null,
    loading: !finished,
    error: finished ? result.error : "",
    retry,
  };
}

export default useFetch;
