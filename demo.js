'use strict';
window.ceriseDefaults={"name":"Cerise","city":"Самара","address":"Самара, ул. Фрунзе, 102","timezone":"Europe/Samara","open":9,"close":21,"masters":[{"id":"sofia","name":"София","off":[0,3]},{"id":"vera","name":"Вера","off":[1,5]},{"id":"alina","name":"Алина","off":[2,6]}],"categories":["Маникюр","Педикюр","Наращивание","Уход"],"services":[{"id":"gel","category":0,"name":"Маникюр с гель-лаком","price":2600,"minutes":90,"description":"Придадим форму, обработаем кутикулу и нанесём однотонное покрытие в два тонких слоя.","extras":["remove","base","french","pearl","art","repair","spa"]},{"id":"bare","category":0,"name":"Маникюр без покрытия","price":1500,"minutes":45,"description":"Аппаратная или комбинированная обработка, форма ногтей и масло для кутикулы.","extras":["remove","polish","repair","spa"]},{"id":"japan","category":0,"name":"Японский маникюр","price":2100,"minutes":60,"description":"Бережная обработка и полировка минеральной пастой и пудрой до естественного блеска.","extras":["remove","spa"]},{"id":"file","category":0,"name":"Пилочный маникюр","price":1900,"minutes":60,"description":"Деликатная обработка кожи одноразовыми пилками без режущих инструментов.","extras":["remove","polish","spa"]},{"id":"pedi","category":1,"name":"Педикюр с гель-лаком","price":3300,"minutes":105,"description":"Полный аппаратный педикюр со стопами, обработка пальцев и однотонный гель-лак.","extras":["remove","french","pearl","footspa"]},{"id":"dry","category":1,"name":"Педикюр без покрытия","price":2500,"minutes":75,"description":"Обработка стоп дисками, уход за кутикулой, коррекция длины и крем.","extras":["remove","polish","footspa"]},{"id":"express","category":1,"name":"Педикюр экспресс","price":2200,"minutes":60,"description":"Только пальчики и однотонный гель-лак. Удобно между полными педикюрами.","extras":["remove","french"]},{"id":"smart","category":1,"name":"SPA-педикюр","price":3800,"minutes":120,"description":"Полный педикюр с пилингом, питательной маской и массажем стоп. Покрытие по желанию.","extras":["remove","polish","color"]},{"id":"extend","category":2,"name":"Моделирование гелем","price":4200,"minutes":150,"description":"Маникюр, создание формы и длины до 5 мм, однотонное покрытие.","extras":["remove","long","french","pearl","art","spa"]},{"id":"correct","category":2,"name":"Коррекция наращивания","price":3400,"minutes":120,"description":"Скорректируем длину и архитектуру, обновим цвет гель-лака.","extras":["french","pearl","art","repair","spa"]},{"id":"one","category":2,"name":"Восстановление ногтя","price":450,"minutes":15,"description":"Восстановление одного сломанного ногтя с подбором оттенка.","extras":["art"]},{"id":"ritual","category":3,"name":"SPA для рук","price":1100,"minutes":30,"description":"Сахарный скраб, тёплое полотенце, крем-маска и расслабляющий массаж кистей.","extras":["paraffin"]},{"id":"feet","category":3,"name":"SPA для стоп","price":1400,"minutes":45,"description":"Солевой пилинг, увлажняющая маска и массаж стоп. Без обработки ногтей.","extras":["massage"]},{"id":"off","category":3,"name":"Снятие гель-лака","price":700,"minutes":30,"description":"Бережное снятие без нового покрытия, коррекция длины и масло.","extras":["spa"]}],"extras":[{"id":"remove","name":"Снятие покрытия","price":300,"minutes":15},{"id":"base","name":"Укрепление гелем","price":500,"minutes":15},{"id":"french","name":"Френч","price":500,"minutes":15,"family":"finish"},{"id":"pearl","name":"Жемчужная втирка","price":400,"minutes":15,"family":"finish"},{"id":"art","name":"Дизайн на двух ногтях","price":350,"minutes":15},{"id":"repair","name":"Ремонт одного ногтя","price":250,"minutes":15},{"id":"spa","name":"SPA для рук","price":800,"minutes":30},{"id":"footspa","name":"SPA для стоп","price":900,"minutes":30},{"id":"polish","name":"Обычный лак","price":400,"minutes":15,"family":"finish"},{"id":"color","name":"Гель-лак","price":800,"minutes":30,"family":"finish"},{"id":"long","name":"Длина более 5 мм","price":600,"minutes":30},{"id":"paraffin","name":"Холодный парафин","price":450,"minutes":15},{"id":"massage","name":"Ещё 15 минут массажа","price":450,"minutes":15}]};
// The choice of demo is part of the link. It never switches a live salon's configuration.
const proposal = document.getElementById('proposal');
const soloPreview = document.documentElement.hasAttribute('data-preview') &&
  (new URLSearchParams(location.search).get('for') || document.documentElement.dataset.audience) === 'master';
const cabinetName = () => soloPreview ? 'Кабинет мастера' : 'Кабинет студии';
const siteFee = 15000;
let forOne = soloPreview;
let offerPage = 'intro', returnPage = 'intro';
let marginPerVisit = 1500, visitsPerMonth = 5;

function viewUrl(target, single = soloPreview) {
  const url = new URL(location.href);
  if (!standalone) url.pathname = new URL(target === 'cabinet' ? 'owner' : './',url).pathname;
  if (demo) {
    if (single !== soloPreview) url.searchParams.set('for',single ? 'master' : 'studio');
  }
  url.hash = target === 'cabinet' && !standalone ? '' : target;
  return url.href;
}

function portraits(single) {
  return `<span class="faces">${settings.masters.slice(0,single ? 1 : 3).map(m =>
    `<img alt="" src="${portrait(m.id)}">`).join('')}</span>`;
}


