function printWindow(){
   version = parseInt(navigator.appVersion)
   if (version >= 4) window.print()
}

function addBookmark(){
	if ((navigator.appVersion.indexOf("MSIE") > 0) && (parseInt(navigator.appVersion) >= 4)) {
		document.write('<A href="#" onclick="window.external.AddFavorite(location.href,document.title);"><IMG alt="Add to favorites" SRC="expansivev2_dwt/images/addtofav.gif" WIDTH="90" HEIGHT="30"></A>');
	}

}

function pop(url)
{
 window.open(url,'profile','width=300,height=350,scrollbars,resizable');
}