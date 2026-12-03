const dutiesData = [
  {
    id: 'digital-gov',
    category: 'digital',
    categoryLabel: '디지털정부·혁신',
    title: '디지털플랫폼정부 및 정부24 운영',
    summary: '국민이 한곳에서 모든 공공서비스를 쉽고 빠르게 이용할 수 있도록 디지털 행정 환경을 구축합니다.',
    points: [
      '정부24를 통한 민원서류 온라인 발급 및 혜택 맞춤 안내',
      '모바일 신분증(운전면허증·주민등록증) 도입 및 확산',
      '기관 간 데이터 연계를 통한 구비서류 제로화 추진'
    ],
    benefit: '관공서 방문 없이 스마트폰과 PC로 24시간 편리하게 민원을 처리할 수 있습니다.'
  },
  {
    id: 'public-data',
    category: 'digital',
    categoryLabel: '디지털정부·혁신',
    title: '공공데이터 개방 및 데이터 기반 행정',
    summary: '공공기관이 보유한 데이터를 국민과 기업에 개방하여 새로운 가치 창출과 과학적 행정을 지원합니다.',
    points: [
      '공공데이터포털을 통한 파일·오픈API 무료 개방',
      '민간 앱·서비스 개발을 위한 고수요 데이터 발굴',
      '데이터 분석 기반의 정책 수립 및 행정 효율화'
    ],
    benefit: '교통, 날씨, 복지 등 다양한 민간 생활앱이 공공데이터를 활용해 국민 편의를 높입니다.'
  },
  {
    id: 'disaster-mgmt',
    category: 'safety',
    categoryLabel: '재난·안전',
    title: '국가 재난관리 총괄 (예방·대응·복구)',
    summary: '태풍·호우·지진 등 자연재난과 화재·붕괴 등 사회재난으로부터 국민의 생명과 재산을 보호합니다.',
    points: [
      '중앙재난안전대책본부(중대본) 운영 및 관계부처·지자체 총괄 조정',
      '긴급재난문자 발송 및 대피소·위험지역 정보 실시간 제공',
      '피해 지역 특별재난지역 선포 및 신속한 복구 지원'
    ],
    benefit: '재난 발생 전후 신속한 경보와 체계적인 복구 지원으로 국민 피해를 최소화합니다.'
  },
  {
    id: 'civil-defense',
    category: 'safety',
    categoryLabel: '재난·안전',
    title: '민방위·비상대비 및 안전문화 확산',
    summary: '국가 비상사태에 대비한 민방위 체계를 운영하고, 안전신문고 등을 통해 생활 속 위험요소를 개선합니다.',
    points: [
      '민방위 대원 교육·훈련 및 대피시설·경보망 관리',
      '안전신문고 앱·웹을 통한 생활안전 위험요소 신고 처리',
      '어린이·고령자 등 안전취약계층 맞춤형 안전교육 지원'
    ],
    benefit: '국민 누구나 일상에서 위험을 신고하고, 위기 시 대피할 수 있는 안전망을 제공합니다.'
  },
  {
    id: 'local-autonomy',
    category: 'local',
    categoryLabel: '지방자치·재정',
    title: '지방자치단체 지원 및 지역균형발전',
    summary: '지방자치단체의 자율적 행정 역량을 강화하고, 인구감소지역 등 지역 간 균형발전을 지원합니다.',
    points: [
      '지방소멸대응기금 배분 및 지역 맞춤형 발전사업 지원',
      '중앙-지방 협력회의 운영을 통한 자치분권 과제 추진',
      '마을기업·지역공동체 활성화 및 주민참여예산제 지원'
    ],
    benefit: '지역 특성에 맞는 일자리와 생활 인프라가 확충되어 어디서나 살기 좋은 환경을 만듭니다.'
  },
  {
    id: 'local-finance',
    category: 'local',
    categoryLabel: '지방자치·재정',
    title: '지방재정·지방세제 및 고향사랑기부제',
    summary: '건전한 지방재정 운용을 지원하고, 고향사랑기부제를 통해 지역경제 활성화를 도모합니다.',
    points: [
      '지방교부세 산정·교부 및 지방재정 신속집행 관리',
      '지방세 제도 개선 및 위택스(WeTax) 납세 편의 제공',
      '고향사랑e음을 통한 기부 접수, 세액공제 및 답례품 제공'
    ],
    benefit: '국민은 세액공제와 답례품 혜택을 받고, 지자체는 주민 복리 증진 재원을 확보합니다.'
  },
  {
    id: 'gov-org',
    category: 'admin',
    categoryLabel: '조직·민원·기록',
    title: '정부조직·인력 관리 및 정부청사 운영',
    summary: '국정과제를 효율적으로 수행할 수 있도록 정부 부처의 조직과 정원을 설계·관리합니다.',
    points: [
      '행정기관 조직·정원 진단 및 기능 재배치',
      '세종·서울·과천·대전 등 정부청사 시설 및 보안 관리',
      '공공부문 업무공간 혁신 및 협업 환경 조성'
    ],
    benefit: '불필요한 행정 낭비를 줄이고 국민 요구에 기민하게 대응하는 유능한 정부를 구현합니다.'
  },
  {
    id: 'resident-reg',
    category: 'admin',
    categoryLabel: '조직·민원·기록',
    title: '주민등록·인감 및 민원제도 개선',
    summary: '국민 신분 공증의 기초가 되는 주민등록·인감 제도와 민원 서비스 표준을 관리합니다.',
    points: [
      '주민등록증 발급·전입신고 등 주민등록 제도 운영',
      '인감증명 및 본인서명사실확인서 제도 관리',
      '국민신문고·민원처리법 기반 민원 서비스 품질 향상'
    ],
    benefit: '전입신고, 신분증 발급 등 일상 필수 행정 절차가 더욱 간편하고 정확해집니다.'
  },
  {
    id: 'archives',
    category: 'admin',
    categoryLabel: '조직·민원·기록',
    title: '국가기록 관리 및 대통령기록물 보존',
    summary: '국정의 투명성과 역사적 책임성을 높이기 위해 국가 중요 기록물을 체계적으로 수집·보존합니다.',
    points: [
      '국가기록원 및 대통령기록관 운영을 통한 기록물 영구 보존',
      '공공기관 기록물 관리 표준화 및 전자기록물 이관',
      '국민 대상 기록정보 공개 및 전시·교육 프로그램 운영'
    ],
    benefit: '중요한 국가 역사와 행정 기록이 안전하게 보존되어 국민 누구나 열람·활용할 수 있습니다.'
  }
];

