//My resusable button


const FancyButton = (props) => {
   
const {children, Large} = props;
const largeStyle = Large ?  "text-3xl rounded-full"  : "text-base rounded-md";
console.log(Large)
    return(
        <button className={`bg-blue-200 border-2 border-blue-700 px-10 py-2 m-4  ${largeStyle}`}>
          {children}
        </button>
    )
}

// export default FancyButton


//Flex 

const Cat = () => {
    return(
        <div>
            <div className="flex justify-center h-64 p-4 m-4 border-2 border-blue-400">
                <div>Cat</div>
                <div>Cat</div>
                <div>Cat</div>
            </div>

             <div className="flex justify-between h-64 p-4 m-4 border-2 border-red-400">
                <div>Cat</div>
                <div>Cat</div>
                <div>Cat</div>
            </div>

             <div className="flex justify-center items-center h-64 p-4 m-4 border-2 border-green-400">
                <div>Cat</div>
                <div>Cat</div>
                <div>Cat</div>
            </div>

             <div className="flex items-end justify-around h-64 p-4 m-4 border-2 border-pupple-400">
                <div>Cat</div>
                <div>Cat</div>
                <div>Cat</div>
            </div>

             <div className="flex justify-between items-center h-64 p-4 m-4 border-2 border-orange-400">
                <div>Cat</div>
                <div>Cat</div>
                <div>Cat</div>
            </div>
        </div>
    )
}

export default Cat