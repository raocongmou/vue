import E from "wangeditor";
const {$,BtnMenu} = E;
export class Shake extends BtnMenu {
    constructor(editor){
        const $elem = $(
            `<div class="w-e-menu" data-title="向好友发送窗口抖动">
				<i class="el-icon-mobile-phone"></i>
			</div>`
        )
        super($elem, editor)
    }
    // 菜单点击事件
    clickHandler(u){
        document.getElementById("shake").click();
        var a=['top','left'],b=0;
        u=setInterval(function(){
        document.getElementById('messagebox').style[a[b%2]]=(b++)%4<2?0:4;
            if(b>15){clearInterval(u);b=0}
        },32)
        var w = messagebox.offsetWidth;    // 返回元素的总宽度
        var h = messagebox.offsetHeight;    // 返回元素的总高度
        // console.log(a,'位置')
        // console.log(u,'2222222222')
        // console.log(document.getElementById('messagebox').style[a[b%2]]=(b++)%4<2?0:4,'3333')
        // console.log(messagebox,'振动div')
        console.log(w,h,'11111')
        // alert('抖动闪烁')
       
    }
    // 尝试修改菜单 active状态,不改就不写，比如加粗要标亮的时候使用
    tryChangeActive(){}
}