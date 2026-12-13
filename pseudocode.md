part 1. html structure

1. header / navbar

- create a header
- add the app name: tecohort hub
- add the app description
- add the bridge logo (optional)

2. week information

- create a week information section
- display the current program week number
- display the start and end dates of the week
- attach a calendar link to the week number
- add buttons to navigate between weeks (optional)

3. weekly calendar

- create a weekly calendar section
- create five cards for monday through friday
- display the weekday and date in each card
- display daily information  Day lead from column C of the shared sheet 
- display the day lead name if available
- display "ooo" if the program is out of office
- display the day doc link from column D
- display "no day doc" if no document is available
- create space for scheduled meetings
- display the meeting name, time, and calendar link if scheduled

4. today's day doc

- create a today's day doc section
- add a button with a direct link to the day doc
- create a form for personal learning notes
- add a textarea for personal notes
- add placeholder questions:
  - what was today's topic about?
  - what went well?
  - what was difficult?
  - what should i review again?
- add a file upload input
- add a rating scale from 1 to 10
- add a submit button

5. additional responsibilities

- create an additional responsibilities section
- add "if day lead" with a link to the day lead document
- add "if 1:1 meeting"
- add an expandable "show documents" link
- display a list of three documents:
  - 1:1s
  - wrap
  - weekly survey
- allow the user to open and close the list

6. weekly progress

- create a weekly progress section
- display the overall progress bar
- display the overall progress percentage
- make the progress section expandable
- display the technical progress bar
- display the technical progress percentage
- display the communication progress bar
- display the communication progress percentage

7. daily checklist

- create a daily checklist section
- add "check the calendar" with a direct calendar link
- add a checkbox for "check shared sheet"
- add a checkbox for "check participant channel"
- add a checkbox for "ask a question in #tech-help"
- add a checkbox for "end-of-day review checklist"
- attach a resource link to each task
- create space for additional friday tasks

8. weekly reminders

- create a weekly reminders section
- add a checkbox for "mentor meeting"
- add a checkbox for "1:1 call"
- add a checkbox for "communication practice"
- add a checkbox for "feedback practice"
- add a checkbox for "weekly survey"
- add a checkbox for "retro tab"
- add a checkbox for "personal growth"
- attach a calendar link to mentor meeting and 1:1 call
- attach slack links to communication and feedback practice
- attach document links to the remaining tasks
- keep completed tasks visible

9. schedule meeting

- create a hidden schedule meeting form
- display the selected meeting type
- add a date input
- add a time input
- add a save meeting button
- do not add a separate weekday input
- do not add an additional open calendar link inside the form


part 2. javascript logic

1. application variables and data

- create a variable for the selected week
- create a variable for the selected date
- create an array for weekly calendar data
- create an array for day doc links
- create an array for daily tasks
- create an array for weekly tasks
- create an array for scheduled meetings
- create storage for personal learning notes
- create storage for uploaded files
- create storage for self-assessment scores
- create storage for completed tasks
- create variables for technical, communication, and overall progress



2. week information

- get the current date
- find the current program week
- get the first and last dates of the week
- display the week number and date range
- listen for clicks on the week navigation buttons
- update the selected week
- load the information for the selected week
- update the weekly calendar
- load previously saved information for the selected week




3. shared sheet integration

- connect the frontend to the backend
- send a request to retrieve shared sheet data
- use google sheets api on the backend
- get the information from columns C and D
- match the information with the corresponding dates
- store the received data
- handle missing information
- handle request errors




3.1. daily information - column c

- read the information from column c
- find the information for each date
- check if the information contains the word "ooo"
- if it contains "ooo", display "ooo"
- otherwise, display the information from the cell
- display the day lead name if available
- display the information in small gray text



3.2. day doc information - column d

- read the information from column d
- find entries that start with "day doc"
- ignore extra text after "day doc" when searching
- extract the hyperlink from the matching cell
- match the hyperlink with the corresponding date
- store the day doc link
- display the topic name if available
- display "day doc" if the topic name is unavailable
- display "no day doc" if no document is available




