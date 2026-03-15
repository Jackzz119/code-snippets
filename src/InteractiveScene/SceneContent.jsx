import { useMemo, useState, useEffect } from 'react';
import { OrbitControls, Stats } from "@react-three/drei";
import HtmlOverlay from './HtmlOverlay';
import useDebouncedValue from './useDebouncedValue';
import InteractiveBox from './InteractiveBox';

const SceneContent = () => {
    const objects = useMemo(() => [
        { id: 1, position: [-2.5, 0, -1], color: "#60a5fa" },
        { id: 2, position: [-1.2, 0.2, -0.2], color: "#34d399" },
        { id: 3, position: [0, 0.1, 0], color: "#f59e0b" },
        { id: 4, position: [1.3, -0.1, -0.3], color: "#f472b6" },
        { id: 5, position: [2.6, 0.15, -1], color: "#a78bfa" },
        { id: 6, position: [-1.9, -1.1, 1.2], color: "#fb7185" },
        { id: 7, position: [0.2, -1.0, 1.4], color: "#22c55e" },
        { id: 8, position: [2.2, -1.2, 1.1], color: "#38bdf8" },
    ], [])

    const [hoverRaw, setHoverRaw] = useState(null);
    const hoveredId = useDebouncedValue(hoverRaw, 80);
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setSelectedId(null);
        }

        window.addEventListener("keydown", onKeyDown);

        return () => window.removeEventListener("keydown", onKeyDown);
    }, [])

    return (
        <>
            <ambientLight intensity={0.35} />
            <directionalLight position={[5, 6, 3]} intensity={1.1} castShadow />
            <pointLight position={[-4, 2, 3]} intensity={0.45} />

            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]} receiveShadow>
                <planeGeometry args={[20, 20]} />
                {/* <meshStandardMaterial color="#0f172a" roughness={0.95} matalness={0.05} /> */}
                <meshStandardMaterial color="white" roughness={0.95} matalness={0.05} />
            </mesh>

            {objects.map((item) => (
                <InteractiveBox
                    key={item.id}
                    item={item}
                    isHovered={hoveredId === item.id}
                    isSelected={selectedId === item.id}
                    onHover={setHoverRaw}
                    onSelect={setSelectedId}
                />
            ))}

            <OrbitControls enableDamping dampingFactor={0.08} minDistance={4} maxDistance={14} maxPolarAngle={Math.PI * 0.49} />

            <Stats showPanel={0} className="r3f-stats" />

            <HtmlOverlay 
                objectCount={objects.length}
                hoveredId={hoveredId}
                selectedId={selectedId}
            />
        </>
    )
}

export default SceneContent;