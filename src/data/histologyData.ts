import {HistologySlide} from '../types/anatomy';

export const HISTOLOGY_SLIDES: HistologySlide[] = [
  {
    id: 'cortex',
    title: {en: 'Renal Cortex (H&E Cross-Section)', ar: 'قشرة الكلية (مقطع نسيجي)'},
    subtitle: {
      en: 'Contains renal corpuscles surrounded by eosinophilic Proximal Convoluted Tubules and pale Distal Convoluted Tubules.',
      ar: 'تحوي الجسيمات الكلوية محاطة بالأنابيب الملتوية القريبة والبعيدة.',
    },
    magnification: '200× · H&E',
    layers: [
      {
        id: 'corpuscle',
        label: {en: 'Renal Corpuscle (Glomerulus + Bowman’s Space)', ar: 'الجسيم الكلوي (الكُبيبة + حيز بومان)'},
        description: {
          en: 'Central capillary tuft lined by simple squamous parietal epithelium of Bowman’s capsule with clear urinary space.',
          ar: 'ضفيرة شعيرات مركزية محاطة بظهارة حرشفية بسيطة في المحفظة الجدارية لبومان.',
        },
        color: '#e11d48',
      },
      {
        id: 'pct_hist',
        label: {en: 'Proximal Convoluted Tubule (PCT)', ar: 'الأنبوب الملتوي القريب'},
        description: {
          en: 'Simple cuboidal cells with dense pink (eosinophilic) cytoplasm, fuzzy apical brush border (microvilli), and narrow/irregular lumen.',
          ar: 'خلايا مكعبة سيتوبلازمها وردي كثيف، حافة فرشاتية قمية، ولمعة ضيقة غير منتظمة.',
        },
        color: '#f59e0b',
      },
      {
        id: 'dct_hist',
        label: {en: 'Distal Convoluted Tubule (DCT)', ar: 'الأنبوب الملتوي البعيد'},
        description: {
          en: 'Smaller cuboidal cells with paler cytoplasm, NO brush border, wider/cleaner lumen, and closely packed nuclei (Macula Densa near vascular pole).',
          ar: 'خلايا مكعبة أصغر وأفتح لونًا بدون حافة فرشاتية ولمعة أوسع وأوضح.',
        },
        color: '#8b5cf6',
      },
    ],
  },
  {
    id: 'medulla',
    title: {en: 'Renal Medulla (Collecting Ducts & Loops)', ar: 'لب الكلية (القنوات الجامعة وعُرى هنلي)'},
    subtitle: {
      en: 'Parallel tubular array of medullary collecting ducts, thin limbs of Henle, thick ascending limbs, and vasa recta.',
      ar: 'صفوف متوازية من القنوات الجامعة والفروع الرقيقة والسميكة لعروة هنلي والأوعية المستقيمة.',
    },
    magnification: '250× · H&E',
    layers: [
      {
        id: 'cd_hist',
        label: {en: 'Collecting Duct', ar: 'القناة الجامعة'},
        description: {
          en: 'Tall cuboidal to columnar cells with pale cytoplasm and very distinct lateral cell borders.',
          ar: 'خلايا مكعبة طويلة إلى عمودية بسيتوبلازم باهت وحدود خلوية واضحة جدًا.',
        },
        color: '#14b8a6',
      },
      {
        id: 'thin_henle',
        label: {en: 'Thin Limb of Loop of Henle', ar: 'الفرع الرقيق لعروة هنلي'},
        description: {
          en: 'Simple squamous epithelium with flattened nuclei bulging slightly into the clear lumen (distinguished from vasa recta by absence of RBCs).',
          ar: 'ظهارة حرشفية بسيطة رقيقة ذات أنوية مسطحة بارزة للمعة، تخلو من كريات الدم الحمراء.',
        },
        color: '#38bdf8',
      },
      {
        id: 'vasa_recta',
        label: {en: 'Vasa Recta Capillaries', ar: 'الشعيرات المستقيمة (Vasa Recta)'},
        description: {
          en: 'Thin endothelial-lined hairpin capillaries filled with red blood cells maintaining the medullary osmotic gradient.',
          ar: 'شعيرات دموية مملوءة بكريات الدم الحمراء تحافظ على التدرج الأسموزي في اللب.',
        },
        color: '#ef4444',
      },
    ],
  },
  {
    id: 'glomerulus',
    title: {en: 'Glomerular Filtration Barrier (EM Ultrastructure)', ar: 'حاجز الترشيح الكُبيبي (بنية مجهرية دقيقة)'},
    subtitle: {
      en: 'Three-layer selective molecular sieve blocking albumin and blood cells while allowing water and small solutes to pass.',
      ar: 'مصفاة جزيئية ثلاثية الطبقات تمنع مرور الألبومين والخلايا وتسمح بمرور الماء والأملاح.',
    },
    magnification: '12,000× · TEM',
    layers: [
      {
        id: 'fenestrated_endo',
        label: {en: 'Fenestrated Capillary Endothelium', ar: 'بطانة الشعيرات المثقبة'},
        description: {
          en: '70–90 nm pores (fenestrae) without diaphragms; blocks blood cells while freely passing plasma.',
          ar: 'ثقوب بقطر ٧٠–٩٠ نانومتر تحجز خلايا الدم وتسمح بمرور البلازما.',
        },
        color: '#ef4444',
      },
      {
        id: 'gbm',
        label: {en: 'Glomerular Basement Membrane (GBM)', ar: 'الغشاء القاعدي الكُبيبي'},
        description: {
          en: 'Fused trilaminar collagen IV & heparan sulfate proteoglycan layer: provides both size barrier and strong negative-charge repulsion against albumin.',
          ar: 'طبقة غنية بالكولاجين الرابع وكبريتات الهيباران سالبة الشحنة لطرد الألبومين كهربائيًا وحجميًا.',
        },
        color: '#facc15',
      },
      {
        id: 'podocytes',
        label: {en: 'Podocyte Foot Processes (Pedicels) & Slits', ar: 'الأقدام الكاذبة للخلايا القدمية وشقوق الترشيح'},
        description: {
          en: 'Visceral epithelial cells interdigitate via pedicels bridged by nephrin/podocin slit diaphragms (30–40 nm filtration slits).',
          ar: 'خلايا قدمية تتشابك بأقدامها الدقيقة وتفصلها شقوق ترشيح (٣٠–٤٠ نانومتر) مزودة ببروتين النفرين.',
        },
        color: '#10b981',
      },
    ],
  },
  {
    id: 'ureter',
    title: {en: 'Ureter Wall (Transverse Section)', ar: 'جدار الحالب (مقطع عرضي)'},
    subtitle: {
      en: 'Characteristic star-shaped folded lumen enabling passive expansion during peristaltic urine boluses.',
      ar: 'لمعة نجمية مطوية تسمح بالتمدد المرن أثناء مرور موجات البول.',
    },
    magnification: '100× · H&E',
    layers: [
      {
        id: 'ureter_urothelium',
        label: {en: 'Urothelium (Transitional Epithelium)', ar: 'الظهارة البولية (الانتقالية)'},
        description: {
          en: '3–5 cell layers with apical umbrella cells folded into longitudinal mucosal plicae creating a stellate (star) lumen.',
          ar: '٣–٥ طبقات خلوية مع خلايا مظلية سطحية تعطي اللمعة شكلها النجمي.',
        },
        color: '#f472b6',
      },
      {
        id: 'ureter_lamina',
        label: {en: 'Lamina Propria', ar: 'الصفيحة المخصوصة'},
        description: {
          en: 'Loose to dense fibroelastic connective tissue supporting mucosal folds.',
          ar: 'نسيج ضام ليفي مرن غني بالأوعية يدعم الطيات المخاطية.',
        },
        color: '#fbbf24',
      },
      {
        id: 'ureter_muscle',
        label: {en: 'Muscularis (Inner Longitudinal, Outer Circular)', ar: 'الطبقة العضلية (طولية داخلية، دائرية خارجية)'},
        description: {
          en: 'Opposite of GI tract! Smooth muscle spirals propel urine by peristalsis (lower third adds an outer longitudinal layer).',
          ar: 'معاكسة لترتيب الجهاز الهضمي! عضلات ملساء تدفع البول بالتمعج، ويضاف في الثلث السفلي طبقة طولية خارجية.',
        },
        color: '#dc2626',
      },
      {
        id: 'ureter_adventitia',
        label: {en: 'Adventitia', ar: 'الطبقة البرانية (Adventitia)'},
        description: {
          en: 'Outer fibroelastic connective tissue with blood vessels, lymphatics, and nerves anchoring ureter retroperitoneally.',
          ar: 'نسيج ضام خارجي يغذي الحالب ويثبته خلف الصفاق.',
        },
        color: '#64748b',
      },
    ],
  },
  {
    id: 'bladder',
    title: {en: 'Urinary Bladder Wall (Urothelium & Detrusor)', ar: 'جدار المثانة البولية (الظهارة والعضلة الدافعة)'},
    subtitle: {
      en: 'Distensible transitional epithelium with plaque-protected umbrella cells over thick 3-layered detrusor smooth muscle.',
      ar: 'ظهارة انتقالية قابلة للتمدد فوق ثلاث طبقات متشابكة من العضلة الدافعة للبول.',
    },
    magnification: '100× · H&E',
    layers: [
      {
        id: 'bladder_urothelium',
        label: {en: 'Urothelium & Umbrella Cells (Uroplakins)', ar: 'الظهارة الانتقالية والخلايا المظلية'},
        description: {
          en: 'Large dome-shaped binucleate umbrella cells topped with rigid uroplakin plaques that flatten during bladder filling and seal against hypertonic urine.',
          ar: 'خلايا مظلية كبيرة تحوي صفائح يوروبلاكين عازلة تمنع نفاذ البول وتنفرش عند امتلاء المثانة.',
        },
        color: '#ec4899',
      },
      {
        id: 'bladder_lamina',
        label: {en: 'Lamina Propria & Submucosa', ar: 'الصفيحة المخصوصة وتحت المخاطية'},
        description: {
          en: 'Vascularized elastic connective tissue allowing mucosal rugae to flatten smoothly (absent/adherent at trigone).',
          ar: 'نسيج ضام مرن يسمح بانبساط طيات المثانة، ويكون ملتصقًا بإحكام عند المثلث.',
        },
        color: '#f59e0b',
      },
      {
        id: 'detrusor',
        label: {en: 'Detrusor Muscle (3 Interlacing Smooth Muscle Layers)', ar: 'العضلة الدافعة للبول (٣ طبقات متشابكة)'},
        description: {
          en: 'Inner longitudinal, thick middle circular, and outer longitudinal smooth muscle bundles contracting uniformly to empty urine.',
          ar: 'طبقات طولية داخلية ودائرية وسطى وطولية خارجية تنقبض بتناغم كامل لطرد البول.',
        },
        color: '#be123c',
      },
      {
        id: 'bladder_serosa',
        label: {en: 'Serosa (Superior) / Adventitia (Inferior)', ar: 'المصلية (أعلى) والبرانية (أسفل)'},
        description: {
          en: 'Peritoneum covers only the superior dome (serosa); anterior/lateral/base surfaces are surrounded by pelvic adventitia.',
          ar: 'يغطي الصفاق القبة العلوية فقط بينما تحيط البرانية ببقية الأوجه الحوضية.',
        },
        color: '#64748b',
      },
    ],
  },
];
