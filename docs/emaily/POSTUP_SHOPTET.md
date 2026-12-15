# Vložení e-mailů do Shoptetu

Vygenerováno skriptem `build.mjs`. U každého řádku: otevřít adresu v adminu → Předmět přepsat → v editoru *Nástroje → Zdrojový kód* nahradit celý obsah souborem z `out/` → Uložit.

## 0. Vzhled obalu (nejdřív)

https://www.okla.cz/admin/vzhled-emailu/ → šablona **Moderna** a jako logo pro e-maily nahrát `email-logo-prazdne.png` (průhledné 200 × 1 px). Logo okla.cz je v hlavičce každého e-mailu vlevo nahoře; bez této výměny by se nad ním ukázalo ještě staré logo obalu.

## 1. Části šablon (sdílené, vložit první)

| E-mail | Admin | Předmět | Soubor |
|---|---|---|---|
| Část: Podpis emailu | https://www.okla.cz/admin/cast-sablony-detail/?id=3 | – | `out/signature.html` |
| Část: Fakturační údaje | https://www.okla.cz/admin/cast-sablony-detail/?id=7 | – | `out/billingAddress.html` |
| Část: Doručovací údaje | https://www.okla.cz/admin/cast-sablony-detail/?id=4 | – | `out/shippingAddress.html` |
| Část: Fakturační údaje affiliate partnera | https://www.okla.cz/admin/cast-sablony-detail/?id=18 | – | `out/affiliateBillingAddress.html` |
| Část: Informace pro platbu převodem | https://www.okla.cz/admin/cast-sablony-detail/?id=21 | – | `out/billingInfo.html` |
| Část: Info o změně hesla | https://www.okla.cz/admin/cast-sablony-detail/?id=22 | – | `out/changePasswordInfo.html` |

## 2. Systémové akce

