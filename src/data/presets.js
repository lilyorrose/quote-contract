// 써니랩 원클릭 프리셋 · 추가 옵션 · 특약사항
// 실제 판매 상품(sunnylab-site)의 구성과 가격을 그대로 옮겼습니다.

export const PRESETS = [
  {
    id: 'academy-ai',
    label: '교습소 AI 자동화',
    badge: '1차 포트폴리오 특가',
    price: 150000,
    tagline: '클로드·갤럭시 연동부터 1:1 교육까지, 원장님 손을 덜어 드리는 첫 패키지',
    days: '협의',
    contractTitle: 'AI 업무 자동화 구축 및 교육 용역 계약서',
    quoteTitle: '교습소 AI 업무 자동화 구축 · 1:1 교육',
    items: [
      {
        name: '교습소 AI 자동화 패키지 (1차 포트폴리오 특가)',
        desc: '클로드·갤럭시 연동 세팅 / 학생 피드백·기록 자동화 / 사진 정리 자동화 / 블로그·플레이스 세팅 / 1:1 교육 2회 포함',
        qty: 1,
        unit: '식',
        price: 150000,
      },
    ],
    includes: [
      '클로드·갤럭시(휴대폰) 연동 세팅 — 원장님 계정으로 직접 쓰는 환경',
      '학생 피드백·수업 기록 자동 정리 템플릿',
      '수업 사진 정리 자동화 (촬영 → 정리 → 전달)',
      '네이버 블로그·플레이스 세팅 (학원 소개·오시는 길·수업 안내)',
      '원장님 1:1 교육 2회 (각 60분, 온라인 또는 방문)',
    ],
    specialTerms: ['edu2', 'fix14', 'portfolio', 'deposit-start', 'domain'],
    warrantyMonths: 1,
    revisions: '교육 2회 범위 내',
    depositRatio: 50,
  },
  {
    id: 'basic',
    label: '써니랩 베이직',
    badge: '모바일 홈페이지',
    price: 290000,
    tagline: '상담 문의를 놓치지 않는 1페이지 홈페이지',
    days: '3영업일',
    contractTitle: '홈페이지 제작 용역 계약서',
    quoteTitle: '학원 모바일 홈페이지 제작 (베이직)',
    items: [
      {
        name: '써니랩 베이직 모바일 홈페이지',
        desc: '1페이지 반응형(모바일 우선) / 상담 신청 폼 + 원장님 문자·카톡 알림 / 학원 소개·과목·시간표·교습비 / 네이버 지도 삽입',
        qty: 1,
        unit: '식',
        price: 290000,
      },
    ],
    includes: [
      '1페이지 반응형 홈페이지 (모바일 우선)',
      '상담 신청 폼 + 원장님 휴대폰 문자·카카오톡 알림',
      '학원 소개 · 과목 · 시간표 · 교습비 섹션',
      '네이버 지도 삽입 (오시는 길)',
      '제작 기간 3영업일 · 수정 1회',
    ],
    specialTerms: ['fix14', 'portfolio', 'deposit-start', 'domain'],
    warrantyMonths: 3,
    revisions: '수정 1회',
    depositRatio: 50,
  },
  {
    id: 'standard',
    label: '써니랩 스탠다드',
    badge: '가장 많이 선택',
    price: 490000,
    tagline: '학원 안내부터 FAQ까지 갖춘 5페이지 홈페이지',
    days: '7영업일',
    contractTitle: '홈페이지 제작 용역 계약서',
    quoteTitle: '학원 홈페이지 제작 (스탠다드 · 5페이지)',
    items: [
      {
        name: '써니랩 스탠다드 학원 홈페이지',
        desc: '5페이지 반응형 / 상담 신청 폼 + 원장님 알림 / 강사진·수업 과정·FAQ / 네이버 블로그·인스타그램 연결',
        qty: 1,
        unit: '식',
        price: 490000,
      },
    ],
    includes: [
      '5페이지 반응형 홈페이지 (학원 안내 · 수업 과정 · 강사진 · 상담·오시는 길 · FAQ)',
      '상담 신청 폼 + 원장님 휴대폰 알림',
      '네이버 블로그 · 인스타그램 연결',
      '제작 기간 7영업일 · 수정 2회',
    ],
    specialTerms: ['fix14', 'portfolio', 'deposit-start', 'domain', 'sns-link'],
    warrantyMonths: 3,
    revisions: '수정 2회',
    depositRatio: 50,
  },
  {
    id: 'premium',
    label: '써니랩 프리미엄',
    badge: 'AI 상담 챗봇 포함',
    price: 790000,
    tagline: '학부모 질문에 답하는 AI 상담 챗봇까지',
    days: '10영업일',
    contractTitle: '홈페이지 제작 및 운영 지원 용역 계약서',
    quoteTitle: '학원 홈페이지 제작 (프리미엄 · AI 챗봇)',
    items: [
      {
        name: '써니랩 프리미엄 패키지',
        desc: '스탠다드 전체 구성 / 학부모 FAQ 기반 AI 상담 챗봇 / 네이버 플레이스·서치어드바이저 등록 지원 / 오픈 후 1개월 운영 지원',
        qty: 1,
        unit: '식',
        price: 790000,
      },
    ],
    includes: [
      '스탠다드 전체 구성 (5페이지 · 상담 폼 · 블로그·인스타 연결)',
      '학부모 FAQ를 학습한 AI 상담 챗봇',
      '네이버 플레이스 · 서치어드바이저 등록 지원',
      '오픈 후 1개월 운영 지원 · 기간 내 수정 무제한',
      '제작 기간 10영업일',
    ],
    specialTerms: ['fix14', 'portfolio', 'deposit-start', 'domain', 'monthly-after', 'sns-link'],
    warrantyMonths: 3,
    revisions: '오픈 후 1개월 내 무제한',
    depositRatio: 50,
  },
]

