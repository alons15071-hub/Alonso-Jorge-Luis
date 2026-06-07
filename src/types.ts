/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PortType = 'Callao' | 'Chancay' | 'Paita' | 'Pisco';

export type ServiceType = 
  | 'Crew Change' 
  | 'Supply Delivery' 
  | 'Technical Survey' 
  | 'Emergency Part Delivery' 
  | 'Security Patrol' 
  | 'Pilotage Support' 
  | 'Fuel Bunkering';

export type StatusType = 'COMPLETED' | 'IN PROGRESS' | 'CANCELLED' | 'PENDING';

export interface ServiceRequest {
  id: string;
  vesselName: string;
  port: PortType;
  serviceType: ServiceType;
  date: string;
  time: string;
  observations?: string;
  status: StatusType;
  eta?: string;
  speed?: string;
  dischargeProgress?: number; // 0 to 100
}

export interface DocumentRecord {
  id: string;
  name: string;
  code: string;
  category: 'Operational' | 'Legal' | 'Financial';
  date: string;
  status: 'Active' | 'Pending' | 'Verified' | 'Expiring' | 'Paid' | 'In Review';
}

export interface OperationalAlert {
  id: string;
  type: 'URGENT ACTION' | 'BOAT ARRIVAL' | 'STATUS UPDATE' | 'WEATHER ALERT';
  title: string;
  vessel?: string;
  description: string;
  time: string;
  isRead: boolean;
  portName?: string;
}

export interface CompanyProfile {
  name: string;
  description: string;
  address: string;
  email: string;
  tier: 'Smart Basic' | 'Smart Control' | 'Smart Premium';
  apiCallsUsed: number;
  apiCallsLimit: number;
  users: Array<{ name: string; role: string; initials: string }>;
  preferences: {
    portArrivals: boolean;
    hazardAlerts: boolean;
    manifestUpdates: boolean;
  };
}
