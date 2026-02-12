
// export default function Link({ children, href, className = '' }) {
//   return (
//     <a 
//       href={href}
//       className={` ${className} text-white hover:text-gray-300 transition-colors `}
//     >
//       {children}
//     </a>
//   );
// }

import { Link as RouterLink } from 'react-router-dom';

export default function Link({ children, to, className = '', onClick }) {
  return (
    <RouterLink 
      to={to}
      onClick={onClick} 
      className={`text-white hover:text-gray-300 transition-colors cursor-pointer  ${className}`}
    >
      
      {children}
    </RouterLink>
  );
}