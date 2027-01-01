// Transpiled by AQMS Roslyn AST Transpiler from Other/MergeShops/MagnumOpusMerge.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var MagnumOpusMerge = globalThis.MagnumOpusMerge = class MagnumOpusMerge {
  constructor() {
    this.DontPreconfigure = true;
    this.Generic = this.sAdv.MergeOptions;
    this.MultiOptions = ["Generic", "Select"];
    this.OptionsStorage = this.sAdv.OptionsStorage;
    this.dontStopMissingIng = false;
    this.Select = [({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({}), ({})];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get sAdv() { return __singleton("CoreAdvanced"); }
  set sAdv(_v) {}
  ScriptMain(Bot) {
    (Core.BankingBlackList.push(...(["Flame of the Magnum Opus"] || [])));
    Core.SetOptions();
    this.BuyAllMerge();
    Core.SetOptions(false);
  }
  BuyAllMerge(buyOnlyThis = null, buyMode = null) {
    const __self = this;
    this.Adv.StartBuyAllMerge("magnumopus", 2709, findIngredients, buyOnlyThis, buyMode);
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
        case "Flame of the Magnum Opus":
          if ((req.Upgrade && !Core.IsMember)) {
            Core.Logger(`${req.Name} requires membership to farm, skipping.`);
            return;
          }
          Core.FarmingLogger(req.Name, quant);
          if (!(!(Core.BossClass) || String(Core.BossClass).trim().length === 0)) {
            Core.EquipClass(ClassType.Boss);
          } else {
            Bot.Log("BossClass is empty/unselected in CBO, we\u0027ll use the Solo class or if thats empty, the currently equipped class.");
            Core.EquipClass(ClassType.Solo);
          }
          Core.AddDrop(req.ID);
          Core.RegisterQuests((Core.IsMember ? 10706 : 10705));
          (Bot.Events.ExtensionPacketReceived += __self.FlameoftheBeyond);
          (Bot.Options.AttackWithoutTarget = true);
          while ((!Bot.ShouldStop() && !Core.CheckInventory(req.ID, quant))) {
            if ((Bot.Map.Name() !== "magnumopus")) {
              Core.Join("magnumopus");
            }
            if ((Bot.Player.Cell() !== "r2")) {
              Core.Jump("r2", "bottom");
            }
            Bot.Combat.Attack("*");
            Bot.Sleep(200);
            if ((req.Temp ? Bot.TempInv.Contains(req.ID, req.Quantity) : Bot.Inventory.Contains(req.ID, req.Quantity))) {
              break;
            }
          }
          (Bot.Options.AttackWithoutTarget = false);
          (Bot.Events.ExtensionPacketReceived -= __self.FlameoftheBeyond);
          Core.Jump("Enter", "Spawn");
          Bot.Wait.ForPickup(req.ID);
          Core.CancelRegisteredQuests();
          break;
      }
    }
  }
  FlameoftheBeyond(packet) {
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.type)))(__c["params"])))(packet)) !== "json")) {
      return;
    }
    if (!Bot.Player.Alive()) {
      return;
    }
    let data = packet["params"].dataObj;
    if ((((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.cmd)))(data)) !== "event")) {
      return;
    }
    let zoneSet = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c => __c == null ? null : String(__c))(__c.zoneSet)))(__c.args)))(data));
    if ((!(zoneSet) || String(zoneSet).trim().length === 0)) {
      return;
    }
    let px = Bot.Player.X;
    let py = Bot.Player.Y;
    if ((String(zoneSet || "").toLowerCase() === String("A" || "").toLowerCase())) {
      if (((((px >= 550) && (px <= 678)) && (py >= 339)) && (py <= 465))) {
        return;
      }
      let randX = Random.Shared.Next(550, 678);
      let randY = Random.Shared.Next(339, 465);
      void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
      return;
    }
    if ((String(zoneSet || "").toLowerCase() === String("B" || "").toLowerCase())) {
      if (((((px >= 211) && (px <= 426)) && (py >= 359)) && (py <= 445))) {
        return;
      }
      let randX = Random.Shared.Next(211, 426);
      let randY = Random.Shared.Next(359, 445);
      void (Task.Run((() => Bot.Player.WalkTo(randX, randY))));
      return;
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new MagnumOpusMerge();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
