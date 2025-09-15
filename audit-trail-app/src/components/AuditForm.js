import React, { useEffect, useState } from 'react';
import { getAuditTrail } from '../api/auditApi';

const AuditForm = ({ patientId = "P123", userRole = "auditor" }) => {
  const [auditData, setAuditData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAuditTrail(patientId);

      if (!data) {
        setAuditData(null);
      } else if (userRole !== "admin" && userRole !== "auditor") {
        setAccessDenied(true);
      } else {
        setAuditData(data);
      }

      setLoading(false);
    };

    fetchData();
  }, [patientId, userRole]);

  if (loading) return <p>Loading audit trail...</p>;
  if (accessDenied) return <p>Access denied. You do not have permission to view this data.</p>;
  if (!auditData) return <p>No audit data found for Patient ID: {patientId}</p>;

  return (
    <div className="audit-form">
      <h2>Audit Trail for {auditData.patientName}</h2>
      <p><strong>Patient ID:</strong> {auditData.patientId}</p>
      <p><strong>Created Date:</strong> {new Date(auditData.createdDate).toLocaleString()}</p>
      <p><strong>Created By:</strong> {auditData.createdBy}</p>
      <p><strong>Event Type:</strong> {auditData.eventType}</p>
      <p><strong>Patient Role:</strong> {auditData.patientRole}</p>
      <p><strong>Audio Description:</strong> {auditData.audioDescription}</p>

      {auditData.audioUrl ? (
        <audio controls>
          <source src={auditData.audioUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      ) : (
        <p>No audio available.</p>
      )}
    </div>
  );
};

export default AuditForm;