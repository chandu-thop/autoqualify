import { useEffect, useState } from "react";
import svgPaths from "./svg-9k8vx17m35";
import clsx from "clsx";
import imgRectangle10 from "figma:asset/2cd52caad1908f9841de51b1a42a868a08ba5f4a.png";
const imgRectangle12 = "https://pin.it/4LF1z45Bw";
import imgRectangle14 from "figma:asset/b7139220a28f171ffaa172f49ccc6a0b7c5f4da9.png";
import imgRectangle13 from "figma:asset/9e9524a3e081dfc343863fb0ddc36f068ebf847b.png";
import imgRectangle15 from "figma:asset/ae00279098a49ea0edf85c9a923a2c53cb5aa7c6.png";
import imgRectangle11 from "figma:asset/d2ec850592c995347f4e485647e1d40ec3aeb290.png";
import imgImage1 from "figma:asset/002181511dca7c5bc0ed66d3f84aa36cb8f3737a.png";
import imgAutoQualifyLogoDesignRemovebgPreview1 from "figma:asset/7c6aba1c274f7c022fe91dbe1c5be9026ad2d2a0.png";
type Wrapper2Props = {
  additionalClassNames?: string;
};

function Wrapper2({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper2Props>) {
  return (
    <div className={additionalClassNames}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 426 265">
        {children}
      </svg>
    </div>
  );
}
type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return <Wrapper2 additionalClassNames={clsx("absolute h-[265px] w-[426px]", additionalClassNames)}>{children}</Wrapper2>;
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute inset-[0_-3.29%_-5.28%_0]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 440 279">
        {children}
      </svg>
    </div>
  );
}
type Desktop3TextProps = {
  text: string;
  additionalClassNames?: string;
};

function Desktop3Text({ text, additionalClassNames = "" }: Desktop3TextProps) {
  return (
    <a href="https://youtu.be/t9-cMiEDNyk?si=D_hDMOXbiBs8BhgK" className={clsx("absolute block font-['Poppins:Bold',sans-serif] leading-[0] left-[66px] not-italic text-[20px] text-nowrap text-white", additionalClassNames)}>
      <p className="cursor-pointer leading-[normal]">{text}</p>
    </a>
  );
}
type Helper1Props = {
  additionalClassNames?: string;
};

function Helper1({ additionalClassNames = "" }: Helper1Props) {
  return (
    <div className={clsx("absolute h-[265px] w-[426px]", additionalClassNames)}>
      <Wrapper>
        <g filter="url(#filter0_d_1_109)" id="Rectangle 23">
          <path d={svgPaths.p29fc1300} fill="url(#paint0_linear_1_109)" shapeRendering="crispEdges" />
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="279" id="filter0_d_1_109" width="440" x="0" y="0">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dx="10" dy="10" />
            <feGaussianBlur stdDeviation="2" />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
            <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_109" />
            <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_109" mode="normal" result="shape" />
          </filter>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_109" x1="213" x2="213" y1="133" y2="265">
            <stop stopOpacity="0" />
            <stop offset="1" />
          </linearGradient>
        </defs>
      </Wrapper>
    </div>
  );
}
type CretaHelperProps = {
  additionalClassNames?: string;
};

function CretaHelper({ additionalClassNames = "" }: CretaHelperProps) {
  return (
    <Wrapper2 additionalClassNames={clsx("absolute h-[265px] top-[4px] w-[426px]", additionalClassNames)}>
      <path d={svgPaths.p29fc1300} fill="url(#paint0_linear_1_121)" id="Rectangle 16" />
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_121" x1="213" x2="213" y1="133" y2="265">
          <stop stopOpacity="0" />
          <stop offset="1" />
        </linearGradient>
      </defs>
    </Wrapper2>
  );
}
type HelperProps = {
  additionalClassNames?: string;
};

function Helper({ additionalClassNames = "" }: HelperProps) {
  return (
    <div style={{ "--transform-inner-width": "11.6875", "--transform-inner-height": "23.1875" } as React.CSSProperties} className={clsx("absolute flex h-[11px] items-center justify-center left-[672px] w-[30px]", additionalClassNames)}>
      <div className="flex-none rotate-[90deg]">
        <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative text-[20px] text-black text-nowrap">{`>`}</p>
      </div>
    </div>
  );
}


function Group3() {
  const handleLogout = () => {
    localStorage.removeItem("auth");
    window.location.replace("/src/login.html");
  };

  return (
    <button
      onClick={handleLogout}
      className="absolute left-[1295px] top-[30px] bg-[#df0016] h-[54px] w-[130px] rounded-[40px] cursor-pointer flex items-center justify-center"
    >
      <span className="font-['Poppins:Bold',sans-serif] text-[24px] text-white">
        Logout
      </span>
    </button>
  );
}











