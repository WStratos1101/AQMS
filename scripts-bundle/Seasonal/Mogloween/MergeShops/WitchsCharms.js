// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/WitchsCharms.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("CoreStory.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var WitchsCharms = globalThis.WitchsCharms = class WitchsCharms {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get CoreMogloween() { return __singleton("CoreMogloween"); }
  set CoreMogloween(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Hollyhock Brew", "Luna Dial", "Silver Stake", "Silverblood Blade", "Sventura", "Witch Princess\u0027 Hat"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.CoreMogloween.BirgittaMogloween();
    this.CoreMogloween.ShadowSlayerWar();
    this.CoreMogloween.Walpurgisnacht();
    this.Adv.StartBuyAllMerge("walpurgisnacht", 2796, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Hollyhock Brew":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          let ensis = null;
          let grigor = null;
          Core.RegisterQuests((Core.IsMember ? 10907 : 10906));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            if ((Bot.Map.Name() !== "birgittamogloween")) {
              Core.Join("birgittamogloween");
            }
            if ((Bot.Player.Cell() !== "r6")) {
              Core.Jump("r6", "Left");
            }
            (ensis = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 16)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            (grigor = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 17)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            if ((Bot.TempInv.Contains("Cor Mortis Cosage") && (ensis != null))) {
              Bot.Combat.Attack(16);
            } else {
              if ((Bot.TempInv.Contains("Grigor\u0027s Silver Tooth") && (grigor != null))) {
                Bot.Combat.Attack(17);
              } else {
                if ((ensis != null)) {
                  Bot.Combat.Attack(16);
                } else {
                  if ((grigor != null)) {
                    Bot.Combat.Attack(17);
                  }
                }
              }
            }
            Bot.Sleep(200);
            Bot.Wait.ForQuestComplete((Core.IsMember ? 10907 : 10906));
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Luna Dial":
          Core.FarmingLogger(req.Name, quant);
          Core.RegisterQuests((Core.IsMember ? 10932 : 10931));
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.EquipClass(ClassType.Solo);
            Core.HuntMonster("walpurgisnacht", "The Gentleman", "Father Forest\u0027s Tie", 1);
            Core.EquipClass(ClassType.Farm);
            Core.HuntMonster("walpurgisnacht", "Bloodlust", "Vampire\u0027s Bloodthirst", 6);
            Core.HuntMonster("walpurgisnacht", "Beastly Hunger", "Werewolf\u0027s Hunger", 6);
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silver Stake":
          Core.EquipClass(ClassType.Farm);
          Core.RegisterQuests(10908, 10909);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            Core.KillMonster("shadowslayerwar", "r11", "Left", "*");
            Bot.Wait.ForPickup(req.Name);
          }
          Core.CancelRegisteredQuests();
          break;
        case "Silverblood Blade":
        case "Sventura":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("walpurgisnacht", "The Gentleman", req.Name, quant, req.Temp);
          break;
        case "Witch Princess\u0027 Hat":
          Core.Logger("Use Butler to kill Witch Queen Talia in birgittaspire", true);
          break;
        default:
          let shouldStop = (!__self.Adv.matsOnly || !__self.dontStopMissingIng);
          Core.Logger(`The bot hasn't been taught how to get ${req.Name}.`, shouldStop, shouldStop);
          break;
      }
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new WitchsCharms();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
