const QuoteBox1 = (props) => {
 const {quote} = props

    return(
        <div className="flex flex-col m-4">
        <div className="bg-cyan-600 py-8 px-6 w-[400px] text-cyan-200 rounded-t-lg">
         {quote.text}
        </div>
        <div className="bg-stone-100 p-4 flex flex-col items-center rounded-b-lg border border-stone-300">
        <div className="text-cyan-700 text-2xl mb-2">
            {quote.author}
        </div>  
        <div className="text-slate-400">
            {quote.bio}
        </div>
        </div>
        </div>
        
    )
}

// export default QuoteBox1

const QuoteBox2 = (props) =>{
    const {quote} = props
    return(
        <div className="m-4 flex">
        <div className="bg-blue-500 w-64 p-4 rounded-l-lg">
           <div className="text-3xl text-white mb-2">
            {quote.author}
            </div>
            <div className="text-blue-300">
            {quote.bio} 
            </div>
        </div> 
         <div className="w-80 border border-stone-300 p-12 text-stone-500 rounded-r-full"> 
            {quote.text}
            </div>   
            
        </div>

    )
}

// export default QuoteBox2

const QuoteBox3 = (props) =>{
    const {quote} = props
    return(
        <div className="flex flex-col items-start">
            <div className="bg-rose-400 text-white p-6 text-lg rounded-t-lg rounded-br-lg">
                {quote.text}
            </div>

            <div className="border-l-2 border-r-2 border-b-2 border-rose-400 p-4 bg-rose-100 rounded-b-lg">
                <div className="text-rose-700 text-lg">
                    {quote.author}
                </div>
                <div className="text-rose-500">
                    {quote.bio}
                </div>
            </div>
        </div>
    )
}

export default QuoteBox3