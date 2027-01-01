// Transpiled by AQMS Roslyn AST Transpiler from Tools/WheelOfDoomSpam.cs

var WheelOfDoomSpam = globalThis.WheelOfDoomSpam = class WheelOfDoomSpam {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(Bot) {
    this.WhalingTime();
  }
  WhalingTime(stopForIoDA = null) {
    Core.Logger("Pay attention to the popup\u0027s, they are crucial to this bot");
    let accept = Bot.ShowMessageBox((("This bot will use up a lot of your ACs (which costs real money).\n" + "We are not liable for any loss of ACs whilst using this bot.\n\n") + "Do you wish to proceed?"), "Your AC is about to be spend", true);
    if ((accept !== true)) {
      return;
    }
    if (Core.CheckInventory("Epic Item of Digital Awesomeness", false)) {
      (stopForIoDA = false);
    } else {
      (stopForIoDA = stopForIoDA ?? (Bot.ShowMessageBox("Do you wish for the bot to stop after the Epic Item of Digital Awesomeness have been obtained?", "EIoDA?", true) === true));
    }
    let goForbroke = Bot.ShowMessageBox(("Do you wish to use select how many tickets to use?\n" + "Or maybe you wanna go for broke"), "Mode Selector", "Select Amount", "GO FOR BROKE!");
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
              Bot.ShowMessageBox((((`Your input: ${amount} tickets\n` + `This will cost you ${(amount * 200)} ACs. (200 ACs per ticket)\n`) + `This would leave you with ${afterAC} ACs afterwards, which is impossible.\n\n`) + "Please choose a different amount of tickets"), `Calculating based on ${amount} tickets`);
            } else {
              let acceptResult = Bot.ShowMessageBox((((`Your input: ${amount} tickets\n` + `This will cost you ${(amount * 200)} ACs. (200 ACs per ticket)\n`) + `This would leave you with ${afterAC} ACs afterwards.\n\n`) + "Do you wish to proceed?"), `Calculating based on ${amount} tickets`, true);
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
    Core.Join("doom");
    let retry = 0;
    while ((!Bot.ShouldStop() && (Bot.Shops.ID !== 707))) {
      Bot.Shops.Load(707);
      Bot.Wait.ForActionCooldown(GameActions.LoadShop);
      Bot.Wait.ForTrue((() => (Bot.Shops.IsLoaded && (Bot.Shops.ID === 707))), 20);
      Core.Sleep(1000);
      if (((Bot.Shops.ID === 707) || (retry === 20))) {
        break;
      } else {
        retry++;
      }
    }
    let preTicketTP = Bot.Inventory.GetQuantity("Treasure Potion");
    let rewards = Core.QuestRewards(3074);
    for (let i = 0; (i < amount); i++) {
      Bot.Shops.BuyItem(45252, 26665);
      Core.Sleep();
      let preTicketItems = Bot.Inventory.Items;
      Core.ChainComplete(3074);
      Core.Sleep();
      let newItems = Bot.Inventory.Items.Except(preTicketItems);
      for (const item of __iter(newItems)) {
        if ((item.Name !== "Treasure Potion")) {
          Core.Logger(("New Item: " + item.Name));
        }
      }
      if (((stopForIoDA === true) && Core.CheckInventory("Epic Item of Digital Awesomeness"))) {
        Bot.ShowMessageBox("Epic Item of Digital Awesomeness", "EIoDA!");
        break;
      }
      if (Core.CheckInventory(rewards, false)) {
        Bot.ShowMessageBox("All Wheel of Doom items obtained!", "You maxed out the Wheel of Doom");
        break;
      }
    }
    Core.Logger(`You have earned ${(preTicketTP - Bot.Inventory.GetQuantity("Treasure Potion"))} more Treasure Potions`);
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WheelOfDoomSpam();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
