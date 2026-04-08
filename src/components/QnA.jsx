import { useState } from "react";

function QnA() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const askQuestion = async () => {
        if (!question.trim()) {
            alert("Please enter a question");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `http://localhost:8080/ai/ask?question=${encodeURIComponent(question)}`
            );
            const data = await response.json();
            setAnswer(data.response);
        } catch {
            setAnswer("Error connecting to backend");
        }

        setLoading(false);
    };

    return (
        <div>
            <h2>QnA Bot</h2>
            <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask something..."
            />
            <button onClick={askQuestion} disabled={loading}>
                {loading ? "Loading..." : "Ask"}
            </button>
            <div style={{ whiteSpace: "pre-line" }}>
              {answer}
            </div>
        </div>
    );
}

export default QnA;