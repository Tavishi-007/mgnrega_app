from flask import Flask, jsonify, render_template, send_from_directory, request
import json, os
app = Flask(__name__, static_folder='static', template_folder='templates')
DATA_FILE = os.path.join(os.path.dirname(__file__), 'data', 'sample_data.json')

def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return {}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/districts')
def districts():
    data = load_data()
    # Return list of districts available
    districts_list = [{"id": d["district_id"], "name": d["district_name"]} for d in data.get("districts",[])]
    return jsonify(districts_list)

@app.route('/api/district/<district_id>')
def district(district_id):
    data = load_data()
    for d in data.get("districts", []):
        if str(d["district_id"]) == str(district_id):
            return jsonify(d)
    return jsonify({"error":"not found"}), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
