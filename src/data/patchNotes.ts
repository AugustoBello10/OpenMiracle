
export interface PatchNote {
  version: string;
  date: string;
  title: { pt: string; en: string };
  changes: {
    added?: { pt: string[]; en: string[] };
    removed?: { pt: string[]; en: string[] };
    fixed?: { pt: string[]; en: string[] };
    changed?: { pt: string[]; en: string[] };
  };
}

export const PROJECT_PATCH_NOTES: PatchNote[] = [
  {
    version: "2.0.2",
    date: "2026-12-10",
    title: {
      pt: "Miracle 7.4 Patch Notes (10/12) - Fiery Stones, Shadow Crystals & Correções",
      en: "Miracle 7.4 Patch Notes (10/12) - Fiery Stones, Shadow Crystals & Fixes"
    },
    changes: {
      changed: {
        pt: [
          "Fiery Stones usadas em equipamentos selados agora apenas quebram o selo e não fornecem mais Pulverized Ores.",
          "Ajustado o comportamento das Black Gems."
        ],
        en: [
          "Fiery Stones used on sealed equipments now only break the seal; they no longer provide pulverized ores.",
          "Fixed the behavior of Black Gems."
        ]
      },
      added: {
        pt: [
          "Mensagem informativa ao tentar usar um Charm Vessel que já contém energia corrompida selada."
        ],
        en: [
          "Added an informational message when attempting to use a Charm Vessel that already contains sealed corrupted energy."
        ]
      },
      fixed: {
        pt: [
          "Corrigidos shaders em corpos de campo (slimes, fire elemental e outros) que não podiam ser looteados.",
          "Corrigido problema em que Shadow Crystals não encantavam summons.",
          "Corrigido problema em que Transcendence Gems não funcionavam corretamente."
        ],
        en: [
          "Fixed shaders on field corpses (slimes, fire elemental) and others that could not be looted.",
          "Fixed an issue where shadow crystals were not enchanting summons.",
          "Fixed an issue where Transcendence Gems were not functioning correctly."
        ]
      }
    }
  },
  {
    version: "2.0.1",
    date: "2026-12-09",
    title: {
      pt: "Miracle 7.4 Patch Notes (09/12) - Relic Box Stack 10h, Rookgaard & Reversão de Monster AI",
      en: "Miracle 7.4 Patch Notes (09/12) - Relic Box 10h Stack, Rookgaard & Monster AI Revert"
    },
    changes: {
      added: {
        pt: [
          "Djinn's Lamp agora acumula tempo no slot da Relic Box até o máximo de 10 horas.",
          "Relíquias podem ser equipadas/desequipadas na Relic Box via 'use' se estiverem no inventário ou backpack.",
          "Rookgaard: Dust Converter, Charm Vessel e Unbound Rune adicionados à NPC Lily (The Oracle/Gatekeeper bloqueia ida à Main carregando Charm Vessel).",
          "Adicionada variante extra Tier 2 de 'Dead Tree' para evitar conflito de sprite com a árvore de 'Dead Logs'."
        ],
        en: [
          "The Djinn's Lamp can now stack time for the relic slot, up to a maximum of 10 hours.",
          "Relics can now be equipped/unequipped from the relic box by 'use', provided the relic is in the player's inventory or backpack.",
          "Rookgaard: Added Dust Converter, Charm Vessel, and Unbound Rune to NPC Lily (Oracle/Gatekeeper blocks passage to Main Island while carrying a Charm Vessel).",
          "Added an additional Tier 2 'Dead Tree' variant to avoid sprite overlap with the 'Dead Logs' Dead Tree."
        ]
      },
      changed: {
        pt: [
          "REVERTIDO: As mudanças de Monster AI aplicadas no Major Update Part 1 foram revertidas.",
          "Rookgaard: Preço do Gold Converter reduzido de 500 para 200 gold; aluguel de lands em Rookgaard reduzido em 90% (agora custa 10% do original por SQM).",
          "Atualizada a descrição do home depot na Store sobre o novo Repair Kit."
        ],
        en: [
          "REVERTED: Changes related to Monster AI applied in Major Update Part 1 have been reverted.",
          "Rookgaard: Gold Converter price reduced from 500 to 200 gold; land rent cost reduced by 90% (now 10% of original cost per SQM).",
          "Updated the description for home depot in store about the new repair kit."
        ]
      },
      fixed: {
        pt: [
          "Restaurada a classificação correta de Dwarven Axe, Frozen Boots, Crystal Mace, Heavy Mace, War Bow, Djinn Blade e Demon Legs.",
          "Corrigida dessincronização nos timers de recarga de Charms entre client e servidor.",
          "Tempo dos slots da Relic Box não é mais consumido dentro de Protection Zone.",
          "Corrigidos problemas com abates de Elites no Bestiary e Bosstiary.",
          "Corrigido ID da Training Wand vendida pelo NPC Sam (wands antigas substituídas ao relogar).",
          "Corrigido comportamento de teleports afetados por tiles adjacentes (agora igual ao 7.4 vanilla)."
        ],
        en: [
          "Fixed class attributes for Dwarven Axe, Frozen Boots, Crystal Mace, Heavy Mace, War Bow, Djinn Blade, and Demon Legs.",
          "Fixed a bug where charm charge timers desynchronized between client and server.",
          "Relic slot time is no longer consumed while in a protection zone.",
          "Fixed issues with Elite kills in Bestiary and Bosstiary.",
          "Corrected item ID for the Training Wand sold by NPC Sam (old wands replaced on relog).",
          "Fixed teleports affected by adjacent tiles (restored 7.4 vanilla behavior)."
        ]
      }
    }
  },
  {
    version: "2.0.0",
    date: "2026-12-08",
    title: {
      pt: "Miracle 7.4 Major Update - Part 1: Relic Box 8 Slots, Exaltation Forge, Bestiary Corrupted, Bosstiary, Charms, Alchemy & Client 2FA",
      en: "Miracle 7.4 Major Update - Part 1: 8-Slot Relic Box, Exaltation Forge, Corrupted Bestiary, Bosstiary, Charms, Alchemy & Client 2FA"
    },
    changes: {
      added: {
        pt: [
          "Client: Autenticação 2FA no login do client, apelidos (alias) para contas favoritas e exibição de electrify, bleed, poison e freeze na janela de combat stats.",
          "Bestiary: Nova variante de criatura Corrupted (após completar Bestiary) + Charm Vessel (NPC Alexander) com 11 níveis de energia (Class 0 Tiny 0-1 até Class 10 Ultimate 9-10 Charm Points).",
          "Bosstiary: Progressão de bosses com Boss Points (cooldown 24h por variante) e variantes Elite de bosses.",
          "Charms: 21 novos Charms (Fortitude, Ember Guard, Venom Seal, Static Void, Icebound, Soulkeeper, Challenge, Mind Break, Ressonance, Overcharge, Precision, Momentum, Scavenge, Preservation, Loot, Wisdom, Primal Call, Spark/Lightning/Infernal/Corruption Draw).",
          "Relic Box: Djinn's Lamp (100 gp em Gabel/Malor pós Djinn War, 10 cargas, 300 gp = 1h por slot) e expansão para 8 slots com estados Locked/Disabled/Awakened.",
          "Attribution: Drops com atributos agora vêm selados (borda vermelha) exigindo Unbound Rune (5 cargas, NPC Alexander) com consumo igual à classe do item.",
          "Alchemy: Rune Crucible (drop de Elite, 100% de chance de dobrar cargas nas 28 runas oficiais), Intense e Concentrated Pure Energy (NPC Alexander), Shadow Crystal (drop de Corrupted) e Mystic Bag selada (3 cargas Unbound Rune -> container de 8 slots com integridade).",
          "Boss Room: Novo boss Nefaris spawnando junto com Zoralurk; Demonic Essence adicionada ao loot do Demon.",
          "Geral: Repair Kits em NPCs de ferramentas (substitui Hammer no reparo de depots), Redemption Seal no Refund System, Christmas Trees/Bundles e NPC Ayla comprando Empty Vials."
        ],
        en: [
          "Client: 2FA on game login, saved account aliases, and electrify/bleed/poison/freeze displayed in combat stats window.",
          "Bestiary: New Corrupted creature variant (after completing Bestiary) + Charm Vessel (NPC Alexander) across 11 energy tiers (Class 0 Tiny 0-1 to Class 10 Ultimate 9-10 Charm Points).",
          "Bosstiary: Boss progression granting Boss Points (24h cooldown per variant) and Elite boss variants.",
          "Charms: 21 new Charms added (Fortitude, Ember Guard, Venom Seal, Static Void, Icebound, Soulkeeper, Challenge, Mind Break, Ressonance, Overcharge, Precision, Momentum, Scavenge, Preservation, Loot, Wisdom, Primal Call, Spark/Lightning/Infernal/Corruption Draw).",
          "Relic Box: Djinn's Lamp (100 gp from Gabel/Malor after Djinn War, 10 charges, 300 gp = 1h per slot) and expansion to 8 slots (Locked/Disabled/Awakened).",
          "Attribution: Monster-dropped attributed gear now arrives sealed (red frame), requiring Unbound Rune (5 charges, NPC Alexander) consuming charges equal to item class.",
          "Alchemy: Rune Crucible (Elite loot, 100% chance to double charges across 28 official runes), Intense & Concentrated Pure Energy (NPC Alexander), Shadow Crystal (Corrupted loot), and sealed Mystic Bag (3 Unbound Rune charges -> 8-slot container with integrity).",
          "Boss Room: New boss Nefaris spawns alongside Zoralurk; Demonic Essence added to Demon loot.",
          "General: Repair Kits at tool NPCs (replaces Hammer for depot repair), Redemption Seal in Refund System, Christmas Trees/Bundles, and NPC Ayla buys Empty Vials."
        ]
      },
      changed: {
        pt: [
          "Exaltation Forge: Downgrade de Fusão reduzido (Cl.2 40%, Cl.3 30%, Cl.4 20%, Cl.5 10%); Transcendence 30min -> 20h equipada fora de PZ com custos T1-T7 reduzidos; Convergence com custos reduzidos (Cl.4 e Cl.5) usando Convergence Crystal direto no Exaltation Chest; Dust Converter 1000 -> 500 gp; Slivers para Exalted Core 10 -> 5 (e via Dust Converter); Exaltation Chest movido da Store para NPC A Sweaty Cyclops; Crystal Reagents e Gems em NPCs de joias; Shiny/Prismatic Stones direto nos cristais sem craft.",
          "Relic Box & Relíquias: Sage/Marksman/Guardian Gems +2 -> +3 skill e 30min -> 60min; Spiritualist Gem 30min -> 60min; Ancestral Spirit Ring ML 1 -> 3 e mana regen 1/36s -> 1/18s; Bless Tome volta a ser relíquia (0.5x consumo, 25k -> 10k); Radiance Lamp 0.25x consumo; Golden Cheese -5s respawn; Nightmare Horn apenas Rare/Very Rare.",
          "Arcane Guardian Bless: Novo custo Level² (teto 200 gp x Level); duração consumida apenas fora de PZ com >=1 item com atributos equipado.",
          "Charms Rework: Upgrades com Charm/Boss Points; fim do custo de assign/remove; custo único de recarga sem multiplicar por level; aplicáveis a bosses; 5 categorias com limites por criatura (1 Off / 1 Def / 1 Sup / 2 Attr / 4 Pass); Charm Breaker -> Charm Restore e slots movidos da Store para Temple NPCs ('charm', 'restore', 'slot').",
          "Attribution: Encantamento permitido com item equipado; fórmula de sucesso reformulada; Arcane Orb 1000 -> 1500 gp.",
          "Enchantment Crystals: Chance fixa 30% (3% Training Spears) sem influência de Alchemy Skill; na falha só a arma quebra (cristal preservado); summons 100% por 1h.",
          "Training Weapons: Training Rods unificadas em Training Wands (5 atk regular, 20 atk Spark/Lightning/Inferno com +1 mana por blood hit, dano baseado em ML); cargas Shadow ajustadas (Melee/Spear 14.400, Shield 28.800, Wand 10.800).",
          "Alchemy (Gold Converter): Sucesso 10% -> 100%, preço 500 -> 200 gp, peso 10oz -> 5oz, 20 cargas, 60s entre skill tries.",
          "Crafting: Onyx consumida no craft de Mystic Runes em sucesso ou falha; Onyx Fragments exclusivos para Onyx Arrows.",
          "Mining: Fragilidade das picaretas invertida — Pick 1.8%, Modified 1.4%, Advanced 1.0%, Enhanced 0.6%, Golden 0.2%.",
          "Bosses & Monstros: Zoralurk sem limite diário, sacrifício Demon's Heart, +~45% HP/exp/loot e leve buff Warlord Sword; Infernalist +~35% loot comum/incomum; Khazdrak leve buff Great Axe/raros.",
          "Nota Histórica: Mudanças de Monster AI deste update foram revertidas em 09/12; Fiery Stone em itens selados ajustada em 10/12 para não gerar Pulverized Ores."
        ],
        en: [
          "Exaltation Forge: Fusion downgrade reduced (Cl.2 40%, Cl.3 30%, Cl.4 20%, Cl.5 10%); Transcendence 30min -> 20h equipped outside PZ with reduced T1-T7 costs; Convergence costs reduced (Cl.4 & Cl.5) using Convergence Crystal directly on Exaltation Chest; Dust Converter 1000 -> 500 gp; Slivers for Exalted Core 10 -> 5 (also via Dust Converter); Exaltation Chest moved from Store to NPC A Sweaty Cyclops; Crystal Reagents & Gems at jewelry NPCs; Shiny/Prismatic Stones used directly without crafting.",
          "Relic Box & Relics: Sage/Marksman/Guardian Gems +2 -> +3 skill & 30min -> 60min; Spiritualist Gem 30min -> 60min; Ancestral Spirit Ring ML 1 -> 3 & mana regen 1/36s -> 1/18s; Bless Tome is a relic again (0.5x drain, 25k -> 10k); Radiance Lamp 0.25x drain; Golden Cheese -5s respawn; Nightmare Horn Rare/Very Rare only.",
          "Arcane Guardian Bless: New cost Level² (capped at 200 gp x Level); duration consumed only outside PZ with >=1 attributed item equipped.",
          "Charms Rework: Upgrades with Charm/Boss Points; assign/remove fees removed; single charging cost no longer multiplied by level; assignable to bosses; 5 categories with per-creature limits (1 Off / 1 Def / 1 Sup / 2 Attr / 4 Pass); Charm Breaker -> Charm Restore & slots moved from Store to Temple NPCs ('charm', 'restore', 'slot').",
          "Attribution: Items can now be enchanted while equipped; enchantment success formula reworked; Arcane Orb 1000 -> 1500 gp.",
          "Enchantment Crystals: Standardized 30% chance (3% Training Spears), no longer affected by Alchemy Skill; on failure only weapon breaks (crystal preserved); summons 100% for 1h.",
          "Training Weapons: Training Rods unified into Training Wands (5 atk regular, 20 atk Spark/Lightning/Inferno with +1 mana per blood hit, ML-based damage); Shadow charges adjusted (Melee/Spear 14,400, Shield 28,800, Wand 10,800).",
          "Alchemy (Gold Converter): Success 10% -> 100%, price 500 -> 200 gp, weight 10oz -> 5oz, 20 charges, 60s between skill tries.",
          "Crafting: Onyx used in Mystic Runes is now consumed on both success and failure; Onyx Fragments exclusively for Onyx Arrows.",
          "Mining: Pickaxe break rates rebalanced — Pick 1.8%, Modified 1.4%, Advanced 1.0%, Enhanced 0.6%, Golden 0.2%.",
          "Bosses & Monsters: Zoralurk daily limit removed, Demon's Heart sacrifice, +~45% HP/exp/loot & slight Warlord Sword buff; Infernalist +~35% common/uncommon loot; Khazdrak slight Great Axe/rare buff.",
          "Historical Note: Monster AI changes from this update were reverted on 09/12; Fiery Stone on sealed items was adjusted on 10/12 to no longer grant Pulverized Ores."
        ]
      },
      removed: {
        pt: [
          "Crafting: Receita de fabricar Onyx removida (Onyx não pode mais ser craftada).",
          "Training Rods removidas após unificação em Training Wands.",
          "Private Shop: Removido o teto de 500 gold na taxa de 5%.",
          "Loots removidos: Warlord Sword removida de Morgrothar; Evil Crossbow removida de Infernalist; Great Axe removida de Dwarf Tyrant.",
          "Store: Exaltation Chest, Counters, Charm Restore e Charm Expansion Scrolls removidos da Store e movidos para NPCs in-game."
        ],
        en: [
          "Crafting: Onyx crafting recipe removed (Onyx can no longer be crafted).",
          "Training Rods removed after unification into Training Wands.",
          "Private Shop: Removed the 500 gold fee cap on the 5% fee.",
          "Loot removals: Warlord Sword removed from Morgrothar; Evil Crossbow removed from Infernalist; Great Axe removed from Dwarf Tyrant.",
          "Store: Exaltation Chest, Counters, Charm Restore, and Charm Expansion Scrolls removed from Store and moved to in-game NPCs."
        ]
      },
      fixed: {
        pt: [
          "Client: Otimização massiva do pathfinding (CPU de 5-10% para 1-2%), alcance quase ilimitado, correção do bug das cadeiras, passo para trás em diagonal, walk de-sync após dispel paralyze, bloqueio ao relogar rápido e elevação de itens.",
          "Mapa: Bugs gerais corrigidos, entrada do Ice Colossus reformulada, salas de Morgrothar e Zoralurk ajustadas e tiles de Nivandria redesenhados.",
          "Casas, Terrenos e Geral: Construções enviadas ao depot ao sair de land, portas e escadas em lands corrigidas, Ice Cubes bloqueando caminho, Campfires não substituídos por fields, Broken Bell corrigida, Hide (utana res) corrigida e Critical Hit no Server Log."
        ],
        en: [
          "Client: Major pathfinding optimization (CPU 5-10% -> 1-2%), near-unlimited range, chairs bug fix, diagonal step-back fix, walk de-sync after dispel paralyze, quick relog login block, and item elevation rendering.",
          "Map: General map fixes, reworked Ice Colossus entrance, adjusted Morgrothar & Zoralurk boss rooms, redesigned Nivandria ground tiles.",
          "Houses, Lands & General: Land constructions sent to depot when leaving, doors/stairs on lands fixed, Ice Cubes block paths, Campfires not replaced by fields, Broken Bell fixed, Hide (utana res) fixed, and Critical Hit shown in Server Log."
        ]
      }
    }
  },
  {
    version: "1.7.0",
    date: "2026-08-03",
    title: { pt: "Miracle 7.4 Update - Sistema de Fundição, Novas Picaretas & Balanceamento de Crafting", en: "Miracle 7.4 Update - Smelting System, New Picks & Crafting Rebalance" },
    changes: {
      added: {
        pt: [
          "Sistema de Fundição de Barras (Smelting): agora é possível fundir minérios em barras utilizando bacias de carvão acesas (coal basins). Converte automaticamente stacks inteiros de 5 em 5 minérios, com chance de sucesso e avanço de skill de forja.",
          "Novas receitas de fundição: Copper Bar (mult 3.0), Iron Bar (mult 2.5), Gold Bar (mult 2.0), Mythan Bar (mult 1.5) e Mystic Bar (mult 1.0).",
          "Golden Pick (Nova Picareta): quebra pedras de Tier 1 a 4 com chance de quebra de 1.8% e bônus de até +10% no alvo e +200% de drop.",
          "Armored War Bow: nova arma à distância craftada na bigorna (300 steels, 200 draconian steels, 100 hell steels, mult 0.08).",
          "10x Onyx Arrows: nova munição forjada com 10x arrows e 1x onyx fragment (mult 2.0).",
          "Novos Brasões (Crests): Copper, Iron, Gold, Mythan e Mystic Crests (5 barras cada, mult 1.0).",
          "Novas Pedras & Cristais: Earth Stone (5 natural soils), Frozen Stone (5 frozen ores), Onyx (10 onyx fragments), Convergence Crystal e Prismatic Crystal.",
          "Addons do Pescador: NPC Hoggle em Thais agora confecciona a Vara de Pesca (Fishing Rod) e o Cesto de Pesca (Basket)."
        ],
        en: [
          "Smelting System: ores can now be smelted into bars using active coal basins. Automatically converts ore stacks in batches of 5, scaling with Crafting skill and granting skill advancement.",
          "New smelting recipes: Copper Bar (mult 3.0), Iron Bar (mult 2.5), Gold Bar (mult 2.0), Mythan Bar (mult 1.5), and Mystic Bar (mult 1.0).",
          "Golden Pick (New Pick): mines Tier 1-4 stones with 1.8% break rate and up to +10% target break chance and +200% drop chance.",
          "Armored War Bow: new distance weapon crafted on anvil (300 steels, 200 draconian steels, 100 hell steels, mult 0.08).",
          "10x Onyx Arrows: new ammunition crafted with 10x arrows and 1x onyx fragment (mult 2.0).",
          "New Crests: Copper, Iron, Gold, Mythan, and Mystic Crests (5 bars each, mult 1.0).",
          "New Stones & Crystals: Earth Stone, Frozen Stone, Onyx, Convergence Crystal, and Prismatic Crystal.",
          "Fisherman Addons: NPC Hoggle in Thais now crafts the Fishing Rod and Fishing Basket addons."
        ]
      },
      changed: {
        pt: [
          "Rebalanceamento de Picaretas: Pick básica agora possui 0.2% de chance de quebra e dropa fragmentos em lava holes, ice holes e mossy stones.",
          "Modified Pick: chance de quebra ajustada para 0.6% e novos bônus para Tier 1 (+2.5% alvo, +50% drop).",
          "Enhanced Pick: chance de quebra reduzida de 1.5% para 1.4% com bônus expandidos até Tier 3.",
          "Receitas de Picaretas: agora consomem a picareta do nível anterior no sucesso.",
          "Machados de Corte: Refined Axe (mult 1 -> 2, draconian steel removido), Superior Axe (mult 0.8 -> 1.5), Masterwork Axe (mult 0.6 -> 1.0) e Grandmaster Axe (mult 0.4 -> 0.8, requer 3 gold bars).",
          "Fiery Stone: multiplicador aumentado de 0.5 para 1.0."
        ],
        en: [
          "Pick Rebalance: basic Pick now has 0.2% break chance and drops fragments from lava holes, ice holes and mossy stones.",
          "Modified Pick: break chance adjusted to 0.6% with Tier 1 bonuses (+2.5% target, +50% drop).",
          "Enhanced Pick: break chance reduced from 1.5% to 1.4% with bonuses up to Tier 3.",
          "Pick Recipes: now consume previous tier pick on success.",
          "Cutting Axes: Refined Axe (mult 1 -> 2), Superior Axe (mult 0.8 -> 1.5), Masterwork Axe (mult 0.6 -> 1.0), Grandmaster Axe (mult 0.4 -> 0.8, requires 3 gold bars).",
          "Fiery Stone: multiplier increased from 0.5 to 1.0."
        ]
      },
      removed: {
        pt: [
          "Tools Kit: não pode mais ser utilizado para mineração."
        ],
        en: [
          "Tools Kit: can no longer be used for mining."
        ]
      }
    }
  },
  {
    version: "1.5.5",
    date: "2026-04-13",
    title: { pt: "Miracle 7.4 Update - Balanceamento de Desmonte de Equipamentos (Breaking)", en: "Miracle 7.4 Update - Equipment Salvaging Rebalance (Breaking)" },
    changes: {
      added: {
        pt: [
          "Novos itens quebraveis na bigorna: Scythe (1 steel, 100% chance) e Dark Shield (5 steels).",
          "Inclusão de Studded Helmet (16% chance) e Legion Helmet (66% chance)."
        ],
        en: [
          "New breakable items on anvil: Scythe (1 steel, 100% chance) and Dark Shield (5 steels).",
          "Inclusion of Studded Helmet (16% chance) and Legion Helmet (66% chance)."
        ]
      },
      changed: {
        pt: [
          "Soldier Helmet: rendimento de desmonte ajustado de 6 steels para 1 steel.",
          "Scale Armor: rendimento ajustado de 8 para 6 steels.",
          "Chain Legs: rendimento ajustado de 1 para 2 steels.",
          "Wooden Shield: chance de extração de 1 steel ajustada de 82% para 41%.",
          "Copper Shield: chance de extração ajustada para 83% de 1 steel (anteriormente 4 steels).",
          "Hand Axe (33% chance, era 82%) e Axe comum (58% chance, era 82%)."
        ],
        en: [
          "Soldier Helmet: yield adjusted from 6 steels to 1 steel.",
          "Scale Armor: yield adjusted from 8 to 6 steels.",
          "Chain Legs: yield adjusted from 1 to 2 steels.",
          "Wooden Shield: steel extraction chance adjusted from 82% to 41%.",
          "Copper Shield: extraction chance adjusted to 83% of 1 steel (was 4 steels).",
          "Hand Axe (33% chance, was 82%) and regular Axe (58% chance, was 82%)."
        ]
      }
    }
  },
  {
    version: "1.6.0",
    date: "2026-11-13",
    title: { pt: "Miracle 7.4 Update - Expansão da Relic Box & Melchior Quest", en: "Miracle 7.4 Update - Relic Box Expansion & Melchior Quest" },
    changes: {
      added: {
        pt: [
          "Adicionados 2 novos slots para a Relic Box, expandindo a capacidade máxima para até 6 relíquias simultâneas.",
          "Nova missão com o sábio Melchior em Ankrahmun: agora o 1º e 2º slots da Relic Box podem ser abertos conversando com ele sobre 'notes'.",
          "Integração de 6 slots de relíquias e importador de builds atualizado no Build Maker."
        ],
        en: [
          "Added 2 new slots for the Relic Box, expanding the container capacity to up to 6 simultaneous relics.",
          "New quest path with sage Melchior in Ankrahmun: the 1st and 2nd Relic Box slots can now be unlocked by speaking to him about 'notes'.",
          "Integration of 6 relic slots and updated build importer in the Build Maker."
        ]
      },
      changed: {
        pt: [
          "Redução nos preços de abertura dos slots da Relic Box:",
          "• 5º slot: Reduzido de 40.000 para 30.000 gold (30k).",
          "• 6º slot: Reduzido de 115.000 para 60.000 gold (60k)."
        ],
        en: [
          "Price reductions to unlock the Relic Box slots:",
          "• 5th slot: Reduced from 40,000 to 30,000 gold (30k).",
          "• 6th slot: Reduced from 115,000 to 60,000 gold (60k)."
        ]
      }
    }
  },
  {
    version: "1.5.0",
    date: "2026-05-25",
    title: { pt: "Projeto Wiki v1.5.0 - Build Maker & Simulador de Caça", en: "Wiki Project v1.5.0 - Build Maker & Hunting Simulator" },
    changes: {
      added: {
        pt: [
          "Lançamento do Build Maker totalmente interativo com seleção de itens por slot e cálculo de atributos em tempo real.",
          "Presets Rápidos de Atributos categorizados por Vocação no Build Maker para agilizar o planejamento.",
          "Novo painel Simulador de Metas de Caça e Planejador Especial (Antiazar) na Calculadora de Mineração.",
          "Visualização categorizada do rendimento médio esperado por tipo de item (Solos, Fragmentos, Gemas) por picareta."
        ],
        en: [
          "Launch of the fully interactive Build Maker with slot-by-slot item selection and real-time attribute calculation.",
          "Quick Vocation-based Attribute Presets in the Build Maker to speed up planning.",
          "New Hunting Goal Simulator panel and Safe Pickaxe Planner (Bad Luck protection) in the Mining Calculator.",
          "Categorized visual breakdown of average expected yield by item type (Soils, Fragments, Gems) per pickaxe."
        ]
      },
      changed: {
        pt: [
          "Atualização completa das fórmulas de Mineração de acordo com o patch sutil do servidor.",
          "Layout responsivo aprimorado e polimento de fontes/espaçamento na ferramenta de Mineração."
        ],
        en: [
          "Complete update of Mining formulas according to the server's subtle patch.",
          "Improved responsive layout and fonts/spacing polish in the Mining tool."
        ]
      }
    }
  },
  {
    version: "1.4.0",
    date: "2026-04-14",
    title: { pt: "Projeto Wiki v1.4.0 - Search & Database", en: "Wiki Project v1.4.0 - Search & Database" },
    changes: {
      added: {
        pt: [
          "Sistema de Pesquisa Global com suporte a busca sem acentos e sugestões inteligentes.",
          "Integração total da Wiki de Itens com o sistema de busca.",
          "Redirecionamento inteligente: pesquisar palavras-chave (ex: 'pick') sugere ferramentas relacionadas.",
          "Navegação direta para versões específicas de Patch Notes a partir da Home."
        ],
        en: [
          "Global Search System with support for accent-insensitive search and smart suggestions.",
          "Full integration of Item Wiki with the search system.",
          "Smart redirection: searching keywords (e.g., 'pick') suggests related tools.",
          "Direct navigation to specific Patch Notes versions from the Home page."
        ]
      },
      changed: {
        pt: [
          "Polimento visual na seção de Wiki para melhor legibilidade.",
          "Otimização do seletor de atributos na calculadora."
        ],
        en: [
          "Visual polish in the Wiki section for better readability.",
          "Optimization of the attribute selector in the calculator."
        ]
      }
    }
  },
  {
    version: "1.3.3",
    date: "2026-04-14",
    title: { pt: "Projeto Wiki v1.3.3 - UX Refinement", en: "Wiki Project v1.3.3 - UX Refinement" },
    changes: {
      added: {
        pt: [
          "Suporte a scroll do mouse (roda) nos menus estilo Tambor.",
          "Efeito de profundidade 3D aprimorado nos seletores."
        ],
        en: [
          "Mouse wheel support in Drum-style menus.",
          "Enhanced 3D depth effect in selectors."
        ]
      },
      fixed: {
        pt: [
          "Correção de links quebrados na seção de Últimas Atualizações.",
          "Ajuste de responsividade em telas ultra-wide."
        ],
        en: [
          "Fixed broken links in the Latest Updates section.",
          "Responsiveness adjustment on ultra-wide screens."
        ]
      }
    }
  },
  {
    version: "1.3.2",
    date: "2026-04-14",
    title: { pt: "Projeto Wiki v1.3.2 - Horizontal Layout", en: "Wiki Project v1.3.2 - Horizontal Layout" },
    changes: {
      changed: {
        pt: [
          "Refatoração do Menu Tambor da Biblioteca para layout horizontal.",
          "Liberação de espaço horizontal para o conteúdo dos livros e mapas.",
          "Melhoria na organização visual da Livraria."
        ],
        en: [
          "Refactoring of the Library Drum Menu to a horizontal layout.",
          "Freeing up horizontal space for book content and maps.",
          "Improved visual organization of the Library."
        ]
      }
    }
  },
  {
    version: "1.3.1",
    date: "2026-04-14",
    title: { pt: "Projeto Wiki v1.3.1 - Library & Wiki", en: "Wiki Project v1.3.1 - Library & Wiki" },
    changes: {
      added: {
        pt: [
          "Novo sistema de navegação 'Drum Menu' (Tambor de Revólver) na Biblioteca.",
          "Wiki de Itens: Adicionado banco de dados de Capacetes (Helmets).",
          "Galeria de imagens e mapas para locais de livros na Biblioteca."
        ],
        en: [
          "New 'Drum Menu' navigation system in the Library.",
          "Item Wiki: Added Helmets database.",
          "Image gallery and maps for book locations in the Library."
        ]
      }
    }
  },
  {
    version: "1.3.0",
    date: "2026-04-14",
    title: { pt: "Projeto Wiki v1.3.0 - Hub Update", en: "Wiki Project v1.3.0 - Hub Update" },
    changes: {
      added: {
        pt: [
          "Nova Home Page estilo 'Hub' para melhor navegação entre ferramentas.",
          "Rastreador de localização do Rashid em tempo real no menu superior.",
          "Seção de 'Últimas Atualizações' e 'Ferramentas em Destaque' na Home.",
          "Explicação do sistema de prioridade de loot na Calculadora de Mineração."
        ],
        en: [
          "New 'Hub' style Home Page for better navigation between tools.",
          "Real-time Rashid location tracker in the top menu.",
          "'Latest Updates' and 'Featured Tools' sections on Home.",
          "Loot priority system explanation in the Mining Calculator."
        ]
      },
      changed: {
        pt: [
          "Melhoria nos campos numéricos: agora é possível apagar o valor completamente para digitar.",
          "Redesign visual do topo do site para acomodar informações rápidas.",
          "Otimização da navegação mobile."
        ],
        en: [
          "Improved numeric fields: it is now possible to clear the value completely to type.",
          "Visual redesign of the site header to accommodate quick info.",
          "Mobile navigation optimization."
        ]
      }
    }
  },
  {
    version: "1.2.1",
    date: "2026-04-13",
    title: { pt: "Projeto Wiki v1.2.1", en: "Wiki Project v1.2.1" },
    changes: {
      added: {
        pt: [
          "Campo de Preço Unitário na Calculadora de Mineração.",
          "Visualização de Buffs (Sucesso e Multiplicador) nas picaretas."
        ],
        en: [
          "Unit Price field in Mining Calculator.",
          "Buff visualization (Success and Multiplier) on pickaxes."
        ]
      },
      changed: {
        pt: [
          "Calculadora de Mineração desativada temporariamente aguardando novas fórmulas oficiais (GM Kanohn).",
          "Novo visual de resultados na Calculadora de Mineração.",
          "Correção das receitas de crafting das picaretas (Advanced e Enhanced)."
        ],
        en: [
          "Mining Calculator temporarily disabled awaiting new official formulas (GM Kanohn).",
          "New results visual in Mining Calculator.",
          "Corrected pickaxe crafting recipes (Advanced and Enhanced)."
        ]
      }
    }
  },
  {
    version: "1.2.0",
    date: "2026-04-13",
    title: { pt: "Projeto Wiki v1.2.0", en: "Wiki Project v1.2.0" },
    changes: {
      added: {
        pt: [
          "Atualização completa com o Patch do Servidor de 13/04.",
          "Novas relíquias adicionadas ao Crafting.",
          "Novos itens adicionados à Tabela de Breaking.",
          "Calculadora de Mineração atualizada com novos bônus de picaretas."
        ],
        en: [
          "Full update with Server Patch from 04/13.",
          "New relics added to Crafting.",
          "New items added to Breaking Table.",
          "Mining Calculator updated with new pickaxe bonuses."
        ]
      },
      changed: {
        pt: [
          "Receitas de Crafting e taxas de Breaking sincronizadas com o servidor.",
          "Melhoria na clareza de termos em todas as calculadoras."
        ],
        en: [
          "Crafting recipes and Breaking rates synchronized with the server.",
          "Improved term clarity across all calculators."
        ]
      }
    }
  },
  {
    version: "1.1.0",
    date: "2026-04-08",
    title: { pt: "Projeto Wiki v1.1.0", en: "Wiki Project v1.1.0" },
    changes: {
      added: {
        pt: [
          "Sistema de Patch Notes (Servidor e Projeto).",
          "Seção 'Mysteriando' (Livraria) para mistérios e livros.",
          "Calculadora de Atributos com suporte a Grand Arcane Orb."
        ],
        en: [
          "Patch Notes system (Server & Project).",
          "Library section (Mysteriando) for mysteries and books.",
          "Attribute Calculator with Grand Arcane Orb support."
        ]
      },
      fixed: {
        pt: [
          "Traduções e cores da Tabela de Quebra de Itens.",
          "Sincronização de idiomas em todas as abas."
        ],
        en: [
          "Translations and colors in the Item Breaking Table.",
          "Language synchronization across all tabs."
        ]
      }
    }
  },
  {
    version: "1.0.0",
    date: "2026-04-01",
    title: { pt: "Lançamento v1.0.0", en: "Launch v1.0.0" },
    changes: {
      added: {
        pt: [
          "Lançamento do Wiki Project Miracle 7.4.",
          "Calculadoras: Crafting, Skills, Bless & Morte.",
          "Mapa Interativo e Guia de Profissões.",
          "Suporte Multi-linguagem (PT/EN)."
        ],
        en: [
          "Miracle 7.4 Wiki Project Launch.",
          "Calculators: Crafting, Skills, Bless & Death.",
          "Interactive Map and Vocations Guide.",
          "Multi-language support (PT/EN)."
        ]
      }
    }
  }
];

