// A city for each time zone, to estimate sunset without asking for a location. [latitude, longitude]
var ZONES = {
  'America/New_York': [40.7, -74], 'America/Detroit': [42.3, -83], 'America/Toronto': [43.7, -79.4], 'America/Montreal': [45.5, -73.6], 'America/Chicago': [41.9, -87.6],
  'America/Denver': [39.7, -105], 'America/Phoenix': [33.4, -112.1], 'America/Los_Angeles': [34.05, -118.2], 'America/Vancouver': [49.3, -123.1], 'America/Winnipeg': [49.9, -97.1],
  'America/Edmonton': [53.5, -113.5], 'America/Halifax': [44.6, -63.6], 'America/Anchorage': [61.2, -149.9], 'Pacific/Honolulu': [21.3, -157.9], 'America/Mexico_City': [19.4, -99.1],
  'America/Panama': [9, -79.5], 'America/Bogota': [4.7, -74.1], 'America/Lima': [-12, -77], 'America/Caracas': [10.5, -66.9], 'America/Santiago': [-33.4, -70.7],
  'America/Argentina/Buenos_Aires': [-34.6, -58.4], 'America/Buenos_Aires': [-34.6, -58.4], 'America/Montevideo': [-34.9, -56.2], 'America/Sao_Paulo': [-23.5, -46.6],
  'Europe/London': [51.5, -0.1], 'Europe/Dublin': [53.3, -6.3], 'Europe/Paris': [48.9, 2.35], 'Europe/Brussels': [50.8, 4.4], 'Europe/Amsterdam': [52.4, 4.9], 'Europe/Berlin': [52.5, 13.4],
  'Europe/Zurich': [47.4, 8.5], 'Europe/Vienna': [48.2, 16.4], 'Europe/Budapest': [47.5, 19], 'Europe/Prague': [50.1, 14.4], 'Europe/Warsaw': [52.2, 21], 'Europe/Rome': [41.9, 12.5],
  'Europe/Madrid': [40.4, -3.7], 'Europe/Lisbon': [38.7, -9.1], 'Europe/Gibraltar': [36.1, -5.35], 'Europe/Copenhagen': [55.7, 12.6], 'Europe/Stockholm': [59.3, 18.1], 'Europe/Oslo': [59.9, 10.7],
  'Europe/Helsinki': [60.2, 24.9], 'Europe/Athens': [38, 23.7], 'Europe/Istanbul': [41, 29], 'Europe/Bucharest': [44.4, 26.1], 'Europe/Kiev': [50.45, 30.5], 'Europe/Kyiv': [50.45, 30.5],
  'Europe/Moscow': [55.75, 37.6], 'Asia/Jerusalem': [31.8, 35.2], 'Asia/Tel_Aviv': [32.1, 34.8], 'Asia/Dubai': [25.2, 55.3], 'Asia/Baku': [40.4, 49.9], 'Asia/Tashkent': [41.3, 69.2],
  'Asia/Kolkata': [19.1, 72.9], 'Asia/Calcutta': [19.1, 72.9], 'Asia/Bangkok': [13.75, 100.5], 'Asia/Singapore': [1.35, 103.8], 'Asia/Hong_Kong': [22.3, 114.2], 'Asia/Shanghai': [31.2, 121.5],
  'Asia/Tokyo': [35.7, 139.7], 'Asia/Seoul': [37.6, 127], 'Australia/Sydney': [-33.9, 151.2], 'Australia/Melbourne': [-37.8, 145], 'Australia/Perth': [-31.95, 115.9], 'Australia/Brisbane': [-27.5, 153],
  'Australia/Adelaide': [-34.9, 138.6], 'Pacific/Auckland': [-36.85, 174.8], 'Africa/Johannesburg': [-26.2, 28], 'Africa/Casablanca': [33.6, -7.6], 'Africa/Tunis': [36.8, 10.2]
};
if (typeof module !== 'undefined') module.exports = ZONES;
