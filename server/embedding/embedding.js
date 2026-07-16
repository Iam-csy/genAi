
import { embeddings } from "../config/embedding.js";




const vector = await embeddings.embedQuery(
  "What is the capital of France?"
);

console.log(vector);