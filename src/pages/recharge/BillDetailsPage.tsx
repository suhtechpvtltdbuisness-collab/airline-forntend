import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import LiveStatus from '../../components/ui/LiveStatus'
import { useApi } from '../../lib/useApi'
import { formValues } from '../../utils/form'
import LiveBill, { type LiveBiller } from './LiveBill'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillDetailsPage({ biller }: { biller: ActiveBiller }) {
  const { slug, name, provider, idLabel, idShort, account, kind, setAccount } = biller
  const navigate = useNavigate()
  const { data, error } = useApi<LiveBiller[]>(`/b2c/bills/billers?category=${slug}`)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    setAccount(formValues<{ account: string }>(event).account)
    navigate(`/recharge/${slug}/bill`)
  }

  return (
    <RechargeLayout title={`${name} account details`} subtitle={`Fetch your latest ${kind} from ${provider}.`}>
      <LiveStatus loading={!data && !error} error={error} sample />
      {data?.length ? <LiveBill billers={data} idLabel={idLabel} /> : <Card title="Consumer details">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Provider" options={[provider]} />
          <Field label={idLabel} name="account" defaultValue={account} required />
          <p className="text-xs text-muted">You can find the {idShort === 'CA' ? 'CA number' : idLabel} on your {kind}.</p>
          <Button type="submit">{biller.recharge ? 'Continue' : 'Fetch Bill'}</Button>
        </form>
      </Card>}
    </RechargeLayout>
  )
}
