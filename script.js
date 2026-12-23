/* ════════════════════════════════════════════════════════════
   1. 데이터 — 나중에 데이터베이스 표로 옮길 부분
   ════════════════════════════════════════════════════════════ */

// 분류 = 나라 10곳
const CATEGORIES = [
  "호주", "이탈리아", "스위스", "노르웨이", "튀르키예",
  "캐나다", "아이슬란드", "미국", "뉴질랜드", "페루"
];

// 여행 상품 (price: 1인 가격, stock: 남은 자리) — 가격과 일정은 예시입니다
const PRODUCTS = [
  { id: 1, name: "그레이트 오션 로드와 12사도", category: "호주", price: 2890000, stock: 16,
    image: "img/product-1-australia.jpg", image2: "img/more-1-australia.jpg",
    region: "빅토리아주", period: "5박 7일", walk: "하루 1시간쯤", flight: "약 11시간", season: "11월~3월",
    summary: "남쪽 바다 위로 솟은 거대한 바위 기둥들. 해 질 무렵, 절벽 위 전망대에서 바라봅니다.",
    schedule: ["인천 출발, 기내에서 휴식", "멜버른 도착, 호텔에서 쉬고 저녁 식사", "그레이트 오션 로드 해안 드라이브, 12사도 바위 노을", "아침 바다의 12사도, 로크 아드 협곡 산책", "야라 밸리 포도밭에서 점심 식사", "멜버른 시내와 왕립 식물원 산책", "귀국"],
    included: ["왕복 항공권", "4성급 호텔 (2인 1실)", "식사 12회", "전용 버스", "한국어 인솔자"] },
  { id: 2, name: "돌로미티 호수와 봉우리", category: "이탈리아", price: 4590000, stock: 14,
    image: "img/product-2-dolomites.jpg", image2: "img/more-2-dolomites.jpg",
    region: "남티롤", period: "7박 9일", walk: "하루 1시간 30분쯤", flight: "약 14시간", season: "6월~9월",
    summary: "청록빛 브라이에스 호수에서 나무배를 타고, 케이블카로 봉우리 가까이 오릅니다.",
    schedule: ["인천 출발, 베네치아 도착", "베네치아 운하와 산마르코 광장", "코르티나담페초로 이동, 산악 마을 산책", "브라이에스 호수 나무배와 호숫가 산책", "트레치메 전망 산장에서 점심 식사", "케이블카로 세체다 능선 전망", "도비아코 호수와 카페에서 휴식", "베네치아로 이동, 출국", "귀국"],
    included: ["왕복 항공권", "산악 마을 호텔 (2인 1실)", "식사 15회", "케이블카 2회", "한국어 인솔자"] },
  { id: 3, name: "알프스 붉은 열차와 마터호른", category: "스위스", price: 4390000, stock: 18,
    image: "img/product-3-switzerland.jpg", image2: "img/more-3-switzerland.jpg",
    region: "그라우뷘덴과 체르마트", period: "6박 8일", walk: "하루 1시간쯤", flight: "약 14시간", season: "5월~10월",
    summary: "둥근 돌다리를 도는 베르니나 열차에 앉아, 창밖으로 알프스를 봅니다.",
    schedule: ["인천 출발, 취리히 도착", "생모리츠로 이동, 호숫가 산책", "베르니나 열차로 브루지오 원형 다리 통과", "빙하 특급 열차로 체르마트 이동", "산악 열차로 고르너그라트 전망대, 마터호른 감상", "루체른 호수 유람선", "취리히 출발", "귀국"],
    included: ["왕복 항공권", "호텔 (2인 1실)", "식사 13회", "열차 전 구간 좌석", "한국어 인솔자"] },
  { id: 4, name: "로포텐 어촌과 피오르", category: "노르웨이", price: 4790000, stock: 12,
    image: "img/product-4-norway.jpg", image2: "img/more-4-norway.jpg",
    region: "로포텐 제도와 베르겐", period: "6박 8일", walk: "하루 1시간 20분쯤", flight: "경유 포함 약 18시간", season: "5월~9월",
    summary: "바위산 아래 붉은 오두막 마을에서 묵고, 배를 타고 피오르 안으로 들어갑니다.",
    schedule: ["인천 출발, 오슬로 도착", "국내선으로 로포텐 이동, 오두막 숙소에서 휴식", "함뇌이와 레이네 어촌 산책", "트롤피오르 유람선", "베르겐으로 이동, 브뤼겐 목조 거리", "플뢰위엔산 케이블 열차와 어시장", "베르겐 출발", "귀국"],
    included: ["왕복 항공권과 국내선", "호텔과 어촌 오두막 (2인 1실)", "식사 13회", "피오르 유람선", "한국어 인솔자"] },
  { id: 5, name: "카파도키아 열기구의 아침", category: "튀르키예", price: 2190000, stock: 20,
    image: "img/product-5-turkiye.jpg", image2: "",
    region: "카파도키아와 이스탄불", period: "5박 7일", walk: "하루 1시간쯤", flight: "약 12시간", season: "4월~10월",
    summary: "분홍빛 새벽하늘에 열기구가 떠오릅니다. 타셔도 좋고, 테라스에서 보셔도 좋습니다.",
    schedule: ["인천 출발, 이스탄불 도착", "아야 소피아와 블루 모스크", "국내선으로 카파도키아 이동, 동굴 호텔에서 휴식", "새벽 열기구 감상, 괴레메 야외 박물관", "비둘기 계곡 전망과 항아리 케밥", "보스포루스 유람선, 출국", "귀국"],
    included: ["왕복 항공권과 국내선", "호텔과 동굴 호텔 (2인 1실)", "식사 12회", "보스포루스 유람선", "한국어 인솔자"] },
  { id: 6, name: "캐나다 로키 호수 여행", category: "캐나다", price: 3490000, stock: 15,
    image: "img/product-6-canada.jpg", image2: "img/more-6-canada.jpg",
    region: "앨버타주 밴프", period: "5박 7일", walk: "하루 1시간쯤", flight: "경유 포함 약 15시간", season: "6월~9월",
    summary: "빙하가 녹아 물든 에메랄드빛 호수 다섯 곳을 전용 버스로 편하게 돌아봅니다.",
    schedule: ["인천 출발, 캘거리 도착", "밴프 마을과 설퍼산 곤돌라", "레이크 루이스와 모레인 호수", "아이스필드 파크웨이, 페이토 호수 전망대", "미네완카 호수 유람선", "캘거리 출발", "귀국"],
    included: ["왕복 항공권", "국립공원 안 호텔 (2인 1실)", "식사 12회", "곤돌라와 유람선", "한국어 인솔자"] },
  { id: 7, name: "아이슬란드 폭포와 검은 해변", category: "아이슬란드", price: 5190000, stock: 5,
    image: "img/product-7-iceland.jpg", image2: "img/more-7-iceland.jpg",
    region: "남부 해안", period: "6박 8일", walk: "하루 1시간 30분쯤", flight: "경유 포함 약 18시간", season: "6월~9월",
    summary: "절벽에서 떨어지는 셀랴란즈포스 폭포와, 바다에 맞닿은 베스트라호른산을 만납니다.",
    schedule: ["인천 출발", "레이캬비크 도착, 온천에서 피로 풀기", "싱벨리어 국립공원과 게이시르 간헐천", "셀랴란즈포스와 스코가포스 폭포", "요쿨살론 빙하 호수 보트", "베스트라호른산과 검은 모래 해변", "레이캬비크 출발", "귀국"],
    included: ["왕복 항공권", "호텔 (2인 1실)", "식사 14회", "온천과 빙하 호수 보트", "한국어 인솔자"] },
  { id: 8, name: "요세미티 계곡의 거대한 바위", category: "미국", price: 2690000, stock: 18,
    image: "img/product-8-yosemite.jpg", image2: "img/more-8-yosemite.jpg",
    region: "캘리포니아주", period: "4박 6일", walk: "하루 1시간쯤", flight: "약 11시간", season: "4월~10월",
    summary: "터널을 빠져나오면 엘 캐피탄이 눈앞에 섭니다. 머세드 강가에서 천천히 쉬어 갑니다.",
    schedule: ["인천 출발, 샌프란시스코 도착, 금문교", "요세미티로 이동, 터널 뷰 전망대", "계곡 셔틀과 요세미티 폭포 산책", "세쿼이아 숲, 샌프란시스코로 이동", "샌프란시스코 출발", "귀국"],
    included: ["왕복 항공권", "호텔과 국립공원 숙소 (2인 1실)", "식사 9회", "국립공원 입장권", "한국어 인솔자"] }
];

