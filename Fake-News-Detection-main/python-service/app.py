from __future__ import annotations

from pathlib import Path

from flask import Flask, jsonify, request

from model.model_utils import load_model_bundle, predict_news


BASE_DIR = Path(__file__).resolve().parent
MODEL_ARTIFACT = BASE_DIR / "artifacts" / "fake_news_model.pkl"

app = Flask(__name__)
_model_bundle = None


ALLOWED_ORIGINS = {
    "http://127.0.0.1:5173",
    "http://localhost:5173",
}


@app.after_request
def add_cors_headers(response):
    origin = request.headers.get("Origin")
    if origin in ALLOWED_ORIGINS:
        response.headers["Access-Control-Allow-Origin"] = origin
    else:
        response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    return response


@app.route("/predict", methods=["OPTIONS"])
def predict_preflight():
    response = app.response_class(status=204)
    origin = request.headers.get("Origin")
    if origin in ALLOWED_ORIGINS:
        response.headers["Access-Control-Allow-Origin"] = origin
    else:
        response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    return response


def extract_input_text() -> str:
    payload = request.get_json(silent=True)
    if isinstance(payload, dict):
        for field_name in ("text", "content", "article", "url"):
            value = payload.get(field_name)
            if value and str(value).strip():
                return str(value).strip()
        return ""

    for field_name in ("text", "content", "article", "url"):
        value = request.form.get(field_name)
        if value and str(value).strip():
            return str(value).strip()

    raw_body = request.get_data(cache=False, as_text=True)
    if raw_body and raw_body.strip():
        return raw_body.strip()

    return ""


def get_model_bundle():
    global _model_bundle
    if _model_bundle is None:
        if not MODEL_ARTIFACT.exists():
            raise FileNotFoundError(
                f"Model artifact missing at '{MODEL_ARTIFACT.absolute()}'. "
                "Ensure the 'fake_news_model.pkl' file is present in the artifacts directory."
            )
        try:
            _model_bundle = load_model_bundle(str(MODEL_ARTIFACT))
        except Exception as e:
            raise RuntimeError(f"Failed to load model bundle: {str(e)}")
    return _model_bundle


@app.get("/health")
def health():
    model_ready = MODEL_ARTIFACT.exists()
    return jsonify(
        {
            "status": "ok",
            "modelReady": model_ready,
            "artifactPath": str(MODEL_ARTIFACT),
        }
    )


@app.post("/predict")
def predict():
    text = extract_input_text()

    if not text or not str(text).strip():
        return jsonify({"error": "A non-empty news text or URL is required."}), 400

    try:
        result = predict_news(str(text), get_model_bundle())
        return jsonify(result)
    except FileNotFoundError as exc:
        return jsonify({"error": str(exc)}), 503
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400
    except Exception as exc:
        return jsonify({"error": f"Prediction failed: {exc}"}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
