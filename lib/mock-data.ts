export interface Bus {
  id: string
  busNo: string
  route: string
  status:
    | "On the way"
    | "Ready to Go"
    | "Not Active"
    | "Under Maintenance"
    | "Engine Problem"
    | "Brake Issue"
    | "AC Problem"
    | "Tire Problem"
  location: string
  eta: string
  coordinates: [number, number]
  capacity: number
  currentPassengers: number
  driverName: string
  conductorName: string
  mainStation: string
  departureTime: string
  arrivalTime: string
  lastMaintenance: string
  speed: number
  nextStop: string
  routeStops: string[]
  problemDescription?: string
  registrationDate: string
  insuranceExpiry: string
  fitnessExpiry: string
}

export interface BusStats {
  totalBuses: number
  onTheWay: number
  readyToGo: number
  notOperational: number
}

export const mockBusStats: BusStats = {
  totalBuses: 50,
  onTheWay: 25,
  readyToGo: 15,
  notOperational: 10,
}

export const mockBuses: Bus[] = [
  {
    id: "1",
    busNo: "UP14 AB 1234",
    route: "Meerut to Delhi",
    status: "On the way",
    location: "Near Railway Station",
    eta: "5 mins",
    coordinates: [28.9845, 77.7064],
    capacity: 40,
    currentPassengers: 28,
    driverName: "Rajesh Kumar",
    conductorName: "Suresh Singh",
    mainStation: "Meerut Bus Stand",
    departureTime: "08:30 AM",
    arrivalTime: "11:45 AM",
    lastMaintenance: "2024-01-15",
    speed: 45,
    nextStop: "Ghaziabad",
    routeStops: ["Meerut Bus Stand", "Ghaziabad", "Anand Vihar", "Delhi ISBT"],
    registrationDate: "2020-03-15",
    insuranceExpiry: "2025-03-14",
    fitnessExpiry: "2025-06-20",
  },
  {
    id: "2",
    busNo: "DL1PC 5678",
    route: "Delhi to Haridwar",
    status: "Ready to Go",
    location: "Depot",
    eta: "0 mins",
    coordinates: [28.6692, 77.4538],
    capacity: 45,
    currentPassengers: 0,
    driverName: "Amit Sharma",
    conductorName: "Vikash Yadav",
    mainStation: "Delhi ISBT",
    departureTime: "09:00 AM",
    arrivalTime: "01:30 PM",
    lastMaintenance: "2024-01-20",
    speed: 0,
    nextStop: "Ghaziabad",
    routeStops: ["Delhi ISBT", "Ghaziabad", "Meerut", "Roorkee", "Haridwar"],
    registrationDate: "2019-08-22",
    insuranceExpiry: "2025-08-21",
    fitnessExpiry: "2025-11-15",
  },
  {
    id: "3",
    busNo: "CH01 EF 9012",
    route: "Chandigarh to Shimla",
    status: "Engine Problem",
    location: "Near Mall Road",
    eta: "N/A",
    coordinates: [30.7333, 76.7794],
    capacity: 40,
    currentPassengers: 0,
    driverName: "Deepak Verma",
    conductorName: "Ravi Gupta",
    mainStation: "Chandigarh Bus Stand",
    departureTime: "N/A",
    arrivalTime: "N/A",
    lastMaintenance: "2024-01-18",
    speed: 0,
    nextStop: "N/A",
    routeStops: ["Chandigarh Bus Stand", "Panchkula", "Kalka", "Solan", "Shimla"],
    problemDescription: "Engine overheating detected, requires immediate attention",
    registrationDate: "2021-01-10",
    insuranceExpiry: "2025-01-09",
    fitnessExpiry: "2025-04-12",
  },
  {
    id: "4",
    busNo: "PB03 GH 3456",
    route: "Ludhiana to Amritsar",
    status: "On the way",
    location: "Sector 17",
    eta: "8 mins",
    coordinates: [30.901, 75.8573],
    capacity: 50,
    currentPassengers: 42,
    driverName: "Harpreet Singh",
    conductorName: "Jasbir Kaur",
    mainStation: "Ludhiana Bus Stand",
    departureTime: "08:15 AM",
    arrivalTime: "11:00 AM",
    lastMaintenance: "2024-01-22",
    speed: 52,
    nextStop: "Tarn Taran",
    routeStops: ["Ludhiana Bus Stand", "Khanna", "Doraha", "Tarn Taran", "Amritsar"],
    registrationDate: "2020-11-05",
    insuranceExpiry: "2025-11-04",
    fitnessExpiry: "2025-02-28",
  },
  {
    id: "5",
    busNo: "PB08 IJ 7890",
    route: "Jalandhar to Pathankot",
    status: "Under Maintenance",
    location: "Workshop",
    eta: "N/A",
    coordinates: [31.326, 75.5762],
    capacity: 40,
    currentPassengers: 0,
    driverName: "Manpreet Singh",
    conductorName: "Gurdeep Kaur",
    mainStation: "Jalandhar City",
    departureTime: "N/A",
    arrivalTime: "N/A",
    lastMaintenance: "2024-01-10",
    speed: 0,
    nextStop: "N/A",
    routeStops: ["Jalandhar City", "Nakodar", "Hoshiarpur", "Mukerian", "Pathankot"],
    problemDescription: "Scheduled maintenance and brake system check",
    registrationDate: "2019-05-18",
    insuranceExpiry: "2025-05-17",
    fitnessExpiry: "2025-08-30",
  },
  {
    id: "6",
    busNo: "UP14 KL 2345",
    route: "Meerut to Haridwar",
    status: "On the way",
    location: "On Route",
    eta: "10 mins",
    coordinates: [29.9457, 78.1642],
    capacity: 45,
    currentPassengers: 25,
    driverName: "Sanjay Kumar",
    conductorName: "Ramesh Singh",
    mainStation: "Meerut Bus Stand",
    departureTime: "08:45 AM",
    arrivalTime: "12:30 PM",
    lastMaintenance: "2024-02-01",
    speed: 50,
    nextStop: "Muzaffarnagar",
    routeStops: ["Meerut", "Muzaffarnagar", "Saharanpur", "Roorkee", "Haridwar"],
    registrationDate: "2020-06-12",
    insuranceExpiry: "2025-06-11",
    fitnessExpiry: "2025-12-01",
  },
  {
    id: "7",
    busNo: "DL1P MN 3456",
    route: "Delhi to Agra",
    status: "Ready to Go",
    location: "Depot",
    eta: "0 mins",
    coordinates: [27.1767, 78.0081],
    capacity: 50,
    currentPassengers: 0,
    driverName: "Rohit Verma",
    conductorName: "Anil Yadav",
    mainStation: "Delhi ISBT",
    departureTime: "09:30 AM",
    arrivalTime: "12:30 PM",
    lastMaintenance: "2024-03-05",
    speed: 0,
    nextStop: "Faridabad",
    routeStops: ["Delhi", "Faridabad", "Palwal", "Mathura", "Agra"],
    registrationDate: "2021-03-18",
    insuranceExpiry: "2026-03-17",
    fitnessExpiry: "2026-06-20",
  },
  {
    id: "8",
    busNo: "HR26 OP 4567",
    route: "Gurgaon to Jaipur",
    status: "On the way",
    location: "On Route",
    eta: "7 mins",
    coordinates: [26.9124, 75.7873],
    capacity: 45,
    currentPassengers: 30,
    driverName: "Vikram Singh",
    conductorName: "Sanjay Yadav",
    mainStation: "Gurgaon Bus Stand",
    departureTime: "08:00 AM",
    arrivalTime: "12:00 PM",
    lastMaintenance: "2024-01-25",
    speed: 48,
    nextStop: "Sohna",
    routeStops: ["Gurgaon", "Sohna", "Alwar", "Behror", "Jaipur"],
    registrationDate: "2020-09-12",
    insuranceExpiry: "2025-09-11",
    fitnessExpiry: "2025-12-15",
  },
  {
    id: "9",
    busNo: "UP16 QR 5678",
    route: "Noida to Mathura",
    status: "Ready to Go",
    location: "Depot",
    eta: "0 mins",
    coordinates: [27.4924, 77.6737],
    capacity: 40,
    currentPassengers: 0,
    driverName: "Rakesh Sharma",
    conductorName: "Sunil Kumar",
    mainStation: "Noida Bus Stand",
    departureTime: "09:15 AM",
    arrivalTime: "11:45 AM",
    lastMaintenance: "2024-02-18",
    speed: 0,
    nextStop: "Greater Noida",
    routeStops: ["Noida", "Greater Noida", "Bulandshahr", "Aligarh", "Mathura"],
    registrationDate: "2019-11-20",
    insuranceExpiry: "2025-11-19",
    fitnessExpiry: "2025-06-20",
  },
  {
    id: "10",
    busNo: "CH01 ST 6789",
    route: "Chandigarh to Manali",
    status: "On the way",
    location: "On Route",
    eta: "12 mins",
    coordinates: [32.2396, 77.1887],
    capacity: 45,
    currentPassengers: 35,
    driverName: "Ankit Verma",
    conductorName: "Rahul Sharma",
    mainStation: "Chandigarh Bus Stand",
    departureTime: "07:30 AM",
    arrivalTime: "01:00 PM",
    lastMaintenance: "2024-03-01",
    speed: 55,
    nextStop: "Ambala",
    routeStops: ["Chandigarh", "Ambala", "Kurukshetra", "Mandi", "Manali"],
    registrationDate: "2021-07-10",
    insuranceExpiry: "2026-07-09",
    fitnessExpiry: "2026-12-20",
  },
]


