import os
import cv2
import mediapipe as mp
import numpy as np
from tqdm import tqdm

# Paths to your dataset
TRAIN_DIR = "asl_alphabet_train"
TEST_DIR = "asl_alphabet_test"

# Output files
OUTPUT_TRAIN = "landmarks_train.npy"
OUTPUT_TEST = "landmarks_test.npy"
OUTPUT_LABELS = "landmark_labels.npy"

# Initialize Mediapipe
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(static_image_mode=True, max_num_hands=1)
mp_drawing = mp.solutions.drawing_utils

letters = list("ABCDEFGHIJKLMNOPQRSTUVWXYZ")
idx_to_class = {i: letters[i] for i in range(len(letters))}
class_to_idx = {v: k for k, v in idx_to_class.items()}


def process_dataset(folder):
    data = []
    labels = []

    for label in tqdm(os.listdir(folder), desc=f"Processing {folder}"):
        class_dir = os.path.join(folder, label)
        if not os.path.isdir(class_dir):
            continue

        if label not in class_to_idx:
          print(f"Skipping unsupported label: {label}")
          continue

        for file in os.listdir(class_dir):
            filepath = os.path.join(class_dir, file)
            img = cv2.imread(filepath)
            if img is None:
                continue

            # Run mediapipe
            results = hands.process(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))

            if not results.multi_hand_landmarks:
                continue  # Skip if no hand detected

            landmarks = results.multi_hand_landmarks[0].landmark

            # Flatten x, y, z into a vector (21 * 3 = 63 values)
            landmark_vector = []
            for lm in landmarks:
                landmark_vector.extend([lm.x, lm.y, lm.z])

            data.append(landmark_vector)
            labels.append(class_to_idx[label])

    return np.array(data), np.array(labels)


if __name__ == "__main__":
    # Training set
    X_train, y_train = process_dataset(TRAIN_DIR)
    np.save(OUTPUT_TRAIN, X_train)
    np.save(OUTPUT_LABELS, y_train)

    # Testing set
    X_test, y_test = process_dataset(TEST_DIR)
    np.save(OUTPUT_TEST, X_test)

    print(f"✅ Saved landmark datasets:\n{OUTPUT_TRAIN}, {OUTPUT_TEST}, {OUTPUT_LABELS}")
