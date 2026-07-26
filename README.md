# ShutdownForMe

A local Flask web application to remotely shutdown, restart, sleep, or set timers for your Windows PC from any device on your local network.

## Features

- **Remote Power Controls:** Shutdown, Restart, or Sleep your Windows PC over local Wi-Fi.
- **Timer Support:** Schedule shutdowns and restarts with a live visual countdown progress bar.
- **Basic Authentication:** Password-protected so unauthorized devices on your network cannot control your pc.
- **Environment Configured:** Sensitive credentials managed via `.env`.

## Setup Instructions

### 1. Clone the repository

git clone https://github.com/your-username/shutdown-for-me.git
cd shutdown-for-me

### 2. Install dependencies

pip install -r requirements.txt

### 3. Create env file

Create a env file with the following details:
SHUTDOWN_USER=your_username_here
SHUTDOWN_PASSWORD=your_password_here

### 4. Run the app

py shutdownforme.py

### 5. Access from your phone

ensure your phone is connected to the same wifi as your pc
find your pc ip address
on your mobile browser, go to http://<ip_address>:5000
