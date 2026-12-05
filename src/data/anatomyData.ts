import {AnatomyStructure} from '../types/anatomy';

export const ANATOMY_STRUCTURES: AnatomyStructure[] = [
  {
    id: 'kidney_right',
    layer: 'urinary',
    name: {en: 'Right Kidney', ar: 'الكلية اليمنى'},
    latinTerm: 'Ren dexter',
    shortDesc: {
      en: 'Retroperitoneal bean-shaped organ filtering ~180 L/day of plasma; lies 1–2 cm lower than the left kidney due to the right lobe of the liver.',
      ar: 'عضو خلف الصفاق (بريتوني) يشبه حبة الفاصوليا، يرشح نحو ١٨٠ لترًا من البلازما يوميًا، وتقع أخفض من اليسرى بمقدار ١–٢ سم بسبب الفص الأيمن للكبد.',
    },
    location: {
      en: 'Retroperitoneal in the right paravertebral gutter (levels L1–L3; slightly lower than the left kidney at T12–L3 because of the large right lobe of the liver superiorly).',
      ar: 'خلف الصفاق في الميزاب المجاور للفقرات الأيمن (مستوى الفقرات القطنية L1–L3، أخفض قليلاً من الكلية اليسرى التي تمتد من T12–L3 بسبب وجود الفص الأيمن الكبير للكبد أعلاها).',
    },
    dimensions: {
      en: 'Length 10–12 cm · Width 5–6 cm · Thickness 3–4 cm · Weight 125–170 g (slightly smaller/shorter than left).',
      ar: 'الطول ١٠–١٢ سم · العرض ٥–٦ سم · السُمك ٣–٤ سم · الوزن ١٢٥–١٧٠ جم.',
    },
    shape: {
      en: 'Bean-shaped with convex lateral border, concave medial border containing the renal hilum (Vein → Artery → Pelvis anterior to posterior), superior & inferior poles, and smooth anterior/posterior surfaces.',
      ar: 'على شكل حبة الفاصوليا؛ حافة وحشية محدبة وحافة أنسية مقعرة تحوي السُرة الكلوية (الوريد ثم الشريان ثم حوض الكلية من الأمام للخلف)، مع قطب علوي وسفلي وسطوح أمامية وخلفية.',
    },
    relations: {
      en: 'Anteriorly: right adrenal gland, liver (hepatorenal pouch), descending (2nd part) duodenum, right colic (hepatic) flexure. Posteriorly: diaphragm, 12th rib, psoas major, quadratus lumborum, transversus abdominis, subcostal/iliohypogastric/ilioinguinal nerves.',
      ar: 'أماميًا: الغدة الكظرية اليمنى، الكبد، الجزء الثاني من الاثني عشر، والثنية القولونية اليمنى. خلفيًا: الحجاب الحاجز، الضلع الثاني عشر، العضلة القطنية الكبرى، المربعة القطنية، وأعصاب الضفيرة القطنية.',
    },
    bloodSupply: {
      en: 'Right renal artery (arises from abdominal aorta at L1–L2, longer than left and passes posterior to IVC) → segmental → interlobar → arcuate → interlobular (cortical radiate) → afferent arteriole.',
      ar: 'الشريان الكلوي الأيمن (ينشأ من الأبهر البطني عند L1–L2 ويمر خلف الوريد الأجوف السفلي لكونه أطول) ← فروع قطعية ← بين فصوص ← مقوسة ← بين فصيصات ← شُرين وارد.',
    },
    venousDrainage: {
      en: 'Peritubular capillaries / vasa recta → interlobular → arcuate → interlobar → right renal vein (short, ~2.5 cm, drains directly into IVC).',
      ar: 'الشعيرات حول الأنابيب ← أوردة بين الفصيصات ← مقوسة ← بين الفصوص ← الوريد الكلوي الأيمن (قصير ~٢.٥ سم يصب مباشرة في الوريد الأجوف السفلي).',
    },
    lymphaticDrainage: {
      en: 'Right lateral aortic (paraaortic / paracaval) lumbar lymph nodes near the origin of the renal artery.',
      ar: 'العقد اللمفاوية القطنية المجاورة للأبهر والأجوف السفلي عند منشأ الشريان الكلوي.',
    },
    nerveSupply: {
      en: 'Renal autonomic plexus: sympathetic T10–L1 (vasomotor control & renin release) and parasympathetic via vagus nerve (CN X). Visceral pain refers to T10–L1 dermatomes (loin-to-groin).',
      ar: 'الضفيرة الكلوية المستقلة: ودي (T10–L1 لتنظيم التروية وإفراز الرينين) ولاودي عبر العصب المبهم؛ ويمتد الألم الكلوي إلى الخاصرة والأربية.',
    },
    function: {
      en: 'Blood filtration, excretion of nitrogenous wastes (urea, creatinine, uric acid), fluid/electrolyte & acid–base homeostasis, blood pressure regulation (RAAS), erythropoietin secretion, and calcitriol (Vitamin D) activation.',
      ar: 'ترشيح الدم وإخراج الفضلات النيتروجينية (اليوريا والكرياتينين)، حفظ توازن السوائل والأملاح والحموضة، تنظيم ضغط الدم عبر نظام الرينين، إفراز الإريثروبويتين، وتنشيط فيتامين د.',
    },
    clinicalNote: {
      en: 'Wrapped by 4 coverings (inner to outer): fibrous capsule → perirenal fat capsule → renal fascia (Gerota’s fascia) → pararenal fat. Loss of perirenal fat can cause nephroptosis (floating kidney).',
      ar: 'محاطة بأربعة أغلفة من الداخل للخارج: المحفظة الليفية ← الدهن حول الكلية ← لفافة جيروتا الكلوية ← الدهن جانب الكلوي. ضعف الدهن الداعم قد يسبب تدلي الكلية.',
    },
    scaleComparison: {
      en: 'Roughly the size of a clenched adult fist or a large computer mouse (~11 × 6 × 3 cm).',
      ar: 'تقارب حجم قبضة يد بالغة مغلقة أو فأرة حاسوب (~١١ × ٦ × ٣ سم).',
    },
    cameraTarget: [-1.15, 1.85, 0],
    cameraPosition: [-3.2, 2.2, 4.6],
    labelPosition: [-1.45, 2.55, 0.2],
    histologyId: 'cortex',
  },
  {
    id: 'kidney_left',
    layer: 'urinary',
    name: {en: 'Left Kidney', ar: 'الكلية اليسرى'},
    latinTerm: 'Ren sinister',
    shortDesc: {
      en: 'Slightly higher (T12–L3) and longer than the right kidney, resting close to the spleen, stomach, and pancreas.',
      ar: 'تقع أعلى قليلاً من اليمنى (T12–L3) وأطول نسبيًا، وتجاور الطحال والمعدة والبنكرياس.',
    },
    location: {
      en: 'Retroperitoneal in the left paravertebral gutter spanning T12 to L3 vertebrae; its upper pole reaches the 11th rib.',
      ar: 'خلف الصفاق في الميزاب المجاور للفقرات الأيسر بين الفقرة الصدرية T12 والقطنية L3، ويصل قطبها العلوي إلى الضلع الحادي عشر.',
    },
    dimensions: {
      en: 'Length 11–12 cm · Width 5–6 cm · Thickness 3–3.5 cm · Weight 135–175 g.',
      ar: 'الطول ١١–١٢ سم · العرض ٥–٦ سم · السُمك ٣–٣.٥ سم · الوزن ١٣٥–١٧٥ جم.',
    },
    shape: {
      en: 'Bean-shaped retroperitoneal organ with 4 concentric tissue capsules and an internal cortex surrounding 8–12 medullary renal pyramids separated by renal columns of Bertin.',
      ar: 'كلوية الشكل مع أربع طبقات مغلفة، وتحتوي داخليًا على القشرة الخارجية واللب الداخلي المؤلف من ٨–١٢ هرمًا كلويًا تفصلها أعمدة برتين.',
    },
    relations: {
      en: 'Anteriorly: left adrenal gland, stomach, spleen, tail/body of pancreas, jejunum, left colic (splenic) flexure. Posteriorly: diaphragm, 11th & 12th ribs, psoas major, quadratus lumborum.',
      ar: 'أماميًا: الكظرية اليسرى، المعدة، الطحال، جسم وذيل البنكرياس، الصائم، والثنية القولونية اليسرى. خلفيًا: الحجاب الحاجز، الضلعان ١١ و١٢، العضلة القطنية الكبرى والمربعة القطنية.',
    },
    bloodSupply: {
      en: 'Left renal artery (shorter than right, arises directly from abdominal aorta) branching into 5 segmental end-arteries (apical, upper, middle, lower, posterior). Accessory renal arteries occur in ~25–30% of people.',
      ar: 'الشريان الكلوي الأيسر (أقصر من الأيمن، ينشأ من الأبهر مباشرة) وينقسم إلى ٥ شرايين قطعية انتهائية؛ وتوجد شرايين كلوية إضافية لدى ٢٥–٣٠٪ من البشر.',
    },
    venousDrainage: {
      en: 'Left renal vein (~7.5 cm long): passes anterior to the abdominal aorta and just inferior to the superior mesenteric artery (SMA) to enter the IVC; also receives left suprarenal & left gonadal veins.',
      ar: 'الوريد الكلوي الأيسر (طوله ~٧.٥ سم): يعبر أمام الأبهر البطني وتحت الشريان المساريقي العلوي ليصب في الأجوف السفلي، ويستقبل الوريد الكظري والتناسلي الأيسر.',
    },
    lymphaticDrainage: {
      en: 'Left lateral aortic (paraaortic) lymph nodes along the abdominal aorta.',
      ar: 'العقد اللمفاوية المجاورة للأبهر على الجانب الأيسر.',
    },
    nerveSupply: {
      en: 'Renal plexus (T10–L1 sympathetic fibers via lesser/least splanchnic nerves, parasympathetic vagal fibers).',
      ar: 'الضفيرة الكلوية (ألياف ودية من T10–L1 وألياف لاودية من العصب المبهم).',
    },
    function: {
      en: 'Houses ~1 million functional nephrons; filters plasma, reabsorbs vital solutes, secretes toxins/H⁺/K⁺, and regulates systemic arterial pressure and hematopoiesis.',
      ar: 'تضم نحو مليون وحدة كلوية (نفرون) لترشيح البلازما وإعادة الامتصاص والإفراز الأنبوبي وتنظيم الضغط وتكوين الدم.',
    },
    clinicalNote: {
      en: 'Because the left renal vein passes between the abdominal aorta and SMA, compression causes Nutcracker Syndrome (hematuria and left flank pain). Left kidney is preferred for living donor nephrectomy due to its longer renal vein.',
      ar: 'مرور الوريد الكلوي الأيسر بين الأبهر والشريان المساريقي العلوي قد يسبب «متلازمة كسارة البندق» (بيلة دموية). وتُفضَّل الكلية اليسرى في التبرع الحي لطول وريدها.',
    },
    scaleComparison: {
      en: 'Approximately 11.5 cm long — slightly longer than a smartphone width and equal to ~3.5 vertebral bodies.',
      ar: 'بطول ~١١.٥ سم أي ما يعادل طول نحو ٣.٥ فقرات قطنية تقريبًا.',
    },
    cameraTarget: [1.15, 2.05, 0],
    cameraPosition: [3.2, 2.4, 4.6],
    labelPosition: [1.45, 2.75, 0.2],
    histologyId: 'medulla',
  },
  {
    id: 'renal_pelvis',
    layer: 'urinary',
    parentId: 'kidney_left',
    name: {en: 'Renal Pelvis, Calyces & Internal Structure', ar: 'حوض الكلية والكؤوس والبنية الداخلية'},
    latinTerm: 'Pelvis renalis et Calices renales',
    shortDesc: {
      en: 'Internal collecting system inside the renal sinus: renal papillae drain into minor calyces, major calyces, and the funnel-shaped renal pelvis.',
      ar: 'نظام التجميع الداخلي في الجيب الكلوي: تصب الحليمات الكلوية في الكؤوس الصغرى ثم الكبرى فحوض الكلية القمعي الشكل.',
    },
    location: {
      en: 'Situated inside the renal sinus and exiting posteriorly at the renal hilum to continue into the ureter at the pelviureteric junction (PUJ).',
      ar: 'تقع داخل الجيب الكلوي وتخرج من الناحية الخلفية للسرة الكلوية لتتصل بالحالب عند الموصل الحويضي الحالبي.',
    },
    dimensions: {
      en: '7–14 minor calyces → 2–3 major calyces → renal pelvis (volume ~4–8 mL). Cortex thickness ~1 cm; 8–12 medullary pyramids.',
      ar: '٧–١٤ كأسًا صغرى ← ٢–٣ كؤوس كبرى ← حوض الكلية (سعته ٤–٨ مل). سُمك القشرة ~١ سم وتضم الكلية ٨–١٢ هرمًا.',
    },
    shape: {
      en: 'Cup-like minor calyces embrace conical renal papillae; they merge into branching major calyces and a flattened funnel-like pelvis.',
      ar: 'كؤوس صغرى فنجانية تحيط بحليمات الأهرامات الكلوية وتتجمع في كؤوس كبرى ثم حوض كلوي قمعي مفلطح.',
    },
    relations: {
      en: 'Most posterior structure at the renal hilum (behind the renal artery and renal vein). Surrounded by renal sinus fat.',
      ar: 'أكثر البنى خلفيةً في السُرة الكلوية (تقع خلف الشريان والوريد الكلويين)، ومحاطة بدهون الجيب الكلوي.',
    },
    bloodSupply: {
      en: 'Branches of the renal artery and ureteric arterial twigs.',
      ar: 'فروع من الشريان الكلوي وشريان الحالب العلوي.',
    },
    venousDrainage: {
      en: 'Drains into the renal vein.',
      ar: 'يصب في الوريد الكلوي.',
    },
    lymphaticDrainage: {
      en: 'Lateral aortic (paraaortic) lymph nodes.',
      ar: 'العقد اللمفاوية المجاورة للأبهر.',
    },
    nerveSupply: {
      en: 'Renal autonomic plexus; pacemaker smooth muscle cells in minor calyces initiate peristaltic waves.',
      ar: 'الضفيرة الكلوية؛ تحوي الكؤوس الصغرى خلايا ناظمة تبدأ موجات التمعج لدفع البول.',
    },
    function: {
      en: 'Collects urine dripping from papillary ducts of Bellini and propels it into the ureter by coordinated smooth muscle peristalsis.',
      ar: 'جمع البول القادم من القنوات الحليمية في الأهرامات ودفعه نحو الحالب عبر تقلصات تمعجية منتظمة.',
    },
    clinicalNote: {
      en: 'Use the Section slider to slice the kidney coronally and inspect cortex, medullary pyramids, columns, calyces, and pelvis. Staghorn calculi mold into the calyces and renal pelvis.',
      ar: 'استخدم شريط «القطع العرضي» لشق الكلية ورؤية القشرة والأهرامات والأعمدة والكؤوس والحوض. قد تتكون حصوات «قرن الأيل» وتأخذ شكل الحوض والكؤوس.',
    },
    scaleComparison: {
      en: 'Each minor calyx spans ~8–12 mm across; renal pelvis capacity is ~5 mL (~1 teaspoon).',
      ar: 'قطر الكأس الصغرى ~٨–١٢ مم، وسعة حوض الكلية نحو ٥ مل (ملعقة صغيرة).',
    },
    cameraTarget: [1.05, 2.05, 0],
    cameraPosition: [1.85, 2.15, 2.6],
    labelPosition: [0.85, 2.05, 0.35],
    histologyId: 'medulla',
  },
  {
    id: 'nephron',
    layer: 'urinary',
    parentId: 'kidney_left',
    name: {en: 'The Nephron (Functional Unit)', ar: 'النفرون / الكُليون (الوحدة الوظيفية)'},
    latinTerm: 'Nephronum',
    shortDesc: {
      en: 'Microscopic filtration and urine-forming unit (~1 million per kidney): renal corpuscle, PCT, loop of Henle, DCT, and collecting duct.',
      ar: 'الوحدة المجهرية المكونة للبول (~مليون نفرون في كل كلية): الجسيم الكلوي، الأنبوب الملتوي القريب، عروة هنلي، الأنبوب الملتوي البعيد، والقناة الجامعة.',
    },
    location: {
      en: 'Renal corpuscles, PCT, and DCT lie in the renal cortex; loops of Henle and collecting ducts descend into the renal medulla (juxtamedullary nephrons ~15% have long loops deep in medulla; cortical ~85%).',
      ar: 'تقع الجسيمات الكلوية والأنابيب القريبة والبعيدة في القشرة، بينما تهبط عُرى هنلي والقنوات الجامعة إلى اللب (٨٥٪ قشرية و١٥٪ مجاورة للب طويلة العروة لتكثيف البول).',
    },
    dimensions: {
      en: 'Total tubule length ~35–55 mm; glomerular diameter ~200 µm; total filtration surface area ~1.5 m² across both kidneys.',
      ar: 'طول الأنبوب الكلي ~٣٥–٥٥ مم، وقطر الكُبيبة ~٢٠٠ ميكرومتر، ومساحة الترشيح الكلية نحو ١.٥ م².',
    },
    shape: {
      en: 'Cupped Bowman’s capsule enclosing a high-pressure glomerular capillary tuft, leading into convoluted and hairpin-loop tubular segments.',
      ar: 'محفظة بومان الكأسية تحيط بضفيرة شعيرات الكُبيبة، تليها أنابيب ملتوية وعروة بشكل دبوس الشعر.',
    },
    relations: {
      en: 'The thick ascending limb contacts the afferent arteriole at the Juxtaglomerular Apparatus (macula densa + JG renin-secreting cells + extraglomerular mesangial cells).',
      ar: 'يلامس الفرع الصاعد السميك الشُرين الوارد مكونًا الجهاز المجاور للكُبيبة (البقعة الكثيفة + خلايا الرينين المجاورة للكُبيبة).',
    },
    bloodSupply: {
      en: 'Unique portal-like two-capillary bed: Afferent arteriole → Glomerulus (high pressure ~55–60 mmHg) → Efferent arteriole → Peritubular capillaries & Vasa recta.',
      ar: 'شبكتان شعيريتان متتاليتان: الشُرين الوارد ← الكُبيبة (ضغط ترشيح مرتفع ~٥٥–٦٠ مم زئبق) ← الشُرين الصادر ← الشعيرات حول الأنابيب والأوعية المستقيمة.',
    },
    venousDrainage: {
      en: 'Peritubular capillaries and ascending vasa recta drain into cortical radiate (interlobular) veins.',
      ar: 'تصب الشعيرات حول الأنابيب والأوعية المستقيمة في الأوردة بين الفصيصات.',
    },
    lymphaticDrainage: {
      en: 'Interstitial lymphatics around interlobular vessels (absent inside the glomerulus itself).',
      ar: 'أوعية لمفاوية خلالية حول الأوعية بين الفصيصات.',
    },
    nerveSupply: {
      en: 'Sympathetic fibers innervate afferent/efferent arterioles and JG cells (β1-adrenergic stimulation increases renin release).',
      ar: 'ألياف ودية تعصب الشُرينات الواردة والصادرة وخلايا الجهاز المجاور للكُبيبة لتحفيز إفراز الرينين.',
    },
    function: {
      en: 'Executes the 3 core processes of urine formation: (1) Glomerular filtration (~120–125 mL/min GFR), (2) Tubular reabsorption (water, 100% glucose/amino acids, Na⁺, HCO₃⁻), and (3) Tubular secretion (H⁺, K⁺, NH₄⁺, creatinine, drugs).',
      ar: 'ينفذ المراحل الثلاث لتكوين البول: (١) الترشيح الكُبيبي (~١٢٠ مل/دقيقة)، (٢) إعادة الامتصاص الأنبوبي للماء والجلوكوز والأملاح، و(٣) الإفراز الأنبوبي للأيونات والسموم والأدوية.',
    },
    clinicalNote: {
      en: 'Open the dedicated 3D Nephron Lab to inspect podocytes, filtration slits, basement membrane, and watch live water/ion particle transport react to BP, Hydration, and ADH!',
      ar: 'افتح «مختبر النفرون ثلاثي الأبعاد» المخصص لرؤية الخلايا القدمية وشقوق الترشيح ومحاكاة حركة الجسيمات وتغيّر معدل الترشيح لحظيًا.',
    },
    scaleComparison: {
      en: 'One renal corpuscle (~0.2 mm) is barely visible as a pinpoint to the naked eye (~width of 2 human hairs).',
      ar: 'يبلغ قطر الجسيم الكلوي ~٠.٢ مم أي ما يعادل سُمك شعرتين تقريبًا.',
    },
    cameraTarget: [1.35, 2.25, 0.25],
    cameraPosition: [2.25, 2.35, 2.35],
    labelPosition: [1.65, 2.35, 0.45],
    histologyId: 'glomerulus',
  },
  {
    id: 'ureter_right',
    layer: 'urinary',
    name: {en: 'Right Ureter', ar: 'الحالب الأيمن'},
    latinTerm: 'Ureter dexter',
    shortDesc: {
      en: 'Muscular retroperitoneal tube (~25 cm) carrying urine by peristalsis from the right kidney to the bladder, featuring 3 physiological constrictions.',
      ar: 'قناة عضلية خلف الصفاق (~٢٥ سم) تنقل البول بالتمعج من الكلية اليمنى إلى المثانة، وتحتوي على ٣ تضيقات فسيولوجية.',
    },
    location: {
      en: 'Descends retroperitoneally along the anterior surface of the right psoas major muscle from L1–L2 to the bladder base. Divided into abdominal, pelvic, and intramural parts.',
      ar: 'ينحدر خلف الصفاق على السطح الأمامي للعضلة القطنية الكبرى اليمنى من L1–L2 حتى قاعدة المثانة، وينقسم إلى جزء بطني وحوضي وداخل جدار المثانة.',
    },
    dimensions: {
      en: 'Length 25–30 cm · Lumen diameter ~3 mm (narrows to ~1.5–2 mm at the 3 anatomical constrictions).',
      ar: 'الطول ٢٥–٣٠ سم · القطر الداخلي ~٣ مم (يضيق إلى ~١.٥–٢ مم عند التضيقات الثلاثة).',
    },
    shape: {
      en: 'Slender fibromuscular tube with gentle S-curve and oblique 1.5–2 cm intramural tunnel through the bladder wall acting as a physiological one-way valve.',
      ar: 'أنبوب عضلي ليفي رفيع بانحناء لطيف على شكل S، يخترق جدار المثانة بشكل مائل (١.٥–٢ سم) ليعمل كصمام يمنع ارتجاع البول.',
    },
    relations: {
      en: 'Crossed anteriorly by right gonadal vessels and right colic/ileocolic vessels; passes posterior to 2nd part of duodenum and root of mesentery; crosses anterior to bifurcation of right common iliac artery. In females, passes inferior to uterine artery ("water under the bridge"); in males, crossed superiorly by vas deferens.',
      ar: 'تعبر أمامه الأوعية التناسلية اليمنى، ويمر خلف الاثني عشر وأمام تفرع الشريان الحرقفي المشترك. في الأنثى يمر أسفل الشريان الرحمي («الماء تحت الجسر»)، وفي الذكر يعبر فوقه الأسهر.',
    },
    bloodSupply: {
      en: 'Segmental supply from renal artery (upper), gonadal/aorta (middle), and superior/inferior vesical arteries (lower). Note: upper vessels approach medially, pelvic vessels approach laterally.',
      ar: 'تروية قطعية من الشريان الكلوي (أعلى) والتناسلي/الأبهر (أوسط) والمثاني (أسفل).',
    },
    venousDrainage: {
      en: 'Corresponding renal, gonadal, and internal iliac veins.',
      ar: 'الأوردة الكلوية والتناسلية والحرقفية الباطنة المقابلة.',
    },
    lymphaticDrainage: {
      en: 'Lateral aortic (upper), common iliac (middle), and internal/external iliac (lower) lymph nodes.',
      ar: 'العقد القطنية والأبهرية والحرقفية المشتركة والباطنة.',
    },
    nerveSupply: {
      en: 'Autonomic fibers from renal, aortic, and hypogastric plexuses (T11–L2 sympathetic; S2–S4 parasympathetic). Peristalsis is myogenic and modulated by nerves.',
      ar: 'الضفائر الكلوية والأبهرية والخثلية (ودي T11–L2 ولاودي S2–S4)؛ والتمعج ذاتي المنشأ وتنظمه الأعصاب.',
    },
    function: {
      en: 'Unidirectional transport of urine from renal pelvis to urinary bladder via peristaltic waves (1–5 waves/min) and prevention of vesicoureteral reflux via oblique intramural compression.',
      ar: 'نقل البول باتجاه واحد إلى المثانة بموجات تمعجية (١–٥ موجات/دقيقة) ومنع ارتداده عبر الانضغاط المائل داخل جدار المثانة.',
    },
    clinicalNote: {
      en: 'The 3 physiological constrictions where kidney stones most commonly lodge: (1) Pelviureteric junction (PUJ), (2) Crossing the pelvic brim / common iliac bifurcation, and (3) Vesicoureteric junction (VUJ — narrowest).',
      ar: 'التضيقات الثلاثة الأكثر عرضة لانحشار الحصوات: (١) الموصل الحويضي الحالبي، (٢) عبور حافة الحوض وتفرع الشريان الحرقفي، (٣) الموصل الحالبي المثاني (الأضيق).',
    },
    scaleComparison: {
      en: 'About 25 cm long (size of a standard ruler) and as narrow as a drinking straw (~3 mm lumen).',
      ar: 'طوله نحو ٢٥ سم (بطول مسطرة قياسية) وقطره يعادل سماكة مصاصة شرب رفيعة.',
    },
    cameraTarget: [-0.75, 0.35, 0.1],
    cameraPosition: [-2.4, 0.7, 4.2],
    labelPosition: [-0.88, 0.65, 0.25],
    histologyId: 'ureter',
  },
  {
    id: 'ureter_left',
    layer: 'urinary',
    name: {en: 'Left Ureter', ar: 'الحالب الأيسر'},
    latinTerm: 'Ureter sinister',
    shortDesc: {
      en: 'Slightly longer than the right (~26–28 cm) due to the higher left kidney; descends retroperitoneally behind the sigmoid mesocolon.',
      ar: 'أطول قليلاً من الأيمن (~٢٦–٢٨ سم) لارتفاع الكلية اليسرى، ويمر خلف مساريقا القولون السيني.',
    },
    location: {
      en: 'Retroperitoneal along the left psoas major muscle, crossing the pelvic brim near the apex of the intersigmoid recess.',
      ar: 'خلف الصفاق على العضلة القطنية الكبرى اليسرى، عابرًا حافة الحوض عند قمة الردب بين السيني.',
    },
    dimensions: {
      en: 'Length 26–28 cm · Lumen ~3 mm with 3 narrowings at PUJ, pelvic brim, and VUJ.',
      ar: 'الطول ٢٦–٢٨ سم · القطر الداخلي ~٣ مم مع نفس التضيقات الفسيولوجية الثلاثة.',
    },
    shape: {
      en: 'Smooth muscular conduit lined by folded urothelium (star-shaped lumen on cross-section) surrounded by inner longitudinal, middle circular, and outer longitudinal (lower third) smooth muscle.',
      ar: 'قناة عضلية مبطنة بظهارة انتقالية ذات لمعة نجمية الشكل مقطعيًا، تحيط بها طبقات عضلية ملساء.',
    },
    relations: {
      en: 'Crossed anteriorly by left gonadal vessels, left colic vessels, and sigmoid colon/mesocolon; passes anterior to left common iliac bifurcation; same pelvic relations to uterine artery / vas deferens.',
      ar: 'تعبر أمامه الأوعية التناسلية اليسرى والقولونية اليسرى والقولون السيني، ويمر أمام تفرع الحرقفي المشترك الأيسر.',
    },
    bloodSupply: {
      en: 'Left renal artery, left gonadal artery, abdominal aorta, common iliac and vesical branches.',
      ar: 'الشريان الكلوي الأيسر والتناسلي الأيسر والأبهر وفروع الحرقفي والمثاني.',
    },
    venousDrainage: {
      en: 'Left renal, left gonadal, and internal iliac veins.',
      ar: 'الأوردة الكلوية والتناسلية والحرقفية الباطنة اليسرى.',
    },
    lymphaticDrainage: {
      en: 'Left paraaortic, common iliac, and internal iliac lymph nodes.',
      ar: 'العقد اللمفاوية الأبهرية اليسرى والحرقفية.',
    },
    nerveSupply: {
      en: 'Renal, aortic, and inferior hypogastric plexuses (T11–L2 pain afferents).',
      ar: 'الضفائر الكلوية والأبهرية والخثلية السفلية.',
    },
    function: {
      en: 'Peristaltic propulsion of urine from left renal pelvis into the left ureteric orifice of the bladder trigone.',
      ar: 'دفع البول بالتمعج من حوض الكلية اليسرى إلى الفوهة الحالبية اليسرى في مثلث المثانة.',
    },
    clinicalNote: {
      en: 'During hysterectomy or sigmoid colectomy, surgeons carefully identify the left ureter at the pelvic brim (under the sigmoid mesocolon) and beneath the uterine artery ("water under the bridge").',
      ar: 'أثناء جراحات الحوض والرحم والقولون السيني يجب حماية الحالب بعناية عند حافة الحوض وتحت الشريان الرحمي.',
    },
    scaleComparison: {
      en: 'Roughly 27 cm long — comparable to the length of an A4 page’s long edge.',
      ar: 'طوله نحو ٢٧ سم — قريب من طول الحافة الطويلة لورقة A4.',
    },
    cameraTarget: [0.75, 0.35, 0.1],
    cameraPosition: [2.4, 0.7, 4.2],
    labelPosition: [0.88, 0.65, 0.25],
    histologyId: 'ureter',
  },
  {
    id: 'bladder',
    layer: 'urinary',
    name: {en: 'Urinary Bladder', ar: 'المثانة البولية'},
    latinTerm: 'Vesica urinaria',
    shortDesc: {
      en: 'Distensible muscular reservoir in the true pelvis storing urine up to ~400–500 mL; houses the smooth triangular trigone and detrusor muscle.',
      ar: 'خزان عضلي مرن في الحوض الحقيقي يخزن البول حتى ٤٠٠–٥٠٠ مل، ويحوي العضلة الدافعة للبول ومثلث المثانة الأملس.',
    },
    location: {
      en: 'Subperitoneal in the anterior true pelvis posterior to the pubic symphysis. When empty, entirely pelvic; as it fills (>300 mL), its dome rises into the lower abdomen.',
      ar: 'في الحوض الحقيقي أماميًا خلف الارتفاق العاني. تكون حوضية بالكامل وهي فارغة، وعند امتلائها ترتفع قبتها نحو أسفل البطن.',
    },
    dimensions: {
      en: 'First urge at ~150–200 mL · Functional capacity ~350–500 mL · Maximum distension ~700–800 mL.',
      ar: 'بداية الإحساس بالامتلاء عند ١٥٠–٢٠٠ مل · السعة الوظيفية ٣٥٠–٥٠٠ مل · السعة القصوى ~٧٠٠–٨٠٠ مل.',
    },
    shape: {
      en: 'Empty: 4-sided pyramid (apex with median umbilical ligament/urachus, superior surface, 2 inferolateral surfaces, posterior base/fundus, inferior neck). Full: ovoid dome. Internally shows folded rugae everywhere except the smooth trigone (bounded by 2 ureteric orifices, interureteric ridge, and internal urethral orifice).',
      ar: 'فارغة: هرمية رباعية (قمة متصلة بالرباط السري الناصف، جسم، قاعدة خلفية، عنق سفلي). ممتلئة: بيضاوية. تحوي طيات مخاطية تزول بالامتلاء عدا «مثلث المثانة» الأملس بين فتحات الحالبين وفتحة الإحليل الداخلية.',
    },
    relations: {
      en: 'Anterior: retropubic space (of Retzius) & pubic symphysis. Male posterior/inferior: seminal vesicles, vas deferens, rectum, and prostate supporting the bladder neck. Female posterior: vesicouterine pouch, cervix, and anterior vaginal wall.',
      ar: 'أماميًا: الحيز خلف العانة والارتفاق العاني. في الذكر خلفيًا/سفليًا: الحويصلتان المنويتان والمستقيم والبروستاتا تحت العنق. في الأنثى خلفيًا: الرحم وعنق الرحم والجدار الأمامي للمهبل.',
    },
    bloodSupply: {
      en: 'Superior and inferior vesical arteries (branches of internal iliac artery); supplemented by vaginal/uterine arteries in females.',
      ar: 'الشريانان المثانيان العلوي والسفلي (من الحرقفي الباطن)، وتساعدهما الشرايين المهبلية/الرحمية في الأنثى.',
    },
    venousDrainage: {
      en: 'Vesical venous plexus draining into the internal iliac veins (communicates with prostatic plexus in males).',
      ar: 'الضفيرة الوريدية المثانية التي تصب في الوريد الحرقفي الباطن.',
    },
    lymphaticDrainage: {
      en: 'External iliac lymph nodes (primary), plus internal iliac and sacral nodes.',
      ar: 'العقد اللمفاوية الحرقفية الظاهرة أساسًا، ثم الباطنة والعجزية.',
    },
    nerveSupply: {
      en: 'Parasympathetic pelvic splanchnic nerves (S2–S4): contract detrusor & relax internal sphincter (voiding). Sympathetic (T11–L2): relax detrusor & contract internal urethral sphincter in males (storage). Somatic pudendal nerve (S2–S4): voluntary external urethral sphincter.',
      ar: 'اللاودي (S2–S4): يقبض العضلة الدافعة ويرخي المصرة الداخلية للتفريغ. الودي (T11–L2): يرخي الدافعة ويقبض المصرة الداخلية للتخزين. العصب الفرجي (S2–S4): يتحكم إراديًا بالمصرة الخارجية.',
    },
    function: {
      en: 'Low-pressure compliant storage of urine (continence) followed by coordinated, complete voluntary evacuation (micturition).',
      ar: 'تخزين البول بضغط منخفض مع الحفاظ على الاستمساك، ثم التفريغ الإرادي الكامل عند التبول.',
    },
    clinicalNote: {
      en: 'Because a full bladder rises above the pubic symphysis lifting the peritoneum, suprapubic catheterization or bladder puncture can enter the bladder extraperitoneally just above the pubic bone.',
      ar: 'عند امتلاء المثانة ترتفع فوق الارتفاق العاني رافعةً الصفاق، مما يتيح بزل المثانة فوق العانة دون اختراق التجويف البريتوني.',
    },
    scaleComparison: {
      en: 'Empty: size of a pear/plum (~5 cm); Full (450 mL): size of a small grapefruit (~12 cm).',
      ar: 'فارغة: بحجم ثمرة برقوق؛ ممتلئة: بحجم ثمرة جريب فروت صغيرة.',
    },
    cameraTarget: [0, -1.25, 0.55],
    cameraPosition: [0, -0.5, 3.2],
    labelPosition: [0, -1.05, 1.05],
    histologyId: 'bladder',
  },
  {
    id: 'urethra_male',
    layer: 'urinary',
    sexSpecific: 'male',
    name: {en: 'Male Urethra', ar: 'الإحليل الذكري'},
    latinTerm: 'Urethra masculina',
    shortDesc: {
      en: 'Long fibromuscular conduit (~18–20 cm) serving both urinary and reproductive tracts across four segments: preprostatic, prostatic, membranous, and spongy.',
      ar: 'قناة بولية وتناسلية مشتركة بطول ~١٨–٢٠ سم، تمر عبر أربعة أجزاء: قبل البروستاتي، البروستاتي، الغشائي، والإسفنجي.',
    },
    location: {
      en: 'Extends from the internal urethral orifice at the bladder neck, through the prostate, deep perineal pouch (membranous), and corpus spongiosum of the penis to the external urethral meatus.',
      ar: 'يمتد من فتحة الإحليل الداخلية في عنق المثانة عبر البروستاتا والحجاب البولي التناسلي والجسم الإسفنجي للقضيب حتى الصماخ البولي الخارجي.',
    },
    dimensions: {
      en: 'Total length 18–20 cm: Preprostatic (1–1.5 cm), Prostatic (3–4 cm, widest/most dilatable), Membranous (1–2 cm, narrowest & least distensible), Spongy/Penile (~15 cm, dilates at bulbar and navicular fossae).',
      ar: 'الطول الكلي ١٨–٢٠ سم: قبل البروستاتي (١–١.٥ سم)، البروستاتي (٣–٤ سم والأوسع)، الغشائي (١–٢ سم والأضيق)، والإسفنجي (~١٥ سم).',
    },
    shape: {
      en: 'S-shaped curved course: descends vertically through prostate and perineal membrane, then curves anteriorly through the bulb and pendulous shaft.',
      ar: 'مسار منحني على شكل S: ينزل عموديًا عبر البروستاتا ثم ينحني للأمام داخل الجسم الإسفنجي.',
    },
    relations: {
      en: 'Prostatic part contains urethral crest, seminal colliculus (verumontanum), prostatic utricle, and ejaculatory duct openings. Membranous part is surrounded by external urethral sphincter and flanked by bulbourethral (Cowper’s) glands.',
      ar: 'يحوي الجزء البروستاتي العرف الإحليلي والأكيمة المنوية وفتحات القناتين الدافقتين، ويحيط بالجزء الغشائي الصمام الإحليلي الخارجي وغدتا كوبر.',
    },
    bloodSupply: {
      en: 'Inferior vesical, middle rectal, and internal pudendal arteries (bulbourethral & dorsal arteries of penis).',
      ar: 'الشرايين المثانية السفلية والفرجي الباطن.',
    },
    venousDrainage: {
      en: 'Prostatic and internal pudendal venous plexuses → internal iliac vein.',
      ar: 'الضفيرتان الوريديتان البروستاتية والفرجية الباطنة ← الوريد الحرقفي الباطن.',
    },
    lymphaticDrainage: {
      en: 'Prostatic/membranous → internal & external iliac nodes; spongy → deep & superficial inguinal lymph nodes.',
      ar: 'الأجزاء العميقة للحرقفية، والجزء الإسفنجي للعقد الإربية.',
    },
    nerveSupply: {
      en: 'Prostatic plexus (autonomic) and pudendal nerve (S2–S4 somatic sensory & voluntary external sphincter).',
      ar: 'الضفيرة البروستاتية المستقلة والعصب الفرجي الجسدي (S2–S4).',
    },
    function: {
      en: 'Conduit for urine voiding and semen ejaculation; internal sphincter contracts during ejaculation to prevent retrograde flow.',
      ar: 'نقل البول عند التبول والسائل المنوي عند القذف مع انغلاق المصرة الداخلية لمنع القذف الراجع.',
    },
    clinicalNote: {
      en: 'Catheterization must respect the posterior curve and narrow membranous urethra; pelvic fractures commonly tear the membranous urethra, while straddle injuries injure the bulbar spongy urethra.',
      ar: 'القسطرة البولية في الذكور تتطلب مراعاة الانحناء الخلفي وتضيق الجزء الغشائي؛ كسور الحوض قد تمزق الجزء الغشائي بينما إصابات السقوط تصيب البصلي.',
    },
    scaleComparison: {
      en: 'Approximately 20 cm long — ~5× longer than the female urethra, greatly lowering ascending UTI risk.',
      ar: 'أطول بنحو ٥ أضعاف من الإحليل الأنثوي (~٢٠ سم)، مما يقلل التهابات المسالك البولية الصاعدة.',
    },
    cameraTarget: [0, -2.05, 0.75],
    cameraPosition: [1.6, -1.7, 2.8],
    labelPosition: [0.35, -2.1, 0.95],
    histologyId: 'bladder',
  },
  {
    id: 'urethra_female',
    layer: 'urinary',
    sexSpecific: 'female',
    name: {en: 'Female Urethra', ar: 'الإحليل الأنثوي'},
    latinTerm: 'Urethra feminina',
    shortDesc: {
      en: 'Short, straight fibromuscular tube (~4 cm) running anteroinferiorly from the bladder neck along the anterior vaginal wall to the vestibule.',
      ar: 'قناة قصيرة ومستقيمة (~٤ سم) تمتد من عنق المثانة بمحاذاة الجدار الأمامي للمهبل لتفتح في دهليز المهبل.',
    },
    location: {
      en: 'Descends behind the pubic symphysis, embedded in the anterior wall of the vagina, opening at the external urethral orifice ~2.5 cm posterior to the clitoris and anterior to the vaginal orifice.',
      ar: 'يمر خلف الارتفاق العاني ملتصقًا بالجدار الأمامي للمهبل، ويفتح أمام فتحة المهبل وخلف البظر بنحو ٢.٥ سم.',
    },
    dimensions: {
      en: 'Length ~3.5–4 cm · Diameter ~6 mm (short, straight, and easily distensible).',
      ar: 'الطول ~٣.٥–٤ سم · القطر ~٦ مم (قصير ومستقيم وقابل للتمدد).',
    },
    shape: {
      en: 'Short nearly straight tube lined proximally by urothelium and distally by non-keratinized stratified squamous epithelium, with paraurethral (Skene’s) glands opening near the meatus.',
      ar: 'أنبوب قصير شبه مستقيم مبطن بظهارة انتقالية في بدايته وحرشفية في نهايته، مع غدد سكين حول الإحليل.',
    },
    relations: {
      en: 'Anterior: retropubic fat & pubic symphysis. Posterior: intimately fused with the anterior vaginal wall. Surrounded in its middle third by the striated external urethral sphincter (urogenital sphincter).',
      ar: 'أماميًا: الارتفاق العاني. خلفيًا: ملتحم بالجدار الأمامي للمهبل. وتحيط بثلثه الأوسط المصرة الإحليلية الخارجية الإرادية.',
    },
    bloodSupply: {
      en: 'Internal pudendal and vaginal arteries.',
      ar: 'الشريانان الفرجي الباطن والمهبلي.',
    },
    venousDrainage: {
      en: 'Vesical and vaginal venous plexuses → internal pudendal vein.',
      ar: 'الضفيرة المثانية والمهبلية ← الوريد الفرجي الباطن.',
    },
    lymphaticDrainage: {
      en: 'Internal iliac and superficial inguinal lymph nodes.',
      ar: 'العقد الحرقفية الباطنة والإربية السطحية.',
    },
    nerveSupply: {
      en: 'Vesical/uterovaginal autonomic plexus and pudendal nerve (S2–S4) for external sphincter and distal sensation.',
      ar: 'الضفيرة المثانية المهبلية المستقلة والعصب الفرجي (S2–S4).',
    },
    function: {
      en: 'Purely urinary conduit carrying urine from the bladder to the exterior while maintaining continence via smooth/striated sphincters and pelvic floor support.',
      ar: 'قناة بولية خالصة لنقل البول إلى الخارج والحفاظ على الاستمساك البولي بدعم من عضلات قاع الحوض.',
    },
    clinicalNote: {
      en: 'Its short length (~4 cm) and proximity to the vaginal/anal regions explain why women experience urinary tract infections (cystitis) far more frequently than men. Weakening of pelvic floor muscles after childbirth can cause stress urinary incontinence.',
      ar: 'قِصر الإحليل الأنثوي (~٤ سم) وقربه من المهبل والشرج يفسران ارتفاع معدل التهابات المسالك البولية لدى النساء. وضعف قاع الحوض قد يسبب سلس البول الإجهادي.',
    },
    scaleComparison: {
      en: 'Only ~4 cm long (roughly the length of a thumb’s distal two segments).',
      ar: 'بطول ~٤ سم فقط (بطول عقلة ونصف من الإصبع تقريبًا).',
    },
    cameraTarget: [0, -1.75, 0.55],
    cameraPosition: [1.3, -1.5, 2.4],
    labelPosition: [0.35, -1.75, 0.8],
    histologyId: 'bladder',
  },
  {
    id: 'prostate',
    layer: 'urinary',
    sexSpecific: 'male',
    name: {en: 'Prostate & Seminal Vesicles', ar: 'البروستاتا والحويصلتان المنويتان'},
    latinTerm: 'Prostata et Glandulae vesiculosae',
    shortDesc: {
      en: 'Walnut-sized accessory gland encircling the bladder neck and prostatic urethra; enlarges clinically in BPH causing urinary outflow obstruction.',
      ar: 'غدة بحجم حبة الجوز تحيط بعنق المثانة والإحليل البروستاتي؛ وتضخمها الحميد يضغط على الإحليل مسببًا صعوبة التبول.',
    },
    location: {
      en: 'Inferior to the urinary bladder neck, posterior to the pubic symphysis, anterior to the rectal ampulla (palpable on digital rectal exam). Seminal vesicles lie posterolateral to bladder base.',
      ar: 'أسفل عنق المثانة وخلف الارتفاق العاني وأمام المستقيم، وتقع الحويصلتان المنويتان خلف قاعدة المثانة.',
    },
    dimensions: {
      en: 'Prostate ~3 × 4 × 2 cm (~20 g in young adult male); seminal vesicles ~5 cm long.',
      ar: 'البروستاتا ~٣ × ٤ × ٢ سم (وزنها ~٢٠ جم)، والحويصلة المنوية ~٥ سم.',
    },
    shape: {
      en: 'Inverted rounded cone (base superiorly against bladder neck, apex resting on external urethral sphincter) with peripheral, central, and transition zones.',
      ar: 'مخروط مقلوب قاعدته تلامس عنق المثانة وقمته ترتكز على قاع الحوض.',
    },
    relations: {
      en: 'Surrounds the prostatic urethra; flanked by levator ani; separated from rectum posteriorly by rectovesical (Denonvilliers’) fascia.',
      ar: 'تحيط بالإحليل البروستاتي ويفصلها عن المستقيم لفافة دينونفيلييه.',
    },
    bloodSupply: {
      en: 'Inferior vesical and middle rectal arteries (from internal iliac).',
      ar: 'الشرايين المثانية السفلية والمستقيمة الوسطى.',
    },
    venousDrainage: {
      en: 'Prostatic venous plexus (Santorini’s) draining into internal iliac veins and communicating with Batson’s vertebral venous plexus.',
      ar: 'الضفيرة الوريدية البروستاتية المتصلة بضفيرة باتسون الفقرية.',
    },
    lymphaticDrainage: {
      en: 'Internal iliac and sacral lymph nodes.',
      ar: 'العقد الحرقفية الباطنة والعجزية.',
    },
    nerveSupply: {
      en: 'Inferior hypogastric (prostatic) plexus: sympathetic α1-adrenergic fibers contract prostatic smooth muscle & internal sphincter; parasympathetic fibers stimulate secretion.',
      ar: 'الضفيرة البروستاتية؛ الألياف الودية α1 تسبب انقباض عضلات البروستاتا وعنق المثانة.',
    },
    function: {
      en: 'Produces ~30% of seminal fluid (citrate, PSA, zinc, fibrinolysin); provides structural support to the bladder neck.',
      ar: 'تفرز نحو ٣٠٪ من السائل المنوي (شاملاً PSA والسترات والزنك) وتدعم عنق المثانة.',
    },
    clinicalNote: {
      en: 'Benign Prostatic Hyperplasia (BPH) affects the transition zone around the prostatic urethra (causing hesitancy, weak stream, nocturia), whereas prostate adenocarcinoma usually arises in the posterior peripheral zone.',
      ar: 'تضخم البروستاتا الحميد يصيب المنطقة الانتقالية المحيطة بالإحليل مسببًا ضعف تيار البول، بينما ينشأ السرطان غالبًا في المنطقة المحيطية الخلفية.',
    },
    scaleComparison: {
      en: 'Normal prostate is the size of a walnut (~3 × 4 × 2 cm).',
      ar: 'بحجم حبة الجوز تقريبًا (~٣ × ٤ × ٢ سم).',
    },
    cameraTarget: [0, -1.72, 0.55],
    cameraPosition: [1.3, -1.5, 2.3],
    labelPosition: [-0.45, -1.72, 0.72],
  },
  {
    id: 'uterus',
    layer: 'urinary',
    sexSpecific: 'female',
    name: {en: 'Uterus, Vagina & Adnexa (Pelvic Relation)', ar: 'الرحم والمهبل (العلاقة الحوضية)'},
    latinTerm: 'Uterus et Vagina',
    shortDesc: {
      en: 'Pear-shaped pelvic organ resting anteverted and anteflexed directly superior and posterior to the urinary bladder, creating crucial surgical ureteric relations.',
      ar: 'عضو حوضي كمثري الشكل يرتكز مائلاً للأمام فوق المثانة وخلفها، وله علاقة جراحية مهمة مع الحالبين.',
    },
    location: {
      en: 'True pelvis between the urinary bladder anteriorly (separated by vesicouterine pouch) and rectum posteriorly (rectouterine pouch of Douglas).',
      ar: 'في الحوض الحقيقي بين المثانة أماميًا والمستقيم خلفيًا.',
    },
    dimensions: {
      en: 'Non-pregnant uterus: ~7.5 × 5 × 2.5 cm; vagina ~7–9 cm long.',
      ar: 'الرحم غير الحامل ~٧.٥ × ٥ × ٢.٥ سم، والمهبل ~٧–٩ سم.',
    },
    shape: {
      en: 'Thick-walled muscular pear-shaped organ (fundus, body, isthmus, cervix) protruding into the upper vaginal vault.',
      ar: 'عضو عضلي كمثري (قاع وجسم وعنق) يبرز في قبة المهبل.',
    },
    relations: {
      en: 'Uterine artery crosses superiorly over the distal ureter ~1.5–2 cm lateral to the uterine cervix ("water under the bridge"). Anterior vaginal wall tightly supports the female urethra and bladder trigone.',
      ar: 'يعبر الشريان الرحمي فوق الحالب على بُعد ~١.٥–٢ سم جانب عنق الرحم، ويدعم الجدار الأمامي للمهبل المثانة والإحليل.',
    },
    bloodSupply: {
      en: 'Uterine and vaginal arteries (from internal iliac) anastomosing with ovarian arteries.',
      ar: 'الشرايين الرحمية والمهبلية والمبيضية.',
    },
    venousDrainage: {
      en: 'Uterovaginal venous plexus → internal iliac veins.',
      ar: 'الضفيرة الوريدية الرحمية المهبلية ← الحرقفي الباطن.',
    },
    lymphaticDrainage: {
      en: 'External iliac, internal iliac, obturator, and paraaortic (fundus/ovary) nodes.',
      ar: 'العقد الحرقفية الظاهرة والباطنة والمجاورة للأبهر.',
    },
    nerveSupply: {
      en: 'Uterovaginal plexus (inferior hypogastric); uterine pain T10–L1, cervix S2–S4.',
      ar: 'الضفيرة الرحمية المهبلية المستقلة.',
    },
    function: {
      en: 'Gestation and menstruation; mechanically influences bladder capacity during pregnancy and pelvic floor support.',
      ar: 'الحمل والدورة الشهرية؛ ويضغط أثناء الحمل على المثانة مما يزيد تكرار التبول.',
    },
    clinicalNote: {
      en: 'Remember the surgical rule "water under the bridge": when clamping the uterine artery near the cervix, the ureter lies directly beneath it and is at risk of iatrogenic injury.',
      ar: 'القاعدة الجراحية «الماء تحت الجسر»: عند ربط الشريان الرحمي قرب عنق الرحم يمر الحالب تحته مباشرة وهو عرضة للإصابة الجراحية.',
    },
    scaleComparison: {
      en: 'About the size of an inverted pear (~7.5 cm long).',
      ar: 'بحجم ثمرة كمثرى مقلوبة (~٧.٥ سم).',
    },
    cameraTarget: [0, -1.15, -0.05],
    cameraPosition: [1.7, -0.8, 2.5],
    labelPosition: [0.55, -1.05, 0.1],
  },
  {
    id: 'adrenal_right',
    layer: 'urinary',
    name: {en: 'Adrenal (Suprarenal) Glands', ar: 'الغدتان الكظريتان'},
    latinTerm: 'Glandulae suprarenales',
    shortDesc: {
      en: 'Retroperitoneal endocrine glands sitting atop each kidney (right pyramidal, left crescentic) producing aldosterone, cortisol, and catecholamines.',
      ar: 'غدتان صماوان خلف الصفاق فوق قطبي الكليتين (اليمنى هرمية واليسرى هلالية)، تفرزان الألدوستيرون والكورتيزول والأدرينالين.',
    },
    location: {
      en: 'Superomedial pole of each kidney inside Gerota’s renal fascia, separated from the kidney itself by a thin fibrous septum and perirenal fat (hence kidneys move independently during nephrectomy).',
      ar: 'فوق القطب العلوي الأنسي لكل كلية داخل لفافة جيروتا، ويفصلهما حاجز رقيق من الدهن.',
    },
    dimensions: {
      en: 'Height 3–5 cm · Width 2–3 cm · Weight ~4–5 g each.',
      ar: 'الارتفاع ٣–٥ سم · العرض ٢–٣ سم · الوزن ~٤–٥ جم لكل غدة.',
    },
    shape: {
      en: 'Right gland: triangular/pyramidal (tucked behind IVC & liver). Left gland: semilunar/crescentic along upper medial border.',
      ar: 'اليمنى: مثلثة هرمية خلف الأجوف السفلي؛ اليسرى: هلالية على الحافة الأنسية العليا.',
    },
    relations: {
      en: 'Right: IVC medially, liver anteriorly, diaphragm posteriorly. Left: stomach, pancreas, spleen anteriorly, abdominal aorta medially.',
      ar: 'اليمنى تجاور الأجوف السفلي والكبد؛ واليسرى تجاور المعدة والبنكرياس والطحال والأبهر.',
    },
    bloodSupply: {
      en: 'Rich triple arterial supply: superior (from inferior phrenic), middle (from abdominal aorta), and inferior (from renal artery) suprarenal arteries.',
      ar: 'تروية ثلاثية غزيرة: شريان كظري علوي (من الحجابي السفلي)، أوسط (من الأبهر)، وسفلي (من الكلوي).',
    },
    venousDrainage: {
      en: 'Single central suprarenal vein: Right drains short directly into IVC; Left drains into left renal vein.',
      ar: 'وريد كظري وحيد: الأيمن يصب مباشرة في الأجوف السفلي، والأيسر يصب في الوريد الكلوي الأيسر.',
    },
    lymphaticDrainage: {
      en: 'Lateral aortic (lumbar) lymph nodes.',
      ar: 'العقد اللمفاوية القطنية المجاورة للأبهر.',
    },
    nerveSupply: {
      en: 'Preganglionic sympathetic fibers (greater/lesser splanchnic, T8–L1) directly innervate adrenal medulla chromaffin cells.',
      ar: 'ألياف ودية قبل عقدية مباشرة إلى لب الكظر لتحفيز إفراز الأدرينالين والنورأدرينالين.',
    },
    function: {
      en: 'Cortex (GFR zones): Zona glomerulosa → Aldosterone (Na⁺ reabsorption / K⁺ excretion in kidney DCT/CD); Zona fasciculata → Cortisol; Zona reticularis → Androgens. Medulla → Epinephrine & Norepinephrine.',
      ar: 'القشرة تفرز الألدوستيرون (ينظم امتصاص الصوديوم وإفراز البوتاسيوم في الكلية) والكورتيزول والأندروجينات؛ واللب يفرز الأدرينالين والنورأدرينالين.',
    },
    clinicalNote: {
      en: 'Adrenal aldosterone directly regulates the distal nephron and collecting duct via RAAS. Because of separate fascial septa, kidneys can descend in nephroptosis without pulling down the adrenal glands.',
      ar: 'هرمون الألدوستيرون الكظري هو المحرك الأساسي لحفظ الصوديوم والضغط عبر النفرون البعيد ضمن نظام الرينين-أنجيوتنسين.',
    },
    scaleComparison: {
      en: 'Each gland weighs only ~5 g — roughly the size of a thumb tip.',
      ar: 'تزن كل غدة ~٥ جرامات فقط — بحجم طرف الإبهام.',
    },
    cameraTarget: [-1.05, 2.85, 0],
    cameraPosition: [-2.2, 3.2, 3.8],
    labelPosition: [-1.15, 3.05, 0.2],
  },
  {
    id: 'abdominal_aorta',
    layer: 'vessels',
    name: {en: 'Abdominal Aorta & Iliac Arteries', ar: 'الأبهر البطني والشرايين الحرقفية'},
    latinTerm: 'Aorta abdominalis',
    shortDesc: {
      en: 'Primary retroperitoneal arterial trunk delivering ~20–25% of total cardiac output (~1.1–1.2 L/min) directly into the renal arteries.',
      ar: 'الشريان الرئيسي في البطن الذي يغذي الكليتين بنحو ٢٠–٢٥٪ من النتاج القلبي (~١.١–١.٢ لتر/دقيقة).',
    },
    location: {
      en: 'Enters abdomen through aortic hiatus at T12 slightly left of midline, descends anterior to L1–L4, and bifurcates at L4 into right and left common iliac arteries.',
      ar: 'يدخل البطن عند T12 يسار الخط الناصف وينقسم عند L4 إلى الشريانين الحرقفيين المشتركين.',
    },
    dimensions: {
      en: 'Length ~13 cm · Diameter ~1.8–2.2 cm tapering distally.',
      ar: 'الطول ~١٣ سم · القطر ~١.٨–٢.٢ سم.',
    },
    shape: {
      en: 'Thick-walled elastic/muscular conduit dividing into common iliacs, which split into internal iliac (pelvic/bladder supply) and external iliac arteries.',
      ar: 'جذع شرياني سميك الجدار يتفرع إلى الشرايين الحرقفية المشتركة ثم الظاهرة والباطنة.',
    },
    relations: {
      en: 'Lies immediately to the left of the IVC. Crossed anteriorly by the left renal vein (just below SMA origin at L1).',
      ar: 'يقع مباشرة يسار الوريد الأجوف السفلي، ويعبر أمامه الوريد الكلوي الأيسر.',
    },
    bloodSupply: {
      en: 'Vasa vasorum of the aortic wall.',
      ar: 'أوعية الأوعية (Vasa vasorum) لجدار الأبهر.',
    },
    venousDrainage: {
      en: 'Drained via aortic wall venules into lumbar veins and IVC.',
      ar: 'الأوردة القطنية والوريد الأجوف السفلي.',
    },
    lymphaticDrainage: {
      en: 'Paraaortic and preaortic lymph node chains.',
      ar: 'السلاسل اللمفاوية أمام وجانب الأبهر.',
    },
    nerveSupply: {
      en: 'Aortic autonomic plexus on its anterior surface.',
      ar: 'الضفيرة الأبهرية المستقلة.',
    },
    function: {
      en: 'Supplies high-pressure oxygenated arterial blood to the kidneys (at L1–L2), adrenals, gonads, and pelvic urinary organs (via internal iliac branches).',
      ar: 'إمداد الكليتين بالدم المؤكسد مرتفع الضغط اللازم للترشيح الكبيبي، وتغذية المثانة والحالبين.',
    },
    clinicalNote: {
      en: 'Abdominal aortic aneurysms (AAA) most commonly arise infrarenally (below the renal arteries at L2–L4). Renal artery stenosis can trigger secondary renovascular hypertension via RAAS activation.',
      ar: 'تحدث أم الدم الأبهرية البطنية غالبًا أسفل الشرايين الكلوية؛ كما يؤدي تضيق الشريان الكلوي إلى ارتفاع ضغط دم ثانوي.',
    },
    scaleComparison: {
      en: 'Lumen diameter ~2 cm — roughly the thickness of a garden hose or thumb.',
      ar: 'قطره ~٢ سم أي ما يعادل سُمك الإبهام تقريبًا.',
    },
    cameraTarget: [0.18, 1.3, 0],
    cameraPosition: [0.5, 1.5, 4.4],
    labelPosition: [0.28, 1.45, 0.3],
  },
  {
    id: 'inferior_vena_cava',
    layer: 'vessels',
    name: {en: 'Inferior Vena Cava (IVC)', ar: 'الوريد الأجوف السفلي'},
    latinTerm: 'Vena cava inferior',
    shortDesc: {
      en: 'Largest vein in the body, formed at L5 to the right of the aorta, receiving filtered venous blood from both renal veins.',
      ar: 'أكبر وريد في الجسم، يتكون عند L5 يمين الأبهر ويستقبل الدم المنقّى من الوريدين الكلويين.',
    },
    location: {
      en: 'Formed by union of right and left common iliac veins anterior to L5 (just right of midline), ascending right of the aorta to pierce the diaphragm at T8.',
      ar: 'يتشكل من التقاء الوريدين الحرقفيين المشتركين عند L5 يمين الأبهر ويصعد ليخترق الحجاب الحاجز عند T8.',
    },
    dimensions: {
      en: 'Diameter ~2.5–3 cm (wider and thinner-walled than the aorta).',
      ar: 'القطر ~٢.٥–٣ سم (أوسع وأرق جدارًا من الأبهر).',
    },
    shape: {
      en: 'Thin-walled compliant venous trunk positioned slightly anterior to the right renal artery.',
      ar: 'جذع وريدي رقيق الجدار يمر أمام الشريان الكلوي الأيمن.',
    },
    relations: {
      en: 'Receives right and left renal veins at L1–L2, right suprarenal vein, and right gonadal vein directly (whereas left gonadal & suprarenal veins drain into the left renal vein).',
      ar: 'يستقبل الوريدين الكلويين عند L1–L2، والوريد الكظري والتناسلي الأيمن مباشرة.',
    },
    bloodSupply: {
      en: 'Vasa vasorum.',
      ar: 'أوعية الأوعية الوريدية.',
    },
    venousDrainage: {
      en: 'Returns venous blood directly into the right atrium of the heart.',
      ar: 'يعيد الدم الوريدي مباشرة إلى الأذين الأيمن للقلب.',
    },
    lymphaticDrainage: {
      en: 'Paracaval and retrocaval lumbar lymph nodes.',
      ar: 'العقد اللمفاوية حول الوريد الأجوف.',
    },
    nerveSupply: {
      en: 'Sympathetic vasomotor fibers.',
      ar: 'ألياف ودية وعائية.',
    },
    function: {
      en: 'Drains filtered blood from the kidneys, lower limbs, and pelvic viscera back to the right heart.',
      ar: 'تصريف الدم الوريدي المنقّى من الكليتين والحوض والأطراف السفلية إلى القلب.',
    },
    clinicalNote: {
      en: 'Because the left gonadal vein drains perpendicularly into the left renal vein (instead of obliquely into the IVC), left-sided varicocele is much more common; a left renal cell carcinoma can also cause sudden left varicocele by invading the renal vein.',
      ar: 'صب الوريد الخصوي الأيسر عموديًا في الوريد الكلوي الأيسر يجعل دوالي الخصية اليسرى أكثر شيوعًا، وقد يمتد ورم الكلية عبر الوريد الكلوي إلى الأجوف السفلي.',
    },
    scaleComparison: {
      en: 'Wider than the aorta (~2.5–3 cm across).',
      ar: 'أوسع من الأبهر بقطر ~٢.٥–٣ سم.',
    },
    cameraTarget: [-0.22, 1.3, 0],
    cameraPosition: [-0.5, 1.5, 4.4],
    labelPosition: [-0.32, 1.45, 0.3],
  },
  {
    id: 'renal_vessels',
    layer: 'vessels',
    name: {en: 'Renal Arteries & Veins', ar: 'الشرايين والأوردة الكلوية'},
    latinTerm: 'Arteriae et Venae renales',
    shortDesc: {
      en: 'High-flow pedicles entering each renal hilum: Renal Vein sits anteriorly, Renal Artery in the middle, and Renal Pelvis posteriorly (V-A-P).',
      ar: 'الحزمة الوعائية في السُرة الكلوية بترتيب ثابت من الأمام للخلف: الوريد الكلوي، ثم الشريان الكلوي، ثم حوض الكلية (V-A-P).',
    },
    location: {
      en: 'Branching laterally from abdominal aorta / IVC at L1–L2 toward each renal hilum.',
      ar: 'تتفرع جانبيًا من الأبهر والأجوف السفلي عند L1–L2 نحو سُرة كل كلية.',
    },
    dimensions: {
      en: 'Renal arteries ~5–6 mm diameter; Left renal vein ~7.5 cm vs Right ~2.5 cm.',
      ar: 'قطر الشريان الكلوي ~٥–٦ مم؛ طول الوريد الكلوي الأيسر ~٧.٥ سم مقابل ~٢.٥ سم للأيمن.',
    },
    shape: {
      en: 'Paired branching vascular trees subdividing inside the sinus into 5 segmental arteries (end-arteries with no collateral anastomosis).',
      ar: 'أوعية متفرعة تنقسم داخل الجيب الكلوي إلى ٥ شرايين قطعية انتهائية.',
    },
    relations: {
      en: 'Right renal artery passes behind IVC; left renal vein passes in front of aorta and behind SMA.',
      ar: 'يمر الشريان الكلوي الأيمن خلف الأجوف السفلي، ويعبر الوريد الكلوي الأيسر أمام الأبهر.',
    },
    bloodSupply: {
      en: 'Direct lateral branches of abdominal aorta.',
      ar: 'فروع جانبية مباشرة من الأبهر البطني.',
    },
    venousDrainage: {
      en: 'Direct tributaries to IVC.',
      ar: 'روافد مباشرة للوريد الأجوف السفلي.',
    },
    lymphaticDrainage: {
      en: 'Paraaortic/paracaval nodes.',
      ar: 'العقد المجاورة للأبهر والأجوف.',
    },
    nerveSupply: {
      en: 'Renal autonomic plexus spirals along the renal arteries.',
      ar: 'تلتف الضفيرة الكلوية حول الشرايين الكلوية.',
    },
    function: {
      en: 'Delivers ~1.1–1.2 L/min of blood (~22% of cardiac output) for continuous glomerular filtration.',
      ar: 'ضخ ~١.١–١.٢ لتر/دقيقة من الدم (نحو ٢٢٪ من النتاج القلبي) للترشيح المستمر.',
    },
    clinicalNote: {
      en: 'Segmental renal arteries are true end-arteries; occlusion of one segmental branch produces a sharp, wedge-shaped renal infarction.',
      ar: 'الشرايين القطعية الكلوية شرايين انتهائية، وانسداد أي منها يسبب احتشاءً كلويًا وتديًا واضح الحدود.',
    },
    scaleComparison: {
      en: 'Renal arteries (~5 mm) carry a huge ~600 mL/min each despite their modest width.',
      ar: 'ينقل كل شريان كلوي (~٥ مم) نحو ٦٠٠ مل من الدم كل دقيقة.',
    },
    cameraTarget: [0, 2.0, 0.1],
    cameraPosition: [0, 2.2, 3.6],
    labelPosition: [0.65, 2.15, 0.2],
  },
  {
    id: 'skeleton_landmarks',
    layer: 'skeleton',
    name: {en: 'Lumbar Spine, 12th Ribs & Pelvis', ar: 'العمود الفقري القطني والضلع ١٢ والحوض'},
    latinTerm: 'Columna vertebralis, Costa XII et Pelvis',
    shortDesc: {
      en: 'Bony landmarks protecting the kidneys posteriorly (11th/12th ribs & T12–L3 vertebrae) and housing the bladder and ureters inferiorly (true pelvis).',
      ar: 'المعالم العظمية الحامية للكليتين خلفيًا (الضلعان ١١ و١٢ والفقرات T12–L3) والحاوية للمثانة والحالبين أسفل الحوض.',
    },
    location: {
      en: 'Posterior midline (T11–L5 + sacrum), costovertebral angle (12th rib & erector spinae), and pelvic girdle surrounding the true pelvis.',
      ar: 'الخط الناصف الخلفي (T11–L5 والعجز)، الزاوية الضلعية الفقرية، وعظام الحوض المحيطة بالمثانة.',
    },
    dimensions: {
      en: 'Kidney spans ~3.5 vertebral bodies (T12–L3); pelvic inlet ~11 cm AP × 13 cm transverse.',
      ar: 'تمتد الكلية بارتفاع ~٣.٥ فقرات قطنية (T12–L3).',
    },
    shape: {
      en: 'Articulated vertebral bodies with intervertebral discs, slender floating 11th/12th ribs, and bowl-like iliac/ischial/pubic pelvic ring.',
      ar: 'فقرات قطنية مع أقراص غضروفية، ضلعان سائبان، وحلقة الحوض العظمية.',
    },
    relations: {
      en: '12th rib crosses the upper pole of the right kidney and mid-upper portion of the left kidney (11th rib also relates to left kidney). Pubic symphysis lies directly anterior to the bladder neck.',
      ar: 'يعبر الضلع ١٢ خلف القطب العلوي للكلية اليمنى وجزء أكبر من اليسرى؛ ويقع الارتفاق العاني أمام المثانة مباشرة.',
    },
    bloodSupply: {
      en: 'Lumbar, iliolumbar, and obturator arteries.',
      ar: 'الشرايين القطنية والحرقفية القطنية.',
    },
    venousDrainage: {
      en: 'Lumbar veins and internal vertebral venous plexus.',
      ar: 'الأوردة القطنية والضفيرة الوريدية الفقرية.',
    },
    lymphaticDrainage: {
      en: 'Lumbar and iliac lymph nodes.',
      ar: 'العقد القطنية والحرقفية.',
    },
    nerveSupply: {
      en: 'Periosteal branches of lumbar spinal nerves.',
      ar: 'فروع الأعصاب الشوكية القطنية.',
    },
    function: {
      en: 'Posterior protection of kidneys and mechanical enclosure/support of pelvic urinary organs.',
      ar: 'حماية الكليتين من الإصابات الخلفية وتوفير الحماية والدعم الهيكلي للمثانة.',
    },
    clinicalNote: {
      en: 'Costovertebral angle (CVA) tenderness (Murphy’s kidney punch sign) elicited over the 12th rib and lateral erector spinae indicates acute pyelonephritis or renal capsule distension.',
      ar: 'الألم عند الطرق اللطيف على الزاوية الضلعية الفقرية (أسفل الضلع ١٢) يعد علامة سريرية مهمة لالتهاب الحويضة والكلية.',
    },
    scaleComparison: {
      en: 'The transpyloric plane at L1 intersects both renal hila (~5 cm from midline).',
      ar: 'يمر المستوى عبر البواب عند الفقرة L1 بسُرتَي الكليتين (~٥ سم عن الخط الناصف).',
    },
    cameraTarget: [0, 0.5, -0.4],
    cameraPosition: [2.8, 1.2, -5.2],
    labelPosition: [0, 1.2, -0.6],
  },
  {
    id: 'muscles_landmarks',
    layer: 'muscles',
    name: {en: 'Psoas Major, Quadratus Lumborum & Diaphragm', ar: 'العضلة القطنية الكبرى والمربعة والحجاب الحاجز'},
    latinTerm: 'M. psoas major, M. quadratus lumborum et Diaphragma',
    shortDesc: {
      en: 'Muscular posterior bed of the kidneys and ureters; diaphragmatic dome moves the kidneys ~2–3 cm downward during deep inspiration.',
      ar: 'الفراش العضلي الخلفي للكليتين والحالبين؛ وتتحرك الكليتان ٢–٣ سم للأسفل مع حركة الحجاب الحاجز عند الشهيق.',
    },
    location: {
      en: 'Diaphragm arches superiorly over both kidneys; psoas major borders the medial posterior kidneys and underlies both ureters; quadratus lumborum lies laterally behind the kidneys.',
      ar: 'الحجاب الحاجز يعلو الكليتين، والقطنية الكبرى تسند الحالبين، والمربعة القطنية تقع خلف الكلية وحشيًا.',
    },
    dimensions: {
      en: 'Kidney respiratory excursion ~2–3 cm vertically.',
      ar: 'مدى حركة الكلية مع التنفس ~٢–٣ سم عموديًا.',
    },
    shape: {
      en: 'Domed musculotendinous diaphragm and fusiform/quadrilateral posterior abdominal wall muscles.',
      ar: 'قبة الحجاب الحاجز وعضلات الجدار البطني الخلفي.',
    },
    relations: {
      en: 'Subcostal (T12), iliohypogastric (L1), and ilioinguinal (L1) nerves run anteriorly over quadratus lumborum behind the kidneys.',
      ar: 'تمر أعصاب الضفيرة القطنية بين الكلية والعضلة المربعة القطنية.',
    },
    bloodSupply: {
      en: 'Phrenic, lumbar, and iliolumbar arteries.',
      ar: 'الشرايين الحجابية والقطنية.',
    },
    venousDrainage: {
      en: 'Phrenic and lumbar veins → IVC.',
      ar: 'الأوردة الحجابية والقطنية.',
    },
    lymphaticDrainage: {
      en: 'Lumbar and diaphragmatic nodes.',
      ar: 'العقد القطنية والحجابية.',
    },
    nerveSupply: {
      en: 'Phrenic nerve (C3–C5) for diaphragm; L1–L3 anterior rami for psoas; T12–L4 for quadratus lumborum.',
      ar: 'العصب الحجابي (C3–C5) للحجاب الحاجز، وفروع L1–L4 لعضلات القطن.',
    },
    function: {
      en: 'Respiration, hip/trunk flexion, and dynamic muscular cushion protecting the retroperitoneal urinary tract.',
      ar: 'التنفس وتثبيت الجذع وتوفير وسادة عضلية حامية للجهاز البولي.',
    },
    clinicalNote: {
      en: 'A psoas abscess or retroperitoneal hematoma can irritate the psoas major and compress the adjacent ureter, producing painful hip flexion (psoas sign) and flank pain.',
      ar: 'خراج العضلة القطنية الكبرى قد يهيّج الحالب المجاور ويسبب ألمًا عند بسط الورك.',
    },
    scaleComparison: {
      en: 'On KUB X-ray, crisp "psoas shadows" indicate normal retroperitoneal fat.',
      ar: 'ظهور حدود العضلة القطنية الكبرى بوضوح في أشعة البطن (KUB) يدل على سلامة الحيز خلف الصفاق.',
    },
    cameraTarget: [0, 1.4, -0.2],
    cameraPosition: [3.2, 1.5, 4.5],
    labelPosition: [-1.15, 0.85, -0.35],
  },
  {
    id: 'surrounding_organs',
    layer: 'surrounding',
    name: {en: 'Surrounding Visceral Context (Liver, Spleen, Duodenum, Colon)', ar: 'الأعضاء المجاورة (الكبد والطحال والاثني عشر والقولون)'},
    latinTerm: 'Viscera abdominalia vicina',
    shortDesc: {
      en: 'Translucent anatomical neighbors explaining kidney asymmetry and retroperitoneal relations (liver pushes right kidney lower; duodenum & colon cross anteriorly).',
      ar: 'الأعضاء المجاورة الشفافة التي تفسر عدم تماثل ارتفاع الكليتين وعلاقتهما التشريحية (الكبد يدفع الكلية اليمنى للأسفل).',
    },
    location: {
      en: 'Right upper quadrant (liver), left upper quadrant (spleen, pancreas tail), midline C-loop (duodenum), and bilateral colic flexures.',
      ar: 'الربع العلوي الأيمن (الكبد)، والأيسر (الطحال والبنكرياس)، والاثني عشر والقولون الصاعد والنازل.',
    },
    dimensions: {
      en: 'Liver ~1.5 kg pushes the right kidney ~1.5 cm lower than the left.',
      ar: 'الكبد (~١.٥ كجم) يدفع الكلية اليمنى ~١.٥ سم أسفل من اليسرى.',
    },
    shape: {
      en: 'Ghosted visceral silhouettes enabling clear visualization of underlying retroperitoneal urinary structures.',
      ar: 'نماذج شبه شفافة تتيح رؤية الأعضاء البولية الواقعة خلف الصفاق بوضوح.',
    },
    relations: {
      en: 'Hepatorenal recess (Morison’s pouch) lies between liver and right kidney; 2nd part of duodenum overlaps right renal hilum.',
      ar: 'يقع جيب موريسون بين الكبد والكلية اليمنى، ويجاور الجزء الثاني من الاثني عشر السرة اليمنى.',
    },
    bloodSupply: {
      en: 'Celiac trunk, superior mesenteric, and inferior mesenteric arteries.',
      ar: 'الجذع الزلاقي والشريانان المساريقيان العلوي والسفلي.',
    },
    venousDrainage: {
      en: 'Hepatic portal venous system and hepatic veins.',
      ar: 'الجهاز الوريدي البابي الكبدي.',
    },
    lymphaticDrainage: {
      en: 'Celiac and mesenteric lymph nodes.',
      ar: 'العقد الزلاقية والمساريقية.',
    },
    nerveSupply: {
      en: 'Celiac and mesenteric autonomic plexuses.',
      ar: 'الضفائر الزلاقية والمساريقية.',
    },
    function: {
      en: 'Digestive and metabolic context; essential landmarks during percutaneous nephrolithotomy (PCNL) and abdominal ultrasound.',
      ar: 'سياق تشريحي أساسي عند الفحص بالموجات فوق الصوتية والتدخلات الكلوية عبر الجلد.',
    },
    clinicalNote: {
      en: 'Morison’s pouch (hepatorenal recess) is the lowest dependent recess in the supine abdomen where free fluid or blood accumulates first (assessed in FAST ultrasound).',
      ar: 'جيب موريسون بين الكبد والكلية اليمنى هو أخفض نقطة لتجمع السوائل أو النزف في البطن عند الاستلقاء.',
    },
    scaleComparison: {
      en: 'Toggle Surrounding Organs opacity in the Layers panel to inspect retroperitoneal overlap.',
      ar: 'تحكم بشفافية طبقة الأعضاء المجاورة من قائمة الطبقات لمراقبة التداخل خلف الصفاق.',
    },
    cameraTarget: [0, 2.2, 0.2],
    cameraPosition: [2.8, 2.5, 5.2],
    labelPosition: [-1.45, 3.25, 0.7],
  },
  {
    id: 'autonomic_nerves',
    layer: 'nerves',
    name: {en: 'Renal, Hypogastric & Pelvic Splanchnic Nerves', ar: 'الأعصاب الكلوية والخثلية والحوضية'},
    latinTerm: 'Plexus renalis, hypogastricus et Nn. splanchnici pelvici',
    shortDesc: {
      en: 'Autonomic and somatic pathways governing renal blood flow, ureteric pain referral (T10–L2), bladder storage (sympathetic), and voiding (S2–S4 parasympathetic).',
      ar: 'المسارات العصبية المسؤولة عن تنظيم تروية الكلية والألم الكلوي وتخزين البول وتفريغه عبر العصب الحوضي والفرجي.',
    },
    location: {
      en: 'Paravertebral sympathetic chains, renal plexus around renal arteries, superior/inferior hypogastric plexuses, and S2–S4 sacral roots.',
      ar: 'السلاسل الودية المجاورة للفقرات والضفيرة الكلوية والخثلية وجذور S2–S4 العجزية.',
    },
    dimensions: {
      en: 'Spans T10–L2 (sympathetic storage & visceral pain) to S2–S4 (parasympathetic voiding & pudendal somatic sphincter).',
      ar: 'يمتد من الصدرية العاشرة والقطنية (T10–L2) إلى العجزية (S2–S4).',
    },
    shape: {
      en: 'Branching autonomic nerve trunks and fine plexuses accompanying blood vessels.',
      ar: 'ضفائر وألياف عصبية متفرعة ترافق الأوعية الدموية.',
    },
    relations: {
      en: 'Iliohypogastric & ilioinguinal nerves run behind the kidneys on quadratus lumborum; pelvic splanchnics enter inferior hypogastric plexus lateral to bladder.',
      ar: 'الأعصاب الحرقفية الخثلية والأربية تمر خلف الكليتين، والأعصاب الحشوية الحوضية تتجه للمثانة.',
    },
    bloodSupply: {
      en: 'Vasa nervorum from segmental lumbar and pelvic arteries.',
      ar: 'أوعية الأعصاب من الشرايين القطنية والحوضية.',
    },
    venousDrainage: {
      en: 'Segmental lumbar and pelvic veins.',
      ar: 'الأوردة القطنية والحوضية.',
    },
    lymphaticDrainage: {
      en: 'Paravertebral and sacral lymph nodes.',
      ar: 'العقد اللمفاوية حول الفقرات.',
    },
    nerveSupply: {
      en: 'Dual autonomic control + S2–S4 pudendal nerve for voluntary continence.',
      ar: 'تحكم مزدوج ودي ولاودي مع العصب الفرجي الإرادي.',
    },
    function: {
      en: 'Coordinates the micturition reflex via the Pontine Micturition Center and transmits renal colic pain along T11–L2 ("loin to groin").',
      ar: 'ينسق منعكس التبول عبر المركز الجسري وينقل ألم المغص الكلوي من الخاصرة إلى الأربية.',
    },
    clinicalNote: {
      en: 'Spinal cord injury above S2 causes an upper motor neuron (spastic/reflex) neurogenic bladder, whereas injury to S2–S4 causes a lower motor neuron (flaccid, overflow) bladder.',
      ar: 'إصابة النخاع فوق S2 تسبب مثانة عصبية تشنجية، بينما إصابة مركز S2–S4 تسبب مثانة مرتخية مصحوبة بسلس فيضي.',
    },
    scaleComparison: {
      en: 'Connects thoracolumbar (T10–L2) and sacral (S2–S4) segments across the retroperitoneum.',
      ar: 'يربط شدفات النخاع الصدرية القطنية بالعجزية عبر الحيز خلف الصفاق.',
    },
    cameraTarget: [0, 0.2, -0.15],
    cameraPosition: [2.2, 0.8, 4.4],
    labelPosition: [-0.55, 1.55, -0.25],
  },
];

export const ANATOMY_MAP: Record<string, AnatomyStructure> = Object.fromEntries(
  ANATOMY_STRUCTURES.map((s) => [s.id, s]),
);
