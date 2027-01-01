// Transpiled by AQMS Roslyn AST Transpiler from Other/Concerts/DoomMetalNecro.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/Concerts/BattleConcert2023.js");
if (typeof Include === "function") Include("Other/Concerts/NeoMetalNecro.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Evil/VordredsArmor.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var DoomMetalNecro = globalThis.DoomMetalNecro = class DoomMetalNecro {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BCCQ() { return __singleton("BattleConcertClassQuests"); }
  set BCCQ(_v) {}
  get NMN() { return __singleton("NeoMetalNecro"); }
  set NMN(_v) {}
  get ADK() { return __singleton("ArchDoomKnight"); }
  set ADK(_v) {}
  get VA() { return __singleton("VordredArmor"); }
  set VA(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory("Doom Metal Necro")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Doom Metal Necro");
      }
      return;
    }
    this.BCCQ.BattleConcertQuests();
    this.NMN.GetClass();
    Core.EnsureAccept(9328);
    this.ADK.DoAll(true);
    Core.Unbank("Arch DoomKnight");
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("shadowsong", "Oh\u0027Garr", "Doom Metal Ore", 200, false);
    Core.HuntMonster("ectocave", "Ektorax", "Rotting Ectoplasm", 100, false);
    Core.AddDrop("Bone Pick");
    Core.RegisterQuests(9327);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bone Pick", 150))) {
      Core.HuntMonster("brainmeat", "Brain Matter");
    }
    this.VA.GetVordredsArmor(true);
    this.Adv.BuyItem("stonewood", 2063, 78923, 48545);
    this.Adv.BuyItem("dragonrune", 691, 77458, 47277);
    this.Daily.Pyromancer();
    if (Core.CheckInventory("Pyromancer")) {
      this.Adv.BuyItem("fireforge", 1142, 29684, 18695);
    } else {
      Core.Logger("Can\u0027t continue, missing Pyromancer");
    }
    Core.EnsureComplete(9328);
    if (rankUpClass) {
      this.Adv.RankUpClass("Doom Metal Necro");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomMetalNecro();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
