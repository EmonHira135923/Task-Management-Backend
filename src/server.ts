import app from "./app.js"
import config from "./config/env.js"
import { startDB } from "./db/index.js"

const startProject = async () => {
	app.listen(config.port, () => {
		startDB()
		console.log(
			`Task-Flow-Management Project is runnings on port ${config.port}.`,
		)
	})
}

startProject()
