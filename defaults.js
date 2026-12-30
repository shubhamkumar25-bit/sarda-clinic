// Clinic ki shuruaati jaankari. Panel > Settings se badlein; yahan badalne ki zaroorat nahi.
export const DEFAULTS = {
  name: { hi: 'सारदा स्पेशलिटी क्लिनिक', en: 'Sarda Speciality Clinic', mr: 'सारदा स्पेशालिटी क्लिनिक' },
  address: { hi: '', en: '', mr: '' },
  mapUrl: '',
  regNo: '71195-A',
  whatsapp: '7276309196',
  notice: { hi: '', en: '', mr: '' },
  hours: { mStart: '09:00', mEnd: '12:00', eStart: '15:00', eEnd: '21:00' },
  closedDays: [], // 0 = Sunday ... 6 = Saturday
  doctors: [
    { id: 'prashant', name: { hi: 'डॉ. प्रशांत बी. पाटोळे', en: 'Dr. Prashant B. Patole', mr: 'डॉ. प्रशांत बी. पाटोळे' }, degree: 'BAMS, FIAR, PGDEMS', mobile: '7276309196', reg: '', photo: '' },
    { id: 'rani', name: { hi: 'डॉ. रानी पी. पाटोळे', en: 'Dr. Rani P. Patole', mr: 'डॉ. राणी पी. पाटोळे' }, degree: 'BHMS, CCMP', mobile: '8668266947', reg: '', photo: '' }
  ]
};