// 회원 등급 4단계 (minSpent: 지금까지 결제한 금액, rate: 적립률 %)
const GRADES = [
  { id: 1, name: "첫걸음", minSpent: 0,        rate: 1 },
  { id: 2, name: "길동무", minSpent: 3000000,  rate: 3 },
  { id: 3, name: "단골",   minSpent: 10000000, rate: 5 },
  { id: 4, name: "귀빈",   minSpent: 20000000, rate: 7 }
];

// 사진 출처 (사진을 바꾸시면 여기도 함께 고쳐 주세요)
const PHOTO_CREDITS = [
  { place: "호주 12사도", by: "컴퓨터로 그린 풍경 (실제 사진 아님)" },
  { place: "이탈리아 브라이에스 호수", by: "Pietro De Grandi, Unsplash" },
  { place: "이탈리아 도비아코 호수", by: "Tim Stief, Unsplash" },
  { place: "스위스 브루지오 원형 다리", by: "Kabelleger / David Gubler (bahnbilder.ch), 크기 조정", license: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
  { place: "스위스 마터호른", by: "Unsplash" },
  { place: "노르웨이 로포텐", by: "John O'Nolan, Unsplash" },
  { place: "노르웨이 베르겐", by: "Michael Fousert, Unsplash" },
  { place: "튀르키예 카파도키아", by: "Cristina Gottardi, Unsplash" },
  { place: "캐나다 페이토 호수", by: "Tobias Alt (Tobi 87), Wikimedia Commons, 크기 조정", license: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { place: "캐나다 미네완카 호수", by: "Natalie Toombs, Unsplash" },
  { place: "아이슬란드 셀랴란즈포스", by: "Radek, Unsplash" },
  { place: "아이슬란드 베스트라호른", by: "Norris Niman, Unsplash" },
  { place: "미국 요세미티", by: "Robby McCullough, Bailey Zindel, Unsplash" }
];

const JOIN_POINT = 3000;        // 가입 축하 포인트
const SLIDE_SECONDS = 6;        // 첫 화면 사진이 바뀌는 간격(초)
const HOME_PRODUCT_IDS = [2, 1, 6, 5, 4, 3, 7, 8];   // 첫 화면에 보여 줄 순서 (앞의 두 개가 크게 보임)


/* ════════════════════════════════════════════════════════════
   2. 저장소 — 지금은 브라우저에 저장. 데이터베이스를 연결할 때
      readTable / writeTable 두 함수부터 바꾸면 됩니다.

      members     { id, loginId, name, phone, salt, passwordHash, totalSpent, points, joinedAt }
      orders      { id, memberId, orderedAt, traveler, phone, payMethod, gradeName,
                    totalPrice, usedPoint, paidPrice, earnedPoint }
      orderItems  { orderId, productId, name, price, quantity }
      pointLogs   { memberId, createdAt, amount, reason }
      cartItems   { memberId, productId, quantity }   (memberId 0 = 로그인 전)
   ════════════════════════════════════════════════════════════ */
const PREFIX = "dagachi-world.";
const memory = {};   // 브라우저 저장이 막혀 있을 때 쓰는 임시 공간

function readTable(name) {
  try {
    const text = localStorage.getItem(PREFIX + name);
    if (text !== null) return JSON.parse(text);
  } catch (e) { /* 아래 임시 공간 사용 */ }
  return memory[name] ? JSON.parse(memory[name]) : [];
}
function writeTable(name, rows) {
  const text = JSON.stringify(rows);
  memory[name] = text;
  try { localStorage.setItem(PREFIX + name, text); } catch (e) { /* 임시 공간에만 저장 */ }
}
function addRows(name, rows) { writeTable(name, readTable(name).concat(rows)); }


/* ════════════════════════════════════════════════════════════
   3. 공통 도구
   ════════════════════════════════════════════════════════════ */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const won = n => n.toLocaleString("ko-KR") + "원";
const point = n => n.toLocaleString("ko-KR") + "P";
const esc = value => String(value).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dateText = iso => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const listUrl = (category, q) => {
  const p = new URLSearchParams();
  if (category) p.set("category", category);
  if (q) p.set("q", q);
  return "#/products" + (p.toString() ? "?" + p.toString() : "");
};

let toastTimer;
function toast(message) {
  const box = $("#toast");
  box.textContent = message;
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 3500);
}

// 비밀번호는 그대로 저장하지 않고 알아볼 수 없는 값으로 바꿔 저장합니다.
// (연습용입니다. 데이터베이스를 연결할 때는 서버의 로그인 기능으로 바꿔 주세요.)
async function hashPassword(password, salt) {
  const text = salt + ":" + password;
  if (window.crypto && crypto.subtle) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return "f" + (h >>> 0).toString(16);
}


/* ════════════════════════════════════════════════════════════
   4. 회원 · 등급 · 재고 · 장바구니
   ════════════════════════════════════════════════════════════ */
function currentMember() {
  const [session] = readTable("session");
  return session ? readTable("members").find(m => m.id === session.memberId) || null : null;
}
const memberKey = () => (currentMember() || { id: 0 }).id;

const gradeOf = spent => GRADES.filter(g => spent >= g.minSpent).pop();
const nextGradeOf = spent => GRADES.find(g => spent < g.minSpent) || null;
const earnFor = (paid, rate) => Math.floor(paid * rate / 100);

const findProduct = id => PRODUCTS.find(p => p.id === Number(id));
function stockOf(product) {
  const sold = readTable("orderItems").filter(i => i.productId === product.id)
    .reduce((sum, i) => sum + i.quantity, 0);
  return Math.max(0, product.stock - sold);
}

function getCart(owner = memberKey()) {
  return readTable("cartItems").filter(i => i.memberId === owner && findProduct(i.productId));
}
function setCartQuantity(productId, quantity, owner = memberKey()) {
  const rows = readTable("cartItems").filter(i => !(i.memberId === owner && i.productId === productId));
  const old = readTable("cartItems").findIndex(i => i.memberId === owner && i.productId === productId);
  if (quantity > 0) {
    const row = { memberId: owner, productId, quantity };
    old < 0 ? rows.push(row) : rows.splice(old, 0, row);   // 담은 순서를 그대로 유지
  }
  writeTable("cartItems", rows);
}
// 담기: 남은 자리보다 많이 담을 수 없습니다. 실제로 더 담긴 수를 돌려줍니다.
function addToCart(product, quantity) {
  const had = (getCart().find(i => i.productId === product.id) || { quantity: 0 }).quantity;
  const next = Math.min(stockOf(product), had + quantity);
  if (next > had) setCartQuantity(product.id, next);
  return Math.max(0, next - had);
}
const cartTotal = items => items.reduce((sum, i) => sum + findProduct(i.productId).price * i.quantity, 0);

function signIn(member) {
  // 로그인 전에 담아 둔 상품을 회원 장바구니로 옮깁니다.
  const guest = getCart(0);
  writeTable("session", [{ memberId: member.id }]);
  guest.forEach(i => { addToCart(findProduct(i.productId), i.quantity); setCartQuantity(i.productId, 0, 0); });
}


/* ════════════════════════════════════════════════════════════
   5. 화면 그리기
   ════════════════════════════════════════════════════════════ */
function seatsHtml(product) {
  const left = stockOf(product);
  if (left === 0) return `<p class="seats is-low">예약이 모두 찼습니다</p>`;
  return `<p class="seats ${left <= 5 ? "is-low" : ""}">남은 자리 ${left}명</p>`;
}
function cardHtml(p) {
  return `<li class="card">
    <a class="card-img" href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="1400" height="933" loading="lazy"></a>
    <p class="tag">${esc(p.category)}</p>
    <h2><a href="#/product/${p.id}">${esc(p.name)}</a></h2>
    <p>${esc(p.summary)}</p>
    <dl class="facts"><dt>기간</dt><dd>${p.period}</dd><dt>걷는 시간</dt><dd>${p.walk}</dd><dt>비행</dt><dd>${p.flight}</dd></dl>
    <div class="card-foot"><p class="price">${won(p.price)}<small> 1인</small></p>${seatsHtml(p)}</div>
  </li>`;
}
function tileHtml(p) {
  return `<li><a class="tile" href="#/product/${p.id}">
    <img src="${p.image}" alt="" width="1400" height="933" loading="lazy">
    <span class="tile-text"><span>${esc(p.category)}, ${p.period}</span><strong>${esc(p.name)}</strong><span>1인 ${won(p.price)}</span></span></a></li>`;
}
function qtyHtml(quantity, max, key) {
  return `<div class="qty" role="group" aria-label="인원">
    <button type="button" data-step="-1" data-key="${key}-minus" aria-label="한 명 줄이기" ${quantity <= 1 ? "disabled" : ""}>−</button>
    <output aria-live="polite">${quantity}명</output>
    <button type="button" data-step="1" data-key="${key}-plus" aria-label="한 명 늘리기" ${quantity >= max ? "disabled" : ""}>+</button>
  </div>`;
}

function renderHeader(view) {
  const member = currentMember();
  $("#account").innerHTML = member
    ? `<a href="#/mypage">마이페이지</a><button type="button" id="logout">로그아웃</button>`
    : `<a href="#/login">로그인</a><a class="join-link" href="#/join">회원가입</a>`;
  const count = getCart().length;
  $("#cart-count").textContent = count;
  $("#cart-count").hidden = count === 0;
  $("#cart-count").setAttribute("aria-label", `상품 ${count}개`);
  if (view) $$("[data-nav]").forEach(a =>
    a.dataset.nav === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
}

function renderHome() {
  $("#home-categories").innerHTML = CATEGORIES.filter(c => PRODUCTS.some(p => p.category === c))
    .map(c => `<li><a href="${esc(listUrl(c))}">${esc(c)}</a></li>`).join("");
  $("#home-products").innerHTML = HOME_PRODUCT_IDS.map(findProduct).filter(Boolean).map(tileHtml).join("");
  $("#benefit-lead").textContent = `가입하시면 바로 ${point(JOIN_POINT)}를 드립니다. 결제하실 때마다 등급에 맞춰 쌓이고, 1P는 1원처럼 쓰실 수 있습니다.`;
  $("#grade-steps").innerHTML = GRADES.map(g => `<li><b>${g.name}</b><strong>${g.rate}%</strong>
    <span>${g.minSpent ? `누적 결제 ${(g.minSpent / 10000).toLocaleString("ko-KR")}만 원부터` : "가입하신 날부터"}</span></li>`).join("");
}

function renderProducts(params) {
  const category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "";
  const q = (params.get("q") || "").trim();
  $("#list-q").value = q;
  $("#filters").innerHTML = ["", ...CATEGORIES].map(c =>
    `<a href="${esc(listUrl(c, q))}" ${c === category ? 'aria-current="true"' : ""}>${esc(c || "전체")}</a>`).join("");

  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const found = PRODUCTS.filter(p => (!category || p.category === category) &&
    words.every(w => [p.name, p.category, p.region, p.period, p.summary, ...p.schedule].join(" ").toLowerCase().includes(w)));

  const label = [category, q && `‘${q}’ 검색`].filter(Boolean).join(", ") || "전체";
  $("#result-line").textContent = found.length ? `${label}: 여행 상품 ${found.length}개` : "";
  const preparing = category && !PRODUCTS.some(p => p.category === category);
  $("#product-list").innerHTML = found.length ? found.map(cardHtml).join("") : `<li class="empty">
    <p>${preparing ? `${esc(category)} 여행은 준비하고 있습니다.` : `${esc(label)} 결과가 없습니다. 낱말을 짧게 바꿔 보세요.`}</p>
    <a class="btn" href="#/products">전체 상품 보기</a></li>`;
}

function renderProduct(id) {
  const p = findProduct(id);
  const box = $("#product-detail");
  if (!p) {
    box.innerHTML = `<div class="wrap block"><h1>상품을 찾을 수 없습니다</h1><div class="empty"><p>주소가 바뀌었거나 없는 상품입니다.</p><a class="btn" href="#/products">전체 상품 보기</a></div></div>`;
    return;
  }
  const left = stockOf(p);
  let quantity = 1;
  const drawn = p.id === 1 ? `<p class="photo-note">컴퓨터로 그린 이미지입니다. 실제 풍경과 다를 수 있습니다.</p>` : "";
  box.innerHTML = `
    <div class="detail-photo"><img src="${p.image}" width="1400" height="933" alt="${esc(p.category)}, ${esc(p.name)} 풍경"></div>
    <div class="wrap detail">
      <div class="detail-main">
        ${drawn}
        <a class="tag" href="${esc(listUrl(p.category))}">${esc(p.category)}</a>
        <h1>${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
        <dl class="fact-row"><div><dt>기간</dt><dd>${p.period}</dd></div><div><dt>걷는 시간</dt><dd>${p.walk}</dd></div>
          <div><dt>비행</dt><dd>${p.flight}</dd></div><div><dt>좋은 때</dt><dd>${p.season}</dd></div></dl>
        ${p.image2 ? `<img class="detail-second" src="${p.image2}" width="1400" height="933" alt="${esc(p.region)}의 또 다른 풍경" loading="lazy">` : ""}
        <h2>날짜별 일정</h2>
        <ol class="days">${p.schedule.map((s, i) => `<li><b>${i + 1}일째</b><span>${esc(s)}</span></li>`).join("")}</ol>
        <h2>가격에 포함된 것</h2>
        <ul class="included">${p.included.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      <aside class="buy-box" aria-label="예약하기">
        <p>${esc(p.region)}, ${p.period}</p>
        <p class="price">${won(p.price)}<small> 1인</small></p>
        ${seatsHtml(p)}
        <div class="buy" ${left ? "" : "hidden"}>
          <div class="buy-row"><span>인원</span><span id="detail-qty"></span></div>
          <p class="sum" id="detail-sum"></p>
          <button type="button" class="btn btn-main btn-wide" id="buy-now">바로 예약하기</button>
          <button type="button" class="btn btn-wide" id="add-cart">장바구니에 담기</button>
        </div>
      </aside>
    </div>`;

  const draw = key => {
    $("#detail-qty").innerHTML = qtyHtml(quantity, left, "detail");
    $("#detail-sum").textContent = `합계 ${won(p.price * quantity)}`;
    keepFocus(box, key);
  };
  draw();
  $("#detail-qty").onclick = e => {
    const b = e.target.closest("[data-step]");
    if (b) { quantity = Math.min(left, Math.max(1, quantity + Number(b.dataset.step))); draw(b.dataset.key); }
  };
  $("#add-cart").onclick = () => {
    const added = addToCart(p, quantity);
    renderHeader();
    toast(added === quantity ? `${p.name} ${added}명을 장바구니에 담았습니다.`
      : added ? `남은 자리만큼 ${added}명만 더 담았습니다.`
      : "남은 자리를 이미 모두 담으셨습니다.");
  };
  $("#buy-now").onclick = () => {
    // 이미 담겨 있으면 여기서 고른 인원으로 맞춥니다.
    setCartQuantity(p.id, Math.min(quantity, stockOf(p)));
    location.hash = "#/checkout";
  };
}

// 다시 그린 뒤에도 누르던 버튼에 키보드 위치를 남겨 둡니다.
function keepFocus(root, key) {
  if (!key) return;
  const button = $(`[data-key="${key}"]`, root);
  if (!button) return;
  (button.disabled ? $("button:not(:disabled)", button.parentElement) || button : button).focus();
}

function renderCart(focusKey) {
  const box = $("#cart-body");
  // 그사이 남은 자리가 줄었다면 수량을 맞춥니다.
  getCart().forEach(i => {
    const left = stockOf(findProduct(i.productId));
    if (i.quantity > left) {
      setCartQuantity(i.productId, left);
      toast("남은 자리에 맞춰 장바구니 인원을 바꿨습니다.");
    }
  });
  const items = getCart();
  if (!items.length) {
    box.innerHTML = `<div class="empty"><p>장바구니가 비어 있습니다.</p><a class="btn btn-main" href="#/products">여행 상품 둘러보기</a></div>`;
    return;
  }
  const total = cartTotal(items);
  const member = currentMember();
  const grade = gradeOf(member ? member.totalSpent : 0);
  box.innerHTML = `<div class="two-col">
    <ul>${items.map(i => {
      const p = findProduct(i.productId);
      return `<li class="cart-item" data-id="${p.id}">
        <img src="${p.image}" alt="" width="1400" height="933">
        <div><h2><a href="#/product/${p.id}">${esc(p.name)}</a></h2>
          <p>${p.period}, 1인 ${won(p.price)}</p>
          <div class="cart-tools">${qtyHtml(i.quantity, stockOf(p), "cart" + p.id)}
            <button type="button" class="remove" data-remove aria-label="${esc(p.name)} 삭제">삭제</button></div></div>
        <p class="sum">${won(p.price * i.quantity)}</p></li>`;
    }).join("")}</ul>
    <div class="summary"><h2>합계</h2>
      <dl><div><dt>상품 ${items.length}개, 모두 ${items.reduce((s, i) => s + i.quantity, 0)}명</dt><dd>${won(total)}</dd></div>
        <div><dt>쌓일 포인트 (${grade.name} ${grade.rate}%)</dt><dd>${point(earnFor(total, grade.rate))}</dd></div>
        <div class="total"><dt>결제할 금액</dt><dd id="cart-total">${won(total)}</dd></div></dl>
      <a class="btn btn-main btn-wide" href="#/checkout">체험 결제하러 가기</a>
      <a class="btn btn-wide" href="#/products">여행 더 둘러보기</a></div></div>`;
  keepFocus(box, focusKey);
}
$("#cart-body").addEventListener("click", e => {
  const row = e.target.closest(".cart-item");
  if (!row) return;
  const id = Number(row.dataset.id);
  const step = e.target.closest("[data-step]");
  if (step) {
    const now = getCart().find(i => i.productId === id).quantity;
    setCartQuantity(id, Math.min(stockOf(findProduct(id)), Math.max(1, now + Number(step.dataset.step))));
    renderCart(step.dataset.key);
  } else if (e.target.closest("[data-remove]")) {
    setCartQuantity(id, 0);
    renderCart();
    toast(`${findProduct(id).name} 상품을 장바구니에서 뺐습니다.`);
    focusTitle();
  }
  renderHeader();
});

function renderCheckout() {
  const member = currentMember();
  const items = getCart();
  const box = $("#checkout-body");
  if (!items.length) {
    box.innerHTML = `<div class="empty"><p>결제할 상품이 없습니다. 먼저 여행을 담아 주세요.</p><a class="btn btn-main" href="#/products">여행 상품 둘러보기</a></div>`;
    return;
  }
  const total = cartTotal(items);
  const grade = gradeOf(member.totalSpent);
  const maxPoint = Math.min(member.points, total);
  box.innerHTML = `<form class="two-col" id="pay-form" novalidate>
    <div>
      <div class="field"><label for="pay-name">대표 여행자 이름</label>
        <input id="pay-name" maxlength="20" autocomplete="name" value="${esc(member.name)}"></div>
      <div class="field"><label for="pay-phone">연락받을 휴대전화</label>
        <input id="pay-phone" type="tel" maxlength="13" autocomplete="tel" value="${esc(member.phone)}"></div>
      <fieldset><legend>결제 방법 (체험)</legend><div class="radios">
        <label><input type="radio" name="method" value="신용카드" checked>신용카드</label>
        <label><input type="radio" name="method" value="계좌이체">계좌이체</label></div></fieldset>
      <div class="field"><label for="pay-point">쓰실 포인트</label>
        <div class="point-row"><input id="pay-point" inputmode="numeric" value="0" aria-describedby="point-hint">
          <button type="button" class="btn" id="use-all">모두 쓰기</button></div>
        <p class="hint" id="point-hint">가진 포인트 ${point(member.points)}, 이번에 ${point(maxPoint)}까지 쓰실 수 있습니다.</p></div>
    </div>
    <div class="summary"><h2>주문 내용</h2>
      <ul class="order-lines">${items.map(i => { const p = findProduct(i.productId);
        return `<li><span>${esc(p.name)} ${i.quantity}명</span><b>${won(p.price * i.quantity)}</b></li>`; }).join("")}</ul>
      <dl><div><dt>상품 금액</dt><dd>${won(total)}</dd></div>
        <div><dt>포인트 사용</dt><dd id="sum-point"></dd></div>
        <div><dt>쌓일 포인트 (${grade.name} ${grade.rate}%)</dt><dd id="sum-earn"></dd></div>
        <div class="total"><dt>결제할 금액</dt><dd id="sum-paid"></dd></div></dl>
      <p class="error" id="pay-error" role="alert"></p>
      <button class="btn btn-main btn-wide" id="pay-button">체험 결제하기</button></div></form>`;

  const input = $("#pay-point");
  const usedPoint = () => Math.min(maxPoint, Number(input.value.replace(/\D/g, "")) || 0);
  const draw = () => {
    const used = usedPoint();
    $("#sum-point").textContent = used ? "−" + won(used) : won(0);
    $("#sum-paid").textContent = won(total - used);
    $("#sum-earn").textContent = point(earnFor(total - used, grade.rate));
  };
  draw();
  input.oninput = draw;
  input.onblur = () => { input.value = usedPoint(); draw(); };
  $("#use-all").onclick = () => { input.value = maxPoint; draw(); };
  $("#pay-form").onsubmit = e => {
    e.preventDefault();
    const name = $("#pay-name").value.trim();
    const phone = formatPhone($("#pay-phone").value);
    const fail = (message, field) => { $("#pay-error").textContent = message; if (field) $(field).focus(); };
    if (!name) return fail("대표 여행자 이름을 적어 주세요.", "#pay-name");
    if (!phone) return fail("휴대전화 번호를 010-0000-0000 형태로 적어 주세요.", "#pay-phone");
    const result = placeOrder({ name, phone, method: $("[name=method]:checked").value, usedPoint: usedPoint(), expectedTotal: total });
    if (result.error) return fail(result.error);
    replaceView("#/order/" + result.orderId);
  };
}

// 체험 결제: 주문 · 포인트 · 등급 · 장바구니를 한 번에 정리합니다.
function placeOrder({ name, phone, method, usedPoint, expectedTotal }) {
  const member = currentMember();
  if (!member) return { error: "로그인이 풀렸습니다. 다시 로그인해 주세요." };
  const items = getCart();
  if (!items.length || cartTotal(items) !== expectedTotal) return { error: "장바구니 내용이 바뀌었습니다. 장바구니에서 다시 확인해 주세요." };
  const short = items.find(i => i.quantity > stockOf(findProduct(i.productId)));
  if (short) return { error: `${findProduct(short.productId).name}의 남은 자리가 부족합니다. 장바구니에서 인원을 줄여 주세요.` };
  if (usedPoint > member.points) return { error: "가진 포인트보다 많이 쓰실 수 없습니다." };

  const now = new Date();
  const orders = readTable("orders");
  const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("");
  const orderId = `${day}-${String(orders.length + 1).padStart(4, "0")}`;
  const grade = gradeOf(member.totalSpent);
  const paidPrice = expectedTotal - usedPoint;
  const earnedPoint = earnFor(paidPrice, grade.rate);
  const at = now.toISOString();

  addRows("orders", [{ id: orderId, memberId: member.id, orderedAt: at, traveler: name, phone, payMethod: method,
    gradeName: grade.name, totalPrice: expectedTotal, usedPoint, paidPrice, earnedPoint }]);
  addRows("orderItems", items.map(i => { const p = findProduct(i.productId);
    return { orderId, productId: p.id, name: p.name, price: p.price, quantity: i.quantity }; }));
  const logs = [];
  if (usedPoint) logs.push({ memberId: member.id, createdAt: at, amount: -usedPoint, reason: `주문 ${orderId}에 사용` });
  if (earnedPoint) logs.push({ memberId: member.id, createdAt: at, amount: earnedPoint, reason: `주문 ${orderId} 적립 (${grade.name} ${grade.rate}%)` });
  addRows("pointLogs", logs);
  writeTable("members", readTable("members").map(m => m.id !== member.id ? m :
    { ...m, points: m.points - usedPoint + earnedPoint, totalSpent: m.totalSpent + paidPrice }));
  items.forEach(i => setCartQuantity(i.productId, 0));
  return { orderId };
}

function receiptHtml(o) {
  const items = readTable("orderItems").filter(i => i.orderId === o.id);
  return `<article class="receipt">
    <div class="receipt-head"><b>주문 번호 ${o.id}</b><span>${dateText(o.orderedAt)}</span></div>
    <div class="receipt-body"><ul class="order-lines">${items.map(i =>
      `<li><span>${esc(i.name)} ${i.quantity}명</span><b>${won(i.price * i.quantity)}</b></li>`).join("")}</ul>
      <div class="receipt-sum"><span>대표 ${esc(o.traveler)}, ${esc(o.payMethod)} (체험)</span>
        ${o.usedPoint ? `<span>포인트 ${point(o.usedPoint)} 사용</span>` : ""}
        <span>포인트 ${point(o.earnedPoint)} 적립</span><b>${won(o.paidPrice)}</b></div></div></article>`;
}

function renderOrder(id) {
  const member = currentMember();
  const order = readTable("orders").find(o => o.id === id && o.memberId === member.id);
  if (!order) {
    $("#order-body").innerHTML = `<h1>주문을 찾을 수 없습니다</h1><div class="empty"><p>마이페이지에서 주문 내역을 확인해 주세요.</p><a class="btn" href="#/mypage">마이페이지</a></div>`;
    return;
  }
  const grade = gradeOf(member.totalSpent);
  $("#order-body").innerHTML = `<h1>주문이 끝났습니다</h1>
    <p class="lead">포인트 ${point(order.earnedPoint)}가 쌓여 지금 ${point(member.points)}를 가지고 계십니다.${
      grade.name !== order.gradeName ? ` 회원 등급이 ‘${grade.name}’ 등급으로 올라 다음부터 ${grade.rate}%씩 쌓입니다.` : ""}</p>
    ${receiptHtml(order)}
    <div class="actions"><a class="btn btn-main" href="#/mypage">주문 내역 보기</a><a class="btn" href="#/products">여행 더 둘러보기</a></div>`;
}

function renderMypage() {
  const m = currentMember();
  const grade = gradeOf(m.totalSpent), next = nextGradeOf(m.totalSpent);
  const orders = readTable("orders").filter(o => o.memberId === m.id).reverse();
  const logs = readTable("pointLogs").filter(l => l.memberId === m.id).reverse();
  $("#mypage-body").innerHTML = `<h1>${esc(m.name)}님의 마이페이지</h1>
    <div class="member">
      <div><span>회원 등급</span><strong id="my-grade">${grade.name}</strong><span>결제 금액의 ${grade.rate}% 적립</span></div>
      <div><span>가진 포인트</span><strong id="my-point">${point(m.points)}</strong>
        <span>${next ? `${won(next.minSpent - m.totalSpent)} 더 결제하시면 ${next.name} 등급 (${next.rate}%)` : "가장 높은 등급입니다"}</span>
        <progress max="${next ? next.minSpent - grade.minSpent : 1}" value="${next ? m.totalSpent - grade.minSpent : 1}" aria-label="다음 등급까지"></progress></div>
    </div>
    <section class="my-section"><h2>주문 내역</h2>${orders.length ? orders.map(receiptHtml).join("")
      : `<div class="empty"><p>아직 주문하신 여행이 없습니다.</p><a class="btn btn-main" href="#/products">여행 상품 둘러보기</a></div>`}</section>
    <section class="my-section"><h2>포인트 내역</h2><ul class="point-log">${logs.map(l =>
      `<li><time datetime="${l.createdAt}">${dateText(l.createdAt)}</time><span>${esc(l.reason)}</span><b class="${l.amount < 0 ? "minus" : ""}">${l.amount < 0 ? "−" : "+"}${point(Math.abs(l.amount))}</b></li>`).join("")}</ul></section>
    <section class="my-section"><h2>내 정보</h2><dl class="facts"><dt>아이디</dt><dd>${esc(m.loginId)}</dd><dt>휴대전화</dt><dd>${esc(m.phone)}</dd>
      <dt>가입한 날</dt><dd>${dateText(m.joinedAt)}</dd><dt>누적 결제</dt><dd>${won(m.totalSpent)}</dd></dl></section>`;
}


/* ════════════════════════════════════════════════════════════
   6. 회원가입 · 로그인 · 검색
   ════════════════════════════════════════════════════════════ */
let afterLogin = "";   // 로그인 뒤에 돌아갈 화면

function formatPhone(text) {
  const n = text.replace(/\D/g, "");
  return /^01\d{8,9}$/.test(n) ? n.replace(/^(\d{3})(\d{3,4})(\d{4})$/, "$1-$2-$3") : "";
}
function goAfterLogin() {
  const to = afterLogin || "#/mypage";
  afterLogin = "";
  replaceView(to);
}

$("#join-form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, button = $("button", form);
  if (button.disabled) return;
  const value = Object.fromEntries(new FormData(form));
  const name = value.name.trim(), loginId = value.loginId.trim().toLowerCase(), phone = formatPhone(value.phone);
  const errors = {
    name: name ? "" : "이름을 적어 주세요.",
    loginId: !/^[a-z0-9]{4,20}$/.test(loginId) ? "영문 소문자와 숫자로 4~20자를 적어 주세요."
      : readTable("members").some(m => m.loginId === loginId) ? "이미 쓰고 있는 아이디입니다. 다른 아이디를 적어 주세요." : "",
    phone: phone ? "" : "휴대전화 번호를 010-0000-0000 형태로 적어 주세요.",
    password: value.password.length >= 8 ? "" : "비밀번호를 8자 이상 적어 주세요.",
    password2: value.password === value.password2 ? "" : "비밀번호가 서로 다릅니다. 다시 적어 주세요."
  };
  for (const key in errors) {
    $("#err-" + key).textContent = errors[key];
    form.elements[key].setAttribute("aria-invalid", String(Boolean(errors[key])));
  }
  const wrong = Object.keys(errors).find(key => errors[key]);
  if (wrong) return form.elements[wrong].focus();

  button.disabled = true;
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const passwordHash = await hashPassword(value.password, salt);
  const members = readTable("members");
  const at = new Date().toISOString();
  const member = { id: Math.max(0, ...members.map(m => m.id)) + 1, loginId, name, phone, salt, passwordHash,
    totalSpent: 0, points: JOIN_POINT, joinedAt: at };
  addRows("members", [member]);
  addRows("pointLogs", [{ memberId: member.id, createdAt: at, amount: JOIN_POINT, reason: "가입 축하 포인트" }]);
  signIn(member);
  form.reset();
  button.disabled = false;
  toast(`${name}님, 가입하셨습니다. ${point(JOIN_POINT)}를 드렸습니다.`);
  goAfterLogin();
});

$("#login-form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target;
  const loginId = form.elements.loginId.value.trim().toLowerCase();
  const member = readTable("members").find(m => m.loginId === loginId);
  const ok = member && await hashPassword(form.elements.password.value, member.salt) === member.passwordHash;
  $("#login-error").textContent = ok ? "" : "아이디나 비밀번호가 맞지 않습니다. 다시 확인해 주세요.";
  if (!ok) return;
  signIn(member);
  form.reset();
  toast(`${member.name}님, 반갑습니다.`);
  goAfterLogin();
});

