//  各種常用 呼叫 function
//
//
//
//
//
//
//
//

//=============================================================================
//   清除table 的 tbody
//   傳入 object
//=============================================================================
function ClearTableBody(obj) {
    // 先清除
    var tb = obj.getElementsByTagName("tbody");
    for (var i = 0; i < tb.length; i++) {
        obj.removeChild(tb[i]);
    }
}

//=============================================================================
//   Object 建立一個表格在 這一個區塊中
//
//   傳入 object
//=============================================================================
function create_JsonObjectToTable(obj, myJObject) {
    if (myJObject == null) return null;
    //var arr = [];
    // 判斷是不是一個 array
    if (Object.prototype.toString.call(myJObject) != "[object Object]") {
        return null;
    }

    var tbd = document.createElement("tbody");
    //var tbd = obj
    {
        var tr = document.createElement("tr");
        {
            var td = document.createElement("td");
            td.innerHTML = JSON.stringify(myJObject);
            tr.appendChild(td);
        }
        tbd.appendChild(tr);
    }
    obj.appendChild(tbd);
}

//=============================================================================
//   1DArray 建立一個表格在 這一個區塊中
//
//   傳入1D array
//=============================================================================
function create_Json1DArrayToTable(obj, my1DArray) {
    if (my1DArray == null) return null;
    //var arr = [];
    // 判斷是不是一個 array
    if (Object.prototype.toString.call(my1DArray) != "[object Array]") {
        return null;
    }

    var tbd = document.createElement("tbody");
    //var tbd = obj;
    {
        var tr = document.createElement("tr");
        for (var i = 0; i < my1DArray.length; i++) {
            //console.log(Object.prototype.toString.call(my1DArray[i]));  //"[object Array]"
            {
                var td = document.createElement("td");
                if (Object.prototype.toString.call(my1DArray[i]) == "[object Object]") {
                    create_JsonObjectToTable(td, my1DArray[i]);
                } else {
                    td.innerHTML = my1DArray[i];
                }
                tr.appendChild(td);
            }
        }
        tbd.appendChild(tr);
    }
    obj.appendChild(tbd);
}

//=============================================================================
//   2D陣列 建立一個表格在 這一個區塊中
//   <table id="TablePlace" border="1"><tr><td>這是表格</td></tr></table>建立一個表格再
//   傳入2D array
//=============================================================================
/* example
    var array1 = '[["1", "Haparinnkusu", "SaLafe", "", "1", "莎樂菲", "Launch Cart", ""], ["1", "Haparinnkusu", "SaLafe", "", "1", "莎樂菲", "Launch Cart", ""]]';
    create_2DArrayToTable( array1 );
*/
function create_Json2DArrayToTable(obj, my2DArray) {
    if (my2DArray == null) return null;
    //var arr = [];
    // 判斷是不是一個 array
    if (Object.prototype.toString.call(my2DArray) != "[object Array]") {
        return null;
    }

    // 先清除
    ClearTableBody(obj);

    var tbd = document.createElement("tbody");
    //var tbd = obj;

    //for ( var item in my2DArray )
    for (var i = 0; i < my2DArray.length; i++) {
        var item = my2DArray[i];
        var tr = document.createElement("tr");
        for (var j = 0; j < item.length; j++) {
            //console.log(Object.prototype.toString.call(my2DArray[i][j]));  //"[object Array]"
            var td = document.createElement("td");
            if (Object.prototype.toString.call(item[j]) == "[object Object]") {
                create_JsonObjectToTable(td, item[j]);
            } else if (Object.prototype.toString.call(item[j]) == "[object Array]") {
                create_Json1DArrayToTable(td, item[j]);
            } else {
                td.innerHTML = item[j];
            }
            tr.appendChild(td);
        }
        tbd.appendChild(tr);
    }

    /*
    for ( var i = 0; i < my2DArray.length; i++ )
    {
        var tr = document.createElement( 'tr' );
        for ( var j = 0; j < my2DArray[i].length; j++ )
        {
            //console.log(Object.prototype.toString.call(my2DArray[i][j]));  //"[object Array]"
            var td = document.createElement( 'td' );
            if ( Object.prototype.toString.call( my2DArray[i][j] ) == '[object Object]' )
            {
                create_JsonObjectToTable( td, my2DArray[i][j] );
            }
            else if ( Object.prototype.toString.call( my2DArray[i][j] ) == '[object Array]' )
            {
                create_Json1DArrayToTable( td, my2DArray[i][j] );
            }
            else
            {
                td.innerHTML = my2DArray[i][j];
            }
            tr.appendChild( td );
        }
        tbd.appendChild( tr );
    }
    */
    obj.appendChild(tbd);
    return tbd;
}

