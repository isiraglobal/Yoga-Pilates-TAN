export type ClassType = 'Yoga' | 'Pilates' | 'Intensive';
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface StudioClass {
  id: string;
  name: string;
  type: ClassType;
  instructor: string;
  instructorBio: string;
  description: string;
  anatomicalFocus: string; // e.g. "Spinal traction & pelvic alignment"
  duration: string;
  level: 'All Levels' | 'Intermediate' | 'Advanced';
  capacity: number;
  room: string;
  price: number;
}

export interface ClassSlot {
  id: string;
  classId: string;
  day: DayOfWeek;
  time: string; // e.g. "08:00 AM - 09:15 AM"
  availableSpots: number;
  spots: number[]; // specific reformer numbers or spots (e.g. [1, 2, 3, 4, 5, 6, 7, 8])
}

export interface Booking {
  id: string;
  slotId: string;
  className: string;
  instructor: string;
  type: ClassType;
  day: DayOfWeek;
  time: string;
  room: string;
  spotNumber?: number; // e.g. Reformer #4
  userName: string;
  userEmail: string;
  userPhone: string;
  notes?: string;
  createdAt: string;
}

export interface InstructorApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  instagram: string;
  style: string;
  availability: string[];
  preferredLocation: string;
  whyDoYouTeach: string;
  headshotName?: string;
  agreed: boolean;
  createdAt: string;
}

export interface VenueReferral {
  id: string;
  venueName: string;
  address: string;
  contactName: string;
  contactPhoneOrEmail: string;
  hourlyRate: number;
  availability: string;
  photos: string[];
  referrerName: string;
  referrerEmail: string;
  createdAt: string;
}

export interface CrewApplication {
  id: string;
  fullName: string;
  phone: string;
  availability: string;
  experience: string;
  createdAt: string;
}

