import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Meeting } from '../meeting';
import { Meeting as MeetingModel } from '../models/client.model';

@Component({
  selector: 'app-add-meeting',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-meeting.html',
  styleUrl: './add-meeting.css',
})
export class AddMeeting {
  meeting: MeetingModel = {
    clientName: '',
    meetingDate: '',
    meetingTime: '',
    agenda: '',
    location: ''
  };

  constructor(
    private meetingService: Meeting,
    private router: Router
  ) {}

  onSubmit(): void {
    if (this.meeting.clientName && this.meeting.meetingDate && this.meeting.meetingTime) {
      this.meetingService.addMeeting(this.meeting);
      alert('Meeting scheduled successfully!');
      this.router.navigate(['/meetings']);
    } else {
      alert('Please fill all required fields!');
    }
  }

  onCancel(): void {
    this.router.navigate(['/meetings']);
  }
}