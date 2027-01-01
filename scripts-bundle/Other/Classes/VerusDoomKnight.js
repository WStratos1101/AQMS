// Transpiled by AQMS Roslyn AST Transpiler from Other/Classes/VerusDoomKnight.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");
if (typeof Include === "function") Include("Evil/NSoD/CoreNSOD.js");
if (typeof Include === "function") Include("Other/MergeShops/TerminaTempleMerge.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DoomPirateStory.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/MergeShops/DoomPirateHaulMerge.js");
if (typeof Include === "function") Include("Prototypes/InfernalArenaLW.js");

var VerusDoomKnightClass = globalThis.VerusDoomKnightClass = class VerusDoomKnightClass {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SOH() { return __singleton("SepulchuresOriginalHelm"); }
  set SOH(_v) {}
  get ADK() { return __singleton("ArchDoomKnight"); }
  set ADK(_v) {}
  get SRoD() { return __singleton("SRoD"); }
  set SRoD(_v) {}
  get TTMerge() { return __singleton("TerminaTempleMerge"); }
  set TTMerge(_v) {}
  get DPHM() { return __singleton("DoomPirateHaulMerge"); }
  set DPHM(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Infernal() { return __singleton("InfernalArenaLW"); }
  set Infernal(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetClass();
    Core.SetOptions(false);
  }
  GetClass(rankup = true) {
    if (Core.CheckInventory("Verus DoomKnight")) {
      return;
    }
    this.Story.PreLoad(this);
    this.Farm.Experience(80);
    Core.EquipClass(ClassType.Solo);
    if (!this.Story.QuestProgression(9411)) {
      Core.EnsureAccept(9411);
      Core.HuntMonster("underrealm", "Fear", "Fear\u0027s Bones", 13, false);
      Core.HuntMonster("brainmeat", "Brain Matter", "Gray Matter", 13, false);
      Bot.Quests.UpdateQuest(8777);
      Core.HuntMonster("titanattack", "Titanic DoomKnight", "Titanic Spine", 13, false);
      Core.HuntMonsterMapID("valleyofdoom", 25, "Doom Knight Plating", 13, false);
      Core.EnsureComplete(9411);
    }
    if (!this.Story.QuestProgression(9412)) {
      this.Farm.Experience(50);
      Core.EnsureAccept(9412);
      Core.HuntMonsterMapID("necrodungeon", 47, "The Mask of the Skulls", false);
      Core.HuntMonster("lumafortress", "Corrupted Luma", "Doom Worshipper\u0027s Blade Of Doom", false);
      Core.Logger(" \u0022Empress\u0027 ShadowCloak\u0022 \u0027s Droprate is fairly low... so dont complain if it takes \u0022hours\u0022 according to reddit... ");
      Core.HuntMonster("innershadows", "Krahen", "Empress\u0027 ShadowCloak", false);
      Bot.Quests.UpdateQuest(7646);
      Core.HuntMonster("techfortress", "MechaVortrix", "Cybernetic Doom Blade", false);
      Core.GhostItem(55823, "Kyger", 1, false, ItemCategory.Pet, "Time for training!", 1);
      Bot.Quests.UpdateQuest(7650);
      Core.HuntMonsterMapID("stonewooddeep", 16, "Asherion Armor", false);
      Core.EnsureComplete(9412);
    }
    if (!this.Story.QuestProgression(9413)) {
      this.Farm.Experience(60);
      Core.EnsureAccept(9413);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("brightshadow", "Shadowflame Paladin", "Shadowflame Spike", 150, false);
      Core.HuntMonster("fiendshard", "Paladin Fiend", "Light Fiend Horn", 150, false);
      Core.HuntMonster("legionarena", "Dark Legion Paladin", "Underworld Soul Glow", 50, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("noxustower", "General Goldhammer", "Gold Hammer Chip", false);
      Core.HuntMonster("chaoslab", "Chaos Artix", "Shimmering Tentacle", 20, false);
      Core.EnsureComplete(9413);
    }
    if (!this.Story.QuestProgression(9417)) {
      this.Farm.Experience(70);
      this.Farm.EvilREP();
      Bot.Quests.UpdateQuest(3773);
      Core.EnsureAccept(9417);
      Core.Logger(("The map \u0022Wanders\u0022, is a bit broke,\n" + "it will take a minute to hunt the mosnter"));
      Core.HuntMonsterMapID("wanders", 46, "Trace of Light", 8, false);
      Core.HuntMonster("lightguardwar", "Extreme Noxus", "Trace of Dark", 8, false);
      Core.HuntMonster("eternalchaos", "Bandit Drakath", "Trace of Wind", 8, false);
      Core.HuntMonster("quibblehunt", "Entropy Dragon", "Trace of Earth", 8, false);
      Core.HuntMonster("crashsite", "ProtoSartorium", "Trace of Energy", 8, false);
      Core.HuntMonster("northlands", "Aisha\u0027s Drake", "Trace of Ice", 8, false);
      Core.HuntMonster("deepchaos", "Kathool", "Trace of Water", 8, false);
      Core.HuntMonster("drakonnan", "Ultra Drakonnan", "Trace of Fire", 8, false);
      Core.HuntMonster("battlefowl", "Zeuster Projection", "Trace of Bacon", false);
      Core.EnsureComplete(9417);
    }
    if (!this.Story.QuestProgression(9416)) {
      Core.EnsureAccept(9416);
      Core.HuntMonster("ultraalteon", "Ultra Chaos Alteon", "Soul of Alteon", 40, false);
      Core.HuntMonster("ebondungeon", "Dethrix", "Soul of Dethrix", 40, false);
      Core.HuntMonster("shadowstrike", "Sepulchuroth", "Soul of Sepulchuroth", 40, false);
      Core.HuntMonster("ultradrakath", "Champion of Chaos", "Soul of Drakath", 40, false);
      Core.HuntMonster("ebilcorphq", "Gravelyn", "Soul of Gravelyn", 40, false);
      Core.HuntMonster("shadowvoid", "Fragment of Doom", "Soul of Doom", 40, false);
      Core.EnsureComplete(9416);
    }
    if (!this.Story.QuestProgression(9418)) {
      this.Farm.Experience(80);
      Core.EnsureAccept(9418);
      this.Adv.GearStore(true);
      Core.KillDoomKitten("Doomkitten\u0027s Molar", 20, false);
      this.Adv.GearStore(true, true);
      this.Infernal.FarmDeadlyDuo("Deadly Duo\u0027s Decayed Denture", 10);
      Core.EquipClass(ClassType.Solo);
      this.AOR.FightVoiceInTheSea("Maw of the Sea", 10);
      let energyNeeded = 0;
      if (!Core.CheckInventory("Xyfrag\u0027s Slimy Tooth", 5)) {
        (energyNeeded += 250);
      }
      if (!Core.CheckInventory("Nerfkitten\u0027s Fang", 3)) {
        (energyNeeded += 150);
      }
      if ((energyNeeded > 0)) {
        Core.HuntMonster("thevoid", "Ninja", "Void Energy", energyNeeded, false);
      }
      this.Adv.BuyItem("thevoid", 1406, "Xyfrag\u0027s Slimy Tooth", 5);
      this.Adv.BuyItem("thevoid", 1406, "Nerfkitten\u0027s Fang", 3);
      Core.EnsureComplete(9418);
    }
    if (!this.Story.QuestProgression(9414)) {
      Core.EnsureAccept(9414);
      this.SRoD.ShadowReaperOfDoom();
      this.SOH.DoAll();
      this.ADK.AMeansToAnEnd(true);
      this.TTMerge.BuyAllMerge("Dragonlord of Evil");
      this.DPHM.BuyAllMerge("DoomTech DoomKnight");
      Core.Unbank("Dragonlord of Evil", "DoomTech DoomKnight", "Arch DoomKnight Helm", "Sepulchure\u0027s Original Helm", "ShadowReaper Of Doom");
      Core.EnsureComplete(9414);
    }
    if (!this.Story.QuestProgression(9419)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(9419);
      Core.HuntMonster("citadelruins", "Inquisitor Hobo", "Inquisitor Bones", 1000000, false);
      Core.HuntMonster("deltavcore", "Pistol Guard", "Refined Metal", 1000000, false);
      Core.HuntMonster("etherwardes", "Earth Dragon Warrior", "Dragon Skin", 1000000, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("necrocavern", "Chaos Vordred", "PaladinSlayer\u0027s Skull", 100000, false);
      Core.EnsureComplete(9419);
    }
    Core.BuyItem("terminatemple", 2343, "Verus DoomKnight");
    if (rankup) {
      this.Adv.RankUpClass("Verus DoomKnight");
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VerusDoomKnightClass();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
