import {BiText} from '../types/anatomy';

export interface TeamMember {
  id: number;
  nameAr: string;
  nameEn: string;
  role?: BiText;
}

/**
 * Editable Project Configuration & Ownership Data
 * Students can update supervisor, academicYear, courseName, or enable a custom .glb model here.
 */
export const PROJECT_INFO = {
  appName: {
    en: 'RenalAtlas 3D',
    ar: 'أطلس الكلى والمسالك البولية ثلاثي الأبعاد',
  },
  projectTitle: {
    en: 'Interactive 3D Anatomy & Physiology Atlas of the Human Urinary System',
    ar: 'الأطلس التفاعلي ثلاثي الأبعاد لتشريح وفسيولوجيا الجهاز البولي البشري',
  },
  university: {
    en: 'Borg El Arab Technological University',
    ar: 'جامعة برج العرب التكنولوجية',
  },
  faculty: {
    en: 'Faculty of Health Sciences',
    ar: 'كلية العلوم الصحية',
  },
  department: {
    en: 'Healthcare Department',
    ar: 'قسم الرعاية الصحية',
  },

  // === EDITABLE PLACEHOLDERS FOR STUDENTS ===
  supervisor: {
    en: '[Supervisor Name Placeholder — Edit in src/data/projectInfo.ts]',
    ar: '[اسم المشرف الأكاديمي — يُعدّل من ملف src/data/projectInfo.ts]',
  },
  academicYear: {
    en: 'Academic Year: 2025 / 2026',
    ar: 'العام الجامعي: ٢٠٢٥ / ٢٠٢٦',
  },
  courseName: {
    en: 'Course: [Human Anatomy & Physiology / Graduation Project — Edit in src/data/projectInfo.ts]',
    ar: 'المقرر: [التشريح والفسيولوجيا / مشروع التخرج — يُعدّل من src/data/projectInfo.ts]',
  },

  // === EXACT STUDENT TEAM LIST ===
  teamMembers: [
    {id: 1, nameAr: 'محمد إسماعيل نصير', nameEn: 'Mohamed Ismail Nassir'},
    {id: 2, nameAr: 'عماد محمد عليز', nameEn: 'Emad Mohamed Aliz'},
    {id: 3, nameAr: 'فتحي محمد فتحي', nameEn: 'Fathy Mohamed Fathy'},
    {id: 4, nameAr: 'معاذ أحمد عطية', nameEn: 'Moaz Ahmed Attia'},
    {id: 5, nameAr: 'علاء مرضي', nameEn: 'Alaa Mardy'},
    {id: 6, nameAr: 'محمود موسى', nameEn: 'Mahmoud Moussa'},
    {id: 7, nameAr: 'محمد عبد المجيد', nameEn: 'Mohamed Abdelmageed'},
    {id: 8, nameAr: 'عبدالله شكشوك', nameEn: 'Abdullah Shakshouk'},
  ] as TeamMember[],

  thankYou: {
    title: {
      en: 'Acknowledgments & Gratitude',
      ar: 'شكر وتقدير',
    },
    body: {
      en: 'With sincere gratitude, we thank Borg El Arab Technological University, the Faculty of Health Sciences, and the Healthcare Department for fostering innovation and hands-on medical education. Our heartfelt appreciation goes to our respected supervisors and doctors for their continuous scientific guidance, and to our beloved families and friends whose unwavering patience, prayers, and encouragement made this physical and digital urinary system atlas possible.',
      ar: 'نتقدم بخالص الشكر وعظيم الامتنان إلى جامعة برج العرب التكنولوجية، وكلية العلوم الصحية، وقسم الرعاية الصحية على دعمهم المستمر للابتكار والتعليم الطبي التطبيقي. كما نوجه أسمى آيات التقدير لأساتذتنا ومشرفينا الأكارم على توجيههم العلمي الدائم، ولعائلاتنا الكريمة وأصدقائنا الذين كان لدعمهم وصبرهم ودعواتهم الفضل الأكبر في إخراج هذا المشروع التفاعلي والنموذج المجسم إلى النور.',
    },
    closing: {
      en: 'Made with dedication by the students of Borg El Arab Technological University, Faculty of Health Sciences, Healthcare Department.',
      ar: 'صُنع بكل إخلاص وتفانٍ بواسطة طلاب جامعة برج العرب التكنولوجية — كلية العلوم الصحية — قسم الرعاية الصحية.',
    },
  },

  references: [
    {
      title: 'Gray’s Anatomy: The Anatomical Basis of Clinical Practice (42nd Edition)',
      authors: 'Standring S. · Elsevier',
    },
    {
      title: 'Clinically Oriented Anatomy (9th Edition)',
      authors: 'Moore KL, Dalley AF, Agur AMR · Wolters Kluwer',
    },
    {
      title: 'Atlas of Human Anatomy (8th Edition)',
      authors: 'Netter FH · Elsevier',
    },
    {
      title: 'Guyton and Hall Textbook of Medical Physiology (14th Edition)',
      authors: 'Hall JE, Hall ME · Elsevier',
    },
    {
      title: 'Junqueira’s Basic Histology: Text and Atlas (16th Edition)',
      authors: 'Mescher AL · McGraw-Hill',
    },
    {
      title: 'Z-Anatomy: The Libre 3D Atlas of Human Anatomy (derived from BodyParts3D, DBCLS)',
      authors: 'Z-Anatomy Contributors & Mitsuhashi et al. · CC BY-SA 4.0',
    },
    {
      title: 'HuBMAP Human Reference Atlas (HRA) 3D Reference Organs (Visible Human Male Kidney v1.3 & Female Uterus)',
      authors: 'Browne K, Schlehlein H, et al. · NIH HuBMAP · CC BY 4.0',
    },
  ],

  disclaimer: {
    en: 'Educational Notice: This 3D atlas is developed strictly for medical and healthcare education alongside our physical teaching model. It does not replace clinical judgment, diagnostic testing, or professional medical advice.',
    ar: 'تنويه تعليمي: تم تطوير هذا الأطلس ثلاثي الأبعاد لأغراض التعليم الطبي والتمريضي المرافق للنموذج المجسم، ولا يُغني بأي حال عن الاستشارة الطبية المتخصصة أو التشخيص السريري.',
  },
};

