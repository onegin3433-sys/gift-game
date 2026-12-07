(() => {
"use strict";
const tg=window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
const $=id=>document.getElementById(id);
const symbols=["🍒","🍋","🍇","🍀","🔔","🃏","💎","7️⃣"];
const I18N={"ru":{"welcome":"ТВОЯ УДАЧА НАЧИНАЕТСЯ ЗДЕСЬ","balance":"ТВОИ СПИНЫ","pointsTab":"SHOP","pointsLabel":"Gifts Coins","topup":"＋ ПОПОЛНИТЬ","lines":"5 ЛИНИЙ ВЫИГРЫША","three":"3 В РЯД = ПОБЕДА","result":"СОВПАДЕНИЕ ТРЁХ СИМВОЛОВ НА ЛИНИИ — ПОБЕДА","bet":"ОБЩАЯ СТАВКА","spin":"КРУТИТЬ БАРАБАНЫ","note":"Один спин — одна попытка. Выигрыш начисляется в Gifts Coins.","game":"ИГРА","shop":"МАГАЗИН","top":"ТОП","bonus":"БОНУСЫ","profile":"ПРОФИЛЬ","shopTitle":"МАГАЗИН СПИНОВ","shopDesc":"Покупай спины и VIP за Telegram Stars.","legal":"Покупки оплачиваются Telegram Stars. VIP навсегда удваивает все выигрыши.","topTitle":"ТОП ИГРОКОВ","topDesc":"Рейтинг по Gifts Coins", "topAll":"ВСЁ ВРЕМЯ","topMonth":"ЗА МЕСЯЦ","topWeek":"ЗА НЕДЕЛЮ","topAllNote":"Общий рейтинг за всё время","topMonthNote":"Обновляется автоматически 1-го числа каждого месяца","topWeekNote":"Обновляется автоматически каждый понедельник","loading":"ЗАГРУЗКА РЕЙТИНГА…","empty":"ПОКА НЕТ ИГРОКОВ В РЕЙТИНГЕ","leader":"LEADERBOARD","offer":"EXCLUSIVE OFFERS","yourLuck":"ТВОЯ УДАЧА НАЧИНАЕТСЯ ЗДЕСЬ","virtual":"✦ виртуальные монеты","openTelegram":"Открой игру через Telegram","insufficient":"Недостаточно монет","spinning":"БАРАБАНЫ ВРАЩАЮТСЯ…","win":"ПОБЕДА!","next":"В СЛЕДУЮЩИЙ РАЗ ПОВЕЗЁТ!","try":"ПОПРОБУЙ ЕЩЁ РАЗ","server":"Ошибка сервера","request":"Не удалось выполнить запрос","badGrid":"Некорректный ответ барабанов","topError":"Не удалось загрузить рейтинг","paidFail":"Платёж не прошёл","bonuses":"Бонусы появятся в следующем обновлении","profileSoon":"Профиль появится в следующем обновлении","soundOn":"🔊 ЗВУК ВКЛ","soundOff":"🔇 ЗВУК ВЫКЛ","upper":"ВЕРХНЯЯ","middle":"СРЕДНЯЯ","lower":"НИЖНЯЯ","diagDown":"ДИАГОНАЛЬ ↘","diagUp":"ДИАГОНАЛЬ ↗","coins":"монет","chat":"ЧАТ"},"en":{"welcome":"YOUR LUCK STARTS HERE","balance":"YOUR SPINS","pointsTab":"SHOP","topup":"＋ TOP UP","lines":"5 WINNING LINES","three":"3 IN A ROW = WIN","result":"MATCH THREE SYMBOLS ON A LINE TO WIN","bet":"TOTAL BET","spin":"SPIN THE REELS","note":"One spin is one try. Winnings are credited as Gifts Coins.","game":"GAME","shop":"SHOP","top":"TOP","bonus":"BONUSES","profile":"PROFILE","shopTitle":"SPIN SHOP","shopDesc":"Buy spins and VIP with Telegram Stars.","legal":"Purchases are paid with Telegram Stars. Permanent VIP doubles all winnings.","topTitle":"TOP PLAYERS","topDesc":"Ranking by Gifts Coins", "topAll":"ALL TIME","topMonth":"MONTH","topWeek":"WEEK","topAllNote":"Overall ranking for all time","topMonthNote":"Resets automatically on the 1st of each month","topWeekNote":"Resets automatically every Monday","loading":"LOADING LEADERBOARD…","empty":"NO PLAYERS IN THE LEADERBOARD YET","leader":"LEADERBOARD","offer":"EXCLUSIVE OFFERS","yourLuck":"YOUR LUCK STARTS HERE","virtual":"✦ virtual coins","openTelegram":"Open the game through Telegram","insufficient":"Not enough coins","spinning":"REELS SPINNING…","win":"YOU WIN!","next":"BETTER LUCK NEXT TIME!","try":"PLEASE TRY AGAIN","server":"Server error","request":"Request failed","badGrid":"Invalid reels response","topError":"Could not load leaderboard","paidFail":"Payment failed","bonuses":"Bonuses are coming in a future update","profileSoon":"Profile is coming in a future update","soundOn":"🔊 SOUND ON","soundOff":"🔇 SOUND OFF","upper":"TOP","middle":"MIDDLE","lower":"BOTTOM","diagDown":"DIAGONAL ↘","diagUp":"DIAGONAL ↗","coins":"coins","chat":"CHAT"},"es":{"welcome":"TU SUERTE EMPIEZA AQUÍ","balance":"TUS GIROS","pointsTab":"TIENDA","topup":"＋ RECARGAR","lines":"5 LÍNEAS GANADORAS","three":"3 EN LÍNEA = PREMIO","result":"ALINEÁ TRES SÍMBOLOS EN UNA LÍNEA PARA GANAR","bet":"APUESTA TOTAL","spin":"GIRAR RODILLOS","note":"Un giro es un intento. Los premios se acreditan en Gifts Coins.","game":"JUEGO","shop":"TIENDA","top":"TOP","bonus":"BONOS","profile":"PERFIL","shopTitle":"TIENDA DE GIROS","shopDesc":"Comprá giros y VIP con Telegram Stars.","legal":"Las compras se pagan con Telegram Stars. El VIP permanente duplica todos los premios.","topTitle":"MEJORES JUGADORES","topDesc":"Ranking por Gifts Coins", "topAll":"HISTÓRICO","topMonth":"DEL MES","topWeek":"DE LA SEMANA","topAllNote":"Ranking general de todos los tiempos","topMonthNote":"Se reinicia automáticamente el día 1 de cada mes","topWeekNote":"Se reinicia automáticamente cada lunes","loading":"CARGANDO CLASIFICACIÓN…","empty":"TODAVÍA NO HAY JUGADORES EN EL RANKING","leader":"CLASIFICACIÓN","offer":"OFERTAS EXCLUSIVAS","yourLuck":"TU SUERTE EMPIEZA AQUÍ","virtual":"✦ monedas virtuales","openTelegram":"Abrí el juego desde Telegram","insufficient":"No tenés suficientes monedas","spinning":"GIRANDO LOS RODILLOS…","win":"¡GANASTE!","next":"¡LA PRÓXIMA SERÁ!","try":"INTENTÁ DE NUEVO","server":"Error del servidor","request":"No se pudo completar la solicitud","badGrid":"Respuesta de rodillos inválida","topError":"No se pudo cargar el ranking","paidFail":"El pago no se realizó","bonuses":"Los bonos llegarán en una próxima actualización","profileSoon":"El perfil llegará en una próxima actualización","soundOn":"🔊 SONIDO ACTIVADO","soundOff":"🔇 SONIDO DESACTIVADO","upper":"SUPERIOR","middle":"CENTRAL","lower":"INFERIOR","diagDown":"DIAGONAL ↘","diagUp":"DIAGONAL ↗","coins":"monedas","chat":"CHAT"}};
Object.assign(I18N.ar ||= {},{welcome:"حظك يبدأ من هنا",balance:"لفاتك",pointsLabel:"عملات Gifts",topup:"＋ شحن الرصيد",lines:"٥ خطوط رابحة",three:"٣ متطابقة = فوز",result:"طابق ثلاثة رموز على خط واحد للفوز",bet:"إجمالي الرهان",spin:"أدر البكرات",note:"كل لفة محاولة واحدة. تُضاف الأرباح إلى Gifts Coins.",game:"اللعبة",shop:"المتجر",top:"الأفضل",bonus:"المكافآت",profile:"الملف الشخصي",shopTitle:"متجر اللفات",shopDesc:"اشترِ اللفات وVIP باستخدام Telegram Stars.",legal:"تُدفع المشتريات عبر Telegram Stars. تضاعف عضوية VIP الدائمة جميع الأرباح.",topTitle:"أفضل اللاعبين",topDesc:"الترتيب حسب Gifts Coins",topAll:"كل الوقت",topMonth:"هذا الشهر",topWeek:"هذا الأسبوع",topAllNote:"الترتيب الإجمالي لكل الوقت",topMonthNote:"يُحدّث تلقائياً في اليوم الأول من كل شهر",topWeekNote:"يُحدّث تلقائياً كل يوم اثنين",loading:"جارٍ تحميل الترتيب…",empty:"لا يوجد لاعبون في القائمة بعد",leader:"قائمة المتصدرين",offer:"عروض حصرية",yourLuck:"حظك يبدأ من هنا",virtual:"✦ عملات افتراضية",openTelegram:"افتح اللعبة عبر Telegram",insufficient:"رصيد العملات غير كافٍ",spinning:"البكرات تدور…",win:"لقد فزت!",next:"حظاً أوفر في المرة القادمة!",try:"حاول مرة أخرى",server:"خطأ في الخادم",request:"تعذر إكمال الطلب",badGrid:"استجابة البكرات غير صالحة",topError:"تعذر تحميل الترتيب",paidFail:"فشلت عملية الدفع",bonuses:"ستتوفر المكافآت في تحديث قادم",profileSoon:"سيظهر الملف الشخصي في تحديث قادم",soundOn:"🔊 الصوت يعمل",soundOff:"🔇 الصوت مغلق",upper:"علوي",middle:"أوسط",lower:"سفلي",diagDown:"قطري ↘",diagUp:"قطري ↗",coins:"عملات",chat:"الدردشة"});
Object.assign(I18N.zh ||= {},{welcome:"好运从这里开始",balance:"你的旋转次数",pointsLabel:"Gifts Coins",topup:"＋ 充值",lines:"5条获胜线",three:"三个相同 = 获胜",result:"在同一条线上匹配三个相同图案即可获胜",bet:"总投注",spin:"旋转转轴",note:"每次旋转算一次尝试。奖金将以 Gifts Coins 发放。",game:"游戏",shop:"商店",top:"排行",bonus:"奖励",profile:"个人资料",shopTitle:"旋转商店",shopDesc:"使用 Telegram Stars 购买旋转次数和 VIP。",legal:"购买使用 Telegram Stars 支付。永久 VIP 可使所有奖金翻倍。",topTitle:"玩家排行榜",topDesc:"按 Gifts Coins 排名",topAll:"总榜",topMonth:"本月",topWeek:"本周",topAllNote:"所有时间的总排名",topMonthNote:"每月1日自动更新",topWeekNote:"每周一自动更新",loading:"正在加载排行榜…",empty:"暂时还没有玩家上榜",leader:"排行榜",offer:"专属优惠",yourLuck:"好运从这里开始",virtual:"✦ 虚拟金币",openTelegram:"请通过 Telegram 打开游戏",insufficient:"金币不足",spinning:"转轴旋转中…",win:"恭喜获胜！",next:"下次好运！",try:"请再试一次",server:"服务器错误",request:"请求失败",badGrid:"转轴返回的数据无效",topError:"无法加载排行榜",paidFail:"支付失败",bonuses:"奖励将在后续版本推出",profileSoon:"个人资料功能将在后续版本推出",soundOn:"🔊 声音开启",soundOff:"🔇 声音关闭",upper:"上排",middle:"中排",lower:"下排",diagDown:"对角线 ↘",diagUp:"对角线 ↗",coins:"金币",chat:"聊天"});
let language=["ru","en","es","ar","zh"].includes(localStorage.getItem("giftgame-language"))?localStorage.getItem("giftgame-language"):"es";
const tr=key=>I18N[language]?.[key]||I18N.ru[key]||key;
const RULES_I18N={
ru:{title:"ПРАВИЛА ИГРЫ",intro:"Собери три одинаковых символа на одной из пяти линий и получи Gifts Coins!",how:"КАК НАЧИСЛЯЮТСЯ GIFTS COINS",step1:"Каждый запуск барабанов расходует один спин.",step2:"На каждой из пяти линий проверяются три символа.",step3:"За совпадение начисляются Gifts Coins по коэффициенту символа.",step4:"Выигрыши по нескольким линиям складываются.",example:"<b>Пример:</b> три <img class=\"rules-example-snoop\" src=\"https://cdn.changes.tg/gifts/models/Snoop%20Dogg/png/Club%20Dawg.png?v=giftgame-snoop-club-dawg-20261204-1\" alt=\"Snoop Dogg\"> на линии = <strong>8 Gifts Coins</strong> за один спин.",table:"ТАБЛИЦА ВЫИГРЫШЕЙ",cherry:"Snoop Dogg",lemon:"Jolly Chimp",grape:"Toy Bear",clover:"Kissed Frog",bell:"Low Rider",diamond:"Heroic Helmet",seven:"Scared Cat",joker:"Resistance Dog",jokerInfo:"<b>WILD — универсальный символ.</b> Он заменяет любой недостающий символ в выигрышной комбинации. Если на линии выпали только WILD, комбинация рассчитывается как Scared Cat — ×45.",foot:"Gifts Coins начисляются только за выигрыш. Если комбинации нет, игрок не получает Gifts Coins, но спин расходуется. Gifts Coins нельзя тратить на спины или ставки."},
en:{title:"GAME RULES",intro:"Match three identical symbols on any of the five paylines to earn Gifts Coins!",how:"HOW GIFTS COINS ARE AWARDED",step1:"Each spin uses one available spin.",step2:"Three symbols are checked on each of the five paylines.",step3:"Matching symbols award Gifts Coins using the symbol multiplier.",step4:"Gifts Coins from multiple winning lines are added together.",example:"<b>Example:</b> three <img class=\"rules-example-snoop\" src=\"https://cdn.changes.tg/gifts/models/Snoop%20Dogg/png/Club%20Dawg.png?v=giftgame-snoop-club-dawg-20261204-1\" alt=\"Snoop Dogg\"> on a line = <strong>8 Gifts Coins</strong> for one spin.",table:"PAYOUT TABLE",cherry:"Snoop Dogg",lemon:"Jolly Chimp",grape:"Toy Bear",clover:"Kissed Frog",bell:"Low Rider",diamond:"Heroic Helmet",seven:"Scared Cat",joker:"Resistance Dog",jokerInfo:"<b>WILD is a universal symbol.</b> It replaces any missing symbol in a winning combination. If a payline contains only WILD symbols, it pays as Scared Cat — ×45.",foot:"Gifts Coins are awarded only for winning combinations. If there is no win, no Gifts Coins are earned, but the spin is still used. Gifts Coins cannot be spent on spins or bets."},
es:{title:"REGLAS DEL JUEGO",intro:"¡Alineá tres símbolos iguales en cualquiera de las cinco líneas para ganar Gifts Coins!",how:"CÓMO SE OTORGAN LOS GIFTS COINS",step1:"Cada giro consume un giro disponible.",step2:"Se comprueban tres símbolos en cada una de las cinco líneas.",step3:"Las combinaciones ganadoras otorgan Gifts Coins según el multiplicador del símbolo.",step4:"Los Gifts Coins de varias líneas ganadoras se suman.",example:"<b>Ejemplo:</b> tres <img class=\"rules-example-snoop\" src=\"https://cdn.changes.tg/gifts/models/Snoop%20Dogg/png/Club%20Dawg.png?v=giftgame-snoop-club-dawg-20261204-1\" alt=\"Snoop Dogg\"> en una línea = <strong>8 Gifts Coins</strong> por un giro.",table:"TABLA DE PREMIOS",cherry:"Snoop Dogg",lemon:"Jolly Chimp",grape:"Toy Bear",clover:"Kissed Frog",bell:"Low Rider",diamond:"Heroic Helmet",seven:"Scared Cat",joker:"Resistance Dog",jokerInfo:"<b>WILD es un símbolo universal.</b> Sustituye cualquier símbolo que falte en una combinación ganadora. Si una línea contiene solo WILD, paga como Scared Cat — ×45.",foot:"Los Gifts Coins se otorgan solo por combinaciones ganadoras. Si no hay premio, no se reciben Gifts Coins, pero el giro se consume. Los Gifts Coins no se pueden usar para jugar ni apostar."}
};

Object.assign(RULES_I18N.ar ||= {},{title:"قواعد اللعبة",intro:"اجمع ثلاثة رموز متطابقة على أحد الخطوط الخمسة واربح Gifts Coins!",how:"كيفية الحصول على Gifts Coins",step1:"كل دورة تستهلك لفة واحدة متاحة.",step2:"يتم فحص ثلاثة رموز على كل خط من الخطوط الخمسة.",step3:"تمنح الرموز المتطابقة Gifts Coins وفقاً لمضاعف الرمز.",step4:"تُجمع المكاسب من جميع الخطوط الرابحة.",example:"<b>مثال:</b> ثلاثة رموز على خط واحد = <strong>8 Gifts Coins</strong> لكل لفة.",table:"جدول المكاسب",jokerInfo:"<b>WILD رمز شامل.</b> يحل محل أي رمز ناقص في مجموعة رابحة. إذا احتوى الخط على رموز WILD فقط، يُحتسب كرمز Scared Cat — ×45.",foot:"تُمنح Gifts Coins عند الفوز فقط. إذا لم توجد مجموعة رابحة، تُستهلك اللفة دون مكافأة. لا يمكن استخدام Gifts Coins لشراء اللفات أو المراهنات."});
Object.assign(RULES_I18N.zh ||= {},{title:"游戏规则",intro:"在五条获胜线上任意一条匹配三个相同图案，即可赢取 Gifts Coins！",how:"如何获得 GIFTS COINS",step1:"每次旋转消耗一次可用次数。",step2:"系统会检查五条获胜线上的三个图案。",step3:"匹配成功后，根据图案倍率发放 Gifts Coins。",step4:"多条获胜线的奖金会累加。",example:"<b>示例：</b>一条线上出现三个相同图案 = <strong>8 Gifts Coins</strong>。",table:"奖金表",jokerInfo:"<b>WILD 是万能图案。</b>它可以替代获胜组合中缺少的任意图案。如果一条线上只有 WILD，则按 Scared Cat — ×45 计算。",foot:"只有获胜组合才会获得 Gifts Coins。未中奖仍会消耗一次旋转次数。Gifts Coins 不能用于购买旋转次数或下注。"});
function syncRulesSymbolArtwork(){
 const sources={
  clover:{src:FROGWAVE_STATIC_SRC+"&rules-art=fullart-20261204-9",alt:"Kissed Frog — Frogwave"},
  seven:{src:VAPURR_STATIC_SRC+"&rules-art=rebuilt-20261204-1",alt:"Scared Cat — Vapurr"},
  bell:{src:ROAD_APE_STATIC_SRC+"&rules-art=rebuilt-20261204-1",alt:"Low Rider — Road Ape"}
 };
 for(const [key,item] of Object.entries(sources)){
  const label=document.querySelector('[data-rule="'+key+'"]');
  const card=label?.closest(".rules-symbol");
  if(!card)continue;
  card.querySelectorAll("img").forEach(image=>image.remove());
  const image=document.createElement("img");
  image.className="rules-artwork rules-artwork-"+key;
  image.alt=item.alt;
  image.loading="eager";
  image.decoding="async";
  image.referrerPolicy="no-referrer";
  image.src=item.src;
  card.insertBefore(image,label);
 }
}
function applyLanguage(){
 document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";
 const map={
 ".hero p":"welcome","#balance-label":"balance","#points-label":"pointsLabel","#shop-open":"topup",
 ".payline-legend span:first-child":"lines",".payline-legend span:last-child":"three",
 "#result":"result",".bet-value small":"bet","#spin small":"spin",
 ".machine-note":"note","#nav-game .nav-label":"game","#nav-shop .nav-label":"shop","#nav-top .nav-label":"top",
 "#nav-bonus .nav-label":"bonus","#nav-profile .nav-label":"profile",
 "#shop-modal .eyebrow":"offer","#shop-modal h2":"shopTitle","#shop-modal .muted":"shopDesc",
 "#shop-modal .legal":"legal","#top-modal .eyebrow":"leader","#top-modal h2":"topTitle",
 "#top-modal .muted":"topDesc",".chat-link":"chat"
 };
 for(const [selector,key] of Object.entries(map)){const el=document.querySelector(selector);if(el){if(selector==="#spin small")el.textContent=tr(key);else el.textContent=tr(key);}}
 const navTranslations=[["nav-game","game"],["nav-shop","pointsTab"],["nav-top","top"],["nav-bonus","bonus"],["nav-profile","profile"]];
 navTranslations.forEach(([id,key])=>{const button=$(id);const label=button?.querySelector(".nav-label");if(label)label.textContent=tr(key);});
 document.querySelectorAll("[data-pack]").forEach((el,i)=>{const amount=["1 000","5 500","15 000"][i];const stars=["50","200","500"][i];el.innerHTML="<b>✦ "+amount+" "+tr("coins")+"</b><span>⭐ "+stars+" Stars</span>";});
 refreshUtilityButtons();
 document.querySelectorAll("[data-rule]").forEach(el=>{const key=el.dataset.rule;const value=RULES_I18N[language]?.[key]??RULES_I18N.en[key];if(value!==undefined)el.innerHTML=value;});
 $("language-select").value=language;
 localizeExtended();
 syncRulesSymbolArtwork();
}

const EXTRA_I18N={
ru:{shopDesc:"Пополняй спины или открывай VIP с постоянным множителем ×2.",payLegal:"Оплата проходит через Telegram Stars. Спины и VIP начисляются только после подтверждения платежа.",bonusTitle:"БОНУСЫ И ЗАДАНИЯ",bonusDesc:"Забирай ежедневные спины и выполняй одноразовые задания.",streak:"ТВОЯ СЕРИЯ:",daily:"ЕЖЕДНЕВНЫЙ БОНУС",claim:"ЗАБРАТЬ БОНУС",subscribe:"ПОДПИШИСЬ НА КАНАЛ",subscribe2:"ПОДПИШИСЬ НА ВТОРОЙ КАНАЛ",join:"ВСТУПИ В НАШ ЧАТ",bot:"ПЕРЕЙДИ В НАШ БОТ",oneTime:"Одноразовое задание · награда выдаётся только один раз",invite:"ПРИГЛАСИ ДРУГА",profileTitle:"МОЙ ПРОФИЛЬ",profileDesc:"Выбери нужный раздел",stats:"СТАТИСТИКА",referrals:"МОИ РЕФЕРАЛЫ",rules:"ПРАВИЛА",topTitle:"ТОП ИГРОКОВ",all:"ВСЁ ВРЕМЯ",month:"ЗА МЕСЯЦ",week:"ЗА НЕДЕЛЮ",copy:"КОПИРОВАТЬ"},
en:{shopDesc:"Top up your spins or unlock VIP with a permanent ×2 multiplier.",payLegal:"Payments are made with Telegram Stars. Spins and VIP are credited only after payment confirmation.",bonusTitle:"BONUSES & TASKS",bonusDesc:"Claim daily spins and complete one-time tasks.",streak:"YOUR STREAK:",daily:"DAILY BONUS",claim:"CLAIM BONUS",subscribe:"SUBSCRIBE TO THE CHANNEL",subscribe2:"SUBSCRIBE TO THE SECOND CHANNEL",join:"JOIN OUR CHAT",bot:"VISIT OUR BOT",oneTime:"One-time task · reward can only be claimed once",invite:"INVITE A FRIEND",profileTitle:"MY PROFILE",profileDesc:"Choose a section",stats:"STATISTICS",referrals:"MY REFERRALS",rules:"RULES",topTitle:"TOP PLAYERS",all:"ALL TIME",month:"THIS MONTH",week:"THIS WEEK",copy:"COPY"},
es:{shopDesc:"Recargá tus giros o desbloqueá VIP con multiplicador permanente ×2.",payLegal:"Los pagos se realizan con Telegram Stars. Los giros y el VIP se acreditan solo después de confirmar el pago.",bonusTitle:"BONOS Y TAREAS",bonusDesc:"Reclamá giros diarios y completá tareas de una sola vez.",streak:"TU RACHA:",daily:"BONO DIARIO",claim:"RECLAMAR BONO",subscribe:"SUSCRIBITE AL CANAL",subscribe2:"SUSCRIBITE AL SEGUNDO CANAL",join:"UNITE A NUESTRO CHAT",bot:"VISITÁ NUESTRO BOT",oneTime:"Tarea única · la recompensa se puede reclamar una sola vez",invite:"INVITÁ A UN AMIGO",profileTitle:"MI PERFIL",profileDesc:"Elegí una sección",stats:"ESTADÍSTICAS",referrals:"MIS REFERIDOS",rules:"REGLAS",topTitle:"MEJORES JUGADORES",all:"HISTÓRICO",month:"ESTE MES",week:"ESTA SEMANA",copy:"COPIAR"}
};
const xt=k=>EXTRA_I18N[language]?.[k]||EXTRA_I18N.en[k]||k;

/* Extended static-screen labels */
Object.assign(EXTRA_I18N.ru,{shopHeading:"МАГАЗИН СПИНОВ",vipForever:"👑 VIP НАВСЕГДА",vipDesc:"×2 ко всем выигрышам · золотое выделение профиля в ТОПе · навсегда",pack:"Пакет спинов",discount5:"Скидка 5%",discount10:"Скидка 10%",discount15:"Скидка 15%",discount20:"Скидка 20%",dailyLegal:"Не пропускай дни: бонус растёт до 65 спинов в день.",goChannel:"ПЕРЕЙТИ В КАНАЛ ↗",goChat:"ПЕРЕЙТИ В ЧАТ ↗",goBot:"ПЕРЕЙТИ В БОТ ↗",check:"ПРОВЕРИТЬ ПОДПИСКУ",checkJoin:"ПРОВЕРИТЬ УЧАСТИЕ",claim30:"ЗАБРАТЬ 30 СПИНОВ",refTitle:"МОИ РЕФЕРАЛЫ",statsTitle:"МОЯ СТАТИСТИКА",rulesTitle:"ПРАВИЛА ИГРЫ",periodLabel:"Период рейтинга",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",claimStatus:"НАГРАДА ПОЛУЧЕНА: +30 СПИНОВ",bonusStatus:"Не пропускай дни — серия продолжается до 65 спинов",refExplain:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Gifts Coins, которые он заработает. Награды за каждый порог начисляются один раз.",yourPlayers:"ТВОИ ИГРОКИ",invited:"ПРИГЛАШЕНО",active:"АКТИВНЫЕ",refPoints:"GIFTS COINS РЕФЕРАЛОВ",earned:"ЗАРАБОТАНО",activity:"ТВОЙ БОНУС ЗА АКТИВНОСТЬ",nextReward:"СЛЕДУЮЩАЯ НАГРАДА",noPlayers:"ПОКА НЕТ ПРИГЛАШЁННЫХ ИГРОКОВ",statsSpins:"ОСТАЛОСЬ СПИНОВ",statsTotal:"ВСЕГО СПИНОВ",statsWins:"ВЫИГРЫШНЫХ СПИНОВ",statsWon:"ВСЕГО ВЫИГРАНО",statsBiggest:"КРУПНЕЙШИЙ ВЫИГРЫШ",heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",pointsWins:"ТВОИ ВЫИГРЫШИ",jackpot:"✦ 5 ПОБЕДНЫХ ЛИНИЙ ✦",storeEyebrow:"МАГАЗИН",shopHeading:"МАГАЗИН <span>СПИНОВ</span>",payLegal:"Оплата проходит через Telegram Stars. Спины и VIP начисляются только после подтверждения платежа.",bonusEyebrow:"НАГРАДЫ И ЗАДАНИЯ",bonusTitle:"БОНУСЫ <span>И ЗАДАНИЯ</span>",streak:"ТВОЯ СЕРИЯ:",daily:"ЕЖЕДНЕВНЫЙ БОНУС",claim:"ЗАБРАТЬ БОНУС",bonusStatus:"Не пропускай дни — бонус растёт до 65 спинов в день.",ladder:"День 1 — 20 · День 2 — 25 · День 3 — 30 · День 4 — 35 · День 5 — 40 · День 6 — 45 · День 7 — 50 · День 8 — 55 · День 9 — 60 · День 10+ — 65 спинов",subscribe:"ПОДПИШИСЬ НА КАНАЛ",oneTime:"Одноразовое задание · награда выдаётся только один раз",goChannel:"ПЕРЕЙТИ В КАНАЛ ↗",checkSubscription:"ПРОВЕРИТЬ ПОДПИСКУ",checkMembership:"ПРОВЕРИТЬ УЧАСТИЕ",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",claim30Button:"ЗАБРАТЬ 30 СПИНОВ",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",invite:"ПРИГЛАСИ ДРУГА",leader:"LEADERBOARD",topTitle:"ТОП <span>ИГРОКОВ</span>",topDesc:"Рейтинг по Gifts Coins",all:"ВСЁ ВРЕМЯ",month:"ЗА МЕСЯЦ",week:"ЗА НЕДЕЛЮ",profileEyebrow:"ПРОФИЛЬ",profileTitle:"МОЙ <span>ПРОФИЛЬ</span>",profileDesc:"Выбери нужный раздел",stats:"СТАТИСТИКА",referrals:"МОИ РЕФЕРАЛЫ",rules:"ПРАВИЛА",refTitle:"МОИ <span>РЕФЕРАЛЫ</span>",statsTitle:"МОЯ <span>СТАТИСТИКА</span>",rulesTitle:"ПРАВИЛА <span>ИГРЫ</span>",vipForever:"👑 VIP НАВСЕГДА",vipDesc:"×2 ко всем выигрышам · золотое выделение профиля в ТОПе · навсегда",spinWord:"СПИНОВ",pack:"Пакет спинов",discount5:"Скидка 5%",discount10:"Скидка 10%",discount15:"Скидка 15%",discount20:"Скидка 20%",subscribe2:"ПОДПИШИСЬ НА ВТОРОЙ КАНАЛ",join:"ВСТУПИ В НАШ ЧАТ",bot:"ПЕРЕЙДИ В НАШ БОТ",goChat:"ПЕРЕЙТИ В ЧАТ ↗",goBot:"ПЕРЕЙТИ В БОТ ↗",received:"ПОЛУЧЕНО ✓",claimed:"УЖЕ ПОЛУЧЕНО",todaySpins:"Сегодня: +{n} спинов",bonusToday:"Бонус уже получен сегодня",comeTomorrow:"Возвращайся завтра за новым бонусом",refInvite:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Gifts Coins, которые он заработает. Например, 1 000 Gifts Coins = ещё 10 спинов тебе. Награды за каждый порог начисляются один раз.",invited:"ПРИГЛАШЕНО",active:"АКТИВНЫЕ",refPoints:"GIFTS COINS РЕФЕРАЛОВ",earned:"ЗАРАБОТАНО",activity:"ТВОЙ БОНУС ЗА АКТИВНОСТЬ",nextReward:"СЛЕДУЮЩАЯ НАГРАДА",noPlayers:"ПОКА НЕТ ПРИГЛАШЁННЫХ ИГРОКОВ",statsSpins:"ОСТАЛОСЬ СПИНОВ",statsTotal:"ВСЕГО СПИНОВ",statsWins:"ВЫИГРЫШНЫХ СПИНОВ",statsWon:"ВСЕГО ВЫИГРАНО",statsBiggest:"КРУПНЕЙШИЙ ВЫИГРЫШ",bonusCountdown:"УЖЕ ПОЛУЧЕНО · {time}",bonusNext:"Отлично! Завтра следующий бонус будет больше.",refInvite:"За каждого друга, который впервые войдёт по твоей ссылке: ему +30 спинов и тебе +30 спинов. Дополнительно ты получаешь +5 спинов за каждые 500 Gifts Coins, которые он заработает. Например, 1 000 Gifts Coins = ещё 10 спинов тебе. Награды за каждый порог начисляются один раз.",yourPlayers:"ТВОИ ИГРОКИ",vipActive:"VIP АКТИВЕН",vipMultiplier:"Постоянный множитель ×2",purchased:"КУПЛЕНО",unknownProduct:"Неизвестный товар",subscribeFirst:"Сначала подпишись на канал, затем нажми «Проверить подписку».",badSpinRequest:"Некорректный запрос спина",spinAlreadyUsed:"Этот спин уже использован. Попробуй ещё раз."});
Object.assign(EXTRA_I18N.en,{shopHeading:"SPIN SHOP",vipForever:"👑 VIP FOREVER",vipDesc:"×2 on all wins · gold profile highlight on the leaderboard · forever",pack:"Spin pack",discount5:"5% discount",discount10:"10% discount",discount15:"15% discount",discount20:"20% discount",dailyLegal:"Keep your streak going: your bonus grows up to 65 spins a day.",goChannel:"OPEN CHANNEL ↗",goChat:"OPEN CHAT ↗",goBot:"OPEN BOT ↗",check:"CHECK SUBSCRIPTION",checkJoin:"CHECK MEMBERSHIP",claim30:"CLAIM 30 SPINS",refTitle:"MY REFERRALS",statsTitle:"MY STATISTICS",rulesTitle:"GAME RULES",periodLabel:"Ranking period",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",botTask:"Visit the bot, then tap “Claim 30 spins”",claimStatus:"REWARD RECEIVED: +30 SPINS",bonusStatus:"Keep your streak going to earn up to 65 spins a day",refExplain:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Gifts Coins they collect. Each milestone reward is granted once.",yourPlayers:"YOUR PLAYERS",invited:"INVITED",active:"ACTIVE",refPoints:"REFERRAL GIFTS COINS",earned:"EARNED",activity:"YOUR ACTIVITY BONUS",nextReward:"NEXT REWARD",noPlayers:"NO INVITED PLAYERS YET",statsSpins:"SPINS LEFT",statsTotal:"TOTAL SPINS",statsWins:"WINNING SPINS",statsWon:"TOTAL WON",statsBiggest:"BIGGEST WIN",heroEyebrow:"WELCOME TO THE CLUB",pointsWins:"YOUR WINNINGS",jackpot:"✦ 5 WINNING LINES ✦",storeEyebrow:"STORE",shopHeading:"SPIN <span>SHOP</span>",payLegal:"Payments are made with Telegram Stars. Spins and VIP are credited only after payment confirmation.",bonusEyebrow:"REWARDS & TASKS",bonusTitle:"BONUSES <span>& TASKS</span>",streak:"YOUR STREAK:",daily:"DAILY BONUS",claim:"CLAIM BONUS",bonusStatus:"Keep your streak going to earn up to 65 spins a day.",ladder:"Day 1 — 20 · Day 2 — 25 · Day 3 — 30 · Day 4 — 35 · Day 5 — 40 · Day 6 — 45 · Day 7 — 50 · Day 8 — 55 · Day 9 — 60 · Day 10+ — 65 spins",subscribe:"SUBSCRIBE TO THE CHANNEL",oneTime:"One-time task · reward can only be claimed once",goChannel:"OPEN CHANNEL ↗",checkSubscription:"CHECK SUBSCRIPTION",checkMembership:"CHECK MEMBERSHIP",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",claim30Button:"CLAIM 30 SPINS",botTask:"Visit the bot, then tap “Claim 30 spins”",invite:"INVITE A FRIEND",leader:"LEADERBOARD",topTitle:"TOP <span>PLAYERS</span>",topDesc:"Ranking by Gifts Coins",all:"ALL TIME",month:"THIS MONTH",week:"THIS WEEK",profileEyebrow:"PROFILE",profileTitle:"MY <span>PROFILE</span>",profileDesc:"Choose a section",stats:"STATISTICS",referrals:"MY REFERRALS",rules:"RULES",refTitle:"MY <span>REFERRALS</span>",statsTitle:"MY <span>STATISTICS</span>",rulesTitle:"GAME <span>RULES</span>",vipForever:"👑 VIP FOREVER",vipDesc:"×2 on all wins · gold profile highlight on the leaderboard · forever",spinWord:"SPINS",pack:"Spin pack",discount5:"5% discount",discount10:"10% discount",discount15:"15% discount",discount20:"20% discount",subscribe2:"SUBSCRIBE TO THE SECOND CHANNEL",join:"JOIN OUR CHAT",bot:"VISIT OUR BOT",goChat:"OPEN CHAT ↗",goBot:"OPEN BOT ↗",received:"CLAIMED ✓",claimed:"ALREADY CLAIMED",todaySpins:"Today: +{n} spins",bonusToday:"Today's bonus has already been claimed",comeTomorrow:"Come back tomorrow for a new bonus",refInvite:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Gifts Coins they collect. For example, 1,000 Gifts Coins = 10 extra spins for you. Each milestone reward is granted once.",invited:"INVITED",active:"ACTIVE",refPoints:"REFERRAL GIFTS COINS",earned:"EARNED",activity:"YOUR ACTIVITY BONUS",nextReward:"NEXT REWARD",noPlayers:"NO INVITED PLAYERS YET",statsSpins:"SPINS LEFT",statsTotal:"TOTAL SPINS",statsWins:"WINNING SPINS",statsWon:"TOTAL WON",statsBiggest:"BIGGEST WIN",bonusCountdown:"ALREADY CLAIMED · {time}",bonusNext:"Great! Your next bonus will be bigger if you return tomorrow.",refInvite:"For each friend who joins through your link for the first time, they get 30 spins and you get 30 spins. You also earn 5 spins for every 500 Gifts Coins they collect. For example, 1,000 Gifts Coins = 10 extra spins for you. Each milestone reward is granted once.",yourPlayers:"YOUR PLAYERS",vipActive:"VIP ACTIVE",vipMultiplier:"Permanent ×2 multiplier",purchased:"PURCHASED",unknownProduct:"Unknown product",subscribeFirst:"Subscribe to the channel first, then tap “Check subscription”.",badSpinRequest:"Invalid spin request",spinAlreadyUsed:"This spin request has already been used. Please try again."});
Object.assign(EXTRA_I18N.es,{shopHeading:"TIENDA DE GIROS",vipForever:"👑 VIP PARA SIEMPRE",vipDesc:"×2 en todos los premios · perfil destacado en dorado en el TOP · para siempre",pack:"Paquete de giros",discount5:"5% de descuento",discount10:"10% de descuento",discount15:"15% de descuento",discount20:"20% de descuento",dailyLegal:"Mantené la racha: el bono aumenta hasta 65 giros por día.",goChannel:"IR AL CANAL ↗",goChat:"IR AL CHAT ↗",goBot:"IR AL BOT ↗",check:"VERIFICAR SUSCRIPCIÓN",checkJoin:"VERIFICAR PARTICIPACIÓN",claim30:"RECLAMAR 30 GIROS",refTitle:"MIS REFERIDOS",statsTitle:"MIS ESTADÍSTICAS",rulesTitle:"REGLAS DEL JUEGO",periodLabel:"Período del ranking",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",claimStatus:"PREMIO RECIBIDO: +30 GIROS",bonusStatus:"Mantené la racha para llegar hasta 65 giros por día",refExplain:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Gifts Coins que consiga. Cada recompensa por objetivo se acredita una sola vez.",yourPlayers:"TUS JUGADORES",invited:"INVITADOS",active:"ACTIVOS",refPoints:"GIFTS COINS DE TUS REFERIDOS",earned:"GIFTS COINS GANADOS",activity:"TU BONO POR ACTIVIDAD",nextReward:"PRÓXIMO PREMIO",noPlayers:"TODAVÍA NO INVITASTE A NINGÚN JUGADOR",statsSpins:"GIROS DISPONIBLES",statsTotal:"GIROS TOTALES",statsWins:"GIROS GANADORES",statsWon:"TOTAL GANADO",statsBiggest:"MAYOR PREMIO",heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",pointsWins:"TUS PREMIOS",jackpot:"✦ 5 LÍNEAS GANADORAS ✦",storeEyebrow:"TIENDA",shopHeading:"TIENDA <span>DE GIROS</span>",payLegal:"Los pagos se realizan con Telegram Stars. Los giros y el VIP se acreditan solo después de confirmar el pago.",bonusEyebrow:"PREMIOS Y TAREAS",bonusTitle:"BONOS <span>Y TAREAS</span>",streak:"TU RACHA:",daily:"BONO DIARIO",claim:"RECLAMAR BONO",bonusStatus:"Mantené la racha para ganar hasta 65 giros por día.",ladder:"Día 1 — 20 · Día 2 — 25 · Día 3 — 30 · Día 4 — 35 · Día 5 — 40 · Día 6 — 45 · Día 7 — 50 · Día 8 — 55 · Día 9 — 60 · Día 10+ — 65 giros",subscribe:"SUSCRIBITE AL CANAL",oneTime:"Tarea única · se puede reclamar una sola vez",goChannel:"IR AL CANAL ↗",checkSubscription:"VERIFICAR SUSCRIPCIÓN",checkMembership:"VERIFICAR PARTICIPACIÓN",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",claim30Button:"RECLAMAR 30 GIROS",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",invite:"INVITÁ A UN AMIGO",leader:"CLASIFICACIÓN",topTitle:"MEJORES <span>JUGADORES</span>",topDesc:"Ranking por Gifts Coins",all:"HISTÓRICO",month:"ESTE MES",week:"ESTA SEMANA",profileEyebrow:"PERFIL",profileTitle:"MI <span>PERFIL</span>",profileDesc:"Elegí una sección",stats:"ESTADÍSTICAS",referrals:"MIS REFERIDOS",rules:"REGLAS",refTitle:"MIS <span>REFERIDOS</span>",statsTitle:"MIS <span>ESTADÍSTICAS</span>",rulesTitle:"REGLAS <span>DEL JUEGO</span>",vipForever:"👑 VIP PARA SIEMPRE",vipDesc:"×2 en todos los premios · perfil destacado en dorado en el TOP · para siempre",spinWord:"GIROS",pack:"Paquete de giros",discount5:"5% de descuento",discount10:"10% de descuento",discount15:"15% de descuento",discount20:"20% de descuento",subscribe2:"SUSCRIBITE AL SEGUNDO CANAL",join:"UNITE A NUESTRO CHAT",bot:"VISITÁ NUESTRO BOT",goChat:"IR AL CHAT ↗",goBot:"IR AL BOT ↗",received:"GIROS RECIBIDOS ✓",claimed:"YA RECLAMADO",todaySpins:"Hoy: +{n} giros",bonusToday:"Ya reclamaste el bono de hoy",comeTomorrow:"Volvé mañana por un nuevo bono",refInvite:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Gifts Coins que consiga. Por ejemplo, 1.000 Gifts Coins = 10 giros extra para vos. Cada premio por objetivo se acredita una sola vez.",invited:"INVITADOS",active:"ACTIVOS",refPoints:"GIFTS COINS DE REFERIDOS",earned:"GANADOS",activity:"TU BONO POR ACTIVIDAD",nextReward:"PRÓXIMO PREMIO",noPlayers:"TODAVÍA NO INVITASTE A NINGÚN JUGADOR",statsSpins:"GIROS DISPONIBLES",statsTotal:"GIROS TOTALES",statsWins:"GIROS GANADORES",statsWon:"TOTAL GANADO",statsBiggest:"MAYOR PREMIO",bonusCountdown:"YA RECLAMASTE EL BONO · {time}",bonusNext:"¡Buenísimo! Tu próximo bono será mayor si volvés mañana.",refInvite:"Por cada amigo que entre por primera vez desde tu enlace, esa persona recibe 30 giros y vos recibís 30. Además, ganás 5 giros por cada 500 Gifts Coins que consiga. Por ejemplo, 1.000 Gifts Coins = 10 giros extra para vos. Cada premio por objetivo se acredita una sola vez.",yourPlayers:"TUS JUGADORES",vipActive:"VIP ACTIVO",vipMultiplier:"Multiplicador permanente ×2",purchased:"COMPRADO",unknownProduct:"Producto desconocido",subscribeFirst:"Primero suscribite al canal y después tocá «Verificar suscripción».",badSpinRequest:"Solicitud de giro inválida",spinAlreadyUsed:"Este giro ya se usó. Intentá de nuevo."});


Object.assign(EXTRA_I18N.ru,{noSpins:"Нет спинов. Забери ежедневный бонус!",bonusClaimed:"Бонус уже получен сегодня",claimStatus:"НАГРАДА ПОЛУЧЕНА: +30 СПИНОВ",channelTask:"Подпишись и нажми «Проверить подписку»",chatTask:"Вступи в чат и нажми «Проверить участие»",botTask:"Перейди в бот и нажми «Забрать 30 спинов»",claimed:"УЖЕ ПОЛУЧЕНО",received:"ПОЛУЧЕНО ✓",rewardAdded:"Награда начислена: +30 спинов",alreadyReward:"Эта награда уже была получена",checkFail:"Не удалось проверить подписку",comeTomorrow:"Возвращайся завтра за новым бонусом",bonusStreak:"Не пропускай дни — серия продолжается до 65 спинов",copied:"Реферальная ссылка скопирована",copyFail:"Не удалось скопировать ссылку"});
Object.assign(EXTRA_I18N.en,{noSpins:"No spins left. Claim your daily bonus!",bonusClaimed:"Today's bonus has already been claimed",claimStatus:"REWARD RECEIVED: +30 SPINS",channelTask:"Subscribe, then tap “Check subscription”",chatTask:"Join the chat, then tap “Check membership”",botTask:"Visit the bot, then tap “Claim 30 spins”",claimed:"ALREADY CLAIMED",received:"CLAIMED ✓",rewardAdded:"Reward added: +30 spins",alreadyReward:"This reward has already been claimed",checkFail:"Could not verify subscription",comeTomorrow:"Come back tomorrow for a new bonus",bonusStreak:"Keep your streak going to earn up to 65 spins",copied:"Referral link copied",copyFail:"Could not copy the link"});
Object.assign(EXTRA_I18N.es,{noSpins:"No te quedan giros. ¡Reclamá el bono diario!",bonusClaimed:"Ya reclamaste el bono de hoy",claimStatus:"PREMIO RECIBIDO: +30 GIROS",channelTask:"Suscribite y tocá «Verificar suscripción»",chatTask:"Unite al chat y tocá «Verificar participación»",botTask:"Entrá al bot y tocá «Reclamar 30 giros»",claimed:"YA RECLAMADO",received:"RECIBIDO ✓",rewardAdded:"Premio acreditado: +30 giros",alreadyReward:"Este premio ya fue reclamado",checkFail:"No se pudo verificar la suscripción",comeTomorrow:"Volvé mañana por un nuevo bono",bonusStreak:"Mantené la racha para llegar hasta 65 giros",copied:"Se copió el enlace de referido",copyFail:"No se pudo copiar el enlace"});


Object.assign(EXTRA_I18N.ru,{lines:"ЛИНИИ",three:"ПЯТЬ",brand:"SLOTS CLUB",jackpot:"✦ 5 ПОБЕДНЫХ ЛИНИЙ ✦",live:"● LIVE",pointsWins:"ТВОИ ВЫИГРЫШИ",spinButton:"SPIN",ruleMatch:"СОВПАДЕНИЕ ТРЁХ СИМВОЛОВ НА ЛИНИИ — ПОБЕДА",ladder:"День 1 — 20 · День 2 — 25 · День 3 — 30 · День 4 — 35 · День 5 — 40 · День 6 — 45 · День 7 — 50 · День 8 — 55 · День 9 — 60 · День 10+ — 65 спинов",channelPrompt:"Подпишись и нажми «Проверить подписку»",chatPrompt:"Вступи в чат и нажми «Проверить участие»"});
Object.assign(EXTRA_I18N.en,{lines:"LINES",three:"FIVE",brand:"SLOTS CLUB",jackpot:"✦ 5 WINNING LINES ✦",live:"● LIVE",pointsWins:"YOUR WINNINGS",spinButton:"SPIN",ruleMatch:"MATCH THREE SYMBOLS ON A PAYLINE TO WIN",ladder:"Day 1 — 20 · Day 2 — 25 · Day 3 — 30 · Day 4 — 35 · Day 5 — 40 · Day 6 — 45 · Day 7 — 50 · Day 8 — 55 · Day 9 — 60 · Day 10+ — 65 spins",channelPrompt:"Subscribe, then tap “Check subscription”",chatPrompt:"Join the chat, then tap “Check membership”"});
Object.assign(EXTRA_I18N.es,{lines:"LÍNEAS",three:"CINCO",brand:"SLOTS CLUB",jackpot:"✦ 5 LÍNEAS GANADORAS ✦",live:"● EN VIVO",pointsWins:"TUS PREMIOS",spinButton:"GIRAR",ruleMatch:"ALINEÁ TRES SÍMBOLOS EN UNA LÍNEA PARA GANAR",ladder:"Día 1 — 20 · Día 2 — 25 · Día 3 — 30 · Día 4 — 35 · Día 5 — 40 · Día 6 — 45 · Día 7 — 50 · Día 8 — 55 · Día 9 — 60 · Día 10+ — 65 giros",channelPrompt:"Suscribite y tocá «Verificar suscripción»",chatPrompt:"Unite al chat y tocá «Verificar participación»"});


Object.assign(EXTRA_I18N.ru,{loader:"ЗАГРУЗКА ИГРЫ",heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",spinLeft:"ОСТАЛОСЬ: {n} СПИНОВ",freeSpins:"БЕСПЛАТНЫХ СПИНОВ",soundEnabled:"Звук включён",soundDisabled:"Звук выключен",vibEnabled:"Вибрация включена",vibDisabled:"Вибрация выключена",avatar:"Аватар",vipActive:"VIP АКТИВЕН",vipMultiplier:"Постоянный множитель ×2",purchased:"КУПЛЕНО",openTelegramPay:"Открой игру в Telegram, чтобы оплатить Stars",vipActivated:"VIP активирован! Перезапусти игру.",paymentSuccess:"Оплата прошла! Спины скоро появятся.",alreadyClaimed:"УЖЕ ПОЛУЧЕНО",bonusToday:"Бонус уже получен сегодня",todaySpins:"Сегодня: +{n} спинов",receivedSpins:"Получено: +{n} спинов",claimButton:"ЗАБРАТЬ БОНУС",checkSubscription:"ПРОВЕРИТЬ ПОДПИСКУ",checkMembership:"ПРОВЕРИТЬ УЧАСТИЕ",claim30Button:"ЗАБРАТЬ 30 СПИНОВ",loading:"ЗАГРУЗКА…",copy:"КОПИРОВАТЬ",errorBonus:"Не удалось загрузить бонус",errorReferrals:"Не удалось загрузить рефералов",errorStats:"Не удалось загрузить статистику",refCopied:"Реферальная ссылка скопирована",refCopyFail:"Не удалось скопировать ссылку",noSpins:"Нет спинов. Забери ежедневный бонус!",bonusReceived:"Ежедневный бонус уже получен",comeBack:"Возвращайся завтра за новым бонусом",nextBonus:xt("nextBonus"),dayWord:"ДНЕЙ",dayWordSingular:"ДЕНЬ"});
Object.assign(EXTRA_I18N.en,{loader:"LOADING GAME",heroEyebrow:"WELCOME TO THE CLUB",spinLeft:"LEFT: {n} SPINS",freeSpins:"FREE SPINS",soundEnabled:"Sound on",soundDisabled:"Sound off",vibEnabled:"Vibration on",vibDisabled:"Vibration off",avatar:"Avatar",vipActive:"VIP ACTIVE",vipMultiplier:"Permanent ×2 multiplier",purchased:"PURCHASED",openTelegramPay:"Open the game in Telegram to pay with Stars",vipActivated:"VIP activated! Restart the game.",paymentSuccess:"Payment successful! Spins will appear shortly.",alreadyClaimed:"ALREADY CLAIMED",bonusToday:"Today's bonus has already been claimed",todaySpins:"Today: +{n} spins",receivedSpins:"Received: +{n} spins",claimButton:"CLAIM BONUS",checkSubscription:"CHECK SUBSCRIPTION",checkMembership:"CHECK MEMBERSHIP",claim30Button:"CLAIM 30 SPINS",loading:"LOADING…",copy:"COPY",errorBonus:"Could not load the bonus",errorReferrals:"Could not load referrals",errorStats:"Could not load statistics",refCopied:"Referral link copied",refCopyFail:"Could not copy the link",noSpins:"No spins left. Claim your daily bonus!",bonusReceived:"Today's daily bonus has already been claimed",comeBack:"Come back tomorrow for a new bonus",nextBonus:"Great! Your next bonus will be bigger if you return tomorrow.",dayWord:"DAYS",dayWordSingular:"DAY"});
Object.assign(EXTRA_I18N.es,{loader:"CARGANDO EL JUEGO",heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",spinLeft:"TE QUEDAN: {n} GIROS",freeSpins:"GIROS GRATIS",soundEnabled:"Sonido activado",soundDisabled:"Sonido desactivado",vibEnabled:"Vibración activada",vibDisabled:"Vibración desactivada",avatar:"Avatar",vipActive:"VIP ACTIVO",vipMultiplier:"Multiplicador permanente ×2",purchased:"COMPRADO",openTelegramPay:"Abrí el juego en Telegram para pagar con Stars",vipActivated:"¡VIP activado! Reiniciá el juego.",paymentSuccess:"¡Pago realizado! Los giros aparecerán en breve.",alreadyClaimed:"YA RECLAMADO",bonusToday:"Ya reclamaste el bono de hoy",todaySpins:"Hoy: +{n} giros",receivedSpins:"Recibiste: +{n} giros",claimButton:"RECLAMAR BONO",checkSubscription:"VERIFICAR SUSCRIPCIÓN",checkMembership:"VERIFICAR PARTICIPACIÓN",claim30Button:"RECLAMAR 30 GIROS",loading:"CARGANDO…",copy:"COPIAR",errorBonus:"No se pudo cargar el bono",errorReferrals:"No se pudieron cargar los referidos",errorStats:"No se pudieron cargar las estadísticas",refCopied:"Se copió el enlace de referido",refCopyFail:"No se pudo copiar el enlace",noSpins:"No te quedan giros. ¡Reclamá el bono diario!",bonusReceived:"Ya reclamaste el bono diario de hoy",comeBack:"Volvé mañana por un nuevo bono",nextBonus:"¡Buenísimo! Tu próximo bono será mayor si volvés mañana.",dayWord:"DÍAS",dayWordSingular:"DÍA"});



Object.assign(EXTRA_I18N.ru,{heroEyebrow:"ДОБРО ПОЖАЛОВАТЬ В КЛУБ",spinWord:"СПИНОВ",loader:"ЗАГРУЗКА ИГРЫ"});
Object.assign(EXTRA_I18N.en,{heroEyebrow:"WELCOME TO THE CLUB",spinWord:"SPINS",loader:"LOADING GAME"});
Object.assign(EXTRA_I18N.es,{heroEyebrow:"TE DAMOS LA BIENVENIDA AL CLUB",spinWord:"GIROS",loader:"CARGANDO EL JUEGO"});


Object.assign(EXTRA_I18N.ar ||= {},{shopDesc:"اشحن رصيد اللفات أو فعّل VIP بمضاعف دائم ×2.",payLegal:"تتم المدفوعات عبر Telegram Stars. تُضاف اللفات وعضوية VIP بعد تأكيد الدفع.",bonusTitle:"المكافآت والمهام",bonusDesc:"احصل على اللفات اليومية وأكمل المهام لمرة واحدة.",streak:"سلسلتك:",daily:"المكافأة اليومية",claim:"احصل على المكافأة",subscribe:"اشترك في القناة",subscribe2:"اشترك في القناة الثانية",join:"انضم إلى الدردشة",bot:"انتقل إلى البوت",oneTime:"مهمة لمرة واحدة · يمكن الحصول على المكافأة مرة واحدة فقط",invite:"ادعُ صديقاً",profileTitle:"ملفي الشخصي",profileDesc:"اختر قسماً",stats:"الإحصائيات",referrals:"إحالاتي",rules:"القواعد",topTitle:"أفضل اللاعبين",all:"كل الوقت",month:"هذا الشهر",week:"هذا الأسبوع",copy:"نسخ",shopHeading:"متجر اللفات",vipForever:"👑 VIP مدى الحياة",vipDesc:"×2 لجميع المكاسب · تمييز ذهبي للملف في قائمة المتصدرين · مدى الحياة",pack:"حزمة لفات",discount5:"خصم 5%",discount10:"خصم 10%",discount15:"خصم 15%",discount20:"خصم 20%",dailyLegal:"حافظ على سلسلة الدخول لتحصل على ما يصل إلى 65 لفة يومياً.",goChannel:"انتقل إلى القناة ↗",goChat:"انتقل إلى الدردشة ↗",goBot:"انتقل إلى البوت ↗",check:"تحقق من الاشتراك",checkJoin:"تحقق من الانضمام",claim30:"احصل على 30 لفة",refTitle:"إحالاتي",statsTitle:"إحصائياتي",rulesTitle:"قواعد اللعبة",periodLabel:"فترة الترتيب",channelTask:"اشترك ثم اضغط «تحقق من الاشتراك»",chatTask:"انضم إلى الدردشة ثم اضغط «تحقق من الانضمام»",botTask:"انتقل إلى البوت ثم اضغط «احصل على 30 لفة»",claimStatus:"تم استلام المكافأة: +30 لفة",yourPlayers:"اللاعبون لديك",invited:"المدعوون",active:"النشطون",earned:"المكتسب",activity:"مكافأة النشاط",nextReward:"المكافأة التالية",noPlayers:"لم تتم دعوة أي لاعبين بعد",statsSpins:"اللفات المتبقية",statsTotal:"إجمالي اللفات",statsWins:"اللفات الرابحة",statsWon:"إجمالي المكاسب",statsBiggest:"أكبر مكسب",heroEyebrow:"مرحباً بك في النادي",pointsWins:"مكاسبك",jackpot:"✦ 5 خطوط رابحة ✦",storeEyebrow:"المتجر",bonusEyebrow:"المكافآت والمهام",ladder:"اليوم 1 — 20 · اليوم 2 — 25 · اليوم 3 — 30 · اليوم 4 — 35 · اليوم 5 — 40 · اليوم 6 — 45 · اليوم 7 — 50 · اليوم 8 — 55 · اليوم 9 — 60 · اليوم 10+ — 65 لفة",spinWord:"لفات",received:"تم الاستلام ✓",claimed:"تم الاستلام بالفعل",todaySpins:"اليوم: +{n} لفة",bonusToday:"تم استلام مكافأة اليوم بالفعل",comeTomorrow:"عد غداً للحصول على مكافأة جديدة",vipActive:"VIP مفعّل",vipMultiplier:"مضاعف دائم ×2",purchased:"تم الشراء",unknownProduct:"منتج غير معروف",subscribeFirst:"اشترك في القناة أولاً ثم اضغط «تحقق من الاشتراك».",noSpins:"لا توجد لفات متبقية. احصل على المكافأة اليومية!",bonusClaimed:"تم استلام مكافأة اليوم بالفعل",rewardAdded:"تمت إضافة المكافأة: +30 لفة",alreadyReward:"تم استلام هذه المكافأة بالفعل",checkFail:"تعذر التحقق من الاشتراك",copied:"تم نسخ رابط الإحالة",copyFail:"تعذر نسخ الرابط",loader:"جارٍ تحميل اللعبة…",spinLeft:"اللفات المتبقية: {n}",freeSpins:"لفات مجانية",soundEnabled:"الصوت مفعّل",soundDisabled:"الصوت متوقف",vibEnabled:"الاهتزاز مفعّل",vibDisabled:"الاهتزاز متوقف",avatar:"الصورة الشخصية",dayWord:"أيام",dayWordSingular:"يوم"});
Object.assign(EXTRA_I18N.zh ||= {},{shopDesc:"充值旋转次数，或解锁永久 ×2 倍率 VIP。",payLegal:"通过 Telegram Stars 支付。付款确认后发放旋转次数和 VIP。",bonusTitle:"奖励与任务",bonusDesc:"领取每日旋转次数并完成一次性任务。",streak:"连续签到：",daily:"每日奖励",claim:"领取奖励",subscribe:"订阅频道",subscribe2:"订阅第二个频道",join:"加入我们的聊天",bot:"访问我们的机器人",oneTime:"一次性任务 · 奖励只能领取一次",invite:"邀请好友",profileTitle:"我的资料",profileDesc:"选择一个栏目",stats:"统计",referrals:"我的邀请",rules:"规则",topTitle:"最佳玩家",all:"总榜",month:"本月",week:"本周",copy:"复制",shopHeading:"旋转商店",vipForever:"👑 永久 VIP",vipDesc:"所有奖金 ×2 · 排行榜金色资料标识 · 永久有效",pack:"旋转次数套餐",discount5:"优惠 5%",discount10:"优惠 10%",discount15:"优惠 15%",discount20:"优惠 20%",dailyLegal:"保持连续签到，每日奖励最高可达 65 次旋转。",goChannel:"前往频道 ↗",goChat:"前往聊天 ↗",goBot:"前往机器人 ↗",check:"检查订阅",checkJoin:"检查加入状态",claim30:"领取 30 次旋转",refTitle:"我的邀请",statsTitle:"我的统计",rulesTitle:"游戏规则",periodLabel:"排行榜周期",channelTask:"订阅后点击“检查订阅”",chatTask:"加入聊天后点击“检查加入状态”",botTask:"访问机器人后点击“领取 30 次旋转”",claimStatus:"已获得奖励：+30 次旋转",yourPlayers:"你的玩家",invited:"已邀请",active:"活跃",earned:"已获得",activity:"活跃奖励",nextReward:"下一个奖励",noPlayers:"还没有邀请玩家",statsSpins:"剩余旋转次数",statsTotal:"总旋转次数",statsWins:"获胜次数",statsWon:"总奖金",statsBiggest:"最大奖金",heroEyebrow:"欢迎加入俱乐部",pointsWins:"你的奖金",jackpot:"✦ 5条获胜线 ✦",storeEyebrow:"商店",bonusEyebrow:"奖励与任务",ladder:"第1天 — 20 · 第2天 — 25 · 第3天 — 30 · 第4天 — 35 · 第5天 — 40 · 第6天 — 45 · 第7天 — 50 · 第8天 — 55 · 第9天 — 60 · 第10天及以后 — 65次旋转",spinWord:"次旋转",received:"已领取 ✓",claimed:"已领取",todaySpins:"今天：+{n} 次旋转",bonusToday:"今天的奖励已领取",comeTomorrow:"明天再来领取新奖励",vipActive:"VIP 已激活",vipMultiplier:"永久倍率 ×2",purchased:"已购买",unknownProduct:"未知商品",subscribeFirst:"请先订阅频道，然后点击“检查订阅”。",noSpins:"旋转次数不足。领取每日奖励吧！",bonusClaimed:"今天的奖励已经领取",rewardAdded:"奖励已到账：+30 次旋转",alreadyReward:"此奖励已领取",checkFail:"无法验证订阅",copied:"邀请链接已复制",copyFail:"无法复制链接",loader:"游戏加载中…",spinLeft:"剩余旋转：{n}",freeSpins:"免费旋转",soundEnabled:"声音已开启",soundDisabled:"声音已关闭",vibEnabled:"振动已开启",vibDisabled:"振动已关闭",avatar:"头像",dayWord:"天",dayWordSingular:"天"});
function localizeExtended(){
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(key)el.textContent=xt(key);});
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{const key=el.dataset.i18nHtml;if(key)el.innerHTML=xt(key);});
 document.querySelectorAll("[data-i18n-title]").forEach(el=>{const key=el.dataset.i18nTitle;if(key)el.title=xt(key);});
 const text=(selector,key)=>{const el=document.querySelector(selector);if(el)el.textContent=xt(key);};
 const html=(selector,key)=>{const el=document.querySelector(selector);if(el)el.innerHTML=xt(key);};
 text(".loader-caption span","loader");text(".hero .eyebrow","heroEyebrow");text(".points-panel span","pointsWins");text(".machine-top>span","jackpot");
 text(".payline-legend span:first-child","lines");text(".payline-legend span:last-child","three");
 text("#points-modal .eyebrow","storeEyebrow");html("#points-modal h2","shopHeading");text("#points-modal .muted","shopDesc");text("#points-modal .legal","payLegal");
 text("#bonus-modal .eyebrow","bonusEyebrow");html("#bonus-modal h2","bonusTitle");text("#bonus-modal .muted","bonusDesc");
 updateBonusStreak($("bonus-streak")?.textContent||0);
 html(".referral-invite-card p","refExplain");
 const referralInput=$("bonus-referral-link");if(referralInput&&referralInput.value==="ЗАГРУЗКА ССЫЛКИ")referralInput.value=xt("loading");
 text(".bonus-daily-label","daily");text("#bonus-claim","claim");text("#bonus-status","bonusStatus");text(".bonus-ladder","ladder");
 Object.assign(EXTRA_I18N.ru ||= {},{"gramTaskTitle":"ПОДПИШИСЬ НА GRAM PRICE","gramTaskGo":"ПЕРЕЙТИ В КАНАЛ ↗","gramTaskCheck":"ПРОВЕРИТЬ ПОДПИСКУ","gramTaskDone":"ПОЛУЧЕНО ✓","gramTaskPrompt":"Подпишись на канал и проверь подписку","gramTaskReceived":"Награда уже получена","gramTaskSuccess":"Подписка подтверждена! Начислено +30 спинов"});
Object.assign(EXTRA_I18N.en ||= {},{"gramTaskTitle":"SUBSCRIBE TO GRAM PRICE","gramTaskGo":"OPEN CHANNEL ↗","gramTaskCheck":"CHECK SUBSCRIPTION","gramTaskDone":"CLAIMED ✓","gramTaskPrompt":"Subscribe to the channel and verify your subscription","gramTaskReceived":"Reward already claimed","gramTaskSuccess":"Subscription verified! +30 spins added"});
Object.assign(EXTRA_I18N.es ||= {},{"gramTaskTitle":"SUSCRIBITE A GRAM PRICE","gramTaskGo":"IR AL CANAL ↗","gramTaskCheck":"VERIFICAR SUSCRIPCIÓN","gramTaskDone":"RECIBIDO ✓","gramTaskPrompt":"Suscribite al canal y verificá tu suscripción","gramTaskReceived":"La recompensa ya fue reclamada","gramTaskSuccess":"¡Suscripción verificada! Se acreditaron +30 giros"});
Object.assign(EXTRA_I18N.ar ||= {},{"gramTaskTitle":"اشترك في GRAM PRICE","gramTaskGo":"افتح القناة ↗","gramTaskCheck":"تحقق من الاشتراك","gramTaskDone":"تم الاستلام ✓","gramTaskPrompt":"اشترك في القناة ثم تحقق من اشتراكك","gramTaskReceived":"تم استلام المكافأة بالفعل","gramTaskSuccess":"تم التحقق من الاشتراك! تمت إضافة 30 لفة"});
Object.assign(EXTRA_I18N.zh ||= {},{"gramTaskTitle":"订阅 GRAM PRICE","gramTaskGo":"打开频道 ↗","gramTaskCheck":"检查订阅","gramTaskDone":"已领取 ✓","gramTaskPrompt":"订阅频道后验证订阅状态","gramTaskReceived":"奖励已领取","gramTaskSuccess":"订阅验证成功！已增加 30 次旋转"});
const taskTitles=["subscribe","subscribe2","join","bot"];
 document.querySelectorAll(".bonus-task-card").forEach((card,i)=>{const title=card.querySelector(".bonus-task-heading b"),note=card.querySelector(".bonus-task-heading small"),link=card.querySelector(".bonus-channel-link");if(title)title.textContent=xt(taskTitles[i]||"subscribe");if(note)note.textContent=xt("oneTime");if(link)link.textContent=xt(i===0?"goChannel":i===1?"goChannel":i===2?"goChat":"goBot");});
 [["#channel-task-claim","checkSubscription"],["#private-channel-task-claim","checkSubscription"],["#chat-task-claim","checkMembership"],["#bot-task-claim","claim30Button"],["#channel-task-status","channelTask"],["#private-channel-task-status","channelTask"],["#chat-task-status","chatTask"],["#bot-task-status","botTask"],[".referral-invite-title","invite"],["#bonus-referral-copy","copy"]].forEach(([sel,key])=>text(sel,key));
 text("#top-modal .eyebrow","leader");html("#top-modal h2","topTitle");text("#top-modal .muted","topDesc");
 document.querySelectorAll("[data-top-period]").forEach(b=>{b.textContent=xt(b.dataset.topPeriod==="all"?"all":b.dataset.topPeriod);});
 text("#profile-modal .eyebrow","profileEyebrow");html("#profile-modal h2","profileTitle");text("#profile-modal .muted","profileDesc");
 text("#profile-stats span","stats");text("#profile-referrals span","referrals");text("#profile-rules span","rules");
 html("#referrals-modal h2","refTitle");html("#stats-modal h2","statsTitle");html("#rules-modal h2","rulesTitle");
 const rulesAlt=["cherry","lemon","grape","clover","bell","diamond","Vapurr","joker"];document.querySelectorAll(".rules-symbol img").forEach((img,i)=>{if(rulesAlt[i])img.alt=xt(rulesAlt[i]);});
 const periodLabel=document.querySelector(".top-period-tabs");if(periodLabel)periodLabel.setAttribute("aria-label",xt("periodLabel"));
 document.querySelectorAll(".shop-offer").forEach(el=>{const code=el.dataset.product;const b=el.querySelector("b"),small=el.querySelector("small");if(code==="vip"){if(b)b.textContent=xt("vipForever");if(small)small.textContent=xt("vipDesc");}else{const count=code?.split("_")[1];if(b)b.textContent=(count||"")+" "+xt("spinWord");if(small)small.textContent=xt(code==="spins_100"?"pack":code==="spins_200"?"discount5":code==="spins_300"?"discount10":code==="spins_400"?"discount15":"discount20");}});
 const copy=$("referrals-copy");if(copy)copy.textContent=xt("copy");
}
function updateBonusStreak(value){const wrap=document.querySelector(".bonus-streak");if(!wrap)return;const number=Number(value)||0;if(wrap.firstChild)wrap.firstChild.nodeValue=xt("streak")+" ";const count=$("bonus-streak");if(count)count.textContent=fmt(number);if(wrap.lastChild&&wrap.lastChild.nodeType===3)wrap.lastChild.nodeValue=" "+xt(number===1?"dayWordSingular":"dayWord");}
function setLanguage(value){if(!["ru","en","es","ar","zh"].includes(value))return;language=value;localStorage.setItem("giftgame-language",value);applyLanguage();}

let spins=0,points=0,busy=false,vipActive=false;
let soundEnabled=localStorage.getItem("giftgame-sound")!=="0",vibrationEnabled=localStorage.getItem("giftgame-vibration")!=="0",audioContext=null,spinSoundTimer=null;
function vibrate(pattern){if(!vibrationEnabled)return;try{tg?.HapticFeedback?.impactOccurred("medium");}catch{}if(navigator.vibrate)navigator.vibrate(pattern);}
function refreshUtilityButtons(){const s=$("sound-toggle"),v=$("vibration-toggle");if(s){s.textContent=soundEnabled?"🔊":"🔇";s.classList.toggle("muted",!soundEnabled);s.setAttribute("aria-label",soundEnabled?xt("soundEnabled"):xt("soundDisabled"));s.title=soundEnabled?xt("soundEnabled"):xt("soundDisabled");}if(v){v.textContent=vibrationEnabled?"📳":"📴";v.classList.toggle("muted",!vibrationEnabled);v.setAttribute("aria-label",vibrationEnabled?xt("vibEnabled"):xt("vibDisabled"));v.title=vibrationEnabled?xt("vibEnabled"):xt("vibDisabled");}}
function audio(){
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx)return null;
 if(!audioContext)audioContext=new Ctx();
 if(audioContext.state==="suspended")audioContext.resume();
 return audioContext;
}
function tone(freq,duration=.09,type="sine",volume=.045,delay=0){
 if(!soundEnabled)return;
 const ctx=audio();if(!ctx)return;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay;
 osc.type=type;osc.frequency.setValueAtTime(freq,start);
 gain.gain.setValueAtTime(.0001,start);
 gain.gain.exponentialRampToValueAtTime(volume,start+.012);
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(gain);gain.connect(ctx.destination);
 osc.start(start);osc.stop(start+duration+.02);
}
function noiseBurst(duration=.12,volume=.035,filterFreq=1800,delay=0){
 if(!soundEnabled)return;
 const ctx=audio();if(!ctx)return;
 const length=Math.max(1,Math.floor(ctx.sampleRate*duration));
 const buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
 for(let i=0;i<length;i++)data[i]=Math.random()*2-1;
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),start=ctx.currentTime+delay;
 source.buffer=buffer;filter.type="lowpass";filter.frequency.setValueAtTime(filterFreq,start);
 gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume,start+.008);
 gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
 source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);
 source.start(start);source.stop(start+duration+.015);
}
function startSpinSound(){
 stopSpinSound();
 if(!soundEnabled)return;
 tone(92,.42,"sawtooth",.018);
 noiseBurst(.38,.022,520,.015);
 let n=0;
 spinSoundTimer=setInterval(()=>{
  if(!soundEnabled){stopSpinSound();return;}
  const step=n++%4;
  tone(145+step*13,.035,"triangle",.012);
  noiseBurst(.025,.009,2400);
 },82);
}
function stopSpinSound(){if(spinSoundTimer){clearInterval(spinSoundTimer);spinSoundTimer=null;}}
function stopClickSound(){
 // Heavy, short mechanical reel-lock with a bright metal tick.
 noiseBurst(.075,.052,950,.0);
 tone(118,.105,"sine",.075);
 tone(1850,.035,"square",.018,.018);
 tone(920,.055,"sine",.025,.035);
}
function winSound(){
 // Premium coin cascade: warm bell notes, layered shimmer and falling coins.
 [659,784,988,1318].forEach((f,i)=>{
  tone(f,.34,"sine",.052,i*.105);
  tone(f*2,.19,"triangle",.018,i*.105+.025);
 });
 [0,.16,.32,.48].forEach((d,i)=>{
  noiseBurst(.16,.025,4200,d);
  tone(2100+i*260,.12,"sine",.018,d+.025);
 });
}
function loseSound(){
 tone(196,.28,"sine",.035);
 tone(147,.34,"triangle",.026,.16);
 noiseBurst(.12,.012,650,.08);
}

const fmt=n=>new Intl.NumberFormat(language==="es"?"es-AR":language==="en"?"en-US":language==="ar"?"ar":language==="zh"?"zh-CN":"ru-RU").format(n);
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function toast(message){
 const el=$("toast");
 if(!el)return;
 el.textContent=message;
 el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),2600);
}
function rewardToast(amount){
 const el=$("toast");if(!el)return;
 el.classList.remove("show");el.classList.add("reward-toast");
 el.textContent="🎁  +"+fmt(amount)+" "+xt("freeSpins")+"!";
 requestAnimationFrame(()=>el.classList.add("show"));
 clearTimeout(el._rewardTimer);el._rewardTimer=setTimeout(()=>{el.classList.remove("show","reward-toast");},3600);
}
function render(){
 const vipBadge=$("player-vip-badge");if(vipBadge)vipBadge.hidden=!vipActive;
 $("balance").textContent=fmt(spins);
 $("points").textContent=fmt(points);
 const spinCountLabel=$("spin").querySelector("small");
 if(spinCountLabel)spinCountLabel.textContent=xt("spinLeft").replace("{n}",fmt(spins));
 $("spin").disabled=busy||spins<1;
}
async function api(path,body){
 const response=await fetch(path,{
  method:body?"POST":"GET",
  headers:{"Content-Type":"application/json","X-Telegram-Init-Data":tg?.initData||""},
  body:body?JSON.stringify(body):undefined
 });
 const data=await response.json().catch(()=>({error:tr("server")}));
 if(!response.ok){const errors={"Неизвестный товар":"unknownProduct","Сначала подпишись на канал, затем нажми «Проверить подписку».":"subscribeFirst","Ежедневный бонус уже получен":"bonusClaimed","Бонус уже получен. Обнови экран.":"bonusClaimed","Некорректный запрос спина":"badSpinRequest","Недостаточно спинов":"noSpins","Этот запрос спина уже использован. Повтори попытку.":"spinAlreadyUsed","Внутренняя ошибка сервера":"server"};throw new Error(errors[data.error]?xt(errors[data.error]):data.error||tr("request"));}
 return data;
}
async function init(){
 const user=tg?.initDataUnsafe?.user;
 const fullName=[user?.first_name,user?.last_name].filter(Boolean).join(" ").trim();
 $("player-name").textContent=fullName||user?.username||"PLAYER";
 const avatar=$("player-avatar");
 if(avatar&&user?.photo_url){
  const photo=document.createElement("img");
  photo.src=user.photo_url;
  photo.alt=xt("avatar");
  photo.referrerPolicy="no-referrer";
  photo.onerror=()=>{photo.remove();avatar.textContent="♛";};
  avatar.textContent="";
  avatar.appendChild(photo);
 }
 try{
  const data=await api("/api/me");
  spins=data.spins;points=data.points;vipActive=!!data.vip;
  render();
  const startParam=tg?.initDataUnsafe?.start_param||new URLSearchParams(window.location.search).get("startapp")||"";
  const referralMatch=startParam.match(/^ref_(\d{1,24})$/);
  try{const referral=await api("/api/referral/register",referralMatch?{referrerId:referralMatch[1]}:{});if(referral.rewarded){spins=referral.spins;render();rewardToast(30);}}catch(error){console.warn("Referral registration:",error.message);}
  if(data.rewardSpins>0)rewardToast(data.rewardSpins);
 }catch(error){
  $("balance").textContent="—";
  toast(tr("openTelegram"));
 }
}
function randomSymbol(){return symbols[Math.floor(Math.random()*symbols.length)];}
const SNOOP_CLUB_DAWG_STATIC_SRC="https://cdn.changes.tg/gifts/models/Snoop%20Dogg/png/Club%20Dawg.png?v=giftgame-snoop-club-dawg-20261204-1";
const SNOOP_CLUB_DAWG_ANIM_SRC="https://cdn.changes.tg/gifts/models/Snoop%20Dogg/Club%20Dawg.tgs?v=giftgame-snoop-club-dawg-20261204-1";
const EARLY_ADOPTER_STATIC_SRC="https://tg.me/api/media/gift-art/jollychimp/model.9N68TU7l0Q_zlH-_E_xt8BuEQXiPWrb6_FFS-_nKw2FDZkzIjYojKl-mW_I9JfnB.webp";
 const EARLY_ADOPTER_ANIM_SRC="https://cdn.changes.tg/gifts/models/Jolly%20Chimp/Early%20Adopter.tgs";
 const MALIBU_STATIC_SRC="https://tg.me/api/media/gift-art/toybear/model.I_2hFF6OTR2pJtJDHo51CH1qUxOllR2pQCe1K_82SI25O6Y4KuLJV_dJs8KmYgFC.webp";
 const MALIBU_ANIM_SRC="https://cdn.changes.tg/gifts/models/Toy%20Bear/Malibu.tgs";
 const FROGWAVE_STATIC_SRC="https://cdn.changes.tg/gifts/models/Kissed%20Frog/png/Frogwave.png?v=giftgame-frogwave-fullart-20261204-9";
 const FROGWAVE_ANIM_SRC="https://cdn.changes.tg/gifts/models/Kissed%20Frog/Frogwave.tgs";
 const VAPURR_STATIC_SRC="https://cdn.changes.tg/gifts/models/Scared%20Cat/png/Vapurr.png?v=giftgame-vapurr-fullart-20261204-9";
