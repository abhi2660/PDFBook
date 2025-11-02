from flask import Flask, request, render_template, send_from_directory
import pdfplumber
from gtts import gTTS
import os
from flask_cors import CORS


app = Flask(__name__)

# to communicate with frontend
CORS(app)

# to store uploaded pdf files in uploads folder
UPLOAD_FOLDER = "uploads"

# to save generated mp3 files in static folder
STATIC_FOLDER = "static"

#create uploads folder if it not exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

#create static folder if it not exists
os.makedirs(STATIC_FOLDER, exist_ok=True)


#receive pdf file from frontend 

@app.route("/upload", methods=["POST"])
def upload():
    
        file = request.files["pdf"]
        if not file or not file.filename.endswith(".pdf"):
            return "Please upload a PDF file."

        # Save the uploaded file
        filepath = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(filepath)
    
        # Extract text
        full_text = ""
        demo_text = ""

        with pdfplumber.open(filepath) as pdf:
            for i, page in enumerate(pdf.pages):
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
                    if i == 0:
                        demo_text = text

        # demo_filename="Demo_"+file.filename.split('.')[0]
        # demo_file=f"{demo_filename}.mp3"

        demo_file="demo.mp3"


        # Generate demo audio
        demo_audio = gTTS(demo_text, lang="en")
        demo_audio.save(os.path.join(STATIC_FOLDER,demo_file))

        # Store full text in session or temp file
        with open("temp_full.txt", "w", encoding="utf-8") as f:
            f.write(full_text)

        return {"success": True}


# Convert full text to audio and save it as an MP3 file

@app.route("/convert-full")
def convert_full():
    with open("temp_full.txt", "r", encoding="utf-8") as f:
        full_text = f.read()
    
    
    full_audio = gTTS(full_text, lang="en")
    full_audio.save("static/full_audio.mp3")

    return {"success": True}

#send mp3 file frontend for making link 
@app.route("/download/<filename>")
def download(filename):
    return send_from_directory("static", filename, as_attachment=True)

if __name__ == "__main__":
    app.run(debug=True)
