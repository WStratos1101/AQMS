// Transpiled by AQMS Roslyn AST Transpiler from Nation/Various/SwirlingTheAbyss.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Story/Nation/Originul.js");
if (typeof Include === "function") Include("Story/Nation/Fiendshard.js");

var SwirlingTheAbyss = globalThis.SwirlingTheAbyss = class SwirlingTheAbyss {
  constructor() {
    this.Rewards = ["ArchFiend Deathlord Armet", "ArchFiend Deathlord Horned Armet", "ArchFiend Deathlord Helmet", "ArchFiend Deathlord Mask", "ArchFiend Deathlord Locks", "ArchFiend Deathlord Shag", "DeathLord Cloak of Nulgath", "Void Soul of Nulgath", "DeathLord Spines of Nulgath", "Deathless Wings of Nulgath"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get Fiendshard() { return __singleton("Fiendshard_Story"); }
  set Fiendshard(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.Rewards || [])));
    Core.SetOptions();
    this.STA();
    Core.SetOptions(false);
  }
  STA(item = null) {
    if (((item != null) && Core.CheckInventory(item))) {
      return;
    }
    if ((item != null)) {
      Core.Logger(`Farming ${item}.`);
    } else {
      Core.Logger("Farming Swirling the Abyss Quest Rewards.");
    }
    this.Fiendshard.Fiendshard_QuestlineP1();
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop(this.Rewards);
    let Item = Core.EnsureLoad(7899).Rewards.Find((x => (x.Name === item)));
    let i = 1;
    while ((!Bot.ShouldStop() && (((Item != null) ? !Core.CheckInventory(Item.Name) : !Core.CheckInventory(this.Rewards, false))))) {
      this.Nation.FarmBloodGem(10);
      this.Nation.FarmUni13(3);
      this.Nation.FarmTaintedGem(75);
      this.Nation.FarmDarkCrystalShard(50);
      this.Nation.FarmGemofNulgath(50);
      this.Nation.FarmVoucher(true);
      Core.EnsureAccept(7899);
      if ((Item != null)) {
        Core.EnsureComplete(7899, Item.ID);
        Bot.Wait.ForPickup(Item.Name);
      } else {
        Core.EnsureCompleteChoose(7899, Core.QuestRewards(7899));
        for (const thing of __iter(Core.QuestRewards(7899))) {
          if (Bot.Drops.Exists(thing)) {
            Bot.Wait.ForPickup(thing);
          }
        }
        Core.ToBank(this.Rewards);
        Core.Logger(`Completed x${i++}.`);
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new SwirlingTheAbyss();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
