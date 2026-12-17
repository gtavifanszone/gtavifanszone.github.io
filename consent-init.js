/* Leonida Files · Google Consent Mode v2: valores por defecto
   Se carga en el <head>, ANTES del script de AdSense.
   En el Espacio Económico Europeo, el Reino Unido y Suiza todo queda en «denegado» hasta
   que la persona decide (la publicidad, con el mensaje de consentimiento de Google; la
   analítica, con nuestro aviso de cookies, que ejecuta analytics.js).
   Fuera de esas regiones no se fuerza ningún valor por defecto. */
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
window.gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500,
  region: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'CH', 'GB']
});
window.gtag('set', 'ads_data_redaction', true);
