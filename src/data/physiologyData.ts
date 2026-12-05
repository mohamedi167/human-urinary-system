import {BiText, NephronSegmentInfo} from '../types/anatomy';

export const NEPHRON_SEGMENTS: NephronSegmentInfo[] = [
  {
    id: 'corpuscle',
    name: {en: 'Renal Corpuscle (Glomerulus & Bowman’s Capsule)', ar: 'الجسيم الكلوي (الكُبيبة ومحفظة بومان)'},
    latinTerm: 'Corpusculum renale',
    role: {
      en: 'High-pressure ultrafiltration (~55–60 mmHg capillary hydrostatic pressure) across 3 barriers: fenestrated endothelium, negatively charged glomerular basement membrane (GBM), and podocyte filtration slits (slit diaphragms).',
      ar: 'ترشيح فائق عالي الضغط (~٥٥–٦٠ مم زئبق) عبر ٣ حواجز: البطانية المثقبة، الغشاء القاعدي سالب الشحنة، وشقوق الترشيح بين أقدام الخلايا القدمية.',
    },
    transport: {
      en: 'Filtration of water, electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻), glucose, amino acids, urea, and creatinine; blocks plasma proteins (albumin) and blood cells.',
      ar: 'ترشيح الماء والأيونات والجلوكوز والأحماض الأمينية واليوريا والكرياتينين مع حجز البروتينات (الألبومين) وخلايا الدم.',
    },
    osmolality: '300 mOsm/kg (Isosmotic)',
    color: '#e11d48',
  },
  {
    id: 'pct',
    name: {en: 'Proximal Convoluted Tubule (PCT)', ar: 'الأنبوب الملتوي القريب'},
    latinTerm: 'Tubulus contortus proximalis',
    role: {
      en: 'Workhorse of reabsorption: brush-border microvilli and abundant mitochondria reabsorb ~65–70% of filtered water and Na⁺, 100% of glucose & amino acids (SGLT2/SGLT1), and ~85% of HCO₃⁻.',
      ar: 'المحور الرئيسي لإعادة الامتصاص: خملات دقيقة وميتوكوندريا وفيرة تعيد امتصاص ٦٥–٧٠٪ من الماء والصوديوم و١٠٠٪ من الجلوكوز والأحماض الأمينية و٨٥٪ من البيكربونات.',
    },
    transport: {
      en: 'Obligatory isosmotic reabsorption (Na⁺/glucose symport, Na⁺/H⁺ antiporter) + active secretion of H⁺, NH₄⁺, organic acids/bases, and drugs (e.g. penicillin, furosemide).',
      ar: 'إعادة امتصاص متساوي الأسموزية + إفراز نشط لأيونات الهيدروجين والأمونيوم والأحماض العضوية والأدوية.',
    },
    osmolality: '300 mOsm/kg (Isosmotic)',
    color: '#d97706',
  },
  {
    id: 'henle_desc',
    name: {en: 'Loop of Henle — Descending Limb', ar: 'عروة هنلي — الفرع النازل'},
    latinTerm: 'Ansa nephroni (pars descendens)',
    role: {
      en: 'Thin squamous epithelium freely permeable to water via Aquaporin-1 channels, but nearly impermeable to NaCl.',
      ar: 'ظهارة رقيقة منفذة للماء بحرية عبر قنوات الأكوابورين-١، وشبه غير منفذة للأملاح.',
    },
    transport: {
      en: 'Passive water exit into the hyperosmotic renal medulla, progressively concentrating tubular fluid up to 1200 mOsm/kg at the hairpin bend.',
      ar: 'خروج سلبي للماء نحو اللب عالي الأسموزية، مما يرفع تركيز الرشيحة تدريجيًا حتى ١٢٠٠ ملي أسمول/كجم عند قمة العروة.',
    },
    osmolality: '300 → 1200 mOsm/kg',
    color: '#0ea5e9',
  },
  {
    id: 'henle_asc',
    name: {en: 'Loop of Henle — Ascending Limb (Thin & Thick)', ar: 'عروة هنلي — الفرع الصاعد (الرقيق والسميك)'},
    latinTerm: 'Ansa nephroni (pars ascendens)',
    role: {
      en: 'Impermeable to water! Thick ascending limb (TAL) actively pumps Na⁺, K⁺, and 2Cl⁻ via the NKCC2 cotransporter ("diluting segment") to drive the counter-current multiplier.',
      ar: 'غير منفذ للماء! يضخ الفرع الصاعد السميك Na⁺ وK⁺ و2Cl⁻ بنشاط عبر ناقل NKCC2 لتوليد التدرج الأسموزي اللبي وتخفيف البول.',
    },
    transport: {
      en: 'Active Na⁺/K⁺/2Cl⁻ reabsorption (blocked by loop diuretics like furosemide) + paracellular Ca²⁺ and Mg²⁺ reabsorption.',
      ar: 'إعادة امتصاص نشط للأيونات (يثبطه مدر العروة الفوروسيميد) مع امتصاص الكالسيوم والمغنيسيوم.',
    },
    osmolality: '1200 → 100 mOsm/kg (Hypoosmotic)',
    color: '#2563eb',
  },
  {
    id: 'jga',
    name: {en: 'Juxtaglomerular Apparatus (JGA)', ar: 'الجهاز المجاور للكُبيبة'},
    latinTerm: 'Apparatus juxtaglomerularis',
    role: {
      en: 'Specialized feedback sensor where the thick ascending limb touches its parent afferent arteriole: Macula Densa senses tubular NaCl delivery; Juxtaglomerular (granular) cells secrete Renin; Extraglomerular mesangial cells relay signals.',
      ar: 'مستشعر تنظيم ضغط الدم ومعدل الترشيح: البقعة الكثيفة تقيس تركيز NaCl، والخلايا المجاورة للكُبيبة تفرز الرينين، والخلايا المسراقية تنقل الإشارة.',
    },
    transport: {
      en: 'Tubuloglomerular feedback (autoregulation of GFR) and activation of RAAS when BP/NaCl drops.',
      ar: 'التنظيم الذاتي لمعدل الترشيح الكبيبي (TGF) وتفعيل نظام الرينين-أنجيوتنسين-ألدوستيرون عند هبوط الضغط.',
    },
    osmolality: '~100–150 mOsm/kg',
    color: '#10b981',
  },
  {
    id: 'dct',
    name: {en: 'Distal Convoluted Tubule (DCT)', ar: 'الأنبوب الملتوي البعيد'},
    latinTerm: 'Tubulus contortus distalis',
    role: {
      en: 'Water-impermeable fine-tuning segment: reabsorbs ~5% of NaCl via NCC cotransporter (target of thiazide diuretics) and performs PTH-regulated Ca²⁺ reabsorption.',
      ar: 'قطعة الضبط الدقيق غير المنفذة للماء: تعيد امتصاص ~٥٪ من NaCl عبر ناقل NCC وتمتص الكالسيوم بتحفيز هرمون الجار درقية.',
    },
    transport: {
      en: 'Active Na⁺/Cl⁻ cotransport + PTH-stimulated Ca²⁺ uptake.',
      ar: 'نقل نشط للصوديوم والكلوريد وامتصاص الكالسيوم المنظم.',
    },
    osmolality: '100 → 80 mOsm/kg',
    color: '#8b5cf6',
  },
  {
    id: 'collecting_duct',
    name: {en: 'Collecting Duct (Principal & Intercalated Cells)', ar: 'القناة الجامعة (الخلايا الرئيسية والمقحمة)'},
    latinTerm: 'Tubulus renalis colligens',
    role: {
      en: 'Final hormonal regulation of urine volume, Na⁺/K⁺, and acid–base balance. Principal cells respond to Aldosterone (ENaC Na⁺ uptake & K⁺ secretion) and ADH (inserts Aquaporin-2 water channels). Intercalated cells secrete H⁺ or HCO₃⁻.',
      ar: 'الضبط الهرموني النهائي لحجم وتركيز البول: تستجيب الخلايا الرئيسية للألدوستيرون (حفظ Na⁺ وإفراز K⁺) والهرمون المضاد لإدرار البول ADH (فتح قنوات الماء AQP2)، وتضبط الخلايا المقحمة الحموضة.',
    },
    transport: {
      en: 'Variable water reabsorption (50 mOsm/kg without ADH up to 1200 mOsm/kg with high ADH), urea recycling, and final pH adjustment.',
      ar: 'امتصاص متغير للماء (من ٥٠ إلى ١٢٠٠ ملي أسمول/كجم حسب ADH) وإعادة تدوير اليوريا وضبط الحموضة النهائية.',
    },
    osmolality: '50–1200 mOsm/kg (ADH-dependent)',
    color: '#14b8a6',
  },
];

