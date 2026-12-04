import type { Specialization } from '../../types/techpath';

export const part1Specializations: Specialization[] = [
  {
    id: 'iot',
    slug: 'iot',
    iconName: 'Cpu',
    accentColor: '#22D3EE',
    accentGlow: 'rgba(34, 211, 238, 0.18)',
    name: {
      en: 'Internet of Things (IoT)',
      ar: 'إنترنت الأشياء (IoT)',
    },
    shortDescription: {
      en: 'Connect physical sensors, microcontrollers, and embedded systems to cloud networks to build smart environments.',
      ar: 'ربط الحساسات الفيزيائية والمتحكمات الدقيقة والأنظمة المدمجة بالشبكات السحابية لبناء بيئات ذكية.',
    },
    keySkills: {
      en: ['Embedded C/C++', 'MQTT & HTTP', 'Arduino & ESP32', 'Sensor Integration', 'Edge Computing'],
      ar: ['لغة C/C++ للأنظمة المدمجة', 'بروتوكولات MQTT وHTTP', 'Arduino وESP32', 'دمج الحساسات', 'الحوسبة الطرفية'],
    },
    relatedSlugs: ['networking', 'cybersecurity', 'ai-development'],
    introduction: {
      overview: {
        en: 'The Internet of Things (IoT) bridges the physical and digital worlds by embedding sensors, actuators, and microcontrollers into everyday devices that collect, exchange, and act on data over networks.',
        ar: 'يربط إنترنت الأشياء (IoT) العالم المادي بالعالم الرقمي عبر تضمين الحساسات والمشغلات والمتحكمات الدقيقة في الأجهزة اليومية لجمع البيانات وتبادلها واتخاذ قرارات ذكية عبر الشبكات.',
      },
      importance: {
        en: 'IoT powers smart campuses, precision agriculture, industrial automation, healthcare monitoring, and energy management—making it a cornerstone of modern digital infrastructure.',
        ar: 'يدعم إنترنت الأشياء المدن والجامعات الذكية، والزراعة الدقيقة، والأتمتة الصناعية، ومراقبة الرعاية الصحية، وإدارة الطاقة، مما يجعله ركيزة أساسية للبنية التحتية الرقمية الحديثة.',
      },
      applications: {
        en: [
          'Smart campus energy & classroom monitoring',
          'Automated irrigation and environmental sensing',
          'Wearable health & fitness telemetry',
          'Industrial predictive maintenance',
        ],
        ar: [
          'مراقبة الطاقة والقاعات الدراسية في الحرم الجامعي الذكي',
          'الري الآلي واستشعار البيئة',
          'الأجهزة القابلة للارتداء لمراقبة الصحة',
          'الصيانة التنبؤية في المصانع',
        ],
      },
    },
    careers: [
      {
        title: { en: 'IoT Systems Engineer', ar: 'مهندس أنظمة إنترنت الأشياء' },
        description: {
          en: 'Designs end-to-end hardware, firmware, and cloud connectivity architectures for connected products.',
          ar: 'يصمم البنية المتكاملة للأجهزة والبرمجيات الثابتة والاتصال السحابي للمنتجات المتصلة.',
        },
      },
      {
        title: { en: 'Embedded Firmware Developer', ar: 'مطور برمجيات الأنظمة المدمجة' },
        description: {
          en: 'Writes low-level C/C++ or MicroPython code running directly on microcontrollers.',
          ar: 'يكتب برمجيات منخفضة المستوى بلغة C/C++ أو MicroPython تعمل مباشرة على المتحكمات الدقيقة.',
        },
      },
      {
        title: { en: 'IoT Solutions Architect', ar: 'مهندس معمارية حلول IoT' },
        description: {
          en: 'Selects communication protocols, cloud brokers, and security models for large-scale deployments.',
          ar: 'يختار بروتوكولات الاتصال والمنصات السحابية ونماذج الأمان للمشاريع واسعة النطاق.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Hardware & Electronics', ar: 'العتاد والإلكترونيات' },
        importance: 'Core',
        items: {
          en: ['Microcontrollers (ESP32, Arduino, STM32)', 'Digital/Analog Sensors', 'GPIO, I2C, SPI, UART'],
          ar: ['المتحكمات الدقيقة (ESP32, Arduino, STM32)', 'الحساسات الرقمية والتناظرية', 'واجهات GPIO وI2C وSPI وUART'],
        },
      },
      {
        category: { en: 'Connectivity & Protocols', ar: 'الاتصال والبروتوكولات' },
        importance: 'Core',
        items: {
          en: ['MQTT', 'HTTP/REST', 'Wi-Fi & Bluetooth Low Energy (BLE)', 'LoRaWAN basics'],
          ar: ['بروتوكول MQTT', 'HTTP/REST', 'شبكات Wi-Fi وBLE', 'أساسيات LoRaWAN'],
        },
      },
      {
        category: { en: 'Cloud & Security', ar: 'السحابة والأمان' },
        importance: 'Important',
        items: {
          en: ['TLS/SSL for IoT', 'Time-series dashboards', 'Over-the-Air (OTA) updates'],
          ar: ['تشفير TLS/SSL لإنترنت الأشياء', 'لوحات بيانات السلاسل الزمنية', 'التحديثات الهوائية OTA'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'C / C++', usage: { en: 'Primary languages for Arduino, ESP-IDF, and real-time firmware.', ar: 'اللغات الأساسية لبرمجة Arduino وESP-IDF والأنظمة الزمنية الحقيقية.' } },
      { name: 'Python / MicroPython', usage: { en: 'Rapid prototyping on Raspberry Pi and ESP32, plus cloud data scripts.', ar: 'النمذجة السريعة على Raspberry Pi وESP32 ومعالجة البيانات السحابية.' } },
      { name: 'JavaScript / Node.js', usage: { en: 'Building IoT dashboards, MQTT brokers, and Node-RED flows.', ar: 'بناء لوحات التحكم وتدفقات Node-RED.' } },
    ],
    frameworksAndTools: [
      { name: 'Arduino IDE & PlatformIO', category: { en: 'IDE', ar: 'بيئة تطوير' }, description: { en: 'Standard environments for writing and flashing microcontroller firmware.', ar: 'بيئات قياسية لكتابة ورفع الشيفرة إلى المتحكمات الدقيقة.' } },
      { name: 'Node-RED', category: { en: 'Flow Tool', ar: 'أداة تدفق' }, description: { en: 'Visual programming tool for wiring together hardware devices and APIs.', ar: 'أداة برمجة بصرية لربط الأجهزة الذكية بالخدمات السحابية.' } },
      { name: 'Mosquitto MQTT', category: { en: 'Broker', ar: 'وسيط رسائل' }, description: { en: 'Lightweight open-source MQTT message broker for IoT telemetry.', ar: 'وسيط رسائل MQTT خفيف ومفتوح المصدر لنقل بيانات الحساسات.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Electronics & Microcontroller Basics', ar: 'أساسيات الإلكترونيات والمتحكمات' },
        topics: {
          en: ['Ohm’s Law & breadboard circuits', 'Digital I/O (LEDs, buttons)', 'Reading analog sensors'],
          ar: ['قانون أوم ولوحة التجارب', 'المداخل والمخارج الرقمية', 'قراءة الحساسات التناظرية'],
        },
        resources: {
          en: ['Arduino Education', 'Cisco Introduction to IoT'],
          ar: ['Arduino Education', 'مقدمة في إنترنت الأشياء من Cisco'],
        },
        exercises: {
          en: ['Build a temperature-controlled fan', 'Blink patterns with button interrupts'],
          ar: ['بناء مروحة تعمل بحساس حرارة', 'التحكم بالإضاءة عبر الأزرار'],
        },
        outcomes: {
          en: ['Ability to wire safe circuits and write basic C++ sketches.'],
          ar: ['القدرة على توصيل الدوائر بأمان وكتابة برامج C++ أساسية.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Wi-Fi, MQTT & Cloud Telemetry', ar: 'الاتصال اللاسلكي وبروتوكول MQTT' },
        topics: {
          en: ['ESP32 Wi-Fi & BLE', 'MQTT publish/subscribe', 'JSON payloads & REST APIs'],
          ar: ['شبكات Wi-Fi وBLE على ESP32', 'نموذج النشر والاشتراك MQTT', 'تنسيق JSON وواجهات REST'],
        },
        resources: {
          en: ['Microsoft Learn IoT', 'Mosquitto Documentation'],
          ar: ['Microsoft Learn لإنترنت الأشياء', 'توثيق Mosquitto'],
        },
        exercises: {
          en: ['Send DHT22 sensor data to an MQTT broker and display it on a web dashboard.'],
          ar: ['إرسال قراءات حساس الحرارة إلى وسيط MQTT وعرضها على لوحة تحكم.'],
        },
        outcomes: {
          en: ['Build connected devices that stream live data to the cloud.'],
          ar: ['بناء أجهزة متصلة تبث البيانات الحية إلى السحابة.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Edge Computing & IoT Security', ar: 'الحوسبة الطرفية وأمن إنترنت الأشياء' },
        topics: {
          en: ['TLS certificates on ESP32', 'Low-power sleep modes', 'OTA firmware updates'],
          ar: ['شهادات TLS على ESP32', 'أوضاع توفير الطاقة', 'التحديثات الهوائية OTA'],
        },
        resources: {
          en: ['ESP-IDF Official Docs', 'OWASP IoT Top 10'],
          ar: ['توثيق ESP-IDF الرسمي', 'قائمة OWASP لأمن IoT'],
        },
        exercises: {
          en: ['Implement encrypted MQTT over TLS with deep-sleep battery optimization.'],
          ar: ['تطبيق اتصال MQTT مشفر عبر TLS مع تحسين استهلاك البطارية.'],
        },
        outcomes: {
          en: ['Design secure, battery-efficient, production-grade IoT nodes.'],
          ar: ['تصميم عقد إنترنت أشياء آمنة وموفرة للطاقة.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Scalable Fleet Architecture', ar: 'معمارية الأساطيل واسعة النطاق' },
        topics: {
          en: ['Device provisioning', 'Time-series databases', 'Edge AI (TinyML)'],
          ar: ['تهيئة وإدارة الأجهزة', 'قواعد بيانات السلاسل الزمنية', 'الذكاء الاصطناعي الطرفي TinyML'],
        },
        resources: {
          en: ['Microsoft Azure IoT Learning Path'],
          ar: ['مسار تعلم Azure IoT من Microsoft'],
        },
        exercises: {
          en: ['Architect a multi-device campus monitoring system with alerting.'],
          ar: ['تصميم نظام مراقبة متعدد الأجهزة للحرم الجامعي مع تنبيهات فورية.'],
        },
        outcomes: {
          en: ['Ready for IoT Engineer and Embedded Systems roles.'],
          ar: ['الجاهزية لوظائف مهندس إنترنت الأشياء والأنظمة المدمجة.'],
        },
      },
    ],
    courses: [
      {
        id: 'iot-cisco',
        title: { en: 'Introduction to IoT', ar: 'مقدمة في إنترنت الأشياء' },
        provider: 'Cisco Networking Academy',
        description: {
          en: 'Explores how IoT connects people, processes, data, and things, including digital transformation and basic networking.',
          ar: 'يستكشف كيف يربط إنترنت الأشياء الأشخاص والعمليات والبيانات والأشياء، مع أساسيات الشبكات والتحول الرقمي.',
        },
        level: 'Beginner',
        duration: { en: 'Self-paced (~20 hours)', ar: 'ذاتي (~20 ساعة)' },
        language: { en: 'English / Arabic available', ar: 'متاح بالإنجليزية والعربية' },
        url: 'https://www.netacad.com/courses/introduction-iot',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free digital badge upon completing the course and final assessment.',
          ar: 'شارة رقمية مجانية عند إكمال الدورة والتقييم النهائي.',
        },
      },
      {
        id: 'iot-mslearn',
        title: { en: 'Develop IoT Solutions with Azure IoT', ar: 'تطوير حلول إنترنت الأشياء عبر Azure IoT' },
        provider: 'Microsoft Learn',
        description: {
          en: 'Hands-on modules covering device-to-cloud messaging, IoT Hub, and telemetry processing.',
          ar: 'وحدات عملية تغطي المراسلة بين الأجهزة والسحابة وإدارة البيانات.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.microsoft.com/en-us/training/iot/',
        isFree: true,
        certificateType: 'Free Learning (Paid Exam)',
        certificateCondition: {
          en: 'All learning modules are 100% free; optional Microsoft Certification exams require a fee.',
          ar: 'جميع الوحدات التعليمية مجانية بالكامل؛ الاختبارات الرسمية الاختيارية تتطلب رسوماً.',
        },
      },
      {
        id: 'iot-arduino',
        title: { en: 'Arduino Education & Getting Started', ar: 'التعليم الرسمي والبدء مع Arduino' },
        provider: 'Arduino Education',
        description: {
          en: 'Official guides, hardware tutorials, and classroom projects for learning embedded electronics.',
          ar: 'أدلة رسمية ودروس عملية ومشاريع لتعلم الإلكترونيات والأنظمة المدمجة.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://www.arduino.cc/education',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: 'Open educational documentation and tutorials; no formal certificate issued.',
          ar: 'محتوى تعليمي مفتوح ومجاني بدون شهادة رسمية.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'IoT combines hardware, networking, and cloud. Start with free badges from Cisco, then build a physical portfolio.',
        ar: 'يجمع إنترنت الأشياء بين العتاد والشبكات والسحابة. ابدأ بشارات Cisco المجانية ثم ابنِ مشاريع عملية.',
      },
      freeCertificates: {
        en: ['Cisco Networking Academy completion certificates (instructor-led or self-paced tracks)'],
        ar: ['شهادات إتمام من أكاديمية Cisco للشبكات'],
      },
      digitalBadges: {
        en: ['Cisco Introduction to IoT Digital Badge', 'IBM SkillsBuild IoT & Emerging Tech Badges'],
        ar: ['شارة مقدمة في إنترنت الأشياء من Cisco', 'شارات IBM SkillsBuild للتقنيات الناشئة'],
      },
      paidExams: {
        en: ['Microsoft Certified: Azure IoT Developer Specialty (study free on Microsoft Learn, paid exam)'],
        ar: ['شهادة مطور Azure IoT من Microsoft (الدراسة مجانية، والاختبار مدفوع)'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Smart Classroom Environment Monitor', ar: 'مراقب بيئة القاعة الذكية' },
        description: {
          en: 'Use an Arduino or ESP32 with a DHT22 sensor to display live temperature and humidity on an OLED screen.',
          ar: 'استخدام Arduino أو ESP32 مع حساس DHT22 لعرض الحرارة والرطوبة على شاشة OLED.',
        },
        outcomes: {
          en: ['Sensor wiring', 'I2C display communication', 'Serial debugging'],
          ar: ['توصيل الحساسات', 'بروتوكول I2C', 'تصحيح الأخطاء'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'MQTT Smart Irrigation System', ar: 'نظام ري ذكي عبر MQTT' },
        description: {
          en: 'Stream soil moisture readings to an MQTT broker and trigger a water pump automatically.',
          ar: 'إرسال قراءات رطوبة التربة إلى وسيط MQTT وتشغيل مضخة المياه تلقائياً.',
        },
        outcomes: {
          en: ['Wi-Fi networking', 'MQTT pub/sub', 'Relay control'],
          ar: ['شبكات Wi-Fi', 'بروتوكول MQTT', 'التحكم بالمضخات'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Edge-AI Predictive Vibration Monitor', ar: 'مراقب الاهتزازات بالذكاء الطرفي' },
        description: {
          en: 'Run a lightweight anomaly detection model on an ESP32 to detect motor faults locally.',
          ar: 'تشغيل نموذج كشف أعطال خفيف على ESP32 لاكتشاف اهتزازات المحركات محلياً.',
        },
        outcomes: {
          en: ['TinyML', 'Accelerometer DSP', 'Low-latency edge alerts'],
          ar: ['الذكاء الاصطناعي الطرفي', 'معالجة إشارات الحساسات', 'تنبيهات فورية'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Publish clean firmware repositories with wiring diagrams (Fritzing/KiCad), BOM lists, and README setup steps.',
        ar: 'انشر مستودعات برمجية نظيفة تتضمن مخططات التوصيل وقائمة القطع وخطوات التشغيل.',
      },
      linkedin: {
        en: 'Share short demo videos of your working hardware prototypes and tag the technologies used.',
        ar: 'شارك مقاطع فيديو قصيرة لنماذجك العملية واذكر التقنيات المستخدمة.',
      },
      portfolio: {
        en: 'Document both hardware schematics and cloud dashboards to show full-stack IoT capability.',
        ar: 'وثّق المخططات الكهربائية ولوحات التحكم السحابية لإظهار قدرتك المتكاملة.',
      },
      internshipPrep: {
        en: 'Practice explaining communication protocols (I2C vs SPI, MQTT vs HTTP) and power management.',
        ar: 'تدرّب على شرح بروتوكولات الاتصال وإدارة الطاقة في المقابلات.',
      },
    },
    futureTrends: {
      en: [
        'TinyML & Edge AI on ultra-low-power microcontrollers',
        'Matter & Thread universal smart-home standards',
        '5G RedCap & satellite IoT connectivity',
        'Zero-trust hardware security (secure enclaves)',
      ],
      ar: [
        'الذكاء الاصطناعي الطرفي TinyML على المتحكمات منخفضة الطاقة',
        'معايير Matter وThread الموحدة للمنازل الذكية',
        'اتصال 5G RedCap وإنترنت الأشياء عبر الأقمار الصناعية',
        'أمان العتاد بمبدأ الثقة الصفرية',
      ],
    },
  },

  {
    id: 'cybersecurity',
    slug: 'cybersecurity',
    iconName: 'ShieldCheck',
    accentColor: '#38BDF8',
    accentGlow: 'rgba(56, 189, 248, 0.18)',
    name: {
      en: 'Cybersecurity',
      ar: 'الأمن السيبراني',
    },
    shortDescription: {
      en: 'Protect networks, systems, and data from cyber threats through ethical hacking, defense, and security operations.',
      ar: 'حماية الشبكات والأنظمة والبيانات من التهديدات السيبرانية عبر الاختبار الأخلاقي والدفاع والعمليات الأمنية.',
    },
    keySkills: {
      en: ['Network Security', 'Linux & Bash', 'Threat Analysis', 'Ethical Hacking', 'Incident Response'],
      ar: ['أمن الشبكات', 'لينكس وBash', 'تحليل التهديدات', 'الاختبار الأخلاقي', 'الاستجابة للحوادث'],
    },
    relatedSlugs: ['networking', 'software-engineering', 'iot'],
    introduction: {
      overview: {
        en: 'Cybersecurity is the practice of defending computers, servers, mobile devices, electronic systems, networks, and data from malicious attacks and unauthorized access.',
        ar: 'الأمن السيبراني هو ممارسة حماية الحواسيب والخوادم والأجهزة والشبكات والبيانات من الهجمات الخبيثة والوصول غير المصرح به.',
      },
      importance: {
        en: 'With every organization relying on cloud infrastructure and digital services, cybersecurity professionals are essential to safeguard privacy, financial systems, and critical infrastructure.',
        ar: 'مع اعتماد جميع المؤسسات على السحابة والخدمات الرقمية، أصبح مختصو الأمن السيبراني ضرورة لحماية الخصوصية والأنظمة المالية والبنية التحتية الحيوية.',
      },
      applications: {
        en: [
          'Security Operations Center (SOC) threat monitoring',
          'Penetration testing & vulnerability assessment',
          'Cloud & application security hardening',
          'Digital forensics & incident response',
        ],
        ar: [
          'مراقبة التهديدات في مراكز العمليات الأمنية (SOC)',
          'اختبار الاختراق وتقييم الثغرات',
          'تأمين التطبيقات والبنية السحابية',
          'التحقيق الجنائي الرقمي والاستجابة للحوادث',
        ],
      },
    },
    careers: [
      {
        title: { en: 'SOC Analyst (Tier 1 / Tier 2)', ar: 'محلل مركز العمليات الأمنية (SOC)' },
        description: {
          en: 'Monitors security alerts, investigates suspicious activity, and coordinates incident response.',
          ar: 'يراقب التنبيهات الأمنية ويحقق في الأنشطة المشبوهة وينسق الاستجابة للحوادث.',
        },
      },
      {
        title: { en: 'Penetration Tester (Ethical Hacker)', ar: 'مختبر اختراق أخلاقي' },
        description: {
          en: 'Simulates authorized cyberattacks to uncover and report vulnerabilities before attackers do.',
          ar: 'يحاكي هجمات مصرح بها لاكتشاف الثغرات الأمنية والإبلاغ عنها قبل استغلالها.',
        },
      },
      {
        title: { en: 'Security Engineer', ar: 'مهندس أمن سيبراني' },
        description: {
          en: 'Builds and maintains firewalls, identity controls, encryption, and secure cloud architectures.',
          ar: 'يبني ويدير جدران الحماية وأنظمة الهوية والتشفير والبنية السحابية الآمنة.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Core Foundations', ar: 'الأساسيات الجوهرية' },
        importance: 'Core',
        items: {
          en: ['TCP/IP, DNS, HTTP/HTTPS', 'Linux command line & permissions', 'Windows Active Directory basics'],
          ar: ['بروتوكولات TCP/IP وDNS وHTTP', 'سطر أوامر لينكس والصلاحيات', 'أساسيات Active Directory'],
        },
      },
      {
        category: { en: 'Defensive & Offensive Security', ar: 'الأمن الدفاعي والهجومي' },
        importance: 'Core',
        items: {
          en: ['OWASP Top 10 web vulnerabilities', 'Log analysis & SIEM concepts', 'Vulnerability scanning'],
          ar: ['ثغرات الويب OWASP Top 10', 'تحليل السجلات ومفاهيم SIEM', 'فحص الثغرات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Python', usage: { en: 'Automating security scans, parsing logs, and writing custom tools.', ar: 'أتمتة الفحص الأمني وتحليل السجلات وكتابة الأدوات.' } },
      { name: 'Bash / PowerShell', usage: { en: 'System administration, incident triage, and scripting on Linux/Windows.', ar: 'إدارة الأنظمة والفرز الأمني وكتابة السكربتات.' } },
      { name: 'SQL', usage: { en: 'Understanding database queries and preventing SQL injection.', ar: 'فهم استعلامات قواعد البيانات ومنع حقن SQL.' } },
    ],
    frameworksAndTools: [
      { name: 'Wireshark', category: { en: 'Packet Analyzer', ar: 'تحليل الشبكة' }, description: { en: 'Inspects network traffic at the packet level for troubleshooting and forensics.', ar: 'تحليل حزم الشبكة لاكتشاف الأنشطة المشبوهة.' } },
      { name: 'Nmap', category: { en: 'Network Scanner', ar: 'فحص الشبكات' }, description: { en: 'Discovers hosts, open ports, and running services on a network.', ar: 'اكتشاف الأجهزة والمنافذ المفتوحة والخدمات.' } },
      { name: 'OWASP ZAP / Burp Suite', category: { en: 'Web Security', ar: 'أمن الويب' }, description: { en: 'Intercepts and tests web application requests for vulnerabilities.', ar: 'فحص طلبات تطبيقات الويب لاكتشاف الثغرات.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'IT, Networking & Linux Fundamentals', ar: 'أساسيات الشبكات ونظام لينكس' },
        topics: {
          en: ['OSI Model & IP addressing', 'Linux filesystem & permissions', 'CIA Triad'],
          ar: ['نموذج OSI وعناوين IP', 'نظام ملفات لينكس والصلاحيات', 'ثالوث الأمان CIA'],
        },
        resources: {
          en: ['Cisco Introduction to Cybersecurity', 'IBM SkillsBuild Cybersecurity Fundamentals'],
          ar: ['مقدمة الأمن السيبراني من Cisco', 'أساسيات الأمن السيبراني من IBM'],
        },
        exercises: {
          en: ['Capture and inspect HTTP vs HTTPS traffic in Wireshark.'],
          ar: ['التقاط وتحليل حركة HTTP مقابل HTTPS باستخدام Wireshark.'],
        },
        outcomes: {
          en: ['Understand how networks operate and how attackers exploit misconfigurations.'],
          ar: ['فهم آلية عمل الشبكات وكيفية استغلال الأخطاء الإعدادية.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Web Security & Defensive Operations', ar: 'أمن الويب والعمليات الدفاعية' },
        topics: {
          en: ['OWASP Top 10 (XSS, SQLi, CSRF)', 'SIEM & log correlation', 'Identity & Access Management'],
          ar: ['ثغرات OWASP Top 10', 'أنظمة SIEM وربط السجلات', 'إدارة الهوية والوصول'],
        },
        resources: {
          en: ['Microsoft Learn Security', 'OWASP Web Security Testing Guide'],
          ar: ['مسار الأمان من Microsoft Learn', 'دليل OWASP لاختبار أمن الويب'],
        },
        exercises: {
          en: ['Analyze a sample Apache access log for brute-force patterns using Python.'],
          ar: ['تحليل ملف سجلات لاكتشاف محاولات التخمين باستخدام بايثون.'],
        },
        outcomes: {
          en: ['Identify common web flaws and triage security alerts.'],
          ar: ['اكتشاف ثغرات الويب الشائعة وفرز التنبيهات الأمنية.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Penetration Testing & Incident Response', ar: 'اختبار الاختراق والاستجابة للحوادث' },
        topics: {
          en: ['Threat modeling', 'Malware analysis basics', 'Cloud security posture'],
          ar: ['نمذجة التهديدات', 'أساسيات تحليل البرمجيات الخبيثة', 'أمن السحابة'],
        },
        resources: {
          en: ['Cisco Junior Cybersecurity Analyst Career Path'],
          ar: ['مسار محلل الأمن السيبراني المبتدئ من Cisco'],
        },
        exercises: {
          en: ['Write a structured incident response playbook for a simulated phishing attack.'],
          ar: ['كتابة خطة استجابة لحادث تصيد إلكتروني محاكى.'],
        },
        outcomes: {
          en: ['Lead structured vulnerability assessments and incident containment.'],
          ar: ['إدارة تقييمات الثغرات واحتواء الحوادث الأمنية.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Enterprise Security & Governance', ar: 'أمن المؤسسات والحوكمة' },
        topics: {
          en: ['Zero Trust Architecture', 'ISO 27001 / NIST CSF', 'Red vs Blue team exercises'],
          ar: ['معمارية الثقة الصفرية', 'معايير ISO 27001 وNIST', 'تمارين الفرق الحمراء والزرقاء'],
        },
        resources: {
          en: ['NIST Cybersecurity Framework'],
          ar: ['إطار عمل NIST للأمن السيبراني'],
        },
        exercises: {
          en: ['Conduct a full risk assessment for a university web portal.'],
          ar: ['إجراء تقييم مخاطر شامل لبوابة جامعية إلكترونية.'],
        },
        outcomes: {
          en: ['Prepared for SOC Analyst, Security Engineer, or Junior Pentester roles.'],
          ar: ['الجاهزية لوظائف محلل SOC أو مهندس أمن سيبراني.'],
        },
      },
    ],
    courses: [
      {
        id: 'cyber-cisco-intro',
        title: { en: 'Introduction to Cybersecurity', ar: 'مقدمة في الأمن السيبراني' },
        provider: 'Cisco Networking Academy',
        description: {
          en: 'Covers cyber threats, vulnerabilities, defense principles, and career paths in cybersecurity.',
          ar: 'يغطي التهديدات السيبرانية والثغرات ومبادئ الدفاع والمسارات المهنية.',
        },
        level: 'Beginner',
        duration: { en: 'Self-paced (~6 hours)', ar: 'ذاتي (~6 ساعات)' },
        language: { en: 'English / Arabic available', ar: 'متاح بالإنجليزية والعربية' },
        url: 'https://www.netacad.com/courses/introduction-to-cybersecurity',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free digital badge upon passing the final exam.',
          ar: 'شارة رقمية مجانية عند اجتياز الاختبار النهائي.',
        },
      },
      {
        id: 'cyber-ibm',
        title: { en: 'Cybersecurity Fundamentals', ar: 'أساسيات الأمن السيبراني' },
        provider: 'IBM SkillsBuild',
        description: {
          en: 'Learn security concepts, threat intelligence, cryptography basics, and incident response.',
          ar: 'تعلّم مفاهيم الأمان واستخبارات التهديدات وأساسيات التشفير والاستجابة للحوادث.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skillsbuild.org/students/course-catalog/cybersecurity',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free IBM digital credential upon completing the learning plan.',
          ar: 'شارة رقمية مجانية من IBM عند إكمال المسار.',
        },
      },
      {
        id: 'cyber-mslearn',
        title: { en: 'Microsoft Security, Compliance, and Identity', ar: 'أمن وهوية وامتثال Microsoft' },
        provider: 'Microsoft Learn',
        description: {
          en: 'Official training on Zero Trust, identity protection, and cloud security operations.',
          ar: 'تدريب رسمي حول الثقة الصفرية وحماية الهوية والعمليات الأمنية السحابية.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.microsoft.com/en-us/training/security/',
        isFree: true,
        certificateType: 'Free Learning (Paid Exam)',
        certificateCondition: {
          en: 'Free self-paced modules; SC-900 / SC-200 certification exams are paid.',
          ar: 'الوحدات مجانية؛ اختبارات الشهادات الرسمية مدفوعة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'Cybersecurity values hands-on labs and recognized credentials. Start with free badges before investing in paid exams.',
        ar: 'يقدّر مجال الأمن السيبراني التطبيق العملي والشهادات المعترف بها. ابدأ بالشارات المجانية قبل الاختبارات المدفوعة.',
      },
      freeCertificates: {
        en: ['Cisco Networking Academy Junior Cybersecurity Analyst track'],
        ar: ['مسار محلل الأمن السيبراني المبتدئ من Cisco'],
      },
      digitalBadges: {
        en: ['Cisco Introduction to Cybersecurity Badge', 'IBM SkillsBuild Cybersecurity Fundamentals Badge'],
        ar: ['شارة مقدمة الأمن السيبراني من Cisco', 'شارة أساسيات الأمن السيبراني من IBM'],
      },
      paidExams: {
        en: ['CompTIA Security+', 'ISC2 Certified in Cybersecurity (CC)', 'Microsoft SC-900'],
        ar: ['CompTIA Security+', 'ISC2 CC', 'Microsoft SC-900'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Password Strength & Breach Checker CLI', ar: 'أداة فحص قوة كلمات المرور' },
        description: {
          en: 'Build a Python CLI that evaluates password entropy and checks safely using k-anonymity concepts.',
          ar: 'بناء أداة سطر أوامر بلغة بايثون لتقييم قوة كلمات المرور.',
        },
        outcomes: {
          en: ['Hashing (SHA-1/SHA-256)', 'Python CLI design'],
          ar: ['التجزئة الأمنية', 'تصميم أدوات بايثون'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Automated Log Anomaly Detector', ar: 'كاشف الشذوذ في السجلات' },
        description: {
          en: 'Parse web server logs to flag repeated 401/403 errors and potential scanning activity.',
          ar: 'تحليل سجلات الخادم لاكتشاف محاولات الفحص والدخول المتكررة.',
        },
        outcomes: {
          en: ['Regex log parsing', 'Threat detection logic'],
          ar: ['تحليل السجلات', 'منطق اكتشاف التهديدات'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Home Lab SIEM with Wazuh', ar: 'مختبر مراقبة أمنية باستخدام Wazuh' },
        description: {
          en: 'Deploy an open-source SIEM agent on a virtual machine and trigger test alerts.',
          ar: 'نشر نظام SIEM مفتوح المصدر على بيئة افتراضية ومحاكاة التنبيهات.',
        },
        outcomes: {
          en: ['SIEM deployment', 'Alert tuning', 'Incident triage'],
          ar: ['نشر أنظمة SIEM', 'ضبط التنبيهات', 'فرز الحوادث'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Share defensive Python scripts, Sigma/YARA rules, and sanitized lab writeups.',
        ar: 'شارك سكربتات الحماية وقواعد الفحص وتقارير المختبرات التعليمية.',
      },
      linkedin: {
        en: 'Display verified digital badges and write concise posts about lessons learned from labs.',
        ar: 'اعرض الشارات الرقمية الموثوقة واكتب ملخصات حول ما تعلمته من المختبرات.',
      },
      portfolio: {
        en: 'Include structured vulnerability reports (Executive Summary, Risk, Remediation) to show communication skills.',
        ar: 'أضف تقارير ثغرات منظمة لإبراز مهاراتك في التوثيق والتواصل.',
      },
      internshipPrep: {
        en: 'Be ready to walk through how DNS, TLS, and the OWASP Top 10 work in plain language.',
        ar: 'استعد لشرح آلية عمل DNS وTLS وثغرات OWASP Top 10 بوضوح.',
      },
    },
    futureTrends: {
      en: [
        'AI-assisted threat hunting & automated SOC triage',
        'Post-quantum cryptography migration',
        'Zero Trust Network Access (ZTNA)',
        'Cloud-native application protection (CNAPP)',
      ],
      ar: [
        'اصطياد التهديدات المدعوم بالذكاء الاصطناعي',
        'التشفير ما بعد الكمومي',
        'الوصول للشبكات بمبدأ الثقة الصفرية (ZTNA)',
        'حماية التطبيقات السحابية الأصلية',
      ],
    },
  },

  {
    id: 'ui-ux',
    slug: 'ui-ux',
    iconName: 'Palette',
    accentColor: '#A855F7',
    accentGlow: 'rgba(168, 85, 247, 0.18)',
    name: {
      en: 'UI/UX Design',
      ar: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
    },
    shortDescription: {
      en: 'Craft intuitive, accessible, and visually compelling digital products grounded in user research and design systems.',
      ar: 'تصميم منتجات رقمية سهلة الاستخدام وجذابة بصرياً ومبنية على أبحاث المستخدمين وأنظمة التصميم.',
    },
    keySkills: {
      en: ['User Research', 'Wireframing', 'Figma Prototyping', 'Design Systems', 'Accessibility (WCAG)'],
      ar: ['أبحاث المستخدمين', 'التخطيط الأولي', 'النماذج التفاعلية في Figma', 'أنظمة التصميم', 'إمكانية الوصول'],
    },
    relatedSlugs: ['web-development', 'mobile-development', 'game-development'],
    introduction: {
      overview: {
        en: 'UI/UX Design combines User Experience (how a product feels and solves user problems) with User Interface (the visual layout, typography, colors, and interactive components).',
        ar: 'يجمع تصميم UI/UX بين تجربة المستخدم (كيف يشعر المستخدم ويحل مشكلته) وواجهة المستخدم (التخطيط البصري والخطوط والألوان والعناصر التفاعلية).',
      },
      importance: {
        en: 'Great engineering fails without usability. UI/UX designers ensure software is intuitive, inclusive, and aligned with both user needs and business goals.',
        ar: 'لا تنجح البرمجة بدون سهولة الاستخدام. يضمن مصممو UI/UX أن تكون البرمجيات بديهية وشاملة ومتوافقة مع احتياجات المستخدمين.',
      },
      applications: {
        en: [
          'Mobile & web application interfaces',
          'Enterprise SaaS dashboards',
          'Design systems & component libraries',
          'Accessible public-sector & university portals',
        ],
        ar: [
          'واجهات تطبيقات الويب والهواتف',
          'لوحات تحكم أنظمة الشركات',
          'أنظمة التصميم ومكتبات المكونات',
          'البوابات الجامعية والخدمات العامة سهلة الوصول',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Product Designer', ar: 'مصمم منتجات رقمية' },
        description: {
          en: 'Owns end-to-end UX research, interaction flows, and high-fidelity UI for digital products.',
          ar: 'يتولى أبحاث تجربة المستخدم وتدفقات التفاعل والتصميم النهائي للمنتج.',
        },
      },
      {
        title: { en: 'UX Researcher', ar: 'باحث تجربة المستخدم' },
        description: {
          en: 'Conducts user interviews, usability testing, and data synthesis to guide product decisions.',
          ar: 'يجري مقابلات المستخدمين واختبارات قابلية الاستخدام لتوجيه قرارات المنتج.',
        },
      },
      {
        title: { en: 'UI / Design Systems Designer', ar: 'مصمم واجهات وأنظمة تصميم' },
        description: {
          en: 'Builds scalable Figma component libraries, tokens, and visual guidelines.',
          ar: 'يبني مكتبات مكونات قابلة للتوسع وأدلة الهوية البصرية.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'UX Process', ar: 'منهجية تجربة المستخدم' },
        importance: 'Core',
        items: {
          en: ['User personas & journey maps', 'Information architecture', 'Usability testing'],
          ar: ['شخصيات المستخدمين وخرائط الرحلة', 'هيكلة المعلومات', 'اختبار قابلية الاستخدام'],
        },
      },
      {
        category: { en: 'UI Craft', ar: 'إتقان واجهة المستخدم' },
        importance: 'Core',
        items: {
          en: ['Typography & hierarchy', 'Color contrast (WCAG AA)', 'Auto-layout & responsive grids'],
          ar: ['التسلسل البصري والخطوط', 'تباين الألوان (WCAG)', 'الشبكات المتجاوبة'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'HTML & CSS (Beneficial)', usage: { en: 'Helps designers understand layout constraints and collaborate with developers.', ar: 'يساعد المصممين على فهم قيود التخطيط والتعاون مع المطورين.' } },
    ],
    frameworksAndTools: [
      { name: 'Figma', category: { en: 'Design & Prototyping', ar: 'التصميم والنماذج' }, description: { en: 'Industry-standard collaborative tool for UI design, auto-layout, and interactive prototypes.', ar: 'الأداة القياسية للتصميم التعاوني وبناء النماذج التفاعلية.' } },
      { name: 'FigJam / Miro', category: { en: 'Whiteboarding', ar: 'العصف الذهني' }, description: { en: 'Collaborative boards for user flows, affinity mapping, and workshops.', ar: 'لوحات تفاعلية لخرائط التدفق والعصف الذهني.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Design Principles & Figma Basics', ar: 'مبادئ التصميم وأساسيات Figma' },
        topics: {
          en: ['Visual hierarchy, alignment, contrast', 'Figma frames, components, auto-layout'],
          ar: ['التسلسل البصري والمحاذاة والتباين', 'الإطارات والمكونات والتخطيط التلقائي في Figma'],
        },
        resources: {
          en: ['Figma Learn', 'Material Design Guidelines'],
          ar: ['منصة Figma Learn', 'إرشادات Material Design'],
        },
        exercises: {
          en: ['Recreate 3 screens of a well-known app in Figma using auto-layout.'],
          ar: ['إعادة تصميم 3 شاشات لتطبيق مشهور في Figma.'],
        },
        outcomes: {
          en: ['Comfortable navigating Figma and applying clean visual spacing.'],
          ar: ['إتقان استخدام Figma وتطبيق المسافات البصرية النظيفة.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'UX Research & Interactive Prototyping', ar: 'أبحاث UX والنماذج التفاعلية' },
        topics: {
          en: ['Wireframing', 'User flows', 'Clickable prototypes & usability testing'],
          ar: ['التخطيط الأولي', 'تدفقات المستخدم', 'النماذج التفاعلية واختبار الاستخدام'],
        },
        resources: {
          en: ['Google UX Design (Coursera audit)', 'Nielsen Norman Group articles'],
          ar: ['مقالات Nielsen Norman Group', 'دليل Google لتصميم UX'],
        },
        exercises: {
          en: ['Design a university course registration flow and test it with 3 classmates.'],
          ar: ['تصميم رحلة تسجيل المواد الجامعية واختبارها مع 3 زملاء.'],
        },
        outcomes: {
          en: ['Ability to validate designs with real users before coding.'],
          ar: ['القدرة على اختبار التصاميم مع مستخدمين حقيقيين.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Design Systems & Accessibility', ar: 'أنظمة التصميم وإمكانية الوصول' },
        topics: {
          en: ['Design tokens & variables', 'WCAG accessibility', 'Responsive & RTL layouts'],
          ar: ['متغيرات التصميم', 'معايير إمكانية الوصول WCAG', 'التصميم المتجاوب ودعم RTL'],
        },
        resources: {
          en: ['Figma Variables & Design Systems Guide'],
          ar: ['دليل أنظمة التصميم في Figma'],
        },
        exercises: {
          en: ['Build a mini design system with light/dark modes and button variants.'],
          ar: ['بناء نظام تصميم مصغر يدعم الوضع الليلي والنهاري.'],
        },
        outcomes: {
          en: ['Create scalable, developer-ready component libraries.'],
          ar: ['إنشاء مكتبات مكونات جاهزة للتطوير البرمجي.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Case Studies & Product Strategy', ar: 'دراسات الحالة واستراتيجية المنتج' },
        topics: {
          en: ['Writing UX case studies', 'Design handoff to developers', 'Metrics & iteration'],
          ar: ['كتابة دراسات الحالة', 'تسليم التصميم للمطورين', 'قياس الأداء والتحسين'],
        },
        resources: {
          en: ['Figma Developer Handoff Docs'],
          ar: ['توثيق تسليم التصميم للمطورين'],
        },
        exercises: {
          en: ['Publish 2 end-to-end case studies explaining problem, research, and solution.'],
          ar: ['نشر دراستي حالة متكاملتين تشرحان المشكلة والبحث والحل.'],
        },
        outcomes: {
          en: ['Ready for UI/UX Designer and Product Designer internships.'],
          ar: ['الجاهزية للتدريب والعمل كمصمم UI/UX.'],
        },
      },
    ],
    courses: [
      {
        id: 'ux-figma',
        title: { en: 'Figma for Beginners & Design Systems', ar: 'Figma للمبتدئين وأنظمة التصميم' },
        provider: 'Figma Learn',
        description: {
          en: 'Official tutorials covering frames, auto-layout, components, prototyping, and design systems.',
          ar: 'دروس رسمية تغطي الإطارات والتخطيط التلقائي والمكونات والنماذج التفاعلية.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://help.figma.com/hc/en-us/categories/360002051613',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: 'Completely free official documentation and video lessons.',
          ar: 'محتوى ودروس رسمية مجانية بالكامل بدون شهادة.',
        },
      },
      {
        id: 'ux-ibm',
        title: { en: 'User Experience Design Fundamentals', ar: 'أساسيات تصميم تجربة المستخدم' },
        provider: 'IBM SkillsBuild',
        description: {
          en: 'Introduces design thinking, user research, wireframing, and usability evaluation.',
          ar: 'يقدم التفكير التصميمي وأبحاث المستخدمين والتخطيط الأولي وتقييم قابلية الاستخدام.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skillsbuild.org/students/course-catalog/user-experience-design',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free IBM digital badge upon completing the course.',
          ar: 'شارة رقمية مجانية من IBM عند إكمال الدورة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'In UI/UX, your portfolio case studies matter more than certificates. Use free courses to learn fast and build real projects.',
        ar: 'في مجال UI/UX، دراسات الحالة في معرض أعمالك أهم من الشهادات. استخدم الدورات المجانية للتعلم السريع وبناء مشاريع حقيقية.',
      },
      freeCertificates: {
        en: ['Free UX/Design Thinking tracks on IBM SkillsBuild'],
        ar: ['مسارات التفكير التصميمي وتجربة المستخدم من IBM SkillsBuild'],
      },
      digitalBadges: {
        en: ['IBM Enterprise Design Thinking Practitioner Badge'],
        ar: ['شارة التفكير التصميمي من IBM'],
      },
      paidExams: {
        en: ['Google UX Design Certificate (Coursera subscription required for certificate)'],
        ar: ['شهادة Google لتصميم UX (تتطلب اشتراك Coursera للحصول على الشهادة)'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'University Campus Map & Events App UI', ar: 'واجهة تطبيق خريطة وفعاليات الجامعة' },
        description: {
          en: 'Design a mobile-first interface helping freshmen find lecture halls and campus clubs.',
          ar: 'تصميم واجهة هاتف تساعد الطلبة الجدد في الوصول للقاعات والأنشطة.',
        },
        outcomes: {
          en: ['Mobile typography', 'Card layouts', 'Navigation patterns'],
          ar: ['خطوط الهواتف', 'تصميم البطاقات', 'أنماط التنقل'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Bilingual E-Learning Dashboard', ar: 'لوحة تحكم تعليمية ثنائية اللغة' },
        description: {
          en: 'Create both LTR English and RTL Arabic versions of a student course tracker.',
          ar: 'تصميم نسخة إنجليزية LTR ونسخة عربية RTL لمتابعة الدورات.',
        },
        outcomes: {
          en: ['RTL mirroring', 'Data visualization UI', 'Component variants'],
          ar: ['دعم RTL', 'تصميم الرسوم البيانية', 'متغيرات المكونات'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Complete SaaS Design System', ar: 'نظام تصميم متكامل لمنصة SaaS' },
        description: {
          en: 'Build a documented token-based design system in Figma with accessibility contrast checks.',
          ar: 'بناء نظام تصميم موثق في Figma مع فحص تباين الألوان.',
        },
        outcomes: {
          en: ['Design tokens', 'WCAG compliance', 'Developer handoff'],
          ar: ['متغيرات التصميم', 'الامتثال لمعايير الوصول', 'تسليم المطورين'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Even as a designer, host your portfolio site or design tokens JSON on GitHub.',
        ar: 'استضف موقع معرض أعمالك أو ملفات متغيرات التصميم على GitHub.',
      },
      linkedin: {
        en: 'Share before/after redesign breakdowns and usability insights.',
        ar: 'شارك تحليلات إعادة التصميم قبل وبعد وأهم ملاحظات قابلية الاستخدام.',
      },
      portfolio: {
        en: 'Present 3–4 deep case studies showing your process, not just pretty final screens.',
        ar: 'اعرض 3 إلى 4 دراسات حالة توضح خطوات تفكيرك وليس فقط الشاشات النهائية.',
      },
      internshipPrep: {
        en: 'Prepare to walk through one case study in 5 minutes: problem, constraints, iterations, and outcome.',
        ar: 'تدرّب على شرح دراسة حالة واحدة في 5 دقائق: المشكلة والقيود والحل والنتيجة.',
      },
    },
    futureTrends: {
      en: [
        'AI-assisted wireframing and rapid prototyping',
        'Design tokens & automated Figma-to-code workflows',
        'Voice, spatial, and multimodal interfaces',
        'Inclusive & accessible-first design standards',
      ],
      ar: [
        'التخطيط السريع المدعوم بالذكاء الاصطناعي',
        'متغيرات التصميم وربط Figma بالكود تلقائياً',
        'الواجهات الصوتية والمكانية ومتعددة الوسائط',
        'معايير التصميم الشامل وسهل الوصول أولاً',
      ],
    },
  },

  {
    id: 'web-development',
    slug: 'web-development',
    iconName: 'Globe',
    accentColor: '#2563EB',
    accentGlow: 'rgba(37, 99, 235, 0.2)',
    name: {
      en: 'Web Development',
      ar: 'تطوير الويب',
    },
    shortDescription: {
      en: 'Build fast, responsive, and scalable websites and full-stack web applications using modern web standards.',
      ar: 'بناء مواقع وتطبيقات ويب سريعة ومتجاوبة وقابلة للتوسع باستخدام أحدث معايير الويب.',
    },
    keySkills: {
      en: ['HTML5 & CSS3', 'JavaScript / TypeScript', 'React', 'REST APIs & Node.js', 'Git & Deployment'],
      ar: ['HTML5 وCSS3', 'JavaScript وTypeScript', 'React', 'واجهات REST وNode.js', 'Git والنشر'],
    },
    relatedSlugs: ['ui-ux', 'mobile-development', 'databases'],
    introduction: {
      overview: {
        en: 'Web Development encompasses everything from crafting responsive user interfaces (Frontend) to building server logic, APIs, and databases (Backend) that power the modern internet.',
        ar: 'يشمل تطوير الويب بناء الواجهات التفاعلية المتجاوبة (Frontend) وتطوير منطق الخادم وواجهات البرمجة وقواعد البيانات (Backend) التي تشغل الإنترنت الحديث.',
      },
      importance: {
        en: 'The browser is the universal application platform. Every business, university, and startup relies on web applications to reach users on any device without installation.',
        ar: 'المتصفح هو المنصة العالمية للتطبيقات. تعتمد كل شركة وجامعة على تطبيقات الويب للوصول للمستخدمين على أي جهاز بدون تثبيت.',
      },
      applications: {
        en: [
          'Interactive SaaS platforms & dashboards',
          'E-commerce & university portals',
          'Progressive Web Apps (PWAs)',
          'RESTful & GraphQL backend services',
        ],
        ar: [
          'منصات SaaS ولوحات التحكم التفاعلية',
          'المتاجر الإلكترونية والبوابات الجامعية',
          'تطبيقات الويب التقدمية (PWA)',
          'خدمات الخلفية REST وGraphQL',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Frontend Developer', ar: 'مطور واجهات أمامية (Frontend)' },
        description: {
          en: 'Builds accessible, responsive, and interactive user interfaces using React, TypeScript, and CSS.',
          ar: 'يبني واجهات مستخدم متجاوبة وتفاعلية وسهلة الوصول باستخدام React وTypeScript.',
        },
      },
      {
        title: { en: 'Backend Developer', ar: 'مطور خلفية (Backend)' },
        description: {
          en: 'Designs APIs, authentication, business logic, and database integrations.',
          ar: 'يصمم واجهات البرمجة والمصادقة ومنطق الأعمال والتكامل مع قواعد البيانات.',
        },
      },
      {
        title: { en: 'Full-Stack Web Developer', ar: 'مطور ويب متكامل (Full-Stack)' },
        description: {
          en: 'Handles both client-side UI and server-side architecture from database to deployment.',
          ar: 'يتولى تطوير الواجهة الأمامية والخلفية من قاعدة البيانات حتى النشر.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Frontend Core', ar: 'أساسيات الواجهة الأمامية' },
        importance: 'Core',
        items: {
          en: ['Semantic HTML5', 'CSS Flexbox & Grid', 'Modern JavaScript (ES6+) & TypeScript'],
          ar: ['HTML5 الدلالية', 'CSS Flexbox وGrid', 'JavaScript الحديثة وTypeScript'],
        },
      },
      {
        category: { en: 'Frameworks & Backend', ar: 'الأطر والخلفية' },
        importance: 'Core',
        items: {
          en: ['React & State Management', 'Node.js & Express', 'SQL / NoSQL integration'],
          ar: ['React وإدارة الحالة', 'Node.js وExpress', 'الربط مع قواعد البيانات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'JavaScript / TypeScript', usage: { en: 'The core language of the web browser and Node.js servers.', ar: 'اللغة الأساسية لمتصفحات الويب وخوادم Node.js.' } },
      { name: 'HTML & CSS', usage: { en: 'Structure and styling of all web pages.', ar: 'هيكلة وتنسيق جميع صفحات الويب.' } },
      { name: 'Python / SQL', usage: { en: 'Popular for backend APIs (Django/FastAPI) and data persistence.', ar: 'شائعة لخدمات الخلفية وقواعد البيانات.' } },
    ],
    frameworksAndTools: [
      { name: 'React & Tailwind CSS', category: { en: 'Frontend', ar: 'واجهة أمامية' }, description: { en: 'Component-based UI library paired with utility-first styling.', ar: 'مكتبة واجهات قائمة على المكونات مع تنسيق سريع.' } },
      { name: 'Git & GitHub', category: { en: 'Version Control', ar: 'إدارة الإصدارات' }, description: { en: 'Essential for tracking code changes and collaborating in teams.', ar: 'أساسية لتتبع التغييرات البرمجية والعمل الجماعي.' } },
      { name: 'Vercel / Netlify', category: { en: 'Hosting', ar: 'الاستضافة' }, description: { en: 'Free-tier cloud platforms for deploying modern web apps.', ar: 'منصات سحابية مجانية لنشر تطبيقات الويب الحديثة.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'HTML, CSS & Responsive Layouts', ar: 'HTML وCSS والتصميم المتجاوب' },
        topics: {
          en: ['Semantic HTML', 'Flexbox & CSS Grid', 'Mobile-first media queries'],
          ar: ['HTML الدلالية', 'Flexbox وGrid', 'التصميم المتجاوب للهواتف'],
        },
        resources: {
          en: ['freeCodeCamp Responsive Web Design', 'MDN Web Docs'],
          ar: ['شهادة التصميم المتجاوب من freeCodeCamp', 'توثيق MDN'],
        },
        exercises: {
          en: ['Build a personal portfolio landing page without frameworks.'],
          ar: ['بناء صفحة تعريفية شخصية متجاوبة بدون أطر عمل.'],
        },
        outcomes: {
          en: ['Create clean, responsive websites from scratch.'],
          ar: ['إنشاء مواقع نظيفة ومتجاوبة من الصفر.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'JavaScript, Git & React', ar: 'JavaScript وGit وReact' },
        topics: {
          en: ['DOM manipulation & Fetch API', 'Git branching & PRs', 'React components, hooks & routing'],
          ar: ['التعامل مع DOM وFetch API', 'إدارة الفروع في Git', 'مكونات React والخطافات والتوجيه'],
        },
        resources: {
          en: ['freeCodeCamp JavaScript Algorithms', 'React Official Docs'],
          ar: ['دورة JavaScript من freeCodeCamp', 'توثيق React الرسمي'],
        },
        exercises: {
          en: ['Build a weather or movie search app consuming a public REST API.'],
          ar: ['بناء تطبيق بحث يستهلك واجهة برمجة REST عامة.'],
        },
        outcomes: {
          en: ['Build interactive single-page applications (SPAs).'],
          ar: ['بناء تطبيقات ويب تفاعلية أحادية الصفحة.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'TypeScript, Backend APIs & Databases', ar: 'TypeScript وواجهات الخلفية' },
        topics: {
          en: ['TypeScript types & interfaces', 'Node.js / Express REST APIs', 'Authentication (JWT/OAuth)'],
          ar: ['أنواع TypeScript', 'بناء REST APIs', 'المصادقة والأمان'],
        },
        resources: {
          en: ['Microsoft Learn TypeScript', 'freeCodeCamp Back End Development'],
          ar: ['دورة TypeScript من Microsoft', 'تطوير الخلفية من freeCodeCamp'],
        },
        exercises: {
          en: ['Create a full-stack task manager with user login and database storage.'],
          ar: ['إنشاء تطبيق إدارة مهام متكامل مع تسجيل دخول وقاعدة بيانات.'],
        },
        outcomes: {
          en: ['Architect end-to-end full-stack web applications.'],
          ar: ['تصميم وبناء تطبيقات ويب متكاملة.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Performance, Testing & CI/CD', ar: 'الأداء والاختبار والنشر المستمر' },
        topics: {
          en: ['Core Web Vitals & SEO', 'Automated testing (Vitest/Playwright)', 'CI/CD pipelines'],
          ar: ['مؤشرات الأداء وSEO', 'الاختبار الآلي', 'خطوط النشر المستمر CI/CD'],
        },
        resources: {
          en: ['web.dev Learn Performance', 'GitHub Skills'],
          ar: ['دروس الأداء من web.dev', 'مهارات GitHub'],
        },
        exercises: {
          en: ['Optimize a web app to score 95+ on Lighthouse and deploy with GitHub Actions.'],
          ar: ['تحسين تطبيق ويب ليحقق 95+ في Lighthouse ونشره تلقائياً.'],
        },
        outcomes: {
          en: ['Ready for Frontend, Backend, or Full-Stack Developer roles.'],
          ar: ['الجاهزية لوظائف مطور الويب الأمامي أو الخلفي أو المتكامل.'],
        },
      },
    ],
    courses: [
      {
        id: 'web-fcc-rwd',
        title: { en: 'Responsive Web Design Certification', ar: 'شهادة تصميم الويب المتجاوب' },
        provider: 'freeCodeCamp',
        description: {
          en: 'Learn HTML5, CSS3, Flexbox, CSS Grid, and responsive accessibility by building 5 certification projects.',
          ar: 'تعلّم HTML5 وCSS3 وFlexbox وGrid عبر بناء 5 مشاريع عملية للحصول على الشهادة.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: {
          en: '100% free verified certificate upon completing the 5 required projects.',
          ar: 'شهادة مجانية وموثوقة بالكامل عند إكمال المشاريع الخمسة المطلوبة.',
        },
      },
      {
        id: 'web-fcc-js',
        title: { en: 'JavaScript Algorithms and Data Structures', ar: 'خوارزميات وهياكل بيانات JavaScript' },
        provider: 'freeCodeCamp',
        description: {
          en: 'Master JavaScript fundamentals, OOP, functional programming, and algorithmic problem solving.',
          ar: 'إتقان أساسيات JavaScript والبرمجة الكائنية وحل المشكلات الخوارزمية.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: {
          en: '100% free verified certificate upon completing all certification projects.',
          ar: 'شهادة مجانية وموثوقة بالكامل عند إكمال مشاريع الشهادة.',
        },
      },
      {
        id: 'web-github',
        title: { en: 'Introduction to GitHub', ar: 'مقدمة في GitHub' },
        provider: 'GitHub Skills',
        description: {
          en: 'Interactive repository-based course teaching branches, commits, pull requests, and collaboration.',
          ar: 'دورة تفاعلية عملية لتعلم الفروع والالتزامات وطلبات السحب والعمل الجماعي.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skills.github.com/',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: 'Free interactive hands-on labs directly on GitHub.',
          ar: 'مختبرات عملية مجانية مباشرة على GitHub.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'freeCodeCamp provides some of the most respected free developer certificates, while deployed live projects prove your skills.',
        ar: 'تقدم freeCodeCamp شهادات برمجية مجانية مرموقة، بينما تثبت المشاريع المنشورة على الإنترنت مهاراتك الفعلية.',
      },
      freeCertificates: {
        en: ['freeCodeCamp Responsive Web Design', 'freeCodeCamp Front End Development Libraries'],
        ar: ['شهادة تصميم الويب المتجاوب من freeCodeCamp', 'شهادة مكتبات الواجهة الأمامية من freeCodeCamp'],
      },
      digitalBadges: {
        en: ['IBM SkillsBuild Web Development Fundamentals'],
        ar: ['شارة أساسيات تطوير الويب من IBM SkillsBuild'],
      },
      paidExams: {
        en: ['Optional cloud/framework certifications (e.g., AWS Developer Associate)'],
        ar: ['شهادات السحابة الاختيارية مثل AWS Developer Associate'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Responsive University Club Landing Page', ar: 'صفحة تعريفية لنادي جامعي' },
        description: {
          en: 'Build a multi-section responsive website with clean typography and mobile navigation.',
          ar: 'بناء موقع متجاوب متعدد الأقسام مع قائمة تنقل للهواتف.',
        },
        outcomes: {
          en: ['HTML5 semantics', 'CSS Grid/Flexbox', 'Responsive design'],
          ar: ['HTML5 الدلالية', 'CSS Grid/Flexbox', 'التصميم المتجاوب'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Interactive Study Resource Directory', ar: 'دليل مصادر دراسية تفاعلي' },
        description: {
          en: 'Create a React app with search, category filters, and localStorage bookmarks.',
          ar: 'إنشاء تطبيق React مع البحث والتصفية وحفظ المفضلة.',
        },
        outcomes: {
          en: ['React state & filtering', 'TypeScript interfaces'],
          ar: ['إدارة الحالة في React', 'واجهات TypeScript'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Full-Stack Campus Event Platform', ar: 'منصة فعاليات جامعية متكاملة' },
        description: {
          en: 'Build a full-stack app with authentication, event registration, and a PostgreSQL/MongoDB backend.',
          ar: 'بناء تطبيق متكامل مع تسجيل الدخول وحجز الفعاليات وقاعدة بيانات.',
        },
        outcomes: {
          en: ['REST APIs', 'Auth & security', 'Cloud deployment'],
          ar: ['واجهات REST', 'المصادقة والأمان', 'النشر السحابي'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Pin your top 4 deployed web projects with live demo links in every README.',
        ar: 'ثبّت أفضل 4 مشاريع ويب مع روابط المعاينة الحية في ملف README.',
      },
      linkedin: {
        en: 'Share live URLs of your deployed apps and explain technical challenges you solved.',
        ar: 'شارك روابط تطبيقاتك المنشورة واشرح التحديات التقنية التي حللتها.',
      },
      portfolio: {
        en: 'Host your own fast, accessible portfolio site on Vercel or Netlify.',
        ar: 'استضف موقع معرض أعمالك السريع على Vercel أو Netlify.',
      },
      internshipPrep: {
        en: 'Practice JavaScript fundamentals, DOM events, async/await, and REST API debugging.',
        ar: 'تدرّب على أساسيات JavaScript والبرمجة غير المتزامنة وتصحيح واجهات API.',
      },
    },
    futureTrends: {
      en: [
        'Server Components & edge rendering',
        'WebAssembly (Wasm) for high-performance browser apps',
        'AI-assisted UI generation & testing',
        'Strict web accessibility & Core Web Vitals standards',
      ],
      ar: [
        'مكونات الخادم والتصيير الطرفي',
        'WebAssembly لتطبيقات المتصفح عالية الأداء',
        'توليد واختبار الواجهات بالذكاء الاصطناعي',
        'معايير إمكانية الوصول وأداء الويب الصارمة',
      ],
    },
  },

  {
    id: 'mobile-development',
    slug: 'mobile-development',
    iconName: 'Smartphone',
    accentColor: '#10B981',
    accentGlow: 'rgba(16, 185, 129, 0.18)',
    name: {
      en: 'Mobile Application Development',
      ar: 'تطوير تطبيقات الهواتف الذكية',
    },
    shortDescription: {
      en: 'Design and build native and cross-platform iOS and Android applications with smooth performance.',
      ar: 'تصميم وبناء تطبيقات أندرويد وiOS الأصلية ومتعددة المنصات بأداء سلس وتجربة مستخدم متميزة.',
    },
    keySkills: {
      en: ['Flutter & Dart', 'Kotlin (Android)', 'Swift (iOS)', 'Mobile UI/UX', 'REST APIs & Local Storage'],
      ar: ['Flutter وDart', 'Kotlin للأندرويد', 'Swift لـ iOS', 'واجهات الهواتف', 'التخزين المحلي وAPIs'],
    },
    relatedSlugs: ['ui-ux', 'web-development', 'software-engineering'],
    introduction: {
      overview: {
        en: 'Mobile Application Development focuses on creating software tailored for smartphones and tablets—either natively for Android (Kotlin) and iOS (Swift), or cross-platform using Flutter or React Native.',
        ar: 'يركز تطوير تطبيقات الهواتف على إنشاء برمجيات مخصصة للهواتف والأجهزة اللوحية، إما بشكل أصلي لنظامي Android وiOS أو عبر منصات مشتركة مثل Flutter.',
      },
      importance: {
        en: 'Mobile devices are the primary computing device for billions of users worldwide, making mobile engineering vital for banking, education, health, and commerce.',
        ar: 'تعد الهواتف الذكية الجهاز الحاسوبي الأول لمليارات المستخدمين، مما يجعل تطوير تطبيقاتها حيوياً للتعليم والصحة والتجارة والخدمات.',
      },
      applications: {
        en: [
          'University student companion & schedule apps',
          'Fintech & digital wallet applications',
          'On-demand delivery & maps integration',
          'Offline-first productivity tools',
        ],
        ar: [
          'تطبيقات الجداول والخدمات الجامعية',
          'تطبيقات التقنية المالية والمحافظ الرقمية',
          'تطبيقات التوصيل والخرائط',
          'أدوات الإنتاجية التي تعمل بدون إنترنت',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Flutter / Cross-Platform Developer', ar: 'مطور تطبيقات Flutter' },
        description: {
          en: 'Builds iOS and Android apps from a single Dart codebase with native-like performance.',
          ar: 'يبني تطبيقات iOS وAndroid من قاعدة شيفرة واحدة بلغة Dart.',
        },
      },
      {
        title: { en: 'Android Developer', ar: 'مطور تطبيقات Android' },
        description: {
          en: 'Specializes in Kotlin, Jetpack Compose, and Android system APIs.',
          ar: 'يتخصص في لغة Kotlin وJetpack Compose وواجهات نظام أندرويد.',
        },
      },
      {
        title: { en: 'iOS Developer', ar: 'مطور تطبيقات iOS' },
        description: {
          en: 'Builds Apple ecosystem apps using Swift and SwiftUI.',
          ar: 'يبني تطبيقات أجهزة Apple باستخدام Swift وSwiftUI.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'UI & State Management', ar: 'الواجهات وإدارة الحالة' },
        importance: 'Core',
        items: {
          en: ['Responsive mobile layouts', 'Navigation stacks', 'State management (Provider/Riverpod/ViewModel)'],
          ar: ['تخطيطات الهواتف المتجاوبة', 'التنقل بين الشاشات', 'إدارة الحالة'],
        },
      },
      {
        category: { en: 'Data & Device Features', ar: 'البيانات ومزايا الجهاز' },
        importance: 'Core',
        items: {
          en: ['REST API integration', 'Local persistence (SQLite/Hive)', 'Push notifications & permissions'],
          ar: ['الربط مع REST APIs', 'التخزين المحلي', 'الإشعارات والأذونات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Dart', usage: { en: 'Used with Flutter to build cross-platform mobile, web, and desktop apps.', ar: 'تُستخدم مع Flutter لبناء تطبيقات متعددة المنصات.' } },
      { name: 'Kotlin', usage: { en: 'Google’s preferred modern language for native Android development.', ar: 'اللغة الحديثة المفضلة من Google لتطوير تطبيقات Android الأصلية.' } },
      { name: 'Swift', usage: { en: 'Apple’s modern language for iOS, iPadOS, and macOS apps.', ar: 'لغة Apple الحديثة لتطوير تطبيقات iOS.' } },
    ],
    frameworksAndTools: [
      { name: 'Flutter', category: { en: 'Cross-Platform', ar: 'متعدد المنصات' }, description: { en: 'Google’s UI toolkit for crafting natively compiled apps from one codebase.', ar: 'أداة Google لبناء تطبيقات أصلية من شيفرة واحدة.' } },
      { name: 'Android Studio', category: { en: 'IDE', ar: 'بيئة تطوير' }, description: { en: 'Official IDE for Android and Flutter development with built-in emulators.', ar: 'البيئة الرسمية لتطوير أندرويد وFlutter مع محاكيات مدمجة.' } },
      { name: 'Firebase', category: { en: 'Backend-as-a-Service', ar: 'خدمات خلفية' }, description: { en: 'Provides authentication, cloud database, and push notifications.', ar: 'يوفر المصادقة وقواعد البيانات السحابية والإشعارات.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Dart or Kotlin & Mobile UI Basics', ar: 'أساسيات Dart أو Kotlin وواجهات الهواتف' },
        topics: {
          en: ['Language syntax & OOP', 'Widgets / Composable layouts', 'Handling user input'],
          ar: ['قواعد اللغة والبرمجة الكائنية', 'بناء الواجهات', 'التعامل مع مدخلات المستخدم'],
        },
        resources: {
          en: ['Flutter Official Docs', 'Android Developers Training'],
          ar: ['توثيق Flutter الرسمي', 'تدريب مطوري Android'],
        },
        exercises: {
          en: ['Build a unit converter or GPA calculator app.'],
          ar: ['بناء تطبيق حاسبة المعدل الجامعي أو تحويل الوحدات.'],
        },
        outcomes: {
          en: ['Build multi-screen mobile UIs and run them on an emulator.'],
          ar: ['بناء واجهات متعددة الشاشات وتشغيلها على المحاكي.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Networking, State & Local Storage', ar: 'الشبكات والحالة والتخزين المحلي' },
        topics: {
          en: ['Async/await & HTTP requests', 'JSON parsing', 'SQLite / SharedPreferences'],
          ar: ['البرمجة غير المتزامنة وطلبات HTTP', 'تحليل JSON', 'التخزين المحلي'],
        },
        resources: {
          en: ['Flutter Cookbook', 'Android Basics with Compose'],
          ar: ['دليل Flutter العملي', 'أساسيات Android مع Compose'],
        },
        exercises: {
          en: ['Build a news or campus announcements app that caches articles offline.'],
          ar: ['بناء تطبيق أخبار جامعية يعمل مع تخزين مؤقت بدون إنترنت.'],
        },
        outcomes: {
          en: ['Connect mobile apps to live APIs and persist data locally.'],
          ar: ['ربط التطبيقات بواجهات API وحفظ البيانات محلياً.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Architecture, Testing & Native APIs', ar: 'المعمارية والاختبار ومزايا الجهاز' },
        topics: {
          en: ['Clean Architecture / MVVM', 'Unit & widget testing', 'Camera, GPS & Notifications'],
          ar: ['المعمارية النظيفة MVVM', 'اختبار الوحدات والواجهات', 'الكاميرا والموقع والإشعارات'],
        },
        resources: {
          en: ['Flutter Architecture Guide', 'Android Architecture Docs'],
          ar: ['دليل معمارية Flutter', 'توثيق معمارية Android'],
        },
        exercises: {
          en: ['Build an attendance or campus map app with location permissions.'],
          ar: ['بناء تطبيق خريطة أو حضور يعتمد على الموقع الجغرافي.'],
        },
        outcomes: {
          en: ['Write maintainable, testable, production-grade mobile code.'],
          ar: ['كتابة شيفرة تطبيقات قابلة للصيانة والاختبار.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'App Store Publishing & CI/CD', ar: 'النشر في المتاجر والأتمتة' },
        topics: {
          en: ['App signing & release builds', 'Play Store / App Store guidelines', 'Crashlytics & analytics'],
          ar: ['توقيع التطبيقات وبناء النسخ النهائية', 'سياسات المتاجر', 'تتبع الأعطال'],
        },
        resources: {
          en: ['Google Play Academy'],
          ar: ['أكاديمية Google Play'],
        },
        exercises: {
          en: ['Prepare a signed release APK/AAB and complete store listing assets.'],
          ar: ['تجهيز نسخة إطلاق موقعة وإعداد صفحة المتجر.'],
        },
        outcomes: {
          en: ['Ready for Junior Mobile Developer roles.'],
          ar: ['الجاهزية لوظائف مطور تطبيقات الهواتف.'],
        },
      },
    ],
    courses: [
      {
        id: 'mob-android',
        title: { en: 'Android Basics with Compose', ar: 'أساسيات Android مع Jetpack Compose' },
        provider: 'Android Developers (Google)',
        description: {
          en: 'Official Google course teaching Kotlin and modern declarative Android UI from scratch.',
          ar: 'دورة Google الرسمية لتعلم لغة Kotlin وبناء واجهات Android الحديثة من الصفر.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://developer.android.com/courses/android-basics-compose/course',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free Google Developer Profile badges earned as you complete units.',
          ar: 'شارات مجانية على ملف مطور Google عند إكمال الوحدات.',
        },
      },
      {
        id: 'mob-flutter',
        title: { en: 'Flutter Official Documentation & Codelabs', ar: 'توثيق ومختبرات Flutter الرسمية' },
        provider: 'Flutter (Google)',
        description: {
          en: 'Step-by-step codelabs for building cross-platform apps with Dart and Flutter.',
          ar: 'مختبرات عملية خطوة بخطوة لبناء تطبيقات متعددة المنصات باستخدام Dart وFlutter.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://docs.flutter.dev/get-started/codelab',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: '100% free official codelabs and documentation.',
          ar: 'مختبرات وتوثيق رسمي مجاني بالكامل بدون شهادة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'Published apps on Google Play or GitHub APK releases are the strongest proof of mobile development skill.',
        ar: 'التطبيقات المنشورة على Google Play أو ملفات APK على GitHub هي أقوى دليل على مهارتك.',
      },
      freeCertificates: {
        en: ['Free learning tracks on Android Developers & Flutter'],
        ar: ['مسارات التعلم المجانية على Android Developers وFlutter'],
      },
      digitalBadges: {
        en: ['Google Developer Profile Badges (Android Basics with Compose)'],
        ar: ['شارات ملف مطور Google'],
      },
      paidExams: {
        en: ['Google Associate Android Developer (when available)'],
        ar: ['شهادات مطوري أندرويد المعتمدة'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Student GPA & Grade Tracker', ar: 'تطبيق متابعة المعدل الجامعي' },
        description: {
          en: 'Calculate semester and cumulative GPA with clean mobile cards.',
          ar: 'حساب المعدل الفصلي والتراكمي بواجهة هاتف نظيفة.',
        },
        outcomes: {
          en: ['Form validation', 'State updates', 'Responsive layout'],
          ar: ['التحقق من المدخلات', 'تحديث الحالة', 'تخطيط متجاوب'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Offline-First Study Flashcards App', ar: 'تطبيق بطاقات مراجعة يعمل بدون إنترنت' },
        description: {
          en: 'Store decks locally and track spaced-repetition progress.',
          ar: 'حفظ البطاقات محلياً ومتابعة تقدم المراجعة.',
        },
        outcomes: {
          en: ['Local database', 'Animations', 'Clean state management'],
          ar: ['قاعدة بيانات محلية', 'الحركات الانتقالية', 'إدارة الحالة'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Campus Ride-Share or Study Group Finder', ar: 'تطبيق تنسيق مجموعات الدراسة' },
        description: {
          en: 'Real-time Firebase-backed app with authentication and push notifications.',
          ar: 'تطبيق فوري مدعوم بـ Firebase مع تسجيل الدخول والإشعارات.',
        },
        outcomes: {
          en: ['Cloud sync', 'Auth', 'Real-time listeners'],
          ar: ['المزامنة السحابية', 'المصادقة', 'التحديث الفوري'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Include screenshots, GIFs, and downloadable release APKs in your GitHub READMEs.',
        ar: 'أضف صوراً وملفات GIF وروابط تحميل APK في ملفات README.',
      },
      linkedin: {
        en: 'Post short screen recordings demonstrating smooth animations and offline features.',
        ar: 'انشر تسجيلات شاشة قصيرة توضح سلاسة التطبيق وميزاته.',
      },
      portfolio: {
        en: 'Highlight both UI polish and technical architecture (e.g., MVVM, caching).',
        ar: 'أبرز جودة الواجهة والمعمارية البرمجية معاً.',
      },
      internshipPrep: {
        en: 'Understand mobile lifecycle, memory management, and async network calls.',
        ar: 'افهم دورة حياة التطبيق وإدارة الذاكرة والاتصال غير المتزامن.',
      },
    },
    futureTrends: {
      en: [
        'On-device AI & CoreML / Gemini Nano integration',
        'Declarative UI everywhere (Jetpack Compose, SwiftUI, Flutter)',
        'Kotlin Multiplatform (KMP) for shared business logic',
        'Foldable & wearable-adaptive layouts',
      ],
      ar: [
        'الذكاء الاصطناعي على الجهاز مباشرة',
        'الواجهات التصريحية في كل المنصات',
        'Kotlin Multiplatform لمشاركة المنطق البرمجي',
        'التصميم المتكيف مع الأجهزة القابلة للطي والساعات',
      ],
    },
  },
];
