export const langs = ['hy', 'ru', 'en'];
export const langNames = { hy: 'Հայերեն', ru: 'Русский', en: 'English' };
export const langShort = { hy: 'Հայ', ru: 'Рус', en: 'Eng' };
export const regions = {
  yerevan: ['Երևան', 'Ереван', 'Yerevan'], aragatsotn: ['Արագածոտն', 'Арагацотн', 'Aragatsotn'], ararat: ['Արարատ', 'Арарат', 'Ararat'],
  armavir: ['Արմավիր', 'Армавир', 'Armavir'], gegharkunik: ['Գեղարքունիք', 'Гегаркуник', 'Gegharkunik'], kotayk: ['Կոտայք', 'Котайк', 'Kotayk'],
  lori: ['Լոռի', 'Лори', 'Lori'], shirak: ['Շիրակ', 'Ширак', 'Shirak'], syunik: ['Սյունիք', 'Сюник', 'Syunik'],
  tavush: ['Տավուշ', 'Тавуш', 'Tavush'], 'vayots-dzor': ['Վայոց ձոր', 'Вайоц-Дзор', 'Vayots Dzor']
};
export const types = {
  church: ['Վանքեր և տաճարներ', 'Монастыри и храмы', 'Monasteries and churches'], ancient: ['Հին աշխարհ', 'Древность', 'Ancient sites'],
  fortress: ['Ամրոցներ', 'Крепости', 'Fortresses'], city: ['Քաղաքներ և թանգարաններ', 'Города и музеи', 'Towns and museums'], nature: ['Բնություն', 'Природа', 'Nature']
};
export const t = {
hy: {
  social: { h: 'Մեր էջերը', p: 'Ընտրեք, թե որտեղ է ձեզ հարմար հետևել մեզ։', yt: 'Երկար ֆիլմեր հայոց պատմության մասին', ig: 'Կարճ պատմություններ', tt: 'Կարճ տեսանյութեր', ytGo: 'Դիտել ֆիլմերը', igGo: 'Հետևել', ttGo: 'Հետևել' },
  nav: { home: 'Գլխավոր', sights: 'Տեսարժան վայրեր', films: 'Ֆիլմեր', game: 'Խաղ', surname: 'Իմ ազգանունը', credits: 'Աղբյուրներ և հեղինակներ' },
  skip: 'Անցնել բովանդակությանը', menu: 'Մենյու', langLabel: 'Լեզու',
  home: {
    art: 'Աշոտ Երկաթ արքան և Սևանավանքը', artH: 'Գլխավոր էջի պատկերը', artP: 'Inside Armenia-ի պատկերի և լուսանկարի միավորում (գույները փոխված են)։ Լուսանկար՝',
    title: 'Inside Armenia. Հայաստանը՝ ներսից', desc: 'Հայոց պատմության ֆիլմեր, Հայաստանի տեսարժան վայրեր, ազգանունների ծագում և խաղ Հայաստանի մասին։',
    h1: 'Հայաստանը՝ ներսից', lead: 'Պատմություն, որով ապրում ենք, վայրեր, որտեղ այն մնացել է քարերի մեջ, և ազգանուններ, որոնք կրում ենք։',
    cta1: 'Դիտել ֆիլմերը', cta2: 'Գտնել իմ ազգանունը',
    filmsH: 'Նոր ֆիլմեր', filmsP: 'Հայոց պատմությունը՝ հայերենով, մեր YouTube ալիքում։', filmsAll: 'Բոլոր ֆիլմերը',
    sightsH: 'Քար, որ հիշում է', sightsP: 'Տաճարներ, ամրոցներ և կիրճեր Հայաստանի բոլոր մարզերից։ Ընտրեք կետը քարտեզի վրա կամ բացեք ամբողջ ցանկը։', sightsAll: 'Բոլոր վայրերը',
    nameH: 'Ի՞նչ է նշանակում ձեր ազգանունը', nameP: 'Գրեք ազգանունը հայերեն, ռուսերեն կամ անգլերեն տառերով։',
    gameH: 'Խաղ Հայաստանի մասին', gameP: 'Մենք ստեղծում ենք բաց աշխարհով խաղ համակարգչի համար, որի գործողությունը տեղի է ունենում Հայաստանում։ Խաղը դեռ մշակման փուլում է։', gameCta: 'Խաղի մասին' },
  sights: {
    first: 'Առաջին անգա՞մ եք Հայաստանում', firstP: 'Սկսեք այս երթուղիներից։ Յուրաքանչյուրը մեկ ուղևորություն է Երևանից. կոճակը կբացի ամբողջ ճանապարհը Google Քարտեզում։', openRoute: 'Բացել երթուղին', day1: '1 օր', day2: '2 օր', walk: 'Ոտքով', must: 'Պարտադիր տեսնել', search: 'Որոնել վայրը', searchPh: 'Օրինակ՝ Տաթև', sort: 'Դասավորել', sorts: ['Սկզբում՝ գլխավորները', 'Երևանին մոտ', 'Այբբենական կարգով', 'Ինձ մոտ'], km: '{n} կմ', kmNote: 'Կիլոմետրերը հաշված են ուղիղ գծով Երևանի Հանրապետության հրապարակից. ճանապարհն ավելի երկար է։', kmMe: 'Կիլոմետրերը հաշված են ուղիղ գծով ձեզնից։', geoNo: 'Չհաջողվեց իմանալ ձեր տեղը։ Թույլատրեք տեղորոշումը դիտարկիչում և նորից փորձեք։', more: 'Ցույց տալ ևս {n}', filters: 'Զտիչներ', tipsH: 'Ճանապարհից առաջ', tips: [['Եկեղեցիներում', 'Ծածկեք ուսերն ու ծնկները։ Շատ վանքեր գործող են, պատարագի ժամանակ լուռ եղեք։'], ['Լեռներում', 'Տաք հագուստ վերցրեք նույնիսկ ամռանը. բարձր վայրերում երեկոյան ցուրտ է։'], ['Ձմռանը', 'Լեռնանցքները կարող են փակ լինել։ Ճանապարհը ստուգեք նախորդ օրը։'], ['Հեռու վայրերում', 'Քարտեզը նախապես ներբեռնեք հեռախոսում. կապ միշտ չէ, որ կա։']],
    title: 'Հայաստանի տեսարժան վայրերը | Inside Armenia', desc: 'Գառնի, Գեղարդ, Տաթև, Խոր Վիրապ, Նորավանք և այլ վայրեր՝ պատմությամբ, քարտեզով և լուսանկարներով։',
    h1: 'Հայաստանի տեսարժան վայրերը', lead: '{n} վայր Երևանից և բոլոր տասը մարզերից՝ վանքեր, ամրոցներ, լճեր, թանգարաններ։ Գտեք ձեզ հետաքրքիրը, կարդացեք պատմությունը և բացեք ճանապարհը։',
    region: 'Մարզ', type: 'Տեսակ', all: 'Բոլորը', allRegions: 'Ամբողջ Հայաստանը', count: 'Ցուցադրված է {a}-ը {b}-ից', none: 'Այդպիսի վայր չգտանք։ Փոխեք որոնումը կամ մարզը։', reset: 'Ցույց տալ բոլորը', map: 'Հայաստանի քարտեզ՝ տեսարժան վայրերով' },
  sight: { nextKm: 'Մոտակա վայրերը', route: 'Ինչպես հասնել', fromYerevan: 'Երևանից', straight: '{n} կմ ուղիղ գծով', back: 'Բոլոր վայրերը', region: 'Մարզ', when: 'Ժամանակ', type: 'Տեսակ', coords: 'Կոորդինատներ', unesco: 'ՅՈՒՆԵՍԿՕ-ի համաշխարհային ժառանգություն, {y} թվականից', openMap: 'Բացել քարտեզում', where: 'Որտեղ է գտնվում', history: 'Պատմություն', sources: 'Աղբյուրներ', photo: 'Լուսանկար', next: 'Ուրիշ վայրեր', cropped: 'փոքրացված է և կտրված' },
  films: {
    newest: 'Նոր ֆիլմ', more: 'Բոլոր ֆիլմերը', count: '{n} ֆիլմ', close: 'Փակել', subH: 'Նոր ֆիլմը բաց մի՛ թողեք', subP: 'Բաժանորդագրվեք ալիքին, և YouTube-ը կտեղեկացնի, երբ դուրս գա հաջորդ պատմությունը։', 
    title: 'Ֆիլմեր հայոց պատմության մասին | Inside Armenia', desc: 'Inside Armenia YouTube ալիքի ֆիլմերը՝ Անի, Ներսես, Աշոտ Երկաթ, Մաշտոց։',
    h1: 'Վավերագրական ֆիլմեր', lead: 'Հայաստանի և այն երկրների մասին, որոնց պատմությունը միահյուսված է մերին՝ Հռոմ, Բյուզանդիա, Ֆրանսիա։', hint: 'Յուրաքանչյուր քար պատմություն ունի։ Մենք այն պատմում ենք YouTube-ում։', cta: 'Դիտել YouTube-ում', play: 'Դիտել', channel: 'Բաժանորդագրվել YouTube-ում', translated: '', note: 'Տեսանյութը բեռնվում է YouTube-ից միայն այն ժամանակ, երբ սեղմում եք «Դիտել»։', yt: 'Բացել YouTube-ում' },
  game: {
    title: 'Խաղ Հայաստանի մասին | Inside Armenia', desc: 'Բաց աշխարհով համակարգչային խաղ, որի գործողությունը տեղի է ունենում Հայաստանում։ Մշակման փուլում է։',
    status: 'Մշակման փուլում', h1: 'Խաղ, որտեղ աշխարհը Հայաստանն է', lead: 'Բաց աշխարհով խաղ համակարգչի համար։ Այն ստեղծում է Inside Armenia-ն՝ նույն թիմը, որը նկարահանում է մեր պատմական ֆիլմերը։',
    btnOff: 'Ներբեռնումը դեռ հասանելի չէ', btnOn: 'Ներբեռնել խաղը', whyH: 'Որտե՞ղ ենք հիմա',
    why: ['Խաղը դեռ պատրաստ չէ, և ներբեռնելու տարբերակ չկա։ Թողարկման ամսաթիվ չենք ասում, քանի դեռ ինքներս վստահ չենք։', 'Երբ առաջին տարբերակը պատրաստ լինի, ներբեռնման կոճակը կակտիվանա հենց այս էջում։'],
    safeH: 'Զգույշ եղեք կեղծ ֆայլերից', safe: 'Մեր խաղն առայժմ ոչ մի տեղ չի տարածվում։ Եթե որևէ կայք արդեն առաջարկում է ներբեռնել այն, դա մենք չենք։',
    followH: 'Իմացեք առաջինը', follow: 'Խաղի նորությունները կպատմենք մեր YouTube ալիքում։', followBtn: 'Բացել YouTube ալիքը' },
  surname: {
    title: 'Ի՞նչ է նշանակում իմ ազգանունը | Inside Armenia', desc: 'Գտեք ձեր հայկական ազգանվան իմաստն ու ծագումը և ստացեք ոսկե քարտ։',
    h1: 'Իմ ազգանունը', lead: 'Գրեք ձեր ազգանունը և իմացեք, թե որտեղից է այն գալիս։ Հետո պահեք ոսկե քարտը և ուղարկեք հարազատներին։',
    label: 'Ձեր ազգանունը', ph: 'Օրինակ՝ Պետրոսյան', btn: 'Գտնել', hint: 'Կարելի է գրել հայերեն, ռուսերեն կամ անգլերեն։',
    none: '«{q}» ազգանունը դեռ մեր բազայում չկա։', none2: 'Մենք ավելացնում ենք միայն այն ազգանունները, որոնց ծագումը կարող ենք հաստատել աղբյուրով։ Գրեք ձերը YouTube-ի մեկնաբանություններում, և մենք կփնտրենք։', similar: 'Գուցե նկատի ունեք՝', empty: 'Նախ գրեք ազգանունը։',
    listH: 'Արդեն բազայում են', listP: '{n} ազգանուն՝ աղբյուրներով։ Բազան աճում է։', yanH: 'Ի՞նչ է «-յան»-ը', yan: 'Հայկական ազգանունների մեծ մասն ավարտվում է «-յան»-ով։ Այս վերջածանցը ցույց է տալիս պատկանելություն. Պետրոսյանը նշանակում է Պետրոսի տոհմից։ Մնացած մասը սովորաբար նախնու անունն է կամ արհեստը։',
    pageTitle: '{n}. ազգանվան իմաստը և ծագումը | Inside Armenia', pageDesc: '{n} ազգանվան իմաստը՝ {m}։', means: 'Իմաստը', originH: 'Ծագումը', root: 'Արմատը', kind: 'Տեսակը', kinds: { name: 'Նախնու անունից', craft: 'Արհեստից կամ պաշտոնից', people: 'Ծագման վայրից կամ մականունից' },
    disputed: 'Ծագումը վիճելի է', disputedP: 'Գիտնականները մեկ կարծիքի չեն եկել։ Մենք նշում ենք հիմնական վարկածը։', source: 'Աղբյուր', sourceP: 'Վիքիբառարան (անգլերեն), որի հայերեն հոդվածները հենվում են Հրաչյա Աճառյանի և Տիգրան Ավետիսյանի բառարանների վրա։ Ազգանվան ծագումը դեռ ձեր ընտանիքի պատմությունը չէ. նույն ազգանունը կարող են կրել տարբեր տոհմեր։',
    card: 'Ձեր ոսկե քարտը', save: 'Պահել քարտը', share: 'Ուղարկել', copy: 'Պատճենել հղումը', copied: 'Հղումը պատճենված է', another: 'Գտնել ուրիշ ազգանուն', cardAlt: '{n} ազգանվան ոսկե քարտը', cardKicker: 'ԻՄ ԱԶԳԱՆՈՒՆԸ', noscript: 'Որոնման համար միացրեք JavaScript-ը կամ ընտրեք ազգանունը ցանկից։' },
  credits: {
    title: 'Աղբյուրներ և հեղինակներ | Inside Armenia', desc: 'Լուսանկարների հեղինակներն ու լիցենզիաները, տեքստերի աղբյուրները։', h1: 'Աղբյուրներ և հեղինակներ',
    photosH: 'Լուսանկարներ', photosP: 'Լուսանկարները Վիքիպահեստից են։ Մենք փոքրացրել և կտրել ենք դրանք. մշակված տարբերակները տարածվում են նույն լիցենզիաներով։', textsH: 'Տեքստեր', textsP: 'Վայրերի մասին տեքստերը մենք ենք գրել՝ ստուգելով փաստերը յուրաքանչյուր էջի վերջում նշված աղբյուրներով։ Ազգանունների ծագումը Վիքիբառարանից է։',
    mapH: 'Քարտեզ և տառատեսակներ', mapP: 'Քարտեզի ուրվագիծը՝ Natural Earth (հանրային սեփականություն)։ Տառատեսակները՝ Noto և Cinzel (SIL Open Font License)։', errH: 'Սխա՞լ եք գտել', err: 'Գրեք մեզ YouTube-ի մեկնաբանություններում. կստուգենք և կուղղենք։' },
  nf: { title: 'Էջը չի գտնվել', h1: 'Այս էջը չկա', p: 'Գուցե հղումը հնացել է։ Սկսեք գլխավոր էջից։', btn: 'Գլխավոր էջ' },
  foot: 'Հայոց պատմությունը՝ հասկանալի և գեղեցիկ։', follow: 'Հետևեք մեզ'
},
ru: {
  social: { h: 'Мы в соцсетях', p: 'Выберите, где вам удобнее следить за нами.', yt: 'Большие фильмы об истории Армении', ig: 'Короткие истории', tt: 'Короткие видео', ytGo: 'Смотреть фильмы', igGo: 'Подписаться', ttGo: 'Подписаться' },
  nav: { home: 'Главная', sights: 'Места', films: 'Фильмы', game: 'Игра', surname: 'Моя фамилия', credits: 'Источники и авторы' },
  skip: 'Перейти к содержанию', menu: 'Меню', langLabel: 'Язык',
  home: {
    art: 'Царь Ашот Железный и монастырь Севанаванк', artH: 'Изображение на главной странице', artP: 'соединены рисунок Inside Armenia и фотография (цвета изменены). Фото:',
    title: 'Inside Armenia. Армения изнутри', desc: 'Фильмы об истории Армении, достопримечательности, происхождение армянских фамилий и игра об Армении.',
    h1: 'Армения изнутри', lead: 'История, которой мы живём, места, где она осталась в камне, и фамилии, которые мы носим.',
    cta1: 'Смотреть фильмы', cta2: 'Найти мою фамилию',
    filmsH: 'Новые фильмы', filmsP: 'История Армении на армянском языке, на нашем YouTube-канале.', filmsAll: 'Все фильмы',
    sightsH: 'Камень, который помнит', sightsP: 'Храмы, крепости и ущелья из всех областей Армении. Выберите точку на карте или откройте весь список.', sightsAll: 'Все места',
    nameH: 'Что значит ваша фамилия?', nameP: 'Напишите её армянскими, русскими или латинскими буквами.',
    gameH: 'Игра об Армении', gameP: 'Мы делаем игру с открытым миром для компьютера, действие которой происходит в Армении. Она ещё в разработке.', gameCta: 'Об игре' },
  sights: {
    first: 'Впервые в Армении?', firstP: 'Начните с этих маршрутов. Каждый задуман как одна поездка из Еревана, а кнопка открывает весь путь в Google Картах.', openRoute: 'Открыть маршрут', day1: '1 день', day2: '2 дня', walk: 'Пешком', must: 'Обязательно увидеть', search: 'Найти место', searchPh: 'Например, Татев', sort: 'Порядок', sorts: ['Сначала главные', 'Ближе к Еревану', 'По алфавиту', 'Рядом со мной'], km: '{n} км', kmNote: 'Километры посчитаны по прямой от площади Республики в Ереване, дорога длиннее.', kmMe: 'Километры посчитаны по прямой от вас.', geoNo: 'Не удалось узнать, где вы. Разрешите браузеру доступ к геолокации и попробуйте ещё раз.', more: 'Показать ещё {n}', filters: 'Фильтры', tipsH: 'Перед дорогой', tips: [['В церквях', 'Прикройте плечи и колени. Многие монастыри действующие, во время службы ведите себя тихо.'], ['В горах', 'Берите тёплую одежду даже летом: на высоте вечером холодно.'], ['Зимой', 'Перевалы бывают закрыты. Проверьте дорогу накануне.'], ['В дальних местах', 'Скачайте карту в телефон заранее: связь есть не везде.']],
    title: 'Достопримечательности Армении | Inside Armenia', desc: 'Гарни, Гегард, Татев, Хор Вирап, Нораванк и другие места: история, карта и фотографии.',
    h1: 'Достопримечательности Армении', lead: 'Мест в каталоге: {n}, из Еревана и всех десяти областей. Монастыри, крепости, озёра и музеи: выберите своё, прочитайте историю и откройте дорогу.',
    region: 'Область', type: 'Тип', all: 'Все', allRegions: 'Вся Армения', count: 'Показано {a} из {b}', none: 'Такого места не нашли. Измените запрос или область.', reset: 'Показать все', map: 'Карта Армении с достопримечательностями' },
  sight: { nextKm: 'Что посмотреть рядом', route: 'Как добраться', fromYerevan: 'От Еревана', straight: '{n} км по прямой', back: 'Все места', region: 'Область', when: 'Время', type: 'Тип', coords: 'Координаты', unesco: 'Всемирное наследие ЮНЕСКО с {y} года', openMap: 'Открыть на карте', where: 'Где находится', history: 'История', sources: 'Источники', photo: 'Фото', next: 'Другие места', cropped: 'уменьшено и обрезано' },
  films: {
    newest: 'Новый фильм', more: 'Все фильмы', count: 'Фильмов: {n}', close: 'Закрыть', subH: 'Не пропустите новый фильм', subP: 'Подпишитесь на канал, и YouTube сообщит, когда выйдет следующая история.', 
    title: 'Фильмы об истории Армении | Inside Armenia', desc: 'Фильмы YouTube-канала Inside Armenia: Ани, Нарсес, Ашот Железный, Маштоц.',
    h1: 'Документальные фильмы', lead: 'Об Армении и странах, чья история переплелась с нашей: Рим, Византия, Франция. Все фильмы на армянском языке.', hint: 'У каждого камня есть своя история. Мы рассказываем её на YouTube.', cta: 'Смотреть на YouTube', play: 'Смотреть', channel: 'Подписаться на YouTube', translated: 'Перевод названия наш, сам фильм на армянском.', note: 'Видео загружается с YouTube, только когда вы нажимаете «Смотреть».', yt: 'Открыть на YouTube' },
  game: {
    title: 'Игра об Армении | Inside Armenia', desc: 'Компьютерная игра с открытым миром, действие которой происходит в Армении. В разработке.',
    status: 'В разработке', h1: 'Игра, где весь мир — Армения', lead: 'Игра с открытым миром для компьютера. Её делает Inside Armenia, та же команда, что снимает наши исторические фильмы.',
    btnOff: 'Скачать пока нельзя', btnOn: 'Скачать игру', whyH: 'На каком мы этапе',
    why: ['Игра ещё не готова, и версии для скачивания нет. Дату выхода мы не называем, пока сами в ней не уверены.', 'Когда первая версия будет готова, кнопка загрузки заработает прямо на этой странице.'],
    safeH: 'Осторожно с подделками', safe: 'Сейчас нашу игру нигде нельзя скачать. Если какой-то сайт уже предлагает её, это не мы.',
    followH: 'Узнайте первыми', follow: 'Новости об игре расскажем на нашем YouTube-канале.', followBtn: 'Открыть YouTube-канал' },
  surname: {
    title: 'Что значит моя армянская фамилия | Inside Armenia', desc: 'Узнайте значение и происхождение своей армянской фамилии и получите золотую карточку.',
    h1: 'Моя фамилия', lead: 'Напишите свою фамилию и узнайте, откуда она пришла. Потом сохраните золотую карточку и отправьте родным.',
    label: 'Ваша фамилия', ph: 'Например, Петросян', btn: 'Найти', hint: 'Можно писать по-армянски, по-русски или латиницей.',
    none: 'Фамилии «{q}» пока нет в нашей базе.', none2: 'Мы добавляем только те фамилии, происхождение которых можем подтвердить источником. Напишите свою в комментариях на YouTube, и мы поищем.', similar: 'Возможно, вы имели в виду:', empty: 'Сначала напишите фамилию.',
    listH: 'Уже в базе', listP: 'Фамилий с источниками: {n}. База растёт.', yanH: 'Что такое «-ян»', yan: 'Большинство армянских фамилий заканчивается на «-ян». Это окончание показывает принадлежность: Петросян значит «из рода Петроса». Остальная часть чаще всего — имя предка или его ремесло.',
    pageTitle: '{n}: значение и происхождение фамилии | Inside Armenia', pageDesc: 'Значение фамилии {n}: {m}.', means: 'Значение', originH: 'Происхождение', root: 'Корень', kind: 'Тип', kinds: { name: 'От имени предка', craft: 'От ремесла или сана', people: 'От происхождения или прозвища' },
    disputed: 'Происхождение спорно', disputedP: 'Учёные не пришли к единому мнению. Мы приводим основную версию.', source: 'Источник', sourceP: 'Английский Викисловарь, армянские статьи которого опираются на словари Рачия Ачаряна и Тиграна Аветисяна. Происхождение фамилии ещё не история вашей семьи: одну фамилию могут носить разные роды.',
    card: 'Ваша золотая карточка', save: 'Сохранить карточку', share: 'Отправить', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована', another: 'Найти другую фамилию', cardAlt: 'Золотая карточка фамилии {n}', cardKicker: 'МОЯ ФАМИЛИЯ', noscript: 'Для поиска включите JavaScript или выберите фамилию из списка.' },
  credits: {
    title: 'Источники и авторы | Inside Armenia', desc: 'Авторы и лицензии фотографий, источники текстов.', h1: 'Источники и авторы',
    photosH: 'Фотографии', photosP: 'Фотографии взяты с Викисклада. Мы уменьшили и обрезали их; изменённые версии распространяются под теми же лицензиями.', textsH: 'Тексты', textsP: 'Тексты о местах написали мы, проверяя факты по источникам, которые указаны внизу каждой страницы. Происхождение фамилий взято из Викисловаря.',
    mapH: 'Карта и шрифты', mapP: 'Контур карты: Natural Earth (общественное достояние). Шрифты: Noto и Cinzel (SIL Open Font License).', errH: 'Нашли ошибку?', err: 'Напишите нам в комментариях на YouTube: проверим и исправим.' },
  nf: { title: 'Страница не найдена', h1: 'Такой страницы нет', p: 'Возможно, ссылка устарела. Начните с главной.', btn: 'На главную' },
  foot: 'История Армении понятно и красиво.', follow: 'Мы в сетях'
},
en: {
  social: { h: 'Follow Inside Armenia', p: 'Pick the place that suits you best.', yt: 'Long films on Armenian history', ig: 'Short stories', tt: 'Short videos', ytGo: 'Watch the films', igGo: 'Follow', ttGo: 'Follow' },
  nav: { home: 'Home', sights: 'Places', films: 'Films', game: 'Game', surname: 'My surname', credits: 'Sources and credits' },
  skip: 'Skip to content', menu: 'Menu', langLabel: 'Language',
  home: {
    art: 'King Ashot the Iron and Sevanavank Monastery', artH: 'Home page picture', artP: 'an Inside Armenia illustration combined with a photo (colours changed). Photo:',
    title: 'Inside Armenia. Armenia from the inside', desc: 'Films on Armenian history, places to see, the origins of Armenian surnames, and a game set in Armenia.',
    h1: 'Armenia from the inside', lead: 'The history we live by, the places that still hold it in stone, and the surnames we carry.',
    cta1: 'Watch the films', cta2: 'Find my surname',
    filmsH: 'New films', filmsP: 'Armenian history, told in Armenian on our YouTube channel.', filmsAll: 'All films',
    sightsH: 'Stone that remembers', sightsP: 'Temples, fortresses and gorges from every province of Armenia. Pick a point on the map or open the full list.', sightsAll: 'All places',
    nameH: 'What does your surname mean?', nameP: 'Type it in Armenian, Russian or Latin letters.',
    gameH: 'A game set in Armenia', gameP: 'We are making an open-world PC game that takes place in Armenia. It is still in development.', gameCta: 'About the game' },
  sights: {
    first: 'First time in Armenia?', firstP: 'Start with these routes. Each is planned as one trip from Yerevan, and the button opens the whole way in Google Maps.', openRoute: 'Open the route', day1: '1 day', day2: '2 days', walk: 'On foot', must: 'Must see', search: 'Find a place', searchPh: 'For example, Tatev', sort: 'Order', sorts: ['Highlights first', 'Closest to Yerevan', 'Alphabetical', 'Near me'], km: '{n} km', kmNote: 'Distances are in a straight line from Republic Square in Yerevan; the road is longer.', kmMe: 'Distances are in a straight line from you.', geoNo: 'We couldn’t find your location. Allow location access in the browser and try again.', more: 'Show {n} more', filters: 'Filters', tipsH: 'Before you set off', tips: [['In churches', 'Cover your shoulders and knees. Many monasteries are active, so keep quiet during services.'], ['In the mountains', 'Bring warm clothes even in summer: evenings are cold at altitude.'], ['In winter', 'Mountain passes can be closed. Check the road the day before.'], ['In remote places', 'Download the map to your phone beforehand: there is not always a signal.']],
    title: 'Places to see in Armenia | Inside Armenia', desc: 'Garni, Geghard, Tatev, Khor Virap, Noravank and more: history, map and photographs.',
    h1: 'Places to see in Armenia', lead: '{n} places from Yerevan and all ten provinces: monasteries, fortresses, lakes and museums. Pick yours, read its story and open the way there.',
    region: 'Province', type: 'Type', all: 'All', allRegions: 'All Armenia', count: 'Showing {a} of {b}', none: 'No place matches. Try another word or province.', reset: 'Show all', map: 'Map of Armenia with places to see' },
  sight: { nextKm: 'What to see nearby', route: 'Get directions', fromYerevan: 'From Yerevan', straight: '{n} km in a straight line', back: 'All places', region: 'Province', when: 'Date', type: 'Type', coords: 'Coordinates', unesco: 'UNESCO World Heritage Site since {y}', openMap: 'Open in maps', where: 'Where it is', history: 'History', sources: 'Sources', photo: 'Photo', next: 'More places', cropped: 'resized and cropped' },
  films: {
    newest: 'New film', more: 'All films', count: '{n} films', close: 'Close', subH: 'Don’t miss the next film', subP: 'Subscribe, and YouTube will tell you when the next story is out.', 
    title: 'Films on Armenian history | Inside Armenia', desc: 'Films from the Inside Armenia YouTube channel: Ani, Narses, Ashot the Iron, Mashtots.',
    h1: 'Documentary films', lead: 'About Armenia and the countries whose history is woven into ours: Rome, Byzantium, France. All the films are in Armenian.', hint: 'Every stone has a story. We tell it on YouTube.', cta: 'Watch on YouTube', play: 'Watch', channel: 'Subscribe on YouTube', translated: 'Titles are our translation; the films are in Armenian.', note: 'Video loads from YouTube only when you press Watch.', yt: 'Open on YouTube' },
  game: {
    title: 'A game set in Armenia | Inside Armenia', desc: 'An open-world PC game that takes place in Armenia. In development.',
    status: 'In development', h1: 'A game whose world is Armenia', lead: 'An open-world game for PC, made by Inside Armenia, the same team behind our history films.',
    btnOff: 'Not available to download yet', btnOn: 'Download the game', whyH: 'Where we are now',
    why: ['The game isn’t finished and there is no version to download. We won’t name a release date until we are sure of it ourselves.', 'When the first version is ready, the download button will start working right here on this page.'],
    safeH: 'Beware of fakes', safe: 'Our game isn’t available anywhere at the moment. If a site already offers it for download, that isn’t us.',
    followH: 'Be the first to know', follow: 'We’ll share news about the game on our YouTube channel.', followBtn: 'Open the YouTube channel' },
  surname: {
    title: 'What does my Armenian surname mean? | Inside Armenia', desc: 'Find the meaning and origin of your Armenian surname and get a gold card to share.',
    h1: 'My surname', lead: 'Type your surname and find out where it comes from. Then save the gold card and send it to your family.',
    label: 'Your surname', ph: 'For example, Petrosyan', btn: 'Find', hint: 'Armenian, Russian and Latin letters all work.',
    none: '“{q}” isn’t in our base yet.', none2: 'We only add surnames whose origin we can back up with a source. Leave yours in the comments on YouTube and we’ll look into it.', similar: 'Did you mean:', empty: 'Type a surname first.',
    listH: 'Already in the base', listP: '{n} surnames, each with a source. The base is growing.', yanH: 'What does “-yan” mean?', yan: 'Most Armenian surnames end in “-yan” or “-ian”. The ending shows belonging: Petrosyan means “of the family of Petros”. The rest is usually an ancestor’s name or trade.',
    pageTitle: '{n}: meaning and origin of the surname | Inside Armenia', pageDesc: 'Meaning of the surname {n}: {m}.', means: 'Meaning', originH: 'Origin', root: 'Root', kind: 'Type', kinds: { name: 'From an ancestor’s name', craft: 'From a trade or office', people: 'From origin or a nickname' },
    disputed: 'Origin disputed', disputedP: 'Scholars have not reached agreement. We give the main theory.', source: 'Source', sourceP: 'English Wiktionary, whose Armenian entries draw on the dictionaries of Hrachya Acharyan and Tigran Avetisyan. The origin of a surname is not yet your family’s history: unrelated families can share the same one.',
    card: 'Your gold card', save: 'Save the card', share: 'Share', copy: 'Copy link', copied: 'Link copied', another: 'Find another surname', cardAlt: 'Gold card for the surname {n}', cardKicker: 'MY SURNAME', noscript: 'Turn on JavaScript to search, or pick a surname from the list.' },
  credits: {
    title: 'Sources and credits | Inside Armenia', desc: 'Photo authors and licences, and the sources of our texts.', h1: 'Sources and credits',
    photosH: 'Photographs', photosP: 'The photographs come from Wikimedia Commons. We resized and cropped them; the modified versions are shared under the same licences.', textsH: 'Texts', textsP: 'We wrote the texts about places ourselves and checked the facts against the sources listed at the foot of each page. Surname origins come from Wiktionary.',
    mapH: 'Map and fonts', mapP: 'Map outline: Natural Earth (public domain). Fonts: Noto and Cinzel (SIL Open Font License).', errH: 'Found a mistake?', err: 'Tell us in the comments on YouTube. We’ll check it and fix it.' },
  nf: { title: 'Page not found', h1: 'There is no such page', p: 'The link may be out of date. Start from the home page.', btn: 'Home page' },
  foot: 'Armenian history, clear and beautiful.', follow: 'Follow us'
}
};
