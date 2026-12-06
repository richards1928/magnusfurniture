import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export type HeroLightingMood = 'obsidian' | 'dusk' | 'studio';
export type HeroFocusTarget = 'overview' | 'desk' | 'chair' | 'credenza';
export type HeroHoveredPart = 'desk' | 'chair' | 'credenza' | null;

interface HeroScene3DProps {
  mood: HeroLightingMood;
  focusTarget: HeroFocusTarget;
  hoveredPart: HeroHoveredPart;
  onHoverPart?: (part: HeroHoveredPart) => void;
  onSelectPart?: (part: HeroFocusTarget) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  onReady?: () => void;
}

const MOOD_PRESETS: Record<
  HeroLightingMood,
  {
    bg: string;
    fog: string;
    fogNear: number;
    fogFar: number;
    ambient: number;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    keyColor: string;
    keyIntensity: number;
    windowColor: string;
    windowIntensity: number;
    rimColor: string;
    rimIntensity: number;
    pendantColor: string;
    pendantIntensity: number;
    skyBackdrop: string;
    skyEmissive: string;
    envPreset: 'apartment' | 'sunset' | 'studio';
  }
> = {
  obsidian: {
    bg: '#12100E',
    fog: '#12100E',
    fogNear: 7.5,
    fogFar: 17.5,
    ambient: 0.58,
    hemiSky: '#FFF1D8',
    hemiGround: '#3E332A',
    hemiIntensity: 0.85,
    keyColor: '#FFE8C2',
    keyIntensity: 2.8,
    windowColor: '#C5D8F0',
    windowIntensity: 1.35,
    rimColor: '#E8C97A',
    rimIntensity: 1.9,
    pendantColor: '#FFDF9E',
    pendantIntensity: 3.1,
    skyBackdrop: '#1F2633',
    skyEmissive: '#3D352B',
    envPreset: 'apartment',
  },
  dusk: {
    bg: '#16110D',
    fog: '#16110D',
    fogNear: 7.8,
    fogFar: 18,
    ambient: 0.65,
    hemiSky: '#FFD8A8',
    hemiGround: '#4A3628',
    hemiIntensity: 0.95,
    keyColor: '#FFC98B',
    keyIntensity: 3.1,
    windowColor: '#FFAD6B',
    windowIntensity: 1.75,
    rimColor: '#F3D287',
    rimIntensity: 1.8,
    pendantColor: '#FFD691',
    pendantIntensity: 2.9,
    skyBackdrop: '#3D2A20',
    skyEmissive: '#945A32',
    envPreset: 'sunset',
  },
  studio: {
    bg: '#1B1916',
    fog: '#1B1916',
    fogNear: 8.5,
    fogFar: 19,
    ambient: 0.85,
    hemiSky: '#FFFDF8',
    hemiGround: '#544B40',
    hemiIntensity: 1.05,
    keyColor: '#FFF9EF',
    keyIntensity: 2.9,
    windowColor: '#E4EEFA',
    windowIntensity: 1.6,
    rimColor: '#F2DFA8',
    rimIntensity: 1.6,
    pendantColor: '#FFF4DE',
    pendantIntensity: 2.4,
    skyBackdrop: '#353C46',
    skyEmissive: '#626D7A',
    envPreset: 'studio',
  },
};

// Camera framing per focus target (balanced so left-side Hero text remains clean in overview)
const CAMERA_PRESETS: Record<
  HeroFocusTarget,
  { pos: [number, number, number]; look: [number, number, number] }
> = {
  overview: {
    pos: [2.25, 1.62, 4.45],
    look: [-0.42, 0.78, 0.05],
  },
  desk: {
    pos: [1.55, 1.38, 2.55],
    look: [0.42, 0.72, 0.16],
  },
  chair: {
    pos: [-0.25, 1.28, 1.85],
    look: [0.56, 0.78, -0.58],
  },
  credenza: {
    pos: [2.95, 1.32, 2.15],
    look: [1.65, 0.56, -0.35],
  },
};

function createRichWalnutTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = 512;
  diffCanvas.height = 512;
  const ctx = diffCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rctx = roughCanvas.getContext('2d');

  if (ctx && rctx) {
    // Rich warm American walnut base
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#5E3B25');
    grad.addColorStop(0.5, '#6F482E');
    grad.addColorStop(1, '#4F301D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    rctx.fillStyle = '#5E5E5E';
    rctx.fillRect(0, 0, 512, 512);

    // Book-matched walnut cathedral & linear woodgrain fibers
    for (let i = 0; i < 280; i++) {
      const y = (i / 280) * 512;
      const isHighlight = i % 5 === 0;
      const tone = isHighlight
        ? `rgba(148, 102, 66, 0.34)`
        : `rgba(42, 24, 14, ${0.22 + (i % 4) * 0.08})`;
      ctx.strokeStyle = tone;
      ctx.lineWidth = isHighlight ? 1.8 : 1.1 + (i % 3) * 0.6;
      ctx.beginPath();
      ctx.moveTo(0, y);

      rctx.strokeStyle = isHighlight ? 'rgba(92,92,92,0.35)' : 'rgba(138,138,138,0.35)';
      rctx.lineWidth = 1.2;
      rctx.beginPath();
      rctx.moveTo(0, y);

      for (let x = 0; x <= 512; x += 24) {
        const cathedral =
          Math.sin(x * 0.012 + i * 0.09) * 5.2 +
          Math.cos(x * 0.028 - i * 0.04) * 2.1;
        ctx.lineTo(x, y + cathedral);
        rctx.lineTo(x, y + cathedral);
      }
      ctx.stroke();
      rctx.stroke();
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 1);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 1);

  return { map, roughnessMap };
}

function createTravertineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#D7CCBA';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle sedimentary travertine veins
    for (let i = 0; i < 160; i++) {
      const y = (i / 160) * 512;
      ctx.strokeStyle =
        i % 3 === 0
          ? 'rgba(182, 168, 146, 0.45)'
          : 'rgba(242, 235, 222, 0.48)';
      ctx.lineWidth = 1 + (i % 4);
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) {
        ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 0.2) * 2.2);
      }
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedBrassRoughness(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#484848';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 200; i++) {
      const y = (i / 200) * 256;
      const v = 54 + ((i * 19) % 40);
      ctx.strokeStyle = `rgb(${v},${v},${v})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function ExecutiveSuite({
  mood,
  focusTarget,
  hoveredPart,
  onHoverPart,
  onSelectPart,
  pointerRef,
}: {
  mood: HeroLightingMood;
  focusTarget: HeroFocusTarget;
  hoveredPart: HeroHoveredPart;
  onHoverPart?: (part: HeroHoveredPart) => void;
  onSelectPart?: (part: HeroFocusTarget) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const { camera } = useThree();
  const chairRef = useRef<THREE.Group>(null);
  const suiteRef = useRef<THREE.Group>(null);
  const lookTargetRef = useRef(new THREE.Vector3(-0.42, 0.78, 0.05));

  const walnutTextures = useMemo(() => createRichWalnutTextures(), []);
  const travertineTex = useMemo(() => createTravertineTexture(), []);
  const brassRoughTex = useMemo(() => createBrushedBrassRoughness(), []);

  useEffect(() => {
    return () => {
      walnutTextures.map.dispose();
      walnutTextures.roughnessMap.dispose();
      travertineTex.dispose();
      brassRoughTex.dispose();
    };
  }, [walnutTextures, travertineTex, brassRoughTex]);

  const preset = MOOD_PRESETS[mood] ?? MOOD_PRESETS.obsidian;

  // Smooth camera parallax + silky focus transitions between Overview, Desk, Chair & Credenza
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const camPreset = CAMERA_PRESETS[focusTarget] ?? CAMERA_PRESETS.overview;

    const parallaxScale = focusTarget === 'overview' ? 1 : 0.45;
    const targetCamX =
      camPreset.pos[0] + px * 0.58 * parallaxScale + Math.sin(t * 0.22) * 0.09;
    const targetCamY =
      camPreset.pos[1] - py * 0.24 * parallaxScale + Math.cos(t * 0.18) * 0.035;
    const targetCamZ =
      camPreset.pos[2] + Math.sin(t * 0.16) * 0.08;

    const lerpSpeed = Math.min(1, delta * 3.1);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, lerpSpeed);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, lerpSpeed);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, lerpSpeed);

    lookTargetRef.current.x = THREE.MathUtils.lerp(
      lookTargetRef.current.x,
      camPreset.look[0] + px * 0.08,
      lerpSpeed
    );
    lookTargetRef.current.y = THREE.MathUtils.lerp(
      lookTargetRef.current.y,
      camPreset.look[1],
      lerpSpeed
    );
    lookTargetRef.current.z = THREE.MathUtils.lerp(
      lookTargetRef.current.z,
      camPreset.look[2],
      lerpSpeed
    );
    camera.lookAt(lookTargetRef.current);

    // Subtle organic executive chair swivel response
    if (chairRef.current) {
      const hoverBoost = hoveredPart === 'chair' ? 0.14 : 0;
      chairRef.current.rotation.y = THREE.MathUtils.lerp(
        chairRef.current.rotation.y,
        0.38 + px * 0.16 + hoverBoost,
        lerpSpeed
      );
    }

    if (suiteRef.current) {
      suiteRef.current.rotation.y = THREE.MathUtils.lerp(
        suiteRef.current.rotation.y,
        -0.14 + px * 0.045,
        lerpSpeed
      );
    }
  });

  // ── Refined Architectural PBR Materials ──
  const brassMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#D8B863',
        metalness: 0.88,
        roughness: 0.24,
        roughnessMap: brassRoughTex,
      }),
    [brassRoughTex]
  );

  const champagneHighlightMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#E8D191',
        emissive: '#C9A84C',
        emissiveIntensity: 0.38,
        metalness: 0.9,
        roughness: 0.18,
      }),
    []
  );

  const obsidianMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1F1C19',
        metalness: 0.42,
        roughness: 0.32,
      }),
    []
  );

  const anodizedMetalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#2E2B27',
        metalness: 0.78,
        roughness: 0.28,
      }),
    []
  );

  const leatherPadMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#26201C',
        metalness: 0.06,
        roughness: 0.52,
      }),
    []
  );

  const cognacLeatherMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8D5533',
        metalness: 0.06,
        roughness: 0.38,
      }),
    []
  );

  const cognacTrimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#6C3E22',
        metalness: 0.08,
        roughness: 0.46,
      }),
    []
  );

  const walnutMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: walnutTextures.map,
        roughnessMap: walnutTextures.roughnessMap,
        color: '#B88966',
        metalness: 0.06,
        roughness: 0.36,
        clearcoat: 0.42,
        clearcoatRoughness: 0.26,
      }),
    [walnutTextures]
  );

  const travertineMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: travertineTex,
        color: '#E5DCCB',
        metalness: 0.04,
        roughness: 0.58,
      }),
    [travertineTex]
  );

  useEffect(() => {
    return () => {
      brassMat.dispose();
      champagneHighlightMat.dispose();
      obsidianMat.dispose();
      anodizedMetalMat.dispose();
      leatherPadMat.dispose();
      cognacLeatherMat.dispose();
      cognacTrimMat.dispose();
      walnutMat.dispose();
      travertineMat.dispose();
    };
  }, [
    brassMat,
    champagneHighlightMat,
    obsidianMat,
    anodizedMetalMat,
    leatherPadMat,
    cognacLeatherMat,
    cognacTrimMat,
    walnutMat,
    travertineMat,
  ]);

  const wallSlats = useMemo(
    () => Array.from({ length: 24 }, (_, i) => -3.4 + i * 0.29),
    []
  );
  const chairSpokes = useMemo(() => [0, 1, 2, 3, 4], []);
  const cushionChannels = useMemo(() => [-0.22, -0.06, 0.1, 0.25], []);

  const deskActive = hoveredPart === 'desk' || focusTarget === 'desk';
  const chairActive = hoveredPart === 'chair' || focusTarget === 'chair';
  const credenzaActive =
    hoveredPart === 'credenza' || focusTarget === 'credenza';

  return (
    <>
      <color attach="background" args={[preset.bg]} />
      <fog attach="fog" args={[preset.fog, preset.fogNear, preset.fogFar]} />

      {/* Natural Layered Architectural Showroom Lighting */}
      <ambientLight intensity={preset.ambient} />
      <hemisphereLight
        args={[preset.hemiSky, preset.hemiGround, preset.hemiIntensity]}
      />
      <directionalLight
        position={[4.8, 6.4, 4.4]}
        intensity={preset.keyIntensity}
        color={preset.keyColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={18}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0003}
      />
      {/* Architectural floor-to-ceiling window fill from right */}
      <directionalLight
        position={[6.2, 2.8, -0.6]}
        intensity={preset.windowIntensity}
        color={preset.windowColor}
      />
      {/* Overhead linear brass pendant pool */}
      <spotLight
        position={[0.72, 3.35, 0.35]}
        angle={0.78}
        penumbra={0.82}
        intensity={preset.pendantIntensity}
        color={preset.pendantColor}
        castShadow
      />
      {/* Warm architectural rim light behind fluted timber & travertine */}
      <pointLight
        position={[-2.6, 2.3, -1.35]}
        intensity={preset.rimIntensity}
        color={preset.rimColor}
      />
      {/* Subtle front fill so chair leather & walnut bevels never lose detail */}
      <pointLight position={[-1.4, 1.5, 3.2]} intensity={0.85} color="#FFF0D6" />

      <Environment preset={preset.envPreset} environmentIntensity={0.72} />

      {/* ── MAIN ARCHITECTURAL EXECUTIVE SHOWROOM GROUP ── */}
      <group ref={suiteRef} position={[0.72, 0, 0]} rotation={[0, -0.14, 0]}>
        {/* Reflective Honed Architectural Slate/Wood Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[24, 24]} />
          <meshPhysicalMaterial
            color="#201C18"
            metalness={0.14}
            roughness={0.34}
            clearcoat={0.38}
            clearcoatRoughness={0.28}
          />
        </mesh>

        {/* Woven Architectural Rug + Brass Framing Trim */}
        <mesh position={[0.15, 0.007, 0.08]} receiveShadow>
          <boxGeometry args={[4.6, 0.014, 3.45]} />
          <meshStandardMaterial color="#2C2722" roughness={0.82} metalness={0.04} />
        </mesh>
        <mesh position={[0.15, 0.015, 1.805]} material={brassMat}>
          <boxGeometry args={[4.62, 0.005, 0.018]} />
        </mesh>
        <mesh position={[0.15, 0.015, -1.645]} material={brassMat}>
          <boxGeometry args={[4.62, 0.005, 0.018]} />
        </mesh>

        {/* ── ARCHITECTURAL BACK WALL: FLUTED WALNUT + TRAVERTINE MONOLITH + DISPLAY NICHE ── */}
        <group position={[0, 1.9, -2.12]}>
          {/* Structural backing wall */}
          <mesh receiveShadow>
            <boxGeometry args={[10.5, 4.0, 0.1]} />
            <meshStandardMaterial color="#191613" roughness={0.78} />
          </mesh>

          {/* Warm Fluted Walnut Acoustic Slats */}
          {wallSlats.map((xPos, idx) => (
            <mesh
              key={idx}
              position={[xPos, 0, 0.08]}
              castShadow
              receiveShadow
              material={walnutMat}
            >
              <boxGeometry args={[0.11, 3.85, 0.075]} />
            </mesh>
          ))}

          {/* Sculpted Travertine Stone Architectural Feature Column (Left) */}
          <group position={[-2.15, 0, 0.24]}>
            <mesh castShadow receiveShadow material={travertineMat}>
              <boxGeometry args={[0.88, 3.9, 0.34]} />
            </mesh>
            {/* Recessed vertical champagne-brass light cove */}
            <mesh position={[0.45, 0, -0.02]}>
              <boxGeometry args={[0.022, 3.7, 0.025]} />
              <meshStandardMaterial
                color="#FFF0C4"
                emissive="#E8C268"
                emissiveIntensity={2.6}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* Recessed Backlit Architectural Display Niche (Right-Back) */}
          <group position={[1.75, 0.18, 0.15]}>
            {/* Niche outer brass surround */}
            <mesh material={brassMat} position={[0, 0.72, 0.02]}>
              <boxGeometry args={[1.64, 0.024, 0.24]} />
            </mesh>
            <mesh material={brassMat} position={[0, -0.02, 0.02]}>
              <boxGeometry args={[1.64, 0.024, 0.24]} />
            </mesh>
            {/* Warm indirect shelf cove glow */}
            <mesh position={[0, 0.69, -0.04]}>
              <boxGeometry args={[1.52, 0.015, 0.02]} />
              <meshStandardMaterial
                color="#FFE5AE"
                emissive="#E8C268"
                emissiveIntensity={2.5}
                toneMapped={false}
              />
            </mesh>
            {/* Minimalist architectural volumes & travertine object */}
            <mesh position={[-0.45, 0.15, 0.02]} castShadow material={travertineMat}>
              <cylinderGeometry args={[0.08, 0.1, 0.28, 24]} />
            </mesh>
            <mesh position={[0.22, 0.12, 0.02]} castShadow material={obsidianMat}>
              <boxGeometry args={[0.24, 0.22, 0.14]} />
            </mesh>
            <mesh position={[0.45, 0.1, 0.02]} castShadow material={brassMat}>
              <boxGeometry args={[0.14, 0.18, 0.14]} />
            </mesh>
          </group>

          {/* Horizontal Brushed Brass Dado Reveal */}
          <mesh position={[0, -0.32, 0.125]} material={brassMat}>
            <boxGeometry args={[9.4, 0.022, 0.016]} />
          </mesh>
        </group>

        {/* ── ARCHITECTURAL FLOOR-TO-CEILING WINDOW BAY (Right Wall) ── */}
        <group position={[3.85, 1.9, -0.2]} rotation={[0, -Math.PI / 2, 0]}>
          {/* Soft dusk architectural horizon backdrop */}
          <mesh position={[0, 0, -0.08]}>
            <planeGeometry args={[5.4, 3.8]} />
            <meshStandardMaterial
              color={preset.skyBackdrop}
              emissive={preset.skyEmissive}
              emissiveIntensity={0.95}
              roughness={0.9}
            />
          </mesh>
          {/* Anodized vertical architectural window mullions */}
          {[-2.2, -0.75, 0.75, 2.2].map((mx) => (
            <mesh key={mx} position={[mx, 0, 0]} material={anodizedMetalMat}>
              <boxGeometry args={[0.09, 3.9, 0.16]} />
            </mesh>
          ))}
          {/* Horizontal transom bar */}
          <mesh position={[0, -0.55, 0]} material={anodizedMetalMat}>
            <boxGeometry args={[5.4, 0.07, 0.16]} />
          </mesh>
        </group>

        {/* ── SUSPENDED LINEAR BRASS ARCHITECTURAL PENDANT ── */}
        <group position={[0.16, 2.52, 0.14]}>
          <mesh position={[-1.02, 0.65, 0]} material={brassMat}>
            <cylinderGeometry args={[0.006, 0.006, 1.3, 8]} />
          </mesh>
          <mesh position={[1.02, 0.65, 0]} material={brassMat}>
            <cylinderGeometry args={[0.006, 0.006, 1.3, 8]} />
          </mesh>
          <mesh castShadow material={brassMat}>
            <boxGeometry args={[2.52, 0.06, 0.082]} />
          </mesh>
          <mesh position={[0, -0.032, 0]}>
            <boxGeometry args={[2.42, 0.016, 0.054]} />
            <meshStandardMaterial
              color="#FFF4DC"
              emissive="#FFD98C"
              emissiveIntensity={3.2}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* ── MONOLITHIC MAGNUS EXECUTIVE DESK (Interactive Group) ── */}
        <group
          position={[0.14, 0, 0.22]}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHoverPart?.('desk');
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHoverPart?.(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart?.(focusTarget === 'desk' ? 'overview' : 'desk');
          }}
        >
          {/* Primary Book-Matched Walnut Tabletop */}
          <mesh position={[0, 0.76, 0]} castShadow receiveShadow material={walnutMat}>
            <boxGeometry args={[2.62, 0.074, 1.06]} />
          </mesh>
          {/* Chamfered Brushed Brass Perimeter Bevel */}
          <mesh
            position={[0, 0.72, 0.525]}
            material={deskActive ? champagneHighlightMat : brassMat}
          >
            <boxGeometry args={[2.6, 0.018, 0.022]} />
          </mesh>
          <mesh
            position={[-1.305, 0.72, 0]}
            material={deskActive ? champagneHighlightMat : brassMat}
          >
            <boxGeometry args={[0.02, 0.018, 1.05]} />
          </mesh>

          {/* Executive Stitched Leather Writing Blotter */}
          <mesh position={[0, 0.801, 0.06]} castShadow receiveShadow material={leatherPadMat}>
            <boxGeometry args={[1.02, 0.009, 0.54]} />
          </mesh>

          {/* Left Sculptural Angled Slab Pedestal + Travertine Inlay */}
          <mesh position={[-1.12, 0.36, 0]} castShadow receiveShadow material={obsidianMat}>
            <boxGeometry args={[0.16, 0.72, 0.92]} />
          </mesh>
          <mesh position={[-1.195, 0.38, 0]} castShadow material={travertineMat}>
            <boxGeometry args={[0.025, 0.52, 0.64]} />
          </mesh>
          <mesh position={[-1.12, 0.022, 0]} material={brassMat}>
            <boxGeometry args={[0.175, 0.032, 0.94]} />
          </mesh>

          {/* Right Architectural Pedestal Cabinet */}
          <mesh position={[0.98, 0.36, 0.02]} castShadow receiveShadow material={obsidianMat}>
            <boxGeometry args={[0.52, 0.72, 0.9]} />
          </mesh>
          <mesh position={[0.98, 0.022, 0.02]} material={brassMat}>
            <boxGeometry args={[0.54, 0.032, 0.92]} />
          </mesh>

          {/* Walnut Modesty Facade with Chamfered Brass Accent & Warm LED Wash */}
          <mesh position={[-0.08, 0.42, 0.38]} castShadow receiveShadow material={walnutMat}>
            <boxGeometry args={[1.88, 0.48, 0.05]} />
          </mesh>
          <mesh position={[-0.08, 0.18, 0.408]} material={brassMat}>
            <boxGeometry args={[1.88, 0.018, 0.012]} />
          </mesh>
          <mesh position={[-0.08, 0.682, 0.41]}>
            <boxGeometry args={[1.82, 0.014, 0.014]} />
            <meshStandardMaterial
              color="#FFE8B5"
              emissive="#D8B863"
              emissiveIntensity={deskActive ? 4.0 : 2.6}
              toneMapped={false}
            />
          </mesh>

          {/* Ultra-Slim Frameless Executive Display */}
          <group position={[-0.08, 0.805, -0.2]} rotation={[0, 0.06, 0]}>
            <mesh position={[0, 0.01, 0]} material={brassMat}>
              <boxGeometry args={[0.28, 0.016, 0.16]} />
            </mesh>
            <mesh position={[0, 0.145, -0.02]} material={brassMat}>
              <boxGeometry args={[0.036, 0.26, 0.026]} />
            </mesh>
            <mesh position={[0, 0.355, 0.01]} castShadow material={anodizedMetalMat}>
              <boxGeometry args={[0.96, 0.44, 0.022]} />
            </mesh>
            <mesh position={[0, 0.355, 0.024]}>
              <planeGeometry args={[0.92, 0.4]} />
              <meshStandardMaterial
                color="#1A2029"
                emissive="#2D3A4F"
                emissiveIntensity={0.85}
                metalness={0.82}
                roughness={0.14}
              />
            </mesh>
          </group>

          {/* Sculptural Brushed-Brass Architectural Ring Lamp */}
          <group position={[-0.92, 0.805, -0.14]}>
            <mesh position={[0, 0.018, 0]} material={travertineMat}>
              <cylinderGeometry args={[0.085, 0.095, 0.036, 24]} />
            </mesh>
            <mesh position={[0, 0.23, 0]} material={brassMat}>
              <cylinderGeometry args={[0.011, 0.011, 0.43, 12]} />
            </mesh>
            <mesh position={[0, 0.46, 0]} rotation={[0.18, 0.32, 0]} material={brassMat}>
              <torusGeometry args={[0.115, 0.015, 16, 36]} />
            </mesh>
            <pointLight
              position={[0, 0.44, 0.08]}
              intensity={1.15}
              distance={2.8}
              color="#FFE0A6"
            />
          </group>

          {/* Wireless Brass Charging Plinth & Travertine Pen Tray */}
          <mesh position={[0.66, 0.808, 0.14]} material={brassMat}>
            <cylinderGeometry args={[0.062, 0.068, 0.014, 24]} />
          </mesh>
          <mesh position={[0.68, 0.806, -0.16]} material={travertineMat}>
            <boxGeometry args={[0.24, 0.018, 0.12]} />
          </mesh>
        </group>

        {/* ── INTEGRATED ARCHITECTURAL SIDE CREDENZA (Interactive Group) ── */}
        <group
          position={[1.64, 0, -0.24]}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHoverPart?.('credenza');
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHoverPart?.(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart?.(focusTarget === 'credenza' ? 'overview' : 'credenza');
          }}
        >
          <mesh position={[0, 0.32, 0]} castShadow receiveShadow material={obsidianMat}>
            <boxGeometry args={[0.58, 0.64, 1.54]} />
          </mesh>
          <mesh position={[0, 0.658, 0]} castShadow receiveShadow material={walnutMat}>
            <boxGeometry args={[0.6, 0.04, 1.56]} />
          </mesh>
          {/* Recessed Brushed Brass Plinth & Pulls */}
          <mesh
            position={[0, 0.02, 0]}
            material={credenzaActive ? champagneHighlightMat : brassMat}
          >
            <boxGeometry args={[0.56, 0.032, 1.52]} />
          </mesh>
          <mesh
            position={[-0.295, 0.49, -0.36]}
            material={credenzaActive ? champagneHighlightMat : brassMat}
          >
            <boxGeometry args={[0.016, 0.018, 0.44]} />
          </mesh>
          <mesh
            position={[-0.295, 0.49, 0.36]}
            material={credenzaActive ? champagneHighlightMat : brassMat}
          >
            <boxGeometry args={[0.016, 0.018, 0.44]} />
          </mesh>
          {/* Floating Brass Architectural Sculpture */}
          <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.18}>
            <mesh position={[0, 0.94, -0.44]} rotation={[0.4, 0.6, 0.2]} material={brassMat}>
              <octahedronGeometry args={[0.1, 0]} />
            </mesh>
          </Float>
        </group>

        {/* ── PREMIUM ERGONOMIC EXECUTIVE CHAIR (Interactive Sculpted Assembly) ── */}
        <group
          ref={chairRef}
          position={[0.06, 0, -0.78]}
          rotation={[0, 0.38, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHoverPart?.('chair');
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHoverPart?.(null);
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelectPart?.(focusTarget === 'chair' ? 'overview' : 'chair');
          }}
        >
          {/* Pneumatic Column + Synchro-Tilt Mechanism */}
          <mesh
            position={[0, 0.21, 0]}
            material={chairActive ? champagneHighlightMat : brassMat}
          >
            <cylinderGeometry args={[0.03, 0.038, 0.32, 18]} />
          </mesh>
          <mesh position={[0, 0.39, 0.01]} castShadow material={anodizedMetalMat}>
            <boxGeometry args={[0.24, 0.065, 0.28]} />
          </mesh>

          {/* 5-Star Die-Cast Brushed Brass Base & Dual-Wheel Castors */}
          {chairSpokes.map((idx) => {
            const angle = (idx / 5) * Math.PI * 2;
            return (
              <group key={idx} rotation={[0, angle, 0]}>
                <mesh
                  position={[0.18, 0.075, 0]}
                  rotation={[0, 0, -0.14]}
                  castShadow
                  material={chairActive ? champagneHighlightMat : brassMat}
                >
                  <boxGeometry args={[0.36, 0.026, 0.04]} />
                </mesh>
                {/* Dual-wheel castor assembly */}
                <mesh position={[0.34, 0.032, 0.014]} rotation={[Math.PI / 2, 0, 0]} material={anodizedMetalMat}>
                  <cylinderGeometry args={[0.028, 0.028, 0.014, 14]} />
                </mesh>
                <mesh position={[0.34, 0.032, -0.014]} rotation={[Math.PI / 2, 0, 0]} material={anodizedMetalMat}>
                  <cylinderGeometry args={[0.028, 0.028, 0.014, 14]} />
                </mesh>
              </group>
            );
          })}

          {/* Ergonomic Waterfall Seat Cushion + Side Bolsters */}
          <mesh position={[0, 0.47, 0.04]} castShadow receiveShadow material={cognacLeatherMat}>
            <boxGeometry args={[0.56, 0.088, 0.52]} />
          </mesh>
          {/* Waterfall front edge roll */}
          <mesh
            position={[0, 0.466, 0.295]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            material={cognacLeatherMat}
          >
            <cylinderGeometry args={[0.044, 0.044, 0.56, 16]} />
          </mesh>
          {/* Seat Side Bolsters */}
          <mesh position={[-0.275, 0.505, 0.03]} castShadow material={cognacTrimMat}>
            <boxGeometry args={[0.055, 0.06, 0.48]} />
          </mesh>
          <mesh position={[0.275, 0.505, 0.03]} castShadow material={cognacTrimMat}>
            <boxGeometry args={[0.055, 0.06, 0.48]} />
          </mesh>

          {/* Sculpted S-Curve Ergonomic High Backrest */}
          <group position={[0, 0.88, -0.21]} rotation={[-0.13, 0, 0]}>
            {/* Main Back Frame */}
            <mesh castShadow receiveShadow material={cognacLeatherMat}>
              <boxGeometry args={[0.52, 0.72, 0.075]} />
            </mesh>
            {/* Contoured Lumbar & Thoracic Horizontal Leather Channels */}
            {cushionChannels.map((cy, idx) => (
              <mesh
                key={idx}
                position={[0, cy, 0.036]}
                castShadow
                material={idx === 0 ? cognacTrimMat : cognacLeatherMat}
              >
                <boxGeometry args={[0.46, 0.125, 0.035]} />
              </mesh>
            ))}
            {/* Sculpted Ergonomic Side Wings */}
            <mesh position={[-0.265, -0.02, 0.03]} rotation={[0, 0.28, 0]} castShadow material={cognacTrimMat}>
              <boxGeometry args={[0.06, 0.66, 0.08]} />
            </mesh>
            <mesh position={[0.265, -0.02, 0.03]} rotation={[0, -0.28, 0]} castShadow material={cognacTrimMat}>
              <boxGeometry args={[0.06, 0.66, 0.08]} />
            </mesh>
            {/* External Architectural Exo-Frame Brass Spine */}
            <mesh
              position={[0, -0.02, -0.052]}
              material={chairActive ? champagneHighlightMat : brassMat}
            >
              <boxGeometry args={[0.08, 0.78, 0.028]} />
            </mesh>
            <mesh
              position={[0, 0.14, -0.05]}
              material={chairActive ? champagneHighlightMat : brassMat}
            >
              <boxGeometry args={[0.44, 0.026, 0.024]} />
            </mesh>

            {/* Contoured Executive Headrest Bolster */}
            <mesh position={[0, 0.44, 0.02]} rotation={[0.08, 0, 0]} castShadow material={cognacLeatherMat}>
              <boxGeometry args={[0.34, 0.145, 0.085]} />
            </mesh>
          </group>

          {/* Cantilevered Brushed-Brass T-Armrests with Padded Leather Tops */}
          {[-0.315, 0.315].map((ax) => (
            <group key={ax} position={[ax, 0.62, 0.02]}>
              <mesh castShadow material={chairActive ? champagneHighlightMat : brassMat}>
                <boxGeometry args={[0.036, 0.25, 0.044]} />
              </mesh>
              <mesh position={[0, 0.125, 0.04]} castShadow material={leatherPadMat}>
                <boxGeometry args={[0.072, 0.038, 0.38]} />
              </mesh>
            </group>
          ))}
        </group>

        <ContactShadows
          position={[0.12, 0.018, 0]}
          opacity={0.62}
          scale={9.2}
          blur={2.2}
          far={3.5}
          color="#090705"
        />
      </group>

      {/* Subtle Warm Architectural Dust Motes */}
      <Sparkles
        count={24}
        scale={[7.5, 3.6, 5.2]}
        position={[0.6, 1.55, 0]}
        size={1.45}
        speed={0.2}
        opacity={0.28}
        color="#E8D5A3"
      />
    </>
  );
}

export default function HeroScene3D({
  mood,
  focusTarget,
  hoveredPart,
  onHoverPart,
  onSelectPart,
  pointerRef,
  onReady,
}: HeroScene3DProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [2.25, 1.62, 4.45], fov: 37, near: 0.1, far: 45 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.14,
      }}
      onCreated={() => {
        onReady?.();
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <ExecutiveSuite
        mood={mood}
        focusTarget={focusTarget}
        hoveredPart={hoveredPart}
        onHoverPart={onHoverPart}
        onSelectPart={onSelectPart}
        pointerRef={pointerRef}
      />
    </Canvas>
  );
}
