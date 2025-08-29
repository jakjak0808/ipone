
$(document).ready(function() {

    $(document).on("keyup", ".numberOnly", function(){
        $(this).val( $(this).val().replace(/[^0-9]/gi,"") );
    });

    $.datepicker.regional['ko'] = {
        closeText: '닫기',
        prevText: '이전달',
        nextText: '다음달',
        currentText: '오늘',
        monthNames: ['1월','2월','3월','4월','5월','6월',
            '7월','8월','9월','10월','11월','12월'],
        monthNamesShort: ['1월','2월','3월','4월','5월','6월',
            '7월','8월','9월','10월','11월','12월'],
        dayNames: ['일','월','화','수','목','금','토'],
        dayNamesShort: ['일','월','화','수','목','금','토'],
        dayNamesMin: ['일','월','화','수','목','금','토'],
        weekHeader: 'Wk',
        dateFormat: 'yy-mm-dd',
        firstDay: 0,
        isRTL: false,
        duration:200,
        showAnim:'show',
        showMonthAfterYear: true,
        yearSuffix: '년'
    };
    $.datepicker.setDefaults($.datepicker.regional['ko']);

    //상품리스트에서 상세페이지로 이동 및 반투명 효과
    $('.item_main').on({
        mouseover: function() {
            /*
            $('.detail_main_over').css("display","none").stop().animate({'background-color': 'rgba(74,255,255,0.0)'}, 200);
            var target = $(this).find(".detail_main_over");
            $(target).css("display","block").css("position","absolute").css("left","0").css("border","0px solid #e70404").css("bottom","0")
            .css("width","274px").css("height","453px").stop().animate({'background-color': 'rgba(0,0,0,0.75)' }, 200);
            */
        }
    });
    $('.detail_main_over').on({
        mouseleave: function() {
            $(this).css("display","none").stop().animate({'background-color': 'rgba(255,255,255,0.0)'}, 200);
        }
    });

    $(document).on("click", ".kakaotalkmobileBtn", function() {
        location.href="http://pf.kakao.com/_QzxhnV";
    });


    $(document).on("click", ".mobilephonesend", function() {
        location.href="tel:02-1577-6372";
    });

    $(document).on("click", ".topimgclose", function() {
        $.ajax({
            url : "/common/makesession.do",
            type : "post",
            cache : false,
            async : false,
            dataType : "json",
            success : function(data) {
                if( data ) {
                    $("#wrap").stop().animate({ top: "-85" }, 500);

                }
            }
        });

    });

    $(document).on("click", ".ronbtn", function() {
        $("#right_layer_onoffbtn").attr("src","/resources/img/201/right_layer_off.png");
        $("#right_layer_onoffbtn").removeClass("ronbtn").addClass("roffbtn");
        $('#right_layer_fixed').animate({right : 0})

        $.ajax({
            type : "post",
            url : "/common/setRviewCheck.do",
            data: {
                usecheck:"layer_fixed_on"
            },
            dataType : "json",
            success : function(json) {

            },
            error : function(json){
                //alert("err" + json);
            }
        });

    });

    $(document).on("click", ".roffbtn", function() {
        $("#right_layer_onoffbtn").attr("src","/resources/img/201/right_layer_on.png");
        $("#right_layer_onoffbtn").removeClass("roffbtn").addClass("ronbtn");
        $('#right_layer_fixed').animate({right : -125})

        $.ajax({
            type : "post",
            url : "/common/setRviewCheck.do",
            data: {
                usecheck:"layer_fixed_off"
            },
            dataType : "json",
            success : function(json) {

            },
            error : function(json){
                //alert("err" + json);
            }
        });

    });

    $(document).on( "click", ".popjehucard", function() {

        var targetLink = "/popup/popjehucard.do";

        $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#wing-confirm").dialog({
            title:"제휴카드 등록",
            autoopen:false,
            center: true,
            modal:true,
            width:1000,
            height: 700,
            resizable: false,
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");
    });

    $(document).on( "click", ".popqna", function() {

        var targetgood = $("input[name='paper_seq']").val();
        var paper_seq = 0;

        if(typeof targetgood != 'undefined') {
            paper_seq = targetgood;
        }

        popup_qna(paper_seq);

    });


    $(document).on( "click", ".reservecancelBtn", function() {

        var target = $(this).attr("opt");

        var targetLink = "/popup/popreserve_step1.do?boardseq="+target;

        $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#dialog-confirm").dialog({
            title:"사전예약 취소하기",
            autoopen:false,
            center: true,
            modal:true,
            width:500,
            height: 780,
            resizable: false
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

    });


    $(document).on( "click", ".poplogin", function() {

        poplogin();

    });

    $(document).on( "click", ".idpwfind", function() {

        var targetLink = "/popup/idpwfind.do";

        $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#dialog-confirm").dialog({
            title:"아이디/비밀번호 찾기",
            autoopen:false,
            center: true,
            modal:true,
            width:500,
            height:520
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");
    });

    $(document).on("click", ".kakaotalkwingBtn", function() {

        var targetLink = "/popup/kakaowing.do";

        $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#wing-confirm").dialog({
            title:"카카오톡 상담신청",
            autoopen:false,
            center: true,
            modal:true,
            width:500,
            height:640,
            resizable: false

        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

    });

    $(".phonecall_simple").click( function() {

        var targetLink = "/popup/phonecall_simple.do";

        $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#wing-confirm").dialog({
            title:"전화상담신청",
            autoopen:false,
            center: true,
            modal:true,
            width:500,
            height: 770,
            resizable: false
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

    });

    $(document).on("click", ".m_addreserveBtn", function() {
        var target= $(this).attr("opt");
        var model = $(this).attr("matching_model");
        model = model.split(" ").join("");
        var strarray = model.split(",");
        var modelarea = "";
        for(var i=0; i < strarray.length ; i++) {
            var strarray2 = strarray[i].split("|");
            if(i == 0) {
                modelarea += "<input type='radio' name='model_b' checked='checkded' value='"+strarray2[0]+"' >"+strarray2[1]+" ";
            } else {
                modelarea += "<input type='radio' name='model_b' value='"+strarray2[0]+"' >"+strarray2[1]+" ";
            }

        }
        $("#modelarea").html(modelarea);

        var color = $(this).attr("color");
        if( color != "" ) {
            color = color.split(", ").join(",");
            var strarraycolor = color.split(",");
            var colorarea = "";
            for(var i=0; i < strarraycolor.length ; i++) {
                if(i == 0) {
                    colorarea += "<input type='radio' name='color' value='"+strarraycolor[i]+"' checked='checkded' >"+strarraycolor[i]+" ";
                } else {
                    colorarea += "<input type='radio' name='color' value='"+strarraycolor[i]+"' >"+strarraycolor[i]+" ";
                }
            }

            $("#colorarea").html(colorarea);
        }


        var ram = $(this).attr("ram");
        if( ram != "") {

            ram = ram.split(", ").join(",");
            var strarrayram = ram.split(",");
            var ramarea = "";
            for(var i=0; i < strarrayram.length ; i++) {
                if(i == 0) {
                    ramarea += "<input type='radio' name='ram' value='"+strarrayram[i]+"' checked='checkded' >"+strarrayram[i]+" ";
                } else {
                    ramarea += "<input type='radio' name='ram' value='"+strarrayram[i]+"' >"+strarrayram[i]+" ";
                }

            }
            $("#ramarea").html(ramarea);

        }

        location.href="#popup1";
    });

    /*
    $(document).on("click", ".m_realreserveBtn", function() {
        location.href="#popup2";
    });
    */

    $(document).on("click", ".phoneopenBtn", function() {
        popphoneopen_step1();
    });

    $(document).on("click", ".tgateopenBtn", function() {
        poptgateopen_step1();
    });

    $(document).on("click", ".mobilephonecall", function() {
        location.href="#mobilephonecallDiv";
    });

    $(document).on("click", ".addmobilephonecallBtn", function() {

        if($("#mobilephonecallForm input[name='telecom']:checked").length < 1 ) {
            alert("기존이용하시는 통신사를 선택하여 주세요.");
            $("#mobilephonecallForm input[name='telecom']").focus();
            return false;
        }

        if($("#mobilephonecallForm select[name='mobile1']").val() == '' ) {
            alert("휴대폰을 입력하여 주세요.");
            $("#mobilephonecallForm select[name='mobile1']").focus();
            return false;
        }

        if($("#mobilephonecallForm input[name='mobile2']").val() == '' ) {
            alert("휴대폰을 입력하여 주세요.");
            $("#mobilephonecallForm input[name='mobile2']").focus();
            return false;
        }

        if($("#mobilephonecallForm input[name='mobile3']").val() == '' ) {
            alert("휴대폰을 입력하여 주세요.");
            $("#mobilephonecallForm input[name='mobile3']").focus();
            return false;
        }

        if($("#mobilephonecallForm input[name='yoguem']:checked").length < 1 ) {
            alert("이용하시는 요금대를 선택하여 주세요.");
            $("#mobilephonecallForm input[name='yoguem']").focus();
            return false;
        }

        if( !$("#mobilephonecallForm .agree").is(":checked") ) {
            alert("개인정보 이용 및 활용에 동의에 동의해 주세요.");
            $(".agree").focus();
            return false;
        }

        var queryString = $('#mobilephonecallForm').formSerialize();

        $.ajax({
            type : "post",
            async : true,
            url : "/common/addPhonecallProcess.do",
            data: queryString,
            datatype:"text",
            success:function(data){

                if(data){
                    alert("정상적으로 신청하였습니다.\r\n전문상담원이 빠른시간내에 연락드리도록 하겠습니다.");
                } else {
                    alert("신청에 문제가 있습니다. 관리자에 문의하시기 바랍니다.");
                }

                localtion.href="#";
            }
        });
    });



    $(document).on("click", ".addreserveBtn", function() {
        var target= $(this).attr("opt");
        var model = $(this).attr("matching_model");
        model = model.split(" ").join("");
        var strarray = model.split(",");
        var modelarea = "";
        for(var i=0; i < strarray.length ; i++) {
            var strarray2 = strarray[i].split("|");
            if(i == 0) {
                modelarea += "<input type='radio' name='model_b' checked='checkded' value='"+strarray2[0]+"' >"+strarray2[1]+" ";
            } else {
                modelarea += "<input type='radio' name='model_b' value='"+strarray2[0]+"' >"+strarray2[1]+" ";
            }

        }
        $("#modelarea").html(modelarea);

        var color = $(this).attr("color");
        if( color != "" ) {
            color = color.split(", ").join(",");
            var strarraycolor = color.split(",");
            var colorarea = "";
            for(var i=0; i < strarraycolor.length ; i++) {
                if(i == 0) {
                    colorarea += "<input type='radio' name='color' value='"+strarraycolor[i]+"' checked='checkded' >"+strarraycolor[i]+" ";
                } else {
                    colorarea += "<input type='radio' name='color' value='"+strarraycolor[i]+"' >"+strarraycolor[i]+" ";
                }

            }

            $("#colorarea").html(colorarea);
        }


        var ram = $(this).attr("ram");
        if( ram != "") {

            ram = ram.split(", ").join(",");
            var strarrayram = ram.split(",");
            var ramarea = "";
            for(var i=0; i < strarrayram.length ; i++) {
                if(i == 0) {
                    ramarea += "<input type='radio' name='ram' value='"+strarrayram[i]+"' checked='checkded' >"+strarrayram[i]+" ";
                } else {
                    ramarea += "<input type='radio' name='ram' value='"+strarrayram[i]+"' >"+strarrayram[i]+" ";
                }

            }
            $("#ramarea").html(ramarea);

        }

        toggleLayer($('#popup_layer'), 'on');
    });

    /*
    $(document).on("click", ".login_bt", function(){
        if($("#memberid").val() == "") {
            alert("아이디를 입력하여 주세요");
            $("#memberid").focus();
            return false;
        } else if($("#memberpw").val() == "") {
            alert("비밀번호를 입력하여 주세요");
            $("#memberpw").focus();
            return false;
        } else {
            $("#loginForm").submit();
        }
        return false;
    });
    */

    /*
    $(document).on("click", ".poplogin", function() {
        toggleLayer($('#popup_login'), 'on');
    });
    */

    $(document).on( "click", ".mask_popup_close_btn", function() {
        var getid = "#"+$(this).parent().parent().parent().attr("id");
        /*console.log(getid);*/
        toggleLayer($('#popup_login'), 'off');
    });

    $(document).on("click", ".exchangepopupBtn", function() {
        toggleLayer($('#popup_layer_exchange1'), 'on');
    });

    $(document).on( "click", ".exchange_popup_close_btn", function() {
        toggleLayer($('#popup_layer_exchange1'), 'off');
    });

    $(document).on( "click", ".changerecall", function() {
        toggleLayer($('#popup_layer_exchange1'), 'off');
        toggleLayer($('#popup_layer_exchange2'), 'on');

        $("#ordersearchbtn").removeClass("getorderlistsBtn2").addClass("getorderlistsBtn");

        $("#recallview").show();
        $("#bw001view").hide();

    });

    $(document).on( "click", ".bw001call", function() {
        toggleLayer($('#popup_layer_exchange1'), 'off');
        toggleLayer($('#popup_layer_exchange2'), 'on');

        $("#ordersearchbtn").removeClass("getorderlistsBtn").addClass("getorderlistsBtn2");

        $("#recallview").hide();
        $("#bw001view").show();
    });

    $(document).on( "click", ".exchange2_popup_close_btn", function() {
        toggleLayer($('#popup_layer_exchange2'), 'off');
    });

    /*
    $(document).on("click", ".realreserveBtn", function() {
        toggleLayer($('#popup_layer_real'), 'on');
    });
    */

    $(document).on( "click", ".real_popup_close_btn", function() {
        toggleLayer($('#popup_layer_real'), 'off');
    });


    $(document).on("click", ".cancelreserveBtn", function() {
        toggleLayer($('#popup_layer_cancel'), 'on');
    });

    $(document).on("click", ".m_cancelreserveBtn", function() {
        location.href="#cancel";
    });

    var giftselectbox = function ( titleopt1, titleopt2, titleopt3, opt1, opt2, opt3, callback ) {

        var opt1Split = opt1.split(",");
        var opt2Split = opt2.split(",");
        var opt3Split = opt3.split(",");

        var htmlopt1 = "";
        htmlopt1 = "<select name='giftopt1'>";
        for (var i in opt1Split) {
            htmlopt1 += "<option val='"+opt1Split[i]+"' >"+opt1Split[i]+"</option>";
        }
        htmlopt1 += "</select>";
        $(".titleopt1").html(titleopt1);
        $(".giftopt1").html(htmlopt1);

        if( opt2 != "") {
            var htmlopt2 = "";
            htmlopt2 = "<select name='giftopt2'>";
            for (var j in opt2Split) {
                htmlopt2 += "<option val='"+opt2Split[j]+"' >"+opt2Split[j]+"</option>";
            }
            htmlopt2 += "</select>";
            $(".titleopt2").html(titleopt2);
            $(".giftopt2").html(htmlopt2);
        }

        if( opt3 != "") {
            var htmlopt3 = "";
            htmlopt3 = "<select name='giftopt3'>";
            for (var k in opt3Split) {
                htmlopt3 += "<option val='"+opt3Split[k]+"' >"+opt3Split[k]+"</option>";
            }
            htmlopt3 += "</select>";
            $(".titleopt3").html(titleopt3);
            $(".giftopt3").html(htmlopt3);
        }

        $("#dialog-selectbox-form").dialog({
            autoopen:false,
            center: true,
            modal:true,
            width:340,
            height:250,
            buttons: [
                {
                    //버튼텍스트
                    text: "확인",
                    //클릭이벤트발생시 동작
                    click: function() {
                        var retuntxt = "";
                        retuntxt += "opt1:"+$("select[name='giftopt1']").val();
                        if( opt2 != "" ) {
                            retuntxt += "^opt2:"+$("select[name='giftopt2']").val();
                        }
                        if( opt3 != "" ) {
                            retuntxt += "^opt3:"+$("select[name='giftopt3']").val();
                        }
                        //alert("retuntxt: "+retuntxt);
                        callback(retuntxt);
                        $( this ).dialog( "close" );
                    }
                },
                {
                    //버튼텍스트
                    text: "닫기",
                    //클릭이벤트발생시 동작
                    click: function() {
                        callback(false);
                        $( this ).dialog( "close" );
                    }
                }]
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

    }

    function checkresult( model, opt, p_img, price, p_nickname, chOptClass, thisid, opttxt  ) {

        var chuchun_point = 0;
        if($("#gift_price_chuchun").length > 0) {
            chuchun_point = $("#gift_price_chuchun").attr("opt");
        } else {
            chuchun_point = 0;
        }

        var inet_point = 0;

        if($("#gift_price_inet").length > 0) {
            inet_point = $("#gift_price_inet").attr("opt");
        }

        //잔여 gift 포인트
        var gift_price_member_point = 0;
        if($("#gift_price_member").length > 0) {
            gift_price_member_point = $("#gift_price_member").attr("opt");
        }

        var totprice = parseInt($("#gift_price").attr("opt")) + parseInt(gift_price_member_point) + parseInt(chuchun_point) + parseInt(inet_point) ;

        var usedprice = $("#gift_price_used").attr("opt");
        var totusedprice = parseInt(usedprice) + parseInt(price);

        if( $(thisid).is(":checked") ) {

            chOptClass.prop("checked",true);

            var rtnval = true;
            var temp = $("#ej-cart").find("span").text().split(" ");
            for (i = 0; i < temp.length; i++){
                if(temp[i] == model ) {
                    alert("동일모델이 존재합니다.");
                    rtnval = false;
                }
            }

            if(rtnval) {

                var reprice = parseInt(totprice) - parseInt(totusedprice);

                if( reprice >= 0) {
                    var comma_totusedprice = commaNum(totusedprice);
                    $("#gift_price_used").text(comma_totusedprice);
                    var comma_reprice = commaNum(reprice);
                    $("#gift_price_div").text(comma_reprice)

                    var div = "."+opt;
                    var item_ul = "ul"+opt;

                    $(div).show();
                    //$(this).parent().parent().parent().css("background-color", "yellow");

                    var gift_price_used = $("#gift_price_used").attr("opt");


                    var new_gift_price_used = parseInt(gift_price_used)+ parseInt(price);
                    $("#gift_price_used").attr("opt", new_gift_price_used);
                    $("#gift_price_div").attr("opt", reprice);

                    var hypenopttxt = "-"+opttxt;
                    if( opttxt != "") {
                        hypenopttxt = "-"+opttxt;
                    }

                    if(usedprice == 0){
                        //console.log("처음체크");
                        $(".gift_bar_choice").show();
                        $(".gift_bar_choice").html("<div id='gift_bar_choice_item' class='"+item_ul+"' opt='"+opt+"'>"
                            +"<ul class='"+item_ul+"' opt='"+opt+"' gift_option='"+opttxt+"'>"
                            //+"<li><span class='cleargift pointer' opt='"+opt+"'></li>"
                            +"<li class='fc00'><div class='titlename'>"+p_nickname+hypenopttxt+"</div></li>"
                            +"<li><span class='cleargift pointer' opt='"+opt+"'><img src='/resources/img/closebtn0000.jpg' alt='삭제'/></span></li>"
                            +"</ul>"
                            +"<ul>"
                            +"<li>"
                            +"	<div class='gift_dtail_icon'>" +
                            "<ul>" +
                            "<li><button class='giftdownbtn giftitem_minus pointer' opt='"+opt+"'></button></li>" +
                            "<li><input type='text' name='giftcnt' id='giftcnt"+opt+"' class='giftcnt mt5' dprice='"+price+"' value='1' readonly></li>" +
                            "<li><button class='giftupbtn giftitem_plus pointer' opt='"+opt+"'></button></li>" +
                            "</ul></div>"
                            +""
                            +"</li>"
                            +"<li><span class='itemtotprice' id='itemtotprice"+opt+"' opt='"+price+"'>"+commaNum(price)+"</span></li>"
                            +"</ul>"
                            +"</div>"
                        );
                    } else {
                        //console.log("다음체크");
                        $(".gift_bar_choice").append("<div id='gift_bar_choice_item' class='"+item_ul+"' opt='"+opt+"'>"
                            +"<ul class='"+item_ul+"' opt='"+opt+"' gift_option='"+opttxt+"'>"
                            //+"<li><span class='cleargift pointer' opt='"+opt+"'><img src='/resources/img/203/btn_gift_item_close.png'/></span><img src='"+p_img+"' style='width:100%;border:1px solid #cacaca;'/></li>"
                            +"<li class='fc00'><div class='titlename'>"+p_nickname+hypenopttxt+"</div></li>"
                            +"<li><span class='cleargift pointer' opt='"+opt+"'><img src='/resources/img/closebtn0000.jpg' alt='삭제'/></span></li>"
                            +"</ul>"
                            +"<ul>"
                            +"<li>"
                            +"	<div class='gift_dtail_icon'>" +
                            "<ul>" +
                            "<li><button class='giftdownbtn giftitem_minus pointer' opt='"+opt+"'></button></li>" +
                            "<li><input type='text' name='giftcnt' id='giftcnt"+opt+"' class='giftcnt mt5' dprice='"+price+"' value='1' readonly></li>" +
                            "<li><button class='giftupbtn giftitem_plus pointer' opt='"+opt+"'></button></li>" +
                            "</ul></div>"
                            +""
                            +"</li>"
                            +"<li><span class='itemtotprice' id='itemtotprice"+opt+"' opt='"+price+"'>"+commaNum(price)+"</span></li>"
                            +"</ul>"
                            +"</div>"
                        );}


                } else {
                    chOptClass.prop("checked",false);
                    alert("기프트 포인트가 부족합니다.");
                }

            }

        } else {

            chOptClass.prop("checked",false);
            //$(this).parent().parent().parent().css("background-color", "white");
            //console.log($("#ej-cart > ul > li > div").size());
            //$("#ej-cart > ul > li > div[opt = "+opt+"]").parent().remove();
            var div = "."+opt;
            $(div).hide();

            var item_ul = ".ul"+opt;
            var $targetItemtotprice = $("#itemtotprice"+opt);
            var itemtotprice = $targetItemtotprice.attr("opt");

            var reprice = parseInt(usedprice)-parseInt(itemtotprice);

            var new_gift_price_used = parseInt($("#gift_price_used").attr("opt")) - parseInt(itemtotprice);
            $("#gift_price_used").attr("opt", new_gift_price_used);
            var new_gift_price_div = parseInt($("#gift_price_div").attr("opt")) + parseInt(itemtotprice);
            $("#gift_price_div").attr("opt", new_gift_price_div);

            var comma_reprice = commaNum(reprice);
            $("#gift_price_used").text(comma_reprice);
            var reprice_div = parseInt(totprice) -parseInt(reprice);
            var comma_reprice_div = commaNum(reprice_div);
            $("#gift_price_div").text(comma_reprice_div);

            $(item_ul).remove();
            if(new_gift_price_used == 0 ) {
                $(".gift_bar_choice").html("<div class='not_anygift'><img src='/resources/img/gift_noimg.jpg'></div>");
            }
        }

    }

    /*기프트관련*/
    $(document).on("change", ".giftcheckbox", function(e){

        var titleopt1 = $(this).attr("titleopt1");
        var titleopt2 = $(this).attr("titleopt2");
        var titleopt3 = $(this).attr("titleopt3");
        var opt1 = $(this).attr("opt1");
        var opt2 = $(this).attr("opt2");
        var opt3 = $(this).attr("opt3");


        var model = $(this).attr("model");
        var opt = $(this).attr("opt");
        var p_img = $(this).attr("p_img");
        var price = $(this).attr("price");
        var p_nickname = $(this).attr("p_nickname");
        var chOptClass = $(".ch"+opt);
        var thisid = "#"+$(this).attr("id");

        if( $(this).is(":checked") ) {
            //console.log("통과");
            if( opt1 != "" ) {
                giftselectbox( titleopt1, titleopt2, titleopt3, opt1, opt2, opt3, function(result){
                    //console.log("result : "+result);
                    if( result != false) {
                        checkresult(model, opt, p_img, price, p_nickname, chOptClass, thisid, result);
                    } else {
                        $(thisid).attr("checked", false);
                    }
                });
            } else {
                checkresult(model, opt, p_img, price, p_nickname, chOptClass, thisid, "" );
            }

        } else {
            //console.log("체크2");
            checkresult(model, opt, p_img, price, p_nickname, chOptClass, thisid, "" );

        }


    });



    $(document).on("click", ".cleargift", function() {

        var opt = $(this).attr("opt");
        var $targetGiftcnt = $("#giftcnt"+opt);
        var giftcnt = $targetGiftcnt.val();
        var itemprice =  $targetGiftcnt.attr("dprice");

        var new_itemprice = parseInt(giftcnt) * parseInt(itemprice);

        //남은 기프트포인트
        var gift_price_div = $("#gift_price_div").attr("opt");
        var new_gift_price_div = parseInt(gift_price_div) + parseInt(new_itemprice);
        $("#gift_price_div").attr("opt", new_gift_price_div);
        var comma_new_gift_price_div = commaNum(new_gift_price_div);
        $("#gift_price_div").html(comma_new_gift_price_div);

        //선택 기프트포인트
        var gift_price_used = $("#gift_price_used").attr("opt");
        var new_gift_price_used = parseInt(gift_price_used) - parseInt(new_itemprice);
        $("#gift_price_used").attr("opt", new_gift_price_used);
        var comma_gift_price_used = commaNum(new_gift_price_used);
        $("#gift_price_used").html(comma_gift_price_used);

        if(new_gift_price_used == 0 ) {
            $(".gift_bar_choice").html("<div class='not_anygift'><img src='/resources/img/gift_noimg.jpg'></div>");
        }

        //var $removeGift = $(".u"+opt);
        //$(this).parent().parent().remove();
        var chbox = ".ch"+$(this).attr("opt");
        $(chbox).prop("checked",false);

        var div = "."+$(this).attr("opt");
        var item_ul = ".ul"+$(this).attr("opt");
        $(item_ul).remove();
        $(div).css("display","none");

    });

    $(document).on("click", ".giftdownbtn", function() {

        var opt = $(this).attr("opt");
        var $targetGiftcnt = $("#giftcnt"+opt);
        var giftcnt = $targetGiftcnt.val();
        var itemprice =  $targetGiftcnt.attr("dprice");

        var newgiftcnt = parseInt(giftcnt)-1;
        if( newgiftcnt < 1){
            alert("최소 갯수는 1개 이상이어야 합니다.");
        } else {

            //남은 기프트포인트
            var gift_price_div = $("#gift_price_div").attr("opt");
            var new_gift_price_div = parseInt(gift_price_div) + parseInt(itemprice);

            var newgiftcnt = parseInt(giftcnt)-1;
            $targetGiftcnt.val([newgiftcnt]);

            var itemtotprice = itemprice*newgiftcnt;

            var $targetItemtotprice = $("#itemtotprice"+opt);
            $targetItemtotprice.attr("opt",itemtotprice);
            var comma_itemtotprice = commaNum(itemtotprice);
            $targetItemtotprice.html(comma_itemtotprice);


            $("#gift_price_div").attr("opt", new_gift_price_div);
            var comma_gift_price_div = commaNum(new_gift_price_div);
            $("#gift_price_div").html(comma_gift_price_div);

            //선택 기프트포인트
            var gift_price_used = $("#gift_price_used").attr("opt");
            var new_gift_price_used = parseInt(gift_price_used) - parseInt(itemprice);
            $("#gift_price_used").attr("opt", new_gift_price_used);
            var comma_gift_price_used = commaNum(new_gift_price_used);
            $("#gift_price_used").html(comma_gift_price_used);

        }
    });


    $(document).on("click", ".giftupbtn", function() {
        var opt = $(this).attr("opt");
        var $targetGiftcnt = $("#giftcnt"+opt);

        var giftcnt = $targetGiftcnt.val();

        var itemprice =  $targetGiftcnt.attr("dprice");

        //남은 기프트포인트
        var gift_price_div = $("#gift_price_div").attr("opt");
        var new_gift_price_div = parseInt(gift_price_div) - parseInt(itemprice);

        if( new_gift_price_div < 0) {
            alert("Gift 포인트가 부족합니다.");
        } else {

            var newgiftcnt = parseInt(giftcnt)+1;
            $targetGiftcnt.val([newgiftcnt]);

            var itemtotprice = itemprice*newgiftcnt;

            var $targetItemtotprice = $("#itemtotprice"+opt);
            $targetItemtotprice.attr("opt",itemtotprice);

            var comma_itemtotprice = commaNum(itemtotprice);
            $targetItemtotprice.html(comma_itemtotprice);


            $("#gift_price_div").attr("opt", new_gift_price_div);
            var comma_gift_price_div = commaNum(new_gift_price_div);
            $("#gift_price_div").html(comma_gift_price_div);

            //선택 기프트포인트
            var gift_price_used = $("#gift_price_used").attr("opt");
            var new_gift_price_used = parseInt(gift_price_used) + parseInt(itemprice);
            $("#gift_price_used").attr("opt", new_gift_price_used);
            var comma_gift_price_used = commaNum(new_gift_price_used);
            $("#gift_price_used").html(comma_gift_price_used);
        }


    });

    $(document).on("click", ".gohome", function() {

        location.href = "/";

    });

    $(document).on("click", "#favorite", function() {
        var bookmarkURL = window.location.href;
        var bookmarkTitle = document.title;
        var triggerDefault = false;

        if (window.sidebar && window.sidebar.addPanel) {
            // Firefox version < 23
            window.sidebar.addPanel(bookmarkTitle, bookmarkURL, '');
        } else if ((window.sidebar && (navigator.userAgent.toLowerCase().indexOf('firefox') > -1)) || (window.opera && window.print)) {
            // Firefox version >= 23 and Opera Hotlist
            var $this = $(this);
            $this.attr('href', bookmarkURL);
            $this.attr('title', bookmarkTitle);
            $this.attr('rel', 'sidebar');
            $this.off(e);
            triggerDefault = true;
        } else if (window.external && ('AddFavorite' in window.external)) {
            // IE Favorite
            window.external.AddFavorite(bookmarkURL, bookmarkTitle);
        } else {
            // WebKit - Safari/Chrome
            alert((navigator.userAgent.toLowerCase().indexOf('mac') != -1 ? 'Cmd' : 'Ctrl') + '+D 키를 눌러 즐겨찾기에 등록하실 수 있습니다.');
        }

        return triggerDefault;
    });


    //---------------- 쇼셜로그인 카카오톡 -------------------

    $(document).on("click", ".facebook-login-btn", function() {

        $.ajax({
            type : "post",
            async : true,
            url : "/common/getSession.do",
            datatype:"json",
            success:function(data){

                if(data) {
                    FB.login(function(response) {

                        var accesstoken = response.authResponse.accessToken;

                        if (response.authResponse) {
                            FB.api('/me',{fields: 'email,name,birthday,picture'}, function(response) {

                                var profileimg = response.picture.data.url;
                                var nickname = response.name;
                                var refresh_token = "";

                                $.ajax({
                                    type : "post",
                                    async : true,
                                    url : "/common/setsession.do",
                                    data: {
                                        "accesstoken": accesstoken,
                                        "name": nickname,
                                        "profileimg": profileimg,
                                        "sns_type": "facebook"
                                    },
                                    datatype:"json",
                                    success:function(data){
                                        if(data.success) {
                                            popup_url_send();
                                        } else {
                                            alert(data.message);
                                        }
                                    }
                                });

                            });
                        } else {
                            console.log('User cancelled login or did not fully authorize.');
                        }
                    },{scope: 'email,user_birthday,public_profile,publish_actions'});

                } else {

                    alert("추천하기는 로그인 후 가능합니다.");
                    poplogin();

                }

            }
        });
    });

    $(document).on("click", ".dantongBtn", function() {

        var model = $(this).attr("model");
        var telecom = $(this).attr("telecom");
        var rate_name = $(this).attr("rate_name");

        var targetLink = "/popup/dantongManagement.do?telecom="+telecom+"&model="+escape(encodeURIComponent(model))+"&ratename="+escape(encodeURIComponent(rate_name));

        $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
        $("#dialog-confirm").dialog({
            title:"공시지원금 히스토리",
            autoopen:false,
            center: true,
            modal:true,
            width:600,
            height:500
        });
        $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

    });

    $(document).on("click", ".kakao-login-btn", function() {

        var key1 = $(this).attr("key1");

        $.ajax({
            type : "post",
            async : true,
            url : "/common/getSession.do",
            datatype:"json",
            success:function(data){

                if(data) {

                    $.ajax({
                        type : "post",
                        async : true,
                        url : "/common/getSnsSession.do",
                        datatype:"json",
                        success:function(data){

                            //console.log("안들어오나:"+data);
                            if(data == '' || data.sns_type != 'kakao') {
                                Kakao.Auth.login({
                                    success: function(authObj) {

                                        var sPerson = JSON.stringify(authObj);
                                        var object = JSON.parse(sPerson);

                                        var accesstoken = object.access_token;
                                        var refresh_token = Kakao.Auth.getRefreshToken();

                                        kakao_me(accesstoken, refresh_token);

                                    },
                                    fail: function(err) {
                                        alert(JSON.stringify(err));
                                    }
                                });
                            } else {
                                popup_url_send();

                            }
                            /*

                            */
                        }
                    });

                } else {
                    alert("추천하기는 로그인 후 가능합니다.");
                    poplogin();
                }

            }
        });


    });

});















function setCookie(cName, cValue, cDay){
    var expire = new Date();
    expire.setDate(expire.getDate() + cDay);
    cookies = cName + '=' + escape(cValue) + '; path=/ ';
    if(typeof cDay != 'undefined') {
        cookies += ';expires=' + expire.toGMTString() + ';';
        alert(expire.toGMTString());
    }
    document.cookie = cookies;
    ;
}

function bookmarksite(title,url) {
    if (window.sidebar) {
        // 파이어폭스(Firefox)
        window.sidebar.addPanel(title, url, "");
    }
    else if(window.opera && window.print) {
        // 오페라(Opera)
        var elem = document.createElement('a');
        elem.setAttribute('href', url);
        elem.setAttribute('title', title);
        elem.setAttribute('rel', 'sidebar');
        elem.click();
    }
    else if(document.all) {
        // 인터넷익스플로러(IE)
        window.external.addFavorite(url, title);
    } else {
        alert("해당 브라우저는 자동 즐겨찾기 추가가 불가능합니다. \r\nCtrl+D를 누르시면 수동으로 즐겨찾기 추가하실 수 있습니다.");
    }
}


function login() {

    var id = $("#id").val();
    var password = $("#password").val();

    if(id == "") {

        alert("아이디를 입력하세요.");

        return false;
    }

    if(password == "") {

        alert("비밀번호를 입력하세요.");

        return false;
    }

    $.ajax({
        url : "/loginUser",
        type : "post",
        data : {
            "id" : id,
            "password" : password
        },
        cache : false,
        async : false,
        dataType : "json",
        success : function(data) {

            if(data.success) {

                location.href = "/main.do";
            }
            else {

                alert(data.message);

            }
        }
    });
}

function findNames(value, keyCode){
    //입력값 인코딩 변경 , aJax특성상 자동 decode


    var arrData = "";
    var mode = "";
    var test = null;

    // var value = encodeURI(value);
    if(keyCode == 38 || keyCode == 40){
        return;
    }

    if ( value.length > 5) {        // 6자 이상일때만 진행

        $.ajax({
            url : "/common/OverlapCheck.do",
            data:  {
                memberid : value
            },
            datatype:"json",
            success:function(data){
                if (data == 'true') {
                    $("#idchecktext").html("<font color='green'>아이디가 <b>사용가능</b>합니다</font>");
                    $("#idcheck").val("1");
                } else {

                    $("#idchecktext").html("<font color='red'>이미 사용중</font>인 아이디입니다</font>");
                    $("#idcheck").val("0");
                }
            }
        });
    } else {
        $("#idchecktext").html("<font color='orange'>최소 6자리는 입력하셔야 합니다</font>");
        $("#idcheck").val("0");
    }


}

function findRecomm(value, keyCode){
    //입력값 인코딩 변경 , aJax특성상 자동 decode

    var arrData = "";
    var mode = "";
    var test = null;

    // var value = encodeURI(value);
    if(keyCode == 38 || keyCode == 40){
        return;
    }

    value = value.toUpperCase();
    $("#recomminput").val(value);

    if ( value.length > 5) {        // 6자 이상일때만 진행

        $.ajax({
            url : "/common/RecommOverlapCheck.do",
            data:  {
                f_code : value
            },
            datatype:"json",
            success:function(data){


                if (data.success == true) {

                    $("#recommchecktext").html(data.message);

                    var code = $("#recomminput").val();
                    $("#recommcode").val([code]);

                } else {

                    $("#recommchecktext").html(data.message);
                    $("#recommcode").val([""]);

                }
            }
        });
    } else {
        $("#recommchecktext").html("");
        //$("#idcheck").val("0");
    }


}


function formatDate(date) {
    var myyear = date.getYear();
    myyear += (myyear < 2000) ? 1900 : 0;
    var mymonth = date.getMonth()+1;
    if(mymonth < 10) {
        mymonth = "0"+mymonth;
    }
    var myweekday = date.getDate();
    if(myweekday < 10) {
        myweekday = "0"+myweekday;
    }
    return (myyear+"-"+mymonth+ "-" + myweekday);
}

function printDay() {
    var now = new Date();
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();
    nowYear += (nowYear < 2000) ? 1900 : 0;

    var dayprint = new Date(nowYear, nowMonth, nowDay);

    $("#sdate").val(formatDate(dayprint));
    $("#edate").val(formatDate(dayprint));

}

function printWeek() {
    var now = new Date();
    var nowDayOfWeek = now.getDay();
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();
    nowYear += (nowYear < 2000) ? 1900 : 0;

    var weekStartDate = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek);
    var weekEndDate = new Date(nowYear, nowMonth, nowDay + (6 - nowDayOfWeek));

    $("#sdate").val(formatDate(weekStartDate));
    $("#edate").val(formatDate(weekEndDate));

}

function printBweek() {
    var now = new Date();
    var nowDayOfWeek = now.getDay()+7;
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();
    nowYear += (nowYear < 2000) ? 1900 : 0;

    var weekStartDate = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek);
    var weekEndDate = new Date(nowYear, nowMonth, nowDay + (6 - nowDayOfWeek));

    $("#sdate").val(formatDate(weekStartDate));
    $("#edate").val(formatDate(weekEndDate));

}

