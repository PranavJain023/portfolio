// ===== Exact Neon Flow Effect (matching React component) =====
// Uses the same threejs-components library as the React version

(function () {
    const canvas = document.getElementById('neonTubesCanvas');
    if (!canvas) return;

    // Helper for random colors
    const randomColors = (count) => {
        return new Array(count)
            .fill(0)
            .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
    };

    let tubesApp = null;

    // Load the exact library from CDN (same as React component)
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
        import TubesCursor from 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js';
        
        const canvas = document.getElementById('neonTubesCanvas');
        
        // Initialize with same config as React component
        const app = TubesCursor(canvas, {
            tubes: {
                colors: ["#f967fb", "#53bc28", "#6958d5"],
                lights: {
                    intensity: 200,
                    colors: ["#83f36e", "#fe8a2e", "#ff008a", "#60aed5"]
                }
            }
        });
        
        // Store reference globally for click handler
        window.tubesApp = app;
        
        // Click to randomize colors (same as React component)
        canvas.addEventListener('click', () => {
            const colors = new Array(3)
                .fill(0)
                .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
            
            const lightsColors = new Array(4)
                .fill(0)
                .map(() => "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
            
            app.tubes.setColors(colors);
            app.tubes.setLightsColors(lightsColors);
        });
    `;

    document.head.appendChild(script);
})();