$("#account").addEventListener("click", e => {
  if (e.target.id !== "logout") return;
  writeTable("session", []);
  toast("로그아웃했습니다.");
  location.hash === "#/" ? route() : location.hash = "#/";
});

$$("[data-search]").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  const category = form.closest('[data-view="products"]') ? new URLSearchParams(location.hash.split("?")[1]).get("category") : "";
  location.hash = listUrl(category, form.elements.q.value.trim());
  form.elements.q.blur();
}));


/* ════════════════════════════════════════════════════════════
   7. 첫 화면 사진 슬라이드
   ════════════════════════════════════════════════════════════ */
const slides = $$(".slide"), captions = $$(".caption"), slidePicks = $$(".slide-pick");
let slideIndex = 0, slideTimer = null;
let slidePlaying = !matchMedia("(prefers-reduced-motion: reduce)").matches;

function showSlide(index) {
  slideIndex = (index + slides.length) % slides.length;
  slides.forEach((s, i) => { s.classList.toggle("is-on", i === slideIndex); s.setAttribute("aria-hidden", String(i !== slideIndex)); });
  captions.forEach((c, i) => c.classList.toggle("is-on", i === slideIndex));
  slidePicks.forEach((b, i) => b.setAttribute("aria-pressed", String(i === slideIndex)));
}
function runSlides() {
  clearInterval(slideTimer);
  if (slidePlaying) slideTimer = setInterval(() => showSlide(slideIndex + 1), SLIDE_SECONDS * 1000);
  $("#slide-pause").textContent = slidePlaying ? "멈춤" : "재생";
}
slidePicks.forEach((b, i) => { b.onclick = () => { showSlide(i); runSlides(); }; });
$("#slide-pause").onclick = () => { slidePlaying = !slidePlaying; runSlides(); };


