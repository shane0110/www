//=============================================================================
//
// DESC: 2025-02-09
//       替代 document.write
//       這樣可以避免破壞 DOM 結構，也更符合現代最佳實踐
//=============================================================================
// 絕對路徑
function WriteIncludeAbsoluteStyle(inc_file) {
    let link = document.createElement("link");
    link.rel = "stylesheet";
    nav_link.type = "text/css";
    link.href = inc_file;

    document.head.appendChild(link);
}

function WriteIncludeAbsoluteScript(inc_file) {
    let script = document.createElement("script");
    script.src = inc_file;
    script.type = "text/javascript";
    script.defer = true;

    script.onload = function () {
        console.log("✅ 成功載入 organization module");
        // 你可以在這裡手動初始化，例如：
        // if (window.initOrganization) window.initOrganization();
    };

    script.onerror = function (e) {
        console.error("❌ 無法載入 organization module", e);
    };

    document.head.appendChild(script);
}

// 相對路徑 相對於目前執行到的cs檔案
function WriteIncludeRelativeStyle(inc_file) {
    let work_dir = document.currentScript.src;
    work_dir = work_dir.substring(0, work_dir.lastIndexOf("/"));

    let link = document.createElement("link");
    link.rel = "stylesheet";
    nav_link.type = "text/css";
    link.href = work_dir + "/" + inc_file;

    document.head.appendChild(link);
}

function WriteIncludeRelativeScript(inc_file) {
    let work_dir = document.currentScript.src;
    work_dir = work_dir.substring(0, work_dir.lastIndexOf("/"));

    let script = document.createElement("script");
    script.src = work_dir + "/" + inc_file;
    script.type = "text/javascript";

    script.onload = function () {
        console.log("✅ 成功載入 organization module");
        // 你可以在這裡手動初始化，例如：
        // if (window.initOrganization) window.initOrganization();
    };

    script.onerror = function (e) {
        console.error("❌ 無法載入 organization module", e);
    };

    document.head.appendChild(script);
}

//=============================================================================
//
//
//=============================================================================
function setCookie(name, value, sec) {
    var expires = "";
    var days = 30; //此 cookie 將被保存 30 天
    var date = new Date();
    if (sec) {
        date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000); // ) removed
    } else {
        date.setTime(date.getTime() + sec * 1000); // ) removed
    }
    expires = "; expires=" + date.toGMTString(); // + added
    document.cookie = name + "=" + value + expires + ";path=/"; // + and " added
}

