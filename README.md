# ASL Alpha

A full‑stack web application for learning and practicing American Sign Language (ASL). The app includes a Learning Mode with visual hand‑sign examples and real‑time hand‑tracking using MediaPipe, and a Game Mode where users must sign randomly generated letters to earn points — no hints, no images, just skill.

## Features

### Learning Mode

- UI buttons for all ASL alphabet letters
- Displays an example image of each hand sign
- Real-time hand tracking using MediaPipe Hands
- Webcam integration via `react-webcam`

### Game Mode

- No visual hints or button keyboard
- Random letter generator
- User must sign the letter correctly to score
- Score tallies as user progresses

## Tech Stack

### Frontend

- React 19
- Vite
- TypeScript
- TailwindCSS
- MediaPipe Hands
- TensorFlow.js
- Axios
- React Router

### Backend

- Python 3.11
- FastAPI
- TensorFlow / Keras
- OpenCV
- Uvicorn
- JAX / JAXlib
- Pydantic
- Render deployment via render.yaml

## Folder Structure

```
/asl-frontend      # React + Vite UI, MediaPipe Hands integration, game + learning modes
/asl-backend       # FastAPI backend, TensorFlow/Keras model inference, Render deployment
/training-scripts  # Model training utilities, dataset prep
/venv              # Local Python virtual environment (not included in repo)
```

This helps readers instantly understand the architecture.

## Enviroment Variables

The frontend expects one environment variable to communicate with the backend API:

`VITE_API_URL=backend-link-goes-here`

#### Where to put this

Local development: create a .env file inside asl-frontend/

Production (Netlify/Vercel/etc.): add it in your project’s environment variable settings

#### How it’s used

The React app reads this value at build time and sends all prediction requests to your deployed FastAPI backend.
The frontend sends requests to:

`${VITE_API_URL}/predict`

## Installation

### Frontend Setup

```
cd asl-frontend
npm install
npm run dev
```

### Backend Setup

```
cd asl-backend
python3 -m venv venv
source venv/bin/activate # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## API Overview

The frontend communicates with the FastAPI backend through a single prediction endpoint.

### POST /predict

This endpoint receives hand landmark data from the frontend and returns the predicted ASL letter.

#### Request Body

Sent every 5 seconds by ASLWebcamPredictor.tsx in the form of json:

```
{
  "landmarks": [
    [x, y, z],
    [x, y, z],
    ...
  ],
  "handedness": "Right"
}
```

- landmarks: 21 hand landmarks, each with (x, y, z)
- handedness: "Left" or "Right" (from MediaPipe)

`Response`
The backend returns a JSON object containing the predicted letter:

```
{
  "prediction": "A"
}
```

If no hand is detected or prediction fails, the frontend handles it gracefully.

#### Prediction Flow

1. MediaPipe Hands runs in the browser
2. Every 5 seconds, the frontend:

- Extracts 21 × (x, y, z) landmarks
- Sends them to the backend via POST /predict

3. The backend:

- Loads asl_landmarks_model.keras
- Runs inference
- Returns the predicted letter

4. The frontend:

- Displays feedback
- Updates game or learning mode state

## Model & Training

### Data Collection

You can record your own ASL samples using:

`collect_data.py` (Inside training-scripts/)

- Captures webcam frames using OpenCV
- Runs MediaPipe Hands in real time
- Extracts 21 hand landmarks (x, y, z) → flattened into a 63‑value vector
- Saves all samples for a chosen letter into:

`asl-backend/training-scripts/dataset/<LETTER>.npy`

- This script is ideal for expanding or customizing the dataset.

### Landmark Extraction from Image Dataset

Your ASL Alphabet dataset lives inside:

```
asl-backend/asl_alphabet_train/
asl-backend/asl_alphabet_test/
```

The extraction script processes these folders and outputs the landmark arrays into the training-scripts folder, not the backend root.

`extract_landmarks.py` (Inside training-scripts/)
This script:

- Iterates through the train/test dataset folders
- Uses MediaPipe Hands in state image mode
- Extracts 63-dimensional landmark vectors
- Saves the processed arrays into:

`asl-backend/training-scripts/landmarks_train.npy
asl-backend/training-scripts/landmarks_test.npy
asl-backend/training-scripts/landmark_labels.npy`

These files are used by the training notebook.

### Data Augmentation (Mirroring)

Inside landmark_training.ipynb, the dataset is doubled using horizontal mirroring (python):

`X_mirrored[:, 0::3] \*= -1`

This flips all x‑coordinates, simulating left/right hand variations and improving generalization.

### Model Architecture

The model is a lightweight fully‑connected neural network built with TensorFlow/Keras:

- Input: 63‑dimensional landmark vector
- Dense(128, relu)
- Dropout(0.3)
- Dense(64, relu)
- Dropout(0.3)
- Dense(26, softmax)

Compiled with:

`optimizer="adam"`

`loss="categorical_crossentropy"`

`metrics=["accuracy"]`

### Training Procedure

The notebook prints the final test accuracy.

- 80/20 stratified train/test split
- One‑hot encoded labels
- EarlyStopping (patience=3)
- Up to 20 epochs, batch size 32

### Saving the Model

After training, the model is saved as:

`asl_landmarks_model.keras`

This file is placed in the backend:
`/asl-backend/model/`
and loaded by FastAPI for real‑time inference.

### Model in the Backend

Your FastAPI backend:

- Loads the .keras model at startup
- Receives 63‑value landmark arrays from the frontend
- Runs prediction and returns the predicted letter
  This keeps inference fast and efficient.

## Future Improvements

Examples:

- Add numbers 0–9
- Add sentence‑level recognition
- Add difficulty levels
- Add user accounts + progress tracking

## License

ISC — © Cassidy Priestley
