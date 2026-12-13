// 1. imports

import Header from './childComponents/Header.jsx'
import WeekInfo from './childComponents/WeekInfo.jsx'
import WeeklyCalendar from './childComponents/WeeklyCalendar.jsx'
import TodayDayDoc from './childComponents/TodayDayDoc.jsx'
import AdditionalResponsibilities from './childComponents/AdditionalResponsibilities.jsx'
import WeeklyProgress from './childComponents/WeeklyProgress.jsx'
import DailyChecklist from './childComponents/DailyChecklist.jsx'
import WeeklyReminders from './childComponents/WeeklyReminders.jsx'
import ScheduleMeeting from './childComponents/ScheduleMeeting.jsx'

import './App.css'


// 2. function

function App() {

  // state

  // store the current week
  const weekNumber = 7

  // store the selected date
  const selectedDate = ""

  // store weekly schedule data
  const schedule = [
    {
      weekday: "Monday",
      date: "",
      dailyInfo: "",
      dayDocUrl: ""
    },
    {
      weekday: "Tuesday",
      date: "",
      dailyInfo: "",
      dayDocUrl: ""
    },
    {
      weekday: "Wednesday",
      date: "",
      dailyInfo: "",
      dayDocUrl: ""
    },
    {
      weekday: "Thursday",
      date: "",
      dailyInfo: "",
      dayDocUrl: ""
    },
    {
      weekday: "Friday",
      date: "",
      dailyInfo: "",
      dayDocUrl: ""
    }
  ]
  // store daily checklist status - later

  // store weekly reminders status - later

  // store scheduled meetings - later

  // store daily reviews - later


  // functions

  // generate five weekdays

  // change to the previous or next week

  // find information for each date

  // select a day

  // find the day doc for the selected date

  // calculate weekly progress - later


  // 3. return

  return (
    <>

      <Header />

      <WeekInfo />

      <WeeklyCalendar />

      <main>

        <div className="left-column">

          <TodayDayDoc />

          <AdditionalResponsibilities />

          <WeeklyProgress />

        </div>

        <div className="right-column">

          <DailyChecklist />

          <WeeklyReminders />

          <ScheduleMeeting />

        </div>

      </main>

    </>
  )
}


// 4. export

export default App