function printMonth() {
    var now = new Date();
    var nowDayOfWeek = now.getDay();
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();
    nowYear += (nowYear < 2000) ? 1900 : 0;

    var monthStartDate = new Date(nowYear, nowMonth, 1);
    var monthEndDate = new Date(nowYear, nowMonth+1, 0);

    $("#sdate").val(formatDate(monthStartDate));
    $("#edate").val(formatDate(monthEndDate));

}

function printBmonth() {
    var now = new Date();
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();

    nowYear += (nowYear < 2000) ? 1900 : 0;

    var bmonthStartDate = new Date(nowYear, nowMonth-1, 1);
    var bmonthEndDate = new Date(nowYear, nowMonth, 0);

    $("#sdate").val(formatDate(bmonthStartDate));
    $("#edate").val(formatDate(bmonthEndDate));

}

function print3month() {
    var now = new Date();
    var nowDay = now.getDate();
    var nowMonth = now.getMonth();
    var nowYear = now.getYear();

    nowYear += (nowYear < 2000) ? 1900 : 0;

    var bmonthStartDate = new Date(nowYear, nowMonth-3, 1);
    var bmonthEndDate = new Date(nowYear, nowMonth, nowDay);

    $("#sdate").val(formatDate(bmonthStartDate));
    $("#edate").val(formatDate(bmonthEndDate));

}

