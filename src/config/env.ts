import "dotenv/config"

const db_url = String(process.env.DATABASE_URL)
if (!db_url) {
	throw new Error("Database url is missing!!!")
}

const env = {
	port: Number(process.env.PORT),
	database_url: db_url,
}

export default env
