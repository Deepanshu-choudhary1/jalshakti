// backend/src/services/voice.js
import speech from "@google-cloud/speech";

const client = new speech.SpeechClient();

export async function transcribeAudio(filePath, lang = "en-US") {
  const [response] = await client.recognize({
    audio: { content: fs.readFileSync(filePath).toString("base64") },
    config: { encoding: "LINEAR16", languageCode: lang },
  });
  return response.results.map(r => r.alternatives[0].transcript).join("\n");
}
