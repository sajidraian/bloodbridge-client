/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { showToast } from "@/lib/toast";
import { FormEvent,useEffect,useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft,HeartHandshake,Wallet } from "lucide-react";
const API=process.env.NEXT_PUBLIC_API_URL||"http://localhost:5000";type Row={_id:string;userName:string;amount:number;currency:string;createdAt:string};
export default function FundingPage(){const router=useRouter();const [amount,setAmount]=useState("500");const [rows,setRows]=useState<Row[]>([]);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [notice,setNotice]=useState("");
useEffect(()=>{const p=new URLSearchParams(window.location.search).get("payment");if(p){const msg=p==="success"?"Thank you! Your funding payment was verified.":p==="failed"?"Payment was not completed.":"Payment status could not be confirmed. Please contact support if money was deducted.";setNotice(msg);showToast(msg,p==="success"?"success":"error");}const token=localStorage.getItem("bloodbridge_token")||sessionStorage.getItem("bloodbridge_token");if(!token){router.replace("/login");return;}fetch(API+"/api/funding",{headers:{Authorization:"Bearer "+token}}).then(r=>r.json()).then(d=>{if(d.success)setRows(d.data||[]);}).catch(()=>setError("Unable to load funding history."));},[router]);
const submit=async(e:FormEvent)=>{
e.preventDefault();
const token=localStorage.getItem("bloodbridge_token")||sessionStorage.getItem("bloodbridge_token");
if(!token){router.push("/login");return;}
setBusy(true);setError("");
const controller=new AbortController();
const timeoutId=window.setTimeout(()=>controller.abort(),30000);
try{
const r=await fetch(API+"/api/funding/checkout",{
method:"POST",
headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
body:JSON.stringify({amount:Number(amount)}),
signal:controller.signal
});
const d=await r.json().catch(()=>({success:false,message:"The server returned an invalid response."}));
if(!r.ok||!d.success)throw new Error(d.message||"Could not start payment");
const checkoutUrl=typeof d.data?.checkoutUrl==="string"?d.data.checkoutUrl:"";
if(!checkoutUrl)throw new Error("Payment gateway did not return a checkout link. Please try again.");
const parsedUrl=new URL(checkoutUrl);
if(parsedUrl.protocol!=="https:")throw new Error("The payment gateway returned an insecure checkout link.");
showToast("Redirecting you to secure sandbox checkout.","info");
window.location.assign(parsedUrl.toString());
}catch(e){
const message=controller.signal.aborted
?"Payment connection timed out. Please try again in a moment."
:e instanceof Error?e.message:"Payment could not start";
setError(message);setBusy(false);showToast(message,"error");
}finally{
window.clearTimeout(timeoutId);
}
}
return <main className="min-h-screen bg-[var(--background)] px-3 py-6 text-[var(--foreground)] sm:px-5 sm:py-10 md:px-8"><div className="mx-auto max-w-4xl"><Link href="/dashboard" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--muted)]"><ArrowLeft size={17}/>Dashboard</Link><div className="surface overflow-hidden"><div className="brand-gradient p-5 text-white sm:p-7 md:p-8"><Wallet size={30}/><h1 className="mt-3 text-2xl font-black sm:text-3xl">Support BloodBridge</h1><p className="mt-2 text-sm text-white/85">Your contribution helps support the community platform.</p></div><form onSubmit={submit} className="space-y-4 p-4 sm:p-6 md:p-7"><label className="block text-sm font-bold">Funding amount (BDT)<input required type="number" min="10" max="500000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-3 text-base sm:px-4 sm:text-sm"/></label><p className="text-xs text-[var(--muted)]">Secure checkout is handled by Stripe Test Mode. No real payment will be processed.</p>{error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{notice&&<p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{notice}</p>}<button disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-bold text-white disabled:opacity-60 sm:w-auto"><HeartHandshake size={18}/>{busy?"Connecting to payment…":"Give Fund"}</button></form></div><section className="surface mt-7 overflow-hidden"><div className="border-b border-[var(--border)] p-4 sm:p-5"><h2 className="text-lg font-extrabold">Community funding history</h2></div>{rows.length?<div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-[var(--surface-secondary)]"><tr><th className="p-4">Contributor</th><th className="p-4">Amount</th><th className="p-4">Date</th></tr></thead><tbody>{rows.map(x=><tr key={x._id} className="border-t border-[var(--border)]"><td className="p-4 font-semibold">{x.userName}</td><td className="p-4">৳{x.amount.toLocaleString()}</td><td className="p-4">{new Date(x.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table></div>:<p className="p-6 text-sm text-[var(--muted)]">No verified contributions to display yet.</p>}</section></div></main>}
