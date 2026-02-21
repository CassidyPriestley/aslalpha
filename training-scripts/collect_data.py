import cv2
import numpy as np
import mediapipe as mp
import os

# Setup Mediapipe
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(static_image_mode=False, max_num_hands=1, min_detection_confidence=0.5)
mp_draw = mp.solutions.drawing_utils

SAVE_DIR = "dataset"
os.makedirs(SAVE_DIR, exist_ok=True)

letter = input("Enter the letter you want to record (A-Z): ").upper()
samples = []

cap = cv2.VideoCapture(0)

print("Press 'q' to stop recording...")
while True:
    ret, frame = cap.read()
    if not ret:
        break

    rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    results = hands.process(rgb)

    if results.multi_hand_landmarks:
        for hand_landmarks in results.multi_hand_landmarks:
            mp_draw.draw_landmarks(frame, hand_landmarks, mp_hands.HAND_CONNECTIONS)

            # Flatten landmarks into (63,) array [21 points * (x,y,z)]
            landmarks = []
            for lm in hand_landmarks.landmark:
                landmarks.extend([lm.x, lm.y, lm.z])
            samples.append(landmarks)

    cv2.imshow("Collecting Data", frame)
    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()

samples = np.array(samples)
np.save(os.path.join(SAVE_DIR, f"{letter}.npy"), samples)
print(f"Saved {samples.shape[0]} samples for letter {letter}")
