import Button from './Button'

export default function TicketActions() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Button onClick={() => window.print()}>Download Ticket</Button>
      <Button variant="outline" to="/account/bookings">Manage Booking</Button>
    </div>
  )
}
