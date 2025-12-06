export type TradeFlow = 'EXPORT' | 'IMPORT' | 'BOTH';
export type CbamIndicator = 'YES' | 'NO' | 'UNKNOWN';

export interface ScanFormData {
  // Step 1: Company & Contact
  companyName: string;
  email: string;
  country: string;
  sector?: string;
  notes?: string;
  wantsPsraFollowup: boolean;

  // Step 2: Product
  productDescription: string;
  hsCode?: string;
  hsCodeKnown: boolean;

  // Step 3: Trade Flows
  tradeFlow: TradeFlow;
  originCountries: string[];
  destinationCountries: string[];

  // Step 4: Materials & CBAM
  materials?: string;
  cbamIndicator: CbamIndicator;
  annualValueEstimate?: number;
}

export interface ScanApiResponse {
  success: boolean;
  assessmentId?: string;
  error?: string;
}
