export type TestimonialCardTheme = "mint" | "blue" | "dark";

export interface TestimonialItem {
  id: string;
  customerName: string;
  designation: string;
  quote: string;
  avatarUrl: string | null;
  cardTheme: TestimonialCardTheme;
}

export const defaultTestimonials: TestimonialItem[] = [
  {
    id: "1",
    customerName: "Rajeshwar Mehta",
    designation: "Founder, Enigma Precision",
    quote:
      "Three Arrows Legacy has transformed how our family approaches long-term equity and SIP allocation. Their quarterly reviews and clear risk discipline give us genuine peace of mind.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/68/68c583189c0e1ce21e113c290c7052e2293db7036c14e54a632fb15290d9b8c4.jpg",
    cardTheme: "mint",
  },
  {
    id: "2",
    customerName: "Rika Shinoda",
    designation: "Managing Director, Kintsugi Labs",
    quote:
      "Onboarding our corporate treasury and Demat mandate was seamless—their advisory depth truly stands out.",
    avatarUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    cardTheme: "blue",
  },
  {
    id: "3",
    customerName: "Vikramaditya Rao",
    designation: "CEO, OdeaoLabs India",
    quote:
      "Their team pairs Nuvama Wealth's institutional execution with real human responsiveness on every IPO and bond allocation.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/d7/d7ef0bb3c8517d3cb8bd73c054a87fcfbe86f836cff141a280a6431faa73847a.jpg",
    cardTheme: "dark",
  },
  {
    id: "4",
    customerName: "Arjun Kapoor",
    designation: "Director, Labsbo Ventures",
    quote:
      "Clear fee transparency and structured PMS due diligence—Three Arrows Legacy exceeded our expectations from day one.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/aa/aaff9c71c06802290840b09e412d9d7a92159d3182cb1fb0e88c216711d27e47.jpg",
    cardTheme: "dark",
  },
  {
    id: "5",
    customerName: "Steven Sunny",
    designation: "Co-Founder, Boxefi",
    quote:
      "Their investor servicing desk is exceptional—always available for KYC updates, ASBA guidance, and portfolio rebalancing.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/34/34e73337944b73c8b25343cb5ff45ac43bb85358b64dc8d54f88769191d55253.jpg",
    cardTheme: "dark",
  },
  {
    id: "6",
    customerName: "Siddharth Nair",
    designation: "Partner, Horizon Infra",
    quote:
      "Three Arrows Legacy has been a key partner in structuring our multi-asset retirement and fixed-income ladder.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/5f/5fd63161d12eb2ed836aba11edd36efd6824e27b6a96151c1ee998a037b50f6d.jpg",
    cardTheme: "blue",
  },
  {
    id: "7",
    customerName: "Paul Brauch",
    designation: "CTO, Spectrum Systems",
    quote:
      "Three Arrows Legacy has been a true turning point for our wealth journey. Their patient planning, combined with Nuvama Wealth's deep research and governance, has made a lasting impact on our family's financial confidence.",
    avatarUrl:
      "https://cdn.21st.dev/assets/mirror/03/037ea54a1e1b16d4cb42b0ef3d87b27d6b39d3ced535afa3f97ef861753b6ea8.jpg",
    cardTheme: "mint",
  },
];
