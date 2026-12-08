import threading

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

model_name = "Qwen/Qwen3-4B-Instruct-2507"

starter_prompt = f"""
Use the therapist’s daily ratings and written response. Return only:

**Encouragement**
Write two warm sentence acknowledging a specific challenge they shared.

**Suggested Actions**
Write three short bullets with practical workload or scheduling changes.
Make session-count changes optional. Avoid burnout diagnoses.

"""

_tokenizer = None
_model = None
_lock = threading.Lock()


def _load_model():
    global _tokenizer, _model
    if _model is None:
        _tokenizer = AutoTokenizer.from_pretrained(model_name)
        _model = AutoModelForCausalLM.from_pretrained(
            model_name,
            dtype=torch.float16,
        ).to("mps")
    return _tokenizer, _model


def make_action_plan(written_response, energy, stress, manageability, motivation) -> str:
    rating_prompt = (
        f"Energy: {energy}, Stress: {stress}, Manageability: {manageability}, Motivation: {motivation}"
        + "0 is low and 10 is high"
    )
    prompt = starter_prompt + written_response + rating_prompt
    with _lock:
        tokenizer, model = _load_model()
        messages = [{"role": "user", "content": prompt}]
        text = tokenizer.apply_chat_template(
            messages,
            tokenize=False,
            add_generation_prompt=True,
        )
        model_inputs = tokenizer([text], return_tensors="pt").to(model.device)
        generated_ids = model.generate(
            **model_inputs,
            max_new_tokens=256,
        )
        output_ids = generated_ids[0][len(model_inputs.input_ids[0]) :].tolist()
        return tokenizer.decode(output_ids, skip_special_tokens=True).strip()
