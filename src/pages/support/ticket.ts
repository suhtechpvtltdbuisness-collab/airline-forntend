// The collection does not document the ticket response, so every field but the id is treated as optional.
export interface Ticket {
  id: string
  subject?: string
  message?: string
  status?: string
  createdAt?: string
}

export const submittedOn = (ticket: Ticket) =>
  ticket.createdAt ? new Date(ticket.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : ''