const nameFor = single => 'cerise.try.' + (single ? 'master' : 'studio');
function cleanName(value) {
  return String(value || '').normalize('NFC').replace(/[^\p{L}\p{M}\d .’'–-]/gu,'').replace(/\s+/g,' ').slice(0,24).trim();
}
function readName(single) {
  try { return cleanName(sessionStorage.getItem(nameFor(single))); }
  catch { return ''; }
}
const previews = {master:readName(true), studio:readName(false)};
const tryName = (single = forOne) => previews[single ? 'master' : 'studio'];
function saveName(raw) {
  const name = cleanName(raw);
  previews[forOne ? 'master' : 'studio'] = name;
  try {
    if (name) sessionStorage.setItem(nameFor(forOne),name);
    else sessionStorage.removeItem(nameFor(forOne));
  } catch { /* The preview also works in memory. */ }
  const identity = $('.client-signature');
  if (identity) {
    identity.hidden = !name;
    identity.querySelector('span').textContent = name;
  }
  const sample = $('.name-sample');
  if (sample) sample.textContent = name || (forOne ? 'София' : 'Cerise');
}

// A personalized link carries a display name in the fragment, never a contact or a credential.
function readInvitation() {
  if (!demo || !location.hash.startsWith('#demo=')) return false;
  const encoded = location.hash.slice(6);
  history.replaceState(null,'',location.href.split('#')[0]);
  if (!/^[a-zA-Z0-9_-]{1,140}$/.test(encoded)) return false;
  try {
    const raw = atob(encoded.replaceAll('-','+').replaceAll('_','/'));
    const bytes = Uint8Array.from(raw,letter => letter.charCodeAt(0));
    const name = cleanName(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
    if (!name) return false;
    forOne = soloPreview;
    saveName(name);
    return true;
  } catch { return false; }
}

function applyBrand() {
  if (!demo) return;
  const custom = tryName(soloPreview);
  const title = custom || 'Cerise';
  document.body.classList.toggle('has-brand',!!custom);
  for (const node of $$('.brand, .map-label')) {
    node.querySelector('span').textContent = title;
    if (node.matches('a')) node.setAttribute('aria-label',title + ', главная');
  }
  $('.map-launch').setAttribute('aria-label',title + ' · Яндекс Карты · Фрунзе, 102');
  if (soloPreview) {
    const person = custom || 'София';
    settings.masters[0].name = person;
    $('#intro-label').textContent = person + ' · Мастер в Самаре';
    $('.about-copy h2 em').textContent = person;
    const artist = $('#artists button');
    if (artist) artist.lastChild.textContent = person;
  } else {
    $('.about-copy h2').innerHTML = custom
      ? 'Студия<br><em>' + escapeText(title) + '</em>'
      : 'В гостях<br><em>у Cerise</em>';
  }
  if (custom) document.title = title + (isAdmin() ? ' · ' + cabinetName() : ' · Маникюр и педикюр');
  else document.title = isAdmin() ? cabinetName() + ' · Cerise' :
    soloPreview ? 'София · Мастер маникюра в Самаре' : 'Cerise — маникюр и педикюр в Самаре';
  const measure = () => {
    for (const node of $$('.brand span')) {
      node.style.removeProperty('font-size');
      if (!custom || !node.clientWidth || node.scrollWidth <= node.clientWidth) continue;
      const size = parseFloat(getComputedStyle(node).fontSize);
      node.style.fontSize = Math.max(16,Math.floor(size * node.clientWidth / node.scrollWidth)) + 'px';
    }
  };
  measure();
  document.fonts.ready.then(measure);
}

function sampleMessage(value) {
  if (!demo || !tryName(soloPreview)) return value;
  const name = tryName(soloPreview);
  let result = value.replace(/· Cerise(?=\n|$)/g,'· ' + name);
  if (soloPreview) result = result.replace(/Мастер: .+?(?=\n|$)/g, 'Мастер: ' + name);
  return result;
}

function cardDetails() {
  const kind = forOne ? 'master' : 'studio';
  const name = tryName() || (forOne ? 'София' : 'Cerise');
  return `<details class="perk">
    <summary><span>QR-карточка для записи <em>в подарок</em></span>${icon('plus')}</summary>
    <p>Поставьте карточку у зеркала или на стойке. Клиентка наведёт камеру и выберет следующий визит. Подготовим макет с вашим названием и ссылкой на ваш сайт.</p>
    <div class="card-offer">
      <figure class="print-sample"><span>${escapeText(name)}</span>
        <img alt="Пробная запись по QR-коду" src="${media('qr-' + kind + '.svg')}">
        <figcaption>Онлайн-запись</figcaption></figure>
      <div><h4>Попробуйте на демо</h4>
        <p>Этот код открывает меню услуг Cerise. В готовой версии здесь будет ваша запись.</p>
        <button class="demo-link" data-action="download-card">Скачать пример ${icon('go')}</button>
        <p class="card-status" role="status"></p></div>
    </div>
  </details>`;
}

async function downloadCard(button) {
  const image = $('.print-sample img'), name = $('.print-sample span').textContent;
  const status = $('.card-status');
  try {
    await Promise.all([image.decode(),document.fonts.ready]);
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1680;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff9f3';
    ctx.fillRect(0,0,1200,1680);
    ctx.strokeStyle = '#8b2339';
    ctx.lineWidth = 2;
    ctx.strokeRect(45,45,1110,1590);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#76172b';
    ctx.font = '600 32px Manrope, sans-serif';
    ctx.fillText('М А Н И К Ю Р    /    П Е Д И К Ю Р',600,176);
    let size = 148;
    do { ctx.font = '600 ' + size-- + 'px Cormorant, serif'; } while (size > 34 && ctx.measureText(name).width > 990);
    ctx.fillText(name,600,363);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image,190,453,820,820);
    ctx.font = 'italic 500 95px Cormorant, serif';
    ctx.fillText('Записаться онлайн',600,1421);
    ctx.font = '500 31px Manrope, sans-serif';
    ctx.fillText('Наведите камеру на код  ·  Демонстрация',600,1530);
    const link = document.createElement('a');
    link.download = 'Cerise-QR-demo.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    status.textContent = 'Пример для печати · PNG';
  } catch {
    status.textContent = 'Можно сохранить код прямо с карточки.';
  }
}

function offerOverview() {
  const personal = tryName();
  return `<div class="audience" role="group" aria-label="Для кого сайт">
    <button data-action="audience" data-id="master" aria-pressed="${forOne}">${portraits(true)}Частный мастер</button>
    <button data-action="audience" data-id="studio" aria-pressed="${!forOne}">${portraits(false)}Студия</button>
  </div>
  <div class="audience-copy">
    <div class="client-signature" ${personal ? '' : 'hidden'}><img alt="" src="${media('cherries.svg')}"><span>${escapeText(personal)}</span><small>Ваше демо</small></div>
    <h3>${forOne ? 'Вы делаете маникюр. <em>Сайт ведёт запись.</em>' :
      'Студия закрыта, <em>запись открыта</em>'}</h3>
    <p>${forOne ? 'Пока у вас заняты руки, клиентка выбирает дизайн, видит цену со снятием и бронирует время в вашем календаре. Уведомление придёт в VK.' :
      'Даже в 23:00 клиентка может выбрать мастера или ближайшее окно у всей команды. Визит появится в расписании, а вы получите уведомление в VK.'}</p>
    <div class="test-links">
      <button class="demo-link try-toggle" data-action="try-name" aria-expanded="false" aria-controls="try-box">${icon('glint')}${personal ? (forOne ? 'Изменить имя' : 'Изменить название') : forOne ? 'Примерить своё имя' : 'Примерить название'}</button>
      <button class="demo-link" data-action="view-demo" data-id="cabinet">Открыть кабинет ${icon('go')}</button>
    </div>
    <div class="try-box" id="try-box" hidden>
      <label for="try-value">${forOne ? 'Ваше имя или псевдоним' : 'Название студии'}</label>
      <div class="try-field"><input id="try-value" type="text" maxlength="24" autocomplete="off" placeholder="${forOne ? 'Например, Анна' : 'Например, Мята'}" value="${escapeText(personal)}">
      <button data-action="clear-name" aria-label="Вернуть исходное название">${icon('close')}</button></div>
      <div class="try-preview"><img alt="" src="${media('cherries.svg')}"><span class="name-sample">${escapeText(personal || (forOne ? 'София' : 'Cerise'))}</span></div>
      <p class="proposal-note">Название останется в этой вкладке.</p>
      <button class="demo-link" data-action="view-demo" data-id="home">Посмотреть на сайте ${icon('arrow')}</button>
    </div>
  </div>
  <div class="proof">
    <h4>Быстрый запуск без предоплаты</h4>
    <p>У нас большая команда. Дизайн и настройку записи ведём параллельно. Берём готовую систему и настраиваем её под ваш прайс и график${forOne ? '' : ' каждого мастера'}.</p>
    <p>До оплаты вы увидите сайт со своими работами. Вместе проверим запись с телефона, перенос визита и уведомления в VK.</p>
  </div>
  ${cardDetails()}
  <details class="perk">
    <summary><span>Как выглядит уведомление в VK</span>${icon('plus')}</summary>
    <div class="sample-vk"><b>Новая запись · ${escapeText(personal || (forOne ? 'София' : 'Cerise'))}</b>
      <p>Пятница, 15:00–16:45<br>Маникюр с гель-лаком и френчем<br>Анна · +7 000 000-00-00<br>${forOne ? '' : 'Мастер · София<br>'}3 100 ₽</p>
    </div>
    <p class="proposal-note">Пример сообщения. Для подключения нужно сообщество VK и разрешение получателей на сообщения.</p>
  </details>
  <div class="find-story">
    <h4>Как вас находят новые клиентки</h4>
    <div>${icon('pin')}<p><b>В Яндекс Картах.</b> Когда цену и свободное время нужно уточнять по телефону, клиентка может открыть соседнюю карточку. Ссылка на ваш сайт даёт ей возможность записаться сразу.</p></div>
    <div>${icon('search')}<p><b>В поиске.</b> Сайт с услугами и адресом может появиться по запросу «маникюр на Фрунзе». На странице уже есть работы, цены и кнопка записи.</p></div>
    <div>${icon('chat')}<p><b>По рекомендации.</b> Постоянной клиентке достаточно переслать подруге одну ссылку. Та увидит ваши работы и выберет время без переписки.</p></div>
  </div>
  <p class="proposal-note">Позиции в поиске и число новых записей зависят от спроса, конкуренции и продвижения.</p>
  <div class="extras-block"><h4>Что входит в 15 000 ₽</h4>
    <ul class="offer-includes">
      <li>Оформление под ваше имя, фотографии и прайс</li>
      <li>Портфолио «до и после», карта и кнопка звонка</li>
      <li>Расчёт цены и длительности с учётом дополнений</li>
      <li>${forOne ? 'Личный календарь с вашими часами и выходными' :
          'Отдельный график каждого мастера и общий календарь'}</li>
      <li>Кабинет для изменения цен, переноса и отмены визитов</li>
      <li>Уведомления о записях, переносах и отменах через сообщество VK</li>
      <li>QR-карточка для стойки администратора или визитки</li>
    </ul>
    <button class="demo-link" data-action="offer-page" data-id="prices">Сравнить с другими предложениями ${icon('arrow')}</button>
  </div>`;
}

const priceExamples = [
  {name:'Bukarov Studio', price:18000, from:true, offer:'Лендинг салона с прайсом, контактами и формой заявки',
    url:'https://bukarov.ru/uslugi/sajt-dlya-salona/'},
  {name:'Regionoff', price:24990, from:true, offer:'Сайт салона с портфолио, онлайн-записью и базовым SEO',
    url:'https://regionoff-studio.ru/resheniya-dlya-biznesa/salon-krasoty.html'},
  {name:'Bronika', price:35000, offer:'Сайт и CRM для студий занятий, оповещения в VK, абонементы и учёт выручки',
    url:'https://kirillchumak.ru/'},
  {name:'PageKeys', price:45000, offer:'Сайт салона с мастерами, галереей и онлайн-записью',
    url:'https://pagekeys.ru/services/website/sajt-dlya-salona-krasoty/'}
];

function offerPrices() {
  return `<div class="comparison">
    <h3>Цены на сайты <em>для студий</em></h3>
    <p>Наш сайт стоит на <b>3 000–30 000 ₽ меньше</b>, чем в примерах ниже. Состав пакетов отличается. Вам не нужна подписка на сторонний сервис записи.</p>
    <div class="price-list">
      <div class="our-price"><div><strong>Наше предложение</strong><small>Онлайн-запись, кабинет и уведомления VK</small></div><b>15 000 ₽</b></div>
      ${priceExamples.map(item => `<div class="other-price"><div>
        <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name} ${icon('go')}</a>
        <small>${item.offer}</small></div>
        <div class="difference"><b>${item.from ? 'от ' : ''}${money(item.price)}</b>
          <small>+${money(item.price - siteFee)}</small></div></div>`).join('')}
    </div>
    <p class="proposal-note">Цены на 15 декабря 2026 года. Разницу считаем от сумм в открытых прайсах. Нажмите на название, чтобы проверить цену.</p>
    <button class="demo-link" data-action="offer-page" data-id="profit">Сколько визитов покроют 15 000 ₽ ${icon('arrow')}</button>
  </div>`;
}

function visitWord(count) {
  const last = count % 10;
  if (count % 100 >= 11 && count % 100 <= 14) return 'визитов';
  return last === 1 ? 'визит' : last >= 2 && last <= 4 ? 'визита' : 'визитов';
}

function offerProfit() {
  return `<div class="break-even">
    <h3>Когда сайт <em>окупится?</em></h3>
    <p>Попробуйте на своих цифрах. Считайте только те визиты, которых без сайта у вас бы не было.</p>
    <div class="calculator">
      <label for="visit-income">С одного визита остаётся <output id="income-label" for="visit-income"></output></label>
      <input type="range" id="visit-income" min="100" max="5000" step="100" value="${marginPerVisit}">
      <p class="proposal-note">После вычета материалов, оплаты мастера, налогов и других расходов на визит.</p>
      <label for="new-visits">Дополнительных визитов в месяц <output id="visits-label" for="new-visits"></output></label>
      <input type="range" id="new-visits" min="0" max="30" step="1" value="${visitsPerMonth}">
      <div id="payback" role="status" aria-live="polite"></div>
    </div>
    <p class="proposal-note">Это пример расчёта. Учитывается только стоимость разработки. Домен, размещение и возможные расходы на продвижение увеличат срок окупаемости.</p>
    <button class="demo-link" data-action="offer-page" data-id="intro">Как сайт помогает получать записи ${icon('go')}</button>
  </div>`;
}

function calculateOffer() {
  const income = $('#visit-income'), count = $('#new-visits');
  marginPerVisit = +income.value;
  visitsPerMonth = +count.value;
  const required = Math.ceil(siteFee / marginPerVisit);
  $('#income-label').value = money(marginPerVisit);
  $('#visits-label').value = visitsPerMonth;
  for (const range of [income,count])
    range.style.setProperty('--level',100 * (+range.value - +range.min) / (+range.max - +range.min) + '%');
  const monthly = marginPerVisit * visitsPerMonth;
  const span = Math.ceil(required / Math.max(1,visitsPerMonth));
  $('#payback').innerHTML = `<span>Чтобы покрыть разработку, нужно</span><strong>${required} ${visitWord(required)}</strong><p>${monthly
    ? `${money(monthly)} в месяц после расходов. При таком темпе разработка окупится за ${span === 1 ? 'первый месяц' : span + ' мес.'}`
    : 'Если дополнительных визитов нет, за счёт новых записей сайт не окупится.'}</p>`;
}

function offerOrder() {
  return `<div class="order-copy">
    <h3>Начнём <em>с сообщения</em></h3>
    <p>Ответьте «Хочу сайт» в том чате, где получили демо. Или скопируйте готовую заявку ниже.</p>
    <div class="order-message"><p id="offer-message">Здравствуйте! ${forOne ? 'Я частный мастер. Хочу свой сайт' : 'Хочу сайт для нашей студии'} за 15 000 ₽ с онлайн-записью и уведомлениями в VK. Что нужно для начала?</p></div>
    <h4>Как пройдёт работа</h4>
    <ol>
      <li>В переписке согласуем задачи, сроки и расходы на домен и размещение.</li>
      <li>Возьмём ваши фото, цены и график. Соберём сайт и покажем, как работает запись.</li>
      <li>Вы проверите готовый сайт перед оплатой. Настроим запуск и передадим доступ к кабинету.</li>
    </ol>
    <p class="proposal-note">Для уведомлений понадобится сообщество VK и разрешение получателей на сообщения.</p>
  </div>`;
}

function renderOffer(page) {
  offerPage = page;
  const order = page === 'order';
  const area = $('.proposal-body');
  proposal.dataset.page = page;
  $('.proposal-caption em').textContent = forOne ? 'мастера' : 'студии';
  $('.proposal-nav').hidden = order;
  $('.proposal-back').hidden = !order;
  for (const button of $$('.proposal-nav button'))
    button.setAttribute('aria-pressed',button.dataset.id === page);
  area.innerHTML = ({intro:offerOverview, prices:offerPrices, profit:offerProfit, order:offerOrder})[page]();
  area.scrollTop = 0;
  if (page === 'profit') calculateOffer();
  $('.proposal-bottom').innerHTML = order ?
    `<button class="pill" data-action="copy-offer">Скопировать заявку ${icon('copy')}</button>
      <p class="copy-status" role="status">Вы сами отправляете сообщение в наш чат.</p>` :
    `<div class="offer-choices">
      <button class="pill see-demo" data-action="view-demo" data-id="home">Посмотреть демо-сайт ${icon('arrow')}</button>
      <button class="pill request-site" data-action="order-offer">Заказать сайт<span> за 15 000 ₽</span></button>
    </div><p>Без предоплаты. Домен и размещение согласуем отдельно.</p>`;
}

function showOffer(audience, page = 'intro') {
  if (!demo) return;
  if (audience) forOne = audience === 'master';
  renderOffer(page);
  if (!proposal.open) proposal.showModal();
  syncComparison();
  proposal.focus({preventScroll:true});
}

function closeOffer() {
  if (location.hash === '#proposal') history.replaceState(null,'',location.href.split('#')[0]);
  proposal.close();
  if (forOne === soloPreview) {
    applyBrand();
    if (isAdmin() && owner) renderOwner();
  }
}

async function copyOffer(button) {
  const message = $('#offer-message');
  const status = $('.copy-status');
  try {
    await navigator.clipboard.writeText(message.textContent);
    button.innerHTML = 'Заявка скопирована ' + icon('check');
    status.textContent = 'Теперь вставьте текст в чат, где получили демо, и отправьте его нам.';
  } catch {
    message.scrollIntoView({block:'center'});
    const range = document.createRange();
    range.selectNodeContents(message);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    button.textContent = 'Текст выделен для копирования';
    status.textContent = 'Скопируйте выделенный текст и отправьте в чат, где получили демо.';
  }
}

function offerAction(action,id,button) {
  switch (action) {
    case 'offer-close':
      if (forOne !== soloPreview) return offerAction('view-demo','home');
      return closeOffer();
    case 'try-name': {
      const field = $('#try-box');
      field.hidden = !field.hidden;
      button.setAttribute('aria-expanded',!field.hidden);
      if (!field.hidden) {
        $('#try-value').focus({preventScroll:true});
        field.scrollIntoView({block:'nearest',behavior:motion.matches ? 'instant' : 'smooth'});
      }
      return;
    }
    case 'clear-name':
      $('#try-value').value = '';
      saveName('');
      $('#try-value').focus();
      return;
    case 'download-card': return downloadCard(button);
    case 'offer-back': return renderOffer(returnPage);
    case 'offer-page': return renderOffer(id);
    case 'order-offer':
      returnPage = offerPage;
      renderOffer('order');
      $('.proposal-back').focus({preventScroll:true});
      return;
    case 'copy-offer': return copyOffer(button);
    case 'audience':
      if (forOne !== (id === 'master')) {
        forOne = id === 'master';
        renderOffer('intro');
        $('.audience [aria-pressed=true]').focus({preventScroll:true});
      }
      return;
    case 'view-demo': {
      const url = viewUrl(id,forOne);
      closeOffer();
      if (drawer.open) drawer.close();
      if (url === location.href && id === 'cabinet') return;
      if (url === location.href) window.scrollTo({top:0,behavior:motion.matches ? 'instant' : 'smooth'});
      else location.href = url;
      return;
    }
  }
}

proposal.addEventListener('input',event => {
  if (event.target.type === 'range') calculateOffer();
  if (event.target.id === 'try-value') {
    saveName(event.target.value);
    $('.print-sample span').textContent = tryName() || (forOne ? 'София' : 'Cerise');
    $('.sample-vk b').textContent = 'Новая запись · ' + (tryName() || (forOne ? 'София' : 'Cerise'));
  }
});
proposal.addEventListener('keydown',event => {
  if (event.key === 'Enter' && event.target.id === 'try-value') {
    event.preventDefault();
    offerAction('view-demo','home');
  }
});
proposal.addEventListener('cancel',event => {event.preventDefault(); offerAction('offer-close')});
proposal.addEventListener('click',event => { if (event.target === proposal) offerAction('offer-close'); });
proposal.addEventListener('close',() => syncComparison());

// Автономный показ использует только данные текущего браузера.
const demoKey = soloPreview ? 'cerise.preview.master.v1' : 'cerise.preview.v1';
let previewMemory;
function demoState() {
  try {
    const saved = JSON.parse(localStorage.getItem(demoKey));
    if (saved?.settings && Array.isArray(saved.bookings)) return saved;
  } catch { /* В приватном просмотре можно продолжить в памяти. */ }
  return previewMemory || {settings:structuredClone(window.ceriseDefaults), bookings:[]};
}

function storeDemo(state) {
  previewMemory = state;
  try { localStorage.setItem(demoKey,JSON.stringify(state)); } catch {}
}

function demoSlots(state, minutes, exclude = 0) {
  const result = [];
  const active = state.bookings.filter(row => row.active && row.id !== exclude);
  for (const date of dateRange()) {
    const day = date.toISOString().slice(0,10);
    const working = state.settings.masters.filter(m => !m.off.includes((date.getUTCDay()+6)%7));
    const first = state.settings.open * 60;
    const final = state.settings.close * 60 - minutes;
    for (let t = first; t <= final; t += 15) {
      const time = pad(Math.floor(t/60)) + ':' + pad(t%60);
      const start = Date.parse(day + 'T' + time + ':00+04:00');
      if (start <= Date.now()) continue;
      for (const m of working) {
        const overlaps = active.some(row => row.master === m.id && start < Date.parse(row.slot) + row.minutes*60000 &&
          start + minutes*60000 > Date.parse(row.slot));
        if (!overlaps) result.push({id:new Date(start).toISOString(),day,time,master:m.id});
      }
    }
  }
  return result;
}

function demoEvent(row, title, previous) {
  const lines = [title + ' №' + row.id + ' · Cerise'];
  if (previous) lines.push('Было: ' + dateLabel(previous) + ' в ' + clock(previous));
  lines.push('Визит: ' + dateLabel(row.slot) + ' в ' + clock(row.slot), 'Услуга: ' + row.service,
    'Клиент: ' + row.name, 'Телефон: ' + row.phone, 'Мастер: ' + masterInfo(row.master).name,
    row.minutes + ' мин · ' + row.price + ' ₽');
  row.events.unshift(lines.join('\n'));
}

window.ceriseLocal = (path, data) => {
  const state = demoState();
  const url = new URL(path,'https://cerise.invalid/');
  const target = url.pathname;
  if (target === '/site') return {settings:state.settings,demo:true,vk:false};
  if (target === '/owner') return {role:'owner',bookings:state.bookings.sort((a,b) => a.slot.localeCompare(b.slot))};
  if (target.endsWith('/slots')) return demoSlots(state,+url.searchParams.get('minutes'),+url.searchParams.get('exclude'));
  const visit = state.bookings.find(row => row.id === data.id);
  if (target === '/book' || target === '/owner/move') {
    const former = state.bookings.find(row => row.key === data.key);
    if (target === '/book' && former) return {id:former.id,active:former.active,message:former.events[0]};
    const free = demoSlots(state,visit?.minutes ?? data.minutes,visit?.id);
    if (!free.some(item => item.id === data.slot && item.master === data.master))
      throw Object.assign(new Error('Время уже занято. Пожалуйста, выберите другое.'),{status:409});
  }
  if (target === '/book') {
    const service = data.items.map(item => {
      const detail = line(item);
      return [detail.name,detail.description].filter(Boolean).join(' · ') + (item.count > 1 ? ' × ' + item.count : '');
    }).join(', ');
    const row = {...data, id:state.bookings.length+1, service, active:true, events:[], deliveries:[]};
    demoEvent(row,'Новая запись');
    state.bookings.push(row);
    storeDemo(state);
    return {id:row.id,active:true,message:row.events[0]};
  }
  if (target === '/owner/cancel') {
    visit.active = false;
    demoEvent(visit,'Запись отменена');
  }
  if (target === '/owner/move') {
    const previous = visit.slot;
    Object.assign(visit,{master:data.master,slot:data.slot});
    demoEvent(visit,'Запись перенесена',previous);
  }
  if (target === '/owner/settings') {
    if (data.open >= data.close) throw new Error('Проверьте часы работы.');
    Object.assign(state.settings,{open:data.open,close:data.close});
    for (const m of state.settings.masters) m.off = data.off[m.id];
    for (const item of [...state.settings.services,...state.settings.extras]) item.price = data.prices[item.id];
  }
  storeDemo(state);
  return {};
};

'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const drawer = $('#drawer');
const content = $('#content');
const bottom = $('#bottom');
const admin = $('#admin');
const money = value => value.toLocaleString('ru-RU') + ' ₽';
const duration = value => [Math.floor(value / 60) ? Math.floor(value / 60) + ' ч' : '', value % 60 ? value % 60 + ' мин' : ''].filter(Boolean).join(' ');
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const media = name => window.ceriseMedia?.[name] || name;
const escapeText = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const pad = n => String(n).padStart(2, '0');
const key = () => crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
const cartKey = soloPreview ? 'cerise.cart.master.v1' : 'cerise.cart.v1';
const looks = [
  {name:'Black Cherry', extras:[], bg:'#f8ede7'},
  {name:'Pink Peony', extras:['french'], bg:'#f8eae5'},
  {name:'Pearl Glow', extras:['pearl'], bg:'#fae9e3'},
  {name:'Red Velvet', extras:[]}
];
const weekday = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
let settings, demo, vk, services, extras;
let cart = [], category = 0, slide = 0, screen = '', draft, editIndex = -1;
let guest, master = '', day, chosen, available, moveRow, owner, preferred = '';
let requestKey, requestBody, busy = false, noticeTimer, slotVersion = 0;
const standalone = Boolean(window.ceriseLocal);
const previewId = '';
const isAdmin = () => standalone ? location.hash === '#cabinet' : location.pathname.endsWith('/owner');
const team = () => soloPreview ? settings.masters.slice(0,1) : settings.masters;
const masterInfo = id => settings.masters.find(m => m.id === id);
const portrait = id => media('master-' + settings.masters.findIndex(m => m.id === id) + '.webp');
const period = minutes => `<span class="duration">${icon('clock')}${duration(minutes)}</span>`;
const clock = value => new Date(value).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:settings.timezone});
const dateLabel = value => new Date(value).toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:settings.timezone});
const visitTime = (slot, minutes) => clock(slot) + ' – ' + clock(Date.parse(slot) + minutes * 60000);

