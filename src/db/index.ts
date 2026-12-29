import { drizzle } from "drizzle-orm/node-postgres"
import env from "../config/env.js"

const db = drizzle({
	connection: { connectionString: env.database_url },
	logger: true,
})

export const startDB = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()")
		console.log("Database Connection Successfully")
		console.log(result.rows)
	} catch (err) {
		console.error("Database Connection Failed!!!", err)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

export default db
