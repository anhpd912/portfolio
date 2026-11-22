export type TimelineEntry = {
  period: string;
  role: string;
  org: string;
  meta: string;
  detail: string;
  highlight?: string;
  current?: boolean;
};

export const TIMELINE: TimelineEntry[] = [
  {
    period: "08/2026 - Present",
    role: "Backend & Systems Integration Engineer",
    org: "Viettel Telecom",
    meta: "Hanoi, Vietnam",
    detail:
      "Developing mission-critical platforms: Starlink Satellite Management Gateway (interfacing with Starlink API V2 & Viettel BSS via Apache CXF SOAP, Kafka, Redis Sentinel) and Counter Verification & Kiosk System (Microservices Façade / ACL, Redis CAS, STOMP WebSocket).",
    highlight: "Starlink V2 · Apache Kafka · Redis CAS · K8s",
    current: true,
  },
  {
    period: "11/2025 - 07/2026",
    role: "Korean Software Engineer (Fresher Program)",
    org: "FPT Software",
    meta: "Hanoi, Vietnam",
    detail:
      "Engineered enterprise RESTful API services for international Korean client projects within a modular monolithic architecture. Directly collaborated with Korean stakeholders using TOPIK 5 fluency to clarify requirements.",
    highlight: "FPT Software Academy Scholarship (04/2025)",
  },
  {
    period: "2022 - 2026",
    role: "B.S. Software Engineering",
    org: "FPT University Ha Noi",
    meta: "Korean SE specialization",
    detail:
      "Distributed systems, database architecture, and enterprise software engineering taught alongside Korean language and business culture. Active in JS Club Expertise Department.",
    highlight: "GPA 3.5 / 4.0 · TOPIK 5 (Score: 201) · TOEIC 750",
  },
  {
    period: "2019 - 2022",
    role: "High School Diploma",
    org: "THPT Nam Duyên Hà",
    meta: "Thái Bình",
    detail:
      "Natural sciences track. Competed on the school physics team through the provincial olympiad cycle.",
    highlight: "Third Prize, Thái Bình Provincial Physics Olympiad (2022)",
  },
];
