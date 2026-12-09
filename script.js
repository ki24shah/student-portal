alert("Welcome to the Student Portal!");

function showDashboard() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Welcome Back!</h2>
        <p>Welcome to your Student Portal dashboard.</p>
        <p>Manage your academics, fees and university updates all in one place.</p>
    `;
}

function showAcademics() {
    alert("Welcome to the Academics section!");
}

function showFinance() {
    alert("Welcome to the Finance section!");
}

function showProfile() {
    alert("Welcome to your Student Profile!");
}

function showCommunication() {
    alert("Welcome to Communication!");
}

function showServices() {
    alert("Welcome to Student services!");
}

function logout() {
    let confirmLogout = confirm("Are you sure you want to log out?");

    if (confirmLogout) {

        alert("You have successfully logged out!");

        showDashboard();
    }
    else {
        alert("Logout cancelled. Welcome back!");
    }
}

function toggleMenu(menuId) {
    let menu = document.getElementById(menuId);

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function showResults() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Examination Results</h2>

        <div class="card">
            <h3>Semester 1 Results</h3>
            <p>Introduction to Programming: A</p>
            <p>Database Management Systems: B</p>
            <p>Business Communication: B</p>
            <p>Computer Applications: A</p>
            <p>Business Management: B</p>
        </div>

        <div class="card">
            <h3>Academic Performance</h3>
            <p>Overall Status: Passed</p>
            <p>Results Status: Published</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}

function showTimetable() {
    alert("Your class timetable will appear here!");
}

function showCourses() {
    alert("Your registered courses will appear here!");
}

function showTranscript() {
    alert("Your Academic Transcript will appear here!");
}

function showFeeBalance() {
    document.getElementById("pageContent").innerHTML = `
        <h2>My Fee Balance</h2>

        <div class="card">
            <h3>Total Fees</h3>
            <p>KSh 80,000</p>
        </div>

        <div class="card">
            <h3>Amount Paid</h3>
            <p>KSh 55,000</p>
        </div>

        <div class="card">
            <h3>Outstanding Balance</h3>
            <p>KSh 25,000</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}


function showPaymentHistory() {
    document.getElementById("pageContent").innerHTML = `
    <h2>My Payment History</h2>

    <div class="card">
        <h3>Payment 1</h3>
        <p>Date: 05/09/2026</p>
        <p>Amount: Ksh 30,0000</p>
        <p>Method: M-Pesa</p>
        <p>Status: Successful</p>
        </div>

         <div class="card">
        <h3>Payment 2</h3>
        <p>Date: 15/10/2026</p>
        <p>Amount: Ksh 25,0000</p>
        <p>Method: Bank Transfer</p>
        <p>Status: Successful</p>
        </div>

         <div class="card">
        <h3>Payment 3</h3>
        <p>Date: 25/10/2026</p>
        <p>Amount: Ksh 23,0000</p>
        <p>Method: M-Pesa</p>
        <p>Status: Successful</p>
        </div>

         <div class="card">
        <h3>Payment 4</h3>
        <p>Date: 5/11/2026</p>
        <p>Amount: Ksh 10,0000</p>
        <p>Method: Bursary</p>
        <p>Status: Successful</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>

        `;
}

function showFeeStatement() {
    document.getElementById("pageContent").innerHTML = `
    <h2>Fee Statement</h2>

     <div class="card">
        <h3>Student Fee</h3>
        <p>Total Fees: Ksh 80,000</p>
        <p>Amount Paid: Ksh 55,0000</p>
        <p>Oustanding Balance: Ksh 25,000</p>
        <p>Academic Year: 2026/2027</p>
        <p>Status: Partially Paid</p>
       
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>

        `;
}
function showPersonalDetails() {
    document.getElementById("pageContent").innerHTML = `
<h2>Personal Details</h2>

 <div class="card">
        <h3>Student Information</h3>
        <p>Full Name: Jane Nyaboke</p>
        <p>Registration Number: BBIT/2025/001</p>
        <p>Course: Bachelor of Business and Information Technology</p>
        <p>Year of Study: Year 2</p>
        <p>Institution: The Cooperative University of Kenya</p>

        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>

        `;
}