//=============================================================================
//
//
//=============================================================================
function getCookie(cookie_name) {
    var name = cookie_name + "=";
    var decodedCookie = decodeURIComponent(document.cookie);
    var ca = decodedCookie.split(";");
    for (var i = 0; i < ca.length; i++) {
        var c = ca[i];
        while (c.charAt(0) == " ") {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

//=============================================================================
//
// List all name/value pairs in a table
//=============================================================================
function listCookiesOnConsole() {
    const cookies = document.cookie;
    console.log("Current Cookies:", cookies);
}

//=============================================================================
//
// List all name/value pairs in a table
//=============================================================================
function listCookiesOnDocument() {
    document.writeln("<p><b>原始 Cookie 字串：<p></b><center><font color=green>" + document.cookie + "</font></center>");
    document.writeln("<p><b>拆解後的 name/value：</b>");
    document.writeln("<table border=1 align=center>");
    document.writeln("<tr><th>Name<th>Value");
    cookieArray = document.cookie.split(";");
    for (var i = 0; i < cookieArray.length; i++) {
        thisCookie = cookieArray[i].split("=");
        cookieName = unescape(thisCookie[0]);
        cookieValue = unescape(thisCookie[1]);
        document.writeln("<tr><td><font color=red>" + cookieName + "</font><td><font color=green>" + cookieValue + "</font>");
    }
    document.writeln("</table>");
}

//=============================================================================
//
// Show the cookie string
//=============================================================================
function listCookiesOnAlert() {
    alert(document.cookie);
}

//=============================================================================
//
// Delete all cookies
//=============================================================================
function deleteAllCookie() {
    var cookieArray = document.cookie.split(";");
    for (var i = 0; i < cookieArray.length; i++) {
        thisCookie = cookieArray[i].split("=");
        cookieName = unescape(thisCookie[0]);
        delCookie(cookieName);
    }
}

//=============================================================================
//
//
//=============================================================================
function clsCookie(cname) {
    var keys = document.cookie.match(/[^ =;]+(?=\=)/g);
    if (keys) {
        for (var i = keys.length; i--; ) document.cookie = keys[i] + "=0;expires=" + new Date(0).toUTCString();
    }
}

//=============================================================================
//
//
//=============================================================================
function getCookieValueByIndex(startIndex) {
    var endIndex = document.cookie.indexOf(";", startIndex);
    if (endIndex == -1) endIndex = document.cookie.length;
    return unescape(document.cookie.substring(startIndex, endIndex));
}

//=============================================================================
//  將server傳的json字串 轉換成 物件
//  OK
//============================================== ===============================
function StringToJson(string) {
    if (typeof string === "object") {
        return string;
    }
    //return JSON.parse(string);
    string = string.replace(/\\n/g, "\\n").replace(/\\'/g, "\\'").replace(/\\"/g, '\\"').replace(/\\&/g, "\\&").replace(/\\r/g, "\\r").replace(/\\t/g, "\\t").replace(/\\b/g, "\\b").replace(/\\f/g, "\\f");
    // remove non-printable and other non-valid JSON chars
    string = string.replace(/[\u0000-\u0019]+/g, "");
    // console.log( string );
    //eval('var data=' + string + ';');
    try {
        var result = JSON.parse(string);
        //check_errno( result.errno );

        return result;
        // NOTE: As of jQuery 3.0, $.parseJSON is deprecated.
        //       To parse JSON objects, use the native JSON.parse method instead.
    } catch (e) {
        return null;
    }
}

// //=============================================================================
// // 隨機傳回一種頁面切換的方式
// //
// //=============================================================================
// function RandonDataTrabsition() {
//     var fi = Math.round(Math.random() * 9)
//     switch (fi) {
//         case 0:
//             return 'fade'
//         case 1:
//             return 'flip'
//         case 2:
//             return 'flow'
//         case 3:
//             return 'pop'
//         case 4:
//             return 'slide'
//         case 5:
//             return 'slidedown'
//         case 6:
//             return 'slidefade'
//         case 7:
//             return 'slideup'
//         case 8:
//             return 'trun'
//     }
//     return 'none'
// }

// function change_page_random(page) {
//     // var mm = 'none'
//     // var fi = Math.round(Math.random() * 9)
//     // switch (fi) {
//     //     case 0:
//     //         mm = 'fade'
//     //         break
//     //     case 1:
//     //         mm = 'flip'
//     //         break
//     //     case 2:
//     //         mm = 'flow'
//     //         break
//     //     case 3:
//     //         mm = 'pop'
//     //         break
//     //     case 4:
//     //         mm = 'slide'
//     //         break
//     //     case 5:
//     //         mm = 'slidedown'
//     //         break
//     //     case 6:
//     //         mm = 'slidefade'
//     //         break
//     //     case 7:
//     //         mm = 'slideup'
//     //         break
//     //     case 8:
//     //         mm = 'trun'
//     //         break
//     // }

//     $.mobile.pageContainer.pagecontainer('change', page, {
//         transition: RandonDataTrabsition(),
//         changeHash: false,
//     })
// }

//=============================================================================
//
//
//=============================================================================
function decodeUtf8(bytes) {
    var s = "";
    var i = 0;
    while (i < bytes.length) {
        var c = bytes[i++];
        if (c > 127) {
            if (c > 191 && c < 224) {
                if (i >= bytes.length) throw "UTF-8 decode: incomplete 2-byte sequence";
                c = ((c & 31) << 6) | (bytes[i] & 63);
            } else if (c > 223 && c < 240) {
                if (i + 1 >= bytes.length) throw "UTF-8 decode: incomplete 3-byte sequence";
                c = ((c & 15) << 12) | ((bytes[i] & 63) << 6) | (bytes[++i] & 63);
            } else if (c > 239 && c < 248) {
                if (i + 2 >= bytes.length) throw "UTF-8 decode: incomplete 4-byte sequence";
                c = ((c & 7) << 18) | ((bytes[i] & 63) << 12) | ((bytes[++i] & 63) << 6) | (bytes[++i] & 63);
            } else throw "UTF-8 decode: unknown multibyte start 0x" + c.toString(16) + " at index " + (i - 1);
            ++i;
        }

        if (c <= 0xffff) s += String.fromCharCode(c);
        else if (c <= 0x10ffff) {
            c -= 0x10000;
            s += String.fromCharCode((c >> 10) | 0xd800);
            s += String.fromCharCode((c & 0x3ff) | 0xdc00);
        } else throw "UTF-8 decode: code point 0x" + c.toString(16) + " exceeds UTF-16 reach";
    }
    return s;
}

//=============================================================================
//
// 數字左邊補0
//=============================================================================
function padLeft(str, len) {
    str = "" + str;
    return str.length >= len ? str : new Array(len - str.length + 1).join("0") + str;
}

//=============================================================================
//
// 數字右邊補0
//=============================================================================
function padRight(str, lenght) {
    if (str.length >= lenght) return str;
    else return padRight(str + "0", lenght);
}

//=============================================================================
//
// 轉換 Date 物件成字串
//=============================================================================
function DateToString(date) {
    return date.getFullYear() + "-" + (date.getMonth() + 1) + "-" + date.getDate();
}

function DateMonthToString(date) {
    var mm = date.getMonth() + 1;

    return date.getFullYear() + "-" + ((mm > 9 ? "" : "0") + mm);
}

//=============================================================================
//
// 取得該月的最後一天
//=============================================================================
function GetLastDayOfMonth(date) {
    var end_date = new Date(date.getTime());
    //將月份移至下個月份
    end_date.setMonth(end_date.getMonth() + 1);
    //設定為下個月份的第一天
    end_date.setDate(1);
    //將日期-1為當月的最後一天
    end_date.setDate(end_date.getDate() - 1);
    return end_date;
}

//=============================================================================
//
// 判斷selected options的值，null回傳0
//=============================================================================
function CheckOptionsValue(options) {
    if (options == "") options = 0;

    return options;
}

//=============================================================================
//
// 限制input輸入的按鍵，只允許數字
//=============================================================================
function number_only(e) {
    if (
        !(
            (
                (e.keyCode > 95 && e.keyCode < 106) || // 九宮格數字
                (e.keyCode > 47 && e.keyCode < 58) || // 直式數字
                e.keyCode === 8 || // backspace
                e.keyCode === 32 || // 空白鍵....
                (e.keyCode > 36 && e.keyCode < 41) || // 上下左右
                (e.keyCode > 111 && e.keyCode < 124) || // F1~F12
                e.keyCode === 17 || // Ctrl
                e.keyCode === 65 || // A
                e.keyCode === 67 || // C
                e.keyCode === 86 || // V
                e.keyCode === 88 || // X
                e.keyCode === 90 || // Z
                e.keyCode === 89
            ) // Y
        )
    ) {
        return false;
    }
}

//=============================================================================
//
// DESC: 容器轉換
//       把一個 tablesi{ "col01": [ "a0", "a1", .... ], "col02": [ "b0", "b1", .... ] ....} 依照 key_order 的順序與欄位
//       轉換成 { [  "a0", "b0", .... ], [  "a1", "b1", .... ]}
//=============================================================================
function TablesiToTableii(key_order, tablesi) {
    // 初始化 tableii 為空陣列
    let tableii = [];

    if (!key_order.length) return tableii; // 若 key_order 為空，直接回傳空陣列

    // 計算 tableii 需要的行數（tablesi 中最大的陣列長度）
    let max_rows = 0;
    for (const key of key_order) {
        if (tablesi.hasOwnProperty(key)) {
            max_rows = Math.max(max_rows, tablesi[key].length);
        }
    }

    // 先確保 tableii 有足夠的行
    tableii = Array.from({ length: max_rows }, () => Array(key_order.length).fill(null));

    // 遍歷 key_order，把 tablesi[key_order[x]][y] 放到 tableii[y][x]
    for (let x = 0; x < key_order.length; x++) {
        const key = key_order[x];
        if (tablesi.hasOwnProperty(key)) {
            const col_data = tablesi[key];
            for (let y = 0; y < col_data.length; y++) {
                tableii[y][x] = col_data[y];
            }
        }
    }
    return tableii;
}

//=============================================================================
//
// DESC: 根據指定欄位的值過濾資料
//       例如: filterTableByFieldValue(data, "status", "active")
//=============================================================================
function filterablesiByFieldValue(data, filterField, targetValue) {
    const length = data[filterField]?.length;
    if (!length) return {};

    // 1️⃣ 找出符合條件的 index
    const validIndexes = [];
    for (let i = 0; i < length; i++) {
        if (data[filterField][i] === targetValue) {
            validIndexes.push(i);
        }
    }

    // 2️⃣ 依據 index 過濾所有欄位資料
    const filtered = {};
    for (const key in data) {
        if (Array.isArray(data[key])) {
            filtered[key] = validIndexes.map((i) => data[key][i]);
        }
    }

    return filtered;
}

//=============================================================================
//
//
//=============================================================================
const strToBool = (str) => str === "1";

//=============================================================================
//
// DESC: 把 Date 物件轉換成字串 YYYY-MM-DD
//=============================================================================
function setInputDate(date, inputId) {
    const dateString = date.toISOString().slice(0, 10);
    document.getElementById(inputId).value = dateString;
}

//=============================================================================
//
// DESC: 隨機產生顏色值
//=============================================================================
function getRandomColorRGB(alpha) {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const a = alpha;
    return `rgb(${r}, ${g}, ${b}, ${a})`;
}

//=============================================================================
//
// DESC: 判斷字串正不正確
//=============================================================================
function IsValidString(str) {
    if (str === null || str === undefined || str === "") {
        return false;
    }
    return true;
}
