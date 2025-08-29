/*
You can't remove this!!!
Never!!!
everyone can use this~!
everyone can modify this~!
email : jaluxer@gmail.com !!!
*/
function jalux_slider(arr) {
    this.auto_time = arr.auto_time; //자동으로 다음이미지를 불러올시간
    this.ani_time =  arr.ani_time; // 애니메이션 초
    this.area = arr.area;
    this.width = arr.width;
    this.slides = null;
    this.lock =  0;
    this.slides_time = null;
 
    this.onstart = function() {
        var obj = this;
        $(this.area).mouseover(function(){
            obj.lock=1;
        });
        $(this.area).mouseout(function(){
            obj.lock=0;
        });
        $(this.area+" .prev").click(function() {
            obj.slides_prev();
        });
        $(this.area+" .next").click(function() {
            obj.slides_next();
        });
        this.slides = $(this.area+"  .carousel ul"); //슬라이드 컨텐츠 영역
        var tmp = this.slides.find("li").last();
        this.slides.css({"margin-left":"-"+this.width+"px"});
        this.slides.prepend(tmp); 
        this.set_slides_auto();
    }
 
    this.set_slides_auto = function () {
        if (this.auto_time) {
            var obj = this;
            this.slides_time = setTimeout(function() { obj.slides_auto(); }, this.auto_time);
        }
    }
 
    this.set_slides_time = function () {
        if(this.slides_time != null) {
            clearTimeout(this.slides_time);
            this.slides_time = null;
        }
    }
 
    this.slides_main = function () {
        var tmp = this.slides.find("li").last();
        this.slides.css({"margin-left":"-"+this.width+"px"});
        this.slides.prepend(tmp); 
        this.set_slides_auto();
    }
 
    this.slides_next = function () {
        var obj = this;
        this.set_slides_time();
        this.slides.animate({ marginLeft: "+="+this.width+"px" }, this.slides_ani_time, function () {
            var tmp = obj.slides.find("li").last();
            obj.slides.prepend(tmp);
            obj.slides.css("margin-left","-"+obj.width+"px");
            obj.set_slides_auto();
        });
    }
 
    this.slides_prev = function () {
        var obj = this;
        this.set_slides_time();
        this.slides.animate({ marginLeft: "-="+this.width+"px" }, this.slides_ani_time, function () {
            var tmp = obj.slides.find("li").first();
            obj.slides.append(tmp);
            obj.slides.css("margin-left","-"+obj.width+"px");
            obj.set_slides_auto();
        });
    }
 
    this.slides_auto = function () {     
        if (this.lock==1) {
            this.set_slides_time();
            this.set_slides_auto();
        }
        else this.slides_prev();
    }
}