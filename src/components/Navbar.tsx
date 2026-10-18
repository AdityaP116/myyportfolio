import React, { useState } from 'react';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  isDarkMode,
  onToggleTheme,
  onOpenResume,
  onOpenContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'notes', label: 'Notes' },
    { id: 'resume', label: 'Résumé', action: onOpenResume },
    { id: 'contact', label: 'Contact', action: onOpenContact },
  ];

  const handleItemClick = (item: { id: string; label: string; action?: () => void }) => {
    if (item.action) {
      item.action();
    } else {
      onNavigate(item.id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-md border-b border-outline-variant/30">
      <div className="h-16 max-w-[1240px] mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-space-md">
        {/* Left: Logo & Status Badge */}
        <div className="flex items-center gap-space-md">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-space-xs font-headline-sm text-headline-sm tracking-tight text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            <span className="font-bold">AP</span>
            <span className="text-primary font-bold">.</span>
          </button>

          <div className="h-4 w-[1px] bg-outline-variant/40 hidden sm:block"></div>

          <div className="hidden sm:flex items-center gap-1.5 px-space-sm py-1 rounded bg-surface-container border border-outline-variant/40">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="font-label-mono-sm text-label-mono-sm uppercase text-on-surface-variant font-medium tracking-wide">
              Available for Internships
            </span>
          </div>
        </div>

        {/* Right: Nav Links & Quick Controls */}
        <div className="flex items-center gap-space-lg">
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id && !item.action;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className={`px-space-sm py-1.5 rounded transition-colors cursor-pointer ${
                    isActive
                      ? 'text-on-surface font-medium bg-surface-container'
                      : 'font-body-sm text-body-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="h-4 w-[1px] bg-outline-variant/40 hidden lg:block"></div>

          <div className="flex items-center gap-space-sm">
            {/* GitHub */}
            <a
              href="https://github.com/AdityaP116"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="h-8 w-8 flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
              title="GitHub: @AdityaP116"
            >
              <span className="material-symbols-outlined text-[18px]">terminal</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/aditya-pushpakar-75b22a2ba/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="h-8 w-8 flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
              title="LinkedIn Profile"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme Mode"
              className="h-8 w-8 flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isDarkMode ? 'dark_mode' : 'light_mode'}
              </span>
            </button>

            {/* View Résumé Button */}
            <button
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1 px-space-sm py-1.5 rounded border border-outline-variant/50 bg-surface-container-lowest font-label-mono-sm text-label-mono-sm text-on-surface hover:bg-surface-container hover:text-on-surface transition-all cursor-pointer shadow-xs"
            >
              <span className="material-symbols-outlined text-[14px]">description</span>
              <span>View Résumé</span>
            </button>

            {/* Avatar Pill */}
            <button
              onClick={() => onNavigate('about')}
              title="Aditya Pushpakar"
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center cursor-pointer shadow-xs hover:ring-2 hover:ring-primary/40 transition-all"
            >
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-8 w-8 flex items-center justify-center rounded text-on-surface hover:bg-surface-container transition-colors"
              aria-label="Open Navigation Menu"
            >
              <span className="material-symbols-outlined text-[20px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-outline-variant/40 px-margin-mobile py-space-md flex flex-col gap-1 shadow-lg">
          <div className="flex items-center gap-2 pb-2 mb-2 border-b border-outline-variant/30 text-label-mono-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-on-surface-variant font-medium">Available for Internships</span>
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`text-left px-3 py-2 rounded text-body-md transition-colors ${
                currentTab === item.id
                  ? 'bg-surface-container text-on-surface font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-outline-variant/30 flex items-center gap-2">
            <button
              onClick={onOpenResume}
              className="w-full py-2 bg-primary text-on-primary rounded font-label-mono-sm text-center text-[12px] font-semibold"
            >
              View Full Résumé
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
