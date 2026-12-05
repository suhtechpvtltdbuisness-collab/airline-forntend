import { Navigate, Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import BusBookPage from './pages/buses/BusBookPage'
import FlightBookPage from './pages/flights/FlightBookPage'
import BoardingPage from './pages/buses/BoardingPage'
import BusPaymentPage from './pages/buses/BusPaymentPage'
import BusResultsPage from './pages/buses/BusResultsPage'
import BusReviewPage from './pages/buses/BusReviewPage'
import BusSearchPage from './pages/buses/BusSearchPage'
import BusTicketPage from './pages/buses/BusTicketPage'
import PassengerPage from './pages/buses/PassengerPage'
import SeatsPage from './pages/buses/SeatsPage'
import FlightDetailsPage from './pages/flights/FlightDetailsPage'
import FlightPaymentPage from './pages/flights/FlightPaymentPage'
import FlightResultsPage from './pages/flights/FlightResultsPage'
import FlightReviewPage from './pages/flights/FlightReviewPage'
import FlightSearchPage from './pages/flights/FlightSearchPage'
import FlightSeatsPage from './pages/flights/FlightSeatsPage'
import FlightTicketPage from './pages/flights/FlightTicketPage'
import TravellersPage from './pages/flights/TravellersPage'
import HomePage from './pages/home/HomePage'
import { adminRoutes, partnerRoutes } from './routes/portals'
import { accountRoutes, authRoutes, infoRoutes, rechargeRoutes, supportRoutes } from './routes'

export default function App() {
  return (
    <Routes>
      {adminRoutes}
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="flights">
          <Route index element={<FlightSearchPage />} />
          <Route path="results" element={<FlightResultsPage />} />
          <Route path="book" element={<FlightBookPage />} />
          <Route path="details" element={<FlightDetailsPage />} />
          <Route path="travellers" element={<TravellersPage />} />
          <Route path="seats" element={<FlightSeatsPage />} />
          <Route path="review" element={<FlightReviewPage />} />
          <Route path="payment" element={<FlightPaymentPage />} />
          <Route path="ticket" element={<FlightTicketPage />} />
        </Route>
        <Route path="buses">
          <Route index element={<BusSearchPage />} />
          <Route path="results" element={<BusResultsPage />} />
          <Route path="book" element={<BusBookPage />} />
          <Route path="seats" element={<SeatsPage />} />
          <Route path="boarding" element={<BoardingPage />} />
          <Route path="passenger" element={<PassengerPage />} />
          <Route path="review" element={<BusReviewPage />} />
          <Route path="payment" element={<BusPaymentPage />} />
          <Route path="ticket" element={<BusTicketPage />} />
        </Route>
        {partnerRoutes}
        {rechargeRoutes}
        {authRoutes}
        {accountRoutes}
        {supportRoutes}
        {infoRoutes}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
