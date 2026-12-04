import type { Specialization } from '../../types/techpath';

export const part2Specializations: Specialization[] = [
  {
    id: 'game-development',
    slug: 'game-development',
    iconName: 'Gamepad2',
    accentColor: '#F59E0B',
    accentGlow: 'rgba(245, 158, 11, 0.18)',
    name: {
      en: 'Game Development',
      ar: 'تطوير الألعاب الإلكترونية',
    },
    shortDescription: {
      en: 'Create interactive 2D and 3D worlds, game mechanics, physics, and real-time rendering experiences.',
      ar: 'إنشاء عوالم تفاعلية ثنائية وثلاثية الأبعاد، وميكانيكيات اللعب، والفيزياء، والتصيير الفوري.',
    },
    keySkills: {
      en: ['Unity & C#', 'Unreal Engine & C++', 'Game Physics', '3D Math & Vectors', 'Level Design'],
      ar: ['Unity وC#', 'Unreal Engine وC++', 'فيزياء الألعاب', 'رياضيات الفضاء ثلاثي الأبعاد', 'تصميم المراحل'],
    },
    relatedSlugs: ['ui-ux', 'software-engineering', 'ai-development'],
    introduction: {
      overview: {
        en: 'Game Development blends software engineering, real-time 3D/2D graphics, physics simulation, audio, and interactive storytelling to build video games and simulations.',
        ar: 'يمزج تطوير الألعاب بين هندسة البرمجيات والرسوميات الفورية ومحاكاة الفيزياء والصوتيات والسرد التفاعلي لبناء الألعاب والمحاكاة.',
      },
      importance: {
        en: 'Beyond entertainment, game engines now power architectural visualization, medical training simulations, virtual campus tours, and interactive education.',
        ar: 'إلى جانب الترفيه، تُستخدم محركات الألعاب في التصور المعماري والمحاكاة الطبية والتدريب التفاعلي.',
      },
      applications: {
        en: [
          '2D/3D indie & commercial video games',
          'Educational & medical VR/AR simulations',
          'Digital twins & architectural walkthroughs',
          'Interactive gamified learning apps',
        ],
        ar: [
          'ألعاب الفيديو ثنائية وثلاثية الأبعاد',
          'محاكاة الواقع الافتراضي والمعزز للتعليم والطب',
          'التوائم الرقمية والجولات المعمارية',
          'تطبيقات التعلم التفاعلي',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Gameplay Programmer', ar: 'مبرمج ميكانيكيات اللعب' },
        description: {
          en: 'Implements player controls, combat systems, AI behaviors, and game rules.',
          ar: 'يبرمج تحكم اللاعب وأنظمة اللعب وسلوك الذكاء الاصطناعي وقواعد اللعبة.',
        },
      },
      {
        title: { en: 'Technical Artist', ar: 'فنان تقني (Technical Artist)' },
        description: {
          en: 'Bridges art and engineering with shaders, lighting optimization, and asset pipelines.',
          ar: 'يربط بين الفن والبرمجة عبر المظللات (Shaders) وتحسين الإضاءة والأداء.',
        },
      },
      {
        title: { en: 'Game Designer', ar: 'مصمم ألعاب' },
        description: {
          en: 'Designs levels, progression systems, economy balance, and player experience.',
          ar: 'يصمم المراحل وأنظمة التقدم وتوازن اللعب وتجربة اللاعب.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Engine & Programming', ar: 'المحركات والبرمجة' },
        importance: 'Core',
        items: {
          en: ['Game loop & frame-rate independence', 'Vector math & quaternions', 'Object-oriented & component design'],
          ar: ['حلقة اللعبة واستقلالية الإطارات', 'رياضيات المتجهات', 'البرمجة الكائنية والمكونات'],
        },
      },
      {
        category: { en: 'Graphics & Optimization', ar: 'الرسوميات والتحسين' },
        importance: 'Important',
        items: {
          en: ['Colliders & rigidbody physics', 'Lighting & shaders basics', 'Profiling & memory management'],
          ar: ['التصادمات والفيزياء', 'أساسيات الإضاءة والمظللات', 'تحليل الأداء وإدارة الذاكرة'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'C#', usage: { en: 'Primary scripting language for Unity and Godot.', ar: 'اللغة الأساسية للبرمجة في محرك Unity وGodot.' } },
      { name: 'C++', usage: { en: 'Industry standard for Unreal Engine and high-performance custom engines.', ar: 'المعيار الصناعي لمحرك Unreal Engine والمحركات عالية الأداء.' } },
      { name: 'GDScript', usage: { en: 'Python-like language tailored for the open-source Godot engine.', ar: 'لغة شبيهة ببايثون مخصصة لمحرك Godot مفتوح المصدر.' } },
    ],
    frameworksAndTools: [
      { name: 'Unity', category: { en: 'Game Engine', ar: 'محرك ألعاب' }, description: { en: 'Versatile 2D/3D engine widely used for mobile, PC, and indie games.', ar: 'محرك متعدد الاستخدامات للألعاب ثنائية وثلاثية الأبعاد.' } },
      { name: 'Unreal Engine', category: { en: 'Game Engine', ar: 'محرك ألعاب' }, description: { en: 'AAA-grade 3D engine featuring Blueprints visual scripting and C++.', ar: 'محرك ثلاثي أبعاد عالي الجودة يدعم Blueprints وC++.' } },
      { name: 'Blender', category: { en: '3D Modeling', ar: 'نمذجة ثلاثية الأبعاد' }, description: { en: 'Free, open-source 3D creation suite for modeling, rigging, and animation.', ar: 'برنامج مجاني ومفتوح المصدر للنمذجة والتحريك ثلاثي الأبعاد.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Engine Basics & 2D Mechanics', ar: 'أساسيات المحرك والألعاب ثنائية الأبعاد' },
        topics: {
          en: ['Scene hierarchy & prefabs', '2D movement & collisions', 'UI score & health bars'],
          ar: ['هيكلة المشهد والكائنات', 'الحركة والتصادم ثنائي الأبعاد', 'واجهات النقاط والصحة'],
        },
        resources: {
          en: ['Unity Learn Junior Programmer', 'Godot Official Docs'],
          ar: ['مسار المبرمج المبتدئ من Unity', 'توثيق Godot الرسمي'],
        },
        exercises: {
          en: ['Build a complete 2D platformer or endless runner with sound effects.'],
          ar: ['بناء لعبة منصات ثنائية الأبعاد كاملة مع مؤثرات صوتية.'],
        },
        outcomes: {
          en: ['Ship your first playable 2D game.'],
          ar: ['إطلاق أول لعبة ثنائية أبعاد قابلة للعب.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: '3D Worlds, Physics & State Machines', ar: 'العوالم ثلاثية الأبعاد وآلات الحالة' },
        topics: {
          en: ['3D camera controllers', 'Finite State Machines (FSM)', 'Audio & particle systems'],
          ar: ['التحكم بالكاميرا ثلاثية الأبعاد', 'آلات الحالة المحدودة', 'الصوتيات والجسيمات'],
        },
        resources: {
          en: ['Unreal Engine Learning', 'Unity Learn Creative Core'],
          ar: ['منصة تعلم Unreal Engine', 'مسار Creative Core في Unity'],
        },
        exercises: {
          en: ['Create a 3D obstacle course with checkpoints and enemy patrol AI.'],
          ar: ['إنشاء مسار عقبات ثلاثي الأبعاد مع نقاط حفظ وذكاء اصطناعي بسيط.'],
        },
        outcomes: {
          en: ['Build structured 3D gameplay loops.'],
          ar: ['بناء دورات لعب ثلاثية أبعاد منظمة.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Shaders, Optimization & Networking', ar: 'المظللات والتحسين واللعب الجماعي' },
        topics: {
          en: ['Draw call batching & LODs', 'Basic shader graphs', 'Multiplayer state sync'],
          ar: ['تحسين الأداء وLODs', 'رسوم المظللات', 'مزامنة اللعب الجماعي'],
        },
        resources: {
          en: ['Unity Profiling Docs', 'Unreal Networking Guide'],
          ar: ['دليل تحليل الأداء في Unity', 'دليل الشبكات في Unreal'],
        },
        exercises: {
          en: ['Profile a 3D scene and optimize it to maintain 60 FPS.'],
          ar: ['تحليل مشهد ثلاثي الأبعاد وتحسينه للعمل بسرعة 60 إطاراً بالثانية.'],
        },
        outcomes: {
          en: ['Deliver smooth, optimized game experiences.'],
          ar: ['تقديم تجارب لعب سلسة ومحسنة الأداء.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Game Jams, Publishing & Portfolio', ar: 'مسابقات الألعاب والنشر' },
        topics: {
          en: ['48-hour Game Jams', 'Cross-platform builds (WebGL/PC/Mobile)', 'Itch.io / Steam publishing'],
          ar: ['مسابقات تطوير الألعاب', 'البناء متعدد المنصات', 'النشر على Itch.io وSteam'],
        },
        resources: {
          en: ['Itch.io Creator Docs'],
          ar: ['دليل المطورين في Itch.io'],
        },
        exercises: {
          en: ['Participate in a Game Jam and publish a playable WebGL build.'],
          ar: ['المشاركة في مسابقة ألعاب ونشر نسخة WebGL قابلة للعب.'],
        },
        outcomes: {
          en: ['Ready for Junior Gameplay Programmer or Technical Artist roles.'],
          ar: ['الجاهزية لوظائف مبرمج ألعاب مبتدئ.'],
        },
      },
    ],
    courses: [
      {
        id: 'game-unity',
        title: { en: 'Unity Learn: Junior Programmer Pathway', ar: 'مسار المبرمج المبتدئ في Unity' },
        provider: 'Unity Learn',
        description: {
          en: 'Official guided pathway teaching C# programming, Unity workflows, and debugging through real projects.',
          ar: 'مسار رسمي لتعلم برمجة C# وسير العمل في Unity عبر مشاريع حقيقية.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.unity.com/pathway/junior-programmer',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free Unity Learn pathway badge upon completing all missions.',
          ar: 'شارة مجانية من Unity Learn عند إكمال جميع المهام.',
        },
      },
      {
        id: 'game-unreal',
        title: { en: 'Unreal Engine Official Learning', ar: 'التعلم الرسمي لمحرك Unreal Engine' },
        provider: 'Unreal Engine Learning (Epic Games)',
        description: {
          en: 'Free official courses on Blueprints, C++, materials, lighting, and level design.',
          ar: 'دورات رسمية مجانية حول Blueprints وC++ والإضاءة وتصميم المراحل.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://dev.epicgames.com/community/learning',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: '100% free official courses and sample projects.',
          ar: 'دورات ومشاريع نموذجية مجانية بالكامل.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'Playable demos on Itch.io and clean C#/C++ code on GitHub are the #1 hiring criteria in game development.',
        ar: 'الألعاب القابلة للعب على Itch.io والشيفرة النظيفة على GitHub هي المعيار الأول للتوظيف في تطوير الألعاب.',
      },
      freeCertificates: {
        en: ['Unity Learn Pathway completion badges'],
        ar: ['شارات إتمام مسارات Unity Learn'],
      },
      digitalBadges: {
        en: ['Unity Essentials & Junior Programmer Badges'],
        ar: ['شارات أساسيات Unity والمبرمج المبتدئ'],
      },
      paidExams: {
        en: ['Unity Certified User / Associate Programmer (paid exam)'],
        ar: ['شهادات Unity المعتمدة (اختبار مدفوع)'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: '2D Arcade Space Shooter', ar: 'لعبة إطلاق نار فضائية ثنائية الأبعاد' },
        description: {
          en: 'Build player movement, projectile pooling, enemy waves, and a high-score screen.',
          ar: 'بناء حركة اللاعب وموجات الأعداء وشاشة أعلى النقاط.',
        },
        outcomes: {
          en: ['2D physics', 'Prefabs', 'UI Canvas'],
          ar: ['الفيزياء ثنائية الأبعاد', 'الكائنات الجاهزة', 'واجهات اللعب'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: '3D Virtual University Tour', ar: 'جولة جامعية ثلاثية الأبعاد' },
        description: {
          en: 'Create an interactive first-person walkthrough of a campus building with info popups.',
          ar: 'إنشاء جولة تفاعلية ثلاثية الأبعاد لمبنى جامعي مع نوافذ معلومات.',
        },
        outcomes: {
          en: ['First-person controller', 'Lighting baking', 'Interactive triggers'],
          ar: ['التحكم بالمنظور الأول', 'الإضاءة', 'التفاعل مع العناصر'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'AI-Driven Tactical Puzzle Game', ar: 'لعبة ألغاز تكتيكية بالذكاء الاصطناعي' },
        description: {
          en: 'Implement A* pathfinding, turn-based state machines, and procedural level generation.',
          ar: 'تطبيق خوارزمية A* للبحث عن المسار وتوليد المراحل.',
        },
        outcomes: {
          en: ['Pathfinding algorithms', 'State architecture', 'WebGL export'],
          ar: ['خوارزميات المسار', 'معمارية الحالة', 'التصدير للويب'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Use Git LFS for assets and keep C#/C++ scripts cleanly organized.',
        ar: 'استخدم Git LFS للأصول الضخمة ونظّم ملفات الشيفرة البرمجية.',
      },
      linkedin: {
        en: 'Post 30-second gameplay GIFs showing mechanics you programmed.',
        ar: 'انشر مقاطع قصيرة توضح ميكانيكيات اللعب التي برمجتها.',
      },
      portfolio: {
        en: 'Host playable WebGL builds on Itch.io so recruiters can test your games in 1 click.',
        ar: 'ارفع نسخ WebGL قابلة للعب على Itch.io لتجربتها بنقرة واحدة.',
      },
      internshipPrep: {
        en: 'Review vector math (dot/cross product), object pooling, and component-based design.',
        ar: 'راجع رياضيات المتجهات وتجميع الكائنات والتصميم القائم على المكونات.',
      },
    },
    futureTrends: {
      en: [
        'Procedural content & AI-assisted NPC behavior',
        'Real-time ray tracing & neural rendering',
        'Cross-platform cloud gaming & WebGPU',
        'Spatial computing & mixed reality (XR)',
      ],
      ar: [
        'توليد المحتوى وذكاء الشخصيات غير القابلة للعب',
        'تتبع الأشعة الفوري والتصيير العصبي',
        'الألعاب السحابية وWebGPU',
        'الحوسبة المكانية والواقع المختلط (XR)',
      ],
    },
  },

  {
    id: 'networking',
    slug: 'networking',
    iconName: 'Network',
    accentColor: '#06B6D4',
    accentGlow: 'rgba(6, 182, 212, 0.18)',
    name: {
      en: 'Computer Networking',
      ar: 'شبكات الحاسوب',
    },
    shortDescription: {
      en: 'Design, configure, and troubleshoot the routers, switches, and protocols that connect the digital world.',
      ar: 'تصميم وإعداد واستكشاف أخطاء الموجهات والمبدلات والبروتوكولات التي تربط العالم الرقمي.',
    },
    keySkills: {
      en: ['TCP/IP & Subnetting', 'Routing & Switching', 'VLANs & VPNs', 'DNS & DHCP', 'Network Troubleshooting'],
      ar: ['TCP/IP وتقسيم الشبكات', 'التوجيه والتبديل', 'VLANs وVPNs', 'DNS وDHCP', 'استكشاف أخطاء الشبكات'],
    },
    relatedSlugs: ['cybersecurity', 'iot', 'software-engineering'],
    introduction: {
      overview: {
        en: 'Computer Networking is the backbone of all modern technology—covering how data packets travel reliably and securely across local area networks (LANs), enterprise campuses, and the global internet.',
        ar: 'شبكات الحاسوب هي العمود الفقري للتكنولوجيا الحديثة، وتغطي كيفية انتقال حزم البيانات بأمان وموثوقية عبر الشبكات المحلية والإنترنت العالمي.',
      },
      importance: {
        en: 'Every cloud service, website, IoT sensor, and AI cluster depends on fast, resilient, and properly configured networks.',
        ar: 'تعتمد كل خدمة سحابية وموقع ويب وجهاز ذكي على شبكات سريعة وموثوقة ومضبوطة بشكل سليم.',
      },
      applications: {
        en: [
          'University & enterprise campus networks',
          'Cloud virtual private clouds (VPCs)',
          'Data center switching & load balancing',
          'Wireless & 5G infrastructure',
        ],
        ar: [
          'شبكات الجامعات والمؤسسات الكبرى',
          'الشبكات السحابية الخاصة (VPC)',
          'مراكز البيانات وموازنة الأحمال',
          'البنية التحتية اللاسلكية وشبكات 5G',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Network Engineer', ar: 'مهندس شبكات' },
        description: {
          en: 'Designs, deploys, and maintains routers, switches, firewalls, and WAN links.',
          ar: 'يصمم وينشر ويدير الموجهات والمبدلات وجدران الحماية.',
        },
      },
      {
        title: { en: 'Network Administrator', ar: 'مدير شبكات' },
        description: {
          en: 'Manages daily network health, IP addressing, VLANs, and user connectivity.',
          ar: 'يدير صحة الشبكة اليومية وعناوين IP وVLANs واتصال المستخدمين.',
        },
      },
      {
        title: { en: 'Cloud Network Specialist', ar: 'أخصائي شبكات سحابية' },
        description: {
          en: 'Architects hybrid cloud connectivity, VPC peering, and zero-trust routing.',
          ar: 'يصمم الاتصال السحابي الهجين وتوجيه الشبكات الآمن.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Core Networking', ar: 'أساسيات الشبكات' },
        importance: 'Core',
        items: {
          en: ['OSI & TCP/IP models', 'IPv4/IPv6 subnetting', 'ARP, ICMP, DNS, DHCP'],
          ar: ['نموذجا OSI وTCP/IP', 'تقسيم الشبكات IPv4/IPv6', 'بروتوكولات ARP وDNS وDHCP'],
        },
      },
      {
        category: { en: 'Infrastructure & Automation', ar: 'البنية التحتية والأتمتة' },
        importance: 'Important',
        items: {
          en: ['VLANs & trunking', 'OSPF / BGP routing basics', 'Python network automation'],
          ar: ['شبكات VLAN', 'أساسيات التوجيه OSPF/BGP', 'أتمتة الشبكات ببايثون'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Python', usage: { en: 'Automating router/switch configurations with Netmiko and Paramiko.', ar: 'أتمتة إعدادات الموجهات والمبدلات.' } },
      { name: 'Bash', usage: { en: 'Running diagnostic tools (ping, traceroute, tcpdump, ss) on Linux.', ar: 'تشغيل أدوات الفحص والتشخيص على لينكس.' } },
    ],
    frameworksAndTools: [
      { name: 'Cisco Packet Tracer', category: { en: 'Simulator', ar: 'محاكي شبكات' }, description: { en: 'Free visual network simulation tool for practicing routing and switching.', ar: 'أداة محاكاة مجانية للتدرب على التوجيه والتبديل.' } },
      { name: 'Wireshark', category: { en: 'Packet Analysis', ar: 'تحليل الحزم' }, description: { en: 'Deep packet inspection for diagnosing network latency and protocol issues.', ar: 'فحص حزم الشبكة لتشخيص الأعطال.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'OSI Model, IPv4 Subnetting & Cabling', ar: 'نموذج OSI وتقسيم الشبكات' },
        topics: {
          en: ['OSI 7 layers', 'Binary & IPv4 subnetting', 'Ethernet & Wi-Fi basics'],
          ar: ['طبقات OSI السبع', 'تقسيم عناوين IPv4', 'أساسيات الإيثرنت والواي فاي'],
        },
        resources: {
          en: ['Cisco Networking Basics'],
          ar: ['أساسيات الشبكات من Cisco'],
        },
        exercises: {
          en: ['Subnet a /24 network into 4 departments in Packet Tracer.'],
          ar: ['تقسيم شبكة /24 إلى 4 أقسام في Packet Tracer.'],
        },
        outcomes: {
          en: ['Calculate subnets fluently and explain how packets travel.'],
          ar: ['حساب الشبكات الفرعية وفهم مسار الحزم.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Switching, VLANs & Routing', ar: 'التبديل وVLANs والتوجيه' },
        topics: {
          en: ['VLANs & 802.1Q trunking', 'Static routing & OSPF', 'NAT & ACLs'],
          ar: ['شبكات VLAN', 'التوجيه الثابت وOSPF', 'ترجمة العناوين NAT وقوائم الوصول'],
        },
        resources: {
          en: ['Cisco CCNA Preparation Resources'],
          ar: ['مصادر التحضير لـ CCNA من Cisco'],
        },
        exercises: {
          en: ['Configure inter-VLAN routing between Student and Faculty networks.'],
          ar: ['إعداد التوجيه بين شبكتي الطلبة وأعضاء هيئة التدريس.'],
        },
        outcomes: {
          en: ['Design segmented, secure campus LANs.'],
          ar: ['تصميم شبكات محلية مقسمة وآمنة.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Network Security, VPNs & Cloud', ar: 'أمن الشبكات وVPN والسحابة' },
        topics: {
          en: ['IPsec / WireGuard VPNs', 'Firewall policies', 'Cloud VPCs & Load Balancers'],
          ar: ['شبكات VPN', 'سياسات جدران الحماية', 'الشبكات السحابية وموازنة الأحمال'],
        },
        resources: {
          en: ['Microsoft Learn Azure Networking'],
          ar: ['شبكات Azure من Microsoft Learn'],
        },
        exercises: {
          en: ['Inspect a TLS handshake and DNS query in Wireshark.'],
          ar: ['فحص مصافحة TLS واستعلام DNS في Wireshark.'],
        },
        outcomes: {
          en: ['Troubleshoot complex connectivity and security issues.'],
          ar: ['حل مشكلات الاتصال والأمان المعقدة.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Network Automation & Enterprise Ops', ar: 'أتمتة الشبكات وعمليات المؤسسات' },
        topics: {
          en: ['Python Netmiko/NAPALM', 'SD-WAN concepts', 'SNMP & telemetry'],
          ar: ['أتمتة الشبكات ببايثون', 'مفاهيم SD-WAN', 'مراقبة الشبكات'],
        },
        resources: {
          en: ['Cisco DevNet'],
          ar: ['منصة Cisco DevNet'],
        },
        exercises: {
          en: ['Write a Python script to back up configurations from simulated switches.'],
          ar: ['كتابة سكربت بايثون لنسخ إعدادات المبدلات احتياطياً.'],
        },
        outcomes: {
          en: ['Ready for Network Engineer and Infrastructure roles.'],
          ar: ['الجاهزية لوظائف مهندس الشبكات والبنية التحتية.'],
        },
      },
    ],
    courses: [
      {
        id: 'net-cisco-basics',
        title: { en: 'Networking Basics', ar: 'أساسيات الشبكات' },
        provider: 'Cisco Networking Academy',
        description: {
          en: 'Covers how networks communicate, IPv4/IPv6 addressing, routers, and home/campus wireless setup.',
          ar: 'يغطي آلية تواصل الشبكات وعناوين IPv4/IPv6 والموجهات والشبكات اللاسلكية.',
        },
        level: 'Beginner',
        duration: { en: 'Self-paced (~22 hours)', ar: 'ذاتي (~22 ساعة)' },
        language: { en: 'English / Arabic available', ar: 'متاح بالإنجليزية والعربية' },
        url: 'https://www.netacad.com/courses/networking-basics',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free Cisco digital badge upon completing the course.',
          ar: 'شارة رقمية مجانية من Cisco عند إكمال الدورة.',
        },
      },
      {
        id: 'net-ms-azure',
        title: { en: 'Configure and Manage Virtual Networks', ar: 'إعداد وإدارة الشبكات الافتراضية' },
        provider: 'Microsoft Learn',
        description: {
          en: 'Learn cloud subnets, network security groups, peering, and hybrid routing.',
          ar: 'تعلّم الشبكات السحابية الفرعية ومجموعات الأمان والتوجيه الهجين.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.microsoft.com/en-us/training/paths/az-104-manage-virtual-networks/',
        isFree: true,
        certificateType: 'Free Learning (Paid Exam)',
        certificateCondition: {
          en: 'Free modules; AZ-104 / AZ-700 exams are paid.',
          ar: 'الوحدات مجانية؛ الاختبارات الرسمية مدفوعة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'Cisco Networking Academy offers free foundational badges, while CCNA is the globally recognized paid industry exam.',
        ar: 'تقدم أكاديمية Cisco شارات تأسيسية مجانية، بينما تعد شهادة CCNA المعيار العالمي المدفوع.',
      },
      freeCertificates: {
        en: ['Cisco Networking Academy completion certificates'],
        ar: ['شهادات إتمام أكاديمية Cisco'],
      },
      digitalBadges: {
        en: ['Cisco Networking Basics Badge', 'Cisco Network Technician Career Path'],
        ar: ['شارة أساسيات الشبكات من Cisco'],
      },
      paidExams: {
        en: ['Cisco CCNA (200-301)', 'CompTIA Network+'],
        ar: ['Cisco CCNA', 'CompTIA Network+'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Small Office / Campus Lab in Packet Tracer', ar: 'مختبر شبكة مكتب صغير في Packet Tracer' },
        description: {
          en: 'Connect PCs, a switch, a router, and a DHCP server with full ping connectivity.',
          ar: 'ربط الحواسيب والمبدل والموجه وخادم DHCP مع اختبار الاتصال.',
        },
        outcomes: {
          en: ['IP addressing', 'DHCP setup', 'Connectivity testing'],
          ar: ['عنونة IP', 'إعداد DHCP', 'اختبار الاتصال'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Multi-Department VLAN & OSPF Topology', ar: 'شبكة أقسام متعددة بـ VLAN وOSPF' },
        description: {
          en: 'Segment traffic by department and configure dynamic OSPF routing.',
          ar: 'تقسيم الشبكة حسب الأقسام وإعداد التوجيه الديناميكي OSPF.',
        },
        outcomes: {
          en: ['VLANs', 'Router-on-a-stick', 'OSPF'],
          ar: ['شبكات VLAN', 'التوجيه الديناميكي OSPF'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Automated Network Health Checker', ar: 'أداة فحص صحة الشبكة تلقائياً' },
        description: {
          en: 'Write a Python script that checks latency, DNS resolution, and port availability.',
          ar: 'كتابة سكربت بايثون لفحص زمن الاستجابة وDNS والمنافذ.',
        },
        outcomes: {
          en: ['Python sockets', 'CLI reporting'],
          ar: ['مقابس بايثون', 'تقارير سطر الأوامر'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Publish Packet Tracer (.pkt) topologies with IP tables and Python automation scripts.',
        ar: 'انشر ملفات Packet Tracer مع جداول العناوين وسكربتات الأتمتة.',
      },
      linkedin: {
        en: 'Showcase Cisco badges and network architecture diagrams you designed.',
        ar: 'اعرض شارات Cisco ومخططات الشبكات التي صممتها.',
      },
      portfolio: {
        en: 'Document troubleshooting steps clearly—employers value structured root-cause analysis.',
        ar: 'وثّق خطوات استكشاف الأخطاء بوضوح لإبراز مهاراتك التحليلية.',
      },
      internshipPrep: {
        en: 'Master subnetting in your head and explain what happens when you type a URL in a browser.',
        ar: 'أتقن تقسيم الشبكات واشرح ما يحدث عند كتابة رابط موقع في المتصفح.',
      },
    },
    futureTrends: {
      en: [
        'Software-Defined Networking (SDN) & Intent-Based Networking',
        'AI-driven network observability (AIOps)',
        'Wi-Fi 7 & private 5G campus networks',
        'SASE (Secure Access Service Edge)',
      ],
      ar: [
        'الشبكات المعرفة بالبرمجيات (SDN)',
        'مراقبة الشبكات بالذكاء الاصطناعي (AIOps)',
        'شبكات Wi-Fi 7 و5G الخاصة',
        'معمارية SASE السحابية',
      ],
    },
  },

  {
    id: 'databases',
    slug: 'databases',
    iconName: 'Database',
    accentColor: '#3B82F6',
    accentGlow: 'rgba(59, 130, 246, 0.18)',
    name: {
      en: 'Database Development (SQL & NoSQL)',
      ar: 'تطوير قواعد البيانات (SQL وNoSQL)',
    },
    shortDescription: {
      en: 'Design, query, and optimize relational and non-relational data systems that power modern applications.',
      ar: 'تصميم واستعلام وتحسين أنظمة البيانات العلائقية وغير العلائقية التي تشغل التطبيقات الحديثة.',
    },
    keySkills: {
      en: ['SQL & PostgreSQL', 'MongoDB (NoSQL)', 'Data Modeling & ERD', 'Indexing & Performance', 'Transactions (ACID)'],
      ar: ['SQL وPostgreSQL', 'MongoDB (NoSQL)', 'نمذجة البيانات', 'الفهرسة والأداء', 'المعاملات ACID'],
    },
    relatedSlugs: ['web-development', 'software-engineering', 'ai-development'],
    introduction: {
      overview: {
        en: 'Database Development focuses on structuring, storing, querying, and protecting data using Relational Databases (SQL like PostgreSQL/MySQL) and NoSQL Databases (like MongoDB and Redis).',
        ar: 'يركز تطوير قواعد البيانات على هيكلة وتخزين واستعلام وحماية البيانات باستخدام قواعد البيانات العلائقية (SQL مثل PostgreSQL) وغير العلائقية (NoSQL مثل MongoDB).',
      },
      importance: {
        en: 'Every application—from banking to social media and university records—relies on fast, accurate, and scalable data storage.',
        ar: 'يعتمد كل تطبيق—من البنوك إلى السجلات الجامعية—على تخزين بيانات سريع ودقيق وقابل للتوسع.',
      },
      applications: {
        en: [
          'University student information & grading systems',
          'E-commerce inventory & order transactions',
          'Real-time analytics & caching layers',
          'Vector databases for AI search',
        ],
        ar: [
          'أنظمة معلومات الطلبة والدرجات الجامعية',
          'إدارة المخزون والطلبات التجارية',
          'التحليلات الفورية وطبقات التخزين المؤقت',
          'قواعد البيانات المتجهية للبحث بالذكاء الاصطناعي',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Database Developer', ar: 'مطور قواعد بيانات' },
        description: {
          en: 'Designs schemas, writes complex SQL/aggregation queries, and optimizes database performance.',
          ar: 'يصمم الجداول والمخططات ويكتب الاستعلامات المعقدة ويحسن الأداء.',
        },
      },
      {
        title: { en: 'Database Administrator (DBA)', ar: 'مدير قواعد بيانات (DBA)' },
        description: {
          en: 'Manages backups, replication, security, high availability, and disaster recovery.',
          ar: 'يدير النسخ الاحتياطي والنسخ المتماثل والأمان والتوافر العالي.',
        },
      },
      {
        title: { en: 'Data Engineer', ar: 'مهندس بيانات' },
        description: {
          en: 'Builds ETL pipelines and data warehouses connecting multiple databases.',
          ar: 'يبني خطوط نقل البيانات ومستودعات البيانات.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Relational (SQL)', ar: 'قواعد البيانات العلائقية' },
        importance: 'Core',
        items: {
          en: ['Normalization (1NF–3NF) & ERDs', 'JOINs, CTEs, Window Functions', 'Indexes & EXPLAIN plans'],
          ar: ['التطبيع ومخططات ERD', 'الربط JOINs والدوال النافذية', 'الفهارس وتحليل الاستعلامات'],
        },
      },
      {
        category: { en: 'NoSQL & Operations', ar: 'قواعد NoSQL والعمليات' },
        importance: 'Important',
        items: {
          en: ['Document modeling (MongoDB)', 'Key-value caching (Redis)', 'Backup & ACID transactions'],
          ar: ['نمذجة المستندات (MongoDB)', 'التخزين المؤقت (Redis)', 'النسخ الاحتياطي والمعاملات'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'SQL', usage: { en: 'Universal query language for PostgreSQL, MySQL, and SQL Server.', ar: 'لغة الاستعلام العالمية لقواعد البيانات العلائقية.' } },
      { name: 'JavaScript / Python', usage: { en: 'Used for MongoDB queries, ORMs, and database migration scripts.', ar: 'تُستخدم لاستعلامات MongoDB وأدوات الترحيل.' } },
    ],
    frameworksAndTools: [
      { name: 'PostgreSQL', category: { en: 'Relational DB', ar: 'قاعدة علائقية' }, description: { en: 'Advanced open-source relational database known for reliability and standards.', ar: 'قاعدة بيانات علائقية مفتوحة المصدر عالية الموثوقية.' } },
      { name: 'MongoDB', category: { en: 'NoSQL DB', ar: 'قاعدة غير علائقية' }, description: { en: 'Leading document-oriented NoSQL database for flexible JSON-like schemas.', ar: 'قاعدة بيانات مستندية مرنة لتخزين بيانات JSON.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'SQL Fundamentals & Data Modeling', ar: 'أساسيات SQL ونمذجة البيانات' },
        topics: {
          en: ['SELECT, WHERE, GROUP BY, JOIN', 'Primary & Foreign Keys', 'ERD design'],
          ar: ['استعلامات SELECT وJOIN', 'المفاتيح الأساسية والأجنبية', 'تصميم مخططات ERD'],
        },
        resources: {
          en: ['freeCodeCamp Relational Database', 'Microsoft Learn SQL'],
          ar: ['شهادة قواعد البيانات من freeCodeCamp', 'دروس SQL من Microsoft Learn'],
        },
        exercises: {
          en: ['Design an ERD for a university library and write 10 SQL queries.'],
          ar: ['تصميم مخطط لمكتبة جامعية وكتابة 10 استعلامات SQL.'],
        },
        outcomes: {
          en: ['Model clean relational schemas and write accurate queries.'],
          ar: ['تصميم مخططات علائقية نظيفة وكتابة استعلامات دقيقة.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'NoSQL with MongoDB & Indexing', ar: 'قواعد NoSQL والفهرسة' },
        topics: {
          en: ['Document embedding vs referencing', 'Aggregation pipelines', 'B-Tree indexes'],
          ar: ['التضمين مقابل الربط في المستندات', 'أنابيب التجميع', 'فهارس B-Tree'],
        },
        resources: {
          en: ['MongoDB University'],
          ar: ['جامعة MongoDB'],
        },
        exercises: {
          en: ['Build a product catalog in MongoDB and benchmark indexed vs unindexed queries.'],
          ar: ['بناء كتالوج منتجات في MongoDB ومقارنة سرعة الاستعلام بالفهارس.'],
        },
        outcomes: {
          en: ['Choose between SQL and NoSQL based on workload.'],
          ar: ['اختيار SQL أو NoSQL بناءً على طبيعة المشروع.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'Transactions, Security & Optimization', ar: 'المعاملات والأمان والتحسين' },
        topics: {
          en: ['ACID & isolation levels', 'Query execution plans', 'SQL injection prevention'],
          ar: ['خصائص ACID ومستويات العزل', 'خطط تنفيذ الاستعلام', 'منع حقن SQL'],
        },
        resources: {
          en: ['PostgreSQL Official Docs'],
          ar: ['توثيق PostgreSQL الرسمي'],
        },
        exercises: {
          en: ['Analyze a slow query with EXPLAIN ANALYZE and optimize it.'],
          ar: ['تحليل استعلام بطيء باستخدام EXPLAIN ANALYZE وتحسينه.'],
        },
        outcomes: {
          en: ['Tune production databases for speed and data integrity.'],
          ar: ['ضبط قواعد البيانات لتحقيق السرعة وسلامة البيانات.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Replication, Cloud DBs & Vector Search', ar: 'النسخ المتماثل والسحابة والبحث المتجهي' },
        topics: {
          en: ['Read replicas & sharding', 'Managed cloud databases', 'pgvector for AI'],
          ar: ['النسخ المتماثل والتجزئة', 'قواعد البيانات السحابية', 'pgvector للذكاء الاصطناعي'],
        },
        resources: {
          en: ['MongoDB Atlas Docs', 'Azure SQL / PostgreSQL Docs'],
          ar: ['توثيق MongoDB Atlas', 'توثيق قواعد البيانات السحابية'],
        },
        exercises: {
          en: ['Deploy a cloud database with automated backups and connection pooling.'],
          ar: ['نشر قاعدة بيانات سحابية مع نسخ احتياطي تلقائي.'],
        },
        outcomes: {
          en: ['Ready for Database Developer or Backend/Data roles.'],
          ar: ['الجاهزية لوظائف مطور قواعد البيانات أو مهندس البيانات.'],
        },
      },
    ],
    courses: [
      {
        id: 'db-mongo',
        title: { en: 'MongoDB Developer Learning Path', ar: 'مسار مطور MongoDB' },
        provider: 'MongoDB University',
        description: {
          en: 'Official free courses covering document modeling, CRUD, aggregation, and indexing.',
          ar: 'دورات رسمية مجانية تغطي نمذجة المستندات وCRUD والتجميع والفهرسة.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.mongodb.com/',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: {
          en: 'Free proof-of-completion certificates for learning paths; official Associate exam is paid.',
          ar: 'شهادات إتمام مجانية لمسارات التعلم؛ الاختبار الرسمي المعتمد مدفوع.',
        },
      },
      {
        id: 'db-fcc',
        title: { en: 'Relational Database Certification', ar: 'شهادة قواعد البيانات العلائقية' },
        provider: 'freeCodeCamp',
        description: {
          en: 'Hands-on PostgreSQL, Bash, and Git projects built inside a real terminal environment.',
          ar: 'مشاريع عملية على PostgreSQL وBash وGit.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://www.freecodecamp.org/learn/relational-database/',
        isFree: true,
        certificateType: 'Free Certificate',
        certificateCondition: {
          en: '100% free verified certificate upon completing all 5 required projects.',
          ar: 'شهادة مجانية وموثوقة بالكامل عند إكمال المشاريع الخمسة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'freeCodeCamp and MongoDB University offer strong free learning certificates.',
        ar: 'تقدم freeCodeCamp وMongoDB University شهادات تعلم مجانية قوية.',
      },
      freeCertificates: {
        en: ['freeCodeCamp Relational Database Certification', 'MongoDB University Learning Path Certificates'],
        ar: ['شهادة قواعد البيانات من freeCodeCamp', 'شهادات مسارات جامعة MongoDB'],
      },
      digitalBadges: {
        en: ['IBM SkillsBuild Data Fundamentals'],
        ar: ['شارة أساسيات البيانات من IBM SkillsBuild'],
      },
      paidExams: {
        en: ['MongoDB Associate Developer', 'Microsoft Azure Data Fundamentals (DP-900)'],
        ar: ['MongoDB Associate Developer', 'Microsoft DP-900'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'University Course & Enrollment Schema', ar: 'مخطط قاعدة بيانات تسجيل المواد الجامعية' },
        description: {
          en: 'Design normalized tables for students, courses, instructors, and grades.',
          ar: 'تصميم جداول مطبعة للطلبة والمواد والمدرسين والدرجات.',
        },
        outcomes: {
          en: ['ERD design', 'Foreign keys', 'JOIN queries'],
          ar: ['تصميم ERD', 'المفاتيح الأجنبية', 'استعلامات JOIN'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'E-Commerce Analytics Dashboard Queries', ar: 'استعلامات تحليلات متجر إلكتروني' },
        description: {
          en: 'Write window functions and aggregation pipelines to compute monthly revenue and top products.',
          ar: 'كتابة دوال نافذية لحساب الإيرادات الشهرية وأكثر المنتجات مبيعاً.',
        },
        outcomes: {
          en: ['Window functions', 'CTEs', 'Aggregation'],
          ar: ['الدوال النافذية', 'CTEs', 'التجميع'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Hybrid SQL + Redis Caching API', ar: 'واجهة برمجة هجينة مع SQL وRedis' },
        description: {
          en: 'Pair PostgreSQL with Redis caching to cut repeated read latency.',
          ar: 'دمج PostgreSQL مع Redis لتسريع القراءة المتكررة.',
        },
        outcomes: {
          en: ['Caching strategies', 'Performance benchmarking'],
          ar: ['استراتيجيات التخزين المؤقت', 'قياس الأداء'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Include SQL migration files, ERD diagrams, and seed scripts in your repositories.',
        ar: 'أضف ملفات الترحيل ومخططات ERD وبيانات الاختبار في مستودعاتك.',
      },
      linkedin: {
        en: 'Share before/after query optimization wins.',
        ar: 'شارك نتائج تحسين سرعة الاستعلامات قبل وبعد.',
      },
      portfolio: {
        en: 'Explain why you chose SQL or NoSQL for each project.',
        ar: 'اشرح سبب اختيارك لـ SQL أو NoSQL في كل مشروع.',
      },
      internshipPrep: {
        en: 'Practice writing JOINs, GROUP BY, and explaining indexes in interviews.',
        ar: 'تدرّب على كتابة استعلامات JOIN وGROUP BY وشرح الفهارس.',
      },
    },
    futureTrends: {
      en: [
        'Vector databases & pgvector for AI/RAG applications',
        'Serverless & distributed SQL (e.g., Neon, CockroachDB)',
        'Natural-language-to-SQL developer assistants',
        'Real-time streaming analytics',
      ],
      ar: [
        'قواعد البيانات المتجهية لتطبيقات الذكاء الاصطناعي',
        'قواعد SQL الموزعة والسحابية بدون خادم',
        'تحويل اللغة الطبيعية إلى استعلامات SQL',
        'تحليلات البث الفوري للبيانات',
      ],
    },
  },

  {
    id: 'software-engineering',
    slug: 'software-engineering',
    iconName: 'Code2',
    accentColor: '#6366F1',
    accentGlow: 'rgba(99, 102, 241, 0.18)',
    name: {
      en: 'Software Engineering',
      ar: 'هندسة البرمجيات',
    },
    shortDescription: {
      en: 'Apply engineering principles, clean architecture, testing, and DevOps to build reliable, scalable software.',
      ar: 'تطبيق المبادئ الهندسية والمعمارية النظيفة والاختبار وDevOps لبناء برمجيات موثوقة وقابلة للتوسع.',
    },
    keySkills: {
      en: ['Data Structures & Algorithms', 'System Design', 'Clean Code & OOP', 'Automated Testing', 'CI/CD & Docker'],
      ar: ['هياكل البيانات والخوارزميات', 'تصميم الأنظمة', 'الشيفرة النظيفة', 'الاختبار الآلي', 'CI/CD وDocker'],
    },
    relatedSlugs: ['web-development', 'databases', 'ai-development'],
    introduction: {
      overview: {
        en: 'Software Engineering is the disciplined application of engineering principles to design, develop, test, deploy, and maintain complex software systems over time.',
        ar: 'هندسة البرمجيات هي التطبيق المنضبط للمبادئ الهندسية لتصميم وتطوير واختبار ونشر وصيانة الأنظمة البرمجية المعقدة.',
      },
      importance: {
        en: 'Writing code that works once is easy; engineering software that teams can maintain, scale, and test safely for years is what separates hobbyists from professionals.',
        ar: 'كتابة شيفرة تعمل مرة واحدة أمر سهل، لكن هندسة برمجيات قابلة للصيانة والتوسع والاختبار لسنوات هو ما يميز المهندس المحترف.',
      },
      applications: {
        en: [
          'Large-scale distributed backend services',
          'Enterprise & financial software platforms',
          'Developer tools & cloud infrastructure',
          'Automated CI/CD & DevOps pipelines',
        ],
        ar: [
          'الخدمات الخلفية الموزعة واسعة النطاق',
          'المنصات البرمجية للمؤسسات والبنوك',
          'أدوات المطورين والبنية السحابية',
          'خطوط النشر والتكامل المستمر CI/CD',
        ],
      },
    },
    careers: [
      {
        title: { en: 'Software Engineer (SWE)', ar: 'مهندس برمجيات' },
        description: {
          en: 'Designs, implements, tests, and reviews production software across the stack.',
          ar: 'يصمم وينفذ ويختبر ويراجع البرمجيات الإنتاجية.',
        },
      },
      {
        title: { en: 'DevOps / Site Reliability Engineer', ar: 'مهندس DevOps وموثوقية الأنظمة' },
        description: {
          en: 'Automates deployments, containerization, monitoring, and system reliability.',
          ar: 'يؤتمت النشر والحاويات والمراقبة وموثوقية الأنظمة.',
        },
      },
      {
        title: { en: 'QA / Test Automation Engineer', ar: 'مهندس جودة واختبار آلي' },
        description: {
          en: 'Builds automated test suites ensuring zero regressions before releases.',
          ar: 'يبني حزم اختبار آلية لضمان خلو الإصدارات من الأخطاء.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'Computer Science Core', ar: 'أساسيات علوم الحاسوب' },
        importance: 'Core',
        items: {
          en: ['Data Structures & Big-O', 'OOP & Design Patterns', 'Version Control (Git)'],
          ar: ['هياكل البيانات والتعقيد الزمني', 'البرمجة الكائنية وأنماط التصميم', 'إدارة الإصدارات Git'],
        },
      },
      {
        category: { en: 'Engineering Practices', ar: 'الممارسات الهندسية' },
        importance: 'Core',
        items: {
          en: ['Unit & Integration Testing', 'Docker & Containers', 'CI/CD (GitHub Actions)'],
          ar: ['اختبار الوحدات والتكامل', 'الحاويات Docker', 'التكامل المستمر GitHub Actions'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Python / Java / C#', usage: { en: 'Widely used in enterprise backends, university CS, and system design.', ar: 'لغات واسعة الاستخدام في الأنظمة الخلفية وعلوم الحاسوب.' } },
      { name: 'TypeScript / Go', usage: { en: 'Popular for modern cloud services, APIs, and developer tooling.', ar: 'شائعة للخدمات السحابية الحديثة وأدوات المطورين.' } },
    ],
    frameworksAndTools: [
      { name: 'Git & GitHub', category: { en: 'Collaboration', ar: 'التعاون' }, description: { en: 'Code reviews, pull requests, and automated workflows.', ar: 'مراجعة الشيفرة وطلبات السحب وسير العمل.' } },
      { name: 'Docker', category: { en: 'Containers', ar: 'الحاويات' }, description: { en: 'Packages applications with their dependencies for consistent deployment.', ar: 'تغليف التطبيقات مع اعتمادياتها لضمان عملها في كل بيئة.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Programming, Git & Clean Code', ar: 'البرمجة وGit والشيفرة النظيفة' },
        topics: {
          en: ['Functions, OOP, error handling', 'Git commits, branches, PRs', 'Readable naming & modularity'],
          ar: ['الدوال والبرمجة الكائنية', 'فروع Git وطلبات السحب', 'كتابة شيفرة مقروءة ومنظمة'],
        },
        resources: {
          en: ['GitHub Skills', 'freeCodeCamp Scientific Computing with Python'],
          ar: ['مهارات GitHub', 'دورة بايثون من freeCodeCamp'],
        },
        exercises: {
          en: ['Refactor a messy script into modular functions with a GitHub repo.'],
          ar: ['إعادة هيكلة سكربت برمجي إلى دوال منظمة على GitHub.'],
        },
        outcomes: {
          en: ['Write clean, version-controlled code.'],
          ar: ['كتابة شيفرة نظيفة ومُدارة بـ Git.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Data Structures, Algorithms & Testing', ar: 'هياكل البيانات والاختبار' },
        topics: {
          en: ['Arrays, HashMaps, Trees, Graphs', 'Unit testing (Pytest/Jest)', 'SOLID principles'],
          ar: ['المصفوفات والخرائط والأشجار', 'اختبار الوحدات', 'مبادئ SOLID'],
        },
        resources: {
          en: ['Microsoft Learn Engineering Paths'],
          ar: ['مسارات الهندسة من Microsoft Learn'],
        },
        exercises: {
          en: ['Write a library module with 90%+ unit test coverage.'],
          ar: ['كتابة وحدة برمجية مع تغطية اختبار تتجاوز 90%.'],
        },
        outcomes: {
          en: ['Solve algorithmic problems and verify code automatically.'],
          ar: ['حل المشكلات الخوارزمية والتحقق من الشيفرة آلياً.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'System Design, Docker & CI/CD', ar: 'تصميم الأنظمة وDocker وCI/CD' },
        topics: {
          en: ['RESTful architecture & caching', 'Dockerfiles & Compose', 'GitHub Actions CI'],
          ar: ['معمارية REST والتخزين المؤقت', 'Docker وCompose', 'التكامل المستمر'],
        },
        resources: {
          en: ['GitHub Actions Docs', 'Docker Getting Started'],
          ar: ['توثيق GitHub Actions', 'دليل البدء مع Docker'],
        },
        exercises: {
          en: ['Containerize an API and run automated tests on every push.'],
          ar: ['تغليف واجهة برمجة في Docker وتشغيل الاختبارات تلقائياً.'],
        },
        outcomes: {
          en: ['Ship reliable, containerized software with automated pipelines.'],
          ar: ['إطلاق برمجيات موثوقة ومغلفة بالحاويات.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Distributed Systems & Engineering Leadership', ar: 'الأنظمة الموزعة والقيادة الهندسية' },
        topics: {
          en: ['Observability (logs, metrics, traces)', 'Code review culture', 'Scalability patterns'],
          ar: ['المراقبة والسجلات', 'ثقافة مراجعة الشيفرة', 'أنماط التوسع'],
        },
        resources: {
          en: ['Google Engineering Practices'],
          ar: ['ممارسات الهندسة من Google'],
        },
        exercises: {
          en: ['Design a scalable URL shortener or notification service.'],
          ar: ['تصميم خدمة اختصار روابط أو إشعارات قابلة للتوسع.'],
        },
        outcomes: {
          en: ['Ready for Software Engineer internships and graduate roles.'],
          ar: ['الجاهزية لوظائف مهندس البرمجيات.'],
        },
      },
    ],
    courses: [
      {
        id: 'swe-github',
        title: { en: 'GitHub Skills Interactive Courses', ar: 'دورات GitHub Skills التفاعلية' },
        provider: 'GitHub Skills',
        description: {
          en: 'Learn Git workflows, pull requests, merge conflicts, and GitHub Actions CI/CD hands-on.',
          ar: 'تعلّم تدفقات Git وطلبات السحب وحل التعارضات وGitHub Actions عملياً.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skills.github.com/',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: '100% free interactive repositories.',
          ar: 'مستودعات تفاعلية مجانية بالكامل.',
        },
      },
      {
        id: 'swe-mslearn',
        title: { en: 'DevOps & Software Engineering on Microsoft Learn', ar: 'DevOps وهندسة البرمجيات على Microsoft Learn' },
        provider: 'Microsoft Learn',
        description: {
          en: 'Covers agile planning, Git, CI/CD pipelines, and cloud-native architecture.',
          ar: 'يغطي التخطيط المرن وGit وخطوط CI/CD والمعمارية السحابية.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.microsoft.com/en-us/training/devops/',
        isFree: true,
        certificateType: 'Free Learning (Paid Exam)',
        certificateCondition: {
          en: 'Free learning paths; optional DevOps Engineer certification exam is paid.',
          ar: 'المسارات مجانية؛ اختبار الشهادة الرسمي مدفوع.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'In Software Engineering, clean GitHub repositories, open-source contributions, and strong problem-solving matter most.',
        ar: 'في هندسة البرمجيات، المستودعات النظيفة على GitHub وحل المشكلات هما الأهم.',
      },
      freeCertificates: {
        en: ['freeCodeCamp Scientific Computing / Quality Assurance'],
        ar: ['شهادات الحوسبة العلمية وضمان الجودة من freeCodeCamp'],
      },
      digitalBadges: {
        en: ['IBM SkillsBuild Software Engineering & Agile Badges'],
        ar: ['شارات هندسة البرمجيات والمنهجية المرنة من IBM'],
      },
      paidExams: {
        en: ['Microsoft Certified: DevOps Engineer Expert', 'AWS Certified Developer'],
        ar: ['Microsoft DevOps Engineer', 'AWS Certified Developer'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'CLI Task & Habit Tracker with Unit Tests', ar: 'أداة مهام بسطر الأوامر مع اختبارات' },
        description: {
          en: 'Build a clean CLI tool with JSON persistence and automated unit tests.',
          ar: 'بناء أداة سطر أوامر نظيفة مع حفظ البيانات واختبارات آلية.',
        },
        outcomes: {
          en: ['Modular code', 'Unit testing', 'Git workflow'],
          ar: ['شيفرة منظمة', 'اختبار الوحدات', 'استخدام Git'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Dockerized REST API with CI Pipeline', ar: 'واجهة REST مغلفة بـ Docker مع CI' },
        description: {
          en: 'Containerize a backend service and configure GitHub Actions to run tests automatically.',
          ar: 'تغليف خدمة خلفية في Docker وإعداد GitHub Actions لتشغيل الاختبارات.',
        },
        outcomes: {
          en: ['Docker', 'CI/CD', 'API design'],
          ar: ['Docker', 'CI/CD', 'تصميم APIs'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Distributed Job Queue & Worker System', ar: 'نظام طوابير مهام موزع' },
        description: {
          en: 'Build a producer/worker architecture with retries, logging, and health endpoints.',
          ar: 'بناء نظام منتج/عامل مع إعادة المحاولة والسجلات.',
        },
        outcomes: {
          en: ['Concurrency', 'Reliability patterns', 'Observability'],
          ar: ['التزامن', 'أنماط الموثوقية', 'المراقبة'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Keep a green contribution graph, write clear commit messages, and include CI badges.',
        ar: 'حافظ على نشاط مستمر، واكتب رسائل التزام واضحة، وأضف شارات الاختبار.',
      },
      linkedin: {
        en: 'Write about system design concepts or open-source PRs you merged.',
        ar: 'اكتب عن مفاهيم تصميم الأنظمة أو مساهماتك مفتوحة المصدر.',
      },
      portfolio: {
        en: 'Highlight architecture diagrams and trade-offs you made in your projects.',
        ar: 'أبرز مخططات المعمارية والقرارات الهندسية في مشاريعك.',
      },
      internshipPrep: {
        en: 'Practice data structures, time/space complexity, and explaining your own projects clearly.',
        ar: 'تدرّب على هياكل البيانات والتعقيد الزمني وشرح مشاريعك بوضوح.',
      },
    },
    futureTrends: {
      en: [
        'AI-assisted coding, automated code review & test generation',
        'Platform engineering & internal developer portals',
        'Serverless & edge-first architectures',
        'OpenTelemetry unified observability',
      ],
      ar: [
        'البرمجة ومراجعة الشيفرة المدعومة بالذكاء الاصطناعي',
        'هندسة المنصات وبوابات المطورين الداخلية',
        'المعماريات بدون خادم والحوسبة الطرفية',
        'المراقبة الموحدة عبر OpenTelemetry',
      ],
    },
  },

  {
    id: 'ai-development',
    slug: 'ai-development',
    iconName: 'Sparkles',
    accentColor: '#22D3EE',
    accentGlow: 'rgba(34, 211, 238, 0.22)',
    name: {
      en: 'Artificial Intelligence & AI-Assisted Development (Vibe Coding)',
      ar: 'الذكاء الاصطناعي والبرمجة المدعومة بالذكاء (Vibe Coding)',
    },
    shortDescription: {
      en: 'Master machine learning, LLMs, prompt engineering, and AI-assisted software creation from idea to deployment.',
      ar: 'إتقان تعلم الآلة والنماذج اللغوية وهندسة الأوامر وبناء البرمجيات بمساعدة الذكاء الاصطناعي.',
    },
    keySkills: {
      en: ['Python & ML Basics', 'Prompt Engineering', 'LLM APIs & RAG', 'AI Coding Assistants', 'Evaluation & Verification'],
      ar: ['بايثون وتعلم الآلة', 'هندسة الأوامر', 'واجهات LLMs وRAG', 'مساعدات البرمجة الذكية', 'التقييم والتحقق'],
    },
    relatedSlugs: ['software-engineering', 'databases', 'web-development'],
    introduction: {
      overview: {
        en: 'This field combines foundational Artificial Intelligence & Machine Learning with modern AI-Assisted Development ("Vibe Coding")—using large language models and AI coding agents to architect, generate, test, and ship real software rapidly while maintaining engineering rigor.',
        ar: 'يجمع هذا التخصص بين أسس الذكاء الاصطناعي وتعلم الآلة وبين التطوير الحديث المدعوم بالذكاء الاصطناعي (Vibe Coding) لتصميم وبناء واختبار البرمجيات بسرعة مع الحفاظ على الجودة الهندسية.',
      },
      importance: {
        en: 'AI is transforming every industry. Engineers who understand both how AI models work and how to direct AI coding tools responsibly can build 5x faster without sacrificing security or quality.',
        ar: 'يُحدث الذكاء الاصطناعي تحولاً في كل القطاعات. المهندسون الذين يفهمون نماذج الذكاء الاصطناعي ويجيدون توجيه أدوات البرمجة الذكية يبنون حلولاً أسرع وأكثر كفاءة.',
      },
      applications: {
        en: [
          'Intelligent campus assistants & RAG knowledge bases',
          'Rapid MVP & full-stack prototyping with AI agents',
          'Predictive analytics & computer vision',
          'Automated document summarization & workflows',
        ],
        ar: [
          'المساعدات الجامعية الذكية وقواعد المعرفة (RAG)',
          'بناء النماذج الأولية والتطبيقات بسرعة عبر وكلاء الذكاء',
          'التحليلات التنبؤية والرؤية الحاسوبية',
          'تلخيص المستندات وأتمتة سير العمل',
        ],
      },
    },
    careers: [
      {
        title: { en: 'AI / Machine Learning Engineer', ar: 'مهندس ذكاء اصطناعي وتعلم آلة' },
        description: {
          en: 'Trains, fine-tunes, evaluates, and deploys machine learning and LLM-powered systems.',
          ar: 'يدرّب ويقيّم وينشر نماذج تعلم الآلة والأنظمة المعتمدة على النماذج اللغوية.',
        },
      },
      {
        title: { en: 'AI Application / Product Engineer', ar: 'مهندس تطبيقات الذكاء الاصطناعي' },
        description: {
          en: 'Integrates LLM APIs, vector search (RAG), and AI workflows into user-facing products.',
          ar: 'يدمج واجهات النماذج اللغوية والبحث المتجهي في منتجات عملية.',
        },
      },
      {
        title: { en: 'AI-First Full-Stack Builder', ar: 'مطور متكامل مدعوم بالذكاء الاصطناعي' },
        description: {
          en: 'Uses AI coding assistants to rapidly architect, verify, and ship production web and mobile apps.',
          ar: 'يستخدم مساعدات البرمجة الذكية لبناء واختبار وإطلاق التطبيقات بسرعة.',
        },
      },
    ],
    skills: [
      {
        category: { en: 'AI & Data Foundations', ar: 'أساسيات الذكاء والبيانات' },
        importance: 'Core',
        items: {
          en: ['Python, NumPy, Pandas', 'Supervised vs Unsupervised ML', 'Model evaluation & bias'],
          ar: ['بايثون وNumPy وPandas', 'التعلم الموجه وغير الموجه', 'تقييم النماذج'],
        },
      },
      {
        category: { en: 'LLMs & AI-Assisted Coding', ar: 'النماذج اللغوية والبرمجة الذكية' },
        importance: 'Core',
        items: {
          en: ['Structured prompting & context management', 'RAG (Retrieval-Augmented Generation)', 'Code review & security verification of AI output'],
          ar: ['هندسة الأوامر وإدارة السياق', 'التوليد المعزز بالاسترجاع RAG', 'مراجعة والتحقق من شيفرة الذكاء الاصطناعي'],
        },
      },
    ],
    programmingLanguages: [
      { name: 'Python', usage: { en: 'The #1 language for machine learning, data science, and AI backends.', ar: 'اللغة الأولى لتعلم الآلة وعلوم البيانات وخدمات الذكاء الاصطناعي.' } },
      { name: 'TypeScript', usage: { en: 'Widely used for building AI web apps, streaming UIs, and agent workflows.', ar: 'شائعة لبناء تطبيقات الويب الذكية وواجهات البث.' } },
    ],
    frameworksAndTools: [
      { name: 'Google AI Studio / Gemini API', category: { en: 'LLM Platform', ar: 'منصة نماذج لغوية' }, description: { en: 'Prototype prompts, multimodal apps, and structured outputs with Gemini models.', ar: 'تجربة الأوامر وبناء تطبيقات متعددة الوسائط بنماذج Gemini.' } },
      { name: 'Hugging Face', category: { en: 'AI Hub', ar: 'منصة نماذج مفتوحة' }, description: { en: 'Open-source repository for datasets, pre-trained models, and Spaces.', ar: 'مستودع مفتوح المصدر للنماذج والبيانات.' } },
    ],
    roadmap: [
      {
        stage: 'Beginner',
        title: { en: 'Python, AI Concepts & Prompting', ar: 'بايثون ومفاهيم الذكاء وهندسة الأوامر' },
        topics: {
          en: ['Python basics', 'How LLMs & neural networks work', 'Clear, structured prompting'],
          ar: ['أساسيات بايثون', 'كيف تعمل الشبكات العصبية والنماذج اللغوية', 'هندسة الأوامر المنظمة'],
        },
        resources: {
          en: ['Google AI Essentials / Grow with Google', 'IBM SkillsBuild AI Fundamentals'],
          ar: ['أساسيات الذكاء الاصطناعي من Google', 'أساسيات الذكاء الاصطناعي من IBM'],
        },
        exercises: {
          en: ['Use an AI coding assistant to build a small calculator, then manually read and explain every line.'],
          ar: ['استخدم مساعد برمجة ذكي لبناء حاسبة بسيطة، ثم اقرأ واشرح كل سطر برمجي بنفسك.'],
        },
        outcomes: {
          en: ['Understand AI fundamentals and use AI tools responsibly.'],
          ar: ['فهم أساسيات الذكاء الاصطناعي واستخدام أدواته بوعي.'],
        },
      },
      {
        stage: 'Intermediate',
        title: { en: 'Machine Learning & LLM APIs', ar: 'تعلم الآلة وواجهات النماذج اللغوية' },
        topics: {
          en: ['Scikit-learn & classification/regression', 'Calling LLM APIs with JSON schemas', 'Vibe coding full-stack prototypes'],
          ar: ['مكتبة Scikit-learn', 'استدعاء واجهات LLMs', 'بناء النماذج الأولية بالذكاء الاصطناعي'],
        },
        resources: {
          en: ['Microsoft Learn AI', 'Google Machine Learning Crash Course'],
          ar: ['مسار الذكاء الاصطناعي من Microsoft', 'دورة تعلم الآلة المكثفة من Google'],
        },
        exercises: {
          en: ['Build a study-notes summarizer web app using an LLM API.'],
          ar: ['بناء تطبيق ويب لتلخيص المحاضرات باستخدام واجهة نموذج لغوي.'],
        },
        outcomes: {
          en: ['Build real AI-powered applications.'],
          ar: ['بناء تطبيقات حقيقية مدعومة بالذكاء الاصطناعي.'],
        },
      },
      {
        stage: 'Advanced',
        title: { en: 'RAG, Embeddings & AI Agents', ar: 'تقنية RAG والتضمينات والوكلاء' },
        topics: {
          en: ['Text embeddings & vector search', 'Retrieval-Augmented Generation (RAG)', 'Tool-calling & agent loops'],
          ar: ['التضمينات والبحث المتجهي', 'تقنية RAG', 'استدعاء الأدوات والوكلاء'],
        },
        resources: {
          en: ['Microsoft Learn Generative AI', 'Hugging Face NLP Course'],
          ar: ['الذكاء الاصطناعي التوليدي من Microsoft', 'دورة NLP من Hugging Face'],
        },
        exercises: {
          en: ['Create a Q&A assistant that answers questions strictly from a PDF syllabus.'],
          ar: ['إنشاء مساعد يجيب عن الأسئلة حصرياً من ملف المنهج الدراسي.'],
        },
        outcomes: {
          en: ['Ground AI responses in verified data and reduce hallucinations.'],
          ar: ['ربط إجابات الذكاء الاصطناعي ببيانات موثوقة وتقليل الهلوسة.'],
        },
      },
      {
        stage: 'Professional',
        title: { en: 'Evaluation, Safety & Production AI', ar: 'التقييم والأمان والإنتاج' },
        topics: {
          en: ['Prompt injection defense', 'Latency & cost optimization', 'Automated evals'],
          ar: ['الحماية من حقن الأوامر', 'تحسين التكلفة والسرعة', 'التقييم الآلي'],
        },
        resources: {
          en: ['OWASP Top 10 for LLM Applications'],
          ar: ['قائمة OWASP لأمن تطبيقات LLMs'],
        },
        exercises: {
          en: ['Add automated evaluation tests and rate limiting to an AI app.'],
          ar: ['إضافة اختبارات تقييم آلية وحدود استخدام لتطبيق ذكاء اصطناعي.'],
        },
        outcomes: {
          en: ['Ready for AI Engineer and AI-First Developer roles.'],
          ar: ['الجاهزية لوظائف مهندس الذكاء الاصطناعي.'],
        },
      },
    ],
    courses: [
      {
        id: 'ai-google-ml',
        title: { en: 'Machine Learning Crash Course', ar: 'الدورة المكثفة في تعلم الآلة' },
        provider: 'Google',
        description: {
          en: 'Google’s fast-paced, practical introduction to machine learning with interactive visualizations.',
          ar: 'مقدمة عملية سريعة من Google لتعلم الآلة مع تصورات تفاعلية.',
        },
        level: 'Intermediate',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://developers.google.com/machine-learning/crash-course',
        isFree: true,
        certificateType: 'Free Learning (No Certificate)',
        certificateCondition: {
          en: '100% free official Google course.',
          ar: 'دورة رسمية مجانية بالكامل من Google.',
        },
      },
      {
        id: 'ai-ibm',
        title: { en: 'Artificial Intelligence Fundamentals', ar: 'أساسيات الذكاء الاصطناعي' },
        provider: 'IBM SkillsBuild',
        description: {
          en: 'Covers AI history, machine learning, natural language processing, computer vision, and AI ethics.',
          ar: 'يغطي تعلم الآلة ومعالجة اللغة الطبيعية والرؤية الحاسوبية وأخلاقيات الذكاء الاصطناعي.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://skillsbuild.org/students/course-catalog/artificial-intelligence',
        isFree: true,
        certificateType: 'Digital Badge',
        certificateCondition: {
          en: 'Free IBM digital badge upon completing the learning plan.',
          ar: 'شارة رقمية مجانية من IBM عند إكمال المسار.',
        },
      },
      {
        id: 'ai-mslearn',
        title: { en: 'Generative AI for Beginners', ar: 'الذكاء الاصطناعي التوليدي للمبتدئين' },
        provider: 'Microsoft Learn',
        description: {
          en: 'Open-source curriculum teaching LLMs, prompt engineering, RAG, and building AI apps.',
          ar: 'منهج مفتوح المصدر لتعلم النماذج اللغوية وهندسة الأوامر وRAG وبناء التطبيقات.',
        },
        level: 'Beginner',
        language: { en: 'English', ar: 'الإنجليزية' },
        url: 'https://learn.microsoft.com/en-us/training/paths/get-started-with-generative-ai/',
        isFree: true,
        certificateType: 'Free Learning (Paid Exam)',
        certificateCondition: {
          en: 'Free modules; Azure AI-900 / AI-102 exams are paid.',
          ar: 'الوحدات مجانية؛ اختبارات الشهادات الرسمية مدفوعة.',
        },
      },
    ],
    certificationsGuide: {
      summary: {
        en: 'Combine free IBM/Microsoft learning badges with live AI demos on GitHub or Hugging Face Spaces.',
        ar: 'ادمج شارات IBM وMicrosoft المجانية مع مشاريع ذكاء اصطناعي حية على GitHub أو Hugging Face.',
      },
      freeCertificates: {
        en: ['freeCodeCamp Machine Learning with Python'],
        ar: ['شهادة تعلم الآلة ببايثون من freeCodeCamp'],
      },
      digitalBadges: {
        en: ['IBM SkillsBuild Artificial Intelligence Fundamentals Badge'],
        ar: ['شارة أساسيات الذكاء الاصطناعي من IBM'],
      },
      paidExams: {
        en: ['Microsoft Certified: Azure AI Fundamentals (AI-900)', 'AWS Certified AI Practitioner'],
        ar: ['Microsoft AI-900', 'AWS AI Practitioner'],
      },
    },
    projects: [
      {
        level: 'Beginner',
        title: { en: 'Vibe-Coded Personal Study Planner', ar: 'مخطط دراسي مبني بالذكاء الاصطناعي' },
        description: {
          en: 'Use an AI coding assistant to build a responsive study planner, then document and test every component.',
          ar: 'استخدام مساعد برمجة ذكي لبناء مخطط دراسي متجاوب مع توثيق واختبار كل مكون.',
        },
        outcomes: {
          en: ['Prompt-to-code workflow', 'Code verification'],
          ar: ['سير العمل من الأمر إلى الشيفرة', 'التحقق من الشيفرة'],
        },
      },
      {
        level: 'Intermediate',
        title: { en: 'Lecture Notes Q&A (RAG) Assistant', ar: 'مساعد أسئلة وأجوبة للمحاضرات (RAG)' },
        description: {
          en: 'Upload course PDFs and answer student questions with exact page citations.',
          ar: 'رفع ملفات المحاضرات والإجابة عن الأسئلة مع ذكر رقم الصفحة.',
        },
        outcomes: {
          en: ['Embeddings', 'Vector search', 'Grounded prompting'],
          ar: ['التضمينات', 'البحث المتجهي', 'الأوامر الموثقة'],
        },
      },
      {
        level: 'Advanced',
        title: { en: 'Multi-Step Research & Code Review Agent', ar: 'وكيل ذكي للبحث ومراجعة الشيفرة' },
        description: {
          en: 'Build an agentic workflow that reads a GitHub repo, flags security issues, and suggests tests.',
          ar: 'بناء وكيل يقرأ مستودع GitHub ويكتشف الثغرات ويقترح اختبارات.',
        },
        outcomes: {
          en: ['Tool calling', 'Structured outputs', 'Evaluation'],
          ar: ['استدعاء الأدوات', 'المخرجات المهيكلة', 'التقييم'],
        },
      },
    ],
    professionalDev: {
      github: {
        en: 'Publish clean AI apps with clear architecture diagrams and never commit API keys.',
        ar: 'انشر تطبيقات ذكاء اصطناعي نظيفة ولا ترفع مفاتيح API أبداً إلى GitHub.',
      },
      linkedin: {
        en: 'Demo working AI prototypes and explain how you evaluated accuracy and edge cases.',
        ar: 'اعرض نماذج ذكاء اصطناعي حية واشرح كيف قمت بتقييم دقتها.',
      },
      portfolio: {
        en: 'Show that you understand the code you ship—even when AI helped write it.',
        ar: 'أثبت فهمك الكامل للشيفرة التي تنشرها حتى لو ساعدك الذكاء الاصطناعي في كتابتها.',
      },
      internshipPrep: {
        en: 'Be ready to explain overfitting, embeddings, RAG, and how to debug AI-generated code.',
        ar: 'استعد لشرح مفاهيم التعميم والتضمينات وRAG وكيفية تصحيح شيفرة الذكاء الاصطناعي.',
      },
    },
    futureTrends: {
      en: [
        'Autonomous coding agents & spec-driven development',
        'Multimodal models (text, vision, audio, video)',
        'Small, efficient on-device language models',
        'AI governance, safety, and evaluation engineering',
      ],
      ar: [
        'وكلاء البرمجة المستقلون والتطوير الموجه بالمواصفات',
        'النماذج متعددة الوسائط (نص، صورة، صوت، فيديو)',
        'النماذج اللغوية الصغيرة على الأجهزة مباشرة',
        'حوكمة وأمان وتقييم الذكاء الاصطناعي',
      ],
    },
  },
];
