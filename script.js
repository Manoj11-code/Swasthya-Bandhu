// ---------------- Users ----------------
let users = [
  { username: "doctor123", password: "doctor123", role: "doctor", name: "Dr. Aarav Mehta" },
  { username: "patient123", password: "patient123", role: "patient", name: "Ishita Verma" },
  { username: "pharma123", password: "pharma123", role: "pharmacist", name: "Rahul Saxena" },
  { username: "admin123",  password: "admin123", role: "admin", name: "Ananya Srivastava" }
];

let activeUser = null;
const app = document.getElementById("app");

// ---------------- Helper Functions ----------------
function getRandomId(){ return Math.floor(Math.random()*90000)+10000; }
function getRandomDate(startYear=2025){ 
    const start = new Date(`${startYear}-01-01`).getTime(); 
    const end = new Date(`${startYear}-12-31`).getTime(); 
    return new Date(start + Math.random() * (end-start)).toISOString().split("T")[0]; 
}
function getRandomElement(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
const usedIds = new Set();
function getUniqueId(){
    let id;
    do { id = getRandomId(); } while(usedIds.has(id));
    usedIds.add(id);
    return id;
}

// Unique feedback/messages for each role
const feedbackMessages = [
  "Very impressed with the new appointment system. Doctor was thorough!", "Thank you for clarifying my doubts!", "Online video call was smooth and easy.", "Best prescription experience ever.", "I appreciate the quick response.", "Great help provided when I needed it the most.", "Doctor listened and explained everything.", "Pharmacist advised me perfectly.", "Admin resolved my issue fast.", "Easy-to-use website and portal."
];
const pharmacistMessages = [
  "Order delivered before promised date.", "Medicine availability was excellent.", "Pricing is transparent and fair.", "Pharmacist was polite and knowledgeable.", "Prescription fulfilled with no hassle.", "Refill process very efficient.", "Helped suggest alternatives when stock was low.", "Appreciate the updates on my order.", "Dispensing was careful and informative.", "Pharmacist helped clarify dosage."
];
const doctorMessages = [
  "Consultation addressed all my issues.", "Prescribed exactly what I needed.", "Doctor was empathetic.", "Appointment was scheduled smoothly.", "Loved the user interface.", "Timely medical advice received.", "Doctor proactively followed up.", "Provided valuable health tips.", "Extremely professional and courteous.", "Very efficient and friendly."
];
const adminMessages = [
  "Admin fixed my login issue promptly.", "User management interface is easy.", "System statistics help me track usage.", "Resolved payment confusion quickly.", "Feedback process is transparent.", "Admin verified my documents promptly.", "Portal updates made workflow smoother.", "Communication is quick and effective.", "Support is always helpful.", "Admin ensured privacy and security."
];

// ---------------- Mock Data ----------------
const patientNames = ["Ishita Verma","Rohan Kapoor","Mehul Jain","Sneha Sharma","Tara Desai","Krish Naik","Prabhava P","Vedantha Krishna","Rajendra Prasad"];
const doctorNames = ["Dr. Aarav Mehta","Dr. Nisha Reddy","Dr. Krishna Mohan","Dr. Manjunath","Dr. Yethiraj","Dr. Suresh"];
const medicines = ["Paracetamol","Ibuprofen","Amoxicillin","Cetirizine","Azithromycin","Naproxen","Diclofenac","Aspirin"];
const conditions = ["Flu","Diabetes","Hypertension","Asthma","Migraine","Blood Pressure","Heart Attack","Dengue","Corona"];
const symptoms = ["Fever","Cough","Headache","Nausea","Fatigue","Cold","Stomach Ache"];

// Comprehensive Disease Database with 100 common diseases
const diseaseDatabase = [
  // Infectious Diseases
  { name: "Common Cold", symptoms: ["runny nose", "stuffy nose", "sneezing", "cough", "sore throat", "mild fever"], suggestion: "Rest, drink plenty of fluids, use saline nasal drops, and take over-the-counter pain relievers if needed. Usually resolves in 7-10 days." },
  { name: "Influenza (Flu)", symptoms: ["high fever", "body aches", "chills", "fatigue", "headache", "dry cough", "sore throat"], suggestion: "Rest, stay hydrated, take antiviral medications if prescribed within 48 hours of symptom onset. Seek medical care if breathing becomes difficult." },
  { name: "COVID-19", symptoms: ["fever", "dry cough", "fatigue", "loss of taste", "loss of smell", "shortness of breath", "chest pain"], suggestion: "Isolate immediately, monitor oxygen levels, rest, stay hydrated. Seek emergency care if breathing difficulty, chest pain, or high fever persists." },
  { name: "Pneumonia", symptoms: ["chest pain", "difficulty breathing", "fever", "productive cough", "chills", "fatigue"], suggestion: "Seek immediate medical attention. Treatment typically includes antibiotics, rest, and supportive care. May require hospitalization in severe cases." },
  { name: "Bronchitis", symptoms: ["persistent cough", "mucus production", "chest discomfort", "mild fever", "fatigue"], suggestion: "Rest, drink warm liquids, use humidifier, avoid irritants. Most cases resolve without antibiotics. See doctor if symptoms worsen or persist beyond 3 weeks." },
  { name: "Strep Throat", symptoms: ["severe sore throat", "pain swallowing", "fever", "red tonsils", "white patches throat"], suggestion: "See doctor immediately for throat culture and antibiotic treatment. Complete full course of prescribed antibiotics to prevent complications." },
  { name: "Sinusitis", symptoms: ["facial pressure", "nasal congestion", "thick nasal discharge", "reduced smell", "headache", "tooth pain"], suggestion: "Use saline nasal irrigation, decongestants, and pain relievers. See doctor if symptoms persist beyond 10 days or worsen after initial improvement." },
  { name: "Urinary Tract Infection", symptoms: ["burning urination", "frequent urination", "cloudy urine", "pelvic pain", "strong urine odor"], suggestion: "Drink plenty of water, see doctor for antibiotic treatment. Don't delay treatment as infection can spread to kidneys." },
  { name: "Food Poisoning", symptoms: ["nausea", "vomiting", "diarrhea", "stomach cramps", "fever", "headache"], suggestion: "Stay hydrated with clear fluids, rest, avoid solid foods initially. Seek medical care if severe dehydration, high fever, or bloody stools occur." },
  { name: "Gastroenteritis", symptoms: ["diarrhea", "vomiting", "stomach cramps", "nausea", "low-grade fever"], suggestion: "Replace fluids and electrolytes, eat bland foods when tolerated. Seek care if signs of severe dehydration or symptoms persist beyond 3 days." },

  // Chronic Diseases
  { name: "Type 2 Diabetes", symptoms: ["increased thirst", "frequent urination", "unexplained weight loss", "fatigue", "blurred vision", "slow healing wounds"], suggestion: "Consult endocrinologist for blood sugar management, adopt healthy diet, regular exercise, monitor blood glucose levels, take medications as prescribed." },
  { name: "Type 1 Diabetes", symptoms: ["extreme thirst", "frequent urination", "weight loss", "fatigue", "fruity breath odor", "nausea"], suggestion: "Seek immediate medical attention for insulin therapy initiation, blood sugar monitoring, and diabetes education. This is a medical emergency if severe." },
  { name: "Hypertension", symptoms: ["headaches", "shortness of breath", "nosebleeds", "chest pain", "dizziness", "vision changes"], suggestion: "Monitor blood pressure regularly, reduce sodium intake, maintain healthy weight, exercise regularly, take prescribed medications, limit alcohol." },
  { name: "Hypotension", symptoms: ["dizziness", "fainting", "fatigue", "nausea", "cold skin", "rapid breathing"], suggestion: "Increase fluid and salt intake, wear compression stockings, rise slowly from sitting/lying, consult doctor for underlying cause evaluation." },
  { name: "Asthma", symptoms: ["wheezing", "shortness of breath", "chest tightness", "persistent cough", "difficulty sleeping due to breathing"], suggestion: "Use rescue inhaler as prescribed, avoid triggers, take controller medications daily, have asthma action plan, seek emergency care for severe attacks." },
  { name: "COPD", symptoms: ["chronic cough", "shortness of breath", "wheezing", "chest tightness", "frequent respiratory infections"], suggestion: "Stop smoking immediately, use prescribed inhalers, pulmonary rehabilitation, oxygen therapy if needed, get vaccinated against flu and pneumonia." },

  // Cardiovascular Diseases
  { name: "Heart Attack", symptoms: ["chest pain", "left arm pain", "shortness of breath", "sweating", "nausea", "lightheadedness"], suggestion: "CALL 911 IMMEDIATELY! Chew aspirin if not allergic, rest in comfortable position, do not drive yourself to hospital." },
  { name: "Angina", symptoms: ["chest pain", "pressure in chest", "pain radiating to arms", "shortness of breath", "fatigue"], suggestion: "Rest immediately, use prescribed nitroglycerin, seek medical evaluation, may need cardiac catheterization or stress testing." },
  { name: "Heart Failure", symptoms: ["shortness of breath", "swollen legs", "fatigue", "rapid heartbeat", "persistent cough", "weight gain"], suggestion: "Follow prescribed medications, limit sodium and fluids, daily weight monitoring, regular exercise as tolerated, see cardiologist regularly." },
  { name: "Arrhythmia", symptoms: ["irregular heartbeat", "palpitations", "chest pain", "shortness of breath", "dizziness", "fainting"], suggestion: "Monitor heart rate, avoid stimulants, take prescribed medications, consider cardiac monitoring, seek emergency care if severe symptoms." },

  // Gastrointestinal Diseases
  { name: "GERD", symptoms: ["heartburn", "acid reflux", "chest pain", "difficulty swallowing", "regurgitation", "chronic cough"], suggestion: "Elevate head while sleeping, avoid trigger foods, eat smaller meals, lose weight if needed, take prescribed acid reducers." },
  { name: "Peptic Ulcer", symptoms: ["burning stomach pain", "bloating", "heartburn", "nausea", "dark stools", "unexplained weight loss"], suggestion: "Test for H. pylori bacteria, take prescribed antibiotics and acid reducers, avoid NSAIDs, stop smoking, limit alcohol." },
  { name: "Irritable Bowel Syndrome", symptoms: ["abdominal pain", "cramping", "diarrhea", "constipation", "gas", "bloating"], suggestion: "Identify trigger foods, increase fiber gradually, manage stress, consider probiotics, medications for symptom control as needed." },
  { name: "Inflammatory Bowel Disease", symptoms: ["abdominal pain", "diarrhea", "rectal bleeding", "weight loss", "fatigue", "fever"], suggestion: "Consult gastroenterologist for proper diagnosis, anti-inflammatory medications, immunosuppressants if needed, nutritional support." },
  { name: "Gallstones", symptoms: ["severe abdominal pain", "back pain", "right shoulder pain", "nausea", "vomiting", "fever"], suggestion: "Avoid fatty foods, maintain healthy weight, seek medical evaluation for possible surgical removal if symptoms are severe." },
  { name: "Appendicitis", symptoms: ["abdominal pain starting near navel", "pain moving to lower right", "nausea", "vomiting", "fever", "loss of appetite"], suggestion: "SEEK IMMEDIATE MEDICAL ATTENTION! This is a surgical emergency. Do not eat, drink, or take pain medications." },

  // Neurological Diseases
  { name: "Migraine", symptoms: ["severe headache", "nausea", "vomiting", "light sensitivity", "sound sensitivity", "visual disturbances"], suggestion: "Rest in dark, quiet room, apply cold/warm compress, take prescribed medications, identify and avoid triggers, maintain regular sleep schedule." },
  { name: "Tension Headache", symptoms: ["dull headache", "pressure around head", "tight neck muscles", "mild nausea", "fatigue"], suggestion: "Apply heat/cold therapy, massage temples and neck, practice relaxation techniques, over-the-counter pain relievers, stress management." },
  { name: "Cluster Headache", symptoms: ["severe eye pain", "tearing", "nasal congestion", "restlessness", "pain on one side"], suggestion: "Use prescribed oxygen therapy, triptans, avoid alcohol during cluster periods, maintain regular sleep schedule, consult neurologist." },
  { name: "Stroke", symptoms: ["sudden weakness", "facial drooping", "speech difficulty", "confusion", "severe headache", "vision loss"], suggestion: "CALL 911 IMMEDIATELY! Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call emergency. Every minute counts." },
  { name: "Epilepsy", symptoms: ["seizures", "temporary confusion", "staring spells", "uncontrollable movements", "loss of consciousness"], suggestion: "Take prescribed anti-seizure medications regularly, avoid known triggers, wear medical alert bracelet, have seizure action plan." },
  { name: "Alzheimer's Disease", symptoms: ["memory loss", "confusion", "difficulty planning", "problems with words", "misplacing things", "mood changes"], suggestion: "Consult neurologist for diagnosis, consider medications to slow progression, create safe environment, establish routines, family support." },
  { name: "Parkinson's Disease", symptoms: ["tremor", "rigid muscles", "slow movement", "impaired balance", "speech changes"], suggestion: "Take prescribed medications, physical therapy, occupational therapy, speech therapy, regular exercise, support groups." },

  // Mental Health Disorders
  { name: "Depression", symptoms: ["persistent sadness", "loss of interest", "fatigue", "sleep changes", "appetite changes", "hopelessness"], suggestion: "Seek professional counseling, consider antidepressant medications, regular exercise, social support, maintain routine, crisis hotline if needed." },
  { name: "Anxiety Disorder", symptoms: ["excessive worry", "restlessness", "fatigue", "difficulty concentrating", "muscle tension", "sleep problems"], suggestion: "Practice relaxation techniques, cognitive behavioral therapy, medications if needed, regular exercise, limit caffeine, stress management." },
  { name: "Panic Disorder", symptoms: ["panic attacks", "heart palpitations", "sweating", "trembling", "shortness of breath", "fear of dying"], suggestion: "Learn breathing techniques, therapy for coping strategies, medications if prescribed, avoid caffeine and stimulants, regular exercise." },
  { name: "Bipolar Disorder", symptoms: ["mood swings", "manic episodes", "depression", "increased energy", "decreased need for sleep", "poor judgment"], suggestion: "Maintain medication regimen, mood tracking, therapy, regular sleep schedule, avoid drugs and alcohol, family support and education." },

  // Musculoskeletal Disorders
  { name: "Arthritis", symptoms: ["joint pain", "stiffness", "swelling", "reduced range of motion", "warmth in joints"], suggestion: "Anti-inflammatory medications, gentle exercise, hot/cold therapy, weight management, physical therapy, joint protection techniques." },
  { name: "Osteoporosis", symptoms: ["back pain", "loss of height", "stooped posture", "bone fractures", "brittle bones"], suggestion: "Calcium and vitamin D supplements, weight-bearing exercise, fall prevention, bone density monitoring, medications to strengthen bones." },
  { name: "Fibromyalgia", symptoms: ["widespread pain", "tender points", "fatigue", "sleep problems", "cognitive difficulties"], suggestion: "Pain medications, gentle exercise, sleep hygiene, stress management, heat therapy, gradual activity increase, multidisciplinary approach." },
  { name: "Back Pain", symptoms: ["lower back pain", "muscle spasms", "stiffness", "pain radiating to legs", "difficulty moving"], suggestion: "Rest for 1-2 days, gentle stretching, heat/ice therapy, over-the-counter pain relievers, physical therapy, proper lifting techniques." },
  { name: "Carpal Tunnel Syndrome", symptoms: ["hand numbness", "tingling fingers", "weak grip", "pain in wrist", "symptoms worse at night"], suggestion: "Wrist splinting, especially at night, anti-inflammatory medications, ergonomic workplace adjustments, steroid injections, surgery if severe." },

  // Skin Conditions
  { name: "Eczema", symptoms: ["itchy skin", "red patches", "dry skin", "cracked skin", "inflamed skin"], suggestion: "Use gentle moisturizers, avoid irritants, apply topical corticosteroids as prescribed, lukewarm baths, cotton clothing." },
  { name: "Psoriasis", symptoms: ["red patches with scales", "itchy skin", "burning sensation", "thick nails", "joint pain"], suggestion: "Topical treatments, phototherapy, systemic medications if severe, moisturizing, stress management, avoid triggers." },
  { name: "Acne", symptoms: ["blackheads", "whiteheads", "pimples", "oily skin", "scarring"], suggestion: "Gentle cleansing, topical retinoids, benzoyl peroxide, avoid picking, oil-free cosmetics, dermatologist consultation for severe cases." },
  { name: "Rosacea", symptoms: ["facial redness", "bumps and pimples", "visible blood vessels", "eye irritation", "burning sensation"], suggestion: "Identify and avoid triggers, use gentle skin care, sun protection, topical medications, oral antibiotics if needed." },
  { name: "Dermatitis", symptoms: ["red rash", "itching", "swelling", "blistering", "skin irritation"], suggestion: "Identify and avoid allergens/irritants, use hypoallergenic products, topical corticosteroids, cool compresses, moisturizers." },

  // Eye Conditions
  { name: "Conjunctivitis", symptoms: ["red eyes", "itchy eyes", "discharge", "tearing", "gritty feeling"], suggestion: "Warm compresses, avoid touching eyes, wash hands frequently, artificial tears, antibiotic drops if bacterial, antihistamines if allergic." },
  { name: "Glaucoma", symptoms: ["gradual vision loss", "eye pressure", "halos around lights", "eye pain", "nausea"], suggestion: "Regular eye exams, prescribed eye drops, laser therapy, surgery if needed, monitor eye pressure, protect remaining vision." },
  { name: "Cataracts", symptoms: ["cloudy vision", "glare sensitivity", "double vision", "faded colors", "frequent prescription changes"], suggestion: "Regular eye exams, stronger lighting for reading, anti-glare sunglasses, surgical removal when vision significantly impaired." },
  { name: "Dry Eyes", symptoms: ["burning sensation", "gritty feeling", "excessive tearing", "blurred vision", "eye fatigue"], suggestion: "Artificial tears, humidify environment, take breaks from screens, blink more often, omega-3 supplements, avoid air drafts." },

  // Endocrine Disorders
  { name: "Hypothyroidism", symptoms: ["fatigue", "weight gain", "cold intolerance", "dry skin", "hair loss", "depression"], suggestion: "Take prescribed thyroid hormone replacement daily, regular blood tests to monitor levels, consistent timing of medication." },
  { name: "Hyperthyroidism", symptoms: ["weight loss", "rapid heartbeat", "nervousness", "sweating", "heat intolerance", "tremor"], suggestion: "Anti-thyroid medications, radioactive iodine therapy, or surgery as recommended, beta-blockers for symptoms, regular monitoring." },
  { name: "Cushing's Syndrome", symptoms: ["weight gain in trunk", "purple stretch marks", "high blood pressure", "weak muscles", "mood changes"], suggestion: "Treat underlying cause, medications to control cortisol, surgery if tumor present, manage complications like diabetes and hypertension." },
  { name: "Addison's Disease", symptoms: ["fatigue", "weight loss", "low blood pressure", "skin darkening", "salt craving"], suggestion: "Hormone replacement therapy, increase salt intake, medical alert bracelet, stress dose steroids during illness, emergency injection kit." },

  // Kidney and Urinary Disorders
  { name: "Kidney Stones", symptoms: ["severe side pain", "back pain", "blood in urine", "nausea", "vomiting", "frequent urination"], suggestion: "Drink plenty of water, pain management, strain urine to collect stones, medications to help pass stones, surgery if large or obstructive." },
  { name: "Chronic Kidney Disease", symptoms: ["fatigue", "swelling", "shortness of breath", "nausea", "decreased urination", "confusion"], suggestion: "Control blood pressure and diabetes, limit protein and sodium, regular monitoring, medications for complications, dialysis if severe." },
  { name: "Bladder Infection", symptoms: ["burning urination", "frequent urination", "pelvic pressure", "strong urine odor", "cloudy urine"], suggestion: "Complete course of prescribed antibiotics, drink plenty of water, urinate frequently, wipe front to back, cranberry juice may help prevent." },

  // Blood Disorders
  { name: "Anemia", symptoms: ["fatigue", "weakness", "pale skin", "shortness of breath", "cold hands and feet", "brittle nails"], suggestion: "Iron supplements if iron deficient, treat underlying cause, eat iron-rich foods, vitamin B12 or folate supplements if needed." },
  { name: "High Cholesterol", symptoms: ["no symptoms usually", "chest pain", "heart attack risk", "stroke risk"], suggestion: "Low saturated fat diet, regular exercise, maintain healthy weight, prescribed statin medications, regular cholesterol monitoring." },
  { name: "Blood Clots", symptoms: ["leg swelling", "leg pain", "warmth in leg", "red skin", "shortness of breath if pulmonary"], suggestion: "SEEK IMMEDIATE MEDICAL ATTENTION! Blood thinning medications, compression stockings, avoid prolonged sitting, regular monitoring." },

  // Respiratory Disorders
  { name: "Sleep Apnea", symptoms: ["loud snoring", "gasping during sleep", "morning headache", "excessive daytime sleepiness", "difficulty concentrating"], suggestion: "Weight loss, CPAP machine, avoid alcohol and sedatives, sleep on side, treat nasal congestion, surgery in severe cases." },
  { name: "Pulmonary Embolism", symptoms: ["sudden shortness of breath", "chest pain", "rapid heart rate", "coughing up blood", "leg swelling"], suggestion: "EMERGENCY! Call 911 immediately. This is a life-threatening condition requiring immediate anticoagulation and possibly thrombolytic therapy." },
  { name: "Tuberculosis", symptoms: ["persistent cough", "chest pain", "coughing up blood", "fatigue", "weight loss", "night sweats"], suggestion: "Complete prescribed antibiotic course (6+ months), isolation initially, regular follow-up, nutritional support, contact tracing." },

  // Allergic Conditions
  { name: "Allergic Rhinitis", symptoms: ["sneezing", "runny nose", "itchy eyes", "nasal congestion", "postnasal drip"], suggestion: "Avoid allergens, antihistamines, nasal corticosteroids, decongestants, allergy shots for severe cases, saline nasal rinses." },
  { name: "Food Allergies", symptoms: ["hives", "swelling", "nausea", "vomiting", "diarrhea", "difficulty breathing"], suggestion: "Strict avoidance of trigger foods, carry epinephrine auto-injector, read food labels carefully, medical alert bracelet, emergency action plan." },
  { name: "Drug Allergies", symptoms: ["skin rash", "hives", "swelling", "difficulty breathing", "nausea", "dizziness"], suggestion: "Discontinue suspected medication immediately, seek medical attention, carry medical alert information, inform all healthcare providers." },

  // Women's Health
  { name: "Menstrual Disorders", symptoms: ["irregular periods", "heavy bleeding", "severe cramping", "mood changes", "bloating"], suggestion: "Track menstrual cycles, hormonal birth control, pain management, iron supplements if anemic, gynecologist evaluation for severe symptoms." },
  { name: "Menopause", symptoms: ["hot flashes", "night sweats", "mood swings", "vaginal dryness", "sleep problems"], suggestion: "Hormone replacement therapy if appropriate, lifestyle modifications, calcium and vitamin D, regular exercise, stress management." },
  { name: "Osteoarthritis", symptoms: ["joint pain", "stiffness", "reduced mobility", "joint swelling", "bone spurs"], suggestion: "Weight management, low-impact exercise, hot/cold therapy, pain medications, physical therapy, joint injections if needed." },

  // Men's Health
  { name: "Benign Prostatic Hyperplasia", symptoms: ["difficulty urinating", "weak urine stream", "frequent urination", "incomplete bladder emptying"], suggestion: "Medications to relax prostate, avoid caffeine and alcohol before bed, double voiding technique, surgery for severe cases." },
  { name: "Erectile Dysfunction", symptoms: ["difficulty achieving erection", "difficulty maintaining erection", "reduced sexual desire"], suggestion: "Address underlying health conditions, lifestyle changes, oral medications, counseling, avoid smoking and excessive alcohol." },

  // Other Common Conditions
  { name: "Vitamin D Deficiency", symptoms: ["bone pain", "muscle weakness", "fatigue", "frequent infections", "depression"], suggestion: "Vitamin D supplements, increase sun exposure safely, eat vitamin D-rich foods, regular monitoring of blood levels." },
  { name: "Iron Deficiency", symptoms: ["fatigue", "weakness", "pale skin", "brittle nails", "unusual cravings for ice or starch"], suggestion: "Iron supplements, eat iron-rich foods with vitamin C, treat underlying cause of blood loss, avoid tea/coffee with iron-rich meals." },
  { name: "Dehydration", symptoms: ["thirst", "dry mouth", "less frequent urination", "dark urine", "fatigue", "dizziness"], suggestion: "Increase fluid intake gradually, oral rehydration solutions, avoid alcohol and caffeine, seek medical care if severe or vomiting prevents fluid intake." },
  { name: "Heat Exhaustion", symptoms: ["heavy sweating", "weakness", "nausea", "headache", "muscle cramps", "cool moist skin"], suggestion: "Move to cool environment, remove excess clothing, apply cool water to skin, drink cool fluids, rest, seek medical care if no improvement." },
  { name: "Hypothermia", symptoms: ["shivering", "confusion", "loss of coordination", "slurred speech", "drowsiness"], suggestion: "EMERGENCY! Move to warm environment, remove wet clothing, gradual rewarming, warm drinks if conscious, seek immediate medical attention." }
];

// Intelligent Symptom Matching Algorithm
function analyzeSymptoms(symptomText) {
  const inputText = symptomText.toLowerCase().trim();
  const matches = [];
  
  // Score each disease based on symptom matches
  diseaseDatabase.forEach(disease => {
    let score = 0;
    let matchedSymptoms = [];
    
    disease.symptoms.forEach(symptom => {
      const symptomWords = symptom.toLowerCase().split(' ');
      
      // Check for exact phrase match
      if (inputText.includes(symptom.toLowerCase())) {
        score += 10;
        matchedSymptoms.push(symptom);
      } else {
        // Check for partial word matches
        let partialMatches = 0;
        symptomWords.forEach(word => {
          if (word.length > 3 && inputText.includes(word)) {
            partialMatches++;
          }
        });
        
        // If most words in symptom match, give partial score
        if (partialMatches >= symptomWords.length * 0.6) {
          score += 5;
          matchedSymptoms.push(symptom);
        }
      }
    });
    
    // Additional keyword matching for common terms
    const commonKeywords = {
      'pain': ['pain', 'ache', 'hurt', 'sore', 'tender'],
      'fever': ['fever', 'temperature', 'hot', 'burning up'],
      'cough': ['cough', 'coughing', 'hacking'],
      'headache': ['headache', 'head pain', 'migraine'],
      'nausea': ['nausea', 'nauseous', 'sick', 'queasy'],
      'fatigue': ['tired', 'exhausted', 'fatigue', 'weak', 'weakness'],
      'breathing': ['breathing', 'breath', 'shortness', 'wheezing'],
      'dizzy': ['dizzy', 'dizziness', 'lightheaded', 'faint'],
      'swelling': ['swelling', 'swollen', 'bloated', 'puffiness']
    };
    
    Object.keys(commonKeywords).forEach(key => {
      const keywords = commonKeywords[key];
      keywords.forEach(keyword => {
        if (inputText.includes(keyword) && 
            disease.symptoms.some(s => s.toLowerCase().includes(key))) {
          score += 2;
        }
      });
    });
    
    if (score > 0) {
      matches.push({
        disease: disease.name,
        score: score,
        matchedSymptoms: matchedSymptoms,
        suggestion: disease.suggestion,
        allSymptoms: disease.symptoms
      });
    }
  });
  
  // Sort by score (highest first) and return top matches
  matches.sort((a, b) => b.score - a.score);
  
  // Return top 5 matches or all if fewer than 5
  return matches.slice(0, Math.min(5, matches.length));
}

// Helper function to get general health advice
function getGeneralHealthAdvice() {
  return {
    advice: "For unrecognized symptoms, consider general health measures: rest, hydration, monitor symptoms, and consult healthcare provider if symptoms persist, worsen, or if you have concerns.",
    emergency: "Seek immediate medical attention for: difficulty breathing, chest pain, severe bleeding, loss of consciousness, severe abdominal pain, signs of stroke (FAST: Face drooping, Arm weakness, Speech difficulty, Time to call 911)."
  };
}

// ---------------- Doctor Mock Data ----------------
const mockData = { doctorData: { patients: [] }, patientData: {}, pharmacistData: {}, adminData: {} };

// Generate patients with unique IDs
mockData.doctorData.patients = patientNames.map(name=>({ 
    id: getUniqueId(), 
    name, 
    lastVisit: getRandomDate(), 
    lastCondition: getRandomElement(conditions)
}));

// Map patient names to IDs
const patientIdMap = {};
mockData.doctorData.patients.forEach(p=>patientIdMap[p.name] = p.id);

// Appointments
mockData.doctorData.appointments = patientNames.map(name=>({ 
    id: patientIdMap[name], 
    patient: name, 
    date: getRandomDate(), 
    status: getRandomElement(["Confirmed","Pending","Cancelled"]) 
}));

// Prescriptions
mockData.doctorData.prescriptions = mockData.doctorData.patients.map(p=>({
    id: p.id,
    patient: p.name,
    med: getRandomElement(medicines),
    date: getRandomDate()
}));

// Consultation History
mockData.doctorData.consultationHistory = mockData.doctorData.patients.map(p=>({
    id: p.id,
    patient: p.name,
    summary: `Consultation for ${getRandomElement(conditions)}. Notes: ${getRandomElement(["Improvement noted","Follow-up needed","Prescribed medication"])}`,
    date: getRandomDate()
}));

// Vitals
mockData.doctorData.vitals = patientNames.map(name=>({ 
    patient: name, 
    BP:`${Math.floor(Math.random()*40)+100}/${Math.floor(Math.random()*30)+60}`, 
    HeartRate: Math.floor(Math.random()*40)+60, 
    Temperature: (36+Math.random()*2).toFixed(1), 
    Respiration: Math.floor(Math.random()*10)+16 
}));

// Symptom Check
mockData.doctorData.symptomCheck = patientNames.map(name=>({ 
    patient: name, 
    symptom: getRandomElement(symptoms), 
    suggestion: ["Rest, hydration, consult if persists",""] 
}));

// Messaging: Now unique!
mockData.doctorData.messaging = patientNames.map((name,i)=>({
    from: name,
    message: getRandomElement(doctorMessages),
    date: getRandomDate()
}));

// Analytics
mockData.doctorData.analytics = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    consultations: Array.from({length:7},()=>Math.floor(Math.random()*10)+1),
    earnings: Array.from({length:7},()=>Math.floor(Math.random()*10000)+200)
};

