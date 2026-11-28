import {useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

/* ------------------------------------------------------------------ */
/* Static data                                                         */
/* ------------------------------------------------------------------ */

const INSTALL_CMD = 'git clone https://github.com/Ladbaby/PyOmniTS.git';

const STATS = [
  {value: 'Any × Any', label: 'Model × Dataset × Loss'},
  {value: '3 Tasks', label: 'Forecast · Impute · Classify'},
  {value: 'Multi-GPU', label: 'Parallel training'},
  {value: 'Auto', label: 'OOM-safe batch size'},
];

/* ------------------------------------------------------------------ */
/* Inline SVG icons (no icon library, no extra requests)               */
/* ------------------------------------------------------------------ */

function Icon({path}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const FEATURES = [
  {
    title: 'Extensibility',
    icon: 'M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v6H4zM14 15h6v6h-6z',
    description:
      'Adapt your model or dataset once, then train almost any combination of model × dataset × loss function.',
  },
  {
    title: 'Maintainability',
    icon: 'M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7z',
    description:
      'Adding a new model, dataset, or loss never breaks the training code of existing ones.',
  },
  {
    title: 'Efficiency',
    icon: 'M13 2 4 14h6l-1 8 9-12h-6l1-8z',
    description:
      'Multi-GPU parallel training, automatic batch-size reduction against CUDA OOM, and built-in logging.',
  },
  {
    title: 'Beyond Forecasting',
    icon: 'M4 19V9M9 19V5M14 19v-8M19 19V7M2 21h20',
    description:
      'One framework for forecasting, imputation, and classification — switch tasks with a single setting, on regular or irregular series.',
  },
  {
    title: 'Irregular Time Series',
    icon: 'M3 17l4-6 3 3 4-8 3 5 4-3M3 21h18',
    description:
      'First-class support for irregular sampling — Human Activity and MIMIC-III are downloaded and preprocessed automatically.',
  },
  {
    title: 'Reproducible Experiments',
    icon: 'M9 3h6M10 3v5l-5 9a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 17l-5-9V3M7.5 14h9',
    description:
      'Run N iterations for mean/std metrics, with structured JSON result saving and early stopping out of the box.',
  },
];

const STEPS = [
  {
    title: 'Clone & install',
    description: 'Python 3.10–3.12, one requirements file. Works with pip or uv for fast, locked installs.',
    to: '/docs/tutorial/get_started',
    link: 'Setup guide →',
  },
  {
    title: 'Pick a combination',
    description: 'Choose any model, dataset, and loss. Naming conventions wire them together automatically.',
    to: '/docs/forecasting/API',
    link: 'API contract →',
  },
  {
    title: 'Launch & analyze',
    description: 'Run a script, watch the logger, and collect structured results with mean/std over iterations.',
    to: '/docs/tutorial/change_experiment_settings',
    link: 'Experiment settings →',
  },
];

/* ------------------------------------------------------------------ */
/* Hero charts: three static SVG panels (forecast / impute / classify) */
/* that draw themselves once via CSS — no JS animation.                */
/* ------------------------------------------------------------------ */

function HeroCharts() {
  return (
    <div className={styles.chartWrap}>
      <div className={styles.chartTrio}>
        {/* ---- forecasting ---- */}
        <div className={styles.chartPanel}>
          <svg className={styles.chart} viewBox="0 0 360 190" role="img"
            aria-label="Forecasting: observed series continues into a predicted window">
            <path className={styles.seriesBand}
              d="M210 120 L250 104 L290 118 L330 96 L340 100 L340 140 L330 132 L290 152 L250 138 L210 120 Z" />
            <path className={styles.seriesHistory}
              d="M12 150 L36 132 L60 140 L84 110 L108 122 L132 96 L156 110 L180 92 L210 120" />
            <path className={styles.seriesForecast}
              d="M210 120 L250 122 L290 136 L330 114 L340 118" />
            <line className={styles.nowLine} x1="210" y1="34" x2="210" y2="168" />
            <circle className={styles.nowDot} cx="210" cy="120" r="4" />
            <text className={styles.chartLabel} x="12" y="24">observed</text>
            <text className={styles.chartLabelAmber} x="222" y="24">forecast</text>
          </svg>
          <span className={styles.panelCaption}>Forecasting</span>
        </div>

        {/* ---- imputation ---- */}
        <div className={styles.chartPanel}>
          <svg className={styles.chart} viewBox="0 0 360 190" role="img"
            aria-label="Imputation: missing observations are reconstructed from context">
            <rect className={styles.gapRegion} x="132" y="34" width="96" height="134" rx="6" />
            <path className={styles.seriesHistory}
              d="M12 140 L36 120 L60 130 L84 104 L108 116 L132 100" />
            <path className={styles.seriesHistoryLate}
              d="M228 112 L252 96 L276 110 L300 90 L324 104 L340 96" />
            <path className={styles.seriesImputed}
              d="M132 100 L156 112 L180 96 L204 108 L228 112" />
            <circle className={styles.imputedDot} cx="156" cy="112" r="3.5" />
            <circle className={styles.imputedDot} cx="180" cy="96" r="3.5" />
            <circle className={styles.imputedDot} cx="204" cy="108" r="3.5" />
            <text className={styles.chartLabel} x="12" y="24">observed</text>
            <text className={styles.chartLabelCyan} x="138" y="24">missing → filled</text>
          </svg>
          <span className={styles.panelCaption}>Imputation</span>
        </div>

        {/* ---- classification ---- */}
        <div className={styles.chartPanel}>
          <svg className={styles.chart} viewBox="0 0 360 190" role="img"
            aria-label="Classification: each time-series window receives a class label">
            <rect className={styles.classRegionA} x="12" y="34" width="100" height="134" rx="6" />
            <rect className={styles.classRegionB} x="124" y="34" width="110" height="134" rx="6" />
            <rect className={styles.classRegionC} x="246" y="34" width="102" height="134" rx="6" />
            <path className={styles.seriesHistory}
              d="M16 140 L40 126 L64 134 L88 120 L108 128" />
            <path className={styles.seriesHistoryLate}
              d="M128 90 L152 62 L176 96 L200 58 L228 92" />
            <path className={styles.seriesHistoryLatest}
              d="M250 130 L274 128 L298 132 L322 127 L344 130" />
            <text className={styles.chartLabel} x="12" y="24">window → label</text>
            <text className={styles.classTagA} x="52" y="160">A</text>
            <text className={styles.classTagB} x="172" y="160">B</text>
            <text className={styles.classTagC} x="290" y="160">C</text>
          </svg>
          <span className={styles.panelCaption}>Classification</span>
        </div>
      </div>
      <div className={styles.chartFade} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Install command with copy button                                    */
/* ------------------------------------------------------------------ */

function InstallCommand() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(INSTALL_CMD).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      },
      () => {},
    );
  };
  return (
    <div className={styles.install}>
      <span className={styles.installPrompt}>$</span>
      <code>{INSTALL_CMD}</code>
      <button type="button" className={styles.installCopy} onClick={copy}
        aria-label="Copy install command">
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Hero() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className={styles.glowA} aria-hidden="true" />
      <div className={styles.glowB} aria-hidden="true" />
      <div className={styles.glowC} aria-hidden="true" />
      <div className={styles.heroGrid} />
      <div className={`container ${styles.heroInner}`}>
        <img className={styles.logo} src={useBaseUrl('/img/logo.png')} alt="PyOmniTS logo" />
        <div>
          <span className={styles.badge}>
            <span className={styles.badgeDot} />
            Researcher-friendly · Forecasting / Imputation / Classification
          </span>
        </div>
        <Heading as="h1" className={styles.heroTitle}>{siteConfig.title}</Heading>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <p className={styles.heroMotto}>Train Any Model on Any Dataset.</p>
        <div className={styles.heroCtas}>
          <Link className={styles.ctaPrimary} to="/docs/intro">🚀 Get Started</Link>
          <Link className={styles.ctaGhost} to="https://github.com/Ladbaby/PyOmniTS">
            ★ Star on GitHub
          </Link>
          <Link className={styles.ctaGhost} to="/blog">📰 Our Work</Link>
        </div>
        <InstallCommand />
      </div>
      <HeroCharts />
    </header>
  );
}