4. weekly calendar logic

- create an array of five weekdays
- generate the date for each weekday
- loop through the weekdays
- find the daily information for each date
- find the day doc link for each date
- find scheduled meetings for each date
- display the information in the corresponding day card
- listen for clicks on the day cards
- update the selected date
- highlight the selected day
- update today's day doc
- update the daily checklist
- display saved information for the selected date



5. today's day doc logic

5.1. display day doc

- get the selected date
- find the day doc for the selected date
- display the corresponding document link
- load previously saved notes
- load previously uploaded files
- load the previously saved assessment score
- display the reviewed status
- display "no day doc" if no document exists



5.2. personal learning notes

- get the text from the textarea
- store the personal notes
- associate the notes with the selected date
- associate the notes with the corresponding day doc
- save the notes when submitting the form
- display saved notes when returning to the selected date
- allow the user to update previously saved notes




5.3. upload personal files

- get the selected file
- check if the file exists
- validate the file type
- validate the file size
- prepare the file for uploading
- upload the file to the backend
- associate the uploaded file with the selected day doc
- save the file or file reference
- display previously uploaded files
- allow the user to access saved files later



5.4. self-assessment

- create rating options from 1 to 10
- allow the user to select one rating
- get the selected rating
- convert the selected value into a number
- check if the rating is between 1 and 10
- associate the rating with the selected date
- save the rating when submitting the form
- allow the user to update the rating later



5.5. submit day doc review

- listen for the form submit event
- prevent the default page refresh
- collect personal notes
- collect selected files if available
- collect the self-assessment score
- validate the submitted information
- send the information to the backend
- save the day doc review
- mark the day doc as reviewed after successful saving
- recalculate technical progress
- recalculate overall progress
- update the progress bars
- display a successful submission message
- display an error message if saving fails



6. additional responsibilities logic

- store the day lead document link
- store the 1:1s document link
- store the wrap document link
- store the weekly survey link
- display the day lead document link
- create a list of three 1:1 meeting documents
- display the list when clicking "show documents"
- hide the list when closing "show documents"



7. daily checklist logic

- create an array of regular checklist tasks
- assign a unique id to each task
- assign a name to each task
- assign a resource link to each task
- assign a task type: daily or weekly
- display the tasks for the selected date
- load previously saved checkbox statuses
- listen for checkbox changes
- check if the task is daily or weekly
- save the updated completion status
- synchronize matching checkboxes in other sections
- recalculate communication progress
- recalculate overall progress




7.1. friday condition

- check the selected weekday
- check if the selected weekday is friday
- if friday, add additional weekly tasks to the daily checklist
- add weekly survey
- add retro tab
- add personal growth
- display these tasks above the regular daily tasks
- keep the same checkbox status in weekly reminders
- do not count the same task twice
- otherwise, display the regular daily checklist



8. weekly reminders logic

- create an array of weekly reminders
- assign a unique id to each reminder
- assign a name to each reminder
- store the corresponding resource links
- display all weekly reminders
- load the saved weekly completion statuses
- listen for checkbox changes
- save the updated completion status
- keep completed reminders visible
- do not remove or cross out completed reminders
- synchronize matching checkboxes in the daily checklist
- recalculate communication progress
- recalculate overall progress




9. checkbox rules

9.1. daily tasks

daily tasks:
- check shared sheet
- check participant channel
- end-of-day review checklist

rules:
- check if the task type is daily
- save the completion status with the selected date
- keep the task checked for that date
- display an unchecked task on a new date
- do not change previous daily completion statuses
- load saved statuses when returning to previous dates
- keep previous daily statuses in history



9.2. weekly tasks

weekly tasks:
- ask a question in #tech-help
- mentor meeting
- 1:1 call
- communication practice
- feedback practice
- weekly survey
- retro tab
- personal growth

