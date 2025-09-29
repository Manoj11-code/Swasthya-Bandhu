// ---------------- Content Rendering ----------------
function renderContent(tab){
  const content=document.querySelector(".content");
  content.innerHTML="<div class='text-center'><i class='fas fa-spinner fa-spin fa-2x text-primary'></i><br>Loading...</div>";

  if(activeUser.role==="doctor"){
    // ---------- Doctor Tabs ----------
    if(tab==="Profile"){
      content.innerHTML=`<div class="content-card bg-gradient-orange">
        <div class="text-center">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face" class="profile-image">
          <h4 class="fw-bold">${activeUser.name}</h4>
        </div>
        <div class="row mt-4">
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-graduation-cap fa-2x text-primary mb-2"></i>
              <h6>Qualifications</h6>
              <p>MBBS, MD</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-briefcase-medical fa-2x text-success mb-2"></i>
              <h6>Specialization</h6>
              <p>General Physician</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-clock fa-2x text-info mb-2"></i>
              <h6>Experience</h6>
              <p>8 years</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-hospital fa-2x text-warning mb-2"></i>
              <h6>Hospital</h6>
              <p>City General Hospital</p>
            </div>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="Appointments"){
      let html='<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-calendar-alt fa-2x me-3"></i><h5 class="mb-0">Appointment Schedule</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-id-card me-2"></i>ID</th><th><i class="fas fa-user me-2"></i>Patient</th><th><i class="fas fa-calendar me-2"></i>Date</th><th><i class="fas fa-info-circle me-2"></i>Status</th></tr>';
      mockData.doctorData.appointments.forEach(a=>{
        const statusIcon = a.status === 'Confirmed' ? '✅' : a.status === 'Pending' ? '⏳' : '❌';
        html+=`<tr><td>${a.id}</td><td><i class="fas fa-user-injured me-2"></i>${a.patient}</td><td>${a.date}</td><td>${statusIcon} ${a.status}</td></tr>`;
      });
      html+="</table></div></div>"; content.innerHTML=html;
    }
    else if(tab==="Consultation Tools"){
      content.innerHTML=`
        <div class="content-card bg-gradient-green mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-video fa-2x me-3"></i>
            <h5 class="mb-0">Video Consultation</h5>
          </div>
          <div class="text-center">
            
            <button class="btn btn-primary btn-lg" id="startCallBtn">
              <i class="fas fa-video me-2"></i>Start Video Call
            </button>
          </div>
        </div>
        <div class="content-card bg-gradient-info mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-users me-3"></i>
            <h6>Select Patient:</h6>
          </div>
          <select id="patientSelect" class="form-select mb-2">
            ${mockData.doctorData.patients.map(p=>`<option value="${p.id}">👤 ${p.name}</option>`).join('')}
          </select>
        </div>
        <div class="content-card mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-notes-medical me-3 text-primary"></i>
            <h6>Clinical Notes:</h6>
          </div>
          <textarea id="doctorNotes" class="form-control" rows="4" placeholder="Enter consultation notes..."></textarea>
        </div>
        <div class="content-card bg-gradient-pink mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-prescription-bottle-alt me-3"></i>
            <h6>Create Prescription:</h6>
          </div>
          <div class="row">
            <div class="col-md-8">
              <input type="text" id="prescMed" class="form-control mb-2" placeholder="💊 Enter medicine name">
            </div>
            <div class="col-md-4">
              <button class="btn btn-success w-100" id="savePresc">
                <i class="fas fa-save me-2"></i>Save
              </button>
            </div>
          </div>
        </div>
        <div class="content-card mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-file-upload me-3 text-info"></i>
            <h6>Upload Medical Reports:</h6>
          </div>
          <div class="text-center p-4" style="border: 2px dashed #cbd5e0; border-radius: 10px;">
            <i class="fas fa-cloud-upload-alt fa-3x text-muted mb-3"></i>
            <input type="file" id="uploadReport" class="form-control">
          </div>
        </div>
        <div id="toolsFeedback" class="alert alert-success" style="display:none;"></div>

        <!-- Enhanced Video Call Modal -->
        <div class="modal fade" id="videoCallModal" tabindex="-1" aria-labelledby="videoCallModalLabel" aria-hidden="true">
          <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
              <div class="modal-header bg-gradient-info">
                <h5 class="modal-title" id="videoCallModalLabel">
                  <i class="fas fa-video me-2"></i>Video Call - Telemedicine
                </h5>
                <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
              </div>
              <div class="modal-body text-center p-4">
                <p class="mb-3 fw-bold">🔗 Connecting with patient...</p>
                <div class="row">
                  <div class="col-md-6">
                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=150&fit=crop&crop=face" class="img-fluid rounded mb-2">
                    <p><strong>Dr. ${activeUser.name}</strong></p>
                  </div>
                  <div class="col-md-6">
                    <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=150&fit=crop&crop=face" class="img-fluid rounded mb-2">
                    <p><strong>Patient</strong></p>
                  </div>
                </div>
                <div class="bg-success text-white p-3 rounded">
                  <i class="fas fa-circle text-light me-2"></i>Call Active - Duration: <span id="callTimer">00:00</span>
                </div>
              </div>
              <div class="modal-footer justify-content-center">
                <button type="button" class="btn btn-danger btn-lg" data-bs-dismiss="modal">
                  <i class="fas fa-phone-slash me-2"></i>End Call
                </button>
                <button type="button" class="btn btn-secondary">
                  <i class="fas fa-microphone-slash me-2"></i>Mute
                </button>
                <button type="button" class="btn btn-secondary">
                  <i class="fas fa-video-slash me-2"></i>Video Off
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.getElementById("savePresc").onclick=()=>{
        const patientId=parseInt(document.getElementById("patientSelect").value);
        const patientObj=mockData.doctorData.patients.find(p=>p.id===patientId);
        const med=document.getElementById("prescMed").value.trim();
        if(med){
          mockData.doctorData.prescriptions.push({id:patientObj.id,patient:patientObj.name,med,date:new Date().toISOString().split("T")[0]});
          const feedback = document.getElementById("toolsFeedback");
          feedback.innerHTML=`<i class="fas fa-check-circle me-2"></i>Prescription for ${patientObj.name} saved successfully!`;
          feedback.style.display = 'block';
          document.getElementById("prescMed").value="";
          setTimeout(()=>feedback.style.display='none', 3000);
        } else alert("Please enter medicine name");
      };

      document.getElementById("startCallBtn").onclick = function() {
        var modal = new bootstrap.Modal(document.getElementById('videoCallModal'), {});
        modal.show();
        // Start call timer
        let seconds = 0;
        const timer = setInterval(() => {
          seconds++;
          const mins = Math.floor(seconds/60);
          const secs = seconds % 60;
          const timerEl = document.getElementById('callTimer');
          if(timerEl) {
            timerEl.textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
          } else {
            clearInterval(timer);
          }
        }, 1000);
      };
    }
    else if(tab==="Patient Records"){
      content.innerHTML=`
        <div class="content-card bg-gradient-orange mb-3">
          <div class="d-flex align-items-center mb-3">
            <i class="fas fa-folder-open fa-2x me-3"></i>
            <h5>Patient Medical Records</h5>
          </div>
          <select id="patientRecordSelect" class="form-select mb-3">
            ${mockData.doctorData.patients.map(p=>`<option value="${p.id}">👤 ${p.name}</option>`).join('')}
          </select>
        </div>
        <div id="patientDetails"></div>
      `;
      const select=document.getElementById("patientRecordSelect");
      function showDetails(){
        const patientId=parseInt(select.value);
        const patient=mockData.doctorData.patients.find(p=>p.id===patientId);
        const lastPresc=mockData.doctorData.prescriptions.filter(pr=>pr.id===patientId).map(pr=>`${pr.med} (${pr.date})`).join(", ");
        const lastConsult=mockData.doctorData.consultationHistory.find(ch=>ch.id===patientId);
        document.getElementById("patientDetails").innerHTML=`
          <div class="content-card">
            <div class="row">
              <div class="col-md-4 text-center">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face" class="profile-image">
                <h5 class="mt-3">${patient.name}</h5>
              </div>
              <div class="col-md-8">
                <div class="table-responsive">
                  <table class="table table-striped">
                    <tr><th><i class="fas fa-id-badge me-2"></i>Patient ID</th><td>${patient.id}</td></tr>
                    <tr><th><i class="fas fa-calendar me-2"></i>Last Visit</th><td>${patient.lastVisit}</td></tr>
                    <tr><th><i class="fas fa-heartbeat me-2"></i>Last Condition</th><td>${patient.lastCondition}</td></tr>
                    <tr><th><i class="fas fa-pills me-2"></i>Previous Prescriptions</th><td>${lastPresc || "None"}</td></tr>
                    <tr><th><i class="fas fa-notes-medical me-2"></i>Last Consultation</th><td>${lastConsult.summary}</td></tr>
                  </table>
                </div>
              </div>
            </div>
          </div>
        `;
      }
      select.onchange=showDetails;
      showDetails();
    }
    else if(tab==="Consultation History"){
      let html = '<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-history fa-2x me-3"></i><h5 class="mb-0">Consultation History</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-id-card me-2"></i>ID</th><th><i class="fas fa-user me-2"></i>Patient</th><th><i class="fas fa-file-medical me-2"></i>Summary</th><th><i class="fas fa-calendar me-2"></i>Date</th></tr>';
      mockData.doctorData.consultationHistory.forEach(c=>{
        html+=`<tr><td>${c.id}</td><td><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=30&h=30&fit=crop&crop=face" class="rounded-circle me-2" style="width:30px;height:30px;">${c.patient}</td><td>${c.summary}</td><td>${c.date}</td></tr>`;
      });
      html += '</table></div></div>'; content.innerHTML = html;
    }
    else if(tab==="Messaging"){
      let html = '<div class="content-card bg-gradient-pink"><div class="d-flex align-items-center mb-3"><i class="fas fa-comments fa-2x me-3"></i><h5 class="mb-0">Patient Messages</h5></div>';
      mockData.doctorData.messaging.forEach(m=>{
        html+=`<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=50&h=50&fit=crop&crop=face" class="rounded-circle me-3" style="width:50px;height:50px;">
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between">
              <strong>${m.from}</strong>
              <small class="text-muted">${m.date}</small>
            </div>
            <p class="mb-0 mt-2">${m.message}</p>
          </div>
        </div>`;
      });
      html += '</div>'; content.innerHTML = html;
    }
    else if(tab==="Analytics"){
      renderDoctorAnalytics(content);
    }
    
  } else if(activeUser.role==="patient") {
    // ---------- Patient Tabs ----------
    const patientId = patientIdMap[activeUser.name];
    const pdata = mockData.patientData[patientId];

    if(tab==="Profile Management"){
      const p = pdata.profile;
      content.innerHTML=`<div class="content-card bg-gradient-green">
        <div class="text-center">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face" class="profile-image">
          <h4 class="fw-bold">${p.name}</h4>
        </div>
        <div class="row mt-4">
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-calendar-check fa-2x text-primary mb-2"></i>
              <h6>Last Visit</h6>
              <p>${p.lastVisit}</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-disease fa-2x text-danger mb-2"></i>
              <h6>Known Conditions</h6>
              <p>${p.lastCondition}</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-allergies fa-2x text-warning mb-2"></i>
              <h6>Allergies</h6>
              <p>${getRandomElement(["None","Penicillin","Pollen","Dust"])}</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-shield-alt fa-2x text-success mb-2"></i>
              <h6>Insurance</h6>
              <p>${getRandomElement(["Active","Inactive"])}</p>
            </div>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="Symptom Checker"){
      content.innerHTML=`
        <div class="content-card bg-gradient-info mb-3">
          <div class="text-center mb-4">
            <i class="fas fa-thermometer-half fa-3x text-white mb-3"></i>
            <h5>AI Symptom Checker</h5>
            <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop" class="img-fluid rounded">
            <p class="text-white mt-2">Describe your symptoms and get personalized health recommendations</p>
          </div>
          <div class="bg-white p-3 rounded">
            <textarea id="symptomInput" class="form-control mb-3" placeholder="🩺 Describe your symptoms in detail (e.g., 'I have a headache, fever, and sore throat')..." rows="4"></textarea>
            <button class="btn btn-primary btn-lg w-100" id="checkSymptom">
              <i class="fas fa-search me-2"></i>Analyze Symptoms
            </button>
          </div>
        </div>
        <div id="analysisResults"></div>
        <div class="content-card">
          <h6><i class="fas fa-history me-2"></i>Symptom History</h6>
          <div id="symptomHistory"></div>
        </div>
      `;
      const historyDiv = document.getElementById("symptomHistory");
      const resultsDiv = document.getElementById("analysisResults");
      
      function renderSymptomHistory() {
          if(pdata.symptomCheck.length===0){ 
            historyDiv.innerHTML="<div class='text-center text-muted'><i class='fas fa-clipboard-list fa-2x mb-3'></i><p>No symptoms checked yet.</p></div>"; 
            return;
          }
          historyDiv.innerHTML = pdata.symptomCheck.map(s=>
            `<div class="d-flex mb-3 p-3 bg-light rounded">
              <i class="fas fa-thermometer text-danger fa-2x me-3"></i>
              <div class="w-100">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <strong class="text-primary">${s.date}</strong>
                  ${s.matches && s.matches.length > 0 ? `<span class="badge bg-success">${s.matches.length} matches found</span>` : ''}
                </div>
                <div class="mb-2">
                  <strong>Symptoms:</strong> <span class="text-muted">${s.symptom}</span>
                </div>
                ${s.matches && s.matches.length > 0 ? 
                  `<div class="mb-2">
                    <strong>Possible Conditions:</strong><br>
                    ${s.matches.map(m => 
                      `<span class="badge bg-info me-1 mb-1">${m.disease}</span>`
                    ).join('')}
                  </div>` : ''
                }
                <div class="alert alert-light mb-0 p-2">
                  <strong>Recommendation:</strong> ${s.suggestion}
                </div>
              </div>
            </div>`
          ).join("");
      }
      
      function displayAnalysisResults(matches, symptomText) {
        if(matches.length === 0) {
          const generalAdvice = getGeneralHealthAdvice();
          resultsDiv.innerHTML = `
            <div class="content-card bg-gradient-warning mb-3">
              <div class="text-center">
                <i class="fas fa-exclamation-triangle fa-2x mb-3"></i>
                <h6>No Specific Matches Found</h6>
                <div class="alert alert-info">
                  <strong>General Advice:</strong> ${generalAdvice.advice}
                </div>
                <div class="alert alert-danger">
                  <strong>Emergency Warning:</strong> ${generalAdvice.emergency}
                </div>
              </div>
            </div>
          `;
          return;
        }
        
        resultsDiv.innerHTML = `
          <div class="content-card bg-gradient-success mb-3">
            <div class="text-center mb-3">
              <i class="fas fa-check-circle fa-2x text-white mb-2"></i>
              <h6 class="text-white">Analysis Complete - ${matches.length} Possible Condition${matches.length > 1 ? 's' : ''} Found</h6>
            </div>
            <div class="bg-white p-3 rounded">
              ${matches.map((match, index) => {
                const confidenceColor = match.score >= 15 ? 'success' : match.score >= 10 ? 'warning' : 'info';
                const confidenceText = match.score >= 15 ? 'High' : match.score >= 10 ? 'Medium' : 'Low';
                
                return `
                  <div class="card mb-3 border-${confidenceColor}">
                    <div class="card-header bg-${confidenceColor} text-white d-flex justify-content-between align-items-center">
                      <h6 class="mb-0">
                        <i class="fas fa-disease me-2"></i>${match.disease}
                      </h6>
                      <div>
                        <span class="badge bg-light text-dark">${confidenceText} Match</span>
                        <span class="badge bg-light text-dark">Score: ${match.score}</span>
                      </div>
                    </div>
                    <div class="card-body">
                      <div class="row">
                        <div class="col-md-6">
                          <h6 class="text-primary"><i class="fas fa-list-ul me-1"></i>Matched Symptoms:</h6>
                          <ul class="list-unstyled">
                            ${match.matchedSymptoms.map(symptom => 
                              `<li><i class="fas fa-check text-success me-1"></i>${symptom}</li>`
                            ).join('')}
                          </ul>
                        </div>
                        <div class="col-md-6">
                          <h6 class="text-secondary"><i class="fas fa-eye me-1"></i>Other Common Symptoms:</h6>
                          <ul class="list-unstyled text-muted small">
                            ${match.allSymptoms.filter(s => !match.matchedSymptoms.includes(s)).slice(0, 4).map(symptom => 
                              `<li><i class="fas fa-circle me-1" style="font-size: 0.3rem;"></i>${symptom}</li>`
                            ).join('')}
                          </ul>
                        </div>
                      </div>
                      <div class="alert alert-${confidenceColor} mt-3">
                        <h6><i class="fas fa-lightbulb me-1"></i>Medical Recommendation:</h6>
                        <p class="mb-0">${match.suggestion}</p>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
              <div class="alert alert-warning mt-3">
                <h6><i class="fas fa-exclamation-triangle me-1"></i>Important Disclaimer:</h6>
                <p class="mb-0 small">This analysis is for informational purposes only and should not replace professional medical advice. Please consult with a healthcare provider for proper diagnosis and treatment.</p>
              </div>
            </div>
          </div>
        `;
      }
      
      renderSymptomHistory();
      
      document.getElementById("checkSymptom").onclick=()=>{
        const symptomText = document.getElementById("symptomInput").value.trim();
        if(!symptomText){alert("Please describe your symptoms"); return;}
        
        // Show loading state
        resultsDiv.innerHTML = `
          <div class="content-card text-center">
            <i class="fas fa-spinner fa-spin fa-2x text-primary mb-3"></i>
            <h6>Analyzing your symptoms...</h6>
            <p class="text-muted">Searching through our database of 100 common diseases...</p>
          </div>
        `;
        
        // Simulate analysis delay for better UX
        setTimeout(() => {
          const matches = analyzeSymptoms(symptomText);
          displayAnalysisResults(matches, symptomText);
          
          // Save to history with enhanced data
          const suggestion = matches.length > 0 ? 
            matches[0].suggestion : 
            "No specific condition identified. Monitor symptoms and consult healthcare provider if they persist or worsen.";
          
          pdata.symptomCheck.push({
            symptom: symptomText, 
            suggestion, 
            matches: matches.slice(0, 3), // Save top 3 matches
            date: new Date().toISOString().split("T")[0]
          });
          
          document.getElementById("symptomInput").value="";
          renderSymptomHistory();
        }, 1500);
      };
    }
    else if(tab==="Appointment Scheduling"){
      let html='<div class="content-card bg-gradient-orange"><div class="d-flex align-items-center mb-3"><i class="fas fa-calendar-plus fa-2x me-3"></i><h5 class="mb-0">My Appointments</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-calendar me-2"></i>Date</th><th><i class="fas fa-info-circle me-2"></i>Status</th><th><i class="fas fa-user-md me-2"></i>Doctor</th></tr>';
      pdata.appointments.forEach(a=>{
        const statusIcon = a.status === 'Confirmed' ? '✅' : a.status === 'Pending' ? '⏳' : '❌';
        const doctorName = getRandomElement(doctorNames);
        html+=`<tr><td>${a.date}</td><td>${statusIcon} ${a.status}</td><td><img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=30&h=30&fit=crop&crop=face" class="rounded-circle me-2" style="width:30px;height:30px;">${doctorName}</td></tr>`;
      });
      html+='</table></div></div>'; content.innerHTML=html;
    }
    else if(tab==="e-Prescriptions"){
      let html='<div class="content-card bg-gradient-green"><div class="d-flex align-items-center mb-3"><i class="fas fa-prescription-bottle-alt fa-2x me-3"></i><h5 class="mb-0">My Prescriptions</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-pills me-2"></i>Medicine</th><th><i class="fas fa-calendar me-2"></i>Date</th><th><i class="fas fa-user-md me-2"></i>Prescribed By</th></tr>';
      pdata.prescriptions.forEach(p=>{
        const doctorName = getRandomElement(doctorNames);
        html+=`<tr><td><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=30&h=30&fit=crop" class="me-2" style="width:30px;height:30px;">${p.med}</td><td>${p.date}</td><td>${doctorName}</td></tr>`;
      });
      html+='</table></div></div>'; content.innerHTML=html;
    }
    else if(tab==="Consultation History"){
      let html='<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-history fa-2x me-3"></i><h5 class="mb-0">Consultation History</h5></div>';
      pdata.consultations.forEach(c=>{
        html+=`<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=50&h=50&fit=crop&crop=face" class="rounded-circle me-3" style="width:50px;height:50px;">
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between">
              <strong>Dr. ${getRandomElement(doctorNames).split(' ')[1]}</strong>
              <small class="text-muted">${c.date}</small>
            </div>
            <p class="mb-0 mt-2">${c.summary}</p>
          </div>
        </div>`;
      });
      html+='</div>'; content.innerHTML=html;
    }
    else if(tab==="Feedback/Reports"){
      content.innerHTML=`<div class="content-card bg-gradient-pink">
        <div class="text-center mb-4">
          <i class="fas fa-comment-medical fa-3x mb-3"></i>
          <h5>Share Your Experience</h5>
          <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
        </div>
        <div class="bg-white p-4 rounded">
          <textarea class="form-control mb-3" placeholder="💬 Tell us about your experience..." rows="4"></textarea>
          <div class="text-center">
            <div class="mb-3">
              <span class="me-2">Rate your experience:</span>
              <i class="fas fa-star text-warning"></i>
              <i class="fas fa-star text-warning"></i>
              <i class="fas fa-star text-warning"></i>
              <i class="fas fa-star text-warning"></i>
              <i class="fas fa-star text-warning"></i>
            </div>
            <button class="btn btn-success btn-lg" onclick="alert('✅ Thank you for your feedback!')">
              <i class="fas fa-paper-plane me-2"></i>Submit Feedback
            </button>
          </div>
        </div>
      </div>`;
    }
    
    else if(tab==="Document Upload"){
      content.innerHTML=`<div class="content-card bg-gradient-green">
        <div class="text-center mb-4">
          <i class="fas fa-file-upload fa-3x mb-3"></i>
          <h5>Upload Medical Documents</h5>
          <img src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
        </div>
        <div class="bg-white p-4 rounded">
          <div class="text-center p-4" style="border: 3px dashed #38b2ac; border-radius: 15px;">
            <i class="fas fa-cloud-upload-alt fa-4x text-muted mb-3"></i>
            <p class="mb-3">Drag and drop files here or click to browse</p>
            <input type="file" class="form-control mb-3" multiple>
            <button class="btn btn-primary btn-lg" onclick="alert('📄 Documents uploaded successfully!')">
              <i class="fas fa-upload me-2"></i>Upload Documents
            </button>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="Secure Messaging"){
      let html='<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-lock fa-2x me-3"></i><h5 class="mb-0">Secure Messages</h5></div>';
      pdata.messages.forEach(m=>{
        html+=`<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=50&h=50&fit=crop&crop=face" class="rounded-circle me-3" style="width:50px;height:50px;">
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between">
              <strong>Medical Team</strong>
              <small class="text-muted">${m.date}</small>
            </div>
            <p class="mb-0 mt-2">${m.message}</p>
            <small class="text-muted"><i class="fas fa-lock me-1"></i>End-to-end encrypted</small>
          </div>
        </div>`;
      });
      html+='</div>'; content.innerHTML=html;
    }
    else if(tab==="Health Analytics"){
      renderPatientHealthAnalytics(content);
    }
    
else if(tab === "Health Education") {
  content.innerHTML = `
    <div class="content-card bg-gradient-orange mb-3">
      <h5 class="mb-3"><i class="fas fa-book-reader"></i> Health Education Hub</h5>

      <label for="diseaseSelect">Select Disease/Topic:</label>
      <select id="diseaseSelect" class="form-select-sm ms-2" style="width:auto;display:inline-block;">
        <option value="" disabled selected>Select an option</option>
      </select>

      <div id="eduTopicDetails" class="mt-3"></div>
    </div>

    <!-- Modal for quiz -->
    <div class="modal fade" id="eduQuizModal" tabindex="-1"><div class="modal-dialog"><div class="modal-content">
      <div class="modal-header"><h5 class="modal-title">Quiz</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
      <div class="modal-body" id="quizBody"></div>
    </div></div></div>
  `;
const diseases = [
  {
    id: 1,
    en: {
      title: "Diabetes Self-care",
      desc: "Diabetes Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/_MwcVlVAM3s",
      quiz: [
        { q: "Is checking your blood sugar important?", a: ["Yes", "No"], c: 0 },
        { q: "Should you avoid sugary drinks?", a: ["Yes", "No"], c: 0 },
        { q: "Does exercise help blood sugar control?", a: ["Yes", "No"], c: 0 },
        { q: "Is medication sometimes necessary?", a: ["Yes", "No"], c: 0 },
        { q: "Should you eat balanced meals?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 2,
    en: {
      title: "What is Hypertension (Blood Pressure)?",
      desc: "Blood Pressure Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/piCwu-y0838",
      quiz: [
        { q: "Is high salt intake linked to hypertension?", a: ["Yes", "No"], c: 0 },
        { q: "Can stress cause high blood pressure?", a: ["Yes", "No"], c: 0 },
        { q: "Is regular exercise helpful?", a: ["Yes", "No"], c: 0 },
        { q: "Should you monitor your blood pressure?", a: ["Yes", "No"], c: 0 },
        { q: "Can medication control hypertension?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 3,
    en: {
      title: "Asthma Management",
      desc: "Asthma Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/CzpvD_5TWv0",
      quiz: [
        { q: "Is using an inhaler important?", a: ["Yes", "No"], c: 0 },
        { q: "Can allergens trigger asthma?", a: ["Yes", "No"], c: 0 },
        { q: "Should you avoid smoking?", a: ["Yes", "No"], c: 0 },
        { q: "Does exercise improve lung function?", a: ["Yes", "No"], c: 0 },
        { q: "Is regular checkup necessary?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 4,
    en: {
      title: "Heart Disease Prevention",
      desc: "Heart Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/DeLwuZssNRk",
      quiz: [
        { q: "Is exercise good for the heart?", a: ["Yes", "No"], c: 0 },
        { q: "Should you avoid smoking?", a: ["Yes", "No"], c: 0 },
        { q: "Can a balanced diet help?", a: ["Yes", "No"], c: 0 },
        { q: "Is stress management important?", a: ["Yes", "No"], c: 0 },
        { q: "Should cholesterol be monitored?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 5,
    en: {
      title: "Stroke Awareness",
      desc: "Stroke Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/wY-s3S5VKso",
      quiz: [
        { q: "Is sudden weakness a stroke sign?", a: ["Yes", "No"], c: 0 },
        { q: "Can speech difficulty indicate stroke?", a: ["Yes", "No"], c: 0 },
        { q: "Should you act fast if suspected?", a: ["Yes", "No"], c: 0 },
        { q: "Is high blood pressure a risk?", a: ["Yes", "No"], c: 0 },
        { q: "Can stroke cause paralysis?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 6,
    en: {
      title: "Respiratory Issues",
      desc: "Respiration Awareness: Stay Healthy, Stay Safe",
      media: "https://www.youtube.com/embed/T1G9Rl65M-Q",
      quiz: [
        { q: "Is smoking a major cause?", a: ["Yes", "No"], c: 0 },
        { q: "Can quitting smoking help?", a: ["Yes", "No"], c: 0 },
        { q: "Is breathlessness a symptom?", a: ["Yes", "No"], c: 0 },
        { q: "Should lung function be tested?", a: ["Yes", "No"], c: 0 },
        { q: "Is medication available?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 7,
    en: {
      title: "Mental Health Basics",
      desc: "Understanding mental health and self-care.",
      media: "https://www.youtube.com/embed/-G1NqVdADH4",
      quiz: [
        { q: "Can exercise improve mental health?", a: ["Yes", "No"], c: 0 },
        { q: "Is talking about feelings helpful?", a: ["Yes", "No"], c: 0 },
        { q: "Should you seek help when needed?", a: ["Yes", "No"], c: 0 },
        { q: "Is sleep important for mental health?", a: ["Yes", "No"], c: 0 },
        { q: "Can stress affect health?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 8,
    en: {
      title: "Kidney Health",
      desc: "Tips to maintain healthy kidneys.",
      media: "https://www.youtube.com/embed/g4SV7SJLP_g",
      quiz: [
        { q: "Is hydration important for kidneys?", a: ["Yes", "No"], c: 0 },
        { q: "Can high salt affect kidneys?", a: ["Yes", "No"], c: 0 },
        { q: "Is regular checkup needed?", a: ["Yes", "No"], c: 0 },
        { q: "Should diabetes be managed?", a: ["Yes", "No"], c: 0 },
        { q: "Is smoking harmful?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 9,
    en: {
      title: "Cancer",
      desc: "Cancer Awareness: Stay Informed, Stay Safe",
      media: "https://www.youtube.com/embed/6RHLRFjnOzw",
      quiz: [
        { q: "Is exercise beneficial?", a: ["Yes", "No"], c: 0 },
        { q: "Should joints be protected?", a: ["Yes", "No"], c: 0 },
        { q: "Is medication sometimes needed?", a: ["Yes", "No"], c: 0 },
        { q: "Can weight control help?", a: ["Yes", "No"], c: 0 },
        { q: "Is a healthy diet useful?", a: ["Yes", "No"], c: 0 }
      ]
    }
  },
  {
    id: 10,
    en: {
      title: "Healthy Eating",
      desc: "Basics of a balanced and healthy diet.",
      media: "https://www.youtube.com/embed/xyQY8a-ng6g",
      quiz: [
        { q: "Are fruits important in diet?", a: ["Yes", "No"], c: 0 },
        { q: "Should sugar intake be limited?", a: ["Yes", "No"], c: 0 },
        { q: "Is drinking water essential?", a: ["Yes", "No"], c: 0 },
        { q: "Is exercise part of health?", a: ["Yes", "No"], c: 0 },
        { q: "Are processed foods unhealthy?", a: ["Yes", "No"], c: 0 }
      ]
    }
  }
];


  const diseaseSelect = document.getElementById('diseaseSelect');
  const eduTopicDetails = document.getElementById('eduTopicDetails');

  function populateDiseaseOptions() {
    diseaseSelect.innerHTML = `<option value="" disabled selected>Select an option</option>`;
    diseases.forEach(d => {
      const option = document.createElement('option');
      option.value = d.id;
      option.textContent = d.en.title;
      diseaseSelect.append(option);
    });
    eduTopicDetails.innerHTML = "";
    diseaseSelect.value = "";
  }

  function renderDiseaseContent(selectedId) {
  const selectedTopic = diseases.find(d => d.id === +selectedId);
  if (!selectedTopic) {
    eduTopicDetails.innerHTML = "";
    return;
  }
  const contentData = selectedTopic.en;
  eduTopicDetails.innerHTML = `
    <h6>${contentData.title}</h6>
    <p>${contentData.desc}</p>
    <iframe width="100%" height="160" src="${contentData.media}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    <br>
    <button class="btn btn-primary edu-quiz-btn" data-id="${selectedTopic.id}">Take Quiz</button>
  `;

  const quizBtn = eduTopicDetails.querySelector('.edu-quiz-btn');
  quizBtn.onclick = () => showQuiz(contentData.quiz);
}

// Make sure showQuiz function is defined in same scope, example:

function showQuiz(quizQuestions) {
  let currentIndex = 0;

  function renderQuestion() {
    const q = quizQuestions[currentIndex];
    document.getElementById('quizBody').innerHTML = `
      <div>
        <strong>Q${currentIndex + 1}. ${q.q}</strong>
        <div>
          <button id="btn0" class="btn btn-outline-success mt-3 me-2">${q.a[0]}</button>
          <button id="btn1" class="btn btn-outline-danger mt-3">${q.a[1]}</button>
        </div>
      </div>
      <div class="mt-3">
        ${currentIndex < quizQuestions.length - 1 ? '<button id="nextQuestion" class="btn btn-secondary">Next</button>' : '<span>Quiz Completed!</span>'}
      </div>
    `;

    document.getElementById('btn0').onclick = () => checkAnswer(0);
    document.getElementById('btn1').onclick = () => checkAnswer(1);

    if (currentIndex < quizQuestions.length - 1) {
      document.getElementById('nextQuestion').onclick = () => {
        currentIndex++;
        renderQuestion();
      };
    }
  }

  function checkAnswer(selected) {
    const q = quizQuestions[currentIndex];
    if (selected === q.c) {
      alert('Correct!');
    } else {
      alert('Try again!');
    }
  }

  renderQuestion();
  let modal = new bootstrap.Modal(document.getElementById('eduQuizModal'));
  modal.show();
}

  // Initialize the dropdown options and event handler
  populateDiseaseOptions();
  diseaseSelect.onchange = (e) => {
    renderDiseaseContent(e.target.value);
  };
}



    
  } else if(activeUser.role==="pharmacist"){
    // ---------- Pharmacist Tabs ----------
    if(tab==="Profile"){
      content.innerHTML = `<div class="content-card bg-gradient-orange">
        <div class="text-center">
          <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face" class="profile-image">
          <h4 class="fw-bold">${activeUser.name}</h4>
        </div>
        <div class="row mt-4">
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-store fa-2x text-primary mb-2"></i>
              <h6>Pharmacy</h6>
              <p>HealthFirst Meds</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-clock fa-2x text-success mb-2"></i>
              <h6>Experience</h6>
              <p>6 years</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-certificate fa-2x text-info mb-2"></i>
              <h6>License</h6>
              <p>Licensed Pharmacist</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-map-marker-alt fa-2x text-warning mb-2"></i>
              <h6>Location</h6>
              <p>Downtown Branch</p>
            </div>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="Medicine Inventory"){
      let html = '<div class="content-card bg-gradient-green"><div class="d-flex align-items-center mb-3"><i class="fas fa-pills fa-2x me-3"></i><h5 class="mb-0">Medicine Inventory</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-barcode me-2"></i>ID</th><th><i class="fas fa-pills me-2"></i>Medicine</th><th><i class="fas fa-boxes me-2"></i>Stock</th><th><i class="fas fa-rupee-sign me-2"></i>Price</th><th>Image</th></tr>';
      mockData.pharmacistData.inventory.forEach(inv=>{
        html += `<tr><td>${inv.id}</td><td>${inv.name}</td><td>${inv.available} units</td><td>₹${inv.price}</td><td><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=40&h=40&fit=crop" style="width:40px;height:40px;" class="rounded"></td></tr>`;
      });
      html += '</table></div></div>'; content.innerHTML = html;
    }
    else if(tab==="Prescriptions"){
      let html = '<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-prescription fa-2x me-3"></i><h5 class="mb-0">Prescriptions to Fulfill</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-user me-2"></i>Patient</th><th><i class="fas fa-pills me-2"></i>Medicine</th><th><i class="fas fa-calendar me-2"></i>Date</th><th><i class="fas fa-check-circle me-2"></i>Status</th></tr>';
      mockData.pharmacistData.prescriptions.forEach(p=>{
        const statusIcon = p.fulfilled === 'Yes' ? '✅' : '⏳';
        html += `<tr><td><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=30&h=30&fit=crop&crop=face" class="rounded-circle me-2" style="width:30px;height:30px;">${p.patient}</td><td>${p.med}</td><td>${p.date}</td><td>${statusIcon} ${p.fulfilled}</td></tr>`;
      });
      html += '</table></div></div>'; content.innerHTML = html;
    }
    else if(tab==="Orders"){
      let html = '<div class="content-card bg-gradient-orange"><div class="d-flex align-items-center mb-3"><i class="fas fa-shopping-cart fa-2x me-3"></i><h5 class="mb-0">Customer Orders</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-user me-2"></i>Patient</th><th><i class="fas fa-pills me-2"></i>Medicine</th><th><i class="fas fa-sort-numeric-up me-2"></i>Qty</th><th><i class="fas fa-calendar me-2"></i>Date</th><th><i class="fas fa-info me-2"></i>Status</th></tr>';
      mockData.pharmacistData.orders.forEach(o=>{
        const statusIcon = o.status === 'Completed' ? '✅' : o.status === 'Processing' ? '🔄' : '⏳';
        html += `<tr><td><img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=30&h=30&fit=crop&crop=face" class="rounded-circle me-2" style="width:30px;height:30px;">${o.patient}</td><td><img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=25&h=25&fit=crop" class="me-2" style="width:25px;height:25px;">${o.med}</td><td>${o.quantity}</td><td>${o.date}</td><td>${statusIcon} ${o.status}</td></tr>`;
      });
      html += '</table></div></div>'; content.innerHTML = html;
    }
    else if(tab==="Feedback"){
      let html = '<div class="content-card bg-gradient-pink"><div class="d-flex align-items-center mb-3"><i class="fas fa-star fa-2x me-3"></i><h5 class="mb-0">Customer Feedback</h5></div>';
      mockData.pharmacistData.feedback.forEach(f=>{
        html += `<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=50&h=50&fit=crop&crop=face" class="rounded-circle me-3" style="width:50px;height:50px;">
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between align-items-center">
              <strong>${f.from}</strong>
              <div>
                <i class="fas fa-star text-warning"></i>
                <i class="fas fa-star text-warning"></i>
                <i class="fas fa-star text-warning"></i>
                <i class="fas fa-star text-warning"></i>
                <i class="fas fa-star text-warning"></i>
              </div>
            </div>
            <p class="mb-0 mt-2">${f.message}</p>
            <small class="text-muted">${f.date}</small>
          </div>
        </div>`;
      });
      html += '</div>'; content.innerHTML = html;
    }
    else if(tab==="Analytics"){
      renderPharmacistAnalytics(content);
    }
    
  } else if(activeUser.role==="admin"){
    // ---------- Admin Tabs ----------
    if(tab==="Profile"){
      content.innerHTML = `<div class="content-card bg-gradient-orange">
        <div class="text-center">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" class="profile-image">
          <h4 class="fw-bold">${activeUser.name}</h4>
        </div>
        <div class="row mt-4">
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-envelope fa-2x text-primary mb-2"></i>
              <h6>Email</h6>
              <p>admin@telemedportal.com</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-shield-alt fa-2x text-success mb-2"></i>
              <h6>Access Level</h6>
              <p>Full System Access</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-cogs fa-2x text-info mb-2"></i>
              <h6>Privileges</h6>
              <p>System Configuration</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="icon-card">
              <i class="fas fa-building fa-2x text-warning mb-2"></i>
              <h6>Department</h6>
              <p>IT Administration</p>
            </div>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="User Management"){
      let html = '<div class="content-card bg-gradient-green"><div class="d-flex align-items-center mb-3"><i class="fas fa-users fa-2x me-3"></i><h5 class="mb-0">System Users</h5></div><div class="table-responsive"><table class="table table-striped"><tr><th><i class="fas fa-user me-2"></i>Username</th><th><i class="fas fa-id-card me-2"></i>Name</th><th><i class="fas fa-user-tag me-2"></i>Role</th><th>Avatar</th><th>Actions</th></tr>';
      mockData.adminData.users.forEach(u=>{
        const roleIcons = {doctor: "👨‍⚕️", patient: "👤", pharmacist: "💊", admin: "⚙️"};
        const avatars = {
          doctor: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face",
          patient: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=40&h=40&fit=crop&crop=face",
          pharmacist: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=40&h=40&fit=crop&crop=face",
          admin: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
        };
        html += `<tr><td>${u.username}</td><td>${u.name}</td><td>${roleIcons[u.role]} ${u.role}</td><td><img src="${avatars[u.role]}" class="rounded-circle" style="width:40px;height:40px;"></td><td><button class="btn btn-sm btn-outline-primary"><i class="fas fa-edit"></i></button> <button class="btn btn-sm btn-outline-danger"><i class="fas fa-trash"></i></button></td></tr>`;
      });
      html += '</table></div></div>'; content.innerHTML = html;
    }
    else if(tab==="Activity Log"){
      let html = '<div class="content-card bg-gradient-info"><div class="d-flex align-items-center mb-3"><i class="fas fa-list-alt fa-2x me-3"></i><h5 class="mb-0">System Activity Log</h5></div>';
      mockData.adminData.activityLog.forEach(act=>{
        const actionIcons = {
          "Logged In": "fas fa-sign-in-alt text-success",
          "Scheduled Appointment": "fas fa-calendar-plus text-info",
          "Prescribed Medicine": "fas fa-prescription text-primary",
          "Uploaded Document": "fas fa-file-upload text-warning"
        };
        html += `<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <i class="${actionIcons[act.action]} fa-2x me-3 mt-1"></i>
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between">
              <strong>${act.user}</strong>
              <small class="text-muted">${act.date}</small>
            </div>
            <p class="mb-0 mt-1">${act.action}</p>
          </div>
        </div>`;
      });
      html += '</div>'; content.innerHTML = html;
    }
    else if(tab==="Statistics"){
      const stats = mockData.adminData.stats;
      content.innerHTML = `<div class="content-card bg-gradient-orange">
        <div class="text-center mb-4">
          <i class="fas fa-chart-pie fa-3x mb-3"></i>
          <h5>System Statistics Dashboard</h5>
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
        </div>
        <div class="row">
          <div class="col-md-3">
            <div class="icon-card text-center bg-primary text-white">
              <i class="fas fa-user-md fa-3x mb-2"></i>
              <h3>${stats.doctors}</h3>
              <p>Total Doctors</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="icon-card text-center bg-success text-white">
              <i class="fas fa-hospital-user fa-3x mb-2"></i>
              <h3>${stats.patients}</h3>
              <p>Total Patients</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="icon-card text-center bg-info text-white">
              <i class="fas fa-pills fa-3x mb-2"></i>
              <h3>${stats.pharmacists}</h3>
              <p>Pharmacists</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="icon-card text-center bg-warning text-white">
              <i class="fas fa-stethoscope fa-3x mb-2"></i>
              <h3>${stats.totalConsultations}</h3>
              <p>Consultations</p>
            </div>
          </div>
        </div>
      </div>`;
    }
    else if(tab==="Feedback"){
      let html='<div class="content-card bg-gradient-pink"><div class="d-flex align-items-center mb-3"><i class="fas fa-comments fa-2x me-3"></i><h5 class="mb-0">User Feedback</h5></div>';
      mockData.adminData.feedback.forEach(f=>{
        const roleIcons = {doctor: "👨‍⚕️", patient: "👤", pharmacist: "💊"};
        html+=`<div class="d-flex mb-3 p-3 bg-white rounded shadow-sm">
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=50&h=50&fit=crop&crop=face" class="rounded-circle me-3" style="width:50px;height:50px;">
          <div class="flex-grow-1">
            <div class="d-flex justify-content-between">
              <div>
                <strong>${f.from}</strong>
                <span class="badge bg-secondary ms-2">${roleIcons[f.role]} ${f.role}</span>
              </div>
              <small class="text-muted">${f.date}</small>
            </div>
            <p class="mb-0 mt-2">${f.message}</p>
          </div>
        </div>`;
      });
      html+='</div>'; content.innerHTML=html;
    }
  }
}

// ---------------- Analytics Functions ----------------
function renderDoctorAnalytics(content) {
  const { consultations, earnings, labels } = mockData.doctorData.analytics;
  content.innerHTML = `
    <div class="content-card bg-gradient-orange">
      <div class="text-center mb-4">
        <i class="fas fa-chart-line fa-3x mb-3"></i>
        <h5>Weekly Analytics Dashboard</h5>
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
      </div>
      <div class="row mb-4">
        <div class="col-md-6">
          <div class="icon-card bg-primary text-white text-center">
            <i class="fas fa-users fa-2x mb-2"></i>
            <h4>${consultations.reduce((a,b) => a+b, 0)}</h4>
            <p>Total Consultations</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="icon-card bg-success text-white text-center">
            <i class="fas fa-rupee-sign fa-2x mb-2"></i>
            <h4>₹${earnings.reduce((a,b) => a+b, 0).toLocaleString()}</h4>
            <p>Total Earnings</p>
          </div>
        </div>
      </div>
      <canvas id="consultationsChart" style="max-height:250px;"></canvas>
      <canvas id="earningsChart" style="max-height:250px; margin-top: 30px;"></canvas>
    </div>
  `;
  const ctx1 = document.getElementById("consultationsChart").getContext("2d");
  new Chart(ctx1, {
    type: "bar",
    data: { 
      labels, 
      datasets: [{ 
        label: "Daily Consultations", 
        data: consultations, 
        backgroundColor: "rgba(43,108,176,0.8)",
        borderColor: "rgba(43,108,176,1)",
        borderWidth: 2
      }] 
    },
    options: { 
      responsive: true, 
      plugins: {
        title: {
          display: true,
          text: 'Weekly Consultation Statistics'
        }
      },
      scales: { y: { beginAtZero: true } } 
    }
  });
  
  const ctx2 = document.getElementById("earningsChart").getContext("2d");
  new Chart(ctx2, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Daily Earnings (₹)",
        data: earnings,
        fill: true,
        borderColor: "rgba(56,178,172,1)",
        backgroundColor: "rgba(56,178,172,0.2)",
        tension: 0.4,
        pointBackgroundColor: "rgba(56,178,172,1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5
      }]
    },
    options: { 
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Weekly Earnings Trend'
        }
      },
      scales: { y: { beginAtZero: true } } 
    }
  });
}

function renderPharmacistAnalytics(content) {
  const { labels, medicinesSold, revenue } = mockData.pharmacistData.analytics;
  content.innerHTML = `
    <div class="content-card bg-gradient-green">
      <div class="text-center mb-4">
        <i class="fas fa-chart-bar fa-3x mb-3"></i>
        <h5>Weekly Pharmacy Analytics</h5>
        <img src="https://images.unsplash.com/photo-1576671081837-49000212a370?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
      </div>
      <div class="row mb-4">
        <div class="col-md-6">
          <div class="icon-card bg-info text-white text-center">
            <i class="fas fa-pills fa-2x mb-2"></i>
            <h4>${medicinesSold.reduce((a,b) => a+b, 0)}</h4>
            <p>Medicines Sold</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="icon-card bg-warning text-white text-center">
            <i class="fas fa-rupee-sign fa-2x mb-2"></i>
            <h4>₹${revenue.reduce((a,b) => a+b, 0).toLocaleString()}</h4>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>
      <canvas id="medicinesSoldChart" style="max-height:250px;"></canvas>
      <canvas id="revenueChart" style="max-height:250px; margin-top: 30px;"></canvas>
    </div>
  `;
  
  const ctx1 = document.getElementById("medicinesSoldChart").getContext("2d");
  new Chart(ctx1, {
    type: "bar",
    data: {
      labels,
      datasets: [{
        label: "Medicines Sold Daily",
        data: medicinesSold,
        backgroundColor: "rgba(255, 159, 64, 0.8)",
        borderColor: "rgba(255, 159, 64, 1)",
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Daily Medicine Sales'
        }
      },
      scales: { y: { beginAtZero: true } }
    }
  });
  
  const ctx2 = document.getElementById("revenueChart").getContext("2d");
  new Chart(ctx2, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Daily Revenue (₹)",
        data: revenue,
        fill: true,
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        tension: 0.4,
        pointBackgroundColor: "rgba(75, 192, 192, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Weekly Revenue Trend'
        }
      },
      scales: { y: { beginAtZero: true } }
    }
  });
}

function renderPatientHealthAnalytics(content) {
  content.innerHTML = `
    <div class="content-card bg-gradient-green">
      <div class="text-center mb-4">
        <i class="fas fa-heartbeat fa-3x mb-3"></i>
        <h5>Health Vitals & Trends</h5>
        <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&h=200&fit=crop" class="img-fluid rounded mb-3">
      </div>
      <div class="row mb-4">
        <div class="col-md-3">
          <div class="icon-card bg-danger text-white text-center">
            <i class="fas fa-heartbeat fa-2x mb-2"></i>
            <h5>${Math.floor(Math.random() * 40) + 100}/${Math.floor(Math.random() * 30) + 60}</h5>
            <p>Blood Pressure</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="icon-card bg-primary text-white text-center">
            <i class="fas fa-heart fa-2x mb-2"></i>
            <h5>${Math.floor(Math.random() * 40) + 60}</h5>
            <p>Heart Rate (BPM)</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="icon-card bg-warning text-white text-center">
            <i class="fas fa-thermometer-half fa-2x mb-2"></i>
            <h5>${(36 + Math.random() * 2).toFixed(1)}°C</h5>
            <p>Temperature</p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="icon-card bg-info text-white text-center">
            <i class="fas fa-lungs fa-2x mb-2"></i>
            <h5>${Math.floor(Math.random() * 10) + 16}</h5>
            <p>Respiration Rate</p>
          </div>
        </div>
      </div>
      <canvas id="vitalsChart" style="max-height:300px;"></canvas>
    </div>
  `;
  
  const labels = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"];
  const systolicBP = labels.map(() => Math.floor(Math.random() * 40) + 100);
  const diastolicBP = labels.map(() => Math.floor(Math.random() * 30) + 60);
  const heartRate = labels.map(() => Math.floor(Math.random() * 40) + 60);
  const temperature = labels.map(() => (36 + Math.random() * 2).toFixed(1));

  const ctx = document.getElementById("vitalsChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        { 
          label: "Systolic BP", 
          data: systolicBP, 
          borderColor: "rgba(255,99,132,1)", 
          backgroundColor: "rgba(255,99,132,0.1)",
          fill: false, 
          tension: 0.4,
          pointRadius: 4
        },
        { 
          label: "Diastolic BP", 
          data: diastolicBP, 
          borderColor: "rgba(56,178,172,1)", 
          backgroundColor: "rgba(56,178,172,0.1)",
          fill: false, 
          tension: 0.4,
          pointRadius: 4
        },
        { 
          label: "Heart Rate", 
          data: heartRate, 
          borderColor: "rgba(43,108,176,1)", 
          backgroundColor: "rgba(43,108,176,0.1)",
          fill: false, 
          tension: 0.4,
          pointRadius: 4
        }
      ]
    },
    options: { 
      responsive: true,
      plugins: {
        title: {
          display: true,
          text: 'Weekly Health Vitals Trend'
        }
      },
      scales: { y: { beginAtZero: false } } 
    }
  });
}

// Initialize the application
renderLoginScreen();