function Stats() {
  return (
    <section className={styles.stats}>
      <div className="container">
        <div className={styles.statsRow}>
          {STATS.map((s) => (
            <div key={s.label}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className={styles.sectionAlt}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.sectionKicker}>Why PyOmniTS</span>
          <Heading as="h2" className={styles.sectionTitle}>
            Built for researchers, not framework archaeology
          </Heading>
          <p className={styles.sectionSub}>
            Spend your time on ideas. PyOmniTS handles the plumbing between models,
            datasets, and training loops.
          </p>
        </div>
        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <span className={styles.featureIcon}><Icon path={f.icon} /></span>
              <Heading as="h3" className={styles.featureTitle}>{f.title}</Heading>
              <p className={styles.featureDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Puzzle diagram: Datasets × Models × Loss Functions, drawn as inline SVG */
/* ------------------------------------------------------------------ */

/* One reusable jigsaw-piece path (knobs on top & right, sockets left & bottom).
   Rendered once in <defs>, instanced with <use> — 8 pieces, 1 path definition. */
const PUZZLE_PATH =
  'M10 10 H38 C38 4 34 2 34 -4 C34 -12 42 -16 50 -16 ' +
  'C58 -16 66 -12 66 -4 C66 2 62 4 62 10 H90 V38 ' +
  'C96 38 98 34 104 34 C112 34 116 42 116 50 C116 58 112 66 104 66 ' +
  'C98 66 96 62 90 62 V90 H62 C62 84 66 82 66 76 C66 68 58 64 50 64 ' +
  'C42 64 34 68 34 76 C34 82 38 84 38 90 H10 V62 ' +
  'C4 62 2 66 -4 66 C-12 66 -16 58 -16 50 C-16 42 -12 34 -4 34 ' +
  'C2 34 4 38 10 38 Z';

/* Outer wrapper carries the SVG placement transform; the inner group carries
   the CSS entrance animation, so the two transforms never overwrite each other. */
function Puzzle({x, y, color, lines, delay}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={styles[`puzzle_${color}`]} style={{animationDelay: `${delay}s`}}>
        <use href="#pz" className={styles.puzzleShadow} transform="translate(3.5 4.5)" />
        <use href="#pz" className={styles.puzzleBody} />
        {lines.map((line, i) => (
          <text key={line} className={styles.puzzleText} x="50"
            y={lines.length === 1 ? 55 : 43 + i * 17}>
            {line}
          </text>
        ))}
      </g>
    </g>
  );
}

function Ellipsis({x, y, color}) {
  return (
    <g className={styles[`dots_${color}`]}>
      {[0, 13, 26].map((dx) => (
        <circle key={dx} cx={x + dx} cy={y} r="4.5" />
      ))}
    </g>
  );
}

function PuzzleDiagram() {
  return (
    <div className={styles.diagramCard}>
      <svg className={styles.diagram} viewBox="0 0 800 360" role="img"
        aria-label="Datasets, models, and loss functions are interchangeable puzzle pieces: any dataset combines with any model and any loss function">
        <defs>
          <path id="pz" d={PUZZLE_PATH} />
        </defs>

        {/* dashed group boxes */}
        <rect className={styles.diagramBox} x="14" y="54" width="200" height="292" rx="12" />
        <rect className={styles.diagramBox} x="252" y="54" width="296" height="292" rx="12" />
        <rect className={styles.diagramBox} x="586" y="54" width="200" height="292" rx="12" />

        {/* group titles */}
        <text className={styles.diagramTitleBlue} x="114" y="36">Datasets</text>
        <text className={styles.diagramTitleGreen} x="400" y="36">Models</text>
        <text className={styles.diagramTitleOrange} x="686" y="36">Loss Functions</text>

        {/* multiplication signs */}
        <text className={styles.diagramTimes} x="233" y="40">×</text>
        <text className={styles.diagramTimes} x="567" y="40">×</text>

        {/* datasets */}
        <Puzzle x={59} y={80} color="blue" lines={['Regular']} delay={0.1} />
        <Puzzle x={44} y={214} color="blue" lines={['Irregular']} delay={0.25} />
        <Ellipsis x={176} y={268} color="blue" />

        {/* models */}
        <Puzzle x={272} y={80} color="green" lines={['Regular']} delay={0.4} />
        <Puzzle x={410} y={80} color="green" lines={['Pretrained']} delay={0.55} />
        <Puzzle x={272} y={214} color="green" lines={['Irregular']} delay={0.7} />
        <Puzzle x={410} y={214} color="green" lines={['Traffic']} delay={0.85} />
        <Ellipsis x={387} y={202} color="green" />

        {/* loss functions */}
        <Puzzle x={600} y={80} color="orange" lines={['MSE']} delay={1.0} />
        <Ellipsis x={732} y={134} color="orange" />
        <Puzzle x={586} y={214} color="orange" lines={['Cross', 'Entropy']} delay={1.15} />
        <Puzzle x={680} y={214} color="orange" lines={['MAE']} delay={1.3} />
      </svg>
      <div className={styles.comboEquation}>
        python main.py --model_name … --dataset_name … --loss …
      </div>
    </div>
  );
}

function Combinatorics() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.sectionKicker}>The core idea</span>
          <Heading as="h2" className={styles.sectionTitle}>
            One API contract, every combination
          </Heading>
        </div>
        <PuzzleDiagram />
        <div className={styles.comboText}>
          <p>
            Models and datasets speak the same tensor vocabulary: <code>x</code>,{' '}
            <code>x_mark</code>, <code>y</code>, <code>y_mask</code>… Matching names
            flow into the model's <code>forward()</code>; everything else is safely
            absorbed by <code>**kwargs</code>.
          </p>
          <p>
            Missing inputs fall back to sensible defaults inside the model's adaptor,
            so <strong>any model trains on any dataset without errors</strong> —
            regular or irregular, across forecasting, imputation, and classification.
          </p>
          <Link className={styles.stepLink} to="/docs/forecasting/API">
            Read the API definition →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Terminal() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.sectionKicker}>From zero to training</span>
          <Heading as="h2" className={styles.sectionTitle}>
            Experiments are just shell scripts
          </Heading>
          <p className={styles.sectionSub}>
            File and folder names select the model and dataset automatically.
            Everything else is a flag.
          </p>
        </div>
        <div className={styles.terminal}>
          <div className={styles.terminalBar}>
            <span className={styles.terminalDot} style={{background: '#ff5f57'}} />
            <span className={styles.terminalDot} style={{background: '#febc2e'}} />
            <span className={styles.terminalDot} style={{background: '#28c840'}} />
            <span className={styles.terminalTitle}>scripts/mTAN/HumanActivity.sh</span>
          </div>
          <pre className={styles.terminalBody}>
            <code>
              <span className={styles.tComment}># dataset auto-downloaded & preprocessed on first run</span>{'\n'}
              <span className={styles.tPrompt}>$ </span>bash scripts/mTAN/HumanActivity.sh{'\n'}
              <span className={styles.tPrompt}>$ </span>python main.py <span className={styles.tFlag}>--model_name</span> mTAN <span className={styles.tFlag}>--dataset_name</span> HumanActivity \{'\n'}
              {'      '}<span className={styles.tFlag}>--loss</span> ModelProvidedLoss <span className={styles.tFlag}>--seq_len</span> 3000 <span className={styles.tFlag}>--pred_len</span> 300 \{'\n'}
              {'      '}<span className={styles.tFlag}>--itr</span> 5 <span className={styles.tFlag}>--batch_size</span> 32 <span className={styles.tFlag}>--learning_rate</span> 1e-3{'\n'}
              <span className={styles.tOk}>✓ multi-GPU ready · ✓ auto OOM recovery · ✓ results → JSON</span>{'\n'}
              <span className={styles.tPrompt}>$ </span><span className={styles.terminalCaret} />
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className={styles.sectionAlt}>
      <div className="container">
        <div className={styles.sectionHead}>
          <span className={styles.sectionKicker}>Three steps</span>
          <Heading as="h2" className={styles.sectionTitle}>Your first experiment</Heading>
        </div>
        <div className={styles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.title} className={styles.stepCard}>
              <span className={styles.stepNum}>{i + 1}</span>
              <Heading as="h3" className={styles.stepTitle}>{s.title}</Heading>
              <p className={styles.stepDesc}>{s.description}</p>
              <Link className={styles.stepLink} to={s.to}>{s.link}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCta() {
  return (
    <section className={styles.cta}>
      <div className="container">
        <Heading as="h2" className={styles.ctaTitle}>
          Ready to train anything on everything?
        </Heading>
        <p className={styles.ctaSub}>
          Open source and built by researchers, for researchers.
        </p>
        <div className={styles.heroCtas}>
          <Link className={styles.ctaPrimary} to="/docs/tutorial/get_started">
            Read the Tutorial
          </Link>
          <Link className={styles.ctaGhost} to="https://github.com/Ladbaby/PyOmniTS">
            View on GitHub
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <Layout title="Documentation" description="PyOmniTS — a researcher-friendly framework for time series analysis. Train any model on any dataset.">
      <div className={styles.page}>
        <Hero />
        <main>
          <Stats />
          <Combinatorics />
          <Features />
          <Terminal />
          <Steps />
          <BottomCta />
        </main>
      </div>
    </Layout>
  );
}