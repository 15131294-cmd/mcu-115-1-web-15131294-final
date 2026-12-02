document.documentElement.classList.add("js");

const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const links = document.querySelectorAll(".nav-menu a");
const sections = document.querySelectorAll("main section");

// 手機版漢堡選單
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
links.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// 目前區塊高亮：找出已捲過導覽列下方基準線的最後一個區塊
function updateActiveLink() {
  const line = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0].id;
  sections.forEach((section) => { if (section.offsetTop <= line) current = section.id; });
  // 捲到頁面最底時，固定高亮最後一個區塊
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();

// 技能卡片與進度條
document.querySelector("#skills-grid").innerHTML = CONFIG.skills.map((group) => `
  <article class="card reveal">
    <h3>${group.category}</h3>
    ${group.items.map(([name, value]) => `
      <div class="skill">
        <p class="skill-label"><span>${name}</span><span>${value}%</span></p>
        <div class="bar" role="progressbar" aria-label="${name}" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100">
          <span style="--value: ${value}%"></span>
        </div>
      </div>`).join("")}
  </article>`).join("");

// 作品詳情視窗
document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => document.getElementById(button.dataset.dialog).showModal());
});

// 聯絡表單：欄位由瀏覽器檢查，通過後提示尚未啟用寄送
document.querySelector("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.querySelector("#form-message").textContent = "寄送功能尚未啟用，訊息沒有送出，請直接寄 Email。";
});

// 進場效果
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// 履歷下載按鈕
document.querySelector("#resume-btn").addEventListener("click", () => {
  if (!CONFIG.resumePath) {
    document.querySelector("#resume-message").textContent = "Resume Coming Soon";
    return;
  }
  const a = document.createElement("a");
  a.href = CONFIG.resumePath;
  a.download = "";
  a.click();
});
