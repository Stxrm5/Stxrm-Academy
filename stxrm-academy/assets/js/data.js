/* ============================================================
   STXRM ACADEMY — Site Data
   Edit this file to update copy, prices, and player cards.
   ============================================================ */

const AUDIENCES = {
  players: {
    tag:          'Professional League of Legends Coach',
    name:         'STXRM<br><em>ACADEMY</em>',
    sub:          '12 years of experience leading professional teams and working with players of all ranks and roles. Whether you\'re trying to escape Silver, get Master for the first time or even go Pro — this is the place for you.',
    cta1:         'View packages',
    cta2:         'Join Discord',
    pricingTitle: 'COACHING <em>PACKAGES</em>',
    pricingSub:   'Whether you\'re a player, coach or team — choose the plan that best fits your goals',
    pricing: [
      {
        sessions: '1 Session', price: '40', per: '€40 per session',
        was: '', tag: '', discount: '',
        features: ['1 live coaching session', 'Gameplay breakdown', 'Custom improvement plan'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      },
      {
        sessions: '5 Sessions', price: '180', per: '€36 per session',
        was: 'was €200', tag: 'Most popular', discount: '10% off', mid: true,
        features: ['5 live coaching sessions', 'Progress tracking', 'VOD reviews included'],
        btnClass: 'pkg-btn-filled', btnText: 'Book now'
      },
      {
        sessions: '10 Sessions', price: '320', per: '€32 per session',
        was: 'was €400', tag: 'Best value', discount: '20% off',
        features: ['10 live coaching sessions', 'Full mentorship arc', 'Priority scheduling'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      }
    ],
    stats: [
      { n: '500<em>+</em>', l: 'Students coached' },
      { n: '92<em>%</em>',  l: 'Rank up rate' },
      { n: '12',            l: 'Years coaching' },
      { n: 'All',           l: 'Ranks & roles' }
    ]
  },

  coaches: {
    tag:          'Coaching the Coaches',
    name:         'LEVEL UP<br><em>YOUR CRAFT</em>',
    sub:          'Already coaching but want to go further? Stxrm Academy offers mentorship, methodology frameworks and business guidance for coaches looking to build something serious.',
    cta1:         'Explore mentorship',
    cta2:         'Join Discord',
    pricingTitle: 'COACH <em>DEVELOPMENT</em>',
    pricingSub:   'Whether you\'re a player, coach or team — choose the plan that best fits your goals',
    pricing: [
      {
        sessions: '1 Session', price: '60', per: '€60 per session',
        was: '', tag: '', discount: '',
        features: ['Framework deep-dive', 'Coaching structure review', 'Feedback & critique'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      },
      {
        sessions: '5 Sessions', price: '270', per: '€54 per session',
        was: 'was €300', tag: 'Most popular', discount: '10% off', mid: true,
        features: ['5 mentorship sessions', 'Business & brand guidance', 'Client acquisition strategy'],
        btnClass: 'pkg-btn-filled', btnText: 'Book now'
      },
      {
        sessions: '10 Sessions', price: '480', per: '€48 per session',
        was: 'was €600', tag: 'Best value', discount: '20% off',
        features: ['10 deep-dive sessions', 'Full coaching playbook', 'Ongoing support access'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      }
    ],
    stats: [
      { n: '50<em>+</em>', l: 'Coaches mentored' },
      { n: '12',           l: 'Years experience' },
      { n: 'Pro<em>+</em>',l: 'Level clients' },
      { n: 'All',          l: 'Styles covered' }
    ]
  },

  teams: {
    tag:          'Professional Team Coaching',
    name:         'WIN AS<br><em>A TEAM</em>',
    sub:          'From amateur rosters to professional organisations — Stxrm Academy provides structured team coaching, VOD review sessions, draft analysis and strategic preparation for competitive play at every level.',
    cta1:         'Enquire now',
    cta2:         'Join Discord',
    pricingTitle: 'TEAM <em>PACKAGES</em>',
    pricingSub:   'Whether you\'re a player, coach or team — choose the plan that best fits your goals',
    pricing: [
      {
        sessions: 'VOD Review', price: '120', per: 'Per session',
        was: '', tag: '', discount: '',
        features: ['Full team VOD breakdown', 'Draft & macro analysis', 'Detailed report delivered'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      },
      {
        sessions: '5 Sessions', price: '540', per: '€108 per session',
        was: 'was €600', tag: 'Most popular', discount: '10% off', mid: true,
        features: ['5 live team sessions', 'Strategy & comms coaching', 'Scrimmage review included'],
        btnClass: 'pkg-btn-filled', btnText: 'Book now'
      },
      {
        sessions: '10 Sessions', price: '960', per: '€96 per session',
        was: 'was €1,200', tag: 'Best value', discount: '20% off',
        features: ['10 sessions full campaign', 'Full strategic overhaul', 'Tournament preparation'],
        btnClass: 'pkg-btn-outline', btnText: 'Book now'
      }
    ],
    stats: [
      { n: '20<em>+</em>', l: 'Teams coached' },
      { n: 'Pro',          l: 'Level experience' },
      { n: '12',           l: 'Years coaching' },
      { n: 'All',          l: 'Roles covered' }
    ]
  }
};

/* ── PLAYER CARDS ──
   Add a real photo by setting: photo: 'assets/images/avatars/filename.jpg'
   Leave photo as '' to show initials instead.
   ---------------------------------------------------------------- */
const PLAYERS = [
  {
    name: 'Alex M.',     role: 'Mid lane',  initials: 'AM', photo: '', color: '#1a3a4a',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Silver II' }, { s: 'S3', r: 'Gold IV' }, { s: 'S5', r: 'Gold I' }],
    data: [30, 42, 55, 68, 78, 88],
    quote: 'My macro completely changed after session 1. Never thought I\'d escape Silver.'
  },
  {
    name: 'Tomás R.',    role: 'Jungle',    initials: 'TR', photo: '', color: '#1a2e3a',
    sessions: '10-session bundle',
    milestones: [{ s: 'Start', r: 'Plat IV' }, { s: 'S5', r: 'Plat I' }, { s: 'S10', r: 'Diamond IV' }],
    data: [20, 32, 44, 58, 65, 72, 78, 84, 88, 90, 92],
    quote: 'Diamond for the first time ever. A proper structured programme.'
  },
  {
    name: 'Marcus T.',   role: 'ADC',       initials: 'MT', photo: '', color: '#1a3545',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Mst 100LP' }, { s: 'S3', r: 'Mst 500LP' }, { s: 'S5', r: 'Challenger' }],
    data: [10, 25, 38, 52, 70, 100],
    quote: 'Master to Challenger in 5 sessions. Decision-making was the key.'
  },
  {
    name: 'Kira L.',     role: 'Support',   initials: 'KL', photo: '', color: '#1a2a3e',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Gold III' }, { s: 'S2', r: 'Gold I' }, { s: 'S5', r: 'Plat II' }],
    data: [35, 48, 60, 70, 80, 90],
    quote: 'My duo noticed the difference before I did. Vision game is unreal now.'
  },
  {
    name: 'Noah B.',     role: 'Top lane',  initials: 'NB', photo: '', color: '#1a3040',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Plat II' }, { s: 'S3', r: 'Emrld IV' }, { s: 'S5', r: 'Emrld II' }],
    data: [40, 52, 60, 65, 76, 85],
    quote: 'The mental coaching side was something I didn\'t expect but needed.'
  },
  {
    name: 'Elena V.',    role: 'Mid lane',  initials: 'EV', photo: '', color: '#18293d',
    sessions: '10-session bundle',
    milestones: [{ s: 'Start', r: 'Emrld I' }, { s: 'S5', r: 'Dmd III' }, { s: 'S10', r: 'Dmd I' }],
    data: [45, 52, 58, 65, 70, 72, 78, 84, 90, 93, 95],
    quote: 'He\'d already reviewed my games before the session even started.'
  },
  {
    name: 'Jamie S.',    role: 'Jungle',    initials: 'JS', photo: '', color: '#1a2c3c',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Bronze I' }, { s: 'S2', r: 'Silver IV' }, { s: 'S5', r: 'Silver III' }],
    data: [15, 28, 45, 55, 65, 75],
    quote: 'Returning after 4 years away. Got me caught up and climbing fast.'
  },
  {
    name: 'Priya K.',    role: 'ADC',       initials: 'PK', photo: '', color: '#1a3342',
    sessions: '10-session bundle',
    milestones: [{ s: 'Start', r: 'Silver I' }, { s: 'S4', r: 'Gold II' }, { s: 'S10', r: 'Plat IV' }],
    data: [25, 35, 46, 58, 62, 68, 74, 79, 84, 88, 90],
    quote: 'Started sceptical. Best gaming investment I\'ve ever made.'
  },
  {
    name: 'Chris W.',    role: 'Top lane',  initials: 'CW', photo: '', color: '#182a3a',
    sessions: 'Single → 5-session',
    milestones: [{ s: 'Start', r: 'Gold IV' }, { s: 'S1', r: 'Gold II' }, { s: 'S5', r: 'Plat I' }],
    data: [20, 55, 65, 74, 82, 92],
    quote: 'Bought the 5-pack the day after my first session. Already climbing.'
  },
  {
    name: 'Lena H.',     role: 'Support',   initials: 'LH', photo: '', color: '#1a2e40',
    sessions: '5-session bundle',
    milestones: [{ s: 'Start', r: 'Silver IV' }, { s: 'S2', r: 'Silver I' }, { s: 'S5', r: 'Gold II' }],
    data: [18, 35, 52, 65, 76, 88],
    quote: 'Silver IV to Gold II. Ward placement coaching alone was worth it.'
  }
];
