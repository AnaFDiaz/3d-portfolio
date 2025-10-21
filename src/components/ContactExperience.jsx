import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Computer } from "./Models/Computer-optimized";

const ContactExperience = () => {
  return (
    <div className="w-full h-full rounded overflow-hidden">
      <Canvas camera={{ position: [0, 3, 7], fov: 45 }}>
        <ambientLight intensity={0.5} color="#fff4e6" />
        <directionalLight intensity={2} position={[5, 5, 5]} color="#ffd9b3" />
        <directionalLight
          intensity={2.5}
          position={[5, 9, 1]}
          color="#ffd9b3"
          castShadow
        />

        <OrbitControls
          enableZoom={false}
          minPolarAngle={Math.PI / 5}
          maxPolarAngle={Math.PI / 2}
        />

        <group scale={[1, 1, 1]}>
          <mesh
            receiveShadow
            position={[0, -1.5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color="#a46b2d" />
          </mesh>
        </group>
        
        <group scale={0.03} position={[0, -1.5, -2]} castShadow>
          <Computer />
        </group>
      </Canvas>
    </div>
  );
};

export default ContactExperience;
