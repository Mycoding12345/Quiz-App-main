
import React, { useEffect, useState } from "react";
import {
    FaCheckCircle,
    FaTimesCircle,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
// Fixed default questions
const defaultHtmlQuestions = [
    {

        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language",
            "Hyper Transfer Markup Language",
        ],
        answer: "Hyper Text Markup Language",
    },
    {
        question: "Choose the correct HTML tag for the largest heading:",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        answer: "<h1>",
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<a>", "<link>", "<href>", "<hyper>"],
        answer: "<a>",
    },
    {
        question: "Which attribute is used to provide an image source?",
        options: ["alt", "src", "href", "link"],
        answer: "src",
    },
    {
        question: "Which element is used to create an unordered list?",
        options: ["<ul>", "<ol>", "<li>", "<list>"],
        answer: "<ul>",
    },
];
const HtmlQuiz = () => {
    const navigate = useNavigate();



    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState("");
    const [showAnswer, setShowAnswer] = useState(false);
    const [correctCount, setCorrectCount] = useState(
        JSON.parse(localStorage.getItem("quizCorrect")) || 0
    );
    const [userAnswers, setUserAnswers] = useState(
        JSON.parse(localStorage.getItem("userAnswers")) || {}
    );

    useEffect(() => {
        const adminQuestions = JSON.parse(localStorage.getItem("html_questions")) || [];
        const merged = [...defaultHtmlQuestions, ...adminQuestions];
        setQuestions(merged);
    }, []);

    useEffect(() => {
        const savedAnswers = JSON.parse(localStorage.getItem("userAnswers")) || {};
        const savedOption = savedAnswers[currentIndex] || "";
        setSelectedOption(savedOption);
    }, [currentIndex]);

    const current = questions[currentIndex] || {};
    const isCorrect = selectedOption === current.answer;

    const handleOptionClick = (option) => {
        if (!selectedOption) {
            const updatedAnswers = { ...userAnswers, [currentIndex]: option };
            setUserAnswers(updatedAnswers);
            localStorage.setItem("userAnswers", JSON.stringify(updatedAnswers));
            setSelectedOption(option);

            if (option === current.answer) {
                const newCorrect = correctCount + 1;
                setCorrectCount(newCorrect);
                localStorage.setItem("quizCorrect", newCorrect);
            }
        }
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setSelectedOption("");
            setShowAnswer(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setSelectedOption("");
            setShowAnswer(false);
        }
    };

    const handleShowAnswer = () => setShowAnswer(true);

    const handleCss = (option) => {
        const selected = selectedOption === option;
        const answer = option === current.answer;

        if (answer && (showAnswer || selected)) {
            return "p-2 rounded border-2 border-green-500 text-green-700 bg-green-50 flex justify-between items-center";
        }

        if (selected && !isCorrect) {
            return "p-2 rounded border-2 border-red-500 text-red-700 bg-red-50 flex justify-between items-center";
        }

        return "p-2 rounded border bg-white text-gray-800 flex justify-between items-center";
    };

    const handleShowResult = () => {
        const result = {
            total: questions.length,
            correct: correctCount,
            rank: Math.round((correctCount / questions.length) * 100) + "%",
        };
        localStorage.setItem("quizResult", JSON.stringify(result));
        localStorage.removeItem("quizCorrect");
        localStorage.removeItem("userAnswers");
        navigate("/dashboard");
    };

    // if (questions.length === 0) {
    //     return (
    //         <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-pink-200 to-violet-300">
    //             <p className="text-xl font-semibold text-gray-700">Loading questions...</p>
    //         </div>
    //     );
    // }

    return (
        <div className="min-h-screen mt-8 flex justify-center items-center bg-gradient-to-r from-pink-200 to-violet-300 px-4 ">
            <div className="bg-white w-full max-w-md rounded-lg p-5 shadow-lg ">
                <div className="flex justify-between items-center mb-4">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="text-violet-800 bg-white shadow-md rounded-full p-2 hover:bg-violet-100 transition"
                        title="Back to Dashboard"
                    >
                        <FaArrowLeft size={20} />
                    </button>
                    <div className="text-center flex-1">
                        <h2 className="text-center text-lg font-semibold">HTML Quiz</h2>
                        <p className="text-sm text-center text-gray-800 pl-2">
                            {currentIndex + 1}/{questions.length} Question
                        </p>
                    </div>
                </div>

                <div className="bg-gray-100 p-4 rounded border border-gray-200">
                    <div className="text-sm mb-2 text-gray-500">
                        Question: {currentIndex + 1}/{questions.length}
                    </div>
                    <h3 className="font-medium text-lg mb-4">{current.question}</h3>

                    <div className="space-y-3">
                        {current.options?.map((option, idx) => (
                            <div
                                key={idx}
                                onClick={() => handleOptionClick(option)}
                                className={handleCss(option)}
                            >
                                <span>{option}</span>
                                {selectedOption &&
                                    option === current.answer &&
                                    (showAnswer || selectedOption === option) && (
                                        <FaCheckCircle className="text-green-600" />
                                    )}
                                {selectedOption &&
                                    option === selectedOption &&
                                    option !== current.answer && (
                                        <FaTimesCircle className="text-red-600" />
                                    )}
                            </div>
                        ))}
                    </div>
                </div>

                {!isCorrect && selectedOption && !showAnswer && (
                    <div className="mt-4 flex justify-center">
                        <h2
                            onClick={handleShowAnswer}
                            className="text-black text-lg cursor-pointer"
                        >
                            Show Answer
                        </h2>
                    </div>
                )}

                <div className="flex justify-between mt-6">
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className="bg-gradient-to-r from-purple-400 to-purple-600 text-white px-4 py-2 rounded flex items-center gap-2 shadow-md hover:opacity-90 disabled:opacity-50"
                    >
                        <FaArrowLeft /> Previous
                    </button>
                    {currentIndex === questions.length - 1 ? (
                        <button
                            onClick={handleShowResult}
                            className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded flex items-center gap-2 shadow-md hover:opacity-90"
                        >
                            Show Result
                        </button>
                    ) : (
                        <button
                            onClick={handleNext}
                            disabled={!selectedOption}
                            className="bg-gradient-to-r from-purple-400 to-purple-600 text-white px-4 py-2 rounded flex items-center gap-2 shadow-md hover:opacity-90"
                        >
                            Next <FaArrowRight />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HtmlQuiz;

