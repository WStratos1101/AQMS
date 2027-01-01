/*
 * AQMS (MacSkua iOS) C ABI Header for In-Process Ruffle/Metal Player
 * Based on auqw/skua, VibeSkua, Ruffle (MIT/Apache-2.0) and skua-mugetsu (GPL-3.0).
 * iOS port contributions: Wstratos & Nguyen Gia Bao.
 */

#ifndef AQMS_PLAYER_H
#define AQMS_PLAYER_H

#include <stdbool.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef struct AqmsPlayer AqmsPlayer;

typedef void (*AqmsEventCallback)(
    void *user_data,
    const char *event_name,
    const char *args_json
);

AqmsPlayer *aqms_player_create(
    void *metal_layer,
    uint32_t width,
    uint32_t height,
    double scale_factor,
    const char *swf_path,
    const char *save_dir,
    const char *cache_dir,
    AqmsEventCallback callback,
    void *user_data
);

void aqms_player_destroy(AqmsPlayer *player);

void aqms_player_tick(AqmsPlayer *player);

void aqms_player_resize(
    AqmsPlayer *player,
    uint32_t width,
    uint32_t height,
    double scale_factor
);

void aqms_player_pointer_event(
    AqmsPlayer *player,
    int32_t kind,
    double x,
    double y
);

void aqms_player_wheel_event(
    AqmsPlayer *player,
    double delta_lines
);

uint64_t aqms_player_tick_count(AqmsPlayer *player);

void aqms_player_text_input(AqmsPlayer *player, const char *utf8);

void aqms_player_key_event(AqmsPlayer *player, bool is_down, uint32_t ascii_code);

int32_t aqms_player_is_text_input_focused(AqmsPlayer *player);

void aqms_player_clear_text_focus(AqmsPlayer *player);

char *aqms_player_call_external(
    AqmsPlayer *player,
    const char *name,
    const char *args_json
);

void aqms_player_set_headless(AqmsPlayer *player, bool enabled);

void aqms_player_set_fps(AqmsPlayer *player, double fps);

void aqms_player_set_interpolation(AqmsPlayer *player, bool enabled);

double aqms_player_measured_fps(AqmsPlayer *player);

void aqms_player_set_quality(AqmsPlayer *player, int32_t quality);

void aqms_player_trim_memory(AqmsPlayer *player, bool thorough);

char *aqms_player_memory_report(AqmsPlayer *player);

void aqms_string_free(char *ptr);

#ifdef __cplusplus
}
#endif

#endif
