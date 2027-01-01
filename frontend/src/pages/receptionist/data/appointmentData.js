export const RECEPTIONIST_CLINIC_NAME = "Indira Clinic";

export const RECEPTIONIST_PROFILE = {
  name: "Sandhya",
  initial: "S",
  role: "Receptionist"
};

export const RECEPTIONIST_DOCTORS = [
  "Dr. Ruchitha",
  "Dr. Janardhan",
  "Dr. Vinayak"
];

export function createInitialAppointments() {
  return [
    {
      id: "rx-appointment-1",
      patientId: "rx-patient-1",
      patientName: "Manu",
      tokenId: 1,
      doctorName: "Dr. Ruchitha",
      status: "In Progress"
    },
    {
      id: "rx-appointment-2",
      patientId: "rx-patient-2",
      patientName: "Sandhya",
      tokenId: 2,
      doctorName: "Dr. Janardhan",
      status: "In Queue"
    },
    {
      id: "rx-appointment-3",
      patientId: "rx-patient-3",
      patientName: "Naveen",
      tokenId: 3,
      doctorName: "Dr. Ruchitha",
      status: "Completed"
    },
    {
      id: "rx-appointment-4",
      patientId: "rx-patient-4",
      patientName: "Gagan",
      tokenId: 4,
      doctorName: "Dr. Vinayak",
      status: "Cancelled"
    }
  ];
}

export function createInitialPatients() {
  return [
    {
      id: "rx-patient-1",
      name: "Manu",
      age: 34,
      gender: "Male",
      mobileNumber: "9876543210",
      doctorName: "Dr. Ruchitha"
    },
    {
      id: "rx-patient-2",
      name: "Sandhya",
      age: 29,
      gender: "Female",
      mobileNumber: "9876543210",
      doctorName: "Dr. Janardhan"
    },
    {
      id: "rx-patient-3",
      name: "Naveen",
      age: 42,
      gender: "Male",
      mobileNumber: "9876543211",
      doctorName: "Dr. Ruchitha"
    },
    {
      id: "rx-patient-4",
      name: "Gagan",
      age: 37,
      gender: "Male",
      mobileNumber: "9876543212",
      doctorName: "Dr. Vinayak"
    }
  ];
}
