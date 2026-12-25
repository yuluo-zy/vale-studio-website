import type { Locale } from '../config/site';

export const translations = {
  en: {
    localeName: 'English',
    switchLabel: '中文',
    skipToContent: 'Skip to main content',
    nav: {
      brandSublabel: 'Interactive Studio',
      home: 'Home',
      games: 'Games',
      about: 'About',
      careers: 'Careers',
      contact: 'Contact',
      support: 'Support',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
    },
    home: {
      metaTitle: 'Starloom Studio — Independent Interactive Entertainment & Software Studio',
      metaDescription:
        'An independent game and interactive software studio dedicated to original IP, real-time rendering technology, and enduring cross-platform experiences.',
      heroTag: 'Independent Studio',
      heroTitle: 'Crafting enduring interactive experiences through engineering and artistry.',
      heroLead:
        'Starloom Studio is an independent game and interactive software company uniting engineers, designers, artists, and sound creators to build original worlds and responsive real-time technology.',
      ctaAbout: 'About the Studio',
      ctaGames: 'Explore Our Games',
      canvasSeedLabel: 'VOXEL',
      canvasReseedLabel: 'Re-seed',
      canvasAria: 'Interactive seeded 3D translucent crystal voxel generative landscape',
      heroSculptureAlt: 'Floating 3D translucent crystal voxel monolith on a sunlit gallery floor',
      manifestoLabel: 'Philosophy',
      manifestoTitle: 'Small, focused teams building original worlds meant to outlast trends.',
      manifestoBody:
        'We believe interactive software reaches its highest form when technical precision stays invisible in service of emotion, curiosity, and craft. Rather than chasing short-lived formulas, we own our intellectual property and polish every release from first principles.',
      capabilitiesLabel: 'Core Capabilities',
      capabilitiesTitle: 'Four disciplines working under one roof.',
      capabilitiesLead:
        'Our studio invests across design, proprietary technology, audiovisual direction, and global publishing so every project carries a coherent signature.',
      capabilitiesSculptureAlt: 'Translucent frosted acrylic and crystal voxel prism arch floating in bright studio light',
      capabilities: [
        {
          title: 'Original IP & Game Design',
          body: 'Grounded in independent creative vision, we design original worlds and tactile gameplay systems built to endure beyond passing trends.',
        },
        {
          title: 'Core Technology & Engineering',
          body: 'We invest in real-time rendering, procedural systems, and native performance engineering to turn ambitious ideas into responsive interactive software.',
        },
        {
          title: 'Art Direction & Sound Design',
          body: 'Every project is shaped by cohesive art direction and bespoke sound design, uniting visual language, interactive feedback, and atmosphere into a distinct signature.',
        },
        {
          title: 'Global Development & Publishing',
          body: 'We develop and publish across desktop and mobile platforms worldwide, guided by thoughtful localization, respect for players, and long-term stewardship.',
        },
      ],
      worksLabel: 'Selected Works',
      worksTitle: 'Worlds in production and active exploration.',
      worksLead:
        'Each title is an independent expression of our engineering and design philosophy—never a template.',
      worksCtaAll: 'View Games Portfolio',
      featuredWork: {
        status: 'In Development · Flagship Title',
        title: 'Dewshire',
        summary:
          'A calm, gridless miniature diorama builder where players shape stone cottages, winding lanes, and quiet seasonal gardens at their own pace.',
        platforms: 'macOS · iOS & iPadOS',
        cta: 'Discover Dewshire',
        imageAlt: 'Sunlit miniature limestone cottages and arched stone bridge beside a calm pond',
      },
      futureWork: {
        status: 'R&D · Concept Exploration',
        title: 'Unannounced Interactive Worlds',
        summary:
          'Ongoing internal prototypes investigating new tactile mechanics, dynamic spatial acoustics, and stylized real-time graphics for future studio releases.',
        platforms: 'Multi-Platform R&D',
        cta: 'Join Our Team',
        imageAlt: 'Stepped translucent crystal voxel terraces rising through soft dawn mist',
      },
      cultureLabel: 'Studio Culture',
      cultureTitle: 'Independent, multidisciplinary, and open to remarkable collaborators.',
      cultureBody:
        'We intentionally stay lean so every engineer, artist, and designer directly shapes the work. No bloated layers, no crunch culture—just long-term craft and honest communication.',
      cultureCtaCareers: 'Explore Careers',
      cultureCtaContact: 'Business Inquiries',
    },
    games: {
      metaTitle: 'Games & Projects — Starloom Studio',
      metaDescription:
        'Explore original interactive titles and ongoing R&D projects developed by Starloom Studio, featuring Dewshire.',
      eyebrow: 'Studio Portfolio',
      title: 'Games & Creative R&D',
      lead: 'Every project begins with a distinct interactive question and an original world built specifically to answer it.',
      flagshipBadge: 'In Development · Coming to Apple Platforms',
      flagshipTitle: 'Dewshire',
      flagshipImageAlt: 'Sunlit studio oak workbench displaying the handcrafted Dewshire miniature village scale model, brass compass, and material samples',
      flagshipLead:
        'A peaceful, gridless miniature building sandbox set in a warm countryside. Draw stone walls, join timber eaves, watch ivy climb naturally, and linger across shifting daylight without timers or combat.',
      flagshipHighlights: [
        {
          title: 'Freeform Tactile Building',
          body: 'Walls, arches, roofs, and cobblestone paths respond organically as you sketch—no rigid grid tiles or complex menus.',
        },
        {
          title: 'Living Seasonal Atmosphere',
          body: 'Move freely from misty spring mornings and bright summer courtyards to amber autumn dusk and snow-dusted winter stillness.',
        },
        {
          title: 'Play Offline, Share Quietly',
          body: 'Enjoy the full creative experience completely offline, with optional cloud saves, private friend-code visits, and time-lapse exports.',
        },
      ],
      flagshipActions: {
        support: 'System Requirements & Support',
        privacy: 'Privacy Policy',
      },
      galleryEyebrow: 'Visual Study · Dewshire',
      galleryTitle: 'Four atmospheres across the seasons.',
      galleryLead: 'Switch between lighting and weather moods captured from Dewshire’s visual world.',
      seasons: [
        {
          id: 'spring',
          label: 'Spring Dawn',
          title: 'Lakeside Boathouse & Morning Mist',
          description:
            'Soft golden rim light over slate-blue water, blooming orchard trees, and terraced stone steps leading down to a weathered timber dock.',
        },
        {
          id: 'courtyard',
          label: 'Summer Courtyard',
          title: 'Arched Gateways & Fish-Scale Slate',
          description:
            'Honey-toned limestone masonry meets half-timbered upper stories, climbing ivy, and terracotta window boxes warmed by afternoon light.',
        },
        {
          id: 'autumn',
          label: 'Autumn Dusk',
          title: 'Hillside Manor in Amber Twilight',
          description:
            'Warm lantern glow from arched leaded windows, russet maple foliage, and apricot-lavender clouds mirrored in a quiet stream.',
        },
        {
          id: 'winter',
          label: 'Winter Morning',
          title: 'Snow-Dusted Gables & Frozen Pond',
          description:
            'Fresh snow along curved garden walls, cool blue morning shadows, and gentle hearth light inviting you indoors.',
        },
      ],
      pipelineSectionTitle: 'Also Inside the Studio',
      futureCard: {
        badge: 'Studio R&D',
        title: 'Next-Generation Prototypes',
        body: 'Alongside bringing Dewshire to players on macOS and iOS, our team actively experiments with new interactive genres, expressive real-time shaders, and cross-platform storytelling systems.',
        cta: 'Collaborate With Us',
      },
    },
    about: {
      metaTitle: 'About Us — Starloom Studio',
      metaDescription:
        'Who we are, our studio philosophy, core values, business scope, and official corporate profile for Starloom Studio.',
      eyebrow: 'About Starloom Studio',
      title: 'An independent studio built for long-term creative autonomy.',
      lead: 'Founded by engineers and artists who care deeply about how software feels to hold and explore, Starloom Studio develops original interactive entertainment and real-time graphics technology.',
      storyTitle: 'Why We Exist',
      storyBody:
        'We started Starloom Studio around a straightforward conviction: small, multidisciplinary teams produce the most memorable worlds when engineering and art evolve side by side. Owning our core technology and intellectual property lets us take creative risks without chasing short-term trends.',
      valuesTitle: 'Studio Values',
      values: [
        {
          title: 'Originality First',
          body: 'Every title starts from fresh principles—original worlds, bespoke systems, and unmistakable identity.',
        },
        {
          title: 'Technology in Service of Art',
          body: 'Deep investments in rendering, tooling, and performance exist to make interactive worlds feel effortless and alive.',
        },
        {
          title: 'Respect for Players',
          body: 'Transparent business models, offline-capable software, and strict respect for user privacy with zero dark patterns.',
        },
        {
          title: 'Sustainable Craft',
          body: 'Calm, focused production schedules and open collaboration over burnout and crunch.',
        },
      ],
      profileTitle: 'Official Corporate & Verification Profile',
      profileNote:
        'Starloom Studio is an interactive software development studio operated by Shandong Hengyuanda Communications Technology Co., Ltd. Below are verified corporate registration and official contact details for D-U-N-S, Apple Developer Organization, and global storefront verification.',
      fields: {
        legalName: 'Legal Entity Name',
        brandName: 'Studio / Brand Name',
        primaryBusiness: 'Primary Business Activity',
        primaryBusinessValue: 'Interactive Entertainment Software & Real-Time Graphics Development',
        registrationNumber: 'Business Registration / Tax ID',
        dunsNumber: 'D-U-N-S Number',
        address: 'Registered / Business Address',
        phone: 'Business Telephone',
        domain: 'Official Website Domain',
        contactEmail: 'General & Corporate Verification Email',
        supportEmail: 'Customer & Technical Support Email',
        privacyEmail: 'Privacy & Data Protection Email',
        euRep: 'EU GDPR / DSA Representative',
        ukRep: 'UK GDPR Representative',
      },
    },
    careers: {
      metaTitle: 'Careers — Starloom Studio',
      metaDescription:
        'Life at Starloom Studio, our engineering and artistic disciplines, and how to share your portfolio.',
      eyebrow: 'Careers & Culture',
      title: 'Join a compact team where every voice shapes the world.',
      lead: 'We stay intentionally lean and senior-friendly, pairing technical depth with artistic curiosity across every discipline.',
      howWeWorkTitle: 'How We Work',
      howWeWork: [
        {
          title: 'Direct Ownership',
          body: 'No endless approval chains—everyone contributes directly to gameplay feel, visual polish, and technical architecture.',
        },
        {
          title: 'Zero Crunch Philosophy',
          body: 'Sustainable pacing produces sharper engineering and more thoughtful creative decisions over the long run.',
        },
        {
          title: 'Cross-Disciplinary Pairing',
          body: 'Graphics programmers sit beside environment artists and sound designers from day one of every prototype.',
        },
      ],
      disciplinesTitle: 'Core Studio Disciplines',
      disciplines: [
        {
          name: 'Engine & Real-Time Graphics',
          detail: 'Systems programming, GPU pipelines, shaders, procedural geometry, and cross-platform optimization.',
        },
        {
          name: 'Gameplay & Interactive Systems',
          detail: 'Tactile controls, camera feel, simulation architecture, and responsive UI engineering.',
        },
        {
          name: 'Art Direction & World Craft',
          detail: 'Visual development, lighting mood, stylized 3D assets, materials, and animation.',
        },
        {
          name: 'Audio & Soundscape Design',
          detail: 'Interactive music systems, spatial foley, and atmospheric sound design.',
        },
        {
          name: 'Production & Global Publishing',
          detail: 'Release operations, localization quality, platform compliance, and player community care.',
        },
      ],
      openDoorTitle: 'Open Portfolio Submissions',
      openDoorBody:
        'Even when specific openings are not listed, we are always glad to meet thoughtful engineers, artists, and sound designers. Send a link to your work or portfolio to our studio recruiting desk:',
    },
    support: {
      metaTitle: 'Support & FAQ — Starloom Studio',
      metaDescription:
        'System requirements, troubleshooting, account deletion instructions, and official customer support channels.',
      eyebrow: 'Player & Technical Support',
      title: 'Help Center & System Requirements',
      lead: 'Find hardware compatibility details, cloud sync guidance, community safety tools, and how to reach our support team.',
      reqTitle: 'Supported Platforms & Hardware',
      requirements: [
        {
          platform: 'macOS',
          specs: 'macOS 14 Sonoma or later · Apple silicon (M1 or newer) or Intel Mac with Metal 3 capable AMD discrete GPU · 8 GB RAM recommended',
        },
        {
          platform: 'iOS & iPadOS (Upcoming)',
          specs: 'iOS 17 / iPadOS 17 or later · Universal Purchase planned · Engineered for modern iPhone and iPad hardware',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Can I play Dewshire completely offline without creating an account?',
          a: 'Yes. Local building, saving, and time-lapse playback work 100% offline. Creating an account is strictly optional and only needed if you choose to enable cloud saves or private friend-code visits.',
        },
        {
          q: 'What happens to my local builds if I sign in later?',
          a: 'When you sign in via email or Sign in with Apple inside Pause → Account, your existing local builds are safely preserved and optionally merged into cloud storage without overwriting local progress.',
        },
        {
          q: 'How do I report inappropriate content or block another user?',
          a: 'Dewshire does not operate an open public social feed; private friend-code visits include built-in Report and Block actions directly in the visit and friends interface. You can also reach our Support email for urgent issues.',
        },
        {
          q: 'How do I submit a bug report or crash log?',
          a: 'Please include your OS version, device model, and a short description of what occurred when contacting our support email. Never attach passwords or private tokens.',
        },
      ],
      deletionTitle: 'Account Deletion & Data Rights (Apple Guideline 5.1.1(v))',
      deletionSteps: [
        'In-App Self-Service: Open Pause → Account → Account Settings → Delete Account and confirm re-authentication to permanently erase your account, active sessions, cloud saves, and friend links.',
        'Email Fallback: If you no longer have access to your device, send an account deletion request from your registered email address to our Privacy or Support contact below.',
      ],
      contactCardTitle: 'Direct Support Contact',
      contactCardBody:
        'For technical assistance, refund questions, or safety reports, please contact our support team directly:',
    },
    contact: {
      metaTitle: 'Contact Us — Starloom Studio',
      metaDescription:
        'Official business contact details, departmental email addresses, and corporate verification information for Starloom Studio.',
      eyebrow: 'Official Channels',
      title: 'Contact Starloom Studio',
      lead: 'Pure static channels with direct corporate email links and zero third-party trackers. Choose the department that best matches your inquiry.',
      channels: [
        {
          key: 'contact',
          title: 'Corporate & Business Verification',
          description:
            'D-U-N-S verification, Apple Developer Organization inquiries, partnerships, and general corporate correspondence.',
        },
        {
          key: 'support',
          title: 'Player & Technical Support',
          description: 'Software compatibility, bug reports, cloud save assistance, and safety reports.',
        },
        {
          key: 'privacy',
          title: 'Privacy & Data Compliance',
          description: 'GDPR / UK GDPR / CCPA data access or deletion requests, and legal notices.',
        },
        {
          key: 'press',
          title: 'Press & Media',
          description: 'Press kit requests, review access, and media inquiries.',
        },
      ],
      officeTitle: 'Corporate Office & Telephone',
      addressLabel: 'Registered / Business Address',
      phoneLabel: 'Business Telephone',
      hoursLabel: 'Business Hours',
      entityLabel: 'Legal Entity',
    },
    legal: {
      controllerLabel: 'Data Controller / Entity',
      updatedLabel: 'Last Updated',
      contactLabel: 'Legal / Privacy Email',
      backHome: 'Back to Home',
    },
    footer: {
      entityLabel: 'Legal Entity',
      addressLabel: 'Address',
      phoneLabel: 'Telephone',
      emailLabel: 'Official Email',
      icpLabel: 'Filing / ICP',
      companyHeading: 'Studio',
      legalHeading: 'Support & Legal',
      rights: 'All rights reserved.',
      noTrackersNote: 'Static architecture · Zero cookies & zero third-party trackers',
    },
    notFound: {
      metaTitle: 'Page Not Found — Starloom Studio',
      title: '404 · Coordinate not found',
      body: 'The page you requested could not be found. It may have been moved or renamed.',
      cta: 'Return to Home',
    },
    actions: {
      copy: 'Copy',
      copied: 'Copied',
    },
  },
  zh: {
    localeName: '简体中文',
    switchLabel: 'EN',
    skipToContent: '跳到正文内容',
    nav: {
      brandSublabel: '独立互动娱乐工作室',
      home: '首页',
      games: '作品',
      about: '关于我们',
      careers: '加入我们',
      contact: '联系我们',
      support: '技术支持',
      privacy: '隐私政策',
      terms: '服务条款',
      menuOpen: '打开导航菜单',
      menuClose: '关闭导航菜单',
    },
    home: {
      metaTitle: '星织工坊 Starloom Studio — 独立游戏与互动软件研发工作室',
      metaDescription:
        '星织工坊是一家专注于原创 IP、实时图形技术探索与跨平台互动体验的独立游戏与软件研发公司。',
      heroTag: '独立游戏与软件工作室',
      heroTitle: '以技术匠心与艺术表达，创造历久弥新的原创互动体验。',
      heroLead:
        '星织工坊（Starloom Studio）是一家独立的互动娱乐与软件研发工作室。我们汇聚工程师、设计师、美术与音频创作者，坚持自主研发与长期主义，为全球玩家带来细腻而富有生命力的跨平台作品。',
      ctaAbout: '认识工作室',
      ctaGames: '浏览旗下作品',
      canvasSeedLabel: 'VOXEL',
      canvasReseedLabel: '换一组像素拓扑',
      canvasAria: '可交互 3D 通透晶体像素参数化艺术画布',
      heroSculptureAlt: '明亮展厅地面上的悬浮 3D 通透晶体像素立体雕塑',
      manifestoLabel: '创作理念',
      manifestoTitle: '保持小而精的团队尺度，打磨超越短期风口的原创世界。',
      manifestoBody:
        '我们相信，优秀的互动作品来源于扎实技术与克制审美的自然统一——让工程复杂度隐于幕后，把好奇、松弛与情感共鸣留给玩家。我们拒绝同质化跟风，坚持独立拥有核心技术与原创知识产权。',
      capabilitiesLabel: '核心能力',
      capabilitiesTitle: '四大专业方向协同共创，支撑完整的产品交付。',
      capabilitiesLead:
        '公司持续在玩法设计、底层技术、视听美学与全球化发行四个维度积累长期能力，而不是依赖单一题材或临时外包拼接。',
      capabilitiesSculptureAlt: '明亮工作室光线中悬浮组装的 3D 磨砂玻璃与晶体像素棱镜拱门',
      capabilities: [
        {
          title: '原创 IP 与交互设计',
          body: '坚持独立思考与长期主义，拒绝同质化跟风，围绕独特的交互机制与世界观，打造具备长久生命力的原创作品。',
        },
        {
          title: '底层技术与实时引擎',
          body: '持续投入实时图形渲染、程序化系统与跨平台底层优化，以扎实的工程能力支撑富有想象力的交互表达与稳定流畅的体验。',
        },
        {
          title: '视听语言与艺术指导',
          body: '重视整体美学与原创声音体系的统一，让视觉风格、交互反馈与听觉氛围有机融合，赋予每部作品鲜明而克制的辨识度。',
        },
        {
          title: '全球研发与长线发行',
          body: '面向全球桌面与移动平台，坚持高标准的本地化品质、对玩家体验与隐私的尊重，以及长期口碑经营。',
        },
      ],
      worksLabel: '旗下作品',
      worksTitle: '正在打磨的公开作品与未来方向探索。',
      worksLead:
        '每一部作品都是工作室理念与技术积累的独立切片，而非千篇一律的模板复制。',
      worksCtaAll: '进入作品专栏',
      featuredWork: {
        status: '开发中 · 首个公开作品',
        title: '晨露小镇（Dewshire）',
        summary:
          '一款节奏舒缓的无网格微缩建造体验——自由勾勒石屋、庭院与四季小径，在光影与声景中按自己的步调构筑宁静聚落。',
        platforms: 'macOS · iOS & iPadOS',
        cta: '了解作品详情',
        imageAlt: '阳光下的微缩石灰岩小屋、石拱桥与静谧水塘',
      },
      futureWork: {
        status: '研发中 · 新项目探索',
        title: '未公开原创互动项目',
        summary:
          '团队持续开展新题材交互原型、空间声景与风格化实时图形实验，为工作室后续产品矩阵储备技术与创意种子。',
        platforms: '跨平台研发储备',
        cta: '加入创作团队',
        imageAlt: '晨雾中逐级升起的 3D 通透晶体像素阶梯地貌',
      },
      cultureLabel: '团队与同行',
      cultureTitle: '扁平、真诚、跨学科，欢迎同样热爱创作的伙伴。',
      cultureBody:
        '我们刻意保持精干的团队规模，让每位工程师、美术与设计师都能直接参与决策并塑造作品本身，拒绝无效内耗与透支式加班。',
      cultureCtaCareers: '查看加入我们',
      cultureCtaContact: '商务与合作联络',
    },
    games: {
      metaTitle: '作品与研发 — 星织工坊 Starloom Studio',
      metaDescription: '浏览星织工坊研发中的原创互动作品与技术探索项目，包括旗舰作品晨露小镇（Dewshire）。',
      eyebrow: '工作室作品集',
      title: '旗下作品与创意研发',
      lead: '每一部作品都源于一个独立的交互命题，并为此构建契合其气质的世界观与技术底座。',
      flagshipBadge: '研发中 · 面向 Apple 生态',
      flagshipTitle: '晨露小镇（Dewshire）',
      flagshipImageAlt: '阳光照射下的工作室橡木工作台，桌面陈列晨露小镇（Dewshire）微缩聚落模型、黄铜圆规与材质样片',
      flagshipLead:
        '一款以轻松创造为核心的微缩世界建造游戏。没有战斗与倒计时，随手拉出墙体、拱门与青石小路，在昼夜流转与四季变换之间收获纯粹的建造乐趣。',
      flagshipHighlights: [
        {
          title: '无网格自由塑形',
          body: '摆脱方格限制，建筑结构、屋面与庭院装饰顺应手势自然生长与衔接。',
        },
        {
          title: '流动的四季天光',
          body: '在春晨薄雾、夏日晴院、金秋暮色与冬雪清晨之间自由切换氛围与时刻。',
        },
        {
          title: '离线畅玩与静谧分享',
          body: '核心建造全程离线可用，并可选云端同步、私密好友拜访与延时回放记录。',
        },
      ],
      flagshipActions: {
        support: '查看兼容要求与支持',
        privacy: '查阅隐私政策',
      },
      galleryEyebrow: '视觉氛围预览 · 晨露小镇（Dewshire）',
      galleryTitle: '四季与时刻光影实景。',
      galleryLead: '切换不同季节与时刻，预览晨露小镇（Dewshire）世界中的材质、色彩与大气氛围。',
      seasons: [
        {
          id: 'spring',
          label: '春晨湖畔',
          title: '湖畔船屋与晨雾微光',
          description: '柔和金光洒向灰蓝湖面，垂柳与果树环绕石阶，通向风化木制小码头。',
        },
        {
          id: 'courtyard',
          label: '夏日庭院',
          title: '拱形石门与鱼鳞石板瓦',
          description: '蜂蜜色石灰岩底层承接木构山墙，爬山虎、窗台花箱与鹅卵石小巷相映成趣。',
        },
        {
          id: 'autumn',
          label: '秋日暮色',
          title: '晚霞林间庄园与暖灯塔楼',
          description: '拱窗内透出琥珀色灯火，红枫与橄榄绿交织，静谧溪流映出杏粉与淡紫云霞。',
        },
        {
          id: 'winter',
          label: '冬雪清晨',
          title: '覆雪矮墙与冰封林间池塘',
          description: '积雪落在圆润砖瓦与院墙上，冷蓝晨影衬托出屋檐下温暖的炉火灯光。',
        },
      ],
      pipelineSectionTitle: '后续研发方向',
      futureCard: {
        badge: 'Studio R&D',
        title: '探索下一代原创交互体验',
        body: '在稳步推进晨露小镇（Dewshire）上线的同时，工作室持续面向新交互题材、程序化叙事与跨端实时图形进行原型验证。',
        cta: '与我们交流合作',
      },
    },
    about: {
      metaTitle: '关于我们 — 星织工坊 Starloom Studio',
      metaDescription: '了解星织工坊的创业初心、价值观、业务范围与官方企业资质信息。',
      eyebrow: '关于星织工坊',
      title: '一家为长期原创力而生的独立游戏公司。',
      lead: '由同样在意软件质感与体验细节的工程师和艺术创作者发起，专注原创游戏研发、实时图形技术与跨平台发行。',
      storyTitle: '我们的初心',
      storyBody:
        '星织工坊源于一个朴素的判断：当工程能力与艺术直觉从第一天起并肩演进时，小而精的团队同样能创造出令人长久铭记的作品。自主掌握核心技术与知识产权，让我们得以从容打磨真正想做的东西，而不必被短期风口裹挟。',
      valuesTitle: '工作室价值观',
      values: [
        {
          title: '原创为本',
          body: '每一部作品都从独立命题出发，拥有原创世界观、交互机制与鲜明气质。',
        },
        {
          title: '技术服务体验',
          body: '深耕底层渲染、工具链与性能优化，只为让软件在玩家手中更加流畅自然。',
        },
        {
          title: '尊重玩家',
          body: '坚持清晰透明的商业模式、支持离线体验，并严格保护用户隐私、拒绝诱导套路。',
        },
        {
          title: '健康可持续',
          body: '推崇坦诚协作与稳定可控的研发节奏，把精力花在真正提升作品品质的地方。',
        },
      ],
      profileTitle: '企业工商与官方核验信息表',
      profileNote:
        '星织工坊（Starloom Studio）为山东恒源达通讯科技有限公司旗下互动娱乐与软件研发工作室。以下为已核验公示的公司工商登记与官方联络信息，用于邓白氏（D-U-N-S）及 Apple 组织开发者账号核验。',
      fields: {
        legalName: '公司法定全称',
        brandName: '工作室 / 品牌名称',
        primaryBusiness: '主营业务范围',
        primaryBusinessValue: '软件研发与互动娱乐游戏开发（Interactive Software & Game Development）',
        registrationNumber: '统一社会信用代码 / 注册号',
        dunsNumber: '邓白氏编号（D-U-N-S）',
        address: '公司注册 / 办公地址',
        phone: '企业官方联系电话',
        domain: '官网正式域名',
        contactEmail: '商务与企业核验邮箱',
        supportEmail: '客户与技术支持邮箱',
        privacyEmail: '隐私与数据合规邮箱',
        euRep: 'EU GDPR / DSA 欧盟代表',
        ukRep: 'UK GDPR 英国代表',
      },
    },
    careers: {
      metaTitle: '加入我们 — 星织工坊 Starloom Studio',
      metaDescription: '了解星织工坊的工作文化、专业方向与长期开放的作品集自荐通道。',
      eyebrow: '加入我们 · 团队文化',
      title: '在精干的团队里，让每一行代码与每一处笔触都算数。',
      lead: '我们保持小而强的团队结构，重视资深创作者的自主空间，也让不同学科的灵感直接碰撞。',
      howWeWorkTitle: '我们的工作方式',
      howWeWork: [
        {
          title: '直接参与创造',
          body: '没有冗长的层级传话，每一位成员都直接对玩法手感、画面质感与工程质量负责。',
        },
        {
          title: '拒绝恶性加班',
          body: '长期、稳定的研发节奏，才能沉淀出真正经得起反复推敲的好软件与好游戏。',
        },
        {
          title: '跨学科贴身共创',
          body: '从原型第一天起，图形程序、玩法策划、美术指导与音频设计就在同一张桌子上对话。',
        },
      ],
      disciplinesTitle: '核心研发方向',
      disciplines: [
        {
          name: '引擎与实时图形',
          detail: '底层系统工程、GPU 渲染管线、着色器开发、程序化几何与多平台性能优化。',
        },
        {
          name: '玩法与交互系统',
          detail: '操作手感、镜头语言、模拟系统架构与高响应界面交互实现。',
        },
        {
          name: '视觉设计与艺术指导',
          detail: '概念设定、光影色彩、风格化 3D 资产、材质语言与动态表现。',
        },
        {
          name: '音频与交互声景',
          detail: '动态音乐编排、空间音效设计与材质交互声音系统。',
        },
        {
          name: '制作管理与全球发行',
          detail: '版本交付协同、多语言本地化质检、平台合规与海外社区沟通。',
        },
      ],
      openDoorTitle: '长期欢迎作品集自荐',
      openDoorBody:
        '即便当前未公布具体岗位，我们也随时期待认识优秀且志同道合的工程师、美术与音频创作者。欢迎将您的个人简介或作品集链接发送至招聘邮箱：',
    },
    support: {
      metaTitle: '技术支持与常见问答 — 星织工坊 Starloom Studio',
      metaDescription: '系统与硬件要求、离线与云存档说明、账号注销流程及官方客服联络渠道。',
      eyebrow: '技术支持与帮助中心',
      title: '常见问答与设备兼容说明',
      lead: '查看支持的系统版本、离线建城与云同步说明、安全举报指引及人工支持方式。',
      reqTitle: '系统与硬件要求',
      requirements: [
        {
          platform: 'macOS',
          specs: 'macOS 14 Sonoma 及以上 · Apple Silicon（M 系列芯片）或配备支持 Metal 3 的 AMD 独立显卡之 Intel Mac · 建议 8 GB 及以上内存',
        },
        {
          platform: 'iOS & iPadOS（二期规划）',
          specs: 'iOS 17 / iPadOS 17 及以上 · 计划支持 Universal Purchase 通用购买 · 适配现代 iPhone 与 iPad 设备',
        },
      ],
      faqTitle: '常见问题解答',
      faqs: [
        {
          q: '不注册或登录账号，可以完整游玩晨露小镇（Dewshire）吗？',
          a: '可以。本地自由建造、保存存档与回放完全支持离线使用。仅在您需要开启跨设备云存档或私密好友码拜访时才需要登录账号。',
        },
        {
          q: '先离线建造了存档，之后再绑定账号会丢失本地进度吗？',
          a: '不会。当您在游戏内「暂停 → 账号」通过邮箱或 Sign in with Apple 登录后，系统会自动保留您的本地存档并安全合并同步至云端。',
        },
        {
          q: '遇到不当内容或骚扰行为如何举报或屏蔽？',
          a: '晨露小镇（Dewshire）不设公开社交广场，仅支持私密好友码拜访；好友与拜访界面均内置举报与屏蔽按钮，您也可以通过下方技术支持邮箱向我们提交申诉。',
        },
        {
          q: '如何提交 Bug 反馈或崩溃日志？',
          a: '发信至技术支持邮箱时，请附上您的系统版本、设备型号及复现步骤说明。请勿在邮件中发送密码或登录凭证。',
        },
      ],
      deletionTitle: '账号永久注销与数据权利（Apple 5.1.1(v) 合规说明）',
      deletionSteps: [
        '应用内自助注销：在游戏内进入「暂停 → 账号 → 账号设置 → 注销账号」，完成二次验证后即可永久删除账号、吊销全部会话并清理关联云存档与好友关系。',
        '邮件人工协助：若您暂时无法访问原设备，请使用注册邮箱向下方隐私或技术支持邮箱发送注销申请。',
      ],
      contactCardTitle: '官方支持联络',
      contactCardBody: '如需技术协助、合规咨询或安全举报，请直接联系我们的支持团队：',
    },
    contact: {
      metaTitle: '联系我们 — 星织工坊 Starloom Studio',
      metaDescription: '星织工坊官方联系邮箱、企业核验电话、办公地址与服务时间说明。',
      eyebrow: '官方联络渠道',
      title: '联系星织工坊',
      lead: '本站为纯静态企业官网，不设置第三方追踪表单。请按事务类型直接通过企业域名邮箱与我们联系。',
      channels: [
        {
          key: 'contact',
          title: '商务与企业资质核验',
          description: '邓白氏（D-U-N-S）信息核对、Apple 组织开发者核验、商务合作与正式公函联络。',
        },
        {
          key: 'support',
          title: '玩家与技术支持',
          description: '软件运行问题、设备兼容性咨询、云存档协助及好友拜访内容举报处理。',
        },
        {
          key: 'privacy',
          title: '隐私保护与法务合规',
          description: '数据访问、更正或账号删除请求（GDPR / UK GDPR / CCPA），以及版权或合规通知。',
        },
        {
          key: 'press',
          title: '媒体与评测沟通',
          description: '媒体资料包申请、评测沟通与采访联络。',
        },
      ],
      officeTitle: '企业地址与办公电话',
      addressLabel: '注册 / 办公地址',
      phoneLabel: '官方联系电话',
      hoursLabel: '服务时间',
      entityLabel: '企业法定名称',
    },
    legal: {
      controllerLabel: '数据控制者 / 运营主体',
      updatedLabel: '最近更新日期',
      contactLabel: '隐私与法务邮箱',
      backHome: '返回首页',
    },
    footer: {
      entityLabel: '企业主体',
      addressLabel: '地址',
      phoneLabel: '电话',
      emailLabel: '官方邮箱',
      icpLabel: '备案信息',
      companyHeading: '工作室',
      legalHeading: '支持与合规',
      rights: '保留所有权利。',
      noTrackersNote: '纯静态站点 · 零 Cookie 与第三方追踪脚本',
    },
    notFound: {
      metaTitle: '页面未找到 — 星织工坊 Starloom Studio',
      title: '404 · 未找到该页面坐标',
      body: '您访问的页面不存在，或已被移动至新的路径。',
      cta: '返回官网首页',
    },
    actions: {
      copy: '复制',
      copied: '已复制',
    },
  },
} as const;

export type TranslationBundle = (typeof translations)[Locale];
