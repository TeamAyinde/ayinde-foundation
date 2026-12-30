from flask import Flask, request, jsonify
from flask_cors import CORS
import psycopg2
from psycopg2.errors import UniqueViolation
from werkzeug.security import generate_password_hash

app = Flask(__name__)
CORS(app)

def get_db_connection():
    return psycopg2.connect(
        host="localhost", 
        database="ayindefoundation_db", 
        user="postgres", 
        password="Prof.obi1701"
    )


if __name__ == '__main__':
    app.run(debug=True, port=5000)