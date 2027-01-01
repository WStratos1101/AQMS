// Transpiled by AQMS Roslyn AST Transpiler from Evil/VordredsArmor.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Doomwood/CoreDoomwood.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");

var VordredArmor = globalThis.VordredArmor = class VordredArmor {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get DW() { return __singleton("CoreDoomwood"); }
  set DW(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetVordredsArmor();
    Core.SetOptions(false);
  }
  GetVordredsArmor(DMN = false) {
    if ((DMN && Core.isCompletedBefore(8380))) {
      return;
    }
    if (Core.CheckInventory("Empowered Vordred\u0027s Armor")) {
      return;
    }
    this.Story.PreLoad(this);
    this.DW.DoomwoodPart3();
    this.Farm.Experience(60);
    if (!this.Story.QuestProgression(8376)) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(8376);
      Core.HuntMonster("warundead", "Skeletal Fire Mage", "Undead Army Skull", 1000, false);
      Core.EnsureComplete(8376);
    }
    if (!this.Story.QuestProgression(8377)) {
      Core.EnsureAccept(8377);
      if (!Core.CheckInventory("Screaming Might")) {
        Core.HuntMonster("dagefortress", "Scorned Knight", "Dark Palace Token", 10, false);
        this.Adv.BuyItem("dagefortress", 1144, "Screaming Might");
      }
      Core.HuntMonster("graveyard", "Big Jack Sprat", "Bone Axe", false);
      Core.HuntMonster("battleundera", "Angry Undead Giant", "Spine Gripper", false);
      Core.HuntMonster("marsh", "Dreadspider", "Dread Staff", false);
      Core.KillMonster("Odokuro", "Boss", "Left", "O-Dokuro", "O-dokuro Blade", false);
      this.Farm.ArcangroveREP();
      this.Adv.BuyItem("arcangrove", 214, "Ancient Skull Blade");
      this.Farm.DoomWoodREP();
      Core.HuntMonster("dragonheart", "Avatar of Desolich", "Dracolich Destroyer Scythe", false);
      Core.HuntMonster("dragonbone", "Gorgorath", "Boneblade of Gorgorath", false);
      Core.EnsureComplete(8377);
    }
    if (!this.Story.QuestProgression(8378)) {
      Core.EnsureAccept(8378);
      this.Farm.EvilREP();
      this.Adv.BuyItem("Shadowfall", 89, "Shadow Lich");
      Core.KillEscherion("Escherion\u0027s Robe");
      Core.HuntMonster("battleundera", "Bone Terror", "Undead Terror Armor", false);
      Core.HuntMonster("necrocavern", "Shadow Dragon", "Skulls of the Necromancer", false);
      if (!Core.CheckInventory("Undead Warrior Executioner")) {
        if (!Core.CheckInventory("Dage\u0027s Approval", 100)) {
          Core.HuntMonster("evilwardage", "Bloodfiend", "Dage\u0027s Approval", 100, false);
        }
        if (!Core.CheckInventory("Dage\u0027s Favor", 75)) {
          Core.HuntMonster("evilwardage", "Bloodfiend", "Dage\u0027s Favor", 75, false);
        }
        if (!Core.CheckInventory("Undead Warrior Bruiser")) {
          Core.HuntMonster("underworld", "Revontheus ", "Undead Warrior Bruiser", false);
        }
        this.Adv.BuyItem("evilwardage", 454, "Undead Warrior Executioner");
      }
      Core.EnsureComplete(8378);
    }
    if (!this.Story.QuestProgression(8379)) {
      Core.EnsureAccept(8379);
      Core.HuntMonster("desolich", "Desolich", "Desolich\u0027s Skull", 5, false);
      Core.EquipClass(ClassType.Solo);
      Core.KillMonster("doomvaultb", "r26", "Left", "Undead Raxgore", "Undead Raxgore\u0027s Skull", 10, false);
      Core.HuntMonster("frozenlair", "Legion Lich Lord", "Legion Lich Lord\u0027s Skull", 15, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("thevoid", "Reaper", "Reaper\u0027s Skull", 20, false);
      Core.EnsureComplete(8379);
    }
    if (!this.Story.QuestProgression(8380)) {
      Core.EnsureAccept(8380);
      Core.HuntMonster("epicvordred", "Ultra Vordred", "(Necro) Scroll of Dark Arts", 1, false);
      Core.HuntMonster("lightguardwar", "Extreme Noxus", "Noxus Runes", false);
      this.Adv.BuyItem("necrotower", 282, "Sally\u0027s Necronomicon");
      Core.EquipClass(ClassType.Farm);
      Bot.Quests.UpdateQuest(2059);
      Core.KillMonster("necrodungeon", "r22", "Down", "*", "Ancient Evil of the Necropolis", false);
      Core.EnsureComplete(8380);
      if (DMN) {
        return;
      }
    }
    if (!this.Story.QuestProgression(8381)) {
      Core.EquipClass(ClassType.Solo);
      Core.EnsureAccept(8381);
      if (!Core.CheckInventory("Sepulchure\u0027s DoomKnight Armor")) {
        this.SDKA.DoAll();
      }
      if ((!Core.CheckInventory("Vordred\u0027s Armor") && Bot.Quests.IsUnlocked(8381))) {
        this.Adv.BuyItem("stonewood", 2063, "Vordred\u0027s Armor");
      }
      Core.HuntMonster("epicvordred", "Ultra Vordred", "Ultra Vordred Beat Up");
      Core.EnsureComplete(8381);
    }
  }
  EspeciallyUnbrokenSkull(quant = 500) {
    if (Core.CheckInventory("Especially Unbroken Skull", quant)) {
      return;
    }
    Core.AddDrop("Especially Unbroken Skull");
    Core.EquipClass(ClassType.Farm);
    if (Core.IsMember) {
      Core.RegisterQuests(8411);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Especially Unbroken Skull", quant))) {
        Core.EnsureAccept(8411);
        Core.HuntMonster("warundead", "Undead Mage", "Unbroken Skulls", 100, false);
        Core.HuntMonster("warundead", "Summon Lich", "Summon Lich\u0027s Orb", 1, false);
        Core.EnsureComplete(8411);
        Bot.Wait.ForPickup("Especially Unbroken Skull");
      }
      Core.CancelRegisteredQuests();
    } else {
      Core.RegisterQuests(8341);
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Especially Unbroken Skull", quant))) {
        Core.HuntMonster("warundead", "Undead Mage", "Unbroken Skulls", 100, false);
        Bot.Wait.ForPickup("Especially Unbroken Skull");
      }
    }
    Core.CancelRegisteredQuests();
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new VordredArmor();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