// ---------------- Patient-specific mock data ----------------
patientNames.forEach((name, i) => {
    const id = patientIdMap[name];
    const numAppointments = Math.floor(Math.random()*5)+2; // 2-6 appointments
    const numPrescriptions = Math.floor(Math.random()*5)+2;
    const numConsultations = Math.floor(Math.random()*5)+2;
    const numMessages = Math.floor(Math.random()*5)+2;

    mockData.patientData[id] = {
        profile: mockData.doctorData.patients.find(p=>p.id===id),
        appointments: Array.from({length:numAppointments},()=>({
            date: getRandomDate(),
            status: getRandomElement(["Confirmed","Pending","Cancelled"])
        })),
        prescriptions: Array.from({length:numPrescriptions},()=>({
            med: getRandomElement(medicines),
            date: getRandomDate()
        })),
        consultations: Array.from({length:numConsultations},()=>({
            date: getRandomDate(),
            summary: `Consultation for ${getRandomElement(conditions)}. Notes: ${getRandomElement(["Improvement noted","Follow-up needed","Prescribed medication"])}`
        })),
        messages: Array.from({length:numMessages},()=>({
            message: getRandomElement(feedbackMessages),
            date: getRandomDate()
        })),
        symptomCheck: [],
        documents: [],
        feedback: getRandomElement(feedbackMessages)
    };
});

