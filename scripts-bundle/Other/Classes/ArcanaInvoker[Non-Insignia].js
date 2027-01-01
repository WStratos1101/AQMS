// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/ArcanaInvoker[Non-Insignia].cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/ElegyofMadness(Darkon)/CoreAstravia.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Other/MergeShops/TerminaTempleMerge.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Other/MergeShops/GooseMerge.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");
if (typeof Include === "function") Include("Story/ShadowsOfChaos/CoreSoC.js");
if (typeof Include === "function") Include("Other/MergeShops/BrightForestMerge.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/InfernalArena.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/Extra/CelestialArena.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Other/MergeShops/DoomLegacyMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialChallengerMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SpoilsofLightMerge.js");
if (typeof Include === "function") Include("Seasonal/NewYear/ArchiveofTimeMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/CrocriverMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/SuperSlayinMerge.js");
if (typeof Include === "function") Include("Story/DreamPalace.js");
if (typeof Include === "function") Include("Other/MergeShops/DreampalaceMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/BonecastleMerge.js");
if (typeof Include === "function") Include("Story/QueenofMonsters/CoreQoM.js");
if (typeof Include === "function") Include("Other/MergeShops/CelestialRealmMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/3LittleWolvesHousesMerge.js");
if (typeof Include === "function") Include("Other/Various/Potions.js");
if (typeof Include === "function") Include("Story/CruxShip.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MoonlightKhopeshMerge.js");
if (typeof Include === "function") Include("Other/MergeShops/ThirdspellMerge.js");
if (typeof Include === "function") Include("Seasonal/Friday13th/MergeShops/ShadowMerge.js");
if (typeof Include === "function") Include("Darkon/MergeShops/ArcanaInvokerResourceMerge.js");
if (typeof Include === "function") Include("Darkon/CoreDarkon.js");
if (typeof Include === "function") Include("Seasonal/BlackFriday/ShadowofDoom/CoreShadowofDoom.js");
if (typeof Include === "function") Include("Story/FableForest.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/SepulchureSaga/CoreSepulchure.js");

var ArcanaInvoker = globalThis.ArcanaInvoker = class ArcanaInvoker {
  constructor() {
    this.OptionsStorage = "AIClassBadge";
    this.DontPreconfigure = true;
    this.Options = [({}), CoreBots.Instance.SkipOptions];
    this.GetBadge = false;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Astravia() { return __singleton("CoreAstravia"); }
  set Astravia(_v) {}
  get AIRM() { return __singleton("ArcanaInvokerResourceMerge"); }
  set AIRM(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAI();
    Core.SetOptions(false);
  }
  GetAI(rankUpClass = true) {
    (this.GetBadge = Bot.Config.Get("Badge"));
    Bot.Log(`Get Badge Enabled (if you iodaded)?: ${this.GetBadge}`);
    if ((this.GetBadge && Core.HasWebBadge("Arcana Invoker"))) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Arcana Invoker");
      }
      return;
    }
    if ((!this.GetBadge && Core.CheckInventory("Arcana Invoker"))) {
      if (rankUpClass) {
        this.Adv.RankUpClass("Arcana Invoker");
      }
      return;
    }
    this.DoStory();
    if (!Core.CheckInventory("Arcana Invoker")) {
      this.Adv.BuyItem("arcana", 2436, "Arcana Invoker");
    }
    if (rankUpClass) {
      this.Adv.RankUpClass("Arcana Invoker");
    }
  }
  DoStory() {
    let number = null;
    if (Core.isCompletedBefore(9697)) {
      return;
    }
    this.Farm.Experience(80);
    this.Astravia.TheWorld();
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(9693)) {
      Core.EnsureAccept(9693);
      Core.KillMonster("oaklore", "r1", "Spawn", "Undead Infantry", "0 - The Fool\u0027s Humble Beginnings", 1, false);
      for (const req of __iter((Core.EnsureLoad(9693).Requirements || []).filter((x => (x.Name !== "0 - The Fool\u0027s Humble Beginnings"))).OrderBy((x => parseInt(String(x.Name || "").split(" ")[0], 10))))) {
        if (Core.CheckInventory(req.Name, req.Quantity)) {
          continue;
        }
        Core.Logger(req.Name);
        this.AIRM.BuyAllMerge(req.Name);
      }
      Core.EnsureComplete(9693);
    }
    if (!this.Story.QuestProgression(9694)) {
      Core.EnsureAccept(9694);
      for (const req of __iter(Array.from(Core.EnsureLoad(9694).Requirements.OrderBy((x => parseInt(String(x.Name || "").split(" ")[0], 10))) || []))) {
        if (Core.CheckInventory(req.Name, req.Quantity)) {
          continue;
        }
        Core.Logger(req.Name);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
          this.AIRM.BuyAllMerge(req.Name);
        }
        Bot.Wait.ForPickup(req.Name);
      }
      Core.EnsureComplete(9694);
    }
    if (!this.Story.QuestProgression(9695)) {
      Core.EnsureAccept(9695);
      for (const req of __iter(Core.EnsureLoad(9695).Requirements.OrderBy((x => { let parts = String(x.Name || "").split(" "); if (((parts.length > 0) && int.TryParse(parts[0], null))) {   return number; } return 2147483647;  })))) {
        if (Core.CheckInventory(req.Name, req.Quantity)) {
          continue;
        }
        Core.Logger(req.Name);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
          this.AIRM.BuyAllMerge(req.Name);
        }
        Bot.Wait.ForPickup(req.Name);
      }
      Core.EnsureComplete(9695);
    }
    if (!this.Story.QuestProgression(9696)) {
      Core.EnsureAccept(9696);
      for (const req of __iter(Core.EnsureLoad(9696).Requirements.OrderBy((x => { let parts = String(x.Name || "").split(" "); if (((parts.length > 0) && int.TryParse(parts[0], null))) {   return number; } return 2147483647;  })))) {
        if (Core.CheckInventory(req.Name, req.Quantity)) {
          continue;
        }
        Core.Logger(req.Name);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
          this.AIRM.BuyAllMerge(req.Name);
        }
        Bot.Wait.ForPickup(req.Name);
      }
      Core.EnsureComplete(9696);
    }
    if (!this.Story.QuestProgression(9697)) {
      Core.EnsureAccept(9697);
      for (const req of __iter(Core.EnsureLoad(9697).Requirements.OrderBy((x => { let parts = String(x.Name || "").split(" "); if (((parts.length > 0) && int.TryParse(parts[0], null))) {   return number; } return 2147483647;  })))) {
        if (Core.CheckInventory(req.Name, req.Quantity)) {
          continue;
        }
        Core.Logger(req.Name);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
          this.AIRM.BuyAllMerge(req.Name);
        }
        Bot.Wait.ForPickup(req.Name);
      }
      Core.EnsureComplete(9697);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArcanaInvoker();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
