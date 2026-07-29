import { useState } from "react";
import axios from "axios";

function DictionaryApi() {
  const [word, setWord] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState();

  const getDetails = async () => {
    setError(false);
    try {
      setLoading(true);
      if (word == "") return;
      const response = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
      );
      setResult(response.data[0]);
    } catch (e) {
      setError(true);
      console.log(e);
      setResult();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <input
        type="text"
        value={word}
        onChange={(event) => {
          setWord(event.target.value);
        }}
      />
      <button onClick={getDetails} disabled={loading}>
        {loading ? "loading..." : "Enter:"}
      </button>
      {error && <div>Error occured.Word not found</div>}
      {result && (
        <>
          <p>word:{result.word}</p>
          <p>phonetic:{result.phonetic}</p>
          <p>parts of speech:{result.meanings[0].partOfSpeech}</p>
        </>
      )}
    </div>
  );
}
export default DictionaryApi;
