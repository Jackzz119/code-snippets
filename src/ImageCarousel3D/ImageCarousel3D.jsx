import { useState } from 'react';
import Carousel from './Carousel';
import { Canvas } from '@react-three/fiber'

const ImageCarousel3D = () => {
  const images = [
    'https://picsum.photos/id/10/600/400',
    'https://picsum.photos/id/11/600/400',
    'https://picsum.photos/id/12/600/400',
    'https://picsum.photos/id/13/600/400',
    'https://picsum.photos/id/14/600/400',
  ]

  const [active, setActive] = useState(0);

  return (
    <div style={{width: '100vw', height: '100vh', background: '#111'}}>
      <Canvas camera={{position: [0, 0, 10], fov: 50}}>
        <ambientLight intensity={0.5} />
        <Carousel active={active} images={images} />
      </Canvas>

      <div style={{position: 'absolute', bottom: 40, width: '100%', textAlign:'center'}}>
        <button onClick={() => setActive(s => (s - 1 + images.length) % images.length)}>Prev</button>
        <button onClick={() => setActive(s => (s + 1) % images.length)} style={{marginLeft: 20}}>Next</button>        
      </div>
    </div>
  );
}

export default ImageCarousel3D;
