from flask import Flask, request, jsonify
from flask_cors import CORS
import speech_recognition as sr
from moviepy.video.io.VideoFileClip import VideoFileClip
import os

app = Flask(__name__)
CORS(app) # Allow Angular frontend to access this API

@app.route('/video-caption', methods=['POST'])
def video_caption():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['file']
    # NOTE: It's safer to use a unique filename (e.g., UUID) for production
    video_path = "uploaded_video.mp4" 
    audio_path = "audio.wav"
    text = ""
    
    # FIX 1: Initialize clip to None to prevent NameError in finally block
    clip = None 

    # Save video
    file.save(video_path)

    try:
        # Extract audio from video
        clip = VideoFileClip(video_path)
        # NOTE: 
        # - The video file should have an audio track. 
        # - This step can be very slow for long videos.
        clip.audio.write_audiofile(audio_path, fps=16000, nbytes=2, codec='pcm_s16le')

        # Recognize speech
        recognizer = sr.Recognizer()
        with sr.AudioFile(audio_path) as source:
            audio = recognizer.record(source)
            try:
                # This is a synchronous call to Google's API; it can be slow.
                text = recognizer.recognize_google(audio)
            except sr.UnknownValueError:
                text = "Could not understand audio"
            except sr.RequestError:
                # This error often means no internet connection or API rate limit exceeded
                text = "Speech recognition service failed"

    except Exception as e:
        # Log the error on the server side
        print(f"An error occurred during processing: {str(e)}")
        text = f"Error processing video: {str(e)}"

    finally:
        # Clean up files
        # FIX 2: Only call clip.close() if clip was successfully assigned
        if clip:
            clip.close()
            
        if os.path.exists(video_path):
            os.remove(video_path)
        if os.path.exists(audio_path):
            os.remove(audio_path)

    # The frontend is expecting 'captions', so ensure the key matches.
    return jsonify({'captions': text})

if __name__ == "__main__":
    app.run(debug=True, port=5000)