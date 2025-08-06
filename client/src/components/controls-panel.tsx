import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { List, Map } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { regions } from "@/lib/translations";

interface ControlsPanelProps {
  selectedRegion: string;
  viewMode: 'list' | 'map';
  onRegionChange: (region: string) => void;
  onViewModeChange: (mode: 'list' | 'map') => void;
}

export function ControlsPanel({
  selectedRegion,
  viewMode,
  onRegionChange,
  onViewModeChange,
}: ControlsPanelProps) {
  const { t, language } = useLanguage();

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
          
          {/* Region Selection */}
          <div className="flex-1">
            <Label className="block text-sm font-medium mb-2">
              {t('regionLabel')}
            </Label>
            <Select value={selectedRegion} onValueChange={onRegionChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t('currentLocationOption')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">{t('currentLocationOption')}</SelectItem>
                {regions.map((region) => (
                  <SelectItem key={region.value} value={region.value}>
                    {region.label[language]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 bg-gray-100 dark:bg-dark-300 p-1 rounded-lg">
            <Button
              onClick={() => onViewModeChange('list')}
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              className={`flex items-center space-x-2 transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-dark-200 text-primary shadow-sm hover:bg-gray-50 dark:hover:bg-dark-200'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300'
              }`}
            >
              <List className="w-4 h-4" />
              <span>{t('listViewLabel')}</span>
            </Button>
            <Button
              onClick={() => onViewModeChange('map')}
              variant={viewMode === 'map' ? 'default' : 'ghost'}
              size="sm"
              className={`flex items-center space-x-2 transition-all duration-200 ${
                viewMode === 'map'
                  ? 'bg-white dark:bg-dark-200 text-primary shadow-sm hover:bg-gray-50 dark:hover:bg-dark-200'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>{t('mapViewLabel')}</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
