/* Journal content (fictional, for portfolio demo) */
window.NL = window.NL || {};
window.NL.authors = {
  elena: { name: 'Elena Hartmann, DPT', role: 'Lead Physical Therapist', img: 'img/team-elena.webp' },
  marcus: { name: 'Dr. Marcus Reed, MD', role: 'Sports Medicine Physician', img: 'img/team-marcus.webp' },
  sofia: { name: 'Sofia Marin, DPT', role: 'Running Performance Coach', img: 'img/team-sofia.webp' },
  daniel: { name: 'Daniel Kim, CSCS', role: 'Strength & Conditioning Specialist', img: 'img/team-daniel.webp' },
  anna: { name: 'Anna Lindqvist, DPT, OCS', role: 'Spine & Manual Therapy', img: 'img/team-anna.webp' }
};

window.NL.articles = [
  {
    slug: 'return-to-running-after-knee-injury',
    title: 'Returning to running after a knee injury: what a phased plan actually looks like',
    cat: 'Running', date: 'March 4, 2025', read: 8, author: 'sofia', img: 'img/run-treadmill.webp', duo: true,
    excerpt: 'Pain-free walking is not the same as being ready to run. Here is how we test readiness and build load without guessing.',
    pull: 'The goal is not to run as soon as possible. It is to run again and keep running.',
    sections: [
      { h: 'Why “it doesn’t hurt anymore” is not a green light', p: [
        'Running places roughly two to three times your body weight through the knee with every stride, hundreds of times per kilometer. A joint that feels fine on a flat walk may still lack the strength, tolerance and control to handle that repetition.',
        'That is why we look past symptoms and measure capacity: single-leg strength, hop quality, calf endurance and how your knee behaves when it is tired.'] },
      { h: 'Step one: test readiness, don’t estimate it', p: [
        'Before the first run, we check whether you can perform controlled single-leg squats, step-downs and calf raises with good quality and without symptom flare-ups. Numbers matter, but so does how movement looks and feels under fatigue.',
        'If a test falls short, it simply tells us what to build next. It is information, not a verdict.'] },
      { h: 'Step two: walk–run intervals', p: [
        'Short running efforts are alternated with walking, then the ratio shifts gradually. Every progression is conditional: the next step happens only when the previous one is tolerated for the following 24–48 hours.',
        'Timelines depend on the injury, surgery type, your history and your goals — a recreational 5K plan looks very different from a return to competitive racing.'] },
      { h: 'Step three: bring back the full week', p: [
        'Continuous running, hills, speed work and long runs return one variable at a time. We keep strength sessions in the plan permanently, because they are what protects the progress you have made.'] }
    ]
  },
  {
    slug: 'runners-knee-vs-it-band-pain',
    title: 'Runner’s knee or IT band pain? How to tell them apart',
    cat: 'Knee', date: 'February 18, 2025', read: 6, author: 'elena', img: 'img/dir-knee.webp',
    excerpt: 'Two common sources of outside and front-of-knee pain that need very different loading strategies.',
    pull: 'The location of pain is a clue, not a diagnosis. Movement testing gives the answer.',
    sections: [
      { h: 'Pain at the front: patellofemoral pain', p: [
        'Often described as an ache around or behind the kneecap, worse on stairs, squats, long sitting and downhill running. It typically responds to load management and progressive strengthening of the hip and quadriceps.'] },
      { h: 'Pain on the outside: IT band–related pain', p: [
        'A sharp or burning sensation on the outer knee that appears at a predictable point of a run. Contrary to old advice, the band itself is not “tight” in a way that stretching fixes; irritation is usually about compression and load tolerance.'] },
      { h: 'What to do this week', p: [
        'Reduce the movements that provoke symptoms rather than stopping all activity, keep the rest of your training moving, and book an assessment if pain lasts more than two weeks or alters the way you walk or run.'] }
    ]
  },
  {
    slug: 'shoulder-pain-load-plan-not-rest',
    title: 'Five signs your shoulder needs a load plan, not just rest',
    cat: 'Shoulder', date: 'February 2, 2025', read: 5, author: 'daniel', img: 'img/dir-shoulder.webp',
    excerpt: 'Overhead athletes and lifters often return from rest to the same pain. A structured plan changes the outcome.',
    pull: 'Rest lowers pain. Strength is what lowers the chance it comes back.',
    sections: [
      { h: 'The pattern we see most often', p: [
        'Two weeks off, pain fades, first heavy bench or overhead session — pain returns. The tissue was calmed down, but never prepared for the work you actually do.'] },
      { h: 'Five signs it’s time for a plan', p: [
        'Pain returns at the same exercise or throw count. Night pain when lying on that side. Loss of overhead range compared with the other arm. Weakness in the last reps of familiar sets. A previous episode that “went away” but keeps coming back.'] },
      { h: 'What a plan includes', p: [
        'We map the load you want to return to, then build capacity in the shoulder blade, rotator cuff and trunk, progress ranges and tempos, and re-test. Most athletes keep training around the shoulder throughout.'] }
    ]
  },
  {
    slug: 'ankle-sprain-recovery-beyond-pain',
    title: 'Ankle sprains: why “it stopped hurting” isn’t the finish line',
    cat: 'Ankle & Foot', date: 'January 20, 2025', read: 6, author: 'elena', img: 'img/dir-ankle.webp',
    excerpt: 'Repeat sprains are the most common sign of an unfinished rehab. Balance, strength and landing control matter.',
    pull: 'A previous sprain is the biggest risk factor for the next one.',
    sections: [
      { h: 'The first days', p: [
        'Early, gentle movement and protected loading generally serve the ankle better than prolonged immobilization. Severe swelling, inability to bear weight, or numbness are reasons to be examined promptly.'] },
      { h: 'The gap after pain disappears', p: [
        'Balance, calf strength, and the ability to land and change direction are often still reduced weeks after pain has settled. These are the qualities that keep you from rolling the ankle again on court, pitch or trail.'] },
      { h: 'What return to sport looks like', p: [
        'We progress from stable single-leg tasks to hopping, cutting and sport-specific drills, and we check symmetry between sides before clearing you for full play.'] }
    ]
  },
  {
    slug: 'lower-back-pain-lifters-keep-training',
    title: 'Lower back pain in lifters: keeping the barbell, changing the plan',
    cat: 'Spine', date: 'January 8, 2025', read: 7, author: 'anna', img: 'img/dir-back.webp',
    excerpt: 'In most cases you do not need to stop lifting — you need to modify the variables that are irritating the back.',
    pull: 'Most backs are more robust than their owners fear.',
    sections: [
      { h: 'Understanding a flare-up', p: [
        'Back pain after training often relates to a sudden jump in volume, intensity, or a change in recovery — not to a single “bad rep”. Understanding that helps reduce fear and keeps you moving.'] },
      { h: 'Modify, don’t delete', p: [
        'We adjust load, range, tempo and exercise variations so you can keep training the pattern: a trap-bar deadlift instead of conventional, box squats instead of low-bar, or reduced volume with the same intensity.'] },
      { h: 'Building a more resilient back', p: [
        'Progressive hip and trunk strength, graded exposure to the positions that bother you, and a sensible weekly structure often do more than any single passive treatment.'] }
    ]
  },
  {
    slug: 'what-to-expect-first-sports-rehab-visit',
    title: 'What to bring and what to expect at your first sports rehab visit',
    cat: 'Clinic', date: 'December 12, 2024', read: 4, author: 'marcus', img: 'img/studio-a.webp',
    excerpt: 'A practical checklist so your first 60 minutes are as useful as possible — plus what we’ll ask you.',
    pull: 'Your goals are part of the diagnosis. Tell us what “back to normal” means to you.',
    sections: [
      { h: 'What to bring', p: [
        'Wear clothes you can move in, bring the shoes you train or run in, and carry any imaging reports, surgical notes, or a short list of medications. A training log or watch data is a bonus.'] },
      { h: 'What we’ll ask', p: [
        'How the injury happened, what has helped or worsened it, your training week, and the specific activity you want to return to. We also ask about sleep, stress and work, because they influence recovery.'] },
      { h: 'What you’ll leave with', p: [
        'A clear picture of what’s going on, a written plan with first exercises, an estimate of how visits could be spaced — and an honest conversation about what can be done at which stage.'] }
    ]
  }
];
