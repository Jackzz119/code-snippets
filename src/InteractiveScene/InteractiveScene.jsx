import { Canvas } from '@react-three/fiber'
import SceneContent from './SceneContent'

const InteractiveScene = () => {
    return (
        <div style={{ width: '100vw', height: '100vh', background: '#020617', position: 'relative' }}>
            <Canvas camera={{position: [0, 1.6, 7], fov: 55}} shadow>
                <SceneContent />
            </Canvas>
        </div>
    )
}

export default InteractiveScene;