function clip(str) {
    var IE=(document.all)?true:false;
    if (IE) {
        window.clipboardData.setData("Text", str);
        alert("URL이 클립보드에 복사되었습니다. CTRL+V하시면 URL이 입력됩니다");
    } else {
        temp = prompt("CTRL+C로 URL을 복사하신 후 CTRL+V하시면 URL이 입력됩니다.", str);
    }
}


function commaNum(num) {
    var len, point, str;
    num = num + "";
    point = num.length % 3
    len = num.length;
    str = num.substring(0, point);
    while (point < len) {
        if (str != "") str += ",";
        str += num.substring(point, point + 3);
        point += 3;
    }
    return str;
}



/******  좋은 예다  *********/



/* 일반 팝업 */
function nomalPopup(targetlink, width, height){

    var site = targetlink;
    var style = "height="+height+",width="+width+",toolbar=no,directories=no, status=no,menubar=no,scrollbars=yes,resizable=yes, modal=no";
    window.open(site, 'nomalPopup',style );


}

/* A 태그 점선 없애기 */
function autoBlurFucntion() {if(event.srcElement.tagName=="A" || event.srcElement.tagName=="a") document.body.focus();}
document.onfocusin=autoBlurFucntion;

function ajaxFileUpload(files, action, callback) {
    // iframe의 name이자, form의 target

    var target_name = 'iframe_upload';

    // form 생성

    var form = $('<form action="'+action+'" method="post" enctype="multipart/form-data" style="display:none;" target="'+target_name+'"></form>');
    $('body').append(form);
    // 전송할 file element를 갖다 붙임
    files.appendTo(form);



    // iframe 생성

    var iframe = $('<iframe src="javascript:false;" name="'+target_name+'" style="display:none;"></iframe>');
    $('body').append(iframe);

    // onload 이벤트 핸들러

    // action에서 파일을 받아 처리한 결과값을 텍스트로 출력한다고 가정하고 iframe의 내부 데이터를 결과값으로 callback 호출

    iframe.load(function(){
        var doc = this.contentWindow ? this.contentWindow.document : (this.contentDocument ? this.contentDocument : this.document);
        var root = doc.documentElement ? doc.documentElement : doc.body;
        var data = root ? root.textContent : root.innerText;
        var result = eval( '(' + data + ')' );  // dataType을 'text'로 변경하고 success 메서드의 파라미터로 전달되는 data는 단순 문자열이기 때문에 javascript 개체로 변경하기 위해서는 eval( '(' + jsonString + ')' ) 메서드로 변환해야 한다.

        files.appendTo(".files");
        callback(result);
        // 전송처리 완료 후 생성했던 form, iframe 제거
        form.remove();
        iframe.remove();


    });

    form.submit();

}


/*!
 * jQuery doTimeout: Like setTimeout, but better! - v1.0 - 3/3/2010
 * http://benalman.com/projects/jquery-dotimeout-plugin/
 *
 * Copyright (c) 2010 "Cowboy" Ben Alman
 * Dual licensed under the MIT and GPL licenses.
 * http://benalman.com/about/license/
 */

// Script: jQuery doTimeout: Like setTimeout, but better!
//
// *Version: 1.0, Last updated: 3/3/2010*
//
// Project Home - http://benalman.com/projects/jquery-dotimeout-plugin/
// GitHub       - http://github.com/cowboy/jquery-dotimeout/
// Source       - http://github.com/cowboy/jquery-dotimeout/raw/master/jquery.ba-dotimeout.js
// (Minified)   - http://github.com/cowboy/jquery-dotimeout/raw/master/jquery.ba-dotimeout.min.js (1.0kb)
//
// About: License
//
// Copyright (c) 2010 "Cowboy" Ben Alman,
// Dual licensed under the MIT and GPL licenses.
// http://benalman.com/about/license/
//
// About: Examples
//
// These working examples, complete with fully commented code, illustrate a few
// ways in which this plugin can be used.
//
// Debouncing      - http://benalman.com/code/projects/jquery-dotimeout/examples/debouncing/
// Delays, Polling - http://benalman.com/code/projects/jquery-dotimeout/examples/delay-poll/
// Hover Intent    - http://benalman.com/code/projects/jquery-dotimeout/examples/hoverintent/
//
// About: Support and Testing
//
// Information about what version or versions of jQuery this plugin has been
// tested with, what browsers it has been tested in, and where the unit tests
// reside (so you can test it yourself).
//
// jQuery Versions - 1.3.2, 1.4.2
// Browsers Tested - Internet Explorer 6-8, Firefox 2-3.6, Safari 3-4, Chrome 4-5, Opera 9.6-10.1.
// Unit Tests      - http://benalman.com/code/projects/jquery-dotimeout/unit/
//
// About: Release History
//
// 1.0 - (3/3/2010) Callback can now be a string, in which case it will call
//       the appropriate $.method or $.fn.method, depending on where .doTimeout
//       was called. Callback must now return `true` (not just a truthy value)
//       to poll.
// 0.4 - (7/15/2009) Made the "id" argument optional, some other minor tweaks
// 0.3 - (6/25/2009) Initial release

