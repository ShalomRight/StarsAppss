"use server"

import type { CloudinaryUploadResponse } from "@/types"
import { CLOUDINARY_CONFIG } from "@/lib/constants"

const CLOUDINARY_SECRETS = {
  apiKey: "249386629532419",
  apiSecret: "qgPLKwlIIRh3dKSRe98Bao5hTXU",
}

export async function uploadToCloudinary(imageDataUrl: string): Promise<string> {
  const { cloudName, uploadPreset, wallTag } = CLOUDINARY_CONFIG

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary credentials not configured")
  }

  const formData = new FormData()
  formData.append("file", imageDataUrl)
  formData.append("upload_preset", uploadPreset)
  formData.append("tags", wallTag)
  // formData.append("folder", "ulp-stars")

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    throw new Error("Failed to upload image")
  }

  const data: CloudinaryUploadResponse = await response.json()
  return data.secure_url
}

export async function getWallImages(): Promise<string[]> {
  const { cloudName, wallTag } = CLOUDINARY_CONFIG
  const { apiKey, apiSecret } = CLOUDINARY_SECRETS

  if (!cloudName || !apiKey || !apiSecret) {
    return []
  }

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/resources/image/tags/${wallTag}?max_results=100`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`,
        },
        next: { revalidate: 60 }, // Cache for 1 minute
      },
    )

    if (!response.ok) {
      console.warn("Failed to fetch by tag, falling back to listing all images")
      const fallbackResponse = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/resources/image?max_results=100`,
        {
          headers: {
            Authorization: `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`,
          },
          next: { revalidate: 60 },
        },
      )

      if (!fallbackResponse.ok) return []

      const data = await fallbackResponse.json()
      return data.resources?.map((r: { secure_url: string }) => r.secure_url) || []
    }

    const data = await response.json()
    return data.resources?.map((r: { secure_url: string }) => r.secure_url) || []
  } catch (error) {
    console.error("Error fetching wall images:", error)
    return []
  }
}