function Group() {
  return (
    <div className="absolute contents left-[63px] top-[252px]">
      <div className="absolute bg-white h-[41px] left-[63px] rounded-[12px] top-[252px] w-[646px]" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[75px] not-italic opacity-60 text-[16px] text-black text-nowrap top-[261px]">Enter Your Monthly Income</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[63px] top-[346px]">
      <div className="absolute bg-white h-[41px] left-[63px] rounded-[12px] top-[346px] w-[646px]" />
      <Helper additionalClassNames="top-[361px]" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[75px] not-italic opacity-60 text-[16px] text-black text-nowrap top-[355px]">Select Car Type</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[63px] top-[440px]">
      <div className="absolute bg-white h-[41px] left-[63px] rounded-[12px] top-[440px] w-[646px]" />
      <Helper additionalClassNames="top-[455px]" />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[75px] not-italic opacity-60 text-[16px] text-black text-nowrap top-[449px]">Select Car Brand</p>
    </div>
  );
}

function Group4() {
  return (
    <button className="absolute contents cursor-pointer left-[63px] top-[525px]">
      <div className="absolute bg-[#df0016] h-[54px] left-[63px] rounded-[12px] top-[525px] w-[646px]" />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[323px] not-italic text-[20px] text-nowrap text-white top-[537px]">Search Cars</p>
    </button>
  );
}

function Creta() {
  return (
    <div className="absolute contents left-0 top-[4px]" data-name="Creta">
      <CretaHelper additionalClassNames="left-0" />
      <div className="absolute h-[265px] left-[3px] top-[4px] w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle10} width="426" />
      </div>
      <CretaHelper additionalClassNames="left-[3px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[17px] not-italic text-[24px] text-nowrap text-white top-[208px]">Hyundai Creta</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[17px] not-italic text-[20px] text-nowrap text-white top-[238px]">₹11.11 Lakh - ₹20.50 Lakh</p>
    </div>
  );
}

function Curvv() {
  return (
    <div className="absolute contents left-[470px] top-[4px]" data-name="Curvv">
      <div className="absolute h-[265px] left-[470px] top-[4px] w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle12} width="426" />
      </div>
      <Wrapper1 additionalClassNames="left-[470px] top-[4px]">
        <path d={svgPaths.p29fc1300} fill="url(#paint0_linear_1_117)" id="Rectangle 22" />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_117" x1="213" x2="213" y1="133" y2="265">
            <stop stopOpacity="0" />
            <stop offset="1" />
          </linearGradient>
        </defs>
      </Wrapper1>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[484px] not-italic text-[24px] text-nowrap text-white top-[208px]">Tata Curvv</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[484px] not-italic text-[20px] text-nowrap text-white top-[238px]">₹10 Lakh - ₹19.52 Lakh</p>
    </div>
  );
}

function Fortuner() {
  return (
    <div className="absolute contents left-[936px] top-0" data-name="Fortuner">
      <div className="absolute h-[265px] left-[936px] top-0 w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle14} width="426" />
      </div>
      <div className="absolute h-[265px] left-[936px] top-0 w-[426px]">
        <Wrapper>
          <g filter="url(#filter0_d_1_115)" id="Rectangle 24">
            <path d={svgPaths.p29fc1300} fill="url(#paint0_linear_1_115)" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="279" id="filter0_d_1_115" width="440" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="10" dy="10" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_115" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_115" mode="normal" result="shape" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_115" x1="213" x2="213" y1="115.5" y2="265">
              <stop stopOpacity="0" />
              <stop offset="1" />
            </linearGradient>
          </defs>
        </Wrapper>
      </div>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[949px] not-italic text-[24px] text-nowrap text-white top-[201px]">Toyota Fortuner</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[949px] not-italic text-[20px] text-nowrap text-white top-[231px]">₹35.37 Lakh - ₹51.94 Lakh</p>
    </div>
  );
}

function Sonet() {
  return (
    <div className="absolute contents left-[1397px] top-[4px]" data-name="Sonet">
      <div className="absolute h-[265px] left-[1397px] top-[4px] w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle13} width="426" />
      </div>
      <Helper1 additionalClassNames="left-[1397px] top-[4px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[1409px] not-italic text-[24px] text-nowrap text-white top-[204px]">Kia Sonet</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[1409px] not-italic text-[20px] text-nowrap text-white top-[234px]">₹8 Lakh - ₹15.74 Lakh</p>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-0 top-0">
      <Creta />
      <Curvv />
      <Fortuner />
      <Sonet />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute h-[269px] left-[41px] top-[784px] w-[1397px]">
      <Group7 />
    </div>
  );
}

