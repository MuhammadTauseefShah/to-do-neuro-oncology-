/**
 * Med-AI Projects
 * A curated list of 20 advanced, research-grade medical AI projects divided
 * equally between Neuro-Oncology and Cardiovascular, Vascular & Immunology.
 * Each project is designed around multimodal integration, mechanistic/
 * physics-informed modeling, or longitudinal clinical reasoning.
 */

export type ProjectPart = 'Neuro-Oncology' | 'Cardiovascular-Vascular-Immunology';

export interface ProjectDataset {
  name: string;
  modality: string;
}

export interface Project {
  id: number;
  title: string;
  part: ProjectPart;
  clinicalProblem: string;
  dataModalities: string[];
  datasets: string[];
  aiArchitecture: string;
  evaluation: string[];
}

export const MED_AI_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Multimodal Radiogenomics for Non-Invasive Glioma Molecular Subtyping',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Predicting IDH1/2 mutation, 1p/19q codeletion, MGMT promoter methylation, and EGFR amplification pre-operatively without invasive biopsy.',
    dataModalities: [
      'Multi-parametric MRI (T1, T1ce, T2, FLAIR, DSC-PWI, DWI/ADC)',
      'Histopathology / genomics',
    ],
    datasets: ['UCSF-PDGM', 'UPenn-GBM', 'TCGA-GBM', 'TCGA-LGG', 'BraTS'],
    aiArchitecture:
      '3D Swin-UNETR or Vision Transformer encoder for volumetric MRI combined with a Cross-Attention Multimodal Fusion network and uncertainty quantification (Evidential Deep Learning).',
    evaluation: [
      'Macro-AUROC per molecular marker',
      'Expected Calibration Error (ECE)',
      'Grad-CAM / attention overlap with active enhancing vs. infiltrative edema subregions',
    ],
  },
  {
    id: 2,
    title: 'Differentiating True Progression from Pseudoprogression via Longitudinal Spatio-Temporal Graphs',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Post-chemoradiation MRI often shows contrast enhancement that mimics tumor recurrence (pseudoprogression), leading to unnecessary surgery or premature therapy termination.',
    dataModalities: [
      'Longitudinal multi-timepoint mpMRI',
      'Clinical treatment timelines (radiation dose maps, temozolomide cycles)',
    ],
    datasets: [
      'UPenn-GBM longitudinal subset',
      'LUMOS / institutional RANO cohorts',
    ],
    aiArchitecture:
      'Spatio-Temporal Graph Neural Network (ST-GNN) + Neural ODEs to model irregular scan intervals, tracking voxel-level radiomic habitat evolution across baseline, post-op, and follow-up scans.',
    evaluation: [
      'Time-dependent AUC for progression-free survival (PFS)',
      'RANO criteria concordance',
      'Sensitivity / specificity at 3- and 6-month follow-ups',
    ],
  },
  {
    id: 3,
    title: 'Physics-Informed Neural Networks (PINNs) for Glioblastoma Infiltration & Recurrence Forecasting',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Standard MRI fails to visualize microscopic tumor cell infiltration beyond the T2/FLAIR boundary, causing suboptimal radiotherapy target volumes (CTV).',
    dataModalities: ['Structural MRI', 'DTI (white matter fiber tracts)', 'Post-treatment recurrence masks'],
    datasets: ['BraTS', 'UPenn-GBM'],
    aiArchitecture:
      'Physics-Informed Neural Network embedding the reaction-diffusion PDE ∂c/∂t = ∇·(D(x)∇c) + ρc(1−c) where D(x) is parameterized by DTI-derived diffusion tensors, trained to predict spatial recurrence probability maps.',
    evaluation: [
      'Dice similarity coefficient',
      'Hausdorff distance between predicted high-risk infiltration zones and actual follow-up recurrence sites',
    ],
  },
  {
    id: 4,
    title: 'Whole-Slide Pathology Foundation Model + Spatial Transcriptomics for Tumor Microenvironment (TME) Mapping',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Understanding regional immunosuppressive niches (microglia/macrophage infiltration, hypoxic cores, microvascular proliferation) in GBM from routine H&E slides.',
    dataModalities: ['Gigapixel H&E Whole-Slide Images (WSIs)', 'Spatial transcriptomics / scRNA-seq'],
    datasets: ['TCGA-GBM', 'Ivy GAP', '10x Genomics Visium GBM datasets'],
    aiArchitecture:
      'Hierarchical Multiple Instance Learning (HIPT / UNI / CONCH backbone) + Graph Attention Network over cell-nuclei graphs to infer spatial gene expression signatures directly from H&E morphology.',
    evaluation: [
      'Pearson correlation of predicted spatial gene programs vs. ground-truth transcriptomics',
      'Survival stratification (C-index)',
    ],
  },
  {
    id: 5,
    title: 'Pre-Operative Connectome-Aware Resection Planning & Functional Deficit Prediction',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Maximizing extent of resection (EOR) in eloquent brain regions without causing permanent motor, language, or cognitive deficits.',
    dataModalities: [
      'Structural MRI',
      'Resting-state fMRI',
      'DTI tractography',
      'Tumor segmentation masks',
    ],
    datasets: [
      'OpenNeuro clinical tumor connectome datasets',
      'Human Connectome Project priors',
    ],
    aiArchitecture:
      'Graph Neural Network operating on individualized structural-functional brain connectomes, simulating virtual lesioning (node/edge removal) to predict post-operative network resilience and neurocognitive risk scores.',
    evaluation: [
      'Post-op functional score prediction accuracy',
      'White matter tract preservation overlap',
      'Counterfactual resection margin optimization',
    ],
  },
  {
    id: 6,
    title: 'Automated 3D Volumetric RANO-BM & Brain Metastasis Tracking in Immunotherapy/SRS',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Patients with dozens of small brain metastases require tedious manual measurement across longitudinal scans to assess Stereotactic Radiosurgery (SRS) or checkpoint inhibitor response.',
    dataModalities: ['High-resolution 3D T1ce MRI across multiple timepoints'],
    datasets: ['BraTS-METS', 'NYUMets'],
    aiArchitecture:
      'Cascade 3D nnU-Net / SegResNet with lesion-wise Hungarian matching across timepoints + Siamese change-detection head to classify each individual metastasis as CR, PR, SD, or PD.',
    evaluation: [
      'Lesion-level F1 detection (especially for <5 mm lesions)',
      'Volumetric ICC',
      'Per-patient RANO-BM response concordance',
    ],
  },
  {
    id: 7,
    title: 'Intraoperative Raman Histology & Ultrasound-to-MRI Deformable Registration',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Brain shift during craniotomy invalidates pre-operative neuronavigation MRI, while frozen-section pathology is slow.',
    dataModalities: [
      'Intraoperative 3D Ultrasound (iUS)',
      'Pre-op MRI',
      'Stimulated Raman Histology (SRH) patches',
    ],
    datasets: ['RESECT', 'CuRIOUS', 'OpenSRH'],
    aiArchitecture:
      'Dual-stream unsupervised/weakly-supervised 3D Diffeomorphic Deformable Registration network (VoxelMorph-based with biomechanical constraints) paired with a fast Vision Transformer for real-time SRH margin classification.',
    evaluation: [
      'Target Registration Error (TRE) on anatomical landmarks in mm',
      'Inference latency (<200 ms)',
      'Margin classification AUROC',
    ],
  },
  {
    id: 8,
    title: 'Blood-Brain Barrier (BBB) Permeability & Drug Delivery Modeling from DCE-MRI',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Predicting which regions of a brain tumor will actually receive therapeutic concentrations of systemic drugs or targeted therapies.',
    dataModalities: [
      'Dynamic Contrast-Enhanced (DCE) MRI',
      'Pharmacokinetic parameters (Ktrans, ve, vp)',
      'Drug physicochemical properties',
    ],
    datasets: ['TCIA DCE-MRI collections'],
    aiArchitecture:
      'Neural ODE / DeepONet (Deep Operator Network) learning Tofts/extended-Tofts pharmacokinetic operators directly from raw 4D DCE-MRI signal-intensity curves, coupled with molecular GNNs for drug BBB penetrance.',
    evaluation: [
      'Voxel-wise RMSE of Ktrans estimation under sparse/accelerated acquisition',
      'Drug exposure correlation',
    ],
  },
  {
    id: 9,
    title: 'Federated Privacy-Preserving Survival & Treatment Response Modeling Across Rare CNS Tumors',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Pediatric brain tumors (DIPG/DMG, medulloblastoma, ependymoma) have small single-center sample sizes, preventing robust deep learning without cross-institutional data sharing.',
    dataModalities: ['Multi-institutional MRI', 'Clinical metadata'],
    datasets: ['CBTN / Kids First', 'BraTS-PEDs'],
    aiArchitecture:
      'Cross-silo Federated Learning (FedAvg / FedProx / Personalized FL) with Differential Privacy (ε-DP) and domain-adversarial scanner harmonization to train a Cox-PH / DeepSurv survival model across heterogeneous scanners.',
    evaluation: [
      'Out-of-site C-index',
      'Integrated Brier Score (IBS)',
      'Privacy-utility trade-off curves across institutions',
    ],
  },
  {
    id: 10,
    title: 'Neuro-Oncology Clinical Trial Matching & Agentic Tumor Board Assistant',
    part: 'Neuro-Oncology',
    clinicalProblem:
      'Synthesizing pathology reports, NGS panels (FoundationOne/Tempus), longitudinal radiology reports, and NCCN guidelines to match complex neuro-oncology patients to trials.',
    dataModalities: [
      'Unstructured clinical notes',
      'Pathology / NGS JSONs',
      'ClinicalTrials.gov API',
    ],
    datasets: ['MIMIC-IV oncology notes', 'TCGA clinical XMLs', 'ClinicalTrials.gov'],
    aiArchitecture:
      'Retrieval-Augmented Generation (RAG) with biomedical knowledge graphs (UMLS/OncoKB) + structured constraint solver / LLM agent that verifies eligibility criteria (e.g., IDH status, prior bevacizumab, KPS score, steroid dose) with citation grounding.',
    evaluation: [
      'Eligibility criterion precision / recall',
      'Hallucination rate (faithfulness)',
      'Expert neuro-oncologist concordance',
    ],
  },
  {
    id: 11,
    title: 'Physics-Informed 4D Flow MRI & Computational Fluid Dynamics (CFD) Surrogate for Aortic Aneurysm Rupture Risk',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Diameter-based criteria alone poorly predict thoracic/abdominal aortic aneurysm dissection or rupture; wall shear stress (WSS) and oscillatory shear index (OSI) require hours of CFD simulation.',
    dataModalities: [
      '4D Flow MRI / CT Angiography (CTA) geometries',
      'Simulated CFD velocity / pressure fields',
    ],
    datasets: ['Patient-specific CTA/MRI meshes'],
    aiArchitecture:
      '3D Mesh Graph Neural Network (MeshGraphNet) or PointNet++ physics surrogate trained on Navier-Stokes CFD solutions to predict real-time 3D hemodynamic stress fields from patient-specific CTA/MRI meshes.',
    evaluation: [
      'Relative L2 error on velocity and WSS fields',
      'Speedup factor over traditional FEM/FVM solvers',
      'Rupture / dissection risk stratification AUROC',
    ],
  },
  {
    id: 12,
    title: 'Multimodal ECG + Echocardiography Foundation Model for Early Heart Failure Phenotyping (HFpEF vs. HFrEF)',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Heart Failure with Preserved Ejection Fraction (HFpEF) is frequently underdiagnosed until late stages because LVEF appears normal.',
    dataModalities: [
      '12-lead ECG waveforms',
      'Apical 4-chamber / parasternal echocardiogram videos',
      'Lab biomarkers (NT-proBNP)',
    ],
    datasets: ['EchoNet-Dynamic', 'MIMIC-IV-ECG', 'PTB-XL', 'UK Biobank'],
    aiArchitecture:
      'Spatio-temporal Video Transformer (for echo wall motion/strain) aligned via Contrastive Learning (CLIP-style) with a 1D ResNet/Conformer for ECG, fused with tabular labs to predict diastolic dysfunction and 1-year hospitalization risk.',
    evaluation: [
      'AUROC for HFpEF detection',
      'Brier score',
      'Subgroup fairness across age, sex, and race',
    ],
  },
  {
    id: 13,
    title: 'Coronary CT Angiography (CCTA) Virtual Fractional Flow Reserve (vFFR) & Vulnerable Plaque Detection',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Distinguishing hemodynamically significant coronary stenoses and rupture-prone "thin-cap fibroatheroma" plaques without invasive cardiac catheterization.',
    dataModalities: ['3D CCTA volumes', 'Centerline vessel trees', 'Invasive FFR labels'],
    datasets: ['ASOCA', 'ImageCAS', 'Institutional CCTA-FFR cohorts'],
    aiArchitecture:
      'Centerline-guided 3D Graph-Transformer operating along curved planar reformatted (CPR) coronary artery trees to jointly segment calcified/non-calcified plaque and predict pressure drop (vFFR ≤ 0.80).',
    evaluation: [
      'Per-vessel AUROC and sensitivity / specificity against invasive FFR',
      'Plaque volume Dice score',
    ],
  },
  {
    id: 14,
    title: 'ICU Sepsis & Cytokine Storm Trajectory Modeling via Irregularly Sampled Multimodal Time-Series',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Sepsis and immune dysregulation (cytokine release syndrome) progress rapidly with heterogeneous phenotypes (hyper-inflammatory vs. immunosuppressed), making one-size-fits-all fluid/vasopressor/immunomodulator therapy suboptimal.',
    dataModalities: [
      'High-frequency ICU vitals',
      'Labs (lactate, CRP, procalcitonin, WBC subsets)',
      'Microbiology',
      'Medication timestamps',
    ],
    datasets: ['MIMIC-IV', 'eICU'],
    aiArchitecture:
      'Continuous-time Neural Controlled Differential Equations (Neural CDEs) or Multi-Horizon Transformer with Offline Reinforcement Learning (Conservative Q-Learning) to recommend individualized vasopressor / fluid / steroid dosing policies.',
    evaluation: [
      'Off-policy evaluation (Weighted Importance Sampling) mortality reduction',
      'Early sepsis onset lead time (hours before clinical recognition)',
      'Calibration',
    ],
  },
  {
    id: 15,
    title: 'Single-Cell Immune Repertoire (scRNA-seq + TCR/BCR-seq) Foundation Model for Autoimmune & Vaccine Response Prediction',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Predicting whether a patient will mount a durable protective immune response or develop autoimmune toxicity (e.g., myocarditis, SLE flares) from peripheral blood immune profiling.',
    dataModalities: [
      'Paired scRNA-seq',
      'V(D)J TCR/BCR sequences',
      'Antigen specificity',
    ],
    datasets: ['ImmPort', 'VDJdb', 'IEDB', 'CZ CELLxGENE'],
    aiArchitecture:
      'Multimodal Set Transformer + Protein Language Model (ESM-2 embeddings for CDR3 loops) aggregating thousands of single T/B cells per patient via Attention-based Multiple Instance Learning to predict systemic immune states.',
    evaluation: [
      'Cross-donor generalization AUROC',
      'Clonal expansion correlation',
      'Interpretability of antigen-reactive clonotypes',
    ],
  },
  {
    id: 16,
    title: 'Deep Learning on Retinal Fundus & OCTA for Systemic Microvascular & Cardiovascular Risk Prediction',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'The retina offers a non-invasive window into systemic microvascular health (hypertension, atherosclerosis, diabetic microangiopathy, and stroke risk).',
    dataModalities: [
      'Color fundus photographs',
      'Optical Coherence Tomography Angiography (OCTA)',
      'Systemic clinical variables',
    ],
    datasets: ['UK Biobank', 'EyePACS', 'REFUGE', 'OCTA-500'],
    aiArchitecture:
      'Self-Supervised Vision Foundation Model (DINOv2 / RETFound-style) combined with automated vessel-graph topology extraction (fractal dimension, tortuosity, arteriovenous nicking) to predict 5-year MACE (Major Adverse Cardiovascular Events).',
    evaluation: [
      'Incremental C-index improvement over Framingham / ASCVD risk scores',
      'Vessel segmentation Dice',
    ],
  },
  {
    id: 17,
    title: 'Real-Time Intracardiac & Surface Arrhythmia Localization via Inverse Electrocardiography (ECGI)',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Mapping focal atrial fibrillation drivers or ventricular tachycardia exit sites non-invasively before catheter ablation reduces procedure time and recurrence.',
    dataModalities: [
      'Multi-lead body surface potential maps (BSPM) / 12-lead ECG',
      'Torso-heart CT / MRI geometry',
    ],
    datasets: ['EDGAR database', 'ACDC', 'Synthetic electrophysiology bidomain simulations'],
    aiArchitecture:
      'Geometric Deep Learning (Graph Convolutional Network on the 3D epicardial surface mesh) solving the ill-posed inverse problem of reconstructing epicardial transmembrane potentials from body-surface ECGs.',
    evaluation: [
      'Localization error (mm) of pacing / arrhythmia origin',
      'Pearson correlation of reconstructed electrograms',
      'Activation time MAE',
    ],
  },
  {
    id: 18,
    title: 'Spatial Proteomics & Multiplexed Imaging (CODEX/MIBI) of Atherosclerotic Plaque & Myocarditis Immune Niches',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Understanding how macrophage polarization (M1/M2), T-cell infiltration, and smooth muscle cell phenotypic switching destabilize atherosclerotic plaques or drive immune-checkpoint-inhibitor myocarditis.',
    dataModalities: [
      'Multiplexed immunofluorescence / IMC / CODEX tissue images (30–50 protein markers per cell)',
    ],
    datasets: ['HuBMAP', 'HTAN', 'Published cardiovascular spatial atlases'],
    aiArchitecture:
      'Spatial Cellular Graph Neural Network + Contrastive Neighborhood Clustering to identify conserved multicellular "immune neighborhoods" and link spatial motifs to clinical plaque rupture or myocarditis severity.',
    evaluation: [
      'Silhouette / modularity scores of discovered spatial niches',
      'Cell-type annotation F1',
      'Clinical outcome association p-values',
    ],
  },
  {
    id: 19,
    title: 'Generative Counterfactual Simulation of Drug-Induced Cardiotoxicity (hERG / Arrhythmia & Structural Toxicity)',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Many promising oncology and immunology drugs fail late in trials or post-market due to QT prolongation, Torsades de Pointes, or vascular endothelial toxicity.',
    dataModalities: [
      'Molecular SMILES / 3D conformers',
      'Tox21 / ChEMBL bioactivity assays',
      'hiPSC-cardiomyocyte calcium / voltage transient traces',
    ],
    datasets: ['ChEMBL', 'PubChem', 'CiPA initiative datasets'],
    aiArchitecture:
      'Equivariant 3D Graph Neural Network (EGNN) + Multi-task Diffusion / Flow-matching model predicting multi-ion-channel inhibition (hERG, Nav1.5, Cav1.2) coupled with an in-silico ventricular action potential ODE simulator.',
    evaluation: [
      'External scaffold-split AUROC for TdP risk tiers',
      'Ion-channel IC50 RMSE',
      'Simulated action potential duration (APD90) fidelity',
    ],
  },
  {
    id: 20,
    title: 'Wearable PPG + ECG + Accelerometry Digital Twin for Silent Atrial Fibrillation & Vascular Stiffness Monitoring',
    part: 'Cardiovascular-Vascular-Immunology',
    clinicalProblem:
      'Paroxysmal atrial fibrillation and episodic hypertension often go undetected during brief clinic visits, leading to cryptogenic stroke.',
    dataModalities: [
      'Continuous multi-day Photoplethysmography (PPG)',
      'Single-lead ECG',
      '3-axis accelerometry',
    ],
    datasets: ['Apple Heart / MIMIC-PERform', 'PPG-DaLiA', 'PhysioNet AFib databases'],
    aiArchitecture:
      'Motion-artifact-aware Masked Autoencoder (MAE) + State-Space Model (Mamba / S4) for ultra-long-sequence edge inference, paired with a pulse-wave-velocity (PWV) estimator for arterial stiffness tracking.',
    evaluation: [
      'False-positive rate per patient-week under free-living motion',
      'AFib burden estimation MAE',
      'Edge-device quantization latency / memory footprint',
    ],
  },
];