const VAPURR_ANIM_SRC="https://cdn.changes.tg/gifts/models/Scared%20Cat/Vapurr.tgs";
const ROAD_APE_STATIC_SRC="https://cdn.changes.tg/gifts/models/Low%20Rider/png/Road%20Ape.png?v=giftgame-road-ape-20261204-3";
const ROAD_APE_ANIM_SRC="https://cdn.changes.tg/gifts/models/Low%20Rider/Road%20Ape.tgs?v=giftgame-road-ape-20261204-1";
const APHRODITE_STATIC_SRC="https://cdn.changes.tg/gifts/models/Heroic%20Helmet/png/Aphrodite.png?v=giftgame-aphrodite-20261204-1";
const APHRODITE_ANIM_SRC="https://cdn.changes.tg/gifts/models/Heroic%20Helmet/Aphrodite.tgs?v=giftgame-aphrodite-20261204-1";
function symbolHTML(symbol){
 const raw=String(symbol??"").trim();
 const key=raw.replace(/\uFE0F/g,"").trim();
 if(key==="🍒")return '<img class="reel-symbol-image cherry-symbol-image snoop-club-dawg-symbol-image" src="'+SNOOP_CLUB_DAWG_STATIC_SRC+'" data-static-src="'+SNOOP_CLUB_DAWG_STATIC_SRC+'" alt="Snoop Dogg Club Dawg">';
 if(key==="🍀")return '<img class="reel-symbol-image clover-symbol-image frogwave-symbol-image" src="'+FROGWAVE_STATIC_SRC+'" data-static-src="'+FROGWAVE_STATIC_SRC+'" alt="Frogwave">';
  if(key==="🍇")return '<img class="reel-symbol-image grape-symbol-image malibu-symbol-image" src="'+MALIBU_STATIC_SRC+'" data-static-src="'+MALIBU_STATIC_SRC+'" alt="Toy Bear Malibu">';
  if(key==="🍋")return '<img class="reel-symbol-image lemon-symbol-image early-adopter-symbol-image" src="'+EARLY_ADOPTER_STATIC_SRC+'" data-static-src="'+EARLY_ADOPTER_STATIC_SRC+'" alt="Jolly Chimp Early Adopter">';
  if(key==="🃏")return '<img class="reel-symbol-image joker-symbol-image" src="https://api.changes.tg/model/Resistance%20Dog/VPN.png" alt="Resistance Dog VPN">';
 if(raw==="7️⃣"||key==="7⃣")return '<img class="reel-symbol-image vapurr-symbol-image" src="'+VAPURR_STATIC_SRC+'" data-static-src="'+VAPURR_STATIC_SRC+'" alt="Vapurr">';
 if(key==="🔔")return '<img class="reel-symbol-image bell-symbol-image road-ape-symbol-image" src="'+ROAD_APE_STATIC_SRC+'" data-static-src="'+ROAD_APE_STATIC_SRC+'" alt="Road Ape">';
 if(key==="💎")return '<img class="reel-symbol-image helmet-symbol-image" src="'+APHRODITE_STATIC_SRC+'" data-static-src="'+APHRODITE_STATIC_SRC+'" alt="Aphrodite">';
 return key;
}
function cellsHTML(items){
 return items.map(symbol=>'<span class="reel-cell"><span class="symbol-pulse">'+symbolHTML(symbol)+'</span></span>').join("");
}
function setIdleReel(strip){
 if(strip._spinTimer){clearInterval(strip._spinTimer);strip._spinTimer=null;}
 strip.classList.remove("spinning","stopping");
 strip.innerHTML=cellsHTML([randomSymbol(),randomSymbol(),randomSymbol()]);
}
function startReels(){
 const strips=[];
 for(let i=0;i<3;i++){
  const strip=$("reel-"+i);
  // Keep the runway compact to reduce DOM/image work at spin start.
  const loop=Array.from({length:8},randomSymbol);
  strip.innerHTML=cellsHTML([...loop,...loop]);
  if(strip._spinAnimation){strip._spinAnimation.cancel();strip._spinAnimation=null;}
  strip.classList.remove("stopping");
  strip.style.transition="none";
  strip.style.transform="translate3d(0,0,0)";
  strip.style.animation="none";
  void strip.offsetHeight;
  strip.classList.add("spinning");
  strips.push(strip);

  // Ramp up from a visible, gentle start into a fast continuous reel loop.
  if(typeof strip.animate==="function"){
   const ramp=strip.animate(
    [
     {transform:"translate3d(0,0,0)"},
     {transform:"translate3d(0,-50%,0)"}
    ],
    {duration:640,easing:"cubic-bezier(.25,.02,.8,.6)",fill:"forwards"}
   );
   strip._spinAnimation=ramp;
   ramp.onfinish=()=>{
    if(strip._spinAnimation!==ramp||!strip.classList.contains("spinning"))return;
    const loopAnimation=strip.animate(
     [
      {transform:"translate3d(0,-50%,0)"},
      {transform:"translate3d(0,-100%,0)"}
     ],
     {duration:320,easing:"linear",iterations:Infinity}
    );
    strip._spinAnimation=loopAnimation;
    ramp.cancel();
   };
  }else{
   strip.style.animation="";
  }
 }
 return strips;
}
async function stopReel(strip,column){
 strip.classList.remove("spinning");
 strip.classList.add("stopping");
 if(strip._spinAnimation){strip._spinAnimation.cancel();strip._spinAnimation=null;}
 const sequence=Array.from({length:16},randomSymbol);
 sequence.push(...column,randomSymbol());
 strip.style.animation="none";
 strip.style.transition="none";
 strip.style.transform="translate3d(0,0,0)";
 strip.innerHTML=cellsHTML(sequence);
 void strip.offsetHeight;
 const cellHeight=strip.parentElement.getBoundingClientRect().height/3;
 const duration=1350;
 strip.style.transition="transform "+duration+"ms cubic-bezier(.12,.72,.12,1)";
 strip.style.transform="translate3d(0,"+(-16*cellHeight)+"px,0)";
 await wait(duration+80);
 // Commit the three server-result symbols as the reel's real DOM children.
 // This removes the 16-cell animation runway so later effects address rows 0..2.
 strip.style.transition="none";
 strip.style.transform="translate3d(0,0,0)";
 strip.innerHTML=cellsHTML(column);
 void strip.offsetHeight;
 strip.classList.remove("stopping");
 strip.style.transition="";
 vibrate(14);
}
// Telegram TGS renderer — Bodymovin cannot render this Telegram sticker.
let redoTgsPlayerPromise=null;
function getRedoTgsPlayer(){
 if(window.createGiftTgsPlayer)return Promise.resolve(window.createGiftTgsPlayer);
 if(!redoTgsPlayerPromise){
  redoTgsPlayerPromise=new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   script.type="module";
   script.src="/tlottie-runtime/tlottie-runtime.js?v=redo-tgs-runtime-1";
   script.onload=()=>typeof window.createGiftTgsPlayer==="function"?resolve(window.createGiftTgsPlayer):reject(new Error("TGS renderer API missing"));
   script.onerror=()=>reject(new Error("Could not load Telegram TGS renderer"));
   document.head.appendChild(script);
  }).catch(error=>{redoTgsPlayerPromise=null;throw error;});
 }
 return redoTgsPlayerPromise;
}