const safetyGuides = {
  typhoon: {
    title: '태풍 · 집중호우 시 국민행동요령',
    steps: [
      '기상특보와 긴급재난문자를 수시로 확인하고, 위험지역(하천변, 지하차도, 산사태 우려지역) 접근을 피하세요.',
      '외출을 자제하고, 창문·출입문을 단단히 잠근 뒤 강풍에 날아갈 수 있는 외부 물건은 미리 고정하세요.',
      '침수가 시작되면 즉시 높은 곳으로 대피하고, 감전 위험이 있는 전기설비나 전신주 근처에는 가지 마세요.'
    ]
  },
  earthquake: {
    title: '지진 발생 시 국민행동요령',
    steps: [
      '진동이 느껴지면 튼튼한 탁자 아래로 들어가 머리와 목을 보호하세요.',
      '흔들림이 멈춘 후에는 전기와 가스를 차단하고, 엘리베이터 대신 계단을 이용해 넓은 공터로 대피하세요.',
      '낙하물(유리창, 간판, 담장)에 주의하며, 공식 재난 안내 방송에 따라 행동하세요.'
    ]
  },
  fire: {
    title: '화재 발생 시 국민행동요령',
    steps: [
      '불을 발견하면 큰 소리로 주변에 알리고 119에 즉시 신고하세요.',
      '젖은 수건 등으로 코와 입을 막고, 자세를 낮춰 유도등을 따라 비상구로 대피하세요.',
      '방화문은 닫고 대피하며, 엘리베이터는 정전·연기 유입 위험이 있으므로 절대 이용하지 마세요.'
    ]
  },
  heat: {
    title: '폭염 · 한파 시 국민행동요령',
    steps: [
      '폭염 시에는 가장 더운 시간대(12~17시) 야외활동을 자제하고 물을 자주 마시며 무더위쉼터를 이용하세요.',
      '한파 시에는 외출 시 방한용품을 착용하고, 수도계량기·배관 동파 예방 조치를 미리 해두세요.',
      '독거어르신 등 주변 취약계층의 안부를 확인하고, 응급환자 발생 시 즉시 119에 연락하세요.'
    ]
  }
};

