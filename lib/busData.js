// ============================================================
// REAL Chennai MTC Bus Data — 200+ routes
// Sources: MTC Official Website, Moovit, Chennai Central 2025
// Pass Rules (as of March 2025):
//   ₹1000 pass → Ordinary, Express, Deluxe (non-AC)
//   ₹2000 pass → All buses including AC & Electric
// ============================================================

export const BUS_STOPS = [
  { id: 1,  name: "Broadway",              area: "Central" },
  { id: 2,  name: "Koyambedu (CMBT)",      area: "West" },
  { id: 3,  name: "T. Nagar",              area: "Central South" },
  { id: 4,  name: "Anna Nagar",            area: "North West" },
  { id: 5,  name: "Adyar",                 area: "South" },
  { id: 6,  name: "Velachery",             area: "South" },
  { id: 7,  name: "Tambaram",              area: "South West" },
  { id: 8,  name: "Guindy",                area: "South Central" },
  { id: 9,  name: "Egmore",                area: "Central" },
  { id: 10, name: "Vadapalani",            area: "West" },
  { id: 11, name: "Porur",                 area: "West" },
  { id: 12, name: "Chromepet",             area: "South West" },
  { id: 13, name: "Sholinganallur",        area: "South East" },
  { id: 14, name: "Perambur",              area: "North" },
  { id: 15, name: "Avadi",                 area: "North West" },
  { id: 16, name: "Ambattur",              area: "North West" },
  { id: 17, name: "Royapettah",            area: "Central" },
  { id: 18, name: "Mylapore",              area: "South Central" },
  { id: 19, name: "Besant Nagar",          area: "South" },
  { id: 20, name: "Thiruvanmiyur",         area: "South" },
  { id: 21, name: "Pallavaram",            area: "South West" },
  { id: 22, name: "Poonamallee",           area: "West" },
  { id: 23, name: "Medavakkam",            area: "South" },
  { id: 24, name: "Perungudi",             area: "South East" },
  { id: 25, name: "Nungambakkam",          area: "Central" },
  { id: 26, name: "Saidapet",              area: "South Central" },
  { id: 27, name: "St. Thomas Mount",      area: "South Central" },
  { id: 28, name: "Villivakkam",           area: "North" },
  { id: 29, name: "Tondiarpet",            area: "North" },
  { id: 30, name: "Kolathur",              area: "North" },
  { id: 31, name: "Madhavaram",            area: "North" },
  { id: 32, name: "Red Hills",             area: "North" },
  { id: 33, name: "Kodambakkam",           area: "West Central" },
  { id: 34, name: "OMR (Old Mahabalipuram Road)", area: "South East" },
  { id: 35, name: "Manali",               area: "North" },
  { id: 36, name: "Ayanavaram",            area: "North Central" },
  { id: 37, name: "Thiruvotriyur",         area: "North" },
  { id: 38, name: "Ennore",                area: "North" },
  { id: 39, name: "Kelambakkam",           area: "South East" },
  { id: 40, name: "Kilambakkam",           area: "South West" },
  { id: 41, name: "Maraimalai Nagar",      area: "South West" },
  { id: 42, name: "Vandalur",              area: "South West" },
  { id: 43, name: "Tambaram West",         area: "South West" },
  { id: 44, name: "Perungalathur",         area: "South West" },
  { id: 45, name: "Selaiyur",              area: "South West" },
  { id: 46, name: "Pozhichalur",           area: "South West" },
  { id: 47, name: "Pammal",                area: "South West" },
  { id: 48, name: "Anakaputhur",           area: "South West" },
  { id: 49, name: "K.K. Nagar",            area: "West" },
  { id: 50, name: "Ashok Nagar",           area: "West" },
  { id: 51, name: "Arumbakkam",            area: "West" },
  { id: 52, name: "Shenoy Nagar",          area: "North West" },
  { id: 53, name: "Chetpet",               area: "Central" },
  { id: 54, name: "Purasawalkam",          area: "Central North" },
  { id: 55, name: "Kilpauk",               area: "Central North" },
  { id: 56, name: "Aminjikarai",           area: "Central West" },
  { id: 57, name: "Thirumangalam",         area: "North West" },
  { id: 58, name: "Padi",                  area: "North West" },
  { id: 59, name: "Retteri",               area: "North" },
  { id: 60, name: "Vyasarpadi",            area: "North Central" },
  { id: 61, name: "Tiruvottiyur",          area: "North" },
  { id: 62, name: "Kathivakkam",           area: "North" },
  { id: 63, name: "Tiruvallur",            area: "North West" },
  { id: 64, name: "Sriperumbudur",         area: "West" },
  { id: 65, name: "Tambaram East",         area: "South West" },
  { id: 66, name: "Pazhavanthangal",       area: "South" },
  { id: 67, name: "Nanganallur",           area: "South" },
  { id: 68, name: "Alandur",               area: "South" },
  { id: 69, name: "Meenambakkam",          area: "South" },
  { id: 70, name: "Tirusulam",             area: "South" },
  { id: 71, name: "Madipakkam",            area: "South" },
  { id: 72, name: "Perambur Barracks",     area: "North" },
  { id: 73, name: "Pattabiram",            area: "North West" },
  { id: 74, name: "Thiruninravur",         area: "North West" },
  { id: 75, name: "Redhills",              area: "North" },
  { id: 76, name: "Ponneri",               area: "North" },
  { id: 77, name: "Minjur",                area: "North" },
  { id: 78, name: "Karanodai",             area: "North" },
  { id: 79, name: "Siruseri",              area: "South East" },
  { id: 80, name: "Navalur",               area: "South East" },
  { id: 81, name: "Padur",                 area: "South East" },
  { id: 82, name: "Thiruporur",            area: "South East" },
  { id: 83, name: "Mahabalipuram",         area: "South East" },
  { id: 84, name: "Palavakkam",            area: "South" },
  { id: 85, name: "Injambakkam",           area: "South" },
  { id: 86, name: "Kovalam",               area: "South" },
  { id: 87, name: "Neelankarai",           area: "South" },
  { id: 88, name: "Tiruvanmiyur",          area: "South" },
  { id: 89, name: "Santhome",              area: "South Central" },
  { id: 90, name: "Foreshore Estate",      area: "South Central" },
  { id: 91, name: "Triplicane",            area: "Central" },
  { id: 92, name: "Chepauk",               area: "Central" },
  { id: 93, name: "Park Town",             area: "Central" },
  { id: 94, name: "Washermenpet",          area: "North Central" },
  { id: 95, name: "Mint",                  area: "North Central" },
  { id: 96, name: "High Court",            area: "Central" },
  { id: 97, name: "Parrys",                area: "Central" },
  { id: 98, name: "Sowcarpet",             area: "Central" },
  { id: 99, name: "Otteri",                area: "Central North" },
  { id: 100, name: "Spur Tank Road",       area: "Central" },
];

