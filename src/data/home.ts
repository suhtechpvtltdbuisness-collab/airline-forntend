import { FileWarning, Headphones, Monitor, Plane, ShieldCheck, Zap } from 'lucide-react'
import goa from '../assets/goa.jpg'
import jaipur from '../assets/jaipur.jpg'
import kashmir from '../assets/kashmir.jpg'
import kerala from '../assets/kerala.jpg'
import manali from '../assets/manali.jpg'
import mumbai from '../assets/mumbai.jpg'
import { BoltIcon, CarIcon, PhoneIcon, WifiIcon } from '../components/ui/icons'

export const bills = [
  // `id` is the Bharat Connect category the tile opens.
  { id: 'mobile-prepaid', label: 'Mobile', icon: PhoneIcon, color: 'text-brand' },
  { id: 'electricity', label: 'Electricity', icon: BoltIcon, color: 'text-amber-500' },
  { id: 'dth', label: 'DTH', icon: Monitor, color: 'text-brand' },
  { id: 'broadband', label: 'Broadband', icon: WifiIcon, color: 'text-amber-500' },
  { id: 'fastag', label: 'FASTag', icon: CarIcon, color: 'text-brand' },
  { id: 'echallan', label: 'e-Challan', icon: FileWarning, color: 'text-amber-500' },
]

export const destinations = [
  { name: 'Goa', image: goa },
  { name: 'Jaipur', image: jaipur },
  { name: 'Kerala', image: kerala },
  { name: 'Manali', image: manali },
  { name: 'Kashmir', image: kashmir },
  { name: 'Mumbai', image: mumbai },
]

export const benefits = [
  { icon: Plane, title: 'Easy Booking', text: 'Find your next flight or bus in just a few steps.' },
  { icon: ShieldCheck, title: 'Secure Payment Processing', text: 'Continue securely with our hosted payment partner.' },
  { icon: Zap, title: 'Convenient Recharge', text: 'Everyday recharges and bills, together in one place.' },
  { icon: Headphones, title: '24/7 Customer Support', text: 'Support for your bookings, payments and refunds.' },
]

export const offers = [
  { tag: 'Flight Booking Offers', title: 'Save ₹500 on your first flight', code: 'FLY500' },
  { tag: 'Bus Booking Discounts', title: '10% off your next bus journey', code: 'BUS10' },
  { tag: 'Mobile Recharge Offers', title: 'Get ₹20 cashback on recharge', code: 'MOBILE20' },
  { tag: 'Bill Payment Offers', title: 'Save ₹50 on your next bill', code: 'BILLS50' },
]

export const routes = [
  { label: 'New Delhi → Mumbai', to: '/flights' },
  { label: 'Mumbai → Goa', to: '/flights' },
  { label: 'Delhi → Jaipur', to: '/buses' },
  { label: 'Bangalore → Hyderabad', to: '/buses' },
]

export const testimonials = [
  { quote: 'My flight booking was quick and clear. Everything I needed was in one place.', author: 'Ananya S. · New Delhi' },
  { quote: 'Picked my seat and had my bus ticket in minutes. A really easy experience.', author: 'Rahul M. · Jaipur' },
  { quote: 'I can manage my family’s recharges alongside my travel. So convenient.', author: 'Priya K. · Bengaluru' },
]

export const faqs = [
  ['How do I book a flight?', 'Choose your cities and dates, compare flights, add travellers and continue to secure payment.'],
  ['How can I book a bus ticket?', 'Search your route, choose a bus and seat, then confirm boarding and passenger details.'],
  ['How do I recharge my mobile?', 'Select Mobile, choose your provider and plan, review the number and continue to payment.'],
  ['How can I track my booking?', 'Open My Bookings in your account to see your confirmation, ticket and latest booking status.'],
  ['How can I request a refund?', 'Open your booking and select Cancellation & refund. Eligibility depends on the fare or provider policy.'],
]
