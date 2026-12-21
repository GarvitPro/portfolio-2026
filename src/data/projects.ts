export interface ProjectMetric {
  label: string;
  value: string;
  note: string;
}

export const transactionApi = {
  title: "Transaction Risk API",
  url: "https://github.com/GarvitPro/fraud-risk-scoring-engine/blob/backend-api/app.py",
  summary:
    "Garvit built a separate Flask prototype that accepts transaction details and returns a score and a flag. The score starts at 0.1 and rises to 0.4 above 50,000. The flag requires a score above 0.5, so it stays false. A different contributor authored the ML branch.",
};
export interface ProjectEntry {
  slug: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  statusBadge: string;
  theme: "dark" | "paper";
  githubUrl?: string;
  demoUrl?: string;
  demoOperational?: boolean;
  technologies: string[];
  summary: string;
  technicalDetails: string[];
  metrics?: ProjectMetric[];
  related?: typeof transactionApi;
  sources?: { label: string; url: string }[];
  visualType:
    | "rocket"
    | "clipy"
    | "notebooks"
    | "pruning"
    | "atomquest"
    | "fraud"
    | "deepsafe"
    | "fitness";
  visualDisclaimer: string;
  caseStudy: {
    overview: string;
    problem: string;
    approach: string;
    architectureSteps: { step: string; title: string; detail: string }[];
    implementation: string[];
    outcomes: string[];
    reflections: string[];
  };
}

