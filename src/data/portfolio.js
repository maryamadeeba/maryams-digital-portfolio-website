/**
 * All portfolio content lives here. Edit this file to change projects,
 * research, coursework or experience; the renderers in src/render/ read it.
 *
 * Placeholders: any text in [square brackets] is a fact still to be filled in.
 * A link whose `href` is null is rendered as plain placeholder text, not a
 * dead link. `npm test` lists every placeholder that is left.
 */

/**
 * @typedef {'Research' | 'ML & Data' | 'Full-stack & Apps' | 'Automation' | 'Hardware'} Category
 * @typedef {{ label: string, href: string | null, text: string }} Link
 * @typedef {{ src: string, width: number, height: number, alt: string, caption: string }} Figure
 *
 * @typedef {object} Project
 * @property {string} id            Anchor id, used as #project-<id>.
 * @property {string} title
 * @property {string} tagline       One line, problem first.
 * @property {string} problem       1–2 sentences.
 * @property {string[]} whatIBuilt  2–4 bullets (fewer when that is all we know).
 * @property {string[]} results     Numbers only where they were given.
 * @property {string} [takeaway]
 * @property {string[]} [limits]
 * @property {string} [role]        Only for team projects.
 * @property {string[]} stack
 * @property {string[]} connectsTo  Course names; must match COURSE_GROUPS.
 * @property {string} status        shipped | completed | pilot | in progress | course project | hackathon project | [status]
 * @property {Figure[]} [figures]  Result charts shown in the project window.
 * @property {{ src: string, alt: string }[]} [gallery]  Screenshots shown at the end of the card.
 * @property {Link[]} links
 * @property {boolean} featured
 * @property {Category} category
 * @property {string} [sprite]      File name in assets/sprites (no extension).
 *
 * @typedef {object} ResearchItem
 * @property {string} id
 * @property {string} title
 * @property {'pilot' | 'study'} kind
 * @property {Figure} [image]
 * @property {Figure[]} [figures]   Result charts, shown in place of a results table.
 * @property {string} [year]
 * @property {string} course        Course name; must match COURSE_GROUPS.
 * @property {string[]} [extraCourses]
 * @property {string} [projectId]   Links the research to a project card.
 * @property {string} summary
 * @property {string} [question]
 * @property {string[]} [method]
 * @property {{ title: string, text: string }} [correction]
 * @property {{ caption: string, columns: string[], rows: string[][] }} [resultsTable]
 * @property {string} [takeaway]
 * @property {string[]} [limits]
 * @property {Link[]} links
 */

export const CATEGORIES = /** @type {Category[]} */ ([
  'Research',
  'ML & Data',
  'Full-stack & Apps',
  'Automation',
  'Hardware',
]);

/** How many featured projects the home page shows; the rest live on projects.html. */
export const HOME_PROJECT_COUNT = 3;

/** Result charts for Gift-Experiment-75, shared by its project window and research card. */
const GE75_FIGURES = [
  {
    src: 'assets/research/ge75-summary-chart.webp',
    width: 1600,
    height: 834,
    alt: 'Two charts. Left: accuracy (CLIP similarity to the real gift) against variety across 75 gifts (Vendi score). Generic 0.640 and 4.18, Customer 0.653 and 4.68, Human-guided 0.721 and 5.13, Iterative 0.725 and 5.12; real gift photos score 6.60. Right: with the same prompt and 5 seeds, the images count as 1.71 (Customer), 1.58 (Generic), 1.52 (Human-guided) and 1.49 (Iterative) distinct pictures out of 5.',
    caption: 'Detailed prompts win on both accuracy and variety, but real gifts are still more varied. Same prompt, 5 tries: about 1.5 different pictures.',
  },
  {
    src: 'assets/research/ge75-umap.webp',
    width: 1600,
    height: 480,
    alt: 'Three UMAP scatter plots with n_neighbors 5, 10 and 15. Human photos (purple) and AI images (orange) fall into largely separate regions in each plot.',
    caption: 'UMAP of the image embeddings at three neighbourhood sizes: human photos and AI images sit apart.',
  },
];

/** Sample gifts vs AI images; illustrates both gift studies, so both reference it. */
const GIFT_SAMPLES = {
  src: 'assets/research/gift-experiment-75-samples.jpg',
  width: 1200,
  height: 1088,
  alt: 'Ten real handmade gifts from my business, each shown above the AI image generated for it.',
  caption: 'Real handmade gifts (top of each pair) and the AI image made for each (bottom).',
};

