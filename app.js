
class DCLogic{constructor(){this.props={};}setState(n){const was=this.state.screen;Object.assign(this.state,n);this.render&&this.render();
 if(this.state.screen!==was&&!this.popping){history.pushState({screen:this.state.screen,id:this.state.id},'');scrollTo({top:0,behavior:'instant'});}}}

class Component extends DCLogic {
  state = { screen: 'home', hero: 0, id: 'item8', cat: 'all', view: 'full', size: '17', bank: 'Kaspi', hinting: false, wrap: true, picks: '', order: '', city: 'Астана', tryOn: true, done: false, cal: 0, cardW: 240, calSize: 17 };
  // Carousel: a new photo every 6 s, unless paused, hovered, focused or off the home screen.
  componentDidMount() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.setState({ paused: true });
    this.startTimer();
  }
  componentWillUnmount() { clearInterval(this.timer); }
  startTimer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (this.state.screen === 'home' && !this.state.paused && !this.held) this.setState({ hero: this.state.hero + 1 });
    }, 6000);
  }
  goSlide(n) { this.startTimer(); this.setState({ hero: n }); }
  renderVals() {
    const s = this.state;
    const items = [
      { id: 'item8', cat: 'chain', name: 'Подвеска «Тұмар»', maker: 'Мастерская Б', metal: 'демо-изделие', ring: false, img: 'img/p_pendant.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 132000 },
      { id: 'item4', cat: 'ear', name: 'Серьги «Өрім»', maker: 'Мастерская А', metal: 'демо-изделие', ring: false, img: 'img/p_hoops.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 58000 },
      { id: 'item2', cat: 'ear', name: 'Серьги «Шық»', maker: 'Мастерская Б', metal: 'демо-изделие', ring: false, img: 'img/p_studs.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 185000 },
      { id: 'item7', cat: 'ring', name: 'Кольцо «Мөр»', maker: 'Мастерская А', metal: 'демо-изделие', ring: true, img: 'img/p_signet.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 74000 },
      { id: 'item3', cat: 'brace', name: 'Браслет «Бұрым»', maker: 'Мастерская Б', metal: 'демо-изделие', ring: false, img: 'img/p_chain.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 165000 },
      { id: 'item6', cat: 'chain', name: 'Подвеска «Ай»', maker: 'Мастерская А', metal: 'демо-изделие', ring: false, img: 'img/p_moon.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 210000 },
      { id: 'look1', cat: 'chain', name: 'Подвеска «Нүкте»', maker: 'Мастерская А', metal: 'демо-изделие', ring: false, img: 'img/k_pendant.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 64000 },
      { id: 'look2', cat: 'ring', name: 'Кольцо «Жұлдыз»', maker: 'Мастерская А', metal: 'демо-изделие', ring: true, img: 'img/k_ring.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 89000 },
      { id: 'look3', cat: 'ring', name: 'Кольцо «Тал»', maker: 'Мастерская А', metal: 'демо-изделие', ring: true, img: 'img/k_band.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 52000 },
      { id: 'item1', cat: 'ring', name: 'Кольцо «Көк тас»', maker: 'Мастерская Б', metal: 'демо-изделие', ring: true, img: 'img/p_blue.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 420000 },
      { id: 'item5', cat: 'ear', name: 'Серьги «Ақ гүл»', maker: 'Мастерская А', metal: 'демо-изделие', ring: false, img: 'img/p_white.jpg', pos: '50% 50%', origin: '50% 50%', scale: 1, fit: 'cover', sum: 96000 }
    ];
    const money = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ₸';
    items.forEach((p) => { p.price = money(p.sum); p.month = money(Math.floor(p.sum / 12)); });
    const picks = s.picks ? s.picks.split(',') : [];
    const byId = (id) => items.find((p) => p.id === id);
    const total = (ids) => ids.reduce((n, id) => n + byId(id).sum, 0);
    const toggle = (id) => () => this.setState({ picks: (picks.includes(id) ? picks.filter((x) => x !== id) : picks.concat(id).slice(-3)).join(',') });
    const top = () => { if (typeof window !== 'undefined') window.scrollTo(0, 0); };
    const go = (patch) => () => { this.setState(patch); top(); };
    const toCatalog = (cat) => () => { this.setState({ screen: 'home', cat }); setTimeout(() => { const el = document.getElementById('collections'); if (el) el.scrollIntoView(); }, 0); };
    const orderIds = s.order ? s.order.split(',') : [];
    const canTry = s.city !== 'Другой город';
    const match = (p) => s.cat === 'all' || p.cat === s.cat || (s.cat === 'under' && p.sum <= 100000) || s.cat === p.maker;
    const slides = [
      { img: 'img/h_hands.jpg', alt: 'Руки с кольцами, тёмный свитер', pos: '50% 50%', bg: '#1F1D1B' },
      { img: 'img/h_scarf.jpg', alt: 'Девушка в светлом платке с крупной серьгой', pos: '50% 35%', bg: '#1B2233' },
      { img: 'img/h_ring.jpg', alt: 'Золотое кольцо на светлой ткани', pos: '50% 50%', bg: '#4A3526' }
    ];
    const at = ((s.hero % slides.length) + slides.length) % slides.length;
    const chip = (on) => ({ on, bg: on ? '#1C1B1A' : '#FFFFFF', fg: on ? '#F8F5F0' : '#1C1B1A', border: on ? '#1C1B1A' : '#EAE4DC' });
    const open = (id) => () => { this.setState({ screen: 'product', id, view: 'full', hinting: false }); if (typeof window !== 'undefined') window.scrollTo(0, 0); };
    const cur = items.find((p) => p.id === s.id);
    const cats = [['all','Всё'],['ring','Кольца'],['ear','Серьги'],['chain','Подвески'],['brace','Браслеты'],['under','До 100 000 ₸'],['Мастерская А','Мастерская А'],['Мастерская Б','Мастерская Б']]
      .map(([k, label]) => ({ label, on: s.cat === k, line: s.cat === k ? '#17120F' : 'transparent', fg: s.cat === k ? '#17120F' : '#6B625A', pick: () => this.setState({ cat: k }) }));
    const close = s.view === 'close';
    return {
      isHome: s.screen === 'home', isProduct: s.screen === 'product',
      goHome: go({ screen: 'home' }), showAll: () => this.setState({ cat: 'all' }), goCatalog: toCatalog('all'), goSet: go({ screen: 'set' }),
      isSet: s.screen === 'set', isOrder: s.screen === 'order',
      looks: [
        { title: 'Камни', img: 'img/l_leaf.jpg', alt: 'Серьги с синими камнями на листе', pos: '50% 50%', pick: toCatalog('ear') },
        { title: 'Вечер', img: 'img/l_red.jpg', alt: 'Золотая подвеска на бордовом фоне', pos: '50% 45%', pick: toCatalog('chain') },
        { title: 'На каждый день', img: 'img/l_wrist.jpg', alt: 'Золотой браслет на запястье', pos: '50% 50%', pick: toCatalog('under') }
      ],
      setCount: picks.length, inSet: picks.includes(cur.id), setLabel: picks.includes(cur.id) ? 'В сете · убрать' : 'Добавить в сет', toggleSet: toggle(cur.id),
      slots: [0, 1, 2].map((n) => picks[n] ? { ...byId(picks[n]), filled: true, remove: toggle(picks[n]) } : { filled: false, name: 'Свободное место' }),
      picker: items.map((p) => ({ ...p, on: picks.includes(p.id), line: picks.includes(p.id) ? '#17120F' : 'transparent', toggle: toggle(p.id) })),
      hasSet: picks.length > 0, setTotal: money(total(picks)), setMonth: money(Math.floor(total(picks) / 12)),
      orderSet: go({ screen: 'order', order: picks.join(','), done: false }),
      related: items.filter((p) => p.id !== cur.id && p.cat !== cur.cat).slice(0, 4).map((p) => ({ ...p, open: open(p.id) })),
      orderItems: orderIds.map((id) => ({ ...byId(id), name: byId(id).name + (byId(id).ring ? ', размер ' + s.size.replace('.', ',') : '') })), orderTotal: money(total(orderIds)),
      cities: ['Астана', 'Алматы', 'Другой город'].map((c) => ({ label: c, ...chip(s.city === c), pick: () => this.setState({ city: c }) })),
      canTry, noTry: !canTry, tryOn: s.tryOn, tryLabel: (s.tryOn ? '☑' : '☐') + ' Примерить 10 минут при курьере', toggleTry: () => this.setState({ tryOn: !s.tryOn }),
      confirm: go({ done: true }), done: s.done, notDone: !s.done,
      summary: money(total(orderIds)) + ', ' + s.city + ', ' + s.bank + '. Оплата не проводилась, заказ никуда не отправлен.',
      tryNote: canTry && s.tryOn ? ' с примеркой 10 минут' : '',
      wrap: s.wrap, wrapLabel: (s.wrap ? '☑' : '☐') + ' Подарочная упаковка', toggleWrap: () => this.setState({ wrap: !s.wrap }),
      lookItems: ['look1', 'look2', 'look3'].map((id, n) => {
        const p = items.find((x) => x.id === id);
        return { letter: 'ABC'[n], name: p.name, price: money(p.sum), thumb: p.img, pos: p.pos, scale: p.scale, origin: p.origin,
          open: () => { this.setState({ screen: 'product', id: p.id, view: 'full', hinting: false }); } };
      }),
      lookTotal: money(items.filter((x) => ['look1', 'look2', 'look3'].includes(x.id)).reduce((t, x) => t + x.sum, 0)),
      takeLook: () => this.setState({ picks: 'look1,look2,look3', screen: 'set' }),
      cats, slide: slides[at],
      prevSlide: () => this.goSlide(at - 1), nextSlide: () => this.goSlide(at + 1),
      holdOn: () => { this.held = true; }, holdOff: () => { this.held = false; },
      togglePlay: () => { if (s.paused) { this.held = false; this.startTimer(); } this.setState({ paused: !s.paused }); },
      playLabel: s.paused ? 'Запустить смену фото' : 'Остановить смену фото', playIcon: s.paused ? '▶' : '❚❚', live: s.paused ? 'polite' : 'off',
      dots: slides.map((x, n) => ({ on: n === at, label: 'Фото ' + (n + 1), color: n === at ? '#FFFFFF' : 'rgba(255,255,255,.45)', pick: () => this.goSlide(n) })),
      products: items.filter(match).map((p) => ({ ...p, open: open(p.id) })),
      cur,
      shotImg: cur.img, shotPos: cur.pos, shotScale: close ? cur.scale * 1.6 : cur.scale,
      views: [['full','Фото'],['close','Крупно']].map(([k, label]) => ({ label, on: s.view === k, line: s.view === k ? '#17120F' : 'transparent', pick: () => this.setState({ view: k }) })),
      sizes: ['15','16','17','18','19'].map((n) => ({ label: n, ...chip(s.size === n), pick: () => this.setState({ size: n }) })),
      hinting: s.hinting,
      openBuy: go({ screen: 'order', order: cur.id, done: false }),
      openHint: () => this.setState({ hinting: true }),
      banks: ['Kaspi','Halyk','Freedom','Картой сразу'].map((b) => ({ label: b, ...chip(s.bank === b), pick: () => this.setState({ bank: b }) })),
      bankName: s.bank,
      sizeLabel: s.size.replace('.', ','),
      calOpen: s.cal > 0, calStep1: s.cal === 1, calStep2: s.cal === 2,
      openCal: () => this.setState({ cal: 1 }), closeCal: () => this.setState({ cal: 0 }),
      toStep1: () => this.setState({ cal: 1 }), toStep2: () => this.setState({ cal: 2 }),
      cardW: s.cardW, cardWpx: s.cardW + 'px', cardHpx: Math.round(s.cardW * 85.6 / 53.98) + 'px',
      setCard: (e) => this.setState({ cardW: Number(e.target.value) }),
      calSize: s.calSize, calLabel: String(s.calSize).replace('.', ','),
      ringPx: (s.calSize * s.cardW / 53.98).toFixed(1) + 'px',
      setRing: (e) => this.setState({ calSize: Number(e.target.value) }),
      useSize: () => this.setState({ size: String(s.calSize), cal: 0 }),
      hintText: cur.name + (cur.ring ? ', размер ' + s.size.replace('.', ',') : '') + ', ' + cur.price + (s.wrap ? '. В подарочной упаковке.' : '.')
    };
  }
}

const root=document.getElementById('app'),tpl=[...document.getElementById('tpl').content.childNodes];
const app=new Component();
const touch=!matchMedia('(hover: hover)').matches;
const get=(sc,p)=>p.trim().split('.').reduce((o,k)=>o==null?o:o[k],sc);
const hole=v=>v.slice(2,-2);
const fill=(t,sc)=>t.replace(/\{\{(.*?)\}\}/g,(_,p)=>get(sc,p));
function build(n,sc,out){
 if(n.nodeType===3){out.append(fill(n.nodeValue,sc));return}
 if(n.nodeType!==1)return;
 const tag=n.localName;
 if(tag==='sc-if'){if(get(sc,hole(n.getAttribute('value'))))n.childNodes.forEach(k=>build(k,sc,out));return}
 if(tag==='sc-for'){get(sc,hole(n.getAttribute('list'))).forEach(it=>n.childNodes.forEach(k=>build(k,{...sc,[n.getAttribute('as')]:it},out)));return}
 const e=document.createElementNS(n.namespaceURI,tag);e._h={};
 for(const a of n.attributes){
  if(a.name.startsWith('on')){const ev=a.name.slice(2);if(!(touch&&/^(mouse|focus|blur)/.test(ev)))e._h[ev]=get(sc,hole(a.value))}
  else if(!a.name.startsWith('hint'))e.setAttribute(a.name,fill(a.value,sc))}
 if(tag==='img'&&!n.closest('.hero'))e.setAttribute('loading','lazy');
 n.childNodes.forEach(k=>build(k,sc,e));out.append(e);
}
function listen(el){for(const ev in el._h){el._on=el._on||{};if(el._on[ev])continue;el._on[ev]=1;el.addEventListener(ev,x=>el._h[ev]&&el._h[ev](x))}
 [...el.children].forEach(listen)}
// update the page in place, so scroll position, focus and loaded photos survive each re-render
function patch(old,neu){
 const a=[...old.childNodes],b=[...neu.childNodes];
 b.forEach((n,i)=>{const o=a[i];
  if(!o){old.append(n);if(n.nodeType===1)listen(n);return}
  if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName){o.replaceWith(n);if(n.nodeType===1)listen(n);return}
  if(n.nodeType===3){if(o.nodeValue!==n.nodeValue)o.nodeValue=n.nodeValue;return}
  for(const t of [...o.attributes])if(!n.hasAttribute(t.name))o.removeAttribute(t.name);
  for(const t of n.attributes)if(o.getAttribute(t.name)!==t.value){o.setAttribute(t.name,t.value);if(t.name==='value')o.value=t.value}
  o._h=n._h;listen(o);patch(o,n)});
 a.slice(b.length).forEach(o=>o.remove());
}
app.render=()=>{const v=app.renderVals(),f=document.createElement('div');tpl.forEach(n=>build(n,v,f));patch(root,f)};
history.replaceState({screen:app.state.screen,id:app.state.id},'');
app.render();app.componentDidMount&&app.componentDidMount();
addEventListener('popstate',e=>{if(!e.state)return;app.popping=true;app.setState(e.state);app.popping=false});
root.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(!l)return;e.preventDefault();document.querySelector(l.getAttribute('href'))?.scrollIntoView()});
let x=null,y=0;
root.addEventListener('touchstart',e=>{x=e.target.closest('.hero img')?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true});
root.addEventListener('touchend',e=>{if(x===null)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))app.goSlide(app.state.hero+(dx<0?1:-1));x=null},{passive:true});
