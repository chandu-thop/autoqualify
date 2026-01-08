


import { useState, useRef } from "react"; 
import {
  Search,
  ChevronRight,
  Loader2,
  ChevronLeft,
  TrendingUp,
} from "lucide-react";
import svgPaths from "./imports/svg-9k8vx17m35";
import imgAutoQualifyLogoDesignRemovebgPreview1 from "figma:asset/7c6aba1c274f7c022fe91dbe1c5be9026ad2d2a0.png";
import imgTataCurvv from "figma:asset/b2b1387f37b94771082f9b0a9a2773edd51b62a9.png";
import imgHyundaiCreta from "figma:asset/2cd52caad1908f9841de51b1a42a868a08ba5f4a.png";
import imgToyotaFortuner from "figma:asset/28325e49270cec4dd1c848985faab8c11d3d27fb.png";
import imgKiaSonet from "figma:asset/2b12d238c184c56e139f9b4ff5699aa36bfe0cef.png";
import imgMahindraScorpioN from "figma:asset/57c72ecb659b571dba1a721bd09112dcc2e14872.png";
import imgMGHector from "figma:asset/87ae37af4f6dcbbcf99edd46663ac1a9ee9633df.png";
import imgMahindraThar from "figma:asset/6414e00197885abbb201b0ec5b117fc25cc55b5d.png";
import imgHyundaiVenue from "figma:asset/8a4727436f7665374166a10ec3c65edb7868f7f1.png";
import imgTataNexon from "figma:asset/aa132e298aa838de8be40e74a333f0deea4ecce4.png";
import imgKiaSeltos from "figma:asset/a0b4944366417b9b0ab76c30b389d9974c37c5d5.png";
import imgNissanMagnite from "figma:asset/547b2f607e95a8b5a5441fca19727394e7911be9.png";
import imgToyotaInnovaCrysta from "figma:asset/0fade58a9889603de87bf79bf7e0208bbaa6d7b4.png";
import imgRenaultKiger from "figma:asset/e3f7bc19143f1c990deb551a2a073b625f234439.png";
import imgMarutiSuzukiDzire from "figma:asset/54a59548bbdd43f80034571682258de2a4c97aa5.png";
import imgVolkswagenVirtus from "figma:asset/23ff6ca5a0995df76943ae05df896dbb17fae0bf.png";
import imgHondaAmaze from "figma:asset/868e69f831291fc2e505b51629cb7a744dede3fb.png";
import imgHyundaiVerna from "figma:asset/62f6a3187b3569981c97db08054477deb1af5201.png";
import imgMarutiSuzukiSwift from "figma:asset/87b3d2846057124d729a0d01120ebd6207afeb91.png";
import imgSkodaSlavia from "figma:asset/73325cc2cf174c48058f7584231c7109b0e18869.png";
import imgHondaCity from "figma:asset/b2e0656d8af8795015b4480101140d5733f29a54.png";
import imgMarutiSuzukiErtiga from "figma:asset/08ae6b95f306c6f7bb622e64de55bc9026d677d5.png";
import imgKiaCarens from "figma:asset/579d3acb6786c7e9cded7771525ed1a77b46908d.png";
import imgToyotaInnovaHycross from "figma:asset/cd5511497f78c843508db11029fafb06284c552e.png";
import imgMarutiSuzukiXL6 from "figma:asset/d4bae6dc468ed131dee67bdf76534afb6bab4f89.png";
import imgKiaCarnival from "figma:asset/70200c46ca03432caa6dfc7d63c9e73e14c81d55.png";
import imgMarutiSuzukiBaleno from "figma:asset/f1c7d3053707e1d64581fd125945207d43de4712.png";
import imgHyundaiI20 from "figma:asset/717aed0c314be09fee58055e195c383af0990265.png";
import imgTataAltroz from "figma:asset/08302f90616afd1c7fde6f156aed635ae122e516.png";
import imgMarutiSuzukiWagonR from "figma:asset/d29fd8c4b47b1de1fc4e5905b51a55209023ed47.png";
import imgHyundaiI10Nios from "figma:asset/34e81e0116355531c3d52f93c3505e758b440256.png";
import imgTataTiago from "figma:asset/a8f5c897b78caa94bd6f93bfd137e54620643ce8.png";
import imgMarutiSuzukiCelerio from "figma:asset/f05ff0f1f474877fe4a88b1a4715375e652e9b7c.png";
import imgMercedesBenzCClass from "figma:asset/2b9bd86f722c352f7c309c9e07ca7342e6adf70a.png";
import imgBMW3Series from "figma:asset/e22c9b5623647a928c56160d5390308b011f81be.png";
import imgAudiA4 from "figma:asset/dabf11750599fbea56a2b925a3cd439a025ab771.png";
import imgMercedesBenzGLE from "figma:asset/ef9e349135c8d4e480018a1efe3d14bf5fd27cd4.png";
import imgBMWX5 from "figma:asset/beacb5cb991d1227211bd115d2ae018a9787bc08.png";
import imgAudiQ7 from "figma:asset/6068affc8c39bf566f65d44652001a8f9129843b.png";
import imgJaguarXF from "figma:asset/508fd29565e6555d7dcc151ed8244d0e276eff04.png";
import imgVolvoXC90 from "figma:asset/9a7eacfb8f7b975524b204859c3ee938a06f4eb6.png";
import imgRangeRoverVelar from "figma:asset/87b97d12ab8b21cdea192918d4598ad9a29272c9.png";
import imgPorscheMacan from "figma:asset/18551ee6adf4c59782814adcfcc986ede300909c.png";
import imgPorsche911Carrera from "figma:asset/df4e115316c66a53c0dd069269d285182a9bd599.png";
import imgLamborghiniHuracanEvo from "figma:asset/69059c6b12d0e3317e56e2b7613a573d0be939bd.png";
import imgFerrariRoma from "figma:asset/7ccbea03d28052e648c5e1ee4c67160ecadf0bb0.png";
import imgMcLaren720S from "figma:asset/c6a2c02917cd4a15d1f56bbe285ab6d17455d8ef.png";
import imgAudiR8 from "figma:asset/dd97e60bc5fd6c8ab1f30eec533f438e0b30a7f7.png";
import imgBMWM4Competition from "figma:asset/774fbfb3d05bbe670e8d01dda2940c12a76665fc.png";
import imgMercedesAMGGT from "figma:asset/9d38505f62db830e7b1310fe16e8c19f97117d81.png";
import imgNissanGTR from "figma:asset/46609ef113555bbb67fec75ea06b376f1a4b8866.png";
import imgChevroletCorvetteC8 from "figma:asset/e1c0cdbd86063df82466ba864728223aba8a59cb.png";
import imgJaguarFTypeR from "figma:asset/1516d0e76a3925ecf225f2488ba96f70f4ddecb3.png";
import {
  carApiService,
  CarData,
  indianStates,
  calculateOnRoadPrice,
} from "./services/carApi";
import {
  investmentOptions,
  calculateInvestmentVsLoan,
  InvestmentOption,
} from "./services/investmentData";
import { useEffect } from "react";
import Desktop4 from "./imports/Desktop4";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const colorMap: Record<string, string> = {
  "Polar White": "#FFFFFF",
  "Arctic White": "#F8F8F8",
  "Super White": "#FAFAFA",
  "Candy White": "#FFFFFF",
  "Platinum White Pearl": "#F5F5F5",
  "Storm White": "#EFEFEF",
  "Ice Cool White": "#F0F0F0",
  "Glacier White Pearl": "#F7F7F7",
  "Pristine White": "#FCFCFC",
  "Everest White": "#F9F9F9",
  "Titan Grey": "#6B7280",
  "Magma Grey": "#4B5563",
  "Typhoon Silver": "#9CA3AF",
  "Splendid Silver": "#C0C0C0",
  "Meteoroid Gray Metallic": "#71717A",
  "Lunar Silver Metallic": "#A8A8A8",
  "Brilliant Silver": "#BEBEBE",
  "Carbon Steel": "#52525B",
  "Dazzling Silver": "#D1D5DB",
  "Moonlight Silver": "#B8B8B8",
  "Silver Metallic": "#C4C4C4",
  "Grey Metallic": "#808080",
  "Pure Grey": "#737373",
  "Daytona Grey": "#52525B",
  "Galaxy Black": "#000000",
  "Napoli Black": "#1A1A1A",
  "Aurora Black Pearl": "#0F0F0F",
  "Midnight Black": "#111111",
  "Onyx Black": "#0A0A0A",
  "Attitude Black": "#121212",
  "Starry Black": "#0D0D0D",
  "Mystery Black": "#090909",
  "Fiery Red": "#DC2626",
  "Phoenix Red": "#EF4444",
  "Intense Red": "#B91C1C",
  "Flame Red": "#DC2626",
  "Radiant Red Metallic": "#DC2626",
  "Tornado Red": "#B91C1C",
  "Flare Garnet Red": "#991B1B",
  "Glaze Red": "#DC2626",
  "Radiant Red": "#EF4444",
  "Denim Blue": "#1E40AF",
  "Vivid Blue": "#2563EB",
  "Golden Brown Metallic": "#92400E",
  "Phantom Brown": "#78350F",
  "Avant Garde Bronze": "#A16207",
  "Bronze Mica Metallic": "#B45309",
  "Dune Brown": "#92400E",
  "Rocky Beige": "#D4A574",
  "Deep Forest": "#065F46",
  "Fearless Purple": "#7C3AED",
  "Empowered Oxide": "#DC2626",
  "Mystic Copper": "#B45309",
  "Curcuma Yellow": "#EAB308",
  "Lucent Orange": "#F97316",
  "Wild Cherry Red": "#DC2626",
  "Pewter Olive": "#6B7280",
  "Sparkling Silver": "#E5E7EB",
  "Intelligent Manual Transmission": "#6B7280",
  "Pearl Midnight Black": "#0A0A0A",
  "Grandeur Grey": "#71717A",
  "Opulent Red": "#DC2626",
  "Gravity Grey": "#52525B",
  "Fervent Red": "#DC2626",
  "Blue Blaze": "#2563EB",
  "Luxe Beige": "#D4A574",
  "Downtown Red": "#DC2626",
  "Harbour Blue": "#1E40AF",
  "Avenue White": "#F9F9F9",
  "Opera Blue": "#1E3A8A",
  "Silky Silver": "#C0C0C0",
  "Nutmeg Brown": "#92400E",
  "Autumn Orange": "#F97316",
  "Aqua Teal": "#14B8A6",
  "Marina Blue": "#3B82F6",
  "Pearlescent White": "#F5F5F5",
  "Arizona Blue": "#2563EB",
  "Glistening Grey": "#9CA3AF",
  "Blazing Red": "#EF4444",
  "Cerulean Blue": "#0EA5E9",
  "Obsidian Black": "#0A0A0A",
  "Selenite Grey": "#9CA3AF",
  "Spectral Blue": "#1E40AF",
  "Mojave Silver": "#C0C0C0",
  "Black Sapphire": "#0D0D0D",
  "Portimao Blue": "#1E3A8A",
  "M Sport Red": "#DC2626",
  "Ibis White": "#F9F9F9",
  "Mythos Black": "#111111",
  "Navarra Blue": "#1E40AF",
  "Manhattan Grey": "#6B7280",
  "Florett Silver": "#B8B8B8",
  "Cavansite Blue": "#2563EB",
  "Phytonic Blue": "#3B82F6",
  "Tanzanite Blue": "#1E40AF",
  "Samurai Grey": "#52525B",
  "Fuji White": "#FAFAFA",
  "Santorini Black": "#0F0F0F",
  "Eiger Grey": "#737373",
  "Firenze Red": "#B91C1C",
  "Portofino Blue": "#2563EB",
  "Crystal White Pearl": "#FFFFFF",
  "Thunder Grey": "#4B5563",
  "Silver Dawn": "#D1D5DB",
  "Silicon Silver": "#BEBEBE",
  "Byron Blue": "#1E40AF",
  "Carrara White": "#F5F5F5",
  "Jet Black": "#000000",
  "Dolomite Silver": "#C4C4C4",
  "Carmine Red": "#991B1B",
  "Gentian Blue": "#1E3A8A",
  "Alpine White": "#FFFFFF",
  "Racing Yellow": "#FFD700",
  "Guards Red": "#E60000",
  "GT Silver": "#B8B8B8",
  "Miami Blue": "#00A0E3",
  Black: "#000000",
  "Arancio Borealis": "#FF8200",
  "Verde Mantis": "#00C000",
  "Blu Cepheus": "#1E40AF",
  "Nero Noctis": "#0A0A0A",
  "Bianco Icarus": "#FAFAFA",
  "Rosso Corsa": "#D40000",
  "Blu Pozzi": "#0052A3",
  "Giallo Modena": "#FFD700",
  "Grigio Silverstone": "#A8A8A8",
  "Nero Daytona": "#111111",
  "Papaya Spark": "#FF6600",
  "Azores Orange": "#FF8C00",
  "Ceramic Grey": "#808080",
  "Belize Blue": "#00BFFF",
  "Suzuka Grey": "#737373",
  "Vegas Yellow": "#FFD700",
  "Kemora Grey": "#6B7280",
  "Tango Red": "#DC2626",
  "São Paulo Yellow": "#FFDB00",
  "Toronto Red": "#C41E3A",
  "Isle of Man Green": "#006B54",
  "Frozen Dark Grey": "#4B5563",
  "AMG Green Hell Magno": "#00A000",
  "Designo Iridium Silver": "#C0C0C0",
  "Brilliant Blue": "#2563EB",
  "Magnetite Black": "#0D0D0D",
  "Designo Diamond White": "#FEFEFE",
  "Bayside Blue": "#4169E1",
  "Pearl White": "#FFFFFF",
  "Gun Metallic": "#4B5563",
  "Vibrant Red": "#EF4444",
  "Torch Red": "#C8102E",
  "Rapid Blue": "#0066CC",
  "Shadow Grey": "#52525B",
  "Zeus Bronze": "#8B4513",
  "Caldera Red": "#B91C1C",
  "British Racing Green": "#004225",
  "Yulong White": "#FAFAFA",
};

