"""Generate a square image with SDXL Turbo in the installed MLX environment."""

import argparse
import sys
from pathlib import Path

import mlx.core as mx
import numpy as np
from PIL import Image


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("prompt")
    parser.add_argument("--seed", required=True, type=int)
    args = parser.parse_args()

    sys.path.insert(0, str(args.source))
    from stable_diffusion import StableDiffusionXL

    model = StableDiffusionXL("stabilityai/sdxl-turbo", float16=True)
    for latent in model.generate_latents(
        args.prompt, num_steps=4, cfg_weight=0.0, seed=args.seed, n_images=1
    ):
        mx.eval(latent)

    del model.text_encoder_1, model.text_encoder_2, model.unet, model.sampler
    mx.clear_cache()
    decoded = np.asarray(model.decode(latent)[0], dtype=np.float32)
    if not np.isfinite(decoded).all() or decoded.std() < 0.02:
        raise RuntimeError("이미지 디코딩 결과가 비정상입니다.")
    image = Image.fromarray((decoded * 255).astype(np.uint8))
    image.resize((1080, 1080), Image.Resampling.LANCZOS).save(args.output)


if __name__ == "__main__":
    main()