/**
 * 3D Model Loading Configuration
 * Uses real open-source anatomical meshes extracted from Z-Anatomy (BodyParts3D)
 * and HuBMAP Human Reference Atlas (Visible Human Male Kidney & Female Pelvis) in `public/models/urinary_system.glb`.
 */
export const MODEL_CONFIG = {
  ENABLE_GLB_MODEL: true,
  GLB_MODEL_URL: '/models/urinary_system.glb',
  DRACO_DECODER_PATH: 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/',
  GLB_MESH_NAME_MAP: {
    kidney_right: 'kidney_right',
    kidney_r: 'kidney_right',
    right_kidney: 'kidney_right',
    kidney_left: 'kidney_left',
    kidney_l: 'kidney_left',
    left_kidney: 'kidney_left',
    renal_pelvis: 'renal_pelvis',
    calices: 'renal_pelvis',
    calyx: 'renal_pelvis',
    ureter_right: 'ureter_right',
    ureter_r: 'ureter_right',
    right_ureter: 'ureter_right',
    'right-ureter': 'ureter_right',
    ureter_left: 'ureter_left',
    ureter_l: 'ureter_left',
    left_ureter: 'ureter_left',
    'left-ureter': 'ureter_left',
    bladder: 'bladder',
    urinary_bladder: 'bladder',
    'urinary-bladder': 'bladder',
    urethra_male: 'urethra_male',
    urethra_female: 'urethra_female',
    urethra: 'urethra_male',
    prostate: 'prostate',
    seminal: 'prostate',
    uterus: 'uterus',
    vagina: 'uterus',
    ovary: 'uterus',
    adrenal_right: 'adrenal_right',
    suprarenal_gland_r: 'adrenal_right',
    adrenal_left: 'adrenal_left',
    suprarenal_gland_l: 'adrenal_left',
    abdominal_aorta: 'abdominal_aorta',
    aorta: 'abdominal_aorta',
    iliac_artery: 'abdominal_aorta',
    inferior_vena_cava: 'inferior_vena_cava',
    vena_cava: 'inferior_vena_cava',
    iliac_vein: 'inferior_vena_cava',
    testicular_vein: 'inferior_vena_cava',
    renal_vessels: 'renal_vessels',
    renal_artery: 'renal_vessels',
    renal_vein: 'renal_vessels',
    intrarenal: 'renal_vessels',
    suprarenal_artery: 'renal_vessels',
    skeleton_landmarks: 'skeleton_landmarks',
    vertebra: 'skeleton_landmarks',
    sacrum: 'skeleton_landmarks',
    coccyx: 'skeleton_landmarks',
    rib: 'skeleton_landmarks',
    hip_bone: 'skeleton_landmarks',
    muscles_landmarks: 'muscles_landmarks',
    psoas: 'muscles_landmarks',
    quadratus: 'muscles_landmarks',
    iliacus: 'muscles_landmarks',
    diaphragm: 'muscles_landmarks',
    surrounding_organs: 'surrounding_organs',
    liver: 'surrounding_organs',
    gallbladder: 'surrounding_organs',
    duodenum: 'surrounding_organs',
    colon: 'surrounding_organs',
    spleen: 'surrounding_organs',
    autonomic_nerves: 'autonomic_nerves',
    sympathetic: 'autonomic_nerves',
    nerve: 'autonomic_nerves',
  } as Record<string, string>,
};
