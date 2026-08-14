import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom hook for managing GSAP animations with automatic context cleanup.
 * @param {Function} callback - Animation logic function receiving gsap context
 * @param {Array} dependencies - React dependency array
 */
export const useGsap = (callback, dependencies = []) => {
  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      callback(gsap, scopeRef.current);
    }, scopeRef);

    return () => ctx.revert();
  }, dependencies);

  return scopeRef;
};

export default useGsap;
