// 1. imports

import express from 'express'
import cors from 'cors'

// 2. create server

const app = express()
app.use(cors())

// 3. get schedule data

app.get('/api/schedule', (req, res) => {

    // get dates from the shared sheet

    // get day doc urls from column d

    // get daily info and day lead - later

    res.json([])
})

// 4. start server

app.listen(3000, () => {
    console.log("Server is running")
})