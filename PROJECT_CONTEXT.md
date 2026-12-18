# ClinicX — Project Context & Living Specification

> **Status:** Planning / Pre-Development (Tech stack not yet decided)
> **Last Updated:** 2026-12-18

---

## 1. Project Overview
**ClinicX** is a multi-tenant, subscription-based clinic management web application.
- Clinics register, get approved by the platform owner (Super Admin), subscribe to a plan (6-month or 1-year, with optional extra doctor capacity), and manage multiple branches, staff (doctors and receptionists), patients, token queues, consultations, and prescriptions.
- Patients can be registered either by a **Receptionist** at the front desk or by scanning a **branch-specific QR code** that opens a public registration page and issues a token and assigned doctor.

---

## 2. User Roles & Permissions
All roles share **one unified Mobile Number + OTP authentication system** and are redirected to their respective dashboards based on role.

1. **Super Admin** (Platform Owner)
   - *Can:* View, search, and filter clinic registration requests (`Pending`, `Hold`, `Declined`); Approve, Hold, or Decline clinics (with optional rejection reason); view existing approved clinics and their `Active`/`Inactive` subscription status; view clinic details and full subscription history.
   - *Cannot:* Manage internal clinic staff, branches, patients, appointments, or prescriptions.
2. **Clinic Admin** (Clinic Owner / Manager)
   - *Can:* Manage staff (add, view details/certificates, search, assign branch, toggle availability); manage branches (add, search, set timings); view/edit clinic profile; upgrade/renew subscription.
   - *Cannot:* Approve/decline clinics on the platform; access other clinics' data; run doctor consultations or write prescriptions.
3. **Receptionist** (Front-Desk Staff, branch-scoped)
   - *Can:* View today's appointments for their assigned branch; search by token ID or patient name; filter by doctor; cancel `In Queue` appointments; search patients by phone number; register new patients (including family members sharing a phone number); book appointments with available doctors in their branch and generate tokens.
   - *Cannot:* Manage staff/branches/subscriptions; write prescriptions; mark consultations complete.
4. **Doctor** (Clinical Staff)
   - *Can:* View only their own appointments for today; advance their queue (`Next`); write prescriptions, consultation notes, and follow-up dates in a single modal; view/update their own profile.
   - *Cannot:* View other doctors' queues/records; register patients; cancel appointments; manage staff, branches, or subscriptions.
5. **Patient** (Public QR Flow)
   - *Can:* Scan branch QR code, enter details, select an available doctor at that branch, and receive token confirmation.
   - *Cannot:* View other patients' data or clinic dashboards.

---

## 3. Page & Navigation Structure

### Public / Auth
- **Clinic Registration (Slide 1):** `Name`, `Phone number`, `Clinic name`, `City`, `Area`, `Next` button.
- **Unified OTP Login (Slides 4, 11, 18, 21):** `Mobile number` input, `Get OTP`, 4-digit OTP input, `Submit`.
- **Clinic Subscription (Slide 2):** 6-Month Plan (2 Doctors, ₹5,000) / 1-Year Plan (4 Doctors, ₹10,000), `Add Extra Doctors` (+ ₹500), `Proceed to pay`.
- **Payment Options (Slide 3):** `Credit Card`, `Debit card, Internet Banking`, `UPI`.
- **Add Login Mobile Number (Custom Addition):** Separate screen after payment to set/add the Clinic Admin's login mobile number.
- **Public QR Patient Registration (Custom Addition):** Branch-scoped public page opened via QR code.

### Super Admin Dashboard
- **Sidebar:** `ALL Request`, `Existing Clinic` | **Top:** `Logout`
- **All Requests (Slides 5–8):** Search (`clinic name, person name, area, city`), Status filter (`Pending`, `Hold`, `Declined`), Table (`Name`, `Clinic name`, `City`, `Area`, `status`, `action` dropdown: `Approve`, `Hold`, `decline`).
- **Existing Clinics (Slide 9):** Search (`name, status, area, city`), Table (`Name`, `Clinic Name`, `City`, `Area`, `Subscription Status`, `status`), clickable to open details.
- **Clinic Details & Subscription History (Slide 10):** Summary card (`Name`, `Clinic Name`, `City`, `Area`, `Phone number`) + `Subscription details` table (`Plans`, `Number of doctors`, `Amount`, `Date And Time`, `Status`).

