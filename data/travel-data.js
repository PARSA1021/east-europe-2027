// =========================================================================
// 2. VERIFIED 34 REAL PHOTO URLS
// =========================================================================
const VERIFIED_PHOTOS = {
  "incheon-airport": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/02-NOV-2023_-_KC910_ICN-ALA_%28EI-KEB_-_B767-300%29_%2803%29_%28cropped%29.jpg/960px-02-NOV-2023_-_KC910_ICN-ALA_%28EI-KEB_-_B767-300%29_%2803%29_%28cropped%29.jpg",
  "helsinki-airport": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Helsinki-Vantaa_airport.jpg/960px-Helsinki-Vantaa_airport.jpg",
  "munich-rathaus": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Neues_Rathaus_M%C3%BCnchen_2018.jpg/960px-Neues_Rathaus_M%C3%BCnchen_2018.jpg",
  "munich-marienplatz": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Rathaus_and_Marienplatz_from_Peterskirche_-_August_2006.jpg/960px-Rathaus_and_Marienplatz_from_Peterskirche_-_August_2006.jpg",
  "munich-viktualienmarkt": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Viktualienmarkt_2016.jpg/960px-Viktualienmarkt_2016.jpg",
  "munich-hofbraeuhaus": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Hofbrauhaus.JPG/960px-Hofbrauhaus.JPG",
  "salzburg-mirabell": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Palatul_Mirabell1.jpg/960px-Palatul_Mirabell1.jpg",
  "salzburg-getreidegasse": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Getreidegasse_am_Nachmittag%2C_Salzburg.jpg/960px-Getreidegasse_am_Nachmittag%2C_Salzburg.jpg",
  "salzburg-mozart": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Salzburg%2C_Getreidegasse_9%2C_Mozarts_Geburtshaus.jpg/960px-Salzburg%2C_Getreidegasse_9%2C_Mozarts_Geburtshaus.jpg",
  "salzburg-dom": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Salzburg_Cathedral_1.jpg/960px-Salzburg_Cathedral_1.jpg",
  "vienna-belvedere": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Palacio_Belvedere%2C_Viena%2C_Austria%2C_2020-02-01%2C_DD_93-95_HDR.jpg/960px-Palacio_Belvedere%2C_Viena%2C_Austria%2C_2020-02-01%2C_DD_93-95_HDR.jpg",
  "vienna-opera": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Wiener_Staatsoper_Front.jpg/960px-Wiener_Staatsoper_Front.jpg",
  "vienna-stephansdom": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Wien_-_Stephansdom_%281%29.JPG/960px-Wien_-_Stephansdom_%281%29.JPG",
  "vienna-hofburg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Wien_-_Neue_Hofburg.JPG/960px-Wien_-_Neue_Hofburg.JPG",
  "parndorf-outlet": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Parndorf_Designer_Outlet_%281%29.jpg/960px-Parndorf_Designer_Outlet_%281%29.jpg",
  "budapest-istvan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Budapest_Szent_Istvan_Bazilika_R01.jpg/960px-Budapest_Szent_Istvan_Bazilika_R01.jpg",
  "budapest-heroes": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/HUN-2015-Budapest-Heroes%E2%80%99_Square.jpg/960px-HUN-2015-Budapest-Heroes%E2%80%99_Square.jpg",
  "budapest-vaci": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Budapest%2C_V%C3%A1ci_%C3%BAt.jpg/960px-Budapest%2C_V%C3%A1ci_%C3%BAt.jpg",
  "budapest-night": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg/960px-Hungarian_Parliament_Building_from_across_the_Danube%2C_2025-01-11.jpg",
  "bratislava-oldtown": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Hlavn%C3%A9_n%C3%A1mestie-The_napoleonic_soldier%2C_Old_Town_Hall_and_Roland_Fountain-Bratislava.JPG/960px-Hlavn%C3%A9_n%C3%A1mestie-The_napoleonic_soldier%2C_Old_Town_Hall_and_Roland_Fountain-Bratislava.JPG",
  "bratislava-martin": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Catedral_de_San_Mart%C3%ADn%2C_Bratislava%2C_Eslovaquia%2C_2020-02-01%2C_DD_48.jpg/960px-Catedral_de_San_Mart%C3%ADn%2C_Bratislava%2C_Eslovaquia%2C_2020-02-01%2C_DD_48.jpg",
  "cb-city": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Ceske_Budejovice_kolaz.png/960px-Ceske_Budejovice_kolaz.png",
  "ck-oldtown": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Blick_auf_das_Stadtzentrum_von_Krumau_%282026%29.jpg/960px-Blick_auf_das_Stadtzentrum_von_Krumau_%282026%29.jpg",
  "ck-castle": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/%C4%8Cesk%C3%BD_Krumlov%2C_z%C3%A1mek_cel%C3%BD_z_vyhl%C3%ADdky.jpg/960px-%C4%8Cesk%C3%BD_Krumlov%2C_z%C3%A1mek_cel%C3%BD_z_vyhl%C3%ADdky.jpg",
  "prague-castle": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Karl%C5%AFv_most_Praha%2C_Star%C3%A9_M%C4%9Bsto_20170810_007.jpg/960px-Karl%C5%AFv_most_Praha%2C_Star%C3%A9_M%C4%9Bsto_20170810_007.jpg",
  "prague-charlesbridge": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg/960px-Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg",
  "prague-clock": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Astronomical_Clock_%288341899828%29.jpg/960px-Astronomical_Clock_%288341899828%29.jpg",
  "prague-powdertower": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Prag_Pulverturm.jpg/960px-Prag_Pulverturm.jpg",
  "berlin-brandenburg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Brandenburger_Tor_abends.jpg/960px-Brandenburger_Tor_abends.jpg",
  "berlin-wall": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Berlinermauer.jpg/960px-Berlinermauer.jpg",
  "berlin-eastside": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Segment_with_Graffiti_of_the_Berlin_Wall_%283_of_4%29_%28cropped%29.jpg/960px-Segment_with_Graffiti_of_the_Berlin_Wall_%283_of_4%29_%28cropped%29.jpg",
  "berlin-reichstag": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Berlin_reichstag_west_panorama_2.jpg/960px-Berlin_reichstag_west_panorama_2.jpg",
  "bratislava-bluechurch": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Blue_Church%2C_Bratislava_02.jpg/960px-Blue_Church%2C_Bratislava_02.jpg",
  "prague-oldtownsquare": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Prague_07-2016_View_from_Old_Town_Hall_Tower_img3.jpg/960px-Prague_07-2016_View_from_Old_Town_Hall_Tower_img3.jpg"
};
const PORTRAIT_TOP_SET = new Set(["vienna-stephansdom", "prague-powdertower", "prague-clock", "bratislava-bluechurch", "bratislava-martin", "salzburg-mozart"]);

// =========================================================================
// 3. 10 CITIES (EXACT LAT/LNG + ZERO-OVERLAP SVG COORDS)
// =========================================================================
const MAP_CITIES = [
  { id: 'munich',     order: 1,  name: '뮌헨',           country: '독일',       flag: '🇩🇪', day: 2, dayBadge: 'D2',   stepDays: '2일',   lat: 48.1351, lng: 11.5820, sx: 110, sy: 304, lx: -4,  ly: -24, anchor: 'middle' },
  { id: 'salzburg',   order: 2,  name: '잘츠부르크',      country: '오스트리아', flag: '🇦🇹', day: 3, dayBadge: 'D3',   stepDays: '3일',   lat: 47.8095, lng: 13.0550, sx: 204, sy: 344, lx: 0,   ly: 28,  anchor: 'middle' },
  { id: 'vienna',     order: 3,  name: '비엔나',          country: '오스트리아', flag: '🇦🇹', day: 4, dayBadge: 'D3-4', stepDays: '3~4일', lat: 48.2082, lng: 16.3738, sx: 382, sy: 300, lx: -4,  ly: -24, anchor: 'middle' },
  { id: 'parndorf',   order: 4,  name: '판도로프',        country: '오스트리아', flag: '🇦🇹', day: 4, dayBadge: 'D4',   stepDays: '4일',   lat: 47.9977, lng: 16.8577, sx: 422, sy: 356, lx: -16, ly: 28,  anchor: 'middle' },
  { id: 'budapest',   order: 5,  name: '부다페스트',      country: '헝가리',     flag: '🇭🇺', day: 5, dayBadge: 'D5',   stepDays: '5일',   lat: 47.4979, lng: 19.0402, sx: 556, sy: 348, lx: 0,   ly: 28,  anchor: 'middle' },
  { id: 'bratislava', order: 6,  name: '브라티슬라바',    country: '슬로바키아', flag: '🇸🇰', day: 6, dayBadge: 'D6',   stepDays: '6일',   lat: 48.1486, lng: 17.1077, sx: 476, sy: 274, lx: 18,  ly: -24, anchor: 'middle' },
  { id: 'cb',         order: 7,  name: '체스키부데요비체', country: '체코',       flag: '🇨🇿', day: 6, dayBadge: 'D6',   stepDays: '6일',   lat: 48.9745, lng: 14.4743, sx: 320, sy: 230, lx: 22,  ly: -24, anchor: 'middle' },
  { id: 'ck',         order: 8,  name: '체스키크롬로프',  country: '체코',       flag: '🇨🇿', day: 7, dayBadge: 'D7',   stepDays: '7일',   lat: 48.8127, lng: 14.3175, sx: 266, sy: 264, lx: -56, ly: 6,   anchor: 'end'    },
  { id: 'prague',     order: 9,  name: '프라하',          country: '체코',       flag: '🇨🇿', day: 7, dayBadge: 'D7',   stepDays: '7일',   lat: 50.0755, lng: 14.4378, sx: 294, sy: 156, lx: 46,  ly: -2,  anchor: 'start'  },
  { id: 'berlin',     order: 10, name: '베를린',          country: '독일',       flag: '🇩🇪', day: 8, dayBadge: 'D8-9', stepDays: '8~9일', lat: 52.5200, lng: 13.4050, sx: 224, sy: 82,  lx: 48,  ly: 4,   anchor: 'start'  }
];
const CITY_BY_ID = {};
MAP_CITIES.forEach(c => { CITY_BY_ID[c.id] = c; });

