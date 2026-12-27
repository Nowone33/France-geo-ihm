import styles from './ArianeFil.module.css';
import type { HistoryStep } from "../types";
import type { GeoLevel } from "../types/geo";

interface ArianeFilProps {
    history: HistoryStep[];
    currentLevel: GeoLevel;
    onJump: (step: HistoryStep, index: number) => void;
    onReset: () => void;
}

const ArianeFil = ({ history, currentLevel, onJump, onReset }: ArianeFilProps) => {

    return (
        <nav aria-label="Fil d'Ariane" className={styles.container}>
            <button
                type="button"
                onClick={onReset}
                aria-current={history.length === 0 ? 'page' : undefined}
                className={styles.homeButton}
            >
                France entière
            </button>

            {history.map((step, index) => {
                const isLast = index === history.length - 1;
                return (
                    <span
                        key={`${step.level}-${step.label}-${index}`}
                    >
                        <span aria-hidden="true" className={styles.separator}> &gt; </span>
                        <button
                            type="button"
                            onClick={() => onJump(step, index)}
                            aria-current={isLast ? 'page' : undefined}
                            className={styles.linkButton}
                        >
                            {step.label}
                        </button>
                    </span>
                );
            })}

            <span className='{styles.currentLevel}'>Niveau : {currentLevel}</span>
        </nav>
    )
}

export default ArianeFil;