import type { Doctor, Appointment, Prescription, Volunteer } from './types';

export const doctors: Doctor[] = [
  { id: '1', name: 'Dr. Anjali Sharma', specialty: 'Cardiologist', location: 'Delhi', availability: ['9:00 AM', '2:00 PM', '4:00 PM'], rating: 4.9, reviews: 124, image: 'doctor-1' },
  { id: '2', name: 'Dr. Vikram Singh', specialty: 'Dermatologist', location: 'Mumbai', availability: ['10:00 AM', '11:00 AM', '3:00 PM'], rating: 4.8, reviews: 98, image: 'doctor-2' },
  { id: '3', name: 'Dr. Priya Patel', specialty: 'Pediatrician', location: 'Bengaluru', availability: ['9:30 AM', '1:00 PM', '5:00 PM'], rating: 4.9, reviews: 210, image: 'doctor-3' },
  { id: '4', name: 'Dr. Rohan Mehta', specialty: 'Neurologist', location: 'Chennai', availability: ['11:00 AM', '12:00 PM', '4:30 PM'], rating: 4.7, reviews: 76, image: 'doctor-4' },
  { id: '5', name: 'Dr. Aisha Khan', specialty: 'General Physician', location: 'Kolkata', availability: ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM'], rating: 4.8, reviews: 340, image: 'doctor-5' },
  { id: '6', name: 'Dr. Sameer Verma', specialty: 'Orthopedic Surgeon', location: 'Hyderabad', availability: ['2:00 PM', '3:00 PM'], rating: 4.9, reviews: 152, image: 'doctor-6' },
];

export const appointments: Appointment[] = [
  { id: '1', doctor: doctors[0], date: '2024-08-15', time: '2:00 PM', type: 'Video', status: 'Upcoming' },
  { id: '2', doctor: doctors[2], date: '2024-08-10', time: '9:30 AM', type: 'Audio', status: 'Completed' },
];

export const prescriptions: Prescription[] = [
  {
    id: 'p1',
    patientName: 'Amit Kumar',
    date: '2024-08-10',
    doctorName: 'Dr. Priya Patel',
    doctorSpecialty: 'Pediatrician',
    medications: [
      { name: 'Paracetamol 250mg Syrup', dosage: '5ml', frequency: '3 times a day' },
      { name: 'Amoxicillin 125mg', dosage: '1 tablet', frequency: 'Twice a day for 5 days' },
    ],
  },
  {
    id: 'p2',
    patientName: 'Sunita Devi',
    date: '2024-07-22',
    doctorName: 'Dr. Vikram Singh',
    doctorSpecialty: 'Dermatologist',
    medications: [
      { name: 'Betamethasone Cream', dosage: 'Apply thin layer', frequency: 'Twice a day' },
      { name: 'Cetirizine 10mg', dosage: '1 tablet', frequency: 'At night if itchy' },
    ],
  },
];

export const volunteers: Volunteer[] = [
  { id: 'v1', name: 'Rajesh Kumar', type: 'Paramedic', location: { lat: 28.6139, lng: 77.2090 } },
  { id: 'v2', name: 'Meena Kumari', type: 'Volunteer', location: { lat: 28.62, lng: 77.215 } },
  { id: 'v3', name: 'Sandeep Singh', type: 'Paramedic', location: { lat: 28.60, lng: 77.22 } },
  { id: 'v4', name: 'Pooja Sharma', type: 'Volunteer', location: { lat: 28.63, lng: 77.19 } },
];
