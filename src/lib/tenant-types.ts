export type StockItem = {
  brand: string;
  generic: string;
  manufacturer: string;
  pack: string;
  category?: string;
  inStock: boolean;
  mrp: number;
  ptr?: number;
  ptc?: number;
};

export type HoursRule = { sun: [number, number]; def: [number, number] };

export type TenantData = {
  slug: string;
  siteUrl: string;
  pharmacy: {
    registeredName: string;
    tradeName: string;
    drugLicenceNumber: string;
    licenceType: string;
    licenceHolder: string;
    licenceValidUpto: string;
    address: string;
    serviceArea: string;
    phone: string;
    phoneHref: string;
    whatsapp: string;
    email: string;
    gstin: string;
    hours: { days: string; time: string }[];
    hoursShort: string;
    hoursRule: HoursRule;
    stockLastUpdated: string;
    updateFrequency: string;
  };
  pharmacist: {
    fullName: string;
    registrationNumber: string;
    qualification: string;
    photo: string;
    onDutyHours: string;
  };
  stock: StockItem[];
  complianceNotes: { title: string; text: string }[];
};