const faqData = [
  {
    q: '행정안전부에서는 어떤 민원서류를 온라인으로 발급받을 수 있나요?',
    a: '정부24 누리집 및 앱을 통해 주민등록등·초본, 가족관계증명서, 토지대장, 지방세 납세증명서 등 대부분의 주요 민원서류를 온라인으로 발급받으실 수 있습니다.'
  },
  {
    q: '생활 속 안전 위험요소를 발견했을 때 어디로 신고하나요?',
    a: '행정안전부가 운영하는 「안전신문고」 앱 또는 누리집을 통해 사진·영상을 첨부해 신고하시면 해당 지자체나 관계기관으로 자동 이관되어 처리 결과를 안내받으실 수 있습니다.'
  },
  {
    q: '고향사랑기부제는 어떻게 참여할 수 있나요?',
    a: '「고향사랑e음」 누리집이나 농협 창구를 통해 본인의 주민등록상 주소지를 제외한 지자체에 기부할 수 있으며, 세액공제 혜택과 지역 답례품을 받으실 수 있습니다.'
  },
  {
    q: '행정안전부 관련 문의나 민원 상담은 어디로 하면 되나요?',
    a: '정부민원안내콜센터(국번 없이 110) 또는 국민신문고를 통해 365일 상담 및 민원 접수가 가능합니다.'
  }
];

let currentCategory = 'all';
let currentKeyword = '';

const dutiesGrid = document.getElementById('dutiesGrid');
const emptyState = document.getElementById('emptyState');
const dutySearch = document.getElementById('dutySearch');
const tabButtons = document.querySelectorAll('.tab-btn');
const filterJumps = document.querySelectorAll('.filter-jump');

function renderDuties() {
  const keyword = currentKeyword.trim().toLowerCase();
  const filtered = dutiesData.filter((item) => {
    const matchCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchKeyword =
      !keyword ||
      item.title.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.points.some((p) => p.toLowerCase().includes(keyword));
    return matchCategory && matchKeyword;
  });

  dutiesGrid.innerHTML = '';
  emptyState.hidden = filtered.length > 0;

  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'duty-card';
    card.innerHTML = `
      <span class="duty-badge">${item.categoryLabel}</span>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <button class="duty-detail-btn" data-id="${item.id}">자세히 보기</button>
    `;
    dutiesGrid.appendChild(card);
  });
}

function setCategory(category) {
  currentCategory = category;
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
  renderDuties();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => setCategory(btn.dataset.category));
});

filterJumps.forEach((btn) => {
  btn.addEventListener('click', () => {
    setCategory(btn.dataset.category);
    document.getElementById('duties').scrollIntoView({ behavior: 'smooth' });
  });
});

dutySearch.addEventListener('input', (e) => {
  currentKeyword = e.target.value;
  renderDuties();
});

// 모달
const modal = document.getElementById('dutyModal');
const modalClose = document.getElementById('modalClose');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalPoints = document.getElementById('modalPoints');
const modalBenefit = document.getElementById('modalBenefit');

dutiesGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.duty-detail-btn');
  if (!btn) return;
  const item = dutiesData.find((d) => d.id === btn.dataset.id);
  if (!item) return;

  modalBadge.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalPoints.innerHTML = item.points.map((p) => `<li>${p}</li>`).join('');
  modalBenefit.textContent = item.benefit;
  modal.hidden = false;
});

modalClose.addEventListener('click', () => {
  modal.hidden = true;
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.hidden = true;
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
});

// 재난 안전 요령 탭
const safetyTabs = document.querySelectorAll('.safety-tab');
const safetyContent = document.getElementById('safetyContent');

function renderSafety(type) {
  const guide = safetyGuides[type];
  if (!guide) return;
  safetyContent.innerHTML = `
    <h3>${guide.title}</h3>
    <ul class="safety-steps">
      ${guide.steps.map((s) => `<li>${s}</li>`).join('')}
    </ul>
  `;
}

safetyTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    safetyTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    renderSafety(tab.dataset.disaster);
  });
});

// FAQ 아코디언
const faqList = document.getElementById('faqList');
faqData.forEach((item, idx) => {
  const el = document.createElement('div');
  el.className = 'faq-item';
  el.innerHTML = `
    <button class="faq-question" aria-expanded="${idx === 0}">
      <span>Q. ${item.q}</span>
      <span>${idx === 0 ? '−' : '+'}</span>
    </button>
    <div class="faq-answer" ${idx === 0 ? '' : 'hidden'}>${item.a}</div>
  `;
  const btn = el.querySelector('.faq-question');
  const ans = el.querySelector('.faq-answer');
  const icon = btn.querySelector('span:last-child');
  btn.addEventListener('click', () => {
    const isOpen = !ans.hidden;
    ans.hidden = isOpen;
    btn.setAttribute('aria-expanded', String(!isOpen));
    icon.textContent = isOpen ? '+' : '−';
  });
  faqList.appendChild(el);
});

// 모바일 메뉴
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileNav.hidden;
  mobileNav.hidden = !isHidden;
  mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
});
mobileNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// 초기 렌더링
renderDuties();
renderSafety('typhoon');
