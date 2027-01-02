// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/DragonShinobi.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Yokai.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var DragonShinobi = globalThis.DragonShinobi = class DragonShinobi {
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
  get Yokai() { return __singleton("YokaiQuests"); }
  set Yokai(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetDSS();
    Core.SetOptions(false);
  }
  GetDSS(rankUpClass = true) {
    if (Core.CheckInventory(59476)) {
      if (rankUpClass) {
        this.Adv.RankUpClass("DragonSoul Shinobi");
      }
      return;
    }
    this.Yokai.Quests();
    Core.AddDrop(20561);
    Core.EquipClass(ClassType.Solo);
    Core.FarmingLogger("Dragon Shinobi Token", 300);
    Core.RegisterQuests(7924);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(20561, 300))) {
      Core.HuntMonster("shadowfortress", "1st Head of Orochi", false);
    }
    Core.CancelRegisteredQuests();
    this.Adv.BuyItem("shadowfortress", 1968, 59476, 8078);
    if (rankUpClass) {
      this.Adv.RankUpClass("DragonSoul Shinobi");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DragonShinobi();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
