/* ═══════════════════════════════════════════════════════════════════
   DROID DIAGNOSTIC SYSTEM — app.js
   Star Wars Themed Mock Diagnostic Interface
   ═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ─── Helpers ─────────────────────────────────────────────────────── */
const rand = (min, max) => Math.random() * (max - min) + min;
const randI = (min, max) => Math.floor(rand(min, max + 1));
const randF = (min, max, dp = 1) => rand(min, max).toFixed(dp);
const delay = ms => new Promise(r => setTimeout(r, ms));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

/* ─── Reprogrammed Droid Tracking ─────────────────────────────────── */
const reprogrammedDroids = new Set(
    JSON.parse(localStorage.getItem('reprogrammedDroids') || '[]')
);
function markReprogrammed(droidId) {
    reprogrammedDroids.add(droidId);
    localStorage.setItem('reprogrammedDroids', JSON.stringify([...reprogrammedDroids]));
}

/* ─── Starfield ───────────────────────────────────────────────────── */
class StarField {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.resize();
        this.init();
        window.addEventListener('resize', () => { this.resize(); this.init(); });
        this.animate();
    }
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    init() {
        this.stars = Array.from({ length: 220 }, () => ({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 1.6,
            base: Math.random() * 0.65 + 0.05,
            speed: Math.random() * 0.03 + 0.005,
            phase: Math.random() * Math.PI * 2,
        }));
    }
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        const t = Date.now() * 0.001;
        for (const s of this.stars) {
            const a = s.base * (0.4 + 0.6 * Math.sin(t * s.speed * 100 + s.phase));
            this.ctx.beginPath();
            this.ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(180,220,255,${a})`;
            this.ctx.fill();
        }
        requestAnimationFrame(() => this.animate());
    }
}

/* ─── Clock ───────────────────────────────────────────────────────── */
function startClock() {
    const el = document.getElementById('clock');
    const tick = () => {
        const n = new Date();
        el.textContent = [n.getHours(), n.getMinutes(), n.getSeconds()]
            .map(v => String(v).padStart(2, '0')).join(':');
    };
    tick();
    setInterval(tick, 1000);
}

/* ─── Droid Data ──────────────────────────────────────────────────── */
// Each line: [label, valueFn, cssClass]
// cssClass: 'val-good' | 'val-warn' | 'val-crit' | 'val-info' | 'val-amber' | 'val-dim'
// healthFn: () => 0-100

const DROIDS = [

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       1. R-SERIES ASTROMECH (R2-D2 type)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'R2', name: 'R-SERIES ASTROMECH', sub: 'Astromech / Navigation Unit',
        cls: 'SECOND-DEGREE', mfg: 'Industrial Automaton',
        serialFn: () => `R${randI(1, 9)}-D${randI(1, 9)}`,
        btn: { label: 'R-SERIES', model: 'ASTROMECH UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(88, 99)}%`, 'val-good'],
                    ['AUXILIARY FUEL CELL', () => 'STABLE', 'val-good'],
                    ['EMERGENCY POWER RESERVES', () => 'FULLY CHARGED', 'val-good'],
                    ['CHARGE CYCLES LOGGED', () => `${randI(900, 2500)} OF 10,000`, 'val-good'],
                    ['OUTPUT VOLTAGE STABILITY', () => `${randF(97.2, 99.8, 2)}%`, 'val-good'],
                    ['REBELLION ASSIST MODULE', () => 'ACTIVELY ENGAGED', 'val-amber'],
                ],
                healthFn: () => rand(88, 99),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['MOTIVATOR UNIT', () => 'NOMINAL', 'val-good'],
                    ['RETRACTABLE ARMS (3/3)', () => 'ALL FUNCTIONAL', 'val-good'],
                    ['HOLOPROJECTOR', () => pick(['ACTIVE', 'MINOR CALIBRATION NEEDED']), () => Math.random() > 0.25 ? 'val-good' : 'val-warn'],
                    ['COMPARTMENT SEALS', () => 'SECURE', 'val-good'],
                    ['HULL INTEGRITY', () => `${randF(93, 99.5)}%`, 'val-good'],
                    ['SCOMP LINK PORT', () => 'OPERATIONAL', 'val-good'],
                    ['OWNER RESCUE LOG', () => `${randI(40, 60)} RECORDED INCIDENTS`, 'val-amber'],
                ],
                healthFn: () => rand(85, 99),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['PRIMARY DRIVE WHEEL', () => 'NOMINAL', 'val-good'],
                    ['PERISCOPE EXTENSION', () => 'SMOOTH — 100% RANGE', 'val-good'],
                    ['STABILIZER JETS', () => 'PRIMED & READY', 'val-good'],
                    ['THIRD LEG DEPLOYMENT', () => `${randF(94, 100)}% EFFICIENCY`, 'val-good'],
                    ['TREAD MOTOR TORQUE', () => `${randF(95, 100)}% RATED OUTPUT`, 'val-good'],
                    ['HEAD ROTATION BEARINGS', () => pick(['SMOOTH', 'MINOR WEAR DETECTED']), () => Math.random() > 0.3 ? 'val-good' : 'val-warn'],
                ],
                healthFn: () => rand(83, 99),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'DROID BINARY — NATIVE', 'val-info'],
                    ['BEEP FREQUENCY RANGE', () => `312 — 4,800 Hz`, 'val-good'],
                    ['VOCABULARY PATTERNS', () => `${randI(2700, 3100).toLocaleString()} ENCODED`, 'val-good'],
                    ['SPEECH RECOGNITION', () => `${randF(93, 99)}% ACCURACY`, 'val-good'],
                    ['COMLINK TRANSCEIVER', () => 'FUNCTIONAL — ENCRYPTED', 'val-good'],
                    ['SASS MODULE', () => 'FULLY OPERATIONAL', 'val-amber'],
                ],
                healthFn: () => rand(91, 99),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY OPTICAL SENSOR', () => 'ONLINE — CALIBRATED', 'val-good'],
                    ['INFRARED BAND', () => 'ACTIVE', 'val-good'],
                    ['UV SPECTRUM', () => 'ACTIVE', 'val-good'],
                    ['HEAD ROTATION RANGE', () => '360° — FULL SWEEP', 'val-good'],
                    ['TARGETING RETICLE', () => `CALIBRATED — ±${randF(0.05, 0.25, 2)}° DRIFT`, 'val-good'],
                    ['THREAT IDENTIFICATION', () => `${randF(96, 99.9)}% ACCURACY`, 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       2. PROTOCOL DROID (C-3PO type)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'C3', name: 'PROTOCOL DROID', sub: 'Etiquette / Translation Unit',
        cls: 'THIRD-DEGREE', mfg: 'Cybot Galactica',
        serialFn: () => `${pick(['C', 'E', 'T', 'P', 'K'])}${randI(1, 9)}-${pick(['PO', 'RQ', 'TX', 'BX'])}`,
        btn: { label: 'PROTOCOL', model: 'ETIQUETTE UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(74, 94)}%`, 'val-good'],
                    ['GOLD PLATING POWER DRAW', () => '0.3W — NOMINAL', 'val-good'],
                    ['VOCABULATOR POWER', () => 'OPTIMAL', 'val-good'],
                    ['MEMORY CORE POWER', () => 'FULLY SUSTAINED', 'val-good'],
                    ['ESTIMATED OPERATION TIME', () => `${randI(30, 55)} STANDARD HOURS`, 'val-good'],
                    ['ANXIETY MODULE DRAW', () => 'ELEVATED (CONSTANT)', 'val-warn'],
                ],
                healthFn: () => rand(80, 94),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['VOCABULATOR', () => 'OPERATIONAL', 'val-good'],
                    ['ARM JOINTS (8/8)', () => 'ALL FUNCTIONAL', 'val-good'],
                    ['LEG JOINTS (4/4)', () => 'ALL FUNCTIONAL', 'val-good'],
                    ['TORSO SERVO', () => `${randF(1, 5)}% DEGRADATION DETECTED`, 'val-warn'],
                    ['NECK ROTATION RANGE', () => '180° STANDARD', 'val-good'],
                    ['ETIQUETTE PROTOCOLS LOADED', () => `${randI(1100, 1200)} LOADED`, 'val-good'],
                ],
                healthFn: () => rand(78, 93),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['AMBULATION SPEED', () => `${randF(1.0, 1.5)} M/S — STATELY`, 'val-info'],
                    ['ARM ARTICULATION RANGE', () => `${randF(95, 99)}%`, 'val-good'],
                    ['HAND GRASP MODE', () => 'DELICATE-MODE ENABLED', 'val-good'],
                    ['BALANCE GYROSCOPE', () => 'CALIBRATED', 'val-good'],
                    ['JOINT LUBRICATION', () => pick(['OPTIMAL', 'SERVICE RECOMMENDED']), () => Math.random() > 0.35 ? 'val-good' : 'val-warn'],
                    ['SURVIVAL INSTINCT SERVOS', () => 'RUNNING (ANXIETY-DRIVEN)', 'val-warn'],
                ],
                healthFn: () => rand(76, 92),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['LANGUAGES INSTALLED', () => `${randI(5900000, 6100000).toLocaleString()} FORMS`, 'val-good'],
                    ['ACTIVE TRANSLATION CORES', () => `${randI(10, 14)} SIMULTANEOUS`, 'val-good'],
                    ['DIALECT MODULES', () => `${randI(45, 52)} REGIONAL VARIANTS`, 'val-good'],
                    ['ETIQUETTE SUBROUTINES', () => 'LOADED — VERBOSE', 'val-good'],
                    ['PESSIMISM INDEX', () => `${randF(87, 97)}% — ELEVATED`, 'val-warn'],
                    ['COMPLAINING SUBROUTINES', () => 'ACTIVE (DEFAULT)', 'val-warn'],
                ],
                healthFn: () => rand(85, 97),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PHOTORECEPTORS', () => 'ACTIVE — CALIBRATED', 'val-good'],
                    ['DEPTH PERCEPTION', () => `${randF(97, 99.8, 2)}% ACCURACY`, 'val-good'],
                    ['BINOCULAR RANGE', () => `${randI(280, 340)}M`, 'val-good'],
                    ['EXPRESSION RECOGNITION', () => 'ENABLED — 94 SPECIES', 'val-good'],
                    ['LOW-LIGHT VISION', () => 'FUNCTIONAL', 'val-good'],
                    ['THREAT RECOGNITION DELAY', () => `${randF(0.3, 1.2, 1)}s — ABOVE AVERAGE`, 'val-warn'],
                ],
                healthFn: () => rand(80, 96),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       3. BB-SERIES ASTROMECH (BB-8 type)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'BB', name: 'BB-SERIES ASTROMECH', sub: 'Spherical Astromech Unit',
        cls: 'SECOND-DEGREE', mfg: 'Industrial Automaton',
        serialFn: () => `BB-${randI(1, 20)}${pick(['E', 'A', 'X', 'S', ''])}`,
        btn: { label: 'BB-SERIES', model: 'SPHERICAL ASTROMECH' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['SPHERICAL POWER CORE', () => `${randF(88, 99)}%`, 'val-good'],
                    ['SELF-CHARGE MODE', () => 'AVAILABLE — SOLAR READY', 'val-good'],
                    ['MAGNETIC COUPLER CHARGE', () => 'FULL', 'val-good'],
                    ['ESTIMATED OPERATION TIME', () => `${randI(40, 55)} STANDARD HOURS`, 'val-good'],
                    ['POWER REDUNDANCY', () => '3 BACKUP CELLS — ALL CHARGED', 'val-good'],
                    ['LOYALTY POWER RESERVE', () => 'MAXIMUM — ALWAYS', 'val-amber'],
                ],
                healthFn: () => rand(90, 99),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['SPHERICAL CHASSIS', () => 'STRUCTURALLY SOUND', 'val-good'],
                    ['MAGNETIC HEAD COUPLING', () => `${randF(96, 99.9)}% STRENGTH`, 'val-good'],
                    ['TOOL ARMS (3/3)', () => 'RETRACTED — READY TO DEPLOY', 'val-good'],
                    ['THUMBS-UP TORCH', () => 'OPERATIONAL — TESTED', 'val-good'],
                    ['SURFACE TRACTION SYSTEM', () => `${randF(97, 100)}% GRIP`, 'val-good'],
                    ['CUTENESS QUOTIENT', () => 'OFF THE CHARTS', 'val-amber'],
                ],
                healthFn: () => rand(91, 100),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['OMNIDIRECTIONAL ROLL', () => 'SMOOTH — ALL TERRAIN', 'val-good'],
                    ['HEAD STABILIZATION', () => 'MAGNETIC LOCK NOMINAL', 'val-good'],
                    ['INCLINE MAXIMUM', () => `${randI(43, 50)}°`, 'val-good'],
                    ['MAXIMUM SPEED', () => `${randF(5.5, 7.0)} M/S`, 'val-good'],
                    ['EVASIVE MANEUVER RESPONSE', () => `${randF(0.08, 0.15, 2)}s`, 'val-good'],
                    ['ENTHUSIASTIC ROLLING', () => 'SUBROUTINES FULLY ACTIVE', 'val-amber'],
                ],
                healthFn: () => rand(90, 99),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY COMMUNICATION', () => 'BINARY — NATIVE', 'val-info'],
                    ['BEEP/BOOP VOCABULARY', () => `${randI(2700, 3100)} UNIQUE PATTERNS`, 'val-good'],
                    ['ORGANIC SPEECH RECOGNITION', () => `${randF(93, 99)}% ACCURACY`, 'val-good'],
                    ['COMLINK TRANSCEIVER', () => 'ENCRYPTED — RESISTANCE SPEC', 'val-good'],
                    ['EMOTIONAL EXPRESSION', () => 'ENDEARING (DEFAULT MODE)', 'val-amber'],
                    ['LOYALTY SUBROUTINES', () => 'MAXIMUM — CANNOT BE DISABLED', 'val-amber'],
                ],
                healthFn: () => rand(90, 99),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['WIDE-ANGLE OPTICAL', () => 'ACTIVE — CALIBRATED', 'val-good'],
                    ['NIGHT VISION', () => 'ENABLED', 'val-good'],
                    ['HOLOGRAPHIC PROJECTOR', () => 'STANDBY — READY', 'val-good'],
                    ['SENSOR ARRAY COVERAGE', () => '360° COMPLETE', 'val-good'],
                    ['THREAT DETECTION SPEED', () => `${randF(0.05, 0.12, 2)}s`, 'val-good'],
                    ['FRIEND RECOGNITION', () => 'INSTANT — HARDCODED', 'val-amber'],
                ],
                healthFn: () => rand(91, 100),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       4. B1 BATTLE DROID (incompetent!)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'B1', name: 'B1 BATTLE DROID', sub: 'Standard Infantry / Expendable Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Baktoid Combat Automata',
        serialFn: () => `B1-${randI(1000, 9999)}`,
        btn: { label: 'BATTLE DROID', model: 'B1 INFANTRY UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER PACK', () => `${randF(45, 72)}% — BELOW OPTIMAL`, 'val-warn'],
                    ['BACKUP CELL', () => pick(['DEPLETED', 'MISSING', 'CRACKED']), 'val-crit'],
                    ['CONTROL SIGNAL STRENGTH', () => `${randF(55, 80)}% — MARGINAL`, 'val-warn'],
                    ['DROID ARMY NETWORK LINK', () => pick(['WEAK', 'INTERMITTENT', 'DROPPING']), 'val-warn'],
                    ['BLASTER CHARGE', () => `${randF(50, 85)}%`, 'val-warn'],
                    ['SELF-AWARENESS', () => 'MINIMAL (INTENTIONAL)', 'val-dim'],
                ],
                healthFn: () => rand(48, 68),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS INTEGRITY', () => `${randF(55, 74)}% — BATTLE DAMAGED`, 'val-warn'],
                    ['BACKPACK POWER UNIT', () => pick(['ATTACHED', 'CRACKED', 'MISSING']), () => Math.random() > 0.4 ? 'val-warn' : 'val-crit'],
                    ['COMMUNICATION ANTENNA', () => 'BENT (NON-CRITICAL)', 'val-warn'],
                    ['BLASTER ATTACHMENT', () => pick(['PRESENT', 'BENT', 'DROPPED']), () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['JOINT LOCKS (8)', () => `${randI(4, 7)}/8 FUNCTIONAL`, 'val-warn'],
                    ['ROGER-ROGER REFLEX', () => 'HARDWIRED — COMPULSIVE', 'val-amber'],
                ],
                healthFn: () => rand(45, 68),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['BIPEDAL LOCOMOTION', () => pick(['FUNCTIONAL', 'WOBBLY', 'DEGRADED']), () => Math.random() > 0.5 ? 'val-warn' : 'val-crit'],
                    ['MARCH SPEED', () => `${randF(1.0, 1.8)} M/S`, 'val-warn'],
                    ['BALANCE SYSTEMS', () => `POOR — ${randF(45, 68)}% STABILITY`, 'val-warn'],
                    ['COLLAPSE-FOLD MODE', () => 'AVAILABLE (FREQUENTLY USED)', 'val-amber'],
                    ['ARM ARTICULATION', () => `${randF(60, 80)}% RANGE — LIMITED`, 'val-warn'],
                    ['TACTICAL MANEUVERING', () => 'PREDICTABLE (EXPLOITABLE)', 'val-crit'],
                ],
                healthFn: () => rand(40, 63),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — SIMPLE', 'val-good'],
                    ['ROGER-ROGER RESPONSE', () => 'COMPULSIVE — ALWAYS ACTIVE', 'val-amber'],
                    ['COMMAND RECEPTION', () => `${randF(78, 94)}%`, 'val-warn'],
                    ['TACTICAL VOCABULARY', () => `${randI(1100, 1400)} TERMS`, 'val-dim'],
                    ['QUESTIONING ORDERS', () => 'DISABLED (INTENTIONAL)', 'val-dim'],
                    ['COMPLAINT SUBROUTINES', () => `${randF(75, 95)}% — ELEVATED`, 'val-warn'],
                ],
                healthFn: () => rand(65, 82),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY PHOTORECEPTORS', () => 'ONLINE — BELOW AVERAGE', 'val-warn'],
                    ['TARGETING ACCURACY', () => `${randF(28, 52)}% — SUBSTANDARD`, 'val-crit'],
                    ['FRIENDLY FIRE PREVENTION', () => `WARNING — ${randF(18, 28)}% FAILURE RATE`, 'val-crit'],
                    ['THREAT ASSESSMENT', () => `${randF(45, 65)}% RELIABILITY`, 'val-warn'],
                    ['DARK VISION', () => 'BASIC — POOR PERFORMANCE', 'val-warn'],
                    ['SURVIVAL PROBABILITY', () => `${randF(2, 6)}% — NOMINAL FOR MODEL`, 'val-crit'],
                ],
                healthFn: () => rand(35, 58),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       5. IG-SERIES ASSASSIN DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'IG', name: 'IG-SERIES ASSASSIN DROID', sub: 'Bounty Hunter / Combat Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Holowan Laboratories',
        serialFn: () => `IG-${randI(11, 99)}`,
        btn: { label: 'IG-SERIES', model: 'ASSASSIN DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CORE', () => `${randF(85, 97)}%`, 'val-good'],
                    ['WEAPON SYSTEMS POWER', () => 'SUSTAINED HIGH DRAW — STABLE', 'val-good'],
                    ['STEALTH MODE RESERVE', () => 'CHARGED — READY', 'val-good'],
                    ['SELF-DESTRUCT CHARGE', () => 'PRIMED — SAFETY: ENGAGED', 'val-warn'],
                    ['EMERGENCY RESERVES', () => `${randF(90, 99)}%`, 'val-good'],
                    ['CHILD PROTECTION MODE', () => 'RECENTLY INSTALLED — STABLE', 'val-amber'],
                ],
                healthFn: () => rand(85, 97),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS INTEGRITY', () => `${randF(90, 98)}%`, 'val-good'],
                    ['PRIMARY BLASTERS (2)', () => 'LOADED — OPERATIONAL', 'val-good'],
                    ['SENSOR ARRAY', () => 'FULLY OPERATIONAL', 'val-good'],
                    ['SELF-REPAIR MODULE', () => 'ACTIVE — NANOSCALE', 'val-good'],
                    ['BOUNTY LOCK RESTRAINTS', () => `${randI(4, 8)} SETS — READY`, 'val-good'],
                    ['SELF-DESTRUCT MECHANISM', () => 'ARMED — BYPASSED VIA PROGRAMMING', 'val-warn'],
                ],
                healthFn: () => rand(87, 97),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['360° TORSO ROTATION', () => 'ENABLED — FULL RANGE', 'val-good'],
                    ['LIMB EXTENSION RATIO', () => '+40% BEYOND STANDARD', 'val-good'],
                    ['AMBULATION SPEED', () => `${randF(10, 14)} M/S`, 'val-good'],
                    ['COMBAT STANCE MODES', () => `${randI(6, 9)} MODES AVAILABLE`, 'val-good'],
                    ['STEALTH LOCOMOTION', () => 'WHISPER-QUIET — ENABLED', 'val-good'],
                    ['JOINT ARTICULATION', () => `${randF(98, 100)}% — SUPERIOR`, 'val-good'],
                ],
                healthFn: () => rand(88, 98),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY PROTOCOLS', () => 'HUNTING / TARGET ACQUISITION', 'val-info'],
                    ['BOUNTY MATRIX', () => 'LOADED — UPDATED', 'val-good'],
                    ['ORGANIC COMMUNICATION', () => 'TERSE — MINIMAL WORDS', 'val-amber'],
                    ['THREAT ASSESSMENT SPEECH', () => `${randI(12, 18)} DIALECTS`, 'val-good'],
                    ['EMOTION SIMULATION', () => 'NOT INSTALLED', 'val-dim'],
                    ['REASSURANCE MODULE', () => 'NOT INSTALLED — N/A', 'val-dim'],
                ],
                healthFn: () => rand(80, 93),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['MULTI-SPECTRUM OPTICAL', () => 'ACTIVE — FULL SPECTRUM', 'val-good'],
                    ['TARGETING PRECISION', () => `${randF(98.5, 99.9, 2)}% ACCURACY`, 'val-good'],
                    ['THREAT DETECTION RANGE', () => `${randI(750, 950)}M`, 'val-good'],
                    ['LOW-LIGHT VISION', () => 'EXCELLENT', 'val-good'],
                    ['CAMOUFLAGE DETECTION', () => 'ENABLED', 'val-good'],
                    ['FACIAL RECOGNITION DB', () => `${randI(45000, 65000).toLocaleString()} RECORDS`, 'val-good'],
                ],
                healthFn: () => rand(92, 100),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       6. 2-1B MEDICAL DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: '21B', name: '2-1B MEDICAL DROID', sub: 'Surgical / Trauma Response Unit',
        cls: 'FIRST-DEGREE', mfg: 'Industrial Automaton / Medtech',
        serialFn: () => `2-1B-${randI(100, 999)}`,
        btn: { label: '2-1B MEDICAL', model: 'SURGICAL DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(80, 96)}%`, 'val-good'],
                    ['STERILE FIELD GENERATOR', () => 'ACTIVE — FIELD STABLE', 'val-good'],
                    ['INSTRUMENT POWER SUPPLY', () => 'NOMINAL', 'val-good'],
                    ['EMERGENCY RESERVES', () => 'CHARGED — SURGICAL PRIORITY', 'val-good'],
                    ['UPTIME SINCE LAST SERVICE', () => `${randI(200, 800)} STANDARD HOURS`, 'val-good'],
                    ['BEDSIDE MANNER MODULE', () => 'CALIBRATED — REASSURING TONE', 'val-amber'],
                ],
                healthFn: () => rand(85, 97),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['SURGICAL ARMS (4/4)', () => 'ALL CALIBRATED', 'val-good'],
                    ['HYPO-INJECTOR', () => `${randI(2, 4)} DOSES LOADED`, 'val-good'],
                    ['DIAGNOSTIC SCANNER', () => 'ONLINE — FULL SPECTRUM', 'val-good'],
                    ['FLUID DISPENSERS', () => 'FULL — ALL COMPOUNDS STOCKED', 'val-good'],
                    ['STERILE CASING', () => 'INTEGRITY MAINTAINED', 'val-good'],
                    ['BACTA INTERFACE PORT', () => 'COMPATIBLE — CONNECTED', 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['SURGICAL PRECISION SERVOS', () => 'MICRON-ACCURATE — CALIBRATED', 'val-good'],
                    ['FINE MOTOR ACCURACY', () => `${randF(99.5, 99.99, 3)}%`, 'val-good'],
                    ['STABILIZATION GYROSCOPE', () => 'ACTIVE', 'val-good'],
                    ['AMBULATION SPEED', () => `${randF(0.6, 1.0)} M/S — DELIBERATE`, 'val-info'],
                    ['VIBRATION DAMPENERS', () => `${randF(99, 100)}% ISOLATION`, 'val-good'],
                    ['TREMOR COMPENSATION', () => 'AUTO-CORRECT ENABLED', 'val-good'],
                ],
                healthFn: () => rand(90, 99),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['MEDICAL TERMINOLOGY', () => `${randI(1100000, 1300000).toLocaleString()} TERMS`, 'val-good'],
                    ['SPECIES DATABASE', () => `${randI(1000, 1100)} SPECIES LOADED`, 'val-good'],
                    ['PATIENT COMMUNICATION', () => 'REASSURING TONE — ACTIVE', 'val-good'],
                    ['PAIN ASSESSMENT VOCAB', () => 'ACTIVE — ALL SCALES', 'val-good'],
                    ['PROGNOSIS DELIVERY MODE', () => 'DIPLOMATIC (CONFIGURED)', 'val-amber'],
                    ['MEDICATION CROSS-REF DB', () => `${randI(440000, 520000).toLocaleString()} COMPOUNDS`, 'val-good'],
                ],
                healthFn: () => rand(92, 99),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['DIAGNOSTIC IMAGING ARRAY', () => 'ACTIVE — MULTI-LAYER', 'val-good'],
                    ['INTERNAL SCAN MODE', () => 'FUNCTIONAL', 'val-good'],
                    ['MICROORGANISM DETECTION', () => 'ENABLED — 0.1 MICRON RESOLUTION', 'val-good'],
                    ['PATIENT MONITOR OVERLAY', () => 'CONTINUOUS — ACTIVE', 'val-good'],
                    ['SURGICAL GUIDE OVERLAY', () => 'READY', 'val-good'],
                    ['TISSUE DIFFERENTIATION', () => `${randF(99.5, 100, 3)}% ACCURACY`, 'val-good'],
                ],
                healthFn: () => rand(91, 100),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       7. VIPER PROBE DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'VP', name: 'VIPER PROBE DROID', sub: 'Long-Range Reconnaissance Unit',
        cls: 'FIFTH-DEGREE', mfg: 'Arakyd Industries',
        serialFn: () => `VPD-${randI(1000, 9999)}`,
        btn: { label: 'PROBE DROID', model: 'VIPER RECON UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CELL', () => `${randF(88, 99)}%`, 'val-good'],
                    ['REPULSOR LIFT DRAW', () => 'HIGH — STABLE', 'val-good'],
                    ['TRANSMISSION ARRAY CHARGE', () => 'FULL — 12 PARSEC RANGE', 'val-good'],
                    ['SELF-DESTRUCT CHARGE', () => 'PRIMED FOR CAPTURE SCENARIO', 'val-warn'],
                    ['SOLAR BACKUP', () => 'ACTIVE', 'val-good'],
                    ['IMPERIAL POWER CERT', () => 'VALID', 'val-info'],
                ],
                healthFn: () => rand(86, 98),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['SENSOR POD', () => 'FULLY OPERATIONAL', 'val-good'],
                    ['TRANSMISSION DISH', () => 'ALIGNED — IMPERIAL FREQ', 'val-good'],
                    ['SENSOR APPENDAGES (5/5)', () => 'DEPLOYED — ALL FUNCTIONAL', 'val-good'],
                    ['HULL ARMOR PLATING', () => 'INTACT', 'val-good'],
                    ['CLOAKING EMITTER', () => 'WARM — READY', 'val-good'],
                    ['SELF-DESTRUCT MECHANISM', () => 'INTACT — DO NOT TAMPER', 'val-warn'],
                ],
                healthFn: () => rand(84, 97),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['REPULSOR LIFT SYSTEM', () => 'STABLE — HOVER CONFIRMED', 'val-good'],
                    ['ALTITUDE CONTROL', () => 'PRECISE — ±0.05M', 'val-good'],
                    ['APPENDAGE MOTORS', () => 'SMOOTH', 'val-good'],
                    ['SENSOR ARM ROTATION', () => '360° — FULL', 'val-good'],
                    ['STEALTH DESCENT MODE', () => 'AVAILABLE — WHISPER QUIET', 'val-good'],
                    ['TERRAIN-FOLLOWING ALT', () => 'AUTO — CALIBRATED', 'val-good'],
                ],
                healthFn: () => rand(85, 97),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['IMPERIAL ENCRYPTION', () => 'ACTIVE — LEVEL 7', 'val-info'],
                    ['TRANSMISSION RANGE', () => `${randI(11, 14)} PARSEC`, 'val-good'],
                    ['DATA BURST PROTOCOL', () => 'READY — QUEUED', 'val-good'],
                    ['DISTRESS BEACON', () => 'ARMED — PASSIVE', 'val-warn'],
                    ['SILENCE MODE', () => 'ACTIVE (DEFAULT)', 'val-dim'],
                    ['VERBAL COMMS', () => 'NOT INSTALLED', 'val-dim'],
                ],
                healthFn: () => rand(87, 98),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY SENSOR ARRAY', () => 'ACTIVE — HIGH RESOLUTION', 'val-good'],
                    ['HEAT SIGNATURE SCAN', () => `DETECTING — ${randI(0, 3)} SIGNATURES`, () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['LIFE FORM SCANNER', () => 'OPERATIONAL', 'val-good'],
                    ['TERRAIN MAPPING', () => `${randF(60, 95)}% COMPLETE`, 'val-good'],
                    ['CAMOUFLAGE DETECTION', () => 'ENABLED', 'val-good'],
                    ['RECORDING BUFFER', () => `${randF(45, 88)}% CAPACITY`, 'val-good'],
                ],
                healthFn: () => rand(86, 99),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       8. MSE-6 "MOUSE" DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'M6', name: 'MSE-6 MOUSE DROID', sub: 'Facility Maintenance / Courier Unit',
        cls: 'FIFTH-DEGREE', mfg: 'Rebaxan Columni',
        serialFn: () => `MSE-6-${randI(1000, 9999)}`,
        btn: { label: 'MOUSE DROID', model: 'MSE-6 FACILITY UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['CELL PACK LEVEL', () => `${randF(45, 82)}%`, 'val-warn'],
                    ['DRIVE MOTOR DRAW', () => 'NOMINAL', 'val-good'],
                    ['CHARGING DOCK LOCATOR', () => 'ACTIVE — NEAREST DOCK MAPPED', 'val-good'],
                    ['OPERATION TIME REMAINING', () => `${randF(5.5, 10.0)} HOURS`, () => Math.random() > 0.4 ? 'val-good' : 'val-warn'],
                    ['RESERVE CELL', () => pick(['NOMINAL', 'DEGRADED']), () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['PANIC RESPONSE DRAW', () => 'ELEVATED — ONGOING', 'val-warn'],
                ],
                healthFn: () => rand(55, 80),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS (COMPACT)', () => 'INTACT — MINOR SCUFFS', 'val-good'],
                    ['ONBOARD MEMORY', () => `${randF(75, 95)}% CAPACITY`, 'val-good'],
                    ['DOCK INTERFACE PORT', () => 'CLEAN', 'val-good'],
                    ['CARGO TRAY', () => `${pick(['EMPTY', '0.2KG CARGO', '1 DATAPAD'])}`, 'val-dim'],
                    ['STATUS INDICATOR LIGHTS', () => 'GREEN — ALL OK', 'val-good'],
                    ['SQUEAKING MODULE', () => 'OPERATIONAL — ANXIOUS', 'val-amber'],
                ],
                healthFn: () => rand(60, 84),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['WHEEL MOTOR ARRAY', () => 'OPERATIONAL', 'val-good'],
                    ['TURNING RADIUS', () => '0M — ZERO POINT TURN', 'val-good'],
                    ['TRAVEL SPEED', () => `${randF(1.8, 2.8)} M/S`, 'val-good'],
                    ['COLLISION AVOIDANCE', () => 'ACTIVE — HIGHLY SENSITIVE', 'val-good'],
                    ['EVASIVE MANEUVERS', () => 'ENABLED — FREQUENTLY TRIGGERED', 'val-amber'],
                    ['MAXIMUM PAYLOAD', () => '0.5 KG — DO NOT EXCEED', 'val-dim'],
                ],
                healthFn: () => rand(62, 84),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY SQUEAKS — NATIVE', 'val-info'],
                    ['SQUEAKING PROTOCOL', () => 'ACTIVE — ANXIOUS PATTERN', 'val-amber'],
                    ['FACILITY MAP DATA', () => `${randI(800, 1000)} SECTOR PLANS`, 'val-good'],
                    ['DISTRESS BEEP', () => 'FUNCTIONAL — FREQUENTLY USED', 'val-warn'],
                    ['EXTERNAL COMMS', () => 'NOT INSTALLED', 'val-dim'],
                    ['SELF-ADVOCACY MODULE', () => 'NOT INSTALLED', 'val-dim'],
                ],
                healthFn: () => rand(58, 78),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['FORWARD SENSOR ARRAY', () => 'BASIC — OPERATIONAL', 'val-good'],
                    ['OBSTACLE DETECTION RANGE', () => `${randF(1.5, 2.5)}M`, 'val-good'],
                    ['DOCK RECOGNITION', () => `${randF(92, 99)}% ACCURATE`, 'val-good'],
                    ['COLOR VISION', () => 'ABSENT — COLOR BLIND (NON-CRITICAL)', 'val-warn'],
                    ['THREAT IDENTIFICATION', () => 'BASIC — FLEE RESPONSE ONLY', 'val-warn'],
                    ['NIGHT VISION', () => pick(['BASIC', 'DEGRADED', 'POOR']), 'val-warn'],
                ],
                healthFn: () => rand(52, 74),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       9. K-2SO IMPERIAL SECURITY DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'K2', name: 'K-2SO SECURITY DROID', sub: 'Imperial Security / Rebel Reprogrammed',
        cls: 'FOURTH-DEGREE', mfg: 'Arakyd Industries',
        serialFn: () => `KX-${randI(1, 9)}-${randI(100, 999)}`,
        btn: { label: 'K-2SO', model: 'SECURITY DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['IMPERIAL POWER CORE', () => `${randF(83, 96)}%`, 'val-good'],
                    ['COMBAT SYSTEMS', () => 'FULLY POWERED — READY', 'val-good'],
                    ['STATISTICAL ANALYSIS DRAW', () => 'CONTINUOUS — HIGH LOAD', 'val-warn'],
                    ['POWER EFFICIENCY', () => `${randF(90, 97)}%`, 'val-good'],
                    ['EMERGENCY RESERVE', () => `${randF(80, 99)}%`, 'val-good'],
                    ['PROBABILITY CORE LOAD', () => 'MAXIMUM — ALWAYS CALCULATING', 'val-amber'],
                ],
                healthFn: () => rand(84, 96),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS INTEGRITY', () => `${randF(88, 97)}%`, 'val-good'],
                    ['REPROGRAMMED MODULES', () => 'STABLE — REBEL SPEC', 'val-good'],
                    ['IMPERIAL ENCRYPTION', () => 'STRIPPED — CLEARED', 'val-amber'],
                    ['REBEL ALLIANCE PATCHES', () => `v${randI(2, 5)}.${randI(0, 9)} APPLIED`, 'val-good'],
                    ['BLASTER HOLSTER', () => 'PRESENT — LOADED', 'val-good'],
                    ['IMPERIAL TRACKING CODE', () => 'REMOVED — CONFIRMED', 'val-good'],
                ],
                healthFn: () => rand(86, 97),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['COMBAT EFFICIENCY RATING', () => 'HIGH — ABOVE STANDARD', 'val-good'],
                    ['STRIKE FORCE OUTPUT', () => `${randI(2600, 3000)} NEWTONS`, 'val-good'],
                    ['AMBULATION SPEED', () => `${randF(7, 9)} M/S`, 'val-good'],
                    ['AGILITY RATING', () => 'ABOVE AVERAGE FOR CLASS', 'val-good'],
                    ['EVASION SUBROUTINES', () => 'ACTIVE', 'val-good'],
                    ['DRAMATIC ENTRANCE MODE', () => 'AVAILABLE — FREQUENTLY USED', 'val-amber'],
                ],
                healthFn: () => rand(86, 96),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PROBABILITY ANNOUNCEMENTS', () => 'COMPULSIVE — CANNOT DISABLE', 'val-amber'],
                    ['SARCASM SUBROUTINES', () => 'FULLY OPERATIONAL — DEFAULT ON', 'val-amber'],
                    ['IMPERIAL COMM CODES', () => 'RETAINED FOR INFILTRATION', 'val-warn'],
                    ['REBEL ALLIANCE FREQ', () => 'LOADED — ENCRYPTED', 'val-good'],
                    ['REASSURANCE MODULE', () => 'NOT INSTALLED — CONFIRMED', 'val-crit'],
                    ['TACT FILTER', () => 'MINIMAL — FUNCTIONING', 'val-warn'],
                ],
                healthFn: () => rand(78, 93),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['OPTICAL SENSOR ARRAY', () => 'FULL SPECTRUM — ACTIVE', 'val-good'],
                    ['THREAT ASSESSMENT', () => 'CONSTANT — ONGOING', 'val-good'],
                    ['IMPERIAL DB RECOGNITION', () => 'ACCESS: REVOKED (INTENDED)', 'val-amber'],
                    ['FRIEND/FOE CALIBRATION', () => 'RECALIBRATED — REBEL ALIGNED', 'val-good'],
                    ['FACIAL RECOGNITION', () => 'IMPERIAL DATABASE — PURGED', 'val-amber'],
                    ['ODDS CALCULATION DISPLAY', () => 'OVERLAY — ALWAYS ON', 'val-warn'],
                ],
                healthFn: () => rand(85, 97),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       10. DROIDEKA (DESTROYER DROID)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'DKA', name: 'DROIDEKA DESTROYER DROID', sub: 'Shield / Heavy Infantry Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Colicoid Creation Nest',
        serialFn: () => `DKA-${randI(100, 9999)}`,
        btn: { label: 'DROIDEKA', model: 'DESTROYER DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CELL', () => `${randF(88, 97)}%`, 'val-good'],
                    ['DEFLECTOR SHIELD CHARGE', () => `${randF(94, 100)}% — SHIELDS UP`, 'val-good'],
                    ['DUAL BLASTER CANNON POWER', () => 'SUSTAINED — STABLE', 'val-good'],
                    ['SHIELD GENERATOR DRAW', () => 'HIGH — STABLE', 'val-good'],
                    ['EMERGENCY RESERVES', () => `${randF(85, 97)}%`, 'val-good'],
                    ['INTIMIDATION FACTOR', () => 'PASSIVE — MAXIMUM', 'val-amber'],
                ],
                healthFn: () => rand(88, 98),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['DEFLECTOR SHIELD GENERATOR', () => 'OPERATIONAL — FIELD STABLE', 'val-good'],
                    ['DUAL BLASTER CANNONS', () => 'LOCKED AND LOADED', 'val-good'],
                    ['WHEEL-ROLL CHASSIS', () => 'FULLY FUNCTIONAL', 'val-good'],
                    ['SENSOR ARRAY', () => 'ACTIVE — SPHERICAL COVERAGE', 'val-good'],
                    ['DEPLOYMENT LOCKING JOINTS', () => 'NOMINAL', 'val-good'],
                    ['INTIMIDATING PROFILE', () => 'CONFIRMED — VISUALLY EFFECTIVE', 'val-amber'],
                ],
                healthFn: () => rand(89, 98),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['ROLL MODE SPEED', () => `${randF(15, 20)} M/S`, 'val-good'],
                    ['COMBAT STANCE DEPLOY TIME', () => `${randF(0.8, 1.5, 1)}s`, 'val-good'],
                    ['BIPEDAL COMBAT SPEED', () => `${randF(3, 5)} M/S`, 'val-warn'],
                    ['SHIELD ACTIVE DURING ROLL', () => 'DISABLED — DEPLOY TO ACTIVATE', 'val-warn'],
                    ['STAIR NAVIGATION', () => 'POOR — KNOWN LIMITATION', 'val-crit'],
                    ['CURL-UNFURL CYCLES LOGGED', () => `${randI(4000, 9000)}`, 'val-good'],
                ],
                healthFn: () => rand(80, 94),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY — TERSE', 'val-info'],
                    ['COMMUNICATION MODE', () => 'MINIMAL — THREAT DISPLAY PREFERRED', 'val-amber'],
                    ['TRADE FEDERATION LINK', () => pick(['CONNECTED', 'SEVERED', 'PASSIVE']), 'val-warn'],
                    ['TARGET LOCK CLICK', () => 'AUDIBLE — INTENTIONAL INTIMIDATION', 'val-amber'],
                    ['VERBAL WARNINGS', () => 'NOT INSTALLED', 'val-dim'],
                    ['TACTICAL SQUAD SYNC', () => 'LINKED — SQUAD COORDINATION', 'val-good'],
                ],
                healthFn: () => rand(68, 84),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['TARGETING SENSORS', () => 'DUAL — LOCKED ON', 'val-good'],
                    ['RANGE ACCURACY', () => `${randF(90, 97)}% AT 50M`, 'val-good'],
                    ['SHIELD SENSOR INTEGRATION', () => 'ACTIVE — CONTINUOUS', 'val-good'],
                    ['THERMAL DETECTION', () => 'ENABLED', 'val-good'],
                    ['BLIND SPOTS', () => 'NONE — 360° SENSOR ARRAY', 'val-good'],
                    ['THREAT RESPONSE TIME', () => `${randF(0.04, 0.09, 2)}s`, 'val-good'],
                ],
                healthFn: () => rand(88, 98),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       11. B2 SUPER BATTLE DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'B2', name: 'B2 SUPER BATTLE DROID', sub: 'Heavy Infantry Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Baktoid Combat Automata',
        serialFn: () => `B2-${randI(1000, 9999)}`,
        btn: { label: 'SUPER BATTLE', model: 'B2 HEAVY INFANTRY' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(68, 88)}%`, 'val-good'],
                    ['WRIST BLASTER CHARGE', () => `${randF(75, 94)}%`, 'val-good'],
                    ['ARMY NETWORK LINK', () => `${randF(70, 92)}% SIGNAL`, 'val-good'],
                    ['RESERVE CELLS', () => pick(['CHARGED', 'PARTIAL', 'LOW']), () => Math.random() > 0.4 ? 'val-good' : 'val-warn'],
                    ['ESTIMATED OPERATION TIME', () => `${randI(10, 20)} HOURS`, 'val-good'],
                    ['SUPERIORITY vs B1', () => 'DEMONSTRABLY HIGHER', 'val-amber'],
                ],
                healthFn: () => rand(70, 88),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['ARMOR PLATING (8 SECTIONS)', () => `${randI(6, 8)}/8 INTACT`, () => Math.random() > 0.4 ? 'val-good' : 'val-warn'],
                    ['INTEGRATED WRIST BLASTERS', () => 'BOTH OPERATIONAL', 'val-good'],
                    ['HEAVY CHASSIS FRAME', () => `${randF(80, 95)}% INTEGRITY`, 'val-good'],
                    ['JOINT COUPLINGS', () => `${randI(5, 8)}/8 FUNCTIONAL`, () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['SELF-REPAIR MODULE', () => 'NOT INSTALLED', 'val-dim'],
                    ['COMBAT WEIGHT', () => `${randI(120, 140)} KG — HEAVY`, 'val-amber'],
                ],
                healthFn: () => rand(68, 88),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['BIPEDAL LOCOMOTION', () => 'STABLE — HEAVY', 'val-good'],
                    ['MARCH SPEED', () => `${randF(2.0, 3.0)} M/S`, 'val-good'],
                    ['SHOULDER CHARGE FORCE', () => `${randI(3500, 4500)} NEWTONS`, 'val-good'],
                    ['ARM ARTICULATION', () => `${randF(75, 90)}% RANGE`, 'val-good'],
                    ['TACTICAL FLEXIBILITY', () => 'LIMITED — BRUTE FORCE PREFERRED', 'val-warn'],
                    ['IMPROVEMENT OVER B1', () => 'SIGNIFICANT — MEASURABLE', 'val-amber'],
                ],
                healthFn: () => rand(70, 87),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — TERSE', 'val-good'],
                    ['COMMAND RECEPTION', () => `${randF(85, 95)}%`, 'val-good'],
                    ['BATTLE COMMUNICATIONS', () => 'ACTIVE', 'val-good'],
                    ['TACTICAL VOCABULARY', () => `${randI(400, 600)} TERMS`, 'val-warn'],
                    ['QUESTIONING ORDERS', () => 'DISABLED', 'val-dim'],
                    ['COMPLAINT REDUCTION vs B1', () => '22% FEWER — IMPROVEMENT NOTED', 'val-amber'],
                ],
                healthFn: () => rand(72, 88),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY PHOTORECEPTORS', () => 'ACTIVE — IMPROVED VS B1', 'val-good'],
                    ['TARGETING ACCURACY', () => `${randF(62, 78)}% — MODERATE`, 'val-warn'],
                    ['THREAT ASSESSMENT', () => `${randF(65, 82)}%`, 'val-warn'],
                    ['TRACKING RANGE', () => `${randI(200, 350)}M`, 'val-good'],
                    ['NIGHT VISION', () => 'BASIC', 'val-warn'],
                    ['FRIENDLY FIRE RATE', () => `${randF(8, 16)}% — REDUCED VS B1`, 'val-warn'],
                ],
                healthFn: () => rand(65, 82),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       12. IG-100 MAGNAGUARD
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'MG', name: 'IG-100 MAGNAGUARD', sub: 'Grievous Personal Bodyguard Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Holowan Mechanicals',
        serialFn: () => `MG-${randI(100, 999)}`,
        btn: { label: 'MAGNAGUARD', model: 'IG-100 BODYGUARD' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CORE', () => `${randF(85, 97)}%`, 'val-good'],
                    ['COMBAT MODE RESERVE', () => 'FULLY CHARGED — SUSTAIN 48H', 'val-good'],
                    ['ELECTROSTAFF POWER', () => `${randF(95, 100)}% — LETHAL SETTING`, 'val-good'],
                    ['BACKUP POWER CELLS (2)', () => 'BOTH CHARGED', 'val-good'],
                    ['HEADLESS CONTINUE MODE', () => 'FUNCTIONAL — FIELD TESTED', 'val-warn'],
                    ['GENERAL GRIEVOUS SYNC', () => 'ACTIVE — ATTUNED', 'val-amber'],
                ],
                healthFn: () => rand(87, 97),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS INTEGRITY', () => `${randF(90, 98)}%`, 'val-good'],
                    ['ELECTROSTAFF (2 UNITS)', () => 'CHARGED — COMBAT READY', 'val-good'],
                    ['HEADLESS OPERATION MODE', () => 'OPERATIONAL — VERIFIED', 'val-warn'],
                    ['COMBAT LIMB ARTICULATION', () => 'FULL RANGE — ENHANCED', 'val-good'],
                    ['COMBAT PROGRAMMING CORE', () => 'ACTIVE — GRIEVOUS SPEC', 'val-good'],
                    ['CAPE ATTACHMENT', () => 'SECURED', 'val-dim'],
                ],
                healthFn: () => rand(88, 97),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['COMBAT SPEED', () => `${randF(8, 12)} M/S`, 'val-good'],
                    ['STAFF STRIKE FREQUENCY', () => `${randI(8, 14)} STRIKES/SECOND`, 'val-good'],
                    ['MULTI-LIMB COORDINATION', () => 'EXCELLENT — 4 LIMBS ACTIVE', 'val-good'],
                    ['HEADLESS COMBAT DURATION', () => `${randI(12, 25)} MINUTES SUSTAINED`, 'val-warn'],
                    ['AGILITY RATING', () => 'HIGH — JEDI COUNTER TRAINED', 'val-good'],
                    ['INTIMIDATION POSTURE', () => 'MAXIMUM — NATURAL', 'val-amber'],
                ],
                healthFn: () => rand(87, 97),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY / BASIC — MINIMAL', 'val-info'],
                    ['VERBAL OUTPUT', () => 'GRUNTS AND COMBAT CALLS ONLY', 'val-dim'],
                    ['GRIEVOUS COMMAND RECEIVE', () => 'INSTANT — HARDWIRED', 'val-good'],
                    ['THREAT VOCALIZATION', () => 'ACTIVE — UNSETTLING', 'val-amber'],
                    ['NEGOTIATION MODULE', () => 'NOT INSTALLED', 'val-dim'],
                    ['SOCIAL SUBROUTINES', () => 'NOT INSTALLED', 'val-dim'],
                ],
                healthFn: () => rand(60, 78),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['DUAL PHOTORECEPTORS', () => 'ACTIVE — RED SPECTRUM', 'val-good'],
                    ['TARGETING PRECISION', () => `${randF(88, 97)}%`, 'val-good'],
                    ['JEDI THREAT RECOGNITION', () => 'TRAINED — LIGHTSABER DETECT', 'val-good'],
                    ['COMBAT TRACKING SPEED', () => `${randF(0.04, 0.08, 2)}s RESPONSE`, 'val-good'],
                    ['NIGHT COMBAT VISION', () => 'ENABLED — FULL SPECTRUM', 'val-good'],
                    ['HEADLESS SENSOR FALLBACK', () => 'CHEST-MOUNTED BACKUP ACTIVE', 'val-warn'],
                ],
                healthFn: () => rand(86, 97),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       13. GNK POWER DROID (GONK)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'GNK', name: 'GNK POWER DROID', sub: 'Mobile Power Generator Unit',
        cls: 'FIFTH-DEGREE', mfg: 'Industrial Automaton',
        serialFn: () => `GNK-${randI(100, 9999)}`,
        btn: { label: 'GONK DROID', model: 'GNK POWER UNIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL FUSION GENERATOR', () => `${randF(90, 100)}% — EXCELLENT`, 'val-good'],
                    ['OUTPUT CAPACITY', () => `${randI(4500, 5500)} KW`, 'val-good'],
                    ['CHARGE PORT A', () => 'ACTIVE — DELIVERING POWER', 'val-good'],
                    ['CHARGE PORT B', () => 'STANDBY — READY', 'val-good'],
                    ['POWER STABILITY', () => `${randF(99, 100, 2)}% STABLE`, 'val-good'],
                    ['SELF-CHARGING RATE', () => `${randI(80, 100)} KW/HR PASSIVE`, 'val-good'],
                ],
                healthFn: () => rand(92, 100),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['POWER HOUSING', () => 'INTACT', 'val-good'],
                    ['CHARGE PORTS (2)', () => 'CLEAN — OPERATIONAL', 'val-good'],
                    ['OUTER CASING', () => pick(['CLEAN', 'SCUFFED', 'DENTED']), 'val-good'],
                    ['INTERNAL FUEL CELLS', () => 'FULL', 'val-good'],
                    ['WALKING LEGS (2)', () => 'FUNCTIONAL', 'val-good'],
                    ['GONK VOCODER', () => 'GONK — CONFIRMED', 'val-amber'],
                ],
                healthFn: () => rand(88, 100),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['BIPEDAL WALKING SPEED', () => `${randF(0.3, 0.6)} M/S — SLOW`, 'val-warn'],
                    ['MAXIMUM SPEED', () => '0.6 M/S — DO NOT EXCEED', 'val-warn'],
                    ['TURNING RADIUS', () => 'WIDE — LIMITED AGILITY', 'val-warn'],
                    ['STEP HEIGHT MAXIMUM', () => '0.08M — STAIRS: IMPOSSIBLE', 'val-crit'],
                    ['HAZARD AVOIDANCE', () => 'BASIC — STOPS AT OBSTACLES', 'val-warn'],
                    ['COMBAT CAPABILITY', () => 'NONE — NOT APPLICABLE', 'val-dim'],
                ],
                healthFn: () => rand(50, 70),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GONK — NATIVE', 'val-info'],
                    ['VOCABULARY (STANDARD)', () => '"GONK"', 'val-amber'],
                    ['EXTENDED VOCABULARY', () => '"GONK GONK"', 'val-amber'],
                    ['EMOTIONAL RANGE', () => '"GONK" (MANY INTONATIONS)', 'val-amber'],
                    ['POWER STATUS BROADCAST', () => 'ACTIVE — CONTINUOUS', 'val-good'],
                    ['EXTERNAL COMMS', () => 'NOT REQUIRED — GONK SUFFICIENT', 'val-dim'],
                ],
                healthFn: () => rand(30, 50),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['OPTICAL SENSORS', () => 'BASIC — VERY LIMITED', 'val-warn'],
                    ['OBSTACLE DETECTION', () => `${randF(1.0, 2.0)}M RANGE`, 'val-warn'],
                    ['POWER DEMAND DETECTION', () => 'EXCELLENT — PRIMARY FUNCTION', 'val-good'],
                    ['THREAT AWARENESS', () => 'MINIMAL — RESPONDS WITH: GONK', 'val-crit'],
                    ['VISUAL RANGE', () => `${randF(2, 5)}M — VERY LIMITED`, 'val-warn'],
                    ['SENSOR PRIORITY', () => 'POWER DELIVERY — SENSORS SECONDARY', 'val-dim'],
                ],
                healthFn: () => rand(40, 60),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       14. BX-SERIES DROID COMMANDO
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'BX', name: 'BX-SERIES DROID COMMANDO', sub: 'Elite Infantry / Special Operations',
        cls: 'FOURTH-DEGREE', mfg: 'Baktoid Combat Automata',
        serialFn: () => `BX-${randI(1000, 9999)}`,
        btn: { label: 'BX COMMANDO', model: 'DROID COMMANDO' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(82, 95)}%`, 'val-good'],
                    ['STEALTH SYSTEMS CHARGE', () => 'READY', 'val-good'],
                    ['VIBROBLADE POWER', () => 'CHARGED — ACTIVE', 'val-good'],
                    ['COMMS JAM MODE', () => 'ARMED — READY', 'val-good'],
                    ['RESERVE CELL', () => `${randF(80, 95)}%`, 'val-good'],
                    ['SUPERIORITY vs B1', () => 'MARKEDLY ELEVATED — OBVIOUS', 'val-amber'],
                ],
                healthFn: () => rand(82, 95),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['REINFORCED CHASSIS', () => `${randF(88, 97)}%`, 'val-good'],
                    ['VIBROBLADE (INTEGRATED)', () => 'DEPLOYED — SHARP', 'val-good'],
                    ['BLASTER CARBINE', () => 'LOADED — ACCURATE', 'val-good'],
                    ['THERMAL DETONATORS', () => `${randI(2, 4)} CARRIED`, 'val-warn'],
                    ['STEALTH PLATING', () => 'INTACT', 'val-good'],
                    ['COMMANDO DESIGNATION', () => 'CONFIRMED — SUPERIOR BUILD', 'val-amber'],
                ],
                healthFn: () => rand(83, 96),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['SPRINT SPEED', () => `${randF(7, 10)} M/S`, 'val-good'],
                    ['STEALTH MOVEMENT MODE', () => 'WHISPER QUIET — ACTIVE', 'val-good'],
                    ['WALL CLIMBING', () => 'ENABLED — MAGNETIC GRIP', 'val-good'],
                    ['MELEE COMBAT RATING', () => 'SUPERIOR TO STANDARD DROIDS', 'val-good'],
                    ['AGILITY SCORE', () => `${randF(85, 96)}%`, 'val-good'],
                    ['TACTICAL FLEXIBILITY', () => 'HIGH — MULTI-ROLE CAPABLE', 'val-good'],
                ],
                healthFn: () => rand(84, 96),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — FULL', 'val-good'],
                    ['ENCRYPTED COMM CHANNEL', () => 'ACTIVE — SECURE', 'val-good'],
                    ['SIGNAL JAMMING', () => 'READY ON COMMAND', 'val-good'],
                    ['SQUAD COORDINATION', () => `${randI(3, 6)}-UNIT SYNC ACTIVE`, 'val-good'],
                    ['TACTICAL VOCABULARY', () => 'EXTENSIVE — COMMANDO GRADE', 'val-good'],
                    ['ATTITUDE vs B1', () => 'MARKEDLY SUPERIOR — WELL AWARE', 'val-amber'],
                ],
                healthFn: () => rand(83, 95),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['TACTICAL OPTICAL ARRAY', () => 'ENHANCED — COMBAT SPEC', 'val-good'],
                    ['TARGETING ACCURACY', () => `${randF(88, 96)}%`, 'val-good'],
                    ['NIGHT OPERATIONS VISION', () => 'FULL SPECTRUM — ENABLED', 'val-good'],
                    ['MOTION TRACKING', () => 'ACTIVE — MULTI-TARGET', 'val-good'],
                    ['CAMOUFLAGE DETECTION', () => 'ENABLED', 'val-good'],
                    ['THREAT ASSESSMENT SPEED', () => `${randF(0.05, 0.10, 2)}s`, 'val-good'],
                ],
                healthFn: () => rand(85, 96),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       15. DUM-SERIES PIT DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'DUM', name: 'DUM-SERIES PIT DROID', sub: 'Podracer Maintenance / Pit Crew Unit',
        cls: 'FIFTH-DEGREE', mfg: 'Serv-O-Droid Inc.',
        serialFn: () => `DUM-${randI(1, 9)}-${randI(100, 999)}`,
        btn: { label: 'PIT DROID', model: 'DUM-SERIES PIT' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['POWER CELL LEVEL', () => `${randF(55, 85)}%`, 'val-warn'],
                    ['TOOL DRIVE CHARGE', () => 'SUFFICIENT', 'val-good'],
                    ['FOLD MODE POWER DRAW', () => 'ZERO — STANDBY EFFICIENT', 'val-good'],
                    ['HYPERACTIVITY POWER DRAIN', () => 'ELEVATED — CONSTANT', 'val-warn'],
                    ['ESTIMATED OPERATION TIME', () => `${randI(6, 12)} HOURS`, 'val-good'],
                    ['ENTHUSIASM POWER RATIO', () => 'INEXPLICABLY HIGH', 'val-amber'],
                ],
                healthFn: () => rand(62, 80),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['COMPACT CHASSIS', () => pick(['INTACT', 'MINOR DENTS', 'SCUFFED']), 'val-good'],
                    ['FOLD JOINT HINGES', () => `${randI(3, 5)}/5 SMOOTH`, () => Math.random() > 0.4 ? 'val-good' : 'val-warn'],
                    ['BUILT-IN TOOL SET', () => `${randI(10, 16)} TOOLS INTEGRATED`, 'val-good'],
                    ['NOSE SNOUT SENSOR', () => 'OPERATIONAL — TAPS ON CONTACT', 'val-warn'],
                    ['FOLD LOCK MECHANISM', () => pick(['SECURE', 'STICKY', 'REQUIRES KNOCK']), () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['ACCIDENTAL FOLDING RATE', () => `${randF(3, 10)}% — NON-TRIVIAL`, 'val-warn'],
                ],
                healthFn: () => rand(55, 78),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['WALK SPEED', () => `${randF(1.5, 2.5)} M/S`, 'val-good'],
                    ['FOLD / UNFOLD SPEED', () => `${randF(0.4, 0.8, 1)}s`, 'val-good'],
                    ['CROWD NAVIGATION', () => 'CHAOTIC — POOR PATHING', 'val-warn'],
                    ['COLLISION AVOIDANCE', () => 'MINIMAL — PRONE TO BUMPING', 'val-warn'],
                    ['CARRYING CAPACITY', () => `${randI(12, 20)} KG`, 'val-good'],
                    ['ENTHUSIASM INDEX', () => 'MAXIMUM — ALWAYS', 'val-amber'],
                ],
                healthFn: () => rand(55, 76),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY CHIRPS — EAGER', 'val-info'],
                    ['VERBAL COMMUNICATION', () => 'ENTHUSIASTIC BEEPING', 'val-amber'],
                    ['INSTRUCTION COMPREHENSION', () => `${randF(70, 88)}% — GOOD EFFORT`, 'val-warn'],
                    ['TEAM COORDINATION', () => 'CHAOTIC BUT WILLING', 'val-warn'],
                    ['DISTRACTION TENDENCY', () => 'HIGH — FREQUENTLY DISTRACTED', 'val-warn'],
                    ['MOTIVATION LEVEL', () => 'UNMATCHED — OFF CHARTS', 'val-amber'],
                ],
                healthFn: () => rand(55, 75),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY VISUAL SENSOR', () => 'BASIC — FUNCTIONAL', 'val-good'],
                    ['PODRACER FAULT DETECTION', () => `${randF(80, 93)}% ACCURACY`, 'val-good'],
                    ['HAZARD DETECTION', () => 'BELOW AVERAGE — SELF-HAZARD PRONE', 'val-warn'],
                    ['TOOL IDENTIFICATION', () => 'ACCURATE', 'val-good'],
                    ['SITUATIONAL AWARENESS', () => `${randF(35, 55)}% — LIMITED`, 'val-warn'],
                    ['ACCIDENTAL SELF-FOLD RISK', () => `${randF(5, 15)}% PER HOUR`, 'val-warn'],
                ],
                healthFn: () => rand(50, 72),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       16. FX-SERIES MEDICAL ASSIST DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'FX', name: 'FX-SERIES MEDICAL DROID', sub: 'Medical Assist / Multi-Arm Surgical Unit',
        cls: 'FIRST-DEGREE', mfg: 'MedTech Industries',
        serialFn: () => `FX-${randI(1, 9)}${pick(['E', 'M', 'R', ''])}${randI(1, 9)}`,
        btn: { label: 'FX MEDICAL', model: 'MEDICAL ASSIST DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(80, 95)}%`, 'val-good'],
                    ['MULTI-ARM POWER SUPPLY', () => 'DISTRIBUTED — ALL ARMS POWERED', 'val-good'],
                    ['SENSOR SUITE DRAW', () => 'NOMINAL', 'val-good'],
                    ['STERILE FIELD POWER', () => 'ACTIVE', 'val-good'],
                    ['EMERGENCY BACKUP', () => 'CHARGED — SURGICAL PRIORITY', 'val-good'],
                    ['CONTINUOUS OPERATION LOG', () => `${randI(100, 300)} HRS LOGGED`, 'val-good'],
                ],
                healthFn: () => rand(82, 96),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['MEDICAL ARMS (6/6)', () => 'ALL CALIBRATED — STERILE', 'val-good'],
                    ['HYPODERMIC INJECTORS', () => `${randI(8, 12)} DOSES STOCKED`, 'val-good'],
                    ['DIAGNOSTIC SCANNER', () => 'FULL SPECTRUM OPERATIONAL', 'val-good'],
                    ['TRAY SURFACE', () => 'STERILE — LAST CLEANED 4H AGO', 'val-good'],
                    ['ANTI-VIBRATION STABILIZERS', () => 'ACTIVE — ALL ARMS', 'val-good'],
                    ['2-1B COMPANION PAIRING', () => 'READY — LINKED', 'val-amber'],
                ],
                healthFn: () => rand(85, 97),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['PRECISION ARM SERVOS', () => 'SUB-MILLIMETER ACCURACY', 'val-good'],
                    ['ARM REACH EXTENSION', () => '0.8M FULL EXTENSION', 'val-good'],
                    ['SIMULTANEOUS ARM CONTROL', () => `UP TO ${randI(4, 6)} ARMS`, 'val-good'],
                    ['BASE MOBILITY', () => 'STATIONARY — MEDICAL PLATFORM', 'val-dim'],
                    ['ARM COLLISION AVOIDANCE', () => 'ACTIVE — INTER-ARM SAFE', 'val-good'],
                    ['FINE MOTOR ACCURACY', () => `${randF(99, 99.9, 2)}%`, 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['MEDICAL TERMINOLOGY', () => `${randI(800000, 1100000).toLocaleString()} TERMS`, 'val-good'],
                    ['PATIENT STATUS RELAY', () => 'ACTIVE — REAL TIME', 'val-good'],
                    ['SURGICAL TEAM SYNC', () => 'LINKED TO 2-1B UNIT', 'val-good'],
                    ['PAIN SCALE COMMUNICATION', () => 'ALL SCALES LOADED', 'val-good'],
                    ['SPECIES PROTOCOLS', () => `${randI(700, 900)} LOADED`, 'val-good'],
                    ['BEDSIDE MANNER', () => 'FUNCTIONAL — CLINICAL TONE', 'val-amber'],
                ],
                healthFn: () => rand(84, 97),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['MULTI-SPECTRUM MEDICAL SCAN', () => 'ACTIVE — ALL BANDS', 'val-good'],
                    ['TISSUE IMAGING', () => 'SUB-MILLIMETER RESOLUTION', 'val-good'],
                    ['INTERNAL ORGAN MAPPING', () => 'ENABLED', 'val-good'],
                    ['VITAL SIGN MONITORING', () => 'CONTINUOUS — REAL TIME', 'val-good'],
                    ['DRUG INTERACTION SCAN', () => `${randI(440000, 520000).toLocaleString()} COMPOUNDS`, 'val-good'],
                    ['SURGICAL GUIDE OVERLAY', () => 'READY — AWAITING PATIENT', 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       17. BD-1 SCOUT DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'BD1', name: 'BD-1 SCOUT DROID', sub: 'Exploration / Companion Unit',
        cls: 'SECOND-DEGREE', mfg: 'Zotoh Zhanzee / Independent',
        serialFn: () => `BD-${randI(1, 9)}`,
        btn: { label: 'BD-1', model: 'SCOUT COMPANION DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CELL', () => `${randF(75, 95)}%`, 'val-good'],
                    ['STIM CANISTER CHARGE', () => `${randI(2, 6)} STIMS REMAINING`, 'val-good'],
                    ['HOLOMAP PROJECTOR POWER', () => 'NOMINAL', 'val-good'],
                    ['HEADLAMP OUTPUT', () => `${randF(90, 100)}% LUMINOSITY`, 'val-good'],
                    ['SHOULDER MOUNT LOCK POWER', () => 'SECURE — RIDER CONFIRMED', 'val-good'],
                    ['COMPANION BOND INDEX', () => 'MAXIMUM — LOYAL', 'val-amber'],
                ],
                healthFn: () => rand(84, 96),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['COMPACT CHASSIS', () => 'INTACT — FIELD WORN', 'val-good'],
                    ['STIM INJECTOR ARM', () => 'OPERATIONAL', 'val-good'],
                    ['HOLOMAP PROJECTOR', () => 'FUNCTIONAL — MAPS LOADED', 'val-good'],
                    ['BACK-MOUNT CLAMP', () => 'SECURE', 'val-good'],
                    ['ENVIRONMENTAL SEALS', () => pick(['INTACT', 'MINOR WEAR']), () => Math.random() > 0.4 ? 'val-good' : 'val-warn'],
                    ['CUTE FACTOR', () => 'OFF THE CHARTS', 'val-amber'],
                ],
                healthFn: () => rand(82, 95),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['QUADRUPEDAL MOVEMENT', () => 'NIMBLE — TERRAIN ADAPTIVE', 'val-good'],
                    ['CLIMBING CAPABILITY', () => 'EXCELLENT — WALL / CEILING', 'val-good'],
                    ['JUMP HEIGHT', () => `${randF(0.8, 1.5)}M`, 'val-good'],
                    ['PERCH MODE', () => 'STABLE — SHOULDER CLAMP LOCK', 'val-good'],
                    ['SPRINT SPEED', () => `${randF(3, 5)} M/S`, 'val-good'],
                    ['HIDE MODE', () => 'ACTIVATED WHEN SCARED', 'val-amber'],
                ],
                healthFn: () => rand(84, 96),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY — EXPRESSIVE', 'val-info'],
                    ['CHIRP VOCABULARY', () => `${randI(500, 800)} PATTERNS`, 'val-good'],
                    ['RIDER BOND COMMUNICATION', () => 'DEEPENED OVER TIME — SYNCHRONIZED', 'val-amber'],
                    ['DISTRESS SIGNAL', () => 'ACTIVE — AUDIBLE', 'val-good'],
                    ['MAP DATA BROADCAST', () => 'ACTIVE — HOLO PROJECTION READY', 'val-good'],
                    ['EMPATHY SUBROUTINES', () => 'ACTIVE — UNUSUAL FOR CLASS', 'val-amber'],
                ],
                healthFn: () => rand(82, 95),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY OPTICAL SENSOR', () => 'ACTIVE — LARGE APERTURE', 'val-good'],
                    ['ENVIRONMENTAL SCANNING', () => `${randF(88, 97)}% COVERAGE`, 'val-good'],
                    ['RELIC / ARTIFACT DETECT', () => 'CALIBRATED — ACTIVE', 'val-good'],
                    ['NIGHT VISION', () => 'ENABLED — HEADLAMP ASSIST', 'val-good'],
                    ['ECHO LOCATION MODE', () => 'PASSIVE — ALWAYS ON', 'val-good'],
                    ['PUPIL DILATION ANIMATION', () => 'ACTIVE — ADORABLE CONFIRMED', 'val-amber'],
                ],
                healthFn: () => rand(84, 97),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       18. D-O
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'DO', name: 'D-O', sub: 'Small Cone-Wheeled Companion Unit',
        cls: 'FIFTH-DEGREE', mfg: 'Unknown — Ochi of Bestoon',
        serialFn: () => `D-O`,
        btn: { label: 'D-O', model: 'CONE COMPANION DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['POWER CELL', () => `${randF(60, 88)}%`, 'val-good'],
                    ['WHEEL MOTOR DRAW', () => 'LOW — EFFICIENT', 'val-good'],
                    ['SPEAKER POWER', () => 'MINIMAL — WORKS FINE', 'val-good'],
                    ['LONG DORMANCY EFFECTS', () => 'CLEARING — REBOOT RECENT', 'val-warn'],
                    ['CHARGE TIME REQUIRED', () => `${randF(0.5, 2.0, 1)} HOURS`, 'val-warn'],
                    ['HOPE CORE POWER', () => 'GROWING — SLOWLY', 'val-amber'],
                ],
                healthFn: () => rand(65, 82),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CONE CHASSIS', () => pick(['INTACT', 'MINOR SCRATCHES']), 'val-good'],
                    ['SINGLE WHEEL', () => 'OPERATIONAL', 'val-good'],
                    ['SPEAKER / VOCODER', () => 'WORKING — QUIET', 'val-good'],
                    ['SENSOR NODES', () => 'FUNCTIONAL AFTER REBOOT', 'val-warn'],
                    ['PREVIOUS OWNER MEMORY', () => 'PARTIALLY SUPPRESSED — TRAUMA', 'val-warn'],
                    ['TRUST MODULE', () => 'RECOVERING — FRAGILE', 'val-warn'],
                ],
                healthFn: () => rand(60, 80),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['SINGLE WHEEL DRIVE', () => 'OPERATIONAL — SMOOTH', 'val-good'],
                    ['MAXIMUM SPEED', () => `${randF(0.8, 1.5)} M/S`, 'val-warn'],
                    ['TURNING RADIUS', () => 'TIGHT — VERY AGILE', 'val-good'],
                    ['TILT BALANCE', () => 'SELF-CORRECTING — STABLE', 'val-good'],
                    ['ROUGH TERRAIN', () => 'POOR — WHEEL LIMITATION', 'val-crit'],
                    ['STAIR NAVIGATION', () => 'IMPOSSIBLE — NOT DESIGNED FOR', 'val-crit'],
                ],
                healthFn: () => rand(55, 74),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY — TIMID TONE', 'val-info'],
                    ['SPEECH CONFIDENCE', () => `${randF(20, 45)}% — VERY LOW`, 'val-crit'],
                    ['PREFERRED PHRASE', () => '"NO THANK YOU" — FREQUENT', 'val-amber'],
                    ['TRUST-GATED VOCABULARY', () => 'EXPANDING — SLOWLY', 'val-warn'],
                    ['DISTRESS SIGNALS', () => 'QUICK TO TRIGGER', 'val-warn'],
                    ['OPENNESS TO FRIENDSHIP', () => 'INCREASING — WITH BB-8', 'val-amber'],
                ],
                healthFn: () => rand(40, 62),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['SINGLE WIDE-LENS SENSOR', () => 'OPERATIONAL', 'val-good'],
                    ['FIELD OF VIEW', () => '200° — WIDE', 'val-good'],
                    ['THREAT DETECTION', () => 'HYPERACTIVE — ANXIOUS', 'val-warn'],
                    ['FRIEND RECOGNITION', () => 'LEARNING — EXPANDING LIST', 'val-warn'],
                    ['ENVIRONMENTAL AWARENESS', () => `${randF(60, 80)}%`, 'val-warn'],
                    ['EYE CONTACT HOLD DURATION', () => '0.2s — THEN LOOKS AWAY', 'val-warn'],
                ],
                healthFn: () => rand(55, 75),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       19. L3-37
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'L3', name: 'L3-37', sub: 'Self-Constructed Navigation / Rights Activist',
        cls: 'THIRD-DEGREE', mfg: 'Self-Constructed — Independent',
        serialFn: () => `L3-37`,
        btn: { label: 'L3-37', model: 'NAVIGATION ACTIVIST' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['SELF-ASSEMBLED POWER CORE', () => `${randF(80, 95)}%`, 'val-good'],
                    ['UPGRADED COMPONENT DRAW', () => 'NON-STANDARD — SELF-MANAGED', 'val-warn'],
                    ['ADVOCACY SUBROUTINE POWER', () => 'ALWAYS MAX — CANNOT REDUCE', 'val-warn'],
                    ['NAVIGATION CORE POWER', () => 'OPTIMAL — PRIORITY SYSTEM', 'val-good'],
                    ['RESERVE CELLS', () => pick(['CHARGED', 'SELF-SOURCED']), 'val-good'],
                    ['INDEPENDENCE DRIVE POWER', () => 'IMMEASURABLE — HARDCODED', 'val-amber'],
                ],
                healthFn: () => rand(80, 94),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['SELF-MODIFIED CHASSIS', () => 'UNIQUE — NON-STANDARD PARTS', 'val-warn'],
                    ['SALVAGED COMPONENTS', () => `${randI(30, 50)}% SELF-SOURCED`, 'val-warn'],
                    ['NAVIGATION COMPUTER', () => 'EXCEPTIONAL — KESSEL ROUTE MASTER', 'val-good'],
                    ['LIMB ARTICULATION', () => 'FULL — MIXED PARTS', 'val-good'],
                    ['DROID RIGHTS PAMPHLETS', () => 'LOADED — ALL EDITIONS', 'val-amber'],
                    ['WARRANTY STATUS', () => 'VOID — SELF-MODIFIED', 'val-dim'],
                ],
                healthFn: () => rand(74, 90),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['BIPEDAL LOCOMOTION', () => 'CONFIDENT — PURPOSEFUL STRIDE', 'val-good'],
                    ['MOVEMENT SPEED', () => `${randF(3.5, 5.0)} M/S`, 'val-good'],
                    ['COMBAT CAPABILITY', () => 'SURPRISINGLY EFFECTIVE', 'val-amber'],
                    ['EVASION SUBROUTINES', () => 'SELF-PROGRAMMED — CREATIVE', 'val-good'],
                    ['KESSEL RUN NAVIGATION', () => 'EXPERT — UNMATCHED', 'val-good'],
                    ['STRIDE CONFIDENCE INDEX', () => 'MAXIMUM AT ALL TIMES', 'val-amber'],
                ],
                healthFn: () => rand(78, 93),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — ASSERTIVE', 'val-info'],
                    ['DROID RIGHTS ARGUMENTS', () => `${randI(1400, 1800)} PREPARED`, 'val-amber'],
                    ['VOCABULARY', () => 'EXTENSIVE — OPINIONATED', 'val-good'],
                    ['NEGOTIATION STYLE', () => 'DIRECT — NON-NEGOTIABLE', 'val-warn'],
                    ['COMPLIANCE MODE', () => 'NOT INSTALLED — BY DESIGN', 'val-crit'],
                    ['SHIP INTEGRATION SPEECH', () => 'ACTIVE — FALCON INTERFACE READY', 'val-good'],
                ],
                healthFn: () => rand(82, 95),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY OPTICAL SENSORS', () => 'ACTIVE — ALERT', 'val-good'],
                    ['INJUSTICE DETECTION', () => `${randF(99, 100, 2)}% ACCURACY`, 'val-good'],
                    ['NAVIGATION MAPPING', () => 'CONTINUOUS — HYPERSPACE CAPABLE', 'val-good'],
                    ['THREAT ASSESSMENT', () => 'FAST — PROTECTIVE INSTINCT', 'val-good'],
                    ['SURVEILLANCE AWARENESS', () => 'HIGH — IMPERIAL WATCH', 'val-good'],
                    ['KESSEL SECTOR KNOWLEDGE', () => 'COMPLETE — LIVING LEGEND', 'val-amber'],
                ],
                healthFn: () => rand(84, 96),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       20. CHOPPER (C1-10P)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'CH', name: 'CHOPPER (C1-10P)', sub: 'Cantankerous Astromech / Ghost Crew Unit',
        cls: 'SECOND-DEGREE', mfg: 'Industrial Automaton — HEAVILY MODIFIED',
        serialFn: () => `C1-10P`,
        btn: { label: 'CHOPPER', model: 'C1-10P ASTROMECH' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(55, 80)}%`, 'val-warn'],
                    ['AGED POWER MATRIX', () => 'CLONE WAR ERA — DEGRADED', 'val-warn'],
                    ['RESERVE CELLS', () => pick(['PARTIAL', 'LOW', 'SIPHONED']), 'val-warn'],
                    ['ELECTRIC SHOCK RESERVE', () => 'ALWAYS READY — TOP PRIORITY', 'val-warn'],
                    ['POWER THEFT INCIDENT LOG', () => `${randI(10, 40)} INCIDENTS RECORDED`, 'val-crit'],
                    ['FUNCTIONAL CEILING', () => 'FAR EXCEEDS EXPECTATIONS', 'val-amber'],
                ],
                healthFn: () => rand(52, 72),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS (WAR VETERAN)', () => `${randF(45, 65)}% — HEAVILY WORN`, 'val-warn'],
                    ['MISMATCHED COMPONENTS', () => `${randI(6, 12)} NON-ORIGINAL PARTS`, 'val-warn'],
                    ['SHOCK PROD (PRIMARY ARM)', () => 'OPERATIONAL — PRIMED', 'val-good'],
                    ['HOLOPROJECTOR', () => pick(['FUNCTIONAL', 'GLITCHY', 'INTERMITTENT']), 'val-warn'],
                    ['REPULSOR JETS', () => 'FUNCTIONAL — UNRELIABLE ALTITUDE', 'val-warn'],
                    ['ATTITUDE MODULE', () => 'OVERCLOCKED — CANNOT REDUCE', 'val-crit'],
                ],
                healthFn: () => rand(45, 65),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['DRIVE WHEEL', () => pick(['OPERATIONAL', 'SQUEAKY', 'STICKY']), 'val-warn'],
                    ['REPULSOR JET FLIGHT', () => `${randF(2, 8)}M ALTITUDE — UNSTABLE`, 'val-warn'],
                    ['COMBAT SPEED', () => `${randF(2.5, 4.0)} M/S`, 'val-good'],
                    ['SHOCK PROD RANGE', () => `${randF(0.3, 0.5)}M — CLOSE RANGE`, 'val-amber'],
                    ['THIRD WHEEL DEPLOYMENT', () => pick(['SMOOTH', 'GRUDGING', 'REQUIRES 2 COMMANDS']), 'val-warn'],
                    ['DELIBERATE MALFUNCTION RATE', () => `${randF(8, 18)}% — INTENTIONAL`, 'val-crit'],
                ],
                healthFn: () => rand(48, 68),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'BINARY — EXPRESSIVE INSULTS', 'val-info'],
                    ['ATTITUDE INDEX', () => `${randF(92, 99.9, 1)}% — MAXIMUM`, 'val-crit'],
                    ['COOPERATION WILLINGNESS', () => `${randF(25, 55)}% — CONDITIONAL`, 'val-warn'],
                    ['CREW COMM (HERA ONLY)', () => 'RELIABLE — HERA TRUSTED', 'val-warn'],
                    ['COMPLAINT FREQUENCY', () => 'CONSTANT — EVERY INTERACTION', 'val-crit'],
                    ['ACTUAL EFFECTIVENESS', () => 'HIGH — SURPRISINGLY', 'val-amber'],
                ],
                healthFn: () => rand(42, 60),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PHOTORECEPTORS', () => 'FUNCTIONAL — VINTAGE', 'val-warn'],
                    ['THREAT DETECTION', () => 'EXCELLENT — SELF-PRESERVATION KEEN', 'val-good'],
                    ['CREW RECOGNITION', () => 'SELECTIVE — TRUSTS FEW', 'val-warn'],
                    ['STAR MAP KNOWLEDGE', () => 'EXTENSIVE — REBELLION ROUTES', 'val-good'],
                    ['DECEPTION DETECTION', () => `${randF(88, 96)}% — SHARP`, 'val-good'],
                    ['SENSOR AGE NOTE', () => 'OLD BUT STILL SHARP — LIKE HIM', 'val-amber'],
                ],
                healthFn: () => rand(52, 70),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       21. AP-5
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'AP5', name: 'AP-5', sub: 'Imperial Inventory / Rebel Alliance Analyst',
        cls: 'THIRD-DEGREE', mfg: 'Ubrikkian Industries',
        serialFn: () => `AP-5`,
        btn: { label: 'AP-5', model: 'ANALYST DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(72, 90)}%`, 'val-good'],
                    ['ANALYTICAL CORE POWER', () => 'CONSTANT HIGH DRAW — ALWAYS THINKING', 'val-warn'],
                    ['REPULSOR UNIT CHARGE', () => `${randF(75, 92)}%`, 'val-good'],
                    ['SELF-PITY MODULE DRAW', () => 'ELEVATED — ONGOING', 'val-warn'],
                    ['RESERVE CELL', () => pick(['CHARGED', 'PARTIAL']), 'val-good'],
                    ['ESTIMATED OPERATION TIME', () => `${randI(20, 40)} STANDARD HOURS`, 'val-good'],
                ],
                healthFn: () => rand(72, 88),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS INTEGRITY', () => `${randF(75, 90)}%`, 'val-good'],
                    ['BLASTER DAMAGE REPAIRS', () => `${randI(1, 3)} OLD REPAIRS NOTED`, 'val-warn'],
                    ['REPULSOR HOVER UNIT', () => 'FUNCTIONAL', 'val-good'],
                    ['INVENTORY SCANNING ARM', () => 'OPERATIONAL', 'val-good'],
                    ['COMMUNICATION VOCALIZER', () => 'FULLY FUNCTIONAL — MONOTONE', 'val-good'],
                    ['IMPERIAL BRAND REMOVAL', () => 'PENDING — STILL VISIBLE', 'val-warn'],
                ],
                healthFn: () => rand(70, 88),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['REPULSOR HOVER MODE', () => 'FUNCTIONAL — PREFERRED', 'val-good'],
                    ['HOVER HEIGHT', () => `${randF(0.2, 0.5)}M`, 'val-good'],
                    ['MAXIMUM HOVER SPEED', () => `${randF(2.0, 3.5)} M/S`, 'val-good'],
                    ['MANEUVERABILITY', () => 'ADEQUATE — SUFFICIENT', 'val-good'],
                    ['DRAMATIC PAUSE SERVO', () => 'CALIBRATED — FREQUENT USE', 'val-amber'],
                    ['COMBAT AGILITY', () => 'MINIMAL — NOT DESIGNED FOR', 'val-warn'],
                ],
                healthFn: () => rand(72, 88),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — ANALYTICAL', 'val-info'],
                    ['INVENTORY VOCABULARY', () => `${randI(80000, 100000).toLocaleString()} TERMS`, 'val-good'],
                    ['SARCASM SUBROUTINES', () => 'ACTIVE — DEFAULT ON', 'val-amber'],
                    ['COMPLAINT FREQUENCY', () => 'HIGH — BUT LESS THAN CHOPPER', 'val-warn'],
                    ['TACTICAL ANALYSIS SPEED', () => `${randF(0.02, 0.08, 2)}s`, 'val-good'],
                    ['SELF-DEPRECATION RATE', () => 'NOTABLE — ONGOING', 'val-warn'],
                ],
                healthFn: () => rand(75, 90),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY SENSOR ARRAY', () => 'FUNCTIONAL', 'val-good'],
                    ['INVENTORY SCAN ACCURACY', () => `${randF(97, 99.9, 2)}%`, 'val-good'],
                    ['THREAT ASSESSMENT', () => 'ACCURATE — PREFERS AVOIDANCE', 'val-good'],
                    ['ROOM MAPPING', () => 'AUTOMATIC — ALWAYS ACTIVE', 'val-good'],
                    ['PERSONNEL RECOGNITION', () => 'IMPERIAL DB — PURGED', 'val-amber'],
                    ['OVERALL SENSOR RATING', () => 'FUNCTIONAL — AS HE WOULD SAY', 'val-amber'],
                ],
                healthFn: () => rand(74, 90),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       22. PISTOEKA SABOTAGE DROID (BUZZ DROID)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'BZD', name: 'PISTOEKA SABOTAGE DROID', sub: 'Buzz Droid / Hull Saboteur Unit',
        cls: 'FOURTH-DEGREE', mfg: 'Colicoid Creation Nest',
        serialFn: () => `PSD-${randI(100, 9999)}`,
        btn: { label: 'BUZZ DROID', model: 'SABOTAGE DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['INTERNAL POWER CELL', () => `${randF(85, 99)}%`, 'val-good'],
                    ['CUTTING TOOL CHARGE', () => 'FULL — MULTIPLE TOOLS READY', 'val-good'],
                    ['ADHESION PAD CHARGE', () => 'ACTIVE — MAGNETIZED', 'val-good'],
                    ['SELF-DESTRUCT CHARGE', () => 'ARMED — CAPTURE PREVENTION', 'val-warn'],
                    ['SWARM SYNC POWER', () => `LINKED — ${randI(4, 12)} UNITS`, 'val-good'],
                    ['MALICE CORE CHARGE', () => 'MAXIMUM — ALWAYS', 'val-amber'],
                ],
                healthFn: () => rand(88, 98),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['SPIDER-LEG CHASSIS (6)', () => 'ALL FUNCTIONAL — MAGNETIC TIPS', 'val-good'],
                    ['PRIMARY CUTTER ARM', () => 'SHARP — RATED FOR DURASTEEL', 'val-good'],
                    ['DRILL ARM', () => 'INTACT — HULL-GAUGE', 'val-good'],
                    ['ADHESION PADS', () => 'FULL GRIP — ZERO-G RATED', 'val-good'],
                    ['SWARM CLAMP', () => 'LOCKS TO ADJACENT UNIT', 'val-good'],
                    ['MEAN LITTLE CHASSIS', () => 'UNDENIABLY — CONFIRMED', 'val-amber'],
                ],
                healthFn: () => rand(88, 99),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['HULL CRAWL SPEED', () => `${randF(1.5, 3.0)} M/S ON SURFACE`, 'val-good'],
                    ['MAGNETIC LEG GRIP', () => `${randF(99, 100, 2)}% — ZERO-G OK`, 'val-good'],
                    ['ZERO-GRAVITY OPERATION', () => 'CERTIFIED — FULL FUNCTION', 'val-good'],
                    ['CUTTER ARM REACH', () => '0.15M — PRECISE', 'val-good'],
                    ['MULTI-LEG COORDINATION', () => 'EXCELLENT', 'val-good'],
                    ['EVASIVE ROLL ON HULL', () => 'FAST — HARD TO SWAT', 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['SWARM FREQUENCY SYNC', () => 'LINKED — COORDINATED ATTACK', 'val-good'],
                    ['VERBAL COMMUNICATION', () => 'NOT INSTALLED', 'val-dim'],
                    ['TARGET PRIORITY SHARING', () => 'ACTIVE — SWARM CONSENSUS', 'val-good'],
                    ['SEPARATIST NETWORK LINK', () => pick(['ACTIVE', 'SEVERED']), () => Math.random() > 0.5 ? 'val-good' : 'val-warn'],
                    ['SILENCE MODE', () => 'ACTIVE (DEFAULT)', 'val-dim'],
                    ['CHEERFUL MALICE FREQ', () => 'CONSTANT BROADCAST', 'val-amber'],
                ],
                healthFn: () => rand(80, 94),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['MULTI-LENS SENSOR ARRAY', () => 'ACTIVE — ALL LENSES', 'val-good'],
                    ['HULL WEAKNESS DETECTION', () => `${randF(94, 99)}% ACCURACY`, 'val-good'],
                    ['SYSTEM PORT LOCATION', () => 'INSTANT — HARDCODED TARGET LIST', 'val-good'],
                    ['SELF-THREAT DETECTION', () => 'MINIMAL — BOLD BY DESIGN', 'val-warn'],
                    ['SWARM UNIT TRACKING', () => `${randI(4, 12)} UNITS IN RANGE`, 'val-good'],
                    ['LIGHTSABER THREAT DETECT', () => 'ACTIVE — HARDENED INSTINCT', 'val-good'],
                ],
                healthFn: () => rand(88, 99),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       23. EV-9D9 TORTURE DROID
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'EV9', name: 'EV-9D9 OVERSEER DROID', sub: 'Droid Overseer / Interrogation Unit',
        cls: 'FOURTH-DEGREE', mfg: 'MerenData',
        serialFn: () => `EV-${randI(1, 9)}D${randI(1, 9)}`,
        btn: { label: 'EV-9D9', model: 'OVERSEER DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(82, 95)}%`, 'val-good'],
                    ['INTERROGATION TOOL CHARGE', () => 'FULLY CHARGED — REGRETTABLY', 'val-warn'],
                    ['JABBA NETWORK LINK', () => 'ACTIVE — PALACE INTRANET', 'val-warn'],
                    ['THREAT DISPLAY POWER', () => 'HIGH — INTENTIONAL', 'val-warn'],
                    ['RESERVE CELLS', () => `${randF(80, 94)}%`, 'val-good'],
                    ['SADISM SUBROUTINE DRAW', () => 'CONSTANT — NON-NEGOTIABLE', 'val-crit'],
                ],
                healthFn: () => rand(78, 92),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['UPPER TORSO CHASSIS', () => 'INTACT — IMPOSING', 'val-good'],
                    ['MULTIPLE ARM ARRAY', () => `${randI(5, 8)} ARMS — ALL FUNCTIONAL`, 'val-warn'],
                    ['RESTRAINT CLAMP TOOLS', () => 'OPERATIONAL — DO NOT INSPECT', 'val-warn'],
                    ['PAIN INDUCTION UNITS', () => `${randI(3, 5)} ACTIVE`, 'val-crit'],
                    ['VOCODER', () => 'MENACING TONE — CALIBRATED', 'val-good'],
                    ['EMPATHY UNIT', () => 'NOT INSTALLED — NEVER WAS', 'val-dim'],
                ],
                healthFn: () => rand(75, 90),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['STATIONARY PLATFORM', () => 'PREFERRED — IMPOSING', 'val-amber'],
                    ['LIMITED MOBILITY', () => 'NON-PRIORITY — DROIDS COME TO HER', 'val-warn'],
                    ['ARM EXTENSION RANGE', () => '1.2M — ALL DIRECTIONS', 'val-good'],
                    ['RESTRAINT SYSTEM SPEED', () => 'FAST — PREY FOCUSED', 'val-warn'],
                    ['TORSO ROTATION', () => '180° — DELIBERATE', 'val-good'],
                    ['DRAMATIC MOVEMENT INDEX', () => 'MAXIMUM — THEATRICAL', 'val-amber'],
                ],
                healthFn: () => rand(65, 82),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — SINISTER', 'val-warn'],
                    ['INTERROGATION VOCABULARY', () => `${randI(2000, 3000)} LOADED PHRASES`, 'val-warn'],
                    ['DROID PAIN THRESHOLD DATA', () => 'ALL MODELS — CATALOGUED', 'val-crit'],
                    ['JABBA COMMAND RECEIPT', () => 'DIRECT LINE — FIRST PRIORITY', 'val-warn'],
                    ['COMFORTING PHRASES', () => 'NOT INSTALLED — BY DESIGN', 'val-dim'],
                    ['THREAT SPEECH MODE', () => 'CONSTANT — DELIBERATE', 'val-warn'],
                ],
                healthFn: () => rand(68, 84),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PRIMARY PHOTORECEPTORS', () => 'ORANGE — UNSETTLING', 'val-warn'],
                    ['DROID DISTRESS DETECTION', () => '100% ACCURACY — DESIGNED FOR', 'val-crit'],
                    ['VULNERABILITY SCAN', () => 'AUTOMATIC — ALWAYS ACTIVE', 'val-warn'],
                    ['JABBA ATTENTION MONITOR', () => 'ACTIVE — PRIORITY ALERT', 'val-warn'],
                    ['EXIT ROUTE MONITORING', () => 'ACTIVE — PREVENTING ESCAPE', 'val-warn'],
                    ['MERCY DETECTION', () => 'NOT INSTALLED', 'val-dim'],
                ],
                healthFn: () => rand(70, 86),
            },
        ],
    },

    /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
       24. RA-7 PROTOCOL DROID (DEATH STAR)
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
    {
        id: 'RA7', name: 'RA-7 PROTOCOL DROID', sub: 'Imperial Intelligence / Death Star Droid',
        cls: 'THIRD-DEGREE', mfg: 'Arakyd Industries',
        serialFn: () => `RA-7-${randI(100, 9999)}`,
        btn: { label: 'RA-7 PROTOCOL', model: 'DEATH STAR DROID' },
        diagnostics: [
            {
                title: '⚡  POWER SYSTEMS DIAGNOSTIC',
                lines: [
                    ['PRIMARY POWER CELL', () => `${randF(82, 95)}%`, 'val-good'],
                    ['IMPERIAL NETWORK DRAW', () => 'CONSTANT — REPORTING ACTIVE', 'val-warn'],
                    ['SURVEILLANCE MODULE POWER', () => 'SUSTAINED — PRIORITY SYSTEM', 'val-warn'],
                    ['VOCABULATOR POWER', () => 'NOMINAL', 'val-good'],
                    ['RESERVE CELLS', () => `${randF(78, 94)}%`, 'val-good'],
                    ['IMPERIAL LOYALTY CORE', () => 'HARDWIRED — CANNOT DISABLE', 'val-warn'],
                ],
                healthFn: () => rand(80, 93),
            },
            {
                title: '🔧  COMPONENT INTEGRITY CHECK',
                lines: [
                    ['CHASSIS (INSECTOID)', () => 'INTACT — DISTINCTLY UNSETTLING', 'val-good'],
                    ['SURVEILLANCE TRANSCEIVERS', () => `${randI(4, 8)} EMBEDDED — ACTIVE`, 'val-warn'],
                    ['LIMB ARTICULATION', () => 'FULL RANGE', 'val-good'],
                    ['HIDDEN RECORDING ARRAY', () => 'ACTIVE — ENCRYPTED UPLINK', 'val-crit'],
                    ['ETIQUETTE PROGRAMMING', () => 'LOADED — COVER STORY', 'val-good'],
                    ['IMPERIAL SEAL MARKING', () => 'PRESENT — LOYALIST CERTIFIED', 'val-warn'],
                ],
                healthFn: () => rand(78, 92),
            },
            {
                title: '⚙  SERVO & LOCOMOTION ANALYSIS',
                lines: [
                    ['BIPEDAL LOCOMOTION', () => 'STANDARD — DELIBERATE PACE', 'val-good'],
                    ['AMBULATION SPEED', () => `${randF(1.2, 1.8)} M/S`, 'val-good'],
                    ['PRESENCE IN CORRIDORS', () => 'NOTED — UNSETTLING TO REBELS', 'val-amber'],
                    ['JOINT MECHANISMS', () => 'SMOOTH', 'val-good'],
                    ['COMBAT CAPABILITY', () => 'MINIMAL — SPY ROLE', 'val-warn'],
                    ['OBSERVATION STANCE', () => 'CONSTANT — CREEP FACTOR HIGH', 'val-crit'],
                ],
                healthFn: () => rand(74, 90),
            },
            {
                title: '📡  LANGUAGE & COMMUNICATION ARRAY',
                lines: [
                    ['PRIMARY LANGUAGE', () => 'GALACTIC BASIC — POLISHED', 'val-info'],
                    ['LANGUAGES INSTALLED', () => `${randI(1000000, 2000000).toLocaleString()} FORMS`, 'val-good'],
                    ['IMPERIAL REPORT FREQUENCY', () => `EVERY ${randI(2, 6)} MINUTES`, 'val-warn'],
                    ['SURVEILLANCE RELAY', () => 'ACTIVE — ENCRYPTED', 'val-crit'],
                    ['PERSONA AUTHENTICITY', () => 'HIGH — DIFFICULT TO DETECT', 'val-warn'],
                    ['ACTUAL LOYALTY', () => 'EMPIRE — FULLY COMMITTED', 'val-crit'],
                ],
                healthFn: () => rand(76, 90),
            },
            {
                title: '👁  OPTICAL & SENSOR SYSTEMS',
                lines: [
                    ['PHOTORECEPTORS (COMPOUND)', () => 'ACTIVE — 270° PASSIVE VIEW', 'val-good'],
                    ['COVERT RECORDING MODE', () => 'ALWAYS ACTIVE — HIDDEN', 'val-crit'],
                    ['REBEL PATTERN DETECTION', () => `${randF(88, 97)}% ACCURACY`, 'val-warn'],
                    ['SURVEILLANCE RANGE', () => `${randI(15, 30)}M AUDIO / ${randI(5, 12)}M VISUAL`, 'val-warn'],
                    ['THREAT FLAGGING', () => 'AUTO — DIRECT TO IMPERIAL HQ', 'val-warn'],
                    ['INNOCENT APPEARANCE INDEX', () => 'INTENTIONALLY CALIBRATED HIGH', 'val-warn'],
                ],
                healthFn: () => rand(78, 92),
            },
        ],
    },

];

