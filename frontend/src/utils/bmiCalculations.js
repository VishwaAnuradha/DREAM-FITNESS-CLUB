/**
 * Pure BMI calculation, unit conversion, and WHO prescription utilities
 */

export function calculateMetricBmi(heightCm, weightKg) {
  if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
    return null;
  }
  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);
  const minKg = (18.5 * heightMeters * heightMeters).toFixed(1);
  const maxKg = (24.9 * heightMeters * heightMeters).toFixed(1);

  return {
    bmi,
    idealRange: `${minKg} – ${maxKg} kg`,
  };
}

export function calculateImperialBmi(feet, inches, weightLbs) {
  const totalInches = (Number(feet) || 0) * 12 + (Number(inches) || 0);
  if (totalInches <= 0 || !weightLbs || weightLbs <= 0) {
    return null;
  }
  const bmi = (703 * weightLbs) / (totalInches * totalInches);
  const minLbs = Math.round((18.5 * totalInches * totalInches) / 703);
  const maxLbs = Math.round((24.9 * totalInches * totalInches) / 703);

  return {
    bmi,
    idealRange: `${minLbs} – ${maxLbs} lbs`,
  };
}

export function metricToImperial(heightCm, weightKg) {
  const totalInches = (Number(heightCm) || 0) / 2.54;
  return {
    feet: Math.floor(totalInches / 12),
    inches: Math.round(totalInches % 12),
    weightLbs: Math.round((Number(weightKg) || 0) * 2.20462),
  };
}

export function imperialToMetric(feet, inches, weightLbs) {
  const totalInches = (Number(feet) || 0) * 12 + (Number(inches) || 0);
  return {
    heightCm: Math.round(totalInches * 2.54),
    weightKg: Math.round((Number(weightLbs) || 0) / 2.20462),
  };
}

export function getBmiCategoryDetails(bmi) {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      badgeClasses:
        'bg-blue-500/20 text-blue-400 border-blue-500/40 shadow-[0_0_15px_rgba(59,130,246,0.3)]',
      dotClass: 'bg-blue-400',
      glowClass: 'bg-blue-500/15',
      summary: 'Below optimal lean mass.',
      prescription:
        'Heavy compound hypertrophy routines (3-4 sets of 6-10 reps) coupled with a 400-500 kcal surplus rich in amino acids and clean complex carbs.',
    };
  }

  if (bmi >= 18.5 && bmi <= 24.9) {
    return {
      label: 'Optimal / Healthy',
      badgeClasses:
        'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.3)]',
      dotClass: 'bg-emerald-400',
      glowClass: 'bg-emerald-500/15',
      summary: 'Prime biometric bracket!',
      prescription:
        'Maintain athletic conditioning with progressive overload resistance training 4 days/week, athletic speed work, and optimal protein intake (1.6g–2.0g per kg).',
    };
  }

  if (bmi >= 25.0 && bmi <= 29.9) {
    return {
      label: 'Overweight',
      badgeClasses:
        'bg-amber-500/20 text-amber-400 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.3)]',
      dotClass: 'bg-amber-400',
      glowClass: 'bg-amber-500/15',
      summary: 'Slightly elevated body mass index.',
      prescription:
        'Integrate high-density resistance training with 25 minutes of HIIT 2x/week. Target a mild 300 kcal deficit while keeping protein and hydration high.',
    };
  }

  return {
    label: 'High Risk / Obese',
    badgeClasses:
      'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-[0_0_15px_rgba(244,63,94,0.3)]',
    dotClass: 'bg-rose-400',
    glowClass: 'bg-rose-500/15',
    summary: 'Elevated health risk zone.',
    prescription:
      'Begin with joint-safe metabolic work (sled pushes, rowers, swimming) and 1-on-1 personalized trainer supervision to build sustainable, lasting habits.',
  };
}

export function getNeedlePercentage(bmi) {
  const minScale = 14;
  const maxScale = 38;
  const raw = ((bmi - minScale) / (maxScale - minScale)) * 100;
  return Math.max(3, Math.min(97, raw));
}
