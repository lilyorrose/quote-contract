import { DEFAULT_CLAUSES } from './data/clauses'
import { PRESET_MAP } from './data/presets'
import { localISO } from './lib/format'

export const STORAGE_KEY = 'sunnylab_quote_contract_v1'

let counter = 0
export function newId(prefix = 'it') {
  counter += 1
  return `${prefix}-${Date.now().toString(36)}-${counter}`
}

function presetItems(preset) {
  return preset.items.map((item) => ({ ...item, id: newId() }))
}

export function makeDefaultState() {
  const today = localISO()
  const compact = today.replaceAll('-', '')
  const preset = PRESET_MAP.basic

  return {
    supplier: {
      name: '써니랩',
      owner: '',
      bizNo: '',
      bizType: '홈페이지 제작 · AI 업무 자동화',
      address: '',
      phone: '',
      email: '',
      manager: '',
      seal: '',
    },
    client: { name: '', owner: '', phone: '', email: '', address: '', bizNo: '' },
    presetId: preset.id,
    items: presetItems(preset),
    includes: [...preset.includes],
    specialTerms: [...preset.specialTerms],
    vat: 'included',
    depositRatio: preset.depositRatio,
    discount: 0,
    revisionCount: preset.revisions,
    materialDays: 7,
    cureDays: 14,
    quote: {
      no: `SL-${compact}-01`,
      date: today,
      validDays: 14,
      title: preset.quoteTitle,
      workStart: '',
      workEnd: '',
      delivery: '',
      bank: '',
      warranty: preset.warrantyMonths,
      note: '',
    },
    contract: {
      title: preset.contractTitle,
      no: `SLC-${compact}-01`,
      date: today,
      start: '',
      end: '',
      court: '대구지방법원 포항지원',
      clauseIds: [...DEFAULT_CLAUSES],
    },
  }
}

/** 저장본을 기본값 위에 덮어 안전하게 불러옵니다. */
export function loadState() {
  const base = makeDefaultState()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return base
    const saved = JSON.parse(raw)
    if (!saved || typeof saved !== 'object') return base

    const merged = {
      ...base,
      ...saved,
      supplier: { ...base.supplier, ...(saved.supplier || {}) },
      client: { ...base.client, ...(saved.client || {}) },
      quote: { ...base.quote, ...(saved.quote || {}) },
      contract: { ...base.contract, ...(saved.contract || {}) },
      items:
        Array.isArray(saved.items) && saved.items.length
          ? saved.items.map((item) => ({ ...item, id: item.id || newId() }))
          : base.items,
      includes: Array.isArray(saved.includes) ? saved.includes : base.includes,
      specialTerms: Array.isArray(saved.specialTerms) ? saved.specialTerms : base.specialTerms,
      contract_clauseIds: undefined,
    }
    if (Array.isArray(saved.contract?.clauseIds)) {
      merged.contract.clauseIds = saved.contract.clauseIds
    }
    delete merged.contract_clauseIds
    return merged
  } catch {
    return base
  }
}
