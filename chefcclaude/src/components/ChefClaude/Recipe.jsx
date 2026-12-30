import ReactMarkdown from 'react-markdown'
const Recipe = ({ recipe }) => {
    return (
        <section>
            <h2>Chef Gemini Recommends:</h2>
                    <ReactMarkdown>
                        {recipe}
                    </ReactMarkdown>
        </section>
    )
}

export default Recipe;

// import ReactMarkdown from 'react-markdown'
// const Recipe = ({ recipe }) => {
//     return (
//         <section>
//             <h2>Chef Gemini Recommends:</h2>

//             <article
//                 className="suggested-recipe-container"
//                 aria-live="polite"
//             >
//                 <div style={{ whiteSpace: "pre-wrap" }}>
//                     <ReactMarkdown>
//                         {recipe}
//                     </ReactMarkdown>
//                 </div>
//             </article>
//         </section>
//     )
// }

// export default Recipe;