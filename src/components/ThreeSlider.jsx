import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

export default function ThreeSlider() {
  return (
    <div className="h-[500px] w-full bg-primary relative overflow-hidden">

      {/* CANVAS BACKGROUND */}
      <div className="absolute inset-0 opacity-50 -z-10 pointer-events-none">
        <Canvas>
          <ambientLight intensity={1} />
          <pointLight position={[10, 10, 10]} />
          <Float speed={4} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1, 100, 100]} scale={2.4}>
              <MeshDistortMaterial color="#f97316" speed={3} distort={0.5} />
            </Sphere>
          </Float>
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* TEXT CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
          DAIVASANKALPAM
        </h1>

        <p className="text-lg opacity-80 max-w-2xl italic">
          "Bridging Spiritual Traditions with Modern Media Excellence"
        </p>

        <p className="mt-4 text-sm font-bold text-secondary uppercase tracking-[0.3em]">
          Operated by Byte Bridge Enterprises
        </p>
      </div>

    </div>
  );
}
