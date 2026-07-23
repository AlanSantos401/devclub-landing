import { motion } from "framer-motion";

const rings = [180, 280, 390, 500];

export function Rings() {
  return (
    <>
      {rings.map((size, index) => (
        <motion.div
          key={size}
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 45 + index * 8,
            ease: "linear",
          }}
          className="
            absolute
            left-1/2
            top-1/2
            rounded-full
            border
            border-primary/10
          "
          style={{
            width: size,
            height: size,
            marginLeft: -size / 2,
            marginTop: -size / 2,
          }}
        />
      ))}
    </>
  );
}