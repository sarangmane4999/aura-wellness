const fs = require('fs');

const path = 'c:/DOWNLOADS/antigravity/HELTH/index.html';
let content = fs.readFileSync(path, 'utf8');

console.log('Original line count:', content.split('\n').length);

// 1. Remove showBMIWarning definition and render in renderDashboard
content = content.replace(/\s*const showBMIWarning = bmi < 16;\s*/g, '\n');
content = content.replace(/\$\{showBMIWarning \? `[\s\S]*?` : ''\}/g, '');

// 2. Remove all .disclaimer elements across the file
content = content.replace(/<div class="disclaimer[^"]*">[\s\S]*?<\/div>/g, '');

// 3. Clean up empty lines or artifacts from removed disclaimers
content = content.replace(/\n\s*\n\s*\n/g, '\n\n');

// 4. Shorten HOME_WORKOUT_NINE text
const shortWorkouts = `const HOME_WORKOUT_NINE = [
  {
    id: 'hw_pushups',
    name: 'Push-ups',
    target: 'Chest, Shoulders & Triceps',
    muscles: 'Chest, Deltoids, Triceps, Core',
    equipment: 'None',
    sets: 3,
    minReps: 10,
    maxReps: 15,
    repsDisplay: '10–15 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Maintain a straight body line. Lower chest to floor with elbows at 45°, then press up.',
    safetyTip: 'Keep core tight; do not sag hips.',
    variations: 'Incline push-ups or knee push-ups.',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&auto=format&fit=crop&q=80',
    category: 'Upper Body'
  },
  {
    id: 'hw_pikepushups',
    name: 'Pike push-ups',
    target: 'Shoulders & Triceps',
    muscles: 'Anterior & Medial Deltoids, Triceps',
    equipment: 'None',
    sets: 3,
    minReps: 8,
    maxReps: 12,
    repsDisplay: '8–12 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Form an inverted V shape. Lower crown of head forward with control, then press back up.',
    safetyTip: 'Keep neck neutral; lower smoothly.',
    variations: 'Hands elevated on a bench or step.',
    img: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=600&auto=format&fit=crop&q=80',
    category: 'Shoulders & Arms'
  },
  {
    id: 'hw_chairdips',
    name: 'Chair dips',
    target: 'Triceps & Front Shoulders',
    muscles: 'Triceps Brachii, Anterior Deltoids',
    equipment: 'Stable chair',
    sets: 3,
    minReps: 10,
    maxReps: 15,
    repsDisplay: '10–15 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Hands on chair edge beside hips. Lower hips vertically to 90° elbow bend, then press up.',
    safetyTip: 'Secure chair against a wall.',
    variations: 'Floor dips or knee push-ups.',
    img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80',
    category: 'Arms'
  },
  {
    id: 'hw_rows',
    name: 'Bodyweight rows / bedsheet rows',
    target: 'Upper Back & Biceps',
    muscles: 'Latissimus Dorsi, Rhomboids, Biceps',
    equipment: 'Sturdy row setup',
    sets: 3,
    minReps: 10,
    maxReps: 15,
    repsDisplay: '10–15 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Grasp secure handles. Pull chest toward hands by driving elbows back, then lower under control.',
    safetyTip: 'Verify anchor is 100% secure before loading weight.',
    variations: 'Resistance band rows or table rows.',
    img: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=600&auto=format&fit=crop&q=80',
    category: 'Back & Pull'
  },
  {
    id: 'hw_superman',
    name: 'Superman',
    target: 'Lower & Upper Back',
    muscles: 'Erector Spinae, Glutes, Hamstrings',
    equipment: 'Floor mat',
    sets: 3,
    minReps: 10,
    maxReps: 15,
    repsDisplay: '10–15 reps',
    isTimed: false,
    defaultRest: 45,
    restDisplay: '45s',
    technique: 'Lie face down. Lift chest, arms, and thighs simultaneously, pause 1–2s, then lower.',
    safetyTip: 'Engage glutes; do not hyperextend neck.',
    variations: 'Bird-Dog on all fours.',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&auto=format&fit=crop&q=80',
    category: 'Back & Posture'
  },
  {
    id: 'hw_squats',
    name: 'Squats',
    target: 'Thighs & Glutes',
    muscles: 'Quadriceps, Glutes, Hamstrings',
    equipment: 'None',
    sets: 3,
    minReps: 15,
    maxReps: 20,
    repsDisplay: '15–20 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Feet shoulder-width. Sit hips back and down to comfortable depth, then drive through feet to stand.',
    safetyTip: 'Keep knees tracking in line with toes.',
    variations: 'Box squats or wall squats.',
    img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80',
    category: 'Lower Body'
  },
  {
    id: 'hw_lunges',
    name: 'Lunges',
    target: 'Thighs & Glutes',
    muscles: 'Quadriceps, Glutes, Calves',
    equipment: 'None',
    sets: 3,
    minReps: 15,
    maxReps: 20,
    repsDisplay: '15–20 reps',
    isTimed: false,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Step forward, lower hips until both knees reach 90°, then push back to start.',
    safetyTip: 'Keep front knee stacked over front ankle.',
    variations: 'Reverse lunges or hand on wall for balance.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&auto=format&fit=crop&q=80',
    category: 'Lower Body'
  },
  {
    id: 'hw_plank',
    name: 'Plank',
    target: 'Core & Abdominals',
    muscles: 'Transverse Abdominis, Obliques, Shoulders',
    equipment: 'Optional mat',
    sets: 3,
    minReps: 30,
    maxReps: 45,
    repsDisplay: '30–45 seconds',
    isTimed: true,
    defaultDuration: 35,
    defaultRest: 60,
    restDisplay: '60s',
    technique: 'Forearms on mat, elbows under shoulders. Hold straight body line, bracing core and glutes.',
    safetyTip: 'Breathe steadily; stop if hips sag.',
    variations: 'Kneeling forearm plank or incline plank.',
    img: 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=600&auto=format&fit=crop&q=80',
    category: 'Core'
  },
  {
    id: 'hw_crunches',
    name: 'Crunches',
    target: 'Abdominals',
    muscles: 'Upper Rectus Abdominis',
    equipment: 'Optional mat',
    sets: 3,
    minReps: 15,
    maxReps: 20,
    repsDisplay: '15–20 reps',
    isTimed: false,
    defaultRest: 45,
    restDisplay: '45s',
    technique: 'Lie on back, knees bent. Contract abdominals to lift shoulder blades 2–3 inches, exhale, then lower.',
    safetyTip: 'Do not pull neck with hands.',
    variations: 'Deadbug or hollow body hold.',
    img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&auto=format&fit=crop&q=80',
    category: 'Core'
  }
];`;

