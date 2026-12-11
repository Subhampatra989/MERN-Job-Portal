import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, Sparkles } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = (e) => {
        e?.preventDefault();
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-slate-50 px-4 py-16 sm:py-20">
            <div className="pointer-events-none absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
            <div className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-cyan-100/70 blur-3xl" />
            <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
                    <Sparkles className="h-4 w-4" /> Find the work that moves you forward
                </span>
                <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl md:leading-[1.12]">
                    Your next opportunity <br className="hidden sm:block" /> starts <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">right here.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                    Discover roles that match your skills, explore great companies, and take the next step in your career.
                </p>
                <form onSubmit={searchJobHandler} className="mt-9 flex w-full max-w-2xl items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_18px_55px_rgba(30,41,59,0.10)] sm:rounded-full sm:pl-5">
                    <Search className="ml-2 hidden h-5 w-5 shrink-0 text-slate-400 sm:block" />
                    <input
                        type="search"
                        value={query}
                        placeholder="Job title, skills, or company..."
                        onChange={(e) => setQuery(e.target.value)}
                        className="min-w-0 flex-1 border-0 bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-0 sm:px-2"
                    />
                    <Button type="submit" className="h-12 rounded-xl bg-indigo-600 px-5 font-semibold text-white shadow-sm hover:bg-indigo-700 sm:rounded-full sm:px-7">
                        <Search className="mr-2 h-4 w-4" /> Search jobs
                    </Button>
                </form>
                <p className="mt-4 text-xs text-slate-500 sm:text-sm">Explore opportunities built around your ambition.</p>
            </div>
        </section>
    )
}

export default HeroSection