(function($){
    '$:nomunge'; // Used by YUI compressor.

    var cache = {},

        // Reused internal string.
        doTimeout = 'doTimeout',

        // A convenient shortcut.
        aps = Array.prototype.slice;

    // Method: jQuery.doTimeout
    //
    // Initialize, cancel, or force execution of a callback after a delay.
    //
    // If delay and callback are specified, a doTimeout is initialized. The
    // callback will execute, asynchronously, after the delay. If an id is
    // specified, this doTimeout will override and cancel any existing doTimeout
    // with the same id. Any additional arguments will be passed into callback
    // when it is executed.
    //
    // If the callback returns true, the doTimeout loop will execute again, after
    // the delay, creating a polling loop until the callback returns a non-true
    // value.
    //
    // Note that if an id is not passed as the first argument, this doTimeout will
    // NOT be able to be manually canceled or forced. (for debouncing, be sure to
    // specify an id).
    //
    // If id is specified, but delay and callback are not, the doTimeout will be
    // canceled without executing the callback. If force_mode is specified, the
    // callback will be executed, synchronously, but will only be allowed to
    // continue a polling loop if force_mode is true (provided the callback
    // returns true, of course). If force_mode is false, no polling loop will
    // continue, even if the callback returns true.
    //
    // Usage:
    //
    // > jQuery.doTimeout( [ id, ] delay, callback [, arg ... ] );
    // > jQuery.doTimeout( id [, force_mode ] );
    //
    // Arguments:
    //
    //  id - (String) An optional unique identifier for this doTimeout. If id is
    //    not specified, the doTimeout will NOT be able to be manually canceled or
    //    forced.
    //  delay - (Number) A zero-or-greater delay in milliseconds after which
    //    callback will be executed.
    //  callback - (Function) A function to be executed after delay milliseconds.
    //  callback - (String) A jQuery method to be executed after delay
    //    milliseconds. This method will only poll if it explicitly returns
    //    true.
    //  force_mode - (Boolean) If true, execute that id's doTimeout callback
    //    immediately and synchronously, continuing any callback return-true
    //    polling loop. If false, execute the callback immediately and
    //    synchronously but do NOT continue a callback return-true polling loop.
    //    If omitted, cancel that id's doTimeout.
    //
    // Returns:
    //
    //  If force_mode is true, false or undefined and there is a
    //  yet-to-be-executed callback to cancel, true is returned, but if no
    //  callback remains to be executed, undefined is returned.

    $[doTimeout] = function() {
        return p_doTimeout.apply( window, [ 0 ].concat( aps.call( arguments ) ) );
    };

    // Method: jQuery.fn.doTimeout
    //
    // Initialize, cancel, or force execution of a callback after a delay.
    // Operates like <jQuery.doTimeout>, but the passed callback executes in the
    // context of the jQuery collection of elements, and the id is stored as data
    // on the first element in that collection.
    //
    // If delay and callback are specified, a doTimeout is initialized. The
    // callback will execute, asynchronously, after the delay. If an id is
    // specified, this doTimeout will override and cancel any existing doTimeout
    // with the same id. Any additional arguments will be passed into callback
    // when it is executed.
    //
    // If the callback returns true, the doTimeout loop will execute again, after
    // the delay, creating a polling loop until the callback returns a non-true
    // value.
    //
    // Note that if an id is not passed as the first argument, this doTimeout will
    // NOT be able to be manually canceled or forced (for debouncing, be sure to
    // specify an id).
    //
    // If id is specified, but delay and callback are not, the doTimeout will be
    // canceled without executing the callback. If force_mode is specified, the
    // callback will be executed, synchronously, but will only be allowed to
    // continue a polling loop if force_mode is true (provided the callback
    // returns true, of course). If force_mode is false, no polling loop will
    // continue, even if the callback returns true.
    //
    // Usage:
    //
    // > jQuery('selector').doTimeout( [ id, ] delay, callback [, arg ... ] );
    // > jQuery('selector').doTimeout( id [, force_mode ] );
    //
    // Arguments:
    //
    //  id - (String) An optional unique identifier for this doTimeout, stored as
    //    jQuery data on the element. If id is not specified, the doTimeout will
    //    NOT be able to be manually canceled or forced.
    //  delay - (Number) A zero-or-greater delay in milliseconds after which
    //    callback will be executed.
    //  callback - (Function) A function to be executed after delay milliseconds.
    //  callback - (String) A jQuery.fn method to be executed after delay
    //    milliseconds. This method will only poll if it explicitly returns
    //    true (most jQuery.fn methods return a jQuery object, and not `true`,
    //    which allows them to be chained and prevents polling).
    //  force_mode - (Boolean) If true, execute that id's doTimeout callback
    //    immediately and synchronously, continuing any callback return-true
    //    polling loop. If false, execute the callback immediately and
    //    synchronously but do NOT continue a callback return-true polling loop.
    //    If omitted, cancel that id's doTimeout.
    //
    // Returns:
    //
    //  When creating a <jQuery.fn.doTimeout>, the initial jQuery collection of
    //  elements is returned. Otherwise, if force_mode is true, false or undefined
    //  and there is a yet-to-be-executed callback to cancel, true is returned,
    //  but if no callback remains to be executed, undefined is returned.

    $.fn[doTimeout] = function() {
        var args = aps.call( arguments ),
            result = p_doTimeout.apply( this, [ doTimeout + args[0] ].concat( args ) );

        return typeof args[0] === 'number' || typeof args[1] === 'number'
            ? this
            : result;
    };

    function p_doTimeout( jquery_data_key ) {
        var that = this,
            elem,
            data = {},

            // Allows the plugin to call a string callback method.
            method_base = jquery_data_key ? $.fn : $,

            // Any additional arguments will be passed to the callback.
            args = arguments,
            slice_args = 4,

            id        = args[1],
            delay     = args[2],
            callback  = args[3];

        if ( typeof id !== 'string' ) {
            slice_args--;

            id        = jquery_data_key = 0;
            delay     = args[1];
            callback  = args[2];
        }

        // If id is passed, store a data reference either as .data on the first
        // element in a jQuery collection, or in the internal cache.
        if ( jquery_data_key ) { // Note: key is 'doTimeout' + id

            // Get id-object from the first element's data, otherwise initialize it to {}.
            elem = that.eq(0);
            elem.data( jquery_data_key, data = elem.data( jquery_data_key ) || {} );

        } else if ( id ) {
            // Get id-object from the cache, otherwise initialize it to {}.
            data = cache[ id ] || ( cache[ id ] = {} );
        }

        // Clear any existing timeout for this id.
        data.id && clearTimeout( data.id );
        delete data.id;

        // Clean up when necessary.
        function cleanup() {
            if ( jquery_data_key ) {
                elem.removeData( jquery_data_key );
            } else if ( id ) {
                delete cache[ id ];
            }
        };

        // Yes, there actually is a setTimeout call in here!
        function actually_setTimeout() {
            data.id = setTimeout( function(){ data.fn(); }, delay );
        };

        if ( callback ) {
            // A callback (and delay) were specified. Store the callback reference for
            // possible later use, and then setTimeout.
            data.fn = function( no_polling_loop ) {

                // If the callback value is a string, it is assumed to be the name of a
                // method on $ or $.fn depending on where doTimeout was executed.
                if ( typeof callback === 'string' ) {
                    callback = method_base[ callback ];
                }

                callback.apply( that, aps.call( args, slice_args ) ) === true && !no_polling_loop

                    // Since the callback returned true, and we're not specifically
                    // canceling a polling loop, do it again!
                    ? actually_setTimeout()

                    // Otherwise, clean up and quit.
                    : cleanup();
            };

            // Set that timeout!
            actually_setTimeout();

        } else if ( data.fn ) {
            // No callback passed. If force_mode (delay) is true, execute the data.fn
            // callback immediately, continuing any callback return-true polling loop.
            // If force_mode is false, execute the data.fn callback immediately but do
            // NOT continue a callback return-true polling loop. If force_mode is
            // undefined, simply clean up. Since data.fn was still defined, whatever
            // was supposed to happen hadn't yet, so return true.
            delay === undefined ? cleanup() : data.fn( delay === false );
            return true;

        } else {
            // Since no callback was passed, and data.fn isn't defined, it looks like
            // whatever was supposed to happen already did. Clean up and quit!
            cleanup();
        }

    };

})(jQuery);


function RecommLink(URL, membername) {
    var IE = (document.all) ? true : false;

    if (IE) {
        window.clipboardData.setData('Text', URL);
        alert(membername+'님의 추천코드가 복사되었습니다.\r\n페이스북,트위터,블로그,카페 게시판등에 Ctrl+V로 붙여넣기 하세요.');
    } else {
        temp = prompt( membername+"님의 추천코드 주소입니다.\r\nCtrl+C를 눌러 복사하시어 페이스북,블로그,카페등에 Ctrl+V로 붙여넣기 하세요.", URL );
    }
}

/*
function fbaccess(appid, site_domain, width, height) {
	var win;
	var style = "height="+height+",width="+width+",toolbar=no,directories=no, status=no,menubar=no,scrollbars=yes,resizable=yes, modal=no";
	var access = "http://m.facebook.com/dialog/oauth?client_id="+appid+"&redirect_uri=http://"+site_domain+"/popup/fbwrite&scope=email, publish_actions, user_likes,publish_actions";
    //window.location.href = access;
    win = window.open(access, 'snsPopup',style );
    win.opener.self;
}
*/

function sendSns(sns, rc_url, f_code, key, txt1)
{
    var o;

    $.ajax({
        type : "post",
        async : false,
        url : "/common/getRecommScode.do",
        data:  {
            "rc_url":rc_url
        },
        datatype:"json",
        success:function(data){
            //console.log(data);
            if( data.success ) {

                var url = data.message;
                var _url = encodeURIComponent(url);
                var txt = txt1+'\r\n회원가입시 추천인코드('+f_code+')를 입력하여 주세요.';
                var _txt = encodeURIComponent(txt);
                var _br  = encodeURIComponent('\r\n');

                switch(sns)
                {
                    case 'facebook':
                        o = {
                            method:'facebook',
                        };
                        break;

                    case 'twitter':
                        o = {
                            method:'popup',
                            url:'http://twitter.com/intent/tweet?text=' + _txt + '&url=' + _url
                        };
                        break;

                    case 'kakaotalk':
                        o = {
                            method:'web2appkakao',
                            param:'sendurl?msg=' + _txt + '&url=' + _url + '&type=link&apiver=2.0.1&appver=2.0&appid=dev.epiloum.net&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                            a_store:'itms-apps://itunes.apple.com/app/id362057947?mt=8',
                            g_store:'market://details?id=com.kakao.talk',
                            a_proto:'kakaolink://',
                            g_proto:'scheme=kakaolink;package=com.kakao.talk'
                        };
                        break;

                    case 'kakaostory':

                        o = {
                            method:'web2kakaostory',
                            param:'posting?post=' + _txt + _br + _url + '&apiver=1.0&appver=2.0&appid='+url+'&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                            a_store:'itms-apps://itunes.apple.com/app/id486244601?mt=8',
                            g_store:'market://details?id=com.kakao.story',
                            a_proto:'storylink://',
                            g_proto:'scheme=kakaolink;package=com.kakao.story'
                        };
                        break;

                    case 'band':
                        o = {
                            method:'web2appband',
                            param:'create/post?text=' + _txt + _br + _url,
                            a_store:'itms-apps://itunes.apple.com/app/id542613198?mt=8',
                            g_store:'market://details?id=com.nhn.android.band',
                            a_proto:'bandapp://',
                            g_proto:'scheme=bandapp;package=com.nhn.android.band'
                        };
                        break;

                    default:
                        alert('지원하지 않는 SNS입니다.');
                        return false;
                }

                switch(o.method)
                {
                    case 'facebook':
                        FB.ui( {
                            method: 'feed',
                            name: "엠엔프라이스 추천!!",
                            link: url,
                            picture: "http://img.mnprice.com/data/upload/fb_popup_01.jpg",
                            caption: url,
                            description: txt,
                            actions: {"name":"엠엔프라이스", "link":url}
                        }, function( response ) {
                            // do nothing
                        } );
                        break;
                    case 'popup':
                        window.open(o.url, "share_popup", "width=500, height=450, resizable=no");
                        break;

                    case 'web2appband':
                        if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
                        {
                            // Android, 아이폰
                            location.href = 'bandapp://create/post?text=' + _txt + _br + _url + '&route='+_url;
                        }
                        else
                        {
                            window.open("http://band.us/plugin/share?body="+_txt + _br + _url +"&route="+_url+"&url="+_url, "share_band", "width=410, height=540, resizable=no");

                        }
                        break;

                    case 'web2appkakao':
                        if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
                        {
                            // 사용할 앱의 JavaScript 키를 설정해 주세요.
                            Kakao.init(key);

                            // 카카오톡 링크 버튼을 생성합니다. 처음 한번만 호출하면 됩니다.
                            Kakao.Link.createTalkLinkButton({
                                container: '.kakaoBtn',
                                label: txt ,
                                image: {
                                    src: 'http://img.mnprice.com/data/banner/facebook_1110.jpg',
                                    width: '350',
                                    height: '200'
                                },
                                webButton: {
                                    text: '혜택받으러가기',
                                    url: data.message // 앱 설정의 웹 플랫폼에 등록한 도메인의 URL이어야 합니다.
                                }
                            });

                        }
                        else
                        {
                            alert('이 기능은 모바일에서만 사용할 수 있습니다.');
                        }
                        break;
                    case 'web2kakaostory':
                        Kakao.Story.share({
                            url: url,
                            text: txt
                        });
                        break;
                    case 'web2app':
                        if(navigator.userAgent.match(/android/i))
                        {
                            // Android
                            setTimeout(function(){ location.href = 'intent://' + o.param + '#Intent;' + o.g_proto + ';end'}, 100);
                        }
                        else if(navigator.userAgent.match(/(iphone)|(ipod)|(ipad)/i))
                        {
                            // Apple
                            setTimeout(function(){ location.href = o.a_store; }, 200);
                            setTimeout(function(){ location.href = o.a_proto + o.param }, 100);
                        }
                        else
                        {
                            alert('이 기능은 모바일에서만 사용할 수 있습니다.');
                        }
                        break;
                }

            } else {
                alert(data.message);
                return false;
            }
        }

    });
}

function getRcurl(rc_url) {

    var url = '';
    $.ajax({
        type : "post",
        async : false,
        url : "/common/getRecommScode.do",
        data:  {
            "rc_url":rc_url
        },
        datatype:"json",
        success:function(data){
            url = data.message;
        }
    });

    return url;

}

function sendSnsNotlogin(sns, rc_url, f_code, key, txt)
{

    var o;

    var url = rc_url;
    var _url = encodeURIComponent(rc_url);
    var _txt = encodeURIComponent(txt);
    var _br  = encodeURIComponent('\r\n');

    switch(sns)
    {
        case 'facebook':
            o = {
                method:'facebook',
            };
            break;

        case 'twitter':
            o = {
                method:'popup',
                url:'http://twitter.com/intent/tweet?text=' + _txt + '&url=' + _url
            };
            break;

        case 'kakaotalk':
            o = {
                method:'web2appkakao',
                param:'sendurl?msg=' + _txt + '&url=' + _url + '&type=link&apiver=2.0.1&appver=2.0&appid=dev.epiloum.net&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                a_store:'itms-apps://itunes.apple.com/app/id362057947?mt=8',
                g_store:'market://details?id=com.kakao.talk',
                a_proto:'kakaolink://',
                g_proto:'scheme=kakaolink;package=com.kakao.talk'
            };
            break;

        case 'kakaostory':

            o = {
                method:'web2kakaostory',
                param:'posting?post=' + _txt + _br + _url + '&apiver=1.0&appver=2.0&appid='+url+'&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                a_store:'itms-apps://itunes.apple.com/app/id486244601?mt=8',
                g_store:'market://details?id=com.kakao.story',
                a_proto:'storylink://',
                g_proto:'scheme=kakaolink;package=com.kakao.story'
            };
            break;

        case 'band':
            o = {
                method:'web2appband',
                param:'create/post?text=' + _txt + _br + _url,
                a_store:'itms-apps://itunes.apple.com/app/id542613198?mt=8',
                g_store:'market://details?id=com.nhn.android.band',
                a_proto:'bandapp://',
                g_proto:'scheme=bandapp;package=com.nhn.android.band'
            };
            break;

        default:
            alert('지원하지 않는 SNS입니다.');
            return false;
    }

    switch(o.method)
    {
        case 'facebook':

            FB.ui( {
                method: 'feed',
                message: "테스트 메세지",
                name: "엠엔프라이스 추천!!",
                link: url,
                picture: "http://img.mnprice.com/data/upload/note7_recommend.png",
                caption: url,
                description: txt,
                actions: {"name":"엠엔프라이스", "link":url}
            }, function( response ) {
                // do nothing
            } );
            break;
        case 'popup':
            window.open(o.url, "share_popup", "width=500, height=450, resizable=no");
            break;

        case 'web2appband':
            if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
            {
                // Android, 아이폰
                location.href = 'bandapp://create/post?text=' + _txt + _br + _url + '&route='+_url;
            }
            else
            {
                window.open("http://band.us/plugin/share?body="+_txt + _br + _url +"&route="+_url+"&url="+_url, "share_band", "width=410, height=540, resizable=no");

            }
            break;

        case 'web2appkakao':
            if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
            {
                // 사용할 앱의 JavaScript 키를 설정해 주세요.
                Kakao.init(key);

                // 카카오톡 링크 버튼을 생성합니다. 처음 한번만 호출하면 됩니다.
                Kakao.Link.createTalkLinkButton({
                    container: '.kakaoBtn',
                    label: txt ,
                    image: {
                        src: 'http://img.mnprice.com/data/banner/facebook_1110.jpg',
                        width: '350',
                        height: '200'
                    },
                    webButton: {
                        text: '혜택받으러가기',
                        url: data.message // 앱 설정의 웹 플랫폼에 등록한 도메인의 URL이어야 합니다.
                    }
                });

            }
            else
            {
                alert('이 기능은 모바일에서만 사용할 수 있습니다.');
            }
            break;
        case 'web2kakaostory':
            Kakao.Story.share({
                url: url,
                text: txt
            });
            break;
        case 'web2app':
            if(navigator.userAgent.match(/android/i))
            {
                // Android
                setTimeout(function(){ location.href = 'intent://' + o.param + '#Intent;' + o.g_proto + ';end'}, 100);
            }
            else if(navigator.userAgent.match(/(iphone)|(ipod)|(ipad)/i))
            {
                // Apple
                setTimeout(function(){ location.href = o.a_store; }, 200);
                setTimeout(function(){ location.href = o.a_proto + o.param }, 100);
            }
            else
            {
                alert('이 기능은 모바일에서만 사용할 수 있습니다.');
            }
            break;
    }

}


