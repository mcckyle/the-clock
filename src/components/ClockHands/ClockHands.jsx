//File name: ClockHands.jsx
//Author: Kyle McColgan
//Date: 22 December 2026
//Description: This file contains the clock hands component for the Analog Clock React project.

import styles from './ClockHands.module.css';

export default function ClockHands({ style })
{
    return (
        <div className={styles.hands} style={style}>
            <div className={styles.handWrapper}>
                <div className={styles.hourHand} />
            </div>
            <div className={styles.handWrapper}>
                <div className={styles.minuteHand} />
            </div>
            <div className={styles.handWrapper}>
                <div className={styles.secondHand} />
            </div>
        </div>
    );
}