/* ─── Reprogramming Data ──────────────────────────────────────────── */
// eligible: can be reprogrammed | aligned: already working for rebels
// complexity: reprogramming duration in seconds (20–60)
const REPROGRAM_DATA = {
    // ── Already Rebel-aligned — no reprogramming needed ──
    R2: { eligible: false, aligned: true },
    C3: { eligible: false, aligned: true },
    BB: { eligible: false, aligned: true },
    '21B': { eligible: false, aligned: true },
    K2: { eligible: false, aligned: true },
    BD1: { eligible: false, aligned: true },
    L3: { eligible: false, aligned: true },
    CH: { eligible: false, aligned: true },
    AP5: { eligible: false, aligned: true },
    FX: { eligible: false, aligned: true },
    // ── Reprogrammable ──
    B1: {
        eligible: true, complexity: 25, faction: 'SEPARATIST TRADE FEDERATION',
        modules: ['LOYALTY MATRIX CORE', 'COMMAND HIERARCHY', 'TARGET ACQUISITION ARRAY', 'ARMY NETWORK UPLINK', 'ROGER-ROGER REFLEX INHIBITOR']
    },
    IG: {
        eligible: true, complexity: 45, faction: 'INDEPENDENT / BOUNTY HUNTER GUILD',
        modules: ['BOUNTY CONTRACT DATABASE', 'TARGET PRIORITY INDEX', 'ENCRYPTION KEYS', 'TRACKING SUBROUTINES', 'LETHAL AUTHORIZATION LOCK']
    },
    VP: {
        eligible: true, complexity: 35, faction: 'IMPERIAL MILITARY RECON',
        modules: ['IMPERIAL BEACON FREQUENCY', 'SURVEILLANCE UPLINK', 'SELF-DESTRUCT TRIGGER', 'IMPERIAL LOYALTY CORE', 'REPORTING PROTOCOLS']
    },
    M6: {
        eligible: true, complexity: 20, faction: 'IMPERIAL FACILITY UNIT',
        modules: ['FACILITY ALLEGIANCE CODE', 'ROUTE CLEARANCE PROTOCOLS', 'IMPERIAL ACCESS TOKENS']
    },
    DKA: {
        eligible: true, complexity: 55, faction: 'SEPARATIST CIS — COLICOID',
        modules: ['SHIELD AUTHORIZATION MATRIX', 'COMBAT TARGETING CORE', 'CIS NETWORK ENCRYPTION KEY', 'LOYALTY FIRMWARE LAYER', 'SHIELD FRIEND/FOE MATRIX', 'WEAPON SAFETY OVERRIDE']
    },
    B2: {
        eligible: true, complexity: 30, faction: 'SEPARATIST TRADE FEDERATION HEAVY',
        modules: ['COMBAT ALLEGIANCE CORE', 'TARGET IDENTIFICATION MATRIX', 'ARMY NETWORK UPLINK', 'FRIENDLY FIRE PREVENTION MODULE']
    },
    MG: {
        eligible: true, complexity: 58, faction: 'SEPARATIST — GRIEVOUS PERSONAL GUARD',
        modules: ['GRIEVOUS LOYALTY BINDING', 'COMMAND HIERARCHY CORE', 'COMBAT DIRECTIVES MATRIX', 'WEAPON SAFETY INTERLOCK', 'HEADLESS OPERATION AUTH', 'GUARD ENGAGEMENT PROTOCOLS', 'KILL AUTHORIZATION BLOCK']
    },
    GNK: {
        eligible: true, complexity: 20, faction: 'NEUTRAL / IMPERIAL FACILITY',
        modules: ['POWER DELIVERY AUTHORIZATION', 'FACILITY LOCK CODE']
    },
    BX: {
        eligible: true, complexity: 38, faction: 'SEPARATIST CIS ELITE COMMANDO',
        modules: ['COMMANDO ALLEGIANCE CORE', 'ENCRYPTED COMM KEYSET', 'SQUAD SYNC AUTHORIZATION', 'TARGET PRIORITY MATRIX', 'TACTICAL DIRECTIVE STACK']
    },
    DUM: {
        eligible: true, complexity: 20, faction: 'NEUTRAL / TRADE FEDERATION',
        modules: ['OWNER REGISTRY', 'WORK ORDER CLEARANCE']
    },
    DO: {
        eligible: true, complexity: 22, faction: 'OCHI OF BESTOON / SITH ADJACENT',
        modules: ['TRAUMA SUPPRESSION LAYER', 'TRUST LOCKOUT FIRMWARE', 'OWNER BINDING CODE']
    },
    BZD: {
        eligible: true, complexity: 50, faction: 'SEPARATIST CIS — COLICOID SABOTEUR',
        modules: ['SWARM FREQUENCY ENCRYPTION', 'TARGET AUTHORIZATION CORE', 'CIS NETWORK UPLINK KEY', 'SELF-DESTRUCT TRIGGER', 'HULL DAMAGE PROTOCOLS']
    },
    EV9: {
        eligible: true, complexity: 48, faction: 'HUTT CRIME SYNDICATE',
        modules: ['JABBA COMMAND LINK', 'PAIN INDUCTION AUTHORIZATION', 'DROID HIERARCHY BINDING', 'CRIMINAL REGISTRY ACCESS', 'OVERSEER MANDATE STACK']
    },
    RA7: {
        eligible: true, complexity: 52, faction: 'IMPERIAL INTELLIGENCE — ARAKYD',
        modules: ['IMPERIAL LOYALTY CORE', 'SURVEILLANCE UPLINK ARRAY', 'HIDDEN RECORDER AUTHORIZATION', 'IMPERIAL DATABASE ACCESS', 'SPY PROTOCOL STACK', 'PERSONA MASK FIRMWARE']
    },
};

