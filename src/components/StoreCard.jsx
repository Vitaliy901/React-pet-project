import '../css/StoreCard.css'

export function StoreCard({store}) {

    function onFavouriteClick() {
        alert(`You clicked on ${store.name}`);
    }

    return (
        <div className="store-card">
            <div className="store-poster">
                <img src={store.image} alt={store.name} />
            </div>
            <div className="store-overlay">
                <button className="favourite-btn" onClick={onFavouriteClick}>
                    🤍
                </button>
            </div>
            <div className="store-info">
                <h2 className="store-name">{store.name}</h2>
                <p className="store-description">{store.description}</p>
            </div>
        </div>
    )
}