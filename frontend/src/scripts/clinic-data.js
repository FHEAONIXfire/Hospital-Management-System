export const DEMO_CLINIC_ID = "clinic-demo";

const doctors = [
  {
    id: "doctor-ananya-rao",
    clinicId: DEMO_CLINIC_ID,
    name: "Dr. Ananya Rao",
    specialization: "General Medicine",
    countryCode: "+91",
    mobileNumber: "9876543201"
  },
  {
    id: "doctor-vikram-shah",
    clinicId: DEMO_CLINIC_ID,
    name: "Dr. Vikram Shah",
    specialization: "Cardiology",
    countryCode: "+91",
    mobileNumber: "9876543202"
  }
];

let patients;
let appointments;
let nextPatientNumber = 1;
let nextAppointmentNumber = 5;

function getLocalDateString() {
  const currentDate = new Date();
  return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;
}

function getDoctorIdByName(doctorName) {
  return doctors.find((doctor) => doctor.name === doctorName)?.id;
}

function initializeDemoData() {
  if (patients && appointments) {
    return;
  }

  const todayDate = getLocalDateString();
  patients = [
    { id: "patient-manu", clinicId: DEMO_CLINIC_ID, doctorId: "doctor-ananya-rao", name: "Manu", age: 34, gender: "Male", mobileNumber: "9876543210", doctorName: "Dr. Ananya Rao" },
    { id: "patient-sandhya", clinicId: DEMO_CLINIC_ID, doctorId: "doctor-vikram-shah", name: "Sandhya", age: 29, gender: "Female", mobileNumber: "9876543210", doctorName: "Dr. Vikram Shah" },
    { id: "patient-naveen", clinicId: DEMO_CLINIC_ID, doctorId: "doctor-ananya-rao", name: "Naveen", age: 42, gender: "Male", mobileNumber: "9876543211", doctorName: "Dr. Ananya Rao" },
    { id: "patient-gagan", clinicId: DEMO_CLINIC_ID, doctorId: "doctor-vikram-shah", name: "Gagan", age: 37, gender: "Male", mobileNumber: "9876543212", doctorName: "Dr. Vikram Shah" }
  ];
  appointments = [
    { id: "appointment-1", clinicId: DEMO_CLINIC_ID, patientId: "patient-manu", patientName: "Manu", tokenId: 1, doctorId: "doctor-ananya-rao", doctorName: "Dr. Ananya Rao", status: "In Progress", appointmentDate: todayDate },
    { id: "appointment-2", clinicId: DEMO_CLINIC_ID, patientId: "patient-sandhya", patientName: "Sandhya", tokenId: 2, doctorId: "doctor-vikram-shah", doctorName: "Dr. Vikram Shah", status: "In Queue", appointmentDate: todayDate },
    { id: "appointment-3", clinicId: DEMO_CLINIC_ID, patientId: "patient-naveen", patientName: "Naveen", tokenId: 3, doctorId: "doctor-ananya-rao", doctorName: "Dr. Ananya Rao", status: "Completed", appointmentDate: todayDate },
    { id: "appointment-4", clinicId: DEMO_CLINIC_ID, patientId: "patient-gagan", patientName: "Gagan", tokenId: 4, doctorId: "doctor-vikram-shah", doctorName: "Dr. Vikram Shah", status: "Cancelled", appointmentDate: todayDate }
  ];
}

export function getPatients() {
  initializeDemoData();
  return patients;
}

export function getAppointments() {
  initializeDemoData();
  return appointments;
}

export function getDoctorId(doctorName) {
  return getDoctorIdByName(doctorName);
}

export function getDoctorByMobile(mobileNumber, countryCode = "+91") {
  return doctors.find((doctor) =>
    doctor.mobileNumber === mobileNumber && doctor.countryCode === countryCode
  ) || null;
}

export function getDoctorById(doctorId, clinicId) {
  return doctors.find((doctor) =>
    doctor.id === doctorId && doctor.clinicId === clinicId
  ) || null;
}

export function updateDoctor(doctorId, clinicId, updates) {
  const doctor = getDoctorById(doctorId, clinicId);
  if (!doctor) {
    return null;
  }

  Object.assign(doctor, {
    name: updates.name,
    specialization: updates.specialization,
    countryCode: updates.countryCode || doctor.countryCode,
    mobileNumber: updates.mobileNumber
  });
  return doctor;
}

export function findPatientsByMobile(mobileNumber) {
  return getPatients().filter((patient) => patient.mobileNumber === mobileNumber);
}

export function addPatient(patient) {
  const patientRecords = getPatients();
  const doctorId = patient.doctorId || getDoctorIdByName(patient.doctorName);
  const newPatient = {
    ...patient,
    id: patient.id || `patient-new-${nextPatientNumber}`,
    clinicId: patient.clinicId || DEMO_CLINIC_ID,
    doctorId
  };

  if (!patient.id) {
    nextPatientNumber += 1;
  }

  patientRecords.push(newPatient);
  return newPatient;
}

export function addAppointment(appointment) {
  const appointmentRecords = getAppointments();
  const clinicId = appointment.clinicId || DEMO_CLINIC_ID;
  const doctorId = appointment.doctorId || getDoctorIdByName(appointment.doctorName);
  const nextTokenId = appointmentRecords
    .filter((record) =>
      record.clinicId === clinicId &&
      record.doctorId === doctorId &&
      record.appointmentDate === appointment.appointmentDate
    )
    .reduce((highestToken, record) => Math.max(highestToken, record.tokenId), 0) + 1;
  const newAppointment = {
    ...appointment,
    id: appointment.id || `appointment-${nextAppointmentNumber}`,
    tokenId: nextTokenId,
    clinicId,
    doctorId
  };

  if (!appointment.id) {
    nextAppointmentNumber += 1;
  }

  appointmentRecords.push(newAppointment);
  return newAppointment;
}

export function updateAppointment(appointmentId, updates) {
  const appointment = getAppointments().find((record) => record.id === appointmentId);
  if (!appointment) {
    return null;
  }

  Object.assign(appointment, updates);
  return appointment;
}
