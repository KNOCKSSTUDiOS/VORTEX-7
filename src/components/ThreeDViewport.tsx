import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Layers, Sliders, Box, RotateCcw } from 'lucide-react';

interface ThreeDViewportProps {
  config?: any;
  onChangeConfig?: (cfg: any) => void;
}

export const ThreeDViewport: React.FC<ThreeDViewportProps> = ({ config, onChangeConfig }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [wireframe, setWireframe] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState(0.01);
  const [roughness, setRoughness] = useState(0.35);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 600;
    const height = currentMount.clientHeight || 400;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0e);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 2, 7);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const goldPointLight = new THREE.PointLight(0xffd700, 2.5, 50);
    goldPointLight.position.set(5, 5, 5);
    scene.add(goldPointLight);

    const cyanPointLight = new THREE.PointLight(0x00f5d4, 2.0, 50);
    cyanPointLight.position.set(-5, -3, 3);
    scene.add(cyanPointLight);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(16, 20, 0xffd700, 0x1f2638);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // Central Cinema FX Mesh - Torus Knot + Rings
    const torusGeo = new THREE.TorusKnotGeometry(1.4, 0.35, 128, 32);
    const torusMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.85,
      roughness: roughness,
      wireframe: wireframe,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torusMesh);

    // Orbiting Cyan Aperture Ring
    const ringGeo = new THREE.TorusGeometry(2.4, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f5d4, wireframe: true });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    scene.add(ringMesh);

    // Outer Platinum Gyro Ring
    const gyroGeo = new THREE.TorusGeometry(3.0, 0.03, 16, 100);
    const gyroMat = new THREE.MeshBasicMaterial({ color: 0xe0ffff, wireframe: true });
    const gyroMesh = new THREE.Mesh(gyroGeo, gyroMat);
    gyroMesh.rotation.x = Math.PI / 3;
    scene.add(gyroMesh);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      torusMesh.rotation.x += rotationSpeed;
      torusMesh.rotation.y += rotationSpeed * 1.5;

      ringMesh.rotation.z += rotationSpeed * 0.8;
      gyroMesh.rotation.y -= rotationSpeed * 0.5;

      torusMat.wireframe = wireframe;
      torusMat.roughness = roughness;

      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!currentMount) return;
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      gyroGeo.dispose();
      gyroMat.dispose();
    };
  }, [wireframe, rotationSpeed, roughness]);

  return (
    <div className="relative w-full h-full flex flex-col bg-[#0A0A0E] rounded-lg overflow-hidden border border-[#222736]">
      {/* HUD Overlay Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center space-x-2 bg-[#0E1119]/80 backdrop-blur-md px-3 py-1.5 rounded border border-[#222736] pointer-events-auto">
          <Box className="w-4 h-4 text-[#FFD700]" />
          <span className="text-xs font-mono font-bold text-white">VORTEX 7 THREE.JS ENGINE</span>
          <span className="text-[10px] font-mono text-[#00F5D4] border border-[#00F5D4]/40 px-1.5 rounded">
            WEBGL 2.0
          </span>
        </div>

        <div className="flex items-center space-x-2 bg-[#0E1119]/80 backdrop-blur-md px-3 py-1.5 rounded border border-[#222736] pointer-events-auto text-xs font-mono">
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
              wireframe ? 'bg-[#00F5D4] text-black font-bold' : 'text-[#8E99A8] hover:text-white'
            }`}
          >
            WIREFRAME
          </button>
          <span className="text-[#3A4150]">|</span>
          <div className="flex items-center space-x-1.5 text-[#8E99A8]">
            <span>ROUGHNESS:</span>
            <input
              type="range"
              min="0.1"
              max="0.9"
              step="0.05"
              value={roughness}
              onChange={(e) => setRoughness(parseFloat(e.target.value))}
              className="w-16 h-1 accent-[#FFD700] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div ref={mountRef} className="w-full h-full min-h-[360px]" />
    </div>
  );
};
