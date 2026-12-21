import { useState, useMemo } from 'react';
import {
  calculateMetricBmi,
  calculateImperialBmi,
  metricToImperial,
  imperialToMetric,
  getBmiCategoryDetails,
  getNeedlePercentage,
} from '../../utils/bmiCalculations';

export default function BmiCalculator({ onOpenTrial }) {
  const [unit, setUnit] = useState('metric'); // 'metric' | 'imperial'

  // Metric State (stored as strings to prevent leading zeros like "0180" when editing)
  const [heightCm, setHeightCm] = useState('175');
  const [weightKg, setWeightKg] = useState('72');

  // Imperial State
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightLbs, setWeightLbs] = useState('158');

  const sanitizeNumericInput = (rawValue) => {
    if (rawValue === '') return '';
    return rawValue.replace(/^0+(?=\d)/, '');
  };

  const handleUnitSwitch = (nextUnit) => {
    if (nextUnit === unit) return;

    if (nextUnit === 'metric') {
      const converted = imperialToMetric(Number(heightFt), Number(heightIn), Number(weightLbs));
      setHeightCm(converted.heightCm > 0 ? String(converted.heightCm) : '');
      setWeightKg(converted.weightKg > 0 ? String(converted.weightKg) : '');
    } else {
      const converted = metricToImperial(Number(heightCm), Number(weightKg));
      setHeightFt(converted.feet > 0 ? String(converted.feet) : '');
      setHeightIn(converted.feet > 0 ? String(converted.inches) : '');
      setWeightLbs(converted.weightLbs > 0 ? String(converted.weightLbs) : '');
    }
    setUnit(nextUnit);
  };

  const result = useMemo(() => {
    const calc =
      unit === 'metric'
        ? calculateMetricBmi(Number(heightCm), Number(weightKg))
        : calculateImperialBmi(Number(heightFt), Number(heightIn), Number(weightLbs));

    if (!calc) {
      return {
        formattedBmi: '--',
        idealRange: '--',
        needlePercent: 50,
        category: getBmiCategoryDetails(22),
      };
    }

    return {
      formattedBmi: calc.bmi.toFixed(1),
      idealRange: calc.idealRange,
      needlePercent: getNeedlePercentage(calc.bmi),
      category: getBmiCategoryDetails(calc.bmi),
    };
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  return (
    <section id="bmi" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto scroll-mt-28">
      {/* Section Header */}
      <div className="text-center mb-12">
        <span className="inline-block text-xs font-bold tracking-widest text-purple-700 dark:text-purple-400 uppercase bg-purple-100 dark:bg-purple-950/60 px-3.5 py-1 rounded-full border border-purple-300 dark:border-purple-500/30">
          Biometric Analysis
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
          CALCULATE YOUR BODY MASS INDEX
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 mt-3 max-w-xl mx-auto">
          Input your measurements below to calculate your Body Mass Index (BMI), identify your optimal weight bracket, and unlock targeted workout protocols.
        </p>
      </div>

      {/* Main Calculator Glass Card */}
      <div className="relative glass-card rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-[0_15px_50px_rgba(0,0,0,0.8)]">
        {/* Unit Toggle Tabs */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-purple-200 dark:border-purple-500/20 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-purple-700 dark:text-purple-300 uppercase tracking-wider">
              Unit System:
            </span>
          </div>

          <div className="inline-flex p-1 rounded-full bg-purple-100 dark:bg-[#10051e] border border-purple-300 dark:border-purple-500/30 shadow-inner">
            <button
              type="button"
              onClick={() => handleUnitSwitch('metric')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                unit === 'metric'
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Metric (cm / kg)
            </button>
            <button
              type="button"
              onClick={() => handleUnitSwitch('imperial')}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
                unit === 'imperial'
                  ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Imperial (ft / lbs)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT COLUMN: INPUTS */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {unit === 'metric' ? (
              <div className="space-y-6">
                {/* Metric Height */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="heightCmInput" className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      Height
                    </label>
                    <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-500/30">
                      {heightCm || 0} cm
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="heightCmInput"
                      type="number"
                      min="50"
                      max="250"
                      value={heightCm}
                      onChange={(e) => setHeightCm(sanitizeNumericInput(e.target.value))}
                      placeholder="e.g. 175"
                      className="w-full bg-purple-50/70 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-2xl pl-5 pr-14 py-3.5 text-slate-900 dark:text-white font-mono text-base placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/80 px-2 py-1 rounded pointer-events-none">
                      cm
                    </span>
                  </div>
                  <input
                    type="range"
                    min="120"
                    max="220"
                    value={Math.min(220, Math.max(120, Number(heightCm) || 120))}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full mt-2 cursor-pointer"
                  />
                </div>

                {/* Metric Weight */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="weightKgInput" className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      Weight
                    </label>
                    <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-500/30">
                      {weightKg || 0} kg
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="weightKgInput"
                      type="number"
                      min="20"
                      max="300"
                      value={weightKg}
                      onChange={(e) => setWeightKg(sanitizeNumericInput(e.target.value))}
                      placeholder="e.g. 72"
                      className="w-full bg-purple-50/70 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-2xl pl-5 pr-14 py-3.5 text-slate-900 dark:text-white font-mono text-base placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/80 px-2 py-1 rounded pointer-events-none">
                      kg
                    </span>
                  </div>
                  <input
                    type="range"
                    min="35"
                    max="160"
                    value={Math.min(160, Math.max(35, Number(weightKg) || 35))}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full mt-2 cursor-pointer"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Imperial Height */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      Height (Feet &amp; Inches)
                    </label>
                    <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-500/30">
                      {heightFt || 0} ft {heightIn || 0} in
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative">
                      <input
                        type="number"
                        min="3"
                        max="8"
                        value={heightFt}
                        onChange={(e) => setHeightFt(sanitizeNumericInput(e.target.value))}
                        placeholder="5"
                        className="w-full bg-purple-50/70 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-2xl pl-5 pr-12 py-3.5 text-slate-900 dark:text-white font-mono text-base focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/80 px-2 py-1 rounded pointer-events-none">
                        ft
                      </span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        min="0"
                        max="11"
                        value={heightIn}
                        onChange={(e) => setHeightIn(sanitizeNumericInput(e.target.value))}
                        placeholder="9"
                        className="w-full bg-purple-50/70 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-2xl pl-5 pr-12 py-3.5 text-slate-900 dark:text-white font-mono text-base focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/80 px-2 py-1 rounded pointer-events-none">
                        in
                      </span>
                    </div>
                  </div>
                </div>

                {/* Imperial Weight */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="weightLbsInput" className="text-sm font-semibold text-slate-800 dark:text-gray-200">
                      Weight
                    </label>
                    <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/60 px-2 py-0.5 rounded border border-purple-300 dark:border-purple-500/30">
                      {weightLbs || 0} lbs
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      id="weightLbsInput"
                      type="number"
                      min="60"
                      max="600"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(sanitizeNumericInput(e.target.value))}
                      placeholder="158"
                      className="w-full bg-purple-50/70 dark:bg-[#120521] border border-purple-300 dark:border-purple-500/30 focus:border-purple-500 dark:focus:border-purple-400 rounded-2xl pl-5 pr-14 py-3.5 text-slate-900 dark:text-white font-mono text-base focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-700 dark:text-purple-400 bg-purple-100 dark:bg-purple-950/80 px-2 py-1 rounded pointer-events-none">
                      lbs
                    </span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="350"
                    value={Math.min(350, Math.max(80, Number(weightLbs) || 80))}
                    onChange={(e) => setWeightLbs(e.target.value)}
                    className="w-full mt-2 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Quick Reference Spectrum Scale */}
            <div className="pt-4 border-t border-purple-200 dark:border-purple-500/20">
              <div className="text-[11px] font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider mb-2 flex justify-between">
                <span>WHO Standard BMI Categories</span>
                <span className="text-purple-700 dark:text-purple-300">Target Range: 18.5 – 24.9</span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-purple-100 dark:bg-[#0e0419] overflow-hidden flex">
                <div className="h-full bg-blue-400 flex-1" title="Underweight (< 18.5)"></div>
                <div className="h-full bg-emerald-400 flex-[1.5]" title="Normal (18.5 - 24.9)"></div>
                <div className="h-full bg-amber-400 flex-1" title="Overweight (25 - 29.9)"></div>
                <div className="h-full bg-rose-500 flex-1" title="Obese (>= 30)"></div>
              </div>

              <div className="grid grid-cols-4 gap-1 text-center text-[10px] sm:text-[11px] mt-2 font-medium">
                <div className="text-blue-600 dark:text-blue-400">
                  &lt; 18.5
                  <br />
                  <span className="text-slate-500 dark:text-gray-400">Underweight</span>
                </div>
                <div className="text-emerald-600 dark:text-emerald-400">
                  18.5 - 24.9
                  <br />
                  <span className="text-slate-500 dark:text-gray-400">Normal</span>
                </div>
                <div className="text-amber-600 dark:text-amber-400">
                  25 - 29.9
                  <br />
                  <span className="text-slate-500 dark:text-gray-400">Overweight</span>
                </div>
                <div className="text-rose-600 dark:text-rose-400">
                  &ge; 30
                  <br />
                  <span className="text-slate-500 dark:text-gray-400">Obese</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: DYNAMIC RESULTS CARD */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-gradient-to-b from-purple-50 to-white dark:from-[#160728]/95 dark:to-[#0e031c]/95 border border-purple-200 dark:border-purple-500/30 p-6 sm:p-7 relative overflow-hidden shadow-lg dark:shadow-2xl">
            <div
              className={`absolute -top-10 -right-10 w-48 h-48 rounded-full blur-[80px] pointer-events-none transition-all duration-500 ${result.category.glowClass}`}
            ></div>

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-purple-700 dark:text-purple-300 font-bold">
                  Your Calculated BMI
                </span>
                <span className="text-[10px] text-slate-500 dark:text-gray-400 font-mono">Live Updated</span>
              </div>

              {/* BMI Score */}
              <div className="my-4 text-center">
                <div className="font-display text-6xl sm:text-7xl font-black text-slate-900 dark:text-white tracking-tight drop-shadow-[0_0_20px_rgba(168,85,247,0.3)] dark:drop-shadow-[0_0_25px_rgba(168,85,247,0.5)]">
                  {result.formattedBmi}
                </div>

                {/* Status Badge */}
                <div
                  className={`inline-flex items-center gap-1.5 mt-3 px-5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest border transition-all ${result.category.badgeClasses}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full animate-pulse ${result.category.dotClass}`}
                  ></span>
                  <span>{result.category.label}</span>
                </div>
              </div>

              {/* Dynamic Interactive Position Meter */}
              <div className="my-5 p-3 rounded-xl bg-white/90 dark:bg-[#0f041d] border border-purple-200 dark:border-purple-500/20">
                <div className="flex justify-between text-[10px] text-slate-500 dark:text-gray-400 font-mono mb-1.5">
                  <span>14 (Min)</span>
                  <span className="text-purple-700 dark:text-purple-300 font-semibold">
                    BMI: {result.formattedBmi}
                  </span>
                  <span>40+ (Max)</span>
                </div>
                <div className="relative w-full h-2 rounded-full bg-slate-200 dark:bg-gray-800">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-emerald-400 via-amber-400 to-rose-500 opacity-70 dark:opacity-60"></div>
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-2 border-purple-600 dark:border-purple-500 shadow-[0_0_10px_#a855f7] transition-all duration-300"
                    style={{ left: `${result.needlePercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Recommended Weight Target Range */}
              <div className="p-3.5 rounded-xl bg-purple-100/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/25 mb-4 text-xs">
                <div className="flex items-center justify-between text-slate-700 dark:text-gray-300">
                  <span className="font-semibold text-purple-700 dark:text-purple-300">
                    Optimal Weight for Your Height:
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{result.idealRange}</span>
                </div>
              </div>

              {/* Personalized Workout & Nutrition Recommendations */}
              <div className="mt-2 text-left">
                <h4 className="text-xs uppercase font-bold tracking-wider text-purple-700 dark:text-purple-300 flex items-center gap-2 mb-2">
                  <i className="fa-solid fa-bullseye text-fuchsia-600 dark:text-fuchsia-400"></i>
                  Tailored Prescription:
                </h4>
                <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                  {result.category.summary}{' '}
                  <strong className="text-slate-900 dark:text-white">Prescription:</strong>{' '}
                  {result.category.prescription}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-purple-200 dark:border-purple-500/20 flex items-center justify-between">
              <button
                type="button"
                onClick={onOpenTrial}
                className="text-xs text-purple-700 dark:text-purple-300 hover:text-purple-950 dark:hover:text-white font-bold flex items-center gap-1.5 transition-colors group"
              >
                <span>Claim Personalized Workout Plan</span>
                <i className="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
              </button>
              <span className="text-[10px] text-slate-400 dark:text-gray-500 uppercase tracking-wider">
                Coach Verified
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
