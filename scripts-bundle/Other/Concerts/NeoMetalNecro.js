// Transpiled by AQMS Roslyn AST Transpiler from Other/Concerts/NeoMetalNecro.cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Other/Concerts/BattleConcert2023.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Evil/VordredsArmor.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var NeoMetalNecro = globalThis.NeoMetalNecro = class NeoMetalNecro {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get BCCQ() { return __singleton("BattleConcertClassQuests"); }
  set BCCQ(_v) {}
  get ADK() { return __singleton("ArchDoomKnight"); }
  set ADK(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankUpClass = true) {
    if (Core.CheckInventory("Neo Metal Necro")) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Neo Metal Necro");
      }
      return;
    }
    this.BCCQ.BattleConcertQuests();
    Core.AddDrop("Bone Pick");
    Core.RegisterQuests(9327);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Bone Pick", 10))) {
      Core.HuntMonster("brainmeat", "Brain Matter");
    }
    this.Adv.BuyItem("skulldome", 2312, 78967, 11974);
    if (rankUpClass) {
      this.Adv.RankUpClass("Neo Metal Necro");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NeoMetalNecro();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
