"use client";
import React from "react";
import { motion } from "motion/react";

export interface TestimonialItem {
  text: string;
  image?: string;
  initials?: string;
  name: string;
  role: string;
}

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, initials, name, role }, i) => (
                <div 
                  className="p-8 rounded-3xl border border-brand-lilac-light/35 bg-white/85 backdrop-blur-xs shadow-md shadow-brand-lilac-light/10 max-w-xs w-full hover:shadow-lg transition-all duration-300" 
                  key={i}
                >
                  <p className="font-sans text-brand-stone/85 text-xs sm:text-sm leading-relaxed italic">
                    "{text}"
                  </p>
                  <div className="flex items-center gap-3 mt-5">
                    {image ? (
                      <img
                        width={40}
                        height={40}
                        src={image}
                        alt={name}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 rounded-full object-cover border border-brand-lilac-light/40"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-brand-lilac-dark flex items-center justify-center text-white font-semibold font-serif text-xs">
                        {initials || name.substring(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div className="flex flex-col text-left">
                      <div className="font-serif font-semibold text-sm text-brand-stone leading-5">{name}</div>
                      <div className="font-sans text-xs text-brand-stone/60 leading-5">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
