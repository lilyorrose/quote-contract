// 숫자·날짜 계산 도우미

const DIGIT = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구']
const SMALL_UNIT = ['', '십', '백', '천']
const BIG_UNIT = ['', '만', '억', '조']

/** 0 이상 9999 이하를 '사백이십구'처럼 읽습니다. */
function readFour(n) {
  const digits = String(n).padStart(4, '0').split('').map(Number)
  let out = ''
  for (let i = 0; i < 4; i += 1) {
    const value = digits[i]
    if (value === 0) continue
    const unit = SMALL_UNIT[3 - i]
    // '일십'은 '십'으로 줄여 씁니다.
    out += (value === 1 && unit !== '' ? '' : DIGIT[value]) + unit
  }
  return out
}

/** 4290000 -> '사백이십구만' */
export function koreanAmount(value) {
  let n = Math.round(Number(value) || 0)
  if (n === 0) return '영'
  const negative = n < 0
  n = Math.abs(n)
  const parts = []
  let index = 0
  while (n > 0) {
    const chunk = n % 10000
    if (chunk > 0) parts.unshift(readFour(chunk) + BIG_UNIT[index])
    n = Math.floor(n / 10000)
    index += 1
  }
  return (negative ? '마이너스 ' : '') + parts.join('')
}

/** 4290000 -> '일금 사백이십구만원정' */
export function amountInWords(value) {
  return `일금 ${koreanAmount(value)}원정`
}

/** 4290000 -> '4,290,000' */
export function comma(value) {
  return new Intl.NumberFormat('ko-KR').format(Math.round(Number(value) || 0))
}

export function localISO(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** '2026-12-03' -> '2026. 12. 03.' */
export function dateDot(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  if (!y || !m || !d) return iso
  return `${y}. ${m}. ${d}.`
}

/** '2026-12-03' -> '2026년 12월 3일' */
export function dateKorean(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  if (!y || !m || !d) return iso
  return `${y}년 ${Number(m)}월 ${Number(d)}일`
}

export function addDays(iso, days) {
  const base = iso ? new Date(`${iso}T00:00:00`) : new Date()
  base.setDate(base.getDate() + (Number(days) || 0))
  return localISO(base)
}

/** 입력한 품목과 부가세 처리로 금액을 계산합니다. */
export function calcTotals(items, vatMode, discount) {
  const supply = (items || []).reduce(
    (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0),
    0,
  )
  const disc = Math.max(0, Number(discount) || 0)
  const charged = Math.max(0, supply - disc) // 실제로 청구하는 금액(총액 기준)

  let vatAmount = 0
  let total = charged
  let supplyAmount = charged

  if (vatMode === 'exempt') {
    vatAmount = 0
    total = charged
    supplyAmount = charged
  } else if (vatMode === 'included') {
    total = charged
    supplyAmount = Math.round(charged / 1.1)
    vatAmount = total - supplyAmount
  } else {
    // 별도: 입력한 단가를 공급가액으로 보고 부가세를 더합니다.
    supplyAmount = charged
    vatAmount = Math.round(charged * 0.1)
    total = supplyAmount + vatAmount
  }

  return { supply, discount: disc, supplyAmount, vatAmount, total }
}

export function splitPayment(total, depositRatio) {
  const ratio = Math.min(100, Math.max(0, Number(depositRatio) || 0))
  const deposit = Math.round((total * ratio) / 100)
  return { ratio, deposit, balance: total - deposit }
}

export const VAT_LABEL = {
  included: '부가세 포함',
  excluded: '부가세 별도',
  exempt: '면세',
}
