import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { motion } from 'framer-motion';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const Dashboard = ({ results, onReset }) => {
    if (!results) return null;

    const { scores, success_percent } = results;

    const data = {
        labels: ['Grammar', 'Clarity', 'Confidence', 'Communication'],
        datasets: [
            {
                label: 'Skill Score (0-10)',
                data: [scores.grammar, scores.clarity, scores.confidence, scores.communication],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 10,
            },
        },
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Interview Performance Analysis',
            },
        },
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl"
        >
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Final Report</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 text-center">Detailed Metrics</h3>
                    <Bar data={data} options={options} />
                </div>

                <div className="flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl text-white shadow-lg">
                    <h3 className="text-2xl font-semibold mb-2">Interview Success Probability</h3>
                    <div className="text-6xl font-extrabold mb-4">{success_percent}%</div>
                    <p className="text-center opacity-90">
                        {success_percent > 75
                            ? "Excellent job! You are very likely to clear the interview."
                            : success_percent > 50
                                ? "Good effort. Focus on clarity and confidence to improve."
                                : "Keep practicing. Work on sentence structure and reducing filler words."}
                    </p>
                </div>
            </div>

            <div className="text-center">
                <h3 className="text-xl font-bold mb-4">Detailed Breakdown</h3>
                <table className="min-w-full bg-white border border-gray-200 mb-6">
                    <thead>
                        <tr>
                            <th className="py-2 px-4 border-b">Skill</th>
                            <th className="py-2 px-4 border-b">Score</th>
                            <th className="py-2 px-4 border-b">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(scores).map(([key, val]) => (
                            <tr key={key} className="text-center">
                                <td className="py-2 px-4 border-b capitalize">{key}</td>
                                <td className="py-2 px-4 border-b font-mono font-bold">{val}/10</td>
                                <td className="py-2 px-4 border-b">
                                    {val >= 8 ? "✅ Excellent" : val >= 6 ? "⚠️ Good" : "❌ Needs Work"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <button
                    onClick={onReset}
                    className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
                >
                    Start New Interview
                </button>
            </div>
        </motion.div>
    );
};

export default Dashboard;
