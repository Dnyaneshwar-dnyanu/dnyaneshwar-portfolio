import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

export default function NumberCounter({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const valueStr = String(value);

  // Extract numeric value
  const numericValue = parseFloat(valueStr.match(/[0-9.]+/)?.[0] || "0");

  // Everything except the first number becomes suffix
  const suffix = valueStr.replace(/[0-9.]+/, "");

  const decimals = Number.isInteger(numericValue) ? 0 : 2;

  const motionValue = useMotionValue(0);

  const springValue = useSpring(motionValue, {
    stiffness: 80,
    damping: 20,
  });

  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, numericValue, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(latest.toFixed(decimals));
    });

    return unsubscribe;
  }, [springValue, decimals]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}