async function api(path, body) { return window.ceriseLocal(path, body); }
function notify(text) {
  clearTimeout(noticeTimer);
  const node = $('#notice');
  node.textContent = text;
  node.hidden = false;
  noticeTimer = setTimeout(() => node.hidden = true, 4200);
}

function showError(error) {
  const message = error instanceof TypeError ? 'Нет связи со студией. Проверьте соединение и попробуйте ещё раз.' : error.message;
  if (!drawer.open) return notify(message);
  bottom.querySelector('.error')?.remove();
  const warning = document.createElement('p');
  warning.className = 'error';
  warning.role = 'alert';
  warning.textContent = message;
  bottom.prepend(warning);
}

function line(item) {
  const service = services[item.id];
  const parts = [service,...item.extras.map(id => extras[id])];
  const sum = field => item.count * parts.reduce((total,part) => total + part[field],0);
  return {price:sum('price'), minutes:sum('minutes'), name:service.name,
    description:[item.shade, ...parts.slice(1).map(part => part.name)].filter(Boolean).join(' · ')};
}

function totals(items = cart) {
  const result = {price:0, minutes:0, count:0};
  for (const item of items) {
    const value = line(item);
    result.price += value.price;
    result.minutes += value.minutes;
    result.count += item.count;
  }
  return result;
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    if (!Array.isArray(saved)) return [];
    return saved.filter(item => item && Object.hasOwn(services,item.id) &&
      Number.isInteger(item.count) && item.count >= 1 && item.count <= 10 &&
      Array.isArray(item.extras) && item.extras.every(id => services[item.id].extras.includes(id)) &&
      (!item.shade || looks.some(look => look.name === item.shade))).slice(0,12);
  } catch { return []; }
}