const startIdx = content.indexOf('const HOME_WORKOUT_NINE = [');
const endIdx = content.indexOf('/* ================================================================\n   6C. NUTRITION FOODS DATABASE');

if (startIdx !== -1 && endIdx !== -1) {
  content = content.slice(0, startIdx) + shortWorkouts + '\n\n' + content.slice(endIdx);
  console.log('HOME_WORKOUT_NINE updated with concise cues.');
} else {
  console.warn('HOME_WORKOUT_NINE boundaries not found');
}

// 5. In renderHomeExerciseCard, remove the separate safety box
const safetyBoxRegex = /\s*<!-- Safety tip card -->\s*<div style="background:rgba\(217,119,6,0\.08\)[\s\S]*?<\/div>\s*<\/div>/g;
content = content.replace(safetyBoxRegex, '');

// 6. In renderGuidedActiveScreen, remove the redundant safety box
const guidedSafetyRegex = /\s*<div style="display:flex;align-items:flex-start;gap:6px;color:var\(--warning\)[\s\S]*?<\/div>/g;
content = content.replace(guidedSafetyRegex, '');

// 7. Shorten goal banner tips in renderDashboard
content = content.replace(
  "gain_weight: { label:'Healthy Growth & Mass', tip:'Focus on nutrient-dense meals and consistent resistance training.' },",
  "gain_weight: { label:'Growth & Mass', tip:'Nutrient-dense meals & training.' },"
);
content = content.replace(
  "maintain:    { label:'Mindful Maintenance', tip:'Preserving strength, mobility, and steady daily nutrition.' },",
  "maintain:    { label:'Maintenance', tip:'Movement & steady nutrition.' },"
);
content = content.replace(
  "lose_weight: { label:'Gentle Weight Management', tip:'Sustainable nutrition habits paired with regular movement.' },",
  "lose_weight: { label:'Weight Management', tip:'Balanced habits & activity.' },"
);
content = content.replace(
  "build_strength: { label:'Functional Strength', tip:'Progressive loading with adequate rest and hydration.' },",
  "build_strength: { label:'Strength & Power', tip:'Progressive loading & recovery.' },"
);
content = content.replace(
  "healthy_habits: { label:'Daily Habit Mastery', tip:'Small, intentional daily choices that compound into vitality.' },",
  "healthy_habits: { label:'Daily Habits', tip:'Consistent daily wellness choices.' },"
);

