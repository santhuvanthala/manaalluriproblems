import {
  Route, Droplets, Waves, Zap, GraduationCap, HeartPulse, Sprout, BriefcaseBusiness,
  House, Recycle, Trees, Bus, Wifi, HeartHandshake, Mountain, ShoppingBasket, Shield, Landmark
} from 'lucide-react';

export const categories = [
  ['Roads and Bridges', 'రోడ్లు మరియు వంతెనలు', 'Road damage, bridges and connectivity.', Route],
  ['Drinking Water', 'తాగునీరు', 'Water access, supply and quality.', Droplets],
  ['Drainage Problems', 'మురుగునీటి సమస్యలు', 'Drainage, flooding and wastewater.', Waves],
  ['Electricity Problems', 'విద్యుత్ సమస్యలు', 'Power supply and street lighting.', Zap],
  ['Education Problems', 'విద్యా సమస్యలు', 'School facilities and access.', GraduationCap],
  ['Healthcare Problems', 'ఆరోగ్య సమస్యలు', 'Clinics, services and access to care.', HeartPulse],
  ['Agriculture Problems', 'వ్యవసాయ సమస్యలు', 'Irrigation, crop and farmer concerns.', Sprout],
  ['Employment Problems', 'ఉపాధి సమస్యలు', 'Local jobs and skill development.', BriefcaseBusiness],
  ['Housing Problems', 'గృహ సమస్యలు', 'Housing access and repairs.', House],
  ['Sanitation Problems', 'పారిశుధ్య సమస్యలు', 'Waste collection and public hygiene.', Recycle],
  ['Forest and Environment', 'అటవీ మరియు పర్యాటకం', 'Forest, wildlife and environmental concerns.', Trees],
  ['Transportation Problems', 'రవాణా సమస్యలు', 'Public transport and mobility.', Bus],
  ['Internet and Network', 'ఇంటర్నెట్ మరియు నెట్‌వర్క్', 'Connectivity and network access.', Wifi],
  ['Women and Child Welfare', 'మహిళా శిశు సంక్షేమం', 'Community support and welfare services.', HeartHandshake],
  ['Tourism Development', 'పర్యాటక అభివృద్ధి', 'Visitor facilities and destination care.', Mountain],
  ['Ration Services', 'రేషన్ సేవలు', 'Access to essential distribution services.', ShoppingBasket],
  ['Public Safety', 'ప్రజా భద్రత', 'Community safety and public lighting.', Shield],
  ['Government Schemes', 'ప్రభుత్వ పథకాలు', 'Information and access to schemes.', Landmark]
].map(([en, te, desc, Icon], i) => ({
  id: i + 1,
  en,
  te,
  desc,
  Icon,
  enabled: true,
  count: [28, 19, 13, 12, 11, 9, 16, 8, 7, 14, 5, 11, 4, 6, 10, 5, 9, 8][i]
}));

// Names are illustrative examples. This demo intentionally avoids asserting a complete official directory.
export const mandals = [
  'Paderu (demo reference)',
  'Araku Valley (demo reference)',
  'Kothapalli (demo reference)',
  'Chintapalli (demo reference)',
  'Munchangiputtu (demo reference)',
  'Gudem Kotha Veedhi (demo reference)',
  'Hukumpeta (demo reference)',
  'Dumbriguda (demo reference)',
  'Ananthagiri (demo reference)',
  'Rampachodavaram (demo reference)',
  'Devipatnam (demo reference)'
];

export const villages = [
  'Sample village A',
  'Sample village B',
  'Sample village C',
  'Sample village D',
  'Chintalaveedhi',
  'Padmapuram',
  'Modapalli',
  'Sunkarametta',
  'Lambasingi',
  'Borra'
];

export const initialVillagesDirectory = [
  { id: 'V-01', name: 'Chintalaveedhi', mandal: 'Paderu (demo reference)', population: '1,420', status: 'Active' },
  { id: 'V-02', name: 'Modapalli', mandal: 'Paderu (demo reference)', population: '1,180', status: 'Active' },
  { id: 'V-03', name: 'Sample village A', mandal: 'Paderu (demo reference)', population: '960', status: 'Active' },
  { id: 'V-04', name: 'Padmapuram', mandal: 'Araku Valley (demo reference)', population: '2,340', status: 'Active' },
  { id: 'V-05', name: 'Sunkarametta', mandal: 'Araku Valley (demo reference)', population: '1,650', status: 'Active' },
  { id: 'V-06', name: 'Sample village D', mandal: 'Kothapalli (demo reference)', population: '1,110', status: 'Active' },
  { id: 'V-07', name: 'Sample village C', mandal: 'Chintapalli (demo reference)', population: '1,540', status: 'Active' },
  { id: 'V-08', name: 'Lambasingi', mandal: 'Chintapalli (demo reference)', population: '2,020', status: 'Active' },
  { id: 'V-09', name: 'Sample village B', mandal: 'Munchangiputtu (demo reference)', population: '890', status: 'Active' },
  { id: 'V-10', name: 'Borra', mandal: 'Ananthagiri (demo reference)', population: '1,780', status: 'Active' },
  { id: 'V-11', name: 'Maredumilli Hamlet', mandal: 'Rampachodavaram (demo reference)', population: '1,490', status: 'Active' },
  { id: 'V-12', name: 'Indukurupeta', mandal: 'Devipatnam (demo reference)', population: '1,230', status: 'Active' }
];

