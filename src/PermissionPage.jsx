import React, { useState, useEffect } from 'react';
import './PermissionPage.css'; 

const PermissionPage = () => {
 
  const [permissions, setPermissions] = useState({
    camera: 'pending',
    microphone: 'pending',
    fullscreen: 'pending', 
    location: 'pending',
  });

  const [errors, setErrors] = useState({});


  const allGranted = Object.values(permissions).every(status => status === 'granted');

  useEffect(() => {
    checkAllPermissions();
  }, []);

  const checkCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop()); 
      setPermissions(prev => ({ ...prev, camera: 'granted' }));
      setErrors(prev => ({ ...prev, camera: null }));
    } catch (error) {
      setPermissions(prev => ({ ...prev, camera: 'denied' }));
      setErrors(prev => ({ 
        ...prev, 
        camera: 'Camera access denied. Please enable in browser settings (Settings > Privacy > Camera > Allow for this site).' 
      }));
    }
  };

 
  const checkMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissions(prev => ({ ...prev, microphone: 'granted' }));
      setErrors(prev => ({ ...prev, microphone: null }));
    } catch (error) {
      setPermissions(prev => ({ ...prev, microphone: 'denied' }));
      setErrors(prev => ({ 
        ...prev, 
        microphone: 'Microphone access denied. Please enable in browser settings (Settings > Privacy > Microphone > Allow for this site).' 
      }));
    }
  };


  const checkLocation = () => {
    if (!navigator.geolocation) {
      setPermissions(prev => ({ ...prev, location: 'denied' }));
      setErrors(prev => ({ 
        ...prev, 
        location: 'Geolocation is not supported on this device. Please contact support.' 
      }));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setPermissions(prev => ({ ...prev, location: 'granted' }));
        setErrors(prev => ({ ...prev, location: null }));
      },
      (error) => {
        setPermissions(prev => ({ ...prev, location: 'denied' }));
        setErrors(prev => ({ 
          ...prev, 
          location: 'Location access denied. Please enable location services and allow in browser settings.' 
        }));
      }
    );
  };

 
  const checkFullscreen = () => {
    if (document.documentElement.requestFullscreen) {
      setPermissions(prev => ({ ...prev, fullscreen: 'granted' }));
      setErrors(prev => ({ ...prev, fullscreen: null }));
    } else {
      setPermissions(prev => ({ ...prev, fullscreen: 'denied' }));
      setErrors(prev => ({ 
        ...prev, 
        fullscreen: 'Fullscreen mode is not supported on this browser. Please use a compatible browser.' 
      }));
    }
  };


  const checkAllPermissions = async () => {
    await checkCamera();
    await checkMicrophone();
    checkLocation();
    checkFullscreen();
  };

  
  const retryPermission = (type) => {
    if (type === 'camera') checkCamera();
    else if (type === 'microphone') checkMicrophone();
    else if (type === 'location') checkLocation();
    else if (type === 'fullscreen') checkFullscreen();
  };

  
  const startExam = async () => {
    try {
      await document.documentElement.requestFullscreen();
      alert('Exam has been started. You are now in fullscreen mode.');
      
    } catch (error) {
      alert('Failed to enter fullscreen. Please try again or contact support.');
    }
  };

  return (
    <div className="permission-container">
      <h1>Online Examination System - Permission Check</h1>
      <p>Please grant the following permissions to proceed with your exam.</p>
      
      <div className="permissions-list">
        {Object.entries(permissions).map(([key, status]) => (
          <div key={key} className="permission-item">
            <div className="permission-header">
              <span className="permission-label">
                {key.charAt(0).toUpperCase() + key.slice(1)} {/* Capitalize, e.g., "Camera" */}
              </span>
              <span className="status-icon">
                {status === 'pending' ? '🔄' : status === 'granted' ? '✅' : '❌'}
              </span>
            </div>
            <p className="instruction">
              {key === 'camera' && 'Required to verify candidate identity and enable live or recorded proctoring during the exam.'}
              {key === 'microphone' && 'Required to detect background noise, voice-based interactions, or oral instructions if needed.'}
              {key === 'fullscreen' && 'Required to restrict switching tabs or accessing other applications, ensuring exam integrity.'}
              {key === 'location' && 'Required to verify candidate’s geographical presence and prevent proxy or location-based fraud.'}
            </p>
            {status === 'denied' && (
              <button className="retry-btn" onClick={() => retryPermission(key)}>
                Retry {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            )}
          </div>
        ))}
      </div>
      
      <button 
        className={`start-btn ${allGranted ? 'active' : 'disabled'}`} 
        disabled={!allGranted} 
        onClick={startExam} >
        Start Exam
      </button>
      
      <div className="error-section">
        {Object.entries(errors).map(([key, msg]) => (
          <p key={key} className="error-msg">{msg}</p>
        ))}
      </div>
    </div>
  );
};

export default PermissionPage;