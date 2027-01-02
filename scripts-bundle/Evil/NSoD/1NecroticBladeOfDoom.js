// Transpiled by AQMS Roslyn AST Transpiler from Evil/NSoD/1NecroticBladeOfDoom.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");

var NecroticBladeOfDoom = globalThis.NecroticBladeOfDoom = class NecroticBladeOfDoom {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = this.sNSoD.OptionsStorage;
    this.Options = [this.sNSoD.MaxStack, this.sNSoD.PreFarm, this.sNSoD.GetSDKA, CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
    this.sCore = Core;
  }
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get sNSoD() { return __singleton("CoreNSOD"); }
  set sNSoD(_v) {}
  ScriptMain(bot) {
    if ((((!Bot.Config.Get("getSDKA") && !Core.IsMember)) || ((!Core.CheckInventory(14474, false) && !Core.IsMember)))) {
      (Core.BankingBlackList.push(...(this.NSoD.Essences || [])));
    }
    Core.SetOptions();
    this.NSoD.GetNBOD();
    Core.SetOptions(false);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NecroticBladeOfDoom();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
