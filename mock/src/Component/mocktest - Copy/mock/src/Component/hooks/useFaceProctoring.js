import { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";
import { useTranslation } from "react-i18next";

const CHECK_INTERVAL = 2000;
const GRACE_TIME = 4000;

export default function useFaceProctoring({ onViolation }) {
  const { t } = useTranslation();

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const baseCenter = useRef(null);
  const lastViolation = useRef(0);
  const startTime = useRef(Date.now());

  const cameraStarted = useRef(false);
  const modelsLoaded = useRef(false);

  const detectorOptions = new faceapi.TinyFaceDetectorOptions({
    inputSize: 224,
    scoreThreshold: 0.3
  });

  /* ================= CAMERA ONLY ================= */
  useEffect(() => {
    const startCamera = async () => {
      if (cameraStarted.current) return;
      cameraStarted.current = true;

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;

        await new Promise(resolve => {
          const wait = () => {
            if (videoRef.current) resolve();
            else requestAnimationFrame(wait);
          };
          wait();
        });

        videoRef.current.srcObject = stream;
        await new Promise(resolve => {
          videoRef.current.onloadedmetadata = resolve;
        });
        await videoRef.current.play();

      } catch {
        alert(t("proctor.cameraDenied"));
      }
    };

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
    };
  }, [t]);

  /* ================= MODEL LOADING ================= */
  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models/tiny_face_detector"),
          faceapi.nets.faceLandmark68Net.loadFromUri("/models/face_landmark_68")
        ]);
        modelsLoaded.current = true;
      } catch {
        alert(t("proctor.modelLoadFail"));
      }
    };

    loadModels();
  }, [t]);

  /* ================= FACE MONITOR LOOP ================= */
  useEffect(() => {
    const interval = setInterval(async () => {
      const video = videoRef.current;

      if (!video) return;
      if (!modelsLoaded.current) return;
      if (video.videoWidth === 0 || video.videoHeight === 0) return;
      if (Date.now() - startTime.current < GRACE_TIME) return;
      if (Date.now() - lastViolation.current < CHECK_INTERVAL) return;

      let detections = [];
      try {
        detections = await faceapi.detectAllFaces(video, detectorOptions);
      } catch {
        return;
      }

      // ❌ No face
      if (detections.length === 0) {
        baseCenter.current = null;
        lastViolation.current = Date.now();
        onViolation(t("proctor.noFace"));
        return;
      }

      // ❌ Multiple faces
      if (detections.length > 1) {
        baseCenter.current = null;
        lastViolation.current = Date.now();
        onViolation(t("proctor.multipleFaces"));
        return;
      }

      // ✅ Single face
      const box = detections[0].box;
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;

      if (!baseCenter.current) {
        baseCenter.current = { centerX, centerY };
        return;
      }

      const dx = Math.abs(centerX - baseCenter.current.centerX);
      const dy = Math.abs(centerY - baseCenter.current.centerY);

      if (dx > 20 || dy > 20) {
        lastViolation.current = Date.now();
        onViolation(t("proctor.faceShifted"));
      }

    }, CHECK_INTERVAL);

    return () => clearInterval(interval);
  }, [onViolation, t]);

  return { videoRef };
}