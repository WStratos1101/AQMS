// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/TalkLikeaPirateDay/MergeShops/DoomPirateHaulMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/TalkLikeaPirateDay/DoomPirateStory.js");

var DoomPirateHaulMerge = globalThis.DoomPirateHaulMerge = class DoomPirateHaulMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get DP() { return __singleton("DoomPirate"); }
  set DP(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Doom Doubloon", "Gallaeon\u0027s Piece of Eight"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.DP.Storyline();
    this.Adv.StartBuyAllMerge("doompirate", 2330, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        Core.Logger("req is NULL");
        return;
      }
      switch (req.Name) {
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger((`The bot hasn't been taught how to get ${req.Name}.` + ((shouldStop ? " Please report the issue." : " Skipping"))), shouldStop, shouldStop);
          break;
        case "Gallaeon\u0027s Piece of Eight":
          Core.FarmingLogger(req.Name, req.Quantity);
          Core.RegisterQuests(9355);
          Core.EquipClass(ClassType.Solo);
          Core.Join("doompirate", "r5", "Left");
          let restartKills = false;
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, req.Quantity))) {
            if (restartKills) {
              (restartKills = false);
              Core.Logger("Send player to house to reset map");
              Bot.Send.Packet(`%xt%zm%house%1%${Core.Username()}%`);
              Bot.Wait.ForMapLoad("house");
              Core.Logger("Rejoin map to reset mobs");
              Core.Join("doompirate", "r5", "Left");
              Bot.Wait.ForMapLoad("doompirate");
            }
            for (const mobId of __iter([5, 4, 7, 6, 9, 8, 11, 10])) {
              while (!Bot.ShouldStop()) {
                if (!Bot.Player.Alive()) {
                  Core.Logger("Death - Resetting");
                  while ((!Bot.ShouldStop() && !Bot.Player.Alive())) {
                    Bot.Sleep(1000);
                  }
                  (restartKills = true);
                  /* [skipped: GotoStatement] */
                }
                if ((Bot.Player.Cell() !== "r5")) {
                  Core.Jump("r5", "Left");
                  Core.Sleep();
                }
                let mon = ((Bot.Monsters.CurrentAvailableMonsters || []).find((x => ((x != null) && (x.MapID === mobId)))) ?? null);
                if ((mon == null)) {
                  Core.Logger(`Skipping mob ${mobId}, not found.`);
                  continue;
                }
                if (!Bot.Player.HasTarget) {
                  Bot.Combat.Attack(mobId);
                }
                Bot.Sleep(1500);
                if ((Core.GetMonsterHP(String(mobId)) <= 0)) {
                  Bot.Combat.CancelTarget();
                  break;
                }
              }
            }
            Bot.Combat.Kill(12);
          }
          break;
        case "Doom Doubloon":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          Core.RegisterQuests(9354);
          Core.HuntMonsterMapID("doompirate", 3, req.Name, quant, false);
          Bot.Wait.ForPickup(req.Name);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
  GetMonsterHP(monMapID) {
    try {
      let jsonData = Bot.Flash.Call("availableMonsters");
      if ((!(jsonData) || String(jsonData).trim().length === 0)) {
        return 0;
      }
      for (const mon of __iter(JArray.Parse(jsonData))) {
        if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c["MonMapID"])))(mon)) === monMapID)) {
          return (((__c => __c == null ? null : __c.ToObject())(mon["intHP"])) ?? 0);
        }
      }
    } catch (_err) {
    }
    return 0;
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DoomPirateHaulMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
