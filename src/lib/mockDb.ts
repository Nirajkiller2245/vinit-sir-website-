export interface PatientRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dob: string;
  condition: string;
  imageUrl?: string;
  createdAt: string;
  status?: 'New' | 'Follow-up' | 'Resolved';
}

const STORAGE_KEY = 'patients_db';

export const mockDb = {
  getPatients: (): PatientRecord[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    
    // Seed with dummy data for the modern dashboard
    const dummyData: PatientRecord[] = [
      { id: '1', fullName: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', dob: '1980-05-12', condition: 'Type 2 Diabetes', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), status: 'New' },
      { id: '2', fullName: 'Jane Smith', email: 'jane.smith@gmail.com', phone: '+91 9123456789', dob: '1992-08-23', condition: 'Hypertension', createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(), status: 'Follow-up' },
      { id: '3', fullName: 'Raj Kumar', email: 'raj@outlook.com', phone: '+91 9988776655', dob: '1975-11-03', condition: 'Thyroid', createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), status: 'Resolved' },
      { id: '4', fullName: 'Priya Sharma', email: 'priya.s@yahoo.com', phone: '+91 9876123450', dob: '1988-02-15', condition: 'PCOS', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), status: 'New' },
      { id: '5', fullName: 'Amit Patel', email: 'amit.patel@gmail.com', phone: '+91 9900112233', dob: '1965-09-30', condition: 'Obesity', createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), status: 'Follow-up' },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dummyData));
    return dummyData;
  },
  
  addPatient: (patient: Omit<PatientRecord, 'id' | 'createdAt'>): PatientRecord => {
    const newRecord: PatientRecord = {
      ...patient,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'New',
    };
    
    const patients = mockDb.getPatients();
    patients.push(newRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
    return newRecord;
  },

  clearPatients: () => {
    localStorage.removeItem(STORAGE_KEY);
  }
};
