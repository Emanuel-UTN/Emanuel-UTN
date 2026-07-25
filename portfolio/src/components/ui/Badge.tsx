import { type ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode; // El SVG de la tecnología
  colorClass?: string; // Las clases de Tailwind para el color (ej: "bg-orange-100 text-orange-600")
}

export const Badge = ({ children, icon, colorClass }: BadgeProps) => {
  // Si no se pasa un color, usamos el azul por defecto
  const appliedColor = colorClass || "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";

  return (
    <span className={`flex items-center gap-1.5 px-3 py-1 text-sm font-semibold rounded-full border border-current/10 ${appliedColor}`}>
      {icon && <span className="w-4 h-4 flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};