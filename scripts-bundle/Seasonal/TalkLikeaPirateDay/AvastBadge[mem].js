// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/AvastBadge[mem].cs
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var AvastBadge = globalThis.AvastBadge = class AvastBadge {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.StoryLine();
    Core.SetOptions(false);
  }
  StoryLine() {
    const __self = this;
    if (!Core.IsMember) {
      return;
    }
    if (Core.isCompletedBefore(2394)) {
      Core.Logger("Story Complete \u0026 Badge Owned: AvastBadge");
      return;
    }
    this.Story.PreLoad(this);
    if (!this.Story.QuestProgression(2389)) {
      Core.EnsureAccept(2389);
      if (!Core.CheckInventory(27)) {
        Core.BuyItem("digitalyulgar", 16, "Barbed Horror");
      }
      Core.KillMonster("watchtower", "Frame6", "Left", "Chaos Sp-Eye", "Chaos Sp-eye Eyeball", 5);
      Core.KillMonster("willowcreek", "Storage", "Left", "Speyeder", "Speyeder Eyeball", 5);
      Core.EnsureComplete(2389);
    }
    if (!this.Story.QuestProgression(2390)) {
      Core.EnsureAccept(2390);
      this.Farm.BattleUnderB(10);
      this.Adv.BuyItem("Necropolis", 408, "Skullface Mace");
      Core.EnsureComplete(2390);
    }
    if (!this.Story.QuestProgression(2391)) {
      Core.EnsureAccept(2391);
      if (!Core.CheckInventory("Fishin\u0027 Hooks")) {
        Core.AddDrop("Fishin\u0027 Chips", "Fishing Dynamite");
        if (!Core.isCompletedBefore(1682)) {
          this.Story.KillQuest(1682, "Greenguardwest", "Slime");
        }
        this.Farm.FishingREP(6);
        while ((!Bot.ShouldStop() && !Core.CheckInventory(6646, 60))) {
          Core.RegisterQuests(1614);
          if (!Core.CheckInventory(10850, 30)) {
            Core.FarmingLogger("Fishin\u0027 Chips", 60);
            Core.FarmingLogger("Fish Caught", 30);
            GetBaitandDynamite(0, 30);
            while (((!Bot.ShouldStop() && Core.CheckInventory("Fishing Dynamite")) && !Core.CheckInventory(10850, 30))) {
              if (Bot.Inventory.IsMaxStack("Fishing Bait")) {
                Bot.Drops.Remove("Fishing Bait");
              }
              Bot.Send.Packet(`%xt%zm%FishCast%1%Dynamite%30%`);
              Core.Sleep(3500);
              Core.SendPackets("%xt%zm%getFish%1%false%");
            }
            Core.HuntMonster("Greenguardwest", "Slime", "Slime Sauce");
          }
          Core.CancelRegisteredQuests();
        }
        Core.BuyItem("Greenguardwest", 363, "Fishin\u0027 Hooks");
      }
      Core.HuntMonster("akiba", "Kage Nopperabo", "Hook Sword", false);
      Core.EnsureComplete(2391);
    }
    if (!this.Story.QuestProgression(2392)) {
      Core.EnsureAccept(2392);
      Core.HuntMonster("neverbeast", "Beast Maker", "Beast Maker Booty");
      Core.HuntMonster("voltaire", "Beast of Pirate\u0027s Bay", "Beast of Pirate\u0027s Bay Booty");
      Core.HuntMonster("bludrut4", "Shadow Serpent", "Shadow Serpent Booty");
      Core.HuntMonster("voltaire", "Braken Head", "Braken Booty");
      Core.EnsureComplete(2392);
    }
    if (!this.Story.QuestProgression(2393)) {
      Core.EnsureAccept(2393);
      Core.HuntMonster("natatorium", "Anglerfish", "Natatorium Kelp Bread", 2);
      Core.HuntMonster("cloister", "Acornent", "Acornet Butter", 6);
      Core.HuntMonster("battleunderc", "Purple Crystalized Jellyfish", "Crystalized Jelly-fish", 6);
      Core.EnsureComplete(2393);
    }
    if (!Core.isCompletedBefore(1403)) {
      Bot.Quests.UpdateQuest(1403);
    }
    if (!this.Story.QuestProgression(2394)) {
      Core.EnsureAccept(2394);
      Core.HuntMonster("highcommand", "Chaorrupted Invader", "Chaorrupted Invader Loot");
      Core.HuntMonster("darkness", "Cloaked Fiend", "Cloaked Fiend Loot");
      Core.HuntMonster("anders", "Copper Sky Pirate", "Copper Sky Pirate Loot");
      Core.HuntMonster("tunnel", "Cadaverous Creeper", "Cadaverous Creeper Loot");
      Core.HuntMonster("pirates", "Capt. Beard", "Capt. 000000Beard Loot");
      Core.HuntMonster("wind", "Cellot", "Cellot Loot");
      Core.HuntMonster("academy", "Chaobold", "Chaobold Loot");
      Core.EnsureComplete(2394);
    }
    function GetBaitandDynamite(FishingBaitQuant, FishingDynamiteQuant) {
      if ((Core.CheckInventory("Fishing Bait", FishingBaitQuant) && Core.CheckInventory("Fishing Dynamite", FishingDynamiteQuant))) {
        return;
      }
      Core.Logger("Pre-Fishing XP(This is Required)");
      Core.EnsureAccept(1682);
      Core.KillMonster("greenguardwest", "West4", "Right", "Slime", "Faith\u0027s Fi\u0027shtick", 1, false);
      Core.EnsureComplete(1682);
      Core.RegisterQuests(1682);
      Core.FarmingLogger("Fishing Bait", FishingBaitQuant);
      while (((!Bot.ShouldStop() && (FishingBaitQuant !== 0)) && !Core.CheckInventory("Fishing Bait", FishingBaitQuant))) {
        Core.KillMonster("greenguardwest", "West3", "Right", "Frogzard", "Fishing Bait", FishingBaitQuant, false, false);
      }
      Core.FarmingLogger("Fishing Dynamite", FishingDynamiteQuant);
      while (((!Bot.ShouldStop() && (FishingDynamiteQuant !== 0)) && !Core.CheckInventory("Fishing Dynamite", FishingDynamiteQuant))) {
        Core.KillMonster("greenguardwest", "West4", "Right", "Slime", "Faith\u0027s Fi\u0027shtick", 1, false);
      }
      Core.CancelRegisteredQuests();
      Core.Logger("Returing to Fishing Map");
      Core.Join("fishing");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AvastBadge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
