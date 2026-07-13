import { StudioClass, ClassSlot } from './types';

export const STUDIO_CLASSES: StudioClass[] = [
  {
    id: 'by-ny-reformer-precision',
    name: 'Precision Reformer Grid',
    type: 'Pilates',
    instructor: 'Maya Lin',
    instructorBio: 'Maya specializes in contemporary reformer biomechanics, focus on structural alignment and core stability.',
    description: 'Work against spring resistance on the reformer to target deep stabilizer muscles. Builds skeletal alignment and improves core-to-extremity power transfer.',
    anatomicalFocus: 'Transverse abdominis, scapular depression, pelvis stability',
    duration: '60 min',
    level: 'All Levels',
    capacity: 8,
    room: 'SoHo Loft, NYC',
    price: 25
  },
  {
    id: 'by-ny-hybrid-flow',
    name: 'Mat Pilates & Vinyasa Hybrid',
    type: 'Yoga',
    instructor: 'Sienna Miller',
    instructorBio: 'Sienna combines classical Pilates sequencing with dynamic Vinyasa flow for structural symmetry and endurance.',
    description: 'No-equipment flow blending isometric holds of classical mat Pilates with fluid transitions of Vinyasa. Focuses on breathing rhythm and spatial awareness.',
    anatomicalFocus: 'Posterior chain, thoracic opening, pelvic alignment',
    duration: '60 min',
    level: 'Intermediate',
    capacity: 15,
    room: 'Brooklyn Rooftop, NYC',
    price: 25
  },
  {
    id: 'by-tx-reformer-athletic',
    name: 'Athletic Power Reformer',
    type: 'Pilates',
    instructor: 'Marcus Chen',
    instructorBio: 'Marcus has a background in kinesiology. He designs high-intensity reformer templates that balance strength with flexibility.',
    description: 'An advanced reformer routine with heavy spring loading and coordination sequences to build core endurance and muscular control.',
    anatomicalFocus: 'Posterior chain recruitment, hip extensors, stability under load',
    duration: '60 min',
    level: 'Advanced',
    capacity: 8,
    room: 'East Austin Studio, Austin',
    price: 25
  },
  {
    id: 'by-ca-classical-mat',
    name: 'Classical Mat Pilates',
    type: 'Pilates',
    instructor: 'Elara Voss',
    instructorBio: 'Elara is certified in classical Pilates and focuses on precise alignment, core control, and muscular longevity.',
    description: 'A disciplined session following Joseph Pilates’ original 34 exercises. Excellent for establishing a centered axis of alignment.',
    anatomicalFocus: 'Isometric core strength, hip flexor mobility, alignment boundaries',
    duration: '60 min',
    level: 'All Levels',
    capacity: 18,
    room: 'Venice Beach Loft, LA',
    price: 25
  },
  {
    id: 'by-fl-reformer-contemporary',
    name: 'Contemporary Reformer Pilates',
    type: 'Pilates',
    instructor: 'Zoe Brooks',
    instructorBio: 'Zoe designs creative contemporary Pilates sequences, emphasizing dynamic movement and joint decompression.',
    description: 'An athletic contemporary approach to Pilates reformer. Creative transitions that challenge coordination and local muscular stability.',
    anatomicalFocus: 'Joint decompression, multi-planar core stability, shoulder tracking',
    duration: '60 min',
    level: 'All Levels',
    capacity: 8,
    room: 'Wynwood Gallery Space, Miami',
    price: 25
  }
];

export const SCHEDULE_SLOTS: ClassSlot[] = [
  // New York City Slots
  {
    id: 'slot-ny-1',
    classId: 'by-ny-reformer-precision',
    day: 'Monday',
    time: '08:00 AM - 09:00 AM',
    availableSpots: 8,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  },
  {
    id: 'slot-ny-2',
    classId: 'by-ny-hybrid-flow',
    day: 'Wednesday',
    time: '05:30 PM - 06:30 PM',
    availableSpots: 15,
    spots: Array.from({ length: 15 }, (_, i) => i + 1)
  },
  {
    id: 'slot-ny-3',
    classId: 'by-ny-reformer-precision',
    day: 'Friday',
    time: '10:30 AM - 11:30 AM',
    availableSpots: 6,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  },

  // Austin Slots
  {
    id: 'slot-tx-1',
    classId: 'by-tx-reformer-athletic',
    day: 'Tuesday',
    time: '07:30 AM - 08:30 AM',
    availableSpots: 8,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  },
  {
    id: 'slot-tx-2',
    classId: 'by-tx-reformer-athletic',
    day: 'Thursday',
    time: '06:00 PM - 07:00 PM',
    availableSpots: 8,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  },

  // Los Angeles Slots
  {
    id: 'slot-ca-1',
    classId: 'by-ca-classical-mat',
    day: 'Tuesday',
    time: '09:00 AM - 10:00 AM',
    availableSpots: 18,
    spots: Array.from({ length: 18 }, (_, i) => i + 1)
  },
  {
    id: 'slot-ca-2',
    classId: 'by-ca-classical-mat',
    day: 'Saturday',
    time: '10:00 AM - 11:00 AM',
    availableSpots: 18,
    spots: Array.from({ length: 18 }, (_, i) => i + 1)
  },

  // Miami Slots
  {
    id: 'slot-fl-1',
    classId: 'by-fl-reformer-contemporary',
    day: 'Wednesday',
    time: '12:00 PM - 01:00 PM',
    availableSpots: 8,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  },
  {
    id: 'slot-fl-2',
    classId: 'by-fl-reformer-contemporary',
    day: 'Sunday',
    time: '04:00 PM - 05:00 PM',
    availableSpots: 8,
    spots: Array.from({ length: 8 }, (_, i) => i + 1)
  }
];
