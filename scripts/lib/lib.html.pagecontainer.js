// ✅ 已修改：
// - 如果 nextPage 是 html 就整頁跳轉
// - 如果沒有指定 page（如 undefined 或空字串），就顯示第一個 page
// - 切換 page 時會確保其他頁面隱藏，避免殘留內容

(function () {
    function PageContainer(containerId) {
        this.container = document.querySelector(containerId);
        this.pages = this.container.querySelectorAll('[data-role="page"]');
        this.currentPage = null;
        this.params = {}; // 儲存參數

        this.addStyles();

        // 初始化時隱藏所有頁面
        this.pages.forEach((page) => {
            page.style.display = "none";
        });
    }

    PageContainer.prototype.changePage = function (nextPage, options) {
        const self = this;
        const transition = options && options.transition ? options.transition : this.RandonDataTrabsition();
        const changeHash = options && options.changeHash ? options.changeHash : false;
        const targetPageId = options && options.targetPageId ? options.targetPageId : null;
        const params = options && options.params ? options.params : {};

        this.params = params;

        if (!nextPage || nextPage.trim() === "") {
            // 沒指定就選第一個內部 page
            if (this.pages.length > 0) {
                nextPage = this.pages[0].id;
            } else {
                console.error("No pages found to load.");
                return;
            }
        }

        if (this.isUrl(nextPage)) {
            window.location.href = nextPage;
        } else {
            this.loadInternalPage(nextPage, transition, changeHash, params);
        }
    };

    PageContainer.prototype.getParams = function () {
        return this.params;
    };

    PageContainer.prototype.goBack = function () {
        if (document.referrer) {
            window.location.href = document.referrer;
        } else {
            history.back();
        }
    };

    PageContainer.prototype.isUrl = function (str) {
        return str.includes(".html") || str.includes(".js") || str.startsWith("http") || str.startsWith("/");
    };

    PageContainer.prototype.loadInternalPage = function (pageId, transition, changeHash, params) {
        const self = this;

        // 全部隱藏，避免殘留（主動修正點）
        this.pages.forEach((page) => {
            page.style.display = "none";
        });

        const targetPage = this.container.querySelector("#" + pageId);
        if (!targetPage) {
            console.error("Page with ID '" + pageId + "' not found.");
            return;
        }

        targetPage.style.display = "block";
        this.animateIn(targetPage, transition, function () {
            self.currentPage = targetPage;
            self.handlePageParams(targetPage, params);
        });

        if (changeHash) {
            window.location.hash = pageId;
        }
    };

    PageContainer.prototype.handlePageParams = function (page, params) {
        if (params && Object.keys(params).length > 0) {
            const target = page.querySelector(".page-params");
            if (target) {
                target.textContent = JSON.stringify(params);
            }
        }
    };

    PageContainer.prototype.RandonDataTrabsition = function () {
        const transitions = ["fade", "slide", "slideup", "slidedown", "slidefade", "flip", "flow", "pop", "turn"];
        return transitions[Math.floor(Math.random() * transitions.length)];
    };

    PageContainer.prototype.animateIn = function (page, transition, callback) {
        page.style.transition = "";
        page.style.transform = "";
        page.style.opacity = "";

        switch (transition) {
            case "fade":
                page.style.transition = "opacity 0.3s ease-in-out";
                page.style.opacity = 1;
                break;
            case "slide":
                page.style.transition = "transform 0.3s ease-in-out";
                page.style.transform = "translateX(0)";
                break;
            case "slideup":
                page.style.transition = "transform 0.3s ease-in-out";
                page.style.transform = "translateY(0)";
                break;
            case "slidedown":
                page.style.transition = "transform 0.3s ease-in-out";
                page.style.transform = "translateY(0)";
                break;
            case "slidefade":
                page.style.transition = "transform 0.3s ease-in-out, opacity 0.3s ease-in-out";
                page.style.transform = "translateX(0)";
                page.style.opacity = 1;
                break;
            case "flip":
                page.style.transition = "transform 0.5s ease-in-out";
                page.style.transform = "rotateY(0deg)";
                break;
            case "flow":
                page.style.transition = "transform 0.5s ease-in-out, opacity 0.5s ease-in-out";
                page.style.transform = "translateX(0) scale(1)";
                page.style.opacity = 1;
                break;
            case "pop":
                page.style.transition = "transform 0.3s ease-in-out, opacity 0.3s ease-in-out";
                page.style.transform = "scale(1)";
                page.style.opacity = 1;
                break;
            case "turn":
                page.style.transition = "transform 0.5s ease-in-out";
                page.style.transform = "rotateX(0deg)";
                break;
            default:
                page.style.transition = "opacity 0.3s ease-in-out";
                page.style.opacity = 1;
        }
        setTimeout(callback, this.getTransitionDuration(transition));
    };

    PageContainer.prototype.getTransitionDuration = function (transition) {
        switch (transition) {
            case "flip":
            case "flow":
            case "turn":
                return 500;
            default:
                return 300;
        }
    };

    PageContainer.prototype.addStyles = function () {
        const style = document.createElement("style");
        style.innerHTML = `
      .page {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        backface-visibility: hidden;
        transform-origin: center;
      }
    `;
        document.head.appendChild(style);
    };

    window.PageContainer = PageContainer;
})();

document.addEventListener("DOMContentLoaded", function () {
    if (!window.pageContainer) {
        window.pageContainer = new PageContainer("body");
    }
});

function change_page(nextPage, options) {
    window.pageContainer.changePage(nextPage, options);
}

function get_page_params() {
    return window.pageContainer.getParams();
}

document.addEventListener("DOMContentLoaded", function () {
    if (!window.pageContainer) {
        window.pageContainer = new PageContainer("body");
    }

    // 🔽 自動根據 hash 切換頁面
    const hash = window.location.hash;
    const params = new URLSearchParams(hash.substring(1));
    const pageNum = params.get("page");

    // 預設顯示 page01
    change_page(pageNum || "page01", { transition: "fade", changeHash: false });

    // 如果有 #app 預設是 hidden，可在這裡自動顯示
    //const app = document.getElementById("app");
    //if (app && app.style.visibility === "hidden") {
    //    app.style.visibility = "visible";
    //}
});
