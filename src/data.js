import { Route, Droplets, Waves, Zap, GraduationCap, HeartPulse, Sprout, BriefcaseBusiness, House, Recycle, Trees, Bus, Wifi, HeartHandshake, Mountain, ShoppingBasket, Shield, Landmark } from 'lucide-react';

export const categories = [
  ['Roads and Bridges','రోడ్లు మరియు వంతెనలు','Road damage, bridges and connectivity.',Route],
  ['Drinking Water','తాగునీరు','Water access, supply and quality.',Droplets],
  ['Drainage Problems','మురుగునీటి సమస్యలు','Drainage, flooding and wastewater.',Waves],
  ['Electricity Problems','విద్యుత్ సమస్యలు','Power supply and street lighting.',Zap],
  ['Education Problems','విద్యా సమస్యలు','School facilities and access.',GraduationCap],
  ['Healthcare Problems','ఆరోగ్య సమస్యలు','Clinics, services and access to care.',HeartPulse],
  ['Agriculture Problems','వ్యవసాయ సమస్యలు','Irrigation, crop and farmer concerns.',Sprout],
  ['Employment Problems','ఉపాధి సమస్యలు','Local jobs and skill development.',BriefcaseBusiness],
  ['Housing Problems','గృహ సమస్యలు','Housing access and repairs.',House],
  ['Sanitation Problems','పారిశుధ్య సమస్యలు','Waste collection and public hygiene.',Recycle],
  ['Forest and Environment','అటవీ మరియు పర్యాటకం','Forest, wildlife and environmental concerns.',Trees],
  ['Transportation Problems','రవాణా సమస్యలు','Public transport and mobility.',Bus],
  ['Internet and Network','ఇంటర్నెట్ మరియు నెట్‌వర్క్','Connectivity and network access.',Wifi],
  ['Women and Child Welfare','మహిళా శిశు సంక్షేమం','Community support and welfare services.',HeartHandshake],
  ['Tourism Development','పర్యాటక అభివృద్ధి','Visitor facilities and destination care.',Mountain],
  ['Ration Services','రేషన్ సేవలు','Access to essential distribution services.',ShoppingBasket],
  ['Public Safety','ప్రజా భద్రత','Community safety and public lighting.',Shield],
  ['Government Schemes','ప్రభుత్వ పథకాలు','Information and access to schemes.',Landmark]
].map(([en,te,desc,Icon],i)=>({
  id:i+1,
  en,
  te,
  desc,
  Icon,
  count:[28,19,13,12,11,9,16,8,7,14,5,11,4,6,10,5,9,8][i]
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
  'Ananthagiri (demo reference)'
];

export const villages = ['Sample village A','Sample village B','Sample village C','Sample village D'];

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
    id:'MA-2025-1051',
    name:'Lakshmi Devi',
    mobile:'9848011223',
    mandal:'Paderu (demo reference)',
    village:'Chintalaveedhi',
    category:'Roads and Bridges',
    title:'Culvert Damaged Near Village Entrance',
    description:'Heavy monsoon runoff eroded the side wall of the approach culvert connecting the main ghat road.',
    priority:'High',
    status:'Pending Mandal Check',
    mandalStatus:'Pending',
    forwardedToDistrict:false,
    mandalVerifiedBy:'',
    mandalVerifiedAt:'',
    mandalRemarks:'',
    districtDecision:'Pending',
    assignedDepartment:'',
    date:'2025-04-24',
    lat:18.08,
    lng:82.66,
    photo:'/images/alluri-hero.jpg',
    remarks:'Awaiting Mandal Officer site inspection.',
    timeline:[
      {stage:'Submitted by Citizen',by:'Lakshmi Devi',at:'2025-04-24 09:15 AM',note:'Reported from Chintalaveedhi, Paderu'}
    ]
  },
  {
    id:'MA-2025-1050',
    name:'K. Raju',
    mobile:'9848022334',
    mandal:'Araku Valley (demo reference)',
    village:'Padmapuram',
    category:'Drinking Water',
    title:'Overhead Water Tank Valve Leakage',
    description:'Main distribution valve is leaking continuously, reducing water supply to 40 households.',
    priority:'High',
    status:'Pending Mandal Check',
    mandalStatus:'Pending',
    forwardedToDistrict:false,
    mandalVerifiedBy:'',
    mandalVerifiedAt:'',
    mandalRemarks:'',
    districtDecision:'Pending',
    assignedDepartment:'',
    date:'2025-04-24',
    lat:18.33,
    lng:82.87,
    photo:'/images/alluri-hills.jpg',
    remarks:'Submitted with photo for Mandal Officer verification.',
    timeline:[
      {stage:'Submitted by Citizen',by:'K. Raju',at:'2025-04-24 08:40 AM',note:'Reported from Padmapuram, Araku Valley'}
    ]
  },
  {
    id:'MA-2025-1049',
    name:'S. Malleshwari',
    mobile:'9848033445',
    mandal:'Paderu (demo reference)',
    village:'Modapalli',
    category:'Electricity Problems',
    title:'Street Lights & Transformer Pole Leaning',
    description:'Two street light poles near the school junction are leaning after strong winds.',
    priority:'Medium',
    status:'Forwarded to District',
    mandalStatus:'Genuine',
    forwardedToDistrict:true,
    mandalVerifiedBy:'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedAt:'2025-04-23 04:20 PM',
    mandalRemarks:'Verified on site; genuine safety hazard requiring line crew.',
    districtDecision:'Pending',
    assignedDepartment:'',
    date:'2025-04-23',
    lat:18.12,
    lng:82.61,
    photo:'/images/alluri-valley.jpg',
    remarks:'Confirmed genuine by Mandal Officer and forwarded to District Officer.',
    timeline:[
      {stage:'Submitted by Citizen',by:'S. Malleshwari',at:'2025-04-23 11:00 AM',note:'Reported from Modapalli, Paderu'},
      {stage:'Mandal Officer Verified (Genuine)',by:'S. Venkata Rao',at:'2025-04-23 04:20 PM',note:'Forwarded automatically to District Officer'}
    ]
  },
  {
    id:'MA-2025-1048',
    name:'P. Satyanarayana',
    mobile:'9848044556',
    mandal:'Araku Valley (demo reference)',
    village:'Sunkarametta',
    category:'Roads and Bridges',
    title:'Road Damage Near Ghat Viewpoint',
    description:'Edge shoulder erosion along the curve requiring stone pitching and resurfacing.',
    priority:'High',
    status:'Resolved',
    mandalStatus:'Genuine',
    forwardedToDistrict:true,
    mandalVerifiedBy:'M. Srinivas (Mandal Officer)',
    mandalVerifiedAt:'2025-04-20 02:10 PM',
    mandalRemarks:'Site inspected and confirmed genuine.',
    districtDecision:'Approved',
    assignedDepartment:'Roads & Infrastructure',
    date:'2025-04-20',
    lat:18.29,
    lng:82.93,
    photo:'/images/alluri-hero.jpg',
    remarks:'Approved by District Officer; Roads & Infrastructure completed repair.',
    timeline:[
      {stage:'Submitted by Citizen',by:'P. Satyanarayana',at:'2025-04-20 10:15 AM',note:'Reported from Sunkarametta'},
      {stage:'Mandal Officer Verified (Genuine)',by:'M. Srinivas',at:'2025-04-20 02:10 PM',note:'Forwarded to District Officer'},
      {stage:'District Officer Approved & Assigned',by:'District Officer',at:'2025-04-21 11:30 AM',note:'Assigned to Roads & Infrastructure'},
      {stage:'Resolved',by:'District Officer',at:'2025-04-24 09:45 AM',note:'Surface patching completed'}
    ]
  },
  {
    id:'MA-2025-1047',
    name:'Ramesh Naidu',
    mobile:'9876543210',
    mandal:'Paderu (demo reference)',
    village:'Sample village A',
    category:'Drinking Water',
    title:'Water Shortage in Main Hamlet',
    description:'Community handpump and pipeline pressure drop affecting morning supply.',
    priority:'High',
    status:'In Progress',
    mandalStatus:'Genuine',
    forwardedToDistrict:true,
    mandalVerifiedBy:'S. Venkata Rao (Mandal Officer)',
    mandalVerifiedAt:'2025-04-22 01:15 PM',
    mandalRemarks:'Confirmed genuine; pump motor needs replacement.',
    districtDecision:'Approved',
    assignedDepartment:'Rural Water Supply',
    date:'2025-04-22',
    lat:18.09,
    lng:82.64,
    photo:'/images/alluri-hills.jpg',
    remarks:'Assigned to Rural Water Supply; field team replacing motor.',
    timeline:[
      {stage:'Submitted by Citizen',by:'Ramesh Naidu',at:'2025-04-22 09:10 AM',note:'Reported from Sample village A'},
      {stage:'Mandal Officer Verified (Genuine)',by:'S. Venkata Rao',at:'2025-04-22 01:15 PM',note:'Forwarded to District Officer'},
      {stage:'District Officer Approved & Assigned',by:'District Officer',at:'2025-04-22 05:00 PM',note:'Assigned to Rural Water Supply · Status: In Progress'}
    ]
  },
  {
    id:'MA-2025-1045',
    name:'G. Bhavani',
    mobile:'9848066778',
    mandal:'Kothapalli (demo reference)',
    village:'Sample village D',
    category:'Drainage Problems',
    title:'Stormwater Drain Blockage',
    description:'Blocked side drain causing waterlogging near weekly shandy ground.',
    priority:'Medium',
    status:'Department Assigned',
    mandalStatus:'Genuine',
    forwardedToDistrict:true,
    mandalVerifiedBy:'K. Prabhakar (Mandal Officer)',
    mandalVerifiedAt:'2025-04-21 03:45 PM',
    mandalRemarks:'Genuine blockage verified during mandal tour.',
    districtDecision:'Approved',
    assignedDepartment:'Panchayat Raj & Sanitation',
    date:'2025-04-21',
    lat:18.19,
    lng:82.52,
    photo:'/images/alluri-valley.jpg',
    remarks:'Approved and assigned to Panchayat Raj & Sanitation.',
    timeline:[
      {stage:'Submitted by Citizen',by:'G. Bhavani',at:'2025-04-21 10:00 AM',note:'Reported from Sample village D'},
      {stage:'Mandal Officer Verified (Genuine)',by:'K. Prabhakar',at:'2025-04-21 03:45 PM',note:'Forwarded to District Officer'},
      {stage:'District Officer Assigned Department',by:'District Officer',at:'2025-04-22 10:20 AM',note:'Assigned to Panchayat Raj & Sanitation'}
    ]
  },
  {
    id:'MA-DEMO-1042',
    name:'Demo Citizen',
    mobile:'9848077889',
    mandal:'Chintapalli (demo reference)',
    village:'Sample village C',
    category:'Healthcare Problems',
    title:'PHC Solar Backup Battery Issue',
    description:'Primary health sub-center backup inverter battery requires servicing.',
    priority:'Medium',
    status:'Pending Mandal Check',
    mandalStatus:'Pending',
    forwardedToDistrict:false,
    mandalVerifiedBy:'',
    mandalVerifiedAt:'',
    mandalRemarks:'',
    districtDecision:'Pending',
    assignedDepartment:'',
    date:'2025-04-19',
    lat:17.87,
    lng:82.35,
    photo:'/images/alluri-valley.jpg',
    remarks:'Waiting for Mandal Officer verification.',
    timeline:[
      {stage:'Submitted by Citizen',by:'Demo Citizen',at:'2025-04-19 02:00 PM',note:'Reported from Sample village C'}
    ]
  }
];

