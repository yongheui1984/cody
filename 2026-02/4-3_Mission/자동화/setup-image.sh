#!/bin/sh
set -eu

cache="${SOCIAL_IMAGE_HOME:-$HOME/Library/Caches/seminar-c-image}"
revision=042280ce50645b69d9c322ccf1cb8471384007f1
source="$cache/mlx-examples-$revision/stable_diffusion"

mkdir -p "$cache"
if [ ! -f "$source/txt2image.py" ]; then
    archive=$(mktemp)
    trap 'rm -f "$archive"' EXIT
    curl -fsSL "https://codeload.github.com/ml-explore/mlx-examples/tar.gz/$revision" -o "$archive"
    tar -xzf "$archive" -C "$cache" "mlx-examples-$revision/stable_diffusion"
fi

uv venv --no-project --allow-existing --python 3.12 "$cache/venv"
uv pip install --python "$cache/venv/bin/python" 'mlx==0.31.1' 'huggingface_hub==0.36.2' 'regex==2026.4.4' 'tqdm==4.67.3' 'numpy==2.4.2' 'pillow==12.1.1'
"$cache/venv/bin/python" - "$source/stable_diffusion/model_io.py" <<'PY'
from pathlib import Path
import sys

path = Path(sys.argv[1])
source = path.read_text()
sdxl, sd = source.split('    "stabilityai/stable-diffusion-2-1-base": {', 1)
for name in ("diffusion_pytorch_model", "model"):
    sdxl = sdxl.replace(f'/{name}.safetensors', f'/{name}.fp16.safetensors')
path.write_text(sdxl + '    "stabilityai/stable-diffusion-2-1-base": {' + sd)
PY
