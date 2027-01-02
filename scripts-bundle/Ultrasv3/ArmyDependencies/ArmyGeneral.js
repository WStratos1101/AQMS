// Transpiled by AQMS Roslyn AST Transpiler from Ultrasv3/ArmyDependencies/ArmyGeneral.cs
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/CoreUltrav3.js");
if (typeof Include === "function") Include("Ultrasv3/DependenciesUltras/UltraGeneral.js");

var ArmyGeneral = globalThis.ArmyGeneral = class ArmyGeneral {
  constructor() {
  }
  PrepareSyncFiles(ultra, auraSyncFile, essenceNames, essenceSyncPrefix) {
    if ((((ultra == null) || (!(auraSyncFile) || String(auraSyncFile).trim().length === 0)) || (essenceNames == null))) {
      return;
    }
    try {
      ultra.ClearSyncFile(ultra.ResolveSyncPath(auraSyncFile));
    } catch (_err) {
    }
    for (const essence of __iter((essenceNames || []).filter((e => !(!(e) || String(e).trim().length === 0))))) {
      try {
        ultra.ClearSyncFile(ultra.ResolveSyncPath(this.GetSyncFileForItem(essenceSyncPrefix, essence)));
      } catch (_err) {
      }
    }
  }
  GetSyncFileForItem(prefix, itemName) {
    if (((!(prefix) || String(prefix).trim().length === 0) || (!(itemName) || String(itemName).trim().length === 0))) {
      return "";
    }
    let safeName = this.NormalizeToFileName(itemName);
    return (String(prefix || "").toLowerCase().endsWith(String(".sync" || "").toLowerCase()) ? String(prefix || "").replaceAll(".sync", `_${safeName}.sync`) : `${prefix}_${safeName}.sync`);
  }
  PrepareClassSync(ultra, bot, armySize, syncFilePath) {
    if (((((ultra == null) || (bot == null)) || (armySize < 1)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    UltraGeneral.EquipUltraDailyPresetClassesSafe(ultra, bot, syncFilePath, armySize);
  }
  PrepareStageSync(ultra, syncFilePath) {
    if (((ultra == null) || (!(syncFilePath) || String(syncFilePath).trim().length === 0))) {
      return;
    }
    try {
      ultra.ClearSyncFile(ultra.ResolveSyncPath(syncFilePath));
    } catch (_err) {
    }
  }
  IsFullArmyActive(ultra, syncFilePath, armySize) {
    let ts = null;
    if ((((ultra == null) || (!(syncFilePath) || String(syncFilePath).trim().length === 0)) || (armySize < 1))) {
      return false;
    }
    let syncFile = ultra.ResolveSyncPath(syncFilePath);
    let lines = ultra.ReadLines(syncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let activeMembers = 0;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 5)) {
        continue;
      }
      if (!long.TryParse(parts[(parts.length - (1))], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      activeMembers++;
    }
    return (activeMembers >= armySize);
  }
  PublishAndGetArmyStage(ultra, bot, ownStage, syncFilePath, armySize) {
    let stage = null;
    let ts = null;
    if (((((ultra == null) || (bot == null)) || (!(syncFilePath) || String(syncFilePath).trim().length === 0)) || (armySize < 1))) {
      return ownStage;
    }
    let syncFile = ultra.ResolveSyncPath(syncFilePath);
    let username = bot.Player.Username;
    if ((!(username) || String(username).trim().length === 0)) {
      return ownStage;
    }
    let key = String(username || "").replaceAll(":", "-");
    ultra.UpdateEntry(syncFile, key, String(ownStage));
    let lines = ultra.ReadLines(syncFile);
    let now = DateTimeOffset.UtcNow.ToUnixTimeSeconds();
    let staleThreshold = 600;
    let minStage = ownStage;
    let activeMembers = 0;
    for (const line of __iter(lines)) {
      let parts = String(line || "").split(":");
      if ((parts.length < 3)) {
        continue;
      }
      if (!int.TryParse(parts[1], null)) {
        continue;
      }
      if (!long.TryParse(parts[(parts.length - (1))], null)) {
        continue;
      }
      if (((now - ts) > staleThreshold)) {
        continue;
      }
      activeMembers++;
      (minStage = Math.Min(minStage, stage));
    }
    if ((activeMembers < armySize)) {
      (minStage = 0);
    }
    return minStage;
  }
  NormalizeToFileName(input) {
    if ((!(input) || String(input).trim().length === 0)) {
      return "";
    }
    let cleaned = [];
    for (const c of __iter(input)) {
      if (((char.IsLetterOrDigit(c) || (c === "_")) || (c === "-"))) {
        (cleaned.push(c));
      } else {
        if (((((char.IsWhiteSpace(c) || (c === ".")) || (c === ",")) || (c === "\u0027")) || (c === "\u0022"))) {
          (cleaned.push("_"));
        }
      }
    }
    let result = String(({}) || "").trim();
    return ((!(result) || String(result).trim().length === 0) ? "item" : result);
  }
};
ArmyGeneral.PrepareSyncFiles = (...__a) => __singleton("ArmyGeneral").PrepareSyncFiles(...__a);
ArmyGeneral.GetSyncFileForItem = (...__a) => __singleton("ArmyGeneral").GetSyncFileForItem(...__a);
ArmyGeneral.PrepareClassSync = (...__a) => __singleton("ArmyGeneral").PrepareClassSync(...__a);
ArmyGeneral.PrepareStageSync = (...__a) => __singleton("ArmyGeneral").PrepareStageSync(...__a);
ArmyGeneral.IsFullArmyActive = (...__a) => __singleton("ArmyGeneral").IsFullArmyActive(...__a);
ArmyGeneral.PublishAndGetArmyStage = (...__a) => __singleton("ArmyGeneral").PublishAndGetArmyStage(...__a);
ArmyGeneral.NormalizeToFileName = (...__a) => __singleton("ArmyGeneral").NormalizeToFileName(...__a);

