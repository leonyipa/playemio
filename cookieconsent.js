if (!cookieConscentPath)
	var cookieConscentPath = "/";

var showCookieConsent = function(){ //show cookie consent message
	var content = "<style>.cookieDeclineBtn{background-color:#000000; border:none; color:#FFFFFF; padding: 10px 20px; margin: 10px; cursor: pointer} .cookieAcceptBtn{background-color:#008000; border:none; color:#FFFFFF; padding: 10px 20px; margin: 10px; cursor: pointer} .cookieDeclineBtn:hover{text-decoration:underline} .cookieAcceptBtn:hover{text-decoration:underline;background-color:#005100}</style>";
	content += "<div id='cookieConsentDiv2' style='position: fixed; bottom:0; left:0; right:0; z-index:999999'><div style='background-color:#000000; padding: 20px;color:#FFF;font-size:16px'><center>";
	content += "This site uses cookies to personalize your experience. To use this site, you must agree and read our <a href='http://fightz.io/client/privacypolicy/' target='_blank' style='text-decoration:underline;font-size:16px; color:#FFFFFF'>Privacy Policy</a>. Learn more about cookies <a href='https://cookiesandyou.com' target='_blank' style='text-decoration:underline;font-size:16px; color:#FFFFFF'>here</a>.";
	content += "</br><button onclick='declineCookieConsent()' class='cookieDeclineBtn'>Decline</button><button onclick='acceptCookieConsent()' class='cookieAcceptBtn'>Accept</button></center></div></div>";
	

	document.getElementById("cookieMessage").innerHTML = content;
}

var acceptCookieConsent = function(){
	document.getElementById("cookieConsentDiv2").style.display = "none";
	setCookieX("cookieConsent", 1, 365);
	
	
	aiptag.gdprConsent = true; //adinplay
}

var declineCookieConsent = function(){
	document.getElementById("cookieConsentDiv2").style.display = "none";
	setCookieX("cookieConsent", 0, 365);
	
	
	aiptag.gdprConsent = false; //adinplay
}

function setCookieX(cname, cvalue, exdays) {
  var d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  var expires = "expires="+ d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/;domain=" + cookieConscentPath;
}

function getCookieX(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for(var i = 0; i <ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

if (getCookieX("cookieConsent")!=="1")
	showCookieConsent();
else
	aiptag.gdprConsent = true; //adinplay