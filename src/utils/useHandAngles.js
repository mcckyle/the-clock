//File name: useHandAngles.js
//Author: Kyle McColgan
//Date: 22 December 2026
//Description: This file contains a utility function for clock hand positioning in the AnalogClock React project.

export default function useHandAngles({ h, m, s })
{
    return {
        "--hourDeg": `${(h % 12) * 30}deg`,
        "--minuteDeg": `${m * 6}deg`,
        "--secondDeg": `${s * 6}deg`,
    };
}
