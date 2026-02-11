
export enum ServiceType {
  FLIGHT = 'Uçak Bileti',
  SHIP = 'Gemi Bileti',
  INSURANCE = 'Araç Sigortası'
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}
