export interface AlchemyRune {
  name: string;
  minSkill: number;
  pureEnergies: number;
}

/**
 * Tabela oficial do Rune Crucible (Major Update - Part 1, Dez/2026)
 * 100% de chance de dobrar as cargas da runa ao atender a Alchemy Skill mínima e consumir Pure Energies.
 */
export const ALCHEMY_RUNES: AlchemyRune[] = [
  { name: "Light Magic Missile", minSkill: 15, pureEnergies: 7 },
  { name: "Heavy Magic Missile", minSkill: 30, pureEnergies: 12 },
  { name: "Frost Magic Missile", minSkill: 40, pureEnergies: 15 },
  { name: "Fireball", minSkill: 20, pureEnergies: 10 },
  { name: "Great Fireball", minSkill: 35, pureEnergies: 20 },
  { name: "Poison Field", minSkill: 15, pureEnergies: 8 },
  { name: "Poison Bomb", minSkill: 25, pureEnergies: 22 },
  { name: "Poison Wall", minSkill: 35, pureEnergies: 27 },
  { name: "Fire Field", minSkill: 15, pureEnergies: 10 },
  { name: "Fire Bomb", minSkill: 25, pureEnergies: 25 },
  { name: "Fire Wall", minSkill: 35, pureEnergies: 33 },
  { name: "Energy Field", minSkill: 15, pureEnergies: 13 },
  { name: "Energy Bomb", minSkill: 25, pureEnergies: 37 },
  { name: "Energy Wall", minSkill: 35, pureEnergies: 42 },
  { name: "Soulfire", minSkill: 35, pureEnergies: 25 },
  { name: "Envenom", minSkill: 30, pureEnergies: 17 },
  { name: "Explosion", minSkill: 35, pureEnergies: 30 },
  { name: "Sudden Death", minSkill: 60, pureEnergies: 37 },
  { name: "Antidote", minSkill: 15, pureEnergies: 8 },
  { name: "Intense Healing", minSkill: 25, pureEnergies: 10 },
  { name: "Ultimate Healing", minSkill: 35, pureEnergies: 17 },
  { name: "Convince Creature", minSkill: 25, pureEnergies: 17 },
  { name: "Animate Dead", minSkill: 25, pureEnergies: 50 },
  { name: "Disintegrate", minSkill: 25, pureEnergies: 17 },
  { name: "Destroy Field", minSkill: 20, pureEnergies: 10 },
  { name: "Chameleon", minSkill: 25, pureEnergies: 25 },
  { name: "Magic Wall", minSkill: 40, pureEnergies: 42 },
  { name: "Paralyze", minSkill: 60, pureEnergies: 100 },
];

export interface AlchemyCrystal {
  name: string;
  weaponChance: number;
  spearChance: number;
  key: 'spark' | 'lightning' | 'inferno' | 'shadow';
}

/**
 * Enchantment Crystals (Major Update - Part 1, Dez/2026)
 * Chance padronizada em 30% (3% Training Spears) e não influenciada por Alchemy Skill.
 * Na falha, apenas a arma de treino quebra (cristal preservado). Summons/criaturas: 100%, 1h.
 */
export const ALCHEMY_CRYSTALS: AlchemyCrystal[] = [
  { name: "Spark Crystal", weaponChance: 30, spearChance: 3, key: "spark" },
  { name: "Lightning Crystal", weaponChance: 30, spearChance: 3, key: "lightning" },
  { name: "Inferno Crystal", weaponChance: 30, spearChance: 3, key: "inferno" },
  { name: "Shadow Crystal", weaponChance: 30, spearChance: 3, key: "shadow" },
];
