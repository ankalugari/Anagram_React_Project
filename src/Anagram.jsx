import { useState } from "react";

function Anagram(){
    const[firstWord,setFirstWord]=useState("");
    const[secondWord,setSecondWord]=useState("");
    const[result,setResult]=useState("");

    const checkAnagram=()=>{
        const word1=firstWord.toLowerCase().replace(/\s/g,"");
        const word2=secondWord.toLowerCase().replace(/\s/g,"");

        const sortWord1=word1.split("").sort().join("");
        const sortWord2=word2.split("").sort().join("");

        if(sortWord1===sortWord2){
            setResult("Yes, they are anagram!");
        }
        else{
            setResult("No, they are not anagrams.");
        }
    };

    return(
        <div className="min-h-screen bg-white">
            <h1 className="text-center text-3xl font-bold py-5 shadow-lg">Anagram Checker</h1>
            <p className="ml-100 py-6">First word or phrase:</p>
            <input value={firstWord} onChange={(e)=>setFirstWord(e.target.value)} type="text" placeholder="eg., listen" className="border w-150 h-10 rounded ml-100" />
            <p className="ml-100 py-5">Second word or phrase:</p>
            <input value={secondWord} onChange={(e)=>setSecondWord(e.target.value)} type="text"  placeholder="eg.,silent" className="border w-150 h-10 rounded ml-100"/>
            <div>
                <button onClick={checkAnagram} className="cursor-pointer border w-150 h-10 ml-100 mt-10 rounded bg-gray-400 text-white">Check if Anagram</button>
            </div>
            {
                result && (
                    <p className="ml-100 mt-5 text-xl font-semibold">{result}</p>
                )
            }
        </div>
    )

}
export default Anagram;