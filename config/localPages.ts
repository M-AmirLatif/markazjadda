export type LocalPageSlug =
  | "dent-repair-jeddah"
  | "oven-paint-jeddah"
  | "accident-repair-najm-jeddah"
  | "periodic-inspection-prep-jeddah";

export interface LocalPageCopy {
  seoTitle: string;
  seoDescription: string;
  badge: string;
  h1: string;
  lead: string;
  serviceSchemaName: string;
  serviceSchemaType: string;
  whatsappMsg: string;
  highlightsTitle: string;
  highlights: { title: string; desc: string }[];
  stepsTitle: string;
  steps: string[];
  areasTitle: string;
  areasNote: string;
  areas: string[];
  faqsTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export interface LocalPageConfig {
  slug: LocalPageSlug;
  heroMedia: {
    type: "image" | "video";
    src: string;
    poster?: string;
    altAr: string;
    altEn: string;
  };
  secondaryImage: {
    src: string;
    altAr: string;
    altEn: string;
  };
  ar: LocalPageCopy;
  en: LocalPageCopy;
}

export const localPages: Record<LocalPageSlug, LocalPageConfig> = {
  "dent-repair-jeddah": {
    slug: "dent-repair-jeddah",
    heroMedia: {
      type: "video",
      src: "/assets/videos/video_14.mp4",
      poster: "/assets/posters/video_14.webp",
      altAr: "إعادة بناء واستقامة الرفرف الخلفي بعد السمكرة وسحب الصدمة في مركز جدة",
      altEn: "Rear quarter panel realigned after collision dent repair at Markaz Jeddah",
    },
    secondaryImage: {
      src: "/assets/images/efb82417-e126-49d5-8a81-cfb4ad4662d2.webp",
      altAr: "عزل دقيق وتنعيم رفرف وباب سيارة دفع رباعي بعد السمكرة بجدة",
      altEn: "Precision masking and side panel smoothing after dent repair in Jeddah",
    },
    ar: {
      seoTitle: "سمكرة وتعديل صدمات السيارات بجدة | حي الأمير عبدالمجيد ومعارض الجوهرة",
      seoDescription:
        "ورشة مركز جدة لسمكرة السيارات وسحب الصدمات وتعديل الشاسيه في حي الأمير عبدالمجيد قرب حراج ومعارض الجوهرة والفحص الدوري بجدة. تواصل واتساب 0509025410.",
      badge: "ورشة سمكرة معتمدة بجدة",
      h1: "سمكرة وتعديل صدمات السيارات والشاسيه بجدة",
      lead: "إعادة أبعاد الهيكل وفواصل الأبواب والرفارف لمقاييس الوكالة الأصلية بأيدي فنيين ذوي خبرة في أشهر ورش جدة — في حي الأمير عبدالمجيد قرب معارض وحراج الجوهرة.",
      serviceSchemaName: "سمكرة وتعديل صدمات السيارات والشاسيه بجدة",
      serviceSchemaType: "Auto body dent repair and chassis straightening",
      whatsappMsg:
        "السلام عليكم، أرغب في الاستفسار عن خدمة سمكرة وتعديل صدمات السيارات في مركز جدة وسأرفق صور الصدمة.",
      highlightsTitle: "لماذا يختار أصحاب السيارات مركز جدة للسمكرة؟",
      highlights: [
        {
          title: "سحب صدمات دقيق دون إجهاد الصاج",
          desc: "أجهزة سحب ولحام نقطي وتشكيل يدوي يحافظ على متانة المعدن وخطوط الهيكل الأصلية.",
        },
        {
          title: "ضبط فواصل الأبواب والرفارف",
          desc: "مطابقة دقيقة لمقاييس المصنع للرفارف والأبواب والكبوت والشنطة قبل مرحلة المعجون والرش.",
        },
        {
          title: "أسعار واضحة تبدأ من ~2,000 ريال",
          desc: "تعتمد التكلفة على حجم الصدمة وموديل وحالة السيارة بعد المعاينة عبر واتساب أو في الورشة.",
        },
      ],
      stepsTitle: "خطوات السمكرة في ورشة مركز جدة",
      steps: [
        "فحص عمق الصدمة ونقاط ارتكاز الشاسيه وتحديد القطع المتضررة بدقة",
        "فك الأجزاء المتأثرة وسحب الصدمة وتعديل الصاج والمعدن باحترافية",
        "وزن الفواصل والخطوط الجانبية للأبواب والرفارف والصدامات",
        "صنفرة وتأسيس السطح بمعجون وطبقات حماية ضد الصدأ قبل الرش داخل الفرن",
      ],
      areasTitle: "نخدم جميع أحياء جنوب ووسط جدة",
      areasNote:
        "موقعنا في جوهرة معارض السيارات، حي الأمير عبدالمجيد، جدة 22333 — بجوار مطعم تميس هاوس ومحطة الفحص الدوري.",
      areas: [
        "حي الأمير عبدالمجيد",
        "معارض وحراج الجوهرة",
        "الوزيرية",
        "السنابل",
        "الخمرة",
        "الإسكان",
        "العدل",
        "الجامعة",
      ],
      faqsTitle: "أسئلة شائعة عن السمكرة بجدة",
      faqs: [
        {
          q: "كم يستغرق تعديل صدمة باب أو رفرف في مركز جدة؟",
          a: "الصدمات الخفيفة والمتوسطة تستغرق عادة من 1 إلى 2 يوم عمل، أما الصدمات القوية وتعديل الشاسيه فقد تستغرق من 2 إلى 4 أيام عمل.",
        },
        {
          q: "هل يمكن إرسال صور الصدمة عبر واتساب قبل زيارة الورشة؟",
          a: "نعم، صوّر الصدمة من زوايا واضحة وأرسلها على 0509025410 لمناقشة تفاصيل العمل والموعد المناسب مباشرة مع الفني.",
        },
        {
          q: "هل تستقبلون سيارات الحوادث بإذن إصلاح نجم أو المرور؟",
          a: "نعم، نستقبل السيارات التي لديها إذن إصلاح رسمي صادر من نجم أو المرور (منصة ارتح) مع التوثيق الكامل.",
        },
      ],
      ctaTitle: "عندك صدمة أو طعجة في سيارتك؟",
      ctaSubtitle:
        "أرسل صور السيارة الآن عبر واتساب أو تفضل بزيارتنا في حي الأمير عبدالمجيد قرب معارض الجوهرة.",
    },
    en: {
      seoTitle: "Car Dent Repair & Chassis Straightening in Jeddah | Markaz Jeddah",
      seoDescription:
        "Expert auto body dent repair, collision straightening, and panel alignment in Prince Abdulmajeed, Jeddah near Al Jawharah Car Showrooms. Call/WhatsApp +966 50 902 5410.",
      badge: "Trusted Body Shop in Jeddah",
      h1: "Car Dent Repair & Chassis Straightening in Jeddah",
      lead: "Restoring factory body lines, panel gaps, and structural alignment by experienced craftsmen — located in Prince Abdulmajeed near Al Jawharah Car Showrooms and Periodic Inspection.",
      serviceSchemaName: "Auto Body Dent Repair & Chassis Straightening in Jeddah",
      serviceSchemaType: "Auto body dent repair and chassis straightening",
      whatsappMsg:
        "Hello Markaz Jeddah, I would like to inquire about car dent repair and will send photos of the damage.",
      highlightsTitle: "Why Choose Markaz Jeddah for Dent Repair?",
      highlights: [
        {
          title: "Precision Pulling Without Metal Fatigue",
          desc: "Hydraulic pulling, spot welding, and skilled metal shaping that preserve factory body contours.",
        },
        {
          title: "Factory Panel Gap Alignment",
          desc: "Accurate alignment of doors, fenders, hoods, trunks, and bumpers prior to primer and paint.",
        },
        {
          title: "Transparent Starting Pricing (~2,000 SAR)",
          desc: "Final quote depends on vehicle condition, car model, and collision depth after inspection.",
        },
      ],
      stepsTitle: "Our Body Repair Process",
      steps: [
        "Detailed damage assessment and chassis measurement",
        "Disassembly, dent pulling, and sheet metal straightening",
        "Door, fender, and bumper gap tolerance calibration",
        "Surface sanding and anti-rust primer foundation before oven painting",
      ],
      areasTitle: "Serving South & Central Jeddah Neighborhoods",
      areasNote:
        "Located in Johra Marat Siarat, Prince Abdulmajeed, Jeddah 22333 — next to Tamees House and near the Periodic Inspection station.",
      areas: [
        "Prince Abdulmajeed",
        "Al Jawharah Showrooms",
        "Al Waziriyah",
        "Al Sanabel",
        "Al Khumrah",
        "Al Iskan",
        "Al Adl",
        "Al Jamiah",
      ],
      faqsTitle: "Common Questions About Dent Repair in Jeddah",
      faqs: [
        {
          q: "How long does a door or fender dent repair take?",
          a: "Minor dents usually take 1–2 working days. Major collision and chassis straightening typically take 2–4 working days.",
        },
        {
          q: "Can I send damage photos on WhatsApp first?",
          a: "Yes — take clear photos from multiple angles and send them to +966 50 902 5410 to discuss repair options and timing directly.",
        },
        {
          q: "Do you accept Najm and Moroor repair permits?",
          a: "Yes, we process collision repairs under official Najm and Moroor (Ertah) vehicle repair permits.",
        },
      ],
      ctaTitle: "Need Dent or Collision Repair in Jeddah?",
      ctaSubtitle:
        "Send photos on WhatsApp now or visit our workshop in Prince Abdulmajeed near Al Jawharah Car Showrooms.",
    },
  },

  "oven-paint-jeddah": {
    slug: "oven-paint-jeddah",
    heroMedia: {
      type: "video",
      src: "/assets/videos/video_21.mp4",
      poster: "/assets/posters/video_21.webp",
      altAr: "رش بوية فرن حراري وطبقة لمعان داخل كبينة معزولة في مركز جدة",
      altEn: "Oven-baked spray painting inside the sealed booth at Markaz Jeddah",
    },
    secondaryImage: {
      src: "/assets/images/6732e1e0-8650-4635-9245-d76bbeda1997.webp",
      altAr: "لمعة ونعومة بوية جانب السيارة بعد الرش بالفرن والمعالجة بجدة",
      altEn: "High-gloss side panel finish after oven-baked painting in Jeddah",
    },
    ar: {
      seoTitle: "رش بوية فرن سيارات بضمان سنتين بجدة | مركز جدة للدهانات",
      seoDescription:
        "رش بوية فرن حراري للسيارات داخل كبينة معزولة خالية من الغبار مع مطابقة كود اللون وضمان سنتين ضد التقشير والبهتان في حي الأمير عبدالمجيد بجدة. 0509025410.",
      badge: "ضمان سنتين على بوية الفرن",
      h1: "رش بوية فرن للسيارات بضمان سنتين بجدة",
      lead: "كبينة بوية فرن معزولة بنظام فلترة هواء، دهانات عالمية (كابسي، سيكنز، PPG، ستاندوكس)، ومطابقة دقيقة لكود لون الوكالة مع ضمان معتمد لمدة سنتين ضد التقشير والبهتان.",
      serviceSchemaName: "رش بوية فرن للسيارات بضمان سنتين بجدة",
      serviceSchemaType: "Automotive oven-baked spray painting",
      whatsappMsg:
        "السلام عليكم، أرغب في الاستفسار عن رش بوية فرن (قطعة أو كامل السيارة) في مركز جدة.",
      highlightsTitle: "مزايا دهان وبوية الفرن في مركز جدة",
      highlights: [
        {
          title: "ضمان سنتين معتمد على بوية الفرن",
          desc: "ضمان ضد التقشير وتغير اللون وانطفاء اللمعة بفضل المعالجة الحرارية المتوازنة داخل الفرن.",
        },
        {
          title: "مطابقة كود لون الوكالة بدقة",
          desc: "تركيب وتطابق درجات اللون الأصلية باستخدام دهانات كابسي وسيكنز وبي بي جي وستاندوكس وناشيونال.",
        },
        {
          title: "كبينة فرن معزولة ضد الغبار",
          desc: "عزل كامل للزجاج والكروم والإطارات والرش في بيئة نظيفة تعطي لمعاناً كريستالياً (روغن 2K).",
        },
      ],
      stepsTitle: "مراحل رش بوية الفرن بالورشة",
      steps: [
        "استخراج كود لون السيارة الأصلي ومطابقة الدرجة بدقة عالية",
        "تغطية وعزل الزجاج والكروم والعجلات بأوراق عزل مخصصة",
        "رش طبقات البرايمر والأساس واللون داخل كبينة بوية الفرن المعزولة",
        "رش الورنيش الكريستالي اللامع (2K Clear Coat) والتجفيف الحراري المتوازن",
      ],
      areasTitle: "أقرب ورشة بوية فرن لأحياء جنوب جدة ومعارض الجوهرة",
      areasNote:
        "مثالي لتجديد السيارات قبل البيع أو بعد الشراء من معارض وحراج الجوهرة، مع قبول مدى وشبكة وApple Pay وتحويل الأهلي SNB وكاش.",
      areas: [
        "حي الأمير عبدالمجيد",
        "حراج ومعارض الجوهرة",
        "الوزيرية",
        "السنابل",
        "الخمرة",
        "الإسكان",
        "العدل",
        "جنوب جدة",
      ],
      faqsTitle: "أسئلة شائعة عن بوية الفرن",
      faqs: [
        {
          q: "كم مدة رش قطعة واحدة أو رش كامل السيارة؟",
          a: "رش قطعة واحدة (رفرف، باب، أو صدام) يستغرق عادة 1–2 يوم عمل. رش كامل السيارة بوية فرن مع روغن كريستالي يستغرق 4–6 أيام عمل.",
        },
        {
          q: "ماذا يشمل ضمان السنتين على بوية الفرن؟",
          a: "يشمل ضماناً لمدة سنتين ضد التقشير وتغير اللون وبهتان اللمعة والفقاعات تحت الاستخدام الطبيعي.",
        },
        {
          q: "ما هي ماركات الدهانات التي تستخدمونها؟",
          a: "نستخدم أشهر الماركات العالمية المعتمدة: كابسي (Kapci)، سيكنز (Sikkens)، بي بي جي (PPG)، ستاندوكس (Standox)، وناشيونال.",
        },
      ],
      ctaTitle: "تبغى ترجع لمعة الوكالة لسيارتك؟",
      ctaSubtitle:
        "أرسل صورة السيارة ونوعها وموديلها عبر واتساب للحصول على رد مباشر من فني الدهان.",
    },
    en: {
      seoTitle: "Oven-Baked Car Painting in Jeddah (2-Year Warranty) | Markaz Jeddah",
      seoDescription:
        "Dust-free oven-baked car painting in Jeddah with exact factory color matching, Kapci/Sikkens/PPG paints, and a 2-year warranty. Located in Prince Abdulmajeed.",
      badge: "2-Year Oven Paint Warranty",
      h1: "Oven-Baked Car Painting in Jeddah — 2-Year Warranty",
      lead: "Sealed filtered spray booth, world-renowned paint brands (Kapci, Sikkens, PPG, Standox), exact color-code matching, and a full 2-year warranty against peeling and fading.",
      serviceSchemaName: "Oven-Baked Car Spray Painting in Jeddah",
      serviceSchemaType: "Automotive oven-baked spray painting",
      whatsappMsg:
        "Hello Markaz Jeddah, I would like to inquire about oven-baked painting (single panel or full car).",
      highlightsTitle: "Why Paint Your Car at Markaz Jeddah?",
      highlights: [
        {
          title: "2-Year Official Paint Warranty",
          desc: "Coverage against peeling, color fading, bubbling, and clear coat failure.",
        },
        {
          title: "Exact Factory Color Matching",
          desc: "Accurate formulation using Kapci, Sikkens, PPG, Standox, and National automotive paints.",
        },
        {
          title: "Dust-Free Sealed Baking Booth",
          desc: "Complete masking and thermal curing for a showroom-grade 2K crystal clear coat finish.",
        },
      ],
      stepsTitle: "Our Oven Painting Process",
      steps: [
        "Factory paint-code lookup and precise tint formulation",
        "Full masking of glass, chrome trims, lights, and wheels",
        "Primer and base-coat application inside the sealed oven booth",
        "2K high-solid clear coat application and uniform thermal curing",
      ],
      areasTitle: "Conveniently Located Near Al Jawharah Car Showrooms",
      areasNote:
        "Ideal for refreshing vehicles before selling or after buying at Al Jawharah showrooms. We accept Mada, Shabka POS, Apple Pay, SNB transfer, and Cash.",
      areas: [
        "Prince Abdulmajeed",
        "Al Jawharah Showrooms",
        "Al Waziriyah",
        "Al Sanabel",
        "Al Khumrah",
        "Al Iskan",
        "Al Adl",
        "South Jeddah",
      ],
      faqsTitle: "Oven Painting FAQs",
      faqs: [
        {
          q: "How long does single-panel vs. full-car painting take?",
          a: "A single panel typically takes 1–2 working days. A full car oven-baked respray with Rogan clear coat takes 4–6 working days.",
        },
        {
          q: "What does the 2-year warranty cover?",
          a: "Peeling, color fading, bubbling, and clear coat failure under normal driving conditions.",
        },
        {
          q: "Which paint brands do you use?",
          a: "We use Kapci Coatings, Sikkens, PPG Automotive, Standox, and National Paints.",
        },
      ],
      ctaTitle: "Want Your Car Looking Showroom Fresh?",
      ctaSubtitle:
        "Send your car photos, make, and model on WhatsApp to speak directly with our paint specialist.",
    },
  },

  "accident-repair-najm-jeddah": {
    slug: "accident-repair-najm-jeddah",
    heroMedia: {
      type: "video",
      src: "/assets/videos/video_12.mp4",
      poster: "/assets/posters/video_12.webp",
      altAr: "معاينة وإصلاح صدمة حادث خلفية بموجب إذن إصلاح رسمي في مركز جدة",
      altEn: "Collision accident repair under official Najm/Moroor permit at Markaz Jeddah",
    },
    secondaryImage: {
      src: "/assets/images/ed5239e0-4a12-4d4e-ad00-eae927d61f6d.webp",
      altAr: "إصلاح صدمة حادث للرفرف والصدام الخلفي لسيارة هيونداي بجدة",
      altEn: "Rear quarter panel and bumper accident repair on Hyundai in Jeddah",
    },
    ar: {
      seoTitle: "ورشة إصلاح حوادث نجم والمرور وإذن إصلاح جنوب جدة | مركز جدة",
      seoDescription:
        "ورشة معتمدة لإصلاح صدمات الحوادث بموجب إذن إصلاح رسمي من نجم والمرور (منصة ارتح) في جنوب جدة — حي الأمير عبدالمجيد. توثيق كامل وفاتورة رسمية. 0509025410.",
      badge: "إذن إصلاح رسمي: نجم / المرور / ارتح",
      h1: "إصلاح حوادث نجم والمرور وإذن إصلاح جنوب جدة",
      lead: "نستقبل المركبات المتضررة من الحوادث وفق الإجراءات النظامية المعتمدة (سجل تجاري 7040610946) مع توثيق رقم اللوحة، قراءة العداد، 5 صور للمركبة، والفاتورة المعتمدة.",
      serviceSchemaName: "إصلاح حوادث السيارات بإذن إصلاح نجم والمرور بجدة",
      serviceSchemaType: "Accident collision repair with official government permit",
      whatsappMsg:
        "السلام عليكم، لدي إذن إصلاح رسمي (نجم / المرور / ارتح) وأرغب في التنسيق لإصلاح سيارتي في مركز جدة.",
      highlightsTitle: "لماذا تختار مركز جدة لحالات الحوادث؟",
      highlights: [
        {
          title: "سجل تجاري موثّق وإجراءات نظامية",
          desc: "سجل تجاري رقم 7040610946 واستقبال رسمي لأذونات الإصلاح الصادرة من المرور ونجم ومنصة ارتح.",
        },
        {
          title: "توثيق شامل يحمي حقوقك",
          desc: "مطابقة رقم اللوحة، تسجيل قراءة العداد (كم)، التقاط 5 صور شاملة لأضرار المركبة، وتقدير رسمي معتمد.",
        },
        {
          title: "إصلاح متكامل في مكان واحد",
          desc: "سمكرة وشاسيه + بوية فرن بضمان سنتين + كهرباء وأنوار + ميكانيكا بعد الحادث تحت إشراف مباشر.",
        },
      ],
      stepsTitle: "3 خطوات لإصلاح سيارتك بإذن الإصلاح",
      steps: [
        "أصدر إذن الإصلاح إلكترونياً عبر تطبيق أبشر (للمرور) أو تطبيق نجم (ارتح)",
        "أرسل رقم إذن الإصلاح وصور الصدمة لمركز جدة عبر واتساب 0509025410",
        "إحضار السيارة للتوثيق النظامي (اللوحة، العداد، 5 صور) والبدء بالسمكرة وبوية الفرن",
      ],
      areasTitle: "نخدم حالات الحوادث في جنوب ووسط جدة",
      areasNote:
        "قريبون من معارض الجوهرة ومحطة الفحص الدوري في حي الأمير عبدالمجيد، جدة 22333.",
      areas: [
        "حي الأمير عبدالمجيد",
        "الوزيرية",
        "السنابل",
        "الخمرة",
        "حي الجوهرة",
        "الإسكان",
        "العدل",
        "جنوب جدة",
      ],
      faqsTitle: "أسئلة شائعة عن إذن الإصلاح والحوادث",
      faqs: [
        {
          q: "هل يشترط مراجعة المرور للحصول على إذن الإصلاح؟",
          a: "لا، يتم إصدار إذن الإصلاح إلكترونياً عبر تطبيق أبشر أو تطبيق نجم بسهولة، وبعدها تتواصل معنا مباشرة.",
        },
        {
          q: "ما البيانات التي توثقونها عند استلام السيارة؟",
          a: "نوثق رقم اللوحة، قراءة العداد (كم)، 5 صور شاملة للمركبة وأماكن الضرر، وقيمة وتكاليف الإصلاح المعتمدة.",
        },
        {
          q: "هل تشمل أعمالكم كهرباء وأنوار السيارة المتضررة بالحادث؟",
          a: "نعم، نصلح الضفائر والإسطبات والأنوار والحساسات وأي أعطال ميكانيكية ناتجة عن الصدمة في نفس الورشة.",
        },
      ],
      ctaTitle: "معك إذن إصلاح من نجم أو المرور؟",
      ctaSubtitle:
        "أرسل رقم الإذن مع صور السيارة عبر واتساب وسننسق معك الاستلام والتنفيذ فوراً.",
    },
    en: {
      seoTitle: "Najm & Moroor Accident Repair Permits in South Jeddah | Markaz Jeddah",
      seoDescription:
        "Licensed collision repair workshop (CR 7040610946) accepting official Najm, Moroor & Ertah vehicle repair permits in Prince Abdulmajeed, South Jeddah. +966 50 902 5410.",
      badge: "Official Permits: Najm / Moroor / Ertah",
      h1: "Accident Repair & Official Permits (Najm / Moroor) in South Jeddah",
      lead: "Authorized collision repair under Saudi Commercial Registration 7040610946 with full documentation: plate verification, odometer reading, 5 inspection photos, and approved repair invoice.",
      serviceSchemaName: "Collision Accident Repair Under Official Permit in Jeddah",
      serviceSchemaType: "Accident collision repair with official government permit",
      whatsappMsg:
        "Hello Markaz Jeddah, I have an official repair permit (Najm / Moroor / Ertah) and want to schedule my car repair.",
      highlightsTitle: "Why Bring Accident Claims to Markaz Jeddah?",
      highlights: [
        {
          title: "Licensed & Compliant (CR 7040610946)",
          desc: "Official processing for repair permits issued via Absher (Moroor), Najm, and the Ertah portal.",
        },
        {
          title: "Complete Case Documentation",
          desc: "License plate verification, mileage recording, 5 full-angle damage photos, and official invoicing.",
        },
        {
          title: "Complete Post-Accident Repair Under One Roof",
          desc: "Bodywork, chassis alignment, oven paint (2-year warranty), lights, wiring, and mechanical repairs.",
        },
      ],
      stepsTitle: "3 Simple Steps for Permit Repairs",
      steps: [
        "Issue your repair permit online via Absher (Moroor) or the Najm app (Ertah)",
        "Send your permit number and damage photos to +966 50 902 5410 on WhatsApp",
        "Drop off the car for documentation (plate, mileage, 5 photos) and start repair",
      ],
      areasTitle: "Serving Collision Cases Across South & Central Jeddah",
      areasNote:
        "Located in Johra Marat Siarat, Prince Abdulmajeed, Jeddah 22333 — near Al Jawharah showrooms and Periodic Inspection.",
      areas: [
        "Prince Abdulmajeed",
        "Al Waziriyah",
        "Al Sanabel",
        "Al Khumrah",
        "Al Jawharah",
        "Al Iskan",
        "Al Adl",
        "South Jeddah",
      ],
      faqsTitle: "Repair Permit FAQs",
      faqs: [
        {
          q: "Do I need to visit the traffic department for a permit?",
          a: "No — permits can be issued electronically via Absher or the Najm app before contacting our workshop.",
        },
        {
          q: "What documentation do you record at drop-off?",
          a: "We record the license plate, odometer mileage, 5 comprehensive damage photos, and the approved repair estimate.",
        },
        {
          q: "Do you also fix damaged headlights and wiring after a crash?",
          a: "Yes — we handle electrical harnesses, headlights, taillights, sensors, and post-collision mechanical work in-house.",
        },
      ],
      ctaTitle: "Have a Najm or Moroor Repair Permit?",
      ctaSubtitle:
        "Send your permit number and vehicle photos on WhatsApp and we will coordinate drop-off right away.",
    },
  },

  "periodic-inspection-prep-jeddah": {
    slug: "periodic-inspection-prep-jeddah",
    heroMedia: {
      type: "image",
      src: "/assets/images/fd1f83a5-e84b-43f4-a7e9-1b8de64f0e77.webp",
      altAr: "وزن صدر السيارة وتركيب الإضاءات وتجهيز الكهرباء قبل الفحص الدوري بجدة",
      altEn: "Front alignment, headlights, and electrical prep for Saudi Periodic Inspection in Jeddah",
    },
    secondaryImage: {
      src: "/assets/images/40bfa9c0-a5d6-44e1-87f3-ea5535803094.webp",
      altAr: "معدات الميكانيكا والورشة لتجهيز السيارات للفحص الدوري بجدة",
      altEn: "Workshop mechanical tools and equipment for Periodic Inspection preparation in Jeddah",
    },
    ar: {
      seoTitle: "تجهيز السيارة للفحص الدوري وميكانيكا وكهرباء بجدة | مركز جدة",
      seoDescription:
        "أقرب ورشة لتجهيز السيارة للفحص الدوري بجدة — إصلاح العضلات، الفرامل، الأنوار، الكهرباء، والصدمات قبل دخول محطة الفحص الدوري في حي الأمير عبدالمجيد. 0509025410.",
      badge: "قرب محطة الفحص الدوري بجدة",
      h1: "تجهيز السيارة للفحص الدوري وميكانيكا وكهرباء بجدة",
      lead: "قبل ما تدخل محطة الفحص الدوري أو بعد أي ملاحظة في تقرير الفحص، نجهز لك السيارة (عضلات، مقصات، فرامل، أنوار، كهرباء، وهيكل) لتجتاز الفحص من المرة الأولى.",
      serviceSchemaName: "تجهيز السيارة للفحص الدوري وميكانيكا وكهرباء بجدة",
      serviceSchemaType: "Periodic vehicle inspection preparation, mechanical and electrical repair",
      whatsappMsg:
        "السلام عليكم، أرغب في فحص وتجهيز سيارتي للفحص الدوري في مركز جدة (ميكانيكا / كهرباء / أنوار).",
      highlightsTitle: "كل متطلبات الفحص الدوري في مكان واحد",
      highlights: [
        {
          title: "صيانة العضلات ونظام التعليق والفرامل",
          desc: "فحص وإصلاح المساعدات والمقصات والأذرعة والقطع الاستهلاكية ووزن استقامة السيارة.",
        },
        {
          title: "كهرباء وإضاءات وأنوار أمامية وخلفية",
          desc: "إصلاح الإشارات وأنوار الفرامل والالتماسات ووزن مستوى الإضاءة وتثبيت الإسطبات.",
        },
        {
          title: "موقع قريب جداً من محطة الفحص الدوري",
          desc: "وفّر وقتك — في حي الأمير عبدالمجيد بجوار تميس هاوس وعلى مقربة مباشرة من محطة الفحص الدوري بجدة.",
        },
      ],
      stepsTitle: "ماذا نفحص قبل دخول الفحص الدوري؟",
      steps: [
        "فحص أسفل السيارة والعضلات والمقصات والقطع الاستهلاكية والفرامل",
        "التحقق من سلامة الأنوار الأمامية والخلفية والإشارات وأنوار الفرامل",
        "فحص الأعطال الكهربائية والحساسات وتثبيت الصدامات والمرايات",
        "إصلاح أي ملاحظة مسجلة في ورقة الفحص الدوري لإعادة الفحص بثقة",
      ],
      areasTitle: "أقرب ورشة فحص دوري لأحياء جنوب جدة",
      areasNote:
        "في جوهرة معارض السيارات، حي الأمير عبدالمجيد، جدة 22333 — خطوات من محطة الفحص الدوري ومعارض الجوهرة.",
      areas: [
        "محطة الفحص الدوري",
        "حي الأمير عبدالمجيد",
        "معارض الجوهرة",
        "الوزيرية",
        "السنابل",
        "الخمرة",
        "الإسكان",
        "الجامعة",
      ],
      faqsTitle: "أسئلة شائعة عن تجهيز الفحص الدوري",
      faqs: [
        {
          q: "عندى ملاحظة من الفحص الدوري (أنوار أو عضلات أو صدمة) — تصلحونها؟",
          a: "نعم، أرسل صورة ورقة الملاحظات عبر واتساب على 0509025410 ونجهز السيارة لإعادة الفحص بسرعة.",
        },
        {
          q: "هل تصلحون الميكانيكا والكهرباء بالإضافة للسمكرة والبوية؟",
          a: "نعم، مركز جدة يضم جميع الخدمات الأربع المعتمدة على لوحة الورشة: سمكرة، بوية فرن، ميكانيكي، وكهربائي.",
        },
        {
          q: "ما هي أوقات العمل؟",
          a: "من السبت إلى الخميس 9:00 صباحاً – 10:00 مساءً، والجمعة بعد صلاة العصر (5:00 م – 10:00 م).",
        },
      ],
      ctaTitle: "ناوي تفحص سيارتك اليوم أو عليك إعادة فحص؟",
      ctaSubtitle:
        "أرسل صورة ملاحظات الفحص عبر واتساب أو تفضل بزيارتنا قرب محطة الفحص الدوري بجدة.",
    },
    en: {
      seoTitle: "Periodic Inspection (Fahas) Prep, Mechanical & Electrical | Markaz Jeddah",
      seoDescription:
        "Get your car ready for Saudi Periodic Inspection (Fahas) right near the Jeddah inspection station: suspension, brakes, lights, electrical & body repair. +966 50 902 5410.",
      badge: "Near Jeddah Periodic Inspection Station",
      h1: "Periodic Inspection (Fahas) Prep, Mechanical & Electrical in Jeddah",
      lead: "Pass Saudi Periodic Inspection on the first try — suspension, brakes, steering, headlights, electrical faults, and body issues fixed right near the Jeddah Fahas station.",
      serviceSchemaName: "Periodic Inspection Preparation, Mechanical & Electrical Repair in Jeddah",
      serviceSchemaType: "Periodic vehicle inspection preparation, mechanical and electrical repair",
      whatsappMsg:
        "Hello Markaz Jeddah, I would like to prepare my car for Periodic Inspection (Fahas).",
      highlightsTitle: "Everything You Need to Pass Fahas",
      highlights: [
        {
          title: "Suspension, Steering & Brakes",
          desc: "Underbody inspection, bushings, control arms, brake servicing, and alignment adjustments.",
        },
        {
          title: "Headlights, Taillights & Auto Electrical",
          desc: "Turn signals, brake lights, wiring harness fixes, battery/sensor checks, and headlamp alignment.",
        },
        {
          title: "Minutes From the Inspection Station",
          desc: "Located in Prince Abdulmajeed next to Tamees House, right near Jeddah's Periodic Inspection hub.",
        },
      ],
      stepsTitle: "Pre-Inspection Checklist",
      steps: [
        "Underbody check of suspension, bushings, linkages, and braking system",
        "Full test of headlights, taillights, brake lights, and turn signals",
        "Electrical diagnostics, sensors, mirrors, and bumper mounting check",
        "Targeted fixes for any failed Fahas report notes so you re-test with confidence",
      ],
      areasTitle: "Serving Drivers Near Jeddah Fahas & South Jeddah",
      areasNote:
        "Located in Johra Marat Siarat, Prince Abdulmajeed, Jeddah 22333 — close to the Periodic Inspection station and Al Jawharah showrooms.",
      areas: [
        "Periodic Inspection (Fahas)",
        "Prince Abdulmajeed",
        "Al Jawharah Showrooms",
        "Al Waziriyah",
        "Al Sanabel",
        "Al Khumrah",
        "Al Iskan",
        "Al Jamiah",
      ],
      faqsTitle: "Periodic Inspection Prep FAQs",
      faqs: [
        {
          q: "Can you fix items listed on my failed Fahas report?",
          a: "Yes — send a photo of your report on WhatsApp (+966 50 902 5410) and we will prepare your car for re-inspection quickly.",
        },
        {
          q: "Do you handle mechanical and electrical work as well as body repair?",
          a: "Yes, Markaz Jeddah covers all four workshop services: Dent Repair, Oven Paint, Mechanical Repair, and Auto Electrical.",
        },
        {
          q: "What are your working hours?",
          a: "Saturday–Thursday: 9:00 AM – 10:00 PM | Friday: 5:00 PM – 10:00 PM (After Asr).",
        },
      ],
      ctaTitle: "Heading to Periodic Inspection or Re-Test?",
      ctaSubtitle:
        "Send your Fahas report photo on WhatsApp or visit us near the Jeddah inspection station.",
    },
  },
};

export const localPageSlugs: LocalPageSlug[] = [
  "dent-repair-jeddah",
  "oven-paint-jeddah",
  "accident-repair-najm-jeddah",
  "periodic-inspection-prep-jeddah",
];