// ---------------- Pharmacist mock data ----------------
mockData.pharmacistData.inventory = medicines.map(med => ({
    id: getUniqueId(),
    name: med,
    available: Math.floor(Math.random() * 50) + 10,
    price: Math.floor(Math.random() * 200) + 10
}));

mockData.pharmacistData.prescriptions = mockData.doctorData.prescriptions.map(p => ({
    id: p.id,
    patient: p.patient,
    med: p.med,
    date: p.date,
    fulfilled: getRandomElement(["Yes", "No"])
}));

mockData.pharmacistData.orders = patientNames.map(name => ({
    patient: name,
    med: getRandomElement(medicines),
    quantity: Math.floor(Math.random()*4)+1,
    date: getRandomDate(),
    status: getRandomElement(["Processing", "Completed", "Pending"])
}));

mockData.pharmacistData.analytics = {
    labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
    medicinesSold: Array.from({length:7},()=>Math.floor(Math.random()*30)+1),
    revenue: Array.from({length:7},()=>Math.floor(Math.random()*2000)+200)
};

// Feedback: Now unique!
mockData.pharmacistData.feedback = Array.from({length:6},(_,i)=>({
    from: patientNames[i],
    message: getRandomElement(pharmacistMessages),
    date: getRandomDate()
}));