export const departments = [
  'Roads & Infrastructure',
  'Rural Water Supply',
  'Electricity (APEPDCL)',
  'Medical & Health',
  'School Education',
  'Panchayat Raj & Sanitation',
  'Tribal Welfare'
];

export const demoComplaints = [
  {
    id: 'MA-2025-1051',
    name: 'Lakshmi Devi',
    mobile: '9848011223',
    mandal: 'Paderu (demo reference)',
    village: 'Chintalaveedhi',
    category: 'Roads and Bridges',
    title: 'Culvert Damaged Near Village Entrance',
    description: 'Heavy monsoon runoff eroded the side wall of the approach culvert connecting the main ghat road.',
    priority: 'High',
    status: 'Pending Mandal Check',
    mandalStatus: 'Pending',
    forwardedToDistrict: false,
    escalated: false,
    daysOpen: 3,
    assignedOfficer: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedBy: '',
    mandalVerifiedAt: '',
    mandalRemarks: '',
    rejectionReason: '',
    districtDecision: 'Pending',
    assignedDepartment: '',
    date: '2025-04-24',
    lat: 18.08,
    lng: 82.66,
    locationText: 'Chintalaveedhi Main Ghat Approach, Paderu',
    photo: '/images/alluri-hero.jpg',
    resolutionProof: null,
    remarks: 'Awaiting Mandal Officer site inspection.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'Lakshmi Devi', at: '2025-04-24 09:15 AM', note: 'Reported from Chintalaveedhi, Paderu' }
    ]
  },
  {
    id: 'MA-2025-1050',
    name: 'K. Raju',
    mobile: '9848022334',
    mandal: 'Araku Valley (demo reference)',
    village: 'Padmapuram',
    category: 'Drinking Water',
    title: 'Overhead Water Tank Valve Leakage',
    description: 'Main distribution valve is leaking continuously, reducing water supply to 40 households.',
    priority: 'High',
    status: 'Pending Mandal Check',
    mandalStatus: 'Pending',
    forwardedToDistrict: false,
    escalated: true,
    daysOpen: 9,
    assignedOfficer: 'M. Srinivas (Mandal Officer)',
    mandalVerifiedBy: '',
    mandalVerifiedAt: '',
    mandalRemarks: '',
    rejectionReason: '',
    districtDecision: 'Pending',
    assignedDepartment: '',
    date: '2025-04-16',
    lat: 18.33,
    lng: 82.87,
    locationText: 'Padmapuram Colony Tank Road, Araku Valley',
    photo: '/images/alluri-hills.jpg',
    resolutionProof: null,
    remarks: 'Delayed beyond 7 days; flagged for priority Mandal & District review.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'K. Raju', at: '2025-04-16 08:40 AM', note: 'Reported from Padmapuram, Araku Valley' },
      { stage: 'Auto-Escalated (SLA > 7 days)', by: 'Portal SLA Monitor', at: '2025-04-23 09:00 AM', note: 'Marked escalated for urgent inspection' }
    ]
  },
  {
    id: 'MA-2025-1049',
    name: 'S. Malleshwari',
    mobile: '9848033445',
    mandal: 'Paderu (demo reference)',
    village: 'Modapalli',
    category: 'Electricity Problems',
    title: 'Street Lights & Transformer Pole Leaning',
    description: 'Two street light poles near the school junction are leaning after strong winds.',
    priority: 'Medium',
    status: 'Forwarded to District',
    mandalStatus: 'Genuine',
    forwardedToDistrict: true,
    escalated: true,
    daysOpen: 6,
    assignedOfficer: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedBy: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedAt: '2025-04-23 04:20 PM',
    mandalRemarks: 'Verified on site; genuine safety hazard requiring line crew.',
    rejectionReason: '',
    districtDecision: 'Pending',
    assignedDepartment: 'Electricity (APEPDCL)',
    date: '2025-04-20',
    lat: 18.12,
    lng: 82.61,
    locationText: 'Modapalli High School Junction, Paderu',
    photo: '/images/alluri-valley.jpg',
    resolutionProof: null,
    remarks: 'Confirmed genuine by Mandal Officer and forwarded to District Officer.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'S. Malleshwari', at: '2025-04-20 11:00 AM', note: 'Reported from Modapalli, Paderu' },
      { stage: 'Mandal Officer Verified (Genuine)', by: 'S. Venkata Rao', at: '2025-04-23 04:20 PM', note: 'Forwarded automatically to District Officer' }
    ]
  },
  {
    id: 'MA-2025-1048',
    name: 'P. Satyanarayana',
    mobile: '9848044556',
    mandal: 'Araku Valley (demo reference)',
    village: 'Sunkarametta',
    category: 'Roads and Bridges',
    title: 'Road Damage Near Ghat Viewpoint',
    description: 'Edge shoulder erosion along the curve requiring stone pitching and resurfacing.',
    priority: 'High',
    status: 'Resolved',
    mandalStatus: 'Genuine',
    forwardedToDistrict: true,
    escalated: false,
    daysOpen: 4,
    assignedOfficer: 'M. Srinivas (Mandal Officer)',
    mandalVerifiedBy: 'M. Srinivas (Mandal Officer)',
    mandalVerifiedAt: '2025-04-20 02:10 PM',
    mandalRemarks: 'Site inspected and confirmed genuine.',
    rejectionReason: '',
    districtDecision: 'Approved',
    assignedDepartment: 'Roads & Infrastructure',
    date: '2025-04-20',
    lat: 18.29,
    lng: 82.93,
    locationText: 'Sunkarametta Ghat Curve Km 14',
    photo: '/images/alluri-hero.jpg',
    resolutionProof: {
      photo: '/images/hero-banner.jpg',
      note: 'Stone pitching and bituminous patching completed by Roads & Infrastructure crew.',
      uploadedBy: 'District Nodal Officer',
      uploadedAt: '2025-04-24 09:45 AM'
    },
    remarks: 'Approved by District Officer; Roads & Infrastructure completed repair.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'P. Satyanarayana', at: '2025-04-20 10:15 AM', note: 'Reported from Sunkarametta' },
      { stage: 'Mandal Officer Verified (Genuine)', by: 'M. Srinivas', at: '2025-04-20 02:10 PM', note: 'Forwarded to District Officer' },
      { stage: 'District Officer Approved & Assigned', by: 'District Officer', at: '2025-04-21 11:30 AM', note: 'Assigned to Roads & Infrastructure' },
      { stage: 'Resolved', by: 'District Officer', at: '2025-04-24 09:45 AM', note: 'Surface patching completed with resolution proof attached' }
    ]
  },
  {
    id: 'MA-2025-1047',
    name: 'Ramesh Naidu',
    mobile: '9876543210',
    mandal: 'Paderu (demo reference)',
    village: 'Sample village A',
    category: 'Drinking Water',
    title: 'Water Shortage in Main Hamlet',
    description: 'Community handpump and pipeline pressure drop affecting morning supply.',
    priority: 'High',
    status: 'In Progress',
    mandalStatus: 'Genuine',
    forwardedToDistrict: true,
    escalated: false,
    daysOpen: 4,
    assignedOfficer: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedBy: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedAt: '2025-04-22 01:15 PM',
    mandalRemarks: 'Confirmed genuine; pump motor needs replacement.',
    rejectionReason: '',
    districtDecision: 'Approved',
    assignedDepartment: 'Rural Water Supply',
    date: '2025-04-22',
    lat: 18.09,
    lng: 82.64,
    locationText: 'Main Hamlet Borewell Point, Sample village A',
    photo: '/images/alluri-hills.jpg',
    resolutionProof: null,
    remarks: 'Assigned to Rural Water Supply; field team replacing motor.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'Ramesh Naidu', at: '2025-04-22 09:10 AM', note: 'Reported from Sample village A' },
      { stage: 'Mandal Officer Verified (Genuine)', by: 'S. Venkata Rao', at: '2025-04-22 01:15 PM', note: 'Forwarded to District Officer' },
      { stage: 'District Officer Approved & Assigned', by: 'District Officer', at: '2025-04-22 05:00 PM', note: 'Assigned to Rural Water Supply · Status: In Progress' }
    ]
  },
  {
    id: 'MA-2025-1046',
    name: 'Ramesh Naidu',
    mobile: '9876543210',
    mandal: 'Paderu (demo reference)',
    village: 'Sample village A',
    category: 'Ration Services',
    title: 'Duplicate Ration Slot Request Outside Ward',
    description: 'Request submitted for ward outside registered panchayat jurisdiction.',
    priority: 'Low',
    status: 'Rejected',
    mandalStatus: 'Not Genuine',
    forwardedToDistrict: false,
    escalated: false,
    daysOpen: 5,
    assignedOfficer: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedBy: 'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedAt: '2025-04-21 11:30 AM',
    mandalRemarks: 'Jurisdiction mismatch — household already mapped to Paderu FPS #4.',
    rejectionReason: 'Jurisdiction mismatch: household ration card is active at Fair Price Shop #4, Paderu.',
    districtDecision: 'Closed at Mandal',
    assignedDepartment: '',
    date: '2025-04-20',
    lat: 18.07,
    lng: 82.65,
    locationText: 'Sample village A Fair Price Shop',
    photo: '/images/alluri-valley.jpg',
    resolutionProof: null,
    remarks: 'Rejected at Mandal check with jurisdiction clarification. Citizen may appeal if card was transferred.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'Ramesh Naidu', at: '2025-04-20 04:05 PM', note: 'Reported from Sample village A' },
      { stage: 'Rejected by Mandal Officer', by: 'S. Venkata Rao', at: '2025-04-21 11:30 AM', note: 'Reason: Jurisdiction mismatch — household mapped to FPS #4.' }
    ]
  },
  {
    id: 'MA-2025-1045',
    name: 'G. Bhavani',
    mobile: '9848066778',
    mandal: 'Kothapalli (demo reference)',
    village: 'Sample village D',
    category: 'Drainage Problems',
    title: 'Stormwater Drain Blockage',
    description: 'Blocked side drain causing waterlogging near weekly shandy ground.',
    priority: 'Medium',
    status: 'Department Assigned',
    mandalStatus: 'Genuine',
    forwardedToDistrict: true,
    escalated: false,
    daysOpen: 8,
    assignedOfficer: 'K. Prabhakar (Mandal Officer)',
    mandalVerifiedBy: 'K. Prabhakar (Mandal Officer)',
    mandalVerifiedAt: '2025-04-21 03:45 PM',
    mandalRemarks: 'Genuine blockage verified during mandal tour.',
    rejectionReason: '',
    districtDecision: 'Approved',
    assignedDepartment: 'Panchayat Raj & Sanitation',
    date: '2025-04-18',
    lat: 18.19,
    lng: 82.52,
    locationText: 'Weekly Shandy Ground Drain, Sample village D',
    photo: '/images/alluri-valley.jpg',
    resolutionProof: null,
    remarks: 'Approved and assigned to Panchayat Raj & Sanitation.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'G. Bhavani', at: '2025-04-18 10:00 AM', note: 'Reported from Sample village D' },
      { stage: 'Mandal Officer Verified (Genuine)', by: 'K. Prabhakar', at: '2025-04-21 03:45 PM', note: 'Forwarded to District Officer' },
      { stage: 'District Officer Assigned Department', by: 'District Officer', at: '2025-04-22 10:20 AM', note: 'Assigned to Panchayat Raj & Sanitation' }
    ]
  },
  {
    id: 'MA-DEMO-1042',
    name: 'Demo Citizen',
    mobile: '9848077889',
    mandal: 'Chintapalli (demo reference)',
    village: 'Sample village C',
    category: 'Healthcare Problems',
    title: 'PHC Solar Backup Battery Issue',
    description: 'Primary health sub-center backup inverter battery requires servicing.',
    priority: 'Medium',
    status: 'Pending Mandal Check',
    mandalStatus: 'Pending',
    forwardedToDistrict: false,
    escalated: false,
    daysOpen: 5,
    assignedOfficer: 'T. Appa Rao (Mandal Officer)',
    mandalVerifiedBy: '',
    mandalVerifiedAt: '',
    mandalRemarks: '',
    rejectionReason: '',
    districtDecision: 'Pending',
    assignedDepartment: '',
    date: '2025-04-19',
    lat: 17.87,
    lng: 82.35,
    locationText: 'PHC Sub-Center, Sample village C',
    photo: '/images/alluri-valley.jpg',
    resolutionProof: null,
    remarks: 'Waiting for Mandal Officer verification.',
    timeline: [
      { stage: 'Submitted by Citizen', by: 'Demo Citizen', at: '2025-04-19 02:00 PM', note: 'Reported from Sample village C' }
    ]
  }
];

