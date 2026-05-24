"use client";

import { useEffect, useRef } from "react";

export const useSoundEffect = (soundOn: boolean, activeSection: number) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);
  const filterNodeRef = useRef<BiquadFilterNode | null>(null);

  useEffect(() => {
    if (!soundOn) {
      // Turn sound off
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
        oscillatorsRef.current = [];
        gainNodeRef.current = null;
        filterNodeRef.current = null;
      }
      return;
    }

    // Initialize Web Audio context
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Master volume control
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    // Smooth ramp up
    masterGain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2);
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    // Create a low pass filter for warm, dark sound
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(180, ctx.currentTime);
    filter.Q.setValueAtTime(3, ctx.currentTime);
    filter.connect(masterGain);
    filterNodeRef.current = filter;

    // Frequencies representing a warm drone chord (C2, G2, C3, G3)
    const baseFrequencies = [65.41, 98.0, 130.81, 196.0];
    const oscillators: OscillatorNode[] = [];

    baseFrequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      // Mix of sawtooth and triangle waves for organic warmth
      osc.type = index % 2 === 0 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Low-frequency oscillator (LFO) for natural breathing/detuning
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.1 + index * 0.05, ctx.currentTime); // very slow
      lfoGain.gain.setValueAtTime(0.5, ctx.currentTime); // minor pitch shifting (cents)
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      lfo.start();
      osc.connect(filter);
      osc.start();

      oscillators.push(osc);
    });

    oscillatorsRef.current = oscillators;

    return () => {
      if (ctx.state !== "closed") {
        ctx.close();
      }
    };
  }, [soundOn]);

  // Adjust synthesizer parameters based on activeSection
  useEffect(() => {
    if (!soundOn || !audioCtxRef.current || !filterNodeRef.current) return;

    const ctx = audioCtxRef.current;
    const filter = filterNodeRef.current;
    const now = ctx.currentTime;

    // Define tone shifts for each section
    // 0: Hero, 1: About, 2: Skills, 3: Projects, 4: Experience, 5: Contact
    const sectionSettings = [
      { filterFreq: 150, gain: 0.12, pitchMult: 1.0 },   // Section 0: Low, deep drone
      { filterFreq: 220, gain: 0.15, pitchMult: 1.05 },  // Section 1: Warmer, breathing
      { filterFreq: 380, gain: 0.10, pitchMult: 1.2 },   // Section 2: Shimmering, wider
      { filterFreq: 300, gain: 0.14, pitchMult: 1.15 },  // Section 3: Highs and lows
      { filterFreq: 250, gain: 0.16, pitchMult: 1.0 },   // Section 4: Deep, constant path
      { filterFreq: 420, gain: 0.12, pitchMult: 1.25 },  // Section 5: Soft, high ending chord
      { filterFreq: 200, gain: 0.10, pitchMult: 1.0 },   // Section 6: Distant cosmic hum
    ];

    const currentSetting = sectionSettings[activeSection] || sectionSettings[0];

    // Ramp filter frequency smoothly
    filter.frequency.cancelScheduledValues(now);
    filter.frequency.exponentialRampToValueAtTime(currentSetting.filterFreq, now + 1.5);

    // Ramp gain slightly to respond to section changes
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.cancelScheduledValues(now);
      gainNodeRef.current.gain.linearRampToValueAtTime(currentSetting.gain, now + 1.0);
    }

    // Shift oscillator frequencies slightly to simulate chord alterations
    oscillatorsRef.current.forEach((osc, idx) => {
      const baseFreqs = [65.41, 98.0, 130.81, 196.0];
      const targetFreq = baseFreqs[idx] * currentSetting.pitchMult;
      osc.frequency.cancelScheduledValues(now);
      osc.frequency.exponentialRampToValueAtTime(targetFreq, now + 2.0);
    });
  }, [soundOn, activeSection]);
};
