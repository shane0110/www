//
//
//
//
//
//
//
//
//
//
//
//
//
//
//

///////////////////////////////////////////////////////////////////////////////
console.log("License module loaded");

// 訂單相關資訊
var LicenseData = {
    object_name: "license_data",
    license_cid: "",
    product_type: "1", // 預設為0看以後需不需要
    create_time: "",
    record_state: "",
    owner_cid: "",
    agent_cid: "",
    license_begin_time: "",
    license_days: "",
    license_count: "",
    sale_amount: "",
    country: "",
    customer_name: "",
    customer_gender: "",
    customer_birthday: "",
    customer_phone: "",
    customer_postalcode: "",
    customer_address: "",
    customer_email: "",
    // "recipient_name": "",
    // "recipient_gender": "",
    // "recipient_birthday": "",
    // "recipient_phone": "",
    // "recipient_postalcode": "",
    // "recipient_address": "",
    // "recipient_email": "",
    note00: "",
};

if (typeof window._k_search_condition_type_by_owner_cid === "undefined") {
    console.log("_k_search_condition_type_by_owner_cid loaded");
    window._k_search_condition_type_by_owner_cid = "2";
}

if (typeof window._k_search_condition_type_by_agent_cid === "undefined") {
    window._k_search_condition_type_by_agent_cid = "6";
}

if (typeof window._k_search_condition_type_by_product_type === "undefined") {
    window._k_search_condition_type_by_product_type = "7";
}

if (typeof window._k_search_condition_type_like_owner_cid === "undefined") {
    window._k_search_condition_type_like_owner_cid = "12";
}

if (typeof window._k_search_condition_type_like_agent_cid === "undefined") {
    window._k_search_condition_type_like_agent_cid = "16";
}

if (typeof window._k_search_condition_type_like_product_type === "undefined") {
    window._k_search_condition_type_like_product_type = "17";
}

//_______________________________________________________________________________

//===============================================================================
// NAME :
// DESC : 訂單資料數量
//        condition_type 用什麼條件取得
//                "by_agent_cid"
//                "by_owner_cid"
//                "like_agent_cid"
//                "like_owner_cid"
//        owner_cid 或 anget_cid 傳入一個即可
//===============================================================================
function CsRequestLicenseSelectAllCount(condition_type, condition_value, b_time, e_time, callback) {
    if (condition_type == null) {
        condition_type == "";
    }
    if (condition_value == null) {
        condition_value == "";
    }

    Cyberspace.Client.SendRequest(
        "/ava_system/license/select_all_count",
        {
            condition_type: condition_type,
            condition_value: condition_value,
            b_time: b_time,
            e_time: e_time,
        },
        (error, result) => {
            if (callback) {
                // test
                // Success!
                console.log(result);
                callback(error, result);
            }
        }
    );
}

//===============================================================================
// NAME :
// DESC : 訂單資料列表
//===============================================================================
function CsRequestLicenseSelectAllRecords(condition_type, condition_value, b_time, e_time, offset, row_count, callback) {
    if (condition_type == null) {
        condition_type == "";
    }
    if (condition_value == null) {
        condition_value == "";
    }

    Cyberspace.Client.SendRequest(
        "/ava_system/license/select_all_records",
        {
            condition_type: condition_type,
            condition_value: condition_value,
            b_time: b_time,
            e_time: e_time,
            offset: offset,
            row_count: row_count,
        },
        (error, result) => {
            if (callback) {
                // test
                // Success!
                console.log(result);
                callback(error, result);
            }
        }
    );
}

//===============================================================================
// NAME :
// DESC : 訂單單筆詳細資料
//===============================================================================
function CsRequestLicenseSelectOneRecordByCID(license_cid, callback) {
    if (license_cid == null) {
        license_cid == "";
    }

    Cyberspace.Client.SendRequest(
        "/ava_system/license/select_one_record",
        {
            license_cid: license_cid,
        },
        (error, result) => {
            if (callback) {
                // test
                // Success!
                console.log(result);
                callback(error, result);
            }
        }
    );
}

