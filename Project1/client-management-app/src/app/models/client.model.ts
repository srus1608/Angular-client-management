export interface Client {
  id?: number;
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
}

export interface Meeting {
  id?: number;
  clientName: string;
  meetingDate: string;
  meetingTime: string;
  agenda: string;
  location: string;
}