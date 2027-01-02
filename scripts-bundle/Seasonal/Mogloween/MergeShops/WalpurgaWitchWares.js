// Transpiled by AQMS Roslyn AST Transpiler from Seasonal/Mogloween/MergeShops/WalpurgaWitchWares.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");
if (typeof Include === "function") Include("Seasonal/Mogloween/CoreMogloween.js");

var WalpurgaWitchWares = globalThis.WalpurgaWitchWares = class WalpurgaWitchWares {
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
  get _CoreMogloween() { return __singleton("CoreMogloween"); }
  set _CoreMogloween(_v) {}
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  get Mog() { return __singleton("CoreMogloween"); }
  set Mog(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Gothic Guest Hair", "Gothic Guest Locks", "Hollyhock Brew", "Owl\u0027s Dark Guise", "Poltergeistcorn Snack", "Poltergeistcorn Snacks", "Roosting Owl", "Rufous Wisdom Staff", "Sinema Snack", "Sinema Snacks", "Stikini Witch Visage", "Strikini Witch Morph", "Tiny Pink Princess Cupcake", "Tiny Pink Princess Cupcakes", "Upsizer"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Mog.BirgittaMogloween();
    this.Adv.StartBuyAllMerge("birgittamogloween", 2780, findIngredients, buyOnlyThis, buyMode);
    function findIngredients() {
      let req = __self.Adv.externalItem;
      let quant = __self.Adv.externalQuant;
      let currentQuant = (req.Temp ? Bot.TempInv.GetQuantity(req.Name) : Bot.Inventory.GetQuantity(req.Name));
      if ((req == null)) {
        return;
      }
      switch (req.Name) {
        case "Gothic Guest Hair":
        case "Gothic Guest Locks":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("birgittamogloween", "ShadowSlayer", req.Name, quant, req.Temp);
          break;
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
        case "Owl\u0027s Dark Guise":
        case "Roosting Owl":
        case "Rufous Wisdom Staff":
        case "Stikini Witch Visage":
        case "Strikini Witch Morph":
          Core.FarmingLogger(req.Name, quant);
          Core.EquipClass(ClassType.Solo);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.Name, quant))) {
            if ((Bot.Map.Name() !== "birgittamogloween")) {
              Core.Join("birgittamogloween");
            }
            if ((Bot.Player.Cell() !== "r6")) {
              Core.Jump("r6", "Left");
            }
            (ensis = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 16)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            (grigor = ((__c => __c == null ? null : ((__c || []).find((m => (((m?.Alive) === true) && (m.MapID === 17)))) ?? null))(Bot.Monsters.CurrentAvailableMonsters)));
            if ((ensis != null)) {
              Bot.Combat.Attack(16);
            } else {
              if ((grigor != null)) {
                Bot.Combat.Attack(17);
              }
            }
            Bot.Sleep(200);
          }
          break;
        case "Poltergeistcorn Snack":
        case "Poltergeistcorn Snacks":
        case "Sinema Snack":
        case "Sinema Snacks":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("birgittamogloween", "Nazarene Artist", req.Name, quant, req.Temp);
          break;
        case "Tiny Pink Princess Cupcake":
        case "Tiny Pink Princess Cupcakes":
          Core.EquipClass(ClassType.Farm);
          Core.HuntMonster("birgittamogloween", "Vampiric Guest", req.Name, quant, req.Temp);
          break;
        case "Upsizer":
          Core.EquipClass(ClassType.Solo);
          Core.HuntMonster("birgittamogloween", "Pumpkin Pixie", req.Name, quant, req.Temp);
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
  const __inst = new WalpurgaWitchWares();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
