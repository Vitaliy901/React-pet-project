import { StoreCard } from '../components/StoreCard.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
import '../css/Home.css'
import { SearchStore, GetStoreSet } from '../services/api.js'

const cards = [{ 
    id: 1,
    name: "Example Store", 
    description: "This is an example store."
    }, {id: 2,
    name: "Example Store", 
    description: "This is an example store." 
}];

const SearchForm = (e) => {
        e.preventDefault(SearchQuery);
        setSearchQuery();
}

export default function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [StorySet, setStorySet] = useState([]);    
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(null);

    useEffect(() => {
        const loadCards = async () => {
            try {
                const storySet = await GetStoreSet();
                setStorySet(storySet);

            } catch (error) {
                console.log(error);
                setError("Failed to load story set.");
            }
            finally {
                setLoading(false);
            }
        }
    }, []);

  

    return (

        <div className="home">
            <h1>Home</h1>


            <form className="search-form" onSubmit={SearchForm}>
                <input type="text" placeholder="Search store..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="search-btn">Search</button>
            </form>
           <div className='store-wrapper'>  
                {cards.map((card) => 
                    (<StoreCard store={card} key={card.id} />)
                
                )}
            </div>
        </div>
    )
}