export const initialNotifications = [
  {
    id:'N-101',
    role:'officer',
    mandal:'Paderu (demo reference)',
    complaintId:'MA-2025-1051',
    title:'New citizen report in Paderu',
    message:'Lakshmi Devi reported "Culvert Damaged Near Village Entrance" in Chintalaveedhi.',
    time:'Today, 09:15 AM',
    read:false
  },
  {
    id:'N-102',
    role:'admin',
    mandal:'Paderu (demo reference)',
    complaintId:'MA-2025-1049',
    title:'Forwarded by Mandal Officer',
    message:'S. Venkata Rao verified MA-2025-1049 (Modapalli) as Genuine and forwarded it for action.',
    time:'Yesterday, 04:20 PM',
    read:false
  },
  {
    id:'N-103',
    role:'citizen',
    mandal:'Paderu (demo reference)',
    complaintId:'MA-2025-1047',
    title:'Department assigned: Rural Water Supply',
    message:'Your complaint MA-2025-1047 is approved and currently In Progress.',
    time:'22 Apr, 05:00 PM',
    read:false
  }
];

export const sidebarNav = [
  ['Home','home'],
  ['Dashboard','dashboard'],
  ['Mandals','mandals'],
  ['Villages','villages'],
  ['Report a Problem','report'],
  ['Track Complaint','track'],
  ['Problem Categories','categories'],
  ['District Map','map'],
  ['Development','development'],
  ['Government Schemes','schemes'],
  ['Emergency','emergency'],
  ['About District','about'],
  ['Contact','contact']
];

