var mybutton = document.getElementById("myBtn");
var waIcon = document.getElementById("waIcon");
var waIconIm = document.getElementsByClassName("wa-icon");
var waText2 = document.getElementsByClassName("wa-text2");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
    document.getElementById("navbar").style.top = "0";
    waIconIm[0].style.height = "20px";
    waIcon.style.padding = "7px 7px 1px 10px";
    document.getElementById("countdownbanner").style.display = "none";
    waIcon.style.right = "85px";
  } else {
    mybutton.style.display = "none";
    document.getElementById("navbar").style.top = "-200px";
    waIconIm[0].style.height = "25px";
    waIcon.style.padding = "8px 10px 5px 10px";
    waIcon.style.right = "60px";
    document.getElementById("countdownbanner").style.display = "block";
    document.getElementById("numberDiv").style.marginTop =
      document.getElementById("numberDiv").style.marginTop + 5;
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  $("html, body").animate(
    {
      scrollTop: 0,
    },
    "slow"
  );
  return false;
}

$(".carousel").carousel({
  interval: 5000,
  touch: true,
  pause: false,
});

//--------------------
//Reusable footer code
//--------------------
const footerTemplate = document.createElement("template");
footerTemplate.innerHTML = `
<link rel="shortcut icon" type="image/x-icon" href="../assets/RHALogo/RHALogoFinal.png" />
<link href="../assets/RHALogo/RHALogo Final.png" rel="icon" />
<link href="https://fonts.googleapis.com/css?family=Satisfy" rel="stylesheet" />
<link href="https://stackpath.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css" rel="stylesheet" integrity="sha384-wvfXpqpZZVQGK6TAh5PVlGOfQNHSoD2xbE+QkPxCAFlNEevoEH3Sl0sibVcOQVnN" crossorigin="anonymous" />
<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" integrity="sha384-BVYiiSIFeK1dGmJRAkycuHAHRg32OmUcww7on3RYdg4Va+PmSTsz/K68vbdEjh4u" crossorigin="anonymous" />
<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/Counter-Up/1.0.0/jquery.counterup.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/waypoints/2.0.5/waypoints.min.js"></script>
<link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap-theme.min.css" integrity="sha384-rHyoN1iRsVXV4nD0JutlnGaslCJuC7uwjduW9SVrLvRYooPp2bWYgmgJQIXwl/Sp" crossorigin="anonymous" />
<script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js" integrity="sha384-Tc5IQib027qvyjSMfHjOMaLkfuWVxZxUPnCJA7l2mCWNIpG9mGCD8wGNIcPD7Txa" crossorigin="anonymous"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=UA-168643054-1"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }
    gtag("js", new Date());

    gtag("config", "UA-168643054-1");
</script>
<script type="text/javascript">
    var clevertap = { event: [], profile: [], account: [], onUserLogin: [], notifications: [], privacy: [] };
    // replace with the CLEVERTAP_ACCOUNT_ID with the actual ACCOUNT ID value from your Dashboard -> Settings page
    clevertap.account.push({ id: "8RZ-WRK-R95Z" });
    clevertap.privacy.push({ optOut: false }); //set the flag to true, if the user of the device opts out of sharing their data
    clevertap.privacy.push({ useIP: false }); //set the flag to true, if the user agrees to share their IP data
    (function () {
        var wzrk = document.createElement("script");
        wzrk.type = "text/javascript";
        wzrk.async = true;
        wzrk.src = ("https:" == document.location.protocol ? "https://d2r1yp2w7bby2u.cloudfront.net" : "http://static.clevertap.com") + "/js/a.js";
        var s = document.getElementsByTagName("script")[0];
        s.parentNode.insertBefore(wzrk, s);
    })();
</script>
<script>
    clevertap.event.push("Page Viewed", {
        "page name": "home page",
        "page url": "https://robinhoodarmy.com/",
    });
</script>
<link rel="stylesheet" type="text/css" href="../css/index.css" />
<link rel="stylesheet" type="text/css" href="../css/common.css" />
<footer>
    <div class="container-fluid footer-design">
        <!--footer laptop view-->
        <div class="row footerLaptop-view">
            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-12 footer-logospacing">
                <div class="col-md-3 col-lg-2 col-sm-4 col-xs-4"><img src="../assets/RHALogo/RHA_Ico.png" /></div>
                <div class="col-md-9 col-lg-10 col-sm-8 col-xs-8">
                    <br />
                    <span class="footer-text">© Robin Hood Army 2014-2024</span><br />
                    <span class="footer-text">(Robin Hood Project Trust)</span>
                </div>

                <a href="https://www.athmin.com/" style="display: none; float: right; font-size: 0px;"><span>Empowered By Athmin Technologies</span></a>
            </div>

            <div class="col-md-6 col-lg-6 col-sm-6 col-xs-12" style="height: 100px;">
                <div class="col-md-6"></div>
                <div class="col-md-6 icon-spacing">
                    <div class="col-md-3 col-lg-3 col-3 col-sm-3 col-xs-3">
                        <div class="social-icon dropdown1">
                            <i class="fa fa-envelope-o footer-icon" style="margin-left: 30%;" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"></i>
                            <div class="dropdown-content1">
                                <div class="row">
                                    <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/india.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Botswana.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Uganda.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Bahrain.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/Nigeria.svg" /></a>
                                    </div>
                                    <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                        <a href="mailto:pakistan@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/pk.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/srilanka.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/nepal.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Malaysia.svg" /></a>
                                        <a href="mailto:info@robinhoodarmy.com" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/bangladesh.svg" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 col-lg-3 col-3 col-sm-3 col-xs-3">
                        <div class="social-icon dropdown1">
                            <i class="fa fa-instagram footer-icon" style="margin-left: 33%;" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"></i>
                            <div class="dropdown-content1">
                                <div class="row">
                                    <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                        <a href="https://www.instagram.com/rha_india" target="_blank"><img class="country-flat" src="../assets/countryflag/india.svg" /></a>
                                        <a href="https://www.instagram.com/rha_botswana" target="_blank"><img class="country-flat" src="../assets/countryflag/Botswana.svg" /></a>
                                        <a href="https://www.instagram.com/rha_uganda" target="_blank"><img class="country-flat" src="../assets/countryflag/Uganda.svg" /></a>
                                        <a href="https://www.instagram.com/rha_bahrain" target="_blank"><img class="country-flat" src="../assets/countryflag/Bahrain.svg" /></a>
                                        <a href="https://www.instagram.com/rha_ng" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/Nigeria.svg" /></a>
                                    </div>
                                    <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                        <a href="https://www.instagram.com/rha_pakistan" target="_blank"><img class="country-flat" src="../assets/countryflag/pk.svg" /></a>
                                        <a href="https://www.instagram.com/rha_srilanka" target="_blank"><img class="country-flat" src="../assets/countryflag/srilanka.svg" /></a>
                                        <a href="https://www.instagram.com/rha_nepal" target="_blank"><img class="country-flat" src="../assets/countryflag/nepal.svg" /></a>
                                        <a href="https://www.instagram.com/rha_malaysia" target="_blank"><img class="country-flat" src="../assets/countryflag/Malaysia.svg" /></a>
                                        <a href="https://www.instagram.com/rha_india" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/bangladesh.svg" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-3 col-lg-3 col-3 col-sm-3 col-xs-3">
                        <a href="https://www.facebook.com/robinhoodarmy" target="_blank">
                            <div class="social-icon">
                                <i class="fa fa-facebook footer-icon" style="margin-left: 38%;" aria-hidden="true"></i>
                            </div>
                        </a>
                    </div>

                    <div class="col-md-3 col-lg-3 col-3 col-sm-3 col-xs-3">
                        <a href="https://twitter.com/rha_india" target="_blank">
                            <div class="social-icon">
                                <i class="fa fa-twitter footer-icon" style="margin-left: 33%;" aria-hidden="true"></i>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!--footer mobile view-->
        <div class="row footermobile-view">
            <div class="col-sm-12 col-xs-12">
                <div class="col-sm-3 col-xs-3">
                    <div class="social-icon dropdown1">
                        <i class="fa fa-envelope-o footer-icon" style="margin-left: 30%;" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"></i>
                        <div class="dropdown-content1">
                            <div class="row">
                                <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/india.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Botswana.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Uganda.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Bahrain.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/Nigeria.svg" /></a>
                                </div>
                                <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                    <a href="mailto:pakistan@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/pk.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/srilanka.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/nepal.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank"><img class="country-flat" src="../assets/countryflag/Malaysia.svg" /></a>
                                    <a href="mailto:info@robinhoodarmy.com" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/bangladesh.svg" /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-3 col-lg-3 col-3 col-sm-3 col-xs-3">
                    <div class="social-icon dropdown1">
                        <i class="fa fa-instagram footer-icon" style="margin-left: 33%;" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false"></i>
                        <div class="dropdown-content1">
                            <div class="row">
                                <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                    <a href="https://www.instagram.com/rha_india" target="_blank"><img class="country-flat" src="../assets/countryflag/india.svg" /></a>
                                    <a href="https://www.instagram.com/rha_botswana" target="_blank"><img class="country-flat" src="../assets/countryflag/Botswana.svg" /></a>
                                    <a href="https://www.instagram.com/rha_uganda" target="_blank"><img class="country-flat" src="../assets/countryflag/Uganda.svg" /></a>
                                    <a href="https://www.instagram.com/rha_bahrain" target="_blank"><img class="country-flat" src="../assets/countryflag/Bahrain.svg" /></a>
                                    <a href="https://www.instagram.com/rha_ng" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/Nigeria.svg" /></a>
                                </div>
                                <div class="col-md-6 col-6 col-lg-6 col-sm-6 col-xs-6">
                                    <a href="https://www.instagram.com/rha_pakistan" target="_blank"><img class="country-flat" src="../assets/countryflag/pk.svg" /></a>
                                    <a href="https://www.instagram.com/rha_srilanka" target="_blank"><img class="country-flat" src="../assets/countryflag/srilanka.svg" /></a>
                                    <a href="https://www.instagram.com/rha_nepal" target="_blank"><img class="country-flat" src="../assets/countryflag/nepal.svg" /></a>
                                    <a href="https://www.instagram.com/rha_malaysia" target="_blank"><img class="country-flat" src="../assets/countryflag/Malaysia.svg" /></a>
                                    <a href="https://www.instagram.com/rha_india" target="_blank" style="padding-bottom: 10px;"><img class="country-flat" src="../assets/countryflag/bangladesh.svg" /></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-sm-3 col-xs-3">
                    <a href="https://www.facebook.com/robinhoodarmy">
                        <div class="socialmobile-icon">
                            <i class="fa fa-facebook footermobile-icon" style="margin-left: 38%;" aria-hidden="true"></i>
                        </div>
                    </a>
                </div>

                <div class="col-sm-3 col-xs-3">
                    <a href="https://twitter.com/rha_india">
                        <div class="socialmobile-icon">
                            <i class="fa fa-twitter footermobile-icon" style="margin-left: 33%;" aria-hidden="true"></i>
                        </div>
                    </a>
                </div>
            </div>

            <div class="col-sm-12 col-xs-12" style="margin-top: 35px; text-align: center;">
                <div class="col-md-2 col-sm-2 col-xs-2"><img class="mobilefooter-img" src="../assets/RHALogo/RHA_Ico.png" /></div>
                <div class="col-md-10 col-sm-10 col-xs-10" style="padding-top: 10px;">
                    <span class="footer-text">© Robin Hood Army 2014-2021</span><br />
                    <span class="footer-text">(Robin Hood Project Trust)</span>
                </div>

                <a href="https://www.athmin.com/" style="display: none; float: right; font-size: 0px;"><span>Empowered By Athmin Technologies</span></a>
            </div>
        </div>
    </div>
</footer>`;
class Footer extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const shadowRoot = this.attachShadow({ mode: "closed" });
    shadowRoot.appendChild(footerTemplate.content);
  }
}
customElements.define("footer-component", Footer);

//-------------------------
//Dropdown logic for WeCare
//-------------------------
var form = document.getElementById("otherFieldsWeCare");
var msg = document.getElementById("whenDropdownNo");
$(".selectorWeCare").on("change", function () {
  if ($(this).val() != "No") {
    form.style.display = "block";
    msg.style.display = "none";
  } else {
    form.style.display = "none";
    msg.style.display = "block";
  }
});
