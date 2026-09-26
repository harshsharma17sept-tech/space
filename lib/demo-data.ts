import { Product, WarrantyClaim, AppNotification, UserProfile } from './types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_assure_01',
  name: 'Harsh Sharma',
  email: 'harshsharma17sept@gmail.com',
  currency: 'INR',
  dateFormat: 'DD/MM/YYYY',
  reminderDays: [90, 60, 30, 14, 7, 1],
  emailAlerts: true,
};

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'prod_keyboard',
    userId: 'usr_assure_01',
    name: 'NuPhy Air75 V2 Wireless Mechanical Keyboard',
    brand: 'NuPhy',
    model: 'Air75-V2-RGB',
    category: 'Keyboard',
    serialNumber: 'NP-A75-928418',
    price: 119,
    currency: 'USD',
    purchaseDate: '2026-01-15',
    purchaseTime: '14:20',
    platform: 'NuPhy Direct',
    storeOrderId: 'NP-ORD-89214',
    warrantyDurationMonths: 12,
    warrantyStartDate: '2026-01-15',
    warrantyExpiryDate: '2027-01-14',
    warrantyType: 'Manufacturer',
    productImage: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    notes: 'Ultra-thin wireless mechanical keyboard with low-profile hot-swappable switches and 2.4G/Bluetooth.',
    documents: [
      {
        id: 'doc_kb_inv',
        productId: 'prod_keyboard',
        name: 'NuPhy_Invoice_Air75V2.pdf',
        type: 'invoice',
        size: 198000,
        uploadDate: '2026-01-15T15:00:00Z',
        notes: 'Official purchase invoice and serial certificate',
      },
    ],
    createdAt: '2026-01-15T15:00:00Z',
    updatedAt: '2026-01-15T15:00:00Z',
  },
  {
    id: 'prod_mouse',
    userId: 'usr_assure_01',
    name: 'Logitech MX Master 3S Performance Wireless Mouse',
    brand: 'Logitech',
    model: 'MX-Master-3S-Graphite',
    category: 'Mouse',
    serialNumber: 'LT-MX3S-841920',
    price: 99,
    currency: 'USD',
    purchaseDate: '2025-11-20',
    purchaseTime: '11:15',
    platform: 'Amazon',
    storeOrderId: '402-8172940-1928301',
    warrantyDurationMonths: 24,
    warrantyStartDate: '2025-11-20',
    warrantyExpiryDate: '2027-11-19',
    warrantyType: 'Manufacturer',
    productImage: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    notes: '8K DPI any-surface tracking, quiet clicks, and electromagnetic MagSpeed wheel.',
    documents: [
      {
        id: 'doc_mouse_inv',
        productId: 'prod_mouse',
        name: 'Amazon_Invoice_MXMaster3S.pdf',
        type: 'invoice',
        size: 245000,
        uploadDate: '2025-11-20T12:00:00Z',
      },
    ],
    createdAt: '2025-11-20T12:00:00Z',
    updatedAt: '2025-11-20T12:00:00Z',
  },
  {
    id: 'prod_sony_xm5',
    userId: 'usr_assure_01',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    brand: 'Sony',
    model: 'WH-1000XM5/Black',
    category: 'Headphones',
    serialNumber: 'S01-9201948-B',
    price: 399,
    currency: 'USD',
    purchaseDate: '2025-10-18',
    purchaseTime: '18:20',
    platform: 'Amazon',
    storeOrderId: '406-1234567-8912345',
    warrantyDurationMonths: 12,
    warrantyStartDate: '2025-10-18',
    warrantyExpiryDate: '2026-10-17',
    warrantyType: 'Manufacturer',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    notes: 'Premium wireless noise-cancelling headphones with industry-leading sound quality and long battery life.',
    documents: [
      {
        id: 'doc_sony_inv',
        productId: 'prod_sony_xm5',
        name: 'Amazon_TaxInvoice_SonyXM5.pdf',
        type: 'invoice',
        size: 312000,
        uploadDate: '2025-10-18T19:00:00Z',
      },
    ],
    createdAt: '2025-10-18T19:00:00Z',
    updatedAt: '2025-10-18T19:00:00Z',
  },
  {
    id: 'prod_watch',
    userId: 'usr_assure_01',
    name: 'Apple Watch Series 9 45mm GPS (Midnight)',
    brand: 'Apple',
    model: 'MR993LL/A',
    category: 'Smartwatch',
    serialNumber: 'APL-W9-582914',
    price: 399,
    currency: 'USD',
    purchaseDate: '2025-12-26',
    purchaseTime: '16:40',
    platform: 'Apple Store',
    storeOrderId: 'W921049281',
    warrantyDurationMonths: 12,
    warrantyStartDate: '2025-12-26',
    warrantyExpiryDate: '2026-12-25',
    warrantyType: 'Manufacturer',
    productImage: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    notes: 'Always-On Retina display with S9 SiP chip, double tap gesture, and carbon neutral casing.',
    documents: [
      {
        id: 'doc_watch_inv',
        productId: 'prod_watch',
        name: 'Apple_Store_Invoice_WatchS9.pdf',
        type: 'invoice',
        size: 410000,
        uploadDate: '2025-12-26T17:00:00Z',
      },
    ],
    createdAt: '2025-12-26T17:00:00Z',
    updatedAt: '2025-12-26T17:00:00Z',
  },
];

