// Transpiled by AQMS Roslyn AST Transpiler from Good/GearOfAwe/Awescended.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Good/GearOfAwe/CoreAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/ArmorOfAwe.js");
if (typeof Include === "function") Include("Good/GearOfAwe/HelmOfAwe.js");
if (typeof Include === "function") Include("Good/SilverExaltedPaladin.js");
if (typeof Include === "function") Include("Other/Weapons/FortitudeAndHubris.js");
if (typeof Include === "function") Include("Other/Weapons/ShadowReaperOfDoom.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/J6Saga.js");
if (typeof Include === "function") Include("Story/Nation/Bamboozle.js");
if (typeof Include === "function") Include("Story/ThroneofDarkness/CoreToD.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Extra/HatchTheEgg.js");
if (typeof Include === "function") Include("Other/MysteriousEgg.js");
if (typeof Include === "function") Include("Other/ShadowDragonDefender.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("Evil/SepulchuresOriginalHelm.js");
if (typeof Include === "function") Include("Evil/ADK.js");
if (typeof Include === "function") Include("Story/DjinnGate.js");

var Awescended = globalThis.Awescended = class Awescended {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get AweArmor() { return __singleton("ArmorOfAwe"); }
  set AweArmor(_v) {}
  get Helm() { return __singleton("HelmOfAwe"); }
  set Helm(_v) {}
  get Pal() { return __singleton("SEP"); }
  set Pal(_v) {}
  get FaH() { return __singleton("FandH"); }
  set FaH(_v) {}
  get SRoD() { return __singleton("SRoD"); }
  set SRoD(_v) {}
  get SDD() { return __singleton("GetSDD"); }
  set SDD(_v) {}
  get Armor() { return __singleton("DrakathArmorBot"); }
  set Armor(_v) {}
  get Seppy() { return __singleton("SepulchuresOriginalHelm"); }
  set Seppy(_v) {}
  get ADK() { return __singleton("ArchDoomKnight"); }
  set ADK(_v) {}
  get J6() { return __singleton("J6Saga"); }
  set J6(_v) {}
  get Under() { return __singleton("BattleUnder"); }
  set Under(_v) {}
  get Bam() { return __singleton("Bamboozle"); }
  set Bam(_v) {}
  get Djinn() { return __singleton("DjinnGateStory"); }
  set Djinn(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAwe();
    Core.SetOptions(false);
  }
  GetAwe() {
    if (!Core.isCompletedBefore(8042)) {
      this.Story.PreLoad(this);
      if (!this.Story.QuestProgression(8035)) {
        this.Farm.Experience(25);
        Core.EnsureAccept(8035);
        Core.KillMonster("uppercity", "r3", "Left", "Chaos Egg", "Fossilized Egg Yolk", 12);
        Bot.Quests.UpdateQuest(567);
        Core.KillMonster("lycanwar", "Boss", "Left", "Edvard", "Stone Mask");
        Core.HuntMonster("odokuro", "O-dokuro", "Ancient Bone", 6);
        Core.HuntMonster("cornelis", "Stone Golem", "Block Head", false);
        Core.EnsureComplete(8035);
      }
      if (!this.Story.QuestProgression(8036)) {
        Core.EnsureAccept(8036);
        Core.KillMonster("deathsrealm", "Frame3", "Down", "Undead Mage", "Enchanted Manuscript", 8);
        Core.EquipCached();
        Core.KillMonster("citadel", "m14", "Left", "Grand Inquisitor", "Rite of Renewal");
        Core.KillMonster("marsh", "Forest3", "Left", "Dark Witch", "Coven\u0027s Sigil");
        Core.KillMonster("gilead", "r4", "Left", "*", "Spell Stone", 10);
        Core.EnsureComplete(8036);
      }
      if (!this.Story.QuestProgression(8037)) {
        Core.EnsureAccept(8037);
        Core.Join("thunderfang", "r2", "Left");
        Core.KillMonster("thunderfang", "r2", "Left", "Energy Elemental", "Supercharged Gem", 8);
        Core.HuntMonster("lab", "Frank", "Lightning Capacitor", 5);
        Core.KillMonster("boxes", "Boss", "Center", "Sneeviltron", "Wooden Control Panel");
        Core.KillMonster("mqlesson", "Boss", "Left", "Dragonoid", "Dragonoid Core");
        Core.EnsureComplete(8037);
      }
      if (!this.Story.QuestProgression(8038)) {
        Core.EnsureAccept(8038);
        Core.KillMonster("yokaiwar", "Boss", "Left", "O-dokuro\u0027s Head", "O-dokuro\u0027s Tooth", false);
        Core.KillMonster("wardwarf", "r4", "Left", "D\u0027wain Jonsen", "D\u0027wain Jonsen\u0027s Stinger");
        Core.KillMonster("mythsongwar", "War2", "Left", "*", "Music Pirate\u0027s Instrument of War", 6);
        Bot.Quests.UpdateQuest(1170);
        Core.KillMonster("shadowfallwar", "Inside", "Right", "Noxus", "Noxus\u0027 Necromancy Robe");
        Core.EnsureComplete(8038);
      }
      if (!this.Story.QuestProgression(8039)) {
        Core.EnsureAccept(8039);
        Core.HuntMonster("crashsite", "Barrier Bot", "Dwakel Shield Generator", 2);
        Core.HuntMonster("crashsite", "Dwakel Warrior", "Dwakel Weapon", 10);
        Core.HuntMonster("crashsite", "Mithril Man", "Mithril Man\u0027s Power Armor", 1);
        Core.HuntMonster("crashsite", "ProtoSartorium", "Protosartorium\u0027s Power Armor", 1);
        Core.EnsureComplete(8039);
      }
      if (!this.Story.QuestProgression(8040)) {
        this.Farm.Experience(50);
        Core.EquipClass(ClassType.Solo);
        Core.EnsureAccept(8040);
        Core.KillMonster("ledgermayne", "Boss", "Left", "Ledgermayne", "The Supreme Arcane Staff", false);
        this.Adv.BuyItem("doomwood", 276, "Blinding Light of Destiny Handle");
        this.SRoD.ShadowReaperOfDoom();
        this.Farm.BladeofAweREP(10, true);
        Core.EquipClass(ClassType.Farm);
        Core.KillMonster("cornelis", "Side1", "Left", "Gargoyle", "Mirror Shield Fragment", 50, false);
        Core.EnsureComplete(8040);
      }
      if (!this.Story.QuestProgression(8041)) {
        this.Farm.Experience(75);
        Core.EnsureAccept(8041);
        if (!Core.CheckInventory("Vaden\u0027s Helm")) {
          Core.EquipClass(ClassType.Solo);
          Core.KillMonster("bonecastlec", "r25", "Bottom", "Vaden", "Vaden Helm Token", 333, false);
          while (!Core.CheckInventory("Vaden\u0027s Helm")) {
            Core.BuyItem("bonecastlec", 1242, "Vaden\u0027s Helm", 3740);
            Core.Sleep(500);
          }
        }
        Core.EquipClass(ClassType.Farm);
        this.ArmorOfZular();
        this.FaH.FortitudeAndHubris();
        this.SDD.ShadowDragonDefender();
        this.Pal.SilverExaltedPaladin();
        this.Bam.BamboozleQuest();
        this.J6.J6();
        if (!Core.CheckInventory(60685)) {
          Core.AddDrop(60685);
          Core.EnsureAccept(8043);
          this.Adv.BuyItem("crashruins", 1212, "Valoth\u0027s Broken Cannon");
          this.Adv.BuyItem("hyperspace", 603, "Peanut");
          if (!Core.CheckInventory("Floozer")) {
            Core.FarmingLogger("Floozer");
            Core.AddDrop("Floozer");
            Core.EnsureAccept(7290);
            if (!Core.CheckInventory("Rainbow Moonstone")) {
              Core.AddDrop("Rainbow Moonstone");
              Core.EnsureAccept(7291);
              Core.HuntMonster("earthstorm", "Sapphire Golem", "Chip of Sapphire");
              Core.HuntMonster("earthstorm", "Ruby Golem", "Chip of Ruby");
              Core.HuntMonster("earthstorm", "Emerald Golem", "Chip of Emerald");
              Core.HuntMonster("earthstorm", "Diamond Golem", "Chip of Diamond");
              Core.EnsureComplete(7291);
              Bot.Wait.ForDrop("Rainbow Moonstone");
              Bot.Wait.ForPickup("Rainbow Moonstone");
            }
            Core.EnsureComplete(7290);
            Bot.Wait.ForDrop("Floozer");
            Bot.Wait.ForPickup("Floozer");
          }
          Core.EnsureComplete(8043);
          Bot.Wait.ForDrop("Valoth\u0027s Cannon of Doom");
          Bot.Wait.ForPickup("Valoth\u0027s Cannon of Doom");
        }
        Core.EnsureComplete(8041);
      }
      if (!this.Story.QuestProgression(8042)) {
        this.Farm.Experience(100);
        Core.EnsureAccept(8042);
        this.AweArmor.GetArmor();
        this.Helm.GetHoA();
        this.Seppy.DoAll();
        Core.ToBank(this.Seppy.GravelynsDoomFireTokenItems);
        this.ADK.DoAll(true);
        Core.Unbank("Arch DoomKnight");
        this.Armor.DrakathOriginalArmor();
        Core.EnsureAccept(8042);
        Core.HuntMonster("ectocave", "Ektorax", "Bin Jett\u0027s Salvaged Armor Part", 50, false);
        Core.Unbank(`GOLD Boost! (60 min)`, "Doom GOLD\u00A0Boost!\u00A0(60\u00A0min)", "GOLD Boost!\u00A0(20\u00A0min)");
        (Bot.Boosts.UseGoldBoost = true);
        Core.EnsureComplete(8042);
        (Bot.Boosts.UseGoldBoost = false);
      }
    }
    if (Core.CheckInventory(["Awescended", "Awescended Omni Armblades", "Awescended Omni Cowl", "Awescended Omni Wings"])) {
      return;
    }
    Core.BuyItem("museum", 1994, "Awescended");
    Core.BuyItem("museum", 1994, "Awescended Omni Armblades");
    Core.BuyItem("museum", 1994, "Awescended Omni Cowl");
    Core.BuyItem("museum", 1994, "Awescended Omni Wings");
    Core.Logger("Awescended Set Bought, Congratulations!");
  }
  ArmorOfZular() {
    if (Core.CheckInventory("Armor of Zular")) {
      return;
    }
    Core.AddDrop("Armor of Zular", "Djinn\u0027s Essence");
    Core.EquipClass(ClassType.Farm);
    this.Djinn.DjinnGate();
    Core.Unbank("Armor of Zular");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new Awescended();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
