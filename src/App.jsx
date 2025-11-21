import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useCopyToClipboard } from "./hooks/useCopyToClipboard.js";
import { shortenUrl } from "./services/api.js";
import { UrlInput } from "./components/features/UrlInput.jsx";
import './App.css'

function App() {
  const [shortenedUrl, setShortenedUrl] = useState(null);
  const [error, setError] = useState(null);
  const { isCopied, copyToClipboard } = useCopyToClipboard(2000);

  const handleUrlSubmit = async (url) => {
      try {
          setError(null);

          console.log("Submitting URL:", url);
          const response = await shortenUrl(url);

          setShortenedUrl({
            originalUrl: response.originalUrl || url,
            shortUrl: response.shortUrl,
            shortCode: response.shortCode,
          });
      } catch (error) {
          setError("An error occurred on url short. Please try again");
          console.error("Error:", error);
      }
  };

  const handleCopy = () => {
    if (shortenedUrl?.shortUrl) {
      copyToClipboard(shortenedUrl.shortUrl);
    }
  };

  return (
      <div className="app">
        {/* Pure CSS Grid Container */}
        <div className="pure-g">
          <div className="pure-u-1 pure-u-md-22-24 pure-u-lg-18-24 center-container">

            <header className="header">
              <h1 className="title">
                <span className="gradient-text">URL Shortener</span>
              </h1>
              <p className="subtitle">
                Simple url shortener
              </p>
            </header>

            <main className="main">
              <UrlInput onSubmit={handleUrlSubmit} />

              {error && (
                  <div className="alert alert-error" role="alert">
                    {error}
                  </div>
              )}

              {shortenedUrl && (
                  <div className="result-card">
                    <h2 className="result-title">Your short url is: </h2>

                    {/* Pure CSS Grid for URL display */}
                    <div className="pure-g url-display-grid">
                      <div className="pure-u-1 pure-u-md-16-24">
                        <a
                            href={shortenedUrl.shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="short-url"
                        >
                          {shortenedUrl.shortUrl}
                        </a>
                      </div>
                      <div className="pure-u-1 pure-u-md-8-24">
                        <button
                            onClick={handleCopy}
                            className={`pure-button copy-button ${isCopied ? 'copied' : ''}`}
                            aria-label={isCopied ? 'Copied!' : 'Copy link'}
                        >
                          {isCopied ? (
                              <>
                                <span className="checkmark">✓</span>
                                <span>Copied!</span>
                              </>
                          ) : (
                              <>
                                <span>📋</span>
                                <span>Copy</span>
                              </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="original-url">
                      <span className="label">Original url:</span>
                      <span className="url-text">{shortenedUrl.originalUrl}</span>
                    </div>
                  </div>
              )}
            </main>

            <footer className="footer">
              <p>Создано с ❤️ для сокращения ссылок</p>
            </footer>

          </div>
        </div>
      </div>
  );
}

export default App

