import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
} from "@react-three/drei";

import FloatingSphere from "./FloatingSphere";
import Lights from "./Lights";

// Browsers with hardware acceleration off or a blocklisted GPU can't create
// a WebGL context; without this check the whole page crashes.
function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const webglSupported = typeof document !== "undefined" && hasWebGL();

export default function SphereCanvas() {
  if (!webglSupported) return <div className="h-[600px] w-full" />;

  return (
    <div className="h-[600px] w-full">
      <Canvas camera={{ position: [0, 0, 6] }}>
        <Lights />

        <Float
          speed={2}
          rotationIntensity={1.5}
          floatIntensity={2}
        >
          <FloatingSphere />
        </Float>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={2}
        />
      </Canvas>
    </div>
  );
}