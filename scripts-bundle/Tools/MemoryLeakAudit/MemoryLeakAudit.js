// Transpiled by AQMS Roslyn AST Transpiler from Tools/MemoryLeakAudit/MemoryLeakAudit.cs

var MemoryLeakAudit = globalThis.MemoryLeakAudit = class MemoryLeakAudit {
  constructor() {
    this.Bot = Bot;
    this.Core = Core;
  }
  Main() {
    let scriptsFolder = Directory.GetCurrentDirectory();
    if (!String(scriptsFolder || "").toLowerCase().endsWith(String("Scripts" || "").toLowerCase())) {
      (scriptsFolder = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile), "Documents", "Skua", "Scripts"));
    }
    Console.WriteLine(`Analyzing scripts in: ${scriptsFolder}`);
    let logsFolder = Path.Combine(scriptsFolder, "Tools", "MemoryLeakAudit", "Logs");
    Directory.CreateDirectory(logsFolder);
    let logFile = Path.Combine(logsFolder, `MemoryLeakAudit_${DateTime.Now}.txt`);
    let excludedFolders = ["WIP", "SkuaScriptsGenerator", "obj", "bin", "Templates", "Tools", "Logs"];
    let patterns = __singleton("LeakPatterns");
    let stats = __singleton("MemoryLeakStats");
    let riskFiles = ({});
    let userFolder = Environment.GetFolderPath(Environment.SpecialFolder.UserProfile);
    let writer = __singleton("StreamWriter");
    writer.WriteLine(`Memory Leak Audit Report - ${DateTime.Now}`);
    writer.WriteLine(`Analyzing: ${scriptsFolder}`);
    writer.WriteLine(("=" + ({})));
    writer.WriteLine();
    let files = Array.from((Directory.GetFiles(scriptsFolder, "*.cs", SearchOption.AllDirectories) || []).filter((f => !(excludedFolders || []).some((ex => (String(f || "").split(Path.DirectorySeparatorChar) || []).some((part => part.Equals(ex, StringComparison.OrdinalIgnoreCase))))))) || []);
    Console.WriteLine(`Found ${files.length} C# files to analyze...`);
    for (const file of __iter(files)) {
      let fileRisk = this.AnalyzeFile(file, writer, userFolder, stats, patterns);
      if ((fileRisk > 0)) {
        (riskFiles[file] = fileRisk);
      }
    }
    this.WriteSummary(writer, stats, riskFiles, logFile);
    Console.WriteLine(("\n" + ({})));
    Console.WriteLine("MEMORY LEAK AUDIT SUMMARY");
    Console.WriteLine(("=" + ({})));
    Console.WriteLine(`Total files analyzed: ${files.length}`);
    Console.WriteLine(`Event subscriptions found: ${stats.EventCount}`);
    Console.WriteLine(`Potentially leaked events: ${stats.LeakedEventCount} ⚠️`);
    Console.WriteLine(`Task.Run calls without cancellation: ${stats.TaskRunCount} ⚠️`);
    Console.WriteLine(`Timer creations: ${stats.TimerCount} ⚠️`);
    Console.WriteLine(`Handler registrations: ${stats.HandlerCount}`);
    Console.WriteLine(`Static collections: ${stats.StaticCollectionCount}`);
    Console.WriteLine(`Files with high risk: ${(riskFiles || []).filter((kv => (kv.Value >= 5))).length}`);
    Console.WriteLine(`Files with medium risk: ${(riskFiles || []).filter((kv => ((kv.Value >= 3) && (kv.Value < 5)))).length}`);
    Console.WriteLine(("=" + ({})));
    Console.WriteLine(`Full report saved to: ${logFile}`);
    if (((stats.LeakedEventCount > 0) || (stats.TaskRunCount > 5))) {
      Console.WriteLine("\n\u26A0\uFE0F  WARNING: Potential memory leaks detected!");
      Console.WriteLine("Review the full report for details.");
    }
  }
  AnalyzeFile(file, writer, userFolder, stats, patterns) {
    let fileRiskScore = 0;
    let content = File.ReadAllText(file);
    let lines = File.ReadAllLines(file);
    let displayFile = String(String(file || "").replaceAll(userFolder, "%USERPROFILE%") || "").replaceAll("\\", "/");
    let unsubscribedEvents = ((lines || []).filter((l => (!String(l.TrimStart() || "").toLowerCase().startsWith(String("//" || "").toLowerCase()) && patterns.EventRemove.IsMatch(l)))) || []).map((l => String(String(l || "").trim() || "").replaceAll("-=", "\u002B="))).ToHashSet();
    let hasFileIssues = false;
    for (let i = 0; (i < lines.length); i++) {
      let line = String(lines[i] || "").trim();
      if ((String(line || "").toLowerCase().startsWith(String("//" || "").toLowerCase()) || (!(line) || String(line).trim().length === 0))) {
        continue;
      }
      if ((patterns.EventAssign.IsMatch(line) && !(unsubscribedEvents || []).includes(line))) {
        stats.EventCount++;
        if (!hasFileIssues) {
          writer.WriteLine(`\n🔍 FILE: ${displayFile}`);
          (hasFileIssues = true);
        }
        writer.WriteLine(`  ⚠️  [LEAKED EVENT] Line ${(i + 1)}: ${line}`);
        stats.LeakedEventCount++;
        (fileRiskScore += 3);
      } else {
        if (patterns.EventAssign.IsMatch(line)) {
          stats.EventCount++;
        }
      }
      if (patterns.TaskRun.IsMatch(line)) {
        stats.TaskRunCount++;
        let hasCancellation = (content || []).includes("CancellationToken");
        if (!hasCancellation) {
          if (!hasFileIssues) {
            writer.WriteLine(`\n🔍 FILE: ${displayFile}`);
            (hasFileIssues = true);
          }
          writer.WriteLine(`  ⚠️  [TASK WITHOUT CANCELLATION] Line ${(i + 1)}: ${line}`);
          (fileRiskScore += 2);
        }
      }
      if (patterns.Timer.IsMatch(line)) {
        stats.TimerCount++;
        if (!hasFileIssues) {
          writer.WriteLine(`\n🔍 FILE: ${displayFile}`);
          (hasFileIssues = true);
        }
        writer.WriteLine(`  ⚠️  [TIMER CREATION] Line ${(i + 1)}: ${line}`);
        (fileRiskScore += 2);
      }
      if (patterns.Handler.IsMatch(line)) {
        stats.HandlerCount++;
        if (!hasFileIssues) {
          writer.WriteLine(`\n🔍 FILE: ${displayFile}`);
          (hasFileIssues = true);
        }
        writer.WriteLine(`  ℹ️  [HANDLER REGISTRATION] Line ${(i + 1)}: ${line}`);
      }
      if (patterns.StaticCollection.IsMatch(line)) {
        stats.StaticCollectionCount++;
        if (!hasFileIssues) {
          writer.WriteLine(`\n🔍 FILE: ${displayFile}`);
          (hasFileIssues = true);
        }
        writer.WriteLine(`  ℹ️  [STATIC COLLECTION] Line ${(i + 1)}: ${line}`);
        (fileRiskScore += 1);
      }
    }
    return fileRiskScore;
  }
  WriteSummary(writer, stats, riskFiles, logFile) {
    writer.WriteLine((("\n" + "=") + ({})));
    writer.WriteLine("MEMORY LEAK AUDIT SUMMARY");
    writer.WriteLine(("=" + ({})));
    writer.WriteLine(`Event subscriptions found: ${stats.EventCount}`);
    writer.WriteLine(`Potentially leaked events: ${stats.LeakedEventCount}`);
    writer.WriteLine(`Task.Run calls: ${stats.TaskRunCount}`);
    writer.WriteLine(`Timer creations: ${stats.TimerCount}`);
    writer.WriteLine(`Handler registrations: ${stats.HandlerCount}`);
    writer.WriteLine(`Static collections: ${stats.StaticCollectionCount}`);
    writer.WriteLine();
    if (((riskFiles || []).length > 0)) {
      let highRisk = Array.from((riskFiles || []).filter((kv => (kv.Value >= 5))).OrderByDescending((kv => kv.Value)) || []);
      let mediumRisk = Array.from((riskFiles || []).filter((kv => ((kv.Value >= 3) && (kv.Value < 5)))).OrderByDescending((kv => kv.Value)) || []);
      writer.WriteLine("HIGH RISK FILES (Score \u003E= 5):");
      for (const file of __iter(highRisk)) {
        writer.WriteLine(`  ${file.Key} (Risk Score: ${file.Value})`);
      }
      writer.WriteLine("\nMEDIUM RISK FILES (Score 3-4):");
      for (const file of __iter(mediumRisk)) {
        writer.WriteLine(`  ${file.Key} (Risk Score: ${file.Value})`);
      }
    }
    writer.WriteLine("\nRECOMMENDATIONS:");
    writer.WriteLine("1. Review all leaked event subscriptions and add proper unsubscription");
    writer.WriteLine("2. Add CancellationToken support to Task.Run operations");
    writer.WriteLine("3. Ensure Timer objects are properly disposed");
    writer.WriteLine("4. Consider implementing IDisposable for Core classes");
    writer.WriteLine(`\nReport generated: ${DateTime.Now}`);
  }
};
MemoryLeakAudit.Main = (...__a) => __singleton("MemoryLeakAudit").Main(...__a);
MemoryLeakAudit.AnalyzeFile = (...__a) => __singleton("MemoryLeakAudit").AnalyzeFile(...__a);
MemoryLeakAudit.WriteSummary = (...__a) => __singleton("MemoryLeakAudit").WriteSummary(...__a);