rules:
- check if the task type is weekly
- save the completion status with the selected week
- save the completion date
- keep the task checked from the completion date through friday
- keep the completed task visible
- synchronize the same task across different sections
- display unchecked tasks at the beginning of a new week
- keep previous weekly completion statuses in history



10. schedule meeting logic

10.1. open the meeting form

- listen for the mentor meeting checkbox interaction
- listen for the 1:1 call checkbox interaction
- identify the selected meeting type
- display the schedule meeting form
- display the selected meeting type
- allow the user to select a date
- allow the user to select a time
- keep scheduling and meeting completion separate




10.2. save meeting

- listen for the form submit event
- prevent the default page refresh
- get the selected meeting type
- get the selected date
- get the selected time
- validate the date and time
- automatically determine the weekday from the selected date
- create a meeting object
- include the meeting type, date, time, and calendar link
- send the meeting information to the backend
- save the meeting information
- find the matching date in the weekly calendar
- display the meeting name and time in the corresponding day card
- attach the calendar link
- update the weekly calendar
- hide the scheduling form after successful saving
- allow the user to edit or remove the meeting



10.3. complete meeting

- allow the user to mark the meeting as completed
- save the meeting completion status
- keep the checkbox checked for the rest of the week
- recalculate communication progress
- recalculate overall progress
- do not count a scheduled meeting as completed




11. weekly progress logic

11.1. technical progress

- get all saved self-assessment scores for the selected week
- exclude missing assessments
- exclude ooo days
- calculate the sum of all assessment scores
- count the submitted assessment scores
- calculate the average assessment score
- convert the average score into a percentage
- display the technical progress percentage
- update the technical progress bar
- recalculate technical progress when a rating changes
- display "not assessed yet" if no ratings are available

formula:
average score = sum of scores / number of scores
technical progress = average score / 10 * 100

example:
monday = 8
tuesday = 6
wednesday = 7
average score = 7
technical progress = 70%



11.2. communication progress

- get all applicable checkbox tasks for the selected week
- count daily tasks separately for each date
- count weekly tasks only once per week
- exclude duplicate tasks
- exclude tasks that are not applicable
- exclude daily tasks on ooo days
- count the total number of applicable tasks
- find all completed tasks
- count the completed tasks
- calculate the completed task percentage
- display the communication progress percentage
- update the communication progress bar
- recalculate progress when a checkbox changes
- display "not applicable" if there are no applicable tasks

formula:
communication progress = completed tasks / total tasks * 100

example:
total tasks = 20
completed tasks = 12
communication progress = 60%




11.3. overall progress

- get the technical progress percentage
- get the communication progress percentage
- calculate the average of both percentages
- display the overall progress percentage
- update the overall progress bar
- recalculate overall progress when either percentage changes
- display "not available yet" if either percentage is unavailable

formula:
overall progress = (technical progress + communication progress) / 2

example:
technical progress = 70%
communication progress = 60%
overall progress = 65%



12. data storage and learning history

- save the program week number
- save the week date range
- save daily information from the shared sheet
- save day doc links with their dates
- save personal learning notes
- save uploaded files or file references
- save self-assessment scores
- save reviewed day doc statuses
- save daily checkbox statuses by date
- save weekly checkbox statuses by week
- save weekly task completion dates
- save scheduled meetings
- save meeting completion statuses
- associate personal records with the correct participant
- load saved data when opening the application
- load previous data when selecting a previous week
- display previously saved notes and files
- display previously completed tasks
- recalculate progress from saved data
- do not delete or overwrite previous learning history
- keep personal information private


fetch(), JSON, async/await, arrays, objects, postgresql


13. ooo condition

- read the daily information from column c
- check if the selected date contains "ooo"
- display "ooo" in the corresponding day card
- display "no day doc" if no document exists
- do not require daily checklist tasks
- do not require a day doc review
- exclude the day from required progress calculations
- keep weekly reminders available
- keep manually scheduled meetings visible
- keep previously saved information available



