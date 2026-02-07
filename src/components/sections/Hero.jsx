import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            {/* Background Elements */}
            <div className={styles.background}>
                <div className={styles.heatMap}></div>
                <div className={styles.gridOverlay}></div>
            </div>

            <div className={`container ${styles.content}`}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className={styles.textContent}
                >
                    <h2 className={styles.subtitle}>Human Physiology Simulation</h2>
                    <h1 className={styles.title}>
                        <span className="neon-text-heat">Temp</span> Regulation<br />
                        <span className="neon-text-cool">Simulator</span>
                    </h1>
                    <p className={styles.description}>
                        Explore how your body fights to maintain balance.
                        From the Sympathetic surge to the Hypothalamus thermostat.
                    </p>

                    <motion.a
                        href="#blueprint"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`btn btn-primary ${styles.cta}`}
                    >
                        Start Learning
                    </motion.a>
                </motion.div>

                {/* Visualizer */}
                <div className={styles.visualizer}>
                    <div className={styles.heartContainer}>
                        <svg viewBox="0 0 500 200" className={styles.ecgLine}>
                            <polyline
                                points="0,100 100,100 120,50 140,150 160,100 250,100 300,100 320,50 340,150 360,100 500,100"
                                fill="none"
                                stroke="var(--color-heat)"
                                strokeWidth="3"
                            />
                        </svg>
                        <div className={styles.heartIcon}>❤️</div>
                    </div>
                </div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={styles.scrollIndicator}
            >
                <ArrowDown color="var(--color-text-secondary)" />
            </motion.div>
        </section>
    );
};

export default Hero;
