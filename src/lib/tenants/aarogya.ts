import { bigInventory } from "../big-inventory";
import type { TenantData, StockItem } from "../tenant-types";

const pharmacy = {
  // Licence & store identity (FSDA core requirement)
  registeredName: "Aarogya Medical Store",
  tradeName: "Aarogya Medicos",
  drugLicenceNumber: "UP-LKO-2026-TEST-0000",
  licenceType: "Retail Drug Licence (Forms 20 & 21)",
  licenceHolder: "Rajesh Kumar Verma",
  licenceValidUpto: "31 March 2029",
  address: "Shop No. 14, Ganga Complex, Hazratganj, Lucknow, Uttar Pradesh 226001",
  phone: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsapp: "https://wa.me/919000000000",
  email: "care@aarogyamedicos.in",
  gstin: "09AAAAA0000A1Z1",
  hours: [
    { days: "Monday – Saturday", time: "9:00 am – 9:30 pm" },
    { days: "Sunday", time: "10:00 am – 2:00 pm" },
  ],
  // Compliance meta
  stockLastUpdated: "22 December 2026, 9:00 am",
  updateFrequency: "Stock and prices are updated every week, as required by the UP FSDA pharmacy website directions.",
};

const pharmacist = {
  fullName: "Dr. (Pharm.) Ankit Sharma",
  registrationNumber: "UP-PHARM-2026-TEST-0000",
  qualification: "B.Pharm, Registered Pharmacist — Uttar Pradesh Pharmacy Council",
  photo: "/pharmacist.svg", // replace with a recent photograph — required by the rule
  onDutyHours: "Present at the counter during all opening hours",
};

const stock: StockItem[] = [
  { brand: "Dolo 650", generic: "Paracetamol 650 mg", manufacturer: "Micro Labs", pack: "15 tablets", inStock: true, mrp: 33.6, ptr: 24.1, ptc: 31.0 },
  { brand: "Azithral 500", generic: "Azithromycin 500 mg", manufacturer: "Alembic", pack: "5 tablets", inStock: true, mrp: 132.4, ptr: 98.2, ptc: 126.0 },
  { brand: "Pan-D", generic: "Pantoprazole 40 mg + Domperidone 30 mg", manufacturer: "Alkem", pack: "15 capsules", inStock: true, mrp: 215.0, ptr: 158.4, ptc: 205.0 },
  { brand: "Allegra 120", generic: "Fexofenadine 120 mg", manufacturer: "Sanofi", pack: "10 tablets", inStock: true, mrp: 249.9, ptr: 187.3, ptc: 238.0 },
  { brand: "Glycomet 500 SR", generic: "Metformin 500 mg SR", manufacturer: "USV", pack: "20 tablets", inStock: true, mrp: 44.5, ptr: 31.8, ptc: 42.0 },
  { brand: "Zerodol-P", generic: "Aceclofenac 100 mg + Paracetamol 325 mg", manufacturer: "Ipca", pack: "10 tablets", inStock: false, mrp: 68.0, ptr: 48.6, ptc: 64.5 },
  { brand: "Augmentin 625 Duo", generic: "Amoxicillin 500 mg + Clavulanic acid 125 mg", manufacturer: "GSK", pack: "10 tablets", inStock: true, mrp: 223.4, ptr: 169.7, ptc: 212.0 },
  { brand: "Benadryl Cough Syrup", generic: "Diphenhydramine + Ammonium chloride", manufacturer: "J&J", pack: "150 ml", inStock: true, mrp: 148.0, ptr: 109.5, ptc: 140.0 },
  { brand: "Shelcal 500", generic: "Calcium + Vitamin D3", manufacturer: "Torrent", pack: "15 tablets", inStock: true, mrp: 110.5, ptr: 79.8, ptc: 104.0 },
  { brand: "Volini Gel", generic: "Diclofenac diethylamine gel", manufacturer: "Sun Pharma", pack: "75 g", inStock: true, mrp: 195.0, ptr: 142.2, ptc: 185.0 },
  { brand: "Electral ORS", generic: "Oral rehydration salts", manufacturer: "FDC", pack: "21.8 g sachet", inStock: true, mrp: 24.0, ptr: 16.9, ptc: 22.5 },
  { brand: "Cetriz 10", generic: "Cetirizine 10 mg", manufacturer: "Cipla", pack: "10 tablets", inStock: false, mrp: 26.5, ptr: 18.4, ptc: 25.0 },
];

const complianceNotes = [
  {
    title: "Licence displayed at premises",
    text: "The original drug licence is displayed at the licensed premises and is available for inspection by the licensing authority.",
  },
  {
    title: "Registered pharmacist present",
    text: "A registered pharmacist supervises the sale of medicines at all times the store is open, as required under the Drugs and Cosmetics Rules.",
  },
  {
    title: "No prescription medicines without prescription",
    text: "Schedule H and H1 medicines are supplied only against a valid prescription from a registered medical practitioner.",
  },
  {
    title: "Grievance channel",
    text: "Any concern about a medicine, price, or service can be raised directly with the pharmacist at the counter, or in writing by phone, WhatsApp, or email.",
  },
];


export const aarogya: TenantData = {
  slug: "aarogya",
  siteUrl: "https://aarogya.meds.overdo.ai",
  pharmacy: {
    ...pharmacy,
    serviceArea: "Hazratganj and central Lucknow",
    hoursShort: "Mon–Sat 9 am – 9:30 pm · Sun 10 am – 2 pm",
    hoursRule: { sun: [600, 840], def: [540, 1290] },
  },
  pharmacist,
  stock: bigInventory,
  complianceNotes,
};
