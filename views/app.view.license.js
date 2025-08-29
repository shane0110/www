// i18n
(function () {
    renderTemplate("zh-tw", "app");
})();

/* 列表欄位與每頁筆數 */
let key_license_list_info = ["create_time", "license_begin_time", "license_days", "license_count", "note00"];
const def_rows_per_page = 10;

/* 切頁 */
function GotoPageLicenseSelectAll() {
    LicenseSelectAll();
    change_page("page01");
}
function GotoPageLicenseInsertOne() {
    setInputDate(new Date(), "license_insert-license_begin_time");
    change_page("page02");
}
function GotoPageLicenseUpdateOne(license_cid) {
    LicenseSelectOne(license_cid);
    change_page("page03");
}

/* （略）LicenseSelectAll、LicenseSelectOne 與 LicenseUpdateOne 保持既有實作 … */
function LicenseSelectAll() {
    // 搜尋條件
    // 哪一種條件
    let condition_type = document.getElementById("license_list-input_search_field").value;
    // 條件的內容
    let condition_value = document.getElementById("license_list-input_search_value").value;

    // 預設是 代理人的編碼
    if (condition_value == "") {
        // 設為 搜尋代理人的編碼
        condition_type = _k_search_condition_type_by_agent_cid;
    }

    const b_time = document.getElementById("license_list-begin_time");
    const e_time = document.getElementById("license_list-end_time");

    // 開啟loading dialog
    VisibleLoaderElement(false);

    setTimeout(function () {
        CsRequestLicenseSelectAllCount(condition_type, condition_value, b_time.value, e_time.value, function (ok, result) {
            // 關閉loading dialog
            VisibleLoaderElement(false);

            if (!ok) {
                alert("request error");
                return;
            }

            let json_object = JSON.parse(result); // 解析 JSON

            //   loadingBox.hide()
            //loadingWater.style.visibility = 'hidden'
            if (show_errno(json_object.errno) != "") {
                return;
            }

            // 把結果填入表格中
            //let member_table_grid = document.getElementById('member_list-member_information');
            let license_table_page = document.getElementById("license_list-list_pagination");
            if (license_table_page) {
                tablepage_d(license_table_page, def_rows_per_page, json_object.count, function (now_index, count_of_page) {
                    // 動態 取得 分頁內的資料
                    CsRequestLicenseSelectAllRecords(condition_type, condition_value, b_time.value, e_time.value, now_index, count_of_page, function (ok, result) {
                        let json_object = JSON.parse(result); // 解析 JSON
                        let json_tablesi = json_object.records;
                        let field_count = Object.keys(json_tablesi).length;
                        if (field_count == 0) {
                        } else {
                            // 過濾產品 現在只要看到哪種產品就好
                            {
                                let product_type = window.sessionStorage.getItem("product_type");
                                json_tablesi = filterablesiByFieldValue(json_tablesi, "product_type", product_type);
                            }

                            let tableii = TablesiToTableii(key_license_list_info, json_tablesi);
                            //element_table.innerHTML = "";
                            var element_table = document.getElementById("license_list-list_information");
                            create_Json2DArrayToTable(element_table, tableii);
                            {
                                let tbody = element_table.querySelectorAll("tbody");
                                if (tbody) {
                                    console.log(tbody instanceof HTMLElement); // 應該輸出 true
                                    let rows = tbody[0].querySelectorAll("tr"); // 只選 tbody 內的 tr
                                    rows.forEach((row) => {
                                        let text = row.cells[0].textContent; // 取得文字內容

                                        // 在最前插入一個編輯按鈕
                                        {
                                            let newCell = document.createElement("td");
                                            newCell.innerHTML = '<button class="link_text" onclick="GotoPageLicenseUpdateOne(\'' + text + "')\" >" + '<i class="iconfont">&#xe764</i>' + "</button>";
                                            row.insertBefore(newCell, row.cells[0]); // 插入到最前面
                                        }
                                        // 插入到期日
                                        {
                                            let newCell = document.createElement("td");
                                            const begin_time = new Date(row.cells[2].textContent);
                                            const license_days = parseInt(row.cells[3].textContent, 10);
                                            let end_day = DateAdd("d", license_days, begin_time);
                                            if (license_days != 0) {
                                                end_day = SetToEndOfDay(end_day);
                                            }
                                            newCell.innerHTML = FormatDateTime(end_day);
                                            row.insertBefore(newCell, row.cells[4]); // 插入到最前面
                                        }

                                        // 插入到期狀態
                                        {
                                            let newCell = document.createElement("td");
                                            const end_time = new Date(row.cells[4].textContent);
                                            if (IsAfterToday(end_time)) {
                                                newCell.innerHTML = window.localeData.license.active;
                                            } else {
                                                newCell.innerHTML = "<span style='color:red'>" + window.localeData.license.expired + "</span>";
                                                //
                                            }

                                            row.insertBefore(newCell, row.cells[5]); // 插入到最前面
                                        }

                                        // 插入授權數量
                                        {
                                            let newCell = document.createElement("td");
                                            newCell.innerHTML = "";
                                            row.insertBefore(newCell, row.cells[7]); // 插入到最前面
                                        }

                                        // 插入備註
                                        {
                                            //let newCell = document.createElement("td");
                                            //newCell.innerHTML = "";
                                            //row.insertBefore(newCell, row.cells[8]); // 插入到最前面
                                        }

                                        // 插入dashboard
                                        {
                                            let newCell = document.createElement("td");
                                            newCell.innerHTML = "";
                                            row.insertBefore(newCell, row.cells[9]); // 插入到最前面
                                        }
                                    });
                                }
                            }
                        }
                        //**** 分頁的地方
                        //tablepage_s($("#transaction_list-span-show_transaction_pagination"), show_page_count);
                    });
                });
            }
        });
    }, 500);
}

