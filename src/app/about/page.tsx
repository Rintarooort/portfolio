import Image from "next/image";

export const metadata = {
  title: "About | Rintaro Toyama",
  description: "自己紹介・経歴・スキルセット",
};

const skillGroups = [
  {
    title: "Backend",
    badgeClass: "bg-emerald-100 text-emerald-700",
    barClass: "bg-gradient-to-r from-emerald-500 to-emerald-400",
    skills: [
      { name: "Python", level: 4, note: "4年ほど継続して使用" },
      { name: "FastAPI", level: 3, note: "約1年、API実装経験あり" },
      { name: "Django", level: 2, note: "基本的な実装・運用が可能" },
      { name: "MySQL", level: 3, note: "クエリ効率まで考えて設計できる" },
    ],
  },
  {
    title: "Frontend",
    badgeClass: "bg-cyan-100 text-cyan-700",
    barClass: "bg-gradient-to-r from-cyan-500 to-sky-400",
    skills: [
      { name: "TypeScript", level: 1, note: "簡単なコードが少し分かる" },
      { name: "React", level: 1, note: "基本的な仕組みを少し理解" },
    ],
  },
  {
    title: "AI / ML",
    badgeClass: "bg-indigo-100 text-indigo-700",
    barClass: "bg-gradient-to-r from-indigo-500 to-violet-400",
    skills: [
      { name: "LLM", level: 3, note: "プロンプト設計・活用経験あり" },
      { name: "機械学習", level: 2, note: "基礎実装・評価・チューニング" },
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-16">
        <p className="text-indigo-600 font-medium mb-2 animate-fade-in-up">
          About Me
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 animate-fade-in-up delay-100">
          Rintaro Toyama
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl animate-fade-in-up delay-200">
          京都大学でコンピュータサイエンスを学び、
          AI・機械学習とWebアプリケーション開発に取り組んでいます。
        </p>
      </div>

      {/* Introduction Card */}
      <section className="mb-20">
        <div className="card p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-10 items-center">
            <div className="md:col-span-1 flex justify-center">
              <div className="w-40 h-40 rounded-2xl overflow-hidden relative">
                <Image
                  src="/images/profile/A0D255CC-1874-4115-A766-E58C9EF9E40F_1_105_c.jpeg"
                  alt="Rintaro Toyama"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                AI x Web でプロダクトを作る
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                製造業DX企業にてAI受託開発に従事。数千万円規模の需要予測AIプロジェクトでバックエンドエンジニアとして、
                AI-OCRシステムではTechPM/BizPMとして要件定義から運用まで一貫して担当してきました。
                特定業界向け生成AI-OCRのDX提案では、業務フロー確認、実ファイルベースでの項目マッピング、
                成功状態とスコープのすり合わせを含む要件定義を進めています。
              </p>
              <p className="text-gray-600 leading-relaxed">
                ハッカソンでは複数回の入賞経験があり、限られた時間の中で
                アイデアを形にする力を磨いてきました。
                大学院では伊藤孝行研究室にて、マルチエージェントシステム・自動交渉の研究に取り組みます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-20">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            自己評価ベースのスキルレベルです。
          </p>
          <p className="text-xs text-gray-400">
            Lv.1 基礎理解 / Lv.3 実装可能 / Lv.5 専門性高
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {group.title}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${group.badgeClass}`}
                >
                  Self Rating
                </span>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{skill.name}</p>
                        <p className="text-xs text-gray-400">{skill.note}</p>
                      </div>
                      <span className="text-sm font-semibold text-gray-500 whitespace-nowrap">
                        Lv.{skill.level} / 5
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${group.barClass}`}
                        style={{ width: `${skill.level * 20}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="mb-20">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Experience
          </h2>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="space-y-4">
          {[
            {
              period: "2026.4 -",
              title: "京都大学大学院 情報学研究科",
              company: "社会情報学専攻 伊藤孝行研究室",
              description: "マルチエージェントシステム、自動交渉の研究",
            },
            {
              period: "2024.12 - Present",
              title: "AI開発エンジニア / PM",
              company: "製造業DX企業 インターン",
              description: "需要予測AI（Backend）、AI-OCRシステム（TechPM/BizPM）に加え、特定業界向け生成AI-OCRのDX提案も担当。業務フロー確認、実ファイルベースでの項目マッピング、成功状態・スコープ定義を推進。",
            },
            {
              period: "2024 - 2025",
              title: "ハッカソン入賞",
              company: "複数イベント",
              description: "Engineer Guild Hackathon 決勝3位・サイバーエージェント賞、JPHACKS イノベーター賞・オーディエンス票3位",
            },
            {
              period: "2022.4 - 2026.3",
              title: "京都大学 工学部",
              company: "情報学科",
              description: "コンピュータサイエンス全般を学習。CPU設計、AI、信号処理など幅広く履修。",
            },
          ].map((exp, index) => (
            <div key={index} className="card p-6 flex gap-6">
              <div className="hidden sm:flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-indigo-500" />
                {index < 3 && <div className="w-px flex-1 bg-gray-200 mt-2" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-400 mb-1">{exp.period}</p>
                <h3 className="text-lg font-semibold text-gray-900">{exp.title}</h3>
                <p className="text-indigo-600 text-sm mb-2">{exp.company}</p>
                <p className="text-gray-500">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Personality Section - 人となり */}
      <section className="mb-20">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            人となり
          </h2>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="space-y-6">
          {/* 海外研修 */}
          <div className="card p-6 md:p-8">
            <div className="grid md:grid-cols-4 gap-6 items-center">
              <div className="md:col-span-1">
                <div className="w-full h-32 relative rounded-xl overflow-hidden">
                  <Image
                    src="/images/Hobbies/Seminar/seminar-blur.jpeg"
                    alt="海外研修"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  海外研修・国際交流
                </h3>
                <p className="text-gray-600 leading-relaxed mb-3">
                  ILASセミナー「変容する東南アジア」に参加し、タイ・カセサート大学での2週間プログラムを経験。
                  異文化理解と国際的な視野を広げました。
                </p>
                <p className="text-gray-600 leading-relaxed">
                  また、インドネシア・タイなどからの留学生約20人を京都で引率するガイドを3回担当。
                  コース作成、店の予約、金銭面の調整など、リーダーとして取りまとめを行いました。
                  言語の壁を越えて英語でコミュニケーションを取り、異なるバックグラウンドを持つ学生たちをまとめる経験を積みました。
                </p>
              </div>
            </div>
          </div>

          {/* サークル活動 */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* 京大カレー部 */}
            <div className="card p-6 group overflow-hidden">
              <div className="w-full h-40 relative mb-4 rounded-xl overflow-hidden">
                <Image
                  src="/images/Hobbies/Curry/curry-club-blur.jpeg"
                  alt="京大カレー部"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                京大カレー部
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm mb-3">
                NF（学園祭）で4日間6000食を提供する、京都大学で最も売り上げるサークル。
                既存のカレーとの差別化、お客さんを満足させるレシピ開発について議論を重ねてきました。
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                  NF 4日間6000食
                </span>
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                  テレビ出演
                </span>
                <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                  メニュー開発
                </span>
              </div>
            </div>

            {/* 持久走同好会かもかも */}
            <div className="card p-6 group overflow-hidden">
              <div className="w-full h-40 relative mb-4 rounded-xl overflow-hidden">
                <Image
                  src="/images/Hobbies/Running/kamokamo-blur.jpeg"
                  alt="持久走同好会かもかも"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                持久走同好会かもかも
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm mb-3">
                地道な練習を重ね、ハーフ/フルマラソン完走多数。
                奈良マラソン、京都マラソン、沖縄マラソン、木津川マラソンなどに参加。
                2026年4月には富士五湖ウルトラマラソンで100km完走を目指して計画的に練習中。
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                  フルマラソン完走
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                  100km挑戦予定
                </span>
                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                  継続的な練習
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="mb-20">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
            Values
          </h2>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-100 flex items-center justify-center mb-4">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              形にする力
            </h3>
            <p className="text-gray-500 text-sm">
              ハッカソンで鍛えた、アイデアを短期間でプロダクトとして形にする力。
            </p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              リーダーシップ
            </h3>
            <p className="text-gray-500 text-sm">
              留学生ガイドやPM経験を通じて培った、多様なメンバーをまとめる力。
            </p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 mx-auto rounded-xl bg-amber-100 flex items-center justify-center mb-4">
              <span className="text-2xl">🏃</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              継続する力
            </h3>
            <p className="text-gray-500 text-sm">
              100km完走を目指す練習のように、目標に向かって地道に継続する力。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
