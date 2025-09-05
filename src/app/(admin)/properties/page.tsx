import { verifySession } from "@/lib/dal";
import { redirect } from "next/navigation";

export default async function Properties() {
   const session = await verifySession();

   if (session) {
     return (
       <main className="w-full p-5">
         <h1 className="font-bold text-2xl">This is Admin Properties page</h1>
       </main>
     );
   } else {
     redirect("/login");
   }
}