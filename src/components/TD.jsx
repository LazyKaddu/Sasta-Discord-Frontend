import React, { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const Model = ({ url, scale, rotate, color }) => {
  const { scene } = useGLTF(url);

  useEffect(() => {
    if (!color) return;
    scene.traverse((child) => {
      if (child.isMesh && child.material && child.material.color) {
        child.material.color.set(color);
      }
    });
  }, [scene, color]);

  return (
    <primitive
      object={scene}
      scale={[scale, scale, scale]}
      rotation={rotate}
    />
  );
};

const TD = ({ url, scale, rotate, movable, color }) => {
  return (
    <Canvas
      style={{ width: "100%", height: "100%", cursor: "grab" }}
      camera={{ position: [0, 0, 5], fov: 45 }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 6, 4]} intensity={2} />
      <Model url={url} scale={scale} rotate={rotate} color={color} />
      {movable && <OrbitControls enableZoom={false} />}
    </Canvas>
  );
};

export default TD;