function showAccountSettings() {
    document.getElementById("pageContent").innerHTML = `
   <h2>Account Settings</h3>
    <div class="card">
        <h3>Manage Your Account</h3>
        <p>Email: student@example.com</p>
        <p>Username: Jane Nyaboke</p>
        <p>Password: *********</p>
        <p>Account Status: Active</p>

        <button onclick="alert('Password change request submitted!')"> 
        Change Password 

        </button>

        <button onclick="saveSettings()"> 
        Save Changes 
        </button>

        <p id="settingsMessage"></p>
        
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>

        `;
}

function saveSettings() {
    document.getElementById("settingsMessage").innerHTML =
        "Your account settings have been saved successfully!";
}

function showAnnouncements() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Announcements</h2>

        <div class="card">
            <h3>Semester Registration</h3>
            <p>Students are reminded to register their units for the semester.</p>
            <p>Date: 08/12/2026</p>
        </div>

        <div class="card">
            <h3>Examination Notice</h3>
            <p>Check the university portal for examination updates.</p>
            <p>Date: 08/12/2026</p>
        </div>

        <div class="card">
            <h3>University Notice</h3>
            <p>Keep checking your student portal for important updates.</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}

function showNotifications() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Notifications</h2>

        <div class="card">
            <h3>Fee Reminder</h3>
            <p>Your outstanding fee balance is KSh 25,000.</p>
        </div>

        <div class="card">
            <h3>Academic Update</h3>
            <p>Your academic information is available on the portal.</p>
        </div>

        <div class="card">
            <h3>New Announcement</h3>
            <p>You have a new university announcement.</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}

function showHelp() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Help & Support</h2>

        <div class="card">
            <h3>Student Support Centre</h3>
            <p>Need assistance? Contact the student support office.</p>
            <p>Email: support@example.com</p>
            <p>Office Hours: Monday - Friday</p>
        </div>

        <div class="card">
            <h3>Frequently Asked Questions</h3>
            <p>How do I register units?</p>
            <p>Visit Academics → Courses & Units.</p>
            <p>How do I check my fees?</p>
            <p>Visit Finance → Fee Balance.</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}


function showLibrary() {
    document.getElementById("pageContent").innerHTML = `
        <h2>Library Services</h2>

        <div class="card">
            <h3>Online Library</h3>
            <p>Access learning materials and academic resources.</p>
        </div>

        <div class="card">
            <h3>Library Borrowing</h3>
            <p>View available books and borrowing information.</p>
        </div>

        <div class="card">
            <h3>Research Resources</h3>
            <p>Find journals, e-books and research materials.</p>
        </div>

        <button onclick="showDashboard()">
                Back to Dashboard
                </button>
    `;
}


function showCourses() {
    document.getElementById("pageContent").innerHTML = `
        <h2>My Courses & Units</h2>
        <p>Here are your registered units for this semester.</p>

        <div class="card">
            <h3>Introduction to Programming</h3>
            <p>Unit Code: BBIT 201</p>
            <p>Semester: Semester 1</p>
        </div>

        <div class="card">
            <h3>Database Management Systems</h3>
            <p>Unit Code: BBIT 202</p>
            <p>Semester: Semester 1</p>
        </div>

          <div class="card">
            <h3>Management Systems</h3>
            <p>Unit Code: BBIT 203</p>
            <p>Semester: Semester 1</p>
        </div>

          <div class="card">
            <h3>Web Development</h3>
            <p>Unit Code: BBIT 204</p>
            <p>Semester: Semester 1</p>
        </div>

          <div class="card">
            <h3>System Analysis & Design</h3>
            <p>Unit Code: BBIT 205</p>
            <p>Semester: Semester 1</p>
        </div>

        <button onclick="showDashboard()">
            Back to Dashboard
            </button>
    `;
}