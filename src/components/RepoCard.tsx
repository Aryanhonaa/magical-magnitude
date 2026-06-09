import React, { useEffect } from "react";
import useRepoStore from "../zustand/useRepoStore";
import { Star, GitFork, FileWarning, Circle, RefreshCw } from "lucide-react";

export const RepoCard = () => {
    const { fetchRandomRepo, language, error, setError, repoData, loading, setRepoData } = useRepoStore();

    useEffect(() => {
        if (!language) return;

        const getRepo = async () => {
            try {
                const res = await fetchRandomRepo();
                setRepoData(res);
            } catch (error: any) {
                setError(error);
            }
        }
        getRepo();
    }, [language]);

    const refreshData = async () => {
        try{
            const res= await fetchRandomRepo();
            setRepoData(res);
        }catch(error:any){
            setError(error);
        }
    }

    return (
        <main className="flex flex-col justify-center items-center gap-4 p-6">

            {/* Card */}
            <div className={`w-full max-w-lg p-6 rounded-xl shadow-md transition-all ${
                error ? "bg-red-50 border border-red-300" :  
                loading ? "bg-gray-50 border border-gray-200 animate-pulse" :  
                "bg-white border border-gray-200"
            }`}>
                {!language ? (
                    <p className="text-gray-400 text-center text-sm">Please select a language</p>

                ) : loading ? (
                    <div className="flex flex-col gap-3">
                        <h1>Loading....</h1>
                    </div>

                ) : error ? (
                    <div className="flex flex-col items-center gap-2 text-red-500">
                        <FileWarning size={32} />
                        <p className="font-medium">Failed to fetch repository</p>
                        <p className="text-xs text-red-400">{error}</p>
                    </div>

                ) : repoData ? (
                    <div className="flex flex-col gap-3">
                        <h1 className="text-lg font-bold text-gray-800">{repoData?.name}</h1>
                        <p className="text-sm text-gray-500">{repoData?.description ?? "No description provided"}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                            <span className="flex items-center gap-1">
                                <Circle size={12} color="yellow" fill="yellow" />
                                {repoData?.language}
                            </span>
                            <span className="flex items-center gap-1">
                                <Star size={14} color="gray" />
                                {repoData?.stargazers_count?.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                                <GitFork size={14} color="gray" />
                                {repoData?.forks_count?.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1">
                                <FileWarning size={14} />
                                {repoData?.open_issues_count?.toLocaleString()}
                            </span>
                        </div>
                    </div>
                ) : null}
            </div>

            {!loading && repoData && (
                <button
                    onClick={refreshData}
                    className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <RefreshCw size={14} />
                    Refresh
                </button>
            )}

            {!loading && error && (
                <button
                    onClick={refreshData}
                    className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <RefreshCw size={14} />
                    Try Again
                </button>
            )}

        </main>
    )
}