import { type ReactNode } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  icon?: ReactNode;
}

export const Button = ({ children, variant = 'primary', href, icon, ...props }: ButtonProps) => {
  // Clases base que TODOS los botones comparten
  const baseClasses = "px-6 py-3 font-semibold rounded-lg transition-colors shadow-md flex items-center justify-center gap-2";
  
  // Clases específicas por variante
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-1 hover:shadow-blue-500/30",
    secondary: "bg-gray-900 text-white dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100",
    outline: "border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
  };

  const className = `${baseClasses} ${variants[variant]}`;

  // Si pasamos un href, renderiza un <a>, de lo contrario un <button>
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button className={className} {...props}>
      {icon}
      {children}
    </button>
  );
};