### Clinic Admin Dashboard
- **Sidebar:** `Manage staffs`, `Manage Branches`, `Settings` | **Top:** `Logout`
- **Manage Staffs (Slide 12):** Search (`name, Designation`), `+ Add Staff`, Table (`Name`, `Designation`, `View info`, `Assign branch` dropdown, `Update Available status` toggle).
  - *Popup — Staff Details (Slide 13):* Name, Designation, Specialization, Phone Number, Qualification, Branch, Certificate (`view`), Status, `CLOSE`.
  - *Popup — Add Staff (Slide 14):* Name, Designation, Specialization, Phone Number, Qualification, Upload certificate, `Submit`.
- **Manage Branches (Slide 15):** Search (`branch`), `+ Add Branches`, Table (`Clinic Name`, `Branch`, `Timings`).
  - *Popup — Add Branch (Slide 16):* Read-only `Clinic Name` (bound to logged-in `clinic_id`), `Branch`, `Timings`, `Submit`.
- **Settings / Profile (Slide 17):** Editable Clinic Name & Phone Number (pencil icons), `Upgrade Subscription` button, `Submit` button.

### Receptionist Dashboard
- **Sidebar:** `Today Appointment`, `Add Patient` | **Top:** `Welcome <Name>!!`, `ClinicX`, `Logout`
- **Today Appointment (Slide 19):** Search (`Token Id Or Name`), `Select Doctor` filter, Table (`Name`, `Token Id`, `Doctor Name`, `Status`, `Cancel Appointment`).
- **Add Patient (Slide 20):** `Enter Phone number` lookup -> `Existing Patients` table (`Name`, `Age`, `Doctor Name`, `Select`) + `Registration Form` (`Name`, `Age`, `Gender`, `Select Doctor`, `Submit`) for new numbers or adding family members under an existing number. Returning patients can choose any available doctor for today's visit.

### Doctor Dashboard
- **Sidebar:** `Today Appointment`, `Settings` | **Top:** `Welcome Dr. <Name>!!`, `ClinicX`, `Logout`
- **Today Appointment (Slide 22):** Table (`name`, `Token number`, `Status`, `update` [`next`], `prescription` [`Write prescription`], `notes` + follow-up date). Clicking `Write prescription` opens a modal for medicines (name, dosage, frequency, duration) **and** consultation notes + follow-up date.
- **Settings (Slide 23):** Name, Specialization, editable Phone Number, `Submit`.

---

## 4. Confirmed Business Rules & Decisions
1. **Consistent Branding:** Always use **ClinicX** (not `ClinikX`).
2. **Onboarding & Payment Order:** Clinic registers -> waits for Super Admin approval -> logs in and pays -> sets/adds login mobile number on a dedicated screen after payment. *(Note: Clarify how the initial login before payment works if the separate login mobile number is added after payment—e.g. initial login uses registration phone number, then post-payment screen sets/updates or adds the Clinic Admin login number.)*
3. **Approval vs. Subscription Status:** Separate fields (`Pending`/`Hold`/`Approved`/`Declined` vs `Active`/`Inactive`).
4. **Login Access Control by Clinic Status:**
   - Unapproved (`Pending`, `Hold`, `Declined`): **Blocked at login** with a clear status message.
   - Approved + Expired (`Inactive` subscription): **Allowed in with read-only / upgrade-only access** so the Clinic Admin can renew/upgrade.
