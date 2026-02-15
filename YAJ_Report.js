// yaj-dashboard-generator.js
// Run with: node yaj-dashboard-generator.js

const fs = require("fs");
const path = require("path");

function generateDashboardHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>YAJ Records Dashboard</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

<style>
:root{
 --bg:#020617;
 --card:#0f172a;
 --text:#e5e7eb;
 --border:rgba(148,163,184,.2);
 --blue:#6366f1;
 --green:#22c55e;
 --amber:#f59e0b;
 --red:#ef4444;
 --purple:#8b5cf6;
}

body{
 margin:0;
 font-family:system-ui,sans-serif;
 background:radial-gradient(circle at top,#020617,#000);
 color:var(--text);
 height: 100vh;
 overflow-y: auto;
}
.light{background:#f8fafc;color:#020617}

.wrapper{max-width:1440px;margin:auto;padding:1.5rem}

/* Login Overlay */
#loginOverlay {
 position: fixed;
 top: 0; left: 0; width: 100%; height: 100%;
 background: rgba(2,6,23,0.95);
 z-index: 9999;
 display: flex;
 justify-content: center;
 align-items: center;
 flex-direction: column;
}
.login-box {
 background: var(--card);
 padding: 2rem;
 border-radius: 18px;
 text-align: center;
 width: 300px;
 box-shadow: 0 20px 50px rgba(0,0,0,0.5);
}
.login-box input {
 display: block;
 width: 100%;
 margin-bottom: 1rem;
 padding: 0.8rem;
 box-sizing: border-box;
 border: 1px solid var(--border);
}
.login-box button {
 width: 100%;
 font-size: 1rem;
}
.error-msg {
 color: var(--red);
 font-size: 0.9rem;
 margin-top: 1rem;
 min-height: 1.2rem;
}

.card{
 background:var(--card);
 border-radius:18px;
 padding:1.4rem;
 margin-bottom:1.4rem;
 box-shadow:0 20px 40px rgba(0,0,0,.45)
}
.light .card{background:#fff}

/* Dashboard Layout */
.dash-row {
 display: flex;
 gap: 2rem;
 flex-wrap: wrap;
 align-items: flex-start;
}
.dash-left {
 flex: 1;
 min-width: 300px;
}
.dash-right {
 flex: 0 0 350px; /* Fixed width for chart to go to right */
 max-width: 100%;
 display: flex;
 justify-content: center;
 align-items: center;
}

.stats{
 display:grid;
 grid-template-columns:repeat(auto-fit,minmax(140px,1fr));
 gap:1rem;
 margin-bottom: 1.5rem;
}

.stat{
 border-radius:16px;
 padding:1rem;
 color:#fff;
 text-align:center;
 font-weight:700;
 font-size: 0.95rem;
 display: flex;
 flex-direction: column;
 justify-content: center;
 min-height: 80px;
}

.stat span {
 font-size: 1.4rem;
 line-height: 1.4;
 display: block;
 margin-top: 0.3rem; 
}

.blue{background:linear-gradient(135deg,#6366f1,#4338ca)}
.green{background:linear-gradient(135deg,#22c55e,#15803d)}
.amber{background:linear-gradient(135deg,#f59e0b,#b45309)}
.red{background:linear-gradient(135deg,#ef4444,#991b1b)}
.purple{background:linear-gradient(135deg,#8b5cf6,#5b21b6)}

.actions{
 display: flex;
 gap: 0.8rem;
 flex-wrap: wrap;
}

button{
 border:none;
 border-radius:10px;
 padding:.6rem 1.2rem;
 font-weight:600;
 cursor:pointer;
 background:var(--blue);
 color:#fff;
 transition: opacity 0.2s;
}
button:hover{opacity:0.9; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(99,102,241,0.3)}
button:active{transform: translateY(0)}
button.gray{background:#334155}
button.toggle{background:#1e293b}

/* Smooth Animations */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateX(-20px); }
  to { opacity: 1; transform: translateX(0); }
}

.card {
  animation: fadeIn 0.5s ease-out;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px rgba(0,0,0,0.6);
}

.stat {
  animation: slideIn 0.6s ease-out;
  transition: transform 0.3s ease;
}

.stat:hover {
  transform: scale(1.05);
}

table tbody tr {
  transition: background-color 0.2s ease;
}

table tbody tr:hover {
  background: rgba(99,102,241,0.1);
}

.section h2{cursor:pointer;margin:0 0 .8rem; display:flex; justify-content:space-between; align-items:center}
.section-content.hidden{display:none}

.controls-row {
 display: flex;
 justify-content: space-between;
 align-items: center;
 margin-bottom: 1rem;
 flex-wrap: wrap;
 gap: 1rem;
}
.search-box {
 padding:.5rem .9rem;
 border-radius:10px;
 border:none;
 background:#1e293b;
 color:var(--text);
 width: 200px;
 border: 1px solid rgba(148,163,184,.2);
}
.search-box:focus {
 outline: none;
 border-color: var(--blue);
}

input,select{
 padding:.5rem .9rem;
 border-radius:10px;
 border:none;
 background:#1e293b;
 color:var(--text);
 border: 1px solid transparent;
}
input:focus,select:focus{
 outline:none;
 border-color: var(--blue);
}

table{
 width:100%;
 border-collapse:collapse;
 /* dynamic width for columns */
}

th,td{
 padding: .75rem .5rem;
 border-bottom:1px solid var(--border);
 text-align:center;
 word-break: break-word; /* allow long names to wrap */
}
th { font-weight: 600; color: #94a3b8; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.5px; }

tbody{
 display:block;
 max-height:300px;
 overflow-y:auto;
}
/* Scrollbar styling */
tbody::-webkit-scrollbar { width: 6px; }
tbody::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }

thead, tbody tr, tfoot tr {
 display:table;
 width:100%;
 table-layout:fixed;
}

tfoot {
 font-weight: bold;
 background: rgba(255,255,255,0.05);
 color: var(--blue);
}
.light tfoot {
 background: rgba(0,0,0,0.05);
}

/* Specific column widths for Attendance to handle multiple names */
#tb-attendance tr td:nth-child(3), 
#tb-attendance tr td:nth-child(4) {
 width: 30%; /* Give more space to Present/Absent columns */
 text-align: left;
 padding-left: 1rem;
}
#tb-attendance tr th:nth-child(3), 
#tb-attendance tr th:nth-child(4) {
 width: 30%;
}

.delete{
 color:#fb7185;
 font-weight:700;
 cursor:pointer; 
 white-space: nowrap; /* Prevent wrapping which breaks layout */
}

/* Hides Add Expense/Add Student buttons in Viewer Mode */
body.viewer-mode .controls-row button {
 display: none;
}

/* Success notification */
.notification {
  position: fixed;
  top: 20px;
  right: 20px;
  background: linear-gradient(135deg, #22c55e, #15803d);
  color: white;
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(34, 197, 94, 0.4);
  z-index: 10000;
  animation: slideInRight 0.3s ease-out;
  font-weight: 600;
}

@keyframes slideInRight {
  from { transform: translateX(400px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(400px); opacity: 0; }
}
</style>
</head>

<body>

<!-- LOGIN OVERLAY -->
<div id="loginOverlay">
 <h1 style="color:white; margin-bottom: 2rem;">YAJ Dashboard</h1>
 <div class="login-box">
  <h2 style="margin-top:0; color:white">Login</h2>
  <input type="text" id="username" placeholder="Username">
  <input type="password" id="password" placeholder="Password">
  <button onclick="login()">Login</button>
  <div class="error-msg" id="loginError"></div>
 </div>
</div>

<div class="wrapper" id="mainApp" style="filter: blur(5px);">
<h1>📊 YAJ Records Dashboard</h1>

<!-- DASHBOARD TOP SECTION -->
<div class="card">
 <div class="dash-row">
  
  <div class="dash-left">
   <!-- Row 1 -->
   <div class="stats">
    <div class="stat blue">Students<br><span id="cStudents">0</span></div>
    <div class="stat green">Month Income<br><span id="cMonth">0</span></div>
    <div class="stat amber">Week Income<br><span id="cWeek">0</span></div>
   </div>
   <!-- Row 2 -->
   <div class="stats" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
    <div class="stat red">Total Expense<br><span id="cExpense">0</span></div>
    <div class="stat purple">Balance<br><span id="cBalance">0</span></div>
   </div>

   <div class="actions">
    <button onclick="exportExcel()">Export Data</button>
    <button class="gray" onclick="expandAll()">Expand All</button>
    <button class="gray" onclick="collapseAll()">Collapse All</button>
    <button class="toggle" onclick="toggleTheme()">🌙 / ☀️</button>
   </div>
  </div>

  <div class="dash-right">
   <div style="position: relative; width: 100%; aspect-ratio: 1;">
    <canvas id="chart"></canvas>
   </div>
  </div>

 </div>
</div>

<!-- STUDENTS -->
<div class="card section">
<h2 onclick="toggleSection(this)">Students <span>▼</span></h2>
<div class="section-content">
 <div class="controls-row">
  <button onclick="addRow('students')">+ Add Student</button>
  <input type="text" class="search-box" placeholder="Search..." onkeyup="filterTable('tb-students', this.value)">
 </div>
 <table>
 <thead>
  <tr>
   <th style="width:5%">NO</th>
   <th style="width:20%">Name</th>
   <th style="width:20%">Phone</th>
   <th style="width:10%">Age</th>
   <th style="width:10%">Blood</th>
   <th style="width:25%">Study/Work</th>
   <th style="width:10%">Action</th>
  </tr>
 </thead>
 <tbody id="tb-students"></tbody>
 </table>
</div>
</div>

<!-- ATTENDANCE -->
<div class="card section">
<h2 onclick="toggleSection(this)">Attendance <span>▼</span></h2>
<div class="section-content">
 <div class="controls-row">
  <button onclick="addRow('attendance')">+ Add Record</button>
  <input type="text" class="search-box" placeholder="Search..." onkeyup="filterTable('tb-attendance', this.value)">
 </div>
 <table>
 <thead>
  <tr>
   <th style="width:10%">NO</th>
   <th style="width:20%">Date</th>
   <th style="width:30%">Present (Names)</th>
   <th style="width:30%">Absent (Names)</th>
   <th style="width:10%">Action</th>
  </tr>
 </thead>
 <tbody id="tb-attendance"></tbody>
 </table>
</div>
</div>

<!-- MONTH INCOME -->
<div class="card section">
<h2 onclick="toggleSection(this)">Month Income <span>▼</span></h2>
<div class="section-content">
 <div class="controls-row">
  <button onclick="addRow('month')">+ Add Month</button>
  <input type="text" class="search-box" placeholder="Search..." onkeyup="filterTable('tb-month', this.value)">
 </div>
 <table>
 <thead><tr>
  <th style="width:10%">NO</th>
  <th style="width:30%">Month (YYYY-MM)</th>
  <th style="width:25%">Income (₹)</th>
  <th style="width:25%">Expense (₹)</th>
  <th style="width:10%">Action</th>
 </tr></thead>
 <tbody id="tb-month"></tbody>
 <tfoot id="tf-month">
  <tr>
    <td style="width:10%"></td>
    <td style="width:30%">TOTAL</td>
    <td style="width:25%" id="total-month-inc">0</td>
    <td style="width:25%" id="total-month-exp">0</td>
    <td style="width:10%"></td>
  </tr>
 </tfoot>
 </table>
</div>
</div>

<!-- WEEK INCOME -->
<div class="card section">
<h2 onclick="toggleSection(this)">Week Income <span>▼</span></h2>
<div class="section-content">
 <div class="controls-row">
  <button onclick="addRow('week')">+ Add Week</button>
  <input type="text" class="search-box" placeholder="Search..." onkeyup="filterTable('tb-week', this.value)">
 </div>
 <table>
 <thead><tr>
  <th style="width:10%">NO</th>
  <th style="width:30%">Week (YYYY-Week)</th>
  <th style="width:25%">Income (₹)</th>
  <th style="width:25%">Expense (₹)</th>
  <th style="width:10%">Action</th>
 </tr></thead>
 <tbody id="tb-week"></tbody>
 <tfoot id="tf-week">
  <tr>
    <td style="width:10%"></td>
    <td style="width:30%">TOTAL</td>
    <td style="width:25%" id="total-week-inc">0</td>
    <td style="width:25%" id="total-week-exp">0</td>
    <td style="width:10%"></td>
  </tr>
 </tfoot>
 </table>
</div>
</div>

<!-- STUDENT EXPENSES -->
<div class="card section">
<h2 onclick="toggleSection(this)">Student Expenses <span>▼</span></h2>
<div class="section-content">
 <div class="controls-row">
  <button onclick="addRow('studentExpenses')">+ Add Expense</button>
  <input type="text" class="search-box" placeholder="Search..." onkeyup="filterTable('tb-studentExpenses', this.value)">
 </div>
 <table>
 <thead><tr>
   <th style="width:10%">NO</th>
   <th style="width:30%">Student Name</th>
   <th style="width:25%">Amount (₹)</th>
   <th style="width:25%">Date</th>
   <th style="width:10%">Action</th>
 </tr></thead>
 <tbody id="tb-studentExpenses"></tbody>
 </table>
</div>
</div>

<!-- STUDENT INSIGHT -->
<div class="card section">
<h2>Student Insight</h2>
<select id="studentSelect" onchange="showStudentInsight(this.value)"></select>
<div id="studentInsight" style="background:var(--bg); border-radius:12px; padding:1rem; margin-top:1rem; min-height:50px"></div>
</div>

</div>

<script>
const KEY="YAJ_DATA";
let userRole = 'admin'; // Default, but overridden by login

// Utility function for case-insensitive name comparison
function normalizeName(name) {
  return (name || "").trim().toLowerCase();
}

// Check if two names match (case-insensitive)
function namesMatch(name1, name2) {
  return normalizeName(name1) === normalizeName(name2);
}

// Normalize a comma-separated list of names
function normalizeList(str){
 return (str||"").split(",").map(s=>s.trim().toLowerCase()).filter(Boolean);
}

// Need to ensure students array has enough columns for existing data
let rawData = localStorage.getItem(KEY);
let data;

if(rawData){
 data = JSON.parse(rawData);
 // Migration check for students (width expansion)
 if(data.students){
  data.students = data.students.map(s => {
   // Ensure 5 columns: Name, Phone, Age, Blood, Word
   while(s.length < 5) s.push(""); 
   return s;
  });
 }
 // Initialize studentExpenses if missing
 if(!data.studentExpenses) data.studentExpenses = [];

} else {
 data = {
  students:[["Meena","9123456780","22","O+","Engineer"]],
  attendance:[["2025-02-01","Meena",""]],
  month:[["2025-02","1000","200"]],
  week:[["2025-W05","800","300"]],
  studentExpenses: [["Meena", "500", "2025-02-06"]]
 };
}

/* LOGIN LOGIC */
function login(){
 const u = document.getElementById("username").value;
 const p = document.getElementById("password").value;
 const ov = document.getElementById("loginOverlay");
 const main = document.getElementById("mainApp");
 const err = document.getElementById("loginError");

 if(u === "Yaj"){
   if(p === "YajAdmin@123"){
    // Admin
    userRole = 'admin';
    document.body.classList.remove("viewer-mode");
    ov.style.display="none";
    main.style.filter="none";
    renderAll();
   }
   else if(p === "Yaj123"){
    // Viewer
    userRole = 'viewer';
    document.body.classList.add("viewer-mode");
    ov.style.display="none";
    main.style.filter="none";
    renderAll();
   }
   else {
    err.textContent="Invalid Password";
   }
 } else {
  err.textContent="Invalid Username";
 }
}

function renderAll(){
 ["students","attendance","month","week","studentExpenses"].forEach(render);
 updateDash();
 fillStudentDropdown();
}

let chart;

function normalizeList(str){
 return (str||"").split(",").map(s=>s.trim().toLowerCase()).filter(Boolean);
}

function save(){
 localStorage.setItem(KEY,JSON.stringify(data));
 updateDash();
 drawChart();
 fillStudentDropdown();
 refreshInsight();
}

function render(section){
 const tb=document.getElementById("tb-"+section);
 if(!tb) return;
 tb.innerHTML="";
 
 // Check role for editing capability
 const canEdit = userRole === 'admin' ? 'contenteditable' : '';
 const deleteAction = userRole === 'admin' 
    ? '<td style="width:10%" class="delete">Delete</td>' 
    : '<td style="width:10%"></td>'; 

 data[section].forEach((r,i)=>{
  const tr=document.createElement("tr");
  let rowHTML = "";

  if (section === 'students') {
      rowHTML = \`
      <td style="width:5%">\${i+1}</td>
      <td style="width:20%" \${canEdit} oninput="updateCell('\${section}',\${i},0,this.innerText)">\${r[0]}</td>
      <td style="width:20%" \${canEdit} oninput="updateCell('\${section}',\${i},1,this.innerText)">\${r[1]}</td>
      <td style="width:10%" \${canEdit} oninput="updateCell('\${section}',\${i},2,this.innerText)">\${r[2]}</td>
      <td style="width:10%" \${canEdit} oninput="updateCell('\${section}',\${i},3,this.innerText)">\${r[3]||''}</td>
      <td style="width:25%" \${canEdit} oninput="updateCell('\${section}',\${i},4,this.innerText)">\${r[4]||''}</td>
      \${userRole === 'admin' ? '<td style="width:10%" class="delete">Delete</td>' : '<td style="width:10%"></td>'}
      \`;
  }
  else if (section === 'attendance') {
      rowHTML = \`
      <td style="width:10%">\${i+1}</td>
      <td style="width:20%" \${canEdit} oninput="updateCell('\${section}',\${i},0,this.innerText)">\${r[0]}</td>
      <td style="width:30%; text-align:left" \${canEdit} oninput="updateCell('\${section}',\${i},1,this.innerText)">\${r[1]}</td>
      <td style="width:30%; text-align:left" \${canEdit} oninput="updateCell('\${section}',\${i},2,this.innerText)">\${r[2]}</td>
      \${userRole === 'admin' ? '<td style="width:10%" class="delete">Delete</td>' : '<td style="width:10%"></td>'}
      \`;
  } 
  else {
      // Month, Week, StudentExpenses (Uniform widths declared in headers: 10, 30, 25, 25, 10)
      let cols = "";
      if(section === 'studentExpenses'){
         // StudentExpenses Name is col 0, Amount is 1, Date is 2
         cols += \`<td style="width:30%" \${canEdit} oninput="updateCell('\${section}',\${i},0,this.innerText)">\${r[0]}</td>\`;
         cols += \`<td style="width:25%" \${canEdit} oninput="updateCell('\${section}',\${i},1,this.innerText)">\${r[1]}</td>\`;
         cols += \`<td style="width:25%" \${canEdit} oninput="updateCell('\${section}',\${i},2,this.innerText)">\${r[2]}</td>\`;
      } else {
         // Month/Week: Name/Date col 0, Inc col 1, Exp col 2
         cols += \`<td style="width:30%" \${canEdit} oninput="updateCell('\${section}',\${i},0,this.innerText)">\${r[0]}</td>\`;
         cols += \`<td style="width:25%" \${canEdit} oninput="updateCell('\${section}',\${i},1,this.innerText)">\${r[1]}</td>\`;
         cols += \`<td style="width:25%" \${canEdit} oninput="updateCell('\${section}',\${i},2,this.innerText)">\${r[2]}</td>\`;
      }
      rowHTML = \`<td style="width:10%">\${i+1}</td>\${cols}\${deleteAction}\`;
  }

  tr.innerHTML = rowHTML;
  // Only add delete listener if admin
  if(userRole === 'admin') {
      const delBtn = tr.querySelector(".delete");
      if(delBtn) delBtn.onclick=()=>{data[section].splice(i,1);render(section);save()};
  }
  tb.appendChild(tr);
 });
}

function updateCell(section,row,col,val){
 if(userRole !== 'admin') return; // Double security check
 if(!data[section][row]) return;
 data[section][row][col]=val;
 save();
}

function addRow(section){
 if(userRole !== 'admin') return; // Security check
 let emptyRow;
 if(section === "students") emptyRow = ["","","","",""]; // 5 cols
 else if(section === "attendance") emptyRow = [new Date().toISOString().split('T')[0],"",""];
 else if(section === "studentExpenses") emptyRow = ["", "0", new Date().toISOString().split('T')[0]];
 else emptyRow = ["","",""]; // 3 cols for income/week tables

 data[section].push(emptyRow);
 render(section);
 save();
}

function filterTable(tableId, query) {
 const filter = query.toLowerCase();
 const trs = document.querySelectorAll(\`#\${tableId} tr\`);
 trs.forEach(tr => {
  const text = tr.textContent.toLowerCase();
  tr.style.display = text.includes(filter) ? "" : "none";
 });
 calculateTableTotals(); // Recalculate based on visible
}

function calculateTableTotals(){
 // Month
 let mInc = 0, mExp = 0;
 data.month.forEach((r,i) => {
    // Check visibility if filtered? For now just sum ALL. 
    // Optimization: if filter is active, only sum visible rows.
    // Let's verify visible rows via DOM
    const tr = document.querySelector(\`#tb-month tr:nth-child(\${i+1})\`);
    if(tr && tr.style.display !== 'none'){
        mInc += (+r[1]||0);
        mExp += (+r[2]||0);
    }
 });
 document.getElementById("total-month-inc").textContent = mInc;
 document.getElementById("total-month-exp").textContent = mExp;

 // Week
 let wInc = 0, wExp = 0;
 data.week.forEach((r,i) => {
    const tr = document.querySelector(\`#tb-week tr:nth-child(\${i+1})\`);
    if(tr && tr.style.display !== 'none'){
        wInc += (+r[1]||0);
        wExp += (+r[2]||0);
    }
 });
 document.getElementById("total-week-inc").textContent = wInc;
 document.getElementById("total-week-exp").textContent = wExp;
}

function updateDash(){
 cStudents.textContent=data.students.length;
 
 const mIncome = data.month.reduce((s,r)=>s+ (+r[1]||0),0);
 const mExpense = data.month.reduce((s,r)=>s+ (+r[2]||0),0);
 
 const wIncome = data.week.reduce((s,r)=>s+ (+r[1]||0),0);
 const wExpense = data.week.reduce((s,r)=>s+ (+r[2]||0),0);
 
 // FIX: Total Expense should include BOTH month and week expenses
 const totalExpense = mExpense + wExpense;
 const totalIncome = mIncome + wIncome;
 
 cMonth.textContent = mIncome;
 cWeek.textContent = wIncome;
 cExpense.textContent = totalExpense;
 cBalance.textContent = totalIncome - totalExpense;
 calculateTableTotals();
}

function drawChart(){
 if(chart)chart.destroy();
 
 const mIncome = data.month.reduce((s,r)=>s+ (+r[1]||0),0);
 const mExpense = data.month.reduce((s,r)=>s+ (+r[2]||0),0);
 const wIncome = data.week.reduce((s,r)=>s+ (+r[1]||0),0);
 const wExpense = data.week.reduce((s,r)=>s+ (+r[2]||0),0);
 
 chart=new Chart(document.getElementById("chart"),{
  type:"doughnut",
  data:{
   labels:["Month Income", "Month Expense", "Week Income", "Week Expense"],
   datasets:[{
    data:[mIncome, mExpense, wIncome, wExpense],
    backgroundColor: ['#22c55e', '#ef4444', '#f59e0b', '#f97316'],
    borderWidth: 0
   }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { 
          color: '#94a3b8',
          padding: 12,
          font: { size: 11 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 12,
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 12 },
        borderColor: 'rgba(99, 102, 241, 0.5)',
        borderWidth: 1
      }
    }
  }
 });
}

function toggleSection(h){
 h.nextElementSibling.classList.toggle("hidden");
 const arrow = h.querySelector('span');
 if(arrow) arrow.textContent = h.nextElementSibling.classList.contains('hidden') ? '▼' : '▲';
}
function expandAll(){document.querySelectorAll(".section-content").forEach(e=>e.classList.remove("hidden"))}
function collapseAll(){document.querySelectorAll(".section-content").forEach(e=>e.classList.add("hidden"))}
function toggleTheme(){document.body.classList.toggle("light")}

function exportExcel(){
 const timestamp = new Date().toISOString().split('T')[0];
 let html="";
 document.querySelectorAll("table").forEach(t=>html+=t.outerHTML+"<br>");
 const a=document.createElement("a");
 a.href="data:application/vnd.ms-excel,"+encodeURIComponent(html);
 a.download="yaj-report-"+timestamp+".xls";
 a.click();
 showNotification('✓ Report exported successfully!');
}

function showNotification(message) {
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.textContent = message;
  document.body.appendChild(notif);
  
  setTimeout(() => {
    notif.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => notif.remove(), 300);
  }, 2500);
}

function fillStudentDropdown(){
 const sel=document.getElementById("studentSelect");
 const cur=sel.value;
 sel.innerHTML='<option value="">Select Student</option>';
 data.students.forEach(s=>{
  const o=document.createElement("option");
  o.value=s[0];
  o.textContent=s[0];
  sel.appendChild(o);
 });
 if(cur) sel.value=cur;
}

function refreshInsight(){
 const sel=document.getElementById("studentSelect").value;
 if(sel) showStudentInsight(sel);
}

function showStudentInsight(name){
 if(!name){studentInsight.innerHTML="<div style='text-align:center; color:#94a3b8; padding:2rem'>Select a student to view insights</div>";return}
 const n = normalizeName(name);
 
 // Find student details using case-insensitive matching
 const s = data.students.find(row => namesMatch(row[0], name));
 const phone = s ? s[1] : "-";
 const age = s ? s[2] : "-";
 const blood = s ? s[3] : "-";
 const work = s ? s[4] : "-";
 const displayName = s ? s[0] : name; // Use original case from student record

 // Calculate Expenses (case-insensitive)
 let totalPaid = 0;
 if(data.studentExpenses){
  data.studentExpenses.forEach(r => {
   if(namesMatch(r[0], name)) totalPaid += (+r[1]||0);
  });
 }

 // Calculate attendance (case-insensitive)
 let present=0,absent=0;
 data.attendance.forEach(r=>{
  const pList = normalizeList(r[1]);
  const aList = normalizeList(r[2]);
  
  if(pList.includes(n)) present++;
  if(aList.includes(n)) absent++;
 });
 
 const total=present+absent;
 const pct = total ? Math.round(present/total*100) : 0;
 let color = pct >= 75 ? '#22c55e' : (pct >= 50 ? '#f59e0b' : '#ef4444');

  studentInsight.innerHTML=\`
    <div>
      <div style="display:flex; justify-content:space-between; align-items:flex-start; animation: fadeIn 0.5s ease-out">
        <div style="flex:1">
          <h2 style="margin:0; color:white; background: linear-gradient(135deg, #6366f1, #8b5cf6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-size: 1.8rem">\${displayName}</h2>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; margin-top:1rem; font-size:0.95rem; color:#cbd5e1">
            <div style="background:rgba(99,102,241,0.1); padding:0.6rem; border-radius:8px; border-left: 3px solid #6366f1">📞 \${phone}</div>
            <div style="background:rgba(99,102,241,0.1); padding:0.6rem; border-radius:8px; border-left: 3px solid #6366f1">🎂 \${age} Yrs</div>
            <div style="background:rgba(99,102,241,0.1); padding:0.6rem; border-radius:8px; border-left: 3px solid #6366f1">🩸 \${blood}</div>
            <div style="background:rgba(99,102,241,0.1); padding:0.6rem; border-radius:8px; border-left: 3px solid #6366f1">💼 \${work}</div>
          </div>
          <div style="margin-top:1.2rem; font-size:1.2rem; background: linear-gradient(135deg, #8b5cf6, #a855f7); padding: 1rem; border-radius: 12px; font-weight:bold; text-align:center; box-shadow: 0 4px 12px rgba(139,92,246,0.3)">
            💰 Total Paid: ₹\${totalPaid}
          </div>
        </div>
        <div style="text-align:right; margin-left: 1rem">
          <div style="font-size:3rem; font-weight:bold; color:\${color}; text-shadow: 0 2px 8px \${color}40">\${pct}%</div>
          <div style="font-size:0.9em; color:#94a3b8; text-transform: uppercase; letter-spacing: 1px">Attendance</div>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1.5rem">
        <div style="background:linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05)); padding:1.2rem; border-radius:16px; text-align:center; color:#22c55e; border: 2px solid rgba(34,197,94,0.3); transition: all 0.3s ease">
          <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px; margin-bottom: 0.5rem">✓ Present</div>
          <div style="font-size:2rem; font-weight:bold">\${present}</div>
        </div>
        <div style="background:linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05)); padding:1.2rem; border-radius:16px; text-align:center; color:#ef4444; border: 2px solid rgba(239,68,68,0.3); transition: all 0.3s ease">
          <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px; margin-bottom: 0.5rem">✗ Absent</div>
          <div style="font-size:2rem; font-weight:bold">\${absent}</div>
        </div>
      </div>
    </div>
    \`;
}

renderAll();
drawChart();
window.addEventListener('resize', ()=> chart.resize());

</script>
</body>
</html>`;
}

const out = path.join(process.cwd(), "yaj-dashboard.html");
fs.writeFileSync(out, generateDashboardHTML(), "utf8");
console.log("✔ Dashboard generated:", out);
