// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/EnchantedVictoryBladeWeapons.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VictoryBladeStyles = globalThis.VictoryBladeStyles = { ArcaneBladeOfGlory: 0, ShadowBladeOfDespair: 1, Smart: 2 };
var EnchantedVictoryBladeWeapons = globalThis.EnchantedVictoryBladeWeapons = class EnchantedVictoryBladeWeapons {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    (Core.BankingBlackList.push(...(["Enchanted Mana Blade", "Bright Aura Gem", "Amulet of Glory", "Arcane Blade of Glory", "Enchanted Shadow Blade", "Dark Aura Gem", "Amulet of Despair", "Shadow Blade of Despair"] || [])));
    this.GetBoth();
    Core.SetOptions(false);
  }
  GetBoth() {
    this.GetWeapon(VictoryBladeStyles.ArcaneBladeOfGlory);
    this.GetWeapon(VictoryBladeStyles.ShadowBladeOfDespair);
  }
  GetWeapon(Method = VictoryBladeStyles.Smart) {
    if ((Method === 2)) {
      if (Core.CheckInventory(["Enchanted Mana Blade", "Bright Aura Gem", "Amulet of Glory", "Arcane Blade of Glory"], true)) {
        (Method = VictoryBladeStyles.ArcaneBladeOfGlory);
      } else {
        if (Core.CheckInventory(["Enchanted Shadow Blade", "Dark Aura Gem", "Amulet of Despair", "Shadow Blade of Despair"], true)) {
          (Method = VictoryBladeStyles.ShadowBladeOfDespair);
        } else {
          let alignment = Bot.Flash.CallGameFunction("world.getQuestValue", 41);
          if ((alignment === Alignment.Good)) {
            (Method = VictoryBladeStyles.ArcaneBladeOfGlory);
          } else {
            if ((alignment === Alignment.Evil)) {
              (Method = VictoryBladeStyles.ShadowBladeOfDespair);
            } else {
              (Method = ((Bot.Random.Next(0, 100) > 50) ? VictoryBladeStyles.ArcaneBladeOfGlory : VictoryBladeStyles.ShadowBladeOfDespair));
            }
          }
        }
      }
    }
    let doGlory = (Method === 0);
    if ((doGlory && Core.CheckInventory("Arcane Blade of Glory"))) {
      return;
    } else {
      if (((Method === 1) && Core.CheckInventory("Shadow Blade of Despair"))) {
        return;
      }
    }
    this.TypeAuraGem((doGlory ? "bright" : "dark"));
    Core.Sleep();
    this.Adv.BuyItem("river", 1213, (doGlory ? "Enchanted Mana Blade" : "Enchanted Shadow Blade"));
    this.AmuletOfType((doGlory ? "glory" : "despair"));
    Core.Sleep();
    this.Adv.BuyItem("river", 1213, (doGlory ? "Arcane Blade of Glory" : "Shadow Blade of Despair"));
  }
  EnchantedVictoryBlade() {
    if (Core.CheckInventory("Enchanted Victory Blade")) {
      return;
    }
    this.Adv.BuyItem("river", 1213, "Silver Victory Blade");
    if (!Core.CheckInventory("Enchantment Rune")) {
      Core.AddDrop("Enchantment Rune");
      Core.FarmingLogger("Enchantment Rune", 1);
      Core.EnsureAccept(4811);
      Core.HuntMonster("graveyard", "Skeletal Viking", "Ravenwing Scroll", 1, false);
      Core.HuntMonster("graveyard", "Skeletal Warrior", "Unseeing Eye", 3, false);
      Core.HuntMonster("graveyard", "Big Jack Sprat", "Shard of Diamond Blade", 5, false);
      Core.EnsureComplete(4811);
      Bot.Wait.ForPickup("Enchantment Rune");
    }
    Core.Sleep();
    this.Adv.BuyItem("river", 1213, "Enchanted Victory Blade");
  }
  TypeAuraGem(type) {
    (type = this.Captialize(String(type || "").trim()));
    if (((type !== "Bright") && (type !== "Dark"))) {
      Core.Logger("Invalid paramater. Expected \u0022Bright\u0022 or \u0022Dark\u0022");
      return;
    }
    (type = `${type} Aura Gem`);
    if (Core.CheckInventory(type)) {
      return;
    }
    this.EnchantedVictoryBlade();
    Core.AddDrop(type);
    Core.FarmingLogger(type, 1);
    Core.EnsureAccept(4812);
    Core.HuntMonster("graveyard", "Skeletal Warrior", "Broken Dream Catcher", 10, false);
    Core.EnsureComplete(4812, ((type === "Bright Aura Gem") ? 33500 : 33499));
    Bot.Wait.ForPickup(type);
  }
  AmuletOfType(type) {
    (type = this.Captialize(String(type || "").trim()));
    let Amulet = Bot.Inventory.GetItem((`Amulet of ` + type));
    if (((type !== "Glory") && (type !== "Despair"))) {
      Core.Logger("Invalid paramater. Expected \u0022Glory\u0022 or \u0022Despair\u0022");
      return;
    }
    (type = `Amulet of ${type}`);
    if (Core.CheckInventory(type)) {
      return;
    }
    Core.AddDrop(type);
    Core.FarmingLogger(type, 1);
    Core.EnsureAccept(4813);
    Core.HuntMonster("graveyard", "Skeletal Viking", "Nornir Triad Shard", 12, false);
    Core.EnsureComplete(4813, ((type === "Amulet of Glory") ? 33502 : 33501));
    Bot.Wait.ForPickup(type);
  }
  Captialize(input) {
    if ((!(input) || String(input).trim().length === 0)) {
      return input;
    }
    if ((input.length === 1)) {
      return String(String(char || "").toUpperCase());
    }
    return (String(char || "").toUpperCase() + String(input.Substring(1) || "").toLowerCase());
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EnchantedVictoryBladeWeapons();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
