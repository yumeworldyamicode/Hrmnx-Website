const text = {

ja:{
home:"ホーム",
about:"会社概要",
subs:"グループ",
artists:"アーティスト",
contact:"お問い合わせ",
partner:"パートナー",
servicesNav:"サービス",
servicesTitle:"サービス一覧",
servicesIntro:"Hrmnx Entertainmentのサービス"
},

en:{
home:"Home",
about:"About",
subs:"Subsidiaries",
artists:"Artists",
contact:"Contact",
partner:"Partners",
servicesNav:"Services",
servicesTitle:"Our Services",
servicesIntro:"Explore the services of Hrmnx Entertainment"
},

ko:{
home:"홈",
about:"회사소개",
subs:"계열사",
artists:"아티스트",
contact:"문의",
partner:"파트너",
servicesNav:"서비스",
servicesTitle:"서비스",
servicesIntro:"Hrmnx Entertainment 서비스"
},

zh:{
home:"首页",
about:"公司简介",
subs:"子公司",
artists:"艺人",
contact:"联系我们",
partner:"合作伙伴",
servicesNav:"服务",
servicesTitle:"服务",
servicesIntro:"探索 Hrmnx Entertainment 的服务"
}

};

document.getElementById("language").addEventListener("change",function(){

let lang=this.value;

document.querySelectorAll("[data-lang]").forEach(item=>{

if(text[lang][item.dataset.lang]) item.innerHTML=text[lang][item.dataset.lang];

});

});