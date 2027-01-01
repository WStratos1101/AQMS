// Transpiled by AQMS Roslyn AST Transpiler from Other/DeadlyDragonsSagaDrops.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/7DeadlyDragons/Core7DD.js");

var DeadlyDragonsDrops = globalThis.DeadlyDragonsDrops = class DeadlyDragonsDrops {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DD() { return __singleton("Core7DD"); }
  set DD(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    this.DD.Complete7DD();
    let Smoldur = ["Smoldur\u0027s Wings"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Smoldur, "ashfallcamp", "r8", "Left");
    let Infernus = ["Infernus\u0027 Wings"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Infernus, "ashfallcamp", "r14", "Left");
    let Blackrawk = ["Blackrawk\u0027s Wings"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Blackrawk, "ashfallcamp", "r11", "Left");
    let DeflatedGlutus = ["Burning Brand Banners Cape", "Burning Ember and Mace", "Dragonfang Piercer", "FlameScourge Helmet", "FlameScourge Hood", "FlameScourge Horns", "FlameScourge Mage", "FlameScourge Warrior"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(DeflatedGlutus, "gluttony", "Enter2", "Left");
    let Colonicus = ["Colonicus Club", "Colonicus\u0027 Wing Dagger", "Feceus Morph"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Colonicus, "gluttony", "r12", "Left");
    let CellarGuard = ["Cellar Guard\u0027s Storm Mace", "Drakel Guard\u0027s Prod", "Drakel Guard Morph", "Storm Drakel Tail"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(CellarGuard, "pride", "r5", "Right");
    let EliteGuard = ["Elite Guard\u0027s Scythe"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(EliteGuard, "pride", "r9", "Left");
    let Valsarian = ["BoltStriker Armor", "BoltStriker Blade", "BoltStriker Cape", "BoltStriker Claymore", "BoltStriker Hood", "BoltStriker Horn", "BoltStriker Wings", "LightningStorm Dragonoid"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Valsarian, "pride", "r13", "Left");
    let Goregold = ["Baby Ice Dragon", "Dragon\u0027s Treasure Pile", "Miniature Goregold Pet", "Sneezy the Ice Dragonoid", "WardKeeper\u0027s Armor", "Ward of the Ancients", "WardKeeper\u0027s War Axe"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Goregold, "greed", "r16", "Left");
    let TreasurePile = ["Bright Keeper\u0027s Hood", "Bright Keeper\u0027s Locks", "Golden Ore Elemental", "Golden Reaper Helm", "Icy Dragonoid", "Keeper\u0027s Hood", "Keeper\u0027s Mask", "Magnifying Glass", "Maiden\u0027s Aegis Helm", "Treasure Chest (Misc)", "Warden\u0027s Aegis Helm", "WardKeeper\u0027s Blade", "WardKeeper\u0027s Double-edged Blade"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(TreasurePile, "greed", "r16", "Left");
    let ActualSlothDragon = ["Actual Slothagon Pet", "Baby Slothagon Pet"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(ActualSlothDragon, "sloth", "r13c", "Left");
    let CuredPhlegnn = ["Bloodborne Death\u0027s Shadow Cape"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(CuredPhlegnn, "sloth", "r13b", "Left");
    let MutatedPlague = ["Mutated Plague Cape", "Plague\u0027s Death Shadow Cape"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(MutatedPlague, "sloth", "r11c", "Left");
    let Phlegnn = ["Dragon\u0027s Plague Scythe", "Re-Shroom Mace", "Slimed Dragonoid"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(Phlegnn, "sloth", "r13a", "Left");
    let KillekDeadChewer = ["Cursed Dungeon Spirit", "Dungeon Defender", "Dungeon Guard\u0027s Blade", "Dungeon Guard Hood", "Guard\u0027s Shag"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(KillekDeadChewer, "lust", "r16", "Left");
    let Lascivia = ["Blood Paladin", "Blood Paladin Hair", "Blood Paladin Wings", "Cecily\u0027s Crown", "Evolved Agony Chain", "Lascivian Dragonoid", "Lascivia in your House", "Royal Attendant", "Royal Attendant Beard", "Royal Attendant Cape", "Royal Attendant Locks"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Lascivia, "lust", "r14", "Bottom");
    let Viscyra = ["Royal Dancer", "Royal Dancer Morph", "Viscyra\u0027s Axe"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Viscyra, "lust", "r13", "Left");
    let Argo = ["Dark Draco Tail", "Draco Tenebris", "Draco Tenebris Helm", "Draco Tenebris Hood", "Draco Tenebris Horns", "Draco Tenebris Flail", "Draco Tenebris Scythe", "Dual Tenebris Flails", "Tenebris Hood And Horns", "Wings of Darkness"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Argo, "dragoncrown", "r2a", "Left");
    let Gorgorath = ["Boneaxe of Gorgorath", "Boneblade of Gorgorath", "Bone Wings of Gorgorath", "DracoMori", "Dragonslayer Slayer", "Dragonslayer Slayer Backbeast", "Dragonslayer Slayer Hair", "Dragonslayer Slayer Head", "Dragonslayer Slayer Helm", "Dragonslayer Slayer Locks", "Dragonslayer Slayer Mask", "Dragonslayer Slayer Tail", "Dragonslayer Slayer Wings", "Dragonslayer Slayer Wings \u002B Tail", "Dragonslayers Dread", "Gorgorath\u0027s Head", "Hooded Horns of Gorgorath", "Horns of Gorgorath", "Mane of Gorgorath", "Reversed Dragonslayer\u0027s Demise", "Shadow Eater of Wrath", "Skull Scarf of Gorgorath", "Tail of Gorgorath"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Gorgorath, "wrath", "r12", "Left");
  }
  runEngine(rewards, map, cell, pad) {
    for (const drop of __iter(rewards)) {
      Core.AddDrop(drop);
    }
    for (let i = 0; (i < rewards.length); i++) {
      let drop = rewards[i];
      if (Core.CheckInventory(drop, false)) {
        Core.RemoveDrop(drop);
        continue;
      }
      Core.Logger(`${drop}: (${(i + 1)}/${rewards.length})`);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(drop))) {
        Core.KillMonster(map, cell, pad, "*", false);
      }
    }
    for (const drop of __iter(rewards)) {
      Core.Jump();
      Core.ToBank(drop);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DeadlyDragonsDrops();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
