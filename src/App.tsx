/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef, ReactNode, lazy, Suspense } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Hammer, Sword, Gem, Pickaxe, Wand2, Zap, Tv, Wheat, 
  MessageSquare, ExternalLink, Info, Table as TableIcon, 
  TrendingUp, AlertTriangle, Book, BookOpen, Sparkles, Briefcase, 
  ChevronRight, ChevronUp, ChevronDown, Menu, X, Map, MonitorPlay, Fish, FlaskConical, Utensils, Sprout, Scissors, Users,
  History, Plus, Minus, Check, RefreshCw, Clock, Calendar, Download, Shield, Circle, Heart, Target, Axe, Coins, Eye,
  Search, Skull, Settings, Filter, Layers
} from 'lucide-react';
import { calculateTrainingTime, Vocation, SkillType, TRAINING_WEAPONS_DATA, TrainingWeapon, calculateBlessCosts } from './lib/formulas';
import { Language, translations } from './lib/translations';
import { PROJECT_PATCH_NOTES, SERVER_PATCH_NOTES } from './data/patchNotes';
import { LIBRARY_DATA, LibraryEntry } from './data/library';
import { HELMETS_DATA, EquipmentItem } from './data/items';
import { ItemImage } from './components/ItemImage';
import { ALL_BUILD_ITEMS, ALL_ITEM_IMAGES } from './data/buildItems';
import { LOCAL_ITEM_IMAGES } from './data/localItemImages';
import { ALCHEMY_RUNES } from './data/alchemy';
import { FARMING_TREES } from './data/farming';
import SkillCalculator from "./components/SkillCalculator";
import { AlchemyCalculator } from './components/AlchemyCalculator';
import { FarmingCalculator } from './components/FarmingCalculator';
import { CraftingCalculator } from './components/CraftingCalculator';
import { MiningCalculator } from './components/MiningCalculator';
import { RuneMakingCalculator } from './components/RuneMakingCalculator';
import { ArcaneGuardianCalculator } from './components/ArcaneGuardianCalculator';
import { FishingCalculator } from './components/FishingCalculator';
import { MapModal } from './components/MapModal';
const MapViewer = lazy(() => import('./components/MapViewer'));
import { LootOptimizer } from './components/LootOptimizer';
import { LetterReaderModal } from './components/LetterReaderModal';
import { NewHomeModal } from './components/NewHomeModal';
import { MapProvider } from './context/MapContext';
import { CommandPalette } from './components/CommandPalette';
import { supabase } from './lib/supabase';

import { ErrorBoundary } from './components/ErrorBoundary';
import { BuildMakerView } from './components/BuildMakerView';
import BestiaryEditor from './components/BestiaryEditor';
import CyclopediaView from './components/CyclopediaView';
import { CustomSystemsView } from './components/CustomSystemsView';
import { ItemsWikiView } from './components/ItemsWikiView';
import { ProfessionsGuideView } from './components/ProfessionsGuideView';
import {
  CRAFT_ITEMS,
  BREAKING_DATA,
  ATTRIBUTE_CHANCES,
  ATTRIBUTE_DATA,
  VOC_SPELLS,
  MANA_REGEN_TIME_PER_MP,
  BLESS_LOCATIONS,
  AttributeItem
} from './data/wikiData';

export {
  CRAFT_ITEMS,
  BREAKING_DATA,
  ATTRIBUTE_CHANCES,
  ATTRIBUTE_DATA,
  VOC_SPELLS,
  MANA_REGEN_TIME_PER_MP,
  BLESS_LOCATIONS
};
export type { AttributeItem };

type Tab = 'home' | 'calculadoras' | 'profissoes' | 'mapa' | 'eventos' | 'wiki' | 'buildmaker' | 'loot' | 'feedback' | 'hunts' | 'bestiary-editor';


import { BlessCalculator } from './components/BlessCalculator';
import { DrumMenu } from './components/DrumMenu';


const getItemEffects = (item: any) => {
  const effects: string[] = [];
  if (item.bonuses) {
    Object.entries(item.bonuses).forEach(([key, val]: [string, any]) => {
      if (key === 'magic') effects.push(`Magic Level +${val}`);
      else if (key === 'speed') effects.push(`Speed +${val}`);
      else if (key === 'melee') effects.push(`Melee +${val}`);
      else if (key === 'sword') effects.push(`Sword +${val}`);
      else if (key === 'axe') effects.push(`Axe +${val}`);
      else if (key === 'club') effects.push(`Club +${val}`);
      else if (key === 'distance') effects.push(`Distance +${val}`);
      else if (key === 'shielding') effects.push(`Shielding +${val}`);
      else if (key === 'regen') effects.push(`Regen +${val}/s`);
      else if (key === 'health-regen') {
        const s = val > 0 ? (1 / val) : 0;
        effects.push(`HP Reg. +1/${s.toFixed(1).replace('.0', '')}s`);
      }
      else if (key === 'mana-regen') {
        const s = val > 0 ? (1 / val) : 0;
        effects.push(`MP Reg. +1/${s.toFixed(1).replace('.0', '')}s`);
      }
      else if (key === 'invisibility') effects.push('Invisible');
      else if (key === 'magic-shield') effects.push('Mana Shield');
      else if (key === 'healing') effects.push(`Healing +${val}%`);
      else if (key === 'life-leech-chance') effects.push(`Life Leech ${val}%`);
      else if (key === 'life-leech-amount') effects.push(`Leech Amt +${val}%`);
      else if (key === 'mana-leech-chance') effects.push(`Mana Leech ${val}%`);
      else if (key === 'mana-leech-amount') effects.push(`Leech Amt +${val}%`);
      else if (key === 'crit-hit-chance') effects.push(`Critical Hit ${val}%`);
      else if (key === 'crit-hit') effects.push(`Crit Dmg +${val}%`);
      else if (key === 'crit-spell-chance') effects.push(`Spell Critical ${val}%`);
      else if (key === 'crit-spell-amount') effects.push(`Spell Crit Dmg +${val}%`);
      else if (key === 'attack') effects.push(`Attack +${val}`);
      else if (key === 'dmg-fire') effects.push(`Fire Dmg +${val}%`);
      else if (key === 'dmg-ice') effects.push(`Ice Dmg +${val}%`);
      else if (key === 'dmg-poison') effects.push(`Poison Dmg +${val}%`);
      else if (key === 'momentum') effects.push(`Momentum +${val}%`);
      else if (key === 'attack-interval') {
        effects.push(`Attack Interval ${val}%`);
      }
      else if (key === 'dodge') effects.push(`Dodge +${val}%`);
      else if (key === 'destruction') effects.push(`Destruction +${val}%`);
    });
  }
  if (item.protections) {
    Object.entries(item.protections).forEach(([key, val]: [string, any]) => {
      const pct = Math.round(val * 100);
      effects.push(`Protect ${key.charAt(0).toUpperCase() + key.slice(1)} +${pct}%`);
    });
  }
  return effects;
};

