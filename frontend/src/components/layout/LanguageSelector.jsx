import { memo, useCallback } from 'react';
import { useLanguage } from '../../app/providers/I18nProvider';

const LanguageSelector = memo(function LanguageSelector() {
  const { language, languageOptions, setLanguage, t } = useLanguage();

  const handleChange = useCallback(
    (nextLanguage) => {
      if (nextLanguage !== language) {
        setLanguage(nextLanguage);
      }
    },
    [language, setLanguage],
  );

  return (
    <div
      className="language-switch"
      role="radiogroup"
      aria-label={t('common.selectLanguage')}
    >
      <span className="language-switch__track">
        <span
          className="language-switch__pill"
          aria-hidden="true"
          style={{
            width: `calc(100% / ${languageOptions.length})`,
            transform: `translateX(${languageOptions.findIndex((opt) => opt.code === language) * 100}%)`,
          }}
        />
        {languageOptions.map((option) => {
          const isActive = language === option.code;
          return (
            <button
              key={option.code}
              className={`language-switch__option${isActive ? ' is-active' : ''}`}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={option.label}
              onClick={() => handleChange(option.code)}
            >
              <span className="language-switch__label">
                {option.code.toUpperCase()}
              </span>
            </button>
          );
        })}
      </span>
    </div>
  );
});

export default LanguageSelector;