export const initialNotifications = [
  {
    id: 'N-101',
    role: 'officer',
    mandal: 'Paderu (demo reference)',
    complaintId: 'MA-2025-1051',
    title: 'New citizen report in Paderu',
    message: 'Lakshmi Devi reported "Culvert Damaged Near Village Entrance" in Chintalaveedhi.',
    time: 'Today, 09:15 AM',
    read: false
  },
  {
    id: 'N-102',
    role: 'admin',
    mandal: 'Paderu (demo reference)',
    complaintId: 'MA-2025-1049',
    title: 'Forwarded by Mandal Officer',
    message: 'S. Venkata Rao verified MA-2025-1049 (Modapalli) as Genuine and forwarded it for action.',
    time: 'Yesterday, 04:20 PM',
    read: false
  },
  {
    id: 'N-103',
    role: 'citizen',
    mandal: 'Paderu (demo reference)',
    complaintId: 'MA-2025-1047',
    title: 'Department assigned: Rural Water Supply',
    message: 'Your complaint MA-2025-1047 is approved and currently In Progress.',
    time: '22 Apr, 05:00 PM',
    read: false
  },
  {
    id: 'N-104',
    role: 'superadmin',
    mandal: '',
    complaintId: 'MA-2025-1050',
    title: 'SLA Escalation Alert',
    message: 'MA-2025-1050 (Padmapuram Water Tank) crossed 7 days without Mandal verification.',
    time: 'Today, 09:00 AM',
    read: false
  }
];

