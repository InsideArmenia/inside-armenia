// One entry per sight. To add one: copy a block, put a photo into assets/img/sights/<slug>.webp
// (plus <slug>-s.webp) and its credit into photos.json, then run `node build.mjs`.
// wiki: article titles used as sources; more: extra sources.
export const sights = [
{
  slug: 'garni', region: 'kotayk', types: ['ancient'], lat: 40.1124, lon: 44.7303,
  wiki: { en: 'Garni Temple', hy: 'Գառնու հեթանոսական տաճար', ru: 'Гарни (храм)' },
  name: { hy: 'Գառնիի տաճար', ru: 'Храм Гарни', en: 'Garni Temple' },
  when: { hy: 'I–II դարեր', ru: 'I–II века', en: '1st–2nd century' },
  lead: {
    hy: 'Հայաստանի միակ կանգուն հունահռոմեական սյունազարդ կառույցը՝ Ազատ գետի կիրճի եզրին։',
    ru: 'Единственное в Армении стоящее здание с греко-римской колоннадой, на краю ущелья реки Азат.',
    en: 'Armenia’s only standing Greco-Roman colonnaded building, on the edge of the Azat river gorge.' },
  body: {
    hy: ['Տաճարը սովորաբար կապում են Տրդատ Ա թագավորի անվան հետ և թվագրում մ.թ. 77 թվականով։ 66 թվականին Հռոմում Ներոն կայսրը թագադրել էր Տրդատին, և այդ հաշտությունից հետո Հայաստանում մեծ շինարարություն սկսվեց։ Ենթադրվում է, որ տաճարը նվիրված էր արևի աստված Միհրին։',
         'Գիտնականները դեռ վիճում են. ըստ մեկ այլ վարկածի՝ սա II դարի դամբարան է։ 1679 թվականի երկրաշարժը կործանեց շենքը, սակայն քարերի մեծ մասը մնաց տեղում, և 1969–1975 թվականներին տաճարը նորից հավաքեցին։'],
    ru: ['Храм обычно связывают с царём Трдатом I и датируют 77 годом н. э. В 66 году император Нерон короновал Трдата в Риме, и после этого мира в Армении началось большое строительство. Считается, что храм был посвящён богу солнца Михру.',
         'Учёные спорят до сих пор: по другой версии, это гробница II века. Землетрясение 1679 года обрушило здание, но большая часть камней осталась на месте, и в 1969–1975 годах храм собрали заново.'],
    en: ['The temple is usually linked to King Tiridates I and dated to 77 AD. In 66 AD Emperor Nero crowned Tiridates in Rome, and the peace that followed brought a wave of building to Armenia. It is thought to have been dedicated to Mihr, god of the sun.',
         'Scholars still argue: another theory sees a 2nd-century tomb. An earthquake in 1679 brought the building down, but most of its stones stayed on the spot, and in 1969–1975 it was put back together.'] }
},
{
  slug: 'geghard', region: 'kotayk', types: ['church'], unesco: 2000, lat: 40.1404, lon: 44.8185,
  wiki: { en: 'Geghard', hy: 'Գեղարդի վանք', ru: 'Гегард' },
  name: { hy: 'Գեղարդավանք', ru: 'Монастырь Гегард', en: 'Geghard Monastery' },
  when: { hy: 'IV դար, գլխավոր եկեղեցին՝ 1215', ru: 'IV век, главная церковь 1215', en: '4th century, main church 1215' },
  lead: {
    hy: 'Վանք, որի եկեղեցիների մի մասը փորված է ուղիղ ժայռի մեջ։',
    ru: 'Монастырь, часть церквей которого вырублена прямо в скале.',
    en: 'A monastery with churches carved straight into the rock.' },
  body: {
    hy: ['Ըստ ավանդության՝ վանքը IV դարում հիմնել է Գրիգոր Լուսավորիչը՝ քարանձավում բխող սուրբ աղբյուրի մոտ։ Այդ պատճառով այն սկզբում կոչվում էր Այրիվանք։ Այսօրվա անունը հիշեցնում է այն գեղարդը, որով, ըստ ավանդության, խոցել են խաչված Քրիստոսին. մասունքը դարերով պահվել է այստեղ, իսկ այժմ Էջմիածնում է։',
         'Գլխավոր եկեղեցին կառուցվել է 1215 թվականին Զաքարե և Իվանե Զաքարյանների օրոք։ XIII դարում Պռոշյան իշխանները ժայռի մեջ փորել տվեցին երկրորդ եկեղեցին և իրենց տոհմական դամբարանը։'],
    ru: ['По преданию, монастырь основал в IV веке Григорий Просветитель у священного источника в пещере, поэтому сначала он назывался Айриванк, «пещерный монастырь». Нынешнее имя напоминает о копье, которым, по преданию, пронзили распятого Христа: реликвия веками хранилась здесь, а теперь находится в Эчмиадзине.',
         'Главную церковь построили в 1215 году при братьях Закарэ и Иванэ Закарянах. В XIII веке князья Прошяны велели высечь в скале вторую церковь и свою родовую усыпальницу.'],
    en: ['Tradition says Gregory the Illuminator founded the monastery in the 4th century by a sacred spring in a cave, so it was first called Ayrivank, “the monastery of the cave”. Today’s name recalls the spear said to have pierced Christ on the cross. The relic was kept here for centuries and is now in Etchmiadzin.',
         'The main church was built in 1215 under the brothers Zakare and Ivane Zakarian. Later in the 13th century the Proshian princes had a second church and their family tomb cut into the cliff.'] }
},
{
  slug: 'khor-virap', region: 'ararat', types: ['church'], lat: 39.8783, lon: 44.5761,
  wiki: { en: 'Khor Virap', hy: 'Խոր Վիրապ', ru: 'Хор Вирап' },
  name: { hy: 'Խոր Վիրապ', ru: 'Хор Вирап', en: 'Khor Virap' },
  when: { hy: '642, այժմյան եկեղեցին՝ 1662', ru: '642, нынешняя церковь 1662', en: '642, present church 1662' },
  lead: {
    hy: 'Արարատին նայող վանք՝ այն վիրապի վրա, որտեղից սկսվեց քրիստոնյա Հայաստանը։',
    ru: 'Монастырь с видом на Арарат над темницей, с которой началась христианская Армения.',
    en: 'A monastery facing Ararat, above the pit where Christian Armenia began.' },
  body: {
    hy: ['Այստեղ էր հին մայրաքաղաք Արտաշատը, իսկ բլրի տակ՝ արքունի բանտը։ Ըստ ավանդության՝ Տրդատ Գ թագավորը Գրիգոր Լուսավորչին 13 տարի պահել է այս վիրապում։ Հետո Գրիգորը բուժեց թագավորին, և Հայաստանը քրիստոնեությունը դարձրեց պետական կրոն. ավանդական տարեթիվը 301-ն է։',
         'Առաջին մատուռը 642 թվականին կառուցել է Ներսես Գ Շինարար կաթողիկոսը։ Այժմյան Սուրբ Աստվածածին եկեղեցին 1662 թվականից է։ Այցելուները նեղ սանդուղքով կարող են իջնել հենց վիրապը։'],
    ru: ['Здесь стояла древняя столица Арташат, а под холмом была царская тюрьма. По преданию, царь Трдат III держал Григория Просветителя в этой яме 13 лет. Затем Григорий исцелил царя, и Армения приняла христианство как государственную религию; традиционная дата этого события 301 год.',
         'Первую часовню в 642 году построил католикос Нерсес III Строитель. Нынешняя церковь Сурб Аствацацин стоит с 1662 года. По узкой лестнице можно спуститься в саму темницу.'],
    en: ['The ancient capital Artashat stood here, and under the hill was the royal prison. Tradition says King Tiridates III kept Gregory the Illuminator in this pit for 13 years. Gregory then healed the king, and Armenia made Christianity its state religion; the traditional date is 301.',
         'Catholicos Nerses III the Builder raised the first chapel in 642. The present church of the Holy Mother of God dates from 1662. A narrow ladder leads visitors down into the pit itself.'] }
},
{
  slug: 'tatev', region: 'syunik', types: ['church'], lat: 39.3794, lon: 46.2500,
  wiki: { en: 'Tatev Monastery', hy: 'Տաթևի վանք', ru: 'Татев (монастырь)' },
  more: [['Wings of Tatev', 'https://tatever.am/en/wings-of-tatev-aerial-roadway']],
  name: { hy: 'Տաթևի վանք', ru: 'Татевский монастырь', en: 'Tatev Monastery' },
  when: { hy: 'IX դար, գլխավոր եկեղեցին՝ 895–906', ru: 'IX век, главная церковь 895–906', en: '9th century, main church 895–906' },
  lead: {
    hy: 'Որոտանի կիրճի եզրին կանգնած վանք, որտեղ միջնադարում համալսարան էր գործում։',
    ru: 'Монастырь на краю ущелья Воротана, где в Средние века работал университет.',
    en: 'A monastery on the brink of the Vorotan gorge that once housed a medieval university.' },
  body: {
    hy: ['IX դարում Տաթևը դարձավ Սյունիքի եպիսկոպոսների աթոռը։ Պողոս-Պետրոս եկեղեցին կառուցվել է 895–906 թվականներին։ Բակում կանգնած է Գավազանը՝ մոտ ութ մետրանոց սյուն, որը կարող է օրորվել և չընկնել։',
         'XIV–XV դարերում այստեղ էր Տաթևի համալսարանը՝ միջնադարյան Հայաստանի գիտության գլխավոր կենտրոններից մեկը։ 2010 թվականից վանք կարելի է հասնել «Տաթևի թևեր» ճոպանուղով. այն 5752 մետր է և գրանցված է Գինեսի ռեկորդների գրքում։'],
    ru: ['В IX веке Татев стал кафедрой епископов Сюника. Церковь Святых Павла и Петра построена в 895–906 годах. Во дворе стоит Гавазан, столп высотой около восьми метров, который может качаться и не падает.',
         'В XIV–XV веках здесь действовал Татевский университет, один из главных центров науки средневековой Армении. С 2010 года к монастырю ведёт канатная дорога «Крылья Татева»: её длина 5752 метра, и она внесена в Книгу рекордов Гиннесса.'],
    en: ['In the 9th century Tatev became the seat of the bishops of Syunik. The church of Saints Paul and Peter was built in 895–906. In the courtyard stands the Gavazan, a column about eight metres tall that can sway without falling.',
         'In the 14th and 15th centuries this was the home of the University of Tatev, one of medieval Armenia’s main centres of learning. Since 2010 the Wings of Tatev cableway has led to the monastery: it is 5,752 metres long and listed in the Guinness World Records.'] }
},
{
  slug: 'noravank', region: 'vayots-dzor', types: ['church', 'nature'], lat: 39.6841, lon: 45.2329,
  wiki: { en: 'Noravank', hy: 'Նորավանք', ru: 'Нораванк' },
  name: { hy: 'Նորավանք', ru: 'Нораванк', en: 'Noravank' },
  when: { hy: '1105, Բուրթելաշեն՝ 1339', ru: '1105, Буртелашен 1339', en: '1105, Burtelashen 1339' },
  lead: {
    hy: 'Կարմիր ժայռերի մեջ թաքնված վանք և Մոմիկի վերջին գլուխգործոցը։',
    ru: 'Монастырь среди красных скал и последний шедевр мастера Момика.',
    en: 'A monastery hidden among red cliffs, with the last masterpiece of the sculptor Momik.' },
  body: {
    hy: ['Նորավանքը 1105 թվականին հիմնել է Հովհաննես եպիսկոպոսը։ XIII–XIV դարերում այն Սյունիքի եպիսկոպոսների նստավայրն էր և Օրբելյան իշխանների տոհմական դամբարանը։',
         'Ամենահայտնի շենքը երկհարկանի Սուրբ Աստվածածինն է, որը կոչվում է նաև Բուրթելաշեն։ Այն ավարտվել է 1339 թվականին և ճարտարապետ, քանդակագործ ու մանրանկարիչ Մոմիկի վերջին գործն է։ Երկրորդ հարկ տանում են պատից դուրս եկող նեղ քարե աստիճանները։'],
    ru: ['Нораванк основал в 1105 году епископ Ованес. В XIII–XIV веках здесь была резиденция епископов Сюника и усыпальница князей Орбелянов.',
         'Самое известное здание — двухэтажная церковь Сурб Аствацацин, или Буртелашен. Её закончили в 1339 году, и это последняя работа архитектора, скульптора и миниатюриста Момика. На второй этаж ведут узкие каменные ступени, выступающие прямо из стены.'],
    en: ['Bishop Hovhannes founded Noravank in 1105. In the 13th and 14th centuries it was the residence of the bishops of Syunik and the burial place of the Orbelian princes.',
         'Its most famous building is the two-storey church of the Holy Mother of God, also called Burtelashen. Completed in 1339, it was the last work of Momik, an architect, sculptor and miniature painter. Narrow stone steps jutting out of the wall lead to the upper floor.'] }
},
{
  slug: 'sevanavank', region: 'gegharkunik', types: ['church', 'nature'], lat: 40.5639, lon: 45.0108,
  wiki: { en: 'Sevanavank', hy: 'Սևանավանք', ru: 'Севанаванк' },
  name: { hy: 'Սևանավանք', ru: 'Севанаванк', en: 'Sevanavank' },
  when: { hy: '874', ru: '874', en: '874' },
  lead: {
    hy: 'Վանք, որի կղզին թերակղզի դարձավ, երբ Սևանի ջրերը նահանջեցին։',
    ru: 'Монастырь, чей остров стал полуостровом, когда воды Севана отступили.',
    en: 'A monastery whose island became a peninsula when the waters of Sevan drew back.' },
  body: {
    hy: ['Եկեղեցիներից մեկի արձանագրության համաձայն՝ վանքը 874 թվականին հիմնել է Մարիամ իշխանուհին՝ ապագա թագավոր Աշոտ Ա Բագրատունու դուստրը։ Այդ ժամանակ Հայաստանը դեռ պայքարում էր արաբական տիրապետությունից ազատվելու համար։',
         'Սկզբում վանքը կանգնած էր փոքրիկ կղզու վրա։ XX դարում լճի ջուրն արհեստականորեն բաց թողեցին, մակարդակն իջավ մոտ 20 մետրով, և կղզին միացավ ափին։ Պահպանվել են Սուրբ Առաքելոց և Սուրբ Աստվածածին եկեղեցիները։'],
    ru: ['Согласно надписи в одной из церквей, монастырь основала в 874 году княгиня Мариам, дочь будущего царя Ашота I Багратуни. Армения тогда ещё боролась за освобождение от арабской власти.',
         'Сначала монастырь стоял на маленьком острове. В XX веке воду из озера искусственно спускали, уровень упал примерно на 20 метров, и остров соединился с берегом. Сохранились церкви Сурб Аракелоц и Сурб Аствацацин.'],
    en: ['An inscription in one of the churches says the monastery was founded in 874 by Princess Mariam, daughter of the future king Ashot I Bagratuni. Armenia was then still struggling to free itself from Arab rule.',
         'The monastery first stood on a small island. In the 20th century the lake was artificially drained, its level fell by about 20 metres, and the island joined the shore. The churches of the Holy Apostles and the Holy Mother of God survive.'] }
},
{
  slug: 'haghpat', region: 'lori', types: ['church'], unesco: 1996, lat: 41.0939, lon: 44.7119,
  wiki: { en: 'Haghpat Monastery', hy: 'Հաղպատի վանական համալիր', ru: 'Ахпат (монастырь)' },
  name: { hy: 'Հաղպատավանք', ru: 'Монастырь Ахпат', en: 'Haghpat Monastery' },
  when: { hy: 'X–XIII դարեր', ru: 'X–XIII века', en: '10th–13th century' },
  lead: {
    hy: 'Դեբեդի կիրճի վերևում կանգնած վանքային քաղաք՝ գրատնով, զանգակատնով և հայտնի խաչքարով։',
    ru: 'Монастырский город над ущельем Дебеда: книгохранилище, колокольня и знаменитый хачкар.',
    en: 'A monastic town above the Debed gorge, with a library, a bell tower and a famous khachkar.' },
  body: {
    hy: ['Վանքը X դարում հիմնել է Խոսրովանույշ թագուհին՝ Աշոտ Գ Ողորմած թագավորի կինը։ Գլխավոր եկեղեցին՝ Սուրբ Նշանը, ավարտվել է 991 թվականին։ 1245 թվականին կառուցել են առանձին կանգնած եռահարկ զանգակատունը։',
         'Հաղպատի ամենահայտնի խաչքարը Ամենափրկիչն է՝ 1273 թվականից։ Վանքը վերապրել է հարձակումներ ու երկրաշարժեր և պահպանվել է գրեթե առանց մեծ փոփոխությունների։'],
    ru: ['Монастырь основала в X веке царица Хосровануйш, жена царя Ашота III Милостивого. Главную церковь, Сурб Ншан, закончили в 991 году. В 1245 году построили отдельно стоящую трёхэтажную колокольню.',
         'Самый известный хачкар Ахпата — «Аменапркич» («Всеспаситель») 1273 года. Монастырь пережил нападения и землетрясения и сохранился почти без больших перестроек.'],
    en: ['Queen Khosrovanuysh, wife of King Ashot III the Merciful, founded the monastery in the 10th century. Its main church, Surb Nshan, was completed in 991. A free-standing three-storey bell tower followed in 1245.',
         'Haghpat’s best-known khachkar is the Amenaprkich, “All-Saviour”, of 1273. The monastery survived attacks and earthquakes and still stands without major alterations.'] }
},
{
  slug: 'haghartsin', region: 'tavush', types: ['church', 'nature'], lat: 40.7685, lon: 44.8909,
  wiki: { en: 'Haghartsin Monastery', hy: 'Հաղարծնի վանք', ru: 'Агарцин (монастырь)' },
  name: { hy: 'Հաղարծին', ru: 'Агарцин', en: 'Haghartsin' },
  when: { hy: 'X–XIII դարեր', ru: 'X–XIII века', en: '10th–13th century' },
  lead: {
    hy: 'Դիլիջանի անտառների մեջ պահված վանք՝ երեք եկեղեցիներով։',
    ru: 'Монастырь с тремя церквями, спрятанный в лесах Дилижана.',
    en: 'A monastery of three churches, tucked away in the forests of Dilijan.' },
  body: {
    hy: ['Հիմնադրման ստույգ տարեթիվը հայտնի չէ. ենթադրվում է, որ վանքը գոյություն ունի X դարից։ XI դարում սելջուկները գրեթե ամբողջությամբ ավերեցին այն, իսկ 1184 թվականից Զաքարե և Իվանե Զաքարյանները վերականգնեցին։',
         'Վանահայրերից մեկը հայտնի երաժիշտ Խաչատուր Տարոնացին էր։ Ամենամեծ եկեղեցին Սուրբ Աստվածածինն է (1281)՝ տասնվեց նիստանի գմբեթով։ Արևելյան ճակատին երկու վանական ձեռքով ցույց են տալիս եկեղեցու մանրակերտը։'],
    ru: ['Точный год основания неизвестен; считается, что монастырь существует с X века. В XI веке его почти полностью разрушили сельджуки, а с 1184 года восстановили князья Закарэ и Иванэ Закаряны.',
         'Одним из настоятелей был знаменитый музыкант Хачатур Таронаци. Самая большая церковь — Сурб Аствацацин (1281) с шестнадцатигранным куполом. На её восточном фасаде два монаха указывают на модель храма.'],
    en: ['The exact founding date is unknown; the monastery is thought to go back to the 10th century. The Seljuks destroyed almost all of it in the 11th century, and from 1184 the princes Zakare and Ivane Zakarian rebuilt it.',
         'One of its abbots was the renowned musician Khachatur of Taron. The largest church is that of the Holy Mother of God (1281), with a sixteen-sided dome. On its eastern wall two monks point to a model of the church.'] }
},
{
  slug: 'etchmiadzin', region: 'armavir', types: ['church'], unesco: 2000, lat: 40.1619, lon: 44.2910,
  wiki: { en: 'Etchmiadzin Cathedral', hy: 'Էջմիածնի Մայր Տաճար', ru: 'Эчмиадзинский кафедральный собор' },
  name: { hy: 'Էջմիածնի Մայր տաճար', ru: 'Эчмиадзинский собор', en: 'Etchmiadzin Cathedral' },
  when: { hy: 'IV դար, այժմյան հիմքը՝ 483–484', ru: 'IV век, нынешняя основа 483–484', en: '4th century, present core 483–484' },
  lead: {
    hy: 'Հայ Առաքելական եկեղեցու սիրտը, որը հաճախ համարում են աշխարհի հնագույն մայր տաճարը։',
    ru: 'Сердце Армянской апостольской церкви; его часто называют древнейшим кафедральным собором мира.',
    en: 'The heart of the Armenian Apostolic Church, often regarded as the oldest cathedral in the world.' },
  body: {
    hy: ['Ըստ ավանդության՝ տաճարը 301–303 թվականներին կառուցել է Գրիգոր Լուսավորիչը՝ հեթանոսական մեհյանի տեղում։ Պարսկական արշավանքից տուժած շենքը 483–484 թվականներին վերակառուցեց Վահան Մամիկոնյանը. այդ կառույցն էլ այժմյան տաճարի հիմքն է։',
         '1441 թվականին կաթողիկոսական աթոռը վերադարձավ Էջմիածին և մինչև այսօր այստեղ է։ Վերջին մեծ վերականգնումը սկսվեց 2012-ին, և 2024 թվականի սեպտեմբերի 29-ին տաճարը նորից բացեց դռները։'],
    ru: ['По преданию, собор построил в 301–303 годах Григорий Просветитель на месте языческого храма. После персидского нашествия здание в 483–484 годах перестроил Ваан Мамиконян, и эта постройка стала основой нынешнего собора.',
         'В 1441 году престол католикоса вернулся в Эчмиадзин и находится здесь до сих пор. Последняя большая реставрация началась в 2012 году, и 29 сентября 2024 года собор снова открыл двери.'],
    en: ['Tradition says Gregory the Illuminator built the cathedral in 301–303 on the site of a pagan temple. After a Persian invasion Vahan Mamikonian rebuilt it in 483–484, and that structure is the core of today’s building.',
         'In 1441 the seat of the Catholicos returned to Etchmiadzin and has stayed here ever since. The latest major restoration began in 2012, and the cathedral reopened on 29 September 2024.'] }
},
{
  slug: 'zvartnots', region: 'armavir', types: ['church', 'ancient'], unesco: 2000, lat: 40.1597, lon: 44.3366,
  wiki: { en: 'Zvartnots Cathedral', hy: 'Զվարթնոցի տաճար', ru: 'Звартноц' },
  name: { hy: 'Զվարթնոց', ru: 'Звартноц', en: 'Zvartnots' },
  when: { hy: '643–652', ru: '643–652', en: '643–652' },
  lead: {
    hy: 'VII դարի կլոր տաճարի ավերակներ. միջնադարյան Հայաստանում այն իր նմանը չուներ։',
    ru: 'Руины круглого храма VII века, который не имел равных в средневековой Армении.',
    en: 'Ruins of a round 7th-century cathedral that had no equal in medieval Armenia.' },
  body: {
    hy: ['Շինարարությունը սկսեց Ներսես Գ Շինարար կաթողիկոսը 643 թվականին։ Պատմիչ Մովսես Կաղանկատվացու վկայությամբ՝ տաճարն օծվել է 652-ին։ Արտաքուստ կլոր այս կառույցը եզակի էր միջնադարյան Հայաստանում։',
         'Տաճարը կանգուն մնաց մոտ 320 տարի և փլվեց X դարում. պատճառը, ամենայն հավանականությամբ, երկրաշարժն էր, թեև կան նաև այլ վարկածներ։ Ավերակները բացվեցին 1901–1907 թվականների պեղումներով։ Անիում Տրդատ ճարտարապետը կառուցել էր Զվարթնոցի նմանակը։'],
    ru: ['Строительство начал католикос Нерсес III Строитель в 643 году. По словам историка Мовсеса Каганкатваци, храм освятили в 652-м. Круглое снаружи здание было единственным в своём роде в средневековой Армении.',
         'Храм простоял около 320 лет и рухнул в X веке: вероятнее всего, из-за землетрясения, хотя есть и другие версии. Руины открыли раскопки 1901–1907 годов. В Ани зодчий Трдат построил храм по образцу Звартноца.'],
    en: ['Catholicos Nerses III the Builder began the cathedral in 643. According to the historian Movses Kaghankatvatsi it was consecrated in 652. Round on the outside, it was unique in medieval Armenia.',
         'It stood for about 320 years and collapsed in the 10th century, most probably in an earthquake, though there are other theories. Excavations in 1901–1907 uncovered the ruins. In Ani the architect Trdat built a church modelled on Zvartnots.'] }
},
{
  slug: 'amberd', region: 'aragatsotn', types: ['fortress'], lat: 40.3886, lon: 44.2264,
  wiki: { en: 'Amberd', hy: 'Ամբերդ (ամրոց)', ru: 'Амберд' },
  name: { hy: 'Ամբերդ', ru: 'Амберд', en: 'Amberd' },
  when: { hy: 'VII դար, եկեղեցին՝ 1026', ru: 'VII век, церковь 1026', en: '7th century, church 1026' },
  lead: {
    hy: 'Ամրոց Արագածի լանջին՝ երկու կիրճերի միջև։',
    ru: 'Крепость на склоне Арагаца, между двумя ущельями.',
    en: 'A fortress on the slope of Aragats, between two gorges.' },
  body: {
    hy: ['Ամրոցն ու պարիսպների մի մասը VII դարում կառուցել են Կամսարականները։ Չորս դար անց այն անցավ Պահլավունիներին. Վահրամ Պահլավունի իշխանն ամրացրեց պարիսպները և 1026 թվականին կառուցեց Սուրբ Աստվածածին եկեղեցին։',
         'Ամբերդն ուներ բաղնիք և կավե խողովակներով ջրատար, իսկ դա հազվադեպ էր լեռնային ամրոցի համար։ 1236 թվականին մոնղոլները գրավեցին և ավերեցին այն։ 2024-ին «Եվրոպա Նոստրան» Ամբերդը ներառեց Եվրոպայի յոթ ամենավտանգված հուշարձանների ցանկում։'],
    ru: ['Замок и часть стен построил в VII веке род Камсараканов. Четыре столетия спустя крепость перешла к Пахлавуни: князь Ваграм Пахлавуни укрепил стены и в 1026 году построил церковь Сурб Аствацацин.',
         'В Амберде были баня и водопровод из глиняных труб — редкость для горной крепости. В 1236 году её захватили и разрушили монголы. В 2024 году Europa Nostra включила Амберд в список семи памятников Европы, которым грозит наибольшая опасность.'],
    en: ['The Kamsarakan family built the castle and part of the walls in the 7th century. Four centuries later it passed to the Pahlavunis: Prince Vahram Pahlavuni strengthened the walls and built the church of the Holy Mother of God in 1026.',
         'Amberd had a bath house and a water supply of clay pipes, unusual for a mountain fortress. The Mongols captured and destroyed it in 1236. In 2024 Europa Nostra named it one of Europe’s seven most endangered heritage sites.'] }
},
{
  slug: 'marmashen', region: 'shirak', types: ['church'], lat: 40.8427, lon: 43.7558,
  wiki: { en: 'Marmashen Monastery', hy: 'Մարմաշենի վանք', ru: 'Мармашен' },
  name: { hy: 'Մարմաշեն', ru: 'Мармашен', en: 'Marmashen' },
  when: { hy: '988–1029', ru: '988–1029', en: '988–1029' },
  lead: {
    hy: 'Կարմիր տուֆից վանք Ախուրյանի ափին՝ Գյումրիից ոչ հեռու։',
    ru: 'Монастырь из красного туфа на берегу Ахуряна, недалеко от Гюмри.',
    en: 'A red tuff monastery on the bank of the Akhurian, not far from Gyumri.' },
  body: {
    hy: ['Գլխավոր եկեղեցին՝ Կաթողիկեն, 988–1029 թվականներին կառուցել է սպարապետ Վահրամ Պահլավունին, որին պատկանում էր նաև Ամբերդը։ Հարավային պատի արձանագրությունը պատմում է, որ վանքն իր տոհմի հանգստարանն էր։',
         '1064 թվականին սելջուկները ավերեցին Մարմաշենը։ 1225-ին Վահրամի հետնորդները՝ Գրիգոր արքեպիսկոպոսը և նրա եղբայրը, վերականգնեցին վանքը և այդ մասին գրեցին եկեղեցու պատին։'],
    ru: ['Главную церковь, Катогике, построил в 988–1029 годах полководец Ваграм Пахлавуни, тот самый владелец Амберда. Надпись на южной стене говорит, что монастырь был усыпальницей его рода.',
         'В 1064 году Мармашен разорили сельджуки. В 1225 году потомки Ваграма, архиепископ Григор и его брат, восстановили монастырь и записали это на стене церкви.'],
    en: ['The main church, the Katoghike, was built in 988–1029 by the commander Vahram Pahlavuni, the same man who owned Amberd. An inscription on its south wall says the monastery was his family’s burial place.',
         'The Seljuks laid Marmashen waste in 1064. In 1225 Vahram’s descendants, Archbishop Grigor and his brother, restored the monastery and recorded it on the church wall.'] }
},
{
  slug: 'zorats-karer', region: 'syunik', types: ['ancient'], lat: 39.5507, lon: 46.0286,
  wiki: { en: 'Carahunge', hy: 'Քարահունջ', ru: 'Зорац-Карер' },
  name: { hy: 'Զորաց քարեր (Քարահունջ)', ru: 'Зорац-Карер (Караундж)', en: 'Zorats Karer (Carahunge)' },
  when: { hy: 'Բրոնզի և երկաթի դարեր', ru: 'Бронзовый и железный век', en: 'Bronze and Iron Age' },
  lead: {
    hy: 'Հարյուրավոր կանգնած քարեր Սիսիանի մոտ, որոնց առեղծվածը դեռ վիճելի է։',
    ru: 'Сотни стоячих камней близ Сисиана, загадку которых учёные ещё не решили.',
    en: 'Hundreds of standing stones near Sisian whose riddle is still debated.' },
  body: {
    hy: ['Այստեղ հաշվել են 223 քար՝ կես մետրից մինչև երեք մետր բարձրությամբ։ Մոտ ութսունն ունի կլոր անցք։ Զբոսաշրջիկները վայրը հաճախ կոչում են «հայկական Սթոունհենջ»։',
         'Հայ աստղագետների մի մասը ենթադրում է, որ քարերով հետևել են Արևին ու Լուսնին։ Հնագետներն ավելի զգուշավոր են. 2000 թվականին Մյունխենի համալսարանի խումբն այստեղ տեսավ առաջին հերթին բրոնզի և երկաթի դարերի դամբարանադաշտ։ Աստղադիտարանի վարկածն ապացուցված չէ։'],
    ru: ['Здесь насчитали 223 камня высотой от полуметра до трёх метров. Примерно в восьмидесяти есть круглое отверстие. Туристы часто называют это место «армянским Стоунхенджем».',
         'Часть армянских астрономов считает, что по камням наблюдали за Солнцем и Луной. Археологи осторожнее: в 2000 году группа Мюнхенского университета увидела здесь прежде всего некрополь бронзового и железного веков. Версия об обсерватории не доказана.'],
    en: ['Some 223 stones have been counted here, from half a metre to three metres tall. About eighty have a round hole. Visitors often call the place the “Armenian Stonehenge”.',
         'Some Armenian astronomers believe the stones were used to watch the Sun and the Moon. Archaeologists are more cautious: in 2000 a team from the University of Munich identified the site mainly as a Bronze and Iron Age necropolis. The observatory theory remains unproven.'] }
},
{
  slug: 'cascade', region: 'yerevan', types: ['city'], lat: 40.1911, lon: 44.5156,
  wiki: { en: 'Yerevan Cascade', hy: 'Կասկադ համալիր', ru: 'Каскад (Ереван)' },
  more: [['Cafesjian Center for the Arts', 'https://www.cmf.am/en/cafesjian-center-for-the-arts']],
  name: { hy: 'Կասկադ', ru: 'Каскад', en: 'The Cascade' },
  when: { hy: '1980–2009', ru: '1980–2009', en: '1980–2009' },
  lead: {
    hy: '572 աստիճան դեպի Երևանի և Արարատի ամենագեղեցիկ տեսարաններից մեկը։',
    ru: '572 ступени к одному из лучших видов на Ереван и Арарат.',
    en: '572 steps up to one of the finest views of Yerevan and Ararat.' },
  body: {
    hy: ['Քաղաքի կենտրոնը բարձունքի հետ կապելու գաղափարը ճարտարապետ Ալեքսանդր Թամանյանինն էր։ 1970-ականներին նոր նախագիծը մշակեցին Ջիմ Թորոսյանը, Սարգիս Գուրզադյանը և Ասլան Մխիթարյանը, իսկ 1980-ին սկսվեց հիմնական շինարարությունը։',
         '1988 թվականի երկրաշարժից և ԽՍՀՄ փլուզումից հետո աշխատանքները կանգ առան։ 2002-ին դրանք վերսկսվեցին Ջերարդ Գաֆեսճյանի նախաձեռնությամբ, և 2009 թվականի նոյեմբերին ներսում բացվեց Գաֆեսճյան արվեստի կենտրոնը։ Սանդուղքի երկարությունը 302 մետր է։'],
    ru: ['Идея связать центр города с холмами принадлежала архитектору Александру Таманяну. В 1970-е новый проект разработали Джим Торосян, Саргис Гурзадян и Аслан Мхитарян, а в 1980-м началось основное строительство.',
         'После землетрясения 1988 года и распада СССР работы остановились. В 2002 году их возобновили по инициативе Джерарда Гафесчяна, и в ноябре 2009 года внутри открылся Центр искусств Гафесчяна. Длина лестницы 302 метра.'],
    en: ['Linking the city centre with the hills was the idea of the architect Alexander Tamanian. In the 1970s Jim Torosyan, Sargis Gurzadyan and Aslan Mkhitaryan drew up a new design, and main construction began in 1980.',
         'Work stopped after the 1988 earthquake and the collapse of the USSR. It resumed in 2002 on the initiative of Gerard Cafesjian, and the Cafesjian Center for the Arts opened inside in November 2009. The stairway is 302 metres long.'] }
},
{
  slug: 'matenadaran', region: 'yerevan', types: ['city'], lat: 40.1920, lon: 44.5211,
  wiki: { en: 'Matenadaran', hy: 'Մատենադարան', ru: 'Матенадаран' },
  name: { hy: 'Մատենադարան', ru: 'Матенадаран', en: 'Matenadaran' },
  when: { hy: 'հիմնադրվել է 1959-ին', ru: 'основан в 1959', en: 'established 1959' },
  lead: {
    hy: 'Հայկական ձեռագրերի աշխարհի ամենամեծ հավաքածուն՝ Մաշտոցի արձանի թիկունքում։',
    ru: 'Крупнейшее в мире собрание армянских рукописей за спиной у памятника Маштоцу.',
    en: 'The world’s largest collection of Armenian manuscripts, behind the statue of Mashtots.' },
  body: {
    hy: ['Հավաքածուի հիմքը Էջմիածնի ձեռագրատունն է, որի պատմությունը սկսվում է 1441 թվականից։ Շենքը նախագծել է ճարտարապետ Մարկ Գրիգորյանը, կառուցել են 1945–1957 թվականներին, իսկ 1959-ին Մատենադարանը դարձավ գիտական ինստիտուտ։',
         'Այստեղ պահվում է մոտ 23 000 ձեռագիր ու պատառիկ։ Մատենադարանը կրում է հայոց գրերի ստեղծող Մեսրոպ Մաշտոցի անունը, իսկ հավաքածուն ընդգրկված է ՅՈՒՆԵՍԿՕ-ի «Աշխարհի հիշողություն» ռեգիստրում։'],
    ru: ['Основа собрания — книгохранилище Эчмиадзина, история которого начинается в 1441 году. Здание спроектировал архитектор Марк Григорян, строили его в 1945–1957 годах, а в 1959-м Матенадаран стал научным институтом.',
         'Здесь хранится около 23 000 рукописей и фрагментов. Матенадаран носит имя создателя армянской письменности Месропа Маштоца, а его собрание входит в реестр ЮНЕСКО «Память мира».'],
    en: ['The collection grew out of the Etchmiadzin library, whose history goes back to 1441. The architect Mark Grigorian designed the building, which went up in 1945–1957, and in 1959 the Matenadaran became a research institute.',
         'It holds about 23,000 manuscripts and fragments. It bears the name of Mesrop Mashtots, creator of the Armenian alphabet, and its collection is on UNESCO’s Memory of the World register.'] }
},
{
  slug: 'erebuni', region: 'yerevan', types: ['fortress', 'ancient'], lat: 40.1406, lon: 44.5381,
  wiki: { en: 'Erebuni Fortress', hy: 'Էրեբունի ամրոց', ru: 'Эребуни' },
  name: { hy: 'Էրեբունի ամրոց', ru: 'Крепость Эребуни', en: 'Erebuni Fortress' },
  when: { hy: 'մ.թ.ա. 782', ru: '782 год до н. э.', en: '782 BC' },
  lead: {
    hy: 'Ուրարտական ամրոց, որից սկսվում է Երևանի պատմությունը։',
    ru: 'Урартская крепость, с которой начинается история Еревана.',
    en: 'The Urartian fortress where the story of Yerevan begins.' },
  body: {
    hy: ['Ամրոցը մ.թ.ա. 782 թվականին Արին բերդի բլրին հիմնել է Ուրարտուի արքա Արգիշտի Ա-ն։ Քաղաքի ծննդյան վկայականը դարձավ 1950 թվականին այստեղ գտնված սեպագիր արձանագրությունը։',
         'Պեղումները բացեցին արքայական պալատը, Խալդի աստծու տաճարը, սյունազարդ դահլիճը և որմնանկարներ։ 1968-ին Երևանը նշեց իր 2750-ամյակը, և բլրի մոտ բացվեց «Էրեբունի» թանգարանը։'],
    ru: ['Крепость основал в 782 году до н. э. на холме Арин-Берд царь Урарту Аргишти I. «Свидетельством о рождении» города стала клинописная надпись, найденная здесь в 1950 году.',
         'Раскопки открыли царский дворец, храм бога Халди, колонный зал и настенные росписи. В 1968 году Ереван отпраздновал своё 2750-летие, и у холма открылся музей «Эребуни».'],
    en: ['King Argishti I of Urartu founded the fortress in 782 BC on the hill of Arin Berd. A cuneiform inscription found here in 1950 became the city’s “birth certificate”.',
         'Excavations uncovered a royal palace, a temple to the god Khaldi, a columned hall and wall paintings. In 1968 Yerevan celebrated its 2,750th anniversary, and the Erebuni Museum opened by the hill.'] }
},
{
  slug: 'tsitsernakaberd', region: 'yerevan', types: ['city'], lat: 40.1857, lon: 44.4903,
  wiki: { en: 'Tsitsernakaberd' },
  more: [['Armenian Genocide Museum-Institute', 'https://www.genocide-museum.am/eng/Description_and_history.php']],
  name: { hy: 'Ծիծեռնակաբերդ', ru: 'Цицернакаберд', en: 'Tsitsernakaberd' },
  when: { hy: '1967, թանգարանը՝ 1995', ru: '1967, музей 1995', en: '1967, museum 1995' },
  lead: {
    hy: 'Հայոց ցեղասպանության զոհերի հուշահամալիրը, որտեղ հավերժ կրակ է վառվում։',
    ru: 'Мемориал жертв Геноцида армян, где горит вечный огонь.',
    en: 'The memorial to the victims of the Armenian Genocide, where an eternal flame burns.' },
  body: {
    hy: ['1965 թվականին՝ Ցեղասպանության 50-րդ տարելիցին, Երևանում հազարավոր մարդիկ դուրս եկան փողոց։ Նույն տարում հայտարարվեց հուշարձանի մրցույթ, որում հաղթեց ճարտարապետներ Արթուր Թարխանյանի և Սաշուր Քալաշյանի նախագիծը։ Հուշահամալիրը բացվեց 1967 թվականի նոյեմբերի 29-ին։',
         '1995-ին այստեղ բացվեց Հայոց ցեղասպանության թանգարան-ինստիտուտը։ Ամեն տարի ապրիլի 24-ին հազարավոր մարդիկ ծաղիկներ են բերում հավերժական կրակի մոտ։'],
    ru: ['В 1965 году, к 50-летию Геноцида, тысячи людей вышли на улицы Еревана. В том же году объявили конкурс на памятник, и победил проект архитекторов Артура Тарханяна и Сашура Калашяна. Мемориал открыли 29 ноября 1967 года.',
         'В 1995 году здесь открылся Музей-институт Геноцида армян. Каждый год 24 апреля тысячи людей приносят цветы к вечному огню.'],
    en: ['In 1965, on the 50th anniversary of the Genocide, thousands of people took to the streets of Yerevan. A competition for a memorial was announced that year and won by the architects Arthur Tarkhanyan and Sashur Kalashyan. The memorial opened on 29 November 1967.',
         'The Armenian Genocide Museum-Institute opened here in 1995. Every year on 24 April thousands of people bring flowers to the eternal flame.'] }
},
{
  slug: 'symphony-of-stones', region: 'kotayk', types: ['nature'], lat: 40.1194, lon: 44.7231,
  wiki: { en: 'Garni Gorge', hy: 'Գառնու ձոր (Ազատ գետի կիրճ)', ru: 'Гарни (ущелье)' },
  name: { hy: 'Քարերի սիմֆոնիա', ru: 'Симфония камней', en: 'Symphony of the Stones' },
  when: { hy: 'բնության հուշարձան', ru: 'памятник природы', en: 'natural monument' },
  lead: {
    hy: 'Բազալտե սյուներ Գառնիի կիրճում, որոնք նման են հսկա երգեհոնի։',
    ru: 'Базальтовые колонны в Гарнийском ущелье, похожие на гигантский орган.',
    en: 'Basalt columns in the Garni gorge that look like a giant organ.' },
  body: {
    hy: ['Երբ հրաբխային լավան դանդաղ սառում էր, այն ճաքեց կանոնավոր հնգանկյուն և վեցանկյուն սյուների։ Հետո Ազատ գետը լվաց շրջապատի քարը և բացեց դրանք։ Տեղ-տեղ ներքևի մասերը քայքայվել են, և սյուները կախված են գլխավերևում։',
         'Կիրճը պաշտպանված բնության հուշարձան է։ Վերևում կանգնած է Գառնիի տաճարը, իսկ ձորում պահպանվել է XI դարի կամուրջ։ Այս երկու վայրը հեշտ է տեսնել մեկ օրում։'],
    ru: ['Когда вулканическая лава медленно остывала, она растрескалась на ровные пяти- и шестигранные колонны. Потом река Азат размыла породу вокруг и открыла их. Местами нижние части разрушились, и колонны нависают прямо над головой.',
         'Ущелье охраняется как памятник природы. Наверху стоит храм Гарни, а в долине сохранился мост XI века. Оба места легко увидеть за один день.'],
    en: ['As volcanic lava slowly cooled, it cracked into regular five- and six-sided columns. The Azat river then wore away the surrounding rock and exposed them. In places the lower parts have eroded, and the columns hang right overhead.',
         'The gorge is protected as a natural monument. Garni Temple stands above it, and an 11th-century bridge survives in the valley. Both are easy to see in one day.'] }
}
];