// ---------------- Admin mock data ----------------
mockData.adminData.users = users.map(u => ({
    username: u.username,
    role: u.role,
    name: u.name
}));

mockData.adminData.stats = {
    doctors: doctorNames.length,
    patients: patientNames.length,
    pharmacists: 1,
    totalConsultations: mockData.doctorData.consultationHistory.length
};

mockData.adminData.activityLog = Array.from({length:10},(_,i)=>({
    user: getRandomElement(users).username,
    action: getRandomElement(["Logged In","Scheduled Appointment","Prescribed Medicine","Uploaded Document"]),
    date: getRandomDate()
}));

mockData.adminData.feedback = Array.from({length:8},(_,i)=>({
    from: getRandomElement(patientNames),
    role: getRandomElement(["patient","doctor","pharmacist"]),
    message: getRandomElement(adminMessages),
    date: getRandomDate()
}));

// ---------------- Login/Register ----------------

// Render Login Screen
function renderLoginScreen() {
  app.innerHTML = `
    <div class="login-container">
      <div class="text-center mb-4">
        <i class="fas fa-heartbeat" style="font-size: 4rem; color: #e53e3e;"></i>
        <h2 class="fw-bold" style="color:#2b6cb0;">SwasthyaBhandhu</h2>
        <p class="text-muted">Your Health, Our Priority</p>
      </div>
      <div class="row mb-3 text-center">
        <div class="col">
          <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=60&h=60&fit=crop&crop=face" class="rounded-circle me-2" style="width:50px;height:50px;" alt=""/>
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=60&h=60&fit=crop&crop=face" class="rounded-circle me-2" style="width:50px;height:50px;" alt=""/>
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=60&h=60&fit=crop&crop=face" class="rounded-circle me-2" style="width:50px;height:50px;" alt=""/>
        </div>
      </div>
      <input type="text" id="username" placeholder="Username" class="form-control mb-3" />
      <input type="password" id="password" placeholder="Password" class="form-control mb-3" />
      <select id="role" class="form-select mb-3">
        <option value="doctor">👨‍⚕️ Doctor</option>
        <option value="patient">🏥 Patient</option>
        <option value="pharmacist">💊 Pharmacist</option>
        <option value="admin">⚙️ Admin</option>
      </select>
      <button id="loginBtn" class="btn btn-primary w-100 mb-3">
        <i class="fas fa-sign-in-alt me-2"></i>Login
      </button>
      <p class="text-secondary text-center">Don't have an account? 
        <a href="#" id="goRegister" style="color:#38b2ac;">Register</a>
      </p>
    </div>
  `;

  document.getElementById("loginBtn").onclick = handleLogin;
  document.getElementById("goRegister").onclick = e => {
    e.preventDefault();
    renderRegisterScreen();
  };
}