5. **Data-Driven Pricing:** Store plans and extra-doctor pricing in a `SubscriptionPlan` table (not hardcoded). Keep full subscription history.
6. **Doctor Plan Limit Rule:** The subscription's doctor limit (`base_doctor_limit + extra_doctors_count`) caps the **number of doctors toggled `Available` at one time**, not total created doctor profiles.
7. **Multi-Tenancy:** Every clinic-owned record carries `clinic_id` (and `branch_id` where applicable). Backend enforces tenant isolation on every request.
8. **Branch Scoping:** Receptionists and QR registration are scoped to their specific branch; only `Available` doctors in that branch are selectable.
9. **Add Branch Clinic Name (Slide 16):** Pre-filled/read-only from logged-in `clinic_id`; never an arbitrary text input.
10. **Non-Unique Patient Phones:** Family members can share a phone number; lookup returns all matching patients.
11. **Token Numbers:** Per-doctor, per-day sequential integers tied to `Appointment`, not global patient IDs.
12. **Cancellation Rule:** Only `In Queue` appointments can be cancelled; `In Progress`, `Completed`, and `Cancelled` cannot.
13. **Atomic Queue Transition:** Doctor's `Next` button atomically moves `In Progress` -> `Completed` and the next `In Queue` -> `In Progress`.
14. **Persisted Availability:** Doctor availability toggle is stored in the DB.
15. **Rejection Reason:** Store optional `rejection_reason` when Super Admin declines a clinic.
16. **External Providers:** OTP delivery and Payment gateway will be abstracted behind interfaces; providers to be chosen later.

---

## 5. Technology-Neutral Data Model
- `SubscriptionPlan`: `id`, `name`, `duration_months`, `base_doctor_limit`, `base_price`, `extra_doctor_price`, `is_active`
- `Clinic`: `id`, `owner_name`, `clinic_name`, `phone_number`, `city`, `area`, `registration_status`, `rejection_reason`, `created_at`
- `ClinicSubscription`: `id`, `clinic_id`, `plan_id`, `extra_doctors_count`, `total_doctors_allowed`, `amount_paid`, `start_date`, `end_date`, `status`, `created_at`
- `PaymentTransaction`: `id`, `clinic_id`, `subscription_id`, `payment_method`, `gateway_txn_id`, `amount`, `status`, `paid_at`
- `Branch`: `id`, `clinic_id`, `branch_name`, `timings`, `qr_code_slug`, `created_at`
- `User`: `id`, `clinic_id`, `branch_id`, `name`, `phone_number`, `role`, `is_active`
- `OTPVerification`: `id`, `phone_number`, `otp_code`, `expires_at`, `verified_at`, `attempts`
- `StaffProfile`: `id`, `user_id`, `clinic_id`, `branch_id`, `designation`, `specialization`, `qualification`, `certificate_url`, `is_available`
- `Patient`: `id`, `clinic_id`, `name`, `phone_number`, `age`, `gender`, `created_at`
- `Appointment`: `id`, `clinic_id`, `branch_id`, `patient_id`, `doctor_id`, `appointment_date`, `token_number`, `status`, `notes`, `follow_up_date`, `created_at`
- `Prescription`: `id`, `clinic_id`, `appointment_id`, `patient_id`, `doctor_id`, `medicines`, `created_at`

---

## 6. Screen-by-Screen Progress Checklist
- [ ] **Tech Stack Decision & Project Setup**
- [ ] **Screen 1:** Unified OTP Login (Slides 4, 11, 18, 21)
- [ ] **Screen 2:** Clinic Registration Form (Slide 1)
- [ ] **Screen 3:** Clinic Subscription Plan Selection (Slide 2)
- [ ] **Screen 4:** Payment Options & Verification (Slide 3)
- [ ] **Screen 5:** Add Login Mobile Number (Post-Payment Addition)
- [ ] **Screen 6:** Super Admin — All Requests: Pending / Hold / Declined (Slides 5–8)
- [ ] **Screen 7:** Super Admin — Existing Clinics (Slide 9)
- [ ] **Screen 8:** Super Admin — Clinic Details & Subscription History (Slide 10)
- [ ] **Screen 9:** Clinic Admin — Manage Branches & Add Branch (Slides 15–16)
- [ ] **Screen 10:** Clinic Admin — Manage Staffs, View Details & Add Staff (Slides 12–14)
- [ ] **Screen 11:** Clinic Admin — Settings & Upgrade Subscription (Slide 17)
- [ ] **Screen 12:** Receptionist — Add Patient & Phone Lookup (Slide 20)
- [ ] **Screen 13:** Receptionist — Today's Appointments & Cancel (Slide 19)
- [ ] **Screen 14:** Public QR Patient Self-Registration (Custom Addition)
- [ ] **Screen 15:** Doctor — Today's Appointments, Queue `Next`, Prescription & Notes Modal (Slide 22)
- [ ] **Screen 16:** Doctor — Settings & Profile (Slide 23)
