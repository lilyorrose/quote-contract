import { ADDONS, PRESETS, SPECIAL_TERMS } from './data/presets'
import { CLAUSE_LIST } from './data/clauses'
import { Button, Chip, Field, Money, Section, Switch, TextArea, TextInput } from './ui'
import { comma } from './lib/format'

const VAT_OPTIONS = [
  { id: 'included', label: '부가세 포함' },
  { id: 'excluded', label: '부가세 별도' },
  { id: 'exempt', label: '면세' },
]

const PAY_OPTIONS = [
  { value: 100, label: '일시불 (납품 후)' },
  { value: 0, label: '전액 선금' },
  { value: 30, label: '선금 30%' },
  { value: 50, label: '선금 50%' },
]

export function FormPanel({ s, set, actions }) {
  const supplier = s.supplier
  const client = s.client
  const quote = s.quote
  const contract = s.contract

  const setNested = (key, patch) => set({ [key]: { ...s[key], ...patch } })

  return (
    <div className="space-y-3">
      <Section n="1" title="원클릭 프리셋" hint="고르면 품목·포함 사항·특약이 한 번에 채워집니다">
        <div className="grid gap-2">
          {PRESETS.map((preset) => {
            const active = s.presetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => actions.applyPreset(preset.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  active
                    ? 'border-toss bg-toss-weak/60 ring-2 ring-toss/20'
                    : 'border-[#eef1f4] bg-[#fbfcfd] hover:border-[#d7dee6]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] font-semibold text-ink">{preset.label}</span>
                  {preset.badge ? (
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10.5px] font-semibold text-toss-dark ring-1 ring-[#d5e5ff]">
                      {preset.badge}
                    </span>
                  ) : null}
                  <span className="ml-auto text-[13px] font-bold text-toss-dark">
                    {comma(preset.price)}원
                  </span>
                </div>
                <div className="mt-1 text-[11.5px] leading-relaxed text-faint">{preset.tagline}</div>
                <div className="mt-1.5 text-[11px] text-sub">제작 기간 {preset.days} · VAT 별도 표기 가능</div>
              </button>
            )
          })}
        </div>
        <p className="text-[11px] leading-relaxed text-faint">
          프리셋을 다시 고르면 품목·포함 사항·특약이 새로 채워집니다. 고객 정보와 날짜는 그대로
          남아요.
        </p>
      </Section>

      <Section n="2" title="공급자 정보 (써니랩)" hint="한 번 입력하면 이 브라우저에 저장됩니다">
        <div className="grid grid-cols-2 gap-3">
          <Field label="상호">
            <TextInput value={supplier.name} onChange={(v) => setNested('supplier', { name: v })} placeholder="써니랩" />
          </Field>
          <Field label="대표자">
            <TextInput value={supplier.owner} onChange={(v) => setNested('supplier', { owner: v })} placeholder="대표자명" />
          </Field>
          <Field label="사업자등록번호">
            <TextInput value={supplier.bizNo} onChange={(v) => setNested('supplier', { bizNo: v })} placeholder="000-00-00000" />
          </Field>
          <Field label="업태 · 종목">
            <TextInput value={supplier.bizType} onChange={(v) => setNested('supplier', { bizType: v })} placeholder="정보통신업 / 웹 디자인" />
          </Field>
        </div>
        <Field label="주소">
          <TextInput value={supplier.address} onChange={(v) => setNested('supplier', { address: v })} placeholder="포항시 북구 ..." />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="전화">
            <TextInput value={supplier.phone} onChange={(v) => setNested('supplier', { phone: v })} placeholder="010-0000-0000" inputMode="tel" />
          </Field>
          <Field label="이메일">
            <TextInput value={supplier.email} onChange={(v) => setNested('supplier', { email: v })} placeholder="hello@sunnylab.kr" inputMode="email" />
          </Field>
        </div>
        <Field label="담당자" hint="문서에 함께 표기">
          <TextInput value={supplier.manager} onChange={(v) => setNested('supplier', { manager: v })} placeholder="담당자명" />
        </Field>
        <Field label="직인 이미지" hint="선택 · 없으면 기본 도장이 그려집니다">
          <div className="flex items-center gap-2">
            <label className="inline-flex cursor-pointer items-center rounded-xl bg-white px-3 py-2 text-[12.5px] font-semibold text-ink ring-1 ring-[#e5e8eb] hover:bg-[#f9fafb]">
              파일 선택
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files && e.target.files[0]
                  if (file) actions.loadSeal(file)
                  e.target.value = ''
                }}
              />
            </label>
            {supplier.seal ? (
              <>
                <span className="text-[11.5px] text-mint">등록됨</span>
                <button
                  type="button"
                  onClick={() => setNested('supplier', { seal: '' })}
                  className="text-[11.5px] text-faint underline"
                >
                  제거
                </button>
              </>
            ) : (
              <span className="text-[11.5px] text-faint">선택한 이미지는 이 브라우저에만 저장됩니다</span>
            )}
          </div>
        </Field>
      </Section>

      <Section n="3" title="고객 정보 (갑)" hint="학원·교습소 이름과 연락처">
        <div className="grid grid-cols-2 gap-3">
          <Field label="학원·업체명">
            <TextInput value={client.name} onChange={(v) => setNested('client', { name: v })} placeholder="예) 양덕 수학학원" />
          </Field>
          <Field label="대표 · 담당">
            <TextInput value={client.owner} onChange={(v) => setNested('client', { owner: v })} placeholder="원장님 성함" />
          </Field>
          <Field label="연락처">
            <TextInput value={client.phone} onChange={(v) => setNested('client', { phone: v })} placeholder="010-0000-0000" inputMode="tel" />
          </Field>
          <Field label="이메일">
            <TextInput value={client.email} onChange={(v) => setNested('client', { email: v })} placeholder="선택" inputMode="email" />
          </Field>
        </div>
        <Field label="주소" hint="선택">
          <TextInput value={client.address} onChange={(v) => setNested('client', { address: v })} placeholder="포항시 북구 ..." />
        </Field>
        <Field label="사업자등록번호" hint="선택">
          <TextInput value={client.bizNo} onChange={(v) => setNested('client', { bizNo: v })} placeholder="000-00-00000" />
        </Field>
      </Section>

      <Section n="4" title="견적 정보" hint="번호·날짜·결제 조건">
        <div className="grid grid-cols-2 gap-3">
          <Field label="견적번호">
            <TextInput value={quote.no} onChange={(v) => setNested('quote', { no: v })} placeholder="SL-20261203-01" />
          </Field>
          <Field label="견적일">
            <TextInput type="date" value={quote.date} onChange={(v) => setNested('quote', { date: v })} />
          </Field>
          <Field label="유효기간" hint="일">
            <TextInput
              type="number"
              value={quote.validDays}
              onChange={(v) => setNested('quote', { validDays: Number(v) || 0 })}
            />
          </Field>
          <Field label="하자보수" hint="개월">
            <TextInput
              type="number"
              value={quote.warranty}
              onChange={(v) => setNested('quote', { warranty: Number(v) || 0 })}
            />
          </Field>
        </div>
        <Field label="건명">
          <TextInput value={quote.title} onChange={(v) => setNested('quote', { title: v })} placeholder="예) 양덕 수학학원 홈페이지 제작" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="작업 시작일" hint="선택">
            <TextInput type="date" value={quote.workStart} onChange={(v) => setNested('quote', { workStart: v })} />
          </Field>
          <Field label="작업 종료일" hint="선택">
            <TextInput type="date" value={quote.workEnd} onChange={(v) => setNested('quote', { workEnd: v })} />
          </Field>
        </div>
        <Field label="납품 기한" hint="선택">
          <TextInput type="date" value={quote.delivery} onChange={(v) => setNested('quote', { delivery: v })} />
        </Field>
        <div>
          <div className="mb-1.5 text-[12px] font-medium text-sub">결제 조건</div>
          <div className="flex flex-wrap gap-1.5">
            {PAY_OPTIONS.map((opt) => (
              <Chip
                key={opt.value}
                active={Number(s.depositRatio) === opt.value}
                onClick={() => set({ depositRatio: opt.value })}
              >
                {opt.label}
              </Chip>
            ))}
          </div>
        </div>
        <Field label="입금 계좌" hint="선택">
          <TextInput value={quote.bank} onChange={(v) => setNested('quote', { bank: v })} placeholder="은행 · 계좌번호 · 예금주" />
        </Field>
        <Field label="할인" hint="원 · 공급가액에서 차감">
          <Money value={s.discount} onChange={(v) => set({ discount: v })} placeholder="0" />
        </Field>
        <Field label="비고" hint="선택">
          <TextArea value={quote.note} onChange={(v) => setNested('quote', { note: v })} placeholder="예) 촬영일은 학원 일정에 맞춰 협의합니다." rows={2} />
        </Field>
      </Section>

      <Section n="5" title="견적 항목" hint="프리셋 품목을 고치거나 추가 옵션을 넣으세요">
        <div className="space-y-2">
          {s.items.map((item) => (
            <div key={item.id} className="rounded-xl border border-[#eef1f4] bg-[#fbfcfd] p-3">
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <TextInput
                    value={item.name}
                    onChange={(v) => actions.updateItem(item.id, { name: v })}
                    placeholder="품목명"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => actions.removeItem(item.id)}
                  className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-faint hover:bg-white hover:text-[#e05252]"
                  aria-label="품목 삭제"
                >
                  ×
                </button>
              </div>
              <div className="mt-2">
                <TextArea
                  rows={2}
                  value={item.desc}
                  onChange={(v) => actions.updateItem(item.id, { desc: v })}
                  placeholder="규격·설명 (슬래시로 나누면 보기 좋아요)"
                />
              </div>
              <div className="mt-2 grid grid-cols-[1fr_1fr_1.4fr] gap-2">
                <Field label="수량">
                  <TextInput
                    type="number"
                    value={item.qty}
                    onChange={(v) => actions.updateItem(item.id, { qty: Number(v) || 0 })}
                  />
                </Field>
                <Field label="단위">
                  <TextInput value={item.unit} onChange={(v) => actions.updateItem(item.id, { unit: v })} placeholder="식" />
                </Field>
                <Field label="단가">
                  <Money value={item.price} onChange={(v) => actions.updateItem(item.id, { price: v })} />
                </Field>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={actions.addItem} variant="ghost">
            ＋ 품목 추가
          </Button>
        </div>

        <div>
          <div className="mb-1.5 text-[12px] font-medium text-sub">추가 옵션</div>
          <div className="flex flex-wrap gap-1.5">
            {ADDONS.map((addon) => {
              const added = s.items.some((item) => item.name === addon.item.name)
              return (
                <Chip
                  key={addon.id}
                  active={added}
                  onClick={() => actions.toggleAddon(addon.id)}
                  tone="soft"
                >
                  {addon.label} · {comma(addon.item.price)}원
                </Chip>
              )
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-faint">
            옵션 단가는 기본값이에요. 품목에서 고치면 그대로 저장됩니다.
          </p>
        </div>

        <Field label="포함 사항" hint="한 줄에 하나 · 견적서에 그대로 들어갑니다">
          <TextArea
            rows={5}
            value={s.includes.join('\n')}
            onChange={(v) => set({ includes: v.split('\n') })}
            placeholder={'1페이지 반응형 홈페이지\n상담 신청 폼 + 문자 알림'}
          />
        </Field>
      </Section>

      <Section n="6" title="부가세 · 특약사항" hint="문서에 함께 표시됩니다">
        <div>
          <div className="mb-1.5 text-[12px] font-medium text-sub">부가세 처리</div>
          <div className="flex flex-wrap gap-1.5">
            {VAT_OPTIONS.map((opt) => (
              <Chip key={opt.id} active={s.vat === opt.id} onClick={() => set({ vat: opt.id })}>
                {opt.label}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-[12px] font-medium text-sub">특약사항</div>
          <div className="flex flex-wrap gap-1.5">
            {SPECIAL_TERMS.map((term) => (
              <Chip
                key={term.id}
                active={s.specialTerms.includes(term.id)}
                onClick={() => actions.toggleTerm(term.id)}
              >
                {s.specialTerms.includes(term.id) ? '✓ ' : ''}
                {term.label}
              </Chip>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-faint">
            고른 특약은 견적서 '특약 사항'과 계약서 '특약사항' 조항에 같은 내용으로 들어갑니다.
          </p>
        </div>
      </Section>

      <Section n="7" title="계약서 설정" hint="체크한 조항이 제1조부터 자동 번호로 들어갑니다" defaultOpen={false}>
        <div className="grid grid-cols-2 gap-3">
          <Field label="계약서 제목" className="col-span-2">
            <TextInput value={contract.title} onChange={(v) => setNested('contract', { title: v })} />
          </Field>
          <Field label="계약번호">
            <TextInput value={contract.no} onChange={(v) => setNested('contract', { no: v })} placeholder="SLC-20261203-01" />
          </Field>
          <Field label="체결일">
            <TextInput type="date" value={contract.date} onChange={(v) => setNested('contract', { date: v })} />
          </Field>
          <Field label="계약 시작일" hint="비우면 견적 작업 기간">
            <TextInput type="date" value={contract.start} onChange={(v) => setNested('contract', { start: v })} />
          </Field>
          <Field label="종료·납품일" hint="비우면 견적 작업 기간">
            <TextInput type="date" value={contract.end} onChange={(v) => setNested('contract', { end: v })} />
          </Field>
          <Field label="관할 법원">
            <TextInput value={contract.court} onChange={(v) => setNested('contract', { court: v })} placeholder="대구지방법원 포항지원" />
          </Field>
          <Field label="자료 제공 기한" hint="일">
            <TextInput type="number" value={s.materialDays} onChange={(v) => set({ materialDays: Number(v) || 0 })} />
          </Field>
          <Field label="시정 유예기간" hint="일">
            <TextInput type="number" value={s.cureDays} onChange={(v) => set({ cureDays: Number(v) || 0 })} />
          </Field>
          <Field label="무상 수정 범위" className="col-span-2">
            <TextInput
              value={s.revisionCount}
              onChange={(v) => set({ revisionCount: v })}
              placeholder="예) 수정 2회"
            />
          </Field>
        </div>

        <div className="space-y-1.5 rounded-xl border border-[#eef1f4] bg-[#fbfcfd] p-3">
          {CLAUSE_LIST.map((clause) => (
            <div key={clause.id} className="flex items-start justify-between gap-2">
              <Switch
                checked={contract.clauseIds.includes(clause.id)}
                onChange={() => actions.toggleClause(clause.id)}
                label={clause.label}
              />
              <span className="shrink-0 pt-0.5 text-[10.5px] text-faint">{clause.hint}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