// Render Register Screen
function renderRegisterScreen() {
  app.innerHTML = `
    <div class="register-container p-4">
      <div class="text-center mb-4">
        <i class="fas fa-user-plus" style="font-size: 3rem; color: #38b2ac;"></i>
        <h2 class="fw-bold" style="color:#3182ce;">Join Our Community</h2>
      </div>
      <input type="text" id="regName" placeholder="Full Name" class="form-control mb-3" />
      <input type="email" id="regEmail" placeholder="Email" class="form-control mb-3" />
      <input type="tel" id="regPhone" placeholder="Phone Number" class="form-control mb-3" />
      <input type="text" id="regUsername" placeholder="Username" class="form-control mb-3" />
      <input type="password" id="regPassword" placeholder="Password" class="form-control mb-3" />
      <select id="regRole" class="form-select mb-3">
        <option value="">Select Role</option>
        <option value="doctor">👨‍⚕️ Doctor</option>
        <option value="patient">🏥 Patient</option>
        <option value="pharmacist">💊 Pharmacist</option>
        <option value="admin">⚙️ Admin</option>
      </select>
      <div id="roleSpecificFields"></div>
      <button id="registerBtn" class="btn btn-success w-100 mb-3">
        <i class="fas fa-user-plus me-2"></i>Register
      </button>
      <p class="text-primary text-center">Already have an account? 
        <a href="#" id="goLogin" style="color:#38b2ac;">Login</a>
      </p>
    </div>
  `;

  document.getElementById("regRole").onchange = renderRoleSpecificFields;
  document.getElementById("registerBtn").onclick = handleRegister;
  document.getElementById("goLogin").onclick = e => {
    e.preventDefault();
    renderLoginScreen();
  };
}

