
import { useState } from "react";
import "./calendar.css";

const Calendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // PAY SCHEDULE SETTINGS
    // Update these dates when/if pay schedule changes.
    
// First payday: October 30, 2026
const firstPayday = new Date(2026, 9, 30);

// Format dates consistently using local time
const formatDate = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

// Check whether a date is a payday
const isPayday = (date) => {
    const difference = Math.round(
        (date - firstPayday) / (1000 * 60 * 60 * 24)
    );

    return difference >= 0 && difference % 14 === 0;
};

// Determine calendar date colors
const getDayClass = (day) => {
    const date = new Date(year, month, day);
    const today = new Date();

    if (formatDate(date) === formatDate(today)) {
        return "today";
    }

    // Payday takes priority over Friday deadline
    if (isPayday(date)) {
        return "payday";
    }

    // Every Friday is a deadline
    if (date.getDay() === 5) {
        return "deadline";
    }

    return "";
};


    const previousMonth = () => {
        setCurrentMonth(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(year, month + 1, 1));
    };

    return (
        <div className="calendar-container">

            <header className="calendar-header">
                <button onClick={previousMonth}>❮</button>

                <h2>
                    {currentMonth.toLocaleString("default", {
                        month: "long",
                    })}{" "}
                    {year}
                </h2>

                <button onClick={nextMonth}>❯</button>
            </header>

            <div className="calendar-grid">

                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                    (day) => (
                        <div className="calendar-weekday" key={day}>
                            {day}
                        </div>
                    )
                )}

                {Array.from(
                    { length: firstDayOfMonth },
                    (_, i) => (
                        <div
                            className="calendar-empty"
                            key={`empty-${i}`}
                        />
                    )
                )}

                {Array.from(
                    { length: daysInMonth },
                    (_, i) => {
                        const day = i + 1;

                        return (
                            <div
                                className={`calendar-day ${getDayClass(day)}`}
                                key={day}
                            >
                                {day}
                            </div>
                        );
                    }
                )}

            </div>
        </div>
    );
};

export default Calendar;


/*
const payPeriodDates = [
        "2026-11-02",
        "2026-11-03",
        "2026-11-04",
        "2026-11-05",
        "2026-11-06",
    ];

    const deadlineDate = "2026-11-06";
    const paydayDate = "2026-11-13";

    // Format dates consistently
    const formatDate = (year, month, day) => {
        return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    };

    // Determine the color for each calendar date
    const getDayClass = (day) => {
        const date = formatDate(year, month, day);

        const today = new Date();
        const todayString = formatDate(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        // Priority: Today, payday, deadline, pay period
        if (date === todayString) {
            return "today";
        }

        if (date === paydayDate) {
            return "payday";
        }

        if (date === deadlineDate) {
            return "deadline";
        }

        if (payPeriodDates.includes(date)) {
            return "pay-period";
        }

        return "";
    };
    */