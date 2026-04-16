import { LucideIcon, BookOpen, Cpu, Network, Radio, Zap, Globe, ShoppingCart, GraduationCap, HeartPulse, Landmark, Tractor, MonitorPlay, Layers, ShieldAlert } from 'lucide-react';

export type Tier = 'S' | 'A' | 'B';

export interface Question {
  id: string;
  text: string;
  years: string[];
  marks: string;
}

export interface Topic {
  id: string;
  title: string;
  tier: Tier;
  questions: Question[];
  frequency: number;
}

export interface Unit {
  id: number;
  title: string;
  icon: LucideIcon;
  topics: Topic[];
}

export const ICT_DATA: Unit[] = [
  {
    id: 1,
    title: "Introduction: IT Concepts & Applications",
    icon: BookOpen,
    topics: [
      {
        id: "concept-data-info",
        title: "Data vs Information & Role of IT",
        tier: "S",
        frequency: 5,
        questions: [
          { id: "q1-1", text: "What is ICT and how does it differ from IT?", years: ["Image 1"], marks: "3" },
          { id: "q1-2", text: "Define the term \"data\" and differentiate it from \"information\".", years: ["Image 1"], marks: "4" },
          { id: "q1-3", text: "Define the term \"Information\" and write the contribution of Information Technology in modern society.", years: ["Image 2", "Image 4"], marks: "2+3 / 5" },
          { id: "q1-4", text: "Write the elements of information technology in brief.", years: ["Image 2", "Image 4"], marks: "3" },
          { id: "q1-5", text: "Evaluate the differences between information technology and computer science.", years: ["Image 1", "Image 3"], marks: "3" },
          { id: "q1-6", text: "Justify the role of Information Technology in today's world.", years: ["Image 3"], marks: "4" },
          { id: "q1-7", text: "Discuss the influences of information and communication technology in national development.", years: ["Image 2", "Image 4"], marks: "3" },
          { id: "q1-8", text: "Explain the idea - \"The influences of information technology in education sector is unlimited\".", years: ["Image 2", "Image 4"], marks: "3" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Computer Fundamentals",
    icon: Cpu,
    topics: [
      {
        id: "computer-arch",
        title: "Hardware, CPU & Memory",
        tier: "S",
        frequency: 4,
        questions: [
          { id: "q2-1", text: "What is a computer? Name the five basic components of a computer system.", years: ["Image 1"], marks: "4" },
          { id: "q2-2", text: "Name the main components of the CPU.", years: ["Image 1"], marks: "3" },
          { id: "q2-3", text: "Describe different types of computer memory.", years: ["Image 1"], marks: "4" },
          { id: "q2-4", text: "Define the term bus and port.", years: ["Image 1"], marks: "2" },
          { id: "q2-5", text: "Briefly describe the basic logical structure of computers for converting raw input data into information useful to users.", years: ["Image 2"], marks: "6" },
          { id: "q2-6", text: "What do you understand by computer? Categories and explain Computer functions based on its Size.", years: ["Image 3"], marks: "2+4" },
          { id: "q2-7", text: "Explain the key characteristics of a computer.", years: ["Image 2"], marks: "5" }
        ]
      },
      {
        id: "generations-quantum",
        title: "Generations & Quantum Computing",
        tier: "A",
        frequency: 2,
        questions: [
          { id: "q2-8", text: "What is generation of computer? Explain different generation of computers with example.", years: ["Image 1"], marks: "4" },
          { id: "q2-9", text: "Explain the terms bit to qubit and quantum computer.", years: ["Image 1", "Image 3"], marks: "4.5 / 4" },
          { id: "q2-10", text: "What is quantum information science and technology?", years: ["Image 1"], marks: "1.5" },
          { id: "q2-11", text: "Evaluate the difference between quantum computer and classical computer.", years: ["Image 3"], marks: "4" },
          { id: "q2-12", text: "Discuss about human brain and super computer. Evaluate the difference between human brain and a super computer.", years: ["Image 3"], marks: "4+4" }
        ]
      },
      {
        id: "software",
        title: "Software & Data Units",
        tier: "A",
        frequency: 2,
        questions: [
          { id: "q2-13", text: "What do you mean by software? Discuss about different types of software used in computer system.", years: ["Image 1"], marks: "4" },
          { id: "q2-14", text: "What are the differences between system software and application software?", years: ["Image 1", "Image 2"], marks: "3 / 5" },
          { id: "q2-15", text: "Converts X bit of data into KB, MB, and TB respectively.", years: ["Image 2"], marks: "4" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Basic Communication Systems",
    icon: Network,
    topics: [
      {
        id: "comm-sys-basics",
        title: "Communication System & Bandwidth",
        tier: "S",
        frequency: 5,
        questions: [
          { id: "q3-1", text: "What is a communication system? Explain the basic components of a communication system with a neat diagram.", years: ["Image 1", "Image 2", "Image 4"], marks: "1+5 / 6" },
          { id: "q3-2", text: "What is Data communication? Describe the component of Data Communication.", years: ["Image 4"], marks: "4" },
          { id: "q3-3", text: "What are the series of process involved in the communication process?", years: ["Image 2"], marks: "4" },
          { id: "q3-4", text: "Define bandwidth of a signal. Upon which factor the bandwidth in the data transmission depends?", years: ["Image 2", "Image 3"], marks: "4" },
          { id: "q3-5", text: "Write the frequency ranges in communication system. What do you mean by narrow banding?", years: ["Image 2"], marks: "3 + 2" },
          { id: "q3-6", text: "Mention the main problems associated with the line communication and radio communication.", years: ["Image 2"], marks: "4" },
          { id: "q3-7", text: "Write about Wireless communication System.", years: ["Image 4"], marks: "4" },
          { id: "q3-8", text: "How does radio communication useful during natural disasters?", years: ["Image 1"], marks: "2" }
        ]
      },
      {
        id: "networking",
        title: "Networking, Types & internet",
        tier: "S",
        frequency: 4,
        questions: [
          { id: "q3-9", text: "What do you understand by computer network? What are the essential components of networking?", years: ["Image 1"], marks: "2+2" },
          { id: "q3-10", text: "Describe briefly different types of computer networks. Discuss about different types of networks based on geographical coverage and channel.", years: ["Image 1", "Image 3", "Image 4"], marks: "4 / 6" },
          { id: "q3-11", text: "What are the advantages and disadvantages of wide area network (WAN)?", years: ["Image 3", "Image 4", "Image 2"], marks: "4 / 3" },
          { id: "q3-12", text: "Given a scenario where a company wants to expand its network across different cities, suggest a suitable network architecture and justify your choice.", years: ["Image 1"], marks: "4" },
          { id: "q3-13", text: "Why is the computer network so important?", years: ["Image 3", "Image 4"], marks: "2" },
          { id: "q3-14", text: "Define the term: Internet, ISP, WWW and email.", years: ["Image 1", "Image 4"], marks: "4" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Internet of Things (IoT)",
    icon: Zap,
    topics: [
      {
        id: "iot-basics",
        title: "IoT Architecture, Benefits & Applications",
        tier: "S",
        frequency: 4,
        questions: [
          { id: "q4-1", text: "What do you mean by internet of Things (IoT)? Write down the benefits of IoT.", years: ["Image 2", "Image 3", "Image 4"], marks: "4 / 4 / 4" },
          { id: "q4-2", text: "Explain the three layers architecture of IoT system. Describe the mechanism of three layers architecture of IoT when you are monitoring your organization in home from abroad.", years: ["Image 2", "Image 3", "Image 4"], marks: "6 / 5" },
          { id: "q4-3", text: "Explain the working process of IoT. Briefly describe the characteristics of IoT.", years: ["Image 2", "Image 4"], marks: "4 / 5" },
          { id: "q4-4", text: "Write some of the most IoT applications. How does the IoT affect our everyday lives?", years: ["Image 2", "Image 3", "Image 4"], marks: "4 / 3 / 4" },
          { id: "q4-5", text: "What are the elements needed to deliver the functionality of IoT?", years: ["Image 2", "Image 4"], marks: "4" },
          { id: "q4-6", text: "What are the challenges of IoT?", years: ["Image 2", "Image 3", "Image 4"], marks: "3 / 4 / 3" },
          { id: "q4-7", text: "What are sensors? Distinguish between active sensors and passive sensors.", years: ["Image 2", "Image 3", "Image 4"], marks: "3 / 4 / 3" },
          { id: "q4-8", text: "What do you mean by IoT Gateway?", years: ["Image 3"], marks: "2" }
        ]
      },
      {
        id: "iot-scenarios",
        title: "IoT Design & Scenario Questions",
        tier: "S",
        frequency: 2,
        questions: [
          { id: "q4-9", text: "Design a system using IoT that reduce energy bills and increases home security. What devices would be needed?", years: ["Image 1"], marks: "6" },
          { id: "q4-10", text: "Create a cost-effective IoT solution for small-scale farmers in your region. What sensors and communication methods would you use? How would you train the farmers?", years: ["Image 1"], marks: "8" }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Real Life IT Applications",
    icon: Globe,
    topics: [
      {
        id: "office-auto",
        title: "Office Automation & Video Conferencing",
        tier: "S",
        frequency: 3,
        questions: [
          { id: "q5-1", text: "What is office automation system? Write down the benefits of an office automation system.", years: ["Image 2", "Image 3", "Image 4"], marks: "5" },
          { id: "q5-2", text: "What is video conferencing? How video conferencing works? What are the components of video conferencing system?", years: ["Image 2", "Image 3", "Image 4"], marks: "4 + 2" }
        ]
      },
      {
        id: "e-services",
        title: "E-Services (Gov, Agri, Commerce, Health)",
        tier: "S",
        frequency: 4,
        questions: [
          { id: "q5-3", text: "Describe the Role of ICT in Establishing E-Government System.", years: ["Image 1", "Image 2", "Image 3", "Image 4"], marks: "4 / 3 / 5" },
          { id: "q5-4", text: "What is E-commerce? Write down the advantages of E-commerce.", years: ["Image 1", "Image 2", "Image 4"], marks: "2 / 4 / 4" },
          { id: "q5-5", text: "Discuss the importance of E-agriculture.", years: ["Image 2", "Image 4"], marks: "3" },
          { id: "q5-6", text: "Explain the terms: desktop publishing systems, e-learning and e-agriculture.", years: ["Image 1"], marks: "6" },
          { id: "q5-7", text: "What is E-learning? Write down the benefits of E-learning for students.", years: ["Image 3"], marks: "5" },
          { id: "q5-8", text: "Write short note on e-health.", years: ["Image 1"], marks: "3" },
          { id: "q5-9", text: "How can mobile banking be considered as an ICT application?", years: ["Image 1"], marks: "4" },
          { id: "q5-10", text: "What are the platforms uses in E-Entertainments?", years: ["Image 2", "Image 4"], marks: "4" },
          { id: "q5-11", text: "Explain real-life application of IT. Describe the future trend of IT applications.", years: ["Image 1"], marks: "3 + 2" }
        ]
      }
    ]
  }
];

