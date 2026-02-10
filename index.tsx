
import React from 'react';
import { createRoot } from 'react-dom/client';
import { VirtualServer } from './VirtualServer';

const ServerApp = () => {
    React.useEffect(() => {
        const server = new VirtualServer();
        console.log("Virtual Server Instance Started via index.tsx");
        // In a real implementation, this would start WebSocket listeners
    }, []);

    return (
        <div style={{ fontFamily: 'monospace', padding: 20, background: '#111', color: '#0f0', height: '100vh' }}>
            <h1>Bubble Games Dedicated Server</h1>
            <p>Status: Active</p>
            <p>Logs available in console.</p>
        </div>
    );
};

const container = document.getElementById('server-root');
if (container) {
    const root = createRoot(container);
    root.render(<ServerApp />);
}