// Role specific fields in register
function renderRoleSpecificFields() {
  const role = document.getElementById("regRole").value;
  const container = document.getElementById("roleSpecificFields");
  let html = "";

  if(role === "doctor"){
    html = `
      <input type="text" id="qualifications" placeholder="Qualifications" class="form-control mb-3" />
      <input type="number" id="experience" placeholder="Years of Experience" class="form-control mb-3" />
      <input type="text" id="specialization" placeholder="Specialization" class="form-control mb-3" />
      <select id="appointmentAcceptance" class="form-select mb-3">
        <option value="">How to accept appointments?</option>
        <option value="manual">Manual</option>
        <option value="auto">Automatic</option>
      </select>
      
    `;
  } else if(role === "patient"){
    html = `
      <input type="number" id="age" placeholder="Age" class="form-control mb-3" />
      <select id="gender" class="form-select mb-3">
        <option value="">Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
      <input type="text" id="address" placeholder="Address" class="form-control mb-3" />
      <input type="text" id="initialVitals" placeholder="Initial Vitals (e.g. height, weight, BP)" class="form-control mb-3" />
    `;
  } else if(role === "pharmacist"){
    html = `
      <input type="text" id="pharmacyName" placeholder="Pharmacy Name" class="form-control mb-3" />
      <input type="text" id="location" placeholder="Pharmacy Location" class="form-control mb-3" />
      <input type="text" id="licenseNumber" placeholder="License Number" class="form-control mb-3" />
    `;
  } else if(role === "admin"){
    html = `
      <input type="text" id="department" placeholder="Department" class="form-control mb-3" />
      <input type="text" id="contactInfo" placeholder="Contact Information" class="form-control mb-3" />
    `;
  }
  container.innerHTML = html;
}

