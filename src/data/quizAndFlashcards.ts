import {FlashcardItem, GuidedTourStop, QuizQuestion} from '../types/anatomy';

export const GUIDED_TOUR_STOPS: GuidedTourStop[] = [
  {
    id: 'tour_overview',
    structureId: 'kidney_right',
    title: {en: '1. Retroperitoneal Position & Asymmetry', ar: '١. الموقع خلف الصفاق وعدم التماثل'},
    narration: {
      en: 'Welcome to the Human Urinary System. Notice that the right kidney (L1–L3) sits 1–2 cm lower than the left kidney (T12–L3) because of the large right lobe of the liver resting directly above it.',
      ar: 'مرحبًا بكم في أطلس الجهاز البولي. لاحظ أن الكلية اليمنى تقع أخفض بمقدار ١–٢ سم من اليسرى بسبب ضغط الفص الأيمن الكبير للكبد فوقها.',
    },
    cameraPosition: [0, 1.9, 5.6],
    cameraTarget: [0, 1.4, 0],
    clipRatio: 0,
  },
  {
    id: 'tour_internal',
    structureId: 'renal_pelvis',
    title: {en: '2. Internal Kidney Cross-Section', ar: '٢. التشريح الداخلي للكلية (المقطع العرضي)'},
    narration: {
      en: 'Slicing open the kidney reveals the outer granular cortex, 8–12 dark triangular medullary pyramids separated by renal columns, minor and major calyces, and the funnel-shaped renal pelvis.',
      ar: 'يكشف القطع العرضي للكلية عن القشرة الخارجية، والأهرامات الكلوية اللبية (٨–١٢ هرمًا) المفصولة بأعمدة برتين، ثم الكؤوس الصغرى والكبرى وحوض الكلية.',
    },
    cameraPosition: [2.1, 2.2, 2.7],
    cameraTarget: [1.05, 2.05, 0],
    clipRatio: 0.52,
  },
  {
    id: 'tour_vessels',
    structureId: 'renal_vessels',
    title: {en: '3. High-Flow Renal Vasculature (V-A-P)', ar: '٣. الأوعية الكلوية وترتيب السُرة (V-A-P)'},
    narration: {
      en: 'Kidneys receive ~22% of cardiac output. At the renal hilum from anterior to posterior, the order is always: Renal Vein → Renal Artery → Renal Pelvis. Notice how the longer left renal vein crosses anterior to the aorta.',
      ar: 'تستقبل الكليتان ~٢٢٪ من النتاج القلبي. الترتيب من الأمام للخلف عند السُرة الكلوية هو دائمًا: الوريد ← الشريان ← حوض الكلية، ويعبر الوريد الكلوي الأيسر أمام الأبهر.',
    },
    cameraPosition: [0, 2.1, 3.7],
    cameraTarget: [0, 1.95, 0],
    clipRatio: 0,
  },
  {
    id: 'tour_adrenal',
    structureId: 'adrenal_right',
    title: {en: '4. Adrenal (Suprarenal) Glands', ar: '٤. الغدتان الكظريتان'},
    narration: {
      en: 'Sitting superomedially above each kidney inside Gerota’s fascia are the golden adrenal glands—pyramidal on the right, crescentic on the left—secreting aldosterone to regulate kidney sodium handling.',
      ar: 'تعلو الغدتان الكظريتان كل كلية (هرمية يمنى وهلالية يسرى) وتفرزان هرمون الألدوستيرون المنظم لامتصاص الصوديوم في الكلية.',
    },
    cameraPosition: [-2.1, 3.1, 3.7],
    cameraTarget: [-1.05, 2.8, 0],
    clipRatio: 0,
  },
  {
    id: 'tour_ureters',
    structureId: 'ureter_right',
    title: {en: '5. Ureters & the 3 Stone Constrictions', ar: '٥. الحالبان والتضيقات الثلاثة'},
    narration: {
      en: 'Each ~25 cm muscular ureter descends over the psoas major with three narrowings where kidney stones lodge: (1) pelviureteric junction, (2) crossing the pelvic brim/iliac bifurcation, and (3) vesicoureteric junction.',
      ar: 'ينحدر كل حالب (~٢٥ سم) فوق العضلة القطنية الكبرى ويضم ٣ تضيقات شائعة لانحشار الحصوات: الموصل الحويضي، حافة الحوض، والموصل المثاني.',
    },
    cameraPosition: [-2.3, 0.75, 4.3],
    cameraTarget: [-0.65, 0.35, 0.1],
    clipRatio: 0,
  },
  {
    id: 'tour_bladder',
    structureId: 'bladder',
    title: {en: '6. Urinary Bladder & Trigone', ar: '٦. المثانة البولية ومثلث المثانة'},
    narration: {
      en: 'Inside the true pelvis behind the pubic symphysis, the bladder’s detrusor muscle stretches smoothly. Slicing the bladder shows the triangular trigone between the two ureteric orifices and the internal urethral orifice.',
      ar: 'تقع المثانة خلف الارتفاق العاني، ويكشف مقطعها عن طيات المخاطية ومثلث المثانة الأملس بين فتحات الحالبين وفتحة الإحليل الداخلية.',
    },
    cameraPosition: [0.3, -0.45, 3.0],
    cameraTarget: [0, -1.25, 0.55],
    clipRatio: 0.54,
  },
  {
    id: 'tour_male_urethra',
    structureId: 'urethra_male',
    title: {en: '7. Male Pelvic Anatomy & Urethra', ar: '٧. الإحليل والبروستاتا في الذكر'},
    narration: {
      en: 'In males, the ~18–20 cm urethra passes sequentially through the prostate gland (prostatic), pelvic floor (membranous—narrowest), and corpus spongiosum (spongy/penile).',
      ar: 'في الذكر يمتد الإحليل (~١٨–٢٠ سم) عبر البروستاتا ثم الجزء الغشائي الأضيق فالجسم الإسفنجي.',
    },
    cameraPosition: [1.75, -1.65, 2.9],
    cameraTarget: [0, -1.95, 0.7],
    clipRatio: 0,
    sexMode: 'male',
  },
  {
    id: 'tour_female_urethra',
    structureId: 'urethra_female',
    title: {en: '8. Female Pelvic Anatomy & Urethra', ar: '٨. الإحليل والرحم في الأنثى'},
    narration: {
      en: 'In females, the urethra is short (~4 cm) and fused posteriorly to the anterior vaginal wall below the anteverted uterus—explaining both higher UTI susceptibility and the "water under the bridge" ureter–uterine artery relation.',
      ar: 'في الأنثى يكون الإحليل قصيرًا (~٤ سم) ملاصقًا لجدار المهبل أسفل الرحم، مما يفسر ارتفاع القابلية لالتهابات المسالك البولية.',
    },
    cameraPosition: [1.55, -1.35, 2.75],
    cameraTarget: [0, -1.5, 0.45],
    clipRatio: 0,
    sexMode: 'female',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'mcq',
    prompt: {
      en: 'Why does the right kidney normally sit 1–2 cm lower than the left kidney?',
      ar: 'لماذا تقع الكلية اليمنى أخفض بنحو ١–٢ سم من الكلية اليسرى طبيعيًا؟',
    },
    options: [
      {en: 'Presence of the large right lobe of the liver superiorly', ar: 'بسبب وجود الفص الأيمن الكبير للكبد أعلاها'},
      {en: 'Presence of the spleen on the right side', ar: 'بسبب وجود الطحال في الجانب الأيمن'},
      {en: 'Right ureter is much shorter than the left', ar: 'لأن الحالب الأيمن أقصر بكثير من الأيسر'},
      {en: 'Right renal artery is shorter than the left', ar: 'لأن الشريان الكلوي الأيمن أقصر من الأيسر'},
    ],
    correctIndex: 0,
    explanation: {
      en: 'The large right lobe of the liver occupies the right subphrenic space, displacing the right kidney downward (L1–L3 vs T12–L3 on the left).',
      ar: 'يشغل الفص الأيمن الكبير للكبد الحيز تحت الحجاب الحاجز الأيمن فيدفع الكلية اليمنى للأسفل قليلاً (L1–L3 مقابل T12–L3).',
    },
  },
  {
    id: 'q2',
    type: 'mcq',
    prompt: {
      en: 'What is the correct anterior-to-posterior order of structures at the renal hilum?',
      ar: 'ما هو الترتيب الصحيح لبنى السُرة الكلوية من الأمام إلى الخلف؟',
    },
    options: [
      {en: 'Renal Artery → Renal Vein → Renal Pelvis', ar: 'الشريان الكلوي ← الوريد الكلوي ← حوض الكلية'},
      {en: 'Renal Vein → Renal Artery → Renal Pelvis', ar: 'الوريد الكلوي ← الشريان الكلوي ← حوض الكلية'},
      {en: 'Renal Pelvis → Renal Artery → Renal Vein', ar: 'حوض الكلية ← الشريان الكلوي ← الوريد الكلوي'},
      {en: 'Ureter → Renal Vein → Renal Artery', ar: 'الحالب ← الوريد الكلوي ← الشريان الكلوي'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mnemonic V-A-P (front to back): Renal Vein most anteriorly, Renal Artery in the middle, and Renal Pelvis most posteriorly.',
      ar: 'الترتيب الثابت (V-A-P): الوريد الكلوي أماميًا، ثم الشريان الكلوي في الوسط، ثم حوض الكلية خلفيًا.',
    },
  },
  {
    id: 'q3',
    type: 'tap3d',
    prompt: {
      en: 'Tap in 3D: Select the organ that receives blood directly via the long vein crossing anterior to the abdominal aorta.',
      ar: 'انقر في النموذج ثلاثي الأبعاد: حدّد الكلية التي يعبر وريدها الطويل أمام الأبهر البطني.',
    },
    targetStructureId: 'kidney_left',
    explanation: {
      en: 'The Left Kidney drains via the ~7.5 cm left renal vein, which crosses anterior to the abdominal aorta (and inferior to the SMA) to reach the IVC.',
      ar: 'الكلية اليسرى تصرف عبر الوريد الكلوي الأيسر الأطول (~٧.٥ سم) الذي يعبر أمام الأبهر ليصب في الوريد الأجوف السفلي.',
    },
  },
  {
    id: 'q4',
    type: 'mcq',
    prompt: {
      en: 'Where are the three physiological constrictions of the ureter where kidney stones most commonly lodge?',
      ar: 'أين تقع التضيقات الفسيولوجية الثلاثة للحالب حيث تنحشر الحصوات غالبًا؟',
    },
    options: [
      {en: 'Renal cortex, renal medulla, and bladder neck', ar: 'القشرة الكلوية، اللب الكلوي، وعنق المثانة'},
      {en: 'Pelviureteric junction, pelvic brim/iliac crossing, and vesicoureteric junction', ar: 'الموصل الحويضي الحالبي، عبور حافة الحوض، والموصل الحالبي المثاني'},
      {en: 'Prostatic urethra, membranous urethra, and spongy urethra', ar: 'الإحليل البروستاتي، الغشائي، والإسفنجي'},
      {en: 'Minor calyx, major calyx, and trigone', ar: 'الكأس الصغرى، الكأس الكبرى، ومثلث المثانة'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Stones commonly lodge at the PUJ, where the ureter crosses the common iliac bifurcation at the pelvic brim, and at the narrowest point—the VUJ.',
      ar: 'تنحشر الحصوات عند الموصل الحويضي الحالبي، وعند عبور حافة الحوض وتفرع الشريان الحرقفي، وعند الموصل الحالبي المثاني (الأضيق).',
    },
  },
  {
    id: 'q5',
    type: 'tap3d',
    prompt: {
      en: 'Tap in 3D: Select the retroperitoneal muscular reservoir containing the smooth triangular trigone.',
      ar: 'انقر في النموذج ثلاثي الأبعاد: حدّد العضو العضلي الحوضي الذي يحوي مثلث المثانة الأملس.',
    },
    targetStructureId: 'bladder',
    explanation: {
      en: 'The Urinary Bladder houses the detrusor muscle and the smooth triangular trigone bounded by the two ureteric orifices and the internal urethral orifice.',
      ar: 'المثانة البولية هي الخزان العضلي الذي يحوي العضلة الدافعة ومثلث المثانة الأملس.',
    },
  },
  {
    id: 'q6',
    type: 'mcq',
    prompt: {
      en: 'Which nephron segment is impermeable to water and uses the NKCC2 cotransporter to drive the counter-current multiplier?',
      ar: 'أي جزء من النفرون غير منفذ للماء ويستخدم ناقل NKCC2 لتوليد التدرج الأسموزي اللبي؟',
    },
    options: [
      {en: 'Proximal convoluted tubule (PCT)', ar: 'الأنبوب الملتوي القريب'},
      {en: 'Descending thin limb of Loop of Henle', ar: 'الفرع النازل الرقيق لعروة هنلي'},
      {en: 'Thick ascending limb of Loop of Henle', ar: 'الفرع الصاعد السميك لعروة هنلي'},
      {en: 'Inner medullary collecting duct', ar: 'القناة الجامعة اللبية'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'The thick ascending limb actively pumps Na⁺, K⁺, and 2Cl⁻ out into the interstitium while remaining impermeable to water, creating the medullary gradient.',
      ar: 'الفرع الصاعد السميك غير منفذ للماء ويضخ الصوديوم والبوتاسيوم والكلوريد بنشاط عبر NKCC2 لبناء التدرج الأسموزي.',
    },
  },
  {
    id: 'q7',
    type: 'mcq',
    prompt: {
      en: 'In females, the distal ureter passes directly beneath which artery near the uterine cervix ("water under the bridge")?',
      ar: 'في الأنثى، يمر الحالب الحوضي مباشرة أسفل أي شريان قرب عنق الرحم («الماء تحت الجسر»)?',
    },
    options: [
      {en: 'Ovarian artery', ar: 'الشريان المبيضي'},
      {en: 'Uterine artery', ar: 'الشريان الرحمي'},
      {en: 'Inferior epigastric artery', ar: 'الشريان الشرسوفي السفلي'},
      {en: 'Superior vesical artery', ar: 'الشريان المثاني العلوي'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'The uterine artery crosses superiorly over the ureter ~1.5–2 cm lateral to the cervix ("water under the bridge").',
      ar: 'يعبر الشريان الرحمي فوق الحالب قرب عنق الرحم، وهي علاقة جراحية حيوية أثناء استئصال الرحم.',
    },
  },
  {
    id: 'q8',
    type: 'mcq',
    prompt: {
      en: 'Which hormone inserts Aquaporin-2 (AQP2) water channels into the apical membrane of collecting duct principal cells?',
      ar: 'أي هرمون يدمج قنوات الماء أكوابورين-٢ (AQP2) في الخلايا الرئيسية للقناة الجامعة؟',
    },
    options: [
      {en: 'Aldosterone', ar: 'الألدوستيرون'},
      {en: 'Atrial Natriuretic Peptide (ANP)', ar: 'الببتيد الأذيني المدر للصوديوم'},
      {en: 'Antidiuretic Hormone (ADH / Vasopressin)', ar: 'الهرمون المضاد لإدرار البول (ADH)'},
      {en: 'Parathyroid Hormone (PTH)', ar: 'هرمون الغدة الجار درقية'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'ADH binds V2 receptors on principal cells to mobilize AQP2 channels, increasing water reabsorption and urine osmolality.',
      ar: 'يرتبط هرمون ADH بمستقبلات V2 لفتح قنوات الماء AQP2 وإعادة امتصاص الماء وتكثيف البول.',
    },
  },
  {
    id: 'q9',
    type: 'tap3d',
    prompt: {
      en: 'Tap in 3D: Select the golden endocrine gland resting superomedially atop the right kidney.',
      ar: 'انقر في النموذج ثلاثي الأبعاد: حدّد الغدة الصماء الذهبية فوق القطب العلوي للكلية اليمنى.',
    },
    targetStructureId: 'adrenal_right',
    explanation: {
      en: 'The Right Adrenal (Suprarenal) Gland is pyramidal and sits inside Gerota’s fascia separated from the kidney by a thin fascial septum.',
      ar: 'الغدة الكظرية اليمنى هرمية الشكل وتقع فوق القطب العلوي للكلية اليمنى وتفرز الألدوستيرون والكورتيزول.',
    },
  },
  {
    id: 'q10',
    type: 'mcq',
    prompt: {
      en: 'Which nerve division provides parasympathetic motor drive to contract the detrusor muscle during voiding?',
      ar: 'أي مسار عصبي يزود العضلة الدافعة للبول بالتنبيه اللاودي للانقباض أثناء التبول؟',
    },
    options: [
      {en: 'Sympathetic hypogastric nerves (T11–L2)', ar: 'الأعصاب الودية الخثلية (T11–L2)'},
      {en: 'Pelvic splanchnic nerves (S2–S4)', ar: 'الأعصاب الحشوية الحوضية (S2–S4)'},
      {en: 'Vagus nerve (CN X)', ar: 'العصب المبهم'},
      {en: 'Phrenic nerve (C3–C5)', ar: 'العصب الحجابي'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'Parasympathetic pelvic splanchnic nerves (S2–S4) stimulate M3 muscarinic receptors on the detrusor muscle to contract and empty the bladder.',
      ar: 'الأعصاب الحشوية الحوضية اللاودية (S2–S4) تقبض العضلة الدافعة وترخي المصرة الداخلية للتفريغ.',
    },
  },
  {
    id: 'q11',
    type: 'mcq',
    prompt: {
      en: 'Which substance is filtered freely, slightly secreted (~10%), and NOT reabsorbed—making it the standard clinical marker for estimating GFR?',
      ar: 'أي مادة تُرشح بحرية وتُفرز قليلاً ولا يُعاد امتصاصها، لذا تُستخدم كمقياس سريري لمعدل الترشيح الكبيبي؟',
    },
    options: [
      {en: 'Glucose', ar: 'الجلوكوز'},
      {en: 'Urea', ar: 'اليوريا'},
      {en: 'Creatinine', ar: 'الكرياتينين'},
      {en: 'Albumin', ar: 'الألبومين'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'Creatinine is neither reabsorbed nor metabolized, so serum creatinine and creatinine clearance closely reflect GFR.',
      ar: 'الكرياتينين لا يُعاد امتصاصه، لذا يعكس مستواه في المصل وتصفيته معدل الترشيح الكبيبي بدقة.',
    },
  },
  {
    id: 'q12',
    type: 'tap3d',
    prompt: {
      en: 'Tap in 3D: Select the largest venous trunk receiving both renal veins.',
      ar: 'انقر في النموذج ثلاثي الأبعاد: حدّد الوريد الرئيسي الكبير الذي يصب فيه الوريدان الكلويان.',
    },
    targetStructureId: 'inferior_vena_cava',
    explanation: {
      en: 'The Inferior Vena Cava (IVC) ascends to the right of the abdominal aorta and receives both right and left renal veins at L1–L2.',
      ar: 'الوريد الأجوف السفلي يصعد يمين الأبهر ويستقبل الوريدين الكلويين عند مستوى الفقرات L1–L2.',
    },
  },
  {
    id: 'q13',
    type: 'mcq',
    prompt: {
      en: 'What is the approximate normal length of the female urethra compared to the male urethra?',
      ar: 'ما الطول الطبيعي التقريبي للإحليل الأنثوي مقارنة بالإحليل الذكري؟',
    },
    options: [
      {en: 'Female ~4 cm vs Male ~18–20 cm', ar: 'الأنثوي ~٤ سم مقابل الذكري ~١٨–٢٠ سم'},
      {en: 'Female ~12 cm vs Male ~15 cm', ar: 'الأنثوي ~١٢ سم مقابل الذكري ~١٥ سم'},
      {en: 'Female ~25 cm vs Male ~10 cm', ar: 'الأنثوي ~٢٥ سم مقابل الذكري ~١٠ سم'},
      {en: 'Both are equal at ~8 cm', ar: 'كلاهما متساوٍ عند ~٨ سم'},
    ],
    correctIndex: 0,
    explanation: {
      en: 'The female urethra is ~4 cm long and straight, whereas the male urethra is ~18–20 cm across prostatic, membranous, and spongy parts.',
      ar: 'يبلغ طول الإحليل الأنثوي ~٤ سم فقط، بينما يبلغ طول الذكري ~١٨–٢٠ سم مما يقلل خطورة العدوى الصاعدة لدى الذكور.',
    },
  },
  {
    id: 'q14',
    type: 'mcq',
    prompt: {
      en: 'What specialized epithelial type lines the renal pelvis, ureters, and urinary bladder?',
      ar: 'ما نوع النسيج الطلائي المخصص الذي يبطن حوض الكلية والحالبين والمثانة البولية؟',
    },
    options: [
      {en: 'Simple columnar epithelium', ar: 'ظهارة عمودية بسيطة'},
      {en: 'Pseudostratified ciliated epithelium', ar: 'ظهارة طبقية كاذبة مهدبة'},
      {en: 'Urothelium (Transitional epithelium)', ar: 'الظهارة البولية (الانتقالية)'},
      {en: 'Keratinized stratified squamous epithelium', ar: 'ظهارة حرشفية طبقية متقرنة'},
    ],
    correctIndex: 2,
    explanation: {
      en: 'Urothelium (transitional epithelium) contains dome-shaped umbrella cells with uroplakin plaques that stretch smoothly and protect tissues from hypertonic urine.',
      ar: 'الظهارة البولية الانتقالية تحوي خلايا مظلية مزودة بصفائح عازلة تسمح بالتمدد وتحمي الأنسجة من البول.',
    },
  },
  {
    id: 'q15',
    type: 'mcq',
    prompt: {
      en: 'Where is a transplanted donor kidney routinely placed surgically?',
      ar: 'أين تُزرع الكلية المتبرَّع بها جراحيًا في عمليات زراعة الكلى؟',
    },
    options: [
      {en: 'In the original native retroperitoneal loin space', ar: 'في نفس التجويف الخلفي للكلية الأصلية'},
      {en: 'In the anterior iliac fossa (lower quadrant)', ar: 'في الحفرة الحرقفية الأمامية (أسفل البطن)'},
      {en: 'Inside the thoracic cavity below the diaphragm', ar: 'داخل التجويف الصدري'},
      {en: 'Posterior to the rectum', ar: 'خلف المستقيم'},
    ],
    correctIndex: 1,
    explanation: {
      en: 'The graft kidney is placed in the iliac fossa (commonly right), anastomosed to the external iliac vessels with a short ureter connected directly to the bladder.',
      ar: 'تُزرع الكلية في الحفرة الحرقفية الأمامية وتُوصل بالأوعية الحرقفية الظاهرة والمثانة مباشرة.',
    },
  },
  {
    id: 'q16',
    type: 'tap3d',
    prompt: {
      en: 'Tap in 3D: Select the abdominal arterial trunk that bifurcates at L4 into the common iliac arteries.',
      ar: 'انقر في النموذج ثلاثي الأبعاد: حدّد الشريان البطني الرئيسي الذي يتفرع عند L4 إلى الشريانين الحرقفيين.',
    },
    targetStructureId: 'abdominal_aorta',
    explanation: {
      en: 'The Abdominal Aorta gives off both renal arteries at L1–L2 and bifurcates into the right and left common iliac arteries at L4.',
      ar: 'يعطي الأبهر البطني الشريانين الكلويين عند L1–L2 ويتفرع عند L4 إلى الشريانين الحرقفيين المشتركين.',
    },
  },
];

export const FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc1',
    term: {en: 'Renal Hilum (V-A-P)', ar: 'السُرة الكلوية (V-A-P)'},
    latin: 'Hilum renale',
    definition: {
      en: 'Medial concavity where structures enter/exit in anterior-to-posterior order: Renal Vein → Renal Artery → Renal Pelvis.',
      ar: 'التقعر الأنسي للكلية وتترتب فيه البنى من الأمام للخلف: الوريد الكلوي ← الشريان الكلوي ← حوض الكلية.',
    },
    structureId: 'kidney_right',
  },
  {
    id: 'fc2',
    term: {en: 'Gerota’s Fascia', ar: 'لفافة جيروتا الكلوية'},
    latin: 'Fascia renalis',
    definition: {
      en: 'Dense fibrous sheath enclosing the kidney, adrenal gland, and perirenal fat; anchors kidneys retroperitoneally.',
      ar: 'غمد ليفي يحيط بالكلية والكظر والدهن حول الكلوي ويثبتها خلف الصفاق.',
    },
    structureId: 'kidney_left',
  },
  {
    id: 'fc3',
    term: {en: 'Renal Columns of Bertin', ar: 'أعمدة برتين الكلوية'},
    latin: 'Columnae renales',
    definition: {
      en: 'Extensions of cortical tissue dipping between medullary pyramids, carrying interlobar vessels.',
      ar: 'امتدادات من النسيج القشري تتخلل الأهرامات الكلوية اللبية وتحمل الأوعية بين الفصوص.',
    },
    structureId: 'renal_pelvis',
  },
  {
    id: 'fc4',
    term: {en: 'Podocytes & Slit Diaphragm', ar: 'الخلايا القدمية وشقوق الترشيح'},
    latin: 'Podocyti',
    definition: {
      en: 'Visceral epithelial cells wrapping glomerular capillaries with interdigitating pedicels forming 30–40 nm filtration slits.',
      ar: 'خلايا تغلف شعيرات الكبيبة بأقدام دقيقة تشكل شقوق ترشيح تمنع تسرب البروتين.',
    },
    structureId: 'nephron',
  },
  {
    id: 'fc5',
    term: {en: 'Macula Densa', ar: 'البقعة الكثيفة'},
    latin: 'Macula densa',
    definition: {
      en: 'Packed columnar cells in the thick ascending limb sensing tubular NaCl to regulate GFR and renin release.',
      ar: 'خلايا متراصة في الفرع الصاعد السميك تستشعر تركيز NaCl لتنظيم الترشيح وإفراز الرينين.',
    },
    structureId: 'nephron',
  },
  {
    id: 'fc6',
    term: {en: 'Ureteric Constrictions (3 Sites)', ar: 'تضيقات الحالب الثلاثة'},
    latin: 'Angustiae ureteris',
    definition: {
      en: '(1) Pelviureteric junction, (2) Pelvic brim / common iliac bifurcation, (3) Vesicoureteric junction (narrowest).',
      ar: 'الموصل الحويضي الحالبي، عبور حافة الحوض، والموصل الحالبي المثاني (الأضيق).',
    },
    structureId: 'ureter_right',
  },
  {
    id: 'fc7',
    term: {en: 'Trigone of the Bladder', ar: 'مثلث المثانة'},
    latin: 'Trigonum vesicae',
    definition: {
      en: 'Smooth, non-folding triangular mucosa at the bladder base bounded by two ureteric orifices and the internal urethral orifice.',
      ar: 'منطقة مثلثة ملساء ثابتة في قاعدة المثانة بين فتحات الحالبين وفتحة الإحليل الداخلية.',
    },
    structureId: 'bladder',
  },
  {
    id: 'fc8',
    term: {en: 'Detrusor Muscle', ar: 'العضلة الدافعة للبول'},
    latin: 'Musculus detrusor vesicae',
    definition: {
      en: 'Three interlacing smooth muscle layers of the bladder wall contracting via parasympathetic S2–S4 activation.',
      ar: 'ثلاث طبقات متشابكة من العضلات الملساء في جدار المثانة تنقبض بالتنبيه اللاودي S2–S4.',
    },
    structureId: 'bladder',
  },
  {
    id: 'fc9',
    term: {en: 'Urothelium (Transitional)', ar: 'الظهارة البولية الانتقالية'},
    latin: 'Urothelium',
    definition: {
      en: 'Specialized stratified epithelium with uroplakin-coated umbrella cells lining calyces, pelvis, ureters, and bladder.',
      ar: 'ظهارة متخصصة ذات خلايا مظلية مرنة تبطن المسالك البولية وتمنع تسرب البول.',
    },
    structureId: 'ureter_left',
  },
  {
    id: 'fc10',
    term: {en: 'Water Under the Bridge', ar: 'قاعدة الماء تحت الجسر'},
    latin: 'Relatio ureteris et arteriae uterinae',
    definition: {
      en: 'In females, the ureter passes inferior to the uterine artery ~1.5–2 cm lateral to the cervix.',
      ar: 'يمر الحالب الأنثوي أسفل الشريان الرحمي مباشرة قرب عنق الرحم.',
    },
    structureId: 'uterus',
  },
  {
    id: 'fc11',
    term: {en: 'Membranous Urethra', ar: 'الإحليل الغشائي'},
    latin: 'Pars membranacea urethrae',
    definition: {
      en: 'Shortest (1–2 cm) and narrowest, least distensible segment of the male urethra surrounded by the external sphincter.',
      ar: 'أقصر وأضيق جزء في الإحليل الذكري (~١–٢ سم) وتحيط به المصرة الخارجية الإرادية.',
    },
    structureId: 'urethra_male',
  },
  {
    id: 'fc12',
    term: {en: 'Costovertebral Angle (CVA)', ar: 'الزاوية الضلعية الفقرية'},
    latin: 'Angulus costovertebralis',
    definition: {
      en: 'Angle between the 12th rib and lumbar spine; percussion tenderness here signals acute pyelonephritis.',
      ar: 'الزاوية بين الضلع الثاني عشر والعمود الفقري؛ والإيلام عند طرقها يدل على التهاب الحويضة والكلية.',
    },
    structureId: 'skeleton_landmarks',
  },
];