export const nav = [
  ['Dashboard','dashboard'],
  ['Mandals','mandals'],
  ['Villages','villages'],
  ['Public Problems','problems'],
  ['Problem Categories','categories'],
  ['Report a Problem','report'],
  ['Track Complaint','track'],
  ['District Map','map'],
  ['Development','development'],
  ['Government Schemes','schemes'],
  ['Education','education'],
  ['Healthcare','healthcare'],
  ['Agriculture','agriculture'],
  ['Roads & Infrastructure','roads'],
  ['Drinking Water','water'],
  ['Employment','employment'],
  ['Tourism','tourism'],
  ['Emergency','emergency'],
  ['About District','about'],
  ['Admin Demo','admin'],
  ['Login / Register','auth'],
  ['Contact','contact']
];

export const teluguNav = {
  'Home':'హోమ్',
  'Dashboard':'డ్యాష్‌బోర్డ్',
  'Mandals':'మండలాలు',
  'Villages':'గ్రామాలు',
  'Public Problems':'ప్రజా సమస్యలు',
  'Categories':'వర్గాలు',
  'Problem Categories':'సమస్యల వర్గాలు',
  'Report a Problem':'సమస్యను నివేదించండి',
  'Track Complaint':'ఫిర్యాదును ట్రాక్ చేయండి',
  'District Map':'జిల్లా మ్యాప్',
  'Problem Map':'సమస్యల మ్యాప్',
  'Development':'అభివృద్ధి',
  'Government Schemes':'ప్రభుత్వ పథకాలు',
  'Education':'విద్య',
  'Healthcare':'ఆరోగ్య సంరక్షణ',
  'Agriculture':'వ్యవసాయం',
  'Roads & Infrastructure':'రోడ్లు & మౌలిక సదుపాయాలు',
  'Drinking Water':'తాగునీరు',
  'Employment':'ఉపాధి',
  'Tourism':'పర్యాటకం',
  'Emergency':'అత్యవసర సమాచారం',
  'About District':'జిల్లా గురించి',
  'Admin Demo':'అడ్మిన్ డెమో',
  'Login / Register':'లాగిన్ / రిజిస్టర్',
  'Contact':'సంప్రదించండి'
};