// Handle registration
function handleRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  const role = document.getElementById("regRole").value;

  if(!name || !email || !phone || !username || !password || !role){
    alert("Please fill in all required fields.");
    return;
  }

  if(users.some(u => u.username === username)){
    alert("Username already exists. Please choose another.");
    return;
  }

  let roleData = {};
  if(role === "doctor"){
    roleData.qualifications = document.getElementById("qualifications").value.trim();
    roleData.experience = document.getElementById("experience").value.trim();
    roleData.specialization = document.getElementById("specialization").value.trim();
    roleData.appointmentAcceptance = document.getElementById("appointmentAcceptance").value;
  } else if(role === "patient"){
    roleData.age = document.getElementById("age").value.trim();
    roleData.gender = document.getElementById("gender").value;
    roleData.address = document.getElementById("address").value.trim();
    roleData.initialVitals = document.getElementById("initialVitals").value.trim();
  } else if(role === "pharmacist"){
    roleData.pharmacyName = document.getElementById("pharmacyName").value.trim();
    roleData.location = document.getElementById("location").value.trim();
    roleData.licenseNumber = document.getElementById("licenseNumber").value.trim();
  } else if(role === "admin"){
    roleData.department = document.getElementById("department").value.trim();
    roleData.contactInfo = document.getElementById("contactInfo").value.trim();
  }

  users.push({ username, password, role, name, email, phone, ...roleData });
  alert("Registration successful! Please login.");
  renderLoginScreen();
}

