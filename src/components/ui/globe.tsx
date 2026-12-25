"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { MeshPhongMaterial, type AmbientLight, type Group } from "three";
import ThreeGlobe from "three-globe";
import countries from "@/data/globe.json";
import { site } from "@/content/site";

const routes = [
  { order: 1, startLat: -19.885592, startLng: -43.951191, endLat: -22.9068, endLng: -43.1729, altitude: 0.1, tone: "cyan" },
  { order: 1, startLat: 28.6139, startLng: 77.209, endLat: 3.139, endLng: 101.6869, altitude: 0.2, tone: "blue" },
  { order: 1, startLat: -19.885592, startLng: -43.951191, endLat: -1.303396, endLng: 36.852443, altitude: 0.5, tone: "indigo" },
  { order: 2, startLat: 1.3521, startLng: 103.8198, endLat: 35.6762, endLng: 139.6503, altitude: 0.2, tone: "cyan" },
  { order: 2, startLat: 51.5072, startLng: -0.1276, endLat: 3.139, endLng: 101.6869, altitude: 0.3, tone: "blue" },
  { order: 2, startLat: -15.785493, startLng: -47.909029, endLat: 36.162809, endLng: -115.119411, altitude: 0.3, tone: "indigo" },
  { order: 3, startLat: -33.8688, startLng: 151.2093, endLat: 22.3193, endLng: 114.1694, altitude: 0.3, tone: "cyan" },
  { order: 3, startLat: 21.3099, startLng: -157.8581, endLat: 40.7128, endLng: -74.006, altitude: 0.3, tone: "blue" },
  { order: 3, startLat: -6.2088, startLng: 106.8456, endLat: 51.5072, endLng: -0.1276, altitude: 0.3, tone: "indigo" },
  { order: 4, startLat: 11.986597, startLng: 8.571831, endLat: -15.595412, endLng: -56.05918, altitude: 0.5, tone: "cyan" },
  { order: 4, startLat: -34.6037, startLng: -58.3816, endLat: 22.3193, endLng: 114.1694, altitude: 0.7, tone: "blue" },
  { order: 4, startLat: 51.5072, startLng: -0.1276, endLat: 48.8566, endLng: -2.3522, altitude: 0.1, tone: "indigo" },
  { order: 5, startLat: 14.5995, startLng: 120.9842, endLat: 51.5072, endLng: -0.1276, altitude: 0.3, tone: "cyan" },
  { order: 5, startLat: 1.3521, startLng: 103.8198, endLat: -33.8688, endLng: 151.2093, altitude: 0.2, tone: "blue" },
  { order: 5, startLat: 34.0522, startLng: -118.2437, endLat: 48.8566, endLng: -2.3522, altitude: 0.2, tone: "indigo" },
  { order: 6, startLat: -15.432563, startLng: 28.315853, endLat: 1.094136, endLng: -63.34546, altitude: 0.7, tone: "cyan" },
  { order: 6, startLat: 37.5665, startLng: 126.978, endLat: 35.6762, endLng: 139.6503, altitude: 0.1, tone: "blue" },
  { order: 6, startLat: 22.3193, startLng: 114.1694, endLat: 51.5072, endLng: -0.1276, altitude: 0.3, tone: "indigo" },
  { order: 7, startLat: -19.885592, startLng: -43.951191, endLat: -15.595412, endLng: -56.05918, altitude: 0.1, tone: "cyan" },
  { order: 7, startLat: 48.8566, startLng: -2.3522, endLat: 52.52, endLng: 13.405, altitude: 0.1, tone: "blue" },
  { order: 7, startLat: 52.52, startLng: 13.405, endLat: 34.0522, endLng: -118.2437, altitude: 0.2, tone: "indigo" },
  { order: 8, startLat: -8.833221, startLng: 13.264837, endLat: -33.936138, endLng: 18.436529, altitude: 0.2, tone: "cyan" },
  { order: 8, startLat: 49.2827, startLng: -123.1207, endLat: 52.3676, endLng: 4.9041, altitude: 0.2, tone: "blue" },
  { order: 8, startLat: 1.3521, startLng: 103.8198, endLat: 40.7128, endLng: -74.006, altitude: 0.5, tone: "indigo" },
  { order: 9, startLat: 51.5072, startLng: -0.1276, endLat: 34.0522, endLng: -118.2437, altitude: 0.2, tone: "cyan" },
  { order: 9, startLat: 22.3193, startLng: 114.1694, endLat: -22.9068, endLng: -43.1729, altitude: 0.7, tone: "blue" },
  { order: 9, startLat: 1.3521, startLng: 103.8198, endLat: -34.6037, endLng: -58.3816, altitude: 0.5, tone: "indigo" },
  { order: 10, startLat: -22.9068, startLng: -43.1729, endLat: 28.6139, endLng: 77.209, altitude: 0.7, tone: "cyan" },
  { order: 10, startLat: 34.0522, startLng: -118.2437, endLat: 31.2304, endLng: 121.4737, altitude: 0.3, tone: "blue" },
  { order: 10, startLat: -6.2088, startLng: 106.8456, endLat: 52.3676, endLng: 4.9041, altitude: 0.3, tone: "indigo" },
  { order: 11, startLat: 41.9028, startLng: 12.4964, endLat: 34.0522, endLng: -118.2437, altitude: 0.2, tone: "cyan" },
  { order: 11, startLat: -6.2088, startLng: 106.8456, endLat: 31.2304, endLng: 121.4737, altitude: 0.2, tone: "blue" },
  { order: 11, startLat: 22.3193, startLng: 114.1694, endLat: 1.3521, endLng: 103.8198, altitude: 0.2, tone: "indigo" },
  { order: 12, startLat: 34.0522, startLng: -118.2437, endLat: 37.7749, endLng: -122.4194, altitude: 0.1, tone: "cyan" },
  { order: 12, startLat: 35.6762, startLng: 139.6503, endLat: 22.3193, endLng: 114.1694, altitude: 0.2, tone: "blue" },
  { order: 12, startLat: 22.3193, startLng: 114.1694, endLat: 34.0522, endLng: -118.2437, altitude: 0.3, tone: "indigo" },
  { order: 13, startLat: 52.52, startLng: 13.405, endLat: 22.3193, endLng: 114.1694, altitude: 0.3, tone: "cyan" },
  { order: 13, startLat: 11.986597, startLng: 8.571831, endLat: 35.6762, endLng: 139.6503, altitude: 0.3, tone: "blue" },
  { order: 13, startLat: -22.9068, startLng: -43.1729, endLat: -34.6037, endLng: -58.3816, altitude: 0.1, tone: "indigo" },
  { order: 14, startLat: -33.936138, startLng: 18.436529, endLat: 21.395643, endLng: 39.883798, altitude: 0.3, tone: "cyan" },
 ] as const;

