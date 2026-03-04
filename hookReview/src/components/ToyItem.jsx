import { memo } from "react";
import "./ToyItem.css";

function ToyItem({ toy, onAdd }) {
    console.log("ToyItem render:", toy.name);
    return (
        <div className="toy-card">
            <img src={toy.image} width={100} />
            <h4>{toy.name}</h4>
            <p>{toy.price}</p>
            <button onClick={() => onAdd(toy)}>Add</button>
        </div>
    );
}

export default memo(ToyItem);
