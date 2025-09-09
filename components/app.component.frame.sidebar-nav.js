console.log("Sidebar Loaded");

//___________________________________________________________
// 替代從html讀入 因為目前不可行
function getSidebarNavHtml() {
    return `
      <aside id="sidebar">
        <div class="sidebar-content">
          <!-- search  -->
          <div class="search-container">
            <svg class="search-icon" fill="currentColor" viewBox="0 0 20 20">
              <path
                fill-rule="evenodd"
                d="M13.293 14.707a8 8 0 111.414-1.414l4.586 4.586a1 1 0 01-1.414 1.414l-4.586-4.586zM8 14a6 6 0 100-12 6 6 0 000 12z"
                clip-rule="evenodd"
              />
            </svg>
            <input
              type="search"
              placeholder="Search"
              class="search-input"
            />
          </div>

          <!-- 經銷商跟公司國家 -->
          <div class="company-header">
            <p class="company-title">
              <img
                src="assets/company_change.svg"
                alt=""
                class="company-icon"
              />
              <span class="company-text">{{sidebarnav.organization}}</span>
            </p>
          </div>

          <div class="country-header">
            <p class="country-title">{{sidebarnav.country}}</p>
          </div>

          <!-- country list -->
          <ul class="country-list">
            <li class="dropdown-item">
              <a href="#" class="dropdown-toggle">
                <img
                  src="assets/images/point_noramal.svg"
                  alt=""
                  class="point-icon"
                />
                <span class="country-name">cn</span>
              </a>
              <ul class="dropdown-menu">
              </ul>
            </li>

            <li class="dropdown-item">
              <a href="#" class="dropdown-toggle">
                <img
                  src="assets/images/point_noramal.svg"
                  alt=""
                  class="point-icon"
                />
                <span class="country-name">in</span>
              </a>
              <ul class="dropdown-menu">
              </ul>
            </li>

            <li class="dropdown-item">
              <a href="#" class="dropdown-toggle">
                <img
                  src="assets/images/point_noramal.svg"
                  alt=""
                  class="point-icon"
                />
                <span class="country-name">tw</span>
              </a>
              <ul class="dropdown-menu">
              </ul>
            </li>

            <li class="dropdown-item">
              <a href="#" class="dropdown-toggle">
                <img
                  src="assets/images/point_noramal.svg"
                  alt=""
                  class="point-icon"
                />
                <span class="country-name">jp</span>
              </a>
              <ul class="dropdown-menu"> 
              </ul>
            </li>
          </ul>
        </div>

        <!-- add company -->
        <button class="add-company-btn" id="add-company-btn">
          <img
            src="assets/images/Group 606.svg"
            alt="#"
            class="add-company-icon"
          />
          <p class="add-company-text">
             {{sidebarnav.add_new_organization}}
          </p>
        </button>
      </aside>

      <div class="toggle-sidebar-btn" id="toggleSidebar">
        <img id="toggleIcon" src="assets/Vector.svg" alt="#" />
      </div>
`;
}

//___________________________________________________________
// 讀入css
(function () {
    var sidebar_link = document.createElement("link");

    // 設定 <link> 元素的屬性
    sidebar_link.rel = "stylesheet";
    sidebar_link.type = "text/css";
    sidebar_link.href = "components/app.component.frame.sidebar-nav.css";

    // 將 <link> 元素插入到 <head> 區域
    document.getElementsByTagName("head")[0].appendChild(sidebar_link);

    //loadFile('components/app.component.frame.sidebar-nav.html');
})();

//___________________________________________________________
// 加入公司
// 列表上面顯示的欄位對照表 與 順序
let key_group_bar_list_info = ["group_cid"];
function ListOrganization(span, country) {
    // 搜尋條件
    let condition_type = _k_search_condition_type_by_country;
    let condition_value = country;

    if (condition_value == "") {
        // 設為 搜尋代理人的編碼
        condition_type = _k_search_condition_type_by_country;
        condition_value = "Taiwan";
    }

    const dropdownItem = span.closest(".dropdown-item");
    const menu = dropdownItem.querySelector(".dropdown-menu");

    // 清空原有內容
    menu.innerHTML = "";

    // 開啟loading dialog
    VisibleLoaderElement(true);

    setTimeout(function () {
        CsRequestGroupSelectAllCountByCondition(condition_type, condition_value, function (ok, result) {
            // 關閉loading dialog
            VisibleLoaderElement(false);

            if (!ok) {
                alert("request error");
                return;
            }

            let json_object = JSON.parse(result); // 解析 JSON
            if (show_errno(json_object.errno) != "") {
                return;
            }

            // 把結果填入表格中
            {
                CsRequestGroupSelectAllRecordsByCondition(condition_type, condition_value, 0, json_object.count, function (ok, result) {
                    // TODO

                    let json_object = JSON.parse(result); // 解析 JSON
                    let json_tablesi = json_object.records;
                    let field_count = Object.keys(json_tablesi).length;
                    if (field_count == 0) {
                    } else {
                        let companyArray = TablesiToTableii(key_group_bar_list_info, json_tablesi);

                        // 重新加入每一筆公司資料
                        companyArray.forEach((companyName) => {
                            const li = document.createElement("li");
                            li.className = "li-list-item";

                            const img = document.createElement("img");
                            img.src = "assets/company_normal.svg";
                            img.className = "icon-img";
                            img.setAttribute("data-normal", "assets/company_normal.svg");
                            img.setAttribute("data-change", "assets/company_change.svg");

                            const a = document.createElement("a");
                            a.href = "#";
                            a.textContent = companyName;
                            a.onclick = () => {
                                console.log(`你點了公司：${companyName}`);
                                window.sessionStorage.setItem("group_cid", companyName);
                                // TODO: 這裡可以導頁面
                                change_page("dashboard.html");
                            };

                            li.appendChild(img);
                            li.appendChild(a);
                            menu.appendChild(li);
                        });
                    }
                });
            }
        });
    }, 500);
}