//=============================================================================
//   2D陣列 建立一個select在 這一個區塊中
//   <select name="number" id="number">建立一個select再
//   傳入2D array
//=============================================================================
/* example
      var array1 = [["car01", "car011"], ["car02", "car012"], ["car03", "car013"] ];
      createSelect
      (
          "supplier", array1,
          function ()
          {
              chosenoption = this.options[this.selectedIndex];
              alert(chosenoption.value);
          }
      );
*/
function create_JsonArrayToSelect(selectobj, myArray, onchangedcb) {
    selectobj.onchange = onchangedcb;
    for (var i = 0; i < myArray.length; i++) {
        selectobj.add(new Option(myArray[i][0], i), null);
    }
}

// messageBox v4

//	buttons			[in]	buttons
//	defaultClick	[in]	defaultClick(index), index: index number of the button clicked, from 0
//	afterClose		[in]	afterClose()
// REF: https://github.com/jtsage/jquery-mobile-windows
// 		http://demos.jquerymobile.com/1.4.5/popup-dynamic

/* example
        messageBox("(This is my message box)", "Error", "Ok");

              messageBox("(This is my message box)", "Question", ["Ok", "Cancel"], function(index) { alert("click: idx=" + index); });
            messageBox("(This is my message box)", "Question", {
                Ok: function(index) { alert("click: ok, idx=" + index); },
                Cancel: function(index) { alert("click: cancel, idx=" + index); }

        messageBox("(This is my message box)", "Error", "Ok");

        messageBox("<p>(This is my message box)</p>"+
            "<h2>Are you sure you wish to exit the application?</h2>"+
            "<p>You have unsaved changes. If you exit without saving them, you will lose them.</p>", "Question", {
            Ok: {
                icon: "alert",
                text: "Just exit!",
                click: function(index) {
                    alert("click: ok: idx=" + index);
                }
            },
            Try: {
                text: "Save and exit...",
                close: false,
                theme: "c",
            },
            Cancel: {
                icon: "delete",
                theme: "b",
            }},
            function(index) {
                alert("click: idx=" + index);
            }



*/

//=============================================================================
//
// 取得select的option
//=============================================================================
function get_selected_option(select_obj) {
    if (select_obj.length <= 0) return null;
    if (select_obj.selectedIndex < 0 || select_obj.selectedIndex >= select_obj.length) return null;
    return select_obj.options[select_obj.selectedIndex];
    //return select_obj.options[select_obj.selectedIndex];
}

function get_selected_option_value(select_obj) {
    var option = get_selected_option(select_obj);
    if (option != null) return option.value;
    return "";
}

//=============================================================================
//
// 將 option value 為 value 的選項設置為被選
//=============================================================================
function set_select_option_by_value(select_obj, value) {
    for (var i = 0; i < select_obj.options.length; i++) {
        if (select_obj.options[i].value == value) {
            select_obj.options[i].selected = true;
            return true;
        }
    }
    return false;
}

//=============================================================================
//
// 清除表單內的資料
//=============================================================================
function initalize_page_value(obj) {
    if (obj.hasChildNodes()) {
        var children = obj.childNodes;

        for (var i = 0; i < children.length; i++) {
            // do something with each child as children[i]
            // NOTE: List is live, adding or removing children will change the list
            initalize_page_value(children[i]);
        }
    } else {
        if (obj.type == "text" || obj.type == "textarea" || obj.type == "number" || obj.type == "tel") {
            obj.value = "";
        }
    }
}

//=============================================================================
//
// 拖放檔案上傳
//=============================================================================
// 例：在 License 新增頁 (#page02) 啟用
//const uploader2 = EnableDragFile({
//  scope: '#page02',          // ← 作用在 page02
//  cssScope: '#page02',       // ← 樣式只作用在 page02
//  dropzone: '#dropzone',
//  fileInput: '#fileInput',
//  listEl: '#fileList',
//  maxFiles: 10
//});
//
//or
//
//const uploader3 = EnableDragFile({
//  scope: '#page03',
//  cssScope: '#page03',
//  dropzone: '#dropzone',
//  fileInput: '#fileInput',
//  listEl: '#fileList'
//});
//
//or 沒有分頁容器（整頁唯一一個上傳區）：
//
//const uploaderGlobal = EnableDragFile({
//  scope: document,     // 或不填
//  cssScope: '',        // 不加前綴，樣式全域生效
//  dropzone: '#dropzone',
//  fileInput: '#fileInput',
//  listEl: '#fileList'
//});
//
//
//or 同頁多個上傳區塊（各自一組）：
//
//const A = EnableDragFile({ scope:'#pageX', cssScope:'#pageX', dropzone:'#zoneA', fileInput:'#inputA', listEl:'#listA' });
//const B = EnableDragFile({ scope:'#pageX', cssScope:'#pageX', dropzone:'#zoneB', fileInput:'#inputB', listEl:'#listB' });
//

