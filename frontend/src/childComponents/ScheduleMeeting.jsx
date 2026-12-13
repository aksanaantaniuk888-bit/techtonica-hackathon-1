// 1. imports


// 2. function

function ScheduleMeeting() {

    // receive the selected meeting type - later

    // save the selected date and time - later

    // update the weekly calendar - later

    // 3. return

    return (
        <section>
            <h2>Schedule Meeting</h2>

            <p>Mentor Meeting</p>

            <form>

                <div>
                    <label htmlFor="meeting-date">Date</label>
                    <input type="date" id="meeting-date" />
                </div>

                <div>
                    <label htmlFor="meeting-time">Time</label>
                    <input type="time" id="meeting-time" />
                </div>

                <button type="button">Save Meeting</button>

            </form>
        </section>
    )
}

// 4. export

export default ScheduleMeeting