/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceRequest, DocumentRecord, OperationalAlert, CompanyProfile } from './types';

export const INITIAL_SERVICES: ServiceRequest[] = [
  {
    id: 'SR-101',
    vesselName: 'MS Baltic Carrier',
    port: 'Callao',
    serviceType: 'Crew Change',
    date: '2023-10-24',
    time: '08:30',
    observations: 'Crew change for 8 members coming from Europe. Visa clearance processed.',
    status: 'COMPLETED',
    eta: '08:45',
    speed: '0.0 kn'
  },
  {
    id: 'SR-102',
    vesselName: 'Oceanic Explorer',
    port: 'Chancay',
    serviceType: 'Supply Delivery',
    date: '2023-10-25',
    time: '12:00',
    observations: 'Fresh grocery delivery and clean water replenishment.',
    status: 'IN PROGRESS',
    eta: '14:45',
    speed: '12.4 kn',
    dischargeProgress: 45
  },
  {
    id: 'SR-103',
    vesselName: 'Evergreen Star',
    port: 'Callao',
    serviceType: 'Technical Survey',
    date: '2023-10-22',
    time: '15:00',
    observations: 'Hull inspection postponed due to high swells.',
    status: 'CANCELLED'
  },
  {
    id: 'SR-104',
    vesselName: 'Pacific Mariner',
    port: 'Pisco',
    serviceType: 'Emergency Part Delivery',
    date: '2023-10-20',
    time: '04:15',
    observations: 'Refrigerator repair parts delivered to outer anchorage.',
    status: 'COMPLETED',
    eta: '06:00',
    speed: '0.2 kn',
    dischargeProgress: 100
  },
  {
    id: 'SR-105',
    vesselName: 'Harbor Guard 04',
    port: 'Paita',
    serviceType: 'Security Patrol',
    date: '2023-10-19',
    time: '22:00',
    observations: 'Routine inspection of mooring area.',
    status: 'COMPLETED',
    speed: '15.2 kn'
  }
];

export const INITIAL_DOCUMENTS: DocumentRecord[] = [
  // Operational
  {
    id: 'DOC-201',
    name: 'Vessel Arrival Permit',
    code: 'OP-7729-2024',
    category: 'Operational',
    date: '2024-10-12',
    status: 'Active'
  },
  {
    id: 'DOC-202',
    name: 'Safety Manifest',
    code: 'OP-9910-2024',
    category: 'Operational',
    date: '2024-10-14',
    status: 'Pending'
  },
  // Legal
  {
    id: 'DOC-301',
    name: 'Port Concession Lease',
    code: 'LEG-001-CH',
    category: 'Legal',
    date: '2024-01-01',
    status: 'Verified'
  },
  {
    id: 'DOC-302',
    name: 'Environment Clearance',
    code: 'ENV-882-2024',
    category: 'Legal',
    date: '2024-10-28',
    status: 'Expiring'
  },
  // Financial
  {
    id: 'DOC-401',
    name: 'Berthing Fee Invoice',
    code: 'INV-4456102',
    category: 'Financial',
    date: '2024-10-10',
    status: 'Paid'
  },
  {
    id: 'DOC-402',
    name: 'Fuel Surcharge Rec.',
    code: 'INV-4456105',
    category: 'Financial',
    date: '2024-10-11',
    status: 'In Review'
  }
];

export const INITIAL_ALERTS: OperationalAlert[] = [
  {
    id: 'ALT-501',
    type: 'URGENT ACTION',
    title: 'Document Expiration',
    vessel: 'Northern Star',
    description: 'Vessel "Northern Star" safety certification expires in 48 hours. Renewal required for Callao port entry.',
    time: '12:45 PM',
    isRead: false,
    portName: 'Callao'
  },
  {
    id: 'ALT-502',
    type: 'BOAT ARRIVAL',
    title: 'Ever Given II Approaching',
    description: 'Scheduled arrival at Chancay Port - Terminal 03 in 2 hours. Estimated mooring time: 13:45.',
    time: '11:30 AM',
    isRead: false,
    portName: 'Chancay'
  },
  {
    id: 'ALT-503',
    type: 'STATUS UPDATE',
    title: 'Cargo Clearance Complete',
    description: 'Manifest ID #99218-CH has been verified by port authorities. Ready for offloading.',
    time: '09:15 AM',
    isRead: true,
    portName: 'Chancay'
  },
  {
    id: 'ALT-504',
    type: 'WEATHER ALERT',
    title: 'High Swell Warning',
    description: 'Increased swell detected in Callao Outer Bay. Mooring operations may experience delays for safety.',
    time: 'Yesterday',
    isRead: true,
    portName: 'Callao'
  }
];

export const INITIAL_PROFILE: CompanyProfile = {
  name: 'Naviera del Pacífico S.A.',
  description: 'Callao Port Operations & Logistics Hub',
  address: 'Av. Marítima 450, Callao, Peru',
  email: 'ops@navierapacifico.com',
  tier: 'Smart Premium',
  apiCallsUsed: 850,
  apiCallsLimit: 1000,
  users: [
    { name: 'Ricardo Castillo', role: 'Fleet Manager • Admin', initials: 'RC' },
    { name: 'Ana Martínez', role: 'Logistics Coordinator', initials: 'AM' },
    { name: 'Jorge Pizarro', role: 'Vessel Dispatcher', initials: 'JP' }
  ],
  preferences: {
    portArrivals: true,
    hazardAlerts: true,
    manifestUpdates: false
  }
};