//
//// 接上你現有的上傳按鈕
//document.querySelector("#page02 #btnUpload").addEventListener("click", () => {
//  const files = uploader.getFiles();
//  if (!files.length) return alert("請先選擇檔案");
//
//  const params = collectParams(); // 你原本收集表單欄位的函式
//  if (window.api && typeof api.SendFormDataMulti === "function") {
//    api.SendFormDataMulti("/api/license/upload", params, files, (ok, res) => {
//      if (ok) { alert("上傳完成"); uploader.clear(); }
//      else { alert("上傳失敗：" + res); }
//    }, { fieldName: "files[]" });
//  } else {
//    // 沒有 helper 時，用原生 fetch
//    fetch("/api/license/upload", { method:"POST", body: uploader.toFormData("files[]", params), credentials:"include" })
//      .then(r => { if (!r.ok) throw new Error("HTTP "+r.status); return r.text(); })
//      .then(() => { alert("上傳完成"); uploader.clear(); })
//      .catch(err => alert("上傳失敗：" + err.message));
//  }
//});
//
//document.querySelector("#page02 #btnClear").addEventListener("click", () => uploader.clear());
(function (global) {
    function EnableDragFile(opts) {
        const cfg = Object.assign(
            {
                scope: document,
                cssScope: "",
                dropzone: null,
                fileInput: null, // 若不提供，會建立「透明 overlay input」
                listEl: null,
                clickToSelect: true, // 只有「沒有 overlay」時才會用 dropzone.click() 觸發
                multiple: true,
                globalGuard: true,
                accept: null, // string 或 (file)=>boolean
                maxFiles: null,
                maxTotalBytes: null,
                onChange: null,
                onError: null,
                highlightClass: "highlight",
            },
            opts || {}
        );

        // scope/query
        const scopeEl = typeof cfg.scope === "string" ? document.querySelector(cfg.scope) : cfg.scope || document;
        if (!scopeEl) throw new Error("[EnableDragFile] scope not found: " + cfg.scope);
        const $ = (selOrEl) => (typeof selOrEl === "string" ? scopeEl.querySelector(selOrEl) : selOrEl);

        // elements
        const dz = $(cfg.dropzone);
        if (!dz) throw new Error("[EnableDragFile] dropzone not found in scope");

        let input = $(cfg.fileInput);
        const usingOverlay = !input; // 沒傳 fileInput → 我們建立 overlay
        if (!input) {
            input = document.createElement("input");
            input.type = "file";
            dz.appendChild(input);
            // 透明 overlay，鋪滿 dropzone，確保點擊任何位置都能選檔
            dz.style.position = dz.style.position || "relative";
            input.style.position = "absolute";
            input.style.inset = "0";
            input.style.width = "100%";
            input.style.height = "100%";
            input.style.opacity = "0";
            input.style.cursor = "pointer";
            input.style.zIndex = "2";
            input.style.display = "block";
        }
        input.multiple = !!cfg.multiple;
        if (typeof cfg.accept === "string") input.accept = cfg.accept;

        const listEl = $(cfg.listEl);

        // 全域防跳頁（只 preventDefault，不 stopPropagation）
        let removeGlobalGuard = () => {};
        if (cfg.globalGuard) {
            const prevent = (e) => e.preventDefault();
            window.addEventListener("dragover", prevent, { capture: true, passive: false });
            window.addEventListener("drop", prevent, { capture: true, passive: false });
            document.addEventListener("dragover", prevent, { capture: true, passive: false });
            document.addEventListener("drop", prevent, { capture: true, passive: false });
            removeGlobalGuard = () => {
                window.removeEventListener("dragover", prevent, { capture: true });
                window.removeEventListener("drop", prevent, { capture: true });
                document.removeEventListener("dragover", prevent, { capture: true });
                document.removeEventListener("drop", prevent, { capture: true });
            };
        }

        // 注入樣式（限定於 cssScope）
        (function injectCSSOnce() {
            const prefix = cfg.cssScope ? cfg.cssScope.trim() + " " : "";
            const key = `data-upload-css-${btoa(prefix).replace(/=+$/, "")}`;
            if (document.querySelector(`style[${key}]`)) return;
            const css = `
${prefix}#dropzone.dropzone{
  border:2px dashed #3b82f6;border-radius:12px;padding:24px;min-height:140px;
  background:#f8fafc;color:#334155;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;
  cursor:pointer;user-select:none;
}
${prefix}#dropzone.dropzone.${cfg.highlightClass}{background:#eff6ff;border-color:#2563eb}
${prefix}#fileList{margin-top:8px;font-size:13px;color:#475569}
      `.trim();
            const el = document.createElement("style");
            el.setAttribute(key, "true");
            el.textContent = css;
            document.head.appendChild(el);
        })();

        // 狀態與工具
        let picked = [];
        const human = (n) => {
            const u = ["B", "KB", "MB", "GB", "TB"];
            let i = 0;
            while (n >= 1024 && i < u.length - 1) {
                n /= 1024;
                i++;
            }
            return n.toFixed(1) + " " + u[i];
        };
        const render = () => {
            if (!listEl) return;
            listEl.innerHTML = picked.length ? picked.map((f, i) => `#${i + 1} ${f.name} (${f.type || "unknown"}, ${human(f.size)})`).join("<br/>") : "尚未選擇任何檔案";
        };

        function applyFilters(arr) {
            let files = Array.from(arr || []);
            if (typeof cfg.accept === "function") files = files.filter(cfg.accept);
            if (cfg.maxFiles && files.length > cfg.maxFiles) {
                cfg.onError && cfg.onError(`最多 ${cfg.maxFiles} 個檔案`);
                files = files.slice(0, cfg.maxFiles);
            }
            if (cfg.maxTotalBytes) {
                const t = files.reduce((s, f) => s + (f.size || 0), 0);
                if (t > cfg.maxTotalBytes) cfg.onError && cfg.onError(`總大小 ${human(t)} 超過上限 ${human(cfg.maxTotalBytes)}`);
            }
            return files;
        }

        function setFiles(arr, source) {
            picked = applyFilters(arr);
            render();
            // ✅ Console 成功訊息（你要的格式）
            if (picked.length) {
                const names = picked.map((f) => f.name).join(", ");
                console.log(source === "drop" ? `拖曳 [ ${names} ] 成功` : `選擇檔案 [ ${names} ] 成功`);
            }
            cfg.onChange && cfg.onChange(picked, { source, scope: scopeEl });
        }

        // 點擊選檔：只有「沒有 overlay」時才綁 dropzone click（避免彈兩次）
        if (cfg.clickToSelect && !usingOverlay) {
            dz.addEventListener("click", () => input.click());
        }

        // dropzone 內部滑入/滑出/拖放
        ["dragenter", "dragover", "dragleave", "drop"].forEach((evt) =>
            dz.addEventListener(evt, (e) => {
                e.preventDefault();
                e.stopPropagation();
            })
        );
        dz.addEventListener("dragover", (e) => {
            if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
            dz.classList.add(cfg.highlightClass);
        });
        ["dragleave", "drop"].forEach((evt) => dz.addEventListener(evt, () => dz.classList.remove(cfg.highlightClass)));

        dz.addEventListener("drop", (e) => {
            const dt = e.dataTransfer;
            const files = dt?.files?.length
                ? Array.from(dt.files)
                : dt?.items?.length
                ? Array.from(dt.items)
                      .filter((it) => it.kind === "file")
                      .map((it) => it.getAsFile())
                      .filter(Boolean)
                : [];
            if (files.length) setFiles(files, "drop");
            else cfg.onError && cfg.onError("未偵測到檔案（可能是拖了資料夾）");
        });

        // input 選檔
        input.addEventListener("change", (e) => setFiles(e.target.files || [], "input"));

        // API
        return {
            getFiles: () => picked.slice(),
            clear: () => {
                picked = [];
                input.value = "";
                render();
                cfg.onChange && cfg.onChange(picked, { source: "clear", scope: scopeEl });
            },
            setFiles: (files) => setFiles(files, "api"),
            toFormData: (field = "files[]", params = {}) => {
                const f = new FormData();
                Object.entries(params).forEach(([k, v]) => f.append(k, v));
                picked.forEach((file, i) => f.append(field, file, file.name || `file_${i}`));
                return f;
            },
            destroy: () => {
                removeGlobalGuard();
            },
        };
    }
    global.EnableDragFile = EnableDragFile;
})(window);
