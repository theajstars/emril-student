import { DateTimestampProps } from "..";

export interface QuestionOptionProps {
  label: string;
  value: string;
}

export interface QuestionProps {
  title: string;
  id: string;
  options: QuestionOptionProps[];
  answer: string[] | null; // ARRAY OF VALUES OF THE CORRECT OPTION
  type: "single" | "multiple";
}
interface QuestionAttemptProps {
  studentID: string;
  scores: number[];
}
export interface AssessmentProps {
  id: string;
  lessonID: string;
  title: string;
  courseID: string;
  questions: QuestionProps[];
  attempts: QuestionAttemptProps[];
  createdAt: DateTimestampProps;
  createdBy: string;
  updatedAt: DateTimestampProps;
  updatedBy: string;
  isActive: boolean;
}

export interface AttemptProps {
  id: string;
  assessmentID: string;
  studentID: string;
  date: DateTimestampProps;
  score: number;
}
