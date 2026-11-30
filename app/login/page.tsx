"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, GraduationCap } from "lucide-react";
import { Brand } from "@/components/ui";

export default function LoginPage() { const [name,setName]=useState("Alex Morgan"); const router=useRouter(); const submit=(event:FormEvent)=>{event.preventDefault();localStorage.setItem("edumind-demo-profile-v1",JSON.stringify({name:name.trim()||"Alex Morgan",grade:"12"}));router.push("/dashboard");};return <main className="auth-page"><header><Brand/><Link href="/">Back to home</Link></header><div className="auth-card"><div className="auth-icon"><GraduationCap size={21}/></div><span className="eyebrow">WELCOME BACK</span><h1>Pick up where you left off.</h1><p>Open your saved learning demo on this browser.</p><form onSubmit={submit}><label htmlFor="name">Demo student name</label><input id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name"/><button className="button button-primary button-auth" type="submit">Continue to dashboard <ArrowRight size={15}/></button></form><div className="auth-note"><Check size={14}/> This is a local demo entry—not a secure login.</div><div className="auth-switch">New to EduMind? <Link href="/register">Create a demo profile</Link></div></div><footer>Learn Smarter. Improve Faster. Unlock Your Potential.</footer></main>;}
