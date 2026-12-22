import { useEffect, useState } from 'react';

const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
};

const useStoredState = (key, fallback) => {
  const [value, setValue] = useState(() => read(key, fallback));

  const save = () => localStorage.setItem(key, JSON.stringify(value));

  useEffect(save, [key, value]);

  return [value, setValue];
};

export default useStoredState;
