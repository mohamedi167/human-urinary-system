import {BiText, ClinicalCase} from '../types/anatomy';

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'stones',
    title: {en: 'Kidney & Ureteric Stones (Nephrolithiasis)', ar: 'حصوات الكلى والحالب'},
    category: {en: 'Obstructive Uropathy', ar: 'انسداد المسالك البولية'},
    affectedStructureId: 'ureter_right',
    visualOverlay: 'stones',
    summary: {
      en: 'Mineral crystals (most commonly calcium oxalate ~75–80%) precipitate in the renal pelvis and lodge at the 3 anatomical ureteric constrictions: (1) Pelviureteric junction, (2) Pelvic brim / iliac vessel crossing, and (3) Vesicoureteric junction (most frequent).',
      ar: 'تترسب بلورات معدنية (أشهرها أكسالات الكالسيوم ~٧٥–٨٠٪) وتنحشر غالبًا عند التضيقات الثلاثة للحالب: الموصل الحويضي الحالبي، عبور حافة الحوض، والموصل الحالبي المثاني (الأكثر شيوعًا).',
    },
    mechanism: {
      en: 'Supersaturation of urine with calcium/oxalate/uric acid + low urine volume triggers stone crystallization; forceful ureteric peristalsis against obstruction causes severe loin-to-groin colic.',
      ar: 'فرط تشبع البول بالأملاح مع قلة السوائل يسبب التبلور؛ وتقلص الحالب بعنف لدفع الحصوة يسبب مغصًا كلويًا حادًا.',
    },
    keySigns: {
      en: 'Waves of colicky flank pain radiating to groin/labia/testis, hematuria, nausea/vomiting, urgency if at VUJ.',
      ar: 'مغص كلوي متموج يمتد من الخاصرة إلى الأربية، بيلة دموية، غثيان، وإلحاح بولي عند وصول الحصوة للمثانة.',
    },
    managementOverview: {
      en: 'Non-contrast CT KUB (gold standard), analgesia, hydration, medical expulsive therapy (tamsulosin for <10 mm distal stones), ESWL, or ureteroscopy.',
      ar: 'أشعة مقطعية بدون صبغة (CT KUB)، مسكنات، إماهة، تامسولوسين، تفتيت بالموجات الصادمة (ESWL)، أو منظار الحالب.',
    },
  },
  {
    id: 'uti_pyelo',
    title: {en: 'UTI & Acute Pyelonephritis', ar: 'عدوى المسالك البولية والتهاب الحويضة والكلية'},
    category: {en: 'Infectious', ar: 'أمراض معدية'},
    affectedStructureId: 'urethra_female',
    summary: {
      en: 'Ascending bacterial infection (E. coli >80%). Lower UTI (cystitis) stays in the bladder; upper UTI (pyelonephritis) ascends via ureters to infect the renal pelvis and parenchyma.',
      ar: 'عدوى بكتيرية صاعدة (الإشريكية القولونية >٨٠٪). التهاب المثانة يصيب الجزء السفلي، بينما يصعد التهاب الحويضة والكلية ليصيب حوض الكلية ونسيجها.',
    },
    mechanism: {
      en: 'Short female urethra (~4 cm) facilitates bacterial ascent to bladder; bacterial fimbriae/pili allow ascent into renal parenchyma, triggering neutrophilic inflammation.',
      ar: 'قِصر الإحليل الأنثوي (~٤ سم) يسهل صعود البكتيريا للمثانة ثم إلى الكلية.',
    },
    keySigns: {
      en: 'Cystitis: dysuria, frequency, urgency, suprapubic pain. Pyelonephritis: high fever, chills, flank/CVA tenderness, WBC casts in urine.',
      ar: 'التهاب المثانة: حرقة وتكرار وإلحاح بولي. التهاب الكلية: حمى مرتفعة، قشعريرة، وألم بالزاوية الضلعية الفقرية.',
    },
    managementOverview: {
      en: 'Urinalysis (nitrites, leukocyte esterase) + urine culture, targeted antibiotics, and oral/IV hydration.',
      ar: 'تحليل ومزرعة بول، مضادات حيوية موجهة، وسوائل كافية.',
    },
  },
  {
    id: 'hydronephrosis',
    title: {en: 'Hydronephrosis', ar: 'استسقاء الكلية (توسع حوض الكلية)'},
    category: {en: 'Obstructive Uropathy', ar: 'انسداد المسالك البولية'},
    affectedStructureId: 'renal_pelvis',
    visualOverlay: 'hydronephrosis',
    summary: {
      en: 'Dilation of the renal pelvis and calyces caused by obstructed urine outflow (stones, BPH, stricture, pelvic mass, or congenital PUJ obstruction).',
      ar: 'توسع حوض الكلية والكؤوس نتيجة انسداد مجرى البول (بسبب حصوة، تضخم البروستاتا، ضيق خلقي، أو ورم).',
    },
    mechanism: {
      en: 'Backpressure builds up inside calyces, flattening renal papillae and progressively thinning the renal cortex (pressure atrophy) if unrelieved.',
      ar: 'يرتفع الضغط الراجع داخل الكؤوس مما يسطح الحليمات الكلوية ويسبب ضمورًا تدريجيًا لقشرة الكلية.',
    },
    keySigns: {
      en: 'Dull flank ache, palpable flank mass in severe cases, reduced urine output if bilateral.',
      ar: 'ألم كليل بالخاصرة، وتضخم محسوس في الحالات الشديدة، وقلة البول إذا كان الانسداد ثنائي الجانب.',
    },
    managementOverview: {
      en: 'Renal ultrasound confirms pelvicalyceal dilation; urgent decompression via ureteral stent (Double-J) or percutaneous nephrostomy.',
      ar: 'الموجات فوق الصوتية تؤكد التوسع؛ والعلاج بإزالة الانسداد أو تركيب دعامة حالبية (Double-J) أو فغر الكلية.',
    },
  },
  {
    id: 'glomerulonephritis',
    title: {en: 'Glomerulonephritis', ar: 'التهاب كُبيبات الكلى'},
    category: {en: 'Glomerular Disease', ar: 'أمراض الكبيبات'},
    affectedStructureId: 'nephron',
    summary: {
      en: 'Immune-mediated inflammation of the glomerular capillaries (e.g., post-streptococcal GN, IgA nephropathy, lupus nephritis) damaging the filtration barrier.',
      ar: 'التهاب مناعي يصيب شعيرات الكُبيبة الكلوية مما يتلف حاجز الترشيح.',
    },
    mechanism: {
      en: 'Immune complexes deposit in the glomerular basement membrane or mesangium, activating complement and damaging endothelial/podocyte integrity.',
      ar: 'ترسب معقدات مناعية في الغشاء القاعدي ينشط المتممة المناعية ويسمح بتسرب كريات الدم الحمراء والبروتين.',
    },
    keySigns: {
      en: 'Cola-colored hematuria with dysmorphic RBCs and RBC casts, periorbital edema, hypertension, oliguria.',
      ar: 'بول داكن بلون الكولا مع أسطوانات كريات دم حمراء، تورم حول العينين، وارتفاع ضغط الدم.',
    },
    managementOverview: {
      en: 'BP control (ACEi/ARB), salt/fluid restriction, treating underlying infection or immunosuppressive therapy when indicated.',
      ar: 'ضبط الضغط، تقليل الملح، علاج العدوى المسببة أو مثبطات المناعة عند اللزوم.',
    },
  },
  {
    id: 'nephrotic_vs_nephritic',
    title: {en: 'Nephrotic vs. Nephritic Syndrome', ar: 'المتلازمة الكلوية (النفروزية) مقابل الالتهابية (النفريتية)'},
    category: {en: 'Glomerular Syndromes', ar: 'متلازمات الكبيبات'},
    affectedStructureId: 'nephron',
    summary: {
      en: 'Two classic glomerular presentations: Nephrotic = severe podocyte barrier leak (>3.5 g/day proteinuria, hypoalbuminemia, generalized edema, hyperlipidemia); Nephritic = inflammatory capillary damage (hematuria, RBC casts, hypertension, mild/moderate proteinuria).',
      ar: 'النفروزية: خلل في حاجز البروتين يؤدي لفقد >٣.٥ جم/يوم بروتين، نقص ألبومين، وذمة معممة وارتفاع دهون الدم. النفريتية: التهاب يسبب بيلة دموية وأسطوانات حمراء وارتفاع ضغط الدم.',
    },
    mechanism: {
      en: 'Nephrotic reflects effacement of podocyte foot processes & loss of negative charge; Nephritic reflects proliferative inflammation narrowing capillary lumens (dropping GFR).',
      ar: 'النفروزية ناتجة عن تسطح أقدام الخلايا القدمية، بينما النفريتية التهابية تضيق اللمعة الكُبيبية وتخفض GFR.',
    },
    keySigns: {
      en: 'Nephrotic: frothy urine, anasarca, lipiduria ("Maltese cross"). Nephritic: tea-colored urine, HTN, azotemia.',
      ar: 'النفروزية: بول رغوي ووذمة شاملة. النفريتية: بول بلون الشاي وارتفاع ضغط الدم.',
    },
    managementOverview: {
      en: 'Urinalysis + 24h protein/ACR, renal biopsy if needed, ACEi/ARB, diuretics, statins/anticoagulation or steroids depending on etiology.',
      ar: 'تحليل زلال البول وخزعة الكلية عند الحاجة، مع خافضات الضغط والمدرات أو الكورتيزون حسب السبب.',
    },
  },
  {
    id: 'aki',
    title: {en: 'Acute Kidney Injury (AKI)', ar: 'القصور الكلوي الحاد (AKI)'},
    category: {en: 'Acute Syndrome', ar: 'فشل كلوي حاد'},
    affectedStructureId: 'kidney_right',
    summary: {
      en: 'Abrupt decline in renal function over hours to days (rise in serum creatinine ≥0.3 mg/dL in 48h or urine output <0.5 mL/kg/h for 6h), classified into Prerenal, Intrinsic, and Postrenal.',
      ar: 'تدهور مفاجئ في وظائف الكلى خلال ساعات أو أيام؛ ويُصنف إلى: قبل كلوي (نقص تروية)، كلوي ذاتي (نخر أنبوبي)، وبعد كلوي (انسداد).',
    },
    mechanism: {
      en: 'Prerenal (~60%): hypovolemia/hypotension; Intrinsic: acute tubular necrosis (ischemia/nephrotoxins); Postrenal: bilateral outflow obstruction.',
      ar: 'قبل كلوي: جفاف أو هبوط ضغط؛ ذاتي: نخر أنبوبي حاد؛ بعد كلوي: انسداد المجرى البولي.',
    },
    keySigns: {
      en: 'Oliguria/anuria, fluid overload, hyperkalemia, metabolic acidosis, elevated BUN/creatinine.',
      ar: 'قلة أو انقطاع البول، احتباس السوائل، ارتفاع البوتاسيوم، وحماض استقلابي.',
    },
    managementOverview: {
      en: 'Correct underlying cause immediately (restore perfusion, stop nephrotoxins, relieve obstruction), monitor K⁺/acid-base, urgent dialysis for AEIOU indications.',
      ar: 'علاج السبب فورًا (إماهة، إيقاف الأدوية السامة للكلى، فك الانسداد) والغسيل الكلوي الطارئ عند الضرورة.',
    },
  },
  {
    id: 'ckd',
    title: {en: 'Chronic Kidney Disease (CKD)', ar: 'مرض الكلى المزمن (CKD)'},
    category: {en: 'Chronic Syndrome', ar: 'مرض كلوي مزمن'},
    affectedStructureId: 'kidney_left',
    summary: {
      en: 'Progressive, irreversible structural/functional kidney damage or GFR <60 mL/min/1.73m² for ≥3 months (Stages G1–G5), most commonly due to diabetes mellitus and hypertension.',
      ar: 'تلف تدريجي غير عكوس أو انخفاض GFR < ٦٠ لمدة ٣ أشهر فأكثر (٥ مراحل)، وأشهر أسبابه السكري وارتفاع ضغط الدم.',
    },
    mechanism: {
      en: 'Loss of functional nephrons causes adaptive hyperfiltration in remaining nephrons, leading to glomerulosclerosis, interstitial fibrosis, anemia (low EPO), and renal osteodystrophy (low Vit D, high phosphate).',
      ar: 'تلف النفرونات يرهق الباقي بفرط الترشيح، مما يسبب فقر دم (نقص EPO) واضطراب الكالسيوم والعظام (نقص فيتامين د).',
    },
    keySigns: {
      en: 'Often silent early; late uremia: fatigue, pruritus, nausea, anorexia, edema, normocytic anemia, hypertension.',
      ar: 'صامت مبكرًا؛ وفي المراحل المتقدمة: إرهاق، حكة، غثيان، تورم، فقر دم، وارتفاع ضغط.',
    },
    managementOverview: {
      en: 'Tight glycemic & BP control (ACEi/ARB, SGLT2 inhibitors), dietary protein/potassium/phosphate balance, EPO/iron, and renal replacement planning at Stage G5.',
      ar: 'ضبط السكر والضغط، مثبطات SGLT2 وACEi، تنظيم الغذاء، الإريثروبويتين، والغسيل أو الزراعة في المرحلة الخامسة.',
    },
  },
  {
    id: 'pkd',
    title: {en: 'Polycystic Kidney Disease (PKD)', ar: 'مرض الكلى متعدد الكيسات (PKD)'},
    category: {en: 'Genetic / Structural', ar: 'أمراض وراثية'},
    affectedStructureId: 'kidney_left',
    visualOverlay: 'pkd',
    summary: {
      en: 'Inherited disorder (most commonly autosomal dominant ADPKD via PKD1/PKD2 mutations) causing numerous fluid-filled cysts that massively enlarge both kidneys and compress normal parenchyma.',
      ar: 'مرض وراثي يسبب تشكل مئات الأكياس المملوءة بالسوائل داخل الكليتين مما يضخمهما بشدة ويدمر النسيج السليم.',
    },
    mechanism: {
      en: 'Ciliary protein defects (polycystin-1/2) trigger abnormal tubular epithelial proliferation and fluid secretion, replacing functional nephrons over decades.',
      ar: 'خلل في أهداب الخلايا الأنبوبية يؤدي لتكاثرها وتكوين أكياس ضاغطة على النسيج الكلوي.',
    },
    keySigns: {
      en: 'Bilateral palpable flank masses, early hypertension, hematuria, flank pain, liver cysts, and Berry aneurysms (brain).',
      ar: 'كليتان متضخمتان محسوستين، ارتفاع ضغط مبكر، ألم الخاصرة، بيلة دموية، وأكياس بالكبد.',
    },
    managementOverview: {
      en: 'Strict BP control, high water intake, tolvaptan (V2 antagonist) to slow cyst growth, and dialysis/transplant if ESRD develops.',
      ar: 'ضبط الضغط بدقة، شرب الماء، دواء تولفابتان لإبطاء نمو الأكياس، والغسيل أو الزراعة عند الفشل الكلوي.',
    },
  },
  {
    id: 'rcc',
    title: {en: 'Renal Cell Carcinoma (RCC)', ar: 'سرطان الخلايا الكلوية'},
    category: {en: 'Oncology', ar: 'أورام المسالك البولية'},
    affectedStructureId: 'kidney_right',
    summary: {
      en: 'Most common malignant kidney tumor in adults (~85%), originating from proximal convoluted tubule epithelium; strongly linked to smoking, obesity, and VHL gene mutations.',
      ar: 'أكثر أورام الكلية الخبيثة شيوعًا لدى البالغين، ينشأ من ظهارة الأنبوب الملتوي القريب ويرتبط بالتدخين والسمنة.',
    },
    mechanism: {
      en: 'Hypervascular tumor that tends to invade the renal vein and grow as a tumor thrombus into the IVC.',
      ar: 'ورم غني بالأوعية الدموية يميل لغزو الوريد الكلوي والامتداد إلى الوريد الأجوف السفلي.',
    },
    keySigns: {
      en: 'Classic triad (late, ~10%): painless hematuria, flank pain, palpable abdominal mass; also paraneoplastic syndromes (erythrocytosis, hypercalcemia) or left varicocele.',
      ar: 'الثالوث الكلاسيكي: بيلة دموية غير مؤلمة، ألم خاصرة، وكتلة بطنية؛ وأحيانًا دوالي خصية يسرى مفاجئة.',
    },
    managementOverview: {
      en: 'Contrast CT staging, partial or radical nephrectomy (curative when localized), and targeted/immunotherapy for metastatic disease.',
      ar: 'تصوير مقطعي بالصبغة، استئصال جزئي أو جذري للكلية، وعلاج مناعي أو موجه للحالات المتقدمة.',
    },
  },
  {
    id: 'bladder_cancer',
    title: {en: 'Bladder Cancer (Urothelial Carcinoma)', ar: 'سرطان المثانة (الظهارة البولية)'},
    category: {en: 'Oncology', ar: 'أورام المسالك البولية'},
    affectedStructureId: 'bladder',
    summary: {
      en: 'Malignancy of the transitional epithelium (urothelium) lining the urinary bladder. Major risk factors include tobacco smoking, industrial aromatic amines, and chronic Schistosoma haematobium infection (squamous cell type in endemic areas).',
      ar: 'ورم يصيب الظهارة الانتقالية المبطنة للمثانة؛ ومن أهم عوامله التدخين والصبغات الصناعية وبلهارسيا المجاري البولية (النوع الحرشفي).',
    },
    mechanism: {
      en: 'Carcinogens excreted in urine bathe the urothelium over years, causing multifocal mucosal dysplasia and papillary or muscle-invasive tumors.',
      ar: 'تلامس المواد المسرطنة المفرزة في البول مع ظهارة المثانة يسبب تحولاً خبيثًا قد يغزو العضلة الدافعة.',
    },
    keySigns: {
      en: 'Painless gross (visible) hematuria throughout urination, irritative voiding symptoms (frequency/dysuria).',
      ar: 'بيلة دموية عيانية غير مؤلمة هي العرض الأهم والأكثر شيوعًا.',
    },
    managementOverview: {
      en: 'Cystoscopy + TURBT (transurethral resection), intravesical BCG for non-muscle-invasive disease, or radical cystectomy + chemotherapy for muscle-invasive disease.',
      ar: 'تنظير المثانة واستئصال الورم عبر الإحليل، علاج BCG الموضعي، أو الاستئصال الجذري حسب عمق الغزو.',
    },
  },
  {
    id: 'bph',
    title: {en: 'Benign Prostatic Hyperplasia (BPH)', ar: 'تضخم البروستاتا الحميد'},
    category: {en: 'Male Urology', ar: 'المسالك البولية الذكرية'},
    affectedStructureId: 'prostate',
    summary: {
      en: 'Non-cancerous androgen-driven hyperplasia of smooth muscle and glandular epithelium in the periurethral transition zone of the prostate in aging men.',
      ar: 'تضخم حميد شائع مع التقدم في العمر يصيب المنطقة الانتقالية للبروستاتا المحيطة بالإحليل البروستاتي.',
    },
    mechanism: {
      en: 'Dihydrotestosterone (DHT) stimulates stromal/epithelial growth, compressing the prostatic urethra and forcing the bladder detrusor to hypertrophy.',
      ar: 'يضغط التضخم على الإحليل البروستاتي مسببًا انسدادًا ميكانيكيًا وتضخمًا ثانويًا في عضلة المثانة.',
    },
    keySigns: {
      en: 'Lower urinary tract symptoms (LUTS): hesitancy, weak stream, intermittency, incomplete emptying, nocturia, frequency.',
      ar: 'صعوبة بدء التبول، ضعف وتقطع التيار، عدم اكتمال التفريغ، وتكرار التبول الليلي.',
    },
    managementOverview: {
      en: 'α1-blockers (tamsulosin) for rapid relaxation, 5α-reductase inhibitors (finasteride) to shrink gland, or TURP surgery.',
      ar: 'حاصرات ألفا (تامسولوسين) لإرخاء عنق المثانة، مثبطات ٥-ألفا ريدوكتاز، أو التجريف عبر الإحليل (TURP).',
    },
  },
  {
    id: 'incontinence',
    title: {en: 'Urinary Incontinence', ar: 'سلس البول'},
    category: {en: 'Functional / Pelvic Floor', ar: 'اضطرابات وظيفية'},
    affectedStructureId: 'bladder',
    summary: {
      en: 'Involuntary leakage of urine: Stress (weak pelvic floor/sphincter during cough/laugh), Urge (detrusor overactivity), Overflow (chronic retention/BPH or neurogenic), or Mixed.',
      ar: 'تسرب لا إرادي للبول: إجهادي (مع السعال لضعف قاع الحوض)، إلحاحي (فرط نشاط الدافعة)، فيضي (امتلاء مزمن)، أو مختلط.',
    },
    mechanism: {
      en: 'Occurs whenever intravesical pressure exceeds urethral closure pressure due to weakened pelvic floor support or uninhibited detrusor contractions.',
      ar: 'يحدث عندما يتجاوز الضغط داخل المثانة مقاومة صمام الإحليل.',
    },
    keySigns: {
      en: 'Leakage with sneezing/lifting (Stress) vs sudden uncontrollable urge (Urge) vs constant dribbling (Overflow).',
      ar: 'تسرب مع العطس (إجهادي)، أو رغبة مفاجئة لا تُقاوم (إلحاحي)، أو تنقيط مستمر (فيضي).',
    },
    managementOverview: {
      en: 'Pelvic floor (Kegel) exercises, bladder training, antimuscarinics/β3-agonists for urge, mid-urethral sling for stress, catheter/relief for overflow.',
      ar: 'تمارين كيجل لقاع الحوض، تدريب المثانة، أدوية مرخية للدافعة، أو حل سبب الاحتباس.',
    },
  },
  {
    id: 'vur',
    title: {en: 'Vesicoureteral Reflux (VUR)', ar: 'الارتجاع المثاني الحالبي (VUR)'},
    category: {en: 'Pediatric / Congenital', ar: 'تشوهات خلقية'},
    affectedStructureId: 'ureter_left',
    summary: {
      en: 'Abnormal retrograde flow of urine from the bladder back up the ureter toward the kidney during voiding, most often seen in infants and children.',
      ar: 'ارتداد غير طبيعي للبول من المثانة إلى أعلى الحالب نحو الكلية أثناء التبول، ويشيع لدى الأطفال.',
    },
    mechanism: {
      en: 'Short or overly vertical intramural ureteral tunnel fails to close like a flap-valve when bladder pressure rises during micturition.',
      ar: 'قِصر النفق المائل للحالب داخل جدار المثانة يفشل في غلق الفوهة أثناء انقباض المثانة.',
    },
    keySigns: {
      en: 'Recurrent febrile UTIs in childhood and risk of renal cortical scarring if untreated.',
      ar: 'التهابات بولية متكررة مصحوبة بحمى لدى الأطفال وخطر تندّب الكلية.',
    },
    managementOverview: {
      en: 'Voiding cystourethrogram (VCUG) diagnosis; mild grades often resolve spontaneously with growth; prophylactic antibiotics or endoscopic/surgical reimplantation if severe.',
      ar: 'تصوير المثانة أثناء التبول (VCUG)، المتابعة أو المضادات الوقائية، أو إعادة زرع الحالب جراحيًا.',
    },
  },
  {
    id: 'dialysis',
    title: {en: 'Dialysis (Hemodialysis vs. Peritoneal)', ar: 'الغسيل الكلوي (الدموي مقابل البريتوني)'},
    category: {en: 'Renal Replacement Therapy', ar: 'العلاج التعويضي الكلوي'},
    affectedStructureId: 'abdominal_aorta',
    summary: {
      en: 'Artificial blood purification when kidney function drops below ~10–15% (ESRD): Hemodialysis filters blood through an external dialyzer via an AV fistula; Peritoneal dialysis uses the patient’s own peritoneal membrane as a natural filter.',
      ar: 'تنقية اصطناعية للدم عند الفشل الكلوي النهائي: الغسيل الدموي يمرر الدم عبر مرشح خارجي (ناصور شرياني وريدي)، والغسيل البريتوني يستخدم غشاء الصفاق البطني كمرشح طبيعي.',
    },
    mechanism: {
      en: 'Diffusion down concentration gradients clears urea, creatinine, and excess K⁺, while ultrafiltration removes excess fluid across a semipermeable membrane.',
      ar: 'إزالة اليوريا والكرياتينين والبوتاسيوم بالانتشار، وسحب السوائل الزائدة بالترشيح الفائق عبر غشاء شبه منفذ.',
    },
    keySigns: {
      en: 'Indicated by refractory fluid overload, severe hyperkalemia, metabolic acidosis, or uremic encephalopathy/pericarditis.',
      ar: 'يُستطب عند تراكم السوائل المقاوم أو فرط البوتاسيوم الشديد أو الحماض أو التسمم البولي.',
    },
    managementOverview: {
      en: 'Hemodialysis: typically 3 sessions/week (3–4 h); Peritoneal: daily exchanges (CAPD/APD) offering continuous home flexibility.',
      ar: 'الدموي ٣ جلسات أسبوعيًا؛ والبريتوني يوميًا في المنزل بمرونة أكبر.',
    },
  },
  {
    id: 'transplant',
    title: {en: 'Kidney Transplantation', ar: 'زراعة الكلى'},
    category: {en: 'Renal Replacement Therapy', ar: 'العلاج التعويضي الكلوي'},
    affectedStructureId: 'bladder',
    summary: {
      en: 'Gold-standard treatment for end-stage renal disease. Remarkably, the donor kidney is NOT placed in the native retroperitoneal loin; it is implanted heterotopically in the anterior iliac fossa (usually right iliac fossa).',
      ar: 'العلاج الأمثل للفشل الكلوي النهائي. وتُزرع الكلية المتبرع بها في الحفرة الحرقفية الأمامية (اليمنى غالبًا) وليس في موقع الكلية الأصلي.',
    },
    mechanism: {
      en: 'The graft renal artery and vein are anastomosed to the external iliac artery and vein, and the short donor ureter is implanted directly into the anterior bladder dome (extravesical ureteroneocystostomy). Native kidneys are usually left in place.',
      ar: 'يُوصل الشريان والوريد الكلويان بالأوعية الحرقفية الظاهرة، ويُزرع الحالب مباشرة في المثانة مع الإبقاء على الكليتين الأصليتين عادةً.',
    },
    keySigns: {
      en: 'Palpable graft in the lower quadrant; requires lifelong immunosuppression to prevent rejection.',
      ar: 'تكون الكلية المزروعة محسوسة في أسفل البطن وتتطلب مثبطات مناعة منتظمة لمنع الرفض.',
    },
    managementOverview: {
      en: 'Pre-transplant HLA/ABO matching, surgical vascular & ureteric anastomosis, and maintenance triple immunosuppression.',
      ar: 'مطابقة الأنسجة وفصيلة الدم ثم التوصيل الوعائي والحالبي والمتابعة بمثبطات المناعة.',
    },
  },
];

