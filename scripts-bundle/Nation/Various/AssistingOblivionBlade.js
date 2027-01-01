// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/AssistingOblivionBlade.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var AssistingOblivionBlade = globalThis.AssistingOblivionBlade = class AssistingOblivionBlade {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.doit();
    Core.SetOptions(false);
  }
  doit() {
    if (!Core.IsMember) {
      return;
    }
    if (!Core.CheckInventory("The Secret 2")) {
      return;
    }
    if (!Core.CheckInventory("Tendurrr The Assistant")) {
      Core.KillMonster("tercessuinotlim", "m2", "Left", "*", "Tendurrr The Assistant", false);
    }
    let RewardOptions = Core.EnsureLoad(5818).Rewards;
    let RewardsList = [];
    for (const Item of __iter(RewardOptions)) {
      (RewardsList.push(Item.Name));
    }
    let Rewards = Array.from(RewardsList || []);
    Core.AddDrop(Rewards);
    Core.RegisterQuests(5818);
    for (const item of __iter(RewardOptions)) {
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.ID, item.MaxStack))) {
        this.Farm.TheSecret4();
        this.Nation.EssenceofNulgath(20);
        this.Nation.ApprovalAndFavor(50, 50);
        Core.KillMonster("boxes", "Fort2", "Left", "*", "Cubes", 50, false);
        Core.KillMonster("shadowblast", "r13", "Left", "*", "Fiend Seal", 10, false);
        this.Farm.BattleUnderB(200);
        Core.Sleep();
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AssistingOblivionBlade();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