// Rendering settings from the Aceternity GitHub Globe demo.
function GlobeScene({ active, onReady }: { active: boolean; onReady: () => void }) {
  const group = useRef<Group>(null);
  const globe = useRef<ThreeGlobe | null>(null);
  const ringPoints = useRef<Array<{ lat: number; lng: number; color: string }>>([]);
  const invalidate = useThree((state) => state.invalidate);
  const motion = useRef(false);
  useFrame((_, delta) => {
    if (!active || !motion.current || !group.current) return;
    group.current.rotation.y = (group.current.rotation.y + Math.min(delta, 0.05) * 0.10) % (2 * Math.PI);
    invalidate();
  });

  useEffect(() => {
    const parent = group.current;
    if (!parent) return;
    const styles = getComputedStyle(document.documentElement);
    const color = (token: string) => styles.getPropertyValue(token).trim();
    const palette = {
      cyan: color("--globe-route-cyan"),
      blue: color("--globe-route-blue"),
      indigo: color("--globe-route-indigo"),
    };
    const coloredRoutes = routes.map(({ tone, ...route }) => ({ ...route, color: palette[tone] }));
    const routePoints = Array.from(new Map(coloredRoutes.flatMap((route) => [
      { lat: route.startLat, lng: route.startLng, color: route.color },
      { lat: route.endLat, lng: route.endLng, color: route.color },
    ]).map((point) => [`${point.lat},${point.lng}`, point])).values());
    ringPoints.current = routePoints.filter((_, index) => index % 7 === 0);
    const material = new MeshPhongMaterial({ color: color("--globe-surface"), emissive: color("--globe-surface"), emissiveIntensity: 0.1, shininess: 0.9 });
    const scene = new ThreeGlobe({ animateIn: false })
      .globeMaterial(material)
      .onGlobeReady(() => { onReady(); invalidate(); })
      .hexPolygonsData(countries.features)
      .hexPolygonResolution(3)
      .hexPolygonsTransitionDuration(0)
      .hexPolygonMargin(0.7)
      .hexPolygonColor(() => color("--globe-land"))
      .showAtmosphere(true)
      .atmosphereColor(color("--globe-atmosphere"))
      .atmosphereAltitude(0.1)
      .arcsData(coloredRoutes)
      .arcColor("color")
      .arcAltitude("altitude")
      .arcStroke(0.3)
      .arcsTransitionDuration(0)
      .pointsData([...routePoints, { ...site.location, color: palette.cyan }])
      .pointColor("color")
      .pointsMerge(true)
      .pointAltitude(0)
      .pointsTransitionDuration(0)
      .pointRadius(2)
      .ringColor("color")
      .ringMaxRadius(3)
      .ringPropagationSpeed(3)
      .ringRepeatPeriod(900);
    scene.rotation.set(0.18, -1.89, 0);
    globe.current = scene;
    parent.add(scene);
    invalidate();
    return () => {
      globe.current = null;
      scene._destructor();
      parent.remove(scene);
      material.dispose();
    };
  }, [invalidate, onReady]);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      const scene = globe.current;
      if (!scene) return;
      const reduced = preference.matches;
      motion.current = active && !reduced;
      scene
        .arcDashLength(reduced ? 1 : 0.9)
        .arcDashGap(reduced ? 0 : 15)
        .arcDashInitialGap(reduced ? 0 : "order")
        .arcDashAnimateTime(reduced ? 0 : 1000)
        .ringsData(reduced ? [] : ringPoints.current);
      if (motion.current) scene.resumeAnimation();
      else scene.pauseAnimation();
      invalidate();
    }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [active, invalidate]);

  return <group ref={group} />;
}

function ThemeAmbientLight() {
  const light = useRef<AmbientLight>(null);

  useEffect(() => {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--globe-light").trim();
    light.current?.color.set(color);
  }, []);

  return <ambientLight ref={light} intensity={0.6} />;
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
        className="pointer-events-none [mask-image:linear-gradient(to_bottom,black_64%,transparent_96%)]"
        camera={{ position: [0, 0, 300], fov: 50, near: 1, far: 1800 }}
        dpr={[1, 1.75]}
        frameloop="demand"
        gl={{ powerPreference: "low-power", antialias: true }}
        fallback={null}
      >
        <ThemeAmbientLight />
        <directionalLight position={[-400, 100, 400]} />
        <directionalLight position={[-200, 500, 200]} />
        <pointLight position={[-200, 500, 200]} intensity={0.8} />
        <group rotation={rotation}>
          <GlobeScene active={active && !dragging} onReady={onReady} />
        </group>
      </Canvas>
    </div>
  );
}
