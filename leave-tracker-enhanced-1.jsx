import { useState, useMemo, useRef, useCallback } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";

const PUBLIC_HOLIDAYS = {
  AU: [
    { date: "2025-01-01", name: "New Year's Day" },
    { date: "2025-01-27", name: "Australia Day" },
    { date: "2025-04-18", name: "Good Friday" },
    { date: "2025-04-21", name: "Easter Monday" },
    { date: "2025-04-25", name: "ANZAC Day" },
    { date: "2025-06-09", name: "King's Birthday" },
    { date: "2025-12-25", name: "Christmas Day" },
    { date: "2025-12-26", name: "Boxing Day" },
    { date: "2026-01-01", name: "New Year's Day" },
    { date: "2026-01-26", name: "Australia Day" },
    { date: "2026-04-03", name: "Good Friday" },
    { date: "2026-04-06", name: "Easter Monday" },
    { date: "2026-04-25", name: "ANZAC Day" },
    { date: "2026-06-08", name: "King's Birthday" },
    { date: "2026-12-25", name: "Christmas Day" },
    { date: "2026-12-28", name: "Boxing Day (observed)" },
  ],
  IN: [
    { date: "2025-01-26", name: "Republic Day" },
    { date: "2025-03-14", name: "Holi" },
    { date: "2025-04-14", name: "Dr. Ambedkar Jayanti" },
    { date: "2025-04-18", name: "Good Friday" },
    { date: "2025-08-15", name: "Independence Day" },
    { date: "2025-10-02", name: "Gandhi Jayanti" },
    { date: "2025-10-20", name: "Dussehra" },
    { date: "2025-11-05", name: "Diwali" },
    { date: "2025-12-25", name: "Christmas Day" },
    { date: "2026-01-26", name: "Republic Day" },
    { date: "2026-03-03", name: "Holi" },
    { date: "2026-04-03", name: "Good Friday" },
    { date: "2026-04-14", name: "Dr. Ambedkar Jayanti" },
    { date: "2026-08-15", name: "Independence Day" },
    { date: "2026-10-02", name: "Gandhi Jayanti" },
    { date: "2026-11-24", name: "Diwali" },
    { date: "2026-12-25", name: "Christmas Day" },
  ],
};

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const COUNTRIES = ["AU","IN","Both"];

const EMPLOYEE_SEED = [
  { id: 1, name: "Alice Chen", team: "Engineering", country: "AU", manager: "Emma Wilson", managerEmail: "emma.wilson@company.com", approver: "David Cole", approverEmail: "david.cole@company.com", email: "alice.chen@company.com", annualBalance: 20, sickBalance: 10, status: "Active" },
  { id: 2, name: "Ravi Kumar", team: "Design", country: "IN", manager: "Neha Rao", managerEmail: "neha.rao@company.com", approver: "Arjun Shah", approverEmail: "arjun.shah@company.com", email: "ravi.kumar@company.com", annualBalance: 18, sickBalance: 10, status: "Active" },
  { id: 3, name: "Sarah Mills", team: "Engineering", country: "AU", manager: "Emma Wilson", managerEmail: "emma.wilson@company.com", approver: "David Cole", approverEmail: "david.cole@company.com", email: "sarah.mills@company.com", annualBalance: 15, sickBalance: 9, status: "Active" },
  { id: 4, name: "Priya Nair", team: "QA", country: "IN", manager: "Karthik Menon", managerEmail: "karthik.menon@company.com", approver: "Arjun Shah", approverEmail: "arjun.shah@company.com", email: "priya.nair@company.com", annualBalance: 17, sickBalance: 8, status: "Active" },
  { id: 5, name: "Tom Zhang", team: "Engineering", country: "AU", manager: "Emma Wilson", managerEmail: "emma.wilson@company.com", approver: "David Cole", approverEmail: "david.cole@company.com", email: "tom.zhang@company.com", annualBalance: 22, sickBalance: 10, status: "Active" },
  { id: 6, name: "Anita Desai", team: "PM", country: "IN", manager: "Sonia Mehta", managerEmail: "sonia.mehta@company.com", approver: "Arjun Shah", approverEmail: "arjun.shah@company.com", email: "anita.desai@company.com", annualBalance: 20, sickBalance: 10, status: "Active" },
  { id: 7, name: "James Lee", team: "Engineering", country: "AU", manager: "Emma Wilson", managerEmail: "emma.wilson@company.com", approver: "David Cole", approverEmail: "david.cole@company.com", email: "james.lee@company.com", annualBalance: 12, sickBalance: 7, status: "Active" },
  { id: 8, name: "Meera Patel", team: "Design", country: "IN", manager: "Neha Rao", managerEmail: "neha.rao@company.com", approver: "Arjun Shah", approverEmail: "arjun.shah@company.com", email: "meera.patel@company.com", annualBalance: 19, sickBalance: 10, status: "Active" },
  { id: 9, name: "Liam Brown", team: "QA", country: "AU", manager: "Oliver Grant", managerEmail: "oliver.grant@company.com", approver: "David Cole", approverEmail: "david.cole@company.com", email: "liam.brown@company.com", annualBalance: 16, sickBalance: 9, status: "Active" },
  { id: 10, name: "Vikram Singh", team: "PM", country: "IN", manager: "Sonia Mehta", managerEmail: "sonia.mehta@company.com", approver: "Arjun Shah", approverEmail: "arjun.shah@company.com", email: "vikram.singh@company.com", annualBalance: 14, sickBalance: 10, status: "Active" },
];