// Telegram WebViews can fire TGS "load" just before the canvas is attached.
// Wait for the actual canvas rather than dropping the winning-skin animation.
async function waitForTgsCanvas(layer,isCurrent){
 for(let attempt=0;attempt<45;attempt++){
  if(!isCurrent())return null;
  const canvas=layer.querySelector("canvas");
  if(canvas)return canvas;
  await new Promise(resolve=>requestAnimationFrame(resolve));
 }
 return null;
}

// Warm up the Telegram TGS renderer before the first winning spin.
let redoTgsWarmupStarted=false;
function warmRedoTgsRenderer(){
 if(redoTgsWarmupStarted)return;
 redoTgsWarmupStarted=true;
 fetch("/redo-animation.json?v=redo-original-telegram-tgs-1",{cache:"force-cache"}).catch(()=>{});
 /* Preload gift animations before the first winning spin, not at reveal time. */
 fetch(VAPURR_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
 fetch(APHRODITE_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
 fetch(ROAD_APE_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
  fetch(MALIBU_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
  fetch(FROGWAVE_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
  fetch(EARLY_ADOPTER_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
  fetch(SNOOP_CLUB_DAWG_ANIM_SRC,{mode:"cors",cache:"force-cache"}).catch(()=>{});
 getRedoTgsPlayer().then(createPlayer=>{
  const host=document.createElement("span");
  host.style.cssText="position:fixed;left:-10000px;top:-10000px;width:64px;height:64px;overflow:hidden;visibility:hidden;pointer-events:none;";
  document.body.appendChild(host);
  let instance;
  try{
   instance=createPlayer(host,{src:"/redo-animation.json?v=redo-original-telegram-tgs-1",loop:false,autoplay:false,forceRender:true});
   const finish=()=>{try{instance?.destroy?.();}catch{}host.remove();};
   instance.tlottie?.on("load",finish);
   instance.tlottie?.on("error",finish);
   window.setTimeout(finish,5000);
  }catch{host.remove();}
 }).catch(()=>{redoTgsWarmupStarted=false;});
}

function stopGiftAnimations(){
 stopVapurrAnimations();
 stopHelmetAnimations();
 stopRoadApeAnimations();
 document.querySelectorAll(".reel-cell.redo-animation-active").forEach(cell=>{
  if(cell._redoFallbackTimer){clearTimeout(cell._redoFallbackTimer);cell._redoFallbackTimer=null;}
  try{cell._redoDestroy?.();}catch{}
  cell._redoDestroy=null;
  cell._redoAnimation=null;
  cell.querySelector(".redo-animation-layer")?.remove();
  cell.classList.remove("redo-animation-active");
  const img=cell.querySelector("img.joker-symbol-image");
  if(img){img.hidden=false;img.style.opacity="1";img.style.removeProperty("transition");}
 });
}
function jokerDebug(message){
 let el=$("joker-debug-status");
 if(!el){
  el=document.createElement("div");
  el.id="joker-debug-status";
  el.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:99999;padding:10px 13px;border:1px solid rgba(255,255,255,.22);border-radius:12px;background:rgba(7,12,25,.96);color:#fff;font:600 12px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.4);pointer-events:none;";
  document.body.appendChild(el);
 }
 el.textContent="JOKER DEBUG: "+message;
 el.style.display="block";
 clearTimeout(el._hideTimer);
 el._hideTimer=window.setTimeout(()=>{el.style.display="none";},10000);
}
async function animateWinningGiftCells(grid,winningLines){
 stopVapurrAnimations();
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const jokerCells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").replace(/\uFE0F/g,"").trim()==="🃏")jokerCells.add(row+":"+col);
  }
 }
 if(!jokerCells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of jokerCells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   if(!cell)continue;
   const layer=document.createElement("span");
   layer.className="redo-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:9999;display:block;overflow:hidden;pointer-events:none;";
   const visualHost=cell.querySelector(".symbol-pulse")||cell;
   cell.style.position="relative";
   visualHost.style.position="relative";
   visualHost.style.isolation="isolate";
   visualHost.appendChild(layer);
   cell.classList.add("redo-animation-active");
   const img=cell.querySelector("img.joker-symbol-image");
   let handle=null,destroyPlayer=null,restored=false,started=false;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._redoFallbackTimer){clearTimeout(cell._redoFallbackTimer);cell._redoFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._redoAnimation=null;
    cell._redoDestroy=null;
    layer.remove();
    cell.classList.remove("redo-animation-active");
    if(img){img.hidden=false;img.style.opacity="1";img.style.removeProperty("transition");}
   };
   cell._redoFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:"/redo-animation.json?v=redo-original-telegram-tgs-1",loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._redoAnimation=handle;
    cell._redoDestroy=destroyPlayer;
    const player=handle;
    if(!player)throw new Error("TGS player instance was not created");
    player.on("load",async()=>{
     if(restored||cell._redoAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     if(img){img.hidden=false;img.style.transition="opacity 90ms linear";img.style.opacity="1";}
     const startAnimation=()=>{
      if(restored||cell._redoAnimation!==handle)return;
      player.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._redoAnimation!==handle)return;
       canvas.style.opacity="1";
       if(img){
        img.style.opacity="0";
        window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
       }
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    player.on("complete",restore);
    player.on("error",({error}={})=>{console.error("Telegram TGS renderer error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){stopGiftAnimations();console.error("Resistance Dog TGS animation failed:",error);}
}

function stopVapurrAnimations(){
 document.querySelectorAll(".reel-cell.vapurr-animation-active").forEach(cell=>{
  if(cell._vapurrFallbackTimer){clearTimeout(cell._vapurrFallbackTimer);cell._vapurrFallbackTimer=null;}
  try{cell._vapurrDestroy?.();}catch{}
  cell._vapurrDestroy=null;
  cell._vapurrAnimation=null;
  cell.querySelector(".vapurr-animation-layer")?.remove();
  cell.classList.remove("vapurr-animation-active");
  const img=cell.querySelector("img.vapurr-symbol-image");
  if(img){img.hidden=false;img.style.opacity="1";img.style.removeProperty("transition");}
 });
}
async function animateWinningVapurrCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   const symbol=String(grid?.[row]?.[col]??"").replace(/\\uFE0F/g,"").trim();
   if(symbol==="7️⃣"||symbol==="7⃣")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.vapurr-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="vapurr-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("vapurr-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._vapurrFallbackTimer){clearTimeout(cell._vapurrFallbackTimer);cell._vapurrFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._vapurrDestroy=null;
    cell._vapurrAnimation=null;
    layer.remove();
    cell.classList.remove("vapurr-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._vapurrFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:VAPURR_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._vapurrAnimation=handle;
    cell._vapurrDestroy=destroyPlayer;
    if(!handle)throw new Error("Vapurr TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._vapurrAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     /* Match the known-working Joker TGS startup sequence. */
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._vapurrAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._vapurrAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Vapurr TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Vapurr TGS animation failed:",error);}
}

function stopHelmetAnimations(){
 document.querySelectorAll(".reel-cell.helmet-animation-active").forEach(cell=>{
  if(cell._helmetFallbackTimer){clearTimeout(cell._helmetFallbackTimer);cell._helmetFallbackTimer=null;}
  try{cell._helmetDestroy?.();}catch{}
  cell._helmetDestroy=null;
  cell._helmetAnimation=null;
  cell.querySelector(".helmet-animation-layer")?.remove();
  cell.classList.remove("helmet-animation-active");
  const img=cell.querySelector("img.helmet-symbol-image");
  if(img){img.hidden=false;img.style.opacity="1";img.style.removeProperty("transition");}
 });
}
async function animateWinningHelmetCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="💎")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.helmet-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="helmet-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("helmet-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._helmetFallbackTimer){clearTimeout(cell._helmetFallbackTimer);cell._helmetFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._helmetDestroy=null;
    cell._helmetAnimation=null;
    layer.remove();
    cell.classList.remove("helmet-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._helmetFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:APHRODITE_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._helmetAnimation=handle;
    cell._helmetDestroy=destroyPlayer;
    if(!handle)throw new Error("Aphrodite TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._helmetAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._helmetAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._helmetAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Aphrodite TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Aphrodite TGS animation failed:",error);}
}

function stopRoadApeAnimations(){
 document.querySelectorAll(".reel-cell.road-ape-animation-active").forEach(cell=>{
  if(cell._roadApeFallbackTimer){clearTimeout(cell._roadApeFallbackTimer);cell._roadApeFallbackTimer=null;}
  try{cell._roadApeDestroy?.();}catch{}
  cell._roadApeDestroy=null;
  cell._roadApeAnimation=null;
  cell.querySelector(".road-ape-animation-layer")?.remove();
  cell.classList.remove("road-ape-animation-active");
  const img=cell.querySelector("img.road-ape-symbol-image");
  if(img){img.hidden=false;img.style.opacity="1";img.style.removeProperty("transition");}
 });
}
async function animateWinningRoadApeCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="🔔")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.road-ape-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="road-ape-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("road-ape-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._roadApeFallbackTimer){clearTimeout(cell._roadApeFallbackTimer);cell._roadApeFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._roadApeDestroy=null;
    cell._roadApeAnimation=null;
    layer.remove();
    cell.classList.remove("road-ape-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._roadApeFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:ROAD_APE_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._roadApeAnimation=handle;
    cell._roadApeDestroy=destroyPlayer;
    if(!handle)throw new Error("Road Ape TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._roadApeAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._roadApeAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._roadApeAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Road Ape TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Road Ape TGS animation failed:",error);}
}

async function animateWinningFrogwaveCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="🍀")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.frogwave-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="frogwave-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("frogwave-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._frogwaveFallbackTimer){clearTimeout(cell._frogwaveFallbackTimer);cell._frogwaveFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._frogwaveDestroy=null;
    cell._frogwaveAnimation=null;
    layer.remove();
    cell.classList.remove("frogwave-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._frogwaveFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:FROGWAVE_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._frogwaveAnimation=handle;
    cell._frogwaveDestroy=destroyPlayer;
    if(!handle)throw new Error("Frogwave TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._frogwaveAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._frogwaveAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._frogwaveAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Frogwave TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Frogwave TGS animation failed:",error);}
}

async function animateWinningMalibuCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="🍇")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.malibu-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="malibu-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("malibu-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._malibuFallbackTimer){clearTimeout(cell._malibuFallbackTimer);cell._malibuFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._malibuDestroy=null;
    cell._malibuAnimation=null;
    layer.remove();
    cell.classList.remove("malibu-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._malibuFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:MALIBU_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._malibuAnimation=handle;
    cell._malibuDestroy=destroyPlayer;
    if(!handle)throw new Error("Malibu TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._malibuAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._malibuAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._malibuAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Malibu TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Malibu TGS animation failed:",error);}
}

async function animateWinningEarlyAdopterCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="🍋")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.early-adopter-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="early-adopter-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("early-adopter-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._earlyAdopterFallbackTimer){clearTimeout(cell._earlyAdopterFallbackTimer);cell._earlyAdopterFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._earlyAdopterDestroy=null;
    cell._earlyAdopterAnimation=null;
    layer.remove();
    cell.classList.remove("early-adopter-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._earlyAdopterFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:EARLY_ADOPTER_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._earlyAdopterAnimation=handle;
    cell._earlyAdopterDestroy=destroyPlayer;
    if(!handle)throw new Error("Early Adopter TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._earlyAdopterAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._earlyAdopterAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._earlyAdopterAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Early Adopter TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Early Adopter TGS animation failed:",error);}
}

async function animateWinningSnoopClubDawgCells(grid,winningLines){
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const cells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords){
   if(String(grid?.[row]?.[col]??"").trim()==="🍒")cells.add(row+":"+col);
  }
 }
 if(!cells.size)return;
 try{
  const createPlayer=await getRedoTgsPlayer();
  for(const key of cells){
   const [row,col]=key.split(":").map(Number);
   const cell=$("reel-"+col)?.children[row];
   const base=cell?.querySelector(".symbol-pulse")||cell;
   const img=cell?.querySelector("img.snoop-club-dawg-symbol-image");
   if(!cell||!base||!img)continue;
   const layer=document.createElement("span");
   layer.className="snoop-club-dawg-animation-layer";
   layer.setAttribute("aria-hidden","true");
   layer.style.cssText="position:absolute;inset:0;width:100%;height:100%;z-index:5;display:block;overflow:hidden;pointer-events:none;";
   base.appendChild(layer);
   cell.classList.add("snoop-club-dawg-animation-active");
   let restored=false,started=false,destroyPlayer=null,handle=null;
   const restore=()=>{
    if(restored)return;
    restored=true;
    if(cell._snoopClubDawgFallbackTimer){clearTimeout(cell._snoopClubDawgFallbackTimer);cell._snoopClubDawgFallbackTimer=null;}
    try{destroyPlayer?.();}catch{}
    cell._snoopClubDawgDestroy=null;
    cell._snoopClubDawgAnimation=null;
    layer.remove();
    cell.classList.remove("snoop-club-dawg-animation-active");
    img.hidden=false;
    img.style.opacity="1";
    img.style.removeProperty("transition");
   };
   cell._snoopClubDawgFallbackTimer=window.setTimeout(restore,9000);
   try{
    const instance=createPlayer(layer,{src:SNOOP_CLUB_DAWG_ANIM_SRC,loop:false,autoplay:false,forceRender:true});
    handle=instance.tlottie;
    destroyPlayer=instance.destroy;
    cell._snoopClubDawgAnimation=handle;
    cell._snoopClubDawgDestroy=destroyPlayer;
    if(!handle)throw new Error("Snoop Club Dawg TGS player instance was not created");
    handle.on("load",async()=>{
     if(restored||cell._snoopClubDawgAnimation!==handle||started)return;
     started=true;
     const canvas=await waitForTgsCanvas(layer,()=>!restored&&cell.isConnected);if(!canvas){restore();return;}
     canvas.style.cssText="position:absolute!important;left:50%!important;top:50%!important;width:86%!important;height:86%!important;max-width:86%!important;max-height:86%!important;aspect-ratio:1/1!important;object-fit:contain!important;display:block!important;opacity:0!important;transition:opacity 90ms linear!important;transform:translate(-50%,-50%)!important;";
     const startAnimation=()=>{
      if(restored||cell._snoopClubDawgAnimation!==handle)return;
      handle.play();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
       if(restored||cell._snoopClubDawgAnimation!==handle)return;
       canvas.style.opacity="1";
       img.style.transition="opacity 90ms linear";
       img.style.opacity="0";
       window.setTimeout(()=>{if(!restored)img.hidden=true;},110);
      }));
     };
     window.setTimeout(startAnimation,120);
    });
    handle.on("complete",restore);
    handle.on("error",({error}={})=>{console.error("Snoop Club Dawg TGS animation error:",error);restore();});
   }catch(error){restore();throw error;}
  }
 }catch(error){console.error("Snoop Club Dawg TGS animation failed:",error);}
}