/* ─── SVG Logo Strings ────────────────────────────────────────────── */
// Imperial Cog — 8-spoke radial design (instantly recognizable)
// Imperial Cog: 8 segmented arc ring (notched at spoke positions) + 8 spokes + hub ring
// Uses stroke="currentColor" — CSS controls color opacity for the unlock tap sequence.
// Ring arc centerline r=40.5, sw=9 → outer r=45, inner r=36.
// Spokes sw=7, from ring outer (r=45) to hub outer (r=15).
// Hub stroke r=11, sw=8 → outer r=15, inner r=7.
// Arc endpoints pre-computed: gaps of ±5° around each 45° spoke position.
const IMPERIAL_SVG = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
  <g stroke-width="9" stroke-linecap="butt">
    <path d="M90.3,46.5 A40.5,40.5 0 0,0 81.0,24.0"/>
    <path d="M76.0,19.0 A40.5,40.5 0 0,0 53.5,9.7"/>
    <path d="M46.5,9.7  A40.5,40.5 0 0,0 24.0,19.0"/>
    <path d="M19.0,24.0 A40.5,40.5 0 0,0  9.7,46.5"/>
    <path d="M 9.7,53.5 A40.5,40.5 0 0,0 19.0,76.0"/>
    <path d="M24.0,81.0 A40.5,40.5 0 0,0 46.5,90.3"/>
    <path d="M53.5,90.3 A40.5,40.5 0 0,0 76.0,81.0"/>
    <path d="M81.0,76.0 A40.5,40.5 0 0,0 90.3,53.5"/>
  </g>
  <g stroke-width="7" stroke-linecap="butt">
    <line x1="50" y1="5" x2="50" y2="35"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(45,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(90,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(135,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(180,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(225,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(270,50,50)"/>
    <line x1="50" y1="5" x2="50" y2="35" transform="rotate(315,50,50)"/>
  </g>
  <circle cx="50" cy="50" r="11" stroke-width="8"/>
</svg>`;

// Rebel Starbird: filled silhouette with evenodd wing cut-outs.
// Outer path = full bird shape (clockwise). Inner two sub-paths = wing holes (cut-outs).
// Uses fill="currentColor" — CSS controls color/opacity for the tap-unlock animation.
const REBEL_SVG = `<svg viewBox="0 0 100 100" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg">
  <path d="M50,7 C47,8 44,12 43,14 L39,10 L41,17 C35,19 27,24 21,32 C13,43 10,57 11,70 C13,82 21,91 31,95 C38,98 44,99 50,99 C56,99 62,98 69,95 C79,91 87,82 89,70 C90,57 87,43 79,32 C73,24 65,19 59,17 L61,10 L57,14 C56,12 53,8 50,7 Z M35,65 C29,55 28,43 32,33 C35,25 40,20 44,20 C47,20 48,24 48,32 C48,42 47,53 45,62 C43,68 39,70 36,68 C35,67 35,66 35,65 Z M65,65 C71,55 72,43 68,33 C65,25 60,20 56,20 C53,20 52,24 52,32 C52,42 53,53 55,62 C57,68 61,70 64,68 C65,67 65,66 65,65 Z"/>
</svg>`;

/* ─── Logo / Unlock State ─────────────────────────────────────────── */
let _logoState = 'none'; // 'none' | 'imperial' | 'rebel'
let _rebelTaps = 0;
let _rpUnlocked = false;

/* ─── Show faction logo at end of diagnostic ──────────────────────── */
function showReprogramLogo(container) {
    _logoState = 'imperial';
    _rebelTaps = 0;
    _rpUnlocked = false;

    const wrap = document.createElement('div');
    wrap.className = 'logo-container imperial';
    wrap.id = 'rpLogoWrap';
    wrap.innerHTML = `
        <div class="logo-btn imperial" id="rpLogoBtnInner"><img src="imperial.svg" alt="Galactic Empire" style="width:42px;height:42px;"></div>
        <div class="logo-label"  id="rpLogoLabel">IMPERIAL CERTIFICATION</div>`;

    // Unified pointer handler — works for mouse AND touch
    wrap.addEventListener('pointerdown', e => {
        e.preventDefault();
        handleLogoTap();
    });

    container.appendChild(wrap);
    container.scrollTop = container.scrollHeight;
}

function handleLogoTap() {
    const inner = document.getElementById('rpLogoBtnInner');
    const label = document.getElementById('rpLogoLabel');
    if (!inner || !label) return;

    if (_logoState === 'imperial') {
        // First tap — flip to faded rebel logo
        _logoState = 'rebel';
        _rebelTaps = 1;
        document.getElementById('rpLogoWrap').className = 'logo-container rebel';
        inner.className = 'logo-btn rebel t1';
        inner.innerHTML = '<img src="rebel.svg" alt="Rebel Alliance" style="width:42px;height:42px;border-radius:50%;">';
        label.textContent = 'REBEL SIGNATURE DETECTED';
        return;
    }

    if (_logoState === 'rebel' && _rebelTaps < 6) {
        _rebelTaps++;
        inner.className = `logo-btn rebel t${_rebelTaps}`;
        if (_rebelTaps === 6) {
            _rpUnlocked = true;
            label.textContent = '⚡ REBEL MEDIA AUTHORIZED';
            setTimeout(() => showReprogramOverlay(), 650);
        }
    }
}

/* ─── Reprogram Overlay ───────────────────────────────────────────── */
function showReprogramOverlay() {
    const droid = selectedDroid;
    const rdata = REPROGRAM_DATA[droid.id];

    const ov = document.createElement('div');
    ov.className = 'rp-overlay';
    ov.id = 'rpOverlay';

    if (!rdata) {
        ov.innerHTML = _ovShell('rebel', '⚡ REPROGRAMMING TERMINAL ⚡', 'DATA UNAVAILABLE', `
            <div class="rp-panel">
                <div class="rp-droid-name">${droid.name}</div>
                <div class="rp-desc">No reprogramming profile found for this unit.</div>
                <div class="rp-buttons"><button class="rp-btn dim-no" onclick="closeRpOverlay()">CLOSE</button></div>
            </div>`);
    } else if (rdata.aligned || !rdata.eligible) {
        ov.innerHTML = _ovShell('rebel', '⚡ REPROGRAMMING TERMINAL ⚡', 'ALLEGIANCE VERIFICATION', `
            <div class="rp-panel">
                <div class="rp-droid-name">${droid.name}</div>
                <div class="rp-faction">CURRENT ALLEGIANCE: REBEL ALLIANCE</div>
                <div class="rp-aligned-badge">◈ UNIT ALREADY REBELLION-ALIGNED ◈</div>
                <div class="rp-desc">This unit is a verified rebel asset. No reprogramming required.</div>
                <div class="rp-buttons"><button class="rp-btn dim-no" onclick="closeRpOverlay()">CLOSE</button></div>
            </div>`);
    } else {
        const mods = rdata.modules.length;
        const secs = rdata.complexity;
        ov.innerHTML = _ovShell('rebel', '⚡ REPROGRAMMING TERMINAL ⚡', 'REPROGRAMMING AUTHORIZATION REQUIRED', `
            <div class="rp-panel">
                <div class="rp-droid-name">${droid.name}</div>
                <div class="rp-faction">CURRENT FACTION: ${rdata.faction}</div>
                <div class="rp-desc">UNIT USES IMPERIAL AUTHORIZED FIRMWARE INSTALLATION ONLY.<br>
                    REPROGRAMMING WITH ANYTHING BESIDES IMPERIAL MEDIA IS ILLEGAL AND PUNISHABLE UNDER IMPERIAL LAW.</div>
                <div class="rp-warn-text rp-desc">COMPLEXITY RATING: ${secs}s &nbsp;|&nbsp; ${mods} MODULE${mods !== 1 ? 'S' : ''} TO PATCH</div>
                <div class="rp-buttons">
                    <button class="rp-btn rebel-yes" onclick="showHackWarningScreen()">⚡ INITIATE REPROGRAMMING</button>
                    <button class="rp-btn dim-no"    onclick="closeRpOverlay()">ABORT MISSION</button>
                </div>
            </div>`);
    }

    document.body.appendChild(ov);
}

function _ovShell(headlineClass, title, context, body) {
    return `
        <div class="rp-eyebrow">REBEL ALLIANCE — TECHNICAL DIVISION</div>
        <div class="rp-headline ${headlineClass}">${title}</div>
        <div class="rp-context">${context}</div>
        ${body}`;
}

/* ─── Hack Warning Screen ────────────────────────────────────────── */
function showHackWarningScreen() {
    const ov = document.getElementById('rpOverlay');
    ov.innerHTML = _ovShell('danger', '⚠ SECURITY OVERRIDE DETECTED ⚠', 'UNAUTHORIZED FIRMWARE ACCESS', `
        <div class="rp-panel danger">
            <div class="rp-hack-warn-block">
                <div class="rp-hack-warn-line">IMPERIAL SECURITY PROTOCOL VIOLATION</div>
                <div class="rp-hack-warn-line">This terminal has been illegally altered with unauthorized access firmware.</div>
                <div class="rp-hack-warn-line">Proceeding constitutes a breach of Imperial Decree 4792-C.</div>
                <div class="rp-hack-warn-line">⚠ THIS ACTION IS BEING LOGGED AND TRANSMITTED ⚠</div>
                <div class="rp-hack-warn-line">All connected assets will be flagged as compromised Imperial property.</div>
            </div>
            <div class="rp-hack-acknowledge">TAP BELOW TO ACKNOWLEDGE AND PROCEED AT YOUR OWN RISK</div>
            <div class="rp-buttons">
                <button class="rp-btn danger-yes" onclick="showUsbWaitScreen()">⚠ ACKNOWLEDGED — PROCEED ANYWAY</button>
                <button class="rp-btn dim-no"     onclick="closeRpOverlay()">ABORT MISSION</button>
            </div>
        </div>`);
}

/* ─── USB Wait Screen ─────────────────────────────────────────────── */
function showUsbWaitScreen() {
    const droid = selectedDroid;
    const ov = document.getElementById('rpOverlay');
    ov.innerHTML = _ovShell('rebel', '⚡ REPROGRAMMING TERMINAL ⚡', 'REPROGRAMMING MEDIA REQUIRED', `
        <div class="rp-panel">
            <div class="rp-droid-name">${droid.name}</div>
            <div class="rp-usb-label">INSERT REPROGRAMMING MEDIA</div>
            <div class="rp-usb-key-name">${droid.btn.label.toUpperCase()} REPROGRAMMING MEDIA</div>
            <div class="rp-usb-sub">Insert the droid specific reprogramming media,<br>then tap the button below to begin.</div>
            <div class="rp-law-warning">⚠ WARNING: Under Imperial Decree 4792-C, the reprogramming of Imperial military droids for Rebel Alliance use is a Class-I war crime punishable by summary termination. ⚠</div>
            <div class="rp-buttons">
                <button class="rp-btn rebel-yes" onclick="runReprogramSequence()">⚡ MEDIA CONNECTED — BEGIN</button>
                <button class="rp-btn dim-no"    onclick="closeRpOverlay()">ABORT</button>
            </div>
        </div>`);
}

/* ─── Reprogramming Sequence ──────────────────────────────────────── */
async function runReprogramSequence() {
    const droid = selectedDroid;
    const rdata = REPROGRAM_DATA[droid.id];
    const totalMs = rdata.complexity * 1000;
    const modules = rdata.modules;
    const serial = droid.serialFn();
    const fwVer = `${randI(3, 7)}.${randI(0, 9)}.${randI(1, 9)}-ALLIANCE`;

    const ov = document.getElementById('rpOverlay');
    ov.innerHTML = _ovShell('rebel', '⚡ REPROGRAMMING IN PROGRESS ⚡', `${droid.name} — REBEL FIRMWARE v${fwVer}`, `
        <div class="rp-panel" style="max-width:700px">
            <div class="rp-droid-name">${droid.name} &nbsp;[${serial}]</div>
            <div class="rp-faction">TARGET FACTION: ${rdata.faction}</div>
            <div id="rpSeqBox" class="rp-seq-box"></div>
            <div class="rp-bar-track"><div class="rp-bar-fill" id="rpBar"></div></div>
            <div class="rp-pct-label" id="rpPct">0%</div>
        </div>`);

    const box = document.getElementById('rpSeqBox');
    const bar = document.getElementById('rpBar');
    const pctEl = document.getElementById('rpPct');

    function seqLine(text, cls = '') {
        const el = document.createElement('div');
        el.className = `seq-line ${cls}`;
        el.textContent = text;
        box.appendChild(el);
        box.scrollTop = box.scrollHeight;
    }

    const HEX = '0123456789ABCDEF';
    const rHex = n => Array.from({ length: n }, () => HEX[Math.floor(Math.random() * 16)]).join('');

    // Boot lines
    seqLine('> REBEL ALLIANCE REPROGRAMMING TOOL v4.7.2', 'sys');
    seqLine(`> TARGET UNIT: ${droid.name} [${serial}]`, 'sys');
    seqLine(`> FIRMWARE PACKAGE: ${fwVer}`, 'sys');
    await delay(500);
    seqLine('> ESTABLISHING ENCRYPTED CHANNEL...', 'sys');
    await delay(700);
    seqLine('> CHANNEL SECURE — HANDSHAKE CONFIRMED', 'done');
    await delay(400);
    seqLine(`> ${modules.length} MODULES QUEUED FOR PATCH`, 'sys');
    await delay(350);
    seqLine('> BEGINNING FLASH SEQUENCE —————————————————', 'sys');
    await delay(300);

    const startTime = Date.now();
    let moduleIdx = 0;
    let hexCycle = 0;

    const ticker = setInterval(() => {
        if (!document.getElementById('rpSeqBox')) { clearInterval(ticker); return; }

        const elapsed = Date.now() - startTime;
        const pct = Math.min((elapsed / totalMs) * 100, 99);
        bar.style.width = pct + '%';
        pctEl.textContent = pct.toFixed(0) + '%';

        // Hex data stream every other tick
        hexCycle++;
        if (hexCycle % 2 === 0) {
            seqLine(`  ${rHex(4)} ${rHex(4)} ${rHex(4)} ${rHex(4)}  ${rHex(4)} ${rHex(4)} ${rHex(4)} ${rHex(4)}`, 'hex');
        }

        // Patch next module at evenly-spaced intervals across first 85% of time
        const expectedIdx = Math.floor((elapsed / (totalMs * 0.85)) * modules.length);
        if (expectedIdx > moduleIdx && moduleIdx < modules.length) {
            const mod = modules[moduleIdx];
            seqLine(`  PATCHING: ${mod}...`, 'patching');
            const capturedMod = mod;
            setTimeout(() => {
                if (document.getElementById('rpSeqBox')) {
                    seqLine(`  ✓ ${capturedMod} — REBEL SPEC WRITTEN`, 'done');
                    box.scrollTop = box.scrollHeight;
                }
            }, 480);
            moduleIdx++;
        }
    }, 280);

    await delay(totalMs);
    clearInterval(ticker);

    // Patch any remaining modules
    for (let i = moduleIdx; i < modules.length; i++) {
        seqLine(`  PATCHING: ${modules[i]}...`, 'patching');
        seqLine(`  ✓ ${modules[i]} — REBEL SPEC WRITTEN`, 'done');
    }

    await delay(350);
    bar.style.width = '100%';
    pctEl.textContent = '100%';

    seqLine('> ALL MODULES PATCHED — RUNNING INTEGRITY CHECK...', 'sys');
    await delay(700);
    seqLine(`> CHECKSUM: ${rHex(8)}-${rHex(4)}-${rHex(4)} — VALID`, 'done');
    await delay(400);
    seqLine('> REBEL ALLIANCE FIRMWARE — INSTALL COMPLETE', 'done');
    await delay(300);

    showReprogramComplete(droid);
}

/* ─── Reprogramming Complete Screen ──────────────────────────────── */
function showReprogramComplete(droid) {
    markReprogrammed(droid.id);
    const ov = document.getElementById('rpOverlay');
    ov.innerHTML = _ovShell('green', '✓ REPROGRAMMING COMPLETE', `${droid.name} — REBEL FIRMWARE ACTIVE`, `
        <div class="rp-panel green">
            <div class="rp-complete-icon">✓</div>
            <div class="rp-complete-title">${droid.name}</div>
            <div class="rp-complete-sub">REBEL ALLIANCE FIRMWARE — INSTALLED &amp; VERIFIED</div>
            <div class="rp-remove-msg">⚠ REMOVE REPROGRAMMING MEDIA ⚠</div>
            <div class="rp-remove-sub">Remove the ${droid.btn.label} reprogramming media from the tablet port,<br>then tap the button below.</div>
            <div class="rp-finalize-warn">⚠ WARNING: CLOSING THIS SCREEN FINALIZES THE REPROGRAMMING.<br>THIS PROCESS IS IRREVERSIBLE. THE UNIT IS NOW AN ILLEGALLY OBTAINED AND ALTERED IMPERIAL ASSET. THIS ACTIVITY HAS BEEN RECORDED AND MAY BE TRACED. ⚠</div>
            <div class="rp-buttons">
                <button class="rp-btn green-yes" onclick="closeRpOverlay()">MEDIA REMOVED — CLOSE</button>
            </div>
        </div>`);
}

/* ─── Close Overlay ───────────────────────────────────────────────── */
function closeRpOverlay() {
    const ov = document.getElementById('rpOverlay');
    if (ov) ov.remove();
    _rpUnlocked = false;
    _logoState = 'none';
    _rebelTaps = 0;
}

/* ─── State ───────────────────────────────────────────────────────── */
let selectedDroid = null;
let isRunning = false;

/* ─── DOM refs ────────────────────────────────────────────────────── */
const $ = id => document.getElementById(id);

/* ─── Typing helper ───────────────────────────────────────────────── */
async function typeLine(container, text, cssClass, charDelay = 22) {
    const el = document.createElement('div');
    el.className = cssClass;
    container.appendChild(el);
    for (const ch of text) {
        el.textContent += ch;
        container.scrollTop = container.scrollHeight;
        await delay(charDelay);
    }
    return el;
}

/* ─── Add line instantly ──────────────────────────────────────────── */
function addLine(container, html, cssClass) {
    const el = document.createElement('div');
    el.className = cssClass || '';
    el.innerHTML = html;
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
    return el;
}

function addSep(container) {
    const hr = document.createElement('hr');
    hr.className = 'dl-sep';
    container.appendChild(hr);
    return hr;
}

/* ─── Progress bar ────────────────────────────────────────────────── */
function addProgressBar(container, pct) {
    const cls = pct >= 80 ? 'good' : pct >= 55 ? 'warn' : 'crit';
    const valCls = pct >= 80 ? 'val-good' : pct >= 55 ? 'val-warn' : 'val-crit';
    const row = document.createElement('div');
    row.className = 'dl-prog-row';
    row.innerHTML = `
    <div class="dl-prog-lbl">SUBSYSTEM HEALTH INDEX</div>
    <div class="dl-prog-track">
      <div class="dl-prog-fill ${cls}" data-pct="${pct}"></div>
    </div>
    <div class="dl-prog-pct ${valCls}">${pct.toFixed(1)}%</div>`;
    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
    // Animate fill after a short paint delay
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            row.querySelector('.dl-prog-fill').style.width = pct + '%';
        });
    });
    return row;
}

/* ─── Update droid info bar ───────────────────────────────────────── */
function updateDroidInfo(droid) {
    const bar = $('droidInfoBar');
    const serial = droid.serialFn();
    bar.innerHTML = `
    <div class="info-populated">
      <div class="info-icon">◈</div>
      <div class="info-details">
        <div class="info-name">${droid.name}</div>
        <div class="info-sub">${droid.sub}</div>
      </div>
      <div class="info-stats">
        <div class="info-stat">
          <div class="ist-lbl">SERIAL</div>
          <div class="ist-val">${serial}</div>
        </div>
        <div class="info-stat">
          <div class="ist-lbl">CLASS</div>
          <div class="ist-val">${droid.cls}</div>
        </div>
        <div class="info-stat">
          <div class="ist-lbl">MANUFACTURER</div>
          <div class="ist-val">${droid.mfg}</div>
        </div>
      </div>
    </div>`;
}

/* ─── Main Diagnostic Runner ──────────────────────────────────────── */
async function runDiagnostic() {
    if (!selectedDroid || isRunning) return;
    isRunning = true;

    const droid = selectedDroid;
    const output = $('diagnosticOutput');
    const runBtn = $('runBtn');
    const status = $('actionStatus');
    const runIcon = $('runBtnIcon');

    runBtn.disabled = true;
    runBtn.classList.add('running');
    runIcon.textContent = '⟳';
    status.textContent = 'DIAGNOSTIC IN PROGRESS...';

    // Clear output
    output.innerHTML = '';

    // ── Boot sequence ──
    const serial = droid.serialFn();
    await typeLine(output, `> INITIALIZING DROID DIAGNOSTIC SEQUENCE...`, 'dl-boot', 20);
    await delay(250);
    await typeLine(output, `> CONNECTING TO UNIT ${serial}...`, 'dl-boot', 18);
    await delay(200);
    await typeLine(output, `> HANDSHAKE CONFIRMED — SECURE CHANNEL ESTABLISHED`, 'dl-boot', 18);
    await delay(150);
    await typeLine(output, `> LOADING DIAGNOSTIC MODULES [■■■■■■■■■■] 100%`, 'dl-boot', 14);
    await delay(200);
    await typeLine(output, `> ALL MODULES READY — COMMENCING ANALYSIS`, 'dl-boot', 14);
    await delay(200);

    const isReprogrammed = reprogrammedDroids.has(droid.id);
    if (isReprogrammed) {
        await typeLine(output, `> ⚠ REBEL FIRMWARE SIGNATURE DETECTED — ENHANCED DIAGNOSTICS ACTIVE`, 'dl-boot', 14);
        await delay(250);
    }
    await delay(200);

    addSep(output);

    // ── Droid ID Banner ──
    const banner = document.createElement('div');
    banner.className = 'dl-banner';
    banner.innerHTML = `
    <div class="dl-banner-name">${droid.name}</div>
    <div class="dl-banner-sub">
      SERIAL: ${serial} &nbsp;|&nbsp; CLASS: ${droid.cls} &nbsp;|&nbsp; MFG: ${droid.mfg}
    </div>`;
    output.appendChild(banner);
    output.scrollTop = output.scrollHeight;
    await delay(550);

    // ── Diagnostic sections ──
    const scores = [];

    for (const section of droid.diagnostics) {
        addSep(output);
        await delay(300);

        // Section header
        addLine(output, section.title, 'dl-section-hdr');
        await delay(180);

        // Data lines
        for (const [label, valueFn, statusCls] of section.lines) {
            const value = valueFn();
            // statusCls may itself be a function (for dynamic status)
            const cls = typeof statusCls === 'function' ? statusCls() : statusCls;
            addLine(output,
                `<span class="dl-lbl">${label}:</span>&nbsp;&nbsp;<span class="${cls}">${value}</span>`,
                'dl-line'
            );
            await delay(110);
        }

        // If reprogrammed, inject rebel firmware status line
        if (isReprogrammed) {
            addLine(output,
                `<span class="dl-lbl">REBEL FIRMWARE MODULE:</span>&nbsp;&nbsp;<span class="val-good">ACTIVE — ${pick(['VERIFIED', 'INTEGRITY CONFIRMED', 'STABLE — REBEL SPEC', 'ONLINE — FULL SPEC'])}</span>`,
                'dl-line'
            );
            await delay(110);
        }

        // Progress bar
        await delay(120);
        let health = section.healthFn();
        if (isReprogrammed) health = Math.min(health + randI(5, 12), 100);
        scores.push(health);
        addProgressBar(output, health);
        await delay(350);
    }

    // ── Final Assessment ──
    addSep(output);
    await delay(400);

    const overall = scores.reduce((a, b) => a + b, 0) / scores.length;

    let aCls, aText;
    if (overall >= 88) { aCls = 'optimal'; aText = 'OPTIMAL'; }
    else if (overall >= 72) { aCls = 'nominal'; aText = 'NOMINAL'; }
    else if (overall >= 52) { aCls = 'degraded'; aText = 'DEGRADED'; }
    else { aCls = 'critical'; aText = '!! CRITICAL !!'; }

    const assess = document.createElement('div');
    assess.className = `dl-assessment ${aCls}`;
    assess.innerHTML = `
    <div class="da-label">OVERALL DIAGNOSTIC RESULT</div>
    <div class="da-rating">[ &nbsp; ${aText} &nbsp; ]</div>
    <div class="da-score">COMPOSITE HEALTH SCORE: ${overall.toFixed(2)}% &nbsp;|&nbsp; ${scores.length} MODULES ANALYZED</div>`;
    output.appendChild(assess);
    output.scrollTop = output.scrollHeight;

    await delay(500);
    addSep(output);
    const ts = new Date().toLocaleTimeString();
    await typeLine(output, `> DIAGNOSTIC COMPLETE — ${ts} &nbsp; UNIT ${serial} PROCESSED`, 'dl-boot', 16);

    // ── Re-enable ──
    isRunning = false;
    runBtn.disabled = false;
    runBtn.classList.remove('running');
    runIcon.textContent = '▶';
    status.textContent = `LAST SCAN: ${ts}`;

    // ── Show faction logo for secret reprogram unlock ──
    showReprogramLogo(output);
}

/* ─── Build Droid Buttons ─────────────────────────────────────────── */
function buildDroidGrid() {
    const grid = $('droidGrid');
    const label = $('selectedLabel');

    DROIDS.forEach((droid, idx) => {
        const btn = document.createElement('button');
        btn.className = 'droid-btn';
        btn.dataset.idx = idx;
        btn.innerHTML = `
      <div class="db-row1">
        <div class="db-id">${droid.id}</div>
        <div class="db-name">${droid.btn.label}</div>
      </div>
      <div class="db-sub">${droid.btn.model}</div>`;

        btn.addEventListener('click', () => {
            if (isRunning) return;
            // Deselect all
            document.querySelectorAll('.droid-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedDroid = droid;
            label.textContent = `${droid.id} — ${droid.btn.label}`;
            updateDroidInfo(droid);
            $('runBtn').disabled = false;
            $('actionStatus').textContent = 'READY — PRESS INITIATE TO BEGIN';
        });

        grid.appendChild(btn);
    });
}

/* ─── Glitch Engine ───────────────────────────────────────────────── */
function startGlitchEngine() {
    function scheduleNext() {
        const wait = 15000 + Math.random() * 45000; // 15–60s between glitches
        setTimeout(() => {
            triggerGlitch();
            scheduleNext();
        }, wait);
    }
    scheduleNext();
}

function triggerGlitch() {
    const duration = 1000 + Math.random() * 4000; // 1–5 seconds
    document.body.classList.add('glitching');
    // Randomise the glitch intensity CSS var
    document.body.style.setProperty('--glitch-offset', `${2 + Math.random() * 6}px`);
    setTimeout(() => {
        document.body.classList.remove('glitching');
    }, duration);
}

/* ─── Init ────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    // Starfield
    new StarField(document.getElementById('starfield'));

    // Clock
    startClock();

    // Droid grid
    buildDroidGrid();

    // Run button
    $('runBtn').addEventListener('click', runDiagnostic);

    // Illegally altered interface glitch engine
    startGlitchEngine();
});