const SEED = [
  { id:1, employee:"Alice Chen",   team:"Engineering", country:"AU", type:"planned",   status:"approved", startDate:"2026-03-10", endDate:"2026-03-14", days:5, reason:"Family vacation", manager:"Emma Wilson", managerEmail:"emma.wilson@company.com", approver:"David Cole", approverEmail:"david.cole@company.com", emailSent:true, approvalDate:"2026-02-20" },
  { id:2, employee:"Ravi Kumar",   team:"Design",      country:"IN", type:"planned",   status:"approved", startDate:"2026-02-20", endDate:"2026-02-21", days:2, reason:"Personal", manager:"Neha Rao", managerEmail:"neha.rao@company.com", approver:"Arjun Shah", approverEmail:"arjun.shah@company.com", emailSent:true, approvalDate:"2026-02-11" },
  { id:3, employee:"Sarah Mills",  team:"Engineering", country:"AU", type:"unplanned", status:"approved", startDate:"2026-04-01", endDate:"2026-04-01", days:1, reason:"Sick", manager:"Emma Wilson", managerEmail:"emma.wilson@company.com", approver:"David Cole", approverEmail:"david.cole@company.com", emailSent:true, approvalDate:"2026-04-01" },
  { id:4, employee:"Priya Nair",   team:"QA",          country:"IN", type:"unplanned", status:"approved", startDate:"2026-03-18", endDate:"2026-03-19", days:2, reason:"Medical", manager:"Karthik Menon", managerEmail:"karthik.menon@company.com", approver:"Arjun Shah", approverEmail:"arjun.shah@company.com", emailSent:true, approvalDate:"2026-03-18" },
  { id:5, employee:"Tom Zhang",    team:"Engineering", country:"AU", type:"planned",   status:"pending",  startDate:"2026-05-05", endDate:"2026-05-09", days:5, reason:"Holiday", manager:"Emma Wilson", managerEmail:"emma.wilson@company.com", approver:"David Cole", approverEmail:"david.cole@company.com", emailSent:false, approvalDate:"" },
  { id:6, employee:"Anita Desai",  team:"PM",          country:"IN", type:"planned",   status:"approved", startDate:"2026-01-15", endDate:"2026-01-17", days:3, reason:"Wedding", manager:"Sonia Mehta", managerEmail:"sonia.mehta@company.com", approver:"Arjun Shah", approverEmail:"arjun.shah@company.com", emailSent:true, approvalDate:"2026-01-02" },
  { id:7, employee:"James Lee",    team:"Engineering", country:"AU", type:"unplanned", status:"approved", startDate:"2026-01-22", endDate:"2026-01-22", days:1, reason:"Emergency", manager:"Emma Wilson", managerEmail:"emma.wilson@company.com", approver:"David Cole", approverEmail:"david.cole@company.com", emailSent:true, approvalDate:"2026-01-22" },
  { id:8, employee:"Meera Patel",  team:"Design",      country:"IN", type:"planned",   status:"approved", startDate:"2026-02-10", endDate:"2026-02-14", days:5, reason:"Travel", manager:"Neha Rao", managerEmail:"neha.rao@company.com", approver:"Arjun Shah", approverEmail:"arjun.shah@company.com", emailSent:true, approvalDate:"2026-01-28" },
  { id:9, employee:"Liam Brown",   team:"QA",          country:"AU", type:"unplanned", status:"rejected", startDate:"2026-04-15", endDate:"2026-04-15", days:1, reason:"Sick", manager:"Oliver Grant", managerEmail:"oliver.grant@company.com", approver:"David Cole", approverEmail:"david.cole@company.com", emailSent:true, approvalDate:"2026-04-15" },
  { id:10,employee:"Vikram Singh", team:"PM",          country:"IN", type:"planned",   status:"pending",  startDate:"2026-06-01", endDate:"2026-06-05", days:5, reason:"Festival", manager:"Sonia Mehta", managerEmail:"sonia.mehta@company.com", approver:"Arjun Shah", approverEmail:"arjun.shah@company.com", emailSent:false, approvalDate:"" },
];

const parseCSV = (text) => {
  const [headerLine, ...rows] = text.trim().split("\n");
  const headers = headerLine.split(",").map(h => h.trim().toLowerCase().replace(/\s+/g, ""));
  return rows.map((row, i) => {
    const vals = row.split(",").map(v => v.trim().replace(/^"|"$/g, ""));
    const obj = { id: Date.now() + i };
    headers.forEach((h, idx) => { obj[h] = vals[idx] ?? ""; });
    if (!obj.days && obj.startdate && obj.enddate) {
      const d1 = new Date(obj.startdate), d2 = new Date(obj.enddate);
      obj.days = Math.max(1, Math.round((d2 - d1) / 86400000) + 1);
    }
    return {
      id: obj.id,
      employee: obj.employee || obj.name || "",
      team: obj.team || "Engineering",
      country: obj.country || "AU",
      type: obj.type || "planned",
      status: obj.status || "pending",
      startDate: obj.startdate || obj.startDate || "",
      endDate: obj.enddate || obj.endDate || "",
      days: Number(obj.days) || 1,
      reason: obj.reason || "",
      manager: obj.manager || "",
      managerEmail: obj.manageremail || obj.managerEmail || "",
      approver: obj.approver || "",
      approverEmail: obj.approveremail || obj.approverEmail || "",
      emailSent: String(obj.emailsent || obj.emailSent || "false") === "true",
      approvalDate: obj.approvaldate || obj.approvalDate || "",
    };
  });
};

const toCSV = (records) => {
  const headers = ["id","employee","team","country","type","status","startDate","endDate","days","reason","manager","managerEmail","approver","approverEmail","emailSent","approvalDate"];
  const lines = [headers.join(","), ...records.map(r => headers.map(h => `"${r[h] ?? ""}"`).join(","))];
  return lines.join("\n");
};

const leaveTypeLabel = (type) => type === "planned" ? "Planned Leave" : "Unplanned Leave";

