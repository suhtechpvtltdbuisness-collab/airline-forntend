import type { ReactNode } from 'react'
import PageLayout from '../../components/layout/PageLayout'

export default function SupportLayout(props: { title: string; subtitle: string; crumb?: string; children: ReactNode }) {
  const crumbs = [{ label: 'Two2Pay', to: '/' }, { label: props.crumb ?? props.title }]
  return <PageLayout {...props} crumbs={crumbs} accentCrumbs />
}
