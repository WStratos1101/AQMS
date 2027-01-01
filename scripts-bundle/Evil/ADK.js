// Transpiled by AQMS Roslyn AST Transpiler from Evil/ADK.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var ArchDoomKnight = globalThis.ArchDoomKnight = class ArchDoomKnight {
  constructor() {
    this.Q1items = ["Arch DoomKnight Cape", "Undead Energy", "Human Souls", "Dragon Energy"];
    this.Q2items = ["Arch DoomKnight Cape Sword", "Arch DoomKnight Polearm", "Death\u0027s Power", "Souls of the Dead"];
    this.Q3items = ["Arch DoomKnight Sword", "Arch DoomKnight\u0027s Edge", "Escherion\u0027s Helm", "Legendary Sword of Dragon Control", "Hanzamune Dragon Koi Blade", "Wolfwing Armor", "One Eyed Doll Breaker", "Ledgermayne", "Tibicenas", "Soul of Chaos Armor", "Chaos Lionfang Armor", "Shorn Chaos King Crown", "Xiang Chaos", "Drakath\u0027s Sword", "Chaorrupted Hourglass", "Chaotic Power"];
    this.Q4items = ["Arch DoomKnight", "Arch DoomKnight Open Helm", "Arch DoomKnight Helm", "Ultimate Darkness Gem", "Undead Energy", "(Necro) Scroll of Dark Arts", "Doom Heart", "Dread Knight Cleaver", "Reaper\u0027s Soul", "Desolich\u0027s Undead Eye"];
    this.Combined = Array.from(this.Q1items.Concat(this.Q2items).Concat(this.Q3items).Concat(this.Q4items) || []);
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get LOC() { return __singleton("Core13LoC"); }
  set LOC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DoAll();
    Core.SetOptions(false);
  }
  DoAll(ArmorOnly = false, BankRewards = false) {
    this.AMeansToAnEnd(ArmorOnly);
    if (BankRewards) {
      Core.ToBank(this.Combined);
    }
  }
  GatheringPower() {
    if (Core.CheckInventory("Arch DoomKnight Cape", false)) {
      return;
    }
    this.LOC.Wolfwing();
    this.Farm.EvilREP(7);
    Core.AddDrop(this.Q1items);
    Core.EnsureAccept(6795);
    Core.EquipClass(ClassType.Farm);
    this.Farm.BattleUnderB("Undead Energy", 1800);
    Core.KillMonster("noxustower", "r13", "Left", "*", "Human Souls", 500, false);
    Core.HuntMonster("lair", "Water Draconian", "Dragon Energy", 600, false);
    Core.EnsureComplete(6795);
    Core.ToBank(this.Q1items);
  }
  DeathsDoor() {
    if (!Core.isCompletedBefore(6796)) {
      this.GatheringPower();
    }
    if (Core.CheckInventory(["Arch DoomKnight Cape Sword", "Arch DoomKnight Polearm"], false)) {
      return;
    }
    Core.AddDrop(this.Q2items);
    Core.EnsureAccept(6796);
    Core.EquipClass(ClassType.Solo);
    Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Death\u0027s Power", 1, false);
    Core.KillMonster("shadowattack", "Boss", "Left", "Death", "Souls of the Dead", 400, false);
    Core.EnsureComplete(6796);
    Core.ToBank(this.Q2items);
  }
  ChaoticLords() {
    if (!Core.isCompletedBefore(6797)) {
      this.DeathsDoor();
    }
    if (Core.CheckInventory(["Arch DoomKnight Sword", "Arch DoomKnight\u0027s Edge"], false)) {
      return;
    }
    Core.AddDrop(this.Q3items);
    Core.AddDrop(25286);
    Core.EnsureAccept(6797);
    Core.EquipClass(ClassType.Solo);
    Core.KillEscherion("Escherion\u0027s Helm");
    Core.KillEscherion("Chaotic Power", 13);
    Core.KillVath("Legendary Sword of Dragon Control", false);
    Core.KillKitsune("Hanzamune Dragon Koi Blade");
    Core.HuntMonster("Wolfwing", "Wolfwing", "Wolfwing Armor", false);
    Core.HuntMonster("palooza", "Kimberly", "One Eyed Doll Breaker", false);
    Core.HuntMonster("Ledgermayne", "Ledgermayne", "Ledgermayne", false);
    Core.HuntMonster("djinn", "Tibicenas", "Tibicenas", false);
    Core.HuntMonster("dreamnexus", "Khasaanda", "Soul of Chaos Armor", false);
    Bot.Quests.UpdateQuest(2814);
    Core.HuntMonster("stormtemple", "Chaos Lord Lionfang", "Chaos Lionfang Armor", false);
    Core.HuntMonster("swordhavenfalls", "Chaos Lord Alteon", "Shorn Chaos King Crown", false);
    Core.KillXiang("Xiang Chaos");
    while ((!Bot.ShouldStop() && !Core.CheckInventory(25286))) {
      Core.HuntMonster("ultradrakath", "Champion of Chaos");
    }
    Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false);
    Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Chaorrupted Hourglass", false);
    Core.EnsureComplete(6797);
    Core.ToBank(this.Q3items);
  }
  AMeansToAnEnd(ArmorOnly = false, HelmOnly = false) {
    if (!Core.isCompletedBefore(6798)) {
      this.ChaoticLords();
    }
    if (((HelmOnly && Core.CheckInventory("Arch DoomKnight Helm")) || ((ArmorOnly && Core.CheckInventory("Arch DoomKnight"))))) {
      return;
    } else {
      if (Core.CheckInventory(["Arch DoomKnight", "Arch DoomKnight Open Helm", "Arch DoomKnight Helm"], false)) {
        return;
      }
    }
    Core.AddDrop(this.Q4items);
    Core.EnsureAccept(6798);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("shadowfallwar", "Skeletal Fire Mage", "Ultimate Darkness Gem", 50, false);
    this.Farm.BattleUnderB("Undead Energy", 2000);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("epicvordred", "Ultra Vordred", "(Necro) Scroll of Dark Arts", 2, false);
    Core.HuntMonster("sepulchurebattle", "ULTRA Sepulchure", "Doom Heart", false);
    Core.HuntMonster("sepulchure", "Dark Sepulchure", "Dread Knight Cleaver", false);
    Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Soul", 1, false);
    Core.HuntMonster("Desolich", "Desolich", "Desolich\u0027s Undead Eye", 2, false);
    Core.EnsureComplete(6798);
    Core.ToBank(this.Q4items);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchDoomKnight();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
