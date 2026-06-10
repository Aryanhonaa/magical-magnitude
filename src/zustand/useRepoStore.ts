import { create } from 'zustand';
import axios from 'axios';


interface RepoState {
    language: string;
    repoData: any;
    loading: boolean;
    error: string | null;
    setLanguage: (lang: string) => void;
    setRepoData: (data: any) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    fetchRandomRepo: () => Promise<void>;
    lang:string | null;
}

const useRepoStore = create<RepoState>((set,get) => ({
    language: '',
    repoData: null,
    loading: false,
    error: null,
    lang:null,
    setLang:(langs:string)=>set({lang:langs}),
    setLanguage: (lang: string) => set({ language: lang }),
    setRepoData: (data: any) => set({ repoData: data }),
    setLoading: (loading: boolean) => set({ loading }),
    setError: (error: string | null) => set({ error }),
    fetchRandomRepo: async () => {
        const {language}=get()
        set({ loading: true, error: null });
       

        try {
            const response = await axios.get('https://api.github.com/search/repositories', {
                params: {
                  q: `language:${language}`,
                  sort: 'stars',
                  order: 'desc',

                },
                headers: {
                 Authorization: `Bearer ${import.meta.env.PUBLIC_GITHUB_TOKEN}`
                }
              })
              const repos = response.data.items;
              const randomRepo = repos[Math.floor(Math.random() * repos.length)];


            set({ loading: false });
            return randomRepo;
        } catch (error:any) {
            set({ error: error.message, loading:false });
        }
    },
}));


   

export default useRepoStore;