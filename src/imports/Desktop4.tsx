import svgPaths from "./svg-p8qwxs70lk";
type Desktop4Helper1Props = {
  text: string;
  text1: string;
  text2: string;
  text3: string;
};

function Desktop4Helper1({ text, text1, text2, text3 }: Desktop4Helper1Props) {
  return (
    <ul className="list-disc mb-0">
      <li className="mb-0 ms-[36px]">
        <span className="leading-[normal]">{text}</span>
      </li>
      <li className="mb-0 ms-[36px]">
        <span className="leading-[normal]">{text1}</span>
      </li>
      <li className="mb-0 ms-[36px]">
        <span className="leading-[normal]">{text2}</span>
      </li>
      <li className="ms-[36px]">
        <span className="leading-[normal]">{text3}</span>
      </li>
    </ul>
  );
}
type Desktop4HelperProps = {
  text: string;
  text1: string;
  text2: string;
};

function Desktop4Helper({ text, text1, text2 }: Desktop4HelperProps) {
  return (
    <ul className="list-disc mb-0">
      <li className="mb-0 ms-[36px]">
        <span className="leading-[normal]">{text}</span>
      </li>
      <li className="mb-0 ms-[36px]">
        <span className="leading-[normal]">{text1}</span>
      </li>
      <li className="ms-[36px]">
        <span className="leading-[normal]">{text2}</span>
      </li>
    </ul>
  );
}

function Frame({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-[45px] size-[40px] top-[50px] cursor-pointer bg-transparent border-none hover:opacity-70 transition-opacity"
      data-name="Frame"
      aria-label="Go back"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g clipPath="url(#clip0_8_224)" id="Frame">
          <path d={svgPaths.p21412a00} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_8_224">
            <rect fill="white" height="40" width="40" />
          </clipPath>
        </defs>
      </svg>
    </button>
  );
}

