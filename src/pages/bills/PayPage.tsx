import { ReceiptText } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { useAuth } from '../../context/AuthContext'
import { customerClient, errorText } from '../../lib/api'
import { money, receiptPath, toPaise, type Bill, type BillOrder, type BillerDetail, type Plan } from '../../lib/bills'
import { payWithGateway } from '../../lib/pay'
import { useApi } from '../../lib/useApi'
import { cn, inr } from '../../utils/format'
import BillerLogo from './BillerLogo'
import ServiceShell from './ServiceShell'

// At extra-large widths the steps and the summary are side by side and each scrolls by itself.
const wide = 'xl:-mx-1 xl:h-full xl:overflow-y-auto xl:overscroll-contain xl:px-1 xl:pb-2'
import PlanPicker from './PlanPicker'
import Rows from './Rows'
import Select from './Select'

const post = <T,>(path: string, body: unknown = {}) => customerClient.call<T>(path, { method: 'POST', auth: true, body })

export default function PayPage() {
  const { service = '', billerId = '' } = useParams()
  const path = `/b2c/bills/billers/${encodeURIComponent(billerId)}`
  const { data: biller, error } = useApi<BillerDetail>(path)
  const crumbs = [{ label: biller?.categoryName ?? 'Billers', to: `/recharge/${service}` }]

  return (
    <ServiceShell service={service} crumbs={[...crumbs, { label: biller?.name ?? 'Pay' }]}>
      {!biller && <LiveStatus loading={!error} error={error} />}
      {biller && <PayForm key={biller.id} biller={biller} path={path} />}
    </ServiceShell>
  )
}

