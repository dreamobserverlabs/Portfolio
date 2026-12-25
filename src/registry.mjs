// Uygulamaların sırası, renkleri, mağaza bağlantıları ve görsel açıklamaları.
// Metinler src/apps/<slug>.md dosyalarındadır. Yayımlanınca `ios` ve `android` alanına mağaza bağlantısını yazın.
export const registry = [
  { slug: 'kuran', ios: '', android: '', updated: '2026-12-25', bg: '#FBFAF6', fg: '#1A1714', mark: '#B92C14',
    tr: ['Kalınan yer ve sûre fihristi', 'Arapça metin ve meal', 'Sûreleri dinleme ekranı'], en: ['Your place and the list of surahs', 'Arabic text with translation', 'The listening screen'] },
  { slug: 'rabbena', ios: '', android: '', updated: '2026-12-25', bg: '#171C4A', fg: '#F3F6F9', mark: '#F0C56A',
    tr: ['Günün duası', 'Âyeti içinde, mealiyle gösterilen bir dua', 'Konularına göre dualar'], en: ['The dua of the day', 'A dua within its verse, with the translation', 'Duas by theme'] },
  { slug: 'hifz', ios: '', android: '', updated: '2026-12-25', bg: '#5A3D2B', fg: '#FAF8F2', mark: '#EBD2A0',
    tr: ['Otuz cüzün otuz kitap olarak durduğu raf', 'Bugünün dersi ve tekrarları', 'Gizlenen âyetle ezber çalışması'], en: ['A shelf where the thirty juz stand as thirty books', "Today's lesson and reviews", 'Practising a verse with its words hidden'] },
  { slug: 'elifba', ios: '', android: '', updated: '2026-12-25', bg: '#FFC93C', fg: '#13201C', mark: '#8A2314',
    tr: ['Harf bloklarıyla ders yolu', 'Renkli harf tablosu', 'Alıştırmalar'], en: ['The lesson path with letter blocks', 'The colourful letter table', 'Practice activities'] },
  { slug: 'abdussamed', ios: '', android: '', updated: '2026-12-25', bg: '#7B1529', fg: '#F6EDDB', mark: '#EDC27A',
    tr: ['Yılları gezdiren radyo kadranı', 'Sûrelere göre plaklar', 'Camilere ve dönemlere göre arşiv'], en: ['The radio dial that moves through the years', 'Records by surah', 'The archive by mosque and decade'] },
  { slug: 'siyer-atlasi', ios: '', android: '', updated: '2026-12-25', bg: '#14231E', fg: '#F3EEE0', mark: '#D9B565',
    tr: ['Hicret yolu harita üzerinde', 'Olayların zaman çizelgesi', 'Bedir gazvesinin aşamaları'], en: ['The Hijrah route on the map', 'The timeline of events', 'The stages of the Battle of Badr'] },
  { slug: 'kaza-takibi', ios: '', android: '', updated: '2026-12-25', bg: '#17566A', fg: '#FFFFFF', mark: '#FBC3A5',
    tr: ['Kaza kılındıkça dokunan seccade', 'İlerleme takvimi', 'Zikir sayacı'], en: ['The prayer rug that weaves itself with each prayer', 'The progress calendar', 'The dhikr counter'] },
  { slug: 'hac-umre', ios: '', android: '', updated: '2026-12-25', bg: '#12110E', fg: '#F1F1EF', mark: '#DDB25A',
    tr: ['Sıradaki adımı gösteren rehber', 'Tavaf sayacı', 'Arafat adımı'], en: ['The guide showing the next step', 'The tawaf counter', 'The Arafat step'] },
  { slug: 'islami-widget', ios: '', android: '', updated: '2026-12-25', bg: '#1D44A0', fg: '#FDFFFF', mark: '#9BE7E4',
    tr: ['Günün âyeti, hadisi, duası ve ismi', "Ana ekranda widget'lar", 'Allah’ın güzel isimleri'], en: ['The verse, hadith, dua and name of the day', 'Widgets on the home screen', 'The beautiful names of Allah'] },
];
export const slugs = registry.map((a) => a.slug);