// =========================================================================
// 4. 7 HOTELS (WITH LOCAL TAXI PHRASE FOR SHOW-TO-DRIVER MODE)
// =========================================================================
const HOTELS = {
  munich:   { id: 'munich',   day: 2, city: '뮌헨',           country: '독일',       date: '01/06(수)', grade: '3-4성급', name: 'Mercure Hotel Muenchen Neuperlach Sued',  address: 'Rudolf-Vogel-Bogen 3, 81739 Munich',          taxiPhrase: 'Bitte bringen Sie mich zu diesem Hotel.' },
  vienna:   { id: 'vienna',   day: 3, city: '비엔나',         country: '오스트리아', date: '01/07(목)', grade: '3-4성급', name: 'NH Vienna Airport Conference Center',     address: 'Einfahrtsstrasse 1-3, Wien-Schwechat 1300',    taxiPhrase: 'Bitte bringen Sie mich zu diesem Hotel.' },
  parndorf: { id: 'parndorf', day: 4, city: '판도로프',       country: '오스트리아', date: '01/08(금)', grade: '3-4성급', name: 'Pannonia Tower Hotel Parndorf',           address: 'Pannonia Strasse 3, A-7111 Parndorf',          taxiPhrase: 'Bitte bringen Sie mich zu diesem Hotel.' },
  budapest: { id: 'budapest', day: 5, city: '부다페스트',     country: '헝가리',     date: '01/09(토)', grade: '3-4성급', name: 'Leonardo Hotel Budapest',                 address: 'Tompa str. 30-34, 1094 Budapest',              taxiPhrase: 'Kérem, vigyen ehhez a szállodához.' },
  cb:       { id: 'cb',       day: 6, city: '체스키부데요비체', country: '체코',      date: '01/10(일)', grade: '3-4성급', name: 'Clarion Congress Hotel Ceske Budejovice', address: 'Prazska trida 2306/14, 370 04 Ceske Budejovice', taxiPhrase: 'Prosím, zavezte mě do tohoto hotelu.' },
  prague:   { id: 'prague',   day: 7, city: '프라하',         country: '체코',       date: '01/11(월)', grade: '3-4성급', name: 'NH Hotel Prague City',                    address: 'Mozartova 261/1, 150 00 Prague 5',             taxiPhrase: 'Prosím, zavezte mě do tohoto hotelu.' },
  berlin:   { id: 'berlin',   day: 8, city: '베를린',         country: '독일',       date: '01/12(화)', grade: '3-4성급', name: 'Moxy Berlin Ostbahnhof',                  address: 'Andreasstrasse 76-78, 10243 Berlin',           taxiPhrase: 'Bitte bringen Sie mich zu diesem Hotel.' }
};
const HOTEL_LIST = Object.values(HOTELS);

