/* eslint-disable @next/next/no-img-element */
'use client'

import React, { useEffect, useRef, useState } from "react";

export default function WebCameraComponent() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [facingMode, setFacingMode] = useState("user"); // front by default
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [image, setImage] = useState<string | null>(null);

  console.log("cemera",image)

  // Start camera
  const startCamera = async () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }

    const newStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode },
      audio: false,
    });

    if (videoRef.current) {
      videoRef.current.srcObject = newStream;
    }
    setStream(newStream);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode]);

  // Capture image
  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);

    const dataUrl = canvas.toDataURL("image/png");
    setImage(dataUrl);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full max-w-md rounded-lg shadow-lg"
      />

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex gap-3">
        {/* Switch Camera */}
        <button
          onClick={() =>
            setFacingMode((prev) => (prev === "user" ? "environment" : "user"))
          }
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Switch Camera
        </button>

        {/* Capture */}
        <button
          onClick={captureImage}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Capture
        </button>
      </div>

      {/* Preview */}
      {image && (
        <img
          src={image}
          alt="Captured"
          className="mt-4 w-full max-w-md rounded-lg border"
        />
      )}
    </div>
  );
}
