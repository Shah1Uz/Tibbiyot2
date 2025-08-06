import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Globe, ArrowRight } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { Language } from "@/lib/translations";

const languages = [
  { code: 'uz' as Language, flag: '🇺🇿', name: 'O\'zbek' },
  { code: 'ru' as Language, flag: '🇷🇺', name: 'Русский' },
  { code: 'en' as Language, flag: '🇬🇧', name: 'English' },
];

export function LanguageModal() {
  const { isLanguageModalOpen, setLanguage, setIsLanguageModalOpen, t } = useLanguage();

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <Dialog open={isLanguageModalOpen} onOpenChange={setIsLanguageModalOpen}>
      <DialogContent className="max-w-md mx-4 p-8 backdrop-blur-sm">
        <DialogTitle className="sr-only">{t('chooseLanguage')}</DialogTitle>
        <div className="text-center mb-6">
          <Globe className="w-16 h-16 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
            {t('chooseLanguage')}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            {t('selectPreferredLanguage')}
          </p>
        </div>
        
        <div className="space-y-3">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              variant="outline"
              className="w-full flex items-center justify-between p-4 h-auto border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-200 hover:border-primary hover:bg-blue-50 dark:hover:bg-dark-300 text-gray-900 dark:text-white transition-all duration-200 group"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{lang.flag}</span>
                <span className="font-medium text-gray-900 dark:text-white">{lang.name}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors duration-200" />
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
