// 網站設定區：需要修改資料時改這裡
const CONFIG = {
  // TODO: 履歷 PDF 放進 files/ 後填入路徑，例如 "files/resume.pdf"
  resumePath: "",

  // 技能自評（0–100），改數字後進度條會自動同步
  skills: [
    { category: "Web Development", items: [["HTML", 50], ["CSS", 40], ["JavaScript", 20], ["Git / GitHub", 30]] },
    { category: "Programming", items: [["Python", 30], ["Java", 30]] },
    { category: "Digital Tools", items: [["Canva", 60], ["AI Tools", 60]] },
    { category: "Language", items: [["English Learning", 50]] }
  ]
};
