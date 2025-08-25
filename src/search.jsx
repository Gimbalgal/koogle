const Search = () => {
    return(
        <div className="flex-1  flex flex-col justify-center items-center bg-orange-100"> 
           <div className="text-6xl text-orange-600 mb-4">
              Koogle
            </div> 
            <div className="bg-orange-200 border border-orange-300 p-2 rounded-full w-80 flex">
               <i class="fa-solid fa-magnifying-glass text-lg text-orange-400 ml-1"></i>
               <input className="flex-1 bg-orange-200 mx-4"/>
            </div>
            <div className="mt-4">
                <button className="m-1 roundec-md bg-violet-200 text-violet-400 px-4 py-2">Koogle search</button>
                <button className="m-1 roundec-md bg-violet-200 text-violet-400 px-4 py-2">Image search</button>
            </div>
        </div>
    )
}

export default Search