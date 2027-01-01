// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/TarosPrismaticManslayers.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/Various/PurifiedClaymoreOfDestiny.js");
if (typeof Include === "function") Include("Nation/Various/TarosManslayer.js");

var TarosPrismaticManslayers = globalThis.TarosPrismaticManslayers = class TarosPrismaticManslayers {
  constructor() {
    this.Rewards = ["Taro\u0027s Prismatic Manslayer", "Taro\u0027s Dual Prismatic Manslayers", "Taro\u0027s BattleBlade"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Taro() { return __singleton("TarosManslayer"); }
  set Taro(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.TemptationTest();
    Core.SetOptions(false);
  }
  TemptationTest() {
    let Q = Core.InitializeWithRetries((() => Bot.Quests.EnsureLoad(8496)));
    if ((Q == null)) {
      Core.Logger("Failed to load the quest \u0060A Test of Temptation\u0060");
      return;
    }
    if ((Core.CheckInventory(Array.from((Q.Rewards || []).map((x => x.ID)) || [])) || !Core.IsMember)) {
      Core.Logger((!Core.IsMember ? "Membership required for the quest \u0060A Test of Temptation\u0060" : "Rewards already in inventory"));
      return;
    }
    Core.AddDrop(Array.from((Q.Rewards || []).map((x => x.ID)) || []));
    this.Farm.Experience(80);
    this.Farm.GoodREP();
    if (!Core.CheckInventory("Taro\u0027s Manslayer")) {
      this.Taro.GuardianTaro();
    }
    for (const reward of __iter(System.Linq.Enumerable.Reverse(Array.from(Q.Rewards || [])))) {
      if (Core.CheckInventory(reward.Name, false)) {
        Core.Logger(`${reward.Name} obtained.`);
        continue;
      } else {
        Core.AddDrop(reward.ID);
        Core.FarmingLogger(reward.Name, 1);
      }
      Core.EnsureAccept(8496);
      this.Nation.FarmTaintedGem(200);
      this.Nation.FarmDarkCrystalShard(125);
      this.Nation.FarmDiamondofNulgath(300);
      this.Nation.FarmGemofNulgath(75);
      this.Nation.FarmBloodGem(35);
      Core.EnsureComplete(8496, reward.ID);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TarosPrismaticManslayers();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
