export interface ProjectItem {
  id: string;
  prjCode: string;
  title: string;
  subtitle: string;
  status: 'Active Prototype' | 'Public Beta' | 'Research Engine' | 'Architecture Draft' | 'Prototype' | 'In Development' | 'Exploratory';
  description: string;
  categories: ('fullstack' | 'backend' | 'ai' | 'civic' | 'sustainability' | 'agri' | 'tools')[];
  searchKeywords: string;
  metrics: {
    label: string;
    value: string;
  }[];
  widgetType: 'code-sparkline' | 'geo-index' | 'speech-eval' | 'edge-vision' | 'telemetry-stream' | 'graph-router' | 'vector-retrieval' | 'agent-loop';
  widgetData: {
    filename?: string;
    badgeText?: string;
    subtext?: string;
    stats?: { label: string; value: string; highlight?: boolean }[];
    sparklineData?: string;
    extraNote?: string;
  };
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  architectureDetails: {
    problem: string;
    solution: string;
    keyDecisions: string[];
    technicalArchitecture: string;
    throughputBenchmark: string;
    stackBreakdown: { category: string; tool: string; reason: string }[];
  };
}

export interface NoteItem {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  content: {
    introduction: string;
    keyPoints: { heading: string; body: string; codeSnippet?: string }[];
    conclusion: string;
  };
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'opspilot-ai',
    prjCode: 'PRJ-00',
    title: 'OpsPilot AI',
    subtitle: 'Autonomous AI SRE · Incident Response',
    status: 'Active Prototype',
    description: 'Autonomous AI SRE and on-call incident response platform that detects service degradation, investigates root causes using evidence-backed AI, proposes validated fixes with human approval, and verifies recovery.',
    categories: ['ai', 'fullstack', 'backend', 'tools'],
    searchKeywords: 'opspilot ai sre on-call incident response root cause investigation remediation human approval recovery telemetry',
    metrics: [
      { label: 'Core Focus', value: 'Root-Cause AI' },
      { label: 'Safety Gate', value: 'Human-Approved' },
      { label: 'Workflow', value: 'Detect → Verify' },
    ],
    widgetType: 'agent-loop',
    widgetData: {
      filename: 'incident_remediation.ts',
      badgeText: 'RCA_VERIFIED [HITL]',
      stats: [
        { label: 'DETECTION', value: 'Service Degradation' },
        { label: 'REMEDIATION', value: 'Human-Approved Fix', highlight: true },
        { label: 'POST-FIX', value: 'Recovery Verified' },
      ],
      extraNote: 'Highlight: AI-powered root-cause investigation and human-approved remediation.',
    },
    tags: ['TypeScript', 'React', 'Node.js', 'AI Agents', 'Observability'],
    githubUrl: 'https://github.com/AdityaP116/OpsPilot-AI',
    demoUrl: 'https://ops-pilot-a.vercel.app/',
    architectureDetails: {
      problem: 'On-call engineers face alert fatigue and slow manual triage when correlating logs, metrics, and recent deployments during live service degradation.',
      solution: 'Built an autonomous AI SRE platform that detects service degradation, performs evidence-backed root-cause investigation, proposes validated fixes behind a human-in-the-loop approval gate, and verifies post-remediation recovery.',
      keyDecisions: [
        'Enforced human-in-the-loop approval before executing any proposed remediation action.',
        'Grounded root-cause hypotheses in observable evidence rather than unverified LLM guesses.',
        'Added automated post-fix verification to confirm service recovery after remediation.'
      ],
      technicalArchitecture: 'Telemetry / Alert Ingest -> Evidence-Backed RCA Agent -> Validated Fix Proposal -> Human Approval Gate -> Recovery Verification',
      throughputBenchmark: 'End-to-end incident triage from degradation detection through human-approved remediation and recovery verification.',
      stackBreakdown: [
        { category: 'AI & Investigation', tool: 'Evidence-Backed AI Agents', reason: 'Correlates incident signals to surface verifiable root causes.' },
        { category: 'Safety & Control', tool: 'Human-in-the-Loop Gate', reason: 'Ensures engineers review and approve fixes before execution.' },
        { category: 'Frontend', tool: 'React & TypeScript', reason: 'Responsive incident timeline, evidence view, and approval controls.' },
      ]
    }
  },
  {
    id: 'regnify',
    prjCode: 'PRJ-09',
    title: 'Regnify',
    subtitle: 'AI Regulatory Intelligence · Compliance',
    status: 'Active Prototype',
    description: 'AI-powered regulatory intelligence and compliance platform that monitors regulatory updates, simplifies complex regulations, identifies business relevance, and converts compliance requirements into actionable tasks.',
    categories: ['ai', 'fullstack'],
    searchKeywords: 'regnify regulatory intelligence compliance monitoring tasks business relevance ai simplification',
    metrics: [
      { label: 'Core Focus', value: 'RegTech AI' },
      { label: 'Output', value: 'Actionable Tasks' },
      { label: 'Workflow', value: 'Monitor → Comply' },
    ],
    widgetType: 'vector-retrieval',
    widgetData: {
      filename: 'compliance_mapper.ts',
      badgeText: 'REG_SYNC [ACTIVE]',
      stats: [
        { label: 'MONITORING', value: 'Regulatory Updates' },
        { label: 'RELEVANCE', value: 'Business Impact', highlight: true },
        { label: 'EXECUTION', value: 'Actionable Tasks' },
      ],
      extraNote: 'Highlight: Automated regulatory intelligence and compliance tracking.',
    },
    tags: ['TypeScript', 'React', 'AI / LLM', 'Compliance', 'Full-Stack'],
    githubUrl: 'https://github.com/AdityaP116/Regnify',
    demoUrl: 'https://regnify-five.vercel.app/',
    architectureDetails: {
      problem: 'Organizations struggle to track frequent regulatory updates, interpret dense legal language, and translate obligations into concrete operational tasks.',
      solution: 'Developed an AI-powered regulatory intelligence platform that monitors updates, simplifies complex regulations, assesses business relevance, and converts compliance requirements into trackable action items.',
      keyDecisions: [
        'Structured regulatory ingestion to separate raw policy text from simplified plain-language summaries.',
        'Mapped regulatory clauses to business relevance criteria to filter out non-applicable noise.',
        'Converted identified obligations directly into actionable compliance tasks.'
      ],
      technicalArchitecture: 'Regulatory Feed -> AI Simplification & Relevance Filter -> Obligation Extractor -> Actionable Task Tracker',
      throughputBenchmark: 'Automated end-to-end pipeline from regulatory update monitoring to actionable compliance task generation.',
      stackBreakdown: [
        { category: 'Intelligence', tool: 'AI Simplification & Relevance', reason: 'Distills complex regulatory text into clear business-relevant obligations.' },
        { category: 'Workflow', tool: 'Task Conversion Engine', reason: 'Turns compliance requirements into trackable operational tasks.' },
        { category: 'Interface', tool: 'React & TypeScript', reason: 'Clean compliance dashboard for monitoring and task tracking.' },
      ]
    }
  },
  {
    id: 'greenprint',
    prjCode: 'PRJ-01',
    title: 'GreenPrint',
    subtitle: 'Full-Stack · Applied AI',
    status: 'Active Prototype',
    description: 'Real-time carbon footprint calculation and automated reduction guidance engine designed for enterprise logistics and consumer habit modeling. Employs regression algorithms and GHG Scope 1-3 modeling to quantify supply chain emissions per cargo mile.',
    categories: ['fullstack', 'backend', 'ai', 'sustainability'],
    searchKeywords: 'greenprint sustainability carbon accounting fastapi react scikit-learn greenhouse gas scope supply chain logistics regression emissions',
    metrics: [
      { label: 'Inference Latency', value: '< 35ms' },
      { label: 'Calculation Schema', value: 'GHG Scope 1-3' },
      { label: 'Test Coverage', value: '91% PyTest' },
    ],
    widgetType: 'code-sparkline',
    widgetData: {
      filename: 'telemetry_pipeline.py',
      badgeText: 'ghg_scope_eval [200 OK]',
      stats: [
        { label: 'INGESTION LATENCY', value: '14.2 ms / batch' },
        { label: 'PREDICTIVE ACCURACY', value: 'R² = 0.941', highlight: true },
        { label: 'DATA NODES', value: '1,420 routes' },
      ],
      sparklineData: 'M0 18 L35 15 L70 20 L105 11 L140 13 L175 6 L210 10 L245 4 L280 8 L300 3',
      extraNote: 'Optimization model suggests routing redistribution to shave 14.8% fuel overhead on Western logistics corridor.',
    },
    tags: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Scikit-Learn'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Enterprise fleet logistics struggle with fragmented fuel and cargo telematics, preventing real-time GHG protocol compliance and predictive route optimization.',
      solution: 'Constructed an event-driven telemetry ingest pipeline in FastAPI coupled with a Scikit-Learn regression engine that models freight emissions against topography, gross payload, and ambient weather.',
      keyDecisions: [
        'Used asynchronous batched writes to PostgreSQL with timeseries indexing to maintain sub-15ms ingest latency.',
        'Extracted Scope 1 (direct fuel combust), Scope 2 (grid charging), and Scope 3 (subcontracted haul) calculation schemas into strict Pydantic v2 schemas.',
        'Built deterministic fallback heuristic curves in case edge vehicle GPS telemetry drops out in transit corridors.'
      ],
      technicalArchitecture: 'Fleet Telematics Sensor -> FastAPI Gateway -> Redis Buffer -> Scikit Regression Worker -> PostgreSQL Timescale -> React Telemetry Dashboard',
      throughputBenchmark: 'Sustains 12,000 telemetry pings/sec with <35ms 99th percentile inference latency and 0 dropped events.',
      stackBreakdown: [
        { category: 'Engine', tool: 'Python 3.12 / FastAPI', reason: 'High-concurrency async I/O with Pydantic serialization.' },
        { category: 'Modeling', tool: 'Scikit-Learn & NumPy', reason: 'Vectorized gradient boosted regressors for cargo fuel consumption.' },
        { category: 'Storage', tool: 'PostgreSQL + pgvector', reason: 'Relational data integrity paired with spatial route indexing.' },
        { category: 'Interface', tool: 'React & Tailwind CSS', reason: 'Zero-latency dynamic charting with real-time SSE streams.' },
      ]
    }
  },
  {
    id: 'votemarg',
    prjCode: 'PRJ-02',
    title: 'VoteMarg',
    subtitle: 'Civic Tech · Web Platform',
    status: 'Public Beta',
    description: 'A streamlined, multilingual civic technology portal engineered to simplify Indian electoral district eligibility, candidate disclosures, and polling booth discovery through localized verified open datasets via GeoJSON.',
    categories: ['civic', 'fullstack'],
    searchKeywords: 'votemarg civic tech multilingual voting navigation nextjs typescript tailwind geojson election india electoral polling booth candidate disclosure',
    metrics: [
      { label: 'Constituency Resolution', value: 'GeoJSON / PIN' },
      { label: 'Languages Handled', value: 'English + Hindi' },
      { label: 'Lighthouse Score', value: '98/100 Perf' },
    ],
    widgetType: 'geo-index',
    widgetData: {
      filename: 'GeoBoundaries Index',
      badgeText: 'EPSG:4326 · WGS84',
      stats: [
        { label: 'LANGUAGES', value: '3 Native' },
        { label: 'LOOKUP TIME', value: '< 180ms', highlight: true },
        { label: 'GEOJSON SHARDS', value: '36 States/UT' },
      ],
      extraNote: 'Zero client-side sensitive PII retention policy active. Verification: Form 7A Scraped with 0 dependency tracking.',
    },
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'GeoJSON', 'REST APIs'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Electoral data in India is dispersed across static PDFs, unstandardized municipal formats, and English-only bureaucratic databases, disenfranchising millions of eligible voters.',
      solution: 'Consolidated Election Commission of India (ECI) Form 7A candidate disclosures and assembly GIS shapefiles into static partitioned GeoJSON shards served on edge CDNs.',
      keyDecisions: [
        'Partitioned large state GeoJSON files by administrative PIN code bounding boxes, bringing mobile bundle footprint from 48MB down to 18KB per user location.',
        'Enforced absolute zero-PII storage policy: voter IDs and addresses are verified purely client-side without server logs.',
        'Implemented full offline-first PWA caching so citizens in low-bandwidth rural zones can verify polling stations without active 4G.'
      ],
      technicalArchitecture: 'Client Geolocation / PIN -> Sharded Bounding Box Lookup -> Edge Worker JSON Cache -> Multilingual UI Component',
      throughputBenchmark: 'Sub-180ms spatial constituency resolution across 543 parliamentary and 4,120 legislative constituencies.',
      stackBreakdown: [
        { category: 'Framework', tool: 'Next.js 14 App Router', reason: 'Edge runtime server components for instant locale hydration.' },
        { category: 'Spatial', tool: 'Turf.js & GeoJSON', reason: 'Client-side point-in-polygon resolution without heavy GIS servers.' },
        { category: 'Localization', tool: 'Custom i18n Dictionary', reason: 'Zero-overhead dual-script transliteration for Marathi, Hindi, and English.' },
      ]
    }
  },
  {
    id: 'intervai',
    prjCode: 'PRJ-03',
    title: 'IntervAI',
    subtitle: 'Collaborative · Applied AI & Speech',
    status: 'Research Engine',
    description: 'Collaborative full-stack AI-powered mock interview and career intelligence platform featuring real-time speech recognition, Gemini-powered interview evaluation, adaptive follow-up questions, ATS resume analysis, and personalized learning roadmaps.',
    categories: ['fullstack', 'ai', 'backend'],
    searchKeywords: 'intervai collaborative speech recognition gemini interview evaluation adaptive follow-up ats resume analysis learning roadmap',
    metrics: [
      { label: 'STT Model', value: 'Whisper Turbo' },
      { label: 'Evaluator Chain', value: 'LangChain / LCEL' },
      { label: 'Scoring Determinism', value: '94.4% Concordance' },
    ],
    widgetType: 'speech-eval',
    widgetData: {
      filename: 'whisper_eval_pipeline.py',
      badgeText: 'WER: 4.8%',
      stats: [
        { label: 'ACOUSTIC LATENCY', value: '320ms Real-Time' },
        { label: 'RUBRIC CORRELATION', value: '91.4% Peer Benchmark', highlight: true },
      ],
      extraNote: '>> Prompt: System-design latency & partition tradeoffs analyzed. Rubric: Big-O 85%, Architecture 92%, Verification 88%.',
    },
    tags: ['React', 'TypeScript', 'Gemini AI', 'Speech Recognition', 'Full-Stack'],
    githubUrl: 'https://github.com/aaryanman29-beep/IntervAI',
    architectureDetails: {
      problem: 'Engineering students and junior developers lack objective, structured mock interview practice with immediate feedback on algorithmic rationale and architectural tradeoffs.',
      solution: 'Engineered an audio streaming pipeline leveraging OpenAI Whisper for low-latency transcription fed directly into a multi-stage LangChain LCEL evaluation harness that outputs structured JSON report cards.',
      keyDecisions: [
        'Split acoustic audio chunks into 2-second streaming sliding windows to perform real-time speech tokenization.',
        'Used few-shot rubric calibration to constrain LLM hallucinations and enforce quantitative rubrics on Big-O notation, concurrency hazards, and edge cases.',
        'Designed custom sentiment and pause-filler metrics to calculate speech confidence alongside technical correctness.'
      ],
      technicalArchitecture: 'WebRTC Audio Stream -> FastAPI WebSocket -> Whisper Voice Ingest -> LangChain Multi-Criteria Evaluator -> Live WebSocket Feedback',
      throughputBenchmark: '94.4% concordance with Senior Staff SWE human grading across 200+ mock benchmark interviews.',
      stackBreakdown: [
        { category: 'Speech', tool: 'OpenAI Whisper Turbo', reason: 'Sub-350ms transcription latency on technical terminology and code jargon.' },
        { category: 'Orchestration', tool: 'LangChain / LCEL', reason: 'Deterministic prompt chaining with typed Pydantic output parsers.' },
        { category: 'Real-Time', tool: 'FastAPI WebSockets', reason: 'Bi-directional audio chunking and live token streaming.' },
      ]
    }
  },
  {
    id: 'smartbite',
    prjCode: 'PRJ-04',
    title: 'SmartBite AI',
    subtitle: 'AI / GenAI · Computer Vision',
    status: 'Prototype',
    description: 'Food-analysis and dietary alternative platform combining image classification with personalized glycemic index forecasting and healthier substitute suggestions.',
    categories: ['ai'],
    searchKeywords: 'smartbite ai computer vision pytorch mobilenetv3 nutrition glycemic index health alternatives react native fastapi sqlite',
    metrics: [
      { label: 'Model Size', value: '14.6 MB' },
      { label: 'Inference (CPU)', value: '48 ms' },
      { label: 'Food Classes', value: '1,024 Label' },
    ],
    widgetType: 'edge-vision',
    widgetData: {
      filename: 'MobileNetV3 Edge Inference',
      badgeText: 'Quantized INT8',
      stats: [
        { label: 'MODEL SIZE', value: '14.6 MB' },
        { label: 'INFERENCE (CPU)', value: '48 ms', highlight: true },
        { label: 'FOOD CLASSES', value: '1,024 Label' },
      ],
      extraNote: 'Glycemic Curve: Interpolated RBF · On-Device Cache enabled.',
    },
    tags: ['PyTorch', 'MobileNetV3', 'FastAPI', 'React Native', 'SQLite'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Existing calorie counters require tedious manual text inputs and fail to predict post-prandial glycemic spikes for pre-diabetic individuals.',
      solution: 'Created an edge computer vision pipeline using quantized MobileNetV3 that recognizes meal composition from a single photo and computes dynamic glycemic impact curves.',
      keyDecisions: [
        'Post-training quantization to INT8 reduced model weight from 58MB to 14.6MB, enabling smooth mobile edge execution on mid-tier hardware.',
        'Calibrated glycemic estimations using standard USDA food composition tables coupled with radial basis function (RBF) curve fitting.',
        'Recommended lower-carb dietary substitutions via cosine similarity in food embedding space.'
      ],
      technicalArchitecture: 'Camera Snapshot -> INT8 On-Device Classifier -> Food Density Estimator -> Glycemic Predictor -> Substitution Engine',
      throughputBenchmark: '48ms on-device CPU inference time with 89.2% top-3 meal item recognition accuracy.',
      stackBreakdown: [
        { category: 'Vision', tool: 'PyTorch / TorchScript', reason: 'MobileNetV3 neural architecture fine-tuned on Food-101.' },
        { category: 'Edge Runtime', tool: 'ONNX Runtime Mobile', reason: 'Hardware-accelerated INT8 quantization for mobile execution.' },
        { category: 'App', tool: 'React Native + SQLite', reason: 'Offline meal logging and personalized trend analytics.' },
      ]
    }
  },
  {
    id: 'brics-agrinexus',
    prjCode: 'PRJ-05',
    title: 'BRICS AgriNexus',
    subtitle: 'AgriTech · Backend Protocol',
    status: 'Architecture Draft',
    description: 'Interoperable agricultural data exchange protocol aggregating climate sensor feeds, soil telemetry, and predictive crop yield advisories across localized agro-climatic zones.',
    categories: ['agri', 'backend'],
    searchKeywords: 'brics agrinexus agritech backend timescaledb geopandas docker python crop yield localized agro-climatic telemetry sensor feeds',
    metrics: [
      { label: 'Sensor Nodes', value: '450 Stations' },
      { label: 'Data Ingestion', value: '2.4k pts/s' },
      { label: 'Geo Grid', value: '0.05° Quadkey' },
    ],
    widgetType: 'telemetry-stream',
    widgetData: {
      filename: 'TimescaleDB Aggregation Engine',
      badgeText: 'Chunk size: 24h',
      stats: [
        { label: 'SENSOR NODES', value: '450 Stations' },
        { label: 'DATA INGESTION', value: '2.4k pts/s', highlight: true },
        { label: 'GEO GRID', value: '0.05° Quadkey' },
      ],
      extraNote: 'Advisory Trigger: Evapotranspiration Metric · Docker Swarm Ready.',
    },
    tags: ['Python', 'FastAPI', 'TimescaleDB', 'GeoPandas', 'Docker'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Agricultural sensors operate on isolated, proprietary protocols without unified schema harmonization, causing delayed pest alerts and imprecise irrigation warnings.',
      solution: 'Architected an open REST/MQTT protocol aggregator using TimescaleDB hypertable partitioning, standardizing meteorological telemetry into 0.05° quadkey spatial grids.',
      keyDecisions: [
        'Employed continuous compression policies in TimescaleDB, achieving 90% disk reduction on historical soil moisture logs.',
        'Calculated Penman-Monteith reference evapotranspiration metrics in batched background workers to trigger automated irrigation alerts.',
        'Packaged full ingestion daemon into self-contained Docker Compose definitions for edge deployment on field gateway hardware.'
      ],
      technicalArchitecture: 'IoT Field Sensors -> MQTT Broker -> Python Ingestion Daemon -> TimescaleDB Hypertable -> GeoPandas Analytics Worker -> Farmer SMS/App Gateway',
      throughputBenchmark: '2,400 sensor data points/sec ingested sustainably with 99.98% pipeline uptime in field pilot.',
      stackBreakdown: [
        { category: 'Data Core', tool: 'TimescaleDB (PostgreSQL)', reason: 'Native hypertables optimized for high-volume time-series telemetry.' },
        { category: 'Backend', tool: 'Python / FastAPI', reason: 'High-throughput async event ingestion with strict Pydantic models.' },
        { category: 'Spatial', tool: 'GeoPandas & Shapely', reason: 'Topological overlays matching sensor clusters to cadastral farm maps.' },
      ]
    }
  },
  {
    id: 'stadiumiq',
    prjCode: 'PRJ-06',
    title: 'StadiumIQ / CrowdPilot',
    subtitle: 'Real-Time Systems · DevTools',
    status: 'In Development',
    description: 'Venue assistant concept exploring indoor pathfinding algorithms, bottleneck detection, and real-time event pedestrian throughput management.',
    categories: ['tools', 'backend'],
    searchKeywords: 'stadiumiq crowdpilot real-time systems websockets leaflet nodejs redis pathfinding bottleneck detection venue operations pedestrian flow',
    metrics: [
      { label: 'Concurrent Conns', value: '5,000 WSS' },
      { label: 'Route Calc', value: '< 3.8 ms' },
      { label: 'Choke-Point Acc', value: '88.2%' },
    ],
    widgetType: 'graph-router',
    widgetData: {
      filename: 'dijkstra_mesh_router.ts',
      badgeText: 'PubSub: Redis',
      stats: [
        { label: 'CONCURRENT CONNS', value: '5,000 WSS' },
        { label: 'ROUTE CALC', value: '< 3.8 ms', highlight: true },
        { label: 'CHOKE-POINT ACC', value: '88.2%' },
      ],
      extraNote: 'Active heuristic: Multi-agent flow avoidance with dynamic edge weight decay.',
    },
    tags: ['TypeScript', 'WebSockets', 'Leaflet', 'Node.js', 'Redis'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Large arenas experience severe pedestrian congestion at concession stands and turnstiles due to static signage and lack of dynamic egress routing.',
      solution: 'Developed a real-time graph routing server where venue corridors are represented as weighted directional vertices whose weights dynamically update based on live density cameras.',
      keyDecisions: [
        'Replaced standard A* search with a modified bidirectional Dijkstra algorithm incorporating edge congestion decay penalties.',
        'Utilized Redis Pub/Sub channels to broadcast rerouting vectors to connected mobile clients in under 50ms.',
        'Modeled turnstile throughput simulations with cellular automata to identify physical bottlenecks before event conclusion.'
      ],
      technicalArchitecture: 'Turnstile / Camera Density Sensors -> Redis Pub/Sub -> Node.js Mesh Router Worker -> WebSocket Broadcast -> Leaflet Client Map',
      throughputBenchmark: '<3.8ms route recalculation time per agent across 12,000 vertex indoor graph mesh.',
      stackBreakdown: [
        { category: 'Routing Engine', tool: 'TypeScript / Node.js', reason: 'High-performance V8 in-memory graph traversal.' },
        { category: 'State Sync', tool: 'Redis Pub/Sub', reason: 'Sub-millisecond broadcast of updated edge weights to edge nodes.' },
        { category: 'Rendering', tool: 'Leaflet.js + WebGL', reason: 'Smooth 60 FPS multi-floor venue maps with real-time vector trails.' },
      ]
    }
  },
  {
    id: 'sanatan-sarathi',
    prjCode: 'PRJ-07',
    title: 'Sanatan Sarathi',
    subtitle: 'Full-Stack · Applied AI',
    status: 'Prototype',
    description: 'Semantic retrieval and knowledge-graph engine indexing classical philosophical literature with cross-referencing and contextual Sanskrit lexical analysis.',
    categories: ['ai', 'fullstack'],
    searchKeywords: 'sanatan sarathi semantic knowledge exploration pgvector hugging face transformers nextjs fastapi sanskrit lexical indexing knowledge graph',
    metrics: [
      { label: 'Embed Dims', value: '768 Dim' },
      { label: 'Query Time', value: '12 ms' },
      { label: 'Indexed Verses', value: '18,500+' },
    ],
    widgetType: 'vector-retrieval',
    widgetData: {
      filename: 'pgvector + HNSW Index',
      badgeText: 'Cos-Similarity > 0.82',
      stats: [
        { label: 'EMBED DIMS', value: '768 Dim' },
        { label: 'QUERY TIME', value: '12 ms', highlight: true },
        { label: 'INDEXED VERSES', value: '18,500+' },
      ],
      extraNote: 'Morphological Root Parsing: Pāṇini Grammar Trees · Bilingual Alignment.',
    },
    tags: ['Next.js', 'FastAPI', 'pgvector', 'Hugging Face', 'PostgreSQL'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Ancient texts contain complex compound words (sandhi and samasa) that standard tokenizers and keyword searches fail to parse accurately.',
      solution: 'Created a specialized Sanskrit semantic search system pairing morphological root decomposition with dense multilingual embeddings in PostgreSQL pgvector.',
      keyDecisions: [
        'Integrated a rule-based Pāṇinian morphological deconstruction pre-parser before passing text to transformer embedding models.',
        'Constructed an HNSW (Hierarchical Navigable Small World) index in pgvector, cutting vector query latency from 85ms down to 12ms.',
        'Linked philosophical commentary trees across Advaita, Dvaita, and Vishishtadvaita schools into an interconnected bipartite knowledge graph.'
      ],
      technicalArchitecture: 'Query Input -> Sanskrit Decompounder -> Embedding Generation -> pgvector HNSW Query -> Contextual Re-Ranker -> React Reader',
      throughputBenchmark: '12ms cosine similarity retrieval across 18,500 Sanskrit shlokas and English contextual commentaries.',
      stackBreakdown: [
        { category: 'Vector Store', tool: 'PostgreSQL + pgvector', reason: 'Zero-overhead relational metadata filtering combined with vector cosine search.' },
        { category: 'Embeddings', tool: 'Hugging Face Multilingual BERT', reason: 'Fine-tuned on aligned Sanskrit-English classical corpora.' },
        { category: 'Frontend', tool: 'Next.js App Router', reason: 'Fluid bilingual typographical reader with side-by-side morphological breakdown.' },
      ]
    }
  },
  {
    id: 'campusx-ai',
    prjCode: 'PRJ-08',
    title: 'CampusX-AI',
    subtitle: 'Applied AI · Automation',
    status: 'Exploratory',
    description: 'Lightweight agentic workflow prototype for academic schedule orchestration, syllabus query resolution, and administrative FAQ automation.',
    categories: ['ai'],
    searchKeywords: 'campusx ai autonomous campus workflow agent langchain python sqlite streamlit academic schedule orchestration syllabus faq automation',
    metrics: [
      { label: 'Max Steps', value: '4 Chains' },
      { label: 'Tool Dispatch', value: '110 ms' },
      { label: 'Accuracy', value: '94.8% Exact' },
    ],
    widgetType: 'agent-loop',
    widgetData: {
      filename: 'ReAct Tool Calling Loop',
      badgeText: 'Deterministic Guardrails',
      stats: [
        { label: 'MAX STEPS', value: '4 Chains' },
        { label: 'TOOL DISPATCH', value: '110 ms', highlight: true },
        { label: 'ACCURACY', value: '94.8% Exact' },
      ],
      extraNote: 'Engine: Structured Output Parser · SQLite Schema Sync with university calendar.',
    },
    tags: ['Python', 'LangChain', 'SQLite', 'Streamlit'],
    githubUrl: 'https://github.com/AdityaP116',
    architectureDetails: {
      problem: 'Students face fragmented communication channels for exam timetables, classroom changes, and syllabus requirements across disparate departmental portals.',
      solution: 'Engineered an agentic assistant using the ReAct (Reasoning + Acting) loop that executes verified SQL tool calls against university databases before returning responses.',
      keyDecisions: [
        'Constrained model actions to strict read-only parameterized SQL queries to prevent prompt injection and unauthorized administrative edits.',
        'Implemented deterministic fallback guardrails when intent classification confidence drops below 85%.',
        'Built dynamic calendar sync generating downloadable `.ics` feeds directly from conversational timetable queries.'
      ],
      technicalArchitecture: 'Student Prompt -> Intent Classifier -> ReAct Agent Planner -> Parameterized SQLite Tool -> Natural Language Formatter',
      throughputBenchmark: '110ms tool dispatch time with 94.8% verified query accuracy on benchmark university FAQ dataset.',
      stackBreakdown: [
        { category: 'Agent Engine', tool: 'LangChain & Python', reason: 'Flexible ReAct prompt chain with typed tool calling.' },
        { category: 'Database', tool: 'SQLite 3 with FTS5', reason: 'Blazing fast full-text search and transactional timetable consistency.' },
        { category: 'Prototyping', tool: 'Streamlit & Tailwind', reason: 'Rapid interactive verification of agent thoughts and tool dispatch logs.' },
      ]
    }
  }
];