export interface CompareCondition {
  id: 'normal' | 'hydronephrosis' | 'pkd';
  title: BiText;
  subtitle: BiText;
  pelvisScale: number;
  cortexThickness: BiText;
  gfrEstimate: string;
  keyFindings: BiText;
}

export const COMPARE_CONDITIONS: CompareCondition[] = [
  {
    id: 'normal',
    title: {en: 'Normal Healthy Kidney', ar: 'كلية سليمة طبيعية'},
    subtitle: {en: 'Intact cortex, sharp pyramids, slender calyces', ar: 'قشرة كاملة، أهرامات واضحة، كؤوس دقيقة'},
    pelvisScale: 1,
    cortexThickness: {en: '10–12 mm (Preserved)', ar: '١٠–١٢ مم (محفوظة)'},
    gfrEstimate: '115–125 mL/min',
    keyFindings: {
      en: 'Smooth fibrous capsule, crisp corticomedullary differentiation, slender minor/major calyces cupping conical papillae, unobstructed urine outflow.',
      ar: 'محفظة ملساء، تمايز واضح بين القشرة واللب، كؤوس غير متوسعة وتصرف بولي حر.',
    },
  },
  {
    id: 'hydronephrosis',
    title: {en: 'Hydronephrosis (Obstruction)', ar: 'استسقاء الكلية (انسداد)'},
    subtitle: {en: 'Ballooned calyces & renal pelvis, thinned cortex', ar: 'توسع الكؤوس والحوض مع ترقق القشرة'},
    pelvisScale: 2.1,
    cortexThickness: {en: '3–5 mm (Compressed / Atrophic)', ar: '٣–٥ مم (مضغوطة ومترققة)'},
    gfrEstimate: '35–65 mL/min',
    keyFindings: {
      en: 'Backpressure from distal obstruction (stone/BPH/stricture) balloons the renal pelvis and blunts calyceal fornices, progressively compressing cortical nephrons.',
      ar: 'ارتفاع الضغط الراجع ينفخ حوض الكلية والكؤوس ويسطح الحليمات ويضغط على القشرة الكلوية.',
    },
  },
  {
    id: 'pkd',
    title: {en: 'Polycystic Kidney Disease (ADPKD)', ar: 'الكلى متعددة الكيسات (ADPKD)'},
    subtitle: {en: 'Massively enlarged kidney filled with fluid cysts', ar: 'تضخم هائل مع مئات الأكياس المائية'},
    pelvisScale: 1.3,
    cortexThickness: {en: 'Replaced by multiple cysts', ar: 'مستبدلة بأكياس متعددة الأحجام'},
    gfrEstimate: '20–55 mL/min (Progressive)',
    keyFindings: {
      en: 'Numerous variably sized fluid-filled cysts distort both cortex and medulla, enlarging total kidney length from ~11 cm up to 20–30 cm.',
      ar: 'أكياس مملوءة بسوائل تشوه القشرة واللب معًا وتضاعف حجم الكلية الكلي ليصل إلى ٢٠–٣٠ سم.',
    },
  },
];
