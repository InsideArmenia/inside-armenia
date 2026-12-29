// Trips for a first visit. stops: slugs from sights.mjs / sights-more.mjs, in driving order. days: 0 = on foot, 1, 2.
export const routes = [
  { days: 0, pic: 'cascade', stops: ['republic-square', 'northern-avenue', 'opera', 'cascade'], name: { hy: 'Երևանի սիրտը', ru: 'Сердце Еревана', en: 'The heart of Yerevan' } },
  { days: 1, pic: 'garni', stops: ['garni', 'symphony-of-stones', 'geghard'], name: { hy: 'Գառնի և Գեղարդ', ru: 'Гарни и Гегард', en: 'Garni and Geghard' } },
  { days: 1, pic: 'khor-virap', stops: ['khor-virap', 'areni-cave', 'noravank'], name: { hy: 'Արարատից մինչև Նորավանք', ru: 'От Арарата до Нораванка', en: 'From Ararat to Noravank' } },
  { days: 1, pic: 'etchmiadzin', stops: ['etchmiadzin', 'gayane', 'hripsime', 'zvartnots'], name: { hy: 'Սուրբ Էջմիածին', ru: 'Святой Эчмиадзин', en: 'Holy Etchmiadzin' } },
  { days: 1, pic: 'sevanavank', stops: ['sevanavank', 'dilijan', 'haghartsin', 'goshavank'], name: { hy: 'Սևան և Դիլիջան', ru: 'Севан и Дилижан', en: 'Sevan and Dilijan' } },
  { days: 1, pic: 'amberd', stops: ['amberd', 'alphabet-monument', 'saghmosavank', 'hovhannavank'], name: { hy: 'Արագածի շուրջը', ru: 'Вокруг Арагаца', en: 'Around Aragats' } },
  { days: 1, pic: 'marmashen', stops: ['harichavank', 'kumayri', 'black-fortress', 'marmashen'], name: { hy: 'Գյումրի և Շիրակ', ru: 'Гюмри и Ширак', en: 'Gyumri and Shirak' } },
  { days: 2, pic: 'haghpat', stops: ['odzun', 'sanahin', 'haghpat', 'akhtala'], name: { hy: 'Լոռու վանքերը', ru: 'Монастыри Лори', en: 'Monasteries of Lori' } },
  { days: 2, pic: 'tatev', stops: ['zorats-karer', 'wings-of-tatev', 'tatev', 'khndzoresk'], name: { hy: 'Սյունիք և Տաթև', ru: 'Сюник и Татев', en: 'Syunik and Tatev' } }
];
// Highlights: marked with a star and shown first.
export const must = ['garni', 'geghard', 'khor-virap', 'tatev', 'noravank', 'sevanavank', 'etchmiadzin', 'haghpat', 'republic-square', 'cascade', 'haghartsin', 'matenadaran', 'tsitsernakaberd', 'wings-of-tatev', 'symphony-of-stones', 'lake-sevan', 'dilijan', 'sanahin', 'amberd', 'zorats-karer', 'khndzoresk', 'jermuk-waterfall', 'kumayri', 'noratus'];
