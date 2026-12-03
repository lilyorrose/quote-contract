// 계약서 조항 — 체크한 조항만 제1조부터 자동 번호로 들어갑니다.
import { amountInWords, comma, dateKorean, splitPayment } from '../lib/format'
import { VAT_LABEL } from '../lib/format'

export const CLAUSE_LIST = [
  { id: 'purpose', label: '목적', hint: '계약의 목적을 선언하는 첫 조항', default: true },
  { id: 'scope', label: '계약의 범위', hint: '수행 범위와 포함·불포함', default: true },
  { id: 'amount', label: '계약금액', hint: '총액과 부가세 처리', default: true },
  { id: 'period', label: '계약기간', hint: '착수일과 종료(납품)일', default: true },
  { id: 'payment', label: '대금의 지급', hint: '선금·잔금 시점과 금액', default: true },
  { id: 'deliverables', label: '산출물의 납품', hint: '무엇을 언제 넘기는지', default: true },
  { id: 'duties-b', label: '"을"의 의무', hint: '수행자의 기본 의무', default: true },
  { id: 'duties-a', label: '"갑"의 의무', hint: '자료 제공 기한', default: true },
  { id: 'revision', label: '수정 및 검수', hint: '무상 수정 횟수와 검수 기간', default: false },
  { id: 'warranty', label: '하자보수', hint: '납품 후 무상 보수 기간', default: true },
  { id: 'ip', label: '지식재산권', hint: '결과물의 권리 귀속', default: true },
  { id: 'confidential', label: '비밀유지', hint: '학생·학부모 정보 보호 포함', default: true },
  { id: 'change', label: '계약내용의 변경', hint: '범위 변경 시 처리', default: false },
  { id: 'terminate', label: '계약의 해지', hint: '시정 요구 유예기간', default: true },
  { id: 'damages', label: '손해배상', hint: '배상 한도와 면책', default: false },
  { id: 'force', label: '불가항력', hint: '천재지변·외부 서비스 장애', default: false },
  { id: 'dispute', label: '분쟁의 해결', hint: '관할 법원 지정', default: true },
  { id: 'etc', label: '기타', hint: '해석 기준과 계약서 보관', default: true },
  { id: 'special', label: '특약사항', hint: '고른 특약을 각 호로 넣습니다', default: true },
]

export const DEFAULT_CLAUSES = CLAUSE_LIST.filter((c) => c.default).map((c) => c.id)

