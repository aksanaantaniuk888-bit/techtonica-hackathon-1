// 1. imports
import Header from './childComponents/Header.jsx'
import WeeklyInfo from './childComponents/WeeklyInfo.jsx'
import WeeklyCalendar from './childComponents/WeeklyCalendar.jsx'
import TodayDayDoc from './childComponents/TodayDayDoc.jsx'
import AdditionalResponsibilities from './childComponents/AdditionalResponsibilities.jsx'
import DailyChecklist from './childComponents/DailyChecklist.jsx'
import WeeklyReminders from './childComponents/WeeklyReminders.jsx'
import ScheduleMeeting from './childComponents/ScheduleMeeting.jsx'
import './App.css'
import WeeklyProgress from './childComponents/WeeklyProgress.jsx'

// 2. state and functions

function App() {

  // state: useState() stores data

  // functions: handlers and helper functions


  // 3. return - display components

  return (
    <>
      <h1>TeCohort Hub</h1>
      <Header />
      <WeekInfo />
      <WeeklyCalendar />
      <TodayDayDoc />
      <AdditionalResponsibilities />
      <DailyChecklist />
      <WeeklyReminders />
      <ScheduleMeeting />
      <WeeklyProgress />
    </>
  )
}

// 4. export

export default App