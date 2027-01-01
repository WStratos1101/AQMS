// Transpiled by AQMS Roslyn AST Transpiler from Custom/InfernalArena/InfernalArena.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");
if (typeof Include === "function") Include("Custom/InfernalArena/InfernalArenaLW.js");

var InfernalArena = globalThis.InfernalArena = class InfernalArena {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get CAQuests() { return __singleton("CelestialArenaQuests"); }
  set CAQuests(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get IA_LW() { return __singleton("InfernalArenaLW"); }
  set IA_LW(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.DoStory();
    Core.SetOptions(false);
  }
  DoStory(ReturnEarly = false) {
    Core.OneTimeMessage("SOLO-ONLY", ((("this map is solo only\n" + "and anything past the duo\u0027s will require potions\n") + "so the script wont go past that mob.\n") + "[DO IT YOURSELF]"), false);
    if (Core.isCompletedBefore((ReturnEarly ? 9376 : 9377))) {
      return;
    }
    this.IA_LW.DoStory(ReturnEarly);
    return;
    this.CAQuests.DoAll();
    this.Story.PreLoad(this);
    if (Core.CheckInventory("ArchPaladin")) {
      Core.Equip("ArchPaladin");
    } else {
      Core.EquipClass(ClassType.Solo);
    }
    this.Story.KillQuest(9356, "infernalarena", "Infernal Mage");
    this.Story.KillQuest(9357, "infernalarena", "Infernal Revenger");
    this.Story.KillQuest(9358, "infernalarena", "Infernal Harbinger");
    this.Story.KillQuest(9359, "infernalarena", "First Fallen");
    this.Story.KillQuest(9360, "infernalarena", "Fallen Warlord");
    this.Story.KillQuest(9361, "infernalarena", "Malicious Maw");
    this.Story.KillQuest(9362, "infernalarena", "Wicked Rotfinger");
    this.Story.KillQuest(9363, "infernalarena", "Dark Devourax");
    this.Story.KillQuest(9364, "infernalarena", "Corrupt Terror");
    this.Story.KillQuest(9365, "infernalarena", "Infernal Abominator");
    this.Story.KillQuest(9366, "infernalarena", "Twisted Harpy");
    this.Story.KillQuest(9367, "infernalarena", "Infernal Izotz");
    this.Story.KillQuest(9368, "infernalarena", "Infernal Krampus");
    this.Story.KillQuest(9369, "infernalarena", "Destructive Defiler");
    this.Story.KillQuest(9370, "infernalarena", "Infernal Naga");
    this.Story.KillQuest(9371, "infernalarena", "Accursed Agape");
    this.Story.KillQuest(9372, "infernalarena", "Accursed Apephyrx");
    Core.Logger("Boss: [Deadly Duo]");
    this.EquipTankSolo();
    this.Story.KillQuest(9373, "infernalarena", "Deadly Duo");
    Core.Logger("Boss: [Cervus Malus]");
    this.EquipTankSolo();
    this.Story.KillQuest(9374, "infernalarena", "Cervus Malus");
    Core.Logger("Boss: [Key of Sholemoh]");
    this.EquipTankSolo();
    this.Story.KillQuest(9375, "infernalarena", "Key of Sholemoh");
    Core.Logger("Boss: [Azalith\u0027s Scythe]");
    this.EquipTankSolo();
    (Bot.Options.AttackWithoutTarget = true);
    this.Story.KillQuest(9376, "infernalarena", "Azalith\u0027s Scythe");
    (Bot.Options.AttackWithoutTarget = false);
    if (!ReturnEarly) {
      Core.Logger("Boss: [Na\u0027al]");
      this.EquipNaalSolo();
      Core.EnsureAccept(9377);
      this.Story.KillQuest(9377, "infernalarena", "Na\u0027al");
      Core.EnsureComplete(9377);
    }
  }
  EquipTankSolo() {
    let vhl = (Core.CheckInventory("Void HighLord (IoDA)") ? "Void HighLord (IoDA)" : (Core.CheckInventory("Void Highlord") ? "Void Highlord" : ""));
    if (!(!(vhl) || String(vhl).trim().length === 0)) {
      Core.Equip(vhl);
      Bot.Skills.StartAdvanced(vhl, false, Skua.Core.Models.Skills.ClassUseMode.Def);
      return;
    }
    if (Core.CheckInventory("Chaos Avenger")) {
      Core.Equip("Chaos Avenger");
      Bot.Skills.StartAdvanced("3 | 2 | 4 | 1", 100, Skua.Core.Models.Skills.SkillUseMode.UseIfAvailable);
      return;
    }
    if (Core.CheckInventory("ArchPaladin")) {
      Core.Equip("ArchPaladin");
      Bot.Skills.StartAdvanced("2H70 | 3 | 4 | 1", 100, Skua.Core.Models.Skills.SkillUseMode.UseIfAvailable);
      return;
    }
    Core.EquipClass(ClassType.Solo);
  }
  EquipNaalSolo() {
    if (Core.CheckInventory("Chaos Avenger")) {
      Core.Equip("Chaos Avenger");
      Bot.Skills.StartAdvanced("3 | 2 | 4 | 1", 100, Skua.Core.Models.Skills.SkillUseMode.UseIfAvailable);
      return;
    }
    this.EquipTankSolo();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new InfernalArena();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
