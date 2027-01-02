// Transpiled by AQMS Roslyn AST Transpiler from Story/DjinnGate.cs
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");

var DjinnGateStory = globalThis.DjinnGateStory = class DjinnGateStory {
  constructor() {
    this.drops = ["Armor of Zular", "Djinn\u0027s Essence", "Unseen Essence", "Fangs of the Lion", "Claws of the Daeva", "Light of the Serpent", "Pike of the Shimmering Sands", "Reavers of the Gilded Sun"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.DjinnGate();
    Core.SetOptions(false);
  }
  DjinnGate() {
    if ((Core.isCompletedBefore(7312) && Core.isCompletedBefore(6161))) {
      return;
    }
    this.Story.PreLoad(this);
    Core.AddDrop(this.drops);
    if (!this.Story.QuestProgression(6153)) {
      Core.EnsureAccept(6153);
      if ((!Core.CheckInventory("Fragment 1") || !Core.CheckInventory("Fragment 4"))) {
        Core.JoinSWF("mobius", "ChiralValley/town-Mobius-21Feb14.swf");
        Core.KillMonster("mobius", "Slugfit", "Bottom", "Slugfit", "Fragment 1", false);
        Core.KillMonster("mobius", "Slugfit", "Bottom", "Cyclops Warlord", "Fragment 4", false);
      }
      Core.KillMonster("faerie", "TopRock", "Left", "*", "Fragment 2");
      Core.KillMonster("faerie", "Side4", "Right", "*", "Fragment 3");
      Core.KillMonster("cornelis", "Side1", "Left", "*", "Fragment 5");
      Core.EnsureComplete(6153);
      Core.ToBank(this.drops);
    }
    if (!this.Story.QuestProgression(6154)) {
      Core.EnsureAccept(6154);
      Core.KillMonster("arcangrove", "Left", "Left", "*", "Fragment 6");
      Core.KillMonster("cloister", "r8", "Left", "*", "Fragment 7");
      Core.KillMonster("gilead", "Fail", "Right", "Bubblin", "Fragment 8");
      Core.KillMonster("natatorium", "r3", "Left", "Merdraconian", "Fragment 9");
      Core.KillMonster("mafic", "r2", "Left", "*", "Fragment 10");
      Core.EnsureComplete(6154);
      Core.ToBank(this.drops);
    }
    if (!this.Story.QuestProgression(6155)) {
      Core.EnsureAccept(6155);
      Core.KillMonster("mythsong", "Hill", "Right", "*", "Fragment 11");
      Core.HuntMonster("palooza", "Rock Lobster", "Fragment 12");
      Core.HuntMonster("palooza", "Stinger", "Fragment 13");
      Core.HuntMonster("beehive", "Killer Queen Bee", "Fragment 14");
      Core.HuntMonster("palooza", "Mozard", "Fragment 15");
      Core.EnsureComplete(6155);
      Core.ToBank(this.drops);
    }
    if (!this.Story.QuestProgression(6156)) {
      Core.EnsureAccept(6156);
      Core.KillMonster("forestchaos", "Boss", "Left", "*", "Fragment 16");
      Core.KillMonster("guru", "Field2", "Left", "*", "Fragment 17");
      Core.KillMonster("marsh", "Forest3", "Left", "Dark Witch", "Fragment 18");
      Core.KillMonster("marsh", "Forest3", "Left", "Spider", "Fragment 19");
      Core.KillMonster("marsh2", "End", "Left", "Soulseeker", "Fragment 20");
      Core.EnsureComplete(6156);
      Core.ToBank(this.drops);
    }
    if (!this.Story.QuestProgression(6157)) {
      Core.EnsureAccept(6157);
      Core.KillMonster("pirates", "End", "Left", "Shark Bait", "Fragment 21");
      Core.KillMonster("pirates", "End", "Left", "Fishwing", "Fragment 25");
      Core.KillMonster("yokairiver", "r2", "Left", "Kappa Ninja", "Fragment 22");
      Core.KillMonster("bamboo", "Enter", "Spawn", "*", "Fragment 23");
      Core.KillMonster("yokaiwar", "War2", "Left", "Samurai Nopperabo", "Fragment 24");
      Core.EnsureComplete(6157);
      Core.ToBank(this.drops);
    }
    if (!this.Story.QuestProgression(6158)) {
      Core.EnsureAccept(6158);
      Core.EquipClass(ClassType.Solo);
      this.Adv.GearStore(true);
      Core.KillDoomKitten("Potent DoomKitten Mana", true);
      this.Adv.GearStore(true, true);
      Core.KillMonster("bloodtitan", "Ultra", "Left", "*", "Potent Blood Titan Mana");
      Core.KillTrigoras("Potent Trigoras Mana", true);
      Core.KillMonster("phoenixrise", "r8", "Left", "*", "Potent CinderClaw Mana");
      Core.KillMonster("thevoid", "r16", "Left", "*", "Potent Reaper Mana");
      Core.EnsureComplete(6158);
    }
    this.Story.MapItemQuest(6159, "djinngate", 5571, 5, false);
    if (!this.Story.QuestProgression(6160)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(6160);
      Core.HuntMonster("djinngate", "Harpy", "Djinn\u0027s Essence", 100, false);
      Core.EnsureComplete(6160);
    }
    if (!this.Story.QuestProgression(6160)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(6161);
      Core.HuntMonster("djinngate", "Gedoz", "Gedoz the Malignant Defeated");
      Core.EnsureComplete(6161);
    }
    this.Story.KillQuest(6161, "DjinnGate", "Gedoz");
    if (!this.Story.QuestProgression(6162)) {
      Core.EnsureAccept(6162);
      Core.HuntMonster("djinngate", "Harpy", "Potent Harpy Mana", 2);
      Core.HuntMonster("djinngate", "Lamia", "Potent Lamia Mana", 2);
      Core.EnsureComplete(6162);
    }
    this.Story.KillQuest(7301, "AshfallCamp", "Smoldur");
    this.Story.KillQuest(7302, "LavaRun", "Phedra");
    this.Story.KillQuest(7303, "Marsh", "Dark Witch");
    this.Story.KillQuest(7304, "AirStorm", "Energy Tornado");
    this.Story.KillQuest(7305, "DragonPlane", "Moganth");
    this.Story.KillQuest(7306, "MountainPath", "Balboa");
    this.Story.KillQuest(7307, "Natatorium", "Marianus");
    this.Story.KillQuest(7308, "IcePlane", "Frostblade");
    this.Story.KillQuest(7309, "Pyramid", "Mummy");
    this.Story.KillQuest(7310, "DreadSpace", "Dread Space");
    this.Story.KillQuest(7311, "ShadowVault", "Ancient Doomknight");
    this.Story.KillQuest(7312, "CelestialArenaD", "Queen of Hope");
    Core.ToBank(this.drops);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DjinnGateStory();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
