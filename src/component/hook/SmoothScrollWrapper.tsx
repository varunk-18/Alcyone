// src/components/SmoothScrollWrapper.tsx
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { useSmoothScroll } from "../../utils/hooks/useSmoothScroll";

type Props = {
  children: ReactNode;
};

const SmoothScrollWrapper = ({ children }: Props) => {
  const jsScrollRef = useRef<HTMLDivElement>(null);
  const { init } = useSmoothScroll();

  useEffect(() => {
    if (jsScrollRef.current) {
      const cleanup = init(jsScrollRef.current);
      return cleanup;
    }
  }, []);

  return (
    <div className="js-scroll" ref={jsScrollRef}>
      {children}
    </div>
  );
};

export default SmoothScrollWrapper;
