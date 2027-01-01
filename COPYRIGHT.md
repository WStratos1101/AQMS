<!--
  copyright: © 2026 Wstratos & Nguyen Gia Bao. All rights reserved.
  rights_holder: Wstratos & Nguyen Gia Bao
  scope: AQMS (MIT/GPL-3.0 open-source iOS host) x SKADI Assistant (proprietary All Rights Reserved partner module)
-->

# Attribution, Credits & Third-Party Licenses: AQMS x SKADI Assistant

AQMS is the native iOS sideload companion port of MacSkua, built on open-source upstream projects for personal and educational use.

## iOS Port Attribution (Credits Only)

- Wstratos & Nguyen Gia Bao: AQMS (`aarch64-apple-ios` + Metal) architecture, in-process FFI bridge, SwiftUI and `CAMetalLayer` host, non-JIT JavaScriptCore and `.gbot` engines, Roslyn AST transpiler, OLED AFK mode, and sequential IPA build pipeline.
- No separate copyright is claimed over upstream Skua, ArrowDev123, VibeSkua, Bonxie, MoVibeSkua (MVS), Ruffle, or `skua-mugetsu` codebases.

## Upstream Projects & Licenses

| Component | Upstream Project | License |
| --- | --- | --- |
| Core optimization foundation (Metal, Abyssal Zero-Render, `.gbot` runner, memory discipline) | [WStratos1101/MacSkua](https://github.com/WStratos1101/MacSkua) | MIT License |
| Core Skua framework & AS3 bridge (`skua.swf`) | [auqw/skua](https://github.com/auqw/skua) | MIT License |
| Cross-platform Avalonia foundation | [ArrowDev123/Skua](https://github.com/ArrowDev123/Skua) | MIT License |
| Multi-client host & Scheduler reference | [NinjaXz/VibeSkua](https://github.com/NinjaXz/VibeSkua) | MIT License |
| Ruffle/Linux bridge & shared utilities reference | [retr0gr4d3/Bonxie](https://github.com/retr0gr4d3/Bonxie) | MIT License |
| Mobile UX references (Touch Swipe-Scroll, Aura HUD, 5-Slot Loadouts, Mobile Quests, AFK Reconnect Guard) | [Arglax/MVS (MoVibeSkua)](https://github.com/Arglax/MVS) | MIT License |
| Flash Player runtime (Ruffle core & wgpu/Metal) | [Ruffle](https://github.com/ruffle-rs/ruffle) | MIT / Apache-2.0 |
| Skua ExternalInterface patches for Ruffle (`rust-core/`) | [retr0gr4d3/skua-mugetsu](https://github.com/retr0gr4d3/skua-mugetsu) | GPL-3.0 |

## Proprietary Module: SKADI Assistant (`skadi-ios/`)

- SKADI Assistant (`skadi-ios/`) is original proprietary software owned exclusively by Wstratos & Nguyen Gia Bao (`© 2026 Wstratos & Nguyen Gia Bao. All rights reserved.`). See [LICENSE-SKADI](LICENSE-SKADI) and [skadi-ios/COPYRIGHT-SKADI.md](skadi-ios/COPYRIGHT-SKADI.md).

## Third-Party Game Intellectual Property

AdventureQuest Worlds (AQW) and all associated game assets, servers, and trademarks belong to Artix Entertainment, LLC. AQMS does not bundle or modify game server files.