export default function LeaveTrackerEnhanced() {
  const [employees, setEmployees] = useState(EMPLOYEE_SEED);
  const [leaves, setLeaves] = useState(SEED);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [filterCountry, setFilterCountry] = useState("Both");
  const [filterTeam, setFilterTeam] = useState("All");
  const [filterMonth, setFilterMonth] = useState("All");
  const [filterYear, setFilterYear] = useState("2026");
  const [searchTerm, setSearchTerm] = useState("");
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [editEmployee, setEditEmployee] = useState(null);
  const [notification, setNotification] = useState(null);
  const [selectedEmailType, setSelectedEmailType] = useState("approval");
  const [selectedLeaveId, setSelectedLeaveId] = useState(SEED[4]?.id || SEED[0]?.id);
  const [selectedManager, setSelectedManager] = useState("All");
  const fileRef = useRef();

  const [form, setForm] = useState({
    employee:"", team:"Engineering", country:"AU", type:"planned",
    status:"pending", startDate:"", endDate:"", days:1, reason:"",
    manager:"", managerEmail:"", approver:"", approverEmail:"", emailSent:false, approvalDate:""
  });

  const [employeeForm, setEmployeeForm] = useState({
    name:"", email:"", team:"Engineering", country:"AU", manager:"", managerEmail:"", approver:"", approverEmail:"", annualBalance:20, sickBalance:10, status:"Active"
  });

  const teams = useMemo(() => ["All", ...new Set([...employees.map(e => e.team), ...leaves.map(l => l.team)])], [employees, leaves]);
  const managers = useMemo(() => ["All", ...new Set(employees.map(e => e.manager).filter(Boolean))], [employees]);

  const filtered = useMemo(() => leaves.filter(l => {
    const yr = l.startDate?.slice(0,4);
    const mo = l.startDate ? parseInt(l.startDate.slice(5,7)) - 1 : -1;
    const matchesSearch = !searchTerm || [l.employee, l.reason, l.manager, l.approver].join(" ").toLowerCase().includes(searchTerm.toLowerCase());
    if (filterYear !== "All" && yr !== filterYear) return false;
    if (filterMonth !== "All" && mo !== parseInt(filterMonth)) return false;
    if (filterCountry !== "Both" && l.country !== filterCountry) return false;
    if (filterTeam !== "All" && l.team !== filterTeam) return false;
    return matchesSearch;
  }), [leaves, filterYear, filterMonth, filterCountry, filterTeam, searchTerm]);

  const filteredEmployees = useMemo(() => employees.filter(e => {
    const matchesSearch = !searchTerm || [e.name, e.email, e.manager, e.approver].join(" ").toLowerCase().includes(searchTerm.toLowerCase());
    if (filterCountry !== "Both" && e.country !== filterCountry) return false;
    if (filterTeam !== "All" && e.team !== filterTeam) return false;
    return matchesSearch;
  }), [employees, filterCountry, filterTeam, searchTerm]);

  const leaveCountsByEmployee = useMemo(() => leaves.reduce((acc, leave) => {
    if (!acc[leave.employee]) acc[leave.employee] = { approvedDays: 0, pendingDays: 0 };
    if (leave.status === "approved") acc[leave.employee].approvedDays += leave.days;
    if (leave.status === "pending") acc[leave.employee].pendingDays += leave.days;
    return acc;
  }, {}), [leaves]);

  const monthlyData = useMemo(() => MONTHS.map((m, mi) => {
    const mLeaves = leaves.filter(l => {
      const yr = l.startDate?.slice(0,4);
      const mo = parseInt(l.startDate?.slice(5,7)) - 1;
      const cOk = filterCountry === "Both" || l.country === filterCountry;
      return yr === filterYear && mo === mi && cOk;
    });
    return {
      month: m,
      planned: mLeaves.filter(l => l.type === "planned").reduce((s, l) => s + l.days, 0),
      unplanned: mLeaves.filter(l => l.type === "unplanned").reduce((s, l) => s + l.days, 0),
      headcount: new Set(mLeaves.map(l => l.employee)).size,
    };
  }), [leaves, filterYear, filterCountry]);

  const teamData = useMemo(() => {
    const map = {};
    filtered.forEach(l => {
      if (!map[l.team]) map[l.team] = { team: l.team, planned: 0, unplanned: 0, pending: 0 };
      map[l.team][l.type] += l.days;
      if (l.status === "pending") map[l.team].pending += l.days;
    });
    return Object.values(map);
  }, [filtered]);

  const stats = useMemo(() => ({
    total: filtered.length,
    planned: filtered.filter(l => l.type === "planned").length,
    unplanned: filtered.filter(l => l.type === "unplanned").length,
    pending: filtered.filter(l => l.status === "pending").length,
    totalDays: filtered.reduce((s, l) => s + l.days, 0),
    auDays: filtered.filter(l => l.country === "AU").reduce((s, l) => s + l.days, 0),
    inDays: filtered.filter(l => l.country === "IN").reduce((s, l) => s + l.days, 0),
    emailPending: filtered.filter(l => l.status !== "pending" && !l.emailSent).length,
    employees: filteredEmployees.length,
  }), [filtered, filteredEmployees]);

  const approvalQueue = useMemo(() => filtered.filter(l => l.status === "pending"), [filtered]);
  const upcomingHolidays = useMemo(() => {
    const today = new Date().toISOString().slice(0,10);
    const all = [
      ...PUBLIC_HOLIDAYS.AU.map(h => ({ ...h, country: "AU" })),
      ...PUBLIC_HOLIDAYS.IN.map(h => ({ ...h, country: "IN" })),
    ];
    return all.filter(h => h.date >= today && (filterCountry === "Both" || h.country === filterCountry))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 8);
  }, [filterCountry]);

  const managerSummary = useMemo(() => {
    const rows = {};
    filtered.forEach(l => {
      const key = l.manager || "Unassigned";
      if (!rows[key]) rows[key] = { manager: key, managerEmail: l.managerEmail || "", approved: 0, pending: 0, rejected: 0, teamMembers: new Set(), days: 0 };
      rows[key][l.status] += 1;
      rows[key].days += l.days;
      rows[key].teamMembers.add(l.employee);
    });
    return Object.values(rows).map(r => ({ ...r, teamMembers: r.teamMembers.size }));
  }, [filtered]);

  const selectedLeave = useMemo(() => leaves.find(l => l.id === selectedLeaveId) || leaves[0], [leaves, selectedLeaveId]);

  const emailDraft = useMemo(() => {
    if (!selectedLeave) return { subject: "", body: "" };
    const range = `${selectedLeave.startDate}${selectedLeave.endDate ? ` to ${selectedLeave.endDate}` : ""}`;
    if (selectedEmailType === "approval") {
      return {
        subject: `Leave approved: ${selectedLeave.employee} | ${range}`,
        body: `Hi ${selectedLeave.employee},\n\nYour ${leaveTypeLabel(selectedLeave.type).toLowerCase()} request for ${range} has been approved.\n\nReason: ${selectedLeave.reason || "Not specified"}\nApprover: ${selectedLeave.approver || "Manager"}\nManager: ${selectedLeave.manager || "Not assigned"}\n\nPlease ensure handover of any priority work before your leave start date.\n\nRegards,\nLeave Management System`
      };
    }
    if (selectedEmailType === "rejection") {
      return {
        subject: `Leave update: ${selectedLeave.employee} | ${range}`,
        body: `Hi ${selectedLeave.employee},\n\nYour leave request for ${range} has not been approved at this stage.\n\nReason submitted: ${selectedLeave.reason || "Not specified"}\nPlease contact ${selectedLeave.manager || "your manager"} if you need to discuss alternative dates or additional context.\n\nRegards,\nLeave Management System`
      };
    }
    return {
      subject: `Weekly leave summary for ${selectedLeave.manager || "Manager"}`,
      body: `Hi ${selectedLeave.manager || "Manager"},\n\nHere is the current leave summary for your team.\n\nPending approvals: ${managerSummary.find(m => m.manager === selectedLeave.manager)?.pending || 0}\nApproved requests: ${managerSummary.find(m => m.manager === selectedLeave.manager)?.approved || 0}\nRejected requests: ${managerSummary.find(m => m.manager === selectedLeave.manager)?.rejected || 0}\nTotal leave days: ${managerSummary.find(m => m.manager === selectedLeave.manager)?.days || 0}\n\nPlease review the pending queue and ensure team coverage for upcoming planned leave.\n\nRegards,\nLeave Management System`
    };
  }, [selectedEmailType, selectedLeave, managerSummary]);

  const pieData = [
    { name: "Planned", value: stats.planned },
    { name: "Unplanned", value: stats.unplanned },
  ];

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const prefillFromEmployee = (name) => {
    const employee = employees.find(e => e.name === name);
    if (!employee) return;
    setForm(prev => ({
      ...prev,
      employee: employee.name,
      team: employee.team,
      country: employee.country,
      manager: employee.manager,
      managerEmail: employee.managerEmail,
      approver: employee.approver,
      approverEmail: employee.approverEmail,
    }));
  };

  const openAdd = () => {
    setEditRecord(null);
    setForm({ employee:"", team:"Engineering", country:"AU", type:"planned", status:"pending", startDate:"", endDate:"", days:1, reason:"", manager:"", managerEmail:"", approver:"", approverEmail:"", emailSent:false, approvalDate:"" });
    setShowLeaveModal(true);
  };

  const openEdit = (rec) => {
    setEditRecord(rec);
    setForm({ ...rec });
    setShowLeaveModal(true);
  };

  const openAddEmployee = () => {
    setEditEmployee(null);
    setEmployeeForm({ name:"", email:"", team:"Engineering", country:"AU", manager:"", managerEmail:"", approver:"", approverEmail:"", annualBalance:20, sickBalance:10, status:"Active" });
    setShowEmployeeModal(true);
  };

  const openEditEmployee = (employee) => {
    setEditEmployee(employee);
    setEmployeeForm({ ...employee });
    setShowEmployeeModal(true);
  };

  const saveEmployee = () => {
    if (!employeeForm.name || !employeeForm.email) return notify("Employee name and email are required", "error");
    if (editEmployee) {
      setEmployees(prev => prev.map(e => e.id === editEmployee.id ? { ...employeeForm, id: e.id } : e));
      setLeaves(prev => prev.map(l => l.employee === editEmployee.name ? {
        ...l,
        employee: employeeForm.name,
        team: employeeForm.team,
        country: employeeForm.country,
        manager: employeeForm.manager,
        managerEmail: employeeForm.managerEmail,
        approver: employeeForm.approver,
        approverEmail: employeeForm.approverEmail,
      } : l));
      notify("Employee updated");
    } else {
      setEmployees(prev => [...prev, { ...employeeForm, id: Date.now() }]);
      notify("Employee added");
    }
    setShowEmployeeModal(false);
  };

  const saveRecord = () => {
    if (!form.employee || !form.startDate) return notify("Fill required fields", "error");
    const days = form.endDate ? Math.max(1, Math.round((new Date(form.endDate) - new Date(form.startDate)) / 86400000) + 1) : 1;
    const employee = employees.find(e => e.name === form.employee);
    const payload = {
      ...form,
      team: form.team || employee?.team || "Engineering",
      country: form.country || employee?.country || "AU",
      manager: form.manager || employee?.manager || "",
      managerEmail: form.managerEmail || employee?.managerEmail || "",
      approver: form.approver || employee?.approver || "",
      approverEmail: form.approverEmail || employee?.approverEmail || "",
      days,
      emailSent: false,
      approvalDate: form.status === "approved" || form.status === "rejected" ? new Date().toISOString().slice(0, 10) : "",
    };
    if (editRecord) {
      setLeaves(prev => prev.map(l => l.id === editRecord.id ? { ...payload, id: l.id } : l));
      notify("Record updated");
    } else {
      setLeaves(prev => [...prev, { ...payload, id: Date.now() }]);
      notify("Leave added");
    }
    setShowLeaveModal(false);
  };

  const deleteRecord = (id) => {
    setLeaves(prev => prev.filter(l => l.id !== id));
    notify("Record deleted");
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
    notify("Employee removed");
  };

  const changeLeaveStatus = (id, status) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status, approvalDate: new Date().toISOString().slice(0, 10), emailSent: false } : l));
    notify(`Request ${status}`);
  };

  const markEmailSent = (id) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, emailSent: true } : l));
    notify("Email marked as sent");
  };

  const exportCSV = () => {
    const blob = new Blob([toCSV(filtered)], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "leaves_export.csv";
    a.click();
    notify("Exported!");
  };

  const importCSV = useCallback((e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = parseCSV(ev.target.result);
        setLeaves(prev => {
          const maxId = Math.max(0, ...prev.map(l => l.id));
          return [...prev, ...imported.map((r, i) => ({ ...r, id: maxId + i + 1 }))];
        });
        notify(`Imported ${imported.length} records`);
      } catch {
        notify("Invalid CSV format", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }, []);

  return (
    <div style={{ fontFamily:"'DM Sans', 'Segoe UI', sans-serif", background:"#0f1117", minHeight:"100vh", color:"#e2e8f0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { width:6px; height:6px; }
        ::-webkit-scrollbar-track { background:#1a1d26; }
        ::-webkit-scrollbar-thumb { background:#334155; border-radius:3px; }
        .tab-btn { background:none; border:none; cursor:pointer; padding:10px 18px; font-family:'DM Sans',sans-serif; font-size:14px; font-weight:500; color:#64748b; border-radius:8px; transition:all .2s; white-space:nowrap; }
        .tab-btn.active { background:#1e293b; color:#e2e8f0; }
        .tab-btn:hover:not(.active) { color:#94a3b8; }
        .btn { display:inline-flex; align-items:center; gap:6px; padding:8px 16px; border-radius:8px; border:none; cursor:pointer; font-family:'DM Sans',sans-serif; font-size:13px; font-weight:600; transition:all .2s; }
        .btn-primary { background:#3b82f6; color:#fff; }
        .btn-primary:hover { background:#2563eb; }
        .btn-success { background:#10b981; color:#fff; }
        .btn-success:hover { background:#059669; }
        .btn-warning { background:#f59e0b; color:#111827; }
        .btn-warning:hover { background:#d97706; }
        .btn-outline { background:transparent; color:#94a3b8; border:1px solid #334155; }
        .btn-outline:hover { border-color:#64748b; color:#e2e8f0; }
        .btn-danger { background:#ef4444; color:#fff; }
        .btn-danger:hover { background:#dc2626; }
        .card { background:#1a1d26; border:1px solid #1e293b; border-radius:16px; padding:20px; }
        .input { background:#0f1117; border:1px solid #334155; border-radius:8px; padding:8px 12px; color:#e2e8f0; font-family:'DM Sans',sans-serif; font-size:13px; outline:none; width:100%; transition:border-color .2s; }
        .input:focus { border-color:#3b82f6; }
        .select { appearance:none; background:#0f1117 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'/%3E%3C/svg%3E") no-repeat right 10px center; padding-right:28px; }
        .badge { display:inline-block; padding:3px 8px; border-radius:5px; font-size:11px; font-weight:600; }
        .badge-planned { background:#064e3b; color:#6ee7b7; }
        .badge-unplanned { background:#450a0a; color:#fca5a5; }
        .badge-approved { background:#1e3a5f; color:#93c5fd; }
        .badge-pending { background:#3f2a00; color:#fcd34d; }
        .badge-rejected { background:#3f1515; color:#f87171; }
        .badge-AU { background:#172554; color:#60a5fa; }
        .badge-IN { background:#1c1917; color:#f97316; }
        .badge-Active { background:#052e16; color:#86efac; }
        .badge-Inactive { background:#3f1515; color:#fca5a5; }
        table { width:100%; border-collapse:collapse; font-size:13px; }
        thead th { padding:10px 12px; text-align:left; font-weight:600; color:#64748b; font-size:11px; text-transform:uppercase; letter-spacing:.5px; border-bottom:1px solid #1e293b; white-space:nowrap; }
        tbody td { padding:10px 12px; border-bottom:1px solid #1a1d26; vertical-align:middle; }
        tbody tr:hover td { background:#1e293b40; }
        .modal-overlay { position:fixed; inset:0; background:#00000080; z-index:100; display:flex; align-items:center; justify-content:center; padding:20px; }
        .modal { background:#1a1d26; border:1px solid #334155; border-radius:20px; padding:28px; width:100%; max-width:620px; max-height:90vh; overflow-y:auto; }
        .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .form-grid .full { grid-column:1/-1; }
        label { display:block; font-size:11px; font-weight:600; color:#64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:.4px; }
        .stat-card { background:linear-gradient(135deg,#1a1d26,#1e2130); border:1px solid #1e293b; border-radius:16px; padding:18px 22px; position:relative; overflow:hidden; }
        .notification { position:fixed; top:20px; right:20px; z-index:999; padding:12px 20px; border-radius:10px; font-size:13px; font-weight:600; animation:slideIn .3s ease; }
        @keyframes slideIn { from{transform:translateX(100px);opacity:0} to{transform:translateX(0);opacity:1} }
        .holiday-chip { display:flex; align-items:center; gap:8px; padding:8px 12px; background:#0f1117; border-radius:8px; border:1px solid #1e293b; margin-bottom:6px; }
        .section-grid { display:grid; grid-template-columns:1.4fr 1fr; gap:20px; }
        .info-tile { background:#111827; border:1px solid #243244; border-radius:14px; padding:14px; }
        .code-block { white-space:pre-wrap; background:#0b1220; border:1px solid #1e293b; border-radius:12px; padding:16px; font-family:ui-monospace, SFMono-Regular, Menlo, monospace; font-size:12px; line-height:1.6; color:#cbd5e1; }
        @media (max-width: 980px) {
          .section-grid { grid-template-columns:1fr; }
        }
      `}</style>

      {notification && (
        <div className="notification" style={{ background: notification.type === "error" ? "#450a0a" : "#022c22", border: `1px solid ${notification.type === "error" ? "#ef4444" : "#10b981"}`, color: notification.type === "error" ? "#f87171" : "#6ee7b7" }}>
          {notification.type === "error" ? "⚠ " : "✓ "}{notification.msg}
        </div>
      )}

      <div style={{ borderBottom:"1px solid #1e293b", padding:"0 24px" }}>
        <div style={{ maxWidth:1380, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:60 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#3b82f6,#6366f1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>📅</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:"#f1f5f9", letterSpacing:"-0.5px" }}>LeaveTrack Pro</span>
            <span style={{ fontSize:10, background:"#1e293b", padding:"2px 6px", borderRadius:4, color:"#64748b", fontWeight:600 }}>AU · IN</span>
          </div>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"flex-end" }}>
            <input type="file" accept=".csv" ref={fileRef} onChange={importCSV} style={{ display:"none" }} />
            <button className="btn btn-outline" onClick={() => fileRef.current.click()}>⬆ Import CSV</button>
            <button className="btn btn-outline" onClick={exportCSV}>⬇ Export CSV</button>
            <button className="btn btn-primary" onClick={openAddEmployee}>+ Add Employee</button>
            <button className="btn btn-success" onClick={openAdd}>+ Add Leave</button>
          </div>
        </div>
      </div>

      <div style={{ borderBottom:"1px solid #1e293b", padding:"0 24px", background:"#12141c" }}>
        <div style={{ maxWidth:1380, margin:"0 auto", display:"flex", alignItems:"center", gap:12, minHeight:52, overflowX:"auto", padding:"8px 0" }}>
          <span style={{ fontSize:11, color:"#475569", fontWeight:600, whiteSpace:"nowrap" }}>FILTERS:</span>
          <select className="input select" value={filterYear} onChange={e => setFilterYear(e.target.value)} style={{ width:90 }}>
            <option>2025</option><option>2026</option><option value="All">All</option>
          </select>
          <select className="input select" value={filterMonth} onChange={e => setFilterMonth(e.target.value)} style={{ width:110 }}>
            <option value="All">All Months</option>
            {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
          </select>
          <select className="input select" value={filterCountry} onChange={e => setFilterCountry(e.target.value)} style={{ width:100 }}>
            {COUNTRIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="input select" value={filterTeam} onChange={e => setFilterTeam(e.target.value)} style={{ width:140 }}>
            {teams.map(t => <option key={t}>{t}</option>)}
          </select>
          <input className="input" placeholder="Search employee / manager / reason" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ minWidth:240, maxWidth:320 }} />
          <span style={{ marginLeft:"auto", fontSize:12, color:"#475569", whiteSpace:"nowrap" }}>{filtered.length} leave records · {filteredEmployees.length} employees</span>
        </div>
      </div>

      <div style={{ borderBottom:"1px solid #1e293b", padding:"0 24px" }}>
        <div style={{ maxWidth:1380, margin:"0 auto", display:"flex", gap:4, overflowX:"auto" }}>
          {[
            ["dashboard","📊 Dashboard"],
            ["records","📋 Leave Records"],
            ["employees","👥 Employee Management"],
            ["approvals","✅ Approval Workflow"],
            ["emails","✉ Email Center"],
            ["summary","🧾 Manager Summary"],
            ["holidays","🗓 Public Holidays"],
          ].map(([id, label]) => (
            <button key={id} className={`tab-btn${activeTab === id ? " active" : ""}`} onClick={() => setActiveTab(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1380, margin:"0 auto", padding:"24px" }}>
        {activeTab === "dashboard" && (
          <>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:14, marginBottom:24 }}>
              {[
                { label:"Total Requests", value:stats.total, color:"#3b82f6", icon:"📩" },
                { label:"Planned Leaves", value:stats.planned, color:"#10b981", icon:"✈" },
                { label:"Unplanned Leaves", value:stats.unplanned, color:"#ef4444", icon:"🤒" },
                { label:"Pending Approval", value:stats.pending, color:"#f59e0b", icon:"⏳" },
                { label:"Employees", value:stats.employees, color:"#8b5cf6", icon:"👥" },
                { label:"Email Pending", value:stats.emailPending, color:"#ec4899", icon:"✉" },
                { label:"Total Days (AU)", value:stats.auDays, color:"#60a5fa", icon:"🇦🇺" },
                { label:"Total Days (IN)", value:stats.inDays, color:"#f97316", icon:"🇮🇳" },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div style={{ fontSize:22, marginBottom:6 }}>{s.icon}</div>
                  <div style={{ fontSize:28, fontWeight:800, fontFamily:"'Syne',sans-serif", color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:12, color:"#64748b", marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div className="section-grid" style={{ marginBottom:20 }}>
              <div className="card">
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:16, color:"#f1f5f9" }}>Monthly Leave Days — {filterYear}</div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={monthlyData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" tick={{ fill:"#64748b", fontSize:12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:"#64748b", fontSize:12 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background:"#1a1d26", border:"1px solid #334155", borderRadius:10, fontSize:12 }} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize:12 }} />
                    <Bar dataKey="planned" name="Planned Days" fill="#10b981" radius={[4,4,0,0]} />
                    <Bar dataKey="unplanned" name="Unplanned Days" fill="#ef4444" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="card">
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:14, color:"#f1f5f9" }}>Upcoming Public Holidays</div>
                {upcomingHolidays.map(h => (
                  <div key={`${h.country}-${h.date}`} className="holiday-chip">
                    <div style={{ background:h.country === "AU" ? "#172554" : "#1c1917", borderRadius:6, padding:"4px 8px", minWidth:64, textAlign:"center" }}>
                      <div style={{ fontSize:10, color:"#64748b", fontWeight:600 }}>{h.country}</div>
                      <div style={{ fontSize:12, color:"#e2e8f0", fontWeight:700 }}>{h.date}</div>
                    </div>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600, color:"#e2e8f0" }}>{h.name}</div>
                      <div style={{ fontSize:11, color:"#475569" }}>{h.country === "AU" ? "Australia" : "India"}</div>
                    </div>
                  </div>
                ))}
                <div className="info-tile" style={{ marginTop:12 }}>
                  <div style={{ fontSize:12, color:"#94a3b8", marginBottom:6 }}>Workflow highlights</div>
                  <div style={{ fontSize:13, color:"#e2e8f0", lineHeight:1.7 }}>
                    • Manager and approver fields auto-fill from employee master data.<br />
                    • Pending requests can be approved/rejected from workflow tab.<br />
                    • Email center generates approval, rejection, and summary messages.<br />
                    • Manager summary provides team leave totals and pending actions.
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
              <div className="card">
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:14, color:"#f1f5f9" }}>Employees on Leave / Month</div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="month" tick={{ fill:"#64748b", fontSize:11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill:"#64748b", fontSize:11 }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip contentStyle={{ background:"#1a1d26", border:"1px solid #334155", borderRadius:10, fontSize:12 }} />
                    <Line type="monotone" dataKey="headcount" name="Headcount" stroke="#6366f1" strokeWidth={2.5} dot={{ fill:"#6366f1", r:4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="card" style={{ display:"flex", flexDirection:"column" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:14, color:"#f1f5f9" }}>Leave Type Split</div>
                <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                        <Cell fill="#10b981" />
                        <Cell fill="#ef4444" />
                      </Pie>
                      <Tooltip contentStyle={{ background:"#1a1d26", border:"1px solid #334155", borderRadius:10, fontSize:12 }} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize:12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="card">
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, marginBottom:14, color:"#f1f5f9" }}>Leave Days by Team</div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={teamData} layout="vertical" barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" tick={{ fill:"#64748b", fontSize:12 }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="team" tick={{ fill:"#94a3b8", fontSize:12 }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip contentStyle={{ background:"#1a1d26", border:"1px solid #334155", borderRadius:10, fontSize:12 }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize:12 }} />
                  <Bar dataKey="planned" name="Planned" fill="#6366f1" radius={[0,4,4,0]} />
                  <Bar dataKey="unplanned" name="Unplanned" fill="#f59e0b" radius={[0,4,4,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === "records" && (
          <div className="card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ padding:"18px 20px", borderBottom:"1px solid #1e293b", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, color:"#f1f5f9" }}>Leave Records</span>
              <button className="btn btn-primary" onClick={openAdd}>+ Add Leave</button>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>Employee</th><th>Team</th><th>Country</th><th>Type</th><th>Status</th><th>Manager</th><th>Approver</th><th>Start</th><th>End</th><th>Days</th><th>Email</th><th>Reason</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 && <tr><td colSpan={13} style={{ textAlign:"center", padding:40, color:"#475569" }}>No records found</td></tr>}
                  {filtered.map(l => (
                    <tr key={l.id}>
                      <td style={{ fontWeight:600, color:"#f1f5f9" }}>{l.employee}</td>
                      <td style={{ color:"#94a3b8" }}>{l.team}</td>
                      <td><span className={`badge badge-${l.country}`}>{l.country === "AU" ? "🇦🇺 AU" : "🇮🇳 IN"}</span></td>
                      <td><span className={`badge badge-${l.type}`}>{l.type}</span></td>
                      <td><span className={`badge badge-${l.status}`}>{l.status}</span></td>
                      <td style={{ color:"#94a3b8" }}>{l.manager || "—"}</td>
                      <td style={{ color:"#94a3b8" }}>{l.approver || "—"}</td>
                      <td style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:12 }}>{l.startDate}</td>
                      <td style={{ color:"#94a3b8", fontFamily:"monospace", fontSize:12 }}>{l.endDate}</td>
                      <td style={{ fontWeight:700, color:"#f1f5f9", textAlign:"center" }}>{l.days}</td>
                      <td><span className={`badge ${l.emailSent ? "badge-approved" : "badge-pending"}`}>{l.emailSent ? "sent" : "pending"}</span></td>
                      <td style={{ color:"#64748b", maxWidth:140, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.reason}</td>
                      <td>
                        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                          <button className="btn btn-outline" style={{ padding:"4px 10px", fontSize:12 }} onClick={() => openEdit(l)}>✏</button>
                          <button className="btn btn-danger" style={{ padding:"4px 10px", fontSize:12 }} onClick={() => deleteRecord(l.id)}>✕</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "employees" && (
          <div className="card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ padding:"18px 20px", borderBottom:"1px solid #1e293b", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, color:"#f1f5f9" }}>Employee Management</span>
              <button className="btn btn-primary" onClick={openAddEmployee}>+ Add Employee</button>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>Name</th><th>Email</th><th>Team</th><th>Country</th><th>Manager</th><th>Approver</th><th>Annual Balance</th><th>Sick Balance</th><th>Consumed</th><th>Pending</th><th>Status</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map(e => {
                    const counts = leaveCountsByEmployee[e.name] || { approvedDays: 0, pendingDays: 0 };
                    return (
                      <tr key={e.id}>
                        <td style={{ fontWeight:600, color:"#f1f5f9" }}>{e.name}</td>
                        <td style={{ color:"#94a3b8" }}>{e.email}</td>
                        <td style={{ color:"#94a3b8" }}>{e.team}</td>
                        <td><span className={`badge badge-${e.country}`}>{e.country}</span></td>
                        <td style={{ color:"#94a3b8" }}>{e.manager}</td>
                        <td style={{ color:"#94a3b8" }}>{e.approver}</td>
                        <td style={{ fontWeight:700 }}>{e.annualBalance}</td>
                        <td style={{ fontWeight:700 }}>{e.sickBalance}</td>
                        <td>{counts.approvedDays}</td>
                        <td>{counts.pendingDays}</td>
                        <td><span className={`badge badge-${e.status}`}>{e.status}</span></td>
                        <td>
                          <div style={{ display:"flex", gap:6 }}>
                            <button className="btn btn-outline" style={{ padding:"4px 10px", fontSize:12 }} onClick={() => openEditEmployee(e)}>✏</button>
                            <button className="btn btn-danger" style={{ padding:"4px 10px", fontSize:12 }} onClick={() => deleteEmployee(e.id)}>✕</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "approvals" && (
          <div className="section-grid">
            <div className="card" style={{ padding:0, overflow:"hidden" }}>
              <div style={{ padding:"18px 20px", borderBottom:"1px solid #1e293b" }}>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, color:"#f1f5f9" }}>Approval Queue</span>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th>Employee</th><th>Manager</th><th>Approver</th><th>Type</th><th>Date Range</th><th>Days</th><th>Reason</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {approvalQueue.length === 0 && <tr><td colSpan={8} style={{ textAlign:"center", padding:40, color:"#475569" }}>No pending approvals</td></tr>}
                    {approvalQueue.map(l => (
                      <tr key={l.id}>
                        <td style={{ fontWeight:600 }}>{l.employee}</td>
                        <td>{l.manager || "—"}</td>
                        <td>{l.approver || "—"}</td>
                        <td><span className={`badge badge-${l.type}`}>{l.type}</span></td>
                        <td>{l.startDate} → {l.endDate}</td>
                        <td>{l.days}</td>
                        <td style={{ color:"#94a3b8" }}>{l.reason}</td>
                        <td>
                          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                            <button className="btn btn-success" style={{ padding:"6px 12px", fontSize:12 }} onClick={() => changeLeaveStatus(l.id, "approved")}>Approve</button>
                            <button className="btn btn-warning" style={{ padding:"6px 12px", fontSize:12 }} onClick={() => changeLeaveStatus(l.id, "rejected")}>Reject</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:14, color:"#f1f5f9" }}>Workflow Steps</div>
              <div className="info-tile" style={{ marginBottom:10 }}>
                <div style={{ fontWeight:700, marginBottom:6 }}>1. Employee request</div>
                <div style={{ color:"#94a3b8", fontSize:13 }}>Leave request captures employee, manager, approver, dates, and reason.</div>
              </div>
              <div className="info-tile" style={{ marginBottom:10 }}>
                <div style={{ fontWeight:700, marginBottom:6 }}>2. Manager / approver decision</div>
                <div style={{ color:"#94a3b8", fontSize:13 }}>Requests can be approved or rejected from the queue with one click.</div>
              </div>
              <div className="info-tile" style={{ marginBottom:10 }}>
                <div style={{ fontWeight:700, marginBottom:6 }}>3. Email follow-up</div>
                <div style={{ color:"#94a3b8", fontSize:13 }}>Approval and rejection email drafts are ready in the email center.</div>
              </div>
              <div className="info-tile">
                <div style={{ fontWeight:700, marginBottom:6 }}>4. Manager visibility</div>
                <div style={{ color:"#94a3b8", fontSize:13 }}>Team leave totals and pending decisions are available in the summary tab.</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "emails" && (
          <div className="section-grid">
            <div className="card">
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:16, color:"#f1f5f9" }}>Email Generator</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:16 }}>
                <div>
                  <label>Email Type</label>
                  <select className="input select" value={selectedEmailType} onChange={e => setSelectedEmailType(e.target.value)}>
                    <option value="approval">Approval Email</option>
                    <option value="rejection">Rejection Email</option>
                    <option value="summary">Manager Summary Email</option>
                  </select>
                </div>
                <div style={{ gridColumn:"span 2" }}>
                  <label>Leave Request</label>
                  <select className="input select" value={selectedLeaveId} onChange={e => setSelectedLeaveId(Number(e.target.value))}>
                    {leaves.map(l => <option key={l.id} value={l.id}>{l.employee} | {l.startDate} | {l.status}</option>)}
                  </select>
                </div>
              </div>
              <div style={{ marginBottom:12 }}>
                <label>Subject</label>
                <input className="input" value={emailDraft.subject} readOnly />
              </div>
              <div>
                <label>Body</label>
                <div className="code-block">{emailDraft.body}</div>
              </div>
              <div style={{ display:"flex", gap:10, marginTop:16, flexWrap:"wrap" }}>
                <button className="btn btn-success" onClick={() => markEmailSent(selectedLeave?.id)}>Mark as Sent</button>
                <button className="btn btn-outline" onClick={() => navigator.clipboard?.writeText(`Subject: ${emailDraft.subject}\n\n${emailDraft.body}`) && notify("Email copied")}>Copy Email</button>
              </div>
            </div>
            <div className="card">
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:16, color:"#f1f5f9" }}>Notification Status</div>
              {leaves.slice().sort((a,b) => (a.emailSent === b.emailSent ? 0 : a.emailSent ? 1 : -1)).map(l => (
                <div key={l.id} className="holiday-chip" style={{ marginBottom:8 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700 }}>{l.employee}</div>
                    <div style={{ fontSize:12, color:"#94a3b8" }}>{l.startDate} to {l.endDate} · {l.status}</div>
                  </div>
                  <span className={`badge ${l.emailSent ? "badge-approved" : "badge-pending"}`}>{l.emailSent ? "email sent" : "send email"}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "summary" && (
          <div className="section-grid">
            <div className="card" style={{ padding:0, overflow:"hidden" }}>
              <div style={{ padding:"18px 20px", borderBottom:"1px solid #1e293b", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, color:"#f1f5f9" }}>Manager Summary</span>
                <select className="input select" value={selectedManager} onChange={e => setSelectedManager(e.target.value)} style={{ width:220 }}>
                  {managers.map(m => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div style={{ overflowX:"auto" }}>
                <table>
                  <thead>
                    <tr>
                      <th>Manager</th><th>Email</th><th>Team Members</th><th>Approved</th><th>Pending</th><th>Rejected</th><th>Total Days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {managerSummary.filter(m => selectedManager === "All" || m.manager === selectedManager).map(m => (
                      <tr key={m.manager}>
                        <td style={{ fontWeight:600 }}>{m.manager}</td>
                        <td style={{ color:"#94a3b8" }}>{m.managerEmail || "—"}</td>
                        <td>{m.teamMembers}</td>
                        <td>{m.approved}</td>
                        <td>{m.pending}</td>
                        <td>{m.rejected}</td>
                        <td>{m.days}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:16, color:"#f1f5f9" }}>Ready-to-Send Summary</div>
              <div className="code-block">{`Hi ${selectedManager === "All" ? "Managers" : selectedManager},\n\nPlease find the current leave summary for your team.\n\n${managerSummary.filter(m => selectedManager === "All" || m.manager === selectedManager).map(m => `${m.manager}: Approved ${m.approved}, Pending ${m.pending}, Rejected ${m.rejected}, Total Days ${m.days}`).join("\n")}\n\nKindly review the pending approvals and ensure coverage for upcoming leave requests.\n\nRegards,\nLeave Management System`}</div>
            </div>
          </div>
        )}

        {activeTab === "holidays" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            {[["AU","🇦🇺 Australia"],["IN","🇮🇳 India"]].map(([country, label]) => {
              if (filterCountry !== "Both" && filterCountry !== country) return null;
              return (
                <div key={country} className="card">
                  <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16, marginBottom:16, color:"#f1f5f9" }}>{label}</div>
                  {PUBLIC_HOLIDAYS[country].filter(h => filterYear === "All" || h.date.slice(0,4) === filterYear).map(h => {
                    const d = new Date(h.date);
                    const today = new Date().toISOString().slice(0,10);
                    const past = h.date < today;
                    return (
                      <div key={h.date} className="holiday-chip" style={{ opacity: past ? 0.5 : 1 }}>
                        <div style={{ background: country === "AU" ? "#172554" : "#1c1917", borderRadius:6, padding:"4px 8px", minWidth:50, textAlign:"center" }}>
                          <div style={{ fontSize:10, color:"#64748b", fontWeight:600 }}>{MONTHS[d.getMonth()]}</div>
                          <div style={{ fontSize:16, fontWeight:800, fontFamily:"'Syne',sans-serif", color: country === "AU" ? "#60a5fa" : "#f97316" }}>{d.getDate()}</div>
                        </div>
                        <div>
                          <div style={{ fontSize:13, fontWeight:600, color:"#e2e8f0" }}>{h.name}</div>
                          <div style={{ fontSize:11, color:"#475569" }}>{d.toLocaleDateString("en-AU", { weekday:"long" })}</div>
                        </div>
                        {past && <span style={{ marginLeft:"auto", fontSize:10, color:"#475569" }}>past</span>}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showLeaveModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowLeaveModal(false)}>
          <div className="modal">
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, marginBottom:20, color:"#f1f5f9" }}>{editRecord ? "Edit Leave" : "Add New Leave"}</div>
            <div className="form-grid">
              <div className="full">
                <label>Employee Name *</label>
                <select className="input select" value={form.employee} onChange={e => { setForm({ ...form, employee: e.target.value }); prefillFromEmployee(e.target.value); }}>
                  <option value="">Select employee</option>
                  {employees.map(e => <option key={e.id} value={e.name}>{e.name}</option>)}
                </select>
              </div>
              <div>
                <label>Team</label>
                <select className="input select" value={form.team} onChange={e => setForm({ ...form, team: e.target.value })}>
                  {["Engineering","Design","QA","PM","Marketing","Operations"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label>Country</label>
                <select className="input select" value={form.country} onChange={e => setForm({ ...form, country: e.target.value })}>
                  <option value="AU">🇦🇺 Australia</option>
                  <option value="IN">🇮🇳 India</option>
                </select>
              </div>
              <div>
                <label>Leave Type</label>
                <select className="input select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option value="planned">Planned</option>
                  <option value="unplanned">Unplanned</option>
                </select>
              </div>
              <div>
                <label>Status</label>
                <select className="input select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div>
                <label>Manager</label>
                <input className="input" value={form.manager} onChange={e => setForm({ ...form, manager: e.target.value })} />
              </div>
              <div>
                <label>Approver</label>
                <input className="input" value={form.approver} onChange={e => setForm({ ...form, approver: e.target.value })} />
              </div>
              <div>
                <label>Start Date *</label>
                <input className="input" type="date" value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} />
              </div>
              <div>
                <label>End Date</label>
                <input className="input" type="date" value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} />
              </div>
              <div className="full">
                <label>Reason</label>
                <input className="input" placeholder="Brief reason" value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} />
              </div>
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:22 }}>
              <button className="btn btn-outline" onClick={() => setShowLeaveModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveRecord}>{editRecord ? "Save Changes" : "Add Leave"}</button>
            </div>
          </div>
        </div>
      )}

      {showEmployeeModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowEmployeeModal(false)}>
          <div className="modal">
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, marginBottom:20, color:"#f1f5f9" }}>{editEmployee ? "Edit Employee" : "Add Employee"}</div>
            <div className="form-grid">
              <div>
                <label>Name *</label>
                <input className="input" value={employeeForm.name} onChange={e => setEmployeeForm({ ...employeeForm, name: e.target.value })} />
              </div>
              <div>
                <label>Email *</label>
                <input className="input" value={employeeForm.email} onChange={e => setEmployeeForm({ ...employeeForm, email: e.target.value })} />
              </div>
              <div>
                <label>Team</label>
                <select className="input select" value={employeeForm.team} onChange={e => setEmployeeForm({ ...employeeForm, team: e.target.value })}>
                  {["Engineering","Design","QA","PM","Marketing","Operations"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label>Country</label>
                <select className="input select" value={employeeForm.country} onChange={e => setEmployeeForm({ ...employeeForm, country: e.target.value })}>
                  <option value="AU">🇦🇺 Australia</option>
                  <option value="IN">🇮🇳 India</option>
                </select>
              </div>
              <div>
                <label>Manager</label>
                <input className="input" value={employeeForm.manager} onChange={e => setEmployeeForm({ ...employeeForm, manager: e.target.value })} />
              </div>
              <div>
                <label>Manager Email</label>
                <input className="input" value={employeeForm.managerEmail} onChange={e => setEmployeeForm({ ...employeeForm, managerEmail: e.target.value })} />
              </div>
              <div>
                <label>Approver</label>
                <input className="input" value={employeeForm.approver} onChange={e => setEmployeeForm({ ...employeeForm, approver: e.target.value })} />
              </div>
              <div>
                <label>Approver Email</label>
                <input className="input" value={employeeForm.approverEmail} onChange={e => setEmployeeForm({ ...employeeForm, approverEmail: e.target.value })} />
              </div>
              <div>
                <label>Annual Leave Balance</label>
                <input className="input" type="number" value={employeeForm.annualBalance} onChange={e => setEmployeeForm({ ...employeeForm, annualBalance: Number(e.target.value) })} />
              </div>
              <div>
                <label>Sick Leave Balance</label>
                <input className="input" type="number" value={employeeForm.sickBalance} onChange={e => setEmployeeForm({ ...employeeForm, sickBalance: Number(e.target.value) })} />
              </div>
              <div className="full">
                <label>Status</label>
                <select className="input select" value={employeeForm.status} onChange={e => setEmployeeForm({ ...employeeForm, status: e.target.value })}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:22 }}>
              <button className="btn btn-outline" onClick={() => setShowEmployeeModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={saveEmployee}>{editEmployee ? "Save Changes" : "Add Employee"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