// 8. Shorten page subtitles
content = content.replace(
  '<div class="page-subtitle">Wholesome nourishment, balanced macronutrients, and mindful hydration</div>',
  '<div class="page-subtitle">Daily macros and meal plans</div>'
);
content = content.replace(
  /Nine foundational bodyweight and home exercises designed for full-body strength, mobility, and endurance\./g,
  '9 foundational home movements.'
);
content = content.replace(
  /Follow authentic form cues, respect your joints, and log sets as you complete them/g,
  'Track sets as you complete them'
);
content = content.replace(
  /Search Indian & wholesome whole foods with calibrated macronutrient values/g,
  'Indian & wholesome food database'
);

// 9. Shorten onboarding titles
content = content.replace('<div class="ob-title">How old are you? Birthday</div>', '<div class="ob-title">How old are you?</div>');
content = content.replace('<div class="ob-subtitle">We will tailor plans to your age group.</div>', '<div class="ob-subtitle">Personalize your plan.</div>');
content = content.replace('<div class="ob-subtitle">Used to calculate your fitness metrics.</div>', '<div class="ob-subtitle">Calibrate targets.</div>');
content = content.replace('<div class="ob-subtitle">Used to personalize your recommendations.</div>', '<div class="ob-subtitle">Calibrate metrics.</div>');
content = content.replace('<div class="ob-subtitle">Choose what describes you best.</div>', '<div class="ob-subtitle">Select an option.</div>');
content = content.replace('<div class="ob-subtitle">We will tailor your meals and workouts accordingly.</div>', '<div class="ob-subtitle">Pick your primary focus.</div>');
content = content.replace('<div class="ob-subtitle">We will only suggest meals that fit your diet.</div>', '<div class="ob-subtitle">Select your dietary preference.</div>');
content = content.replace('<div class="ob-subtitle">A few more details to personalize your plan.</div>', '<div class="ob-subtitle">Activity and schedule.</div>');

// 10. Shorten finish workout celebration
content = content.replace(
  'You completed your full guided movement routine. Your consistency compounds into lifelong functional mobility, joint health, and vitality.',
  'Full movement routine completed. Great work!'
);

// Check syntax
const scriptMatch = content.match(/<script>([\s\S]*?)<\/script>/);
if (scriptMatch) {
  try {
    new Function(scriptMatch[1]);
    console.log('Clean JS syntax verified!');
    fs.writeFileSync(path, content, 'utf8');
    console.log('index.html updated successfully! Final lines:', content.split('\n').length);
  } catch (err) {
    console.error('JS Syntax error:', err.message);
    process.exit(1);
  }
}
