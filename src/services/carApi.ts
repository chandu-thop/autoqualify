// Car API Service
// To use a real API, replace the mock data with actual API calls
// Popular free/freemium car APIs:
// 1. API-NINJAS Cars API: https://api-ninjas.com/api/cars (requires free API key)
// 2. Car API: https://carapi.app/ (requires API key)
// 3. Auto.dev API: https://www.auto.dev/ (requires API key)

export interface CarData {
  id: string;
  make: string;
  model: string;
  year: number;
  type: string;
  fuelType: string;
  transmission: string;
  price: {
    min: number;
    max: number;
  };
  variants: {
    name: string;
    price: number;
    specifications?: {
      engine: string;
      horsepower: string;
      torque: string;
      mileage: string;
      seatingCapacity: number;
      transmission: string;
    };
    features?: string[];
  }[];
  image: string;
  specifications: {
    engine: string;
    horsepower: string;
    torque: string;
    mileage: string;
    seatingCapacity: number;
  };
  features: string[];
  colors: string[];
}

// Indian state RTO charges configuration
export interface StateRTO {
  name: string;
  code: string;
  rtoPercentage: number; // Percentage of ex-showroom price
  registrationFee: number; // Fixed registration fee
}

export const indianStates: StateRTO[] = [
  { name: 'Delhi', code: 'DL', rtoPercentage: 10, registrationFee: 5000 },
  { name: 'Maharashtra', code: 'MH', rtoPercentage: 13, registrationFee: 8000 },
  { name: 'Karnataka', code: 'KA', rtoPercentage: 13, registrationFee: 7500 },
  { name: 'Tamil Nadu', code: 'TN', rtoPercentage: 12, registrationFee: 7000 },
  { name: 'Gujarat', code: 'GJ', rtoPercentage: 12, registrationFee: 6000 },
  { name: 'Kerala', code: 'KL', rtoPercentage: 15, registrationFee: 8000 },
  { name: 'Haryana', code: 'HR', rtoPercentage: 11, registrationFee: 5500 },
  { name: 'West Bengal', code: 'WB', rtoPercentage: 12, registrationFee: 6500 },
  { name: 'Rajasthan', code: 'RJ', rtoPercentage: 10, registrationFee: 5000 },
  { name: 'Uttar Pradesh', code: 'UP', rtoPercentage: 10, registrationFee: 6000 },
  { name: 'Telangana', code: 'TS', rtoPercentage: 12, registrationFee: 7000 },
  { name: 'Andhra Pradesh', code: 'AP', rtoPercentage: 12, registrationFee: 7000 },
  { name: 'Madhya Pradesh', code: 'MP', rtoPercentage: 10, registrationFee: 5500 },
  { name: 'Punjab', code: 'PB', rtoPercentage: 10, registrationFee: 5000 },
  { name: 'Odisha', code: 'OD', rtoPercentage: 11, registrationFee: 6000 },
];

// Calculate on-road price based on ex-showroom price and state
export const calculateOnRoadPrice = (exShowroomPrice: number, stateCode: string): {
  exShowroom: number;
  rto: number;
  insurance: number;
  registration: number;
  otherCharges: number;
  tcs: number;
  total: number;
} => {
  const state = indianStates.find(s => s.code === stateCode) || indianStates[0];
  
  // RTO (Road Tax) - percentage of ex-showroom price
  const rto = Math.round((exShowroomPrice * state.rtoPercentage) / 100);
  
  // Insurance - varies based on car value
  let insurance: number;
  if (exShowroomPrice <= 500000) {
    insurance = 20000;
  } else if (exShowroomPrice <= 1000000) {
    insurance = 30000;
  } else if (exShowroomPrice <= 2000000) {
    insurance = 45000;
  } else if (exShowroomPrice <= 3000000) {
    insurance = 60000;
  } else {
    insurance = 80000;
  }
  
  // Registration charges
  const registration = state.registrationFee;
  
  // Other charges (handling, documentation, accessories, etc.)
  const otherCharges = Math.min(Math.round(exShowroomPrice * 0.01), 25000); // 1% or max 25k
  
  // TCS (Tax Collected at Source) - 1% for cars above 10 lakhs
  const tcs = exShowroomPrice > 1000000 ? Math.round(exShowroomPrice * 0.01) : 0;
  
  const total = exShowroomPrice + rto + insurance + registration + otherCharges + tcs;
  
  return {
    exShowroom: exShowroomPrice,
    rto,
    insurance,
    registration,
    otherCharges,
    tcs,
    total: Math.round(total)
  };
};

