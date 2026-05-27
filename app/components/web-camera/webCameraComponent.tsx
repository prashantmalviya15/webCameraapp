/* eslint-disable @next/next/no-img-element */
"use client";

// import { X } from "lucide";
import { Download, Focus, Repeat, X } from "lucide-react";
// import { createIcons, repeat } from 'lucide';
import React, { useEffect, useRef, useState } from "react";

export default function WebCameraComponent() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [facingMode, setFacingMode] = useState("user"); // front by default
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [image, setImage] = useState<string | null>(null);

  console.log("cemera", image);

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

  const downloadImage = () => {
    if (!image) return;

    const link = document.createElement("a");
    link.href = image;
    link.download = `capture-${Date.now()}.png`;
    link.click();
  };

  const removeImage = () => {
    setImage(null);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="relative w-full max-w-md">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full rounded-lg shadow-lg"
        />

        {/* 🔄 Top-left button */}
        <button
          onClick={() =>
            setFacingMode((prev) => (prev === "user" ? "environment" : "user"))
          }
          className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full"
        >
          <Repeat className="w-5 h-5" />
        </button>
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex gap-3">
        {/* Switch Camera */}
        {/* <button
          onClick={() =>
            setFacingMode((prev) => (prev === "user" ? "environment" : "user"))
          }
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          <Repeat />
        </button> */}

        {/* Capture */}
        <button
          onClick={captureImage}
          className="px-4 py-2 bg-green-500 text-white rounded flex items-center gap-1 "
        >
          <Focus size={20} />
          Capture
        </button>
      </div>

      {/* Preview */}
      {image && (
        <div className="relative w-full max-w-md">
          <img
            src={image}
            alt="Captured"
            className="mt-4 w-full max-w-md rounded-lg border"
          />

          {/* 🔄 Top-left button */}
          <div className="absolute top-2 right-2">
            <button
              className=" bg-black/50 text-white p-2 rounded-full"
              onClick={() => downloadImage()}
            >
              <Download className="w-5 h-5" />
            </button>
            <button
              className=" bg-black/50 text-white p-2 rounded-full"
              onClick={() => removeImage()}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
