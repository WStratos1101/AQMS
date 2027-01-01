// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/ImageOfNulgath.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/Various/JuggernautItems.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleSiege.js");
if (typeof Include === "function") Include("Seasonal/StaffBirthdays/Nulgath/TempleDelve.js");
if (typeof Include === "function") Include("Story/Nation/VoidRefuge.js");
if (typeof Include === "function") Include("Story/Nation/VoidChasm.js");

var ImageOfNulgath = globalThis.ImageOfNulgath = class ImageOfNulgath {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Jug() { return __singleton("JuggernautItemsofNulgath"); }
  set Jug(_v) {}
  get TD() { return __singleton("TempleDelve"); }
  set TD(_v) {}
  get VC() { return __singleton("VoidChasm"); }
  set VC(_v) {}
  ScriptMain(bot) {
    Core.SetOptions();
    this.GetRewards();
    Core.SetOptions(false);
  }
  GetRewards() {
    if (Core.CheckInventory(Core.QuestRewards(10019))) {
      return;
    }
    let acceptReqs = Array.from((Core.EnsureLoad(10019).AcceptRequirements || []).map((req => req.Name)) || []);
    let reqs = Array.from((Core.EnsureLoad(10019).Requirements || []).map((req => req.Name)) || []);
    Core.AddDrop(Array.from((acceptReqs).Concat(reqs) || []));
    if (!Core.CheckInventory(acceptReqs)) {
      Core.Logger("Getting prerequirements for the quest.");
      this.Jug.JuggItems(JuggernautItemsofNulgath.RewardsSelection.Nulgath_Armor);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonsterQuest(8582, ["darkwarnation", "War", ClassType.Solo]);
      this.TD.Storyline();
      Core.EnsureAccept(9090);
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("templedelve", "Infested Nation", "Infestation Study", 6);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("templedelve", "Doomed Fiend", "Fiend Worm");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("templedelve", "Delirious Elemental", "Elemental Study", 6);
      Core.EnsureComplete(9090);
      this.VC.Storyline();
      Core.EnsureAccept(9553);
      Core.EquipClass(ClassType.Solo);
      Core.HuntMonster("voidchasm", "Carcano", "Carcano\u0027s Teratoma");
      Core.HuntMonster("voidchasm", "Carnage", "Bloodied Chainlink");
      Core.EquipClass(ClassType.Farm);
      Core.HuntMonster("voidchasm", "The Hushed", "Defunct Seal of Approval", 6);
      Core.EnsureComplete(9553);
    }
    let RewardOptions = Core.EnsureLoad(10019).Rewards;
    for (const item of __iter(RewardOptions)) {
      Core.AddDrop(item.Name);
    }
    Core.EquipClass(ClassType.Farm);
    for (const Reward of __iter(RewardOptions)) {
      if (Core.CheckInventory(Reward.Name, false)) {
        return;
      }
      Core.FarmingLogger(Reward.Name, 1);
      Core.EnsureAccept(10019);
      Core.HuntMonster("fiendshard", "Dirtlicker", "Dirtlicker\u0027s Reward", false);
      Core.HuntMonster("shadowblast", "Crag and Bamboozle", "Crag and Bamboozle\u0027s Reward", false);
      Core.HuntMonster("citadel", "Death\u0027s Head", "Death\u0027s Head Reward", false);
      Core.HuntMonster("underlair", "ArchFiend DragonKnight", "ArchFiend DragonKnight\u0027s Reward", false);
      Core.HuntMonster("evilwardage", "Klunk", "Klunk\u0027s Reward", false);
      Core.EnsureComplete(10019, Reward.ID);
      Core.ToBank(Reward.Name);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ImageOfNulgath();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