export const sidebarNav = [
  ['Home', 'home'],
  ['Dashboard', 'dashboard'],
  ['Mandals', 'mandals'],
  ['Villages', 'villages'],
  ['Report a Problem', 'report'],
  ['Track Complaint', 'track'],
  ['Problem Categories', 'categories'],
  ['District Map', 'map'],
  ['Development', 'development'],
  ['Government Schemes', 'schemes'],
  ['Emergency', 'emergency'],
  ['About District', 'about'],
  ['Contact', 'contact']
];

export const nav = [
  ['Dashboard', 'dashboard'],
  ['Mandals', 'mandals'],
  ['Villages', 'villages'],
  ['Public Problems', 'problems'],
  ['Problem Categories', 'categories'],
  ['Report a Problem', 'report'],
  ['Track Complaint', 'track'],
  ['District Map', 'map'],
  ['Development', 'development'],
  ['Government Schemes', 'schemes'],
  ['Education', 'education'],
  ['Healthcare', 'healthcare'],
  ['Agriculture', 'agriculture'],
  ['Roads & Infrastructure', 'roads'],
  ['Drinking Water', 'water'],
  ['Employment', 'employment'],
  ['Tourism', 'tourism'],
  ['Emergency', 'emergency'],
  ['About District', 'about'],
  ['Admin Demo', 'admin'],
  ['Login / Register', 'auth'],
  ['Contact', 'contact']
];

