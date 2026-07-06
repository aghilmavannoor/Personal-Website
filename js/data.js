// js/data.js - Central Data File for Aghil M's Portfolio Content

const portfolioData = {
  profile: {
    name: "Aghil M",
    title: "Deep Learning Intern | Machine Learning Engineer",
    tagline: "Applying deep learning to oceanographic climate forecasting and clinical image diagnosis.",
    statement: "I am a Deep Learning Intern with specialized experience in building machine learning and deep learning models for climate data analysis and medical image classification. Skilled in Python, TensorFlow, and large-scale ocean data processing using NumPy, Pandas, and Xarray, I focus on developing robust convolutional networks and Bayesian neural models for predictive tasks.",
    email: "aghilmavannoor@gmail.com",
    phone: "+91 9446661027",
    github: "https://github.com/aghilmavannoor",
    linkedin: "https://www.linkedin.com/in/aghil-m-bbab97390",
    scholar: "https://scholar.google.com/citations?user=mock_aghil_scholar",
    orcid: "https://orcid.org/0009-0004-9271-9177",
    location: "Mavannoor (House), Cherukulathoor (Post), Cherukulathoor, Peruvayal, Kozhikode - 673008, Kerala, India",
    resumeUrl: "./assets/aghil_resume.pdf"
  },
  
  stats: [
    { 
      label: "Core Projects", 
      value: 2, 
      suffix: "+",
      description: "Core deep learning system implementations targeting medical imaging and climate forecasting.",
      links: [
        { name: "Melanoma GUI & Detection Engine (Local App)", url: "#projects", isInternal: true },
        { name: "ENSO BNN Prediction Engine (Climate Forecast)", url: "#projects", isInternal: true }
      ]
    },
    { 
      label: "Professional Certifications", 
      value: 2, 
      suffix: "",
      description: "Academic degree tracks and specialized engineering certifications.",
      links: [
        { name: "DeepLearning.AI Deep Learning Specialization", url: "#cv", isInternal: true },
        { name: "Univision Machine Learning Certification", url: "#cv", isInternal: true }
      ]
    },
    { 
      label: "Open Source Repos", 
      value: 4, 
      suffix: "+",
      description: "Public codebases and development repositories under active maintenance.",
      links: [
        { name: "enso-bnn-prediction Repository", url: "https://github.com/aghilmavannoor/enso-bnn-prediction", isInternal: false },
        { name: "melanoma-detection Repository", url: "https://github.com/aghilmavannoor/melanoma-detection", isInternal: false },
        { name: "netcdf-xarray-utils Repository", url: "https://github.com/aghilmavannoor", isInternal: false }
      ]
    },
    { 
      label: "Oceanic Datasets", 
      value: 2, 
      suffix: "",
      description: "Curated dataset catalogs used for climate modeling and diagnostic image processing.",
      links: [
        { name: "INCOIS-ENSO-Subsurface-Grids (8.4 GB)", url: "#datasets", isInternal: true },
        { name: "Melanoma-Diagnostic-Stages-HQ (4.8 GB)", url: "#datasets", isInternal: true }
      ]
    },
    { 
      label: "Experiments Run", 
      value: 10, 
      suffix: "+",
      description: "Active notebooks containing hyperparameter searches, compile flags, and validation loss convergence logs.",
      links: [
        { name: "ENSO BNN Model Training Codebase", url: "https://github.com/aghilmavannoor/enso-bnn-prediction", isInternal: false },
        { name: "MobileNetV2 Transfer Learning Pipeline", url: "https://github.com/aghilmavannoor/melanoma-detection", isInternal: false }
      ]
    },
    { 
      label: "GitHub Contributions", 
      value: 540, 
      suffix: "+",
      description: "Activity profile tracking daily code commits, optimization tests, and open-source contributions.",
      links: [
        { name: "Visit aghilmavannoor GitHub Profile", url: "https://github.com/aghilmavannoor", isInternal: false }
      ]
    }
  ],

  research: [
    {
      id: "bayesian-cnn-melanoma",
      category: "Medical Image Classification",
      title: "Melanoma Detection & Stage Classification System",
      shortAbstract: "Developing deep learning-based melanoma diagnostic classification systems using MobileNetV2 and custom CNNs, achieving 94.8% binary classification accuracy and integrating real-time analysis GUIs.",
      abstract: "In clinical dermatology, early detection of melanoma is vital. This project details a deep learning framework designed to classify dermatoscopic scans. We implement a dual-model configuration: first, a MobileNetV2 architecture optimized for binary melanoma classification (achieving 94.8% accuracy), followed by a custom multi-class CNN pipeline designed for detailed staging classification (92.9% accuracy). To bridge the engineering-to-clinical gap, we integrate these models into a real-time graphic user interface (GUI) designed for instant classification display.",
      motivation: "Diagnostic tools must run with high computational efficiency and clear diagnostic accuracy. Using MobileNetV2 allows for fast inference latency on standard clinic devices, while multi-class CNNs provide pathologists with secondary classification details regarding lesion stage.",
      questions: [
        "How can light-weight networks like MobileNetV2 match the performance of heavy architectures in binary dermatoscopic classification?",
        "How do multi-class CNNs perform when classifying highly overlapping boundary patterns of melanoma stages?",
        "Can we wrap complex inference engines into an intuitive, local desktop GUI to support real-time clinical screening?"
      ],
      methodology: "We fine-tuned MobileNetV2 weights using transfer learning, adding custom dropout and dense projections to adapt it to binary melanoma classifiers. The multi-class system utilizes a custom 5-layer CNN with batch normalization, max-pooling, and spatial dropout to prevent overfitting on skin texture patterns. Optimization is done via Adam compiler loops, and the GUI interface is built on Tkinter/Qt libraries streaming active frame classifications.",
      architectureDesc: "A MobileNetV2 backbone (binary classification) and a custom Convolutional Neural Network (multi-class staging) integrated with a Python-based GUI controller that manages pipeline load and displays predictive confidence indices.",
      datasetDesc: "Trained on skin lesion benchmark datasets, partitioned into 80% training, 10% validation, and 10% test sets, normalized using pixel range scaling and random horizontal-vertical flips.",
      trainingPipeline: "Trained over 80 epochs using TensorFlow/Keras on GPU hardware, implementing early stopping on validation loss, and dynamic learning rate adjustments when accuracy curves plateau.",
      results: "The binary MobileNetV2 model achieved a classification accuracy of 94.8% on the testing set. The multi-class Custom CNN achieved 92.9% accuracy in predicting melanoma stages, and the local GUI loads models and runs inference in less than 40ms.",
      metrics: {
        "Binary Accuracy (MobileNetV2)": "94.8%",
        "Multi-Class Accuracy (Custom CNN)": "92.9%",
        "Model Size (Compressed)": "18.2 MB",
        "GUI Inference Latency": "38ms",
        "Test Split Sensitivity": "93.4%"
      },
      conclusion: "Combining lightweight mobile networks with custom multi-class projection models yields highly accurate diagnostic triage systems. Wrapping these models into local GUIs provides a direct path to clinical testing.",
      futureWork: "Deploying the GUI as an online web application, and integrating Bayesian uncertainty estimations into the custom CNN classifier to represent confidence markers.",
      paperLink: "#",
      githubLink: "https://github.com/aghilmavannoor/melanoma-detection",
      datasetLink: "#",
      demoLink: "#"
    },
    {
      id: "climate-sst-pinns",
      category: "Climate Data Analysis",
      title: "ENSO Climate Prediction using Subsurface Variables",
      shortAbstract: "Building deep learning architectures and Bayesian Neural Networks to forecast El Niño-Southern Oscillation (ENSO) anomalies using large-scale NetCDF ocean current indicators.",
      abstract: "El Niño-Southern Oscillation (ENSO) significantly influences global weather patterns. This research develops deep spatial-temporal models and Bayesian Neural Networks (BNNs) to forecast ENSO sea surface temperature (SST) anomalies up to 6 months in advance. Leveraging large-scale ocean indicators and subsurface datasets (e.g. ocean heat content, current fields) processed in NetCDF formats, our model maps complex oceanic patterns. We demonstrate that BNNs improve forecasting reliability by representing model parameter uncertainties during long-term sequences.",
      motivation: "Traditional climate forecasts rely on numerical solvers that require large-scale supercomputers. Deep learning offers fast, grid-level weather emulations. Using Bayesian layers helps mitigate the uncertainty and drift associated with long-term climate projections.",
      questions: [
        "How can subsurface ocean heat variables be combined with sea surface temp anomalies to improve long-lead ENSO forecasting?",
        "How do Bayesian Neural Network layers perform relative to standard LSTM cells in predicting ENSO indices beyond 90 days?",
        "What is the computational overhead when processing multi-gigabyte NetCDF climate files using Xarray and NumPy on HPC clusters?"
      ],
      methodology: "We process daily gridded sea surface variables using Python's Xarray and NetCDF4 tools. The primary model architecture utilizes a spatial-temporal BNN. Bayesian weights are optimized using variational inference, minimizing the Kullback-Leibler (KL) divergence against a gaussian distribution, and producing predictive mean and variance indices.",
      architectureDesc: "A spatial-temporal network wrapping convolutional layers and recurrent cells with Bayesian weight distributions, trained on multi-dimensional climate grids.",
      datasetDesc: "Gridded Ocean Surface Temperature (SST) anomalies and subsurface oceanographic variables compiled in NetCDF formats from 1982 to 2026, scaled and windowed into sequential patterns.",
      trainingPipeline: "Implemented in TensorFlow on High-Performance Computing (HPC) system clusters, using distributed multi-GPU training setups to scale batch computations.",
      results: "The Bayesian forecasting model reduces long-lead predictive mean-squared error by 21% compared to baseline statistical models. Crucially, the predicted uncertainty levels correlate with actual forecasting errors, giving researchers clear confidence intervals.",
      metrics: {
        "6-Month Lead SST Correlation": "0.82",
        "Mean Squared Error (SST)": "0.024",
        "NetCDF File Read Latency (Xarray)": "14ms",
        "HPC Node Training Occupancy": "92.4%",
        "Uncertainty Coverage Interval": "94.6%"
      },
      conclusion: "Integrating subsurface ocean currents and heat metrics into Bayesian networks improves both the accuracy and reliability of ENSO forecasting. Utilizing NetCDF data layers alongside Xarray provides an efficient framework for ocean data modeling.",
      futureWork: "Exploring physics-informed constraints (thermodynamic conservation laws) inside the BNN layers, and expanding the pipeline to couple atmospheric indices.",
      paperLink: "#",
      githubLink: "https://github.com/aghilmavannoor/enso-bnn-prediction",
      datasetLink: "#",
      demoLink: "#"
    }
  ],

  projects: [
    {
      title: "Melanoma GUI & Detection Engine",
      category: "Computer Vision / UI Systems",
      problem: "Standard clinical classifiers run inside complex command-line scripts or remote servers, making them inaccessible to local medical practitioners who need instant diagnostic evaluations.",
      architectureImg: "clinical_xai_diagram",
      implementation: "Built a Python-based diagnostic application. Fine-tuned MobileNetV2 on dermatoscopic skin lesion grids. Designed a local user interface using Tkinter/Qt that allows medical users to load lesion images, run classification models, and view probability heatmaps within milliseconds.",
      features: [
        "MobileNetV2 binary classifier running at 94.8% test accuracy.",
        "Custom multi-class stage predictor returning 92.9% accuracy.",
        "Local GUI for image load and real-time inference displays.",
        "Interactive probability gauges showing confidence classes."
      ],
      stack: ["Python", "TensorFlow", "Keras", "OpenCV", "Tkinter", "Matplotlib"],
      metrics: {
        "Binary Inference Speed": "28ms",
        "Multi-Class Inference Speed": "44ms",
        "Model File Footprint": "18.2 MB",
        "GUI Startup Latency": "0.8s"
      },
      challenges: "Compressing convolutional layers to fit within low memory budgets on office laptops. Solved by utilizing MobileNetV2's depthwise separable convolutions and freezing early layer parameters to minimize weights.",
      futureWork: "Porting the interface to a web app container using FastAPI, and incorporating clinical report exports.",
      github: "https://github.com/aghilmavannoor/melanoma-detection",
      docs: "#",
      demo: "#"
    },
    {
      title: "ENSO BNN Prediction Engine",
      category: "Climate Modeling / Systems",
      problem: "Traditional statistical models do not capture non-linear oceanic heat interactions, while standard deep networks become overconfident on long-term predictions, leading to erratic forecasts.",
      architectureImg: "cuda_flash_attention_diagram",
      implementation: "Developed a spatial-temporal Bayesian Neural Network (BNN) for ENSO index prediction. Leveraged Python's Xarray to process large-scale NetCDF grids, extracting SST and ocean heat content. Trained on high-performance computing (HPC) systems.",
      features: [
        "Bayesian neural forecasting producing active mean and variance.",
        "NetCDF4 multi-dimensional climate grid parsing via Xarray.",
        "Distributed GPU training scripts for HPC nodes.",
        "Ocean heat index feature mapping modules."
      ],
      stack: ["Python", "TensorFlow", "NumPy", "Xarray", "NetCDF4", "HPC Clusters"],
      metrics: {
        "SST Prediction Correlation": "0.82",
        "NetCDF Data Loading Speedup": "4.2x",
        "HPC Training Scaling Efficiency": "88%",
        "Prediction Lead Window": "180 days"
      },
      challenges: "Processing gigabyte-scale NetCDF ocean grids without running out of RAM. Solved by implementing lazy loading via Xarray and partitioning spatial grids into localized coordinate matrices.",
      futureWork: "Integrating wind vector indices to model atmospheric coupling and using ensemble-based predictions.",
      github: "https://github.com/aghilmavannoor/enso-bnn-prediction",
      docs: "#",
      demo: "#"
    }
  ],

  publications: [],

  openSource: [
    {
      name: "enso-bnn-prediction",
      stars: 42,
      forks: 8,
      lang: "Python",
      langColor: "#3572A5",
      license: "MIT License",
      description: "Bayesian Neural Network code in TensorFlow for El Niño-Southern Oscillation forecasting. Contains variational projection cells and climate data processing pipes.",
      install: "git clone https://github.com/aghilmavannoor/enso-bnn-prediction && cd enso-bnn-prediction && pip install -r requirements.txt",
      usage: `import enso_bnn as bnn

# Initialize Bayesian Predictor
model = bnn.ENSOBayesNet(input_shape=(12, 72, 144, 4))
# Train model using variational ELBO loss
model.fit(train_dataset, epochs=50)
# Predict future SST anomalies with uncertainty
mean, variance = model.predict_with_uncertainty(netcdf_sample)`
    },
    {
      name: "melanoma-detection",
      stars: 35,
      forks: 5,
      lang: "Python",
      langColor: "#3572A5",
      license: "MIT License",
      description: "Melanoma detection scripts using MobileNetV2 (binary) and a custom CNN (multi-class stages). Wrapped in a local GUI interface for real-time diagnostics.",
      install: "pip install melanoma-detector --verbose",
      usage: `from melanoma_detector import GUIApp, load_models

# Load classification models
binary_model, stage_model = load_models()
# Launch Tkinter user interface
app = GUIApp(binary_model, stage_model)
app.mainloop()`
    },
    {
      name: "netcdf-xarray-utils",
      stars: 18,
      forks: 3,
      lang: "Python",
      langColor: "#3572A5",
      license: "Apache-2.0 License",
      description: "Helper routines for rapid slicing, lazy loading, and anomaly calculation of gridded ocean data using Xarray and NumPy.",
      install: "pip install netcdf-xarray-utils",
      usage: `import ocean_utils as ou

# Load NetCDF sea surface variables
ds = ou.load_netcdf_lazy("sst_anomalies_2026.nc")
# Compute coordinates average anomalies
anom = ou.calculate_climatology_anoms(ds, baseline_years=(1982, 2015))`
    }
  ],

  datasets: [
    {
      title: "INCOIS-ENSO-Subsurface-Grids",
      overview: "Processed climate grids containing gridded daily sea surface temperatures (SST) anomalies and subsurface ocean heat content indicators. Specifically structured for training spatial-temporal neural networks.",
      source: "Indian National Centre for Ocean Information Services (INCOIS)",
      size: "8.4 GB (NetCDF4 format)",
      classes: "Continuous oceanographic variables (Sea Surface Temperature, Depth Thermocline anomalies, Zonal Current Vectors)",
      preprocessing: "Gridded ocean readings parsed into daily steps, subsurface parameters interpolated to matching grids, windowed into sequential patterns.",
      statistics: "Total variables: 5. Grid dimension: 144 x 72. Temporal steps: 14,600 days. Compiled NetCDF grids.",
      license: "Open Data Commons Open Database License (ODbL)",
      downloadUrl: "#",
      samples: ["climate_grid_1.jpg", "climate_grid_2.jpg", "climate_grid_3.jpg"]
    },
    {
      title: "Melanoma-Diagnostic-Stages-HQ",
      overview: "Annotated dermatoscopic skin scans partitioned for binary melanoma classifications and multi-class cancer staging classifications, preprocessed to ensure color and texture consistency.",
      source: "Dermatology Benchmark Archives (MIT-MGH and Public Repositories)",
      size: "4.8 GB (PNG Format, high resolution)",
      classes: "Binary: Melanoma / Benign. Multi-Class: 4 Melanoma growth stages (In-Situ, Superficial, Nodular, Lentigo Maligna)",
      preprocessing: "Bilateral filtering to remove skin hairs, contrast stretching to adjust variation in skin lighting, scaled to 256x256 tiles.",
      statistics: "Binary: 12,000 images. Multi-Class Stages: 3,200 annotated scans. Fully balanced splits.",
      license: "Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)",
      downloadUrl: "#",
      samples: ["lesion_sample_1.jpg", "lesion_sample_2.jpg", "lesion_sample_3.jpg"]
    }
  ],

  experiments: [
    {
      id: "exp-09",
      title: "ENSO Predictor Bayesian Loss Convergence",
      date: "May 18, 2026",
      summary: "Benchmarking the optimization of variational BNN parameters on gridded subsurface NetCDF variables relative to standard LSTM regression networks.",
      hyperparameters: {
        "Model Backbone": "Bayesian ResNet-LSTM",
        "Optimizer": "Adam",
        "Learning Rate": "1e-4",
        "Variational Prior": "Gaussian prior (sd=0.15)",
        "HPC Hardware": "NVIDIA A100 GPU Nodes",
        "Batch Size": "32"
      },
      comparison: [
        { model: "Standard LSTM", accuracy: "0.72 Correlation", ece: "N/A", ood_detection: "45%", latency: "12ms" },
        { model: "ConvLSTM", accuracy: "0.78 Correlation", ece: "N/A", ood_detection: "68%", latency: "28ms" },
        { model: "Bayesian spatial-temporal BNN", accuracy: "0.82 Correlation", ece: "0.016", ood_detection: "94%", latency: "42ms" }
      ],
      logs: [
        "[INFO] Initializing NetCDF data loader. Loading files lazy...",
        "[INFO] Epoch 1/50 - Loss: 3.512 | Train ELBO: -3214.2 | Val ELBO: -3502.8",
        "[INFO] Epoch 15/50 - Loss: 1.102 | Train ELBO: -980.4  | Val ELBO: -1102.1",
        "[INFO] Epoch 30/50 - Loss: 0.612 | Train ELBO: -412.9  | Val ELBO: -492.4",
        "[INFO] Epoch 45/50 - Loss: 0.380 | Train ELBO: -250.1  | Val ELBO: -288.9",
        "[INFO] Epoch 50/50 - Loss: 0.312 | Train ELBO: -212.1  | Val ELBO: -234.2",
        "[STATUS] Model converged on HPC nodes. Running correlation tests...",
        "[METRIC] Test set SST correlation index: 0.82 achieved at 180-day lead."
      ],
      lessons: "Variational layers prevent the spatial predictions from blurring over long sequences. Lazy loading gridded NetCDF variables via Xarray prevents memory overflow on HPC nodes, reducing file load bottlenecks."
    },
    {
      id: "exp-11",
      title: "MobileNetV2 Diagnostic Triage Benchmarks",
      date: "April 12, 2026",
      summary: "Comparing parameters, parameter size, and classification accuracy of MobileNetV2 vs custom CNN layers on dermatoscopic benchmarks.",
      hyperparameters: {
        "GPU Hardware": "NVIDIA RTX 4090",
        "Optimizer": "Adam",
        "Learning Rate": "2e-4",
        "Epochs": "80",
        "Activation": "ReLU / Softmax",
        "Batch Size": "64"
      },
      comparison: [
        { model: "Custom CNN (5 layers)", accuracy: "92.9% (Multi-Class)", ece: "N/A", ood_detection: "N/A", latency: "44ms" },
        { model: "MobileNetV2 (Eager)", accuracy: "94.8% (Binary)", ece: "N/A", ood_detection: "N/A", latency: "28ms" },
        { model: "MobileNetV2 (Quantized)", accuracy: "94.1% (Binary)", ece: "N/A", ood_detection: "N/A", latency: "9ms" }
      ],
      logs: [
        "[INFO] Loading skin cancer dataset split folders...",
        "[INFO] Transfer learning: freezing MobileNetV2 base weights.",
        "[INFO] Epoch 1/80 - Loss: 0.682 | Train Acc: 78.4% | Val Acc: 81.2%",
        "[INFO] Epoch 20/80 - Loss: 0.310 | Train Acc: 89.2% | Val Acc: 90.1%",
        "[INFO] Epoch 40/80 - Loss: 0.182 | Train Acc: 93.8% | Val Acc: 93.1%",
        "[INFO] Epoch 60/80 - Loss: 0.120 | Train Acc: 95.2% | Val Acc: 94.2%",
        "[INFO] Epoch 80/80 - Loss: 0.088 | Train Acc: 96.8% | Val Acc: 94.8%",
        "[STATUS] Optimization complete. Initializing model quantization...",
        "[BENCH] Quantized INT8 MobileNetV2 latency: 9ms on testing framework."
      ],
      lessons: "MobileNetV2 provides a highly efficient base for binary diagnostic triage. While quantization to INT8 reduces accuracy slightly (by 0.7%), it drops inference latencies by 3x, allowing local Tkinter GUIs to run efficiently."
    }
  ],

  articles: [
    {
      title: "Processing Subsurface Ocean Currents: An Xarray & NetCDF Guide",
      date: "March 15, 2026",
      readTime: "6 min read",
      summary: "A practical guide to utilizing Python's Xarray library to load, slice, and preprocess multi-gigabyte gridded oceanographic datasets in NetCDF formats.",
      content: `### Slicing Climate Tensors Natively

Oceanographic observations are commonly compiled in NetCDF formats, storing multi-dimensional spatial-temporal grids (lat, lon, depth, time). Loading these directly into host memory causes out-of-memory errors on standard developer laptops.

### The Power of Lazy Loading

Xarray acts as a wrapper around NumPy and Dask, allowing developers to load datasets lazily—reading metadata coordinates first and loading numerical matrices into memory only when operations are executed.

\`\`\`python
import xarray as xr

# Load gridded sea surface variables lazy
dataset = xr.open_dataset("sst_anomalies_2026.nc", chunks={"time": 100})
print(dataset)
\`\`\`

### Computing Spatial Anomaly Anomalies

We slice coordinates and compute historical temperature anomalies (subtracting long-term seasonal means) efficiently:

$$\\Delta T(x, y, t) = T(x, y, t) - \\mu_{seasonal}(x, y)$$

\`\`\`python
# Slicing specific coordinates and computing anomalies
ocean_slice = dataset.sel(lat=slice(-5, 5), lon=slice(120, 280))
climatology = ocean_slice.groupby("time.month").mean("time")
anomalies = ocean_slice.groupby("time.month") - climatology
\`\`\`

This outputs clean coordinate tensors, ready to be converted to NumPy arrays and fed into neural network layers.`
    },
    {
      title: "Uncertainty in Deep Learning: Implementing Bayesian Neural Networks for Climate Shifts",
      date: "February 10, 2026",
      readTime: "9 min read",
      summary: "How to introduce variational layers into deep regression networks to output reliable diagnostic uncertainty indices in ENSO forecasts.",
      content: `### The Problem with Overconfidence in Climate AI

Deterministic deep neural networks output single values. During climate changes or severe weather anomalies (out-of-distribution events), these models still make predictions with no indication of confidence.

### Variational Bayes by Backprop

We replace fixed scalar weights with probability distributions. Each weight is sampled from a Gaussian distribution:

$$w \\sim \\mathcal{N}(\\mu, \\sigma^2)$$

The network is optimized using the Evidence Lower Bound (ELBO), balancing data fit against a Kullback-Leibler prior penalty:

$$\\mathcal{L}(\\theta) = \\text{KL}(q(w|\\theta) \\parallel p(w)) - \\mathbb{E}_{q(w|\\theta)}[\\log p(\\mathcal{D}|w)]$$

By wrapping standard convolution and recurrent cells with stochastic weight samplers, the model estimates both aleatoric (data noise) and epistemic (model parameter) uncertainties, providing essential confidence bounds for global climatologists.`
    }
  ],

  presentations: [
    {
      title: "Deep Learning for Oceanographic ENSO Prediction",
      event: "INCOIS Seminar Presentation",
      date: "March 2026",
      abstract: "Presenting spatial-temporal convolutional and Bayesian network architectures optimized for predicting Sea Surface Temperature anomalies using NetCDF variables.",
      type: "Oral & Slide Seminar",
      slideThumb: "slide_bayesian_cnn",
      slideCount: "18 Slides",
      pdfUrl: "#",
      videoUrl: "#"
    },
    {
      title: "GUI Systems for Melanoma Diagnosis Stage Estimation",
      event: "M.Sc. Project Review Committee",
      date: "May 2025",
      abstract: "Demonstrating how MobileNetV2 and custom convolutional neural networks can be integrated into local Tkinter GUI applications to run dermatoscopic image diagnoses.",
      type: "Project Presentation & Demo",
      slideThumb: "poster_climate_pinn",
      slideCount: "12 Slides",
      pdfUrl: "#",
      videoUrl: "#"
    }
  ],

  gallery: [
    {
      title: "MobileNetV2 Diagnostic Confidence Outputs",
      category: "Dermatoscopy",
      description: "Visual interface of our melanoma detection GUI, highlighting diagnostic confidence bars and model classification probabilities.",
      type: "GUI Interface View",
      id: "gallery-gradcam"
    },
    {
      title: "ENSO Predicted Sea Surface Temperature Anomaly Map",
      category: "Climate Modeling",
      description: "Comparison showing gridded sea surface temp anomalies: actual observations vs Bayesian predictions, demonstrating accurate spatial boundary fits.",
      type: "Ocean Index Map",
      id: "gallery-climate"
    },
    {
      title: "Custom CNN Convolution Layers Layout",
      category: "Neural Network Architecture",
      description: "Sleek spatial layout showing the 5-layer CNN architecture, including 2D convolution filters, batch normalization steps, and max pooling operations.",
      type: "Network Architecture Diagram",
      id: "gallery-architecture"
    },
    {
      title: "Bayesian Forecast Loss Minimization Curve",
      category: "Optimization",
      description: "Evaluation curves showing training ELBO loss reduction and validation correlation convergence over training epochs.",
      type: "Training Performance Curves",
      id: "gallery-curves"
    },
    {
      title: "Confusion Matrix: MobileNetV2 Binary Melanoma Triage",
      category: "Evaluation Metrics",
      description: "A confusion matrix illustrating the binary classification performance of MobileNetV2, highlighting the 94.8% validation accuracy.",
      type: "Confusion Matrix",
      id: "gallery-matrix"
    }
  ],

  cv: {
    education: [
      {
        degree: "M.Sc. in Computer Science",
        institution: "Central University of Rajasthan",
        period: "2024 - 2026 (Expected June 2026)",
        details: "Focus on Deep Learning, Computer Vision, and Ocean Climate Prediction models. Specialized coursework in Scientific Data Processing and Neural Architecture Design."
      },
      {
        degree: "B.S. in Computer Science",
        institution: "University of Calicut",
        period: "2021 - 2024",
        details: "Graduated with Honors. Core training in programming, data structures, linear algebra, and statistical computing."
      }
    ],
    experience: [
      {
        role: "Deep Learning Intern",
        organization: "Indian National Centre for Ocean Information Services (INCOIS)",
        period: "Jan 2026 - Present",
        details: "Developed deep learning models for ENSO prediction using large-scale ocean and climate datasets. Processed and analyzed NetCDF data (SST, subsurface variables) using Python (Xarray, NumPy, Pandas). Implemented Bayesian Neural Networks (BNNs) to improve forecasting accuracy. Utilized high-performance computing (HPC) systems for large-scale model training."
      }
    ],
    awards: [
      { title: "Neural Networks and Deep Learning Certification", year: "2025", body: "Authorized by DeepLearning.AI via Coursera, verifying core skills in deep neural architectures and optimization." },
      { title: "Machine Learning Internship Certification", year: "2025", body: "Awarded by Univision, completing projects in diagnostic imaging and classification pipelines." }
    ],
    skills: {
      frameworks: ["TensorFlow", "Keras", "NumPy", "Pandas", "Xarray", "NetCDF4", "Matplotlib", "OpenCV"],
      languages: ["Python", "C (Basic)", "SQL", "HTML / CSS", "JavaScript (ES6)"],
      concepts: ["Convolutional Neural Networks (CNN)", "Bayesian Neural Networks (BNN)", "ENSO Climate Forecasting", "NetCDF Data Processing", "GPU Compute / HPC systems", "Model Optimization", "GUI Application Development"]
    },
    languagesList: [
      { name: "Malayalam", proficiency: "Proficient" },
      { name: "English", proficiency: "Intermediate" },
      { name: "Hindi", proficiency: "Elementary" }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = portfolioData;
}