export default function App() {
  useEffect(() => {
    const auth = localStorage.getItem("auth");

    if (!auth) {
      window.location.href = "/login.html"; // plain HTML login
    }
  }, []);
  const [income, setIncome] = useState("");
  const [carType, setCarType] = useState("");
  const [carBrand, setCarBrand] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [cars, setCars] = useState<CarData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [availableMakes, setAvailableMakes] = useState<
    string[]
  >([]);
  const [expandedSUV, setExpandedSUV] = useState(false);
  const [expandedSedan, setExpandedSedan] = useState(false);
  const [expandedMPV, setExpandedMPV] = useState(false);
  const [expandedHatchback, setExpandedHatchback] =
    useState(false);
  const [expandedLuxury, setExpandedLuxury] = useState(false);
  const [expandedSports, setExpandedSports] = useState(false);
  const [showAboutUs, setShowAboutUs] = useState(false);

  const suvScrollRef = useRef<HTMLDivElement>(null);
  const sedanScrollRef = useRef<HTMLDivElement>(null);
  const mpvScrollRef = useRef<HTMLDivElement>(null);
  const hatchbackScrollRef = useRef<HTMLDivElement>(null);
  const luxuryScrollRef = useRef<HTMLDivElement>(null);
  const sportsScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadCars();
    loadMakes();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const searchCars = async () => {
        setSearching(true);
        try {
          const results =
            await carApiService.searchCars(searchQuery);
          setCars(results);
          setShowResults(true);
        } catch (error) {
          console.error("Error searching:", error);
        } finally {
          setSearching(false);
        }
      };

      const debounce = setTimeout(searchCars, 500);
      return () => clearTimeout(debounce);
    } else if (!searchQuery && !carType && !carBrand) {
      loadCars();
    }
  }, [searchQuery]);

  if (showAboutUs) {
    return <Desktop4 onBack={() => setShowAboutUs(false)} />;
  }

  const loadCars = async () => {
    setLoading(true);
    try {
      const data = await carApiService.getAllCars();
      setCars(data);
    } catch (error) {
      console.error("Error loading cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadMakes = async () => {
    try {
      const makes = await carApiService.getMakes();
      setAvailableMakes(makes);
    } catch (error) {
      console.error("Error loading makes:", error);
    }
  };

  const handleSearch = async () => {
    setSearching(true);
    setShowResults(true);

    try {
      const maxAffordable = income
        ? parseFloat(income) * 5
        : undefined;

      const filtered = await carApiService.filterCars({
        type:
          carType && carType !== "All Types"
            ? carType
            : undefined,
        make:
          carBrand && carBrand !== "All Brands"
            ? carBrand
            : undefined,
        maxPrice: maxAffordable,
      });

      setCars(filtered);

      setTimeout(() => {
        const resultsSection =
          document.getElementById("results");
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } catch (error) {
      console.error("Error searching cars:", error);
    } finally {
      setSearching(false);
    }
  };

  const filterCars = (
    type:
      | "SUV"
      | "SEDAN"
      | "MPV"
      | "Hatchback"
      | "Luxury"
      | "Sports",
  ) => {
    return cars.filter((car) => car.type === type);
  };

  const canAffordCar = (car: CarData): boolean => {
    if (!income) return true;
    const monthlyIncome = parseFloat(income);
    const maxAffordable = monthlyIncome * 5;
    return car.price.min <= maxAffordable;
  };

  const carTypes = [
    "All Types",
    "SUV",
    "SEDAN",
    "MPV",
    "Hatchback",
    "Luxury",
    "Sports",
  ];
  const carBrands = ["All Brands", ...availableMakes];

  const suvCars = filterCars("SUV");
  const sedanCars = filterCars("SEDAN");
  const mpvCars = filterCars("MPV");
  const hatchbackCars = filterCars("Hatchback");
  const luxuryCars = filterCars("Luxury");
  const sportsCars = filterCars("Sports");

  const scroll = (
    ref: React.RefObject<HTMLDivElement>,
    direction: "left" | "right",
  ) => {
    if (ref.current) {
      const scrollAmount = 450;
      const newScrollLeft =
        direction === "left"
          ? ref.current.scrollLeft - scrollAmount
          : ref.current.scrollLeft + scrollAmount;

      ref.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });
    }
  };

  const handleMouseDown =
    (ref: React.RefObject<HTMLDivElement>) =>
    (e: React.MouseEvent) => {
      if (!ref.current) return;

      const ele = ref.current;
      const startX = e.pageX - ele.offsetLeft;
      const scrollLeft = ele.scrollLeft;

      ele.style.cursor = "grabbing";
      ele.style.userSelect = "none";

      const handleMouseMove = (e: MouseEvent) => {
        const x = e.pageX - ele.offsetLeft;
        const walk = (x - startX) * 2;
        ele.scrollLeft = scrollLeft - walk;
      };

      const handleMouseUp = () => {
        ele.style.cursor = "grab";
        ele.style.userSelect = "auto";
        document.removeEventListener(
          "mousemove",
          handleMouseMove,
        );
        document.removeEventListener("mouseup", handleMouseUp);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    };

  return (
    <div className="bg-[#191919] min-h-screen text-white">
      <div className="relative h-[690px] w-full overflow-hidden">
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <iframe
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto"
            src="https://www.youtube.com/embed/t9-cMiEDNyk?autoplay=1&mute=1&loop=1&playlist=t9-cMiEDNyk&controls=0&showinfo=0&rel=0&modestbranding=1"
            title="Background Video"
            allow="autoplay; encrypted-media"
            style={{
              border: "none",
              pointerEvents: "none",
              aspectRatio: "16/9",
            }}
          />
        </div>

        <div className="absolute inset-0 bg-black/30 z-[5]" />

        <header className="relative z-10 flex items-start justify-between p-6">
          <div className="w-[164px] h-[99px]">
            <img
              src={imgAutoQualifyLogoDesignRemovebgPreview1}
              alt="AutoQualify Logo"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 max-w-[939px] mx-auto mt-2">
            <div className="relative bg-[#3b3b3b] border border-white opacity-90 rounded-[40px] shadow-lg">
              <input
                type="text"
                placeholder="Search Vehicles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-6 py-4 text-white placeholder-white/70 outline-none"
              />
              {searching ? (
                <Loader2
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white animate-spin"
                  size={24}
                />
              ) : (
                <Search
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white"
                  size={24}
                />
              )}
            </div>
          </div>

          <button
  onClick={() => {
    localStorage.removeItem("auth");
    window.location.replace("/src/login.html");
  }}
  className="bg-[#df0016] text-white px-8 py-3 rounded-[40px] hover:bg-[#c00014] transition-colors mt-2"
>
  Logout
</button>

        </header>

        <div className="relative z-10 flex items-center justify-between px-12 mt-12">
          <div className="bg-[rgba(217,217,217,0.1)] backdrop-blur-[17.5px] border border-white rounded-[20px] shadow-xl p-8 w-[689px]">
            <div className="space-y-6">
              <div>
                <label className="block mb-2">Income</label>
                <input
                  type="number"
                  placeholder="Enter Your Monthly Income"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full bg-white text-black px-4 py-3 rounded-[12px] placeholder:text-black/60 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2">Car Type</label>
                <div className="relative">
                  <select
                    value={carType}
                    onChange={(e) => setCarType(e.target.value)}
                    className="w-full bg-white text-black px-4 py-3 rounded-[12px] appearance-none outline-none cursor-pointer"
                  >
                    <option value="">Select Car Type</option>
                    {carTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronRight
                    className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-black pointer-events-none"
                    size={20}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2">Car Brand</label>
                <div className="relative">
                  <select
                    value={carBrand}
                    onChange={(e) =>
                      setCarBrand(e.target.value)
                    }
                    className="w-full bg-white text-black px-4 py-3 rounded-[12px] appearance-none outline-none cursor-pointer"
                    disabled={availableMakes.length === 0}
                  >
                    <option value="">Select Car Brand</option>
                    {carBrands.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                  <ChevronRight
                    className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-black pointer-events-none"
                    size={20}
                  />
                </div>
              </div>

              <button
                onClick={handleSearch}
                disabled={searching}
                className="w-full bg-[#df0016] text-white py-4 rounded-[12px] hover:bg-[#c00014] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {searching ? (
                  <>
                    <Loader2
                      className="animate-spin"
                      size={20}
                    />
                    Searching...
                  </>
                ) : (
                  "Search Cars"
                )}
              </button>
            </div>
          </div>

          <div className="text-right">
            <h1
              className="text-[60px] text-[#df0016] mb-4"
              style={{
                textShadow: "0px 4px 12px rgba(0,0,0,0.25)",
              }}
            >
              Dream Car?
            </h1>
            <p
              className="text-[32px]"
              style={{
                textShadow: "0px 4px 12px rgba(0,0,0,0.25)",
              }}
            >
              Make sure you can afford it
            </p>
            <button
              onClick={() => setShowAboutUs(true)}
              className="inline-block mt-4 text-[20px] underline hover:text-[#df0016] transition-colors cursor-pointer bg-transparent border-none"
            >
              Know More
            </button>
          </div>
        </div>
      </div>

      <div id="results" className="px-12 py-16">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2
              className="animate-spin text-[#df0016]"
              size={48}
            />
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[24px] text-white/60">
              No cars found matching your criteria
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setCarType("");
                setCarBrand("");
                loadCars();
              }}
              className="mt-4 text-[#df0016] underline hover:text-white transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            {suvCars.length > 0 && (
              <div className="mb-16">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <svg
                      className="w-[50px] h-[50px] rotate-180 scale-y-[-1]"
                      fill="none"
                      viewBox="0 0 50 50"
                    >
                      <path
                        d={svgPaths.p1214ce00}
                        fill="white"
                      />
                      <path
                        d={svgPaths.p2896bf80}
                        fill="white"
                      />
                      <path
                        d={svgPaths.p2c378000}
                        fill="white"
                      />
                    </svg>
                    <h2 className="text-[24px]">
                      SUV ({suvCars.length})
                    </h2>
                  </div>
                  {suvCars.length > 4 && !expandedSUV && (
                    <button
                      onClick={() => setExpandedSUV(true)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show More
                    </button>
                  )}
                  {expandedSUV && (
                    <button
                      onClick={() => setExpandedSUV(false)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedSUV ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {suvCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    <button
                      onClick={() =>
                        scroll(suvScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    <div
                      ref={suvScrollRef}
                      onMouseDown={handleMouseDown(
                        suvScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {suvCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        scroll(suvScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sedan Section */}
            {sedanCars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px]">
                    SEDAN ({sedanCars.length})
                  </h2>
                  {sedanCars.length > 3 && !expandedSedan && (
                    <button
                      onClick={() => setExpandedSedan(true)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show More
                    </button>
                  )}
                  {expandedSedan && (
                    <button
                      onClick={() => setExpandedSedan(false)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedSedan ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {sedanCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    {/* Left Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(sedanScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    {/* Scrollable Container */}
                    <div
                      ref={sedanScrollRef}
                      onMouseDown={handleMouseDown(
                        sedanScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {sedanCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(sedanScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MPV Section */}
            {mpvCars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px]">
                    MPV ({mpvCars.length})
                  </h2>
                  {mpvCars.length > 3 && !expandedMPV && (
                    <button
                      onClick={() => setExpandedMPV(true)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show More
                    </button>
                  )}
                  {expandedMPV && (
                    <button
                      onClick={() => setExpandedMPV(false)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedMPV ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {mpvCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    {/* Left Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(mpvScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    {/* Scrollable Container */}
                    <div
                      ref={mpvScrollRef}
                      onMouseDown={handleMouseDown(
                        mpvScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {mpvCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(mpvScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hatchback Section */}
            {hatchbackCars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px]">
                    Hatchback ({hatchbackCars.length})
                  </h2>
                  {hatchbackCars.length > 3 &&
                    !expandedHatchback && (
                      <button
                        onClick={() =>
                          setExpandedHatchback(true)
                        }
                        className="text-[20px] underline hover:text-[#df0016] transition-colors"
                      >
                        Show More
                      </button>
                    )}
                  {expandedHatchback && (
                    <button
                      onClick={() =>
                        setExpandedHatchback(false)
                      }
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedHatchback ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {hatchbackCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    {/* Left Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(hatchbackScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    {/* Scrollable Container */}
                    <div
                      ref={hatchbackScrollRef}
                      onMouseDown={handleMouseDown(
                        hatchbackScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {hatchbackCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(hatchbackScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Luxury Section */}
            {luxuryCars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px]">
                    Luxury ({luxuryCars.length})
                  </h2>
                  {luxuryCars.length > 3 && !expandedLuxury && (
                    <button
                      onClick={() => setExpandedLuxury(true)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show More
                    </button>
                  )}
                  {expandedLuxury && (
                    <button
                      onClick={() => setExpandedLuxury(false)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedLuxury ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {luxuryCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    {/* Left Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(luxuryScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    {/* Scrollable Container */}
                    <div
                      ref={luxuryScrollRef}
                      onMouseDown={handleMouseDown(
                        luxuryScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {luxuryCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(luxuryScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Sports Section */}
            {sportsCars.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-[24px]">
                    Sports ({sportsCars.length})
                  </h2>
                  {sportsCars.length > 3 && !expandedSports && (
                    <button
                      onClick={() => setExpandedSports(true)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show More
                    </button>
                  )}
                  {expandedSports && (
                    <button
                      onClick={() => setExpandedSports(false)}
                      className="text-[20px] underline hover:text-[#df0016] transition-colors"
                    >
                      Show Less
                    </button>
                  )}
                </div>

                {expandedSports ? (
                  <div className="flex flex-wrap gap-6 justify-center">
                    {sportsCars.map((car) => (
                      <div key={car.id} className="w-[426px]">
                        <CarCard
                          car={car}
                          canAfford={canAffordCar(car)}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="relative group">
                    {/* Left Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(sportsScrollRef, "left")
                      }
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={24} />
                    </button>

                    {/* Scrollable Container */}
                    <div
                      ref={sportsScrollRef}
                      onMouseDown={handleMouseDown(
                        sportsScrollRef,
                      )}
                      className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing hide-scrollbar"
                      style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                      }}
                    >
                      {sportsCars.map((car) => (
                        <div
                          key={car.id}
                          className="flex-shrink-0 w-[426px]"
                        >
                          <CarCard
                            car={car}
                            canAfford={canAffordCar(car)}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Right Navigation Button */}
                    <button
                      onClick={() =>
                        scroll(sportsScrollRef, "right")
                      }
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#3b3b3b]/90 text-white p-3 rounded-full hover:bg-[#df0016] transition-colors shadow-lg opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

interface CarCardProps {
  car: CarData;
  canAfford: boolean;
}

function CarCard({ car, canAfford }: CarCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const isTataCurvv =
    car.make === "Tata" && car.model === "Curvv";
  const isHyundaiCreta =
    car.make === "Hyundai" && car.model === "Creta";
  const isToyotaFortuner =
    car.make === "Toyota" && car.model === "Fortuner";
  const isKiaSonet =
    car.make === "Kia" && car.model === "Sonet";
  const isMahindraScorpioN =
    car.make === "Mahindra" && car.model === "Scorpio N";
  const isMGHector =
    car.make === "MG" && car.model === "Hector";
  const isMahindraThar =
    car.make === "Mahindra" && car.model === "Thar";
  const isHyundaiVenue =
    car.make === "Hyundai" && car.model === "Venue";
  const isTataNexon =
    car.make === "Tata" && car.model === "Nexon";
  const isKiaSeltos =
    car.make === "Kia" && car.model === "Seltos";
  const isNissanMagnite =
    car.make === "Nissan" && car.model === "Magnite";
  const isToyotaInnovaCrysta =
    car.make === "Toyota" && car.model === "Innova Crysta";
  const isRenaultKiger =
    car.make === "Renault" && car.model === "Kiger";
  const isMarutiSuzukiDzire =
    car.make === "Maruti Suzuki" && car.model === "Dzire";
  const isVolkswagenVirtus =
    car.make === "Volkswagen" && car.model === "Virtus";
  const isHondaAmaze =
    car.make === "Honda" && car.model === "Amaze";
  const isHyundaiVerna =
    car.make === "Hyundai" && car.model === "Verna";
  const isMarutiSuzukiSwift =
    car.make === "Maruti Suzuki" && car.model === "Swift";
  const isSkodaSlavia =
    car.make === "Skoda" && car.model === "Slavia";
  const isHondaCity =
    car.make === "Honda" && car.model === "City";
  const isMarutiSuzukiErtiga =
    car.make === "Maruti Suzuki" && car.model === "Ertiga";
  const isKiaCarens =
    car.make === "Kia" && car.model === "Carens";
  const isToyotaInnovaHycross =
    car.make === "Toyota" && car.model === "Innova Hycross";
  const isMarutiSuzukiXL6 =
    car.make === "Maruti Suzuki" && car.model === "XL6";
  const isKiaCarnival =
    car.make === "Kia" && car.model === "Carnival";
  const isMarutiSuzukiBaleno =
    car.make === "Maruti Suzuki" && car.model === "Baleno";
  const isHyundaiI20 =
    car.make === "Hyundai" && car.model === "i20";
  const isTataAltroz =
    car.make === "Tata" && car.model === "Altroz";
  const isMarutiSuzukiWagonR =
    car.make === "Maruti Suzuki" && car.model === "WagonR";
  const isHyundaiI10Nios =
    car.make === "Hyundai" && car.model === "Grand i10 Nios";
  const isTataTiago =
    car.make === "Tata" && car.model === "Tiago";
  const isMarutiSuzukiCelerio =
    car.make === "Maruti Suzuki" && car.model === "Celerio";
  const isMercedesBenzCClass =
    car.make === "Mercedes-Benz" && car.model === "C-Class";
  const isBMW3Series =
    car.make === "BMW" && car.model === "3 Series";
  const isAudiA4 = car.make === "Audi" && car.model === "A4";
  const isMercedesBenzGLE =
    car.make === "Mercedes-Benz" && car.model === "GLE";
  const isBMWX5 = car.make === "BMW" && car.model === "X5";
  const isAudiQ7 = car.make === "Audi" && car.model === "Q7";
  const isJaguarXF =
    car.make === "Jaguar" && car.model === "XF";
  const isVolvoXC90 =
    car.make === "Volvo" && car.model === "XC90";
  const isRangeRoverVelar =
    car.make === "Land Rover" &&
    car.model === "Range Rover Velar";
  const isPorscheMacan =
    car.make === "Porsche" && car.model === "Macan";
  const isPorsche911Carrera =
    car.make === "Porsche" && car.model === "911 Carrera";
  const isLamborghiniHuracanEvo =
    car.make === "Lamborghini" && car.model === "Huracan EVO";
  const isFerrariRoma =
    car.make === "Ferrari" && car.model === "Roma";
  const isMcLaren720S =
    car.make === "McLaren" && car.model === "720S";
  const isAudiR8 = car.make === "Audi" && car.model === "R8";
  const isBMWM4Competition =
    car.make === "BMW" && car.model === "M4 Competition";
  const isMercedesAMGGT =
    car.make === "Mercedes-Benz" && car.model === "AMG GT";
  const isNissanGTR =
    car.make === "Nissan" && car.model === "GT-R";
  const isChevroletCorvetteC8 =
    car.make === "Chevrolet" && car.model === "Corvette C8";
  const isJaguarFTypeR =
    car.make === "Jaguar" && car.model === "F-Type R";

  return (
    <>
      <div
        className="relative h-[265px] rounded-[12px] overflow-hidden group cursor-pointer hover:scale-105 transition-transform bg-gradient-to-br from-gray-700 to-gray-900"
        onClick={() => setShowDetails(true)}
      >
        {isTataCurvv && (
          <img
            src={imgTataCurvv}
            alt="Tata Curvv"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHyundaiCreta && (
          <img
            src={imgHyundaiCreta}
            alt="Hyundai Creta"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isToyotaFortuner && (
          <img
            src={imgToyotaFortuner}
            alt="Toyota Fortuner"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isKiaSonet && (
          <img
            src={imgKiaSonet}
            alt="Kia Sonet"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMahindraScorpioN && (
          <img
            src={imgMahindraScorpioN}
            alt="Mahindra Scorpio N"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMGHector && (
          <img
            src={imgMGHector}
            alt="MG Hector"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMahindraThar && (
          <img
            src={imgMahindraThar}
            alt="Mahindra Thar"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHyundaiVenue && (
          <img
            src={imgHyundaiVenue}
            alt="Hyundai Venue"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isTataNexon && (
          <img
            src={imgTataNexon}
            alt="Tata Nexon"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isKiaSeltos && (
          <img
            src={imgKiaSeltos}
            alt="Kia Seltos"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isNissanMagnite && (
          <img
            src={imgNissanMagnite}
            alt="Nissan Magnite"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isToyotaInnovaCrysta && (
          <img
            src={imgToyotaInnovaCrysta}
            alt="Toyota Innova Crysta"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isRenaultKiger && (
          <img
            src={imgRenaultKiger}
            alt="Renault Kiger"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiDzire && (
          <img
            src={imgMarutiSuzukiDzire}
            alt="Maruti Suzuki Dzire"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isVolkswagenVirtus && (
          <img
            src={imgVolkswagenVirtus}
            alt="Volkswagen Virtus"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHondaAmaze && (
          <img
            src={imgHondaAmaze}
            alt="Honda Amaze"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHyundaiVerna && (
          <img
            src={imgHyundaiVerna}
            alt="Hyundai Verna"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiSwift && (
          <img
            src={imgMarutiSuzukiSwift}
            alt="Maruti Suzuki Swift"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isSkodaSlavia && (
          <img
            src={imgSkodaSlavia}
            alt="Skoda Slavia"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHondaCity && (
          <img
            src={imgHondaCity}
            alt="Honda City"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiErtiga && (
          <img
            src={imgMarutiSuzukiErtiga}
            alt="Maruti Suzuki Ertiga"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isKiaCarens && (
          <img
            src={imgKiaCarens}
            alt="Kia Carens"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isToyotaInnovaHycross && (
          <img
            src={imgToyotaInnovaHycross}
            alt="Toyota Innova Hycross"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiXL6 && (
          <img
            src={imgMarutiSuzukiXL6}
            alt="Maruti Suzuki XL6"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isKiaCarnival && (
          <img
            src={imgKiaCarnival}
            alt="Kia Carnival"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiBaleno && (
          <img
            src={imgMarutiSuzukiBaleno}
            alt="Maruti Suzuki Baleno"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHyundaiI20 && (
          <img
            src={imgHyundaiI20}
            alt="Hyundai i20"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isTataAltroz && (
          <img
            src={imgTataAltroz}
            alt="Tata Altroz"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiWagonR && (
          <img
            src={imgMarutiSuzukiWagonR}
            alt="Maruti Suzuki Wagon R"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isHyundaiI10Nios && (
          <img
            src={imgHyundaiI10Nios}
            alt="Hyundai Grand i10 Nios"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isTataTiago && (
          <img
            src={imgTataTiago}
            alt="Tata Tiago"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMarutiSuzukiCelerio && (
          <img
            src={imgMarutiSuzukiCelerio}
            alt="Maruti Suzuki Celerio"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMercedesBenzCClass && (
          <img
            src={imgMercedesBenzCClass}
            alt="Mercedes-Benz C-Class"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isBMW3Series && (
          <img
            src={imgBMW3Series}
            alt="BMW 3 Series"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isAudiA4 && (
          <img
            src={imgAudiA4}
            alt="Audi A4"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMercedesBenzGLE && (
          <img
            src={imgMercedesBenzGLE}
            alt="Mercedes-Benz GLE"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isBMWX5 && (
          <img
            src={imgBMWX5}
            alt="BMW X5"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isAudiQ7 && (
          <img
            src={imgAudiQ7}
            alt="Audi Q7"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isJaguarXF && (
          <img
            src={imgJaguarXF}
            alt="Jaguar XF"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isVolvoXC90 && (
          <img
            src={imgVolvoXC90}
            alt="Volvo XC90"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isRangeRoverVelar && (
          <img
            src={imgRangeRoverVelar}
            alt="Range Rover Velar"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isPorscheMacan && (
          <img
            src={imgPorscheMacan}
            alt="Porsche Macan"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isPorsche911Carrera && (
          <img
            src={imgPorsche911Carrera}
            alt="Porsche 911 Carrera"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isLamborghiniHuracanEvo && (
          <img
            src={imgLamborghiniHuracanEvo}
            alt="Lamborghini Huracan Evo"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isFerrariRoma && (
          <img
            src={imgFerrariRoma}
            alt="Ferrari Roma"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMcLaren720S && (
          <img
            src={imgMcLaren720S}
            alt="McLaren 720S"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isAudiR8 && (
          <img
            src={imgAudiR8}
            alt="Audi R8"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isBMWM4Competition && (
          <img
            src={imgBMWM4Competition}
            alt="BMW M4 Competition"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isMercedesAMGGT && (
          <img
            src={imgMercedesAMGGT}
            alt="Mercedes-AMG GT"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isNissanGTR && (
          <img
            src={imgNissanGTR}
            alt="Nissan GT-R"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isChevroletCorvetteC8 && (
          <img
            src={imgChevroletCorvetteC8}
            alt="Chevrolet Corvette C8"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isJaguarFTypeR && (
          <img
            src={imgJaguarFTypeR}
            alt="Jaguar F-Type R"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Affordability Badge */}
        {!canAfford && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
            Above Budget
          </div>
        )}
        {canAfford && (
          <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            Affordable
          </div>
        )}

        {/* Car Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-[24px] mb-1">
            {car.make} {car.model}
          </h3>
          <p className="text-[20px] text-white/90">
            ₹{(car.price.min / 100000).toFixed(2)} Lakh - ₹
            {(car.price.max / 100000).toFixed(2)} Lakh
          </p>
          <p className="text-[14px] text-white/70 mt-1">
            {car.fuelType} • {car.transmission}
          </p>
        </div>
      </div>

      {/* Car Details Modal */}
      {showDetails && (
        <CarDetailModal
          car={car}
          onClose={() => setShowDetails(false)}
        />
      )}
    </>
  );
}

// CarDetailModal Component
function CarDetailModal({
  car,
  onClose,
}: {
  car: CarData;
  onClose: () => void;
}) {
  const [selectedVariant, setSelectedVariant] = useState(
    car.variants[0],
  );
  const [selectedColor, setSelectedColor] = useState(
    car.colors[0],
  );
  const [selectedState, setSelectedState] = useState(
    indianStates[0].code,
  ); // Default to Delhi

  // Calculate on-road price for selected variant and state
  const onRoadPriceDetails = calculateOnRoadPrice(
    selectedVariant.price,
    selectedState,
  );
  const selectedStateInfo = indianStates.find(
    (s) => s.code === selectedState,
  );

  // Calculate required income based on 20-4-10 rule using on-road price
  // 20% down payment, 4 year loan, monthly payment = 10% of income
  const calculateRequiredIncome = (carPrice: number) => {
    const downPayment = carPrice * 0.2;
    const loanAmount = carPrice * 0.8;
    const annualInterestRate = 0.09; // 9% per annum
    const monthlyInterestRate = annualInterestRate / 12;
    const numberOfMonths = 48; // 4 years

    // EMI Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
    const emi =
      (loanAmount *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
      (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);

    // Required monthly income = EMI / 0.10
    const requiredMonthlyIncome = emi / 0.1;

    return Math.round(requiredMonthlyIncome);
  };

  const requiredIncome = calculateRequiredIncome(
    onRoadPriceDetails.total,
  );

  // Use variant-specific details if available, otherwise fall back to general car details
  const specs =
    selectedVariant.specifications || car.specifications;
  const features = selectedVariant.features || car.features;
  const transmission =
    selectedVariant.specifications?.transmission ||
    car.transmission;

  // Calculate investment vs loan
  const investmentData = calculateInvestmentVsLoan(
    onRoadPriceDetails.total,
    requiredIncome,
  );

  const isTataCurvv =
    car.make === "Tata" && car.model === "Curvv";
  const isHyundaiCreta =
    car.make === "Hyundai" && car.model === "Creta";
  const isToyotaFortuner =
    car.make === "Toyota" && car.model === "Fortuner";
  const isKiaSonet =
    car.make === "Kia" && car.model === "Sonet";
  const isMahindraScorpioN =
    car.make === "Mahindra" && car.model === "Scorpio N";
  const isMGHector =
    car.make === "MG" && car.model === "Hector";
  const isMahindraThar =
    car.make === "Mahindra" && car.model === "Thar";
  const isHyundaiVenue =
    car.make === "Hyundai" && car.model === "Venue";
  const isTataNexon =
    car.make === "Tata" && car.model === "Nexon";
  const isKiaSeltos =
    car.make === "Kia" && car.model === "Seltos";
  const isNissanMagnite =
    car.make === "Nissan" && car.model === "Magnite";
  const isToyotaInnovaCrysta =
    car.make === "Toyota" && car.model === "Innova Crysta";
  const isRenaultKiger =
    car.make === "Renault" && car.model === "Kiger";
  const isMarutiSuzukiDzire =
    car.make === "Maruti Suzuki" && car.model === "Dzire";
  const isVolkswagenVirtus =
    car.make === "Volkswagen" && car.model === "Virtus";
  const isHondaAmaze =
    car.make === "Honda" && car.model === "Amaze";
  const isHyundaiVerna =
    car.make === "Hyundai" && car.model === "Verna";
  const isMarutiSuzukiSwift =
    car.make === "Maruti Suzuki" && car.model === "Swift";
  const isSkodaSlavia =
    car.make === "Skoda" && car.model === "Slavia";
  const isHondaCity =
    car.make === "Honda" && car.model === "City";
  const isMarutiSuzukiErtiga =
    car.make === "Maruti Suzuki" && car.model === "Ertiga";
  const isKiaCarens =
    car.make === "Kia" && car.model === "Carens";
  const isToyotaInnovaHycross =
    car.make === "Toyota" && car.model === "Innova Hycross";
  const isMarutiSuzukiXL6 =
    car.make === "Maruti Suzuki" && car.model === "XL6";
  const isKiaCarnival =
    car.make === "Kia" && car.model === "Carnival";
  const isMarutiSuzukiBaleno =
    car.make === "Maruti Suzuki" && car.model === "Baleno";
  const isHyundaiI20 =
    car.make === "Hyundai" && car.model === "i20";
  const isTataAltroz =
    car.make === "Tata" && car.model === "Altroz";
  const isMarutiSuzukiWagonR =
    car.make === "Maruti Suzuki" && car.model === "WagonR";
  const isHyundaiI10Nios =
    car.make === "Hyundai" && car.model === "Grand i10 Nios";
  const isTataTiago =
    car.make === "Tata" && car.model === "Tiago";
  const isMarutiSuzukiCelerio =
    car.make === "Maruti Suzuki" && car.model === "Celerio";
  const isMercedesBenzCClass =
    car.make === "Mercedes-Benz" && car.model === "C-Class";
  const isBMW3Series =
    car.make === "BMW" && car.model === "3 Series";
  const isAudiA4 = car.make === "Audi" && car.model === "A4";
  const isMercedesBenzGLE =
    car.make === "Mercedes-Benz" && car.model === "GLE";
  const isBMWX5 = car.make === "BMW" && car.model === "X5";
  const isAudiQ7 = car.make === "Audi" && car.model === "Q7";
  const isJaguarXF =
    car.make === "Jaguar" && car.model === "XF";
  const isVolvoXC90 =
    car.make === "Volvo" && car.model === "XC90";
  const isRangeRoverVelar =
    car.make === "Land Rover" &&
    car.model === "Range Rover Velar";
  const isPorscheMacan =
    car.make === "Porsche" && car.model === "Macan";
  const isPorsche911Carrera =
    car.make === "Porsche" && car.model === "911 Carrera";
  const isLamborghiniHuracanEvo =
    car.make === "Lamborghini" && car.model === "Huracan EVO";
  const isFerrariRoma =
    car.make === "Ferrari" && car.model === "Roma";
  const isMcLaren720S =
    car.make === "McLaren" && car.model === "720S";
  const isAudiR8 = car.make === "Audi" && car.model === "R8";
  const isBMWM4Competition =
    car.make === "BMW" && car.model === "M4 Competition";
  const isMercedesAMGGT =
    car.make === "Mercedes-Benz" && car.model === "AMG GT";
  const isNissanGTR =
    car.make === "Nissan" && car.model === "GT-R";
  const isChevroletCorvetteC8 =
    car.make === "Chevrolet" && car.model === "Corvette C8";
  const isJaguarFTypeR =
    car.make === "Jaguar" && car.model === "F-Type R";

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#2a2a2a] rounded-[20px] max-w-[900px] w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[400px] bg-gradient-to-br from-gray-700 to-gray-900">
          {isTataCurvv && (
            <img
              src={imgTataCurvv}
              alt="Tata Curvv"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHyundaiCreta && (
            <img
              src={imgHyundaiCreta}
              alt="Hyundai Creta"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isToyotaFortuner && (
            <img
              src={imgToyotaFortuner}
              alt="Toyota Fortuner"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isKiaSonet && (
            <img
              src={imgKiaSonet}
              alt="Kia Sonet"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMahindraScorpioN && (
            <img
              src={imgMahindraScorpioN}
              alt="Mahindra Scorpio N"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMGHector && (
            <img
              src={imgMGHector}
              alt="MG Hector"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMahindraThar && (
            <img
              src={imgMahindraThar}
              alt="Mahindra Thar"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHyundaiVenue && (
            <img
              src={imgHyundaiVenue}
              alt="Hyundai Venue"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isTataNexon && (
            <img
              src={imgTataNexon}
              alt="Tata Nexon"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isKiaSeltos && (
            <img
              src={imgKiaSeltos}
              alt="Kia Seltos"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isNissanMagnite && (
            <img
              src={imgNissanMagnite}
              alt="Nissan Magnite"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isToyotaInnovaCrysta && (
            <img
              src={imgToyotaInnovaCrysta}
              alt="Toyota Innova Crysta"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isRenaultKiger && (
            <img
              src={imgRenaultKiger}
              alt="Renault Kiger"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiDzire && (
            <img
              src={imgMarutiSuzukiDzire}
              alt="Maruti Suzuki Dzire"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isVolkswagenVirtus && (
            <img
              src={imgVolkswagenVirtus}
              alt="Volkswagen Virtus"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHondaAmaze && (
            <img
              src={imgHondaAmaze}
              alt="Honda Amaze"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHyundaiVerna && (
            <img
              src={imgHyundaiVerna}
              alt="Hyundai Verna"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiSwift && (
            <img
              src={imgMarutiSuzukiSwift}
              alt="Maruti Suzuki Swift"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isSkodaSlavia && (
            <img
              src={imgSkodaSlavia}
              alt="Skoda Slavia"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHondaCity && (
            <img
              src={imgHondaCity}
              alt="Honda City"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiErtiga && (
            <img
              src={imgMarutiSuzukiErtiga}
              alt="Maruti Suzuki Ertiga"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isKiaCarens && (
            <img
              src={imgKiaCarens}
              alt="Kia Carens"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isToyotaInnovaHycross && (
            <img
              src={imgToyotaInnovaHycross}
              alt="Toyota Innova Hycross"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiXL6 && (
            <img
              src={imgMarutiSuzukiXL6}
              alt="Maruti Suzuki XL6"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isKiaCarnival && (
            <img
              src={imgKiaCarnival}
              alt="Kia Carnival"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiBaleno && (
            <img
              src={imgMarutiSuzukiBaleno}
              alt="Maruti Suzuki Baleno"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHyundaiI20 && (
            <img
              src={imgHyundaiI20}
              alt="Hyundai i20"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isTataAltroz && (
            <img
              src={imgTataAltroz}
              alt="Tata Altroz"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiWagonR && (
            <img
              src={imgMarutiSuzukiWagonR}
              alt="Maruti Suzuki Wagon R"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isHyundaiI10Nios && (
            <img
              src={imgHyundaiI10Nios}
              alt="Hyundai Grand i10 Nios"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isTataTiago && (
            <img
              src={imgTataTiago}
              alt="Tata Tiago"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMarutiSuzukiCelerio && (
            <img
              src={imgMarutiSuzukiCelerio}
              alt="Maruti Suzuki Celerio"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMercedesBenzCClass && (
            <img
              src={imgMercedesBenzCClass}
              alt="Mercedes-Benz C-Class"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isBMW3Series && (
            <img
              src={imgBMW3Series}
              alt="BMW 3 Series"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isAudiA4 && (
            <img
              src={imgAudiA4}
              alt="Audi A4"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMercedesBenzGLE && (
            <img
              src={imgMercedesBenzGLE}
              alt="Mercedes-Benz GLE"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isBMWX5 && (
            <img
              src={imgBMWX5}
              alt="BMW X5"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isAudiQ7 && (
            <img
              src={imgAudiQ7}
              alt="Audi Q7"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isJaguarXF && (
            <img
              src={imgJaguarXF}
              alt="Jaguar XF"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isVolvoXC90 && (
            <img
              src={imgVolvoXC90}
              alt="Volvo XC90"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isRangeRoverVelar && (
            <img
              src={imgRangeRoverVelar}
              alt="Range Rover Velar"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isPorscheMacan && (
            <img
              src={imgPorscheMacan}
              alt="Porsche Macan"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isPorsche911Carrera && (
            <img
              src={imgPorsche911Carrera}
              alt="Porsche 911 Carrera"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isLamborghiniHuracanEvo && (
            <img
              src={imgLamborghiniHuracanEvo}
              alt="Lamborghini Huracan Evo"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isFerrariRoma && (
            <img
              src={imgFerrariRoma}
              alt="Ferrari Roma"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMcLaren720S && (
            <img
              src={imgMcLaren720S}
              alt="McLaren 720S"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isAudiR8 && (
            <img
              src={imgAudiR8}
              alt="Audi R8"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isBMWM4Competition && (
            <img
              src={imgBMWM4Competition}
              alt="BMW M4 Competition"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isMercedesAMGGT && (
            <img
              src={imgMercedesAMGGT}
              alt="Mercedes-AMG GT"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isNissanGTR && (
            <img
              src={imgNissanGTR}
              alt="Nissan GT-R"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isChevroletCorvetteC8 && (
            <img
              src={imgChevroletCorvetteC8}
              alt="Chevrolet Corvette C8"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {isJaguarFTypeR && (
            <img
              src={imgJaguarFTypeR}
              alt="Jaguar F-Type R"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full hover:bg-black/70 transition-colors z-10"
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-[36px] mb-2">
            {car.make} {car.model}
          </h2>

          {/* Variant Selection */}
          <div className="mb-4">
            <label className="block text-white/60 mb-2">
              Select Variant
            </label>
            <div className="relative">
              <select
                value={selectedVariant.name}
                onChange={(e) => {
                  const variant = car.variants.find(
                    (v) => v.name === e.target.value,
                  );
                  if (variant) setSelectedVariant(variant);
                }}
                className="w-full bg-[#3b3b3b] text-white px-4 py-3 rounded-[12px] appearance-none outline-none cursor-pointer"
              >
                {car.variants.map((variant) => (
                  <option
                    key={variant.name}
                    value={variant.name}
                  >
                    {variant.name} - ₹
                    {(variant.price / 100000).toFixed(2)} Lakh
                  </option>
                ))}
              </select>
              <ChevronRight
                className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-white pointer-events-none"
                size={20}
              />
            </div>
          </div>

          {/* State Selection */}
          <div className="mb-4">
            <label className="block text-white/60 mb-2">
              Select State
            </label>
            <div className="relative">
              <select
                value={selectedState}
                onChange={(e) =>
                  setSelectedState(e.target.value)
                }
                className="w-full bg-[#3b3b3b] text-white px-4 py-3 rounded-[12px] appearance-none outline-none cursor-pointer"
              >
                {indianStates.map((state) => (
                  <option key={state.code} value={state.code}>
                    {state.name}
                  </option>
                ))}
              </select>
              <ChevronRight
                className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-white pointer-events-none"
                size={20}
              />
            </div>
          </div>

          {/* Price with Required Income */}
          <div className="mb-6">
            <div className="bg-[#3b3b3b] p-6 rounded-[12px] mb-4">
              <div className="mb-4">
                <h3 className="text-[20px] mb-3">
                  Ex-Showroom Price
                </h3>
                <p className="text-[32px] text-[#df0016]">
                  ₹
                  {(
                    onRoadPriceDetails.exShowroom / 100000
                  ).toFixed(2)}{" "}
                  Lakh
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2">
                <h3 className="text-[18px] mb-3">
                  On-Road Price Breakdown (
                  {selectedStateInfo?.name})
                </h3>
                <div className="flex justify-between text-[14px]">
                  <span className="text-white/60">
                    RTO ({selectedStateInfo?.rtoPercentage}%)
                  </span>
                  <span>
                    ₹
                    {(onRoadPriceDetails.rto / 100000).toFixed(
                      2,
                    )}{" "}
                    Lakh
                  </span>
                </div>
                <div className="flex justify-between text-[14px]">
                  <span className="text-white/60">
                    Insurance
                  </span>
                  <span>
                    ₹
                    {(
                      onRoadPriceDetails.insurance / 100000
                    ).toFixed(2)}{" "}
                    Lakh
                  </span>
                </div>
                <div className="flex justify-between text-[14px]">
                  <span className="text-white/60">
                    Registration
                  </span>
                  <span>
                    ₹
                    {(
                      onRoadPriceDetails.registration / 1000
                    ).toFixed(1)}{" "}
                    K
                  </span>
                </div>
                <div className="flex justify-between text-[14px]">
                  <span className="text-white/60">
                    Other Charges
                  </span>
                  <span>
                    ₹
                    {(
                      onRoadPriceDetails.otherCharges / 1000
                    ).toFixed(1)}{" "}
                    K
                  </span>
                </div>
                {onRoadPriceDetails.tcs > 0 && (
                  <div className="flex justify-between text-[14px]">
                    <span className="text-white/60">
                      TCS (1%)
                    </span>
                    <span>
                      ₹
                      {(
                        onRoadPriceDetails.tcs / 100000
                      ).toFixed(2)}{" "}
                      Lakh
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 mt-4 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-[18px]">
                    On-Road Price
                  </span>
                  <span className="text-[28px] text-green-400">
                    ₹
                    {(
                      onRoadPriceDetails.total / 100000
                    ).toFixed(2)}{" "}
                    Lakh
                  </span>
                </div>
              </div>
            </div>

            <p className="text-[16px] text-white/70">
              (You need to earn ₹
              {requiredIncome.toLocaleString("en-IN")}/month to
              afford this based on 20-4-10 rule)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-white/60 mb-1">Type</p>
              <p className="text-[20px]">{car.type}</p>
            </div>
            <div>
              <p className="text-white/60 mb-1">Year</p>
              <p className="text-[20px]">{car.year}</p>
            </div>
            <div>
              <p className="text-white/60 mb-1">Transmission</p>
              <p className="text-[20px]">{transmission}</p>
            </div>
            <div>
              <p className="text-white/60 mb-1">Seating</p>
              <p className="text-[20px]">
                {specs.seatingCapacity} Seater
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-[24px] mb-3">Specifications</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#3b3b3b] p-4 rounded-[12px]">
                <p className="text-white/60 mb-1">Engine</p>
                <p>{specs.engine}</p>
              </div>
              <div className="bg-[#3b3b3b] p-4 rounded-[12px]">
                <p className="text-white/60 mb-1">Horsepower</p>
                <p>{specs.horsepower}</p>
              </div>
              <div className="bg-[#3b3b3b] p-4 rounded-[12px]">
                <p className="text-white/60 mb-1">Torque</p>
                <p>{specs.torque}</p>
              </div>
              <div className="bg-[#3b3b3b] p-4 rounded-[12px]">
                <p className="text-white/60 mb-1">Mileage</p>
                <p>{specs.mileage}</p>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-[24px] mb-3">Features</h3>
            <div className="flex flex-wrap gap-2">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="bg-[#3b3b3b] px-4 py-2 rounded-full text-[14px]"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[24px] mb-3">
              Available Colors
            </h3>
            <div className="flex flex-wrap gap-3">
              {car.colors.map((color, index) => {
                const colorHex = colorMap[color] || "#6B7280";
                const isLightColor = [
                  "#FFFFFF",
                  "#F8F8F8",
                  "#FAFAFA",
                  "#F5F5F5",
                  "#EFEFEF",
                  "#F0F0F0",
                  "#F7F7F7",
                  "#FCFCFC",
                  "#F9F9F9",
                ].includes(colorHex);
                const isSelected = selectedColor === color;

                return (
                  <div
                    key={index}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2 cursor-pointer group relative transition-all ${isSelected ? "scale-110" : "hover:scale-105"}`}
                    title={color}
                  >
                    <div
                      className={`w-12 h-12 rounded-full transition-all ${isLightColor ? "border-2 border-white/30" : ""} ${isSelected ? "ring-4 ring-[#df0016]" : ""}`}
                      style={{
                        backgroundColor: colorHex,
                        boxShadow: isSelected
                          ? "0 4px 16px rgba(223, 0, 22, 0.5)"
                          : "0 2px 8px rgba(0,0,0,0.3)",
                      }}
                    />
                    <span
                      className={`text-[14px] transition-colors ${isSelected ? "text-[#df0016]" : "text-white/80 group-hover:text-white"}`}
                    >
                      {color}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mb-6 mt-8">
            <h3 className="text-[24px] mb-2 flex items-center gap-2">
              <TrendingUp
                className="text-green-400"
                size={28}
              />
              Smart Investment Strategy
            </h3>
            <p className="text-[16px] text-white/70 mb-4">
              Instead of paying 100% upfront, take an 80% loan
              and invest that amount! Here's where you could
              invest your ₹
              {(
                (onRoadPriceDetails.total * 0.8) /
                100000
              ).toFixed(2)}{" "}
              Lakh to potentially outperform the loan interest.
            </p>

            {/* Investment Options Horizontal Scroll */}
            <div className="relative group/invest">
              <div
                className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {investmentOptions.map((investment) => {
                  const loanAmount =
                    onRoadPriceDetails.total * 0.8;
                  const calculations =
                    calculateInvestmentVsLoan(
                      loanAmount,
                      0.09,
                      investment.fourYearReturn,
                      4,
                    );

                  return (
                    <div
                      key={investment.id}
                      className="flex-shrink-0 w-[340px] bg-[#3b3b3b] p-5 rounded-[12px] border border-white/10 hover:border-green-400/50 transition-all"
                    >
                      {/* Investment Header */}
                      <div className="mb-3">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-[18px]">
                              {investment.name}
                            </h4>
                            <p className="text-[12px] text-white/50">
                              {investment.type} •{" "}
                              {investment.category}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded text-[10px] ${investment.riskLevel === "Low" ? "bg-green-500/20 text-green-400" : investment.riskLevel === "Medium" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"}`}
                          >
                            {investment.riskLevel} Risk
                          </span>
                        </div>
                        <p className="text-[12px] text-white/60 line-clamp-2">
                          {investment.description}
                        </p>
                      </div>

                      {/* Returns */}
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="bg-[#2a2a2a] p-3 rounded-[8px]">
                          <p className="text-[11px] text-white/60">
                            4-Year Returns
                          </p>
                          <p className="text-[20px] text-green-400">
                            +{investment.fourYearReturn}%
                          </p>
                        </div>
                        <div className="bg-[#2a2a2a] p-3 rounded-[8px]">
                          <p className="text-[11px] text-white/60">
                            CAGR
                          </p>
                          <p className="text-[20px] text-green-400">
                            {investment.cagr}%
                          </p>
                        </div>
                      </div>

                      {/* Chart */}
                      <div className="mb-3">
                        <ResponsiveContainer
                          width="100%"
                          height={100}
                        >
                          <LineChart
                            data={investment.historicalData}
                          >
                            <Line
                              type="monotone"
                              dataKey="value"
                              stroke="#10b981"
                              strokeWidth={2}
                              dot={false}
                            />
                            <YAxis
                              hide={true}
                              domain={["dataMin", "dataMax"]}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>

                      {/* Profit Calculation */}
                      <div className="border-t border-white/10 pt-3">
                        <div className="flex justify-between text-[12px] mb-1">
                          <span className="text-white/60">
                            Investment Value
                          </span>
                          <span className="text-green-400">
                            ₹
                            {(
                              calculations.investmentValue /
                              100000
                            ).toFixed(2)}
                            L
                          </span>
                        </div>
                        <div className="flex justify-between text-[12px] mb-1">
                          <span className="text-white/60">
                            Loan Interest
                          </span>
                          <span className="text-red-400">
                            -₹
                            {(
                              calculations.totalInterestPaid /
                              100000
                            ).toFixed(2)}
                            L
                          </span>
                        </div>
                        <div className="flex justify-between text-[14px] border-t border-white/10 pt-2 mt-2">
                          <span className="text-white">
                            Net Benefit
                          </span>
                          <span
                            className={`${calculations.netBenefit > 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            {calculations.netBenefit > 0
                              ? "+"
                              : ""}
                            ₹
                            {(
                              calculations.netBenefit / 100000
                            ).toFixed(2)}
                            L
                          </span>
                        </div>
                        <p className="text-[11px] text-center text-white/50 mt-2">
                          {calculations.netBenefit > 0
                            ? `You save ${calculations.netBenefitPercentage}% by investing!`
                            : "Loan interest exceeds returns"}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 p-4 rounded-[12px] mt-4">
              <p className="text-[14px] text-white/90">
                💡 <strong>Smart Financing Tip:</strong> By
                taking a loan and investing the 80% amount in
                high-return assets, you can potentially earn
                more than the loan interest you'll pay. This
                strategy works because historically, equity
                investments have outperformed loan interest
                rates over 4+ years. However, investments carry
                market risk - choose based on your risk
                appetite.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}