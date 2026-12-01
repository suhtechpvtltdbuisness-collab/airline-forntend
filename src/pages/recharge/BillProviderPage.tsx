import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field from '../../components/ui/Field'
import RechargeLayout from './RechargeLayout'
import type { ActiveBiller } from './useBiller'

export default function BillProviderPage({ biller }: { biller: ActiveBiller }) {
  const { slug, name, noun, provider, kind } = biller
  const [query, setQuery] = useState('')
  const subtitle = slug === 'electricity' ? 'Select the provider printed on your electricity bill.' : `Select ${provider}`

  return (
    <RechargeLayout title={`Choose your ${noun} provider`} subtitle={subtitle}>
      <Card title={`${name.replace(' Bill', '')} ${kind} payment`}>
        <div className="space-y-4">
          <Field label="Search providers" placeholder="Search by state or provider" value={query} onChange={(e) => setQuery(e.target.value)} />
          {provider.toLowerCase().includes(query.toLowerCase()) && (
            <Button variant="outline" to={`/recharge/${slug}/details`}>Select {provider}</Button>
          )}
          {slug === 'electricity' && ['a', 'b'].map((key) => <Button key={key} variant="outline" disabled>Sample option</Button>)}
        </div>
      </Card>
    </RechargeLayout>
  )
}