/**
 * Initial steps: how to kick off any project.
 */
export const INITIAL_STEPS = [
  'Define the Clinical Decision & Endpoint First: Specify who uses the model (radiologist, neurosurgeon, cardiologist, intensivist) and when (pre-op, intra-op, ICU bedside, trial screening). Lock down the primary clinical metric before writing model code.',
  'Data Acquisition & Strict Patient-Level Splitting: Never split by slice, patch, or timepoint—always split by Patient ID (and ideally by Hospital/Site for external validation) so the same patient never appears in both train and test sets.',
  'Build a Reproducible Preprocessing Pipeline: Standardize orientation, spacing, intensity normalization, and coordinate frames before training. Cache preprocessed tensors to disk so GPU epochs are not bottlenecked by CPU I/O.',
  'Start with a Simple, Strong Baseline: Train a clean baseline first (e.g., Logistic Regression / XGBoost on radiomics / tabular features, or a standard 3D ResNet / nnU-Net) before adding Transformers, PINNs, or Multimodal Fusion.',
  'Error Analysis, Calibration & Interpretability: Inspect worst failure cases, plot calibration curves, check subgroup performance (age, sex, scanner vendor), and verify attention / Grad-CAM maps align with true anatomy / pathology rather than background artifacts.',
] as const;

