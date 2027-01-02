// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/GearSets/HeadlessHorsemanGear.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Legion/CoreLegion.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/MergeShops/MogloweenSeasonalMerge.js");

var HeadlessHorsemanGear = globalThis.HeadlessHorsemanGear = class HeadlessHorsemanGear {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get MogloweenMerge() { return __singleton("MogloweenSeasonalMerge"); }
  set MogloweenMerge(_v) {}
  ScriptMain(Bot) {
    Core.SetOptions();
    this.GetGear();
    Core.SetOptions(false);
  }
  GetGear() {
    let QuestIDs = [9457, 9458, 9459, 9460, 9461];
    if ((!Core.isSeasonalMapActive("mogloween") || Core.CheckInventory(Core.QuestRewards(QuestIDs), false))) {
      Core.Logger((Core.CheckInventory(Core.QuestRewards(QuestIDs)) ? "All Rewards Obtained." : "Seasonal Map not available."));
      return;
    }
    Core.Logger("Adding all drops \u0026 requirements to DropLog");
    for (const QuestID of __iter(QuestIDs)) {
      (Array.from(Core.EnsureLoad(QuestID).Requirements.Concat(Core.EnsureLoad(QuestID).Rewards) || []) || []).forEach((item => Core.AddDrop(item.ID)));
    }
    for (const QuestID of __iter(QuestIDs)) {
      let QuestData = Core.InitializeWithRetries((() => Core.EnsureLoad(QuestID)));
      if (!Core.CheckInventory(Core.QuestRewards(QuestID))) {
        switch (QuestID) {
          case 9457:
            Core.Logger("Get Required Quest item");
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("crescentmoon", "Royce", "Oversoul\u0027s Headless Horseman", false);
            Core.EnsureAccept(QuestID);
            Core.HuntMonster("crescentmoon", "Royce", "Royce\u0027s Direclaw", 10, false);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("pie", "Myst Yaga", "Yaga Staff", 15);
            Core.HuntMonster("twigsarcade", "Spirit Residue", "Spirit Residue", 15);
            Core.HuntMonster("bloodmoon", "Black Unicorn", "Chunk of Armor", 10);
            Core.EnsureComplete(QuestID);
            break;
          case 9458:
            Core.EnsureAccept(QuestID);
            Core.KillMonster("mogloween", "Pit1", "Center", "Blister", "Torn Cloth", 10);
            Core.HuntMonster("necrocarnival", "ZaZOOOL", "Shadow of Screams", false);
            Core.HuntMonster("candycorn", "Malik-EYE ", "Knife", 1);
            Core.EnsureComplete(QuestID);
            break;
          case 9459:
            Core.EnsureAccept(QuestID);
            this.Adv.BuyItem("asylum", 507, 36720, 21659);
            Core.HuntMonster("that", "Will O\u0027 The Wisp", "Flames", 30);
            Core.HuntMonster("twigsarcade", "Ectoplasm", "Ectoplasm", 20);
            Core.HuntMonster("tricktown", "Rotting Pumpkin", "Pumpkin Seeds", 50);
            Core.EnsureComplete(QuestID);
            break;
          case 9460:
            if (!Core.CheckInventory("Headtaking Headless Horseman")) {
              /* [skipped: GotoCaseStatement] */
            }
            Core.EnsureAccept(QuestID);
            Core.HuntMonster("franken", "Frankenwerepire", "Shattered Metal Piece", 7);
            Core.HuntMonster("that", "Shattered Hope", "Lost Hope", 10);
            Core.HuntMonster("voltabolt", "Nightmare Dentist Chair", "Blade Sharpener");
            Core.EnsureComplete(QuestID);
            break;
          case 9461:
            if (!Core.CheckInventory("Oversoul\u0027s Rusted Head Axe")) {
              /* [skipped: GotoCaseStatement] */
            }
            Core.EnsureAccept(QuestID);
            this.MogloweenMerge.BuyAllMerge("Sinister PumpKing Blade");
            Core.HuntMonster("necronaut", "necronaut", "Aged Metal", 5, false);
            Core.HuntMonster("mogloweengrave", "Zombie Terror", "Oversoul Essence", 15, false);
            Core.HuntMonster("cask", "Nitre Golem", "Potassium Nitrate", 10, false);
            Core.HuntMonster("that", "Congealed Fear", "Fear Essence", 15, false);
            Core.EnsureComplete(QuestID);
            break;
        }
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new HeadlessHorsemanGear();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
