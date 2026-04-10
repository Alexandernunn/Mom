import { motion } from "framer-motion";
import { Plane } from "lucide-react";

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function PlanetShape({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox={`0 0 ${size} ${size * 0.6}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx={size / 2}
        cy={size * 0.3}
        r={size * 0.22}
        fill="white"
        fillOpacity={0.15}
        stroke="white"
        strokeOpacity={0.5}
        strokeWidth={1.2}
      />
      <ellipse
        cx={size / 2}
        cy={size * 0.3}
        rx={size * 0.45}
        ry={size * 0.12}
        stroke="white"
        strokeOpacity={0.35}
        strokeWidth={1.2}
        fill="none"
      />
    </svg>
  );
}

interface FloatingElement {
  id: number;
  type: "plane" | "planet";
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  duration: number;
  delay: number;
  rotation: number;
  size: number;
  opacity: number;
}

function generateElements(count: number): FloatingElement[] {
  const elements: FloatingElement[] = [];
  const planeCount = Math.floor(count * 0.5);
  const planetCount = count - planeCount;

  for (let i = 0; i < planeCount; i++) {
    const edge = Math.floor(randomBetween(0, 4));
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;

    if (edge === 0) {
      startX = randomBetween(-15, -5);
      startY = randomBetween(0, 100);
      endX = randomBetween(105, 115);
      endY = randomBetween(0, 100);
    } else if (edge === 1) {
      startX = randomBetween(105, 115);
      startY = randomBetween(0, 100);
      endX = randomBetween(-15, -5);
      endY = randomBetween(0, 100);
    } else if (edge === 2) {
      startX = randomBetween(0, 100);
      startY = randomBetween(-10, -5);
      endX = randomBetween(0, 100);
      endY = randomBetween(105, 115);
    } else {
      startX = randomBetween(0, 100);
      startY = randomBetween(105, 115);
      endX = randomBetween(0, 100);
      endY = randomBetween(-10, -5);
    }

    const dx = endX - startX;
    const dy = endY - startY;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    elements.push({
      id: i,
      type: "plane",
      startX,
      startY,
      endX,
      endY,
      duration: randomBetween(12, 28),
      delay: randomBetween(0, 20),
      rotation: angle,
      size: randomBetween(18, 36),
      opacity: randomBetween(0.08, 0.22),
    });
  }

  for (let i = 0; i < planetCount; i++) {
    const edge = Math.floor(randomBetween(0, 4));
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;

    if (edge === 0) {
      startX = randomBetween(-20, -8);
      startY = randomBetween(0, 100);
      endX = randomBetween(108, 120);
      endY = randomBetween(0, 100);
    } else if (edge === 1) {
      startX = randomBetween(108, 120);
      startY = randomBetween(0, 100);
      endX = randomBetween(-20, -8);
      endY = randomBetween(0, 100);
    } else if (edge === 2) {
      startX = randomBetween(0, 100);
      startY = randomBetween(-10, -5);
      endX = randomBetween(0, 100);
      endY = randomBetween(108, 120);
    } else {
      startX = randomBetween(0, 100);
      startY = randomBetween(108, 120);
      endX = randomBetween(0, 100);
      endY = randomBetween(-10, -5);
    }

    elements.push({
      id: planeCount + i,
      type: "planet",
      startX,
      startY,
      endX,
      endY,
      duration: randomBetween(18, 40),
      delay: randomBetween(0, 25),
      rotation: randomBetween(-20, 20),
      size: randomBetween(40, 90),
      opacity: randomBetween(0.06, 0.18),
    });
  }

  return elements;
}

const elements = generateElements(20);

export function ExperiencesBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute"
          style={{
            left: `${el.startX}%`,
            top: `${el.startY}%`,
            opacity: el.opacity,
          }}
          animate={{
            left: [`${el.startX}%`, `${el.endX}%`],
            top: [`${el.startY}%`, `${el.endY}%`],
          }}
          transition={{
            duration: el.duration,
            delay: el.delay,
            repeat: Infinity,
            ease: "linear",
            repeatType: "loop",
          }}
        >
          {el.type === "plane" ? (
            <Plane
              style={{
                width: el.size,
                height: el.size,
                color: "white",
                transform: `rotate(${el.rotation}deg)`,
              }}
            />
          ) : (
            <div style={{ transform: `rotate(${el.rotation}deg)` }}>
              <PlanetShape size={el.size} />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
