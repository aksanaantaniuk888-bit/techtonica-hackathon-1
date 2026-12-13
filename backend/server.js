// 1. imports

import express from 'express'
import cors from 'cors'

// 2. create server

const app = express()
app.use(cors())

// 3. get google sheet credentials

const apiKey = process.env.GOOGLE_API_KEY
const sheetId = process.env.SPREADSHEET_ID

// 4. get schedule data

app.get('/api/schedule', async (req, res) => {

    try {

        // get dates and day doc links from columns a and b

        const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}?ranges=A2:B6&includeGridData=true&key=${apiKey}`

        const response = await fetch(url)

        if (!response.ok) {
            throw new Error(`Google Sheets error: ${response.status}`)
        }

        const data = await response.json()

        // get spreadsheet rows

        const rows = data.sheets[0].data[0].rowData

        // create schedule objects

        const schedule = rows.map((row) => ({
            date: row.values[0].formattedValue,
            dayDocUrl: row.values[1]?.hyperlink || ""
        }))

        // add day lead information from column c - later

        res.json(schedule)

    } catch (error) {

        res.status(500).json({ error: error.message })

    }
})

// 5. start server

app.listen(3000, () => {
    console.log("Server is running")
})