export const projectsData: ProjectEntry[] = [
  {
    slug: "self-pruning-neural-network",
    index: "01",
    title: "SELF-PRUNING NEURAL NETWORK",
    subtitle: "Learnable Gating & Sparsity Regularization on CIFAR-10",
    category: "Deep Learning / AI Research",
    statusBadge: "Documented Research Experiment",
    theme: "dark",
    githubUrl: "https://github.com/GarvitPro/self-pruning-network",
    technologies: [
      "Python",
      "PyTorch",
      "Neural Networks",
      "CIFAR-10",
      "Sparsity Regularization",
    ],
    summary:
      "Implemented a self-pruning neural network to explore how learnable gates and sparsity regularization influence neural network complexity and classification performance.",
    technicalDetails: [
      "Implements a feed-forward classifier trained and evaluated on the CIFAR-10 dataset.",
      "Custom PrunableLinear layers introduce learnable gate scores for individual weights.",
      "A sigmoid transformation produces gate values that control the effective weights used by the network.",
      "An L1 sparsity penalty encourages gates to reduce the influence of less useful connections.",
      "Experiments investigate how different regularization strengths affect classification accuracy and sparsity.",
    ],
    metrics: [
      {
        label: "Regularization Strength",
        value: "λ = 1e-4",
        note: "Documented report benchmark configuration",
      },
      {
        label: "Test Accuracy",
        value: "54.19%",
        note: "Evaluated on CIFAR-10 test split at λ = 1e-4",
      },
      {
        label: "Achieved Sparsity",
        value: "33.42%",
        note: "Pruned weight connections documented in report",
      },
    ],
    visualType: "pruning",
    visualDisclaimer:
      "FIG 04.01 — ILLUSTRATIVE DIAGRAM OF LEARNABLE GATE PRUNING METHOD (W_eff = W ⊙ σ(g)); METRICS REFLECT DOCUMENTED λ = 1e-4 EXPERIMENT.",
    caseStudy: {
      overview:
        "An experimental PyTorch investigation into self-pruning neural architectures using continuous learnable gate parameters and L1 sparsity regularization on CIFAR-10.",
      problem:
        "Neural networks can contain many parameters. This experiment investigates whether learned gating can increase sparsity while retaining useful predictive performance.",
      approach:
        "Build a custom gate-controlled neural network in PyTorch using custom PrunableLinear layers and evaluate different sparsity penalties across controlled training runs.",
      architectureSteps: [
        {
          step: "01",
          title: "CIFAR-10 Input Vectorization",
          detail:
            "32×32×3 RGB image tensors flattened and normalized for feed-forward classification.",
        },
        {
          step: "02",
          title: "PrunableLinear Gated Weights",
          detail:
            "Each weight matrix W is paired with learnable gate parameters g, producing effective weights via sigmoid gating σ(g).",
        },
        {
          step: "03",
          title: "Joint Cross-Entropy + L1 Gate Penalty",
          detail:
            "Loss function combines classification loss with λ · ||σ(g)||₁ to drive non-essential connection gates toward zero.",
        },
        {
          step: "04",
          title: "Threshold Pruning & Evaluation",
          detail:
            "At λ = 1e-4, documented test accuracy reaches 54.19% while achieving 33.42% weight sparsity.",
        },
      ],
      implementation: [
        "Designed custom PyTorch nn.Module subclass (PrunableLinear) maintaining separate weight and gate parameter tensors.",
        "Applied sigmoid activation to gate scores during the forward pass to compute effective weights dynamically.",
        "Formulated an L1 regularization term over active gate probabilities scaled by hyperparameter lambda (λ).",
        "Evaluated sparsity-versus-accuracy trade-offs across multiple regularization settings on the CIFAR-10 benchmark.",
      ],
      outcomes: [
        "Documented experimental result at λ = 1e-4: 54.19% test accuracy on CIFAR-10 with 33.42% connection sparsity.",
        "Demonstrated how learnable gating integrates directly into gradient-based optimization without manual layer-by-layer heuristics.",
        "Established clear empirical trade-off curves showing how stronger L1 penalties increase sparsity while impacting classification capacity.",
      ],
      reflections: [
        "Balancing task loss against sparsity regularization requires careful schedule tuning so gates do not collapse before features stabilize.",
        "Future extensions could apply PrunableConv2d layers to convolutional backbones for higher baseline vision accuracy on CIFAR-10.",
      ],
    },
  },
  {
    slug: "atomquest",
    index: "02",
    title: "ATOMQUEST",
    subtitle: "Goal Setting & Tracking Portal",
    category: "Full-Stack / Enterprise Software",
    statusBadge: "Hackathon Application & Interactive Demo",
    theme: "paper",
    githubUrl: "https://github.com/GarvitPro/atomquest-hackathon-submit",
    demoUrl: "https://atomquest-eight.vercel.app",
    demoOperational: true,
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "NextAuth",
      "Recharts",
      "React Hook Form",
      "Zod",
    ],
    summary:
      "Developed a hackathon-based organizational goal-setting and tracking portal that brings together employee workflows, manager approvals, quarterly achievement tracking, and analytics.",
    technicalDetails: [
      "Built a Next.js and TypeScript web application modeling organizational goal lifecycles across Employee, Manager, and HR personas.",
      "Implemented structured goal creation and validation with React Hook Form and Zod schemas.",
      "Created manager approval workflows, quarterly achievement tracking views, audit logging, and notification feeds.",
      "Integrated Recharts data visualization dashboards and CSV/XLSX reporting export features.",
      "Distinguishes implemented client/demo workflow functionality from architecture prepared for future database-backed enterprise deployment.",
    ],
    visualType: "atomquest",
    visualDisclaimer:
      "FIG 04.02 — EDITORIAL INTERFACE SCHEMATIC OF THE HACKATHON DEMONSTRATION PORTAL (EMPLOYEE → MANAGER → HR WORKFLOWS).",
    caseStudy: {
      overview:
        "A hackathon-built organizational goal-setting and performance tracking portal integrating role-based workflows, approvals, analytics dashboards, and structured exports.",
      problem:
        "Organizational goal tracking often fragments across spreadsheets and disconnected approval chains, making quarterly progress visibility and auditability difficult for employees, managers, and HR teams.",
      approach:
        "Design a unified Next.js + TypeScript portal with strict Zod schema validation, role-based demonstration workflows, interactive Recharts analytics, and tabular export utilities.",
      architectureSteps: [
        {
          step: "01",
          title: "Role-Scoped Entry & Session Context",
          detail:
            "NextAuth-configured architecture supporting distinct views for Employees, Managers, and HR Administrators.",
        },
        {
          step: "02",
          title: "Validated Goal Authoring",
          detail:
            "React Hook Form + Zod validation enforces structured objectives, quarterly milestones, and measurable weightings.",
        },
        {
          step: "03",
          title: "Approval & Audit Pipeline",
          detail:
            "Manager review queues with status transitions, timestamped audit logs, and automated workflow notifications.",
        },
        {
          step: "04",
          title: "Analytics & Tabular Exports",
          detail:
            "Recharts visual reporting paired with CSV/XLSX data export for administrative review.",
        },
      ],
      implementation: [
        "Developed modular Next.js App Router views with TypeScript interfaces for goals, approvals, audit trails, and notifications.",
        "Built interactive analytics dashboards using Recharts to visualize goal completion distributions across quarters.",
        "Implemented form validation rules with Zod and React Hook Form to prevent malformed goal submissions.",
        "Engineered CSV/XLSX export capabilities and documented the boundary between the hackathon demonstration layer and future persistent database integration.",
      ],
      outcomes: [
        "Delivered a complete, deployable hackathon prototype hosted on Vercel demonstrating multi-role organizational workflows.",
        "Combined clean UI engineering with practical enterprise concepts like audit logs, manager sign-offs, and exportable reports.",
      ],
      reflections: [
        "Building for a hackathon highlighted the value of end-to-end workflow clarity—showing how data moves from an employee submission to a manager's approval queue.",
        "Next architectural steps involve connecting the demonstration state layer to a production PostgreSQL/Prisma persistence backend.",
      ],
    },
  },
  {
    slug: "credit-card-fraud-detection",
    related: transactionApi,
    index: "03",
    title: "CREDIT CARD FRAUD DETECTION",
    subtitle: "Imbalance-Aware Classification on Transactional Data",
    category: "Machine Learning / Financial Technology",
    statusBadge: "Machine Learning Experiment",
    theme: "dark",
    githubUrl: "https://github.com/GarvitPro/Credit-Card-Fault-Detection",
    technologies: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "SMOTE",
      "Pandas",
      "NumPy",
    ],
    summary:
      "Developed and evaluated machine learning approaches for detecting potentially fraudulent credit card transactions in highly imbalanced transactional datasets.",
    technicalDetails: [
      "Addresses extreme class imbalance in financial transaction datasets where fraudulent instances represent a tiny fraction of records.",
      "Performs exploratory data analysis, data preprocessing, and feature scaling on numerical transaction features.",
      "Applies SMOTE (Synthetic Minority Over-sampling Technique) to address minority class under-representation during training.",
      "Trains and compares classification models including Random Forest classifiers.",
      "Evaluates performance using fraud-relevant metrics: precision, recall, F1-score, ROC-AUC, and confusion matrices rather than raw accuracy alone.",
    ],
    visualType: "fraud",
    visualDisclaimer:
      "FIG 04.03 — ILLUSTRATIVE ANIMATION OF CLASS-IMBALANCE CLUSTERING, SMOTE RESAMPLING & DECISION BOUNDARY PARTITIONING.",
    caseStudy: {
      overview:
        "A supervised machine learning workflow investigating class-imbalance mitigation and ensemble classification for detecting anomalous financial transactions.",
      problem:
        "Fraudulent transactions are uncommon compared with legitimate transactions, making classification challenging and rendering naive accuracy metrics misleading.",
      approach:
        "Prepare transaction data, address class imbalance with SMOTE, train ensemble classification models, and evaluate performance with precision, recall, F1-score, ROC-AUC, and confusion matrices.",
      architectureSteps: [
        {
          step: "01",
          title: "Exploratory Data Analysis & Scaling",
          detail:
            "Inspect feature distributions, normalize transaction amount and time variables, and isolate class skew.",
        },
        {
          step: "02",
          title: "SMOTE Minority Resampling",
          detail:
            "Synthesize balanced training distributions in feature space to prevent majority-class dominance.",
        },
        {
          step: "03",
          title: "Random Forest & Model Comparison",
          detail:
            "Fit ensemble tree classifiers and benchmark against baseline classification approaches.",
        },
        {
          step: "04",
          title: "Imbalance-Aware Evaluation",
          detail:
            "Analyze Confusion Matrices, Precision-Recall balance, F1-score, and ROC-AUC curves.",
        },
      ],
      implementation: [
        "Executed data preprocessing and feature scaling pipelines using Pandas, NumPy, and Scikit-learn.",
        "Integrated SMOTE from imbalanced-learn within the training workflow to mitigate severe majority-class bias.",
        "Trained Random Forest classifiers and compared decision behavior across resampled and baseline splits.",
        "Structured evaluation around confusion matrices, precision, recall, F1-score, and ROC-AUC to reflect the operational cost of false negatives versus false positives.",
      ],
      outcomes: [
        "Produced a complete, reproducible machine learning experiment demonstrating imbalance-aware classification methodology.",
        "Highlighted why recall, precision, F1-score, and ROC-AUC are essential when evaluating rare-event detection models.",
      ],
      reflections: [
        "Resampling must be strictly confined to training partitions to prevent data leakage into validation and test sets.",
        "Future work includes cost-sensitive threshold tuning and gradient-boosted trees with calibrated probability outputs.",
      ],
    },
  },
  {
    slug: "deepsafe",
    index: "04",
    title: "DEEPSAFE",
    subtitle: "Deepfake Detection Research Prototype",
    category: "Computer Vision / Deep Learning",
    statusBadge: "Research Prototype (Training Pipeline + Demo UI)",
    theme: "dark",
    githubUrl: "https://github.com/GarvitPro/DeepSafe-AI-Fake-Detection",
    technologies: ["Python", "OpenCV", "TensorFlow", "Streamlit", "NumPy"],
    summary:
      "Developed a computer vision research prototype exploring facial-media preprocessing and deepfake classification using a CNN-based training pipeline and an interactive demonstration interface.",
    technicalDetails: [
      "Implements automated face detection and region-of-interest extraction using OpenCV.",
      "Includes image preprocessing utilities and CNN model architecture/training scripts built with TensorFlow.",
      "Provides a Streamlit web interface for demonstrating the upload and inspection workflow.",
      "Transparency Note: The repository contains the CNN model-training code and OpenCV preprocessing pipeline, while the current Streamlit demonstration UI generates simulated predictions rather than performing validated trained-model inference.",
    ],
    visualType: "deepsafe",
    visualDisclaimer:
      "FIG 04.04 — ORIGINAL ABSTRACT WIREFRAME LANDMARK & PREPROCESSING SCHEMATIC. PROTOTYPE UI CURRENTLY USES SIMULATED DEMO OUTPUTS.",
    caseStudy: {
      overview:
        "An exploratory computer vision prototype combining OpenCV facial extraction, TensorFlow CNN training scripts, and a Streamlit demonstration frontend.",
      problem:
        "Synthetic facial media requires structured preprocessing pipelines that can isolate facial regions consistently before feeding frames into convolutional classification architectures.",
      approach:
        "Build a modular Python pipeline combining OpenCV face localization and cropping with a TensorFlow CNN training architecture, paired with an interactive Streamlit prototype interface.",
      architectureSteps: [
        {
          step: "01",
          title: "Media Ingestion & Frame Decoding",
          detail:
            "Load input imagery and convert color spaces into normalized NumPy arrays.",
        },
        {
          step: "02",
          title: "OpenCV Face Localization & Cropping",
          detail:
            "Detect facial bounding boxes, extract aligned face regions, and resize tensors for CNN input.",
        },
        {
          step: "03",
          title: "TensorFlow CNN Training Pipeline",
          detail:
            "Convolutional feature extraction layers and binary classification head coded in TensorFlow.",
        },
        {
          step: "04",
          title: "Streamlit Demonstration Interface",
          detail:
            "Interactive prototype UI illustrating the user flow (currently operating with simulated demonstration predictions).",
        },
      ],
      implementation: [
        "Programmed OpenCV face-detection and image-preprocessing routines to isolate facial crops from raw input images.",
        "Authored TensorFlow convolutional neural network architecture and training pipeline scripts for real-versus-synthetic classification experiments.",
        "Built a Streamlit interactive prototype interface to demonstrate the end-to-end inspection workflow.",
        "Documented the current engineering state transparently: separating the implemented training/preprocessing code from the Streamlit demonstration layer's simulated predictions.",
      ],
      outcomes: [
        "Established a working computer vision preprocessing and CNN training codebase in Python, OpenCV, and TensorFlow.",
        "Created an interactive Streamlit demonstration interface for presenting the deepfake inspection workflow concept.",
      ],
      reflections: [
        "Bridging the gap between offline CNN training scripts and production inference requires serializing validated model checkpoints and benchmarking generalization across unseen compression artifacts.",
        "Next engineering milestone is replacing the Streamlit demo's simulated prediction step with live inference against a validated model checkpoint.",
      ],
    },
  },
  {
    slug: "fitness-lifestyle-impact-analyzer",
    index: "05",
    title: "FITNESS LIFESTYLE IMPACT ANALYZER",
    subtitle: "Full-Stack Lifestyle Analytics & Visual Reporting",
    category: "Full Stack / Data Visualization",
    statusBadge: "Full-Stack Analytics Application",
    theme: "paper",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tableau",
    ],
    summary:
      "Developed a fitness and lifestyle analytics application combining full-stack web development with data visualization to make lifestyle-related information easier to understand.",
    technicalDetails: [
      "Built interactive frontend application components using React and TypeScript.",
      "Developed RESTful backend services using Node.js and Express.",
      "Used PostgreSQL for structured relational application data management.",
      "Incorporated Tableau dashboards for visual reporting and multidimensional exploration.",
      "Designed reporting interfaces to support clear data interpretation across lifestyle metrics.",
    ],
    visualType: "fitness",
    visualDisclaimer:
      "FIG 04.05 — ILLUSTRATIVE ANALYTICS DASHBOARD SCHEMATIC (REACT + NODE/EXPRESS + POSTGRESQL + TABLEAU REPORTING).",
    caseStudy: {
      overview:
        "A full-stack analytics and visual reporting application uniting a React + TypeScript frontend, Node.js/Express API, PostgreSQL database, and Tableau dashboards.",
      problem:
        "Raw lifestyle and activity logs are difficult to interpret in isolation without structured relational storage and clear visual reporting interfaces.",
      approach:
        "Combine a type-safe React + TypeScript web interface and Node.js/Express + PostgreSQL backend with Tableau visual reporting dashboards.",
      architectureSteps: [
        {
          step: "01",
          title: "React & TypeScript Frontend",
          detail:
            "Structured input views and modular dashboard containers built with strongly typed components.",
        },
        {
          step: "02",
          title: "Node.js & Express API Layer",
          detail:
            "Backend routing and controller logic handling data ingestion and query aggregation.",
        },
        {
          step: "03",
          title: "PostgreSQL Relational Storage",
          detail:
            "Normalized relational schema managing structured lifestyle and activity attributes.",
        },
        {
          step: "04",
          title: "Tableau Visual Reporting",
          detail:
            "Interactive analytical views designed to surface patterns and support data interpretation.",
        },
      ],
      implementation: [
        "Engineered frontend interfaces in React and TypeScript to capture and present lifestyle analytics cleanly.",
        "Constructed backend endpoints with Node.js and Express connected to a PostgreSQL relational database.",
        "Integrated Tableau dashboards to provide visual reporting and exploratory data analysis views.",
      ],
      outcomes: [
        "Demonstrated end-to-end integration across frontend web development, relational database management, and BI data visualization.",
        "Created an accessible reporting structure that translates tabular lifestyle records into visual trends.",
      ],
      reflections: [
        "Pairing custom full-stack applications with dedicated visualization tools like Tableau accelerates analytical reporting while maintaining application flexibility.",
      ],
    },
  },
  {
    slug: "clipy",
    index: "06",
    title: "Clipy",
    subtitle: "Multilingual transcripts and cancellable speech model downloads",
    category: "Open source / Desktop engineering",
    statusBadge: "Two fixes in my fork",
    theme: "paper",
    githubUrl: "https://github.com/GarvitPro/clipy",
    technologies: ["TypeScript", "React", "Rust", "Tauri"],
    summary:
      "Garvit contributed two fixes in his fork of Clipy, an open-source screen recorder. He corrected transcript spacing and added a keyboard-accessible way to cancel speech model downloads.",
    technicalDetails: [
      "A language-aware separator handles Japanese, Chinese, Thai, Lao, Burmese, Khmer and Tibetan across Deepgram, ElevenLabs and AssemblyAI.",
      "The React settings panel handles cancellation separately from errors. The Rust backend removes the download job before sending the final progress event.",
    ],
    visualType: "clipy",
    visualDisclaimer: "",
    sources: [
      {
        label: "Transcript spacing",
        url: "https://github.com/GarvitPro/clipy/commit/675d1431f5f9efa8875992d4880c6ae01aee8b13",
      },
      {
        label: "Download cancellation",
        url: "https://github.com/GarvitPro/clipy/commit/479886d85008b9389612baf69839713da25d4ba4",
      },
    ],
    caseStudy: {
      overview:
        "I worked on two issues in my fork of Clipy, an open-source screen recorder. One affected how people read transcripts. The other affected how they manage speech models on their device.",
      problem:
        "Clipy inserted spaces between every pair of words, even in Japanese transcripts. In the desktop app, people could start a speech model download but had no visible control to stop it.",
      approach:
        "I moved the spacing decision into a shared helper and connected the desktop download controls to the cancellation path in the Rust backend.",
      architectureSteps: [
        {
          step: "01",
          title: "Choose the separator",
          detail:
            "The helper reads the primary language code, so ja-JP and ja use the same rule. It joins tokens without spaces for seven languages and defaults to spaces for unknown languages.",
        },
        {
          step: "02",
          title: "Apply the rule across providers",
          detail:
            "Deepgram, ElevenLabs and AssemblyAI pass the separator to the same transcript grouping function.",
        },
        {
          step: "03",
          title: "Keep the download state consistent",
          detail:
            "The backend clears the job before it reports completion or cancellation. The desktop interface can then return the row to its initial state.",
        },
      ],
      implementation: [
        "Added unit tests for language tags and provider tests with simulated Japanese responses.",
        "Added a keyboard-accessible Cancel button alongside the progress indicator.",
      ],
      outcomes: [
        "In the fork, Japanese transcripts no longer acquire extra spaces between tokens. English keeps its usual spacing.",
        "Cancelling a download resets the model row without showing an error.",
      ],
      reflections: [
        "A small formatting assumption can affect every transcription provider. Keeping the decision in one place makes the behavior easier to test.",
      ],
    },
  },
  {
    slug: "data-science-notebooks",
    index: "07",
    title: "Data Science Notebooks",
    subtitle:
      "Missing data in Titanic and housing records, plus restaurant tipping patterns",
    category: "Data science / Exploratory analysis",
    statusBadge: "Notebook collection",
    theme: "paper",
    githubUrl:
      "https://github.com/GarvitPro/data-science-numpy-panda-solutions",
    technologies: [
      "Python",
      "NumPy",
      "Pandas",
      "Seaborn",
      "Matplotlib",
      "Google Colab",
      "Jupyter Notebook",
    ],
    summary:
      "Garvit explored missing values in Titanic and house price records, then used Seaborn and Matplotlib to visualize restaurant bills, tips and party sizes.",
    technicalDetails: [
      "The Titanic notebook fills 177 missing ages with the mean and two missing embarkation ports with the mode. It drops the cabin column because 687 of 891 entries are missing.",
      "The housing exercise explores dropping rows or columns, mean, median and mode imputation, and interpolation.",
      "The tips notebook compares bills and tips by day and party size with scatter plots, distributions and 3D views.",
    ],
    visualType: "notebooks",
    visualDisclaimer: "",
    sources: [
      {
        label: "Data cleaning",
        url: "https://github.com/GarvitPro/data-science-numpy-panda-solutions/blob/main/DSTask11_3_2026.ipynb",
      },
      {
        label: "Visual analysis",
        url: "https://github.com/GarvitPro/data-science-numpy-panda-solutions/blob/main/DS_Task4_6_26.ipynb",
      },
    ],
    caseStudy: {
      overview:
        "Of 891 Titanic passenger records, only 204 had a cabin entry. I used this dataset to explore a basic question in data cleaning. When should I fill in a missing value, and when should I leave a field out?",
      problem:
        "Dropping every incomplete row would discard hundreds of passenger records. Filling every gap with a typical value would hide how little information some columns contain.",
      approach:
        "I counted gaps by column, chose a treatment for each field, and checked the result. Separate notebooks explore housing data and ways to visualize restaurant tips.",
      architectureSteps: [
        {
          step: "01",
          title: "Audit passenger records",
          detail:
            "The Titanic dataset had 177 missing ages, two missing embarkation ports and 687 missing cabin entries.",
        },
        {
          step: "02",
          title: "Treat each field separately",
          detail:
            "I used the mean for age and the most frequent port for embarkation. I removed the sparse cabin field and exported the remaining columns.",
        },
        {
          step: "03",
          title: "Explore visual patterns",
          detail:
            "Using the Seaborn tips dataset, I plotted bills against tips, compared daily distributions and added party size as a third dimension.",
        },
      ],
      implementation: [
        "Used Pandas to inspect types and null counts before and after cleaning.",
        "Explored six treatments for missing housing data, including median imputation and interpolation.",
        "Used NumPy and Matplotlib for a separate synthetic surface plot.",
      ],
      outcomes: [
        "The saved Titanic notebook output shows zero missing values across the 11 remaining columns.",
        "The restaurant notebook includes scatter plots, a histogram, box plots and 3D views.",
      ],
      reflections: [
        "A complete table can still distort the data. Filling ages with the mean concentrates observations around one value, which matters when interpreting a distribution.",
      ],
    },
  },
  {
    slug: "quantum-rocket-quest",
    index: "08",
    title: "Quantum Rocket Quest",
    subtitle: "A two-qubit arcade shooter and interactive flight lab",
    category: "Quantum computing / Game development",
    statusBadge: "Desktop game",
    theme: "dark",
    githubUrl: "https://github.com/GarvitPro/quantum-rocket-quest",
    technologies: ["Python", "Qiskit", "pygame-ce"],
    summary:
      "Garvit built a desktop arcade shooter where two simulated qubits control a rocket and its wing. Players can split their flight path, link the cannons and see how a measurement changes which path survives.",
    technicalDetails: [
      "Qiskit tracks the amplitudes of four possible states. The flight panel shows the probability of each path alongside the action.",
      "From reset, press H then C to create a Bell pair and activate linked plasma cannons. When a collision triggers measurement, the rocket can escape on the other path.",
      "The lab has four challenges covering rotation, phase, interference and entanglement. T samples 256 copies of the state, while M measures the current pair.",
    ],
    visualType: "rocket",
    visualDisclaimer:
      "Flight screenshot from the Quantum Rocket Quest repository.",
    sources: [
      {
        label: "Flight logic",
        url: "https://github.com/GarvitPro/quantum-rocket-quest/blob/main/quest/flight.py",
      },
      {
        label: "Quantum simulator",
        url: "https://github.com/GarvitPro/quantum-rocket-quest/blob/main/quest/quantum.py",
      },
    ],
    caseStudy: {
      overview:
        "A drone is about to hit the upper rocket. Do you steer away, or take a chance on measurement? I built Quantum Rocket Quest to let players make that decision while watching the odds change in real time.",
      problem:
        "A probability chart tells you what might happen when you measure a qubit. It’s harder to see why phase matters when a gate changes the amplitudes but leaves those probabilities untouched.",
      approach:
        "I connected a local Qiskit simulator to a pygame-ce arcade game. Players can test an idea in a quiet lab, then return to the same flight and try it under pressure.",
      architectureSteps: [
        {
          step: "01",
          title: "Prepare the ship and wing",
          detail:
            "Two qubits represent the ship and its wing. The side panel shows all four amplitudes and the probabilities of the upper and lower paths.",
        },
        {
          step: "02",
          title: "Link the cannons",
          detail:
            "From the starting state, H splits the paths and C entangles the two qubits. The game rewards that link with two streams of shield-breaking plasma.",
        },
        {
          step: "03",
          title: "Resolve a collision",
          detail:
            "A hit on one path triggers measurement. If the rocket lands on the other path, it escapes damage.",
        },
      ],
      implementation: [
        "Separated the Qiskit register, combat rules and drawing code so each can be tested independently.",
        "Gave the lab its own register. Players can sample 256 copies without disturbing the state shown on screen.",
        "Added tests for gate sequences, collision outcomes, linked fire and scene transitions.",
      ],
      outcomes: [
        "Four guided challenges cover rotation, phase, interference and entanglement.",
        "The game runs offline after installation. All quantum operations are simulated locally.",
      ],
      reflections: [
        "The clearest way to explain interference was to let players compare two sequences. Pressing H twice returns the ship to its starting state. Inserting Z between those two presses sends it to the opposite state.",
      ],
    },
  },
];
