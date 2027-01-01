// Transpiled by AQMS Roslyn AST Transpiler from Other/AgeOfRuinDrops.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/AgeOfRuin/CoreAOR.js");
if (typeof Include === "function") Include("Story/ShadowsOfWar/CoreSoW.js");

var AgeOfRuinDrops = globalThis.AgeOfRuinDrops = class AgeOfRuinDrops {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get AOR() { return __singleton("CoreAOR"); }
  set AOR(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetDrops();
    Core.SetOptions(false);
  }
  GetDrops() {
    this.AOR.DoAll();
    let KitefinSharkBait = ["Midnight Eroder Blade"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(KitefinSharkBait, "ashray", "Enter", "Left");
    let SeafoamElemental = ["Crossed Midnight Cutlasses", "Dual Nightmare Hunter Pistol", "Holstered Midnight Eroder Pistols", "Midnight Back Cutlasses"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(SeafoamElemental, "ashray", "r9", "Left");
    let StagnantWater = ["Nightmare Hunter Pistol"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(StagnantWater, "ashray", "r7", "Left");
    let Sparagmos = ["ERAD Arrows", "Princess Brittany Portrait", "Royal Dress Display", "Sleeping Monitor", "Sparagmos A.I. Tank", "Sparagmos Wires", "Undine Coffee Table", "Undine Visitor Badge", "Water Temple Pedestal"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(Sparagmos, "midnightzone", "r9", "Left");
    let UndeadPrisoner = ["Experimentation Chair", "Scattered Bones", "Undine Observation Lights"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(UndeadPrisoner, "midnightzone", "r4", "Left");
    let BlightedWater = ["Avatar of Water Mural", "Drowning Machine Mural", "Waves of Tumult"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(BlightedWater, "abyssalzone", "r4", "Left");
    let FoamScavenger = ["Ancient Fissure", "Devouring Sea Mural"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(FoamScavenger, "abyssalzone", "r7", "Left");
    let ShadowViscera = ["Champion Undine Mural", "Colossus Mural"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(ShadowViscera, "abyssalzone", "r5", "Left");
    let TheAshray = ["Ascending Kathool Tentacle", "Ashray Plaque", "Descending Kathool Tentacle"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(TheAshray, "abyssalzone", "r13", "Right");
    let LadyNoelle = ["Ashray Trench Pedestal", "Kathoolian Arms", "Kathoolian Pinnacle", "Kathoolian Tentacles", "Monstrous Fa", "Monstrous Fa Morph"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(LadyNoelle, "trenchobserve", "r9", "Left");
    let NecroAdipocere = ["Brackish Coral"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(NecroAdipocere, "trenchobserve", "r8", "Left");
    let SeaSpirit = ["Ashray Leyline", "Corruptive Tentacle"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(SeaSpirit, "trenchobserve", "r6", "Left");
    let SeabaseTurret = ["Portable Sparagmos Table"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(SeabaseTurret, "trenchobserve", "r4", "Left");
    let VeneratedWraith = ["Broken Undine Window", "Colossal Ocean View"];
    Core.EquipClass(ClassType.Farm);
    this.runEngine(VeneratedWraith, "trenchobserve", "r2", "Left");
    let VoiceintheSea = ["Calamity Atlanticus Trident", "Glaucus Companion", "Glaucus Hair", "Glaucus Locks", "Glaucus Mystic"];
    Core.EquipClass(ClassType.Solo);
    this.runEngine(VoiceintheSea, "seavoice", "r2", "Left");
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
      if ((map === "seavoice")) {
        this.AOR.FightVoiceInTheSea(drop);
      } else {
        while ((!Bot.ShouldStop() && !Core.CheckInventory(drop))) {
          Core.KillMonster(map, cell, pad, "*", false);
        }
      }
    }
    for (const drop of __iter(rewards)) {
      Core.Jump();
      Core.ToBank(drop);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new AgeOfRuinDrops();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