export interface SoluteInfo {
  id: string;
  symbol: string;
  name: BiText;
  color: string;
  fate: BiText;
}

export const SOLUTE_PARTICLES: SoluteInfo[] = [
  {
    id: 'water',
    symbol: 'H₂O',
    name: {en: 'Water', ar: 'الماء'},
    color: '#38bdf8',
    fate: {
      en: '99% reabsorbed: ~65% PCT, ~15% descending Henle, up to ~19% collecting duct (controlled by ADH).',
      ar: 'يُعاد امتصاص ٩٩٪: ٦٥٪ في القريب، ١٥٪ في النازل، وحتى ١٩٪ في الجامعة بتنظيم ADH.',
    },
  },
  {
    id: 'sodium',
    symbol: 'Na⁺',
    name: {en: 'Sodium', ar: 'الصوديوم'},
    color: '#facc15',
    fate: {
      en: '99.4% reabsorbed: 65% PCT, 25% thick ascending Henle (NKCC2), 5% DCT, 3–4% collecting duct (Aldosterone).',
      ar: 'يُعاد امتصاص ٩٩.٤٪: ٦٥٪ في القريب، ٢٥٪ في الصاعد السميك، ٥٪ في البعيد، و٣–٤٪ في الجامعة بالألدوستيرون.',
    },
  },
  {
    id: 'glucose',
    symbol: 'Glc',
    name: {en: 'Glucose & Amino Acids', ar: 'الجلوكوز والأحماض الأمينية'},
    color: '#4ade80',
    fate: {
      en: '100% reabsorbed in the PCT via Na⁺-coupled cotransporters (renal threshold ~180 mg/dL).',
      ar: 'يُعاد امتصاص ١٠٠٪ في الأنبوب القريب (تتجاوز العتبة الكلوية عند ~١٨٠ مجم/ديسيلتر).',
    },
  },
  {
    id: 'urea',
    symbol: 'Urea',
    name: {en: 'Urea', ar: 'اليوريا'},
    color: '#fb923c',
    fate: {
      en: 'Filtered freely; ~50% reabsorbed in PCT and inner medullary collecting duct (urea recycling boosts medullary osmolality); ~50% excreted.',
      ar: 'تُرشح بحرية؛ يُعاد تدوير ~٥٠٪ لتعزيز أسموزية اللب ويُطرح ~٥٠٪ في البول.',
    },
  },
  {
    id: 'creatinine',
    symbol: 'Cr',
    name: {en: 'Creatinine', ar: 'الكرياتينين'},
    color: '#c084fc',
    fate: {
      en: 'Freely filtered + ~10% actively secreted in PCT; NOT reabsorbed — gold-standard endogenous marker for estimating GFR.',
      ar: 'يُرشح بحرية ويُفرز بنحو ١٠٪ ولا يُعاد امتصاصه — المؤشر المخبري الأساسي لتقدير معدل الترشيح GFR.',
    },
  },
  {
    id: 'hk',
    symbol: 'H⁺/K⁺',
    name: {en: 'H⁺ & K⁺ Ions', ar: 'أيونات الهيدروجين والبوتاسيوم'},
    color: '#f43f5e',
    fate: {
      en: 'K⁺ is reabsorbed in PCT/Henle and secreted in collecting duct under Aldosterone; H⁺ is secreted in PCT and intercalated cells for pH balance.',
      ar: 'يُفرز البوتاسيوم في القناة الجامعة بتحفيز الألدوستيرون، ويُفرز الهيدروجين لضبط توازن الحموضة والقلوية.',
    },
  },
];

