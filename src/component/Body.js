import { useRef, useState } from "react";

function Body() {

    const [text, setText] = useState("");

    const textref = useRef();

    const handleChange = (e) => {
        setText(e.target.value);
    }

    const handleOnClick = () => {
        alert(text);
        textref.current.value = "";
    }

    return(
        <div className="body">
           <input ref={textref} type="text" value={text} onChange={handleChange} /><br/>
           <button onClick={handleOnClick}>확인</button>
        </div>
    );
}


export default Body;