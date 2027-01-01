// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/DependenciesUltras/PrerequisitesChecker.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraWaitForArmy.js");

var PrerequisitesChecker = globalThis.PrerequisitesChecker = class PrerequisitesChecker {
  constructor() {
    this.PrereqResultFile = "PrerequisiteArmyChecker.sync";
    this.PrereqGateFile = "PrereqGate.sync";
    this.RequiredClasses = ["Verus DoomKnight", "Shaman", "StoneCrusher", "King\u0027s Echo", "ArchPaladin", "Dragon of Time", "ArchFiend"];
    this.RaceKeys = ["Human", "Undead", "Dragonkin", "Chaos", "Elemental"];
    this._classFails = 0;
    this._levelGoldFails = 0;
    this._forgeFails = 0;
    this._boostFails = 0;
    this._repFails = 0;
    this._messageLines = [];
    this.C = Core;
    this.Bot = Bot;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Core() { return __singleton("CoreEnginev3"); }
  set Core(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    Core.Boot();
    this.C.Logger("[PrerequisitesChecker] === Checking prerequisites for Ultras-v3 ===", "Info");
    this.C.Logger("", "Info");
    this.CheckClasses();
    this.CheckLevelAndGold();
    this.CheckForgeEnhancements();
    this.CheckDamageBoosts();
    this.CheckReputation();
    let total = ((((this._classFails + this._levelGoldFails) + this._forgeFails) + this._boostFails) + this._repFails);
    if ((total === 0)) {
      this.C.Logger("[PrerequisitesChecker] \u2705 All prerequisites met! You\u0027re ready for Ultras-v3.", "Info");
    } else {
      this.C.Logger(`[PrerequisitesChecker] ❌ ${total} prerequisite(s) failed. Fix the issues above before running ultras.`, "Error");
    }
    if ((total > 0)) {
      let sb = __singleton("StringBuilder");
      sb.AppendLine(`Player: ${this.C.Username()}`);
      sb.AppendLine();
      for (const line of __iter(this._messageLines)) {
        sb.AppendLine(line);
      }
      sb.AppendLine();
      sb.AppendLine(`❌ ${total} prerequisite(s) failed.`);
      Bot.ShowMessageBox(String(sb), "Ultras-v3 Prerequisites");
    }
    Core.DisableSkills();
    this.C.SetOptions(false);
    Bot.StopSync();
  }
  Enforce() {
    let failures = this.RunChecks();
    if ((failures.length === 0)) {
      this.C.Logger("[PrerequisitesChecker] All prerequisites met.", "Info");
      return;
    }
    this.C.Logger((("[PrerequisitesChecker] FAILED \u2014 missing prerequisites:" + "\n") + ((failures || []).map((f => `  ✗ ${f}`)) || []).join("\n")), "Error", true, true);
  }
  Check() {
    this._messageLines.Clear();
    let failures = this.RunChecks();
    if ((failures.length > 0)) {
      this.C.Logger("[PrerequisitesChecker] Missing prerequisites:", "Warning");
      for (const f of __iter(failures)) {
        this.C.Logger(`  ✗ ${f}`, "Warning");
      }
      let sb = __singleton("StringBuilder");
      sb.AppendLine(`Player: ${this.C.Username()}`);
      sb.AppendLine();
      for (const line of __iter(this._messageLines)) {
        sb.AppendLine(line);
      }
      sb.AppendLine();
      sb.AppendLine(`❌ ${failures.length} prerequisite(s) failed.`);
      Bot.ShowMessageBox(String(sb), "Ultras-v3 Prerequisites");
      return false;
    }
    this.C.Logger("[PrerequisitesChecker] All prerequisites met.", "Info");
    return true;
  }
  RunChecks() {
    let failures = [];
    (failures.push(...(this.CheckClasses() || [])));
    (failures.push(...(this.CheckLevelAndGold() || [])));
    (failures.push(...(this.CheckForgeEnhancements() || [])));
    (failures.push(...(this.CheckDamageBoosts() || [])));
    (failures.push(...(this.CheckReputation() || [])));
    return failures;
  }
  CheckClasses() {
    (this._classFails = 0);
    let failures = [];
    this.C.Logger("[PrerequisitesChecker] --- Classes ---", "Info");
    (this._messageLines.push("--- Classes ---"));
    for (const requiredCls of __iter(this.RequiredClasses)) {
      let cls = requiredCls;
      if ((cls === "StoneCrusher")) {
        let hasStoneCrusher = this.C.CheckInventory("StoneCrusher");
        let hasInfiniteTitan = this.C.CheckInventory("Infinity Titan");
        if ((!hasStoneCrusher && !hasInfiniteTitan)) {
          this.C.Logger(`  ✗ ${cls}: NOT OWNED`, "Error");
          (this._messageLines.push(`  ✗ ${cls}: NOT OWNED — You must own this class to use and it must be rank 10`));
          (failures.push(`Missing class: ${cls}`));
          continue;
        }
        if ((!hasStoneCrusher && hasInfiniteTitan)) {
          (cls = "Infinity Titan");
        }
      } else {
        if (!this.C.CheckInventory(cls)) {
          this.C.Logger(`  ✗ ${cls}: NOT OWNED`, "Error");
          (this._messageLines.push(`  ✗ ${cls}: NOT OWNED — You must own this class to use and it must be rank 10`));
          (failures.push(`Missing class: ${cls}`));
          continue;
        }
      }
      let rank = this.C.CheckClassRank(cls);
      if ((rank < 10)) {
        this.C.Logger(`  ✗ ${cls}: rank ${rank} (need 10)`, "Error");
        (this._messageLines.push(`  ✗ ${cls}: rank ${rank} — You need this class to be rank 10`));
        (failures.push(`${cls} is rank ${rank}, need rank 10`));
      } else {
        this.C.Logger(`  ✓ ${cls}: rank 10`, "Info");
        (this._messageLines.push(`  ✓ ${cls}: rank 10`));
      }
    }
    if (!this.C.CheckInventory("Warrior")) {
      this.C.Logger("  \u2717 Warrior: NOT OWNED", "Error");
      (this._messageLines.push("  \u2717 Warrior: NOT OWNED \u2014 You must own the Warrior class (any rank)"));
      (failures.push("Missing class: Warrior"));
    } else {
      let rank = this.C.CheckClassRank("Warrior");
      this.C.Logger(`  ✓ Warrior: rank ${rank} (owned)`, "Info");
      (this._messageLines.push(`  ✓ Warrior: rank ${rank} (owned)`));
    }
    (this._classFails = failures.length);
    return failures;
  }
  CheckLevelAndGold() {
    (this._levelGoldFails = 0);
    let failures = [];
    this.C.Logger("[PrerequisitesChecker] --- Level \u0026 Gold ---", "Info");
    (this._messageLines.push("--- Level \u0026 Gold ---"));
    let level = Bot.Player.Level();
    if ((level >= 100)) {
      this.C.Logger(`  ✓ Level: ${level}`, "Info");
      (this._messageLines.push(`  ✓ Level: ${level}`));
    } else {
      this.C.Logger(`  ✗ Level: ${level} (need ≥ 100)`, "Error");
      (this._messageLines.push(`  ✗ Level: ${level} — Must be at least level 100`));
      (failures.push(`Level is ${level}, need ≥ 100`));
    }
    let gold = Bot.Player.Gold();
    if ((gold >= 10000000)) {
      this.C.Logger(`  ✓ Gold: ${gold}`, "Info");
      (this._messageLines.push(`  ✓ Gold: ${gold}`));
    } else {
      this.C.Logger(`  ✗ Gold: ${gold} (need ≥ 10,000,000)`, "Error");
      (this._messageLines.push(`  ✗ Gold: ${gold} — You need at least 30m gold`));
      (failures.push(`Gold is ${gold}, need ≥ 10,000,000`));
    }
    (this._levelGoldFails = failures.length);
    return failures;
  }
  CheckForgeEnhancements() {
    (this._forgeFails = 0);
    let failures = [];
    this.C.Logger("[PrerequisitesChecker] --- Forge Enhancements ---", "Info");
    (this._messageLines.push("--- Forge Enhancements ---"));
    let hasLacerate = this.Adv.uLacerate();
    let hasPraxis = this.Adv.uPraxis();
    if ((hasLacerate && hasPraxis)) {
      this.C.Logger("  \u2713 Forge Weapon: Lacerate, Praxis", "Info");
      (this._messageLines.push("  \u2713 Forge Weapon: Lacerate, Praxis"));
    } else {
      let missing = [];
      if (!hasLacerate) {
        (missing.push("Lacerate"));
      }
      if (!hasPraxis) {
        (missing.push("Praxis"));
      }
      this.C.Logger(`  ✗ Forge Weapon: missing ${(missing || []).join(", ")}`, "Error");
      (this._messageLines.push(`  ✗ Forge Weapon: missing ${(missing || []).join(", ")} — Complete the forge enhancement quests for Lacerate and Praxis`));
      (failures.push(`Forge Weapon: missing ${(missing || []).join(", ")}`));
    }
    if (this.Adv.uForgeHelm()) {
      this.C.Logger("  \u2713 Forge Helm: all unlocked", "Info");
      (this._messageLines.push("  \u2713 Forge Helm: all unlocked"));
    } else {
      this.C.Logger("  \u2717 Forge Helm: not all helm forges unlocked", "Error");
      (this._messageLines.push("  \u2717 Forge Helm: not unlocked \u2014 Complete all of the Forge Helm quest"));
      (failures.push("Forge Helm: not all helm forges unlocked"));
    }
    if (this.Adv.uForgeCape()) {
      this.C.Logger("  \u2713 Forge Cape: all unlocked", "Info");
      (this._messageLines.push("  \u2713 Forge Cape: all unlocked"));
    } else {
      this.C.Logger("  \u2717 Forge Cape: not all cape forges unlocked", "Error");
      (this._messageLines.push("  \u2717 Forge Cape: not unlocked \u2014 Complete all of the Forge Cape quest"));
      (failures.push("Forge Cape: not all cape forges unlocked"));
    }
    (this._forgeFails = failures.length);
    return failures;
  }
  CheckDamageBoosts() {
    (this._boostFails = 0);
    let failures = [];
    this.C.Logger("[PrerequisitesChecker] --- Damage Boosts ---", "Info");
    (this._messageLines.push("--- Damage Boosts ---"));
    let weapon = this.FindEquippedWeapon();
    if ((weapon == null)) {
      this.C.Logger("  \u2717 Weapon: none equipped", "Error");
      (this._messageLines.push("  \u2717 Weapon: none equipped"));
      (failures.push("Weapon boost: no weapon equipped"));
    } else {
      let dmgAll = this.C.GetBoostFloat(weapon, "dmgAll");
      if ((dmgAll >= 1.4)) {
        this.C.Logger(`  ✓ Weapon: ${weapon.Name} (${dmgAll} all)`, "Info");
        (this._messageLines.push(`  ✓ Weapon: ${weapon.Name} (${dmgAll} all)`));
      } else {
        this.C.Logger(`  ✗ Weapon: ${weapon.Name} has ${dmgAll} all (need ≥ 1.40)`, "Error");
        (this._messageLines.push(`  ✗ Weapon: ${weapon.Name} has ${dmgAll} all — Needs at least a 40% all damage boost`));
        (failures.push(`Weapon boost: ${weapon.Name} has ${dmgAll} dmgAll, need ≥ 1.40`));
      }
    }
    let armor = ((Bot.Inventory.Items || []).find((i => (i.Equipped && (i.Category === ItemCategory.Armor)))) ?? null);
    let pet = this.FindEquippedPet();
    let armorPass = false;
    if ((armor != null)) {
      let missing = Array.from((this.RaceKeys || []).filter((r => (this.C.GetBoostFloat(armor, r) < 1.3))) || []);
      (armorPass = (missing.length === 0));
      if (armorPass) {
        let vals = (this.RaceKeys || []).map((r => `${r}=${this.C.GetBoostFloat(armor, r)}`));
        this.C.Logger(`  ✓ Armor: ${armor.Name} (${(vals || []).join(", ")})`, "Info");
        (this._messageLines.push(`  ✓ Armor: ${armor.Name} (${(vals || []).join(", ")})`));
      } else {
        this.C.Logger(`  ✗ Armor: ${armor.Name} missing ${(missing || []).join(", ")} ≥ 1.30`, "Error");
        (this._messageLines.push(`  ✗ Armor: ${armor.Name} — Needs at least 30% boost for each race (${(missing || []).join(", ")} below 30%)`));
      }
    } else {
      this.C.Logger("  \u2717 Armor: none equipped", "Error");
      (this._messageLines.push("  \u2717 Armor: none equipped"));
    }
    let petPass = false;
    if ((pet != null)) {
      let missing = Array.from((this.RaceKeys || []).filter((r => (this.C.GetBoostFloat(pet, r) < 1.3))) || []);
      (petPass = (missing.length === 0));
      if (petPass) {
        let vals = (this.RaceKeys || []).map((r => `${r}=${this.C.GetBoostFloat(pet, r)}`));
        this.C.Logger(`  ✓ Pet: ${pet.Name} (${(vals || []).join(", ")})`, "Info");
        (this._messageLines.push(`  ✓ Pet: ${pet.Name} (${(vals || []).join(", ")})`));
      } else {
        this.C.Logger(`  ✗ Pet: ${pet.Name} missing ${(missing || []).join(", ")} ≥ 1.30`, "Error");
        (this._messageLines.push(`  ✗ Pet: ${pet.Name} — Needs at least 30% boost for each race (${(missing || []).join(", ")} below 30%)`));
      }
    }
    if ((armorPass || petPass)) {
    } else {
      let details = "";
      if ((armor != null)) {
        let missing = Array.from((this.RaceKeys || []).filter((r => (this.C.GetBoostFloat(armor, r) < 1.3))) || []);
        (details = `armor missing: ${(missing || []).join(", ")}`);
      }
      if ((pet != null)) {
        let missing = Array.from((this.RaceKeys || []).filter((r => (this.C.GetBoostFloat(pet, r) < 1.3))) || []);
        if ((details.length > 0)) {
          (details += "; ");
        }
        (details += `pet missing: ${(missing || []).join(", ")}`);
      }
      if ((!(details) || String(details).trim().length === 0)) {
        (details = "no armor or pet with race boosts found");
      }
      this.C.Logger(`  ✗ Race Boosts: ${details}`, "Error");
      (this._messageLines.push(`  ✗ Race Boosts: ${details} — Needs at least 30% boost for each race`));
      (failures.push(`Race boosts: ${details}`));
    }
    (this._boostFails = failures.length);
    return failures;
  }
  FindEquippedWeapon() {
    let weaponCats = [ItemCategory.Sword, ItemCategory.Axe, ItemCategory.Dagger, ItemCategory.Gun, ItemCategory.HandGun, ItemCategory.Rifle, ItemCategory.Bow, ItemCategory.Mace, ItemCategory.Gauntlet, ItemCategory.Polearm, ItemCategory.Staff, ItemCategory.Wand, ItemCategory.Whip];
    return ((Bot.Inventory.Items || []).find((i => (i.Equipped && (weaponCats || []).includes(i.Category)))) ?? null);
  }
  FindEquippedPet() {
    let pet = ((Bot.Inventory.Items || []).find((i => (i.Equipped && (((__c => __c == null ? null : __c.Equals("Pet", StringComparison.OrdinalIgnoreCase))(i.CategoryString)) === true)))) ?? null);
    if ((pet != null)) {
      return pet;
    }
    try {
      let petId = Bot.Flash.CallGameFunction("world.myAvatar.intPetID");
      if ((petId > 0)) {
        (pet = ((Bot.Inventory.Items || []).find((i => (i.ID === petId))) ?? null));
      }
    } catch (_err) {
    }
    return pet;
  }
  CheckReputation() {
    (this._repFails = 0);
    let failures = [];
    this.C.Logger("[PrerequisitesChecker] --- Reputation ---", "Info");
    (this._messageLines.push("--- Reputation ---"));
    let alchRank = Bot.Reputation.GetRank("Alchemy");
    if ((alchRank >= 8)) {
      this.C.Logger(`  ✓ Alchemy: rank ${alchRank}`, "Info");
      (this._messageLines.push(`  ✓ Alchemy: rank ${alchRank}`));
    } else {
      this.C.Logger(`  ✗ Alchemy: rank ${alchRank} (need 8)`, "Error");
      (this._messageLines.push(`  ✗ Alchemy: rank ${alchRank} — Must be rank 8 Alchemy`));
      (failures.push(`Reputation: Alchemy rank ${alchRank}, need 8`));
    }
    let goodRank = Bot.Reputation.GetRank("Good");
    if ((goodRank >= 10)) {
      this.C.Logger(`  ✓ Good: rank ${goodRank}`, "Info");
      (this._messageLines.push(`  ✓ Good: rank ${goodRank}`));
    } else {
      this.C.Logger(`  ✗ Good: rank ${goodRank} (need 10)`, "Error");
      (this._messageLines.push(`  ✗ Good: rank ${goodRank} — Must be rank 10 Good`));
      (failures.push(`Reputation: Good rank ${goodRank}, need 10`));
    }
    (this._repFails = failures.length);
    return failures;
  }
  PrerequisiteSyncGate(armySize) {
    let resultPath = this.Ultra.ResolveSyncPath(this.PrereqResultFile);
    this.Ultra.ClearSyncFile(resultPath);
    let passed = this.Check();
    let myKey = String(`${Bot.Player.Username()}|${(Bot.Player.CurrentClass?.Name)}` || "").replaceAll(":", "-");
    this.Ultra.UpdateEntry(resultPath, myKey, (passed ? "1" : "0"));
    if (!passed) {
      this.C.Logger(`[PrereqSync] ${this.C.Username()} failed prerequisites — waiting for all accounts.`, "Error");
    } else {
      this.C.Logger(`[PrereqSync] ${this.C.Username()} passed — waiting for all accounts.`, "Info");
    }
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), this.PrereqGateFile, false);
    let lines = this.Ultra.ReadLines(resultPath);
    let failedAccounts = [];
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if (((parts.length >= 2) && (parts[1] === "0"))) {
        let keyPart = parts[0];
        if (((!(keyPart) || String(keyPart).trim().length === 0) || !(keyPart || []).includes("|"))) {
          continue;
        }
        let accountName = String(keyPart || "").split("|")[0];
        if (!(!(accountName) || String(accountName).trim().length === 0)) {
          (failedAccounts.push(accountName));
        }
      }
    }
    if ((failedAccounts.length > 0)) {
      let who = (failedAccounts || []).join(", ");
      this.C.Logger(`[PrereqSync] ${failedAccounts.length} account(s) failed prerequisites: ${who}. Stopping ALL.`, "Error", true);
      return false;
    }
    this.C.Logger("[PrereqSync] All accounts passed prerequisites! Proceeding to ultras.", "Info");
    return true;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new PrerequisitesChecker();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