function LicenseSelectOne(license_cid) {
    // 開啟loading dialog
    VisibleLoaderElement(true);

    setTimeout(function () {
        CsRequestLicenseSelectOneRecordByCID(license_cid, function (ok, result) {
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

            // 填入初始資料
            {
                let record = json_object.records;
                document.getElementById("license_update-license_cid").value = record.license_cid[0];
                document.getElementById("license_update-create_time").value = record.create_time[0].split(" ")[0];
                document.getElementById("license_update-product_type").value = record.product_type[0].split(" ")[0];
                document.getElementById("license_update-agent_cid").value = record.agent_cid[0];
                document.getElementById("license_update-owner_cid").value = record.owner_cid[0];
                document.getElementById("license_update-license_Key").value = record.license_key[0];
                document.getElementById("license_update-license_begin_time").value = record.license_begin_time[0].split(" ")[0];
                document.getElementById("license_update-license_days").value = record.license_days[0];
                document.getElementById("license_update-license_count").value = record.license_count[0];
                document.getElementById("license_update-sale_amount").value = record.sale_amount[0];
                document.getElementById("license_update-country").value = record.country[0];
                document.getElementById("license_update-customer_name").value = record.customer_name[0];
                document.getElementById("license_update-customer_gender").value = record.customer_gender[0];
                document.getElementById("license_update-customer_birthday").value = record.customer_birthday[0];
                document.getElementById("license_update-customer_phone").value = record.customer_phone[0];
                document.getElementById("license_update-customer_postalcode").value = record.customer_postalcode[0];
                document.getElementById("license_update-customer_address").value = record.customer_address[0];
                document.getElementById("license_update-customer_email").value = record.customer_email[0];
                document.getElementById("license_update-note00").value = record.note00[0];
            }
        });
    }, 500);
}

/* 新增：按「確認」送欄位 + 檔案（若有） */
function LicenseInsertOne() {
    var license_data = Object.create(LicenseData);
    license_data.owner_cid = document.getElementById("license_insert-owner_cid").value;
    license_data.owner_cid.record_state = 1;
    license_data.license_begin_time = document.getElementById("license_insert-license_begin_time").value;
    license_data.product_type = document.getElementById("license_insert-product_type").value;
    license_data.license_days = document.getElementById("license_insert-license_days").value;
    license_data.license_count = document.getElementById("license_insert-license_count").value;
    license_data.sale_amount = document.getElementById("license_insert-sale_amount").value;
    license_data.country = document.getElementById("license_insert-country").value;
    license_data.customer_name = document.getElementById("license_insert-customer_name").value;
    license_data.customer_gender = document.getElementById("license_insert-customer_gender").value;
    license_data.customer_birthday = document.getElementById("license_insert-customer_birthday").value;
    license_data.customer_phone = document.getElementById("license_insert-customer_phone").value;
    license_data.customer_postalcode = document.getElementById("license_insert-customer_postalcode").value;
    license_data.customer_address = document.getElementById("license_insert-customer_address").value;
    license_data.customer_email = document.getElementById("license_insert-customer_email").value;
    license_data.note00 = document.getElementById("license_insert-note00").value;

    // 取目前選擇的檔案
    var files = (window._licenseUploader && window._licenseUploader.getFiles && window._licenseUploader.getFiles()) || [];

    // 組 payload：沒有檔案就不放 files[]
    var payload = Object.assign({}, license_data);
    if (files.length > 0) payload["files[]"] = files; // ← 保持這行

    console.log("[LicenseInsertOne] 將送出：", {
        fields: license_data,
        files: files.map((f) => `${f.name} (${f.type || ""}, ${f.size}B)`),
    });

    VisibleLoaderElement(true);
    setTimeout(function () {
        CsRequesLicenseInsertOneRecord(payload, function (ok, result) {
            VisibleLoaderElement(false);
            if (!ok) return alert("request error");

            var json_object;
            try {
                json_object = JSON.parse(result);
            } catch (e) {
                console.error("JSON parse error:", e, "raw:", result);
                return alert("response parse error");
            }

            if (show_errno(json_object.errno) !== "") return;

            // 成功後清除檔案
            if (window._licenseUploader && window._licenseUploader.clear) window._licenseUploader.clear();

            alert(GetLocalData("common.success"));
        });
    }, 500);
}

