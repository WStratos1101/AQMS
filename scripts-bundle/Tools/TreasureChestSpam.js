// Transpiled by AQMS Roslyn AST Transpiler from Tools/TreasureChestSpam.cs

var TreasureChestSpam = globalThis.TreasureChestSpam = class TreasureChestSpam {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    this.WhalingTime();
  }
  WhalingTime(stopForDarkBoxAndKey = null) {
    const __self = this;
    Bot.Bank.Open();
    let rewards = (Core.EnsureLoad(1238).Rewards || []).map((x => x.ID));
    if (Core.CheckInventory(Array.from(rewards || []), false)) {
      return;
    }
    Core.Logger("Pay attention to the popup\u0027s, they are crucial to this bot");
    let accept = Bot.ShowMessageBox((("This bot will use up a lot of your ACs (which costs real money).\n" + "We are not liable for any loss of ACs whilst using this bot.\n\n") + "Do you wish to proceed?"), "Your AC is about to be spend", "Yes", "No", "Just crunch the numbers");
    if (((accept == null) || (accept.Text === "No"))) {
      return;
    }
    let obtainedCount = (Bot.Inventory.Items.Concat(Bot.Bank.Items) || []).filter((item => (rewards || []).includes(item.ID))).length;
    let maxKeys = ((rewards || []).length - obtainedCount);
    if (Core.CheckInventory(["Dark Key", "Dark Box"], false)) {
      (stopForDarkBoxAndKey = false);
    } else {
      if ((stopForDarkBoxAndKey == null)) {
        let oneEst = (100 / (((((rewards || []).length - obtainedCount)) / ((rewards || []).length))));
        let twoEst = (100 / ((((obtainedCount + oneEst)) / (rewards || []).length)));
        let result = Bot.ShowMessageBox(((("Do you wish for the bot to stop after the Dark Key and Dark Box have been obtained?\n\n" + `Estimation:	${Math.Ceiling(oneEst)} times for one		(${(Math.Ceiling(oneEst) * 200)} ACs)\n`) + `Estimation:	${Math.Ceiling(twoEst)} times for both	(${(Math.Ceiling(twoEst) * 200)} ACs)\n`) + `Guaranteed:	${maxKeys} times for both	(${(maxKeys * 200)} ACs)`), "Dark Items?", ((accept.Text !== "Just crunch the numbers") ? ["Yes", "No"] : ["OK"]));
        if ((result == null)) {
          return;
        }
        (stopForDarkBoxAndKey = (result.Text === "Yes"));
      }
    }
    let goForbroke = Bot.ShowMessageBox(("Do you wish to use select how many keys to use?\n" + "Or maybe you wanna go for broke"), "Mode Selector", "Select Amount", "GO FOR BROKE!");
    let amount = 0;
    let currentAC = Bot.Flash.GetGameObject("world.myAvatar.objData.intCoins");
    if ((goForbroke.Text === "Select Amount")) {
      let diag = __singleton("InputDialogViewModel");
      while (!Bot.ShouldStop()) {
        if ((Ioc.Default.GetRequiredService().ShowDialog(diag) === true)) {
          (amount = parseInt(diag.DialogTextInput, 10));
          if ((amount <= 0)) {
            Bot.ShowMessageBox("Please provide a number greater than zero (0) in order to continue.", "Invalid input");
          } else {
            let afterAC = (currentAC - ((amount * 200)));
            if ((afterAC < 0)) {
              Bot.ShowMessageBox((((`Your input: ${amount} keys\n` + `This will cost you ${(amount * 200)} ACs. (200 ACs per key)\n`) + `This would leave you with ${afterAC} ACs afterwards, which is impossible.\n\n`) + "Please choose a different amount of keys"), `Calculating based on ${amount} keys`);
            } else {
              let acceptResult = Bot.ShowMessageBox((((`Your input: ${amount} keys\n` + `This will cost you ${(amount * 200)} ACs. (200 ACs per key)\n`) + `This would leave you with ${afterAC} ACs afterwards.\n\n`) + "Do you wish to proceed?"), `Calculating based on ${amount} keys`, true);
              if ((acceptResult === true)) {
                break;
              }
            }
          }
        } else {
          Bot.StopSync(false);
        }
      }
    } else {
      if ((goForbroke.Text === "GO FOR BROKE!")) {
        (amount = (currentAC / 200));
      }
    }
    (amount = ((amount > maxKeys) ? maxKeys : amount));
    Core.KillMonster("swordhavenundead", "Left", "Right", "*", "Treasure Chest", ((amount > 250) ? 250 : amount), false);
    Core.Join("battleon");
    function LoadShop() {
      let retry = 0;
      while ((!Bot.ShouldStop() && (Bot.Shops.ID !== 314))) {
        Bot.Shops.Load(314);
        Bot.Wait.ForActionCooldown(GameActions.LoadShop);
        Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === 314))), 20);
        Core.Sleep(1000);
        if (((Bot.Shops.ID === 314) || (retry === 20))) {
          break;
        } else {
          retry++;
        }
      }
      (retry = 0);
    }
    for (let i = 0; (i < amount); i++) {
      if (!Core.CheckInventory("Treasure Chest", 1)) {
        Core.KillMonster("swordhavenundead", "Left", "Right", "*", "Treasure Chest", ((((amount - i)) > 250) ? 250 : ((amount - i))), false);
      }
      if ((Bot.Map.Name() !== "battleon")) {
        Core.Join("battleon");
      }
      LoadShop();
      if ((!Bot.Shops.IsLoaded || (Bot.Shops.ID !== 314))) {
        Core.Logger("Shop not loaded, retrying...");
        LoadShop();
      } else {
        Bot.Shops.BuyItem(8939, 6483);
      }
      Bot.Wait.ForItemBuy();
      Core.Sleep();
      let preKeyItems = Bot.Inventory.Items;
      Core.ChainComplete(1238);
      Core.Sleep();
      let newItems = Bot.Inventory.Items.Except(preKeyItems);
      for (const item of __iter(newItems)) {
        Core.Logger(("New Item: " + item.Name));
      }
      if (((stopForDarkBoxAndKey === true) && Core.CheckInventory(["Dark Key", "Dark Box"]))) {
        Bot.ShowMessageBox("Dark Box and Dark Key obtained!", "Dark Items!");
        break;
      }
      if (Core.CheckInventory(Array.from(rewards || []), false)) {
        Bot.ShowMessageBox("All Treasure Chest items obtained!", "You maxed out the Treasure Chests");
        break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new TreasureChestSpam();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
