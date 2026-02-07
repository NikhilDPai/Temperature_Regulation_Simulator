import { useState } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Snowflake, Droplets, Brain } from 'lucide-react';
import styles from './TemperatureLab.module.css';

const TemperatureLab = () => {
    const [temp, setTemp] = useState(37.0);

    // Determine state based on temp
    const getState = (t) => {
        if (t < 36.5) return 'cold';
        if (t > 37.5) return 'hot';
        return 'normal';
    };

    const state = getState(temp);

    // Dynamic Gradient Colors
    const getGradientColors = (t) => {
        // format: [core, mid, edge]
        if (t < 36.5) return ['#ff0000', '#55aaff', '#00f0ff']; // Cold: Red Core, Blue edges
        if (t > 37.5) return ['#880000', '#ff4400', '#ffcc00']; // Hot: Deep Red Core, Yellow/Orange edges
        return ['#ff0000', '#ffaa00', '#ffff00']; // Normal: Red -> Orange -> Yellow
    };

    const [gradCore, gradMid, gradEdge] = getGradientColors(temp);

    const stateConfig = {
        cold: {
            label: "Hypothermia Risk",
            action: "Shivering & Vasoconstriction",
            desc: "The hypothalamus triggers muscle contractions (shivering) to generate heat and constricts blood vessels to retain it.",
            color: "var(--color-cool)",
            icon: <Snowflake />,
        },
        normal: {
            label: "Homeostasis",
            action: "Balanced",
            desc: "The body is at its optimal operating temperature. Metabolic processes function efficiently.",
            color: "#00ff9d",
            icon: <Brain />,
        },
        hot: {
            label: "Hyperthermia Risk",
            action: "Sweating & Vasodilation",
            desc: "The hypothalamus triggers sweat glands to release water (cooling by evaporation) and dilates blood vessels to release heat.",
            color: "var(--color-heat)",
            icon: <Droplets />,
        }
    };

    const config = stateConfig[state];

    return (
        <section id="templab" className={styles.section}>
            <div className="container">
                <h2 className="section-title text-center mb-10">The Temperature Lab</h2>

                <div className={styles.labLayout}>
                    {/* Controls */}
                    <div className={styles.controlsPanel}>
                        <div className={styles.thermostat}>
                            <h3 className={styles.panelTitle}>Hypothalamus Set Point</h3>
                            <div className={styles.tempDisplay} style={{ color: config.color }}>
                                {temp.toFixed(1)}°C
                            </div>

                            <input
                                type="range"
                                min="35.0"
                                max="41.0"
                                step="0.1"
                                value={temp}
                                onChange={(e) => setTemp(parseFloat(e.target.value))}
                                className={styles.slider}
                            />

                            <div className={styles.rangeLabels}>
                                <span>35°C</span>
                                <span>37°C</span>
                                <span>41°C</span>
                            </div>
                        </div>

                        <div className={styles.infoBox} style={{ borderColor: config.color }}>
                            <div className={styles.stateHeader}>
                                {config.icon}
                                <span className={styles.stateLabel} style={{ color: config.color }}>{config.label}</span>
                            </div>
                            <p className={styles.actionText}>{config.action}</p>
                            <p className={styles.descText}>{config.desc}</p>
                        </div>
                    </div>

                    {/* Visualization */}
                    <div className={styles.visualPanel}>
                        <div className={styles.avatarContainer}>

                            {/* Realistic Heat Map SVG */}
                            <svg viewBox="0 0 200 400" className={styles.avatarSvg}>
                                <defs>
                                    <radialGradient id="react-body-gradient" cx="0.5" cy="0.4" r="0.6">
                                        <motion.stop offset="0%" animate={{ stopColor: gradCore }} transition={{ duration: 1 }} />
                                        <motion.stop offset="60%" animate={{ stopColor: gradMid }} transition={{ duration: 1 }} />
                                        <motion.stop offset="100%" animate={{ stopColor: gradEdge }} transition={{ duration: 1 }} />
                                    </radialGradient>

                                    <radialGradient id="sweat-gradient">
                                        <stop offset="0%" stopColor="#fff" stopOpacity="0.8" />
                                        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                                    </radialGradient>

                                    {/* 3D Lighting Filter */}
                                    <filter id="lighting-3d">
                                        <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
                                        <feSpecularLighting in="blur" surfaceScale="5" specularConstant="1" specularExponent="20" lightingColor="#ffffff" result="specular">
                                            <fePointLight x="50" y="-50" z="200" />
                                        </feSpecularLighting>
                                        <feDiffuseLighting in="blur" surfaceScale="5" diffuseConstant="1" lightingColor="#ffffff" result="diffuse">
                                            <fePointLight x="-50" y="-50" z="200" />
                                        </feDiffuseLighting>
                                        <feComposite in="specular" in2="SourceAlpha" operator="in" result="specularOut" />
                                        <feComposite in="diffuse" in2="SourceAlpha" operator="in" result="diffuseOut" />
                                        <feComposite in="SourceGraphic" in2="diffuseOut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litPaint" />
                                        <feComposite in="litPaint" in2="specularOut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
                                    </filter>
                                </defs>

                                {/* Shiver Wrapper (Whole Body) */}
                                <motion.g
                                    animate={state === 'cold' ? { x: [-1, 1, -1, 1, 0] } : {}}
                                    transition={{ repeat: Infinity, duration: 0.1 }}
                                >
                                    {/* Base Silhouette (Realistic Human Form) */}
                                    <path
                                        d="M100,15 
                                           C115,15 125,25 125,40 
                                           C125,52 118,60 112,62
                                           C125,65 145,70 155,80
                                           C165,90 165,120 160,140
                                           C158,150 170,160 175,170
                                           C178,175 178,185 175,190
                                           C172,195 165,190 160,175
                                           C155,160 150,140 145,130
                                           L145,210
                                           C145,210 150,260 150,280
                                           C150,320 145,360 140,380
                                           C138,385 130,385 128,380
                                           C125,360 120,300 115,280
                                           L115,260
                                           L100,250
                                           L85,260
                                           L85,280
                                           C80,300 75,360 72,380
                                           C70,385 62,385 60,380
                                           C55,360 50,320 50,280
                                           C50,260 55,210 55,210
                                           L55,130
                                           C50,140 45,160 40,175
                                           C35,190 28,195 25,190
                                           C22,185 22,175 25,170
                                           C30,160 42,150 40,140
                                           C35,120 35,90 45,80
                                           C55,70 75,65 88,62
                                           C82,60 75,52 75,40
                                           C75,25 85,15 100,15 Z"
                                        fill="url(#react-body-gradient)"
                                        stroke="none"
                                        filter="url(#lighting-3d)"
                                    />

                                    {/* Temp Indicator (Better Visibility: High Contrast Badge) */}
                                    <g transform="translate(100, 140)">
                                        <rect x="-35" y="-15" width="70" height="30" rx="15" fill="rgba(0,0,0,0.6)" stroke="rgba(255,255,255,0.2)" />
                                        <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.8))' }}>
                                            {temp.toFixed(1)}°
                                        </text>
                                    </g>

                                    {/* Shiver Lines (Visual Aid) */}
                                    <motion.g
                                        stroke="#00f0ff"
                                        strokeWidth="2"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: state === 'cold' ? 1 : 0 }}
                                    >
                                        <path d="M35,150 L55,150" />
                                        <path d="M145,150 L165,150" />
                                        <path d="M35,250 L55,250" />
                                        <path d="M145,250 L165,250" />
                                    </motion.g>
                                </motion.g>

                                {/* Sweat Droplets (Overlay) */}
                                <motion.g
                                    fill="url(#sweat-gradient)"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: state === 'hot' ? 1 : 0 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <circle cx="100" cy="50" r="3" />
                                    <circle cx="80" cy="60" r="2.5" />
                                    <circle cx="120" cy="60" r="2.5" />
                                    <circle cx="100" cy="110" r="3" />
                                    <circle cx="90" cy="180" r="2" />
                                    <circle cx="110" cy="180" r="2" />
                                </motion.g>
                            </svg>

                            <div className={styles.statusLabel} style={{ color: config.color, border: `1px solid ${config.color}` }}>
                                STATUS: {state.toUpperCase()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TemperatureLab;
