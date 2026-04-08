import React, { useState, useEffect } from 'react';
import { SignInButton, useUser } from "@clerk/clerk-react";
import UserDropdown from './UserDropdown';
import '../../styles/button-overlay.css';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [toolsPage, setToolsPage] = useState(0);
  const { isSignedIn } = useUser();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setToolsPage(0);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sectoraleItems = [
    { num: 1, href: "/tools/stappenslang", title: "Energie-efficiëntierichtlijn (EU) 2023/1791", sub: "Energie-efficiëntie en besparingsdoelen.", available: true },
    { num: 2, href: "/tools/aanbestedingsplicht-check", title: "Uitvoeringsverordening (EU) 2025/1178", sub: "Veerkrachtcriteria voor nettonultechnologieën.", available: true },
    { num: 3, href: "/tools/opdrachtramer", title: "Kaderrichtlijn afvalstoffen (EU) 2008/98", sub: "Circulaire inkoopcriteria en afvalpreventie." },
    { num: 4, href: "/tools/sectorale-verplichtingencheck", title: "Richtlijn schone voertuigen (EU) 2019/1161", sub: "Minimumpercentages schone voertuigen bij inkoop." },
    { num: 5, href: "/tools/gemengde-opdracht-kwalificatie", title: "Subsidieverordening (EU) 2022/2560", sub: "Meldingsplicht bij buitenlandse financiële bijdragen." },
    { num: 6, href: "/tools/gunningsbriefbouwer", title: "Taxonomieverordening (EU) 2020/852", sub: "Duurzaamheidscriteria voor economische activiteiten." },
    { num: 7, href: "/tools/wezenlijke-wijzigingscheck", title: "Cyberbeveiligingsverordening (EU) 2019/881", sub: "Certificeringskaders voor ICT-producten en -diensten." },
    { num: 8, href: "/tools/toegankelijkheidsrichtlijn", title: "Toegankelijkheidsrichtlijn (EU) 2019/882", sub: "Toegankelijkheidseisen voor producten en diensten." },
    { num: 9, href: "/tools/due-diligence-richtlijn", title: "Due diligence-richtlijn (EU) 2024/1760", sub: "Zorgplicht in de waardeketen bij overheidsopdrachten." },
    { num: 10, href: "/tools/datagovernanceverordening", title: "Datagovernanceverordening (EU) 2022/868", sub: "Hergebruik van beschermde overheidsdata." },
    { num: 11, href: "/tools/kritieke-grondstoffen", title: "Grondstoffenverordening (EU) 2024/1252", sub: "Strategische grondstofvereisten bij inkoop." },
    { num: 12, href: "/tools/digitale-marktenverordening", title: "Marktenverordening (EU) 2022/1925", sub: "Interoperabiliteit en poortwachtereisen." },
    { num: 13, href: "/tools/richtlijn-hernieuwbare-energie", title: "Energierichtlijn (EU) 2018/2001", sub: "Verplichtingen rond duurzame energiebronnen." },
    { num: 14, href: "/tools/verordening-medische-hulpmiddelen", title: "Medische hulpmiddelen (EU) 2017/745", sub: "Conformiteitseisen voor medische apparatuur." },
    { num: 15, href: "/tools/bouwproductenverordening", title: "Bouwproductenverordening (EU) 305/2011", sub: "Prestatieverklaringen voor bouwmaterialen." },
    { num: 16, href: "/tools/richtlijn-elektronisch-factureren", title: "E-factureringsrichtlijn (EU) 2014/55", sub: "Verplichte e-facturering bij overheidsopdrachten." },
    { num: 17, href: "/tools/seveso-richtlijn", title: "Seveso III-richtlijn (EU) 2012/18", sub: "Veiligheidsvoorschriften bij gevaarlijke stoffen." },
    { num: 18, href: "/tools/drinkwaterrichtlijn", title: "Drinkwaterrichtlijn (EU) 2020/2184", sub: "Kwaliteitsnormen voor drinkwatervoorziening." },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled && !isMenuOpen
          ? 'bg-white border-b border-gray-100 shadow-sm' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <svg
                width="28"
                height="28"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-blue-600"
              >
                <path
                  className="fill-current"
                  fillRule="evenodd"
                  d="M10,3c-3.87,0-7,3.13-7,7s3.13,7,7,7,7-3.13,7-7-3.13-7-7-7ZM10,13c1.66,0,3-1.34,3-3s-1.34-3-3-3-3,1.34-3,3,1.34,3,3,3Z"
                />
                <path
                  className="fill-current"
                  fillRule="evenodd"
                  d="M0,10C0,4.48,4.48,0,10,0s10,4.48,10,10-4.48,10-10,10S0,15.52,0,10ZM10,2C5.58,2,2,5.58,2,10s3.58,8,8,8,8-3.58,8-8S14.42,2,10,2Z"
                />
              </svg>
              <div className="flex items-center space-x-2">
                <span className={`text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-gray-900 drop-shadow-sm'
                }`}>Sectorale Wetgeving</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium transition-colors duration-300 ${
                  isScrolled 
                    ? 'bg-orange-100 text-orange-800 border border-orange-200' 
                    : 'bg-orange-100/90 text-orange-800 border border-orange-200/90 backdrop-blur-sm'
                }`}>
                  BETA
                </span>
              </div>
            </a>

            {/* Right side: User dropdown and hamburger menu */}
            <div className="flex items-center space-x-4">
              {/* Authentication */}
              <div className="hidden sm:flex items-center space-x-3">
                {isSignedIn ? (
                  <UserDropdown isScrolled={isScrolled} />
                ) : (
                  <SignInButton mode="modal">
                    <span className={`cursor-pointer px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:opacity-75 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-blue-600' 
                        : 'text-gray-800 hover:text-blue-600'
                    }`}>
                      Inloggen
                    </span>
                  </SignInButton>
                )}
              </div>

              {/* Animated Hamburger Menu Button */}
              <button
                onClick={toggleMenu}
                className={`relative w-8 h-8 hover:text-blue-600 transition-colors flex flex-col justify-center items-center gap-1 ${
                  isScrolled ? 'text-gray-600' : 'text-gray-700 drop-shadow-sm'
                }`}
              >
                {/* Top line */}
                <span
                  className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                {/* Middle line */}
                <span
                  className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'opacity-0 scale-0' : ''
                  }`}
                />
                {/* Bottom line */}
                <span
                  className={`block w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                    isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menu Panel - Responsive: Top slide on desktop, Side slide on mobile */}
      
      {/* Mobile Menu with Backdrop */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
        isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/20"
          onClick={toggleMenu}
        />
        
        {/* Mobile Menu */}
        <div className={`absolute top-0 right-0 h-full w-80 max-w-[80vw] bg-white shadow-2xl transform transition-transform duration-300 ease-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <span className="text-lg font-semibold text-gray-900">Menu</span>
              <button
                onClick={toggleMenu}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                aria-label="Close menu"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-gray-600"
                >
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Menu Items - Mobile */}
            <div className="flex-1 px-6 py-8">
              <div className="space-y-6">
                <a 
                  href="/" 
                  className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                >
                  Start
                </a>
                {/* Tender Dashboard Link - Only show when signed in */}
                {isSignedIn && (
                  <a 
                    href="/tender-dashboard" 
                    className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                  >
                    Tender dashboard
                  </a>
                )}
                <a 
                  href="/over-tenderforce" 
                  className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                >
                  Over deze tool
                </a>
                <a 
                  href="/prijzen" 
                  className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                >
                  Partners
                </a>
                <a 
                  href="/support" 
                  className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                >
                  Support
                </a>
                <a 
                  href="/kennisbank" 
                  className="block text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors py-2"
                >
                  Kennisbank
                </a>
                
                {/* Tools Section - Mobile */}
                <div className="space-y-3">
                  <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider py-1">
                    BESCHIKBARE SECTORALE WETGEVING
                  </span>
                  <div className="space-y-2">
                    <a 
                      href="/tools/stappenslang" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">1</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          Energie-efficiëntierichtlijn (EU) 2023/1791
                        </div>
                        <p className="text-sm text-gray-500 mt-1 ml-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 max-h-0 group-hover:max-h-10 overflow-hidden">
                          Energie-efficiëntie en besparingsdoelen.
                        </p>
                      </div>
                    </a>
                    <a 
                      href="/tools/aanbestedingsplicht-check" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">2</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Uitvoeringsverordening (EU) 2025/1178</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Veerkrachtcriteria voor nettonultechnologieën.</p>
                      </div>
                    </a>
                    <a 
                      href="/tools/opdrachtramer" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">3</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Kaderrichtlijn afvalstoffen (EU) 2008/98</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Circulaire inkoopcriteria en afvalpreventie.</p>
                      </div>
                    </a>
                    <a 
                      href="/tools/sectorale-verplichtingencheck" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">4</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Richtlijn schone voertuigen (EU) 2019/1161</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Minimumpercentages schone voertuigen bij inkoop.</p>
                      </div>
                    </a>
                    <a 
                      href="/tools/gemengde-opdracht-kwalificatie" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">5</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Subsidieverordening (EU) 2022/2560</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Meldingsplicht bij buitenlandse financiële bijdragen.</p>
                      </div>
                    </a>
                    <a 
                      href="/tools/gunningsbriefbouwer" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">6</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 65.62 84.37" 
                            fill="none" 
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path 
                              d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" 
                              fill="currentColor"
                            />
                            <path 
                              d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" 
                              fill="currentColor"
                            />
                            <path 
                              d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" 
                              fill="currentColor"
                            />
                            <path 
                              d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" 
                              fill="currentColor"
                            />
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Taxonomieverordening (EU) 2020/852</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Duurzaamheidscriteria voor economische activiteiten.</p>
                      </div>
                    </a>
                    <a 
                      href="/tools/wezenlijke-wijzigingscheck" 
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">7</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Cyberbeveiligingsverordening (EU) 2019/881</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Certificeringskaders voor ICT-producten en -diensten.</p>
                      </div>
                    </a>
                    <a
                      href="/tools/toegankelijkheidsrichtlijn"
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">8</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Toegankelijkheidsrichtlijn (EU) 2019/882</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Toegankelijkheidseisen voor producten en diensten.</p>
                      </div>
                    </a>
                    <a
                      href="/tools/due-diligence-richtlijn"
                      className="block group border-b border-gray-100 hover:border-blue-200 pb-2"
                    >
                      <div className="relative">
                        <div className="absolute top-0 right-0 text-2xl font-bold text-gray-300 opacity-30 pointer-events-none">9</div>
                        <div className="flex items-center text-lg font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 65.62 84.37"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="mr-3 text-gray-400 group-hover:text-blue-500"
                          >
                            <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                            <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                            <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                            <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                          </svg>
                          <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Due diligence-richtlijn (EU) 2024/1760</h4>
                        </div>
                        <p className="text-sm text-gray-600 group-hover:text-gray-700">Zorgplicht in de waardeketen bij overheidsopdrachten.</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Footer with Auth & CTA - Mobile */}
            <div className="p-6 border-t border-gray-100 space-y-4">
              {/* Mobile Authentication */}
              <div className="flex flex-col items-center space-y-3">
                {isSignedIn ? (
                  <div className="w-full">
                    <UserDropdown isScrolled={true} />
                  </div>
                ) : (
                  <SignInButton mode="modal">
                    <span className="cursor-pointer text-lg font-medium text-gray-700 hover:text-blue-600 transition-colors">
                      Inloggen
                    </span>
                  </SignInButton>
                )}
              </div>
              
              <a 
                href="/prijzen"
                className="block w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg text-center"
              >
                Start je proefperiode
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Menu */}
      <div className={`hidden lg:block fixed inset-0 z-40 transition-opacity duration-300 ${
        isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Desktop Backdrop */}
        <div 
          className="absolute inset-0 bg-black/20"
          onClick={toggleMenu}
        />
        
        {/* Desktop Menu Content */}
        <div className={`fixed top-0 left-0 right-0 bg-white backdrop-blur-sm rounded-b-xl transform transition-transform duration-500 ease-out ${
          isMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}>
          {/* Shadow that fades in after menu expansion */}
          <div className={`absolute inset-0 rounded-b-xl transition-all duration-300 ${
            isMenuOpen ? 'delay-300 shadow-2xl' : 'shadow-none'
          } -z-10`}></div>
          
          <div className="container mx-auto px-6 lg:px-8">
            <div className={`pt-16 py-8 transition-all duration-500 ease-out ${
              isMenuOpen ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-2'
            }`}>
              {/* Desktop Layout - Hoofdpagina's top row, Tools below */}
              <div className="space-y-8">
                {/* Hoofdpagina's - Top Row */}
                <div>
                  <h3 className={`text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 transition-all duration-400 ease-out ${
                    isMenuOpen ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-1'
                  }`}>Voorkom nalevingsrisico's</h3>
                  <div className={`grid grid-cols-5 gap-4 transition-all duration-500 ease-out ${
                    isMenuOpen ? 'opacity-100 translate-y-0 delay-400' : 'opacity-0 translate-y-2'
                  }`}>
                    <a href="/" className="block group">
                      <div className="relative p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400 button-image-overlay button-start-image">
                        <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Start</h4>
                      </div>
                    </a>
                    <a href="/over-tenderforce" className="block group">
                      <div className="relative p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400 button-image-overlay button-tenderforce-image">
                        <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Over deze tool</h4>
                      </div>
                    </a>
                    <a href="/prijzen" className="block group">
                      <div className="relative p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400 button-image-overlay button-prijzen-image">
                        <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Partners</h4>
                      </div>
                    </a>
                    <a href="/support" className="block group">
                      <div className="relative p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400 button-image-overlay button-support-image">
                        <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Support</h4>
                      </div>
                    </a>
                    <a href="/kennisbank" className="block group">
                      <div className="relative p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400 button-image-overlay button-kennisbank-image">
                        <h4 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">Kennisbank</h4>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Tools - Bottom Section */}
                <div>
                  <div className={`flex items-center justify-between mb-4 transition-all duration-400 ease-out ${
                    isMenuOpen ? 'opacity-100 translate-y-0 delay-400' : 'opacity-0 translate-y-1'
                  }`}>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Beschikbare sectorale wetgeving</h3>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-gray-400">{toolsPage * 9 + 1}–{Math.min((toolsPage + 1) * 9, sectoraleItems.length)} van {sectoraleItems.length}</span>
                      <button
                        onClick={() => setToolsPage(p => Math.max(0, p - 1))}
                        disabled={toolsPage === 0}
                        className={`p-1 rounded transition-colors ${toolsPage === 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button
                        onClick={() => setToolsPage(p => Math.min(Math.ceil(sectoraleItems.length / 9) - 1, p + 1))}
                        disabled={toolsPage >= Math.ceil(sectoraleItems.length / 9) - 1}
                        className={`p-1 rounded transition-colors ${toolsPage >= Math.ceil(sectoraleItems.length / 9) - 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'}`}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className={`grid grid-cols-3 gap-4 transition-all duration-500 ease-out ${
                    isMenuOpen ? 'opacity-100 translate-y-0 delay-500' : 'opacity-0 translate-y-2'
                  }`}>
                    {sectoraleItems.slice(toolsPage * 9, toolsPage * 9 + 9).map((item) => (
                      <a href={item.href} className="block group" key={item.num}>
                        <div className={`relative p-5 bg-gray-50 rounded-xl hover:bg-blue-50 transition-all duration-200 hover:shadow-sm ${item.available ? 'ring-2 ring-inset ring-gray-400/50 hover:ring-blue-400' : 'border border-transparent hover:border-blue-200'}`}>
                          <div className="absolute -bottom-2 right-2 text-8xl font-bold text-gray-300 opacity-15 pointer-events-none leading-none group-hover:text-blue-500">{item.num}</div>
                          <div className="flex items-center mb-2">
                            {item.available ? (
                              <svg width="20" height="20" viewBox="0 0 65.62 84.37" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3 flex-shrink-0 text-gray-400 group-hover:text-blue-500">
                                <path d="M12.5,84.37h40.63c6.89,0,12.5-5.61,12.5-12.5V21.87c0-.83-.33-1.62-.91-2.21L45.96.91c-.59-.59-1.38-.91-2.21-.91H12.5C5.61,0,0,5.61,0,12.5v59.37c0,6.89,5.61,12.5,12.5,12.5h0ZM46.87,10.67l8.08,8.08h-8.08v-8.08ZM6.25,12.5c0-3.45,2.8-6.25,6.25-6.25h28.12v15.62c0,1.73,1.4,3.13,3.12,3.13h15.62v46.88c0,3.45-2.8,6.25-6.25,6.25H12.5c-3.45,0-6.25-2.8-6.25-6.25V12.5Z" fill="currentColor"/>
                                <path d="M27.17,61.26c-1.08,0-2.12-.63-2.62-1.58l-2.26-4.47-.86-.41-5.92,12.56c-.18.36.14.77.54.68l5.92-1.13c.23-.05.41.05.5.23l2.89,5.24c.18.36.68.32.86-.05l5.96-12.65-4.11,1.36c-.32.14-.59.23-.9.23Z" fill="currentColor"/>
                                <path d="M50.12,67.36l-5.92-12.6-.86.41-2.26,4.47c-.5.99-1.49,1.58-2.62,1.58-.32,0-.63-.05-.9-.14l-4.11-1.36,5.96,12.65c.18.36.68.36.86.05l2.89-5.24c.09-.18.32-.27.5-.23l5.92,1.13c.41.05.72-.36.54-.72Z" fill="currentColor"/>
                                <path d="M39.54,58.86l2.35-4.61c.14-.23.32-.41.54-.54l4.61-2.35c.54-.27.77-.9.59-1.45l-1.58-4.92c-.09-.23-.09-.5,0-.77l1.58-4.92c.18-.59-.09-1.17-.59-1.45l-4.61-2.35c-.23-.14-.41-.32-.54-.54l-2.35-4.52c-.27-.54-.9-.77-1.45-.59l-4.92,1.58c-.23.09-.5.09-.77,0l-4.88-1.63c-.59-.18-1.17.09-1.45.63l-2.35,4.61c-.14.23-.32.41-.54.54l-4.61,2.35c-.54.27-.81.9-.59,1.45l1.58,4.92c.09.23.09.5,0,.77l-1.58,4.92c-.18.59.09,1.17.59,1.45l4.61,2.35c.23.14.41.32.54.54l2.35,4.61c.27.54.9.77,1.45.59l4.92-1.58c.23-.09.5-.09.77,0l4.92,1.58c.54.09,1.13-.14,1.4-.68ZM32.81,53.67c-4.97,0-8.99-4.02-8.99-8.99s4.02-8.99,8.99-8.99,8.99,4.02,8.99,8.99-4.02,8.99-8.99,8.99Z" fill="currentColor"/>
                              </svg>
                            ) : (
                              <svg width="18" height="18" viewBox="13 10 74 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3 flex-shrink-0 text-gray-400 group-hover:text-blue-500 self-center">
                                <path d="m78.941 79.5h-4.3516v-11.82c0-4.8828-2.5391-9.4766-6.7891-12.297l-7.1758-4.7578c-0.32031-0.21094-0.38672-0.45703-0.38672-0.625s0.066407-0.41406 0.38672-0.625l7.1719-4.7578c4.25-2.8164 6.7891-7.4141 6.7891-12.297v-11.82h4.3516c1.3828 0 2.5-1.1172 2.5-2.5s-1.1172-2.5-2.5-2.5h-57.879c-1.3828 0-2.5 1.1172-2.5 2.5s1.1172 2.5 2.5 2.5h5.043v11.82c0 4.8828 2.5391 9.4766 6.7891 12.297l7.1758 4.7578c0.32031 0.21094 0.38672 0.45703 0.38672 0.625s-0.066406 0.41406-0.38672 0.625l-7.1719 4.7578c-4.25 2.8164-6.7891 7.4141-6.7891 12.297v11.82h-5.043c-1.3828 0-2.5 1.1172-2.5 2.5s1.1172 2.5 2.5 2.5h57.883c1.3828 0 2.5-1.1172 2.5-2.5s-1.1172-2.5-2.5-2.5zm-47.84-11.82c0-3.2031 1.7031-6.2383 4.5508-8.125l7.1719-4.7578c1.6445-1.0898 2.625-2.8828 2.625-4.7969s-0.98047-3.707-2.625-4.7969l-7.1758-4.7578c-2.8477-1.8867-4.5508-4.9258-4.5508-8.125v-11.82h38.484v11.82c0 3.1992-1.7031 6.2383-4.5508 8.125l-7.1719 4.7578c-1.6445 1.0898-2.625 2.8828-2.625 4.7969s0.98047 3.707 2.625 4.7969l7.1758 4.7578c2.8516 1.8906 4.5508 4.9258 4.5508 8.125v11.82h-38.484zm33.281-0.003907v6.6172h-28.07v-6.6172c0-1.4492 0.82812-2.8672 2.2188-3.7891l7.1758-4.7539c2.3555-1.5625 3.9922-3.9062 4.6406-6.5508 0.64844 2.6445 2.2852 4.9883 4.6406 6.5508l7.1719 4.7539c1.3906 0.92188 2.2188 2.3359 2.2188 3.7891zm-18.68-26.809-7.1719-4.7539c-1.3906-0.92188-2.2227-2.3398-2.2227-3.7891v-0.81641h28.07v0.81641c0 1.4492-0.82812 2.8672-2.2188 3.7891l-7.1758 4.7539c-2.3555 1.5625-3.9922 3.9062-4.6406 6.5508-0.64844-2.6445-2.2852-4.9883-4.6406-6.5508z" fill="currentColor"/>
                              </svg>
                            )}
                            <h4 className={`text-lg font-medium group-hover:text-blue-600 ${item.available ? 'text-gray-900' : 'text-gray-400'}`}>{item.title}</h4>
                          </div>
                          <p className="text-sm text-gray-600 group-hover:text-gray-700">{item.sub}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation; 