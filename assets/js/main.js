document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === entry.target.id) link.classList.add('active');
                });
            }
        });
    }, { rootMargin: "-30% 0px -70% 0px" });
    sections.forEach(section => observer.observe(section));

    const translations = {
        pageTitle: { zh: `呂嘉洋 (Max) | 個人履歷`, en: `Chia-Yang Lu (Max) | Personal Resume` },
        name: { zh: `呂嘉洋 (MAX)`, en: `MAX LU` },
        jobTitle: { zh: `雲端數據工程師`, en: `CLOUD DATA ENGINEER` },
        switchLangBtn: { zh: `EN_LANG`, en: `ZH_LANG` },
        navAbout: { zh: `關於我 // ABOUT`, en: `ABOUT // 關於我` },
        navEducation: { zh: `學歷 // EDU`, en: `EDU // 學歷` },
        navCerts: { zh: `證照與技能 // SKILLS`, en: `SKILLS // 證照與技能` },
        navExperience: { zh: `經歷 // EXP`, en: `EXP // 經歷` },
        navProjects: { zh: `專案與研究 // PROJ`, en: `PROJ // 專案與研究` },
        aboutHeader: { zh: `SYS: 關於我`, en: `SYS: ABOUT` },

        aboutP1: { zh: `您好！我是 <strong class="text-white">呂嘉洋 (Max)</strong>，畢業於<strong class="text-white">國立臺北大學</strong>資管所。`, en: `Hi! I’m <strong class="text-white">Max Lu</strong>, Master in Information Management from NTPU.` },
        aboutP2: { zh: `具備強大的<strong class="text-white">資料工程與雲端架構</strong>能力，擁有多張 AWS 與 GCP 證照。`, en: `Experienced in <strong class="text-white">Data Engineering & Cloud Architecture</strong> with AWS & GCP certs.` },
        aboutP3: { zh: `精通 Python、Terraform、SQL，擅長數據 ETL 與自動化基礎設施建置。`, en: `Proficient in Python, Terraform, SQL for ETL and automated IaC.` },

        experienceHeader: { zh: `SYS: 經歷`, en: `SYS: EXPERIENCE` },
        expDate1: { zh: `2025/05 — 至今`, en: `05/2025 — Present` },
        expTitle1: { zh: `雲端數據工程師 <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// 零壹科技 羽昇國際</span>`, en: `Cloud Data Engineer <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// WingWill</span>` },
        expDesc1_1: { zh: `執行 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AWS 與 GCP</u> 雙雲環境下的數據與<u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">生成式 AI 架構設計</u>。`, en: `Designed <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">GenAI & Data architectures</u> on AWS & GCP.` },
        expDesc1_2: { zh: `<u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">IaC 自動化平台</u>的開發與實施，以提升部署效率與維運標準化。`, en: `Implemented <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">IaC automation platforms</u> to enhance deployment efficiency.` },

        expDate2: { zh: `2023/09 — 2025/09`, en: `09/2023 — 09/2025` },
        expTitle2: { zh: `研究助理 <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// 國科會 AI網教系統</span>`, en: `Research Assistant <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// NSTC AI Tennis</span>` },
        expDesc2_1: { zh: `作為核心成員，開發並部署國科會 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AI 虛擬網球教練系統</u>。`, en: `Developed and deployed <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">NSTC AI Virtual Tennis Coach System</u>.` },
        expDesc2_2: { zh: `負責 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Gen AI 後端架構</u> 設計與實作，提供即時教練反饋功能。`, en: `Implemented <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Gen AI Backend</u> for real-time coaching feedback.` },
        expDesc2_3: { zh: `使用 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">JavaScript</u> 開發系統介面，並參與專案管理。`, en: `Developed UI with <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">JavaScript</u> & handled project management.` },

        expDate3: { zh: `2024/04 — 2025/05`, en: `04/2024 — 05/2025` },
        expTitle3: { zh: `AWS 技術實習生 <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// 博弘雲端</span>`, en: `AWS Tech Intern <span class="font-light text-neutral-500 block sm:inline sm:ml-2 tracking-normal">// Nextlink</span>` },
        expDesc3_1: { zh: `負責 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AWS 服務</u>的技術文件撰寫與標準化。`, en: `Standardized technical docs for <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AWS services</u>.` },
        expDesc3_2: { zh: `執行雲端<u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">概念驗證 (PoC)</u>，提供客戶解決方案技術支持。`, en: `Executed cloud <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Proof of Concept (PoC)</u> to validate new tech.` },

        certsHeader: { zh: `SYS: 證照與技術`, en: `SYS: SKILLS` }, certsTitle1: { zh: `專業認證 // CERTS`, en: `CERTIFICATIONS // 專業認證` },
        certSAP: { zh: `AWS 解決方案架構師 (SAP)`, en: `AWS Solutions Architect Pro (SAP)` },
        certPDE: { zh: `GCP 資料工程師 (PDE)`, en: `GCP Data Engineer Pro (PDE)` },
        certPMLE: { zh: `GCP 機器學習工程師 (PMLE)`, en: `GCP ML Engineer Pro (PMLE)` },
        certMLS: { zh: `AWS 機器學習 (MLS)`, en: `AWS ML Specialty (MLS)` },
        certSAA: { zh: `AWS 解決方案架構師 (SAA)`, en: `AWS Solutions Architect (SAA)` },
        certDEA: { zh: `AWS 資料工程師 (DEA)`, en: `AWS Data Engineer (DEA)` },
        certMLA: { zh: `AWS 機器學習 (MLA)`, en: `AWS ML Associate (MLA)` },
        certCCP: { zh: `AWS 雲端從業人員 (CCP)`, en: `AWS Cloud Practitioner (CCP)` },
        certAIF: { zh: `AWS AI 從業人員 (AIF)`, en: `AWS AI Practitioner (AIF)` },
        certAZURE: { zh: `Azure DP-100`, en: `Azure Certified DP-100` },
        certsTitle2: { zh: `技術能力 // TECH`, en: `TECH SKILLS // 技術能力` },

        projectsHeader: { zh: `SYS: 專案與研究`, en: `SYS: PROJECTS` },
        projTitle1: { zh: `GCP Looker 技術諮詢與顧問 (TAM)`, en: `GCP Looker Tech Consultant (TAM)` },
        projDesc1_1: { zh: `主導金融數據中台的 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">GCP Looker</u> 導入策略與架構諮詢。`, en: `Led <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">GCP Looker</u> strategy & architecture for financial data platforms.` },

        projTitle2: { zh: `AWS 模組化基礎設施自動化部署`, en: `AWS Modular IaC Automation` },
        projDesc2_1: { zh: `利用 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Terraform</u> 構建高可用的 AWS 三層式架構。`, en: `Built highly available AWS 3-tier architecture with <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Terraform</u>.` },
        projDesc2_2: { zh: `開發<u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">參數化模組</u>，支援跨變數快速自定義基礎設施部署。`, en: `Developed <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">parameterized modules</u> for rapid customizable deployments.` },

        projTitle3: { zh: `Vault & Terraform & GCP 架構轉型`, en: `Vault & Terraform GCP Transformation` },
        projDesc3_1: { zh: `整合 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Vault</u> 將 GCP 金鑰轉型為「動態憑證」架構。`, en: `Integrated <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Vault</u> to transition GCP keys to a dynamic credential architecture.` },

        projTitle4: { zh: `生成式 AI 平台建置 (製造業)`, en: `GenAI Platform (Manufacturing)` },
        projDesc4_1: { zh: `部署 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Amazon Bedrock RAG</u> 自動化架構。`, en: `Deployed automated <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Amazon Bedrock RAG</u> architecture.` },
        projDesc4_2: { zh: `整合 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Amazon Redshift</u> 與 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Python</u> 執行大規模資料處理。`, en: `Integrated <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Amazon Redshift</u> & <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Python</u> for large-scale data ops.` },

        projTitle5: { zh: `自動化雲環境維運系統`, en: `Automated Cloud Operations` },
        projDesc5_1: { zh: `使用 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">CloudWatch</u>, <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">EventBridge</u> 與 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Lambda</u> 自動化修復機制。`, en: `Automated EC2 remediation using <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">CloudWatch</u>, <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">EventBridge</u> & <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Lambda</u>.` },
        projDesc5_2: { zh: `串接 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">API Gateway</u> 實現自動化節能降低成本。`, en: `Implemented cost-saving automation through <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">API Gateway</u>.` },

        projTitle6: { zh: `企業 AWS 追蹤工具開發`, en: `AWS Tech Tracker Development` },
        projDesc6_1: { zh: `整合 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Python 爬蟲</u> 與 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Prompt Engineering</u> 自動摘要最新技術文件。`, en: `Built <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Python scrapers</u> & used <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">Prompt Engineering</u> for tech summaries.` },

        projTitle7: { zh: `零售時間序列預測模型`, en: `Retail Time-series Forecasting` },
        projDesc7_1: { zh: `建立 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AWS Lambda</u> 自動化 ETL 流水線實現資料清洗。`, en: `Built <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">AWS Lambda</u> automated ETL pipelines for data cleansing.` },
        projDesc7_2: { zh: `運用 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">SageMaker Canvas</u> 構建模型，達成 83% 預測準確率。`, en: `Utilized <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">SageMaker Canvas</u> reaching 83% prediction accuracy.` },

        projTitle8: { zh: `虛擬網球教練 App`, en: `Virtual Tennis Coach App` },
        projDesc8_1: { zh: `透過 API 整合 <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">LLM 技術</u>建構即時運動回饋。`, en: `Integrated <u class="decoration-[#ff6b00] decoration-2 underline-offset-4 text-white">LLM technology</u> via API for instant feedback.` },

        educationHeader: { zh: `SYS: 教育背景`, en: `SYS: EDUCATION` }, eduDate1: { zh: `2019 — 2025`, en: `2019 — 2025` },
        eduUni1: { zh: `國立臺北大學 資訊管理所 碩士`, en: `NTPU Master of Information Management` },
        eduMajor1: { zh: `[ LOG ] GPA: 4.3/4.3 <br>[ LOG ] 輔修科目: 經濟 <br>[ LOG ] 學分學程: 英語商務溝通`, en: `[ LOG ] GPA: 4.3/4.3 <br>[ LOG ] Minor: Economics <br>[ LOG ] Program: English Business Comm` }
    };

    let currentLang = 'zh';
    const updateTextContent = (lang) => {
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (translations[key] && translations[key][lang]) el.innerHTML = translations[key][lang];
        });
    };

    document.getElementById('lang-switcher').addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'zh' : 'en';
        updateTextContent(currentLang);
    });
    updateTextContent(currentLang);
});
