const escapeWifi = (value = '') => String(value).replace(/([\\;,:"])/g, '\\$1');

export function buildWifiPayload({ ssid, password = '', security = 'WPA' }) {
  const auth = security === 'nopass' ? '' : `P:${escapeWifi(password)};`;
  return `WIFI:T:${security};S:${escapeWifi(ssid)};${auth};`;
}
