import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";




// console.log("questions", questions);

const allquiz = [
  // HTML Questions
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

  // CSS Questions
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "color", "text-color", "bgcolor"],
    answer: "color",
  },
  {
    question: "How do you add a background color in CSS?",
    options: [
      "background-color: red;",
      "bgcolor: red;",
      "color: red;",
      "background: red;",
    ],
    answer: "background-color: red;",
  },
  {
    question: "Which property controls the text size?",
    options: ["font-size", "text-style", "text-size", "font-style"],
    answer: "font-size",
  },
  {
    question: "What symbol is used to select an ID in CSS?",
    options: ["#", ".", "$", "*"],
    answer: "#",
  },

  // JavaScript Questions
  {
    question: "Which keyword declares a variable in JavaScript?",
    options: ["var", "int", "let", "Both var and let"],
    answer: "Both var and let",
  },
  {
    question: "What is the output of `typeof null` in JavaScript?",
    options: ["null", "object", "undefined", "string"],
    answer: "object",
  },
  {
    question: "Which method is used to convert JSON into a JS object?",
    options: [
      "JSON.parse()",
      "JSON.stringify()",
      "JSON.convert()",
      "JSON.toObject()",
    ],
    answer: "JSON.parse()",
  },
  {
    question: "What will `Boolean('false')` return?",
    options: ["false", "true", "undefined", "0"],
    answer: "true",
  },
  {
    question: "Which of these is a JavaScript framework?",
    options: ["vue", "React", "Django", "Flask"],
    answer: "React",
  },

  // React Questions
  {
    question: "What is JSX?",
    options: [
      "A JavaScript XML-like syntax",
      "A CSS library",
      "React server",
      "A database",
    ],
    answer: "A JavaScript XML-like syntax",
  },
  {
    question: "Which hook is used for state management in React?",
    options: ["useEffect", "useState", "useReducer", "useMemo"],
    answer: "useState",
  },
  {
    question: "How do you pass data from parent to child in React?",
    options: ["Props", "State", "Context", "Hooks"],
    answer: "Props",
  },
  {
    question: "What is the default file extension for a React component?",
    options: [".js", ".jsx", ".ts", ".html"],
    answer: ".jsx",
  },
  {
    question: "Which lifecycle hook runs after component mounts?",
    options: [
      "componentDidMount",
      "componentWillMount",
      "useEffect",
      "useState",
    ],
    answer: "componentDidMount",
  },
];

const Quiz = () => {

  const navigate = useNavigate();
  //---  which question is currently shown
  const [currentIndex, setCurrentIndex] = useState(0);
  // --- user’s selected answer for that question
  const [selectedOption, setSelectedOption] = useState("");
  //--- store the correct answer
  const [showAnswer, setShowAnswer] = useState(false);
  const [userAnswers, setUserAnswers] = useState(
    JSON.parse(localStorage.getItem("userAnswers")) || {}
  );
  const [correctCount, setCorrectCount] = useState(JSON.parse(localStorage.getItem("quizCorrect")) || 0);
  // ===============
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const adminQuestions = JSON.parse(localStorage.getItem("all_questions")) || [];
    const merged = [...allquiz, ...adminQuestions];
    setQuestions(merged);
  }, [])





  //---  current question object from the array
  const current = questions[currentIndex] || {};
  const isCorrect = selectedOption === current.answer;
  //---  user selected the correct answer



  useEffect(() => {
    const savedAnswers = JSON.parse(localStorage.getItem("userAnswers")) || {};
    const savedOption = savedAnswers[currentIndex] || "";
    setSelectedOption(savedOption);
  }, [currentIndex]);

  // ---- answer option 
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

  // --- next button click
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption("");
      setShowAnswer(false);
    }
  };


  // --- previous button click
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption("");
      setShowAnswer(false);
    }
  };

  // ---  show answer button click
  const handleShowAnswer = () => setShowAnswer(true);


  // css for styling 
  const handleCss = (option) => {
    const selected = selectedOption === option;
    const answer = option === current.answer;

    if (answer && (showAnswer || selected)) {
      return "p-2 rounded border-2 border-green-500 text-green-700 bg-green-50 flex justify-between items-center";
    }

    if (selected && !isCorrect) {
      return "p-2 rounded border-2 border-red-500 text-red-700 bg-red-50 flex justify-between items-center";
    }
    // basic css
    return "p-2 rounded border bg-white text-gray-800 flex justify-between items-center";
  };



  const handleShowResult = () => {
    const result = {
      total: questions.length,
      correct: correctCount,
      // rank : 15/20 * 100 = 0.75 *100 = 75%
      rank: Math.round((correctCount / questions.length) * 100) + "%",
    };
    // set of result data on = get result of dashboard page
    localStorage.setItem("quizResult", JSON.stringify(result));
    localStorage.removeItem("quizCorrect");
    localStorage.removeItem("userAnswers");
    navigate("/dashboard");
  };
  console.log(questions);


  return (
    <div className="min-h-screen mt-8 flex justify-center items-center bg-gradient-to-r from-pink-200 to-violet-300 px-4">

      <div className="bg-white w-full max-w-md rounded-lg p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-violet-800 bg-white shadow-md rounded-full p-2 hover:bg-violet-100 transition"
              title="Back to Dashboard"
            >
              <FaArrowLeft size={20} />
            </button>
          </div>

          <div className="text-center flex-1">
            <h2 className="text-center text-lg font-semibold">All</h2>
            <p className="text-sm text-center text-gray-800 pl-2">
              {currentIndex + 1}/{questions.length} Question
            </p>
          </div>

        </div>

        {/*---- Question Box -----*/}
        <div className="bg-gray-100 p-4 rounded border border-gray-200">
          <div className="text-sm mb-2 text-gray-500">
            Question: {currentIndex + 1}/{questions.length}
          </div>
          <h3 className="font-medium text-lg mb-4">{current.question}</h3>

          <div className="space-y-3">
            {current.options?.map((option, id) => (
              <div
                key={id}
                onClick={() => handleOptionClick(option)}
                className={handleCss(option)}
              >
                <span>{option}</span>

                {/*----- answer box in right or false answer icon and css set ------*/}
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

        {/* --- Show Answer ---- */}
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

        {/*---- Navigate Buttons ----*/}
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

export default Quiz;
