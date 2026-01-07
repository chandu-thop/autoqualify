// Investment Options Data for 80% Loan Amount Investment Strategy
// Historical 4-year returns data (for demonstration - replace with real API in production)

export interface InvestmentOption {
  id: string;
  name: string;
  type: 'Stock' | 'Mutual Fund' | 'ETF' | 'Index Fund' | 'Fixed Deposit' | 'Government Scheme' | 'Government Bond';
  category: string;
  fourYearReturn: number; // Percentage return over 4 years
  cagr: number; // Compound Annual Growth Rate
  riskLevel: 'Low' | 'Medium' | 'High';
  description: string;
  historicalData: {
    month: string;
    value: number; // Value of ₹100 invested
  }[];
}

export const investmentOptions: InvestmentOption[] = [
  {
    id: '1',
    name: 'Nifty 50 Index Fund',
    type: 'Index Fund',
    category: 'Large Cap Equity',
    fourYearReturn: 68.5,
    cagr: 13.8,
    riskLevel: 'Medium',
    description: 'Tracks the top 50 companies on NSE, providing diversified exposure to India\'s largest companies.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 108 },
      { month: 'Jul 2021', value: 115 },
      { month: 'Oct 2021', value: 122 },
      { month: 'Jan 2022', value: 118 },
      { month: 'Apr 2022', value: 120 },
      { month: 'Jul 2022', value: 126 },
      { month: 'Oct 2022', value: 132 },
      { month: 'Jan 2023', value: 135 },
      { month: 'Apr 2023', value: 142 },
      { month: 'Jul 2023', value: 148 },
      { month: 'Oct 2023', value: 155 },
      { month: 'Jan 2024', value: 160 },
      { month: 'Apr 2024', value: 163 },
      { month: 'Jul 2024', value: 166 },
      { month: 'Oct 2024', value: 168.5 }
    ]
  },
  {
    id: '9',
    name: 'Bank Fixed Deposit (FD)',
    type: 'Fixed Deposit',
    category: 'Guaranteed Returns',
    fourYearReturn: 32.0,
    cagr: 7.2,
    riskLevel: 'Low',
    description: 'Bank FDs offer guaranteed returns with principal protection. Interest rates vary by bank and tenure.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 102 },
      { month: 'Jul 2021', value: 104 },
      { month: 'Oct 2021', value: 106 },
      { month: 'Jan 2022', value: 108 },
      { month: 'Apr 2022', value: 110 },
      { month: 'Jul 2022', value: 112 },
      { month: 'Oct 2022', value: 114 },
      { month: 'Jan 2023', value: 116 },
      { month: 'Apr 2023', value: 118 },
      { month: 'Jul 2023', value: 120 },
      { month: 'Oct 2023', value: 122 },
      { month: 'Jan 2024', value: 124 },
      { month: 'Apr 2024', value: 127 },
      { month: 'Jul 2024', value: 129 },
      { month: 'Oct 2024', value: 132 }
    ]
  },
  {
    id: '10',
    name: 'Public Provident Fund (PPF)',
    type: 'Government Scheme',
    category: 'Tax-Free Guaranteed',
    fourYearReturn: 30.8,
    cagr: 7.1,
    riskLevel: 'Low',
    description: 'Government-backed savings scheme with tax-free returns. Completely safe with sovereign guarantee.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 102 },
      { month: 'Jul 2021', value: 104 },
      { month: 'Oct 2021', value: 106 },
      { month: 'Jan 2022', value: 107 },
      { month: 'Apr 2022', value: 109 },
      { month: 'Jul 2022', value: 111 },
      { month: 'Oct 2022', value: 113 },
      { month: 'Jan 2023', value: 115 },
      { month: 'Apr 2023', value: 117 },
      { month: 'Jul 2023', value: 119 },
      { month: 'Oct 2023', value: 121 },
      { month: 'Jan 2024', value: 123 },
      { month: 'Apr 2024', value: 125 },
      { month: 'Jul 2024', value: 128 },
      { month: 'Oct 2024', value: 130.8 }
    ]
  },
  {
    id: '11',
    name: 'Government Securities (G-Secs)',
    type: 'Government Bond',
    category: 'Fixed Income',
    fourYearReturn: 34.5,
    cagr: 7.7,
    riskLevel: 'Low',
    description: 'Government bonds with assured interest. Zero default risk with sovereign backing.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 102 },
      { month: 'Jul 2021', value: 104 },
      { month: 'Oct 2021', value: 106 },
      { month: 'Jan 2022', value: 108 },
      { month: 'Apr 2022', value: 110 },
      { month: 'Jul 2022', value: 112 },
      { month: 'Oct 2022', value: 114 },
      { month: 'Jan 2023', value: 116 },
      { month: 'Apr 2023', value: 119 },
      { month: 'Jul 2023', value: 121 },
      { month: 'Oct 2023', value: 123 },
      { month: 'Jan 2024', value: 126 },
      { month: 'Apr 2024', value: 129 },
      { month: 'Jul 2024', value: 131 },
      { month: 'Oct 2024', value: 134.5 }
    ]
  },
  {
    id: '12',
    name: 'Corporate Fixed Deposits',
    type: 'Fixed Deposit',
    category: 'Fixed Income',
    fourYearReturn: 36.8,
    cagr: 8.2,
    riskLevel: 'Low',
    description: 'FDs from top-rated companies offering higher rates than banks. Choose AAA-rated companies for safety.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 102 },
      { month: 'Jul 2021', value: 104 },
      { month: 'Oct 2021', value: 107 },
      { month: 'Jan 2022', value: 109 },
      { month: 'Apr 2022', value: 111 },
      { month: 'Jul 2022', value: 113 },
      { month: 'Oct 2022', value: 115 },
      { month: 'Jan 2023', value: 118 },
      { month: 'Apr 2023', value: 120 },
      { month: 'Jul 2023', value: 122 },
      { month: 'Oct 2023', value: 125 },
      { month: 'Jan 2024', value: 128 },
      { month: 'Apr 2024', value: 131 },
      { month: 'Jul 2024', value: 134 },
      { month: 'Oct 2024', value: 136.8 }
    ]
  },
  {
    id: '13',
    name: 'Debt Mutual Funds',
    type: 'Mutual Fund',
    category: 'Fixed Income',
    fourYearReturn: 28.5,
    cagr: 6.5,
    riskLevel: 'Low',
    description: 'Invests in government securities and high-rated corporate bonds. Low risk with better tax efficiency.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 101 },
      { month: 'Jul 2021', value: 103 },
      { month: 'Oct 2021', value: 104 },
      { month: 'Jan 2022', value: 106 },
      { month: 'Apr 2022', value: 108 },
      { month: 'Jul 2022', value: 110 },
      { month: 'Oct 2022', value: 111 },
      { month: 'Jan 2023', value: 113 },
      { month: 'Apr 2023', value: 115 },
      { month: 'Jul 2023', value: 117 },
      { month: 'Oct 2023', value: 119 },
      { month: 'Jan 2024', value: 121 },
      { month: 'Apr 2024', value: 124 },
      { month: 'Jul 2024', value: 126 },
      { month: 'Oct 2024', value: 128.5 }
    ]
  },
  {
    id: '14',
    name: 'Sovereign Gold Bonds (SGB)',
    type: 'Government Bond',
    category: 'Gold Investment',
    fourYearReturn: 42.0,
    cagr: 9.2,
    riskLevel: 'Low',
    description: 'Government-issued gold bonds with 2.5% annual interest plus gold price appreciation. No storage hassle.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 103 },
      { month: 'Jul 2021', value: 106 },
      { month: 'Oct 2021', value: 108 },
      { month: 'Jan 2022', value: 110 },
      { month: 'Apr 2022', value: 113 },
      { month: 'Jul 2022', value: 115 },
      { month: 'Oct 2022', value: 117 },
      { month: 'Jan 2023', value: 120 },
      { month: 'Apr 2023', value: 123 },
      { month: 'Jul 2023', value: 126 },
      { month: 'Oct 2023', value: 129 },
      { month: 'Jan 2024', value: 133 },
      { month: 'Apr 2024', value: 136 },
      { month: 'Jul 2024', value: 139 },
      { month: 'Oct 2024', value: 142 }
    ]
  },
  {
    id: '15',
    name: 'National Savings Certificate',
    type: 'Government Scheme',
    category: 'Guaranteed Returns',
    fourYearReturn: 30.0,
    cagr: 6.8,
    riskLevel: 'Low',
    description: 'Post office savings scheme with guaranteed returns and tax benefits under Section 80C.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 102 },
      { month: 'Jul 2021', value: 103 },
      { month: 'Oct 2021', value: 105 },
      { month: 'Jan 2022', value: 107 },
      { month: 'Apr 2022', value: 109 },
      { month: 'Jul 2022', value: 111 },
      { month: 'Oct 2022', value: 113 },
      { month: 'Jan 2023', value: 115 },
      { month: 'Apr 2023', value: 117 },
      { month: 'Jul 2023', value: 119 },
      { month: 'Oct 2023', value: 121 },
      { month: 'Jan 2024', value: 123 },
      { month: 'Apr 2024', value: 125 },
      { month: 'Jul 2024', value: 127 },
      { month: 'Oct 2024', value: 130 }
    ]
  },
  {
    id: '2',
    name: 'HDFC Flexi Cap Fund',
    type: 'Mutual Fund',
    category: 'Flexi Cap Equity',
    fourYearReturn: 82.3,
    cagr: 16.2,
    riskLevel: 'Medium',
    description: 'Actively managed fund investing across market capitalizations with flexibility to adjust allocations.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 112 },
      { month: 'Jul 2021', value: 119 },
      { month: 'Oct 2021', value: 128 },
      { month: 'Jan 2022', value: 124 },
      { month: 'Apr 2022', value: 127 },
      { month: 'Jul 2022', value: 135 },
      { month: 'Oct 2022', value: 142 },
      { month: 'Jan 2023', value: 148 },
      { month: 'Apr 2023', value: 154 },
      { month: 'Jul 2023', value: 161 },
      { month: 'Oct 2023', value: 168 },
      { month: 'Jan 2024', value: 174 },
      { month: 'Apr 2024', value: 178 },
      { month: 'Jul 2024', value: 180 },
      { month: 'Oct 2024', value: 182.3 }
    ]
  },
  {
    id: '3',
    name: 'Reliance Industries',
    type: 'Stock',
    category: 'Large Cap Stock',
    fourYearReturn: 95.4,
    cagr: 18.2,
    riskLevel: 'High',
    description: 'India\'s largest private sector company with diverse business portfolio including energy, retail, and telecom.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 110 },
      { month: 'Jul 2021', value: 122 },
      { month: 'Oct 2021', value: 128 },
      { month: 'Jan 2022', value: 122 },
      { month: 'Apr 2022', value: 135 },
      { month: 'Jul 2022', value: 142 },
      { month: 'Oct 2022', value: 148 },
      { month: 'Jan 2023', value: 155 },
      { month: 'Apr 2023', value: 162 },
      { month: 'Jul 2023', value: 168 },
      { month: 'Oct 2023', value: 175 },
      { month: 'Jan 2024', value: 182 },
      { month: 'Apr 2024', value: 188 },
      { month: 'Jul 2024', value: 192 },
      { month: 'Oct 2024', value: 195.4 }
    ]
  },
  {
    id: '4',
    name: 'ICICI Prudential Bluechip Fund',
    type: 'Mutual Fund',
    category: 'Large Cap Equity',
    fourYearReturn: 75.8,
    cagr: 15.1,
    riskLevel: 'Medium',
    description: 'Invests predominantly in large-cap stocks with strong fundamentals and growth potential.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 109 },
      { month: 'Jul 2021', value: 117 },
      { month: 'Oct 2021', value: 124 },
      { month: 'Jan 2022', value: 120 },
      { month: 'Apr 2022', value: 123 },
      { month: 'Jul 2022', value: 130 },
      { month: 'Oct 2022', value: 137 },
      { month: 'Jan 2023', value: 142 },
      { month: 'Apr 2023', value: 148 },
      { month: 'Jul 2023', value: 154 },
      { month: 'Oct 2023', value: 160 },
      { month: 'Jan 2024', value: 166 },
      { month: 'Apr 2024', value: 170 },
      { month: 'Jul 2024', value: 173 },
      { month: 'Oct 2024', value: 175.8 }
    ]
  },
  {
    id: '5',
    name: 'Axis Mid Cap Fund',
    type: 'Mutual Fund',
    category: 'Mid Cap Equity',
    fourYearReturn: 105.6,
    cagr: 19.8,
    riskLevel: 'High',
    description: 'Focuses on mid-cap companies with high growth potential and market opportunities.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 115 },
      { month: 'Jul 2021', value: 125 },
      { month: 'Oct 2021', value: 135 },
      { month: 'Jan 2022', value: 128 },
      { month: 'Apr 2022', value: 132 },
      { month: 'Jul 2022', value: 142 },
      { month: 'Oct 2022', value: 152 },
      { month: 'Jan 2023', value: 160 },
      { month: 'Apr 2023', value: 168 },
      { month: 'Jul 2023', value: 176 },
      { month: 'Oct 2023', value: 184 },
      { month: 'Jan 2024', value: 192 },
      { month: 'Apr 2024', value: 198 },
      { month: 'Jul 2024', value: 202 },
      { month: 'Oct 2024', value: 205.6 }
    ]
  },
  {
    id: '6',
    name: 'HDFC Bank',
    type: 'Stock',
    category: 'Banking Stock',
    fourYearReturn: 71.2,
    cagr: 14.4,
    riskLevel: 'Medium',
    description: 'India\'s leading private sector bank with consistent performance and strong fundamentals.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 107 },
      { month: 'Jul 2021', value: 114 },
      { month: 'Oct 2021', value: 120 },
      { month: 'Jan 2022', value: 116 },
      { month: 'Apr 2022', value: 119 },
      { month: 'Jul 2022', value: 126 },
      { month: 'Oct 2022', value: 133 },
      { month: 'Jan 2023', value: 138 },
      { month: 'Apr 2023', value: 144 },
      { month: 'Jul 2023', value: 150 },
      { month: 'Oct 2023', value: 156 },
      { month: 'Jan 2024', value: 162 },
      { month: 'Apr 2024', value: 166 },
      { month: 'Jul 2024', value: 169 },
      { month: 'Oct 2024', value: 171.2 }
    ]
  },
  {
    id: '7',
    name: 'Parag Parikh Flexi Cap Fund',
    type: 'Mutual Fund',
    category: 'Flexi Cap Equity',
    fourYearReturn: 88.7,
    cagr: 17.2,
    riskLevel: 'Medium',
    description: 'Value-oriented fund with global diversification and long-term wealth creation focus.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 111 },
      { month: 'Jul 2021', value: 120 },
      { month: 'Oct 2021', value: 129 },
      { month: 'Jan 2022', value: 125 },
      { month: 'Apr 2022', value: 128 },
      { month: 'Jul 2022', value: 137 },
      { month: 'Oct 2022', value: 145 },
      { month: 'Jan 2023', value: 152 },
      { month: 'Apr 2023', value: 159 },
      { month: 'Jul 2023', value: 166 },
      { month: 'Oct 2023', value: 173 },
      { month: 'Jan 2024', value: 179 },
      { month: 'Apr 2024', value: 183 },
      { month: 'Jul 2024', value: 186 },
      { month: 'Oct 2024', value: 188.7 }
    ]
  },
  {
    id: '8',
    name: 'TCS (Tata Consultancy Services)',
    type: 'Stock',
    category: 'IT Stock',
    fourYearReturn: 78.9,
    cagr: 15.7,
    riskLevel: 'Medium',
    description: 'Leading IT services company with global presence and consistent dividend track record.',
    historicalData: [
      { month: 'Jan 2021', value: 100 },
      { month: 'Apr 2021', value: 109 },
      { month: 'Jul 2021', value: 118 },
      { month: 'Oct 2021', value: 126 },
      { month: 'Jan 2022', value: 122 },
      { month: 'Apr 2022', value: 125 },
      { month: 'Jul 2022', value: 132 },
      { month: 'Oct 2022', value: 139 },
      { month: 'Jan 2023', value: 145 },
      { month: 'Apr 2023', value: 151 },
      { month: 'Jul 2023', value: 157 },
      { month: 'Oct 2023', value: 163 },
      { month: 'Jan 2024', value: 169 },
      { month: 'Apr 2024', value: 173 },
      { month: 'Jul 2024', value: 176 },
      { month: 'Oct 2024', value: 178.9 }
    ]
  }
];

