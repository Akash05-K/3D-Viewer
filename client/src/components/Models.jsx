import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "./Loader";

// Custom hook to load model from API
const useGLTFFromAPI = (url) => {
  const [model, setModel] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadModel = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
        
        const blob = await response.blob();
        const modelURL = URL.createObjectURL(blob);
        
        const gltf = await useGLTF.preload(modelURL);
        setModel(gltf);
        
        // Cleanup
        return () => URL.revokeObjectURL(modelURL);
      } catch (err) {
        console.error("Failed to load model:", err);
        setError(err);
      }
    };

    loadModel();
  }, [url]);

  return model || useGLTF("./scene.glb"); // Fallback to static file if API fails
};

const Model = ({ isMobile, name }) => {
  const sample = useGLTFFromAPI("http://localhost:8000/api/getModel");
  
  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <pointLight intensity={1} />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <primitive
        object={sample.scene}
        scale={isMobile ? 0.7 : 2.1}
        position-y={0}
        rotation-y={0}
      />
    </mesh>
  );
};

const ModelCanvas = (props) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);
    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };
    mediaQuery.addEventListener("change", handleMediaQueryChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop="demand"
      shadows
      camera={{ position: [20, 3, 5], fov: 30 }}
      gl={{ preserveDrawingBuffer: true }}
      style={{ position: "absolute" }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          autoRotate
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          enablePan={false}
          enableZoom={false}
        />
        <Model name={props.name} isMobile={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default ModelCanvas;
