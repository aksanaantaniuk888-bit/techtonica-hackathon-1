
# TeCohort Hub

Daily tasks, documents, and reminders in one place.

## Project Overview

TeCohort Hub is a full-stack web application created for the Techtonica Hackathon.

Our goal is to help Techtonica participants organize daily tasks, access Day Docs, manage responsibilities, schedule meetings, and track their learning progress in one place.

## Planned Features

- Weekly calendar with Monday–Friday day cards
- Direct access to Day Docs
- Daily notes and file uploads
- Self-assessment from 1 to 10
- Daily checklist
- Weekly reminders
- Additional responsibilities
- Technical and communication progress tracking
- Mentor and 1:1 meeting scheduling

## Technologies Used

### Frontend

- React
- JavaScript
- HTML and JSX
- CSS
- Vite
- React Hooks: useState and useEffect
- Props and reusable components

### Backend

- Node.js
- Express.js
- CORS
- REST API
- JSON
- Environment variables

### External API

- Google Sheets API
- Google Cloud

### Development Tools

- VS Code
- Git
- GitHub
- Chrome DevTools

## Current Project Status

This project is currently in development.

During the Hackathon, we decided to focus on connecting our frontend and backend to Google Sheets.

### What We Have Completed

- Created the initial dashboard design.
- Planned the frontend component structure.
- Created parent and child React components.
- Created an Express backend server.
- Created a GET API endpoint.
- Connected the frontend and backend using fetch().
- Created our own test Google Sheet.
- Created a Google Cloud project.
- Enabled the Google Sheets API.
- Created an API key.
- Configured .env and .gitignore.
- Connected the backend to Google Sheets API.
- Successfully received spreadsheet data in the backend.
- Successfully received five objects in the frontend console.

## Application Architecture

```text
React Frontend
     |
     | GET request using fetch()
     v
Express Backend
     |
     | Google Sheets API request
     v
Google Test Sheet
     |
     | Spreadsheet data
     v
Express Backend
     |
     | JSON response
     v
React Frontend Console
     |
     v
React UI (next step)
```

We created our own test spreadsheet because the original Techtonica Shared Sheet has restricted access.

Our test spreadsheet contains sample dates, Day Doc links, and Day Lead names. This allowed us to test our API connection without using private cohort information.

## Project Structure

```text
techtonica-hackathon-1/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── childComponents/
│   │       ├── Header.jsx
│   │       ├── WeekInfo.jsx
│   │       ├── WeeklyCalendar.jsx
│   │       ├── DayCard.jsx
│   │       ├── TodayDayDoc.jsx
│   │       ├── AdditionalResponsibilities.jsx
│   │       ├── WeeklyProgress.jsx
│   │       ├── DailyChecklist.jsx
│   │       ├── WeeklyReminders.jsx
│   │       └── ScheduleMeeting.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/aksanaantaniuk888-bit/techtonica-hackathon-1.git
cd techtonica-hackathon-1
```


### 2. Configure Google Sheets API

- Create a Google Cloud project.
- Enable the Google Sheets API.
- Create an API key restricted to Google Sheets API.
- Create a test Google Sheet.
- Add dates to column A and Day Doc links to column B.
- Use rows 2–6 for five weekdays.
- Make only the non-sensitive test spreadsheet accessible to anyone with the link as Viewer.
- Create a .env file inside the backend folder.


### 3. Run the Backend

Open the first terminal:

```bash
cd backend
npm install
node --env-file=.env server.js
```
### 4. Run the Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the localhost link displayed in the terminal.


## Testing

We tested our application using Chrome DevTools and the browser.

Our backend successfully received five dates and one Day Doc link from our test spreadsheet.

Our frontend also successfully received an array of five objects from our backend.

This confirmed that our frontend, backend, and external API are connected.

The remaining four hyperlinks still need to be checked.

## Next Steps

- Fix missing Day Doc hyperlinks.
- Store the received API data in React state.
- Display dates and Day Doc links in React components.
- Complete day selection functionality.
- Connect the original Techtonica Shared Sheet using approved authorization.
- Add Day Lead information.
- Implement daily checklist functionality.
- Implement weekly reminders.
- Add meeting scheduling functionality.
- Implement notes and file storage.
- Add progress calculations.
- Improve CSS and responsive design.
- Complete application testing.

## AI Assistance

ChatGPT was used to assist with project planning, debugging, API integration and documentation,generate presentation with our screenshoots.

## Acknowledgments

This project was created as a team project for the Techtonica Hackathon.

Stay Organized. Track Growth.

#BridgeTheTechGap




