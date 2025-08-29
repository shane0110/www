console.log("Nav Loaded");

function getNavHtml() {
    return `<nav class="frame-nav">
      <div class="nav-item">
        <div class="nav-icon dashboard-icon" id="dashboard"></div>
        <span class="nav-text">{{sidebarnav.dashboard}}</span>
      </div>

      <div class="nav-item nav-item-second">
        <div class="nav-icon list-icon" id="license"></div>
        <span class="nav-text">{{sidebarnav.license}}</span>
      </div>

      <div class="nav-item nav-item-third">
        <div class="nav-icon license-icon" id="device"></div>
        <span class="nav-text">{{sidebarnav.device}}</span>
      </div>
    </nav>`;
}

//讀入css
(function () {
    var nav_link = document.createElement("link");

    nav_link.rel = "stylesheet";
    nav_link.type = "text/css";
    nav_link.href = "components/app.component.frame.nav.css";

    document.getElementsByTagName("head")[0].appendChild(nav_link);
})();

document.getElementById("nav-container").innerHTML = getNavHtml();

document.addEventListener("DOMContentLoaded", function () {
    // 頁面切換
    {
        document.querySelectorAll(".nav-item").forEach((item) => {
            item.addEventListener("click", () => {
                // 抓取 ID 或文字
                const icon = item.querySelector(".nav-icon");
                const id = icon?.id || "unknown";
                const text = item.querySelector(".nav-text")?.textContent?.trim();

                console.log("✅ 點選了項目：", id, "-", text);

                // 👉 可以在這裡根據 id 做事，例如：
                if (id === "dashboard") {
                    change_page("dashboard.html");
                } else if (id === "license") {
                    change_page("license.html");
                } else if (id === "device") {
                    change_page("device.html");
                }
            });
        });
    }
});