function sendSns_normal(sns, rc_url, f_code, key, txt1)
{
    var o;

    var url = rc_url;
    var _url = encodeURIComponent(url);
    var txt = txt1+'\r\n회원가입시 추천인코드('+f_code+')를 입력하여 주세요.';
    var _txt = encodeURIComponent(txt);
    var _br  = encodeURIComponent('\r\n');

    switch(sns)
    {
        case 'facebook':
            o = {
                method:'facebook',
            };
            break;

        case 'twitter':
            o = {
                method:'popup',
                url:'http://twitter.com/intent/tweet?text=' + _txt + '&url=' + _url
            };
            break;

        case 'kakaotalk':
            o = {
                method:'web2appkakao',
                param:'sendurl?msg=' + _txt + '&url=' + _url + '&type=link&apiver=2.0.1&appver=2.0&appid=dev.epiloum.net&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                a_store:'itms-apps://itunes.apple.com/app/id362057947?mt=8',
                g_store:'market://details?id=com.kakao.talk',
                a_proto:'kakaolink://',
                g_proto:'scheme=kakaolink;package=com.kakao.talk'
            };
            break;

        case 'kakaostory':

            o = {
                method:'web2kakaostory',
                param:'posting?post=' + _txt + _br + _url + '&apiver=1.0&appver=2.0&appid='+url+'&appname=' + encodeURIComponent('엠엔프라이스 추천!!'),
                a_store:'itms-apps://itunes.apple.com/app/id486244601?mt=8',
                g_store:'market://details?id=com.kakao.story',
                a_proto:'storylink://',
                g_proto:'scheme=kakaolink;package=com.kakao.story'
            };
            break;

        case 'band':
            o = {
                method:'web2appband',
                param:'create/post?text=' + _txt + _br + _url,
                a_store:'itms-apps://itunes.apple.com/app/id542613198?mt=8',
                g_store:'market://details?id=com.nhn.android.band',
                a_proto:'bandapp://',
                g_proto:'scheme=bandapp;package=com.nhn.android.band'
            };
            break;

        default:
            alert('지원하지 않는 SNS입니다.');
            return false;
    }

    switch(o.method)
    {
        case 'facebook':
            FB.ui( {
                method: 'feed',
                name: "엠엔프라이스 추천!!",
                link: url,
                picture: "http://img.mnprice.com/data/upload/fb_popup_01.jpg",
                caption: url,
                description: txt,
                actions: {"name":"엠엔프라이스", "link":url}
            }, function( response ) {
                // do nothing
            } );
            break;
        case 'popup':
            window.open(o.url, "share_popup", "width=500, height=450, resizable=no");
            break;

        case 'web2appband':
            if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
            {
                // Android, 아이폰
                location.href = 'bandapp://create/post?text=' + _txt + _br + _url + '&route='+_url;
            }
            else
            {
                window.open("http://band.us/plugin/share?body="+_txt + _br + _url +"&route="+_url+"&url="+_url, "share_band", "width=410, height=540, resizable=no");

            }
            break;

        case 'web2appkakao':
            if(navigator.userAgent.match(/(android)|(iphone)|(ipod)|(ipad)/i))
            {
                // 사용할 앱의 JavaScript 키를 설정해 주세요.
                Kakao.init(key);

                // 카카오톡 링크 버튼을 생성합니다. 처음 한번만 호출하면 됩니다.
                Kakao.Link.createTalkLinkButton({
                    container: '.kakaoBtn',
                    label: txt ,
                    image: {
                        src: 'http://img.mnprice.com/data/banner/facebook_1110.jpg',
                        width: '350',
                        height: '200'
                    },
                    webButton: {
                        text: '혜택받으러가기',
                        url: data.message // 앱 설정의 웹 플랫폼에 등록한 도메인의 URL이어야 합니다.
                    }
                });

            }
            else
            {
                alert('이 기능은 모바일에서만 사용할 수 있습니다.');
            }
            break;
        case 'web2kakaostory':
            Kakao.Story.share({
                url: url,
                text: txt
            });
            break;
        case 'web2app':
            if(navigator.userAgent.match(/android/i))
            {
                // Android
                setTimeout(function(){ location.href = 'intent://' + o.param + '#Intent;' + o.g_proto + ';end'}, 100);
            }
            else if(navigator.userAgent.match(/(iphone)|(ipod)|(ipad)/i))
            {
                // Apple
                setTimeout(function(){ location.href = o.a_store; }, 200);
                setTimeout(function(){ location.href = o.a_proto + o.param }, 100);
            }
            else
            {
                alert('이 기능은 모바일에서만 사용할 수 있습니다.');
            }
            break;
    }



}


function wrapWindowByMask2(){
    //화면의 높이와 너비를 구한다.
    var maskHeight = $(document).height();
    var windowheight = $(window).height();
    var maskWidth = $(window).width();

    //마스크의 높이와 너비를 화면 것으로 만들어 전체 화면을 채운다.
    $('#comparemask').css({'width':maskWidth,'height':maskHeight});

    //애니메이션 효과 - 일단 1초동안 까맣게 됐다가 80% 불투명도로 간다.
    $('#comparemask').fadeTo("fast",0.5);

}

//레이어 가운데 띄우고 마스크 띄우기
function toggleLayer2( s ) {

    var zidx = "10";

    if(s == "on") {

        var layer_idx = Number(zidx) + 10;
        $("#comparemask").css("z-index", layer_idx);
        wrapWindowByMask2();//배경 깔기

    }

    if(s == "off") {
        $("#comparemask").hide();
    }

}

//사이즈 리사이징
function ResizingLayer() {

    if($("#lay_mask").css("display") == "block") {
        //화면의 높이와 너비를 구한다.
        var maskHeight = $(document).height();
        var maskWidth = $(window).width();

        //마스크의 높이와 너비를 화면 것으로 만들어 전체 화면을 채운다.
        $("#lay_mask").css({'width':maskWidth,'height':maskHeight});

        $(".PopupLayer").each(function () {
            var left = ( $(window).scrollLeft() + ($(window).width() - $(this).width()) / 2 );
            var top = ( $(window).scrollTop() + ($(window).height() - $(this).height()) / 2 );

            if(top<0) top = 0;
            if(left<0) left = 0;

            $(this).css({"left":left, "top":top});
        });
    }
}


//아래부터 메인 계산식---------------------------------------------------------------


$(document).on("click", ".linkurl", function(){
    location.href= $(this).attr("opt");
});

$(document).on("click", ".comparecheck", function(){

    //세션에 저장하는 루틴을 만들자.
    /*
    $.ajax({
        type : "post",
        async : true,
        url : "/common/setSessionCompare.do",
        data: {
            good_seq : $(this).attr("seq")
        },
        datatype:"json",
        success:function(data){

        }

    });
    */

    var compareimg = $(this).attr("img");
    var compareseq = $(this).attr("seq");

    if( $(this).is(":checked") ) {

        $(this).parent().children("label").css("color","#5416b8");
        var itemcheck = $("#compitemcnt").val();
        if( itemcheck == 3 ) {
            alert("간편비교는 최대 3개만 가능합니다.");
            return false;
        }
        var itemcnt = parseInt(itemcheck)+1;

        var compareitem = "#compareitem"+itemcnt;
        $(compareitem).attr("compareseq", compareseq);
        $(compareitem).children(".itemimg").attr("src", compareimg ).css("width", 98 );
        $(compareitem).children(".itemimg").attr("compareseq", compareseq); //고유값 저장
        $(compareitem).children(".compareitemclose").show();
        $("#compitemcnt").val([itemcnt]);
        if( itemcheck == 0 ) {
            //$("#comparebox").show();
            $("#comparechoicebox").show();
        }

    } else {

        $(this).parent().children("label").css("color","#333333");
        var itemcheck = $("#compitemcnt").val();
        var itemcnt = parseInt(itemcheck)-1;
        if( itemcnt < 0 ) {
            itemcnt = 0;
        }

        $("#compitemcnt").val([itemcnt]);
        if( itemcnt == 0 ) {
            $("#comparebox").hide();
            //$( "#comparebox" ).animate({bottom:"-518"}, 0);
        }

        var compareitem1check = $("#compareitem1").attr("compareseq");
        var compareitem2check = $("#compareitem2").attr("compareseq");
        var compareitem3check = $("#compareitem3").attr("compareseq");

        var target = "";
        if( compareseq == compareitem1check ) {
            target = 1;
        } else if( compareseq == compareitem2check ) {
            target = 2;
        } else if( compareseq == compareitem3check ) {
            target = 3;
        }

        $("#compitemcnt").val([itemcnt]);

        closeitem( target, itemcnt, 1 );

    }
});

$(document).on("click", ".compare_close_btn,.comparechoicebox_close_btn", function(){
    var compare1 = $("#compareitem1").attr("compareseq");
    var compare2 = $("#compareitem2").attr("compareseq");
    var compare3 = $("#compareitem3").attr("compareseq");

    $("."+compare1).prop("checked",false);  //체크박스 해제
    $("."+compare2).prop("checked",false);  //체크박스 해제
    $("."+compare3).prop("checked",false);  //체크박스 해제
    $("."+compare1).parent().children("label").removeAttr('style');;  //체크박스 해제
    $("."+compare2).parent().children("label").removeAttr('style');  //체크박스 해제
    $("."+compare3).parent().children("label").removeAttr('style');  //체크박스 해제

    $("#compareitem1").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
    $("#compareitem1").children(".itemimg").removeAttr("compareseq");
    $("#compareitem1").removeAttr("compareseq");
    $("#compareitem1").children(".compareitemclose").hide();

    $("#compareitem2").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
    $("#compareitem2").children(".itemimg").removeAttr("compareseq");
    $("#compareitem2").removeAttr("compareseq");
    $("#compareitem2").children(".compareitemclose").hide();

    $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
    $("#compareitem3").children(".itemimg").removeAttr("compareseq");
    $("#compareitem3").removeAttr("compareseq");
    $("#compareitem3").children(".compareitemclose").hide();

    $("#compitemcnt").val(["0"]);

    /*
    $("#comparebox").animate({bottom:"-478"}, 0);
    $(".comparetobtn").attr("opt","up");
    $(".comparetobtn > img").attr("src","/resources/img/201/compare_top_btn_short_up.png");
    */
    $("#comparebox").hide();
    $("#comparemask").hide();
    $("#comparechoicebox").hide();

});

$(document).on("click", ".compareitemclose", function(){
    var target = $(this).parent().attr("opt");
    var itemcheck = $("#compitemcnt").val();
    var itemcnt = parseInt(itemcheck)-1;
    if( itemcnt < 0 ) {
        itemcnt = 0;
    }
    $("#compitemcnt").val([itemcnt]);

    var indexseq = "."+$(this).parent().children(".itemimg").attr("compareseq");
    $(indexseq).prop("checked",false);  //체크박스 해제
    $(indexseq).parent().children("label").removeAttr("style"); //전체 비교하기 색상 삭제 해제

    closeitem( target, itemcnt, 1);

});

$(document).on("click", ".comparestartbtn", function(){
    getAjaxitem(1);
});

$(document).on("change", "#rate1", function(){
    var rateseq = $(this).val();
    var goodseq = $("#goodseq1").val();
    changeLinkurl_short(1,0);
    /*getRatelists(1, goodseq, rateseq );*/
});
$(document).on("change", "#rate2", function(){
    var rateseq = $(this).val();
    var goodseq = $("#goodseq2").val();
    changeLinkurl_short(2,0);
});
$(document).on("change", "#rate3", function(){
    var rateseq = $(this).val();
    var goodseq = $("#goodseq3").val();
    changeLinkurl_short(3,0);
});

$(document).on("change", "#gaip_type1", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq1").val();
    changeLinkurl_short(1,0);
});
$(document).on("change", "#gaip_type2", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq2").val();
    changeLinkurl_short(2,0);
});
$(document).on("change", "#gaip_type3", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq3").val();
    changeLinkurl_short(3,0);
});

$(document).on("change", "#yakjung1", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq1").val();
    changeLinkurl_short(1,0);
});
$(document).on("change", "#yakjung2", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq2").val();
    changeLinkurl_short(2,0);
});
$(document).on("change", "#yakjung3", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq3").val();
    changeLinkurl_short(3,0);
});

$(document).on("change", "#jiwon_type1", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq1").val();
    changeLinkurl_short(1,0);
});
$(document).on("change", "#jiwon_type2", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq2").val();
    changeLinkurl_short(2,0);
});
$(document).on("change", "#jiwon_type3", function(){
    var rateseq = $("#rate1").val();
    var goodseq = $("#goodseq3").val();
    changeLinkurl_short(3,0);
});

$(document).on("click", ".comparelinkbtn", function(){
    var goodseq = $(this).attr("goodseq");
    var cnt = $(this).attr("opt");
    var gaip_typetext = "select[name='gaip_type"+cnt+"']";
    var gaip_type = $(gaip_typetext).val();
    var ratetext = "#rate"+cnt;
    var rateseq = $(ratetext).val();
    location.href = "/common/redirecturl.do?seq="+goodseq+"&gaip_type="+gaip_type+"&rateseq="+rateseq;
});

$(document).on("click", ".reviewgoodcall", function(){
    var goodseq = $(this).attr("goodseq");
    var gaip_type = 3;
    var rateseq = $(this).attr("rateseq");

    location.href = "/common/redirecturl.do?seq="+goodseq+"&gaip_type="+gaip_type+"&rateseq="+rateseq;
});

$(document).on("click", ".gourl", function(){
    var url = $(this).attr("opt");
    location.href = url;
});

$(document).on("click", ".gourl_blank", function(){
    var url = $(this).attr("opt");
    window.open(url);
});

$(document).on("click", ".compare_top_btn", function(){

    var updowncheck = $(".comparetobtn").attr("opt");
    if(updowncheck == "up"){
        toggleLayer2('on');
        //$( "#comparebox" ).animate({bottom:"+=535"}, 500);
        $(".comparetobtn > img").attr("src","/resources/img/201/compare_top_btn_short_down.png");
        $(".comparetobtn").attr("opt","down");

        $(".comparestartbtn").trigger("click");

    } else {
        toggleLayer2('off');
        $( "#comparebox" ).animate({bottom:"-518"}, 0);
        $(".comparetobtn > img").attr("src","/resources/img/201/compare_top_btn_short_up.png");
        $(".comparetobtn").attr("opt","up");
    }

});

$(document).on("click", ".telecomcompbtn", function(){

    var p_group = $(this).attr("p_group");

    $.ajax({
        type : "post",
        async : true,
        url : "/common/telecomcompareProcess.do",
        data: {
            p_group : p_group
        },
        datatype:"json",
        success:function(data){
            var cnt = 0;
            $("#compitemcnt").val(["0"]);
            $.each( data, function( key, item ) {
                cnt = cnt+1;
                var compareimg = "http://img.mnprice.com/data/model/"+item.p_img;
                var compareseq = item.seq;

                var itemcheck = $("#compitemcnt").val();
                if( itemcheck == 3 ) {
                    alert("간편비교는 최대 3개만 가능합니다.");
                    return false;
                }

                var itemcnt = parseInt(itemcheck)+1;

                var compareitem = "#compareitem"+itemcnt;
                $(compareitem).attr("compareseq", compareseq);
                $(compareitem).children(".itemimg").attr("src", compareimg ).css("width", 98 );
                $(compareitem).children(".itemimg").attr("compareseq", compareseq); //고유값 저장
                $(compareitem).children(".compareitemclose").show();
                $("#compitemcnt").val([itemcnt]);
                if( itemcheck == 0 ) {
                    //$(".comparechoicebox_close_btn").trigger("click");
                    $("#comparebox").show();
                }

            });

            if(cnt == 2){
                noitem(3);
            } else if(cnt == 1){
                noitem(2);
                noitem(3);
            } else if(cnt == 0) {
                alert("비교할 대상이 존재하지 않습니다.");
                return false;
            }

            /*$(".comparechoicebox_close_btn").trigger("click");*/
            $(".comparecheck").prop("checked",false);  //전체 체크박스 해제
            $(".comparecheck").parent().children("label").removeAttr("style");; //전체 비교하기 색상 삭제 해제

            $(".comparestartbtn").trigger("click");
        }

    });

});


$("#compitemcnt").val(["0"]);  //간편비교 clear
$(".comparecheck").prop("checked",false);   //간편비교 clear

