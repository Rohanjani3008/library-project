import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import StudentBottomNav from '../../components/StudentBottomNav';
import api from '../../api/client';

export default function MoodPicker() {
  const [moodList, setMoodList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectingId, setSelectingId] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/moods/');
      setMoodList(res.data || []);
      setError('');
    } catch (err) {
      console.error('Failed to load moods:', err);
      setError('Unable to load moods. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMoodSelect = async (mood) => {
    try {
      setSelectingId(mood.id);
      setError('');
      const res = await api.post('/api/moods/select/', {
        mood_id: mood.id,
        mood: mood.name,
      });

      // Cache the selected mood and queue in sessionStorage
      sessionStorage.setItem('currentMoodQueue', JSON.stringify(res.data));
      navigate('/student/mood/queue');
    } catch (err) {
      console.error('Failed to select mood:', err);
      setError('Failed to build mood queue. Please try again.');
      setSelectingId(null);
    }
  };

  // SVG icon renderer based on icon key or mood name
  const renderMoodIcon = (iconName, moodName) => {
    const key = (iconName || moodName || '').toLowerCase();
    if (key.includes('heart') || key.includes('romantic')) {
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    }
    if (key.includes('zap') || key.includes('motivated')) {
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    }
    if (key.includes('feather') || key.includes('shield') || key.includes('stressed')) {
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
          <line x1="16" y1="8" x2="2" y2="22" />
          <line x1="17.5" y1="15" x2="9" y2="15" />
        </svg>
      );
    }
    if (key.includes('compass') || key.includes('curious')) {
      return (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    }
    // Default / Exam Panic / Flame
    return (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    );
  };

  return (
    <div className="dashboard-layout with-bottom-nav">
      <Navbar />

      <main className="dashboard-content mood-picker-main">
        <div className="mood-picker-header">
          <span className="mood-tag-badge">Smart Auto Queue</span>
          <h1 className="mood-picker-title">How are you feeling today?</h1>
          <p className="mood-picker-subtitle">
            Choose your current state of mind. We will curate a personalised queue of video lectures,
            royalty-free study audio, e-books, and books that play automatically.
          </p>
        </div>

        {error && (
          <div className="auth-alert auth-alert-error" style={{ maxWidth: '600px', margin: '0 auto 24px' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div className="loading-state" style={{ minHeight: '300px' }}>
            <div className="spinner"></div>
            <p>Loading mood frequencies...</p>
          </div>
        ) : (
          <div className="mood-cards-grid">
            {moodList.map((mood) => {
              const isSelected = selectingId === mood.id;
              return (
                <div
                  key={mood.id}
                  className={`mood-3d-card ${isSelected ? 'loading-selection' : ''}`}
                  onClick={() => !selectingId && handleMoodSelect(mood)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (!selectingId) handleMoodSelect(mood);
                    }
                  }}
                  style={{
                    '--card-accent': mood.color || '#D5851F',
                  }}
                >
                  <div className="mood-card-inner">
                    <div className="mood-icon-wrapper" style={{ color: mood.color || '#D5851F' }}>
                      {renderMoodIcon(mood.icon, mood.name)}
                    </div>

                    <h2 className="mood-card-name">{mood.name}</h2>
                    <p className="mood-card-desc">{mood.description}</p>

                    <div className="mood-card-footer">
                      <span className="mood-action-btn">
                        {isSelected ? 'Loading Queue...' : 'Tune My Queue'} &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mood-skip-row">
          <Link to="/student" className="mood-skip-btn">
            Skip to Student Dashboard &rarr;
          </Link>
        </div>
      </main>

      <StudentBottomNav />
    </div>
  );
}
