
import { useState } from "react";
import { getmanagermeetings } from "../../CustomCodes/UserChecks";
import Meetingoverview from "../modals/meetingoverview";
import "./Calendar.css";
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
const Calendar = () => {
    const months = [
        { month: "January", days: 31 },
        { month: "February", days: 28 },
        { month: "March", days: 31 },
        { month: "April", days: 30 },
        { month: "May", days: 31 },
        { month: "June", days: 30 },
        { month: "July", days: 31 },
        { month: "August", days: 31 },
        { month: "September", days: 30 },
        { month: "October", days: 31 },
        { month: "November", days: 30 },
        { month: "December", days: 31 }
    ];


    const currentmonthname = months.filter(
        (ele, index) => index === new Date().getMonth()
    );

    const [monthinfo, currentmonthinfo] = useState(currentmonthname[0]);

    const getmanagermeetingsret = getmanagermeetings("rahul@projecthub.com");
    const [meetings, setmeetings] = useState(getmanagermeetingsret);

    const [showoverview, setshowoverview] = useState(false);
    const [Selectedmeeting, setSelectedmeeting] = useState<CalendarEvent | null>(null);

    const createdays = Array.from(
        { length: monthinfo.days },
        (_, index) => index + 1
    );

    const getDayName = (day: number) => {
        switch (day) {
            case 0: return "Sunday";
            case 1: return "Monday";
            case 2: return "Tuesday";
            case 3: return "Wednesday";
            case 4: return "Thursday";
            case 5: return "Friday";
            case 6: return "Saturday";
            default: return "Invalid Day";
        }
    };

    const getDay = (Dat: number, month: number) => {
        const d = new Date(`2026-${month}-${Dat}`);
        const day = getDayName(d.getDay());
        return day;
    };

    const d = new Date().getDate();

    const Selecmeeting = (meeting: CalendarEvent): void => {
        setshowoverview(true);
        setSelectedmeeting(meeting);
    };

    return (
        <div className="calendar-layout">

            {/* Column 1 - Small Calendar */}
            <div className="calendar-container-sidefilters">
                <h1>Welcome Back</h1>

                <p>
                    Your <b>{monthinfo.month}</b> Month information
                </p>

                <div className="calendar-grids">
                    {createdays.map((ele) => (
                        <button
                            key={ele}
                            style={{
                                border: ele === d
                                    ? "2px solid #6941c6"
                                    : "1px solid #e5e7eb"
                            }}
                        >
                            {ele}
                        </button>
                    ))}
                </div>
            </div>

            {/* Column 2 - Main Calendar */}
            <div className="calendar-container">
                <h1>Calendar Overview</h1>

                <p>
                    Your <b>{monthinfo.month}</b> Month information
                </p>

                <div className="calendar-grid">
                    {createdays.map((ele) => (
                        <div
                            className="test"
                            key={ele}
                            style={{
                                border: ele === d
                                    ? "2px solid #6941c6"
                                    : "1px solid #e5e7eb"
                            }}
                        >
                            <span>{ele}</span>
                            <span>{getDay(ele, 11)}</span>

                            {meetings
                                .filter((elet) =>
                                    new Date(elet.date).getDate() ===
                                    new Date(`2026-11-${ele}`).getDate()
                                )
                                .map((meeting) => (
                                    <li
                                        key={meeting.eventId}
                                        className="meeting-item"
                                    >
                                        <button
                                            className="meeting-button"
                                            onClick={() => Selecmeeting(meeting)}
                                        >
                                            {meeting.title}
                                        </button>
                                    </li>
                                ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* Column 3 - Meeting Overview */}
            <div className="calendar-meeting-overview">
                {showoverview && Selectedmeeting ? (
                    <Meetingoverview meeting={Selectedmeeting} />
                ) : (
                    <div>
                        <p>No meetings have been selected</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default Calendar;