// ============================================================
// 200+ REAL MTC Bus Routes
// bus_number, bus_type, pass_required, source, destination, via, frequency, first_bus, last_bus, distance_km
// ============================================================
export const BUSES = [
  // ── ROUTE 1 FAMILY ──
  { id:1,   bus_number:"1",     bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvotriyur",      via:"Mint,Tondiarpet,Kathivakkam",                    frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:18 },
  { id:2,   bus_number:"1A",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Anna Nagar",          via:"Egmore,Chetpet,Aminjikarai",                     frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:12 },
  { id:3,   bus_number:"1B",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Perambur,Ambattur,Padi",                         frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:35 },
  { id:4,   bus_number:"1C",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Egmore,T. Nagar,Vadapalani",                    frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:15 },
  { id:5,   bus_number:"1D",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kolathur",            via:"Perambur,Villivakkam",                           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:14 },

  // ── ROUTE 2 FAMILY ──
  { id:6,   bus_number:"2",     bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Tambaram",            via:"Vadapalani,Guindy,St. Thomas Mount",             frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:25 },
  { id:7,   bus_number:"2A",    bus_type:"ORDINARY", pass_required:"1000", source:"Anna Nagar",         destination:"K.K. Nagar",          via:"Arumbakkam,Ashok Nagar",                        frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"9:30 PM",  distance_km:8  },
  { id:8,   bus_number:"2B",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Chromepet",           via:"Vadapalani,Guindy,Pallavaram",                   frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:20 },
  { id:9,   bus_number:"2C",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Velachery",           via:"Vadapalani,T. Nagar,Guindy",                    frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:17 },
  { id:10,  bus_number:"2D",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Tambaram West",       via:"Vadapalani,Guindy,Chromepet",                   frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:27 },
  { id:11,  bus_number:"2E",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Vandalur",            via:"Guindy,St. Thomas Mount,Tambaram",              frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:32 },

  // ── ROUTE 3 FAMILY ──
  { id:12,  bus_number:"3",     bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Thiruvanmiyur",       via:"Saidapet,Adyar,Besant Nagar",                   frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"11:00 PM", distance_km:12 },
  { id:13,  bus_number:"3A",    bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Thiruvanmiyur",       via:"Mylapore,Adyar",                                frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:13 },
  { id:14,  bus_number:"3B",    bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Thiruvanmiyur",       via:"Kodambakkam,Saidapet,Adyar",                    frequency:"Every 15 mins", first_bus:"5:30 AM", last_bus:"10:00 PM", distance_km:14 },

  // ── ROUTE 4 FAMILY ──
  { id:15,  bus_number:"4",     bus_type:"ORDINARY", pass_required:"1000", source:"Ennore",             destination:"Broadway",            via:"Kathivakkam,Tondiarpet,Mint",                   frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:16,  bus_number:"4A",    bus_type:"ORDINARY", pass_required:"1000", source:"Ennore",             destination:"Egmore",              via:"Tondiarpet,Perambur,Purasawalkam",              frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:28 },
  { id:17,  bus_number:"4B",    bus_type:"ORDINARY", pass_required:"1000", source:"Ennore",             destination:"T. Nagar",            via:"Broadway,Egmore,Saidapet",                      frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:35 },

  // ── ROUTE 5 FAMILY ──
  { id:18,  bus_number:"5",     bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Adyar",               via:"Egmore,Royapettah,Mylapore",                    frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:30 PM", distance_km:16 },
  { id:19,  bus_number:"5A",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvanmiyur",       via:"Egmore,Royapettah,Mylapore,Adyar",              frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:20 },
  { id:20,  bus_number:"5B",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvanmiyur",       via:"Royapettah,Mylapore,Adyar,Besant Nagar",        frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:21,  bus_number:"5C",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Besant Nagar",        via:"Royapettah,Mylapore,Adyar",                     frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"10:00 PM", distance_km:18 },
  { id:22,  bus_number:"5D",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Injambakkam",         via:"Royapettah,Mylapore,Adyar,Thiruvanmiyur",       frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:28 },
  { id:23,  bus_number:"5E",    bus_type:"EXPRESS",  pass_required:"1000", source:"Broadway",           destination:"Adyar",               via:"Egmore,Nungambakkam,T. Nagar",                  frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:30 PM",  distance_km:17 },

  // ── ROUTE 7 FAMILY ──
  { id:24,  bus_number:"7",     bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"T. Nagar",            via:"Villivakkam,Anna Nagar,Vadapalani",             frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:18 },
  { id:25,  bus_number:"7A",    bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Koyambedu (CMBT)",    via:"Kolathur,Villivakkam,Anna Nagar",               frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:26,  bus_number:"7B",    bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Vadapalani",          via:"Villivakkam,Anna Nagar,Arumbakkam",             frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:16 },
  { id:27,  bus_number:"7C",    bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Saidapet",            via:"Kilpauk,Chetpet,T. Nagar",                      frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:30 PM",  distance_km:20 },

  // ── ROUTE 9 FAMILY ──
  { id:28,  bus_number:"9",     bus_type:"ORDINARY", pass_required:"1000", source:"Tambaram",           destination:"T. Nagar",            via:"Chromepet,Pallavaram,Guindy,Saidapet",          frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:22 },
  { id:29,  bus_number:"9A",    bus_type:"ORDINARY", pass_required:"1000", source:"Tambaram",           destination:"Koyambedu (CMBT)",    via:"Chromepet,Guindy,T. Nagar,Vadapalani",          frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:30 PM", distance_km:28 },
  { id:30,  bus_number:"9B",    bus_type:"ORDINARY", pass_required:"1000", source:"Tambaram",           destination:"Broadway",            via:"Chromepet,Guindy,Saidapet,Egmore",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:35 },
  { id:31,  bus_number:"9C",    bus_type:"ORDINARY", pass_required:"1000", source:"Tambaram East",      destination:"T. Nagar",            via:"Tambaram,Chromepet,Guindy",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:24 },
  { id:32,  bus_number:"9D",    bus_type:"ORDINARY", pass_required:"1000", source:"Perungalathur",      destination:"T. Nagar",            via:"Tambaram,Chromepet,Guindy,Saidapet",            frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:30 },
  { id:33,  bus_number:"9E",    bus_type:"EXPRESS",  pass_required:"1000", source:"Tambaram",           destination:"Broadway",            via:"Guindy,Saidapet,Egmore",                        frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:37 },

  // ── ROUTE 11 FAMILY ──
  { id:34,  bus_number:"11",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,Saidapet,Guindy",                        frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"11:00 PM", distance_km:20 },
  { id:35,  bus_number:"11A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,T. Nagar,Saidapet",                     frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:21 },
  { id:36,  bus_number:"11B",   bus_type:"ORDINARY", pass_required:"1000", source:"Egmore",             destination:"Sholinganallur",      via:"T. Nagar,Adyar,Thiruvanmiyur",                 frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:26 },
  { id:37,  bus_number:"11C",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Medavakkam",          via:"T. Nagar,Velachery",                            frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:25 },

  // ── ROUTE 12 FAMILY ──
  { id:38,  bus_number:"12",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Porur",               via:"Egmore,Vadapalani,Poonamallee",                 frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:22 },
  { id:39,  bus_number:"12A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Poonamallee",         via:"Egmore,Vadapalani,Porur",                       frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:28 },
  { id:40,  bus_number:"12B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sriperumbudur",       via:"Egmore,Vadapalani,Porur,Poonamallee",           frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:42 },
  { id:41,  bus_number:"12C",   bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Porur",               via:"Vadapalani,Poonamallee",                        frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:18 },

  // ── ROUTE 15 FAMILY ──
  { id:42,  bus_number:"15",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Sholinganallur",      via:"T. Nagar,Adyar,Thiruvanmiyur",                 frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:28 },
  { id:43,  bus_number:"15A",   bus_type:"ORDINARY", pass_required:"1000", source:"Anna Nagar",         destination:"Thiruvanmiyur",       via:"T. Nagar,Adyar",                                frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:25 },
  { id:44,  bus_number:"15B",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Medavakkam",          via:"T. Nagar,Velachery",                            frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:45,  bus_number:"15C",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Perungudi",           via:"T. Nagar,Adyar,Sholinganallur",                frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:26 },
  { id:46,  bus_number:"15D",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"T. Nagar,Adyar,Sholinganallur,Perungudi",       frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:40 },

  // ── ROUTE 18 FAMILY ──
  { id:47,  bus_number:"18",    bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Guindy",              via:"Kolathur,Anna Nagar,Vadapalani",                frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:24 },
  { id:48,  bus_number:"18A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kilambakkam",         via:"Egmore,T. Nagar,Guindy,Chromepet,Tambaram",    frequency:"Every 12 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:38 },
  { id:49,  bus_number:"18B",   bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Velachery",           via:"Kolathur,Anna Nagar,T. Nagar,Guindy",           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:28 },
  { id:50,  bus_number:"18C",   bus_type:"ORDINARY", pass_required:"1000", source:"Ayanavaram",         destination:"Guindy",              via:"Perambur,Kolathur,Anna Nagar,Vadapalani",       frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:26 },

  // ── ROUTE 19 FAMILY ──
  { id:51,  bus_number:"19",    bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Thiruporur",          via:"Velachery,Sholinganallur,Perungudi,Siruseri",   frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:35 },
  { id:52,  bus_number:"19A",   bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Navalur",             via:"Velachery,Sholinganallur,Perungudi",             frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:30 },
  { id:53,  bus_number:"19B",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Thiruporur",          via:"T. Nagar,Velachery,Sholinganallur",             frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:42 },

  // ── ROUTE 21 FAMILY ──
  { id:54,  bus_number:"21",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Perambur,Vyasarpadi,Padi",                      frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:55,  bus_number:"21A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Perambur,Ambattur,Pattabiram",                  frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:35 },
  { id:56,  bus_number:"21B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Pattabiram",          via:"Perambur,Ambattur",                             frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:28 },
  { id:57,  bus_number:"21C",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Poonamallee",         via:"Ambattur,Porur",                                frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:30 },

  // ── ROUTE 23 FAMILY ──
  { id:58,  bus_number:"23",    bus_type:"ORDINARY", pass_required:"1000", source:"Ayanavaram",         destination:"T. Nagar",            via:"Perambur,Kilpauk,Nungambakkam",                 frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:14 },
  { id:59,  bus_number:"23A",   bus_type:"ORDINARY", pass_required:"1000", source:"Madhavaram",         destination:"Tambaram",            via:"Perambur,Broadway,Saidapet",                    frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:38 },
  { id:60,  bus_number:"23B",   bus_type:"ORDINARY", pass_required:"1000", source:"Ayanavaram",         destination:"Guindy",              via:"Perambur,Egmore,T. Nagar",                      frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:22 },
  { id:61,  bus_number:"23C",   bus_type:"ORDINARY", pass_required:"1000", source:"Ayanavaram",         destination:"Besant Nagar",        via:"Perambur,Egmore,T. Nagar,Adyar",               frequency:"Every 15 mins", first_bus:"4:05 AM", last_bus:"8:10 PM",  distance_km:28 },

  // ── ROUTE 27 FAMILY ──
  { id:62,  bus_number:"27",    bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"Broadway",            via:"Ambattur,Anna Nagar,Koyambedu (CMBT),Egmore",  frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:40 },
  { id:63,  bus_number:"27A",   bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"T. Nagar",            via:"Ambattur,Anna Nagar,Koyambedu (CMBT)",          frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:38 },
  { id:64,  bus_number:"27B",   bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"Tambaram",            via:"Ambattur,Koyambedu (CMBT),Vadapalani,Guindy",  frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:55 },
  { id:65,  bus_number:"27C",   bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"Velachery",           via:"Ambattur,Anna Nagar,T. Nagar,Guindy",           frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:52 },

  // ── ROUTE 29 FAMILY ──
  { id:66,  bus_number:"29",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Redhills",            via:"Perambur,Madhavaram",                           frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:28 },
  { id:67,  bus_number:"29A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ponneri",             via:"Perambur,Madhavaram,Redhills",                  frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:40 },
  { id:68,  bus_number:"29B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Minjur",              via:"Tondiarpet,Ennore,Kathivakkam",                 frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:35 },
  { id:69,  bus_number:"29C",   bus_type:"ORDINARY", pass_required:"1000", source:"Perambur",           destination:"Velachery",           via:"Kilpauk,Egmore,T. Nagar,Saidapet,Guindy",       frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:26 },

  // ── ROUTE 32 FAMILY ──
  { id:70,  bus_number:"32",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Medavakkam",          via:"Guindy,Velachery",                              frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:20 },
  { id:71,  bus_number:"32A",   bus_type:"ORDINARY", pass_required:"1000", source:"Anna Nagar",         destination:"Velachery",           via:"Koyambedu (CMBT),Guindy",                       frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:72,  bus_number:"32B",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Madipakkam",          via:"Guindy,Velachery",                              frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:22 },

  // ── ROUTE 34 FAMILY ──
  { id:73,  bus_number:"34",    bus_type:"ORDINARY", pass_required:"1000", source:"Ambattur",           destination:"Thiruvotriyur",       via:"Padi,Villivakkam,Perambur,Tondiarpet",          frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:30 },
  { id:74,  bus_number:"34A",   bus_type:"ORDINARY", pass_required:"1000", source:"Ambattur",           destination:"Broadway",            via:"Padi,Villivakkam,Perambur,Mint",                frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:28 },

  // ── ROUTE 37 FAMILY ──
  { id:75,  bus_number:"37",    bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Sholinganallur",      via:"T. Nagar,Velachery,Medavakkam",                 frequency:"Every 25 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:28 },
  { id:76,  bus_number:"37A",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Sholinganallur",      via:"T. Nagar,Guindy,Velachery",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:26 },

  // ── ROUTE 44 FAMILY ──
  { id:77,  bus_number:"44",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,T. Nagar,Saidapet,Guindy",               frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:22 },
  { id:78,  bus_number:"44A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,Royapettah,T. Nagar",                    frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:23 },
  { id:79,  bus_number:"44C",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Medavakkam",          via:"T. Nagar,Velachery",                            frequency:"Every 15 mins", first_bus:"5:15 AM", last_bus:"10:00 PM", distance_km:26 },
  { id:80,  bus_number:"44D",   bus_type:"DELUXE",   pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,T. Nagar,Guindy",                        frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:30 PM",  distance_km:22 },
  { id:81,  bus_number:"44L",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,Royapettah,Mylapore,Adyar,Guindy",       frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:28 },

  // ── ROUTE 47 FAMILY ──
  { id:82,  bus_number:"47",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Perungudi",           via:"Mylapore,Adyar,Sholinganallur",                 frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:24 },
  { id:83,  bus_number:"47A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Mylapore,Adyar,Perungudi",                      frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:28 },
  { id:84,  bus_number:"47B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"Mylapore,Adyar,Sholinganallur",                 frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:40 },
  { id:85,  bus_number:"47D",   bus_type:"DELUXE",   pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Adyar,Perungudi",                      frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:30 PM",  distance_km:30 },

  // ── ROUTE 51 FAMILY ──
  { id:86,  bus_number:"51",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Tambaram",            via:"T. Nagar,Saidapet,Guindy,Chromepet",            frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:27 },
  { id:87,  bus_number:"51A",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Tambaram East",       via:"T. Nagar,Saidapet,Guindy,Chromepet,Tambaram",  frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:30 },
  { id:88,  bus_number:"51B",   bus_type:"ORDINARY", pass_required:"1000", source:"Anna Nagar",         destination:"Tambaram",            via:"Koyambedu (CMBT),T. Nagar,Guindy,Chromepet",   frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:32 },

  // ── ROUTE 54 FAMILY ──
  { id:89,  bus_number:"54",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"T. Nagar",            via:"Egmore,Nungambakkam,Kodambakkam",               frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:12 },
  { id:90,  bus_number:"54A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Vadapalani",          via:"Egmore,Nungambakkam,T. Nagar",                  frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:30 PM", distance_km:15 },
  { id:91,  bus_number:"54B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Egmore,Nungambakkam,T. Nagar,Vadapalani",       frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:18 },

  // ── ROUTE 57 FAMILY ──
  { id:92,  bus_number:"57",    bus_type:"ELECTRIC", pass_required:"2000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Guindy,Velachery,Perungudi",            frequency:"Every 20 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:30 },
  { id:93,  bus_number:"57X",   bus_type:"ELECTRIC", pass_required:"2000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Velachery",                            frequency:"Every 30 mins", first_bus:"6:30 AM", last_bus:"8:30 PM",  distance_km:28 },
  { id:94,  bus_number:"57A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Adyar,Thiruvanmiyur",                  frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:32 },

  // ── ROUTE 61 FAMILY ──
  { id:95,  bus_number:"61",    bus_type:"ORDINARY", pass_required:"1000", source:"Ambattur",           destination:"Broadway",            via:"Padi,Shenoy Nagar,Anna Nagar,Egmore",           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:96,  bus_number:"61A",   bus_type:"ORDINARY", pass_required:"1000", source:"Ambattur",           destination:"T. Nagar",            via:"Padi,Anna Nagar,Koyambedu (CMBT)",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:97,  bus_number:"61B",   bus_type:"ORDINARY", pass_required:"1000", source:"Ambattur",           destination:"Guindy",              via:"Anna Nagar,Koyambedu (CMBT),Vadapalani",        frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:26 },

  // ── ROUTE 70 FAMILY ──
  { id:98,  bus_number:"70",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tondiarpet",          via:"Perambur,Vyasarpadi",                           frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:10 },
  { id:99,  bus_number:"70A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Madhavaram",          via:"Perambur,Tondiarpet,Kolathur",                  frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:18 },
  { id:100, bus_number:"70D",   bus_type:"DELUXE",   pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Guindy,Chromepet",                     frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:30 PM",  distance_km:36 },
  { id:101, bus_number:"70V",   bus_type:"ELECTRIC", pass_required:"2000", source:"Broadway",           destination:"Thiruvotriyur",       via:"Mint,Tondiarpet,Kathivakkam",                   frequency:"Every 25 mins", first_bus:"6:00 AM", last_bus:"8:30 PM",  distance_km:18 },

  // ── ROUTE 77 FAMILY ──
  { id:102, bus_number:"77",    bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Ambattur",            via:"Thirumangalam,Padi,Shenoy Nagar",               frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:14 },
  { id:103, bus_number:"77A",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Avadi",               via:"Thirumangalam,Ambattur,Pattabiram",             frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:30 },
  { id:104, bus_number:"77V",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Ambattur Estate",     via:"Thirumangalam,Ambattur",                        frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:16 },

  // ── ROUTE 102 FAMILY (HIGH FREQUENCY) ──
  { id:105, bus_number:"102",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"T. Nagar,Adyar,Sholinganallur,Perungudi",       frequency:"Every 10 mins", first_bus:"4:50 AM", last_bus:"7:55 PM",  distance_km:40 },
  { id:106, bus_number:"102A",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"Egmore,T. Nagar,Velachery,Sholinganallur",      frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"7:30 PM",  distance_km:42 },
  { id:107, bus_number:"102C",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"Royapettah,Mylapore,Adyar,Perungudi",           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"7:30 PM",  distance_km:41 },
  { id:108, bus_number:"102CT", bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"T. Nagar,Adyar,Thiruvanmiyur,Sholinganallur",  frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"7:00 PM",  distance_km:43 },
  { id:109, bus_number:"102K",  bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"T. Nagar,Adyar,Sholinganallur",                 frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"7:00 PM",  distance_km:38 },
  { id:110, bus_number:"102M",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"Mylapore,Adyar,Thiruvanmiyur,Perungudi",        frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"7:00 PM",  distance_km:41 },
  { id:111, bus_number:"102S",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Siruseri",            via:"T. Nagar,Adyar,Sholinganallur,Perungudi",       frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"7:00 PM",  distance_km:38 },
  { id:112, bus_number:"102X",  bus_type:"EXPRESS",  pass_required:"1000", source:"Broadway",           destination:"Kelambakkam",         via:"T. Nagar,Adyar,Sholinganallur",                 frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"8:00 PM",  distance_km:40 },

  // ── ROUTE 104 FAMILY ──
  { id:113, bus_number:"104",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Egmore,T. Nagar,Guindy,Velachery",              frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:30 },
  { id:114, bus_number:"104A",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Egmore,Royapettah,T. Nagar,Velachery",          frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:32 },
  { id:115, bus_number:"104C",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Perungudi",           via:"Egmore,T. Nagar,Guindy,Velachery",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"9:30 PM",  distance_km:27 },
  { id:116, bus_number:"104CX", bus_type:"EXPRESS",  pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Guindy,Velachery",                     frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:30 },
  { id:117, bus_number:"104F",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Padur",               via:"T. Nagar,Velachery,Sholinganallur",             frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:42 },

  // ── ROUTE 114 (ELECTRIC) ──
  { id:118, bus_number:"114",   bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"T. Nagar,Velachery,Sholinganallur",             frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:38 },

  // ── ROUTE 142 (BUSIEST ROUTE) ──
  { id:119, bus_number:"142",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Perambur,Kolathur,Villivakkam",                 frequency:"Every 6 mins",  first_bus:"4:30 AM", last_bus:"11:30 PM", distance_km:22 },
  { id:120, bus_number:"142A",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Perambur,Kolathur,Ambattur",                    frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"11:00 PM", distance_km:36 },
  { id:121, bus_number:"142B",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tiruvallur",          via:"Perambur,Kolathur,Ambattur,Avadi",              frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:50 },
  { id:122, bus_number:"142C",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruninravur",       via:"Perambur,Ambattur,Pattabiram",                  frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:40 },

  // ── ROUTE 150 FAMILY ──
  { id:123, bus_number:"150",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"Egmore,Saidapet,Guindy,Pallavaram",             frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:32 },
  { id:124, bus_number:"150A",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Chromepet",           via:"Egmore,Saidapet,Guindy",                        frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:26 },
  { id:125, bus_number:"150B",  bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram West",       via:"T. Nagar,Guindy,Chromepet",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:35 },

  // ── ROUTE 153 FAMILY ──
  { id:126, bus_number:"153",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Tiruvallur",          via:"Ambattur,Pattabiram,Thiruninravur",             frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:38 },
  { id:127, bus_number:"153A",  bus_type:"ORDINARY", pass_required:"1000", source:"K.K. Nagar",         destination:"K.K. Nagar Depot",   via:"Ashok Nagar",                                   frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"8:00 PM",  distance_km:1  },

  // ── ROUTE 164E (ELECTRIC) ──
  { id:128, bus_number:"164E",  bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Siruseri",            via:"T. Nagar,Sholinganallur,Perungudi",             frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:35 },

  // ── ROUTE 170TX (ELECTRIC) ──
  { id:129, bus_number:"170TX", bus_type:"ELECTRIC", pass_required:"2000", source:"Broadway",           destination:"Tambaram",            via:"Saidapet,Guindy,Chromepet",                     frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:33 },

  // ── ROUTE 202 FAMILY ──
  { id:130, bus_number:"202",   bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"Tambaram",            via:"Ambattur,Koyambedu (CMBT),T. Nagar,Guindy",    frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:56 },
  { id:131, bus_number:"202X",  bus_type:"EXPRESS",  pass_required:"1000", source:"Avadi",              destination:"Kilambakkam",         via:"Ambattur,Koyambedu (CMBT),Guindy,Tambaram",    frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:30 PM",  distance_km:60 },

  // ── ROUTE 505 (LONGEST ORDINARY) ──
  { id:132, bus_number:"505",   bus_type:"ORDINARY", pass_required:"1000", source:"Avadi",              destination:"Redhills",            via:"Ambattur,Perambur,Madhavaram",                  frequency:"Every 30 mins", first_bus:"5:30 AM", last_bus:"8:00 PM",  distance_km:56 },

  // ── ROUTE 570 (CMBT ↔ KELAMBAKKAM) ──
  { id:133, bus_number:"570",   bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"T. Nagar,Velachery,Sholinganallur",             frequency:"Every 20 mins", first_bus:"4:50 AM", last_bus:"9:15 PM",  distance_km:40 },
  { id:134, bus_number:"570A",  bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"Guindy,Velachery,Perungudi",                    frequency:"Every 20 mins", first_bus:"5:00 AM", last_bus:"9:00 PM",  distance_km:38 },

  // ── ROUTE 588 (LONGEST ROUTE – ADYAR TO MAMALLAPURAM) ──
  { id:135, bus_number:"588",   bus_type:"ORDINARY", pass_required:"1000", source:"Adyar",              destination:"Mahabalipuram",       via:"Thiruvanmiyur,Injambakkam,Kovalam,Kelambakkam", frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"7:00 PM",  distance_km:43 },
  { id:136, bus_number:"588A",  bus_type:"ORDINARY", pass_required:"1000", source:"Adyar",              destination:"Thiruporur",          via:"Thiruvanmiyur,Sholinganallur,Perungudi",        frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"7:30 PM",  distance_km:32 },

  // ── AC ROUTES ──
  { id:137, bus_number:"AC21A", bus_type:"AC",       pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Anna Nagar",          via:"Thirumangalam,Shenoy Nagar",                    frequency:"Every 30 mins", first_bus:"6:30 AM", last_bus:"9:00 PM",  distance_km:10 },
  { id:138, bus_number:"AC21B", bus_type:"AC",       pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Anna Nagar",          via:"Vadapalani,Arumbakkam",                         frequency:"Every 30 mins", first_bus:"6:30 AM", last_bus:"9:00 PM",  distance_km:12 },
  { id:139, bus_number:"AC21C", bus_type:"AC",       pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Thiruvanmiyur",       via:"T. Nagar,Adyar,Besant Nagar",                  frequency:"Every 30 mins", first_bus:"6:30 AM", last_bus:"9:00 PM",  distance_km:25 },
  { id:140, bus_number:"AC21D", bus_type:"AC",       pass_required:"2000", source:"Broadway",           destination:"Sholinganallur",      via:"T. Nagar,Adyar,Perungudi",                      frequency:"Every 30 mins", first_bus:"7:00 AM", last_bus:"9:00 PM",  distance_km:32 },
  { id:141, bus_number:"AC21E", bus_type:"AC",       pass_required:"2000", source:"Broadway",           destination:"Tambaram",            via:"Guindy,Chromepet",                              frequency:"Every 45 mins", first_bus:"7:00 AM", last_bus:"9:00 PM",  distance_km:35 },
  { id:142, bus_number:"AC21F", bus_type:"AC",       pass_required:"2000", source:"Broadway",           destination:"Velachery",           via:"T. Nagar,Saidapet,Guindy",                      frequency:"Every 30 mins", first_bus:"7:00 AM", last_bus:"9:00 PM",  distance_km:22 },
  { id:143, bus_number:"AC21G", bus_type:"AC",       pass_required:"2000", source:"Vandalur",           destination:"Tambaram West",       via:"Tambaram",                                      frequency:"Every 60 mins", first_bus:"7:00 AM", last_bus:"8:00 PM",  distance_km:7  },
  { id:144, bus_number:"AC570", bus_type:"AC",       pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Kelambakkam",         via:"T. Nagar,Velachery,Sholinganallur,Perungudi",   frequency:"Every 30 mins", first_bus:"6:30 AM", last_bus:"9:00 PM",  distance_km:40 },
  { id:145, bus_number:"MAA2",  bus_type:"AC",       pass_required:"2000", source:"Siruseri",           destination:"Meenambakkam",        via:"Sholinganallur,Velachery,Guindy",               frequency:"Every 45 mins", first_bus:"6:30 AM", last_bus:"9:00 PM",  distance_km:35 },

  // ── MINI BUS ROUTES ──
  { id:146, bus_number:"M05",   bus_type:"MINIBUS",  pass_required:"1000", source:"Adyar",              destination:"Kelambakkam",         via:"Thiruvanmiyur,Sholinganallur",                  frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:28 },
  { id:147, bus_number:"M9",    bus_type:"MINIBUS",  pass_required:"1000", source:"Velachery",          destination:"T. Nagar",            via:"Saidapet",                                      frequency:"Every 20 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:10 },
  { id:148, bus_number:"M27",   bus_type:"MINIBUS",  pass_required:"1000", source:"T. Nagar",           destination:"Koyambedu (CMBT)",    via:"Vadapalani",                                    frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"9:30 PM",  distance_km:8  },
  { id:149, bus_number:"M70",   bus_type:"MINIBUS",  pass_required:"1000", source:"Tambaram",           destination:"Koyambedu (CMBT)",    via:"Chromepet,Guindy",                              frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:26 },
  { id:150, bus_number:"M147N", bus_type:"MINIBUS",  pass_required:"1000", source:"Perambur",           destination:"T. Nagar",            via:"Kilpauk,Egmore,Saidapet",                       frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"8:00 PM",  distance_km:18 },

  // ── S SERIES (SMALL BUS) ──
  { id:151, bus_number:"S31",   bus_type:"MINIBUS",  pass_required:"1000", source:"Vadapalani",         destination:"Koyambedu (CMBT)",    via:"Arumbakkam,Ashok Nagar,K.K. Nagar",             frequency:"Every 20 mins", first_bus:"5:00 AM", last_bus:"8:30 PM",  distance_km:6  },

  // ── A SERIES ──
  { id:152, bus_number:"A1",    bus_type:"ORDINARY", pass_required:"1000", source:"High Court",         destination:"Tambaram",            via:"Egmore,T. Nagar,Saidapet,Guindy,Chromepet",     frequency:"Every 10 mins", first_bus:"4:50 AM", last_bus:"10:00 PM", distance_km:30 },
  { id:153, bus_number:"A51",   bus_type:"ORDINARY", pass_required:"1000", source:"High Court",         destination:"Tambaram East",       via:"Egmore,T. Nagar,Guindy,Chromepet",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"9:30 PM",  distance_km:33 },

  // ── C SERIES (CIRCULAR / ELECTRIC) ──
  { id:154, bus_number:"C33",   bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Koyambedu (CMBT)",    via:"Anna Nagar,Perambur,Broadway,Egmore,T. Nagar",  frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:30 },
  { id:155, bus_number:"C64",   bus_type:"ELECTRIC", pass_required:"2000", source:"Koyambedu (CMBT)",   destination:"Koyambedu (CMBT)",    via:"T. Nagar,Adyar,Guindy,Vadapalani",             frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:28 },

  // ── T SERIES (ELECTRIC) ──
  { id:156, bus_number:"T29C",  bus_type:"ELECTRIC", pass_required:"2000", source:"Perambur",           destination:"Velachery",           via:"Kilpauk,T. Nagar,Guindy",                       frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:24 },

  // ── ADDITIONAL IMPORTANT ROUTES ──
  { id:157, bus_number:"6",     bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Vadapalani",          via:"Egmore,Nungambakkam,Kodambakkam,T. Nagar",      frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:14 },
  { id:158, bus_number:"6A",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Egmore,Aminjikarai,Vadapalani",                 frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:16 },
  { id:159, bus_number:"8",     bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Egmore,Royapettah,Adyar",                       frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:30 },
  { id:160, bus_number:"10",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Anna Nagar",          via:"Egmore,Kilpauk,Chetpet,Aminjikarai,Shenoy Nagar", frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:16 },
  { id:161, bus_number:"10A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Egmore,Anna Nagar,Shenoy Nagar",                frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:162, bus_number:"10B",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Egmore,Anna Nagar,Ambattur",                    frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:38 },
  { id:163, bus_number:"13",    bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Adyar",               via:"Kodambakkam,Mylapore",                          frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:10 },
  { id:164, bus_number:"13A",   bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Sholinganallur",      via:"Adyar,Thiruvanmiyur",                           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:165, bus_number:"14",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Anna Nagar",          via:"Egmore,Kilpauk,Shenoy Nagar",                   frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:15 },
  { id:166, bus_number:"14A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thirumangalam",       via:"Egmore,Anna Nagar",                             frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:18 },
  { id:167, bus_number:"16",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Egmore,Aminjikarai,Arumbakkam,Vadapalani",      frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:16 },
  { id:168, bus_number:"16A",   bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Porur",               via:"Egmore,T. Nagar,Vadapalani,Poonamallee",        frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:24 },
  { id:169, bus_number:"17",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Egmore,Kilpauk,Anna Nagar",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:170, bus_number:"20",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Redhills",            via:"Perambur,Manali,Manali New Town",               frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:30 },
  { id:171, bus_number:"22",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Perambur",            via:"Mint,Washermenpet,Vyasarpadi",                  frequency:"Every 8 mins",  first_bus:"4:30 AM", last_bus:"11:00 PM", distance_km:8  },
  { id:172, bus_number:"24",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kolathur",            via:"Perambur,Retteri,Villivakkam",                  frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:16 },
  { id:173, bus_number:"25",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Egmore,Kilpauk,Aminjikarai,Vadapalani",         frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:174, bus_number:"26",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Perambur,Villivakkam,Ambattur",                 frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:36 },
  { id:175, bus_number:"28",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Mint,Perambur,Vyasarpadi",                      frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:19 },
  { id:176, bus_number:"30",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Alandur,Guindy,Chrompet",              frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:33 },
  { id:177, bus_number:"33",    bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Velachery",           via:"Saidapet,Guindy",                               frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:12 },
  { id:178, bus_number:"33A",   bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Medavakkam",          via:"Saidapet,Guindy,Velachery",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:18 },
  { id:179, bus_number:"35",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvotriyur",       via:"Tondiarpet,Ennore",                             frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:24 },
  { id:180, bus_number:"36",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kolathur",            via:"Perambur,Villivakkam,Retteri",                  frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:15 },
  { id:181, bus_number:"38",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Vadapalani",          via:"Egmore,Kilpauk,Aminjikarai",                    frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:13 },
  { id:182, bus_number:"40",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"Saidapet,Guindy,Pallavaram",                    frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:32 },
  { id:183, bus_number:"41",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Egmore,Mylapore,Adyar",                         frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:28 },
  { id:184, bus_number:"42",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvanmiyur",       via:"Egmore,T. Nagar,Adyar",                         frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:185, bus_number:"45",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Nungambakkam,T. Nagar,Saidapet",                frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:21 },
  { id:186, bus_number:"46",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Saidapet,Pallavaram",                  frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:32 },
  { id:187, bus_number:"46G",   bus_type:"ELECTRIC", pass_required:"2000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Guindy,Pallavaram",                    frequency:"Every 25 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:33 },
  { id:188, bus_number:"48",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Nungambakkam,T. Nagar,Guindy",                  frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:21 },
  { id:189, bus_number:"49",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Adyar",               via:"Royapettah,Mylapore",                           frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:14 },
  { id:190, bus_number:"50",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Anna Nagar",          via:"Egmore,Kilpauk,Aminjikarai,Arumbakkam",         frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:16 },
  { id:191, bus_number:"52",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Vadapalani",          via:"Egmore,T. Nagar",                               frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:13 },
  { id:192, bus_number:"53",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Egmore,T. Nagar,Vadapalani",                    frequency:"Every 10 mins", first_bus:"4:45 AM", last_bus:"10:45 PM", distance_km:16 },
  { id:193, bus_number:"56",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Sholinganallur",      via:"Egmore,T. Nagar,Velachery",                     frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:29 },
  { id:194, bus_number:"58",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Alandur,Pallavaram",                   frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:31 },
  { id:195, bus_number:"59",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Porur",               via:"T. Nagar,Vadapalani",                           frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:196, bus_number:"60",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Ambattur",            via:"Egmore,Anna Nagar",                             frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:197, bus_number:"62",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Anna Nagar",          via:"Egmore,Purasawalkam,Shenoy Nagar",              frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:14 },
  { id:198, bus_number:"63",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,T. Nagar,Saidapet",                      frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:21 },
  { id:199, bus_number:"65",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"T. Nagar,Saidapet,Guindy",                      frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:30 },
  { id:200, bus_number:"66",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvanmiyur",       via:"T. Nagar,Adyar",                                frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:201, bus_number:"68",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Royapettah,Mylapore,Adyar,Guindy",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:202, bus_number:"69",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"Royapettah,Mylapore,Adyar,Guindy",              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:30 },
  { id:203, bus_number:"71",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvotriyur",       via:"Tondiarpet,Kathivakkam,Ennore",                 frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:204, bus_number:"72",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thirumangalam",       via:"Egmore,Anna Nagar",                             frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:18 },
  { id:205, bus_number:"73",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Kolathur",            via:"Perambur,Retteri",                              frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:14 },
  { id:206, bus_number:"74",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,Saidapet,Guindy,Nanganallur",            frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:22 },
  { id:207, bus_number:"75",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Koyambedu (CMBT)",    via:"Nungambakkam,T. Nagar,Vadapalani",              frequency:"Every 10 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:15 },
  { id:208, bus_number:"76",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Avadi",               via:"Perambur,Kolathur,Ambattur",                    frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:36 },
  { id:209, bus_number:"78",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Thiruvotriyur",       via:"Mint,Tondiarpet",                               frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:18 },
  { id:210, bus_number:"80",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Velachery",           via:"Egmore,T. Nagar,Saidapet,Guindy",               frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:22 },
  { id:211, bus_number:"84",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Tambaram",            via:"Saidapet,Guindy,Chromepet,Pallavaram",          frequency:"Every 12 mins", first_bus:"5:00 AM", last_bus:"10:30 PM", distance_km:31 },
  { id:212, bus_number:"87",    bus_type:"ORDINARY", pass_required:"1000", source:"Broadway",           destination:"Madipakkam",          via:"T. Nagar,Saidapet,Velachery",                   frequency:"Every 15 mins", first_bus:"5:00 AM", last_bus:"10:00 PM", distance_km:20 },
  { id:213, bus_number:"188",   bus_type:"ORDINARY", pass_required:"1000", source:"Koyambedu (CMBT)",   destination:"Kilambakkam",         via:"Vadapalani,Guindy,Tambaram",                    frequency:"Every 20 mins", first_bus:"5:15 AM", last_bus:"9:30 PM",  distance_km:36 },
  { id:214, bus_number:"19G",   bus_type:"ORDINARY", pass_required:"1000", source:"T. Nagar",           destination:"Siruseri",            via:"Velachery,Sholinganallur",                      frequency:"Every 25 mins", first_bus:"5:30 AM", last_bus:"9:00 PM",  distance_km:28 },
  { id:215, bus_number:"2B",    bus_type:"ELECTRIC", pass_required:"2000", source:"K.K. Nagar",         destination:"K.K. Nagar",          via:"Anna Nagar,Koyambedu (CMBT),T. Nagar,Saidapet,Guindy", frequency:"Every 30 mins", first_bus:"6:00 AM", last_bus:"9:00 PM",  distance_km:35 },
];

// ── Helper functions ──────────────────────────────────────────

const TYPE_DISPLAY = {
  ORDINARY: "Ordinary", DELUXE: "Deluxe", AC: "AC",
  MINIBUS: "Mini Bus", EXPRESS: "Express", ELECTRIC: "Electric (E-Bus)",
};

export function formatBus(bus) {
  return {
    ...bus,
    bus_type_display: TYPE_DISPLAY[bus.bus_type] || bus.bus_type,
    source_name: bus.source,
    destination_name: bus.destination,
    pass_required_display: bus.pass_required === "1000" ? "₹1000 Pass" : "₹2000 Pass",
    via_list: bus.via ? bus.via.split(",").map(s => s.trim()).filter(Boolean) : [],
  };
}

export function getBusByNumber(busNumber) {
  const bus = BUSES.find(b => b.bus_number.toLowerCase() === busNumber.toLowerCase());
  return bus ? formatBus(bus) : null;
}

export function getBusesByRoute(source, destination) {
  const src = source.toLowerCase().trim();
  const dst = destination.toLowerCase().trim();
  return BUSES.filter(b => {
    const allStops = [b.source, b.destination, ...b.via.split(",")].map(s => s.toLowerCase().trim());
    return allStops.some(s => s.includes(src)) && allStops.some(s => s.includes(dst));
  }).map(formatBus);
}

export function getBusesByPass(passType) {
  if (passType === "1000") return BUSES.filter(b => b.pass_required === "1000").map(formatBus);
  return BUSES.map(formatBus);
}

export function getStats() {
  return {
    total_buses: BUSES.length,
    total_stops: BUS_STOPS.length,
    by_type: {
      ordinary: BUSES.filter(b => b.bus_type === "ORDINARY").length,
      deluxe:   BUSES.filter(b => b.bus_type === "DELUXE").length,
      ac:       BUSES.filter(b => b.bus_type === "AC").length,
      minibus:  BUSES.filter(b => b.bus_type === "MINIBUS").length,
      express:  BUSES.filter(b => b.bus_type === "EXPRESS").length,
      electric: BUSES.filter(b => b.bus_type === "ELECTRIC").length,
    },
    by_pass: {
      "1000": BUSES.filter(b => b.pass_required === "1000").length,
      "2000": BUSES.filter(b => b.pass_required === "2000").length,
    },
  };
}

export function searchBuses(query) {
  const q = query.toLowerCase();
  return BUSES.filter(b =>
    b.bus_number.toLowerCase().includes(q) ||
    b.source.toLowerCase().includes(q) ||
    b.destination.toLowerCase().includes(q) ||
    b.via.toLowerCase().includes(q)
  ).map(formatBus);
}

let customBuses = [...BUSES];
let nextId = BUSES.length + 1;

export function getAllBuses() { return customBuses.map(formatBus); }
export function addBus(data) {
  const newBus = { ...data, id: nextId++, distance_km: data.distance_km || 0, first_bus: data.first_bus || "5:00 AM", last_bus: data.last_bus || "10:00 PM" };
  customBuses.push(newBus);
  return formatBus(newBus);
}
export function updateBusById(id, data) {
  const idx = customBuses.findIndex(b => b.id === id);
  if (idx === -1) return null;
  customBuses[idx] = { ...customBuses[idx], ...data, id };
  return formatBus(customBuses[idx]);
}
export function deleteBusById(id) {
  const idx = customBuses.findIndex(b => b.id === id);
  if (idx === -1) return false;
  customBuses.splice(idx, 1);
  return true;
}
