// src/components/AnimatedSection.tsx
import { motion } from "motion/react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export default function AnimatedSection({ 
  children, 
  delay = 0,
  direction = "up" 
}: AnimatedSectionProps) {
  // Define animation direction
  const getInitialPosition = () => {
    switch (direction) {
      case "up": return { y: 50 };
      case "down": return { y: -50 };
      case "left": return { x: 50 };
      case "right": return { x: -50 };
      default: return { y: 50 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getInitialPosition() }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, amount: 0.2 }} // Triggers when 20% visible
    >
      {children}
    </motion.div>
  );
}