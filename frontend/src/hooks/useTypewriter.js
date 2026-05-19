import { useEffect, useState } from "react";

export function useTypewriter(text, speed = 80) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    setDisplay("");
    setDone(false);

    const tick = () => {
      if (i < text.length) {
        setDisplay(text.slice(0, i + 1));
        i += 1;
        setTimeout(tick, speed);
      } else {
        setDone(true);
      }
    };

    const timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [text, speed]);

  return { display, done };
}
