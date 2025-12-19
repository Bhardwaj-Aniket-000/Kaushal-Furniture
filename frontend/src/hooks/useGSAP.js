import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export const useGSAP = (callback, dependencies = []) => {
  const contextRef = useRef();

  useLayoutEffect(() => {
    contextRef.current = gsap.context(() => {
      callback(gsap);
    });

    return () => contextRef.current.revert();
  }, dependencies);

  return contextRef;
};

export const useGSAPTimeline = (options = {}, dependencies = []) => {
  const timelineRef = useRef();

  useLayoutEffect(() => {
    timelineRef.current = gsap.timeline(options);

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, dependencies);

  return timelineRef;
};

export default useGSAP;
