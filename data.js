// Helper constructors
const F = (name, color, ...children) => ({ name, type:'folder', color, children });
const f = (name, title, body) => ({ name, type:'file', title, body });

// ── TREE ────────────────────────────────────────────────────────────────────
const TREE = F('ILAN', null,

  F('Engineering', '#2563EB',

    F('AI + Machine Learning', '#2563EB',
      F('Active Projects', '#2563EB',
        f('pyibis', 'pyibis — Harvard BIS Monitor', {
          status:'starting', track:'main',
          desc:'Rewriting the BIS (Bispectral Index) anesthesia monitor from MATLAB to Python for Dr. Chris Connor at Harvard Medical School. BIS monitors measure depth of anesthesia from raw EEG — used in real ORs every day.',
          stack:['Python','numpy','scipy','MNE (planned)'],
          highlight:'Most impressive project on resume. Harvard Medical School at 15.',
          next:['First meeting Mar 12 — understand scope and codebase','Get GitHub access','Start translating MATLAB DSP code to Python'],
          note:"Ilan's mom is an anesthesiologist at Faulkner Hospital (MGB) and uses BIS monitors in surgery daily — unique context no other student has."
        }),
        f('spike_detector', 'Spike Detector + Visualizer', {
          status:'done', track:'side',
          desc:'Python pipeline for detecting eye-blink EMG artifacts in EEG recordings from a Backyard Brains SpikerBox headband. Adaptive rolling threshold (mean + 4σ over 1s window), Butterworth bandpass 1–50 Hz, matplotlib plots, CSV log, professional PDF report.',
          stack:['Python','numpy','scipy','matplotlib','reportlab','watchdog','soundfile'],
          highlight:'Professional PDF report with 10 academic citations, generated from live WAV data.',
          next:['Collect more recordings','Eventually feed data into larger BCI pipeline'],
          note:'Two bugs fixed: astronomical max_amp values (filtfilt numerical instability) and matplotlib threading crash (solved with queue.Queue pattern).'
        }),
        f('mantis', 'Mantis AI Space', {
          status:'active', track:'side',
          desc:"Building a knowledge graph on Mantis (MIT CSAIL) around EEG biomarkers in Alzheimer's research. Mapping delta/theta wave patterns and coherence measures to disease progression, pulling from PubMed literature.",
          stack:['Python','Mantis Platform','PubMed API'],
          highlight:"Direct pitch to one of the world's top Alzheimer's genetics researchers (Prof. Kellis).",
          next:["Build the EEG biomarkers knowledge graph","Ingest PubMed papers as data source","Connect to Harvard EEG / pyibis work"]
        }),
        f('pulse', 'Pulse — AI News Dashboard', {
          status:'done', track:'side',
          desc:'Full-stack LLM-powered news aggregator. 9 RSS feeds + NewsAPI → Claude batch-summarizes → importance-ranked feed with breaking news, dark mode, topic filters, and preference sliders.',
          stack:['Next.js 15','Tailwind','Framer Motion','Claude API','NewsAPI','Vercel'],
          highlight:'Live at news-dashboard-bay.vercel.app',
          next:['No active work — deployed and running']
        }),
        f('voice_assistant', 'Voice Assistant (Planned)', {
          status:'planned', track:'fun',
          desc:'Raspberry Pi-based voice assistant with personalized memory. Whisper speech-to-text + Claude backend. Dislikes Siri — wants something smarter, more contextual, with persistent memory.',
          stack:['Python','Whisper','Claude API','Raspberry Pi'],
          highlight:'Fun track. Start after prosthetic hand.',
          next:['After prosthetic hand is done']
        })
      ),
      F('Skills', '#2563EB',
        f('skills', 'AI + ML Skills', {
          status:null,
          desc:'Current skill level across AI and machine learning topics.',
          sections:[
            {title:'Strong', items:['Python — real projects, signal processing, data pipelines','Signal processing — Butterworth filters, FFT, adaptive thresholding','matplotlib — dark theme plots, threading, non-blocking GUI','Data pipelines — file watchers, CSV logging, WAV processing']},
            {title:'Learning', items:['Machine learning fundamentals','Statistics + linear algebra (math foundation)']},
            {title:'Gaps to Fill', items:['PyTorch / deep learning (hands-on)','Computer vision (OpenCV)','Working with real biological datasets (MNE, PhysioNet)','Model training, overfitting, evaluation']}
          ]
        }),
        f('languages', 'Programming Languages', {
          status:null,
          desc:'All languages and tools in active use.',
          sections:[
            {title:'Languages', items:['Python — primary, used for everything','JavaScript / Next.js — Pulse, portfolio site','C# — Unity game development','C++ — Arduino / embedded projects','Java — learning via AP CS']},
            {title:'Key Libraries', items:['numpy, scipy, matplotlib, soundfile — signal processing','reportlab — PDF generation','Next.js 15, Tailwind, Framer Motion — web apps','Composio — API integrations (Sheets, Gmail, GitHub)']},
            {title:'Targets', items:['PyTorch (DL framework)','MNE-Python (EEG processing library)','OpenCV (computer vision)']}
          ]
        })
      ),
      F('Resources', '#2563EB',
        f('tools_infrastructure', 'Tools & Infrastructure', {
          status:null,
          desc:'Development environment, API keys, and tooling notes.',
          sections:[
            {title:'Composio', items:['API Key: ak_J-c_zjqCKS5gEMoFdu1W','Reinstall: claude mcp add --transport http connect-apps "https://backend.composio.dev/tool_router/trs_bLGjStY1KBII/mcp" --header "x-api-key: ak_J-c_zjqCKS5gEMoFdu1W"','Always use personal Google account (NOT school)']},
            {title:'VS Code', items:['Open files: open -a "Visual Studio Code" /path/to/file','code CLI not in PATH — always use open -a']},
            {title:'GitHub', items:['Username: IlanTurevsky','NEVER auto-push — only push when explicitly asked']},
            {title:'macOS', items:['Shell: zsh, M4 MacBook Air (2026)','Terminal lacks Automation permissions for Messages/Mail → fix in System Settings']}
          ]
        })
      ),
      F('Future', '#2563EB',
        f('future_ideas', 'AI + ML — Future Ideas', {
          status:'planned',
          desc:'Ideas and BHAGs for the AI + ML track.',
          sections:[
            {title:'BHAGs', items:['Train neural network on real EEG/BCI data to decode brain states','Build AI layer on top of BIS monitor output (anomaly detection, anesthesia depth prediction)','Apply ML to biological datasets — start with seizure detection on CHB-MIT','LLM tooling for research workflows']},
            {title:'8-Week Pivot Ideas', items:['PyTorch fundamentals crash course','Kaggle competition on biological data','Computer vision gesture recognition (ties into prosthetic hand)']},
            {title:'Watch List', items:['Spiking neural networks (brain-inspired AI)','1D CNN for EEG artifact detection (Frontiers 2022 paper)','Reinforcement learning for robotic arm (later)']}
          ]
        })
      )
    ),

    F('Robotics', '#4F46E5',
      F('Active Projects', '#4F46E5',
        f('prosthetic_hand', 'AI Vision Prosthetic Hand', {
          status:'active', track:'main',
          desc:'Robotic prosthetic hand controlled by AI vision + flex sensors. Currently in mechanical phase — making fingers move reliably before adding the AI layer. Using an existing 3D print design and focusing on AI/control uniqueness.',
          stack:['Python','OpenCV (planned)','Raspberry Pi','Servos','Flex Sensors'],
          highlight:'6-week roadmap: mechanical reliability → control code → AI vision (4 gestures).',
          next:['Wks 1–2: Mechanical — fishing line tension, servo mounts, no jamming','Wks 3–4: Control code — each finger = a function, smooth servo motion','Wks 5–6: AI vision — 4 gestures: open, fist, peace, thumbs up'],
          note:'Using someone else\'s 3D print design is fine. Impressiveness comes from the AI vision integration, clean code, and demo video.'
        }),
        f('drone', 'DJI Mini 5 Pro — School Drone Team', {
          status:'active', track:'side',
          desc:'Lead technician on Belmont Hill drone team, ranked #3 nationally in competition. Personal use: aerial photography, interested in monetizing footage.',
          stack:['DJI Mini 5 Pro','GoPro Hero 13'],
          highlight:'#3 nationally as lead technician.',
          next:['Monetize footage','Instagram content creation potential']
        }),
        f('follow_bot', 'Follow Bot (RC Car)', {
          status:'done', track:'side',
          desc:'Autonomous RC car that follows a target. On portfolio site (followbot.html). Filmed in 4K.',
          stack:['Python','Arduino','Sensors'],
          highlight:'On portfolio: car1/2/3.mp4'
        }),
        f('jacobs_ladder', "Jacob's Ladder", {
          status:'done', track:'side',
          desc:'High-voltage electrical arc project. Filmed and documented. jacobsladder3.mp4 is the only unmuted video on the portfolio.',
          stack:['High voltage electronics','Custom build'],
          highlight:"jacobsladder3 = only unmuted video on portfolio site."
        })
      ),
      F('Future', '#4F46E5',
        f('robotic_arm_rl', 'Robotic Arm — RL + Mimic Training', {
          status:'planned', track:'fun',
          desc:'Robotic arm trained using imitation learning + reinforcement learning. Too big for right now — simulation only until prosthetic hand is done. Direct sequel to the prosthetic hand project.',
          stack:['Python','PyBullet / MuJoCo (planned)','PyTorch'],
          highlight:'Do NOT start hardware. Simulation only. Revisit after prosthetic hand.',
          next:['Finish prosthetic hand first','Learn PyBullet basics (sim environment)','Imitation learning before RL']
        })
      )
    ),

    F('Electrical Engineering', '#0891B2',
      F('Skills', '#0891B2',
        f('ee_skills', 'Electrical Engineering Skills', {
          status:null,
          desc:'EE skills built through hardware projects.',
          sections:[
            {title:'Current', items:['Arduino / C++ — hardware projects (Jacob\'s Ladder, early builds)','Basic circuits — voltage, current, servo control','Raspberry Pi / Pico — robotics projects','Sensor integration — flex sensors, servos, cameras','SpikerBox hardware — EEG electrode setup, differential recording, grounding']},
            {title:'Devices Owned', items:['DJI Mini 5 Pro','GoPro Hero 13 Black','Raspberry Pi / Pico','Flipper Zero + Wi-Fi dev board (rarely used)','Backyard Brains SpikerBox','Arduino (past projects)']},
            {title:'To Learn', items:['PCB design (for clean prosthetic hand v2)','Signal acquisition hardware (for BCI work)','Embedded systems fundamentals deeper']}
          ]
        })
      )
    )
  ),

  F('Biology', '#059669',

    F('Neuroscience + BCI', '#059669',
      F('Active Projects', '#059669',
        f('spiker_box', 'SpikerBox EEG Mini-Project', {
          status:'active', track:'side',
          desc:'Backyard Brains SpikerBox (~$100 consumer kit). Headband with 2 forehead electrodes (differential pair) + ground clip behind earlobe. Records orbicularis oculi EMG artifacts (eye blinks) via EEG. Mini project — personal/educational.',
          stack:['Python','numpy','scipy','matplotlib','Backyard Brains SpikerBox'],
          highlight:'Taught real signal processing fundamentals. Basis for the spike_detector pipeline.',
          note:'2 electrodes = 1 differential recording = 1 signal channel (mono WAV). NOT 2 separate channels. Sample rate: 5000 Hz.'
        }),
        f('pyibis_harvard', 'pyibis — Harvard BIS Monitor', {
          status:'starting', track:'main',
          desc:'Same as in AI+ML/Active Projects. Cross-listed here because it is fundamentally a neuroscience project — rewriting clinical EEG signal processing at Harvard Medical School.',
          highlight:'First meeting: Thursday March 12, 2026.',
          next:['Prepare: show EEG background (SpikerBox)','Ask about scope, codebase structure, expected timeline']
        })
      ),
      F('Skills', '#059669',
        f('signal_processing', 'Signal Processing Skills', {
          status:null,
          desc:'EEG signal processing knowledge built from SpikerBox and pyibis work.',
          sections:[
            {title:'Filtering', items:['Butterworth bandpass filter (1–50 Hz for EEG/blink)','filtfilt vs lfilter: filtfilt = zero phase (forwards + backwards)','Why order 4: good rolloff/artifact tradeoff','Filter warmup: skip first 0.5s — edge artifact at t=0','300–3000 Hz = neural spikes (WRONG for EEG). 1–50 Hz is correct.']},
            {title:'Thresholding', items:['Global threshold (mean + Nσ over whole file): fails with baseline drift','Adaptive rolling threshold: local mean + 4σ over previous 1 second','Fixed absolute threshold: works when signal range is known','Refractory period: 150ms minimum between blinks (NOT 3ms — that\'s neural spikes)']},
            {title:'To Learn', items:['FFT, spectrograms, power spectral density','EEG bands: delta (0.5–4), theta (4–8), alpha (8–12), beta (12–30), gamma (30+) Hz','ICA — artifact removal in multi-channel EEG','MNE-Python library','Epoch-based analysis']}
          ]
        })
      ),
      F('Resources', '#059669',
        f('datasets', 'EEG Datasets + Literature', {
          status:null,
          desc:'Public EEG datasets and key papers for future research.',
          sections:[
            {title:'Top Datasets', items:['CHB-MIT — epileptic EEG, 22 subjects (PhysioNet) → seizure detection ⭐','BCI Competition IV — motor imagery → left/right hand imagined movement ⭐','Sleep-EDF — sleep stage classification (PhysioNet)','DEAP / SEED — emotion recognition from EEG','PhysioNet / OpenNeuro — general EEG data']},
            {title:'Hardware Options', items:['SpikerBox — already owned (~$100, 2-electrode)','NeuroSky MindWave — ~$100, simple SDK','Muse 2 — ~$250, good SDK, 4 channels, Bluetooth','OpenBCI Cyton — ~$500, best consumer, 8 channels']},
            {title:'Key Literature (Spike Detector PDF)', items:['PubMed 26560852 — threshold-based blink detection, single prefrontal channel','PubMed 23532464 — statistical thresholding on raw EEG','Frontiers 2022 — 1D CNN for blink artifact removal','Scientific Reports 2021 — k-means + SSA single-channel blink removal','IEEE 2015 — Butterworth bandpass comparison for EEG']}
          ]
        })
      ),
      F('People', '#059669',
        f('dr_chris_connor', 'Dr. Chris Connor', {
          status:'active',
          desc:'Research mentor at Harvard Medical School. Project: pyibis — rewriting BIS monitor from MATLAB to Python.',
          sections:[
            {title:'Contact', items:['Institution: Harvard Medical School','First meeting: Thursday March 12, 2026']},
            {title:'Project', items:['BIS = Bispectral Index — clinical anesthesia depth from EEG','Rewriting MATLAB signal processing code in Python','Ilan\'s role: signal processing, algorithm translation, Python implementation']},
            {title:'Prepare for Mar 12', items:['Show EEG background — mention SpikerBox + spike detector work','Ask: scope, expected timeline, GitHub/codebase access','Ask: what signal processing libraries they use / prefer']}
          ]
        })
      ),
      F('Future', '#059669',
        f('bci_prototype', 'Full BCI Prototype — BHAG', {
          status:'planned', track:'side',
          desc:'A working brain-computer interface: EEG headset reads brain signals → ML classifier decodes mental state → controls external device (cursor, robotic arm, or app). The convergence of everything being built now.',
          stack:['Python','MNE','PyTorch','Muse SDK or OpenBCI'],
          highlight:'BHAG. Everything being built now is a step toward this.',
          next:['Complete pyibis (clinical EEG processing)','Get consumer EEG headset (Muse 2 recommended)','Classify one mental state — Summer 2026 milestone','Connect to prosthetic hand or robotic arm for neuroprosthetics BHAG']
        })
      )
    ),

    F('Computational Bio + Bioinformatics', '#0D9488',
      F('People', '#0D9488',
        f('manolis_kellis', 'Prof. Manolis Kellis', {
          status:'active',
          desc:"MIT CSAIL professor — one of the world's top Alzheimer's genetics and computational biology researchers. Ilan onboarded to his Mantis AI platform (mantis.csail.mit.edu) on March 7, 2026.",
          sections:[
            {title:'Mantis Platform', items:['mantis.csail.mit.edu — data spaces, agents, notebooks, GraphIQ, MantisGPT','Ilan\'s pitch: EEG biomarkers in Alzheimer\'s research knowledge graph','Onboarding: March 7, 2026 (~25 people invited)']},
            {title:"Ilan's Pitch", items:["One-liner: 'I work with EEG data at Harvard, and I want to build a Mantis space around EEG biomarkers in Alzheimer's research'","Three ideas: EEG as early warning system, 40yr neuroscience → knowledge graph, bridge lab and clinic"]},
            {title:'Internship', items:['Applied for summer research position','Outcome unknown — probably not this cycle','Keep on radar for junior year']}
          ]
        })
      ),
      F('Future', '#0D9488',
        f('bioinformatics_path', 'Computational Bio — Future Path', {
          status:'planned',
          desc:'Why this field matters for Ilan and how to get there. High-paying, Boston-based, deeply bio+CS.',
          sections:[
            {title:'Why It Pays', items:['$150k–$300k+ mid-career in Boston biotech/pharma','Broad Institute, Vertex, Moderna, Genentech — all in Boston area','AI-driven drug discovery is exploding — rare skill set']},
            {title:'Path In', items:['AP Bio foundation (already happening)','Bioinformatics tools: BLAST, genome analysis basics','Work with public datasets (NCBI, GEO, TCGA)','Kaggle on biological data — classification tasks','Manolis Kellis internship if possible (MIT genomics)']},
            {title:'Timeline', items:['Junior year or later — not current focus','Keep alive as side reading','Kellis onboarding is a foot in the door']}
          ]
        })
      )
    ),

    F('Molecular Bio + Epigenetics', '#65A30D',
      F('Skills', '#65A30D',
        f('mol_bio_skills', 'Molecular Bio + Epigenetics', {
          status:null,
          desc:'Foundation in molecular biology and epigenetics, building through AP Bio and school resources.',
          sections:[
            {title:'Current', items:['AP Biology (sophomore year) — Harry Goldberg (PhD)', 'Molecular Biology Club at Belmont Hill']},
            {title:'What Epigenetics Is', items:['Gene expression regulation without DNA sequence changes','Methylation, histone modification, chromatin structure','Increasingly computational — big intersection with bioinformatics']},
            {title:'Resource', items:['Dr. Harry Goldberg — PhD Molecular Biophysics + MS CS (Johns Hopkins)','Former Johns Hopkins associate professor and assistant dean','Has EXACTLY the 50/50 bio-CS background you are building toward — use him more deliberately']}
          ]
        })
      )
    )
  ),

  F('Intersection', '#7C3AED',

    F('Neural Engineering', '#7C3AED',
      F('Active Projects', '#7C3AED',
        f('pyibis_intersection', 'pyibis — The Intersection Project', {
          status:'starting', track:'main',
          desc:"pyibis lives here because it IS the intersection. Not just bio, not just CS. Requires: EEG neuroscience, DSP/EE, Python engineering, clinical context. The output is used by anesthesiologists in surgery.",
          highlight:"This is the trunk project. Strengthens every branch at once.",
          sections:[
            {title:'Why It Belongs Here', items:['Signal processing (EE) + Python engineering (CS) + EEG + neuroscience (bio) + clinical context (unique)','Same skills as SpikerBox but at clinical grade and real stakes','The output (BIS number 0–100) is used by Ilan\'s mom every day in surgery']},
            {title:'BIS Algorithm (Public Knowledge)', items:['1. Acquire raw frontal EEG','2. Artifact rejection (EMG, electrosurgical interference)','3. Feature extraction: band power (delta/beta), burst suppression ratio, bispectrum','4. Combine features → BIS number 0–100','5. Smooth over time window']}
          ]
        })
      ),
      F('Resources', '#7C3AED',
        f('bis_reference', 'BIS Monitor — Signal Processing Reference', {
          status:null,
          desc:'Technical reference for the BIS algorithm and clinical context.',
          sections:[
            {title:'What BIS Means Clinically', items:['100 = fully awake','60–80 = light sedation','40–60 = general anesthesia (target zone)','< 40 = deep anesthesia, risk of burst suppression','0 = isoelectric (flat line)']},
            {title:'Key Signal Features', items:['Bispectrum: B(f1,f2) = E[X(f1)·X(f2)·X*(f1+f2)] — measures phase coupling','Burst suppression ratio: fraction of time EEG is near-flat','Beta ratio: log(power 30–47 Hz) / power(11–20 Hz) — decreases with anesthetic depth','Synch-Fastwave: high-frequency synchrony measure']}
          ]
        })
      )
    ),

    F('Bio-Robotics', '#C026D3',
      F('Future', '#C026D3',
        f('biorob_future', 'Bio-Robotics — The Convergence', {
          status:'planned',
          desc:'Where BCI + Robotics + ML all converge. Engineering systems that physically interface with living biology: prosthetics, exoskeletons, surgical robots, neuroprosthetics.',
          highlight:'BHAG: a robotic limb controlled by real-time decoded EEG/EMG signals.',
          sections:[
            {title:'Path to Neuroprosthetics', items:['Step 1 (now): Prosthetic hand — mechanical + AI vision','Step 2 (summer): BCI prototype — decode mental states','Step 3 (junior year): Combine — brain signal → robotic hand control','Step 4 (senior+): Neuroprosthetic with closed-loop feedback']},
            {title:'Why This Is the BHAG', items:['Combines everything: EEG, signal processing, ML, hardware, neuroscience','Directly impactful: helps paralyzed patients','Extremely high career ceiling (neurotech companies: Neuralink, Synchron, BrainGate)','Rare: almost no high schoolers working at this intersection']}
          ]
        })
      )
    ),

    F('AI for Bio', '#0EA5E9',
      F('Future', '#0EA5E9',
        f('ai_for_bio_future', 'AI for Bio — Future Direction', {
          status:'planned',
          desc:"Applying modern AI (deep learning, LLMs, graphs) to biological data. The highest-paying and fastest-growing intersection on Ilan's map.",
          sections:[
            {title:'Highest-Paying Jobs', items:['ML Engineer at biotech/pharma: $150k–$300k+','AI drug discovery scientist: Broad, Vertex, Genentech','Neuro-AI engineer: Neuralink, Meta Reality Labs, academic spinouts','Boston is one of the best locations globally for this: Kendall Sq, Longwood, Broad']},
            {title:'Near-Term Entry Points', items:['Seizure detection CNN on CHB-MIT dataset (PyTorch)','Motor imagery BCI classifier','EEG biomarkers in Alzheimer\'s (Mantis space)','Kaggle competition on biological data']}
          ]
        })
      )
    )
  ),

  F('School', '#D97706',

    F('Current Classes', '#D97706',
      f('classes', 'Courses — Sophomore Year 2025–26', {
        status:null,
        desc:'Full course load at Belmont Hill School.',
        sections:[
          {title:'AP Courses', items:['AP Biology — Harry Goldberg (PhD Molecular Biophysics + MS CS)','AP Computer Science Applications — Petros Palandjian','AP Spanish Level 3A']},
          {title:'Other Courses', items:['Advanced Precalculus — math foundation for ML/signal processing','English 4','20th Century World History']},
          {title:'Independent Study', items:['AI & Data Analytics — Petros Palandjian','Schedule: Every Tuesday & Thursday, Feb 3 – June 11, 2026 (38 sessions)','Tracking: Google Sheets (Composio-connected)']}
        ]
      })
    ),

    F('Teachers + Advisors', '#D97706',
      f('harry_goldberg', 'Dr. Harry Goldberg', {
        status:'active',
        desc:'AP Biology teacher and Science Department Chair at Belmont Hill School. PhD in Molecular Biophysics with an MS in Computer Science from Johns Hopkins — the exact 50/50 bio-CS profile Ilan is building toward.',
        sections:[
          {title:'Background', items:['PhD Molecular Biophysics (Johns Hopkins)','MS in Education + MS in Computer Science (Johns Hopkins)','BA in Biology (Franklin & Marshall)','Former associate professor and assistant dean at Johns Hopkins School of Medicine','Previously taught at Gilman School and Friends School']},
          {title:'Why He Matters', items:["Has EXACTLY the dual bio+CS background you're building toward","Former Johns Hopkins faculty — research credibility","Use him more deliberately — he's not just a teacher, he's a model"]}
        ]
      }),
      f('petros_palandjian', 'Petros Palandjian', {
        status:'active',
        desc:"AP CS teacher, Independent Study supervisor, AI Club advisor. Belmont Hill alum ('13). Duke CS+Econ, founded a startup, then completed MIT ML/AI professional education before returning to teach.",
        sections:[
          {title:'Background', items:["Belmont Hill alum (class of '13)","BA in CS + BS in Economics, Duke University","Worked at Audax Private Equity","Founded and ran Good Filling (zero-waste vending startup)","MIT Professional Education in ML/AI"]},
          {title:'Key Feedback Given', items:['"You\'re doing before you\'re thinking." — Palandjian to Ilan','Meaning: plan before building. Agreed upon by Ilan.','This is the advice that led to building this life file system.']},
          {title:'Independent Study', items:['AI & Data Analytics, Tue/Thu, 38 sessions Feb–June 2026','Google Sheets log: docs.google.com/spreadsheets/d/1PmroUFH42StRxFXhhXpVYaoXVcSFm33UiDMrgF_XJJA']}
        ]
      }),
      f('family_advisors', 'Family', {
        status:null,
        desc:'Mom and Dad as advisors.',
        sections:[
          {title:'Mom', items:['Anesthesiologist, Faulkner Hospital (Mass General Brigham)','Uses BIS monitors in surgery daily — direct overlap with pyibis','Key pathway: she can connect Ilan to a Faulkner neurologist for ASR lab placement','Cannot borrow hospital equipment off-premises but can record EEG on-site']},
          {title:'Dad', items:['Engineer — lifelong influence','Core reason engineering is central to Ilan\'s identity']}
        ]
      })
    )
  ),

  F('Career', '#DC2626',

    F('Internships + Research', '#DC2626',
      f('opportunities', 'Current + Target Opportunities', {
        status:null,
        desc:'Active research positions and future targets.',
        sections:[
          {title:'Active', items:['Harvard Medical School — Dr. Chris Connor (pyibis) — STARTING Mar 12','MIT CSAIL — Mantis platform — Manolis Kellis — ACTIVE']},
          {title:'Applied/Pending', items:['MIT Kellis lab summer internship — outcome unknown, likely not this cycle']},
          {title:'Junior Year Targets', items:['RSI (Research Science Institute) — elite summer research program','Broad Summer Scholar Program','MIT PRIMES','Professor cold emails (bio + CS/EE departments)','Competition: Regeneron Science Talent Search (via ASR program)']},
          {title:'What Makes You Competitive', items:['pyibis: real clinical signal processing at Harvard','Prosthetic hand: hardware + AI integration','SpikerBox: documented EEG pipeline + 10-citation PDF report','Strong AP Bio + AP CS grades','Palandjian + Goldberg as references']}
        ]
      }),
      f('asr_program', 'ASR Program — Advanced Science Research', {
        status:'planned',
        desc:'Belmont Hill program placing juniors/seniors in external research labs. Students enter Regeneron Science Talent Search. Apply junior year.',
        sections:[
          {title:'Program Details', items:['Places juniors/seniors in external labs (hospitals, universities)','6–10 hrs/week during school year + minimum 6 weeks summer','Lab provides all equipment — school does NOT fund personal hardware','Previous placements: Brigham and Women\'s, MGH, Harvard Chan School of Public Health']},
          {title:'Target Lab: Faulkner Hospital (MGB)', items:["Mom is anesthesiologist at Faulkner — path to neurologist connection","Propose Faulkner neurologist as ASR lab placement","Cannot borrow equipment off-premises but can record EEG on-site"]},
          {title:'Best Research Ideas for ASR', items:['⭐ Seizure Detection — CHB-MIT dataset, binary classification, direct Harvard connection','⭐ Motor Imagery BCI — BCI Competition datasets, imagined left/right hand movement','Sleep Stage Classification — Sleep-EDF dataset','Emotion Recognition — DEAP/SEED datasets']},
          {title:'Technical Approach', items:['EEG → spectrograms → 1D or 2D CNN','Python + PyTorch','Start with FREE public datasets — zero hardware needed year one']}
        ]
      })
    ),

    F('Competitions', '#DC2626',
      f('competitions', 'Competitions & Awards', {
        status:null,
        desc:'Competition results and future targets.',
        sections:[
          {title:'Won', items:['🏆 New England Champion — Wrestling (New England Junior Prep), Belmont Hill School','🚁 #3 Nationally — Drone Team (Lead Technician), Belmont Hill School']},
          {title:'Active Academic', items:['AMC 10 — Math Club','NEMO (Math Competition) — Math Club']},
          {title:'Teammates (Wrestling 2023–24)', items:['Declan Woolbert, Grady Figler, Milo Davis — also New England champions','Team: 3rd at New England Prep Championship overall']},
          {title:'Target (Junior Year+)', items:['Regeneron Science Talent Search (via ASR program)','BCI Competition IV — motor imagery datasets, directly relevant','Kaggle — biological data challenge']}
        ]
      })
    ),

    F('Portfolio', '#DC2626',
      f('portfolio', 'Portfolio Website', {
        status:'active',
        desc:'Multi-page editorial portfolio at ilanturevsky.github.io/portfolio. Playfair Display + Source Sans Pro, green accent, hover-to-play 4K project videos.',
        stack:['HTML','CSS (1600+ lines)','JavaScript','GitHub Pages'],
        highlight:'Has unpushed local changes — needs pyibis + prosthetic hand write-ups.',
        sections:[
          {title:'Pages', items:['index.html — homepage: carousel, typewriter, animated counters','projects.html — hover-to-play 4K videos','about.html — bio, skills, research, contact','prosthetic.html, followbot.html, game.html, jacobsladder.html — project pages']},
          {title:'Key Facts', items:['GitHub: IlanTurevsky/portfolio','Design: Playfair Display + Source Sans Pro, green accent #059669','NEVER auto-push — only push when Ilan explicitly says to','Drone ranking: #3 nationally (NOT #1 — was corrected Jan 2026)','jacobsladder3.mp4 is the only unmuted video']}
        ]
      })
    )
  ),

  F('Personal', '#DB2777',

    F('Profile', '#DB2777',
      f('profile', 'Full Profile', {
        status:null,
        desc:'Who Ilan is.',
        sections:[
          {title:'Identity', items:['Ilan Turevskiy, 15, Sophomore, Belmont Hill School, Boston MA','Email: turevskiyil@belmonthill.org','Height: 5\'8", ~140 lbs']},
          {title:'Devices', items:['Apple M4 MacBook Air (2026) — primary','M2 MacBook — secondary','Steam Deck OLED','DJI Mini 5 Pro + GoPro Hero 13 Black','Flipper Zero + Wi-Fi dev board','Backyard Brains SpikerBox','Raspberry Pi / Pico']},
          {title:'Activities', items:['Varsity Sailing (3 years)','Varsity Wrestling — 🏆 New England Champion','Drone Club — Lead Technician, #3 nationally','Sustainability Club — energy data analysis','Molecular Biology Club','Math Club — AMC 10, NEMO','AI Club','Private Music Lessons (3 years)']},
          {title:'Hobbies', items:['Skiing — advanced, East Coast (Sunapee) + Whistler, ~60% park/40% all-mountain','Fishing — owns a boat, bass/panfish/striper','Gaming — Steam Deck (AC Odyssey, RDR2, Black Flag)','Drone photography — monetization interest']},
          {title:'Travel', items:['Japan (March 2026)','Whistler (February 2026)','Cape Cod (summer)','Spain (community service — 100 hours teaching English)']}
        ]
      })
    ),

    F('Goals', '#DB2777',
      f('goals', 'Goals', {
        status:null,
        desc:'What Ilan is actually working toward — short, medium, long, and BHAG.',
        sections:[
          {title:'Non-Negotiables', items:['Build things that matter and are remembered','Make a lot of money — not in conflict with meaningful work','50% biology, 50% CS + engineering — both halves alive']},
          {title:'Short Range (Now → Spring 2026)', items:['Harvard meeting Mar 12: understand scope, impress Dr. Connor','Prosthetic hand: mechanically reliable fingers this month','AP Bio + AP CS: strong grades']},
          {title:'Medium Range (Summer 2026)', items:['IF no Kellis: BCI headset, classify one mental state with ML','Prosthetic hand: AI vision layer, demo video, clean repo','IF Kellis internship: all-in at MIT']},
          {title:'Long Range (Junior–Senior Year)', items:['2 strong projects by end of junior year (1 robotics, 1 AI/data)','Real research internship (RSI, Broad, professor lab)','Clear story: \'I build intelligent systems that interface with biology\'']},
          {title:'BHAG', items:['A working neuroprosthetic: EEG signals decoded in real time → robotic limb control']}
        ]
      })
    ),

    F('Identity', '#DB2777',
      f('identity', 'Identity', {
        status:null,
        desc:"Who Ilan is, what drives him, and the tension he's working through.",
        sections:[
          {title:'Core Drive', items:['"Build things. Solve problems. Discover. Be the researcher from every movie scene."','Wants to make discoveries that matter and be remembered']},
          {title:'Identity Statement', items:['"I build intelligent systems that interface with biology."','Main track: AI + Robotics + Engineering (\'I build intelligent machines\')','Specialization: Neuroscience + BCI (the bio half)']},
          {title:'The Tension', items:['Wants to do meaningful research AND earn a lot of money','These are NOT in conflict — the right field (neurotech, biotech AI, BCI) gives both','Worried about AI making skills obsolete → solution: be the person who knows what problem is worth solving']},
          {title:'Unique Advantages', items:['Childhood intuition about the OR — mom is an anesthesiologist','Hardware-level EEG experience at 15','Harvard access as a sophomore','50/50 bio-engineering — rare combination most people never build']},
          {title:'The Rule', items:['"Not choosing forever. Choosing for 8 weeks."','Every 8 weeks: allowed to pivot. This stops the panic of feeling locked in.','Mr. Palandjian: \'You\'re doing before you\'re thinking\' — plan, then build.']}
        ]
      })
    ),

    F('Timeline', '#DB2777',
      f('timeline', '2-Year Roadmap', {
        status:null,
        desc:'5-phase plan from now through senior year. Modular — update as things change.',
        sections:[
          {title:'Phase 1 — NOW → Spring 2026 (ACTIVE)', items:['GOAL: Become dangerous at fundamentals. Finish 1 impressive project.','Prosthetic hand: mechanical → control → AI vision layer','pyibis: first meeting, start contributing','AP Bio + AP CS: strong grades','SpikerBox: keep as mini experiments']},
          {title:'Phase 2 — Summer 2026', items:['GOAL: Build something that looks like college-level work.','IF no Kellis: BCI prototype + polish prosthetic hand','IF Kellis: all-in at MIT','Target: finished project + demo video + write-up + clean repo']},
          {title:'Phase 3 — Junior Year 2026–27', items:['GOAL: Shift from building cool things → building impressive things with purpose.','PyTorch + computer vision + real model training','2 strong projects: 1 robotics, 1 AI/data','Competitions + research mentorship, publishable-level docs']},
          {title:'Phase 4 — Summer 2027', items:['GOAL: Research + external validation.','Target: RSI, professor lab, Broad Institute, hospital','Qualified for: computational neuro, ML on bio data, BCI work']},
          {title:'Phase 5 — Senior Year 2027–28', items:['GOAL: Polish and present yourself.','Story: \'I build intelligent systems that interface with biology\'','Capstone monster project if bandwidth allows','College applications']}
        ]
      })
    )
  )
);
