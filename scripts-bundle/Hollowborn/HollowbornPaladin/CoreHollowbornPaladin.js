// Transpiled by AQMS Roslyn AST Transpiler from Hollowborn/HollowbornPaladin/CoreHollowbornPaladin.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Hollowborn/CoreHollowborn.js");
if (typeof Include === "function") Include("Good/BLoD/CoreBLOD.js");
if (typeof Include === "function") Include("Chaos/DrakathsArmor.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Chaos/AscendedDrakathGear.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Story/TowerOfDoom.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Story/Artixpointe.js");
if (typeof Include === "function") Include("Story/LordsofChaos/Core13LoC.js");

var CoreHollowbornPaladin = globalThis.CoreHollowbornPaladin = class CoreHollowbornPaladin {
  constructor() {
    this.PostSummoningItems = ["Classic Hollowborn Paladin Armor", "Hollowborn Paladin Visor", "Hollowborn Paladin Hood", "Hollowborn Templar Helm", "Hollowborn Paladin Cape", "Hollowborn Paladin Cloak", "Dual Hollowborn Shadows of Fate", "Hollowborn Daimyo Battlepet", "Hollowborn Daimyo"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get HB() { return __singleton("CoreHollowborn"); }
  set HB(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get Story() { return __singleton("CoreStory"); }
  set Story(_v) {}
  get ADG() { return __singleton("AscendedDrakathGear"); }
  set ADG(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get APointe() { return __singleton("Artixpointe"); }
  set APointe(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  ScriptMain(bot) {
    Core.RunCore();
  }
  GetAll() {
    if (Core.CheckInventory(this.PostSummoningItems)) {
      return;
    }
    this.HB.HardcoreContract();
    this.HBShadowOfFate();
    this.Farm.Experience();
    Core.AddDrop(this.PostSummoningItems);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(this.PostSummoningItems))) {
      Core.EnsureAccept(7560);
      Core.HuntMonster("shadowblast", "Carnage", "Shadow Seal", 1, false);
      this.HB.HumanSoul(50);
      Core.EnsureCompleteChoose(7560, this.PostSummoningItems);
      Bot.Wait.ForPickup("*");
    }
    Core.ToBank(this.PostSummoningItems);
  }
  GetSpecific(item) {
    if (Core.CheckInventory(item)) {
      return;
    }
    this.HB.HardcoreContract();
    this.HBShadowOfFate();
    this.Farm.Experience();
    let Rewards = Array.from(Core.EnsureLoad(7560).Rewards || []);
    let Item = (Rewards.Find((x => (x.Name === item))) ?? ({}));
    Core.AddDrop(item);
    while ((!Bot.ShouldStop() && !Core.CheckInventory(Item.ID))) {
      Core.EnsureAccept(7560);
      Core.HuntMonster("shadowblast", "Carnage", "Shadow Seal", 1, false);
      this.HB.HumanSoul(50);
      Core.EnsureComplete(7560, Item.ID);
      Bot.Wait.ForPickup(Item.ID);
    }
    Core.ToBank(this.PostSummoningItems);
  }
  HBPaladin() {
    if (Core.CheckInventory("Hollowborn Paladin")) {
      return;
    }
    this.HB.HardcoreContract();
    this.Farm.Experience(75);
    Core.AddDrop("Sparrow\u0027s Blood", "Brilliant Aura", "Gem of Superiority", "Condensed Mana", "Hollowborn Paladin");
    Core.EnsureAccept(7557);
    if (!Core.CheckInventory("Sparrow\u0027s Blood")) {
      Core.EquipClass(ClassType.Farm);
      Core.EnsureAccept(803);
      Core.HuntMonster("Arcangrove", "Seed Spitter", "Snapdrake", 17);
      Core.HuntMonster("Arcangrove", "Gorillaphant", "Blood Lily", 30);
      Core.HuntMonster("Arcangrove", "Seed Spitter", "Doom Dirt", 12);
      Core.EnsureComplete(803);
    }
    this.BLOD.BrilliantAura(1);
    this.Farm.DoomWoodREP(3);
    Core.BuyItem("lightguard", 277, "Dark Arts Scholar");
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("shadowblast", "Legion Fenrir", "Gem of Superiority", 1, false);
    if (!Core.CheckInventory("Exalted Paladin Seal")) {
      this.Farm.GoodREP();
      this.Farm.Gold(500000);
      Core.BuyItem("darkthronehub", 1308, "Exalted Paladin Seal");
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("timevoid", "Unending Avatar", "Condensed Mana", 1, false, true);
    this.HB.HumanSoul(200);
    Core.EnsureComplete(7557);
  }
  HBPaladinHelmet() {
    if (Core.CheckInventory("Hollowborn Paladin Helmet")) {
      return;
    }
    this.HB.HardcoreContract();
    this.HBPaladin();
    this.Farm.Experience(85);
    Core.AddDrop("Dark Aura Gem", "Enchantment Rune", "Shadow Dragon Soul", "Hollowborn Paladin Helmet");
    Core.EnsureAccept(7558);
    Core.BuyItem("necropolis", 410, "Templar\u0027s Helm of Light");
    this.Farm.DoomWoodREP(6);
    Core.BuyItem("necropolis", 408, "Destiny Cloak");
    if (!Core.CheckInventory("Dark Aura Gem")) {
      if (!Core.CheckInventory("Enchanted Victory Blade")) {
        Core.BuyItem("river", 1213, "Silver Victory Blade");
        if (!Core.CheckInventory("Enchantment Rune")) {
          Core.EnsureAccept(4811);
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("graveyard", "Skeletal Viking", "Ravenwing Scroll");
          Core.HuntMonster("graveyard", "Skeletal Warrior", "Unseeing Eye", 3);
          Core.HuntMonster("graveyard", "Big Jack Sprat", "Shard of Diamond Blade", 5);
          Core.EnsureComplete(4811);
          Bot.Wait.ForPickup("Enchantment Rune");
        }
        Core.BuyItem("river", 1213, "Enchanted Victory Blade");
      }
      Core.EnsureAccept(4812);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("graveyard", "Skeletal Warrior", "Broken Dream Catcher", 10);
      Core.EnsureCompleteChoose(4812, ["Dark Aura Gem"]);
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("necrocavern", "Shadow Dragon", "Shadow Dragon Soul", 1, false);
    Core.HuntMonster("temple", "Cryptkeeper Lich", "Cryptkeeper Lich\u0027s Head");
    this.HB.HumanSoul(200);
    Core.EnsureComplete(7558);
  }
  HBShadowOfFate() {
    if (Core.CheckInventory("Hollowborn Shadow of Fate")) {
      return;
    }
    this.HB.HardcoreContract();
    this.HBPaladin();
    this.HBPaladinHelmet();
    this.ADG.AscendedGear("Ascended Light of Destiny");
    this.Farm.Experience(95);
    Core.AddDrop("Undead Skull", "Hollowborn Shadow of Fate");
    Core.EnsureAccept(7559);
    if (!Core.CheckInventory("Unidentified 25")) {
      this.Farm.Gold(15000000);
      Core.BuyItem("tercessuinotlim", 1951, "Unmoulded Fiend Essence");
      Core.BuyItem("tercessuinotlim", 1951, "Unidentified 25");
    }
    if ((!Core.CheckInventory("Seal of Light") || !Core.CheckInventory("Seal of Darkness"))) {
      this.Daily.BrightKnightArmor(false);
    }
    Core.EquipClass(ClassType.Farm);
    Core.HuntMonster("artixpointe", "Skeletal Minion", "Undead Skull", 1, false);
    this.APointe.OmniArtifact();
    this.HB.HumanSoul(300);
    Core.EnsureComplete(7559);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreHollowbornPaladin();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
