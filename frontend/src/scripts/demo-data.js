export const PLANS = {
  "6m": {
    name: "6 Months Plan",
    duration: "6 Months",
    price: 5000,
    includedDoctors: 2
  },
  "12m": {
    name: "1 Year Plan",
    duration: "12 Months",
    price: 10000,
    includedDoctors: 4
  }
};

export const EXTRA_DOCTOR_PRICE = 500;

export const SA_PAGE_SIZE = 5;

export const PORTAL_DESCRIPTIONS = {
  dashboard: "Platform overview & activity",
  pending: "Clinic verification & onboarding",
  existing: "Approved clinic directory",
  history: "Billing & subscription records"
};

export const INITIAL_CLINICS = [
  {
    id: "req-1",
    ownerName: "Ranjan",
    clinicName: "RR Clinic",
    city: "Bangalore",
    area: "RR Nagar",
    phone: "+91 98452 10411",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "24 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "req-2",
    ownerName: "Karan",
    clinicName: "Sanjivini Clinic",
    city: "Bangalore",
    area: "Rajajinagar",
    phone: "+91 98452 10422",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "23 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "req-3",
    ownerName: "Dr. Meera Nair",
    clinicName: "Kaveri Family Care",
    city: "Bangalore",
    area: "Indiranagar",
    phone: "+91 98453 44219",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "22 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "req-4",
    ownerName: "Dr. Siddharth Rao",
    clinicName: "Deccan Multispeciality",
    city: "Hyderabad",
    area: "Jubilee Hills",
    phone: "+91 98490 77812",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "21 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "req-5",
    ownerName: "Ananya Deshmukh",
    clinicName: "Sahyadri Health Hub",
    city: "Pune",
    area: "Kothrud",
    phone: "+91 98220 55410",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "20 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "req-6",
    ownerName: "Vikram Kulkarni",
    clinicName: "Lotus Ortho Care",
    city: "Mumbai",
    area: "Bandra West",
    phone: "+91 98201 33981",
    registrationStatus: "Pending",
    subscriptionStatus: "Inactive",
    submittedAt: "19 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "hold-1",
    ownerName: "Pooja Sharma",
    clinicName: "Shanti Wellness Clinic",
    city: "Delhi",
    area: "Dwarka",
    phone: "+91 98111 45209",
    registrationStatus: "Hold",
    subscriptionStatus: "Inactive",
    submittedAt: "18 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "hold-2",
    ownerName: "Dr. Nikhil Verma",
    clinicName: "CarePoint Polyclinic",
    city: "Jaipur",
    area: "Malviya Nagar",
    phone: "+91 98290 61234",
    registrationStatus: "Hold",
    subscriptionStatus: "Inactive",
    submittedAt: "17 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "hold-3",
    ownerName: "Aarti Patel",
    clinicName: "Navjeevan Care",
    city: "Ahmedabad",
    area: "Satellite",
    phone: "+91 98250 77421",
    registrationStatus: "Hold",
    subscriptionStatus: "Inactive",
    submittedAt: "16 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "dec-1",
    ownerName: "Manoj Tiwari",
    clinicName: "CityLife Diagnostics",
    city: "Lucknow",
    area: "Gomti Nagar",
    phone: "+91 94150 22891",
    registrationStatus: "Declined",
    subscriptionStatus: "Inactive",
    submittedAt: "14 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "dec-2",
    ownerName: "Sneha Gupta",
    clinicName: "Horizon Health Clinic",
    city: "Indore",
    area: "Vijay Nagar",
    phone: "+91 98260 88342",
    registrationStatus: "Declined",
    subscriptionStatus: "Inactive",
    submittedAt: "12 Dec 2026",
    currentSubscription: null,
    subscriptionHistory: []
  },
  {
    id: "app-1",
    ownerName: "Manish",
    clinicName: "KC Clinic",
    city: "Bangalore",
    area: "RR Nagar",
    phone: "+91 98450 11223",
    registrationStatus: "Approved",
    subscriptionStatus: "Active",
    submittedAt: "10 Jan 2025",
    currentSubscription: {
      planName: "1 Year Plan",
      amountPaid: 22500,
      duration: "12 Months",
      includedDoctors: 5,
      additionalDoctors: 2,
      totalCapacity: 7,
      startDate: "18 Jul 2025",
      nextRenewal: "18 Jul 2026"
    },
    subscriptionHistory: [
      {
        plan: "1 Year Plan",
        doctors: 7,
        amount: 22500,
        dateTime: "18 Jul 2025, 03:45 PM",
        status: "Active"
      },
      {
        plan: "6 Months Plan",
        doctors: 4,
        amount: 12000,
        dateTime: "15 Jan 2025, 11:20 AM",
        status: "Inactive"
      }
    ]
  },
  {
    id: "app-2",
    ownerName: "Chinmay",
    clinicName: "Surana Clinic",
    city: "Bangalore",
    area: "Rajajinagar",
    phone: "+91 98451 22334",
    registrationStatus: "Approved",
    subscriptionStatus: "Inactive",
    submittedAt: "04 Nov 2024",
    currentSubscription: {
      planName: "6 Months Plan",
      amountPaid: 10500,
      duration: "6 Months",
      includedDoctors: 3,
      additionalDoctors: 1,
      totalCapacity: 4,
      startDate: "02 Jan 2025",
      nextRenewal: "02 Jul 2025"
    },
    subscriptionHistory: [
      {
        plan: "6 Months Plan",
        doctors: 4,
        amount: 10500,
        dateTime: "02 Jan 2025, 10:15 AM",
        status: "Inactive"
      },
      {
        plan: "6 Months Plan",
        doctors: 2,
        amount: 5000,
        dateTime: "01 Jul 2024, 02:30 PM",
        status: "Inactive"
      }
    ]
  },
  {
    id: "app-3",
    ownerName: "Dr. Kavitha Rao",
    clinicName: "Prana Health Clinic",
    city: "Bangalore",
    area: "Indiranagar",
    phone: "+91 98455 66778",
    registrationStatus: "Approved",
    subscriptionStatus: "Active",
    submittedAt: "18 Mar 2025",
    currentSubscription: {
      planName: "1 Year Plan",
      amountPaid: 11000,
      duration: "12 Months",
      includedDoctors: 4,
      additionalDoctors: 2,
      totalCapacity: 6,
      startDate: "10 Apr 2025",
      nextRenewal: "10 Apr 2026"
    },
    subscriptionHistory: [
      {
        plan: "1 Year Plan",
        doctors: 6,
        amount: 11000,
        dateTime: "10 Apr 2025, 04:10 PM",
        status: "Active"
      },
      {
        plan: "6 Months Plan",
        doctors: 3,
        amount: 5500,
        dateTime: "05 Oct 2024, 09:50 AM",
        status: "Inactive"
      }
    ]
  },
  {
    id: "app-4",
    ownerName: "Suresh Reddy",
    clinicName: "Banjara Care Centre",
    city: "Hyderabad",
    area: "Banjara Hills",
    phone: "+91 98491 55221",
    registrationStatus: "Approved",
    subscriptionStatus: "Active",
    submittedAt: "21 Feb 2025",
    currentSubscription: {
      planName: "1 Year Plan",
      amountPaid: 10500,
      duration: "12 Months",
      includedDoctors: 4,
      additionalDoctors: 1,
      totalCapacity: 5,
      startDate: "05 Mar 2025",
      nextRenewal: "05 Mar 2026"
    },
    subscriptionHistory: [
      {
        plan: "1 Year Plan",
        doctors: 5,
        amount: 10500,
        dateTime: "05 Mar 2025, 01:05 PM",
        status: "Active"
      },
      {
        plan: "6 Months Plan",
        doctors: 2,
        amount: 5000,
        dateTime: "02 Sep 2024, 11:40 AM",
        status: "Inactive"
      }
    ]
  },
  {
    id: "app-5",
    ownerName: "Dr. Deepika Iyer",
    clinicName: "Guindy Medical Hub",
    city: "Chennai",
    area: "Guindy",
    phone: "+91 98401 33445",
    registrationStatus: "Approved",
    subscriptionStatus: "Inactive",
    submittedAt: "11 Aug 2024",
    currentSubscription: {
      planName: "6 Months Plan",
      amountPaid: 6000,
      duration: "6 Months",
      includedDoctors: 2,
      additionalDoctors: 2,
      totalCapacity: 4,
      startDate: "20 Nov 2024",
      nextRenewal: "20 May 2025"
    },
    subscriptionHistory: [
      {
        plan: "6 Months Plan",
        doctors: 4,
        amount: 6000,
        dateTime: "20 Nov 2024, 05:25 PM",
        status: "Inactive"
      },
      {
        plan: "6 Months Plan",
        doctors: 2,
        amount: 5000,
        dateTime: "18 May 2024, 12:15 PM",
        status: "Inactive"
      }
    ]
  },
  {
    id: "app-6",
    ownerName: "Dr. Rohan Deshpande",
    clinicName: "Sahyadri Dental Care",
    city: "Pune",
    area: "Baner",
    phone: "+91 98221 90876",
    registrationStatus: "Approved",
    subscriptionStatus: "Active",
    submittedAt: "02 May 2025",
    currentSubscription: {
      planName: "6 Months Plan",
      amountPaid: 5500,
      duration: "6 Months",
      includedDoctors: 2,
      additionalDoctors: 1,
      totalCapacity: 3,
      startDate: "12 May 2025",
      nextRenewal: "12 Nov 2025"
    },
    subscriptionHistory: [
      {
        plan: "6 Months Plan",
        doctors: 3,
        amount: 5500,
        dateTime: "12 May 2025, 11:05 AM",
        status: "Active"
      }
    ]
  },
  {
    id: "app-7",
    ownerName: "Neha Joshi",
    clinicName: "Sunrise Family Clinic",
    city: "Mumbai",
    area: "Powai",
    phone: "+91 98204 71234",
    registrationStatus: "Approved",
    subscriptionStatus: "Active",
    submittedAt: "15 Apr 2025",
    currentSubscription: {
      planName: "1 Year Plan",
      amountPaid: 10000,
      duration: "12 Months",
      includedDoctors: 4,
      additionalDoctors: 0,
      totalCapacity: 4,
      startDate: "28 Apr 2025",
      nextRenewal: "28 Apr 2026"
    },
    subscriptionHistory: [
      {
        plan: "1 Year Plan",
        doctors: 4,
        amount: 10000,
        dateTime: "28 Apr 2025, 03:18 PM",
        status: "Active"
      },
      {
        plan: "6 Months Plan",
        doctors: 2,
        amount: 5000,
        dateTime: "25 Oct 2024, 10:42 AM",
        status: "Inactive"
      }
    ]
  }
];