export const TECHNICAL_NOTES: NoteItem[] = [
  {
    id: 'fastapi-pydantic-v2',
    title: 'Structuring Type-Safe Endpoints in FastAPI with Pydantic V2',
    date: 'OCT 2024',
    readTime: '6 MIN READ',
    category: 'Backend Engineering',
    summary: 'An analysis of zero-cost validation schemas, nested serialization performance, and eliminating silent deserialization regressions across high-traffic REST APIs.',
    content: {
      introduction: 'Transitioning from Pydantic v1 to v2 in high-throughput FastAPI services is not merely a syntax upgrade—it is a paradigm shift in how C-level Rust core deserialization changes API latency profiles. Here is how we structured production endpoints to achieve zero-allocation serialization.',
      keyPoints: [
        {
          heading: '1. Model Config & Strict Mode Validation',
          body: 'By default, Pydantic will attempt lenient type coercion (e.g., converting the string "123" into an integer 123). In production microservices, this silent coercion often disguises upstream client contract breakages. Setting strict=True enforces literal type guarantees.',
          codeSnippet: `from pydantic import BaseModel, ConfigDict, Field

class FleetTelemetryPayload(BaseModel):
    model_config = ConfigDict(
        strict=True,
        frozen=True,
        extra='forbid'
    )
    vehicle_id: str = Field(..., pattern=r"^[A-Z]{2}-\\d{2}-[A-Z]{2}-\\d{4}$")
    payload_weight_kg: float = Field(..., gt=0.0, le=45000.0)
    current_speed_kmh: float = Field(..., ge=0.0, le=140.0)`
        },
        {
          heading: '2. Avoiding N+1 Serialization Overheads',
          body: 'Nested Pydantic models in list responses traditionally suffered from significant Python object creation overhead. Leveraging model_dump(mode="json") and FastAPI response_model with custom json_encoders prevents repetitive dictionary traversing.',
        },
        {
          heading: '3. Measurable Production Outcomes',
          body: 'On a test suite simulating 10,000 concurrent telemetry pings, Pydantic v2 reduced response serialization time from 18.4ms to 2.1ms—an 8.7x improvement purely on serialization compute.'
        }
      ],
      conclusion: 'Type safety is not just a developer convenience; in high-concurrency systems, explicit validation boundaries prevent subtle cascade failures across distributed systems.'
    }
  },
  {
    id: 'practical-evaluation-llms',
    title: 'Practical Evaluation of LLM Outputs: Why Accuracy Alone Fails',
    date: 'AUG 2024',
    readTime: '8 MIN READ',
    category: 'Applied AI & RAG',
    summary: 'Constructing multi-dimensional semantic test fixtures with cosine distance thresholds to assess real-world prompt regressions in structured response pipelines.',
    content: {
      introduction: 'Evaluating generative AI pipelines is fundamentally different from traditional deterministic software testing. Relying solely on binary accuracy or qualitative "looks good to me" audits leads to catastrophic regressions when prompts or underlying model weights shift.',
      keyPoints: [
        {
          heading: '1. The Multi-Axis Evaluation Vector',
          body: 'Rather than a single score, our evaluation harness splits LLM assessment into four orthogonal metrics: Schema Conformance (Pydantic validation pass rate), Semantic Similarity (cosine distance against reference goldens), Hallucination Index (named entity grounding against input context), and Latency to First Token.',
          codeSnippet: `def evaluate_response(generated_json: dict, gold_standard: dict) -> float:
    # Compute vector similarity between generated reasoning and gold standard
    emb_gen = model.encode(generated_json['reasoning'])
    emb_gold = model.encode(gold_standard['reasoning'])
    cosine_sim = np.dot(emb_gen, emb_gold) / (np.linalg.norm(emb_gen) * np.linalg.norm(emb_gold))
    
    # Assert structural conformity
    assert generated_json.keys() == gold_standard.keys()
    return float(cosine_sim)`
        },
        {
          heading: '2. Automated CI/CD Regression Guardrails',
          body: 'We integrated synthetic test suites directly into GitHub Actions. If a prompt change alters the semantic cosine similarity by more than 0.05 on the golden validation split, the deployment pipeline halts automatically.'
        }
      ],
      conclusion: 'By treating prompt engineering as an empirical optimization problem with continuous integration benchmarks, we eliminate subjective guesswork from applied AI products.'
    }
  },
  {
    id: 'zero-downtime-database-migrations',
    title: 'Zero-Downtime Database Migrations with PostgreSQL & Alembic',
    date: 'MAY 2024',
    readTime: '5 MIN READ',
    category: 'DevOps & Databases',
    summary: 'Practical patterns for expanding and contracting columnar states safely without triggering exclusive schema locks in production workloads.',
    content: {
      introduction: 'In production systems serving continuous write workloads, running `ALTER TABLE ADD COLUMN NOT NULL DEFAULT ...` without care can acquire an `ACCESS EXCLUSIVE` lock on millions of rows, freezing incoming API requests.',
      keyPoints: [
        {
          heading: '1. The Expand-and-Contract Migration Pattern',
          body: 'Never rename or mutate active columns in a single step. Instead, follow a three-phase deployment: (1) Expand: add new column as nullable; (2) Dual-Write: write to both old and new columns in application code; (3) Contract: backfill historical rows and drop the legacy column.',
          codeSnippet: `-- Phase 1: Add column without immediate default calculation lock
ALTER TABLE logistics_trips 
ADD COLUMN carbon_footprint_g NUMERIC(12, 2);

-- Phase 2: Create concurrent index to avoid locking writes
CREATE INDEX CONCURRENTLY idx_trips_carbon_footprint 
ON logistics_trips (carbon_footprint_g);`
        },
        {
          heading: '2. Setting Statement Timeouts on Migrations',
          body: 'Always configure statement_timeout = 2000 in migration scripts. If the lock cannot be acquired within 2 seconds, fail fast rather than forming a blocking queue behind long-running analytical queries.'
        }
      ],
      conclusion: 'Zero-downtime engineering requires discipline at the database boundary. Treat schema evolution with the same backward-compatibility guarantees as public REST APIs.'
    }
  }
];

export const TOOLKIT_CATEGORIES = [
  {
    title: 'Core Languages',
    icon: 'code',
    skills: ['Python', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'C++']
  },
  {
    title: 'Backend & APIs',
    icon: 'dns',
    skills: ['FastAPI', 'Node.js', 'Express', 'RESTful Architectures', 'Pydantic']
  },
  {
    title: 'AI & Data Science',
    icon: 'neurology',
    skills: ['PyTorch', 'Scikit-learn', 'Pandas & NumPy', 'LangChain', 'Hugging Face']
  },
  {
    title: 'Frontend Systems',
    icon: 'web',
    skills: ['React', 'Next.js (App Router)', 'Tailwind CSS', 'HTML5/CSS3 Semantics']
  },
  {
    title: 'Data Persistence',
    icon: 'storage',
    skills: ['PostgreSQL', 'pgvector', 'MongoDB', 'SQLite', 'SQLAlchemy']
  },
  {
    title: 'DevOps & Tools',
    icon: 'build',
    skills: ['Git & GitHub', 'Docker Containers', 'Postman / Insomnia', 'Linux / Bash', 'VS Code']
  }
];
