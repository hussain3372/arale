import Button from "../ui/Button";
import Link from "../ui/Link"
function Hero() {
  return (
    <div className="relative w-full bg-[url('/images/hero-poster.webp')] bg-cover bg-center">
      {/* Hero Content - Add padding to control height */}
      <div className="relative z-10 pt-25 sm:pt-41.75 sm:pb-60 pb-20 max-w-360 mx-auto">
        <div className=" text-white sm:mx-30 mx-4">
          <h1 className="text-[19px] font-semibold mb-5 max-w-99">
            Every employee. One automated system.
          </h1>
          <h2 className="sm:text-[60px] text-[36px] font-bold max-w-150 md:leading-15 mb-8 ">
            Smart. Seamless. Secure.
          </h2>
          <h5 className="mb-6 text-[20px] leading-8 sm:max-w-132.75 max-w-99 ">
            Your entire workforce, organized in one intelligent system designed
            for automation, efficiency and seamless HR operations.
          </h5>
   <Link  to='/' >
   
        <h4 className="text-[18px] leading-7 underline font-bold mb-8">
            Explore every feature.
        </h4>
   </Link>
               
          <div className="flex gap-4 font-bold">
            {/* White background button */}
            <Link to='/' className="cursor-pointer">
            <Button variant="primary" size="md" className="cursor-pointer">
              Get Started
            </Button>
            </Link>
            
            {/* Bordered button (no background) */}
            <Link to='/' className="cursor-pointer">
            <Button variant="secondary" size="md" className="cursor-pointer">
              Get Support Now
            </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
