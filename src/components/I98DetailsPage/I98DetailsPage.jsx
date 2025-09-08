import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { format } from "date-fns";
import "./I98DetailsPage.css";

export default function I98Details() {
  const location = useLocation();
  const {
    citizenship = "",
    passportNumber = "",
    dateOfBirth = "",
    firstName = "",
    lastName = "",
    linkedInData,
  } = location.state || {};

  const [li, setLi] = useState({ name: "", email: "", picture: "" });
  const [formData, setFormData] = useState({
    i98Number: "",
    issueDate: "",
    expiryDate: "",
    classOfAdmission: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [xchkrId, setXchkrId] = useState("");
  const [saveError, setSaveError] = useState("");

  const safeFormat = (val) => {
    if (!val) return "";
    const d = new Date(val);
    return isNaN(d.getTime()) ? "" : format(d, "yyyy-MM-dd");
  };

  useEffect(() => {
    // hydrate LinkedIn block
    if (linkedInData && (linkedInData.name || linkedInData.email || linkedInData.picture)) {
      setLi({
        name: linkedInData.name || "",
        email: linkedInData.email || "",
        picture: linkedInData.picture || "",
      });
    } else {
      try {
        const raw = localStorage.getItem("li_profile");
        if (raw) {
          const parsed = JSON.parse(raw);
          setLi({ name: parsed?.name || "", email: parsed?.email || "", picture: parsed?.picture || "" });
        }
      } catch {}
    }

    // fetch I-94 (for I-98 view)
    const payload = { firstName, lastName, dateOfBirth, passportNumber, citizenship };

    fetch("https://xchkr-server.vercel.app/api/i94", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          i98Number: data.record || "",
          issueDate: safeFormat(data.arrival),
          expiryDate: safeFormat(data.admitUntil),
          classOfAdmission: data.classOfAdmission || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch I-98 details:", err);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    setXchkrId("");
    try {
      const res = await fetch("https://xchkr-server.vercel.app/api/xchkr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          dateOfBirth: safeFormat(dateOfBirth),
          passportNumber,
          citizenship,
          i98Number: formData.i98Number,
          issueDate: formData.issueDate,
          expiryDate: formData.expiryDate,
          classOfAdmission: formData.classOfAdmission,
          linkedInName: li.name,
          linkedInEmail: li.email,
          linkedInPicture: li.picture,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to save record");
      setXchkrId(data.xchkrId || "");
    } catch (e) {
      console.error("Save error:", e);
      setSaveError(e.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="i98-container">
        <div className="i98-grid">
          <div className="i98-card">Loading I-98…</div>
          <div className="li-card">
            <h2 className="li-title">LinkedIn</h2>
            {(li.name || li.email || li.picture) ? (
              <div className="li-content">
                {li.picture ? (
                  <img className="li-avatar" src={li.picture} alt={li.name} />
                ) : (
                  <div className="li-avatar-fallback">{(li.name || "U").charAt(0).toUpperCase()}</div>
                )}
                <div className="li-details">
                  <div className="li-name">{li.name}</div>
                  <div className="li-email">{li.email}</div>
                </div>
              </div>
            ) : (
              <div className="li-empty">No LinkedIn details imported.</div>
            )}
          </div>
        </div>
        <div className="i98-footer">
          <button
            type="button"
            className="i98-submit-button"
            onClick={handleSave}
            disabled={saving}
            aria-busy={saving}
          >
            {saving ? 'Saving…' : 'Submit'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="i98-container">
      <div className="i98-grid">
        {/* Left: I-98 (and personal) details displayed as read-only fields (not inputs) */}
        <div className="i98-card">
          <h1 className="i98-title">I-98 Details</h1>

          <div className="field-row"><span className="field-label">First Name</span><span className="field-value">{firstName || "-"}</span></div>
          <div className="field-row"><span className="field-label">Last Name</span><span className="field-value">{lastName || "-"}</span></div>
          <div className="field-row"><span className="field-label">Date of Birth</span><span className="field-value">{safeFormat(dateOfBirth) || "-"}</span></div>
          <div className="field-row"><span className="field-label">Passport Number</span><span className="field-value">{passportNumber || "-"}</span></div>
          <div className="field-row"><span className="field-label">Citizenship</span><span className="field-value">{citizenship || "-"}</span></div>

          <div className="divider" />

          <div className="field-row"><span className="field-label">I-98 Number</span><span className="field-value">{formData.i98Number || "-"}</span></div>
          <div className="field-row"><span className="field-label">Issue Date</span><span className="field-value">{formData.issueDate || "-"}</span></div>
          <div className="field-row"><span className="field-label">Expiry Date</span><span className="field-value">{formData.expiryDate || "-"}</span></div>
          <div className="field-row"><span className="field-label">Class of Admission</span><span className="field-value">{formData.classOfAdmission || "-"}</span></div>
        </div>

        {/* Right: LinkedIn Details */}
        <div className="li-card">
          <h2 className="li-title">LinkedIn</h2>
          {(li.name || li.email || li.picture) ? (
            <div className="li-content">
              {li.picture ? (
                <img className="li-avatar" src={li.picture} alt={li.name} />
              ) : (
                <div className="li-avatar-fallback">{(li.name || "U").charAt(0).toUpperCase()}</div>
              )}
              <div className="li-details">
                <div className="li-name">{li.name}</div>
                <div className="li-email">{li.email}</div>
              </div>
            </div>
          ) : (
            <div className="li-empty">No LinkedIn details imported.</div>
          )}
        </div>
      </div>

      {/* Footer submit aligned to the end of the page */}
      <div className="i98-footer">
        <button
          type="button"
          className="i98-submit-button"
          onClick={handleSave}
          disabled={saving}
          aria-busy={saving}
        >
          {saving ? 'Saving…' : 'Submit'}
        </button>
        {xchkrId && (
          <div className="i98-success">Successfully saved with XCHK ID: <strong>{xchkrId}</strong></div>
        )}
        {saveError && <div className="i98-error">{saveError}</div>}
      </div>
    </div>
  );
}
