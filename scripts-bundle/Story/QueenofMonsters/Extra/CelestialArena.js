// Transpiled by AQMS Roslyn AST Transpiler from Story/QueenofMonsters/Extra/CelestialArena.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CelestialArenaQuests = globalThis.CelestialArenaQuests = class CelestialArenaQuests {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll() {
    this.Adv.GearStore(true);
    this.Arena1to10();
    this.Arena11to20();
    this.Arena21to29();
    this.Adv.GearStore(true, true);
  }
  Arena1to10() {
    if (Core.isCompletedBefore(6022)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6013, "celestialarenab", "Slork Construct");
    Core.JumpWait();
    this.Story.KillQuest(6014, "celestialarenab", "Azkorath Construct");
    Core.JumpWait();
    this.Story.KillQuest(6015, "celestialarenab", "Blessed Inquisitor");
    Core.JumpWait();
    this.Story.KillQuest(6016, "celestialarenab", "Lich Ravager Construct");
    Core.JumpWait();
    this.Story.KillQuest(6017, "celestialarenab", "Ring Guardian Construct");
    Core.JumpWait();
    this.Story.KillQuest(6018, "celestialarenab", "Serepthys Construct");
    Core.JumpWait();
    this.Story.KillQuest(6019, "celestialarenab", "Yaomo Construct");
    Core.JumpWait();
    this.Story.KillQuest(6020, "celestialarenab", "Cerberus Construct");
    Core.JumpWait();
    this.Story.KillQuest(6021, "celestialarenab", "Infernal Warrior Construct");
    Core.JumpWait();
    this.Story.KillQuest(6022, "celestialarenab", "Infernal Warlord Construct");
    Core.JumpWait();
  }
  Arena11to20() {
    if (Core.isCompletedBefore(6032)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6023, "celestialarenac", "Conquest Construct");
    Core.JumpWait();
    this.Story.KillQuest(6024, "celestialarenac", "War Construct");
    Core.JumpWait();
    this.Story.KillQuest(6025, "celestialarenac", "Death Construct");
    Core.JumpWait();
    this.Story.KillQuest(6026, "celestialarenac", "Famine Construct");
    Core.JumpWait();
    this.Story.KillQuest(6027, "celestialarenac", "Diabolical Warlord Construct");
    Core.JumpWait();
    this.Story.KillQuest(6028, "celestialarenac", "Undead Raxgore Construct");
    Core.JumpWait();
    this.Story.KillQuest(6029, "celestialarenac", "Blessed Karok");
    Core.JumpWait();
    this.Story.KillQuest(6030, "celestialarenac", "Kezeroth Construct");
    Core.JumpWait();
    this.Story.KillQuest(6031, "celestialarenac", "Shadow Lord Construct");
    Core.JumpWait();
    this.Story.KillQuest(6032, "celestialarenac", "Desolich Construct");
    Core.JumpWait();
  }
  Arena21to29() {
    if (Core.isCompletedBefore(6042)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    this.Story.KillQuest(6033, "celestialarenad", "Queen of Hope");
    Core.Jump("r2");
    this.Story.KillQuest(6034, "celestialarenad", "Malxas Construct");
    Core.Jump("r3");
    this.Story.KillQuest(6035, "celestialarenad", "Blessed Gladius");
    Core.Jump("r4");
    this.Story.KillQuest(6036, "celestialarenad", "High Celestial Priest");
    Core.Jump("r5");
    this.Story.KillQuest(6037, "celestialarenad", "Blessed Enfield");
    Core.Jump("r6");
    this.Story.KillQuest(6038, "celestialarenad", "Avatar of Spirits");
    Core.Jump("r7");
    this.Story.KillQuest(6039, "celestialarenad", "Avatar of Time");
    Core.Jump("r8");
    this.Story.KillQuest(6040, "celestialarenad", "Avatar of Life");
    Core.Jump("r9");
    this.Story.KillQuest(6041, "celestialarenad", "Fallen Abezeth");
    Core.Jump("r10");
    this.Story.KillQuest(6042, "celestialarenad", "Aranx");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CelestialArenaQuests();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
