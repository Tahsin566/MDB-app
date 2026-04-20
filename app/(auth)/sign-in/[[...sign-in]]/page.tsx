import Framer from "@/components/Framer";
import { ClerkLoaded, ClerkLoading, SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import { dark } from "@clerk/ui/themes";
import Link from "next/link";
import { Suspense } from "react";

export default async function SignInPage() {




    return (
        <div className="auth-container grid items-center justify-center min-h-[90vh] text-white bg-transparent">
            {/* <Framer> */}
            <div className="border border-slate-800 rounded-xl p-4">

                <SignIn

                    appearance={{

                        theme: dark,
                        variables: {
                            colorBackground: "transparent",
                            colorBorder: 'none'
                        },
                        elements: {
                            socialButtons: {
                                backgroundColor: 'rgb(255 255 255 / 10%)',
                                borderRadius: 5
                              },
                            footer: {
                                display: 'none'
                            }
                        }

                    }}


                />
                {/* <Framer> */}
                    {<div className="custom-footer">
                        <p className="text-center mt-4">Don't have an account? <Link href="/sign-up" className="text-indigo-500">Sign Up</Link></p>
                    </div>}
                {/* </Framer> */}
            </div>

            {/* </Framer> */}
        </div>
    );
}