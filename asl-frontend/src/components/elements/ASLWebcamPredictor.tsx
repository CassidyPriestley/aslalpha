import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";
import { Hands, HAND_CONNECTIONS } from "@mediapipe/hands";
import type { Results } from "@mediapipe/hands";
import { Camera } from "@mediapipe/camera_utils";
import { drawConnectors, drawLandmarks } from "@mediapipe/drawing_utils";

interface ASLWebcamPredictorProps {
  onPrediction?: (prediction: string) => void;
  feedback?: string;
}

export const ASLWebcamPredictor: React.FC<ASLWebcamPredictorProps> = ({
  onPrediction,
  feedback,
}) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPredictionRef = useRef<string>("");
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const latestResultsRef = useRef<Results | null>(null);
  const [fadeOut, setFadeOut] = useState(false);
  const [showFeedback, setShowFeedback] = useState(true);
  const [hasHand, setHasHand] = useState(false);
  const PREDICTION_INTERVAL = 5000;

  const API_URL = import.meta.env.VITE_API_URL;
  console.log("🔍 VITE_API_URL in production:", API_URL);

  // CAMERA ACCESS
  const requestCameraAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (stream) {
        setFadeOut(true);
        setTimeout(() => setHasPermission(true), 400); // FADE ANIMATION
        stream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      setHasPermission(false);
      alert("Please enable camera access in your browser settings.");
    }
  };

  useEffect(() => {
    if (!hasPermission) return;

    const hands = new Hands({
      locateFile: (file) =>
        `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    hands.onResults((results: Results) => {
      latestResultsRef.current = results;

      const canvas = canvasRef.current!;
      const ctx = canvas?.getContext("2d");
      const video = webcamRef.current?.video;
      if (!ctx || !video) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        setHasHand(true); // HAND DETECTED
        for (const landmarks of results.multiHandLandmarks) {
          drawConnectors(ctx, landmarks, HAND_CONNECTIONS, {
            color: "#000000",
            lineWidth: 2,
          });
          drawLandmarks(ctx, landmarks, { color: "#00ff00", lineWidth: 1 });
        }
      } else {
        setHasHand(false); // NO HANDS DETECTED
      }

      ctx.restore();
    });

    let camera: Camera | null = null;

    const video = webcamRef.current?.video!;
    if (!video) return;

    const waitForVideoMd = async () => {
      if (video.readyState >= 2) return;
      await new Promise<void>((resolve) => {
        video.onloadedmetadata = () => resolve();
      });
    };

    waitForVideoMd().then(() => {
      camera = new Camera(video, {
        onFrame: async () => {
          await hands.send({ image: video });
        },
      });
      camera.start();
    });

    // PREDICT EVERY 5 SECONDS OUTSIDE MEDIAPIPE FRAMELOOP
    const predictInterval = setInterval(async () => {
      const results = latestResultsRef.current;

      // NO HANDS, CLEAR PREDICTIONS
      if (
        !results?.multiHandLandmarks ||
        results.multiHandLandmarks.length === 0
      ) {
        setHasHand(false);
        onPrediction?.(null as any);
        return;
      }

      setHasHand(true);

      const landmarks = results.multiHandLandmarks[0].map((lm) => [
        lm.x,
        lm.y,
        lm.z,
      ]);

      const handedness =
        results.multiHandedness && results.multiHandedness.length > 0
          ? results.multiHandedness[0].label
          : "Right";

      try {
        const response = await fetch(`${API_URL}/predict`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ landmarks, handedness }),
        });

        if (!response.ok) {
          console.error("Backend error:", await response.text());
          return;
        }

        const data = await response.json();
        if (data.prediction && data.prediction !== lastPredictionRef.current) {
          lastPredictionRef.current = data.prediction;
          onPrediction?.(data.prediction);
        }
      } catch (err) {
        console.error("Prediction fetch failed:", err);
      }
    }, PREDICTION_INTERVAL);

    return () => {
      clearInterval(predictInterval);
      hands.close();
      camera?.stop();
    };
  }, [onPrediction, hasPermission]);

  useEffect(() => {
    if (!feedback) return; // no feedback to manage

    setShowFeedback(true); // show when feedback arrives

    // After 1.5 seconds, hide feedback (take a break)
    const hideTimer = setTimeout(() => setShowFeedback(false), 2000);

    // Then, after another 2 seconds, allow new feedback again
    const resetTimer = setTimeout(() => setShowFeedback(true), 4500);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(resetTimer);
    };
  }, [feedback]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-lg overflow-hidden">
      <Webcam
        ref={webcamRef}
        className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
        mirrored
        audio={false}
      />

      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full object-cover rounded-lg z-10"
      />

      {/* PERMISSION OVERLAY */}
      {(hasPermission === null || hasPermission === false) && (
        <div
          className={`
              absolute inset-0 backdrop-blur-md bg-black/50 flex flex-col
              items-center justify-center text-white z-20
              transition-opacity duration-500 ease-in-out
              ${fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"}
            `}
        >
          <p className="text-lg font-semibold mb-2">Camera access needed</p>
          <p className="text-sm opacity-80 mb-4 text-center px-4">
            Allow camera access to start learning ASL with live hand tracking!
          </p>
          <button
            onClick={requestCameraAccess}
            className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition
                text-white font-medium shadow-md backdrop-blur-sm hover:scale-105 transform duration-200"
          >
            Enable Camera
          </button>
        </div>
      )}

      {/* LIVE FEEDBACK OVERLAY */}
      {feedback && showFeedback && hasHand && (
        <div
          className={`absolute inset-0 z-30 flex items-center justify-center
        transition-all duration-500 ease-in-out
        ${
          feedback === "Correct!"
            ? "bg-green-500/10 border-[4px] border-[#39ff14] shadow-[0_0_30px_rgba(34,197,94,0.6)]"
            : "bg-red-500/10 border-[4px] border-red-700 shadow-[0_0_30px_rgba(239,68,68,0.6)]"
        }
        rounded-lg pointer-events-none
      `}
        ></div>
      )}
    </div>
  );
};
