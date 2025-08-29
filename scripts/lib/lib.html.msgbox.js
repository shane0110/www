//  各種常用 呼叫 function
//
//
//
//
//
//
//
//
function messageBox(text, caption, buttons, defaultClick, afterClose) {
    var options = {
        // below are basic options (same as JQM)
        //!		corners: true,				// true* | false
        dismissible: false, // true* | false
        history: false, // true* | false
        overlayTheme: "b", // swatch letter (a-z) - Default "null" (transparent background)
        //!		positionTo: "origin",		// origin* | window | selector
        //!		shadow: true,				// true* | false
        theme: null, // swatch letter (a-z) | none - Default "null" (inherited), "none" sets the popup to transparent
        //!		tolerance: "30,15,30,15",	// 30,15,30,15* - Distance from the edges of the window (top, right, bottom, left)
        transition: "pop", // none* | transition - The transition to use when making the popup appear/disappear.
        // NOTE: above ! comments because we use the defaults in this moment

        // belows are extend options
        closeButton: false,
        headerTheme: "a",
        buttonTheme: null, // "a",
    };

    var popupId = "_msgbox";

    console.log("messageBox:" + text);

    //	console.log("mb:" + $("#" + popupId + "-popup").attr("class"));
    //	console.log("mb:" + $("#" + popupId).parent().attr("class"));

    //	if ($("#" + popupId).parent().hasClass("ui-popup-active")) {
    if ($.mobile.popup.active && $.mobile.popup.active.element[0] === $("#" + popupId)[0]) {
        console.log("messageBox: last msgbox not closed!");
        alert("chaining of msgboxs was not allowed!");
        return;
    }

    if ($(".ui-page-active .ui-popup-active").length > 0) {
        console.log("messageBox: last popup not closed!");
        alert("chaining of popups was not allowed!");
        return;
    }

    if (!buttons && !options.closeButton) {
        // don't need buttons? so we must allow dismissing
        options.dismissible = true;
    }

    var popup = '<div data-role="popup" id="' + popupId + '" style="min-width: 16em;"></div>';

    // create a basic popup into document (inside a page)
    //	var page = $.mobile.activePage;							// jqm 1.4-
    var page = $("body").pagecontainer("getActivePage"); // jqm 1.5+
    var popObj = $(popup).appendTo(page);

    popObj.popup({
        //!    	corners: option.corners,
        dismissible: options.dismissible,
        history: options.history,
        overlayTheme: options.overlayTheme,
        //!   	positionTo: options.positionTo,
        //!  	shadow: options.shadow,
        theme: options.theme,
        //!    	tolerance : options.tolerance,
        transition: options.transition,
        // NOTE: above ! comments because we use the defaults in this moment

        afterclose: function () {
            // need to remove popup from document when closed
            $(this).remove();

            if ($.type(afterClose) === "function") afterClose();
        },
    });

    // makeup content
    var content = '<div role="main" class="ui-content">';
    if (text) {
        // put text here
        content += "<div>" + text + "</div>";
    }
    if (buttons) {
        // put buttons here (insert later)
        content += '<div id="_msgboxBtnsHere" style="clear: left;"></div>';
    }
    content += "</div>";

    var closebtn = "";
    if (options.closeButton)
        // TODO: support ui-btn-right or ui-btn-left option
        closebtn = '<a href="#" data-rel="back" class="ui-btn ui-corner-all ui-btn-a ui-icon-delete ui-btn-icon-notext ui-btn-right">Close</a>';

    // append header/content into the popup
    if (caption) {
        // makeup header
        var header = '<div class="message-box-header" data-theme="' + options.headerTheme + '">' + caption + "</div>";

        $(header).appendTo(popObj).toolbar().before(closebtn).after(content);
    } else {
        // only content
        $(content).appendTo(popObj).before(closebtn);
    }

    // prepare to makeup buttons...
    var thisNode = $("#_msgboxBtnsHere");
    var btnCount = 0;

    // how-to makeup a button
    function makeButton(name, props) {
        props = $.extend(
            {
                text: name,
                click: null,
                close: true,
                //!				corners: true,					// true* | false
                icon: null, // home | delete | plus | arrow-u | arrow-d | ...
                iconpos: "left", // left* | right | top | bottom | notext
                inline: true, // true | false*
                //!				mini: false,					// true | false*
                //!				shadow : true,					// true* | false
                theme: options.buttonTheme, // swatch letter (a-z)
                //! NOTE: above ! comments because we use the defaults in this moment
            },
            props
        );

        // makeup style class
        //!			var btnClass = "ui-btn";
        var btnClass = "ui-btn ui-corner-all ui-shadow";
        //!			if (props.corners)
        //!				btnClass += " ui-corner-all";
        if (props.icon) {
            btnClass += " ui-icon-" + props.icon;
            btnClass += " ui-btn-icon-" + props.iconpos;
        }
        if (props.inline) btnClass += " ui-btn-inline";
        //!			if (props.mini)
        //!				btnClass += " ui-btn-mini";
        //!			if (props.shadow)
        //!				btnClass += " ui-shadow";
        if (props.theme) btnClass += " ui-btn-" + props.theme;
        //! NOTE: above ! comments because we use the defaults in this moment

        var btnIndex = btnCount++;
        var btnId = popupId + "Btn" + btnIndex;
        var btn = '<a href="javascript:void(0);" id="' + btnId + '" class="' + btnClass + '">' + props.text + "</a>";

        $(btn)
            .appendTo(thisNode)
            .unbind("vclick click")
            .bind("click", function () {
                var returnValue = props.click ? props.click(btnIndex) : true;
                if (returnValue !== false && props.close === true) {
                    popObj.popup("close");
                }
            });
    }

    // makeup button(s)
    if ($.type(buttons) === "string") {
        // just a single text
        makeButton(buttons, { inline: false, click: defaultClick });
    } else if ($.type(buttons) === "array") {
        // just a text array
        $.each(buttons, function (index, value) {
            makeButton(value, { click: defaultClick });
        });
    } else if (buttons) {
        // a struct defined buttons
        $.each(buttons, function (name, props) {
            if ($.type(props) === "function") props = { click: props };
            else if ($.type(props.click) !== "function") props.click = defaultClick;
            makeButton(name, props);
        });
    }

    // finally...
    popObj.popup("open");
}
