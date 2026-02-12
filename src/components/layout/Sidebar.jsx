// // import Link from '../ui/Link';
// // import Button from '../ui/Button';

// // export default function Sidebar({ isOpen, setIsOpen }) {
// //   return (
// //     <>
// //       {/* Overlay - Click to close sidebar */}
// //       {isOpen && (
// //         <div 
// //           className="fixed inset-0 bg-black/50 bg-opacity-50 z-40 md:hidden"
// //           onClick={() => setIsOpen(false)}
// //         />
// //       )}
      
// //       {/* Sidebar */}
// //       <div className={`
// //         fixed top-0 right-0 h-full w-64 bg-black z-50
// //         transform transition-transform duration-300 ease-in-out
// //         ${isOpen ? 'translate-x-0' : 'translate-x-full'}
// //         md:hidden
// //       `}>
// //         <div className="p-6">
// //           {/* Close Button */}
// //           <button 
// //             onClick={() => setIsOpen(false)}
// //             className="text-white mb-8"
// //           >
// //             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
// //             </svg>
// //           </button>
          
// //           {/* Navigation Links */}
// //           <div className="flex flex-col gap-4">
// //             <Link to="/solutions">Solutions</Link>
// //             <Link to="/security">Security</Link>
// //             <Link to="/intelligence">Intelligence & Records</Link>
// //             <Link to="/pricing">Pricing</Link>
            
// //             <hr className="border-gray-700 my-4" />
            
// //             <Link to="/login">Log in</Link>
// //             <Button variant="primary">Sign up</Button>
// //           </div>
// //         </div>
// //       </div>
// //     </>
// //   );
// // }

// import Link from '../ui/Link';
// import Button from '../ui/Button';

// export default function Sidebar({ isOpen, setIsOpen }) {
//   return (
//     <>
//       {/* Overlay - Click to close sidebar */}
//       {isOpen && (
//         <div 
//           className="fixed inset-0 bg-black/50 bg-opacity-50 z-40 md:hidden"
//           onClick={() => setIsOpen(false)}
//         />
//       )}
      
//       {/* Sidebar */}
//       <div className={`
//         fixed top-0 right-0 h-full w-64 bg-black z-50
//         transform transition-transform duration-300 ease-in-out
//         ${isOpen ? 'translate-x-0' : 'translate-x-full'}
//         md:hidden
//       `}>
//         <div className="p-6">
//           {/* Close Button - Aligned to Right */}
//           <div className="flex justify-end mb-8">
//             <button 
//               onClick={() => setIsOpen(false)}
//               className="text-white"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>
          
//           {/* Navigation Links */}
//           <div className="flex flex-col gap-4">
//             <Link to="/solutions">Solutions</Link>
//             <Link to="/security">Security</Link>
//             <Link to="/intelligence">Intelligence & Records</Link>
//             <Link to="/pricing">Pricing</Link>
            
//             <hr className="border-gray-700 my-4" />
            
//             <Link to="/login">Log in</Link>
//             <Button variant="primary">Sign up</Button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

import Link from '../ui/Link';
import Button from '../ui/Button';

export default function Sidebar({ isOpen, setIsOpen }) {
  // Function to close sidebar
  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Overlay - Click to close sidebar */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 right-0 h-full w-64 bg-black z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        md:hidden
      `}>
        <div className="p-6">
          {/* Close Button - Aligned to Right */}
          <div className="flex justify-end mb-8">
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Navigation Links - Auto close on click */}
          <div className="flex flex-col gap-4">
            <Link to="/solutions" onClick={handleLinkClick}>Solutions</Link>
            <Link to="/security" onClick={handleLinkClick}>Security</Link>
            <Link to="/intelligence" onClick={handleLinkClick}>Intelligence & Records</Link>
            <Link to="/pricing" onClick={handleLinkClick}>Pricing</Link>
            
            <hr className="border-gray-700 my-4" />
            
            <Link to="/login" onClick={handleLinkClick}>Log in</Link>
            <Button variant="primary" onClick={handleLinkClick}>Sign up</Button>
          </div>
        </div>
      </div>
    </>
  );
}