| E-mail | Admin | Předmět | Soubor |
|---|---|---|---|
| Oznámení o objednávce zákazníkovi | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=1 | `Objednávka #ORDER_CODE# přijata – #WEBSITE_NAME#` | `out/order.html` |
| Oznámení o objednávce e-shopu *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=27 | `[#WEBSITE_NAME#] Objednávka #ORDER_CODE#` | `out/orderAdmin.html` |
| Oznámení o registraci zákazníkovi | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=8 | `Vítejte na #WEBSITE_NAME# – registrace dokončena` | `out/registration.html` |
| Oznámení o čekající autorizaci zákazníka | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=46 | `Registraci jsme přijali – #WEBSITE_NAME#` | `out/registrationWithAuthorization.html` |
| Oznámení o registraci e-shopu *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=9 | `[#WEBSITE_NAME#] Oznámení o registraci zákazníka` | `out/registrationAdmin.html` |
| Oznámení schválené registrace zákazníka | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=23 | `Váš účet je schválený – #WEBSITE_NAME#` | `out/registrationConfirmed.html` |
| Zapomenuté heslo | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=16 | `Nastavení nového hesla – #WEBSITE_NAME#` | `out/forgottenPassword.html` |
| Kontaktní formulář *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=11 | `[#WEBSITE_NAME#] Kontaktní formulář` | `out/contact.html` |
| Dotaz k produktu *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=10 | `[#WEBSITE_NAME#] Dotaz k produktu` | `out/productQuestion.html` |
| Diskuze *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=12 | `[#WEBSITE_NAME#] Příspěvek k produktu` | `out/discussion.html` |
| Diskuze ke stránkám *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=53 | `[#WEBSITE_NAME#] Příspěvek ke stránce` | `out/articleDiscussion.html` |
| Diskuze k článkům *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=56 | `[#WEBSITE_NAME#] Příspěvek k článku` | `out/sectionArticleDiscussion.html` |
| Přihlášení k odběru newsletteru | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=19 | `Odběr novinek potvrzen – #WEBSITE_NAME#` | `out/newsletterRegistration.html` |
| Slevový kupón | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=17 | `Slevový kupón na další nákup – #WEBSITE_NAME#` | `out/discountCoupon.html` |
| Oznámení o registraci affiliate partnera e-shopu *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=14 | `[#WEBSITE_NAME#] Oznámení o registraci affiliate zákazníka` | `out/affiliateRegistrationAdmin.html` |
| Oznámení o registraci affiliate partnera zákazníkovi | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=15 | `Vítejte v affiliate programu – #WEBSITE_NAME#` | `out/affiliateRegistration.html` |
| Ověřit e-mail | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=24 | `Ověřte svůj e-mail – #WEBSITE_NAME#` | `out/verifyEmail.html` |
| Žádost o hodnocení produktu nebo obchodu zákazníkovi | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=31 | `Jak jste spokojeni s nákupem? – #WEBSITE_NAME#` | `out/productRatingRequest.html` |
| Hlídací pes | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=33 | `Hlídací pes: změna u hlídaného produktu – #WEBSITE_NAME#` | `out/watchdog.html` |
| Opuštěný košík | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=36 | `Váš košík na vás čeká – #WEBSITE_NAME#` | `out/abandonedCart.html` |
| Oznámení o přijatém hodnocení zákazníkovi | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=40 | `Děkujeme za hodnocení – #WEBSITE_NAME#` | `out/productRatingConfirm.html` |
| Výzva k platbě | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=50 | `Výzva k platbě – #WEBSITE_NAME#` | `out/requestForPayments.html` |
| Odeslaná zásilka | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=52 | `Zásilka je na cestě – #WEBSITE_NAME#` | `out/sentShipment.html` |
| Odeslaný štítek zpětné zásilky | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=68 | `Štítek pro vrácení zásilky – #WEBSITE_NAME#` | `out/sentReturnShipment.html` |
| Detail objednávky pro zákazníka | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=59 | `Detail objednávky #ORDER_CODE# – #WEBSITE_NAME#` | `out/orderStorefrontDetail.html` |
| Oznámení o vrácení zboží pro zákazníka | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=62 | `Žádost o vrácení #ORDER_WITHDRAWAL_CODE# přijata – #WEBSITE_NAME#` | `out/orderWithdrawalCustomer.html` |
| Oznámení o vrácení zboží pro admina *(obchodu)* | https://www.okla.cz/admin/detail-emailu-systemove-akce/?id=65 | `[#WEBSITE_NAME#] Vrácení produktů #ORDER_WITHDRAWAL_CODE#` | `out/orderWithdrawalAdmin.html` |

## 3. Stavy objednávek

| E-mail | Admin | Předmět | Soubor |
|---|---|---|---|
| Stav: Vyřízena | https://www.okla.cz/admin/sablony-emailu-objednavky-detail/?statusId=-3&id=1 | `Platba přijata, faktura k objednávce – Okla.cz` | `out/status-vyrizena.html` |
| Stav: Vyřizuje se (NOVÝ – zatím se neposílá) | https://www.okla.cz/admin/sablony-emailu-objednavky-detail/?statusId=-2 | `Objednávku připravujeme – Okla.cz` | `out/status-vyrizuje-se.html` |
| Stav: Stornována (NOVÝ – zatím se neposílá) | https://www.okla.cz/admin/sablony-emailu-objednavky-detail/?statusId=-4 | `Objednávka byla zrušena – Okla.cz` | `out/status-stornovana.html` |

## 4. Informační e-maily

| E-mail | Admin | Předmět | Soubor |
|---|---|---|---|
| Informační: Odeslání dokladu | https://www.okla.cz/admin/informacni-email-detail/?id=1 | `Doklad z Okla.cz` | `out/info-doklad.html` |
| Informační: Děkujeme za Váš nákup | https://www.okla.cz/admin/informacni-email-detail/?id=10 | `Děkujeme za nákup – Okla.cz` | `out/info-dekujeme.html` |
| Informační: Odeslaná zásilka | https://www.okla.cz/admin/informacni-email-detail/?id=13 | `Zásilka je na cestě – #WEBSITE_NAME#` | `out/info-zasilka.html` |
