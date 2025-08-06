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
    <header className="bg-card border-b border-border sticky top-0 z-40 shadow-sm backdrop-blur-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Hospital className="text-primary text-2xl w-8 h-8" />
            <h1 className="text-xl font-semibold text-foreground">
              {t('appTitle')}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <Button
              variant="outline"
              size="sm"
              onClick={openLanguageModal}
              className="flex items-center space-x-2 bg-muted hover:bg-muted/80 border-border"
            >
              <span className="text-sm">{languageFlags[language]}</span>
              <span className="text-sm font-medium text-muted-foreground">
                {languageCodes[language]}
              </span>
              <Globe className="w-3 h-3 text-muted-foreground" />
            </Button>
            
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="relative inline-flex h-6 w-11 items-center rounded-full bg-input transition-colors duration-200"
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