export const mockRoutes = [
  { id: 1, name: "Meerut to Delhi", stops: ["Meerut Bus Stand", "Ghaziabad", "Anand Vihar", "Delhi ISBT"] },
  { id: 2, name: "Delhi to Haridwar", stops: ["Delhi ISBT", "Ghaziabad", "Meerut", "Roorkee", "Haridwar"] },
  { id: 3, name: "Chandigarh to Shimla", stops: ["Chandigarh Bus Stand", "Panchkula", "Kalka", "Solan", "Shimla"] },
  { id: 4, name: "Ludhiana to Amritsar", stops: ["Ludhiana Bus Stand", "Khanna", "Doraha", "Tarn Taran", "Amritsar"] },
  {
    id: 5,
    name: "Jalandhar to Pathankot",
    stops: ["Jalandhar City", "Nakodar", "Hoshiarpur", "Mukerian", "Pathankot"],
  },
  { id: 6, name: "Meerut to Haridwar", stops: ["Meerut", "Muzaffarnagar", "Saharanpur", "Roorkee", "Haridwar"] },
  { id: 7, name: "Delhi to Agra", stops: ["Delhi", "Faridabad", "Palwal", "Mathura", "Agra"] },
  { id: 8, name: "Gurgaon to Jaipur", stops: ["Gurgaon", "Sohna", "Alwar", "Behror", "Jaipur"] },
  { id: 9, name: "Noida to Mathura", stops: ["Noida", "Greater Noida", "Bulandshahr", "Aligarh", "Mathura"] },
  { id: 10, name: "Chandigarh to Manali", stops: ["Chandigarh", "Ambala", "Kurukshetra", "Mandi", "Manali"] },
]

