import { genSalt } from "bcryptjs";
import bcrypt from "bcryptjs";
const { SALT_ONE } = process.env;

export const genrateSalt = async () => {
    const salt = await genSalt(10);
    return { salt: salt, btoa: btoa(salt) };
}

export const hash = async (password) => {
    return await bcrypt.hash(password, atob(SALT_ONE));
}

export const match = async (password, hashed) => {
    return await bcrypt.compare(password, hashed);
}