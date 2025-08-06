import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function LoadingState() {
  const { t } = useLanguage();

  return (
    <Card>
      <CardContent className="pt-12 pb-12 text-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          {t('loadingTitle')}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {t('loadingSubtitle')}
        </p>
      </CardContent>
    </Card>
  );
}