function getAjaxitem(startbtn) {

    var itemcheck = $("#compitemcnt").val();
    var seqval = "";
    if( itemcheck == 0 ) {
        alert("1개이상 비교상품을 선택하여 주세요.");
        return false;
    } else if( itemcheck == 1 ) {
        seqval = $("#compareitem1").children(".itemimg").attr("compareseq");
    } else if( itemcheck == 2 ) {
        seqval = $("#compareitem1").children(".itemimg").attr("compareseq")+ ","+
            $("#compareitem2").children(".itemimg").attr("compareseq");
    } else if( itemcheck == 3 ) {
        seqval = $("#compareitem1").children(".itemimg").attr("compareseq")+","+
            $("#compareitem2").children(".itemimg").attr("compareseq")+","+
            $("#compareitem3").children(".itemimg").attr("compareseq");
    }

    var updowncheck = $(".comparetobtn").attr("opt");
    if(updowncheck == "up" && startbtn == 1) {
        toggleLayer2('on');
        /*$( "#comparebox" ).animate({bottom:"+=535"}, 500);*/
        $(".comparetobtn").attr("opt","down");
        $(".comparetobtn > img").attr("src","/resources/img/201/compare_top_btn_short_down.png");
    }

    $.ajax({
        type : "post",
        async : true,
        url : "/common/compareProcess.do",
        data: {
            seqval:seqval
        },
        datatype:"json",
        success:function(data){
            //console.log(data);
            var cnt = 0;

            $.each( data, function( key, item ) {
                cnt = cnt+1;

                var goodseqtext = "input[name='goodseq"+cnt+"']" ;
                var telecomtext = "input[name='telecom"+cnt+"']" ;
                var new_discnt_price_checktext = "input[name='new_discnt_price_check"+cnt+"']" ;
                var mnp_discnt_price_checktext = "input[name='mnp_discnt_price_check"+cnt+"']" ;
                var bosang_discnt_price_checktext = "input[name='bosang_discnt_price_check"+cnt+"']" ;
                var modelimg = ".modelimg"+cnt ;
                var model = ".model"+cnt ;
                var modelnickname = ".modelnickname"+cnt ;
                var gaip_type_area = ".gaip_type_area"+cnt;
                var yakjung_area = ".yakjung_area"+cnt;
                var halbu_area = ".halbu_area"+cnt;
                var jiwon_type_area = ".jiwon_type_area"+cnt;
                var telecom_area = ".telecom_area"+cnt;
                var comparelinkbtn = ".comparelinkbtn"+cnt;

                $(goodseqtext).val(item.seq);
                $(telecomtext).val(item.telecom);

                if( item.telecom == "SKT") {
                    $(telecom_area).html("<img src='/resources/img/203/icon_skt.png'>");
                } else if( item.telecom == "KTF") {
                    $(telecom_area).html("<img src='/resources/img/203/icon_ktf.png'>");
                } else if( item.telecom == "LGT") {
                    $(telecom_area).html("<img src='/resources/img/203/icon_lgt.png'>");
                } else if( item.telecom == "CJH") {
                    $(telecom_area).html("<img src='/resources/img/203/icon_cjh.png'>");
                } else if( item.telecom == "TPL") {
                    $(telecom_area).html("<img src='/resources/img/203/icon_tpl.png'>");
                }
                $(new_discnt_price_checktext).val(item.new_discnt_price_check);
                $(mnp_discnt_price_checktext).val(item.mnp_discnt_price_check);
                $(bosang_discnt_price_checktext).val(item.bosang_discnt_price_check);
                $(modelimg).html("<img src='http://img.mnprice.com/data/model/"+item.p_img+"' width='100' >");
                $(model).html(item.model);
                $(modelnickname).html(item.p_nickname);

                var gaip_type = "";
                if(item.new_gaip_type == '1') {
                    if(item.mnp_gaip_type == '0' && item.bosang_gaip_type == '0') {
                        gaip_type = gaip_type+"<option value='1' selected='selected'>신규가입</option>";
                        //new_gaip_type = "<input type='radio' name='gaip_type"+cnt+"' value='1' goodseq='"+item.seq+"' checked='checked'>신규가입";
                    } else {
                        gaip_type = gaip_type+"<option value='1'>신규가입</option>";
                        //new_gaip_type = "<input type='radio' name='gaip_type"+cnt+"' value='1' goodseq='"+item.seq+"'>신규가입";
                    }
                } else {
                    //new_gaip_type = "<input type='radio' name='gaip_type"+cnt+"' value='1' goodseq='"+item.seq+"' disabled='disabled'>신규가입";
                }

                var mnp_gaip_type = "";
                if(item.mnp_gaip_type == '1') {
                    gaip_type = gaip_type+"<option value='2' selected='selected'>번호이동</option>";
                } else {
                    //gaip_type = "<input type='radio' name='gaip_type"+cnt+"' value='2' goodseq='"+item.seq+"' disabled='disabled'>번호이동";
                }

                var bosang_gaip_type = "";
                if(item.bosang_gaip_type == '1') {
                    if(item.mnp_gaip_type == '1') {
                        gaip_type = gaip_type+"<option value='3'>기기변경</option>";
                    } else {
                        gaip_type = gaip_type+"<option value='3' selected='selected'>기기변경</option>";
                    }

                } else {
                    //bosang_gaip_type = "<input type='radio' name='gaip_type"+cnt+"' value='3' goodseq='"+item.seq+"' disabled='disabled'>기기변경";
                }
                $(gaip_type_area).html(gaip_type);
                $(yakjung_area).html("24개월");
                $(halbu_area).html("<option value='24' selected='selected'>24개월</option><option value='30'>30개월</option>");
                $(jiwon_type_area).html("<option value='1'>공시지원금</option><option value='2' selected='selected'>선택약정할인</option>");
                $(comparelinkbtn).html("<input type='button' class='comparelinkbtn btnblack' value='신청하기' goodseq='"+item.seq+"' opt='"+cnt+"'>");

                getRatelists(cnt, item.seq, "");

            });

            if(cnt == 2){
                noitem(3);
            } else if(cnt == 1){
                noitem(2);
                noitem(3);
            }
        }
    });

    $("#comparechoicebox").hide();
    $("#comparebox").show();
    $("#comparemask").css("display","block");

}

function closeitem( target, itemcnt, closebtn ) {

    var compareitem2img = $("#compareitem2").children(".itemimg").attr("src");
    var compareitem2seq = $("#compareitem2").children(".itemimg").attr("compareseq");
    var compareitem3img = $("#compareitem3").children(".itemimg").attr("src");
    var compareitem3seq = $("#compareitem3").children(".itemimg").attr("compareseq");

    if( target == 1 ) {

        $("#compareitem1").children(".itemimg").attr("src", compareitem2img ).css("width", 98 );
        $("#compareitem1").children(".itemimg").attr("compareseq", compareitem2seq );
        $("#compareitem1").attr("compareseq", compareitem2seq );

        if( itemcnt == 0 ) {

            $("#compareitem1").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem1").children(".itemimg").removeAttr("compareseq");
            $("#compareitem1").removeAttr("compareseq");
            $("#compareitem1").children(".compareitemclose").hide();

            $("#compareitem2").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem2").children(".itemimg").removeAttr("compareseq");
            $("#compareitem2").removeAttr("compareseq");
            $("#compareitem2").children(".compareitemclose").hide();

            $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem3").children(".itemimg").removeAttr("compareseq");
            $("#compareitem3").removeAttr("compareseq");
            $("#compareitem3").children(".compareitemclose").hide();

            //$("#comparebox").animate({bottom:"-478"}, 0);
            $(".comparetobtn").attr("opt","up");
            $(".comparetobtn > img").attr("src","/resources/img/201/compare_top_btn_short_up.png");
            $("#comparebox").hide();

            toggleLayer2('off');

        } else if( itemcnt == 1 ) {

            $("#compareitem2").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem2").children(".itemimg").removeAttr("compareseq");
            $("#compareitem2").removeAttr("compareseq");
            $("#compareitem2").children(".compareitemclose").hide();

            $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem3").children(".itemimg").removeAttr("compareseq");
            $("#compareitem3").removeAttr("compareseq");
            $("#compareitem3").children(".compareitemclose").hide();

        } else {

            $("#compareitem2").children(".itemimg").attr("src", compareitem3img ).css("width", 98 );
            $("#compareitem2").children(".itemimg").attr("compareseq", compareitem3seq );
            $("#compareitem2").attr("compareseq", compareitem3seq );

            $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem3").children(".itemimg").removeAttr("compareseq");
            $("#compareitem3").removeAttr("compareseq");
            $("#compareitem3").children(".compareitemclose").hide();

        }

    } else if( target == 2 ) {


        if( itemcnt == 1 ) {

            $("#compareitem2").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem2").children(".itemimg").removeAttr("compareseq");
            $("#compareitem2").removeAttr("compareseq");
            $("#compareitem2").children(".compareitemclose").hide();

        } else {

            $("#compareitem2").children(".itemimg").attr("src", compareitem3img ).css("width", 98 );
            $("#compareitem2").children(".itemimg").attr("compareseq", compareitem3seq );
            $("#compareitem2").attr("compareseq", compareitem3seq );

            $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
            $("#compareitem3").children(".itemimg").removeAttr("compareseq");
            $("#compareitem3").removeAttr("compareseq");
            $("#compareitem3").children(".compareitemclose").hide();

        }


    } else if( target == 3 ) {

        $("#compareitem3").children(".itemimg").attr("src", "/resources/img/203/compare_noimg.png" ).css("width", 98 );
        $("#compareitem3").children(".itemimg").removeAttr("compareseq");
        $("#compareitem3").removeAttr("compareseq");
        $("#compareitem3").children(".compareitemclose").hide();

    }
    /*
    console.log("this");
    return false;
    if(itemcnt != 0 ) {
        getAjaxitem();
    }
    */

}

function noitem(cnt) {
    //console.log("noitem-01");
    var telecomtext = "input[name='telecom"+cnt+"']" ;
    var new_discnt_price_checktext = "input[name='new_discnt_price_check"+cnt+"']" ;
    var mnp_discnt_price_checktext = "input[name='mnp_discnt_price_check"+cnt+"']" ;
    var bosang_discnt_price_checktext = "input[name='bosang_discnt_price_check"+cnt+"']" ;
    var modelimg = ".modelimg"+cnt ;
    var model = ".model"+cnt ;
    var modelnickname = ".modelnickname"+cnt ;
    var gaip_type_area = ".gaip_type_area"+cnt;
    var yakjung_area = ".yakjung_area"+cnt;
    var halbu_area = ".halbu_area"+cnt;
    var jiwon_type_area = ".jiwon_type_area"+cnt;
    var telecom_area = ".telecom_area"+cnt;
    var ratelists = ".ratelists"+cnt ;
    var hap_pricetext = ".hap_price"+cnt ;
    var halbuwontext = ".halbuwon"+cnt;
    var comparelinkbtn = ".comparelinkbtn"+cnt;
    var compareitem = "#compareitem"+cnt;

    $(compareitem).children(".itemimg").attr("src","/resources/img/203/compare_noimg.png");
    $(compareitem).children(".compareitemclose").hide();

    $(telecom_area).html("");
    $(new_discnt_price_checktext).val(["0"]);
    $(mnp_discnt_price_checktext).val(["0"]);
    $(bosang_discnt_price_checktext).val(["0"]);
    $(modelimg).html("<img src='/resources/img/203/compare_noimg.png' >");
    $(model).html("비교상품을<br>선택하여 주세요");
    $(modelnickname).html("");
    $(gaip_type_area).html("");
    $(yakjung_area).html("");
    $(halbu_area).html("");
    $(jiwon_type_area).html("");
    $(ratelists).html("");
    $(hap_pricetext).html("");
    $(halbuwontext).html("");
    $(comparelinkbtn).html("");

}

function getRatelists( cnt, goodseq, rateseq) {
    //var boxcnt = ".compareitembox"+cnt+" ";
    var gaip_type = "#gaip_type"+cnt ;
    var ratelists = ".ratelists"+cnt ;

    //console.log("goodseq:"+goodseq);
    //console.log("gaip_type:"+$(gaip_type).val());

    $.ajax({
        type : "post",
        async : true,
        url : "/common/getRatelists.do",
        data :{
            "seqval" : goodseq,
            "gaip_type" : $(gaip_type).val()
        },
        datatype:"json",
        beforeSend: function() {
            //통신을 시작할때 처리
            //$('.cssload-fond').show().fadeIn(500);
        },
        complete: function() {
            //통신이 완료된 후 처리
            //$('.cssload-fond').fadeOut();
        },
        success:function(data){

            $(ratelists).empty();

            var rtntext = "";

            $(".jegong_area1").empty();
            $(".jegong_area2").empty();
            $(".jegong_area3").empty();

            $.each( data, function( key, item ) {

                var youth = "";
                if(item.youth == 1) {
                    youth = "(미)";
                }

                var rate_text = item.rate_name;
                if( rate_text.length > 18) {
                    rate_text = rate_text.substring(0,18)+"..";
                }
                if(rateseq != "" ) {
                    if(rateseq == item.seq ) {
                        rtntext = rtntext+"<option value='"+item.seq+"' selected>"+rate_text+youth+"</option>";
                    } else {
                        rtntext = rtntext+"<option value='"+item.seq+"'>"+rate_text+youth+"</option>";
                    }
                } else {
                    if(item.defaultcheck == 'Y') {
                        rtntext = rtntext+"<option value='"+item.seq+"' selected>"+rate_text+youth+"</option>";
                    } else {
                        rtntext = rtntext+"<option value='"+item.seq+"'>"+rate_text+youth+"</option>";
                    }
                }

            });
            /*console.log(rtntext);*/
            $(ratelists).html(rtntext);

            selectcss();
            changeLinkurl_short(cnt, 0);
        }
    });
}


