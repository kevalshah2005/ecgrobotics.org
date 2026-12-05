import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, useGLTF } from '@react-three/drei';

const Model = ({ src }) => {
  const { scene } = useGLTF(src);
  return <primitive object={scene} />;
};

const GlbModel10195 = ({ src }) => (
  <Canvas camera={{ position: [3, 2, 3], fov: 45 }} style={{ width: '100%', height: '100%' }}>
    <Stage environment="city" intensity={0.6} adjustCamera>
      <Model src={src} />
    </Stage>
    <OrbitControls makeDefault autoRotate autoRotateSpeed={0.8} />
  </Canvas>
);

export default GlbModel10195;
