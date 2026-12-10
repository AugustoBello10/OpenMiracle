# Miracle 7.4 — Base de Conhecimento Oficial do Jogo (Game Lore & Mechanics)

> **AVISO OBRIGATÓRIO PARA AGENTES DE IA E DESENVOLVEDORES:**
> Este documento contém os fatos, mecânicas e regras confirmadas do servidor **Miracle 7.4** (atualizado em **10/12/2026** com o *Major Update - Part 1* e os *Hotfixes de 09/12 e 10/12*).
> **NUNCA invente ou presuma regras baseadas no Tibia Global ou outros OTServers.** O que não estiver explicitamente neste documento ou confirmado em arquivos do jogo deve ser questionado ao usuário antes de ser publicado.

---

## 1. Relic Box (Caixa de Relíquias — Rework 10/12/2026)
* **Capacidade Máxima:** **8 slots exclusivos** (`relic-1` até `relic-8`), funcionando como um container tradicional no client. Dar *look* na Relic Box mostra a quantidade de slots desbloqueados e despertados (*unlocked* e *awakened*).
* **Regra de Unicidade:** O jogador só pode equipar **uma relíquia de cada tipo** por vez (proibido duplicar bônus).
* **Interação (Patch 09/12):** Relíquias podem ser equipadas e desequipadas usando **"use"** diretamente na relíquia se ela estiver no inventário ou backpack.
* **Estados dos Slots:**
  - **Locked (Bloqueado):** Ainda não desbloqueado permanentemente; não pode ser despertado.
  - **Disabled (Desativado):** Desbloqueado permanentemente via quest, mas aguardando ser despertado.
  - **Awakened (Despertado):** Ativo para uso por tempo limitado. Cada slot tem seu **próprio timer independente**, consumido **apenas enquanto há uma relíquia equipada naquele slot e o personagem está fora de Protection Zone (PZ)**. Dar *look* no slot mostra o tempo restante.
* **Desbloqueio Permanente dos 8 Slots (Quests):**
  1. *The Notes of Melchior* (Ankrahmun — falar `hi` e `notes` ao sábio cego Melchior)
  2. *The Djinn War Quest*
  3. *The Queen of the Banshee Quest*
  4. *The Annihilator Quest*
  5. *The Ancient Tombs Quest*
  6. *The Khazdrakaar Quest*
  7. e 8. *Duas quests futuras/adicionais desbloqueiam os dois últimos slots.*
