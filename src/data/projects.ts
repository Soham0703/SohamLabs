import type { ProjectItem, ProjectSlug } from "@/types/portfolio";

/**
 * Portfolio project entries grounded in each local repository's README,
 * dependency manifests, training/evaluation scripts, and saved metric artifacts.
 *
 * Configure `githubUrl` and `liveDemoUrl` once ready to publish links.
 * Any `null` link is handled gracefully in the UI without dead buttons.
 */
export const projectsData: ProjectItem[] = [
  {
    slug: "sentinelai",
    index: "01",
    title: "SentinelAI",
    subtitle: "Intelligent Fraud Detection & Risk Intelligence System",
    domain: "Financial ML & Graph XAI",
    statusLabel: "Local Full-Stack Prototype • Synthetic Benchmark",
    problemStatement:
      "Build a full-stack fraud-detection prototype for imbalanced transaction streams—combining tree ensembles, relational graph learning, and local TreeSHAP audit explanations.",
    implementationSummary:
      "Fraud-detection prototype evaluated on a 30,000-transaction PaySim-style synthetic benchmark, pairing Logistic Regression, Random Forest, XGBoost, Isolation Forest, and a 2-layer PyTorch bipartite Graph Neural Network with TreeSHAP narratives behind a FastAPI and React 19 dashboard.",
    technologies: [
      "Python",
      "PyTorch",
      "XGBoost",
      "Scikit-learn",
      "SHAP",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL / SQLite",
      "React 19",
      "Tailwind CSS",
      "Chart.js",
      "Docker Compose",
      "Pytest",
    ],
    metrics: [
      {
        label: "XGBoost (Synthetic)",
        value: "1.0000 F1",
        context: "1.0000 PR-AUC on 6,000-tx synthetic benchmark split",
      },
      {
        label: "Random Forest (Synthetic)",
        value: "0.9874 F1",
        context: "0.9993 PR-AUC on 6,000-tx synthetic split (120 trees)",
      },
      {
        label: "PyTorch GNN (Synthetic)",
        value: "0.9652 AUC",
        context: "0.7926 F1 via 2-layer bipartite message passing",
      },
      {
        label: "Model Architecture",
        value: "5 Models + XAI",
        context: "LogReg, RF, XGBoost, Isolation Forest, GNN & TreeSHAP",
      },
    ],
    testSummary:
      "Automated test files in backend/tests/ cover synthetic dataset generation, feature invariants, model artifacts, PyTorch GNN forward pass, TreeSHAP outputs, and FastAPI routes (19 tests documented in project README).",
    githubUrl: "https://github.com/Soham0703/SentinelAI-",
    liveDemoUrl: "https://soham-labs.vercel.app/projects/sentinelai",
    demoStatusNote: "Live Interactive Demo • Deployed on Vercel",
    recommendedPlatform: "Render / Fly.io (FastAPI + PyTorch) + PostgreSQL",
    architectureStages: [
      {
        step: "01",
        title: "Synthetic Ingestion & Split",
        component: "PaySim-Style Generator (30,000 Tx • 2% Skew)",
        details: [
          "Generates 30,000 synthetic transactions across 720 steps (600 fraud)",
          "Computes balance invariants, drain ratio & pre-split account groupby counts",
          "Stratified 80/20 split with StandardScaler & OneHotEncoder fit on train",
        ],
      },
      {
        step: "02",
        title: "5-Model Intelligence Core",
        component: "Tabular Ensembles + PyTorch GNN",
        details: [
          "Logistic Regression (balanced) & Random Forest (120 trees)",
          "XGBoost optimized for aucpr with scale_pos_weight scaling",
          "Isolation Forest (100 trees) + 2-layer PyTorch bipartite GCN",
        ],
      },
      {
        step: "03",
        title: "TreeSHAP & Risk Fusion",
        component: "Composite Risk Score + Compliance XAI",
        details: [
          "Exact local Shapley feature decomposition per transaction",
          "Four decision tiers: LOW, MEDIUM, HIGH, CRITICAL",
          "Plain-English audit narratives for compliance analysts",
        ],
      },
      {
        step: "04",
        title: "FastAPI & FinTech UI",
        component: "REST API + React 19 Canvas Dashboard",
        details: [
          "Single, batch JSON, and CSV upload scoring endpoints",
          "PostgreSQL / SQLite audit ledger via SQLAlchemy",
          "Interactive HTML5 Canvas bipartite mule-cluster explorer",
        ],
      },
    ],
    deepDive: {
      businessContext:
        "Financial fraud workflows require handling extreme class imbalance while surfacing auditable reasons for flagged transactions. SentinelAI prototypes a multi-model scoring pipeline paired with TreeSHAP attributions and compliance narratives.",
      datasetAndProcessing:
        "Evaluated on 30,000 synthetically generated transactions mirroring PaySim typologies at a 2.0% fraud rate (600 fraudulent, 29,400 legitimate), simulating account drains, clustered mule accounts, structuring under $10,000, and merchant hub noise. StandardScaler and OneHotEncoder are fit strictly on the 24,000-row training split.",
      featureEngineering:
        "Computes domain balance invariant errors (errorBalanceOrig, errorBalanceDest), amount_to_oldbalance_ratio, is_zero_balance_drain, cyclic hour_sin/hour_cos encodings, and log-transformed per-account frequency counts (orig_velocity_1h, dest_velocity_1h). Note: the groupby frequency counts are computed across the full 30,000-row dataframe before train_test_split rather than as per-split or true 1-hour sliding windows.",
      modelArchitecture:
        "Trains five model families: L2-regularized Logistic Regression, Random Forest, XGBoost (aucpr objective), unsupervised Isolation Forest, and a 2-layer PyTorch Graph Convolutional Network operating over sparse normalized bipartite origin-destination adjacency matrices.",
      evaluationMethodology:
        "Evaluated on the 6,000-transaction stratified test split (5,880 legitimate, 120 fraud) saved in metrics.json. Because the synthetic generator uses discrete fraud destination balances ([0, 5000, 25000, 80000]) and pre-split account-frequency groupby features, tree ensembles achieve near-perfect separation (XGBoost 1.0000 F1/PR-AUC) that reflects the synthetic benchmark rather than real production generalization.",
      engineeringTradeoffs:
        "In batch evaluation, the PyTorch GNN constructs a graph over the split transactions (0.9652 ROC-AUC, 0.7926 F1), whereas single-transaction API inference (predict_single) passes zeroed node embeddings with a destination heuristic rather than maintaining a live streaming graph.",
      deploymentStack:
        "FastAPI + Uvicorn backend with Pydantic schemas and SQLAlchemy ORM supporting PostgreSQL 16 or SQLite, paired with a React 19 + Tailwind CSS + Chart.js frontend and Docker Compose orchestration.",
      limitationsAndFuture: [
        "Trained and evaluated exclusively on a 30,000-row synthetic generator; moving groupby frequency features strictly inside the training/serving pipeline and benchmarking on real transaction datasets is required before production use.",
        "Single-transaction GNN inference should be upgraded to query a persisted neighborhood subgraph instead of dummy zero node vectors.",
      ],
    },
  },
  {
    slug: "visionguard-ai",
    index: "02",
    title: "VisionGuard AI",
    subtitle: "Real-Time Industrial Defect Detection & Quality Inspection",
    domain: "Computer Vision & Anomaly Detection",
    statusLabel: "Local Full-Stack Prototype • Synthetic CV Benchmark",
    problemStatement:
      "Inspect industrial surfaces for known defect classes while flagging novel visual anomalies using lightweight CPU-compatible computer vision models.",
    implementationSummary:
      "Dual-stage inspection prototype uniting a fine-tuned 6-class YOLOv8-Nano detector with a ResNet18 PatchCore nominal memory bank, OpenCV thermal anomaly heatmaps, and a multi-factor severity decision gate—evaluated on synthetic OpenCV-generated industrial images.",
    technologies: [
      "Python",
      "PyTorch",
      "Torchvision",
      "Ultralytics YOLOv8",
      "OpenCV",
      "Scikit-learn",
      "FastAPI",
      "SQLAlchemy",
      "SQLite / PostgreSQL",
      "React 18",
      "Tailwind CSS",
      "Chart.js",
      "Docker Compose",
      "Pytest",
    ],
    metrics: [
      {
        label: "YOLOv8 Val mAP@0.50",
        value: "87.17%",
        context: "30 synthetic OpenCV val images (65.75% mAP@0.50:0.95)",
      },
      {
        label: "PatchCore ROC-AUC",
        value: "99.66%",
        context: "116-image synthetic eval pool (98 anomalous, 18 nominal)",
      },
      {
        label: "PatchCore Eval F1",
        value: "98.99%",
        context: "Threshold (0.2532) calibrated on the 116-image eval pool",
      },
      {
        label: "CPU Stage Latency",
        value: "51.15 / 56.68 ms",
        context: "YOLOv8 (19.6 FPS) & PatchCore (17.6 FPS) on i5-12450HX CPU",
      },
    ],
    testSummary:
      "Automated test files in backend/tests/ cover API health/metrics/export endpoints, severity scoring, verdict gating, OpenCV heatmap overlays, and PatchCore inference (10 tests documented in project README).",
    githubUrl: "https://github.com/Soham0703/VisionGuardAI-",
    liveDemoUrl: null, // Configure your live demo URL if deployed
    demoStatusNote: "Not deployed (runs locally via FastAPI + Docker Compose)",
    recommendedPlatform: "Hugging Face Spaces (Docker) or GPU/CPU container host",
    architectureStages: [
      {
        step: "01",
        title: "Synthetic Substrate Ingestion",
        component: "512×512 OpenCV Generator + MVTec Loader",
        details: [
          "160 synthetic OpenCV images (100 train / 30 val / 30 test) across 5 substrates",
          "Substrates: metal_sheet, bottle, capsule, pcb, ceramic_tile",
          "Includes MVTecADHandler utility for converting real MVTec masks to YOLO",
        ],
      },
      {
        step: "02",
        title: "Stage 1: YOLOv8 Localization",
        component: "YOLOv8-Nano (12 Epochs • 512×512)",
        details: [
          "Anchor-free decoupled head for localized defect bounding boxes",
          "6 classes: scratch, crack, hole, surface_abnormality, contamination, deformation",
          "87.17% mAP@0.50 & 65.75% mAP@0.50:0.95 measured on 30-image val split",
        ],
      },
      {
        step: "03",
        title: "Stage 2: PatchCore Memory Bank",
        component: "ResNet18 (layer2 + layer3, D = 384)",
        details: [
          "Memory bank built strictly from 44 nominal train/good images (9,011 vectors)",
          "Cosine distance scoring against nominal patches (99.66% ROC-AUC on 116-image pool)",
          "Bicubic upsampling + Gaussian blur + OpenCV COLORMAP_JET heatmap",
        ],
      },
      {
        step: "04",
        title: "Severity Gate & Audit UI",
        component: "Multi-Factor Risk Formula + FastAPI",
        details: [
          "Weighted score: class criticality (0.35), area (0.30), anomaly (0.25), confidence (0.10)",
          "Automated factory verdicts: CRITICAL (FAIL ≥ 0.68), MEDIUM (REVIEW), LOW (PASS)",
          "Traceability audit log, Pareto analytics & CSV export in React 18",
        ],
      },
    ],
    deepDive: {
      businessContext:
        "Supervised object detectors alone can miss novel defect shapes, while unsupervised anomaly detectors cannot prioritize structural hazards by defect class and area. VisionGuard AI combines both stages behind a multi-factor severity gate.",
      datasetAndProcessing:
        "While MVTecADHandler supports standard MVTec AD directory layouts, all recorded model metrics come from a 160-image synthetic OpenCV dataset (100 train, 30 val, 30 test at 512×512) programmatically rendering cracks, holes, scratches, dents, oil contamination, and oxidation across five synthetic substrates.",
      featureEngineering:
        "Stage 2 extracts multi-scale intermediate feature maps from a frozen ResNet18 backbone (layer2 + layer3, 384 channels) at 256×256 input size and applies 20% random coreset subsampling across 44 nominal training images to store 9,011 L2-normalized patch embeddings.",
      modelArchitecture:
        "Combines fine-tuned Ultralytics YOLOv8-Nano for 6-class bounding-box localization with a PatchCore cosine-distance memory bank and a deterministic 4-factor severity engine mapping outputs to PASS, REVIEW, or FAIL.",
      evaluationMethodology:
        "In train_yolo.py, detection metrics (87.17% mAP@0.50, 65.75% mAP@0.50:0.95, 77.30% F1) were evaluated on the 30-image validation split (`split=\"val\"`), while latency (51.15 ms) was timed on test/images. In train_anomaly.py, PatchCore was fitted strictly on 44 train/good images and evaluated on a 116-image pool (18 val/test nominal + 98 anomalous images generated across train/val/test), achieving 99.66% ROC-AUC; the 0.2532 threshold for 98.99% F1 was selected directly on that evaluation pool.",
      engineeringTradeoffs:
        "Evaluating PatchCore's ROC-AUC on synthetic OpenCV textures demonstrates the pipeline mechanics on CPU (~108 ms combined stage latency), but synthetic shapes are far simpler than real factory imagery and the 30-image YOLO validation split contains as few as 1–4 samples for certain classes.",
      deploymentStack:
        "FastAPI inference server, SQLAlchemy audit database (SQLite/PostgreSQL), React 18 + Tailwind CSS inspection studio with webcam/conveyor HUD and Chart.js analytics, packaged via Docker Compose and Nginx.",
      limitationsAndFuture: [
        "All reported numbers reflect synthetic OpenCV-generated substrates rather than real-world MVTec AD or production factory benchmarks.",
        "Thresholds for PatchCore anomaly classification should be calibrated on a dedicated validation split rather than the final evaluation pool, and YOLO should be evaluated on a larger held-out test set.",
      ],
    },
  },
  {
    slug: "neuralsearch",
    index: "03",
    title: "NeuralSearch",
    subtitle: "Enterprise AI Knowledge & Research Assistant",
    domain: "Hybrid RAG & Grounded LLMs",
    statusLabel: "Local Full-Stack Prototype • Hybrid RAG Architecture",
    problemStatement:
      "Retrieve relevant technical passages across multi-format documents and generate page-cited answers while abstaining when supporting context is missing.",
    implementationSummary:
      "Two-stage hybrid retrieval assistant combining SentenceTransformers dense embeddings, BM25 lexical search, Reciprocal Rank Fusion, cross-encoder reranking, citation extraction, lexical-anchor abstention guardrails, multi-provider LLM routing, and a built-in evaluation harness.",
    technologies: [
      "Python",
      "SentenceTransformers",
      "PyTorch",
      "rank-bm25",
      "Scikit-learn",
      "pypdf",
      "python-docx",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL / SQLite",
      "OpenAI / Multi-LLM",
      "React 18",
      "Tailwind CSS",
      "Docker Compose",
      "Pytest",
    ],
    metrics: [
      {
        label: "Stage 1 Hybrid Retrieval",
        value: "Dense + BM25",
        context: "all-MiniLM-L6-v2 cosine search + rank-bm25 Okapi + RRF",
      },
      {
        label: "Stage 2 Reranker",
        value: "Cross-Encoder",
        context: "ms-marco-MiniLM-L-6-v2 joint query-passage scoring",
      },
      {
        label: "Grounding & Guardrails",
        value: "Cited + Abstain",
        context: "Score cutoff (< 0.28), lexical anchor & [Doc, p.X] parser",
      },
      {
        label: "Modular Stack",
        value: "5 LLMs • 3 Chunkers",
        context: "OpenAI, Gemini, Anthropic, Ollama, Mock; 3 chunking modes",
      },
    ],
    testSummary:
      "Automated test files in backend/tests/ cover PDF/DOCX/TXT loaders, chunkers, vector/BM25 index lifecycle, evaluation metric helpers, and FastAPI routes (16 tests documented in project README).",
    githubUrl: "https://github.com/Soham0703/NeuralSearch-",
    liveDemoUrl: null, // Configure your live demo URL if deployed
    demoStatusNote: "Not deployed (runs locally via FastAPI + Docker Compose)",
    recommendedPlatform: "Render / Hugging Face Spaces (Python + SentenceTransformers)",
    architectureStages: [
      {
        step: "01",
        title: "Document Ingestion & Chunking",
        component: "pypdf + python-docx + 3 Chunking Modes",
        details: [
          "Extracts PDF, DOCX, and TXT with physical page-number metadata",
          "Supports Recursive Character, Page-Preserving, and Semantic chunkers",
          "Supports document deletion, re-indexing, and full index rebuilds",
        ],
      },
      {
        step: "02",
        title: "Two-Stage Hybrid Retrieval",
        component: "all-MiniLM-L6-v2 + BM25 Okapi + RRF",
        details: [
          "Normalized dense vector cosine similarity search",
          "Sparse rank-bm25 Okapi retrieval for acronyms & technical terms",
          "Reciprocal Rank Fusion (RRF) + convex score blending",
        ],
      },
      {
        step: "03",
        title: "Reranking, Citations & Guardrails",
        component: "ms-marco-MiniLM-L-6-v2 + Citation Engine",
        details: [
          "Cross-attention reranking over candidate passages",
          "Abstains when top score < 0.28 or query tokens lack passage overlap",
          "Extracts and validates inline [Document, p.X] source citations",
        ],
      },
      {
        step: "04",
        title: "Multi-LLM Routing & Workspace",
        component: "OpenAI / Gemini / Anthropic / Ollama / Mock",
        details: [
          "Provider factory supporting cloud APIs, local Ollama, and offline mock",
          "Multi-turn chat, paper comparison matrix, summarizer & fact extractor",
          "Implemented BenchmarkRunner & /api/eval/benchmark harness for Recall@K/MRR",
        ],
      },
    ],
    deepDive: {
      businessContext:
        "Dense vector search alone can miss exact acronyms and technical terms while unguarded RAG prompts risk fabricating claims when corpus coverage is thin. NeuralSearch pairs hybrid lexical-semantic retrieval with explicit abstention checks and page-level citation parsing.",
      datasetAndProcessing:
        "Ingests PDF, DOCX, and TXT files via pypdf and python-docx, preserving physical page numbers on each chunk alongside SQLite/PostgreSQL metadata and persisted vector/BM25 index files.",
      featureEngineering:
        "Implements three chunking strategies—Recursive Character, Page-Preserving (isolating chunks within page boundaries), and Semantic Paragraph—paired with normalized all-MiniLM-L6-v2 dense vectors and tokenized BM25Okapi corpora.",
      modelArchitecture:
        "Stage 1 fuses dense cosine similarity and sparse BM25 scores via Reciprocal Rank Fusion and convex weighting; Stage 2 re-scores top candidates using cross-encoder/ms-marco-MiniLM-L-6-v2 before checking score/lexical-anchor guardrails and routing grounded prompts to OpenAI, Gemini, Anthropic, Ollama, or an offline heuristic MockLLMProvider.",
      evaluationMethodology:
        "Includes an implemented evaluation harness (BenchmarkRunner, RetrievalEvaluator, RAGMetricsEvaluator, and /api/eval/benchmark) computing Recall@K, MRR, NDCG@K, word-overlap groundedness, and embedding-based answer relevance over an 8-query starter dataset.",
      engineeringTradeoffs:
        "An extractive offline MockLLMProvider allows zero-cost testing of the retrieval and citation pipeline without external API keys. Note that the built-in BenchmarkRunner currently serves as an inspection harness rather than an empirical ablation benchmark: it does not re-index documents across chunk-strategy loop iterations, its is_hit helper falls back to document-name matching, and two queries in the 8-query starter set reference filenames absent from sample_data/.",
      deploymentStack:
        "FastAPI + SQLAlchemy backend (PostgreSQL 16 / SQLite), SentenceTransformers + PyTorch retrieval core, and a React 18 + Tailwind CSS workspace containerized with Docker Compose.",
      limitationsAndFuture: [
        "Production retrieval and generation quality requires benchmarking with a live LLM provider on a larger, domain-specific ground-truth corpus with strict passage-level matching and per-strategy re-indexing.",
        "Bundling SentenceTransformers and Cross-Encoder weights increases container memory requirements (~500MB+).",
      ],
    },
  },
  {
    slug: "predictiq",
    index: "04",
    title: "PredictIQ",
    subtitle: "Intelligent Predictive Maintenance & Failure Forecasting",
    domain: "Time-Series ML & Prognostics",
    statusLabel: "Local Full-Stack Prototype • NASA C-MAPSS FD001",
    problemStatement:
      "Forecast Remaining Useful Life (RUL) and early failure probabilities across commercial turbofan fleets using strictly causal sensor pipelines.",
    implementationSummary:
      "Prognostics platform benchmarked on the official NASA C-MAPSS FD001 dataset, comparing Ridge/Random Forest/XGBoost models against a dual-head PyTorch Time-Series LSTM, paired with Isolation Forest anomaly scoring and TreeSHAP prescriptive hangar work orders.",
    technologies: [
      "Python",
      "PyTorch",
      "XGBoost",
      "Scikit-learn",
      "SHAP",
      "Pandas & NumPy",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL / SQLite",
      "React 18",
      "Tailwind CSS",
      "Recharts",
      "Docker Compose",
      "Pytest",
    ],
    metrics: [
      {
        label: "LSTM Test RUL RMSE",
        value: "16.03 cycles",
        context: "12.03 MAE on official 100-engine NASA FD001 test fleet",
      },
      {
        label: "LSTM Test ROC-AUC",
        value: "0.9936",
        context: "Official FD001 test fleet (Ridge/LogReg baseline: 0.9995)",
      },
      {
        label: "Test NASA Score",
        value: "427.80",
        context: "Official FD001 test fleet (XGBoost: 666.33; Ridge: 360.39)",
      },
      {
        label: "Val Anomaly Detection",
        value: "100.0% (Val)",
        context: "Engines 81–100 at RUL ≤ 20 (7.0% nominal FAR at t ≤ 25)",
      },
    ],
    testSummary:
      "Automated test files in backend/tests/ cover preprocessing/sequence generation, NASA asymmetric scoring, LSTM forward pass, anomaly scoring, SHAP diagnostics, and FastAPI endpoints.",
    githubUrl: "https://github.com/Soham0703/PredictIQ",
    liveDemoUrl: "https://predictiq-frontend-r52y.onrender.com/",
    demoStatusNote: "Live Demo Deployed on Render",
    recommendedPlatform: "Render / Railway (FastAPI + PyTorch) + PostgreSQL",
    architectureStages: [
      {
        step: "01",
        title: "Unit-Aware Telemetry Pipeline",
        component: "NASA C-MAPSS FD001 (15 Active Sensors)",
        details: [
          "100 train engines (20,631 cycles) & 100 official test engines (13,096 cycles)",
          "Drops 7 constant channels; computes causal backward rolling stats & lag diffs",
          "Unit-aware split (Units 1–80 train, 81–100 val) with RobustScaler fit on train",
        ],
      },
      {
        step: "02",
        title: "Dual-Head Time-Series & Tree Core",
        component: "PyTorch 2-Layer LSTM + XGBoost + Ridge",
        details: [
          "Piecewise-linear RUL target clipped at 125 cycles + 30-cycle failure flag",
          "30-step stacked LSTM (hidden 64, dropout 0.2) with MSE + 30×BCE loss",
          "XGBoost (200 trees, depth 5) & Ridge/Logistic baseline comparisons",
        ],
      },
      {
        step: "03",
        title: "Healthy-Envelope Anomaly Engine",
        component: "Isolation Forest (Calibrated on t ≤ 25)",
        details: [
          "Calibrated strictly on early nominal cycles (t ≤ 25) of train Units 1–80",
          "Evaluated on validation Units 81–100 (0.2955 nominal vs. 0.993 failing mean)",
          "Threshold (≥ 0.60) flagged 1,130 cycle alerts across the 13,096 test cycles",
        ],
      },
      {
        step: "04",
        title: "SHAP Diagnostics & Fleet Playback",
        component: "FastAPI + PostgreSQL + React 18 / Recharts",
        details: [
          "Maps TreeSHAP attributions to HPC, LPT, core spool & combustor checks",
          "Generates concrete borescope and vane inspection work orders",
          "Live cycle playback simulator across 100 turbofan units",
        ],
      },
    ],
    deepDive: {
      businessContext:
        "In aeronautical maintenance, over-estimating remaining useful life risks in-flight failure while under-estimating triggers unnecessary teardowns. PredictIQ pairs RUL regression and 30-cycle failure classification with NASA's asymmetric scoring function and physics-mapped diagnostics.",
      datasetAndProcessing:
        "Trained and evaluated on the official NASA C-MAPSS FD001 raw files (100 run-to-failure training engines, 100 truncated test engines with official RUL_FD001.txt ground truth). Out of 21 sensors and 3 operating settings, 7 zero-variance columns are dropped, retaining 15 active sensors plus 2 operating settings.",
      featureEngineering:
        "Computes strictly causal backward rolling statistics (windows 5, 15, 30: mean, std, min, max) and lag differences (steps 5, 15) per engine unit via groupby('unit_nr'), normalized with RobustScaler fitted exclusively on training Units 1–80.",
      modelArchitecture:
        "Benchmarks Ridge/Logistic baselines, Random Forest, XGBoost (200 estimators), an Isolation Forest calibrated on healthy early cycles (t ≤ 25), and a 2-layer PyTorch LSTM (30-cycle sequences, hidden dim 64) trained with checkpoint selection on validation loss (Units 81–100).",
      evaluationMethodology:
        "Official test evaluation runs at the final recorded cycle of all 100 engines in test_FD001.txt: PyTorch LSTM achieved 16.03 RMSE, 12.03 MAE, 427.80 NASA Score, and 0.9936 ROC-AUC (0.8444 F1), while Ridge + Logistic achieved 15.48 RMSE, 360.39 NASA Score, and 0.9995 ROC-AUC (0.9362 F1). Separately, Isolation Forest anomaly metrics (100.0% detection at RUL ≤ 20 and 7.0% false alarm rate at t ≤ 25) were measured on validation Units 81–100.",
      engineeringTradeoffs:
        "Reporting the Linear Baseline alongside LSTM and XGBoost transparently shows that on single-regime FD001, regularized linear models remain highly competitive (360.39 NASA score) while the multi-task LSTM achieves the lowest MAE (12.03 cycles) across sequential trajectories.",
      deploymentStack:
        "FastAPI + Pydantic + SQLAlchemy backend (PostgreSQL 15 / SQLite) driving a React 18 + Tailwind CSS + Recharts fleet dashboard with live cycle simulation, SHAP waterfalls, and maintenance alert acknowledgment.",
      limitationsAndFuture: [
        "Benchmarked on FD001 (single sea-level operating regime, single HPC degradation mode); multi-regime FD002/FD004 requires regime-adaptive normalization, and PyTorch LSTM training lacks an explicit random seed for bit-exact retraining.",
        "Planned extensions include Physics-Informed Neural Network (PINN) thermodynamic constraints, probabilistic RUL uncertainty bounds, and Kafka/MQTT streaming ingestion.",
      ],
    },
  },
  {
    slug: "scholargpt",
    index: "05",
    title: "ScholarGPT",
    subtitle: "AI Research Intelligence Platform for Multi-Paper RAG",
    domain: "Multi-Hop RAG & Research Intelligence",
    statusLabel: "Local Full-Stack Platform • Evaluated on CC BY 4.0 Corpus",
    problemStatement:
      "Enable researchers to analyze multiple scientific PDFs together—supporting bounded multi-hop question answering, structured cross-paper comparison, contradiction discovery, and persistent knowledge graphs with page-level citation verification.",
    implementationSummary:
      "Local-first research intelligence platform combining FastEmbed + FAISS dense retrieval, SQLite-versioned BM25 sparse search, Reciprocal Rank Fusion, FlashRank cross-encoder reranking, 2-hop query decomposition, an 8-dimension comparison engine, a guardrail-backed contradiction classifier, and a NetworkX knowledge graph behind a FastAPI and React 18 TypeScript workspace.",
    technologies: [
      "Python",
      "FastAPI",
      "FastEmbed (bge-small-en-v1.5)",
      "FAISS CPU",
      "rank-bm25",
      "FlashRank (TinyBERT)",
      "pypdfium2 & pdfplumber",
      "NetworkX",
      "SQLite (WAL)",
      "React 18 & TypeScript",
      "Vite & Tailwind CSS",
      "Gemini API (Optional)",
      "Pytest",
    ],
    metrics: [
      {
        label: "Multi-Hop Test Retrieval",
        value: "0.9643 Macro R@10",
        context:
          "Phase 4A 14-q answerable test split vs 0.9286 single-pass; micro target coverage 16/17 (0.9412) vs 15/17 (0.8824)",
      },
      {
        label: "Audited Test Retrieval",
        value: "0.9286 R@5 & R@10",
        context:
          "Phase 3.1 3-rep Hybrid+Rerank audit (0.7083 MRR@10); BM25-only led at 0.9643 R@10 & 0.8571 MRR@10",
      },
      {
        label: "Paper Comparison Audit",
        value: "18/18 Slots • 55/55 Attr",
        context:
          "Phase 4B 6-case benchmark: 2/2 Not-Reported checks, 1.00 citation validity, 0.9744 lexical token-overlap support (5/195 flagged)",
      },
      {
        label: "Knowledge Graph (Corpus)",
        value: "82 Nodes • 114 Edges",
        context:
          "Phase 4C 5-paper CC BY 4.0 graph: 100% node/edge chunk provenance & 0.0 duplicate entity rate",
      },
    ],
    testSummary:
      "69 passing automated backend pytest cases cover PDF validation/security, BM25 SQLite trigger cache invalidation, hybrid/multi-hop retrieval bounds, 8-dimension comparison auditing, contradiction guardrails, knowledge graph cleanup invariants, and read-only evaluation artifact endpoints, alongside TypeScript typechecking and production Vite build checks.",
    githubUrl: "https://github.com/Soham0703/ScholarGPT",
    liveDemoUrl: null,
    demoStatusNote: "Not deployed publicly (runs locally via FastAPI + Vite)",
    recommendedPlatform: "Local Execution / Split Web + Container API (Not Deployed)",
    architectureStages: [
      {
        step: "01",
        title: "Security-Hardened PDF Ingestion",
        component: "pypdfium2 + pdfplumber + Unicode Injection Scanner",
        details: [
          "Validates %PDF- file signatures, enforces size/page limits & deduplicates via SHA-256",
          "Extracts page-indexed prose with selective pdfplumber tables & section-aware 380-token chunks",
          "Flags invisible Unicode/instruction-like spans without silently deleting scientific content",
        ],
      },
      {
        step: "02",
        title: "Hybrid Retrieval, Reranking & Multi-Hop",
        component: "FAISS + BM25Okapi + RRF + FlashRank TinyBERT",
        details: [
          "Fuses 384-d FastEmbed (BAAI/bge-small-en-v1.5) cosine hits with cached BM25Okapi via RRF",
          "Cross-encoder reranking with ms-marco-TinyBERT-L-2-v2 & graceful RRF fallback",
          "Bounded 2-hop decomposition & bridge extraction with target-coverage completeness tracking",
        ],
      },
      {
        step: "03",
        title: "Evidence Fencing & Deterministic Verification",
        component: "CitationVerifier + Opt-In Gemini / Evidence-Only Router",
        details: [
          "Wraps retrieved text inside <untrusted_document_chunk> tags outside prompt authority",
          "Enforces [Paper Title, p. X] page-span verification & abstains when evidence is insufficient",
          "Defaults locally to Evidence-Only synthesis when Gemini is unconfigured, requested off, or HTTP 429",
        ],
      },
      {
        step: "04",
        title: "Comparison, Contradiction & Knowledge Graph UI",
        component: "FastAPI + SQLite + NetworkX + Route-Split React Workspace",
        details: [
          "8-dimension multi-paper matrix with explicit Not reported slots & cross-paper isolation",
          "5-category contradiction classifier with heuristic confidence & human-review guardrails",
          "Interactive SVG Knowledge Graph & Evaluation Lab inspecting Phase 3–4C artifacts",
        ],
      },
    ],
    deepDive: {
      businessContext:
        "Standard PDF chatbots rely on single-pass vector lookup and unverified summaries that conflate papers, hallucinate page numbers, or fabricate cross-paper conclusions. ScholarGPT frames multi-document literature analysis as an auditable pipeline where every claim, comparison cell, disagreement candidate, and graph edge remains traceable to exact chunks and page spans.",
      datasetAndProcessing:
        "Evaluated on a reproducible 5-paper Open-Access NLP/RAG corpus under CC BY 4.0 licenses (ACL Anthology: DPR, FiD, Prefix-Tuning, In-Context RALM, and RAGAS; 205 total chunks / 263,354 characters across 24 benchmark questions in eval_dataset v1.0.0: 8 dev / 16 test with 14 answerable and 2 unanswerable) plus dedicated Phase 4B (6-case comparison) and Phase 4C (8 controlled cases + 5-paper corpus) suites.",
      featureEngineering:
        "Combines L2-normalized 384-dimensional BAAI/bge-small-en-v1.5 ONNX embeddings (FastEmbed) with scientific tokenization for Okapi BM25 backed by SQLite corpus-version triggers. Section-aware chunking (380 target tokens, 60 overlap) preserves page_start/page_end and section headings, while Phase 4B/4C strip table-axis noise and bibliography blocks before extracting claims and canonical entities.",
      modelArchitecture:
        "Stage 1 runs workspace- or paper-scoped FAISS IndexFlatIP search and BM25Okapi fusion via Reciprocal Rank Fusion (rrf_k=60), followed by FlashRank TinyBERT reranking and optional bounded 2-hop subquery decomposition. Grounded QA, 8-dimension comparison, and contradiction discovery default to deterministic Evidence-Only synthesis; when a Google Gemini Free Tier API key is configured and Evidence-Only mode is disabled, ScholarGPT transmits only the current query, recent conversation turns (up to 4 turns / 300 chars each for follow-up rewriting), and budgeted retrieved PDF excerpts (<untrusted_document_chunk>) to Gemini, never forwarding document content to secondary fallback providers.",
      evaluationMethodology:
        "Evaluated across isolated phase artifacts in Evidence-Only mode without an LLM judge: Phase 3.1 (3 repetitions) separates cold-start overhead (103.85 ms reranker init, 68.86 ms BM25 build) from warm latencies; Phase 4A separates retrieval delta (0.9643 vs 0.9286 macro Recall@10; 16/17 vs 15/17 micro targets@10) from multi-target coverage audit; Phase 4B checks 18/18 expected slots, 55/55 attribution slots, 2/2 Not-Reported slots, and 195 cited sentences (0.9744 lexical token-overlap support, 5 cited-but-unsupported flags); Phase 4C separates 5-paper real corpus behavior (0 false direct contradictions across 12 candidates) from 8 synthetic controlled rule cases.",
      engineeringTradeoffs:
        "Honest ablation testing on eval_dataset v1.0.0 showed that lexical BM25-only outperformed Hybrid+Rerank on exact-term test MRR@10 (0.8571 vs 0.7083, driven by lexical phrasing overlap in the test set and TinyBERT rank shifts on passages like DPR's Related Work), and the 5-paper CC BY 4.0 corpus contains zero genuine direct contradictions—so real-corpus runs report contextual, apparent, or insufficient-evidence classifications rather than manufacturing conflicts.",
      deploymentStack:
        "Python 3.12 + FastAPI backend using SQLite (WAL mode with foreign keys and triggers), FAISS CPU, FastEmbed, FlashRank, pypdfium2, selective pdfplumber, and NetworkX, paired with a React 18 + TypeScript + Vite 6 + Tailwind CSS v4 frontend (route-split to a 25.84 kB main entry chunk) communicating over `/api` proxy without CORS workarounds.",
      limitationsAndFuture: [
        "Evaluation metrics were measured in Evidence-Only mode without an LLM judge (answer_faithfulness and answer_relevance remain unmeasured), and Phase 4B lexical claim support / Phase 4C confidence scores (deterministic_heuristic_uncalibrated) do not establish semantic entailment or calibrated probability.",
        "eval_dataset v1.0.0 is small (8 dev / 16 test questions) with notable lexical term overlap, and Phase 4C's 1.00 controlled accuracy (c4c-01..08) reflects synthetic rule-boundary verification rather than unseen real-world generalization.",
        "Live end-to-end runs exercised local Evidence-Only mode (Gemini fallback and HTTP 429 handling are verified via mocked unit tests), and interactive knowledge-graph canvas rendering caps at 160 nodes to avoid overlap.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: ProjectSlug): {
  previous: ProjectItem;
  next: ProjectItem;
} {
  const index = projectsData.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous =
    projectsData[(safeIndex - 1 + projectsData.length) % projectsData.length];
  const next = projectsData[(safeIndex + 1) % projectsData.length];
  return { previous, next };
}
