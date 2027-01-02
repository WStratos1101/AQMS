// Transpiled by AQMS Roslyn AST Transpiler from Tools/Butlerv4/DownloadDLL.cs

var DownloadDLL = globalThis.DownloadDLL = class DownloadDLL {
  constructor() {
    this.FileName = "LeaderButlerSyncv2.dll";
    this.DllUrl = ("https://raw.githubusercontent.com/auqw/Scripts/Skua/Tools/Butlerv4/" + this.FileName);
    this.DownloadTimeout = TimeSpan.FromSeconds(30);
    this.Bot = Bot;
    this.Core = Core;
  }
  ScriptMain(bot) {
    return this.Download();
  }
  Download() {
    Core.Logger(`Checking for ${this.FileName}...`);
    let appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
    if ((!(appData) || String(appData).trim().length === 0)) {
      Core.Logger("Could not resolve AppData folder. Aborting.", true);
      return false;
    }
    let skuaRoot = Path.Combine(appData, "Skua");
    let destDll = Path.Combine(skuaRoot, "plugins", this.FileName);
    let bundledDll = Path.Combine(skuaRoot, "Scripts", "Tools", "Butlerv4", this.FileName);
    if (File.Exists(destDll)) {
      Core.Logger(`${this.FileName} already present in plugins folder. Nothing to do.`);
      return false;
    }
    let pluginsDir = Path.GetDirectoryName(destDll);
    try {
      Core.Logger(`Ensuring plugins folder exists: ${pluginsDir}`);
      Directory.CreateDirectory(pluginsDir);
    } catch (ex) {
      Core.Logger(`Could not create plugins folder: ${ex.Message}`, true);
      return false;
    }
    let tempDll = (destDll + ".tmp");
    try {
      if (File.Exists(bundledDll)) {
        Core.Logger(`Found local copy at ${bundledDll}. Copying instead of downloading...`);
        File.Copy(bundledDll, tempDll, true);
        Core.Logger("Copy complete. Verifying...");
      } else {
        Core.Logger(`No local copy found. Downloading from ${this.DllUrl} ...`);
        let http = ({ Timeout: this.DownloadTimeout });
        let data = http.GetByteArrayAsync(this.DllUrl).GetAwaiter().GetResult();
        Core.Logger(`Download complete (${data.length} bytes). Verifying...`);
        if (!this.LooksLikeValidDll(data)) {
          throw __singleton("IOException");
        }
        File.WriteAllBytes(tempDll, data);
      }
      Core.Logger("Verified OK. Moving into plugins folder...");
      File.Move(tempDll, destDll, true);
      Core.Logger(`${this.FileName} Downloaded successfully. Please restart your clients for Butlerv4 to work.`, true, true);
      return true;
    } catch (ex) {
      Core.Logger(`Failed to download ${this.FileName}: ${ex.Message}`, true);
      return false;
    } finally {
      try {
        if (File.Exists(tempDll)) {
          File.Delete(tempDll);
          Core.Logger("Cleaned up temp file.");
        }
      } catch (ex) {
        let cleanupException = __singleton("DownloadDLLException");
        Core.Logger(cleanupException.Message, true);
      }
    }
  }
  LooksLikeValidDll(data) {
    return (((data != null) && (data[0] === "M")) && (data[1] === "Z"));
  }
};
DownloadDLL.Download = (...__a) => __singleton("DownloadDLL").Download(...__a);
DownloadDLL.LooksLikeValidDll = (...__a) => __singleton("DownloadDLL").LooksLikeValidDll(...__a);

var DownloadDLLException = globalThis.DownloadDLLException = class DownloadDLLException {
  constructor() {
  }
};

if (typeof __AQMS_INCLUDED__ === "undefined" || !__AQMS_INCLUDED__) {
  const __inst = new DownloadDLL();
  if (typeof __inst.ScriptMain === "function") __inst.ScriptMain(Bot);
}
