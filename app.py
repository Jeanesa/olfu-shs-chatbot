from flask import Flask, request, jsonify, render_template
import chatbot
import os
import markdown
from dotenv import load_dotenv

load_dotenv()  # Load environment variables from .env file

app = Flask(__name__)
app.static_folder = 'static'

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "")

    bot_response = chatbot.get_response(user_message)  # Calls get_response() from chatbot.py
    html_response = markdown.markdown(bot_response)
    return jsonify({"response": html_response})

if __name__ == '__main__':
    app.run(debug=True, port=8000)