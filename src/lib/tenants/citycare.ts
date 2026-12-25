import { bigInventory } from "../big-inventory";
import type { TenantData } from "../tenant-types";

export const citycare: TenantData = {
  slug: "citycare",
  siteUrl: "https://citycare.meds.overdo.ai",
  pharmacy: {
    registeredName: "City Care Pharmacy",
    tradeName: "City Care Medicos",
    drugLicenceNumber: "UP-KNP-2026-TEST-0000",
    licenceType: "Retail Drug Licence (Forms 20 & 21)",
    licenceHolder: "Sunita Agarwal",
    licenceValidUpto: "30 June 2028",
    address: "Shop No. 3, Nawab Market, Mall Road, Kanpur, Uttar Pradesh 208001",
    serviceArea: "Mall Road and central Kanpur",
    phone: "+91 91111 11111",
    phoneHref: "tel:+919111111111",
    whatsapp: "https://wa.me/919111111111",
    email: "care@citycaremedicos.in",
    gstin: "09BBBBB1111B1Z2",
    hours: [
      { days: "Monday – Saturday", time: "8:30 am – 10:00 pm" },
      { days: "Sunday", time: "9:00 am – 1:00 pm" },
    ],
    hoursShort: "Mon–Sat 8:30 am – 10 pm · Sun 9 am – 1 pm",
    hoursRule: { sun: [540, 780], def: [510, 1320] },
    stockLastUpdated: "22 December 2026, 8:30 am",
    updateFrequency: "Stock and prices are updated every week, as required by the UP FSDA pharmacy website directions.",
  },
  pharmacist: {
    fullName: "Vikas Gupta",
    registrationNumber: "UP-PHARM-2026-TEST-1111",
    qualification: "B.Pharm, Registered Pharmacist — Uttar Pradesh Pharmacy Council",
    photo: "/pharmacist.svg",
    onDutyHours: "Present at the counter during all opening hours",
  },
  stock: bigInventory,
  complianceNotes: [
    { title: "Licence displayed at premises", text: "The original drug licence is displayed at the licensed premises and is available for inspection by the licensing authority." },
    { title: "Registered pharmacist present", text: "A registered pharmacist supervises the sale of medicines at all times the store is open, as required under the Drugs and Cosmetics Rules." },
    { title: "No prescription medicines without prescription", text: "Schedule H and H1 medicines are supplied only against a valid prescription from a registered medical practitioner." },
    { title: "Grievance channel", text: "Any concern about a medicine, price, or service can be raised directly with the pharmacist at the counter, or in writing by phone, WhatsApp, or email." },
  ],
};
