// Transpiled by AQMS Roslyn AST Transpiler from Custom/Ultrav4/10UltraSpeakerv3.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreEnginev3.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraEnhancements.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraPotions.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraGeneral.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraCustomClassSync.js");
if (typeof Include === "function") Include("Custom/Ultrav4/DependenciesUltras/UltraWaitForArmy.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/GetScrolls.js");
if (typeof Include === "function") Include("CoreAdvanced.js");

var UltraSpeakerv3 = globalThis.UltraSpeakerv3 = class UltraSpeakerv3 {
  constructor() {
    this.ListenTaunterClass = "ArchPaladin";
    this.TruthTaunter1Class = "Lord of Order";
    this.TruthTaunter2Class = "StoneCrusher";
    this.TruthTaunter3Class = "Verus DoomKnight";
    this.UltraClassesByRole = [[this.ListenTaunterClass], [this.TruthTaunter1Class], [this.TruthTaunter2Class], [this.TruthTaunter3Class]];
    this.truthTauntTurn = 0;
    this.lastTruthTauntActedTurn = 0;
    this.TruthTurnSyncFile = "UltraSpeakerTruthTurn.sync";
    this.listenTauntTurn = 0;
    this.lastListenTauntActedTurn = 0;
    this.ListenTurnSyncFile = "UltraSpeakerListenTurn.sync";
    this.equalizeCount = 0;
    this._movingToEqualize = false;
    this._positioned = false;
    this.EqualizeX = 200;
    this.EqualizeY = 380;
    this._fbsMuteFile = "";
    this._cachedClass = "";
    this.Bot = Bot;
    this.C = Core;
  }
  get Engine() { return __singleton("CoreEnginev3"); }
  set Engine(_v) {}
  get Ultra() { return __singleton("CoreUltrav3"); }
  set Ultra(_v) {}
  get Enh() { return __singleton("UltraEnhancements"); }
  set Enh(_v) {}
  get Pots() { return __singleton("UltraPotions"); }
  set Pots(_v) {}
  get Scrolls() { return __singleton("GetScrolls"); }
  set Scrolls(_v) {}
  get Adv() { return __singleton("CoreAdvanced"); }
  set Adv(_v) {}
  GetRoleClass() {
    if (!(!(this._cachedClass) || String(this._cachedClass).trim().length === 0)) {
      return this._cachedClass;
    }
    let live = (Bot.Player.CurrentClass?.Name);
    if (!(!(live) || String(live).trim().length === 0)) {
      (this._cachedClass = live);
    }
    return this._cachedClass;
  }
  ScriptMain(bot) {
    this.RunBoss();
    Bot.StopSync();
  }
  RunBoss() {
    this.C.SetOptions(true);
    (this._fbsMuteFile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Skua", "fbs_mute.sync"));
    try {
      File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
    } catch (_err) {
    }
    this.Engine.Boot();
    (Bot.Events.ExtensionPacketReceived += this.SpeakerMessageListener);
    (Bot.Flash.FlashCall += this.SpeakerFlashListener);
    try {
      this.Prep();
      this.Fight();
    } finally {
      (Bot.Events.ExtensionPacketReceived -= this.SpeakerMessageListener);
      (Bot.Flash.FlashCall -= this.SpeakerFlashListener);
      try {
        if (File.Exists(this._fbsMuteFile)) {
          File.Delete(this._fbsMuteFile);
        }
      } catch (_err) {
      }
      this.Engine.DisableSkills();
      this.C.SetOptions(false);
    }
  }
  IsTaunter() {
    let className = this.GetRoleClass();
    return ((((className === this.ListenTaunterClass) || (className === this.TruthTaunter1Class)) || (className === this.TruthTaunter2Class)) || (className === this.TruthTaunter3Class));
  }
  IsListenTaunter() {
    return (this.GetRoleClass() === this.ListenTaunterClass);
  }
  IsTruthTaunter1() {
    return (this.GetRoleClass() === this.TruthTaunter1Class);
  }
  IsTruthTaunter2() {
    return (this.GetRoleClass() === this.TruthTaunter2Class);
  }
  IsTruthTaunter3() {
    return (this.GetRoleClass() === this.TruthTaunter3Class);
  }
  MyTruthIndex() {
    let className = this.GetRoleClass();
    if ((className === this.TruthTaunter1Class)) {
      return 0;
    }
    if ((className === this.TruthTaunter2Class)) {
      return 1;
    }
    if ((className === this.TruthTaunter3Class)) {
      return 2;
    }
    return -1;
  }
  MyListenIndex() {
    return ((this.GetRoleClass() === this.ListenTaunterClass) ? 0 : -1);
  }
  MyRoleIndex() {
    let className = this.GetRoleClass();
    if ((className === this.ListenTaunterClass)) {
      return 0;
    }
    if ((className === this.TruthTaunter1Class)) {
      return 1;
    }
    if ((className === this.TruthTaunter2Class)) {
      return 2;
    }
    if ((className === this.TruthTaunter3Class)) {
      return 3;
    }
    return -1;
  }
  EquipPresetClasses() {
    let armySize = 4;
    let allowDuplicates = (armySize > this.UltraClassesByRole.length);
    this.C.Logger(`[UltraSpeaker-v3] Equipping role-based ultra classes for army size ${armySize}.`);
    let classSlots = [];
    for (let i = 0; (i < armySize); i++) {
      (classSlots[i] = ((i < this.UltraClassesByRole.length) ? this.UltraClassesByRole[i] : this.UltraClassesByRole[0]));
    }
    UltraCustomClassSync.CustomClassSync(this.Ultra, Bot, classSlots, armySize, "ultra_speaker_class-v3.sync", allowDuplicates);
  }
  Prep() {
    UltraGeneral.EquipWarriorClass();
    Bot.Sleep(2000);
    this.EquipPresetClasses();
    Bot.Sleep(2000);
    let equipped = (Bot.Player.CurrentClass?.Name);
    if (!(!(equipped) || String(equipped).trim().length === 0)) {
      (this._cachedClass = equipped);
    }
    this.Enh.ApplySpeaker();
    let roleClass = this.GetRoleClass();
    if ((roleClass === this.ListenTaunterClass)) {
      this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Lacerate, CapeSpecial.Penitence);
    } else {
      if (((roleClass === this.TruthTaunter1Class) || (roleClass === this.TruthTaunter2Class))) {
        this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Valiance, CapeSpecial.Penitence);
      } else {
        if ((roleClass === this.TruthTaunter3Class)) {
          this.Adv.EnhanceEquipped(EnhancementType.Fighter, WeaponSpecial.Praxis, CapeSpecial.Penitence);
        }
      }
    }
    let roleNames = ["ListenTaunter", "TruthTaunter1", "TruthTaunter2", "TruthTaunter3"];
    let roleIdx = this.MyRoleIndex();
    this.C.Logger(`[UltraSpeaker-v3] Role: ${(((roleIdx >= 0) ? roleNames[roleIdx] : "Unknown"))} (${roleClass})`);
  }
  Fight() {
    let turn = null;
    let map = "ultraspeaker";
    let boss = "The First Speaker";
    let bossDefeatedTemp = "The First Speaker Silenced";
    let waitSyncFile = "ultra_speaker.sync";
    let completionSyncFile = "UltraSpeakerCompletion.sync";
    let armySize = 4;
    let questId = 9173;
    if (!UltraGeneral.IsQuestGreen(Bot, questId)) {
      UltraGeneral.EnsureAcceptOnce(Bot, questId);
    }
    if (!Bot.Quests.IsUnlocked(questId)) {
      Bot.Quests.UpdateQuest(9125);
    }
    (Bot.Options.DisableCollisions = true);
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(this.TruthTurnSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(this.ListenTurnSyncFile));
    this.Ultra.ClearSyncFile(this.Ultra.ResolveSyncPath(completionSyncFile));
    let skipThird = this.IsTaunter();
    this.Pots.EnsureRecommendedPotions(skipThird, "Speaker");
    this.Scrolls.GetScrollOfEnrage();
    this.C.Join("Whitemap");
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, false);
    this.Pots.UseRecommendedPotions(skipThird, false, "Speaker");
    if (skipThird) {
      let enrageQty = Bot.Inventory.GetQuantity("Scroll of Enrage");
      if ((enrageQty <= 0)) {
        this.C.Logger("[UltraSpeaker-v3] WARNING: Scroll of Enrage quantity is 0! Taunts will NOT fire!", "Warning");
      } else {
        this.C.Logger(`[UltraSpeaker-v3] Taunter detected, equipping Scroll of Enrage (qty=${enrageQty}).`);
      }
      this.Engine.EquipEnrage();
    }
    this.Engine.Join(map);
    Bot.Sleep(2500);
    UltraWaitForArmy.Instance.NewWaitForArmy((armySize - 1), waitSyncFile, true);
    this.Engine.ChooseBestCell(boss);
    Bot.Player.SetSpawnPoint();
    let _username = Bot.Player.Username();
    let _className = this.GetRoleClass();
    if ((!(!(_username) || String(_username).trim().length === 0) && !(!(_className) || String(_className).trim().length === 0))) {
      let _myKey = String(`${_username}|${_className}` || "").replaceAll(":", "-");
      this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(completionSyncFile), _myKey, "0");
    }
    let fightStartTime = DateTime.UtcNow;
    while (!Bot.ShouldStop()) {
      try {
        File.WriteAllText(this._fbsMuteFile, String(DateTimeOffset.UtcNow.ToUnixTimeSeconds()));
      } catch (_err) {
      }
      if (((Bot.Player?.Alive) !== true)) {
        Bot.Wait.ForTrue((() => ((Bot.Player?.Alive) === true)), 20);
        try {
          let syncFile = this.Ultra.ResolveSyncPath(this.TruthTurnSyncFile);
          let lines = this.Ultra.ReadLines(syncFile);
          let maxTurn = 0;
          for (const line of __iter(lines)) {
            let parts = String(line || "").split(":");
            if ((((parts.length >= 3) && int.TryParse(parts[1], null)) && (turn > maxTurn))) {
              (maxTurn = turn);
            }
          }
          if ((maxTurn > this.truthTauntTurn)) {
            (this.truthTauntTurn = maxTurn);
            (this.lastTruthTauntActedTurn = maxTurn);
            this.C.Logger(`[UltraSpeaker-v3] Re-synced truth taunt turn to ${this.truthTauntTurn} after respawn.`);
          }
        } catch (_err) {
        }
        try {
          let syncFile = this.Ultra.ResolveSyncPath(this.ListenTurnSyncFile);
          let lines = this.Ultra.ReadLines(syncFile);
          let maxTurn = 0;
          for (const line of __iter(lines)) {
            let parts = String(line || "").split(":");
            if ((((parts.length >= 3) && int.TryParse(parts[1], null)) && (turn > maxTurn))) {
              (maxTurn = turn);
            }
          }
          if ((maxTurn > this.listenTauntTurn)) {
            (this.listenTauntTurn = maxTurn);
            (this.lastListenTauntActedTurn = maxTurn);
            this.C.Logger(`[UltraSpeaker-v3] Re-synced listen taunt turn to ${this.listenTauntTurn} after respawn.`);
          }
        } catch (_err) {
        }
        (this._positioned = false);
        continue;
      }
      if (((!this._positioned && !this._movingToEqualize) && ((Bot.Player?.Cell) === "Boss"))) {
        let minX = 0;
        let maxX = 100;
        let minY = 485;
        let maxY = 500;
        let randomX = Random.Shared.Next(minX, (maxX + 1));
        let randomY = Random.Shared.Next(minY, (maxY + 1));
        Bot.Player.WalkTo(randomX, randomY);
        Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - randomX)) < 40)), 10);
        (this._positioned = true);
      }
      if (this.Ultra.CheckArmyProgressBool((() => Bot.Inventory.Contains(bossDefeatedTemp, 1)), completionSyncFile)) {
        this.C.Logger("The First Speaker defeated. Finishing quest.");
        this.Engine.DisableSkills();
        this.Engine.Join(map);
        this.Ultra.PersistentJoinHouse();
        UltraGeneral.CompleteQuest(Bot, questId);
        Bot.Sleep(3000);
        break;
      }
      Bot.Combat.Attack(boss);
      this.Pots.ActivateEquippedPotion();
      Bot.Sleep(500);
    }
  }
  SpeakerMessageListener(packet) {
    try {
      let type = packet["params"].type;
      if ((!(type === "json"))) {
        return;
      }
      if (!Bot.Player.Alive()) {
        return;
      }
      let data = packet["params"].dataObj;
      let cmd = String(data.cmd);
      if ((cmd !== "ct")) {
        return;
      }
      if ((data.anims == null)) {
        return;
      }
      for (const anim of __iter(data.anims)) {
        if (((anim == null) || (anim.msg == null))) {
          continue;
        }
        let message = anim.msg;
        if ((message || []).includes("You shall listen.")) {
          this.listenTauntTurn++;
          this.C.Logger(`Detected: 'You shall listen.' (turn ${this.listenTauntTurn})`);
          if (this.IsListenTaunter()) {
            try {
              let myKey = String(`${Bot.Player.Username()}|${this.GetRoleClass()}` || "").replaceAll(":", "-");
              this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(this.ListenTurnSyncFile), myKey, String(this.listenTauntTurn));
            } catch (_err) {
            }
          }
          void (this.ListenTauntAsync());
        }
        if ((message || []).includes("I will make you see the truth.")) {
          this.truthTauntTurn++;
          if (((this.truthTauntTurn % 3) === this.MyTruthIndex())) {
            try {
              let myKey = String(`${Bot.Player.Username()}|${this.GetRoleClass()}` || "").replaceAll(":", "-");
              this.Ultra.UpdateEntry(this.Ultra.ResolveSyncPath(this.TruthTurnSyncFile), myKey, String(this.truthTauntTurn));
            } catch (_err) {
            }
          }
          void (this.TruthTauntAsync());
        }
      }
    } catch (_err) {
    }
  }
  SpeakerFlashListener(name, args) {
    try {
      if ((name !== "packetFromServer")) {
        return;
      }
      let data = null;
      let packet = JsonConvert.DeserializeObject(args[0]);
      (data = ((__c => __c == null ? null : (__c["b"]?.["o"]))(packet)));
      if (((data == null) || (((__c => __c == null ? null : String(__c))(data["cmd"])) !== "ct"))) {
        return;
      }
      if ((data["anims"] != null)) {
        for (const anim of __iter(data["anims"])) {
          if (((anim?.msg) != null)) {
            let msg = anim.msg;
            if ((msg || []).includes("All stand equal beneath the eyes of the Eternal.")) {
              this.equalizeCount++;
              this.C.Logger(`[UltraSpeaker-v3] Detected 'All stand equal beneath the eyes of the Eternal.' (count ${this.equalizeCount})`);
              void (this.DecayAsync());
              if (!Bot.Player.Alive()) {
                return;
              }
              let health = Bot.Player.HP();
              let corruptionStacks = this.Engine.GetAuraStacksFloat("Corruption", true);
              let somberStacks = this.Engine.GetAuraStacksFloat("Somber", true);
              let hasMagiaBurn = this.Engine.HasAura("Magia Burn", true);
              let hasStasis = this.Engine.HasAura("Stasis", true);
              let hasSanctity = this.Engine.HasAura("Sanctity", true);
              let hasLowHp = (health < 5100);
              if (!((((((((corruptionStacks > 0) || (somberStacks > 0))) && !hasMagiaBurn) && !hasStasis) && !hasSanctity) && !hasLowHp))) {
                this.C.Logger(`[UltraSpeaker-v3] Skipping equalize zone: hp=${health} corruption=${corruptionStacks} somber=${somberStacks} magiaBurn=${hasMagiaBurn} stasis=${hasStasis} sanctity=${hasSanctity}`);
                return;
              }
              this.C.Logger(`[UltraSpeaker-v3] Stepping into equalize zone: corruption=${corruptionStacks} somber=${somberStacks}`);
              (this._movingToEqualize = true);
              void (Task.Run((() => { Bot.Player.WalkTo(this.EqualizeX, this.EqualizeY); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - this.EqualizeX)) < 40)), 10); Bot.Sleep(6000); this.C.Logger("[UltraSpeaker-v3] Returning to bottom-left safe box after Equalize."); let homeX = Random.Shared.Next(0, 100); let homeY = Random.Shared.Next(485, 500); Bot.Player.WalkTo(homeX, homeY); Bot.Wait.ForTrue((() => (Math.Abs((Bot.Player.X - homeX)) < 40)), 10); (this._movingToEqualize = false);  })));
            }
          }
        }
      }
    } catch (_err) {
    }
  }
  ListenTauntAsync() {
    if (((!Bot.Player.Alive() || !Bot.Player.HasTarget) || !this.IsListenTaunter())) {
      return;
    }
    if ((this.listenTauntTurn <= this.lastListenTauntActedTurn)) {
      return;
    }
    (this.lastListenTauntActedTurn = this.listenTauntTurn);
    for (let i = 0; (i < 60); i++) {
      this.Engine.Cast(5);
      Task.Delay(50);
    }
  }
  TruthTauntAsync() {
    let myIndex = this.MyTruthIndex();
    if ((((myIndex < 0) || !Bot.Player.Alive()) || !Bot.Player.HasTarget)) {
      return;
    }
    if ((((this.truthTauntTurn % 3) !== myIndex) || (this.truthTauntTurn <= this.lastTruthTauntActedTurn))) {
      return;
    }
    (this.lastTruthTauntActedTurn = this.truthTauntTurn);
    for (let i = 0; (i < 60); i++) {
      this.Engine.Cast(5);
      Task.Delay(50);
    }
  }
  DecayAsync() {
    if (((this.GetRoleClass() !== "Verus DoomKnight") || !Bot.Player.Alive())) {
      return;
    }
    for (let i = 0; (i < 60); i++) {
      this.Engine.Cast(4);
      Task.Delay(50);
    }
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new UltraSpeakerv3();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
