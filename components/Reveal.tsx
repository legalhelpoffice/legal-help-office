"use client";
import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
export default function Reveal({children,className="",delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const reduceMotion=useReducedMotion();
 return <motion.div className={className} initial={reduceMotion?{opacity:1}:{opacity:0,y:34,scale:.985}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.12}} transition={{duration:reduceMotion?0:.82,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>
}
