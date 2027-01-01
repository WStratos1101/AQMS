// Transpiled by AQMS Roslyn AST Transpiler from Chaos/EternalDrakathSet.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/StarSinc.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");

var EternalDrakath = globalThis.EternalDrakath = class EternalDrakath {
  constructor() {
    this.Rewards = ["Drakath the Eternal", "Drakath the Eternal\u0027s Visor", "Eternal Chaos Tassels", "Eternal Chaos Tassels", "Dual Everlasting Blades of Chaos"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Armor() { return __singleton("DrakathArmorBot"); }
  set Armor(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Star() { return __singleton("StarSinc"); }
  set Star(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.getSet();
    Core.SetOptions(false);
  }
  getSet(singleitem = false, item = null) {
    if ((((item != null) && Core.CheckInventory(item)) || Core.CheckInventory(this.Rewards))) {
      return;
    }
    if ((item != null)) {
      Core.AddDrop(item);
    } else {
      Core.AddDrop(this.Rewards);
    }
    Core.AddDrop(25286);
    this.Armor.DrakathArmor();
    if (!Core.CheckInventory("Drakath Armor")) {
      Core.Logger("Drakath Armor is missing, so Drakath the Eternal cannot be obtained. Check the earlier quest reward and armor purchase messages.");
      return;
    }
    Core.EquipClass(ClassType.Solo);
    if (!Core.CheckInventory(25286)) {
      Core.Logger("Farming Drakath\u0027s Sword");
    }
    while ((!Bot.ShouldStop() && !Core.CheckInventory(25286))) {
      Core.HuntMonster("ultradrakath", "Champion of Chaos", false);
    }
    Core.EnsureAccept(8457);
    this.BLOD.SpiritOrb(2000);
    Core.EquipClass(ClassType.Farm);
    Core.KillMonster("chaoslab", "r3", "Center", "Chaorrupted Moglin", "Crystallized Chaos", 800, false);
    if (!Core.CheckInventory("Star Fragment", 33)) {
      this.Star.StarSincQuests();
      Core.EquipClass(ClassType.Farm);
      Core.AddDrop("Star Fragment");
      Core.RegisterQuests(4413);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Star Fragment", 33))) {
        Core.HuntMonster("starsinc", "Living Star", "Living Star Defeated", 30, false);
        Bot.Wait.ForPickup("Star Fragment");
      }
      Core.CancelRegisteredQuests();
    }
    if (!Core.CheckInventory(61825, 5)) {
      Bot.Quests.UpdateQuest(3799);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Death\u0027s Oversight", 5, false);
    }
    if (!Core.CheckInventory("Reality Shard", 300)) {
      Core.EquipClass(ClassType.Farm);
      Core.AddDrop("Reality Shard");
      Core.Logger("Farming Reality Shards");
      Core.RegisterQuests(8456);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Reality Shard", 200))) {
        Core.HuntMonster("eternalchaos", "Chaos Time Fairy", "Preserved Chaos Fairy Wing", 5, false);
        Bot.Wait.ForPickup("Reality Shard");
      }
      Core.CancelRegisteredQuests();
    }
    Core.EnsureComplete(8457);
    if (((singleitem && (item != null)) && Core.CheckInventory(item))) {
      Bot.Wait.ForDrop(item);
      Bot.Wait.ForPickup(item);
      return;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new EternalDrakath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