export const getAllDestinations = () => {
  const destinations = new Set<string>()
  mockRoutes.forEach((route) => {
    const [from, to] = route.name.split(" to ")
    destinations.add(from)
    destinations.add(to)
  })
  return Array.from(destinations).sort()
}

export const searchByDestination = (from: string, to: string) => {
  return mockBuses.filter((bus) => {
    const route = bus.route.toLowerCase()
    const fromLower = from.toLowerCase()
    const toLower = to.toLowerCase()

    // Check if route contains both destinations in correct order
    return route.includes(fromLower) && route.includes(toLower) && route.indexOf(fromLower) < route.indexOf(toLower)
  })
}

export const addBus = (bus: Omit<Bus, "id">) => {
  const newBus = { ...bus, id: Date.now().toString() }
  mockBuses.push(newBus)
  return newBus
}

export const updateBusStatus = (busId: string, status: Bus["status"], problemDescription?: string) => {
  const bus = mockBuses.find((b) => b.id === busId)
  if (bus) {
    bus.status = status
    if (problemDescription) {
      bus.problemDescription = problemDescription
    } else {
      delete bus.problemDescription
    }
    return bus
  }
  return null
}

export const getBusById = (busId: string) => {
  return mockBuses.find((b) => b.id === busId)
}

export const getActiveBuses = () => {
  return mockBuses.filter((bus) => bus.status === "On the way" || bus.status === "Ready to Go")
}

export const getInactiveBuses = () => {
  return mockBuses.filter(
    (bus) =>
      bus.status === "Not Active" ||
      bus.status === "Under Maintenance" ||
      bus.status === "Engine Problem" ||
      bus.status === "Brake Issue" ||
      bus.status === "AC Problem" ||
      bus.status === "Tire Problem",
  )
}