export const teluguNav = {
  Home: 'హోమ్',
  Dashboard: 'డ్యాష్‌బోర్డ్',
  Mandals: 'మండలాలు',
  Villages: 'గ్రామాలు',
  'Public Problems': 'ప్రజా సమస్యలు',
  Categories: 'వర్గాలు',
  'Problem Categories': 'సమస్యల వర్గాలు',
  'Report a Problem': 'సమస్యను నివేదించండి',
  'Track Complaint': 'ఫిర్యాదును ట్రాక్ చేయండి',
  'District Map': 'జిల్లా మ్యాప్',
  'Problem Map': 'సమస్యల మ్యాప్',
  Development: 'అభివృద్ధి',
  'Government Schemes': 'ప్రభుత్వ పథకాలు',
  Education: 'విద్య',
  Healthcare: 'ఆరోగ్య సంరక్షణ',
  Agriculture: 'వ్యవసాయం',
  'Roads & Infrastructure': 'రోడ్లు & మౌలిక సదుపాయాలు',
  'Drinking Water': 'తాగునీరు',
  Employment: 'ఉపాధి',
  Tourism: 'పర్యాటకం',
  Emergency: 'అత్యవసర సమాచారం',
  'About District': 'జిల్లా గురించి',
  'Admin Demo': 'అడ్మిన్ డెమో',
  'Login / Register': 'లాగిన్ / రిజిస్టర్',
  Contact: 'సంప్రదించండి'
};

