console.log("Navbar Loaded");

//___________________________________________________________
// 替代從html讀入 因為目前不可行
function getNavbarHtml() {
    return `
<nav class="custom-topnav">
  <div class="topnav-logo-container">
    <img src="/assets/images/logo.svg" alt="" class="topnav-logo-desktop" />
    <img src="/assets/images/logo (1).svg" alt="" class="topnav-logo-mobile" />
  </div>
  <div class="topnav-content">
    <ul class="topnav-menu">
      <li>
        <a href="#" class="topnav-link">AVACAST</a>
      </li>
      <li>
        <a href="#" class="topnav-link">IllumiNet</a>
      </li>
      <li>
        <a href="#" class="topnav-link">AVA Classroom</a>
      </li>
    </ul>
    <!-- 跳出框 -->
    <div class="topnav-user-menu">
      <!-- 觸發圖示 -->
      <div class="topnav-user-avatar topnav-login">
        <img src="/assets/images/Group 1043.svg" alt="" />
      </div>

      <!--  跳出框放進 relative 容器內 -->
      <div class="custom-topnav-usermenu-dropdown topnav-login-section">
        <div class="topnav-user-info">
          <img
            src="/assets/images//帳戶.svg"
            alt=""
            class="topnav-user-avatar-small"
          />
          <p>sales</p>
        </div>
        <a href="member.html" class="topnav-dropdown-item user-management">用戶管理</a>
        <a href="#" class="topnav-dropdown-item account-settings" onclick="openProfileModal(); return false;">帳號設定</a>
        <a href="logout.html" class="topnav-dropdown-item logout">帳號登出</a>
      </div>
    </div>
    <!-- 跳出框 -->
  </div>
</nav>
`;
}

//___________________________________________________________
// 讀入css
(function () {
    var navbar_link = document.createElement("link");

    // 設定 <link> 元素的屬性
    navbar_link.rel = "stylesheet";
    navbar_link.type = "text/css";
    navbar_link.href = "components/app.component.frame.navbar.css";

    // 將 <link> 元素插入到 <head> 區域
    document.getElementsByTagName("head")[0].appendChild(navbar_link);
})();

//___________________________________________________________
// 讀入navbar (只有在 navbar-container 存在時才注入)
const navbarContainer = document.getElementById("navbar-container");
if (navbarContainer) {
    navbarContainer.innerHTML = getNavbarHtml();
}

// 初始化 navbar 事件監聽器
function initNavbarEvents() {
    const login = document.querySelector(".topnav-login");
    const login_section = document.querySelector(".topnav-login-section");

    if (login && login_section) {
        console.log("Found elements:", { login, login_section });

        // 滑鼠進入時顯示下拉選單
        login.addEventListener("mouseenter", () => {
            login_section.classList.add("show");
        });

        // 滑鼠離開時隱藏下拉選單
        login_section.addEventListener("mouseleave", () => {
            login_section.classList.remove("show");
        });

        // 添加點擊事件監聽器到下拉選單項目
        const dropdownItems = document.querySelectorAll(".topnav-dropdown-item");
        dropdownItems.forEach((item) => {
            item.addEventListener("click", function (e) {
                // 點擊後隱藏下拉選單
                login_section.classList.remove("show");

                console.log("Navigating to:", this.href);
            });
        });
    } else {
        console.log("Topnav elements not found:", { login, login_section });
        // 嘗試查找所有可能的元素來調試
        console.log("All topnav-login elements:", document.querySelectorAll(".topnav-login"));
        console.log("All topnav-login-section elements:", document.querySelectorAll(".topnav-login-section"));
    }
}

// 如果DOM已經載入完成，直接初始化；否則等待DOMContentLoaded
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavbarEvents);
} else {
    initNavbarEvents();
}

document.addEventListener("DOMContentLoaded", function () {
    // 預設選取產品是 avacast
    window.sessionStorage.setItem("product_type", "avacast");

    {
        document.querySelectorAll(".topnav-link").forEach((link) => {
            link.addEventListener("click", (event) => {
                event.preventDefault(); // 阻止跳轉
                const text = link.textContent.trim(); // 取得被點擊的文字
                console.log("✅ 點擊了項目：", text);

                // 可以根據文字做後續處理，例如：
                if (text === "AVACAST") {
                    window.sessionStorage.setItem("product_type", "avacast");
                } else if (text === "IllumiNet") {
                    window.sessionStorage.setItem("product_type", "illuminet");
                } else if (text === "AVA Classroom") {
                    window.sessionStorage.setItem("product_type", "avaclassroom");
                }
            });
        });
    }
});
