import { useState } from "react";

    function CompContador() {

        const [count, setCount] = useState(0);

        return (

            <button onClick={() => setCount(count + 1)}>

            Clics: {count}

            </button>
    )
}  

export default CompContador;