export const SERVER_PATCH_NOTES: PatchNote[] = [
  {
    version: "25/05",
    date: "2026-05-25",
    title: { pt: "Update 25/05 (Ajuste na Mineração)", en: "Update 05/25 (Mining Balance adjustment)" },
    changes: {
      changed: {
        pt: [
          "Agora há uma chance de minerar qualquer recurso a cada tentativa de mineração (hit), mesmo sem quebrar a rocha por inteiro.",
          "Mais farm por picareta (~6.6 para cerca de 16 com 50 skill e Enhanced Pick com taxa 0.2). Menos pedras necessárias para obter recursos.",
          "Ajuste nos multiplicadores de skill para balanceamento:",
          "  - Solos e Minérios (Natural Soil, Frozen Ore, Glimmering Soils): mantidos em 0.20.",
          "  - Todos os tipos de fragmentos de metais: reduzidos de 0.20 para 0.15.",
          "  - Gemas de valor / Joias (Small Diamond, Sapphire, Ruby, Emerald, Amethyst): reduzidos de 0.20 para 0.08."
        ],
        en: [
          "Now you have a chance to mine anything on every attempt of mining even if it does not break the stone entirely.",
          "More farm per pickaxe (approx. 6.6 -> 16 items with 50 mining skill and Enhanced Pick with 0.2 skill rate bonus). Less stones needed to acquire resources.",
          "Reduced some resource skill multipliers to balance this change:",
          "  - Soils and ores (Natural Soil, Frozen Ore, Glimmering Soils): stays at 0.20.",
          "  - All kind of metal fragments: reduced from 0.20 to 0.15.",
          "  - Small Diamond, Sapphire, Ruby, Emerald, Amethyst: reduced from 0.20 to 0.08."
        ]
      }
    }
  },
  {
    version: "13/04",
    date: "2026-04-13",
    title: { pt: "Update 13/04", en: "Update 13/04" },
    changes: {
      added: {
        pt: [
          "Novas relíquias no Crafting: Spiritualist, Marksman, Sage e Guardian Gems.",
          "Yellow Shrine Stone adicionada à Mineração.",
          "Novos itens para Breaking: Scythe e Dark Shield.",
          "Great Axe adicionado como loot raro em Dwarf Tyrant e Khazdrak.",
          "Novas recompensas na Khazdrakar Quest (Eye of Aurum, Horned Helmet, etc)."
        ],
        en: [
          "New relics in Crafting: Spiritualist, Marksman, Sage, and Guardian Gems.",
          "Yellow Shrine Stone added to Mining.",
          "New items for Breaking: Scythe and Dark Shield.",
          "Great Axe added as rare loot from Dwarf Tyrant and Khazdrak.",
          "New rewards in Khazdrakar Quest (Eye of Aurum, Horned Helmet, etc)."
        ]
      },
      fixed: {
        pt: [
          "Altura das janelas de containers após relogin.",
          "Botão de lock no Bestiary Tracker.",
          "Atributo de destruição do Eye of Aurum.",
          "Uso do Lost Redemption Scroll."
        ],
        en: [
          "Container window height after relogin.",
          "Lock button on Bestiary Tracker window.",
          "Eye of Aurum destruction attribute.",
          "Lost Redemption Scroll usage."
        ]
      },
      changed: {
        pt: [
          "Removido exiva na VIP List.",
          "Picks superiores agora requerem profissão de minerador para quebrar pedras.",
          "Picks normais agora mineram apenas Lava Holes e Ice Lava Holes.",
          "Rework nos bônus e multiplicadores das picaretas (Modified, Advanced, Enhanced).",
          "Receitas de picaretas atualizadas (Advanced e Enhanced agora exigem Draconian Steels).",
          "Steel Bolt: Rate aumentado para 2.0 e removido custo de Natural Soil.",
          "Ajustes massivos na tabela de Breaking (Soldier Helmet, Scale Armor, etc).",
          "Level mínimo para área final da Khazdrakar Quest: 80 -> 100.",
          "Loot de Khazdrak aumentado em 150%."
        ],
        en: [
          "Removed exiva on VIP List.",
          "Superior picks now require mining profession to break mines.",
          "Normal picks can now only mine Lava Holes and Ice Lava Holes.",
          "Reworked pickaxe bonuses and multipliers (Modified, Advanced, Enhanced).",
          "Pickaxe recipes now require Draconian Steels.",
          "Steel Bolt: Rate increased to 2.0 and removed Natural Soil cost.",
          "Massive adjustments to Breaking table (Soldier Helmet, Scale Armor, etc).",
          "Minimum level for Khazdrakar Quest final area: 80 -> 100.",
          "Khazdrak loot increased by 150%."
        ]
      }
    }
  },
  {
    version: "06/04",
    date: "2026-04-06",
    title: { pt: "Update 06/04", en: "Update 06/04" },
    changes: {
      added: {
        pt: [
          "Mailbox em Khazdrakar.",
          "Novas magias: Ice Strike (exori glaci), Ice Wave (exevo glaci hur).",
          "Magias de Druid: Purification (utura sio), Mass Purification (utura mas res), Mass Growth (exevo mas vita).",
          "Quest 'Broken Amulet' em Rookgaard.",
          "Novo ícone para condições de cura.",
          "Opção de limpar Bestiary Tracker rapidamente."
        ],
        en: [
          "Mailbox on Khazdrakar.",
          "New spells: Ice Strike (exori glaci), Ice Wave (exevo glaci hur).",
          "Druid spells: Purification (utura sio), Mass Purification (utura mas res), Mass Growth (exevo mas vita).",
          "Added Broken Amulet quest on Rookgaard.",
          "A new icon for healing conditions has been added.",
          "Added an option to quickly clear the entire bestiary tracker."
        ]
      },
      fixed: {
        pt: [
          "Correções de mapa em Evil Catacombs e Hero Catacombs.",
          "Sincronização de criaturas entre floors.",
          "Bug no analyzer de exp/loot com valor 0.",
          "Offsets de outfits de Dwarf e animação da Giant Crystal Spider.",
          "Problema de visibilidade 'You can't see anything' acima do subsolo.",
          "Leech de vida/mana com chances baixas.",
          "Atributo Arrow Guard retrabalhado para proteção constante."
        ],
        en: [
          "Fixed map bugs in Evil Catacombs and Hero Catacombs.",
          "Fixed creature sync between floors.",
          "Fixed bug in exp/loot analyzers with 0 value.",
          "Fixed Dwarf outfit offsets and Giant Crystal Spider animation.",
          "Fixed 'you can't see anything' for floors above underground.",
          "Fixed life/mana leech with low chances.",
          "Arrow guard attribute reworked to always-on protection."
        ]
      },
      changed: {
        pt: [
          "Acesso às pontes de Nivandria e Nivora gate wall agora é exclusivo Premium.",
          "Bestiary Tracker limitado a 50 criaturas para otimização.",
          "Balanceamento: Giant Crystal Spider, Dark Wraith e Morgrothar.",
          "Spectral Shield (Classe 3 -> 4) e Blackened Charm (Mana Leech 10% -> 7%)."
        ],
        en: [
          "Only premium players can access Nivandria bridges and Nivora gate wall.",
          "Bestiary tracker limited to 50 creatures for optimization.",
          "Balance: Giant Crystal Spider, Dark Wraith, and Morgrothar.",
          "Spectral Shield (class 3 -> 4) and Blackened Charm (mana leech 10% -> 7%)."
        ]
      }
    }
  },
  {
    version: "26/03",
    date: "2026-03-26",
    title: { pt: "Patch Notes 26/03", en: "Patch Notes 26/03" },
    changes: {
      added: {
        pt: [
          "Slots 1 e 2 da Relic Box liberados via quest com NPC Melchior em Ankrahmun."
        ],
        en: [
          "First and second slots of relic box opened via quest with Melchior in Ankrahmun."
        ]
      },
      fixed: {
        pt: [
          "Breaking de itens no crafting após o update.",
          "Bug visual 'You can't see anything' em casos específicos.",
          "Uso de 'useWith' na battle list.",
          "Relíquias que permaneciam equipadas com 0 slots."
        ],
        en: [
          "Fixed breaking items on crafting after update.",
          "Fixed 'You can't see anything' in specific cases.",
          "Fixed useWith on battle list.",
          "Fixed relics that remained equipped with 0 slots."
        ]
      },
      changed: {
        pt: [
          "Aumento de 45% no dano da runa Envenom.",
          "Ajustes em Light Magic Missile (5x -> 10x cargas) e Fireball (3x -> 5x cargas)."
        ],
        en: [
          "Increased Envenom damage by around 45%.",
          "Light magic missile (5x -> 10x charges) and Fireball (3x -> 5x charges)."
        ]
      }
    }
  },
  {
    version: "25/03",
    date: "2026-03-25",
    title: { pt: "Update 25/03", en: "Update 25/03" },
    changes: {
      added: {
        pt: [
          "Novos outfits na Store: Dwarf Smith, Reaver, Lord, Cavebomb, Lost Berserker e Enslaved Dwarf.",
          "Skinning Pouch adicionada à Store.",
          "Sistema de Breaking expandido para espadas, clubs, arcos, elmos, armaduras, etc.",
          "Novas magias: Summon Call (exani res) e Conjure Frost Magic Missile (adori glaci)."
        ],
        en: [
          "New outfits in Store: Dwarf Smith, Reaver, Lord, Cavebomb, Lost Berserker, and Enslaved Dwarf.",
          "Skinning pouch added to Store.",
          "Breaking system expanded to swords, clubs, bows, helmets, armors, etc.",
          "New spells: Summon Call (exani res) and Conjure Frost Magic Missile (adori glaci)."
        ]
      },
      fixed: {
        pt: [
          "Otimização massiva de performance do cliente (config.otml).",
          "Design da VIP List similar ao 7.4 vanilla.",
          "Fórmula melee revisada (removido dano mínimo).",
          "Bosses não podem mais ser puxados com corda (rope)."
        ],
        en: [
          "Massive client performance optimization (config.otml).",
          "VIP list design similar to 7.4 vanilla.",
          "Melee formula reviewed (removed minimum damage).",
          "Bosses can no longer be roped."
        ]
      },
      changed: {
        pt: [
          "Rework em diversos respawns: Zinjara, Khazdrakar, Evil Catacombs, Scarabs e Kraglins.",
          "Mudança na tabela de exp após level 210 (+1% -> +0.2% por level).",
          "Ajustes em NPCs: Rashid e Nah'Bob (novos itens e preços).",
          "Redução de 5-10% no valor de venda de itens comuns em NPCs."
        ],
        en: [
          "Reworked several spawns: Zinjara, Khazdrakar, Evil Catacombs, Scarabs, and Kraglins.",
          "Exp table change after level 210 (+1% -> +0.2% per level).",
          "NPC adjustments: Rashid and Nah'Bob (new items and prices).",
          "Reduced sell value of common items by 5-10%."
        ]
      }
    }
  }
];
