// Transpiled by AQMS Roslyn AST Transpiler from Nation/AFDL/NulgathDemandsWork.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Nation/CoreNation.js");
if (typeof Include === "function") Include("Nation/AFDL/WillpowerExtraction.js");
if (typeof Include === "function") Include("Nation/Various/GoldenHanzoVoid.js");

var NulgathDemandsWork = globalThis.NulgathDemandsWork = class NulgathDemandsWork {
  constructor() {
    this.NDWItems = ["DoomLord\u0027s War Mask", "ShadowFiend Cloak", "Locks of the DoomLord", "Doomblade of Destruction"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Nation() { return __singleton("CoreNation"); }
  set Nation(_v) {}
  get GHV() { return __singleton("GoldenHanzoVoid"); }
  set GHV(_v) {}
  get WillpowerExtraction() { return __singleton("WillpowerExtraction"); }
  set WillpowerExtraction(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(this.Nation.bagDrops || [])));
    (Core.BankingBlackList.push(...(this.NDWItems || [])));
    (Core.BankingBlackList.push(...(["Archfiend Essence Fragment", "Unidentified 35"] || [])));
    Core.SetOptions();
    this.DoNulgathDemandsWork();
    Core.SetOptions(false);
  }
  DoNulgathDemandsWork() {
    this.NDWQuest(this.NDWItems);
    this.NDWQuest(["Unidentified 35"], 300);
  }
  NDWQuest(itemNames = null, quant = 1) {
    (itemNames = itemNames ?? Array.from((this.NDWItems || []).map((item => item)) || []));
    if (((itemNames.length === 0) || Core.CheckInventory(itemNames, quant))) {
      return;
    }
    let Rewards = Array.from(Core.EnsureLoad(5259).Rewards || []);
    let NDW = Core.InitializeWithRetries((() => Core.EnsureLoad(5259)));
    Core.AddDrop(this.Nation.bagDrops);
    Core.AddDrop(Array.from((Rewards || []).map((x => x.Name)) || []));
    for (const itemName of __iter(itemNames)) {
      let item = ((Rewards || []).find((x => ((x != null) && (x.Name === itemName)))) ?? null);
      if ((item == null)) {
        Core.Logger(`Item '${itemName}' not found in quest rewards, skipping.`);
        continue;
      }
      if (Core.CheckInventory(item.Name, quant)) {
        Core.Logger(`${item.Name}, x[${quant}] owned, continuing.`);
        continue;
      }
      Core.FarmingLogger(item.Name, quant);
      while ((!Bot.ShouldStop() && !Core.CheckInventory(item.Name, quant))) {
        Core.EnsureAccept(5259);
        this.WillpowerExtraction.Unidentified34(10);
        this.Nation.FarmUni13(2);
        this.Uni27();
        this.Nation.FarmVoucher(true);
        this.Nation.FarmGemofNulgath(15);
        this.Nation.FarmBloodGem(2);
        this.GHV.GetGHV();
        if (((item.Name === "Unidentified 35") && Core.CheckInventory("Archfiend Essence Fragment", 9))) {
          let currentUni35 = Bot.Inventory.GetQuantity("Unidentified 35");
          let needed = (quant - currentUni35);
          let canBuy = (Bot.Inventory.GetQuantity("Archfiend Essence Fragment") / 9);
          let toBuy = Math.Min(needed, canBuy);
          if ((toBuy > 0)) {
            Core.BuyItem("tercessuinotlim", 1951, item.ID, toBuy, 7912);
            if (Core.CheckInventory("Unidentified 35", quant)) {
              Core.Logger(`Reached target quantity of ${quant} Unidentified 35 by purchasing with fragments.`);
              break;
            }
          }
        }
        if ((item.Name === "Unidentified 35")) {
          if (Bot.Quests.CanCompleteFullCheck(5259)) {
            Core.EnsureComplete(5259, item.ID);
          }
        } else {
          let rewardToPick = ((__c => __c == null ? null : ((__c.Rewards || []).find((x => (((x != null) && (this.NDWItems || []).includes(x.Name)) && !Core.CheckInventory(x.Name, x.MaxStack)))) ?? null))(NDW));
          if ((rewardToPick != null)) {
            Core.EnsureComplete(5259, rewardToPick.ID);
          } else {
            Core.Logger(("All NDW items are at MaxStack. Completing quest without selecting a reward.\n" + "(You will still receive Archfiend Essence Fragment and Unidentified 35.)"));
            Core.EnsureComplete(5259);
          }
        }
      }
    }
  }
  Uni27() {
    if (Core.CheckInventory("Unidentified 27")) {
      return;
    }
    Core.AddDrop("Unidentified 27");
    this.Nation.Supplies("Unidentified 26", 1);
    Core.EnsureAccept(584);
    Core.ResetQuest(7551);
    Core.DarkMakaiItem("Dark Makai Sigil");
    Core.EnsureComplete(584);
    Bot.Wait.ForDrop("Unidentified 27");
    Bot.Wait.ForPickup("Unidentified 27");
    Core.Logger("Uni 27 acquired");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new NulgathDemandsWork();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