export default function Desktop({ onBack }: { onBack?: () => void }) {
  return (
    <div className="bg-[#191919] relative min-h-screen w-full overflow-y-auto" data-name="Desktop - 4">
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[639px] not-italic text-[32px] text-nowrap text-white top-[46px]">ABOUT US</p>
      <div className="absolute font-['Poppins:Regular',sans-serif] leading-[0] left-[98px] not-italic text-[24px] text-white top-[117px] w-[1244px] pb-[100px]">
        <p className="leading-[normal] mb-0">Welcome to AutoQualify, where we make car buying simple, smart, and stress-free. Many people buy cars by focusing only on the showroom price or EMI, without understanding how that decision affects their long-term finances. A car may look affordable today, but over time, EMIs, interest, and missed investment opportunities can silently slow down your financial growth.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">At AutoQualify, our goal is not just to help you buy a car—but to help you buy it in a financially intelligent way. That’s why we teach one powerful concept: the 20-4-10 rule, and how you can use it together with smart investing.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="font-['Poppins:Bold',sans-serif] leading-[normal] mb-0">The 20-4-10 Rule: The Foundation of Smart Car Buying</p>
        <p className="leading-[normal] mb-0">The 20-4-10 rule is a simple framework that tells you whether a car fits your financial life.</p>
        <Desktop4Helper text="20% down payment" text1="Loan tenure of no more than 4 years" text2="Car EMI should be under 10% of your monthly income" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">If a car satisfies all three, it means you can own it comfortably—without financial pressure.</p>
        <p className="leading-[normal] mb-0">
          But here’s the smart twist:
          <br aria-hidden="true" />
          {` Instead of paying the full amount upfront, many financially aware buyers finance 80% of the car and invest their money elsewhere, allowing their wealth to grow while they still enjoy their car.`}
        </p>
        <p className="leading-[normal] mb-0">Let’s understand this using a clear example.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="font-['Poppins:Bold',sans-serif] leading-[normal] mb-0">Understanding the Rule With a ₹10-Lakh Car</p>
        <p className="leading-[normal] mb-0">
          <span className="font-['Poppins:SemiBold',sans-serif] not-italic">Step 1:</span>
          <span>{` Paying the 20% Down Payment`}</span>
        </p>
        <p className="leading-[normal] mb-0">For a ₹10,00,000 car, the 20% down payment comes to:</p>
        <p className="leading-[normal] mb-0">20% of ₹10,00,000 = ₹2,00,000</p>
        <p className="leading-[normal] mb-0">This upfront payment reduces your loan size and keeps your EMI lower.</p>
        <p className="leading-[normal] mb-0">
          Remaining amount to be financed:
          <br aria-hidden="true" />
          {` ₹10,00,000 − ₹2,00,000 = ₹8,00,000`}
        </p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          <span className="font-['Poppins:SemiBold',sans-serif] not-italic">Step 2:</span>
          <span>{` Taking a 4-Year Loan for the Remaining 80%`}</span>
        </p>
        <p className="leading-[normal] mb-0">Instead of paying the remaining ₹8 lakh in cash, you take a 4-year car loan.</p>
        <p className="leading-[normal] mb-0">Why finance this amount?</p>
        <p className="leading-[normal] mb-0">Because while a car loses value every year, money invested in stocks, mutual funds, or other assets has the potential to grow.</p>
        <p className="leading-[normal] mb-0">By choosing a controlled loan:</p>
        <Desktop4Helper text="You keep EMIs manageable" text1="You avoid long interest-heavy loans" text2="You preserve liquidity for investing" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          <span className="font-['Poppins:SemiBold',sans-serif] not-italic">Step 3:</span>
          <span>{` Investing the 80% Instead of Paying It Upfront`}</span>
        </p>
        <p className="leading-[normal] mb-0">Now comes the smart financial move.</p>
        <p className="leading-[normal] mb-0">Instead of using ₹8 lakh as a lump-sum payment for the car, you invest that money in growth-oriented assets such as:</p>
        <Desktop4Helper1 text="Equity mutual funds" text1="Index funds" text2="Blue-chip stocks" text3="Balanced or long-term investment portfolios" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">Historically, well-planned equity investments can generate 10–12% annual returns over the long term.</p>
        <p className="leading-[normal] mb-0">Over 4 years, this invested amount can grow significantly—often outperforming the interest paid on the car loan.</p>
        <p className="leading-[normal] mb-0">In simple terms:</p>
        <ul className="list-disc mb-0">
          <li className="mb-0 ms-[36px]">
            <span className="leading-[normal]">The car gives you convenience and lifestyle value</span>
          </li>
          <li className="ms-[36px]">
            <span className="leading-[normal]">Your investments work quietly in the background, building wealth</span>
          </li>
        </ul>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          <span className="font-['Poppins:SemiBold',sans-serif] not-italic">Step 4:</span>
          <span>{` Keeping EMI Under 10% of Monthly Income`}</span>
        </p>
        <p className="leading-[normal] mb-0">The final check ensures safety.</p>
        <p className="leading-[normal] mb-0">The 10% rule applies only to the car EMI.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          Example:
          <br aria-hidden="true" />
          {` If your monthly take-home income is ₹70,000,`}
          <br aria-hidden="true" />
          {` 10% = ₹7,000`}
        </p>
        <p className="leading-[normal] mb-0">As long as your car EMI stays within ₹7,000:</p>
        <Desktop4Helper text="Your finances remain balanced" text1="You still have room for savings, investments, and daily expenses" text2="The car never becomes a burden" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="font-['Poppins:Bold',sans-serif] leading-[normal] mb-0">Why This Strategy Works?</p>
        <p className="leading-[normal] mb-0">
          Cars are depreciating assets.
          <br aria-hidden="true" />
          {` Investments are wealth-building assets.`}
        </p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">When you:</p>
        <Desktop4Helper text="Follow the 20-4-10 rule for safety" text1="Finance responsibly" text2="Invest the remaining money wisely" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">
          You achieve both goals at the same time:
          <br aria-hidden="true" />
          {` ✔ Own your car comfortably`}
          <br aria-hidden="true" />
          {` ✔ Grow your money in parallel`}
        </p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">Instead of locking all your cash into a depreciating vehicle, you allow part of your money to compound and work for your future.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="font-['Poppins:Bold',sans-serif] leading-[normal] mb-0">AutoQualify’s Philosophy</p>
        <p className="leading-[normal] mb-0">
          At AutoQualify, we believe a smart car buyer thinks beyond the showroom.
          <br aria-hidden="true" />
          {` Our approach helps you:`}
        </p>
        <Desktop4Helper1 text="Avoid financial stress" text1="Make informed EMI decisions" text2="Use loans strategically" text3="Invest with confidence" />
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal] mb-0">Car ownership should feel empowering—not restrictive.</p>
        <p className="leading-[normal] mb-0">&nbsp;</p>
        <p className="leading-[normal]">With the right balance between financing and investing, you don’t just buy a car—you build a smarter financial future.</p>
      </div>
      <Frame onClick={onBack} />
    </div>
  );
}