* **Despertar e Renovar Slots (Djinn's Lamp):**
  - **Djinn's Lamp:** Item com **10 cargas**, comprado por **100 gold** nos NPCs **Gabel** e **Malor** após completar *The Djinn War Quest* (jogadores com acesso podem comprar para outros).
  - **Uso:** Cada carga desperta um slot *Disabled* (ou renova um *Awakened*) por **1 hora** ao custo fixo de **300 gold** por uso, independente de quantos slots estejam abertos.
  - **Acúmulo (Patch 09/12):** O tempo de cada slot pode ser acumulado até o máximo de **10 horas**.
* **Multiplicadores de Consumo & Relíquias Atualizadas (10/12/2026):**
  - **Sage Gem:** +3 melee skill (antes +2), 60 min de duração (antes 30 min).
  - **Marksman Gem:** +3 distance skill (antes +2), 60 min de duração (antes 30 min).
  - **Guardian Gem:** +3 shielding skill (antes +2), 60 min de duração (antes 30 min).
  - **Spiritualist Gem:** 60 min de duração (antes 30 min).
  - **Ancestral Spirit Ring:** +3 Magic Level (antes +1), regeneração de mana `1/18s` (antes `1/36s`).
  - **Bless Tome:** Voltou a funcionar como relíquia. Multiplicador **0.5x** de consumo de energia de slot (consome 50% menos, dobrando a duração do slot). Preço reduzido de `25.000` para **10.000 gold**.
  - **Radiance Lamp:** Multiplicador **0.25x** de consumo de energia de slot (consome 75% menos, quadruplicando a duração do slot).
  - **Golden Cheese:** Efeito reformulado — reduz o tempo de respawn das criaturas derrotadas em **5 segundos**.
  - **Nightmare Horn:** Aplica-se exclusivamente a loot classificado como **Rare** e **Very Rare**.

---

## 2. Armas de Treino (Training Weapons — Atualizado 10/12/2026)
* **NÃO EXISTE DUMMY AUTOMATIZADO:** No Miracle 7.4 **NÃO existem bonecos de treino (dummies) com ataque contínuo automático**.
* **Mecânica Real:** Armas equipadas na mão e usadas em combate normal de treino contra criaturas.
* **Unificação de Wands/Rods:** *Training Wands* e *Training Rods* foram unificadas — permanecem apenas **Training Wands** no jogo.
  - **Training Wand (Regular):** `5` de ataque, realiza ataques melee; treino de Magic Level segue a mecânica tradicional baseada em *blood hits* (concedendo `1` mana gasta por blood hit).
  - **Enchanted Training Wands (Spark, Lightning, Inferno):** `20` de ataque, ataques melee, concedem `1` mana gasta e restauram `1` ponto de mana por *blood hit*.
  - A fórmula de dano das Training Wands usa **Magic Level** em vez de combat skills.
* **Redução de Intervalo de Ataque:**
  - **Regular:** 0% | **Spark:** -10% | **Lightning:** -15% | **Inferno:** -20% | **Shadow:** -20%
* **Cargas Shadow Atualizadas (10/12/2026):**
  - **Shadow Training Sword / Axe / Club / Spear:** **14.400 cargas** *(reduzido de 21.600)*
  - **Shadow Training Shield:** **28.800 cargas** *(reduzido de 43.200)*
  - **Shadow Training Wand:** **10.800 cargas** *(reduzido de 14.400)*
* **Onde Conseguir:** Versões base vendidas pelo NPC Sam em Thais (**NÃO** vendidas na Store).

---

## 3. Bed Maker & Regeneração em Cama
* **Requisitos:** Premium Account obrigatória; máximo de **2 personagens dormindo simultaneamente por conta**.
* **Mana & Tempo:** Máximo **200 de mana** por ciclo (`1 MP/min` = `200 min` = **3h20m**).
* **Alimentação (Multiplicador 5x):** Comer até **39m59s** de food ($39\text{m}59\text{s} \times 5 \approx 200\text{ min}$).
* **Ciclo Ideal:** Logar a cada **3h20m**, gastar mana fazendo runas, comer até **39m59s**, dormir e deslogar.

---

## 4. Player Shop (Mercado Offline / Idle Shop — Atualizado 10/12/2026)
* **Licença:** Requer **Private Store Document** (Store in-game por **10 Miracle Points**), duração de **48 horas contínuas**.
* **Localização Obrigatória:** OBRIGATÓRIO estar dentro de **Protection Zone (PZ)** real (**praças comuns NÃO são PZ**). Todos os **8 SQMs ao redor** devem estar vazios.
* **Taxa de Transação (Fee):** O servidor retém **5% do valor** de cada item vendido. **O antigo teto de 500 gold de taxa foi REMOVIDO em 10/12/2026.**
* **Multi-clienting:** Proibido logar outro personagem da mesma conta enquanto um estiver em *Idle Shop*.
* **Server Save:** Reseta lojas ativas; basta relogar e abrir novamente (*Open Shop*).
* **Restrição (10/12/2026):** *Furniture Kits* com duração ou integridade inferior à original não podem ser listados para venda.

---

## 5. Atributos, Selos, Encantamento & Arcane Guardian (Atualizado 10/12/2026)
* **Encantamento Equipado:** Equipamentos agora podem ser encantados **diretamente enquanto equipados no inventário**.
* **Equipamentos Selados (Red Frame):**
  - Equipamentos com atributos dropados por monstros agora vêm em **estado selado** (identificado por uma borda vermelha).
  - É necessária uma **Unbound Rune** (5 cargas, vendida no NPC **Alexander** em Edron e na NPC **Lily** em Rookgaard) para quebrar o selo e revelar os atributos.
  - **Custo de cargas:** Proporcional à classificação do equipamento (Classe 1 = 1 carga, Classe 2 = 2 cargas, ..., Classe 5 = 5 cargas).
  - Quebrar o selo garante **pelo menos 1 atributo**, podendo revelar mais atributos até o limite da classe.
  - Itens selados não podem receber Mystic Runes. Usar uma **Fiery Stone** em um item selado **apenas quebra o selo** *(Patch 10/12: não gera mais Pulverized Ores)*.
* **Fórmula & Arcane Orbs (Confirmado 10/12/2026):**
  - Preço do **Arcane Orb** (NPC Alexander): **1.500 gold** *(aumentado de 1.000 gold)*.
  - Percentuais base (`ATTRIBUTE_CHANCES`: `10%`, `8%`, `6%` no Nível 1) e multiplicador do **Grand Arcane Orb** (`+50%` = `1.5x`) **permaneceram inalterados**.
  - **Nova Fórmula de Sucesso:** O encantamento agora tem sucesso sempre que **ao menos um atributo ainda disponível no item possuir um nível elegível na rolagem** (eliminando a antiga média). Assim, $P_{\text{sucesso}}(\text{base}) = \max_{a \in A_{\text{disponíveis}}} P(a, \text{Nível } 1)$ e $P_{\text{sucesso}}(\text{Grand}) = 1.5 \times P_{\text{sucesso}}(\text{base})$.
* **Arcane Guardian Bless (6ª Bênção — Proteção contra 20% de perda de atributo na morte):**
  - Comprada com NPC Humphrey (Carlin) ou Eremo.
  - **Novo Custo (10/12/2026):** Calculado por $\text{level}^2$, com teto máximo de $200 \times \text{level}$ (`min(level², 200 * level)`).
  - **Consumo de Duração:** Consumida **apenas fora de PZ e enquanto houver pelo menos 1 equipamento com atributos equipado**.
  - **Refund System:** Em reembolsos, blessings ativas viram **Redemption Seal** e a duração de Arcane Guardian reembolsada é somada ao tempo restante atual.

---

## 6. Mitigação & Proteções
* **Mitigação não é flat:** Composta por **Chance de Ativação (%)** e **Valor de Redução (%)**.
* Entra com probabilidade $P = \text{Chance}\%$, impacto médio esperado $E[\text{Mit}] = \text{Chance} \times \text{Redução}$.

---

## 7. Exaltation Forge (Rework 10/12/2026)
* **Classificação de Itens:** Estritamente **Classe 1 até Classe 5** (máximo Classe 5).
* **Fusion — Novas Chances de Downgrade por Classe:**
  - Classe 2: `50% -> 40%` | Classe 3: `50% -> 30%` | Classe 4: `50% -> 20%` | Classe 5: `50% -> 10%`.
* **Transcendence:**
  - Duração aumentada de `30 minutos` para **20 horas** (consumida apenas com item equipado fora de PZ).
  - **Novos Custos:**
    - Tier 1: `1x small mineral` *(antes 3)*
    - Tier 2: `2x small minerals, 1x exalted core` *(antes 5 / 2)*
    - Tier 3: `3x small minerals, 1x exalted core` *(antes 7 / 3)*
    - Tier 4: `4x small minerals, 1x exalted core` *(antes 9 / 4)*
    - Tier 5: `5x small minerals, 1x exalted core` *(antes 12 / 5)*
    - Tier 6: `6x small minerals, 1x exalted core` *(antes 18 / 6)*
    - Tier 7: `7x small minerals, 1x exalted core` *(antes 25 / 7)*
* **Convergence (Transferência de Tier):**
  - **Classe 4:** T2→1 `250k` *(antes 1kk)*; T3→2 `500k + 1 core` *(antes 2kk + 2)*; T4→3 `750k + 1 core` *(antes 3kk + 3)*.
  - **Classe 5:** T2→1 `500k + 1 core` *(antes 2kk + 2)*; T3→2 `1kk + 1 core` *(antes 4kk + 3)*; T4→3 `2kk + 1 core` *(antes 6kk + 4)*; T5→4 `4kk + 1 core` *(antes 8kk + 5)*; T6→5 `8kk + 1 core` *(antes 15kk + 10)*; T7→6 `16kk + 1 core` *(antes 30kk + 20)*.
  - Para fazer Convergence, usar o **Convergence Crystal** diretamente no **Exaltation Chest** (em vez de colocá-lo dentro).
* **Mudanças Gerais:**
  - **Exaltation Chest** removida da Store e vendida pelo NPC **A Sweaty Cyclops**.
  - Processo de forja voltou ao formato original: usar **Crystal Reagent** no **Exaltation Chest** com os itens/materiais dentro.
  - **Crystal Reagents** e Gems (Red, Blue, Violet, Green, Yellow, Black, Rainbow) adicionados a NPCs de joias.
  - **Dust Converter:** `1.000 -> 500 gold` (também vendido na NPC Lily em Rookgaard).
  - **Slivers para Exalted Core:** `10 -> 5 slivers`, agora também conversível via **Dust Converter**.
  - **Shiny Stones** usadas direto em Crystal Reagents → **Convergence Crystal** (sem crafting).
  - **Prismatic Stones** usadas direto em Rare Crystals → **Prismatic Crystal** (sem crafting).

---

## 8. Bestiary (Corrupted), Bosstiary & Charms (Rework 10/12/2026)
* **Criaturas Corrupted & Charm Vessel:**
  - Após completar o Bestiary de uma criatura, versões **Corrupted** dela podem aparecer nas hunts.
  - Ao morrerem, deixam cadáveres imbuídos de energia corrompida por curto período. Use o **Charm Vessel** (NPC **Alexander** ou **Lily** em Rookgaard; Oracle/Gatekeeper bloqueia passagem de Rook para Main carregando Charm Vessel) para selar essa energia.
  - Qualquer personagem pode usar o Charm Vessel selado para ganhar **Charm Points** permanentes conforme a classe da criatura:
    - Class 0 (Tiny): `0-1` | Class 1 (Faint): `1` | Class 2 (Minor): `1-2` | Class 3 (Moderate): `2-3` | Class 4 (Strong): `3-4` | Class 5 (Powerful): `4-5` | Class 6 (Immense): `5-6` | Class 7 (Overwhelming): `6-7` | Class 8 (Boundless): `7-8` | Class 9 (Supreme): `8-9` | Class 10 (Ultimate): `9-10`.
* **Bosstiary:**
  - Derrotar bosses progride no Bosstiary e gera **Boss Points** (cooldown de **24h** por variante — Normal, Elite, etc. — sem afetar kill count nem estágios de progressão, que também concedem Boss Points extras).
  - Bosses podem spawnar como variantes **Elite**, com estágios próprios no Bosstiary.
* **Charms Rework:**
  - Upgrades usando **Charm Points** e **Boss Points**; sem custo de assign/remove; custo único de recarga (sem multiplicar pelo level); atribuíveis a **bosses**.
  - **5 Categorias e Limites por Criatura:** até **1 Offensive**, **1 Defensive**, **1 Support**, **2 Attribute** e **4 Passive**.
  - **Charm Breaker** renomeado para **Charm Restore**. *Charm Restore* e *Charm Expansion Scrolls* saíram da Store → agora disponíveis nos **Temple NPCs** por gold via palavras-chave `'charm'`, `'restore'` ou `'slot'`.
  - **21 Novos Charms:** Fortitude (+2% phys), Ember Guard (+2% fire), Venom Seal (+2% poison), Static Void (+2% energy), Icebound (+2% ice), Soulkeeper (+2% death), Challenge (5% challenge), Mind Break (5% switch target), Ressonance (+2% crit spell chance), Overcharge (+10% crit spell dmg), Precision (+3% hit chance), Momentum (+3% momentum), Scavenge (+30% skinning), Preservation (protege perda de eq na morte pela criatura sem red skull), Loot (+5% Very Rare), Wisdom (+2% exp), Primal Call (+100% Elite), Spark Draw (+100% Elite 1), Lightning Draw (+100% Elite 2), Infernal Draw (+100% Elite 3), Corruption Draw (+100% Corrupted).

---

## 9. Profissões & Mestres (Atualizado 10/12/2026)
* **Diálogo Universal:** `hi` → `profession` → `yes` (taxa 20k + skill mínimo).
* **NPC Hoggle (Mestre Pescador):** Sul de Thais (`x: 32537, y: 32143, z: 6`). Addon 1: 1 Iron Hammer, 200 Scarab Pincers, 200 Bone Tails + 25k. Addon 2: 1 Basket, 300 Cobra Tongues + 25k. *(Produtos de criatura são obtidos exclusivamente via **Skinning**, NUNCA drop normal).*
* **Alchemy (Rework 10/12/2026):**
  - **Gold Converter:** Sucesso **100%** *(antes 10%)*, preço **200 gold** *(antes 500; também em Rookgaard)*, peso **5 oz** *(antes 10 oz)*, **20 cargas**, cooldown de **60s** entre skill tries.
  - **Enchantment Crystals (`Spark`, `Lightning`, `Inferno` + `Shadow Crystal`):**
    - Podem transformar criaturas e bosses em variantes Elite (Shadow Crystal encanta Shadow Training Weapons e invoca criaturas Corrupted).
    - Chance padronizada em **30%** para training weapons (**3%** para Training Spears), **não influenciada por Alchemy Skill**. Em caso de falha, só a arma quebra (cristal preservado). Training Spears permitem múltiplas tentativas com 1 cristal na stack.
    - Summons/criaturas: **100%** de chance, duração de **1 hora**.
  - **Pure Energies & Mystic Bag:**
    - `Pure Energy`, `Intense Pure Energy` e `Concentrated Pure Energy` (NPC Alexander) aumentam o dano de runas (bônus base + multiplicador de Alchemy Skill aplicado após a fórmula original), equipadas no arrow slot ou dentro de uma **Mystic Bag** no arrow slot (consumidas ao usar a runa).
    - **Mystic Bag:** Dropada selada → requer **3 cargas de Unbound Rune** → entrega 1 Mystic Rune aleatória e vira container de **8 slots** com integridade para guardar Pure Energies (ao chegar a 0%, quebra e move conteúdo para a main backpack).
  - **Rune Crucible (drop de Elite):** Dobra cargas de runas com **100% de chance**, exigindo Alchemy Skill mínima e Pure Energies (28 runas oficiais, incluindo *Frost Magic Missile* Skill 40 / 15 PE até *Paralyze* Skill 60 / 100 PE).
* **Crafting (Atualizado 10/12/2026):**
  - **Onyx não pode mais ser craftada.** *Onyx Fragments* servem exclusivamente para craftar **10x Onyx Arrows**.
  - **Onyx** continua sendo ingrediente das 6 **Mystic Runes**, porém agora é **consumida tanto em sucesso quanto em falha**.
  - **Convergence Crystal** e **Prismatic Crystal** não exigem mais crafting (uso direto de Shiny/Prismatic Stones nos cristais).
  - **Smelting em Coal Basins:** Copper (mult 3.0), Iron (2.5), Gold (2.0), Mythan (1.5), Mystic (1.0) — lotes de 5 minérios.
  - **Desmonte (Breaking 13/04/2026):** Mantido conforme tabela oficial.
* **Mineração & Picaretas (Rebalanceamento 10/12/2026):**
  - **Tools Kit:** Proibido para mineração.
  - **Break Rates Invertidas:**
    - **Pick:** Tier 1 | Break Rate **1.8%** *(antes 0.2%)*
    - **Modified Pick:** Tier 1-2 | Break Rate **1.4%** *(antes 0.6%)*
    - **Advanced Pick:** Tier 1-3 | Break Rate **1.0%** *(mantida)*
    - **Enhanced Pick:** Tier 1-4 | Break Rate **0.6%** *(antes 1.4%)*
    - **Golden Pick:** Tier 1-4 | Break Rate **0.2%** *(antes 1.8%)*

---

## 10. Bosses, Monstros & Regras Gerais (10/12/2026)
* **Zoralurk Boss Room:** Removido limite diário; sacrifício alterado de Demonic Essence para **Demon's Heart**; novo boss **Nefaris** spawna junto; Zoralurk recebeu +~45% HP/exp/loot comum-incomum e leve aumento na chance de *Warlord Sword*.
* **Ajustes de Loot:** `Demon` ganhou *Demonic Essence*; `Morgrothar` perdeu *Warlord Sword*; `Infernalist` perdeu *Evil Crossbow* (+~35% loot comum/incomum); `Khazdrak` leve aumento em *Great Axe* e raros; `Dwarf Tyrant` perdeu *Great Axe*.
* **Monster AI:** As mudanças de Monster AI do Major Update Part 1 foram **REVERTIDAS** em 09/12/2026.
* **Outros:** Repair Kits em tool NPCs substituem Hammer no reparo de depots; NPC Ayla compra Empty Vials; Counters saíram da Store para furniture NPCs; aluguel de lands em Rookgaard reduzido em 90% (10% do original por SQM).
