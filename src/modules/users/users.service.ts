import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./users.repository"

export const getAllUsers = () => {
	return userRepository.findAll()
}

export const getUserById = (id: number) => {
	return userRepository.findByID(id)
}

export const createUser = async (payload: NewUser) => {
	const isUser = userRepository.findByEmail(payload.email)
	if (!isUser) {
		return { ok: false as const, error: "Email already in use" }
	}
	const user = await userRepository.create(payload)
	return { ok: true as const, data: user }
}

