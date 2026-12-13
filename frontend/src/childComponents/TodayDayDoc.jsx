// 1. imports


// 2. function

function TodayDayDoc({ day }) {

    // receive the selected date from parent

    // receive the day doc link from parent

    // store personal notes

    // store selected files

    // store self-assessment score

    // save the review after submit

    // update technical progress


    // 3. return

    return (
        <section>

            <h2>Today's Day Doc</h2>

            {/* display selected weekday and date */}

            <p>{day.weekday} {day.date}</p>

            {/* display day doc link */}

            {day.dayDocUrl ? (

                <a
                    href={day.dayDocUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Open Day Doc
                </a>

            ) : (

                <p>No Day Doc</p>

            )}

            <form>

                {/* personal notes */}

                <div>
                    <label htmlFor="notes">Input your notes</label>

                    <textarea
                        id="notes"
                        rows={5}
                        placeholder={
                            "What was today's topic about?\n" +
                            "What went well?\n" +
                            "What was difficult?\n" +
                            "What should I review again?"
                        }
                    />
                </div>

                {/* upload files */}

                <div>
                    <label htmlFor="file">Upload any file</label>
                    <input type="file" id="file" multiple />
                </div>

                {/* self-assessment */}

                <p>How well do you understand this topic?</p>

                <div>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (

                        <label key={score}>
                            <input
                                type="radio"
                                name="rating"
                                value={score}
                            />
                            {score}
                        </label>

                    ))}
                </div>

                {/* submit the review */}

                <button type="button">Submit</button>

            </form>

        </section>
    )
}

// 4. export

export default TodayDayDoc