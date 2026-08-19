/**
 * Learn Module — ISL Hand Tracking with MediaPipe
 * 
 * Features:
 * - Webcam feed with live hand landmark detection
 * - 21-point hand skeleton overlay
 * - Simple gesture recognition (thumb-index pinch)
 * - Start/stop camera controls
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

// MediaPipe hand connections for drawing the skeleton
const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],        // Thumb
  [0, 5], [5, 6], [6, 7], [7, 8],        // Index finger
  [0, 9], [9, 10], [10, 11], [11, 12],   // Middle finger
  [0, 13], [13, 14], [14, 15], [15, 16], // Ring finger
  [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
  [5, 9], [9, 13], [13, 17],             // Palm
];

const PINCH_THRESHOLD = 0.05; // Distance threshold for thumb-index pinch

export default function LearnModule() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const handLandmarkerRef = useRef(null);
  const lastPinchTimeRef = useRef(0);

  const [cameraActive, setCameraActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [handsDetected, setHandsDetected] = useState(0);
  const [gestureDetected, setGestureDetected] = useState(null);

  // Detect thumb-index pinch gesture
  const checkPinchGesture = useCallback((landmarks) => {
    const thumbTip = landmarks[4];   // Landmark 4
    const indexTip = landmarks[8];   // Landmark 8

    // Calculate Euclidean distance
    const distance = Math.sqrt(
      Math.pow(thumbTip.x - indexTip.x, 2) +
      Math.pow(thumbTip.y - indexTip.y, 2) +
      Math.pow(thumbTip.z - indexTip.z, 2)
    );

    // Trigger gesture if below threshold (debounced)
    const now = Date.now();
    if (distance < PINCH_THRESHOLD && now - lastPinchTimeRef.current > 1500) {
      lastPinchTimeRef.current = now;
      setGestureDetected('pinch');
      
      // Clear after 2 seconds
      setTimeout(() => setGestureDetected(null), 2000);
    }
  }, []);

  // Initialize MediaPipe HandLandmarker
  useEffect(() => {
    let mounted = true;

    async function initMediaPipe() {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
        );

        const landmarker = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 2,
          minHandDetectionConfidence: 0.5,
          minHandPresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        if (mounted) {
          handLandmarkerRef.current = landmarker;
        }
      } catch (err) {
        console.error('MediaPipe init error:', err);
        if (mounted) {
          setError('Failed to load MediaPipe models. Check your internet connection.');
        }
      }
    }

    initMediaPipe();

    return () => {
      mounted = false;
      if (handLandmarkerRef.current) {
        handLandmarkerRef.current.close();
      }
    };
  }, []);

  // Start camera
  const startCamera = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          facingMode: 'user'
        },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          setCameraActive(true);
          setIsLoading(false);
        };
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError('Camera access denied. Please allow camera permissions.');
      setIsLoading(false);
    }
  }, []);

  // Stop camera
  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setCameraActive(false);
    setHandsDetected(0);
    setGestureDetected(null);

    // Clear canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  }, []);

  // Detection loop - triggered when camera becomes active
  useEffect(() => {
    if (!cameraActive) return;

    const detect = async () => {
      if (
        !videoRef.current ||
        !canvasRef.current ||
        !handLandmarkerRef.current
      ) {
        return;
      }

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      // Set canvas size to match video
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }

      // Clear previous frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Detect hands
      const startTimeMs = performance.now();
      const results = handLandmarkerRef.current.detectForVideo(video, startTimeMs);

      setHandsDetected(results.landmarks.length);

      // Draw hand landmarks
      if (results.landmarks && results.landmarks.length > 0) {
        results.landmarks.forEach((landmarks) => {
          // Draw connections
          ctx.strokeStyle = '#00FFA3';
          ctx.lineWidth = 3;
          HAND_CONNECTIONS.forEach(([start, end]) => {
            const startPoint = landmarks[start];
            const endPoint = landmarks[end];
            ctx.beginPath();
            ctx.moveTo(startPoint.x * canvas.width, startPoint.y * canvas.height);
            ctx.lineTo(endPoint.x * canvas.width, endPoint.y * canvas.height);
            ctx.stroke();
          });

          // Draw landmarks
          landmarks.forEach((landmark, index) => {
            const x = landmark.x * canvas.width;
            const y = landmark.y * canvas.height;

            // Highlight thumb tip (4) and index tip (8)
            if (index === 4 || index === 8) {
              ctx.fillStyle = '#FF6B6B';
              ctx.beginPath();
              ctx.arc(x, y, 8, 0, 2 * Math.PI);
              ctx.fill();
            } else {
              ctx.fillStyle = '#00FFA3';
              ctx.beginPath();
              ctx.arc(x, y, 5, 0, 2 * Math.PI);
              ctx.fill();
            }
          });

          // Check for pinch gesture
          checkPinchGesture(landmarks);
        });
      }

      animationFrameRef.current = requestAnimationFrame(detect);
    };

    detect();

    // Cleanup on unmount or when camera stops
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [cameraActive, checkPinchGesture]);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
          Learn ISL with Hand Tracking
        </h1>
        <p className="text-slate-400 text-base max-w-2xl">
          Practice Indian Sign Language with real-time hand skeleton tracking powered by MediaPipe.
          Try making a pinch gesture (thumb tip touching index finger tip).
        </p>
      </div>

      {/* Camera Controls */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        {!cameraActive ? (
          <button
            onClick={startCamera}
            disabled={isLoading}
            className="btn-primary px-6 py-3 rounded-xl font-medium text-white gradient-primary shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all disabled:opacity-50"
          >
            {isLoading ? '🔄 Starting Camera...' : '📹 Start Camera'}
          </button>
        ) : (
          <button
            onClick={stopCamera}
            className="btn-danger px-6 py-3 rounded-xl font-medium text-white bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all"
          >
            ⏹️ Stop Camera
          </button>
        )}

        {/* Status Indicators */}
        <div className="flex items-center gap-3">
          {cameraActive && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-subtle">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-slate-300">Camera Active</span>
            </div>
          )}

          {handsDetected > 0 && (
            <div className="px-4 py-2 rounded-xl glass-subtle">
              <span className="text-sm text-slate-300">
                ✋ {handsDetected} hand{handsDetected > 1 ? 's' : ''} detected
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <p className="text-sm text-red-300">⚠️ {error}</p>
        </div>
      )}

      {/* Gesture Detection Alert */}
      {gestureDetected && (
        <div className="mb-6 p-5 rounded-xl bg-green-500/10 border border-green-500/20 animate-pulse">
          <p className="text-lg font-semibold text-green-300">
            🎉 Correct Sign! Pinch gesture detected!
          </p>
          <p className="text-sm text-green-400/80 mt-1">
            Thumb tip and index finger tip are touching.
          </p>
        </div>
      )}

      {/* Video + Canvas Container */}
      <div className="relative aspect-video max-w-4xl mx-auto rounded-2xl overflow-hidden glass-strong shadow-2xl">
        {/* Webcam Video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
        />

        {/* Hand Skeleton Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />

        {/* Placeholder when camera is off */}
        {!cameraActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-800/50 backdrop-blur-sm">
            <div className="text-6xl mb-4">✋</div>
            <p className="text-slate-400 text-center px-4">
              Click "Start Camera" to begin hand tracking
            </p>
          </div>
        )}
      </div>

      {/* Info Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <div className="p-5 rounded-xl glass-subtle border border-white/5">
          <div className="text-2xl mb-2">🖐️</div>
          <h3 className="text-white font-semibold mb-1">Hand Detection</h3>
          <p className="text-sm text-slate-400">
            21-point hand skeleton drawn in real-time using MediaPipe
          </p>
        </div>

        <div className="p-5 rounded-xl glass-subtle border border-white/5">
          <div className="text-2xl mb-2">🤏</div>
          <h3 className="text-white font-semibold mb-1">Gesture Recognition</h3>
          <p className="text-sm text-slate-400">
            Pinch detection using Euclidean distance between landmarks 4 & 8
          </p>
        </div>

        <div className="p-5 rounded-xl glass-subtle border border-white/5">
          <div className="text-2xl mb-2">🎓</div>
          <h3 className="text-white font-semibold mb-1">Learn ISL</h3>
          <p className="text-sm text-slate-400">
            Practice signs and get real-time feedback on accuracy
          </p>
        </div>
      </div>

      {/* Technical Details */}
      <div className="mt-8 p-6 rounded-xl glass-subtle border border-accent-500/10 max-w-4xl mx-auto">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <span>🔧</span>
          Technical Implementation
        </h3>
        <ul className="text-sm text-slate-400 space-y-2">
          <li>• <strong className="text-slate-300">MediaPipe Hand Landmarker:</strong> 21 3D landmarks per hand</li>
          <li>• <strong className="text-slate-300">Running Mode:</strong> VIDEO (real-time detection)</li>
          <li>• <strong className="text-slate-300">Pinch Threshold:</strong> Distance &lt; {PINCH_THRESHOLD} (normalized coordinates)</li>
          <li>• <strong className="text-slate-300">Canvas Overlay:</strong> HTML5 Canvas for drawing skeleton connections</li>
          <li>• <strong className="text-slate-300">GPU Acceleration:</strong> Delegate set to GPU for optimal performance</li>
        </ul>
      </div>
    </div>
  );
}
