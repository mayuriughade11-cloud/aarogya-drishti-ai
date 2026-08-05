import { useMemo } from 'react';
import type { Patient } from '../types/health';
import { useLocalStorage } from './useLocalStorage';

const initialPatient: Patient = {
  id: '',
  name: '',
  age: 0,
  gender: 'Male',
  mobile: '',
  village: '',
  district: '',
  pinCode: '',
  existingConditions: [],
  consent: false,
  coordinates: undefined,
};

export function usePatient() {
  const [patient, setPatient] = useLocalStorage<Patient>(
    'aarogya-patient',
    initialPatient,
  );

  const patientReady = useMemo(() => patient?.name.length > 0 && patient.consent, [patient]);

  return { patient, setPatient, patientReady };
}
