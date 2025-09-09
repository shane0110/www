//  各種常用 呼叫 function
//
//
//
//
//
//
//
//
//document.write( '<scr' + 'ipt type="text/javascript" src="sdk.util.js" ></scr' + 'ipt>' );
//var download_link = 'http://192.168.0.8/cymmercebiz';
//var download_link = 'http://35.201.220.98/cymmercebiz';
//var download_link = 'http://127.0.0.1/cymmercebiz';
var download_link = Get_Download_Link();
const request_timeout = 30000 * 10;

function Get_Download_Link() {
    var currentLocation = window.location;
    switch (new URL(currentLocation).hostname) {
        case "127.0.0.1":
            return "http://127.0.0.1:5500";
    }
}

var Cyberspace = window.Cyberspace || {};
Cyberspace.Client = new (function () {
    //var _hostname = "http://191.101.0.188:8023"; // Empia 測服
    var _hostname = "https://lms.narvitech.com/orbital/"; // Empia 測服 SSL
    //var _hostname = "http://192.168.0.8:8080";     // 開發
    //var _hostname = "http://127.0.0.1:8023"; // 開發 orbital
    //var _hostname = "http://127.0.0.1:8025"; // 開發 edgehub

    var self = this;

    this.getSessionToken = function () {
        return window.sessionStorage.getItem("session_token");
    };

    this.getUsername = function () {
        return window.sessionStorage.getItem("member_cid");
    };

    this.getTier = function () {
        return window.sessionStorage.getItem("tier");
    };

    this.getLevelUID = function () {
        return window.sessionStorage.getItem("level_uid");
    };

    this.getGroupCID = function () {
        return window.sessionStorage.getItem("group_cid");
    };

    this.getPermission = function (permissionKey) {
        return window.permission[permissionKey];
    };

    //====================================================
    //
    //====================================================
    this.setSession = async function (session_token, member_cid, tier, level_uid, groud_cid) {
        if (session_token) {
            window.sessionStorage.setItem("session_token", session_token);
        }

        if (member_cid) {
            window.sessionStorage.setItem("member_cid", member_cid);
        }

        if (tier) {
            window.sessionStorage.setItem("tier", tier);
        }

        if (level_uid) {
            window.sessionStorage.setItem("level_uid", level_uid);
        }

        if (groud_cid) {
            window.sessionStorage.setItem("groud_cid", groud_cid);
        }
    };

    //====================================================
    //
    //====================================================
    this.setPermission = async function (permissions) {
        if (permissions) {
            window.permissions = permissions;
        }
    };

    //====================================================
    //
    //====================================================
    this.clsSession = async function () {
        window.sessionStorage.removeItem("session_token");
        window.sessionStorage.removeItem("member_cid");
        window.sessionStorage.removeItem("tier");
        window.sessionStorage.removeItem("level_uid");
        window.sessionStorage.removeItem("groud_cid");
    };

    //====================================================
    // 呼叫
    // callback( bool ok?, int status or text)
    //====================================================
    this.SendRequest = async function (act, params, callback) {
        let timeout_ms = request_timeout;
        const controller = new AbortController();
        const signal = controller.signal;
        const timeout = setTimeout(() => {
            controller.abort();
        }, timeout_ms);

        const url = _hostname + act;

        // 插入 session_token
        const session_token = self.getSessionToken();
        if (session_token) {
            params.session_token = session_token;
        }

        // 避免 Unicode 混亂與非法字元，強制 normalize
        for (const key in params) {
            if (typeof params[key] === "string") {
                params[key] = params[key].normalize("NFC");
            }
        }

        // 手動 encode，替代 URLSearchParams，避免隱性錯誤
        function encodeFormData(data) {
            return Object.keys(data)
                .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
                .join("&");
        }

        const request_body = encodeFormData(params);
        console.log("[DEBUG] Request body length (bytes):", new TextEncoder().encode(request_body).length);
        console.log("[DEBUG] Request body (preview):", request_body.slice(0, 200) + "...");

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: request_body,
                credentials: "include",
                signal: signal,
            });

            for (let [key, value] of response.headers) {
                console.log(`[RESPONSE HEADER] ${key}: ${value}`);
            }

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const text = await response.text();

            try {
                callback(true, text);
            } catch (callbackError) {
                console.error("Callback error:", callbackError);
            }
        } catch (error) {
            if (error.name === "AbortError") {
                console.error("Request timed out");
            } else {
                console.error("Fetch error:", error);
            }
            try {
                callback(false, error);
            } catch (callbackError) {
                console.error("Callback error:", callbackError);
            }
            throw error;
        } finally {
            clearTimeout(timeout);
        }

        // 舊的方法
        // var request = new XMLHttpRequest();
        // request.open('POST', post_hierarchical, true);
        // request.withCredentials = true;

        // request.onload = function () {
        //     func(request.responseText);
        // };

        // // 以下各種不同傳送方式 自己選

        // // 這個是用 x-www-form-urlencoded 傳送的方式
        // request.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        // const post_query_content = new URLSearchParams();
        // Object.keys(data).forEach(key => {
        //     post_query_content.append(key, data[key]);
        // });

        // // 這個是用 raw data 傳送的方式
        // //var post_query_content = "";
        // //Object.keys(data).forEach(key => {
        // //    post_query_content = post_query_content + key + "=" + data[key] + "&";
        // //});
        // // 去掉最後一個&
        // //post_query_content = post_query_content.substring(0, post_query_content.length - 1);

        // request.send(post_query_content.toString());
    };

    //====================================================
    // 同步呼叫
    //
    //====================================================
    this.SendSyncRequest = function (act, params, callback) {
        var post_hierarchical = _hostname + act;

        var request = new XMLHttpRequest();
        request.open("POST", post_hierarchical, false);
        request.withCredentials = true;

        request.onload = function () {
            //if (request.status >= 200 && request.status < 400)
            {
                // Success!
                // console.log(request.responseText);
                callback(request.responseText);
            }
        };

        // 以下各種不同傳送方式 自己選

        // 這個是用 x-www-form-urlencoded 傳送的方式
        request.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        const post_query_content = new URLSearchParams();
        post_query_content.append("cs_token", getToken());
        Object.keys(params).forEach((key) => {
            post_query_content.append(key, params[key]);
        });

        // 這個是用 raw data 傳送的方式
        //var post_query_content = "";
        //Object.keys(data).forEach(key => {
        //    post_query_content = post_query_content + key + "=" + data[key] + "&";
        //});
        // 去掉最後一個&
        //post_query_content = post_query_content.substring(0, post_query_content.length - 1);

        request.send(post_query_content.toString());
    };

    /**
     * SendFormDataWithFiles
     * @param {string} act - API 路徑，例如 "/upload"
     * @param {Object} files - 參數 + 檔案，格式：
     *   {
     *     userId: "12345",                  // 一般參數
     *     note: "測試",                      // 一般參數
     *     file1: File | "檔案路徑01",        // 檔案
     *     file2: File | "檔案路徑02"         // 檔案
     *   }
     * @param {Function} callback - (success:boolean, result:any) => void
     */

    //// 1) 多檔（Array 或 FileList 都可）
    //api.SendFormDataWithFiles(
    //    "/api/license/upload",
    //    {
    //        owner_cid: "A123",
    //        license_begin_time: "2025-08-24",
    //        "files[]": uploader.getFiles(), // Array<File>
    //        note00: "測試備註",
    //    },
    //    (ok, res) => {
    //        /* ... */
    //    }
    //);
    //
    //// 2) 混合一般欄位 + 單檔
    //api.SendFormDataWithFiles(
    //    "/api/license/upload",
    //    {
    //        product_type: "cast",
    //        sale_amount: 5000,
    //        file: singleFile, // File
    //    },
    //    cb
    //);
    //// 3) 巢狀資料會自動 JSON.stringify
    //api.SendFormDataWithFiles(
    //    "/api/license/upload",
    //    {
    //        meta: { a: 1, b: true }, // => "{"a":1,"b":true}"
    //        "files[]": fileListFromInput, // FileList
    //    },
    //    cb
    //);

    // 用一個物件 data，裡面既可放一般參數，也可放 File/Blob/FileList/Array
    this.SendFormDataWithFiles = async function (act, data, callback) {
        const timeout_ms = request_timeout;
        const controller = new AbortController();
        const { signal } = controller;
        const timeout = setTimeout(() => controller.abort(), timeout_ms);

        const url = _hostname + act;

        const formData = new FormData();

        // 不改動呼叫端的 data，這裡單獨 append session_token
        const session_token = self.getSessionToken && self.getSessionToken();
        if (session_token) formData.append("session_token", session_token);

        // 工具：判斷型別
        const isFile = (v) => typeof File !== "undefined" && v instanceof File;
        const isBlob = (v) => typeof Blob !== "undefined" && v instanceof Blob;
        const isFileList = (v) => typeof FileList !== "undefined" && v instanceof FileList;

        // 工具：安全 append（支援 Array / FileList）
        function appendField(key, val) {
            if (val == null) return; // 跳過 null/undefined

            // 多值：Array 或 FileList → 重複同名欄位 append
            if (Array.isArray(val) || isFileList(val)) {
                Array.from(val).forEach((item, i) => appendField(key, item));
                return;
            }

            // 檔案：File / Blob
            if (isFile(val) || isBlob(val)) {
                formData.append(key, val, val.name || key);
                return;
            }

            // 物件：轉成 JSON（避免 [object Object]）
            if (typeof val === "object") {
                formData.append(key, JSON.stringify(val));
                return;
            }

            // 其餘（字串/數字/布林）：正規化後當成文字
            if (typeof val === "string") {
                formData.append(key, val.normalize("NFC"));
            } else {
                formData.append(key, String(val));
            }
        }

        // 把 data 的每個欄位 append 進去
        if (data && typeof data === "object") {
            Object.keys(data).forEach((key) => appendField(key, data[key]));
        }

        for (const [k, v] of formData.entries()) {
            console.log("[FD]", k, v instanceof File ? `${v.name} (${v.size})` : v);
        }

        try {
            const response = await fetch(url, {
                method: "POST",
                body: formData, // 千萬不要自己設 Content-Type
                //credentials: "include", // ← 一定要加回來
                signal,
            });

            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const text = await response.text();

            try {
                callback?.(true, text);
            } catch (e) {
                console.error("Callback error:", e);
            }
        } catch (error) {
            if (error.name === "AbortError") console.error("Request timed out");
            else console.error("Fetch error:", error);
            try {
                callback?.(false, error);
            } catch (e) {
                console.error("Callback error:", e);
            }
            throw error;
        } finally {
            clearTimeout(timeout);
        }
    };

    //====================================================
    // 登入
    //
    //====================================================
    // this.Login = function (in_username, in_password, callback_func) {
    //     var PostString = _hostname + 'login';
    //     var request = new XMLHttpRequest();
    //     request.open('POST', PostString, true);
    //     request.withCredentials = true;
    //     request.onload = function () {
    //         if (request.status >= 200 && request.status < 400) {
    //             // test
    //             var sessionid = request.getResponseHeader("X-CsSession");

    //             result = StringToJson(request.responseText);
    //             if (result.errno == 1) {
    //                 window.sessionStorage.setItem('session_uid', parseInt(result.session_uid));
    //                 window.sessionStorage.setItem('permission', result.permission);
    //                 window.sessionStorage.setItem('group_uid', result.group_uid);
    //                 window.sessionStorage.setItem('member_cid', in_username);
    //                 window.sessionStorage.setItem('language', result.lang);
    //             }
    //             else {
    //                 window.sessionStorage.removeItem('session_uid');
    //                 window.sessionStorage.removeItem('permission');
    //                 window.sessionStorage.removeItem('group_uid');
    //                 window.sessionStorage.removeItem('member_cid');
    //                 window.sessionStorage.setItem('language', result.lang);
    //             }

    //             // Success!
    //             console.log(request.responseText);
    //             callback_func(result);
    //         }
    //     };
    //     let formdata = new FormData();
    //     formdata.append('member_cid', in_username);
    //     formdata.append('password', in_password);
    //     request.send(formdata);
    // };

    //====================================================
    // 執行資料庫
    //
    //====================================================
    this.DBExecute = function (in_querystring, callback_func) {
        var PostString = _hostname + "database_execute";
        $.post(
            PostString,
            {
                sessionid: this.GetSessionUid(),
                querystring: in_querystring,
            },
            function (result) {
                //result = [["1", "Haparinnkusu", "SaLafe", "", "1", "莎樂菲", "Launch Cart", ""]];
                //result = [["1", "Haparinnkusu", "SaLafe", "", "1", "èŽŽæ¨‚è²", "Launch Cart", ""]];
                //var result_array = result;//[["1", "Haparinnkusu", "SaLafe", "", "1", "莎樂菲", "Launch Cart", ""]];
                //var result_array = StringToArray(result);
                result = StringToJson(result);
                //result = StringToJson(result[0][0]);
                callback_func(result);
            }
        );
    };

    //====================================================
    // 執行上傳 files
    //
    //====================================================
    this.UploadFiles = function (act, files, callback_func) {
        let url = _hostname + act;
        let request = new XMLHttpRequest();
        let formdata = new FormData();
        formdata.append("session_token", this.getSessionToken());

        request.open("POST", url, true);
        request.withCredentials = true;

        request.onreadystatechange = function () {
            if (request.readyState == 4 && request.status == 200) {
                // Every thing ok, file uploaded
                console.log(request.responseText); // handle response.
                callback_func(request.responseText);
            }
        };

        for (let i = 0; i < files.length; i++) {
            formdata.append(i, files[i]); // 因為後端會按照key排序，固前端先排序過否則照原本傳入的檔名排序可能會導致輸入輸入的順序對不起來
        }

        request.send(formdata);
    };

    //====================================================
    // 執行上傳 formdata
    //
    // var formdata = new FormData();
    // formdata.append( field_name, data(string or file) );
    //====================================================
    this.UploadFroms = function (act, forms, callback_func) {
        var url = _hostname + act;
        var request = new XMLHttpRequest();
        //var fd = new FormData();
        request.open("POST", url, true);
        request.withCredentials = true;

        request.onreadystatechange = function () {
            if (request.readyState == 4 && request.status == 200) {
                // Every thing ok, file uploaded
                console.log(request.responseText); // handle response.
                callback_func(request.responseText);
            }
        };

        request.send(forms);
    };
})();