/**
 * Computes realistic nephron physiology outputs from user slider controls.
 * @param mapMmHg Mean Arterial Pressure (60–160 mmHg; normal ~95)
 * @param hydration Hydration level (0–100%; normal ~60%)
 * @param adhLevel ADH (Vasopressin) level (0–100%; normal ~50%)
 */
export function computeRenalSimulation(mapMmHg: number, hydration: number, adhLevel: number) {
  // Autoregulation holds GFR steady between MAP 80–160 mmHg (~120 mL/min)
  let gfr = 120;
  if (mapMmHg < 80) {
    gfr = Math.max(15, 120 * ((mapMmHg - 45) / 35));
  } else if (mapMmHg > 155) {
    gfr = 120 + (mapMmHg - 155) * 0.45;
  } else {
    gfr = 118 + (mapMmHg - 80) * 0.08;
  }
  // Dehydration lowers renal plasma flow modestly
  const hydrationFactor = 0.85 + (hydration / 100) * 0.2;
  gfr = Math.round(Math.max(15, Math.min(155, gfr * hydrationFactor)));

  // Effective ADH drive combines user ADH slider + inverse hydration modulation
  const effectiveAdh = Math.min(100, Math.max(0, adhLevel * 0.8 + (100 - hydration) * 0.2));

  // Urine osmolality ranges from ~65 mOsm/kg (water diuresis) to ~1200 mOsm/kg (antidiuresis)
  const osmolality = Math.round(65 + Math.pow(effectiveAdh / 100, 1.15) * 1135);

  // Daily urine output (L/day): normal ~1.5 L/day; diabetes insipidus / overhydration up to ~12 L/day; oliguria <0.4 L/day
  const filteredLitersPerDay = (gfr * 1440) / 1000;
  const obligatoryOsmolesPerDay = 650; // mOsm/day solute excretion
  let urineOutputL = obligatoryOsmolesPerDay / osmolality;
  if (gfr < 50) {
    urineOutputL *= gfr / 55;
  }
  urineOutputL = Number(Math.max(0.25, Math.min(12.0, urineOutputL * (filteredLitersPerDay / 173))).toFixed(2));

  const specificGravity = Number((1.001 + (osmolality / 1200) * 0.032).toFixed(3));

  const autoregStatus: BiText =
    mapMmHg < 80
      ? {en: 'Below Autoregulatory Range (Hypoperfusion Risk)', ar: 'أقل من نطاق التنظيم الذاتي (خطر نقص التروية)'}
      : mapMmHg > 155
      ? {en: 'Above Autoregulatory Range (Glomerular Hyperfiltration)', ar: 'أعلى من نطاق التنظيم الذاتي (فرط ضغط كُبيبي)'}
      : {en: 'Normal Myogenic & TGF Autoregulation Active', ar: 'التنظيم الذاتي الطبيعي (العضلي وTGF) نشط'};

  return {
    gfr,
    osmolality,
    urineOutputL,
    specificGravity,
    effectiveAdh: Math.round(effectiveAdh),
    autoregStatus,
  };
}