function changeLinkurl_short(cnt,buga) {

    //var boxcnt = ".compareitembox"+cnt+" ";
    var gaip_typetext = "input:radio[name='gaip_type"+cnt+"']:checked" ;
    var rateseqtext = "select[name='rate"+cnt+"']" ;
    var telecomtext = "input[name='telecom"+cnt+"']" ;
    var yakjungtext = "#yakjung"+cnt;
    var new_discnt_price_checktext = "input[name='new_discnt_price_check"+cnt+"']" ;
    var mnp_discnt_price_checktext = "input[name='mnp_discnt_price_check"+cnt+"']" ;
    var bosang_discnt_price_checktext = "input[name='bosang_discnt_price_check"+cnt+"']" ;
    var jiwon_typetext = "#jiwon_type"+cnt ;
    var hap_pricetext = ".hap_price"+cnt ;
    var halbuwontext = ".halbuwon"+cnt;
    var jegongtext = ".jegong_area"+cnt;

    $.ajax({
        type : "post",
        async : true,
        url : "/common/rateDantong.do",
        data: {
            rateseq : $(rateseqtext).val(),
            telecom : $(telecomtext).val()
        },
        datatype:"json",
        beforeSend: function() {
            //통신을 시작할때 처리
            // $('.cssload-fond').show().fadeIn(500);
        },
        complete: function() {
            //통신이 완료된 후 처리
            //$('.cssload-fond').fadeOut();
        },
        success:function(data){

            var yakjung = $(yakjungtext).val();
            //$(".yakjungText").html(yakjung);

            var jegong = "";
            if( data.call_text == null || data.call_text == '' ) {

            } else {
                jegong = jegong+"<font style='font-weight:500;'>통화_</font>"+data.call_text+"<br>";
            }
            if( data.data_text == null || data.data_text == '' ) {

            } else {
                jegong = jegong+"<font style='font-weight:500;'>DATA_</font>"+data.data_text+"<br>";
            }
            if( data.sms_text == null || data.sms_text == '' ) {

            } else {
                jegong = jegong+"<font style='font-weight:500;'>SMS_</font>"+data.sms_text;
            }

            $(jegongtext).html("<div style='margin:15px 0 15px 0;'>"+jegong+"</div>");
            //$(".call_text").html(data.call_text);
            //$(".data_text").html(data.data_text);
            //$(".sms_text").html(data.sms_text);


            //가입타입 설정된 값에 따라 별로 discnt_price를 미지원으로 만드는 루틴
            var gaipradiocheck = $(gaip_typetext).val();
            var new_discnt_price_check = $(new_discnt_price_checktext).val();
            var mnp_discnt_price_check = $(mnp_discnt_price_checktext).val();
            var bosang_discnt_price_check = $(bosang_discnt_price_checktext).val();

            var discnt_price = 0;
            var gift_price = 0;

            if( gaipradiocheck == 1 ) {
                discnt_price = data.new_discnt_price;
                if( new_discnt_price_check == 0) {
                    discnt_price = 0;
                }

            } else if( gaipradiocheck == 2 ) {
                discnt_price = data.mnp_discnt_price;

            } else if( gaipradiocheck == 3 ) {
                discnt_price = data.bosang_discnt_price;
                if( bosang_discnt_price_check == 0) {
                    discnt_price = 0;
                }

            }

            var halbuwon_price;
            var halbuwon_price_month;
            var p_chulgo = data.p_chulgo;
            var rate_price = data.rate_price;
            var p_chulgo_month = Math.round(p_chulgo / yakjung);
            var rate_price_month = Math.round(rate_price / yakjung);
            //$("#p_chulgo").html(commaNum(p_chulgo));
            //$("#rate_price").html(commaNum(rate_price));
            //$("#p_chulgo_month").html(commaNum(p_chulgo_month));
            //$("#rate_price_month").html(commaNum(rate_price_month));

            //////////////////////////////////////////////////////////////
            if($(jiwon_typetext).val() == 1 ) {  // 선택약정 할인 개발건

                var p_chulgo = data.p_chulgo;
                var rate_price = data.rate_price;
                var p_chulgo_month = Math.round(p_chulgo / yakjung);
                var rate_price_month = Math.round(rate_price / yakjung);
                //$("#p_chulgo").html(commaNum(p_chulgo));
                //$("#rate_price").html(commaNum(rate_price));
                //$("#p_chulgo_month").html(commaNum(p_chulgo_month));
                //$("#rate_price_month").html(commaNum(rate_price_month));

                //$("#discnt_price").html(commaNum(discnt_price)); //당사지원금
                var discnt_price_month = Math.round(discnt_price / yakjung);
                //$("#discnt_price_month").html(commaNum(discnt_price_month));

                halbuwon_price = p_chulgo - rate_price - discnt_price;
                halbuwon_price_month = Math.round(halbuwon_price / yakjung);

                //$("#halbuwon_price").html(commaNum(halbuwon_price));
                //$("#halbuwon_price_month").html(commaNum(halbuwon_price_month));
            } else {

                var p_chulgo = data.p_chulgo;
                var rate_price = 0;
                var p_chulgo_month = Math.round(p_chulgo / yakjung);
                var rate_price_month = Math.round(rate_price / yakjung);
                //$("#p_chulgo").html(commaNum(p_chulgo));
                //$("#rate_price").html(commaNum(rate_price));
                //$("#p_chulgo_month").html(commaNum(p_chulgo_month));
                //$("#rate_price_month").html(commaNum(rate_price_month));

                discnt_price = 0;
                //$("#discnt_price").html(commaNum(discnt_price));
                var discnt_price_month = Math.round(discnt_price / yakjung);
                //$("#discnt_price_month").html(commaNum(discnt_price_month));

                halbuwon_price = p_chulgo;
                halbuwon_price_month = Math.round(halbuwon_price / yakjung);

                //$("#halbuwon_price").html(commaNum(halbuwon_price));
                //$("#halbuwon_price_month").html(commaNum(halbuwon_price_month));
            }


            var rateinfo_rate_price = data.rateinfo_rate_price; //요금제 가격
            var rateinfo_discnt_price = data.rateinfo_discnt_price; //요금제 할인가
            //var rateinfo_ongajok_dis = data.ongajok_dis; //온가족할인 제외요금제(30프로로 다운시킬 요금제)
            //var ongajok_discnt_price = 0; //온가족 할인가

            //var ongajokcheck = $("input:radio[name=ongajok]:checked").length; //온가족 선택여부를 확인한다.
            //var ongajokpercent = $("input:radio[name=ongajok]:checked").val(); //온가족할인 가격.

            var rateinfo_discnt_price_original = rateinfo_discnt_price;  // 선택요금 계산하기 위한...


            //$("#rateinfo_rate_price").html(commaNum(rateinfo_rate_price));
            //$("#rateinfo_discnt_price").html(commaNum(rateinfo_discnt_price));
            //$("#ongajok_discnt_price").html(Math.round(commaNum(ongajok_discnt_price)));

            var rateinfo_All_discnt_price = rateinfo_discnt_price * yakjung;
            //$("#rateinfo_All_discnt_price").html(commaNum(rateinfo_All_discnt_price));

            //$("input[name='halbu_price']").val(halbuwon_price);
            //$("input[name='rate_price']").val(rate_price);
            //$("input[name='discnt_price']").val(discnt_price);

            if($(telecomtext).val() != "KTF") {
                /** 할부이자 확인 **/
                var eja = 0.059;  	 																						// 이자율
                var D_hulbu = 0;
                D_hulbu = halbuwon_price / yakjung; //월 단말기 할부금

                var Y_eja = 0;   																							// 평균이자율
                var P_price = 0;   																							// 월 총가격 ( 할부가격 + 이자)
                var P_eja = 0;
                Y_eja = 1+eja/12 ; // 1년 평균이자률 구하기
                P_price= ( halbuwon_price*eja/12* Math.pow(Y_eja,yakjung))/(Math.pow(Y_eja,yakjung)-1);  // 월납입액 총금액
                P_eja = P_price-D_hulbu;
                //$(".P_ejaText").html(commaNum(Math.round(P_eja)));
            } else {
                var eja = 0.0027;  	 																						// 이자율
                var D_hulbu = 0;
                D_hulbu = halbuwon_price / yakjung; //월 단말기 할부금

                var Y_eja = 0;   																							// 평균이자율
                var P_price = 0;   																							// 월 총가격 ( 할부가격 + 이자)
                var P_eja = 0;

                Y_eja = eja*24;
                P_price = halbuwon_price * Y_eja;
                P_eja = P_price/24;
                //$(".P_ejaText").html(commaNum(Math.round(P_eja)));

            }


            var hap_price;
            var ongajok_discnt_price = 0;
            var jangaein_discnt_price = 0;

            if($(jiwon_typetext).val() == 1 ) {  // 선택약정 할인 개발건
                /* 선택지원할인*/
                var jiwon_All_discnt_price = 0;
                //$("#jiwon_All_discnt_price").html(commaNum(jiwon_All_discnt_price));
                var jiwon_discnt_price = jiwon_All_discnt_price / yakjung;
                //$("#jiwon_discnt_price").html(commaNum(jiwon_discnt_price));
                /* 선택지원할인*/


                var yoguemPrice = rateinfo_rate_price - rateinfo_discnt_price;

                //복지할인
                /*
                if( $("input:checkbox[id='jangaein']").is(":checked") ) {
                	var jangaeinpercent = $("input:checkbox[id='jangaein']:checked").val();
                	jangaein_discnt_price =  Math.round( yoguemPrice*jangaeinpercent);
                	yoguemPrice = yoguemPrice - jangaein_discnt_price;
                }

                //온가족할인
                if( ongajokcheck == 1 && ongajokpercent != 0 ) {
                	if( rateinfo_ongajok_dis == 1 ) {
                		if( ongajokpercent == 0.5) {
                			ongajokpercent = 0.3;
                		} else if( ongajokpercent == 0.3) {
                			ongajokpercent = 0.1
                		} else {
                			ongajokpercent = 0;
                		}
                	}
                	ongajok_discnt_price = yoguemPrice*ongajokpercent;
                	yoguemPrice = yoguemPrice - ongajok_discnt_price;
                	$("#ongajokP").html("<b>"+ongajokpercent*100+" %</b>");
                } else {
                	$("#ongajokP").html("");

                }

                $("#ongajok_discnt_price").html(commaNum(Math.round(ongajok_discnt_price)));
                $("#jangaein_discnt_price").html(commaNum(Math.round(jangaein_discnt_price)));

                $(".jiwon_type_1").show();
                $(".jiwon_type_2").hide();
                */
            } else {

                var choiceprice = rateinfo_rate_price - rateinfo_discnt_price_original;
                var yoguemPrice = rateinfo_rate_price - rateinfo_discnt_price;

                //복지할인
                /*
                if( $("input:checkbox[id='jangaein']").is(":checked") ) {
                	var jangaeinpercent = $("input:checkbox[id='jangaein']:checked").val();
                	jangaein_discnt_price =  yoguemPrice*jangaeinpercent;
                	yoguemPrice = yoguemPrice - jangaein_discnt_price;
                }

                //온가족할인
                if( ongajokcheck == 1 && ongajokpercent != 0 ) {
                	if( rateinfo_ongajok_dis == 1 ) {
                		if( ongajokpercent == 0.5) {
                			ongajokpercent = 0.3;
                		} else if( ongajokpercent == 0.3) {
                			ongajokpercent = 0.1
                		} else {
                			ongajokpercent = 0;
                		}
                	}
                	ongajok_discnt_price = yoguemPrice*ongajokpercent;
                	yoguemPrice = yoguemPrice - ongajok_discnt_price;
                	$("#ongajokP").html("<b>"+ongajokpercent*100+" %</b>");
                } else {
                	$("#ongajokP").html("");
                }

                $("#ongajok_discnt_price").html(commaNum(Math.round(ongajok_discnt_price)));
                $("#jangaein_discnt_price").html(commaNum(Math.round(jangaein_discnt_price)));
                */
                /* 선택지원할인 111111111111111*/
                var jiwon_discnt_price = choiceprice * 0.20;
                var jiwon_All_discnt_price = Math.round( jiwon_discnt_price * yakjung );

                //$("#jiwon_All_discnt_price").html(commaNum(jiwon_All_discnt_price));
                //$("#jiwon_discnt_price").html(commaNum(jiwon_discnt_price));


                //var real_halbuwon_price = halbuwon_price - jiwon_All_discnt_price; //할부원금 - 선택약정 총지원금
                //$("#real_halbuwon_price").html(commaNum(real_halbuwon_price));

                yoguemPrice = yoguemPrice - jiwon_discnt_price;

                //$(".jiwon_type_1").hide();
                //$(".jiwon_type_2").show();

            }

            if(buga == 1) {
                hap_price = halbuwon_price_month + (yoguemPrice*1.1) + Math.round(P_eja);
            } else {

                hap_price = halbuwon_price_month + yoguemPrice ;
            }

            if( hap_price < 0 ) {
                hap_price = 0;
            }
            $(hap_pricetext).html("월 "+commaNum(Math.round(hap_price))+" 원");
            $(halbuwontext).html("/ "+commaNum(Math.round(halbuwon_price))+" 원");


            //$("input:radio[name='halbu_price']").val(data.halbu_price);

            //$("input[name='type']").val(["${good.type}"]);

        }
    });
}

// 메인 계산식 완료---------------------------------------------------------------


/*selectcss();*/
function selectcss(target) {

    $('.select select').each(function(){

        //checked_value
        var $this = $(this), numberOfOptions = $(this).children('option').length;
        var owidth = $this.parents().attr("owidth"); //option list width 값
        var ofloat = $this.parents().attr("ofloat"); //option list float 값
        var otype = $this.parents().attr("otype"); //option list float 값
        $this.addClass('select-hidden');
        $this.parent().find(".select-styled").remove();
        $this.parent().find("ul").remove();

        if( $(this).find('option:selected').val() == "") {/* 공백일경우는를 체크한다.*/
            //console.log("$(this).find('option:selected') : "+$(this).find('option:selected').val());
            $this.after('<div class="select-styled fc05"></div>');
        } else {
            $this.after('<div class="select-styled  checked_value"></div>');
        }


        var $styledSelect = $this.next('div.select-styled');
        var $textSelect = $(this).find('option:selected').text();

        if( $textSelect != '') {
            $styledSelect.text($textSelect);
        } else {

            $styledSelect.text($this.children('option').eq(0).text());
        }

        var $list = $('<ul></ul>', {
            'class': 'select-options'
        }).insertAfter($styledSelect);

        var $styledOption = $styledSelect.next('ul.select-options');
        if( typeof $this.parents().attr("owidth") != 'undefined') {
            $styledOption.css("width",owidth+"px");
            $this.parent().find(".bigoarea").css("width",owidth-20+"px");
        }
        if( typeof $this.parents().attr("ofloat") != 'undefined') {
            $styledOption.css("float",ofloat);
            $this.parent().find(".bigoarea").css("float",ofloat);
        }


        if(otype == 'card') {
            if (numberOfOptions > 3) {
                $styledOption.css("height","300px").css("overflow","auto");
            }
        } else {
            if (numberOfOptions > 8) {
                $styledOption.css("height","220px").css("overflow","auto");
            }
        }

        for (var i = 0; i < numberOfOptions; i++) {
            var t = "";
            var f = $this.children('option').eq(i).text();

            if( typeof $this.children('option').eq(i).attr("linkurl") != 'undefined' ) {
                t = "<a href='"+$this.children('option').eq(i).attr("linkurl")+"' target='_blank'><img class='linkurl_img' src='/resources/img/203/selectcss_link.png'/></a>"
            }

            if( f == $textSelect ) {
                if(otype == 'card') {
                    var cardtable = "";
                    var cardimg = $this.children('option').eq(i).attr("imgurl");
                    var title = $this.children('option').eq(i).attr("title");
                    var price = $this.children('option').eq(i).attr("opt");
                    var subtitle1 = $this.children('option').eq(i).attr("subtitle1");
                    var subtitle2 = $this.children('option').eq(i).attr("subtitle2");

                    if( $this.children('option').eq(i).val() != 0) {
                        cardtable = "<div id='card_tb'>"+
                            "<ul>"+
                            "<li style='width:140px;font-size:16px;'>"+title+"</li>"+
                            "<li>"+
                            "<img src='"+cardimg+"' width='100px' />"+
                            "</li>"+
                            "<li>"+
                            "<div class='card_price_comma fw500'> 최대 월 <span class='fc02 fsItalic'>"+commaNum(price)+"</span>할인</div>"+
                            "<div class='mt5'>"+subtitle1+"</div>"+
                            "<div>"+subtitle2+"</div>"+
                            "</li>"+
                            "<li>"+
                            "<a href='"+$this.children('option').eq(i).attr("linkurl")+"' target='_blank'><img class='linkurl_img' src='/resources/img/203/selectcss_link.png'/></a>"+
                            "</li>"+
                            "</ul>"+
                            "</div>";
                        $('<li></li>', {
                            title: $this.children('option').eq(i).text(),
                            rel: $this.children('option').eq(i).val(),
                            class: "lichoice",
                            html: cardtable
                        }).appendTo($list);
                    } else {
                        $('<li></li>', {
                            text: $this.children('option').eq(i).text(),
                            title: $this.children('option').eq(i).text(),
                            rel: $this.children('option').eq(i).val(),
                            class: "lichoice"
                        }).appendTo($list);
                    }



                } else {
                    $('<li></li>', {
                        text: $this.children('option').eq(i).text(),
                        title: $this.children('option').eq(i).text(),
                        rel: $this.children('option').eq(i).val(),
                        class: "lichoice"
                    }).append(t).appendTo($list);
                }

            } else {
                if(otype == 'card') {
                    var cardtable = "";
                    if(typeof $this.children('option').eq(i).attr("title") != 'undefined') {
                        var cardimg = $this.children('option').eq(i).attr("imgurl");
                        var title = $this.children('option').eq(i).attr("title");
                        var price = $this.children('option').eq(i).attr("opt");
                        var subtitle1 = $this.children('option').eq(i).attr("subtitle1");
                        var subtitle2 = $this.children('option').eq(i).attr("subtitle2");
                        cardtable = "<div id='card_tb'>"+
                            "<ul>"+
                            "<li style='width:140px;font-size:16px;'>"+title+"</li>"+
                            "<li>"+
                            "<img src='"+cardimg+"' width='100px' />"+
                            "</li>"+
                            "<li>"+
                            "<div class='card_price_comma fw500'> 최대 월 <span class='fc02 fsItalic'>"+commaNum(price)+"</span>할인</div>"+
                            "<div class='mt5'>"+subtitle1+"</div>"+
                            "<div>"+subtitle2+"</div>"+
                            "</li>"+
                            "<li>"+
                            "<a href='"+$this.children('option').eq(i).attr("linkurl")+"' target='_blank'><img class='linkurl_img' src='/resources/img/203/selectcss_link.png'/></a>"+
                            "</li>"+
                            "</ul>"+
                            "</div>";
                        $('<li></li>', {
                            title: $this.children('option').eq(i).text(),
                            rel: $this.children('option').eq(i).val(),
                            html:cardtable
                        }).appendTo($list);
                    }

                } else {
                    $('<li></li>', {
                        text: $this.children('option').eq(i).text(),
                        title: $this.children('option').eq(i).text(),
                        rel: $this.children('option').eq(i).val()
                    }).append(t).appendTo($list);
                }

            }

        }

        var $listItems = $list.children('li');

        $styledSelect.click(function(e) {

            e.stopPropagation();

            $(".bigoarea").hide();

            $this.parent().find(".bigoarea").show();

            $('div.select-styled.active').each(function(){
                $(this).removeClass('active').next('ul.select-options').hide();
            });
            $(this).toggleClass('active').next('ul.select-options').toggle();
        });

        $listItems.click(function(e) {

            e.stopPropagation();

            $this.parent().find(".bigoarea").hide();
            $this.parent().find("div.select-styled").removeClass('fc05'); //값이 공백일경우 리스트 클릭시 색상변경시켜주는 부분.


            $(this).parent().children('li').removeClass('lichoice');
            $(this).attr("class", "lichoice");
            $styledSelect.text($(this).attr("title")).removeClass('active');
            $this.find("option").prop("selected", false);
            $this.find("option[value='" + $(this).attr('rel') + "']").prop("selected", true);
            /*console.log("$(this).attr('rel')"+$(this).attr('rel'));*/
            $this.val($(this).attr('rel'));
            $this.trigger('change');
            $list.hide();
            //console.log($this.val());
            
            $this.parent().find("div.select-styled").addClass("checked_value");  //선택된 값을 넣어주기 위해 추가
        });

        $(document).click(function() {
            $styledSelect.removeClass('active');
            $list.hide();
            $this.parent().find(".bigoarea").hide();
        });

    });
}

