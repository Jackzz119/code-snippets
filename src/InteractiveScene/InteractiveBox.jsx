import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

const InteractiveBox = ({ item, isHovered, isSelected, onHover, onSelect }) => {
    const meshRef = useRef(null);

    useFrame((_, delta) => {
        if (!meshRef.current) return;

        meshRef.current.rotation.x += delta * 0.25;
        meshRef.current.rotation.y += delta * 0.35;
        const target = isSelected ? 1.2 : isHovered ? 1.08 : 1;
        meshRef.current.scale.lerp({ x: target, y: target, z: target}, 0.15);
    })

    const color = isSelected ? "#f97316" : isHovered ? "#22d3ee" : item.color;
    const emissive = isSelected ? "#7c2d12" : isHovered ? "#164e63" : "#000000";
    
    return (
        <mesh
            ref={meshRef}
            position={item.position}
            onPointerOver={(e) => {
                e.stopPropagation();
                onHover(item.id);
            }}
            onPointerOut={(e) => {
                e.stopPropagation();
                onHover(null);
            }}
            onClick={(e) => {
                e.stopPropagation();
                onSelect(item.id);
            }}
            castShadow
            receiveShadow
        >
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial color={color} emissive={emissive} metalness={0.25} roughness={0.35} />
        </mesh>
    )
}

export default InteractiveBox;