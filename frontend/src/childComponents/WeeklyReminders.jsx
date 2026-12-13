// 1. imports


// 2. function

function WeeklyReminders() {

    // save weekly checkbox status - later

    // open schedule meeting form - later

    // update communication progress - later

    // 3. return

    return (
        <section>
            <h2>Weekly Reminders</h2>

            <div>
                <input type="checkbox" id="mentor-meeting" />
                <label htmlFor="mentor-meeting">Mentor Meeting</label>
                <a href="#"> Calendar</a>
            </div>

            <div>
                <input type="checkbox" id="one-on-one" />
                <label htmlFor="one-on-one">1:1 Call</label>
                <a href="#"> Calendar</a>
            </div>

            <div>
                <input type="checkbox" id="communication" />
                <label htmlFor="communication">Communication Practice</label>
                <a href="#"> Check Slack</a>
            </div>

            <div>
                <input type="checkbox" id="feedback" />
                <label htmlFor="feedback">Feedback Practice</label>
                <a href="#"> Check Slack</a>
            </div>

            <div>
                <input type="checkbox" id="weekly-survey" />
                <label htmlFor="weekly-survey">Weekly Survey</label>
                <a href="#"> Open Link</a>
            </div>

            <div>
                <input type="checkbox" id="retro-tab" />
                <label htmlFor="retro-tab">Retro Tab</label>
                <a href="#"> Open Link</a>
            </div>

            <div>
                <input type="checkbox" id="personal-growth" />
                <label htmlFor="personal-growth">Personal Growth</label>
                <a href="#"> Open Link</a>
            </div>

        </section>
    )
}

// 4. export

export default WeeklyReminders