//레이어 가운데 띄우고 마스크 없이
function togglenomaskLayer( obj, s ) {

    var zidx = "9999";

    if(s == "on") {
        //화면중앙에 위치시키기
        var left = ( $(window).scrollLeft() + ($(window).width() - obj.width()) / 2 );
        var top = ( $(window).scrollTop() + ($(window).height() - obj.height()) / 2 );

        // 높이가 0이하면 0으로 변경
        if(top<0) top = 0;
        if(left<0) left = 0;

        var layer_idx = Number(zidx) + 10;
        $("#mask").css("z-index", layer_idx);

        obj.css({"left":left, "top":top, "z-index":layer_idx}).addClass("PopupLayer");
        $("body").append(obj);
        //console.log("obj:"+obj);

        //wrapWindowByMask();//배경 깔기
        obj.show();//레이어 띄우기
    }

    if(s == "off") {

        //$("#mask").hide();

        /*
        console.log("a");
        if($(".PopupLayer").length > 1) {
            console.log($(".PopupLayer").length);
            var layer_idx = zidx - 10;
            $("#mask").css("z-index", layer_idx);
        } else {
            $("#mask").hide();
        }

        */
        obj.removeClass("PopupLayer").hide();


    }

    if(s == "off2") { //레이어에서 다른 레이어를 띄울 경우 마스크는 안닫기 위한 처리
        obj.removeClass("PopupLayer").hide();
    }
}


//레이어 가운데 띄우고 마스크 띄우기
function toggleLayer( obj, s ) {


    var zidx = "9999";

    if(s == "on") {
        //화면중앙에 위치시키기
        var left = ( $(window).scrollLeft() + ($(window).width() - obj.width()) / 2 );
        var top = ( $(window).scrollTop() + ($(window).height() - obj.height()) / 2 );

        // 높이가 0이하면 0으로 변경
        if(top<0) top = 0;
        if(left<0) left = 0;

        var layer_idx = Number(zidx) + 10;
        $("#mask").css("z-index", layer_idx);

        obj.css({"left":left, "top":top, "z-index":layer_idx}).addClass("PopupLayer");
        $("body").append(obj);
        //console.log("obj:"+obj);

        wrapWindowByMask();//배경 깔기
        obj.show();//레이어 띄우기
    }

    if(s == "off") {

        $("#mask").hide();

        /*
        console.log("a");
        if($(".PopupLayer").length > 1) {
            console.log($(".PopupLayer").length);
            var layer_idx = zidx - 10;
            $("#mask").css("z-index", layer_idx);
        } else {
            $("#mask").hide();
        }

        */
        obj.removeClass("PopupLayer").hide();


    }

    if(s == "off2") { //레이어에서 다른 레이어를 띄울 경우 마스크는 안닫기 위한 처리
        obj.removeClass("PopupLayer").hide();
    }
}


function wrapWindowByMask(){
    //화면의 높이와 너비를 구한다.
    var maskHeight = $(document).height();
    var windowheight = $(window).height();
    var maskWidth = $(window).width();

    //마스크의 높이와 너비를 화면 것으로 만들어 전체 화면을 채운다.
    $('#mask').css({'width':maskWidth,'height':maskHeight});

    //애니메이션 효과 - 일단 1초동안 까맣게 됐다가 80% 불투명도로 간다.
    $('#mask').fadeTo("fast",0.8);

}

//쇼셜로그인

function kakao_me(accesstoken,refresh_token, type, rtnurl) { //카카오

    Kakao.Auth.setAccessToken(accesstoken);
    Kakao.API.request({
        url: '/v2/user/me',
        success: function(res) {

            var mejson = JSON.stringify(res);
            var object2 = JSON.parse(mejson);

            var kakao_account = JSON.stringify(object2.kakao_account);
            var kakao_accountjson = JSON.parse(kakao_account);
            var kakaoemail = kakao_accountjson.email;

            if( kakaoemail == null || kakaoemail == '') {
                alert("카카오톡이나 카카오스토리 이메일이 존재하지 않습니다. 다른 로그인 방법으로 이용하시기 바랍니다.");
                return false;
            }
            var properties = JSON.stringify(kakao_accountjson.profile);
            var propertiesjson = JSON.parse(properties);

            var nickname = propertiesjson.nickname;
            var profileimg = propertiesjson.profile_image_url;

            $.ajax({
                type : "post",
                async : true,
                url : "/common/setsession.do",
                data: {
                    "accesstoken": accesstoken,
                    "refresh_token": refresh_token,
                    "name": nickname,
                    "profileimg": profileimg,
                    "sns_type": "kakao"
                },
                datatype:"json",
                success:function(data){
                    if(data.success) {

                        if( type == "url_send" ) {
                            popup_url_send();
                        } else if( type == "login" ) {

                            $.ajax({
                                type : "post",
                                url  : "/common/getLogin.do",
                                data : {
                                    "memberid":kakaoemail,
                                    "email":kakaoemail,
                                    "membername":nickname,
                                    "sns_type":"kakao",
                                    "usecheck":"Y"
                                },
                                success: function(data) {

                                    if(data.message == "emailcheck") {
                                        location.href = "/popup/poploginNotEmail.do";
                                        return false;
                                    }

                                    if( data.success ) {

                                        if(rtnurl != "") {
                                            location.href= rtnurl;
                                        } else {
                                            location.href= "/";
                                        }

                                    } else {
                                        alert(data.message);
                                    }

                                },
                                error : function() {
                                    alert('관리자에게 문의하세요.');
                                }
                            });

                        } else if( type == "popupsubmit" ) {

                            $.ajax({
                                type : "post",
                                url  : "/common/getLogin.do",
                                data : {
                                    "memberid":kakaoemail,
                                    "email":kakaoemail,
                                    "membername":nickname,
                                    "sns_type":"kakao",
                                    "usecheck":"I"
                                },
                                success: function(data) {

                                    if(data.message == "emailcheck") {
                                        location.href = "/popup/poploginNotEmail.do";
                                        return false;
                                    }

                                    if( data.success ) {
                                        window.parent.formsubmit();
                                    } else {
                                        alert(data.message);
                                    }
                                },
                                error : function() {
                                    alert('관리자에게 문의하세요.');
                                }
                            });

                        } else if( type == "join" ) {

                            $.ajax({
                                type : "post",
                                url  : "/common/getUser.do",
                                data : {
                                    "memberid":kakaoemail,
                                    "email":kakaoemail,
                                    "membername":nickname,
                                    "sns_type":"kakao",
                                    "usecheck":"Y"
                                },
                                success: function(data) {

                                    if( data.success ) {
                                        alert(data.message);
                                    } else {
                                        location.href="/join?pNo=2";
                                    }

                                },
                                error : function() {
                                    alert('관리자에게 문의하세요.');
                                }
                            });

                        } else if( type == "reload" ) {

                            if(data.success) {
                                location.reload();
                            } else {
                                alert(data.message);
                            }

                        }

                    } else {
                        alert(data.message);
                    }
                    //alert("페이스북 게시 팝업에 내용을 적으시고 게시 부탁드립니다.");
                    // window.parent.ajaxSearch();
                    // window.parent.popupclose();
                }
            });

        },
        fail: function(error) {
            alert(JSON.stringify(error));
        }
    });

}

function popup_url_send(){

    var rc_url = window.location.href;

    var findStr = 'myinfo';
    if (rc_url.indexOf(findStr) != -1) {
        rc_url = "http://www.mnprice.com/";
    }

    var targetLink = "/popup/url_send.do?send_type=sns&fullurl="+escape(encodeURIComponent(rc_url));
    $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#dialog-confirm").dialog({
        title:"추천 URL 전송",
        autoopen:false,
        center: true,
        modal:true,
        width:600,
        height:630,
        resizable: false

    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

function popup_qna( paper_seq ){

    $.ajax({
        type : "post",
        async : true,
        url : "/common/getSession.do",
        datatype:"json",
        success:function(data){

            if(data) {

                if(typeof paper_seq == 'undefined') {
                    paper_seq = 0;
                }

                var targetLink = "/popup/popqna.do?paper_seq="+paper_seq;
                $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
                $("#dialog-confirm").dialog({
                    title:"1:1 문의",
                    autoopen:false,
                    center: true,
                    modal:true,
                    width:500,
                    height:775
                });
                $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

            } else {
                alert("1:1 문의는 로그인 후 가능합니다.");

                poplogin();

                return false;
            }

            return false;

        }
    });

}

function jehucard_step1(){

    var targetLink = "/popup/popjehucard_step1_1.do";

    $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#wing-confirm").dialog({
        title:"제휴카드신청",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height: 780,
        resizable: false
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

function popphoneopen_step1(){

//	var targetLink = "/popup/popphoneopen_step1.do";
    var targetLink = "/popup/popphoneopen_step1_1.do";

    $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#wing-confirm").dialog({
        title:"휴대폰 개통 요청",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height: 780,
        resizable: false
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

function poptgateopen_step1(){

    var targetLink = "/popup/poptgate_step1.do";

    $("#wing-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#wing-confirm").dialog({
        title:"휴대폰 개통 요청",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height: 780,
        resizable: false
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}


function popupclose() {
    $('#dialog-confirm').dialog('close');
}

function footerpopupclose() {
    $('#modal-confirm').dialog('close');
}

function wingclose() {
    $('#wing-confirm').dialog('close');
}

function wingcloseAndNew(target) {
    $('#wing-confirm').dialog('close');

    if(target == "jehucard_step1") {
        jehucard_step1();
    } else if (target == "poplogin") {
        alert();
    }

}

function dialogcloseAndNew(target, type) {

    $('#dialog-confirm').dialog('close');

    if (target == "poplogin_step1") {
        poplogin_step1(type);
    }

}

function poplogin() {

    var targetLink = "/popup/poplogin.do";
    $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#dialog-confirm").dialog({
        title:"로그인",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height:630
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

function poplogin_not_reload() {

    var targetLink = "/popup/poplogin.do?type=notreload";
    $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#dialog-confirm").dialog({
        title:"로그인",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height:630
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

function poplogin_submit() {
    var targetLink = "/popup/poplogin.do?type=submit";
    $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#dialog-confirm").dialog({
        title:"로그인",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height:630
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}


function poplogin_step1(type) {

    var targetLink = "/popup/poplogin.do?view=login&type="+type;
    $("#dialog-confirm").html('<iframe id=\'modalframe_goodform\' src="'+targetLink+'" frameborder="no" width="100%" height="100%" scrolling="no" /></iframe>');
    $("#dialog-confirm").dialog({
        title:"로그인",
        autoopen:false,
        center: true,
        modal:true,
        width:500,
        height:515
    });
    $(".ui-dialog").css("padding","0").css("border","0px solid #ffffff");

}

/*Event snippet for 엠엔프라이스 conversion page*/
function gtag_report_conversion(url) {
    console.log("구매 신청완료");
    var callback = function () {
        if (typeof(url) != 'undefined') {
            window.location = url;
        }
    };
    gtag('event', 'conversion', {
        'send_to': 'AW-954576358/yWl9CPzplI0BEObblscD',
        'transaction_id': '',
        'event_callback': callback
    });

    return false;
}

/*Event snippet for 사전예약 conversion page*/
function gtag_reserve_report_conversion(url) {

    var callback = function () {
        if (typeof(url) != 'undefined') {
            window.location = url;
        }
    };
    gtag('event', 'conversion', {
        'send_to': 'AW-954576358/ymcdCPrKm40BEObblscD',
        'event_callback': callback
    });

    return false;
}

function maxLengthCheck(object){
    if (object.value.length > object.maxLength){
        object.value = object.value.slice(0, object.maxLength);
    }
}

function birthday_chk(birth) {

    if(birth == '')
    {
        alert('생년월일을 작성해주세요.');
        return false;
    }

    else if(birth.length != 8)
    {
        alert('생년월일을 정확히 작성해 주세요.\n(예. 1994년 1월 1일생 -> 19940101로 작성)');
        return false;
    }

    //=== 확인 : 생년월일 형식 // 시작

    var adt = 19; // 성년 나이
    var adt_max = 100; // 100세

    var d = new Date();
    var y = d.getFullYear();
    var m = (d.getMonth() + 1);
    var d = d.getDate();

    // 날짜 포맷 맞추기
    if(m < 10) m = '0' + m;
    if(d < 10) d = '0' + d;

    var birthday_y = parseInt(birth.substr(0,4));
    var birthday_m = birth.substr(4,2);
    var birthday_d = birth.substr(6,2);
    var birthday_md = birth.substr(4,4);
    var age = y-birthday_y;

    if(age < adt || (age == adt && parseInt(('1' + birthday_md)) > parseInt(('1' + m + d))))
    {
        alert('19세 미만은 이용하실 수 없습니다.');
        return false;
    }

    if(birthday_y < parseInt(y - adt_max) || (parseInt(birthday_m) < 1 || parseInt(birthday_m) > 12) || (parseInt(birthday_d) < 1 || parseInt(birthday_d) > 31))
    {
        alert('생년월일을 확인해 주세요.');
        return false;
    }
    //=== 확인 : 생년월일 형식 // 끝

    return true;
}

function facebook_share( url) {

    FB.ui({
        method: 'share',
        href: url,
    }, function(response){});

}

function realreserveClosebtnAndreserveCall() {
    window.parent.$("#dialog-confirm").dialog("close");
    window.parent.$('.reserve_btn').trigger("click");
}


function twitter_share( url, text, popOption){
    var content = text+"\r\n\r\n";
    var link = url;
    var wp = window.open("http://twitter.com/share?url=" + encodeURIComponent(link) + "&text=" + encodeURIComponent(content), 'twitter', popOption);
    if ( wp ) {
        wp.focus();
    }
}
