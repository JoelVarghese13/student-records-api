const express = require('express');
const app = express();
app.use(express.json());

// ── Hardcoded student data ──────────────────────────────────────────────────
let students = [
  { id: 1, name: "Aryan Mehta",   branch: "Computer Engineering", year: 2 },
  { id: 2, name: "Priya Sharma",  branch: "Electronics",          year: 3 },
  { id: 3, name: "Rohan Desai",   branch: "Mechanical",           year: 1 },
  { id: 4, name: "Sneha Patil",   branch: "Computer Engineering", year: 4 },
  { id: 5, name: "Karan Joshi",   branch: "Civil",                year: 2 },
  { id: 6, name: "Aisha Khan",    branch: "IT",                   year: 3 },
];
let nextId = 7;

const find = (id) => students.find(s => s.id === parseInt(id));

// ── REST API ─────────────────────────────────────────────────────────────────
app.get('/students', (req, res) => {
  res.json({ success: true, count: students.length, data: students });
});
app.get('/students/:id', (req, res) => {
  const s = find(req.params.id);
  if (!s) return res.status(404).json({ success: false, message: `Student ${req.params.id} not found.` });
  res.json({ success: true, data: s });
});
app.post('/students', (req, res) => {
  const { name, branch, year } = req.body;
  if (!name || !branch || !year)
    return res.status(400).json({ success: false, message: 'name, branch, and year are required.' });
  const student = { id: nextId++, name, branch, year: parseInt(year) };
  students.push(student);
  res.status(201).json({ success: true, message: 'Student created.', data: student });
});
app.patch('/students/:id', (req, res) => {
  const s = find(req.params.id);
  if (!s) return res.status(404).json({ success: false, message: `Student ${req.params.id} not found.` });
  const { name, branch, year } = req.body;
  if (name) s.name = name;
  if (branch) s.branch = branch;
  if (year) s.year = parseInt(year);
  res.json({ success: true, message: 'Student updated.', data: s });
});
app.delete('/students/:id', (req, res) => {
  const idx = students.findIndex(s => s.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: `Student ${req.params.id} not found.` });
  const deleted = students.splice(idx, 1)[0];
  res.json({ success: true, message: 'Student deleted.', data: deleted });
});

// ── UI ────────────────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send(HTML);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('');
  console.log('  ✅  Student Records API is running!');
  console.log('  🌐  Open UI: http://localhost:' + PORT);
  console.log('');
});
module.exports = app;