export const MICTURITION_STAGES = [
  {
    percent: 15,
    volume: '75–150 mL',
    phase: {en: '01. Passive Filling Phase (Storage)', ar: '٠١. مرحلة الامتلاء السلبي (التخزين)'},
    summary: {
      en: 'Sympathetic fibers (T11–L2) via hypogastric nerves relax the detrusor (β3 receptors) and contract the internal urethral sphincter (α1 receptors). Pudendal nerve (S2–S4) maintains tonic contraction of the external urethral sphincter. Bladder pressure stays low (<10 cmH₂O).',
      ar: 'تُرخي الألياف الودية (T11–L2) العضلة الدافعة وتقبض المصرة الداخلية، بينما يحافظ العصب الفرجي (S2–S4) على انقباض المصرة الخارجية مع بقاء الضغط المثاني منخفضًا.',
    },
    sympathetic: {en: 'Active (Storage)', ar: 'نشط (تخزين)'},
    parasympathetic: {en: 'Inhibited', ar: 'مثبط'},
    pudendal: {en: 'Tonic Contraction', ar: 'انقباض مستمر'},
  },
  {
    percent: 55,
    volume: '200–350 mL',
    phase: {en: '02. First Urge & Spinal Reflex Activation', ar: '٠٢. بداية الرغبة وتنشيط المنعكس الشوكي'},
    summary: {
      en: 'Stretch receptors in the detrusor wall fire pelvic visceral afferents (S2–S4) to the spinal cord and Pontine Micturition Center (PMC). The cerebral cortex (frontal lobe) consciously inhibits the PMC and keeps the external sphincter closed until a socially appropriate time.',
      ar: 'تُرسل مستقبلات التمدد إشارات عبر S2–S4 إلى الحبل الشوكي والمركز الجسري للتبول؛ وتثبط القشرة المخية التفريغ إراديًا بإبقاء المصرة الخارجية منغلقة.',
    },
    sympathetic: {en: 'Decreasing', ar: 'يتناقص'},
    parasympathetic: {en: 'Primed', ar: 'مستعد'},
    pudendal: {en: 'Voluntary Hold', ar: 'إمساك إرادي'},
  },
  {
    percent: 90,
    volume: '400–500 mL',
    phase: {en: '03. Coordinated Voiding (Micturition)', ar: '٠٣. مرحلة التفريغ المنسق (التبول)'},
    summary: {
      en: 'Cortical inhibition is released. The Pontine Micturition Center activates parasympathetic pelvic splanchnic nerves (S2–S4) to contract the detrusor muscle (M3 receptors) and relaxes the internal sphincter, while inhibiting the pudendal nerve to open the external urethral sphincter.',
      ar: 'يزول التثبيط القشري وينشّط المركز الجسري الأعصاب اللاودية (S2–S4) فتتقبض العضلة الدافعة وتسترخي المصرتان الداخلية والخارجية لتفريغ المثانة بالكامل.',
    },
    sympathetic: {en: 'Inhibited', ar: 'مثبط'},
    parasympathetic: {en: 'Maximal Contraction', ar: 'انقباض أقصى'},
    pudendal: {en: 'Relaxed (Open)', ar: 'مرتخٍ (مفتوح)'},
  },
];