function showWinningLines(winningLines=[]){
 document.querySelectorAll(".reel-cell.winner-pink-cell").forEach(cell=>cell.classList.remove("winner-pink-cell"));
 const paylines=[
  [[0,0],[0,1],[0,2]],[[1,0],[1,1],[1,2]],[[2,0],[2,1],[2,2]],
  [[0,0],[1,1],[2,2]],[[2,0],[1,1],[0,2]]
 ];
 const winningCells=new Set();
 for(const line of winningLines||[]){
  const coords=paylines[Number(line.id)];
  if(!coords)continue;
  for(const [row,col] of coords)winningCells.add(row+":"+col);
 }
 for(const key of winningCells){
  const [row,col]=key.split(":").map(Number);
  $("reel-"+col)?.children[row]?.classList.add("winner-pink-cell");
 }
}
$("spin").addEventListener("click",async()=>{
 if(busy)return;
 if(!tg?.initData){toast(tr("openTelegram"));return;}
 if(spins<1){toast(xt("noSpins"));return;}
 vibrate(35);
 busy=true;
 stopGiftAnimations();
 showWinningLines([]);
 $("result").textContent=tr("spinning");
 const spinStartedAt=Date.now();
 // Start reel motion before the UI refresh so the first frame appears immediately.
 const strips=startReels();
 render();
 if(soundEnabled){audio();startSpinSound();}
 try{
  
  const data=await api("/api/spin",{requestId:crypto.randomUUID()});
  
  if(!Array.isArray(data.grid)||data.grid.length!==3||data.grid.some(row=>!Array.isArray(row)||row.length!==3))throw new Error(tr("badGrid"));
  await wait(Math.max(0,900-(Date.now()-spinStartedAt)));
  for(let col=0;col<3;col++){
   await stopReel(strips[col],data.grid.map(row=>row[col]));
   if(soundEnabled)stopClickSound();
   if(col<2)await wait(350);
  }
  stopSpinSound();
  showWinningLines(data.winningLines);
  await animateWinningGiftCells(data.grid,data.winningLines);
  animateWinningVapurrCells(data.grid,data.winningLines);
  animateWinningHelmetCells(data.grid,data.winningLines);
  animateWinningRoadApeCells(data.grid,data.winningLines);
  animateWinningFrogwaveCells(data.grid,data.winningLines);
  animateWinningMalibuCells(data.grid,data.winningLines);
  animateWinningEarlyAdopterCells(data.grid,data.winningLines);
  animateWinningSnoopClubDawgCells(data.grid,data.winningLines);
  spins=data.spins;points=data.points;
  if(data.winningLines?.length){
   if(soundEnabled)winSound();
   vibrate([90,45,150]);
   $("result").innerHTML=tr("win")+" +"+fmt(data.payout)+' <img class="points-coin" src="/redo-mascot.webp?v=20261203-3" alt="" aria-hidden="true"> Gifts Coins';
   const winFloat=$("win-float");if(winFloat){winFloat.innerHTML=`+${fmt(data.payout)} <img src="/redo-mascot.webp?v=20261203-3" alt=""> <span>GC</span>`;winFloat.classList.remove("show");void winFloat.offsetWidth;winFloat.classList.add("show");window.setTimeout(()=>winFloat.classList.remove("show"),1550);}
  }else{
   if(soundEnabled)loseSound();
   $("result").textContent=tr("next");
  }
 }catch(error){
  strips.forEach(setIdleReel);
  showWinningLines([]);
  toast(error.message||tr("request"));
  $("result").textContent=tr("try");
 }finally{
  busy=false;
  render();
 }
});
function escapeHTML(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
let topPeriod="all",topRequest=0;
async function loadTop(period=topPeriod){
 topPeriod=period;
 const request=++topRequest,list=$("top-list");
 document.querySelectorAll("[data-top-period]").forEach(button=>{
  const active=button.dataset.topPeriod===period;
  button.classList.toggle("active",active);
  button.setAttribute("aria-selected",active?"true":"false");
 });
 $("top-period-note").textContent=tr(period==="month"?"topMonthNote":period==="week"?"topWeekNote":"topAllNote");
 list.innerHTML='<div class="top-loading">'+tr("loading")+'</div>';
 try{
  const data=await api("/api/top?period="+encodeURIComponent(period));
  if(request!==topRequest)return;
  if(!data.players?.length){list.innerHTML='<div class="top-empty">'+tr("empty")+'</div>';return;}
  list.innerHTML=data.players.map(p=>'<div class="top-row'+(p.vip?' top-row-vip':'')+'"><span class="top-rank">'+(p.rank<=3?["🥇","🥈","🥉"][p.rank-1]:p.rank)+'</span><span class="top-player"><span class="top-avatar">'+(p.photoUrl?'<img src="'+escapeHTML(p.photoUrl)+'" alt="" referrerpolicy="no-referrer">' :'♛')+'</span><b>'+'<span class="top-name">'+escapeHTML(p.name)+'</span>'+(p.vip?'<span class="top-vip-badge">👑 VIP</span>':'')+'</b></span><strong>'+fmt(p.points)+' <img class="points-coin" src="/redo-mascot.webp?v=20261203-3" alt="" aria-hidden="true"> Gifts Coins</strong></div>').join("");
 }catch(error){if(request===topRequest)list.innerHTML='<div class="top-empty">'+escapeHTML(error.message||tr("topError"))+'</div>';}
}
async function openTop(){
 $("top-modal").classList.remove("hidden");
 await loadTop(topPeriod);
}
document.querySelectorAll("[data-top-period]").forEach(button=>button.addEventListener("click",()=>loadTop(button.dataset.topPeriod)));
$("nav-top").addEventListener("click",openTop);
$("top-modal").addEventListener("click",event=>{if(event.target===$("top-modal"))$("top-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-top]").forEach(button=>button.addEventListener("click",()=>$("top-modal").classList.add("hidden")));
function openGiftCoins(){$("points-modal").classList.remove("hidden");document.querySelectorAll(".shop-offer[data-product=\"vip\"]").forEach(b=>{b.disabled=vipActive;b.innerHTML=vipActive?'<span><b>👑 '+xt("vipActive")+'</b><small>'+xt("vipMultiplier")+'</small></span><strong>'+xt("purchased")+'</strong>':b.innerHTML;});}
$("nav-shop").addEventListener("click",openGiftCoins);
$("points-modal").addEventListener("click",event=>{if(event.target===$("points-modal"))$("points-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-points]").forEach(button=>button.addEventListener("click",()=>$("points-modal").classList.add("hidden")));
document.querySelectorAll(".shop-offer").forEach(button=>button.addEventListener("click",async()=>{if(button.disabled)return;const code=button.dataset.product;button.disabled=true;try{if(!tg?.openInvoice)throw new Error(xt("openTelegramPay"));const data=await api("/api/shop/invoice",{product:code});tg.openInvoice(data.invoiceLink,status=>{if(status==="paid"){toast(code==="vip"?xt("vipActivated"):xt("paymentSuccess"));setTimeout(init,700);}else if(status==="failed")toast(tr("paidFail"));button.disabled=false;});}catch(error){toast(error.message||tr("paidFail"));button.disabled=false;}}));
let bonusCountdownTimer=null;
function updateBonusCountdown(){const button=$("bonus-claim");if(!button||button.dataset.claimed!=="true")return;const now=new Date(),next=new Date();next.setUTCHours(24,0,0,0);const seconds=Math.max(0,Math.floor((next-now)/1000));const hh=String(Math.floor(seconds/3600)).padStart(2,"0"),mm=String(Math.floor(seconds%3600/60)).padStart(2,"0"),ss=String(seconds%60).padStart(2,"0");button.textContent=xt("bonusCountdown").replace("{time}",hh+":"+mm+":"+ss);}
async function loadReferralLink(){try{const data=await api("/api/referrals");for(const id of ["bonus-referral-link","referrals-link"])if($(id))$(id).value=data.referralLink;}catch(error){console.warn("Referral link:",error.message);}}
async function copyReferralLink(inputId){const input=$(inputId);if(!input||!input.value||input.value==="ЗАГРУЗКА ССЫЛКИ")return;try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(input.value);else{input.focus();input.select();document.execCommand("copy");}toast(xt("refCopied"));}catch{toast(xt("refCopyFail"));}}
$("bonus-referral-copy").addEventListener("click",()=>copyReferralLink("bonus-referral-link"));
async function openBonus(){
 $("bonus-modal").classList.remove("hidden");
 loadReferralLink();
 $("bonus-status").textContent=xt("loading");
 try{const data=await api("/api/bonus");spins=data.spins;render();const taskButton=$("gram-task-check"),taskStatus=$("gram-task-status");if(taskButton){taskButton.disabled=!!data.gramPriceTaskClaimed;taskButton.textContent=xt(data.gramPriceTaskClaimed?"gramTaskDone":"gramTaskCheck");}if(taskStatus)taskStatus.textContent=xt(data.gramPriceTaskClaimed?"gramTaskReceived":"gramTaskPrompt");$("gram-task-title").textContent=xt("gramTaskTitle");$("gram-task-desc").textContent=xt("oneTime");$("gram-task-link").textContent=xt("gramTaskGo");updateBonusStreak(data.claimed?data.streak:data.nextDay-1);$("bonus-reward").textContent=data.claimed?xt("bonusToday"):xt("todaySpins").replace("{n}",fmt(data.bonusSpins));$("bonus-claim").disabled=data.claimed;$("bonus-claim").dataset.claimed=data.claimed?"true":"false";$("bonus-claim").textContent=data.claimed?xt("claimed"):xt("claimButton")+" +"+fmt(data.bonusSpins)+" 🎰";if(bonusCountdownTimer)clearInterval(bonusCountdownTimer);if(data.claimed){updateBonusCountdown();bonusCountdownTimer=setInterval(updateBonusCountdown,1000);}$("bonus-status").textContent=data.claimed?xt("comeTomorrow"):xt("bonusStreak");}
 catch(error){$("bonus-status").textContent=error.message||xt("errorBonus");}
}
$("nav-bonus").addEventListener("click",openBonus);
$("gram-task-check").addEventListener("click",async()=>{const button=$("gram-task-check"),status=$("gram-task-status");button.disabled=true;status.textContent=xt("loading");try{const data=await api("/api/bonus/task/claim",{task:"subscribe_gramprice5"});spins=data.spins;render();button.textContent=xt("gramTaskDone");status.textContent=data.alreadyClaimed?xt("gramTaskReceived"):xt("gramTaskSuccess");if(data.amount>0)rewardToast(data.amount);}catch(error){status.textContent=error.message||xt("checkFail");button.disabled=false;}});
$("bonus-claim").addEventListener("click",async()=>{const button=$("bonus-claim");button.disabled=true;try{const data=await api("/api/bonus/claim",{});spins=data.spins;points=data.points;render();$("bonus-streak").textContent=data.streak;$("bonus-reward").textContent=xt("receivedSpins").replace("{n}",fmt(data.amount));$("bonus-status").textContent=xt("bonusNext");button.dataset.claimed="true";updateBonusCountdown();if(bonusCountdownTimer)clearInterval(bonusCountdownTimer);bonusCountdownTimer=setInterval(updateBonusCountdown,1000);rewardToast(data.amount);}catch(error){toast(error.message);button.disabled=false;openBonus();}});
$("bonus-modal").addEventListener("click",event=>{const closeButton=event.target.closest("[data-close-bonus]");if(closeButton){event.preventDefault();event.stopPropagation();$("bonus-modal").classList.add("hidden");return;}if(event.target===$("bonus-modal"))$("bonus-modal").classList.add("hidden");},true);
document.querySelectorAll("[data-close-bonus]").forEach(button=>button.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();$("bonus-modal").classList.add("hidden");}));
$("nav-profile").addEventListener("click",()=>$("profile-modal").classList.remove("hidden"));
$("profile-modal").addEventListener("click",event=>{if(event.target===$("profile-modal"))$("profile-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-profile]").forEach(button=>button.addEventListener("click",()=>$("profile-modal").classList.add("hidden")));
$("profile-rules").addEventListener("click",()=>{$("profile-modal").classList.add("hidden");$("rules-modal").classList.remove("hidden");});
$("profile-referrals").addEventListener("click",openReferrals);
async function openReferrals(){
 $("profile-modal").classList.add("hidden");$("referrals-modal").classList.remove("hidden");
 const box=$("referrals-content");box.innerHTML='<div class="top-loading">'+xt("loading")+'</div>';
 try{
  const d=await api("/api/referrals");
  box.innerHTML='<div class="stats-grid referral-stats-grid"><div class="stats-item"><small>'+xt("invited")+'</small><b>'+fmt(d.totalReferrals)+'</b></div><div class="stats-item"><small>'+xt("active")+'</small><b>'+fmt(d.activeReferrals)+'</b></div><div class="stats-item"><small><img class="points-coin" src="/redo-mascot.webp?v=20261203-3" alt="" aria-hidden="true"> '+xt("refPoints")+'</small><b>'+fmt(d.totalReferralPoints)+'</b></div><div class="stats-item"><small>'+xt("received")+'</small><b>'+fmt(d.referralSpins)+'</b></div></div><p class="referral-explain">'+xt("refInvite")+'</p><div class="referral-link-row"><input id="referrals-link" readonly value="'+escapeHTML(d.referralLink)+'"><button id="referrals-copy" type="button">'+xt("copy")+'</button></div><h3 class="referral-list-title">'+xt("yourPlayers")+'</h3>'+(d.referrals.length?'<div class="referral-list">'+d.referrals.map((p,i)=>{const progress=p.points%500;return '<div class="referral-player"><div class="referral-player-head"><span>'+escapeHTML(p.name)+'</span><b>#'+(i+1)+'</b></div><div class="referral-player-stats"><div><small>'+xt("earned")+'</small><strong>'+fmt(p.points)+' <img class="points-coin" src="/redo-mascot.webp?v=20261203-3" alt="" aria-hidden="true"> Gifts Coins</strong></div><div><small>'+xt("activity")+'</small><strong>+'+fmt(p.milestones*5)+' '+xt("spinWord").toLowerCase()+'</strong></div><div><small>'+xt("nextReward")+'</small><strong>'+fmt(progress)+' / 500 <img class="points-coin" src="/redo-mascot.webp?v=20261203-3" alt="" aria-hidden="true"> Gifts Coins</strong></div></div><div class="referral-progress"><span style="width:'+(progress/5)+'%"></span></div></div>';}).join("")+'</div>':'<div class="top-empty">'+xt("noPlayers")+'</div>');
  $("referrals-copy").addEventListener("click",()=>copyReferralLink("referrals-link"));
 }catch(error){box.innerHTML='<div class="top-empty">'+escapeHTML(error.message||xt("errorReferrals"))+'</div>';}
}
$("referrals-modal").addEventListener("click",event=>{if(event.target===$("referrals-modal"))$("referrals-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-referrals]").forEach(button=>button.addEventListener("click",()=>$("referrals-modal").classList.add("hidden")));
async function openStats(){
 $("profile-modal").classList.add("hidden");
 $("stats-modal").classList.remove("hidden");
 const box=$("stats-content");box.innerHTML='<div class="top-loading">ЗАГРУЗКА…</div>';
 try{
  const d=await api("/api/stats");
  const items=[[xt("statsSpins"),fmt(d.spins)],[ "GIFTS COINS",fmt(d.points)],[xt("statsTotal"),fmt(d.totalSpins)],[xt("statsWins"),fmt(d.wins)],[xt("statsWon"),fmt(d.totalWon)+" <img class=\"points-coin\" src=\"/redo-mascot.webp?v=20261203-3\" alt=\"\" aria-hidden=\"true\"> Gifts Coins"],[xt("statsBiggest"),fmt(d.biggestWin)+" <img class=\"points-coin\" src=\"/redo-mascot.webp?v=20261203-3\" alt=\"\" aria-hidden=\"true\"> Gifts Coins"]];
  box.innerHTML=items.map(([label,value])=>'<div class="stats-item"><small>'+label+'</small><b>'+value+'</b></div>').join("");
 }catch(error){box.innerHTML='<div class="top-empty">'+escapeHTML(error.message||xt("errorStats"))+'</div>';}
}
$("profile-stats").addEventListener("click",openStats);
$("stats-modal").addEventListener("click",event=>{if(event.target===$("stats-modal"))$("stats-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-stats]").forEach(button=>button.addEventListener("click",()=>$("stats-modal").classList.add("hidden")));
$("rules-modal").addEventListener("click",event=>{if(event.target===$("rules-modal"))$("rules-modal").classList.add("hidden");});
document.querySelectorAll("[data-close-rules]").forEach(button=>button.addEventListener("click",()=>$("rules-modal").classList.add("hidden")));
const soundButton=$("sound-toggle");
soundButton.addEventListener("click",()=>{
 soundEnabled=!soundEnabled;
 localStorage.setItem("giftgame-sound",soundEnabled?"1":"0");
 if(soundEnabled){const ctx=audio();if(ctx)tone(660,.16,"sine",.07);else soundEnabled=false;}
 if(!soundEnabled)stopSpinSound();
 localStorage.setItem("giftgame-sound",soundEnabled?"1":"0");
 refreshUtilityButtons();
});
$("vibration-toggle").addEventListener("click",()=>{
 vibrationEnabled=!vibrationEnabled;
 localStorage.setItem("giftgame-vibration",vibrationEnabled?"1":"0");
 refreshUtilityButtons();
 if(vibrationEnabled)vibrate(18);
});
refreshUtilityButtons();
if("requestIdleCallback" in window)window.requestIdleCallback(warmRedoTgsRenderer,{timeout:1200});else window.setTimeout(warmRedoTgsRenderer,900);
document.getElementById("language-select").addEventListener("change",event=>setLanguage(event.target.value));
applyLanguage();
init();
})();
