import os
import subprocess
import ctypes
from dotenv import load_dotenv  # Loads .env file
from flask import Flask, render_template, request, jsonify
from flask_basicauth import BasicAuth

load_dotenv()

app = Flask(__name__, template_folder="templates")
app.config['BASIC_AUTH_USERNAME'] = os.getenv('SHUTDOWN_USER')
app.config['BASIC_AUTH_PASSWORD'] = os.getenv('SHUTDOWN_PASSWORD')
app.config['BASIC_AUTH_FORCE'] = True
basic_auth = BasicAuth(app)

@app.route('/')
def index():
    return render_template('index.html')


def shutdown_computer(sec=0):
    subprocess.run(["shutdown", "/s", "/t", str(sec)])

def restart_computer(sec=0):
    subprocess.run(["shutdown", "/r", "/t", str(sec)])

def sleep_computer():
    ctypes.windll.powrprof.SetSuspendState(0, 1, 0)
    
def cancel_shutdown():
    subprocess.run(["shutdown", "/a"])
    
@app.route('/shutdown', methods=['POST'])
def shutdown():
    data = request.get_json() or {}
    seconds = data.get('seconds', 0)
    shutdown_computer(seconds)
    msg = f'Shutdown initiated in {seconds} seconds.' if seconds > 0 else 'Shutting down now...'
    return jsonify({'message': msg})

@app.route('/restart', methods=['POST'])
def restart():
    data = request.get_json() or {}
    seconds = data.get('seconds', 0)
    restart_computer(seconds)
    msg = f'Restart initiated in {seconds} seconds.' if seconds > 0 else 'Restarting now...'
    return jsonify({'message': msg})

@app.route('/sleep', methods=['POST'])
def sleep():
    sleep_computer()
    return jsonify({'message': 'Computer will enter sleep mode.'})

@app.route('/cancel', methods=['POST'])
def cancel():
    cancel_shutdown()
    return jsonify({'message': 'Shutdown cancelled.'})

if __name__ == '__main__':
    app.run(host='192.168.0.10', port=5000, debug=False)