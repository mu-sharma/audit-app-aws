// src/api/auditApi.js

export const getAuditTrail = async (patientId) => {
  // Simulated delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const dummyData = {
    P123: {
      patientId: "P123",
      patientName: "John Doe",
      createdDate: "2025-09-12T10:30:00Z",
      createdBy: "Dr. Smith",
      eventType: "Call Ended",
      patientRole: "Caller",
      audioDescription: "Discussion about medication dosage",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    }
  };

  return dummyData[patientId] || null;
};