import React, { useState } from 'react';

const categories = ["All", "HTML", "CSS", "JS", "React"];

const AdminPage = () => {
    const [selectedCategory, setSelectedCategory] = useState("");

    // ======== error

    const [errors, setErrors] = useState({});
    // ===============
    const [data, setData] = useState({
        question: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correctAnswer: ""
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const newErrors = {};
        const { question, option1, option2, option3, option4, correctAnswer } = data;

        if (!question.trim()) newErrors.question = " please add to Question ";
        if (!option1.trim()) newErrors.option1 = " please add to Option 1 ";
        if (!option2.trim()) newErrors.option2 = "please add to Option 2";
        if (!option3.trim()) newErrors.option3 = "please add to Option 3";
        if (!option4.trim()) newErrors.option4 = "please add to Option 4";
        if (!correctAnswer.trim()) newErrors.correctAnswer = " please add to Correct answer";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length === 0) {

            const quizKey = `${selectedCategory.toLowerCase()}_questions`;
            const existing = JSON.parse(localStorage.getItem(quizKey)) || [];

            const newQuestion = {
                question: data.question.trim(),
                options: [
                    data.option1.trim(),
                    data.option2.trim(),
                    data.option3.trim(),
                    data.option4.trim()
                ],
                answer: data.correctAnswer.trim()
            };

            localStorage.setItem(quizKey, JSON.stringify([...existing, newQuestion]));

            setData({
                question: "",
                option1: "",
                option2: "",
                option3: "",
                option4: "",
                correctAnswer: ""
            });
            alert(`${selectedCategory} question added successfully!`);
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center bg-gradient-to-r from-pink-200 to-violet-300 p-4 pt-[150px]">
            <h2 className="text-xl font-bold text-gray-800 mb-6 md:text-3xl" style={{ fontFamily: 'Exo_2' }}>Admin Panel - Add Quiz Questions</h2>

            {/* Category Buttons */}
            <div className="flex gap-4 mb-8 mt-4 flex-wrap justify-center  ">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{ fontFamily: 'Exo_2' }}
                        className={`px-4 py-2 rounded-md font-semibold transition ${selectedCategory === cat
                            ? "bg-violet-600 text-white"
                            : "bg-white text-violet-600 border border-violet-600"
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Question Form */}
            {selectedCategory && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-6  rounded-lg shadow-md w-full max-w-md space-y-4"
                >
                    <h3 className="text-lg font-semibold text-gray-700 text-center mb-2">
                        Add Question to {selectedCategory}
                    </h3>
                    <div>
                        <input type="text" name="question" placeholder="Enter question" value={data.question} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.question && <p className="text-red-600 text-sm ">{errors.question}</p>}

                    <div>
                        <input type="text" name="option1" placeholder="Option 1" value={data.option1} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.option1 && <p className="text-red-600 text-sm  mb-2">{errors.option1}</p>}

                    <div>
                        <input type="text" name="option2" placeholder="Option 2" value={data.option2} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.option2 && <p className="text-red-600 text-sm  mb-2">{errors.option2}</p>}

                    <div>
                        <input type="text" name="option3" placeholder="Option 3" value={data.option3} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.option3 && <p className="text-red-600 text-sm  mb-2">{errors.option3}</p>}

                    <div>
                        <input type="text" name="option4" placeholder="Option 4" value={data.option4} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.option4 && <p className="text-red-600 text-sm  mb-2">{errors.option4}</p>}

                    <div>
                        <input type="text" name="correctAnswer" placeholder="Correct Answer" value={data.correctAnswer} onChange={handleChange} className="w-full p-2 border rounded" />
                    </div>
                    {errors.correctAnswer && <p className="text-red-600 text-sm  mb-2">{errors.correctAnswer}</p>}

                    <button type="submit" className="w-full bg-gradient-to-r from-violet-400 to-violet-600  py-2 rounded-full font-semibold hover:bg-violet-700">
                        Add Question
                    </button>
                </form>
            )}

        </div>
    );
};

export default AdminPage;
