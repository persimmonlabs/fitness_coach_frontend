import { useState, useCallback } from 'react'

export function useVoiceInput() {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)

  const startRecording = useCallback(async () => {
    try {
      if (!('webkitSpeechRecognition' in window)) {
        setError('Speech recognition not supported')
        return
      }

      const recognition = new (window as any).webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onstart = () => setIsRecording(true)
      recognition.onend = () => setIsRecording(false)
      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript
        setTranscript(text)
      }
      recognition.onerror = (event: any) => {
        setError(event.error)
        setIsRecording(false)
      }

      recognition.start()
    } catch (err) {
      setError('Failed to start recording')
    }
  }, [])

  const stopRecording = useCallback(() => {
    setIsRecording(false)
  }, [])

  return {
    isRecording,
    transcript,
    error,
    startRecording,
    stopRecording,
  }
}