function updateCounter() {
  const count = totals().count;
  const counter = $('#counter');
  const changed = Number(counter.textContent) !== count;
  counter.textContent = count;
  if (changed && !matchMedia('(prefers-reduced-motion: reduce)').matches)
    counter.animate([{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:280});
  $('.basket').setAttribute('aria-label','Корзина, услуг: ' + count);
}

function persist() {
  try { localStorage.setItem(cartKey, JSON.stringify(cart)); }
  catch { notify('Корзина сохранится только до закрытия страницы.'); }
  updateCounter();
  requestKey = null;
  chosen = null;
}

function changeSlide(index) {
  slide = (index + 3) % 3;
  const look = looks[slide];
  $$('.shot').forEach((shot,i) => {
    shot.classList.toggle('current', i === slide);
    shot.setAttribute('aria-hidden',i !== slide);
  });
  $('.hero').style.background = look.bg;
  $('.signature span').textContent = look.name;
  $('.signature').setAttribute('aria-label','Выбрать образ ' + look.name);
  $('.hero').dataset.slide = slide;
  $('#page').textContent = pad(slide + 1);
  $('.meter i').style.transform = 'translateX(' + slide * 100 + '%)';
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('.signature span').animate([{opacity:0, transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:500});
}

function showServices(index) {
  category = index;
  $$('#tabs button').forEach((tab,i) => tab.setAttribute('aria-pressed',i === index));
  $('#service-photo').dataset.category = index;
  $('#service-photo').innerHTML = `<img src="${media('category-' + index + '.webp')}" alt="${settings.categories[index]}">`;
  $('#services-list').innerHTML = settings.services.filter(item => item.category === index).map((item,i) => `
    <button class="service" data-action="service" data-id="${item.id}" style="animation-delay:${i * 45}ms">
      <span><span class="item-name">${item.name}</span>${period(item.minutes)}</span>
      <span class="amount">${money(item.price)}</span><span class="plus">${icon('plus')}</span>
    </button>`).join('');
}


const motion = matchMedia('(prefers-reduced-motion: reduce)');
let autoCompare = !motion.matches;
let before = false;
let looksVisible = false;
let compareTimer;
const gallery = $('#looks');

function showComparison(isBefore) {
  before = isBefore;
  gallery.classList.toggle('show-before',before);
  for (const button of $$('.comparison-switch button'))
    button.setAttribute('aria-pressed', (button.dataset.id === 'before') === before);
  for (const image of $$('.look .result')) image.setAttribute('aria-hidden', before);
  for (const image of $$('.look .original')) image.setAttribute('aria-hidden', !before);
}

function syncComparison() {
  clearTimeout(compareTimer);
  const control = $('.autoplay');
  control.innerHTML = icon(autoCompare ? 'pause' : 'play');
  control.setAttribute('aria-label', autoCompare ? 'Приостановить смену фотографий' : 'Включить смену фотографий');
  const progress = $('.photo-progress i');
  progress.getAnimations().forEach(animation => animation.cancel());
  if (!autoCompare || !looksVisible || drawer.open || proposal.open || document.hidden || isAdmin()) return;
  if (!motion.matches) {
    progress.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}], {duration:4000,fill:'forwards'});
  }
  compareTimer = setTimeout(() => {
    showComparison(!before);
    syncComparison();
  },4000);
}

