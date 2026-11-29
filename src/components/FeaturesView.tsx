import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Droplets,
  MapPin,
  Navigation,
  Search,
  Sun,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import {
  AtlasPreferences,
  GeoFeatureCategory,
  GeoFeatureRecord,
  MapTarget,
} from '../types/atlas';
import { GEO_FEATURES_DATA } from '../data/geoFeatures';
import { UI_STRINGS } from '../data/i18n';

interface FeaturesViewProps {
  preferences: AtlasPreferences;
  onBack: () => void;
  onOpenMap: (target: MapTarget) => void;
}

type CategoryFilter = 'all' | GeoFeatureCategory;

const CATEGORY_META: {
  id: CategoryFilter;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'all', Icon: Compass },
  { id: 'strait', Icon: Navigation },
  { id: 'ocean', Icon: Waves },
  { id: 'passage', Icon: Navigation },
  { id: 'sea', Icon: Droplets },
  { id: 'river', Icon: Waves },
  { id: 'lake', Icon: Droplets },
  { id: 'desert', Icon: Sun },
  { id: 'forest', Icon: Trees },
];

export const FeaturesView: React.FC<FeaturesViewProps> = ({
  preferences,
  onBack,
  onOpenMap,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedFeature, setSelectedFeature] = useState<GeoFeatureRecord | null>(null);

  const uiLang = preferences.uiLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const getCategoryLabel = (cat: CategoryFilter) => {
    switch (cat) {
      case 'strait':
        return t.features.strait;
      case 'ocean':
        return t.features.ocean;
      case 'passage':
        return t.features.passage;
      case 'sea':
        return t.features.sea;
      case 'river':
        return t.features.river;
      case 'lake':
        return t.features.lake;
      case 'desert':
        return t.features.desert;
      case 'forest':
        return t.features.forest;
      default:
        return t.features.all;
    }
  };

  const counts = useMemo(() => {
    const map: Record<CategoryFilter, number> = {
      all: GEO_FEATURES_DATA.length,
      strait: 0,
      ocean: 0,
      passage: 0,
      sea: 0,
      river: 0,
      lake: 0,
      desert: 0,
      forest: 0,
    };
    for (const f of GEO_FEATURES_DATA) {
      map[f.category] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GEO_FEATURES_DATA.filter((f) => {
      if (category !== 'all' && f.category !== category) return false;
      if (!q) return true;
      return (
        f.nameAr.toLowerCase().includes(q) ||
        f.nameEn.toLowerCase().includes(q) ||
        f.regionAr.toLowerCase().includes(q) ||
        f.regionEn.toLowerCase().includes(q) ||
        f.descriptionAr.toLowerCase().includes(q) ||
        f.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const locateFeature = (f: GeoFeatureRecord) => {
    const zoom =
      f.category === 'ocean'
        ? 1.8
        : f.category === 'sea' ||
            f.category === 'river' ||
            f.category === 'lake' ||
            f.category === 'desert' ||
            f.category === 'forest'
          ? 3.8
          : 5.5;
    onOpenMap({
      type: 'feature',
      label: uiLang === 'ar' ? f.nameAr : f.nameEn,
      lat: f.lat,
      lng: f.lng,
      zoom,
      featureId: f.id,
    });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="flex flex-col h-full"
      style={{ backgroundColor: 'var(--ui-bg)', color: 'var(--ui-text)' }}
    >
      <header
        className="h-14 px-2 border-b flex items-center justify-between shrink-0"
        style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
      >
        <div className="flex items-center gap-1 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (selectedFeature) {
                setSelectedFeature(null);
              } else {
                onBack();
              }
            }}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold truncate px-1">
            {selectedFeature
              ? uiLang === 'ar'
                ? selectedFeature.nameAr
                : selectedFeature.nameEn
              : t.features.title}
          </h1>
        </div>
        <span className="text-xs font-mono tabular-nums px-3 shrink-0" style={{ color: 'var(--ui-muted)' }}>
          {filtered.length}
        </span>
      </header>

      {!selectedFeature && (
        <div
          className="p-3 border-b space-y-2.5 shrink-0"
          style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
        >
          <div
            className="flex items-center border rounded-xl px-3 h-11 gap-2.5"
            style={{ backgroundColor: 'var(--ui-surface-2)', borderColor: 'var(--ui-border)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ui-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.features.searchPlaceholder}
              className="w-full bg-transparent text-sm focus:outline-none"
              style={{ color: 'var(--ui-text)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="p-1"
                style={{ color: 'var(--ui-muted)' }}
                aria-label="Clear"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {CATEGORY_META.map(({ id, Icon }) => {
              const active = category === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCategory(id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                    borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                    color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {getCategoryLabel(id)} ({counts[id]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {selectedFeature ? (
          <div className="p-4 sm:p-5 space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-medium" style={{ color: 'var(--ui-accent)' }}>
                {getCategoryLabel(selectedFeature.category)}
              </div>
              <h2 className="text-xl font-bold">
                {uiLang === 'ar' ? selectedFeature.nameAr : selectedFeature.nameEn}
              </h2>
              <p className="text-sm" style={{ color: 'var(--ui-muted)' }}>
                {uiLang === 'ar' ? selectedFeature.nameEn : selectedFeature.nameAr}
              </p>
            </div>

            <p className="text-sm leading-relaxed">
              {uiLang === 'ar' ? selectedFeature.descriptionAr : selectedFeature.descriptionEn}
            </p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-y py-4 text-sm"
              style={{ borderColor: 'var(--ui-border)' }}
            >
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.features.region}
                </div>
                <div className="font-medium mt-0.5">
                  {uiLang === 'ar' ? selectedFeature.regionAr : selectedFeature.regionEn}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.features.metrics}
                </div>
                <div className="font-medium mt-0.5 tabular-nums">
                  {uiLang === 'ar' ? selectedFeature.metricAr : selectedFeature.metricEn}
                </div>
              </div>
              <div>
                <div className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                  {t.search.coordinates}
                </div>
                <div className="font-mono font-medium mt-0.5 tabular-nums" dir="ltr">
                  {selectedFeature.lat.toFixed(2)}°, {selectedFeature.lng.toFixed(2)}°
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => locateFeature(selectedFeature)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.features.showOnMap}</span>
            </button>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filtered.map((item) => (
              <div
                key={item.id}
                className="min-h-[68px] px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                style={{ borderColor: 'var(--ui-border)' }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedFeature(item)}
                  className="flex-1 min-w-0 text-start"
                >
                  <div className="text-sm font-semibold truncate">
                    {uiLang === 'ar' ? item.nameAr : item.nameEn}
                  </div>
                  <div className="text-xs truncate mt-0.5" style={{ color: 'var(--ui-muted)' }}>
                    {getCategoryLabel(item.category)} ·{' '}
                    {uiLang === 'ar' ? item.regionAr : item.regionEn} ·{' '}
                    {uiLang === 'ar' ? item.metricAr : item.metricEn}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => locateFeature(item)}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0 transition-colors"
                  style={{
                    backgroundColor: 'var(--ui-surface-2)',
                    borderColor: 'var(--ui-border)',
                    color: 'var(--ui-accent)',
                  }}
                  title={t.features.showOnMap}
                  aria-label={t.features.showOnMap}
                >
                  <MapPin className="w-4 h-4" />
                </button>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="p-8 text-center text-sm" style={{ color: 'var(--ui-muted)' }}>
                {t.search.noResults}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
