export interface Traveller {
  name: string
  gender: string
  dob: string
  type: string
  email: string
  mobile: string
}

export interface Passenger {
  name: string
  age: string
  gender: string
  mobile: string
  email: string
}

export interface Flight {
  id: string
  airline: string
  code: string
  depart: string
  arrive: string
  price: number
  minutes: number
}

export interface Bus {
  id: string
  operator: string
  depart: string
  arrive: string
  price: number
}