const galleryObserver = new IntersectionObserver(([entry]) => {
  looksVisible = entry.isIntersecting;
  syncComparison();
}, {rootMargin:'-100px 0px 0px',threshold:0.15});
galleryObserver.observe($('#collection'));
document.addEventListener('visibilitychange',syncComparison);
motion.addEventListener('change',() => {
  autoCompare = !motion.matches;
  syncComparison();
});

const revealObserver = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.remove('waiting');
    revealObserver.unobserve(entry.target);
  }
});

function fillStore() {
  $('#tabs').innerHTML = settings.categories.map((name,i) => `<button data-action="category" data-id="${i}">${name}</button>`).join('');
  showServices(category);
  $('#collection').innerHTML = looks.map((look,i) => `
    <button class="look reveal" data-action="look" data-id="${i}">
      <span class="crop">
        <img class="original" loading="lazy" data-photo="${media('before-' + i + '.webp')}" alt="До маникюра ${look.name}">
        <img class="result" loading="lazy" data-photo="${media('look-' + i + '.webp')}" alt="После маникюра ${look.name}">
      </span>
      <span class="look-name">${look.name}<span class="plus">${icon('plus')}</span></span>
    </button>`).join('');
  $('#artists').innerHTML = team().map(m => `<button data-action="artist" data-id="${m.id}">
    <img loading="lazy" src="${portrait(m.id)}" alt="">${m.name}</button>`).join('');
  $('#hours').textContent = pad(settings.open) + ':00 — ' + pad(settings.close) + ':00';
  $('#demo-caption').textContent = demo ? 'Демо студии · Адрес, мастера и запись для примера' : '© Cerise';
  $('#offer').hidden = !demo;
  $('.invitation').hidden = !demo;
  $('#owner-link').href = viewUrl('cabinet');
  if (soloPreview) {
    $('#intro-label').textContent = 'София · Мастер в Самаре';
    $('#nav [href="#looks"]').textContent = 'Мои работы';
    $('#nav [href="#studio"]').textContent = 'О мастере';
    $('#nav [href="#contacts"]').textContent = 'Как меня найти';
    $('#looks h2').innerHTML = 'Мои <em>работы</em>';
    $('.about-copy h2').innerHTML = 'Я <em>София</em>';
    $('.about-copy p').textContent = 'Принимаю в своём кабинете на Фрунзе. Люблю тонкий френч, чистые оттенки и аккуратную форму на любой длине.';
    $('.about-copy p+p').textContent = 'Подберу покрытие под ваш ритм жизни. Если хочется провести час в тишине, просто скажите об этом перед визитом.';
    $('.about-copy .line-link').innerHTML = 'Записаться ко мне ' + icon('go');
    $('#contacts h2').innerHTML = 'Как меня <em>найти</em>';
    $('#demo-caption').textContent = 'Демо мастера · Адрес и запись для примера';
  }
  showComparison(false);
  syncComparison();
  revealObserver.disconnect();
  for (const node of $$('.reveal')) {
    node.classList.toggle('waiting',!motion.matches && node.getBoundingClientRect().top > innerHeight);
    revealObserver.observe(node);
  }
}

function panel(name, title, body, footer = '', back = false) {
  screen = name;
  $('#dialog-title').textContent = title;
  $('.back').hidden = !back;
  content.dataset.screen = name;
  content.innerHTML = body;
  bottom.innerHTML = footer;
  content.scrollTop = 0;
  if (!drawer.open) {
    drawer.showModal();
    syncComparison();
  }
  $('.close').focus({preventScroll:true});
}

function cta(label, action, disabled = false) {
  return `<button class="pill" data-action="${action}" ${disabled ? 'disabled' : ''}>${label} ${icon('arrow')}</button>`;
}

function totalBar(value, label, action, disabled = false) {
  return `<div class="summary" aria-live="polite">${period(value.minutes)}<b>${money(value.price)}</b></div>${cta(label,action,disabled)}`;
}

function quantity(count, id) {
  return `<div class="qty">
    <button data-action="less" data-id="${id}" aria-label="Уменьшить количество" ${count === 1 ? 'disabled' : ''}>${icon('minus')}</button>
    <span>${count}</span>
    <button data-action="more" data-id="${id}" aria-label="Увеличить количество" ${count === 10 ? 'disabled' : ''}>${icon('plus')}</button>
  </div>`;
}

function editService(id, index = -1, lookIndex = -1) {
  editIndex = index;
  const look = looks[lookIndex];
  draft = index >= 0 ? structuredClone(cart[index]) : {id, extras:[...(look?.extras || [])], count:1, shade:look?.name || ''};
  renderDraft();
}

function renderDraft() {
  const service = services[draft.id];
  const lookIndex = looks.findIndex(item => item.name === draft.shade);
  const options = service.extras.map(id => extras[id]);
  const image = lookIndex >= 0 ? 'look-' + lookIndex : 'category-' + service.category;
  const editing = editIndex >= 0;
  const title = editing ? 'Изменить услугу' : draft.shade || settings.categories[service.category];
  const details = `<div class="product"><img class="thumb" src="${media(image + '.webp')}" alt=""><div>
      <div class="display">${service.name.replace('гель-лак','гель‑лак')}</div>
      <span class="duration">${money(service.price)} · ${duration(service.minutes)}${draft.shade && editing ? ' · ' + draft.shade : ''}</span>
    </div></div>`;
  panel('service',title,`
    ${lookIndex >= 0 && !editing ? `<img class="detail-image" src="${media(image + '.webp')}" alt="${draft.shade}"><p class="display">${service.name}</p><p class="duration">${money(service.price)} · ${duration(service.minutes)}</p>` : details}
    <p class="hint" style="margin-top:12px">${service.description}</p>
    ${editing ? `<select id="swap" aria-label="Заменить услугу" style="margin-top:16px">${settings.services.map(item => `<option value="${item.id}" ${item.id === service.id ? 'selected' : ''}>${item.name}</option>`).join('')}</select>` : ''}
    <h3 class="subhead">Дополнения</h3>
    ${options.map(item => `<label class="option"><input type="checkbox" name="extra" value="${item.id}" ${draft.extras.includes(item.id) ? 'checked' : ''}>
      <span>${item.name}<small>+ ${duration(item.minutes)}</small></span><strong>+ ${money(item.price)}</strong></label>`).join('')}
    <div class="menu-row">Количество ${quantity(draft.count,'draft')}</div>`,
    totalBar(line(draft),editing ? 'Сохранить изменения' : 'Добавить в корзину','save'),editing);
}