// Mock API response data - replace with real API data
const mockCarDatabase: CarData[] = [
  {
    id: '1',
    make: 'Hyundai',
    model: 'Creta',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1111000, max: 2050000 },
    variants: [
      { 
        name: 'E 1.5 Petrol', 
        price: 1111000,
        specifications: {
          engine: '1.5L Petrol',
          horsepower: '115 HP',
          torque: '144 Nm',
          mileage: '17.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['Dual Airbags', 'ABS with EBD', 'Rear Parking Sensors', 'Manual AC', 'Day & Night IRVM']
      },
      { 
        name: 'EX 1.5 Petrol', 
        price: 1289000,
        specifications: {
          engine: '1.5L Petrol',
          horsepower: '115 HP',
          torque: '144 Nm',
          mileage: '17.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', 'ABS with EBD', 'Rear Parking Camera', 'Auto AC', '8\" Touchscreen', 'Steering Mounted Controls']
      },
      { 
        name: 'S 1.5 Petrol', 
        price: 1444000,
        specifications: {
          engine: '1.5L Petrol',
          horsepower: '115 HP',
          torque: '144 Nm',
          mileage: '17.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', 'LED Headlamps', '8\" Touchscreen', 'Cruise Control', 'Auto AC', 'Rear Parking Camera', 'Push Button Start']
      },
      { 
        name: 'SX 1.5 Petrol', 
        price: 1649000,
        specifications: {
          engine: '1.5L Petrol',
          horsepower: '115 HP',
          torque: '144 Nm',
          mileage: '17.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', 'Sunroof', 'LED Headlamps', '10.25\" Touchscreen', 'Cruise Control', 'Wireless Charging', 'Smart Key', 'Air Purifier']
      },
      { 
        name: 'SX (O) 1.5 Petrol', 
        price: 1850000,
        specifications: {
          engine: '1.5L Petrol',
          horsepower: '115 HP',
          torque: '144 Nm',
          mileage: '17.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', 'Sunroof', 'Ventilated Seats', '10.25\" Touchscreen', 'Cruise Control', 'Wireless Charging', 'Smart Key', 'Air Purifier', 'ADAS Level 2', 'Bose Sound System']
      },
      { 
        name: 'E 1.5 Diesel', 
        price: 1251000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '116 HP',
          torque: '250 Nm',
          mileage: '21.4 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['Dual Airbags', 'ABS with EBD', 'Rear Parking Sensors', 'Manual AC', 'Day & Night IRVM']
      },
      { 
        name: 'SX 1.5 Turbo Petrol DCT', 
        price: 1949000,
        specifications: {
          engine: '1.5L Turbo Petrol',
          horsepower: '160 HP',
          torque: '253 Nm',
          mileage: '18.4 km/l',
          seatingCapacity: 5,
          transmission: 'DCT Automatic'
        },
        features: ['6 Airbags', 'Sunroof', 'Ventilated Seats', '10.25\" Touchscreen', 'Cruise Control', 'Wireless Charging', 'Smart Key', 'Air Purifier', 'Paddle Shifters', 'Drive Modes']
      },
      { 
        name: 'SX (O) 1.5 Turbo Petrol DCT', 
        price: 2050000,
        specifications: {
          engine: '1.5L Turbo Petrol',
          horsepower: '160 HP',
          torque: '253 Nm',
          mileage: '18.4 km/l',
          seatingCapacity: 5,
          transmission: 'DCT Automatic'
        },
        features: ['6 Airbags', 'Panoramic Sunroof', 'Ventilated Seats', '10.25\" Touchscreen', 'Cruise Control', 'Wireless Charging', 'Smart Key', 'Air Purifier', 'ADAS Level 2', 'Bose Sound System', '360° Camera', 'Digital Cluster']
      }
    ],
    image: 'figma:asset/2cd52caad1908f9841de51b1a42a868a08ba5f4a.png',
    specifications: {
      engine: '1.5L Petrol / 1.5L Diesel',
      horsepower: '115 HP / 116 HP',
      torque: '144 Nm / 250 Nm',
      mileage: '17-21 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Ventilated Seats', '10.25" Touchscreen', 'Cruise Control', 'Air Purifier'],
    colors: ['Titan Grey', 'Polar White', 'Fiery Red', 'Galaxy Black']
  },
  {
    id: '2',
    make: 'Tata',
    model: 'Curvv',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel/Electric',
    transmission: 'Manual/Automatic',
    price: { min: 1000000, max: 1952000 },
    variants: [
      { 
        name: 'Smart Petrol MT', 
        price: 1000000,
        specifications: {
          engine: '1.2L Turbo Petrol',
          horsepower: '125 HP',
          torque: '225 Nm',
          mileage: '18.6 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['4 Airbags', 'ABS with EBD', '10.25\" Touchscreen', 'Rear Parking Sensors', 'Manual AC', 'LED DRLs']
      },
      { 
        name: 'Smart Plus Petrol MT', 
        price: 1150000,
        specifications: {
          engine: '1.2L Turbo Petrol',
          horsepower: '125 HP',
          torque: '225 Nm',
          mileage: '18.6 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', 'ABS with EBD', '10.25\" Touchscreen', 'Rear Parking Camera', 'Auto AC', 'LED Headlamps', 'Push Button Start']
      },
      { 
        name: 'Pure Plus Petrol MT', 
        price: 1250000,
        specifications: {
          engine: '1.2L Turbo Petrol',
          horsepower: '125 HP',
          torque: '225 Nm',
          mileage: '18.6 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car']
      },
      { 
        name: 'Creative Petrol DCT', 
        price: 1400000,
        specifications: {
          engine: '1.2L Turbo Petrol',
          horsepower: '125 HP',
          torque: '225 Nm',
          mileage: '17.5 km/l',
          seatingCapacity: 5,
          transmission: 'DCT Automatic'
        },
        features: ['6 Airbags', 'Panoramic Sunroof', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car', 'Paddle Shifters']
      },
      { 
        name: 'Smart Diesel MT', 
        price: 1150000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '118 HP',
          torque: '260 Nm',
          mileage: '21.8 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['4 Airbags', 'ABS with EBD', '10.25\" Touchscreen', 'Rear Parking Sensors', 'Manual AC', 'LED DRLs']
      },
      { 
        name: 'Pure Plus Diesel MT', 
        price: 1350000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '118 HP',
          torque: '260 Nm',
          mileage: '21.8 km/l',
          seatingCapacity: 5,
          transmission: 'Manual'
        },
        features: ['6 Airbags', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car']
      },
      { 
        name: 'Creative Diesel AT', 
        price: 1550000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '118 HP',
          torque: '260 Nm',
          mileage: '19.5 km/l',
          seatingCapacity: 5,
          transmission: 'Automatic'
        },
        features: ['6 Airbags', 'Panoramic Sunroof', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car', 'Ventilated Seats']
      },
      { 
        name: 'Accomplished Diesel AT', 
        price: 1750000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '118 HP',
          torque: '260 Nm',
          mileage: '19.5 km/l',
          seatingCapacity: 5,
          transmission: 'Automatic'
        },
        features: ['6 Airbags', 'Panoramic Sunroof', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car', 'Ventilated Seats', 'ADAS Level 2', 'JBL Sound System']
      },
      { 
        name: 'Accomplished Plus Diesel AT', 
        price: 1952000,
        specifications: {
          engine: '1.5L Diesel',
          horsepower: '118 HP',
          torque: '260 Nm',
          mileage: '19.5 km/l',
          seatingCapacity: 5,
          transmission: 'Automatic'
        },
        features: ['6 Airbags', 'Panoramic Sunroof', '12.3\" Touchscreen', 'Cruise Control', 'Auto AC', 'LED Headlamps', 'Wireless Charging', '360° Camera', 'iRA Connected Car', 'Ventilated Seats', 'ADAS Level 2', 'JBL Sound System', 'Digital Cluster', 'Leatherette Seats']
      }
    ],
    image: 'https://pin.it/4LF1z45Bw',
    specifications: {
      engine: '1.2L Turbo Petrol / 1.5L Diesel',
      horsepower: '125 HP / 118 HP',
      torque: '225 Nm / 260 Nm',
      mileage: '16-20 km/l',
      seatingCapacity: 5
    },
    features: ['Panoramic Sunroof', 'ADAS Level 2', '12.3" Touchscreen', '360° Camera', 'Wireless Charging'],
    colors: ['Pristine White', 'Flame Red', 'Empowered Oxide', 'Pure Grey']
  },
  {
    id: '3',
    make: 'Toyota',
    model: 'Fortuner',
    year: 2024,
    type: 'SUV',
    fuelType: 'Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 3537000, max: 5194000 },
    variants: [
      { name: '2.7 Petrol MT 4x2', price: 3537000 },
      { name: '2.7 Petrol AT 4x2', price: 3783000 },
      { name: '2.8 Diesel MT 4x2', price: 3666000 },
      { name: '2.8 Diesel AT 4x2', price: 3997000 },
      { name: '2.8 Diesel MT 4x4', price: 4164000 },
      { name: '2.8 Diesel AT 4x4', price: 4494000 },
      { name: 'Legender 2.8 Diesel AT 4x2', price: 4664000 },
      { name: 'Legender 2.8 Diesel AT 4x4', price: 5194000 }
    ],
    image: 'figma:asset/b7139220a28f171ffaa172f49ccc6a0b7c5f4da9.png',
    specifications: {
      engine: '2.8L Diesel',
      horsepower: '204 HP',
      torque: '500 Nm',
      mileage: '10-14 km/l',
      seatingCapacity: 7
    },
    features: ['4WD', 'Leather Seats', '8" Touchscreen', 'Hill Assist', 'Rear Diff Lock'],
    colors: ['Super White', 'Attitude Black', 'Avant Garde Bronze', 'Phantom Brown']
  },
  {
    id: '4',
    make: 'Kia',
    model: 'Sonet',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 800000, max: 1574000 },
    variants: [
      { name: 'HTE 1.2 Petrol', price: 800000 },
      { name: 'HTK 1.2 Petrol', price: 925000 },
      { name: 'HTK Plus 1.2 Petrol', price: 1025000 },
      { name: 'HTX 1.0 Turbo iMT', price: 1225000 },
      { name: 'HTX Plus 1.0 Turbo DCT', price: 1399000 },
      { name: 'HTK 1.5 Diesel', price: 1075000 },
      { name: 'GTX Plus 1.0 Turbo DCT', price: 1499000 },
      { name: 'X-Line 1.5 Diesel AT', price: 1574000 }
    ],
    image: 'figma:asset/9e9524a3e081dfc343863fb0ddc36f068ebf847b.png',
    specifications: {
      engine: '1.2L Petrol / 1.5L Diesel',
      horsepower: '83 HP / 116 HP',
      torque: '115 Nm / 250 Nm',
      mileage: '18-24 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Ventilated Seats', '10.25" Screen', 'Bose Sound System', 'Smart Key'],
    colors: ['Glacier White Pearl', 'Intense Red', 'Aurora Black Pearl', 'Sparkling Silver']
  },
  {
    id: '5',
    make: 'Maruti Suzuki',
    model: 'Dzire',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 684000, max: 1019000 },
    variants: [
      { name: 'LXI', price: 684000 },
      { name: 'VXI', price: 774000 },
      { name: 'VXI AGS', price: 824000 },
      { name: 'ZXI', price: 869000 },
      { name: 'ZXI AGS', price: 919000 },
      { name: 'ZXI Plus', price: 969000 },
      { name: 'ZXI Plus AGS', price: 1019000 }
    ],
    image: 'figma:asset/d2ec850592c995347f4e485647e1d40ec3aeb290.png',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '90 HP',
      torque: '113 Nm',
      mileage: '22-25 km/l',
      seatingCapacity: 5
    },
    features: ['LED Projector Headlamps', '7" Touchscreen', 'Cruise Control', 'Auto AC', 'Keyless Entry'],
    colors: ['Arctic White', 'Magma Grey', 'Splendid Silver', 'Phoenix Red']
  },
  {
    id: '6',
    make: 'Volkswagen',
    model: 'Virtus',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol',
    transmission: 'Manual/Automatic',
    price: { min: 1156000, max: 1940000 },
    variants: [
      { name: 'Comfortline 1.0 TSI MT', price: 1156000 },
      { name: 'Comfortline 1.0 TSI AT', price: 1292000 },
      { name: 'Highline 1.0 TSI MT', price: 1382000 },
      { name: 'Highline 1.0 TSI AT', price: 1518000 },
      { name: 'Topline 1.5 TSI AT', price: 1680000 },
      { name: 'GT 1.5 TSI DSG', price: 1940000 }
    ],
    image: 'figma:asset/ae00279098a49ea0edf85c9a923a2c53cb5aa7c6.png',
    specifications: {
      engine: '1.0L TSI / 1.5L TSI',
      horsepower: '115 HP / 150 HP',
      torque: '178 Nm / 250 Nm',
      mileage: '17-19 km/l',
      seatingCapacity: 5
    },
    features: ['Digital Cockpit', 'Ventilated Seats', '10" Touchscreen', 'Wireless CarPlay', '6 Airbags'],
    colors: ['Candy White', 'Carbon Steel', 'Curcuma Yellow', 'Wild Cherry Red']
  },
  {
    id: '7',
    make: 'Honda',
    model: 'Amaze',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol',
    transmission: 'Manual/CVT',
    price: { min: 799000, max: 1020000 },
    variants: [
      { name: 'E MT Petrol', price: 799000 },
      { name: 'S MT Petrol', price: 899000 },
      { name: 'VX MT Petrol', price: 970000 },
      { name: 'VX CVT Petrol', price: 1020000 }
    ],
    image: 'figma:asset/002181511dca7c5bc0ed66d3f84aa36cb8f3737a.png',
    specifications: {
      engine: '1.2L i-VTEC',
      horsepower: '90 HP',
      torque: '110 Nm',
      mileage: '18-19 km/l',
      seatingCapacity: 5
    },
    features: ['LED Headlamps', '7" Touchscreen', 'Cruise Control', 'Paddle Shifters', 'ISOFIX'],
    colors: ['Platinum White Pearl', 'Meteoroid Gray Metallic', 'Radiant Red Metallic', 'Golden Brown Metallic']
  },
  {
    id: '8',
    make: 'Mahindra',
    model: 'Scorpio N',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1349000, max: 2479000 },
    variants: [
      { name: 'Z2 Petrol MT', price: 1349000 },
      { name: 'Z4 Petrol MT', price: 1549000 },
      { name: 'Z6 Petrol MT', price: 1699000 },
      { name: 'Z8 Petrol AT', price: 1899000 },
      { name: 'Z2 Diesel MT', price: 1549000 },
      { name: 'Z4 Diesel MT', price: 1749000 },
      { name: 'Z8 L Diesel AT 4WD', price: 2279000 },
      { name: 'Z8 L Diesel AT 4WD 7-Seater', price: 2479000 }
    ],
    image: 'figma:asset/2f9d9b6e48a421ea0d72dc25287f2a8962c62a08.png',
    specifications: {
      engine: '2.0L Petrol / 2.2L Diesel',
      horsepower: '203 HP / 175 HP',
      torque: '370 Nm / 400 Nm',
      mileage: '12-15 km/l',
      seatingCapacity: 7
    },
    features: ['4WD', 'Sony 3D Sound', '8" Touchscreen', 'AdrenoX Connect', 'Hill Hold'],
    colors: ['Dazzling Silver', 'Deep Forest', 'Napoli Black', 'Everest White']
  },
  {
    id: '9',
    make: 'MG',
    model: 'Hector',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1499000, max: 2149000 },
    variants: [
      { name: 'Style 1.5 Petrol MT', price: 1499000 },
      { name: 'Smart 1.5 Petrol MT', price: 1649000 },
      { name: 'Select 1.5 Petrol CVT', price: 1849000 },
      { name: 'Sharp 2.0 Diesel MT', price: 1799000 },
      { name: 'Savvy 2.0 Diesel AT', price: 1999000 },
      { name: 'Savvy Pro 2.0 Diesel AT', price: 2149000 }
    ],
    image: 'figma:asset/16d8d072f755748c159385a9ef5bc1daaa0eff87.png',
    specifications: {
      engine: '1.5L Turbo Petrol / 2.0L Diesel',
      horsepower: '143 HP / 170 HP',
      torque: '250 Nm / 350 Nm',
      mileage: '13-17 km/l',
      seatingCapacity: 7
    },
    features: ['Panoramic Sunroof', '14" Touchscreen', 'ADAS', 'AI Voice Assistant', '360° Camera'],
    colors: ['Candy White', 'Glaze Red', 'Starry Black', 'Dune Brown']
  },
  {
    id: '10',
    make: 'Hyundai',
    model: 'Verna',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1109000, max: 1765000 },
    variants: [
      { name: 'EX 1.5 Petrol MT', price: 1109000 },
      { name: 'S 1.5 Petrol MT', price: 1299000 },
      { name: 'SX 1.5 Petrol MT', price: 1449000 },
      { name: 'SX 1.5 Petrol iVT', price: 1549000 },
      { name: 'SX (O) 1.5 Turbo DCT', price: 1699000 },
      { name: 'SX (O) Knight Edition Turbo DCT', price: 1765000 }
    ],
    image: 'figma:asset/002181511dca7c5bc0ed66d3f84aa36cb8f3737a.png',
    specifications: {
      engine: '1.5L Petrol / 1.5L Diesel',
      horsepower: '115 HP / 116 HP',
      torque: '144 Nm / 250 Nm',
      mileage: '17-25 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Ventilated Seats', '10.25" Screen', 'Wireless Charging', 'ADAS Level 2'],
    colors: ['Polar White', 'Typhoon Silver', 'Titan Grey', 'Fiery Red']
  },
  {
    id: '11',
    make: 'Mahindra',
    model: 'Thar',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1099000, max: 1698000 },
    variants: [
      { name: 'AX (O) 1.5 Diesel MT', price: 1099000 },
      { name: 'LX 2.0 Petrol MT Hard Top', price: 1299000 },
      { name: 'LX 2.2 Diesel MT Hard Top', price: 1349000 },
      { name: 'LX 2.0 Petrol AT Hard Top', price: 1449000 },
      { name: 'LX 2.2 Diesel AT Hard Top', price: 1499000 },
      { name: 'LX 2.2 Diesel AT Convertible Top', price: 1598000 },
      { name: 'LX 2.2 Diesel AT 4WD Convertible', price: 1698000 }
    ],
    image: 'https://images.unsplash.com/photo-1633867179970-c54688bcfa33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYWhpbmRyYSUyMFRoYXIlMjBTVVZ8ZW58MXx8fHwxNzY2MDQyOTU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '2.0L Petrol / 2.2L Diesel',
      horsepower: '152 HP / 132 HP',
      torque: '320 Nm / 300 Nm',
      mileage: '12-15 km/l',
      seatingCapacity: 4
    },
    features: ['4x4', 'Convertible Top', '7\" Touchscreen', 'Roof-Mounted Speakers', 'Adventure Kit'],
    colors: ['Mystic Copper', 'Everest White', 'Napoli Black', 'Rocky Beige']
  },
  {
    id: '12',
    make: 'Hyundai',
    model: 'Venue',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 799000, max: 1394000 },
    variants: [
      { name: 'E 1.2 Petrol MT', price: 799000 },
      { name: 'S 1.2 Petrol MT', price: 949000 },
      { name: 'S Plus 1.2 Petrol MT', price: 1024000 },
      { name: 'SX 1.0 Turbo iMT', price: 1149000 },
      { name: 'SX Plus 1.0 Turbo DCT', price: 1299000 },
      { name: 'N Line 1.0 Turbo DCT', price: 1394000 }
    ],
    image: 'https://images.unsplash.com/photo-1669606070123-ed48fdcffc9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIeXVuZGFpJTIwVmVudWUlMjBjb21wYWN0JTIwU1VWfGVufDF8fHx8MTc2NjA0Mjk1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.2L Petrol / 1.5L Diesel',
      horsepower: '83 HP / 100 HP',
      torque: '114 Nm / 240 Nm',
      mileage: '17-23 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Air Purifier', '8\" Touchscreen', 'Wireless Charging', 'Smart Key'],
    colors: ['Polar White', 'Fiery Red', 'Typhoon Silver', 'Denim Blue']
  },
  {
    id: '13',
    make: 'Tata',
    model: 'Nexon',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel/Electric',
    transmission: 'Manual/Automatic',
    price: { min: 809000, max: 1545000 },
    variants: [
      { name: 'Smart Petrol MT', price: 809000 },
      { name: 'Pure Petrol MT', price: 949000 },
      { name: 'Creative Petrol MT', price: 1099000 },
      { name: 'Creative Plus Petrol AMT', price: 1249000 },
      { name: 'Fearless Petrol DCT', price: 1399000 },
      { name: 'Creative Diesel MT', price: 1199000 },
      { name: 'Fearless Plus Diesel AMT', price: 1545000 }
    ],
    image: 'https://images.unsplash.com/photo-1743809809295-cfd2a2e3d40f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wYWN0JTIwY2FyJTIwYmx1ZXxlbnwxfHx8fDE3NjYwNDI5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.2L Turbo Petrol / 1.5L Diesel',
      horsepower: '120 HP / 110 HP',
      torque: '170 Nm / 260 Nm',
      mileage: '17-21 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'JBL Sound System', '10.25\" Screen', 'Air Purifier', '6 Airbags'],
    colors: ['Fearless Purple', 'Pure Grey', 'Daytona Grey', 'Flame Red']
  },
  {
    id: '14',
    make: 'Skoda',
    model: 'Slavia',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol',
    transmission: 'Manual/Automatic',
    price: { min: 1169000, max: 1889000 },
    variants: [
      { name: 'Active 1.0 TSI MT', price: 1169000 },
      { name: 'Ambition 1.0 TSI MT', price: 1299000 },
      { name: 'Ambition 1.0 TSI AT', price: 1449000 },
      { name: 'Style 1.5 TSI MT', price: 1599000 },
      { name: 'Style 1.5 TSI DSG', price: 1749000 },
      { name: 'Sportline 1.5 TSI DSG', price: 1889000 }
    ],
    image: 'https://images.unsplash.com/photo-1659083934189-ebc3cfd8d4c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMHNpbHZlcnxlbnwxfHx8fDE3NjYwNDI5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.0L TSI / 1.5L TSI',
      horsepower: '115 HP / 150 HP',
      torque: '178 Nm / 250 Nm',
      mileage: '17-19 km/l',
      seatingCapacity: 5
    },
    features: ['Digital Cockpit', 'Ventilated Seats', '10\" Touchscreen', 'Wireless CarPlay', 'Paddle Shifters'],
    colors: ['Candy White', 'Brilliant Silver', 'Carbon Steel', 'Tornado Red']
  },
  {
    id: '15',
    make: 'Honda',
    model: 'City',
    year: 2024,
    type: 'SEDAN',
    fuelType: 'Petrol/Hybrid',
    transmission: 'Manual/CVT',
    price: { min: 1200000, max: 1650000 },
    variants: [
      { name: 'V Petrol MT', price: 1200000 },
      { name: 'VX Petrol MT', price: 1350000 },
      { name: 'VX Petrol CVT', price: 1450000 },
      { name: 'ZX Petrol CVT', price: 1550000 },
      { name: 'ZX Hybrid e:HEV', price: 1650000 }
    ],
    image: 'https://images.unsplash.com/photo-1760101832548-1870e1c2ad6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIb25kYSUyMENpdHklMjBzZWRhbnxlbnwxfHx8fDE3NjYwNDI5NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.5L i-VTEC / Hybrid',
      horsepower: '121 HP / 126 HP',
      torque: '145 Nm / 253 Nm',
      mileage: '17-26 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Honda Sensing', '8\" Touchscreen', 'Alexa Connect', 'Lane Watch Camera'],
    colors: ['Platinum White Pearl', 'Radiant Red Metallic', 'Lunar Silver Metallic', 'Meteoroid Gray Metallic']
  },
  {
    id: '17',
    make: 'Kia',
    model: 'Seltos',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1074000, max: 2023000 },
    variants: [
      { name: 'HTE 1.5 Petrol', price: 1074000 },
      { name: 'HTK 1.5 Petrol', price: 1224000 },
      { name: 'HTK Plus 1.5 Petrol', price: 1374000 },
      { name: 'HTX 1.5 Turbo iMT', price: 1524000 },
      { name: 'HTX Plus 1.4 Turbo DCT', price: 1724000 },
      { name: 'GTX Plus 1.4 Turbo DCT', price: 1873000 },
      { name: 'X-Line 1.4 Turbo DCT', price: 2023000 }
    ],
    image: 'https://images.unsplash.com/photo-1719387449145-57036392eca2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLaWElMjBTZWx0b3MlMjBTVVZ8ZW58MXx8fHwxNzY2MDQyOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.5L Petrol / 1.5L Diesel',
      horsepower: '115 HP / 116 HP',
      torque: '144 Nm / 250 Nm',
      mileage: '16-20 km/l',
      seatingCapacity: 5
    },
    features: ['Panoramic Sunroof', 'Ventilated Seats', '10.25\" Screen', 'ADAS Level 2', 'Bose Sound'],
    colors: ['Pewter Olive', 'Glacier White Pearl', 'Aurora Black Pearl', 'Intelligent Manual Transmission']
  },
  {
    id: '18',
    make: 'Nissan',
    model: 'Magnite',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol',
    transmission: 'Manual/CVT',
    price: { min: 599000, max: 1099000 },
    variants: [
      { name: 'XE', price: 599000 },
      { name: 'XL', price: 699000 },
      { name: 'XV', price: 799000 },
      { name: 'XV Premium', price: 899000 },
      { name: 'XV Turbo CVT', price: 1049000 },
      { name: 'XV Premium Turbo CVT', price: 1099000 }
    ],
    image: 'https://images.unsplash.com/photo-1687730594701-88cdea1ef5ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaXNzYW4lMjBjb21wYWN0JTIwU1VWfGVufDF8fHx8MTc2NjA0Mjk1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.0L Petrol / 1.0L Turbo',
      horsepower: '72 HP / 100 HP',
      torque: '96 Nm / 160 Nm',
      mileage: '18-20 km/l',
      seatingCapacity: 5
    },
    features: ['LED DRLs', '8\" Touchscreen', 'Wireless CarPlay', '360° Camera', 'Cruise Control'],
    colors: ['Storm White', 'Vivid Blue', 'Onyx Black', 'Flare Garnet Red']
  },
  {
    id: '20',
    make: 'Renault',
    model: 'Kiger',
    year: 2024,
    type: 'SUV',
    fuelType: 'Petrol',
    transmission: 'Manual/Automatic',
    price: { min: 619000, max: 1099000 },
    variants: [
      { name: 'RXE', price: 619000 },
      { name: 'RXL', price: 699000 },
      { name: 'RXT', price: 799000 },
      { name: 'RXT Turbo MT', price: 899000 },
      { name: 'RXT Turbo CVT', price: 999000 },
      { name: 'RXZ Turbo CVT', price: 1099000 }
    ],
    image: 'https://images.unsplash.com/photo-1614200473756-32eea5b41bde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSZW5hdWx0JTIwc21hbGwlMjBTVVZ8ZW58MXx8fHwxNzY2MDQyOTU4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '1.0L Petrol / 1.0L Turbo',
      horsepower: '72 HP / 100 HP',
      torque: '96 Nm / 160 Nm',
      mileage: '18-20 km/l',
      seatingCapacity: 5
    },
    features: ['Captain Seats', 'Dual Zone AC', '8\" Touchscreen', 'Leather Seats', 'Parking Sensors'],
    colors: ['Ice Cool White', 'Moonlight Silver', 'Radiant Red', 'Mystery Black']
  },
  {
    id: '21',
    make: 'Maruti Suzuki',
    model: 'Ertiga',
    year: 2024,
    type: 'MPV',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 874000, max: 1329000 },
    variants: [
      { name: 'LXI Petrol', price: 874000 },
      { name: 'VXI Petrol', price: 1024000 },
      { name: 'ZXI Petrol', price: 1134000 },
      { name: 'ZXI Plus Petrol AT', price: 1329000 }
    ],
    image: 'https://images.unsplash.com/photo-1690574449654-05539c180b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYXJ1dGklMjBFcnRpZ2ElMjBNUFZ8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.5L Petrol',
      horsepower: '105 HP',
      torque: '138 Nm',
      mileage: '19-20 km/l',
      seatingCapacity: 7
    },
    features: ['7 Seater', 'Touchscreen', 'Auto AC', 'Cruise Control', 'Smart Key'],
    colors: ['Arctic White', 'Magma Grey', 'Splendid Silver', 'Pearl Midnight Black']
  },
  {
    id: '22',
    make: 'Kia',
    model: 'Carens',
    year: 2024,
    type: 'MPV',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/Automatic',
    price: { min: 1099000, max: 1999000 },
    variants: [
      { name: 'Premium 1.5 Petrol', price: 1099000 },
      { name: 'Prestige 1.5 Petrol', price: 1399000 },
      { name: 'Prestige Plus 1.5 Turbo iMT', price: 1649000 },
      { name: 'Luxury Plus 1.5 Diesel AT', price: 1849000 },
      { name: 'Luxury Plus 1.5 Turbo DCT', price: 1999000 }
    ],
    image: 'https://images.unsplash.com/photo-1664574654529-b960c7eb0f5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxLaWElMjBDYXJlbnMlMjBNUFZ8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.5L Petrol / 1.5L Diesel',
      horsepower: '115 HP / 116 HP',
      torque: '144 Nm / 250 Nm',
      mileage: '16-21 km/l',
      seatingCapacity: 7
    },
    features: ['Panoramic Sunroof', 'Ventilated Seats', '10.25\" Touchscreen', 'ADAS Level 1', 'Bose Sound'],
    colors: ['Glacier White Pearl', 'Aurora Black Pearl', 'Intense Red', 'Gravity Grey']
  },
  {
    id: '23',
    make: 'Toyota',
    model: 'Innova Hycross',
    year: 2024,
    type: 'MPV',
    fuelType: 'Petrol/Hybrid',
    transmission: 'Automatic',
    price: { min: 1999000, max: 3049000 },
    variants: [
      { name: 'GX 2.0 Petrol AT', price: 1999000 },
      { name: 'GX (O) 2.0 Petrol AT', price: 2249000 },
      { name: 'VX Hybrid AT', price: 2549000 },
      { name: 'ZX (O) Hybrid AT', price: 3049000 }
    ],
    image: 'https://images.unsplash.com/photo-1619976215249-3fc8eadb5ae0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUb3lvdGElMjBJbm5vdmElMjBIeWNyb3NzJTIwTVBWfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Petrol / 2.0L Hybrid',
      horsepower: '174 HP / 184 HP',
      torque: '205 Nm / 206 Nm',
      mileage: '16-21 km/l',
      seatingCapacity: 8
    },
    features: ['Panoramic Sunroof', 'Captain Seats', '10.1\" Touchscreen', 'ADAS', 'JBL Sound System'],
    colors: ['Super White', 'Silver Metallic', 'Attitude Black', 'Bronze Mica Metallic']
  },
  {
    id: '24',
    make: 'Maruti Suzuki',
    model: 'XL6',
    year: 2024,
    type: 'MPV',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 1149000, max: 1429000 },
    variants: [
      { name: 'Zeta MT', price: 1149000 },
      { name: 'Zeta AT', price: 1279000 },
      { name: 'Alpha MT', price: 1299000 },
      { name: 'Alpha Plus AT', price: 1429000 }
    ],
    image: 'https://images.unsplash.com/photo-1690574449654-05539c180b44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYXJ1dGklMjBYTDYlMjBNUFZ8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.5L Petrol',
      horsepower: '105 HP',
      torque: '138 Nm',
      mileage: '19-20 km/l',
      seatingCapacity: 6
    },
    features: ['Captain Seats', '9\" Touchscreen', 'Auto AC', 'Cruise Control', '360° Camera'],
    colors: ['Arctic White', 'Grandeur Grey', 'Splendid Silver', 'Opulent Red']
  },
  {
    id: '25',
    make: 'Kia',
    model: 'Carnival',
    year: 2024,
    type: 'MPV',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    price: { min: 3549000, max: 4299000 },
    variants: [
      { name: 'Limousine 7-Seater', price: 3549000 },
      { name: 'Limousine Plus 7-Seater', price: 3999000 },
      { name: 'Limousine Plus 6-Seater', price: 4299000 }
    ],
    image: 'https://images.unsplash.com/photo-1664574654529-b960c7eb0f5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxLaWElMjBDYXJuaXZhbCUyME1QVnxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.2L Diesel',
      horsepower: '200 HP',
      torque: '440 Nm',
      mileage: '14.1 km/l',
      seatingCapacity: 7
    },
    features: ['Dual Sunroof', 'VIP Captain Seats', '12.3\" Touchscreen', 'ADAS Level 2', 'Bose Sound System'],
    colors: ['Glacier White Pearl', 'Aurora Black Pearl', 'Gravity Grey', 'Midnight Black']
  },
  {
    id: '26',
    make: 'Maruti Suzuki',
    model: 'Swift',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 649000, max: 999000 },
    variants: [
      { name: 'LXI', price: 649000 },
      { name: 'VXI', price: 749000 },
      { name: 'VXI AMT', price: 819000 },
      { name: 'ZXI', price: 849000 },
      { name: 'ZXI Plus', price: 929000 },
      { name: 'ZXI Plus AT', price: 999000 }
    ],
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYXJ1dGklMjBTd2lmdCUyMGhhdGNoYmFja3xlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '90 HP',
      torque: '113 Nm',
      mileage: '22-25 km/l',
      seatingCapacity: 5
    },
    features: ['Touchscreen', 'Auto AC', 'Cruise Control', 'Rear Camera', 'Keyless Entry'],
    colors: ['Arctic White', 'Splendid Silver', 'Pearl Midnight Black', 'Fervent Red', 'Blue Blaze']
  },
  {
    id: '27',
    make: 'Maruti Suzuki',
    model: 'Baleno',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 674000, max: 999000 },
    variants: [
      { name: 'Sigma', price: 674000 },
      { name: 'Delta', price: 774000 },
      { name: 'Zeta', price: 874000 },
      { name: 'Alpha', price: 949000 },
      { name: 'Alpha AT', price: 999000 }
    ],
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNYXJ1dGklMjBCYWxlbm8lMjBoYXRjaGJhY2t8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '90 HP',
      torque: '113 Nm',
      mileage: '22-26 km/l',
      seatingCapacity: 5
    },
    features: ['9\" Touchscreen', 'Auto AC', 'Cruise Control', '360° Camera', 'Head-up Display'],
    colors: ['Arctic White', 'Splendid Silver', 'Grandeur Grey', 'Opulent Red', 'Luxe Beige']
  },
  {
    id: '28',
    make: 'Hyundai',
    model: 'i20',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol',
    transmission: 'Manual/Automatic',
    price: { min: 749000, max: 1199000 },
    variants: [
      { name: 'Magna', price: 749000 },
      { name: 'Sportz', price: 899000 },
      { name: 'Asta', price: 1049000 },
      { name: 'Asta (O)', price: 1099000 },
      { name: 'N Line', price: 1199000 }
    ],
    image: 'https://images.unsplash.com/photo-1619976215249-3fc8eadb5ae0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIeXVuZGFpJTIwaTIwJTIwaGF0Y2hiYWNrfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '88 HP',
      torque: '115 Nm',
      mileage: '20-21 km/l',
      seatingCapacity: 5
    },
    features: ['Sunroof', 'Wireless Charging', '10.25\" Touchscreen', 'Air Purifier', 'Bose Sound'],
    colors: ['Polar White', 'Titan Grey', 'Typhoon Silver', 'Fiery Red', 'Denim Blue']
  },
  {
    id: '29',
    make: 'Tata',
    model: 'Altroz',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/Diesel',
    transmission: 'Manual/DCT',
    price: { min: 674000, max: 1099000 },
    variants: [
      { name: 'XE', price: 674000 },
      { name: 'XM', price: 774000 },
      { name: 'XT', price: 874000 },
      { name: 'XZ', price: 974000 },
      { name: 'XZ Plus DCT', price: 1099000 }
    ],
    image: 'https://images.unsplash.com/photo-1583267746897-abbf2b5e8c9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYXRhJTIwQWx0cm96JTIwaGF0Y2hiYWNrfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '86 HP',
      torque: '113 Nm',
      mileage: '19-26 km/l',
      seatingCapacity: 5
    },
    features: ['7\" Touchscreen', 'Auto AC', 'Cruise Control', 'Ambient Lighting', 'Voice Control'],
    colors: ['Pure Grey', 'Downtown Red', 'Harbour Blue', 'Avenue White', 'Opera Blue']
  },
  {
    id: '30',
    make: 'Maruti Suzuki',
    model: 'WagonR',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 579000, max: 749000 },
    variants: [
      { name: 'LXI', price: 579000 },
      { name: 'VXI', price: 649000 },
      { name: 'VXI AGS', price: 699000 },
      { name: 'ZXI Plus', price: 749000 }
    ],
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxNYXJ1dGklMjBXYWdvblIlMjBoYXRjaGJhY2t8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.0L / 1.2L Petrol',
      horsepower: '67 HP / 90 HP',
      torque: '90 Nm / 113 Nm',
      mileage: '25-34 km/l',
      seatingCapacity: 5
    },
    features: ['Touchscreen', 'Auto AC', 'Rear Parking Sensors', 'Steering Controls', 'Power Windows'],
    colors: ['Arctic White', 'Silky Silver', 'Nutmeg Brown', 'Autumn Orange', 'Midnight Black']
  },
  {
    id: '31',
    make: 'Hyundai',
    model: 'Grand i10 Nios',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 579000, max: 849000 },
    variants: [
      { name: 'Era', price: 579000 },
      { name: 'Magna', price: 679000 },
      { name: 'Sportz', price: 749000 },
      { name: 'Asta', price: 849000 }
    ],
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxIeXVuZGFpJTIwR3JhbmQlMjBpMTAlMjBOaW9zJTIwaGF0Y2hiYWNrfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '83 HP',
      torque: '114 Nm',
      mileage: '20-26 km/l',
      seatingCapacity: 5
    },
    features: ['8\" Touchscreen', 'Auto AC', 'Wireless Charging', 'Rear Camera', 'Smart Key'],
    colors: ['Polar White', 'Titan Grey', 'Aqua Teal', 'Fiery Red', 'Marina Blue']
  },
  {
    id: '32',
    make: 'Tata',
    model: 'Tiago',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 549000, max: 829000 },
    variants: [
      { name: 'XE', price: 549000 },
      { name: 'XM', price: 629000 },
      { name: 'XT', price: 699000 },
      { name: 'XZ Plus', price: 759000 },
      { name: 'XZ Plus AMT', price: 829000 }
    ],
    image: 'https://images.unsplash.com/photo-1583267746897-abbf2b5e8c9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxUYXRhJTIwVGlhZ28lMjBoYXRjaGJhY2t8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.2L Petrol',
      horsepower: '86 HP',
      torque: '113 Nm',
      mileage: '20-26 km/l',
      seatingCapacity: 5
    },
    features: ['Touchscreen', 'Auto AC', 'Rear Camera', 'Voice Alerts', 'Digital Cluster'],
    colors: ['Pure Grey', 'Pearlescent White', 'Flame Red', 'Daytona Grey', 'Arizona Blue']
  },
  {
    id: '33',
    make: 'Maruti Suzuki',
    model: 'Celerio',
    year: 2024,
    type: 'Hatchback',
    fuelType: 'Petrol/CNG',
    transmission: 'Manual/Automatic',
    price: { min: 549000, max: 724000 },
    variants: [
      { name: 'LXI', price: 549000 },
      { name: 'VXI', price: 619000 },
      { name: 'VXI AGS', price: 669000 },
      { name: 'ZXI Plus', price: 724000 }
    ],
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxNYXJ1dGklMjBDZWxlcmlvJTIwaGF0Y2hiYWNrfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.0L Petrol',
      horsepower: '67 HP',
      torque: '89 Nm',
      mileage: '25-31 km/l',
      seatingCapacity: 5
    },
    features: ['7\" Touchscreen', 'Auto AC', 'Rear Parking Sensors', 'Steering Controls', 'Dual Airbags'],
    colors: ['Arctic White', 'Silky Silver', 'Glistening Grey', 'Blazing Red', 'Cerulean Blue']
  },
  {
    id: '34',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 6100000, max: 6600000 },
    variants: [
      { name: 'C 200', price: 6100000 },
      { name: 'C 220d', price: 6200000 },
      { name: 'C 300', price: 6600000 }
    ],
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNZXJjZWRlcyUyMEMtQ2xhc3MlMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '1.5L Turbo Petrol',
      horsepower: '204 HP',
      torque: '300 Nm',
      mileage: '14-16 km/l',
      seatingCapacity: 5
    },
    features: ['MBUX Infotainment', 'Panoramic Sunroof', 'Digital Cockpit', 'Burmester Sound', '64-Color Ambient Lighting'],
    colors: ['Obsidian Black', 'Polar White', 'Selenite Grey', 'Spectral Blue', 'Mojave Silver']
  },
  {
    id: '35',
    make: 'BMW',
    model: '3 Series',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Diesel',
    transmission: 'Automatic',
    price: { min: 5200000, max: 6850000 },
    variants: [
      { name: '320d Sport', price: 5200000 },
      { name: '330i M Sport', price: 6000000 },
      { name: 'M340i xDrive', price: 6850000 }
    ],
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjAzJTIwU2VyaWVzJTIwbHV4dXJ5fGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Turbo Petrol',
      horsepower: '258 HP',
      torque: '400 Nm',
      mileage: '13-15 km/l',
      seatingCapacity: 5
    },
    features: ['iDrive 8.5', 'Adaptive LED Headlights', 'Harman Kardon Sound', 'Gesture Control', 'Driving Modes'],
    colors: ['Alpine White', 'Black Sapphire', 'Portimao Blue', 'Brooklyn Grey', 'M Sport Red']
  },
  {
    id: '36',
    make: 'Audi',
    model: 'A4',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 4990000, max: 5640000 },
    variants: [
      { name: 'Premium', price: 4990000 },
      { name: 'Premium Plus', price: 5340000 },
      { name: 'Technology', price: 5640000 }
    ],
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBdWRpJTIwQTQlMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L TFSI Petrol',
      horsepower: '190 HP',
      torque: '320 Nm',
      mileage: '13-14 km/l',
      seatingCapacity: 5
    },
    features: ['Virtual Cockpit Plus', 'MMI Touch', 'Matrix LED Headlights', 'Bang & Olufsen Sound', 'Wireless Charging'],
    colors: ['Ibis White', 'Mythos Black', 'Navarra Blue', 'Manhattan Grey', 'Florett Silver']
  },
  {
    id: '37',
    make: 'Mercedes-Benz',
    model: 'GLE',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Diesel',
    transmission: 'Automatic',
    price: { min: 9900000, max: 12000000 },
    variants: [
      { name: 'GLE 300d', price: 9900000 },
      { name: 'GLE 450', price: 11000000 },
      { name: 'AMG GLE 53', price: 12000000 }
    ],
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNZXJjZWRlcyUyMEdMRSUyMGx1eHVyeXxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Turbo Diesel',
      horsepower: '272 HP',
      torque: '550 Nm',
      mileage: '11-13 km/l',
      seatingCapacity: 7
    },
    features: ['MBUX AR Navigation', 'Air Suspension', 'Burmester 3D Sound', 'Multibeam LED', 'E-Active Body Control'],
    colors: ['Polar White', 'Obsidian Black', 'Selenite Grey', 'Cavansite Blue', 'Mojave Silver']
  },
  {
    id: '38',
    make: 'BMW',
    model: 'X5',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Diesel',
    transmission: 'Automatic',
    price: { min: 9750000, max: 11650000 },
    variants: [
      { name: 'xDrive30d M Sport', price: 9750000 },
      { name: 'xDrive40i M Sport', price: 10500000 },
      { name: 'M50i', price: 11650000 }
    ],
    image: 'https://images.unsplash.com/photo-1617886322207-6c46bd85f66d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBYNSUyMGx1eHVyeXxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.0L Turbo Diesel',
      horsepower: '340 HP',
      torque: '700 Nm',
      mileage: '11-12 km/l',
      seatingCapacity: 7
    },
    features: ['Live Cockpit Pro', 'Adaptive Air Suspension', 'Laser Lights', 'Bowers & Wilkins Sound', 'Sky Lounge Panoramic Roof'],
    colors: ['Alpine White', 'Black Sapphire', 'Phytonic Blue', 'Brooklyn Grey', 'Tanzanite Blue']
  },
  {
    id: '39',
    make: 'Audi',
    model: 'Q7',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Diesel',
    transmission: 'Automatic',
    price: { min: 8900000, max: 9750000 },
    variants: [
      { name: 'Premium Plus', price: 8900000 },
      { name: 'Technology', price: 9350000 },
      { name: 'Celebration', price: 9750000 }
    ],
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBdWRpJTIwUTclMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.0L V6 Diesel',
      horsepower: '286 HP',
      torque: '600 Nm',
      mileage: '10-12 km/l',
      seatingCapacity: 7
    },
    features: ['Virtual Cockpit Plus', 'Quattro AWD', 'Matrix LED Headlights', 'Bang & Olufsen 3D Sound', 'Air Suspension'],
    colors: ['Glacier White', 'Mythos Black', 'Navarra Blue', 'Samurai Grey', 'Florett Silver']
  },
  {
    id: '40',
    make: 'Jaguar',
    model: 'XF',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Diesel',
    transmission: 'Automatic',
    price: { min: 7400000, max: 8000000 },
    variants: [
      { name: 'Prestige', price: 7400000 },
      { name: 'Portfolio', price: 7800000 },
      { name: 'R-Dynamic SE', price: 8000000 }
    ],
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxKYWd1YXIlMjBYRiUyMGx1eHVyeXxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Diesel',
      horsepower: '204 HP',
      torque: '430 Nm',
      mileage: '13-15 km/l',
      seatingCapacity: 5
    },
    features: ['InControl Touch Pro', 'Meridian Sound', 'Adaptive Dynamics', 'Configurable Ambient Lighting', 'Gesture Tailgate'],
    colors: ['Fuji White', 'Santorini Black', 'Eiger Grey', 'Firenze Red', 'Portofino Blue']
  },
  {
    id: '41',
    make: 'Volvo',
    model: 'XC90',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Hybrid',
    transmission: 'Automatic',
    price: { min: 10500000, max: 13000000 },
    variants: [
      { name: 'B5 Inscription', price: 10500000 },
      { name: 'B6 Inscription', price: 11500000 },
      { name: 'T8 Recharge', price: 13000000 }
    ],
    image: 'https://images.unsplash.com/photo-1617531653520-bd4f36a3e1c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWb2x2byUyMFhDOTAlMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Turbo Petrol',
      horsepower: '300 HP',
      torque: '420 Nm',
      mileage: '11-45 km/l',
      seatingCapacity: 7
    },
    features: ['Bowers & Wilkins Audio', 'Air Suspension', 'Pilot Assist', 'Orrefors Crystal Shifter', '4-Zone Climate Control'],
    colors: ['Crystal White Pearl', 'Onyx Black', 'Thunder Grey', 'Denim Blue', 'Silver Dawn']
  },
  {
    id: '42',
    make: 'Land Rover',
    model: 'Range Rover Velar',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol/Diesel',
    transmission: 'Automatic',
    price: { min: 8900000, max: 10500000 },
    variants: [
      { name: 'R-Dynamic S', price: 8900000 },
      { name: 'R-Dynamic SE', price: 9650000 },
      { name: 'First Edition', price: 10500000 }
    ],
    image: 'https://images.unsplash.com/photo-1606220588913-b3aeb249d6f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSYW5nZSUyMFJvdmVyJTIwVmVsYXIlMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Turbo Diesel',
      horsepower: '204 HP',
      torque: '430 Nm',
      mileage: '11-13 km/l',
      seatingCapacity: 5
    },
    features: ['Touch Pro Duo', 'Meridian Surround Sound', 'Terrain Response 2', 'Matrix LED Headlights', 'Configurable Interior Mood Lighting'],
    colors: ['Fuji White', 'Santorini Black', 'Silicon Silver', 'Firenze Red', 'Byron Blue']
  },
  {
    id: '43',
    make: 'Porsche',
    model: 'Macan',
    year: 2024,
    type: 'Luxury',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 8850000, max: 11500000 },
    variants: [
      { name: 'Macan', price: 8850000 },
      { name: 'Macan S', price: 9950000 },
      { name: 'Macan GTS', price: 11500000 }
    ],
    image: 'https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQb3JzY2hlJTIwTWFjYW4lMjBsdXh1cnl8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '2.0L Turbo Petrol',
      horsepower: '265 HP',
      torque: '400 Nm',
      mileage: '10-12 km/l',
      seatingCapacity: 5
    },
    features: ['PCM 6.0', 'Burmester Sound', 'Sport Chrono Package', 'PDLS Plus', 'Adaptive Air Suspension'],
    colors: ['Carrara White', 'Jet Black', 'Dolomite Silver', 'Carmine Red', 'Gentian Blue']
  },
  {
    id: '44',
    make: 'Porsche',
    model: '911 Carrera',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic/Manual',
    price: { min: 18500000, max: 22000000 },
    variants: [
      { name: 'Carrera', price: 18500000 },
      { name: 'Carrera S', price: 20500000 },
      { name: 'Carrera 4S', price: 22000000 }
    ],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQb3JzY2hlJTIwOTExJTIwc3BvcnRzJTIwY2FyfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.0L Twin-Turbo Flat-6',
      horsepower: '385-450 HP',
      torque: '450-530 Nm',
      mileage: '8-10 km/l',
      seatingCapacity: 4
    },
    features: ['PCM 6.0', 'Sport Exhaust', 'Sport Chrono Package', 'Adaptive Suspension', 'Launch Control'],
    colors: ['Racing Yellow', 'Guards Red', 'GT Silver', 'Miami Blue', 'Black']
  },
  {
    id: '45',
    make: 'Lamborghini',
    model: 'Huracan EVO',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 37800000, max: 42000000 },
    variants: [
      { name: 'EVO RWD', price: 37800000 },
      { name: 'EVO AWD', price: 40000000 },
      { name: 'EVO Spyder', price: 42000000 }
    ],
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMYW1ib3JnaGluaSUyMEh1cmFjYW4lMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '5.2L V10',
      horsepower: '640 HP',
      torque: '600 Nm',
      mileage: '6-8 km/l',
      seatingCapacity: 2
    },
    features: ['LDVI', 'Carbon Ceramic Brakes', 'Anima Selector', 'Digital Cockpit', 'Active Aerodynamics'],
    colors: ['Arancio Borealis', 'Verde Mantis', 'Blu Cepheus', 'Nero Noctis', 'Bianco Icarus']
  },
  {
    id: '46',
    make: 'Ferrari',
    model: 'Roma',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 36000000, max: 40000000 },
    variants: [
      { name: 'Roma', price: 36000000 },
      { name: 'Roma Spider', price: 40000000 }
    ],
    image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxGZXJyYXJpJTIwUm9tYSUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.9L Twin-Turbo V8',
      horsepower: '620 HP',
      torque: '760 Nm',
      mileage: '7-9 km/l',
      seatingCapacity: 4
    },
    features: ['Manettino Controller', 'Carbon Fiber Interior', 'Racing Seats', '8.4\" Touchscreen', 'Brembo Brakes'],
    colors: ['Rosso Corsa', 'Blu Pozzi', 'Giallo Modena', 'Grigio Silverstone', 'Nero Daytona']
  },
  {
    id: '47',
    make: 'McLaren',
    model: '720S',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 49000000, max: 52000000 },
    variants: [
      { name: '720S Coupe', price: 49000000 },
      { name: '720S Spider', price: 52000000 }
    ],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNY0xhcmVuJTIwNzIwUyUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '4.0L Twin-Turbo V8',
      horsepower: '720 HP',
      torque: '770 Nm',
      mileage: '6-8 km/l',
      seatingCapacity: 2
    },
    features: ['Proactive Chassis Control', 'Carbon Fiber Monocoque', 'Dihedral Doors', 'Track Telemetry', 'Launch Control'],
    colors: ['Papaya Spark', 'Azores Orange', 'Ceramic Grey', 'Belize Blue', 'Onyx Black']
  },
  {
    id: '48',
    make: 'Audi',
    model: 'R8 V10',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 23500000, max: 26000000 },
    variants: [
      { name: 'R8 Coupe', price: 23500000 },
      { name: 'R8 Spyder', price: 26000000 }
    ],
    image: 'https://images.unsplash.com/photo-1669844443520-938f8008faf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBdWRpJTIwUjglMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzY3ODA0MDc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '5.2L V10',
      horsepower: '570 HP',
      torque: '550 Nm',
      mileage: '7-9 km/l',
      seatingCapacity: 2
    },
    features: ['Virtual Cockpit', 'Quattro AWD', 'Magnetic Ride', 'Carbon Fiber Trim', 'Bang & Olufsen Sound'],
    colors: ['Suzuka Grey', 'Vegas Yellow', 'Kemora Grey', 'Tango Red', 'Mythos Black']
  },
  {
    id: '49',
    make: 'BMW',
    model: 'M4 Competition',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 14800000, max: 16500000 },
    variants: [
      { name: 'M4 Coupe', price: 14800000 },
      { name: 'M4 Competition', price: 15800000 },
      { name: 'M4 Convertible', price: 16500000 }
    ],
    image: 'https://images.unsplash.com/photo-1617886903355-9354bb57751f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCTVclMjBNNCUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.0L Twin-Turbo I6',
      horsepower: '510 HP',
      torque: '650 Nm',
      mileage: '8-10 km/l',
      seatingCapacity: 4
    },
    features: ['M Drive Professional', 'Carbon Fiber Roof', 'Adaptive M Suspension', 'M Sport Exhaust', 'Head-up Display'],
    colors: ['São Paulo Yellow', 'Toronto Red', 'Isle of Man Green', 'Frozen Dark Grey', 'Alpine White']
  },
  {
    id: '50',
    make: 'Mercedes-AMG',
    model: 'GT',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 23000000, max: 26000000 },
    variants: [
      { name: 'GT 53', price: 23000000 },
      { name: 'GT 63 S', price: 26000000 }
    ],
    image: 'https://images.unsplash.com/photo-1666195782998-5189c6a40793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNZXJjZWRlcyUyMEFNRyUyMEdUfGVufDF8fHx8MTc2NzgwNDA3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    specifications: {
      engine: '4.0L Twin-Turbo V8',
      horsepower: '585-639 HP',
      torque: '800-900 Nm',
      mileage: '7-9 km/l',
      seatingCapacity: 4
    },
    features: ['AMG Track Pace', 'Drift Mode', 'Active Aerodynamics', 'Burmester 3D Sound', 'AMG Performance Seats'],
    colors: ['AMG Green Hell Magno', 'Designo Iridium Silver', 'Brilliant Blue', 'Magnetite Black', 'Designo Diamond White']
  },
  {
    id: '51',
    make: 'Nissan',
    model: 'GT-R',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 21000000, max: 23500000 },
    variants: [
      { name: 'GT-R Premium', price: 21000000 },
      { name: 'GT-R Nismo', price: 23500000 }
    ],
    image: 'https://images.unsplash.com/photo-1552519507-ff8c4eb52627?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOaXNzYW4lMjBHVC1SJTIwc3BvcnRzJTIwY2FyfGVufDF8fHx8MTc2NjA0Mjk1OXww&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '3.8L Twin-Turbo V6',
      horsepower: '570 HP',
      torque: '637 Nm',
      mileage: '7-9 km/l',
      seatingCapacity: 4
    },
    features: ['ATTESA E-TS AWD', 'Launch Control', 'Bilstein DampTronic Suspension', 'Bose Audio', 'R-Mode'],
    colors: ['Bayside Blue', 'Pearl White', 'Gun Metallic', 'Vibrant Red', 'Jet Black']
  },
  {
    id: '52',
    make: 'Chevrolet',
    model: 'Corvette C8',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 9500000, max: 11000000 },
    variants: [
      { name: 'Stingray', price: 9500000 },
      { name: 'Stingray Convertible', price: 10500000 },
      { name: 'Z06', price: 11000000 }
    ],
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDaGV2cm9sZXQlMjBDb3J2ZXR0ZSUyMHNwb3J0cyUyMGNhcnxlbnwxfHx8fDE3NjYwNDI5NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '6.2L V8',
      horsepower: '495 HP',
      torque: '637 Nm',
      mileage: '8-10 km/l',
      seatingCapacity: 2
    },
    features: ['Mid-Engine Layout', 'Performance Traction Management', 'Magnetic Ride Control', 'Performance Data Recorder', 'Removable Roof Panel'],
    colors: ['Torch Red', 'Rapid Blue', 'Arctic White', 'Shadow Grey', 'Zeus Bronze']
  },
  {
    id: '53',
    make: 'Jaguar',
    model: 'F-Type R',
    year: 2024,
    type: 'Sports',
    fuelType: 'Petrol',
    transmission: 'Automatic',
    price: { min: 12500000, max: 14500000 },
    variants: [
      { name: 'F-Type P450', price: 12500000 },
      { name: 'F-Type R', price: 13500000 },
      { name: 'F-Type R Convertible', price: 14500000 }
    ],
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxKYWd1YXIlMjBGLVR5cGUlMjBzcG9ydHMlMjBjYXJ8ZW58MXx8fHwxNzY2MDQyOTU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    specifications: {
      engine: '5.0L Supercharged V8',
      horsepower: '575 HP',
      torque: '700 Nm',
      mileage: '7-9 km/l',
      seatingCapacity: 2
    },
    features: ['Quickshift Transmission', 'Active Sport Exhaust', 'Adaptive Dynamics', 'Meridian Surround Sound', 'Configurable Dynamics'],
    colors: ['Caldera Red', 'British Racing Green', 'Eiger Grey', 'Yulong White', 'Santorini Black']
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const carApiService = {
  // Fetch all cars
  async getAllCars(): Promise<CarData[]> {
    await delay(800); // Simulate network delay
    
    // TO USE REAL API: Replace with actual API call
    // Example with API-NINJAS:
    // const response = await fetch('https://api.api-ninjas.com/v1/cars', {
    //   headers: { 'X-Api-Key': 'YOUR_API_KEY_HERE' }
    // });
    // return await response.json();
    
    return mockCarDatabase;
  },

  // Search cars by query
  async searchCars(query: string): Promise<CarData[]> {
    await delay(500);
    
    if (!query || query.trim() === '') {
      return mockCarDatabase;
    }

    const lowerQuery = query.toLowerCase().trim();
    
    // Calculate similarity score for fuzzy matching
    const calculateSimilarity = (text: string, query: string): number => {
      const lowerText = text.toLowerCase();
      
      // Exact match - highest priority
      if (lowerText === query) return 100;
      
      // Starts with query - high priority
      if (lowerText.startsWith(query)) return 90;
      
      // Contains exact query - medium-high priority
      if (lowerText.includes(query)) return 80;
      
      // Check if query words are in text
      const queryWords = query.split(/\s+/);
      const textWords = lowerText.split(/\s+/);
      let wordMatchScore = 0;
      
      queryWords.forEach(qWord => {
        textWords.forEach(tWord => {
          if (tWord.startsWith(qWord)) {
            wordMatchScore += 70;
          } else if (tWord.includes(qWord)) {
            wordMatchScore += 60;
          } else if (qWord.length > 2 && tWord.includes(qWord.substring(0, Math.floor(qWord.length * 0.7)))) {
            wordMatchScore += 50;
          }
        });
      });
      
      if (wordMatchScore > 0) return wordMatchScore / queryWords.length;
      
      // Character-by-character fuzzy match
      let matches = 0;
      let queryIndex = 0;
      
      for (let i = 0; i < lowerText.length && queryIndex < query.length; i++) {
        if (lowerText[i] === query[queryIndex]) {
          matches++;
          queryIndex++;
        }
      }
      
      // If most characters match in order, give it a score
      const matchRatio = matches / query.length;
      if (matchRatio > 0.6) return matchRatio * 40;
      
      return 0;
    };
    
    // Score each car based on relevance
    const scoredCars = mockCarDatabase.map(car => {
      const makeScore = calculateSimilarity(car.make, lowerQuery);
      const modelScore = calculateSimilarity(car.model, lowerQuery);
      const typeScore = calculateSimilarity(car.type, lowerQuery);
      const fuelScore = calculateSimilarity(car.fuelType, lowerQuery);
      const combinedScore = calculateSimilarity(`${car.make} ${car.model}`, lowerQuery);
      
      // Take the highest score
      const maxScore = Math.max(makeScore, modelScore, typeScore, fuelScore, combinedScore);
      
      return {
        car,
        score: maxScore
      };
    });
    
    // Filter cars with score above threshold and sort by score
    return scoredCars
      .filter(item => item.score > 30) // Lower threshold to show more results
      .sort((a, b) => b.score - a.score)
      .map(item => item.car);
  },

  // Filter cars by criteria
  async filterCars(filters: {
    type?: string;
    make?: string;
    minPrice?: number;
    maxPrice?: number;
    fuelType?: string;
  }): Promise<CarData[]> {
    await delay(600);
    
    let filtered = [...mockCarDatabase];

    if (filters.type && filters.type !== 'All Types') {
      filtered = filtered.filter(car => car.type === filters.type);
    }

    if (filters.make && filters.make !== 'All Brands') {
      filtered = filtered.filter(car => car.make === filters.make);
    }

    if (filters.minPrice !== undefined) {
      filtered = filtered.filter(car => car.price.max >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter(car => car.price.min <= filters.maxPrice!);
    }

    if (filters.fuelType) {
      filtered = filtered.filter(car => 
        car.fuelType.toLowerCase().includes(filters.fuelType!.toLowerCase())
      );
    }

    return filtered;
  },

  // Get car by ID
  async getCarById(id: string): Promise<CarData | null> {
    await delay(400);
    return mockCarDatabase.find(car => car.id === id) || null;
  },

  // Get unique makes/brands
  async getMakes(): Promise<string[]> {
    await delay(300);
    return Array.from(new Set(mockCarDatabase.map(car => car.make))).sort();
  },

  // Get cars by type
  async getCarsByType(type: string): Promise<CarData[]> {
    await delay(500);
    return mockCarDatabase.filter(car => car.type === type);
  }
};