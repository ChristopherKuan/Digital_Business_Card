// https://christopherkuan.github.io/Digital_Business_Card/

// everytime change something "commit (below 4)" then run "npm run deploy" twice
// git checkout main
// git add .
// git commit -m "Upload complete"
// git push origin main
import { useState } from 'react'
import './App.css'
import resume from './resume.pdf'

function App() {
  const [showEmailPopup, setShowEmailPopup] = useState(false)

  return (
    <div className="App">
      <div>
        <img src="./ProfilePic.png" className="pic" alt="profile pic" />
      </div>

      <h1 className="name">Kuan Jun Hao</h1>

      <p className="description">
        PhD candidate at Monash University Malaysia
      </p>

      <p className="description">
        Electric Vehicle Routing | Optimization | Quantum Computing
      </p>

      <div className="table">
        <table>
          <tbody>
            <tr>
              <td>
                <a
                  href="https://linkedin.com/in/christopher-kuan-9b9a55260"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  <img src="./linkedin.png" className="logo" alt="LinkedIn" />
                </a>
              </td>

              <td className="td_detail">
                <a
                  href="https://linkedin.com/in/christopher-kuan-9b9a55260"
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  LinkedIn Profile
                </a>
              </td>

              <td>
                <a href="https://wa.me/60124983633" target="_blank" rel="noreferrer"
                style={{ color: "white", textDecoration: "none" }}>
                  <img src="./whatsapp.png" className="logo" alt="Whatsapp" />
                </a>
              </td>

              <td className="td_detail">
                <a href="https://wa.me/60124983633" target="_blank" rel="noreferrer"
                style={{ color: "white", textDecoration: "none" }}>
                  Whatsapp Me
                </a>
              </td>
            </tr>

            <tr>
              <td>
                <button
                  className="email-trigger"
                  onClick={() => setShowEmailPopup(true)}
                >
                  <img src="./email.png" className="logo" alt="Email" />
                </button>
              </td>

              <td className="td_detail">
                <button
                  className="email-trigger"
                  onClick={() => setShowEmailPopup(true)}
                >
                  Email Me
                </button>
              </td>

              <td>
                <a href={resume} target="_blank" rel="noreferrer"
                style={{ color: "white", textDecoration: "none" }}>
                  <img src="./resume.png" className="logo" alt="Resume" />
                </a>
              </td>

              <td className="td_detail">
                <a href={resume} target="_blank" rel="noreferrer"
                style={{ color: "white", textDecoration: "none" }}>
                  Resume
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Email Popup */}
      {showEmailPopup && (
        <div
          className="modal-overlay"
          onClick={() => setShowEmailPopup(false)}
        >
          <div
            className="email-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowEmailPopup(false)}
            >
              &times;
            </button>

            <h2>Get in Touch</h2>
            <p>Choose an email address to contact me.</p>

            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=christopherkuan123@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              >
              Personal Email
            </a>

            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jun.kuan@monash.edu"
              target="_blank"
              rel="noopener noreferrer"
              >
              Monash Email
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default App