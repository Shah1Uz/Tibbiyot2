import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { MapPin, X, AlertTriangle } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

interface LocationBannerProps {
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onDismissError: () => void;
}

export function LocationBanner({ isLoading, error, onRetry, onDismissError }: LocationBannerProps) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">{t('gettingLocation')}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onRetry}
            className="text-sm font-medium text-white hover:text-gray-200 underline hover:no-underline"
          >
            {t('retryLocation')}
          </Button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg mx-4 mt-4">
        <AlertTriangle className="h-4 w-4 text-red-500" />
        <AlertDescription className="flex items-start justify-between w-full">
          <div className="flex-1">
            <h3 className="text-sm font-medium text-red-800 dark:text-red-400">
              {t('locationRequired')}
            </h3>
            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
              {t('locationWarningText')}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onDismissError}
            className="text-red-400 hover:text-red-600 transition-colors duration-200 ml-2"
          >
            <X className="w-4 h-4" />
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return null;
}
