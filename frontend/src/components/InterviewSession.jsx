import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Recorder from './Recorder';
import Dashboard from './Dashboard';
import { motion, AnimatePresence } from 'framer-motion';

const API_Base = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const InterviewSession = () => {
    const [qIndex, setQIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState("");
    const [finished, setFinished] = useState(false);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [lastScore, setLastScore] = useState(null);

    useEffect(() => {
        if (!finished) {
            fetchQuestion(qIndex);
        }
    }, [qIndex, finished]);

    const fetchQuestion = async (idx) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_Base}/question/${idx}`);
            if (res.data.question === "Interview Complete") {
                fetchResults();
            } else {
                setCurrentQuestion(res.data.question);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const submitAnswer = async (text) => {
        if (!text) return;
        try {
            setLoading(true);
            const res = await axios.post(`${API_Base}/answer`, { answer: text });
            setLastScore(res.data);
            // Wait a bit to show score if you want, or just move to next
            setTimeout(() => {
                setLastScore(null);
                if (qIndex < 4) {
                    setQIndex(prev => prev + 1);
                } else {
                    fetchResults();
                }
            }, 4000);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchResults = async () => {
        try {
            const res = await axios.get(`${API_Base}/result`);
            setResults(res.data);
            setFinished(true);
        } catch (err) {
            console.error(err);
        }
    };

    const resetInterview = async () => {
        await axios.post(`${API_Base}/reset`);
        setQIndex(0);
        setFinished(false);
        setResults(null);
        setLastScore(null);
    };

    if (finished) {
        return <Dashboard results={results} onReset={resetInterview} />;
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto p-4">
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-2"
                    >
                        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-xl font-semibold text-blue-600">Analyzing Answer...</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full text-center"
                    >
                        {lastScore ? (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl shadow-lg"
                            >
                                <h3 className="text-2xl font-bold text-green-800 mb-2">Great! Answer Recorded.</h3>
                                <div className="flex justify-center gap-6 mt-4">
                                    <div className="text-center">
                                        <span className="block text-3xl font-bold text-green-600">{lastScore.communication}</span>
                                        <span className="text-sm text-green-800 uppercase tracking-wide">Comm. Score</span>
                                    </div>
                                    <div className="text-center">
                                        <span className="block text-3xl font-bold text-blue-600">{lastScore.clarity}</span>
                                        <span className="text-sm text-blue-800 uppercase tracking-wide">Clarity</span>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 mt-4">Moving to next question...</p>
                            </motion.div>
                        ) : (
                            <div className="mb-8">
                                <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-800 rounded-full text-sm font-bold tracking-wide mb-6">
                                    Question {qIndex + 1} of 5
                                </span>
                                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight mb-4">
                                    {currentQuestion}
                                </h2>
                                <p className="text-gray-500 text-lg">
                                    Speak clearly and confidently.
                                </p>
                            </div>
                        )}

                        {!lastScore && (
                            <div className="mb-8">
                                <Recorder onAnswer={submitAnswer} />
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default InterviewSession;
