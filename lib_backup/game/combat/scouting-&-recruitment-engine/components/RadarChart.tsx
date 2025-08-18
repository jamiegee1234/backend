import React from 'react';

interface RadarChartProps {
    stats: Record<string, number>;
}

export const RadarChart: React.FC<RadarChartProps> = ({ stats }) => {
    const labels = Object.keys(stats);
    const values = Object.values(stats);
    const numAxes = labels.length;
    const size = 280;
    const center = size / 2;
    const radius = center * 0.8;

    if (numAxes === 0) return null;

    const angleSlice = (Math.PI * 2) / numAxes;

    // Calculate axis lines
    const axisLines = labels.map((_, i) => {
        const angle = angleSlice * i - Math.PI / 2;
        const x2 = center + radius * Math.cos(angle);
        const y2 = center + radius * Math.sin(angle);
        return { x1: center, y1: center, x2, y2 };
    });

    // Calculate grid lines (polygons)
    const gridLevels = 4;
    const gridLines = Array.from({ length: gridLevels }, (_, levelIndex) => {
        const levelRadius = (radius * (levelIndex + 1)) / gridLevels;
        const points = labels.map((_, i) => {
            const angle = angleSlice * i - Math.PI / 2;
            const x = center + levelRadius * Math.cos(angle);
            const y = center + levelRadius * Math.sin(angle);
            return `${x},${y}`;
        }).join(' ');
        return points;
    });
    
    // Calculate stat shape points
    const statPoints = values.map((value, i) => {
        // Normalize value to 0-1 range (assuming stats are 1-99)
        const normalizedValue = Math.max(0, value / 100);
        const pointRadius = radius * normalizedValue;
        const angle = angleSlice * i - Math.PI / 2;
        const x = center + pointRadius * Math.cos(angle);
        const y = center + pointRadius * Math.sin(angle);
        return `${x},${y}`;
    }).join(' ');
    
    // Calculate label positions
    const textLabels = labels.map((label, i) => {
        const labelRadius = radius * 1.15;
        const angle = angleSlice * i - Math.PI / 2;
        const x = center + labelRadius * Math.cos(angle);
        const y = center + labelRadius * Math.sin(angle);
        
        let textAnchor = "middle";
        if (Math.abs(x - center) < 1) {
            textAnchor = "middle";
        } else if (x > center) {
            textAnchor = "start";
        } else {
            textAnchor = "end";
        }

        return { x, y, label, textAnchor };
    });

    return (
        <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%">
            <g>
                {/* Grid Lines */}
                {gridLines.reverse().map((points, i) => (
                    <polygon
                        key={i}
                        points={points}
                        className="fill-none stroke-slate/20"
                        strokeWidth="1"
                    />
                ))}
                
                {/* Axis Lines */}
                {axisLines.map((line, i) => (
                    <line
                        key={i}
                        x1={line.x1}
                        y1={line.y1}
                        x2={line.x2}
                        y2={line.y2}
                        className="stroke-slate/20"
                        strokeWidth="1"
                    />
                ))}

                {/* Stat Shape */}
                <polygon
                    points={statPoints}
                    className="fill-accent-cyan/20 stroke-accent-cyan"
                    strokeWidth="2"
                />

                {/* Labels */}
                {textLabels.map((text, i) => (
                    <text
                        key={i}
                        x={text.x}
                        y={text.y}
                        dy="0.33em"
                        className="fill-slate text-xs font-semibold"
                        textAnchor={text.textAnchor as any}
                    >
                        {text.label}
                    </text>
                ))}
            </g>
        </svg>
    );
};