// ── HTML UI ───────────────────────────────────────────────────────────────────
const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Student Records · CRCE</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#f0f2f7;--white:#ffffff;--border:#e2e6ef;
  --blue:#2563eb;--blue-light:#eff4ff;
  --green:#16a34a;--green-light:#f0fdf4;
  --red:#dc2626;--red-light:#fef2f2;
  --yellow:#d97706;--yellow-light:#fffbeb;
  --text:#0f172a;--muted:#64748b;
  --mono:'DM Mono',monospace;--sans:'Outfit',sans-serif;
}
body{font-family:var(--sans);background:var(--bg);color:var(--text);min-height:100vh}
header{background:var(--text);color:#fff;padding:0 32px;display:flex;align-items:center;gap:16px;height:60px;box-shadow:0 2px 12px rgba(0,0,0,.15)}
.logo{font-size:12px;font-weight:800;letter-spacing:.5px;background:var(--blue);color:#fff;padding:4px 10px;border-radius:6px}
header h1{font-size:16px;font-weight:600}
header p{font-size:11px;color:#94a3b8;margin-top:1px}
.hright{margin-left:auto;display:flex;align-items:center;gap:8px}
.dot{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 6px #22c55e;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.hlabel{font-size:12px;color:#94a3b8}
.layout{display:grid;grid-template-columns:220px 1fr;gap:24px;max-width:1280px;margin:0 auto;padding:28px 24px}
.stitle{font-size:10px;font-weight:600;letter-spacing:2px;color:var(--muted);text-transform:uppercase;margin-bottom:10px;padding:0 8px}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:20px}
.scard{background:var(--white);border:1px solid var(--border);border-radius:10px;padding:12px;text-align:center}
.snum{font-size:24px;font-weight:800;color:var(--blue)}
.slabel{font-size:10px;color:var(--muted);margin-top:2px}
.badge{font-family:var(--mono);font-size:9px;padding:3px 7px;border-radius:4px;min-width:52px;text-align:center;letter-spacing:.3px;font-weight:500}
.GET{background:var(--green-light);color:var(--green)}
.POST{background:var(--blue-light);color:var(--blue)}
.PATCH{background:var(--yellow-light);color:var(--yellow)}
.DELETE{background:var(--red-light);color:var(--red)}
.nbtn{display:flex;align-items:center;gap:10px;width:100%;background:none;border:none;padding:9px 12px;border-radius:8px;cursor:pointer;text-align:left;transition:background .12s;margin-bottom:3px}
.nbtn:hover{background:#e8ecf5}
.nbtn.active{background:var(--white);box-shadow:0 1px 4px rgba(0,0,0,.08);border:1px solid var(--border)}
.npath{font-family:var(--mono);font-size:11px;color:var(--text)}
.panel{display:none;flex-direction:column;gap:20px;animation:fadeIn .2s}
.panel.active{display:flex}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.ph{display:flex;align-items:center;gap:12px}
.ptitle{font-size:22px;font-weight:800}
.pdesc{font-size:13px;color:var(--muted);margin-top:3px}
.card{background:var(--white);border:1px solid var(--border);border-radius:14px;padding:24px;box-shadow:0 1px 4px rgba(0,0,0,.04)}
.frow{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fg{margin-bottom:14px}
.fg:last-of-type{margin-bottom:0}
label{display:block;font-size:11px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
input,select{width:100%;background:var(--bg);border:1.5px solid var(--border);color:var(--text);font-family:var(--sans);font-size:13px;padding:9px 12px;border-radius:8px;outline:none;transition:border .15s,box-shadow .15s}
input:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px rgba(37,99,235,.1)}
input::placeholder{color:#b0b8cc}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border:none;border-radius:8px;font-family:var(--sans);font-size:13px;font-weight:600;cursor:pointer;transition:all .15s;margin-top:4px}
.btn:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,.12)}
.btn:active{transform:translateY(0)}
.bb{background:var(--blue);color:#fff}
.bg{background:var(--green);color:#fff}
.by{background:var(--yellow);color:#fff}
.br{background:var(--red);color:#fff}
.bo{background:none;border:1.5px solid var(--border);color:var(--text);margin-top:0;padding:7px 14px}
.bo:hover{background:var(--bg)}
.tw{overflow-x:auto;border-radius:10px;border:1px solid var(--border)}
table{width:100%;border-collapse:collapse;font-size:13px}
thead{background:#f8fafc}
th{font-family:var(--mono);font-size:10px;letter-spacing:1px;color:var(--muted);padding:11px 16px;border-bottom:1px solid var(--border);text-align:left;font-weight:500;text-transform:uppercase}
td{padding:13px 16px;border-bottom:1px solid #f1f5f9;vertical-align:middle}
tr:last-child td{border-bottom:none}
tr:hover td{background:#f8fafc}
.cid{font-family:var(--mono);font-size:11px;color:var(--muted)}
.cname{font-weight:600}
.chip{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600}
.cb{background:#f1f5f9;color:var(--muted)}
.cy{background:var(--blue-light);color:var(--blue)}
.acts{display:flex;gap:6px}
.ab{padding:5px 10px;border-radius:6px;border:none;font-size:11px;font-weight:600;cursor:pointer;font-family:var(--sans);transition:all .12s}
.ab:hover{transform:scale(1.05)}
.ae{background:var(--yellow-light);color:var(--yellow)}
.ad{background:var(--red-light);color:var(--red)}
.rb{border-radius:12px;overflow:hidden;border:1px solid var(--border)}
.rh{display:flex;align-items:center;gap:10px;padding:10px 16px;background:#f8fafc;border-bottom:1px solid var(--border);font-size:12px;font-family:var(--mono)}
.sp{padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700}
.sok{background:var(--green-light);color:var(--green)}
.serr{background:var(--red-light);color:var(--red)}
.sidle{background:#f1f5f9;color:var(--muted)}
pre{background:#1e293b;color:#7dd3fc;padding:16px;font-family:var(--mono);font-size:12px;line-height:1.8;white-space:pre-wrap;max-height:280px;overflow-y:auto}
.toast{position:fixed;bottom:24px;right:24px;padding:12px 20px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.15);transform:translateY(80px);opacity:0;transition:all .3s;z-index:999}
.toast.show{transform:translateY(0);opacity:1}
.ts{background:var(--green);color:#fff}
.te{background:var(--red);color:#fff}
.empty{text-align:center;padding:40px;color:var(--muted);font-size:13px}
.cflex{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px}
.ctitle{font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted)}
</style>
</head>
<body>
<header>
  <div class="logo">CRCE</div>
  <div><h1>Student Records Management</h1><p>Department of Computer Engineering · Fr. Conceicao Rodrigues College of Engineering</p></div>
  <div class="hright"><div class="dot"></div><span class="hlabel">Live API</span></div>
</header>
<div class="layout">
  <aside>
    <div class="stitle">Quick Stats</div>
    <div class="stats">
      <div class="scard"><div class="snum" id="tc">6</div><div class="slabel">Students</div></div>
      <div class="scard"><div class="snum" id="bc">5</div><div class="slabel">Branches</div></div>
    </div>
    <div class="stitle">Endpoints</div>
    <button class="nbtn active" onclick="sp('all',this)"><span class="badge GET">GET</span><span class="npath">/students</span></button>
    <button class="nbtn" onclick="sp('one',this)"><span class="badge GET">GET</span><span class="npath">/students/:id</span></button>
    <button class="nbtn" onclick="sp('add',this)"><span class="badge POST">POST</span><span class="npath">/students</span></button>
    <button class="nbtn" onclick="sp('edit',this)"><span class="badge PATCH">PATCH</span><span class="npath">/students/:id</span></button>
    <button class="nbtn" onclick="sp('del',this)"><span class="badge DELETE">DELETE</span><span class="npath">/students/:id</span></button>
  </aside>
  <main>
    <!-- ALL -->
    <div id="panel-all" class="panel active">
      <div><div class="ph"><span class="badge GET" style="font-size:11px;padding:5px 12px">GET</span><span class="ptitle">/students</span></div><p class="pdesc">Fetch and manage all student records.</p></div>
      <div class="card">
        <div class="cflex"><span class="ctitle">All Students</span><button class="btn bo" onclick="loadAll()">↻ Refresh</button></div>
        <div class="tw"><table><thead><tr><th>#</th><th>ID</th><th>Name</th><th>Branch</th><th>Year</th><th>Actions</th></tr></thead><tbody id="tb"><tr><td colspan="6" class="empty">Loading…</td></tr></tbody></table></div>
      </div>
      <div class="rb"><div class="rh"><span class="sp sidle" id="p-all">IDLE</span><span id="l-all" style="color:var(--muted)">GET /students</span></div><pre id="r-all">// Click Refresh to load</pre></div>
    </div>
    <!-- GET ONE -->
    <div id="panel-one" class="panel">
      <div><div class="ph"><span class="badge GET" style="font-size:11px;padding:5px 12px">GET</span><span class="ptitle">/students/:id</span></div><p class="pdesc">Fetch a single student by their ID.</p></div>
      <div class="card">
        <div class="fg"><label>Student ID</label><input id="oneId" type="number" placeholder="Enter ID e.g. 1" min="1"/></div>
        <button class="btn bb" onclick="getOne()">Send Request →</button>
      </div>
      <div class="rb"><div class="rh"><span class="sp sidle" id="p-one">IDLE</span><span id="l-one" style="color:var(--muted)">GET /students/:id</span></div><pre id="r-one">// Response will appear here</pre></div>
    </div>
    <!-- ADD -->
    <div id="panel-add" class="panel">
      <div><div class="ph"><span class="badge POST" style="font-size:11px;padding:5px 12px">POST</span><span class="ptitle">/students</span></div><p class="pdesc">Add a new student to the records.</p></div>
      <div class="card">
        <div class="fg"><label>Full Name</label><input id="aN" placeholder="e.g. Rahul Nair"/></div>
        <div class="frow">
          <div class="fg"><label>Branch</label><select id="aB"><option value="">Select branch…</option><option>Computer Engineering</option><option>IT</option><option>Electronics</option><option>Mechanical</option><option>Civil</option></select></div>
          <div class="fg"><label>Year</label><select id="aY"><option value="">Select year…</option><option value="1">1st Year</option><option value="2">2nd Year</option><option value="3">3rd Year</option><option value="4">4th Year</option></select></div>
        </div>
        <button class="btn bg" onclick="addStudent()">+ Add Student</button>
      </div>
      <div class="rb"><div class="rh"><span class="sp sidle" id="p-add">IDLE</span><span id="l-add" style="color:var(--muted)">POST /students</span></div><pre id="r-add">// Response will appear here</pre></div>
    </div>
    <!-- EDIT -->
    <div id="panel-edit" class="panel">
      <div><div class="ph"><span class="badge PATCH" style="font-size:11px;padding:5px 12px">PATCH</span><span class="ptitle">/students/:id</span></div><p class="pdesc">Update fields of an existing student.</p></div>
      <div class="card">
        <div class="fg"><label>Student ID *</label><input id="eI" type="number" placeholder="ID of student to update" min="1"/></div>
        <div class="fg"><label>New Name <span style="font-size:10px;color:var(--muted)">(optional)</span></label><input id="eN" placeholder="Leave blank to keep current"/></div>
        <div class="frow">
          <div class="fg"><label>New Branch <span style="font-size:10px;color:var(--muted)">(opt)</span></label><select id="eB"><option value="">Keep current</option><option>Computer Engineering</option><option>IT</option><option>Electronics</option><option>Mechanical</option><option>Civil</option></select></div>
          <div class="fg"><label>New Year <span style="font-size:10px;color:var(--muted)">(opt)</span></label><select id="eY"><option value="">Keep current</option><option value="1">1st Year</option><option value="2">2nd Year</option><option value="3">3rd Year</option><option value="4">4th Year</option></select></div>
        </div>
        <button class="btn by" onclick="updateStudent()">Update Student</button>
      </div>
      <div class="rb"><div class="rh"><span class="sp sidle" id="p-edit">IDLE</span><span id="l-edit" style="color:var(--muted)">PATCH /students/:id</span></div><pre id="r-edit">// Response will appear here</pre></div>
    </div>
    <!-- DELETE -->
    <div id="panel-del" class="panel">
      <div><div class="ph"><span class="badge DELETE" style="font-size:11px;padding:5px 12px">DELETE</span><span class="ptitle">/students/:id</span></div><p class="pdesc">Permanently remove a student record.</p></div>
      <div class="card">
        <div class="fg"><label>Student ID</label><input id="dI" type="number" placeholder="Enter ID to delete" min="1"/></div>
        <button class="btn br" onclick="delStudent()">Delete Student</button>
      </div>
      <div class="rb"><div class="rh"><span class="sp sidle" id="p-del">IDLE</span><span id="l-del" style="color:var(--muted)">DELETE /students/:id</span></div><pre id="r-del">// Response will appear here</pre></div>
    </div>
  </main>
</div>
<div class="toast" id="toast"></div>
<script>
function sp(n,b){document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));document.querySelectorAll('.nbtn').forEach(x=>x.classList.remove('active'));document.getElementById('panel-'+n).classList.add('active');b.classList.add('active');if(n==='all')loadAll()}
function toast(m,t='ts'){const x=document.getElementById('toast');x.textContent=m;x.className='toast '+t+' show';setTimeout(()=>x.classList.remove('show'),2800)}
function sr(id,code,data){const p=document.getElementById('p-'+id),l=document.getElementById('l-'+id),r=document.getElementById('r-'+id),ok=code>=200&&code<300;p.textContent=code+(ok?' OK':' ERROR');p.className='sp '+(ok?'sok':'serr');l.textContent=new Date().toLocaleTimeString();r.textContent=JSON.stringify(data,null,2)}
async function stats(){try{const r=await fetch('/students'),d=await r.json();document.getElementById('tc').textContent=d.count;document.getElementById('bc').textContent=new Set(d.data.map(s=>s.branch)).size}catch(e){}}
function rt(data){const b=document.getElementById('tb');if(!data.length){b.innerHTML='<tr><td colspan="6" class="empty">No students found.</td></tr>';return}b.innerHTML=data.map((s,i)=>'<tr><td class="cid">'+(i+1)+'</td><td class="cid">'+s.id+'</td><td class="cname">'+s.name+'</td><td><span class="chip cb">'+s.branch+'</span></td><td><span class="chip cy">Year '+s.year+'</span></td><td><div class="acts"><button class="ab ae" onclick="pe('+s.id+')">Edit</button><button class="ab ad" onclick="qd('+s.id+')">Delete</button></div></td></tr>').join('')}
async function loadAll(){try{const r=await fetch('/students'),d=await r.json();sr('all',r.status,d);rt(d.data||[]);stats()}catch(e){sr('all',500,{error:e.message})}}
async function getOne(){const id=document.getElementById('oneId').value;if(!id)return toast('Enter a student ID','te');try{const r=await fetch('/students/'+id),d=await r.json();sr('one',r.status,d);d.success?toast('Student fetched!'):toast(d.message,'te')}catch(e){sr('one',500,{error:e.message})}}
async function addStudent(){const n=document.getElementById('aN').value.trim(),b=document.getElementById('aB').value,y=document.getElementById('aY').value;if(!n||!b||!y)return toast('All fields are required','te');try{const r=await fetch('/students',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,branch:b,year:parseInt(y)})}),d=await r.json();sr('add',r.status,d);if(d.success){toast('Student added!');document.getElementById('aN').value='';document.getElementById('aB').value='';document.getElementById('aY').value='';stats()}else toast(d.message,'te')}catch(e){sr('add',500,{error:e.message})}}
async function updateStudent(){const id=document.getElementById('eI').value,n=document.getElementById('eN').value.trim(),b=document.getElementById('eB').value,y=document.getElementById('eY').value;if(!id)return toast('Enter a student ID','te');const body={};if(n)body.name=n;if(b)body.branch=b;if(y)body.year=parseInt(y);if(!Object.keys(body).length)return toast('Provide at least one field','te');try{const r=await fetch('/students/'+id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),d=await r.json();sr('edit',r.status,d);d.success?toast('Student updated!'):toast(d.message,'te')}catch(e){sr('edit',500,{error:e.message})}}
async function delStudent(){const id=document.getElementById('dI').value;if(!id)return toast('Enter a student ID','te');try{const r=await fetch('/students/'+id,{method:'DELETE'}),d=await r.json();sr('del',r.status,d);if(d.success){toast('Student deleted.');stats()}else toast(d.message,'te')}catch(e){sr('del',500,{error:e.message})}}
function pe(id){document.getElementById('eI').value=id;document.querySelectorAll('.nbtn')[3].click()}
async function qd(id){if(!confirm('Delete student ID '+id+'?'))return;try{const r=await fetch('/students/'+id,{method:'DELETE'}),d=await r.json();if(d.success){toast('Deleted!');loadAll()}else toast(d.message,'te')}catch(e){toast('Error: '+e.message,'te')}}
loadAll();
</script>
</body>
</html>`;