//Filename: App.jsx
//Author: Kyle McColgan
//Date: 22 December 2026
//Description: This file contains the app entry point for the Analog Clock React project.

import AnalogClock from './components/AnalogClock/AnalogClock';
import './App.css';

export default function App()
{
  return (
    <main className="app">
      <AnalogClock />
    </main>
  );
}
