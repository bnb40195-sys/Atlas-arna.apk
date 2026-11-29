import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Palette, X } from 'lucide-react';
import {
  AtlasPreferences,
  CustomMapColors,
  LanguageCode,
  MapFontSize,
  MapTheme,
  UiLanguage,
  UiThemeId,
} from '../types/atlas';
import {
  COUNTRIES_DATA,
  STATES_DATA,
  CITIES_DATA,
  LANGUAGE_LABELS,
} from '../data/atlasData';
import { GEO_FEATURES_DATA } from '../data/geoFeatures';
import { ARCHAEOLOGICAL_SITES } from '../data/heritageData';
import { UI_ACCENT_SWATCHES, UI_THEMES } from '../data/uiTheme';
import { UI_STRINGS } from '../data/i18n';
import { PWAInstallButton } from './PWAComponents';

interface PreferencesViewProps {
  preferences: AtlasPreferences;
  onUpdate: (patch: Partial<AtlasPreferences>) => void;
  onResetQuizStats: () => void;
  onBack: () => void;
  onTestLocationOnMap: () => void;
}

type ActiveDialog =
  | 'uiLanguage'
  | 'mapLanguage'
  | 'searchLanguage'
  | 'wikipediaLanguage'
  | 'mapTheme'
  | 'customMapColors'
  | 'fontSize'
  | 'appInfo'
  | 'location'
  | null;

const MAP_THEME_OPTIONS: {
  value: MapTheme;
  labelAr: string;
  labelEn: string;
  descAr: string;
  descEn: string;
}[] = [
  {
    value: 'dark',
    labelAr: 'الأطلس الداكن',
    labelEn: 'Dark Atlas',
    descAr: 'يابسة داكنة مع محيط أزرق عميق',
    descEn: 'Charcoal landmasses over deep slate ocean',
  },
  {
    value: 'classic',
    labelAr: 'الأطلس الكلاسيكي',
    labelEn: 'Classic Daylight',
    descAr: 'أوراق دافئة ومياه زرقاء فاتحة',
    descEn: 'Warm paper tones over sky-blue water',
  },
  {
    value: 'topo',
    labelAr: 'الطوبوغرافي',
    labelEn: 'Topographic',
    descAr: 'ألوان تضاريس زيتونية مع شبكة إحداثيات',
    descEn: 'Olive terrain tones with teal ocean grid',
  },
  {
    value: 'contrast',
    labelAr: 'تباين عالٍ',
    labelEn: 'High Contrast',
    descAr: 'خلفية سوداء نقية وحدود واضحة',
    descEn: 'Stark obsidian surfaces with crisp borders',
  },
  {
    value: 'custom',
    labelAr: 'ألوان مخصصة (يدوية)',
    labelEn: 'Custom Map Colors',
    descAr: 'تخصيص ألوان المحيط واليابسة والحدود يدوياً',
    descEn: 'Custom ocean, land, border, and selection colors',
  },
];

const FONT_SIZE_OPTIONS: { value: MapFontSize; labelAr: string; labelEn: string }[] = [
  { value: 'small', labelAr: 'صغير', labelEn: 'Small' },
  { value: 'medium', labelAr: 'متوسط', labelEn: 'Medium' },
  { value: 'large', labelAr: 'كبير', labelEn: 'Large' },
  { value: 'xlarge', labelAr: 'كبير جداً', labelEn: 'Extra Large' },
];