export const authRoles = [
  {
    id:'citizen',
    label:'Citizen',
    teLabel:'పౌరుడు',
    tagline:'Report issues & track status',
    teTagline:'సమస్యలు నివేదించండి & స్థితి చూడండి',
    tone:'blue',
    demoName:'Ramesh Naidu (Demo)',
    demoEmail:'citizen@manaalluri.demo',
    demoMobile:'9876543210',
    demoMandal:'Araku Valley (demo reference)',
    demoVillage:'Sample village A'
  },
  {
    id:'officer',
    label:'Mandal Officer',
    teLabel:'మండల అధికారి',
    tagline:'Verify citizen problems & forward genuine ones',
    teTagline:'సమస్యలను పరిశీలించి జిల్లా అధికారికి పంపండి',
    tone:'amber',
    demoName:'S. Venkata Rao (Demo)',
    demoEmail:'officer@manaalluri.demo',
    demoMobile:'9876543220',
    demoMandal:'Paderu (demo reference)',
    demoDepartment:'Roads and Bridges'
  },
  {
    id:'admin',
    label:'District Officer',
    teLabel:'జిల్లా అధికారి',
    tagline:'Approve, assign departments & resolve problems',
    teTagline:'ఆమోదించి విభాగాలను కేటాయించి పరిష్కరించండి',
    tone:'green',
    demoName:'District Nodal Officer (Demo)',
    demoEmail:'district@manaalluri.demo',
    demoMobile:'9876543230',
    demoDesignation:'District Officer (Demo)',
    demoOffice:'Paderu Collectorate (Demo)'
  }
];