App.jsx
│
├── Header.jsx
├── WeekInfo.jsx
├── WeeklyCalendar.jsx
│   └── DayCard.jsx (x5)
│
├── TodayDayDoc.jsx
├── AdditionalResponsibilities.jsx
├── WeeklyProgress.jsx
├── DailyChecklist.jsx
├── WeeklyReminders.jsx
└── ScheduleMeeting.jsx

// 1. header

// 1. header

function Header() {

  return (

    // create a header
    <header>

      {/* display the app name using h1 */}
      <h1>TeCohort Hub</h1>

      {/* display the app description using p */}
      <p>Daily tasks, documents, and reminders in one place</p>

      {/* display the program slogan using span */}
      <span>#BridgeTheTechGap</span>

      {/* display the bridge logo using img */}
      {/* add the logo later */}

    </header>
  )
}

export default Header


// 2. week information

// 2. week information

function WeekInfo() {

  // get the current date using new Date()
  // find the current program week
  // get the start and end dates
  // change the week when clicking a button

  return (

    // create a section
    <section>

      <div>

        {/* display the week number */}
        {/* attach a calendar link using a and href */}
        <a href="#">Week 7</a>

        {/* display the week date range using span */}
        <span> | Nov 23 – Nov 27</span>

      </div>

      <div>

        {/* add a previous week button */}
        <button type="button">Previous Week</button>

        {/* add a next week button */}
        <button type="button">Next Week</button>

      </div>

    </section>
  )
}

export default WeekInfo

// 3. weekly calendar

import DayCard from './DayCard.jsx'

// 3. weekly calendar

function WeeklyCalendar() {

  // get weekly data from the shared sheet
  // match the information with each date
  // pass daily information to DayCard using props
  // use map() to display five day cards

  return (

    // create a section
    <section>

      {/* display five DayCard components */}

      <DayCard />

      <DayCard />

      <DayCard />

      <DayCard />

      <DayCard />

    </section>
  )
}

export default WeeklyCalendar

// 4. day card

// 4. day card

function DayCard() {

  // receive daily information using props
  // get the weekday and date
  // get the full cell content from shared sheet column c
  // find the text starting with "day doc" in column d
  // use startsWith() to identify the day doc
  // get the hyperlink from the matching cell
  // find scheduled meetings for the selected date
  // check for ooo using includes()

  return (

    // create a div
    <div>

      {/* display the weekday and date using h3 */}
      <h3>Weekday and Date</h3>

      {/* display daily information from column c using p */}
      <p>Daily information</p>

      {/* display the day doc link using a and href */}
      <a href="#">Day Doc</a>

      {/* display ooo if applicable */}
      {/* add later */}

      {/* display scheduled meeting name and time */}
      {/* attach the calendar link to the meeting */}
      {/* add later */}

    </div>
  )
}

export default DayCard


// 5. today's day doc

// 5. today's day doc

function TodayDayDoc() {

  // get the day doc link for the selected date
  // store personal notes using useState()
  // store selected files
  // store the selected rating using useState()
  // use map() to create rating options from 1 to 10
  // collect information when clicking submit
  // save the notes, files, and rating
  // update technical progress through App

  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Today's Day Doc</h2>

      {/* add the day doc link using a and href */}
      <a href="#">Open Day Doc</a>

      {/* create a form */}
      <form>

        <div>

          <label htmlFor="notes">Input your notes</label>

          {/* add a textarea for personal notes */}

          {/* add placeholder questions: */}
          {/* what was today's topic about? */}
          {/* what went well? */}
          {/* what was difficult? */}
          {/* what should i review again? */}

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

        <div>

          {/* add input type="file" */}
          {/* allow multiple files */}

          <label htmlFor="file">Upload any file</label>
          <input type="file" id="file" multiple />

        </div>

        <div>

          {/* display the self-assessment question */}
          <p>How well do you understand this topic?</p>

          {/* create rating options using input type="radio" */}
          {/* display numbers from 1 to 10 */}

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

        {/* add a submit button */}
        <button type="button">Submit</button>

      </form>

    </section>
  )
}

