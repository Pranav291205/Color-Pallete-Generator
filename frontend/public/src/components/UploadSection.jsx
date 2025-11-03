import React, { useState, useRef } from 'react';
import axios from 'axios';
import './UploadSection.css';

function UploadSection({ type }) {
  const [originalImage, setOriginalImage] = useState(null);
  const [correctedImage, setCorrectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target.result);
        setCorrectedImage(null);
        setFileName(file.name);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setOriginalImage(event.target.result);
        setCorrectedImage(null);
        setFileName(file.name);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleProcess = async () => {
    if (!originalImage) {
      setError('Please upload an image first');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append('image', blob);
      formData.append('type', type);

      const result = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/process-image`,
        formData,
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );

      setCorrectedImage(result.data.corrected_image);
    } catch (err) {
      setError('Error processing image: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setCorrectedImage(null);
    setError('');
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="upload-section">
      <div 
        className="upload-box"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          id="file-input"
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <label htmlFor="file-input" className="upload-label">
          <div className="upload-icon">📁</div>
          <p>Drag and drop your image here</p>
          <p className="upload-hint">or click to select</p>
        </label>
      </div>

      {fileName && (
        <p className="file-name">📄 {fileName}</p>
      )}

      {originalImage && (
        <div className="image-comparison">
          <div className="image-container">
            <h3>Original Image</h3>
            <div className="image-wrapper">
              <img src={originalImage} alt="Original" />
            </div>
          </div>

          {correctedImage && (
            <div className="image-container">
              <h3>Corrected Image</h3>
              <div className="image-wrapper">
                <img src={`data:image/png;base64,${correctedImage}`} alt="Corrected" />
              </div>
            </div>
          )}
        </div>
      )}

      <div className="button-group">
        <button 
          className="btn-process" 
          onClick={handleProcess}
          disabled={loading || !originalImage}
        >
          {loading ? '⏳ Processing...' : '✨ Process Image'}
        </button>
        {originalImage && (
          <button 
            className="btn-reset" 
            onClick={handleReset}
          >
            🔄 Reset
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
}

export default UploadSection;
