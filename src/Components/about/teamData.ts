/**
 * Official ENVA '27 Core Team roster populated verbatim from the provided
 * Google Sheet (33 members across 9 departments).
 *
 * All 27 uploaded photographs under `/public/Team/` are matched 1-to-1 to
 * their respective member. The two uploaded `.HEIC` files (`anshuman core.HEIC`
 * and `niharika evm.HEIC`) were converted to browser-compatible JPEGs
 * (`anshuman-mishra.jpg` and `niharika.jpg`); originals remain untouched.
 *
 * The 6 members with no photo in the sheet/folder keep `photo: null` and
 * display the designed vintage portrait fallback.
 */
export interface TeamMember {
  /** Stable unique key for rendering. */
  id: string;
  /** Member's full name verbatim from the official sheet. */
  name: string;
  /** Member's role / designation (empty when not listed in the sheet). */
  designation: string;
  /** Department name verbatim from the official sheet (trailing whitespace trimmed). */
  department: string;
  /** Local image path under `/public/Team/` or `null` when unavailable. */
  photo: string | null;
  /** Optional custom alt text for accessibility. */
  alt?: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  // Senior Core Committee
  {
    id: "ashmita-dhaka",
    name: "Ashmita Dhaka",
    designation: "",
    department: "Senior Core Committee",
    photo: null,
  },
  {
    id: "arnav-thakur",
    name: "Arnav Thakur",
    designation: "",
    department: "Senior Core Committee",
    photo: "/Team/Arnav_Thakur%20core.jpg",
  },
  {
    id: "rashmi-choudhary",
    name: "Rashmi Choudhary",
    designation: "",
    department: "Senior Core Committee",
    photo: "/Team/Rashmi%20Choudhary%20core.webp",
  },
  {
    id: "anshuman-mishra",
    name: "Anshuman Mishra",
    designation: "",
    department: "Senior Core Committee",
    photo: "/Team/anshuman-mishra.jpg",
  },
  {
    id: "dhruv-singh",
    name: "Dhruv Singh",
    designation: "",
    department: "Senior Core Committee",
    photo: "/Team/dhruv%20core.png",
  },

  // Design Department
  {
    id: "owais-afzal",
    name: "Owais Afzal",
    designation: "",
    department: "Design Department",
    photo: null,
  },
  {
    id: "hemang",
    name: "Hemang",
    designation: "",
    department: "Design Department",
    photo: null,
  },
  {
    id: "anand-mishra",
    name: "Anand Mishra",
    designation: "",
    department: "Design Department",
    photo: null,
  },
  {
    id: "bhaskar-singh",
    name: "Bhaskar Singh",
    designation: "",
    department: "Design Department",
    photo: null,
  },

  // Creativity Department
  {
    id: "kavya",
    name: "Kavya",
    designation: "",
    department: "Creativity Department",
    photo: "/Team/Kavya%20creativity.jpg",
  },
  {
    id: "pranjal",
    name: "Pranjal",
    designation: "",
    department: "Creativity Department",
    photo: null,
  },
  {
    id: "unnati-dedha",
    name: "Unnati Dedha",
    designation: "",
    department: "Creativity Department",
    photo: "/Team/Unnati%20Dedha_creativity.PNG",
  },
  {
    id: "kanishka",
    name: "Kanishka",
    designation: "",
    department: "Creativity Department",
    photo: "/Team/Kanishka%20creativity.jpg",
  },

  // Social Media Department
  {
    id: "manvi",
    name: "Manvi",
    designation: "",
    department: "Social Media Department",
    photo: "/Team/manvi%20social%20media.jpg",
  },
  {
    id: "akshit",
    name: "Akshit",
    designation: "",
    department: "Social Media Department",
    photo: "/Team/akshit%20smm.png",
  },
  {
    id: "aryan-kashyap",
    name: "Aryan Kashyap",
    designation: "",
    department: "Social Media Department",
    photo: "/Team/Aryan%20Kashyap%20social%20media.jpg",
  },
  {
    id: "sneha-gupta",
    name: "Sneha Gupta",
    designation: "",
    department: "Social Media Department",
    photo: "/Team/Sneha%20%20social%20media.jpg",
  },

  // Event Management & Publicity
  {
    id: "vasu-garg",
    name: "Vasu Garg",
    designation: "",
    department: "Event Management & Publicity",
    photo: "/Team/Vasu%20Garg%20evm.png",
  },
  {
    id: "yoshi",
    name: "Yoshi",
    designation: "",
    department: "Event Management & Publicity",
    photo: "/Team/yoshi%20evm.png",
  },
  {
    id: "shubham",
    name: "Shubham",
    designation: "",
    department: "Event Management & Publicity",
    photo: "/Team/shubham%20evm.jpg",
  },
  {
    id: "niharika",
    name: "Niharika",
    designation: "",
    department: "Event Management & Publicity",
    photo: "/Team/niharika.jpg",
  },

  // Technical
  {
    id: "hitesh",
    name: "Hitesh",
    designation: "",
    department: "Technical",
    photo: "/Team/Hitesh%20technical.jpg",
  },
  {
    id: "akriti",
    name: "Akriti",
    designation: "",
    department: "Technical",
    photo: "/Team/Akriti%20Agarwal%20technical.jpg",
  },
  {
    id: "krishna-garg",
    name: "Krishna Garg",
    designation: "",
    department: "Technical",
    photo: "/Team/Krishna%20Garg%20technical.jpeg",
  },

  // PR Department
  {
    id: "ramanpreet-singh",
    name: "Ramanpreet Singh",
    designation: "",
    department: "PR Department",
    photo: "/Team/ramanpreet%20pr.jpg",
  },
  {
    id: "armaandeep-singh",
    name: "Armaandeep Singh",
    designation: "",
    department: "PR Department",
    photo: "/Team/armaandeep%20pr.jpg",
  },

  // Content Dept
  {
    id: "aditi",
    name: "Aditi",
    designation: "",
    department: "Content Dept",
    photo: "/Team/aditi%20content.jpg",
  },
  {
    id: "bhoomi",
    name: "Bhoomi",
    designation: "",
    department: "Content Dept",
    photo: "/Team/Bhoomi%20Agrawal%20content.jpg",
  },
  {
    id: "rachit",
    name: "Rachit",
    designation: "",
    department: "Content Dept",
    photo: "/Team/rachit%20content.jpg",
  },
  {
    id: "ritik-kumar",
    name: "Ritik Kumar",
    designation: "",
    department: "Content Dept",
    photo: "/Team/Ritik_Content.png",
  },

  // Photography Department
  {
    id: "saksham",
    name: "Saksham",
    designation: "",
    department: "Photography Department",
    photo: "/Team/saksham%20photography.jpg",
  },
  {
    id: "maanamrit",
    name: "Maanamrit",
    designation: "",
    department: "Photography Department",
    photo: "/Team/MaanAmrit%20photography.jpg",
  },
  {
    id: "saiansh",
    name: "Saiansh",
    designation: "",
    department: "Photography Department",
    photo: "/Team/Saiansh%20Photography.jpg",
  },
];
