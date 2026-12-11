/** Types and helpers for the bill payment (Bharat Connect) APIs. All money from the server is in paise. */
export interface Category { id: string; name: string; billerCount: number }
export interface BillerRow { id: string; category: string; name: string; idLabel: string }
export interface BillerInput { name: string; type: string; optional: boolean; minLength: number; maxLength: number; options: string[] }
export interface BillerDetail {
  id: string
  name: string
  category: string
  categoryName: string
  inputs: BillerInput[]
  fetchRequirement: 'MANDATORY' | 'OPTIONAL' | 'NOT_SUPPORTED'
  validationRequirement: 'MANDATORY' | 'OPTIONAL' | 'NOT_SUPPORTED'
  quickPay: boolean
  exactness: string | null
  hasPlans: boolean
  paymentModes: { name: string }[]
}
export interface Plan { id: string; category: string; name: string; amountPaise: number; description: string }
export interface Bill {
  quoteId: string
  customerName: string | null
  billNumber: string | null
  billDate: string | null
  billPeriod: string | null
  dueDate: string | null
  amountPaise: number
  convenienceFeePaise: number
  consumerNumber: string
  amountOptions: { name: string; amountPaise: number; kind: 'ADD' | 'REPLACE' }[]
}
export interface BillOrder {
  id: string
  status: string
  amountPaise: number
  discountPaise: number
  payablePaise: number
  providerReference: string | null
  isMock: boolean
  createdAt: string
  details: {
    billerId: string
    biller: string
    consumerNumber: string
    mobile: string
    customerName: string | null
    billNumber: string | null
    billDate: string | null
    billPeriod: string | null
    dueDate: string | null
    payAmountPaise: number
    convenienceFeePaise: number
    paymentMode: string
    upiId?: string
    channel: string
    txnAt?: string
    approvalRefNumber?: string
    failureReason?: string
  }
}
export interface Complaint { complaintId: string; txnRefId: string | null; disposition: string; status: string; assignedTo: string | null; remarks: string | null; createdAt: string }
export interface Transaction { orderId: string; agentId: string; amountPaise: number; billerName: string; txnDate: string; txnRefId: string | null; txnStatus: string }

export const money = (paise: number) => `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
export const dateTime = (iso: string) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })
export const toPaise = (rupees: string) => Math.round(Number(rupees) * 100)
export const receiptPath = (id: string) => `/recharge/bills/receipt/${encodeURIComponent(id)}`
