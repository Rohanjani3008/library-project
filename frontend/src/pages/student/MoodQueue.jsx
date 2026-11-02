import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import StudentBottomNav from '../../components/StudentBottomNav';
import api from '../../api/client';

export default function MoodQueue() {
  const [queueData, setQueueData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [loading, setLoading] = useState(true);
  const audioRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadQueue();
  }, []);

  const loadQueue = async () => {
    try {
      const cached = sessionStorage.getItem('currentMoodQueue');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.queue?.length > 0) {
          setQueueData(parsed);
          setLoading(false);
          return;
        }
      }

      // If no cached queue, load default mood queue
      const res = await api.post('/api/moods/select/', { mood: 'Motivated' });
      setQueueData(res.data);
      sessionStorage.setItem('currentMoodQueue', JSON.stringify(res.data));
    } catch (err) {
      console.error('Failed to load queue:', err);
    } finally {
      setLoading(false);
    }
  };

  const queue = queueData?.queue || [];
  const currentItem = queue[currentIndex] || null;
  const mood = queueData?.mood || {};

  // Handlers for Next and Previous
  const handleNext = () => {
    if (currentIndex < queue.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleSelectIndex = (index) => {
    setCurrentIndex(index);
  };

  // When audio finishes, advance to next item automatically
  const handleAudioEnded = () => {
    if (autoplay) {
      handleNext();
    }
  };

  // YouTube Iframe message listener for onStateChange = 0 (ENDED)
  useEffect(() => {
    const handleMessage = (event) => {
      try {
        if (typeof event.data === 'string') {
          const data = JSON.parse(event.data);
          // YouTube postMessage event 0 means video ended
          if (data.event === 'onStateChange' && data.info === 0) {
            if (autoplay) {
              handleNext();
            }
          }
        }
      } catch {
        // non-json postMessages from extensions
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [currentIndex, queue.length, autoplay]);

  if (loading) {
    return (
      <div className="dashboard-layout with-bottom-nav">
        <Navbar />
        <main className="dashboard-content">
          <div className="loading-state" style={{ minHeight: '400px' }}>
            <div className="spinner"></div>
            <p>Preparing your personalized study queue...</p>
          </div>
        </main>
        <StudentBottomNav />
      </div>
    );
  }

  if (!currentItem) {
    return (
      <div className="dashboard-layout with-bottom-nav">
        <Navbar />
        <main className="dashboard-content">
          <div className="empty-state-card" style={{ maxWidth: '500px', margin: '40px auto' }}>
            <h2>No Queue Available</h2>
            <p>Please select a mood to generate an auto queue.</p>
            <Link to="/student/mood" className="btn btn-primary" style={{ marginTop: '16px' }}>
              Choose a Mood
            </Link>
          </div>
        </main>
        <StudentBottomNav />
      </div>
    );
  }

  return (
    <div className="dashboard-layout with-bottom-nav">
      <Navbar />

      <main className="dashboard-content mood-queue-page">
        {/* Top Header Row with Mood Badge & Controls */}
        <div className="mood-queue-header">
          <div className="mood-queue-title-group">
            <span
              className="mood-pill-badge"
              style={{ backgroundColor: mood.color || '#D5851F' }}
            >
              Current Mood: {mood.name || 'Motivated'}
            </span>
            <h1 className="mood-queue-heading">Mood Auto Queue</h1>
            <p className="mood-queue-sub">
              Item {currentIndex + 1} of {queue.length} &bull; Autoplay next is{' '}
              <strong>{autoplay ? 'ON' : 'OFF'}</strong>
            </p>
          </div>

          <div className="mood-queue-actions">
            <button
              type="button"
              className={`btn btn-sm ${autoplay ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setAutoplay(!autoplay)}
              title="Toggle automatic advance when media finishes"
            >
              Autoplay Next: {autoplay ? 'ON' : 'OFF'}
            </button>

            <Link to="/student/mood" className="btn btn-sm btn-outline">
              Change Mood
            </Link>

            <Link to="/student" className="btn btn-sm btn-secondary">
              Dashboard
            </Link>
          </div>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="mood-queue-grid">
          {/* Main Media Player / Content Area */}
          <section className="mood-player-card">
            <div className="mood-player-container">
              {/* VIDEO PLAYER */}
              {currentItem.item_type === 'video' && currentItem.youtube_id && (
                <div className="mood-video-wrapper">
                  <iframe
                    key={currentItem.youtube_id}
                    className="mood-video-iframe"
                    src={`https://www.youtube.com/embed/${currentItem.youtube_id}?autoplay=1&enablejsapi=1&origin=${window.location.origin}`}
                    title={currentItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {/* AUDIO PLAYER */}
              {currentItem.item_type === 'audio' && (
                <div className="mood-audio-wrapper">
                  <div className="mood-audio-art">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  </div>
                  <h3 className="mood-audio-title">{currentItem.title}</h3>
                  <p className="mood-audio-desc">{currentItem.description}</p>

                  <audio
                    ref={audioRef}
                    key={currentItem.audio_url}
                    src={currentItem.audio_url}
                    controls
                    autoPlay
                    onEnded={handleAudioEnded}
                    className="mood-native-audio"
                  >
                    Your browser does not support the audio element.
                  </audio>
                </div>
              )}

              {/* E-BOOK / NOTES VIEWER */}
              {(currentItem.item_type === 'ebook' || currentItem.item_type === 'notes') && (
                <div className="mood-doc-wrapper">
                  <div className="mood-doc-icon">
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                  </div>
                  <span className="type-chip">{currentItem.type_label}</span>
                  <h2 className="mood-doc-title">{currentItem.title}</h2>
                  <p className="mood-doc-subject">{currentItem.subject}</p>
                  <p className="mood-doc-desc">{currentItem.description}</p>

                  <div className="mood-doc-actions">
                    {currentItem.file_url ? (
                      <a
                        href={currentItem.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        Open Digital Reader / PDF &rarr;
                      </a>
                    ) : (
                      <Link to="/student/resources" className="btn btn-primary">
                        Browse Digital Library &rarr;
                      </Link>
                    )}
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleNext}
                    >
                      Done Reading &bull; Next &rarr;
                    </button>
                  </div>
                </div>
              )}

              {/* PHYSICAL BOOK CARD */}
              {currentItem.item_type === 'book' && (
                <div className="mood-book-wrapper">
                  <div className="mood-book-badge">Library Shelf Item</div>
                  <h2 className="mood-book-title">{currentItem.title}</h2>
                  <p className="mood-book-author">By {currentItem.author}</p>
                  <p className="mood-book-desc">{currentItem.description}</p>

                  <div className="mood-book-meta-box">
                    <div className="meta-pill">
                      <span>Code:</span> <strong>{currentItem.book_code || 'LIB-000000'}</strong>
                    </div>
                    <div className="meta-pill">
                      <span>Subject:</span> <strong>{currentItem.subject}</strong>
                    </div>
                    <div className="meta-pill">
                      <span>Status:</span>{' '}
                      <strong style={{ color: currentItem.available_copies > 0 ? 'var(--sage-light)' : 'var(--amber)' }}>
                        {currentItem.available_copies > 0
                          ? `${currentItem.available_copies} Copies Available`
                          : 'Reserved'}
                      </strong>
                    </div>
                  </div>

                  <div className="mood-book-actions">
                    <Link
                      to={`/books/${currentItem.source_id}`}
                      className="btn btn-primary"
                    >
                      View Book Shelf &amp; QR &rarr;
                    </Link>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleNext}
                    >
                      Skip to Next Item &rarr;
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Media Information Footer */}
            <div className="mood-player-meta">
              <div className="meta-info-left">
                <span className="queue-type-indicator">{currentItem.type_label}</span>
                <h2 className="meta-title">{currentItem.title}</h2>
                <p className="meta-author">{currentItem.author || currentItem.subject}</p>
              </div>

              {/* Navigation Playback Controls */}
              <div className="queue-nav-controls">
                <button
                  type="button"
                  className="btn btn-secondary btn-icon"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous item"
                >
                  &larr; Previous
                </button>

                <span className="queue-counter">
                  {currentIndex + 1} / {queue.length}
                </span>

                <button
                  type="button"
                  className="btn btn-primary btn-icon"
                  onClick={handleNext}
                  disabled={currentIndex >= queue.length - 1}
                  aria-label="Next item"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </section>

          {/* Up Next List Sidebar */}
          <aside className="mood-upnext-panel">
            <div className="upnext-header">
              <h3 className="upnext-title">Up Next in Queue</h3>
              <span className="upnext-count">{queue.length - (currentIndex + 1)} remaining</span>
            </div>

            <div className="upnext-list">
              {queue.map((item, idx) => {
                const isActive = idx === currentIndex;
                const isPassed = idx < currentIndex;
                return (
                  <div
                    key={item.id || idx}
                    className={`upnext-item ${isActive ? 'active' : ''} ${isPassed ? 'passed' : ''}`}
                    onClick={() => handleSelectIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectIndex(idx);
                      }
                    }}
                  >
                    <div className="upnext-thumb-box">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="upnext-thumb"
                        />
                      ) : (
                        <div className="upnext-thumb-fallback">
                          <span>{idx + 1}</span>
                        </div>
                      )}
                      {isActive && (
                        <div className="upnext-now-playing-badge">
                          Now
                        </div>
                      )}
                    </div>

                    <div className="upnext-details">
                      <span className="upnext-type-chip">{item.type_label}</span>
                      <h4 className="upnext-item-title">{item.title}</h4>
                      <p className="upnext-item-sub">{item.subject || item.author}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </main>

      <StudentBottomNav />
    </div>
  );
}
