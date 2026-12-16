import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  Crown,
  Flame,
  Globe2,
  History,
  Landmark,
  Lightbulb,
  MapPin,
  Search,
  Shield,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';
import {
  AtlasPreferences,
  CivilizationCategory,
  CivilizationRecord,
  MapTarget,
} from '../types/atlas';
import { CIVILIZATIONS_DATA } from '../data/civilizationsData';
import { CIVILIZATION_BORDERS } from '../data/civilizationBorders';
import { UI_STRINGS } from '../data/i18n';
import { HeritageMediaBanner } from './HeritageMediaBanner';
import { IntroVideoPlayer, VideoChapter } from './IntroVideoPlayer';
import { CivilizationExtentMap } from './CivilizationExtentMap';

interface CivilizationsViewProps {
  preferences: AtlasPreferences;
  onBack: () => void;
  onOpenMap: (target: MapTarget) => void;
}

type CivFilter = 'all' | CivilizationCategory;

export const CivilizationsView: React.FC<CivilizationsViewProps> = ({
  preferences,
  onBack,
  onOpenMap,
}) => {
  const [filter, setFilter] = useState<CivFilter>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<CivilizationRecord | null>(null);

  const uiLang = preferences.uiLanguage;
  const t = UI_STRINGS[uiLang];
  const isRtl = uiLang === 'ar';
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const categoryLabels: Record<CivilizationCategory, string> = {
    civilization: t.civilizations.civilization,
    empire: t.civilizations.empire,
    caliphate: t.civilizations.caliphate,
    tribe: t.civilizations.tribe,
  };

  const categoryIcons: Record<CivilizationCategory, React.ComponentType<{ className?: string }>> = {
    civilization: Landmark,
    empire: Globe2,
    caliphate: Crown,
    tribe: Users,
  };

  const counts = useMemo(() => {
    return {
      all: CIVILIZATIONS_DATA.length,
      civilization: CIVILIZATIONS_DATA.filter((c) => c.category === 'civilization').length,
      empire: CIVILIZATIONS_DATA.filter((c) => c.category === 'empire').length,
      caliphate: CIVILIZATIONS_DATA.filter((c) => c.category === 'caliphate').length,
      tribe: CIVILIZATIONS_DATA.filter((c) => c.category === 'tribe').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CIVILIZATIONS_DATA.filter((item) => {
      if (filter !== 'all' && item.category !== filter) return false;
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.capitalAr.toLowerCase().includes(q) ||
        item.capitalEn.toLowerCase().includes(q) ||
        item.ruledRegionsAr.toLowerCase().includes(q) ||
        item.ruledRegionsEn.toLowerCase().includes(q) ||
        item.summaryAr.toLowerCase().includes(q) ||
        item.summaryEn.toLowerCase().includes(q) ||
        item.religionAr.toLowerCase().includes(q) ||
        item.warsAr.toLowerCase().includes(q) ||
        item.inventionsAr.toLowerCase().includes(q) ||
        item.rulers.some(
          (r) =>
            r.nameAr.toLowerCase().includes(q) ||
            r.nameEn.toLowerCase().includes(q) ||
            r.titleAr.toLowerCase().includes(q)
        )
      );
    });
  }, [filter, query]);

  const locateCenter = (item: CivilizationRecord) => {
    const borders = CIVILIZATION_BORDERS[item.id];
    onOpenMap({
      type: 'heritage',
      label: uiLang === 'ar' ? item.nameAr : item.nameEn,
      lat: item.lat,
      lng: item.lng,
      zoom: item.zoom,
      highlights: item.territories.map((ter) => ({
        name: uiLang === 'ar' ? ter.nameAr : ter.nameEn,
        lat: ter.lat,
        lng: ter.lng,
      })),
      borderCountryIsos: item.borderCountryIsos || borders?.borderCountryIsos,
      borderRings: item.borderRings || borders?.borderRings,
    });
  };

  const locateTerritory = (
    item: CivilizationRecord,
    nameAr: string,
    nameEn: string,
    lat: number,
    lng: number
  ) => {
    const borders = CIVILIZATION_BORDERS[item.id];
    onOpenMap({
      type: 'heritage',
      label: uiLang === 'ar' ? nameAr : nameEn,
      lat,
      lng,
      zoom: 4.8,
      highlights: item.territories.map((ter) => ({
        name: uiLang === 'ar' ? ter.nameAr : ter.nameEn,
        lat: ter.lat,
        lng: ter.lng,
      })),
      borderCountryIsos: item.borderCountryIsos || borders?.borderCountryIsos,
      borderRings: item.borderRings || borders?.borderRings,
    });
  };

  const videoChapters: VideoChapter[] = useMemo(() => {
    if (!selected) return [];
    const ar = uiLang === 'ar';
    const rulersSummary = selected.rulers
      .map((r) => `${ar ? r.nameAr : r.nameEn} (${ar ? r.reignAr : r.reignEn})`)
      .join(ar ? '، ' : ', ');
    const territoriesList = selected.territories
      .map((ter) => (ar ? ter.nameAr : ter.nameEn))
      .join(ar ? '، ' : ', ');

    return [
      {
        title: ar ? 'التعريف العام والحقبة والعاصمة' : 'Full Overview, Era & Capital',
        caption: ar
          ? `${selected.nameAr} (${selected.eraAr})، وعاصمتها: ${selected.capitalAr}. ${selected.summaryAr}`
          : `${selected.nameEn} (${selected.eraEn}), Capital: ${selected.capitalEn}. ${selected.summaryEn}`,
        durationSec: 15,
      },
      {
        title: ar ? 'الحدود والأقاليم الخاضعة للحكم' : 'Historical Borders & Ruled Territories',
        caption: ar
          ? `امتدت حدود حكمها لتشمل: ${selected.ruledRegionsAr}${
              territoriesList ? ` ومن أبرز مراكزها: ${territoriesList}.` : '.'
            }`
          : `Its historical borders encompassed: ${selected.ruledRegionsEn}${
              territoriesList ? ` Key centers included: ${territoriesList}.` : '.'
            }`,
        durationSec: 15,
      },
      {
        title: ar ? 'الديانة ودخول الإسلام' : 'Religion & Arrival of Islam',
        caption: ar
          ? `${selected.religionAr} ${selected.islamEntryAr}`
          : `${selected.religionEn} ${selected.islamEntryEn}`,
        durationSec: 15,
      },
      {
        title: ar ? 'الجيوش والفتوحات والحروب الكبرى' : 'Military Forces, Conquests & Major Wars',
        caption: ar
          ? `القوات والجيوش: ${selected.militaryForcesAr} الفتوحات والتوسعات: ${selected.conquestsAr} أبرز الحروب والمعارك: ${selected.warsAr}`
          : `Military Forces: ${selected.militaryForcesEn} Conquests: ${selected.conquestsEn} Major Wars: ${selected.warsEn}`,
        durationSec: 18,
      },
      {
        title: ar ? 'أبرز الحكام والاختراعات والإنجازات' : 'Rulers, Inventions & Achievements',
        caption: ar
          ? `من أبرز حكامها عبر العصور: ${rulersSummary}. ومن أهم اختراعاتها وإنجازاتها: ${selected.inventionsAr} — ${selected.achievementsAr}`
          : `Key rulers across eras: ${rulersSummary}. Key inventions & achievements: ${selected.inventionsEn} — ${selected.achievementsEn}`,
        durationSec: 20,
      },
      {
        title: ar ? 'النهاية ومن انتصر عليها' : 'Decline, Fall & Successors',
        caption: ar
          ? `${selected.endAndFallAr} القوى المنتصرة والوارثة: ${selected.defeatedByAr}`
          : `${selected.endAndFallEn} Successors / Defeated by: ${selected.defeatedByEn}`,
        durationSec: 15,
      },
    ];
  }, [selected, uiLang]);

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
            onClick={() => (selected ? setSelected(null) : onBack())}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full transition-colors hover:opacity-80"
            aria-label="Back"
          >
            <BackIcon className="w-5 h-5" />
          </button>
          <h1 className="text-base sm:text-lg font-semibold truncate px-1">
            {selected ? (uiLang === 'ar' ? selected.nameAr : selected.nameEn) : t.civilizations.title}
          </h1>
        </div>
        <span className="text-xs font-mono tabular-nums px-3 shrink-0" style={{ color: 'var(--ui-muted)' }}>
          {filtered.length}
        </span>
      </header>

      {!selected && (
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
              placeholder={t.civilizations.searchPlaceholder}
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
            {(
              [
                { id: 'all', label: `${t.civilizations.all} (${counts.all})` },
                { id: 'civilization', label: `${t.civilizations.civilization} (${counts.civilization})` },
                { id: 'empire', label: `${t.civilizations.empire} (${counts.empire})` },
                { id: 'caliphate', label: `${t.civilizations.caliphate} (${counts.caliphate})` },
                { id: 'tribe', label: `${t.civilizations.tribe} (${counts.tribe})` },
              ] as { id: CivFilter; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className="px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-lg border whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--ui-accent)' : 'var(--ui-surface-2)',
                    borderColor: active ? 'var(--ui-accent)' : 'var(--ui-border)',
                    color: active ? 'var(--ui-accent-contrast)' : 'var(--ui-text)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        {selected ? (
          <div className="p-4 sm:p-5 space-y-5 pb-10">
            <HeritageMediaBanner
              siteId={selected.id}
              title={uiLang === 'ar' ? selected.nameAr : selected.nameEn}
              subtitle={`${categoryLabels[selected.category]} · ${uiLang === 'ar' ? selected.eraAr : selected.eraEn}`}
              variant="hero"
              uiLang={uiLang}
            />

            <div className="space-y-1.5">
              <div className="text-xs font-medium" style={{ color: 'var(--ui-accent)' }}>
                {categoryLabels[selected.category]} · {uiLang === 'ar' ? selected.eraAr : selected.eraEn}
              </div>
              <h2 className="text-xl font-bold leading-snug">
                {uiLang === 'ar' ? selected.nameAr : selected.nameEn}
              </h2>
              <p className="text-xs" style={{ color: 'var(--ui-muted)' }}>
                {t.civilizations.capital}: {uiLang === 'ar' ? selected.capitalAr : selected.capitalEn}
              </p>
            </div>

            <p className="text-sm leading-relaxed">
              {uiLang === 'ar' ? selected.summaryAr : selected.summaryEn}
            </p>

            {/* Interactive Documentary Intro Video Player */}
            <IntroVideoPlayer
              title={uiLang === 'ar' ? selected.nameAr : selected.nameEn}
              subtitle={`${t.civilizations.era}: ${uiLang === 'ar' ? selected.eraAr : selected.eraEn}`}
              siteId={selected.id}
              chapters={videoChapters}
              uiLang={uiLang}
            />

            {/* Complete Uninterrupted Narrative Text */}
            <section
              className="rounded-2xl border p-4 space-y-2.5"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div
                className="flex items-center gap-2 text-xs font-bold"
                style={{ color: 'var(--ui-accent)' }}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{t.civilizations.continuousDoc}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                {videoChapters.map((ch) => ch.caption).join('\n\n')}
              </p>
            </section>

            {/* Inline Historical Map of Rule */}
            <CivilizationExtentMap
              civilization={selected}
              uiLang={uiLang}
              onFocusPoint={(nameAr, nameEn, lat, lng) =>
                locateTerritory(selected, nameAr, nameEn, lat, lng)
              }
              onOpenFullMap={() => locateCenter(selected)}
            />

            {/* Ruled Territories */}
            <section
              className="rounded-2xl border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ui-accent)' }}>
                <Compass className="w-4 h-4 shrink-0" />
                <span>{t.civilizations.ruledRegions}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ui-text)' }}>
                {uiLang === 'ar' ? selected.ruledRegionsAr : selected.ruledRegionsEn}
              </p>
              {selected.territories.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold" style={{ color: 'var(--ui-muted)' }}>
                    {t.civilizations.territoriesOnMap}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.territories.map((ter, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => locateTerritory(selected, ter.nameAr, ter.nameEn, ter.lat, ter.lng)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: 'var(--ui-surface-2)',
                          borderColor: 'var(--ui-border)',
                          color: 'var(--ui-accent)',
                        }}
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{uiLang === 'ar' ? ter.nameAr : ter.nameEn}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Religion & Entry of Islam */}
            <section
              className="rounded-2xl border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ui-accent)' }}>
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.religion}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.religionAr : selected.religionEn}
                </p>
              </div>
              <div className="pt-2.5 border-t space-y-1.5" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.islamEntry}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.islamEntryAr : selected.islamEntryEn}
                </p>
              </div>
            </section>

            {/* Military Forces, Conquests & Major Wars */}
            <section
              className="rounded-2xl border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ui-accent)' }}>
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.militaryForces}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.militaryForcesAr : selected.militaryForcesEn}
                </p>
              </div>
              <div className="pt-2.5 border-t space-y-1.5" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.conquests}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.conquestsAr : selected.conquestsEn}
                </p>
              </div>
              <div className="pt-2.5 border-t space-y-1.5" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                  <Swords className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.wars}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.warsAr : selected.warsEn}
                </p>
              </div>
            </section>

            {/* Inventions & Achievements */}
            <section
              className="rounded-2xl border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.inventions}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.inventionsAr : selected.inventionsEn}
                </p>
              </div>
              <div className="pt-2.5 border-t space-y-1.5" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ui-accent)' }}>
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.achievements}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.achievementsAr : selected.achievementsEn}
                </p>
              </div>
            </section>

            {/* End & Defeated By */}
            <section
              className="rounded-2xl border p-4 space-y-3"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--ui-accent)' }}>
                  <History className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.endAndFall}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.endAndFallAr : selected.endAndFallEn}
                </p>
              </div>
              <div className="pt-2.5 border-t space-y-1.5" style={{ borderColor: 'var(--ui-border)' }}>
                <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                  <Swords className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.defeatedBy}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {uiLang === 'ar' ? selected.defeatedByAr : selected.defeatedByEn}
                </p>
              </div>
            </section>

            {/* Rulers & Leaders Across Eras */}
            <section
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: 'var(--ui-surface)', borderColor: 'var(--ui-border)' }}
            >
              <div
                className="px-4 py-3 border-b flex items-center justify-between gap-2 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--ui-surface-2)',
                  borderColor: 'var(--ui-border)',
                  color: 'var(--ui-accent)',
                }}
              >
                <span className="flex items-center gap-2">
                  <Crown className="w-4 h-4 shrink-0" />
                  <span>{t.civilizations.rulers}</span>
                </span>
                <span className="font-mono tabular-nums" style={{ color: 'var(--ui-muted)' }}>
                  {selected.rulers.length}
                </span>
              </div>
              <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
                {selected.rulers.map((ruler, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 space-y-1"
                    style={{ borderColor: 'var(--ui-border)' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-bold">
                        {uiLang === 'ar' ? ruler.nameAr : ruler.nameEn}
                      </div>
                      <span
                        className="text-[11px] font-mono tabular-nums shrink-0"
                        style={{ color: 'var(--ui-accent)' }}
                      >
                        {uiLang === 'ar' ? ruler.reignAr : ruler.reignEn}
                      </span>
                    </div>
                    <div className="text-xs font-medium" style={{ color: 'var(--ui-muted)' }}>
                      {uiLang === 'ar' ? ruler.titleAr : ruler.titleEn}
                    </div>
                    <p className="text-xs leading-relaxed pt-0.5">
                      {uiLang === 'ar' ? ruler.noteAr : ruler.noteEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <button
              type="button"
              onClick={() => locateCenter(selected)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-xl text-sm font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--ui-accent)',
                color: 'var(--ui-accent-contrast)',
              }}
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{t.civilizations.showOnMap}</span>
            </button>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--ui-border)' }}>
            {filtered.map((item) => {
              const CatIcon = categoryIcons[item.category];
              return (
                <div
                  key={item.id}
                  className="px-4 py-3 flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--ui-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-start"
                  >
                    <HeritageMediaBanner
                      siteId={item.id}
                      title={uiLang === 'ar' ? item.nameAr : item.nameEn}
                      variant="thumb"
                      uiLang={uiLang}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold truncate">
                        {uiLang === 'ar' ? item.nameAr : item.nameEn}
                      </div>
                      <div
                        className="text-xs truncate mt-0.5 flex items-center gap-1.5"
                        style={{ color: 'var(--ui-muted)' }}
                      >
                        <CatIcon className="w-3 h-3 shrink-0" />
                        <span>{categoryLabels[item.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{uiLang === 'ar' ? item.eraAr : item.eraEn}</span>
                      </div>
                      <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--ui-accent)' }}>
                        {t.civilizations.capital}: {uiLang === 'ar' ? item.capitalAr : item.capitalEn}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => locateCenter(item)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border shrink-0"
                    style={{
                      backgroundColor: 'var(--ui-surface-2)',
                      borderColor: 'var(--ui-border)',
                      color: 'var(--ui-accent)',
                    }}
                    title={t.civilizations.showOnMap}
                    aria-label={t.civilizations.showOnMap}
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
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
