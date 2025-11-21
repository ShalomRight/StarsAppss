"use client"

import { useState } from "react"
import CoverPage from "@/components/CoverPage"
import LandingPage from "@/components/LandingPage"
import FrameSelection from "@/components/FrameSelection"
import CapturePage from "@/components/CapturePage"
import CameraPage from "@/components/CameraPage"
import PhotoWall from "@/components/PhotoWall"
import type { Frame } from "@/types"

type Page = "cover" | "landing" | "capture" | "frames" | "camera" | "wall"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("cover")
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [selectedFrame, setSelectedFrame] = useState<Frame | null>(null)
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null)

  const handleStart = () => setCurrentPage("landing")

  const handleImageSelect = (image: string) => {
    setCapturedImage(image)
    setCurrentPage("frames")
  }

  const handleTakePicture = () => setCurrentPage("capture")

  const handlePhotoTaken = (image: string) => {
    setCapturedImage(image)
    setCurrentPage("frames")
  }

  const handleFrameSelect = (frame: Frame | null) => {
    setSelectedFrame(frame)
    setCurrentPage("camera")
  }

  const handleGoToWall = (url: string) => {
    setUploadedUrl(url)
    setCurrentPage("wall")
  }

  const handleStartOver = () => {
    setCapturedImage(null)
    setSelectedFrame(null)
    setUploadedUrl(null)
    setCurrentPage("landing")
  }

  return (
    <main className="h-screen w-screen overflow-hidden">
      {currentPage === "cover" && <CoverPage onStart={handleStart} />}

      {currentPage === "landing" && <LandingPage onImageSelect={handleImageSelect} onTakePicture={handleTakePicture} />}

      {currentPage === "capture" && (
        <CapturePage onPhotoTaken={handlePhotoTaken} onBack={() => setCurrentPage("landing")} />
      )}

      {currentPage === "frames" && capturedImage && (
        <FrameSelection onSelectFrame={handleFrameSelect} onBack={() => setCurrentPage("landing")} />
      )}

      {currentPage === "camera" && capturedImage && (
        <CameraPage
          imageSrc={capturedImage}
          frame={selectedFrame}
          onBack={() => setCurrentPage("frames")}
          onStartOver={handleStartOver}
          onGoToWall={handleGoToWall}
        />
      )}

      {currentPage === "wall" && <PhotoWall currentUpload={uploadedUrl} onBack={handleStartOver} />}
    </main>
  )
}