// Handle login with redirect to dashboard
function handleLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;

  if(!username || !password){
    alert("Please enter username and password.");
    return;
  }

  const user = users.find(u => u.username === username && u.password === password && u.role === role);
  if(user){
    activeUser = user;
    renderDashboard();
  } else {
    alert("Invalid credentials or role. Please try again.");
  }
}

// ---------------- Dashboard ----------------
function renderDashboard(){
  const roleIcons = {
    doctor: "fa-user-md",
    patient: "fa-hospital-user", 
    pharmacist: "fa-pills",
    admin: "fa-cog"
  };
  app.innerHTML=`<div class="topbar">
    <div class="d-flex align-items-center">
      <i class="fas ${roleIcons[activeUser.role]} me-3" style="font-size: 2rem;"></i>
      <div>
        <h2 class="fw-bold mb-0">Telemedicine Portal</h2>
        <small class="opacity-75">${activeUser.role.toUpperCase()} - ${activeUser.name}</small>
      </div>
    </div>
    <button id="logoutBtn" class="btn btn-light fw-bold">
      <i class="fas fa-sign-out-alt me-2"></i>Logout
    </button>
  </div>
  <div class="tabs mb-3 d-flex flex-wrap justify-content-center"></div>
  <div class="content"></div>`;
  document.getElementById("logoutBtn").onclick=()=>{activeUser=null; renderLoginScreen();}
  renderTabs();
}

// ---------------- Tabs ----------------
function renderTabs(){
  const tabsDiv=document.querySelector(".tabs");
  const tabIcons = {
    "Profile": "fa-user", "Appointments": "fa-calendar-alt", "Consultation Tools": "fa-stethoscope",
    "Patient Records": "fa-folder-open", "Consultation History": "fa-history", "Messaging": "fa-comments",
    "Analytics": "fa-chart-line", "Profile Management": "fa-user-edit", "Symptom Checker": "fa-thermometer-half",
    "Appointment Scheduling": "fa-calendar-plus", "e-Prescriptions": "fa-prescription-bottle-alt",
    "Feedback/Reports": "fa-comment-medical", "Document Upload": "fa-file-upload", "Secure Messaging": "fa-lock",
    "Health Analytics": "fa-heartbeat", "Medicine Inventory": "fa-pills", "Prescriptions": "fa-prescription",
    "Orders": "fa-shopping-cart", "Feedback": "fa-star", "User Management": "fa-users",
    "Activity Log": "fa-list-alt", "Statistics": "fa-chart-pie","Health Education": "fa-book-reader"
  };
  
  let tabs=[];
  if(activeUser.role==="doctor") tabs=["Profile","Appointments","Consultation Tools","Patient Records","Consultation History","Messaging","Analytics"];
  else if(activeUser.role==="patient") tabs=["Profile Management","Symptom Checker","Appointment Scheduling","e-Prescriptions","Consultation History","Feedback/Reports","Document Upload","Secure Messaging","Health Analytics","Health Education"];
  else if(activeUser.role==="pharmacist") tabs=["Profile","Medicine Inventory","Prescriptions","Orders","Feedback","Analytics"];
  else if(activeUser.role==="admin") tabs=["Profile","User Management","Activity Log","Statistics","Feedback"];
  
  tabsDiv.innerHTML="";
  tabs.forEach((tab,i)=>{
    const btn=document.createElement("button");
    btn.innerHTML = `<i class="fas ${tabIcons[tab] || 'fa-circle'} me-2"></i>${tab}`;
    btn.className=i===0?"active btn btn-primary me-2 mb-2":"btn btn-outline-secondary me-2 mb-2";
    btn.onclick=()=>{
      document.querySelectorAll(".tabs button").forEach(b=>{
        b.classList.remove("active","btn-primary"); 
        b.classList.add("btn-outline-secondary");
      }); 
      btn.classList.remove("btn-outline-secondary");
      btn.classList.add("active","btn-primary"); 
      renderContent(tab);
    }
    tabsDiv.appendChild(btn);
  });
  renderContent(tabs[0]);
}