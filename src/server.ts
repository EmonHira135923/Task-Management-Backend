import app from "./app"
import config from "./config/env"
import { startDB } from "./db"

const startProject = async () => {
	app.listen(config.port, () => {
		startDB()
		console.log(
			`Task-Flow-Management Project is runnings on port ${config.port}.`,
		)
	})
}

startProject()
