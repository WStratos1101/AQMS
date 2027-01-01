// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Grenwog(Easter)/VorpalBunnyQuestRewards.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var VorpalBunnyQuestRewards = globalThis.VorpalBunnyQuestRewards = class VorpalBunnyQuestRewards {
  constructor() {
    this.BunnySuit = ["Transforming Berzerker Bunny Helm", "Transforming Spear of the Berzerker Bunny", "Bunny on your Back"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.Farm.BerserkerBunny(0, false);
    this.BerzerkerBunnyHelm();
    this.TransformingBunnySpear();
    this.BunnyonyourBack();
    Core.SetOptions(false);
  }
  BerzerkerBunnyHelm() {
    Core.AddDrop("Transforming Berzerker Bunny Helm");
    if ((!Core.isSeasonalMapActive("grenwog") || Core.CheckInventory("Transforming Berzerker Bunny Helm"))) {
      return;
    }
    Core.EnsureAccept(234);
    Core.HuntMonster("farm", "Treeant", "Wooden Egg");
    Core.EnsureComplete(234);
    Bot.Wait.ForPickup("Transforming Berzerker Bunny Helm");
  }
  TransformingBunnySpear() {
    Core.AddDrop("Transforming Spear of the Berzerker Bunny");
    if ((!Core.isSeasonalMapActive("grenwog") || Core.CheckInventory("Transforming Spear of the Berzerker Bunny"))) {
      return;
    }
    Core.EnsureAccept(235);
    Core.HuntMonster("boxes", "Grizzlespit", "Egg Shell");
    Core.EnsureComplete(235);
    Bot.Wait.ForPickup("Transforming Spear of the Berzerker Bunny");
  }
  BunnyonyourBack() {
    Core.AddDrop("Bunny on your Back");
    if ((!Core.isSeasonalMapActive("grenwog") || Core.CheckInventory("Bunny on your Back"))) {
      return;
    }
    Core.EnsureAccept(237);
    Core.HuntMonster("orctown", "General Porkon", "Quacked Egg");
    Core.EnsureComplete(237);
    Bot.Wait.ForPickup("Bunny on your Back");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VorpalBunnyQuestRewards();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