export const PRESET_MAP = Object.fromEntries(PRESETS.map((p) => [p.id, p]))

// 추가 옵션 — 단가는 기본값입니다. 화면에서 고치면 그대로 저장됩니다.
export const ADDONS = [
  {
    id: 'detail-page',
    label: '상세·이벤트 페이지',
    item: { name: '상세 · 이벤트 페이지 제작', desc: '한 페이지 기획·디자인·퍼블리싱', qty: 1, unit: '페이지', price: 100000 },
  },
  {
    id: 'place',
    label: '네이버 플레이스 세팅',
    item: { name: '네이버 플레이스 세팅', desc: '업체 정보·사진·메뉴·예약 링크 정리', qty: 1, unit: '식', price: 80000 },
  },
  {
    id: 'blog-post',
    label: '블로그 글 1편',
    item: { name: '블로그 홍보 글 작성', desc: '키워드 선정 · 글쓰기 · 사진 배치 · 발행 대행', qty: 1, unit: '편', price: 50000 },
  },
  {
    id: 'clip',
    label: '숏폼 영상 1편',
    item: { name: '숏폼 영상 제작 (클립 · 릴스)', desc: '촬영본 편집 · 자막 · 커버 이미지', qty: 1, unit: '편', price: 120000 },
  },
  {
    id: 'care',
    label: '월 유지보수 (1개월)',
    item: { name: '홈페이지 유지보수', desc: '월 1회 내용 수정 · 백업 · 오류 대응', qty: 1, unit: '월', price: 30000 },
  },
]

export const ADDON_MAP = Object.fromEntries(ADDONS.map((a) => [a.id, a]))

export const SPECIAL_TERMS = [
  {
    id: 'edu2',
    label: '2회차 교육 완료 기준',
    quote:
      'AI 자동화 교육은 1:1로 2회 진행하며, 2회차 교육까지 마치면 납품이 완료된 것으로 봅니다. (1회 60분 기준)',
    contract:
      '"을"은 1:1 교육을 2회 진행하고, 2회차 교육 완료 시점에 본 용역의 납품이 완료된 것으로 본다.',
  },
  {
    id: 'fix14',
    label: '무상 수정 14일',
    quote:
      '납품 후 14일 안에 발견된 오탈자·오류·오작동은 무상으로 수정합니다. 새로운 디자인 변경이나 기능 추가는 별도 견적입니다.',
    contract:
      '"을"은 납품일로부터 14일 이내에 발견된 오탈자·오류를 무상으로 수정한다. 디자인 전면 변경이나 기능 추가는 별도 견적으로 진행한다.',
  },
  {
    id: 'portfolio',
    label: '초상권·포트폴리오 활용 동의',
    quote:
      '완성된 화면과 작업 과정을 써니랩 포트폴리오·블로그·SNS에 소개할 수 있습니다. 학생 얼굴과 학원 상호 노출은 미리 협의해 정합니다.',
    contract:
      '"갑"은 완성된 홈페이지 화면과 작업 과정을 "을"의 포트폴리오·블로그·SNS에 소개하는 데 동의한다. 다만 학생의 얼굴과 학원 상호를 그대로 노출하는 경우 사전에 협의한다.',
  },
  {
    id: 'deposit-start',
    label: '선금 입금 후 착수',
    quote:
      '선금 입금과 자료 전달이 끝난 다음 영업일부터 제작을 시작합니다. 자료가 늦어지면 일정도 그만큼 뒤로 밀립니다.',
    contract:
      '"을"의 작업은 "갑"의 선금 입금과 제작 자료 전달이 완료된 다음 영업일부터 시작한다. 자료 제공이 늦어진 기간만큼 일정은 순연된다.',
  },
  {
    id: 'domain',
    label: '도메인·호스팅 비용 별도',
    quote:
      '도메인·호스팅·문자 발송 등 외부 서비스 이용료는 고객님 명의로 가입하며 이 견적에 포함되지 않습니다. (연 2만~5만 원대)',
    contract:
      '도메인·호스팅·문자 발송 등 외부 서비스 이용료는 "갑" 명의로 가입하며 본 계약금액에 포함되지 않는다.',
  },
  {
    id: 'copyright',
    label: '잔금 완납 후 소유권 이전',
    quote:
      '홈페이지 소유권과 관리자 권한은 잔금이 모두 입금된 뒤 고객님께 넘깁니다.',
    contract:
      '홈페이지에 대한 사용권과 관리자 권한은 "갑"이 잔금을 모두 지급한 시점에 "갑"에게 이전된다.',
  },
  {
    id: 'sns-link',
    label: '블로그·인스타 연계 무상 1회',
    quote:
      '홈페이지에 네이버 블로그와 인스타그램을 연결하고, 첫 소식 글 1건을 함께 올려 드립니다.',
    contract:
      '"을"은 홈페이지에 "갑"의 네이버 블로그와 인스타그램을 연결하고, 개설 안내 글 1건을 무상으로 함께 게시한다.',
  },
  {
    id: 'monthly-after',
    label: '이후 유지보수 월 정액 안내',
    quote:
      '무상 운영 기간이 끝난 뒤에는 월 3만 원(부가세 포함)으로 내용 수정과 오류 대응을 도와드립니다. 원하실 때만 시작합니다.',
    contract:
      '무상 운영 기간 종료 후 유지보수는 월 30,000원(부가세 포함)의 별도 계약으로 하며, "갑"이 원할 때만 체결한다.',
  },
]

export const SPECIAL_TERM_MAP = Object.fromEntries(SPECIAL_TERMS.map((t) => [t.id, t]))
