"use client";

import {motion} from "framer-motion";
import {ArrowDownRight, Braces, Command, Layers3, Workflow} from "lucide-react";

export function HeroVisual({label}: {label: string}) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <motion.div
        className="visual-core"
        animate={{rotate: 360}}
        transition={{duration: 44, repeat: Infinity, ease: "linear"}}
      >
        <div className="core-inner"><Braces size={42} strokeWidth={1.2} /></div>
      </motion.div>
      <motion.div className="float-card card-top" animate={{y: [0, -9, 0]}} transition={{duration: 5, repeat: Infinity}}>
        <Command size={15} /><span>Clean abstractions</span>
      </motion.div>
      <motion.div className="float-card card-bottom" animate={{y: [0, 8, 0]}} transition={{duration: 6, repeat: Infinity}}>
        <Layers3 size={15} /><span>Systems thinking</span>
      </motion.div>
      <div className="visual-caption"><Workflow size={14} /> {label}</div>
      <ArrowDownRight className="visual-arrow" size={26} strokeWidth={1.2} />
    </div>
  );
}
