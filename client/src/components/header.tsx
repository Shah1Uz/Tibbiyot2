import { Hospital, Moon, Sun, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";

const languageFlags = { en: '🇬🇧', ru: '🇷🇺', uz: '🇺🇿' };
const languageCodes = { en: 'EN', ru: 'RU', uz: 'UZ' };

export function Header() {
  const { language, t, setIsLanguageModalOpen } = useLanguage();
  const { theme, setTheme, isDark } = useTheme();

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  const openLanguageModal = () => {
    setIsLanguageModalOpen(true);
  };

  return (
    <header className="bg-white dark:bg-dark-200 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Hospital className="text-primary text-2xl w-8 h-8" />
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t('appTitle')}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <Button
              variant="outline"
              size="sm"
              onClick={openLanguageModal}
              className="flex items-center space-x-2 bg-gray-100 dark:bg-dark-300 hover:bg-gray-200 dark:hover:bg-dark-200 border-gray-300 dark:border-gray-600"
            >
              <span className="text-sm">{languageFlags[language]}</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {languageCodes[language]}
              </span>
              <Globe className="w-3 h-3 text-gray-500 dark:text-gray-400" />
            </Button>
            
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 dark:bg-primary transition-colors duration-200"
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${isDark ? 'translate-x-6' : 'translate-x-1'}`}>
                {isDark ? (
                  <Moon className="w-3 h-3 text-blue-400 absolute top-0.5 left-0.5" />
                ) : (
                  <Sun className="w-3 h-3 text-yellow-500 absolute top-0.5 left-0.5" />
                )}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
