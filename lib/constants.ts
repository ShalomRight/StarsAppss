import type { Frame } from "@/types"

export const CATEGORIES = ["All Frames", "Classic", "Modern", "Bold"]

export const FRAMES: Frame[] = [
  {
    id: "1",
    name: "Unity Frame",
    category: "classic",
    url: "https://ik.imagekit.io/bcmzxhknk3/PhotoApp/socials_reel__9-16__1080x1920_1.png",
  },
  {
    id: "2",
    name: "Labour Pride",
    category: "modern",
    url: "https://ik.imagekit.io/bcmzxhknk3/PhotoApp/socials_reel__9-16__1080x1920_2.png",
  },
  {
    id: "3",
    name: "Star Power",
    category: "bold",
    url: "https://ik.imagekit.io/bcmzxhknk3/PhotoApp/Labour%20youth%20rally.png",
  },
]

export const CLOUDINARY_CONFIG = {
  cloudName: "dac3tqyuj",
  uploadPreset: "ml_default",
  wallTag: "ulp_wall",
  ApiSecret: "qgPLKwlIIRh3dKSRe98Bao5hTXU",
  ApiKey: "249386629532419",
}