// Calculate investment returns vs loan interest
export const calculateInvestmentVsLoan = (
  loanAmount: number, // 80% of on-road price
  interestRate: number = 0.09, // 9% per annum
  investmentReturn: number, // 4-year return percentage
  tenure: number = 4 // years
) => {
  // Total interest paid on loan over 4 years
  const monthlyInterestRate = interestRate / 12;
  const numberOfMonths = tenure * 12;
  
  // EMI Calculation
  const emi = (loanAmount * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
              (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);
  
  const totalAmountPaid = emi * numberOfMonths;
  const totalInterestPaid = totalAmountPaid - loanAmount;
  
  // Investment returns
  const investmentValue = loanAmount * (1 + investmentReturn / 100);
  const investmentGain = investmentValue - loanAmount;
  
  // Net benefit
  const netBenefit = investmentGain - totalInterestPaid;
  
  return {
    loanAmount,
    emi: Math.round(emi),
    totalAmountPaid: Math.round(totalAmountPaid),
    totalInterestPaid: Math.round(totalInterestPaid),
    investmentValue: Math.round(investmentValue),
    investmentGain: Math.round(investmentGain),
    netBenefit: Math.round(netBenefit),
    netBenefitPercentage: ((netBenefit / loanAmount) * 100).toFixed(2)
  };
};