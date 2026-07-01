// import { auth } from "@/lib/auth"; // path to your auth file
import { auth } from "@/lib/auth"; // export const { POST, GET } = toNextJsHandler(auth); akhan theke notun kore re import korbo..ager import kora ta bad dibo
import { toNextJsHandler } from "better-auth/next-js";

export const { POST, GET } = toNextJsHandler(auth);