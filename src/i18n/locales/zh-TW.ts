export const zhTW = {
  meta: {
    title: '黃轅資訊有限公司',
  },
  brand: {
    name: '黃轅資訊有限公司',
  },
  nav: {
    home: '首頁',
    services: '服務項目',
    contact: '聯絡我們',
    openMenu: '開啟選單',
    closeMenu: '關閉選單',
    menu: '選單',
    skipToContent: '跳到主要內容',
  },
  language: {
    label: '語言',
  },
  home: {
    hero: {
      title: '以專業技術，協助企業穩健前行',
      subtitle:
        '黃轅資訊有限公司提供專案開發、人力派遣，以及架構、雲端、軟體與系統應用程式顧問服務，協助企業規劃、建置並維運合適的 IT 解決方案。',
      primaryCta: '聯絡我們',
      secondaryCta: '查看服務',
    },
    services: {
      title: '服務項目',
      subtitle: '從規劃到落地，依需求提供完整支援。',
      learnMore: '了解更多',
    },
    about: {
      title: '關於我們',
      facts: '成立於 2026 年 · 台灣桃園',
      body:
        '黃轅資訊有限公司專注於企業 IT 服務，提供專案開發、人力派遣，以及架構、雲端、軟體與系統應用程式顧問。我們的核心技術專長為 Java 應用程式開發、AWS 雲端服務與 Kubernetes（k8s）容器平台，從需求規劃、系統架構到導入與維運，依照每家企業的實際狀況提出務實可行的方案。無論是完整的專案委託，或是在編制有限時補足所需的專業人力，我們都致力成為客戶長期的技術夥伴。',
      techStack: ['Java', 'AWS', 'Kubernetes'],
    },
  },
  servicesPage: {
    title: '服務項目',
    intro: '我們提供以下六項服務，可依企業需求單獨或組合使用。',
  },
  // PLACEHOLDER contact details — replace with real values (todo Q2).
  contactPage: {
    title: '聯絡我們',
    intro: '歡迎透過以下方式與我們聯繫，我們將盡快回覆。',
    email: { label: '電子郵件', value: 'sales@IMSolutions-Co.com' },
    address: { label: '地址', value: '桃園市中壢區青航里青峰路1段47號5樓' },
  },
  services: {
    projects: {
      name: '接專案',
      summary: '承接系統與應用程式開發專案，從需求分析到上線維運。',
      points: ['需求訪談與分析', '系統設計與開發', '測試、上線與後續維運'],
    },
    staffing: {
      name: '人力派遣',
      summary: '企業需要人力但受限於編制（head count）時，由我們聘僱專業人才，派駐至客戶公司工作。',
      points: ['依專案需求提供合適人才', '人員由本公司聘僱，負責薪資、報稅與員工福利', '不佔用客戶公司編制'],
    },
    architecture: {
      name: '架構顧問',
      summary: '協助規劃可擴充、易維護的系統架構。',
      points: ['現有架構評估', '目標架構規劃', '技術選型建議'],
    },
    cloud: {
      name: '雲端服務顧問',
      summary: '協助企業規劃與導入雲端服務，兼顧成本與安全。',
      points: ['雲端導入與遷移規劃', '成本與資源最佳化', '資安與權限管理建議'],
    },
    software: {
      name: '軟體應用程式顧問',
      summary: '針對軟體應用程式的開發流程與品質提供專業建議。',
      points: ['開發流程與工具建議', '程式碼品質與可維護性', '應用程式效能改善'],
    },
    system: {
      name: '系統應用程式顧問',
      summary: '協助企業導入、整合與維運各類系統應用程式。',
      points: ['系統導入規劃', '系統整合', '維運與問題排除'],
    },
  },
  footer: {
    rights: '版權所有。',
  },
}

export type Messages = typeof zhTW
