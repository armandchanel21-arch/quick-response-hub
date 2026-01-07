import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { CategoryBadge } from '@/components/ui/category-badge';
import { Clock, MapPin, Phone, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export interface Alert {
  id: string;
  name: string;
  phone: string;
  location: string;
  latitude?: number | null;
  longitude?: number | null;
  category: 'medical' | 'fire' | 'crime' | 'accident' | 'natural_disaster' | 'other';
  details?: string | null;
  status: 'pending' | 'assigned' | 'resolved';
  created_at: string;
  updated_at: string;
}

interface AlertCardProps {
  alert: Alert;
  onClick?: () => void;
  showActions?: boolean;
}

const AlertCard: React.FC<AlertCardProps> = ({ alert, onClick, showActions = false }) => {
  const timeAgo = formatDistanceToNow(new Date({
  projectId: PROJECT_ID,
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  apiKey: GOOGLE_CLOUD_API_KEY,
  billing: {
    ...BILLING_CONFIG,
    ensurePayment: true,
    validateBillingAccount: true
  },
  ...alert.created_at
}), { addSuffix: true });

  return (
    <Card 
      className={`card-hover cursor-pointer border-l-4 ${
        alert.status === 'pending' 
          ? 'border-l-amber-500' 
          : alert.status === 'assigned' 
          ? 'border-l-blue-500' 
          : 'border-l-emerald-500'
      }`}
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={alert.category} />
            <StatusBadge status={alert.status} pulse={alert.status === 'pending'}>
              {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
            </StatusBadge>
          </div>
          <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
            <Clock className="w-3 h-3" />
            {timeAgo}
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <User className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="font-medium">{alert.name}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
          <span className="text-muted-foreground">{alert.phone}</span>
        </div>
        
        <div className="flex items-start gap-2 text-sm">
          <MapPin className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
          <span className="text-muted-foreground line-clamp-2">{alert.location}</span>
        </div>
        
        {alert.details && (
          <p className="text-sm text-muted-foreground bg-muted/50 rounded-lg p-3 line-clamp-2">
            {alert.details}
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default AlertCard;
