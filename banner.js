if (!playemio_banner_width)
	var playemio_banner_width=280;
	
if (!playemio_banner_referer)
	var playemio_banner_referer="none";

if (!document.getElementById("playemio_banner")){
	console.log("Playerem.io: Banner Not Found");
}
else{
	document.getElementById("playemio_banner").style.backgroundColor="#000";
	document.getElementById("playemio_banner").style.backgroundImage="url('http://playem.io/banner.png')";
	document.getElementById("playemio_banner").style.backgroundSize="100% 100%";
	document.getElementById("playemio_banner").onclick=function (){window.open("http://playem.io","_blank");};
	document.getElementById("playemio_banner").style.cursor="pointer";
	document.getElementById("playemio_banner").style.width=playemio_banner_width+"px";
	document.getElementById("playemio_banner").style.height=Math.floor(playemio_banner_width*539/800)+"px";
}


/*
document.getElementById("playemio_banner").style.backgroundColor="#000";
document.getElementById("playemio_banner").style.backgroundImage="url('http://playemio.com/playemio_banner.png?v=1')";
document.getElementById("playemio_banner").style.backgroundSize="100% 100%";
document.getElementById("playemio_banner").onclick=function (){window.open("https://playemio.com/iogames/?ref="+playemio_banner_referer,"_blank");};
document.getElementById("playemio_banner").style.cursor="pointer";
document.getElementById("playemio_banner").style.width=playemio_banner_width;
document.getElementById("playemio_banner").style.height=Math.floor(playemio_banner_width*742/1062);

*/