import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Meeting } from '../meeting';
import { Meeting as MeetingModel } from '../models/client.model';

@Component({
  selector: 'app-meeting-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './meeting-list.html',
  styleUrl: './meeting-list.css',
})
export class MeetingList implements OnInit {
  meetings: MeetingModel[] = [];

  constructor(private meetingService: Meeting) {}

  ngOnInit(): void {
    this.loadMeetings();
  }

  loadMeetings(): void {
    this.meetings = this.meetingService.getMeetings();
  }

  deleteMeeting(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this meeting?')) {
      this.meetingService.deleteMeeting(id);
      this.loadMeetings();
    }
  }
}