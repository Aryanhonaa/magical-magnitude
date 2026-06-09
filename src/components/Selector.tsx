import React from "react";
import  useRepoStore  from "../zustand/useRepoStore";

export const Selector = () => {
    const { setLanguage } = useRepoStore();

    const onSelectionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedLang = e.target.value;
        setLanguage(selectedLang); 
    };

    return (
        <main className="flex justify-center items-center">
            <div >
                <h2>Select a Language</h2>
                <select onChange={onSelectionChange} className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500">
                    <option value="">--Select a Language--</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="C++">C++</option>
                    <option value="C">C</option>
                </select>
            </div>
        </main>
    );
};