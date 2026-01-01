import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

const Recorder = ({ onAnswer }) => {
    const [isRecording, setIsRecording] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [hasRecorded, setHasRecorded] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;

            recognitionRef.current.onresult = (event) => {
                const currentText = Array.from(event.results)
                    .map(result => result[0].transcript)
                    .join(' '); // Add space between segments
                setTranscript(currentText);
            };

            recognitionRef.current.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                setIsRecording(false);
            };
        } else {
            alert("Browser doesn't support speech recognition.");
        }
    }, []);

    const startRecording = () => {
        setTranscript('');
        setHasRecorded(false);
        recognitionRef.current.start();
        setIsRecording(true);
    };

    const stopRecording = () => {
        if (isRecording) {
            recognitionRef.current.stop();
            setIsRecording(false);
            setHasRecorded(true);
        }
    };

    const submitAnswer = () => {
        onAnswer(transcript);
        setTranscript('');
        setHasRecorded(false);
    };

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-lg overflow-y-auto text-gray-700 text-lg leading-relaxed">
                {transcript || <span className="text-gray-400 italic">Press 'Start Answer' and speak...</span>}
            </div>

            <div className="flex gap-4">
                {!isRecording && !hasRecorded && (
                    <button
                        onClick={startRecording}
                        className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-lg"
                    >
                        <Mic size={20} /> Start Answer
                    </button>
                )}

                {isRecording && (
                    <button
                        onClick={stopRecording}
                        className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-red-500 text-white hover:bg-red-600 animate-pulse transition-all shadow-lg"
                    >
                        <MicOff size={20} /> Stop Recording
                    </button>
                )}

                {!isRecording && hasRecorded && (
                    <>
                        <button
                            onClick={startRecording}
                            className="px-4 py-3 rounded-full font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-all"
                        >
                            Redo
                        </button>
                        <button
                            onClick={submitAnswer}
                            className="px-8 py-3 rounded-full font-bold bg-green-600 text-white hover:bg-green-700 transition-all shadow-lg"
                        >
                            Submit Answer
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default Recorder;