export const PreferencesView: React.FC<PreferencesViewProps> = ({
  preferences,
  onUpdate,
  onResetQuizStats,
  onBack,
  onTestLocationOnMap,
}) => {
  const [dialog, setDialog] = useState<ActiveDialog>(null);
  const [resetDone, setResetDone] = useState(false);

  const uiLang = preferences.uiLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const toggleFullScreen = async () => {
    const next = !preferences.fullScreenMode;
    onUpdate({ fullScreenMode: next });
    try {
      if (next && !document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      } else if (!next && document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      }
    } catch {
      // Safe fallback inside iframes
    }
  };

  const updateCustomMapColor = (key: keyof CustomMapColors, value: string) => {
    onUpdate({
      mapTheme: 'custom',
      customMapColors: {
        ...preferences.customMapColors,
        [key]: value,
      },
    });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="flex flex-col h-full relative"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
    >
      <header
        className="h-14 px-2 border-b flex items-center gap-1 shrink-0"
        style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
          aria-label="Back"
        >
          <BackIcon className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold tracking-tight px-1">{t.prefs.title}</h1>
      </header>

      <div className="flex-1 overflow-y-auto divide-y" style={{ borderColor: 'var(--ui-border)' }}>
        {/* UI Appearance & Home Colors */}
        <section className="p-4 space-y-4">
          <div>
            <div className="text-sm font-semibold" style={{ color: 'var(--ui-accent)' }}>
              {t.prefs.uiThemeSection}
            </div>
            <p className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
              {t.prefs.uiThemeDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(Object.keys(UI_THEMES) as UiThemeId[]).map((id) => {
              const theme = UI_THEMES[id];
              const active = preferences.uiTheme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    onUpdate({
                      uiTheme: id,
                      customUiAccent: theme.defaultAccent,
                    })
                  }
                  className="p-2.5 rounded-xl border text-start flex items-center gap-2.5 transition-colors min-h-[48px]"
                  style={{
                    backgroundColor: active ? 'var(--ui-surface-2)' : 'var(--ui-surface)',
                    borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                  }}
                >
                  <span
                    className="w-5 h-5 rounded-full border shrink-0"
                    style={{
                      backgroundColor: theme.bg,
                      borderColor: theme.defaultAccent,
                      boxShadow: `inset 0 0 0 4px ${theme.defaultAccent}`,
                    }}
                  />
                  <span className="text-xs font-medium truncate">
                    {uiLang === 'ar' ? theme.nameAr : theme.nameEn}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium">{t.prefs.uiAccent}</span>
              <span className="text-xs font-mono uppercase" style={{ color: 'var(--ui-muted)' }}>
                {preferences.customUiAccent}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {UI_ACCENT_SWATCHES.map((hex) => {
                const active = preferences.customUiAccent.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onUpdate({ customUiAccent: hex })}
                    className="w-9 h-9 rounded-lg border-2 flex items-center justify-center transition-transform"
                    style={{
                      backgroundColor: hex,
                      borderColor: active ? 'var(--ui-text)' : 'transparent',
                    }}
                    aria-label={hex}
                  >
                    {active && <Check className="w-4 h-4 text-white stroke-[3]" />}
                  </button>
                );
              })}
              <label
                className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>{uiLang === 'ar' ? 'مخصص' : 'Custom'}</span>
                <input
                  type="color"
                  value={preferences.customUiAccent}
                  onChange={(e) => onUpdate({ customUiAccent: e.target.value })}
                  className="w-5 h-5 bg-transparent border-0 p-0 cursor-pointer"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Map Settings & Map Colors */}
        <section className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
          <div className="px-4 pt-4 pb-1.5 text-sm font-semibold" style={{ color: 'var(--ui-accent)' }}>
            {t.prefs.mapSettings}
          </div>

          <button
            type="button"
            onClick={() => setDialog('mapTheme')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.mapTheme}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.mapThemeDesc}
              </div>
            </div>
            <span className="text-xs font-medium shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {uiLang === 'ar'
                ? MAP_THEME_OPTIONS.find((th) => th.value === preferences.mapTheme)?.labelAr
                : MAP_THEME_OPTIONS.find((th) => th.value === preferences.mapTheme)?.labelEn}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDialog('customMapColors')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.customMapColors}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.customMapColorsDesc}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span
                className="w-4 h-4 rounded-sm border"
                style={{ backgroundColor: preferences.customMapColors.ocean, borderColor: 'var(--ui-border)' }}
              />
              <span
                className="w-4 h-4 rounded-sm border"
                style={{ backgroundColor: preferences.customMapColors.land, borderColor: 'var(--ui-border)' }}
              />
              <span
                className="w-4 h-4 rounded-sm border"
                style={{ backgroundColor: preferences.customMapColors.selected, borderColor: 'var(--ui-border)' }}
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onUpdate({ mapScaleBar: !preferences.mapScaleBar })}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.scaleBar}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.scaleBarDesc}
              </div>
            </div>
            <div
              className="w-5 h-5 rounded-xs border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                backgroundColor: preferences.mapScaleBar ? 'var(--ui-accent)' : 'transparent',
                borderColor: preferences.mapScaleBar ? 'var(--ui-accent)' : 'var(--ui-muted)',
              }}
              aria-hidden="true"
            >
              {preferences.mapScaleBar && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            </div>
          </button>

          <button
            type="button"
            onClick={() => setDialog('fontSize')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.fontSize}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.fontSizeDesc}
              </div>
            </div>
            <span className="text-xs font-medium shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {uiLang === 'ar'
                ? FONT_SIZE_OPTIONS.find((f) => f.value === preferences.fontSize)?.labelAr
                : FONT_SIZE_OPTIONS.find((f) => f.value === preferences.fontSize)?.labelEn}
            </span>
          </button>
        </section>

        {/* Language settings */}
        <section className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
          <div className="px-4 pt-4 pb-1.5 text-sm font-semibold" style={{ color: 'var(--ui-accent)' }}>
            {t.prefs.languageSettings}
          </div>

          <button
            type="button"
            onClick={() => setDialog('uiLanguage')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.uiLanguage}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.uiLanguageDesc}
              </div>
            </div>
            <span className="text-xs font-mono shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {LANGUAGE_LABELS[preferences.uiLanguage].native}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDialog('mapLanguage')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.mapLanguage}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.mapLanguageDesc}
              </div>
            </div>
            <span className="text-xs font-mono shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {LANGUAGE_LABELS[preferences.mapLanguage].native}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDialog('searchLanguage')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.searchLanguage}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.searchLanguageDesc}
              </div>
            </div>
            <span className="text-xs font-mono shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {LANGUAGE_LABELS[preferences.searchLanguage].native}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDialog('wikipediaLanguage')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.wikiLanguage}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.wikiLanguageDesc}
              </div>
            </div>
            <span className="text-xs font-mono shrink-0" style={{ color: 'var(--ui-accent)' }}>
              {LANGUAGE_LABELS[preferences.wikipediaLanguage].native}
            </span>
          </button>
        </section>

        {/* General & System settings */}
        <section className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
          <div className="px-4 pt-4 pb-1.5 text-sm font-semibold" style={{ color: 'var(--ui-accent)' }}>
            {t.prefs.systemSettings}
          </div>

          <button
            type="button"
            onClick={toggleFullScreen}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.fullScreen}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.fullScreenDesc}
              </div>
            </div>
            <div
              className="w-5 h-5 rounded-xs border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                backgroundColor: preferences.fullScreenMode ? 'var(--ui-accent)' : 'transparent',
                borderColor: preferences.fullScreenMode ? 'var(--ui-accent)' : 'var(--ui-muted)',
              }}
              aria-hidden="true"
            >
              {preferences.fullScreenMode && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setResetDone(false);
              setDialog('appInfo');
            }}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.appInfo}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.appInfoDesc}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setDialog('location')}
            className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-4 text-start"
          >
            <div>
              <div className="text-sm font-medium">{t.prefs.locationSettings}</div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                {t.prefs.locationSettingsDesc}
              </div>
            </div>
          </button>

          <div className="p-4 flex items-center justify-between gap-3">
            <span className="text-xs font-medium" style={{ color: 'var(--ui-muted)' }}>
              {t.pwa.offlineReady}
            </span>
            <PWAInstallButton uiLang={uiLang} compact />
          </div>
        </section>
      </div>

      {/* UI Language Dialog */}
      {dialog === 'uiLanguage' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <h3 className="text-base font-semibold">{t.prefs.uiLanguage}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
              {(['ar', 'en'] as UiLanguage[]).map((code) => {
                const selected = preferences.uiLanguage === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      onUpdate({ uiLanguage: code });
                      setDialog(null);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-start"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div>
                      <div className="text-sm font-medium">{LANGUAGE_LABELS[code].native}</div>
                      <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                        {LANGUAGE_LABELS[code].label}
                      </div>
                    </div>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: selected ? 'var(--ui-accent)' : 'var(--ui-muted)' }}
                    >
                      {selected && (
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--ui-accent)' }} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Map/Search/Wikipedia Language Dialog */}
      {(dialog === 'mapLanguage' ||
        dialog === 'searchLanguage' ||
        dialog === 'wikipediaLanguage') && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <h3 className="text-base font-semibold">
                {dialog === 'mapLanguage'
                  ? t.prefs.mapLanguage
                  : dialog === 'searchLanguage'
                    ? t.prefs.searchLanguage
                    : t.prefs.wikiLanguage}
              </h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
              {(Object.keys(LANGUAGE_LABELS) as LanguageCode[]).map((code) => {
                const currentVal = preferences[dialog];
                const selected = currentVal === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      onUpdate({ [dialog]: code });
                      setDialog(null);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-start"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div>
                      <div className="text-sm font-medium">{LANGUAGE_LABELS[code].native}</div>
                      <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                        {LANGUAGE_LABELS[code].label}
                      </div>
                    </div>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: selected ? 'var(--ui-accent)' : 'var(--ui-muted)' }}
                    >
                      {selected && (
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--ui-accent)' }} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Map Theme Dialog */}
      {dialog === 'mapTheme' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <h3 className="text-base font-semibold">{t.prefs.mapTheme}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
              {MAP_THEME_OPTIONS.map((opt) => {
                const selected = preferences.mapTheme === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onUpdate({ mapTheme: opt.value });
                      setDialog(opt.value === 'custom' ? 'customMapColors' : null);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-start"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div>
                      <div className="text-sm font-medium">
                        {uiLang === 'ar' ? opt.labelAr : opt.labelEn}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                        {uiLang === 'ar' ? opt.descAr : opt.descEn}
                      </div>
                    </div>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                      style={{ borderColor: selected ? 'var(--ui-accent)' : 'var(--ui-muted)' }}
                    >
                      {selected && (
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--ui-accent)' }} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Custom Map Colors Dialog */}
      {dialog === 'customMapColors' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.map.customColorsTitle}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {(
                [
                  { key: 'ocean', label: t.map.oceanColor },
                  { key: 'land', label: t.map.landColor },
                  { key: 'border', label: t.map.borderColor },
                  { key: 'selected', label: t.map.selectedColor },
                ] as { key: keyof CustomMapColors; label: string }[]
              ).map(({ key, label }) => (
                <label
                  key={key}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer"
                  style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
                >
                  <span className="text-sm font-medium">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase" style={{ color: 'var(--ui-muted)' }}>
                      {preferences.customMapColors[key]}
                    </span>
                    <input
                      type="color"
                      value={preferences.customMapColors[key]}
                      onChange={(e) => updateCustomMapColor(key, e.target.value)}
                      className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
                    />
                  </div>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDialog(null)}
              className="w-full py-2.5 min-h-[44px] text-sm font-semibold rounded-xl"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              {t.quiz.done}
            </button>
          </div>
        </div>
      )}

      {/* Font Size Dialog */}
      {dialog === 'fontSize' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl overflow-hidden"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div
              className="px-5 py-4 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <h3 className="text-base font-semibold">{t.prefs.fontSize}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
              {FONT_SIZE_OPTIONS.map((opt) => {
                const selected = preferences.fontSize === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onUpdate({ fontSize: opt.value });
                      setDialog(null);
                    }}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-start"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <span className="text-sm font-medium">
                      {uiLang === 'ar' ? opt.labelAr : opt.labelEn}
                    </span>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: selected ? 'var(--ui-accent)' : 'var(--ui-muted)' }}
                    >
                      {selected && (
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--ui-accent)' }} />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* App Info Dialog */}
      {dialog === 'appInfo' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.prefs.appInfo}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1.5 border-b" style={{ borderColor: 'var(--ui-border)' }}>
                <span style={{ color: 'var(--ui-muted)' }}>{t.prefs.applicationLabel}</span>
                <span className="font-semibold">{t.appName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b" style={{ borderColor: 'var(--ui-border)' }}>
                <span style={{ color: 'var(--ui-muted)' }}>{t.prefs.datasetLabel}</span>
                <span className="font-mono">Natural Earth 50m</span>
              </div>
              <div className="flex justify-between py-1.5 border-b" style={{ borderColor: 'var(--ui-border)' }}>
                <span style={{ color: 'var(--ui-muted)' }}>{t.prefs.indexedEntries}</span>
                <span className="font-mono tabular-nums">
                  {COUNTRIES_DATA.length} · {GEO_FEATURES_DATA.length} · {ARCHAEOLOGICAL_SITES.length} ·{' '}
                  {STATES_DATA.length} · {CITIES_DATA.length}
                </span>
              </div>
            </div>
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetQuizStats();
                  setResetDone(true);
                }}
                className="w-full py-2.5 px-4 border text-sm font-medium rounded-xl"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                {resetDone ? t.prefs.resetDone : t.prefs.resetStats}
              </button>
              <button
                type="button"
                onClick={() => setDialog(null)}
                className="w-full py-2.5 px-4 text-sm font-semibold rounded-xl"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                {t.quiz.done}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location Settings Dialog */}
      {dialog === 'location' && (
        <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
          <div
            className="w-full max-w-sm border rounded-2xl shadow-2xl p-5 space-y-4"
            style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">{t.prefs.locationSettings}</h3>
              <button type="button" onClick={() => setDialog(null)} className="p-1" aria-label={t.quiz.close}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => onUpdate({ gpsEnabled: !preferences.gpsEnabled })}
              className="w-full py-3 px-3.5 rounded-xl border flex items-center justify-between text-sm"
              style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
            >
              <span>{t.prefs.enableGps}</span>
              <span className="font-mono text-xs" style={{ color: 'var(--ui-accent)' }}>
                {preferences.gpsEnabled ? t.prefs.enabled : t.prefs.disabled}
              </span>
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setDialog(null);
                  onTestLocationOnMap();
                }}
                className="flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                {t.prefs.openMapLocate}
              </button>
              <button
                type="button"
                onClick={() => setDialog(null)}
                className="py-2.5 px-4 border text-sm font-medium rounded-xl"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                }}
              >
                {t.quiz.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