export const HORMONAL_REGULATORS = [
  {
    id: 'raas',
    name: {en: 'RAAS (Renin–Angiotensin–Aldosterone)', ar: 'نظام الرينين–أنجيوتنسين–ألدوستيرون'},
    trigger: {en: 'Low BP, low NaCl at Macula Densa, β1 sympathetic drive', ar: 'هبوط الضغط أو الصوديوم أو التنبيه الودي'},
    action: {
      en: 'JG cells release Renin → Angiotensinogen → Ang I → (ACE in lungs) → Ang II. Ang II constricts efferent arterioles (preserving GFR), stimulates thirst/ADH, and triggers adrenal Aldosterone.',
      ar: 'يُفرز الرينين ← يتكوّن الأنجيوتنسين ٢ الذي يضيق الشُرين الصادر ويحفز العطش وإفراز الألدوستيرون من قشرة الكظر.',
    },
  },
  {
    id: 'adh',
    name: {en: 'ADH / Vasopressin (Posterior Pituitary)', ar: 'الهرمون المضاد لإدرار البول (ADH)'},
    trigger: {en: 'High plasma osmolality (>285 mOsm/kg) or hypovolemia', ar: 'ارتفاع أسموزية الدم أو نقص الحجم'},
    action: {
      en: 'Binds V2 receptors on collecting duct principal cells → inserts Aquaporin-2 (AQP2) water channels → concentrates urine up to 1200 mOsm/kg.',
      ar: 'يرتبط بمستقبلات V2 في القناة الجامعة لدمج قنوات الماء AQP2 مما يكثف البول ويحفظ ماء الجسم.',
    },
  },
  {
    id: 'aldosterone',
    name: {en: 'Aldosterone (Adrenal Zona Glomerulosa)', ar: 'الألدوستيرون (قشرة الغدة الكظرية)'},
    trigger: {en: 'Angiotensin II & Hyperkalemia (high serum K⁺)', ar: 'الأنجيوتنسين ٢ وارتفاع بوتاسيوم الدم'},
    action: {
      en: 'Upregulates ENaC Na⁺ channels, ROMK K⁺ channels, and Na⁺/K⁺-ATPase in principal cells → Na⁺ & water retention, K⁺ & H⁺ excretion.',
      ar: 'يزيد امتصاص الصوديوم والماء وإطراح البوتاسيوم والهيدروجين في القناة الجامعة.',
    },
  },
  {
    id: 'anp',
    name: {en: 'ANP (Atrial Natriuretic Peptide)', ar: 'الببتيد الأذيني المدر للصوديوم (ANP)'},
    trigger: {en: 'Atrial stretch from volume overload', ar: 'تمدد الأذينين بسبب فرط السوائل'},
    action: {
      en: 'Dilates afferent arteriole & constricts efferent arteriole (increases GFR), suppresses renin/aldosterone/ADH, and promotes natriuresis (Na⁺ & water excretion).',
      ar: 'يوسع الشُرين الوارد ويرفع GFR ويثبط الرينين والألدوستيرون لزيادة طرح الصوديوم والماء.',
    },
  },
];

