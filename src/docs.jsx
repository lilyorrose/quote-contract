import { CLAUSE_LIST, clauseText } from './data/clauses'
import { VAT_LABEL, amountInWords, comma, dateDot, dateKorean, addDays, splitPayment } from './lib/format'

function Seal({ src, text = '써니랩\n직인' }) {
  return (
    <div className="seal">
      {src ? <img src={src} alt="직인" /> : <span style={{ whiteSpace: 'pre-line' }}>{text}</span>}
    </div>
  )
}

function PartyBox({ label, name, lines }) {
  return (
    <div className="party-box">
      <div className="party-label">{label}</div>
      <div className="party-name">{name}</div>
      {lines.filter(Boolean).map((line, i) => (
        <div className="party-line" key={i}>
          {line}
        </div>
      ))}
    </div>
  )
}

export function QuoteDoc({ s, totals, pay, terms }) {
  const { supplier, client, quote, items } = s
  const validUntil = quote.validDays ? addDays(quote.date, quote.validDays) : ''

  return (
    <article className="doc-sheet">
      <div className="doc-title">견 적 서</div>
      <div className="doc-subtitle">아래와 같이 견적을 제출합니다.</div>

      <div className="party-grid">
        <PartyBox
          label="수신 (갑)"
          name={`${client.name || '고객사명'} 귀중`}
          lines={[
            client.owner ? `대표·담당 : ${client.owner}` : '',
            client.phone ? `연락처 : ${client.phone}` : '',
            client.address || '',
            client.bizNo ? `사업자등록번호 : ${client.bizNo}` : '',
          ]}
        />
        <PartyBox
          label="공급자 (을)"
          name={supplier.name || '써니랩'}
          lines={[
            supplier.owner ? `대표자 : ${supplier.owner}` : '',
            supplier.bizNo ? `사업자등록번호 : ${supplier.bizNo}` : '',
            supplier.bizType || '',
            supplier.address || '',
            [supplier.phone, supplier.email].filter(Boolean).join(' · '),
          ]}
        />
      </div>

      <div className="meta-row">
        {quote.no ? (
          <span>
            견적번호 <b>{quote.no}</b>
          </span>
        ) : null}
        {quote.date ? (
          <span>
            발행일 <b>{dateDot(quote.date)}</b>
          </span>
        ) : null}
        {validUntil ? (
          <span>
            유효기간 <b>{dateDot(validUntil)}까지</b>
          </span>
        ) : null}
        {quote.title ? (
          <span>
            건명 <b>{quote.title}</b>
          </span>
        ) : null}
      </div>

      <div className="total-box">
        <div className="label">합계 금액 ({VAT_LABEL[s.vat]})</div>
        <div className="amount">{comma(totals.total)}원</div>
        <div className="words">{amountInWords(totals.total)}</div>
      </div>

      <table className="doc-table">
        <thead>
          <tr>
            <th style={{ width: '30px' }}>No</th>
            <th style={{ width: '24%' }}>품목</th>
            <th>규격 · 설명</th>
            <th style={{ width: '40px' }}>수량</th>
            <th style={{ width: '38px' }}>단위</th>
            <th style={{ width: '78px' }}>단가</th>
            <th style={{ width: '84px' }}>금액</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr key={item.id}>
              <td className="center">{i + 1}</td>
              <td>{item.name || '—'}</td>
              <td style={{ color: '#6b7684', fontSize: '11px' }}>{item.desc}</td>
              <td className="center">{item.qty}</td>
              <td className="center">{item.unit}</td>
              <td className="num">{comma(item.price)}</td>
              <td className="num">{comma((Number(item.qty) || 0) * (Number(item.price) || 0))}</td>
            </tr>
          ))}
        </tbody>
        <tbody>
          {totals.discount > 0 ? (
            <tr className="sum">
              <td colSpan={6} style={{ textAlign: 'right' }}>
                할인
              </td>
              <td className="num" style={{ color: '#e05252' }}>
                -{comma(totals.discount)}
              </td>
            </tr>
          ) : null}
          <tr className="sum">
            <td colSpan={6} style={{ textAlign: 'right' }}>
              공급가액
            </td>
            <td className="num">{comma(totals.supplyAmount)} 원</td>
          </tr>
          <tr className="sum">
            <td colSpan={6} style={{ textAlign: 'right' }}>
              부가세
            </td>
            <td className="num">
              {s.vat === 'exempt' ? '면세' : `${comma(totals.vatAmount)} 원`}
            </td>
          </tr>
          <tr className="sum-strong">
            <td colSpan={6} style={{ textAlign: 'right' }}>
              합계 금액
            </td>
            <td className="num">{comma(totals.total)} 원</td>
          </tr>
        </tbody>
      </table>

      {s.includes.length ? (
        <div className="doc-section">
          <div className="doc-section-title">포함 사항</div>
          <ul className="doc-list">
            {s.includes.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="doc-section">
        <div className="doc-section-title">진행 조건</div>
        <div className="terms-line">
          <span>
            <b>결제 조건</b>{' '}
            {pay.ratio >= 100
              ? '납품 후 일시불'
              : pay.ratio <= 0
                ? '착수 전 전액 입금'
                : `선금 ${pay.ratio}% (${comma(pay.deposit)}원) / 잔금 ${100 - pay.ratio}% (${comma(pay.balance)}원)`}
          </span>
          {quote.workStart || quote.workEnd ? (
            <span>
              <b>작업 기간</b> {quote.workStart ? dateDot(quote.workStart) : ''}
              {quote.workStart && quote.workEnd ? ' ~ ' : ''}
              {quote.workEnd ? dateDot(quote.workEnd) : ''}
            </span>
          ) : null}
          {quote.delivery ? (
            <span>
              <b>납품 기한</b> {dateDot(quote.delivery)}
            </span>
          ) : null}
          {quote.warranty ? (
            <span>
              <b>하자보수</b> 납품 후 {quote.warranty}개월
            </span>
          ) : null}
          {quote.bank ? (
            <span>
              <b>입금 계좌</b> {quote.bank}
            </span>
          ) : null}
        </div>
      </div>

      {terms.length ? (
        <div className="doc-section">
          <div className="doc-section-title">특약 사항</div>
          <ul className="doc-list">
            {terms.map((term) => (
              <li key={term.id}>{term.quote}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {quote.note ? (
        <div className="doc-section">
          <div className="doc-section-title">비고</div>
          <div style={{ fontSize: '11.5px', color: '#333d4b', whiteSpace: 'pre-line' }}>
            {quote.note}
          </div>
        </div>
      ) : null}

      <div className="sign-block">
        <div className="sign-inner">
          <div className="sign-name">
            <div style={{ fontWeight: 600, color: '#191f28' }}>{supplier.name || '써니랩'}</div>
            <div>
              {supplier.owner ? `대표 ${supplier.owner}` : '대표자'}
              {supplier.manager ? ` · 담당 ${supplier.manager}` : ''}
            </div>
            <div>{[supplier.phone, supplier.email].filter(Boolean).join(' · ')}</div>
          </div>
          <Seal src={supplier.seal} />
        </div>
      </div>
    </article>
  )
}

export function ContractDoc({ s, totals, terms }) {
  const { supplier, client, quote, contract } = s
  const pay = splitPayment(totals.total, s.depositRatio)
  const ctx = {
    quoteTitle: quote.title,
    clientName: client.name,
    supplierName: supplier.name,
    total: totals.total,
    vatMode: s.vat,
    depositRatio: s.depositRatio,
    startDate: contract.start || quote.workStart,
    endDate: contract.end || quote.workEnd,
    warrantyMonths: quote.warranty,
    revisionCount: s.revisionCount,
    court: contract.court,
    materialDays: s.materialDays,
    cureDays: s.cureDays,
    includes: s.includes,
    specialTerms: terms,
  }

  const chosen = CLAUSE_LIST.filter((c) => contract.clauseIds.includes(c.id))
    .map((c) => ({ ...c, body: clauseText(c.id, ctx) }))
    .filter((c) => c.body.trim())

  return (
    <article className="doc-sheet">
      <div className="doc-title" style={{ fontSize: '26px', letterSpacing: '0.28em', textIndent: '0.28em' }}>
        {contract.title || '용역 계약서'}
      </div>
      <div className="doc-subtitle">작성일 {dateDot(contract.date)}</div>

      <div className="contract-intro">
        {client.name || '고객사명'}(이하 "갑")과 {supplier.name || '써니랩'}(이하 "을")은 다음과 같이
        계약을 체결한다.
      </div>

      {contract.no ? (
        <div className="meta-row" style={{ marginTop: '10px', justifyContent: 'center' }}>
          <span>
            계약번호 <b>{contract.no}</b>
          </span>
        </div>
      ) : null}

      <div style={{ marginTop: '4px' }}>
        {chosen.map((clause, i) => (
          <div className="clause" key={clause.id}>
            <h4>
              제{i + 1}조 ({clause.label})
            </h4>
            <p>{clause.body}</p>
          </div>
        ))}
      </div>

      <div className="contract-sign">
        <div style={{ textAlign: 'center', fontSize: '12px', color: '#4e5968', marginBottom: '10px' }}>
          {dateKorean(contract.date)}
        </div>
        <div className="contract-sign-grid">
          <div className="sign-card">
            <div className="role">"갑" (발주자)</div>
            <div className="who">{client.name || '고객사명'}</div>
            <div style={{ fontSize: '11.5px', color: '#6b7684', marginTop: '2px' }}>
              {client.owner ? `대표 ${client.owner}` : '대표자'}
              {client.phone ? ` · ${client.phone}` : ''}
            </div>
            <div style={{ fontSize: '11.5px', color: '#8b95a1', marginTop: '6px' }}>(인)</div>
          </div>
          <div className="sign-card">
            <div className="role">"을" (수행자)</div>
            <div className="who">{supplier.name || '써니랩'}</div>
            <div style={{ fontSize: '11.5px', color: '#6b7684', marginTop: '2px' }}>
              {supplier.owner ? `대표 ${supplier.owner}` : '대표자'}
              {supplier.bizNo ? ` · ${supplier.bizNo}` : ''}
            </div>
            <div className="stamp">
              <Seal src={supplier.seal} />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
