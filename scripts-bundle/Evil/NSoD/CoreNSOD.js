// Transpiled by AQMS Roslyn AST Transpiler from Evil/NSoD/CoreNSOD.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreDailies.js");
if (typeof Include === "function") Include("Good/BLOD/CoreBLOD.js");
if (typeof Include === "function") Include("Evil/SDKA/CoreSDKA.js");
if (typeof Include === "function") Include("Story/BattleUnder.js");
if (typeof Include === "function") Include("Other/Classes/Necromancer.js");

var CoreNSOD = globalThis.CoreNSOD = class CoreNSOD {
  constructor() {
    this.ShadowfallShopId = 793;
    this.DoomKnightArmorId = 14474;
    this.MaxFarmIterations = 1000;
    this.OptionsStorage = "NecroticSwordOfDoomOptions";
    this.DontPreconfigure = true;
    this.MaxStack = ({});
    this.PreFarm = ({});
    this.GetSDKA = ({});
    this.Essences = ["Astral Ephemerite Essence", "Belrot the Fiend Essence", "Black Knight Essence", "Tiger Leech Essence", "Carnax Essence", "Chaos Vordred Essence", "Dai Tengu Essence", "Unending Avatar Essence", "Void Dragon Essence", "Creature Creation Essence"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Daily() { return __singleton("CoreDailies"); }
  set Daily(_v) {}
  get BLOD() { return __singleton("CoreBLOD"); }
  set BLOD(_v) {}
  get SDKA() { return __singleton("CoreSDKA"); }
  set SDKA(_v) {}
  get Necro() { return __singleton("Necromancer"); }
  set Necro(_v) {}
  ScriptMain(bot) {
    return Core.RunCore();
  }
  GetNSOD() {
    if ((Core.CheckInventory("Necrotic Sword of Doom") && Core.HasWebBadge("Necrotic Sword of Doom"))) {
      return;
    }
    if (!Core.CheckInventory("Necrotic Sword of Doom")) {
      if (!Core.CheckInventory("Necrotic Sword\u0027s Blade")) {
        Core.Logger("NSoD: Step #1/16: Barium (MineCrafting Daily)");
        this.Barium();
      }
      let preFarmEnabled = (((__c => __c == null ? null : __c.Get("PreFarm"))(Bot.Config)) === true);
      if (!preFarmEnabled) {
        Core.Logger("NSoD: PreFarm disabled, continuing with the farm.");
      } else {
        if (Core.CheckInventory(["Necrotic Sword\u0027s Blade", "Necrotic Sword\u0027s Hilt", "Necrotic Sword\u0027s Aura"], true)) {
          Core.Logger("NSoD: PreFarm skipped, a blade, hilt, or aura is already owned.");
        } else {
          Core.Logger("NSoD: PreFarm Steps:");
          this.PreFarmSteps();
        }
      }
      Core.Logger("NSoD: Step #10/16: NSBlade.");
      this.NSBlade();
      Core.Logger("NSoD: Step #11/16: NSHilt.");
      this.NSHilt();
      Core.Logger("NSoD: Step #12/16: NSAura\n (To the retards; yes this requires an extra \u0060Unenhanced Blade\u0060 \u0026 \u0060Unenhanced Hilt\u0060).");
      this.NSAura();
      Core.Logger("NSoD: Step #13/16: ULTRA Sepulchure for \u0022Doom Heart\u0022");
      this.GetDoomHeart();
      Core.Logger("NSoD: Step #14/16: Void Auras x800 to complete the merge");
      this.VoidAuras(800);
      Core.Logger("NSoD: Step #15/16: NSoD purchase");
      this.BuyAndWait("Necrotic Sword of Doom");
      Core.Logger("NSoD: Step #16/16: NSoD Enhancement");
    }
    if (!Core.isCompletedBefore(7652)) {
      Core.Logger("Getting the NSOD character page badge");
      Core.EnsureAccept(7652);
      Core.HuntMonster("graveyard", "Skeletal Warrior", "Arcane Parchment");
      Core.EnsureComplete(7652);
    }
    if ((!Core.CheckInventory(this.DoomKnightArmorId) && !Core.IsMember)) {
      Core.Logger("Congratulations on completing the longest farm in the game!!!", true);
    }
  }
  GetNBOD() {
    if (Core.CheckInventory("Necrotic Blade of Doom")) {
      return;
    }
    Core.Logger("NBOD: Step #1: Get NSoD");
    this.GetNSOD();
    Core.Logger("NBOD: Step #2: Void Auras x750");
    this.VoidAuras(750);
    if (!Core.CheckInventory("Void Essentia")) {
      Core.Logger("NBOD: Step #3: Kill Flibbitiestgibbet for \u0022Void Essentia\u0022");
      Core.Logger("Flibbitiestgibbet is a very tough monster, I hope you brought your army/butler/friends!");
      Core.KillMonster("voidflibbi", "Enter", "Spawn", "Flibbitiestgibbet", "Void Essentia", false);
    }
    Core.Logger("NBOD: Step #4: Buy NBoD");
    this.BuyAndWait("Necrotic Blade of Doom");
    Core.Logger("NBOD: Step #5: Reminder - Use AE\u0027s Buy-Back system to retrieve your NSoD", true);
  }
  VoidAuras(quant = 7500) {
    if (Core.CheckInventory("Void Aura", quant)) {
      return;
    }
    if ((((((__c => __c == null ? null : __c.Get("getSDKA"))(Bot.Config)) === true) && Bot.Player.IsMember()) && !Core.CheckInventory(this.DoomKnightArmorId))) {
      this.SDKA.DoAll();
    }
    Core.AddDrop("Void Aura");
    Core.FarmingLogger("Void Aura", quant);
    if (Core.CheckInventory(this.DoomKnightArmorId)) {
      this.CommandingShadowEssences(quant);
    }
    if (Bot.Player.IsMember()) {
      this.GatheringUnstableEssences(quant);
    } else {
      this.RetrieveVoidAuras(quant);
    }
  }
  CommandingShadowEssences(quant = 7500) {
    if ((Core.CheckInventory("Void Aura", quant) || !Core.CheckInventory(this.DoomKnightArmorId))) {
      return;
    }
    try {
      while ((!Bot.ShouldStop() && !Core.CheckInventory("Void Aura", quant))) {
        Core.CanWeAggro();
        Core.EnsureAccept(4439);
        Core.EquipClass(ClassType.Solo);
        Core.HuntMonsterMapID("shadowrealmpast", 11, "Malignant Essence", 3, false);
        Core.EquipClass(ClassType.Farm);
        Core.KillMonster("shadowrealmpast", "Enter", "Spawn", "*", "Empowered Essence", 50, false);
        Core.EnsureComplete(4439);
        Core.FarmingLogger("Void Aura", quant);
      }
    } finally {
      (Bot.Options.AggroAllMonsters = false);
      (Bot.Options.AggroMonsters = false);
      Core.AbandonQuest(4439);
    }
  }
  GatheringUnstableEssences(quant = 7500) {
    if ((Core.CheckInventory("Void Aura", quant) || !Core.IsMember)) {
      return;
    }
    this.Farm.EvilREP();
    Core.EquipClass(ClassType.Farm);
    Core.RegisterQuests(4438);
    while (!Core.CheckInventory("Void Aura", quant)) {
      Core.KillMonster("reddeath", "r2", "Left", "*", "Mirror Essence", 175, false);
      Core.KillMonster("neverworldb", "r2", "Left", "*", "Twisted Essence", 25, false);
      Core.HuntMonster("doomwar", "Zombie King Alteon", "Transposed Essence", 1, false);
      Bot.Wait.ForPickup("Void Aura");
      Core.FarmingLogger("Void Aura", quant);
    }
    Core.AbandonQuest(4438);
  }
  RetrieveVoidAuras(quant = 7500) {
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Void Aura", quant))) {
      let essenceQuant = ((((__c => __c == null ? null : __c.Get("MaxStack"))(Bot.Config)) === true) ? 100 : 20);
      this.Farm.EvilREP();
      Core.AddDrop(this.Essences);
      if (!Core.CheckInventory("Necromancer", false)) {
        Bot.Drops.Add("Creature Shard");
      }
      Core.RegisterQuests(4432);
      let safetyCounter = 0;
      while (((!Bot.ShouldStop() && !Core.CheckInventory("Void Aura", quant)) && (safetyCounter < this.MaxFarmIterations))) {
        safetyCounter++;
        Core.FarmingLogger("Void Aura", quant);
        Core.EquipClass(ClassType.Farm);
        Core.HuntMonster("timespace", "Astral Ephemerite", "Astral Ephemerite Essence", essenceQuant, false);
        this.HuntMonsterBatch(essenceQuant, false, false, true, ["necrocavern", 5, "Chaos Vordred Essence"], ["citadel", 21, "Belrot the Fiend Essence"], ["greenguardwest", 22, "Black Knight Essence"], ["mudluk", 18, "Tiger Leech Essence"], ["aqlesson", 17, "Carnax Essence"], ["hachiko", 10, "Dai Tengu Essence"], ["timevoid", 12, "Unending Avatar Essence"], ["dragonchallenge", 4, "Void Dragon Essence"], ["maul", 17, "Creature Creation Essence"]);
        Bot.Sleep(500);
      }
      Core.CancelRegisteredQuests();
      if ((Core.CheckInventory("Void Aura", quant) || Bot.ShouldStop())) {
        return;
      }
      Core.Relogin("RetrieveVoidAuras: Reached max iterations without collecting enough Void Auras. Attempting to relog to prevent an infinite loop.");
    }
  }
  HuntMonsterBatch(quant, isTemp, publicRoom, log, monsters) {
    let map = null;
    let monster = null;
    let essence = null;
    Core.AddDrop(Array.from((monsters || []).map((x => x.essence)) || []));
    Core.EquipClass(ClassType.Solo);
    for (const _item of __iter((monsters || []).filter((x => !Core.CheckInventory(x.essence, quant))))) {
      Core.HuntMonsterMapID(map, monster, essence, quant, isTemp, log, publicRoom);
    }
  }
  NSBlade() {
    if (Core.CheckInventory("Necrotic Sword\u0027s Blade")) {
      Core.FarmingLogger("Necrotic Sword\u0027s Blade");
      return;
    }
    this.EnergizedBlade();
    this.BariumOfDoom(1);
    this.VoidAuras(200);
    this.BuyAndWait("Necrotic Sword\u0027s Blade");
  }
  NSHilt() {
    if (Core.CheckInventory("Necrotic Sword\u0027s Hilt")) {
      Core.FarmingLogger("Necrotic Sword\u0027s Hilt");
      return;
    }
    this.EnergizedHilt();
    this.BonesVoidRealm(1);
    this.VoidAuras(200);
    this.BuyAndWait("Necrotic Sword\u0027s Hilt");
  }
  NSAura() {
    if (Core.CheckInventory("Necrotic Sword\u0027s Aura")) {
      Core.FarmingLogger("Necrotic Sword\u0027s Aura");
      return;
    }
    Core.AddDrop("Necrotic Sword\u0027s Aura");
    this.EnergizedAura();
    this.TimeLordNecro(1);
    this.VoidAuras(300);
    this.BuyAndWait("Necrotic Sword\u0027s Aura");
  }
  EnergizedBlade() {
    if (Core.CheckInventory("Energized Blade")) {
      Core.FarmingLogger("Energized Blade");
      return;
    }
    this.FindBlade();
    this.BariumOfDoom(1);
    this.VoidAuras(100);
    this.BuyAndWait("Energized Blade");
  }
  EnergizedHilt() {
    if (Core.CheckInventory("Energized Hilt")) {
      Core.FarmingLogger("Energized Hilt");
      return;
    }
    Core.AddDrop("Energized Hilt");
    this.FindHilt();
    this.BonesVoidRealm(1);
    this.VoidAuras(100);
    this.BuyAndWait("Energized Hilt");
  }
  EnergizedAura() {
    if (Core.CheckInventory("Energized Aura")) {
      Core.FarmingLogger("Energized Aura");
      return;
    }
    Core.AddDrop("Energized Aura");
    this.FindAura();
    this.TimeLordNecro(1);
    this.VoidAuras(150);
    this.BuyAndWait("Energized Aura");
  }
  FindBlade() {
    if (Core.CheckInventory("Unenhanced Doom Blade")) {
      Core.FarmingLogger("Unenhanced Doom Blade");
      return;
    }
    Core.AddDrop("Unenhanced Doom Blade");
    Core.EnsureAccept(4433);
    this.BladeEssence(1);
    this.BariumOfDoom(1);
    this.VoidAuras(10);
    Core.EnsureComplete(4433);
    Bot.Wait.ForPickup("Unenhanced Doom Blade");
  }
  FindHilt() {
    if (Core.CheckInventory("Unenhanced Hilt")) {
      Core.FarmingLogger("Unenhanced Hilt");
      return;
    }
    Core.AddDrop("Unenhanced Hilt", "Bone Dust");
    Core.EnsureAccept(4434);
    this.CavernCelestite(800);
    this.Farm.BattleUnderB("Undead Energy", 5000);
    this.PrimarchHilt(1);
    this.BonesVoidRealm(50);
    this.VoidAuras(10);
    Core.EnsureComplete(4434);
    Bot.Wait.ForPickup("Unenhanced Hilt");
  }
  FindAura() {
    if (Core.CheckInventory("Unenhanced Aura")) {
      Core.FarmingLogger("Unenhanced Aura");
      return;
    }
    Core.AddDrop("Unenhanced Aura");
    this.Adv.GearStore(true);
    this.Necro.GetNecromancer(true);
    this.Adv.GearStore(true, true);
    let questId = (Core.CheckInventory(8012) ? 4435 : 4436);
    Core.EnsureAccept(questId);
    this.FindBlade();
    this.FindHilt();
    this.TimeLordNecro(1);
    this.CHourglass(2);
    this.ScrollDarkArts(1);
    this.VoidAuras(10);
    Core.EnsureComplete(questId);
    Bot.Wait.ForPickup("Unenhanced Aura");
  }
  BariumOfDoom(quant) {
    if (Core.CheckInventory("Barium of Doom", quant)) {
      return;
    }
    this.VoidAuras((quant * 50));
    if (!Core.CheckInventory("Barium")) {
      this.Daily.MineCrafting(["Barium"], 1);
    }
    this.BuyAndWait("Barium of Doom");
  }
  Barium() {
    Core.Unbank("Barium", "Barium of Doom");
    let progress = (Core.CheckInventory(["Unenhanced Aura", "Energized Aura", "Necrotic Sword\u0027s Aura"], true) ? 1 : 0);
    let blades = ["Unenhanced Doom Blade", "Energized Blade", "Necrotic Sword\u0027s Blade"];
    for (const blade of __iter(blades)) {
      if (Core.CheckInventory(blade)) {
        (progress += (Array.IndexOf(blades, blade) + 1));
      }
    }
    (progress += (Bot.Inventory.GetQuantity("Barium") + Bot.Inventory.GetQuantity("Barium of Doom")));
    if ((progress >= 4)) {
      return;
    }
    this.BLOD.UnlockMineCrafting();
    this.Daily.MineCrafting(["Barium"], (4 - progress));
  }
  BonesVoidRealm(quant) {
    if (Core.CheckInventory("Bones from the Void Realm", quant)) {
      return;
    }
    Core.FarmingLogger("Bones from the Void Realm", quant);
    Core.AddDrop("Undead Energy");
    this.Farm.BattleUnderB("Bone Dust", (quant * 50));
    this.VoidAuras((quant * 50));
    this.BuyAndWait("Bones from the Void Realm", quant);
  }
  TimeLordNecro(quant) {
    if (Core.CheckInventory("Time Lord\u0027s Necronomicon", quant)) {
      return;
    }
    Core.FarmingLogger("Time Lord\u0027s Necronomicon", quant);
    this.CHourglass((quant * 10));
    this.ScrollDarkArts(quant);
    this.VoidAuras((quant * 100));
    this.BuyAndWait("Time Lord\u0027s Necronomicon", quant);
  }
  CavernCelestite(quant) {
    return this.BLOD.SoulSearching("Cavern Celestite", quant, false);
  }
  PrimarchHilt(quant) {
    if (Core.CheckInventory("Primarch\u0027s Hilt", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Dodge);
    Core.HuntMonster("bosschallenge", "Colossal Primarch", "Primarch\u0027s Hilt", quant, false, true);
    Bot.Wait.ForPickup("Primarch\u0027s Hilt");
  }
  BladeEssence(quant) {
    if (Core.CheckInventory("Blade Essence", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("chaoscrypt", "Chaorrupted Armor", "Blade Essence", quant, false);
    Bot.Wait.ForPickup("Blade Essence");
  }
  CHourglass(quant) {
    if (Core.CheckInventory("Chaorrupted Hourglass", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("mqlesson", "Dragonoid", "Dragonoid of Hours", false, true);
    Core.HuntMonster("timespace", "Chaos Lord Iadoa", "Chaorrupted Hourglass", quant, false, true);
    Bot.Wait.ForPickup("Chaorrupted Hourglass");
  }
  ScrollDarkArts(quant) {
    if (Core.CheckInventory("(Necro) Scroll of Dark Arts", quant)) {
      return;
    }
    Core.EquipClass(ClassType.Solo);
    Core.HuntMonster("epicvordred", "Ultra Vordred", "(Necro) Scroll of Dark Arts", quant, false, true);
    Bot.Wait.ForPickup("(Necro) Scroll of Dark Arts");
  }
  PreFarmSteps() {
    if (Core.CheckInventory("Necrotic Sword of Doom")) {
      return;
    }
    let mergeRequirement = 800;
    let hiltVA = 2910;
    let bladeVA = 460;
    let auraVA = (((760 + 2500) + 60) + 10);
    Core.Logger("NSoD: PreFarm Step #1/9: Hilt, Blade, and Aura VA Calculation");
    if (Core.CheckInventory("Unenhanced Hilt")) {
      (hiltVA -= 2510);
    } else {
      if (Core.CheckInventory("Energized Hilt")) {
        (hiltVA -= 2760);
      } else {
        if (Core.CheckInventory("Necrotic Sword\u0027s Hilt")) {
          (hiltVA = 0);
        }
      }
    }
    Core.Logger(`Total added to count for Hilt: ${hiltVA}`);
    if (Core.CheckInventory("Unenhanced Aura")) {
      (auraVA -= ((2670 + 250) + 400));
    } else {
      if (Core.CheckInventory("Energized Aura")) {
        (auraVA -= 400);
      } else {
        if (Core.CheckInventory("Necrotic Sword\u0027s Aura")) {
          (auraVA = 0);
        }
      }
    }
    Core.Logger(`Total added to count for Aura: ${auraVA}`);
    if (Core.CheckInventory("Unenhanced Blade")) {
      (bladeVA -= 460);
    } else {
      if (Core.CheckInventory("Energized Blade")) {
        (bladeVA -= 250);
      } else {
        if (Core.CheckInventory("Necrotic Sword\u0027s Blade")) {
          (bladeVA = 0);
        }
      }
    }
    Core.Logger(`Total added to count for Blade: ${bladeVA}`);
    let totalVAs = (((hiltVA + auraVA) + bladeVA) + mergeRequirement);
    Core.Logger(`NSoD: PreFarm Step #1.4/9: Total VoidAuras to farm for Hilt, Blade, Aura, and Merge (subtracting for what is already owned): ${totalVAs}`);
    this.VoidAuras(totalVAs);
    Core.Logger("NSoD: PreFarm Step #2/9: CavernCelestite (Quantity: 1600)");
    this.CavernCelestite(1600);
    Core.Logger("NSoD: PreFarm Step #3/9: BattleUnderB - Bone Dust (Quantity: 5100)");
    this.Farm.BattleUnderB("Bone Dust", 5100);
    Core.Logger("NSoD: PreFarm Step #4/9: BattleUnderB - Undead Energy (Quantity: 10000)");
    this.Farm.BattleUnderB("Undead Energy", 10000);
    Core.Logger("NSoD: PreFarm Step #5/9: PrimarchHilt (Quantity: 2)");
    this.PrimarchHilt(2);
    Core.Logger("NSoD: PreFarm Step #6/9: BladeEssence (Quantity: 2)");
    this.BladeEssence(2);
    Core.Logger("NSoD: PreFarm Step #7/9: CHourglass (Quantity: 31)");
    this.CHourglass(31);
    Core.Logger("NSoD: PreFarm Step #8/9: ScrollDarkArts (Quantity: 4)");
    this.ScrollDarkArts(4);
    Core.Logger("NSoD: PreFarm Step #9/9: ULTRA Sepulchure");
    this.GetDoomHeart();
  }
  BuyAndWait(item, quant = 1) {
    Core.BuyItem("shadowfall", this.ShadowfallShopId, item, quant);
    Bot.Wait.ForPickup(item);
  }
  GetDoomHeart() {
    return Core.HuntMonster("sepulchurebattle", "ULTRA Sepulchure", "Doom Heart", false, true);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new CoreNSOD();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