export const SYSTEMIC_ROLES = [
  {
    title: {en: 'Blood Pressure Regulation', ar: 'تنظيم ضغط الدم'},
    detail: {
      en: 'Short-term via RAAS vasoconstriction; long-term via pressure natriuresis and extracellular fluid volume control.',
      ar: 'قصير المدى عبر تضيق الأوعية بنظام الرينين، وطويل المدى عبر ضبط حجم السوائل وطرح الصوديوم.',
    },
  },
  {
    title: {en: 'Acid–Base Balance (pH 7.35–7.45)', ar: 'توازن الحموضة والقلوية (pH 7.35–7.45)'},
    detail: {
      en: 'Reabsorbs ~4,300 mEq/day of filtered HCO₃⁻, regenerates new HCO₃⁻, and excretes fixed acids as titratable acid (H₂PO₄⁻) and NH₄⁺.',
      ar: 'إعادة امتصاص البيكربونات وتوليدها من جديد وإفراز الأحماض الثابتة والأمونيوم.',
    },
  },
  {
    title: {en: 'Erythropoietin (EPO) Secretion', ar: 'إفراز هرمون الإريثروبويتين (EPO)'},
    detail: {
      en: 'Peritubular interstitial fibroblasts sense hypoxia and release EPO to stimulate red blood cell production in bone marrow.',
      ar: 'تستشعر الخلايا الخلالية نقص الأكسجين وتفرز EPO لتحفيز إنتاج كريات الدم الحمراء في نخاع العظم.',
    },
  },
  {
    title: {en: 'Vitamin D Activation (Calcitriol)', ar: 'تنشيط فيتامين د (الكالسيتريول)'},
    detail: {
      en: 'PCT cells express 1α-hydroxylase (stimulated by PTH) converting 25-(OH)D₃ into active 1,25-(OH)₂D₃ for intestinal Ca²⁺ absorption.',
      ar: 'تحويل فيتامين د غير النشط إلى صورته الفعالة (كالسيتريول) بإنزيم ١-ألفا هيدروكسيلاز لامتصاص الكالسيوم.',
    },
  },
];

export const NORMAL_URINE_LABS = [
  {
    parameter: {en: 'Glomerular Filtration Rate (GFR)', ar: 'معدل الترشيح الكبيبي (GFR)'},
    normalValue: '90–125 mL/min/1.73m²',
    note: {en: 'CKD diagnosed if <60 for ≥3 months', ar: 'أقل من ٦٠ لمدة ٣ أشهر يشير لمرض كلوي مزمن'},
  },
  {
    parameter: {en: 'Daily Urine Volume', ar: 'حجم البول اليومي'},
    normalValue: '0.8–2.0 L / 24h (~1.5 L)',
    note: {en: 'Oliguria <400 mL/d · Polyuria >3 L/d', ar: 'شح البول < ٤٠٠ مل/يوم · البوال > ٣ لتر/يوم'},
  },
  {
    parameter: {en: 'Urine pH & Specific Gravity', ar: 'درجة الحموضة والكثافة النوعية'},
    normalValue: 'pH 4.5–8.0 (~6.0) · SG 1.003–1.030',
    note: {en: 'Reflects hydration & acid–base excretion', ar: 'يعكس حالة الإماهة وتوازن الحموضة'},
  },
  {
    parameter: {en: 'Serum Creatinine', ar: 'الكرياتينين في المصل'},
    normalValue: '0.6–1.2 mg/dL (53–106 µmol/L)',
    note: {en: 'Rises when >50% of nephrons are lost', ar: 'يرتفع عند فقدان أكثر من ٥٠٪ من النفرونات'},
  },
  {
    parameter: {en: 'Blood Urea Nitrogen (BUN)', ar: 'نيتروجين يوريا الدم (BUN)'},
    normalValue: '7–20 mg/dL (Urea 15–40 mg/dL)',
    note: {en: 'BUN:Cr >20:1 suggests prerenal azotemia', ar: 'ارتفاع النسبة فوق ٢٠:١ يشير لنقص تروية قبل كلوي'},
  },
  {
    parameter: {en: 'Urine Composition', ar: 'مكونات البول الطبيعي'},
    normalValue: '~95% H₂O · ~2% Urea · ~3% Ions/Cr/Uric',
    note: {en: 'Negative for glucose, protein, RBCs, nitrites, leukocyte esterase', ar: 'خالي طبيعيًا من الجلوكوز والبروتين وكريات الدم والنيتريت'},
  },
];
