import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FormPanel } from './FormPanel'
import { ContractDoc, QuoteDoc } from './docs'
import { ADDON_MAP, PRESET_MAP, SPECIAL_TERM_MAP } from './data/presets'
import { STORAGE_KEY, loadState, makeDefaultState, newId } from './state'
import { calcTotals, comma, localISO, splitPayment } from './lib/format'
import { VAT_LABEL } from './lib/format'
import { Button } from './ui'

const SHEET_W = 794 // 210mm @ 96dpi
const SHEET_H = 1123 // 297mm @ 96dpi
const GAP = 22

const TABS = [
  { id: 'quote', label: '견적서' },
  { id: 'contract', label: '계약서' },
  { id: 'both', label: '통합본' },
]

function useFitScale(ref) {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const width = el.clientWidth - 36
      setScale(Math.min(1, Math.max(0.2, width / SHEET_W)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return scale
}

export default function App() {
  const [state, setState] = useState(() => loadState())
  const [tab, setTab] = useState('quote')
  const [zoom, setZoom] = useState('fit')
  const [savedAt, setSavedAt] = useState(null)
  const [saveError, setSaveError] = useState(false)
  const [toast, setToast] = useState('')
  const scrollRef = useRef(null)
  const fitScale = useFitScale(scrollRef)
  const scale = zoom === 'actual' ? Math.max(fitScale, 1) : fitScale

  const set = useCallback((patch) => {
    setState((prev) => ({ ...prev, ...patch }))
  }, [])

  // 기기(브라우저)에만 저장 — 서버로 보내지 않습니다.
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        setSavedAt(new Date())
        setSaveError(false)
      } catch {
        setSaveError(true)
      }
    }, 400)
    return () => clearTimeout(timer)
  }, [state])

  useEffect(() => {
    const name = (state.client.name || '고객사').replace(/[/\\:*?"<>|]/g, '').trim()
    const no = state.quote.no || localISO()
    const prefix = tab === 'quote' ? '견적서' : tab === 'contract' ? '계약서' : '견적서·계약서'
    document.title = `${prefix}_${name}_${no}`
  }, [tab, state.client.name, state.quote.no])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(''), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const totals = useMemo(
    () => calcTotals(state.items, state.vat, state.discount),
    [state.items, state.vat, state.discount],
  )
  const pay = useMemo(() => splitPayment(totals.total, state.depositRatio), [totals.total, state.depositRatio])
  const terms = useMemo(
    () => state.specialTerms.map((id) => SPECIAL_TERM_MAP[id]).filter(Boolean),
    [state.specialTerms],
  )

  const applyPreset = (id) => {
    const preset = PRESET_MAP[id]
    if (!preset) return
    setState((prev) => ({
      ...prev,
      presetId: preset.id,
      items: preset.items.map((item) => ({ ...item, id: newId() })),
      includes: [...preset.includes],
      specialTerms: [...preset.specialTerms],
      depositRatio: preset.depositRatio,
      revisionCount: preset.revisions,
      quote: { ...prev.quote, title: preset.quoteTitle, warranty: preset.warrantyMonths },
      contract: { ...prev.contract, title: preset.contractTitle },
    }))
    setToast(`${preset.label} 프리셋을 채웠어요`)
  }

  const updateItem = (id, patch) =>
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))

  const addItem = () =>
    setState((prev) => ({
      ...prev,
      items: [...prev.items, { id: newId(), name: '', desc: '', qty: 1, unit: '식', price: 0 }],
    }))

  const removeItem = (id) =>
    setState((prev) => ({ ...prev, items: prev.items.filter((item) => item.id !== id) }))

  const toggleAddon = (id) => {
    const addon = ADDON_MAP[id]
    if (!addon) return
    setState((prev) => {
      const exists = prev.items.find((item) => item.name === addon.item.name)
      if (exists) {
        return { ...prev, items: prev.items.filter((item) => item.id !== exists.id) }
      }
      return { ...prev, items: [...prev.items, { ...addon.item, id: newId() }] }
    })
  }

  const toggleTerm = (id) =>
    setState((prev) => ({
      ...prev,
      specialTerms: prev.specialTerms.includes(id)
        ? prev.specialTerms.filter((t) => t !== id)
        : [...prev.specialTerms, id],
    }))

  const toggleClause = (id) =>
    setState((prev) => ({
      ...prev,
      contract: {
        ...prev.contract,
        clauseIds: prev.contract.clauseIds.includes(id)
          ? prev.contract.clauseIds.filter((c) => c !== id)
          : [...prev.contract.clauseIds, id],
      },
    }))

  const loadSeal = (file) => {
    if (!file.type.startsWith('image/')) {
      setToast('이미지 파일만 올릴 수 있어요')
      return
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setToast('1.5MB보다 작은 이미지를 올려 주세요')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setState((prev) => ({ ...prev, supplier: { ...prev.supplier, seal: String(reader.result) } }))
      setToast('직인을 등록했어요')
    }
    reader.readAsDataURL(file)
  }

  const resetAll = () => {
    if (!window.confirm('입력한 내용을 모두 지우고 처음 상태로 돌아갈까요?')) return
    const fresh = makeDefaultState()
    setState(fresh)
    setToast('처음 상태로 되돌렸어요')
  }

  const copySummary = async () => {
    const client = state.client.name || '고객사'
    const lines = [
      `[써니랩] 견적서`,
      `고객 : ${client}`,
      state.quote.title ? `건명 : ${state.quote.title}` : '',
      `금액 : ${comma(totals.total)}원 (${VAT_LABEL[state.vat]})`,
      pay.ratio >= 100
        ? `결제 : 납품 후 일시불`
        : pay.ratio <= 0
          ? `결제 : 착수 전 전액 입금`
          : `결제 : 선금 ${comma(pay.deposit)}원 / 잔금 ${comma(pay.balance)}원`,
      state.quote.workStart && state.quote.workEnd
        ? `일정 : ${state.quote.workStart} ~ ${state.quote.workEnd}`
        : '',
      state.supplier.phone ? `문의 : ${state.supplier.phone}` : '',
      `※ 견적서 원본은 PDF로 보내 드릴게요.`,
    ].filter(Boolean)
    const text = lines.join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setToast('문자용 요약을 복사했어요')
    } catch {
      const area = document.createElement('textarea')
      area.value = text
      document.body.appendChild(area)
      area.select()
      try {
        document.execCommand('copy')
        setToast('문자용 요약을 복사했어요')
      } catch {
        setToast('복사하지 못했어요. 미리보기에서 직접 선택해 주세요')
      }
      document.body.removeChild(area)
    }
  }

  const sheets = tab === 'quote' ? ['quote'] : tab === 'contract' ? ['contract'] : ['quote', 'contract']
  const holderHeight = sheets.length * SHEET_H * scale + (sheets.length - 1) * GAP * scale

  return (
    <div className="min-h-dvh bg-paper">
      <header className="no-print sticky top-0 z-30 border-b border-[#e5e8eb] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 lg:px-6">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-toss text-[15px] font-bold text-white">
            써
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[15px] font-bold tracking-tight text-ink">
              써니랩 견적서 · 계약서
              <span className="rounded-md bg-[#eef4ff] px-1.5 py-0.5 text-[10px] font-semibold text-toss-dark">
                포항
              </span>
            </div>
            <div className="truncate text-[11.5px] text-faint">
              학원·교습소 홈페이지 · AI 자동화 견적을 3분 만에
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-[11.5px] text-faint sm:block">
              {saveError ? '저장 실패 — 저장 공간을 확인해 주세요' : savedAt ? '이 브라우저에 자동 저장됨' : '불러오는 중'}
            </span>
            <Button variant="quiet" onClick={resetAll} className="!px-2.5 !text-[12px]">
              초기화
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1440px] items-start gap-5 px-4 pb-24 pt-5 lg:h-[calc(100dvh-65px)] lg:grid-cols-[minmax(360px,430px)_1fr] lg:items-stretch lg:overflow-hidden lg:px-6 lg:pb-5">
        <div className="no-print lg:h-full lg:overflow-y-auto lg:pr-1">
          <div className="mb-3 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-[#eef1f4]">
            <div className="flex items-baseline justify-between">
              <span className="text-[12.5px] text-sub">합계 금액</span>
              <span className="text-[19px] font-bold tracking-tight text-ink">
                {comma(totals.total)}
                <span className="ml-0.5 text-[13px] font-semibold text-faint">원</span>
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11.5px] text-faint">
              <span>
                공급가액 {comma(totals.supplyAmount)} · 부가세{' '}
                {state.vat === 'exempt' ? '면세' : comma(totals.vatAmount)}
              </span>
              <span>{VAT_LABEL[state.vat]}</span>
            </div>
            {pay.ratio > 0 && pay.ratio < 100 ? (
              <div className="mt-2 rounded-xl bg-[#f7f8fa] px-3 py-2 text-[11.5px] text-sub">
                선금 {comma(pay.deposit)}원 · 잔금 {comma(pay.balance)}원
              </div>
            ) : null}
          </div>
          <FormPanel
            s={state}
            set={set}
            actions={{
              applyPreset,
              updateItem,
              addItem,
              removeItem,
              toggleAddon,
              toggleTerm,
              toggleClause,
              loadSeal,
            }}
          />
        </div>

        <div id="preview" className="print-plain flex h-[78dvh] scroll-mt-16 flex-col overflow-hidden rounded-2xl ring-1 ring-[#e2e6ea] lg:h-full lg:scroll-mt-0">
          <div className="no-print flex flex-wrap items-center gap-2 border-b border-[#dfe4ea] bg-[#f4f6f9] px-3 py-2.5">
            <div className="flex rounded-xl bg-[#e6ebf1] p-1">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                    tab === item.id ? 'bg-white text-ink shadow-sm' : 'text-sub hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="hidden text-[11px] text-faint md:block">A4 · 실시간 미리보기</span>
            <div className="ml-auto flex items-center gap-1.5">
              <Button
                variant="quiet"
                onClick={() => setZoom((z) => (z === 'fit' ? 'actual' : 'fit'))}
                className="!px-2 !text-[11.5px] lg:hidden"
              >
                {zoom === 'fit' ? '100% 보기' : '화면에 맞춤'}
              </Button>
              <Button variant="ghost" onClick={copySummary} className="!px-2.5 !text-[12px]">
                문자 요약 복사
              </Button>
              <Button variant="primary" onClick={() => window.print()} className="!px-3 !text-[12px]">
                🖨 인쇄 · PDF 저장
              </Button>
            </div>
          </div>

          <div className="preview-scroll print-plain flex-1 overflow-auto" ref={scrollRef}>
            <div
              className="sheet-holder"
              style={{
                height: holderHeight,
                width: SHEET_W * scale,
                marginLeft: scale > fitScale ? 0 : 'auto',
                marginRight: scale > fitScale ? 0 : 'auto',
              }}
            >
              <div className="sheet-scaler" style={{ transform: `scale(${scale})` }}>
                {sheets.map((kind) =>
                  kind === 'quote' ? (
                    <QuoteDoc key="quote" s={state} totals={totals} pay={pay} terms={terms} />
                  ) : (
                    <ContractDoc key="contract" s={state} totals={totals} terms={terms} />
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="no-print mx-auto max-w-[1440px] px-4 pb-8 text-[11px] leading-relaxed text-faint lg:px-6">
        입력한 정보(고객 이름·연락처, 직인 이미지)는 이 브라우저 안에만 저장되고 어디에도 전송되지
        않습니다. 다른 기기에서는 새로 입력해 주세요. 인쇄 창에서 대상을 ‘PDF로 저장’으로 고르면 A4
        견적서·계약서 파일로 받을 수 있습니다.
      </footer>

      <div className="no-print fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-[#e5e8eb] bg-white/95 px-4 py-2.5 backdrop-blur lg:hidden">
        <div className="text-[12.5px] text-ink">
          <b>{comma(totals.total)}원</b>{' '}
          <span className="text-faint">{VAT_LABEL[state.vat]}</span>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="ghost"
            className="!px-3 !text-[12px]"
            onClick={() => document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' })}
          >
            미리보기
          </Button>
          <Button variant="primary" className="!px-3 !text-[12px]" onClick={() => window.print()}>
            PDF 저장
          </Button>
        </div>
      </div>

      {toast ? (
        <div className="no-print fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#191f28] px-4 py-2 text-[12.5px] font-medium text-white shadow-lg lg:bottom-5">
          {toast}
        </div>
      ) : null}
    </div>
  )
}
