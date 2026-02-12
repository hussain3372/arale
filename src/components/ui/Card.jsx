export default function Card({ 
  icon, 
  title, 
  description, 
  variant = 'dark',
  className = '' 
}) {
  const variants = {
    dark: 'bg-[#1C1C1E] text-white',
    light: 'bg-gray-800 text-white'
  };
  
  return (
    <div className={`p-8 rounded-xl pb-15 ${variants[variant]} ${className}`}>
      {/* Icon goes here */}
      {icon && (
        <div className="mb-3 text-2xl">
          {icon}
        </div>
      )}
      
      {/* Title goes here */}
      <h3 className="text-[19px] leading-7 font-bold mb-3">{title}</h3>
      
      {/* Description goes here */}
      <p className="text-gray-300 text-sm leading-relaxed font-regular">
        {description}
      </p>
    </div>
  );
}
export function TabCard({ 
  icon, 
  title, 
  description,
  price, 
  variant = 'dark',
  className = '' 
}) {
  const variants = {
    dark: 'bg-[#1C1C1E] text-white',
    light: 'bg-gray-800 text-white'
  };
  
  return (
    <div className={`p-8 rounded-xl pb-5.5 border border-[#FFFFFF1A] ${variants[variant]} ${className}`}>
      {/* Icon goes here */}
      {icon && (
        <div className="mb-3 text-2xl">
          {icon}
        </div>
      )}
      
      {/* Title goes here */}
      <h3 className="text-[19px] leading-7 font-bold mb-3">{title}</h3>
      <span className="text-[19px] leading-7 font-bold mb-3">{price}</span>
      {/* Description goes here */}
      <p className="text-gray-300 text-sm leading-relaxed font-regular">
        {description}
      </p>
    </div>
  );
}