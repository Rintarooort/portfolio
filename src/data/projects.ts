export type ProjectCategory =
  | "work"
  | "hackathon"
  | "thesis"
  | "university";

export type Project = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: ProjectCategory;
  featured: boolean;
  image?: string;
  imageFit?: "cover" | "contain";
  detailImages?: string[];
  detailVideos?: string[];
  overview: string;
  background?: string;
  role?: { area: string; detail: string }[];
  techStack: { category: string; items: string[] }[];
  features?: string[];
  challenges?: string[];
  outcome?: string[];
  links?: { label: string; url: string }[];
};

export const projects: Project[] = [
  // === WORK ===
  {
    slug: "ai-demand-forecast",
    title: "AI需要予測 x BIツール",
    description:
      "数千万円規模の在庫管理システム。機械学習による需要予測とBIダッシュボードで在庫最適化を実現",
    date: "2024-12",
    tags: ["Python", "FastAPI", "MySQL", "scikit-learn", "pandas"],
    category: "work",
    featured: true,
    overview:
      "製造業をドメインとするDX企業にて、機械学習を活用した需要予測モデルとBIダッシュボードを開発。顧客からの複数のインプットデータを紐づけ・統合する設計・実装を担当し、在庫の最適化を支援するシステムを構築しました。",
    background:
      "小売業や製造業において、需要予測は在庫管理の要。過剰在庫によるコスト増加や、欠品による機会損失を防ぐため、精度の高い予測と可視化が求められていました。",
    role: [
      {
        area: "バックエンドエンジニア",
        detail: "FastAPI x MySQL x Python でのAPI設計・実装",
      },
      {
        area: "データ統合",
        detail: "顧客からの複数インプットデータの紐づけ・つなぎ合わせる設計",
      },
      {
        area: "モデル開発",
        detail: "需要予測モデルの設計・実装・チューニング",
      },
      { area: "可視化", detail: "BIツールとの連携・ダッシュボード開発" },
    ],
    techStack: [
      { category: "Backend", items: ["FastAPI", "Python"] },
      { category: "Database", items: ["MySQL"] },
      { category: "ML", items: ["scikit-learn", "pandas", "NumPy"] },
      { category: "可視化", items: ["BIツール連携"] },
    ],
    features: [
      "複数データソースの統合・紐づけ",
      "機械学習による需要予測",
      "リアルタイムダッシュボード",
      "在庫最適化レコメンド",
    ],
    outcome: [
      "数千万円規模のプロジェクトを担当",
      "予測精度の向上により在庫最適化を実現",
      "データに基づく意思決定を支援",
    ],
  },
  {
    slug: "ai-ocr",
    title: "帳票自動読み取りAI-OCR",
    description:
      "AI-OCRシステムの要件定義から運用まで一貫して担当。TechPM/BizPMとして顧客折衝に加え、特定業界向け生成AI-OCRのDX提案も推進",
    date: "2024-06",
    tags: ["Django", "Python", "JavaScript", "HTML", "CSS", "OCR"],
    category: "work",
    featured: true,
    overview:
      "紙帳票やPDFからのデータ抽出を自動化するAI-OCRシステムを開発。TechPM・BizPMとして、顧客とのクライアントワーク、要件定義、工数見積、設計、実装、保守、運用まで担当してきました。加えて、特定業界向けには生成AI-OCRによるDX提案も担当し、業務フロー確認や実ファイルベースでの項目マッピング、成功状態とスコープの定義を進めています。",
    background:
      "多くの企業では、紙の帳票やPDFからデータを手動で入力・確認する作業が残っています。特定業界の現場では、複数種類の実ファイルをまたいだ手打ち・確認作業に多くの時間がかかっており、業務効率化が大きな課題になっていました。",
    role: [
      {
        area: "BizPM / 提案",
        detail: "特定業界向け生成AI-OCRのDX提案、業務フロー確認、実ファイルベースでの項目マッピング、成功状態とスコープのすり合わせ",
      },
      {
        area: "TechPM",
        detail: "顧客折衝、要件定義、工数見積もり、進捗管理",
      },
      { area: "設計", detail: "アーキテクチャ設計・システム設計" },
      { area: "実装", detail: "Django x JavaScript でのフルスタック開発" },
      { area: "運用", detail: "保守・運用・改善提案" },
    ],
    techStack: [
      { category: "Backend", items: ["Django", "Python"] },
      { category: "Frontend", items: ["JavaScript", "HTML", "CSS"] },
      { category: "OCR", items: ["OCRエンジン", "画像前処理"] },
      { category: "画像処理", items: ["OpenCV"] },
    ],
    features: [
      "自動レイアウト解析",
      "高精度OCR",
      "入力支援UI",
      "エラーチェック・補正機能",
    ],
    challenges: [
      "多様な帳票フォーマットへの対応",
      "OCR精度の向上",
      "顧客要件の変更への柔軟な対応",
      "成功状態とスコープをクライアントと丁寧にすり合わせること",
    ],
    outcome: [
      "要件定義から運用まで一貫してPMを担当",
      "特定業界向け生成AI-OCRのDX提案を推進",
      "入力・確認作業の短縮に向けた成功状態とスコープ定義を推進中",
    ],
  },

  // === HACKATHON ===
  {
    slug: "engineer-guild-hackathon",
    title: "硬貨自動出力ハードウェア",
    description:
      "第一回Engineer Guild Hackathon 決勝3位・サイバーエージェント賞受賞。インバウンド外国人の会計支援",
    date: "2024-11",
    tags: ["Python", "Arduino", "ハードウェア", "3Dプリンタ"],
    category: "hackathon",
    featured: true,
    image: "/images/projects/EnginnerGuildHackathon/DSC02437.jpeg",
    detailImages: [
      "/images/projects/EnginnerGuildHackathon/DSC02378.jpeg",
      "/images/projects/EnginnerGuildHackathon/DSC02425.jpeg",
    ],
    overview:
      "第一回Engineer Guild Hackathonにて、インバウンド外国人への会計支援のための硬貨自動出力ハードウェアを開発。決勝に進出し3位入賞、サイバーエージェント賞も受賞しました。",
    background:
      "キャッシュレス化が進む中でも、日本では現金が必要な場面が多くあります。特にインバウンドの外国人観光客にとって、日本の硬貨を使いこなすのは難しい課題。必要な金額を入力すると、最適な硬貨の組み合わせを自動で出力するシステムを開発しました。",
    role: [
      { area: "ハードウェア", detail: "機構設計、3Dプリンタでの筐体製作" },
      { area: "制御", detail: "Arduinoによるモーター制御" },
      { area: "ソフトウェア", detail: "Pythonで硬貨選択アルゴリズムを実装" },
    ],
    techStack: [
      { category: "言語", items: ["Python"] },
      { category: "マイコン", items: ["Arduino"] },
      { category: "機構", items: ["サーボモーター", "3Dプリンタ製パーツ"] },
      { category: "設計", items: ["CAD", "機構設計"] },
    ],
    features: [
      "金額入力による自動硬貨選択",
      "最適な硬貨の組み合わせ計算",
      "物理的な硬貨出力機構",
    ],
    outcome: [
      "第一回Engineer Guild Hackathon 決勝3位入賞",
      "サイバーエージェント賞受賞",
    ],
  },
  {
    slug: "ai-agent-hackathon",
    title: "Travel.Hub",
    description:
      "グループ旅行の計画を支援する、チャット・マップ・生成AI一体型のWebアプリ",
    date: "2025-02",
    tags: ["Python", "Flask", "Gemini", "Google Maps API", "Socket.IO"],
    category: "hackathon",
    featured: false,
    image: "/images/projects/Travel/travel-hub.png",
    imageFit: "contain",
    overview:
      "AI Agent Hackathon with Google Cloud（Zenn主催）で開発した、グループ旅行の計画に特化したWebアプリです。グループチャット、Google Maps、生成AIを1画面に統合し、候補地の共有・投票・旅程生成までを一気通貫で支援しました。",
    background:
      "18〜25歳のグループ旅行のリーダー層を主なペルソナに設定し、旅行先の調査に複数アプリをまたぐ手間と、グループメンバー全員の意見を踏まえた行き先・ルート決定の難しさを課題として整理しました。",
    techStack: [
      { category: "Frontend", items: ["Bootstrap", "jQuery", "jQuery UI"] },
      { category: "Backend", items: ["Python", "Flask", "Cloud Functions"] },
      {
        category: "AI / Search",
        items: [
          "Gemini API in Vertex AI",
          "Google Search API",
        ],
      },
      {
        category: "Maps / Auth / Realtime",
        items: [
          "Google Maps API",
          "Places API",
          "Google OAuth 2.0",
          "Socket.IO",
        ],
      },
      { category: "Data / Infra", items: ["SQLAlchemy", "SQLite", "Render"] },
    ],
    features: [
      "グループチャット・マップ・生成AIの一体化UI",
      "@AI やテンプレ入力による旅行相談",
      "候補地の可視化と評価ボタンによる投票",
      "投票結果と条件を踏まえた旅程生成",
      "Socket.IO によるリアルタイムチャット",
    ],
    links: [
      {
        label: "Zenn記事",
        url: "https://zenn.dev/water3/articles/5b627d7424d7be",
      },
    ],
  },
  {
    slug: "jphacks",
    title: "飲食店マチアプ風投票アプリ Mogufinder",
    description:
      "JPHACKS 2024 にて約100チーム規模の予選を勝ち抜き、東京大学での決勝に進出。飲食店選びの合意形成を支援するマチアプ風投票アプリ",
    date: "2024-11",
    tags: ["React", "TypeScript", "Vite", "Python", "FastAPI"],
    category: "hackathon",
    featured: true,
    image: "/images/projects/JPHACKS/team-photo.jpeg",
    overview:
      "4人チームで、帰宅途中の学生や社会人がグループで食事先を決める場面に向けた「Mogufinder」を開発。私はPM、バックエンド、そして飲食店マチアプ風スワイプUIの初期構想を担当し、他メンバーがマネタイズ・ストーリー設計、デザイン改善、CI整備とAPI設計書整備を分担しました。",
    background:
      "当初は、一人で「いいね」「良くないね」を付けて飲食店をブックマークするマチアプ風UIを考えていましたが、既存プロダクトとの差別化が弱い課題がありました。チームでペルソナを策定し、帰宅途中の学生や社会人の合意形成支援という課題に絞り込むことで、グループ投票型の体験へと方向転換しました。",
    role: [
      {
        area: "PM",
        detail: "ペルソナ策定と、個人向け案からグループ投票への方向転換を主導",
      },
      { area: "バックエンド", detail: "Python / FastAPI でのAPI開発" },
      {
        area: "初期構想",
        detail: "飲食店マチアプ風スワイプUIの初期アイデアを立案",
      },
    ],
    techStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Vite"] },
      { category: "Backend", items: ["Python", "FastAPI"] },
      { category: "UI", items: ["スワイプUI"] },
    ],
    features: [
      "マッチアプ風スワイプ投票",
      "リアルタイム同期",
      "グループでの投票・合意形成支援",
      "飲食店レコメンド",
    ],
    challenges: [
      "既存に近い個人向け案から、差別化のある課題設定へ再定義すること",
      "帰宅途中の学生や社会人というペルソナに沿った体験へ落とし込むこと",
      "短期間でPM・バックエンド・デザイン・CI整備を並行して進めること",
    ],
    outcome: [
      "約100チーム規模の予選を勝ち上がり、東京大学での決勝に進出",
      "オーディエンス票得票数3位",
      "イノベーター賞受賞",
    ],
    links: [
      {
        label: "Mogufinder",
        url: "https://mogufinder-frontend-hoji7n3kqq-an.a.run.app/",
      },
    ],
  },

  // === THESIS ===
  {
    slug: "scml-agent",
    title: "サプライチェーン自動交渉エージェント",
    description:
      "Newsvendorモデルを拡張し、ANAC国際自動交渉大会SCMLリーグで既存最強エージェントを上回る成果",
    date: "2024-12",
    tags: ["Python", "マルチエージェント", "自動交渉", "機械学習"],
    category: "thesis",
    featured: true,
    image: "/images/projects/SCML/scml-architecture.png",
    imageFit: "contain",
    overview:
      "卒業論文として、サプライチェーン自動交渉のためのNewsvendorモデル拡張による学習エージェントを実装。Newsvendorモデルという単一在庫管理の古典的モデルを、マルチエージェント・同時交渉環境の行動指針へと拡張しました。",
    background:
      "ANAC（国際自動交渉大会）のSCMLリーグは、仮想的なサプライチェーン環境において複数のエージェントが自動で交渉を行い、利益の最大化を競う国際競技会です。既存のエージェントを超える戦略の開発に挑戦しました。",
    role: [
      {
        area: "研究",
        detail: "Newsvendorモデルのマルチエージェント環境への拡張",
      },
      { area: "実装", detail: "学習エージェントの設計・実装" },
      { area: "評価", detail: "既存エージェントとの比較実験" },
    ],
    techStack: [
      { category: "言語", items: ["Python"] },
      { category: "フレームワーク", items: ["SCML (NegMAS)"] },
      {
        category: "手法",
        items: [
          "Newsvendorモデル",
          "マルチエージェントシミュレーション",
          "強化学習",
        ],
      },
    ],
    features: [
      "Newsvendorモデルの拡張",
      "同時交渉戦略",
      "市場分析",
      "生産計画最適化",
    ],
    challenges: [
      "単一在庫管理モデルのマルチエージェント環境への適用",
      "同時交渉における意思決定",
      "不確実性下での最適戦略の学習",
    ],
    outcome: [
      "ANAC国際自動交渉大会 SCMLリーグに参加",
      "既存エージェントの中で最も強いエージェントよりも有意に強いスコアを達成",
      "伊藤孝行研究室での大学院研究へ継続",
    ],
  },

  // === UNIVERSITY ===
  {
    slug: "mario-agent",
    title: "遺伝的アルゴリズム マリオエージェント",
    description:
      "高難易度自動生成コースをクリアするマリオAIを遺伝的アルゴリズムで開発",
    date: "2023-06",
    tags: ["Java", "遺伝的アルゴリズム", "ゲームAI"],
    category: "university",
    featured: false,
    detailVideos: ["/images/projects/MarioAI/mario-ai-demo.mp4"],
    overview:
      "大学の実験科目にて、遺伝的アルゴリズム（GA）を用いて高難易度の自動生成コースをクリアするスーパーマリオAIエージェントを開発しました。",
    background:
      "ゲームAIは機械学習の重要な応用分野の一つ。特に遺伝的アルゴリズムは、複雑な行動パターンを進化させることができる手法として注目されています。",
    techStack: [
      { category: "言語", items: ["Java"] },
      { category: "アルゴリズム", items: ["遺伝的アルゴリズム"] },
    ],
    features: [
      "遺伝子設計（行動パターン）",
      "適応度評価（ステージ進行度）",
      "選択・交叉・突然変異",
      "高難易度コースへの適応",
    ],
    outcome: [
      "高難易度自動生成コースをクリアできるエージェントの開発に成功",
    ],
  },
  {
    slug: "karaoke-system",
    title: "音声認識カラオケシステム",
    description: "音声認識技術を活用したカラオケ採点システムを開発",
    date: "2023-07",
    tags: ["Python", "音声処理", "FFT"],
    category: "university",
    featured: false,
    overview:
      "大学の実験科目にて、音声認識・音声分析技術を活用したカラオケ採点システムを開発しました。",
    background:
      "音声信号処理は、音声認識や音楽情報処理の基盤となる重要な技術。FFTによる周波数解析やピッチ検出の実装を通じて、信号処理の基礎を学びました。",
    techStack: [
      { category: "言語", items: ["Python"] },
      { category: "音声処理", items: ["PyAudio", "NumPy"] },
      { category: "周波数解析", items: ["FFT"] },
    ],
    features: ["リアルタイム音声分析", "ピッチ検出", "採点・可視化"],
    outcome: [
      "音声信号処理の基礎を習得",
      "リアルタイム処理の実装手法を学習",
    ],
  },
  {
    slug: "pipeline-cpu",
    title: "5段パイプラインCPU",
    description: "FPGAボードを用いて5段パイプラインCPUを設計・実装",
    date: "2023-01",
    tags: ["Verilog", "FPGA", "CPU設計", "Vivado"],
    category: "university",
    featured: false,
    image: "/images/projects/CPU/CPU.png",
    imageFit: "contain",
    overview:
      "大学の実験科目にて、Verilog HDLを用いて5段パイプラインCPUを設計・実装し、FPGAボードで動作させました。",
    background:
      "コンピュータアーキテクチャの理解には、実際にCPUを設計・実装することが最も効果的。パイプライン処理やハザード処理など、現代のCPUに必須の技術を実装しました。",
    techStack: [
      { category: "HDL", items: ["Verilog"] },
      { category: "開発環境", items: ["Vivado"] },
      { category: "ターゲット", items: ["FPGAボード"] },
    ],
    features: [
      "5段パイプライン (IF→ID→EX→MEM→WB)",
      "ハザード検出 & フォワーディング",
      "静的分岐予測",
    ],
    challenges: [
      "データハザードの検出とフォワーディング",
      "制御ハザードの処理",
      "タイミング制約を満たす設計",
    ],
    outcome: [
      "コンピュータアーキテクチャの深い理解",
      "Verilog HDLの習得",
      "デジタル回路設計の実践経験",
    ],
  },
];

// Helper functions
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjects(): Project[] {
  return [...projects].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getAllProjects().filter((p) => p.category === category);
}

export const categoryConfig: {
  key: ProjectCategory;
  label: string;
  labelEn: string;
  icon: string;
}[] = [
  { key: "work", label: "実務経験", labelEn: "Work Experience", icon: "💼" },
  { key: "hackathon", label: "ハッカソン", labelEn: "Hackathon", icon: "🏆" },
  { key: "thesis", label: "卒業論文", labelEn: "Thesis", icon: "📝" },
  { key: "university", label: "大学実験", labelEn: "University", icon: "🎓" },
];
