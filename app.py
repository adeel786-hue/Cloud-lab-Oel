
from datetime import datetime
from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("index.html")

# API to get server time
@app.route("/api/time")
def server_time():
    current_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return jsonify(time=current_time)

# Run Flask server
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False)
