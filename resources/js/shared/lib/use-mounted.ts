import { useEffect, useState } from "react";

// false on the server and on the client's first render so hydration markup matches; true after mount.
export const useMounted = (): boolean => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
};
