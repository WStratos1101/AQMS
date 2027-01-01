// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/VoidAvengerScythe.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Nation/EmpoweringItems.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");

var VoidAvengerScythe = globalThis.VoidAvengerScythe = class VoidAvengerScythe {
  constructor() {
    this.DontPreconfigure = true;
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get NSoD() { return __singleton("CoreNSOD"); }
  set NSoD(_v) {}
  get juggernaut() { return __singleton("JuggernautItemsofNulgath"); }
  set juggernaut(_v) {}
  get Empower() { return __singleton("EmpoweringItems"); }
  set Empower(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.SkewsQuests();
    Core.SetOptions(false);
  }
  SkewsQuests() {
    this.SnowbeardsQuests();
    this.DonnaCharmersQuests();
    if (Core.CheckInventory("Void Avenger Scythe")) {
      return;
    }
    Core.Logger("Farming Void Avenger Scythe.");
    Core.AddDrop("Void Avenger Scythe", "Batwing Scythe");
    Core.EnsureAccept(5025);
    this.Farm.EvilREP();
    Bot.Quests.UpdateQuest(498);
    Core.HuntMonster("darkoviagrave", "Blightfang", "Batwing Scythe", false);
    Core.EquipClass(ClassType.Solo);
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Batwing Scythe"))) {
      Core.EnsureAccept(498);
      Core.HuntMonster("darkoviagrave", "Blightfang", "Blightfang\u0027s Skull", false);
      Core.EnsureComplete(498);
      Bot.Wait.ForPickup("Batwing Scythe");
    }
    this.Nation.FarmDarkCrystalShard(200);
    this.Empower.EmpoweringStuff();
    this.juggernaut.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Ungodly_Reavers_of_Nulgath);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("dragonplane", "Wind Elemental", "Scythe of Sisyphean", false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("void", "Void Dragon", "Heart of the Void", false);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("sepulchure", "Dark Sepulchure", "The Scythe of Eternal Rest", false);
    Core.EquipClass(ClassType.Farm);
    this.Nation.ApprovalAndFavor(1000, 0);
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("dragonheart", "Avatar of Desolich", "Dracolich Destroyer Scythe", false);
    this.NSoD.VoidAuras(150);
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("Citadel", "Burning Witch", "Letter from Asuka and Tendou", false);
    Core.EnsureComplete(5025);
    Bot.Wait.ForPickup("Void Avenger Scythe");
  }
  BatwingScythe() {
    if (Core.CheckInventory("Batwing Scythe")) {
      return;
    }
    Core.AddDrop("Batwing Scythe");
    this.Story.MapItemQuest(494, "darkoviagrave", 97);
    this.Story.KillQuest(495, "darkoviagrave", "Skeletal Fire Mage");
    this.Story.KillQuest(496, "darkoviagrave", "Rattlebones");
    this.Story.KillQuest(497, "darkoviagrave", "Albino Bat");
    if ((!this.Story.QuestProgression(498) || Core.CheckInventory("Batwing Scythe"))) {
      Core.EnsureAccept(498);
      Core.HuntMonster("darkoviagrave", "Blightfang", "Blightfang\u0027s Skull");
      Core.EnsureComplete(498);
    }
    Core.HuntMonster("darkoviagrave", "Blightfang", "Batwing Scythe", false);
  }
  DonnaCharmersQuests() {
    if (Core.isCompletedBefore(327)) {
      return;
    }
    this.Story.KillQuest(324, "pines", "Red Shell Turtle");
    this.Story.KillQuest(325, "pines", "Pine Grizzly");
    this.Story.KillQuest(326, "pines", "LeatherWing");
    this.Story.KillQuest(327, "pines", "LeatherWing");
  }
  SnowbeardsQuests() {
    if (Core.isCompletedBefore(322)) {
      return;
    }
    this.Story.MapItemQuest(319, "tavern", 56, 7);
    this.Story.KillQuest(320, "pines", "Pine Grizzly");
    this.Story.KillQuest(321, "pines", "Red Shell Turtle");
    this.Story.KillQuest(322, "pines", "Twistedtooth");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VoidAvengerScythe();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
