// 1. imports


// 2. function

function WeekInfo() {

    // receive the week number from parent

    // receive the start and end dates from parent

    // change to the previous week

    // change to the next week


    // 3. return

    return (
        <section>

            {/* display week number and calendar link */}

            <a href="#">Week Number</a>

            {/* display the date range */}

            <span> | Date Range</span>

            {/* week navigation */}

            <div>
                <button type="button">Previous Week</button>
                <button type="button">Next Week</button>
            </div>

        </section>
    )
}

// 4. export

export default WeekInfo