export const authRoles = [
  {
    id: 'citizen',
    label: 'Citizen Login',
    shortLabel: 'Citizen',
    teLabel: 'పౌర లాగిన్',
    tagline: 'Report village grievances, upload photos, track live status & submit appeals.',
    teTagline: 'సమస్యలు నివేదించండి, ఫోటోలు అప్‌లోడ్ చేయండి & స్థితిని ట్రాక్ చేయండి',
    tone: 'blue',
    accent: '#1565c0',
    dashboardRoute: 'citizen-dashboard',
    demoName: 'Ramesh Naidu (Demo)',
    demoEmail: 'citizen@manaalluri.demo',
    demoMobile: '9876543210',
    demoPass: 'demo123',
    demoMandal: 'Paderu (demo reference)',
    demoVillage: 'Sample village A'
  },
  {
    id: 'officer',
    label: 'Mandal Officer Login',
    shortLabel: 'Mandal Officer',
    teLabel: 'మండల అధికారి లాగిన్',
    tagline: 'Verify mandal complaints, add remarks, assign departments & upload resolution proof.',
    teTagline: 'మండల సమస్యలను పరిశీలించి, శాఖలను కేటాయించి పరిష్కరించండి',
    tone: 'orange',
    accent: '#ea7317',
    dashboardRoute: 'mandal-dashboard',
    demoName: 'S. Venkata Rao (Demo)',
    demoEmail: 'mandal@manaalluri.demo',
    demoMobile: '9876543220',
    demoPass: 'mandal123',
    demoMandal: 'Paderu (demo reference)',
    demoDepartment: 'Roads & Infrastructure'
  },
  {
    id: 'admin',
    label: 'District Officer Login',
    shortLabel: 'District Officer',
    teLabel: 'జిల్లా అధికారి లాగిన్',
    tagline: 'Monitor all 11 mandals, review escalated & delayed issues and district analytics.',
    teTagline: 'అన్ని మండలాలను పర్యవేక్షించి, అత్యవసర సమస్యలను పరిష్కరించండి',
    tone: 'green',
    accent: '#1f9d55',
    dashboardRoute: 'district-dashboard',
    demoName: 'District Nodal Officer (Demo)',
    demoEmail: 'district@manaalluri.demo',
    demoMobile: '9876543230',
    demoPass: 'district123',
    demoDesignation: 'District Nodal Officer (Demo)',
    demoOffice: 'Paderu Collectorate (Demo)'
  },
  {
    id: 'superadmin',
    label: 'Super Admin Login',
    shortLabel: 'Super Admin',
    teLabel: 'సూపర్ అడ్మిన్ లాగిన్',
    tagline: 'Manage officers, citizens, mandals, villages, permissions, announcements & logs.',
    teTagline: 'అధికారులు, గ్రామాలు, అనుమతులు, ప్రకటనలు & సిస్టమ్ సెట్టింగ్‌లను నిర్వహించండి',
    tone: 'purple',
    accent: '#7b2cbf',
    dashboardRoute: 'super-admin',
    demoName: 'System Administrator (Demo)',
    demoEmail: 'superadmin@manaalluri.demo',
    demoMobile: '9876543240',
    demoPass: 'admin123',
    demoDesignation: 'Portal Super Admin (Demo)',
    demoOffice: 'District e-Governance Cell'
  }
];

export const initialOfficers = [
  {
    id: 'OFF-M01',
    role: 'officer',
    name: 'S. Venkata Rao',
    email: 'mandal@manaalluri.demo',
    mobile: '9876543220',
    mandal: 'Paderu (demo reference)',
    department: 'Roads & Infrastructure',
    designation: 'Mandal Parishad Development Officer',
    status: 'Active',
    verifiedCount: 18
  },
  {
    id: 'OFF-M02',
    role: 'officer',
    name: 'M. Srinivas',
    email: 'araku.officer@manaalluri.demo',
    mobile: '9876543221',
    mandal: 'Araku Valley (demo reference)',
    department: 'Rural Water Supply',
    designation: 'Mandal Officer',
    status: 'Active',
    verifiedCount: 14
  },
  {
    id: 'OFF-M03',
    role: 'officer',
    name: 'K. Prabhakar',
    email: 'kothapalli.officer@manaalluri.demo',
    mobile: '9876543222',
    mandal: 'Kothapalli (demo reference)',
    department: 'Panchayat Raj & Sanitation',
    designation: 'Mandal Officer',
    status: 'Active',
    verifiedCount: 9
  },
  {
    id: 'OFF-M04',
    role: 'officer',
    name: 'T. Appa Rao',
    email: 'chintapalli.officer@manaalluri.demo',
    mobile: '9876543223',
    mandal: 'Chintapalli (demo reference)',
    department: 'Medical & Health',
    designation: 'Mandal Officer',
    status: 'Active',
    verifiedCount: 11
  },
  {
    id: 'OFF-D01',
    role: 'admin',
    name: 'District Nodal Officer',
    email: 'district@manaalluri.demo',
    mobile: '9876543230',
    mandal: 'All Mandals',
    department: 'Collectorate Grievance Cell',
    designation: 'District Officer',
    office: 'Paderu Collectorate (Demo)',
    status: 'Active',
    verifiedCount: 42
  },
  {
    id: 'OFF-D02',
    role: 'admin',
    name: 'B. Anitha Kumari',
    email: 'itda.district@manaalluri.demo',
    mobile: '9876543231',
    mandal: 'All Mandals',
    department: 'Tribal Welfare',
    designation: 'Joint Project Officer (Demo)',
    office: 'ITDA Paderu (Demo)',
    status: 'Active',
    verifiedCount: 27
  }
];

