"use client";

import { useEffect, useRef, useState } from "react";
import { ProductStill } from "./ProductStill";
import styles from "./product-still.module.css";

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 810;

export function ProductStillScale() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const update = () => {
      const width = frame.clientWidth || window.innerWidth;
      setScale(width / DESIGN_WIDTH);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className={styles.frame}
      style={{ height: DESIGN_HEIGHT * scale }}
    >
      <div
        className={styles.scaled}
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
        }}
      >
        <ProductStill />
      </div>
    </div>
  );
}
