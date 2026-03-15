"use client";

import { useState } from "react";

export default function Home() {

const questions = [
{
question: "Qual é a capital do Brasil?",
options: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
answer: "Brasília"
},
{
question: "Quanto é 2 + 2?",
options: ["3", "4", "5", "6"],
answer: "4"
}
];

const [current, setCurrent] = useState(0);
const [score, setScore] = useState(0);
const [finished, setFinished] = useState(false);

function handleAnswer(option:string){

if(option === questions[current].answer){
setScore(score + 1);
}

const next = current + 1;

if(next < questions.length){
setCurrent(next);
}else{
setFinished(true);
}

}

if(finished){
return (
<div className="p-10">
<h1 className="text-3xl">Resultado</h1>
<p>Acertos: {score}</p>
<p>Total: {questions.length}</p>
</div>
)
}

return (

<div className="p-10">

<h1 className="text-3xl mb-6">Simulado de Teste</h1>

<h2 className="text-xl">{questions[current].question}</h2>

{questions[current].options.map((option,i)=>(
<button
key={i}
onClick={()=>handleAnswer(option)}
className="block bg-blue-500 text-white px-4 py-2 mt-4 rounded"
>
{option}
</button>
))}

</div>

)

}