const ITEMS = [
  { id: "ITM-001", type: "found", title: "UM Student Smart Card (Matric)", cat: "Student ID / Cards", loc: "Block A · Lecture Hall 1", date: "2026-12-12", icon: "🪪", status: "Unclaimed", desc: "Found near front row seat after WIA2006 lecture. Held at FCSIT Main Office." },
  { id: "ITM-002", type: "found", title: "Casio fx-570EX Calculator", cat: "Electronics", loc: "Block B · Makmal Komputer 3", date: "2026-12-11", icon: "🧮", status: "Claim Under Review", desc: "Black calculator with a small blue sticker on the back cover. Stored at Security Booth." },
  { id: "ITM-003", type: "lost", title: "Apple AirPods Pro Case (White)", cat: "Electronics", loc: "FCSIT Student Lounge", date: "2026-12-13", icon: "🎧", status: "Unclaimed", desc: "Lost around 3:00 PM near the charging tables. Has a clear silicone sleeve." },
  { id: "ITM-004", type: "exchange", title: "Systems Analysis & Design (Tilley, 12th Ed.)", cat: "Textbooks", loc: "FCSIT Foyer · Pickup", date: "2026-12-10", icon: "📘", status: "Unclaimed", desc: "Clean condition with light pencil notes. Free to pass on to junior FCSIT students." },
  { id: "ITM-005", type: "exchange", title: "Arduino Uno + Breadboard IoT Kit", cat: "Lab Kits / Components", loc: "Block A · Embedded Lab", date: "2026-12-09", icon: "🔌", status: "Unclaimed", desc: "Complete starter kit with jumper wires, LEDs, and ultrasonic sensor." },
  { id: "ITM-006", type: "found", title: "Silver Tumbler Bottle (500ml)", cat: "Accessories / Keys", loc: "Block A · Seminar Room 2", date: "2026-12-08", icon: "🧴", status: "Unclaimed", desc: "Left on side desk after tutorial session. Held at Block A Admin Counter." },
  { id: "ITM-007", type: "found", title: "SanDisk 64GB USB Flash Drive", cat: "Electronics", loc: "Block B · Lab 4", date: "2026-12-07", icon: "💾", status: "Returned", desc: "Verified owner via folder contents and returned at FCSIT Office." },
  { id: "ITM-008", type: "lost", title: "Hostel Keychain with Black Lanyard", cat: "Accessories / Keys", loc: "FCSIT Car Park Walkway", date: "2026-12-12", icon: "🔑", status: "Unclaimed", desc: "Two silver keys and a green RFID tag on a UM lanyard." },
  { id: "ITM-009", type: "exchange", title: "Data Structures & Algorithms Notes Pack", cat: "Textbooks", loc: "FCSIT Library Corner", date: "2026-12-06", icon: "📚", status: "Unclaimed", desc: "Printed past-year tutorial solutions and handwritten summary sheets." },
  { id: "ITM-010", type: "found", title: "Logitech Wireless Mouse (Grey)", cat: "Electronics", loc: "Block B · Tutorial Room 1", date: "2026-12-05", icon: "🖱️", status: "Archived", desc: "Claimed and archived after 7-day verification." }
];

const CLAIMS = [
  { id: "CLM-101", itemId: "ITM-002", itemTitle: "Casio fx-570EX Calculator", matric: "25067254/1", proof: "Has my initials 'ZM' scratched inside the battery cover.", status: "Pending Review", date: "2026-12-13" },
  { id: "CLM-102", itemId: "ITM-007", itemTitle: "SanDisk 64GB USB Flash Drive", matric: "25059218/1", proof: "Contains folder 'WIA2006_Hana' with project drafts.", status: "Approved", date: "2026-12-08" }
];
