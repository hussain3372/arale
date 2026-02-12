export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  className = '' 
}) {
  const baseStyles = 'rounded-full font-medium transition-all duration-200';
  
  const variants = {
    primary: 'bg-white text-black hover:bg-gray-100',
    secondary: 'border-2 border-white text-white hover:bg-white hover:text-black'
  };
  
  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-2 text-base',
    lg: 'px-8 py-3 text-lg'
  };
  
  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}