export const initialCitizens = [
  { id: 'CIT-01', name: 'Ramesh Naidu', mobile: '9876543210', email: 'citizen@manaalluri.demo', mandal: 'Paderu (demo reference)', village: 'Sample village A', status: 'Active', complaintsCount: 2 },
  { id: 'CIT-02', name: 'Lakshmi Devi', mobile: '9848011223', email: 'lakshmi@manaalluri.demo', mandal: 'Paderu (demo reference)', village: 'Chintalaveedhi', status: 'Active', complaintsCount: 1 },
  { id: 'CIT-03', name: 'K. Raju', mobile: '9848022334', email: 'raju@manaalluri.demo', mandal: 'Araku Valley (demo reference)', village: 'Padmapuram', status: 'Active', complaintsCount: 1 },
  { id: 'CIT-04', name: 'S. Malleshwari', mobile: '9848033445', email: 'malleshwari@manaalluri.demo', mandal: 'Paderu (demo reference)', village: 'Modapalli', status: 'Active', complaintsCount: 1 },
  { id: 'CIT-05', name: 'P. Satyanarayana', mobile: '9848044556', email: 'satya@manaalluri.demo', mandal: 'Araku Valley (demo reference)', village: 'Sunkarametta', status: 'Active', complaintsCount: 1 },
  { id: 'CIT-06', name: 'G. Bhavani', mobile: '9848066778', email: 'bhavani@manaalluri.demo', mandal: 'Kothapalli (demo reference)', village: 'Sample village D', status: 'Active', complaintsCount: 1 }
];

export const initialAnnouncements = [
  { id: 'ANN-1', title: 'Free Bus Travel for Students across Ghat Routes', teTitle: 'విద్యార్థులకు ఉచిత బస్సు ప్రయాణం', date: 'May 24, 2025', dot: '#44d068', target: 'roads', active: true },
  { id: 'ANN-2', title: 'New Tribal Health Sub-Centre Inaugurated in Chintapalli', teTitle: 'కొత్త ఆరోగ్య కేంద్రం ప్రారంభం', date: 'May 22, 2025', dot: '#39a0ed', target: 'healthcare', active: true },
  { id: 'ANN-3', title: 'Monsoon Culvert & Ghat Road Repair Drive Started', teTitle: 'రోడ్ల నిర్మాణ పనులు ప్రారంభం', date: 'May 20, 2025', dot: '#f5a623', target: 'development', active: true },
  { id: 'ANN-4', title: 'Mega Youth Skill & Job Fair on May 30 at Paderu', teTitle: 'మే 30న మెగా జాబ్ మేళా', date: 'May 18, 2025', dot: '#f25c69', target: 'employment', active: true },
  { id: 'ANN-5', title: 'Mandal Grievance Redressal Camp Conducted', teTitle: 'ఫిర్యాదుల పరిష్కార శిబిరం నిర్వహణ', date: 'May 17, 2025', dot: '#78d64b', target: 'problems', active: true }
];

export const initialRolePermissions = {
  citizen: { submitComplaint: true, trackComplaint: true, appealRejected: true, viewAnalytics: false, assignDepartment: false, manageUsers: false },
  officer: { submitComplaint: false, trackComplaint: true, verifyComplaints: true, rejectWithReason: true, assignDepartment: true, uploadResolution: true, manageUsers: false },
  admin: { viewAllMandals: true, reviewEscalated: true, departmentReports: true, approveOrReject: true, generateReports: true, manageUsers: false },
  superadmin: { manageOfficers: true, manageCitizens: true, manageGeography: true, manageCategories: true, manageAnnouncements: true, systemSettings: true }
};

export const initialActivityLogs = [
  { id: 'LOG-101', actor: 'System Administrator (Demo)', role: 'Super Admin', action: 'Initialized 4-Role Mana Alluri Portal Demo', target: 'System', at: 'Today, 08:30 AM' },
  { id: 'LOG-102', actor: 'S. Venkata Rao', role: 'Mandal Officer', action: 'Verified MA-2025-1049 as Genuine & Forwarded', target: 'Paderu Mandal', at: 'Yesterday, 04:20 PM' },
  { id: 'LOG-103', actor: 'District Nodal Officer', role: 'District Officer', action: 'Resolved MA-2025-1048 with repair proof', target: 'Roads & Infrastructure', at: '24 Apr, 09:45 AM' },
  { id: 'LOG-104', actor: 'Portal SLA Monitor', role: 'System', action: 'Auto-escalated MA-2025-1050 (>7 days pending)', target: 'Araku Valley', at: '23 Apr, 09:00 AM' }
];

export const weatherDemo = {
  location: 'Paderu & Araku Valley',
  tempC: 23,
  condition: 'Pleasant Hill Mist',
  teCondition: 'మంచుతో కూడిన ఆహ్లాదకరమైన వాతావరణం',
  humidity: '68%',
  wind: '11 km/h NE',
  aqi: '32 (Good)',
  note: 'Illustrative demo weather'
};

