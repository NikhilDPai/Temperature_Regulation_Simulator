import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ChevronRight } from 'lucide-react';
import styles from './ActivityComparison.module.css';

// Mock Data Generation
const generateData = (activity) => {
    const data = [];
    let hr = 70;
    let temp = 37.0;

    for (let i = 0; i <= 30; i++) { // 30 minutes
        if (activity === 'run') {
            hr = Math.min(170, hr + (i < 5 ? 15 : i < 15 ? 2 : 0.5));
            temp = Math.min(39.0, temp + (i < 10 ? 0.05 : 0.08));
        } else {
            hr = Math.min(110, hr + (i < 5 ? 5 : 0.5));
            temp = Math.min(37.4, temp + (i < 10 ? 0.02 : 0.01));
        }

        // Add some random noise
        const hrNoise = Math.random() * 2 - 1;
        const tempNoise = Math.random() * 0.1 - 0.05;

        data.push({
            time: i,
            heartRate: Math.round(hr + hrNoise),
            bodyTemp: parseFloat((temp + tempNoise).toFixed(1)),
        });
    }
    return data;
};

const walkData = generateData('walk');
const runData = generateData('run');

const ActivityComparison = () => {
    const [activeTab, setActiveTab] = useState('walk');
    const [chartData, setChartData] = useState(walkData);
    const [animationKey, setAnimationKey] = useState(0); // To re-trigger chart animation

    useEffect(() => {
        setChartData(activeTab === 'walk' ? walkData : runData);
        setAnimationKey(prev => prev + 1);
    }, [activeTab]);

    return (
        <section id="comparison" className={styles.section}>
            <div className="container">
                <h2 className="section-title text-center mb-10">Walking vs. Running</h2>

                <div className={styles.layout}>
                    {/* Controls / Context */}
                    <div className={styles.contextPanel}>
                        <p className={styles.intro}>
                            Compare how the cardiovascular and thermoregulatory systems respond to different intensities of physical demand.
                        </p>

                        <div className={styles.toggleGroup}>
                            <button
                                className={`${styles.toggleBtn} ${activeTab === 'walk' ? styles.active : ''}`}
                                onClick={() => setActiveTab('walk')}
                            >
                                Walking (Low Intensity)
                            </button>
                            <button
                                className={`${styles.toggleBtn} ${activeTab === 'run' ? styles.active : ''}`}
                                onClick={() => setActiveTab('run')}
                            >
                                Running (High Intensity)
                            </button>
                        </div>

                        <div className={styles.statsGrid}>
                            <div className={styles.statBox}>
                                <span className={styles.statLabel}>Avg Heart Rate</span>
                                <span className={styles.statValue} style={{ color: activeTab === 'run' ? 'var(--color-heat)' : 'var(--color-success)' }}>
                                    {activeTab === 'walk' ? '95' : '155'} <span className="text-sm">bpm</span>
                                </span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statLabel}>Core Temp Rise</span>
                                <span className={styles.statValue} style={{ color: activeTab === 'run' ? 'var(--color-heat)' : 'var(--color-success)' }}>
                                    {activeTab === 'walk' ? '+0.4' : '+1.8'} <span className="text-sm">°C</span>
                                </span>
                            </div>
                            <div className={styles.statBox}>
                                <span className={styles.statLabel}>Sweat Rate</span>
                                <span className={styles.statValue}>
                                    {activeTab === 'walk' ? 'Low' : 'High'}
                                </span>
                            </div>
                        </div>

                        <div className={styles.insightBox}>
                            <ChevronRight className={styles.icon} />
                            <p>
                                {activeTab === 'walk'
                                    ? "At low intensity, blood flow increases slightly to muscles. Heat generation is manageable, requiring minimal sweating."
                                    : "During running, metabolic heat skyrockets. The heart pumps furiously to send blood to muscles (for O2) AND skin (for cooling). This competition is vital!"}
                            </p>
                        </div>
                    </div>

                    {/* Charts */}
                    <div className={styles.chartPanel} key={animationKey}>
                        <div className={styles.chartContainer}>
                            <h3 className={styles.chartTitle}>Physiological Response Over 30 Mins</h3>
                            <ResponsiveContainer width="100%" height={350}>
                                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                                    <XAxis
                                        dataKey="time"
                                        stroke="#888"
                                        label={{ value: 'Time (mins)', position: 'insideBottomRight', offset: -5 }}
                                    />
                                    <YAxis
                                        yAxisId="left"
                                        stroke="var(--color-heat)"
                                        label={{ value: 'Heart Rate (bpm)', angle: -90, position: 'insideLeft' }}
                                        domain={[60, 180]}
                                    />
                                    <YAxis
                                        yAxisId="right"
                                        orientation="right"
                                        stroke="var(--color-cool)"
                                        label={{ value: 'Temp (°C)', angle: 90, position: 'insideRight' }}
                                        domain={[36, 40]}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#111', border: '1px solid #444' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Legend verticalAlign="top" />
                                    <Line
                                        yAxisId="left"
                                        type="monotone"
                                        dataKey="heartRate"
                                        stroke="var(--color-heat)"
                                        strokeWidth={3}
                                        dot={false}
                                        name="Heart Rate"
                                        animationDuration={1500}
                                    />
                                    <Line
                                        yAxisId="right"
                                        type="monotone"
                                        dataKey="bodyTemp"
                                        stroke="var(--color-cool)"
                                        strokeWidth={3}
                                        dot={false}
                                        name="Core Temp"
                                        animationDuration={2000}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ActivityComparison;
