import Button from "../ui/Button";
import Link from "../ui/Link";

export default function Navbar({
  isSidebarOpen,
  setIsSidebarOpen,
  transparent = false,
}) {
  return (
    <nav
      className={`py-4 w-full     border-b border-[#FFFFFF1A]  ${transparent ? "bg-transparent absolute top-0 left-0 right-0 z-20" : "bg-black"}`}
    >
      <div className="max-w-360 mx-auto ">
        <div className="flex items-center justify-between sm:ml-30 sm:mr-38.5 sm:mx-0  mx-4">
          <div className="flex items-center gap-14">
            {/* Logo */}
            <Link to="/">
              <div className="text-white text-2xl font-bold">Arale</div>
            </Link>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 text-[14px] font-regular">
              <Link to="/solutions">Solutions</Link>
              <Link to="/security">Security</Link>
              <Link to="/intelligence">Intelligence & Records</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4 text-[16px] leading-6">
            <Link to="/login" className="font-semibold">
              Log in
            </Link>
            <Link className="cursor-pointer">
            
            <Button variant="primary" className="font-bold cursor-pointer ">
              Sign up
            </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden text-white"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isSidebarOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