/**
 * Key points & common medical AI pitfalls.
 */
export const PITFALLS = [
  'Data Leakage: Avoid normalizing across the entire dataset before splitting, using future clinical variables (e.g., post-op treatment) to predict pre-op outcomes, or leaking patient IDs across WSI tiles / MRI slices.',
  'Shortcut Learning (Clever Hans Effect): Models often latch onto hospital watermarks, MRI scanner field strength (1.5T vs. 3T), or ICU bed / device artifacts instead of biology. Always test cross-site generalization.',
  'Irregular Time-Series & Missing Modalities: Real clinical data has missing MRI sequences or irregular lab timestamps. Use modality-dropout training or continuous-time models (Neural ODEs / CDEs) rather than naive zero-imputation.',
  'Probability Calibration Matters More Than Raw Accuracy: A model with 0.90 AUROC that outputs overconfident probabilities is dangerous clinically. Apply Temperature Scaling, Isotonic Regression, or Evidential / Conformal prediction.',
  'Privacy & De-Identification: Strip DICOM headers (pydicom anonymization) and deface 3D head MRIs (mri_deface / pydeface) before sharing or cloud training.',
] as const;

/**
 * Recommended starter repository structure.
 */
export const STARTER_REPO_STRUCTURE = `
project-name/
├── configs/                 # Hydra/YAML configs (data paths, model, hyperparams)
├── data/
│   ├── raw/                 # Read-only original downloads (gitignored)
│   ├── processed/           # Harmonized, registered, normalized tensors
│   └── splits/              # Fixed patient-level train/val/test JSON or CSVs
├── src/
│   ├── datasets/            # PyTorch / MONAI Dataset & DataLoader classes
│   ├── models/              # Baselines + main architecture (GNN, PINN, ViT, etc.)
│   ├── losses/              # Dice / Focal, Cox-PH, Physics PDE residuals, Calibration
│   ├── train.py             # Training + W&B / MLflow logging
│   ├── evaluate.py          # Metrics, ECE, subgroup fairness, bootstrap CIs
│   └── explain.py           # Grad-CAM, SHAP, attention maps, counterfactuals
├── notebooks/               # EDA, sanity checks, visualization only
├── tests/                   # Unit tests (check zero patient leakage, tensor shapes)
├── Dockerfile
└── pyproject.toml / requirements.txt
`.trim();

/**
 * Suggested execution order (weeks).
 */
export const EXECUTION_ORDER = [
  'Pick 1 Neuro-Oncology + 1 Cardio / Immune Anchor Project to build end-to-end.',
  'Week 1–2: Data download, patient-level split verification, preprocessing pipeline, and EDA.',
  'Week 3: Simple baseline model + experiment tracking (W&B / MLflow).',
  'Week 4–6: Core complex architecture (multimodal fusion / PINN / GNN / Neural CDE) + ablation studies.',
  'Week 7–8: Calibration, external / cross-site validation, interpretability plots, and a clean Gradio / FastAPI demo.',
] as const;
