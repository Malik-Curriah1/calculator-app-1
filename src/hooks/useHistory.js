import { useState, useCallback } from 'react';

export default function useHistory(initial = []) {
  const [history, setHistory] = useState(initial);

  const push = useCallback((entry) => {
    setHistory((h) => [entry, ...h].slice(0, 50)); // keep up to 50 entries
  }, []);

  const clear = useCallback(() => setHistory([]), []);

  const removeAt = useCallback((index) => {
    setHistory((h) => h.filter((_, i) => i !== index));
  }, []);

  return { history, push, clear, removeAt };
}