export default TodayDayDoc



// 6. additional responsibilities

function AdditionalResponsibilities() {

  // store or receive document links

  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Additional Responsibilities</h2>

      <p>

        {/* display if day lead */}
        If Day Lead:

        {/* add the day lead document link */}
        <a href="#"> Open Day Lead Doc</a>

      </p>

      {/* display if 1:1 meeting */}
      {/* create an expandable list using details and summary */}

      <details>

        {/* display show documents */}
        <summary>If 1:1 Meeting: Show Documents</summary>

        {/* create a list using ul and li */}
        <ul>

          {/* add the 1:1s document link */}
          <li>
            <a href="#">1:1s</a>
          </li>

          {/* add the wrap document link */}
          <li>
            <a href="#">WRAP</a>
          </li>

          {/* add the weekly survey link */}
          <li>
            <a href="#">Weekly Survey</a>
          </li>

        </ul>

      </details>

    </section>
  )
}

export default AdditionalResponsibilities

// 7. weekly progress

// 7. weekly progress

function WeeklyProgress() {

  // receive progress data from App using props


  // technical progress:
  // get all self-assessment scores
  // calculate the sum using reduce()
  // calculate the average score
  // convert the average score into a percentage
  // exclude missing scores and ooo days


  // communication progress:
  // get all applicable checklist tasks
  // find completed tasks using filter()
  // count tasks using length
  // exclude duplicate tasks
  // exclude daily tasks on ooo days
  // divide completed tasks by total tasks
  // multiply the result by 100


  // overall progress:
  // add technical and communication progress
  // divide the result by 2
  // round percentages using Math.round()
  // handle missing data before calculating percentages


  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Weekly Progress</h2>

      {/* display the overall progress bar using progress */}
      <p>Overall Progress</p>
      <progress value={0} max={100} />

      {/* display the percentage using span */}
      <span> 0%</span>

      {/* create an expandable section using details */}
      <details>

        <summary>Show Progress Details</summary>

        {/* display the technical progress bar */}
        <p>Technical Progress</p>
        <progress value={0} max={100} />

        {/* display the technical progress percentage */}
        <span> 0%</span>

        {/* display the communication progress bar */}
        <p>Communication Progress</p>
        <progress value={0} max={100} />

        {/* display the communication progress percentage */}
        <span> 0%</span>

      </details>

    </section>
  )
}

export default WeeklyProgress


// 8. daily checklist

// 8. daily checklist

function DailyChecklist() {

  // receive checklist data from App using props
  // check if the selected day is friday
  // use getDay() to identify friday
  // add extra weekly tasks on friday
  // use onChange to update checkbox status
  // save daily task status by date
  // save weekly task status by week
  // update communication progress through App

  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Daily Checklist</h2>

      {/* add the calendar link without a checkbox */}
      <p>
        <a href="#">Check the Calendar</a>
      </p>


      {/* create a checkbox and link for check shared sheet */}

      <div>
        <input type="checkbox" id="shared-sheet" />

        <label htmlFor="shared-sheet">
          <a href="#">Check Shared Sheet</a>
        </label>
      </div>


      {/* create a checkbox and link for check participant channel */}

      <div>
        <input type="checkbox" id="participant-channel" />

        <label htmlFor="participant-channel">
          <a href="#">Check Participant Channel</a>
        </label>
      </div>


      {/* create a checkbox and link for ask a question in #tech-help */}

      <div>
        <input type="checkbox" id="tech-help" />

        <label htmlFor="tech-help">
          <a href="#">Ask a Question in #tech-help</a>
        </label>
      </div>


      {/* create a checkbox and link for end-of-day review checklist */}

      <div>
        <input type="checkbox" id="day-review" />

        <label htmlFor="day-review">
          <a href="#">End-of-Day Review Checklist</a>
        </label>
      </div>


      {/* if friday, display additional tasks at the top: */}
      {/* weekly survey */}
      {/* retro tab */}
      {/* personal growth */}

      {/* add friday condition later */}


      {/* use input type="checkbox" */}
      {/* connect labels using id and htmlFor */}
      {/* keep completed tasks visible */}

    </section>
  )
}