export const DEMO_CLAIMS: WarrantyClaim[] = [
  {
    id: 'claim_sony_01',
    userId: 'usr_assure_01',
    productId: 'prod_sony_xm5',
    productName: 'Sony WH-1000XM5 Wireless Headphones',
    brand: 'Sony',
    model: 'WH-1000XM5/Black',
    issueDescription:
      'The left ear cup active noise cancellation generates a persistent crackling feedback noise when ANC is enabled in ambient sound mode. Audio playback in right ear cup remains normal.',
    status: 'Under Review',
    claimSubject: 'Warranty Service Request — ANC Audio Feedback Noise — Sony WH-1000XM5',
    claimMessage: `Hello Sony Customer Support,

I purchased a Sony WH-1000XM5 (Model WH-1000XM5/Black, Serial Number: S01-9201948-B) on 18 October 2025 from Amazon.

The product is currently experiencing the following issue:
The left ear cup active noise cancellation generates a persistent crackling feedback noise when ANC is enabled in ambient sound mode. Audio playback in right ear cup remains normal. Firmware has been updated to the latest release and factory reset has been performed.

The product is within the 1-year manufacturer warranty period based on the purchase documentation in my records (expires 17 October 2026).

I have attached:
1. Official Amazon Tax Invoice (Order ID: 406-1234567-8912345)
2. Hardware serial number photograph
3. Audio recording of the artifact noise

Please let me know the nearest authorized service center or instructions for warranty pickup and diagnostic inspection.

Regards,
Harsh Sharma
harshsharma17sept@gmail.com`,
    checklist: [
      { id: 'c1', label: 'Purchase invoice attached', fulfilled: true },
      { id: 'c2', label: 'Serial number verified', fulfilled: true },
      { id: 'c3', label: 'Detailed issue description', fulfilled: true },
      { id: 'c4', label: 'Audio recording sample', fulfilled: true },
      { id: 'c5', label: 'Authorized service center confirmed', fulfilled: false },
    ],
    evidenceUrls: ['/demo-assets/headphones-anc-log.png'],
    notes: [
      'Ticket #SONY-IN-2026-88192 acknowledged by support.',
      'Awaiting return merchandise authorization (RMA) shipping slip.',
    ],
    timeline: [
      {
        id: 'tl_1',
        date: '2026-09-20',
        title: 'Issue Identified & Logged',
        description: 'Crackling sound in left ear cup detected during conference call.',
      },
      {
        id: 'tl_2',
        date: '2026-09-21',
        title: 'Claim Drafted & Submitted',
        description: 'Official warranty claim message generated and dispatched to Sony support portal.',
        status: 'Submitted',
      },
      {
        id: 'tl_3',
        date: '2026-09-23',
        title: 'Assigned to Service Engineering',
        description: 'Support rep assigned ticket #SONY-IN-2026-88192 for hardware diagnosis.',
        status: 'Under Review',
      },
    ],
    createdAt: '2026-09-21T10:15:00Z',
    updatedAt: '2026-09-23T14:30:00Z',
  },
];

export const DEMO_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    userId: 'usr_assure_01',
    type: 'warranty_reminder',
    title: 'Sony WH-1000XM5 warranty expires in 21 days',
    message: 'Your 1-year manufacturer warranty expires on 17 October 2026. Check your device for any issues before expiration.',
    read: false,
    createdAt: '2026-09-25T08:00:00Z',
    productId: 'prod_sony_xm5',
    link: '/products/prod_sony_xm5',
  },
  {
    id: 'notif_2',
    userId: 'usr_assure_01',
    type: 'claim_update',
    title: 'Claim Update: Sony WH-1000XM5',
    message: 'Sony service center updated your ticket status to "Under Review". Diagnostic inspection assigned.',
    read: false,
    createdAt: '2026-09-23T14:30:00Z',
    claimId: 'claim_sony_01',
    link: '/claims/claim_sony_01',
  },
];
