import { useCallback, useEffect, useState } from 'react';
import {
  categories as baseCategories,
  demoComplaints,
  departments as baseDepartments,
  initialActivityLogs,
  initialAnnouncements,
  initialCitizens,
  initialNotifications,
  initialOfficers,
  initialRolePermissions,
  initialVillagesDirectory,
  mandals as baseMandals
} from '../data.js';

const STORAGE = {
  complaints: 'manaAlluriComplaints_v3',
  notifications: 'manaAlluriNotifications_v3',
  users: 'manaAlluriUsers',
  session: 'manaAlluriSession',
  officers: 'manaAlluriOfficers_v1',
  citizens: 'manaAlluriCitizens_v1',
  mandals: 'manaAlluriMandals_v1',
  villages: 'manaAlluriVillages_v1',
  departments: 'manaAlluriDepartments_v1',
  categories: 'manaAlluriCategories_v1',
  announcements: 'manaAlluriAnnouncements_v1',
  permissions: 'manaAlluriPermissions_v1',
  logs: 'manaAlluriActivityLogs_v1',
  settings: 'manaAlluriSystemSettings_v1',
  lang: 'manaLanguage',
  theme: 'manaTheme',
  fontScale: 'manaFontScale'
};

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed !== null && parsed !== undefined) return parsed;
    }
  } catch {}
  return fallback;
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function formatNow() {
  const d = new Date();
  return (
    d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) +
    ' ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  );
}

const defaultSettings = {
  portalName: 'Mana Alluri — Smart District Portal',
  slaEscalationDays: 7,
  maintenanceBanner: false,
  autoForwardVerified: true,
  allowCitizenAppeals: true
};