var LeakPatterns = globalThis.LeakPatterns = class LeakPatterns {
  constructor() {
  }
  get EventAssign() { return __singleton("Regex"); }
  set EventAssign(_v) {}
  get EventRemove() { return __singleton("Regex"); }
  set EventRemove(_v) {}
  get TaskRun() { return __singleton("Regex"); }
  set TaskRun(_v) {}
  get Timer() { return __singleton("Regex"); }
  set Timer(_v) {}
  get StaticCollection() { return __singleton("Regex"); }
  set StaticCollection(_v) {}
  get Handler() { return __singleton("Regex"); }
  set Handler(_v) {}
};

var MemoryLeakStats = globalThis.MemoryLeakStats = class MemoryLeakStats {
  constructor() {
  }
  get EventCount() { return this.__p_EventCount ?? 0; }
  set EventCount(v) { this.__p_EventCount = v; }
  get LeakedEventCount() { return this.__p_LeakedEventCount ?? 0; }
  set LeakedEventCount(v) { this.__p_LeakedEventCount = v; }
  get TaskRunCount() { return this.__p_TaskRunCount ?? 0; }
  set TaskRunCount(v) { this.__p_TaskRunCount = v; }
  get TimerCount() { return this.__p_TimerCount ?? 0; }
  set TimerCount(v) { this.__p_TimerCount = v; }
  get HandlerCount() { return this.__p_HandlerCount ?? 0; }
  set HandlerCount(v) { this.__p_HandlerCount = v; }
  get StaticCollectionCount() { return this.__p_StaticCollectionCount ?? 0; }
  set StaticCollectionCount(v) { this.__p_StaticCollectionCount = v; }
};

