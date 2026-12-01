// @flow strict
import { certifications } from "@/utils/data/certifications";
import Image from "next/image";
import { FaAws, FaAward, FaMicrosoft } from "react-icons/fa";
import { SiHashicorp, SiGooglecloud, SiMeta, SiAnthropic } from "react-icons/si";
import GlowCard from "../../helper/glow-card";
import CloudAnimation from "./CloudAnimation";

function getOrgIcon(organization) {
  const org = (organization || "").toLowerCase();
  if (org.includes("hashicorp")) {
    return <SiHashicorp size={36} className="text-[#E535AB] transition-all duration-300 group-hover:scale-110" />;
  }
  if (org.includes("amazon") || org.includes("aws")) {
    return <FaAws size={40} className="text-[#FF9900] transition-all duration-300 group-hover:scale-110" />;
  }
  if (org.includes("google")) {
    return <SiGooglecloud size={36} className="text-[#4285F4] transition-all duration-300 group-hover:scale-110" />;
  }
  if (org.includes("anthropic")) {
    return <SiAnthropic size={36} className="text-[#4285F4] transition-all duration-300 group-hover:scale-110" />;
  }
  if (org.includes("meta") || org.includes("facebook")) {
    return <SiMeta size={36} className="text-[#0668E1] transition-all duration-300 group-hover:scale-110" />;
  }
  if (org.includes("microsoft")) {
    return <FaMicrosoft size={36} className="text-[#00A4EF] transition-all duration-300 group-hover:scale-110" />;
  }
  return <FaAward size={36} className="text-[#16f2b3] transition-all duration-300 group-hover:scale-110" />;
}

function Certifications() {
  return (
    <div id="certifications" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
      />
      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md">
            Certifications
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex justify-center items-start">
            <div className="w-full h-full max-w-md min-h-[300px]">
              <CloudAnimation />
            </div>
          </div>

          <div>
            <div className="flex flex-col gap-6">
              {
                certifications.map(cert => (
                  <GlowCard key={cert.id} identifier={`certification-${cert.id}`}>
                    <div className="p-3 relative text-white hover:scale-[1.02] transition-all duration-300 group">
                      <Image
                        src="/blur-23.svg"
                        alt="Hero"
                        width={1080}
                        height={200}
                        className="absolute bottom-0 opacity-80"
                      />
                      <div className="flex items-center gap-x-4 sm:gap-x-8 px-3 py-5">
                        <div className="p-3 bg-[#10172d] rounded-full border border-[#353a52] flex items-center justify-center min-w-[56px] min-h-[56px]">
                          {getOrgIcon(cert.organization)}
                        </div>
                        <div className="w-full">
                          <p className="text-sm sm:text-base mb-2 font-bold uppercase tracking-wide">
                            {cert.title}
                          </p>
                          <div className="flex items-center justify-between w-full">
                            <p className="text-sm sm:text-base text-[#d3d8e8]">
                              {cert.organization}
                            </p>
                            <p className="text-xs sm:text-sm text-[#16f2b3] font-medium ml-auto">
                              {cert.issuedDate}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </GlowCard>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
