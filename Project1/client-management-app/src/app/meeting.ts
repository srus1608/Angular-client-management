import { Injectable } from '@angular/core';
import { Client as ClientModel, Meeting as MeetingModel } from './models/client.model';

@Injectable({
  providedIn: 'root'
})
export class Meeting {
  private meetings: MeetingModel[] = [];
  private nextId = 1;

  constructor() {
    // Sample data
    this.meetings = [
      {
        id: 1,
        clientName: 'John Doe',
        meetingDate: '2024-11-15',
        meetingTime: '10:00',
        agenda: 'Project Discussion',
        location: 'Office Conference Room'
      }
    ];
    this.nextId = 2;
  }

  getMeetings(): MeetingModel[] {
    return this.meetings;
  }

  getMeetingById(id: number): MeetingModel | undefined {
    return this.meetings.find(m => m.id === id);
  }

  addMeeting(meeting: MeetingModel): void {
    meeting.id = this.nextId++;
    this.meetings.push(meeting);
  }

  updateMeeting(meeting: MeetingModel): void {
    const index = this.meetings.findIndex(m => m.id === meeting.id);
    if (index !== -1) {
      this.meetings[index] = meeting;
    }
  }

  deleteMeeting(id: number): void {
    this.meetings = this.meetings.filter(m => m.id !== id);
  }
}