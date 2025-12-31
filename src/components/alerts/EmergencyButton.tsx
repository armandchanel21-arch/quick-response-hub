import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmergencyButtonProps {
  onClick: () => void;
  className?: string;
  size?: 'default' | 'large';
}

const EmergencyButton: React.FC<EmergencyButtonProps> = ({ 
  onClick, 
  className,
  size = 'default' 
}) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        "relative overflow-hidden transition-all duration-300",
        "bg-primary hover:bg-primary/90 text-primary-foreground",
        "shadow-lg hover:shadow-xl",
        "emergency-pulse",
        size === 'large' && "h-20 px-10 text-xl font-bold rounded-2xl",
        size === 'default' && "h-12 px-6 text-base font-semibold rounded-xl",
        className
      )}
    >
      <AlertTriangle className={cn(
        "mr-2",
        size === 'large' ? "w-7 h-7" : "w-5 h-5"
      )} />
      Send Emergency Alert
    </Button>
  );
};

export default EmergencyButton;
