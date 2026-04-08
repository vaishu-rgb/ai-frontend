import { useState } from "react";

function ImageSearch() {
    const [query, setQuery] = useState("");
    const [images, setImages] = useState([]);

    const searchImages = async () => {
        if (!query.trim()) {
            alert("Enter search term");
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8080/photos/search?query=${encodeURIComponent(query)}`
            );

            const data = await response.json();
            setImages(data);
        } catch (error) {
            alert("Error fetching images");
            console.error(error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Image Search</h2>

            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search images (nature, food, car...)"
                style={{
                    padding: "8px",
                    width: "250px"
                }}
            />

            <button
                onClick={searchImages}
                style={{
                    marginLeft: "10px",
                    padding: "8px"
                }}
            >
                Search
            </button>

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    marginTop: "20px"
                }}
            >
                {images.map((img, index) => (
                    <div key={index} style={{ margin: "10px" }}>
                        <img
                            src={img.imageUrl}
                            alt="search"
                            style={{
                                width: "200px",
                                height: "150px",
                                objectFit: "cover",
                                borderRadius: "10px"
                            }}
                        />
                        <p style={{ fontSize: "12px" }}>
                            {img.photographer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ImageSearch;