/* Clean light-blue context for legal, checkout and service/account pages. */
(function(){
 'use strict';
 var root=document.documentElement,path=location.pathname;
 var legal=/^\/(obchodni-podminky|podminky-ochrany-osobnich-udaju|reklamacni-rad|vraceni-zbozi-a-odstoupeni|podminky-reklamnich-akci|prohlaseni-o-pristupnosti|doprava-a-platba)(\/|$)/i.test(path);
 var checkout=/^\/(kosik|objednavka)(\/|$)/i.test(path)||document.body.classList.contains('ordering-process');
 var service=/^\/(stav-objednavky|reklamace|klient|login|registrace|zapomenute-heslo)(\/|$)/i.test(path)||/(^|\s)(in-login|in-registrace|in-zapomenute-heslo|in-affiliate-\S+|in-moje-objednavka|in-klient\S*)(\s|$)/.test(document.body.className);
 if(!legal&&!checkout&&!service)return;
 root.classList.add('okla-softblue-page');
 if(legal)root.classList.add('okla-softblue-legal');
 if(checkout)root.classList.add('okla-softblue-checkout');
 if(service)root.classList.add('okla-softblue-service');
 ['okla-side-left','okla-side-right','okla-pod-backdrop','okla-page-fade','okla-snow'].forEach(function(id){var el=document.getElementById(id);if(el)el.remove()});
 root.classList.remove('okla-page-fade','okla-measure-pod','okla-spot-page');
})();
