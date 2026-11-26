"use client";

import { Howl, Howler } from "howler";

type SoundKey = "select" | "correct" | "wrong" | "levelUp" | "heartbeat";

const SOUND_PATHS: Record<SoundKey, string> = {
  select: "/audio/ui_select_soft.mp3",
  correct: "/audio/quiz_correct.mp3",
  wrong: "/audio/quiz_wrong.mp3",
  levelUp: "/audio/level_up_chime.mp3",
  heartbeat: "/audio/heartbeat_lub_dub.mp3",
};

class SoundManager {
  private sounds: Partial<Record<SoundKey, Howl>> = {};
  private muted = false;
  private heartbeatPlaying = false;

  private getSound(key: SoundKey, loop = false): Howl | null {
    if (typeof window === "undefined") {
      return null;
    }

    if (!this.sounds[key]) {
      this.sounds[key] = new Howl({
        src: [SOUND_PATHS[key]],
        loop,
        volume: key === "heartbeat" ? 0.35 : 0.6,
        onloaderror: () => {
          // Audio assets are optional during Sprint 1 before CDN upload
        },
      });
    }

    return this.sounds[key] ?? null;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (typeof window !== "undefined") {
      Howler.mute(muted);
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
      if (!this.muted) {
        sound.play();
      }
      this.heartbeatPlaying = true;
    }

    return this.heartbeatPlaying;
  }
}

export const soundManager = new SoundManager();
