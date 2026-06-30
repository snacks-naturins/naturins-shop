interface BadgeProps {
  children: React.ReactNode;
  variant?: 'orange' | 'green' | 'red' | 'gray';
  className?: string;
}

export default function Badge({ children, variant = 'orange', className = '' }: BadgeProps) {
  const colors = {
    orange: 'bg-[#F1860B] text-white',
    green:  'bg-[#98C01E] text-white',
    red:    'bg-red-500 text-white',
    gray:   'bg-gray-400 text-white',
  };
  return (
    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${colors[variant]} ${className}`}>
      {children}
    </span>
  );
}