// =========================================================================
// 5. 34 ATTRACTIONS & AIRPORTS
// =========================================================================
const ATTRACTIONS = {
  'incheon-airport': {
    id: 'incheon-airport', day: 1, city: '인천 (대한민국)', name: '인천국제공항 제1터미널', en: 'Incheon International Airport',
    wiki: 'Incheon_International_Airport', wikiLang: 'ko', wikiTitleAlt: '인천국제공항',
    summary: '2027년 경기남부 동유럽 9박 10일 성지순례의 설레는 출발지이자 귀국지',
    description: '인천공항 제1터미널(T1) 3층 출국장 J 카운터 야외 출구 쪽에서 1월 5일(화) 20:00에 집결합니다. 핀에어 AY 042편으로 핀란드 헬싱키를 경유해 독일 뮌헨으로 향하며, 1월 14일(목) 12:25 인천공항으로 안전하게 돌아옵니다.',
    highlights: ['미팅: 01/05(화) 20:00 T1 3층 출국장 J 카운터 야외 출구 쪽', '출발: 23:00 AY 042 (인천 → 헬싱키)', '귀국: 01/14(목) 12:25 인천공항 도착 및 해산']
  },
  'helsinki-airport': {
    id: 'helsinki-airport', day: 9, city: '헬싱키 (핀란드)', name: '헬싱키 반타 국제공항', en: 'Helsinki Airport',
    wiki: 'Helsinki_Airport',
    summary: '유럽과 한국을 가장 빠르고 쾌적하게 연결하는 핀에어(Finnair)의 북유럽 허브 공항',
    description: '출국 시(01/06)와 귀국 시(01/13) 모두 경유하는 헬싱키 공항은 동선이 직관적이고 깔끔한 북유럽 디자인으로 유명합니다. 환승 구역 내 안내 표지판이 잘 되어 있어 편안하게 다음 항공편으로 이동하실 수 있습니다.',
    highlights: ['출국 경유: 01/06 05:40 도착 → 07:55 뮌헨행(AY 1401)', '귀국 경유: 01/13 16:20 도착 → 17:35 인천행(AY 041)', '면세점 및 쾌적한 북유럽 스타일 환승 라운지']
  },
  'munich-rathaus': {
    id: 'munich-rathaus', day: 2, city: '뮌헨 · 독일', name: '신 시청사', en: 'New Town Hall (Munich)',
    wiki: 'New_Town_Hall_(Munich)',
    summary: '네오고딕 양식의 웅장한 첨탑과 인형 시계 글로켄슈필로 유명한 뮌헨의 상징',
    description: '1867년부터 1909년에 걸쳐 완공된 뮌헨 신 시청사는 정교한 네오고딕 양식의 외벽과 수많은 바이에른 성인·군주 조각상으로 장식되어 있습니다. 85m 중앙 시계탑의 인형 시계 "글로켄슈필(Glockenspiel)"은 정해진 시간마다 종소리와 함께 바이에른 공작의 결혼식과 전통 춤을 재현합니다.',
    highlights: ['85m 중앙 시계탑과 인형 시계 글로켄슈필', '정교한 네오고딕 외벽 조각과 아치형 안뜰', '마리엔 광장에서 올려다보는 웅장한 파사드']
  },
  'munich-marienplatz': {
    id: 'munich-marienplatz', day: 2, city: '뮌헨 · 독일', name: '마리엔 광장', en: 'Marienplatz',
    wiki: 'Marienplatz',
    summary: '1158년 도시 탄생 이후 뮌헨의 중심 역할을 해온 역사적 광장과 황금 마리아 탑',
    description: '마리엔 광장은 1158년 뮌헨이 세워진 이래 시민들의 모임과 축제가 열려온 심장부입니다. 광장 중앙에는 1638년 30년 전쟁의 화마에서 도시가 지켜진 것을 감사하며 세운 황금빛 성모 마리아 기념탑(Mariensäule)이 서 있습니다.',
    highlights: ['광장 중앙의 황금 성모 마리아 기념탑', '신 시청사와 구 시청사가 어우러진 전경', '보행자 전용 거리의 활기찬 분위기']
  },
  'munich-viktualienmarkt': {
    id: 'munich-viktualienmarkt', day: 2, city: '뮌헨 · 독일', name: '빅투알리엔 시장', en: 'Viktualienmarkt',
    wiki: 'Viktualienmarkt', wikiLang: 'de',
    summary: '200년 넘게 뮌헨 시민들의 식탁을 책임져 온 바이에른 전통 야외 식품 시장',
    description: '1807년 농산물 시장으로 문을 연 빅투알리엔 시장은 100여 개 이상의 상점이 모여 치즈, 소시지, 신선한 빵, 과일, 꽃 등을 판매하는 뮌헨 최대의 재래시장입니다. 바이에른 전통 문양의 메이폴(Maibaum) 기둥 아래에서 현지인들의 일상을 만날 수 있습니다.',
    highlights: ['바이에른 전통 기둥 메이폴(Maibaum)', '현지 치즈·소시지·베이커리 노점 구경', '시민들과 어우러지는 따뜻한 시장 풍경']
  },
  'munich-hofbraeuhaus': {
    id: 'munich-hofbraeuhaus', day: 2, city: '뮌헨 · 독일', name: '호프브로이 하우스', en: 'Hofbräuhaus am Platzl',
    wiki: 'Hofbräuhaus_am_Platzl',
    summary: '1589년 바이에른 왕실 양조장으로 시작된 세계적으로 유명한 전통 비어홀',
    description: '1589년 바이에른 공작 빌헬름 5세가 세운 왕실 양조장에서 출발해 400년이 넘는 역사를 자랑합니다. 웅장한 아치형 천장 아래 긴 나무 테이블과 전통 악단의 라이브 연주가 어우러져 바이에른 특유의 환대 문화를 체험할 수 있습니다.',
    highlights: ['400년 역사의 아치형 천장 벽화와 대형 홀', '바이에른 전통 브라스 밴드 라이브 연주', '학센·소시지 등 독일 전통 식문화']
  },
  'salzburg-mirabell': {
    id: 'salzburg-mirabell', day: 3, city: '잘츠부르크 · 오스트리아', name: '미라벨 정원', en: 'Mirabell Palace & Gardens',
    wiki: 'Mirabell_Palace',
    summary: '호엔잘츠부르크 성채를 배경으로 펼쳐진 우아한 바로크 양식의 정원',
    description: '1606년 조성된 미라벨 궁전과 정원은 유럽에서 가장 균형 잡힌 바로크 정원 중 하나입니다. 영화 〈사운드 오브 뮤직〉에서 "도레미 송"을 부르던 페가수스 분수와 대리석 계단으로 유명하며, 정원 너머로 언덕 위 호엔잘츠부르크 성채가 한눈에 들어옵니다.',
    highlights: ['영화 〈사운드 오브 뮤직〉 촬영지 페가수스 분수', '정원 너머로 보이는 호엔잘츠부르크 성채 전망', '대칭미가 돋보이는 바로크 조경']
  },
  'salzburg-getreidegasse': {
    id: 'salzburg-getreidegasse', day: 3, city: '잘츠부르크 · 오스트리아', name: '게트라이데 거리', en: 'Getreidegasse',
    wiki: 'Getreidegasse_(Salzburg)', wikiLang: 'de',
    summary: '정교한 철제 세공 간판들이 골목마다 아름답게 걸려 있는 잘츠부르크 대표 거리',
    description: '중세 시대 곡물 거래가 활발했던 데서 유래한 게트라이데 거리는 문맹률이 높던 중세에 누구나 상점을 알아보도록 만든 예술적인 철제 간판들이 지금도 모든 상점에 걸려 있어 독특한 풍경을 자아냅니다.',
    highlights: ['중세 전통을 간직한 예술적인 철제 세공 간판', '골목 안쪽의 아치형 중정(통로) 탐방', '잘츠부르크 명물 모차르트 쿠겔 초콜릿 상점']
  },
  'salzburg-mozart': {
    id: 'salzburg-mozart', day: 3, city: '잘츠부르크 · 오스트리아', name: '모차르트 생가', en: 'Mozarts Geburtshaus',
    wiki: 'Mozarts_Geburtshaus',
    summary: '1756년 천재 음악가 볼프강 아마데우스 모차르트가 태어나 유년기를 보낸 노란 건물',
    description: '게트라이데 거리 9번지의 선명한 노란색 건물로, 1756년 1월 27일 모차르트가 태어나 17세까지 가족과 함께 살았습니다. 내부는 박물관으로 꾸며져 어린 시절 바이올린과 친필 악보 등이 전시되어 있습니다.',
    highlights: ['게트라이데 거리 9번지의 상징적인 노란색 외관', '서양 음악사를 바꾼 천재의 유년기 공간', '거리에서 함께 담기 좋은 대표 포토 스팟']
  },
  'salzburg-dom': {
    id: 'salzburg-dom', day: 3, city: '잘츠부르크 · 오스트리아', name: '잘츠부르크 대성당', en: 'Salzburg Cathedral',
    wiki: 'Salzburg_Cathedral',
    summary: '모차르트가 유아세례를 받은 유서 깊은 바로크 양식의 웅장한 대성당',
    description: '774년 처음 세워진 뒤 17세기 장엄한 초기 바로크 양식으로 완성된 대성당입니다. 정면 세 개의 청동 문에는 "믿음·소망·사랑"이 새겨져 있으며, 내부의 청동 세례반은 1756년 모차르트가 세례를 받은 곳으로 순례자들에게 깊은 울림을 줍니다.',
    highlights: ['믿음·소망·사랑을 상징하는 세 개의 청동 문', '모차르트가 세례를 받은 유서 깊은 청동 세례반', '웅장한 중앙 돔과 화려한 파이프 오르간']
  },
  'vienna-belvedere': {
    id: 'vienna-belvedere', day: 4, city: '비엔나 · 오스트리아', name: '벨베데레 궁전', en: 'Belvedere, Vienna',
    wiki: 'Belvedere,_Vienna',
    summary: '구스타프 클림트의 걸작 〈키스〉를 소장한 오스트리아 바로크 예술의 정점',
    description: '18세기 오이겐 공의 여름 별궁으로 지어진 벨베데레 궁전은 "아름다운 전망"이라는 이름처럼 우아한 정원을 자랑합니다. 09:00 입장 예정인 상궁(Upper Belvedere) 미술관에는 구스타프 클림트의 〈키스〉와 에곤 실레 등 오스트리아 거장들의 원화가 전시되어 있습니다.',
    highlights: ['09:00 상궁 입장 · 클림트 〈키스〉 원화 관람', '상궁과 하궁을 잇는 아름다운 바로크 정원', '대리석 홀의 화려한 천장 프레스코화']
  },
  'vienna-opera': {
    id: 'vienna-opera', day: 4, city: '비엔나 · 오스트리아', name: '비엔나 오페라 하우스', en: 'Vienna State Opera',
    wiki: 'Vienna_State_Opera',
    summary: '세계 3대 오페라 극장으로 꼽히는 비엔나 음악 문화의 심장부',
    description: '1869년 모차르트의 〈돈 조반니〉로 개관한 빈 국립 오페라 하우스는 네오르네상스 양식의 우아한 외관을 자랑합니다. 구스타프 말러, 헤르베르트 폰 카라얀 등 전설적인 지휘자들이 이곳을 이끌어 왔습니다.',
    highlights: ['링슈트라세를 대표하는 네오르네상스 양식 건축', '세계 최정상 빈 필하모닉 오케스트라의 본거지', '케른트너 거리로 이어지는 비엔나 중심 산책로']
  },
  'vienna-stephansdom': {
    id: 'vienna-stephansdom', day: 4, city: '비엔나 · 오스트리아', name: '슈테판 대성당', en: "St. Stephen's Cathedral, Vienna",
    wiki: "St._Stephen's_Cathedral,_Vienna",
    summary: '136m 높이의 고딕 첨탑과 23만 장의 모자이크 지붕을 지닌 비엔나의 영혼',
    description: '800년 넘게 비엔나 구시가지를 지켜온 정신적 지주이자 오스트리아에서 가장 중요한 고딕 성당입니다. 23만 장의 유약 기와로 꾸며진 지붕에는 합스부르크 제국의 쌍두 독수리 문양이 선명하게 새겨져 있으며, 모차르트의 결혼식과 장례식이 거행된 곳입니다.',
    highlights: ['23만 장의 유약 타일로 만든 모자이크 지붕', '136m 높이의 웅장한 고딕 남쪽 첨탑', '모차르트의 결혼식과 장례식이 치러진 역사적 공간']
  },
  'vienna-hofburg': {
    id: 'vienna-hofburg', day: 4, city: '비엔나 · 오스트리아', name: '호프부르크 궁전', en: 'Hofburg Palace',
    wiki: 'Hofburg',
    summary: '600년 이상 합스부르크 왕가의 겨울 궁전이자 제국 통치의 중심이었던 대궁전',
    description: '13세기 작은 성채에서 출발해 합스부르크 왕가가 640년간 증축을 거듭하며 고딕·르네상스·바로크·신고전주의 양식이 어우러진 거대한 궁전 단지가 되었습니다. 현재 오스트리아 대통령 관저로도 사용되고 있습니다.',
    highlights: ['미하엘 광장의 웅장한 돔과 헤라클레스 조각상', '600년 합스부르크 제국의 역사가 담긴 궁전 단지', '영웅광장(Heldenplatz)으로 이어지는 장엄한 동선']
  },
  'parndorf-outlet': {
    id: 'parndorf-outlet', day: 4, city: '판도로프 · 오스트리아', name: '맥아더글렌 판도로프 아울렛', en: 'Designer Outlet Parndorf',
    wiki: 'Parndorf',
    summary: '오스트리아 전통 마을 스타일로 꾸며진 중부 유럽 최대 규모의 디자이너 아울렛',
    description: '오스트리아 부르겐란트주의 전통 가옥 양식으로 조성된 맥아더글렌 판도로프 아울렛은 160여 개 이상의 유럽 및 글로벌 명품·캐주얼 브랜드가 입점해 있습니다. 넓은 보행자 거리를 따라 쾌적하게 쇼핑하고 인근 호텔에서 여유롭게 휴식합니다.',
    highlights: ['160여 개 유럽·글로벌 브랜드 상시 할인', '여권 지참 시 택스리펀(Tax Refund) 혜택 가능', '아울렛 인근 호텔 숙박으로 여유로운 동선']
  },
  'budapest-istvan': {
    id: 'budapest-istvan', day: 5, city: '부다페스트 · 헝가리', name: '성 이슈트반 대성당', en: "St. Stephen's Basilica",
    wiki: "St._Stephen's_Basilica",
    summary: '헝가리 초대 국왕 성 이슈트반을 기리며 세운 부다페스트 최대의 네오르네상스 성당',
    description: '헝가리에 기독교를 전파하고 국가의 기틀을 세운 초대 국왕 성 이슈트반을 기려 1905년 완공된 대성당입니다. 높이가 96m로 국회의사당과 정확히 같아 세속과 영적 권력의 균형을 상징하며, 내부 예배당에 성 이슈트반의 성유물이 안치되어 있습니다.',
    highlights: ['국회의사당과 같은 96m 높이의 장엄한 돔', '화려한 대리석과 황금빛 모자이크로 꾸며진 내부', '성 이슈트반 국왕의 성유물이 모셔진 예배당']
  },
  'budapest-heroes': {
    id: 'budapest-heroes', day: 5, city: '부다페스트 · 헝가리', name: '영웅광장', en: 'Hősök tere',
    wiki: 'Hősök_tere',
    summary: '헝가리 건국 1,000주년을 기념해 세운 웅장한 천년 기념비와 영웅 조각상 광장',
    description: '1896년 헝가리 건국 1,000주년을 기념하여 조성된 부다페스트에서 가장 웅장한 광장입니다. 중앙의 36m 기둥 꼭대기에는 대천사 가브리엘 상이 서 있으며, 기단에는 7명의 마자르 부족장 기마상과 14인의 영웅 동상이 위엄 있게 서 있습니다.',
    highlights: ['36m 천년 기념비와 대천사 가브리엘 조각상', '7명의 마자르 부족장 기마상과 14인 영웅 열주', '광장 양옆의 미술관과 현대미술관 건축미']
  },
  'budapest-vaci': {
    id: 'budapest-vaci', day: 5, city: '부다페스트 · 헝가리', name: '바치 거리 (중앙거리)', en: 'Váci utca',
    wiki: 'Váci_utca', wikiLang: 'hu',
    summary: '고풍스러운 19세기 건축물 사이로 상점과 카페가 이어지는 부다페스트 대표 보행자 거리',
    description: '18세기부터 부다페스트 상업의 중심지였던 바치 거리는 차량이 통제된 쾌적한 보행자 거리입니다. 아르누보와 네오클래식 양식의 아름다운 건물 1층마다 전통 자수 공예품점, 파프리카·토카이 와인 상점, 카페들이 줄지어 있습니다.',
    highlights: ['19세기 아르누보·네오클래식 양식의 거리 풍경', '헝가리 전통 자수·파프리카·토카이 와인 기념품', '보행자 전용 거리에서의 여유로운 산책']
  },
  'budapest-night': {
    id: 'budapest-night', day: 5, city: '부다페스트 · 헝가리', name: '부다페스트 야경 (국회의사당 & 도나우강)', en: 'Hungarian Parliament Building',
    wiki: 'Hungarian_Parliament_Building',
    summary: '다뉴브강 위로 황금빛으로 빛나는 국회의사당과 세체니 다리의 압도적인 야경',
    description: '유럽 3대 야경 중에서도 단연 손꼽히는 부다페스트의 밤은 해가 지면 국회의사당, 부다 왕궁, 세체니 다리에 일제히 황금빛 조명이 켜집니다. 강물에 반사되어 일렁이는 네오고딕 양식 국회의사당의 자태는 이번 순례의 잊지 못할 감동을 선사합니다.',
    highlights: ['황금빛으로 물드는 헝가리 국회의사당 전경', '다뉴브강을 가로지르는 세체니 다리와 부다 왕궁', '겨울 맑은 밤하늘 아래 더욱 또렷한 강변 야경']
  },
  'bratislava-oldtown': {
    id: 'bratislava-oldtown', day: 6, city: '브라티슬라바 · 슬로바키아', name: '브라티슬라바 구시가지', en: 'Old Town, Bratislava',
    wiki: 'Old_Town,_Bratislava',
    summary: '파스텔톤 바로크 건물과 재치 있는 청동 조각상들이 반겨주는 아담한 중세 구시가지',
    description: '도보로 천천히 둘러보기에 알맞은 규모 안에 미하엘 문, 구 시청사, 롤란드 분수 등이 오밀조밀 모여 있습니다. 맨홀 뚜껑 밖으로 고개를 내밀고 웃고 있는 "추밀(Čumil)" 동상을 비롯해 거리 곳곳의 유쾌한 청동 조각상들이 즐거움을 줍니다.',
    highlights: ['미하엘 문과 파스텔톤 구시가지 광장', '맨홀 밖으로 고개를 내민 명물 "추밀(Čumil)" 동상', '다뉴브강 언덕 위 브라티슬라바 성 조망']
  },
  'bratislava-martin': {
    id: 'bratislava-martin', day: 6, city: '브라티슬라바 · 슬로바키아', name: '성 마틴 대성당', en: "St. Martin's Cathedral, Bratislava",
    wiki: "St._Martin's_Cathedral,_Bratislava",
    summary: '300년간 헝가리 왕국 국왕들의 대관식이 거행되었던 유서 깊은 고딕 대성당',
    description: '14~15세기에 건립된 브라티슬라바에서 가장 크고 오래된 고딕 성당입니다. 1563년부터 1830년까지 11명의 헝가리 국왕과 8명의 왕비(마리아 테레지아 포함)가 이곳에서 대관식을 치렀으며, 85m 첨탑 꼭대기에 금도금된 헝가리 왕관 모형이 올려져 있습니다.',
    highlights: ['85m 첨탑 꼭대기의 황금 헝가리 왕관 장식', '마리아 테레지아 등 왕실 대관식이 열린 역사적 성당', '고딕 양식의 차분하고 경건한 성당 내부']
  },
  'bratislava-bluechurch': {
    id: 'bratislava-bluechurch', day: 6, city: '브라티슬라바 · 슬로바키아', name: '블루 처치 (성 엘리자베스 성당)', en: 'Blue Church, Bratislava',
    wiki: 'Blue_Church',
    summary: '동화 속에서 걸어 나온 듯한 하늘빛 외벽과 지붕을 지닌 아르누보 양식의 보석',
    description: '1908~1913년 헝가리 아르누보의 거장 외된 레흐네르가 설계한 성 엘리자베스 성당은 외벽부터 지붕 기와, 내부 장의자까지 온통 부드러운 파스텔 블루로 꾸며져 있어 "블루 처치"로 불립니다.',
    highlights: ['외벽·지붕·모자이크까지 온통 하늘빛인 아르누보 건축', '브라티슬라바 출신 성녀 엘리자베스에게 봉헌된 성당', '동화 같은 분위기의 대표 포토 스팟']
  },
  'cb-city': {
    id: 'cb-city', day: 6, city: '체스키부데요비체 · 체코', name: '체스키부데요비체', en: 'České Budějovice',
    wiki: 'České_Budějovice',
    summary: '남부 보헤미아의 중심 도시이자 유서 깊은 광장과 전통을 간직한 휴식 거점',
    description: '1265년 건설된 남부 보헤미아주의 주도로, 중부 유럽에서 가장 큰 정사각형 광장 중 하나인 프르제미슬 오타카르 2세 광장과 바로크 양식의 삼손 분수로 유명합니다. 다음 날 체스키크롬로프와 프라하 일정을 준비하는 아늑한 숙박지입니다.',
    highlights: ['남부 보헤미아의 고풍스러운 건축과 광장', '체스키크롬로프까지 차량 30분 거리의 최적 동선', '차분하고 안전한 체코 지방 도시의 저녁 휴식']
  },
  'ck-oldtown': {
    id: 'ck-oldtown', day: 7, city: '체스키크롬로프 · 체코', name: '이발사의 다리 & 구시가지', en: 'Český Krumlov',
    wiki: 'Český_Krumlov',
    summary: '블타바강이 S자로 휘감아 도는 유네스코 세계문화유산 중세 동화 마을',
    description: '구시가지와 성을 잇는 정겨운 목조 다리 "이발사의 다리"를 건너면 14~17세기 붉은 지붕과 파스텔톤 가옥 300여 채가 원형 그대로 보존된 구시가지가 펼쳐집니다. 마을 전체가 살아 있는 중세 박물관 같은 풍경을 간직하고 있습니다.',
    highlights: ['성 얀 네포무츠키 동상이 서 있는 이발사의 다리', '붉은 지붕과 벽화 장식이 어우러진 중세 골목', '유네스코 세계문화유산의 원형 보존 경관']
  },
  'ck-castle': {
    id: 'ck-castle', day: 7, city: '체스키크롬로프 · 체코', name: '체스키크롬로프 성', en: 'Český Krumlov Castle',
    wiki: 'Český_Krumlov_Castle',
    summary: '프라하 성에 이어 체코에서 두 번째로 큰 규모를 자랑하는 절벽 위 고성',
    description: '13세기 중반 바위 절벽 위에 세워진 고성으로, 화사한 르네상스 채색 탑과 다층 아치로 이루어진 망토 다리가 유명합니다. 성 전망대에 오르면 블타바강이 감싸 안은 구시가지의 붉은 지붕 물결이 파노라마처럼 펼쳐집니다.',
    highlights: ['마을 전체가 한눈에 내려다보이는 성곽 전망대', '화려한 르네상스 채색 탑과 망토 다리', '성벽 해자에 살고 있는 수호 곰 구경']
  },
  'prague-castle': {
    id: 'prague-castle', day: 7, city: '프라하 · 체코', name: '프라하 성', en: 'Prague Castle',
    wiki: 'Prague_Castle',
    summary: '천 년의 역사를 품은 세계 최대 규모의 고성 단지이자 체코의 심장',
    description: '9세기부터 보헤미아 왕국과 신성로마제국 황제, 현재 체코 대통령의 집무실로 이어져 온 세계 최대 규모의 고성 단지입니다. 600년에 걸쳐 완공된 장엄한 고딕 양식의 성 비투스 대성당과 구 왕궁, 황금소로가 모여 있습니다.',
    highlights: ['성 비투스 대성당의 웅장한 고딕 첨탑과 스테인드글라스', '프라하 시내와 블타바강이 내려다보이는 성곽 전망', '천 년의 역사가 겹겹이 쌓인 성 단지 산책']
  },
  'prague-charlesbridge': {
    id: 'prague-charlesbridge', day: 7, city: '프라하 · 체코', name: '카를교', en: 'Charles Bridge',
    wiki: 'Charles_Bridge',
    summary: '30개의 바로크 성인 조각상이 양옆을 지키는 600년 역사의 석조 다리',
    description: '1357년 카를 4세의 명으로 착공된 516m 길이의 석조 다리입니다. 양옆에 30개의 바로크 성인 조각상이 서 있으며, 성 얀 네포무츠키 동상의 부조를 만지면 프라하에 다시 돌아온다는 전설이 전해집니다. 저녁 야경 산책의 백미입니다.',
    highlights: ['30개의 바로크 성인 조각상과 성 얀 네포무츠키 동상', '다리 양 끝을 지키는 고딕 양식의 교탑', '블타바강 너머로 올려다보는 프라하 성 야경']
  },
  'prague-clock': {
    id: 'prague-clock', day: 7, city: '프라하 · 체코', name: '프라하 천문시계', en: 'Prague astronomical clock',
    wiki: 'Prague_astronomical_clock',
    summary: '1410년 제작되어 600년 넘게 작동 중인 세계에서 가장 오래된 천문시계',
    description: '구시가지 광장 구 시청사 남쪽 벽면에 설치된 천문시계는 시간뿐 아니라 태양·달의 위치와 황도 12궁을 보여줍니다. 매시 정각이 되면 작은 창문이 열리며 예수 그리스도의 12사도가 행진하는 장관을 볼 수 있습니다.',
    highlights: ['매시 정각 펼쳐지는 12사도 인형 행진', '태양·달·별자리를 표시하는 정교한 천문 문자판', '아래쪽 12달 농경 생활을 그린 원형 달력판']
  },
  'prague-oldtownsquare': {
    id: 'prague-oldtownsquare', day: 7, city: '프라하 · 체코', name: '프라하 구시가지 광장', en: 'Old Town Square, Prague',
    wiki: 'Old_Town_Square',
    summary: '틴 성당의 쌍둥이 첨탑과 얀 후스 동상이 어우러진 프라하의 역사적 심장부',
    description: '고딕 양식의 틴 성당, 바로크 양식의 성 미쿨라시 교회, 구 시청사 등 유럽 건축사의 모든 양식을 한자리에서 감상할 수 있습니다. 광장 중앙에는 체코 종교개혁의 선구자 얀 후스(Jan Hus)의 웅장한 기념 동상이 서 있습니다.',
    highlights: ['동화 속 성 같은 틴 성당의 검은 쌍둥이 첨탑', '체코 종교개혁가 얀 후스 기념 동상', '고딕·르네상스·바로크 건축이 어우러진 광장 파노라마']
  },
  'prague-powdertower': {
    id: 'prague-powdertower', day: 7, city: '프라하 · 체코', name: '화약탑', en: 'Powder Tower, Prague',
    wiki: 'Powder_Tower,_Prague',
    summary: '중세 프라하 구시가지로 들어서는 13개 성문 중 하나이자 왕의 대관식 출발점',
    description: '1475년 건설이 시작된 화약탑은 보헤미아 국왕들이 프라하 성으로 대관식 행진을 떠날 때 출발하던 유서 깊은 성문입니다. 17세기 화약 창고로 쓰이며 지금의 이름을 얻었고, 바로 옆 화려한 아르누보 양식의 시민회관과 극적인 조화를 이룹니다.',
    highlights: ['65m 높이의 웅장한 후기 고딕 양식 성문', '보헤미아 국왕 대관식 행렬("왕의 길")의 시작점', '바로 옆 아르누보 걸작 프라하 시민회관과의 조화']
  },
  'berlin-brandenburg': {
    id: 'berlin-brandenburg', day: 8, city: '베를린 · 독일', name: '브란덴부르크 문', en: 'Brandenburg Gate',
    wiki: 'Brandenburg_Gate',
    summary: '분단의 아픔을 딛고 독일 통일과 평화의 상징으로 우뚝 선 베를린의 대표 랜드마크',
    description: '1791년 아테네 아크로폴리스 신전 입구를 본떠 세운 신고전주의 개선문입니다. 냉전 시대에는 동서 분단의 상징이었으나 1989년 장벽 붕괴 이후 독일 통일과 자유의 상징으로 거듭났습니다. 한반도의 평화와 통일도 함께 되새겨 볼 수 있는 뜻깊은 장소입니다.',
    highlights: ['꼭대기 평화의 여신 4두 마차(콰드리가) 조각상', '독일 분단과 통일의 역사가 교차한 파리저 광장', '한반도 분단 현실과 맞닿아 깊은 울림을 주는 공간']
  },
  'berlin-wall': {
    id: 'berlin-wall', day: 8, city: '베를린 · 독일', name: '베를린 장벽 기념관', en: 'Berlin Wall',
    wiki: 'Berlin_Wall',
    summary: '28년간 동서 독일을 갈라놓았던 냉전의 흔적이자 자유와 화해를 증언하는 역사 현장',
    description: '1961년 8월 13일부터 1989년 11월 9일 무너질 때까지 28년간 동서 베를린을 갈라놓았던 장벽의 흔적입니다. 보존된 장벽 구간과 기념 공간은 분단의 비극을 잊지 않고 평화의 가치를 지키려는 독일 사회의 성찰을 보여줍니다.',
    highlights: ['1961~1989년 냉전 시대의 생생한 역사 현장', '평화와 인권, 통일의 가치를 되새기는 기념 공간', '동서 베를린의 경계를 보여주는 보존 구간']
  },
  'berlin-eastside': {
    id: 'berlin-eastside', day: 8, city: '베를린 · 독일', name: '이스트사이드 갤러리', en: 'East Side Gallery',
    wiki: 'East_Side_Gallery',
    summary: '1.3km의 베를린 장벽 위에 전 세계 예술가들이 평화의 메시지를 그린 세계 최대 야외 갤러리',
    description: '1990년 베를린 장벽 붕괴 직후 전 세계 21개국 118명의 예술가들이 1.3km 길이의 장벽 위에 자유와 평화, 희망을 주제로 100여 점의 벽화를 그려 넣었습니다. 분단의 벽을 예술과 화해의 캔버스로 바꾼 베를린의 필수 명소입니다.',
    highlights: ['1.3km 길이의 세계에서 가장 긴 야외 벽화 갤러리', '자유·평화·통일을 주제로 한 100여 점의 상징적 벽화', '슈프레강과 어우러진 베를린 특유의 예술적 분위기']
  },
  'berlin-reichstag': {
    id: 'berlin-reichstag', day: 8, city: '베를린 · 독일', name: '독일 국회의사당', en: 'Reichstag building',
    wiki: 'Reichstag_building',
    summary: '고전적인 석조 건물 위에 투명한 유리 돔이 어우러진 독일 민주주의의 상징',
    description: '1894년 완공된 네오르네상스 석조 건물 위에 통일 이후 건축가 노먼 포스터가 투명한 유리 돔을 얹어 새롭게 태어났습니다. 유리 돔은 "국민이 의회를 투명하게 들여다본다"는 민주주의의 철학을 상징합니다.',
    highlights: ['고전 석조 건축과 현대적 유리 돔의 극적인 조화', '정면의 "독일 국민에게(DEM DEUTSCHEN VOLKE)" 각인', '브란덴부르크 문에서 도보로 이어지는 베를린 핵심 동선']
  }
};

