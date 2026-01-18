// // ⚠️ Apni API key yahin rakho
// const API_KEY = "AIzaSyBlPFu5GgZvV28QVBo0ItHOWEaI51H14Ds";

// // 1) Available models list karo
// async function getUsableModel() {
//   const res = await fetch(
//     `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`
//   );
//   const data = await res.json();

//   // generateContent support wala pehla model pick karo
//   const model = (data.models || []).find(m =>
//     (m.supportedGenerationMethods || []).includes("generateContent")
//   );

//   if (!model) {
//     throw new Error("No generateContent-supported model found");
//   }
//   return model.name; // e.g. "models/xxxx"
// }

// // 2) Prompt run karo (NO hard-coded model names)
// async function run(prompt) {
//   const modelName = await getUsableModel();

//   const res = await fetch(
//     `https://generativelanguage.googleapis.com/v1/${modelName}:generateContent?key=${API_KEY}`,
//     {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         contents: [
//           { role: "user", parts: [{ text: prompt }] }
//         ],
//         generationConfig: {
//           temperature: 0.7,
//           maxOutputTokens: 1024,
//         },
//       }),
//     }
//   );

//   const data = await res.json();
//   console.log("Gemini raw:", data);

//   return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
// }

// export default run;


// Gemini API Key 
const API_KEY = "AIzaSyBlPFu5GgZvV28QVBo0ItHOWEaI51H14Ds";

// Check Any model is Available Or Not 
async function getModel() {
  const result = await fetch(`https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`);
  const data = await result.json();

  const models = data.models || [];
  const model = models.find(modelItem => {
    const methods = modelItem.supportedGenerationMethods || [];
    return methods.includes("generateContent");
  });

  if (!model) {
    throw new Error("No API model found");
  }
  return model.name;
}

// Gemini API Response Generated
async function run(prompt) {
  const modelName = await getModel();

  const result = await fetch(`https://generativelanguage.googleapis.com/v1/${modelName}:generateContent?key=${API_KEY}`, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({
        contents: [{
          role:"user", 
          parts:[{text: prompt}] 
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      }),
    }
  );

  const data = await result.json();
  console.log("Result Data:", data);

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
}

export default run;
