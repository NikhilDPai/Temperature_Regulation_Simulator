import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Eye, Wind, Activity } from 'lucide-react'; // Basic icons
import styles from './ANSBlueprint.module.css';

const ANSBlueprint = () => {
    const [system, setSystem] = useState('sympathetic'); // 'sympathetic' or 'parasympathetic'

    const content = {
        sympathetic: {
            title: "Sympathetic Nervous System",
            subtitle: "Fight or Flight",
            color: "var(--color-heat)",
            description: "Prepares the body for intense physical activity or threat response.",
            effects: [
                { icon: <Heart />, organ: "Heart", action: "Accelerates Rate (Tachycardia)" },
                { icon: <Eye />, organ: "Eyes", action: "Dilates Pupils (Better Vision)" },
                { icon: <Wind />, organ: "Lungs", action: "Dilates Bronchi (More Oxygen)" },
                { icon: <Activity />, organ: "Digestion", action: "Inhibits (Saves Energy)" },
            ]
        },
        parasympathetic: {
            title: "Parasympathetic Nervous System",
            subtitle: "Rest and Digest",
            color: "var(--color-cool)",
            description: "Conserves energy as it slows the heart rate and relaxes muscles.",
            effects: [
                { icon: <Heart />, organ: "Heart", action: "Slooooows Rate (Bradycardia)" },
                { icon: <Eye />, organ: "Eyes", action: "Constricts Pupils" },
                { icon: <Wind />, organ: "Lungs", action: "Constricts Bronchi" },
                { icon: <Activity />, organ: "Digestion", action: "Stimulates (Digestion)" },
            ]
        }
    };

    const current = content[system];
    const isSympathetic = system === 'sympathetic';

    return (
        <section id="blueprint" className={styles.section}>
            <div className="container">
                <h2 className="section-title text-center mb-10">The ANS Blueprint</h2>

                {/* Toggle Switch */}
                <div className={styles.toggleContainer}>
                    <button
                        className={`${styles.toggleBtn} ${!isSympathetic ? styles.active : ''}`}
                        onClick={() => setSystem('parasympathetic')}
                        style={{ borderColor: 'var(--color-cool)' }}
                    >
                        Rest & Digest
                    </button>

                    <div className={styles.switchTrack}>
                        <motion.div
                            className={styles.switchHandle}
                            animate={{ x: isSympathetic ? '100%' : '0%' }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            style={{ background: isSympathetic ? 'var(--color-heat)' : 'var(--color-cool)' }}
                        />
                    </div>

                    <button
                        className={`${styles.toggleBtn} ${isSympathetic ? styles.active : ''}`}
                        onClick={() => setSystem('sympathetic')}
                        style={{ borderColor: 'var(--color-heat)' }}
                    >
                        Fight or Flight
                    </button>
                </div>

                {/* Content Display */}
                <div className={styles.displayGrid}>
                    {/* Left: Info */}
                    <motion.div
                        key={system}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className={styles.infoPanel}
                        style={{ borderColor: current.color, boxShadow: `0 0 20px ${current.color}20` }}
                    >
                        <h3 className={styles.systemTitle} style={{ color: current.color }}>{current.title}</h3>
                        <h4 className={styles.systemSubtitle}>{current.subtitle}</h4>
                        <p className={styles.systemDesc}>{current.description}</p>
                    </motion.div>

                    {/* Right: Organ Effects */}
                    <div className={styles.effectsGrid}>
                        <AnimatePresence mode='wait'>
                            {current.effects.map((effect, idx) => (
                                <motion.div
                                    key={system + idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className={styles.effectCard}
                                >
                                    <div className={styles.iconBox} style={{ color: current.color }}>
                                        {effect.icon}
                                    </div>
                                    <div className={styles.effectText}>
                                        <strong>{effect.organ}</strong>
                                        <span>{effect.action}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Central Graphic (Abstract) */}
                <div className={styles.humanGraphic}>
                    <motion.div
                        className={styles.core}
                        animate={{
                            boxShadow: isSympathetic
                                ? '0 0 50px var(--color-heat)'
                                : '0 0 30px var(--color-cool)',
                            scale: isSympathetic ? [1, 1.1, 1] : [1, 1.02, 1],
                        }}
                        transition={{ duration: isSympathetic ? 0.3 : 1.5, repeat: Infinity }}
                        style={{ background: current.color }}
                    />
                    <p className="text-center mt-4 text-sm text-gray-500">
                        Core Activity Level: {isSympathetic ? 'HIGH' : 'LOW'}
                    </p>
                </div>

            </div>
        </section>
    );
};

export default ANSBlueprint;
