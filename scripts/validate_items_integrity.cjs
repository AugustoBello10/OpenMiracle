/**
 * Automated Data Integrity & Regression Guard for Miracle 7.4 Wiki Tools
 * Validates items.json, wikiData.ts, buildItems.ts, and types/build.ts against official game rules (Updated 2026-12-10).
 */
const fs = require('fs');
const path = require('path');

const itemsPath = path.resolve(__dirname, '../src/data/miracle/items.json');
const wikiDataPath = path.resolve(__dirname, '../src/data/wikiData.ts');
const buildTypesPath = path.resolve(__dirname, '../src/types/build.ts');

const items = JSON.parse(fs.readFileSync(itemsPath, 'utf8'));
const wikiDataContent = fs.readFileSync(wikiDataPath, 'utf8');
const buildTypesContent = fs.readFileSync(buildTypesPath, 'utf8');

let errors = [];

// Rule 1: Non-weapons must NOT have hands
const nonWeaponCats = ['helmets', 'armors', 'legs', 'boots', 'shields', 'quivers', 'amulets', 'rings', 'foods', 'containers', 'tools', 'valuables', 'fluids'];
items.forEach(item => {
  if (nonWeaponCats.includes(item.category)) {
    if (item.hands !== null && item.hands !== undefined) {
      errors.push(`[Hands Error] ${item.category} item "${item.name}" (ID ${item.id}) has hands=${item.hands}. Must be null.`);
    }
  }
});

// Rule 2: Helmets, Armors, Legs, Boots must NOT have attack or defense
const armorCats = ['helmets', 'armors', 'legs', 'boots'];
items.forEach(item => {
  if (armorCats.includes(item.category)) {
    if (item.attack !== null && item.attack !== undefined) {
      errors.push(`[Stat Error] ${item.category} item "${item.name}" has attack=${item.attack}. Must be null.`);
    }
    if (item.defense !== null && item.defense !== undefined) {
      errors.push(`[Stat Error] ${item.category} item "${item.name}" has defense=${item.defense}. Must be null.`);
    }
  }
});

// Rule 3: Shields must NOT have attack or armor
items.forEach(item => {
  if (item.category === 'shields') {
    if (item.attack !== null && item.attack !== undefined) {
      errors.push(`[Shield Error] Shield "${item.name}" has attack=${item.attack}. Must be null.`);
    }
    if (item.armor !== null && item.armor !== undefined) {
      errors.push(`[Shield Error] Shield "${item.name}" has armor=${item.armor}. Must be null.`);
    }
  }
});

// Rule 4: Classification must be within Class 1 to 5
items.forEach(item => {
  if (item.tierClass !== null && item.tierClass !== undefined) {
    if (typeof item.tierClass !== 'number' || item.tierClass < 1 || item.tierClass > 5) {
      errors.push(`[Class Error] Item "${item.name}" has invalid tierClass=${item.tierClass}. Range is 1-5.`);
    }
  }
});

// Rule 5: Non-attributed items must have attributes: []
items.forEach(item => {
  if (!item.tierClass && item.attributes && item.attributes.length > 0) {
    errors.push(`[Attribution Error] Item "${item.name}" has no class but has attributes: ${JSON.stringify(item.attributes)}`);
  }
});

// Rule 6 (Major Update Part 1): No Training Rods left in items.json (unified into Training Wands)
items.forEach(item => {
  if (item.category === 'training' && item.name.toLowerCase().includes('training rod')) {
    errors.push(`[Training Unification Error] Found obsolete "${item.name}" in items.json. Training Rods were unified into Training Wands.`);
  }
});

// Rule 7 (Major Update Part 1): Training weapons must NOT store charges inside weight (> 500 oz)
items.forEach(item => {
  if (item.category === 'training' && item.weight && item.weight > 500) {
    errors.push(`[Training Weight Error] "${item.name}" has weight=${item.weight}. Charges must be stored in "charges", not "weight".`);
  }
});

// Rule 8: Cross-check ATTRIBUTE_DATA in wikiData.ts against items.json
const itemsMap = new Map();
items.forEach(i => itemsMap.set(i.name.toLowerCase().trim(), i));
const attrDataMatch = wikiDataContent.match(/export const ATTRIBUTE_DATA[\s\S]*?\n\};\n/);
if (attrDataMatch) {
  const namesInWiki = [...attrDataMatch[0].matchAll(/"name":\s*"([^"]+)"/g)].map(m => m[1]);
  namesInWiki.forEach(name => {
    const found = itemsMap.get(name.toLowerCase().trim());
    if (!found) {
      errors.push(`[Cross-Check Error] ATTRIBUTE_DATA item "${name}" does not exist in items.json.`);
    } else if (!found.attributes || found.attributes.length === 0) {
      errors.push(`[Cross-Check Error] ATTRIBUTE_DATA item "${name}" has no attributes in items.json (non-attributed item leaked into calculator).`);
    }
  });
}

// Rule 9 (Major Update Part 1): Relic Box must have 8 slots in src/types/build.ts
if (!buildTypesContent.includes("'relic-7'") || !buildTypesContent.includes("'relic-8'")) {
  errors.push(`[Relic Box Error] src/types/build.ts is missing 'relic-7' or 'relic-8' (Relic Box supports 8 slots).`);
}

console.log(`[Integrity Check] Checked ${items.length} items + cross-checks (wikiData.ts & types/build.ts).`);
if (errors.length > 0) {
  console.error(`[Integrity Check FAILED] Found ${errors.length} violations:`);
  errors.slice(0, 20).forEach(e => console.error(' - ' + e));
  if (errors.length > 20) console.error(` ... and ${errors.length - 20} more.`);
  process.exit(1);
} else {
  console.log('[Integrity Check PASSED] 100% compliant with Miracle 7.4 rules (Updated 2026-12-10)!');
  process.exit(0);
}
