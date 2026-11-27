"use client";

import { Howl, Howler } from "howler";
import { ttsManager } from "@/lib/audio/ttsManager";

type SoundKey =
  | "select"
  | "correct"
  | "wrong"
  | "levelUp"
  | "heartbeat"
  | "breathing";

const SOUND_PATHS: Record<SoundKey, string> = {
  select: "/audio/ui_select_soft.wav",
  correct: "/audio/quiz_correct.wav",
  wrong: "/audio/quiz_wrong.wav",
  levelUp: "/audio/level_up_chime.wav",
  heartbeat: "/audio/heartbeat_lub_dub.wav",
  breathing: "/audio/lung_breathing.wav",
};

class SoundManager {
  private sounds: Partial<Record<SoundKey, Howl>> = {};
  private muted = false;
  private heartbeatPlaying = false;
  private breathingPlaying = false;

  private getSound(key: SoundKey, loop = false): Howl | null {
    if (typeof window === "undefined") {
      return null;
    }

    if (!this.sounds[key]) {
      const volume =
        key === "heartbeat" ? 1.0 : key === "breathing" ? 0.4 : 0.55;
      this.sounds[key] = new Howl({
        src: [SOUND_PATHS[key]],
        loop,
        volume,
        onloaderror: () => {
          // Graceful no-op if audio cannot be loaded
        },
      });
    }

    return this.sounds[key] ?? null;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (typeof window !== "undefined") {
      Howler.mute(muted);
      if (muted) {
        ttsManager.stop();
      } else {
        if (this.heartbeatPlaying) {
          const hb = this.getSound("heartbeat", true);
          if (hb && !hb.playing()) hb.play();
        }
        if (this.breathingPlaying) {
          const br = this.getSound("breathing", true);
          if (br && !br.playing()) br.play();
        }
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playSelect(): void {
    if (this.muted) return;
    this.getSound("select")?.play();
  }

  public playCorrect(): void {
    if (this.muted) return;
    this.getSound("correct")?.play();
  }

  public playWrong(): void {
    if (this.muted) return;
    this.getSound("wrong")?.play();
  }

  public playLevelUp(): void {
    if (this.muted) return;
    this.getSound("levelUp")?.play();
  }

  public toggleHeartbeat(): boolean {
    const sound = this.getSound("heartbeat", true);
    if (!sound) return false;

    if (this.heartbeatPlaying) {
      sound.stop();
      this.heartbeatPlaying = false;
    } else {
      if (this.breathingPlaying) {
        this.getSound("breathing", true)?.stop();
        this.breathingPlaying = false;
      }
      if (!this.muted) {
        sound.play();
      }
      this.heartbeatPlaying = true;
    }

    return this.heartbeatPlaying;
  }

  public toggleBreathing(): boolean {
    const sound = this.getSound("breathing", true);
    if (!sound) return false;

    if (this.breathingPlaying) {
      sound.stop();
      this.breathingPlaying = false;
    } else {
      if (this.heartbeatPlaying) {
        this.getSound("heartbeat", true)?.stop();
        this.heartbeatPlaying = false;
      }
      if (!this.muted) {
        sound.play();
      }
      this.breathingPlaying = true;
    }

    return this.breathingPlaying;
  }

  public stopAllAmbience(): void {
    this.sounds.heartbeat?.stop();
    this.sounds.breathing?.stop();
    this.heartbeatPlaying = false;
    this.breathingPlaying = false;
  }
}

export const soundManager = new SoundManager();
