// Hand-written German and Arabic home pages. Detail pages stay in English and
// are linked from here.
import type { Faq } from '../data/services';

export interface LocalHome {
  title: string;
  description: string;
  eyebrow: string;
  h1: [string, string]; // plain part, highlighted part
  lead: string;
  primary: string;
  secondary: string;
  facts: [string, string][];
  servicesLabel: string;
  servicesTitle: string;
  servicesNote: string;
  services: { slug: string; title: string; short: string }[];
  ppmLabel: string;
  ppmTitle: string;
  ppmText: string;
  ppmPoints: string[];
  ppmLink: string;
  ppmShot: string;
  workLabel: string;
  workTitle: string;
  work: { slug: string; title: string; text: string }[];
  workLink: string;
  methodLabel: string;
  methodTitle: string;
  method: { title: string; body: string }[];
  faqTitle: string;
  faqs: Faq[];
  englishNote: string;
}

export const HOME: Record<'de' | 'ar', LocalHome> = {
  de: {
    title: 'Kaizen PPM: Projektmanagement in Ihrer Microsoft-Umgebung | KaizenAI',
    description: 'Kaizen PPM: Pläne, Personen, Kosten und Risiken in einer App, in Ihrer Microsoft-Umgebung. Für Teams, die Microsoft Project oder Project Online genutzt haben.',
    eyebrow: 'Kaizen PPM · Projekt- und Portfoliomanagement',
    h1: ['Projekte, Personen und Kosten an einem Ort. ', 'Bei Ihnen.'],
    lead: 'Kaizen PPM ist für Teams, die mit Microsoft Project oder Project Online geplant haben. Pläne, Personen, Stunden, Kosten und Risiken sind in einer App, und die App läuft in Ihrer eigenen Microsoft-Umgebung. Die App ist auf Englisch.',
    primary: 'Kostenloses Gespräch buchen',
    secondary: 'Kaizen PPM ansehen',
    facts: [
      ['Produkt', 'Kaizen PPM, Projekt- und Portfoliomanagement auf Dataverse'],
      ['Preis', 'Einmal, nicht pro Nutzer. Microsoft-Lizenzen kommen dazu'],
      ['Übernimmt', 'Pläne aus Microsoft Project (XML), gespeicherte Pläne aus Project Online, Excel, CSV'],
      ['Außerdem', 'KI-Agenten · Copilot & Cowork · Dynamics 365 · Power Platform · Power BI & Fabric · Integration · Azure'],
      ['Arbeitsweise', 'Remote-first, mit Kunden weltweit'],
      ['Antwort', 'Meist innerhalb eines Werktags'],
    ],
    servicesLabel: 'Leistungen',
    servicesTitle: 'Was wir außerdem tun',
    servicesNote: 'Die Detailseiten sind auf Englisch.',
    services: [
      { slug: 'ai-agents', title: 'Agentische KI', short: 'KI-Agenten, die in Ihren Systemen handeln, mit klaren Leitplanken und einem Menschen, der wichtige Schritte freigibt.' },
      { slug: 'copilot-cowork', title: 'Copilot & Cowork', short: 'Microsoft 365 Copilot, Copilot Studio und Cowork, die mit Ihren eigenen Daten wirklich nützlich werden.' },
      { slug: 'dynamics-365', title: 'Dynamics 365 CRM', short: 'Sales, Customer Service und Field Service, passend zu der Art, wie Ihr Team arbeitet.' },
      { slug: 'power-platform', title: 'Power Platform', short: 'Apps, Automatisierung und Portale auf Dataverse, gut gesteuert und langlebig gebaut.' },
      { slug: 'data-analytics', title: 'Daten & Analytics', short: 'Power BI und Microsoft Fabric: Berichte, denen man vertraut, bereit für Copilot und KI-Agenten.' },
      { slug: 'systems-integration', title: 'Systemintegration', short: 'CRM, Telefonie, ERP und Fachanwendungen verbunden, damit Daten nur einmal erfasst werden.' },
      { slug: 'infra-devsecops', title: 'Infrastruktur & DevSecOps', short: 'Sichere Azure-Grundlagen und Pipelines, die zuverlässig ausliefern.' },
    ],
    ppmLabel: 'Produkt',
    ppmTitle: 'Kaizen PPM',
    ppmText: 'Projekt- und Portfoliomanagement in Ihrem eigenen Dataverse, von der ersten Idee bis zum abgeschlossenen Projekt.',
    ppmPoints: [
      'Terminplan mit Verknüpfungen, Vergleich mit dem vereinbarten Plan, Board und Sprints',
      'Auslastung jeder Person Woche für Woche, Anfragen und Stundenzettel',
      'Kosten, Risiken und der Zustand jedes Projekts, mit den Gründen in Worten',
      'Microsoft hat Project Online am 30. September 2026 abgeschaltet. Pläne, die Sie vorher gespeichert haben, bringen wir mit',
      'KI nur, wenn Sie wollen: mit Ihrem eigenen Schlüssel bei Anthropic. Sie macht Entwürfe, ein Mensch prüft und speichert',
    ],
    ppmLink: 'Kaizen PPM ansehen (Englisch)',
    ppmShot: 'Der Terminplan eines Projekts in Kaizen PPM. Projekte, Personen und Beträge im Bild sind erfunden.',
    workLabel: 'Referenzen',
    workTitle: 'Kürzlich umgesetzt',
    work: [
      { slug: 'timesheet-compliance-agent', title: 'KI-Agent für Zeiterfassung', text: 'Ein Azure-OpenAI-Agent in Microsoft Teams erinnert per Adaptive Card an fehlende Zeiteinträge, informiert Genehmiger und fasst den Stand im Teamkanal zusammen.' },
      { slug: 'portfolio-in-plain-language', title: 'Das Projektportfolio in Alltagssprache fragen', text: 'Ein Copilot-Cowork-Plugin beantwortet Fragen zu Projektstatus, Portfolio und Ressourcen direkt aus den PPM-Daten in Dataverse.' },
      { slug: 'service-desk-ticket-handling', title: 'KI-gestützter Service Desk', text: 'Ein eigener MCP-Connector gibt Claude und Microsoft 365 Copilot sicheren Zugriff auf Jira Service Management, für Triage, Kommentare und Statuswechsel.' },
    ],
    workLink: 'Alle neun Beispiele ansehen (Englisch)',
    methodLabel: 'Vorgehen',
    methodTitle: 'Kleine Schritte, die sich summieren.',
    method: [
      { title: 'Verstehen', body: 'Wir beginnen beim geschäftlichen Problem, nicht bei der Lizenz, und klären, wie „besser“ in Zahlen aussieht.' },
      { title: 'Klein bauen', body: 'Wir liefern in wenigen Wochen eine nutzbare erste Version, und das Feedback formt den nächsten Schritt.' },
      { title: 'Laufend verbessern', body: 'Kaizen heißt Veränderung zum Besseren. Nach dem Go-live messen, verfeinern und automatisieren wir Schritt für Schritt.' },
    ],
    faqTitle: 'Häufige Fragen',
    faqs: [
      { q: 'Was macht KaizenAI?', a: 'Wir entwickeln Kaizen PPM, eine App für Projekt- und Portfoliomanagement in Ihrer eigenen Microsoft-Umgebung. Außerdem entwickeln wir KI-Agenten, führen Microsoft 365 Copilot, Copilot Studio und Cowork ein, setzen Dynamics 365 CRM und die Power Platform um und bauen sichere Azure-Infrastruktur.' },
      { q: 'Arbeiten Sie mit Kunden in Deutschland, Österreich und der Schweiz?', a: 'Ja. Wir arbeiten remote mit Kunden weltweit und haben bereits mit Microsoft-Partnern in Europa zusammengearbeitet. Die Kommunikation erfolgt auf Englisch; Anfragen auf Deutsch sind willkommen.' },
      { q: 'Wie setzen Sie KI sicher ein?', a: 'Jeder Agent arbeitet mit Ihren eigenen Daten, sieht nur, was der jeweilige Nutzer sehen darf, nennt seine Quellen, protokolliert seine Aktionen und fragt vor wichtigen Schritten einen Menschen.' },
      { q: 'Bleiben unsere Daten in unserem Tenant?', a: 'Unsere Lösungen laufen in Ihrem eigenen Microsoft 365 und Azure. Bei Kaizen PPM gibt es eine Ausnahme, und nur wenn Sie sie einschalten: Die optionale KI sendet den Text, den Sie eingeben, und bei manchen Schritten Namen aus dem Planentwurf mit Ihrem eigenen Schlüssel an Anthropic. Sie sehen den Text vorher.' },
      { q: 'Wie beginnt eine Zusammenarbeit?', a: 'Mit einer kostenlosen Beratung. Danach schlagen wir einen kleinen ersten Schritt vor, der in Wochen statt Monaten umgesetzt werden kann.' },
    ],
    englishNote: 'Weitere Seiten, der Blog und die Detailbeschreibungen sind auf Englisch verfügbar.',
  },
  ar: {
    title: 'Kaizen PPM: إدارة المشاريع داخل بيئة Microsoft الخاصة بكم | KaizenAI',
    description: 'Kaizen PPM: الخطط والأشخاص والتكاليف والمخاطر في تطبيق واحد داخل بيئة Microsoft الخاصة بكم. للفرق التي استخدمت Microsoft Project أو Project Online.',
    eyebrow: 'Kaizen PPM · إدارة المشاريع والمحافظ',
    h1: ['مشاريعكم وفرقكم وتكاليفكم في مكان واحد، ', 'داخل بيئتكم.'],
    lead: 'Kaizen PPM للفرق التي كانت تخطط في Microsoft Project أو Project Online. الخطط والأشخاص والساعات والتكاليف والمخاطر في تطبيق واحد يعمل داخل بيئة Microsoft الخاصة بكم. واجهة التطبيق باللغة الإنجليزية.',
    primary: 'احجزوا مكالمة مجانية',
    secondary: 'تعرّفوا على Kaizen PPM',
    facts: [
      ['المنتج', 'Kaizen PPM لإدارة المشاريع والمحافظ على Dataverse'],
      ['السعر', 'مرة واحدة، لا لكل مستخدم. تراخيص Microsoft تُشترى على حدة'],
      ['ينقل', 'خطط Microsoft Project بصيغة XML، وخطط Project Online المحفوظة، وExcel وCSV'],
      ['نقدّم أيضًا', 'وكلاء الذكاء الاصطناعي · Copilot وCowork · Dynamics 365 · Power Platform · Power BI وFabric · تكامل الأنظمة · Azure'],
      ['طريقة العمل', 'عن بُعد مع عملاء حول العالم'],
      ['الرد', 'عادةً خلال يوم عمل واحد'],
    ],
    servicesLabel: 'الخدمات',
    servicesTitle: 'ما نقدّمه أيضًا',
    servicesNote: 'صفحات التفاصيل متوفرة باللغة الإنجليزية.',
    services: [
      { slug: 'ai-agents', title: 'وكلاء الذكاء الاصطناعي', short: 'وكلاء ذكاء اصطناعي يعملون داخل أنظمتكم، بضوابط واضحة ومراجعة بشرية لكل خطوة مهمة.' },
      { slug: 'copilot-cowork', title: 'Copilot وCowork', short: 'نجعل Microsoft 365 Copilot وCopilot Studio وCowork مفيدة فعلًا مع بياناتكم الخاصة.' },
      { slug: 'dynamics-365', title: 'Dynamics 365 CRM', short: 'المبيعات وخدمة العملاء والخدمة الميدانية، مصمّمة حول طريقة عمل فريقكم.' },
      { slug: 'power-platform', title: 'Power Platform', short: 'تطبيقات وأتمتة وبوابات على Dataverse، بحوكمة سليمة وبناء يدوم.' },
      { slug: 'data-analytics', title: 'البيانات والتحليلات', short: 'تقارير موثوقة على Power BI وMicrosoft Fabric، جاهزة لـ Copilot ووكلاء الذكاء الاصطناعي.' },
      { slug: 'systems-integration', title: 'تكامل الأنظمة', short: 'ربط أنظمة CRM والهاتف وERP والتطبيقات التشغيلية لإدخال البيانات مرة واحدة فقط.' },
      { slug: 'infra-devsecops', title: 'البنية التحتية وDevSecOps', short: 'أسس Azure آمنة وخطوط نشر موثوقة في كل إصدار.' },
    ],
    ppmLabel: 'المنتج',
    ppmTitle: 'Kaizen PPM',
    ppmText: 'إدارة المشاريع والمحافظ داخل Dataverse الخاص بكم، من الفكرة الأولى حتى إغلاق المشروع.',
    ppmPoints: [
      'جدول زمني بمهام مترابطة، ومقارنة مع الخطة المتفق عليها، ولوحة مهام ودورات عمل قصيرة',
      'عبء عمل كل شخص أسبوعًا بأسبوع، وطلبات الموارد، وسجلات الساعات',
      'التكاليف والمخاطر وحالة كل مشروع، مع الأسباب مكتوبة بوضوح',
      'أوقفت Microsoft خدمة Project Online في 30 سبتمبر 2026. ننقل لكم الخطط التي حفظتموها قبل ذلك',
      'الذكاء الاصطناعي اختياري وبمفتاحكم الخاص لدى Anthropic. يكتب مسودات، ويراجعها شخص قبل الحفظ',
    ],
    ppmLink: 'شاهدوا Kaizen PPM (بالإنجليزية)',
    ppmShot: 'الجدول الزمني لمشروع في Kaizen PPM. المشاريع والأشخاص والمبالغ في الصورة غير حقيقية.',
    workLabel: 'أعمالنا',
    workTitle: 'أعمال نُفّذت مؤخرًا',
    work: [
      { slug: 'timesheet-compliance-agent', title: 'وكيل ذكاء اصطناعي لالتزام سجلات الوقت', text: 'وكيل يعمل بـ Azure OpenAI داخل Microsoft Teams يرسل تذكيرات شخصية عبر Adaptive Cards، وينبّه المعتمدين، وينشر ملخصًا في قناة الفريق.' },
      { slug: 'portfolio-in-plain-language', title: 'اسألوا محفظة مشاريعكم بلغة عادية', text: 'إضافة لـ Copilot Cowork تجيب عن أسئلة حالة المشاريع والمحفظة والموارد مباشرةً من بيانات PPM في Dataverse.' },
      { slug: 'service-desk-ticket-handling', title: 'مكتب خدمة مدعوم بالذكاء الاصطناعي', text: 'موصل MCP مخصص يمنح Claude وMicrosoft 365 Copilot وصولًا آمنًا إلى Jira Service Management لفرز التذاكر والتعليق عليها وتحديث حالتها.' },
    ],
    workLink: 'شاهدوا الأمثلة التسعة كاملة (بالإنجليزية)',
    methodLabel: 'منهجيتنا',
    methodTitle: 'خطوات صغيرة تتراكم نتائجها.',
    method: [
      { title: 'الفهم', body: 'نبدأ من المشكلة التشغيلية لا من الترخيص، ونحدد كيف يبدو التحسّن بالأرقام.' },
      { title: 'البناء على مراحل صغيرة', body: 'نسلّم نسخة أولى قابلة للاستخدام خلال أسابيع، وتوجّه ملاحظاتكم المرحلة التالية.' },
      { title: 'التحسين المستمر', body: 'كايزن تعني التغيير نحو الأفضل. بعد الإطلاق نقيس ونحسّن ونؤتمت خطوة بخطوة.' },
    ],
    faqTitle: 'أسئلة شائعة',
    faqs: [
      { q: 'ما الذي تقدّمه KaizenAI؟', a: 'نطوّر Kaizen PPM، وهو تطبيق لإدارة المشاريع والمحافظ داخل بيئة Microsoft الخاصة بكم. كما نبني وكلاء الذكاء الاصطناعي، ونطلق Microsoft 365 Copilot وCopilot Studio وCowork، وننفّذ Dynamics 365 CRM وPower Platform وPower BI وMicrosoft Fabric، ونبني بنية Azure آمنة.' },
      { q: 'هل تعملون مع عملاء في الإمارات والسعودية ودول الخليج؟', a: 'نعم. نعمل عن بُعد مع عملاء حول العالم، وسبق أن عملنا مع شركاء Microsoft في الشرق الأوسط. التواصل باللغة الإنجليزية، ونرحّب بالاستفسارات بالعربية.' },
      { q: 'كيف تستخدمون الذكاء الاصطناعي بأمان؟', a: 'كل وكيل يعمل على بياناتكم الخاصة، ولا يرى إلا ما يحق للمستخدم رؤيته، ويذكر مصادره، ويسجّل إجراءاته، ويطلب موافقة شخص قبل أي خطوة مهمة.' },
      { q: 'هل تبقى بياناتنا داخل بيئتنا؟', a: 'تعمل حلولنا داخل Microsoft 365 وAzure الخاصين بكم. في Kaizen PPM استثناء واحد، وفقط إذا فعّلتموه: يرسل الذكاء الاصطناعي الاختياري النص الذي تكتبونه، وفي بعض الخطوات أسماء من مسودة الخطة، إلى Anthropic بمفتاحكم الخاص، وترون النص قبل إرساله.' },
      { q: 'كيف يبدأ التعاون؟', a: 'باستشارة مجانية، ثم نقترح خطوة أولى صغيرة يمكن تنفيذها خلال أسابيع لا أشهر.' },
    ],
    englishNote: 'باقي الصفحات والمدونة وتفاصيل الخدمات متوفرة باللغة الإنجليزية.',
  },
};
