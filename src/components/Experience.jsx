import { CameraControls, Environment, Gltf, OrbitControls, useGLTF } from "@react-three/drei";
import { Godray } from "./Godray";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { degToRad } from "three/src/math/MathUtils.js";

export const Experience = () => {
  const controls = useThree((state) => state.controls);
  const animate = async () => {
    controls.setLookAt(0, 0.5, -5, 0, 1.5, -2);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    controls.smoothTime = 0.8;
    await controls.setLookAt(5, 2, -5, 0, 2, -2, true);
    controls.smoothTime = 0.4;
    await controls.setLookAt(-5, 0.5, 5, -1, 2, -2, true);
  };
  useEffect(() => {
    if (!controls) {
      return;
    }
    animate();
  }, [controls]);

  return (
    <>
   <CameraControls
        makeDefault
        maxDistance={8}
        minDistance={1}
        minPolarAngle={0}
        maxPolarAngle={degToRad(110)}
      />
      <Godray
        settings={{
          position: [0, 4.8, -6.7],
          rotation: [-0.76, 0, 0],
          color: "#aa9f85",
          topRadius: 2.1,
          bottomRadius: 2.2,
          height: 14.4,
          timeSpeed: 0.08,
          noiseScale: 4.4,
          smoothBottom: 0.42,
          smoothTop: 0.81,
          fresnelPower: 2.8,
        }}
      />
      <Gltf src="models/godray.glb" position-y={-1} />
      <ambientLight intensity={1} />
    </>
  );
};
