import React, { useState, useMemo } from 'react';
import { Check, X, Search } from 'lucide-react';
import { ALCHEMY_RUNES, ALCHEMY_CRYSTALS } from '../data/alchemy';

interface AlchemyCalculatorProps {
  t: (key: string) => string;
  initialRuneName?: string;
}

export const AlchemyCalculator: React.FC<AlchemyCalculatorProps> = ({ t, initialRuneName }) => {
  const [alchemySkill, setAlchemySkill] = useState<number | string>(35);
  const [runeSearch, setRuneSearch] = useState<string>(initialRuneName || '');
  const [runeBatchCount, setRuneBatchCount] = useState<number | string>(20);
  const [pureEnergyPrice, setPureEnergyPrice] = useState<number | string>(0);

  const isPt = t('currentSkill') === 'Skill Atual';
  const skillNum = Number(alchemySkill) || 0;
  const batchNum = Math.max(1, Number(runeBatchCount) || 1);
  const pePriceNum = Math.max(0, Number(pureEnergyPrice) || 0);

  const filteredRunes = useMemo(() => {
    const q = runeSearch.trim().toLowerCase();
    if (!q) return ALCHEMY_RUNES;
    return ALCHEMY_RUNES.filter((r) => r.name.toLowerCase().includes(q));
  }, [runeSearch]);

  return (
    <div className="space-y-8">
      <header className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-medieval-gold uppercase tracking-tighter mb-2">
          {t('alchemy')}
        </h1>
        <p className="text-medieval-gold/80 font-mono text-sm">
          {isPt
            ? 'Gold Converter, Enchantment Crystals, Pure Energies, Mystic Bag e Rune Crucible (Update Dez/2026)'
            : 'Gold Converter, Enchantment Crystals, Pure Energies, Mystic Bag & Rune Crucible (Dec/2026 Update)'}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar: Skill & Summary Cards */}
        <div className="lg:col-span-4 space-y-6">
          <div className="medieval-card p-6 space-y-5">
            <div className="flex flex-col gap-2">
              <label className="text-medieval-gold font-bold uppercase text-xs tracking-widest">
                {t('alchemySkill')}
              </label>
              <input
                type="number"
                value={alchemySkill}
                onChange={(e) => setAlchemySkill(e.target.value)}
                className="medieval-input"
                min="10"
                max="200"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase text-medieval-gold/70 tracking-wider">
                  {isPt ? 'Qtd. Runas (Lote)' : 'Runes (Batch)'}
                </label>
                <input
                  type="number"
                  value={runeBatchCount}
                  onChange={(e) => setRuneBatchCount(e.target.value)}
                  className="medieval-input text-sm"
                  min="1"
                  max="2000"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase text-medieval-gold/70 tracking-wider">
                  {isPt ? 'Preço Pure Energy' : 'Pure Energy Price'}
                </label>
                <input
                  type="number"
                  value={pureEnergyPrice}
                  onChange={(e) => setPureEnergyPrice(e.target.value)}
                  placeholder="gp"
                  className="medieval-input text-sm"
                  min="0"
                />
              </div>
            </div>

            <div className="p-4 bg-medieval-gold/5 border border-medieval-gold/20 rounded-lg space-y-2">
              <h4 className="text-[10px] font-black uppercase text-medieval-gold tracking-widest">
                {isPt ? 'Gold Converter (Atualizado)' : 'Gold Converter (Updated)'}
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="bg-black/40 p-2 rounded border border-white/5">
                  <span className="text-[9px] text-stone-400 block uppercase">{t('successChance')}</span>
                  <span className="text-emerald-400 font-black text-base">100%</span>
                </div>
                <div className="bg-black/40 p-2 rounded border border-white/5">
                  <span className="text-[9px] text-stone-400 block uppercase">{isPt ? 'Preço / Peso' : 'Price / Weight'}</span>
                  <span className="text-white font-bold">200 gp • 5 oz</span>
                </div>
                <div className="bg-black/40 p-2 rounded border border-white/5">
                  <span className="text-[9px] text-stone-400 block uppercase">{isPt ? 'Cargas' : 'Charges'}</span>
                  <span className="text-amber-300 font-bold">20</span>
                </div>
                <div className="bg-black/40 p-2 rounded border border-white/5">
                  <span className="text-[9px] text-stone-400 block uppercase">{isPt ? 'Cooldown Skill' : 'Skill Cooldown'}</span>
                  <span className="text-sky-300 font-bold">60s</span>
                </div>
              </div>
              <p className="text-[10px] text-medieval-text/65 leading-relaxed pt-1">
                {t('goldConverterDesc')}
              </p>
            </div>
          </div>

          {/* Pure Energies & Mystic Bag Card */}
          <div className="medieval-card p-6 space-y-3">
            <h3 className="text-xs font-black text-medieval-gold uppercase tracking-widest">
              {isPt ? 'Pure Energies & Mystic Bag' : 'Pure Energies & Mystic Bag'}
            </h3>
            <div className="text-xs text-stone-300 space-y-2.5 leading-relaxed">
              <p>
                {isPt
                  ? 'Pure Energy, Intense Pure Energy e Concentrated Pure Energy (vendidas no NPC Alexander) aumentam levemente o dano de runas (bônus base + multiplicador de Alchemy Skill aplicado após a fórmula original).'
                  : 'Pure Energy, Intense Pure Energy, and Concentrated Pure Energy (sold by NPC Alexander) slightly increase rune damage (base bonus + Alchemy Skill multiplier applied after the original formula).'}
              </p>
              <p>
                {isPt
                  ? 'Equipe diretamente no slot de flecha (arrow slot) ou dentro de uma Mystic Bag equipada nesse mesmo slot. Uma unidade é consumida a cada uso de runa no alvo.'
                  : 'Equip directly in the arrow slot or store inside a Mystic Bag equipped in that same slot. One unit is consumed whenever a rune is used on a target.'}
              </p>
              <div className="p-3 bg-purple-950/30 border border-purple-500/25 rounded text-[11px] space-y-1">
                <span className="text-purple-300 font-bold uppercase tracking-wider block">
                  {isPt ? 'Mystic Bag (Selada -> Container 8 Slots)' : 'Mystic Bag (Sealed -> 8-Slot Container)'}
                </span>
                <p className="text-stone-300">
                  {isPt
                    ? 'Obtida em estado selado; exige 3 cargas de Unbound Rune para quebrar o selo. Concede 1 Mystic Rune aleatória e se transforma em um container de 8 slots para Pure Energies com sistema de integridade (ao chegar a 0%, quebra e envia o conteúdo à main backpack).'
                    : 'Obtained in a sealed state; requires 3 Unbound Rune charges to break the seal. Grants 1 random Mystic Rune and transforms into an 8-slot container for Pure Energies with an integrity system (at 0% integrity, it breaks and moves contents to your main backpack).'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content: Crystals & Rune Crucible */}
        <div className="lg:col-span-8 space-y-8">
          {/* Crystals Section */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h2 className="text-xl font-black text-medieval-gold uppercase tracking-widest">
                {t('crystalEnchantment')}
              </h2>
              <span className="text-[11px] font-mono text-emerald-400">
                {isPt ? 'Fixo: 30% Armas | 3% Spears | 100% Summons (1h)' : 'Fixed: 30% Weapons | 3% Spears | 100% Summons (1h)'}
              </span>
            </div>

            <div className="p-3.5 bg-black/50 border border-medieval-gold/20 rounded-lg text-xs text-stone-300 leading-relaxed">
              {isPt
                ? 'Chance padronizada e NÃO mais influenciada por Alchemy Skill. Em caso de falha em armas de treino, apenas a arma é destruída e o cristal é preservado. Training Spears permitem múltiplas tentativas com 1 cristal na stack. Cristais também transformam criaturas e bosses em variantes Elite (Shadow Crystal dropa de criaturas Corrupted).'
                : 'Standardized chance, NO LONGER influenced by Alchemy Skill. On failure with training weapons, only the weapon breaks and the crystal is preserved. Training Spears allow multiple attempts with a single crystal on a stack. Crystals also transform creatures and bosses into Elite variants (Shadow Crystal drops from Corrupted creatures).'}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ALCHEMY_CRYSTALS.map((crystal) => (
                <div key={crystal.key} className="medieval-card p-4 space-y-2.5">
                  <span className="text-[11px] font-black uppercase text-medieval-gold tracking-tight block">
                    {crystal.name}
                  </span>
                  <div className="flex items-baseline justify-between font-mono">
                    <span className="text-2xl font-black text-white">{crystal.weaponChance}%</span>
                    <span className="text-[10px] text-amber-300 font-bold">
                      Spears: {crystal.spearChance}%
                    </span>
                  </div>
                  <p className="text-[10px] text-medieval-text/65 leading-snug">
                    {t(`${crystal.key}Desc`)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Rune Crucible Section */}
          <section className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h2 className="text-xl font-black text-medieval-gold uppercase tracking-widest">
                {t('runeOvercharging')}
              </h2>
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  value={runeSearch}
                  onChange={(e) => setRuneSearch(e.target.value)}
                  placeholder={isPt ? 'Filtrar runa...' : 'Filter rune...'}
                  className="w-full bg-black/60 border border-medieval-gold/30 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-medieval-gold"
                />
                <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-2.5" />
              </div>
            </div>

            <div className="p-3.5 bg-medieval-gold/5 border border-medieval-gold/20 rounded-lg">
              <p className="text-[11px] sm:text-xs text-medieval-text/85 leading-relaxed font-mono">
                {t('alchemyFormulaNote')}
              </p>
            </div>

            <div className="rounded-lg overflow-hidden border border-medieval-gold/20 bg-black/50">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-black/80 border-b border-medieval-gold/20">
                      <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest">
                        {isPt ? 'Runa' : 'Rune'}
                      </th>
                      <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest text-center">
                        {t('minSkill')}
                      </th>
                      <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest text-center">
                        {isPt ? 'Pure Energies / Runa' : 'Pure Energies / Rune'}
                      </th>
                      <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest text-center">
                        {isPt ? `Total (${batchNum}x)` : `Total (${batchNum}x)`}
                      </th>
                      {pePriceNum > 0 && (
                        <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest text-right">
                          {isPt ? 'Custo Estimado' : 'Est. Cost'}
                        </th>
                      )}
                      <th className="p-3.5 text-[10px] font-black text-medieval-gold uppercase tracking-widest text-center">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-medieval-gold/10">
                    {filteredRunes.map((rune) => {
                      const hasSkill = skillNum >= rune.minSkill;
                      const totalPE = rune.pureEnergies * batchNum;
                      const totalGold = totalPE * pePriceNum;
                      const isHighlighted = initialRuneName && rune.name.toLowerCase().includes(initialRuneName.toLowerCase());

                      return (
                        <tr
                          key={rune.name}
                          className={`hover:bg-medieval-gold/5 transition-colors ${!hasSkill ? 'opacity-45' : ''} ${isHighlighted ? 'bg-medieval-gold/10 border-l-2 border-medieval-gold' : ''}`}
                        >
                          <td className="p-3.5">
                            <span className="text-xs font-bold text-stone-200 uppercase tracking-tight">
                              {rune.name}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-xs text-center">
                            <span className={`font-bold ${hasSkill ? 'text-medieval-gold' : 'text-red-400'}`}>
                              Skill {rune.minSkill}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-xs text-center text-purple-300 font-bold">
                            {rune.pureEnergies} PE
                          </td>
                          <td className="p-3.5 font-mono text-xs text-center text-white font-bold">
                            {totalPE.toLocaleString('pt-BR')} PE
                          </td>
                          {pePriceNum > 0 && (
                            <td className="p-3.5 font-mono text-xs text-right text-amber-300 font-bold">
                              {totalGold.toLocaleString('pt-BR')} gp
                            </td>
                          )}
                          <td className="p-3.5">
                            <div className="flex items-center justify-center gap-1.5">
                              {hasSkill ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-400" />
                                  <span className="text-[10px] font-mono font-bold text-emerald-400">100%</span>
                                </>
                              ) : (
                                <>
                                  <X className="w-4 h-4 text-red-400" />
                                  <span className="text-[10px] font-mono font-bold text-red-400">
                                    {isPt ? `Falta +${rune.minSkill - skillNum}` : `Need +${rune.minSkill - skillNum}`}
                                  </span>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <div className="p-4 bg-black/50 border border-medieval-gold/20 rounded-lg">
            <p className="text-[11px] text-stone-400 leading-relaxed font-mono">
              {t('runeOverchargeDesc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
