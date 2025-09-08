import React, { useState, useEffect } from "react";
import { Linkedin, CheckCircle } from "lucide-react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import "./RegistrationForm.css";

export default function CandidateVerificationForm() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    passportNumber: "",
    countryOfBirth: ""
  });
  const [linkedIn, setLinkedIn] = useState({ name: '', email: '', picture: '' });
  const [validationResult, setValidationResult] = useState(null);
  const [showImportBanner, setShowImportBanner] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const name = params.get('name') || '';
    const email = params.get('email') || '';
    const picture = params.get('picture') || '';

    if (name || email || picture) {
      setLinkedIn({ name, email, picture });
      // Optional: persist minimal info for later renders
      try { localStorage.setItem('li_profile', JSON.stringify({ name, email, picture })); } catch {}
      setShowImportBanner(true);
      setTimeout(() => setShowImportBanner(false), 4000);
      // Clean the URL
      window.history.replaceState({}, document.title, window.location.pathname);
    } else {
      // Try to hydrate from localStorage if available
      try {
        const raw = localStorage.getItem('li_profile');
        if (raw) {
          const parsed = JSON.parse(raw);
          setLinkedIn(parsed);
          setFormData(prev => ({ ...prev, fullName: prev.fullName || parsed.name || '' }));
        }
      } catch {}
    }
  }, [location.search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    navigate('/i98-details',{
      state: {
        citizenship: formData.countryOfBirth,
        passportNumber: formData.passportNumber,
        dateOfBirth: formData.dateOfBirth,
        firstName: formData.firstName,
        lastName: formData.lastName,
        linkedInData: linkedIn
      }
    });
    setValidationResult("Your information has been submitted.");
  };

  const handleLinkedInConnect = () => {
    window.location.href = 'https://xchkr-server.vercel.app/auth/linkedin';
  };

  return (
    <div className="registration-container">
      <div className="registration-card">
        <h1 className="registration-title">Candidate Verification</h1>
        <p className="registration-subtitle">
          Please enter your information to begin the verification process.
        </p>
        {showImportBanner && (
          <div className="alertSuccess" role="status" aria-live="polite">
            <CheckCircle size={18} />
            <span className="alertText">LinkedIn details imported successfully.</span>
            <button type="button" className="alertClose" onClick={() => setShowImportBanner(false)} aria-label="Close">×</button>
          </div>
        )}

        {(linkedIn.name || linkedIn.email) && (
          <div className="liCard">
            <div className="liRow">
              {linkedIn.picture ? (
                <img className="liAvatar" src={linkedIn.picture} alt={linkedIn.name} />
              ) : (
                <div className="liAvatarFallback">{(linkedIn.name || 'U').charAt(0).toUpperCase()}</div>
              )}
              <div>
                <div className="liName">{linkedIn.name}</div>
                <div className="liEmail">{linkedIn.email}</div>
              </div>
            </div>
            <div className="liNote">LinkedIn connected. You can edit the fields below.</div>
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="registration-form-group">
            <label htmlFor="firstName" className="registration-label">
              First Name
            </label>
            <Input
              id="firstName"
              name="firstName"
              type="text"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div>
          <div className="registration-form-group">
            <label htmlFor="lastName" className="registration-label">
              Last Name
            </label>
            <Input
              id="lastName"
              name="lastName"
              type="text"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div>

          <div className="registration-form-group">
            <label htmlFor="dateOfBirth" className="registration-label">
              Date of Birth
            </label>
            <Input
              id="dateOfBirth"
              name="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div>

          <div className="registration-form-group">
            <label htmlFor="passportNumber" className="registration-label">
              Passport Number
            </label>
            <Input
              id="passportNumber"
              name="passportNumber"
              type="text"
              value={formData.passportNumber}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div>

          <div className="registration-form-group">
            <label htmlFor="countryOfBirth" className="registration-label">
              Country of Birth
            </label>
            <Input
              id="countryOfBirth"
              name="countryOfBirth"
              type="text"
              value={formData.countryOfBirth}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div>

          {/* <div className="registration-form-group">
            <label htmlFor="driversLicenseNumber" className="registration-label">
              Driver’s License Number
            </label>
            <Input
              id="driversLicenseNumber"
              name="driversLicenseNumber"
              type="text"
              value={formData.driversLicenseNumber}
              onChange={handleChange}
              required
              className="registration-input"
            />
          </div> */}

          <div className="registration-linkedin-container">
            <span className="registration-label">LinkedIn Profile</span>
            <Button variant="outline" onClick={handleLinkedInConnect} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Linkedin size={16} /> Connect to LinkedIn
            </Button>
          </div>

          <button type="submit" className="registration-submit-button">
            Submit
          </button>
        </form>

        {validationResult && (
          <p className="registration-success-message">
            {validationResult}
          </p>
        )}
        {/* <div style={{ display: "flex", justifyContent: "center", marginTop: "2rem" }}>
          <button
            className="registration-submit-button"
            onClick={() => navigate("/i98-details")}
            type="button"
          >
            Validate I-98 Details
          </button>
        </div> */}
      </div>
    </div>
  );
}