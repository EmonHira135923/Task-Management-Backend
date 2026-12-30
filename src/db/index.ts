import { drizzle } from "drizzle-orm/node-postgres"
import env from "../config/env"

const db = drizzle({
	connection: { connectionString: env.database_url },
	logger: true,
})

export const startDB = async () => {
	try {
		console.log("Database Connection Successfully")
	} catch (err) {
		console.error("Database Connection Failed!!!", err)
	}
}

export default db
