<!-- site: https://maddy0001.vercel.app -->
<div align="center">

<img src="assets/header.gif" width="800" alt="Madhusuthanan Gunasekaran, with a black hole turning above the name">

# Madhusuthanan Gunasekaran

<img src="assets/roles.svg" width="800" alt="AI/ML Engineer, Building multi-agent systems, Data Science at SRM, Technical Lead at Devvit, Training models, then shipping them">

**M.Tech Data Science, SRM Chennai** · Chennai, India

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&labelColor=000000&color=ffffff)](https://maddy0001.vercel.app) [![Resume](https://img.shields.io/badge/Resume-000000?style=for-the-badge&labelColor=000000&color=ffffff)](https://maddy0001.vercel.app/uploads/madhusuthanan-gunasekaran-resume.pdf) [![Email](https://img.shields.io/badge/Email-000000?style=for-the-badge&labelColor=000000&color=ffffff)](mailto:madhusudhanan0001@gmail.com) [![LinkedIn](https://img.shields.io/badge/LinkedIn-000000?style=for-the-badge&labelColor=000000&color=ffffff)](https://www.linkedin.com/in/madhusuthanan-g-maddy0001/)

</div>

## About me

I studied computer science and started out building web apps. Now I work on **machine learning** and **LLM agents**, and I like taking a model all the way to a working product: a plasma reactor twin, a **debate coach**, a water quality alarm.

| M.Tech CGPA | hackathon finals | projects built | best R² on V-FAB |
|---|---|---|---|
| **9.00** | **3** | **6** | **0.989** |

## Insights

<img src="assets/timeline.svg" width="800" alt="Career timeline">

<img src="assets/tools.svg" width="800" alt="Most used tools">

## Experience

### Infosys Springboard

**AI Intern, Internship 7.0 (B2)** · Jul 2026 – Sep 2026 · Virtual

Track: Agentic AI Debate Coaching and Intelligent Presentation Analysis Platform.

- Completed the internship and earned the certificate of completion.
- Built ClashLab, a full-stack AI coaching platform for debate and presentation practice.
- Gave learners, debate coaches, educators and admins their own dashboards and access rules.

`LangGraph` `FastAPI` `React` `Supabase` `Gemini`

### IIT Gandhinagar

**Summer Research Intern, SRIP 2026** · May 2026 – Jul 2026 · Gandhinagar, Gujarat

- Built machine learning surrogate models for a PECVD reactor digital twin. They predict deposition rate, film thickness and non-uniformity.
- Compared six regression algorithms with 5-fold cross-validation and chose CatBoost, with test R² between 0.982 and 0.989.
- Worked under Tarun Agarwal to serve the models over a FastAPI REST API that feeds a Unity 3D environment in real time.

`CatBoost` `FastAPI` `Unity 3D`

### Devvit

**Founding Team, Technical Lead & Community** · Apr 2026 – Present · Chennai, Tamil Nadu

Early-stage startup. I'm on the founding team and lead the technical and community side.

### AICTE EduSkills & Google for Developers

**AI-ML Virtual Intern** · Jan 2026 – Mar 2026 · Virtual

- Completed a 10-week AI-ML virtual internship under the National Internship Portal.
- Worked through supervised and unsupervised ML, deep learning, NLP and generative AI on real-world datasets.
- Finished with Grade O (Outstanding), the highest band (90–100).

`Deep learning` `NLP` `Generative AI`

### Zidio Development

**Data Science & Analytics Intern** · Apr 2025 – Jul 2025 · Remote

- Built end-to-end data pipelines for exploratory analysis and predictive modelling.
- Developed dashboards and automated reports that cut manual data processing time by 40%.
- Used feature engineering, statistical analysis and model evaluation to answer business questions.

`Data pipelines` `Dashboards`

### NextGen AI Frameworks

**AI/ML Engineer Intern** · Sep 2024 – Nov 2024 · Remote

- Developed and deployed machine learning models for business applications.
- Added data quality checks, feature engineering and reproducible ML workflows, with documentation.
- Explained model results to stakeholders so they could act on them.

`Machine learning` `MLOps`

### Salesforce Virtual Internship, AICTE

**Salesforce Administrator Intern** · Oct 2022 – Dec 2022 · Online

- Improved CRM workflows and data management in Salesforce.
- Created reports and dashboards for stakeholder decisions.

`Salesforce` `CRM`

### IVTL Infoview Technologies

**Web Developer Trainee (Apprenticeship)** · Oct 2021 – Sep 2022 · Remote Dev Centre

- Co-developed a full-stack CRUD web application with React.js, Node.js and MongoDB.
- Designed RESTful APIs and database schemas, with CI/CD-aware deployment.

`React.js` `Node.js` `MongoDB`

## Projects

### [ClashLab](https://github.com/maddy0001/debate-coach-platform) · Infosys Springboard

> AI debate coach and presentation analysis, 2026

Practise a debate against an AI opponent while a separate AI judge scores each round, or record a talk and get feedback on pace, filler words and delivery. It uses four kinds of agent: a fixed RAG pipeline, a multi-agent debate, a research loop and a coach that picks its own tools. If Gemini fails, Groq takes over.

**4** agent patterns · **54** API checks · **4** user roles

`LangGraph` `FastAPI` `React` `Supabase` `pgvector` `Gemini` `Groq`

### V-FAB · Research

> PECVD multiscale digital twin, IITGN SRIP 2026

An interactive virtual reactor for growing silicon nitride thin films. One model learns from semi-empirical equations for NH3-free recipes, the other from a published 1,000-row dataset. Both sit behind one FastAPI app and answer a 3D interface in milliseconds, in place of slow physics simulations.

**0.989** best test R² · **6** algorithms compared · **1,000** published rows

`CatBoost` `FastAPI` `Unity 3D` `Python`

### [AutoFlow AI](https://github.com/maddy0001/autoflow-ai) · Finalist

> Autonomous placement coach, StudAI Foundry 2026

Six agents read a student's resume and write a personal 30-day AI/ML placement roadmap with nobody in the loop. It retrieves from 52 real job descriptions and falls back from Groq to NVIDIA NIM to Gemini under rate limits. It also syncs LeetCode, exports to calendar and streams progress live.

**6** agents · **52** real job descriptions · **30** day roadmap

`CrewAI` `FastAPI` `ChromaDB` `React` `TypeScript` `TailwindCSS`

### [AgentReady Score](https://github.com/maddy0001/AgentReady-Score) · Finalist

> Retail API diagnostics, SAP × Great Lakes 2026

Scores how ready a retailer is for AI shopping agents. A Random Forest trained on 100K real Olist orders gives the score, an Isolation Forest flags odd return patterns, and the dashboard ranks fixes by yearly revenue impact.

**0.94** model R² · **2.1** mean abs. error · **100K** real orders

`Random Forest` `Isolation Forest` `React` `Recharts` `FastAPI` `SQLAlchemy`

### [Water Early Warning](https://github.com/maddy0001/water-quality-early-warning) · M.Tech

> Contamination alerts, M.Tech project

Watches water quality and warns before it turns unsafe. An ensemble classifies potability with 73.2% accuracy, a BiLSTM with attention forecasts pH 24 hours ahead, and SHAP explains each alert on a four-level scale from normal to critical. I presented the paper behind it at the ICESC 2026 conference.

**90.9%** anomaly F1 · **&lt;50ms** alert latency · **0.912** forecast R²

`XGBoost` `BiLSTM-Attention` `Isolation Forest` `SHAP`

### [ResearchMind](https://github.com/maddy0001/ResearchMind) · RAG

> AI research assistant

Reads academic papers, searches them by meaning and answers questions across several sources, with citations. Researchers can query, compare and summarise literature in seconds.

**RAG** semantic search · **PDF** and web sources · **Cited** answers

`LangChain` `ChromaDB` `RAG` `Python`

## Tech stack

| Area | Tools |
|---|---|
| **Programming** | `Python` `SQL` `Java (OOPs)` `JavaScript` `TypeScript` `C` |
| **Data science and analytics** | `Pandas` `NumPy` `Matplotlib` `Seaborn` `Recharts` `Exploratory Data Analysis` `Statistical Analysis` `Predictive Modelling` `Feature Engineering` `Data Quality Checks` `Data Pipelines` `ETL` `Dashboards` `Apache Kafka (basic)` |
| **Machine learning** | `Scikit-Learn` `XGBoost` `CatBoost` `Random Forest` `Isolation Forest` `Regression` `Classification` `Ensemble Learning` `Anomaly Detection` `Time Series Forecasting` `Cross-Validation` `SHAP` `Explainable AI` `Surrogate Models` |
| **Deep learning and NLP** | `PyTorch` `TensorFlow` `Transformers` `Sentence Transformers` `BiLSTM` `Attention` `NLP` `Speech Analysis` `XTTS` |
| **Generative AI and agents** | `LangChain` `LangGraph` `CrewAI` `Gemini API` `NVIDIA NIM` `Groq` `RAG` `Multi-Agent Systems` `ReAct Agents` `Tool Calling` `LLM Fine-tuning` `Prompt Engineering` `Embeddings` `Semantic Search` `Vector Databases` `ChromaDB` `pgvector` |
| **MLOps and backend** | `MLflow` `Docker` `FastAPI` `Flask` `Git` `GitHub` `GitHub Actions` `CI/CD` `Streamlit` `SQLAlchemy` `REST APIs` `JWT Auth` `Postman` `Linux` `Bitbucket` |
| **Databases and cloud** | `PostgreSQL` `MySQL` `MongoDB` `SQLite` `Supabase` `Snowflake` `AWS` `Salesforce` |
| **Web and hardware** | `React.js` `Node.js` `Vite` `Tailwind CSS` `Bootstrap` `HTML` `CSS` `Jetson Orin Nano` `Raspberry Pi` |
| **Learning and exploring** | `Hugging Face` `Keras` `OpenCV` `spaCy` `LightGBM` `SciPy` `Plotly` `Tableau` `Power BI` `Jupyter` `Google Colab` `Kaggle` `Apache Spark` `Apache Airflow` `Databricks` `BigQuery` `dbt` `DVC` `Weights & Biases` `Optuna` `ONNX` `Kubernetes` `LlamaIndex` `Ollama` `OpenAI API` `Claude` `MCP` `Qdrant` `Pinecone` `FAISS` `R` `Google Cloud` `Azure` |

## Achievements

| Result | Event | Year |
|---|---|---|
| **Paper** | ICESC 2026, real-time water quality monitoring | 2026 |
| **Top 5** | TANFINET Hackathon, NetFault-AI | 2026 |
| **Finalist** | StudAI Foundry Hackathon, AutoFlow AI | 2026 |
| **Finalist** | SAP × Great Lakes HackFest, AgentReady Score | 2026 |
| **Grade O** | AICTE EduSkills AI-ML Internship | 2026 |

## Certificates

| Certificate | Issuer |
|---|---|
| Agentic AI Internship 7.0 | Infosys Springboard |
| Agentic AI Foundations Associate | Oracle |
| GCI World 2026, Data Science | The University of Tokyo |
| Certified Cloud Practitioner | AWS |
| Certified AI Practitioner | AWS |
| Certified Software Tester | ISTQB |
| SnowPro Associate: Platform | Snowflake |
| Programming Essentials in Python | Cisco / OpenEDG |
| Introduction to Cybersecurity | Cisco |
| Internet of Things | NPTEL |
| Cloud Computing 101 | AWS Educate |

## Education

| Degree | School | Years | Score |
|---|---|---|---|
| **M.Tech, Data Science** | SRM Institute of Science and Technology, Kattankulathur | Aug 2025 – Present | CGPA 9.00 / 10 |
| **B.E., Computer Science & Engineering** | K.S. Rangasamy College of Technology, Tiruchengode | Jul 2019 – Apr 2023 | CGPA 8.76 / 10 |

## Right now

- **Studying**, M.Tech Data Science, SRM (Since Aug 2025): CGPA 9.00 out of 10 so far.
- **Building**, Founding team, Devvit (Since Apr 2026): I lead the technical and community side of an early-stage startup.
- **Looking for**, AI/ML roles and research (Open now): Teams that want a model taken all the way to a working product.

## How I build

- **Always have a plan B**: AutoFlow AI moves from Groq to NVIDIA NIM to Gemini when a provider hits its limit. ClashLab moves from Gemini to Groq.
- **Compare before choosing**: For V-FAB I tested six regression algorithms with 5-fold cross-validation before picking CatBoost.
- **Show the reason**: SHAP explains each water quality alert, and ResearchMind cites its sources.
- **Finish the product**: Models go behind a FastAPI service and in front of real people, from React dashboards to a Unity 3D reactor.

## Outside the lab

- **Hackathon project lead**, AutoFlow AI, NetFault-AI and AgentReady Score teams (2026)
- **Freelance graphic designer**, Also ran digital literacy sessions on blockchain, AI and NFTs, online and offline
- **Languages**, English and Tamil (fluent), Telugu (conversational)

## GitHub activity

<img src="assets/activity.svg" width="800" alt="Contributions in the last year, with a small ship flying over them">

<img src="assets/stats.svg" width="800" alt="Repositories, stars and top languages">

<sub>Redrawn every day from my public GitHub data.</sub>

## Contact

I'm open to AI/ML roles, research collaborations and good problems to solve. Email is the fastest way to reach me.

[Email](mailto:madhusudhanan0001@gmail.com) · [GitHub](https://github.com/maddy0001) · [LinkedIn](https://www.linkedin.com/in/madhusuthanan-g-maddy0001/)

---

> We used to look up at the sky and wonder at our place in the stars. Now we just look down and worry about our place in the dirt.
>
> Interstellar (2014)
