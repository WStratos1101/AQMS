// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TarosManslayer.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");

var TarosManslayer = globalThis.TarosManslayer = class TarosManslayer {
  constructor() {
    this.Rewards = ["Taro\u0027s Manslayer", "Taro Blademaster Guardian"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get PCoD() { return __singleton("PurifiedClaymoreOfDestiny"); }
  set PCoD(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GuardianTaro(!Core.IsMember);
    Core.SetOptions(false);
  }
  GuardianTaro(ManslayerOnly = true) {
    if (ManslayerOnly) {
      (this.Rewards = ["Taro\u0027s Manslayer"]);
    }
    if (Core.CheckInventory(this.Rewards)) {
      return;
    }
    Core.AddDrop(this.Rewards);
    if (ManslayerOnly) {
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("tercessuinotlim", "Taro Blademaster", "Taro\u0027s Manslayer", false);
    } else {
      if (!Bot.Player.IsMember()) {
        Core.Logger("Membership REQUIRED for this quest ( \u0022The Guardian Taro Blademaster\u0022)");
        return;
      }
      this.Farm.GoodREP();
      this.PCoD.GetPCoD();
      while ((!Bot.ShouldStop() && !Core.CheckInventory(this.Rewards))) {
        Core.EnsureAccept(1111);
        this.Nation.FarmGemofNulgath(10);
        Core.ResetQuest(7551);
        Core.DarkMakaiItem("Dark Makai Rune");
        Core.EnsureCompleteChoose(1111, this.Rewards);
        Core.Sleep();
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TarosManslayer();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