export function usePortalStore() {
  const [lang, setLangState] = useState(() => localStorage.getItem(STORAGE.lang) || 'en');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem(STORAGE.theme) === 'dark');
  const [fontScale, setFontScaleState] = useState(() => Number(localStorage.getItem(STORAGE.fontScale) || 100));
  const [session, setSession] = useState(() => readLS(STORAGE.session, null));

  const [complaints, setComplaints] = useState(() => {
    const stored = readLS(STORAGE.complaints, null);
    if (Array.isArray(stored) && stored.length) return stored;
    writeLS(STORAGE.complaints, demoComplaints);
    return demoComplaints;
  });

  const [notifications, setNotifications] = useState(() => {
    const stored = readLS(STORAGE.notifications, null);
    if (Array.isArray(stored)) return stored;
    writeLS(STORAGE.notifications, initialNotifications);
    return initialNotifications;
  });

  const [officers, setOfficers] = useState(() => readLS(STORAGE.officers, initialOfficers));
  const [citizens, setCitizens] = useState(() => readLS(STORAGE.citizens, initialCitizens));
  const [mandalsList, setMandalsList] = useState(() => readLS(STORAGE.mandals, baseMandals));
  const [villagesDir, setVillagesDir] = useState(() => readLS(STORAGE.villages, initialVillagesDirectory));
  const [departmentsList, setDepartmentsList] = useState(() => readLS(STORAGE.departments, baseDepartments));
  const [categoriesList, setCategoriesList] = useState(() =>
    readLS(
      STORAGE.categories,
      baseCategories.map(({ id, en, te, desc, count, enabled }) => ({ id, en, te, desc, count, enabled }))
    )
  );
  const [announcements, setAnnouncements] = useState(() => readLS(STORAGE.announcements, initialAnnouncements));
  const [rolePermissions, setRolePermissions] = useState(() => readLS(STORAGE.permissions, initialRolePermissions));
  const [activityLogs, setActivityLogs] = useState(() => readLS(STORAGE.logs, initialActivityLogs));
  const [systemSettings, setSystemSettings] = useState(() => readLS(STORAGE.settings, defaultSettings));
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontScale}%`;
  }, [fontScale]);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  }, []);

  const setLanguage = useCallback((val) => {
    setLangState(val);
    try { localStorage.setItem(STORAGE.lang, val); } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      try { localStorage.setItem(STORAGE.theme, next ? 'dark' : 'light'); } catch {}
      return next;
    });
  }, []);

  const changeFontScale = useCallback((deltaOrReset) => {
    setFontScaleState((prev) => {
      const next = deltaOrReset === 'reset' ? 100 : Math.min(120, Math.max(85, prev + deltaOrReset));
      try { localStorage.setItem(STORAGE.fontScale, String(next)); } catch {}
      return next;
    });
  }, []);

  const recordLog = useCallback((actor, role, action, target) => {
    const entry = {
      id: `LOG-${Date.now().toString().slice(-6)}`,
      actor: actor || 'Demo User',
      role: role || 'Portal',
      action,
      target: target || 'District Portal',
      at: formatNow()
    };
    setActivityLogs((prev) => {
      const next = [entry, ...prev].slice(0, 60);
      writeLS(STORAGE.logs, next);
      return next;
    });
  }, []);

  const loginSession = useCallback((user) => {
    setSession(user);
    writeLS(STORAGE.session, user);
    recordLog(user.name, user.role, 'Signed in to portal', user.mandal || 'Alluri District');
  }, [recordLog]);

  const logoutSession = useCallback(() => {
    if (session) {
      recordLog(session.name, session.role, 'Signed out of portal', 'Session');
    }
    setSession(null);
    try { localStorage.removeItem(STORAGE.session); } catch {}
    notify('Signed out of demo session.');
  }, [session, recordLog, notify]);

  const addNotification = useCallback((entry) => {
    const note = { id: `N-${Date.now().toString().slice(-6)}`, time: formatNow(), read: false, ...entry };
    setNotifications((prev) => {
      const next = [note, ...prev].slice(0, 40);
      writeLS(STORAGE.notifications, next);
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      const next = prev.map((n) => (!session || n.role === session.role || n.role === 'all' ? { ...n, read: true } : n));
      writeLS(STORAGE.notifications, next);
      return next;
    });
  }, [session]);

  const saveComplaintsList = useCallback((next) => {
    setComplaints(next);
    writeLS(STORAGE.complaints, next);
  }, []);

  const addCitizenComplaint = useCallback((item) => {
    const enriched = {
      escalated: false,
      daysOpen: 0,
      assignedOfficer: `${item.mandal?.split(' (')[0] || 'Mandal'} Officer`,
      rejectionReason: '',
      resolutionProof: null,
      ...item
    };
    setComplaints((prev) => {
      const next = [enriched, ...prev];
      writeLS(STORAGE.complaints, next);
      return next;
    });
    addNotification({
      role: 'officer',
      mandal: item.mandal,
      complaintId: item.id,
      title: `New complaint in ${item.mandal.split(' (')[0]}`,
      message: `${item.name} reported "${item.title}" in ${item.village}.`
    });
    recordLog(item.name, 'Citizen', `Submitted complaint ${item.id}`, `${item.village}, ${item.mandal.split(' (')[0]}`);
  }, [addNotification, recordLog]);

  const appealComplaint = useCallback((id, appealNote) => {
    const nowLabel = formatNow();
    const actor = session?.name || 'Citizen';
    setComplaints((prev) => {
      const next = prev.map((c) => {
        if (c.id !== id) return c;
        return {
          ...c,
          status: 'Appealed / Reopened',
          escalated: true,
          mandalStatus: 'Pending',
          rejectionReason: '',
          remarks: `Reopened by Citizen Appeal: ${appealNote}`,
          timeline: [
            ...(c.timeline || []),
            { stage: 'Citizen Appeal / Reopened', by: actor, at: nowLabel, note: appealNote }
          ]
        };
      });
      writeLS(STORAGE.complaints, next);
      return next;
    });
    addNotification({
      role: 'admin',
      complaintId: id,
      title: `Complaint ${id} Appealed / Reopened`,
      message: `${actor} appealed: "${appealNote}"`
    });
    addNotification({
      role: 'officer',
      complaintId: id,
      title: `Complaint ${id} Reopened for Review`,
      message: `${actor} submitted an appeal: "${appealNote}"`
    });
    recordLog(actor, 'Citizen', `Appealed / Reopened ${id}`, appealNote);
    notify(`Appeal submitted for ${id}. Status set to Appealed / Reopened.`);
  }, [session, addNotification, recordLog, notify]);

  const verifyByMandal = useCallback((id, isGenuine, remark) => {
    const officerName = session?.name || 'Mandal Officer';
    const nowLabel = formatNow();
    let targetItem = null;
    setComplaints((prev) => {
      const next = prev.map((c) => {
        if (c.id !== id) return c;
        const updated = {
          ...c,
          mandalStatus: isGenuine ? 'Genuine' : 'Not Genuine',
          forwardedToDistrict: isGenuine ? Boolean(systemSettings.autoForwardVerified) : false,
          assignedOfficer: `${officerName} (Mandal Officer)`,
          mandalVerifiedBy: `${officerName} (Mandal Officer)`,
          mandalVerifiedAt: nowLabel,
          mandalRemarks: remark?.trim() || (isGenuine ? 'Verified genuine on mandal inspection.' : 'Rejected during mandal check.'),
          rejectionReason: isGenuine ? '' : (remark?.trim() || 'Rejected by Mandal Officer.'),
          status: isGenuine ? 'Forwarded to District' : 'Rejected',
          districtDecision: isGenuine ? 'Pending' : 'Closed at Mandal',
          remarks: isGenuine
            ? 'Confirmed genuine by Mandal Officer and forwarded to District Officer.'
            : `Rejected by Mandal Officer: ${remark?.trim()}`,
          timeline: [
            ...(c.timeline || []),
            {
              stage: isGenuine ? 'Mandal Officer Verified (Genuine)' : 'Rejected by Mandal Officer',
              by: officerName,
              at: nowLabel,
              note: remark?.trim() || (isGenuine ? 'Forwarded to District Officer' : 'Closed at mandal check')
            }
          ]
        };
        targetItem = updated;
        return updated;
      });
      writeLS(STORAGE.complaints, next);
      return next;
    });
    if (targetItem) {
      addNotification({
        role: 'citizen',
        mandal: targetItem.mandal,
        complaintId: id,
        title: isGenuine ? `${id} verified & forwarded` : `${id} rejected at Mandal check`,
        message: isGenuine
          ? `Mandal Officer verified "${targetItem.title}" as Genuine.`
          : `Reason: ${targetItem.rejectionReason}`
      });
      if (isGenuine) {
        addNotification({
          role: 'admin',
          mandal: targetItem.mandal,
          complaintId: id,
          title: `Forwarded from ${targetItem.mandal.split(' (')[0]}`,
          message: `${officerName} verified ${id} as Genuine.`
        });
      }
      recordLog(officerName, 'Mandal Officer', isGenuine ? `Verified & forwarded ${id}` : `Rejected ${id}`, targetItem.village);
      notify(isGenuine ? `Verified & forwarded ${id} to District Officer.` : `Rejected ${id} with reason recorded.`);
    }
  }, [session, systemSettings.autoForwardVerified, addNotification, recordLog, notify]);

  const updateByMandal = useCallback((id, { status, department, remark, resolutionPhoto }) => {
    const officerName = session?.name || 'Mandal Officer';
    const nowLabel = formatNow();
    setComplaints((prev) => {
      const next = prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = status || c.status;
        const nextDept = department !== undefined ? department : c.assignedDepartment;
        const nextProof = resolutionPhoto
          ? { photo: resolutionPhoto, note: remark?.trim() || 'Resolution photo uploaded by Mandal Officer.', uploadedBy: officerName, uploadedAt: nowLabel }
          : c.resolutionProof;
        return {
          ...c,
          status: nextStatus,
          assignedDepartment: nextDept,
          assignedOfficer: `${officerName} (Mandal Officer)`,
          mandalStatus: nextStatus === 'Rejected' ? 'Not Genuine' : (c.mandalStatus === 'Pending' ? 'Genuine' : c.mandalStatus),
          rejectionReason: nextStatus === 'Rejected' ? (remark?.trim() || c.rejectionReason) : c.rejectionReason,
          resolutionProof: nextProof,
          remarks: remark?.trim() || c.remarks,
          timeline: [
            ...(c.timeline || []),
            {
              stage: `Mandal Update · ${nextStatus}`,
              by: officerName,
              at: nowLabel,
              note: [nextDept ? `Dept: ${nextDept}` : '', remark?.trim() || '', resolutionPhoto ? 'Resolution photo attached' : '']
                .filter(Boolean)
                .join(' · ') || `Status updated to ${nextStatus}`
            }
          ]
        };
      });
      writeLS(STORAGE.complaints, next);
      return next;
    });
    recordLog(officerName, 'Mandal Officer', `Updated ${id} → ${status || 'Updated'}`, department || 'Mandal Queue');
    notify(`Updated ${id} successfully.`);
  }, [session, recordLog, notify]);

  const updateByDistrict = useCallback((id, { decision, department, status, remark, escalated, resolutionPhoto }) => {
    const officerName = session?.name || 'District Officer';
    const nowLabel = formatNow();
    let targetItem = null;
    setComplaints((prev) => {
      const next = prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus = status || (decision === 'Rejected' ? 'Rejected' : department ? 'Department Assigned' : 'Approved');
        const nextDept = department !== undefined ? department : c.assignedDepartment;
        const nextProof = resolutionPhoto
          ? { photo: resolutionPhoto, note: remark?.trim() || 'Resolution verified by District Officer.', uploadedBy: officerName, uploadedAt: nowLabel }
          : c.resolutionProof;
        const updated = {
          ...c,
          districtDecision: decision || c.districtDecision,
          assignedDepartment: nextDept,
          status: nextStatus,
          escalated: escalated !== undefined ? escalated : c.escalated,
          rejectionReason: nextStatus === 'Rejected' ? (remark?.trim() || c.rejectionReason || 'Rejected by District Officer.') : c.rejectionReason,
          resolutionProof: nextProof,
          remarks: remark?.trim() || c.remarks || `Updated to ${nextStatus} by District Officer.`,
          timeline: [
            ...(c.timeline || []),
            {
              stage: `District Officer · ${nextStatus}`,
              by: officerName,
              at: nowLabel,
              note: [decision ? `Decision: ${decision}` : '', nextDept ? `Dept: ${nextDept}` : '', remark?.trim() || '']
                .filter(Boolean)
                .join(' · ') || 'Updated by District Officer'
            }
          ]
        };
        targetItem = updated;
        return updated;
      });
      writeLS(STORAGE.complaints, next);
      return next;
    });
    if (targetItem) {
      addNotification({
        role: 'citizen',
        mandal: targetItem.mandal,
        complaintId: id,
        title: `${id}: ${targetItem.status}`,
        message: `${targetItem.title}${targetItem.assignedDepartment ? ` · Dept: ${targetItem.assignedDepartment}` : ''}`
      });
      addNotification({
        role: 'officer',
        mandal: targetItem.mandal,
        complaintId: id,
        title: `District Officer updated ${id}`,
        message: `Status set to ${targetItem.status}`
      });
      recordLog(officerName, 'District Officer', `Updated ${id} → ${targetItem.status}`, targetItem.assignedDepartment || targetItem.mandal);
      notify(`District Officer updated ${id} → ${targetItem.status}`);
    }
  }, [session, addNotification, recordLog, notify]);

  // Super Admin CRUD actions
  const saveOfficer = useCallback((officer) => {
    setOfficers((prev) => {
      const exists = prev.some((o) => o.id === officer.id);
      const next = exists ? prev.map((o) => (o.id === officer.id ? { ...o, ...officer } : o)) : [{ ...officer, id: `OFF-${Date.now().toString().slice(-4)}`, status: 'Active', verifiedCount: 0 }, ...prev];
      writeLS(STORAGE.officers, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Saved officer ${officer.name}`, officer.mandal || officer.office);
    notify(`Officer account saved: ${officer.name}`);
  }, [session, recordLog, notify]);

  const deleteOfficer = useCallback((id) => {
    setOfficers((prev) => {
      const next = prev.filter((o) => o.id !== id);
      writeLS(STORAGE.officers, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Removed officer ${id}`, 'User Directory');
    notify('Officer removed from demo directory.');
  }, [session, recordLog, notify]);

  const saveCitizenRecord = useCallback((citizen) => {
    setCitizens((prev) => {
      const exists = prev.some((c) => c.id === citizen.id);
      const next = exists ? prev.map((c) => (c.id === citizen.id ? { ...c, ...citizen } : c)) : [{ ...citizen, id: `CIT-${Date.now().toString().slice(-4)}`, status: 'Active', complaintsCount: 0 }, ...prev];
      writeLS(STORAGE.citizens, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Updated citizen ${citizen.name}`, citizen.mandal);
    notify(`Citizen record saved: ${citizen.name}`);
  }, [session, recordLog, notify]);

  const addMandal = useCallback((name) => {
    const trimmed = name.trim();
    if (!trimmed || mandalsList.includes(trimmed)) return;
    const next = [...mandalsList, trimmed];
    setMandalsList(next);
    writeLS(STORAGE.mandals, next);
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Added mandal ${trimmed}`, 'Geography');
    notify(`Added mandal: ${trimmed}`);
  }, [mandalsList, session, recordLog, notify]);

  const saveVillage = useCallback((villageObj) => {
    setVillagesDir((prev) => {
      const exists = prev.some((v) => v.id === villageObj.id);
      const next = exists ? prev.map((v) => (v.id === villageObj.id ? { ...v, ...villageObj } : v)) : [{ ...villageObj, id: `V-${Date.now().toString().slice(-4)}`, status: 'Active' }, ...prev];
      writeLS(STORAGE.villages, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Saved village ${villageObj.name}`, villageObj.mandal);
    notify(`Village saved: ${villageObj.name}`);
  }, [session, recordLog, notify]);

  const addDepartment = useCallback((dept) => {
    const trimmed = dept.trim();
    if (!trimmed || departmentsList.includes(trimmed)) return;
    const next = [...departmentsList, trimmed];
    setDepartmentsList(next);
    writeLS(STORAGE.departments, next);
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Added department ${trimmed}`, 'Departments');
    notify(`Added department: ${trimmed}`);
  }, [departmentsList, session, recordLog, notify]);

  const addCategory = useCallback((en, te, desc) => {
    const item = { id: Date.now(), en: en.trim(), te: te.trim() || en.trim(), desc: desc.trim() || 'District civic category', count: 0, enabled: true };
    setCategoriesList((prev) => {
      const next = [...prev, item];
      writeLS(STORAGE.categories, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Added category ${item.en}`, 'Categories');
    notify(`Category added: ${item.en}`);
  }, [session, recordLog, notify]);

  const toggleCategory = useCallback((id) => {
    setCategoriesList((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c));
      writeLS(STORAGE.categories, next);
      return next;
    });
  }, []);

  const saveAnnouncement = useCallback((ann) => {
    setAnnouncements((prev) => {
      const exists = prev.some((a) => a.id === ann.id);
      const next = exists
        ? prev.map((a) => (a.id === ann.id ? { ...a, ...ann } : a))
        : [{ id: `ANN-${Date.now().toString().slice(-4)}`, dot: '#249241', target: 'problems', active: true, date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), ...ann }, ...prev];
      writeLS(STORAGE.announcements, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Published announcement`, ann.title);
    notify('Portal announcement updated.');
  }, [session, recordLog, notify]);

  const togglePermission = useCallback((roleKey, permKey) => {
    setRolePermissions((prev) => {
      const next = {
        ...prev,
        [roleKey]: {
          ...prev[roleKey],
          [permKey]: !prev[roleKey]?.[permKey]
        }
      };
      writeLS(STORAGE.permissions, next);
      return next;
    });
    recordLog(session?.name || 'Super Admin', 'Super Admin', `Toggled permission ${permKey}`, roleKey);
  }, [session, recordLog]);

  const updateSystemSettings = useCallback((patch) => {
    setSystemSettings((prev) => {
      const next = { ...prev, ...patch };
      writeLS(STORAGE.settings, next);
      return next;
    });
    notify('System settings saved.');
  }, [notify]);

  const resetDemoData = useCallback(() => {
    saveComplaintsList(demoComplaints);
    setNotifications(initialNotifications);
    writeLS(STORAGE.notifications, initialNotifications);
    setOfficers(initialOfficers);
    writeLS(STORAGE.officers, initialOfficers);
    setCitizens(initialCitizens);
    writeLS(STORAGE.citizens, initialCitizens);
    setAnnouncements(initialAnnouncements);
    writeLS(STORAGE.announcements, initialAnnouncements);
    setActivityLogs(initialActivityLogs);
    writeLS(STORAGE.logs, initialActivityLogs);
    notify('All demo data reset to initial state.');
  }, [saveComplaintsList, notify]);

  return {
    lang,
    te: lang === 'te',
    setLanguage,
    darkMode,
    toggleTheme,
    fontScale,
    changeFontScale,
    session,
    loginSession,
    logoutSession,
    complaints,
    saveComplaintsList,
    addCitizenComplaint,
    appealComplaint,
    verifyByMandal,
    updateByMandal,
    updateByDistrict,
    notifications,
    addNotification,
    markAllNotificationsRead,
    officers,
    saveOfficer,
    deleteOfficer,
    citizens,
    saveCitizenRecord,
    mandalsList,
    addMandal,
    villagesDir,
    saveVillage,
    departmentsList,
    addDepartment,
    categoriesList,
    addCategory,
    toggleCategory,
    announcements,
    saveAnnouncement,
    rolePermissions,
    togglePermission,
    activityLogs,
    recordLog,
    systemSettings,
    updateSystemSettings,
    resetDemoData,
    toast,
    notify
  };
}
