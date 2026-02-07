const categories = ["All", "Music", "Business", "Workshop"];

export default function CategoryFilter({ setCategory }) {
    return (
        <div className="categories">
            {categories.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}>
                    {cat}
                </button>
            ))}
        </div>
    );
}