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
  // 不在首頁時，導覽列下方顯示分隔線
  document.querySelector(".site-header").classList.toggle("has-line", current !== "home");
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

// 關閉視窗：按「關閉」鈕，或點視窗外面的暗色區域（按 Esc 也可以關閉）
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    const box = dialog.getBoundingClientRect();
    const inside = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
    if (!inside) dialog.close();
  });
});

// 聯絡表單：欄位由瀏覽器檢查，通過後提示尚未啟用寄送
document.querySelector("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.querySelector("#form-message").textContent = "寄送功能尚未啟用，訊息沒有送出，請直接寄 Email。";
});

// Email 視窗：顯示信箱並可一鍵複製
const emailDialog = document.querySelector("#email-dialog");
const emailText = document.querySelector("#email-text");
const copyButton = document.querySelector("#email-copy");
document.querySelectorAll(".js-email").forEach((button) => {
  button.addEventListener("click", () => {
    copyButton.textContent = "複製";
    emailDialog.showModal();
    emailText.select();
  });
});
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailText.value);
  } catch (error) {
    // 部分環境不支援 clipboard，改用舊方法
    emailText.select();
    document.execCommand("copy");
  }
  copyButton.textContent = "已複製 ✓";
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

// 履歷下載按鈕（導覽列與首頁共用）
const toast = document.querySelector("#toast");
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}
// 用新分頁開啟履歷 PDF；檔案不存在時提示，不會跳出 404
async function openResume() {
  setMenu(false);
  if (!CONFIG.resumePath) {
    showToast("Resume Coming Soon");
    return;
  }
  try {
    const response = await fetch(CONFIG.resumePath, { method: "HEAD" });
    if (!response.ok) throw new Error("not found");
  } catch (error) {
    // 直接雙擊開啟（file://）時瀏覽器不允許檢查，其餘情況找不到檔案就提示
    if (location.protocol !== "file:") {
      showToast("Resume Coming Soon");
      return;
    }
  }
  window.open(CONFIG.resumePath, "_blank", "noopener");
}
document.querySelectorAll(".js-resume").forEach((button) => button.addEventListener("click", openResume));
