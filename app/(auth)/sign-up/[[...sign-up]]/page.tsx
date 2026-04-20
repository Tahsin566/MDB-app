import Framer from "@/components/Framer";
import { SignUp } from "@clerk/nextjs";
import { dark } from '@clerk/ui/themes'
import Link from "next/link";


export default function SignUpPage() {



  return (
    <div className="auth-container flex items-center justify-center min-h-screen bg-transparent">

      <div className="border border-slate-800 rounded-xl p-4">
        <div className="custom-header text-center font-bold">Sign up to MDB Blog</div>
        <SignUp
          appearance={{
            theme: dark,
            variables: {
              colorBackground: "transparent",
              colorBorder: 'none'
            },
            elements: {
              headerTitle: {
                display: 'none'
              },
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
        {<div className="custom-footer">
          <p className="text-center mt-4">Already have an account? <Link href="/sign-in" className="text-indigo-500">Sign In</Link></p>
        </div>}
      </div>

    </div>
  );
}