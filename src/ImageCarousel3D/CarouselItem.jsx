import { useRef } from 'react';
import { useLoader, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { easing } from 'maath';

const CarouselItem = ({url, index, total, activeIndex}) => {
    const ref = useRef();
    const texture = useLoader(THREE.TextureLoader, url);

    const angle = (index / total) * Math.PI * 2;
    const radius = 5;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    useFrame((state, delta) => {
        ref.current.lookAt(0, 0, 0);

        const isActive = activeIndex === index;
        easing.damp3(ref.current.scale, isActive ? [1.5, 1.5, 1] : [1, 1, 1], 0.15, delta);
        
        easing.damp(ref.current.material, 'opacity', isActive ? 1 : 0.5, 0.15, delta);
    })

    return (
        <mesh ref={ref} position={[x, 0, z]}>
            <planeGeometry args={[3, 2]} />
            <meshBasicMaterial map={texture} transparent={true} />
        </mesh>
    )
}

export default CarouselItem;