function PayForm({ biller, path }: { biller: BillerDetail; path: string }) {
  const { status, user } = useAuth()
  const navigate = useNavigate()
  const prefill = useSearchParams()[0].get('number') ?? ''
  const planList = useApi<Plan[]>(`${path}/plans`)
  const plans = planList.data
  const [values, setValues] = useState<Record<string, string>>(() => (biller.inputs.length === 1 ? { [biller.inputs[0].name]: prefill } : {}))
  const [mobile, setMobile] = useState('')
  const [bill, setBill] = useState<Bill | null>(null)
  const [validationId, setValidationId] = useState('')
  const [order, setOrder] = useState<BillOrder | null>(null)
  const [options, setOptions] = useState<string[]>([])
  const [amount, setAmount] = useState('')
  const [planId, setPlanId] = useState('')
  const [mode, setMode] = useState(biller.paymentModes[0]?.name ?? '')
  // Bharat Connect records the payer's UPI ID for a UPI payment.
  const [upiId, setUpiId] = useState('')
  const upi = mode === 'UPI' ? { upiId: upiId.trim() } : {}
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const canFetch = biller.fetchRequirement !== 'NOT_SUPPORTED'
  const mustValidate = biller.validationRequirement === 'MANDATORY' && !canFetch
  // Direct payment: the details step is done once nothing else must be checked.
  const direct = !canFetch && biller.quickPay
  const params = biller.inputs.flatMap(({ name }) => (values[name]?.trim() ? [{ name, value: values[name].trim() }] : []))
  const number = mobile || user?.mobile?.slice(-10) || ''

  // Any change to the details throws away what was fetched or validated for the old ones.
  const reset = () => { setBill(null); setValidationId(''); setOrder(null); setOptions([]); setAmount(''); setError('') }
  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError('')
    try { await action() } catch (failure) { setError(errorText(failure)) } finally { setBusy(false) }
  }

  const check = (event: FormEvent) => {
    event.preventDefault()
    reset()
    const body = { billerId: biller.id, params, ...(number && { mobile: number }) }
    run(async () => {
      if (canFetch) setBill(await post<Bill>('/b2c/bills/fetch', body))
      else setValidationId((await post<{ validationId: string }>('/b2c/bills/validate', body)).validationId)
    })
  }

  // What the chosen amount options add up to. The server works it out again.
  const replaced = bill?.amountOptions.find((o) => o.kind === 'REPLACE' && options.includes(o.name))
  const added = bill?.amountOptions.filter((o) => o.kind === 'ADD' && options.includes(o.name)).reduce((sum, o) => sum + o.amountPaise, 0) ?? 0
  const billed = bill ? (replaced?.amountPaise ?? bill.amountPaise) + added : 0
  const plan = plans?.find((p) => p.id === planId)
  const payAmount = bill ? (amount ? toPaise(amount) : billed) : plan?.amountPaise ?? toPaise(amount)
  const otherAllowed = Boolean(bill && ['ANY', 'EXACT_AND_ABOVE', 'EXACT_AND_BELOW'].includes(biller.exactness ?? ''))

  const toggle = (option: Bill['amountOptions'][number]) => setOptions((chosen) => {
    if (chosen.includes(option.name)) return chosen.filter((name) => name !== option.name)
    const rivals = option.kind === 'REPLACE' ? bill!.amountOptions.filter((o) => o.kind === 'REPLACE').map((o) => o.name) : []
    return [...chosen.filter((name) => !rivals.includes(name)), option.name]
  })

  const create = (event: FormEvent) => {
    event.preventDefault()
    const body = bill
      ? { quoteId: bill.quoteId, paymentMode: mode, ...upi, ...(options.length && { amountOptions: options }), ...(amount && { amountPaise: toPaise(amount) }) }
      : {
          ...(validationId ? { validationId } : { billerId: biller.id, params }),
          ...(number && { mobile: number }),
          paymentMode: mode,
          ...upi,
          ...(biller.hasPlans ? { planId } : { amountPaise: toPaise(amount) }),
        }
    run(async () => setOrder(await post<BillOrder>('/b2c/bills/orders', body)))
  }

  const pay = () => run(async () => {
    // Goes to CCAvenue when the server has it set up; otherwise the server may allow a test payment.
    if (await payWithGateway(order!.id)) return
    const paid = await post<BillOrder>(`/b2c/orders/${order!.id}/test-confirm`)
    navigate(receiptPath(paid.id), { state: { justPaid: true } })
  })

  const recharge = biller.hasPlans
  const shownNumber = order?.details.consumerNumber ?? bill?.consumerNumber ?? params[0]?.value ?? ''
  const fee = order?.details.convenienceFeePaise ?? bill?.convenienceFeePaise
  const summaryAmount = order ? order.details.payAmountPaise : payAmount
  const summary = (
    <aside className="card overflow-hidden bg-white">
      <header className="flex items-center gap-4 border-b border-line px-6 py-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-brand"><ReceiptText aria-hidden className="size-6" /></span>
        <div>
          <h2 className="text-xl/7 font-semibold text-navy">{recharge ? 'Recharge summary' : 'Payment summary'}</h2>
          <p className="text-sm text-muted">Review before you pay.</p>
        </div>
      </header>
      <div className="p-6">
        {summaryAmount > 0 ? (
          <>
            <Rows rows={[
              ['Biller', biller.name],
              ['Category', biller.categoryName],
              ['Customer number', shownNumber],
              ...(plan && !bill ? [['Plan', plan.description] as [string, ReactNode]] : []),
              ['Amount', money(summaryAmount)],
              ['Customer convenience fee (CCF)', fee === undefined ? 'Next step' : money(fee)],
              ...(order?.discountPaise ? [['Discount', `−${money(order.discountPaise)}`] as [string, ReactNode]] : []),
              ['Payment mode', order?.details.paymentMode ?? mode],
            ]} />
            <p className="flex items-baseline justify-between border-t border-line pt-4 font-semibold text-navy">
              Total <span className="text-[1.75rem]/9 font-bold">{money(order ? order.payablePaise : summaryAmount + (fee ?? 0))}</span>
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <span className="grid size-16 place-items-center rounded-2xl bg-soft text-brand"><ReceiptText aria-hidden className="size-8" /></span>
            <p className="text-lg font-semibold text-navy">{recharge ? 'No plan selected' : 'No bill yet'}</p>
            <p className="text-sm text-muted">{recharge ? 'Select a plan and your recharge details will appear here.' : 'Fetch your bill and the amount will appear here.'}</p>
          </div>
        )}
      </div>
    </aside>
  )
  const withSummary = (main: ReactNode) => (
    <div className="grid items-start gap-4 xl:h-full xl:grid-cols-[minmax(0,1fr)_21rem]">
      <div className={cn(wide, 'min-w-0 space-y-4')}>{main}</div>
      <div className={wide}>{summary}</div>
    </div>
  )

  if (order) {
    return withSummary(
      <Card step="04" title="Bill Payment" subtitle="Check the details and confirm the payment.">
        <div className="mb-4"><BillerLogo id={biller.id} name={biller.name} /></div>
        <Rows rows={[
          ['Biller category', biller.categoryName],
          ['Biller', order.details.biller],
          ['Customer number', order.details.consumerNumber],
          ['Bill amount', money(order.details.payAmountPaise)],
          ['Customer convenience fee', money(order.details.convenienceFeePaise)],
          ...(order.discountPaise ? [['Discount', `−${money(order.discountPaise)}`] as [string, string]] : []),
          ['Total amount', money(order.payablePaise)],
          ['Payment mode', order.details.paymentMode],
          ...(order.details.upiId ? [['UPI ID', order.details.upiId] as [string, string]] : []),
        ]} />
        <LiveStatus error={error} />
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <Button disabled={busy} onClick={pay}>Confirm & Pay {money(order.payablePaise)}</Button>
          <Button variant="outline" disabled={busy} onClick={() => setOrder(null)}>Edit</Button>
        </div>
        {order.isMock && <p className="mt-3 text-xs font-medium text-brand">Test mode: no real bill is paid.</p>}
      </Card>,
    )
  }

  const readyToPay = bill || validationId || (direct && !mustValidate)

  const ready = params.length > 0
  return withSummary(
    <>
      <Card step="01" title={recharge ? 'Recharge details' : canFetch ? 'Get Bill Details' : 'Consumer details'}
        subtitle={recharge ? 'Enter your number to see the plans.' : 'Enter the details exactly as printed on your bill.'}
        aside={<div className="flex items-center gap-4">{ready && <span className="hidden items-center gap-1.5 text-sm font-semibold text-brand sm:flex"><span className="size-2 rounded-full bg-brand" />Ready</span>}</div>}>
        <form onSubmit={direct && !mustValidate ? create : check} id="details" className="space-y-4">
          <Rows rows={[['Biller category', biller.categoryName], ['Biller name', biller.name]]} />
          {biller.inputs.map((input) => input.options.length ? (
            <Select key={input.name} label={input.name} required={!input.optional} value={values[input.name] ?? ''} onChange={(event) => { reset(); setValues({ ...values, [input.name]: event.target.value }) }}>
              <option value="">Select</option>
              {input.options.map((option) => <option key={option}>{option}</option>)}
            </Select>
          ) : (
            <Field key={input.name} label={input.name} required={!input.optional} minLength={input.minLength || undefined} maxLength={input.maxLength}
              inputMode={input.type === 'NUMERIC' ? 'numeric' : undefined} value={values[input.name] ?? ''} onChange={(event) => { reset(); setValues({ ...values, [input.name]: event.target.value }) }} />
          ))}
          {/* A recharge needs one number. The payer's own number goes with it silently. */}
          {biller.category !== 'mobile-prepaid' && (
            <Field label="Mobile Number for SMS" type="tel" required value={number} onChange={(event) => { reset(); setMobile(event.target.value) }} />
          )}
          {status !== 'authed' && <Button to="/login">Sign in to continue</Button>}
          {status === 'authed' && !(direct && !mustValidate) && (
            <Button type="submit" disabled={busy}>{canFetch ? 'Fetch Bill' : 'Verify Details'}</Button>
          )}
        </form>
        {!readyToPay && <div className="mt-3"><LiveStatus error={error} /></div>}
      </Card>

      {biller.hasPlans && !bill && <PlanPicker plans={plans} error={planList.error} value={planId} onChange={setPlanId} />}

      {bill && (
        <Card step="02" title="Bill details" subtitle="As sent by the biller through Bharat Connect.">
          <Rows rows={[
            ['Biller name', biller.name],
            ['Customer name', bill.customerName],
            ['Customer number', bill.consumerNumber],
            ['Bill date', bill.billDate],
            ['Bill period', bill.billPeriod],
            ['Bill number', bill.billNumber],
            ['Due date', bill.dueDate],
            ['Bill amount', money(bill.amountPaise)],
            ['Customer convenience fee (CCF)', money(bill.convenienceFeePaise)],
            ['Total amount', money(payAmount + bill.convenienceFeePaise)],
          ]} />
          {bill.amountOptions.length > 0 && (
            <fieldset className="space-y-2">
              <legend className="mb-2 font-semibold text-navy">Amount options</legend>
              {bill.amountOptions.map((option) => (
                <label key={option.name} className="flex items-center gap-3">
                  <input type="checkbox" checked={options.includes(option.name)} onChange={() => toggle(option)} />
                  <span>{option.name} · {money(option.amountPaise)}{option.kind === 'ADD' ? ' (added)' : ''}</span>
                </label>
              ))}
            </fieldset>
          )}
        </Card>
      )}

      {readyToPay && status === 'authed' && (
        <Card step="03" title="Payment" subtitle="Choose how you want to pay.">
          <form onSubmit={(event) => {
            const details = document.getElementById('details') as HTMLFormElement
            event.preventDefault()
            if (details.reportValidity()) create(event)
          }} className="space-y-4">
            {biller.hasPlans && !bill ? (
              <p className={plan ? 'font-semibold text-navy' : 'text-muted'}>
                {plan ? <>Selected plan: <strong>{inr(plan.amountPaise / 100)}</strong> · {plan.description}</> : 'Choose a plan above to continue.'}
              </p>
            ) : (!bill || otherAllowed) && (
              <Field label={bill ? 'Pay a different amount (₹, optional)' : 'Amount (₹)'} required={!bill} inputMode="decimal" pattern="[0-9]+(\.[0-9]{1,2})?" title="Rupees, for example 250 or 250.50" value={amount} onChange={(event) => setAmount(event.target.value)} />
            )}
            <div role="radiogroup" aria-label="Payment mode">
              <p className="mb-2 text-sm font-semibold text-navy">Payment mode</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {biller.paymentModes.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    role="radio"
                    aria-checked={mode === item.name}
                    onClick={() => setMode(item.name)}
                    className={`rounded-xl border-2 px-3 py-3 text-sm font-semibold transition ${mode === item.name ? 'border-brand bg-brand/5 text-brand' : 'border-[#e3e9f7] text-navy hover:bg-[#f4f7ff]'}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            {mode === 'UPI' && (
              <Field label="Your UPI ID" required placeholder="name@bank" autoComplete="off" pattern="[a-zA-Z0-9._\-]{2,256}@[a-zA-Z]{2,64}"
                title="A UPI ID such as name@okaxis" value={upiId} onChange={(event) => setUpiId(event.target.value)} />
            )}
            {payAmount > 0 && (
              <p className="text-muted">
                Customer convenience fee {bill ? money(bill.convenienceFeePaise) : 'shown on the next step'}
                <br /><span className="text-[1.75rem]/9 font-bold text-navy">Total {money(payAmount + (bill?.convenienceFeePaise ?? 0))}</span>
              </p>
            )}
            <LiveStatus error={error} />
            <Button type="submit" disabled={busy || (biller.hasPlans && !bill && !plan)}>Continue to Pay</Button>
          </form>
        </Card>
      )}
    </>,
  )
}