/** @type {Project[]} */
export const PROJECTS = [
  // ---------- Featured (shown first, in this order) ----------
  {
    id: 'gift-homogenization',
    title: 'Gift Design Homogenization',
    tagline: 'Do AI image models flatten the variety that makes handmade gifts worth finding?',
    problem:
      'Niche handmade products get buried in visual search, and AI image models may flatten creative variety.',
    whatIBuilt: [
      'Compared 30 of my own handmade gift designs with 30 Stable Diffusion XL images per prompt condition.',
      'Measured diversity as the Vendi score of CLIP embeddings, tested with permutation tests.',
      'Removed backgrounds with rembg to control for photography.',
    ],
    results: [
      'Raw photos: the AI looked 15% less diverse, but the gap vanished after background removal. The metric had measured photography, not design.',
      'Backgrounds controlled, detailed briefs: no difference (p = 0.76).',
      'Category-only prompts: 18% less diversity (p = 0.01).',
      'A shared goal without client context: 31% less diversity (p = 0.001).',
    ],
    takeaway:
      "The model's variety tracked the information in its prompt. Context about the person creates variety.",
    stack: ['Python', 'PyTorch', 'diffusers', 'Stable Diffusion XL', 'OpenCLIP', 'rembg', 'UMAP', 'Google Colab'],
    connectsTo: ['Linear Algebra', 'Machine Learning', 'Data Science', 'Digital Image Processing', 'Probability & Statistics'],
    status: 'pilot',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/maryamadeeba/gift-design-homogenization',
        text: 'github.com/maryamadeeba/gift-design-homogenization',
      },
    ],
    featured: true,
    category: 'Research',
    sprite: 'gift',
  },
  {
    id: 'dimaagi-cart-ai',
    title: 'Dimaagi Cart AI',
    tagline: 'Store owners notice lost regulars too late. This flags them early and explains why.',
    problem: "Grocery store owners notice lost regulars too late and don't know why they left.",
    whatIBuilt: [
      'An end-to-end churn prediction and RAG system, shipped as a Windows desktop app (version 1).',
      'Defined "silent churn" (a regular\'s weekly spend halves) and built 30 leak-free features only from pre-cutoff data.',
      'RAG over 25,000+ reviews and 11 marketing reports with hybrid retrieval (BM25 + vectors + reranker), plus validated win-back campaign generation.',
      'Local FastAPI + React + Electron with an NSIS installer, bring-your-own-data import and API keys in Windows Credential Manager. No cloud.',
    ],
    results: [
      '1.47M grocery transactions.',
      'First model ROC-AUC 0.686 vs a one-line rule at 0.685; iterated to XGBoost at 0.764 with SHAP explanations.',
      'Hybrid retrieval raised MRR from 0.767 to 0.844.',
      '80+ offline tests.',
    ],
    limits: ['Runs on one laptop.', 'Uses 2017 data.', 'No monitoring.', 'Built to learn RAG.'],
    stack: ['Python', 'XGBoost', 'SHAP', 'RAG', 'BM25', 'FastAPI', 'React', 'Electron', 'NSIS'],
    connectsTo: ['Machine Learning', 'Data Science', 'Database Systems'],
    status: 'shipped',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/dimaagi-cart-ai', text: 'github.com/maryamadeeba/dimaagi-cart-ai' }],
    gallery: [
      { src: 'assets/gallery/dimaagi-cart-ai-1.webp', alt: 'Dimaagi Cart dashboard: a headline reading 469 regulars are drifting away, with cards for at-risk regulars, weekly revenue at risk and model reach.' },
      { src: 'assets/gallery/dimaagi-cart-ai-2.webp', alt: 'Dimaagi Cart launch screen with three choices: explore the demo store, connect my sales data, or open an existing folder.' },
      { src: 'assets/gallery/dimaagi-cart-ai-3.webp', alt: 'The Ask Dimaagi chat answering why high-value customers are leaving, with cited sources listed on the right.' },
    ],
    featured: true,
    category: 'ML & Data',
    sprite: 'monitor',
  },
  {
    id: 'breast-cancer-survival',
    title: 'Breast Cancer Survival Prediction',
    tagline: 'A public repo claimed 100% accuracy. Every patient appeared six times.',
    problem:
      'The public repository I started from reported 100% accuracy; its rules and accuracy figures were hand-typed, and every patient appeared six times (data leakage).',
    whatIBuilt: [
      'Removed the duplicates and evaluated only on unseen patients.',
      'Built a Python backend and replaced "survived / deceased" with survival probabilities at 1, 3, 5 and 10 years.',
      'Deployed model: Extra Survival Trees, trained on METABRIC.',
    ],
    results: [
      'External validation on a different study (TCGA).',
      'Risk ranking held: concordance index about 0.71, where 0.5 is chance.',
      'The probabilities did not transfer: the model overestimated risk on the new data.',
    ],
    stack: ['Python', 'Extra Survival Trees', 'METABRIC', 'TCGA'],
    connectsTo: ['Data Science', 'Artificial Intelligence', 'Probability & Statistics'],
    status: 'shipped',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/breast-cancer-survival-prediction', text: 'github.com/maryamadeeba/breast-cancer-survival-prediction' }],
    gallery: [
      { src: 'assets/gallery/breast-cancer-survival-1.webp', alt: 'A survival-over-time chart with a tooltip showing an 80.1% chance of being alive 13 years after diagnosis.' },
      { src: 'assets/gallery/breast-cancer-survival-2.webp', alt: 'Key factors analysed (age, tumour stage, ER/PR/HER2 status), model performance metrics, and SHAP feature contributions.' },
      { src: 'assets/gallery/breast-cancer-survival-3.webp', alt: 'A 10-year survival estimate of 85% shown in a green summary header.' },
    ],
    featured: true,
    category: 'ML & Data',
    sprite: 'heart',
  },
  {
    id: 'bdomate-ai',
    title: 'BDOMate.AI',
    tagline: "A university's business development officer was losing hours to calls, drafts and scattered files.",
    problem:
      'A university business development officer spent hours on calls, MOU and email drafting, and scattered documents.',
    role: 'AI engineer (final-year team project)',
    whatIBuilt: [
      'Random forest and k-means models for attendance prediction and client segmentation.',
      'The AI calling and chat features, with Twilio and Gemini.',
    ],
    results: ['Used by the business development officer it was built for.'],
    stack: ['Random forest', 'k-means', 'Twilio', 'Gemini'],
    connectsTo: ['Software Engineering', 'Machine Learning', 'Mobile App Development'],
    status: 'shipped',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/BDOMate-AI', text: 'github.com/maryamadeeba/BDOMate-AI' }],
    gallery: [
      { src: 'assets/gallery/bdomate-ai-1.webp', alt: 'The BDOMate.AI sign-in screen: a Business Development Suite welcome-back login.' },
      { src: 'assets/gallery/bdomate-ai-2.webp', alt: 'An analytics view with a partners-over-time line chart and a partner-types distribution donut.' },
      { src: 'assets/gallery/bdomate-ai-3.webp', alt: 'The home dashboard greeting Noor, with partner, MOU and event counts and an AI assistant panel.' },
    ],
    featured: true,
    category: 'Full-stack & Apps',
    sprite: 'code',
  },

  {
    id: 'gift-experiment-75',
    title: 'Gift-Experiment-75',
    tagline: "AI gift images look generic. Can a person's guidance make them both faithful and diverse?",
    problem:
      'When small gift businesses use AI images, the results often look generic: the same brown box, the same studio light, nothing like the real handmade gift.',
    whatIBuilt: [
      'A dataset of 75 real gift photos from small Pakistani gifting businesses, each labelled (container, colours, product) with four prompts: Customer, Generic, Human-guided and Iterative.',
      '300 SDXL images (75 gifts × 4 conditions) with the same model settings and seed, so only the prompt changes.',
      'A measurement pipeline in seven Colab notebooks: CLIP fidelity and retrieval, Vendi diversity, colourfulness, Florence-2 item checks and a real-vs-AI classifier.',
      'Paired statistics (Wilcoxon, McNemar, permutation tests, Holm correction), with the hypotheses, tests and settings written down before any result was seen.',
    ],
    results: [
      'Human guidance made images far more accurate: CLIP similarity rose from 0.640 (Generic) to 0.721, better for 61 of 75 gifts (d_z = 0.93, p < 0.001).',
      'An AI image found its own real gift in the top 5 matches 46.7% of the time, against 17.3% for Generic prompts.',
      'No accuracy–diversity trade-off: Human-guided images were also more varied (Vendi 5.13 vs 4.18, p = 0.02).',
      'A feedback round added nothing measurable: the checklist score rose from 72% to 80%, but Iterative images matched Human-guided ones.',
      'AI gifts are still easy to spot: a simple classifier separates real photos from AI images 97–99% of the time.',
    ],
    takeaway: 'The variety comes from the person, not the model: with the prompt fixed, five SDXL images behave like only about 1.5 different pictures.',
    limits: [
      '75 gifts from one country and one product category.',
      'One image model (SDXL base 1.0) and one embedding model (CLIP ViT-B/32).',
      'Human-guided prompts were written from the real photos, so they carry information a customer would not have.',
    ],
    stack: ['Python', 'PyTorch', 'diffusers', 'Stable Diffusion XL', 'OpenCLIP', 'Florence-2', 'scikit-learn', 'SciPy', 'rembg', 'Google Colab'],
    connectsTo: ['Machine Learning', 'Data Science', 'Digital Image Processing', 'Probability & Statistics', 'Linear Algebra'],
    status: 'completed',
    figures: GE75_FIGURES,
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/maryamadeeba/Gift-Experiment-75',
        text: 'github.com/maryamadeeba/Gift-Experiment-75',
      },
    ],
    featured: true,
    category: 'Research',
    sprite: 'gift',
  },

  // ---------- Other projects ----------
  {
    id: 'lunar-kids-quest',
    title: 'Lunar Kids Quest',
    tagline: 'Training kids as junior astronauts for a Moon mission, in 48 hours.',
    problem:
      'NASA Space Apps Challenge 2026 (48-hour hackathon): a game that trains kids as junior astronauts for a Moon mission, with the mascot Chandu.',
    whatIBuilt: ['Built under a hard deadline with incomplete NASA data.'],
    results: [],
    stack: ['React', 'Vite', 'Vercel'],
    connectsTo: [],
    status: 'hackathon project',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/Lunar-Kids-Quest', text: 'github.com/maryamadeeba/Lunar-Kids-Quest' }, { label: 'Live on Vercel', href: 'https://lunar-kids-quest.vercel.app/', text: 'lunar-kids-quest.vercel.app' }],
    gallery: [
      { src: 'assets/gallery/lunar-kids-quest-1.webp', alt: 'The player set-up screen: pick a nickname (Star, Rocket, Comet or Chand), a space suit, and an age band, with a friendly robot guide.' },
      { src: 'assets/gallery/lunar-kids-quest-2.webp', alt: 'The final \'A Moon Stay\' mission: air, food, radiation and science meters, a battery to spend, and a storm-prep choice between shelter and the science drill.' },
      { src: 'assets/gallery/lunar-kids-quest-3.webp', alt: 'The final-mission intro card: run your whole base through sunny work, a solar storm and sunrise, with a \'Chalo, let\'s go!\' button.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
    sprite: 'rocket',
  },
  {
    id: 'kaamu',
    title: 'Kaamu',
    tagline: 'Getting everyday household jobs done, with an inDrive-style bidding model.',
    problem:
      'A marketplace app for everyday household jobs (plumbing, electrical, moving) with an inDrive-style bidding model.',
    whatIBuilt: [],
    results: [],
    stack: [],
    connectsTo: ['Mobile App Development', 'Software Engineering'],
    status: 'in progress',
    links: [{ label: 'GitHub', href: null, text: '[GitHub link]' }],
    gallery: [
      { src: 'assets/gallery/kaamu-1.webp', alt: 'A worker\'s finish-the-job screen: add an after photo, the Rs 1,100 held by Kaamu with the fee shown, and a rating for the customer.' },
      { src: 'assets/gallery/kaamu-2.webp', alt: 'The Kaamu welcome screen with the ant mascot, a language switch, and a voice-guide prompt.' },
      { src: 'assets/gallery/kaamu-3.webp', alt: 'A customer\'s job tracker for a kitchen sink leak: the worker has left, an arrival map and ETA, and a step-by-step status.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
  },
  {
    id: 'flood-route-mapping',
    title: "Flood-route mapping with Dijkstra's algorithm",
    tagline: 'When roads flood, which way is still safe?',
    problem:
      "A physical flood-mapping system that finds safe routes with Dijkstra's shortest-path algorithm, built on Arduino.",
    whatIBuilt: [],
    results: [],
    stack: ['Arduino', "Dijkstra's algorithm"],
    connectsTo: ['Graph Theory', 'Design & Analysis of Algorithms'],
    status: 'course project',
    links: [],
    featured: false,
    category: 'Hardware',
  },
  {
    id: 'smart-zebra-crossing',
    title: 'Smart zebra crossing',
    tagline: 'Pedestrians and cars should never have the crossing at the same time.',
    problem:
      'A physical crossing with barriers that lets pedestrians cross only when the traffic signal is closed, and cars move only when it is open.',
    whatIBuilt: [],
    results: [],
    stack: [],
    connectsTo: ['Digital Logic Design'],
    status: 'course project',
    links: [],
    gallery: [
      { src: 'assets/gallery/smart-zebra-crossing-1.webp', alt: 'The cardboard crossing model: a green pedestrian light while the barrier is up, with the Arduino wiring and a laptop behind it.' },
      { src: 'assets/gallery/smart-zebra-crossing-2.webp', alt: 'The same model with a red pedestrian light and the barrier down, stopping pedestrians while cars move.' },
    ],
    featured: false,
    category: 'Hardware',
  },
  {
    id: 'ecommerce-app',
    title: 'Flutter app + WordPress site for Gifts by Muskurahatt',
    tagline: 'Two course projects I pointed at my real gifting business instead of a made-up one.',
    problem: 'I needed a Mobile App Development and a web project for coursework. I already ran a gifting brand, so I built both for Gifts by Muskurahatt rather than a fictional shop.',
    whatIBuilt: [
      'A Flutter e-commerce app for the brand: gift boxes, baskets, acrylic boxes, bouquets, cards, hampers and premium gifts.',
      'A WordPress + WooCommerce storefront for the same catalogue, with product pages, price filtering and categories.',
    ],
    results: [],
    stack: ['Flutter', 'WordPress', 'WooCommerce'],
    connectsTo: ['Mobile App Development'],
    status: 'shipped',
    links: [
      { label: 'GitHub', href: 'https://github.com/maryamadeeba/muskurahatt-app-flutter', text: 'github.com/maryamadeeba/muskurahatt-app-flutter' },
      { label: 'Live site', href: 'https://muskurahatt.rf.gd/h1', text: 'muskurahatt.rf.gd' },
    ],
    gallery: [
      { src: 'assets/gallery/ecommerce-app-1.webp', alt: 'The shop sidebar with a product search, a price filter and category counts.' },
      { src: 'assets/gallery/ecommerce-app-2.webp', alt: 'A Mini Chocolate Bouquet product page with price, description and add-to-cart.' },
      { src: 'assets/gallery/ecommerce-app-3.webp', alt: 'The store home page hero reading gift baskets for all occasions.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
  },
  {
    id: 'planner-studio',
    title: 'Planner Studio',
    tagline: 'Making planners and calendars for a digital products shop, locally.',
    problem: 'A local planner and calendar generator built for my digital products shop.',
    whatIBuilt: [],
    results: [],
    stack: [],
    connectsTo: [],
    status: 'shipped',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/planner-studio', text: 'github.com/maryamadeeba/planner-studio' }],
    gallery: [
      { src: 'assets/gallery/planner-studio-1.webp', alt: 'Maryam\'s Planner Studio: choosing a template style (Sky Classic or Blush Bloom) for a new planner.' },
      { src: 'assets/gallery/planner-studio-2.webp', alt: 'The template library with a "new planner from template" dialog naming the project.' },
      { src: 'assets/gallery/planner-studio-3.webp', alt: 'An exported year-at-a-glance PDF planner page with colour-coded month tabs.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
  },
  {
    id: 'coreaugment-website',
    title: 'CoreAugment corporate website',
    tagline: "A client needed a corporate website; I built and deployed it.",
    problem:
      "Built and deployed the corporate website for my employer's client while working as a digital marketing analyst.",
    whatIBuilt: [],
    results: [],
    stack: ['WordPress'],
    connectsTo: [],
    status: 'shipped',
    links: [{ label: 'Live site', href: 'https://www.coreaugment.com', text: 'coreaugment.com' }],
    gallery: [
      { src: 'assets/gallery/coreaugment-website-1.webp', alt: 'The CoreAugment home page hero: build the workforce behind your growth, with a team photo.' },
      { src: 'assets/gallery/coreaugment-website-2.webp', alt: 'The CoreAugment footer with navigation columns and a closing call to action.' },
      { src: 'assets/gallery/coreaugment-website-3.webp', alt: 'The book-a-discovery-call form with industry, roles, headcount and document-upload fields.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
  },
  {
    id: 'netflix-phishing-demo',
    title: 'Netflix phishing awareness demo',
    tagline: 'How convincing can a fake login page be? A safe demo of why you check the URL.',
    problem:
      'People reuse passwords and trust familiar-looking login pages, so a lookalike page can quietly capture their credentials.',
    role: 'Course project, built for a phishing-awareness campaign',
    whatIBuilt: [
      'A Flask web app that serves a Netflix-style sign-in page built only to teach, never to deceive a real victim.',
      'On submit it captures the typed email and password, logs them to the server console, and redirects back, showing exactly what a real phishing page does.',
      'Used in an awareness campaign to show people why they should check the URL before signing in.',
      'Packaged to deploy (gunicorn + Procfile) so it can be shown in an awareness session.',
    ],
    results: [],
    limits: [
      'Built for security awareness and teaching, not for use against anyone.',
      'A deliberately simple clone; it has no account system and stores nothing.',
    ],
    stack: ['Python', 'Flask', 'flask-cors', 'gunicorn', 'HTML', 'CSS'],
    connectsTo: ['Information Security', 'Cybersecurity'],
    status: 'course project',
    links: [{ label: 'GitHub', href: 'https://github.com/maryamadeeba/phishing-demo', text: 'github.com/maryamadeeba/phishing-demo' }],
    gallery: [
      { src: 'assets/gallery/netflix-phishing-demo-1.webp', alt: 'The demo Netflix-style sign-in page with email and password fields.' },
      { src: 'assets/gallery/netflix-phishing-demo-2.webp', alt: 'The lure email: an Immediate Action Required message with a verify-your-account link.' },
    ],
    featured: false,
    category: 'Full-stack & Apps',
  },
  {
    id: 'oracle-sales-sql',
    title: 'Sales data analysis in Oracle SQL',
    tagline: 'What does the sales data say? Asked in SQL.',
    problem: 'Exploratory analysis of sales data using SQL in Oracle.',
    whatIBuilt: [],
    results: [],
    stack: ['Oracle SQL'],
    connectsTo: ['Database Systems'],
    status: 'shipped',
    links: [],
    featured: false,
    category: 'ML & Data',
  },
];

/** @type {ResearchItem[]} */
export const RESEARCH = [
  {
    id: 'gift-homogenization',
    title: 'Gift Design Homogenization: a research pilot',
    kind: 'pilot',
    year: '2026',
    course: 'Machine Learning',
    extraCourses: ['Linear Algebra', 'Data Science', 'Digital Image Processing', 'Probability & Statistics'],
    projectId: 'gift-homogenization',
    summary:
      'Niche handmade products get buried in visual search, and AI image models may flatten creative variety.',
    question: '[Research question]',
    method: [
      '30 of my own handmade gift designs vs 30 Stable Diffusion XL images per prompt condition.',
      'Diversity = Vendi score of CLIP embeddings.',
      'Significance from permutation tests.',
      'Backgrounds removed with rembg to control for photography.',
    ],
    correction: {
      title: 'Plot twist: the metric was measuring photography',
      text: 'On raw photos the AI looked 15% less diverse, but the gap vanished after background removal. The metric had measured photography, not design.',
    },
    resultsTable: {
      caption:
        'Diversity of Stable Diffusion XL images compared with my 30 designs, backgrounds removed (Vendi score of CLIP embeddings).',
      columns: ['Prompt condition', 'Diversity vs my designs', 'p-value'],
      rows: [
        ['Detailed brief', 'No difference', '0.76'],
        ['Category only', '18% less', '0.01'],
        ['Shared goal, no client context', '31% less', '0.001'],
      ],
    },
    image: GIFT_SAMPLES,
    takeaway:
      "The model's variety tracked the information in its prompt. Context about the person creates variety.",
    limits: ['[Limits]'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/maryamadeeba/gift-design-homogenization',
        text: 'github.com/maryamadeeba/gift-design-homogenization',
      },
    ],
  },
  {
    id: 'gift-experiment-75',
    title: 'Gift-Experiment-75: human guidance vs generic AI gift images',
    kind: 'study',
    year: '2026',
    course: 'Machine Learning',
    extraCourses: ['Data Science', 'Digital Image Processing', 'Probability & Statistics', 'Linear Algebra'],
    projectId: 'gift-experiment-75',
    summary:
      'Small gift businesses that use AI images get generic results. This study measures that on 75 real gift photos and tests how much a person guiding the prompt helps.',
    question: 'Can human guidance make AI gift images both faithful and diverse?',
    method: [
      '75 real gift photos from small Pakistani gifting businesses.',
      'SDXL drew every gift with four prompts (Customer, Generic, Human-guided, Iterative), same settings and seed: 300 images.',
      'Fidelity = CLIP similarity to the real gift; diversity = Vendi Score; plus colourfulness, Florence-2 item checks and a real-vs-AI classifier.',
      'Wilcoxon, McNemar and permutation tests with Holm correction; hypotheses written down before any result was seen.',
    ],
    correction: {
      title: 'Plot twist: the variety comes from the person',
      text: 'With the prompt held fixed, five SDXL images behave like only about 1.5 different pictures (within-prompt Vendi 1.49–1.71), and detailed prompts do not raise that number.',
    },
    figures: GE75_FIGURES,
    image: GIFT_SAMPLES,
    takeaway:
      'Human guidance made AI gift images both more accurate and more varied. There was no trade-off, and one round of feedback added nothing measurable.',
    limits: [
      '75 gifts from one country and one product category; results may differ elsewhere.',
      "One image model (SDXL base 1.0) and one embedding model (CLIP ViT-B/32); CLIP's space does not see everything a person sees.",
      'Human-guided prompts were written from the real photos, so they carry information a customer would not have.',
      'The Iterative checklist was scored by eye, not by a panel of raters.',
      'Only 20 gifts have extra seeds, so the within-prompt results rest on a smaller sample.',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/maryamadeeba/Gift-Experiment-75',
        text: 'github.com/maryamadeeba/Gift-Experiment-75',
      },
    ],
  },
];

/** Grades appear only where they were given. */
export const COURSE_GROUPS = [
  {
    theme: 'Math foundations',
    courses: [
      { name: 'Linear Algebra', grade: 'A' },
      { name: 'Calculus & Analytical Geometry' },
      { name: 'Multivariable Calculus' },
      { name: 'Probability & Statistics' },
    ],
  },
  {
    theme: 'Algorithms & theory',
    courses: [
      { name: 'Design & Analysis of Algorithms', grade: 'A' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Graph Theory' },
    ],
  },
  {
    theme: 'AI & data',
    courses: [
      { name: 'Artificial Intelligence' },
      { name: 'Machine Learning' },
      { name: 'Data Science' },
      { name: 'Digital Image Processing' },
    ],
  },
  {
    theme: 'Systems & software',
    courses: [
      { name: 'Programming Fundamentals', grade: 'A' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Systems' },
      { name: 'Software Engineering' },
      { name: 'Mobile App Development' },
      { name: 'Parallel & Distributed Computing' },
      { name: 'Digital Logic Design' },
    ],
  },
  {
    theme: 'Security',
    courses: [{ name: 'Information Security', grade: 'A' }, { name: 'Cybersecurity' }],
  },
];

export const EXPERIENCE = [
  {
    role: 'Digital Marketing Analyst',
    org: 'Utilis BPO',
    when: '14 months',
    summary:
      'Social media strategy and Klaviyo email marketing for five brands across the UAE, Africa and the US.',
    tags: ['5 brands', 'Klaviyo'],
  },
  {
    role: 'Data Science Intern',
    org: "Developer's Hub Corporation",
    when: '',
    summary: 'Completed eight machine learning projects.',
    tags: ['8 ML projects', 'data science'],
  },
  {
    role: 'Founder',
    org: 'Gifts by Muskurahatt',
    when: 'recently restarted',
    summary: 'Founded, ran and recently restarted a handcrafted gifting brand.',
    tags: ['handmade', 'founder'],
  },
];