/** 조항 본문을 만듭니다. ctx는 App에서 계산해 넘깁니다. */
export function clauseText(id, ctx) {
  const {
    quoteTitle,
    clientName,
    supplierName,
    total,
    vatMode,
    depositRatio,
    startDate,
    endDate,
    warrantyMonths,
    revisionCount,
    court,
    materialDays,
    cureDays,
    includes,
    specialTerms,
  } = ctx
  const client = clientName || '고객'
  const supplier = supplierName || '써니랩'
  const work = quoteTitle || '홈페이지 제작'
  const vatText =
    vatMode === 'included'
      ? '부가세 포함'
      : vatMode === 'excluded'
        ? '부가세 별도'
        : '부가세 면세'
  const pay = splitPayment(total, depositRatio)

  switch (id) {
    case 'purpose':
      return `본 계약은 "${client}"(이하 "갑")이 "${supplier}"(이하 "을")에게 「${work}」 용역을 의뢰하고, "을"이 이를 수행함에 있어 양 당사자의 권리와 의무를 정함을 목적으로 한다.`
    case 'scope': {
      const list = (includes || []).length
        ? ` 그 범위는 견적서의 포함 사항(${(includes || []).slice(0, 3).join(', ')}${includes.length > 3 ? ' 등' : ''})과 같다.`
        : ''
      return `"을"이 수행하는 업무의 범위는 별첨 견적서의 내용과 같다.${list} 견적서에 없는 추가 페이지·기능·콘텐츠 제작은 별도 협의 후 추가 비용이 발생할 수 있다.`
    }
    case 'amount':
      return `본 계약의 총 계약금액은 ${amountInWords(total)} (금 ${comma(total)}원, ${vatText})으로 한다.`
    case 'period': {
      if (!startDate && !endDate) {
        return `용역 수행 기간은 양 당사자가 협의하여 정한 착수일부터 납품일까지로 한다. 단, "갑"의 자료 제공 지연 등 "을"의 귀책이 아닌 사유로 지연되는 경우 그 기간은 협의하여 조정한다.`
      }
      const from = startDate ? dateKorean(startDate) : '협의하여 정한 착수일'
      const to = endDate ? dateKorean(endDate) : '협의하여 정한 납품일'
      return `용역 수행 기간은 ${from}부터 ${to}까지로 한다. 단, "갑"의 자료 제공 지연 등 "을"의 귀책이 아닌 사유로 지연되는 경우 그 기간은 협의하여 조정한다.`
    }
    case 'payment':
      if (pay.ratio >= 100) {
        return `"갑"은 납품 확인 후 7일 이내에 계약금액 전액 ${comma(total)}원을 "을"이 지정한 계좌로 이체한다.`
      }
      if (pay.ratio <= 0) {
        return `"갑"은 본 계약 체결일로부터 7일 이내에 계약금액 전액 ${comma(total)}원("을" 지정 계좌)을 이체한다.`
      }
      return `"갑"은 본 계약 체결일로부터 7일 이내에 선금 ${comma(pay.deposit)}원(총액의 ${pay.ratio}%)을, 납품 확인 후 7일 이내에 잔금 ${comma(pay.balance)}원을 "을"이 지정한 계좌로 각각 이체한다.`
    case 'deliverables':
      return `"을"은 납품일까지 완성된 결과물과 관리 계정·사용 안내를 "갑"에게 전달한다. "갑"은 납품일로부터 7일 이내에 검수 결과를 알리며, 그 기간 안에 이의가 없으면 검수에 통과한 것으로 본다.`
    case 'duties-b':
      return `"을"은 선량한 관리자의 주의로 본 용역을 성실히 수행하고, 진행 상황을 "갑"에게 수시로 알린다. "을"은 제3자의 지식재산권을 침해하지 아니한다.`
    case 'duties-a':
      return `"갑"은 제작에 필요한 자료(로고, 사진, 원고, 교습비·시간표 등)를 착수일로부터 ${materialDays || 7}일 이내에 "을"에게 제공한다. "갑"의 자료 제공 지연으로 생긴 일정 순연은 "을"의 책임으로 보지 아니한다.`
    case 'revision':
      return `"을"은 견적서에 적힌 무상 수정 범위(${revisionCount || '수정 1회'}) 안에서 "갑"의 수정 요청을 반영한다. 그 밖의 디자인 변경·기능 추가는 별도 견적으로 진행한다.`
    case 'warranty':
      return `"을"은 납품일로부터 ${warrantyMonths ?? 3}개월간 "을"의 귀책으로 발생한 오류에 대하여 무상으로 보수한다. "갑"의 요청에 의한 기능 추가 및 디자인 변경은 본 조의 하자보수에 포함되지 아니한다.`
    case 'ip':
      return `"갑"이 잔금을 모두 지급하면 결과물에 대한 사용권과 관리자 권한이 "갑"에게 이전된다. 다만 "을"이 사용한 프레임워크·라이브러리·AI 도구의 권리는 각 권리자에게 있으며, "갑"이 제공한 자료의 권리 문제는 "갑"이 책임진다.`
    case 'confidential':
      return `양 당사자는 본 계약의 이행 과정에서 알게 된 상대방의 영업상·기술상 정보와 학생·학부모의 개인정보를 상대방의 사전 동의 없이 제3자에게 알리거나 본 계약 목적 외로 사용하지 아니한다. 본 조의 의무는 계약이 끝난 뒤에도 3년간 유효하다.`
    case 'change':
      return `업무 범위·일정·대금의 변경은 양 당사자가 카카오톡·문자 등 서면으로 합의하여 정한다. 합의된 변경 사항은 본 계약의 일부로 본다.`
    case 'terminate':
      return `일방이 본 계약을 위반하고 상대방의 서면 시정 요구를 받은 날로부터 ${cureDays || 14}일 이내에 이를 고치지 아니한 경우, 상대방은 본 계약을 해지할 수 있다. 해지 시 "을"은 해지 시점까지 수행한 업무에 상응하는 대금을 청구할 수 있다.`
    case 'damages':
      return `"을"의 귀책으로 "갑"에게 손해가 발생한 경우 "을"은 본 계약금액을 한도로 배상한다. 천재지변, 통신·호스팅 등 외부 서비스의 장애처럼 "을"이 통제할 수 없는 사유로 생긴 손해는 배상하지 아니한다.`
    case 'force':
      return `천재지변, 감염병, 정부 조치, 외부 서비스의 중단 등 당사자가 통제할 수 없는 사유로 의무를 이행하지 못한 경우 그 책임을 지지 아니하며, 사유가 끝난 뒤 일정을 협의하여 다시 정한다.`
    case 'dispute':
      return `본 계약과 관련하여 분쟁이 발생한 경우 양 당사자는 먼저 협의로 해결하고, 협의가 이루어지지 아니한 경우 ${court || '대한민국 법원'}을 제1심 관할 법원으로 한다.`
    case 'etc':
      return `본 계약에 정하지 아니한 사항은 관계 법령과 일반 상관례에 따른다. 본 계약의 성립을 증명하기 위하여 계약서 2부를 작성하고, "갑"과 "을"이 서명·날인한 뒤 각 1부씩 보관한다.`
    case 'special': {
      const list = (specialTerms || []).map((t) => t.contract)
      if (!list.length) return ''
      return `아래 각 호를 본 계약의 특약으로 정하며, 본문과 다른 내용이 있으면 특약이 우선한다.\n${list
        .map((t, i) => `${i + 1}. ${t}`)
        .join('\n')}`
    }
    default:
      return ''
  }
}

export { VAT_LABEL }
