// 網站設定區：需要修改資料時改這裡
const CONFIG = {
  // 履歷 PDF 放在 files/ 資料夾；沒有檔案時改回 ""，按鈕會顯示 Resume Coming Soon
  resumePath: "files/resume.pdf",

  // 技能自評（0–100），改數字後進度條會自動同步
  skills: [
    { category: "Web Development", items: [["HTML", 25], ["CSS", 20], ["JavaScript", 10], ["Git / GitHub", 20]] },
    { category: "Programming", items: [["Python", 30], ["Java", 30]] },
    { category: "Digital Tools", items: [["Canva", 50], ["AI Tools", 30]] },
    { category: "Language", items: [["English Learning", 50]] }
  ]
};
