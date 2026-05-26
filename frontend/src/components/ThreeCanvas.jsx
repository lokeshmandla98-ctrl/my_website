import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

export const VARIANTS = [
  { id: "red", name: "Marlboro Red", sub: "Original Flavor", desc: "The timeless standard. Full-bodied tobacco blend with the legendary deep crimson chevron. Strong, rich, and aromatic.", primaryColor: "#c30f16", accentColor: "#ffffff", foilColor: "#e6c35c", tar: "10 mg", nicotine: "0.8 mg", price: 360 },
  { id: "advance", name: "Marlboro Advance", sub: "Hybrid Premium", desc: "India's highest selling premium variant. Modern slate-gray design with a glowing bright blue active capsule and custom smooth-draw filter.", primaryColor: "#101622", accentColor: "#00c3ff", foilColor: "#cfd2d6", tar: "8 mg", nicotine: "0.6 mg", price: 380 },
  { id: "gold", name: "Marlboro Gold", sub: "Lights / Smooth Flavor", desc: "Smooth, refined, and exceptionally lights. Pure white canvas highlighted by an elegant matte gold chevron. For a sophisticated smoking experience.", primaryColor: "#e6c35c", accentColor: "#ffffff", foilColor: "#cfd2d6", tar: "6 mg", nicotine: "0.5 mg", price: 360 },
  { id: "double-burst", name: "Marlboro Double Burst", sub: "Dual Capsule Shift", desc: "Click to toggle flavors. Electric purple and dynamic mint capsules allow switching between spearmint freshness and berry infusion on demand.", primaryColor: "#050d26", accentColor: "#b026ff", foilColor: "#cfd2d6", tar: "7 mg", nicotine: "0.5 mg", price: 400 },
  { id: "crafted", name: "Marlboro Crafted", sub: "Artisan Fine Cut", desc: "Artisanal slow-cured premium fine-cut tobacco. Wrapped in rich charcoal black textured card stock with minimalist silver branding.", primaryColor: "#121212", accentColor: "#c8c9cc", foilColor: "#333333", tar: "9 mg", nicotine: "0.7 mg", price: 370 },
  { id: "compact", name: "Marlboro Compact", sub: "Slim Edition / Fine Touch", desc: "Refined pocket-friendly sleek design. Thinner diameter sticks delivering complete flavor in a compact form-factor with low smoke smell.", primaryColor: "#565a63", accentColor: "#e03e42", foilColor: "#cfd2d6", tar: "6 mg", nicotine: "0.4 mg", price: 260 }
];

function generatePackCanvas(variant, face) {
  const canvas = document.createElement("canvas");
  canvas.width = face === "side" ? 256 : 512;
  canvas.height = face === "side" ? 1024 : face === "top" || face === "bottom" ? 256 : 1024;
  const ctx = canvas.getContext("2d");
  const bg = variant.id === "gold" && (face === "front" || face === "back") ? "#ffffff" : variant.primaryColor;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const primary = variant.primaryColor;
  const accent = variant.accentColor;

  if (face === "front" || face === "back") {
    ctx.fillStyle = primary;
    if (variant.id === "gold") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#e6c35c";
    }
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(canvas.width, 0);
    ctx.lineTo(canvas.width, 420);
    ctx.lineTo(canvas.width / 2, 540);
    ctx.lineTo(0, 420);
    ctx.closePath();
    ctx.fill();
    if (variant.id !== "gold") {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 422);
      ctx.lineTo(canvas.width / 2, 542);
      ctx.lineTo(canvas.width, 422);
      ctx.stroke();
    }
    if (variant.id === "advance") {
      ctx.strokeStyle = accent;
      ctx.lineWidth = 12;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.moveTo(canvas.width - 40, 0);
      ctx.lineTo(canvas.width - 40, canvas.height);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    if (variant.id === "double-burst") {
      ctx.fillStyle = "#00ffcc";
      ctx.beginPath();
      ctx.arc(canvas.width * 0.35, 620, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b026ff";
      ctx.beginPath();
      ctx.arc(canvas.width * 0.65, 620, 16, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = variant.id === "gold" ? "#1a1a1a" : "#ffffff";
    ctx.font = "bold 65px 'Times New Roman', Times, serif";
    ctx.textAlign = "center";
    ctx.letterSpacing = "6px";
    ctx.fillText("Marlboro", canvas.width / 2, 220);
    ctx.fillStyle = variant.id === "gold" ? "#e6c35c" : "rgba(255, 255, 255, 0.8)";
    ctx.beginPath();
    const cx = canvas.width / 2;
    const cy = 310;
    ctx.moveTo(cx - 30, cy + 20);
    ctx.lineTo(cx - 40, cy - 20);
    ctx.lineTo(cx - 15, cy - 5);
    ctx.lineTo(cx, cy - 30);
    ctx.lineTo(cx + 15, cy - 5);
    ctx.lineTo(cx + 40, cy - 20);
    ctx.lineTo(cx + 30, cy + 20);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = variant.id === "gold" ? "#8a8a8c" : "rgba(255, 255, 255, 0.6)";
    ctx.font = "100 22px 'Outfit', sans-serif";
    ctx.letterSpacing = "8px";
    ctx.fillText(variant.sub.toUpperCase(), canvas.width / 2, 380);

    ctx.fillStyle = "#000000";
    ctx.fillRect(40, 720, canvas.width - 80, 240);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 728, canvas.width - 96, 224);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px 'Outfit', sans-serif";
    ctx.fillText("WARNING", canvas.width / 2, 775);
    ctx.fillStyle = "#ff3333";
    ctx.font = "900 32px 'Outfit', sans-serif";
    ctx.fillText("TOBACCO CAUSES CANCER", canvas.width / 2, 835);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px 'Outfit', sans-serif";
    ctx.fillText("QUIT TODAY - CALL 1800-11-2356", canvas.width / 2, 895);
  } else if (face === "side") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    ctx.font = "20px 'Outfit', sans-serif";
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillText(`MARLBORO ${variant.name.toUpperCase()} - 20 CIGARETTES`, 0, -20);
    ctx.fillText(`MRP Rs. ${variant.price}.00 (INCL. TAXES)`, 0, 20);
    ctx.restore();
  } else if (face === "top") {
    ctx.fillStyle = variant.foilColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else if (face === "bottom") {
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  return canvas;
}

function CigarettePack3D({ activeVariant }) {
  const packRef = useRef(null);
  const [textures, setTextures] = useState([]);

  useEffect(() => {
    textures.forEach((t) => t.dispose());
    const faces = ["side", "side", "top", "bottom", "front", "back"];
    const newTextures = faces.map((face) => {
      const canvas = generatePackCanvas(activeVariant, face);
      return new THREE.CanvasTexture(canvas);
    });
    setTextures(newTextures);
  }, [activeVariant]);

  useFrame((state) => {
    if (packRef.current) {
      packRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.35 + 0.3;
      packRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.35) * 0.1;
      packRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.12 - 0.2;
    }
  });

  if (textures.length === 0) return null;

  return (
    <mesh ref={packRef} position={[0, -0.2, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.2, 3.5, 0.8]} />
      {textures.map((tex, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} map={tex} roughness={0.15} metalness={activeVariant.id === "crafted" ? 0.6 : 0.2} />
      ))}
    </mesh>
  );
}

