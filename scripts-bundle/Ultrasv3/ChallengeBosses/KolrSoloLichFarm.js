// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ChallengeBosses/KolrSoloLichFarm.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var KolrSoloLichFarm = globalThis.KolrSoloLichFarm = class KolrSoloLichFarm {
  constructor() {
    this.Map = "flameusurper";
    this.Boss = "Kolr, Usurper of Flames";
    this.FarmDrop = "Great Flame of Yew";
    this.FelicitousPhiltre = "Felicitous Philtre";
    this._fbsMuteFile = "";
    this._rotationStep = 0;
    this._finalPhaseStartedAt = 0;
    this._finalRecoveryUsed = false;
    this._lastPhase = "";
    this._rotationMode = "";
    this._emergencyRecovery = false;
    this.Bot = Bot;
    this.C = Core;
  }
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  ScriptMain(bot) {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      this.RefreshFbsMute();
      this.Engine.Boot();
      this.PrepareLich();
      this.PrepareFelicitousPhiltre();
      this.Run();
    } finally {
      this.Engine.DisableSkills();
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      this.C.SetOptions(false);
    }
  }
  PrepareLich() {
    if (!this.C.CheckInventory("Lich")) {
      Bot.StopSync();
      return;
    }
    this.C.Equip("Lich");
    Bot.Sleep(1500);
    if (!(String((Bot.Player.CurrentClass?.Name) || "").toLowerCase() === String("Lich" || "").toLowerCase())) {
      Bot.StopSync();
      return;
    }
    this.Adv.EnhanceEquipped(EnhancementType.Lucky, HelmSpecial.Examen, WeaponSpecial.Elysium, CapeSpecial.Penitence);
    Bot.Sleep(2500);
  }
  PrepareFelicitousPhiltre() {
    if (Bot.ShouldStop()) {
      return;
    }
    if (!this.C.CheckInventory(this.FelicitousPhiltre, 15)) {
      let voucher = "Gold Voucher 100k";
      let shopId = 2036;
      let shopMap = "alchemyacademy";
      if (!this.C.CheckInventory(voucher, 2)) {
        this.C.BuyItem(shopMap, shopId, voucher, 2);
      }
      if (this.C.CheckInventory(voucher, 2)) {
        this.C.BuyItem(shopMap, shopId, this.FelicitousPhiltre, 25);
      }
    }
    if (!this.C.CheckInventory(this.FelicitousPhiltre, 15)) {
      Bot.StopSync();
      return;
    }
    if (!Bot.Inventory.IsEquipped(this.FelicitousPhiltre)) {
      Bot.Inventory.EquipUsableItem(this.FelicitousPhiltre);
      Bot.Wait.ForTrue((() => Bot.Inventory.IsEquipped(this.FelicitousPhiltre)), 20);
    }
    if (!Bot.Inventory.IsEquipped(this.FelicitousPhiltre)) {
      Bot.StopSync();
      return;
    }
  }
  Run() {
    if (Bot.ShouldStop()) {
      return;
    }
    this.C.AddDrop(this.FarmDrop);
    let successfulKills = 0;
    while (!Bot.ShouldStop()) {
      this.PrepareFelicitousPhiltre();
      if (Bot.ShouldStop()) {
        return;
      }
      this.ResetEncounterState();
      if (!this.FightOnce()) {
        return;
      }
      successfulKills++;
      this.C.Logger((`[Kolr Farm] Kolr kills: ${successfulKills}. ` + `${this.FarmDrop}: ${Bot.Inventory.GetQuantity(this.FarmDrop)}.`));
      this.C.Join("Whitemap");
      Bot.Sleep(1000);
    }
  }
  ResetEncounterState() {
    (this._rotationStep = 0);
    (this._finalPhaseStartedAt = 0);
    (this._finalRecoveryUsed = false);
    (this._lastPhase = "");
    (this._rotationMode = "");
    (this._emergencyRecovery = false);
  }
  FightOnce() {
    if (Bot.ShouldStop()) {
      return false;
    }
    this.C.Join(this.Map);
    this.Engine.ChooseBestCellOneMonster(this.Boss);
    Bot.Player.SetSpawnPoint();
    this.Engine.DisableSkills();
    Bot.Sleep(1500);
    let bossWasEngaged = false;
    while (!Bot.ShouldStop()) {
      this.RefreshFbsMute();
      if ((bossWasEngaged && ((!Bot.Player.HasTarget || ((Bot.Player.Target?.HP) <= 0))))) {
        this.Engine.DisableSkills();
        Bot.Sleep(1200);
        return true;
      }
      if (!Bot.Player.Alive()) {
        Bot.Wait.ForTrue((() => Bot.Player.Alive()), 20);
        (this._rotationStep = 0);
        (this._finalPhaseStartedAt = 0);
        (this._finalRecoveryUsed = false);
        (this._rotationMode = "");
        (this._emergencyRecovery = false);
        (bossWasEngaged = false);
        Bot.Sleep(1000);
        continue;
      }
      if (((Bot.Player.Target?.Name) !== this.Boss)) {
        Bot.Combat.Attack(this.Boss);
        Bot.Sleep(250);
        continue;
      }
      (bossWasEngaged = true);
      this.MaintainFelicitousPhiltre();
      this.RunPhaseAwareRotation();
      Bot.Sleep((this.IsReflectPhase() ? 225 : 100));
    }
    return false;
  }
  MaintainFelicitousPhiltre() {
    if (this.SelfHasAura(this.FelicitousPhiltre)) {
      return;
    }
    if ((!this.C.CheckInventory(this.FelicitousPhiltre, 1) || !Bot.Inventory.IsEquipped(this.FelicitousPhiltre))) {
      Bot.StopSync();
      return;
    }
    if (!Bot.Skills.CanUseSkill(5)) {
      return;
    }
    Bot.Skills.UseSkill(5);
  }
  RunPhaseAwareRotation() {
    let phase = this.GetPhaseName();
    if (!(String(phase || "").toLowerCase() === String(this._lastPhase || "").toLowerCase())) {
      (this._lastPhase = phase);
      (this._rotationStep = 0);
      (this._rotationMode = "");
      (this._emergencyRecovery = false);
    }
    if ((this.TargetHasAura("Invulnerable") || this.TargetHasAura("Meltdown"))) {
      if ((this._finalPhaseStartedAt === 0)) {
        (this._finalPhaseStartedAt = Environment.TickCount64);
      }
      if ((!this.TargetHasAura("Invulnerable") && !this._finalRecoveryUsed)) {
        this.UseEmpowered(2);
        (this._finalRecoveryUsed = true);
      }
      return;
    }
    if (((this._finalPhaseStartedAt > 0) && !this._finalRecoveryUsed)) {
      this.UseEmpowered(2);
      (this._finalRecoveryUsed = true);
      return;
    }
    let phaseOne = this.TargetHasAura("Flames of Maleno");
    let phaseFour = this.TargetHasAura("Flames of Rubedo");
    let putrefaction = this.SelfHasAura("Putrefaction");
    let hpRatio = ((Bot.Player.MaxHP() > 0) ? (Bot.Player.HP() / Bot.Player.MaxHP()) : 0);
    if ((phaseOne && ((putrefaction || (hpRatio < 0.8))))) {
      this.SetRotationMode("Recovery-P1", (putrefaction ? "Putrefaction active" : `low HP (${Bot.Player.HP()}/${Bot.Player.MaxHP()})`));
      this.RunSequence([4, 2, 4, 1, 2]);
      return;
    }
    if (phaseOne) {
      this.SetRotationMode("Damage-P1", "Putrefaction absent and HP safe");
      this.RunSequence([4, 3, 4, 2, 4, 1]);
      return;
    }
    if ((!this._emergencyRecovery && (hpRatio < 0.25))) {
      (this._emergencyRecovery = true);
    } else {
      if ((this._emergencyRecovery && (hpRatio >= 0.5))) {
        (this._emergencyRecovery = false);
      }
    }
    if (this._emergencyRecovery) {
      this.SetRotationMode((phaseFour ? "Emergency-P4" : "Emergency"), `critical HP (${Bot.Player.HP()}/${Bot.Player.MaxHP()})`);
      this.RunSequence((phaseFour ? [4, 2, 4, 1, 2] : [4, 2, 4, 1]));
      return;
    }
    this.SetRotationMode((phaseFour ? "Damage-P4" : "Damage"), "fixed damage rotation");
    if (phaseFour) {
      this.RunSequence([4, 3, 4, 2, 4, 1, 4, 2]);
    } else {
      this.RunSequence([4, 3, 4, 2, 4, 1]);
    }
  }
  SetRotationMode(mode, reason) {
    if ((String(mode || "").toLowerCase() === String(this._rotationMode || "").toLowerCase())) {
      return;
    }
    let previousMode = this._rotationMode;
    let previousStep = this._rotationStep;
    (this._rotationMode = mode);
    (this._rotationStep = 0);
    let enteringSafetyMode = (String(mode || "").toLowerCase().startsWith(String("Recovery" || "").toLowerCase()) || String(mode || "").toLowerCase().startsWith(String("Emergency" || "").toLowerCase()));
    let leavingSafetyMode = (String(previousMode || "").toLowerCase().startsWith(String("Recovery" || "").toLowerCase()) || String(previousMode || "").toLowerCase().startsWith(String("Emergency" || "").toLowerCase()));
    if ((enteringSafetyMode && String(previousMode || "").toLowerCase().startsWith(String("Damage" || "").toLowerCase()))) {
      if ((previousStep === 5)) {
        (this._rotationStep = 3);
      } else {
        if ((((previousStep === 1) || (previousStep === 3)) || (previousStep === 7))) {
          (this._rotationStep = 1);
        }
      }
    } else {
      if ((String(mode || "").toLowerCase().startsWith(String("Damage" || "").toLowerCase()) && leavingSafetyMode)) {
        if ((previousStep === 3)) {
          (this._rotationStep = 5);
        } else {
          if (((previousStep === 1) || (previousStep === 4))) {
            (this._rotationStep = 3);
          }
        }
      }
    }
  }
  RunSequence(sequence) {
    if ((this._rotationStep >= sequence.length)) {
      (this._rotationStep = 0);
    }
    let skill = sequence[this._rotationStep];
    if (!Bot.Skills.CanUseSkill(skill)) {
      return;
    }
    Bot.Skills.UseSkill(skill);
    (this._rotationStep = (((this._rotationStep + 1)) % sequence.length));
  }
  UseEmpowered(skill) {
    if (Bot.Skills.CanUseSkill(4)) {
      Bot.Skills.UseSkill(4);
      Bot.Sleep(150);
    }
    if (Bot.Skills.CanUseSkill(skill)) {
      Bot.Skills.UseSkill(skill);
    }
  }
  IsReflectPhase() {
    return (this.TargetHasAura("Flames of Citrinitas") || this.TargetHasAura("Burning Ward"));
  }
  GetPhaseName() {
    if ((this.TargetHasAura("Invulnerable") || this.TargetHasAura("Meltdown"))) {
      return "Phase 5 (Forges)";
    }
    if (this.TargetHasAura("Flames of Rubedo")) {
      return "Phase 4 (Rubedo)";
    }
    if (this.TargetHasAura("Flames of Citrinitas")) {
      return "Phase 3 (Citrinitas/reflect)";
    }
    if (this.TargetHasAura("Flames of Albedo")) {
      return "Phase 2 (Albedo/purge)";
    }
    if (this.TargetHasAura("Flames of Maleno")) {
      return "Phase 1 (Maleno/Putrefaction)";
    }
    return "transition/unknown phase";
  }
  TargetHasAura(name) {
    return (((__c => __c == null ? null : ((__c => __c == null ? null : (__c || []).some((a => ((a != null) && a.Name.Equals(name, StringComparison.OrdinalIgnoreCase)))))(__c.Auras)))(Bot.Target)) === true);
  }
  SelfHasAura(name) {
    return (((__c => __c == null ? null : (__c || []).some((a => ((a != null) && a.Name.Equals(name, StringComparison.OrdinalIgnoreCase)))))(Bot.Self.Auras)) === true);
  }
  RefreshFbsMute() {
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
  }
};
KolrSoloLichFarm.TargetHasAura = (...__a) => __singleton("KolrSoloLichFarm").TargetHasAura(...__a);
KolrSoloLichFarm.SelfHasAura = (...__a) => __singleton("KolrSoloLichFarm").SelfHasAura(...__a);
KolrSoloLichFarm.RefreshFbsMute = (...__a) => __singleton("KolrSoloLichFarm").RefreshFbsMute(...__a);

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new KolrSoloLichFarm();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
