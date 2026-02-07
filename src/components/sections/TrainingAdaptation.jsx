import { motion } from 'framer-motion';
import { Shield, Activity, Droplets } from 'lucide-react';
import styles from './TrainingAdaptation.module.css';

const adaptations = [
    {
        title: "Plasma Volume Expansion",
        icon: <Droplets />,
        desc: "Within days of heat training, blood plasma volume increases by 10-12%. This supports better sweating without compromising blood flow to muscles.",
        delay: 0.1
    },
    {
        title: "Earlier Sweat Onset",
        icon: <Activity />,
        desc: "Athletes start sweating at a lower core temperature. This proactive cooling prevents rapid heat spikes during intense effort.",
        delay: 0.2
    },
    {
        title: "Electrolyte Conservation",
        icon: <Shield />,
        desc: "Sweat becomes more dilute (less salty), preserving vital electrolytes like Sodium and Potassium needed for muscle contraction.",
        delay: 0.3
    }
];



const TrainingAdaptation = () => {
    return (
        <section id="training" className={styles.section}>
            <div className="container">

                <div className={styles.adaptationsBlock}>
                    <h2 className="section-title text-center mb-12">Training & Adaptation</h2>

                    <div className={styles.grid}>
                        {adaptations.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: item.delay }}
                                className={styles.card}
                            >
                                <div className={styles.iconWrapper}>{item.icon}</div>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDesc}>{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrainingAdaptation;
