import "dotenv/config"

export const env = {
	PORT: Number(process.env.PORT),
	DATABASE_URL: String(process.env.DATABASE_URL),
}
