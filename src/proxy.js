//next js ----> File-system conventions ---> proxy.js = akhan theke proxy.js er template ta copy paste korsi ba kora lage.
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

// This function can be marked `async` if using `await` inside
export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers(), // headers containing the user's session token
  });
  if(!session && !session?.user){
    console.log(request.url),"from proxy";

    return NextResponse.redirect(new URL('/', request.url))
  }
}

export const config = {
  matcher: ["/courses/:id", "/dashboard", "/add-course"],
};

// "/dashboard", "/add-course"
