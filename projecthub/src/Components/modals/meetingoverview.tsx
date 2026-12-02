import React from "react";
import "./meetingoverview.css"

export interface CalendarEvent {
    eventId: string;
    managerId: number;
    managerEmail: string;
    title: string;
    description: string;
    date: string;
    startTime: string;
    endTime: string;
    eventType: string;
    status: string;
    attendees: string[];
    location: string;
}

interface MeetingOverviewProps {
    meeting: CalendarEvent;
}

const Meetingoverview = ({ meeting }: MeetingOverviewProps) => {
    return (
        <div className="meeting-overview">
            <h2>{meeting.title}</h2>

            <p>{meeting.description}</p>

            <div>
                <label>Date</label>
                <span>{meeting.date}</span>
            </div>

            <div>
                <label>Time</label>
                <span>{meeting.startTime} - {meeting.endTime}</span>
            </div>

            <div>
                <label>Event Type</label>
                <span>{meeting.eventType}</span>
            </div>

            <div>
                <label>Status</label>
                <span>{meeting.status}</span>
            </div>

            <div>
                <label>Location</label>
                <span>{meeting.location}</span>
            </div>

            <div>
                <label>Manager</label>
                <span>{meeting.managerEmail}</span>
            </div>
        </div>
    );
};

export default Meetingoverview;