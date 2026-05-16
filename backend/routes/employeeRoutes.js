import express from 'express';
import { db } from '../config/firebase.js';

const router = express.Router();
const collectionName = 'employees';

// Helper to validate incoming data since we removed Mongoose
const validateEmployee = (data) => {
  const errors = [];
  if (!data.empId) errors.push('Employee ID is required');
  if (!data.name) errors.push('Name is required');
  if (!data.email) errors.push('Email is required');
  if (!data.phone) errors.push('Phone is required');
  if (!data.department) errors.push('Department is required');
  if (!data.designation) errors.push('Designation is required');
  if (!data.salary) errors.push('Salary is required');
  if (!data.dateOfJoining) errors.push('Date of Joining is required');
  return errors;
};

// CREATE
router.post('/', async (req, res) => {
  try {
    const errors = validateEmployee(req.body);
    if (errors.length > 0) return res.status(400).json({ message: errors.join(', ') });

    if (!db) return res.status(500).json({ message: 'Firebase Database not initialized. Please add serviceAccountKey.json.' });

    // Check for duplicate empId
    const snapshot = await db.collection(collectionName).where('empId', '==', req.body.empId).get();
    if (!snapshot.empty) {
      return res.status(400).json({ message: 'Employee ID already exists' });
    }

    const docRef = await db.collection(collectionName).add({
      ...req.body,
      createdAt: new Date().toISOString()
    });

    const newDoc = await docRef.get();
    res.status(201).json({ _id: newDoc.id, ...newDoc.data() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ (ALL)
router.get('/', async (req, res) => {
  try {
    if (!db) return res.status(200).json([]);
    const snapshot = await db.collection(collectionName).orderBy('createdAt', 'desc').get();
    const employees = [];
    snapshot.forEach(doc => {
      employees.push({ _id: doc.id, ...doc.data() });
    });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ (ONE)
router.get('/:id', async (req, res) => {
  try {
    if (!db) return res.status(404).json({ message: 'Database not initialized' });
    const doc = await db.collection(collectionName).doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ message: 'Employee not found' });
    
    res.json({ _id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ message: 'Database not initialized' });
    
    const docRef = db.collection(collectionName).doc(req.params.id);
    const doc = await docRef.get();
    if (!doc.exists) return res.status(404).json({ message: 'Employee not found' });

    await docRef.update(req.body);
    const updatedDoc = await docRef.get();
    
    res.json({ _id: updatedDoc.id, ...updatedDoc.data() });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    if (!db) return res.status(500).json({ message: 'Database not initialized' });
    
    const docRef = db.collection(collectionName).doc(req.params.id);
    const doc = await docRef.get();
    if (!doc.exists) return res.status(404).json({ message: 'Employee not found' });

    await docRef.delete();
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
