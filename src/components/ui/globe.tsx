"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { MeshPhongMaterial, type Group } from "three";
import ThreeGlobe from "three-globe";
import countries from "@/data/globe.json";
import { site } from "@/content/site";

// Adapted from the Aceternity Globe registry component.
function GlobeScene({ active, onReady }: { active: boolean; onReady: () => void }) {
  const group = useRef<Group>(null);
  const invalidate = useThree((state) => state.invalidate);
  const motion = useRef(false);


  useFrame((_, delta) => {
    if (!active || !motion.current || !group.current) return;
    group.current.rotation.y = (group.current.rotation.y + Math.min(delta, 0.05) * 0.16) % (2 * Math.PI);
    invalidate();
  });

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      motion.current = !preference.matches;
      invalidate();
    }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [invalidate]);

  useEffect(() => { if (active) invalidate(); }, [active, invalidate]);

  useEffect(() => {
    const parent = group.current;
    if (!parent) return;
    const material = new MeshPhongMaterial({ color: "#182447" });
    const scene = new ThreeGlobe({ animateIn: false })
      .globeMaterial(material)
      .onGlobeReady(() => { onReady(); invalidate(); })
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonsTransitionDuration(0)
      .hexPolygonMargin(0.6)
      .hexPolygonColor(() => "#738bd5")
      .showAtmosphere(true)
      .atmosphereColor("#536abe")
      .atmosphereAltitude(0.12)
      .pointsData([site.location])
      .pointColor(() => "#ffd78a")
      .pointAltitude(0.02)
      .pointsTransitionDuration(0)
      .pointRadius(1.65);
    scene.rotation.set(0.30, -1.49, 0);
    parent.add(scene);
    invalidate();
    return () => {
      scene._destructor();
      parent.remove(scene);
      material.dispose();
    };
  }, [invalidate, onReady]);

  return <group ref={group} />;
}

export function Globe({ active, onReady }: { active: boolean; onReady: () => void }) {
  const [rotation, setRotation] = useState<[number, number, number]>([0, 0, 0]);
  const [dragging, setDragging] = useState(false);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);

  function turn(dx: number, dy: number) {
    setRotation(([pitch, yaw]) => [
      Math.max(-0.85, Math.min(0.85, pitch + dy)),
      (yaw + dx) % (2 * Math.PI),
      0,
    ]);
  }

  return (
    <div
      role="group"
      aria-label="Globe. Drag or use the left and right arrow keys to rotate."
      tabIndex={0}
      className="h-full touch-pan-y cursor-grab select-none rounded-full active:cursor-grabbing"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
      }}
      onPointerMove={(event) => {
        const last = pointer.current;
        if (last?.id !== event.pointerId) return;
        turn((event.clientX - last.x) * 0.008, (event.clientY - last.y) * 0.008);
        pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }}
      onLostPointerCapture={() => {
        pointer.current = null;
        setDragging(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        turn(event.key === "ArrowLeft" ? -0.15 : 0.15, 0);
      }}
    >
      <Canvas
        className="pointer-events-none"
        camera={{ position: [0, 0, 315], fov: 48, near: 1, far: 1000 }}
        dpr={1}
        frameloop="demand"
        gl={{ powerPreference: "low-power", antialias: false }}
        fallback={null}
      >
        <ambientLight intensity={1.6} />
        <group rotation={rotation}>
          <GlobeScene active={active && !dragging} onReady={onReady} />
        </group>
      </Canvas>
    </div>
  );
}