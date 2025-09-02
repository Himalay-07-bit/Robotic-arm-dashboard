🤖 Robotic Arm Dashboard

A React-based dashboard to control a robotic arm via the Web Serial API (Arduino).
It allows manual servo control, recording servo movements, and replaying them with customizable playback speed.

🚀 Features

🔌 Connect to Arduino using Web Serial API

🎚 Control 6 servos (Base, Shoulder, Elbow, Wrist, Gripper, Rotation) with sliders

⏺ Record servo positions frame by frame

🔁 Playback recorded movements in a loop

⚡ Adjustable playback speed

🌙 Sleek dark theme dashboard with responsive design

🛠️ Tech Stack

React 18 (hooks + functional components)

Vite (fast build & dev server)

Web Serial API (for serial communication with Arduino)

CSS3 (custom dark theme styling)

📂 Project Structure
src/
│── App.jsx               # Main app (servo logic, recording, playback)
│── App.css               # Styling (dark theme, UI design)
│── main.jsx              # React entry point
│── components/
│   ├── Header.jsx        # Header with connect button
│   ├── ModeSelector.jsx  # (Optional) mode selection UI
│   ├── ServoGrid.jsx     # Servo sliders grid
│   ├── RecordControls.jsx# Recording & playback controls

⚙️ Installation & Setup

Clone this repository

git clone https://github.com/your-username/robotic-arm-dashboard.git
cd robotic-arm-dashboard


Install dependencies

npm install


Start development server

npm run dev


Open in browser
Navigate to 👉 http://localhost:5173

🔧 Arduino Setup

Connect your Arduino via USB.

Upload a sketch to your Arduino that:

Listens for serial commands in format:

index:angle


Example: 0:90 → moves Servo 0 (Base) to 90°.

Controls servos accordingly.

Make sure your Arduino is set to 9600 baud rate.

🎮 How to Use

Click 🔌 Connect and select your Arduino port.

Move the sliders to control servos in real-time.

Click ⏺ Start Recording → move servos → ⏹ Stop Recording.

Click 🔁 Play / Repeat to loop the recorded motion.

Use ⏹ Stop Playback to stop.

⚠️ Browser Compatibility

Works only in Chromium-based browsers (Chrome, Edge, Brave)

Requires Web Serial API support (not supported in Firefox or Safari)

🙌 Acknowledgements

React

Vite

Web Serial API

Arduino + Servo library