function refreshDraft() {
  const look = looks.find(item => item.name === draft.shade);
  if (look && (look.extras.some(id => !draft.extras.includes(id)) ||
      draft.extras.some(id => extras[id].family === 'finish' && !look.extras.includes(id)))) {
    draft.shade = '';
    renderDraft();
    return;
  }
  bottom.innerHTML = totalBar(line(draft),editIndex >= 0 ? 'Сохранить изменения' : 'Добавить в корзину','save');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    bottom.querySelector('b').animate([{opacity:0.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:250});
  $('.qty').outerHTML = quantity(draft.count,'draft');
}

function cartView() {
  if (!cart.length) {
    panel('cart','Корзина',`<div class="empty"><img src="${media('cherries.svg')}" alt="">
      <h3 class="display">В корзине пока пусто</h3><p class="hint">Начните с маникюра, педикюра или ухода.</p>
      ${cta('Выбрать услуги','catalog')}</div>`);
    return;
  }
  const total = totals();
  const tooLong = total.minutes > (settings.close - settings.open) * 60;
  panel('cart','Корзина', cart.map((item,i) => {
    const entry = line(item);
    return `<article class="cart-line">
      <div class="cost"><h3 class="display">${entry.name}</h3><b>${money(entry.price)}</b></div>
      ${entry.description ? `<p class="hint">${entry.description}</p>` : ''}${period(entry.minutes)}
      <div class="controls">${quantity(item.count,i)}<button class="text" data-action="edit" data-id="${i}">Изменить</button>
      <button class="text muted" data-action="remove" data-id="${i}">Удалить</button></div></article>`;
  }).join('') + `<button class="cart-add" data-action="catalog">${icon('plus')} Ещё услуги</button>
    <p class="hint">Один мастер выполнит все процедуры по очереди.</p>`,
    (tooLong ? '<p class="error">Визит длиннее рабочего дня. Разделите услуги на две записи.</p>' : '') +
    totalBar(total,'Выбрать время','schedule',tooLong));
}

function goCatalog() {
  if (drawer.open) drawer.close();
  if (isAdmin()) {
    location.href = viewUrl('services');
    return;
  }
  $('#services').scrollIntoView();
}

function dateRange() {
  const values = new Intl.DateTimeFormat('sv-SE',{timeZone:settings.timezone}).format(new Date());
  const first = new Date(values + 'T12:00:00Z');
  return Array.from({length:14},(_,i) => new Date(+first + i * 86400000));
}

async function schedule(row = null, keep = false) {
  moveRow = row;
  if (!keep) {
    master = team().length === 1 ? team()[0].id : row?.master || preferred;
    chosen = day = null;
  }
  const version = ++slotVersion;
  panel('schedule',row ? 'Перенос записи' : 'Дата и время','<p>Проверяем расписание…</p>','',true);
  const url = row ? 'owner/slots?minutes=' + row.minutes + '&exclude=' + row.id : 'slots?minutes=' + totals().minutes;
  let slots;
  try {
    slots = await api(url);
  } catch (error) {
    if (version !== slotVersion || !drawer.open || screen !== 'schedule') return;
    content.innerHTML = '<button class="text" data-action="schedule-retry">Проверить ещё раз</button>';
    throw error;
  }
  if (version !== slotVersion || !drawer.open || screen !== 'schedule') return;
  available = slots;
  renderSchedule();
}

function renderSchedule() {
  const filtered = available.filter(item => !master || item.master === master);
  const days = dateRange();
  const free = new Set(filtered.map(item => item.day));
  if (!free.has(day)) day = filtered[0]?.day;
  const times = new Map();
  for (const slot of filtered) if (slot.day === day && !times.has(slot.time)) times.set(slot.time,slot);
  if (chosen && !filtered.some(item => item.day === day && item.id === chosen.id && item.master === chosen.master)) chosen = null;
  const months = [...new Set(days.map(date => date.toLocaleDateString('ru-RU',{month:'long',timeZone:'UTC'})))];
  content.innerHTML = `<p class="hint">${moveRow ? 'Запись №' + moveRow.id : 'Самара'} · ${duration(moveRow?.minutes ?? totals().minutes)} · местное время</p>
    <div class="choice-grid" ${team().length === 1 ? 'hidden' : ''}>
    ${(team().length === 1 ? [] : [{id:'',name:'Любой'}, ...team()]).map(m => `<button class="artist" data-action="master" data-id="${m.id}" aria-pressed="${master === m.id}">
      ${m.id ? `<img src="${portrait(m.id)}" alt="">` : `<span class="any"><img src="${media('cherries.svg')}" alt=""></span>`}${m.name}</button>`).join('')}</div>
    <h3 class="subhead" style="text-transform:capitalize;margin-top:12px">${months.join(' — ')}</h3>
    <div class="days">${days.map(date => {
      const id = date.toISOString().slice(0,10);
      return `<button class="day" data-action="day" data-id="${id}" aria-pressed="${day === id}" ${free.has(id) ? '' : 'disabled'}>
        <small>${weekday[(date.getUTCDay()+6)%7]}</small> ${date.getUTCDate()}<span class="visually-hidden"> ${dateLabel(date).replace(/^\d+\s*/, '')}</span></button>`;
    }).join('')}</div>
    ${times.size ? `<h3 class="subhead">Свободное время · ${dateLabel(day + 'T12:00Z')}</h3>
      <div class="times">${[...times].map(([time,slot]) => `<button class="time" data-action="time" data-id="${slot.id}" aria-pressed="${chosen?.id === slot.id}">${time}</button>`).join('')}</div>` :
      '<p class="subhead">Нет окон на весь визит. Попробуйте изменить состав услуг.</p>'}`;
  scheduleFooter();
}

function scheduleFooter() {
  const total = moveRow || totals();
  const label = chosen ? masterInfo(chosen.master).name + ' · ' + visitTime(chosen.id,total.minutes) : 'Выберите время начала';
  bottom.innerHTML = `<div class="summary"><span class="hint">${label}</span><b>${money(total.price)}</b></div>` +
    cta(moveRow ? 'Перенести запись' : 'Продолжить',moveRow ? 'move-save' : 'contact',!chosen);
}

function contact() {
  if (!chosen) return;
  guest ??= demo ? {name:'Анна',phone:'+7 000 000-00-00'} : {name:'',phone:''};
  panel('contact','Ваша запись',`<div class="when"><img src="${portrait(chosen.master)}" alt="">
    <div>${dateLabel(chosen.id)}<br><b>${visitTime(chosen.id,totals().minutes)}</b><small>Мастер · ${masterInfo(chosen.master).name}</small></div>
    <button class="text" data-action="back">Изменить</button></div>
    ${cart.map(item => {
      const entry = line(item);
      return `<div class="menu-row"><div>${entry.name}${item.count > 1 ? ' × ' + item.count : ''}<div class="hint">${entry.description}</div></div><span style="white-space:nowrap">${money(entry.price)}</span></div>`;
    }).join('')}
    <form id="guest">
      <label>Имя<input name="name" readonly required minlength="2" maxlength="80" autocomplete="${demo ? 'off' : 'given-name'}" value="${escapeText(guest.name)}" placeholder="Как к вам обращаться"></label>
      <label>Телефон<input type="tel" name="phone" readonly required maxlength="28" autocomplete="${demo ? 'off' : 'tel'}" value="${escapeText(guest.phone)}" placeholder="+7 999 123-45-67"></label>
    </form>
    <p class="hint">${demo ? 'Пробная запись. Данные заполнены для примера. Визит и уведомление VK демонстрационные.' : 'Оплата после визита в студии.'}</p>`,
    totalBar(totals(),demo ? 'Подтвердить демозапись' : 'Подтвердить запись','confirm'),true);
}

async function submitVisit() {
  const form = $('#guest');
  if (!form.reportValidity()) return;
  const name = guest.name.trim();
  const phone = guest.phone.trim();
  if (name.length < 2 || !/^\+?[0-9 ()-]{10,28}$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g,'')))
    throw new Error('Проверьте имя и номер телефона.');
  const {price,minutes} = totals();
  const data = {items:cart, name, phone, slot:chosen.id, master:chosen.master, price, minutes};
  const fingerprint = JSON.stringify(data);
  if (!requestKey || fingerprint !== requestBody) {
    requestKey = key();
    requestBody = fingerprint;
  }
  const reply = await api('book',{...data,key:requestKey});
  if (!reply.active) throw new Error('Эта запись отменена. Выберите время заново.');
  cart = [];
  preferred = '';
  guest = null;
  persist();
  panel('done',demo ? 'Демозапись' : 'Запись',`<div class="empty" style="padding:4vh 0 2vh">
    <img src="${media('cherries.svg')}" alt="">
    <h3 class="display">${demo ? 'Пробная запись создана' : 'Ждём вас в Cerise'}</h3>
    <p>№ ${reply.id} · ${dateLabel(data.slot)}, ${visitTime(data.slot,minutes)}<br>${masterInfo(data.master).name} · ${money(price)}</p>
    <p class="hint">${settings.address}</p></div>
    ${demo ? `<details class="vk-example" open><summary><img src="${media('cherries.svg')}" alt="">Пример уведомления VK</summary><pre>${escapeText(sampleMessage(reply.message))}</pre></details>
    <p class="hint">${standalone ? 'Демозапись видна только в этом браузере.' : 'Запись сохранена в локальном кабинете.'} Сообщения не отправляются.</p>
    <div class="done-actions"><button data-action="cabinet" class="line-link">${cabinetName()} ${icon('go')}</button>
      <button class="demo-link" data-action="offer">Хочу такую запись на своём сайте ${icon('arrow')}</button></div>` : ''}`,cta('Готово','close'));
}

