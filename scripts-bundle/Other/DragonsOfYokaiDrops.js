// Transpiled by AQMS Roslyn AST Transpiler from Other/DragonsOfYokaiDrops.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Story/DragonsOfYokai/CoreDOY.js");

var DragonsOfYokaiDrops = globalThis.DragonsOfYokaiDrops = class DragonsOfYokaiDrops {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get DOY() { return __singleton("CoreDOY"); }
  set DOY(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    this.DOY.DoAll();
    let DisguisedPirate = ["Backup Battle Blunderbuss", "Battlescarred Backup Cutlass", "Coastal Raider\u0027s Backup Rifle", "Coastal Raider\u0027s Beard", "Disguised Pirate\u0027s BattleGear", "Disguised Pirate\u0027s Crossed Cutlasses", "Disguised Pirate\u0027s EyePatch", "Disguised Pirate\u0027s Hair", "Disguised Pirate\u0027s Tricorn", "Hippodrome Star Cutlass", "Hippodrome Star Cutlasses", "Lovely Roger Flag", "Marauder\u0027s Monkey on yer Back", "Maurader\u0027s Mane", "Maurader\u0027s Mane \u002B Beard", "Maurader\u0027s Monkey Morph \u002B Hat", "Pi-Rat Pet", "Star Pirate\u0027s Cutlass \u002B Rapier"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(DisguisedPirate, "yokaipirate", "r2", "Left");
    let NevergladesKnight = ["Swashbuckler\u0027s Rapier", "Yokai Gunpowder"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(NevergladesKnight, "yokaipirate", "Enter", "Spawn");
    let AdmiralZheng = ["Daitengu Cloak", "Dual Loyal Alloy Tourne", "Dual Pearl Dust Shuriken", "Golden Long Head", "Golden Long Statue", "Loyal Alloy Dagger", "Loyal Alloy Daggers", "Loyal Alloy Tourne", "Moonlit Steel Back Rapier", "Moonlit Steel Rapier", "Pearl Dust Shuriken", "Tengu Feather Cap", "Tengu Feather Locks", "Tengu Typhoon Cutlass", "Wuji Zodiac Wheel"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(AdmiralZheng, "yokaitreasure", "r10", "Bottom");
    let ImperialWarrior = ["Iron Flight Cutlass", "Loyal Alloy Dirk", "Loyal Alloy Dirks", "Loyal Alloy Knife", "Loyal Alloy Knives", "Mercury Phial", "Resting Iron Flight Cutlass", "Stealthy Sea Hair", "Stealthy Sea Locks", "Stealthy Sea Patch Hair", "Stealthy Sea Patch Locks", "Stygian Navigator\u0027s Hair", "Stygian Navigator\u0027s Locks", "Stygian Navigator\u0027s Morph", "Stygian Navigator\u0027s Visage"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(ImperialWarrior, "yokaitreasure", "r9", "Right");
    let NeedleMouth = ["Grim Sailor\u0027s Battle Gear", "GrimSailor\u0027s Pistol", "GrimSailor\u0027s Pistols", "Necro Crewmember\u0027s Battle Gear", "Necro Crewmember\u0027s Blade \u002B Sheath", "Necro Crewmember\u0027s Blades", "Necro Crewmember\u0027s Blunderbuss", "Necro Crewmember\u0027s Flintlock", "Necro Crewmember\u0027s Flintlocks"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(NeedleMouth, "yokaitreasure", "r2", "Right");
    let Quicksilver = ["J6\u0027s Backup Shotguns", "Raging Storm Blunderbuss", "Westion Commander\u0027s Backup Shotguns"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(Quicksilver, "yokaitreasure", "r3", "Left");
    let DaiTengu = ["Elegant Changshan", "Hooded Loose Noble Topknot", "Loose Noble Topknot", "Noble Incognito Cloak"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(DaiTengu, "hakuvillage", "r5", "Left");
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
  const __inst = new DragonsOfYokaiDrops();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