function LicenseUpdateOne() {
    var license_data = Object.create(LicenseData);
    license_data.license_cid = document.getElementById("license_update-license_cid").value;
    license_data.record_state = document.getElementById("license_update-record_state").value;
    license_data.license_begin_time = document.getElementById("license_update-license_begin_time").value;
    license_data.license_days = document.getElementById("license_update-license_days").value;
    license_data.license_count = document.getElementById("license_update-license_count").value;
    license_data.sale_amount = document.getElementById("license_update-sale_amount").value;
    license_data.country = document.getElementById("license_update-country").value;
    license_data.customer_gender = document.getElementById("license_update-customer_gender").value;
    license_data.customer_birthday = document.getElementById("license_update-customer_birthday").value;
    license_data.customer_phone = document.getElementById("license_update-customer_phone").value;
    license_data.customer_postalcode = document.getElementById("license_update-customer_postalcode").value;
    license_data.customer_email = document.getElementById("license_update-customer_email").value;
    license_data.note00 = document.getElementById("license_update-note00").value;

    VisibleLoaderElement(true);
    setTimeout(function () {
        CsRequesLicenseUpdateOneRecord(license_data, function (ok, result) {
            // 關閉loading dialog
            VisibleLoaderElement(false);

            if (!ok) {
                alert("request error");
                return;
            }

            let json_object = JSON.parse(result); // 解析 JSON

            //   loadingBox.hide()
            //loadingWater.style.visibility = 'hidden'
            if (show_errno(json_object.errno) != "") {
                return;
            }

            LicenseSelectOne(json_object.license_cid);
            alert(GetLocalData("common.success"));
        });
    }, 500);
}

/* 頁面啟動 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("License DOMContentLoaded");
    showTemplate("app");

    // 初始化拖曳/點選（使用你 lib.js 的 EnableDragFile）
    try {
        window._licenseUploader = EnableDragFile({
            scope: "#page02",
            cssScope: "#page02",
            dropzone: "#dropzone",
            fileInput: "#fileInput",
            listEl: "#fileList",
            accept: (f) => f.size <= 50 * 1024 * 1024,
            maxFiles: 50,
            onChange: (files, meta) => {
                const names = Array.from(files).map((f) => f.name);
                const how = meta && meta.source === "drop" ? "拖曳" : "選擇";
                console.log(`${how} [ ${names.join(", ")} ] 成功`);
            },
            onError: (msg) => console.error("[uploader:error]", msg),
        });

        const btnClear = document.querySelector("#page02 #btnClear");
        if (btnClear) btnClear.addEventListener("click", () => window._licenseUploader?.clear?.());
    } catch (e) {
        console.warn("[Upload init] skipped:", e);
    }

    // 預設資料（組織、查詢期間）
    {
        let group_cid = window.sessionStorage.getItem("group_cid");
        if (!IsValidString(group_cid)) {
            alert(window.localeData.warring.no_group_cid);
            change_page("home.html");
            return;
        }
        document.getElementById("license_list-input_search_field").value = _k_search_condition_type_by_owner_cid;
        document.getElementById("license_list-input_search_value").value = group_cid;
        document.getElementById("license_insert-owner_cid").value = group_cid;
    }

    const BDate = DateAdd("m", -3, new Date());
    const EDate = new Date();
    document.getElementById("license_list-begin_time").value = BDate.toLocaleDateString("sv-SE");
    document.getElementById("license_list-end_time").value = EDate.toLocaleDateString("sv-SE");

    // 綁定按鈕
    document.getElementById("license_list-button-search")?.addEventListener("click", () => LicenseSelectAll());
    document.getElementById("license_insert-button-ok")?.addEventListener("click", () => LicenseInsertOne());
    document.getElementById("license_update-button-ok")?.addEventListener("click", () => LicenseUpdateOne());
    document.getElementById("license_list-button-gotopage_insert")?.addEventListener("click", () => GotoPageLicenseInsertOne());
    document.getElementById("license_insert-button-cancel")?.addEventListener("click", () => GotoPageLicenseSelectAll(""));
    document.getElementById("license_update-button-cancel")?.addEventListener("click", () => GotoPageLicenseSelectAll(""));

    // 預設載入清單
    GotoPageLicenseSelectAll();
});
