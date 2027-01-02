// src/app/i18n/localization.js
// Translation setup: i18n instance, getTranslator(), loadLanguage().
//
// Defines: i18n, getTranslator, loadLanguage

var i18n = $9();
if (typeof window < "u") window.localization = i18n;
var getTranslator = () => i18n.gettext.bind(i18n);
async function loadLanguage(e) {
  try {
    if (e !== null && e !== "en") {
      let r = await fetch(`/dist/lang/${e}.json`);
      if (!r.ok) throw new Error(`Failed to load ${e} translations`);
      let t = await r.json();
      (i18n.setMessages("messages", e, t), i18n.setLocale(e));
    } else {
      i18n.setLocale("en");
    }
    return !0;
  } catch (t) {
    return !1;
  }
}
