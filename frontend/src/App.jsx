
import React, { useState } from "react";
import axios from "axios";
import Navbar from './components/Navbar';

function App() {
  const [file, setFile] = useState(null);
  const [demoReady, setDemoReady] = useState(false);
  const [fullReady, setFullReady] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");


  // extract pdf file from input
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF file");

    // to handle form data efficiently use FormData
    const formData = new FormData();
    formData.append("pdf", file);
    
    

    try {
      setLoading(true);
      setMessage("Generating demo audio...");

      // send pdf file to backend and generate demo audio
      const res = await axios.post("http://localhost:5000/upload", formData);
      if (res.data.success) {
        setDemoReady(true);
        setMessage("✅ Demo audio ready!");
        setFullReady(false);
      }
      else {
      setMessage("❌ Failed to create demo audio.");
    }
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  const handleConvertFull = async () => {
     setMessage("Generating full audio...");
    try {

      // for generate full text into audio
      const res = await axios.get("http://localhost:5000/convert-full");
      if (res.data.success) {
        setDemoReady(false);
        setFullReady(true);
        setMessage(" ");
      }
    } catch (err) {
      console.error("Full conversion failed", err);
    }
  };

  return <>
   
    <Navbar />
    
  <div>

  
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
  <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
    <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">
      📄 PDF to Audiobook Converter
    </h1>

    <form onSubmit={handleUpload} className="space-y-4">
      <div>
        <label className="block text-gray-700 font-medium mb-2">Upload PDF:</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
      >
        Upload & Generate Demo
      </button>
    </form>


      {/* if demoReady is true then show demo audio */}

    {demoReady && (
      <div className="mt-8 text-center bg-gray-50 p-4 rounded-lg shadow-inner">
        <h2 className="text-xl font-semibold text-blue-700 mb-3">🎧 Demo Audio</h2>

        {/* extract audio from backend */}

        <audio controls className="mb-4 w-full rounded">
          <source src="http://localhost:5000/static/demo.mp3" type="audio/mpeg" />
        </audio>
        <button
          onClick={handleConvertFull}
          className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
        >
          Convert Full PDF to Audio
        </button>
      </div>
    )}

    
      {/* if fullReady is true then show full audio   */}

    {fullReady && (
      <div className="mt-6 text-center bg-green-50 p-4 rounded-lg shadow-inner">
        <h3 className="text-lg font-semibold text-green-800 mb-2">✅ Full Audiobook Ready:</h3>

        {/* get full audio from backend */}
        <audio controls className="mb-4 w-full rounded">
          <source src="http://localhost:5000/static/full_audio.mp3" type="audio/mpeg" />
        </audio>
        <a
          href="http://localhost:5000/download/full_audio.mp3"
          className="text-blue-700 font-medium underline"
          download
        >
          Download Full MP3
        </a>
      </div>
    )}


     {/* if loading is true then show text which is in loading  */}

    {loading && (
      <p className="text-blue-600 mt-4 animate-pulse font-medium text-center">{message}</p>
    )}

    {/* if loading and message are true then show text which is in loading  */}
    {!loading && message && (
      <p className="text-green-600 mt-4 font-semibold text-center">{message}</p>
    )}
  </div>
</div>

</div>

  </>
}

export default App;



















// npm run dev
// This will start the React app on http://localhost:3000