export default DailyChecklist


// 9. weekly reminders

// 9. weekly reminders

function WeeklyReminders() {

  // receive weekly task data from App using props
  // use onChange to update checkbox status
  // keep completed tasks checked through friday
  // reset tasks for a new week
  // keep previous weeks in history
  // synchronize matching tasks with DailyChecklist
  // open ScheduleMeeting when selecting a meeting to schedule
  // keep meeting scheduling and completion separate
  // update communication progress through App

  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Weekly Reminders</h2>


      {/* create a checkbox and calendar link for mentor meeting */}

      <div>
        <input type="checkbox" id="mentor-meeting" />

        <label htmlFor="mentor-meeting">
          Mentor Meeting
        </label>

        <a href="#"> Calendar</a>
      </div>


      {/* create a checkbox and calendar link for 1:1 call */}

      <div>
        <input type="checkbox" id="one-on-one" />

        <label htmlFor="one-on-one">
          1:1 Call
        </label>

        <a href="#"> Calendar</a>
      </div>


      {/* create a checkbox and slack link for communication practice */}

      <div>
        <input type="checkbox" id="communication" />

        <label htmlFor="communication">
          Communication Practice
        </label>

        <a href="#"> Check Slack</a>
      </div>


      {/* create a checkbox and slack link for feedback practice */}

      <div>
        <input type="checkbox" id="feedback" />

        <label htmlFor="feedback">
          Feedback Practice
        </label>

        <a href="#"> Check Slack</a>
      </div>


      {/* create a checkbox and link for weekly survey */}

      <div>
        <input type="checkbox" id="weekly-survey" />

        <label htmlFor="weekly-survey">
          Weekly Survey
        </label>

        <a href="#"> Open Link</a>
      </div>


      {/* create a checkbox and link for retro tab */}

      <div>
        <input type="checkbox" id="retro-tab" />

        <label htmlFor="retro-tab">
          Retro Tab
        </label>

        <a href="#"> Open Link</a>
      </div>


      {/* create a checkbox and link for personal growth */}

      <div>
        <input type="checkbox" id="personal-growth" />

        <label htmlFor="personal-growth">
          Personal Growth
        </label>

        <a href="#"> Open Link</a>
      </div>


      {/* use input type="checkbox" */}
      {/* connect labels using id and htmlFor */}
      {/* keep completed tasks visible */}
      {/* do not cross out completed tasks */}

    </section>
  )
}

export default WeeklyReminders

// 10. schedule meeting

// 10. schedule meeting

function ScheduleMeeting() {

  // receive the selected meeting type using props
  // store the selected date using useState()
  // store the selected time using useState()
  // use onChange to update the date and time
  // use onSubmit to save the meeting
  // use event.preventDefault() to prevent page refresh
  // validate the date and time
  // find the corresponding weekday
  // send meeting data to App
  // update the matching day card in WeeklyCalendar
  // close the form after saving

  return (

    // create a section
    <section>

      {/* display the section title using h2 */}
      <h2>Schedule Meeting</h2>

      {/* display the selected meeting type */}
      <p>Mentor Meeting</p>

      {/* create a form */}
      <form>

        {/* add input type="date" */}

        <div>
          <label htmlFor="meeting-date">Date</label>

          <input type="date" id="meeting-date" />
        </div>


        {/* add input type="time" */}

        <div>
          <label htmlFor="meeting-time">Time</label>

          <input type="time" id="meeting-time" />
        </div>


        {/* add a save meeting button */}

        <button type="button">Save Meeting</button>

      </form>

    </section>
  )
}

export default ScheduleMeeting