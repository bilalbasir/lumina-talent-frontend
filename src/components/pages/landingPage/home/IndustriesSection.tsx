import { Hotel, HardHat } from 'lucide-react';

const IndustriesSection = () => {
  const industries = [
    {
      name: "Hospitality",
      description: "Hotels, Resorts & Leisure",
      icon: <Hotel color="#087589" size={20} />,
      bgColor: "rgba(229, 248, 255, 0.50)",
      borderColor: "#B2EBFF",
      iconBg: "#B2EBFF",
      iconBorder: "#E5F8FF"
    },
    {
      name: "Construction",
      description: "Infrastructure & Real Estate",
      icon: <HardHat color="#007566" size={20} />,
      bgColor: "rgba(219, 255, 251, 0.50)",
      borderColor: "#B2FFF6",
      iconBg: "#B2FFF6",
      iconBorder: "#DBFFFB"
    },
    {
      name: "Technology",
      description: "IT & Software Development",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <g clipPath="url(#clip0_460_5289)">
            <path d="M13.8031 17.445C13.3125 17.5804 12.8058 17.6488 12.2969 17.6484C9.17941 17.6484 6.64844 15.1175 6.64844 12C6.64844 8.88253 9.17941 6.35156 12.2969 6.35156C12.8184 6.35156 13.3236 6.42239 13.8031 6.555V17.445Z" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21.711 6.72806C22.7508 6.72806 23.5938 5.88509 23.5938 4.84523C23.5938 3.80537 22.7508 2.9624 21.711 2.9624C20.6711 2.9624 19.8281 3.80537 19.8281 4.84523C19.8281 5.88509 20.6711 6.72806 21.711 6.72806Z" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21.711 13.8828C22.7508 13.8828 23.5938 13.0399 23.5938 12C23.5938 10.9602 22.7508 10.1172 21.711 10.1172C20.6711 10.1172 19.8281 10.9602 19.8281 12C19.8281 13.0399 20.6711 13.8828 21.711 13.8828Z" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.8031 12H19.8281" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21.711 21.0376C22.7508 21.0376 23.5938 20.1947 23.5938 19.1548C23.5938 18.1149 22.7508 17.272 21.711 17.272C20.6711 17.272 19.8281 18.1149 19.8281 19.1548C19.8281 20.1947 20.6711 21.0376 21.711 21.0376Z" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19.8281 4.84533H17.9453L15.6859 7.8578H13.8031M19.8281 19.1547H17.9453L15.6859 16.1422H13.8031M13.8031 0.703125V23.2969H10.7906L10.4854 20.8556C9.33517 20.6211 8.26408 20.1679 7.31758 19.5414L5.37386 21.0532L3.24372 18.923L4.75548 16.9793C4.12891 16.0329 3.67567 14.9618 3.4413 13.8114L1 13.5062V10.4937L3.4413 10.1886C3.67577 9.0383 4.12895 7.9672 4.75548 7.0207L3.24372 5.07698L5.37386 2.94684L7.31758 4.45861C8.26394 3.83203 9.33508 3.3788 10.4854 3.14442L10.7906 0.703125H13.8031Z" stroke="#7D5903" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_460_5289">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      bgColor: "rgba(255, 242, 213, 0.50)",
      borderColor: "#FFD165",
      iconBg: "#FFD165",
      iconBorder: "#FFF2D5"
    },
    {
      name: "Finance",
      description: "Banking & Financial Services",
      icon: (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <g clipPath="url(#clip0_460_5304)">
            <path d="M10.999 2.99902C9.89552 2.99902 8.99805 3.89649 8.99805 5.00002C8.99805 6.10356 9.89552 7.00098 10.999 7.00098C12.1026 7.00098 13 6.10351 13 5.00002C13 3.89654 12.1025 2.99902 10.999 2.99902ZM10.999 6.00099C10.4473 6.00099 9.99808 5.55179 9.99808 5.00002C9.99808 4.44826 10.4473 3.99906 10.999 3.99906C11.5508 3.99906 12 4.44826 12 5.00002C12 5.55179 11.5508 6.00099 10.999 6.00099Z" fill="#9512C1" />
            <path d="M21.5 9C21.7764 9 22 8.77772 22 8.50139V6.5016C22 6.32535 21.9073 6.16181 21.7554 6.07195L11.9746 0.263474C11.9702 0.260521 11.9658 0.258084 11.9614 0.255646C11.3535 -0.0812446 10.668 -0.0914634 10.0249 0.26249L0.244641 6.07195C0.170057 6.11615 0.108274 6.17901 0.0653761 6.25435C0.0224785 6.32969 -5.32753e-05 6.41491 9.45904e-08 6.5016V8.50139C9.45904e-08 8.77772 0.223641 9 0.500016 9H2.00002V18.0004C0.896954 18.0004 9.45904e-08 18.8973 9.45904e-08 20.0002V21.5001C-3.68827e-05 21.5657 0.0128715 21.6308 0.0379872 21.6915C0.0631028 21.7521 0.099933 21.8073 0.146372 21.8537C0.192811 21.9001 0.247947 21.937 0.308628 21.9621C0.369309 21.9872 0.434345 22.0001 0.500016 22H21.5C21.5657 22.0001 21.6307 21.9872 21.6914 21.9621C21.7521 21.937 21.8072 21.9001 21.8537 21.8537C21.9001 21.8073 21.9369 21.7521 21.9621 21.6915C21.9872 21.6308 22.0001 21.5657 22 21.5001V20.0002C22 18.8973 21.1031 18.0004 20 18.0004V9H21.5ZM21 20V21H0.999985V20C0.999985 19.4488 1.44872 19 1.99997 19H20C20.5513 19 21 19.4487 21 20ZM3 18V9H5.00002V18H3ZM6 18V9H9.00001V18H6ZM9.99999 18V9H12V18H9.99999ZM13 18V9H16V18H13ZM17 18V9H19V18H17ZM0.999985 8.00001V6.78468L10.521 1.12841C10.8325 0.957037 11.1636 0.957506 11.4712 1.12499L21 6.78468V8.00001H0.999985Z" fill="#9512C1" />
          </g>
          <defs>
            <clipPath id="clip0_460_5304">
              <rect width="22" height="22" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      bgColor: "rgba(250, 237, 255, 0.50)",
      borderColor: "#ECB2FF",
      iconBg: "#ECB2FF",
      iconBorder: "#FAEDFF"
    },
    {
      name: "Manufacturing",
      description: "Industrial & Production",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <g clipPath="url(#clip0_460_5314)">
            <path d="M14 9.09033L22.81 10.8403C23.52 10.9903 24 11.5903 24 12.3003V22.5003C24 23.3303 23.33 24.0003 22.5 24.0003H13.5C13.78 24.0003 14 23.7803 14 23.5003V23.0003H22.5C22.77 23.0003 23 22.7803 23 22.5003V12.3003C23 12.0703 22.84 11.8603 22.61 11.8103L14 10.1103V9.09033Z" fill="#015524" />
            <path d="M19.5 14.0003C19.78 14.0003 20 14.2203 20 14.5003C20 14.7803 19.78 15.0003 19.5 15.0003H17.5C17.22 15.0003 17 14.7803 17 14.5003C17 14.2203 17.22 14.0003 17.5 14.0003H19.5ZM19.5 17.0003C19.78 17.0003 20 17.2203 20 17.5003C20 17.7803 19.78 18.0003 19.5 18.0003H17.5C17.22 18.0003 17 17.7803 17 17.5003C17 17.2203 17.22 17.0003 17.5 17.0003H19.5ZM19.5 20.0003C19.78 20.0003 20 20.2203 20 20.5003C20 20.7803 19.78 21.0003 19.5 21.0003H17.5C17.22 21.0003 17 20.7803 17 20.5003C17 20.2203 17.22 20.0003 17.5 20.0003H19.5ZM14 23.5003C14 23.7803 13.78 24.0003 13.5 24.0003C13.22 24.0003 13 23.7803 13 23.5003V9.50034C13 9.35034 13.07 9.21034 13.18 9.11034C13.3 9.02034 13.45 8.98034 13.6 9.01034L14 9.09034V23.0003V23.5003Z" fill="#015524" />
            <path d="M13 23V23.5C13 23.78 13.22 24 13.5 24H9.5C9.78 24 10 23.78 10 23.5V23H13ZM10.5 5C10.78 5 11 5.22 11 5.5C11 5.78 10.78 6 10.5 6H8.5C8.22 6 8 5.78 8 5.5C8 5.22 8.22 5 8.5 5H10.5ZM11 8.5C11 8.78 10.78 9 10.5 9H8.5C8.22 9 8 8.78 8 8.5C8 8.22 8.22 8 8.5 8H10.5C10.78 8 11 8.22 11 8.5ZM10.5 11C10.78 11 11 11.22 11 11.5C11 11.78 10.78 12 10.5 12H8.5C8.22 12 8 11.78 8 11.5C8 11.22 8.22 11 8.5 11H10.5ZM10.5 14C10.78 14 11 14.22 11 14.5C11 14.78 10.78 15 10.5 15H8.5C8.22 15 8 14.78 8 14.5C8 14.22 8.22 14 8.5 14H10.5ZM6 14.5C6 14.78 5.78 15 5.5 15H3.5C3.22 15 3 14.78 3 14.5C3 14.22 3.22 14 3.5 14H5.5C5.78 14 6 14.22 6 14.5ZM5.5 5C5.78 5 6 5.22 6 5.5C6 5.78 5.78 6 5.5 6H3.5C3.22 6 3 5.78 3 5.5C3 5.22 3.22 5 3.5 5H5.5ZM5.5 8C5.78 8 6 8.22 6 8.5C6 8.78 5.78 9 5.5 9H3.5C3.22 9 3 8.78 3 8.5C3 8.22 3.22 8 3.5 8H5.5ZM5.5 11C5.78 11 6 11.22 6 11.5C6 11.78 5.78 12 5.5 12H3.5C3.22 12 3 11.78 3 11.5C3 11.22 3.22 11 3.5 11H5.5ZM9 18.5C9 18.22 8.77 18 8.5 18H5.5C5.22 18 5 18.22 5 18.5V23H4V18.5C4 17.67 4.67 17 5.5 17H8.5C9.33 17 10 17.67 10 18.5V23H9V18.5Z" fill="#015524" />
            <path d="M5 23H10V23.5C10 23.78 9.78 24 9.5 24H4.5C4.22 24 4 23.78 4 23.5V23H5Z" fill="#015524" />
            <path d="M1.75 0.200133L12.74 1.87013C13.47 1.99013 14 2.61013 14 3.35013V9.09013L13.6 9.01013C13.45 8.98013 13.3 9.02013 13.18 9.11013C13.07 9.21013 13 9.35013 13 9.50013V3.35013C13 3.10013 12.82 2.89013 12.58 2.85013L1.59 1.19013C1.56 1.18013 1.53 1.18013 1.5 1.18013C1.38 1.18013 1.27 1.22013 1.18 1.30013C1.06 1.40013 1 1.53013 1 1.68013V22.5001C1 22.7801 1.23 23.0001 1.5 23.0001H4V23.5001C4 23.7801 4.22 24.0001 4.5 24.0001H1.5C0.67 24.0001 0 23.3301 0 22.5001V1.68013C0 1.24013 0.19 0.820133 0.53 0.540133C0.87 0.250133 1.31 0.130133 1.75 0.200133Z" fill="#015524" />
          </g>
          <defs>
            <clipPath id="clip0_460_5314">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      bgColor: "rgba(224, 255, 216, 0.50)",
      borderColor: "#B9FFA8",
      iconBg: "#B9FFA8",
      iconBorder: "#E0FFD8"
    },
    {
      name: "Retail",
      description: "Consumer & E-commerce",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <g clipPath="url(#clip0_460_5327)">
            <path d="M2.58594 22.6666V8.84003M21.4843 9.14425V22.6666M8.23438 4.85303H4.46877V6.96503C4.46877 8.00054 5.30825 8.84003 6.34377 8.84003H6.35938C7.39489 8.84003 8.23438 8.00054 8.23438 6.96503M8.23438 4.85303V6.96503M8.23438 4.85303H12M8.23438 6.96503C8.23438 8.00054 9.07386 8.84003 10.1094 8.84003H10.125C11.1605 8.84003 12 8.00054 12 6.96503M12 4.85303V6.96503M12 4.85303H15.7656V6.96503C15.7656 8.00054 14.9262 8.84003 13.8906 8.84003H13.875C12.8395 8.84003 12 8.00054 12 6.96503M17.6562 8.84003H17.6406C16.6051 8.84003 15.7656 8.00054 15.7656 6.96503V4.85303H19.5312V6.96503C19.5312 8.00054 18.6918 8.84003 17.6562 8.84003Z" stroke="#087589" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0.84375 4.8532H4.46873V6.9652C4.46873 8.00071 3.62925 8.8402 2.59373 8.8402H2.57812C1.54261 8.8402 0.703125 8.00071 0.703125 6.9652V4.8532L2.7 1.3335H21.3L23.2969 4.8532V6.9652C23.2969 8.00071 22.4574 8.8402 21.4219 8.8402H21.4063C20.3707 8.8402 19.5313 8.00071 19.5313 6.9652V4.8532H23.1094M23.2969 22.6668H0.703125M14.2235 11.8718H18.6515V18.299H14.2235V11.8718ZM10.764 22.6668L10.7752 11.8718H5.4097L5.39845 22.6668H10.764Z" stroke="#087589" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip0_460_5327">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
      bgColor: "rgba(229, 248, 255, 0.50)",
      borderColor: "#B2EBFF",
      iconBg: "#B2EBFF",
      iconBorder: "#E5F8FF"
    }
  ];

  return (
    <section className="bg-[#053328] py-2 md:py-10 px-4 sm:px-6 lg:px-20">
      <div className=" mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-4 md:gap-8 mb-3 sm:mb-6 md:mb-10">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#F3F3F3] text-center leading-[120%]"
            style={{ fontFamily: 'Onest, -apple-system, Roboto, Helvetica, sans-serif' }}
          >
            Industries We Serve
          </h2>
          <p
            className="text-center text-lg md:text-xl text-[#F3F3F3] leading-[150%] max-w-4xl"
            style={{ fontFamily: 'Onest, -apple-system, Roboto, Helvetica, sans-serif' }}
          >
            Deep expertise across diverse sectors, delivering tailored solutions that address industry-specific challenges
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="flex flex-col items-start gap-4 p-6 rounded-2xl border"
              style={{
                backgroundColor: industry.bgColor,
                borderColor: industry.borderColor
              }}
            >
              {/* Icon */}
              <div
                className="flex w-12 h-12 justify-center items-center rounded-full border-8"
                style={{
                  backgroundColor: industry.iconBg,
                  borderColor: industry.iconBorder
                }}
              >
                {industry.icon}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2">
                <h3
                  className="text-[#131313] text-xl md:text-2xl font-bold leading-[150%]"
                  style={{ fontFamily: 'Onest, -apple-system, Roboto, Helvetica, sans-serif' }}
                >
                  {industry.name}
                </h3>
                <p
                  className="text-[#E5E5E5] text-base leading-[150%]"
                  style={{ fontFamily: 'Onest, -apple-system, Roboto, Helvetica, sans-serif' }}
                >
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
