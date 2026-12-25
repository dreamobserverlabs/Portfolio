// Sitenin genel metinleri. Uygulama metinleri src/apps/<slug>.md, sıra ve renkler registry.mjs içindedir.
import { existsSync, readFileSync } from 'node:fs';
import { registry } from './registry.mjs';

export const site = {
  url: 'https://dreamobserver.dev',
  name: 'DreamObserver',
  email: 'info@dreamobserver.dev',
};

export const ui = {
  en: {
    home: 'Home', apps: 'Apps', contact: 'Contact', other: 'Türkçe', privacy: 'Privacy policy', support: 'Support',
    title: "Apps for the Qur'an, worship and the life of the Prophet",
    lead: 'DreamObserver makes free mobile apps. They are clear, cite their sources and keep your data on your phone.',
    see: 'See the apps', appsTitle: 'Islamic apps', more: 'About the app', updated: 'Last updated', skip: 'Skip to content',
    promiseTitle: 'The same rules for every app',
    promises: [['Free, with no ads', 'There are no purchases, subscriptions or ads.'], ['No account', 'Open the app and start. There is nothing to sign up for.'], ['No tracking', 'There are no analytics or advertising tools. Your records and settings stay on your phone.']],
    contactTitle: 'Questions, corrections and ideas are welcome', contactBody: 'Write in Turkish or English. If something is wrong in an app, please mention your phone model and the app version.',
    features: 'What it does', sources: 'Sources', faq: 'Common questions', supportBody: 'For help with the app, or to report a mistake in its content, write to',
    appStore: 'App Store', playStore: 'Google Play', soon: 'Coming soon to the App Store and Google Play', soonOne: (n) => `${n}: coming soon`,
    privacyIntro: (n) => `This policy covers the ${n} app for iPhone and Android, made by ${site.name}.`, privacyAsk: 'For questions about privacy, write to',
    notFound: 'This page does not exist', notFoundBody: 'The address may have changed. The apps are all listed on the home page.',
    desc: "Free mobile apps for the Qur'an, worship and the life of the Prophet. No ads, no accounts, no tracking.",
  },
  tr: {
    home: 'Ana sayfa', apps: 'Uygulamalar', contact: 'İletişim', other: 'English', privacy: 'Gizlilik politikası', support: 'Destek',
    title: "Kur'an, ibadet ve siyer için uygulamalar",
    lead: 'DreamObserver ücretsiz mobil uygulamalar geliştirir. Sade, kaynağını gösteren ve verini telefonunda tutan uygulamalar.',
    see: 'Uygulamaları gör', appsTitle: 'İslami uygulamalar', more: 'Uygulama detayı', updated: 'Son güncelleme', skip: 'İçeriğe geç',
    promiseTitle: 'Her uygulamada aynı ilkeler',
    promises: [['Ücretsiz ve reklamsız', 'Satın alma, abonelik ve reklam yok.'], ['Hesap yok', 'Uygulamayı açıp başlarsın. Üye olman gerekmez.'], ['Takip yok', 'Analiz ve reklam aracı bulunmaz. Kayıtların ve ayarların telefonunda kalır.']],
    contactTitle: 'Soru, düzeltme ve önerilerini bekliyoruz', contactBody: 'Türkçe veya İngilizce yazabilirsin. Uygulamada bir sorun varsa telefon modelini ve uygulama sürümünü de belirt.',
    features: 'Neler yapar', sources: 'Kaynaklar', faq: 'Sık sorulanlar', supportBody: 'Uygulamayla ilgili yardım almak veya içerikteki bir hatayı bildirmek için:',
    appStore: 'App Store', playStore: 'Google Play', soon: "Yakında App Store ve Google Play'de", soonOne: (n) => `${n}: yakında`,
    privacyIntro: (n) => `Bu metin, ${site.name} tarafından geliştirilen ${n} uygulamasının iPhone ve Android sürümlerini kapsar.`, privacyAsk: 'Gizlilikle ilgili sorular için:',
    notFound: 'Böyle bir sayfa yok', notFoundBody: 'Adres değişmiş olabilir. Bütün uygulamalar ana sayfada.',
    desc: "Kur'an, ibadet ve siyer için ücretsiz mobil uygulamalar. Reklam, hesap ve takip yok.",
  },
};

const labels = {
  tr: ['Ad', 'Tek cümle', 'Tanıtım', 'Özellikler', 'Sayılar', 'Sorular', 'Kaynaklar', 'Gizlilik'],
  en: ['Name', 'One sentence', 'Introduction', 'Features', 'Numbers', 'Questions', 'Sources', 'Privacy'],
};

/** bilgi.md biçimini okur; bir bölüm eksikse durur, yarım sayfa yayımlanmaz. */
function parse(md, l, slug) {
  const part = md.split(/^## /m).find((p) => p.startsWith(l === 'tr' ? 'Türkçe' : 'English')) ?? '';
  const get = (i) => {
    const m = part.match(new RegExp(`^\\*\\*${labels[l][i]}:?\\*\\*:?[ \\t]*([\\s\\S]*?)(?=^\\*\\*[^*\\n]+\\*\\*|$(?![\\s\\S]))`, 'm'));
    if (!m?.[1].trim()) throw new Error(`${slug}.md (${l}): "${labels[l][i]}" bölümü yok`);
    return m[1].trim();
  };
  const items = (i) => get(i).split('\n').filter((x) => /^(-|\d+\.) /.test(x)).map((x) => x.replace(/^(-|\d+\.) /, ''));
  const pairs = (i) => items(i).map((x) => {
    const m = x.match(/^\*\*(.+?):?\*\*:? *(.+)$/);
    if (!m) throw new Error(`${slug}.md (${l}): okunamayan madde: ${x}`);
    return [m[1], m[2]];
  });
  return {
    name: get(0).replace(/ \(.*\)$/, ''), tagline: get(1), intro: get(2), features: pairs(3), faq: pairs(5), sources: items(6), privacy: items(7),
    figures: get(4).split(' · ').map((x) => { const m = x.match(/^([\d.,–]+) (.+)$/); if (!m) throw new Error(`${slug}.md (${l}): okunamayan sayı: ${x}`); return [m[1], m[2]]; }),
  };
}

const file = (slug) => new URL(`./apps/${slug}.md`, import.meta.url);
export const missing = registry.filter((a) => !existsSync(file(a.slug))).map((a) => a.slug);
export const apps = registry.filter((a) => !missing.includes(a.slug)).map((a) => {
  const md = readFileSync(file(a.slug), 'utf8');
  return { ...a, shots: { tr: a.tr, en: a.en }, tr: parse(md, 'tr', a.slug), en: parse(md, 'en', a.slug) };
});
