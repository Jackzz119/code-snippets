import { useRef } from "react";
import { useFrame } from '@react-three/fiber';
import { easing } from 'maath';
import CarouseItem from './CarouselItem';

const Carousel = ({active, images}) => {
    const rootRef = useRef();

    useFrame((state, delta) => {
        const targetRotation = -(active / images.length) * Math.PI * 2;
        easing.damp(rootRef.current.rotation, 'y', targetRotation, 0.25, delta)
    });

    return (
        <group ref={rootRef}>
            {images.map((url, i) => (
                <CarouseItem key={url} url={url} index={i} total={images.length} activeIndex={active} />
            ))}
        </group>
    )
}

export default Carousel;