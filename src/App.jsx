import { useState, useEffect, useRef, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const BOOKS = [
  { id:1, title:"Mindanao: Land of Promise", author:"Jose Arcilla", year:2019, collection:"Mindanaoan", type:"Book", subject:"History", available:true, trending:true, cover:"#8B4513", desc:"A comprehensive exploration of Mindanao's rich cultural and historical tapestry, tracing centuries of civilization across the island." },
  { id:2, title:"Lumad Traditions of the South", author:"Maria Santos", year:2021, collection:"Local Heritage", type:"Book", subject:"Anthropology", available:true, trending:true, cover:"#5C8A3C", desc:"Documenting the living traditions of indigenous communities across Southern Philippines with field research spanning seven provinces." },
  { id:3, title:"Research Methods in Social Sciences", author:"Dr. Ramon Cruz", year:2022, collection:"Research Materials", type:"Book", subject:"Research", available:false, trending:false, cover:"#2E5FA3", desc:"A foundational guide to qualitative and quantitative research methodologies for graduate and undergraduate students." },
  { id:4, title:"Davao: City of Peace", author:"Elena Reyes", year:2020, collection:"Mindanaoan", type:"Book", subject:"Culture", available:true, trending:true, cover:"#7B3A6B", desc:"Chronicles the transformation of Davao City into a model of multicultural harmony and sustainable urban development." },
  { id:5, title:"Philippine Digital Archives Vol. 1", author:"Archives Committee", year:2023, collection:"Digital Archives", type:"E-book", subject:"History", available:true, trending:false, cover:"#3A7D8C", desc:"Digitized primary documents from the Philippine colonial era, fully searchable and indexed by region and period." },
  { id:6, title:"Botanical Wonders of Mindanao", author:"Dr. Luis Tan", year:2018, collection:"Local Heritage", type:"Book", subject:"Science", available:true, trending:false, cover:"#4A7C59", desc:"A photographic survey of endemic flora across Mindanao's diverse ecosystems, with detailed taxonomic notes." },
  { id:7, title:"Journal of Mindanao Studies Vol.12", author:"USEP Research", year:2024, collection:"Academic Journals", type:"Journal", subject:"Research", available:true, trending:true, cover:"#1A5276", desc:"Peer-reviewed research covering social, cultural, and environmental dimensions of Mindanao across twelve disciplines." },
  { id:8, title:"Indigenous Music of the Philippines", author:"Amara Dizon", year:2022, collection:"Multimedia Resources", type:"Multimedia", subject:"Music", available:true, trending:false, cover:"#7D4E1F", desc:"Audio recordings and notation of traditional music from across the archipelago, with cultural context essays." },
  { id:9, title:"Rare Manuscripts of Sulu", author:"Historical Society", year:1950, collection:"Rare Books", type:"Rare", subject:"History", available:false, trending:false, cover:"#5C4A3A", desc:"Facsimile reproductions of 18th century Sulu court manuscripts with annotated translations by leading scholars." },
  { id:10, title:"E-Learning in the 21st Century", author:"Prof. Ana Domingo", year:2023, collection:"Research Materials", type:"E-book", subject:"Education", available:true, trending:true, cover:"#2C5F8A", desc:"Strategies for integrating educational technology in higher education settings, with case studies from Southeast Asia." },
  { id:11, title:"Maranao Okir Patterns", author:"Cultural Center", year:2020, collection:"Local Heritage", type:"Book", subject:"Art", available:true, trending:false, cover:"#8C3A3A", desc:"A visual catalog of traditional Maranao geometric art and its symbolic meanings across generations of craftspeople." },
  { id:12, title:"Climate Change in Southeast Asia", author:"Dr. Patricia Lim", year:2024, collection:"Research Materials", type:"Journal", subject:"Science", available:true, trending:true, cover:"#2D7D5A", desc:"Environmental research examining climate impacts across the Southeast Asian region with policy recommendations." },
];

const RESOURCES = [
  { id:1, type:"Research Article", title:"The Sociolinguistics of Bisaya in Urban Mindanao", author:"Dr. Celeste Gomez", year:2023, tags:["Linguistics","Culture","Mindanao"], preview:"An examination of how Bisaya language patterns shift in urban versus rural contexts across Mindanao..." },
  { id:2, type:"Open Educational Resource", title:"Introduction to Archival Science", author:"Library Consortium", year:2022, tags:["Archives","Library Science","Methodology"], preview:"A comprehensive open-access curriculum for students learning the fundamentals of archival management..." },
  { id:3, type:"Digital Library Entry", title:"Mindanao Ethnographic Database", author:"Kahumkom Archives", year:2024, tags:["Ethnography","Database","Heritage"], preview:"Searchable database of ethnographic records covering 47 indigenous groups across Mindanao..." },
  { id:4, type:"Study Guide", title:"APA 7th Edition Citation Guide", author:"Reference Services", year:2023, tags:["Citations","APA","Academic Writing"], preview:"Step-by-step instructions for citing books, journals, websites, and multimedia in APA 7th Edition format..." },
  { id:5, type:"Research Article", title:"Biodiversity Hotspots of Mount Apo", author:"Dr. Ramon Vidal", year:2023, tags:["Biology","Environment","Mindanao"], preview:"Field research documenting over 300 endemic species in the Mount Apo natural park ecosystem..." },
  { id:6, type:"Study Guide", title:"Thesis Writing for Social Sciences", author:"Graduate School Office", year:2024, tags:["Thesis","Research","Guide"], preview:"A practical guide covering topic selection, research design, data collection, and academic writing for thesis..." },
];

const LIBRARY_TOUR = [
  { id: 1, title: "Main Entrance", desc: "Welcome area and information desk.", image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da", },
  { id: 2, title: "Reading Area", desc: "Quiet reading spaces for students.", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794", },
  { id: 3, title: "Digital Resources Room", desc: "Access computers and online databases.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085", },
  { id: 4, title: "Archives Section", desc: "Historical collections and rare books.", image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66", },
];

const ANNOUNCEMENTS = [
  { id:1, title:"Library Hours Extended During Finals Week", date:"June 2, 2025", desc:"Kahumkom Library will be open until 11:00 PM from June 9–20 to support students during the final examination period. All floors will be accessible.", priority:"Important", icon:"clock" },
  { id:2, title:"New Arrivals: Mindanaoan Heritage Collection", date:"May 28, 2025", desc:"We have added 45 new titles to our Mindanaoan Heritage Collection, including rare first-edition publications sourced from local authors and publishers.", priority:"New", icon:"book-open" },
  { id:3, title:"Research Writing Workshop — June 14", date:"May 25, 2025", desc:"Join our Research Writing Workshop on June 14, 9AM–12PM in Room 201. Limited to 30 participants. Registration now open through the Events section.", priority:"Event", icon:"calendar" },
  { id:4, title:"OPAC System Upgrade Complete", date:"May 20, 2025", desc:"Our Online Public Access Catalog has been upgraded with improved search speed, new filter options, and a redesigned interface for easier navigation.", priority:"New", icon:"layers" },
  { id:5, title:"Digital Resources Access During Maintenance", date:"May 15, 2025", desc:"E-journal subscriptions may experience brief interruptions on June 7, 2:00–4:00 AM for scheduled server maintenance. We apologize for the inconvenience.", priority:"Important", icon:"alert-triangle" },
];

const EVENTS_DATA = [
  { id:1, title:"Research Writing Workshop", date:"June 14, 2025", time:"9:00 AM – 12:00 PM", type:"Workshop", location:"Room 201", seats:30, registered:22, color:"#C2612A", desc:"Learn the fundamentals of academic research writing with expert facilitators." },
  { id:2, title:"Mindanaoan Heritage Book Fair", date:"June 21, 2025", time:"8:00 AM – 5:00 PM", type:"Book Fair", location:"Library Atrium", seats:200, registered:145, color:"#7B4A1E", desc:"Discover rare and contemporary works celebrating Mindanao's cultural richness." },
  { id:3, title:"Digital Literacy Seminar", date:"June 28, 2025", time:"1:00 PM – 4:00 PM", type:"Seminar", location:"Digital Lab", seats:40, registered:31, color:"#1F618D", desc:"Build essential skills for navigating online databases and digital archives." },
  { id:4, title:"Library Orientation for Freshmen", date:"July 5, 2025", time:"10:00 AM – 11:30 AM", type:"Orientation", location:"Auditorium", seats:150, registered:88, color:"#2C7744", desc:"A guided introduction to library services and collections for incoming students." },
];

const SERVICES_DATA = [
  { id:1, title:"How to Borrow Books", icon:"book-open", steps:["Log in to your Library Card account","Search for your desired book using OPAC","Note the call number and shelf location","Bring your library card to the circulation desk","Loan period is 7 days, renewable online"], color:"#C2612A" },
  { id:2, title:"Reserve a Study Space", icon:"layout", steps:["Visit the Spaces section in your account","Choose from Individual Pods, Group Rooms, or Silent Zones","Select your preferred date and time slot","Confirm your reservation via email link","Present your library card upon arrival"], color:"#7B4A1E" },
  { id:3, title:"Access E-Resources", icon:"monitor", steps:["Log in with your student credentials","Navigate to the Digital Collections tab","Browse or search for e-books and journals","Click 'Access Online' for instant reading","Use off-campus access via the library VPN"], color:"#1F618D" },
  { id:4, title:"Use the OPAC", icon:"search", steps:["Click the OPAC button on the homepage","Type your search term in the smart search bar","Filter by collection, type, or subject","View book details and availability status","Click 'Request' to place a hold or borrow"], color:"#2C7744" },
  { id:5, title:"Request Research Help", icon:"users", steps:["Go to Services > Research Assistance","Fill out the Research Consultation form","Choose your subject area and topic","A librarian will contact you within 24 hours","Sessions available in-person or via video call"], color:"#8B4513" },
  { id:6, title:"Join Events & Workshops", icon:"calendar", steps:["Browse the Events section for upcoming activities","Click the event you want to attend","Fill in the registration form","Receive confirmation in your email","Add the event to your calendar and attend!"], color:"#6A3CAA" },
];

const COLLECTIONS_DATA = [
  { name:"Local Heritage Collection", count:"1,240", color:"#C2612A", bg:"#7B4A1E", desc:"Preserving the cultural legacy of our local community through historical documents, photographs, and oral histories.", tags:["History","Culture","Photography"], icon:"map-pin" },
  { name:"Mindanaoan Collection", count:"890", color:"#D4903C", bg:"#8B5E2A", desc:"Celebrating the diverse cultures and stories of Mindanao, featuring academic works and community publications.", tags:["Mindanao","Indigenous","Literature"], icon:"globe" },
  { name:"Digital Archives", count:"3,400", color:"#1F618D", bg:"#154360", desc:"Digitized documents, photographs, and records from the colonial period to the present, fully searchable online.", tags:["Digital","Archives","History"], icon:"archive" },
  { name:"Rare Books", count:"156", color:"#5C2D0E", bg:"#3D1F0A", desc:"Precious manuscripts, first editions, and rare publications held in controlled environments. Viewing by appointment only.", tags:["Manuscripts","First Editions","Special"], icon:"bookmark" },
  { name:"E-books & Journals", count:"5,800", color:"#2C7744", bg:"#1D4D2E", desc:"Thousands of e-books and peer-reviewed journals for instant digital access. Off-campus access via library VPN.", tags:["Online","Journals","E-books"], icon:"monitor" },
  { name:"Multimedia Resources", count:"620", color:"#6A3CAA", bg:"#4A2880", desc:"Audio recordings, video documentaries, educational films, and interactive multimedia materials for research.", tags:["Audio","Video","Interactive"], icon:"play-circle" },
  { name:"Research Materials", count:"2,100", color:"#8B4513", bg:"#5C2D0E", desc:"Comprehensive academic resources including theses, dissertations, and conference papers from regional institutions.", tags:["Theses","Research","Academic"], icon:"file-text" },
  { name:"Fiction & Literature", count:"3,200", color:"#B03A2E", bg:"#7B2712", desc:"A vibrant collection of local and international fiction, poetry, and literary works celebrating storytelling.", tags:["Fiction","Poetry","Literature"], icon:"feather"},
];




// ─── SVG ICON SYSTEM ─────────────────────────────────────────────────────────
function Icon({ name, size = 18, color = "currentColor", strokeWidth = 1.75 }) {
  const paths = {
    home: <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></>,
    search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></>,
    bookmark: <><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></>,
    "book-open": <><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    sun: <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    moon: <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
    layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    archive: <><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    "alert-triangle": <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    monitor: <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    "file-text": <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
    feather: <><path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></>,
    "play-circle": <><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></>,
    "map-pin": <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
    layout: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></>,
    users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    "x": <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    "chevron-right": <><polyline points="9 18 15 12 9 6"/></>,
    "chevron-down": <><polyline points="6 9 12 15 18 9"/></>,
    "chevron-up": <><polyline points="18 15 12 9 6 15"/></>,
    "external-link": <><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    "trending-up": <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    star: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
    "sort-asc": <><path d="M11 11H3"/><path d="M15 7H3"/><path d="M7 15H3"/><path d="M17 3l4 4-4 4"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    "book": <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>,
    "cpu": <><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>,
    "video": <><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></>,
    "database": <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>,
    "info": <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    "check-circle": <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    "mail": <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    "menu": <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    "log-in": <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>,
    "image": <><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></>,
    "grid": <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || paths["book"]}
    </svg>
  );
}

// ─── AI RESPONSES ──────────────────────────────────────────────────────────
function getAIResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes("hello") || m.includes("hi")) return "Hello! I'm Kahu, your AI library assistant. I can help you find books, navigate collections, explain services, or answer any library question. What can I help you with today?";
  if (m.includes("mindanao") || m.includes("heritage") || m.includes("lumad")) return "Our Mindanaoan Collection features titles like 'Mindanao: Land of Promise', 'Davao: City of Peace', and 'Lumad Traditions of the South'. Head to the Catalog and filter by 'Mindanaoan Collection' to see all items!";
  if (m.includes("journal") || m.includes("academic")) return "Our Academic Journals section includes peer-reviewed publications like the Journal of Mindanao Studies. Most are available online — just log in with your library card to access them!";
  if (m.includes("ebook") || m.includes("e-book") || m.includes("digital")) return "E-books are available 24/7! Go to Catalog and filter by Type: E-book, or visit the E-books & Journals collection. You can read on any device. Off-campus? Use the library VPN for seamless access.";
  if (m.includes("borrow") || m.includes("loan")) return "Borrowing is easy: 1) Search for your book in the Catalog, 2) Note the call number, 3) Visit the circulation desk with your library card. Loan period is 7 days, renewable online up to 2 times.";
  if (m.includes("hour") || m.includes("open") || m.includes("time")) return "Library hours: Monday–Friday 7:00 AM – 9:00 PM, Saturday 8:00 AM – 5:00 PM, Sunday 10:00 AM – 4:00 PM. Digital resources are available 24/7!";
  if (m.includes("research") || m.includes("help")) return "For research assistance, our librarians can help with database searches, citations, and finding credible sources. Visit Services and click 'Request Research Help' to schedule an appointment — in-person or online!";
  if (m.includes("book") || m.includes("find") || m.includes("search")) return "You can search our entire collection using the Catalog. Try filtering by collection, material type, or subject. I can also recommend specific titles if you tell me your topic!";
  return "That's a great question! Could you be a bit more specific? I'm here to help with finding books, library services, events, digital resources, and anything else about Kahumkom Library. Just ask!";
}



// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function KahumkomLibrary() {
  const [dark, setDark] = useState(false);
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [bookmarks, setBookmarks] = useState([3, 7]);
  const [savedCollections, setSavedCollections] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [regDone, setRegDone] = useState(false);
  const [regForm, setRegForm] = useState({ name:"", email:"", dept:"" });
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ from:"ai", text:"Hello! I'm Kahu, your AI Library Assistant. Ask me anything about Kahumkom Library — finding books, services, events, and more!" }]);
  const [chatInput, setChatInput] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ id:"", pin:"" });
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogFilter, setCatalogFilter] = useState("All");
  const [catalogType, setCatalogType] = useState("All");
  const [catalogSort, setCatalogSort] = useState("title");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [homeSearch, setHomeSearch] = useState("");
  const [notification, setNotification] = useState(null);
  const [expandedAnn, setExpandedAnn] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [resourceSearch, setResourceSearch] = useState("");
  const [serviceWizard, setServiceWizard] = useState(null); // { serviceId, currentStep, formData, done }
  const [bookmarkTab, setBookmarkTab] = useState("books"); // "books" | "collections"
  const chatEndRef = useRef(null);

  useEffect(() => { if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior:"smooth" }); }, [messages]);
  useEffect(() => { if (notification) { const t = setTimeout(() => setNotification(null), 3000); return () => clearTimeout(t); } }, [notification]);

  const d = dark;
  const t = {
    bg: d ? "#1A1008" : "#F5ECD7",
    surface: d ? "#251608" : "#FDF6EC",
    surface2: d ? "#2E1C0A" : "#F0E2C8",
    sidebar: d ? "#1E1205" : "#3D1F0A",
    sidebarText: "#F5ECD7",
    sidebarMuted: d ? "rgba(245,236,215,0.45)" : "rgba(245,236,215,0.55)",
    sidebarHover: d ? "rgba(212,144,60,0.15)" : "rgba(245,236,215,0.1)",
    sidebarActive: "rgba(212,144,60,0.25)",
    sidebarActiveBorder: "#D4903C",
    text: d ? "#F5ECD7" : "#1A0B00",
    textSec: d ? "#C4A882" : "#6B3F1A",
    textMut: d ? "#8A6B4A" : "#9B7050",
    border: d ? "rgba(212,144,60,0.12)" : "rgba(194,97,42,0.15)",
    accent: "#D4903C",
    accentDark: "#C2612A",
    cardBg: d ? "#2A1A08" : "#FDF6EC",
    cardBorder: d ? "rgba(212,144,60,0.1)" : "rgba(194,97,42,0.14)",
    inputBg: d ? "#1E1205" : "#F5ECD7",
    inputBorder: d ? "rgba(212,144,60,0.2)" : "rgba(194,97,42,0.25)",
    heroBg: d ? "linear-gradient(135deg,#1A0B00 0%,#2E1C0A 50%,#3D2010 100%)" : "linear-gradient(135deg,#3D1F0A 0%,#5C2D0E 40%,#7B4A1E 100%)",
    announceBg: d ? "#1F1208" : "#FFF8EE",
    priorityColors: { "New": ["#2C7744","#E8F5E9"], "Important": ["#C2612A","#FFF3E0"], "Event": ["#1F618D","#E3F2FD"] },
  };

  function toggleBookmark(id) {
    const had = bookmarks.includes(id);
    setBookmarks(b => had ? b.filter(x=>x!==id) : [...b, id]);
    setNotification(had ? "Removed from bookmarks" : "Saved to bookmarks");
  }

  function toggleCollectionBookmark(name) {
    const exists = savedCollections.includes(name);
    if (exists) {
      setSavedCollections((prev) => prev.filter((item) => item !== name));
      setNotification("Collection removed from bookmarks");
    } else {
      setSavedCollections((prev) => [...prev, name]);
      // Also bookmark all books in this collection
      const collectionBooks = BOOKS.filter(b => b.collection === name).map(b => b.id);
      setBookmarks(prev => {
        const merged = [...new Set([...prev, ...collectionBooks])];
        return merged;
      });
      setNotification(`Collection saved! ${collectionBooks.length} book(s) added to bookmarks.`);
    }
  }

  function sendChat(text) {
    const msg = text || chatInput;
    if (!msg.trim()) return;
    setMessages(m => [...m, { from:"user", text:msg }]);
    setChatInput("");
    setTimeout(() => setMessages(m => [...m, { from:"ai", text:getAIResponse(msg) }]), 700);
  }

  function handleLogin(e) {
    e.preventDefault();
    if (loginForm.id && loginForm.pin) { setLoggedIn(true); setLoginOpen(false); setNotification("Welcome back! You are now logged in."); }
  }

  function handleRegister(e) { e.preventDefault(); setRegDone(true); setNotification("Registration confirmed! Check your email."); }

  function handleHomeSearch(e) {
    e.preventDefault();
    if (homeSearch.trim()) { setCatalogSearch(homeSearch); setPage("catalog"); }
  }

  function handleCatalogSearchChange(val) {
    setCatalogSearch(val);
    if (val.length > 1) {
      const s = BOOKS.filter(b => b.title.toLowerCase().includes(val.toLowerCase()) || b.author.toLowerCase().includes(val.toLowerCase())).slice(0,5);
      setSuggestions(s);
      setShowSuggestions(true);
    } else { setSuggestions([]); setShowSuggestions(false); }
  }

  

  const filteredBooks = BOOKS.filter(b => {
    const q = catalogSearch.toLowerCase();
    const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.subject.toLowerCase().includes(q) || b.collection.toLowerCase().includes(q);
    const matchC = catalogFilter === "All" || b.collection === catalogFilter;
    const matchT = catalogType === "All" || b.type === catalogType;
    return matchQ && matchC && matchT;
  }).sort((a,b) => catalogSort === "year" ? b.year - a.year : catalogSort === "author" ? a.author.localeCompare(b.author) : a.title.localeCompare(b.title));

  const filteredResources = RESOURCES.filter((resource) => {
  const q = resourceSearch.toLowerCase();

    return (
      resource.title.toLowerCase().includes(q) ||
      resource.author.toLowerCase().includes(q) ||
      resource.type.toLowerCase().includes(q) ||
      resource.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  const collections = ["All","Local Heritage","Mindanaoan","Digital Archives","Rare Books","Academic Journals","Multimedia Resources","Research Materials"];
  const types = ["All","Book","E-book","Journal","Multimedia","Rare"];

  // ── STYLES ────────────────────────────────────────────────────────────────
  const S = {
    app: { display:"flex", height:"100vh", width:"100vw", overflow:"hidden", background:t.bg, fontFamily:"'Lora', 'Georgia', serif", color:t.text, transition:"background 0.3s, color 0.3s" },
    sidebar: { width: sidebarOpen ? 220 : 64, background:t.sidebar, transition:"width 0.3s cubic-bezier(.4,0,.2,1)", flexShrink:0, display:"flex", flexDirection:"column", height:"100vh", overflowX:"hidden", overflowY:"auto", zIndex:50 },
    sidebarLogo: { padding: sidebarOpen ? "20px 20px 16px" : "20px 0 16px", display:"flex", alignItems:"center", gap:10, justifyContent: sidebarOpen ? "flex-start" : "center", borderBottom:`1px solid rgba(245,236,215,0.08)`, minHeight:72 },
    sidebarNav: { flex:1, padding:"12px 8px", display:"flex", flexDirection:"column", gap:2 },
    sidebarItem: (active) => ({ display:"flex", alignItems:"center", gap:12, padding: sidebarOpen ? "10px 14px" : "10px 0", justifyContent: sidebarOpen ? "flex-start" : "center", borderRadius:10, cursor:"pointer", transition:"all 0.15s", background: active ? t.sidebarActive : "transparent", borderLeft: active ? `3px solid ${t.sidebarActiveBorder}` : "3px solid transparent", color: active ? "#F5ECD7" : t.sidebarMuted, marginBottom:1 }),
    sidebarLabel: { fontSize:13.5, fontWeight:active=>active?600:400, fontFamily:"'Nunito Sans','Arial',sans-serif", whiteSpace:"nowrap", overflow:"hidden" },
    sidebarBottom: { padding:"12px 8px 20px", borderTop:`1px solid rgba(245,236,215,0.08)`, display:"flex", flexDirection:"column", gap:2 },
    main: { flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 },
    topbar: { background: d ? "#1E1205" : "#FDF6EC", borderBottom:`1px solid ${t.border}`, padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:60, flexShrink:0, zIndex:40 },
    content: { flex:1, overflowY:"auto", overflowX:"hidden" },
    hero: { background:t.heroBg, padding:"52px 40px 44px", position:"relative", overflow:"hidden" },
    heroSearch: { maxWidth:640, margin:"24px auto 0", position:"relative" },
    heroSearchInput: { width:"100%", padding:"16px 130px 16px 52px", borderRadius:50, border:"none", background: d ? "rgba(245,236,215,0.12)" : "rgba(255,255,255,0.9)", fontSize:15, fontFamily:"'Nunito Sans','Arial',sans-serif", outline:"none", color: d ? "#F5ECD7" : "#1A0B00", boxSizing:"border-box", backdropFilter:"blur(8px)" },
    card: { background:t.cardBg, border:`1px solid ${t.cardBorder}`, borderRadius:14, overflow:"hidden", transition:"transform 0.2s, box-shadow 0.2s", cursor:"pointer" },
    input: { width:"100%", padding:"10px 14px", borderRadius:10, border:`1.5px solid ${t.inputBorder}`, background:t.inputBg, fontSize:14, fontFamily:"'Nunito Sans','Arial',sans-serif", outline:"none", boxSizing:"border-box", color:t.text, marginBottom:"1rem" },
    badge: (c,bg) => ({ display:"inline-block", padding:"3px 10px", borderRadius:20, fontSize:11.5, background:bg, color:c, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, marginRight:4, marginBottom:4 }),
    btn: (v="primary") => ({ padding: v==="sm" ? "6px 14px" : "10px 22px", borderRadius:20, border: v==="outline" ? `1.5px solid ${t.accentDark}` : "none", background: v==="outline" ? "transparent" : v==="ghost" ? "transparent" : `linear-gradient(135deg,${t.accent},${t.accentDark})`, color: v==="outline" || v==="ghost" ? t.accentDark : "#fff", fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, cursor:"pointer", fontSize: v==="sm" ? 12 : 14, transition:"all 0.2s" }),
    tag: { display:"inline-block", padding:"4px 12px", borderRadius:20, background: d ? "rgba(212,144,60,0.12)" : "rgba(194,97,42,0.1)", color:t.textSec, fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", cursor:"pointer", border:`1px solid ${t.border}`, margin:"0 4px 4px 0", transition:"all 0.15s" },
    sectionTitle: { fontSize:22, color:t.text, fontFamily:"'Lora','Georgia',serif", fontWeight:700, marginBottom:4 },
    sectionSub: { color:t.textSec, fontSize:14, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:20 },
    modal: { position:"fixed", inset:0, background:"rgba(26,11,0,0.75)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center", padding:"1rem" },
    modalBox: { background:t.surface, borderRadius:20, padding:"2rem", maxWidth:540, width:"100%", maxHeight:"90vh", overflowY:"auto", position:"relative", border:`1px solid ${t.cardBorder}` },
    chatWidget: { position:"fixed", bottom:24, right:24, zIndex:200 },
    chatBubble: { width:54, height:54, borderRadius:"50%", background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", boxShadow:"0 4px 20px rgba(194,97,42,0.4)", border:"none" },
    chatWindow: { position:"absolute", bottom:66, right:0, width:340, background:t.surface, borderRadius:18, boxShadow:`0 8px 40px rgba(0,0,0,${d?0.5:0.2})`, border:`1px solid ${t.cardBorder}`, overflow:"hidden" },
    chatHeader: { background:t.sidebar, padding:"14px 16px", display:"flex", alignItems:"center", justifyContent:"space-between" },
    chatMessages: { height:280, overflowY:"auto", padding:"1rem", display:"flex", flexDirection:"column", gap:"0.6rem" },
    chatMsg: (from) => ({ maxWidth:"82%", padding:"9px 13px", borderRadius: from==="ai" ? "16px 16px 16px 4px" : "16px 16px 4px 16px", background: from==="ai" ? t.surface2 : `linear-gradient(135deg,${t.accent},${t.accentDark})`, color: from==="ai" ? t.text : "#fff", fontSize:13, fontFamily:"'Nunito Sans','Arial',sans-serif", alignSelf: from==="ai" ? "flex-start" : "flex-end", lineHeight:1.55 }),
    notif: { position:"fixed", top:70, right:24, background:t.sidebar, color:"#F5ECD7", padding:"11px 18px", borderRadius:10, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, zIndex:400, boxShadow:"0 4px 20px rgba(0,0,0,0.3)", borderLeft:`3px solid ${t.accent}` },
  };

  const navItems = [
    { id:"home", label:"Home", icon:"home" },
    { id:"catalog", label:"Catalog", icon:"search" },
    { id:"collections", label:"Collections", icon:"layers" },
    { id:"bookmarks", label:"Bookmarks", icon:"bookmark" },
    { id:"resources", label:"Resources", icon:"file-text" },
    { id: "tour", label: "Library Tour", icon: "video" },
    { id:"announcements", label:"Announcements", icon:"bell" },
    { id:"events", label:"Events", icon:"calendar" },
    { id:"services", label:"Services", icon:"grid" },
  ];

  // ── IMAGE PLACEHOLDER ────────────────────────────────────────────────────
  function ImgPlaceholder({ src, width="100%", height=180, label, color="#7B4A1E" }) {
    return (
      <div style={{ width, height, background:`${color}22`, border:`1.5px dashed ${color}55`, borderRadius:12, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", overflow:"hidden", flexShrink:0 }}>
        <Icon name="image" size={28} color={`${color}88`} />
        <div style={{ fontSize:11, color:`${color}88`, fontFamily:"'Nunito Sans','Arial',sans-serif", marginTop:6, textAlign:"center", padding:"0 8px" }}>{src}</div>
      </div>
    );
  }

  // ── BOOK CARD ────────────────────────────────────────────────────────────
  function BookCard({ book }) {
    const saved = bookmarks.includes(book.id);
    return (
      <div style={S.card}
        onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 8px 28px rgba(0,0,0,${d?0.35:0.14})`;}}
        onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
        <div style={{ background:book.cover, height:130, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
          <Icon name="book-open" size={36} color="rgba(255,255,255,0.4)" />
          <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, background:"linear-gradient(to bottom,transparent 40%,rgba(0,0,0,0.45))" }} />
          {book.trending && <div style={{ position:"absolute", top:8, left:8, background:"#D4903C", color:"#fff", fontSize:10, padding:"3px 8px", borderRadius:8, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:800, letterSpacing:0.5 }}>TRENDING</div>}
          <button onClick={e=>{e.stopPropagation();toggleBookmark(book.id);}}
            style={{ position:"absolute", top:8, right:8, background: saved ? "#D4903C" : "rgba(0,0,0,0.35)", border:"none", borderRadius:"50%", width:30, height:30, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Icon name="bookmark" size={14} color="#fff" strokeWidth={saved?2.5:1.75} />
          </button>
          <div style={{ position:"absolute", bottom:8, left:10, right:10 }}>
            <div style={{ color:"rgba(255,255,255,0.85)", fontSize:9, fontFamily:"'Nunito Sans','Arial',sans-serif", letterSpacing:1, textTransform:"uppercase" }}>{book.collection}</div>
          </div>
        </div>
        <div style={{ padding:"12px 14px" }} onClick={()=>setSelectedBook(book)}>
          <div style={{ fontSize:14, fontWeight:700, color:t.text, fontFamily:"'Lora','Georgia',serif", lineHeight:1.35, marginBottom:4 }}>{book.title}</div>
          <div style={{ fontSize:12, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:8 }}>{book.author} · {book.year}</div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={S.badge(book.available?"#2C7744":"#8B0000", book.available?(d?"rgba(44,119,68,0.2)":"#E8F5E9"):(d?"rgba(139,0,0,0.2)":"#FFEBEE"))}>
              {book.available ? "Available" : "On Loan"}
            </span>
            <span style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{book.type}</span>
          </div>
        </div>
      </div>
    );
  }

  // ── PAGES ────────────────────────────────────────────────────────────────
  function HomePage() {
    return (
      <div>
        <div style={S.hero}>
          <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle at 15% 85%,rgba(212,144,60,0.18) 0%,transparent 45%),radial-gradient(circle at 85% 15%,rgba(194,97,42,0.12) 0%,transparent 45%)", pointerEvents:"none" }} />
          <div style={{ maxWidth:860, margin:"0 auto", textAlign:"center", position:"relative" }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(212,144,60,0.2)", border:"1px solid rgba(212,144,60,0.35)", borderRadius:20, padding:"5px 16px", marginBottom:16, color:"#D4903C", fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", letterSpacing:1.5, textTransform:"uppercase" }}>
              <Icon name="star" size={13} color="#D4903C" />
              Welcome to Kahumkom Library
            </div>
            <h1 style={{ fontSize:"clamp(1.9rem,4vw,3rem)", color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontWeight:700, lineHeight:1.25, marginBottom:12 }}>
              Your Gateway to<br /><span style={{ color:"#D4903C" }}>Knowledge & Discovery</span>
            </h1>
            <p style={{ fontSize:15, color:"rgba(245,236,215,0.75)", fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:0 }}>
              Explore thousands of resources, connect with ideas, and ignite your curiosity
            </p>
            <form onSubmit={handleHomeSearch} style={S.heroSearch}>
              <div style={{ position:"absolute", left:18, top:"50%", transform:"translateY(-50%)" }}>
                <Icon name="search" size={18} color={d?"rgba(245,236,215,0.5)":"#7B4A1E"} />
              </div>
              <input style={S.heroSearchInput} placeholder="Search books, journals, authors, subjects..."
                value={homeSearch} onChange={e=>setHomeSearch(e.target.value)} />
              <button type="submit" style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", padding:"9px 22px", borderRadius:40, background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, color:"#fff", border:"none", fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, cursor:"pointer", fontSize:13 }}>
                Search
              </button>
            </form>
            <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:16, flexWrap:"wrap" }}>
              {["Mindanaoan Culture","Research Methods","Digital Archives","E-books"].map(tag=>(
                <button key={tag} onClick={()=>{setHomeSearch(tag);setCatalogSearch(tag);setPage("catalog");}}
                  style={{ padding:"5px 14px", borderRadius:20, background:"rgba(245,236,215,0.12)", color:"rgba(245,236,215,0.8)", border:"1px solid rgba(245,236,215,0.2)", cursor:"pointer", fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", transition:"all 0.15s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(212,144,60,0.25)";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(245,236,215,0.12)";}}>
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:40, marginTop:36, flexWrap:"wrap" }}>
            {[["12,000+","Books & Materials"],["500+","E-Resources"],["8","Collections"],["24/7","Digital Access"]].map(([n,l])=>(
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontSize:24, fontWeight:700, color:"#D4903C", fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{n}</div>
                <div style={{ fontSize:11, color:"rgba(245,236,215,0.55)", fontFamily:"'Nunito Sans','Arial',sans-serif", letterSpacing:0.5 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding:"32px 32px 0", maxWidth:1200, margin:"0 auto" }}>
          {/* Hero image placeholder */}
          <div style={{ borderRadius:14, overflow:"hidden", marginBottom:32 }}>
            <img 
              src="https://cdn.hercampus.com/SH6M70M3/as/qk7htjft46w2hpj2pn65p7h/reyseven_nm_mz4cs2iunsplashjpg_by_Unsplashcom?width=1024&height=1024&fit=cover&auto=webp&dpr=4" 
              alt="Library Hero Banner" 
              style={{ height: '180px', backgroundColor: '#7B4A1E', objectFit: 'cover', width: '100%' }}
            />
          </div>

          {/* Quick Access Tiles */}
          <div style={{ marginBottom:36 }}>
            <div style={S.sectionTitle}>Quick Access</div>
            <div style={{ ...S.sectionSub }}>Jump straight to what you need</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:12 }}>
              {[
                { icon:"monitor", label:"Digital Books", action:()=>{setCatalogType("E-book");setPage("catalog");} },
                { icon:"book", label:"Journals", action:()=>{setCatalogType("Journal");setPage("catalog");} },
                { icon:"file-text", label:"Research Papers", action:()=>{setPage("resources");} },
                { icon:"video", label:"Multimedia", action:()=>{setCatalogFilter("Multimedia Resources");setPage("catalog");} },
                { icon:"archive", label:"Archives", action:()=>{setCatalogFilter("Digital Archives");setPage("catalog");} },
                { icon:"cpu", label:"AI Assistant", action:()=>setChatOpen(true) },
              ].map(s=>(
                <button key={s.label} onClick={s.action}
                  style={{ background:t.cardBg, border:`1px solid ${t.cardBorder}`, borderRadius:14, padding:"20px 12px", display:"flex", flexDirection:"column", alignItems:"center", gap:10, cursor:"pointer", transition:"all 0.18s", textAlign:"center" }}
                  onMouseEnter={e=>{e.currentTarget.style.background=t.surface2;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.borderColor=`${t.accent}55`;}}
                  onMouseLeave={e=>{e.currentTarget.style.background=t.cardBg;e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.borderColor=t.cardBorder;}}>
                  <div style={{ width:42, height:42, borderRadius:12, background: d?"rgba(212,144,60,0.12)":"rgba(194,97,42,0.1)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon name={s.icon} size={20} color={t.accent} />
                  </div>
                  <span style={{ fontSize:12.5, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, color:t.text, lineHeight:1.3 }}>{s.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Trending */}
          <div style={{ marginBottom:36 }}>
            <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:16 }}>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                  <Icon name="trending-up" size={18} color={t.accent} />
                  <span style={S.sectionTitle}>Trending This Week</span>
                </div>
                <div style={S.sectionSub}>Most borrowed and bookmarked materials</div>
              </div>
              <button style={S.btn("outline")} onClick={()=>setPage("catalog")}>View All</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14 }}>
              {BOOKS.filter(b=>b.trending).map(b=><BookCard key={b.id} book={b} />)}
            </div>
          </div>

          {/* Announcements Preview */}
          <div style={{ marginBottom:36 }}>
            <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:16 }}>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:2 }}>
                  <Icon name="bell" size={18} color={t.accent} />
                  <span style={S.sectionTitle}>Library Announcements</span>
                </div>
                <div style={S.sectionSub}>Latest news and updates from Kahumkom Library</div>
              </div>
              <button style={S.btn("outline")} onClick={()=>setPage("announcements")}>All Announcements</button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:14 }}>
              {ANNOUNCEMENTS.slice(0,3).map(ann=>(
                <AnnouncementCard key={ann.id} ann={ann} compact />
              ))}
            </div>
          </div>

          {/* AI Banner */}
          <div style={{ borderRadius:18, background:`linear-gradient(135deg,${t.accentDark},${t.accent})`, padding:"28px 32px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:16, marginBottom:36 }}>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <div style={{ width:52, height:52, borderRadius:"50%", background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Icon name="cpu" size={26} color="#fff" />
              </div>
              <div>
                <div style={{ color:"#fff", fontFamily:"'Lora','Georgia',serif", fontSize:18, fontWeight:700, marginBottom:4 }}>Meet Kahu, Your AI Library Assistant</div>
                <div style={{ color:"rgba(255,255,255,0.8)", fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13 }}>Find books, get recommendations, and navigate the library — available 24/7</div>
              </div>
            </div>
            <button style={{ padding:"10px 24px", borderRadius:20, background:"#fff", color:t.accentDark, border:"none", fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, cursor:"pointer", fontSize:14 }} onClick={()=>setChatOpen(true)}>
              Chat with Kahu
            </button>
          </div>
        </div>
      </div>
    );
  }

  function AnnouncementCard({ ann, compact }) {
    const [pc, pbg] = t.priorityColors[ann.priority] || ["#666","#eee"];
    const isExpanded = expandedAnn === ann.id;
    return (
      <div style={{ background:t.announceBg, border:`1px solid ${t.cardBorder}`, borderRadius:14, overflow:"hidden", borderLeft:`4px solid ${pc}`, transition:"box-shadow 0.2s" }}
        onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 4px 16px rgba(0,0,0,${d?0.25:0.1})`}
        onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
        <div style={{ padding:"14px 16px" }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:8, marginBottom:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:`${pc}22`, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon name={ann.icon} size={15} color={pc} />
              </div>
              <span style={S.badge(pc, pbg)}>{ann.priority}</span>
            </div>
            <span style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", whiteSpace:"nowrap" }}>{ann.date}</span>
          </div>
          <div style={{ fontSize:14.5, fontWeight:700, color:t.text, fontFamily:"'Lora','Georgia',serif", marginBottom:6, lineHeight:1.35 }}>{ann.title}</div>
          <div style={{ fontSize:12.5, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", lineHeight:1.6 }}>
            {compact && !isExpanded ? ann.desc.substring(0,80)+"..." : ann.desc}
          </div>
          {compact && (
            <button onClick={()=>setExpandedAnn(isExpanded ? null : ann.id)}
              style={{ background:"none", border:"none", color:t.accent, fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", cursor:"pointer", padding:"4px 0", display:"flex", alignItems:"center", gap:4, marginTop:6 }}>
              {isExpanded ? "Show less" : "Read more"}
              <Icon name={isExpanded?"chevron-up":"chevron-down"} size={12} color={t.accent} />
            </button>
          )}
        </div>
      </div>
    );
  }

  function CatalogPage() {
    return (
      <div>
        <div style={{ background: d ? "#1E1205" : "#3D1F0A", padding:"28px 32px 20px" }}>
          <h1 style={{ color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontSize:24, marginBottom:6 }}>Online Public Access Catalog</h1>
          <p style={{ color:"#D4903C", fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, marginBottom:18 }}>Search and explore our entire collection</p>
          <div style={{ position:"relative", maxWidth:640 }}>
            <div style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)" }}>
              <Icon name="search" size={16} color="rgba(245,236,215,0.5)" />
            </div>
            <input style={{ width:"100%", padding:"14px 120px 14px 46px", borderRadius:50, border:"none", background:"rgba(245,236,215,0.12)", fontSize:14, fontFamily:"'Nunito Sans','Arial',sans-serif", outline:"none", color:"#F5ECD7", boxSizing:"border-box", backdropFilter:"blur(8px)" }}
              placeholder="Search by title, author, subject, keyword..."
              value={catalogSearch} onChange={e=>handleCatalogSearchChange(e.target.value)}
              onFocus={()=>suggestions.length>0&&setShowSuggestions(true)}
              onBlur={()=>setTimeout(()=>setShowSuggestions(false),200)} />
            {catalogSearch && <button onClick={()=>{setCatalogSearch("");setSuggestions([]);}} style={{ position:"absolute", right:95, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:"rgba(245,236,215,0.6)", display:"flex" }}><Icon name="x" size={15} color="rgba(245,236,215,0.6)" /></button>}
            <button style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", padding:"7px 18px", borderRadius:40, background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, color:"#fff", border:"none", fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, cursor:"pointer", fontSize:13 }}>Search</button>
            {showSuggestions && suggestions.length>0 && (
              <div style={{ position:"absolute", top:"100%", left:0, right:0, background:t.surface, borderRadius:12, boxShadow:"0 4px 20px rgba(0,0,0,0.25)", zIndex:50, marginTop:4, overflow:"hidden" }}>
                {suggestions.map(s=>(
                  <div key={s.id} onClick={()=>{setCatalogSearch(s.title);setSuggestions([]);setShowSuggestions(false);}}
                    style={{ padding:"10px 18px", cursor:"pointer", fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, color:t.text, borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:10 }}
                    onMouseEnter={e=>e.currentTarget.style.background=t.surface2}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <Icon name="book-open" size={14} color={t.textMut} />
                    <div><div style={{ fontWeight:600 }}>{s.title}</div><div style={{ fontSize:11, color:t.textMut }}>{s.author}</div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div style={{ background:t.surface2, padding:"12px 32px", borderBottom:`1px solid ${t.border}`, display:"flex", gap:16, flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <Icon name="filter" size={14} color={t.textMut} />
            <span style={{ fontSize:12, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:600 }}>Collection:</span>
            <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
              {collections.map(c=>(
                <button key={c} onClick={()=>setCatalogFilter(c)}
                  style={{ padding:"4px 12px", borderRadius:20, border:"none", background: catalogFilter===c ? t.accentDark : "transparent", color: catalogFilter===c ? "#fff" : t.textSec, fontSize:11.5, fontFamily:"'Nunito Sans','Arial',sans-serif", cursor:"pointer", fontWeight: catalogFilter===c ? 700 : 400, border: catalogFilter===c ? "none" : `1px solid ${t.border}`, transition:"all 0.15s" }}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:12, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:600 }}>Type:</span>
            <div style={{ display:"flex", gap:4 }}>
              {types.map(tp=>(
                <button key={tp} onClick={()=>setCatalogType(tp)}
                  style={{ padding:"4px 12px", borderRadius:20, border: catalogType===tp?"none":`1px solid ${t.border}`, background: catalogType===tp ? "#7B4A1E" : "transparent", color: catalogType===tp ? "#fff" : t.textSec, fontSize:11.5, fontFamily:"'Nunito Sans','Arial',sans-serif", cursor:"pointer", fontWeight: catalogType===tp?700:400, transition:"all 0.15s" }}>
                  {tp}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginLeft:"auto" }}>
            <Icon name="sort-asc" size={14} color={t.textMut} />
            <span style={{ fontSize:12, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>Sort:</span>
            <select value={catalogSort} onChange={e=>setCatalogSort(e.target.value)}
              style={{ background:t.inputBg, border:`1px solid ${t.inputBorder}`, borderRadius:8, padding:"4px 10px", fontSize:12, color:t.text, fontFamily:"'Nunito Sans','Arial',sans-serif", outline:"none", cursor:"pointer" }}>
              <option value="title">Title A–Z</option>
              <option value="author">Author A–Z</option>
              <option value="year">Newest First</option>
            </select>
          </div>
        </div>

        <div style={{ padding:"24px 32px" }}>
          <div style={{ fontSize:13, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:16 }}>
            {filteredBooks.length} result{filteredBooks.length!==1?"s":""}{catalogSearch ? ` for "${catalogSearch}"` : ""}
          </div>
          {filteredBooks.length===0 ? (
            <div style={{ textAlign:"center", padding:"60px 20px" }}>
              <Icon name="search" size={48} color={t.border} />
              <div style={{ fontSize:18, color:t.textSec, fontFamily:"'Lora','Georgia',serif", marginTop:16 }}>No results found</div>
              <div style={{ fontSize:13, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginTop:6, marginBottom:20 }}>Try different keywords or clear the filters</div>
              <button style={S.btn()} onClick={()=>{setCatalogSearch("");setCatalogFilter("All");setCatalogType("All");}}>Clear Filters</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14 }}>
              {filteredBooks.map(b=><BookCard key={b.id} book={b} />)}
            </div>
          )}

          {!catalogSearch && (
            <div style={{ marginTop:40 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                <Icon name="star" size={17} color={t.accent} />
                <span style={S.sectionTitle}>Recommended for You</span>
              </div>
              <div style={{ ...S.sectionSub }}>Based on trending topics in Mindanaoan studies</div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:20 }}>
                {["Mindanao Culture","Local Heritage","Research","Digital","Literature"].map(tg=>(
                  <button key={tg} style={S.tag} onClick={()=>setCatalogSearch(tg)}>{tg}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  function BookmarksPage() {
    const savedBooks = BOOKS.filter(b=>bookmarks.includes(b.id));
    const savedColls = COLLECTIONS_DATA.filter(c=>savedCollections.includes(c.name));
    const totalCount = savedBooks.length + savedColls.length;

    return (
      <div style={{ padding:"32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:6 }}>
          <Icon name="bookmark" size={22} color={t.accent} />
          <span style={{ ...S.sectionTitle, marginBottom:0 }}>My Bookmarks</span>
        </div>
        <div style={{ ...S.sectionSub }}>{totalCount} saved item{totalCount!==1?"s":""}</div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:4, marginBottom:24, borderBottom:`1px solid ${t.border}`, paddingBottom:0 }}>
          {[
            { id:"books", label:"Books", icon:"book-open", count:savedBooks.length },
            { id:"collections", label:"Collections", icon:"layers", count:savedColls.length },
          ].map(tab=>(
            <button key={tab.id} onClick={()=>setBookmarkTab(tab.id)}
              style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 18px", borderRadius:"10px 10px 0 0", border:"none", borderBottom: bookmarkTab===tab.id ? `2.5px solid ${t.accent}` : "2.5px solid transparent", background: bookmarkTab===tab.id ? (d?"rgba(212,144,60,0.1)":"rgba(194,97,42,0.06)") : "transparent", color: bookmarkTab===tab.id ? t.accent : t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight: bookmarkTab===tab.id ? 700 : 500, fontSize:13.5, cursor:"pointer", transition:"all 0.15s", marginBottom:"-1px" }}>
              <Icon name={tab.icon} size={15} color={bookmarkTab===tab.id?t.accent:t.textMut} />
              {tab.label}
              {tab.count>0 && <span style={{ background: bookmarkTab===tab.id?t.accent:"rgba(128,128,128,0.2)", color: bookmarkTab===tab.id?"#fff":t.textMut, borderRadius:10, padding:"1px 7px", fontSize:10, fontWeight:700 }}>{tab.count}</span>}
            </button>
          ))}
        </div>

        {bookmarkTab==="books" && (
          savedBooks.length===0 ? (
            <div style={{ textAlign:"center", padding:"60px 20px" }}>
              <Icon name="book-open" size={48} color={t.border} />
              <div style={{ fontSize:16, color:t.textSec, fontFamily:"'Lora','Georgia',serif", marginTop:16 }}>No books bookmarked yet</div>
              <div style={{ fontSize:13, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginTop:6, marginBottom:20 }}>Browse the catalog and save items you want to come back to</div>
              <button style={S.btn()} onClick={()=>setPage("catalog")}>Browse Catalog</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14 }}>
              {savedBooks.map(b=><BookCard key={b.id} book={b} />)}
            </div>
          )
        )}

        {bookmarkTab==="collections" && (
          savedColls.length===0 ? (
            <div style={{ textAlign:"center", padding:"60px 20px" }}>
              <Icon name="layers" size={48} color={t.border} />
              <div style={{ fontSize:16, color:t.textSec, fontFamily:"'Lora','Georgia',serif", marginTop:16 }}>No collections saved yet</div>
              <div style={{ fontSize:13, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginTop:6, marginBottom:20 }}>Go to Collections and bookmark the ones you love</div>
              <button style={S.btn()} onClick={()=>setPage("collections")}>Browse Collections</button>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
              {savedColls.map(c=>(
                <div key={c.name} style={{ ...S.card, position:"relative" }}
                  onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 6px 22px rgba(0,0,0,${d?0.3:0.1})`;}}
                  onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                  <div style={{ background:`linear-gradient(135deg,${c.bg},${c.color})`, padding:"18px 20px", display:"flex", alignItems:"center", gap:14 }}>
                    <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <Icon name={c.icon} size={22} color="#fff" />
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontSize:15, fontWeight:700, marginBottom:2 }}>{c.name}</div>
                      <div style={{ color:"rgba(245,236,215,0.65)", fontSize:11.5, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{c.count} items</div>
                    </div>
                    <button onClick={e=>{e.stopPropagation();toggleCollectionBookmark(c.name);}}
                      style={{ background:"rgba(255,255,255,0.2)", border:"none", borderRadius:"50%", width:30, height:30, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
                      title="Remove collection from bookmarks">
                      <Icon name="x" size={14} color="#fff" />
                    </button>
                  </div>
                  <div style={{ padding:"14px 18px" }}>
                    <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, lineHeight:1.65, marginBottom:10 }}>{c.desc}</p>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div>{c.tags.map(tg=><span key={tg} style={S.tag}>{tg}</span>)}</div>
                      <button style={{ ...S.btn("sm"), fontSize:11 }}
                        onClick={()=>{setCatalogFilter(c.name);setPage("catalog");}}>
                        Browse
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    );
  }

  function AnnouncementsPage() {
    return (
      <div style={{ padding:"32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="bell" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Library Announcements</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Stay updated with the latest news from Kahumkom Library</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))", gap:16 }}>
          {ANNOUNCEMENTS.map(ann=><AnnouncementCard key={ann.id} ann={ann} />)}
        </div>
        <div style={{ marginTop:32, padding:"20px 24px", background:t.surface2, borderRadius:14, display:"flex", alignItems:"center", gap:16, border:`1px solid ${t.border}` }}>
          <Icon name="mail" size={24} color={t.accent} />
          <div>
            <div style={{ fontSize:15, fontWeight:700, fontFamily:"'Lora','Georgia',serif", color:t.text, marginBottom:3 }}>Subscribe to Announcements</div>
            <div style={{ fontSize:13, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>Receive library news and updates directly to your email</div>
          </div>
          <button style={{ ...S.btn("sm"), marginLeft:"auto" }} onClick={()=>setNotification("Subscribed! You'll receive updates by email.")}>Subscribe</button>
        </div>
      </div>
    );
  }

  function ResourcesPage() {
    return (
      <div style={{ padding:"32px" }}>
        
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="file-text" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Academic Resources</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Research articles, study guides, open educational resources, and more</div>
        <div style={{ marginBottom: "20px" }}><input type="text" placeholder="Search academic resources..." value={resourceSearch} onChange={(e) => setResourceSearch(e.target.value)}style={S.input} /></div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
          {filteredResources.map(r=>(
            <div key={r.id} style={{ ...S.card }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 6px 22px rgba(0,0,0,${d?0.3:0.1})`;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
              <div style={{ background: d?"rgba(212,144,60,0.08)":"rgba(194,97,42,0.06)", padding:"14px 16px 10px", borderBottom:`1px solid ${t.border}`, display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:34, height:34, borderRadius:9, background: d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.1)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <Icon name={r.type==="Research Article"?"file-text":r.type==="Study Guide"?"book":r.type==="Digital Library Entry"?"database":"book-open"} size={16} color={t.accent} />
                </div>
                <span style={{ fontSize:11, background: d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.1)", color:t.accent, padding:"2px 10px", borderRadius:10, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700 }}>{r.type}</span>
                <span style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginLeft:"auto" }}>{r.year}</span>
              </div>
              
              <div style={{ padding:"14px 16px" }}>
                <div style={{ fontSize:14.5, fontWeight:700, color:t.text, fontFamily:"'Lora','Georgia',serif", lineHeight:1.35, marginBottom:4 }}>{r.title}</div>
                <div style={{ fontSize:12, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:8 }}>{r.author}</div>
                <div style={{ fontSize:12.5, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", lineHeight:1.6, marginBottom:10 }}>{r.preview}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:0, marginBottom:12 }}>
                  {r.tags.map(tg=><span key={tg} style={S.tag}>{tg}</span>)}
                </div>
                <button style={{ ...S.btn("outline"), fontSize:12, padding:"6px 14px", display:"flex", alignItems:"center", gap:6 }} onClick={()=>setSelectedResource(r)}>
                  <Icon name="external-link" size={13} color={t.accentDark} />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function TourPage() {
    return (
      <div style={{ padding: "32px" }}>
        <div style={S.sectionTitle}>Library Virtual Tour</div>
        <div style={S.sectionSub}>
          Explore the different spaces inside the library.
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
            gap: "20px",
          }}
        >
          {LIBRARY_TOUR.map((space) => (
            <div key={space.id} style={S.card}>
              <img
                src={space.image}
                alt={space.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "16px" }}>
                <h3>{space.title}</h3>
                <p
                  style={{
                    color: t.textSec,
                    fontFamily: "'Nunito Sans','Arial',sans-serif",
                    fontSize: "14px",
                  }}
                >
                  {space.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function CollectionsPage() {
    return (
      <div style={{ padding:"32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="layers" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Library Collections</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Explore our diverse collections curated for discovery and learning</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
          {COLLECTIONS_DATA.map(c=>{
            const isBookmarked = savedCollections.includes(c.name);
            return (
              <div key={c.name} style={{ ...S.card }}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow=`0 6px 22px rgba(0,0,0,${d?0.3:0.1})`;}}
                onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                <div style={{ background:`linear-gradient(135deg,${c.bg},${c.color})`, padding:"18px 20px", display:"flex", alignItems:"center", gap:14, cursor:"pointer" }}
                  onClick={()=>{setCatalogFilter(c.name.includes("E-books")?c.name.replace(" & Journals","").replace("E-books","E-books & Journals"):c.name);setPage("catalog");}}>
                  <div style={{ width:44, height:44, borderRadius:12, background:"rgba(255,255,255,0.15)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon name={c.icon} size={22} color="#fff" />
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontSize:15, fontWeight:700, marginBottom:2 }}>{c.name}</div>
                    <div style={{ color:"rgba(245,236,215,0.65)", fontSize:11.5, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{c.count} items</div>
                  </div>
                  <div><Icon name="chevron-right" size={16} color="rgba(245,236,215,0.6)" /></div>
                </div>
                <div style={{ padding:"14px 18px" }}>
                  <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, lineHeight:1.65, marginBottom:10 }}>{c.desc}</p>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div>{c.tags.map(tg=><span key={tg} style={S.tag}>{tg}</span>)}</div>
                    <button
                      onClick={e=>{e.stopPropagation();toggleCollectionBookmark(c.name);}}
                      title={isBookmarked?"Remove from bookmarks":"Save collection to bookmarks"}
                      style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 14px", borderRadius:20, border:`1.5px solid ${isBookmarked?t.accent:t.border}`, background: isBookmarked?`linear-gradient(135deg,${t.accent},${t.accentDark})`:"transparent", color: isBookmarked?"#fff":t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, fontSize:11.5, cursor:"pointer", transition:"all 0.2s", flexShrink:0 }}>
                      <Icon name="bookmark" size={12} color={isBookmarked?"#fff":t.textSec} strokeWidth={isBookmarked?2.5:1.75} />
                      {isBookmarked ? "Saved" : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  function EventsPage() {
    return (
      <div style={{ padding:"32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="calendar" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Events & Workshops</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Stay engaged, keep learning, and connect with the community</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
          {EVENTS_DATA.map(ev=>(
            <div key={ev.id} style={{ ...S.card }}>
              <div style={{ background:`linear-gradient(135deg,${ev.color}cc,${ev.color})`, padding:"20px 20px 16px", position:"relative" }}>
                <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.18)", padding:"3px 10px", borderRadius:10, marginBottom:10 }}>
                  <Icon name="calendar" size={11} color="#fff" />
                  <span style={{ color:"#fff", fontSize:10, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700 }}>{ev.type}</span>
                </div>
                <div style={{ color:"#fff", fontFamily:"'Lora','Georgia',serif", fontSize:16, fontWeight:700, marginBottom:4 }}>{ev.title}</div>
                <div style={{ color:"rgba(255,255,255,0.8)", fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{ev.date} · {ev.time}</div>
              </div>
              <div style={{ padding:"14px 18px" }}>
                <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, lineHeight:1.6, marginBottom:10 }}>{ev.desc}</p>
                <div style={{ display:"flex", alignItems:"center", gap:6, color:t.textMut, fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:10 }}>
                  <Icon name="map-pin" size={13} color={t.textMut} />
                  {ev.location}
                </div>
                <div style={{ marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>Seats: {ev.registered}/{ev.seats}</span>
                    <span style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{ev.seats-ev.registered} left</span>
                  </div>
                  <div style={{ height:5, background:t.surface2, borderRadius:4, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${(ev.registered/ev.seats)*100}%`, background:ev.color, borderRadius:4 }} />
                  </div>
                </div>
                <button style={{ ...S.btn("sm"), background:ev.color, width:"100%", padding:"9px" }} onClick={()=>{setSelectedEvent(ev);setRegDone(false);setRegForm({name:"",email:"",dept:""});}}>
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
        {selectedEvent && (
          <div style={S.modal} onClick={()=>setSelectedEvent(null)}>
            <div style={S.modalBox} onClick={e=>e.stopPropagation()}>
              <button onClick={()=>setSelectedEvent(null)} style={{ position:"absolute", top:14, right:14, background:"none", border:"none", cursor:"pointer", color:t.textMut, display:"flex" }}><Icon name="x" size={20} color={t.textMut} /></button>
              {!regDone ? (<>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                  <Icon name="calendar" size={20} color={t.accent} />
                  <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:20 }}>{selectedEvent.title}</h2>
                </div>
                <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, marginBottom:16 }}>{selectedEvent.date} · {selectedEvent.time} · {selectedEvent.location}</p>
                <p style={{ color:t.text, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:14, lineHeight:1.7, marginBottom:20 }}>{selectedEvent.desc}</p>
                <form onSubmit={handleRegister}>
                  <label style={{ fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textSec, fontWeight:700, display:"block", marginBottom:6 }}>Full Name *</label>
                  <input style={S.input} placeholder="Your full name" value={regForm.name} onChange={e=>setRegForm(r=>({...r,name:e.target.value}))} required />
                  <label style={{ fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textSec, fontWeight:700, display:"block", marginBottom:6 }}>Email Address *</label>
                  <input style={S.input} type="email" placeholder="your@email.com" value={regForm.email} onChange={e=>setRegForm(r=>({...r,email:e.target.value}))} required />
                  <label style={{ fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textSec, fontWeight:700, display:"block", marginBottom:6 }}>Department / Course</label>
                  <input style={S.input} placeholder="Optional" value={regForm.dept} onChange={e=>setRegForm(r=>({...r,dept:e.target.value}))} />
                  <button type="submit" style={{ ...S.btn(), width:"100%", padding:"12px" }}>
                    <span style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}><Icon name="check-circle" size={16} color="#fff" /> Confirm Registration</span>
                  </button>
                </form>
              </>) : (
                <div style={{ textAlign:"center", padding:"24px 0" }}>
                  <div style={{ width:64, height:64, borderRadius:"50%", background:d?"rgba(44,119,68,0.2)":"#E8F5E9", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                    <Icon name="check-circle" size={32} color="#2C7744" />
                  </div>
                  <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:20, marginBottom:8 }}>You're Registered!</h2>
                  <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:14 }}>A confirmation has been sent to your email. See you at <strong>{selectedEvent.title}</strong>!</p>
                  <button style={{ ...S.btn(), marginTop:20 }} onClick={()=>setSelectedEvent(null)}>Done</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ── SERVICE WIZARD FORM FIELDS per service ───────────────────────────────
  const SERVICE_FORM_FIELDS = {
    1: [ // Borrow Books
      { step:0, label:"Library Card / Student ID", placeholder:"e.g. 2024-01234", key:"cardId", type:"text", hint:"Your library card number or student ID" },
      { step:1, label:"Book Title or Call Number", placeholder:"e.g. LG995 .D38 2019", key:"callNumber", type:"text", hint:"Found in the OPAC or book spine" },
      { step:2, label:"Preferred Pick-up Date", placeholder:"", key:"pickupDate", type:"date", hint:"We'll hold it for 3 days" },
      { step:3, label:"Any special notes?", placeholder:"e.g. I need 2 copies", key:"notes", type:"textarea", hint:"Optional" },
    ],
    2: [ // Reserve Study Space
      { step:0, label:"Student ID", placeholder:"e.g. 2024-01234", key:"studentId", type:"text", hint:"Your registered student ID" },
      { step:1, label:"Space Type", placeholder:"", key:"spaceType", type:"select", options:["Individual Pod","Group Room (up to 6)","Silent Zone"], hint:"Choose the type of space" },
      { step:2, label:"Preferred Date", placeholder:"", key:"date", type:"date", hint:"Reservation is valid for the full day" },
      { step:3, label:"Time Slot", placeholder:"", key:"timeSlot", type:"select", options:["7:00 AM – 10:00 AM","10:00 AM – 1:00 PM","1:00 PM – 4:00 PM","4:00 PM – 7:00 PM"], hint:"Choose one 3-hour block" },
    ],
    3: [ // Access E-Resources
      { step:0, label:"Student Email", placeholder:"yourname@usep.edu.ph", key:"email", type:"email", hint:"Must be your institution email" },
      { step:1, label:"Resource Type", placeholder:"", key:"resourceType", type:"select", options:["E-book","Peer-reviewed Journal","Database Access","Thesis Repository"], hint:"What kind of resource do you need?" },
      { step:2, label:"Topic / Subject Area", placeholder:"e.g. Mindanaoan History", key:"topic", type:"text", hint:"Helps us recommend the right database" },
      { step:3, label:"Access Method", placeholder:"", key:"accessMethod", type:"select", options:["In-library Computer","Personal Device (on-campus)","Off-campus via VPN"], hint:"Where will you be reading?" },
    ],
    4: [ // Use OPAC
      { step:0, label:"Search Term", placeholder:"e.g. Mindanao culture", key:"searchTerm", type:"text", hint:"Title, author, subject, or keyword" },
      { step:1, label:"Filter by Collection", placeholder:"", key:"collection", type:"select", options:["All Collections","Local Heritage Collection","Mindanaoan Collection","Digital Archives","Rare Books","Academic Journals","Research Materials"], hint:"Narrow down your search" },
      { step:2, label:"Material Type", placeholder:"", key:"materialType", type:"select", options:["Any Type","Book","E-book","Journal","Multimedia","Rare"], hint:"What format are you looking for?" },
    ],
    5: [ // Research Help
      { step:0, label:"Full Name", placeholder:"e.g. Maria Santos", key:"name", type:"text", hint:"As it appears on your student ID" },
      { step:1, label:"Student Email", placeholder:"yourname@usep.edu.ph", key:"email", type:"email", hint:"We'll send a confirmation here" },
      { step:2, label:"Research Topic", placeholder:"e.g. Impact of climate change on Mindanao fisheries", key:"topic", type:"textarea", hint:"Be as specific as possible" },
      { step:3, label:"Preferred Consultation Mode", placeholder:"", key:"mode", type:"select", options:["In-person at the library","Video Call (Google Meet)","Email only"], hint:"A librarian will contact you within 24 hours" },
    ],
    6: [ // Join Events
      { step:0, label:"Full Name", placeholder:"e.g. Jose Dela Cruz", key:"name", type:"text", hint:"For your registration record" },
      { step:1, label:"Student ID", placeholder:"e.g. 2024-01234", key:"studentId", type:"text", hint:"Your registered student ID" },
      { step:2, label:"Email Address", placeholder:"yourname@usep.edu.ph", key:"email", type:"email", hint:"Confirmation will be sent here" },
      { step:3, label:"College / Department", placeholder:"e.g. College of Engineering", key:"dept", type:"text", hint:"Optional" },
    ],
  };

  function ServiceWizardModal({ service, onClose }) {
    const fields = SERVICE_FORM_FIELDS[service.id] || [];
    const totalSteps = fields.length;
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({});
    const [done, setDone] = useState(false);

    const field = fields[currentStep];
    const val = formData[field?.key] || "";
    const canNext = val.toString().trim().length > 0 || field?.type === "date";

    function handleNext() {
      if (currentStep < totalSteps - 1) setCurrentStep(s=>s+1);
      else setDone(true);
    }

    function handleBack() {
      if (currentStep > 0) setCurrentStep(s=>s-1);
    }

    const progressPct = done ? 100 : ((currentStep) / totalSteps) * 100;

    return (
      <div style={S.modal} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
        <div style={{ ...S.modalBox, maxWidth:480 }}>
          {/* Header */}
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:service.color, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Icon name={service.icon} size={20} color="#fff" />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:16, fontWeight:700, color:t.text, fontFamily:"'Lora','Georgia',serif" }}>{service.title}</div>
              {!done && <div style={{ fontSize:12, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>Step {currentStep+1} of {totalSteps}</div>}
            </div>
            <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}>
              <Icon name="x" size={18} color={t.textMut} />
            </button>
          </div>

          {/* Progress bar */}
          {!done && (
            <div style={{ height:4, borderRadius:4, background: d?"rgba(212,144,60,0.12)":"rgba(194,97,42,0.1)", marginBottom:24, overflow:"hidden" }}>
              <div style={{ height:"100%", borderRadius:4, background:`linear-gradient(90deg,${service.color},${t.accent})`, width:`${((currentStep+1)/totalSteps)*100}%`, transition:"width 0.4s ease" }} />
            </div>
          )}

          {/* Step dots */}
          {!done && (
            <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:24 }}>
              {fields.map((_,i)=>(
                <div key={i} style={{ width: i===currentStep?24:8, height:8, borderRadius:4, background: i<currentStep?service.color:i===currentStep?service.color:(d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.12)"), transition:"all 0.3s", opacity: i<=currentStep?1:0.4 }} />
              ))}
            </div>
          )}

          {done ? (
            /* Success state */
            <div style={{ textAlign:"center", padding:"20px 0 10px" }}>
              <div style={{ width:72, height:72, borderRadius:"50%", background:d?"rgba(44,119,68,0.2)":"#E8F5E9", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px" }}>
                <Icon name="check-circle" size={36} color="#2C7744" />
              </div>
              <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:20, marginBottom:10 }}>All Set!</h2>
              <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:14, lineHeight:1.65, marginBottom:6 }}>
                Your request for <strong>{service.title}</strong> has been submitted successfully.
              </p>
              <p style={{ color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, marginBottom:24 }}>
                {service.id===1 && "Visit the circulation desk with your library card to complete your loan."}
                {service.id===2 && "A confirmation will be sent to your email. Present your student ID upon arrival."}
                {service.id===3 && "You can now access the resource. Off-campus? Connect via the library VPN first."}
                {service.id===4 && "Your search has been queued in the OPAC. Head to the catalog to view results."}
                {service.id===5 && "A librarian will reach out within 24 hours to schedule your consultation."}
                {service.id===6 && "You're registered! Check your email for the event confirmation and details."}
              </p>
              {/* Summary of inputs */}
              <div style={{ background: d?"rgba(212,144,60,0.07)":"rgba(194,97,42,0.05)", border:`1px solid ${t.border}`, borderRadius:12, padding:"14px 16px", textAlign:"left", marginBottom:22 }}>
                {fields.map(f=>(
                  <div key={f.key} style={{ display:"flex", gap:8, marginBottom:6, fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>
                    <span style={{ color:t.textMut, minWidth:100 }}>{f.label}:</span>
                    <span style={{ color:t.text, fontWeight:600 }}>{formData[f.key] || "—"}</span>
                  </div>
                ))}
              </div>
              <button style={{ ...S.btn(), width:"100%", padding:"12px" }} onClick={onClose}>Done</button>
            </div>
          ) : (
            /* Form step */
            <div>
              <div style={{ marginBottom:6 }}>
                <label style={{ display:"block", fontSize:13, fontWeight:700, color:t.text, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:6 }}>{field.label}</label>
                {field.hint && <div style={{ fontSize:11.5, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:10 }}>{field.hint}</div>}

                {field.type==="textarea" ? (
                  <textarea value={val} onChange={e=>setFormData(f=>({...f,[field.key]:e.target.value}))}
                    placeholder={field.placeholder} rows={4}
                    style={{ ...S.input, resize:"vertical", marginBottom:0 }} />
                ) : field.type==="select" ? (
                  <select value={val} onChange={e=>setFormData(f=>({...f,[field.key]:e.target.value}))}
                    style={{ ...S.input, cursor:"pointer", marginBottom:0 }}>
                    <option value="">— Select an option —</option>
                    {field.options.map(opt=><option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input type={field.type} value={val} onChange={e=>setFormData(f=>({...f,[field.key]:e.target.value}))}
                    placeholder={field.placeholder}
                    style={{ ...S.input, marginBottom:0 }}
                    onKeyDown={e=>{if(e.key==="Enter"&&canNext)handleNext();}} />
                )}
              </div>

              <div style={{ display:"flex", gap:10, marginTop:22 }}>
                {currentStep>0 && (
                  <button style={{ ...S.btn("outline"), flex:1, padding:"11px" }} onClick={handleBack}>
                    ← Back
                  </button>
                )}
                <button style={{ ...S.btn(), flex:2, padding:"11px", background:canNext?`linear-gradient(135deg,${service.color},${t.accentDark})`:"rgba(128,128,128,0.25)", cursor:canNext?"pointer":"not-allowed", opacity: canNext?1:0.6 }}
                  onClick={()=>canNext&&handleNext()}>
                  {currentStep===totalSteps-1 ? "Submit →" : "Next →"}
                </button>
              </div>

              {/* Step preview */}
              <div style={{ marginTop:18, display:"flex", gap:6, flexWrap:"wrap" }}>
                {fields.map((f,i)=>(
                  i<currentStep && formData[f.key] ? (
                    <span key={f.key} style={{ fontSize:11, background:d?"rgba(44,119,68,0.15)":"rgba(44,119,68,0.1)", color:"#2C7744", padding:"3px 10px", borderRadius:10, fontFamily:"'Nunito Sans','Arial',sans-serif", border:"1px solid rgba(44,119,68,0.25)" }}>
                      ✓ {f.label}
                    </span>
                  ) : null
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  function ServicesPage() {
    return (
      <div style={{ padding:"32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="grid" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Library Services</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Step-by-step guides to get the most from Kahumkom Library</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:16 }}>
          {SERVICES_DATA.map((s)=>(
            <div key={s.id} style={{ ...S.card }}>
              <div style={{ background:s.color, padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:38, height:38, borderRadius:10, background:"rgba(255,255,255,0.18)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon name={s.icon} size={19} color="#fff" />
                </div>
                <h3 style={{ color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontSize:15, fontWeight:700 }}>{s.title}</h3>
              </div>
              <div style={{ padding:"16px 18px" }}>
                {s.steps.map((step,idx)=>(
                  <div key={idx} style={{ display:"flex", gap:10, marginBottom:10, alignItems:"flex-start" }}>
                    <div style={{ minWidth:22, height:22, borderRadius:"50%", background:s.color, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, fontFamily:"'Nunito Sans','Arial',sans-serif", flexShrink:0, marginTop:1 }}>{idx+1}</div>
                    <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13, lineHeight:1.55, margin:0 }}>{step}</p>
                  </div>
                ))}
                <button style={{ ...S.btn("sm"), marginTop:6, background:s.color, display:"flex", alignItems:"center", gap:6 }}
                  onClick={()=>setServiceWizard(s)}>
                  <Icon name="chevron-right" size={13} color="#fff" />
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
        {serviceWizard && <ServiceWizardModal service={serviceWizard} onClose={()=>setServiceWizard(null)} />}
      </div>
    );
  }

  function SettingsPage() {
    return (
      <div style={{ padding:"32px", maxWidth:560 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
          <Icon name="settings" size={22} color={t.accent} />
          <h2 style={{ ...S.sectionTitle, marginBottom:0 }}>Settings</h2>
        </div>
        <div style={{ ...S.sectionSub }}>Customize your Kahumkom Library experience</div>
        {[
          { label:"Appearance", items:[{ name:"Dark Mode", desc:"Switch to dark theme", toggle:true, value:dark, onChange:()=>setDark(!dark) }] },
          { label:"Account", items:[{ name:loggedIn?"Logged In as Student":"Library Card Login", desc:loggedIn?"View your account and borrowed items":"Access your library account", action:()=>loggedIn?setNotification("You are already logged in."):setLoginOpen(true) }] },
          { label:"AI Assistant", items:[{ name:"Kahu AI Assistant", desc:"Open the AI library assistant for help", action:()=>setChatOpen(true) }] },
        ].map(group=>(
          <div key={group.label} style={{ marginBottom:24 }}>
            <div style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>{group.label}</div>
            {group.items.map(item=>(
              <div key={item.name} style={{ background:t.cardBg, border:`1px solid ${t.cardBorder}`, borderRadius:12, padding:"14px 18px", marginBottom:8, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:t.text, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:2 }}>{item.name}</div>
                  <div style={{ fontSize:12, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif" }}>{item.desc}</div>
                </div>
                {item.toggle ? (
                  <div onClick={item.onChange} style={{ width:44, height:24, borderRadius:12, background:item.value?t.accent:"rgba(128,128,128,0.25)", cursor:"pointer", position:"relative", transition:"background 0.2s" }}>
                    <div style={{ position:"absolute", top:3, left:item.value?22:3, width:18, height:18, borderRadius:"50%", background:"#fff", transition:"left 0.2s", boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }} />
                  </div>
                ) : (
                  <button style={{ ...S.btn("sm"), display:"flex", alignItems:"center", gap:6 }} onClick={item.action}>
                    <Icon name="chevron-right" size={13} color="#fff" />
                    Open
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  }

  

  const pageComponents = { home:<HomePage/>, catalog:<CatalogPage/>, collections:<CollectionsPage/>, bookmarks:<BookmarksPage/>, resources:<ResourcesPage/>,  tour:<TourPage/>, announcements:<AnnouncementsPage/>, events:<EventsPage/>, services:<ServicesPage/>, settings:<SettingsPage/> };

  return (
    <div style={S.app}>
      {/* SIDEBAR */}
      <aside style={S.sidebar}>
        <div style={S.sidebarLogo}>
          <div style={{ width:36, height:36, borderRadius:10, background:"rgba(212,144,60,0.25)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <Icon name="book-open" size={18} color="#D4903C" />
          </div>
          {sidebarOpen && <div>
            <div style={{ color:"#F5ECD7", fontFamily:"'Lora','Georgia',serif", fontSize:15, fontWeight:700, lineHeight:1.2 }}>Kahumkom</div>
            <div style={{ color:"#D4903C", fontSize:9, fontFamily:"'Nunito Sans','Arial',sans-serif", letterSpacing:1.5, textTransform:"uppercase" }}>Library</div>
          </div>}
        </div>
        <nav style={S.sidebarNav}>
          {navItems.map(item=>(
            <div key={item.id} style={S.sidebarItem(page===item.id)} onClick={()=>setPage(item.id)}
              onMouseEnter={e=>{if(page!==item.id)e.currentTarget.style.background=t.sidebarHover;}}
              onMouseLeave={e=>{if(page!==item.id)e.currentTarget.style.background="transparent";}}>
              <div style={{ flexShrink:0, display:"flex" }}>
                <Icon name={item.icon} size={18} color={page===item.id?"#F5ECD7":t.sidebarMuted} strokeWidth={page===item.id?2:1.75} />
              </div>
              {sidebarOpen && <span style={{ ...S.sidebarLabel, fontWeight: page===item.id?700:400, color: page===item.id?"#F5ECD7":t.sidebarMuted }}>{item.label}</span>}
              {sidebarOpen && item.id==="bookmarks" && (bookmarks.length+savedCollections.length)>0 && (
                <span style={{ marginLeft:"auto", background:"#D4903C", color:"#fff", borderRadius:10, padding:"1px 7px", fontSize:10, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700 }}>{bookmarks.length+savedCollections.length}</span>
              )}
              {sidebarOpen && item.id==="announcements" && (
                <span style={{ marginLeft:"auto", background:"#C2612A", color:"#fff", borderRadius:10, padding:"1px 7px", fontSize:10, fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700 }}>{ANNOUNCEMENTS.length}</span>
              )}
            </div>
          ))}
        </nav>
        <div style={S.sidebarBottom}>
          <div style={S.sidebarItem(page==="settings")} onClick={()=>setPage("settings")}
            onMouseEnter={e=>{if(page!=="settings")e.currentTarget.style.background=t.sidebarHover;}}
            onMouseLeave={e=>{if(page!=="settings")e.currentTarget.style.background="transparent";}}>
            <Icon name="settings" size={18} color={page==="settings"?"#F5ECD7":t.sidebarMuted} />
            {sidebarOpen && <span style={{ ...S.sidebarLabel, color: page==="settings"?"#F5ECD7":t.sidebarMuted }}>Settings</span>}
          </div>
          <div style={S.sidebarItem(false)} onClick={()=>setSidebarOpen(!sidebarOpen)}
            onMouseEnter={e=>e.currentTarget.style.background=t.sidebarHover}
            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
            <Icon name="menu" size={18} color={t.sidebarMuted} />
            {sidebarOpen && <span style={{ ...S.sidebarLabel, color:t.sidebarMuted }}>Collapse</span>}
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div style={S.main}>
        {/* TOPBAR */}
        <header style={S.topbar}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ fontSize:18, fontFamily:"'Lora','Georgia',serif", fontWeight:700, color:t.text }}>
              {navItems.find(n=>n.id===page)?.label || "Settings"}
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <button onClick={()=>setDark(!d)} style={{ width:36, height:36, borderRadius:10, background:t.surface2, border:`1px solid ${t.border}`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name={d?"sun":"moon"} size={16} color={t.textSec} />
            </button>
            <button onClick={()=>setChatOpen(!chatOpen)} style={{ width:36, height:36, borderRadius:10, background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Icon name="cpu" size={16} color="#fff" />
            </button>
            <button onClick={()=>loggedIn?setNotification("You are logged in."):setLoginOpen(true)}
              style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 14px", borderRadius:10, background:t.surface2, border:`1px solid ${t.border}`, cursor:"pointer" }}>
              <Icon name={loggedIn?"user":"log-in"} size={15} color={t.textSec} />
              {loggedIn && <span style={{ fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", color:t.text }}>My Account</span>}
              {!loggedIn && <span style={{ fontSize:12, fontFamily:"'Nunito Sans','Arial',sans-serif", color:t.text }}>Login</span>}
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main style={S.content}>{pageComponents[page] || <HomePage />}</main>
      </div>

      {/* BOOK MODAL */}
      {selectedBook && (
        <div style={S.modal} onClick={()=>setSelectedBook(null)}>
          <div style={S.modalBox} onClick={e=>e.stopPropagation()}>
            <button onClick={()=>setSelectedBook(null)} style={{ position:"absolute", top:14, right:14, background:"none", border:"none", cursor:"pointer", display:"flex" }}><Icon name="x" size={20} color={t.textMut} /></button>
            <div style={{ display:"flex", gap:20, flexWrap:"wrap" }}>
              <div style={{ width:110, height:150, background:selectedBook.cover, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <Icon name="book-open" size={34} color="rgba(255,255,255,0.35)" />
              </div>
              <div style={{ flex:1, minWidth:200 }}>
                <div style={{ fontSize:11, color:t.textMut, fontFamily:"'Nunito Sans','Arial',sans-serif", textTransform:"uppercase", letterSpacing:1, marginBottom:6 }}>{selectedBook.collection}</div>
                <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:20, marginBottom:4, lineHeight:1.3 }}>{selectedBook.title}</h2>
                <div style={{ fontSize:13, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:12 }}>by {selectedBook.author}</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginBottom:12 }}>
                  <span style={S.badge(selectedBook.available?"#2C7744":"#8B0000", selectedBook.available?(d?"rgba(44,119,68,0.2)":"#E8F5E9"):(d?"rgba(139,0,0,0.2)":"#FFEBEE"))}>{selectedBook.available?"Available":"On Loan"}</span>
                  <span style={S.badge(t.accent, d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.1)")}>{selectedBook.type}</span>
                  <span style={S.badge(t.textSec, t.surface2)}>{selectedBook.subject}</span>
                  <span style={S.badge(t.textSec, t.surface2)}>{selectedBook.year}</span>
                </div>
              </div>
            </div>
            <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13.5, lineHeight:1.75, margin:"16px 0 20px" }}>{selectedBook.desc}</p>
            <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
              {selectedBook.available && <button style={S.btn()}>Borrow This Item</button>}
              <button style={S.btn("outline")} onClick={()=>toggleBookmark(selectedBook.id)}>
                <span style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <Icon name="bookmark" size={14} color={t.accentDark} />
                  {bookmarks.includes(selectedBook.id)?"Saved":"Save"}
                </span>
              </button>
              <button style={S.btn("ghost")} onClick={()=>{setChatOpen(true);sendChat(`Tell me more about "${selectedBook.title}"`);setSelectedBook(null);}}>Ask Kahu</button>
            </div>
          </div>
        </div>
      )}

      {/* RESOURCE MODAL */}
      {selectedResource && (
        <div style={S.modal} onClick={()=>setSelectedResource(null)}>
          <div style={S.modalBox} onClick={e=>e.stopPropagation()}>
            <button onClick={()=>setSelectedResource(null)} style={{ position:"absolute", top:14, right:14, background:"none", border:"none", cursor:"pointer", display:"flex" }}><Icon name="x" size={20} color={t.textMut} /></button>
            <span style={S.badge(t.accent, d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.1)")}>{selectedResource.type}</span>
            <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:20, marginTop:10, marginBottom:4, lineHeight:1.3 }}>{selectedResource.title}</h2>
            <div style={{ fontSize:13, color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", marginBottom:16 }}>{selectedResource.author} · {selectedResource.year}</div>
            <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:14, lineHeight:1.7, marginBottom:16 }}>{selectedResource.preview} This resource is available through our digital library and can be accessed with your library card credentials.</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:0, marginBottom:20 }}>
              {selectedResource.tags.map(tg=><span key={tg} style={S.tag}>{tg}</span>)}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button style={S.btn()} onClick={()=>setNotification("Opening resource...")}>
                <span style={{ display:"flex", alignItems:"center", gap:6 }}><Icon name="external-link" size={14} color="#fff" />Access Resource</span>
              </button>
              <button style={S.btn("outline")} onClick={()=>setNotification("Saved to bookmarks")}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {loginOpen && (
        <div style={S.modal} onClick={()=>setLoginOpen(false)}>
          <div style={S.modalBox} onClick={e=>e.stopPropagation()}>
            <button onClick={()=>setLoginOpen(false)} style={{ position:"absolute", top:14, right:14, background:"none", border:"none", cursor:"pointer", display:"flex" }}><Icon name="x" size={20} color={t.textMut} /></button>
            <div style={{ textAlign:"center", marginBottom:24 }}>
              <div style={{ width:56, height:56, borderRadius:16, background:d?"rgba(212,144,60,0.15)":"rgba(194,97,42,0.1)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
                <Icon name="user" size={26} color={t.accent} />
              </div>
              <h2 style={{ fontFamily:"'Lora','Georgia',serif", color:t.text, fontSize:22, marginBottom:4 }}>Library Card Login</h2>
              <p style={{ color:t.textSec, fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:13 }}>Access your account to borrow, save, and explore</p>
            </div>
            <form onSubmit={handleLogin}>
              <label style={{ fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textSec, fontWeight:700, display:"block", marginBottom:6 }}>Library Card / Student ID</label>
              <input style={S.input} placeholder="e.g. 2024-01234" value={loginForm.id} onChange={e=>setLoginForm(f=>({...f,id:e.target.value}))} required />
              <label style={{ fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textSec, fontWeight:700, display:"block", marginBottom:6 }}>PIN</label>
              <input style={S.input} type="password" placeholder="Enter your PIN" value={loginForm.pin} onChange={e=>setLoginForm(f=>({...f,pin:e.target.value}))} required />
              <button type="submit" style={{ ...S.btn(), width:"100%", padding:"12px", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                <Icon name="log-in" size={16} color="#fff" /> Login to My Account
              </button>
              <p style={{ textAlign:"center", fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:12, color:t.textMut, marginTop:12 }}>Don't have a library card? Visit the circulation desk.</p>
            </form>
          </div>
        </div>
      )}

      {/* CHAT */}
      <div style={S.chatWidget}>
        {chatOpen && (
          <div style={S.chatWindow}>
            <div style={S.chatHeader}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Icon name="cpu" size={16} color="#fff" />
                </div>
                <div>
                  <div style={{ color:"#F5ECD7", fontFamily:"'Nunito Sans','Arial',sans-serif", fontWeight:700, fontSize:13 }}>Kahu</div>
                  <div style={{ color:"#D4903C", fontFamily:"'Nunito Sans','Arial',sans-serif", fontSize:10 }}>AI Library Assistant · Online</div>
                </div>
              </div>
              <button onClick={()=>setChatOpen(false)} style={{ background:"none", border:"none", cursor:"pointer", display:"flex" }}><Icon name="x" size={16} color="rgba(245,236,215,0.6)" /></button>
            </div>
            <div style={S.chatMessages}>
              {messages.map((m,i)=><div key={i} style={S.chatMsg(m.from)}>{m.text}</div>)}
              <div ref={chatEndRef} />
            </div>
            <div style={{ padding:"8px 12px", display:"flex", gap:5, flexWrap:"wrap", borderTop:`1px solid ${t.border}` }}>
              {["Find Mindanao books","How to borrow?","Show e-books","Library hours"].map(p=>(
                <button key={p} onClick={()=>sendChat(p)}
                  style={{ padding:"4px 10px", borderRadius:10, background:t.surface2, border:`1px solid ${t.border}`, fontSize:11, color:t.textSec, cursor:"pointer", fontFamily:"'Nunito Sans','Arial',sans-serif" }}>
                  {p}
                </button>
              ))}
            </div>
            <div style={{ display:"flex", padding:"10px 12px", gap:8, borderTop:`1px solid ${t.border}` }}>
              <input style={{ flex:1, padding:"8px 14px", borderRadius:20, border:`1px solid ${t.inputBorder}`, background:t.inputBg, fontSize:13, fontFamily:"'Nunito Sans','Arial',sans-serif", outline:"none", color:t.text }}
                placeholder="Ask Kahu anything..." value={chatInput} onChange={e=>setChatInput(e.target.value)}
                onKeyDown={e=>{if(e.key==="Enter")sendChat();}} />
              <button onClick={()=>sendChat()} style={{ width:34, height:34, borderRadius:10, background:`linear-gradient(135deg,${t.accent},${t.accentDark})`, border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Icon name="send" size={14} color="#fff" />
              </button>
            </div>
          </div>
        )}
        <button style={S.chatBubble} onClick={()=>setChatOpen(!chatOpen)}>
          <Icon name={chatOpen?"x":"cpu"} size={22} color="#fff" />
        </button>
      </div>

      {/* NOTIFICATION */}
      {notification && <div style={S.notif}>{notification}</div>}
    </div>
  );
}
