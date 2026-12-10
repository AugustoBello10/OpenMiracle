# Documentação Oficial de Update — Major Update Part 1 + Hotfixes (09/12 e 10/12)

- **Data de Consolidação:** 10/12/2026
- **Branch de Execução:** `update/2026-12-10-major-update-part-1`
- **Fontes Consolidadas:**
  1. `Major Update - Part 1` (Dezembro/2026)
  2. `Patch Notes 09/12` (Hotfix)
  3. `Patch Notes 10/12` (Hotfix)

---

## 1. Reconciliação de Hotfixes (Estado Vigente em 10/12/2026)

| Sistema | Mudança Original (Major Update Part 1) | Ajuste / Reversão nos Hotfixes | Estado Vigente |
| :--- | :--- | :--- | :--- |
| **Monster AI** | Recálculo após 3 SQMs, desvio de fields, delay ajustado | **REVERTIDO em 09/12** | Registrado apenas no histórico de Patch Notes; **não ativo** na Wiki. |
| **Fiery Stone (Selados)** | Destruía o selo para gerar *Pulverized Ores* | **ALTERADO em 10/12** | Apenas quebra o selo; **não** gera mais *Pulverized Ores*. |
| **Djinn's Lamp** | 1h por uso no slot da Relic Box (300 gp) | **MELHORADO em 09/12** | Acumula tempo no slot até o limite de **10 horas**. |
| **Relic Box (Interação)** | Comportamento de container tradicional | **MELHORADO em 09/12** | Relíquias podem ser equipadas/desequipadas via **"use"** no inventário/backpack; tempo do slot não consome em PZ. |
| **Classes de 7 Itens** | Dwarven Axe, Frozen Boots, Crystal Mace, Heavy Mace, War Bow, Djinn Blade, Demon Legs perderam 1 classe | **CORRIGIDO em 09/12** | Classes restauradas ao valor oficial original. |
| **Rookgaard** | — | **ADICIONADO em 09/12** | Gold Converter `500 -> 200 gp`; NPC Lily vende Dust Converter, Charm Vessel e Unbound Rune (Oracle/Gatekeeper bloqueia ida à Main carregando Charm Vessel); aluguel de lands em Rook reduzido em 90% (10% do original por SQM). |

---

## 2. Itens em Aberto (Aguardando Publicação Oficial da Wiki do Miracle)

> Aviso do Patch 10/12: *"The wiki will be updated with the latest major update informations in about 1-2 days, stay tuned!"*

Nenhum dado abaixo foi ou será inventado:
1. **Pure Energies (Bônus e Preços):** Coeficientes numéricos exatos de dano de `Pure Energy`, `Intense Pure Energy` e `Concentrated Pure Energy` e preços no NPC Alexander.
2. **Charms (Custos por Nível):** Tabela de custos de upgrade (Charm Points / Boss Points) e custo base de carga por nível.
3. **Relic Box (Slots 7 e 8):** Quests específicas para os 2 últimos slots (*"Other quests may unlock the last two slots"*).
4. **Boss Nefaris:** HP, experiência e tabela de loot oficiais.

*(Confirmado diretamente em 10/12/2026: percentuais base de `Attribution` — `10%/8%/6%` — e o bônus `+50%` do Grand Arcane Orb permaneceram inalterados; nova fórmula $P_{\text{sucesso}} = \max(\text{Tier 1 disponível})$ implementada na Calculadora de Atributos.)*

---

## 3. Resumo Categorizado das Mudanças Vigentes

### 3.1 Blessings & Arcane Guardian
- **Arcane Guardian Bless:** Custo `min(level², 200 * level)`. Duração consumida apenas fora de PZ **e** com pelo menos 1 equipamento com atributos equipado.
- **Bless Tome:** Preço `25.000 -> 10.000 gp`. Voltou a funcionar como relíquia (`0.5x` consumo de energia de slot).
- **Refund System:** Blessings ativas são convertidas em **Redemption Seal**; tempo de Arcane Guardian reembolsado é somado ao tempo restante atual.

### 3.2 Profissões (Mining, Crafting, Alchemy)
- **Mining (Break Rates invertidas):**
  - Pick: `0.2% -> 1.8%`
  - Modified Pick: `0.6% -> 1.4%`
  - Advanced Pick: `1.0%` (mantida)
  - Enhanced Pick: `1.4% -> 0.6%`
  - Golden Pick: `1.8% -> 0.2%`
- **Crafting:**
  - Receita de fabricar `Onyx` (`10 Onyx Fragments -> 1 Onyx`) removida. `Onyx Fragments` agora são exclusivos para `Onyx Arrows`.
  - `Onyx` continua como ingrediente nas 6 receitas de Mystic Runes, mas agora é **consumida tanto em sucesso quanto em falha**.
  - `Convergence Crystal` e `Prismatic Crystal` deixam de exigir crafting (transformação direta usando Shiny Stone em Crystal Reagent / Prismatic Stone em Rare Crystal).
- **Alchemy:**
  - `Gold Converter`: sucesso `10% -> 100%`, preço `500 -> 200 gp`, peso `10 oz -> 5 oz`, `20 cargas`, cooldown `60s` entre skill tries.
  - `Enchantment Crystals` (`Spark`, `Lightning`, `Inferno` + novo `Shadow Crystal` de Corrupted): chance fixa de `30%` em training weapons (`3%` em Training Spears), independente de Alchemy Skill; em caso de falha só a arma é destruída (cristal preservado); summons 100% com duração de 1h.
  - `Rune Crucible` (drop de Elite): dobra cargas de runas com **100% de chance**, exigindo Alchemy Skill mínima e quantidade específica de Pure Energies (28 runas oficiais).
  - `Pure Energies` (`Pure`, `Intense`, `Concentrated`) no NPC Alexander + `Mystic Bag` (selada → 3 cargas de Unbound Rune → dá Mystic Rune aleatória + bag utilizável de 8 slots com integridade para Pure Energies no arrow slot).