//___________________________________________________________
// 讀入sidebar
// 暫時找不到可以 從 html 中讀取的方式
// 先還是以 .js 的方法讀入吧
//reader.readAsText('components/app.component.frame.sidebar-nav.html');
//$('#sidebar-nav-container').load('components/app.component.frame.sidebar-nav.html');
document.getElementById("sidebar-nav-container").innerHTML = getSidebarNavHtml();

document.addEventListener("DOMContentLoaded", function () {
    // 新的下拉選單功能
    const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

    dropdownToggles.forEach((toggle) => {
        toggle.addEventListener("click", function (event) {
            event.preventDefault();

            // 👉 取得國家名稱
            const countrySpan = this.querySelector(".country-name");
            const countryName = countrySpan ? countrySpan.textContent.trim() : "未知";
            console.log("點擊了國家：", countryName);

            ListOrganization(countrySpan, countryName);

            const dropdownMenu = this.nextElementSibling;
            const isOpen = dropdownMenu.classList.contains("show");

            // 關閉所有其他下拉選單
            document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
                if (menu !== dropdownMenu) {
                    menu.classList.remove("show");
                }
            });

            // 切換當前下拉選單
            dropdownMenu.classList.toggle("show");
        });
    });

    // 點擊其他地方關閉下拉選單
    document.addEventListener("click", function (event) {
        if (!event.target.closest(".dropdown-item")) {
            document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
                menu.classList.remove("show");
            });
        }
    });

    // 摺疊按鈕功能
    const toggleSidebar = document.getElementById("toggleSidebar");
    const sidebar = document.getElementById("sidebar");

    if (toggleSidebar && sidebar) {
        toggleSidebar.addEventListener("click", function () {
            sidebar.classList.toggle("collapsed");
        });
    }

    // 新增公司按鈕功能
    const addCompanyBtn = document.getElementById("add-company-btn");
    if (addCompanyBtn) {
        addCompanyBtn.addEventListener("click", function (e) {
            //e.preventDefault();
            console.log("點擊新增公司按鈕，跳轉到 organization.html#page=page02");
            change_page("organization.html#page=page02");
            //change_page("organization.html");
            //window.location.href = "organization.html#page=page02";
        });
    }

    // 插入 organization 的api
    {
        // 1. 建立 <script> 元素
        WriteIncludeAbsoluteScript("modules/app.module.organization.js");
    }

    // 暫時先用國家簡碼轉換
    {
        //i18nIsoCountries.registerLocale(window["en"]);
    }

    //監聽點擊了哪個國家
    // {
    //     document.querySelectorAll(".country-name").forEach((span) => {
    //         span.addEventListener("click", async (event) => {
    //             const country = span.textContent.trim();
    //             console.log("點擊了國家:", country);

    //             // 你可以在這裡呼叫你的 API
    //             ListOrganization(span, country);
    //             //const response = await fetch(`/api/getCompanies?country=${encodeURIComponent(country)}`);
    //             //const companyList = await response.json(); // 假設是字串陣列

    //             // 呼叫更新公司清單函式
    //             //updateCompanyList(span, companyList);
    //         });
    //     });
    // }
});

/*
document.addEventListener('DOMContentLoaded', async () => {

    console.log('Sidebar DOMContentLoaded')
    


    // 插入 iframe 到 body 中
    // const iframe = document.createElement('iframe');
    // iframe.src = 'components/app.component.frame.sidebar-nav.html';
    // iframe.width = '100%';
    // iframe.height = '500px';
    // documen return;

    //const sidebarNavDocument = document.getElementById("app");

    const sidebarNav = document.getElementById('sidebar-nav');
    const content = document.querySelector('.content');
    const toggleBtn = document.getElementById('toggle-btn');
    const hamburgerIcon = document.getElementById('hamburger-icon');

    toggleBtn.addEventListener('click', () => {
        sidebarNav.classList.toggle('active');
        hamburgerIcon.classList.toggle('active');
        content.classList.toggle('active');
    });

    sidebarNav.addEventListener('click', () => {
        if (sidebarNav.classList.contains('active')) {
            sidebarNav.classList.remove('active');
            hamburgerIcon.classList.remove('active');
            content.classList.remove('active');
        }
    });

    content.addEventListener('click', () => {
        if (sidebarNav.classList.contains('active')) {
            sidebarNav.classList.remove('active');
            hamburgerIcon.classList.remove('active');
            content.classList.remove('active');
        }
    });

    const submenuLinks = document.querySelectorAll('.menu a.has-submenu');

    submenuLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault(); // 阻止默認的鏈接行為
            const submenu = this.nextElementSibling;
            submenu.classList.toggle('submenu-open');
        });
    });
});
*/