export const categoryChartData = [
  { name: 'Roads', value: 720, color: '#1e78e8', key: 'roads' },
  { name: 'Water', value: 580, color: '#ff7b1c', key: 'water' },
  { name: 'Electricity', value: 472, color: '#8fd12b', key: 'electricity' },
  { name: 'Health', value: 398, color: '#f44b8a', key: 'health' },
  { name: 'Education', value: 365, color: '#29b6f6', key: 'education' },
  { name: 'Others', value: 312, color: '#ffc107', key: 'others' }
];

export const monthlyTrendData = [
  { month: 'Jan', reported: 720, resolved: 610 },
  { month: 'Feb', reported: 820, resolved: 680 },
  { month: 'Mar', reported: 750, resolved: 620 },
  { month: 'Apr', reported: 680, resolved: 590 }
];

export const mandalStatsData = [
  { name: 'Paderu', count: 520, region: 'Central', gradient: 'linear-gradient(90deg,#1a78e6,#40b3ff)' },
  { name: 'Araku', count: 480, region: 'North', gradient: 'linear-gradient(90deg,#1ab7d9,#54d8f2)' },
  { name: 'Kothapalli', count: 420, region: 'Central', gradient: 'linear-gradient(90deg,#f5b418,#f9d14a)' },
  { name: 'Chintapalli', count: 380, region: 'South', gradient: 'linear-gradient(90deg,#f2711c,#ffa347)' },
  { name: 'Munchangi', count: 320, region: 'North', gradient: 'linear-gradient(90deg,#9b4dca,#c278e8)' }
];

export const quickServicesList = [
  { id: 'bus', title: 'Bus Services', teTitle: 'బస్సు సేవలు', tone: 'sky', target: 'roads' },
  { id: 'agri', title: 'Agriculture Services', teTitle: 'వ్యవసాయ సేవలు', tone: 'mint', target: 'agriculture' },
  { id: 'village', title: 'Village Services', teTitle: 'గ్రామ సేవలు', tone: 'peach', target: 'villages' },
  { id: 'ration', title: 'Ration Card Services', teTitle: 'రేషన్ కార్డ్ సేవలు', tone: 'lilac', target: 'categories' },
  { id: 'citizen', title: 'Citizen Services', teTitle: 'పౌర సేవలు', tone: 'aqua', target: 'citizen-dashboard' },
  { id: 'waste', title: 'Waste Management', teTitle: 'పారిశుధ్య సేవలు', tone: 'lime', target: 'problems' },
  { id: 'grievance', title: 'Grievance Portal', teTitle: 'ఫిర్యాదుల వేదిక', tone: 'rose', target: 'report' },
  { id: 'schemes', title: 'Schemes & Benefits', teTitle: 'పథకాలు & ప్రయోజనాలు', tone: 'blue', target: 'schemes' },
  { id: 'info', title: 'District Information', teTitle: 'జిల్లా సమాచారం', tone: 'lavender', target: 'about' },
  { id: 'maps', title: 'Maps & Resources', teTitle: 'మ్యాప్స్ & వనరులు', tone: 'emerald', target: 'map' }
];

export const latestUpdatesList = [
  { title: 'Mana Alluri Portal Launched Successfully!', date: '08 Dec 2026', dot: '#1ea351', target: 'about' },
  { title: 'New Bus Timings for All Mandals', date: '01 Dec 2026', dot: '#1d73e8', target: 'roads' },
  { title: 'Rythu Bharosa Scheme Details', date: '28 Nov 2026', dot: '#f5821f', target: 'schemes' },
  { title: 'Grievance Redressal Helpline: 1967', date: '25 Nov 2026', dot: '#8748d8', target: 'emergency' }
];

export const popularSchemesList = [
  { id: 'rythu', title: 'Rythu Bharosa Scheme', teTitle: 'రైతు భరోసా పథకం', bg: 'linear-gradient(135deg,#e2f5df,#c5ebc0)', accent: '#288c38' },
  { id: 'aasara', title: 'Aasara Pension', teTitle: 'ఆసరా పెన్షన్', bg: 'linear-gradient(135deg,#fce9d8,#f8d0af)', accent: '#d66b1d' },
  { id: 'indiramma', title: 'Indiramma Illu', teTitle: 'ఇందిరమ్మ ఇల్లు', bg: 'linear-gradient(135deg,#e6f2fe,#c5e0fc)', accent: '#1f6fd6' },
  { id: 'vidya', title: 'Vidya Deevena', teTitle: 'విద్యా దీవెన', bg: 'linear-gradient(135deg,#e5f7f3,#c3ece2)', accent: '#15846e' }
];
