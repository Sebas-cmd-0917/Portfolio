import { motion, useReducedMotion } from "framer-motion";

export default function WavingHand() {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      style={{display:"inline-block",transformOrigin:"70% 70%",marginLeft:"10px",fontStyle:"normal"}}
      animate={reduce?undefined:{rotate:[0,18,-8,18,-4,12,0]}}
      transition={{duration:1.6,repeat:Infinity,repeatDelay:2.4,ease:"easeInOut"}}
    >👋</motion.span>
  );
}
