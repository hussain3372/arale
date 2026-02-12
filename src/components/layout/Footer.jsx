import Link from '../ui/Link';

export default function Footer() {
  return (
    <footer className="bg-black py-12 px-8 mt-20">
      <div 
        className="mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-30" 
        style={{ maxWidth: '1440px' }}
      >
        
        {/* Footer Links - Stack on mobile, spread on desktop */}
        <div className="hidden flex-col sm:flex   sm:flex-row flex-wrap justify-between items-center gap-6 sm:gap-8 pb-8 border-b border-[#333333]">
          <Link to="/solutions" className="text-white text-[12px] leading-4.5  hover:text-gray-300 text-base font-bold">
            Solutions
          </Link>
          <Link to="/security" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Security
          </Link>
          <Link to="/intelligence" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Intelligence & Records
          </Link>
          <Link to="/pricing" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Pricing
          </Link>
          <Link to="/help" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Help Center
          </Link>
        </div>
        {/* ....mobile footer.... */}
       
            <div className='flex  justify-between sm:hidden'>

            <div className='flex flex-col gap-4'>
          <Link to="/solutions" className="text-white text-[12px] leading-4.5  hover:text-gray-300 text-base font-bold">
            Solutions
          </Link>
          <Link to="/intelligence" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Intelligence & Records
          </Link>
           <Link to="/help" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Help Center
          </Link>
            </div>
            <div className='flex flex-col gap-4'>

          <Link to="/security" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Security
          </Link>
         
          <Link to="/pricing" className="text-white text-[12px] leading-4.5 hover:text-gray-300 text-base font-bold">
            Pricing
          </Link>
            </div>
            </div>
         

        
        {/* Copyright & Legal Links */}
        <div className="hidden flex-col sm:flex sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-[#6B7280] text-[14px] leading-5.25 text-sm text-center sm:text-left">
            Copyright © 2026 Karne House. All rights reserved.
          </p>
          
          <div className="flex gap-6 sm:gap-8">
            <Link className="text-[#6B7280] text-[14px] leading-5.25 hover:text-gray-300 text-sm">
              Terms & Conditions
            </Link>
            <Link className="text-[#6B7280] text-[14px] leading-5.25 hover:text-gray-300 text-sm">
              Privacy Policy
            </Link>
          </div>
        </div>
        
        {/* Copyright & Legal Links for mobile */}
        <div className="flex flex-col sm:hidden sm:flex-row justify-between items-center gap-4 pt-8">
          
          <div className="flex gap-6 sm:gap-8">
            <Link href="#terms" className="text-[#6B7280] text-[14px] leading-5.25 hover:text-gray-300 text-sm">
              Terms & Conditions
            </Link>
            <Link href="#privacy" className="text-[#6B7280] text-[14px] leading-5.25 hover:text-gray-300 text-sm">
              Privacy Policy
            </Link>
          </div>
          <p className="text-[#6B7280] text-[14px] leading-5.25 text-sm text-center sm:text-left">
            Copyright © 2026 Karne House. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}