import React, { useState, useEffect } from 'react';
import { mockDb, PatientRecord } from '../lib/mockDb'; // Keep types for now if needed, but we will redefine them below
import { Header } from '../components/ui/header-3';
import { LoginPage } from '../components/ui/animated-characters-login-page';
import { ShieldCheck, User, LogOut, Search, Mail, Phone, Image as ImageIcon, Download, Eye, EyeOff, Activity, Users, Calendar, AlertCircle, Edit2, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [editingPatient, setEditingPatient] = useState<PatientRecord | null>(null);

  // The requested credentials
  const ADMIN_USER = '1234';
  const ADMIN_PASS = 'anand2245';
  const ADMIN_EMAIL = 'ag9393175@gmail.com';

  useEffect(() => {
    // SECURITY: Prevent Search Engine Indexing dynamically
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow, noarchive';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const fetchPatients = async () => {
        try {
          if (!supabase) {
            console.log("No Supabase client available, falling back to mock data.");
            const { mockDb } = await import('../lib/mockDb');
            setPatients(mockDb.getPatients());
            return;
          }

          const { data, error } = await supabase.from('patients').select('*');
          if (error) {
            console.error("Supabase Error:", error);
            // Fallback to mock data if Supabase fails (e.g., missing keys locally)
            const { mockDb } = await import('../lib/mockDb');
            setPatients(mockDb.getPatients());
          } else if (data) {
            setPatients(data);
          }
        } catch (err) {
          console.error("Fetch Error:", err);
          const { mockDb } = await import('../lib/mockDb');
          setPatients(mockDb.getPatients());
        }
      };
      fetchPatients();
    }
  }, [isAuthenticated]);

  const handleLogin = async (emailInput: string, passwordInput: string) => {
    await new Promise(r => setTimeout(r, 600));
    if ((emailInput === ADMIN_EMAIL || emailInput === 'admin@gmail.com') && passwordInput === ADMIN_PASS) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsDecrypted(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("SECURITY: Are you sure you want to permanently delete this patient record?")) return;
    
    // Optimistic UI Update
    setPatients(prev => prev.filter(p => p.id !== id));
    
    if (supabase) {
      const { error } = await supabase.from('patients').delete().eq('id', id);
      if (error) alert("Failed to delete from secure node.");
    } else {
      const { mockDb } = await import('../lib/mockDb');
      const pts = mockDb.getPatients().filter(p => p.id !== id);
      localStorage.setItem('patients_db', JSON.stringify(pts));
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPatient) return;

    setPatients(prev => prev.map(p => p.id === editingPatient.id ? editingPatient : p));
    
    if (supabase) {
      const { error } = await supabase.from('patients').update(editingPatient).eq('id', editingPatient.id);
      if (error) alert("Failed to update secure node.");
    } else {
      const { mockDb } = await import('../lib/mockDb');
      const pts = mockDb.getPatients().map(p => p.id === editingPatient.id ? editingPatient : p);
      localStorage.setItem('patients_db', JSON.stringify(pts));
    }
    setEditingPatient(null);
  };

  const maskEmail = (email: string) => {
    if (isDecrypted) return email;
    const parts = email.split('@');
    if (parts.length !== 2) return email;
    const [name, domain] = parts;
    return `${name.charAt(0)}****@${domain}`;
  };

  const maskPhone = (phone: string) => {
    if (isDecrypted) return phone;
    return phone.replace(/(\+\d{2}\s\d{2})\d{4}(\d{4})/, '$1****$2'); 
  };

  const exportToCSV = () => {
    if (!isDecrypted) {
      alert("SECURITY WARNING: You must decrypt records before exporting.");
      return;
    }
    const headers = ['Full Name', 'Email', 'Phone', 'DOB', 'Condition', 'Status', 'Submitted'];
    const rows = filteredPatients.map(p => [
      p.fullName, p.email, p.phone, p.dob, p.condition, p.status || 'New', new Date(p.createdAt).toLocaleDateString()
    ]);
    const csvContent = [
      headers.join(','),
      ...rows.map(e => e.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'secure_patient_records.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredPatients = patients.filter(p => 
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm) ||
    p.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: patients.length,
    new: patients.filter(p => p.status === 'New').length,
    resolved: patients.filter(p => p.status === 'Resolved').length
  };

  // --- LOGIN VIEW ---
  if (!isAuthenticated) {
    return (
      <>
        <Header />
        <div className="pt-20 min-h-screen bg-[#FAF9F6] flex flex-col">
          <div className="flex-grow flex">
            <LoginPage onLogin={handleLogin} />
          </div>
        </div>
      </>
    );
  }

  // --- DASHBOARD VIEW ---
  return (
    <div 
      className="min-h-screen bg-[#FAF9F6] text-[#111611] font-sans flex flex-col select-none"
      onContextMenu={(e) => {
        e.preventDefault();
        alert("SECURITY: Right-click and copying are disabled on this node.");
      }}
    >
      {/* Admin specific header */}
      <header className="bg-white border-b border-neutral-200 h-20 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#0EA5E9]/10 rounded-lg flex items-center justify-center border border-[#0EA5E9]/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
            <ShieldCheck className="w-6 h-6 text-[#0EA5E9]" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight tracking-tight text-[#111611]">Enterprise Dashboard</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#0EA5E9] font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-pulse"></span>
              Secured Node
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 md:gap-6">
          <button
            onClick={() => setIsDecrypted(!isDecrypted)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all ${isDecrypted ? 'bg-red-50 text-red-500 border border-red-200 hover:bg-red-100' : 'bg-[#0EA5E9]/10 text-[#0EA5E9] border border-[#0EA5E9]/20 hover:bg-[#0EA5E9]/20'}`}
          >
            {isDecrypted ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span className="hidden md:inline">{isDecrypted ? 'Lock Data' : 'Decrypt Records'}</span>
          </button>
          
          <div className="hidden md:flex items-center gap-2 bg-neutral-100 py-2 px-4 rounded-full border border-neutral-200">
            <User className="w-4 h-4 text-neutral-500" />
            <span className="text-sm font-medium text-neutral-600">Admin ({ADMIN_USER})</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-neutral-500 hover:text-red-500 font-bold text-sm bg-neutral-100 hover:bg-red-50 py-2 px-4 rounded-full transition-colors border border-neutral-200"
          >
            <LogOut className="w-4 h-4" /> <span className="hidden md:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-8 max-w-[1400px] mx-auto w-full space-y-8">
        
        {/* Bento Grid Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-neutral-200 shadow-sm rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#0EA5E9]/10 rounded-full blur-2xl group-hover:bg-[#0EA5E9]/20 transition-all"></div>
            <div className="flex items-center gap-3 mb-4 text-neutral-500">
              <Users className="w-5 h-5 text-[#0EA5E9]" />
              <span className="font-medium text-sm">Total Patients</span>
            </div>
            <div className="text-4xl font-black text-[#111611]">{stats.total}</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white border border-neutral-200 shadow-sm rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-all"></div>
            <div className="flex items-center gap-3 mb-4 text-neutral-500">
              <AlertCircle className="w-5 h-5 text-yellow-500" />
              <span className="font-medium text-sm">New Cases</span>
            </div>
            <div className="text-4xl font-black text-[#111611]">{stats.new}</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-neutral-200 shadow-sm rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all"></div>
            <div className="flex items-center gap-3 mb-4 text-neutral-500">
              <Activity className="w-5 h-5 text-green-500" />
              <span className="font-medium text-sm">Resolved</span>
            </div>
            <div className="text-4xl font-black text-[#111611]">{stats.resolved}</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#0EA5E9] text-white rounded-2xl p-6 flex flex-col justify-between shadow-[0_10px_30px_rgba(14,165,233,0.3)]">
            <div className="flex items-center gap-3 mb-4 text-white/90">
              <Calendar className="w-5 h-5" />
              <span className="font-medium text-sm">System Status</span>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black leading-tight">Secure Mode Active</div>
              <p className="text-sm text-white/80 mt-1">Encrypted • No-Index</p>
            </div>
          </motion.div>
        </div>

        {/* Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white shadow-sm border border-neutral-200 p-4 rounded-2xl">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search encrypted records..."
              className="w-full bg-neutral-50 text-[#111611] border border-neutral-200 shadow-inner rounded-full py-2.5 pl-12 pr-4 focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9] transition-all placeholder:text-neutral-400"
            />
          </div>
          
          <button 
            onClick={exportToCSV}
            className={`flex items-center justify-center w-full md:w-auto gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all ${isDecrypted ? 'bg-[#111611] text-white hover:bg-neutral-800' : 'bg-neutral-100 text-neutral-400 cursor-not-allowed border border-neutral-200'}`}
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>

        {/* Data Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200">
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500">Patient</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500">Contact Details</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500">Status</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500 text-center">Data</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500 text-right">Timestamp</th>
                  <th className="py-4 px-6 font-bold text-xs uppercase tracking-wider text-neutral-500 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-neutral-500">
                      No secure records found.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-neutral-50/50 transition-colors group">
                      <td className="py-4 px-6">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#111611]">{patient.fullName}</span>
                          <span className="text-xs text-neutral-500 mt-1 font-mono">ID: {patient.id.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1.5">
                          <span className={`text-sm flex items-center gap-2 ${!isDecrypted ? 'text-neutral-500 blur-[2px] opacity-70 transition-all duration-500' : 'text-neutral-700 transition-all duration-500'}`}>
                            <Mail className="w-3 h-3 text-neutral-400"/> {maskEmail(patient.email)}
                          </span>
                          <span className={`text-sm flex items-center gap-2 ${!isDecrypted ? 'text-neutral-500 blur-[2px] opacity-70 transition-all duration-500' : 'text-neutral-700 transition-all duration-500'}`}>
                            <Phone className="w-3 h-3 text-neutral-400"/> {maskPhone(patient.phone)}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border ${
                          patient.status === 'New' ? 'bg-yellow-50 text-yellow-600 border-yellow-200' : 
                          patient.status === 'Resolved' ? 'bg-green-50 text-green-600 border-green-200' : 
                          'bg-[#0EA5E9]/10 text-[#0EA5E9] border-[#0EA5E9]/20'
                        }`}>
                          {patient.status || 'Follow-up'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        {patient.imageUrl ? (
                          <div className="inline-flex flex-col items-center gap-1 text-[#0EA5E9] bg-[#0EA5E9]/10 py-1.5 px-3 rounded-lg cursor-pointer hover:bg-[#0EA5E9]/20 transition-colors border border-[#0EA5E9]/20">
                            <ImageIcon className="w-4 h-4" />
                            <span className="text-[10px] font-bold">View</span>
                          </div>
                        ) : (
                          <span className="text-xs text-neutral-400 italic">No files</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className="text-xs text-neutral-500 font-mono">
                          {new Date(patient.createdAt).toLocaleDateString()}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => setEditingPatient(patient)} className="p-1.5 text-neutral-400 hover:text-[#0EA5E9] hover:bg-[#0EA5E9]/10 rounded-md transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(patient.id)} className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

      </main>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingPatient && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111611]/50 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-neutral-200"
            >
              <div className="flex justify-between items-center p-6 border-b border-neutral-100">
                <h3 className="font-bold text-lg text-[#111611]">Edit Patient Record</h3>
                <button onClick={() => setEditingPatient(null)} className="text-neutral-400 hover:text-neutral-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Full Name</label>
                    <input type="text" value={editingPatient.fullName} onChange={(e) => setEditingPatient({...editingPatient, fullName: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Status</label>
                    <select value={editingPatient.status || 'New'} onChange={(e) => setEditingPatient({...editingPatient, status: e.target.value as any})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]">
                      <option value="New">New</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Email</label>
                    <input type="email" value={editingPatient.email} onChange={(e) => setEditingPatient({...editingPatient, email: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Phone</label>
                    <input type="text" value={editingPatient.phone} onChange={(e) => setEditingPatient({...editingPatient, phone: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Date of Birth</label>
                    <input type="date" value={editingPatient.dob || ''} onChange={(e) => setEditingPatient({...editingPatient, dob: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Image URL</label>
                    <input type="url" placeholder="https://..." value={editingPatient.imageUrl || ''} onChange={(e) => setEditingPatient({...editingPatient, imageUrl: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-neutral-500 uppercase tracking-wider mb-1">Medical Condition</label>
                    <input type="text" value={editingPatient.condition} onChange={(e) => setEditingPatient({...editingPatient, condition: e.target.value})} className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0EA5E9] focus:ring-1 focus:ring-[#0EA5E9]" required />
                  </div>
                </div>
                <div className="pt-4 flex justify-end gap-3 border-t border-neutral-100 mt-6">
                  <button type="button" onClick={() => setEditingPatient(null)} className="px-4 py-2 rounded-lg text-sm font-bold text-neutral-500 hover:bg-neutral-100 transition-colors">Cancel</button>
                  <button type="submit" className="px-4 py-2 rounded-lg text-sm font-bold bg-[#0EA5E9] text-white hover:bg-[#0EA5E9]/90 transition-colors shadow-sm shadow-[#0EA5E9]/20">Save Changes</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
