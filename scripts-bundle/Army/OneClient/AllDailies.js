// Transpiled by AQMS Roslyn AST Transpiler from Army/OneClient/AllDailies.cs
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/Nation/CitadelRuins.js");
if (typeof Include === "function") Include("Story/DragonFableOrigins.js");
if (typeof Include === "function") Include("Dailies/LordOfOrder.js");
if (typeof Include === "function") Include("Story/Glacera.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Dailies/0AllDailies.js");
if (typeof Include === "function") Include("Army/CoreArmyLite.js");
if (typeof Include === "function") Include("Story/Friendship.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Dailies/MineCrafting.js");

var ArmyAllDailies = globalThis.ArmyAllDailies = class ArmyAllDailies {
  constructor() {
    this.DontPreconfigure = true;
    this.OptionsStorage = "ArmyAllDailies";
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.Bot = Bot;
    this.Core = Core;
  }
  get FAD() { return __singleton("FarmAllDailies"); }
  set FAD(_v) {}
  get Army() { return __singleton("CoreArmyLite"); }
  set Army(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.CheckACs();
    Core.SetOptions(false);
  }
  CheckACs() {
    (Bot.Options.ReloginServer = (((Bot.Options.ReloginServer ?? "Twilly")) ?? ["Twilly", "Twig"][new Random().Next(2)]));
    while ((!Bot.ShouldStop() && this.Army.doForAll())) {
      if ((Core.InventoryBagFreeSlots <= 0)) {
        continue;
      }
      this.FAD.DoAllDailies(Bot.Config.Get("Select Dailies Set"));
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArmyAllDailies();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