export const categoryChartData = [
  {name:'Roads',value:720,color:'#1e78e8',key:'roads'},
  {name:'Water',value:580,color:'#ff7b1c',key:'water'},
  {name:'Electricity',value:472,color:'#8fd12b',key:'electricity'},
  {name:'Health',value:398,color:'#f44b8a',key:'health'},
  {name:'Education',value:365,color:'#29b6f6',key:'education'},
  {name:'Others',value:312,color:'#ffc107',key:'others'}
];

export const monthlyTrendData = [
  {month:'Jan',reported:720,resolved:610},
  {month:'Feb',reported:820,resolved:680},
  {month:'Mar',reported:750,resolved:620},
  {month:'Apr',reported:680,resolved:590}
];

export const mandalStatsData = [
  {name:'Paderu',count:520,region:'Central',gradient:'linear-gradient(90deg,#1a78e6,#40b3ff)'},
  {name:'Araku',count:480,region:'North',gradient:'linear-gradient(90deg,#1ab7d9,#54d8f2)'},
  {name:'Kothapalli',count:420,region:'Central',gradient:'linear-gradient(90deg,#f5b418,#f9d14a)'},
  {name:'Chintapalli',count:380,region:'South',gradient:'linear-gradient(90deg,#f2711c,#ffa347)'},
  {name:'Munchangi',count:320,region:'North',gradient:'linear-gradient(90deg,#9b4dca,#c278e8)'}
];

export const quickServicesList = [
  {id:'bus',title:'Bus Services',teTitle:'బస్సు సేవలు',tone:'sky',target:'roads'},
  {id:'agri',title:'Agriculture Services',teTitle:'వ్యవసాయ సేవలు',tone:'mint',target:'agriculture'},
  {id:'village',title:'Village Services',teTitle:'గ్రామ సేవలు',tone:'peach',target:'villages'},
  {id:'ration',title:'Ration Card Services',teTitle:'రేషన్ కార్డ్ సేవలు',tone:'lilac',target:'categories'},
  {id:'citizen',title:'Citizen Services',teTitle:'పౌర సేవలు',tone:'aqua',target:'dashboard'},
  {id:'waste',title:'Waste Management',teTitle:'పారిశుధ్య సేవలు',tone:'lime',target:'problems'},
  {id:'grievance',title:'Grievance Portal',teTitle:'ఫిర్యాదుల వేదిక',tone:'rose',target:'report'},
  {id:'schemes',title:'Schemes & Benefits',teTitle:'పథకాలు & ప్రయోజనాలు',tone:'blue',target:'schemes'},
  {id:'info',title:'District Information',teTitle:'జిల్లా సమాచారం',tone:'lavender',target:'about'},
  {id:'maps',title:'Maps & Resources',teTitle:'మ్యాప్స్ & వనరులు',tone:'emerald',target:'map'}
];

export const latestUpdatesList = [
  {title:'Mana Alluri Portal Launched Successfully!',date:'08 Dec 2026',dot:'#1ea351',target:'about'},
  {title:'New Bus Timings for All Mandals',date:'01 Dec 2026',dot:'#1d73e8',target:'roads'},
  {title:'Rythu Bharosa Scheme Details',date:'28 Nov 2026',dot:'#f5821f',target:'schemes'},
  {title:'Grievance Redressal Helpline: 1967',date:'25 Nov 2026',dot:'#8748d8',target:'emergency'}
];

export const popularSchemesList = [
  {id:'rythu',title:'Rythu Bharosa Scheme',teTitle:'రైతు భరోసా పథకం',bg:'linear-gradient(135deg,#e2f5df,#c5ebc0)',accent:'#288c38'},
  {id:'aasara',title:'Aasara Pension',teTitle:'ఆసరా పెన్షన్',bg:'linear-gradient(135deg,#fce9d8,#f8d0af)',accent:'#d66b1d'},
  {id:'indiramma',title:'Indiramma Illu',teTitle:'ఇందిరమ్మ ఇల్లు',bg:'linear-gradient(135deg,#e6f2fe,#c5e0fc)',accent:'#1f6fd6'},
  {id:'vidya',title:'Vidya Deevena',teTitle:'విద్యా దీవెన',bg:'linear-gradient(135deg,#e5f7f3,#c3ece2)',accent:'#15846e'}
];
