// Chatbot JavaScript
const chatbotIcon = document.getElementById('chatbot-icon');
const chatbotContainer = document.getElementById('chatbot-container');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotMessages = document.getElementById('chatbot-messages');
const chatbotOptions = document.getElementById('chatbot-options');

chatbotIcon.addEventListener('click', () => {
  chatbotContainer.style.display = 'flex';
  chatbotIcon.style.display = 'none';
  startConversation();
});

chatbotClose.addEventListener('click', () => {
  chatbotContainer.style.display = 'none';
  chatbotIcon.style.display = 'flex';
  chatbotMessages.innerHTML = '';
  chatbotOptions.innerHTML = '';
});

let currentStep = 'main';

// Expanded data with multiline, detailed answers including usage steps
const data = {
  main: {
    message: "Welcome! Please choose a topic:",
    options: [
      { text: "Appointments", next: "appointments" },
      { text: "Doctors & Consultations", next: "doctors" },
      { text: "Prescriptions", next: "prescriptions" },
      { text: "Reports Upload", next: "reports" },
      { text: "Pharmacy & Medicines", next: "pharmacy" },
      { text: "Billing & Payments", next: "billing" },
      { text: "Mental Health Support", next: "mentalhealth" },
      { text: "Insurance Info", next: "insurance" },
      { text: "Reminders & Notifications", next: "reminders" },
      { text: "Feedback & Support", next: "feedback" },
      { text: "Contact Us", next: "contact" },
      { text: "Privacy & Security", next: "privacy" },
      { text: "Exit", next: "exit" }
    ]
  },
  appointments: {
    message: "Appointments - What would you like to know?",
    options: [
      { text: "How to book an appointment?", next: "reply_book_appointments" },
      { text: "Can I reschedule my appointment?", next: "reply_reschedule_appointments" },
      { text: "How do I cancel an appointment?", next: "reply_cancel_appointments" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  doctors: {
    message: "Doctors & Consultations - Choose your question:",
    options: [
      { text: "What specialties are available?", next: "reply_doctor_specialties" },
      { text: "How to consult with a doctor?", next: "reply_how_consult" },
      { text: "Are video consultations available?", next: "reply_video_consult" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  prescriptions: {
    message: "Prescriptions - What help do you need?",
    options: [
      { text: "How to view my e-prescriptions?", next: "reply_view_prescriptions" },
      { text: "Process for prescription refill", next: "reply_refill_prescriptions" },
      { text: "Request for new prescriptions", next: "reply_new_prescriptions" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  reports: {
    message: "Reports Upload - Need help?",
    options: [
      { text: "How to upload medical reports?", next: "reply_upload_reports" },
      { text: "Which file types are accepted?", next: "reply_reports_filetypes" },
      { text: "How to view uploaded reports?", next: "reply_view_reports" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  pharmacy: {
    message: "Pharmacy & Medicines - Your questions:",
    options: [
      { text: "Check medicine availability", next: "reply_inventory" },
      { text: "How to order medicines?", next: "reply_order_medicines" },
      { text: "Track my medicine orders", next: "reply_order_status" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  billing: {
    message: "Billing & Payments FAQ:",
    options: [
      { text: "View bills and invoices", next: "reply_view_bills" },
      { text: "What payment methods are accepted?", next: "reply_payment_methods" },
      { text: "How to update payment information?", next: "reply_update_payment" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  mentalhealth: {
    message: "Mental Health Support - What do you want to know?",
    options: [
      { text: "Access mental health therapy sessions", next: "reply_therapy_sessions" },
      { text: "Find mental health resources", next: "reply_mental_resources" },
      { text: "Crisis support contacts", next: "reply_crisis_support" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  insurance: {
    message: "Insurance Information:",
    options: [
      { text: "What insurance plans are accepted?", next: "reply_insurance_accept" },
      { text: "How to submit insurance claims?", next: "reply_submit_claims" },
      { text: "Insurance FAQs", next: "reply_insurance_faqs" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  reminders: {
    message: "Reminders & Notifications:",
    options: [
      { text: "Set appointment reminders", next: "reply_set_reminders" },
      { text: "Manage notification preferences", next: "reply_manage_notifications" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  feedback: {
    message: "Feedback & Support options:",
    options: [
      { text: "Submit feedback or complaints", next: "reply_submit_feedback" },
      { text: "Report technical issues", next: "reply_report_issues" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  contact: {
    message: "Contact information:",
    options: [
      { text: "Email support", next: "reply_email_support" },
      { text: "Phone support", next: "reply_phone_support" },
      { text: "Office address", next: "reply_office_address" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  privacy: {
    message: "Privacy & Security information:",
    options: [
      { text: "How we protect your data", next: "reply_protect_data" },
      { text: "Your privacy rights", next: "reply_user_rights" },
      { text: "Data sharing policies", next: "reply_data_sharing" },
      { text: "Back to main menu", next: "main" }
    ]
  },
  exit: {
    message: "Thank you for using the Telemedicine Portal Chatbot! Wishing you good health!",
    options: []
  },

  /* Detailed multi-line answers including 'how to use portal' instructions */
  reply_book_appointments: {
    message: `To book an appointment:
1. Login to your dashboard.
2. Navigate to 'Appointment Scheduling'.
3. Select your preferred doctor and available time slot.
4. Confirm your appointment.
You will receive a confirmation email and notification afterwards.`
  },
  reply_reschedule_appointments: {
    message: `To reschedule an appointment:
1. Go to 'Appointment Scheduling' tab.
2. Select the appointment you want to reschedule.
3. Pick a new date/time.
4. Confirm changes.
This updates your schedule instantly.`
  },
  reply_cancel_appointments: {
    message: `To cancel an appointment:
1. Head to 'Appointment Scheduling' tab.
2. Choose the appointment for cancellation.
3. Click 'Cancel Appointment' and confirm.
You'll receive a cancellation receipt by email.`
  },
  reply_doctor_specialties: {
    message: `Our doctors include:
- General Medicine
- Pediatrics
- Dermatology
- Psychiatry
- Cardiology
You can view detailed bios and consult availability in the 'Doctors' tab.`
  },
  reply_how_consult: {
    message: `Consult a doctor by:
1. Booking an appointment in the 'Appointment Scheduling' tab.
2. For video calls, join via the link sent before your appointment.
3. For in-person visits, visit the clinic at the scheduled time.`
  },
  reply_video_consult: {
    message: `Yes, video consultations are available 24/7.
Simply book a video appointment and join via provided link on appointment day.`
  },
  reply_view_prescriptions: {
    message: `To view e-Prescriptions:
Go to the 'e-Prescriptions' tab from your dashboard.
You can also download PDFs or request refills there.`
  },
  reply_refill_prescriptions: {
    message: `Prescription refill:
1. Open 'e-Prescriptions'.
2. Select prescription to refill.
3. Submit refill request.
The pharmacy will process and notify you accordingly.`
  },
  reply_new_prescriptions: {
    message: `New prescriptions can be requested during doctor consultations.
You can also message your doctor through 'Secure Messaging' for new prescriptions.`
  },
  reply_upload_reports: {
    message: `To upload medical reports:
1. Visit the 'Document Upload' tab.
2. Click 'Upload Files' and select required documents.
3. Submit to save them securely linked to your profile.`
  },
  reply_reports_filetypes: {
    message: `Supported file formats for reports:
- PDF
- JPEG
- PNG
- DOCX
Max file size per upload is 10MB.`
  },
  reply_view_reports: {
    message: `View your reports anytime via the 'Documents' section in your dashboard.
You can download or share these securely when needed.`
  },
  reply_inventory: {
    message: `Check medicine availability:
Go to 'Medicine Inventory' tab and search for your medicines.
Stock levels and alternatives are displayed clearly.`
  },
  reply_order_medicines: {
    message: `Order medicines:
1. Browse 'Medicine Inventory'.
2. Add medicines to your cart.
3. Place your order and choose delivery or pickup.`
  },
  reply_order_status: {
    message: `Track orders in 'Orders' tab:
See current status, estimated delivery time,
and get updates by email or SMS notifications.`
  },
  reply_view_bills: {
    message: `View your bills:
Navigate to 'Payments' or 'Statistics' tabs
in your account to download invoices and payment history.`
  },
  reply_payment_methods: {
    message: `We accept:
- UPI payments
- Credit/Debit Cards
- Net Banking
- Mobile Wallets`
  },
  reply_update_payment: {
    message: `To update payment details:
Open 'Payment Settings' under your profile and
edit saved cards or payment info securely.`
  },
  reply_therapy_sessions: {
    message: `Access mental health support:
Book therapy or counseling sessions from the 'Mental Health Support' tab.
Confidential and convenient sessions available.`
  },
  reply_mental_resources: {
    message: `Find educational materials for mental wellbeing
in the 'Mental Health Support' section.`
  },
  reply_crisis_support: {
    message: `If in crisis,
please contact national helpline 24/7 at 1800-XXX-XXXX.`
  },
  reply_insurance_accept: {
    message: `We accept multiple insurance plans.
Check 'Insurance' section in your profile for specifics.`
  },
  reply_submit_claims: {
    message: `Submit insurance claims via the 'Insurance' tab.
Step-by-step guides and help available there.`
  },
  reply_insurance_faqs: {
    message: `Common insurance questions are answered under 'Insurance FAQs'.`
  },
  reply_set_reminders: {
    message: `Set reminders:
Enable notifications for appointments and medications
in the 'Reminders & Notifications' section.`
  },
  reply_manage_notifications: {
    message: `You can customize notification settings from your profile
under 'Notification Preferences'.`
  },
  reply_submit_feedback: {
    message: `We value your feedback.
Please use 'Feedback' tab to submit suggestions or complaints.`
  },
  reply_report_issues: {
    message: `Report issues through 'Feedback' tab.
Our team responds promptly.`
  },
  reply_email_support: {
    message: `Email support: support@telemedportal.com.`
  },
  reply_phone_support: {
    message: `Phone support: +91-XXXX-XXXXXX (9am to 6pm IST).`
  },
  reply_office_address: {
    message: `Our office:
123 Telemed Street,
Health City, India`
  },
  reply_protect_data: {
    message: `Your data is encrypted and stored securely,
protected by industry best practices including GDPR compliance.`
  },
  reply_user_rights: {
    message: `You have rights to access, modify, and delete your personal data
via your account settings.`
  },
  reply_data_sharing: {
    message: `We do not share your data with third parties without your explicit consent.`
  }
};

function showStep(stepKey) {
  chatbotMessages.innerHTML = '';
  chatbotOptions.innerHTML = '';
  currentStep = stepKey;

  const step = data[stepKey];
  if (!step) return;

  appendMessage('bot', step.message);

  if (step.options && step.options.length > 0) {
    for (const opt of step.options) {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt.text;
      btn.addEventListener('click', () => {
        appendMessage('user', opt.text);
        setTimeout(() => showStep(opt.next), 300);
      });
      chatbotOptions.appendChild(btn);
    }
  }
}

function appendMessage(sender, text) {
  const div = document.createElement('div');
  div.classList.add('message', sender);
  div.textContent = text;
  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function startConversation() {
  showStep('main');
}