function SuvCar() {
  return (
    <div className="relative size-[50px]" data-name="SUV Car">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="SUV Car">
          <path d={svgPaths.p1214ce00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2896bf80} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p2c378000} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[41px] top-[734px]">
      <div className="absolute flex items-center justify-center left-[41px] size-[50px] top-[734px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <SuvCar />
        </div>
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[110px] not-italic text-[24px] text-nowrap text-white top-[739px]">SUV</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-[1115px] size-[40px] top-[37px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Frame">
          <path d={svgPaths.p136f9080} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Virtus() {
  return (
    <div className="absolute contents left-[508px] top-[1162px]" data-name="Virtus">
      <div className="absolute h-[265px] left-[508px] top-[1162px] w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle15} width="426" />
      </div>
      <Helper1 additionalClassNames="left-[508px] top-[1162px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[520px] not-italic text-[24px] text-nowrap text-white top-[1362px]">Volkswagen Virtus</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[520px] not-italic text-[20px] text-nowrap text-white top-[1392px]">₹11.56 Lakh - ₹19.40 Lakh</p>
    </div>
  );
}

function Dzire() {
  return (
    <div className="absolute contents left-[41px] top-[1162px]" data-name="Dzire">
      <div className="absolute h-[265px] left-[41px] top-[1162px] w-[426px]">
        <img alt="" className="block max-w-none size-full" height="265" src={imgRectangle11} width="426" />
      </div>
      <Wrapper1 additionalClassNames="left-[41px] top-[1162px]">
        <path d={svgPaths.p29fc1300} fill="url(#paint0_linear_1_119)" id="Rectangle 21" />
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_119" x1="213" x2="205.5" y1="82.5" y2="253.5">
            <stop stopOpacity="0" />
            <stop offset="1" />
          </linearGradient>
        </defs>
      </Wrapper1>
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[56px] not-italic text-[24px] text-nowrap text-white top-[1366px]">Suzuki Dzire</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[56px] not-italic text-[20px] text-nowrap text-white top-[1396px]">₹6.84 Lakh - ₹10.19 Lakh</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[974px] top-[1162px]">
      <div className="absolute h-[265px] left-[974px] rounded-[12px] top-[1162px] w-[426px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[12px] size-full" src={imgImage1} />
      </div>
      <Helper1 additionalClassNames="left-[974px] top-[1162px]" />
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-[987px] not-italic text-[24px] text-nowrap text-white top-[1363px]">Honda Amaze</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[987px] not-italic text-[20px] text-nowrap text-white top-[1393px]">₹11.56 Lakh - ₹19.40 Lakh</p>
    </div>
  );
}

export default function Desktop() {
   useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (auth !== "true") {
      window.location.replace("/login.html");
    }
  }, []);
  return (
   
    <div className="bg-[#191919] relative size-full" data-name="Desktop - 3">
      <div className="absolute h-[690px] left-0 top-0 w-[1440px]" data-name="image 3">
        <video autoPlay className="absolute max-w-none object-cover size-full" controlsList="nodownload" loop playsInline>
          <source src="/_videos/v1/84cc7d99b00771cc8524a962f5420f7d05d3355d" />
        </video>
      </div>
      <div className="absolute h-[99px] left-0 top-0 w-[164px]" data-name="AutoQualify_Logo_Design-removebg-preview 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgAutoQualifyLogoDesignRemovebgPreview1} />
      </div>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[883px] not-italic text-[32px] text-nowrap text-shadow-[0px_4px_12px_rgba(0,0,0,0.25)] text-white top-[398px]">Make sure you can afford it</p>
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[883px] not-italic text-[#df0016] text-[60px] text-nowrap text-shadow-[0px_4px_12px_rgba(0,0,0,0.25)] top-[313px]">Dream Car?</p>
      <Group3 />
      <div className="absolute backdrop-blur-[17.5px] backdrop-filter bg-[rgba(217,217,217,0.1)] border border-solid border-white h-[466px] left-[41px] rounded-[20px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.25)] top-[165px] w-[689px]" />
      <Desktop3Text text="Income" additionalClassNames="top-[213px]" />
      <Desktop3Text text="Car Type" additionalClassNames="top-[307px]" />
      <Desktop3Text text="Car Brand" additionalClassNames="top-[401px]" />
      <Group />
      <Group1 />
      <Group2 />
      <Group4 />
      <Frame1 />
      <Group5 />
      <div className="absolute bg-[#3b3b3b] border border-solid border-white h-[68px] left-[250px] opacity-60 rounded-[40px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.25)] top-[23px] w-[939px]" />
      <Frame />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[273px] not-italic opacity-70 text-[24px] text-nowrap text-white top-[39px]">Search Vehicles</p>
      <p className="[text-underline-position:from-font] absolute decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] left-[1219px] not-italic text-[20px] text-nowrap text-white top-[451px] underline">Know More</p>
      <p className="[text-underline-position:from-font] absolute decoration-solid font-['Poppins:Regular',sans-serif] leading-[normal] left-[1301px] not-italic text-[20px] text-nowrap text-white top-[739px] underline">See More</p>
      <Virtus />
      <Dzire />
      <p className="absolute font-['Poppins:Bold',sans-serif] leading-[normal] left-[110px] not-italic text-[24px] text-nowrap text-white top-[1115px]">SEDAN</p>
      <Group6 />
    </div>
  );
}