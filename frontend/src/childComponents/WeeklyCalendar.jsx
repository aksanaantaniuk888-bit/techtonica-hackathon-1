// 1. imports

import DayCard from './DayCard.jsx'

// 2. function

function WeeklyCalendar({ schedule, onSelectDay }) {

    // receive schedule data from parent

    // pass day doc url to each day card

    // pass daily info and day lead - later

    // 3. return

    return (
        <section>

            {schedule.map((day) => (

                <DayCard
                    key={day.weekday}
                    day={day}
                    onSelectDay={onSelectDay}
                />

            ))}

        </section>
    )
}

// 4. export

export default WeeklyCalendar