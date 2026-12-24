import express from "express"
import {router } from "./routes.js"

function createApplication(){

    const app = express()

    app.use(express.json())
    app.use(express.urlencoded({extended: true}))

    app.get("/", (req, res) => {
        res.json({
            message: "All goooodddd from serverrrrrrrrr....."
        })
    })

    app.use("/api/v0", router)

    return app
}

export {
    createApplication
}