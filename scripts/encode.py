"""Render sixteen sections with 180ms of the neighbouring bars on each side.
The playback overlap stays inside the padding, away from MP3 boundary transients.
"""
from pathlib import Path
import subprocess

import numpy as np
import soundfile as sf


def encode(master):
    x, rate = sf.read(master, dtype="float32")
    assert rate == 32000 and x.shape == (480 * rate, 2)
    folder = Path("public/audio")
    folder.mkdir(exist_ok=True)
    pad = round(.18 * rate)
    x = np.concatenate((x[-pad:], x, x[:pad]))
    for i in range(16):
        y = x[i*30*rate:(i+1)*30*rate + 2*pad]
        subprocess.run([
            "ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(rate),
            "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "160k",
            folder / f"{i}.mp3",
        ], input=y.tobytes(), check=True)


if __name__ == "__main__":
    encode(".local/chrome.wav")
