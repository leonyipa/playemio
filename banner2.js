var playemDivReady = 1;

var playemDivOpen = function(value){
	if (!value)
		value="";
	
	if (!/playem.io/.test(document.referrer) && playemDivReady == 1){
		playemDivReady = 0;
		document.getElementById('playemDiv').style.zIndex="9999999";
		document.getElementById('playemDiv').style.display="inline-block";
		document.getElementById('playemDiv').innerHTML="<div onclick='playemDivClose()' style='cursor: pointer; position:fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, .6); width: 100%; height: 100%'><div style='position: fixed; top: 20; right: 20; color: #FFF; font-size: 36px'>X</div><img onclick='window.open(\"https://playem.io/?ref="+value+"\",\"_blank\"); playemDivClose()' src='https://playem.io/img/playembanner.png' style='height: 60%; position: relative; top: 50%; left: 50%; transform: translate(-50%, -50%)' /></div>";
		
		setTimeout(function(){
			playemDivReady = 1;
		}, 2*60*1000);
	}
}

var playemDivClose = function(){
	document.getElementById('playemDiv').style.display="none";
}

//playemDivOpen();