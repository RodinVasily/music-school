import {User} from "./user.model";

export interface Teacher {
  id: string;
  user: User;
  instrument: string;
  intro: string;
  yearsOfExperience: number;
}