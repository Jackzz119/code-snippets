import { Html } from '@react-three/drei';

const HtmlOverlay = ({ objectCount, hoveredId, selectedId }) => {
    return (
        <Html fullscreen>
            <div style={{
                position: 'absolute',
                top: 12,
                left: 12,
                color: '#e2e8f0',
                background: 'rgba(2, 6, 23, 0.75)',
                border: '1px solid rgba(148, 163, 184, 0.35)',
                borderRadius: 10,
                padding: '10px 12px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 12,
                lineHeight: 1.5,
                pointerEvents: 'none'
            }}>
                <div>Objects: {objectCount}</div>
                <div>Hovered: {hoveredId ?? 'None'}</div>
                <div>Selected: {selectedId ?? 'None'}</div>
                <div>Clear Selection: Esc</div>
            </div>
        </Html>
    )
}

export default HtmlOverlay;