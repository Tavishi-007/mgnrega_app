# MGNREGA District Dashboard (Simple Flask App)

This is a minimal example web app that demonstrates:
- a Flask backend serving district MGNREGA data (from a **sample_data.json** file)
- a simple frontend (no external libs) designed to be readable for low-literacy users

## How to run (locally or on a VPS)
1. Create a Python virtual environment:
   python3 -m venv venv
   source venv/bin/activate
2. Install requirements:
   pip install -r requirements.txt
3. Run the app:
   python app.py
4. Open http://0.0.0.0:8000 in your browser.

## Notes
- The `data/sample_data.json` file contains fake/sample MGNREGA district data.
- In production you should call the official data.gov.in API, cache responses in your database,
  and implement rate-limiting/backoff and a database layer as required by the assignment.