export default function App() {
  const getInitialTab = (): Tab => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.startsWith('/buildmaker')) return 'buildmaker';
    if (path.startsWith('/calculadoras')) return 'calculadoras';
    if (path.startsWith('/profissoes')) return 'profissoes';
    if (path.startsWith('/mapa')) return 'mapa';
    if (path.startsWith('/eventos')) return 'eventos';

    if (path.startsWith('/wiki')) return 'wiki';
    if (path.startsWith('/loot')) return 'loot';
    if (path.startsWith('/feedback')) return 'feedback';
    return 'home';
  };

  const VALID_ITEM_CATEGORIES = [
    'swords', 'axes', 'clubs', 'distance', 'quivers', 'ammunition',
    'helmets', 'armors', 'legs', 'boots', 'shields',
    'amulets', 'rings', 'relics', 'training',
    'runes', 'tools', 'foods', 'containers', 'valuables'
  ];

  const getInitialCalcSubTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/runas')) return 'runemaking';
    if (path.includes('/bless')) return 'bless';
    if (path.includes('/arcane-guardian')) return 'arcane-guardian';
    if (path.includes('/fishing')) return 'fishing';
    if (path.includes('/atributos')) return 'atributos';
    if (path.includes('/profissoes')) return 'professions';
    return 'skills';
  };

  const getInitialProfSubTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/alquimia')) return 'alchemy';
    if (path.includes('/fazenda')) return 'farming';
    if (path.includes('/mineracao')) return 'mining';
    return 'crafting';
  };

  const getInitialWikiSubTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/projeto')) return 'project';
    return 'server';
  };

  const getInitialWikiMainTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/updates')) return 'updates';
    if (path.includes('/biblioteca')) return 'library';
    if (path.includes('/itens')) return 'items';
    if (path.includes('/cyclopedia')) return 'cyclopedia';
    if (path.includes('/profissoes')) return 'profissoes';
    return 'home';
  };

  const getInitialProfGuideSubTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/profissoes/')) {
      const parts = path.split('/');
      const last = parts[parts.length - 1];
      if (['fishing', 'crafting', 'alchemy', 'skinning', 'mining', 'cooking', 'farming', 'carpentry', 'woodcutting'].includes(last)) {
         return last;
      }
    }
    return null;
  };

  const getInitialItemsSubTab = () => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/';
    if (path.includes('/itens/')) {
      const parts = path.split('/');
      const last = parts[parts.length - 1];
      if (VALID_ITEM_CATEGORIES.includes(last)) {
         return last as any;
      }
    }
    return 'swords';
  };

  const [activeTab, setActiveTab] = useState<Tab>(getInitialTab);
  const [calcSubTab, setCalcSubTab] = useState<'skills' | 'bless' | 'arcane-guardian' | 'atributos' | 'professions' | 'runemaking' | 'fishing'>(getInitialCalcSubTab);
  const [profSubTab, setProfSubTab] = useState<'crafting' | 'alchemy' | 'farming' | 'mining'>(getInitialProfSubTab);
  const [profGuideSubTab, setProfGuideSubTab] = useState<string | null>(getInitialProfGuideSubTab);
  const [wikiSubTab, setWikiSubTab] = useState<'server' | 'project'>(getInitialWikiSubTab);
  const [wikiMainTab, setWikiMainTab] = useState<'home' | 'updates' | 'library' | 'items' | 'profissoes' | 'cyclopedia' | 'custom_systems'>(getInitialWikiMainTab);
  const [itemsSubTab, setItemsSubTab] = useState<string>(getInitialItemsSubTab);
  const [isLetterModalOpen, setIsLetterModalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  // Global Ctrl + K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePaletteNavigate = (tabId: string, subTab?: string) => {
    setIsPaletteOpen(false);
    if (tabId === 'profissoes') {
      setActiveTab('profissoes');
      if (subTab) setProfGuideSubTab(subTab);
      navigate(`/profissoes/${subTab || ''}`);
    } else if (tabId === 'calculadoras') {
      setActiveTab('calculadoras');
      if (subTab) {
        if (['crafting', 'alchemy', 'farming', 'mining'].includes(subTab)) {
          setCalcSubTab('professions');
          setProfSubTab(subTab as any);
          navigate(`/calculadoras/profissoes/${subTab}`);
        } else {
          setCalcSubTab(subTab as any);
          navigate(`/calculadoras/${subTab}`);
        }
      } else {
        navigate('/calculadoras');
      }
    } else if (tabId === 'wiki') {
      setActiveTab('wiki');
      if (subTab === 'custom_systems' || subTab === 'sistemas-custom') {
        setWikiMainTab('custom_systems');
        navigate('/wiki/sistemas');
      } else if (subTab) {
        setWikiMainTab(subTab as any);
        navigate(`/wiki/${subTab}`);
      } else {
        navigate('/wiki');
      }
    } else if (tabId === 'mapa') {
      setActiveTab('mapa');
      navigate('/mapa');
    } else if (tabId === 'buildmaker') {
      setActiveTab('buildmaker');
      navigate('/buildmaker');
    } else if (tabId === 'loot') {
      setActiveTab('loot');
      navigate('/loot');
    } else if (tabId === 'home') {
      setActiveTab('home');
      navigate('/');
    }
  };
  
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Sync URL to State (initial load & browser nav)
  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/carta-online') || path.startsWith('/fila-online')) {
      setIsLetterModalOpen(true);
    }
    
    if (path === '/' || path === '') {
      setActiveTab('home');
    } else if (path.startsWith('/buildmaker')) {
      setActiveTab('buildmaker');
    } else if (path.startsWith('/calculadoras')) {
      setActiveTab('calculadoras');
      if (path.includes('/runas')) setCalcSubTab('runemaking');
      else if (path.includes('/skills')) setCalcSubTab('skills');
      else if (path.includes('/bless')) setCalcSubTab('bless');
      else if (path.includes('/arcane-guardian')) setCalcSubTab('arcane-guardian');
      else if (path.includes('/fishing')) setCalcSubTab('fishing');
      else if (path.includes('/atributos')) setCalcSubTab('atributos');
      else if (path.includes('/profissoes')) {
        setCalcSubTab('professions');
        if (path.includes('/crafting')) setProfSubTab('crafting');
        else if (path.includes('/alquimia')) setProfSubTab('alchemy');
        else if (path.includes('/fazenda')) setProfSubTab('farming');
        else if (path.includes('/mineracao')) setProfSubTab('mining');
      }
    } else if (path.startsWith('/profissoes')) {
      setActiveTab('profissoes');
      const parts = path.split('/');
      const last = parts[parts.length - 1];
      if (['fishing', 'crafting', 'alchemy', 'skinning', 'mining', 'cooking', 'farming', 'carpentry', 'woodcutting'].includes(last)) {
         setProfGuideSubTab(last);
      } else {
         setProfGuideSubTab(null);
      }
    } else if (path.startsWith('/mapa')) {
      setActiveTab('mapa');
    } else if (path.startsWith('/eventos')) {
      setActiveTab('eventos');
    } else if (path.startsWith('/hunts')) {
      setActiveTab('hunts');

    } else if (path.startsWith('/wiki')) {
      setActiveTab('wiki');
      if (path.includes('/projeto')) setWikiSubTab('project');
      else setWikiSubTab('server');
      
      if (path.includes('/updates')) setWikiMainTab('updates');
      else if (path.includes('/biblioteca')) setWikiMainTab('library');
      else if (path.includes('/itens')) {
        setWikiMainTab('items');
        const parts = path.split('/');
        const last = parts[parts.length - 1];
        if (VALID_ITEM_CATEGORIES.includes(last)) {
           setItemsSubTab(last);
        }
      }
      else if (path.includes('/sistemas')) setWikiMainTab('custom_systems');
      else setWikiMainTab('home');
    } else if (path.startsWith('/loot')) {
      setActiveTab('loot');
    } else if (path.startsWith('/feedback')) {
      setActiveTab('feedback');
    }
  }, [location.pathname]);

  // 2. Sync State to URL
  useEffect(() => {
    let newPath = '/';
    if (activeTab === 'home') newPath = '/';
    else if (activeTab === 'hunts') newPath = '/hunts';
    else if (activeTab === 'buildmaker') newPath = '/buildmaker';
    else if (activeTab === 'calculadoras') {
      if (calcSubTab === 'runemaking') newPath = '/calculadoras/runas';
      else if (calcSubTab === 'skills') newPath = '/calculadoras/skills';
      else if (calcSubTab === 'bless') newPath = '/calculadoras/bless';
      else if (calcSubTab === 'arcane-guardian') newPath = '/calculadoras/arcane-guardian';
      else if (calcSubTab === 'fishing') newPath = '/calculadoras/fishing';
      else if (calcSubTab === 'atributos') newPath = '/calculadoras/atributos';
      else if (calcSubTab === 'professions') {
         if (profSubTab === 'crafting') newPath = '/calculadoras/profissoes/crafting';
         else if (profSubTab === 'alchemy') newPath = '/calculadoras/profissoes/alquimia';
         else if (profSubTab === 'farming') newPath = '/calculadoras/profissoes/fazenda';
         else if (profSubTab === 'mining') newPath = '/calculadoras/profissoes/mineracao';
         else newPath = '/calculadoras/profissoes/crafting';
      } else {
        newPath = '/calculadoras/skills';
      }
    } else if (activeTab === 'profissoes') {
      newPath = profGuideSubTab ? `/profissoes/${profGuideSubTab}` : '/profissoes';
    } else if (activeTab === 'mapa') newPath = '/mapa';
    else if (activeTab === 'eventos') newPath = '/eventos';

    else if (activeTab === 'wiki') {
      let wikiPath = '/wiki';
      if (wikiSubTab === 'project') wikiPath += '/projeto';
      else wikiPath += '/server';
      
      if (wikiMainTab === 'updates') wikiPath += '/updates';
      else if (wikiMainTab === 'library') wikiPath += '/biblioteca';
      else if (wikiMainTab === 'items') {
        wikiPath += '/itens';
        if (itemsSubTab) wikiPath += `/${itemsSubTab}`;
      }
      else if (wikiMainTab === 'cyclopedia') wikiPath += '/cyclopedia';
      else if (wikiMainTab === 'custom_systems') wikiPath += '/sistemas';
      
      newPath = wikiPath;
    } else if (activeTab === 'loot') newPath = '/loot';
    else if (activeTab === 'feedback') newPath = '/feedback';

    if (location.pathname !== newPath) {
      navigate(newPath);
    }
  }, [activeTab, calcSubTab, profSubTab, profGuideSubTab, wikiSubTab, wikiMainTab, itemsSubTab]);

  const [distanceFilter, setDistanceFilter] = useState<'all' | 'bow' | 'crossbow' | 'throwing'>('all');
  const [selectedBookId, setSelectedBookId] = useState<string>(LIBRARY_DATA[0]?.id || '');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [selectedPatchVersion, setSelectedPatchVersion] = useState(SERVER_PATCH_NOTES[0].version);
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('miracle_language');
      if (saved === 'en' || saved === 'pt') return saved;
      if (typeof navigator !== 'undefined' && navigator.language && navigator.language.startsWith('en')) {
        return 'en';
      }
    } catch (e) {
      // ignore
    }
    return 'pt';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('miracle_language', lang);
    } catch (e) {
      // ignore
    }
  };
  const [skill, setSkill] = useState<number>(10);
  const [homeProfMenuOpen, setHomeProfMenuOpen] = useState(false);
  const [homeSkillsMenuOpen, setHomeSkillsMenuOpen] = useState(false);
  const [homeBlessMenuOpen, setHomeBlessMenuOpen] = useState(false);
  const [homeAttrMenuOpen, setHomeAttrMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ id: string; label: string; type: string; action: () => void }[]>([]);

  // Deep-link States for Global Search Navigation & Highlighting
  const [searchCraftCategory, setSearchCraftCategory] = useState<string | undefined>(undefined);
  const [searchCraftItemName, setSearchCraftItemName] = useState<string | undefined>(undefined);
  const [searchFarmingTree, setSearchFarmingTree] = useState<string | undefined>(undefined);
  const [searchAlchemyRune, setSearchAlchemyRune] = useState<string | undefined>(undefined);

  // Sidebar accordion groups state
  const [sidebarOpenGroups, setSidebarOpenGroups] = useState({
    inicio: false,
    guias: false,
    calculadores: false,
    profissoes: false,
    equipamentos: false,
    cyclopedia: false,
    biblioteca: false,
    utilitarios: false,
    comunidade: false
  });

  // Secret Admin Tracking State
  const [showAdmin, setShowAdmin] = useState(false);
  const [visitCount, setVisitCount] = useState<number | null>(null);

  useEffect(() => {
    // Registra a visita ao abrir o app
    const trackVisit = async () => {
      try {
        await supabase.from('site_visits').insert([{ 
          path: window.location.pathname,
          user_agent: navigator.userAgent
        }]);
      } catch (e) {
        console.error("Falha ao registrar visita");
      }
    };
    trackVisit();
  }, []);

  useEffect(() => {
    // Atalho secreto: Ctrl + Shift + V
    const handleKeyDown = async (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'v') {
        setShowAdmin(prev => {
          if (!prev) {
            // Ao abrir, atualiza a contagem
            supabase
              .from('site_visits')
              .select('*', { count: 'exact', head: true })
              .then(({ count }) => setVisitCount(count));
          }
          return !prev;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleGroup = (group: keyof typeof sidebarOpenGroups) => {
    setSidebarOpenGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  const t = (key: keyof typeof translations['pt']) => translations[language][key] || key;

  const armorsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'armor' || item.subCategory === 'Armors');
    return [...list].sort((a, b) => {
      const armA = a.armor ?? 0;
      const armB = b.armor ?? 0;
      if (armA !== armB) return armA - armB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const legsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'legs' || item.subCategory === 'Legs');
    return [...list].sort((a, b) => {
      const armA = a.armor ?? 0;
      const armB = b.armor ?? 0;
      if (armA !== armB) return armA - armB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const bootsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'feet' || item.subCategory === 'Boots');
    return [...list].sort((a, b) => {
      const armA = a.armor ?? 0;
      const armB = b.armor ?? 0;
      if (armA !== armB) return armA - armB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const shieldsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Shields');
    return [...list].sort((a, b) => {
      const defA = a.defense ?? 0;
      const defB = b.defense ?? 0;
      if (defA !== defB) return defA - defB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const swordsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Swords');
    return [...list].sort((a, b) => {
      const atkA = a.attack ?? 0;
      const atkB = b.attack ?? 0;
      if (atkA !== atkB) return atkA - atkB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const clubsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Clubs');
    return [...list].sort((a, b) => {
      const atkA = a.attack ?? 0;
      const atkB = b.attack ?? 0;
      if (atkA !== atkB) return atkA - atkB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const axesList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Axes');
    return [...list].sort((a, b) => {
      const atkA = a.attack ?? 0;
      const atkB = b.attack ?? 0;
      if (atkA !== atkB) return atkA - atkB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const distanceList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Distance');
    return [...list].sort((a, b) => {
      const atkA = a.attack ?? 0;
      const atkB = b.attack ?? 0;
      if (atkA !== atkB) return atkA - atkB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const ammoList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.subCategory === 'Ammo' || item.category === 'ammo');
    return [...list].sort((a, b) => {
      const atkA = a.attack ?? 0;
      const atkB = b.attack ?? 0;
      if (atkA !== atkB) return atkA - atkB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const ringsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'ring');
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const amuletsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'necklace');
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const relicsList = useMemo(() => {
    const list = ALL_BUILD_ITEMS.filter(item => item.category === 'relic');
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  // Global Search Logic - Redesigned to act as a complete Multi-Resource Wiki Index
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const normalize = (str: string) => str ? str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase() : "";
    const q = normalize(query);

    const results: { id: string; label: string; type: string; action: () => void }[] = [];

    // Helper to get matching wiki tab and attribute categories
    const getSubTabAndAttrCat = (item: any): { subTab: any; attrCat?: string } => {
      const cat = item.category?.toLowerCase() || '';
      const subCat = item.subCategory?.toLowerCase() || '';
      
      if (cat === 'head' || cat === 'helmet') return { subTab: 'helmets', attrCat: 'Helmets' };
      if (cat === 'armor') return { subTab: 'armors', attrCat: 'Armors' };
      if (cat === 'legs') return { subTab: 'legs', attrCat: 'Legs' };
      if (cat === 'feet' || cat === 'boots' || cat === 'boot') return { subTab: 'boots', attrCat: 'Boots' };
      if (cat === 'shield') return { subTab: 'shields', attrCat: 'Shields' };
      if (cat === 'sword') return { subTab: 'swords', attrCat: 'Swords' };
      if (cat === 'club') return { subTab: 'clubs', attrCat: 'Clubs' };
      if (cat === 'axe') return { subTab: 'axes', attrCat: 'Axes' };
      if (cat === 'distance') return { subTab: 'distance', attrCat: 'Distance' };
      if (cat === 'ammo' || cat === 'ammunition' || subCat === 'ammo') return { subTab: 'ammo', attrCat: 'Ammo' };
      if (cat === 'ring') return { subTab: 'rings' };
      if (cat === 'necklace') return { subTab: 'amulets' };
      if (cat === 'relic') return { subTab: 'reliquias' };
      return { subTab: 'helmets' };
    };

    // Keep track of added items to prevent exact duplicates in list
    const addedIds = new Set<string>();

    const addResult = (id: string, label: string, type: string, action: () => void) => {
      if (addedIds.has(id)) return;
      addedIds.add(id);
      results.push({ id, label, type, action });
    };

    // 1. Search in Equipment & Items (HELMETS_DATA & ALL_BUILD_ITEMS)
    const allEquipItems = [...HELMETS_DATA, ...ALL_BUILD_ITEMS];
    allEquipItems.forEach(item => {
      if (normalize(item.name).includes(q)) {
        const { subTab, attrCat } = getSubTabAndAttrCat(item);
        
        // Match 1a: Wiki detailed database card
        addResult(
          `equip-wiki-${item.name}`,
          `Wiki: ${item.name}`,
          `Equipamento (${subTab.toUpperCase()})`,
          () => {
            setActiveTab('wiki');
            setWikiMainTab('items');
            setItemsSubTab(subTab);
            setSearchQuery('');
            setSearchResults([]);
          }
        );

        // Match 1b: Attribute Calculator link
        if (attrCat) {
          addResult(
            `equip-attr-${item.name}`,
            `${item.name} (Calculadora de Atributos)`,
            'Calculadora de Atributos',
            () => {
              setActiveTab('calculadoras');
              setCalcSubTab('atributos');
              setAttrCategory(attrCat);
              setAttrItemName(item.name);
              setSearchQuery('');
              setSearchResults([]);
            }
          );
        }

        // Match 1c: Build Maker link ("seja build maker")
        addResult(
          `equip-bm-${item.name}`,
          `Build Maker: Equipar ${item.name}`,
          'Build Maker (Simulador)',
          () => {
            setActiveTab('buildmaker');
            setSearchQuery('');
            setSearchResults([]);
          }
        );
      }
    });

    // 2. Search in Crafting Formulas & Blueprints (CRAFT_ITEMS & materials used)
    CRAFT_ITEMS.forEach(cat => {
      cat.items.forEach(item => {
        // Match 2a: Recipe Name matching
        if (normalize(item.name).includes(q)) {
          addResult(
            `craft-recipe-${item.name}`,
            `Forjar: ${item.name}`,
            `Calculadora de Crafting (${cat.category === 'giantGemsRelics' ? 'Gemas & Relíquias' : cat.category === 'toolsPicks' ? 'Ferramentas' : cat.category === 'mysticRunes' ? 'Runas Místicas' : 'Geral'})`,
            () => {
              setActiveTab('calculadoras');
              setCalcSubTab('professions');
              setProfSubTab('crafting');
              setSearchCraftCategory(cat.category);
              setSearchCraftItemName(item.name);
              setSearchQuery('');
              setSearchResults([]);
            }
          );
        }

        // Match 2b: Material Ingredient matching (What items use Onyx, Draconian Steel, etc.)
        if (item.materials) {
          const matchingMat = item.materials.find((mat: any) => normalize(mat.name).includes(q));
          if (matchingMat) {
            addResult(
              `craft-material-${item.name}-${matchingMat.name}`,
              `Forjar ${item.name} (Utiliza ${matchingMat.name})`,
              `Ingrediente de Crafting`,
              () => {
                setActiveTab('calculadoras');
                setCalcSubTab('professions');
                setProfSubTab('crafting');
                setSearchCraftCategory(cat.category);
                setSearchCraftItemName(item.name);
                setSearchQuery('');
                setSearchResults([]);
              }
            );
          }
        }
      });
    });

    // 3. Search in Alchemy Runes & Crystals (ALCHEMY_RUNES)
    ALCHEMY_RUNES.forEach(rune => {
      if (normalize(rune.name).includes(q)) {
        addResult(
          `alchemy-rune-${rune.name}`,
          `Alquimia: Runa ${rune.name}`,
          'Profissão: Alquimia',
          () => {
            setActiveTab('calculadoras');
            setCalcSubTab('professions');
            setProfSubTab('alchemy');
            setSearchAlchemyRune(rune.name);
            setSearchQuery('');
            setSearchResults([]);
          }
        );
      }
    });

    FARMING_TREES.forEach(tree => {
      if (normalize(tree.name).includes(q) || normalize(tree.fruit).includes(q)) {
        addResult(
          `farming-tree-${tree.name}`,
          `Farming: ${tree.name} (${tree.fruit})`,
          'Profissão: Farming',
          () => {
            setActiveTab('calculadoras');
            setCalcSubTab('professions');
            setProfSubTab('farming');
            setSearchFarmingTree(tree.name);
            setSearchQuery('');
            setSearchResults([]);
          }
        );
      }
    });

    // 4. Search in Lore Books & Library (LIBRARY_DATA)
    LIBRARY_DATA.forEach(book => {
      const titleMatch = normalize(book.title[language] || '').includes(q);
      const contentStr = book.content[language] || '';
      const contentMatch = normalize(contentStr).includes(q);
      if (titleMatch || contentMatch) {
         addResult(
           `book-${book.id}`,
           `Livro: ${book.title[language]}`,
           `Lore: Biblioteca (${book.region[language]})`,
           () => {
             setActiveTab('wiki');
             setWikiMainTab('library');
             setSelectedRegion(book.region[language]);
             setSelectedBookId(book.id);
             setSearchQuery('');
             setSearchResults([]);
           }
         );
      }
    });

    // 5. Intelligent Profession Keyword matching (suggests calculators and video tutorials directly)
    const profKeywords = [
      {
        keys: ['pick', 'mining', 'mineracao', 'picareta', 'ore', 'miner', 'minerar'],
        labelCalc: 'Calculadora de Mineração (Antiazar & Ganhos)',
        labelVid: 'Vídeo Tutorial: Guia de Mineração',
        sub: 'mining',
        hasCalc: true
      },
      {
        keys: ['pick', 'crafting', 'forja', 'craft', 'ferreiro', 'forjar', 'recipe', 'receita', 'onyx'],
        labelCalc: 'Calculadora de Crafting (Fórmulas & Custos)',
        labelVid: 'Vídeo Tutorial: Guia de Crafting / Forja',
        sub: 'crafting',
        hasCalc: true
      },
      {
        keys: ['alchemy', 'alquimia', 'potion', 'pocao', 'runa', 'runas', 'duplicacao', 'onyx'],
        labelCalc: 'Calculadora de Alquimia (Duplicação de Runas)',
        labelVid: 'Vídeo Tutorial: Guia de Alquimia',
        sub: 'alchemy',
        hasCalc: true
      },
      {
        keys: ['farming', 'seed', 'fazenda', 'plantio', 'agricultura', 'cultivo', 'colheita', 'arvore'],
        labelCalc: 'Calculadora de Farming (Cultivo de Árvores)',
        labelVid: 'Vídeo Tutorial: Guia de Farming / Fazenda',
        sub: 'farming',
        hasCalc: true
      },
      {
        keys: ['fishing', 'fish', 'pesca', 'pescador', 'pescaria', 'vara', 'peixe'],
        labelVid: 'Guia de Pesca',
        sub: 'fishing',
        hasCalc: false
      },
      {
        keys: ['cooking', 'food', 'comida', 'culinaria', 'cozinha', 'cozinheiro', 'receita', 'forno'],
        labelVid: 'Guia de Culinária',
        sub: 'cooking',
        hasCalc: false
      }
    ];

    profKeywords.forEach(kw => {
      const isMatch = kw.keys.some(k => normalize(k).includes(q) || q.includes(normalize(k)));
      if (isMatch) {
        // Direct Calculator Shortcut
        if (kw.hasCalc && kw.labelCalc) {
          addResult(
            `prof-calc-${kw.sub}`,
            kw.labelCalc,
            'Calculadora de Profissão',
            () => {
              setActiveTab('calculadoras');
              setCalcSubTab('professions');
              setProfSubTab(kw.sub as any);
              setSearchQuery('');
              setSearchResults([]);
            }
          );
        }

        // Video Guide Shortcut ("seja vídeo de profissão")
        addResult(
          `prof-vid-${kw.sub}`,
          kw.labelVid || 'Guia de Profissão',
          'Guia de Profissão',
          () => {
            setProfGuideSubTab(kw.sub);
            setActiveTab('profissoes');
            setSearchQuery('');
            setSearchResults([]);
          }
        );
      }
    });

    // 6. Other General Tools / Guides
    const generalKeywords = [
      { keys: ['bless', 'morte', 'death', 'bencao'], tab: 'calculadoras', sub: 'bless', label: 'Calculadora de Bless & Penalidade de Morte', type: 'Utilitário' },
      { keys: ['arcane', 'guardian', 'duracao', 'duration', 'atributos', 'bless', 'tempo', 'battle'], tab: 'calculadoras', sub: 'arcane-guardian', label: 'Calculadora: Duração Arcane Guardian', type: 'Utilitário' },
      { keys: ['skill', 'treino', 'training', 'vocation', 'druid', 'sorcerer', 'knight', 'paladin'], tab: 'calculadoras', sub: 'skills', label: 'Calculadora de Skills & Tempo de Treino', type: 'Utilitário' },
      { keys: ['build', 'maker', 'set', 'equipar', 'atributos', 'simulador'], tab: 'buildmaker', sub: '', label: 'Build Maker (Criador & Simulador de Sets)', type: 'Build Maker' },
      { keys: ['map', 'mapa', 'interativo', 'quest', 'comarca'], tab: 'mapa', sub: '', label: 'Mapa Interativo de Comarca / Quests', type: 'Ferramenta' },
      { keys: ['patch', 'notes', 'notas', 'update', 'atualizacao', 'versao', 'mudancas'], tab: 'wiki', sub: 'updates', label: 'Histórico de Patch Notes & Atualizações', type: 'Wiki' },
      { keys: ['cyclopedia', 'monstros', 'criaturas', 'monsters', 'bestiary', 'bestiario', 'loots'], tab: 'wiki', sub: 'cyclopedia', label: 'Cyclopedia (Bestiário & Loots)', type: 'Wiki' },
      { keys: ['sistemas custom', 'custom systems', 'sistemas', 'custom', 'guia', 'tutorial'], tab: 'wiki', sub: 'custom_systems', label: 'Sistemas Customizados / Guias', type: 'Wiki' },
      { keys: ['itens', 'equipamentos', 'armas', 'armaduras', 'items', 'equipment'], tab: 'wiki', sub: 'items', label: 'Banco de Dados de Itens', type: 'Wiki' },
      { keys: ['biblioteca', 'library', 'livros', 'lore', 'historia', 'books'], tab: 'wiki', sub: 'library', label: 'Biblioteca & Lore', type: 'Wiki' },
      { keys: ['profissoes', 'professions', 'guias', 'tutorial', 'guia', 'video'], tab: 'profissoes', sub: '', label: 'Guias & Tutoriais de Profissões', type: 'Guia' },
      { keys: ['loot', 'split', 'party', 'hunt', 'divisao', 'dividir'], tab: 'loot', sub: '', label: 'Loot Splitter (Divisor de Party)', type: 'Ferramenta' },
      { keys: ['hunts', 'locais de caca', 'hunting', 'respawns', 'xp', 'level'], tab: 'hunts', sub: '', label: 'Hunts Recomendadas & Respawns', type: 'Guia' },
      { keys: ['eventos', 'events', 'calendario', 'bosses', 'invasoes'], tab: 'eventos', sub: '', label: 'Calendário de Eventos & Bosses', type: 'Info' },
      // Custom systems detailed
      { keys: ['relic box', 'relic', 'box', 'caixa'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Relic Box', type: 'Sistema Custom' },
      { keys: ['reliquias', 'reliquia', 'reliquias'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Relíquias', type: 'Sistema Custom' },
      { keys: ['atributos', 'attributes', 'status'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Atributos', type: 'Sistema Custom' },
      { keys: ['armas de treino', 'training weapons', 'treino'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Armas de Treino', type: 'Sistema Custom' },
      { keys: ['bed making', 'bed', 'making', 'runes'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Bed Making Runes', type: 'Sistema Custom' },
      { keys: ['houses', 'lands', 'casas', 'terrenos'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Houses & Lands', type: 'Sistema Custom' },
      { keys: ['spawn', 'demonic essences', 'demonic', 'essences'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Spawn & Demonic Essences', type: 'Sistema Custom' },
      { keys: ['shop idle', 'shop', 'idle', 'afk'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Shop Idle', type: 'Sistema Custom' },
      { keys: ['cam system', 'cam', 'camera', 'replay'], tab: 'wiki', sub: 'custom_systems', label: 'Sistema: Cam System', type: 'Sistema Custom' },
    ];

    generalKeywords.forEach(kw => {
      const isMatch = kw.keys.some(k => normalize(k).includes(q) || q.includes(normalize(k)));
      if (isMatch) {
        addResult(
          `gen-kw-${kw.label}`,
          kw.label,
          kw.type,
          () => {
            setActiveTab(kw.tab as Tab);
            if (kw.tab === 'calculadoras' && kw.sub) setCalcSubTab(kw.sub as any);
            if (kw.tab === 'wiki' && kw.sub) {
              setWikiMainTab(kw.sub as any);
            }
            setSearchQuery('');
            setSearchResults([]);
          }
        );
      }
    });

    setSearchResults(results.slice(0, 15));
  };

  // Estados para Calculadora de Skills
  const [vocation, setVocation] = useState<Vocation>('Knight');
  const [skillType, setSkillType] = useState<SkillType>('Melee');
  const [currentSkill, setCurrentSkill] = useState<number>(10);
  const [targetSkill, setTargetSkill] = useState<number>(80);
  const [skillPercentage, setSkillPercentage] = useState<number>(100);
  const [selectedItemName, setSelectedItemName] = useState<string>(CRAFT_ITEMS[0].items[0].name);
  const [chance, setChance] = useState<number>(10);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [rashidCity, setRashidCity] = useState('');

  useEffect(() => {
    const updateRashid = () => {
      const now = new Date();
      // Brasília is UTC-3
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const brTime = new Date(utc + (3600000 * -3));
      
      const day = brTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hours = brTime.getHours();
      const minutes = brTime.getMinutes();
      
      // Server save is at 05:08 AM
      const isAfterServerSave = (hours > 5) || (hours === 5 && minutes >= 8);
      
      // If before server save, it's effectively the previous day
      let effectiveDay = isAfterServerSave ? day : (day === 0 ? 6 : day - 1);
      
      const locations = [
        "Carlin",      // 0 - Sunday
        "Thais",       // 1 - Monday
        "Venore",      // 2 - Tuesday
        "Ab'Dendriel", // 3 - Wednesday
        "Ankhramun",   // 4 - Thursday
        "Darashia",    // 5 - Friday
        "Edron"        // 6 - Saturday
      ];
      
      setRashidCity(locations[effectiveDay]);
    };

    updateRashid();
    const interval = setInterval(updateRashid, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  // Encontra o item selecionado para pegar o multiplicador e requisitos
  const selectedItem = useMemo(() => {
    for (const cat of CRAFT_ITEMS) {
      const item = cat.items.find(i => i.name === selectedItemName);
      if (item) return item;
    }
    return CRAFT_ITEMS[0].items[0];
  }, [selectedItemName]);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(LIBRARY_DATA.map(b => b.region[language])));
    return unique.map(r => ({ id: r, label: r }));
  }, [language]);

  const filteredBooks = useMemo(() => {
    if (!selectedRegion) return [];
    return LIBRARY_DATA.filter(b => b.region[language] === selectedRegion).map(b => ({
      id: b.id,
      label: b.title[language],
      icon: <img src={b.spriteImage} alt="" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" referrerPolicy="no-referrer" />
    }));
  }, [selectedRegion, language]);

  useEffect(() => {
    if (wikiMainTab === 'library' && !selectedRegion && regions.length > 0) {
      setSelectedRegion(regions[0].id);
    }
  }, [wikiMainTab, regions, selectedRegion]);

  // Lógica Matemática: Chance = 10% + ((Skill - 10) * Multiplicador)
  useEffect(() => {
    const calcChance = 10 + ((skill - 10) * selectedItem.multiplier);
    setChance(Math.min(100, Math.max(0, calcChance)));
  }, [skill, selectedItem]);

  // Estados para Calculadora de Atributos
  const [attrCategory, setAttrCategory] = useState<string>("Helmets");
  const [attrItemName, setAttrItemName] = useState<string>(ATTRIBUTE_DATA["Helmets"][0].name);
  const [existingAttrs, setExistingAttrs] = useState<string[]>([]);
  const [attrOrbMode, setAttrOrbMode] = useState<'normal' | 'grand'>('normal');
  const [isAttrDropdownOpen, setIsAttrDropdownOpen] = useState(false);
  const attrDropdownRef = useRef<HTMLDivElement>(null);

  // Limpa atributos marcados como já existentes ao trocar de categoria ou item
  useEffect(() => {
    setExistingAttrs([]);
  }, [attrCategory, attrItemName]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (attrDropdownRef.current && !attrDropdownRef.current.contains(e.target as Node)) {
        setIsAttrDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lógica de Cálculo de Atributos (Major Update Part 1 — confirmada em 10/12/2026)
  // Sucesso ocorre sempre que ao menos 1 atributo disponível tiver nível elegível na rolagem:
  // P_sucesso(nível k) = max(chances[k-1] entre atributos disponíveis); Grand Arcane Orb = 1.5x
  const attrResult = useMemo(() => {
    const item = ATTRIBUTE_DATA[attrCategory]?.find(i => i.name === attrItemName);
    if (!item) {
      return {
        base: 0,
        grand: 0,
        oldBase: 0,
        oldGrand: 0,
        isFull: false,
        itemClass: 0,
        tierMaxChances: [] as Array<{ level: number; base: number; grand: number }>,
        rows: [] as Array<{ name: string; isOccupied: boolean; chances: Array<number | null> }>
      };
    }

    const remainingAttrs = item.attributes.filter(a => !existingAttrs.includes(a));
    const isFull = existingAttrs.length >= item.class || remainingAttrs.length === 0;

    let oldSum = 0;
    let oldLevels = 0;

    const tierMaxChances: Array<{ level: number; base: number; grand: number }> = [];
    for (let lvlIdx = 0; lvlIdx < item.class; lvlIdx++) {
      let maxForTier = 0;
      if (!isFull) {
        remainingAttrs.forEach(attr => {
          const chances = ATTRIBUTE_CHANCES[attr];
          if (chances && lvlIdx < chances.length && chances[lvlIdx] > maxForTier) {
            maxForTier = chances[lvlIdx];
          }
        });
      }
      tierMaxChances.push({
        level: lvlIdx + 1,
        base: Number(maxForTier.toFixed(2)),
        grand: Number((maxForTier * 1.5).toFixed(2))
      });
    }

    remainingAttrs.forEach(attr => {
      const chances = ATTRIBUTE_CHANCES[attr];
      if (chances && chances.length > 0) {
        const levelsToTake = Math.min(item.class, chances.length);
        for (let i = 0; i < levelsToTake; i++) {
          oldSum += chances[i];
          oldLevels++;
        }
      }
    });

    const rows = item.attributes.map(attr => {
      const chances = ATTRIBUTE_CHANCES[attr] || [];
      const levelValues: Array<number | null> = [];
      for (let i = 0; i < item.class; i++) {
        levelValues.push(i < chances.length ? chances[i] : null);
      }
      return {
        name: attr,
        isOccupied: existingAttrs.includes(attr),
        chances: levelValues
      };
    });

    const base = tierMaxChances[0]?.base ?? 0;
    const oldBase = (!isFull && oldLevels > 0) ? oldSum / oldLevels : 0;

    return {
      base,
      grand: Number((base * 1.5).toFixed(2)),
      oldBase: Number(oldBase.toFixed(2)),
      oldGrand: Number((oldBase * 1.5).toFixed(2)),
      isFull,
      itemClass: item.class,
      tierMaxChances,
      rows
    };
  }, [attrCategory, attrItemName, existingAttrs]);

  const tabs = [
    { id: 'home', label: t('home'), icon: null },
    { id: 'buildmaker', label: 'Build Maker', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849031/buildmaker.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Build Maker" /> },
    { id: 'calculadoras', label: t('calculators'), icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/calculadoras.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Calculadoras" /> },
    { id: 'profissoes', label: language === 'pt' ? 'Profissões' : 'Professions', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/guiadeprofissoes.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Profissoes" /> },
    { id: 'mapa', label: t('map'), icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849033/mapainterativo.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Mapa" /> },
    { id: 'wiki', label: t('wiki'), icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Wiki" /> },
  ];

  const renderSidebarContent = (isMobile = false) => {
    const activeSubmenuClass = "w-full text-left py-2 px-3 rounded-lg text-xs uppercase tracking-wider font-black transition-all duration-300 bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.4)] flex items-center gap-3 scale-[1.02] ml-1";
    const inactiveSubmenuClass = "w-full text-left py-2 px-3 rounded-lg text-xs uppercase tracking-wider font-bold transition-all duration-300 text-medieval-gold/60 hover:text-medieval-gold hover:bg-gradient-to-r hover:from-white/[0.05] hover:to-transparent flex items-center gap-3 hover:translate-x-1 group";

    const isFerramentas = ['calculadoras', 'buildmaker', 'loot'].includes(activeTab);
    const isWiki = ['wiki', 'mapa', 'eventos', 'profissoes'].includes(activeTab);

    const WIKI_SECTIONS = [
      { id: 'helmets', label: language === 'pt' ? 'Capacetes' : 'Helmets', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/capacetes.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Helmets" /> },
      { id: 'armors', label: language === 'pt' ? 'Armaduras' : 'Armors', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/armaduras.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Armors" /> },
      { id: 'legs', label: language === 'pt' ? 'Pernas' : 'Legs', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/cal%C3%A7as.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Legs" /> },
      { id: 'boots', label: language === 'pt' ? 'Botas' : 'Boots', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/botas.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Boots" /> },
      { id: 'shields', label: language === 'pt' ? 'Escudos' : 'Shields', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849030/escudos.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Shields" /> },
      { id: 'swords', label: language === 'pt' ? 'Espadas' : 'Swords', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849031/espadas.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Swords" /> },
      { id: 'clubs', label: language === 'pt' ? 'Clavas' : 'Clubs', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/clavas.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Clubs" /> },
      { id: 'axes', label: language === 'pt' ? 'Machados' : 'Axes', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849032/machados.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Axes" /> },
      { id: 'distance', label: language === 'pt' ? 'Distância' : 'Distance', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849030/distance.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Distance" /> },
      { id: 'ammo', label: language === 'pt' ? 'Munição' : 'Ammo', icon: null },
      { id: 'rings', label: language === 'pt' ? 'Anéis' : 'Rings', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/aneis_magicos.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Rings" /> },
      { id: 'amulets', label: language === 'pt' ? 'Amuletos' : 'Amulets', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849026/amuletos.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Amulets" /> },
      { id: 'reliquias', label: language === 'pt' ? 'Relíquias' : 'Relics', icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849034/reliquias.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Relics" /> },
    ];


    return (
      <div className="flex flex-col gap-4 text-left select-none pb-12 font-['DotGothic16']">
        
        {/* WIKI GROUP */}
        {isWiki && (
          <>
            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('inicio')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849034/inicio_updates.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Inicio" />
                  {language === 'pt' ? 'Início & Updates' : 'Home & Updates'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.inicio ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.inicio && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => { setActiveTab('home'); if (wikiMainTab !== 'home') setWikiMainTab('home'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'home' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849033/paginaprincipal.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Home" />
                      {language === 'pt' ? 'Página Principal' : 'Front Page'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('wiki'); setWikiMainTab('updates'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'wiki' && wikiMainTab === 'updates') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849034/inicio_updates.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Updates" />
                      {language === 'pt' ? 'Patch Notes' : 'Recent Updates'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('equipamentos')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849030/cyclopedia.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Equipamentos" />
                  {language === 'pt' ? 'Equipamentos' : 'Equipment'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.equipamentos ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.equipamentos && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    {WIKI_SECTIONS.map((sub) => {
                      const isSelected = activeTab === 'wiki' && wikiMainTab === 'items' && itemsSubTab === sub.id;
                      return (
                        <button 
                          key={sub.id}
                          onClick={() => {
                            setActiveTab('wiki');
                            setWikiMainTab('items');
                            setItemsSubTab(sub.id as any);
                            if(isMobile) setIsMenuOpen(false);
                          }}
                          className={isSelected ? activeSubmenuClass : inactiveSubmenuClass}
                        >
                          {sub.icon}
                          {sub.label}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('cyclopedia')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  
                  Cyclopedia
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.cyclopedia ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.cyclopedia && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => {
                        setActiveTab('wiki');
                        setWikiMainTab('cyclopedia');
                        if(isMobile) setIsMenuOpen(false);
                      }}
                      className={activeTab === 'wiki' && wikiMainTab === 'cyclopedia' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      
                      {language === 'pt' ? 'Bestiário' : 'Bestiary'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('biblioteca')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1775658826/Blue_Book_wstv3r.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Biblioteca" />
                  {language === 'pt' ? 'Livros & Lore' : 'Library & Lore'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.biblioteca ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.biblioteca && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => {
                        setActiveTab('wiki');
                        setWikiMainTab('library');
                        setSelectedRegion(null);
                        if(isMobile) setIsMenuOpen(false);
                      }}
                      className={(activeTab === 'wiki' && wikiMainTab === 'library' && !selectedRegion) ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      
                      {language === 'pt' ? '[Tudo do Mapa]' : '[All Regions]'}
                    </button>
                    {regions.map(r => {
                      const isSelected = activeTab === 'wiki' && wikiMainTab === 'library' && selectedRegion === r.id;
                      return (
                        <button 
                          key={r.id}
                          onClick={() => {
                            setActiveTab('wiki');
                            setWikiMainTab('library');
                            setSelectedRegion(r.id);
                            if(isMobile) setIsMenuOpen(false);
                          }}
                          className={isSelected ? activeSubmenuClass : inactiveSubmenuClass}
                        >
                          
                          {r.label}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('guias')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849026/A_Helpful_Fairy.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Guias" />
                  {language === 'pt' ? 'Tutoriais & Guias' : 'Guides & Tutorials'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.guias ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.guias && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => { setActiveTab('profissoes'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'profissoes' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/guiadeprofissoes.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Guia Profissoes" />
                      {language === 'pt' ? 'Guia de Profissões' : 'Professions Video'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('mapa'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'mapa' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849033/mapainterativo.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Mapa" />
                      {language === 'pt' ? 'Mapa Interativo' : 'Interactive Map'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('eventos'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'eventos' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849035/lobbyquest.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Lobby Quest" />
                      {language === 'pt' ? 'Lobby de Quests' : 'Quests & Events'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('wiki'); setWikiMainTab('custom_systems'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'wiki' && wikiMainTab === 'custom_systems' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <div className="w-7 h-7 flex items-center justify-center">
                        <Settings className="w-5 h-5 text-medieval-gold drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
                      </div>
                      {language === 'pt' ? 'Sistemas Custom' : 'Custom Systems'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}

        {/* TOOLS GROUP */}
        {isFerramentas && (
          <>
            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('calculadores')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/calculadoras.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Calculadoras" />
                  {language === 'pt' ? 'Ferramentas' : 'Tools'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.calculadores ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.calculadores && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => { setActiveTab('buildmaker'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'buildmaker' ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849031/buildmaker.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Build Maker" />
                      {language === 'pt' ? 'Build Maker' : 'Build Maker'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('bestiary-editor'); if(isMobile) setIsMenuOpen(false); }}
                      className={activeTab === 'bestiary-editor' ? activeSubmenuClass : inactiveSubmenuClass}
                      style={{display: 'none'}}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784748006/logowiki.png" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Bestiary" />
                      {language === 'pt' ? 'Bestiary Editor' : 'Bestiary Editor'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('skills'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'skills') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849036/treinodeskils.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Skills" />
                      {language === 'pt' ? 'Skills & Magic Level' : 'Skills & Magic Level'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('bless'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'bless') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784153774/Skull__Item.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Bless" />
                      {language === 'pt' ? 'Bless & Morte' : 'Bless & Death'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('arcane-guardian'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'arcane-guardian') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="/images/miracle/items/ceremonial_ankh.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Arcane Guardian" />
                      {language === 'pt' ? 'Duração Arcane Guardian' : 'Arcane Guardian Duration'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('atributos'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'atributos') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784153978/emberrune.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Atributos" />
                      {language === 'pt' ? 'Atributos' : 'Attributes'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('runemaking'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'runemaking') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849035/runemaking.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Runas" />
                      {language === 'pt' ? 'Runemaking' : 'Runemaking'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('fishing'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'fishing') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="/images/miracle/items/mechanical_fishing_rod_7515.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Fishing" />
                      {language === 'pt' ? 'Pesca (Fishing)' : 'Fishing'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-1.5">
              <button 
                onClick={() => toggleGroup('profissoes')}
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:border-medieval-gold/50 hover:shadow-[0_4px_20px_rgba(197,160,89,0.15)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
              >
                <span className="flex items-center gap-2.5 relative z-10">
                  <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/guiadeprofissoes.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Profissoes" />
                  {language === 'pt' ? 'Profissões' : 'Professions'}
                </span>
                <ChevronRight className={`w-3.5 h-3.5 text-medieval-gold/45 transition-transform duration-300 ${sidebarOpenGroups.profissoes ? 'rotate-90 text-medieval-gold' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {sidebarOpenGroups.profissoes && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5"
                  >
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('professions'); setProfSubTab('crafting'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'professions' && profSubTab === 'crafting') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784154515/crafting.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Crafting" />
                      {language === 'pt' ? 'Crafting' : 'Crafting'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('professions'); setProfSubTab('alchemy'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'professions' && profSubTab === 'alchemy') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784154515/Alchemistic_Table.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Alquimia" />
                      {language === 'pt' ? 'Alquimia' : 'Alchemy'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('professions'); setProfSubTab('farming'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'professions' && profSubTab === 'farming') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784154514/Orange_Tree.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Fazenda" />
                      {language === 'pt' ? 'Fazenda' : 'Farming'}
                    </button>
                    <button 
                      onClick={() => { setActiveTab('calculadoras'); setCalcSubTab('professions'); setProfSubTab('mining'); if(isMobile) setIsMenuOpen(false); }}
                      className={(activeTab === 'calculadoras' && calcSubTab === 'professions' && profSubTab === 'mining') ? activeSubmenuClass : inactiveSubmenuClass}
                    >
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784154515/mining.gif" className="w-7 h-7 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Mineração" />
                      {language === 'pt' ? 'Mineração' : 'Mining'}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}

        {/* FEEDBACK (Always visible when in feedback, or we can just keep it independent) */}
        {activeTab === 'feedback' && (
          <div className="space-y-1.5">
            <button 
              className="w-full flex items-center justify-between py-2.5 px-3 rounded-lg bg-gradient-to-b from-black/80 to-[#0a0a0a] border border-medieval-gold/20 shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all text-xs font-black text-medieval-gold uppercase tracking-widest relative overflow-hidden group"
            >
              <span className="flex items-center gap-2.5 relative z-10">
                <MessageSquare className="w-6 h-6 object-contain text-medieval-gold drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
                {language === 'pt' ? 'Comunidade' : 'Community'}
              </span>
            </button>
            <div className="overflow-hidden flex flex-col gap-1 pl-1 pt-0.5">
              <button 
                onClick={() => { setActiveTab('feedback'); if(isMobile) setIsMenuOpen(false); }}
                className={activeTab === 'feedback' ? activeSubmenuClass : inactiveSubmenuClass}
              >
                <MessageSquare className="w-6 h-6 object-contain opacity-70" />
                {language === 'pt' ? 'Feedback Board' : 'Feedback Board'}
              </button>
            </div>
          </div>
        )}

      </div>
    );
  };

  return (
    <MapProvider>
      <div className="min-h-screen flex flex-col bg-[#0f0f0f]">
        <NewHomeModal />
      {/* Navigation Bar */}
      {activeTab !== "home" && (
      <nav className="sticky top-0 z-50 bg-medieval-dark/95 backdrop-blur-md border-b border-medieval-gold/30">
        {/* Rashid Top Bar */}
        <div className="bg-black/40 border-b border-medieval-gold/5 py-1 hidden md:block">
          <div className="max-w-7xl mx-auto px-6 flex justify-end items-center">
            <div className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1776190181/Rashid_rlsxu1.gif" 
                  alt="Rashid" 
                  className="w-14 h-14 object-contain -my-4 drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-medieval-gold/40 font-bold uppercase tracking-tighter leading-none mb-1">Rashid is in</span>
                <span className="text-sm text-medieval-gold font-black uppercase tracking-widest leading-none">{rashidCity}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 hover:opacity-80 transition-opacity shrink-0 cursor-pointer"
          >
            <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784748006/logowiki.png" alt="Wiki Logo" className="h-11 w-auto object-contain" />
            <span className="text-medieval-gold font-black uppercase tracking-tight text-base sm:text-lg hidden sm:inline whitespace-nowrap">
              Miracle Wiki Tools
            </span>
          </button>

          {/* Desktop Global Search Bar Trigger */}
          <div className="hidden md:flex relative flex-1 max-w-sm lg:max-w-md mx-2 items-center">
            <button
              onClick={() => setIsPaletteOpen(true)}
              className="w-full bg-gradient-to-br from-black/70 to-black/90 border border-medieval-gold/25 hover:border-medieval-gold/60 backdrop-blur-sm rounded-full py-2 pl-4 pr-3 text-medieval-gold/70 hover:text-medieval-gold transition-all text-xs font-mono tracking-wider flex items-center justify-between group shadow-inner cursor-pointer"
              title="Abrir busca rápida (Ctrl + K)"
            >
              <div className="flex items-center gap-2.5">
                <Search className="text-medieval-gold/50 group-hover:text-medieval-gold w-4 h-4 transition-colors" />
                <span>{language === 'pt' ? 'Buscar no site...' : 'Search wiki...'}</span>
              </div>
              <kbd className="inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-mono text-medieval-gold/70 bg-black/70 border border-medieval-gold/30 rounded group-hover:border-medieval-gold/60 group-hover:text-medieval-gold">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Desktop Tabs */}
          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-medieval-gold text-black shadow-[0_2px_0_#8b7326] font-black' 
                    : 'text-medieval-gold/60 hover:text-medieval-gold hover:bg-white/5 font-semibold'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
            
            {/* Language Switcher Desktop */}
            <div className="ml-2 flex items-center gap-1.5 border-l border-medieval-gold/20 pl-3 shrink-0">
              <button 
                onClick={() => setLanguage('pt')}
                className={`text-[10px] font-bold px-2 py-1 rounded transition-colors cursor-pointer ${language === 'pt' ? 'bg-medieval-gold text-black' : 'text-medieval-gold/40 hover:text-medieval-gold'}`}
              >
                PT
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`text-[10px] font-bold px-2 py-1 rounded transition-colors cursor-pointer ${language === 'en' ? 'bg-medieval-gold text-black' : 'text-medieval-gold/40 hover:text-medieval-gold'}`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Mobile Search Button */}
            <button
              onClick={() => setIsPaletteOpen(true)}
              className="p-1.5 text-medieval-gold/80 hover:text-medieval-gold bg-black/40 border border-medieval-gold/20 rounded cursor-pointer"
              title="Buscar (Ctrl + K)"
            >
              <Search className="w-4 h-4" />
            </button>
            {/* Rashid Location Mobile */}
            <div className="flex items-center gap-2 px-2 py-1 bg-black/20 border border-medieval-gold/10 rounded-sm">
              <img 
                src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1776190181/Rashid_rlsxu1.gif" 
                alt="Rashid" 
                className="w-10 h-10 object-contain -my-2"
                referrerPolicy="no-referrer"
              />
              <span className="text-[10px] text-medieval-gold font-black leading-tight uppercase">{rashidCity}</span>
            </div>

            <div className="flex items-center gap-1 mr-2">
              <button 
                onClick={() => setLanguage('pt')}
                className={`text-[10px] font-bold px-2 py-1 rounded ${language === 'pt' ? 'bg-medieval-gold text-black' : 'text-medieval-gold/40'}`}
              >
                PT
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`text-[10px] font-bold px-2 py-1 rounded ${language === 'en' ? 'bg-medieval-gold text-black' : 'text-medieval-gold/40'}`}
              >
                EN
              </button>
            </div>
            <button 
              className="text-medieval-gold p-2 flex items-center gap-1.5"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : (
                <>
                  <Menu className="w-5 h-5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{language === 'pt' ? 'Menu' : 'Menu'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-medieval-dark border-t border-medieval-gold/20 overflow-hidden"
            >
              <div className="flex flex-col p-4 max-h-[75vh] overflow-y-auto">
                {renderSidebarContent(true)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
      )}
      <div className={`flex-grow flex flex-row overflow-hidden w-full mx-auto relative ${activeTab === 'mapa' ? 'max-w-none' : 'max-w-[1920px]'}`}>

      {/* Main Workspace with sidebar + responsive layout */}
        {/* Left Sidebar Menu */}
        {activeTab !== "home" && (
        <aside className="w-64 lg:w-72 hidden md:block shrink-0 border-r border-medieval-gold/15 bg-black/55 py-6 px-4 overflow-y-auto custom-scrollbar select-none self-stretch">
          {renderSidebarContent(false)}
        </aside>
        )}
        {/* Dynamic Content Panel */}
        <div className={`flex-grow overflow-y-auto custom-scrollbar ${activeTab === 'mapa' ? 'py-4 pl-0 sm:pl-1 pr-1 sm:pr-3 pt-[10px]' : 'py-8 px-4 sm:px-6 lg:px-8 pt-[12px] sm:pt-[12px]'}`}>
          <div className={`mx-auto w-full ${activeTab === 'mapa' ? 'max-w-none w-full px-0 sm:px-1' : (activeTab === 'buildmaker' ? 'max-w-[1600px] px-2 xl:px-6' : (activeTab === 'calculators' ? 'max-w-7xl px-4' : 'max-w-5xl px-4'))}`}>
            <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12 py-10 relative"
              >
                {/* Language Switcher for Home Page */}
                <div className="absolute top-0 right-0 flex items-center gap-1 border border-medieval-gold/20 bg-black/40 px-2 py-1 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <button 
                    onClick={() => setLanguage('pt')}
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-full transition-all ${language === 'pt' ? 'bg-medieval-gold text-black shadow-[0_0_10px_rgba(197,160,89,0.3)]' : 'text-medieval-gold/50 hover:text-medieval-gold'}`}
                  >
                    PT
                  </button>
                  <button 
                    onClick={() => setLanguage('en')}
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-full transition-all ${language === 'en' ? 'bg-medieval-gold text-black shadow-[0_0_10px_rgba(197,160,89,0.3)]' : 'text-medieval-gold/50 hover:text-medieval-gold'}`}
                  >
                    EN
                  </button>
                </div>

                <header className="text-center mb-16">
                  <div className="flex flex-col items-center justify-center gap-6 mb-6">
                    <h1 className="text-4xl sm:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-medieval-gold to-medieval-gold/30 uppercase tracking-tighter drop-shadow-[0_0_25px_rgba(197,160,89,0.4)]">
                      Miracle Wiki
                    </h1>
                  </div>
                  <p className="text-medieval-gold/70 font-mono text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                    {language === 'pt' 
                      ? 'Escolha a sua jornada. Encontre guias completos e ferramentas avançadas em Miracle 7.4.' 
                      : 'Choose your journey. Find complete guides and advanced tools in Miracle 7.4.'}
                  </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {/* Mapa Interativo */}
                  <motion.button 
                    whileHover={{ y: -5, scale: 1.02 }}
                    onClick={() => { setActiveTab('mapa'); window.scrollTo(0,0); }}
                    className="relative group p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#111] to-black border border-medieval-gold/20 hover:border-medieval-gold/60 transition-all text-left flex flex-col justify-between min-h-[300px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(197,160,89,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-medieval-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex justify-between items-start relative z-10">
                      <div className="p-4 bg-black/60 border border-medieval-gold/30 rounded-2xl group-hover:bg-medieval-gold/20 group-hover:border-medieval-gold shadow-inner transition-all duration-300">
                        <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849033/mapainterativo.gif" className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform" alt="Mapa" />
                      </div>
                      <ChevronRight className="text-medieval-gold/30 group-hover:text-medieval-gold group-hover:translate-x-2 transition-all w-8 h-8" />
                    </div>
                    <div className="relative z-10 mt-8">
                      <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-medieval-gold to-medieval-gold/70 uppercase tracking-tight mb-3 group-hover:from-white group-hover:to-medieval-gold transition-colors">
                        {language === 'pt' ? 'Mapa Interativo' : 'Interactive Map'}
                      </h2>
                      <p className="text-medieval-gold/60 text-sm leading-relaxed font-mono">
                        {language === 'pt' ? 'Explore o mapa mundi, encontre NPCs, respawns e rotas secretas em alta resolução.' : 'Explore the world map, find NPCs, respawns and secret routes in high resolution.'}
                      </p>
                    </div>
                  </motion.button>

                  {/* Ferramentas */}
                  <motion.button 
                    whileHover={{ y: -5, scale: 1.02 }}
                    onClick={() => { setActiveTab('calculadoras'); window.scrollTo(0,0); }}
                    className="relative group p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#111] to-black border border-medieval-gold/20 hover:border-medieval-gold/60 transition-all text-left flex flex-col justify-between min-h-[300px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(197,160,89,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-medieval-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex justify-between items-start relative z-10">
                      <div className="p-4 bg-black/60 border border-medieval-gold/30 rounded-2xl group-hover:bg-medieval-gold/20 group-hover:border-medieval-gold shadow-inner transition-all duration-300">
                        <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/calculadoras.gif" className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform" alt="Ferramentas" />
                      </div>
                      <ChevronRight className="text-medieval-gold/30 group-hover:text-medieval-gold group-hover:translate-x-2 transition-all w-8 h-8" />
                    </div>
                    <div className="relative z-10 mt-8">
                      <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-medieval-gold to-medieval-gold/70 uppercase tracking-tight mb-3 group-hover:from-white group-hover:to-medieval-gold transition-colors">
                        {language === 'pt' ? 'Ferramentas' : 'Tools'}
                      </h2>
                      <p className="text-medieval-gold/60 text-sm leading-relaxed font-mono">
                        {language === 'pt' ? 'Calculadoras de skills, Rune Making, chance de atributar itens e Build Maker para maximizar seus ganhos.' : 'Skill calculators, Rune Making, attribute chance and Build Maker to maximize your gains.'}
                      </p>
                    </div>
                  </motion.button>

                  {/* Wiki & Quests */}
                  <motion.button 
                    whileHover={{ y: -5, scale: 1.02 }}
                    onClick={() => { setActiveTab('wiki'); window.scrollTo(0,0); }}
                    className="relative group p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#111] to-black border border-medieval-gold/20 hover:border-medieval-gold/60 transition-all text-left flex flex-col justify-between min-h-[300px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(197,160,89,0.2)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-medieval-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="flex justify-between items-start relative z-10">
                      <div className="p-4 bg-black/60 border border-medieval-gold/30 rounded-2xl group-hover:bg-medieval-gold/20 group-hover:border-medieval-gold shadow-inner transition-all duration-300">
                        <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] group-hover:scale-110 transition-transform" alt="Wiki" />
                      </div>
                      <ChevronRight className="text-medieval-gold/30 group-hover:text-medieval-gold group-hover:translate-x-2 transition-all w-8 h-8" />
                    </div>
                    <div className="relative z-10 mt-8">
                      <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-medieval-gold to-medieval-gold/70 uppercase tracking-tight mb-3 group-hover:from-white group-hover:to-medieval-gold transition-colors">
                        Wiki & Quests
                      </h2>
                      <p className="text-medieval-gold/60 text-sm leading-relaxed font-mono">
                        {language === 'pt' ? '[Em Construção] Explore o guia de profissões, enciclopédia de itens, equipamentos, bestiário e missões.' : '[Under Construction] Explore the professions guide, encyclopedia of items, equipment, bestiary and quests.'}
                      </p>
                    </div>
                  </motion.button>
                </div>

                {/* Botão/Card: Poupa Tempo Carta Online (Ocultado temporariamente) */}
                {/*
                <div className="max-w-6xl mx-auto pt-2">
                  <motion.div
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setIsLetterModalOpen(true)}
                    className="group relative cursor-pointer p-5 sm:p-7 rounded-2xl bg-gradient-to-r from-[#121212] via-[#1a1711] to-[#121212] border-2 border-medieval-gold/30 hover:border-medieval-gold shadow-[0_8px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_12px_40px_rgba(197,160,89,0.22)] transition-all overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-medieval-gold/10 via-amber-500/5 to-medieval-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="flex items-center gap-5 z-10 w-full sm:w-auto">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-black/80 border border-medieval-gold/40 group-hover:border-medieval-gold flex items-center justify-center p-3 shadow-inner group-hover:scale-105 transition-all duration-300 shrink-0">
                        <img 
                          src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1792224845/Letter.gif" 
                          alt="Carta" 
                          className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(197,160,89,0.5)]" 
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h3 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-medieval-gold via-amber-200 to-medieval-gold uppercase tracking-tight group-hover:from-white group-hover:to-medieval-gold transition-colors">
                            {language === 'pt' ? 'Poupa Tempo Carta Online' : 'Online Letter Time Saver'}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 animate-pulse">
                            {language === 'pt' ? 'Filtro Rápido' : 'Fast Filter'}
                          </span>
                        </div>
                        <p className="text-medieval-gold/70 text-xs sm:text-sm font-mono leading-relaxed max-w-xl">
                          {language === 'pt' 
                            ? 'Cole o texto da carta do jogo e descubra instantaneamente quem da fila está online no servidor com botões de cópia direta.' 
                            : 'Paste the in-game letter and instantly check who from the queue is online with 1-click copy buttons.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 z-10 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-medieval-gold/15">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-medieval-gold/80 bg-black/60 px-3 py-1.5 rounded-lg border border-medieval-gold/20">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                        <span>Server Save: 05:00 BRT</span>
                      </div>
                      <button 
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-medieval-gold to-amber-500 group-hover:from-amber-400 group-hover:to-medieval-gold text-black font-black uppercase tracking-wider text-xs shadow-[0_0_15px_rgba(197,160,89,0.3)] flex items-center gap-2 transition-all"
                      >
                        <span>{language === 'pt' ? 'Abrir Leitor' : 'Open Reader'}</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                </div>
                */}
              </motion.div>
            )}
            {activeTab === 'buildmaker' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full"
            >
              <ErrorBoundary fallbackTitle={language === 'pt' ? 'Falha no Build Maker' : 'Build Maker Error'}>
                <BuildMakerView language={language} setLanguage={setLanguage} />
              </ErrorBoundary>
            </motion.div>
          )}

          {activeTab === 'feedback' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <FeedbackBoard language={language} />
            </motion.div>
          )}

          {activeTab === 'calculadoras' && (
              <motion.div
                key="calculadoras"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-12"
              >
                <header className="text-center mb-12 mt-4">
                  <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2 flex items-center justify-center gap-3">
                    <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849027/calculadoras.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Calculadoras" />
                    {language === 'pt' ? 'Calculadoras' : 'Calculators'}
                  </h1>
                  <p className="text-medieval-gold/80 font-mono text-sm">
                    {language === 'pt' ? 'Ferramentas essenciais para calcular seus ganhos e atributos' : 'Essential tools to calculate your gains and attributes'}
                  </p>
                </header>
                {/* Sub-navegação Calculadoras */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <button
                    onClick={() => setCalcSubTab('skills')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'skills'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('skills')}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('bless')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'bless'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('blessDeath')}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('arcane-guardian')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'arcane-guardian'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {language === 'pt' ? 'Duração Arcane Guardian' : 'Arcane Guardian Duration'}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('atributos')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'atributos'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('attributes')}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('runemaking')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'runemaking'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {language === 'pt' ? 'Rune Making' : 'Rune Making'}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('fishing')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'fishing'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {language === 'pt' ? 'Pesca (Fishing)' : 'Fishing'}
                    </div>
                  </button>
                  <button
                    onClick={() => setCalcSubTab('professions')}
                    className={`relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-all duration-300 group ${
                      calcSubTab === 'professions'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('professions')}
                    </div>
                  </button>
                </div>

                {calcSubTab === 'professions' ? (
                  <div className="space-y-8">
                    <div className="flex flex-wrap justify-center gap-3">
                      <button
                        onClick={() => setProfSubTab('crafting')}
                        className={`relative overflow-hidden px-5 py-2.5 rounded-lg font-bold uppercase text-[10px] tracking-widest transition-all duration-300 group ${
                          profSubTab === 'crafting'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/40 border border-medieval-gold/10 hover:border-medieval-gold/30 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center gap-2 relative z-10">
                          {t('crafting')}
                        </div>
                      </button>
                      <button
                        onClick={() => setProfSubTab('alchemy')}
                        className={`relative overflow-hidden px-5 py-2.5 rounded-lg font-bold uppercase text-[10px] tracking-widest transition-all duration-300 group ${
                          profSubTab === 'alchemy'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/40 border border-medieval-gold/10 hover:border-medieval-gold/30 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center gap-2 relative z-10">
                          {t('alchemy')}
                        </div>
                      </button>
                      <button
                        onClick={() => setProfSubTab('farming')}
                        className={`relative overflow-hidden px-5 py-2.5 rounded-lg font-bold uppercase text-[10px] tracking-widest transition-all duration-300 group ${
                          profSubTab === 'farming'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/40 border border-medieval-gold/10 hover:border-medieval-gold/30 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center gap-2 relative z-10">
                          {t('farming')}
                        </div>
                      </button>
                      <button
                        onClick={() => setProfSubTab('mining')}
                        className={`relative overflow-hidden px-5 py-2.5 rounded-lg font-bold uppercase text-[10px] tracking-widest transition-all duration-300 group ${
                          profSubTab === 'mining'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/40 border border-medieval-gold/10 hover:border-medieval-gold/30 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex items-center gap-2 relative z-10">
                          {t('mining')}
                        </div>
                      </button>
                    </div>

                    {/* Cross-navigation bar linking to the full profession guide */}
                    <div className="bg-medieval-gold/5 border border-medieval-gold/20 rounded-xl p-3.5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                      <div>
                        <div className="text-xs uppercase font-bold text-medieval-gold tracking-wider">
                          {language === 'pt' ? 'Guia & Fórmulas Oficiais' : 'Official Guide & Formulas'}
                        </div>
                        <div className="text-xs text-stone-300">
                          {profSubTab === 'crafting'
                            ? (language === 'pt' ? 'Consulte drops de desmonte, multiplicadores e taxas de quebra no Guia Completo de Crafting.' : 'Check salvaging drops, skill multipliers, and break chances in the Complete Crafting Guide.')
                            : profSubTab === 'alchemy'
                            ? (language === 'pt' ? 'Consulte locais dos cristais elementais e orbes no Guia Completo de Alquimia.' : 'Check elemental crystal spawns and orb details in the Complete Alchemy Guide.')
                            : profSubTab === 'farming'
                            ? (language === 'pt' ? 'Consulte o ciclo de crescimento e adubos no Guia Completo de Fazenda.' : 'Check growth cycles and fertilizers in the Complete Farming Guide.')
                            : (language === 'pt' ? 'Consulte tiers de pedras, picaretas e bônus no Guia Completo de Mineração.' : 'Check stone tiers, picks, and mining bonuses in the Complete Mining Guide.')}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setActiveTab('profissoes');
                          setProfGuideSubTab(profSubTab);
                          navigate(`/profissoes/${profSubTab}`);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="whitespace-nowrap px-4 py-2 bg-medieval-gold/20 hover:bg-medieval-gold/30 border border-medieval-gold/40 hover:border-medieval-gold text-medieval-gold hover:text-yellow-200 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer"
                      >
                        {language === 'pt' ? 'Abrir Guia da Profissão' : 'Open Profession Guide'}
                      </button>
                    </div>

                    {profSubTab === 'crafting' ? (
                      <CraftingCalculator 
                        t={t} 
                        CRAFT_ITEMS={CRAFT_ITEMS} 
                        BREAKING_DATA={BREAKING_DATA} 
                        initialCategory={searchCraftCategory}
                        initialItemName={searchCraftItemName}
                      />
                    ) : profSubTab === 'alchemy' ? (
                      <AlchemyCalculator t={t} initialRuneName={searchAlchemyRune} />
                    ) : profSubTab === 'farming' ? (
                      <FarmingCalculator t={t} initialTreeName={searchFarmingTree} />
                    ) : (
                      <MiningCalculator t={t} />
                    )}
                  </div>
                ) : calcSubTab === 'skills' ? (
                  <SkillCalculator 
                    vocation={vocation} setVocation={setVocation}
                    skillType={skillType} setSkillType={setSkillType}
                    currentSkill={currentSkill} setCurrentSkill={setCurrentSkill}
                    targetSkill={targetSkill} setTargetSkill={setTargetSkill}
                    skillPercentage={skillPercentage} setSkillPercentage={setSkillPercentage}
                    t={t}
                  />
                ) : calcSubTab === 'bless' ? (
                  <BlessCalculator t={t} />
                ) : calcSubTab === 'arcane-guardian' ? (
                  <ArcaneGuardianCalculator language={language} t={t} />
                ) : calcSubTab === 'runemaking' ? (
                  <RuneMakingCalculator t={t} language={language} />
                ) : calcSubTab === 'fishing' ? (
                  <FishingCalculator language={language} />
                ) : (
                  <div className="space-y-8">
                    <header className="text-center mb-12">
                      <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2 flex items-center justify-center gap-3">
                        {t('attributes')}
                      </h1>
                      <p className="text-medieval-gold/80 font-mono text-sm">
                        {t('attributeSubtitle')}
                      </p>
                    </header>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-12 space-y-6">
                        <div className="medieval-card p-6 sm:p-8">
                          <div className="space-y-8">
                            
                            {/* Grid de Categorias */}
                            <div>
                              <label className="text-medieval-gold font-bold uppercase text-xs tracking-widest block mb-4">
                                {t('category')}
                              </label>
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                                {Object.keys(ATTRIBUTE_DATA).filter(cat => ATTRIBUTE_DATA[cat] && ATTRIBUTE_DATA[cat].length > 0).map(cat => (
                                  <button 
                                    key={cat} 
                                    onClick={() => {
                                      setAttrCategory(cat);
                                      setAttrItemName(ATTRIBUTE_DATA[cat][0].name);
                                      setIsAttrDropdownOpen(false);
                                    }}
                                    className={`py-3 px-4 rounded-lg font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all border ${attrCategory === cat ? 'bg-medieval-gold/20 border-medieval-gold text-medieval-gold shadow-[0_0_15px_rgba(212,175,55,0.2)]' : 'bg-black/40 border-medieval-gold/20 text-medieval-gold/60 hover:bg-medieval-gold/10 hover:border-medieval-gold/40'}`}
                                  >
                                    {language === 'pt' ? ({
                                      Helmets: 'Capacetes',
                                      Armors: 'Armaduras',
                                      Legs: 'Calças',
                                      Boots: 'Botas',
                                      Shields: 'Escudos',
                                      Swords: 'Espadas',
                                      Axes: 'Machados',
                                      Clubs: 'Clavas',
                                      Distance: 'Distância',
                                      Quivers: 'Aljavas'
                                    }[cat] || cat) : cat}
                                  </button>
                                ))}
                              </div>
                            </div>

                             {/* Seleção de Item com Custom Dropdown Medieval */}
                             <div className="flex flex-col gap-2 relative" ref={attrDropdownRef}>
                               <div className="flex items-center justify-between">
                                 <label className="text-medieval-gold font-bold uppercase text-xs tracking-widest">
                                   {t('equipment')}
                                 </label>
                                 {(() => {
                                   const curItem = ATTRIBUTE_DATA[attrCategory]?.find(i => i.name === attrItemName);
                                   if (!curItem) return null;
                                   return (
                                     <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap ${
                                       curItem.class === 1 ? 'bg-white/10 text-white border border-white/50 shadow-[0_0_6px_rgba(255,255,255,0.2)]' :
                                       curItem.class === 2 ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/50 shadow-[0_0_6px_rgba(16,185,129,0.2)]' :
                                       curItem.class === 3 ? 'bg-sky-950/60 text-sky-400 border border-sky-500/50 shadow-[0_0_6px_rgba(14,165,233,0.2)]' :
                                       curItem.class === 4 ? 'bg-purple-950/60 text-purple-400 border border-purple-500/50 shadow-[0_0_6px_rgba(168,85,247,0.2)]' :
                                       'bg-amber-500/20 text-amber-300 border border-amber-400/80 shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                                     }`}>
                                       {language === 'pt' ? 'Classe' : 'Class'} {curItem.class}
                                     </span>
                                   );
                                 })()}
                               </div>
                               <div className="flex gap-4">
                                 {(() => {
                                   const curItem = ATTRIBUTE_DATA[attrCategory]?.find(i => i.name === attrItemName);
                                   const borderClass =
                                     curItem?.class === 1 ? 'border-white/50 shadow-[0_0_8px_rgba(255,255,255,0.2)]' :
                                     curItem?.class === 2 ? 'border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.2)]' :
                                     curItem?.class === 3 ? 'border-sky-500/50 shadow-[0_0_8px_rgba(14,165,233,0.2)]' :
                                     curItem?.class === 4 ? 'border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.2)]' :
                                     curItem?.class === 5 ? 'border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.3)]' :
                                     'border-medieval-gold/30';
                                   return (
                                     <div className={`w-16 h-16 bg-black/60 rounded border ${borderClass} flex items-center justify-center shrink-0 shadow-inner transition-all`}>
                                       <img
                                         src={LOCAL_ITEM_IMAGES[attrItemName.toLowerCase().trim()] || ALL_ITEM_IMAGES[attrItemName.toLowerCase().trim()] || HELMETS_DATA.find(h => h.name.toLowerCase() === attrItemName.toLowerCase().trim())?.image || "/images/miracle/items/ceremonial_ankh.gif"}
                                         alt={attrItemName}
                                         className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                                         onError={(e) => {
                                           (e.currentTarget as HTMLImageElement).src = "/images/miracle/items/ceremonial_ankh.gif";
                                         }}
                                       />
                                     </div>
                                   );
                                 })()}
                                 {/* Custom Dropdown Trigger */}
                                 <div className="relative flex-1">
                                   <button
                                     type="button"
                                     onClick={() => setIsAttrDropdownOpen(!isAttrDropdownOpen)}
                                     className="w-full bg-black/60 border border-medieval-gold/30 rounded-xl px-4 py-3 text-medieval-gold flex items-center justify-between hover:border-medieval-gold/60 focus:border-medieval-gold transition-all cursor-pointer shadow-inner text-left"
                                   >
                                     <span className="font-bold text-sm truncate">
                                       {attrItemName} ({language === 'pt' ? 'Classe' : 'Class'} {ATTRIBUTE_DATA[attrCategory]?.find(i => i.name === attrItemName)?.class})
                                     </span>
                                     <ChevronDown className={`w-4 h-4 text-medieval-gold shrink-0 transition-transform duration-200 ${isAttrDropdownOpen ? 'rotate-180' : ''}`} />
                                   </button>

                                   {/* Custom Dropdown Menu */}
                                   <AnimatePresence>
                                     {isAttrDropdownOpen && (
                                       <motion.div
                                         initial={{ opacity: 0, y: -6 }}
                                         animate={{ opacity: 1, y: 0 }}
                                         exit={{ opacity: 0, y: -6 }}
                                         transition={{ duration: 0.15 }}
                                         className="absolute left-0 right-0 top-full mt-2 bg-[#0c0c0c] border border-medieval-gold/40 rounded-xl shadow-[0_15px_50px_rgba(0,0,0,0.95)] z-50 overflow-hidden"
                                       >
                                         <div className="max-h-72 overflow-y-auto divide-y divide-white/5 scrollbar-medieval p-1.5">
                                           {ATTRIBUTE_DATA[attrCategory]?.map(item => {
                                             const isSelected = item.name === attrItemName;
                                             const classBadge =
                                               item.class === 1 ? 'bg-white/10 text-white border-white/50' :
                                               item.class === 2 ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/50' :
                                               item.class === 3 ? 'bg-sky-950/60 text-sky-400 border-sky-500/50' :
                                               item.class === 4 ? 'bg-purple-950/60 text-purple-400 border-purple-500/50' :
                                               'bg-amber-500/20 text-amber-300 border-amber-400/80';
                                             const itemImg = LOCAL_ITEM_IMAGES[item.name.toLowerCase().trim()] || ALL_ITEM_IMAGES[item.name.toLowerCase().trim()] || "/images/miracle/items/ceremonial_ankh.gif";

                                             return (
                                               <button
                                                 key={item.name}
                                                 type="button"
                                                 onClick={() => {
                                                   setAttrItemName(item.name);
                                                   setIsAttrDropdownOpen(false);
                                                 }}
                                                 className={`w-full px-3 py-2 rounded-lg flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                                                   isSelected
                                                     ? 'bg-medieval-gold/20 text-medieval-gold border border-medieval-gold/30'
                                                     : 'text-stone-300 hover:bg-white/5 hover:text-white'
                                                 }`}
                                               >
                                                 <div className="flex items-center gap-2.5 min-w-0">
                                                   <div className="w-7 h-7 bg-black/60 rounded border border-white/10 flex items-center justify-center p-0.5 shrink-0">
                                                     <img src={itemImg} alt={item.name} className="max-w-full max-h-full object-contain" />
                                                   </div>
                                                   <span className="text-xs font-bold truncate">{item.name}</span>
                                                 </div>
                                                 <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase border shrink-0 ${classBadge}`}>
                                                   {language === 'pt' ? 'Classe' : 'Class'} {item.class}
                                                 </span>
                                               </button>
                                             );
                                           })}
                                         </div>
                                       </motion.div>
                                     )}
                                   </AnimatePresence>
                                 </div>
                               </div>
                             </div>

                            {/* CAMADA 1: Sucesso Geral (Qualquer Atributo / Nível 1+) */}
                            <div className="space-y-3 pt-4 border-t border-medieval-gold/20">
                              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                                <div>
                                  <h3 className="text-xs font-black uppercase tracking-widest text-medieval-gold">
                                    {language === 'pt'
                                      ? 'Chance de Sucesso Geral (Qualquer Atributo / Nível 1+)'
                                      : 'Overall Success Chance (Any Attribute / Tier 1+)'}
                                  </h3>
                                  <p className="text-[11px] text-stone-400 font-mono mt-0.5">
                                    {language === 'pt'
                                      ? 'Representa a chance de NÃO falhar (pegar no mínimo Nível 1). Para níveis altos (Nv. 2 a 5), confira as faixas abaixo.'
                                      : 'Represents the chance of NOT failing (rolling at least Tier 1). For higher tiers (Lv. 2 to 5), check the tiers breakdown below.'}
                                  </p>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className={`text-center p-4 rounded-lg border transition-all ${attrOrbMode === 'normal' ? 'bg-black/60 border-medieval-gold/50' : 'bg-black/40 border-medieval-gold/15'}`}>
                                  <p className="text-medieval-gold/70 uppercase text-[10px] font-bold tracking-widest">
                                    Normal Arcane Orb (1.500 gp)
                                  </p>
                                  <div className="text-4xl font-black text-medieval-gold my-1">
                                    {attrResult.base}%
                                  </div>
                                  <p className="text-[10px] font-mono text-stone-400">
                                    {language === 'pt' ? 'Qualquer atributo (Nível 1+)' : 'Any attribute (Tier 1+)'}
                                    {!attrResult.isFull && attrResult.oldBase > 0 && (
                                      <> • {language === 'pt' ? 'Antes:' : 'Before:'} <span className="line-through text-stone-500">{attrResult.oldBase}%</span></>
                                    )}
                                  </p>
                                </div>
                                <div className={`text-center p-4 rounded-lg border transition-all ${attrOrbMode === 'grand' ? 'bg-medieval-gold/10 border-medieval-gold' : 'bg-medieval-gold/5 border-medieval-gold/30'}`}>
                                  <p className="text-medieval-gold uppercase text-[10px] font-bold tracking-widest">
                                    Grand Arcane Orb (+50%)
                                  </p>
                                  <div className="text-4xl font-black text-medieval-gold shadow-medieval-gold my-1">
                                    {attrResult.grand}%
                                  </div>
                                  <p className="text-[10px] font-mono text-emerald-300/80">
                                    {language === 'pt' ? 'Qualquer atributo (Nível 1+)' : 'Any attribute (Tier 1+)'}
                                    {!attrResult.isFull && attrResult.oldGrand > 0 && (
                                      <> • {language === 'pt' ? 'Antes:' : 'Before:'} <span className="line-through text-stone-500">{attrResult.oldGrand}%</span></>
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* CAMADA 2: Teto Real por Nível Mínimo (Nv. 1+ até Classe do Item) */}
                            <div className="bg-black/40 p-4 sm:p-5 rounded-xl border border-medieval-gold/20 space-y-4">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                  <h3 className="text-xs font-black uppercase tracking-widest text-medieval-gold">
                                    {language === 'pt'
                                      ? 'Chance Máxima de Abrir Elegibilidade por Nível'
                                      : 'Max Chance to Unlock Eligibility by Tier'}
                                  </h3>
                                  <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                                    {language === 'pt'
                                      ? 'Alternar orbe atualiza a faixa de níveis e toda a matriz de atributos abaixo.'
                                      : 'Switching orb updates the tier strip and the full attribute matrix below.'}
                                  </p>
                                </div>

                                <div className="inline-flex rounded-lg bg-black/70 border border-medieval-gold/25 p-1 self-start sm:self-auto">
                                  <button
                                    type="button"
                                    onClick={() => setAttrOrbMode('normal')}
                                    className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                      attrOrbMode === 'normal'
                                        ? 'bg-medieval-gold text-black'
                                        : 'text-stone-400 hover:text-white'
                                    }`}
                                  >
                                    Normal (1.0x)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setAttrOrbMode('grand')}
                                    className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                      attrOrbMode === 'grand'
                                        ? 'bg-medieval-gold text-black'
                                        : 'text-stone-400 hover:text-white'
                                    }`}
                                  >
                                    Grand Orb (1.5x)
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                                {attrResult.tierMaxChances.map((tInfo) => {
                                  const activeVal = attrOrbMode === 'grand' ? tInfo.grand : tInfo.base;
                                  const otherVal = attrOrbMode === 'grand' ? tInfo.base : tInfo.grand;
                                  const tierColor =
                                    tInfo.level === 1 ? 'border-white/30 text-white' :
                                    tInfo.level === 2 ? 'border-emerald-500/40 text-emerald-400' :
                                    tInfo.level === 3 ? 'border-sky-500/40 text-sky-400' :
                                    tInfo.level === 4 ? 'border-purple-500/40 text-purple-400' :
                                    'border-amber-400/50 text-amber-300';
                                  return (
                                    <div key={tInfo.level} className={`bg-black/60 rounded-lg border p-3 text-center ${tierColor}`}>
                                      <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">
                                        {language === 'pt'
                                          ? (tInfo.level === attrResult.itemClass ? `Nível ${tInfo.level} (Máx)` : `Nível ${tInfo.level}+`)
                                          : (tInfo.level === attrResult.itemClass ? `Tier ${tInfo.level} (Max)` : `Tier ${tInfo.level}+`)}
                                      </span>
                                      <span className="text-xl font-black font-mono block my-0.5">
                                        {activeVal}%
                                      </span>
                                      <span className="text-[9px] font-mono text-stone-500 block">
                                        {attrOrbMode === 'grand' ? `Normal: ${otherVal}%` : `Grand: ${otherVal}%`}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* CAMADA 3: Matriz Completa Interativa (Atributo x Nível) */}
                            {(() => {
                              const maxSlots = attrResult.itemClass;
                              const mult = attrOrbMode === 'grand' ? 1.5 : 1;
                              const formatPct = (val: number | null) => {
                                if (val === null) return '-';
                                const calc = Number((val * mult).toFixed(2));
                                return `${calc}%`;
                              };
                              const toggleExistingAttr = (attr: string) => {
                                setExistingAttrs(prev => {
                                  if (prev.includes(attr)) return prev.filter(a => a !== attr);
                                  if (prev.length >= maxSlots) return prev;
                                  return [...prev, attr];
                                });
                              };
                              return (
                                <div className="bg-black/40 p-4 sm:p-5 rounded-xl border border-medieval-gold/20 space-y-3">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                      <h3 className="text-xs uppercase text-medieval-gold font-black tracking-widest">
                                        {language === 'pt'
                                          ? `Matriz de Chances por Atributo × Nível (${attrOrbMode === 'grand' ? 'Grand Arcane Orb 1.5x' : 'Normal Orb 1.0x'})`
                                          : `Attribute × Tier Chance Matrix (${attrOrbMode === 'grand' ? 'Grand Arcane Orb 1.5x' : 'Normal Orb 1.0x'})`}
                                      </h3>
                                      <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                                        {language === 'pt'
                                          ? `Slots ocupados: ${existingAttrs.length}/${maxSlots} — Clique em qualquer linha para marcar atributos que seu item JÁ possui.`
                                          : `Occupied slots: ${existingAttrs.length}/${maxSlots} — Click any row to mark attributes your item ALREADY has.`}
                                      </p>
                                    </div>
                                    {existingAttrs.length > 0 && (
                                      <button
                                        type="button"
                                        onClick={() => setExistingAttrs([])}
                                        className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded border border-medieval-gold/30 text-medieval-gold hover:bg-medieval-gold/10 cursor-pointer"
                                      >
                                        {language === 'pt' ? 'Limpar Seleção' : 'Clear Selection'}
                                      </button>
                                    )}
                                  </div>

                                  {attrResult.isFull && (
                                    <div className="p-2.5 rounded bg-amber-950/40 border border-amber-500/40 text-center text-xs font-mono text-amber-300">
                                      {language === 'pt'
                                        ? 'Este item atingiu o limite máximo de atributos para a sua classe (0% para novos atributos).'
                                        : 'This item has reached the maximum attribute slots for its class (0% for new attributes).'}
                                    </div>
                                  )}

                                  <div className="overflow-x-auto rounded-lg border border-white/10">
                                    <table className="w-full text-left border-collapse text-xs font-mono">
                                      <thead>
                                        <tr className="bg-black/80 border-b border-medieval-gold/20 text-[10px] uppercase tracking-wider text-medieval-gold">
                                          <th className="py-2.5 px-3">{language === 'pt' ? 'Atributo (Clique se já possui)' : 'Attribute (Click if owned)'}</th>
                                          {Array.from({ length: maxSlots }, (_, idx) => (
                                            <th key={idx} className="py-2.5 px-2 text-center whitespace-nowrap">
                                              {language === 'pt' ? `Nv. ${idx + 1}` : `Lv. ${idx + 1}`}
                                            </th>
                                          ))}
                                          <th className="py-2.5 px-3 text-right">{language === 'pt' ? 'Estado' : 'State'}</th>
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-white/5">
                                        {attrResult.rows.map((row) => {
                                          const isLimitReached = !row.isOccupied && existingAttrs.length >= maxSlots;
                                          return (
                                            <tr
                                              key={row.name}
                                              onClick={() => { if (!isLimitReached) toggleExistingAttr(row.name); }}
                                              className={`transition-colors ${
                                                row.isOccupied
                                                  ? 'bg-zinc-900/60 text-stone-500 cursor-pointer'
                                                  : isLimitReached
                                                    ? 'bg-black/20 text-stone-600 cursor-not-allowed'
                                                    : 'hover:bg-medieval-gold/10 text-stone-200 cursor-pointer'
                                              }`}
                                            >
                                              <td className="py-2 px-3 font-bold uppercase whitespace-nowrap">
                                                <span className={row.isOccupied ? 'line-through text-stone-500' : 'text-medieval-gold'}>
                                                  {row.name}
                                                </span>
                                              </td>
                                              {row.chances.map((val, cIdx) => (
                                                <td key={cIdx} className="py-2 px-2 text-center whitespace-nowrap">
                                                  {val === null ? (
                                                    <span className="text-stone-600">-</span>
                                                  ) : (
                                                    <span className={
                                                      row.isOccupied
                                                        ? 'text-stone-600 line-through'
                                                        : cIdx === 0 && val >= 10
                                                          ? 'text-emerald-400 font-bold'
                                                          : cIdx === 0 && val >= 8
                                                            ? 'text-sky-400 font-bold'
                                                            : cIdx === maxSlots - 1
                                                              ? 'text-amber-300 font-bold'
                                                              : 'text-stone-300'
                                                    }>
                                                      {formatPct(val)}
                                                    </span>
                                                  )}
                                                </td>
                                              ))}
                                              <td className="py-2 px-3 text-right whitespace-nowrap text-[10px] uppercase">
                                                {row.isOccupied ? (
                                                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-stone-400 border border-zinc-700">
                                                    {language === 'pt' ? 'Ocupado' : 'Owned'}
                                                  </span>
                                                ) : (
                                                  <span className="px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-400 border border-emerald-500/30">
                                                    {language === 'pt' ? 'Disponível' : 'Available'}
                                                  </span>
                                                )}
                                              </td>
                                            </tr>
                                          );
                                        })}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              );
                            })()}

                          </div>
                        </div>
                        
                        <div className="mt-8 max-w-3xl mx-auto">
                          <div className="medieval-card p-6 space-y-4">
                            <h3 className="text-medieval-gold font-black uppercase text-sm tracking-widest">
                              {language === 'pt'
                                ? 'Nova Fórmula de Encantamento (Update Dez/2026)'
                                : 'New Enchantment Formula (Dec/2026 Update)'}
                            </h3>
                            <div className="space-y-2.5 text-xs text-medieval-text/80 leading-relaxed font-mono">
                              {language === 'pt' ? (
                                <>
                                  <p>1. Ao tentar encantar, o servidor realiza uma rolagem e verifica todos os atributos ainda disponíveis no item.</p>
                                  <p>2. O encantamento agora tem <span className="text-emerald-400 font-bold">sucesso sempre que ao menos um atributo possuir um nível elegível</span> na rolagem — eliminando a penalidade da antiga média causada pelos tiers raros (T4/T5).</p>
                                  <p>3. Por isso, a chance real de sucesso equivale ao <span className="text-amber-300 font-bold">maior percentual de Nível 1</span> entre os atributos ainda disponíveis no item (10%, 8% ou 6%), mantendo os percentuais base originais e o bônus de <span className="text-medieval-gold font-bold">+50% (1.5x)</span> do Grand Arcane Orb.</p>
                                  <p>4. Se seu item já ocupou todos os atributos de 10% (ex: Attack/Defense/Armor), a chance do próximo encantamento passa a ser guiada pelo maior Nível 1 restante (8% ou 6%) — clique nos atributos acima para simular.</p>
                                </>
                              ) : (
                                <>
                                  <p>1. When enchanting, the server performs a roll and checks all attributes still available on the item.</p>
                                  <p>2. Enchantment now <span className="text-emerald-400 font-bold">succeeds whenever at least one attribute has an eligible level</span> based on the roll — removing the old average penalty caused by rarer tiers (T4/T5).</p>
                                  <p>3. Therefore, actual success chance equals the <span className="text-amber-300 font-bold">highest Tier 1 percentage</span> among remaining available attributes (10%, 8%, or 6%), keeping original base rates and the <span className="text-medieval-gold font-bold">+50% (1.5x)</span> Grand Arcane Orb multiplier.</p>
                                  <p>4. If your item already rolled all 10% attributes (e.g., Attack/Defense/Armor), the next roll follows the highest remaining Tier 1 (8% or 6%) — click attributes above to simulate.</p>
                                </>
                              )}
                            </div>
                            <div className="mt-4 p-4 bg-black/50 border border-medieval-gold/20 rounded-lg text-[11px] text-stone-300 font-mono space-y-1">
                              <p>
                                {language === 'pt'
                                  ? '• Arcane Orb: 1.500 gp no NPC Alexander (Edron). Itens agora podem ser encantados diretamente equipados.'
                                  : '• Arcane Orb: 1,500 gp at NPC Alexander (Edron). Items can now be enchanted while equipped.'}
                              </p>
                              <p>
                                {language === 'pt'
                                  ? '• Drops Selados (borda vermelha): exigem Unbound Rune (cargas = classe do item). Fiery Stone apenas quebra o selo.'
                                  : '• Sealed Drops (red frame): require Unbound Rune (charges = item class). Fiery Stone only breaks the seal.'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
</div>
                )}
              </motion.div>
            )}

            {activeTab === 'loot' && (
              <motion.div
                key="loot"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <LootOptimizer language={language} rashidCity={rashidCity} />
              </motion.div>
            )}

            {activeTab === 'mapa' && (
              <motion.div
                key="mapa"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6 w-full"
              >
                <header className="relative flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6 px-1 sm:px-2">
                  <div className="flex-1 text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2">
                      {t('mapTitle')}
                    </h1>
                    <p className="text-medieval-gold/80 font-mono text-sm mb-4">
                      {t('mapSubtitle')}
                    </p>
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-medieval-gold/10 border border-medieval-gold/30 rounded-full">
                      <AlertTriangle className="w-4 h-4 text-medieval-gold animate-pulse" />
                      <span className="text-[10px] uppercase font-black tracking-widest text-medieval-gold">
                        {t('underConstruction')}
                      </span>
                    </div>
                  </div>

                  <div className="medieval-card bg-medieval-gold/5 p-3 flex items-center gap-3 shrink-0 max-w-xs mx-auto md:mx-0">
                    <div className="p-2 bg-medieval-gold/10 rounded-full">
                      <Download className="w-4 h-4 text-medieval-gold" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-medieval-gold font-bold text-[10px] uppercase tracking-widest mb-0.5">
                        {t('downloadMinimap')}
                      </h4>
                      <p className="text-[9px] text-medieval-text/60 mb-1 leading-tight">
                        {t('minimapDownloadDesc')}
                      </p>
                      <p className="text-[8px] text-medieval-gold/50 mb-1 font-mono">
                        {t('minimapUpdated')}
                      </p>
                      <a 
                        href="https://drive.google.com/uc?export=download&id=1LC7gzYWQLKHD2VOTy3h5zxQp5cmlATko" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[9px] font-black text-medieval-gold hover:underline uppercase tracking-tighter"
                      >
                        Download (.zip)
                      </a>
                    </div>
                  </div>
                </header>

                <div className="h-[85vh] w-full">
                  <Suspense fallback={<div className="flex flex-col items-center justify-center h-full gap-3 bg-black/60 rounded-xl border border-medieval-gold/20 text-medieval-gold"><RefreshCw className="w-8 h-8 animate-spin text-medieval-gold/70" /><span className="font-mono text-sm tracking-widest uppercase">Carregando Mapa Interativo...</span></div>}><MapViewer language={language} /></Suspense>
                </div>
                <div className="mt-6 bg-zinc-900/80 backdrop-blur-md border border-medieval-gold/20 p-5 rounded-xl shadow-lg">
                  <h3 className="text-medieval-gold font-black mb-3 text-lg flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    Guia de Navegação do Mapa
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-300">
                    <div className="flex gap-3">
                      <div className="mt-1 text-blue-400"><Search className="w-4 h-4" /></div>
                      <div>
                        <strong className="text-gray-100 block mb-1">Zoom e Visibilidade</strong>
                        Para garantir o melhor desempenho, os ícones de monstros só ficam visíveis quando você aproxima o mapa (zoom in).
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-1 text-green-400"><Filter className="w-4 h-4" /></div>
                      <div>
                        <strong className="text-gray-100 block mb-1">Filtros Avançados</strong>
                        Use a barra lateral direita para pesquisar monstros específicos pelo nome ou filtrar por classes (Demônios, Insetos, etc).
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-1 text-purple-400"><Layers className="w-4 h-4" /></div>
                      <div>
                        <strong className="text-gray-100 block mb-1">Exploração de Andares</strong>
                        Alterne entre os andares no controle flutuante inferior. O andar 7 geralmente representa a superfície do jogo.
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-1 text-orange-400"><BookOpen className="w-4 h-4" /></div>
                      <div>
                        <strong className="text-gray-100 block mb-1">Integração com Cyclopedia</strong>
                        Clique no ícone de qualquer monstro no mapa para revelar detalhes rápidos e acessar a Cyclopedia completa.
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
            {activeTab === 'profissoes' && (
              <motion.div
                key="profissoes"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="h-full"
              >
                <ProfessionsGuideView 
                  language={language}
                  selectedProf={profGuideSubTab}
                  onSelectProf={setProfGuideSubTab}
                  onNavigateToCalculator={(calc) => {
                    setActiveTab('calculadoras');
                    setCalcSubTab('professions');
                    setProfSubTab(calc);
                    window.scrollTo(0, 0);
                  }}
                />
              </motion.div>
            )}



            {activeTab === 'eventos' && (
              <motion.div
                key="eventos"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                <header className="text-center mb-8">
                  <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2 flex items-center justify-center gap-3">
                    <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849035/lobbyquest.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Eventos" /> {t('eventsLobbyTitle')}
                  </h1>
                  <div className="inline-flex items-center gap-2 px-4 py-1 bg-medieval-gold/10 border border-medieval-gold/30 rounded-full">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <p className="text-xs font-black text-medieval-gold uppercase tracking-widest">V3.2 - {t('realTimeSystem')}</p>
                  </div>
                </header>

                <div className="medieval-card rounded-lg overflow-hidden bg-black h-[800px] relative">
                  <iframe 
                    src="/lobby.html?v=3.2" 
                    className="w-full h-full border-none"
                    title="Lobby de Quests"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'wiki' && (
              <motion.div
                key="wiki"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {/* Wiki Main Navigation */}
                <div className="flex justify-center gap-4 mb-12">
                  <button
                    onClick={() => setWikiMainTab('home')}
                    className={`relative overflow-hidden px-8 py-3 rounded-xl font-bold uppercase text-sm tracking-widest transition-all duration-300 group ${
                      wikiMainTab === 'home'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('home')}
                    </div>
                  </button>
                  <button
                    onClick={() => setWikiMainTab('items')}
                    className={`relative overflow-hidden px-8 py-3 rounded-xl font-bold uppercase text-sm tracking-widest transition-all duration-300 group ${
                      wikiMainTab === 'items'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Itens" /> {t('items')}
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('profissoes')}
                    className={`relative overflow-hidden px-8 py-3 rounded-xl font-bold uppercase text-sm tracking-widest transition-all duration-300 group bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/guiadeprofissoes.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Profissoes" /> {language === 'pt' ? 'Profissões' : 'Professions'}
                    </div>
                  </button>
                  <button
                    onClick={() => setWikiMainTab('library')}
                    className={`relative overflow-hidden px-8 py-3 rounded-xl font-bold uppercase text-sm tracking-widest transition-all duration-300 group ${
                      wikiMainTab === 'library'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Library" /> {t('library')}
                    </div>
                  </button>
                  <button
                    onClick={() => setWikiMainTab('updates')}
                    className={`relative overflow-hidden px-8 py-3 rounded-xl font-bold uppercase text-sm tracking-widest transition-all duration-300 group ${
                      wikiMainTab === 'updates'
                        ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_20px_rgba(197,160,89,0.4)] scale-105'
                        : 'bg-black/60 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                    }`}
                  >
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex items-center gap-2 relative z-10">
                      {t('updates')}
                    </div>
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {wikiMainTab === 'home' && (
                    <motion.div
                      key="wiki-home"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-12 text-left"
                    >
                      {/* Hero Header Banner */}
                      <header className="text-center relative py-6">
                        <div className="absolute inset-0 bg-gradient-to-b from-medieval-gold/5 via-transparent to-transparent blur-3xl rounded-full"></div>
                        <h1 className="text-4xl sm:text-5xl font-black text-medieval-gold uppercase tracking-tighter mb-3 relative drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] flex items-center justify-center gap-3">
                          <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Wiki" /> Wiki Miracle 7.4
                        </h1>
                        <p className="text-medieval-gold/70 font-mono text-xs max-w-2xl mx-auto italic tracking-wide">
                          "O conhecimento é a chave para a sobrevivência e para o topo das tabelas nas terras de Miracle."
                        </p>
                        <div className="w-24 h-px bg-gradient-to-r from-transparent via-medieval-gold/40 to-transparent mx-auto mt-6"></div>
                      </header>

                      {/* Main Navigation Chapters */}
                      <div className="space-y-4">
                        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-medieval-gold/50 mb-6 text-center">
                          — {language === 'pt' ? 'Capítulos Principais da Enciclopédia' : 'Main Encyclopedia Chapters'} —
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {[
                            { 
                              id: 'mapa', 
                              title: language === 'pt' ? 'Mapa Interativo' : 'Interactive Map', 
                              desc: language === 'pt' ? 'Explore o mapa mundi, encontre NPCs, respawns de monstros e rotas secretas.' : 'Explore the world map, find NPCs, monster respawns, and secret routes.', 
                              icon: null,
                              meta: language === 'pt' ? 'Abrir Mapa' : 'Open Map'
                            },
                            { 
                              id: 'profissoes', 
                              title: language === 'pt' ? 'Guia de Profissões' : 'Professions Guide', 
                              desc: language === 'pt' ? 'Guia completo e em vídeo sobre as profissões de Miracle 7.4.' : 'Complete video guide covering the professions in Miracle 7.4.', 
                              icon: <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849028/guiadeprofissoes.gif" className="w-6 h-6 object-contain" alt="Profissoes" />,
                              meta: language === 'pt' ? 'Abrir Guia' : 'Open Guide'
                            },
                            { 
                              id: 'items', 
                              title: t('items'), 
                              desc: language === 'pt' ? 'Database completo de equipamentos, armas, armaduras e atributos adicionais de Miracle 7.4.' : 'Complete database of weapons, armor, shields, and additional attributes of Miracle 7.4.', 
                              icon: null,
                              meta: language === 'pt' ? 'Explorar Equipamentos' : 'Explore Equipment'
                            },
                            { 
                              id: 'library', 
                              title: t('library'), 
                              desc: language === 'pt' ? 'Livros históricos e diários lendários espalhados pelas misteriosas regiões do mapa.' : 'Historical documentation and ancient diaries found across the regions.', 
                              icon: null,
                              meta: language === 'pt' ? 'Abrir Biblioteca' : 'Open Library'
                            },
                            { 
                              id: 'updates', 
                              title: t('updates'), 
                              desc: language === 'pt' ? 'Histórico completo de patches de servidores, atualizações e balanceamento de Miracle.' : 'Full server patch history, balancing logs, and development progress.', 
                              icon: null,
                              meta: language === 'pt' ? 'Notas de Patches' : 'Patch Notes'
                            },
                            { 
                              id: 'cyclopedia', 
                              title: language === 'pt' ? 'Cyclopedia' : 'Cyclopedia', 
                              desc: language === 'pt' ? 'Catálogo de todas as criaturas do mundo de Miracle. Explore seus atributos, fraquezas e recompensas.' : 'Catalog of all creatures in the world of Miracle. Explore their attributes, weaknesses, and rewards.', 
                              icon: null,
                              meta: language === 'pt' ? 'Abrir Cyclopedia' : 'Open Cyclopedia'
                            },
                            {
                               id: 'custom_systems',
                               title: language === 'pt' ? 'Sistemas Custom' : 'Custom Systems',
                               desc: language === 'pt' ? 'Conheça todos os sistemas customizados e exclusivos do Miracle.' : 'Discover all customized and exclusive systems of Miracle.',
                               icon: null,
                               meta: language === 'pt' ? 'Explorar Sistemas' : 'Explore Systems'
                            },
                          ].map((card) => (
                            <button
                              key={card.id}
                              onClick={() => {
                                if (card.id === 'profissoes') setActiveTab('profissoes');
                                else if (card.id === 'mapa') setActiveTab('mapa');
                                else {
                                  setActiveTab('wiki');
                                  setWikiMainTab(card.id as any);
                                }
                                window.scrollTo(0, 0);
                              }}
                              className="medieval-card p-6 text-left group hover:border-medieval-gold transition-all relative overflow-hidden flex flex-col justify-between h-48 hover:shadow-[0_0_15px_rgba(212,175,55,0.05)]"
                            >
                              <div>
                                <h3 className="text-lg font-black text-medieval-gold uppercase mb-1">{card.title}</h3>
                                <p className="text-xs text-medieval-text/60 leading-relaxed line-clamp-2 md:line-clamp-3">{card.desc}</p>
                              </div>
                              <div className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-medieval-gold/40 group-hover:text-medieval-gold transition-colors pt-4 mt-auto">
                                {card.meta} <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interactive FAQ and Direct Multi-Tab Routing Widget */}
                      <div className="space-y-6 pt-4 border-t border-medieval-gold/10">
                        <div className="flex flex-col items-center text-center max-w-xl mx-auto">
                          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-medieval-gold/50 mb-2">
                            — {language === 'pt' ? 'Guia Rápido & Atalhos de Dúvidas' : 'Quick Guide & Common Questions'} —
                          </h2>
                          <p className="text-[11px] text-medieval-text/50 leading-relaxed font-mono">
                            {language === 'pt' 
                              ? 'Mais procurados pela comunidade e tirados diretamente de dúvidas frequentes em lives.' 
                              : 'Most requested by the community and extracted directly from stream questions.'}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* FAQ 1: Crafting Recipe Lookup */}
                          <div className="bg-black/40 border border-medieval-gold/15 rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-medieval-gold/35 transition-all">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="bg-red-500/10 text-red-400 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border border-red-500/20">Receitas & Ingredientes</span>
                                <h4 className="text-xs font-black text-medieval-gold uppercase">{language === 'pt' ? 'Onde vejo a lista de materiais para forjar?' : 'Where do I find item crafting costs?'}</h4>
                              </div>
                              <p className="text-xs text-medieval-text/60 leading-relaxed">
                                {language === 'pt'
                                  ? 'No Simulador de Forja sob a aba Profissões. Lá você pode selecionar qualquer item criável para ver ingredientes e simular custos de skills de fabricação.'
                                  : 'Inside Crafting Simulator under Professions. Select any forgeable weapon, armor, or tool to inspect lists of ingredients directly.'}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setActiveTab('calculadoras');
                                setCalcSubTab('professions');
                                setProfSubTab('crafting');
                              }}
                              className="text-[10px] uppercase font-black tracking-widest text-medieval-gold/70 hover:text-medieval-gold flex items-center gap-1.5 w-fit hover:underline"
                            >
                              <Hammer className="w-3.5 h-3.5 text-medieval-gold" />
                              {language === 'pt' ? 'Ir para Calculadora de Crafting' : 'Go to Crafting Calculator'}
                            </button>
                          </div>

                          {/* FAQ 2: Alchemy Duping Runes */}
                          <div className="bg-black/40 border border-medieval-gold/15 rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-medieval-gold/35 transition-all">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="bg-blue-500/10 text-blue-400 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border border-blue-500/20">Alquimia & Duplicação</span>
                                <h4 className="text-xs font-black text-medieval-gold uppercase">{language === 'pt' ? 'Onde vejo as Runas que Duplicam (Alquimia)?' : 'Which Runes can be duplicated during use?'}</h4>
                              </div>
                              <p className="text-xs text-medieval-text/60 leading-relaxed">
                                {language === 'pt'
                                  ? 'Na nossa Calculadora de Alquimia. É possível listar todas as runas recriáveis, saber as chances percentuais de duplicação e as skills desejadas.'
                                  : 'Under Alchemy Profession. It lists every rune, highlighting double duplication chances and required alchemy skill levels.'}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setActiveTab('calculadoras');
                                setCalcSubTab('professions');
                                setProfSubTab('alchemy');
                              }}
                              className="text-[10px] uppercase font-black tracking-widest text-medieval-gold/70 hover:text-medieval-gold flex items-center gap-1.5 w-fit hover:underline"
                            >
                              <FlaskConical className="w-3.5 h-3.5 text-medieval-gold" />
                              {language === 'pt' ? 'Ir para Calculadora de Alquimia' : 'Go to Alchemy Calculator'}
                            </button>
                          </div>

                          {/* FAQ 3: Equip Attribute Calculator */}
                          <div className="bg-black/40 border border-medieval-gold/15 rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-medieval-gold/35 transition-all">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="bg-orange-500/10 text-orange-400 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border border-orange-500/20">Atributos & Sorte</span>
                                <h4 className="text-xs font-black text-medieval-gold uppercase">{language === 'pt' ? 'Como simular rolagens secundárias de itens?' : 'How do I simulate secondary item stats?'}</h4>
                              </div>
                              <p className="text-xs text-medieval-text/60 leading-relaxed">
                                {language === 'pt'
                                  ? 'Abra a Calculadora de Atributos ou clique direto abaixo para simular os bônus possíveis de cada equipamento (como HP, Leech ou Atividades).'
                                  : 'Select any weapon or armor in our Attributes simulator to check roll counts and rates based on item rarity grades.'}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setActiveTab('calculadoras');
                                setCalcSubTab('atributos');
                              }}
                              className="text-[10px] uppercase font-black tracking-widest text-medieval-gold/70 hover:text-medieval-gold flex items-center gap-1.5 w-fit hover:underline"
                            >
                              <Gem className="w-3.5 h-3.5 text-medieval-gold" />
                              {language === 'pt' ? 'Ir para Simulador de Atributos' : 'Go to Attributes Simulator'}
                            </button>
                          </div>

                          {/* FAQ 4: Bless Costs & Death Losses */}
                          <div className="bg-black/40 border border-medieval-gold/15 rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-medieval-gold/35 transition-all">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="bg-green-500/10 text-green-400 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border border-green-500/20">Morte & Blessings</span>
                                <h4 className="text-xs font-black text-medieval-gold uppercase">{language === 'pt' ? 'Qual é o preço e efeito de mortes com Bless?' : 'What is the exact death penalty with Bless?'}</h4>
                              </div>
                              <p className="text-xs text-medieval-text/60 leading-relaxed">
                                {language === 'pt'
                                  ? 'A morte sem bênçãos custa caro! Acesse a Calculadora de Bless para calcular o custo percentual conforme seu level e quantidade de bônus protetivos.'
                                  : 'Calculate progress/experience losses and get exact wallet prices for up to 5 protect blessings according to level.'}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setActiveTab('calculadoras');
                                setCalcSubTab('bless');
                              }}
                              className="text-[10px] uppercase font-black tracking-widest text-medieval-gold/70 hover:text-medieval-gold flex items-center gap-1.5 w-fit hover:underline"
                            >
                              
                              {language === 'pt' ? 'Abrir Calculadora de Bless' : 'Open Bless Calculator'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}


                  {wikiMainTab === 'items' && (
                    <motion.div
                      key="wiki-items"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="w-full"
                    >
                      <ItemsWikiView
                        language={language}
                        initialCategory={itemsSubTab}
                        onCategoryChange={(cat) => setItemsSubTab(cat)}
                      />
                    </motion.div>
                  )}

                  {wikiMainTab === 'updates' && (
                    <motion.div
                      key="wiki-updates"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-8"
                    >
                      <header className="text-center mb-12">
                      <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2 flex items-center justify-center gap-3">
                        <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783849034/inicio_updates.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Updates" /> {t('patchNotes')}
                      </h1>
                      <p className="text-medieval-gold/80 font-mono text-sm">
                        {t('patchNotesSubtitle')}
                      </p>
                    </header>

                    {/* Wiki Sub-Tabs */}
                    <div className="flex justify-center gap-4 mb-8">
                      <button
                        onClick={() => {
                          setWikiSubTab('server');
                          setSelectedPatchVersion(SERVER_PATCH_NOTES[0].version);
                        }}
                        className={`relative overflow-hidden px-6 py-2.5 rounded-lg font-bold uppercase text-xs tracking-widest transition-all duration-300 group ${
                          wikiSubTab === 'server'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="relative z-10">{t('serverUpdates')}</span>
                      </button>
                      <button
                        onClick={() => {
                          setWikiSubTab('project');
                          setSelectedPatchVersion(PROJECT_PATCH_NOTES[0].version);
                        }}
                        className={`relative overflow-hidden px-6 py-2.5 rounded-lg font-bold uppercase text-xs tracking-widest transition-all duration-300 group ${
                          wikiSubTab === 'project'
                            ? 'bg-gradient-to-r from-medieval-gold to-yellow-600 text-black shadow-[0_0_15px_rgba(197,160,89,0.3)] scale-105'
                            : 'bg-black/40 text-medieval-gold/60 border border-medieval-gold/20 hover:border-medieval-gold/50 hover:bg-medieval-gold/10 hover:text-medieval-gold'
                        }`}
                      >
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="relative z-10">{t('projectUpdates')}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Sidebar - Version List */}
                      <div className="lg:col-span-4 space-y-4">
                        <div className="medieval-card p-4">
                          <h3 className="text-medieval-gold font-black uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
                            Histórico de Versões
                          </h3>
                          <div className="space-y-2">
                            {(wikiSubTab === 'server' ? SERVER_PATCH_NOTES : PROJECT_PATCH_NOTES).map((patch) => (
                              <button
                                key={patch.version}
                                onClick={() => setSelectedPatchVersion(patch.version)}
                                className={`w-full text-left p-3 rounded border transition-all flex items-center justify-between group ${
                                  selectedPatchVersion === patch.version
                                    ? 'bg-medieval-gold/20 border-medieval-gold text-medieval-gold'
                                    : 'bg-black/40 border-medieval-gold/10 text-medieval-gold/60 hover:border-medieval-gold/30'
                                }`}
                              >
                                <div className="flex flex-col">
                                  <span className="font-black text-sm">v{patch.version}</span>
                                  <span className="text-[10px] opacity-60 font-mono">{patch.date}</span>
                                </div>
                                {selectedPatchVersion === patch.version && <ChevronRight className="w-4 h-4" />}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="medieval-card bg-medieval-gold/5 p-6 border-dashed">
                          <div className="flex items-center gap-3 mb-3">
                            <MessageSquare className="w-5 h-5 text-medieval-gold" />
                            <h4 className="text-medieval-gold font-bold text-sm uppercase">{t('social')}</h4>
                          </div>
                          <p className="text-xs text-medieval-text/70 mb-4 leading-relaxed">
                            {t('helpImprove')}
                          </p>
                          <a 
                            href="https://discord.gg/nacCypRkqQ" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="medieval-button w-full text-center py-2 text-xs"
                          >
                            Discord
                          </a>
                        </div>
                      </div>

                      {/* Main Content - Patch Details */}
                      <div className="lg:col-span-8">
                        <AnimatePresence mode="wait">
                          {(wikiSubTab === 'server' ? SERVER_PATCH_NOTES : PROJECT_PATCH_NOTES)
                            .filter(p => p.version === selectedPatchVersion).map((patch) => (
                            <motion.div
                              key={patch.version}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              className="medieval-card p-6 sm:p-8 space-y-8"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-medieval-gold/20 pb-6">
                                <div>
                                  <div className="flex items-center gap-3 mb-1">
                                    <h2 className="text-3xl font-black text-medieval-gold uppercase tracking-tighter">
                                      {patch.title[language]}
                                    </h2>
                                    {patch.version === (wikiSubTab === 'server' ? SERVER_PATCH_NOTES : PROJECT_PATCH_NOTES)[0].version && (
                                      <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/40 text-green-400 text-[10px] font-black uppercase rounded">
                                        {t('latestVersion')}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-4 text-medieval-gold/60 font-mono text-xs">
                                    <span className="flex items-center gap-1.5">
                                      <Calendar className="w-3 h-3" /> {patch.date}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-8">
                                {patch.changes.added?.[language] && patch.changes.added[language].length > 0 && (
                                  <div className="space-y-3">
                                    <h4 className="text-green-400 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                      <Plus className="w-4 h-4" /> {t('added')}
                                    </h4>
                                    <ul className="space-y-2">
                                      {patch.changes.added[language].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-medieval-text/80 leading-relaxed group">
                                          <Check className="w-4 h-4 text-green-500/40 mt-0.5 shrink-0 group-hover:text-green-500 transition-colors" />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {patch.changes.changed?.[language] && patch.changes.changed[language].length > 0 && (
                                  <div className="space-y-3">
                                    <h4 className="text-medieval-gold font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                      <RefreshCw className="w-4 h-4" /> {t('changed')}
                                    </h4>
                                    <ul className="space-y-2">
                                      {patch.changes.changed[language].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-medieval-text/80 leading-relaxed group">
                                          <div className="w-1.5 h-1.5 rounded-full bg-medieval-gold/40 mt-2 shrink-0 group-hover:bg-medieval-gold transition-colors" />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {patch.changes.fixed?.[language] && patch.changes.fixed[language].length > 0 && (
                                  <div className="space-y-3">
                                    <h4 className="text-blue-400 font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                       {t('fixed')}
                                    </h4>
                                    <ul className="space-y-2">
                                      {patch.changes.fixed[language].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-medieval-text/80 leading-relaxed group">
                                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40 mt-2 shrink-0 group-hover:bg-blue-500 transition-colors" />
                                          <span>{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}

                                {patch.changes.removed?.[language] && patch.changes.removed[language].length > 0 && (
                                  <div className="space-y-3">
                                    <h4 className="text-medieval-red font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                      <Minus className="w-4 h-4" /> {t('removed')}
                                    </h4>
                                    <ul className="space-y-2">
                                      {patch.changes.removed[language].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm text-medieval-text/80 leading-relaxed group">
                                          <X className="w-4 h-4 text-medieval-red/40 mt-0.5 shrink-0 group-hover:text-medieval-red transition-colors" />
                                          <span className="line-through opacity-60">{item}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}

                {wikiMainTab === 'cyclopedia' && (
                  <motion.div
                    key="wiki-cyclopedia"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="w-full"
                  >
                    <CyclopediaView language={language} />
                  </motion.div>
                )}

                {wikiMainTab === 'custom_systems' && (
                  <motion.div
                    key="wiki-custom-systems"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="w-full"
                  >
                    <CustomSystemsView language={language} />
                  </motion.div>
                )}

                {wikiMainTab === 'library' && (
                  <motion.div
                    key="wiki-library"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-8"
                  >
                    <header className="text-center mb-12">
                      <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2 flex items-center justify-center gap-3">
                        <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1783850372/wiki.gif" className="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" alt="Library" /> {t('library')}
                      </h1>
                      <p className="text-medieval-gold/80 font-mono text-sm italic">
                        "Mysteriando: Desvendando os segredos de Miracle 7.4"
                      </p>
                    </header>

                    <div className="flex flex-col space-y-8">
                      {/* Minimalist Horizontal Drum Navigation */}
                      <div className="medieval-card p-4">
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                          <DrumMenu 
                            label="1. Região"
                            items={regions}
                            activeId={selectedRegion}
                            onSelect={(id) => {
                              setSelectedRegion(id);
                              setSelectedBookId('');
                            }}
                          />
                          
                          {selectedRegion && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                            >
                              <DrumMenu 
                                label="2. Documento"
                                items={filteredBooks}
                                activeId={selectedBookId}
                                onSelect={(id) => {
                                  setSelectedBookId(id);
                                  setActiveGalleryIndex(0);
                                }}
                              />
                            </motion.div>
                          )}
                        </div>
                      </div>

                      {/* Main Content - Full Width */}
                      <div className="w-full">
                        <AnimatePresence mode="wait">
                          {selectedBookId ? (
                            LIBRARY_DATA.filter(b => b.id === selectedBookId).map((book) => (
                              <motion.div
                                key={book.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                              >
                                {/* Header Info */}
                                <div className="medieval-card p-6">
                                  <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                                    <div className="w-20 h-20 bg-black/40 rounded-lg border border-medieval-gold/20 flex items-center justify-center shrink-0">
                                      <img 
                                        src={book.spriteImage} 
                                        alt={book.title[language]} 
                                        className="w-12 h-12 object-contain"
                                        referrerPolicy="no-referrer"
                                      />
                                    </div>
                                    <div className="space-y-2">
                                      <h2 className="text-2xl font-black text-medieval-gold uppercase tracking-tight">
                                        {book.title[language]}
                                      </h2>
                                      <div className="flex flex-wrap gap-4 text-[10px] uppercase tracking-widest font-mono text-medieval-gold/60">
                                        <span className="flex items-center gap-1.5">
                                          <Map className="w-3 h-3" /> {book.region[language]}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                          <Info className="w-3 h-3" /> {t(book.type)}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Location & Map & Transcription Layout */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                  <div className="space-y-6">
                                    <div className="medieval-card p-6 space-y-4">
                                      <h4 className="text-medieval-gold font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                        <Map className="w-4 h-4" /> {t('location')}
                                      </h4>
                                      <p className="text-sm text-medieval-text/80 font-mono bg-black/20 p-3 rounded border border-medieval-gold/10">
                                        {book.location[language]}
                                      </p>
                                      
                                      {book.gallery && book.gallery.length > 0 ? (
                                        <div className="space-y-3">
                                          <div className="aspect-video bg-black/40 rounded border border-medieval-gold/20 overflow-hidden relative group">
                                            <AnimatePresence mode="wait">
                                              <motion.img 
                                                key={book.gallery[activeGalleryIndex].url}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                src={book.gallery[activeGalleryIndex].url} 
                                                alt={book.gallery[activeGalleryIndex].label[language]} 
                                                className="w-full h-full object-cover"
                                                referrerPolicy="no-referrer"
                                              />
                                            </AnimatePresence>
                                            <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-[10px] text-medieval-gold font-mono uppercase text-center border-t border-medieval-gold/20">
                                              {book.gallery[activeGalleryIndex].label[language]}
                                            </div>
                                          </div>
                                          
                                          {/* Gallery Nav */}
                                          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                                            {book.gallery.map((img, idx) => (
                                              <button
                                                key={idx}
                                                onClick={() => setActiveGalleryIndex(idx)}
                                                className={`w-12 h-12 rounded border shrink-0 transition-all overflow-hidden ${
                                                  activeGalleryIndex === idx 
                                                    ? 'border-medieval-gold scale-110' 
                                                    : 'border-medieval-gold/10 opacity-40 hover:opacity-100'
                                                }`}
                                              >
                                                <img src={img.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                              </button>
                                            ))}
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="aspect-video bg-black/40 rounded border border-medieval-gold/10 flex flex-col items-center justify-center text-medieval-gold/20">
                                          <Map className="w-8 h-8 mb-2" />
                                          <span className="text-[10px] uppercase tracking-widest">Mapa em breve</span>
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  <div className="medieval-card p-6 space-y-4">
                                    <h4 className="text-medieval-gold font-black text-xs uppercase tracking-widest flex items-center gap-2">
                                      <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784748006/logowiki.png" className="w-5 h-5 object-contain opacity-70" alt="Inicio" /> {t('transcription')}
                                    </h4>
                                    <div className="relative p-6 sm:p-10 bg-[#f4e4bc] text-[#2c1810] rounded shadow-inner min-h-[400px] font-serif leading-relaxed italic text-lg overflow-hidden">
                                      {/* Parchment texture effect */}
                                      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                                      <div className="relative z-10 whitespace-pre-wrap space-y-4">
                                        {book.content[language]}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            ))
                          ) : (
                            <div className="h-full flex flex-col items-center justify-center text-medieval-gold/20 space-y-4 py-20">
                              
                              <p className="uppercase tracking-[0.3em] text-xs">Selecione um documento no tambor acima</p>
                            </div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Global Floating Buttons (Feedback & Twitch) */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 flex-col sm:flex-row">
        <motion.a
          href="https://www.twitch.tv/obellao_"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-900 text-white font-black uppercase tracking-widest text-[10px] rounded-full shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:scale-105 transition-all duration-300"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
          </svg>
          <span className="hidden sm:inline">Twitch</span>
        </motion.a>
        {activeTab !== 'feedback' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => setActiveTab('feedback')}
            className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-medieval-gold to-yellow-600 text-black font-black uppercase tracking-widest text-[10px] rounded-full shadow-[0_0_20px_rgba(197,160,89,0.3)] hover:shadow-[0_0_30px_rgba(197,160,89,0.5)] hover:scale-105 transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">{language === 'pt' ? 'Deixe seu Feedback' : 'Leave Feedback'}</span>
            <span className="sm:hidden">Feedback</span>
          </motion.button>
        )}
      </div>

      {activeTab !== 'home' && (
      <footer className="bg-black/80 border-t border-medieval-gold/10 pt-12 pb-6 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-[11px] font-mono tracking-wider">
          {/* Section 1: About */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-medieval-gold font-black uppercase text-sm tracking-tighter mb-2">
              <img src="https://res.cloudinary.com/dc4nkbnkg/image/upload/v1784748006/logowiki.png" alt="Wiki Logo" className="h-8 w-auto object-contain" />
              Miracle Wiki Tools
            </div>
            <p className="text-medieval-gold/40 leading-relaxed max-w-xs">
              {language === 'pt' 
                ? 'Ferramentas, calculadoras e biblioteca completas para aprimorar sua jornada em Miracle 7.4.' 
                : 'Complete tools, calculators, and library to enhance your journey in Miracle 7.4.'}
            </p>
          </div>

          {/* Section 2: Navigation Layer */}
          <div className="flex flex-col gap-3">
            <h4 className="text-medieval-gold font-bold uppercase mb-2">Navigation</h4>
            <button onClick={() => { setActiveTab('home'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Home</button>
            <button onClick={() => { setActiveTab('buildmaker'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Build Maker</button>
            <button onClick={() => { setActiveTab('calculadoras'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Calculators</button>
            <button onClick={() => { setActiveTab('profissoes'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Professions</button>
          </div>

          {/* Section 3: Resources Layer */}
          <div className="flex flex-col gap-3">
            <h4 className="text-medieval-gold font-bold uppercase mb-2">Resources</h4>
            <button onClick={() => { setActiveTab('wiki'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Wiki & Lore</button>
            <button onClick={() => { setActiveTab('mapa'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors">Interactive Map</button>
          </div>

          {/* Section 4: Community Layer */}
          <div className="flex flex-col gap-3">
            <h4 className="text-medieval-gold font-bold uppercase mb-2">Community</h4>
            <button onClick={() => { setActiveTab('feedback'); window.scrollTo(0,0); }} className="text-medieval-gold/50 hover:text-medieval-gold text-left transition-colors flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5" />
              {language === 'pt' ? 'Sugestões / Feedback' : 'Suggestions / Feedback'}
            </button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-mono text-medieval-gold/30 pt-6 border-t border-medieval-gold/10">
          <p>© 2024 Miracle 7.4 Wiki Project</p>
          <div className="flex gap-6">
            <span>{t('createdBy')}</span>
            <span>{t('developedWithIA')}</span>
          </div>
        </div>
      </footer>
      )}

      {/* Secret Admin Modal */}
      <AnimatePresence>
        {showAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-6 z-50 bg-black/90 border border-medieval-gold/30 p-6 rounded shadow-[0_0_40px_rgba(197,160,89,0.15)] flex flex-col gap-4 backdrop-blur-sm"
          >
            <div className="flex justify-between items-center gap-8">
              <h3 className="text-medieval-gold font-black uppercase text-xs tracking-widest flex items-center gap-2">
                <Eye className="w-4 h-4" />
                Acessos ao Site
              </h3>
              <button onClick={() => setShowAdmin(false)} className="text-medieval-gold/40 hover:text-medieval-gold">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-3xl font-mono text-white tracking-widest text-center py-2 bg-black/50 border border-medieval-gold/10 rounded">
              {visitCount !== null ? visitCount : '...'}
            </div>
            <p className="text-[10px] text-medieval-gold/40 text-center uppercase tracking-widest font-mono">
              Via Supabase Realtime
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Poupa Tempo Carta Online Modal */}
      <LetterReaderModal 
        isOpen={isLetterModalOpen} 
        onClose={() => setIsLetterModalOpen(false)} 
        language={language} 
      />

      {/* Global Command Palette (Ctrl + K) */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        language={language}
        onNavigateTab={handlePaletteNavigate}
      />
    </div>
    </MapProvider>
  );
}
