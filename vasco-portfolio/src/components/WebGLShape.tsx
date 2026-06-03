import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, useVideoTexture } from '@react-three/drei';
import * as THREE from 'three';

function LaptopScreen() {
    // Loads the coding animation into a WebGL texture with muted=true to bypass browser autoplay blocks
    const texture = useVideoTexture('/coding.mp4', { muted: true, loop: true, start: true });
    return (
        <mesh position={[0, 1, 0.051]}>
            <boxGeometry args={[3.0, 1.9, 0.01]} />
            <meshStandardMaterial
                map={texture}
                color="#ffffff" // White base so video colors are accurate
                metalness={0.8} // Keep glossy reflection
                roughness={0.1}
            />
        </mesh>
    );
}

function Keyboard() {
    // Physical dimensions of the keyboard area
    const width = 2.8;
    const depth = 1.2;
    const gap = 0.03;
    const rows = [
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], // Esc, F1-F12, Eject
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5], // ~, 1-0, -, =, Delete
        [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], // Tab, Q-P, [, ], \
        [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7], // Caps, A-L, ;, ', Return
        [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3], // Shift, Z-M, ,, ., /, Shift
        [1.2, 1.2, 1.2, 5.5, 1.2, 1.2, 1.2, 1.2] // Ctrl, Opt, Cmd, Space, Cmd, Opt, Arrows
    ];

    const keyMaterial = new THREE.MeshStandardMaterial({
        color: '#080b12', // Slightly lighter than the base for contrast
        roughness: 0.8,
        metalness: 0.1
    });

    const keyHeight = (depth - (rows.length - 1) * gap) / rows.length;
    const keys = [];

    // Calculate Z offset so the keyboard is centered depth-wise
    let currentZ = -depth / 2 + keyHeight / 2;

    for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        const totalUnits = row.reduce((sum, w) => sum + w, 0);
        const totalGaps = (row.length - 1) * gap;
        const unitWidth = (width - totalGaps) / totalUnits;

        let currentX = -width / 2;

        for (let c = 0; c < row.length; c++) {
            const keyWidth = row[c] * unitWidth;
            
            keys.push(
                <mesh 
                    key={`key-${r}-${c}`} 
                    position={[currentX + keyWidth / 2, 0.01, currentZ]} 
                    material={keyMaterial}
                >
                    <boxGeometry args={[keyWidth, 0.02, keyHeight]} />
                </mesh>
            );

            currentX += keyWidth + gap;
        }
        currentZ += keyHeight + gap;
    }

    return (
        <group position={[0, 0.051, 0.2]}>
            {/* Dark background plate underneath the keys */}
            <mesh position={[0, -0.005, 0]}>
                <boxGeometry args={[width + 0.05, 0.01, depth + 0.05]} />
                <meshStandardMaterial color="#000000" />
            </mesh>
            {keys}
        </group>
    );
}

function StylizedLaptop() {
    const groupRef = useRef<THREE.Group>(null);

    // Slowly rotate the entire laptop group
    useFrame((state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.2;
            // Add a slight tilt wobble
            groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.05 + 0.2;

            // Smooth pop-in animation on load
            if (groupRef.current.scale.x < 1.79) {
                groupRef.current.scale.lerp(new THREE.Vector3(1.8, 1.8, 1.8), delta * 5);
            }
        }
    });

    // Dark sleek material for the body and screen
    const darkMaterial = new THREE.MeshStandardMaterial({
        color: '#02040a', // Much darker, almost pure black
        metalness: 0.1,
        roughness: 0.5
    });

    // Very dark glossy material specifically for the screen
    const screenMaterial = new THREE.MeshStandardMaterial({
        color: '#010205',
        metalness: 1.0,
        roughness: 0.1
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={1}>
            {/* Start at scale 0 so it smoothly pops into view, and turned away so it rotates towards the user */}
            <group ref={groupRef} scale={0} rotation={[0, 175, 0]}>
                {/* Laptop Base (Keyboard area) */}
                <mesh position={[0, 0, 0]} material={darkMaterial}>
                    <boxGeometry args={[3.2, 0.1, 2.2]} />
                </mesh>

                {/* Actual 3D Keyboard */}
                <Keyboard />

                {/* Trackpad (Stylized) */}
                <mesh position={[0, 0.051, 0.9]} material={screenMaterial}>
                    <boxGeometry args={[0.8, 0.01, 0.5]} />
                </mesh>

                {/* Lid Group (Hinged at the back of the base) */}
                <group position={[0, 0.05, -1.1]} rotation={[-0.2, 0, 0]}>

                    {/* Monitor Lid */}
                    <mesh position={[0, 1, 0]} material={darkMaterial}>
                        <boxGeometry args={[3.2, 2.1, 0.1]} />
                    </mesh>

                    {/* Dark Glossy Screen (WebGL) */}
                    <mesh position={[0, 1, 0.051]} material={screenMaterial}>
                        <boxGeometry args={[3.0, 1.9, 0.01]} />
                    </mesh>

                    {/* Sonic Video Screen (WebGL Texture) */}
                    <Suspense fallback={
                        <mesh position={[0, 1, 0.051]} material={screenMaterial}>
                            <boxGeometry args={[3.0, 1.9, 0.01]} />
                        </mesh>
                    }>
                        <LaptopScreen />
                    </Suspense>

                </group>
            </group>
        </Float>
    );
}

export default function WebGLShape() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none md:pointer-events-auto">
            {/* The 3D Canvas placed in the background of the hero section */}
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <directionalLight position={[-10, -10, -5]} color="#38bdf8" intensity={2} />

                {/* Move the object to the right side but keep it in view, shifted downwards */}
                <group position={[2, -1.2, 0]}>
                    <StylizedLaptop />
                </group>

                <Environment preset="city" />
            </Canvas>
        </div>
    );
}
