from flask import Flask, render_template, request, jsonify
import google.generativeai as genai

app = Flask(__name__)

# Paste your API key here
genai.configure(api_key="AQ.Ab8RN6JXxLk1MmWxnO3Kh8Ct00L1nF_CFBhvO65y9ScVicctDw")

model = genai.GenerativeModel("gemini-2.5-flash")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():

    data = request.json
    user_text = data["text"]

    prompt = f"""
You are an emergency response AI.

User says:

{user_text}

Return response in this format:

EMERGENCY TYPE:
...

SEVERITY:
Low/Medium/High

IMMEDIATE ACTIONS:
1.
2.
3.

DO NOT:
1.
2.

Keep response short and life-saving.
"""

    response = model.generate_content(prompt)

    return jsonify({
        "response": response.text
    })

if __name__ == "__main__":
    app.run(debug=True)