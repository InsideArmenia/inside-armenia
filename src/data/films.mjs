// Films of youtube.com/@InsideArmenia. title.hy is the title on YouTube (without emoji and hashtags); ru/en are our translations.
// New films need nothing here: sync-youtube.mjs finds them by itself and keeps them in films-auto.json.
// Add a line here only to give a new film its Russian and English title (the id decides: this file wins).
// Videos that must not appear on the site: the four first films with cartoon characters. Shorts are skipped by themselves.
export const hidden = ['9uQ_1b2tCVU', 'axJ-iyYyzgs', 'XbWl7XvWUaA', '5THifIsCiHQ'];
export const films = [
  { id: 'tRCCfRhtuOU', time: '26:21', hy: 'Անի. ինչպես խաբեությամբ խլեցին Հայաստանի մայրաքաղաքը', ru: 'Ани: как обманом отняли столицу Армении', en: 'Ani: how Armenia’s capital was taken by deceit' },
  { id: 'MWV2DC1_-FI', time: '12:35', hy: 'Նրան ծաղրում էին, իսկ նա մտավ Հռոմ. հայ զորավար Ներսեսը', ru: 'Над ним смеялись, а он вошёл в Рим: полководец-армянин Нарсес', en: 'They mocked him, and he entered Rome: Narses, the Armenian general' },
  { id: 'oyVx9TnymhY', time: '14:09', hy: 'Հայ արքան, որ Կոստանդնուպոլսից վերադարձավ բյուզանդական բանակով | Աշոտ Երկաթ', ru: 'Армянский царь, который вернулся из Константинополя с византийской армией: Ашот Железный', en: 'The Armenian king who came back from Constantinople with a Byzantine army: Ashot the Iron' },
  { id: 'NejvoM3Crx8', time: '13:21', hy: '36 նշան, որ փրկեցին Հայաստանը | Մեսրոպ Մաշտոցի պատմությունը', ru: '36 знаков, которые спасли Армению: история Месропа Маштоца', en: '36 signs that saved Armenia: the story of Mesrop Mashtots' },
  { id: 'CoNevhEpXR8', time: '13:08', hy: 'Հայոց վերջին թագավորը, որը թաղված է Ֆրանսիայի թագավորների կողքին | Լևոն 5', ru: 'Последний армянский царь, похороненный рядом с королями Франции: Левон V', en: 'The last Armenian king, buried beside the kings of France: Levon V' },
  { id: 'SpODs2lb5l8', time: '13:33', hy: 'Հռոմի ամենահարուստ մարդու գլուխը՝ հայոց արքայի խնջույքում', ru: 'Голова самого богатого человека Рима на пиру армянского царя', en: 'The head of Rome’s richest man at an Armenian king’s feast' },
  { id: '8kxlPYny9f4', time: '9:36', hy: 'Հայերը Բյուզանդիայի գահին․ Մակեդոնական տոհմի պատմությունը', ru: 'Армяне на троне Византии: история Македонской династии', en: 'Armenians on the throne of Byzantium: the Macedonian dynasty' }
];