const HOME_HIGHLIGHTS = [
  'munich-rathaus',
  'salzburg-mirabell',
  'vienna-belvedere',
  'budapest-night',
  'bratislava-bluechurch',
  'ck-oldtown',
  'prague-charlesbridge',
  'berlin-brandenburg'
];

// =========================================================================
// 6. 10-DAY ITINERARY (WITH MEAL SUMMARY & ESTIMATED TRANSIT DURATION)
// =========================================================================
const ITINERARY = [
  {
    day: 1, date: '01/05', isoDate: '2027-01-05', weekday: '화', chipCity: '수원·인천 출발',
    routeTitle: '수원대교회 필수 집결 → 인천 → 헬싱키',
    routeSummary: '경기남부 수원대교회(13:30 필수 집결) → 인천공항 출발 · 핀에어 AY 042',
    flightBadge: '1차 필수 집결: 수원대교회(13:30) → 인천공항(20:00) → 23:00 출발',
    meals: { b: '-', l: '-', d: '기내식' },
    mapCities: ['munich'], mapSegments: [], isFlightDay: 'outbound',
    stayText: '기내 숙박', hotelId: null,
    attractionIds: ['incheon-airport'],
    events: [
      { time: '13:30', region: '경기남부 수원대교회 · 필수 집결', title: '경기남부 수원대교회 집결 (필수)', desc: '1월 5일(화) 오후 1시 30분까지 반드시 경기남부 수원대교회(경기 수원시 팔달구 효원로 17)로 집결해 주세요.', transport: 'bus:필수 집결', duration: '오후 1:30까지 도착' },
      { time: '20:00', region: '인천공항 T1', title: '인천공항 출국 미팅', desc: '인천공항 제1터미널(T1) 3층 출국장 J 카운터 야외 출구 쪽 미팅 및 수속', transport: null, duration: null },
      { time: '23:00', region: '인천 → 헬싱키', title: '헬싱키행 출발', desc: '핀에어 항공편 탑승 후 핀란드 헬싱키로 이동', transport: 'plane:AY 042', duration: '비행 약 13시간 40분' }
    ]
  },
  {
    day: 2, date: '01/06', isoDate: '2027-01-06', weekday: '수', chipCity: '뮌헨',
    routeTitle: '헬싱키 → 뮌헨',
    routeSummary: '헬싱키 경유 → 뮌헨 도착 · 전용차량',
    meals: { b: '기내식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['munich'], mapSegments: [],
    stayText: null, hotelId: 'munich',
    pilgrimageId: 'germany_1965',
    attractionIds: ['munich-rathaus', 'munich-marienplatz', 'munich-viktualienmarkt', 'munich-hofbraeuhaus'],
    events: [
      { time: '05:40', region: '헬싱키', title: '헬싱키 도착 후 경유', desc: '헬싱키 공항 환승 대기', transport: 'plane:경유', duration: '환승 약 2시간 15분' },
      { time: '07:55', region: '헬싱키 → 뮌헨', title: '뮌헨행 출발', desc: '독일 뮌헨으로 출발', transport: 'plane:AY 1401', duration: '비행 약 2시간 35분' },
      { time: '09:30', region: '뮌헨', title: '뮌헨 공항 도착 및 시내 여행 시작', desc: '공항 도착 후 간단히 정비하고 뮌헨 주요 명소(신 시청사, 마리엔 광장, 빅투알리엔 시장, 호프브로이 하우스 등) 관광', transport: 'bus:전용차량', duration: '시내 이동 약 45분' },
      { time: '18:00', region: '뮌헨', title: '호텔 도착 후 석식 및 휴식', desc: '뮌헨 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 3, date: '01/07', isoDate: '2027-01-07', weekday: '목', chipCity: '잘츠·비엔나',
    routeTitle: '뮌헨 → 잘츠부르크 → 비엔나',
    routeSummary: '뮌헨 → 잘츠부르크 → 비엔나 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['munich', 'salzburg', 'vienna'],
    mapSegments: [['munich', 'salzburg'], ['salzburg', 'vienna']],
    stayText: null, hotelId: 'vienna',
    pilgrimageId: 'vienna_2018',
    attractionIds: ['salzburg-mirabell', 'salzburg-getreidegasse', 'salzburg-mozart', 'salzburg-dom'],
    events: [
      { time: '08:00', region: '뮌헨 → 잘츠부르크', title: '조식 후 잘츠부르크로 이동', desc: '호텔 조식 후 오스트리아 잘츠부르크로 출발', transport: 'bus:전용차량', duration: '예상 약 2시간' },
      { time: '10:00', region: '잘츠부르크', title: '잘츠부르크 도착 후 여행', desc: '미라벨 정원, 게트라이데 거리, 모차르트 생가, 잘츠부르크 대성당 등 관광', transport: null, duration: null },
      { time: '14:30', region: '잘츠부르크 → 비엔나', title: '여행 후 비엔나로 이동', desc: '잘츠부르크 일정을 마치고 오스트리아 수도 비엔나로 이동', transport: 'bus:전용차량', duration: '예상 약 3시간 30분' },
      { time: '18:00', region: '비엔나', title: '비엔나 도착 후 석식 및 휴식', desc: '비엔나 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 4, date: '01/08', isoDate: '2027-01-08', weekday: '금', chipCity: '비엔나·판도로프',
    routeTitle: '비엔나 → 판도로프',
    routeSummary: '비엔나 시내 → 판도로프 아울렛 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['vienna', 'parndorf'],
    mapSegments: [['vienna', 'parndorf']],
    stayText: null, hotelId: 'parndorf',
    pilgrimageId: 'vienna_2018',
    attractionIds: ['vienna-belvedere', 'vienna-opera', 'vienna-stephansdom', 'vienna-hofburg', 'parndorf-outlet'],
    events: [
      { time: '08:00', region: '비엔나', title: '조식', desc: '호텔 조식 후 비엔나 시내로 이동', transport: 'bus:전용차량', duration: '시내 약 30분' },
      { time: '09:00', region: '비엔나', title: '비엔나 여행 (09:00 벨베데레 상궁 입장)', desc: '벨베데레 궁전, 오페라 하우스, 슈테판 대성당, 호프부르크 궁전 등 관광', transport: null, duration: '입장 예약 09:00' },
      { time: '15:00', region: '판도로프', title: '아울렛으로 이동 (맥아더글렌)', desc: '맥아더글렌 판도로프 아울렛 자유 쇼핑 (여권 지참 시 택스리펀 가능)', transport: 'bus:전용차량', duration: '예상 약 50분' },
      { time: '19:00', region: '판도로프', title: '쇼핑 후 호텔로 이동, 석식 후 휴식', desc: '아울렛 인근 호텔 체크인 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 5, date: '01/09', isoDate: '2027-01-09', weekday: '토', chipCity: '부다페스트',
    routeTitle: '비엔나(판도로프) → 부다페스트',
    routeSummary: '판도로프 → 부다페스트 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['parndorf', 'budapest'],
    mapSegments: [['parndorf', 'budapest']],
    stayText: null, hotelId: 'budapest',
    pilgrimageId: 'eastern_europe_mission',
    attractionIds: ['budapest-istvan', 'budapest-heroes', 'budapest-vaci', 'budapest-night'],
    events: [
      { time: '09:00', region: '판도로프 → 부다페스트', title: '조식 후 부다페스트로 이동', desc: '호텔 조식 후 헝가리 부다페스트로 출발', transport: 'bus:전용차량', duration: '예상 약 2시간' },
      { time: '11:00', region: '부다페스트', title: '부다페스트 도착 후 여행 및 야경 감상', desc: '성 이슈트반 대성당, 영웅광장, 바치 거리(중앙거리) 등 관광 및 야경 감상', transport: null, duration: '야경 감상 포함' },
      { time: '18:00', region: '부다페스트', title: '호텔 도착 후 석식 및 휴식', desc: '부다페스트 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 6, date: '01/10', isoDate: '2027-01-10', weekday: '일', chipCity: '브라티·체스키',
    routeTitle: '부다페스트 → 브라티슬라바 → 체스키부데요비체',
    routeSummary: '부다페스트 → 브라티슬라바 → 체스키부데요비체 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['budapest', 'bratislava', 'cb'],
    mapSegments: [['budapest', 'bratislava'], ['bratislava', 'cb']],
    stayText: null, hotelId: 'cb',
    pilgrimageId: 'eastern_europe_mission',
    attractionIds: ['bratislava-oldtown', 'bratislava-martin', 'bratislava-bluechurch', 'cb-city'],
    events: [
      { time: '09:00', region: '부다페스트 → 브라티슬라바', title: '조식 후 브라티슬라바로 이동', desc: '호텔 조식 후 슬로바키아 브라티슬라바로 이동', transport: 'bus:전용차량', duration: '예상 약 2시간 15분' },
      { time: '11:00', region: '브라티슬라바', title: '브라티슬라바 도착 후 여행', desc: '브라티슬라바 구시가지, 성 마틴 대성당, 블루 처치 등 관광', transport: null, duration: null },
      { time: '15:00', region: '브라티슬라바 → 체스키부데요비체', title: '관광 후 체스키부데요비체로 이동', desc: '체코 남부 도시 체스키부데요비체로 이동', transport: 'bus:전용차량', duration: '예상 약 3시간 40분' },
      { time: '19:00', region: '체스키부데요비체', title: '호텔 도착 후 석식 및 휴식', desc: '체스키부데요비체 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 7, date: '01/11', isoDate: '2027-01-11', weekday: '월', chipCity: '체스키·프라하',
    routeTitle: '체스키부데요비체 → 체스키크롬로프 → 프라하',
    routeSummary: '체스키부데요비체 → 체스키크롬로프 → 프라하 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['cb', 'ck', 'prague'],
    mapSegments: [['cb', 'ck'], ['ck', 'prague']],
    stayText: null, hotelId: 'prague',
    pilgrimageId: 'eastern_europe_mission',
    attractionIds: ['ck-oldtown', 'ck-castle', 'prague-castle', 'prague-charlesbridge', 'prague-clock', 'prague-oldtownsquare', 'prague-powdertower'],
    events: [
      { time: '09:00', region: '체스키부데요비체 → 체스키크롬로프', title: '조식 후 이동', desc: '호텔 조식 후 체스키크롬로프로 출발', transport: 'bus:전용차량', duration: '예상 약 30분' },
      { time: '09:30', region: '체스키크롬로프', title: '체스키크롬로프 도착 후 여행', desc: '이발사의 다리, 구시가지, 체스키크롬로프 성 관광', transport: null, duration: null },
      { time: '13:00', region: '체스키크롬로프 → 프라하', title: '프라하로 이동', desc: '체코의 수도 프라하로 이동', transport: 'bus:전용차량', duration: '예상 약 2시간 45분' },
      { time: '16:00', region: '프라하', title: '프라하 도착 후 여행 및 야경 감상', desc: '프라하 성, 카를교, 천문시계, 구시가지 광장, 화약탑 관광 및 야경 감상', transport: null, duration: '야경 감상 포함' },
      { time: '19:00', region: '프라하', title: '호텔 도착, 석식 후 휴식', desc: '프라하 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 8, date: '01/12', isoDate: '2027-01-12', weekday: '화', chipCity: '베를린',
    routeTitle: '프라하 → 베를린',
    routeSummary: '프라하 → 베를린 · 전용차량',
    meals: { b: '호텔 조식', l: '현지식', d: '호텔·현지식' },
    mapCities: ['prague', 'berlin'],
    mapSegments: [['prague', 'berlin']],
    stayText: null, hotelId: 'berlin',
    pilgrimageId: 'berlin_carp',
    attractionIds: ['berlin-brandenburg', 'berlin-wall', 'berlin-eastside', 'berlin-reichstag'],
    events: [
      { time: '08:00', region: '프라하 → 베를린', title: '조식 후 베를린으로 이동', desc: '호텔 조식 후 독일 수도 베를린으로 출발', transport: 'bus:전용차량', duration: '예상 약 4시간 20분' },
      { time: '12:30', region: '베를린', title: '베를린 도착 후 여행', desc: '브란덴부르크 문, 베를린 장벽 기념관, 이스트사이드 갤러리, 독일 국회의사당 등 관광', transport: null, duration: null },
      { time: '19:00', region: '베를린', title: '호텔 도착, 석식 후 휴식', desc: '베를린 호텔 체크인 후 저녁 식사 및 휴식', transport: null, duration: null }
    ]
  },
  {
    day: 9, date: '01/13', isoDate: '2027-01-13', weekday: '수', chipCity: '베를린·귀국',
    routeTitle: '베를린 → 헬싱키 (귀국)',
    routeSummary: '베를린 공항 출발 → 헬싱키 경유 · 핀에어 AY 1434 / AY 041',
    flightBadge: '귀국 항공: 베를린(13:25) → 헬싱키(16:20/17:35) → 인천',
    meals: { b: '호텔 조식', l: '공항 자유/기내', d: '기내식' },
    mapCities: ['berlin'], mapSegments: [], isFlightDay: 'inbound',
    stayText: '기내 숙박', hotelId: null,
    attractionIds: ['helsinki-airport'],
    events: [
      { time: '09:30', region: '베를린', title: '조식 후 공항으로 이동', desc: '호텔 체크아웃 후 베를린 공항으로 이동', transport: 'bus:전용차량', duration: '예상 약 45분' },
      { time: '10:25', region: '베를린 공항', title: '베를린 공항 도착', desc: '출국 수속 및 수하물 위탁 (택스리펀 서류 확인)', transport: null, duration: null },
      { time: '13:25', region: '베를린 → 헬싱키', title: '헬싱키행 비행기 출발', desc: '핀에어 항공편 탑승', transport: 'plane:AY 1434', duration: '비행 약 1시간 55분' },
      { time: '16:20', region: '헬싱키 공항', title: '헬싱키 공항 도착', desc: '인천행 항공편 환승 대기', transport: 'plane:경유', duration: '환승 약 1시간 15분' },
      { time: '17:35', region: '헬싱키 → 인천', title: '한국행 비행기 출발', desc: '인천국제공항을 향해 출발', transport: 'plane:AY 041', duration: '비행 약 11시간 50분' }
    ]
  },
  {
    day: 10, date: '01/14', isoDate: '2027-01-14', weekday: '목', chipCity: '인천 도착',
    routeTitle: '인천공항 도착 및 해산',
    routeSummary: '인천국제공항 도착 (12:25) 및 해산',
    flightBadge: '귀국 완료: 헬싱키 → 인천국제공항 도착 (12:25)',
    meals: { b: '기내식', l: '-', d: '-' },
    mapCities: ['berlin'], mapSegments: [], isFlightDay: 'arrival',
    stayText: '안전 귀가', hotelId: null,
    attractionIds: ['incheon-airport'],
    events: [
      { time: '12:25', region: '인천', title: '인천공항 도착 및 해산', desc: '감사합니다. 안녕히 가십시오. 소중한 성지순례의 추억 오래오래 간직하시길 바랍니다.', transport: 'plane:도착', duration: null }
    ]
  }
];

// Packing-Flow Categorized Checklist (pack: 'carryon' | 'checked' | 'pocket')
const CHECKLIST_DEFAULT = [
  { id: 'req-1', category: 'required', pack: 'carryon', title: '여권 (1/5 수원대교회 출발 전 반드시 재확인!) / 이티켓', desc: '★필수★ 1월 5일(화) 수원대교회 집결 시 여권을 확인하고 또 확인해 꼭 지참하세요! (유효기간 6개월 이상 · 앱 설치 시 이티켓 출력 불필요)', checked: false },
  { id: 'req-9', category: 'required', pack: 'carryon', title: '필수 준비비 현금 10만원 (원화 · 유로 용돈과 별도!)', desc: '★필수★ ① eSIM(이심칩) ② 현지 뮌헨교회 방문 헌금 ③ 출발·귀국일 공항 왕복 버스비 포함. 개인 유로 용돈과 별도로 원화 10만원을 준비하세요.', checked: false },
  { id: 'req-5', category: 'required', pack: 'carryon', title: '개인 복용약 + 종합감기·몸살약 (각자 필수 지참!)', desc: '★가장 중요★ 개인 처방약은 반드시 기내 휴대! 추운 날씨로 감기·몸살이 많아 작년·재작년에도 공용 상비약이 부족했습니다. 종합감기약·몸살약을 각자 조금씩 꼭 챙겨 오세요.', checked: false },
  { id: 'req-8', category: 'required', pack: 'carryon', title: '해외 결제 카드 / 유로 소액권 용돈 (10·20·50유로)', desc: '100유로 지폐는 현지에서 사용하기에 단위가 크므로, 10유로·20유로·50유로 등 소액권 지폐로 준비하는 것을 권장합니다. 체코·헝가리는 현지 환전 가능 · 비자/마스터(트래블월렛·트래블로그) 권장 · 현금은 반드시 기내 휴대.', checked: false },
  { id: 'req-6', category: 'required', pack: 'carryon', title: '해외 데이터 로밍 (eSIM — 준비비 10만원 포함)', desc: '준비비 10만원에 eSIM 포함 · 안내받은 eSIM QR코드는 출발 전 미리 확인 및 등록', checked: false },
  { id: 'opt-8', category: 'optional', pack: 'carryon', title: '현지 이동용 크로스백 (여권·지갑·휴대폰 보관)', desc: '현지 도보 이동 시 여권·지갑·스마트폰을 안전하고 편하게 보관하기 좋습니다. (충전기·우산·얇은 자켓용 백팩도 선택 추천)', checked: false },
  { id: 'opt-2', category: 'optional', pack: 'carryon', title: '보조배터리 (반드시 기내 휴대)', desc: '위탁 수하물 절대 금지 · 반드시 기내 가방에 보관', checked: false },
  { id: 'opt-4', category: 'optional', pack: 'carryon', title: '휴대용 물티슈 / 립밤', desc: '기내 건조함 및 차량 이동 시 유용', checked: false },
  { id: 'opt-3', category: 'optional', pack: 'carryon', title: '동전지갑', desc: '유로·체코·헝가리 동전 및 유료 화장실(€0.5~1) 대비', checked: false },
  { id: 'req-3', category: 'required', pack: 'checked', title: '가장 두꺼운 패딩 & 방한용품 (장갑·목도리·털모자)', desc: '1월 동유럽은 한국 겨울과 비슷한 영하·눈 날씨! 가장 따뜻한 패딩, 장갑, 목도리, 털모자, 핫팩을 꼭 챙기세요.', checked: false },
  { id: 'req-4', category: 'required', pack: 'checked', title: '따뜻하고 젖지 않는 신발 (반드시 2켤레!)', desc: '★필수★ 비·눈에 젖을 수 있으므로 반드시 여분 1켤레 더(총 2켤레) 준비! 발이 시리고 미끄러운 곳이 많아 따뜻하고 편한 방수 신발 권장.', checked: false },
  { id: 'req-2', category: 'required', pack: 'checked', title: '세면도구 (100ml 초과 액체는 위탁)', desc: '샴푸, 바디워시, 치약, 칫솔 등 (호텔 어메니티 품질 낮음)', checked: false },
  { id: 'req-7', category: 'required', pack: 'checked', title: '멀티 어댑터 (유럽 220V)', desc: '독일·동유럽 호환 어댑터 (구멍 굵기 차이 대비)', checked: false },
  { id: 'opt-6', category: 'optional', pack: 'checked', title: '한식 반찬·즉석국 (★캔 김치만! 비닐 김치 절대 금지)', desc: '❌비닐 포장 김치는 비행기 기압차로 캐리어 안에서 터질 수 있어 절대 금지! 반드시 캔 김치로 준비. 튜브형 고추장·김·참치캔·장조림·컵라면·즉석 된장국/미역국 추천(호텔 포트 활용·아침 조식 곁들임).', checked: false },
  { id: 'opt-9', category: 'optional', pack: 'checked', title: '텀블러 (호텔 조식 커피 담아가기 추천)', desc: '매일 아침 호텔 조식 때 제공되는 커피를 텀블러에 담아 이동하면서 따뜻하게 마실 수 있습니다.', checked: false },
  { id: 'opt-1', category: 'optional', pack: 'checked', title: '슬리퍼 (객실·샤워용)', desc: '유럽 3-4성급 호텔은 일회용 슬리퍼 미제공', checked: false },
  { id: 'opt-5', category: 'optional', pack: 'checked', title: '따뜻한 겨울용 잠옷', desc: '라디에이터 난방으로 한국보다 실내가 덜 따뜻함', checked: false },
  { id: 'opt-7', category: 'optional', pack: 'checked', title: '개인 헤어드라이기', desc: '호텔 드라이기 바람이 약하므로 필요 시 지참', checked: false }
];

// 5-Country Survival Phrases
const SURVIVAL_PHRASES = {
  de: {
    label: '🇩🇪🇦🇹 독일·오스트리아',
    items: [
      { ko: '안녕하세요', local: 'Guten Tag / Hallo', pron: '구텐 탁 / 할로' },
      { ko: '감사합니다', local: 'Danke schön', pron: '당케 쇤' },
      { ko: '실례합니다 / 죄송합니다', local: 'Entschuldigung', pron: '엔트슐디궁' },
      { ko: '화장실이 어디인가요?', local: 'Wo ist die Toilette?', pron: '보 이스트 디 토일레테?' },
      { ko: '탄산 없는 물 주세요', local: 'Stilles Wasser, bitte.', pron: '슈틸레스 바써, 비테' },
      { ko: '계산서 주세요', local: 'Die Rechnung, bitte.', pron: '디 레히눙, 비테' },
      { ko: '카드 결제 되나요?', local: 'Kann ich mit Karte zahlen?', pron: '칸 이히 미트 카르테 찰렌?' },
      { ko: '도와주세요!', local: 'Hilfe, bitte!', pron: '힐페, 비테!' }
    ]
  },
  hu: {
    label: '🇭🇺 헝가리',
    items: [
      { ko: '안녕하세요', local: 'Jó napot (kívánok)', pron: '요 나포트' },
      { ko: '감사합니다', local: 'Köszönöm (szépen)', pron: '쾨쇠뇜 (세펜)' },
      { ko: '죄송합니다 / 실례합니다', local: 'Elnézést', pron: '엘네제슈트' },
      { ko: '화장실이 어디인가요?', local: 'Hol van a mosdó?', pron: '홀 반 어 모슈도?' },
      { ko: '탄산 없는 물 주세요', local: 'Mentes vizet kérek.', pron: '멘테쉬 비제트 케렉' },
      { ko: '계산서 주세요', local: 'A számlát kérem.', pron: '어 삼라트 케렘' },
      { ko: '카드 결제 되나요?', local: 'Fizethetek kártyával?', pron: '피제트헤텍 카르탸발?' },
      { ko: '도와주세요!', local: 'Segítség!', pron: '셰기체그!' }
    ]
  },
  cz: {
    label: '🇨🇿🇸🇰 체코·슬로바키아',
    items: [
      { ko: '안녕하세요', local: 'Dobrý den', pron: '도브리 덴' },
      { ko: '감사합니다', local: 'Děkuji / Ďakujem', pron: '제쿠이 (체) / 자쿠옘 (슬)' },
      { ko: '죄송합니다 / 실례합니다', local: 'Promiňte', pron: '프로민테' },
      { ko: '화장실이 어디인가요?', local: 'Kde je toaleta?', pron: '그데 예 토알레타?' },
      { ko: '탄산 없는 물 주세요', local: 'Neperlivou vodu, prosím.', pron: '네페를리보우 보두, 프로심' },
      { ko: '계산서 주세요', local: 'Účet, prosím.', pron: '우체트, 프로심' },
      { ko: '카드 결제 되나요?', local: 'Mohu platit kartou?', pron: '모후 플라티트 카르토우?' },
      { ko: '도와주세요!', local: 'Pomoc!', pron: '포모츠!' }
    ]
  }
};

// Currency Metadata & Offline Reference Rates (KRW per 1 unit)
const CURRENCIES = {
  EUR: { code: 'EUR', symbol: '€', name: '유로', countries: '독일·오스트리아·슬로바키아', defaultRate: 1520, presets: [5, 10, 20, 50, 100] },
  HUF: { code: 'HUF', symbol: 'Ft', name: '헝가리 포린트', countries: '헝가리 (부다페스트)', defaultRate: 3.85, presets: [1000, 3000, 5000, 10000, 20000] },
  CZK: { code: 'CZK', symbol: 'Kč', name: '체코 코루나', countries: '체코 (프라하·체스키)', defaultRate: 60.5, presets: [100, 250, 500, 1000, 2000] }
};