/* ════════════════════════════════════════════════════════════
   8. 화면 이동 (주소의 # 뒤를 보고 알맞은 화면을 보여 줌)
   ════════════════════════════════════════════════════════════ */
const TITLES = { home: "", products: "여행 상품", product: "상품 안내", cart: "장바구니", checkout: "체험 결제",
  order: "주문 완료", login: "로그인", join: "회원가입", mypage: "마이페이지" };
const MEMBER_ONLY = ["checkout", "order", "mypage"];

// 어떤 주소에 올려도 # 이동이 되도록, 지금 주소를 기준으로 화면을 바꿉니다.
function replaceView(hash) { location.replace(location.href.split("#")[0] + hash); }
document.addEventListener("click", e => {
  const link = e.target.closest('a[href^="#/"]');
  if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (location.hash === link.getAttribute("href")) route(); else location.hash = link.getAttribute("href");
});

function focusTitle() {
  const title = $(".view:not([hidden]) h1");
  if (title) { title.tabIndex = -1; title.focus({ preventScroll: true }); }
}

function route(first) {
  const [path, query] = location.hash.replace(/^#\/?/, "").split("?");
  const [page = "", id] = path.split("/");
  let view = page === "benefits" || !(page in TITLES) ? "home" : page;

  if (MEMBER_ONLY.includes(view) && !currentMember()) {
    afterLogin = location.hash;
    $("#login-notice").textContent = view === "checkout" ? "결제하시려면 로그인해 주세요. 담아 두신 상품은 그대로 있습니다." : "로그인하시면 볼 수 있습니다.";
    $("#login-notice").hidden = false;
    return replaceView("#/login");
  }
  if ((view === "login" || view === "join") && currentMember()) return replaceView("#/mypage");
  if (view !== "login" && view !== "join") afterLogin = "";
  if (view === "login" && !afterLogin) $("#login-notice").hidden = true;

  if (view === "home") renderHome();
  if (view === "products") renderProducts(new URLSearchParams(query));
  if (view === "product") renderProduct(id);
  if (view === "cart") renderCart();
  if (view === "checkout") renderCheckout();
  if (view === "order") renderOrder(id);
  if (view === "mypage") renderMypage();

  document.body.dataset.page = view;
  $$(".view").forEach(v => { v.hidden = v.dataset.view !== view; });
  renderHeader(page === "benefits" ? "benefits" : view === "product" ? "products" : view);
  const name = view === "product" && findProduct(id) ? findProduct(id).name : TITLES[view];
  document.title = name ? `${name} | 다같이 여행` : "다같이 여행";

  if (page === "benefits") $("#benefits").scrollIntoView();
  else if (first !== true) scrollTo(0, 0);
  if (first !== true) focusTitle();
}

$("#join-notice").textContent = `가입하시면 바로 ${point(JOIN_POINT)}를 드립니다.`;
$("#skip-link").addEventListener("click", e => { e.preventDefault(); $("#main").focus(); $("#main").scrollIntoView(); });
addEventListener("hashchange", () => route());
addEventListener("storage", () => renderHeader());   // 다른 창에서 바뀐 장바구니 수를 맞춤
$("#photo-credits").innerHTML = PHOTO_CREDITS.map(c => `<li>${esc(c.place)}: ${esc(c.by)}${
  c.license ? `, <a href="${c.url}" target="_blank" rel="noopener">${c.license}</a>` : ""}</li>`).join("");
showSlide(0);
runSlides();
route(true);
