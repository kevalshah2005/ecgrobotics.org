import { useState, useEffect } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TypingEffect = ({ text, speed = 100, delay = 0, className = "" }) => {
  // With reduced motion the full text is there from the first render: no typing
  const [reducedMotion] = useState(prefersReducedMotion);
  const [displayText, setDisplayText] = useState(reducedMotion ? text : "");
  const [index, setIndex] = useState(reducedMotion ? text.length : 0);
  const [startTyping, setStartTyping] = useState(false);
  const [isTypingDone, setIsTypingDone] = useState(false);

  useEffect(() => {
    const delayTimeout = setTimeout(() => {
      setStartTyping(true);
    }, delay);
    return () => clearTimeout(delayTimeout);
  }, [delay]);

  useEffect(() => {
    if (startTyping && index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex(index + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (index === text.length) {
      setIsTypingDone(true);
    }
  }, [index, text, speed, startTyping]);

  return (
    <span className={`${className} ${isTypingDone ? "cursor-hidden" : ""}`}>
      {displayText}
    </span>
  );
};

export default TypingEffect;
