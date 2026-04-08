import { useState } from "react";
import QnA from "./components/QnA";
import Recipe from "./components/Recipe";
import ImageSearch from "./components/ImageSearch";

function App() {
    const [tab, setTab] = useState("qna");

    return (
        <div style={{
            minHeight: "100vh",
            width: "100%",
            margin: 0,
            padding: 0,
            background: "linear-gradient(to right,rgb(244,247,255),rgb(255,255,255))",
            fontFamily: "Arial"
        }}>

            <header style={{
                padding: "25px",
                textAlign: "center",
                background: "linear-gradient(to right,#4f46e5,#06b6d4)",
                color: "white"
            }}>
                <h1>🤖 AI Multi Tool Platform</h1>
                <p>QnA | Recipe Generator | Image Search</p>
            </header>

            <div style={{ textAlign: "center", marginTop: "30px" }}>
                <button onClick={() => setTab("qna")} style={btnStyle}>AI Chat</button>
                <button onClick={() => setTab("recipe")} style={btnStyle}>Recipe</button>
                <button onClick={() => setTab("image")} style={btnStyle}>Images</button>
            </div>

            <div style={{
                maxWidth: "900px",
                margin: "40px auto",
                padding: "30px",
                background: "white",
                borderRadius: "20px",
                boxShadow: "0px 0px 25px rgba(0,0,0,0.1)"
            }}>
                {tab === "qna" && <QnA />}
                {tab === "recipe" && <Recipe />}
                {tab === "image" && <ImageSearch />}
            </div>
        </div>
    );
}

const btnStyle = {
    margin: "10px",
    padding: "12px 25px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    background: "#4f46e5",
    color: "white",
    fontWeight: "bold"
};

export default App;