function closeMenu() {
  $('#nav').classList.remove('open');
  $('.nav-toggle').setAttribute('aria-expanded','false');
  $('.nav-toggle').innerHTML = icon('menu');
}

function back() {
  if (screen === 'contact') return schedule(null,true);
  if (moveRow || screen === 'settings') return drawer.close();
  cartView();
}

async function action(button) {
  const {action,id} = button.dataset;
  if (button.closest('#proposal')) return offerAction(action,id,button);
  if (action !== 'menu') closeMenu();
  switch(action) {
    case 'offer': return showOffer(id);
    case 'offer-prices': return showOffer(undefined,'prices');
    case 'reload': return location.reload();
    case 'menu': {
      const open = $('#nav').classList.toggle('open');
      button.setAttribute('aria-expanded',open);
      button.innerHTML = icon(open ? 'close' : 'menu');
      return;
    }
    case 'prev': return changeSlide(slide-1);
    case 'next': return changeSlide(slide+1);
    case 'compare':
      autoCompare = false;
      showComparison(id === 'before');
      return syncComparison();
    case 'autoplay':
      autoCompare = !autoCompare;
      return syncComparison();
    case 'featured': return editService('gel',-1,slide);
    case 'look': return editService('gel',-1,+id);
    case 'category': return showServices(+id);
    case 'service': return editService(id);
    case 'artist':
      preferred = id;
      if (cart.length && totals().minutes <= (settings.close-settings.open)*60) return schedule();
      goCatalog();
      notify('Мастер — ' + masterInfo(id).name + '. Выберите услуги.');
      return;
    case 'book': return cart.length ? cartView() : goCatalog();
    case 'cart': return cartView();
    case 'catalog': return goCatalog();
    case 'edit': return editService(cart[id].id,+id);
    case 'less':
    case 'more': {
      const item = id === 'draft' ? draft : cart[id];
      item.count = Math.min(10,Math.max(1,item.count + (action === 'less' ? -1 : 1)));
      if (id === 'draft') return refreshDraft();
      const position = content.scrollTop;
      persist();
      cartView();
      content.scrollTop = position;
      return;
    }
    case 'save':
      if (editIndex >= 0) cart[editIndex] = draft;
      else {
        const same = cart.find(item => item.id === draft.id && item.shade === draft.shade &&
          item.extras.length === draft.extras.length && item.extras.every(extra => draft.extras.includes(extra)));
        if (same && same.count + draft.count <= 10) same.count += draft.count;
        else if (cart.length >= 12) throw new Error('В корзине уже 12 позиций. Завершите текущую запись.');
        else cart.push(draft);
      }
      persist();
      return cartView();
    case 'remove':
      cart.splice(+id,1);
      persist();
      return cartView();
    case 'schedule': return schedule();
    case 'schedule-retry': return schedule(moveRow,true);
    case 'master':
      master = id;
      chosen = null;
      return renderSchedule();
    case 'day':
      day = id;
      chosen = null;
      return renderSchedule();
    case 'time':
      chosen = available.find(item => item.id === id && (!master || item.master === master));
      $$('.time').forEach(t => t.setAttribute('aria-pressed',t === button));
      return scheduleFooter();
    case 'contact': return contact();
    case 'confirm': return submitVisit();
    case 'back': return back();
    case 'close': return drawer.close();
    case 'cabinet':
      drawer.close();
      if (!isAdmin()) location.href = viewUrl('cabinet');
      return;
    default: return ownerAction(action,id);
  }
}

document.addEventListener('click',async event => {
  const button = event.target.closest('button[data-action]');
  if (!button) {
    if (!event.target.closest('.nav-toggle') && $('#nav').classList.contains('open')) closeMenu();
    if (event.target === drawer && !busy) drawer.close();
    return;
  }
  if (busy || !settings && button.dataset.action !== 'reload') return;
  const locked = ['confirm','move-save','cancel-yes','save-settings','retry'].includes(button.dataset.action);
  if (locked) { busy = true; button.disabled = true; }
  try {
    await action(button);
  } catch (error) {
    if (error.status === 409) {
      chosen = null;
      await schedule(moveRow,true).catch(showError);
    }
    showError(error);
  } finally {
    if (locked) { busy = false; button.disabled = false; }
  }
});