### 3.3 Relic Box (8 Slots) & Relíquias
- **Total de 8 slots** com estados `Locked`, `Disabled` e `Awakened`.
- **6 Quests confirmadas:** Notes of Melchior, Djinn War, Queen of the Banshee, Annihilator, Ancient Tombs, Khazdrakaar (+ 2 futuros slots).
- **Djinn's Lamp:** NPCs Gabel/Malor (pós Djinn War), `100 gp`, `10 cargas`, `300 gp` por uso = `1h`, acumula até `10h`.
- **Relíquias atualizadas:** Sage Gem (`+3` melee, `60min`), Marksman Gem (`+3` dist, `60min`), Guardian Gem (`+3` shield, `60min`), Spiritualist Gem (`60min`), Ancestral Spirit Ring (`+3` ML, mana regen `1/18s`), Bless Tome (`0.5x` consumo, `10k`), Radiance Lamp (`0.25x` consumo), Golden Cheese (`-5s` respawn), Nightmare Horn (apenas Rare/Very Rare).

### 3.4 Training Weapons
- Unificação de `Training Rods` em `Training Wands` (apenas Training Wands permanecem).
- `Training Wand`: `5 atk` melee, blood hit = `1` mana gasta; `Enchanted` (`Spark`, `Lightning`, `Inferno`): `20 atk` melee, blood hit = `1` mana gasta + restaura `1` mana; dano baseado em Magic Level.
- Cargas Shadow: Sword/Axe/Club/Spear `21600 -> 14400`; Shield `43200 -> 28800`; Wand `14400 -> 10800`.

### 3.5 Exaltation Forge & Attribution
- **Fusion downgrade:** Class 2 `40%`, Class 3 `30%`, Class 4 `20%`, Class 5 `10%`.
- **Transcendence:** `30min -> 20h` (equipada fora de PZ); novos custos Tier 1 a Tier 7.
- **Convergence:** Novos custos Class 4 e Class 5; Convergence Crystal usado direto no Exaltation Chest.
- **Geral:** Exaltation Chest sai da Store → NPC A Sweaty Cyclops; Dust Converter `1000 -> 500 gp`; Slivers `10 -> 5` (conversível via Dust Converter); Crystal Reagents & Gems em NPCs de joias; processo volta a usar Crystal Reagent no Exaltation Chest.
- **Attribution:** Encantar equipado; drops com atributos vêm selados (borda vermelha) → `Unbound Rune` (5 cargas, NPC Alexander / Lily, consome cargas = classe); Fiery Stone apenas quebra o selo (Patch 10/12); Arcane Orb `1000 -> 1500 gp`.

### 3.6 Bestiary (Corrupted), Bosstiary, Charms & Monstros
- **Corrupted + Charm Vessel (NPC Alexander / Lily):** 11 faixas de energia (Class 0 Tiny `0-1` até Class 10 Ultimate `9-10`).
- **Bosstiary:** Boss Points, cooldown 24h por variante, Elite Bosses.
- **Charms Rework:** Upgrades com Charm/Boss Points, sem custo de assign/remove, custo único de carga sem multiplicar por level, aplicáveis em bosses, 5 categorias (`1 Off / 1 Def / 1 Sup / 2 Attr / 4 Pass`), 21 novos charms, Charm Restore & slots nos Temple NPCs (`charm`, `restore`, `slot`).
- **Monstros & Bosses:** Zoralurk sem limite diário, sacrifício de `Demon's Heart`, novo boss `Nefaris` junto, +~45% HP/exp/loot; Demon ganha `Demonic Essence`; Morgrothar perde `Warlord Sword`; Infernalist perde `Evil Crossbow` (+~35% loot); Khazdrak leve buff em `Great Axe`/raros; Dwarf Tyrant perde `Great Axe`.

---

## 4. Checklist de Execução por Bloco

- [x] **Bloco 0:** Branch de segurança + documentação datada + atualização de `MIRACLE_GAME_KNOWLEDGE.md`
- [x] **Bloco 1:** Blessings & Arcane Guardian (`formulas.ts`, `ArcaneGuardianCalculator.tsx`, `BlessCalculator.tsx`)
- [x] **Bloco 2:** Mining, Crafting & Alchemy (`MiningCalculator.tsx`, `CraftingCalculator.tsx`, `wikiData.ts`, `alchemy.ts`, `AlchemyCalculator.tsx`, `ProfessionsGuideView.tsx`, `translations.ts`)
- [x] **Bloco 3:** Relic Box 8 slots & Build Maker (`build.ts`, `buildImporter.ts`, `BuildMakerView.tsx`, `buildItems.ts`, `CustomSystemsView.tsx`)
- [x] **Bloco 4:** Training Weapons & Skill Calculator (`formulas.ts`, `items.json`, `ItemsWikiView.tsx`, `CustomSystemsView.tsx`)
- [x] **Bloco 5:** Exaltation Forge, Attribution & Player Shop (`CustomSystemsView.tsx`, `App.tsx`)
- [x] **Bloco 6:** Bestiary Corrupted, Bosstiary, Charms & Ajustes de Bosses/Loot (`CustomSystemsView.tsx`)
- [x] **Bloco 7:** Patch Notes (`patchNotes.ts`), Proteções (`validate_items_integrity.cjs`), Build & Validação Visual