function CigaretteStick3D({ activeVariant }) {
  const stickRef = useRef(null);
  const emberRef = useRef(null);

  useFrame((state) => {
    if (stickRef.current) {
      stickRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.9 + 1.5) * 0.08 - 0.4;
      stickRef.current.rotation.y = -state.clock.getElapsedTime() * 0.15;
    }
    if (emberRef.current) {
      emberRef.current.intensity = 1.5 + Math.sin(state.clock.getElapsedTime() * 10) * 0.8;
    }
  });

  return (
    <group ref={stickRef} position={[2.0, -0.4, 0.6]} rotation={[0.2, -0.4, -0.15]}>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 16]} />
        <meshStandardMaterial color="#fdfdfd" roughness={0.8} />
      </mesh>
      <mesh position={[0, -1.05, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.5, 16]} />
        <meshStandardMaterial color={activeVariant.id === "gold" || activeVariant.id === "advance" ? "#fafafa" : "#df9058"} roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.81, 0]}>
        <cylinderGeometry args={[0.072, 0.072, 0.02, 16]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.1} />
      </mesh>
      <group position={[0, 0.81, 0]}>
        <mesh>
          <cylinderGeometry args={[0.068, 0.068, 0.02, 16]} />
          <meshStandardMaterial color="#ff3a00" emissive="#ff1800" emissiveIntensity={3.5} />
        </mesh>
        <pointLight ref={emberRef} color="#ff4400" intensity={2} distance={2.5} decay={2} />
      </group>
    </group>
  );
}

function SmokeSimulation() {
  const particlesRef = useRef(null);
  const particleCount = 65;
  const positions = useRef(null);
  const lifetimes = useRef(null);

  useEffect(() => {
    const pos = new Float32Array(particleCount * 3);
    const lft = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = 2.0 + (Math.random() - 0.5) * 0.1;
      pos[i * 3 + 1] = 0.4 + Math.random() * 2.0;
      pos[i * 3 + 2] = 0.6 + (Math.random() - 0.5) * 0.1;
      lft[i] = Math.random();
    }
    positions.current = pos;
    lifetimes.current = lft;
  }, []);

  useFrame((state, delta) => {
    if (!particlesRef.current || !positions.current || !lifetimes.current) return;
    const posAttr = particlesRef.current.geometry.attributes.position;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < particleCount; i++) {
      lifetimes.current[i] += delta * 0.18;
      if (lifetimes.current[i] >= 1.0) {
        lifetimes.current[i] = 0.0;
        positions.current[i * 3] = 2.0 + (Math.random() - 0.5) * 0.05;
        positions.current[i * 3 + 1] = 0.41;
        positions.current[i * 3 + 2] = 0.6 + (Math.random() - 0.5) * 0.05;
      }
      positions.current[i * 3 + 1] += delta * 0.65;
      positions.current[i * 3] += Math.sin(time * 1.5 + i) * 0.003 * lifetimes.current[i];
      posAttr.setXYZ(i, positions.current[i * 3], positions.current[i * 3 + 1], positions.current[i * 3 + 2]);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(particleCount * 3), 3]} />
      </bufferGeometry>
      <pointsMaterial color="#a5a5a5" size={0.16} transparent opacity={0.14} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function ThreeCanvas({ activeVariant }) {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-auto bg-transparent">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0.3, 5.0]} fov={50} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[-3, 2, -2]} intensity={1.8} color={activeVariant.primaryColor} />
        <directionalLight position={[3, 4, 3]} intensity={2.8} color="#ffffff" castShadow />
        <CigarettePack3D activeVariant={activeVariant} />
        <CigaretteStick3D activeVariant={activeVariant} />
        <SmokeSimulation />
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.7} />
      </Canvas>
    </div>
  );
}
