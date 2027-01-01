// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/CoreAwe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var CoreAwe = globalThis.CoreAwe = class CoreAwe {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetAweRelic(Item, LegendQuest, FragmentAmount, ShardAmount, Map, Monster) {
    let relicName = `${Item} Relic`;
    if (Core.CheckInventory(relicName)) {
      return;
    }
    let questID = 0;
    if ((Bot.Flash.GetGameObject("world.myAvatar.objData.intAQ") > 0)) {
      this.Farm.BladeofAweREP(5, false);
      this.Farm.Experience(35);
      Core.BuyItem("tower", 53, 29403, 18569);
      (questID = (LegendQuest + 1));
    } else {
      this.Farm.BladeofAweREP(10, false);
      this.Farm.Experience(55);
      Core.BuyItem("museum", 1130, (Core.IsMember ? 29402 : 29404), (Core.IsMember ? 18580 : 18579));
      (questID = (Core.IsMember ? LegendQuest : (LegendQuest + 2)));
    }
    Core.EquipClass(ClassType.Solo);
    Core.AddDrop(`${Item} Shard`, `${Item} Fragment`);
    Core.FarmingLogger(`${Item} Fragment`, FragmentAmount);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(`${Item} Fragment`, FragmentAmount))) {
      Core.EnsureAccept(questID);
      if (((String(Map || "").toLowerCase() === "doomvault") || (String(Map || "").toLowerCase() === "doomvaultb"))) {
        Core.KillMonster(Map, (String(String(Map || "").toLowerCase() || "").toLowerCase().endsWith(String("b" || "").toLowerCase()) ? "r26" : "r5"), "Left", Monster, `${Item} Shard`, ShardAmount, false);
      } else {
        Core.HuntMonster(Map, Monster, `${Item} Shard`, ShardAmount, false);
      }
      Core.EnsureComplete(questID);
      Bot.Wait.ForPickup(`${Item} Fragment`);
    }
    Core.BuyItem("museum", 1129, `${Item} Relic`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreAwe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
