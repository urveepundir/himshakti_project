import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { FaMicrophone, FaStop } from "react-icons/fa";
import { useEffect } from "react";

function VoiceSearch({ onSearch }) {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      onSearch(transcript);
    }
  }, [transcript]);

  if (!browserSupportsSpeechRecognition) {
    return (
      <p className="text-red-600">
        Your browser doesn't support voice search.
      </p>
    );
  }

  return (
    <div className="bg-green-50 rounded-xl p-6 shadow mb-8">

      <h2 className="text-2xl font-bold text-green-800 mb-4">
        🎤 Voice Search
      </h2>

      <p className="text-gray-600 mb-5">
        Say something like:
        <br />
        <b>"juice"</b>,
        <b>"millet"</b>,
        <b>"cookie"</b>,
        <b>"rice cake"</b>
      </p>

      <div className="flex gap-4">

        <button
          onClick={() => {
            resetTranscript();
            SpeechRecognition.startListening({
              continuous: false,
              language: "en-IN",
            });
          }}
          className="bg-green-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <FaMicrophone />
          Start
        </button>

        <button
          onClick={() => SpeechRecognition.stopListening()}
          className="bg-red-600 text-white px-5 py-3 rounded-lg flex items-center gap-2"
        >
          <FaStop />
          Stop
        </button>

      </div>

      <p className="mt-5">
        <strong>Status:</strong>{" "}
        {listening ? "🎙 Listening..." : "Stopped"}
      </p>

      <p className="mt-2">
        <strong>You said:</strong> {transcript}
      </p>

    </div>
  );
}

export default VoiceSearch;