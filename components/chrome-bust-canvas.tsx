"use client";

import { Environment } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

class WebGLBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function makeRibbedHead() {
  const geometry = new THREE.SphereGeometry(1, 128, 112);
  const positions = geometry.attributes.position;

  for (let index = 0; index < positions.count; index += 1) {
    const x = positions.getX(index);
    const y = positions.getY(index);
    const z = positions.getZ(index);
    const latitude = Math.acos(THREE.MathUtils.clamp(y, -1, 1));
    const longitude = Math.atan2(z, x);
    const jawTaper = 1 - 0.2 * Math.exp(-(((y + 0.48) / 0.38) ** 2));
    const cheekWidth = 1 + 0.035 * Math.exp(-(((y - 0.04) / 0.36) ** 2));
    const ridge = Math.sin(longitude * 54 + Math.sin(latitude * 8) * 1.6) *
      Math.sin(latitude * 29) *
      0.014;
    const radial = jawTaper * cheekWidth + ridge;

    positions.setXYZ(
      index,
      x * radial * 1.04,
      y * 1.34,
      z * radial * 0.86,
    );
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

function ChromeBust() {
  const bust = useRef<THREE.Group>(null);
  const movingLight = useRef<THREE.PointLight>(null);
  const headGeometry = useMemo(makeRibbedHead, []);
  const { viewport } = useThree();

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (bust.current) {
      bust.current.rotation.y = time * 0.13;
      bust.current.rotation.x = Math.sin(time * 0.19) * 0.035;
      bust.current.position.y = -0.08 + Math.sin(time * 0.42) * 0.055;
      const isMobile = viewport.width < 5;
      bust.current.scale.setScalar(isMobile ? 0.68 : 0.88);
      bust.current.position.x = isMobile
        ? viewport.width * 0.52
        : viewport.width * 0.27;
    }
    if (movingLight.current) {
      movingLight.current.position.x = Math.sin(time * 0.34) * 3.5;
      movingLight.current.position.y = 1.8 + Math.cos(time * 0.26) * 1.5;
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[-4, 5, 5]} intensity={4.2} />
      <directionalLight position={[4, 0, -4]} intensity={3.8} />
      <pointLight ref={movingLight} color="#dfe8f0" intensity={20} distance={10} />
      <group ref={bust} scale={0.88}>
        <mesh geometry={headGeometry} position={[0, 0.12, 0]}>
          <meshPhysicalMaterial
            color="#e0e4e8"
            metalness={0.82}
            roughness={0.12}
            emissive="#656b72"
            emissiveIntensity={0.3}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={2.4}
          />
        </mesh>
        <mesh position={[-0.82, 0.06, -0.02]} scale={[0.2, 0.3, 0.17]}>
          <sphereGeometry args={[1, 40, 32]} />
          <meshPhysicalMaterial color="#bfc4c9" metalness={0.94} roughness={0.19} clearcoat={1} />
        </mesh>
        <mesh position={[0.82, 0.06, -0.02]} scale={[0.2, 0.3, 0.17]}>
          <sphereGeometry args={[1, 40, 32]} />
          <meshPhysicalMaterial color="#bfc4c9" metalness={0.94} roughness={0.19} clearcoat={1} />
        </mesh>
        <mesh position={[0, -1.38, 0]} scale={[0.52, 0.82, 0.49]}>
          <cylinderGeometry args={[0.78, 0.58, 1.3, 64, 16]} />
          <meshPhysicalMaterial color="#aeb4ba" metalness={0.96} roughness={0.18} clearcoat={1} />
        </mesh>
        <mesh position={[0, -2.2, -0.04]} scale={[1.48, 0.66, 0.58]}>
          <sphereGeometry args={[1, 72, 48]} />
          <meshPhysicalMaterial color="#c0c4c8" metalness={0.95} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, -1.92, 0.32]} rotation={[0.1, 0, 0]} scale={[0.72, 0.18, 0.38]}>
          <torusGeometry args={[0.72, 0.08, 20, 96]} />
          <meshPhysicalMaterial color="#e0e2e4" metalness={1} roughness={0.16} clearcoat={1} />
        </mesh>
      </group>
      <Suspense fallback={null}>
        <Environment preset="studio" resolution={128} />
      </Suspense>
    </>
  );
}

export function ChromeBustCanvas() {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setMotionAllowed(!preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div className="chrome-bust-canvas" aria-hidden="true">
      <WebGLBoundary
        fallback={
          <img
            className="chrome-bust-fallback"
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/xsVTUUqtRuMNLnql8NGmEJKBOEk.width_1038_height_1536-V63Angbf3yJhtrPiA5dussMWWdXdKe.png"
            alt=""
          />
        }
      >
        <Canvas frameloop={motionAllowed ? "always" : "demand"}
        camera={{ position: [0, 0, 7.4], fov: 34 }}
        dpr={[1, 1.35]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      >
        <ChromeBust />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