//===============================================================================
// NAME :
// DESC : 新增訂單
//===============================================================================
function CsRequesLicenseInsertOneRecord(order_data, callback) {
    // 將必要欄位整理到 data；其他欄位也會一起送（如有）
    var data = {
        owner_cid: order_data.owner_cid,
        license_begin_time: order_data.license_begin_time,
        product_type: order_data.product_type,
        license_days: order_data.license_days,
        license_count: order_data.license_count,
        sale_amount: order_data.sale_amount,
        country: order_data.country,
        customer_name: order_data.customer_name,
        customer_gender: order_data.customer_gender,
        customer_birthday: order_data.customer_birthday,
        customer_phone: order_data.customer_phone,
        customer_postalcode: order_data.customer_postalcode,
        customer_address: order_data.customer_address,
        customer_email: order_data.customer_email,
        note00: order_data.note00,
    };

    // 合併可能的檔案欄位（擇一存在即可）
    if (order_data["files[]"]) data["files[]"] = order_data["files[]"];
    else if (order_data.files) data["files[]"] = order_data.files;
    else if (order_data.attachments) data["files[]"] = order_data.attachments;

    // 走你現有的 Helper（建議）
    if (Cyberspace && Cyberspace.Client && typeof Cyberspace.Client.SendFormDataWithFiles === "function") {
        Cyberspace.Client.SendFormDataWithFiles("/ava_system/license/insert_one_record", data, function (ok, result) {
            if (callback) {
                console.log(result);
                callback(ok, result);
            }
        });
        return;
    }
}

//===============================================================================
// NAME :
// DESC : 更新訂單
//===============================================================================
function CsRequesLicenseInsertOneRecord(order_data, callback) {
    if (!(Cyberspace && Cyberspace.Client && typeof Cyberspace.Client.SendFormDataWithFiles === "function")) {
        throw new Error("Cyberspace.Client.SendFormDataWithFiles is not available");
    }

    // 整理要送的欄位（可依實際需要再加）
    var data = {
        owner_cid: order_data.owner_cid || "",
        license_begin_time: order_data.license_begin_time || "",
        product_type: order_data.product_type || "",
        license_days: order_data.license_days || "",
        license_count: order_data.license_count || "",
        sale_amount: order_data.sale_amount || "",
        country: order_data.country || "",
        customer_name: order_data.customer_name || "",
        customer_gender: order_data.customer_gender || "",
        customer_birthday: order_data.customer_birthday || "",
        customer_phone: order_data.customer_phone || "",
        customer_postalcode: order_data.customer_postalcode || "",
        customer_address: order_data.customer_address || "",
        customer_email: order_data.customer_email || "",
        note00: order_data.note00 || "",
    };

    // 取得檔案來源：files[] / files / attachments（擇一），若未帶就從 _licenseUploader 取
    var files = order_data["files[]"] || order_data.files || order_data.attachments || (window._licenseUploader && window._licenseUploader.getFiles && window._licenseUploader.getFiles());

    if (files) data["files[]"] = files;

    // Console 預覽
    (function () {
        var arr = files ? (Array.isArray(files) || files.length !== undefined ? Array.from(files) : [files]) : [];
        if (arr.length) {
            console.log(
                "[InsertOne] 附加檔案：",
                arr.map(function (f) {
                    return f && f.name;
                })
            );
        } else {
            console.log("[InsertOne] 無附加檔案");
        }
    })();

    // 只用你的 helper 送 multipart/form-data（自動處理檔案 + 參數）
    Cyberspace.Client.SendFormDataWithFiles("/ava_system/license/insert_one_record", data, function (ok, result) {
        // 成功就清空拖曳區的選檔（若使用 EnableDragFile）
        if (ok && window._licenseUploader && typeof window._licenseUploader.clear === "function") {
            window._licenseUploader.clear();
        }
        if (typeof callback === "function") callback(ok, result);
    });
}

//===============================================================================
// NAME :
// DESC : 取消訂單
//===============================================================================
// function CsRequestLicenseDeleteOneRecord(license_cid, callback) {
//     Cyberspace.Client.SendRequest(
//         "/ava_system/license/delete_one_record_record",
//         {
//             license_cid: license_cid,
//         },
//         (error, result) => {
//             if (callback) {
//                 // test
//                 // Success!
//                 console.log(result);
//                 callback(error, result);
//             }
//         }
//     );
// }
