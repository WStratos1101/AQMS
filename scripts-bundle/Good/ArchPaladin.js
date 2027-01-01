// Transpiled by AQMS Roslyn AST Transpiler from Good/ArchPaladin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/Paladin.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/XansLair.js");

var ArchPaladin = globalThis.ArchPaladin = class ArchPaladin {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Pal() { return __singleton("Paladin"); }
  set Pal(_v) {}
  get Xan() { return __singleton("XansLair"); }
  set Xan(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetAP();
    Core.SetOptions(false);
  }
  GetAP(rankUpClass = true, ArmorOnly = false) {
    if (Core.CheckInventory(36920)) {
      if (rankUpClass) {
        this.Adv.RankUpClass("ArchPaladin");
      }
      return;
    }
    this.Story.PreLoad(this);
    this.Farm.GoodREP();
    if ((!Core.IsMember && !Bot.Quests.IsUnlocked(5467))) {
      if (!this.Story.QuestProgression(5463)) {
        this.Story.BuyQuest(5463, "temple", 288, "Stone Paladin Armor");
        this.Farm.Gold(500000);
        this.Story.BuyQuest(5463, "darkthronehub", 1308, "Exalted Paladin Seal");
      }
      if (!this.Story.QuestProgression(5464)) {
        Core.EnsureAccept(5464);
        this.BLOD.UnlockMineCrafting();
        this.Farm.BattleUnderB("Undead Energy", 1000);
        Core.EquipClass(ClassType.Dodge);
        Core.KillMonster("doomvault", "r5", "Left", "Binky", "Binky\u0027s Uni-horn", false, true);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("banished", "Desterrat Moya", "Desterrat Moya Tentacle", true);
        Core.KillMonster("dreadfight", "Enter", "Spawn", "*", "Dreadhaven Helm", true);
        this.Adv.GearStore(true);
        Core.KillDoomKitten("DoomKitten Claw", true);
        this.Adv.GearStore(true, true);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("vordredboss", "Vordred", "Vordred\u0027s Skull", false, true);
        Core.EnsureComplete(5464);
      }
      if (!this.Story.QuestProgression(5465)) {
        Core.EnsureAccept(5465);
        Core.EquipClass(ClassType.Solo);
        Core.KillMonster("xantown", "r8", "Left", "Xan", "Pyromancer Artifact", false);
        if ((Bot.Map.Name() === "xantown")) {
          Core.Jump("r12", "Left");
        }
        Core.HuntMonster("dragonheart", "Proto-Air Dracolich", "Zephyrus Manifesto", false);
        Core.HuntMonster("northstar", "Karok The Fallen", "Karok\u0027s Glaceran Gem", false, true);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("thirdspell", "Mana Phoenix", "Nightmare Kibble", 200, false);
        Core.HuntMonster("thunderfang", "Lightning Ball", "Condensed Energy", false);
        Core.KillMonster("downward", "r11", "Right", "Crystal Mana Construct", "Crystallized Mana Catalyst", false);
        Core.HuntMonster("farm", "Treeant", "Just the Perfect Stick", false);
        Core.EnsureComplete(5465);
      }
      if (!this.Story.QuestProgression(5466)) {
        Core.EnsureAccept(5466);
        Core.BuyItem("castle", 88, "Holy Hand Grenade");
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("manor", "Bird of Paradise", "Feather of Paradise", 20, false);
        Core.KillMonster("doomwood", "r6", "Right", "*", "Shoelace of a Fallen Paladin", 77, false);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonster("fotia", "Amia the Cult Leader", "Eternity Flame", false);
        Core.EnsureComplete(5466);
      }
    } else {
      if ((Core.IsMember && !Bot.Quests.IsUnlocked(5467))) {
        if (!Core.CheckInventory("Silver Paladin")) {
          this.Pal.GetPaladin(false);
        }
        this.Story.ChainQuest((Core.CheckInventory("Silver Paladin") ? 5475 : 5471));
        this.Story.ChainQuest((Core.CheckInventory("Silver Paladin") ? 5476 : 5472));
        this.Story.ChainQuest((Core.CheckInventory("Silver Paladin") ? 5477 : 5473));
        if (!this.Story.QuestProgression((Core.CheckInventory("Silver Paladin") ? 5478 : 5474))) {
          Core.EnsureAccept((Core.CheckInventory("Silver Paladin") ? 5478 : 5474));
          Core.EquipClass(ClassType.Dodge);
          Core.HuntMonster("bosschallenge", "Colossal Primarch", "Primarch\u0027s Hilt", false, true);
          this.Farm.Gold(500000);
          Core.BuyItem("darkthronehub", 1308, "Exalted Paladin Seal");
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("timevoid", "Unending Avatar", "Condensed Mana", false, true);
          Core.EnsureComplete((Core.CheckInventory("Silver Paladin") ? 5478 : 5474));
        }
      }
    }
    if (!this.Story.QuestProgression(5467)) {
      Core.EnsureAccept(5467);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("brightfall", "Painadin Overlord", "Skill Observed", false, true);
      Core.HuntMonster("citadel", "Grand Inquisitor", "Spirit of Vindication", false);
      Core.HuntMonster("alliance", "Good Lieutenant", "Radiant Blade Enhancement", false);
      Core.EnsureComplete(5467);
    }
    if (!this.Story.QuestProgression(5468)) {
      Core.EnsureAccept(5468);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("poisonforest", "Xavier Lionfang", "Divine Elixir", false);
      Core.EquipClass(ClassType.Dodge);
      Core.HuntMonster("ultraalteon", "Ultra Chaos Alteon", "Prayer of Salvation", false, true);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("newfinale", "Alliance Healer", "Acolyte\u0027s Braille", false);
      Core.HuntMonster("skytower", "Dove", "Innocence", 25, false);
      Core.EnsureComplete(5468);
    }
    if (!this.Story.QuestProgression(5469)) {
      Core.AddDrop("Scroll of Ethereal Slumber", "Fists of Fire", "Holy Magic Attunement", "Ring of Mana Transposition");
      Core.EnsureAccept(5469);
      this.Xan.DoAll();
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("xancave", "Shurpu Ring Guardian", "Fists of Fire", false, true);
      if (!Core.CheckInventory("Scroll of Ethereal Slumber")) {
        if (!Core.CheckInventory("Archmage Ink")) {
          this.Farm.SpellCraftingREP(8);
          if (Core.CheckInventory("Mystic Shards", 2)) {
            Core.BuyItem("spellcraft", 549, "Archmage Ink", 1);
          } else {
            if (!Core.CheckInventory("Arcane Quill")) {
              this.Farm.Gold(100000);
              Core.BuyItem("spellcraft", 693, "Gold Voucher 100k");
              Core.BuyItem("spellcraft", 693, 17391, 1, 7685);
            }
            Core.BuyItem("spellcraft", 622, "Archmage Ink", 1);
          }
        }
        if (!Core.CheckInventory("Archmage Ink")) {
          Core.HuntMonster("underworld", "Skull Warrior", "Mystic Shards", 2, false);
          Core.BuyItem("dragonrune", 549, "Archmage Ink", 1);
        }
        Core.ChainComplete(2347);
        Bot.Wait.ForPickup("Scroll of Ethereal Slumber");
        Core.SellItem("Archmage Ink", true);
        Core.SellItem("Mystic Shards", true);
      }
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("onslaughttower", "Golden Caster", "Holy Magic Attunement", false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("palace", "Pettivox", "Ring of Mana Transposition", false);
      Core.EnsureComplete(5469);
      Core.SellItem("Scroll of Ethereal Slumber", true);
    }
    if (!this.Story.QuestProgression(5470)) {
      Core.EnsureAccept(5470);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("seraph", "Adventus", "Sacred Tome", false);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("marsh", "Marsh Tree", "Paladaffodil", 25, false);
      Core.KillMonster("wanders", "r5", "Left", "Lotus Spider", "Spirit Lotus", 25, false);
      Core.HuntMonster("bloodtusk", "Trollola Plant", "Radiant Magnolia", 25, false);
      Core.HuntMonster("gaiazor", "Wisterrora", "Cyanoblossom", 25, false);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("gaiazor", "Nevanna", "BrightOak Forest Sapling", false);
      Core.HuntMonster("infernalspire", "Malxas", "Forbidden Demon Seal", false);
      Core.EnsureComplete(5470);
    }
    if (ArmorOnly) {
      return;
    }
    Core.BuyItem("darkthronehub", 1303, 36920, 21833);
    if (rankUpClass) {
      this.Adv.GearStore(true);
      Core.Equip("ArchPaladin");
      this.Adv.RankUpClass("ArchPaladin");
      this.Adv.GearStore(true, true);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ArchPaladin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
