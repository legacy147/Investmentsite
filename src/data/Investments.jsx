export const investments = [
  {
    id: 1,
    title: "Tech Growth Fund",
    description: "High-growth technology sector investments with focus on AI and cloud computing",
    minInvestment: 5000,
    maxInvestment: 1000000,
    expectedReturn: "15-20%",
    riskLevel: "Moderate-High",
    termLength: "3-5 years",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    category: "tech",
    featured: true,
    performance: [
      { year: 2023, return: 18.5 },
      { year: 2024, return: 22.3 },
      { year: 2025, return: 15.8 },
      { year: 2026, return: 19.2 },
    ],
    features: [
      "Diversified tech portfolio",
      "Expert management team",
      "Quarterly dividends",
      "Liquidity options",
    ]
  },
  {
    id: 2,
    title: "Real Estate Income Fund",
    description: "Commercial real estate investments generating steady monthly income",
    minInvestment: 10000,
    maxInvestment: 500000,
    expectedReturn: "8-12%",
    riskLevel: "Moderate",
    termLength: "5-7 years",
    image: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80",
    category: "realestate",
    featured: true,
    performance: [
      { year: 2023, return: 9.2 },
      { year: 2024, return: 10.5 },
      { year: 2025, return: 8.7 },
      { year: 2026, return: 11.3 },
    ],
    features: [
      "Monthly income distributions",
      "Inflation protection",
      "Professional property management",
      "Tax advantages",
    ]
  },
  {
    id: 3,
    title: "Green Energy Portfolio",
    description: "Sustainable energy investments in solar, wind, and renewable technologies",
    minInvestment: 2500,
    maxInvestment: 250000,
    expectedReturn: "12-18%",
    riskLevel: "Moderate",
    termLength: "4-6 years",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80",
    category: "green",
    featured: true,
    performance: [
      { year: 2023, return: 14.2 },
      { year: 2024, return: 16.8 },
      { year: 2025, return: 13.5 },
      { year: 2026, return: 17.9 },
    ],
    features: [
      "ESG focused investments",
      "Government incentives",
      "Carbon credit benefits",
      "Sustainable impact",
    ]
  },
  {
    id: 4,
    title: "Healthcare Innovation Fund",
    description: "Biotech and healthcare technology companies driving medical breakthroughs",
    minInvestment: 5000,
    maxInvestment: 750000,
    expectedReturn: "10-25%",
    riskLevel: "High",
    termLength: "5-8 years",
    image: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    category: "healthcare",
    featured: false,
    performance: [
      { year: 2023, return: 21.3 },
      { year: 2024, return: 18.7 },
      { year: 2025, return: 12.4 },
      { year: 2026, return: 24.1 },
    ],
    features: [
      "Cutting-edge medical research",
      "Patent-protected technologies",
      "Aging population focus",
      "Global healthcare trends",
    ]
  },
  {
    id: 5,
    title: "Emerging Markets Bond Fund",
    description: "Government and corporate bonds from high-growth emerging economies",
    minInvestment: 10000,
    maxInvestment: 1000000,
    expectedReturn: "7-11%",
    riskLevel: "Moderate",
    termLength: "3-5 years",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    category: "bonds",
    featured: false,
    performance: [
      { year: 2023, return: 8.2 },
      { year: 2024, return: 9.8 },
      { year: 2025, return: 7.5 },
      { year: 2026, return: 10.1 },
    ],
    features: [
      "Regular interest payments",
      "Currency diversification",
      "Professional credit analysis",
      "Liquidity options",
    ]
  },
  {
    id: 6,
    title: "Private Equity Venture Fund",
    description: "Early-stage investments in disruptive startups with high growth potential",
    minInvestment: 50000,
    maxInvestment: 2000000,
    expectedReturn: "20-30%",
    riskLevel: "Very High",
    termLength: "7-10 years",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
    category: "privateequity",
    featured: false,
    performance: [
      { year: 2023, return: 27.3 },
      { year: 2024, return: 31.5 },
      { year: 2025, return: 18.9 },
      { year: 2026, return: 24.7 },
    ],
    features: [
      "Access to unicorn startups",
      "Active board participation",
      "Value-add mentorship",
      "Exit strategies",
    ]
  }
];

export const stats = {
  totalInvestors: 15000,
  totalInvested: 250000000,
  averageReturn: 14.5,
  activeInvestments: 45,
  countries: 12,
  yearsActive: 8
};

export const testimonials = [
  {
    id: 1,
    name: "Robert Chen",
    role: "Tech Entrepreneur",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "I've been investing with them for 5 years. The returns have consistently exceeded my expectations. Their tech fund is particularly impressive.",
    rating: 5,
    investment: "Tech Growth Fund"
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Real Estate Developer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    content: "The real estate fund provides steady monthly income. The team is professional and transparent about all investments.",
    rating: 5,
    investment: "Real Estate Income Fund"
  },
  {
    id: 3,
    name: "Michael Johnson",
    role: "Retired Executive",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    content: "Diversified portfolio with excellent risk management. I appreciate their conservative approach while still delivering solid returns.",
    rating: 5,
    investment: "Multiple Funds"
  }
];