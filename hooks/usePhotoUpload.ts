import { useState } from 'react'
import { toast } from 'sonner'

export function usePhotoUpload() {
  const [uploading, setUploading] = useState(false)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)

  const uploadPhoto = async (file: File): Promise<string | null> => {
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      // TODO: Replace with actual upload endpoint
      // For now, create object URL
      const url = URL.createObjectURL(file)
      setPhotoUrl(url)

      return url
    } catch (error) {
      toast.error('Failed to upload photo')
      return null
    } finally {
      setUploading(false)
    }
  }

  const clearPhoto = () => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl)
      setPhotoUrl(null)
    }
  }

  return {
    uploading,
    photoUrl,
    uploadPhoto,
    clearPhoto,
  }
}
