import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

// Helper alias to avoid JSX-transform interference from the visual-edits babel plugin
// on Three.js intrinsic elements (mesh, group, spotLight, etc.)
const h = React.createElement;

function IPhoneMesh({ accentColor = '#4DB3FF' }) {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.4) * 0.35;
    group.current.rotation.x = Math.sin(t * 0.3) * 0.06;
    group.current.position.y = Math.sin(t * 0.6) * 0.05;
  });

  // Body (titanium frame)
  const body = h(
    RoundedBox,
    { args: [1.65, 3.4, 0.22], radius: 0.18, smoothness: 6, castShadow: true, receiveShadow: true },
    h('meshPhysicalMaterial', {
      color: '#2A2D33',
      metalness: 1,
      roughness: 0.28,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    })
  );

  // Glass screen front
  const screen = h(
    RoundedBox,
    { args: [1.55, 3.28, 0.005], radius: 0.16, smoothness: 6, position: [0, 0, 0.115] },
    h('meshPhysicalMaterial', {
      color: '#070A0F',
      metalness: 0.2,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      emissive: new THREE.Color('#0a1320'),
      emissiveIntensity: 0.35,
    })
  );

  // Dynamic Island
  const dynamicIsland = h(
    'mesh',
    { position: [0, 1.42, 0.122] },
    h('boxGeometry', { args: [0.42, 0.11, 0.001] }),
    h('meshBasicMaterial', { color: '#000000' })
  );

  // Screen color tint
  const screenTint = h(
    'mesh',
    { position: [0, 0, 0.118] },
    h('planeGeometry', { args: [1.46, 3.18] }),
    h('meshBasicMaterial', { color: accentColor, transparent: true, opacity: 0.06 })
  );

  // Camera bump
  const cameraBump = h(
    RoundedBox,
    { args: [0.92, 0.92, 0.08], radius: 0.18, smoothness: 6, position: [-0.32, 1.0, -0.16] },
    h('meshPhysicalMaterial', { color: '#1B1D22', metalness: 1, roughness: 0.35 })
  );

  // Lenses
  const lensPositions = [
    [-0.18, 1.18, -0.205],
    [-0.18, 0.82, -0.205],
    [-0.5, 1.18, -0.205],
  ];
  const lenses = lensPositions.map((pos, i) =>
    h(
      'group',
      { key: `lens-${i}`, position: pos },
      h(
        'mesh',
        { rotation: [Math.PI / 2, 0, 0] },
        h('cylinderGeometry', { args: [0.16, 0.16, 0.07, 32] }),
        h('meshPhysicalMaterial', { color: '#0a0a0a', metalness: 1, roughness: 0.15 })
      ),
      h(
        'mesh',
        { rotation: [Math.PI / 2, 0, 0], position: [0, 0, -0.04] },
        h('cylinderGeometry', { args: [0.1, 0.1, 0.04, 32] }),
        h('meshPhysicalMaterial', { color: '#1f2937', metalness: 1, roughness: 0.1 })
      )
    )
  );

  // Side buttons
  const buttonRight = h(
    'mesh',
    { position: [0.84, 0.7, 0] },
    h('boxGeometry', { args: [0.03, 0.5, 0.06] }),
    h('meshPhysicalMaterial', { color: '#3a3d44', metalness: 1, roughness: 0.3 })
  );
  const buttonLeft1 = h(
    'mesh',
    { position: [-0.84, 0.85, 0] },
    h('boxGeometry', { args: [0.03, 0.18, 0.06] }),
    h('meshPhysicalMaterial', { color: '#3a3d44', metalness: 1, roughness: 0.3 })
  );
  const buttonLeft2 = h(
    'mesh',
    { position: [-0.84, 0.55, 0] },
    h('boxGeometry', { args: [0.03, 0.32, 0.06] }),
    h('meshPhysicalMaterial', { color: '#3a3d44', metalness: 1, roughness: 0.3 })
  );

  return h(
    'group',
    { ref: group },
    body,
    screen,
    dynamicIsland,
    screenTint,
    cameraBump,
    ...lenses,
    buttonRight,
    buttonLeft1,
    buttonLeft2
  );
}

function Scene() {
  return h(
    React.Fragment,
    null,
    h('ambientLight', { intensity: 0.5 }),
    h('spotLight', {
      position: [5, 6, 4],
      angle: 0.35,
      penumbra: 0.6,
      intensity: 1.4,
      castShadow: true,
      color: '#ffffff',
    }),
    h('spotLight', {
      position: [-4, 3, -3],
      angle: 0.5,
      penumbra: 0.8,
      intensity: 0.7,
      color: '#4DB3FF',
    }),
    h(Environment, { preset: 'city' }),
    h(
      Float,
      { speed: 1.2, rotationIntensity: 0.18, floatIntensity: 0.45 },
      h(IPhoneMesh, null)
    ),
    h(ContactShadows, {
      position: [0, -2, 0],
      opacity: 0.55,
      scale: 6,
      blur: 2.4,
      far: 4,
      color: '#000000',
    })
  );
}

export const IPhone3DModel = ({ className = '', height = 480 }) => {
  return (
    <div className={className} style={{ width: '100%', height }} data-testid="iphone-3d-canvas">
      <Canvas
        camera={{ position: [0, 0.2, 5.5], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};
