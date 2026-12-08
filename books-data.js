const SHELVES_DATA = [
  {
    id: "shelf-works",
    code: "SHELF 01 / INTERACTIVE ARCHIVES",
    name: "Works — 制作タイトル書架",
    description: "ゲームデザイン・アルゴリズム・手触りにこだわって制作したオリジナル作品群"
  },
  {
    id: "shelf-tech",
    code: "SHELF 02 / DEVELOPER MONOGRAPHS",
    name: "Profile & Tech — 人物・技術書架",
    description: "ゲームプログラマーとしてのバックグラウンド、使用技術、設計思想"
  },
  {
    id: "shelf-lounge",
    code: "SHELF 03 / LOUNGE & COMMUNICATIONS",
    name: "Journal & Links — 読み物・連絡窓口",
    description: "開発ブログ（準備中）およびSNS・外部リンク案内"
  }
];

const BOOKS_DATA = [
  // ===== SHELF 01: WORKS =====
  {
    id: "cubemaze",
    shelfId: "shelf-works",
    category: "works",
    code: "W-01",
    spineTitle: "CubeMaze",
    title: "CubeMaze",
    subtitle: "空間認識とルート構築を楽しむ立体迷路ゲーム",
    badge: "GAME",
    height: 242,
    width: 56,
    spineBg: "#2B3A4A",
    spineText: "#F6F4EF",
    images: [
      { label: "TITLE", src: "cubemaze-title.png" },
      { label: "GAMEPLAY", src: "cubemaze-gameplay.png" }
    ],
    tags: ["Game Programming", "3D / Spatial Logic", "Level Design"],
    sections: [
      {
        heading: "OVERVIEW / 作品概要",
        body: "立体構造の迷路を攻略するパズル・アクションゲームです。視点や空間のつながりを直感的に把握しながらゴールを目指します。"
      },
      {
        heading: "ENGINEERING HIGHLIGHTS / 技術的こだわり",
        list: [
          "プレイヤーが迷いすぎず、かつ達成感を得られるグリッド・パス探索設計",
          "カメラワークと入力レスポンスのチューニングによる快適な操作感",
          "タイトル画面からゲームプレイへシームレスにつながる画面遷移演出"
        ]
      }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/TsukasaUrakawa", primary: true }
    ]
  },
  {
    id: "bubblepop",
    shelfId: "shelf-works",
    category: "works",
    code: "W-02",
    spineTitle: "BubblePop",
    title: "BubblePop",
    subtitle: "連鎖と爽快感を追求したインタラクティブ・ポップゲーム",
    badge: "GAME",
    height: 224,
    width: 50,
    spineBg: "#D8E2DC",
    spineText: "#1D1D1B",
    images: [
      { label: "FEATURE", src: "bubblepop-feature.png" }
    ],
    tags: ["Game Feel / Juice", "Collision & Physics", "UI Animation"],
    sections: [
      {
        heading: "OVERVIEW / 作品概要",
        body: "泡が弾ける心地よさ（ゲームフィール）をテーマに制作したカジュアルゲーム。短時間でもつい何度もプレイしたくなるテンポ感を重視しました。"
      },
      {
        heading: "ENGINEERING HIGHLIGHTS / 技術的こだわり",
        list: [
          "ヒットストップ・パーティクル・拡大縮小イージングを組み合わせた『気持ちいい手触り』の実装",
          "オブジェクトの生成・破棄を効率化した軽量なループ処理",
          "視認性の高いカラーコントラストと直感的なルール設計"
        ]
      }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/TsukasaUrakawa", primary: true }
    ]
  },
  {
    id: "shelf-care",
    shelfId: "shelf-works",
    category: "works",
    code: "W-03",
    spineTitle: "Shelf Care",
    title: "Shelf Care",
    subtitle: "棚を美しく整える心地よさを体験する整理パズル",
    badge: "GAME",
    height: 234,
    width: 54,
    spineBg: "#C87D55",
    spineText: "#FFFFFF",
    images: [
      { label: "GAMEPLAY", src: "shelf-care-gameplay.png" }
    ],
    tags: ["Puzzle Mechanics", "Drag & Drop UX", "State Management"],
    sections: [
      {
        heading: "OVERVIEW / 作品概要",
        body: "散らかった棚のアイテムをルールや美意識に沿って整頓していくゲーム。本ポートフォリオの『図書館』コンセプトの着想元にもなった作品です。"
      },
      {
        heading: "ENGINEERING HIGHLIGHTS / 技術的こだわり",
        list: [
          "ドラッグ＆ドロップ時の吸着（スナップ）判定とスムーズな補間アニメーション",
          "配置状態を判定するクリーンなデータ構造とクリア条件ロジック",
          "落ち着いた空気感の中で集中して遊べるUI/UX設計"
        ]
      }
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/TsukasaUrakawa", primary: true }
    ]
  },

  // ===== SHELF 02: PROFILE & TECH =====
  {
    id: "profile",
    shelfId: "shelf-tech",
    category: "tech",
    code: "P-01",
    spineTitle: "PROFILE — 自己紹介",
    title: "About Tsukasa Urakawa",
    subtitle: "ゲームプログラマー / インタラクティブクリエイター",
    badge: "BIO",
    height: 236,
    width: 52,
    spineBg: "#FFFFFF",
    spineText: "#1D1D1B",
    images: [],
    tags: ["Game Programmer", "Interactive Design", "Creative Coding"],
    sections: [
      {
        heading: "INTRODUCTION / 自己紹介",
        body: "はじめまして、Tsukasa Urakawa です。プレイヤーが画面に触れた瞬間の『心地よい手触り』と、それを支える『堅牢で拡張しやすいプログラム設計』の両立を目指してゲーム制作に取り組んでいます。"
      },
      {
        heading: "CORE VALUES / ものづくりで大切にしていること",
        list: [
          "1フレームのレスポンスやアニメーションの緩急など、細部の体験品質にこだわること",
          "仕様変更や機能追加に強い、見通しの良いコード構造を設計すること",
          "遊び心のあるアイデアをプロトタイプとして素早く形にし、検証を重ねること"
        ]
      }
    ],
    links: [
      { label: "GitHub Profile", url: "https://github.com/TsukasaUrakawa", primary: true }
    ]
  },
  {
    id: "tech-stack",
    shelfId: "shelf-tech",
    category: "tech",
    code: "P-02",
    spineTitle: "TECH STACK — 技術一覧",
    title: "Technical Skills & Tools",
    subtitle: "開発に使用している言語・エンジン・ツール一覧",
    badge: "SKILL",
    height: 244,
    width: 60,
    spineBg: "#3D403D",
    spineText: "#F6F4EF",
    images: [],
    tags: ["C# / C++", "Unity", "HTML5 / JS / CSS", "Git / GitHub"],
    sections: [
      {
        heading: "LANGUAGES & ENGINES / 言語・ゲームエンジン",
        list: [
          "ゲーム開発：Unity (C#) / C++ / Webブラウザゲーム (JavaScript / HTML5 Canvas)",
          "フロントエンド：HTML5 / CSS3 / Vanilla JavaScript（軽量・高速なUI実装）",
          "バージョン管理・CI：Git / GitHub / GitHub Pages"
        ]
      },
      {
        heading: "SPECIALTIES / 実装領域",
        list: [
          "ゲームループ設計、ステートマシン（状態遷移）管理、イベント駆動設計",
          "2D/3D空間の移動・衝突判定、カメラ制御、イージング・パーティクル演出",
          "UIアニメーションおよびデバッグ用ツール・パラメータ調整機能の構築"
        ]
      }
    ],
    links: []
  },
  {
    id: "architecture",
    shelfId: "shelf-tech",
    category: "tech",
    code: "P-03",
    spineTitle: "GAME ARCHITECTURE",
    title: "Design & Engineering Philosophy",
    subtitle: "ゲームプログラミングにおける設計アプローチ",
    badge: "NOTE",
    height: 218,
    width: 46,
    spineBg: "#E6DFD3",
    spineText: "#1D1D1B",
    images: [],
    tags: ["Architecture", "Game Feel", "Debugging"],
    sections: [
      {
        heading: "WHY THIS LIBRARY? / このポートフォリオの設計意図",
        body: "ゲームプログラマーのポートフォリオとして、単なる静的ページではなく『状態管理・UIアニメーション・デバッグビュー』自体が技術デモになるよう設計しています。"
      },
      {
        heading: "DESIGN PRINCIPLES / 設計の3原則",
        list: [
          "データとロジックの分離：蔵書データ（books-data.js）を追加するだけで棚が自動構築される拡張性",
          "デバッグの可視化：ヘッダーの『VIEW: LOUNGE』ボタンから設計図モードへ即座に切り替え可能",
          "直感的なナビゲーション：マウス・タッチ・キーボード（矢印キー / ESC）すべてで快適に操作可能"
        ]
      }
    ],
    links: []
  },

  // ===== SHELF 03: LOUNGE & LINKS =====
  {
    id: "dev-blog",
    shelfId: "shelf-lounge",
    category: "lounge",
    code: "L-01",
    spineTitle: "DEV BLOG [準備中]",
    title: "Dev Journal (Coming Soon)",
    subtitle: "現在執筆・構築中の技術ブログ（近日公開予定）",
    badge: "WIP",
    height: 222,
    width: 48,
    spineBg: "#EDEAE2",
    spineText: "#6E6A61",
    images: [],
    tags: ["Coming Soon", "Tech Blog", "DevLog"],
    sections: [
      {
        heading: "PUBLICATION NOTICE / 刊行予定のお知らせ",
        body: "現在、ゲーム開発の技術メモ・アルゴリズム解説・制作の裏話をまとめた開発ブログを準備中です。公開され次第、この本棚から直接アクセスできるようになります。"
      },
      {
        heading: "PLANNED TOPICS / 執筆予定テーマ",
        list: [
          "気持ちいいゲームフィールを作るための数学とイージング実装",
          "個人開発ゲームの設計とリファクタリング実録",
          "新しいゲームプロトタイプの開発ログ"
        ]
      }
    ],
    links: []
  },
  {
    id: "social-links",
    shelfId: "shelf-lounge",
    category: "lounge",
    code: "L-02",
    spineTitle: "X & CONTACT — 窓口",
    title: "Social Links & Information",
    subtitle: "X (Twitter)・GitHub・最新情報のご案内",
    badge: "LINK",
    height: 230,
    width: 52,
    spineBg: "#1D1D1B",
    spineText: "#FFFFFF",
    images: [],
    tags: ["X (Twitter)", "GitHub", "Contact"],
    sections: [
      {
        heading: "RECEPTION DESK / 司書インフォメーション",
        body: "制作中のゲームの進捗や日々の開発ログは X (旧Twitter) にて発信しています。作品のご感想やご連絡などもお気軽にお寄せください。"
      },
      {
        heading: "OFFICIAL LINKS / 外部リンク",
        list: [
          "X (Twitter)：日々の開発進捗・プロトタイプ動画などを投稿予定（※URLを設定してください）",
          "GitHub：公開中のソースコード・ポートフォリオリポジトリ"
        ]
      }
    ],
    links: [
      { label: "X (Twitter) を開く", url: "https://x.com/", primary: true },
      { label: "GitHub (@TsukasaUrakawa)", url: "https://github.com/TsukasaUrakawa", primary: false }
    ]
  }
];
