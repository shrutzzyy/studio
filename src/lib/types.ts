
export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  location: string;
  availability: string[];
  rating: number;
  reviews: number;
  image: string;
};

export type Appointment = {
  id: string;
  doctor: Doctor;
  date: string;
  time: string;
  type: 'Video' | 'Audio';
  status: 'Upcoming' | 'Completed' | 'Cancelled';
};

export type Prescription = {
  id: string;
  patientName: string;
  date: string;
  doctorName: string;
  doctorSpecialty: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
  }[];
};

export type Volunteer = {
  id: string;
  name: string;
  type: 'Paramedic' | 'Volunteer';
  location: {
    lat: number;
    lng: number;
  };
};

export type BloodBank = {
  id: string;
  name: string;
  location: string;
  availability: Record<string, number>;
};

export type Pharmacy = {
    id: string;
    name: string;
    location: string;
    isOpen247: boolean;
    medicines: string[];
}
