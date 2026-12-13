// 1. imports


// 2. function

function WeeklyProgress() {

    // calculate technical progress - later

    // calculate communication progress - later

    // calculate overall progress - later

    // 3. return

    return (
        <section>
            <h2>Weekly Progress</h2>

            <p>Overall Progress</p>
            <progress value={0} max={100} />
            <span> 0%</span>

            <details>
                <summary>Show Progress Details</summary>

                <p>Technical Progress</p>
                <progress value={0} max={100} />
                <span> 0%</span>

                <p>Communication Progress</p>
                <progress value={0} max={100} />
                <span> 0%</span>

            </details>
        </section>
    )
}

// 4. export

export default WeeklyProgress