drawer.addEventListener('cancel',event => { if (busy) event.preventDefault(); });
drawer.addEventListener('close',() => { moveRow = null; syncComparison(); });
document.addEventListener('keydown',event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('input',event => {
  if (event.target.closest('#guest')) guest[event.target.name] = event.target.value;
});
document.addEventListener('submit',event => {
  event.preventDefault();
  if (event.target.id === 'guest') $('[data-action="confirm"]').click();
});
document.addEventListener('change',event => {
  const input = event.target;
  if (input.name === 'extra') {
    const group = extras[input.value].family;
    if (group && input.checked) {
      for (const check of $$('input[name=extra]')) if (check !== input && extras[check.value].family === group) check.checked = false;
    }
    draft.extras = $$('input[name=extra]:checked').map(node => node.value);
    refreshDraft();
  }
  if (input.id === 'swap') {
    const kept = draft.extras.filter(id => services[input.value].extras.includes(id));
    draft = {id:input.value, extras:kept, count:draft.count, shade:''};
    renderDraft();
  }
  if (input.id === 'filter') renderOwner();
});
window.addEventListener('storage',event => {
  if (event.key !== cartKey || !settings) return;
  cart = loadCart();
  updateCounter();
  if (drawer.open && !isAdmin() && !busy && !['done','offer'].includes(screen)) cartView();
});

let startX, startY;
$('.campaign').addEventListener('touchstart',event => {
  startX = event.touches[0].clientX;
  startY = event.touches[0].clientY;
},{passive:true});
$('.campaign').addEventListener('touchend',event => {
  const delta = event.changedTouches[0].clientX-startX;
  if (Math.abs(delta) > 48 && Math.abs(delta) > Math.abs(event.changedTouches[0].clientY-startY))
    changeSlide(slide + (delta < 0 ? 1 : -1));
},{passive:true});
const sectionLinks = $$('#nav a');
function trackSection() {
  $('.top').classList.toggle('lift',scrollY > 8);
  const mark = $('.top').getBoundingClientRect().bottom + Math.min(innerHeight * .28,230);
  const current = sectionLinks.findLast(link => $(link.hash).getBoundingClientRect().top <= mark);
  for (const link of sectionLinks) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',trackSection,{passive:true});
window.addEventListener('resize',trackSection);

async function addSampleVisits() {
  const examples = [
    {id:'gel', name:'Полина', time:'10:30', extras:['french']},
    {id:'dry', name:'Мария', time:'13:00', extras:[]},
    {id:'japan', name:'Елена', time:'16:00', extras:[]}
  ];
  for (const [i,example] of examples.entries()) {
    const items = [{id:example.id, count:1, extras:example.extras}];
    const {price,minutes} = totals(items);
    const slots = await api('slots?minutes=' + minutes);
    const slot = slots.find(s => s.time === example.time && s.master === team()[i % team().length].id);
    if (!slot) continue;
    await api('book',{key:'cerise-sample-visit-' + i, items, minutes, price, name:example.name,
      phone:'+7 000 000-00-0' + (i + 1), slot:slot.id, master:slot.master});
  }
}

async function loadOwner() {
  owner = await api('owner');
  if (demo && (standalone || previewId) && owner.role === 'owner' && !owner.bookings.length) {
    await addSampleVisits();
    owner = await api('owner');
  }
  renderOwner();
}

function deliveryLabel(delivery) {
  const {name,status,retry_at} = delivery;
  const state = status.startsWith('accepted:') ? 'принято VK' : status === 'pending' ? 'в очереди' :
    retry_at ? 'ожидает повтора' : 'ошибка отправки';
  return escapeText(name) + ' · ' + state;
}

function renderOwner() {
  const canEdit = owner.role === 'owner';
  const filter = team().length === 1 ? team()[0].id : $('#filter')?.value || '';
  const rows = owner.bookings.filter(row => !filter || row.master === filter);
  const active = rows.filter(row => row.active);
  const cancelled = rows.filter(row => !row.active);
  admin.innerHTML = `<div class="schedule-head"><h2>Расписание</h2>
    <a class="line-link" href="${viewUrl('home')}">На сайт студии ${icon('go')}</a>
    ${demo ? `<button class="demo-link" data-action="offer">Хочу такой кабинет ${icon('go')}</button>` : ''}</div>
    <div class="admin-tools">
      <select aria-label="Мастер" id="filter" ${team().length === 1 ? 'hidden' : ''} style="max-width:220px"><option value="">Все мастера</option>
      ${team().map(m => `<option value="${m.id}" ${filter === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}</select>
      <div class="row"><button class="minor" data-action="refresh">Обновить</button>
      ${canEdit ? '<button class="minor" data-action="settings">График и цены</button>' : ''}
      <a class="pill" href="${viewUrl('services')}">Новая запись ${icon('go')}</a></div>
    </div>
    <p class="hint">${demo ? 'Демокабинет · Изменения видны только в этом браузере' :
      vk ? 'Уведомления VK подключены' : 'VK не подключён'} · ${canEdit ? 'Владелец' : 'Сотрудник'} · Время Самары</p>
    <h3 class="subhead">В расписании · ${active.length}</h3>
    ${active.map(ownerCard).join('') || '<p class="hint">Здесь появятся записи по выбранным мастерам.</p>'}
    ${cancelled.length ? `<details><summary>Отменённые · ${cancelled.length}</summary>${cancelled.map(ownerCard).join('')}</details>` : ''}`;
}

function ownerCard(row) {
  const canEdit = owner.role === 'owner';
  const retry = row.deliveries?.some(d => !d.status.startsWith('accepted:') && d.status !== 'pending');
  return `<article class="admin-card">
    <div class="booking-time"><img src="${portrait(row.master)}" alt=""><div><p class="hint">${dateLabel(row.slot)} · ${masterInfo(row.master).name}</p>
      <div class="display">${visitTime(row.slot,row.minutes)}</div><p>${money(row.price)}</p></div></div>
    <div><h3>${escapeText(row.name)} · ${escapeText(row.phone)}</h3>
      <p>${escapeText(row.service)}</p>
      ${canEdit ? `<details><summary>${demo ? 'Примеры сообщений VK' : 'Уведомления VK'}</summary>
        ${row.deliveries.map(d => `<p>${deliveryLabel(d)}</p>`).join('')}
        ${retry ? `<button class="text" data-action="retry" data-id="${row.id}">Повторить отправку</button>` : ''}
        ${row.events.map(message => `<pre>${escapeText(sampleMessage(message))}</pre>`).join('')}</details>` : ''}</div>
    ${canEdit && row.active ? `<div class="row"><button class="minor" data-action="move" data-id="${row.id}">Перенести</button>
        <button class="minor" data-action="cancel" data-id="${row.id}">Отменить</button></div>` : ''}</article>`;
}

function showSettings() {
  panel('settings','График и цены',`<form class="settings">
    <label class="field">Открытие, час<input type="number" name="open" min="0" max="22" required value="${settings.open}"></label>
    <label class="field">Закрытие, час<input type="number" name="close" min="1" max="23" required value="${settings.close}"></label>
    <p class="subhead">Рабочие дни</p><p class="hint">Изменения влияют на свободные окна. Ранее оформленные визиты сохранятся.</p>
    ${team().map(m => `<h3 class="subhead">${m.name}</h3><div class="row shifts">
      ${weekday.map((day,i) => `<label><input type="checkbox" name="${m.id}" value="${i}" ${m.off.includes(i) ? '' : 'checked'}>${day}</label>`).join('')}</div>`).join('')}
    ${['services','extras'].map(group => `<h3 class="subhead">${group === 'services' ? 'Услуги' : 'Дополнения'}, ₽</h3>
      ${settings[group].map(item => `<label class="field">${item.name}<input name="price-${item.id}" type="number" min="1" max="100000" required value="${item.price}"></label>`).join('')}`).join('')}
    </form>`,cta('Сохранить','save-settings'));
}

async function ownerAction(action,id) {
  const visit = owner?.bookings.find(row => row.id === +id);
  if (action === 'refresh') return init();
  if (action === 'settings') return showSettings();
  if (action === 'move') return schedule(visit);
  if (action === 'cancel') {
    panel('cancel','Отменить запись?',`<div class="display">${escapeText(visit.name)}</div>
      <p>${dateLabel(visit.slot)}, ${visitTime(visit.slot,visit.minutes)}</p>
      <p class="subhead">Время станет доступно для записи.</p>
      <button class="text" data-action="close">Оставить запись</button>`,
      `<button class="pill" data-action="cancel-yes" data-id="${id}">Да, отменить визит ${icon('arrow')}</button>`);
    return;
  }
  if (action === 'save-settings') {
    const form = $('.settings');
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const off = {};
    for (const m of settings.masters) {
      if (!team().includes(m)) { off[m.id] = m.off; continue; }
      const shifts = values.getAll(m.id).map(Number);
      off[m.id] = weekday.map((_,i) => i).filter(i => !shifts.includes(i));
    }
    const prices = {};
    for (const item of [...settings.services,...settings.extras]) prices[item.id] = +values.get('price-' + item.id);
    await api('owner/settings',{open:+values.get('open'),close:+values.get('close'),off,prices});
  } else if (action === 'move-save') {
    await api('owner/move',{id:moveRow.id,slot:chosen.id,master:chosen.master});
  } else if (action === 'cancel-yes') {
    await api('owner/cancel',{id:+id});
  } else if (action === 'retry') {
    await api('owner/retry',{id:+id});
  } else return;
  drawer.close();
  await init();
  notify(action === 'retry' ? 'Повтор запланирован' : 'Изменения сохранены');
}

let firstVisit = true;
async function init() {
  const response = await api('site');
  ({settings,demo,vk} = response);
  if (firstVisit) readInvitation();
  services = Object.fromEntries(settings.services.map(item => [item.id,item]));
  extras = Object.fromEntries(settings.extras.map(item => [item.id,item]));
  cart = loadCart();
  updateCounter();
  document.body.classList.toggle('admin-view',isAdmin());
  admin.hidden = !isAdmin();
  const ownerLink = $('.open-owner');
  ownerLink.href = viewUrl(isAdmin() ? 'home' : 'cabinet');
  ownerLink.querySelector('span').textContent = isAdmin() ? (soloPreview ? 'К сайту мастера' : 'К сайту студии') : cabinetName();
  document.body.classList.toggle('solo-preview',soloPreview);
  $('#owner-link').innerHTML = cabinetName() + ' ' + icon('go');
  if (demo) applyBrand();
  if (isAdmin()) {
    document.title = cabinetName() + ' · Cerise';
    $('.brand').href = viewUrl('home');
    await loadOwner();
    if (demo) applyBrand();
  } else {
    document.title = soloPreview ? 'София · Мастер маникюра в Самаре' : 'Cerise — маникюр и педикюр в Самаре';
    fillStore();
    trackSection();
    if (demo) applyBrand();
    if (demo && firstVisit && (!location.hash || location.hash === '#proposal') && !proposal.open)
      showOffer();
    const destination = document.getElementById(location.hash.slice(1));
    if (destination?.matches('#shop section')) {
      await document.fonts.ready;
      const isCurrent = () => !isAdmin() && location.hash === '#' + destination.id;
      if (isCurrent()) destination.scrollIntoView({behavior:'instant'});
      // A late browser fragment jump can use the fallback font on the initial visit.
      if (firstVisit && destination.id !== 'home') {
        const settle = () => requestAnimationFrame(() => requestAnimationFrame(() => {
          if (!isCurrent() || proposal.open || drawer.open) return;
          const offset = destination.getBoundingClientRect().top - $('.top').getBoundingClientRect().bottom;
          if (Math.abs(offset) > 1 && Math.abs(offset) < 56)
            window.scrollBy({top:offset,behavior:'instant'});
        }));
        if (document.readyState === 'complete') settle();
        else window.addEventListener('load',settle,{once:true});
      }
    }
  }
  if (!proposal.open && !isAdmin()) loadPhotos();
  firstVisit = false;
}
window.addEventListener('hashchange',() => {
  if (readInvitation()) {
    if (drawer.open) drawer.close();
    applyBrand();
    showOffer();
  } else if (demo && location.hash === '#proposal' && !proposal.open) showOffer();
  if (standalone && isAdmin() !== document.body.classList.contains('admin-view')) {
    if (drawer.open) drawer.close();
    window.scrollTo({top:0,behavior:'instant'});
    init().catch(showError);
  }
});
init().finally(() => document.documentElement.removeAttribute('data-intro')).catch(error => {
  showError(error);
  const target = isAdmin() ? admin : $('#services-list');
  target.innerHTML = '<p>Не удалось загрузить данные. <button class="text" data-action="reload">Попробовать ещё раз</button></p>';
});

function loadPhotos() {
  for (const image of document.querySelectorAll('img[data-photo]')) {
    image.src = image.dataset.photo;
    image.removeAttribute('data-photo');
  }
}
proposal.addEventListener('close', loadPhotos);
