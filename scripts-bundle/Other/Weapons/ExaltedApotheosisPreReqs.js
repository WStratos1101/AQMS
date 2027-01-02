// Transpiled by AQMS Roslyn AST Transpiler from Other/Weapons/ExaltedApotheosisPreReqs.cs
if (typeof Include === "function") Include("CoreFarms.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var ExaltedApotheosisPreReqs = globalThis.ExaltedApotheosisPreReqs = class ExaltedApotheosisPreReqs {
  constructor() {
    this.Weps = ["Exalted Apotheosis", "Exalted Penultima", "Exalted Unity", "Apostate Ultima", "Thaumaturgus Ultima", "Apostate Omega", "Thaumaturgus Omega"];
    this.Bot = Bot;
    this.Core = Core;
  }
  get Farm() { return __singleton("CoreFarms"); }
  set Farm(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  ScriptMain(bot) {
    (Core.BankingBlackList.push(...(["Ezrajal Insignia", "Warden Insignia", "Engineer Insignia", "Exalted Relic Piece", "Exalted Artillery Shard", "Exalted Forgemetal"] || [])));
    Core.SetOptions();
    this.PreReqs();
    Core.SetOptions(false);
  }
  PreReqs() {
    Core.Join("timeinn");
    while ((!Bot.ShouldStop() && (((Bot.Shops?.Name) !== "Exaltia Merge")))) {
      ((__c => __c == null ? null : __c.Load(2010))(Bot.Shops));
      Bot.Wait.ForTrue((() => ((Bot.Shops?.Name) === "Exaltia Merge")), 20);
      Core.Sleep();
    }
    Bot.Wait.ForActionCooldown(Skua.Core.Models.GameActions.LoadShop);
    let exaltedApo = ((__c => __c == null ? null : ((__c => __c == null ? null : __c.Find((x => (x.Name === "Exalted Apotheosis"))))(__c.Items)))(Bot.Shops));
    Core.EquipClass(ClassType.Farm);
    let missingMaterials = ({});
    while ((!Bot.ShouldStop() && !Core.CheckInventory("Exalted Apotheosis"))) {
      let weaponPairs = [["Apostate Alpha", "Thaumaturgus Alpha"], ["Apostate Omega", "Thaumaturgus Omega"], ["Apostate Ultima", "Thaumaturgus Ultima"], ["Exalted Penultima", "Exalted Unity"]];
      let obtained = false;
      for (const pair of __iter(weaponPairs)) {
        let hasPairInInventory = (pair || []).every((wep => (((__c => __c == null ? null : (__c || []).includes(wep))(Bot.Inventory)) === true)));
        if (hasPairInInventory) {
          Core.Logger(`Pair already owned: ${(pair || []).join(", ")}`);
          continue;
        }
        for (const wep of __iter(pair)) {
          if (Core.CheckInventory(wep)) {
            Core.Logger(`Already owned: ${wep}`);
            continue;
          }
          Core.Logger(`Working on: ${wep}`);
          let wepData = ((__c => __c == null ? null : ((__c => __c == null ? null : ((__c || []).find((x => (x.Name === wep))) ?? null))(__c.Items)))(Bot.Shops));
          if (((wepData != null) && ((wepData.Requirements?.Count) > 0))) {
            let canBuy = true;
            for (const req of __iter(wepData.Requirements)) {
              if (Core.CheckInventory(req.ID, req.Quantity)) {
                continue;
              }
              switch (req.Name) {
                case "Exalted Node":
                  Core.KillMonster("timeinn", "r3", "Bottom", "*", "Exalted Node", req.Quantity, req.Temp);
                  break;
                case "Exalted Artillery Shard":
                  Core.HuntMonster("timeinn", "The Engineer", req.Name, req.Quantity, req.Temp);
                  break;
                case "Exalted Relic Piece":
                  Core.HuntMonster("timeinn", "The Warden", req.Name, req.Quantity, req.Temp);
                  break;
                case "Exalted Forgemetal":
                  Core.HuntMonster("timeinn", "Ezrajal", req.Name, req.Quantity, req.Temp);
                  break;
                default:
                  (missingMaterials[req.Name] = ((req.Quantity - ((__c => __c == null ? null : __c.GetQuantity(req.ID))(Bot.Inventory))) ?? 0));
                  (canBuy = false);
                  break;
              }
            }
            let status = (canBuy ? "\u2713" : "\u274C");
            Core.Logger(`Can complete: ${status}`);
            if ((canBuy && (wepData.Requirements || []).every((req => Core.CheckInventory(req.ID, req.Quantity))))) {
              this.Adv.BuyItem("timeinn", 2010, wep);
            }
            if (Core.CheckInventory("Exalted Apotheosis")) {
              (obtained = true);
              break;
            }
          }
        }
        if ((obtained || Core.CheckInventory("Exalted Apotheosis"))) {
          break;
        }
      }
      if (Core.CheckInventory("Exalted Apotheosis")) {
        Core.Logger("Congratulations on completing the Exalted Apotheosis weapon!");
        break;
      } else {
        if ((!obtained && ((exaltedApo?.Requirements) != null))) {
          for (const item of __iter(exaltedApo.Requirements)) {
            let missingQuantity = (item.Quantity - ((((__c => __c == null ? null : __c.GetQuantity(item.ID))(Bot.Inventory)) ?? 0)));
            if ((missingQuantity > 0)) {
              (missingMaterials[item.Name] = missingQuantity);
            }
          }
          break;
        } else {
          if (!obtained) {
            Core.Logger("Exalted Apotheosis item not found in shop.");
            break;
          }
        }
      }
    }
    if ((missingMaterials.length > 0)) {
      Bot.Log(("Missing materials:\n" + ((missingMaterials || []).map((mat => `	${mat.Key}: x ${mat.Value}`)) || []).join("\n")));
    }
    Bot.Wait.ForPickup("Exalted Apotheosis");
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new ExaltedApotheosisPreReqs();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
